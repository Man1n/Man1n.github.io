/* =====================================================================
   SITE CONTENT: this is the only file you need to edit.
   ---------------------------------------------------------------------
   • Videos: paste a YouTube link OR just the ID into `youtube`
       e.g. "https://youtu.be/dQw4w9WgXcQ"  or  "dQw4w9WgXcQ"
     The thumbnail and the player are picked up automatically.
   • Vimeo: use `vimeo: "123456789"` instead.
   • Your own file: `video: "assets/video/clip.mp4"`.
   • No video yet? Leave it out. The card shows a generated poster and
     the details panel still opens.
   • Custom thumbnail: `thumbnail: "assets/img/my-thumb.jpg"`.
   • When everything below is your real content, set `draft: false`
     to remove the small "DRAFT CUT" watermark.
   ===================================================================== */

window.SITE = {
  draft: true, // ← set to false once the sample content is replaced

  /* ---------- Identity ---------- */
  name: "Jason Gates",
  handle: "@carefreeartist",
  // Rotating words after "I make…" in the hero
  roles: ["Video Editor", "Content Creator", "Storyteller", "Motion Designer"],
  tagline:
    "I cut stories that hold attention: YouTube videos, short-form, brand films and everything in between.",
  location: "Mauritius",
  timezone: "Indian/Mauritius", // used for the live local clock in the footer
  available: true,
  availabilityText: "Open for projects",

  /* ---------- Contact ---------- */
  email: "Jasongatws125@gmail.com",
  phone: "+230 58085182", // set to "" to hide
  // Optional: a Formspree (or similar) endpoint. Leave "" and the form
  // opens the visitor's email app with everything pre-filled.
  formEndpoint: "",

  socials: [
    // Remove any you don't use. `icon` must be one of:
    // youtube, instagram, tiktok, x, linkedin, facebook, twitch, vimeo
    { icon: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
    { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" },
    { icon: "x", label: "X / Twitter", url: "https://x.com/" },
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/" },
  ],

  /* ---------- Showreel ---------- */
  showreel: {
    youtube: "", // your showreel's YouTube link or ID
    poster: "", // optional custom poster image
    // Optional silent looping clip behind the hero (mp4, keep it < 8 MB)
    heroBackgroundVideo: "",
    length: "01:24",
  },

  /* ---------- Numbers (replace with your real ones) ---------- */
  stats: [
    { value: 120, suffix: "+", label: "Videos edited" },
    { value: 4.8, suffix: "M", decimals: 1, label: "Total views" },
    { value: 35, suffix: "K", label: "Followers" },
    { value: 5, suffix: " yrs", label: "Behind the timeline" },
  ],

  /* ---------- Selected work (landscape videos) ----------
     category: one of the filter names below (add your own freely) */
  filters: ["All", "YouTube", "Brand", "Music Video", "Short Film", "Motion"],
  work: [
    {
      title: "Ronin",
      subtitle: "Short film trailer",
      category: "Short Film",
      year: 2026,
      client: "Personal project",
      role: "Director · Editor · Colorist",
      duration: "02:14",
      tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
      description:
        "A lone swordsman, one night, no dialogue. Cut to a custom score with a heavy teal-and-crimson grade and hand-built title cards.",
      youtube: "",
      color: "#ce0000",
      kanji: "浪人",
      featured: true,
    },
    {
      title: "Island After Dark",
      subtitle: "Travel film",
      category: "YouTube",
      year: 2026,
      client: "YouTube channel",
      role: "Shooter · Editor",
      duration: "11:42",
      tools: ["Premiere Pro", "Lightroom"],
      description:
        "A night-time walk through the island: street food, neon and the people who keep the city awake. Pacing built around the ambient sound design.",
      youtube: "",
      color: "#1f6feb",
      kanji: "夜",
    },
    {
      title: "Drop 03",
      subtitle: "Sneaker launch spot",
      category: "Brand",
      year: 2025,
      client: "Streetwear brand",
      role: "Editor · Motion",
      duration: "00:30",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "A 30-second launch spot with speed ramps, kinetic type and a 9:16 cut-down for Reels and TikTok delivered the same day.",
      youtube: "",
      color: "#f2a900",
      kanji: "靴",
    },
    {
      title: "Neon Rain",
      subtitle: "Lyric video",
      category: "Music Video",
      year: 2025,
      client: "Independent artist",
      role: "Motion Designer",
      duration: "03:36",
      tools: ["After Effects", "Blender"],
      description:
        "Animated lyrics that ride the beat. Every word is keyframed to the vocal, with a rain-soaked 3D city behind it.",
      youtube: "",
      color: "#c026d3",
      kanji: "雨",
    },
    {
      title: "I Edited for 30 Days Straight",
      subtitle: "YouTube video",
      category: "YouTube",
      year: 2025,
      client: "YouTube channel",
      role: "Creator · Editor",
      duration: "14:08",
      tools: ["Premiere Pro", "Photoshop"],
      description:
        "A challenge video documenting a month of daily edits. Retention-focused structure, pattern interrupts every 20 seconds and a thumbnail A/B test.",
      youtube: "",
      color: "#16a34a",
      kanji: "挑",
    },
    {
      title: "Logo Sting Pack",
      subtitle: "Motion graphics",
      category: "Motion",
      year: 2024,
      client: "Various creators",
      role: "Motion Designer",
      duration: "00:45",
      tools: ["After Effects", "Illustrator"],
      description:
        "Five-second animated logo intros and lower-thirds for creators: snappy, on-brand and built as reusable templates.",
      youtube: "",
      color: "#ea580c",
      kanji: "動",
    },
  ],

  /* ---------- Short-form (vertical: Shorts / Reels / TikTok) ----------
     platform: "YouTube Shorts" | "Instagram" | "TikTok"
     For Instagram/TikTok add `url` (opens in a new tab) and a `thumbnail`. */
  shorts: [
    { title: "3 transitions in 15 seconds", platform: "TikTok", views: "412K", youtube: "", url: "", color: "#ce0000" },
    { title: "Color grading in 30s", platform: "YouTube Shorts", views: "1.1M", youtube: "", url: "", color: "#0ea5e9" },
    { title: "POV: the client says 'make it pop'", platform: "Instagram", views: "268K", youtube: "", url: "", color: "#a855f7" },
    { title: "Speed ramp breakdown", platform: "YouTube Shorts", views: "640K", youtube: "", url: "", color: "#f59e0b" },
    { title: "Sunset in one shot", platform: "TikTok", views: "189K", youtube: "", url: "", color: "#ef4444" },
    { title: "My editing desk tour", platform: "Instagram", views: "97K", youtube: "", url: "", color: "#22c55e" },
  ],

  /* ---------- Story: the scrubbable edit timeline ----------
     Clips are laid out by year. `track`: "V1" (main) or "V2" (side). */
  about:
    "I'm a video editor and content creator who loves the moment a cut lands on the beat. I started by re-editing my favourite scenes for fun; now I help creators and brands turn raw footage into videos people actually finish watching.",
  portrait: "", // optional: "assets/img/me.jpg"

  /* ---------- Color grade demo ----------
     Drop in a still frame from your own footage (ideally a wide shot with
     sky, skin or neon). Leave "" to use the built-in illustrated scene. */
  gradeImage: "",
  timeline: [
    { year: 2019, track: "V1", title: "First cut", kanji: "始", text: "Downloaded a free editor and started re-cutting anime and movie scenes. Hundreds of hours of learning what makes a cut feel right." },
    { year: 2020, track: "V2", title: "Learning the craft", kanji: "学", text: "Moved to Premiere Pro and After Effects. Studied pacing, J-cuts, sound design and colour from every tutorial I could find." },
    { year: 2021, track: "V1", title: "Channel launch", kanji: "道", text: "Started my own channel. Learned the hard way that hooks, retention and thumbnails matter as much as the edit." },
    { year: 2023, track: "V2", title: "First clients", kanji: "仕", text: "Began editing for other creators and local businesses: YouTube videos, Reels, ads and event recaps." },
    { year: 2024, track: "V1", title: "Short-form era", kanji: "速", text: "Went all-in on vertical. Built a workflow that turns one long video into a week of Shorts, Reels and TikToks." },
    { year: 2026, track: "V2", title: "Now", kanji: "今", text: "Freelancing full-time on creator content, brand films and motion graphics. Always looking for the next story to cut." },
  ],

  /* ---------- Toolkit: press the key on your keyboard ---------- */
  tools: [
    { key: "P", abbr: "Pr", name: "Premiere Pro", note: "Main editing suite: long-form, multicam and fast turnarounds.", color: "#9999ff" },
    { key: "A", abbr: "Ae", name: "After Effects", note: "Motion graphics, kinetic type, compositing and logo stings.", color: "#d291ff" },
    { key: "D", abbr: "Da", name: "DaVinci Resolve", note: "Color grading and finishing, from LOG footage to final look.", color: "#ff8a5b" },
    { key: "C", abbr: "Cc", name: "CapCut", note: "Quick vertical edits, trending templates and auto-captions.", color: "#e5e5e5" },
    { key: "S", abbr: "Ps", name: "Photoshop", note: "Thumbnails, channel art and frame clean-up.", color: "#31a8ff" },
    { key: "B", abbr: "Bl", name: "Blender", note: "3D titles, simple scenes and product shots.", color: "#f5792a" },
    { key: "L", abbr: "Lr", name: "Lightroom", note: "Photo grades and LUT reference frames.", color: "#4fc3f7" },
    { key: "F", abbr: "Au", name: "Audition", note: "Dialogue clean-up, noise removal and mixing.", color: "#00e4bb" },
  ],

  /* ---------- Services ---------- */
  services: [
    { icon: "film", title: "Long-form editing", text: "YouTube videos, vlogs, documentaries and podcasts, structured for retention from the first second." },
    { icon: "phone", title: "Short-form content", text: "Shorts, Reels and TikToks with hooks, captions, sound design and platform-native pacing." },
    { icon: "spark", title: "Motion graphics", text: "Animated titles, lower-thirds, logo stings and kinetic typography that match your brand." },
    { icon: "drop", title: "Color grading", text: "From flat LOG to a cinematic look, with consistent skin tones and a mood that fits the story." },
    { icon: "image", title: "Thumbnails & branding", text: "Click-worthy thumbnails, channel banners and templates that keep your uploads consistent." },
    { icon: "compass", title: "Content strategy", text: "Hooks, scripting, formats and repurposing plans so every shoot turns into more content." },
  ],

  process: [
    { title: "Brief & discovery", text: "Goals, audience, references and deadlines." },
    { title: "Script & structure", text: "Hook, story beats and a paper edit." },
    { title: "Edit & motion", text: "Rough cut → fine cut, graphics and sound." },
    { title: "Grade & mix", text: "Colour, audio polish and captions." },
    { title: "Deliver", text: "Every format you need, ready to post." },
  ],

  /* ---------- Contact form options ---------- */
  projectTypes: ["YouTube edit", "Short-form", "Brand / Ad", "Music video", "Motion graphics", "Color grade", "Other"],
  budgets: ["< $250", "$250 – $750", "$750 – $2k", "$2k +", "Let's talk"],
};
