import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  LayoutDashboard,
  Sparkles,
  BarChart3,
  Key,
  History,
  Download,
  Info,
  Menu,
  X,
  FileText,
  TrendingUp,
  Clock,
  Zap,
  Trash2,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Summarizer from './components/Summarizer';
import Insights from './components/Insights';
import Keywords from './components/Keywords';
import HistoryTab from './components/HistoryTab';
import ExportCenter from './components/ExportCenter';
import AboutProject from './components/AboutProject';
import { supabase, type Summary } from './lib/supabase';

type Tab = 'dashboard' | 'summarizer' | 'insights' | 'keywords' | 'history' | 'export' | 'about';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentSummary, setCurrentSummary] = useState<Summary | null>(null);
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetchSummaries();
  }, []);

  const fetchSummaries = async () => {
    try {
      const { data, error } = await supabase
        .from('summaries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setSummaries(data || []);
    } catch (error) {
      console.error('Error fetching summaries:', error);
    }
  };

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'summarizer' as Tab, label: 'AI Summarizer', icon: Sparkles },
    { id: 'insights' as Tab, label: 'Insights', icon: BarChart3 },
    { id: 'keywords' as Tab, label: 'Keywords', icon: Key },
    { id: 'history' as Tab, label: 'History', icon: History },
    { id: 'export' as Tab, label: 'Export Center', icon: Download },
    { id: 'about' as Tab, label: 'About Project', icon: Info },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard summaries={summaries} onNavigate={setActiveTab} />;
      case 'summarizer':
        return (
          <Summarizer
            currentSummary={currentSummary}
            setCurrentSummary={setCurrentSummary}
            loading={loading}
            setLoading={setLoading}
            onSummarize={fetchSummaries}
            showToast={showToast}
          />
        );
      case 'insights':
        return <Insights summary={currentSummary} />;
      case 'keywords':
        return <Keywords summary={currentSummary} />;
      case 'history':
        return (
          <HistoryTab
            summaries={summaries}
            onSelect={(summary) => {
              setCurrentSummary(summary);
              setActiveTab('summarizer');
            }}
            onDelete={fetchSummaries}
            showToast={showToast}
          />
        );
      case 'export':
        return <ExportCenter summary={currentSummary} showToast={showToast} />;
      case 'about':
        return <AboutProject />;
      default:
        return <Dashboard summaries={summaries} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/20">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5 text-slate-600" /> : <Menu className="w-5 h-5 text-slate-600" />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-800">AI Summarizer</span>
          </div>
          <div className="w-10" />
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white/70 backdrop-blur-xl border-r border-slate-200/50 transition-transform duration-300 lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-800">AI Summarizer</h1>
                <p className="text-xs text-slate-500">Text Intelligence</p>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (window.innerWidth < 1024) setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-50 to-cyan-50 text-teal-700 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-800'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-teal-500' : ''}`} />
                  {tab.label}
                  {tab.id === 'summarizer' && loading && (
                    <RefreshCw className="w-4 h-4 ml-auto animate-spin text-teal-500" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="text-xs text-amber-700 font-medium">AI Powered Analysis</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen lg:ml-0 pt-16 lg:pt-0">
          <div className="p-4 lg:p-8 max-w-6xl mx-auto">{renderContent()}</div>
        </main>
      </div>

      {/* Toast Notification */}
      {toast &&
        createPortal(
          <div
            className={`fixed bottom-4 right-4 z-50 px-6 py-3 rounded-xl shadow-2xl backdrop-blur-sm flex items-center gap-3 animate-slide-up ${
              toast.type === 'success'
                ? 'bg-emerald-500/90 text-white'
                : 'bg-rose-500/90 text-white'
            }`}
          >
            {toast.type === 'success' ? (
              <Check className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            {toast.message}
          </div>,
          document.body
        )}
    </div>
  );
}

export default App;
