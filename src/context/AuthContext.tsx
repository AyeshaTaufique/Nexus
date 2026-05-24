import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: 'investor' | 'entrepreneur', providedPassword?: string) => Promise<boolean>;
  registerUser: (name: string, email: string, role: 'investor' | 'entrepreneur') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_USERS: User[] = [
  {
    id: 'sarah-id',
    name: 'Sarah Johnson',
    email: 'sarah@nexus.com',
    role: 'entrepreneur',
    location: 'San Francisco, CA',
    bio: 'Founder at TechWave AI, building high-fidelity deep learning orchestration models.'
  },
  {
    id: 'ayesha-id',
    name: 'Ayesha Khan',
    email: 'ayesha@nexus.com',
    role: 'investor',
    location: 'New York, NY',
    bio: 'General Partner at Galaxy Venture Pool, focused on B2B SaaS, FinTech, and early-stage opportunities.'
  },
  {
    id: 'robert-id',
    name: 'Robert Morgan',
    email: 'robert@nexus.com',
    role: 'investor',
    location: 'Austin, TX',
    bio: 'Managing Director at Apex Syndicate capital allocations.'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize registered users in localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem('nexus_registered_users');
    if (!savedUsers) {
      localStorage.setItem('nexus_registered_users', JSON.stringify(DEFAULT_USERS));
    }

    const savedUser = localStorage.getItem('nexus_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const getRegisteredUsers = (): User[] => {
    const saved = localStorage.getItem('nexus_registered_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_USERS;
      }
    }
    return DEFAULT_USERS;
  };

  const login = async (email: string, role: 'investor' | 'entrepreneur', providedPassword?: string): Promise<boolean> => {
    const cleanEmail = email.trim().toLowerCase();
    const registered = getRegisteredUsers();
    
    // Find matching user
    let matchedUser = registered.find(u => u.email.toLowerCase() === cleanEmail);

    if (!matchedUser) {
      // Create user automatically on-the-fly to prevent lockouts
      const namePrefix = cleanEmail.split('@')[0];
      const fallbackName = namePrefix.charAt(0).toUpperCase() + namePrefix.slice(1);
      
      matchedUser = {
        id: `user-${Date.now()}`,
        name: fallbackName,
        email: cleanEmail,
        role: role,
        location: 'Silicon Valley, CA',
        bio: `Professional in the ${role} Nexus ecosystem.`
      };

      // Add to registered list
      const updatedList = [...registered, matchedUser];
      localStorage.setItem('nexus_registered_users', JSON.stringify(updatedList));
    } else {
      // In case they logged in as a different role, update it or respect their saved profile
      if (matchedUser.role !== role) {
        matchedUser.role = role;
        const updatedList = registered.map(u => u.id === matchedUser!.id ? matchedUser! : u);
        localStorage.setItem('nexus_registered_users', JSON.stringify(updatedList));
      }
    }

    setUser(matchedUser);
    localStorage.setItem('nexus_user', JSON.stringify(matchedUser));
    return true;
  };

  const registerUser = async (name: string, email: string, role: 'investor' | 'entrepreneur') => {
    const cleanEmail = email.trim().toLowerCase();
    const registered = getRegisteredUsers();

    // Check if user already exists
    const exists = registered.some(u => u.email.toLowerCase() === cleanEmail);
    if (exists) {
      // Just update profile list or skip
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      role: role,
      location: 'Silicon Valley, CA',
      bio: `Professional ${role} in the Nexus network.`
    };

    const updatedList = [...registered, newUser];
    localStorage.setItem('nexus_registered_users', JSON.stringify(updatedList));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nexus_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, registerUser, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
