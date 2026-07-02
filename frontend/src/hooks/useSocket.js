import { useChat } from '../context/ChatContext';

export const useSocket = () => {
  const { isConnected, onlineUsers, typingUsers } = useChat();
  return { isConnected, onlineUsers, typingUsers };
};
