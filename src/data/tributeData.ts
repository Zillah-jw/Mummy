export interface ChildTribute {
  id: string;
  name: string;
  quote: string;
  floralMotif: 'rose' | 'peony' | 'heart';
  keepsakeNote: string;
  /**
   * To replace with a real photo of each child, place the photo in `/public/photos/`
   * (for example `/photos/joyce.jpg`) and update `photoUrl`.
   */
  photoUrl: string;
  photoPosition: string;
}

export interface WordlePuzzle {
  word: string;
  hint: string;
  celebration: string;
}

export interface ScramblePuzzle {
  word: string;
  hint: string;
  note: string;
}

export interface PetalGuessPuzzle {
  phrase: string;
  hint: string;
  celebration: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  collection: 'For Mama' | 'Hillsong Worship';
  youtubeVideoId: string;
}

const BASE_URL = import.meta.env.BASE_URL;

export const ASSETS = {
  heroFloral: `${BASE_URL}src/assets/images/hero_peonies_roses_1795704032629.jpg`,
  roseGarden: `${BASE_URL}src/assets/images/garden_blooming_roses_1795704034999.jpg`,
  /**
   * Sepiso Mubita's real portrait uploaded by her children.
   */
  mumPortrait: `${BASE_URL}assets/aistudio/273907_c051ef3c.jpg`,
  mumArtPlaceholder: `${BASE_URL}src/assets/images/mum_portrait_placeholder_1795704033976.jpg`,
  familyFlorals: `${BASE_URL}src/assets/images/family_keepsake_flowers_1795704034299.jpg`,
} as const;

export const PLAYLIST_TRACKS: PlaylistTrack[] = [
  {
    id: 'a-song-for-mama',
    title: 'A Song for Mama',
    artist: 'Boyz II Men',
    collection: 'For Mama',
    youtubeVideoId: 'Z3XblQHP_w4',
  },
  {
    id: 'what-a-beautiful-name',
    title: 'What A Beautiful Name',
    artist: 'Hillsong Worship',
    collection: 'Hillsong Worship',
    youtubeVideoId: 'nQWFzMvCfLE',
  },
  {
    id: 'oceans',
    title: 'Oceans (Where Feet May Fail)',
    artist: 'Hillsong UNITED',
    collection: 'Hillsong Worship',
    youtubeVideoId: 'dy9nwe9_xzw',
  },
  {
    id: 'who-you-say-i-am',
    title: 'Who You Say I Am',
    artist: 'Hillsong Worship',
    collection: 'Hillsong Worship',
    youtubeVideoId: 'lKw6uqtGFfo',
  },
  {
    id: 'king-of-kings',
    title: 'King of Kings',
    artist: 'Hillsong Worship',
    collection: 'Hillsong Worship',
    youtubeVideoId: 'dQl4izxPeNU',
  },
  {
    id: 'cornerstone',
    title: 'Cornerstone',
    artist: 'Hillsong Worship',
    collection: 'Hillsong Worship',
    youtubeVideoId: 'izrk-erhDdk',
  },
  {
    id: 'broken-vessels',
    title: 'Broken Vessels (Amazing Grace)',
    artist: 'Hillsong Worship',
    collection: 'Hillsong Worship',
    youtubeVideoId: 'uz9xKtRhpjc',
  },
];

export const LOVE_LETTER_PARAGRAPHS = [
  'Mum, we may not always find the right words to tell you how much you mean to us, but we hope you know how deeply we love and appreciate you.',
  'Thank you for being our safe place, our comfort, our strength and our biggest blessing. Thank you for loving us in ways that words could never fully explain.',
  'You have given us so much of yourself, and today we want you to know that you deserve to receive all the love, happiness, peace and beautiful things you have given to us.',
  'You deserve to be celebrated, spoiled, appreciated and reminded every single day of how special you are.',
  'We are so blessed to call you our mum. No matter how old we grow, we will always be your children, and you will always be our home.',
  'We love you more than words can ever say.',
] as const;

export const CHILDREN_TRIBUTES: ChildTribute[] = [
  {
    id: 'joyce',
    name: 'Joyce',
    quote:
      'Thank you for being my comfort, my strength and the person whose love will always feel like home.',
    floralMotif: 'peony',
    keepsakeNote:
      'Every gentle word you speak carries a warmth I will carry with me for the rest of my life.',
    photoUrl: ASSETS.familyFlorals,
    photoPosition: '25% 25%',
  },
  {
    id: 'mackenzie',
    name: 'Mackenzie',
    quote:
      'Thank you for your endless love, your kindness and the countless ways you make our lives better.',
    floralMotif: 'rose',
    keepsakeNote:
      'Your quiet sacrifices and generous heart have shaped the very best parts of who we are.',
    photoUrl: ASSETS.familyFlorals,
    photoPosition: '75% 30%',
  },
  {
    id: 'daniel',
    name: 'Daniel',
    quote:
      'Thank you for being our blessing, our guide and the heart that keeps our family close.',
    floralMotif: 'heart',
    keepsakeNote:
      'No matter where life takes us, your wisdom and prayers remain our steady anchor.',
    photoUrl: ASSETS.familyFlorals,
    photoPosition: '40% 60%',
  },
  {
    id: 'tato',
    name: 'Tato',
    quote: 'Thank you for your warmth, your care and the love you give so freely.',
    floralMotif: 'peony',
    keepsakeNote:
      'You make everyone around you feel seen, cherished, and safe simply by being yourself.',
    photoUrl: ASSETS.familyFlorals,
    photoPosition: '60% 70%',
  },
  {
    id: 'inonge',
    name: 'Inonge',
    quote:
      'Thank you for making our family brighter with your beautiful heart and the love you share.',
    floralMotif: 'rose',
    keepsakeNote:
      'Your laughter and tenderness turn ordinary days into memories we will treasure forever.',
    photoUrl: ASSETS.familyFlorals,
    photoPosition: '20% 75%',
  },
  {
    id: 'gracias',
    name: 'Gracias',
    quote: 'Thank you for being the wonderful mum whose love makes life more beautiful.',
    floralMotif: 'heart',
    keepsakeNote:
      'I am endlessly proud and thankful to grow up wrapped in a mother’s love as pure as yours.',
    photoUrl: ASSETS.familyFlorals,
    photoPosition: '80% 75%',
  },
];

export const DESERVE_THE_WORLD_WISHES = [
  'All the happiness her heart can hold.',
  'Peace, rest and a life filled with beautiful moments.',
  'To be loved as deeply as she loves others.',
  'To have her dreams come true.',
  'To feel appreciated, not just today, but every day.',
  'To know that her six children are forever grateful for her.',
] as const;

export const FINAL_MESSAGE_PARAGRAPHS = [
  'If we could give you one thing in this world, it would be the ability to see yourself through our eyes.',
  'You would see how precious you are, how deeply you are loved, and how much of our happiness comes from having you in our lives.',
  'You are more than just our mother. You are our blessing, our home and one of the greatest gifts life has given us.',
  'We hope this little website reminds you that you are loved beyond measure.',
  'You deserve the very best, Mum. Today, tomorrow and always.',
] as const;

export const WORDLE_PUZZLES: WordlePuzzle[] = [
  {
    word: 'HEART',
    hint: 'What keeps our whole family connected together',
    celebration: 'You are the heart of our entire family, Mama!',
  },
  {
    word: 'GRACE',
    hint: 'The quiet beauty and strength you carry every day',
    celebration: 'You walk through every season with such grace.',
  },
  {
    word: 'QUEEN',
    hint: 'What your six children proudly call you',
    celebration: 'Forever our Queen, Sepiso Mubita!',
  },
  {
    word: 'PEONY',
    hint: 'One of the soft pink flowers blooming on this page',
    celebration: 'Just like a peony, your love blooms so richly.',
  },
  {
    word: 'SMILE',
    hint: 'Something radiant that lights up our whole home',
    celebration: 'Your smile is our favourite sight in the world.',
  },
  {
    word: 'BLESS',
    hint: 'How grateful we feel to call you our mother',
    celebration: 'Every day with you is our greatest blessing.',
  },
];

export const SCRAMBLE_PUZZLES: ScramblePuzzle[] = [
  {
    word: 'SEPISO',
    hint: 'The most wonderful mother in the world',
    note: 'A name filled with beauty, warmth, and strength.',
  },
  {
    word: 'JOYCE',
    hint: 'First of your six little blessings',
    note: 'Sending you the biggest hug, Mum!',
  },
  {
    word: 'MACKENZIE',
    hint: 'One of your six loving children',
    note: 'Forever grateful for your kindness and care.',
  },
  {
    word: 'DANIEL',
    hint: 'One of your six loving children',
    note: 'Thank you for always guiding us with love.',
  },
  {
    word: 'TATO',
    hint: 'One of your six loving children',
    note: 'Your warmth makes every single day brighter.',
  },
  {
    word: 'INONGE',
    hint: 'One of your six loving children',
    note: 'Your beautiful heart inspires us always.',
  },
  {
    word: 'GRACIAS',
    hint: 'One of your six loving children',
    note: 'You make life more beautiful just by being you!',
  },
  {
    word: 'FOREVER',
    hint: 'How long our love for you will last',
    note: 'Today, tomorrow, and always, Mama.',
  },
];

export const PETAL_GUESS_PUZZLES: PetalGuessPuzzle[] = [
  {
    phrase: 'OUR QUEEN',
    hint: 'Two words that describe you to all six of us',
    celebration: 'Long live our beautiful Queen, Sepiso!',
  },
  {
    phrase: 'SIX HEARTS',
    hint: 'How many children love you endlessly',
    celebration: 'Six hearts beating with love for one extraordinary mother.',
  },
  {
    phrase: 'SWEET MAMA',
    hint: 'A tender nickname from your children',
    celebration: 'We love you more than words can say, Sweet Mama!',
  },
  {
    phrase: 'WARM HOME',
    hint: 'What your embrace will always feel like',
    celebration: 'No matter how old we grow, you are always our home.',
  },
];
