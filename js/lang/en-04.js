// Chapter 4, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  shattering: 'The Shattering: the breaking of the Elden Ring and the war that followed.',
  haligtree: 'Haligtree: the tree Miquella grew as a refuge for the outcast.',
});
LANGS.en.content[4] = {
  items: {
    'ch4-Godrick': { name: 'Godrick', role: 'The one who grafts', detail: [
      'A distant descendant of Marika and Godfrey. His divine blood has run thin, and he is looked down on for it.',
      'During the war he fled the capital by hiding among the women. He then insulted Malenia, lost badly, and begged for mercy.',
      'Feeling weak, he began grafting other people\'s limbs onto his own body. Many of his victims are Tarnished caught by his soldiers.',
    ], facts: [['Territory', 'Stormveil'], ['Appears in', 'Chapter 5']] },
    'ch4-Radahn': { name: 'Radahn', role: 'The general who holds back the stars', detail: [
      'Son of Radagon and Rennala, he idolized Godfrey, the first Elden Lord, from a young age.',
      'He studied gravity magic so his scrawny horse, Leonard, could still carry his huge body.',
      'With that magic he halted the stars and saved the town of Sellia. Remember this: ||while the stars stand still, so does Ranni\'s fate (Chapter 5).||',
    ], facts: [['Territory', 'Caelid'], ['Army', 'Redmanes']] },
    'ch4-Malenia': { name: 'Malenia', role: 'The swordswoman who carries the rot', detail: [
      'Miquella\'s twin and his sworn blade. She has spent her whole life fighting the {Scarlet Rot|scarlet rot} in her body.',
      'The rot cost her several limbs, so she fights with a false arm and legs. Miquella made her a golden needle to hold the disease back.',
      'She says she has never known defeat. Her greatest battle comes two slides from now.',
    ], facts: [['Territory', 'Haligtree'], ['Army', 'Cleanrot Knights']] },
    'ch4-Rykard': { name: 'Rykard', role: 'The judge who rebelled', detail: [
      'Son of Radagon and Rennala. He was once a ruthless judge of the realm who commanded the torturers of heretics.',
      'After the Ring shattered, he was disgusted that the gods let the demigods squabble over scraps of power. So he declared war on the Erdtree.',
      '||For the power to fight the gods, he let a giant serpent devour him and became one with it. His ideals then decayed into gluttony, and his army deserted him.||',
    ], facts: [['Territory', 'Mt. Gelmir'], ['Base', 'Volcano Manor']] },
    'ch4-Morgott': { name: 'Morgott', role: '||The king in hiding||', detail: [
      '||An Omen son of Marika and Godfrey. He was locked away for his horns, yet he is the most devoted protector the capital and the Erdtree have.||',
      '||Since an Omen would never be accepted as king, he rules while hiding who he is. Under the name Margit, he kills champions who come for the throne.||',
    ], facts: [['Territory', 'Leyndell'], ['Alias', '||Margit||']] },
    'ch4-Mohg': { name: 'Mohg', role: '||The lord of blood||', detail: [
      '||Morgott\'s twin, also an Omen. While Morgott rejected his cursed blood, Mohg embraced it.||',
      '||Deep underground he met the Formless Mother, a god from beyond the world who let his blood burst into flame. From there he built a secret dynasty.||',
      '||He needed a god for that dynasty. His target was Miquella, as you will see on slide 6.||',
    ], facts: [['Territory', '||Mohgwyn Palace||']] },
  },
  slides: [
    {
      title: 'The queen breaks her own law',
      text: 'After Godwyn\'s death, Marika shattered the {Elden Ring|elden ring}. The keeper of the world\'s law was the very one who broke it. This event and the war that came after it are known as {the Shattering|shattering}. Why did she do it? Some read it as grief, others as rebellion against the {Greater Will|greater will}. The game never settles on one answer. [?]',
      more: [
        '||Radagon tried to repair it with the same hammer, and failed.||',
      ],
      action: ['Swing the hammer', 'Try to repair it'],
    },
    {
      title: 'A prison inside the tree',
      text: 'As punishment, Marika was locked away inside the {Erdtree|erdtree}. It is thought that the Greater Will punished her, since she broke the law entrusted to her. [?] Thorns seal the way into the tree, so no one can get in to see her. The world carries on with no queen, no king, and a broken law.',
      more: [
        'Anyone who hopes to become {Elden Lord|elden lord} is stopped at those thorns.',
        '||Radagon is imprisoned too, because the two share one body.||',
      ],
    },
    {
      title: 'Who holds what?',
      text: 'When the Elden Ring broke, most of its largest shards, the {Great Runes|great rune}, fell to the {demigods|demigod}, Marika\'s extended family. Their power also brought out the worst in them. Each demigod has a territory and their own reasons to fight. Get to know them first, because they are about to go to war with one another. Click to meet each one.',
      more: [
        '||Rennala also holds a Great Rune, but of a different kind. It sits inside the amber egg Radagon gave her and is tied to rebirth. Ranni threw hers away.||',
        'Miquella is covered in Chapter 8.',
      ],
    },
    {
      title: 'A war nobody won',
      text: 'The demigods turned on one another, and alliances were made, then broken. The capital was attacked twice but held. Mt. Gelmir became a battlefield remembered as the most appalling of the whole war. Nobody won. Since no demigod managed to become {Elden Lord|elden lord}, the Greater Will abandoned them.',
      more: [
        'Who attacked the capital first is unclear, but another grafter named Godefroy was captured in that defense. The second attack is said to have involved Radahn\'s army. [?]',
        '||The one who defended the capital was Morgott, under the name Margit.||',
        'At Mt. Gelmir, the capital\'s army reportedly stormed Rykard\'s stronghold. [?]',
      ],
    },
    {
      title: 'Malenia against Radahn',
      text: 'The two strongest fighters met in Caelid, Radahn\'s territory. It ended in a draw, but Malenia unleashed the {Scarlet Rot|scarlet rot} and the whole region rotted. Radahn survived but lost his mind, and now roams the dunes of Caelid like a beast. Malenia fell unconscious and was carried home by one of her knights, Finlay.',
      more: [
        'Finlay brought her all the way to the Haligtree, Miquella\'s tree. Malenia still waits there for her brother, while the rot spreads into the tree as well.',
        'Why did they fight? The base game never explains it. ||Chapter 8 offers a strong hint: Miquella wanted Radahn. [?]||',
      ],
      action: ['Let it bloom', 'Before the war'],
    },
    {
      title: 'A missing brother and a call home',
      text: 'Miquella, Malenia\'s twin, grew the {Haligtree|haligtree} with his own blood. He hoped it would become a new Erdtree, a refuge for the persecuted. ||He slept inside it until Mohg carried him off.|| Meanwhile, none of the demigods had managed to take the throne. So the light of {Grace|grace} began calling the exiles once more: the {Tarnished|tarnished}.',
      more: [
        '||Mohg wanted to raise Miquella to godhood and rule beside him, but Miquella never answered. Chapter 8 will turn this story on its head.||',
        'Even Tarnished who had died in exile were brought back to life to seek the shards of the Ring.',
      ],
    },
    {
      title: 'Quick check',
      text: 'The world is stuck: no winner, no king, and its law still broken. The demigods have failed, so the exiles are being called home. Now it is your turn.',
      quiz: [
        { q: 'Who shattered the Elden Ring?', options: ['Malenia', 'Marika', 'Godrick'], why: 'She did it after Godwyn\'s death, even though she was the keeper of the world\'s law.' },
        { q: 'Why did Caelid rot?', options: ['Malenia unleashed the Scarlet Rot', 'A volcano erupted', 'A dragon cursed it'], why: 'It happened during her battle with Radahn. The fight was a draw, but the whole region paid for it.' },
        { q: 'Who won the war?', options: ['Radahn', 'Morgott', 'Nobody'], why: 'The demigods turned on one another, alliances were made and broken, and the world was left without a king.' },
        { q: 'Why did the Greater Will abandon the demigods?', options: ['None of them became Elden Lord', 'They burned the Erdtree', 'They threw away all the Great Runes'], why: 'They held the Elden Ring\'s largest shards, yet their war ended in deadlock. After that, it was the Tarnished who were called home.' },
        { q: 'Why did Miquella grow the Haligtree?', options: ['As a prison for Marika', 'As a refuge for the persecuted', 'As a fortress for attacking Radahn'], why: 'He grew it with his own blood and hoped it would become a new Erdtree.' },
      ],
    },
  ],
};
