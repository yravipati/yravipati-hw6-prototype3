const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'eventus.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Initialize database schema
const initialize = () => {
  db.run(`
    CREATE TABLE IF NOT EXISTS user_profiles (
      id TEXT PRIMARY KEY,
      career_interests TEXT NOT NULL,
      skills TEXT NOT NULL,
      class_year TEXT NOT NULL,
      primary_goals TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('User profiles table ready');
    }
  });
};

// Create user profile
const createUserProfile = (profile, callback) => {
  const sql = `
    INSERT INTO user_profiles (id, career_interests, skills, class_year, primary_goals, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  
  db.run(
    sql,
    [profile.id, profile.career_interests, profile.skills, profile.class_year, profile.primary_goals, profile.created_at],
    callback
  );
};

// Get user profile by ID
const getUserProfile = (userId, callback) => {
  const sql = 'SELECT * FROM user_profiles WHERE id = ?';
  db.get(sql, [userId], callback);
};

// Get all profiles
const getAllProfiles = (callback) => {
  const sql = 'SELECT * FROM user_profiles ORDER BY created_at DESC';
  db.all(sql, [], callback);
};

module.exports = {
  initialize,
  createUserProfile,
  getUserProfile,
  getAllProfiles
};

