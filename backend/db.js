const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '01470147',
  database: 'bookstore',
  waitForConnections: true,
  connectionLimit: 10,   // จำนวน connection พร้อมใช้
  queueLimit: 0
});

module.exports = pool;
