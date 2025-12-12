import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Input, Button, Space, Tag, message as antMessage } from 'antd';
import {
  SendOutlined,
  AudioOutlined,
  ThunderboltOutlined,
  FileTextOutlined,
  BarChartOutlined,
  CloseOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { AIChatActions } from '@/store/slices';
import type { RootState } from '@/store';
import { AsyncState } from '@/interfaces';
import axios from 'axios';
import './ChatInput.css';

const { TextArea } = Input;

const ChatInput: React.FC = () => {
  const dispatch = useDispatch();
  const {
    currentSession,
    messagesState,
    isListening,
    suggestedQuestions,
    contextData,
  } = useSelector((state: RootState) => state.aiChat);

  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isCancelledRef = useRef<boolean>(false);
  const textAreaRef = useRef<any>(null);

  const isLoading = messagesState === AsyncState.LOADING;

  // Quick action buttons
  const quickActions = [
    {
      key: 'summarize',
      label: 'Summarize Notes',
      icon: <FileTextOutlined />,
      prompt: 'Summarize the recent progress notes for this resident',
    },
    {
      key: 'analyze',
      label: 'Analyze Vitals',
      icon: <BarChartOutlined />,
      prompt: "What's unusual about today's vital signs?",
    },
    {
      key: 'compare',
      label: 'Compare Data',
      icon: <ThunderboltOutlined />,
      prompt: 'Compare current blood pressure to last month',
    },
  ];

  const handleSendMessage = async (content: string, isVoice = false) => {
    if (!content.trim() || !currentSession) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: content.trim(),
      timestamp: new Date(),
      metadata: {
        type: (isVoice ? 'voice' : 'text') as 'voice' | 'text',
        residentId: contextData.currentResident?.id,
      },
    };

    dispatch(AIChatActions.addMessage(userMessage));
    setInputValue('');
    dispatch(AIChatActions.setMessagesState(AsyncState.LOADING));

    const assistantMessageId = (Date.now() + 1).toString();
    let accumulatedContent = '';
    let messageData: any = null;

    try {
      const response = await fetch(
        'http://localhost:8002/api/v1/ai-chat/message',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: content.trim(),
            sessionId: currentSession.id,
            residentId: contextData.currentResident?.id,
            page: contextData.currentPage,
            context: contextData,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = JSON.parse(line.slice(6));

            if (data.type === 'data') {
              // Store data and suggested questions
              messageData = data.data;
              if (data.suggestedQuestions) {
                dispatch(
                  AIChatActions.setSuggestedQuestions(data.suggestedQuestions)
                );
              }
              // Update resident name if provided from backend
              if (
                data.residentName &&
                data.residentName !== contextData.currentResident?.name
              ) {
                dispatch(AIChatActions.updateResidentName(data.residentName));
              }
            } else if (data.type === 'chunk') {
              // Accumulate streaming content
              accumulatedContent += data.content;

              // Update message with accumulated content
              const assistantMessage = {
                id: assistantMessageId,
                role: 'assistant' as const,
                content: accumulatedContent,
                timestamp: new Date(),
                metadata: {
                  type: 'text' as const,
                  data: messageData,
                },
              };

              dispatch(AIChatActions.updateMessage(assistantMessage));
            } else if (data.type === 'done') {
              dispatch(AIChatActions.setMessagesState(AsyncState.IDLE));
            } else if (data.type === 'error') {
              throw new Error(data.error);
            }
          }
        }
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
      dispatch(AIChatActions.setMessagesState(AsyncState.ERROR));

      const errorMessage = {
        id: assistantMessageId,
        role: 'assistant' as const,
        content: `Sorry, I encountered an error: ${error.message}`,
        timestamp: new Date(),
        metadata: {},
      };

      dispatch(AIChatActions.addMessage(errorMessage));
      antMessage.error('Failed to send message');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      // Setup audio visualization
      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      // Start visualization
      visualizeAudio();

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        // Only transcribe if not cancelled
        if (!isCancelledRef.current) {
          const audioBlob = new Blob(audioChunksRef.current, {
            type: 'audio/wav',
          });
          await transcribeAudio(audioBlob);
        }
        cleanupRecording();
      };

      mediaRecorder.start();
      setIsRecording(true);
      isCancelledRef.current = false; // Reset cancel flag
      dispatch(AIChatActions.setIsListening(true));
    } catch (error) {
      console.error('Error starting recording:', error);
      antMessage.error('Failed to access microphone');
    }
  };

  const visualizeAudio = () => {
    if (!analyserRef.current) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateLevel = () => {
      if (!isRecording && animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        return;
      }

      analyser.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / bufferLength;
      const normalizedLevel = Math.min(100, (average / 255) * 100);
      setAudioLevel(normalizedLevel);

      animationFrameRef.current = requestAnimationFrame(updateLevel);
    };

    updateLevel();
  };

  const cleanupRecording = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setAudioLevel(0);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      dispatch(AIChatActions.setIsListening(false));
    }
  };

  const cancelRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      isCancelledRef.current = true; // Set cancel flag
      mediaRecorderRef.current.stop();
      audioChunksRef.current = []; // Clear recorded data
      setIsRecording(false);
      dispatch(AIChatActions.setIsListening(false));
      antMessage.info('Recording cancelled');
    }
  };

  const restartRecording = () => {
    cancelRecording();
    setTimeout(() => {
      startRecording();
    }, 100);
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');

      const response = await axios.post(
        'http://localhost:8002/api/v1/voice/transcribe',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      if (response.data.text) {
        await handleSendMessage(response.data.text, true);
      }
    } catch (error) {
      console.error('Error transcribing audio:', error);
      antMessage.error('Failed to transcribe audio');
    }
  };

  const handleQuickAction = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleSuggestedQuestion = (question: string) => {
    handleSendMessage(question);
  };

  useEffect(() => {
    if (!isLoading && textAreaRef.current) {
      textAreaRef.current.focus();
    }
  }, [isLoading]);

  return (
    <div className="chat-input-container">
      {/* Suggested Questions */}
      {suggestedQuestions.length > 0 && (
        <div className="suggested-questions">
          <Space wrap size={[4, 4]}>
            {suggestedQuestions.slice(0, 4).map((question, idx) => (
              <Tag
                key={idx}
                style={{ cursor: 'pointer', fontSize: '11px' }}
                onClick={() => handleSuggestedQuestion(question)}
              >
                {question}
              </Tag>
            ))}
          </Space>
        </div>
      )}

      {/* Quick Actions */}
      {contextData.currentResident && (
        <div className="quick-actions">
          <Space size={4}>
            {quickActions.map((action) => (
              <Button
                key={action.key}
                type="text"
                size="small"
                icon={action.icon}
                onClick={() => handleQuickAction(action.prompt)}
                disabled={isLoading}
                title={action.label}
              >
                {action.label}
              </Button>
            ))}
          </Space>
        </div>
      )}

      {/* Recording Visualizer */}
      {isRecording && (
        <div className="recording-visualizer">
          <div className="audio-wave">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="wave-bar"
                style={{
                  height: `${Math.max(20, audioLevel * (0.5 + Math.random() * 0.5))}%`,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </div>
          <Space size={8} style={{ marginTop: '8px' }}>
            <Button
              size="small"
              icon={<CloseOutlined />}
              onClick={cancelRecording}
              danger
            >
              Cancel
            </Button>
            <Button
              size="small"
              icon={<ReloadOutlined />}
              onClick={restartRecording}
            >
              Restart
            </Button>
            <Button
              size="small"
              type="primary"
              icon={<AudioOutlined />}
              onClick={stopRecording}
            >
              Stop & Send
            </Button>
          </Space>
        </div>
      )}

      {/* Input Area */}
      {!isRecording && (
        <Space.Compact style={{ width: '100%' }}>
          <TextArea
            ref={textAreaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about residents, vitals, notes..."
            autoSize={{ minRows: 1, maxRows: 4 }}
            disabled={isLoading}
            maxLength={1000}
            showCount
          />
          <Button
            type="default"
            icon={<AudioOutlined />}
            onClick={startRecording}
            disabled={isLoading}
            style={{ height: 'auto' }}
            title="Start voice input"
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={() => handleSendMessage(inputValue)}
            disabled={isLoading || !inputValue.trim()}
            style={{ height: 'auto' }}
          />
        </Space.Compact>
      )}
    </div>
  );
};

export default ChatInput;
