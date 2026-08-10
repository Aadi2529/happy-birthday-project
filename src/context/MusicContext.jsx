import { createContext, useContext, useMemo } from 'react';
import { useAudio } from '../hooks/useAudio.js';
import { birthdayConfig } from '../config/birthdayConfig.js';

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const audio = useAudio(birthdayConfig.music.src);

  const value = useMemo(() => ({ ...audio, config: birthdayConfig.music }), [audio]);

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return ctx;
}
