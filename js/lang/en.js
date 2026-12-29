// Semua teks bahasa 'en'. {kata|kunci} = istilah glosarium, ||teks|| = spoiler.
LANGS.en = {
  ui: {
    docTitle: 'Pixel Story of Elden Ring', soon: ' (soon)', menu: '☰ Menu', prev: '◀ Back', next: 'Next ▶',
    progress: 'Chapter progress', slideNav: 'Change slide', illustration: 'Illustration: ',
    notes: 'Notes', tabsLabel: 'Notes content', thisSlide: 'This slide', glossary: 'Glossary',
    search: 'Search terms…', searchLabel: 'Search terms', sortLabel: 'Sort terms', sortMet: 'Order discovered',
    listLabel: 'Term list', found: (n) => (n ? `${n} term${n > 1 ? 's' : ''}` : 'No matching terms.'),
    deeper: 'Dig deeper', terms: 'Terms', pickOne: 'Pick one to see its full profile.',
    opened: (n, total) => `Opened ${n} of ${total}`, correct: '✔ Correct!', wrong: '✘ Try again.',
    spoiler: '⚠ Spoiler: click to reveal', sound: (on) => `♪ Sound: ${on ? 'on' : 'off'}`,
    toc: 'Story list', disclaimer: 'Fan-made. All art and music are original, not game assets. Elden Ring belongs to FromSoftware / Bandai Namco. Made with the help of AI (Claude).',
    eyebrow: 'An Elden Ring story recap', gameTitle: 'Pixel Story of Elden Ring',
    resume: (title) => `Continue: ${title}`, start: 'Begin the story', restart: 'Start over (erase progress)',
    howTo: 'How to play', how1: 'Change slides with the buttons, the ← → keys, or by swiping on touch screens.',
    how2: 'Click an underlined word to see what it means.', how3: 'Parts marked ⚠ are major spoilers. Click only if you want to know.',
    how4: 'Progress is saved automatically in this browser.', startNote: 'Fan-made and unofficial. Original art and music. Major spoilers are hidden. Made with the help of AI (Claude).',
  },
  glossary: {
    'lands between': 'Lands Between: the land where the whole story takes place.',
    erdtree: 'Erdtree: a giant golden tree at the heart of the Lands Between, a symbol of blessing and power.',
    'elden ring': 'Elden Ring: not a ring for a finger, but a set of runes that form the "laws of nature" of the world.',
    'greater will': 'Greater Will: a cosmic power from beyond the world, believed to be behind the Golden Order.',
    grace: 'Grace: golden light that blesses and guides. Losing it means being cast out.',
    tarnished: 'Tarnished: those who lost Grace and were banished from the Lands Between, or their descendants.',
    demigod: 'Demigod: the children, stepchildren and descendants of Queen Marika.',
    'great rune': 'Great Rune: a large shard of the Elden Ring, held by the demigods.',
  },
  chapters: [
    'Getting Started', 'Before the Golden Age', 'Queen Marika', 'Night of the Black Knives', 'The Shattering',
    'Return of the Tarnished', '??? (spoiler)', 'Six Endings', 'Shadow of the Erdtree (DLC)',
  ],
  content: [{
    items: {
    'Limgrave': { name: "Limgrave", role: "The southern starting region", detail: [
        "This is where the Tarnished first sets foot. Wide fields, full of ruins and soldiers still standing guard.",
        "At its northern edge stands Stormveil Castle, the gateway to other regions.",
      ], facts: [["Ruler", "Godrick"], ["Key place", "Stormveil Castle"], ["Featured in", "Chapter 5"]] },
    'Liurnia': { name: "Liurnia", role: "Land of lakes and sorcery", detail: [
        "Much of it is flooded and wrapped in mist. Sorcerers study at the Raya Lucaria academy.",
        "It is also home to the Carian royal family, who are close to moon and star sorcery.",
      ], facts: [["Figure", "||Rennala||"], ["Key place", "Raya Lucaria Academy"], ["Featured in", "Chapters 2 and 5"]] },
    'Caelid': { name: "Caelid", role: "A rotting land", detail: [
        "Land and sky are red. Scarlet Rot, a spreading decay, ruins almost everything that lives here.",
        "It was not always like this. The cause is one of the greatest battles in the story.",
      ], facts: [["Figure", "||General Radahn||"], ["Key place", "Redmane Castle"], ["Featured in", "Chapter 4"]] },
    'Leyndell': { name: "Leyndell", role: "The royal capital", detail: [
        "The seat of the Golden Order, built right at the foot of the Erdtree.",
        "To get in, the Tarnished must first prove themselves by gathering Great Runes.",
      ], facts: [["Ruler", "||Morgott||"], ["Key place", "The Elden Throne"], ["Featured in", "Chapters 5 and 6"]] },
    'Mt. Gelmir': { name: "Mt. Gelmir", role: "A volcano in the west", detail: [
        "Scorching slopes full of lava. Hidden within is Volcano Manor, home to those who rebel against the Golden Order.",
        "||Volcano Manor even invites the Tarnished to hunt their fellow Tarnished.||",
      ], facts: [["Ruler", "||Rykard||"], ["Key place", "Volcano Manor"], ["Featured in", "Chapter 5"]] },
    'Mountaintops': { name: "Mountaintops", role: "Snowy peaks", detail: [
        "Once the land of the fire giants, great enemies of the Golden Order who were defeated in war.",
        "||The giant forge at the summit holds a flame believed able to burn the Erdtree.||",
      ], facts: [["Guardian", "||Fire Giant||"], ["Key place", "Forge of the Giants"], ["Featured in", "Chapter 6"]] },
    'Greater Will': { name: "Greater Will", role: "A power beyond the world", detail: [
        "A mysterious being that never appears directly. ||It is believed to have sent the golden star that brought the Elden Ring into the world.||",
        "Its will is passed on through the Two Fingers, envoys shaped like two giant fingers.",
      ], facts: [["Envoy", "Two Fingers"], ["Linked to", "Golden Order, Elden Ring"], ["Featured in", "Chapter 1"]] },
    'Ratu Marika': { name: "Queen Marika", role: "Goddess and queen", detail: [
        "She became the vessel of the Elden Ring and founded the Golden Order, centered on the Erdtree.",
        "Her children became demigods. Her decisions, including the most shocking ones, drive almost the entire story.",
      ], facts: [["Consort", "||Godfrey, then Radagon||"], ["Symbol", "Erdtree"], ["Featured in", "Chapters 2 and 4"]] },
    'Elden Lord': { name: "Elden Lord", role: "Consort of the goddess", detail: [
        "The Elden Lord rules at Queen Marika's side. The first was Godfrey, a conquering warrior. ||After him came Radagon.||",
        "This is also the title the Tarnished are after: ||by the end of the story, the throne is empty.||",
      ], facts: [["Held by", "||Godfrey, Radagon||"], ["Next in line", "Tarnished"], ["Featured in", "Chapters 2 and 7"]] },
    'Demigod': { name: "Demigod", role: "Offspring of the queen", detail: [
        "Their power is far beyond that of ordinary people. After the Elden Ring shattered, each held a shard and went to war with the others.",
        "Since no one won, the land fell into long chaos.",
      ], facts: [["Examples", "Godrick, Radahn, Ranni, Malenia, Miquella"], ["Holds", "Great Runes"], ["Featured in", "Chapters 3 and 4"]] },
    'Tarnished': { name: "Tarnished", role: "The character you play", detail: [
        "Their ancestors, the first Tarnished, lost Grace and were banished from the Lands Between.",
        "Now Grace calls them home. The goal: gather the Great Runes, mend the Elden Ring, and become Elden Lord.",
      ], facts: [["Guide", "The light of Grace"], ["Base", "Roundtable Hold"], ["Featured in", "Chapters 5 to 7"]] },
    },
    slides: [
      {
        title: 'Tales of the Lands Between',
        text: 'In a land called the {Lands Between|lands between} stands a giant golden tree: the {Erdtree|erdtree}. Before diving into the story, let us get to know its world. Click a dotted word to see what it means.',
        more: [
          'The game does not tell this story in order. Players piece it together from dialogue, item descriptions and scenery.',
          'Here we arrange it from beginning to end so it is easier to follow.',
        ],
      },
      {
        title: 'World map',
        text: 'This is a simple sketch of the {Lands Between|lands between}, not the actual game map. Click a region name and watch the traveller walk there.',
      },
      {
        title: 'What is the Elden Ring?',
        text: 'The {Elden Ring|elden ring} governs how the world works: life, death and order. One day it was SHATTERED, and its largest shards are called {Great Runes|great rune}. Try breaking it yourself.',
        more: [
          'Think of the Elden Ring as the rulebook of the world. Changing what it says changes how the world works.',
          'So its shattering is not just a lost treasure: the order of life and death fell apart too.',
        ],
        action: ['⚒ Shatter it!', '↺ Put it back'],
      },
      {
        title: 'Who are the players?',
        text: 'There is the {Greater Will|greater will}, a queen, the rulers, the {demigods|demigod}, and you. Click one.',
      },
      {
        title: 'The call home',
        text: 'Long ago, some people lost their {Grace|grace} and were banished far away. They are called the {Tarnished|tarnished}. After the Elden Ring shattered, the light of Grace called them home to gather its shards and become Elden Lord.',
        more: [
          'Grace appears as wisps of golden light pointing the way, like a compass.',
          'The Tarnished are not alone in being called. Many others are after the throne too; some become friends, some rivals.',
        ],
      },
      {
        title: 'Quick check',
        text: 'Just two questions. Feel free to skip. Coming next: how it all began (Chapter 1, soon).',
        more: [
          'In short: there is a land called the Lands Between with a golden tree at its center. Its law, the Elden Ring, has shattered.',
          'The demigods fight over the shards, and the Tarnished are called home to end the chaos.',
        ],
        quiz: [
        { q: 'What is the Elden Ring?', options: ['A piece of jewelry', 'The law that governs the world', 'The name of a kingdom'] },
        { q: 'Who are the Tarnished?', options: ['Exiles called back home', "Marika's children", 'Guardians of the Erdtree'] },
      ],
      },
    ],
  }],
};
