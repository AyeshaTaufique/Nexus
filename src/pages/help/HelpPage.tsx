import React from 'react';
import { 
  FileText, 
  MessageCircle, 
  Mail, 
  ExternalLink,
  ChevronRight,
  Search
} from 'lucide-react';

export const HelpPage = () => {
  const faqs = [
    {
      q: "How do I connect with investors?",
      a: "You can browse our investor directory and send connection requests. Once an investor accepts, you can start messaging them directly through our platform."
    },
    {
      q: "What should I include in my startup profile?",
      a: "Your startup profile should include a compelling pitch, funding needs, team information, market opportunity, and any traction or metrics that demonstrate your progress."
    },
    {
      q: "How do I share documents securely?",
      a: "You can upload documents to your secure document vault and selectively share them with connected investors. All documents are encrypted and access-controlled."
    },
    {
      q: "What are collaboration requests?",
      a: "Collaboration requests are formal expressions of interest from investors. They indicate that an investor wants to learn more about your startup and potentially discuss investment opportunities."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
        <p className="text-gray-500">Find answers to common questions or get in touch with our support team</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input 
          type="text" 
          placeholder="Search help articles..." 
          className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-4 hover:shadow-md transition-all">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Documentation</h3>
            <p className="text-xs text-gray-500 mt-1">Browse our detailed documentation and guides</p>
          </div>
          <button className="text-xs font-bold text-gray-600 border border-gray-200 px-4 py-2 rounded-lg flex items-center justify-center gap-2 w-full hover:bg-gray-50 transition-all">
            View Docs <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-4 hover:shadow-md transition-all">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 mx-auto">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Live Chat</h3>
            <p className="text-xs text-gray-500 mt-1">Chat with our support team in real-time</p>
          </div>
          <button className="text-xs font-bold text-white bg-blue-600 px-4 py-2 rounded-lg flex items-center justify-center gap-2 w-full hover:bg-blue-700 transition-all">
            Start Chat
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-4 hover:shadow-md transition-all">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Contact Us</h3>
            <p className="text-xs text-gray-500 mt-1">Get help via email or phone</p>
          </div>
          <button className="text-xs font-bold text-gray-600 border border-gray-200 px-4 py-2 rounded-lg flex items-center justify-center gap-2 w-full hover:bg-gray-50 transition-all">
            <Mail className="w-3 h-3" /> Contact Support
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-10">
        <div className="p-6 border-b border-gray-50 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {faqs.map((faq, i) => (
            <div key={i} className="p-6 space-y-2">
              <h3 className="font-bold text-gray-900 text-sm">{faq.q}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-sans">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6 mt-10">
        <h2 className="text-lg font-bold text-gray-900">Still need help?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Name</label>
            <input type="text" placeholder="Your name" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Email</label>
            <input type="email" placeholder="your@email.com" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-gray-700">Message</label>
            <textarea rows={4} placeholder="How can we help you?" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none resize-none" />
          </div>
        </div>
        <div className="flex justify-start">
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-sm">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};
