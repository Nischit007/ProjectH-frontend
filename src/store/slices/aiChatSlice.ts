import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { AsyncState } from '@/interfaces';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: {
    type?: 'voice' | 'text' | 'quick_action';
    residentId?: number;
    chartType?: string;
    formType?: string;
    attachments?: any[];
    data?: any;
  };
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
  residentId?: number;
  residentName?: string;
}

interface AIChatState {
  isOpen: boolean;
  isMinimized: boolean;
  currentSession: ChatSession | null;
  sessions: ChatSession[];
  messagesState: AsyncState;
  isListening: boolean;
  suggestedQuestions: string[];
  contextData: {
    currentResident?: any;
    currentPage?: string;
    recentActivity?: any[];
  };
}

const initialState: AIChatState = {
  isOpen: false,
  isMinimized: false,
  currentSession: null,
  sessions: [],
  messagesState: AsyncState.IDLE,
  isListening: false,
  suggestedQuestions: [],
  contextData: {},
};

const aiChatSlice = createSlice({
  name: 'aiChat',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isOpen = !state.isOpen;
      if (state.isOpen) state.isMinimized = false;
    },
    closeSidebar: (state) => {
      state.isOpen = false;
    },
    openSidebar: (state) => {
      state.isOpen = true;
      state.isMinimized = false;
      // Auto-create session if none exists
      if (!state.currentSession) {
        const newSession: ChatSession = {
          id: Date.now().toString(),
          title: state.contextData.currentResident
            ? `Chat - ${state.contextData.currentResident.name}`
            : 'New Conversation',
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date(),
          residentId: state.contextData.currentResident?.id,
          residentName: state.contextData.currentResident?.name,
        };
        state.currentSession = newSession;
        state.sessions.unshift(newSession);
      }
    },
    toggleMinimize: (state) => {
      state.isMinimized = !state.isMinimized;
    },
    setCurrentSession: (state, action: PayloadAction<ChatSession>) => {
      state.currentSession = action.payload;
    },
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      if (state.currentSession) {
        state.currentSession.messages.push(action.payload);
        state.currentSession.updatedAt = new Date();
      }
    },
    updateMessage: (state, action: PayloadAction<ChatMessage>) => {
      if (state.currentSession) {
        const existingIndex = state.currentSession.messages.findIndex(
          (msg) => msg.id === action.payload.id
        );
        if (existingIndex >= 0) {
          state.currentSession.messages[existingIndex] = action.payload;
        } else {
          state.currentSession.messages.push(action.payload);
        }
        state.currentSession.updatedAt = new Date();
      }
    },
    createNewSession: (
      state,
      action: PayloadAction<{ residentId?: number; residentName?: string }>
    ) => {
      const newSession: ChatSession = {
        id: Date.now().toString(),
        title: action.payload.residentName
          ? `Chat - ${action.payload.residentName}`
          : 'New Conversation',
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        residentId: action.payload.residentId,
        residentName: action.payload.residentName,
      };
      state.currentSession = newSession;
      state.sessions.unshift(newSession);
    },
    setMessagesState: (state, action: PayloadAction<AsyncState>) => {
      state.messagesState = action.payload;
    },
    setIsListening: (state, action: PayloadAction<boolean>) => {
      state.isListening = action.payload;
    },
    setSuggestedQuestions: (state, action: PayloadAction<string[]>) => {
      state.suggestedQuestions = action.payload;
    },
    setContextData: (state, action: PayloadAction<any>) => {
      state.contextData = { ...state.contextData, ...action.payload };
    },
    updateResidentName: (state, action: PayloadAction<string>) => {
      if (state.contextData.currentResident) {
        state.contextData.currentResident.name = action.payload;
      }
      if (state.currentSession) {
        state.currentSession.residentName = action.payload;
        state.currentSession.title = `Chat - ${action.payload}`;
      }
    },
    clearCurrentSession: (state) => {
      state.currentSession = null;
    },
    deleteSession: (state, action: PayloadAction<string>) => {
      state.sessions = state.sessions.filter((s) => s.id !== action.payload);
      if (state.currentSession?.id === action.payload) {
        state.currentSession = null;
      }
    },
  },
});

export const AIChatActions = aiChatSlice.actions;
export default aiChatSlice.reducer;
