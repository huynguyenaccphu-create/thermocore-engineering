const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to the database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

const initializeDB = () => {
  db.serialize(() => {
    // 1. Users
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password_hash TEXT,
      role TEXT DEFAULT 'admin'
    )`);

    // Create default admin if not exists
    db.get("SELECT * FROM users WHERE username = 'admin'", (err, row) => {
      if (!row) {
        const hash = bcrypt.hashSync('admin123', 10);
        db.run(`INSERT INTO users (username, password_hash) VALUES ('admin', ?)`, [hash]);
        console.log('Created default admin user (admin / admin123)');
      }
    });

    // 2. Categories
    db.run(`CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      type TEXT -- 'news', 'activities', 'awards'
    )`);

    // 3. Activities
    db.run(`CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      cover_image TEXT,
      description TEXT,
      content TEXT,
      event_date TEXT,
      event_location TEXT,
      category_id INTEGER,
      organizer TEXT,
      status TEXT DEFAULT 'upcoming',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories (id)
    )`);

    // 4. Activity Images (Gallery)
    db.run(`CREATE TABLE IF NOT EXISTS activity_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      activity_id INTEGER,
      image_url TEXT,
      FOREIGN KEY (activity_id) REFERENCES activities (id) ON DELETE CASCADE
    )`);

    // 5. Awards
    db.run(`CREATE TABLE IF NOT EXISTS awards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      award_name TEXT,
      recipient TEXT,
      organization TEXT,
      year TEXT,
      description TEXT,
      image TEXT,
      certificate TEXT,
      category_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories (id)
    )`);

    // 6. Honored People (Hall of Fame)
    db.run(`CREATE TABLE IF NOT EXISTS honored_people (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT,
      position TEXT,
      avatar TEXT,
      biography TEXT,
      achievements TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 7. Honored Awards (Awards received by people in Hall of Fame)
    db.run(`CREATE TABLE IF NOT EXISTS honored_awards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      person_id INTEGER,
      award_name TEXT,
      year TEXT,
      FOREIGN KEY (person_id) REFERENCES honored_people (id) ON DELETE CASCADE
    )`);

    // 8. Honored Gallery
    db.run(`CREATE TABLE IF NOT EXISTS honored_gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      person_id INTEGER,
      image_url TEXT,
      FOREIGN KEY (person_id) REFERENCES honored_people (id) ON DELETE CASCADE
    )`);

    // 9. News
    db.run(`CREATE TABLE IF NOT EXISTS news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      thumbnail TEXT,
      content TEXT,
      category_id INTEGER,
      publish_date TEXT,
      author TEXT,
      tags TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories (id)
    )`);

    // Add some default categories if they don't exist
    db.get("SELECT count(*) as count FROM categories", (err, row) => {
      if (row && row.count === 0) {
        const stmt = db.prepare("INSERT INTO categories (name, type) VALUES (?, ?)");
        stmt.run('Announcement', 'news');
        stmt.run('Workshop', 'news');
        stmt.run('News', 'news');
        stmt.run('Notice', 'news');
        stmt.run('Seminar', 'activities');
        stmt.run('Field Trip', 'activities');
        stmt.run('Competition', 'activities');
        stmt.run('Recognition', 'awards');
        stmt.finalize();
      }
    });
  });
};

initializeDB();

module.exports = db;
