const sqlite3 = require('sqlite3').verbose();
const config = require('./index');
const schema = require('../models/schema');

const db = new sqlite3.Database(config.dbPath, (err) => {
  if (err) {
    console.error('Error connecting to the database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

schema.init(db);

module.exports = db;
