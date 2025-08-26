const pool = require('../db');

// Get all books
exports.getAllBooks = async (req, res) => {
  try {
    const [books] = await pool.query('SELECT * FROM books');
    res.json(books);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get book by id
exports.getBookById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Book not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Add new book
exports.addBook = async (req, res) => {
  console.log("📩 req.body:", req.body);
  console.log("📷 req.file:", req.file);
  const { title, author, description, price, category } = req.body;
  const imageUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null;

  try {
    const [result] = await pool.query(
      'INSERT INTO books (title, author, description, price, imageUrl, category) VALUES (?, ?, ?, ?, ?, ?)',
      [title, author, description, price, imageUrl, category]
    );
    res.json({ message: 'Book added!', bookId: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update book
exports.updateBook = async (req, res) => {
  const { title, author, description, price, category } = req.body;
  const imageUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null;

  try {
    const [result] = await pool.query('UPDATE books SET title=?, author=?, description=?, price=?, imageUrl=?, category=? WHERE id=?',
      [title, author, description, price, imageUrl, category, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book updated!' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete book
exports.deleteBook = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM books WHERE id=?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
