import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Shield, RotateCcw } from 'lucide-react';

export default function OtpForm({ to }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef([]);
  const { verifyOTP, sendOTP, isLoading, error } = useAuthStore();

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();
    
    // Start resend timer
    const timer = setInterval(() => {
      setResendTimer(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits are entered
    if (newOtp.every(digit => digit) && newOtp.join('').length === 6) {
      handleVerify(newOtp.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (otpString = otp.join('')) => {
    if (otpString.length !== 6) return;
    
    try {
      await verifyOTP(otpString, to);
    } catch {
      // Error is handled by the store
      setOtp(['', '', '', '', '', '']); // Clear OTP on error
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    
    try {
      await sendOTP(to);
      setResendTimer(30);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err) {
      console.error('Failed to resend OTP:', err);
    }
  };

  return (
    <div className="text-center">
      <div className="mb-4">
        <Shield size={48} className="text-primary mb-3" />
        <h5>Verify Your Identity</h5>
        <p className="text-muted">
          Enter the 6-digit OTP sent to<br />
          <strong className="text-primary">{to}</strong>
        </p>
      </div>

      {error && (
        <div className="alert alert-danger py-2 mb-3">
          <small>{error}</small>
        </div>
      )}

      <div className="d-flex justify-content-center gap-2 mb-4">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={el => inputRefs.current[index] = el}
            type="text"
            className="form-control text-center"
            style={{ width: '50px', height: '50px', fontSize: '1.2rem' }}
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            disabled={isLoading}
          />
        ))}
      </div>

      <div className="d-grid gap-2">
        <button 
          className="btn btn-primary btn-lg"
          onClick={() => handleVerify()}
          disabled={isLoading || otp.join('').length !== 6}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" />
              Verifying...
            </>
          ) : (
            'Verify OTP'
          )}
        </button>

        <button 
          className="btn btn-outline-secondary"
          onClick={handleResend}
          disabled={resendTimer > 0 || isLoading}
        >
          <RotateCcw size={16} className="me-1" />
          {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
        </button>
      </div>

      <div className="mt-3">
        <small className="text-muted">
          💡 <strong>Demo:</strong> Use OTP <code>123456</code> for testing
        </small>
      </div>
    </div>
  );
}
