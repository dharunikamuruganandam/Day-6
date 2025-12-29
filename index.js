require('dotenv').config();
const express = require('express');
const path = require('path');
const userRoutes = require('./routes/user.routes');

const app = express();

// Middleware
app.use(express.json());

// Serve static files from public folder
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

// API routes
app.use('/api/users', userRoutes);

// Root route -> serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
