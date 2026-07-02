const userStore = require('../models/user');

const login = (req, res, next) => {
  try {
    const { username } = req.body;

    if (!username || !username.trim()) {
      return res.status(400).json({ error: 'Username is required' });
    }

    const sanitized = username.trim().slice(0, 30);

    const user = userStore.addUser(sanitized);

    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

module.exports = { login };
