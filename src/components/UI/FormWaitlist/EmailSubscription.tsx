import React, { useState } from 'react';
import { Mail, Send, Check, X, Loader, Sparkles } from 'lucide-react';
import { useEmailSubmission } from './useEmailSubmission';
import { validateEmailWithMessage, formatUserCount } from './utils';
import './styles.css';

interface EmailSubscriptionProps {
  title?: string;
  subtitle?: string;
  userCount?: number;
  showTrustIndicators?: boolean;
  showSocialProof?: boolean;
}

const EmailSubscription: React.FC<EmailSubscriptionProps> = ({
  title = "Get early access & exclusive updates",
  subtitle = "Be the first to know about new features and special offers",
  userCount = 500,
  showTrustIndicators = true,
  showSocialProof = true,
}) => {
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const { submitEmail, isLoading, status, message, resetStatus } = useEmailSubmission();

  const validateEmail = (value: string): boolean => {
    const errorMessage = validateEmailWithMessage(value);
    setEmailError(errorMessage);
    return !errorMessage;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    setEmail(value);
    
    if (emailError) {
      validateEmail(value);
    }
    
    if (status !== 'idle') {
      resetStatus();
    }
  };

  const handleSubmit = async (): Promise<void> => {
    if (!validateEmail(email)) {
      return;
    }

    await submitEmail(email);
    
    if (status === 'success') {
      setEmail('');
      setEmailError('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFocus = (): void => {
    setIsFocused(true);
  };

  const handleBlur = (): void => {
    setIsFocused(false);
  };

  return (
    <div className="premium-container">
      {/* Background Effects */}
      <div className="background-effects">
        <div className="glow-1"></div>
        <div className="glow-2"></div>
        <div className="glow-3"></div>
        <div className="matrix-rain"></div>
      </div>

      {/* Main Content */}
      <div style={{ textAlign: 'center',  }}>
      
        {/* <h1 className="main-heading">
          {title}
        </h1> */}
        
        {/* <p className="subtitle">
          {subtitle}
        </p> */}
      </div>

      {/* Social Proof */}
    
      {/* Email Input Section */}
      <div className="input-wrapper">
        <div className={`input-container ${isFocused ? 'focused' : ''} ${emailError ? 'error' : ''}`}>
          <div className="input-icon">
            <Mail size={22} />
          </div>

          <input
            type="email"
            value={email}
            id="email-input" // or whatever ID you prefer

            onChange={handleEmailChange}
            onKeyPress={handleKeyPress}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Enter your email address"
            className="email-input"
            disabled={isLoading}
            autoComplete="email"
            aria-label="Email address"
            aria-describedby={emailError ? "email-error" : undefined}
          />

          <button
            onClick={handleSubmit}
            disabled={isLoading || !email.trim() || !!emailError}
            className="submit-button"
            aria-label={isLoading ? "Subscribing..." : "Subscribe to newsletter"}
          >
            {isLoading ? (
              <>
                <Loader size={20} className="loading-spinner" />
                <span className="mobile-hidden">Subscribing...</span>
              </>
            ) : (
              <>
                <Send size={20} />
                <span className="mobile-hidden"> Join Waitlist

                </span>
              </>
            )}
          </button>
        </div>

        {/* Status Messages */}
        <div className="status-message">
          {emailError && (
            <div className="status-error" id="email-error" role="alert">
              <X size={16} />
              {emailError}
            </div>
          )}
          
          {message && (
            <div 
              className={status === 'success' ? 'status-success' : 'status-error'}
              role="alert"
            >
              {status === 'success' ? <Check size={16} /> : <X size={16} />}
              {message}
            </div>
          )}
        </div>
      </div>

      {showSocialProof && (
        <div className="social-proof-container">
          <div className="social-proof-card">
            <div className="avatar-stack">
              <div className="avatar avatar-1">A</div>
              <div className="avatar avatar-2">S</div>
              <div className="avatar avatar-3">J</div>
            </div>
            <span className="social-proof-text">
              Join {formatUserCount(userCount)}+ early users
            </span>
          </div>
        </div>
      )}


      {/* Trust Indicators */}
       
    </div>
  );
};

export default EmailSubscription;