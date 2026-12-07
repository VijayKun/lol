CREATE TABLE IF NOT EXISTS visitors (
  visitor_id text PRIMARY KEY,
  first_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS confessions (
  id text PRIMARY KEY,
  text text NOT NULL,
  category text NOT NULL DEFAULT 'thought',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stories (
  id text PRIMARY KEY,
  title text NOT NULL,
  thumbnail_url text NOT NULL DEFAULT '',
  media_url text NOT NULL DEFAULT '',
  media_type text NOT NULL DEFAULT 'image',
  media_key text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO stories (id, title, thumbnail_url, media_url, media_type, position) VALUES
  ('story-morning', 'morning light', '/sample/story-1.svg', '/sample/story-1.svg', 'image', 0),
  ('story-street', 'quiet street', '/sample/story-2.svg', '/sample/story-2.svg', 'image', 1),
  ('story-sunday', 'slow sunday', '/sample/story-3.svg', '/sample/story-3.svg', 'image', 2),
  ('story-blue', 'blue hour', '/sample/story-4.svg', '/sample/story-4.svg', 'image', 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO confessions (id, text, category) VALUES
  ('confession-1', 'i still replay that one conversation. you probably don''t even remember it.', 'secret'),
  ('confession-2', 'this site feels like a deep breath. thank you for making it.', 'compliment')
ON CONFLICT (id) DO NOTHING;
