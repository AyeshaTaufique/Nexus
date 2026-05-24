export interface User {
  id: string;
  name: string;
  email: string;
  role: 'investor' | 'entrepreneur';
  avatar?: string;
  location?: string;
  bio?: string;
}

export interface Startup {
  id: string;
  name: string;
  founder: string;
  industry: string;
  location: string;
  foundedDate: string;
  pitchSummary: string;
  fundingNeed: string;
  teamSize: string;
  avatar: string;
  tags: string[];
}

export interface Deal {
  id: string;
  startupName: string;
  industry: string;
  amount: string;
  equity: string;
  status: 'Due Diligence' | 'Term Sheet' | 'Negotiation' | 'Closed' | 'Passed';
  stage: string;
  lastActivity: string;
  avatar: string;
}

export interface Notification {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  action: string;
  timestamp: string;
  type: 'message' | 'connection' | 'interest' | 'system' | 'payment';
}

export interface Meeting {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  status: 'Pending' | 'Accepted' | 'Declined' | 'Confirmed';
  participantName: string;
  participantRole: 'investor' | 'entrepreneur';
  slotId?: string;
}

export interface AvailabilitySlot {
  id: string;
  date: string;
  time: string;
  isBooked: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: 'PDF' | 'DOCX' | 'XLSX' | 'ZIP';
  size: string;
  uploadDate: string;
  status: 'Draft' | 'In Review' | 'Signed';
  owner: string;
  content?: string;
  signature?: string;
}

export interface Transaction {
  id: string;
  amount: number;
  sender: string;
  receiver: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
  reference: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
}
