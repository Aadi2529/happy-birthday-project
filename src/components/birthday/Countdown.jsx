import { useCountdown } from '../../hooks/useCountdown.js';
import { birthdayConfig } from '../../config/birthdayConfig.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown({ dateStr }) {
  const { days, hours, minutes, seconds, isToday, isPast, ready } = useCountdown(dateStr);

  if (!ready) {
    return (
      <p className="countdown-message">Set your birthday in src/config/birthdayConfig.js</p>
    );
  }

  if (isToday) {
    return (
      <p className="countdown-message countdown-message--today">
        {birthdayConfig.countdown.todayText}
      </p>
    );
  }

  const boxes = [
    { label: 'Days', value: pad(days) },
    { label: 'Hours', value: pad(hours) },
    { label: 'Minutes', value: pad(minutes) },
    { label: 'Seconds', value: pad(seconds) },
  ];

  const label = isPast
    ? birthdayConfig.countdown.afterText || "Countdown to next year's birthday 🎂"
    : birthdayConfig.countdown.eventText || "Countdown to Gayu's Birthday ❤️";

  return (
    <>
      <div className="countdown-grid">
        {boxes.map((b) => (
          <div className="count-box" key={b.label}>
            <div className="count-num">{b.value}</div>
            <div className="count-label">{b.label}</div>
          </div>
        ))}
      </div>
      <p className="countdown-message">{label}</p>
    </>
  );
}
