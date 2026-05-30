import { useState, useEffect } from 'react';
import { BarChart3, Clock, FileText, Target, TrendingDown, TrendingUp, Zap } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { Summary } from '../lib/supabase';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface InsightsProps {
  summary: Summary | null;
}

export default function Insights({ summary }: InsightsProps) {
  const [animatedValues, setAnimatedValues] = useState({
    originalWords: 0,
    summaryWords: 0,
    compression: 0,
    timeSaved: 0,
    readability: 0,
  });

  useEffect(() => {
    if (summary) {
      const duration = 1000;
      const steps = 20;
      const interval = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setAnimatedValues({
          originalWords: Math.round((summary.original_word_count || 0) * progress),
          summaryWords: Math.round((summary.summary_word_count || 0) * progress),
          compression: Math.round((summary.compression_ratio || 0) * progress),
          timeSaved: Math.round((summary.reading_time_saved || 0) * progress * 10) / 10,
          readability: Math.round((summary.readability_score || 0) * progress * 10) / 10,
        });

        if (currentStep >= steps) clearInterval(timer);
      }, interval);

      return () => clearInterval(timer);
    }
  }, [summary]);

  const comparisonData = summary
    ? {
        labels: ['Original', 'Summary'],
        datasets: [
          {
            label: 'Word Count',
            data: [summary.original_word_count, summary.summary_word_count],
            backgroundColor: ['rgba(99, 102, 241, 0.7)', 'rgba(20, 184, 166, 0.7)'],
            borderRadius: 8,
          },
        ],
      }
    : null;

  const getReadabilityLabel = (score: number) => {
    if (score >= 90) return { label: 'Very Easy', color: 'text-emerald-600' };
    if (score >= 70) return { label: 'Easy', color: 'text-teal-600' };
    if (score >= 50) return { label: 'Moderate', color: 'text-amber-600' };
    if (score >= 30) return { label: 'Difficult', color: 'text-orange-600' };
    return { label: 'Very Difficult', color: 'text-rose-600' };
  };

  const readability = getReadabilityLabel(summary?.readability_score || 0);

  if (!summary) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Insights</h2>
          <p className="text-slate-500 mt-1">Analyze your summary statistics</p>
        </div>

        <div className="bg-white rounded-xl p-12 shadow-sm border border-slate-100 text-center">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-slate-200" />
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No Summary Generated Yet</h3>
          <p className="text-slate-500">
            Generate a summary first to see detailed insights and analytics.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Insights</h2>
        <p className="text-slate-500 mt-1">Deep analysis of your summarization results</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <FileText className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-xs font-medium text-slate-500">Original Length</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{animatedValues.originalWords}</p>
          <p className="text-xs text-slate-400 mt-1">words</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center">
              <Target className="w-4 h-4 text-teal-600" />
            </div>
            <span className="text-xs font-medium text-slate-500">Summary Length</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{animatedValues.summaryWords}</p>
          <p className="text-xs text-slate-400 mt-1">words</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-xs font-medium text-slate-500">Compression</span>
          </div>
          <p className="text-3xl font-bold text-amber-600">{animatedValues.compression}%</p>
          <p className="text-xs text-slate-400 mt-1">reduction</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center">
              <Clock className="w-4 h-4 text-rose-600" />
            </div>
            <span className="text-xs font-medium text-slate-500">Time Saved</span>
          </div>
          <p className="text-3xl font-bold text-rose-600">{animatedValues.timeSaved}</p>
          <p className="text-xs text-slate-400 mt-1">minutes</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Word Comparison Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Word Count Comparison</h3>
            <BarChart3 className="w-5 h-5 text-slate-400" />
          </div>
          {comparisonData && (
            <Bar
              data={comparisonData}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false },
                },
                scales: {
                  y: { beginAtZero: true },
                },
              }}
            />
          )}
        </div>

        {/* Readability Analysis */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Readability Score</h3>
            <Zap className="w-5 h-5 text-slate-400" />
          </div>

          <div className="flex items-center justify-center py-6">
            <div className="relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#e2e8f0"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${animatedValues.readability * 4.4} 440`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-slate-800">
                  {animatedValues.readability}
                </span>
                <span className="text-sm text-slate-500">Flesch Score</span>
              </div>
            </div>
          </div>

          <div className={`text-center mt-4 p-3 rounded-lg bg-slate-50 ${readability.color}`}>
            <p className="font-semibold">{readability.label}</p>
            <p className="text-xs text-slate-500 mt-1">
              {summary.readability_score >= 70
                ? 'Easy to understand for most readers'
                : summary.readability_score >= 50
                ? 'Suitable for educated readers'
                : 'May require specialized knowledge'}
            </p>
          </div>
        </div>
      </div>

      {/* Summary Analysis Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-4">Summary Analysis</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Efficiency</span>
            </div>
            <p className="text-2xl font-bold text-blue-900">
              {summary.compression_ratio}%
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Content reduction achieved
            </p>
          </div>

          <div className="p-4 rounded-lg bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-teal-600" />
              <span className="text-sm font-medium text-teal-800">Time Efficiency</span>
            </div>
            <p className="text-2xl font-bold text-teal-900">
              {summary.reading_time_saved} min
            </p>
            <p className="text-xs text-teal-600 mt-1">
              Reading time saved
            </p>
          </div>

          <div className="p-4 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium text-amber-800">Mode Used</span>
            </div>
            <p className="text-2xl font-bold text-amber-900">{summary.summary_mode}</p>
            <p className="text-xs text-amber-600 mt-1">
              Summarization mode
            </p>
          </div>
        </div>
      </div>

      {/* Original vs Summary Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <p className="text-xs font-medium text-slate-500 mb-2">Original Text Preview</p>
          <p className="text-sm text-slate-600 line-clamp-6">{summary.original_text}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <p className="text-xs font-medium text-slate-500 mb-2">Generated Summary</p>
          <p className="text-sm text-slate-600 line-clamp-6">{summary.summary_text}</p>
        </div>
      </div>
    </div>
  );
}
