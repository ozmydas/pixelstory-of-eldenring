// Chapter 1, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  crucible: 'Crucible: the primordial source where all forms of life are said to have once been one.',
  omen: 'Omen: people born with horns. In the age of the Erdtree they are seen as cursed.',
  placidusax: 'Placidusax: the dragon king said to have been Elden Lord before the age of the Erdtree.',
  'elden lord': 'Elden Lord: the ruler who reigns as the consort of a god.',
  'elden beast': '||Elden Beast: a cosmic servant of the Greater Will, an embodiment of order that would become the Elden Ring.||',
  empyrean: 'Empyrean: someone chosen as a candidate to become the next god.',
  'destined death': 'Destined Death: true death, able to kill even the offspring of gods. Also called the Rune of Death.',
  nox: 'Nox: the people of the Eternal Cities, banished underground.',
});
LANGS.en.content[1] = {
  items: {
    'Eternal Cities': { name: 'Eternal Cities', role: 'Cities cast underground', detail: [
      'The {Nox|nox} offended the Greater Will and were banished underground. Their cities are lit by a false night sky.',
      'Exactly what they did is never explained. A being from the stars once destroyed one of their cities, most likely the nameless one that now lies in ruins. [?]',
      'Nokron and Nokstella are partly in ruins, but they still stand and are still inhabited. ||Nokron holds the blade Ranni will one day want for her fight against the Two Fingers (Chapter 5).||',
    ], facts: [['People', 'Nox'], ['Cities', 'Nokron, Nokstella'], ['Status', 'Partly a mystery']] },
    'Gloam-Eyed Queen': { name: 'Gloam-Eyed Queen', role: 'A queen with god-slaying fire', detail: [
      'She led the Godskins, and is said to have been an {Empyrean|empyrean}, a candidate for godhood. They are hunters of gods who wear robes of stitched skin, and they wield black flame powered by {Destined Death|destined death}.',
      '||Maliketh, who serves Marika, defeated her and her followers.|| What became of her afterwards is unknown. Whether she was a direct rival to Marika is still debated. [?]',
      '||After her defeat, Destined Death was sealed away and the Godskins\' black flame lost its true power. Chapter 2 tells the story of that sealing.||',
    ], facts: [['Followers', 'Godskins'], ['Weapon', 'Black flame'], ['Fate', 'Uncertain']] },
  },
  slides: [
    {
      title: 'The world before the golden tree',
      text: 'Long before the {Erdtree|erdtree} held sway, the world already had a deep history: a primordial source of all life, a dragon king, and cities cast underground. Only scraps of the record survive, so treat this chapter like a puzzle with a few pieces missing. There are no exact dates, and the order used here is just a sensible arrangement, not an official timeline. [?]',
      more: [
        'Phrases like "it is said" or "is thought to", or a [?] mark, mean the game deliberately leaves the answer open.',
      ],
    },
    {
      title: 'When all life was one',
      text: 'It is said that all life was once blended together in a single source called the {Crucible|crucible}, the earliest form of the Erdtree. Back then, people with scales, feathers or horns were actually thought to be blessed by the gods. In the age that followed, opinion flipped: the same traits were seen as unclean. This matters for the fate of the {Omen|omen}, people born with horns and seen as cursed.',
      more: [
        'How the Crucible became a tree is never explained. [?]',
      ],
      action: ['Stir life together', 'Separate it again'],
    },
    {
      title: 'The dragon king who waits',
      text: 'Long before Marika, the ruler of the world is said to have been a dragon: {Placidusax|placidusax}. He is called the {Elden Lord|elden lord} of an age before the Erdtree, so the title is older than Marika\'s kingdom. An Elden Lord reigns as the consort of a god, but the god of Placidusax left, and he has been waiting ever since. Meanwhile his home, Farum Azula, is slowly crumbling away.',
      more: [
        'Who his god was, and why they left, is never explained. [?]',
        '||The Tarnished will reach Farum Azula in Chapter 6. There you can find Placidusax in the heart of a storm beyond time, and fight him. To the very end, his god never returns.||',
      ],
    },
    {
      title: 'A star from the sky',
      text: 'It is said that the {Greater Will|greater will}, a cosmic power from beyond the world, sent a golden star down to it. ||Inside was the creature that would become the {Elden Ring|elden ring}: the {Elden Beast|elden beast}.|| Within the game world this is told as a legend, not as an eyewitness account. Exactly when the star fell, compared with the age of dragons, is also unclear. [?]',
      more: [
        'The Elden Ring was not made by people. It came from outside, along with someone else\'s will.',
      ],
      action: ['Drop the star', 'Replay'],
    },
    {
      title: 'Buried cities and a lost queen',
      text: 'Not everyone bowed down. One people offended the Greater Will so badly that they were cast underground, far from the real sky. There was also a queen who led the hunters of gods, and what finally became of her is unknown. Much of both stories is still a mystery, but their traces will turn up again in later chapters. Pick a story to see who once stood in defiance.',
    },
    {
      title: 'Quick check',
      text: 'This world was already old before Marika took the throne. There was an age when all life is said to have been one, a dragon king abandoned by his god, and a legend of a golden star from the sky. See what you remember with these five questions. Coming next: the woman who changed everything (Chapter 2).',
      quiz: [
        { q: 'What is the Crucible?', options: ['A city of dragons', 'The primordial source of life', 'A royal sword'],
          why: 'It is said that all forms of life were once blended together there. It is also called the earliest form of the Erdtree.' },
        { q: 'Who is said to have ruled before the age of the Erdtree?', options: ['Placidusax', 'Godrick', 'Melina'],
          why: 'This dragon king is called the Elden Lord of an age before the Erdtree. So the title is older than Marika\'s kingdom.' },
        { q: 'Why does so much of this era come with "it is said"?', options: ['Because it is all lies', 'Because it has not happened yet', 'Because the record is incomplete'],
          why: 'Only scraps survive, and the game deliberately leaves some questions without a firm answer.' },
        { q: 'In the age of the Crucible, how were people with horns seen?', options: ['As cursed', 'As blessed by the gods', 'As descendants of giants'],
          why: 'Scales, feathers and horns were once taken as a good sign. Opinion only flipped in the age of the Erdtree, and the Omen paid the price.' },
        { q: 'What happened to the Nox after they offended the Greater Will?', options: ['They were banished underground', 'They were turned into dragons', 'They were sent to Farum Azula'],
          why: 'There they live in the Eternal Cities, far from the real sky. A false night sky lights their cities.' },
      ],
    },
  ],
};
