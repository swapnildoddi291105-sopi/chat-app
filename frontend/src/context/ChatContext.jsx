import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import { connectSocket, getSocket, disconnectSocket } from '../services/socket';
import { loginUser as apiLogin, getMessages } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChatContext = createContext(null);

const initialState = {
  user: null,
  messages: [],
  onlineUsers: [],
  isConnected: false,
  typingUsers: {},
  loading: false,
  error: null,
  theme: 'light',
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_ONLINE_USERS':
      return { ...state, onlineUsers: action.payload };
    case 'SET_CONNECTED':
      return { ...state, isConnected: action.payload };
    case 'SET_TYPING':
      return {
        ...state,
        typingUsers: { ...state.typingUsers, [action.payload.userId]: action.payload.username },
      };
    case 'CLEAR_TYPING':
      const { [action.payload]: _, ...rest } = state.typingUsers;
      return { ...state, typingUsers: rest };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'LOGOUT':
      return { ...initialState, theme: state.theme };
    case 'ADD_SYSTEM_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    default:
      return state;
  }
};

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const socketRef = useRef(null);

  const setupSocketListeners = useCallback((socket) => {
    socket.on('connect', () => {
      dispatch({ type: 'SET_CONNECTED', payload: true });
    });

    socket.on('disconnect', () => {
      dispatch({ type: 'SET_CONNECTED', payload: false });
    });

    socket.on('connect_error', () => {
      dispatch({ type: 'SET_CONNECTED', payload: false });
    });

    socket.on('previous_messages', (messages) => {
      dispatch({ type: 'SET_MESSAGES', payload: messages });
    });

    socket.on('new_message', (message) => {
      dispatch({ type: 'ADD_MESSAGE', payload: message });
    });

    socket.on('online_users', (users) => {
      dispatch({ type: 'SET_ONLINE_USERS', payload: users });
    });

    socket.on('user_joined', (data) => {
      dispatch({
        type: 'ADD_SYSTEM_MESSAGE',
        payload: {
          id: `sys-${Date.now()}`,
          type: 'system',
          text: `${data.username} joined the chat`,
          timestamp: data.timestamp,
        },
      });
    });

    socket.on('user_left', (data) => {
      dispatch({
        type: 'ADD_SYSTEM_MESSAGE',
        payload: {
          id: `sys-${Date.now()}`,
          type: 'system',
          text: `${data.username} left the chat`,
          timestamp: data.timestamp,
        },
      });
    });

    socket.on('user_typing', (data) => {
      dispatch({ type: 'SET_TYPING', payload: data });
    });

    socket.on('user_stop_typing', (data) => {
      dispatch({ type: 'CLEAR_TYPING', payload: data.userId });
    });

    socket.on('error_message', (error) => {
      dispatch({ type: 'SET_ERROR', payload: error });
    });
  }, []);

  const login = useCallback(async (username) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    try {
      const { user } = await apiLogin(username);
      dispatch({ type: 'SET_USER', payload: user });
      await AsyncStorage.setItem('chat_username', username);

      const socket = connectSocket(user.id, user.username);
      socketRef.current = socket;
      setupSocketListeners(socket);

      const { messages } = await getMessages();
      dispatch({ type: 'SET_MESSAGES', payload: messages });

      dispatch({ type: 'SET_LOADING', payload: false });
      return user;
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      dispatch({ type: 'SET_LOADING', payload: false });
      throw err;
    }
  }, [setupSocketListeners]);

  const sendMessage = useCallback((text) => {
    const socket = getSocket();
    if (socket && text.trim()) {
      socket.emit('send_message', { text: text.trim() });
    }
  }, []);

  const emitTyping = useCallback(() => {
    const socket = getSocket();
    if (socket) socket.emit('typing');
  }, []);

  const emitStopTyping = useCallback(() => {
    const socket = getSocket();
    if (socket) socket.emit('stop_typing');
  }, []);

  const logout = useCallback(async () => {
    disconnectSocket();
    socketRef.current = null;
    await AsyncStorage.removeItem('chat_username');
    dispatch({ type: 'LOGOUT' });
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({
      type: 'SET_THEME',
      payload: state.theme === 'light' ? 'dark' : 'light',
    });
  }, [state.theme]);

  useEffect(() => {
    return () => {
      disconnectSocket();
    };
  }, []);

  const value = {
    ...state,
    login,
    logout,
    sendMessage,
    emitTyping,
    emitStopTyping,
    toggleTheme,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};
