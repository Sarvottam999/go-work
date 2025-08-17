// CSS classes for animations (add these to your stylesheet)
const animationStyles = `
.scroll-highlight-in {
  animation: scrollHighlightIn 0.6s ease-out forwards;
  transform-origin: center;
}

.scroll-highlight-out {
  animation: scrollHighlightOut 0.4s ease-in forwards;
}

@keyframes scrollHighlightIn {
  0% {
    transform: scale(0.95);
    opacity: 0.7;
box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);  // Change to rgba(34, 197, 94, 0.4)
  }
  50% {
    transform: scale(1.02);
    opacity: 0.9;
box-shadow: 0 0 0 10px rgba(59, 130, 246, 0.2); // Change to rgba(34, 197, 94, 0.2)
  }
  100% {
    transform: scale(1);
    opacity: 1;
box-shadow: 0 0 0 20px rgba(59, 130, 246, 0); // Change to rgba(34, 197, 94, 0)
  }
}

@keyframes scrollHighlightOut {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.scroll-glow {
  transition: all 0.3s ease;
box-shadow: 0 0 15px rgba(59, 130, 246, 0.3); // Change to rgba(34, 197, 94, 0.3)
  border-radius: 4px;
}
`;

// Function to inject styles if they don't exist
const injectAnimationStyles = () => {
  const existingStyle = document.getElementById('scroll-focus-animations');
  if (!existingStyle) {
    const style = document.createElement('style');
    style.id = 'scroll-focus-animations';
    style.textContent = animationStyles;
    document.head.appendChild(style);
  }
};

// Enhanced scroll to and focus function with smooth animations
export const scrollToAndFocus = (elementId: string, options?: {
  highlightDuration?: number;
  scrollDelay?: number;
  focusDelay?: number;
  glowEffect?: boolean;
}) => {
  const {
    highlightDuration = 2000,
    scrollDelay = 100,
    focusDelay = 600,
    glowEffect = true
  } = options || {};

  const element = document.getElementById(elementId);
  
  if (!element) {
    console.warn(`Element with id "${elementId}" not found`);
    return;
  }

  // Inject animation styles
  injectAnimationStyles();

  // Store original styles to restore later
  const originalTransition = element.style.transition;
  const originalBoxShadow = element.style.boxShadow;
  const originalBorderRadius = element.style.borderRadius;

  // Add initial glow effect if enabled
  if (glowEffect) {
    element.classList.add('scroll-glow');
  }

  // Smooth scroll to element
  setTimeout(() => {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest'
    });
  }, scrollDelay);

  // Add highlight animation after scroll
  setTimeout(() => {
    element.classList.add('scroll-highlight-in');
    
    // Focus on element for accessibility
    if (element.tabIndex === -1) {
      element.tabIndex = 0; // Make focusable if not already
    }
    element.focus({ preventScroll: true });

    // Optional: Add subtle pulse effect for focus
    const pulseKeyframes = [
      { transform: 'scale(1)' },
      { transform: 'scale(1.01)' },
      { transform: 'scale(1)' }
    ];
    
    element.animate(pulseKeyframes, {
      duration: 200,
      easing: 'ease-in-out'
    });

  }, focusDelay);

  // Clean up animations and restore original styles
  setTimeout(() => {
    element.classList.remove('scroll-highlight-in');
    element.classList.add('scroll-highlight-out');
    
    if (glowEffect) {
      element.classList.remove('scroll-glow');
    }

    // Restore original styles after animation
    setTimeout(() => {
      element.classList.remove('scroll-highlight-out');
      element.style.transition = originalTransition;
      element.style.boxShadow = originalBoxShadow;
      element.style.borderRadius = originalBorderRadius;
    }, 400);

  }, highlightDuration);
};

// Alternative version with more customizable animations
export const scrollToAndFocusCustom = (
  elementId: string,
  customAnimations?: {
    inAnimation?: Keyframe[];
    outAnimation?: Keyframe[];
    duration?: number;
    easing?: string;
  }
) => {
  const element = document.getElementById(elementId);
  
  if (!element) {
    console.warn(`Element with id "${elementId}" not found`);
    return;
  }

  const {
    inAnimation = [
      { transform: 'scale(0.95)', opacity: 0.7, offset: 0 },
      { transform: 'scale(1.02)', opacity: 0.9, offset: 0.5 },
      { transform: 'scale(1)', opacity: 1, offset: 1 }
    ],
    outAnimation = [
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 1, transform: 'scale(1)' }
    ],
    duration = 600,
    easing = 'ease-out'
  } = customAnimations || {};

  // Scroll to element
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
    inline: 'nearest'
  });

  // Play in animation
  setTimeout(() => {
    const inAnimationEffect = element.animate(inAnimation, {
      duration,
      easing,
      fill: 'forwards'
    });

    // Focus after in animation starts
    setTimeout(() => {
      if (element.tabIndex === -1) {
        element.tabIndex = 0;
      }
      element.focus({ preventScroll: true });
    }, duration / 3);

    // Play out animation after delay
    setTimeout(() => {
      element.animate(outAnimation, {
        duration: duration * 0.6,
        easing: 'ease-in',
        fill: 'forwards'
      });
    }, 2000);

  }, 500);
};

// Usage examples:
/*
// Basic usage
scrollToAndFocus('my-element');

// With options
scrollToAndFocus('my-element', {
  highlightDuration: 3000,
  scrollDelay: 200,
  focusDelay: 800,
  glowEffect: false
});

// Custom animations
scrollToAndFocusCustom('my-element', {
  inAnimation: [
    { transform: 'translateY(-20px)', opacity: 0 },
    { transform: 'translateY(0)', opacity: 1 }
  ],
  outAnimation: [
    { transform: 'translateY(0)', opacity: 1 },
    { transform: 'translateY(-5px)', opacity: 0.8 },
    { transform: 'translateY(0)', opacity: 1 }
  ],
  duration: 800,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
});
*/