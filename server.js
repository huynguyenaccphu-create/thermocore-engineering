const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the root directory
// This allows serving the existing HTML, CSS, JS, assets, and uploads
app.use(express.static(path.join(__dirname)));

// API Routes
app.use('/api', apiRoutes);

// Fallback for HTML routing if needed, but static server handles .dc.html directly
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'ASHRAE Student Branch.dc.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
