const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple test route (Step 6 - add this before your other routes)
app.post('/api/test-signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Simple response without database
    res.json({
      message: 'Test successful!',
      user: { name, email },
      token: 'test_jwt_token'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));
app.use('/api/swaps', require('./routes/swaps'));

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'SlotSwapper Backend is running!' });
});

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/slotswapper';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🧪 Test route: POST http://localhost:${PORT}/api/test-signup`);
});