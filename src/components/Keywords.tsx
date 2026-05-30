import { useState, useEffect } from 'react';
import { Key, TrendingUp, Hash, Sparkles } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { Summary } from '../lib/supabase';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

interface KeywordsProps {
  summary: Summary | null;
}

export default function Keywords({ summary }: KeywordsProps) {
  const [animatedKeywords, setAnimatedKeywords] = useState<
    { keyword: string; frequency: number; opacity: number }[]
  >([]);

  useEffect(() => {
    if (summary?.keywords && summary.keywords.length > 0) {
      const animateKeywords = () => {
        const result: { keyword: string; frequency: number; opacity: number }[] = [];
        summary.keywords?.forEach((kw, index) => {
          setTimeout(() => {
            setAnimatedKeywords((prev) => {
              const newPrev = prev.filter((k) => k.keyword !== kw.keyword);
              [...newPrev, { keyword: kw.keyword, frequency: kw.frequency, opacity: 1 }];
              return [...newPrev, { keyword: kw.keyword, frequency: kw.frequency, opacity: 1 }];
            });
          }, index * 100);
        });
      };

      setAnimatedKeywords([]);
      animateKeywords();
    }
  }, [summary]);

  const keywordData = summary?.keywords
    ? {
        labels: summary.keywords.map((kw) => kw.keyword),
        datasets: [
          {
            label: 'Frequency',
            data: summary.keywords.map((kw) => kw.frequency),
            backgroundColor: [
              'rgba(20, 184, 166, 0.8)',
              'rgba(34, 211, 238, 0.8)',
              'rgba(251, 146, 60, 0.8)',
              'rgba(96, 165, 250, 0.8)',
              'rgba(244, 114, 182, 0.8)',
              'rgba(52, 211, 153, 0.8)',
              'rgba(163, 230, 53, 0.8)',
              'rgba(161, 98, 7, 0.8)',
              'rgba(6, 182, 212, 0.8)',
              'rgba(250, 204, 21, 0.8)',
            ],
            borderRadius: 6,
          },
        ],
      }
    : null;

  const getKeywordColor = (index: number) => {
    const colors = [
      'bg-teal-100 text-teal-800 border-teal-200',
      'bg-cyan-100 text-cyan-800 border-cyan-200',
      'bg-amber-100 text-amber-800 border-amber-200',
      'bg-blue-100 text-blue-800 border-blue-200',
      'bg-pink-100 text-pink-800 border-pink-200',
      'bg-emerald-100 text-emerald-800 border-emerald-200',
      'bg-lime-100 text-lime-800 border-lime-200',
      'bg-orange-100 text-orange-800 border-orange-200',
      'bg-sky-100 text-sky-800 border-sky-200',
      'bg-yellow-100 text-yellow-800 border-yellow-200',
    ];
    return colors[index % colors.length];
  };

  if (!summary) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Keywords</h2>
          <p className="text-slate-500 mt-1">Extract important terms and topics</p>
        </div>

        <div className="bg-white rounded-xl p-12 shadow-sm border border-slate-100 text-center">
          <Key className="w-16 h-16 mx-auto mb-4 text-slate-200" />
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No Summary Generated Yet</h3>
          <p className="text-slate-500">
            Generate a summary first to extract and visualize keywords.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Keywords</h2>
        <p className="text-slate-500 mt-1">Key terms and topics extracted from your text</p>
      </div>

      {/* Keyword Chips */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            <Hash className="w-5 h-5 text-teal-500" />
            Important Keywords
          </h3>
          <span className="text-sm text-slate-500">{summary.keywords?.length || 0} keywords found</span>
        </div>

        {summary.keywords && summary.keywords.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {summary.keywords.map((kw, index) => (
              <div
                key={index}
                className={`px-4 py-2 rounded-lg border font-medium transition-all duration-300 hover:scale-105 hover:shadow-md ${getKeywordColor(
                  index
                )}`}
              >
                <span className="text-sm">{kw.keyword}</span>
                <span className="ml-2 text-xs opacity-70">×{kw.frequency}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-8">No keywords extracted</p>
        )}
      </div>

      {/* Topics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Topics */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Main Topics
            </h3>
          </div>

          {summary.keywords && summary.keywords.length > 0 ? (
            <div className="space-y-3">
              {summary.keywords.slice(0, 5).map((kw, index) => (
                <div key={index} className="group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700">{kw.keyword}</span>
                    <span className="text-xs text-slate-500">{kw.frequency} mentions</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full transition-all duration-500 group-hover:opacity-80"
                      style={{
                        width: `${Math.min(100, (kw.frequency / (summary.keywords?.[0]?.frequency || 1)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">No topics available</p>
          )}
        </div>

        {/* Frequency Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              Frequency Distribution
            </h3>
          </div>

          {keywordData ? (
            <Bar
              data={keywordData}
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
          ) : (
            <p className="text-slate-400 text-center py-8">No data available</p>
          )}
        </div>
      </div>

      {/* Keyword Cloud Style */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-4">Keyword Focus</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {summary.keywords?.slice(0, 8).map((kw, index) => {
            const sizes = ['text-xl', 'text-lg', 'text-base', 'text-sm'];
            const size = sizes[Math.min(index, sizes.length - 1)] || 'text-sm';
            return (
              <span
                key={index}
                className={`${size} font-medium text-slate-600 opacity-${
                  100 - index * 10
                } hover:text-teal-600 transition-colors`}
              >
                {kw.keyword}
              </span>
            );
          })}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-5 border border-teal-100">
          <p className="text-xs font-medium text-teal-600 mb-1">Unique Words</p>
          <p className="text-3xl font-bold text-teal-800">{summary.keywords?.length || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-100">
          <p className="text-xs font-medium text-amber-600 mb-1">Total Occurrences</p>
          <p className="text-3xl font-bold text-amber-800">
            {summary.keywords?.reduce((acc, kw) => acc + kw.frequency, 0) || 0}
          </p>
        </div>
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-5 border border-rose-100">
          <p className="text-xs font-medium text-rose-600 mb-1">Top Keyword</p>
          <p className="text-xl font-bold text-rose-800 truncate">
            {summary.keywords?.[0]?.keyword || '-'}
          </p>
        </div>
      </div>
    </div>
  );
}
