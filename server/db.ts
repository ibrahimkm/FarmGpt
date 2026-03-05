import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database(path.join(__dirname, 'agri.db'));

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'farmer',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS disease_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    image_url TEXT,
    diagnosis TEXT,
    recommendations TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS market_prices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    crop_name TEXT NOT NULL,
    price REAL NOT NULL,
    unit TEXT NOT NULL,
    location TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed some market data if empty
const count = db.prepare('SELECT COUNT(*) as count FROM market_prices').get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare('INSERT INTO market_prices (crop_name, price, unit, location) VALUES (?, ?, ?, ?)');
  insert.run('Wheat', 2200, 'Quintal', 'Punjab');
  insert.run('Rice', 1900, 'Quintal', 'Andhra Pradesh');
  insert.run('Tomato', 40, 'Kg', 'Maharashtra');
  insert.run('Potato', 25, 'Kg', 'Uttar Pradesh');
}

export default db;
