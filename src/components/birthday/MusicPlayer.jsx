import { useState } from 'react';
import { Play, Pause, RotateCcw, Minimize2, Maximize2, Music } from 'lucide-react';
import { useMusic } from '../../context/MusicContext.jsx';

export default function MusicPlayer() {
  const { isPlaying, toggle, seek, setVol, currentTime, duration, volume, config, hasError } =
    useMusic();
  const [minimized, setMinimized] = useState(false);

  if (!config.enabled) return null;

  // If audio has an error and no valid file — show polished disabled state
  if (hasError) {
    return (
      <div className="music-player music-player--disabled" aria-label="Music unavailable">
        <div className="music-player__toggle" style={{ opacity: 0.4 }}>
          <Music size={16} />
        </div>
        {!minimized && (
          <div className="music-player__info">
            <span className="music-player__title">♫ Music</span>
            <span className="music-player__time">Add your song</span>
          </div>
        )}
        <button
          onClick={() => setMinimized((m) => !m)}
          aria-label={minimized ? 'Expand' : 'Minimize'}
          className="music-player__control"
        >
          {minimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
        </button>
      </div>
    );
  }

  const fmt = (t) => {
    if (!Number.isFinite(t)) return '00:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPct = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="music-player">
      <button
        className={`music-player__toggle ${isPlaying ? 'music-player__toggle--playing' : ''}`}
        onClick={toggle}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>

      {!minimized && (
        <>
          <div className="music-player__info">
            <span className="music-player__title">
              {config.title || 'Birthday Song'}
            </span>
            <span className="music-player__time">
              {fmt(currentTime)} / {fmt(duration)}
            </span>
          </div>

          <div className="music-player__controls">
            <button
              className="music-player__progress"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                seek((e.clientX - rect.left) / rect.width);
              }}
              aria-label="Seek"
            >
              <div className="music-player__fill" style={{ width: `${progressPct}%` }} />
            </button>

            <button
              className="music-player__control"
              onClick={() => seek(0)}
              aria-label="Restart"
            >
              <RotateCcw size={14} />
            </button>

            <button
              className="music-player__volume"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setVol((e.clientX - rect.left) / rect.width);
              }}
              aria-label="Volume"
            >
              <div className="music-player__fill" style={{ width: `${volume * 100}%` }} />
            </button>
          </div>
        </>
      )}

      <button
        className="music-player__control"
        onClick={() => setMinimized((m) => !m)}
        aria-label={minimized ? 'Expand music player' : 'Minimize music player'}
      >
        {minimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
      </button>
    </div>
  );
}
