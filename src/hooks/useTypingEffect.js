import { useState, useEffect, useRef } from 'react';

/**
 * Native typing effect hook.
 * Returns the current typed substring and a start() function.
 */
export function useTypingEffect(text, speed = 45, { startOnMount = false } = {}) {
  const [display, setDisplay] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const indexRef = useRef(0);
  const intervalRef = useRef(null);

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = () => {
    stop();
    if (!text) return;
    indexRef.current = 0;
    setDisplay('');
    setIsTyping(true);
    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      setDisplay(text.slice(0, indexRef.current));
      if (indexRef.current >= text.length) {
        stop();
        setIsTyping(false);
      }
    }, speed);
  };

  useEffect(() => {
    if (startOnMount) start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, startOnMount]);

  return { display, isTyping, start };
}
