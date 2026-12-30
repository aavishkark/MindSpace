require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./db');
const userRouter = require('./Routes/users.routes');

const app = express();
const PORT = process.env.PORT || 4500;
const allowedOrigins = process.env.CLIENT_URL
  ? [process.env.CLIENT_URL]
  : ['http://localhost:5173', 'http://localhost:3000'];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ msg: 'AuraMind API is running.' });
});

app.use('/api/users', userRouter);

app.use((req, res) => {
  res.status(404).json({ msg: 'Route not found.' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(err.status || 500).json({ msg: err.message || 'Internal server error.' });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
