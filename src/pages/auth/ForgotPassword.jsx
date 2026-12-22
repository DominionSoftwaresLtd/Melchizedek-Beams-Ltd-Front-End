import { useState } from 'react';
import { Link } from 'react-router-dom';

import { API } from '../../lib/api';
import AuthLayout, { FormError } from '../../components/common/AuthLayout';

const STEPS = { EMAIL: 'email', OTP: 'otp', RESET: 'reset', DONE: 'done' };

const ForgotPassword = () => {
  const [step, setStep]           = useState(STEPS.EMAIL);
  const [email, setEmail]         = useState('');
  const [otp, setOtp]             = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm]     = useState('');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [devOtp, setDevOtp]       = useState(''); // shown in dev when email not configured

  const requestOtp = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res  = await fetch(`${API}/auth/forgot-password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      if (data.devOtp) setDevOtp(data.devOtp); // dev fallback
      setStep(STEPS.OTP);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res  = await fetch(`${API}/auth/verify-otp`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setResetToken(data.resetToken);
      setStep(STEPS.RESET);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirm) return setError('Passwords do not match.');
    if (newPassword.length < 8)  return setError('Password must be at least 8 characters.');
    setLoading(true); setError('');
    try {
      const res  = await fetch(`${API}/auth/reset-password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetToken, newPassword }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStep(STEPS.DONE);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Three quick steps: confirm your email, enter the code we send you, then choose a new password."
      quote={{ text: '“Behold, I make all things new.”', ref: 'Revelation 21:5' }}
      footer={<p>Remembered your password? <Link to="/signin" className="font-semibold text-secondary-dark hover:underline">Sign in</Link></p>}
    >
        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-7">
          {[STEPS.EMAIL, STEPS.OTP, STEPS.RESET].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step === s ? 'bg-primary text-white' :
                Object.values(STEPS).indexOf(step) > Object.values(STEPS).indexOf(s) ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-400'
              }`}>{i + 1}</div>
              {i < 2 && <div className="w-10 h-px bg-gray-300" />}
            </div>
          ))}
        </div>

        <div className="card p-6 sm:p-8">
          <FormError>{error}</FormError>

          {/* Step 1 — email */}
          {step === STEPS.EMAIL && (
            <form onSubmit={requestOtp} className="space-y-4">
              <p className="text-gray-600 text-[15px] mb-2">Enter the email address on your account. We'll send a 6-digit code.</p>
              <div>
                <label className="label">Email Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email"
                  placeholder="your@email.com"
                  className="input" />
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full">
                {loading ? 'Sending...' : 'Send OTP Code'}
              </button>
            </form>
          )}

          {/* Step 2 — OTP */}
          {step === STEPS.OTP && (
            <form onSubmit={verifyOtp} className="space-y-4">
              <p className="text-gray-600 text-[15px] mb-2">
                Enter the 6-digit code sent to <strong>{email}</strong>. It expires in 15 minutes.
              </p>
              {devOtp && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-amber-800 text-xs">
                  <strong>Dev mode:</strong> OTP = <span className="font-mono font-bold">{devOtp}</span>
                </div>
              )}
              <div>
                <label className="label">OTP Code</label>
                <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required maxLength={6}
                  placeholder="123456"
                  className="input text-center tracking-[0.4em] font-mono font-bold text-xl" inputMode="numeric" autoComplete="one-time-code" />
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full">
                {loading ? 'Verifying...' : 'Verify Code'}
              </button>
              <button type="button" onClick={() => setStep(STEPS.EMAIL)} className="text-xs text-gray-400 hover:text-primary w-full text-center mt-1">
                ← Back to email
              </button>
            </form>
          )}

          {/* Step 3 — new password */}
          {step === STEPS.RESET && (
            <form onSubmit={resetPassword} className="space-y-4">
              <p className="text-gray-600 text-[15px] mb-2">Choose a new password for your account.</p>
              {[
                { label: 'New Password',     val: newPassword, set: setNewPassword },
                { label: 'Confirm Password', val: confirm,     set: setConfirm },
              ].map(({ label, val, set }) => (
                <div key={label}>
                  <label className="label">{label}</label>
                  <input type="password" value={val} onChange={(e) => set(e.target.value)} required minLength={8}
                    placeholder="••••••••"
                    className="input" />
                </div>
              ))}
              <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full">
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          )}

          {/* Done */}
          {step === STEPS.DONE && (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="font-bold text-primary mb-2">Password Reset!</h4>
              <p className="text-gray-500 text-sm mb-4">Your password has been reset successfully. You can now sign in.</p>
              <Link to="/signin" className="btn btn-primary text-sm px-6 py-2 w-full justify-center">Sign In</Link>
            </div>
          )}
        </div>

    </AuthLayout>
  );
};

export default ForgotPassword;
