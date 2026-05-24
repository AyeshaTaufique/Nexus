import React from 'react';
import { useNexus } from '../../context/NexusContext';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronRight, ChevronLeft, X, Trophy, CheckCircle2 } from 'lucide-react';

const TOUR_STEPS = [
  {
    title: 'Platform Introduction',
    description: 'Welcome to Nexus! This walkthrough will guide you through our collaborative modules. You will learn to schedule, call, sign contracts, and execute Simulated Funding transfers.',
    badge: 'Overview'
  },
  {
    title: 'Central Dashboards',
    description: 'Role-aware layout showing active negotiations, wallet state, upcoming meetings, recent transactions, and document statuses.',
    badge: 'Hub'
  },
  {
    title: 'Calendar & Availabilities',
    description: 'Set your free slots, manage incoming invitations, accept/decline meetings, or propose slot bookings in seconds.',
    badge: 'Meetings'
  },
  {
    title: 'Document Chamber & Signatures',
    description: 'Upload PDF and corporate documents, track contract lifecycle, preview the terms of investment sheets, and execute mock e-signatures live.',
    badge: 'Legal Desk'
  },
  {
    title: 'FinTech Wallet Simulator',
    description: 'Simulate high-value venture capital transactions! Perform deposits, withdrawals, or execute startup seed funding tranches.',
    badge: 'Capital'
  },
  {
    title: 'Live Video Call Terminal',
    description: 'Connect immediately in-app with built-in call state handling, voice toggle, camera trigger, and simulated screen sharing capabilities.',
    badge: 'Video Call'
  }
];

export const GuidedWalkthrough = () => {
  const { isTourActive, tourStep, nextTourStep, prevTourStep, endTour } = useNexus();

  if (!isTourActive) return null;

  const currentStep = TOUR_STEPS[tourStep - 1];
  if (!currentStep) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-gray-900/30 backdrop-blur-xs z-50 flex items-end md:items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="bg-white rounded-3xl p-6 shadow-2xl max-w-md w-full border border-gray-100 relative overflow-hidden"
        >
          {/* Top banner line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-emerald-400" />
          
          <div className="flex justify-between items-start mb-4">
            <span className="bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md">
              Tour Step {tourStep} of {TOUR_STEPS.length}: {currentStep.badge}
            </span>
            <button 
              onClick={endTour}
              className="p-1 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-gray-600 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-xs font-black">
                {tourStep}
              </span>
              {currentStep.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {currentStep.description}
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex gap-1">
              {TOUR_STEPS.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i + 1 === tourStep ? 'bg-blue-600 w-3' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              {tourStep > 1 && (
                <button
                  onClick={prevTourStep}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              )}
              
              {tourStep < TOUR_STEPS.length ? (
                <button
                  onClick={nextTourStep}
                  className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 text-white hover:bg-blue-700 rounded-xl text-xs font-bold shadow-md shadow-blue-100 transition-all cursor-pointer font-sans"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={endTour}
                  className="flex items-center gap-1.5 px-4 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl text-xs font-bold shadow-md shadow-emerald-100 transition-all cursor-pointer font-sans"
                >
                  Complete Tour <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
