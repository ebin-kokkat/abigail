/* =========================================================
   ✨ ABIGAIL'S INVITATION — EDIT EVERYTHING HERE ✨
   This is the only file you need to change.
   Anything marked  // TODO  is a placeholder guess.
   ========================================================= */
window.INVITE = {
  childName: "Abigail",
  age: 7,

  // Party date & time with India time zone (+05:30), so the countdown is right for guests abroad too.
  partyDateTime: "2026-12-19T18:30:00+05:30",
  timeZone: "Asia/Kolkata",
  partyEndTime: "",                  // optional, e.g. "9:30 PM"

  // Venue
  venueName: "Akshayapatha Heritage Resort",
  venueAddress: "Vellangalloor, Kerala",
  mapLat: 10.307831,
  mapLng: 76.221101,
  mapsQuery: "Akshayapatha Heritage Resort, Vellangalloor", // what Google Maps searches for
  mapsLink: "",                      // optional: paste the Google Maps "Share" link here for an exact match

  giftNote: "Your presence is the only present we wish for. Come share the magic and leave with sweet memories. ✨",

  // Photos: put files in assets/photos/ and list them here (3–4 is perfect).
  // Leave the list empty to show illustrated placeholders.
  photos: [
    // { src: "assets/photos/photo1.jpg", caption: "Our little fairy" },
    // { src: "assets/photos/photo2.jpg", caption: "Always smiling" },
    // { src: "assets/photos/photo3.jpg", caption: "Exploring the woods" },
    // { src: "assets/photos/photo4.jpg", caption: "Turning 7!" },
  ],
  photoPlaceholderCaptions: ["Our little fairy", "Always smiling", "Forest explorer", "Turning 7!"],

  // Audio
  // voiceOver: Abigail's recorded message (mp3/m4a), plays first. "" = none yet.
  voiceOver: "",                     // TODO e.g. "assets/audio/abigail-voice.mp3"
  // music: background music file. "" = built-in music-box tune (no file needed).
  music: "",
  musicVolume: 0.35,                 // background volume while voice plays is lowered automatically

  // Auto-scroll speed (pixels per second). Visitors can still scroll by hand.
  autoScrollSpeed: 38,
};
