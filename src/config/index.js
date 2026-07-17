const path = require('path');
require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
  dbPath: process.env.DB_PATH || path.resolve(__dirname, '../../database.sqlite'),
  uploadDir: process.env.UPLOAD_DIR || path.resolve(__dirname, '../../uploads'),
  defaultAdminPassword: process.env.DEFAULT_ADMIN_PASSWORD || 'admin123',
};

if (!config.jwtSecret) {
  // Fallback matches the legacy hard-coded secret so existing tokens stay valid.
  config.jwtSecret = 'super-secret-thermocore-key';
  console.warn('[config] JWT_SECRET is not set — using insecure default. Set it in .env before deploying.');
}

module.exports = config;
