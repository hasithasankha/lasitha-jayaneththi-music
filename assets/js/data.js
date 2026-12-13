// ==========================================================================
//  Site content — edit this file to update songs, collaborators, stats, links.
// ==========================================================================

export const LINKS = {
  youtube: "https://www.youtube.com/@Lasitha_Jayaneththi_Arachchige",
  spotify: "https://open.spotify.com/artist/4fLFMxE5SjvOzSPjr6D8B9",
  spotifyEmbed:
    "https://open.spotify.com/embed/artist/4fLFMxE5SjvOzSPjr6D8B9?utm_source=generator&theme=0",
  email: "hello@lasithajayaneththi.com", // TODO: replace with the real email
  phone: "", // optional, e.g. "+94 77 000 0000"
  facebook: "https://www.facebook.com/lasitha.jayaneththiarachchige/",
  instagram: "https://www.instagram.com/lasitha_jayaneththi_arachchige/",
  appleMusic: "https://music.apple.com/ca/artist/lasitha-jayaneththi-arachchige/1407691489",
  imdb: "https://www.imdb.com/name/nm16130947/",
  muso: "https://muso.ai/profile/938e3860-e754-4af9-a43c-d66ab4a6ac51",
};

// Lasitha's signature theme — highlighted across the site
export const THEME = {
  si: "Lyrics කියන්නේ වචන නෙමෙයි හැගීම් වලට",
  en: "Lyrics are not meant for words — they are meant for feelings.",
};

export const AWARD = {
  year: "2026",
  title: "Best Lyricist of the Year",
  si: "වසරේ හොඳම ගීත රචකයා",
  event: "Iconic Awards",
};

const yt = (q) =>
  "https://www.youtube.com/results?search_query=" +
  encodeURIComponent(q + " Lasitha Jayaneththi Arachchige");

// tag must match one of FILTERS (except "All")
export const SONGS = [
  { title: "Trip Eka Pandarin", si: "ට්‍රිප් එක පාන්දරින්", artist: "Single", tag: "Pop" },
  { title: "Aaley Mal", si: "ආලේ මල්", artist: "Kanchana Anuradhi", tag: "Ballad" },
  { title: "Ahenawanm Mage Sudu Manika", si: "", artist: "Single", tag: "Ballad" },
  { title: "Kiri Kiri Bola", si: "", artist: "Single", tag: "Pop" },
  { title: "Ko Mage Napura", si: "", artist: "Single", tag: "Ballad" },
  { title: "Ragana", si: "රඟනා", artist: "Kanchana Anuradhi", tag: "Ballad" },
  { title: "Aadarei Vasthu", si: "ආදරෙයි වස්තු", artist: "Dimanka Wellalage", tag: "Ballad" },
  { title: "Mal Onchilla", si: "මල් ඔන්චිල්ලා", artist: "Hana Safa", tag: "Pop" },
  { title: "Sambuddha Raja", si: "සම්බුද්ධ රාජා", artist: "Viraj Perera", tag: "Devotional" },
  { title: "Buru Buru", si: "බුරු බුරු", artist: "Single", tag: "Pop" },
  { title: "Laga Lagatama", si: "ළඟ ළඟටම", artist: "Single", tag: "Ballad" },
  { title: "Me Uyane", si: "මේ උයනේ", artist: "Single", tag: "Ballad" },
  { title: "Awurudu Kumariyo", si: "අවුරුදු කුමාරියෝ", artist: "Single", tag: "Festive" },
  { title: "Mata Lassana Iskole Areddi", si: "මට ලස්සන ඉස්කෝලේ ඇරෙද්දී", artist: "Single", tag: "Festive" },
  { title: "Kambili", si: "කඹිලි · 2024", artist: "Music department", label: "Credit", tag: "Film", url: "https://www.imdb.com/name/nm16130947/" },
].map((s, i) => ({ ...s, id: i, url: s.url || yt(s.title) }));

export const FILTERS = ["All", "Ballad", "Pop", "Devotional", "Festive", "Film"];

export const MARQUEE = [
  "Trip Eka Pandarin",
  "Aaley Mal",
  "Kiri Kiri Bola",
  "Ko Mage Napura",
  "Ragana",
  "Mal Onchilla",
  "Aadarei Vasthu",
  "Sambuddha Raja",
  "Laga Lagatama",
  "Me Uyane",
  "Awurudu Kumariyo",
];

// TODO: adjust numbers to the real figures
export const STATS = [
  { value: 50, suffix: "+", label: "Songs written" },
  { value: 15, suffix: "+", label: "Voices collaborated" },
  { value: 10, suffix: "+", label: "Years with words" },
  { value: 1, suffix: "M+", label: "Listens & views" },
];

export const COLLABORATORS = [
  { name: "Dilshan L Silva", role: "Composer · Producer", work: "Frequent musical partner", initials: "DS" },
  { name: "Kanchana Anuradhi", role: "Vocalist", work: "Aaley Mal · Ragana", initials: "KA" },
  { name: "Dimanka Wellalage", role: "Vocalist", work: "Aadarei Vasthu", initials: "DW" },
  { name: "Hana Safa", role: "Vocalist", work: "Mal Onchilla", initials: "HS" },
  { name: "Dinuli Damsandi", role: "Vocalist", work: "Collaborations", initials: "DD" },
  { name: "Viraj Perera", role: "Vocalist", work: "Sambuddha Raja", initials: "VP" },
].map((c) => ({ ...c, url: yt(c.name) }));

export const PROCESS = [
  {
    title: "Listening",
    si: "සවන් දීම",
    text: "Every song begins with listening — to the melody, to the singer, and to the feeling a story wants to carry.",
  },
  {
    title: "Imagery",
    si: "රූප රචනය",
    text: "Finding the images that make a line unforgettable — a flower, a monsoon, a single glance across a crowded room.",
  },
  {
    title: "Crafting",
    si: "පද නිර්මාණය",
    text: "Shaping metre, rhyme and the natural music of Sinhala so each syllable sits perfectly on the melody.",
  },
  {
    title: "The Song",
    si: "ගීතය",
    text: "Working hand in hand with composers and vocalists until the words breathe — and become a song people keep.",
  },
];

// Services / commissions offered by Lasitha
export const SERVICES = [
  {
    title: "Original Song Lyrics",
    si: "ගීත පද රචනා",
    text: "Heartfelt ballads, modern pop, and signature singles crafted to fit your melody and vocal style.",
    tags: ["Singles", "Albums & EPs", "Duets"],
    projectType: "Song lyrics",
  },
  {
    title: "Film & Teledrama",
    si: "චිත්‍රපට හා ටෙලිනාට්‍ය",
    text: "Story-driven theme songs and lyrical moments written to carry the emotion of cinema and television.",
    tags: ["Theme Songs", "Soundtracks", "Cinema"],
    projectType: "Film / Teledrama",
  },
  {
    title: "Brand & Ad Jingles",
    si: "වෙළඳ දැන්වීම් ගීත",
    text: "Crisp, unforgettable commercial jingles and brand anthems designed to stay with every audience.",
    tags: ["TV & Radio", "Campaigns", "Anthems"],
    projectType: "Ad jingle",
  },
  {
    title: "Devotional & Festive",
    si: "භක්ති හා උත්සව ගීත",
    text: "Soulful devotional tracks, Awurudu specials, and cultural songs rooted in timeless Sinhala imagery.",
    tags: ["Devotional", "Awurudu", "Cultural"],
    projectType: "Devotional",
  },
];
