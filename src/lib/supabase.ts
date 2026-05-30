import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Summary = {
  id: string;
  original_text: string;
  summary_text: string;
  summary_mode: string;
  original_word_count: number;
  summary_word_count: number;
  compression_ratio: number;
  reading_time_saved: number;
  readability_score: number;
  keywords: Keyword[];
  created_at: string;
};

export type Keyword = {
  keyword: string;
  frequency: number;
};

export type Analytics = {
  total_summaries: number;
  total_words_processed: number;
  total_time_saved: number;
  mode_usage: {
    Brief: number;
    Standard: number;
    Detailed: number;
  };
};
