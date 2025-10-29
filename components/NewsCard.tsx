import React from 'react';
import { NewsItem } from '../types';
import { formatRelativeTime } from '../utils/time';
import { SourceIcon } from './Icons';

interface NewsCardProps {
  item: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ item }) => {
  const relativeTime = formatRelativeTime(new Date(item.timestamp));

  return (
    <article className="bg-white dark:bg-dark-card rounded-xl hover:-translate-y-0.5 transition-transform duration-300 p-5 border border-base-blue w-full lg:w-[calc(33.333%-1rem)]">
      <div className="flex flex-col h-full">
        <div className="flex-grow">
          <div className="flex items-center text-sm mb-4">
            <div className="flex items-center text-light-text-secondary dark:text-dark-text-secondary">
              <SourceIcon source={item.source} className="h-4 w-4 mr-2" />
              <span className="font-medium">{item.source}</span>
              <span className="mx-2">·</span>
              <span>{relativeTime}</span>
            </div>
          </div>
          <h2 className="text-[1.3rem] font-semibold leading-tight text-light-text dark:text-dark-text mb-2">
            {item.headline}
          </h2>
          <p className="text-light-text dark:text-dark-text text-base opacity-80 leading-relaxed line-clamp-2">
            {item.preview}
          </p>
        </div>
        <div className="mt-6">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-semibold text-base-blue px-4 py-1.5 border border-base-blue rounded-full hover:bg-base-blue hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-base-blue dark:focus:ring-offset-dark-card"
          >
            Read more
          </a>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;