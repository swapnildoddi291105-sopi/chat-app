const messageStore = require('../models/message');

const onlineUsers = new Map();

const connectSocket = (io) => {
  io.on('connection', (socket) => {
    const { userId, username } = socket.handshake.auth || {};

    if (!userId || !username) {
      socket.emit('error_message', 'Authentication required');
      socket.disconnect(true);
      return;
    }

    onlineUsers.set(userId, { id: userId, username, socketId: socket.id });

    socket.emit('previous_messages', messageStore.getMessages(50));

    const userList = Array.from(onlineUsers.values()).map((u) => ({
      id: u.id,
      username: u.username,
    }));
    io.emit('online_users', userList);

    io.emit('user_joined', {
      userId,
      username,
      timestamp: new Date().toISOString(),
    });

    socket.on('send_message', (data) => {
      if (!data.text || !data.text.trim()) return;

      const message = messageStore.addMessage({
        userId,
        username,
        text: data.text.trim(),
      });

      io.emit('new_message', message);
    });

    socket.on('typing', () => {
      socket.broadcast.emit('user_typing', { userId, username });
    });

    socket.on('stop_typing', () => {
      socket.broadcast.emit('user_stop_typing', { userId });
    });

    socket.on('disconnect', () => {
      onlineUsers.delete(userId);

      const updatedList = Array.from(onlineUsers.values()).map((u) => ({
        id: u.id,
        username: u.username,
      }));
      io.emit('online_users', updatedList);

      io.emit('user_left', {
        userId,
        username,
        timestamp: new Date().toISOString(),
      });
    });
  });
};

module.exports = connectSocket;
