import { useState, useEffect } from 'react';
import { Sparkles, Clear, Trash2, Loader2, FileText, Clock, Hash, AlertCircle } from 'lucide-react';
import type { Summary } from '../lib/supabase';
import { supabase } from '../lib/supabase';

interface SummarizerProps {
  currentSummary: Summary | null;
  setCurrentSummary: (summary: Summary | null) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSummarize: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function Summarizer({
  currentSummary,
  setCurrentSummary,
  loading,
  setLoading,
  onSummarize,
  showToast,
}: SummarizerProps) {
  const [inputText, setInputText] = useState('');
  const [mode, setMode] = useState<'Brief' | 'Standard' | 'Detailed'>('Standard');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (currentSummary) {
      setInputText(currentSummary.original_text);
    }
  }, [currentSummary]);

  const wordCount = inputText.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const charCount = inputText.length;
  const readingTime = Math.ceil(wordCount / 200);

  const handleSummarize = async () => {
    if (!inputText.trim()) {
      showToast('Please enter some text to summarize', 'error');
      return;
    }

    if (wordCount < 20) {
      showToast('Please enter at least 20 words for better results', 'error');
      return;
    }

    setLoading(true);
    setProcessing(true);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const response = await fetch(`${supabaseUrl}/functions/v1/summarize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ text: inputText, mode }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to summarize');
      }

      const newSummary: Summary = {
        id: crypto.randomUUID(),
        original_text: inputText,
        summary_text: result.summary,
        summary_mode: mode,
        original_word_count: result.originalWordCount,
        summary_word_count: result.summaryWordCount,
        compression_ratio: result.compressionRatio,
        reading_time_saved: result.readingTimeSaved,
        readability_score: result.readabilityScore,
        keywords: result.keywords,
        created_at: new Date().toISOString(),
      };

      // Save to database
      const { error } = await supabase.from('summaries').insert({
        original_text: newSummary.original_text,
        summary_text: newSummary.summary_text,
        summary_mode: newSummary.summary_mode,
        original_word_count: newSummary.original_word_count,
        summary_word_count: newSummary.summary_word_count,
        compression_ratio: newSummary.compression_ratio,
        reading_time_saved: newSummary.reading_time_saved,
        readability_score: newSummary.readability_score,
        keywords: newSummary.keywords,
      });

      if (error) throw error;

      // Update analytics
      await supabase.rpc('increment_analytics', {
        words: newSummary.original_word_count,
        time_saved: newSummary.reading_time_saved,
        summary_mode: newSummary.summary_mode,
      }).catch(() => {
        // Manual update if RPC doesn't exist
        const { data } = supabase.from('analytics').select('*').maybeSingle();
        if (data) {
          const currentModes = (data as any).mode_usage || { Brief: 0, Standard: 0, Detailed: 0 };
          currentModes[newSummary.summary_mode as keyof typeof currentModes]++;
          supabase.from('analytics').update({
            total_summaries: ((data as any).total_summaries || 0) + 1,
            total_words_processed: ((data as any).total_words_processed || 0) + newSummary.original_word_count,
            total_time_saved: ((data as any).total_time_saved || 0) + newSummary.reading_time_saved,
            mode_usage: currentModes,
          }).eq('id', (data as any).id);
        }
      });

      setCurrentSummary({
        ...newSummary,
        id: newSummary.id,
        created_at: newSummary.created_at,
      });
      onSummarize();
      showToast('Summary generated successfully!');
    } catch (error: any) {
      console.error('Summarization error:', error);
      showToast(error.message || 'Failed to generate summary', 'error');
    } finally {
      setLoading(false);
      setProcessing(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setCurrentSummary(null);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
      showToast('Text pasted from clipboard');
    } catch {
      showToast('Unable to paste from clipboard', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">AI Summarizer</h2>
          <p className="text-slate-500 mt-1">Transform long content into concise summaries</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Mode:</span>
          {(['Brief', 'Standard', 'Detailed'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === m
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-slate-700">Original Text</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePaste}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Paste
                </button>
              </div>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste or type your text here..."
              className="w-full h-64 p-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none text-slate-700 placeholder-slate-400 transition-all"
              disabled={loading}
            />

            {/* Input Stats */}
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Hash className="w-3.5 h-3.5" />
                <span>{wordCount} words</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <FileText className="w-3.5 h-3.5" />
                <span>{charCount} chars</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                <span>{readingTime} min read</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSummarize}
              disabled={loading || wordCount < 20}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Summarize with AI
                </>
              )}
            </button>
            <button
              onClick={handleClear}
              disabled={loading}
              className="px-4 py-3 rounded-xl bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 min-h-[400px]">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-slate-700">Summary Output</label>
              {currentSummary && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    currentSummary.summary_mode === 'Brief'
                      ? 'bg-teal-100 text-teal-700'
                      : currentSummary.summary_mode === 'Detailed'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {currentSummary.summary_mode}
                </span>
              )}
            </div>

            {processing ? (
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg">
                <div className="text-center">
                  <Loader2 className="w-10 h-10 animate-spin text-teal-500 mx-auto mb-3" />
                  <p className="text-teal-700 font-medium">Analyzing text...</p>
                  <p className="text-sm text-teal-600 mt-1">Extracting key insights</p>
                </div>
              </div>
            ) : currentSummary ? (
              <div className="space-y-4">
                <div className="h-48 p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg overflow-y-auto">
                  <p className="text-slate-700 leading-relaxed">{currentSummary.summary_text}</p>
                </div>

                {/* Output Stats */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="p-3 rounded-lg bg-teal-50 text-center">
                    <p className="text-lg font-bold text-teal-700">
                      {currentSummary.summary_word_count}
                    </p>
                    <p className="text-xs text-teal-600">Words</p>
                  </div>
                  <div className="p-3 rounded-lg bg-amber-50 text-center">
                    <p className="text-lg font-bold text-amber-700">
                      {currentSummary.compression_ratio}%
                    </p>
                    <p className="text-xs text-amber-600">Compressed</p>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-50 text-center">
                    <p className="text-lg font-bold text-rose-700">
                      {currentSummary.reading_time_saved}
                    </p>
                    <p className="text-xs text-rose-600">Min Saved</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-50 text-center">
                    <p className="text-lg font-bold text-blue-700">
                      {currentSummary.readability_score}
                    </p>
                    <p className="text-xs text-blue-600">Readability</p>
                  </div>
                </div>

                {/* Keywords Preview */}
                {currentSummary.keywords && currentSummary.keywords.length > 0 && (
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 mb-2">Top Keywords</p>
                    <div className="flex flex-wrap gap-2">
                      {currentSummary.keywords.slice(0, 5).map((kw, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs rounded-md bg-slate-100 text-slate-600"
                        >
                          {kw.keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg">
                <div className="text-center text-slate-400">
                  <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>Your summary will appear here</p>
                  <p className="text-sm mt-1">Enter at least 20 words to get started</p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Tips */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">Tips for better summaries</p>
                <ul className="text-xs text-amber-700 mt-1 space-y-0.5">
                  <li>• Use <strong>Brief</strong> for quick overviews (1-2 key points)</li>
                  <li>• Use <strong>Standard</strong> for balanced content</li>
                  <li>• Use <strong>Detailed</strong> for comprehensive analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
