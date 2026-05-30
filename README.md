# AI Text Summarizer

> An intelligent, premium-text summarization workspace built with modern web technologies. Transform lengthy content into clear, concise summaries with AI-powered analysis.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Latest-3FCF8E?style=flat-square&logo=supabase)](https://supabase.com/)

---

## Features

### Core Functionality
- **AI-Powered Summarization** - Intelligent text analysis with three summary modes
- **Real-Time Insights** - Compression ratio, readability scores, and time savings
- **Keyword Extraction** - Automatic identification of important terms and topics
- **Export Options** - TXT, PDF, and analysis report downloads

### Three Summary Modes
| Mode | Compression | Best For |
|------|-------------|----------|
| **Brief** | ~15% | Quick overviews, key points |
| **Standard** | ~30% | Balanced summaries |
| **Detailed** | ~50% | Comprehensive analysis |

### User Interface
- Modern, minimal SaaS-style design
- Soft pastel color palette
- Smooth animations and micro-interactions
- Responsive design for all devices
- 7 fully functional tabs

---

## Preview

### Dashboard
The main dashboard provides an overview of your summarization activity with animated stats, charts, and recent summaries.

### AI Summarizer
The core feature - a powerful text summarization interface with:
- Large text input area
- Real-time word/character count
- Mode selection buttons
- Output with instant statistics

### Insights
Detailed analytics showing:
- Word count comparison charts
- Readability analysis with circular progress
- Compression efficiency metrics

### Keywords
Visual keyword extraction with:
- Colorful keyword chips
- Frequency distribution charts
- Topic analysis

### History
Manage past summaries with search and filter capabilities.

### Export Center
Download options for TXT, PDF, and detailed analysis reports.

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 18, TypeScript |
| **Styling** | Tailwind CSS |
| **Backend** | Supabase Edge Functions |
| **Database** | PostgreSQL (Supabase) |
| **Charts** | Chart.js |
| **PDF Export** | jsPDF |
| **Icons** | Lucide React |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-text-summarizer.git

# Navigate to project
cd ai-text-summarizer

# Install dependencies
npm install

# Set up environment variables
# Create .env file with your Supabase credentials
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## Project Structure

```
ai-text-summarizer/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx       # Main dashboard with stats
│   │   ├── Summarizer.tsx      # AI summarization interface
│   │   ├── Insights.tsx        # Analytics and charts
│   │   ├── Keywords.tsx        # Keyword extraction view
│   │   ├── HistoryTab.tsx      # Summary history management
│   │   ├── ExportCenter.tsx    # Download options
│   │   └── AboutProject.tsx    # Project information
│   ├── lib/
│   │   └── supabase.ts         # Supabase client and types
│   ├── App.tsx                 # Main application component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── supabase/
│   └── functions/
│       └── summarize/
│           └── index.ts        # Edge function for summarization
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Database Schema

### Summaries Table
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| original_text | text | Input text |
| summary_text | text | Generated summary |
| summary_mode | text | Brief/Standard/Detailed |
| original_word_count | integer | Word count of input |
| summary_word_count | integer | Word count of output |
| compression_ratio | decimal | Compression percentage |
| reading_time_saved | decimal | Minutes saved |
| readability_score | decimal | Flesch score |
| keywords | jsonb | Extracted keywords |

### Analytics Table
| Column | Type | Description |
|--------|------|-------------|
| total_summaries | integer | Total summaries generated |
| total_words_processed | bigint | Total words processed |
| total_time_saved | decimal | Total time saved |
| mode_usage | jsonb | Usage count per mode |

---

## API Endpoints

### Summarize
`POST /functions/v1/summarize`

Request body:
```json
{
  "text": "Your text to summarize...",
  "mode": "Standard"
}
```

Response:
```json
{
  "summary": "Generated summary...",
  "originalWordCount": 500,
  "summaryWordCount": 150,
  "compressionRatio": 70,
  "readingTimeSaved": 1.75,
  "readabilityScore": 72.5,
  "keywords": [...]
}
```

---

## Deployment

### Vercel
```bash
npm run build
# Deploy the dist folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
```

### Railway
1. Connect your GitHub repository
2. Set environment variables
3. Deploy

---

## Future Scope

- [ ] Integration with advanced AI models (GPT, BERT, T5)
- [ ] Multi-language support
- [ ] Browser extension for web page summarization
- [ ] API access for developers
- [ ] Collaborative features and sharing
- [ ] Custom summary templates
- [ ] Voice-to-text input support

---

## Screenshots

> Add your screenshots here after deployment

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Acknowledgments

Built as an internship project demonstrating proficiency in:
- Full-stack development
- Modern UI/UX design
- AI/NLP implementation
- Cloud services integration

---

**Live Demo:** [Coming Soon]

**Made with precision and attention to detail.**
