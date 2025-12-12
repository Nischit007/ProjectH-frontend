import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Avatar, Card, Space, Typography, Spin, Empty, Tag } from 'antd';
import { UserOutlined, RobotOutlined, SoundOutlined } from '@ant-design/icons';
import type { RootState } from '@/store';
import { AsyncState } from '@/interfaces';
import './ChatMessages.css';

const { Text, Paragraph } = Typography;

// Enhanced markdown to HTML converter with minimal spacing
// Optimized markdown parser that creates proper HTML structure
// Enhanced markdown to HTML converter with fixed spacing and alignment
// Robust "Line-by-Line" parser that prevents nesting errors
// Final "Line-by-Line" parser that fixes the "double star" error
// Final corrected parser with subtle list styling
const markdownToHtml = (text: string): string => {
  if (!text) return '';

  const lines = text.split(/\r?\n/);
  let html = '';

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) return; // Skip empty lines

    // 1. Bold Headers (e.g., "**Key Findings:**")
    // Detects lines that are just "**Text:**"
    if (trimmed.startsWith('**') && trimmed.endsWith(':**')) {
      const title = trimmed.replace(/\*/g, '').replace(/:$/, '');
      html += `<h4 style="margin: 24px 0 8px 0; font-size: 14px; font-weight: 700; color: #111827; text-transform: uppercase;">${title}</h4>`;
    }
    // 2. Headings (e.g., "### Title")
    else if (trimmed.startsWith('###')) {
      const title = trimmed.replace(/^#+\s*/, '');
      html += `<h3 style="margin: 20px 0 12px 0; font-size: 16px; font-weight: 700; color: #111827;">${title}</h3>`;
    }
    // 3. Numbered Lists (e.g., "1. Medical Note...") - FIXED HERE
    // Removed background, padding, and reduced size to look like normal text
    else if (/^\d+\.\s/.test(trimmed)) {
      const content = trimmed.replace(/\*\*/g, ''); // Remove bolding
      html += `<div style="margin-top: 16px; margin-bottom: 4px; font-weight: 600; color: #111827; font-size: 14px;">${content}</div>`;
    }
    // 4. Key-Value Pairs (e.g., "Date: ...")
    else if (/^([A-Za-z\s]+):\s*.+/.test(trimmed)) {
      const colonIndex = trimmed.indexOf(':');
      const key = trimmed.substring(0, colonIndex).trim();
      const value = trimmed.substring(colonIndex + 1).trim()
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>');
      
      html += `<div style="margin-bottom: 4px; display: flex; align-items: baseline;">
        <span style="font-weight: 600; color: #374151; min-width: 60px; margin-right: 8px; font-size: 13px;">${key}:</span>
        <span style="color: #4b5563; flex: 1; font-size: 13px;">${value}</span>
      </div>`;
    }
    // 5. Bullet Points
    else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      const bulletContent = trimmed.replace(/^[-•]\s+/, '')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>');

      html += `<div style="display: flex; margin-bottom: 6px; align-items: flex-start;">
        <span style="margin-right: 8px; color: #9ca3af; font-size: 14px; line-height: 1.6;">•</span>
        <span style="color: #4b5563; line-height: 1.6; flex: 1; font-size: 14px;">${bulletContent}</span>
      </div>`;
    }
    // 6. Regular Text
    else {
      const content = trimmed
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>');
      html += `<div style="margin-bottom: 8px; line-height: 1.6; color: #4b5563; font-size: 14px;">${content}</div>`;
    }
  });

  return html;
};





interface DataCardProps {
  data: any;
  type?: string;
}

const DataCard: React.FC<DataCardProps> = ({ data, type }) => {
  if (!data) return null;

  // Don't render error objects
  if (data.error) {
    console.error('Data fetch error:', data.error);
    return null;
  }

  // Render vital signs
  if (type === 'vital_signs' || data.vital_signs) {
    const vitals = data.vital_signs || data;

    // Check if vitals object has any actual data
    const hasData =
      vitals &&
      (vitals.blood_pressure ||
        vitals.heart_rate ||
        vitals.temperature ||
        vitals.respiratory_rate ||
        vitals.oxygen_saturation);

    if (!hasData) return null;

    return (
      <Card size="small" className="data-card vital-signs-card">
        <Space direction="vertical" style={{ width: '100%' }}>
          <Text strong>Vital Signs</Text>
          {vitals.blood_pressure && (
            <div>
              <Text type="secondary">BP: </Text>
              <Text>{vitals.blood_pressure}</Text>
            </div>
          )}
          {vitals.heart_rate && (
            <div>
              <Text type="secondary">HR: </Text>
              <Text>{vitals.heart_rate} bpm</Text>
            </div>
          )}
          {vitals.temperature && (
            <div>
              <Text type="secondary">Temp: </Text>
              <Text>{vitals.temperature}°C</Text>
            </div>
          )}
          {vitals.respiratory_rate && (
            <div>
              <Text type="secondary">RR: </Text>
              <Text>{vitals.respiratory_rate} /min</Text>
            </div>
          )}
          {vitals.oxygen_saturation && (
            <div>
              <Text type="secondary">SpO2: </Text>
              <Text>{vitals.oxygen_saturation}%</Text>
            </div>
          )}
          {vitals.recorded_at && (
            <Text type="secondary" style={{ fontSize: '11px' }}>
              {new Date(vitals.recorded_at).toLocaleString()}
            </Text>
          )}
        </Space>
      </Card>
    );
  }

  // Don't render raw note cards - AI generates summary text instead
  // Notes data is passed to AI for context, not displayed as cards

  // Render wounds
  if (type === 'wounds' || data.wounds) {
    const wounds = Array.isArray(data.wounds)
      ? data.wounds
      : data.wounds
        ? [data.wounds]
        : [data];

    // Check if wounds array has actual data
    if (!wounds || wounds.length === 0 || !wounds[0]?.location) return null;

    return (
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        {wounds.map((wound: any, idx: number) => (
          <Card key={idx} size="small" className="data-card wound-card">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text strong>{wound.location || 'Wound'}</Text>
              {wound.stage && <Tag color="orange">Stage {wound.stage}</Tag>}
              {wound.length && wound.width && (
                <Text type="secondary">
                  Size: {wound.length} x {wound.width} cm
                </Text>
              )}
              {wound.description && (
                <Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0 }}>
                  {wound.description}
                </Paragraph>
              )}
              {wound.assessed_at && (
                <Text type="secondary" style={{ fontSize: '11px' }}>
                  {new Date(wound.assessed_at).toLocaleString()}
                </Text>
              )}
            </Space>
          </Card>
        ))}
      </Space>
    );
  }

  // Render notes
  if (type === 'notes' || data.notes) {
    const notes = Array.isArray(data.notes)
      ? data.notes
      : data.notes
        ? [data.notes]
        : [data];

    // Check if notes array has actual data
    if (!notes || notes.length === 0 || !notes[0]?.content) return null;

    return (
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        {notes.map((note: any, idx: number) => (
          <Card key={idx} size="small" className="data-card note-card">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text strong>{note.note_type || 'Note'}</Text>
              {note.content && (
                <div
                  dangerouslySetInnerHTML={{ __html: note.content }}
                  style={{ fontSize: '13px' }}
                />
              )}
              {note.created_at && (
                <Text type="secondary" style={{ fontSize: '11px' }}>
                  {new Date(note.created_at).toLocaleString()}
                </Text>
              )}
            </Space>
          </Card>
        ))}
      </Space>
    );
  }

  // Render forms
  if (type === 'forms' || data.forms) {
    const forms = Array.isArray(data.forms)
      ? data.forms
      : data.forms
        ? [data.forms]
        : [data];

    // Check if forms array has actual data
    if (!forms || forms.length === 0 || !forms[0]?.form_type) return null;

    return (
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        {forms.map((form: any, idx: number) => (
          <Card key={idx} size="small" className="data-card form-card">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text strong>{form.form_type || 'Form'}</Text>
              {form.status && (
                <Tag color={form.status === 'completed' ? 'green' : 'blue'}>
                  {form.status}
                </Tag>
              )}
              {form.submitted_at && (
                <Text type="secondary" style={{ fontSize: '11px' }}>
                  {new Date(form.submitted_at).toLocaleString()}
                </Text>
              )}
            </Space>
          </Card>
        ))}
      </Space>
    );
  }

  // Render tasks
  if (type === 'tasks' || data.tasks) {
    const tasks = Array.isArray(data.tasks)
      ? data.tasks
      : data.tasks
        ? [data.tasks]
        : [data];

    // Check if tasks array has actual data
    if (!tasks || tasks.length === 0 || !tasks[0]?.task_name) return null;

    return (
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        {tasks.map((task: any, idx: number) => (
          <Card key={idx} size="small" className="data-card task-card">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text strong>{task.task_name || 'Task'}</Text>
              <Space size="small" wrap>
                {task.priority && (
                  <Tag
                    color={
                      task.priority === 'HIGH'
                        ? 'red'
                        : task.priority === 'MEDIUM'
                          ? 'orange'
                          : 'green'
                    }
                  >
                    {task.priority}
                  </Tag>
                )}
                {task.status && (
                  <Tag color={task.is_completed ? 'success' : 'processing'}>
                    {task.status}
                  </Tag>
                )}
              </Space>
              {task.description && (
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {task.description}
                </Text>
              )}
              {task.end_date && (
                <Text type="secondary" style={{ fontSize: '11px' }}>
                  Due: {new Date(task.end_date).toLocaleDateString()}
                </Text>
              )}
            </Space>
          </Card>
        ))}
      </Space>
    );
  }

  // Generic data rendering - only if data has content
  if (Object.keys(data).length === 0) {
    return null;
  }

  return (
    <Card size="small" className="data-card">
      <pre style={{ margin: 0, fontSize: '12px', whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </Card>
  );
};

const ChatMessages: React.FC = () => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { currentSession, messagesState, suggestedQuestions } = useSelector(
    (state: RootState) => state.aiChat
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentSession?.messages]);

  if (!currentSession) {
    return (
      <div className="empty-state">
        <Empty
          description="No active chat session"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
        <Text
          type="secondary"
          style={{
            fontSize: '12px',
            marginTop: '8px',
            display: 'block',
            textAlign: 'center',
          }}
        >
          Ask me about residents, incidents, tasks, forms, or general facility
          operations
        </Text>
        <Text
          type="secondary"
          style={{
            fontSize: '11px',
            marginTop: '8px',
            display: 'block',
            textAlign: 'center',
          }}
        >
          💡 Context automatically adapts based on your current page
        </Text>
        {suggestedQuestions.length > 0 && (
          <Space
            direction="vertical"
            style={{ marginTop: '16px', width: '100%' }}
          >
            <Text type="secondary" style={{ fontSize: '12px' }}>
              Suggested questions:
            </Text>
            {suggestedQuestions.slice(0, 3).map((question, idx) => (
              <Card
                key={idx}
                size="small"
                hoverable
                className="suggested-question-card"
                style={{ fontSize: '12px' }}
              >
                {question}
              </Card>
            ))}
          </Space>
        )}
      </div>
    );
  }

  return (
    <div className="messages-list">
      {currentSession.messages.map((message) => {
        const isUser = message.role === 'user';
        const isSystem = message.role === 'system';

        return (
          <div
            key={message.id}
            className={`message-wrapper ${isUser ? 'user-message' : 'assistant-message'}`}
          >
            <Space align="start" size={8}>
              {!isUser && (
                <Avatar
                  icon={<RobotOutlined />}
                  style={{ backgroundColor: '#1890ff' }}
                  size="small"
                />
              )}
              <div className="message-content">
                <div className="message-bubble">
                  {message.metadata?.type === 'voice' && (
                    <Tag
                      icon={<SoundOutlined />}
                      color="blue"
                      style={{ marginBottom: '8px' }}
                    >
                      Voice
                    </Tag>
                  )}

                  {isSystem ? (
                    <Text
                      type="secondary"
                      style={{ fontSize: '12px', fontStyle: 'italic' }}
                    >
                      {message.content}
                    </Text>
                  ) : isUser ? (
                    <Paragraph
                      style={{
                        margin: 0,
                        whiteSpace: 'pre-wrap',
                        color: '#ffffff',
                      }}
                    >
                      {message.content}
                    </Paragraph>
                  ) : (
                    // Beautiful AI response card (matching voice command style)
                    <div
                      style={{
                        borderRadius: '8px',
                        border: '1px solid #bae6fd',
                        background: '#f0f9ff',
                        padding: '16px',
                      }}
                    >
                      <div
                        style={{
                          marginBottom: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <RobotOutlined
                          style={{ fontSize: '18px', color: '#0284c7' }}
                        />
                        <span
                          style={{
                            fontWeight: 600,
                            color: '#0c4a6e',
                          }}
                        >
                          AI Analysis
                        </span>
                      </div>
                      <div
                        dangerouslySetInnerHTML={{
                          __html: markdownToHtml(message.content),
                        }}
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.6',
                          color: '#1f2937',
                          margin: 0,
                        }}
                      />
                    </div>
                  )}

                  {message.metadata?.data &&
                    Object.keys(message.metadata.data).length > 0 &&
                    (() => {
                      // Check if data has actual content (not just empty arrays)
                      const hasActualData = Object.values(
                        message.metadata.data
                      ).some((value) =>
                        Array.isArray(value) ? value.length > 0 : !!value
                      );
                      return hasActualData;
                    })() && (
                      <div style={{ marginTop: '12px' }}>
                        <DataCard
                          data={message.metadata.data}
                          type={message.metadata.type}
                        />
                      </div>
                    )}
                </div>
                <Text
                  type="secondary"
                  style={{
                    fontSize: '11px',
                    marginTop: '4px',
                    display: 'block',
                  }}
                >
                  {new Date(message.timestamp).toLocaleTimeString()}
                </Text>
              </div>
              {isUser && (
                <Avatar
                  icon={<UserOutlined />}
                  style={{ backgroundColor: '#52c41a' }}
                  size="small"
                />
              )}
            </Space>
          </div>
        );
      })}

      {messagesState === AsyncState.LOADING && (
        <div className="typing-indicator">
          <Space>
            <Avatar
              icon={<RobotOutlined />}
              style={{ backgroundColor: '#1890ff' }}
              size="small"
            />
            <Spin size="small" />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              AI is thinking...
            </Text>
          </Space>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;
