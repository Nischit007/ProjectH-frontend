import { useState, useRef, useEffect } from 'react';
import { Modal, Input, Spin, Empty } from 'antd';
import { RobotOutlined, SendOutlined, CloseOutlined } from '@ant-design/icons';
import axios from 'axios';
import type { IResident } from '@/interfaces';
import { AppIcon } from '@/interfaces';
import MyButton from '@/components/ui/MyButton';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Props {
  resident: IResident;
}

export default function AISummaryModal({ resident }: Props) {
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(
        `http://localhost:8001/api/v1/ai/summaries?resident_id=${resident.id}`
      );

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.data.summary,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      const errorMessage: Message = {
        role: 'assistant',
        content:
          err.response?.data?.detail ||
          'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleOpen = () => {
    setVisible(true);
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        role: 'assistant',
        content: `Hi! I'm your AI assistant for ${resident.full_name}. I can help you summarize clinical notes and answer questions about this resident's care. What would you like to know?`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  };

  return (
    <>
      <MyButton
        iconType={AppIcon.CHAT}
        name="AI Assistant"
        variant="solid"
        onClick={handleOpen}
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderColor: '#667eea',
          color: 'white',
        }}
      />

      <Modal
        title={
          <div className="flex items-center gap-2">
            <RobotOutlined className="text-brand-blue text-xl" />
            <span className="font-semibold">
              AI Assistant - {resident.full_name}
            </span>
          </div>
        }
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
        width={700}
        style={{ top: 20 }}
        closeIcon={<CloseOutlined />}
      >
        <div className="flex h-[600px] flex-col">
          {/* Messages Container */}
          <div className="mb-4 flex-1 space-y-4 overflow-y-auto rounded-lg bg-gray-50 p-4">
            {messages.length === 0 ? (
              <Empty
                description="No messages yet"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === 'user'
                        ? 'bg-brand-blue text-white'
                        : 'border border-gray-200 bg-white'
                    }`}
                    style={{
                      boxShadow:
                        msg.role === 'assistant'
                          ? '0 1px 3px rgba(0,0,0,0.1)'
                          : 'none',
                    }}
                  >
                    {msg.role === 'assistant' && (
                      <div className="mb-2 flex items-center gap-2">
                        <RobotOutlined className="text-brand-blue" />
                        <span className="text-xs font-semibold text-gray-600">
                          AI Assistant
                        </span>
                      </div>
                    )}
                    <div
                      className={`whitespace-pre-wrap ${
                        msg.role === 'user' ? 'text-white' : 'text-gray-800'
                      }`}
                      style={{ lineHeight: 1.6 }}
                    >
                      {msg.content}
                    </div>
                    <div
                      className={`mt-2 text-xs ${
                        msg.role === 'user' ? 'text-blue-100' : 'text-gray-400'
                      }`}
                    >
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-lg border border-gray-200 bg-white p-3">
                  <Spin size="small" />
                  <span className="ml-2 text-gray-600">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex gap-2">
            <Input
              placeholder="Ask me anything about this resident..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
              size="large"
              style={{
                borderRadius: '8px',
                border: '2px solid #e5e7eb',
              }}
            />
            <MyButton
              iconType={AppIcon.CHAT}
              name=""
              onClick={handleSend}
              disabled={!input.trim() || loading}
              style={{
                background: input.trim()
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : '#e5e7eb',
                borderColor: input.trim() ? '#667eea' : '#e5e7eb',
                color: 'white',
                height: '40px',
                width: '40px',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          </div>

          {/* Info Banner */}
          <div className="mt-3 rounded bg-blue-50 p-2 text-center text-xs text-gray-600">
            💡 AI-generated responses. Always verify important information.
          </div>
        </div>
      </Modal>
    </>
  );
}
