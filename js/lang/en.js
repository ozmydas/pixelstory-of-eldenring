// Semua teks bahasa 'en'. {kata|kunci} = istilah glosarium, ||teks|| = spoiler.
LANGS.en = {
  ui: {
    docTitle: 'Pixel Story of Elden Ring', soon: ' (soon)', menu: '☰ Menu', prev: '◀ Back', next: 'Next ▶',
    prevChapter: (c) => `◀ Chapter ${c}`, nextChapter: (c) => `Chapter ${c} ▶`,
    gateTitle: 'Spoiler warning', gateText: 'Almost all of this chapter gives away the end of the story. Once you agree, everything is shown uncensored. Not ready yet? Skip it with the button below.',
    gateOpen: '⚠ I\'m ready, open this chapter',
    progress: 'Chapter progress', slideNav: 'Change slide', illustration: 'Illustration: ',
    notes: 'Notes', tabsLabel: 'Notes content', thisSlide: 'This slide', glossary: 'Glossary',
    search: 'Search terms…', searchLabel: 'Search terms', sortLabel: 'Sort terms', sortMet: 'Order discovered',
    listLabel: 'Term list', found: (n) => (n ? `${n} term${n > 1 ? 's' : ''}` : 'No matching terms.'),
    deeper: 'Dig deeper', terms: 'Terms', pickOne: 'Pick one to see its full profile.',
    opened: (n, total) => `Opened ${n} of ${total}`, submit: 'Submit answers', retry: '↻ Try again', explain: 'Answer explanations',
    score: (n, total) => `Score: ${n} of ${total}`,
    tocToggle: '◧ Story list', notesWide: '⇔ Wide notes',
    reveal: '⚠ Reveal spoilers here',
    textSize: (v) => `Text size: ${v}%`,
    settings: 'Settings', language: 'Language', theme: 'Panel colour', other: 'More', home: '⌂ Title screen', close: 'Close',
    theme_erdtree: 'Erdtree', theme_moon: 'Ranni\'s Moon', theme_rot: 'Scarlet Rot', theme_frenzy: 'Frenzied Flame', theme_knife: 'Black Knife',
    below: '▼ Look underground', surface: '▲ Back to the surface',
    spoiler: '⚠ Spoiler: click to reveal', sound: (v) => `♪ Sound: ${v ? `${v}%` : 'off'}`,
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
    'great rune': 'Great Rune: a large shard of the Elden Ring. Most fell into the hands of the demigods.',
  },
  unveiled: { 6: 'Burning the Erdtree' },
  chapters: [
    'Getting Started', 'Before the Golden Age', 'Queen Marika', 'Night of the Black Knives', 'The Shattering',
    'Return of the Tarnished', '??? (spoiler)', 'Six Endings', 'Shadow of the Erdtree (DLC)',
  ],
  content: [{
    items: {
    'Limgrave': { name: "Limgrave", role: "The southern starting region", detail: [
        "This is where the Tarnished first sets foot. Wide fields, full of ruins and soldiers still standing guard.",
        "On the cliffs to its northwest stands Stormveil Castle, the gateway to other regions.",
      ], facts: [["Ruler", "Godrick"], ["Key place", "Stormveil Castle"], ["Featured in", "Chapter 5"]] },
    'Liurnia': { name: "Liurnia", role: "Land of lakes and sorcery", detail: [
        "Much of it is flooded and wrapped in mist. Sorcerers study at the Raya Lucaria academy.",
        "It is also home to the Carian royal family, who are close to moon and star sorcery.",
      ], facts: [["Figure", "||Rennala||"], ["Key place", "Raya Lucaria Academy"], ["Featured in", "Chapters 2 and 5"]] },
    'Caelid': { name: "Caelid", role: "A rotting land", detail: [
        "Land and sky are red. Scarlet Rot, a spreading decay, ruins almost everything that lives here.",
        "It was not always like this. The cause is one of the greatest battles in the story.",
      ], facts: [["Figure", "||General Radahn||"], ["Key place", "Redmane Castle"], ["Featured in", "Chapters 4 and 5"]] },
    'Leyndell': { name: "Leyndell", role: "The royal capital", detail: [
        "The seat of the {Golden Order|golden order}, the official law and faith of this kingdom. The city is built right at the foot of the Erdtree.",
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
      'Siofra River': { name: 'Siofra River', role: 'A river under the stars', detail: [
        'An underground river with old ruins and a false night sky overhead.',
        'An older civilisation left its traces here, long before the Erdtree ruled the world above.',
      ], facts: [['Way in', 'Siofra well in the Mistwood, Limgrave'], ['Related', 'Chapter 1']] },
      'Ainsel River': { name: 'Ainsel River', role: 'The road to Nokstella', detail: [
        'A river and caverns beneath Liurnia. Nokstella, one of the Eternal Cities, stands here.',
        '||At the end of Ranni\'s path, past the Lake of Rot, waits Astel, a creature from the stars.||',
      ], facts: [['Way in', 'Ainsel well in Liurnia'], ['Related', 'Chapters 1 and 5']] },
      'Nokron': { name: 'Nokron', role: 'Eternal City', detail: [
        'A city of the Nox, who were banished underground and live without a sun.',
        '||After Radahn falls, the way there opens. The blade Ranni seeks is kept here.||',
      ], facts: [['Way in', 'The crater of a fallen star in Limgrave'], ['Related', 'Chapters 1 and 5']] },
      'Deeproot Depths': { name: 'Deeproot Depths', role: 'The roots of the Erdtree', detail: [
        'Far below the capital, the roots of the Erdtree wind among ruins.',
        '||Godwyn\'s body lies here. Deathroot spreads from it through those roots.||',
      ], facts: [['Where', 'Beneath Leyndell'], ['Related', 'Chapter 3']] },
      'Mohgwyn Palace': { name: 'Mohgwyn Palace', role: 'Palace of blood', detail: [
        'An underground palace beside a lake of blood.',
        '||This is Mohg\'s stronghold. Miquella\'s cocoon is kept here, and the DLC story begins from it.||',
      ], facts: [['Way in', 'Through Varré\'s story or a teleport trap in the snow'], ['Related', 'Chapters 4 and 8']] },
    'Greater Will': { name: "Greater Will", role: "A power beyond the world", detail: [
        "A mysterious being that never appears directly. ||It is believed to have sent the golden star that brought the Elden Ring into the world.||",
        "Its will is passed on through the Two Fingers, envoys shaped like two giant fingers.",
      ], facts: [["Envoy", "Two Fingers"], ["Linked to", "Golden Order, Elden Ring"], ["Featured in", "Chapter 1"]] },
    'Ratu Marika': { name: "Queen Marika", role: "Goddess and queen", detail: [
        "She became the vessel of the Elden Ring and founded the Golden Order, centered on the Erdtree.",
        "Her children became demigods. Her decisions, including the most shocking ones, drive almost the entire story.",
      ], facts: [["Consort", "||Godfrey, then Radagon||"], ["Symbol", "Erdtree"], ["Featured in", "Chapters 2 and 4"]] },
    'Elden Lord': { name: "Elden Lord", role: "Consort of the goddess", detail: [
        "The Elden Lord rules at Queen Marika's side. In the age of the Erdtree, the first was Godfrey, a conquering warrior. ||After him came Radagon.||",
        "This is also the title the Tarnished are after: ||by the end of the story, the throne is empty.||",
      ], facts: [["Held by", "||Godfrey, Radagon||"], ["Next in line", "Tarnished"], ["Featured in", "Chapters 2 and 7"]] },
    'Demigod': { name: "Demigod", role: "Offspring of the queen", detail: [
        "Their power is far beyond that of ordinary people. After the Elden Ring shattered, most of them claimed a shard, then went to war with one another.",
        "Since no one won, the land fell into long chaos.",
      ], facts: [["Examples", "Godrick, Radahn, Ranni, Malenia, Miquella"], ["Some hold", "Great Runes"], ["Featured in", "Chapters 3 and 4"]] },
    'Tarnished': { name: "Tarnished", role: "The character you play", detail: [
        "Their ancestors, the first Tarnished, lost Grace and were banished from the Lands Between.",
        "Now Grace calls them home. The goal: gather the Great Runes, mend the Elden Ring, and become Elden Lord.",
      ], facts: [["Guide", "The light of Grace"], ["Base", "Roundtable Hold"], ["Featured in", "Chapters 2 and 4 to 7"]] },
    },
    slides: [
      {
        title: 'Tales of the Lands Between',
        text: 'This whole story takes place in the {Lands Between|lands between}, a land with a giant golden tree at its center. That tree is the {Erdtree|erdtree}, a symbol of blessing and power. The game does not tell its story in order: players piece it together from dialogue, item descriptions and scenery. So before diving in, let us get to know the world first. Click a dotted word to see what it means.',
        more: [
          'Here we arrange it from beginning to end so it is easier to follow.',
        ],
      },
      {
        title: 'World map',
        text: 'This is a simple sketch of the {Lands Between|lands between}, not the actual game map. The journey begins in Limgrave, a wide grassland in the south. The other regions could hardly be more different: flooded Liurnia, rotting Caelid, the volcano Mt. Gelmir, the capital Leyndell at the foot of the Erdtree, and the snowy Mountaintops. Each has its own story. Click a region name and watch the traveller walk there. The "Look underground" button opens the world beneath.',
      },
      {
        title: 'What is the Elden Ring?',
        text: 'The {Elden Ring|elden ring} is not a ring for your finger but a set of runes that governs how the world works: life, death and order. Think of it as the world\'s rulebook: change what it says, and the world changes too. One day it was SHATTERED, and its largest shards are called {Great Runes|great rune}. Most of them fell to Queen Marika\'s offspring, who then went to war with each other. Try breaking it yourself.',
        more: [
          'The shattering of the Elden Ring is not just a lost treasure: the order of life and death fell apart too.',
        ],
        action: ['⚒ Shatter it!', '↺ Put it back'],
      },
      {
        title: 'Who are the players?',
        text: 'There is the {Greater Will|greater will}, a power from beyond the world that never appears in person. There is Queen Marika, the goddess who became the vessel of the Elden Ring, and the Elden Lord who rules at her side. The queen\'s offspring are the {demigods|demigod}, and they are the ones fighting over the shards. Finally there is you, a Tarnished called to end the chaos. Click one.',
      },
      {
        title: 'The call home',
        text: 'Long ago, some people lost their {Grace|grace}, the golden light that blesses and guides, and were banished far from the Lands Between. They and their descendants are called the {Tarnished|tarnished}. After the Elden Ring shattered, the light of Grace called them home to gather its shards and become Elden Lord. You are one of them, but not the only one: many others are after the throne too, some as friends, some as rivals.',
        more: [
          'Grace appears as wisps of golden light pointing the way, like a compass.',
        ],
      },
      {
        title: 'Quick check',
        text: 'In short: there is a land called the Lands Between with a golden tree at its center, and its law, the Elden Ring, has shattered. Now try these five questions, or feel free to skip them. After this we go far back in time to see how it all began, in Chapter 1.',
        more: [
          'The demigods fight over the shards, and the Tarnished are called home to end the chaos.',
        ],
        quiz: [
          { q: 'What is the Elden Ring?', options: ['A piece of jewelry', 'The law that governs the world', 'The name of a kingdom'],
            why: 'It is a set of runes that governs life, death and order. That is why the world fell into chaos when it shattered.' },
          { q: 'Who are the Tarnished?', options: ['Exiles called back home', 'Marika\'s children', 'Guardians of the Erdtree'],
            why: 'Their ancestors lost Grace and were banished from the Lands Between. After the Elden Ring shattered, they were summoned to gather its shards.' },
          { q: 'In which region does your journey begin?', options: ['Caelid', 'Leyndell', 'Limgrave'],
            why: 'This wide grassland in the south is where the Tarnished first sets foot. On the cliffs to its northwest stands Stormveil Castle, the gateway to other regions.' },
          { q: 'Who are the demigods?', options: ['The sorcerers of Liurnia', 'Queen Marika\'s offspring', 'Everyone who has Grace'],
            why: 'The name covers the queen\'s children, stepchildren and descendants. After the Elden Ring shattered, they were the ones who fought over its shards.' },
          { q: 'What guides the Tarnished home?', options: ['A map from Queen Marika', 'The voice of a dragon', 'The light of Grace'],
            why: 'It appears as golden wisps pointing the way, like a compass. This is the very light the first Tarnished once lost.' },
        ],
      },
    ],
  }],
};
