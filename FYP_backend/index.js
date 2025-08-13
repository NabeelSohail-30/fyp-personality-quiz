const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Route imports
const authRoutes = require('./routes/auth');
const quizRoutes = require('./routes/quizRoutes');
const insightRoutes = require('./routes/insightRoutes');
const chatHistoryRoutes = require('./routes/chatHistory'); 
const chatRoutes = require('./routes/chatRoutes');

// Route usage
app.use('/user', authRoutes);       // /user/signup, /user/login
app.use('/user', quizRoutes);       // /user/submit-quiz
app.use('/user', insightRoutes);    // /user/analyze-text
app.use('/user', chatHistoryRoutes); // /user/chat-history
app.use('/user', chatRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
  next();
});

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
