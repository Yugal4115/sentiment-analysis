import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Database from 'better-sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'app.db');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new Database(DB_PATH);

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    comment TEXT NOT NULL,
    language TEXT NOT NULL,
    sentiment TEXT NOT NULL,
    confidence INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );
`);

// Seed some mock data when empty
const existing = db.prepare('SELECT COUNT(1) as count FROM submissions').get();
if (existing.count === 0) {
  const insert = db.prepare(`
    INSERT INTO submissions (name, email, comment, language, sentiment, confidence, created_at)
    VALUES (@name, @email, @comment, @language, @sentiment, @confidence, @created_at)
  `);
  const now = new Date();

  insert.run({
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    comment: 'The new tax portal is very confusing to navigate.',
    language: 'English',
    sentiment: 'Negative',
    confidence: 92,
    created_at: now.toISOString(),
  });

  insert.run({
    name: 'Priya Patel',
    email: 'priya@example.com',
    comment: 'Excellent initiative by the government. Process was smooth.',
    language: 'English',
    sentiment: 'Positive',
    confidence: 98,
    created_at: now.toISOString(),
  });
}

const app = express();
app.use(cors());
app.use(express.json());

const detectLanguage = (_text: string) => {
  // Simplified language detection for now (backend only supports English).
  return 'English';
};

const randomSentiment = () => {
  const options: Array<'Positive' | 'Neutral' | 'Negative'> = ['Positive', 'Neutral', 'Negative'];
  return options[Math.floor(Math.random() * options.length)];
};

const randomConfidence = () => Math.floor(Math.random() * (99 - 75 + 1)) + 75;

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/analyze', (req, res) => {
  const { name, email, comment } = req.body;
  if (!comment || typeof comment !== 'string') {
    return res.status(400).json({ error: 'Missing required field: comment' });
  }

  const payload = {
    name: name?.toString() || 'Anonymous',
    email: email?.toString() || 'anonymous@example.com',
    comment: comment.toString(),
  };

  const language = detectLanguage(payload.comment);
  const sentiment = randomSentiment();
  const confidence = randomConfidence();
  const createdAt = new Date().toISOString();

  const insert = db.prepare(`
    INSERT INTO submissions (name, email, comment, language, sentiment, confidence, created_at)
    VALUES (@name, @email, @comment, @language, @sentiment, @confidence, @created_at)
  `);

  const result = insert.run({
    ...payload,
    language,
    sentiment,
    confidence,
    created_at: createdAt,
  });

  res.json({
    id: result.lastInsertRowid,
    name: payload.name,
    email: payload.email,
    comment: payload.comment,
    language,
    sentiment,
    confidence,
    createdAt,
  });
});

app.get('/api/submissions', (req, res) => {
  const { email } = req.query;
  let rows;

  if (email && typeof email === 'string') {
    rows = db.prepare('SELECT * FROM submissions WHERE email = ? ORDER BY id DESC').all(email);
  } else {
    rows = db.prepare('SELECT * FROM submissions ORDER BY id DESC').all();
  }

  res.json(rows);
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

// Serve built frontend when available so the frontend+backend can be accessed on the same origin.
const CLIENT_DIST = path.resolve(__dirname, '../dist');
if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
