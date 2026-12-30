// Chapter 8, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  miquella: 'Miquella: son of Marika and Radagon, twin of Malenia||, able to make people love him||.',
  'land of shadow': 'Land of Shadow: a land hidden away by Marika, where the DLC takes place.',
  hornsent: 'Hornsent: a horned people who once ruled the Land of Shadow and held horns sacred.',
  messmer: '||Messmer: a son Marika kept hidden, leader of the war of fire in the Land of Shadow.||',
  'st trina': 'St. Trina: ||the other side of Miquella, which he left behind||, associated with sleep and purple flowers.',
  metyr: '||Metyr: mother of the Two Fingers, an abandoned daughter of the Greater Will.||',
});
LANGS.en.content[8] = {
  items: {
    'Mata Hornsent': { name: 'Eyes of the Hornsent', role: 'Victims', detail: [
      '||To them, Messmer is the butcher who burned their homes.||',
      '||They also feel betrayed by Marika. But they are not blameless: they are the ones who tortured the shamans.||',
    ], facts: [['Flame color', 'Red']] },
    'Mata pasukan Messmer': { name: 'Eyes of Messmer\'s army', role: 'Soldiers', detail: [
      '||They carried out the queen\'s orders, then were trapped in this hidden land as well.||',
      '||Some rebelled after learning about the serpent inside Messmer. They were led by Andreas and his son Huw, whom Messmer once saw as a brother-in-arms. They were locked away in an underground tomb.||',
    ], facts: [['Flame color', 'Gray']] },
    'Mata Marika': { name: 'Eyes of Marika', role: 'Mother and victim', detail: [
      '||What is clear: the Hornsent tortured her people, and she ordered Messmer to wipe them out.||',
      '||Why did she then hide her son away? The game\'s English text says it was fear, even though the serpent inside Messmer was already sealed. The Japanese text gives no reason, and Marika herself never explains. [?]||',
    ], facts: [['Flame color', 'Dim gold']] },
    'Leda': { name: 'Leda', role: 'The most loyal knight', detail: [
      'Leader of the group and the last of the Needle Knights, Miquella\'s own order. ||The others are gone, cut down by Leda\'s own sword.||',
      '||Even without the charm she still believes, then begins to suspect and hunt her own companions, above all Hornsent and Ansbach.||',
      '||In the end she sees you as a threat to Miquella and fights you. She dies still hoping he will make the world gentler.||',
    ], facts: [['Lantern color', 'Pale blue']] },
    'Ansbach': { name: 'Ansbach', role: 'Longtime follower of Mohg', detail: [
      'Once a feared commander in Mohg\'s army. ||He challenged Miquella to free his lord, but lost and fell under the charm himself.||',
      '||With the charm gone, he realizes Mohg\'s body will be used for Miquella\'s plan. He wants to restore his lord\'s dignity.||',
      '||If he survives Leda, he fights by your side until the final battle, and dies there.||',
    ], facts: [['Lantern color', 'Red']] },
    'Hornsent': { name: 'Hornsent', role: 'Seeker of revenge', detail: [
      'Known only by the name of his people. ||His wife and child are gone, and his people were burned in Messmer\'s war of fire.||',
      '||His target is Messmer, not a new god. He followed Miquella because he was promised redemption for his people.||',
      '||Even Messmer\'s death does not satisfy him. His hatred turns to Marika and all her offspring.||',
    ], facts: [['Lantern color', 'Orange']] },
    'Thiollier': { name: 'Thiollier', role: 'Devotee of St. Trina', detail: [
      'A lonely poison expert who thinks of himself as useless. ||Only once did St. Trina give him gentle sleep, and he has longed for it ever since.||',
      '||He chooses the discarded Trina, not Miquella. At first he refuses to believe you when you tell him Trina wants Miquella killed.||',
      '||In the end he accepts her message and can help you fight Miquella.||',
    ], facts: [['Lantern color', 'Purple']] },
  },
  slides: [
    {
      title: 'The arm from the cocoon',
      text: '||In Mohg\'s palace, {Miquella|miquella} is not truly gone.|| The one who invites you in is Leda, a knight who follows Miquella and wants to catch up with her lord, together with her companions. Touching the cocoon takes you to the {Land of Shadow|land of shadow}, a place hidden from the world. This is a side story and does not continue from any of the endings.',
      more: [
        'This story takes place after ||Radahn and Mohg|| are defeated.',
        '||It turns out Mohg was not the mastermind. According to Ansbach, who once served Mohg, Miquella charmed him and used him to enter this land.||',
        'The land lies beneath the Scadutree, the shadow of the Erdtree.',
      ],
      action: ['Touch the cocoon', 'Step back'],
    },
    {
      title: 'Where the queen came from',
      text: '||Marika came from a small village of shamans. Her people were tortured by the {Hornsent|hornsent}, the rulers of this land, in their jar rituals: people were cut up and stuffed into jars. Marika escaped that fate, though we are never told how, and later became a goddess. This casts things in a new light: the founder of the Golden Order was once a victim.||',
      more: [
        '||The shamans were chosen because their flesh was believed to meld easily with that of others.||',
        '||She became a goddess at the Gate of Divinity, a sacred gate at the top of the Hornsent\'s tower. The Hornsent saw it as a betrayal. Exactly how she gained divine power is never explained. [?]||',
        '||She once returned to bathe her village in healing golden light, though no one was left to heal.||',
        '||The shamans are thought to be part of the Numen mentioned in Chapter 2. The game does not explain the connection. [?]||',
      ],
    },
    {
      title: 'The hidden child',
      text: '||{Messmer|messmer}, a son of Marika, led a war of fire against the Hornsent on his own mother\'s orders. She also hid him away along with the entire land. Though abandoned, he stays loyal and keeps carrying out that old order, until you fight him in his fortress, the Shadow Keep. Each side sees this war through different eyes.||',
      more: [
        '||An evil serpent lives inside him. Marika sealed it by replacing one of his eyes. Messmer himself hates his own flame.||',
        '||The war was never told of outside, and Messmer\'s name is thought to have been erased from history on purpose. [?]||',
        '||As he dies he curses his mother. It is thought that only then does he accept that she abandoned him. [?]||',
        '||His younger sister, who had visions of fire, is thought to be Melina. [?]||',
      ],
    },
    {
      title: 'What he left behind',
      text: 'Miquella wants to become a god of compassion. To do that, he has to let go of everything tying him to his old self. Along his path he left crosses, and at each one he cast away a part of himself. ||He gave up his body, his doubts, his fears, and even his love. The closer he comes to godhood, the less of him remains.||',
      more: [
        '||The love he cast away is {St. Trina|st trina}, his other side. Trina still loves him even so. That is why she makes a painful request: kill Miquella as an act of mercy, because godhood would be his prison.||',
        'The question is: ||can he still create a compassionate world after throwing love away?||',
      ],
      action: ['Leave a part behind', 'Pick it up again'],
    },
    {
      title: 'The broken charm',
      text: 'Miquella\'s followers come from very different backgrounds: a knight, a former commander in Mohg\'s army, a Hornsent, and an expert in poisons. Even so, they seem to get along. ||It turns out that was his charm at work. When Miquella discarded his {Great Rune|great rune}, the charm faded and their friendship cracked. Now each of them is back to chasing their own desires.||',
    },
    {
      title: 'Mother of fingers',
      text: '||{Metyr|metyr} is the mother of all Two Fingers and a daughter of the {Greater Will|greater will}. Broken and abandoned, she still waits for a message that never comes. The one who leads you to her is Count Ymir, a sorcerer and priest who studies the fingers. This meeting matters, because Metyr\'s children are the fingers that once guided Marika.||',
      more: [
        '||Ymir says Marika and the fingers that guided her were flawed from the start, because the mother of fingers is herself broken.||',
        '||Ymir has his own agenda, so his account should be doubted: he wants to replace Metyr as the mother of fingers. Once she is defeated, he tries to take her place and fails.||',
        '||Metyr herself has received no message for a long time. This leads to a theory: the Two Fingers guided Marika without any real message, and some of the "divine will" in the main story was only an empty echo. [?]||',
      ],
    },
    {
      title: 'A god and his consort',
      text: '||At the summit of Enir-Ilim, the sacred tower of the Hornsent, Miquella returns as a god alongside Radahn, whose soul has been placed in Mohg\'s body. You already defeated Radahn and Mohg in the main story, so without knowing it, you helped clear his path. Now you stop Miquella and Radahn, and the age of compassion he promised never comes to be.||',
      more: [
        '||Miquella says there was a vow between them. Whether Radahn ever agreed is never confirmed. [?]||',
        '||The armor of Radahn\'s youth reveals a whisper at Aeonia, where he fought Malenia: Miquella was waiting for him as his consort. The Japanese text makes clear that Malenia was the one whispering. For that reason, Malenia\'s attack is thought to have been part of Miquella\'s plan. [?]||',
        '||Why stop him? Miquella can force anyone to love him. It is thought that this would mean peace without choice. [?]||',
        '||Whether you saved the world or snuffed out its hope is for you to judge.||',
      ],
    },
    {
      title: 'The whole story in one line',
      text: 'These nine symbols sum up the whole story, from the primeval age to the end of your journey. Seen in order, they show how this world was built, how it broke, and how it called the Tarnished back. The order of some of the oldest events is uncertain. Each symbol is explained in the Notes. Play the timeline to see the journey from Chapter 1 to now.',
      more: [
        '1. Primeval age: the Crucible, the dragon king, the golden star (order uncertain [?])',
        '2. ||Marika leaves her village and becomes a goddess||',
        '3. Age of the Erdtree: death is locked away, the war with the giants, ||Messmer\'s war of fire|| (order uncertain [?])',
        '4. Godfrey is banished, Radagon rises',
        '5. Night of the Black Knives',
        '6. The Shattering',
        '7. The Tarnished return',
        '8. ||Land of Shadow (side story)||',
        '9. ||The Erdtree burns, six possible endings||',
      ],
      action: ['Play the timeline', 'Replay'],
    },
    {
      title: 'One last check',
      text: 'You have reached the end of the story, from the primeval age to the Land of Shadow. Thank you for following it this far. There are five final questions to test what you remember from this chapter. If something has slipped your mind, just go back to an earlier slide. All of them contain DLC spoilers, so feel free to skip them.',
      quiz: [
        { q: '||Who really planned the "abduction" of Miquella?||', options: ['Malenia', 'Miquella himself', 'Rykard'],
          why: '||According to Ansbach, who once served Mohg, Miquella charmed Mohg and used him to enter the Land of Shadow. So Mohg was not the mastermind.||' },
        { q: '||Who is St. Trina?||', options: ['The other side of Miquella', 'Radahn\'s mother', 'Queen of the Hornsent'],
          why: '||Trina is the love Miquella cast away to become a god. Even so, she still loves him.||' },
        { q: '||Did Radahn agree to become Miquella\'s consort?||', options: ['Yes, he agreed', 'No, he refused', 'Not certain'],
          why: '||Miquella says there was a vow between them. But Radahn\'s own agreement is never confirmed.||' },
        { q: '||Who led the war of fire against the Hornsent?||', options: ['Leda', 'Messmer', 'Count Ymir'],
          why: '||This son of Marika was following his own mother\'s orders. She then hid him away along with the entire land.||' },
        { q: '||Why do Miquella\'s followers stop getting along?||', options: ['Miquella\'s charm faded', 'Leda disbanded them', 'Messmer turned them against each other'],
          why: '||Its hold broke when Miquella discarded his Great Rune. After that, each of them went back to chasing their own desires.||' },
      ],
    },
  ],
};
