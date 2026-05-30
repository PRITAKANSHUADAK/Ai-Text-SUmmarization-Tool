import { Sparkles, Database, Code, Zap, Globe, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export default function AboutProject() {
  const technologies = [
    { name: 'React', category: 'Frontend', icon: '⚛️' },
    { name: 'TypeScript', category: 'Language', icon: '📘' },
    { name: 'Tailwind CSS', category: 'Styling', icon: '🎨' },
    { name: 'Supabase', category: 'Backend', icon: '⚡' },
    { name: 'PostgreSQL', category: 'Database', icon: '🗄️' },
    { name: 'Edge Functions', category: 'Serverless', icon: '☁️' },
    { name: 'Chart.js', category: 'Visualization', icon: '📊' },
    { name: 'jsPDF', category: 'Export', icon: '📄' },
  ];

  const features = [
    {
      title: 'AI-Powered Summarization',
      description: 'Advanced extractive summarization using text analysis algorithms to generate concise summaries.',
      icon: Sparkles,
    },
    {
      title: 'Three Summary Modes',
      description: 'Brief, Standard, and Detailed modes to customize summary length based on your needs.',
      icon: Code,
    },
    {
      title: 'Real-Time Insights',
      description: 'Instant analysis of compression ratio, readability scores, and reading time savings.',
      icon: Zap,
    },
    {
      title: 'Keyword Extraction',
      description: 'Automatic extraction of important keywords and topics using NLP techniques.',
      icon: Database,
    },
  ];

  const futureScope = [
    'Integration with advanced AI models (GPT, BERT, T5)',
    'Multi-language support for global content',
    'Browser extension for quick web page summarization',
    'API access for developers',
    'Collaborative features and sharing',
    'Custom summary templates',
    'Voice-to-text support',
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-6 h-6" />
            <span className="text-teal-100 font-medium">AI-Powered Text Intelligence</span>
          </div>
          <h1 className="text-3xl font-bold mb-3">About This Project</h1>
          <p className="text-teal-100 leading-relaxed">
            A modern, intuitive text summarization workspace designed to transform lengthy content
            into clear, concise summaries. Built with cutting-edge web technologies for speed and
            reliability.
          </p>
        </div>
      </div>

      {/* Project Overview */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Project Overview</h2>
        <p className="text-slate-600 leading-relaxed">
          This AI Text Summarization Tool is a full-stack web application designed to help users
          process and condense large amounts of text efficiently. The application features a modern
          SaaS-style interface with multiple functional tabs, real-time analytics, and comprehensive
          export options.
        </p>
        <p className="text-slate-600 leading-relaxed mt-4">
          The tool uses extractive summarization techniques powered by natural language processing
          algorithms to identify and extract the most important sentences from input text. It supports
          three distinct summarization modes—Brief (15%), Standard (30%), and Detailed (50%)—to give
          users flexibility in choosing the level of detail they need.
        </p>
      </div>

      {/* Key Features */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex gap-4 p-4 rounded-lg bg-slate-50 hover:bg-teal-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-1">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technologies Used */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Technologies Used</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 hover:bg-teal-50 transition-colors group"
            >
              <span className="text-2xl">{tech.icon}</span>
              <div>
                <p className="font-medium text-slate-800">{tech.name}</p>
                <p className="text-xs text-slate-500">{tech.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Model Details */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4">AI Summarization Approach</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100">
            <h3 className="font-semibold text-teal-800 mb-2">Extractive Summarization</h3>
            <p className="text-sm text-teal-700">
              The application uses an extractive summarization approach, which identifies and extracts
              the most important sentences from the original text. This is achieved through:
            </p>
            <ul className="text-sm text-teal-700 mt-2 space-y-1 list-disc list-inside">
              <li>Word frequency analysis to identify key terms</li>
              <li>Sentence scoring based on important word presence</li>
              <li>Stopword filtering for more accurate scoring</li>
              <li>Selection of top-scored sentences based on mode</li>
              <li>Original order preservation for coherence</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100">
            <h3 className="font-semibold text-amber-800 mb-2">Keyword Extraction</h3>
            <p className="text-sm text-amber-700">
              Keywords are extracted using frequency-based analysis with intelligent filtering:
              common stopwords are removed, and remaining words are ranked by occurrence count.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
            <h3 className="font-semibold text-blue-800 mb-2">Readability Analysis</h3>
            <p className="text-sm text-blue-700">
              The Flesch Reading Ease score is calculated to assess text complexity. Higher scores
              indicate easier-to-read content, helping users understand their summary's accessibility.
            </p>
          </div>
        </div>
      </div>

      {/* Future Scope */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Future Improvements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {futureScope.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 text-sm text-slate-700"
            >
              <div className="w-2 h-2 rounded-full bg-teal-500" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Developer Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Developer</h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold">
            AI
          </div>
          <div>
            <p className="font-semibold text-slate-800">AI Text Summarizer Team</p>
            <p className="text-sm text-slate-600">Full Stack Development</p>
            <div className="flex gap-3 mt-2">
              <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Internship Badge */}
      <div className="bg-gradient-to-r from-amber-50 via-amber-100 to-orange-50 rounded-xl p-6 border border-amber-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h3 className="font-bold text-amber-900">Internship Project Submission</h3>
        </div>
        <p className="text-sm text-amber-800">
          This project was developed as part of an internship program to demonstrate proficiency in
          full-stack development, UI/UX design, and practical implementation of AI/NLP concepts.
        </p>
      </div>

      {/* Footer */}
      <div className="text-center text-slate-500 text-sm py-4">
        <p>Built with React, TypeScript, Tailwind CSS & Supabase</p>
        <p className="mt-1">Designed with modern UI/UX principles</p>
      </div>
    </div>
  );
}
