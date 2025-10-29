import { NewsItem } from '../types';

// Helper to generate ISO timestamps for the last few days
const getDateAgo = (days: number, hours: number = 0, minutes: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(date.getHours() - hours);
  date.setMinutes(date.getMinutes() - minutes);
  return date.toISOString();
};

export const mockNewsData: NewsItem[] = [
  {
    id: '1',
    headline: 'Base Mainnet Sees Record Transaction Volume',
    preview: 'The Base mainnet experienced a surge in activity this week, processing over 2 million transactions in a single day, driven by new dApp launches.',
    source: 'The Block',
    url: '#',
    timestamp: getDateAgo(0, 0, 45),
  },
  {
    id: '2',
    headline: 'New Onchain Summer Buildathon Winners Announced',
    preview: 'Innovators from around the globe showcased their projects built on Base. The winners focused on onchain gaming and decentralized social media.',
    source: 'Base Blog',
    url: '#',
    timestamp: getDateAgo(0, 3, 15),
  },
  {
    id: '3',
    headline: 'Coinbase Wallet Adds Enhanced Support for Base NFTs',
    preview: 'Users can now enjoy a more seamless experience viewing and managing their Base-native NFTs directly within the Coinbase Wallet mobile app.',
    source: 'X',
    url: '#',
    timestamp: getDateAgo(1, 2),
  },
  {
    id: '4',
    headline: 'EIP-4844 Integration on Base Goes Live, Reducing Fees',
    preview: 'The successful implementation of EIP-4844 (Proto-Danksharding) has dramatically lowered transaction costs for users on the Base network.',
    source: 'GitHub',
    url: '#',
    timestamp: getDateAgo(2, 8),
  },
  {
    id: '5',
    headline: 'Decentralized Exchange "BaseSwap" Crosses $100M in TVL',
    preview: 'The leading DEX on Base has reached a major milestone, signaling strong liquidity and growing confidence in the ecosystem\'s DeFi landscape.',
    source: 'DeFi Llama',
    url: '#',
    timestamp: getDateAgo(3, 1),
  },
    {
    id: '6',
    headline: 'Guide: How to Bridge Assets to Base Securely',
    preview: 'A new comprehensive guide has been released to help users safely transfer their assets to the Base ecosystem using the official bridge.',
    source: 'Mirror',
    url: '#',
    timestamp: getDateAgo(4, 12),
  },
];