const pool = require('../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Register user
exports.registerUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    // เช็คว่ามี user ซ้ำหรือไม่
    const [rows] = await pool.query('SELECT * FROM users WHERE username=?', [username]);
    if (rows.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // insert user
    const [result] = await pool.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword]
    );

    // สร้าง token
    const token = jwt.sign({ id: result.insertId }, 'your_jwt_secret', { expiresIn: '1h' });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login user
exports.authUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE username=?', [username]);
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const user = rows[0];

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const token = jwt.sign({ id: user.id }, 'your_jwt_secret', { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Logout user (blacklist token)
exports.logoutUser = async (req, res) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(400).send({ message: 'No token provided.' });

  try {
    await pool.query('INSERT INTO blacklists (token) VALUES (?)', [token]);
    res.status(200).send({ message: 'User logged out successfully.' });
  } catch (error) {
    res.status(500).send({ message: 'Error logging out user.' });
  }
};
