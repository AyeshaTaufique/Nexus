import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  Trash2, 
  Check, 
  X, 
  Video, 
  User, 
  Briefcase, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const CalendarPage = () => {
  const { user } = useAuth();
  const { 
    meetings, 
    slots, 
    addSlot, 
    removeSlot, 
    requestMeeting, 
    updateMeetingStatus 
  } = useNexus();

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [participant, setParticipant] = useState('');
  const [selectedSlotId, setSelectedSlotId] = useState('');

  // Add Availability
  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) {
      toast.error('Please enter date and time for slot');
      return;
    }
    addSlot(date, time);
    setDate('');
    setTime('');
  };

  // Propose/Request custom meeting
  const handleRequestMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !participant || !date || !time) {
      toast.error('Please fill in all details for meeting proposal');
      return;
    }

    requestMeeting({
      title,
      description,
      date,
      time,
      participantName: participant,
      participantRole: user?.role === 'investor' ? 'entrepreneur' : 'investor',
      slotId: selectedSlotId || undefined
    });

    setTitle('');
    setDescription('');
    setParticipant('');
    setSelectedSlotId('');
  };

  const handleBookSlotClick = (slot: any) => {
    setDate(slot.date);
    setTime(slot.time);
    setSelectedSlotId(slot.id);
    toast.success(`Populated date (${slot.date}) & time (${slot.time}) from selected slot!`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Calendar & Meetings</h1>
          <p className="text-gray-500">Coordinate and schedule funding matches and reviews</p>
        </div>
        <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl border border-blue-50 font-bold text-xs uppercase tracking-wider">
          <CalendarIcon className="w-4 h-4" />
          {meetings.filter(m => m.status === 'Confirmed').length} Confirmed Meetings
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Availability Slots Side Panel */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-gray-900">Manage Availability</h2>
            <p className="text-xs text-gray-500 leading-normal">Advertise your open timeframes for connection matches.</p>
          </div>

          <form onSubmit={handleAddSlot} className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Select Date</label>
              <input 
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-medium"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Select Time Slot</label>
              <input 
                type="text"
                required
                placeholder="e.g. 10:00 AM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-medium"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-bold flex items-center justify-center gap-2 text-xs transition-all shadow-md shadow-blue-100 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Open Date Slot
            </button>
          </form>

          <div className="border-t border-gray-55 pt-4 space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Active Slots</h3>
            
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {slots.length === 0 ? (
                <p className="text-xs text-center text-gray-400 py-4 font-mono">No slots configured.</p>
              ) : (
                slots.map((slot) => (
                  <div 
                    key={slot.id} 
                    className={`p-3 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer hover:shadow-sm ${
                      slot.isBooked 
                        ? 'bg-blue-50/10 border-blue-100/30 text-blue-900 pointer-events-none' 
                        : 'bg-white border-gray-100 hover:border-gray-200'
                    }`}
                    onClick={() => handleBookSlotClick(slot)}
                  >
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-gray-800">{slot.time}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{slot.date}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      {slot.isBooked ? (
                        <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Booked</span>
                      ) : (
                        <>
                          <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Free</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSlot(slot.id);
                            }}
                            className="p-1 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Meeting Scheduler & Calendar Board */}
        <div className="lg:col-span-2 space-y-6">
          {/* Propose Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Request a Matchmaking Meeting</h2>
            <form onSubmit={handleRequestMeeting} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Meeting Title</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g., Venture Series Term Sheet Talk"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Target Participant Name</label>
                <input 
                  type="text"
                  required
                  placeholder={user?.role === 'investor' ? "Sarah Johnson" : "Robert Morgan"}
                  value={participant}
                  onChange={(e) => setParticipant(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Date</label>
                <input 
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Time</label>
                <input 
                  type="text"
                  required
                  placeholder="11:30 AM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="md:col-span-2 space-y-1 col-span-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Agenda & Summary Pitch</label>
                <textarea 
                  required
                  rows={2}
                  placeholder="Provide brief details about the goals of the session..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-sans"
                />
              </div>

              <div className="md:col-span-2 pt-2 col-span-1">
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition-all shadow-md shadow-blue-100 cursor-pointer"
                >
                  <CalendarIcon className="w-4 h-4" /> Propose Meeting Time
                </button>
              </div>
            </form>
          </div>

          {/* Meetings List */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Your Scheduled Meetings</h2>
            
            <div className="space-y-4">
              {meetings.length === 0 ? (
                <div className="text-center py-6 text-gray-400 font-medium text-sm border-2 border-dashed border-gray-100 rounded-2xl">
                  No meetings requested yet. Set an availability slot above to start.
                </div>
              ) : (
                meetings.map((meeting) => (
                  <motion.div 
                    key={meeting.id}
                    layoutId={`meeting-${meeting.id}`}
                    className="p-4 rounded-2xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/25 hover:border-gray-200 transition-all"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="bg-blue-50 p-3 rounded-xl text-blue-600 flex-shrink-0">
                        <CalendarIcon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h4 className="font-bold text-gray-900 text-base">{meeting.title}</h4>
                          <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            meeting.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                            meeting.status === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-red-50 text-red-700 border border-red-100'
                          }`}>
                            {meeting.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 max-w-lg leading-relaxed">{meeting.description}</p>
                        
                        <div className="flex items-center gap-4 text-[11px] text-gray-400 font-semibold pt-1">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gray-400" /> {meeting.date} at {meeting.time}</span>
                          <span className="flex items-center gap-1 uppercase tracking-wider"><User className="w-3.5 h-3.5 text-gray-400" /> Member: {meeting.participantName} ({meeting.participantRole})</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-center">
                      {meeting.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => updateMeetingStatus(meeting.id, 'Confirmed')}
                            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-all cursor-pointer border border-emerald-100 flex items-center gap-1.5 text-xs font-bold"
                          >
                            <Check className="w-4 h-4" /> Accept
                          </button>
                          <button
                            onClick={() => updateMeetingStatus(meeting.id, 'Declined')}
                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg transition-all cursor-pointer border border-red-100 flex items-center gap-1.5 text-xs font-bold"
                          >
                            <X className="w-4 h-4" /> Decline
                          </button>
                        </>
                      )}
                      
                      {meeting.status === 'Confirmed' && (
                        <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold bg-emerald-50 border border-emerald-100/30 px-3 py-1.5 rounded-xl">
                          <CheckCircle2 className="w-4 h-4" /> Validated Invitation
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
