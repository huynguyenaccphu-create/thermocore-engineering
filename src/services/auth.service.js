const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config');
const { get } = require('../utils/dbAsync');

const login = async (username, password) => {
  const user = await get('SELECT * FROM users WHERE username = ?', [username]);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    const err = new Error('Invalid username or password');
    err.status = 401;
    throw err;
  }
  const payload = { id: user.id, username: user.username, role: user.role };
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
  return { token, user: payload };
};

module.exports = { login };
