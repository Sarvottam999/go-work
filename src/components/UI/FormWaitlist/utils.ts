/**
 * Validates if the provided email address has a valid format
 * @param email - The email address to validate
 * @returns boolean indicating if the email is valid
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };
  
  /**
   * Validates email and returns appropriate error message
   * @param email - The email address to validate
   * @returns Error message string or empty string if valid
   */
  export const validateEmailWithMessage = (email: string): string => {
    const trimmedEmail = email.trim();
    
    if (!trimmedEmail) {
      return 'Email is required';
    }
    
    if (!isValidEmail(trimmedEmail)) {
      return 'Please enter a valid email address';
    }
    
    return '';
  };
  
  /**
   * Formats the user count for display
   * @param count - Number of users
   * @returns Formatted string (e.g., "1.2k" for 1200)
   */
  export const formatUserCount = (count: number): string => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };