// Loki's voice. Original lines in the spirit of the trickster prince.
window.LOKI = {
  greet: {
    first: [
      "Ah. A mortal with an exam and no motivation. How refreshingly familiar. I am Loki, and for the next four days, your studying belongs to me.",
      "Someone has broken my Allspeak, the gift that lets me understand every tongue. You are going to help me rebuild it. Out of the goodness of your heart, naturally. Begin."
    ],
    morning: [
      "Morning. Thor is still asleep, which means for once I'm the most productive person in Asgard. Join me.",
      "You're up before noon. I'm almost impressed. Let's not waste it.",
      "A fresh day, an empty progress bar. I find blank slates irresistible."
    ],
    midday: [
      "A lunch break? Perfect. Ten minutes of scheming can topple a kingdom. Or at least a bigram model.",
      "Midday. The ideal hour for mischief and matrix multiplication.",
      "You have a few minutes. I have a card. Let's not pretend this is complicated."
    ],
    evening: [
      "Evening. Your job is done; mine is just beginning. Sit down.",
      "Long day? Odin had longer ones and still found time to disappoint me. You can manage a few cards.",
      "Dusk suits studying. Fewer witnesses."
    ],
    late: [
      "It's late. One card, then sleep. I need you sharp, not haunted.",
      "Burning the midnight candle? Fine. But a tired mind forgets ReLU of negative five is zero. Keep it short."
    ],
    skipped: [
      "You vanished yesterday. I know a disappearing act when I see one. I invented several. Welcome back.",
      "A day missed. I'm not angry. I'm merely making a list, and you're on it. Let's fix that.",
      "Yesterday you studied nothing. Today you study twice as cleverly. That's how tricksters recover."
    ],
    streak: [
      "{n} days in a row. Careful. Someone might mistake you for disciplined.",
      "A {n}-day streak. Even Heimdall would notice. Keep it alive.",
      "{n} straight days. I've had alliances last less long."
    ],
    doneToday: [
      "Today's target: conquered. Go rest. Or keep going, and make the rest of the class nervous.",
      "You've finished today's quota. I'd applaud, but it's undignified. Consider yourself applauded.",
      "Target met. The Allspeak hums a little louder. Return tomorrow."
    ]
  },
  correct: [
    "Correct. Annoyingly so.",
    "Right. Don't let it go to your head; it's crowded enough in there with all those softmaxes.",
    "Yes. I'd have done it faster, but yes.",
    "Correct. Thor would still be counting on his fingers.",
    "Precisely. You're becoming dangerous.",
    "Well played. I almost suspect you've been practicing in secret.",
    "Right again. My Allspeak flickers back to life.",
    "Correct. Keep this up and I'll have to find a harder victim.",
    "Flawless. I'd steal that answer if it weren't already mine.",
    "Yes. Write that down in your memory, not just on the note sheet."
  ],
  wrong: [
    "Wrong. Good. Better to be wrong here, where only I am watching.",
    "Not quite. Read the explanation. I'll bring this one back later, when you least expect it.",
    "Missed. Even I was fooled once. Briefly. Look at the reasoning.",
    "No. But now you know the trap, and traps you can see are just doors.",
    "Incorrect. This card will return. I never forget a grudge, and neither will this deck.",
    "A miss. Fortunately, misses are where the points hide. Study the fix.",
    "Wrong, but honestly so. I respect that more than a lucky guess."
  ],
  reveal: [
    "Let's see what you scribbled.",
    "The truth, unveiled. Judge yourself honestly. I'll know.",
    "Compare carefully. Self-deception is my art, not yours."
  ],
  gotIt: [
    "You claim you had it. I'll take your word. For now.",
    "Marked as mastered. It'll come back in a few days to test that claim.",
    "Good. One less weakness to exploit."
  ],
  missedIt: [
    "Honest. Rare in Asgard. It'll come back soon.",
    "Noted. We'll meet this card again shortly.",
    "Admitting a miss is the first trick to fixing it."
  ],
  quick: [
    "Ten minutes? Plenty. I once conquered a city in less.",
    "A quick raid on your weakest topics. In and out."
  ],
  empty: [
    "Nothing left for today. Either you're done, or you've exhausted my patience. Come back tomorrow, or raise your daily target in Settings."
  ],
  levelUp: [
    "Level {n}. A new chapter of my story unlocks. Try to keep up."
  ]
};

window.LEVELS = [
  { xp: 0,   title: "Mortal Pupil" },
  { xp: 120, title: "Rune Reader" },
  { xp: 260, title: "Token Thief" },
  { xp: 420, title: "Smoother of Zeros" },
  { xp: 600, title: "Weaver of Vectors" },
  { xp: 800, title: "Attention Bender" },
  { xp: 1020, title: "Master of Mischief" }
];

window.STORY = [
  { level: 1, title: "I. The Silence",
    text: "I woke to find I couldn't understand the guards. Not their language, not their insults, nothing. My Allspeak, the gift that lets an Asgardian understand every tongue, was gone. Someone had unwoven it into tokens and scattered them across the Nine Realms. Naturally, I suspected Thor. Then I remembered Thor can't spell 'tokenization'. So I need a scholar. Unfortunately for both of us, you're what's available." },
  { level: 2, title: "II. The Counting Tower",
    text: "The first pieces hid in a tower where dwarves counted words: how often 'loki' followed 'blame', how often 'thor' followed 'blame'. (Equally, for the record. Slander.) Their tables were full of zeros, sentences they'd never heard and so declared impossible. I added one to every count while they weren't looking. Smoothing, you call it. I call it the gentlest lie that ever saved a model." },
  { level: 3, title: "III. The Weighing Hall",
    text: "In Vanaheim, a judge weighed every sentence: this word for truth, that word for lies, a bias for the judge's own mood, all squeezed through a sigmoid into a verdict. When the judge was confidently wrong, the weights shifted hard. When confidently right, barely at all. I found that almost moving. I also found my next piece of Allspeak hidden under the bias term." },
  { level: 4, title: "IV. The Hall of Neighbors",
    text: "Midgard's librarians claim you know a word by the company it keeps. They measured me by mine: 'tricked', 'fooled', 'schemed'. They measured Odin by his: 'praised', 'ruled', 'tricked' (by me). By cosine, Odin and I are closer than he'd like. The piece of Allspeak here hummed like a dense vector, all its meaning packed small. I pocketed it before anyone computed my tf-idf." },
  { level: 5, title: "V. The Stacked Realms",
    text: "To cross into Jotunheim you pass through layers, each one transforming what the last one saw. Without a bend between them, the layers fold into one flat road and get you nowhere. That's why the frost giants put a ReLU at every gate: negatives in, zeros out. Thor walked straight through as if it weren't there. I counted my dimensions twice and arrived with another piece." },
  { level: 6, title: "VI. The Thread Through Time",
    text: "In the halls of the Norns, a single thread carries memory from moment to moment, the same weights at every step. Old memories fade unless gates decide what to keep, what to write and what to reveal. I've spent centuries deciding what to forget. The Norns' gated thread remembered things I'd hoped it wouldn't. I took the piece and left before it recalled anything else." },
  { level: 7, title: "VII. Every Tongue at Once",
    text: "The final piece waited where every word attends to every other word at once: queries seeking keys, values flowing to whoever asks best, many heads watching different things. The future stays masked so no one cheats by peeking. With it, the Allspeak rewove itself, and I understood the guards again. They were saying you'd done well. I told them I'd done it alone. You and I both know the truth. Go take your exam, scholar. You've earned a little mischief." }
];
