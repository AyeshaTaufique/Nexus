import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Send, 
  RefreshCcw, 
  History, 
  TrendingUp, 
  PlusCircle, 
  MinusCircle, 
  Briefcase, 
  ShieldCheck, 
  X, 
  DollarSign, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const PaymentsPage = () => {
  const { user } = useAuth();
  const { 
    transactions, 
    investorBalance, 
    entrepreneurBalance, 
    depositFunds, 
    withdrawFunds, 
    transferFunds 
  } = useNexus();

  const balance = user?.role === 'investor' ? investorBalance : entrepreneurBalance;

  // Operation dialogs state
  const [activeModal, setActiveModal] = useState<'deposit' | 'withdraw' | 'transfer' | null>(null);
  
  // Input fields state
  const [amountInput, setAmountInput] = useState('');
  const [recipientInput, setRecipientInput] = useState('');
  const [referenceInput, setReferenceInput] = useState('');

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(amountInput);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid monetary amount!');
      return;
    }
    if (user) {
      depositFunds(amount, user.role);
      setAmountInput('');
      setActiveModal(null);
    }
  };

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(amountInput);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid monetary amount!');
      return;
    }
    if (user) {
      withdrawFunds(amount, user.role);
      setAmountInput('');
      setActiveModal(null);
    }
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(amountInput);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid monetary amount!');
      return;
    }
    if (!recipientInput.trim()) {
      toast.error('Recipient name or startup context is required');
      return;
    }

    const success = transferFunds(amount, recipientInput, referenceInput || 'Venture Capital Investment');
    if (success) {
      setAmountInput('');
      setRecipientInput('');
      setReferenceInput('');
      setActiveModal(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">FinTech Wallet Simulator</h1>
          <p className="text-gray-500">Deposit, withdraw, or coordinate simulated funding tranches safely</p>
        </div>
        <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl border border-blue-50 font-bold text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" /> Live Sandbox Trading
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Wallet Display */}
        <div className="bg-gradient-to-br from-slate-905 from-[#1e293b] to-slate-950 to-[#0f172a] text-white p-6 rounded-3xl relative overflow-hidden shadow-lg shadow-slate-950/20 lg:col-span-2">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Wallet className="w-32 h-32 text-white" />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Secure Capital Wallet</p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Liquidation Margin Available</span>
              <p className="text-4xl font-extrabold tracking-tight">
                ${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button 
                onClick={() => setActiveModal('deposit')}
                className="flex-1 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer uppercase tracking-wider"
              >
                <PlusCircle className="w-4 h-4 text-emerald-600" /> Deposit
              </button>
              <button 
                onClick={() => setActiveModal('withdraw')}
                className="flex-1 py-3 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider border border-white/5"
              >
                <MinusCircle className="w-4 h-4 text-red-400" /> Withdraw
              </button>
              {user?.role === 'investor' && (
                <button 
                  onClick={() => setActiveModal('transfer')}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider shadow-lg shadow-blue-900/40"
                >
                  <Send className="w-4 h-4" /> Fund Startup
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Support Card 1 */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl w-fit">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900 text-base">Liquidity Multiplier</h3>
            <p className="text-xs text-gray-400 leading-normal font-sans">
              Deploy capital securely into registered startups. Simulated funds accrue performance index metrics.
            </p>
          </div>
          <div className="text-xs font-bold text-blue-600 pt-4 flex items-center gap-1">
            Sandbox APY Yield: <span className="text-gray-900 font-extrabold font-mono">14.8%</span>
          </div>
        </div>

        {/* Support Card 2 */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl w-fit">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900 text-base">Capital Lock Compliance</h3>
            <p className="text-xs text-gray-400 leading-normal font-sans">
              Regulatory compliance framework verifies signatures in coordination with the Document Chamber before transfers.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-semibold bg-gray-50 p-2 rounded-xl border border-gray-150 leading-relaxed font-mono">
            SEC REG D Exempted Shield
          </div>
        </div>
      </div>

      {/* Transaction Records Table list */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
          <h2 className="text-base font-bold text-gray-900 uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <History className="w-4 h-4 text-blue-600" /> Transaction Audit Vault
          </h2>
          <span className="text-xs font-bold text-gray-500 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-lg font-mono">
            {transactions.length} operations verified
          </span>
        </div>

        <div className="divide-y divide-gray-50">
          {transactions.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              No transactions recorded in the audit logs.
            </div>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/25 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${
                    tx.type === 'deposit' ? 'bg-emerald-50 text-emerald-600 animate-pulse' :
                    tx.type === 'withdrawal' ? 'bg-red-50 text-red-650' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {tx.type === 'deposit' ? <ArrowDownLeft className="w-5 h-5" /> : 
                     tx.type === 'withdrawal' ? <ArrowUpRight className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                  </div>

                  <div className="leading-tight">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="font-bold text-gray-900 text-sm">{tx.reference}</p>
                      <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border-emerald-100 border px-1.5 py-0.5 rounded-lg font-mono">
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold">
                      ID: {tx.id} • Sender: {tx.sender} • Receiver: {tx.receiver} • {tx.date}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-base font-extrabold font-mono tracking-tight ${
                    tx.type === 'deposit' ? 'text-emerald-600' : 'text-slate-900'
                  }`}>
                    {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* MODALS for Operations */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 bg-gray-950/20 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 max-w-md w-full relative shadow-2xl"
            >
              <button 
                onClick={() => {
                  setActiveModal(null);
                  setAmountInput('');
                  setRecipientInput('');
                  setReferenceInput('');
                }}
                className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-50 text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <Wallet className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 capitalize">
                  {activeModal} Simulated Capital
                </h3>
              </div>

              {activeModal === 'deposit' && (
                <form onSubmit={handleDeposit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Deposit Amount ($ USD)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-450 w-4 h-4" />
                      <input 
                        type="number"
                        required
                        min="1"
                        placeholder="e.g. 50000"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 font-bold"
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-100 cursor-pointer"
                  >
                    Confirm Escrow Deposit
                  </button>
                </form>
              )}

              {activeModal === 'withdraw' && (
                <form onSubmit={handleWithdrawal} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Withdrawal Amount ($ USD)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-450 w-4 h-4" />
                      <input 
                        type="number"
                        required
                        min="1"
                        placeholder="e.g. 10000"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 font-bold"
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-red-100 cursor-pointer"
                  >
                    Confirm Bank Withdrawal
                  </button>
                </form>
              )}

              {activeModal === 'transfer' && (
                <form onSubmit={handleTransfer} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Target Startup / Recipient</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. TechWave AI Corporate"
                      value={recipientInput}
                      onChange={(e) => setRecipientInput(e.target.value)}
                      className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Transfer Capital Amount ($ USD)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-450 w-4 h-4" />
                      <input 
                        type="number"
                        required
                        min="1"
                        placeholder="e.g. 150000"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Covenant Memo / Reference</label>
                    <input 
                      type="text"
                      placeholder="e.g. Seed A Investment Round Tranche 1"
                      value={referenceInput}
                      onChange={(e) => setReferenceInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-xs font-sans"
                    />
                  </div>

                  <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-105 border-dashed flex gap-2">
                    <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-[9.5px] text-blue-800 leading-normal font-medium">By transferring, funds are instantly subtracted from the investor balance and credited directly to the entrepreneur capital reserves.</p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-100 cursor-pointer"
                  >
                    Authorize Capital Funding
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
