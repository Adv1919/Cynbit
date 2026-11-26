-- Enable pgcrypto for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Generated learning paths
CREATE TABLE IF NOT EXISTS generated_paths (
  id           UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
  skill_level  VARCHAR(50)  NOT NULL,
  track        VARCHAR(100) NOT NULL,
  hours_per_day VARCHAR(20) NOT NULL,
  goal         VARCHAR(200) NOT NULL,
  technologies TEXT         NOT NULL DEFAULT '',
  path_data    JSONB        NOT NULL,
  created_at   TIMESTAMPTZ  DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_paths_track     ON generated_paths(track);
CREATE INDEX IF NOT EXISTS idx_paths_created   ON generated_paths(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_paths_skill     ON generated_paths(skill_level);
