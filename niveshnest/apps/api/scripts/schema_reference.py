from sqlalchemy import text

# Reference SQL schema for PostgreSQL deployment.
SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  preferred_language TEXT DEFAULT 'en',
  goals JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS schemes (
  id UUID PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  category TEXT NOT NULL,
  min_investment INTEGER NOT NULL,
  max_investment INTEGER,
  tenure TEXT NOT NULL,
  risk_level TEXT NOT NULL,
  official_source TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  trust_score INTEGER NOT NULL,
  last_updated TIMESTAMP NOT NULL,
  last_verified_at TIMESTAMP NOT NULL
);
"""
