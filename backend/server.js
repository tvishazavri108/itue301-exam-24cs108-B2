const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

const requestLogger = require('./src/middleware/requestLogger');
const errorHandler = require('./src/middleware/errorHandler');
const authRoutes = require('./src/routes/auth');
const trainerRoutes = require('./src/routes/trainers');
const bookingRoutes = require('./src/routes/bookings');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the React dev server (port 3000) to call this API
app.use(cors());

// Parse JSON request bodies into req.body
app.use(express.json());

// Global logger: runs on EVERY request
app.use(requestLogger);

// Public + protected routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/trainers', trainerRoutes);
app.use('/api/v1/bookings', bookingRoutes);

// Global error handler MUST be the last middleware
app.use(errorHandler);

// Connect to MongoDB, then start listening
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err);
    process.exit(1);
  });
