import { useState, useEffect } from 'react';
import {
  FileText,
  TrendingUp,
  Clock,
  Zap,
  ArrowUpRight,
  Sparkles,
  BarChart3,
  Target,
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  ArcElement,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import type { Summary } from '../lib/supabase';
import { supabase } from '../lib/supabase';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, ArcElement, Legend);

type Tab = 'dashboard' | 'summarizer' | 'insights' | 'keywords' | 'history' | 'export' | 'about';

interface DashboardProps {
  summaries: Summary[];
  onNavigate: (tab: Tab) => void;
}

export default function Dashboard({ summaries, onNavigate }: DashboardProps) {
  const [analytics, setAnalytics] = useState({
    totalSummaries: 0,
    totalWordsProcessed: 0,
    totalTimeSaved: 0,
    modeUsage: { Brief: 0, Standard: 0, Detailed: 0 },
  });
  const [animatedStats, setAnimatedStats] = useState({
    totalSummaries: 0,
    totalWordsProcessed: 0,
    totalTimeSaved: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, [summaries]);

  useEffect(() => {
    // Animate counters
    const duration = 1000;
    const steps = 30;
    const interval = duration / steps;

    const targetStats = {
      totalSummaries: analytics.totalSummaries,
      totalWordsProcessed: analytics.totalWordsProcessed,
      totalTimeSaved: Math.round(analytics.totalTimeSaved),
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setAnimatedStats({
        totalSummaries: Math.round(targetStats.totalSummaries * progress),
        totalWordsProcessed: Math.round(targetStats.totalWordsProcessed * progress),
        totalTimeSaved: Math.round(targetStats.totalTimeSaved * progress),
      });

      if (currentStep >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [analytics]);

  const fetchAnalytics = async () => {
    try {
      const { data, error } = await supabase.from('analytics').select('*').maybeSingle();

      if (error) throw error;

      if (data) {
        setAnalytics({
          totalSummaries: data.total_summaries || 0,
          totalWordsProcessed: data.total_words_processed || 0,
          totalTimeSaved: data.total_time_saved || 0,
          modeUsage: data.mode_usage || { Brief: 0, Standard: 0, Detailed: 0 },
        });
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const stats = [
    {
      label: 'Total Summaries',
      value: animatedStats.totalSummaries,
      icon: FileText,
      color: 'from-teal-400 to-cyan-500',
      shadowColor: 'shadow-teal-500/20',
    },
    {
      label: 'Words Processed',
      value: animatedStats.totalWordsProcessed.toLocaleString(),
      icon: TrendingUp,
      color: 'from-amber-400 to-orange-500',
      shadowColor: 'shadow-amber-500/20',
    },
    {
      label: 'Time Saved (min)',
      value: animatedStats.totalTimeSaved,
      icon: Clock,
      color: 'from-rose-400 to-pink-500',
      shadowColor: 'shadow-rose-500/20',
    },
  ];

  const modeData = {
    labels: ['Brief', 'Standard', 'Detailed'],
    datasets: [
      {
        data: [
          analytics.modeUsage.Brief,
          analytics.modeUsage.Standard,
          analytics.modeUsage.Detailed,
        ],
        backgroundColor: [
          'rgba(20, 184, 166, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(59, 130, 246, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const compressionData = {
    labels: summaries.slice(0, 6).map((_, i) => `#${i + 1}`),
    datasets: [
      {
        label: 'Compression %',
        data: summaries.slice(0, 6).map((s) => s.compression_ratio || 0),
        backgroundColor: 'rgba(20, 184, 166, 0.7)',
        borderRadius: 8,
      },
    ],
  };

  const recentSummaries = summaries.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-600 p-6 lg:p-8 text-white shadow-xl shadow-teal-500/20">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-6 h-6" />
            <span className="text-teal-100 text-sm font-medium">AI-Powered Workspace</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold mb-2">Welcome to AI Summarizer</h2>
          <p className="text-teal-100 max-w-lg">
            Transform lengthy content into clear, concise summaries. Analyze readability, extract
            keywords, and export your insights.
          </p>
          <button
            onClick={() => onNavigate('summarizer')}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors shadow-lg"
          >
            Start Summarizing
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-32 -translate-y-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl transform -translate-x-24 translate-y-24" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</p>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} ${stat.shadowColor} shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-100 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Mode Usage */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Summary Modes Used</h3>
            <BarChart3 className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center justify-center">
            <div className="w-48 h-48">
              <Doughnut
                data={modeData}
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        usePointStyle: true,
                        padding: 20,
                      },
                    },
                  },
                  cutout: '60%',
                }}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {(['Brief', 'Standard', 'Detailed'] as const).map((mode) => (
              <div
                key={mode}
                className="text-center py-2 px-3 rounded-lg bg-slate-50"
              >
                <p className="text-lg font-bold text-slate-800">
                  {analytics.modeUsage[mode]}
                </p>
                <p className="text-xs text-slate-500">{mode}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compression Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Compression Efficiency</h3>
            <Target className="w-5 h-5 text-slate-400" />
          </div>
          {summaries.length > 0 ? (
            <Bar
              data={compressionData}
              options={{
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                  legend: { display: false },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 100,
                  },
                },
              }}
            />
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-400">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>No data yet</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Summaries */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Recent Summaries</h3>
          {summaries.length > 4 && (
            <button
              onClick={() => onNavigate('history')}
              className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1"
            >
              View all
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {recentSummaries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recentSummaries.map((summary) => (
              <div
                key={summary.id}
                onClick={() => onNavigate('summarizer')}
                className="group p-4 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-100 hover:border-teal-200 cursor-pointer transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      summary.summary_mode === 'Brief'
                        ? 'bg-teal-100 text-teal-700'
                        : summary.summary_mode === 'Detailed'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {summary.summary_mode}
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(summary.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2">
                  {summary.summary_text.substring(0, 100)}...
                </p>
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                  <span>{summary.summary_word_count} words</span>
                  <span>{summary.compression_ratio}% compressed</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400">
            <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No summaries yet. Create your first one!</p>
            <button
              onClick={() => onNavigate('summarizer')}
              className="mt-3 text-teal-600 font-medium hover:text-teal-700"
            >
              Start Summarizing
            </button>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Sparkles, label: 'New Summary', tab: 'summarizer' as Tab, color: 'text-teal-500' },
          { icon: BarChart3, label: 'View Insights', tab: 'insights' as Tab, color: 'text-amber-500' },
          { icon: Clock, label: 'View History', tab: 'history' as Tab, color: 'text-rose-500' },
          { icon: Target, label: 'Export Data', tab: 'export' as Tab, color: 'text-blue-500' },
        ].map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={() => onNavigate(action.tab)}
              className="p-4 rounded-xl bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all group"
            >
              <Icon className={`w-6 h-6 ${action.color} mx-auto mb-2 group-hover:scale-110 transition-transform`} />
              <span className="text-sm font-medium text-slate-700">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
