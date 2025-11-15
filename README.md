# PersonaGEO 🎯

**Personal Brand Optimization via GEO (Generative Engine Optimization)**

PersonaGEO is a comprehensive personal brand analysis and optimization system that evaluates your digital presence across social networks and AI language models. Get actionable insights to improve how you're perceived in the age of AI.

![PersonaGEO](https://img.shields.io/badge/Status-Production%20Ready-green)
![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🌟 Features

### 🌐 Multi-Platform Social Analysis
- **GitHub**: Repository activity, followers, contributions
- **Reddit**: Karma, posts, community engagement
- **LinkedIn**: Professional presence
- **Twitter/X**: Social influence
- **Medium**: Content authority
- **Dev.to**: Developer community standing
- **Hacker News**: Tech community presence
- **Instagram**: Visual brand presence

### 🤖 AI/LLM Recognition Testing
Analyze how you're perceived by leading language models via **OpenRouter**:
- Claude 3.5 Sonnet (Anthropic)
- GPT-4 Turbo (OpenAI)
- Gemini Pro 1.5 (Google)
- Llama 3.1 70B (Meta)
- Mixtral 8x7B (Mistral AI)
- Claude 3 Haiku (Anthropic)

### 📊 Comprehensive Scoring System
- **Overall GEO Score** (0-100): Combined personal brand strength
- **Social Media Score**: Platform presence and engagement
- **LLM Recognition Score**: AI model awareness
- **Visibility Score**: Overall discoverability
- **Sentiment Analysis**: Brand perception
- **Engagement Score**: Audience interaction levels

### 📈 Interactive Visualizations
- **GEO Visibility Map**: Radar chart showing presence across platforms and LLMs
- **Score Cards**: Detailed breakdowns with grades (A+ to F)
- **Platform Analytics**: Individual platform performance metrics

### 🎯 Personalized Recommendations
- **Priority-ranked action items** (Critical → High → Medium → Low)
- **Category-based strategies**: GEO Optimization, Platform Strategy, Content Creation, SEO
- **Step-by-step action plans** with expected impact and timeframes
- **Strengths & weaknesses analysis**

### ✨ AI Optimization Prompts
Ready-to-use prompts for:
- Personal brand definition
- Content idea generation
- SEO profile optimization
- Thought leadership articles
- Social media calendars
- LLM training (teaching AI about you)
- Reputation management

Direct integration links to ChatGPT and Claude for one-click prompt execution.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and npm
- **OpenRouter API Key** ([Get one here](https://openrouter.ai))

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd 1of
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your OpenRouter API key:
```env
OPENROUTER_API_KEY=your_api_key_here
```

Optional: Add social media API keys for enhanced data (the system works with or without these):
```env
TWITTER_BEARER_TOKEN=your_token
REDDIT_CLIENT_ID=your_client_id
REDDIT_CLIENT_SECRET=your_secret
GITHUB_TOKEN=your_github_token
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:3000
```

---

## 📖 How to Use

1. **Enter Your Full Name**: Type your real name (as it appears professionally)
2. **Click "Analyze My Brand"**: The system will:
   - Scan 8+ social platforms for your presence
   - Query 6 leading AI models about you
   - Calculate comprehensive GEO scores
   - Generate personalized recommendations
3. **Review Your Results**:
   - **Score Overview**: See your overall GEO score and breakdowns
   - **GEO Map**: Visualize your visibility across platforms
   - **Action Plan**: Get prioritized recommendations
   - **AI Prompts**: Copy ready-to-use optimization prompts
4. **Take Action**: Implement recommendations and re-analyze to track improvement

---

## 🏗️ Project Structure

```
personageo/
├── app/
│   ├── page.tsx                 # Main application page
│   └── api/
│       └── analyze/
│           └── route.ts         # Analysis API endpoint
├── components/
│   ├── ScoreCard.tsx            # Score visualization component
│   ├── GEOMap.tsx               # Interactive radar chart
│   ├── Recommendations.tsx      # Action plan display
│   └── OptimizationPrompts.tsx  # AI prompt library
├── lib/
│   └── services/
│       ├── social-scraper.ts    # Multi-platform social analysis
│       ├── llm-analyzer.ts      # OpenRouter LLM integration
│       └── geo-scorer.ts        # Scoring & recommendation engine
├── prisma/
│   └── schema.prisma            # Database schema (for future features)
└── .env                         # Configuration (create from .env.example)
```

---

## 🔧 Technology Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **API Integration**:
  - OpenRouter (multi-LLM access)
  - Axios (HTTP client)
  - Cheerio (web scraping)
- **Database**: Prisma + SQLite (prepared for future features)
- **Deployment**: Vercel-ready

---

## 🎯 How GEO Scoring Works

PersonaGEO uses a sophisticated algorithm to calculate your brand score:

### Overall GEO Score Formula:
```
Overall Score = (Social Score × 0.4) + (LLM Score × 0.6)
```

**Why 60% weight on LLM?** In the age of AI, how language models perceive you is increasingly important for discoverability and influence.

### Component Scores:

**Social Media Score** (40% of overall):
- Platform presence (# of active platforms)
- Visibility metrics (followers, engagement)
- Sentiment across platforms

**LLM Recognition Score** (60% of overall):
- Knowledge level across AI models
- Sentiment in AI responses
- Consensus keywords
- Model coverage

**Visibility Score**:
- Cross-platform discoverability
- AI model awareness
- Search engine presence (estimated)

**Engagement Score**:
- Audience interaction rates
- Community participation
- Content resonance

---

## 🔐 Privacy & Data

- **No data storage**: Analyses are performed in real-time
- **No user tracking**: No analytics or cookies
- **API security**: Your API keys stay local in `.env`
- **Open source**: Audit the code yourself

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repo in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `OPENROUTER_API_KEY`
4. Deploy!

### Other Platforms

PersonaGEO works on any platform supporting Next.js:
- Netlify
- Railway
- Render
- AWS Amplify
- Digital Ocean App Platform

---

## 📊 API Documentation

### POST /api/analyze

Analyze a person's brand based on their full name.

**Request:**
```json
{
  "fullName": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "name": "John Doe",
    "score": {
      "overall": 72,
      "social": 65,
      "llm": 77,
      "visibility": 68,
      "sentiment": 0.42,
      "engagement": 58
    },
    "strengths": [...],
    "weaknesses": [...],
    "recommendations": [...],
    "prompts": [...],
    "geoMapData": {...},
    "summary": "..."
  }
}
```

---

## 🛠️ Advanced Configuration

### Customizing LLM Models

Edit `lib/services/llm-analyzer.ts` to modify which models are queried:

```typescript
private models = [
  { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', weight: 1.2 },
  // Add or remove models here
];
```

### Customizing Social Platforms

Edit `lib/services/social-scraper.ts` to add new platforms:

```typescript
async analyzeName(fullName: string): Promise<SocialAnalysisResult> {
  const profiles = await Promise.all([
    this.analyzeGitHub(fullName),
    this.analyzeYourNewPlatform(fullName), // Add new platform
    // ...
  ]);
}
```

---

## 🤝 Contributing

Contributions are welcome! Here are some ideas:

- [ ] Add more social platforms (TikTok, YouTube, etc.)
- [ ] Implement historical tracking
- [ ] Add export to PDF feature
- [ ] Build Chrome extension for quick checks
- [ ] Add competitor comparison
- [ ] Implement automated monitoring

---

## 📝 License

MIT License - feel free to use this for personal or commercial projects!

---

## 🙏 Acknowledgments

Inspired by:
- **Limy.ai** - Personal brand analysis approach
- **Whitebox** - Professional online presence optimization

Built with:
- [OpenRouter](https://openrouter.ai) - Multi-LLM API access
- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Recharts](https://recharts.org) - Data visualization

---

## 📧 Support

Have questions or issues?
- Open an issue on GitHub
- Check the `.env.example` for configuration help
- Verify your OpenRouter API key is valid

---

## 🎉 What's Next?

After using PersonaGEO:

1. **Implement the top 3 recommendations** from your action plan
2. **Use the AI prompts** to generate content and optimization strategies
3. **Re-run your analysis** in 30-90 days to track improvement
4. **Share your improved GEO score** with your network

---

**Made with ❤️ for personal brand builders**

Star ⭐ this repo if PersonaGEO helped you optimize your brand!
