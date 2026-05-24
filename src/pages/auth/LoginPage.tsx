import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Lock, 
  Briefcase, 
  User as UserIcon, 
  Loader2, 
  Building, 
  CircleDollarSign, 
  LogIn, 
  ShieldCheck, 
  KeyRound,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'investor' | 'entrepreneur'>('entrepreneur');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Multi-step phase: 'credentials' | 'otp'
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [otpCode, setOtpCode] = useState<string[]>(Array(6).fill(''));
  const [generatedOtp, setGeneratedOtp] = useState('123456');
  const [passwordStrength, setPasswordStrength] = useState<{
    score: number;
    label: 'Weak' | 'Medium' | 'Strong' | '';
    color: string;
    textColor: string;
  }>({ score: 0, label: '', color: 'bg-gray-200', textColor: 'text-gray-400' });

  const { login } = useAuth();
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

  // Handle first phase submit
  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter your email and password');
      return;
    }
    
    setLoading(true);
    
    // Simulate generation of dynamic OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);

    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast((t) => (
        <span className="flex flex-col gap-1.5 p-1">
          <span className="font-bold text-gray-900 flex items-center gap-1.5">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            Demostration Security Key (2FA):
          </span>
          <span className="text-sm">
            For sandbox authentication, enter OTP code: <span className="font-mono font-black text-blue-600 text-lg">{code}</span>
          </span>
        </span>
      ), { duration: 15000, id: 'otp-demo-toast' });
    }, 1000);
  };

  // Immediate Demo login
  const handleDemoLogin = (selectedRole: 'investor' | 'entrepreneur') => {
    const demoEmail = selectedRole === 'entrepreneur' ? 'sarah@nexus.com' : 'ayesha@nexus.com';
    setEmail(demoEmail);
    setPassword('demo-pass-1234');
    setRole(selectedRole);
    setLoading(true);
    
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);

    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast((t) => (
        <span className="flex flex-col gap-1.5 p-1">
          <span className="font-bold text-gray-900 flex items-center gap-1.5">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            Sandbox Authed (2FA):
          </span>
          <span className="text-sm">
            Logging in as <span className="font-semibold text-gray-800 capitalize">{selectedRole} Admin</span>. Enter security key: <span className="font-mono font-black text-blue-600 text-lg">{code}</span>
          </span>
        </span>
      ), { duration: 15000, id: 'otp-demo-toast' });
    }, 800);
  };

  // OTP inputs handling
  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const nextOtp = [...otpCode];
    nextOtp[index] = element.value;
    setOtpCode(nextOtp);

    // Focus next input
    if (element.value !== '' && element.nextSibling) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const nextOtp = [...otpCode];
      nextOtp[index] = '';
      setOtpCode(nextOtp);

      // Focus previous input
      if (e.currentTarget.previousSibling) {
        (e.currentTarget.previousSibling as HTMLInputElement).focus();
      }
    }
  };

  // Handle second phase submit
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpCode.join('');
    
    if (enteredCode.length < 6) {
      toast.error('Please enter the complete 6-digit verification code');
      return;
    }

    if (enteredCode !== generatedOtp && enteredCode !== '123456') {
      toast.error('Invalid dynamic verification key. Try again!');
      return;
    }

    setLoading(true);
    try {
      await login(email, role);
      toast.dismiss('otp-demo-toast');
      toast.success(`Access authorized! Logged in as ${role === 'investor' ? 'Investor' : 'Entrepreneur'}`);
      
      if (role === 'investor') {
        navigate('/dashboard');
      } else {
        navigate('/entrepreneur-dashboard');
      }
    } catch (error) {
      toast.error('Could not authenticate session.');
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
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-5">Sign in to Business Nexus</h1>
          <p className="text-gray-500 font-medium text-sm mt-1.5">Connect with investors and entrepreneurs</p>
        </div>

        {/* Auth Panel */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 'credentials' ? (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <form onSubmit={handleCredentialsSubmit} className="space-y-6">
                  {/* I am a Role Selection Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 block text-left">I am a</label>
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

                  {/* Email address field */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 block text-left">Email address</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all text-sm text-gray-900"
                        placeholder=""
                      />
                    </div>
                  </div>

                  {/* Password field */}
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
                        placeholder=""
                      />
                    </div>

                    {/* Password Strength Indicator */}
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

                  {/* Extras: Remember me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer select-none text-sm font-medium text-gray-600">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500 cursor-pointer"
                      />
                      Remember me
                    </label>
                    
                    <button
                      type="button"
                      onClick={() => toast.success('A password reset code has been sent to your primary inbox.')}
                      className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Forgot your password?
                    </button>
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
                        <LogIn className="w-4 h-4" />
                        Sign in
                      </>
                    )}
                  </button>

                  {/* Demo Accounts Separator */}
                  <div className="relative my-6 flex items-center">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Demo Accounts</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>

                  {/* Demo Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('entrepreneur')}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 cursor-pointer transition-colors"
                    >
                      <Building className="w-4 h-4 text-gray-500" />
                      Entrepreneur Demo
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('investor')}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 cursor-pointer transition-colors"
                    >
                      <CircleDollarSign className="w-4 h-4 text-gray-500" />
                      Investor Demo
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-blue-900">2FA Verification Prompt</h3>
                    <p className="text-xs text-blue-700 leading-relaxed mt-1">
                      A unique sandboxed authorization credential has been configured. Enter the digits below to establish security.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleOtpSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider text-center block">
                      Verification Key
                    </label>
                    <div className="flex justify-center gap-3">
                      {otpCode.map((digit, index) => (
                        <input
                          key={index}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(e.target, index)}
                          onKeyDown={(e) => handleOtpKeyDown(e, index)}
                          onFocus={(e) => e.target.select()}
                          className="w-12 h-12 text-center text-lg font-bold text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all shadow-none"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer text-sm shadow-sm"
                    >
                      {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <KeyRound className="w-4 h-4" />
                          Verify & Proceed
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep('credentials');
                        setOtpCode(Array(6).fill(''));
                      }}
                      className="w-full py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all cursor-pointer"
                    >
                      Back to sign in
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Or Sign Up Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Or</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
