CREATE TABLE IF NOT EXISTS quotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quote_code TEXT NOT NULL UNIQUE,
  idempotency_key TEXT UNIQUE,
  channel TEXT NOT NULL,
  customer_name TEXT,
  phone TEXT,
  company TEXT,
  estimated_qty TEXT,
  items_json TEXT NOT NULL,
  items_summary TEXT NOT NULL,
  note TEXT,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_quotes_created_at ON quotes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quotes_channel ON quotes(channel);
