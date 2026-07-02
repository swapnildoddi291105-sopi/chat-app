const messageStore = require('../models/message');

const getMessages = (_req, res, next) => {
  try {
    const messages = messageStore.getMessages(50);
    res.json({ messages });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMessages };
