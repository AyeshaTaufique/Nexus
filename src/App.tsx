/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { InvestorDashboard } from './pages/dashboard/InvestorDashboard';
import { EntrepreneurDashboard } from './pages/dashboard/EntrepreneurDashboard';
import { DealsPage } from './pages/deals/DealsPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { HelpPage } from './pages/help/HelpPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { EntrepreneursPage } from './pages/entrepreneurs/EntrepreneursPage';
import { DocumentsPage } from './pages/documents/DocumentsPage';
import { MessagesPage } from './pages/messages/MessagesPage';
import { ChatPage } from './pages/chat/ChatPage';
import { CalendarPage } from './pages/calendar/CalendarPage';
import { VideoCallsPage } from './pages/video/VideoCallsPage';
import { PaymentsPage } from './pages/payments/PaymentsPage';
import { SecurityPage } from './pages/security/SecurityPage';
import { AuthProvider } from './context/AuthContext';
import { NexusProvider } from './context/NexusContext';
import { GuidedWalkthrough } from './components/layout/GuidedWalkthrough';

export default function App() {
  return (
    <AuthProvider>
      <NexusProvider>
        <Router>
          <GuidedWalkthrough />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            <Route path="/" element={<DashboardLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<InvestorDashboard />} />
              <Route path="entrepreneur-dashboard" element={<EntrepreneurDashboard />} />
              <Route path="portfolio" element={<InvestorDashboard />} />
              <Route path="find-startups" element={<InvestorDashboard />} />
              <Route path="entrepreneurs" element={<EntrepreneursPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="chat/:userId" element={<ChatPage />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="video-calls" element={<VideoCallsPage />} />
              <Route path="payments" element={<PaymentsPage />} />
              <Route path="security" element={<SecurityPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="deals" element={<DealsPage />} />
              <Route path="documents" element={<DocumentsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="help" element={<HelpPage />} />
              <Route path="profile" element={<SettingsPage />} />
            </Route>
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>
      </NexusProvider>
    </AuthProvider>
  );
}

