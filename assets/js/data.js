// ==========================================================================
//  Site content — edit this file to update songs, awards, collaborators, links.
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
  si: "Lyrics කියන්නේ වචන නෙමෙයි හැගීම්වලට",
  en: "Lyrics are not meant for words — they are meant for feelings.",
};

// Primary award highlight in Hero badge
export const AWARD = {
  year: "2026",
  title: "Best Lyricist & Songwriter of the Year",
  si: "වසරේ හොඳම ගීත රචකයා",
  event: "Iconic & Asia Popular Grand Awards",
};

// Full Awards & Honours showcase with real ceremony, trophy & certificate photos
export const AWARDS = [
  {
    id: "iconic-2026",
    year: "2026",
    event: "Iconic Awards Sri Lanka",
    title: "The Best Lyricist of the Year",
    si: "වසරේ හොඳම ගීත රචකයා",
    date: "17 October 2026",
    venue: "Water's Edge, Battaramulla, Sri Lanka",
    summary:
      "Honoured with the Certificate of Appreciation and Trophy for outstanding contribution to contemporary Sinhala songwriting.",
    photos: [
      {
        src: "images/awards/iconic-stage.jpg",
        caption: "Receiving The Best Lyricist of the Year — Iconic Awards 2026",
        label: "Ceremony",
      },
      {
        src: "images/awards/iconic-trophy.jpg",
        caption: "Iconic Awards Sri Lanka 2026 Trophy — Water's Edge",
        label: "Trophy",
      },
      {
        src: "images/awards/iconic-certificate.jpg",
        caption: "Certificate of Appreciation — The Best Lyricist of the Year (17/10/2026)",
        label: "Certificate",
      },
    ],
  },
  {
    id: "asia-popular-2026",
    year: "2026",
    event: "Asia Popular Grand Awards",
    title: "Best Songwriter of the Year",
    si: "වසරේ හොඳම ගීත රචකයා",
    date: "2026",
    venue: "Asia Star Grand Awards Stage, Sri Lanka",
    summary:
      "Awarded Best Songwriter of the Year at the Asia Popular Grand Awards 2026 in recognition of chart-topping Sinhala lyrics.",
    photos: [
      {
        src: "images/awards/asia-stage.jpg",
        caption: "Presenting the Best Songwriter of the Year award on stage",
        label: "Stage",
      },
      {
        src: "images/awards/asia-trophy.jpg",
        caption: "Asia Popular Grand Awards 2026 — Best Songwriter of the Year Trophy",
        label: "Trophy",
      },
      {
        src: "images/awards/asia-moment.jpg",
        caption: "Award presentation moment — Asia Popular Grand Awards 2026",
        label: "Moment",
      },
    ],
  },
];

const yt = (title, artist) =>
  "https://www.youtube.com/results?search_query=" +
  encodeURIComponent(`${title} ${artist} Lasitha Jayaneththi Arachchige`);

// Exact ordered song list from "Song List new.xlsx"
const RAW_SONGS = [
  ["Ale Mal", "Kanchana Anuradhi"],
  ["Opada", "Kanchana Anuradhi"],
  ["Rangana", "Kanchana Anuradhi"],
  ["Ale Manalai", "Kanchana Anuradhi"],
  ["A Nethu Rahase Maa Soya", "Kanchana Anuradhi / Supun Perera", "Duet"],
  ["Me Premi", "Kanchana Anuradhi / Bachi Susan", "Duet"],
  ["Mal Onchilla", "Hana Shafa"],
  ["Sanda wage Pena", "Hana Shafa"],
  ["Me Uyane", "Hana Shafa"],
  ["Raagi Raagi", "Umariya"],
  ["Haduda One", "Umariya"],
  ["Nuba Innaa Thena", "Yohani"],
  ["Habibi", "BnS"],
  ["Ummah (Yaawi Paawila)", "Chanuka Mora"],
  ["Thathagathayanane", "Viraj Perera", "Devotional"],
  ["Siddhartha Gautham", "Viraj Perera", "Devotional"],
  ["Sambuddha Raja", "Viraj Perera", "Devotional"],
  ["Sariyuth Mugalan", "Viraj Perera", "Devotional"],
  ["Saaritha", "Viraj Perera", "Devotional"],
  ["Langin Innam", "Senanayaka Weraliyadda"],
  ["Oya Nisa", "Chandrasena Hettiarachchi"],
  ["Trip Eka Pandarin", "Dinuli Damsandi"],
  ["Buru Buru", "Dinuli Damsandi"],
  ["Awurudu Kumariyo", "Dinuli Damsandi", "Festive"],
  ["Devi Yasodara", "Dinuli Damsandi", "Devotional"],
  ["Angara Natum", "Dinuli Damsandi"],
  ["Adarei Wasthu", "Dimanka Wellalage"],
  ["Asai Pawasanna", "Dimanka Wellalage"],
  ["Sudu Nangi", "Dimanka Wellalage"],
  ["Naa Yanne", "Dimanka Wellalage"],
  ["Adaraya Agamaki", "Sandun Perera"],
  ["Amuthuma Malak", "Sandun Perera"],
  ["Laga Lagatama Awith Oya", "Thiwanka Dilshan"],
  ["Nena", "Thiwanka Dilshan"],
  ["Yaagaya", "Thiwanka Dilshan"],
  ["Yanna Yanawada", "Nilan Hettiarachchi"],
  ["Thaleta Kiwwa Oya", "Nilan Hettiarachchi"],
  ["Aala Kathaa", "Nilan Hettiarachchi"],
  ["Mata Sanasenna", "Sashrika Semini"],
  ["Roo Dhari", "Dilki Uresha"],
  ["Handapaane", "Dilki Uresha"],
  ["Dawasa Gaane", "Ishan Lanthra / Raini Charuka", "Duet"],
  ["Awa Awa", "Pranirsha Thiyagaraja"],
  ["Raata Raata", "Ashanya Premadasa"],
  ["Lanvi Awa", "Ashanya Premadasa"],
  ["Chandana Balanna", "Falan Andrea"],
  ["Eya mechchara Heda Ai", "Hansa Rathnayaka"],
  ["Mata Lassana Iskole Areddi", "Hansa Rathnayaka"],
  ["Meka Maara Heda", "Hansa Rathnayaka"],
  ["Malsara Doni", "Behansi Jay"],
  ["Rosa Kele Hora", "Behansi Jay"],
  ["Sanda Damanaya", "Behansi Jay"],
  ["Ha Ha Hedai", "Tashni Perera"],
  ["Mayawen", "Tashni Perera / Gayan Gunawardena", "Duet"],
  ["Yaalu Kaale Adare", "Nadee"],
  ["Dena wadan", "Nadee"],
  ["Heeneka Mayam", "Kavindya Adhikari"],
  ["Wise Nisa", "Kavindya Adhikari / Sahan Chamikara", "Duet"],
  ["Hangagena Sitiya Maa", "Kavindya Adhikari / Amila Perera", "Duet"],
  ["Hadawath Prarthana", "Janith Iddamalgoda"],
  ["Kandan Yanna wahaa", "Shashika Madushani"],
  ["Ko Mage Napura", "Viduni Rathnayaka"],
  ["Sarada Machan", "Shehara Sandaruwan"],
  ["Veeduru Dese", "Supun Perera"],
  ["Yan", "Gayan Gunawardena"],
  ["Adare Sanwedana", "Jude Rogans"],
  ["Sudu Manika", "Nalinda Ranasinghe"],
  ["Punchi Kelle", "Nalinda Ranasinghe"],
  ["Laawata", "Shammi Fernando"],
  ["Anangayage Dunna", "Udara Kaushalya"],
  ["Nopathu Awasanaye", "Udesh Manoj"],
  ["Keti Kalaye Pemwathek", "Damith Asanka"],
  ["Mulaawa", "Damith Asanka"],
  ["Ahasin Ehaa", "Sayumi Tharumila"],
  ["Sthuthie", "Samith Sirimanna"],
  ["Ayubowan", "Samith Sirimanna", "Festive"],
  ["Neela Desath", "Eshal Perera / Dulan ARX", "Duet"],
  ["Gaala Kada", "Eshal Perera / Dulan ARX", "Duet"],
  ["Kandak Tharam Wedana", "Randhir"],
  ["Hitha Mage", "Wijaya Bandara Welithuduwa"],
  ["Mata Pena Heena", "Ajith Muthukumarana"],
  ["Eka Heenayayi", "Somasairi Medagedara"],
  ["Hemin Malak", "Somasairi Medagedara"],
  ["Dannawada Oya", "Raju Bandara"],
  ["Thanikada Hitha", "Janaka Wickremasinghe"],
  ["Puluwanda Oyata", "Manjula Dilrukshi"],
  ["Awanka Hinda (Heen Sare)", "Thushara Subasinghe"],
  ["Paaruwata Hitha Mage Oya", "Rose Alagiyawanna"],
  ["Ehemath Adarayak", "Amisha Minol"],
  ["Hithe Upanni", "Amisha Minol"],
  ["Ran Manali", "Vinuja Rathnayaka"],
  ["Komali", "Shahil Himansa"],
  ["Adare Ahawarai", "Buddhika Krishan"],
  ["Mage Patiyo", "Nalin Liyanage"],
  ["Awasan Naa", "Jayathu"],
  ["Chaaru", "Jayathu"],
  ["Anthima Amathuma", "Buddhika Ushan"],
  ["Maye Manika", "Shehan Harsha"],
  ["Soya Baluwe", "Shehan Harsha"],
  ["Hamadema Sithin", "Charith Maduranga"],
  ["Hitha Hadaganna kiyala", "Charith Maduranga"],
  ["Dennama Handai", "Ashen Chakrawarthi"],
  ["Dangalana Mala", "Dinesh Dissanayaka"],
  ["Sansara Gaayanawak", "Chilli Thilanka"],
  ["Ashirwada Soya", "Eranga Mithun"],
  ["Chumbana Manika", "Udesh Indula / Dulan ARX", "Duet"],
  ["Nolabunath Adarei", "Poorna Sachintha"],
  ["Aware Aware", "Poorna Sachintha / Maneesha Chanchala", "Duet"],
  ["Eya Mage", "Uresha Maduwanthi"],
  ["Saratama Lagata wela", "Anjula Ishan"],
  ["Mage Kandulu", "Dileepa Saranga"],
  ["Waradda", "Chethiya Lakshan"],
  ["Kelinma Ahanna Aiya", "Rochana Thikawala"],
  ["Kiri Kiri Bola", "Yenuli Bimansa"],
  ["Mal Pottu", "Vihen Senmitha"],
  ["Mawa Roo Rataa", "Tanaka Tharaki"],
  ["Payala Dese", "Udesh Nilanga"],
  ["Oya Hithanawa Athi", "Udesh Nilanga"],
  ["Riduma", "Shan Diyagamage"],
  ["Thanhawen", "Pawan Minon"],
  ["Sahurdaya", "Jinna"],
  ["Mala Hiru", "Jinna"],
  ["Orion Tharuwe", "Jinna"],
];

export const SONGS = RAW_SONGS.map(([title, artist, tag = "Song"], i) => ({
  id: i,
  num: i + 1,
  title,
  artist,
  tag,
  url: yt(title, artist),
}));

export const FILTERS = ["All", "Song", "Duet", "Devotional", "Festive"];

export const MARQUEE = [
  "Ale Mal",
  "Rangana",
  "Mal Onchilla",
  "Raagi Raagi",
  "Nuba Innaa Thena",
  "Habibi",
  "Sambuddha Raja",
  "Trip Eka Pandarin",
  "Adarei Wasthu",
  "Ko Mage Napura",
  "Kiri Kiri Bola",
];

export const STATS = [
  { value: 120, suffix: "+", label: "Songs written" },
  { value: 60, suffix: "+", label: "Voices collaborated" },
  { value: 2, suffix: "", label: "2026 Major Awards" },
  { value: 1, suffix: "M+", label: "Listens & views" },
];

export const COLLABORATORS = [
  { name: "Kanchana Anuradhi", role: "Vocalist", work: "Ale Mal · Opada · Rangana", initials: "KA" },
  { name: "Umariya", role: "Vocalist", work: "Raagi Raagi · Haduda One", initials: "UM" },
  { name: "Yohani", role: "Vocalist", work: "Nuba Innaa Thena", initials: "YO" },
  { name: "BnS", role: "Vocal Duo", work: "Habibi", initials: "BS" },
  { name: "Hana Shafa", role: "Vocalist", work: "Mal Onchilla · Me Uyane", initials: "HS" },
  { name: "Viraj Perera", role: "Vocalist", work: "Sambuddha Raja · Siddhartha Gautham", initials: "VP" },
  { name: "Dimanka Wellalage", role: "Vocalist", work: "Adarei Wasthu · Sudu Nangi", initials: "DW" },
  { name: "Dinuli Damsandi", role: "Vocalist", work: "Trip Eka Pandarin · Buru Buru", initials: "DD" },
  { name: "Dilshan L Silva", role: "Composer · Producer", work: "Frequent musical partner", initials: "DS" },
].map((c) => ({ ...c, url: yt("", c.name) }));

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
