import { useState, useRef, useEffect } from 'react';
import { Modal, Spin, Alert, Button as AntButton } from 'antd';
import {
  AudioOutlined,
  StopOutlined,
  SoundOutlined,
  RobotOutlined,
} from '@ant-design/icons';
import axios from 'axios';
import type { IResident } from '@/interfaces';
import { AppIcon } from '@/interfaces';
import MyButton from '@/components/ui/MyButton';

interface VoiceResult {
  transcript: string;
  mode: 'VIEW' | 'ANALYZE';
  intent: {
    entity: string;
    filters: any;
    confidence: number;
  };
  data?: any;
  explanation?: string;
  processing_time: number;
}

interface Props {
  resident: IResident;
}

export default function VoiceCommandModal({ resident }: Props) {
  const [visible, setVisible] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<VoiceResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      setError(null);
      setTranscript('');
      setResult(null);

      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Create MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm',
      });
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      // Collect audio data
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      // Start recording
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err: any) {
      setError(
        err.message.includes('Permission denied')
          ? 'Microphone access denied. Please allow microphone permissions.'
          : 'Failed to start recording. Please try again.'
      );
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;

    mediaRecorderRef.current.stop();
    setIsRecording(false);

    mediaRecorderRef.current.onstop = async () => {
      // Create audio blob
      const audioBlob = new Blob(audioChunksRef.current, {
        type: 'audio/webm',
      });

      // Stop all tracks
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      // Send to backend
      await processVoiceCommand(audioBlob);
    };
  };

  const cancelRecording = () => {
    if (!mediaRecorderRef.current) return;

    // Stop recording without processing
    mediaRecorderRef.current.stop();
    setIsRecording(false);

    // Clear audio chunks
    audioChunksRef.current = [];

    // Stop all tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    // Clear any previous results
    setTranscript('');
    setResult(null);
    setError(null);
  };

  const processVoiceCommand = async (audioBlob: Blob) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Get auth token
      const token = localStorage.getItem('token') || '';

      // Prepare form data
      const formData = new FormData();
      formData.append('audio', audioBlob, 'voice_command.webm');
      formData.append('resident_id', resident.id.toString());
      formData.append('resident_name', resident.full_name || 'Unknown');

      // Send to Python voice service
      const response = await axios.post(
        'http://localhost:8002/api/v1/voice/command',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      const voiceResult: VoiceResult = response.data;
      setTranscript(voiceResult.transcript);
      setResult(voiceResult);
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
          'Failed to process voice command. Please try again.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpen = () => {
    setVisible(true);
    setTranscript('');
    setResult(null);
    setError(null);
  };

  const handleClose = () => {
    // Stop recording if active
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }

    // Stop streams
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    setVisible(false);
  };

  const renderResult = () => {
    if (!result) return null;

    if (result.mode === 'ANALYZE' && result.explanation) {
      // Render AI explanation
      return (
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <RobotOutlined className="text-lg text-blue-600" />
            <span className="font-semibold text-blue-900">AI Analysis</span>
            <span className="ml-auto text-xs text-gray-500">
              {result.processing_time.toFixed(2)}s
            </span>
          </div>
          <div className="text-sm leading-relaxed whitespace-pre-wrap text-gray-800">
            {result.explanation}
          </div>
        </div>
      );
    } else if (result.mode === 'VIEW' && result.data) {
      // Render formatted data based on type
      return (
        <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-green-900">
                {result.intent.entity.replace(/_/g, ' ')}
              </span>
              <span className="rounded-full bg-green-200 px-2 py-0.5 text-xs font-medium text-green-800">
                {result.data.count || 0} records
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {result.processing_time.toFixed(2)}s
            </span>
          </div>

          <div className="max-h-96 space-y-3 overflow-auto">
            {result.data.data?.length > 0 ? (
              result.data.data.map((item: any, index: number) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm"
                >
                  {/* Notes Display */}
                  {result.data.type === 'notes_data' && (
                    <>
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700">
                            {item.category}
                          </span>
                          <span className="text-xs text-gray-500">
                            by {item.created_by}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div
                        className="prose prose-sm max-w-none text-gray-700"
                        dangerouslySetInnerHTML={{ __html: item.content }}
                      />
                    </>
                  )}

                  {/* Charts Display */}
                  {result.data.type === 'chart_data' && (
                    <>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {item.chart_type}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                      </div>
                      <pre className="overflow-auto rounded bg-gray-50 p-2 text-xs text-gray-700">
                        {JSON.stringify(JSON.parse(item.data || '{}'), null, 2)}
                      </pre>
                      <div className="mt-2 text-xs text-gray-500">
                        Recorded by: {item.created_by}
                      </div>
                    </>
                  )}

                  {/* Wounds Display */}
                  {result.data.type === 'wound_data' && (
                    <>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                            {item.wound_type}
                          </span>
                          <span className="rounded bg-orange-100 px-2 py-0.5 text-xs text-orange-700">
                            {item.status}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-gray-700">
                        <div>
                          <strong>Location:</strong> {item.location}
                        </div>
                        <div>
                          <strong>Classification:</strong>{' '}
                          {item.wound_classification}
                        </div>
                        {item.additional_information && (
                          <div>
                            <strong>Notes:</strong>{' '}
                            {item.additional_information}
                          </div>
                        )}
                        <div className="mt-2 text-xs text-gray-500">
                          Assessed by: {item.created_by}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Forms Display */}
                  {result.data.type === 'form_data' && (
                    <>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">
                          {item.form_type}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-gray-700">
                        <div>
                          <strong>Status:</strong>{' '}
                          <span className="rounded bg-gray-100 px-2 py-0.5 text-xs">
                            {item.status}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          Completed by: {item.created_by}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-gray-500">
                No data found for this query
              </div>
            )}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      <MyButton
        iconType={AppIcon.CHAT}
        name="Voice Assistant"
        variant="solid"
        onClick={handleOpen}
        style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          borderColor: '#6366f1',
          color: 'white',
        }}
      />

      <Modal
        title={
          <div className="flex items-center gap-2">
            <AudioOutlined className="text-xl text-purple-600" />
            <span className="font-semibold">
              Voice Command - {resident.full_name}
            </span>
          </div>
        }
        open={visible}
        onCancel={handleClose}
        footer={null}
        width={700}
        style={{ top: 20 }}
        styles={{
          body: {
            maxHeight: 'calc(100vh - 200px)',
            overflowY: 'auto',
            padding: '16px',
          },
        }}
      >
        <div className="flex flex-col gap-4">
          {/* Recording Controls */}
          <div className="flex flex-col items-center gap-4">
            <AntButton
              type={isRecording ? 'default' : 'primary'}
              shape="circle"
              size="large"
              icon={isRecording ? <StopOutlined /> : <AudioOutlined />}
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isProcessing}
              style={{
                width: 80,
                height: 80,
                fontSize: 32,
                background: isRecording
                  ? '#ef4444'
                  : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                borderColor: isRecording ? '#ef4444' : '#6366f1',
                animation: isRecording ? 'pulse 1.5s infinite' : 'none',
              }}
              className={isRecording ? 'recording-pulse' : ''}
            />

            <div className="text-center">
              {isRecording && (
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-red-600">
                    <SoundOutlined className="animate-pulse" />
                    <span className="font-semibold">Recording...</span>
                  </div>
                  <AntButton
                    danger
                    size="small"
                    onClick={cancelRecording}
                    className="text-xs"
                  >
                    Cancel & Restart
                  </AntButton>
                </div>
              )}
              {isProcessing && (
                <div className="flex items-center gap-2 text-blue-600">
                  <Spin size="small" />
                  <span>Processing voice command...</span>
                </div>
              )}
              {!isRecording && !isProcessing && !transcript && (
                <span className="text-gray-500">Click microphone to start</span>
              )}
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <Alert message="Error" description={error} type="error" showIcon />
          )}

          {/* Transcript Display */}
          {transcript && (
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="mb-1 text-xs font-semibold text-gray-600">
                You said:
              </div>
              <div className="text-sm text-gray-800 italic">"{transcript}"</div>
              {result && (
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                  <span>Mode: {result.mode}</span>
                  <span>•</span>
                  <span>Entity: {result.intent.entity}</span>
                  <span>•</span>
                  <span>
                    Confidence: {(result.intent.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Result Display */}
          {renderResult()}

          {/* Help Text */}
          <div className="rounded-lg bg-purple-50 p-3 text-xs text-gray-600">
            <div className="mb-2 font-semibold">💡 Try saying:</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              <div>• "Show me vital signs from last week"</div>
              <div>• "Display recent wounds"</div>
              <div>• "Show clinical notes"</div>
              <div>• "Explain the wound treatment progress"</div>
              <div className="col-span-2">
                • "Analyze blood pressure trends"
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% {
              box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
            }
            50% {
              box-shadow: 0 0 0 20px rgba(239, 68, 68, 0);
            }
          }
          .recording-pulse {
            animation: pulse 1.5s infinite;
          }
        `}</style>
      </Modal>
    </>
  );
}
