import { useState } from 'react';

export type SubmissionStatus = 'idle' | 'success' | 'error';

export interface EmailSubmissionState {
  isLoading: boolean;
  status: SubmissionStatus;
  message: string;
}

export interface EmailSubmissionHook extends EmailSubmissionState {
  submitEmail: (email: string) => Promise<void>;
  resetStatus: () => void;
}

export const useEmailSubmission = (): EmailSubmissionHook => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [message, setMessage] = useState<string>('');

  const submitEmail = async (email: string): Promise<void> => {
    setIsLoading(true);
    setStatus('idle');
    setMessage('');

    try {
      const formData = new URLSearchParams();
      formData.append('entry.1788481362', email);
      formData.append('fvv', '1');
      formData.append('partialResponse', '[null,null,"182904334439944579"]');
      formData.append('pageHistory', '0');
      formData.append('fbzx', '182904334439944579');
      formData.append('submissionTimestamp', Date.now().toString());

      const response = await fetch(
        'https://docs.google.com/forms/d/e/1FAIpQLSc97BBmgg-02pQyGvpbKyn_LeMGMD93GGszVQfg6aF0YKNAUQ/formResponse',
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData,
        }
      );

      setStatus('success');
      //  waiting list messaeg 
      setMessage(' Thank you for joining the waitlist! We will notify you once we launch.');
    } catch (error) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      console.error('Submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetStatus = (): void => {
    setStatus('idle');
    setMessage('');
  };

  return {
    submitEmail,
    isLoading,
    status,
    message,
    resetStatus,
  };
};