import EmailSubscription from './EmailSubscription';

// Main component export
export { default } from './EmailSubscription';
export { default as EmailSubscription } from './EmailSubscription';

// Hook exports
export { useEmailSubmission } from './useEmailSubmission';
export type { 
  EmailSubmissionHook, 
  EmailSubmissionState, 
  SubmissionStatus 
} from './useEmailSubmission';

// Utility exports
export { 
  isValidEmail, 
  validateEmailWithMessage, 
  formatUserCount 
} from './utils';

// You can also export the component with different configurations
export const SimpleEmailSubscription: React.FC = () => (
  <EmailSubscription 
    showTrustIndicators={false}
    showSocialProof={false}
  />
);

export const MinimalEmailSubscription: React.FC = () => (
  <EmailSubscription 
    title="Stay Updated"
    subtitle="Get notified about new features"
    showTrustIndicators={false}
    userCount={1200}
  />
);