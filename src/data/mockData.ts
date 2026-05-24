import { Startup, Deal, Notification } from '../types';

export const mockStartups: Startup[] = [
  {
    id: '1',
    name: 'TechWave AI',
    founder: 'Sarah Johnson',
    industry: 'FinTech',
    location: 'San Francisco, CA',
    foundedDate: '2021',
    pitchSummary: 'AI-powered financial analytics platform helping SMBs make data-driven decisions.',
    fundingNeed: '$1.5M',
    teamSize: '12 people',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    tags: ['FinTech', 'AI', 'Analytics']
  },
  {
    id: '2',
    name: 'GreenLife Solutions',
    founder: 'David Chen',
    industry: 'CleanTech',
    location: 'Portland, OR',
    foundedDate: '2020',
    pitchSummary: 'Biodegradable packaging alternatives for consumer goods and food industry.',
    fundingNeed: '$2M',
    teamSize: '8 people',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    tags: ['CleanTech', 'Sustainability']
  },
  {
    id: '3',
    name: 'HealthPulse',
    founder: 'Maya Patel',
    industry: 'HealthTech',
    location: 'Boston, MA',
    foundedDate: '2022',
    pitchSummary: 'Mobile platform connecting patients with mental health professionals in real-time.',
    fundingNeed: '$800K',
    teamSize: '5 people',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    tags: ['HealthTech', 'Wellness']
  },
  {
    id: '4',
    name: 'UrbanFarm',
    founder: 'James Wilson',
    industry: 'AgTech',
    location: 'Chicago, IL',
    foundedDate: '2019',
    pitchSummary: 'IoT-enabled vertical farming systems for urban environments and food deserts.',
    fundingNeed: '$3M',
    teamSize: '14 people',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    tags: ['AgTech', 'IoT']
  }
];

export const mockDeals: Deal[] = [
  {
    id: '1',
    startupName: 'TechWave AI',
    industry: 'FinTech',
    amount: '$1.5M',
    equity: '15%',
    status: 'Due Diligence',
    stage: 'Series A',
    lastActivity: '15/02/2024',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    startupName: 'GreenLife Solutions',
    industry: 'CleanTech',
    amount: '$2M',
    equity: '20%',
    status: 'Term Sheet',
    stage: 'Seed',
    lastActivity: '10/02/2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    startupName: 'HealthPulse',
    industry: 'HealthTech',
    amount: '$800K',
    equity: '12%',
    status: 'Negotiation',
    stage: 'Pre-seed',
    lastActivity: '05/02/2024',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    user: { name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
    action: 'sent you a message about your startup',
    timestamp: '5 minutes ago',
    type: 'message'
  },
  {
    id: '2',
    user: { name: 'Michael Rodriguez', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
    action: 'accepted your connection request',
    timestamp: '2 hours ago',
    type: 'connection'
  },
  {
    id: '3',
    user: { name: 'Jennifer Lee', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop' },
    action: 'showed interest in investing in your startup',
    timestamp: '1 day ago',
    type: 'interest'
  }
];
