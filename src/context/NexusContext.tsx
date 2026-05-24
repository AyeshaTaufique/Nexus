import React, { createContext, useContext, useState, useEffect } from 'react';
import { Meeting, AvailabilitySlot, Document, Transaction, Deal } from '../types';
import toast from 'react-hot-toast';

interface NexusContextType {
  meetings: Meeting[];
  slots: AvailabilitySlot[];
  documents: Document[];
  transactions: Transaction[];
  investorBalance: number;
  entrepreneurBalance: number;
  currentCall: {
    status: 'idle' | 'calling' | 'connected' | 'ended';
    callerName: string;
    isMuted: boolean;
    isVideoOn: boolean;
    isScreenSharing: boolean;
    duration: number;
  };
  tourStep: number;
  isTourActive: boolean;
  
  // Handlers
  addSlot: (date: string, time: string) => void;
  removeSlot: (id: string) => void;
  requestMeeting: (meeting: Omit<Meeting, 'id' | 'status'>) => void;
  updateMeetingStatus: (id: string, status: Meeting['status']) => void;
  uploadDocument: (name: string, type: 'PDF' | 'DOCX' | 'XLSX' | 'ZIP', size: string, content?: string) => void;
  signDocument: (id: string, signature: string) => void;
  updateDocumentStatus: (id: string, status: Document['status']) => void;
  depositFunds: (amount: number, role: 'investor' | 'entrepreneur') => void;
  withdrawFunds: (amount: number, role: 'investor' | 'entrepreneur') => void;
  transferFunds: (amount: number, receiver: string, reference: string) => boolean;
  
  // Voice/Video Call Handlers
  startCall: (callerName: string) => void;
  endCall: () => void;
  toggleMute: () => void;
  toggleVideo: () => void;
  toggleScreenShare: () => void;
  
  // Tour Handlers
  startTour: () => void;
  endTour: () => void;
  nextTourStep: () => void;
  prevTourStep: () => void;
}

const NexusContext = createContext<NexusContextType | undefined>(undefined);

export const NexusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Balance persistence
  const [investorBalance, setInvestorBalance] = useState<number>(() => {
    return Number(localStorage.getItem('nexus_investor_balance') || '5000000');
  });
  const [entrepreneurBalance, setEntrepreneurBalance] = useState<number>(() => {
    return Number(localStorage.getItem('nexus_ent_balance') || '15000');
  });

  // Save balances
  useEffect(() => {
    localStorage.setItem('nexus_investor_balance', investorBalance.toString());
  }, [investorBalance]);
  useEffect(() => {
    localStorage.setItem('nexus_ent_balance', entrepreneurBalance.toString());
  }, [entrepreneurBalance]);

  // Meetings
  const [meetings, setMeetings] = useState<Meeting[]>(() => {
    const saved = localStorage.getItem('nexus_meetings');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1',
        title: 'Initial Seed Pitch Session',
        description: 'Discuss market size and customer acquisition channels.',
        date: '2026-05-26',
        time: '10:00 AM',
        status: 'Confirmed',
        participantName: 'Sarah Johnson',
        participantRole: 'entrepreneur'
      },
      {
        id: '2',
        title: 'Financial Model Due Diligence',
        description: 'Deep dive on cash flows and margin projections.',
        date: '2026-05-28',
        time: '02:00 PM',
        status: 'Pending',
        participantName: 'David Chen',
        participantRole: 'entrepreneur'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('nexus_meetings', JSON.stringify(meetings));
  }, [meetings]);

  // Availability slots
  const [slots, setSlots] = useState<AvailabilitySlot[]>(() => {
    const saved = localStorage.getItem('nexus_slots');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', date: '2026-05-25', time: '09:00 AM', isBooked: false },
      { id: '2', date: '2026-05-25', time: '11:00 AM', isBooked: false },
      { id: '3', date: '2026-05-26', time: '03:00 PM', isBooked: true },
      { id: '4', date: '2026-05-27', time: '01:00 PM', isBooked: false }
    ];
  });

  useEffect(() => {
    localStorage.setItem('nexus_slots', JSON.stringify(slots));
  }, [slots]);

  // Documents
  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem('nexus_documents');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1',
        name: 'TechWave_AI_Term_Sheet.pdf',
        type: 'PDF',
        size: '1.2 MB',
        uploadDate: '2026-05-20',
        status: 'In Review',
        owner: 'Robert Morgan (Investor)',
        content: `TERM SHEET CONCERNING THE SERIES A PREFERRED STOCK OF TECHWAVE AI

Issuer: TechWave AI Inc.
Investors: Robert Morgan / Nexus Capital VC
Securities Offered: Series A Preferred Stock
Aggregate Investment: $1,500,000
Pre-Money Valuation: $8,500,000
Post-Money Valuation: $10,000,000
Dividends: 8% non-cumulative preferred dividend
Liquidation Preference: 1x non-participating preferred
Board Seats: 3 members: 1 designated by Robert Morgan, 2 designated by founders.

This Term Sheet is not a binding agreement, except for sections governing confidentiality and exclusivity.`
      },
      {
        id: '2',
        name: 'TechWave_Cap_Table_Q2.xlsx',
        type: 'XLSX',
        size: '840 KB',
        uploadDate: '2026-05-18',
        status: 'Signed',
        owner: 'Sarah Johnson',
        content: 'Comprehensive equity ownership summary before investment.'
      },
      {
        id: '3',
        name: 'CleanTech_Joint_Venture_Contract.docx',
        type: 'DOCX',
        size: '2.5 MB',
        uploadDate: '2026-05-22',
        status: 'Draft',
        owner: 'David Chen',
        content: 'Draft partnership contract for GreenLife Solutions and urban distributors.'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('nexus_documents', JSON.stringify(documents));
  }, [documents]);

  // Transactions
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('nexus_transactions');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'tx-1',
        amount: 250000,
        sender: 'Robert Morgan',
        receiver: 'TechWave AI Escrow',
        date: '2026-05-15',
        status: 'Completed',
        reference: 'Initial Seed Investment Tranche 1',
        type: 'transfer'
      },
      {
        id: 'tx-2',
        amount: 50000,
        sender: 'David Chen',
        receiver: 'GreenLife Solutions Operating',
        date: '2026-05-10',
        status: 'Completed',
        reference: 'Founder Capital Injection',
        type: 'deposit'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('nexus_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Calling States
  const [currentCall, setCurrentCall] = useState({
    status: 'idle' as 'idle' | 'calling' | 'connected' | 'ended',
    callerName: '',
    isMuted: false,
    isVideoOn: true,
    isScreenSharing: false,
    duration: 0
  });

  // Tour States
  const [tourStep, setTourStep] = useState(0);
  const [isTourActive, setIsTourActive] = useState(false);

  // Call timer effect
  useEffect(() => {
    let interval: any = null;
    if (currentCall.status === 'connected') {
      interval = setInterval(() => {
        setCurrentCall((prev) => ({ ...prev, duration: prev.duration + 1 }));
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [currentCall.status]);

  // Function handlers
  const addSlot = (date: string, time: string) => {
    const newSlot: AvailabilitySlot = {
      id: Math.random().toString(36).substr(2, 9),
      date,
      time,
      isBooked: false
    };
    setSlots((prev) => [...prev, newSlot]);
    toast.success('Availability slot added!');
  };

  const removeSlot = (id: string) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
    toast.success('Availability slot removed');
  };

  const requestMeeting = (meeting: Omit<Meeting, 'id' | 'status'>) => {
    const newMeeting: Meeting = {
      ...meeting,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Pending'
    };
    setMeetings((prev) => [...prev, newMeeting]);
    if (meeting.slotId) {
      setSlots((prev) =>
        prev.map((s) => (s.id === meeting.slotId ? { ...s, isBooked: true } : s))
      );
    }
    toast.success('Meeting request sent successfully!');
  };

  const updateMeetingStatus = (id: string, status: Meeting['status']) => {
    setMeetings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
    toast.success(`Meeting request ${status.toLowerCase()}`);
  };

  const uploadDocument = (
    name: string,
    type: 'PDF' | 'DOCX' | 'XLSX' | 'ZIP',
    size: string,
    content?: string
  ) => {
    const newDoc: Document = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type,
      size,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Draft',
      owner: 'Ayesha (Self)',
      content: content || `This is the uploaded copy of ${name}. Full details pending confirmation.`
    };
    setDocuments((prev) => [newDoc, ...prev]);
    toast.success('Document uploaded to Chamber!');
  };

  const signDocument = (id: string, signature: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, status: 'Signed', signature } : doc
      )
    );
    toast.success('Document digitally signed successfully!');
  };

  const updateDocumentStatus = (id: string, status: Document['status']) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, status } : doc))
    );
    toast.success(`Document updated to: ${status}`);
  };

  const depositFunds = (amount: number, role: 'investor' | 'entrepreneur') => {
    if (role === 'investor') {
      setInvestorBalance((prev) => prev + amount);
    } else {
      setEntrepreneurBalance((prev) => prev + amount);
    }
    const newTx: Transaction = {
      id: `tx-${Math.random().toString(36).substr(2, 9)}`,
      amount,
      sender: 'External Bank',
      receiver: role === 'investor' ? 'Investor Wallet' : 'Entrepreneur Wallet',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      reference: 'Wallet Deposit Credit',
      type: 'deposit'
    };
    setTransactions((prev) => [newTx, ...prev]);
    toast.success(`Successfully deposited $${amount.toLocaleString()}`);
  };

  const withdrawFunds = (amount: number, role: 'investor' | 'entrepreneur') => {
    const current = role === 'investor' ? investorBalance : entrepreneurBalance;
    if (current < amount) {
      toast.error('Insufficient funds in wallet!');
      return;
    }
    if (role === 'investor') {
      setInvestorBalance((prev) => prev - amount);
    } else {
      setEntrepreneurBalance((prev) => prev - amount);
    }
    const newTx: Transaction = {
      id: `tx-${Math.random().toString(36).substr(2, 9)}`,
      amount,
      sender: role === 'investor' ? 'Investor Wallet' : 'Entrepreneur Wallet',
      receiver: 'External Bank Account',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      reference: 'Wallet Withdrawal Debit',
      type: 'withdrawal'
    };
    setTransactions((prev) => [newTx, ...prev]);
    toast.success(`Successfully withdrew $${amount.toLocaleString()}`);
  };

  const transferFunds = (amount: number, receiver: string, reference: string): boolean => {
    if (investorBalance < amount) {
      toast.error('Insufficient funds for transfer!');
      return false;
    }
    // Deduct from investor, credit to entrepreneur/startup
    setInvestorBalance((prev) => prev - amount);
    setEntrepreneurBalance((prev) => prev + amount);

    const newTx: Transaction = {
      id: `tx-${Math.random().toString(36).substr(2, 9)}`,
      amount,
      sender: 'Robert Morgan (Investor Wallet)',
      receiver: `${receiver} (Startup Equity Capital)`,
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      reference: reference || 'Investment Capital Transfer',
      type: 'transfer'
    };
    setTransactions((prev) => [newTx, ...prev]);
    toast.success(`Successfully funded $${amount.toLocaleString()} to ${receiver}!`);
    return true;
  };

  // Calling features
  const startCall = (callerName: string) => {
    setCurrentCall({
      status: 'calling',
      callerName,
      isMuted: false,
      isVideoOn: true,
      isScreenSharing: false,
      duration: 0
    });
    toast('Calling...', { icon: '📞' });
    
    // Automatically connect after 2 seconds for a slick live demo!
    setTimeout(() => {
      setCurrentCall((prev) => {
        if (prev.status === 'calling') {
          toast.success('Connected live call!');
          return { ...prev, status: 'connected' };
        }
        return prev;
      });
    }, 2000);
  };

  const endCall = () => {
    setCurrentCall((prev) => ({ ...prev, status: 'ended' }));
    toast('Call ended', { icon: '🚫' });
    setTimeout(() => {
      setCurrentCall({
        status: 'idle',
        callerName: '',
        isMuted: false,
        isVideoOn: true,
        isScreenSharing: false,
        duration: 0
      });
    }, 1500);
  };

  const toggleMute = () => {
    setCurrentCall((prev) => {
      const state = !prev.isMuted;
      toast(state ? 'Muted microphone' : 'Unmuted microphone', { icon: state ? '🎙️' : '🎙️' });
      return { ...prev, isMuted: state };
    });
  };

  const toggleVideo = () => {
    setCurrentCall((prev) => {
      const state = !prev.isVideoOn;
      toast(state ? 'Camera enabled' : 'Camera disabled', { icon: '📹' });
      return { ...prev, isVideoOn: state };
    });
  };

  const toggleScreenShare = () => {
    setCurrentCall((prev) => {
      const state = !prev.isScreenSharing;
      toast(state ? 'Screen sharing active' : 'Screen sharing off', { icon: '🖥️' });
      return { ...prev, isScreenSharing: state };
    });
  };

  // Tour Handlers
  const startTour = () => {
    setIsTourActive(true);
    setTourStep(1);
    toast.success('Starting guided walkthrough!');
  };

  const endTour = () => {
    setIsTourActive(false);
    setTourStep(0);
    toast('Guided tour ended.');
  };

  const nextTourStep = () => {
    setTourStep((prev) => prev + 1);
  };

  const prevTourStep = () => {
    setTourStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <NexusContext.Provider
      value={{
        meetings,
        slots,
        documents,
        transactions,
        investorBalance,
        entrepreneurBalance,
        currentCall,
        tourStep,
        isTourActive,
        addSlot,
        removeSlot,
        requestMeeting,
        updateMeetingStatus,
        uploadDocument,
        signDocument,
        updateDocumentStatus,
        depositFunds,
        withdrawFunds,
        transferFunds,
        startCall,
        endCall,
        toggleMute,
        toggleVideo,
        toggleScreenShare,
        startTour,
        endTour,
        nextTourStep,
        prevTourStep
      }}
    >
      {children}
    </NexusContext.Provider>
  );
};

export const useNexus = () => {
  const context = useContext(NexusContext);
  if (!context) throw new Error('useNexus must be used inside a NexusProvider');
  return context;
};
