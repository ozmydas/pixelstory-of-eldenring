// Chapter 7, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  'mending rune': 'Mending Rune: an extra rune that changes the rules when the Elden Ring is repaired.',
});
LANGS.en.content[7] = {
  items: {
    'Age of Fracture': { name: 'Age of Fracture', role: 'A simple repair', detail: [
      'You become Elden Lord and piece the Ring back together with nothing added. The world moves on, cracks and all.',
      'The Golden Order is thought to return more or less as it was. Its old problems, like the fate of the outcasts, seem to be left unsolved. [?]',
    ], facts: [['Requires', 'No special side story'], ['Tone', 'Enduring']] },
    'Age of Order': { name: 'Age of Order', role: 'Perfect rules', detail: [
      'Goldmask is a Tarnished scholar who almost never speaks. His follower, Brother Corhyn, writes down his thinking. He is the one you helped in Chapter 2 with Radagon\'s secret.',
      'Goldmask decides the real problem is gods who keep changing their minds. His rune creates an order that no god\'s will can disturb.',
      'Goldmask dies after completing his rune. You take it from his body.',
    ], facts: [['Requires', 'Goldmask and Corhyn\'s story'], ['Tone', 'Orderly, cold']] },
    'Age of the Duskborn': { name: 'Age of the Duskborn', role: 'Death returns', detail: [
      'Fia is the defender of the risen dead from Chapter 3. She joins the two halves of the mark of death, Godwyn\'s and Ranni\'s, then lies beside Godwyn\'s body until this rune is born.',
      'The rune puts death back into the order. The risen dead are thought to gain a place in the new world. [?]',
    ], facts: [['Requires', 'Fia\'s story'], ['Tone', 'Somber, accepting']] },
    'Blessing of Despair': { name: 'Blessing of Despair', role: 'Everyone equally cursed', detail: [
      'The Dung Eater is a serial killer jailed beneath the capital. He defiles his victims\' bodies so their souls cannot return to the Erdtree and stay cursed forever.',
      'He wants that curse to fall on every generation to come. If everyone is cursed, no one is looked down on anymore. His rune is born from his own body, at the cost of his life.',
    ], facts: [['Requires', 'The Dung Eater\'s story'], ['Tone', 'Bleak']] },
    'Age of the Stars': { name: 'Age of the Stars', role: 'Leaving with the moon', detail: [
      'Ranni replaces Marika as goddess, ends the Golden Order, and takes her own order far away from the world. You become her consort and join her on a thousand-year journey.',
      'Ranni wants that order so distant that no one can see it, feel it or put faith in it. This is read as freedom: the people of the Lands Between choose their own path, without the Greater Will ruling over them. [?]',
      'The translation of her dialogue is debated, so its meaning can be read in different ways. [?]',
    ], facts: [['Requires', 'Ranni\'s story'], ['Tone', 'Quiet, free']] },
    'Lord of Frenzied Flame': { name: 'Lord of Frenzied Flame', role: 'Burn it all', detail: [
      'You become the lord of the flame of frenzy. Every difference, every pain and every life is melted away by fire.',
      'The Three Fingers never speak directly. According to Hyetta, the woman who interprets their message, all life was once one, and its splitting apart was the Greater Will\'s mistake. That is why everything must be melted back together.',
      'If Melina is still alive, she vows to hunt you down.',
    ], facts: [['Requires', 'Accepting the Three Fingers'], ['Tone', 'Destruction']] },
  },
  slides: [
    {
      title: 'No official answer',
      text: 'Your final opponent has fallen, and the fate of the {Elden Ring|elden ring} is in your hands. This story has six endings: four repair the Ring, each in its own way, one leaves it behind, and one burns everything. The game never names any of them as the official one. What differs is your answer: what kind of world is worth building?',
      more: [
        'Three of the four endings that repair the Ring use a {Mending Rune|mending rune} from a side story.',
      ],
    },
    {
      title: 'Choose a door',
      text: 'Behind these six doors are six futures for the Lands Between. One ending needs no special story. The other five open only if you follow the path of a certain character: Goldmask, Fia, Dung Eater, Ranni, or the Three Fingers. Behind each door you can see what happens, what it requires, and what mood it leaves. Everything inside is a spoiler. Open the doors one by one.',
    },
    {
      title: 'So what is the real difference?',
      text: 'Every ending answers the same question: what was wrong with the old world? Some blame the gods, some blame the rules, and one wants to wipe everything away. Because the answers differ, the world that follows differs too. This is our own reading, not an official explanation, so you are free to disagree. [?]',
      more: [
        'Fracture: it only needed a leader. Order: the gods were too fickle. Duskborn: death should never have been cast out. [?]',
        'Despair: the problem is dividing people into pure and unclean. Stars: the gods were too close to people. Frenzied Flame: life itself is seen as the mistake. [?]',
      ],
      ask: 'Which one would you choose?',
      reply: 'Your choice makes sense. The others have their reasons too.',
    },
    {
      title: 'A choice that can lock you in',
      text: 'Once you accept the {Frenzied Flame|frenzied flame}, every other ending is shut out. But there is one way to undo it: a needle made by Miquella, used in Placidusax\'s arena. When the flame is gone, the other endings open up again, and you can never take it back. Think carefully before you accept it, because the needle only comes from a long side story.',
      more: [
        'How to get the needle: help Millicent, a young woman fighting the Scarlet Rot who shares Malenia\'s blood, until her story ends, and take the golden needle she leaves behind. Then defeat Malenia at the Haligtree and use the needle on the flower in her arena.',
        'Ranni\'s ending is chosen through her summon sign after the final battle.',
      ],
      action: ['Accept the flame', 'Use the needle'],
    },
    {
      title: 'Quick check',
      text: 'The main story ends here. You now know why the Erdtree was burned, who was waiting inside it, and six ways this world can go on. But one name is still unexplained: Miquella, maker of the needle that can drive the flame of frenzy away. His story waits in the next chapter. Before you go there, answer these five questions.',
      quiz: [
        { q: 'Which ending is the official one?', options: ['Age of Fracture', 'Age of the Stars', 'None of them'],
          why: 'The game never names any of the six as official. The choice is left to you.' },
        { q: 'Whose rune brings death back into the order?', options: ['Fia\'s', 'Goldmask\'s', 'Gideon\'s'],
          why: 'She joins the two halves of the mark of death, then lies beside Godwyn\'s body until the rune is born. The result is the Age of the Duskborn.' },
        { q: 'Which ending locks out the others?', options: ['Age of Order', 'Lord of Frenzied Flame', 'Age of Fracture'],
          why: 'Once you accept the flame of frenzy, every other ending is shut out. Only the needle made by Miquella can undo that.' },
        { q: 'How many endings use a Mending Rune?', options: ['One', 'All six', 'Three'],
          why: 'Age of Order, Age of the Duskborn and Blessing of Despair each use a rune from a side story. Age of Fracture repairs the Ring with nothing added.' },
        { q: 'Which ending needs no special side story?', options: ['Age of Fracture', 'Age of the Stars', 'Blessing of Despair'],
          why: 'You simply become Elden Lord and piece the Ring back together. The other five open only if you follow a certain character\'s path.' },
      ],
    },
  ],
};
