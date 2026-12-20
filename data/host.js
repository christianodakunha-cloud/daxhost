// ============================================================
//  Dax Host data — edit this file to change bots, templates,
//  hymns and prices. The page rebuilds itself from this data.
// ============================================================

// Top pill navigation (one scrolling page, pills glide to sections)
const sections = [
  { id: "dashboard", label: "Dashboard" },
  { id: "my-bots", label: "My Bots" },
  { id: "dax-ai", label: "Dax AI" },
  { id: "host-a-bot", label: "Host a Bot" },
  { id: "web-apps", label: "My Web Apps" },
  { id: "git", label: "Git Web Service" },
  { id: "tutorials", label: "Tutorials" },
  { id: "recovery", label: "Recovery" },
  { id: "notifications", label: "Notifications" },
  { id: "wallet", label: "Wallet" },
  { id: "refer", label: "Refer & Earn" },
  { id: "profile", label: "Profile" },
  { id: "bible", label: "Bible" },
  { id: "hymnals", label: "Hymnals" },
  { id: "movies-songs", label: "Movies & Songs" },
];

// Wallet / payment settings
const wallet = {
  pricePerWeek: 50, // KES 50 for a whole week
  paymentNumber: "0183 95 56 47",
};

// Dax's own bots (demo workspace — not live WhatsApp hosting yet)
const myBots = [
  {
    name: "DAX-MD",
    status: "Demo workspace",
    note: "Dax's own bot. Linking to WhatsApp is still in progress — this card manages the workspace copy only.",
  },
];

// Bot templates people can pick from.
// NOTE: BWM-XMD-GO-V2 is blocked on purpose (security warning).
const templates = [
  {
    name: "DAX-MD",
    note: "Dax's own multi-device bot template.",
    blocked: false,
  },
  {
    name: "Dax AI Bot",
    note: "Coding-helper chat bot template for WhatsApp, Telegram and web.",
    blocked: false,
  },
  {
    name: "BWM-XMD-GO-V2",
    note: "Security warning: this template is blocked on Dax Host for safety. Deploy and Pair are disabled.",
    blocked: true,
  },
];

// Dax's web apps
const webApps = [
  { name: "Dax Portfolio", status: "On GitHub / Render", note: "Express + EJS portfolio showing Dax projects." },
  { name: "Dax Website", status: "Demo", note: "Public Dax website with payments and bot hosting demo." },
  { name: "Dax Decrypt", status: "Live demo", note: "Encrypt and decrypt text in the browser." },
];

const tutorials = [
  { title: "Lesson 1 — Variables and functions", note: "Using the KES 50-per-week payment logic: total(weeks) = weeks × 50." },
  { title: "Lesson 2 — The if check", note: "If amountPaid >= 50, unlock 1 week. Else ask for KES 50." },
  { title: "Deploy on Render", note: "Push to GitHub, then Render → New → Web Service → npm install / npm start." },
];

const notifications = [
  { title: "Welcome to Dax Host", note: "Bot hosting here is a demo workspace for now — live WhatsApp hosting comes later." },
  { title: "Wallet", note: "KES 50 pays for a whole week. Payments are checked manually." },
];

// Bible — verse of the day + book list (no huge text embedded)
const verseOfDay = {
  text: "I can do all things through Christ which strengtheneth me.",
  ref: "Philippians 4:13 (KJV)",
};
const bibleBooks = ["Genesis", "Psalms", "Proverbs", "Isaiah", "Matthew", "Mark", "Luke", "John", "Acts", "Romans", "Revelation"];

// Classic public-domain hymns
const hymns = [
  "Amazing Grace",
  "How Great Thou Art",
  "Blessed Assurance",
  "Great Is Thy Faithfulness",
  "It Is Well with My Soul",
  "What a Friend We Have in Jesus",
  "Holy, Holy, Holy",
  "Be Thou My Vision",
];

// Legal free movies & songs placeholders
const moviesSongs = [
  { name: "Free Christian films", note: "Legal free sources only — nothing pirated." },
  { name: "Hymn & gospel recordings", note: "Public-domain hymns and free gospel recordings." },
  { name: "Dax Music", note: "\"Dax on the Rise\" — Dax's own song, made with Shadow." },
];

module.exports = {
  sections,
  wallet,
  myBots,
  templates,
  webApps,
  tutorials,
  notifications,
  verseOfDay,
  bibleBooks,
  hymns,
  moviesSongs,
};
