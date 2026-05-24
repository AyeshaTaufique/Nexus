import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  ShieldCheck, 
  Key, 
  Eye, 
  EyeOff, 
  Smartphone, 
  Lock, 
  Settings, 
  FileLock2, 
  RefreshCcw, 
  Terminal 
} from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export const SecurityPage = () => {
  const { user } = useAuth();
  
  const [showKey, setShowKey] = useState(false);
  const [totpEnabled, setTotpEnabled] = useState(true);
  const [signatureLock, setSignatureLock] = useState(true);

  const handleRotateKey = () => {
    toast.success('Successfully rotated peer-to-peer RSA call keys.');
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Security settings saved and broadcasted to HSM vaults.');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Security & Governance</h1>
        <p className="text-gray-500">Configure multi-factor authentication, cryptographic channels, and document audit trails</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column settings */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSaveSecurity} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6">
            <h2 className="text-base font-bold text-gray-900 uppercase tracking-widest text-slate-400">Security Parameters</h2>
            
            <div className="space-y-4">
              {/* Factor 1 */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-gray-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-xl mt-0.5">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Multi-Factor Authentication (OTP)</h4>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed mt-0.5">
                      Prompts for a secure dynamic sandbox code upon credential validation.
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={totpEnabled} 
                    onChange={() => {
                      setTotpEnabled(!totpEnabled);
                      toast.success(`MFA (OTP) multi-step verification ${!totpEnabled ? 'enabled' : 'disabled'}`);
                    }} 
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Factor 2 */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-gray-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-105 bg-emerald-100 text-emerald-700 rounded-xl mt-0.5">
                    <FileLock2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Document Cryptographic Witness Seal</h4>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed mt-0.5">
                      Digitally bind signed covenants using client-side SHA-256 fingerprinting.
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={signatureLock} 
                    onChange={() => {
                      setSignatureLock(!signatureLock);
                      toast.success(`Document witness seal ${!signatureLock ? 'activated' : 'deactivated'}`);
                    }} 
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* Simulated RSA Session Key */}
            <div className="space-y-2 pt-2 border-t border-gray-50">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Current Peer Media Token Signature</label>
                <button 
                  type="button" 
                  onClick={handleRotateKey}
                  className="text-[10px] font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCcw className="w-3 h-3" /> Rotate Keys
                </button>
              </div>

              <div className="relative flex items-center bg-gray-950 p-4 rounded-xl border border-gray-900 font-mono text-xs">
                {showKey ? (
                  <span className="text-emerald-400 select-all break-all">
                    rsa_pub_pkcs1_pem_MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyq2a6TfX6...
                  </span>
                ) : (
                  <span className="text-gray-500 font-mono">
                    ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-4 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white font-bold hover:bg-blue-700 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md shadow-blue-100"
            >
              Commit Security Policies
            </button>
          </form>
        </div>

        {/* Right column audits */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-gray-900 uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-blue-600" /> Active Session Logs
            </h2>

            <div className="space-y-4">
              {[
                { event: 'Multi-Step Login Granted', time: 'Just now', device: 'Chrome Browser (Sandbox)', status: 'Success' },
                { event: 'P2P Session Negotiation', time: '10 minutes ago', device: 'Secure Call Terminal', status: 'Established' },
                { event: 'Fund Transfer Authorized', time: '2 hours ago', device: 'VC FinTech Module', status: 'Sealed' },
                { event: 'RSA Token Rotation', time: '1 day ago', device: 'Automated Governance', status: 'Success' }
              ].map((log, idx) => (
                <div key={idx} className="p-3 bg-slate-50/50 rounded-xl border border-gray-50 flex items-start gap-2.5 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="leading-normal flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-gray-900 font-bold">{log.event}</p>
                      <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1 rounded">{log.status}</span>
                    </div>
                    <p className="text-[10px] text-gray-455 text-gray-400 font-mono mt-0.5">
                      {log.time} • Local Core ({log.device})
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
