const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'electro_pi_super_secret_jwt_key_2024';

function generateToken(userId) {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { generateToken, verifyToken };
