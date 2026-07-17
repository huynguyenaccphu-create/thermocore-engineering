const express = require('express');
const cors = require('cors');
const path = require('path');
const v1Routes = require('./routes/v1');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML pages, assets, uploads) from the project root
const rootDir = path.join(__dirname, '..');
app.use(express.static(rootDir));

// API Routes — versioned, with /api kept as an alias so existing frontend calls keep working
app.use('/api/v1', v1Routes);
app.use('/api', v1Routes);

app.get('/', (req, res) => {
  res.sendFile('ASHRAE Student Branch.dc.html', { root: rootDir });
});

app.use(errorHandler);

module.exports = app;
