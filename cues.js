// Spoken stroke cues, letter practice groups and sticker pictures.
// Cues follow the stroke order in glyphs.js (Handwriting Without Tears order),
// in our own simple words.
(function () {
  window.LETTER_CUES = {
    a: "Magic C. Up, and down.",
    b: "Big line down. Bounce up, and around.",
    c: "Start at the top. Around like a C.",
    d: "Magic C. Up tall, and down.",
    e: "Line across. Up, and around.",
    f: "Curve up and over, line down. Cross it.",
    g: "Magic C. Up, down, and hook under.",
    h: "Big line down. Bounce up, over, and down.",
    i: "Line down. Dot on top.",
    j: "Line down below, and hook. Dot on top.",
    k: "Big line down. Slide in, slide out.",
    l: "Big line down.",
    m: "Line down. Up, over, down. Up, over, down.",
    n: "Line down. Up, over, and down.",
    o: "Start at the top. All the way around.",
    p: "Line down below. Up, and around.",
    q: "Magic C. Up, and down below.",
    r: "Line down. Up, and over.",
    s: "Curve back, then curve the other way.",
    t: "Line down. Cross it.",
    u: "Down, around, and up. Line down.",
    v: "Slide down, slide up.",
    w: "Down, up, down, up.",
    x: "Slide down. Cross it the other way.",
    y: "Short slide down. Long slide down below.",
    z: "Across, slide down, across.",
    A: "Slide down. Slide down. Line across.",
    B: "Big line down. Back to the top. Bump, bump.",
    C: "Start at the top. Big curve around.",
    D: "Big line down. Back to the top. Big curve.",
    E: "Big line down. Top line. Middle line. Bottom line.",
    F: "Big line down. Top line. Middle line.",
    G: "Big curve around, then line in.",
    H: "Line down. Line down. Line across the middle.",
    I: "Line down. Top line. Bottom line.",
    J: "Down, and hook. Line on top.",
    K: "Big line down. Slide in, slide out.",
    L: "Big line down. Line across the bottom.",
    M: "Big line down. Back to the top. Slide down, slide up, line down.",
    N: "Big line down. Back to the top. Slide down, line up.",
    O: "Start at the top. Big circle around.",
    P: "Big line down. Back to the top. One bump.",
    Q: "Big circle around. Little line out.",
    R: "Big line down. Back to the top. Bump, and slide out.",
    S: "Curve back, then curve the other way.",
    T: "Line down. Line across the top.",
    U: "Down, around, and up.",
    V: "Slide down, slide up.",
    W: "Down, up, down, up.",
    X: "Slide down. Cross it the other way.",
    Y: "Slide in. Slide in. Line down.",
    Z: "Across, slide down, across.",
    "0": "Start at the top. All the way around.",
    "1": "Line down.",
    "2": "Curve over, slide down, line across.",
    "3": "Curve around, and around again.",
    "4": "Down, and across. Then a big line down.",
    "5": "Line down, and curve around. Hat on top.",
    "6": "Curve down, and around the loop.",
    "7": "Line across, and slide down.",
    "8": "Make an S, then go back up.",
    "9": "Loop around, and line down."
  };
  // file-name-safe key for each cue clip
  window.cueKey = ch => /[a-z]/.test(ch) ? "lc_" + ch : /[A-Z]/.test(ch) ? "uc_" + ch : /[0-9]/.test(ch) ? "d_" + ch : null;

  // Letter practice groups, in the order Handwriting Without Tears teaches them.
  window.LETTER_GROUPS = [
    {id: "magic", name: "Magic C letters", icon: "🪄", letters: "c a d g o q"},
    {id: "same", name: "Like big letters", icon: "🔁", letters: "c o s v w t"},
    {id: "divers", name: "Diver letters", icon: "🤿", letters: "p r n m h b"},
    {id: "more", name: "More letters", icon: "🧩", letters: "u i e l k y j f x z"},
    {id: "frog", name: "Frog jump capitals", icon: "🐸", letters: "F E D P B R N M"},
    {id: "corner", name: "Corner start capitals", icon: "📐", letters: "H K L U V W X Y Z"},
    {id: "center", name: "Middle start capitals", icon: "🎯", letters: "C O Q G S A I T J"},
    {id: "digits", name: "Numbers", icon: "🔢", letters: "0 1 2 3 4 5 6 7 8 9"},
    {id: "tricky", name: "My tricky letters", icon: "⭐", letters: ""}
  ];

  // Sticker book: each page has a theme and 12 spots.
  window.STICKER_PAGES = [
    {name: "Ocean", bg: "linear-gradient(#bfe6ff,#4aa3df)", stickers: "🐠🐙🐳🦈🐬🦀🐚🐢🪼🦭🐡🦞"},
    {name: "Space", bg: "linear-gradient(#1b1f4a,#3a2f7a)", stickers: "🚀🪐🌙⭐👽🛸☄️🌍👨‍🚀🔭🌟🛰️"},
    {name: "Dinosaurs", bg: "linear-gradient(#e8f6c8,#9ccc65)", stickers: "🦖🦕🥚🌋🌴🦴🪨🐊🌿🦎🐉🍃"},
    {name: "Race day", bg: "linear-gradient(#ffe9a8,#ffb81c)", stickers: "🏎️🏁🏆🚗🚚🛞💨🔥⚡🚦🥇🔧"},
    {name: "Farm", bg: "linear-gradient(#fff3d6,#f4c27a)", stickers: "🐮🐷🐔🐴🐑🚜🌽🐣🥕🐐🍎🌻"},
    {name: "Treats", bg: "linear-gradient(#ffe0ee,#ff9ec4)", stickers: "🍩🍪🧁🍦🍭🍫🎂🍓🍉🍕🥨🍿"},
    {name: "Jungle", bg: "linear-gradient(#d5f5d0,#43a047)", stickers: "🦁🐒🦜🐘🦒🐍🐯🦓🍌🌺🐆🦛"},
    {name: "Weather", bg: "linear-gradient(#e3f2fd,#90caf9)", stickers: "☀️🌈⛅🌧️⛈️❄️⛄🌪️🌤️💧🌬️☂️"}
  ];
  window.STICKERS_PER_PAGE = 12;
})();
