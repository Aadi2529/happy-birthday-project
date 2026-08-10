/* ============================================================
   BIRTHDAY CONFIGURATION
   ------------------------------------------------------------
   Personalize the entire website here. You do NOT need to touch
   any component logic to change names, dates, messages, memories,
   music, or colors. Edit the values below and reload the page.
   ============================================================ */

window.birthdayConfig = {
  /* ----- The Birthday Person ----- */
  name: "NAME",                 // e.g. "Aradhya"
  nickname: "NICKNAME",         // e.g. "My Love"
  birthday: "YYYY-MM-DD",       // e.g. "1995-04-25"

  /* ----- Hero / Greeting Text ----- */
  hero: {
    title: "Happy Birthday",
    subtitle: "A special message made only for you",
    dateLabel: "Celebrating your special day",
    primary: {
      word1: "Happy",           // first word of the animated title
      word2: "Birthday"         // second word of the animated title
    }
  },

  /* ----- Music Player ----- */
  music: {
    enabled: true,
    src: "assets/music/birthday-song.mp3", // <- put your audio file here
    title: "Birthday Melody"
  },

  /* ----- Countdown ----- */
  countdown: {
    eventText: "Days until your birthday",
    todayText: "🎉 TODAY IS YOUR SPECIAL DAY 🎉"
  },

  /* ----- Personal Greeting (shown after the heart intro) ----- */
  intro: {
    sticker: "assets/pandaputih.gif",      // intro sticker image
    heartLabel: "Touch the Heart",
    messages: [
      { sticker: "assets/pusn.gif", text: "Hey you 🤭❤️" },
      { sticker: "assets/mikir.gif", text: "I just want to say 😆" },
      { sticker: "assets/cilukba.gif", text: "It's your birthday today 😜" },
      { sticker: "assets/g5.gif", text: "Happy Birthday! 🥳" },
      { sticker: "assets/mndkat.gif", text: "Long life and good health always 🥰" }
    ]
  },

  /* ----- Memories Gallery ----- */
  memories: [
    {
      date: "DATE",
      title: "First Memory",
      description: "A beautiful memory description goes here.",
      image: "images/r5.png"
    },
    {
      date: "DATE",
      title: "Special Moment",
      description: "Another warm memory description goes here.",
      image: "images/r.png"
    },
    {
      date: "DATE",
      title: "Favorite Memory",
      description: "A favorite memory worth remembering forever.",
      image: "images/mewmew.gif"
    },
    {
      date: "DATE",
      title: "Important Day",
      description: "An important day that means so much.",
      image: "assets/wp2.jpeg"
    }
  ],

  /* ----- Memory Timeline ----- */
  timeline: [
    {
      date: "DATE",
      title: "First Memory",
      description: "Where it all began.",
      image: "images/1.png"
    },
    {
      date: "DATE",
      title: "Special Moment",
      description: "A moment we will never forget.",
      image: "images/heart_letter.png"
    },
    {
      date: "DATE",
      title: "Favorite Memory",
      description: "The memory I hold closest to my heart.",
      image: "images/love.png"
    },
    {
      date: "DATE",
      title: "Important Day",
      description: "A day that changed everything.",
      image: "images/hat.png"
    },
    {
      date: "TODAY",
      title: "Today",
      description: "Celebrating you, today and always.",
      image: "images/balloon1.png"
    }
  ],

  /* ----- Special Messages ----- */
  messages: [
    {
      title: "A Special Wish",
      text: "You are a very special person. I silently thank the universe for bringing you into my life. I wish you endless joy, peace, and health. Happy birthday! 💖✨"
    },
    {
      title: "For My Special One",
      text: "Your smile is my favorite thing in the world. May every moment of this year be as wonderful as you are. Love you so much!"
    }
  ],

  /* ----- Letter Modal ----- */
  letter: {
    title: "For My Special One",
    text: "My Love, you are a very special person. I silently thank the universe for bringing you into my life. I wish you endless joy, peace, and health. Let's celebrate many more together! Happy birthday! 💖✨"
  },

  /* ----- Surprise / Gift ----- */
  surprise: {
    buttonText: "🎁 Open Your Surprise",
    messageTitle: "My Love 💕",
    messageText: "I coded this page only for you. Love you so much!"
  },

  /* ----- Cake ----- */
  cake: {
    title: "Make a Wish! 🎂",
    instruction: "Tap the flame to blow it out!",
    wishText: "May all your wishes come true! ✨"
  },

  /* ----- Scratch Card ----- */
  scratch: {
    title: "Your Surprise 🎁",
    instruction: "Scratch the gold foil to reveal!",
    revealed: "Yay! You found it! 🎉"
  },

  /* ----- Final Message ----- */
  final: {
    heading: "Happy Level Up Day! 🥳",
    message: "The most important thing is that on your birthday, I hope you become a better person and keep up the spirit to pursue all your wishes. 🥳",
    closing: "Wish You All The Best ✨"
  },

  footer: "Made with ❤️ for {name}"
};
