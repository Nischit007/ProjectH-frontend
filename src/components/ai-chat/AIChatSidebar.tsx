import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useParams } from 'react-router';
import { Button, Drawer, Badge, Space, Typography, Divider } from 'antd';
import {
  CloseOutlined,
  MinusOutlined,
  PlusOutlined,
  DeleteOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import { AIChatActions } from '@/store/slices';
import type { RootState } from '@/store';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import './AIChatSidebar.css';

const { Text } = Typography;

const AIChatSidebar: React.FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const params = useParams();

  const { isOpen, isMinimized, currentSession, sessions, contextData } =
    useSelector((state: RootState) => state.aiChat);

  const currentResident = useSelector(
    (state: RootState) => state.resident?.resident?.details
  );

  // Use ref to track previous context to avoid infinite loops
  const prevContextRef = React.useRef<{ residentId?: number; page?: string }>(
    {}
  );

  // Update context based on URL and page
  useEffect(() => {
    const pathname = location.pathname;
    let residentId: number | undefined;
    let residentName: string | undefined;
    let currentPage = 'General';

    // Extract resident ID and specific page from URL
    const residentMatch = pathname.match(/\/residents\/details\/(\d+)/);
    if (residentMatch) {
      residentId = parseInt(residentMatch[1], 10);

      // Detect sub-pages within resident details
      if (pathname.includes('/care-plan')) {
        currentPage = 'Care Plan';
      } else if (pathname.includes('/charts')) {
        if (pathname.includes('/vital-signs')) {
          currentPage = 'Vital Signs Chart';
        } else if (pathname.includes('/wounds')) {
          currentPage = 'Wounds Chart';
        } else {
          currentPage = 'Charts';
        }
      } else if (pathname.includes('/notes')) {
        currentPage = 'Notes';
      } else if (pathname.includes('/forms')) {
        currentPage = 'Forms';
      } else if (pathname.includes('/tasks')) {
        currentPage = 'Tasks';
      } else if (pathname.includes('/handover')) {
        currentPage = 'Handover';
      } else if (pathname.includes('/incidents')) {
        currentPage = 'Incidents';
      } else {
        currentPage = 'Resident Details';
      }

      // Use Redux resident if available and matches URL
      if (currentResident && Number(currentResident.id) === residentId) {
        residentName = `${currentResident.first_name} ${currentResident.last_name}`;
      }
    } else if (pathname.includes('/incidents')) {
      currentPage = 'Incidents';
    } else if (pathname.includes('/charts')) {
      currentPage = 'Charts';
    } else if (pathname.includes('/notes')) {
      currentPage = 'Notes';
    } else if (pathname.includes('/forms')) {
      currentPage = 'Forms';
    } else if (pathname.includes('/tasks')) {
      currentPage = 'Tasks';
    } else if (pathname.includes('/residents')) {
      currentPage = 'Residents';
    } else if (pathname === '/') {
      currentPage = 'Home';
    }

    // Check if context changed using ref (not contextData from state)
    const contextChanged =
      prevContextRef.current.residentId !== residentId ||
      prevContextRef.current.page !== currentPage;

    // Clear chat history if context changed
    if (contextChanged && currentSession) {
      dispatch(AIChatActions.clearCurrentSession());
    }

    // Update ref for next comparison
    prevContextRef.current = { residentId, page: currentPage };

    // Only update context if it actually changed
    if (contextChanged || !contextData.currentResident) {
      dispatch(
        AIChatActions.setContextData({
          currentResident: residentId
            ? {
                id: residentId,
                name: residentName || `Resident ${residentId}`,
              }
            : undefined,
          currentPage,
          recentActivity: contextData.recentActivity,
        })
      );

      // Fetch resident name from backend if not available
      if (residentId && !residentName) {
        fetch(
          `http://localhost:8002/api/v1/ai-chat/resident-name/${residentId}`
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.name) {
              dispatch(AIChatActions.updateResidentName(data.name));
            }
          })
          .catch((err) => console.error('Failed to fetch resident name:', err));
      }
    }
  }, [location.pathname, currentResident, dispatch, currentSession]);

  // Auto-create session when sidebar opens if no current session
  useEffect(() => {
    if (isOpen && !currentSession && !isMinimized) {
      if (contextData.currentResident) {
        dispatch(
          AIChatActions.createNewSession({
            residentId: contextData.currentResident.id,
            residentName: contextData.currentResident.name,
          })
        );
      } else {
        dispatch(AIChatActions.createNewSession({}));
      }
    }
  }, [
    isOpen,
    currentSession,
    isMinimized,
    contextData.currentResident,
    dispatch,
  ]);

  const handleClose = () => {
    dispatch(AIChatActions.closeSidebar());
  };

  const handleToggleMinimize = () => {
    dispatch(AIChatActions.toggleMinimize());
  };

  const handleNewSession = () => {
    if (contextData.currentResident) {
      dispatch(
        AIChatActions.createNewSession({
          residentId: contextData.currentResident.id,
          residentName: contextData.currentResident.name,
        })
      );
    } else {
      dispatch(AIChatActions.createNewSession({}));
    }
  };

  const handleClearSession = () => {
    dispatch(AIChatActions.clearCurrentSession());
  };

  return (
    <Drawer
      title={
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Space>
            <MessageOutlined />
            <Text strong>AI Assistant</Text>
            {contextData.currentResident && (
              <Badge
                count={contextData.currentResident.name}
                style={{ backgroundColor: '#1890ff' }}
              />
            )}
            {contextData.currentPage && (
              <Badge
                count={contextData.currentPage}
                style={{ backgroundColor: '#52c41a' }}
              />
            )}
          </Space>
          <Space>
            <Button
              type="text"
              size="small"
              icon={isMinimized ? <PlusOutlined /> : <MinusOutlined />}
              onClick={handleToggleMinimize}
              title={isMinimized ? 'Expand' : 'Minimize'}
            />
            <Button
              type="text"
              size="small"
              icon={<CloseOutlined />}
              onClick={handleClose}
            />
          </Space>
        </Space>
      }
      placement="right"
      open={isOpen}
      onClose={handleClose}
      width={800}
      className="ai-chat-sidebar"
      styles={{
        body: {
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          height: isMinimized ? '0' : 'calc(100vh - 55px)',
        },
      }}
      closeIcon={null}
    >
      {!isMinimized && (
        <>
          {/* Session Management */}
          <div className="session-header">
            <Space
              style={{
                width: '100%',
                justifyContent: 'space-between',
                padding: '12px 16px',
              }}
            >
              <Space>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {sessions.length} session{sessions.length !== 1 ? 's' : ''}
                </Text>
              </Space>
              <Space>
                {currentSession && (
                  <Button
                    type="text"
                    size="small"
                    icon={<DeleteOutlined />}
                    onClick={handleClearSession}
                    danger
                    title="Clear current session"
                  />
                )}
                <Button type="primary" size="small" onClick={handleNewSession}>
                  New Chat
                </Button>
              </Space>
            </Space>
            <Divider style={{ margin: 0 }} />
          </div>

          {/* Messages Area */}
          <div className="messages-container">
            <ChatMessages />
          </div>

          {/* Input Area */}
          <div className="input-container">
            <ChatInput />
          </div>
        </>
      )}
    </Drawer>
  );
};

export default AIChatSidebar;
