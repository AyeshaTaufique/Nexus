import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Briefcase, User as UserIcon, Loader2, Building, CircleDollarSign } from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'investor' | 'entrepreneur'>('entrepreneur');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<{
    score: number;
    label: 'Weak' | 'Medium' | 'Strong' | '';
    color: string;
    textColor: string;
  }>({ score: 0, label: '', color: 'bg-gray-200', textColor: 'text-gray-400' });

  const { registerUser } = useAuth();
  const navigate = useNavigate();

  // Evaluate Password Strength
  useEffect(() => {
    if (!password) {
      setPasswordStrength({ score: 0, label: '', color: 'bg-gray-200', textColor: 'text-gray-400' });
      return;
    }

    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    let label: 'Weak' | 'Medium' | 'Strong' = 'Weak';
    let color = 'bg-red-500';
    let textColor = 'text-red-500';

    if (score >= 4) {
      label = 'Strong';
      color = 'bg-blue-600';
      textColor = 'text-blue-600';
    } else if (score >= 2) {
      label = 'Medium';
      color = 'bg-amber-500';
      textColor = 'text-amber-500';
    }

    setPasswordStrength({ score, label, color, textColor });
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all layout fields.');
      return;
    }

    setLoading(true);
    try {
      await registerUser(name, email, role);
      toast.success('Account created successfully! You can now log in.');
      navigate('/login');
    } catch (e) {
      toast.error('Could not complete account creation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-[480px] w-full"
      >
        {/* App Logo Emblem */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-md shadow-blue-500/20 hover:scale-105 transition-transform duration-300">
            <Briefcase className="text-white w-7 h-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-5">Create your account</h1>
          <p className="text-gray-500 font-medium text-sm mt-1.5">Join Business Nexus to connect with partners</p>
        </div>

        {/* Register Panel */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Account Type Role Selection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block text-left">Choose Account Variant</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('entrepreneur')}
                  className={`flex items-center justify-center gap-2.5 py-3 border rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    role === 'entrepreneur' 
                      ? 'border-blue-600 bg-blue-50/40 text-blue-600 shadow-sm' 
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                  }`}
                >
                  <Building className="w-4 h-4" />
                  Entrepreneur
                </button>
                
                <button
                  type="button"
                  onClick={() => setRole('investor')}
                  className={`flex items-center justify-center gap-2.5 py-3 border rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    role === 'investor' 
                      ? 'border-blue-600 bg-blue-50/40 text-blue-600 shadow-sm' 
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                  }`}
                >
                  <CircleDollarSign className="w-4 h-4" />
                  Investor
                </button>
              </div>
            </div>

            {/* Name input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block text-left">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all text-sm text-gray-900"
                  placeholder="e.g. Sarah Johnson"
                />
              </div>
            </div>

            {/* Email field */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block text-left">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all text-sm text-gray-900"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {/* Password field with strength indicator */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block text-left">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all text-sm text-gray-900"
                  placeholder="••••••••"
                />
              </div>

              {password && (
                <div className="pt-2 px-1">
                  <div className="flex items-center justify-between text-xs font-medium text-gray-500 mb-1">
                    <span>Password Strength Checklist:</span>
                    <span className={`${passwordStrength.textColor} font-semibold`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1 h-1.5">
                    {[1, 2, 3, 4].map((stepVal) => (
                      <div 
                        key={stepVal}
                        className={`rounded-full transition-all duration-300 h-full ${
                          passwordStrength.score >= stepVal 
                            ? passwordStrength.color 
                            : 'bg-gray-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="text-xs text-gray-500 font-medium leading-relaxed">
              By registering to Nexus, you consent to our shared <span className="text-blue-600 hover:underline cursor-pointer font-semibold">Terms of Service</span> and corresponding <span className="text-blue-600 hover:underline cursor-pointer font-semibold">Privacy Policy</span>.
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer text-sm shadow-sm"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Get Started for Free
                </>
              )}
            </button>
          </form>

          {/* Or Separator */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Or</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
