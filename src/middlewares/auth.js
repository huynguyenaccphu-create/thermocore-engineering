const jwt = require('jsonwebtoken');
const config = require('../config');

// Verifies the Bearer token and attaches the decoded user to req.user.
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });

  jwt.verify(token, config.jwtSecret, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Role-based access control: use after authenticateToken, e.g. requireRole('admin').
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Insufficient permissions' });
  }
  next();
};

const requireAdmin = [authenticateToken, requireRole('admin')];

module.exports = { authenticateToken, requireRole, requireAdmin };
