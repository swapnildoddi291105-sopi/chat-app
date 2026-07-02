const { v4: uuidv4 } = require('uuid');

class MessageStore {
  constructor() {
    this.messages = [];
    this.maxMessages = 200;
  }

  addMessage({ userId, username, text }) {
    const message = {
      id: uuidv4(),
      userId,
      username,
      text,
      timestamp: new Date().toISOString(),
    };
    this.messages.push(message);
    if (this.messages.length > this.maxMessages) {
      this.messages = this.messages.slice(-this.maxMessages);
    }
    return message;
  }

  getMessages(limit = 50) {
    return this.messages.slice(-limit);
  }
}

module.exports = new MessageStore();
