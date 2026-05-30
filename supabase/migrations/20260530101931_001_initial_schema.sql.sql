/*
  # AI Text Summarization Tool Schema

  1. New Tables
    - `summaries` - Stores all generated summaries
      - `id` (uuid, primary key)
      - `original_text` (text, required) - The input text
      - `summary_text` (text, required) - The generated summary
      - `summary_mode` (text) - Brief, Standard, or Detailed
      - `original_word_count` (integer) - Word count of original
      - `summary_word_count` (integer) - Word count of summary
      - `compression_ratio` (decimal) - Compression percentage
      - `reading_time_saved` (decimal) - Time saved in minutes
      - `readability_score` (decimal) - Flesch readability score
      - `keywords` (jsonb) - Extracted keywords
      - `created_at` (timestamp)
    
    - `analytics` - Global analytics for dashboard
      - `id` (uuid, primary key)
      - `total_summaries` (integer) - Total summaries generated
      - `total_words_processed` (bigint) - Total words processed
      - `total_time_saved` (decimal) - Total reading time saved
      - `mode_usage` (jsonb) - Count of each mode used
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read/write for demo purposes (can be restricted later)
*/

-- Create summaries table
CREATE TABLE IF NOT EXISTS summaries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  original_text text NOT NULL,
  summary_text text NOT NULL,
  summary_mode text DEFAULT 'Standard',
  original_word_count integer DEFAULT 0,
  summary_word_count integer DEFAULT 0,
  compression_ratio decimal DEFAULT 0,
  reading_time_saved decimal DEFAULT 0,
  readability_score decimal DEFAULT 0,
  keywords jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  total_summaries integer DEFAULT 0,
  total_words_processed bigint DEFAULT 0,
  total_time_saved decimal DEFAULT 0,
  mode_usage jsonb DEFAULT '{"Brief": 0, "Standard": 0, "Detailed": 0}'::jsonb,
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo mode)
CREATE POLICY "Public can read summaries"
  ON summaries FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can insert summaries"
  ON summaries FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public can delete summaries"
  ON summaries FOR DELETE
  TO public
  USING (true);

CREATE POLICY "Public can read analytics"
  ON analytics FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can update analytics"
  ON analytics FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can insert analytics"
  ON analytics FOR INSERT
  TO public
  WITH CHECK (true);

-- Insert initial analytics record
INSERT INTO analytics (id, total_summaries, total_words_processed, total_time_saved, mode_usage)
SELECT gen_random_uuid(), 0, 0, 0, '{"Brief": 0, "Standard": 0, "Detailed": 0}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM analytics);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_summaries_created_at ON summaries(created_at DESC);
