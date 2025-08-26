// middleware/auth.js
const jwt = require('jsonwebtoken');
const Blacklist = require('../models/Blacklist');

const verifyToken = async (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send('Token is required.');

  const blacklistedToken = await Blacklist.findOne({ token });
  if (blacklistedToken) return res.status(403).send('Token is blacklisted.');

  jwt.verify(token, 'your_jwt_secret', (err, decoded) => {
    if (err) return res.status(500).send('Failed to authenticate token.');
    req.userId = decoded.id;
    next();
  });
};

module.exports = verifyToken;
