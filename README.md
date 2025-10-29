# BaseNow - News Aggregator

<div align="center">
  <h3>🚀 Modern News Aggregation Platform</h3>
  <p>A fast, responsive React application that aggregates news from multiple RSS feeds</p>
  
  ![BaseNow Interface](utils/photo/Capture.png)
</div>

## 📋 Overview

BaseNow is a modern news aggregation platform built with React and TypeScript. It fetches and displays the latest news articles from multiple RSS feeds in a clean, responsive interface with dark mode support.

## ✨ Features

- **📰 Multi-source News Aggregation**: Fetches news from multiple RSS feeds
- **🌙 Dark Mode Support**: Toggle between light and dark themes
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **⚡ Real-time Updates**: Refresh functionality to get the latest news
- **🔄 Loading States**: Smooth loading animations and error handling
- **📊 Progress Indicator**: Visual scroll progress bar
- **🎯 Duplicate Filtering**: Removes duplicate articles automatically
- **⏰ Time-based Sorting**: Articles sorted by publication date

## 🛠️ Tech Stack

- **Frontend**: React 19.2.0 with TypeScript
- **Build Tool**: Vite 6.2.0
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **API**: RSS2JSON for RSS feed parsing
- **Development**: Hot reload with Vite dev server

## 📸 Screenshots

<div align="center">
  <img src="utils/photo/Capture.png" alt="BaseNow Interface" width="800"/>
  <p><em>BaseNow main interface showing aggregated news articles</em></p>
</div>

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd basenow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
basenow/
├── components/          # React components
│   ├── Header.tsx      # Main header component
│   ├── Icons.tsx       # SVG icon components
│   └── NewsCard.tsx    # News article card component
├── data/               # Static data and mock files
│   └── mockNews.ts     # Mock news data for development
├── utils/              # Utility functions
│   └── time.ts         # Time formatting utilities
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
└── index.html          # HTML template
```

## 🔧 Configuration

The application uses RSS feeds configured in `App.tsx`. You can modify the `RSS_FEEDS` array to add or remove news sources:

```typescript
const RSS_FEEDS = [
  'https://rss.app/feeds/example1.xml',
  'https://rss.app/feeds/example2.xml',
  // Add more RSS feeds here
];
```

## 🎨 Customization

### Styling
The application uses Tailwind CSS for styling. You can customize the appearance by modifying the CSS classes in the components.

### Themes
Dark mode is implemented using CSS custom properties. You can customize the color scheme by modifying the CSS variables.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Issues

If you encounter any issues or have suggestions for improvements, please [open an issue](../../issues) on GitHub.

## 📞 Support

- Developer: LogicCrafterDZ
- mail: logiccrafterdz@gmail.com
- Twitter: @Arana_lib
- Telegram: https://t.me/LogicCrafterDZ
- Farcaster : @esta
---

<div align="center">
  <p>Made with ❤️ by the BaseNow team</p>
</div>
