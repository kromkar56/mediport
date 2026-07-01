import { useState } from 'react';
import OtpForm from './OtpForm';
import { useAuthStore } from '../store/useAuthStore';
import { Smartphone, Mail, Shield } from 'lucide-react';

export default function LoginPage() {
  const [mode, setMode] = useState('start'); // start, otp
  const [to, setTo] = useState('');
  const [method, setMethod] = useState('phone'); // 'phone' or 'email'
  const { sendOTP, isLoading, error, clearError } = useAuthStore();

  const validate = (val) => {
    if (method === 'phone') {
      return /^\+?[0-9]{7,15}$/.test(val.trim());
    }
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const [localError, setLocalError] = useState('');

  const handleMethodChange = (nextMethod) => {
    setMethod(nextMethod);
    setTo('');
    setLocalError('');
    clearError();
  };

  const handleTargetChange = (value) => {
    setTo(value);
    setLocalError('');
    clearError();
  };

  const send = async () => {
    setLocalError('');
    
    if (!to.trim()) {
      setLocalError(`Please enter your ${method === 'phone' ? 'mobile number' : 'email address'}`);
      return;
    }
    
    if (!validate(to)) {
      setLocalError(method === 'phone' 
        ? 'Enter a valid phone number (e.g. +1234567890)' 
        : 'Enter a valid email address'
      );
      return;
    }
    
    try {
      await sendOTP(to);
      setMode('otp');
    } catch (err) {
      console.error('Failed to send OTP:', err);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      send();
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ background: 'linear-gradient(180deg,#f7f9ff,#eef6f9)' }}>
      <div className="card shadow-lg border-0" style={{ maxWidth: 920, width: '95%', overflow: 'hidden' }}>
        <div className="row g-0">
          <div className="col-md-6 d-flex flex-column justify-content-center p-5" style={{ background: 'linear-gradient(135deg,#0d6efd22,#19875411)' }}>
            <div className="mb-4">
              <div className="d-flex align-items-center mb-3">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="me-2">
                  <rect width="24" height="24" rx="4" fill="#0d6efd" />
                  <path d="M12 7v10M7 12h10" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h3 className="mb-0">MediPort</h3>
                  <div className="small text-muted">Care-first digital pharmacy</div>
                </div>
              </div>
              <p className="text-muted">Secure, fast access to your prescriptions, nearby pharmacies and trusted medicines. Sign in with a one-time password sent to your mobile or email.</p>
            </div>

            <ul className="list-unstyled small text-muted">
              <li>• HIPAA-friendly demo flow (mocked)</li>
              <li>• Upload prescriptions and auto-extract medicines</li>
              <li>• Discover nearby stores with one tap</li>
            </ul>
          </div>

          <div className="col-md-6 p-4">
            <div className="p-3">
              <h4 className="mb-3">Sign in</h4>
              {mode === 'start' ? (
                <>
                  <div className="mb-3">
                    <div className="btn-group w-100" role="group" aria-label="Login method">
                      <button type="button" className={`btn ${method === 'phone' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => handleMethodChange('phone')}>Mobile</button>
                      <button type="button" className={`btn ${method === 'email' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => handleMethodChange('email')}>Email</button>
                    </div>
                  </div>

                  <label className="form-label visually-hidden">Login target</label>
                  <div className="input-group mb-2">
                    <span className="input-group-text">
                      {method === 'phone' ? <Smartphone size={18} /> : <Mail size={18} />}
                    </span>
                    <input
                      aria-label={method === 'phone' ? 'Mobile number' : 'Email address'}
                      type="text"
                      className="form-control form-control-lg"
                      placeholder={method === 'phone' ? '+1234567890' : 'you@example.com'}
                      value={to}
                      onChange={(e) => handleTargetChange(e.target.value)}
                      onKeyPress={handleKeyPress}
                      autoComplete="username"
                      disabled={isLoading}
                    />
                  </div>

                  {(error || localError) && (
                    <div className="alert alert-danger py-2 px-3 mb-3">
                      <small>{error || localError}</small>
                    </div>
                  )}

                  <div className="d-grid mb-2">
                    <button 
                      className="btn btn-success btn-lg" 
                      onClick={send}
                      disabled={isLoading || !to.trim()}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" />
                          Sending OTP...
                        </>
                      ) : (
                        <>
                          <Shield size={18} className="me-2" />
                          Send OTP
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center">
                    <small className="text-muted">By continuing you agree to the <a href="#">Terms</a> and <a href="#">Privacy</a>.</small>
                  </div>
                </>
              ) : (
                <div>
                  <OtpForm to={to} />
                  <div className="mt-3 text-center">
                    <button className="btn btn-link" onClick={() => setMode('start')}>
                      ← Change number / email
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
