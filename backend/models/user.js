const { v4: uuidv4 } = require('uuid');

class UserStore {
  constructor() {
    this.users = new Map();
  }

  addUser(username) {
    const id = uuidv4();
    const user = { id, username };
    this.users.set(id, user);
    return user;
  }

  getUser(id) {
    return this.users.get(id) || null;
  }

  removeUser(id) {
    this.users.delete(id);
  }
}

module.exports = new UserStore();
