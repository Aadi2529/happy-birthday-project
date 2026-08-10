/**
 * ============================================================
 * BIRTHDAY CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ------------------------------------------------------------
 * Personalize the ENTIRE website from this one file.
 * You do NOT need to touch any component logic.
 *
 * To personalise, edit the values below and save.
 * ============================================================ */

export const birthdayConfig = {
  person: {
    name: 'Gayu',             // Birthday person's name
    nickname: 'Gayu',         // Used in headings
    birthday: '2006-08-12',   // ISO format — used for countdown
  },

  sender: {
    name: 'Aadi',             // Person who made this website
  },

  hero: {
    title: 'Happy Birthday',
    subtitle: 'A special day for a very special person',
    word1: 'Happy',
    word2: 'Birthday',
    dateLabel: 'Celebrating your special day',
  },

  landing: {
    tagline: 'A Little Surprise Awaits...',
    cta: 'Enter The Experience ❤️',
  },

  intro: {
    heartLabel: 'Something special is waiting...',
    openLabel: 'Open ❤️',
    messages: [
      { sticker: '/assets/pusn.gif', text: 'Hey you 🤭❤️' },
      { sticker: '/assets/mikir.gif', text: 'I just want to say 😆' },
      { sticker: '/assets/cilukba.gif', text: "It's your birthday today 😜" },
      { sticker: '/assets/g5.gif', text: 'Happy Birthday! 🥳' },
      { sticker: '/assets/mndkat.gif', text: 'Long life and good health always 🥰' },
    ],
  },

  countdown: {
    eventText: "Countdown to Gayu's Birthday ❤️",
    afterText: "Countdown to next year's birthday 🎂",
    todayText: '🎉 Happy Birthday Gayu! 🎉',
  },

  music: {
    enabled: true,
    src: '/assets/music/birthday-song.mp3',
    title: 'Birthday Song',
  },

  memories: [
    {
      id: 1,
      title: 'First Memory',
      date: 'DATE',
      description: 'A beautiful memory description goes here.',
      image: '/assets/g5.gif',
    },
    {
      id: 2,
      title: 'Special Moment',
      date: 'DATE',
      description: 'Another warm memory description goes here.',
      image: '/assets/pandapanah.gif',
    },
    {
      id: 3,
      title: 'Favorite Memory',
      date: 'DATE',
      description: 'A favorite memory worth remembering forever.',
      image: '/assets/weee.gif',
    },
    {
      id: 4,
      title: 'Important Day',
      date: 'DATE',
      description: 'An important day that means so much.',
      image: '/assets/ngumpet.gif',
    },
    {
      id: 5,
      title: 'Beautiful Day',
      date: 'DATE',
      description: 'A day full of sunshine and smiles.',
      image: '/assets/cilukba.gif',
    },
    {
      id: 6,
      title: 'Forever',
      date: 'DATE',
      description: 'A memory I will treasure forever.',
      image: '/assets/pandaputih.gif',
    },
  ],

  timeline: [
    {
      id: 1,
      date: 'DATE',
      title: 'First Memory',
      description: 'Where it all began.',
      image: '/assets/g5.gif',
    },
    {
      id: 2,
      date: 'DATE',
      title: 'Special Moment',
      description: 'A moment we will never forget.',
      image: '/assets/pandapanah.gif',
    },
    {
      id: 3,
      date: 'DATE',
      title: 'Favorite Memory',
      description: 'The memory I hold closest to my heart.',
      image: '/assets/pandaputih.gif',
    },
    {
      id: 4,
      date: 'DATE',
      title: 'Important Day',
      description: 'A day that changed everything.',
      image: '/assets/weee.gif',
    },
    {
      id: 5,
      date: 'TODAY',
      title: 'Today',
      description: 'Celebrating you, today and always.',
      image: '/assets/g5.gif',
    },
  ],

  messages: [
    {
      id: 1,
      title: 'A Special Wish',
      text: 'You are a very special person. I silently thank the universe for bringing you into my life. I wish you endless joy, peace, and health. Happy birthday! 💖✨',
    },
    {
      id: 2,
      title: 'One More Thing',
      text: 'Your smile is my favorite thing in the world. May every moment of this year be as wonderful as you are. Love you so much! 🌹',
    },
    {
      id: 3,
      title: 'Forever & Always',
      text: 'No matter what happens, I will always be here for you. Wishing you a year full of beautiful memories and dreams come true. 💫',
    },
  ],

  letter: {
    title: 'For My Special One',
    text: 'My Love, you are a very special person. I silently thank the universe for bringing you into my life. I wish you endless joy, peace, and health. Let\'s celebrate many more together! Happy birthday! 💖✨',
  },

  surprise: {
    buttonText: 'Open Your Surprise',
    messageTitle: 'My Love 💕',
    messageText: 'I coded this page only for you. Love you so much!',
  },

  cake: {
    title: 'Make a Wish! 🎂',
    instruction: 'Tap the flame to blow it out!',
    wishText: 'May all your wishes come true! ✨',
  },

  scratch: {
    title: 'Your Surprise 🎁',
    instruction: 'Scratch the gold foil to reveal!',
    revealed: 'You found a secret message ❤️',
  },

  finalMessage: {
    heading: 'Happy Birthday Gayu ❤️',
    message:
      'The most important thing is that on your birthday, I hope you become a better person and keep up the spirit to pursue all your wishes.',
    closing: 'Wish You All The Best ✨',
  },

  // Footer template — {name} = birthday person, {sender} = sender
  footer: 'Made with ❤️ by {sender} for {name}',
};
