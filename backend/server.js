const app = require('./app');
const pool = require('./db');
const port = process.env.PORT || 5000;

async function startServer() {
  try {
    // ทดลอง query
    const [rows] = await pool.query('SELECT NOW() as now');
    console.log('✅ Connected to MySQL');
    console.log('DB Time:', rows[0].now);

    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });
  } catch (err) {
    console.error('❌ Cannot connect to MySQL:', err);
  }
}

startServer();
