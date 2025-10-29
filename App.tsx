import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import NewsCard from './components/NewsCard';
import { NewsItem } from './types';
import { LoadingSpinnerIcon, WarningIcon } from './components/Icons';

const RSS_FEEDS = [
  'https://rss.app/feeds/Jw8wD5sB9aCqB3Z1.xml',
  'https://rss.app/feeds/OhS8xSvt5Ok64OD3.xml',
  'https://rss.app/feeds/O8jaMhAO6rE1YPeO.xml',
  'https://rss.app/feeds/tZU2EeuI3SI2Ujvn.xml',
  'https://rss.app/feeds/LDke4KQRRl2RYXNg.xml',
];

const ErrorDisplay: React.FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
    <div className="text-center p-8 bg-red-50 dark:bg-dark-card rounded-lg border border-red-200 dark:border-dark-border">
      <WarningIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
      <p className="text-red-600 dark:text-red-300 mb-6 font-medium">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center text-sm font-semibold text-white bg-base-blue px-6 py-2 rounded-full hover:opacity-90 transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-base-blue dark:focus:ring-offset-dark-card"
        aria-label="Retry fetching news"
      >
        Try Again
      </button>
    </div>
);


const App: React.FC = () => {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    if (scrollHeight - clientHeight === 0) {
      setScrollProgress(0);
      return;
    }
    const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const fetchNews = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setNewsItems([]);

    try {
      const promises = RSS_FEEDS.map(feedUrl =>
        fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`).then(async res => {
          if (!res.ok) {
            throw new Error(`Failed to fetch feed: ${res.status} ${res.statusText}`);
          }
          const data = await res.json();
          if (data.status !== 'ok') {
            throw new Error(`API error for feed: ${data.message}`);
          }
          return data;
        })
      );

      const settledResults = await Promise.allSettled(promises);

      let allItems: NewsItem[] = [];
      let anySuccess = false;

      settledResults.forEach((settledResult, index) => {
        if (settledResult.status === 'fulfilled') {
          anySuccess = true;
          const result = settledResult.value;
          if (result.items) {
            const sourceName = result.feed.title;
            const feedItems: NewsItem[] = result.items.map((item: any): NewsItem => {
              const tempDiv = document.createElement('div');
              tempDiv.innerHTML = item.description;
              const previewText = (tempDiv.textContent || '').trim();

              return {
                id: item.guid || item.link,
                headline: item.title,
                preview: previewText,
                source: sourceName,
                url: item.link,
                timestamp: new Date(item.pubDate).toISOString(),
              };
            });
            allItems.push(...feedItems);
          }
        } else {
          console.error(`A feed failed to load (${RSS_FEEDS[index]}):`, settledResult.reason);
        }
      });

      if (!anySuccess && settledResults.length > 0) {
          throw new Error("All news feeds failed to load.");
      }

      allItems.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      const uniqueItems: NewsItem[] = [];
      const seenUrls = new Set<string>();
      for (const item of allItems) {
        if (!seenUrls.has(item.url)) {
          uniqueItems.push(item);
          seenUrls.add(item.url);
        }
      }

      setNewsItems(uniqueItems.slice(0, 15));
    } catch (err) {
      console.error("Error fetching news:", err);
      setError("Failed to load the news feed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const handleRefresh = () => {
    fetchNews();
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-64" role="status">
          <LoadingSpinnerIcon />
          <span className="ml-3 text-lg text-light-text-secondary dark:text-dark-text-secondary">Fetching latest news...</span>
        </div>
      );
    }

    if (error) {
      return <ErrorDisplay message={error} onRetry={handleRefresh} />;
    }

    if (newsItems.length > 0) {
      return (
        <div className="flex flex-wrap gap-6">
          {newsItems.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      );
    }

    return (
       <div className="text-center py-10 text-light-text-secondary dark:text-dark-text-secondary">
          <p>No news to display.</p>
          <p className="mt-2 text-sm">There are currently no articles from the tracked sources.</p>
        </div>
    );
  };


  return (
    <div className="min-h-screen font-sans text-light-text dark:text-dark-text">
       <div className="fixed top-0 left-0 w-full h-1 z-50 pointer-events-none">
        <div
          className="h-full bg-base-blue/70 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <Header onRefresh={handleRefresh} />
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        {renderContent()}
      </main>
      <footer className="text-center py-6 text-sm text-light-text-secondary dark:text-dark-text-secondary">
        <p>&copy; {new Date().getFullYear()} BaseNow. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;