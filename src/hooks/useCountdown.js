import { useState, useEffect, useMemo } from 'react';

/**
 * Get the next birthday date from an ISO date string.
 * Returns the next upcoming Aug-12 (month/day) from today.
 */
function getNextBirthday(dateStr) {
  const today = new Date();
  const [, m, d] = dateStr.split('-').map(Number);
  let next = new Date(today.getFullYear(), m - 1, d);
  // Normalize to midnight so same-day check is clean
  next.setHours(0, 0, 0, 0);

  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (next.getTime() < todayMidnight.getTime()) {
    // Birthday has already passed this year — count to next year
    next = new Date(today.getFullYear() + 1, m - 1, d);
    next.setHours(0, 0, 0, 0);
  }
  return next;
}

function isTodayBirthday(dateStr) {
  const today = new Date();
  const [, m, d] = dateStr.split('-').map(Number);
  return today.getDate() === d && today.getMonth() === m - 1;
}

function isBirthdayPastThisYear(dateStr) {
  const today = new Date();
  const [, m, d] = dateStr.split('-').map(Number);
  const bday = new Date(today.getFullYear(), m - 1, d);
  bday.setHours(0, 0, 0, 0);
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return bday.getTime() < todayMidnight.getTime();
}

/**
 * Live countdown returning { days, hours, minutes, seconds, isToday, isPast }.
 * Handles upcoming / today / next-year automatically.
 */
export function useCountdown(dateStr) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!dateStr || dateStr === 'YYYY-MM-DD') return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [dateStr]);

  return useMemo(() => {
    if (!dateStr || dateStr === 'YYYY-MM-DD') {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: false, isPast: false, ready: false };
    }

    if (isTodayBirthday(dateStr)) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, isPast: false, ready: true };
    }

    const isPast = isBirthdayPastThisYear(dateStr);
    const target = getNextBirthday(dateStr);
    const diff = target - now;
    const totalSeconds = Math.max(0, Math.floor(diff / 1000));

    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      isToday: false,
      isPast,
      ready: true,
    };
  }, [dateStr, now]);
}
