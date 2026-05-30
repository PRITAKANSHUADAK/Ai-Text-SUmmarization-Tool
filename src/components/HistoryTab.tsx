import { useState } from 'react';
import { History, Clock, Trash2, Eye, Search, AlertCircle, FileText } from 'lucide-react';
import type { Summary } from '../lib/supabase';
import { supabase } from '../lib/supabase';

interface HistoryTabProps {
  summaries: Summary[];
  onSelect: (summary: Summary) => void;
  onDelete: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function HistoryTab({ summaries, onSelect, onDelete, showToast }: HistoryTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<string>('all');

  const filteredSummaries = summaries.filter((summary) => {
    const matchesSearch =
      summary.summary_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.original_text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMode = selectedMode === 'all' || summary.summary_mode === selectedMode;
    return matchesSearch && matchesMode;
  });

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      const { error } = await supabase.from('summaries').delete().eq('id', id);
      if (error) throw error;
      onDelete();
      showToast('Summary deleted successfully');
    } catch (error) {
      showToast('Failed to delete summary', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">History</h2>
        <p className="text-slate-500 mt-1">View and manage your previous summaries</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search summaries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'Brief', 'Standard', 'Detailed'].map((mode) => (
              <button
                key={mode}
                onClick={() => setSelectedMode(mode)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedMode === mode
                    ? 'bg-teal-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {mode === 'all' ? 'All' : mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summaries List */}
      {filteredSummaries.length > 0 ? (
        <div className="space-y-3">
          {filteredSummaries.map((summary) => (
            <div
              key={summary.id}
              className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:border-teal-200 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 cursor-pointer" onClick={() => onSelect(summary)}>
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        summary.summary_mode === 'Brief'
                          ? 'bg-teal-100 text-teal-700'
                          : summary.summary_mode === 'Detailed'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {summary.summary_mode}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDate(summary.created_at)}
                    </span>
                  </div>

                  <p className="text-slate-700 line-clamp-2">{summary.summary_text.substring(0, 120)}...</p>

                  <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      {summary.summary_word_count} words
                    </span>
                    <span>{summary.compression_ratio}% compressed</span>
                    <span>{summary.reading_time_saved} min saved</span>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => onSelect(summary)}
                    className="p-2 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(summary.id)}
                    disabled={deleting === summary.id}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors disabled:opacity-50"
                  >
                    {deleting === summary.id ? (
                      <div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Trash2 className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : summaries.length === 0 ? (
        <div className="bg-white rounded-xl p-12 shadow-sm border border-slate-100 text-center">
          <History className="w-16 h-16 mx-auto mb-4 text-slate-200" />
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No History Yet</h3>
          <p className="text-slate-500">Your summary history will appear here</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 shadow-sm border border-slate-100 text-center">
          <Search className="w-16 h-16 mx-auto mb-4 text-slate-200" />
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No Results Found</h3>
          <p className="text-slate-500">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Summary Count */}
      {summaries.length > 0 && (
        <div className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3 text-sm text-slate-600">
          <span>
            Showing {filteredSummaries.length} of {summaries.length} summaries
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text- amber-500" />
              Summaries are stored for your session
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
