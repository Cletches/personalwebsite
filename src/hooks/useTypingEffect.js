import { useState, useEffect } from 'react';

/**
 * Custom hook for creating a typing effect
 * @param {string[]} words - Array of words to cycle through
 * @param {Object} options - Configuration options
 * @returns {Object} { displayText, isTyping, isDeleting }
 */
export const useTypingEffect = (words, options = {}) => {
  const {
    typingSpeed = 100,
    deletingSpeed = 50,
    pauseDuration = 2000,
  } = options;

  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[wordIndex];

    const handleTyping = () => {
      if (isPaused) {
        // Pause before deleting
        const pauseTimeout = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, pauseDuration);
        return () => clearTimeout(pauseTimeout);
      }

      if (isDeleting) {
        // Deleting characters
        if (displayText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        } else {
          const timeout = setTimeout(() => {
            setDisplayText(currentWord.substring(0, displayText.length - 1));
          }, deletingSpeed);
          return () => clearTimeout(timeout);
        }
      } else {
        // Typing characters
        if (displayText === currentWord) {
          setIsTyping(false);
          setIsPaused(true);
        } else {
          const timeout = setTimeout(() => {
            setDisplayText(currentWord.substring(0, displayText.length + 1));
          }, typingSpeed);
          return () => clearTimeout(timeout);
        }
      }
    };

    const cleanup = handleTyping();
    return cleanup;
  }, [
    displayText,
    wordIndex,
    isDeleting,
    isPaused,
    words,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return { displayText, isTyping: !isPaused && !isDeleting, isDeleting };
};

/**
 * Hook for simple one-time typing effect
 * @param {string} text - Text to type out
 * @param {number} speed - Typing speed in ms
 * @param {boolean} startTyping - Whether to start typing
 * @returns {string} Currently displayed text
 */
export const useSimpleTyping = (text, speed = 50, startTyping = true) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    if (!startTyping) return;

    if (displayText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(text.substring(0, displayText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [displayText, text, speed, startTyping]);

  return displayText;
};

export default useTypingEffect;
