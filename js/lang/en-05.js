// Chapter 5, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  'finger maiden': 'Finger Maiden: a companion who helps a Tarnished turn runes into strength.',
  melina: 'Melina: a young woman without a body who travels with the Tarnished to the Erdtree.',
  torrent: 'Torrent: the spirit steed the Tarnished rides.',
  'roundtable hold': 'Roundtable Hold: neutral ground for the Tarnished, outside the Lands Between.',
  morgott: '||Morgott: Marika\'s Omen son, who secretly rules and defends Leyndell.||',
});
LANGS.en.content[5] = {
  items: {
    'ch5-accept': { name: 'Accept', role: 'The accord begins', detail: [
      'Runes are fragments of power taken from your enemies. Melina turns them into your strength, a task a finger maiden would normally do.',
      'You also receive a whistle to call Torrent.',
    ], facts: [['You get', 'Strength and Torrent'], ['Melina gets', 'Passage to the Erdtree']] },
    'ch5-ask': { name: 'Ask first', role: 'Who are you?', detail: [
      'For now she does not say much. Later on, she admits she has forgotten the purpose her mother once gave her.',
      'What she does remember: she was born at the foot of the Erdtree, and her mother is inside it.',
    ], facts: [['Form', 'A spirit without a body'], ['Seeking', 'The purpose her mother gave her']] },
    'ch5-stormveil': { name: 'Stormveil', role: 'The storm castle', detail: [
      'On the road to the castle, a horned man named Margit blocks your way. He wants to crush the ambition of anyone who seeks the throne. ||He does not serve Godrick. Who he really is comes out in Leyndell.||',
      'Inside is Godrick, the grafter from Chapter 4. Defeating him gives you a Great Rune, usually your first.',
    ], facts: [['Target', 'Godrick']] },
    'ch5-raya-lucaria': { name: 'Raya Lucaria', role: 'The academy of sorcery', detail: [
      '||Rennala has lived in grief ever since Radagon left her, cradling the egg he gave her.||',
      '||Her students decided a heartbroken queen was unfit to lead, and locked her in the academy library.||',
      '||The egg holds a Great Rune she uses to give her young students new births, though they never turn out right. You claim the rune, but Rennala does not die.||',
    ], facts: [['Target', '||Rennala||']] },
    'ch5-caelid': { name: 'Caelid', role: 'A festival of war', detail: [
      '||Radahn has been out of his mind since the battle with Malenia. His soldiers hold a festival of combat so their general can die with honor, and you join the fight.||',
      '||Once he dies, the stars he held back move again. One falls on Limgrave and opens the way to Nokron, the underground city from Chapter 1. Ranni\'s fate starts moving too.||',
    ], facts: [['Target', '||Radahn||']] },
    'ch5-volcano': { name: 'Volcano Manor', role: 'A house of rebels', detail: [
      '||Tanith, the lady of the house, invites you to hunt fellow Tarnished as an act of defiance against the Erdtree. The best hunters are promised a meeting with her lord, Rykard.||',
      '||The secret: Rykard has become one with a giant serpent, and those champions are fed to him. The weapon to use against him is a spear said to have once been used to hunt a giant serpent that could not die. [?]||',
    ], facts: [['Target', '||Rykard||']] },
    'ch5-moon': { name: 'Ranni\'s Rise', role: 'Where Ranni\'s side story starts', detail: [
      '||Ranni asks you to find a hidden blade in Nokron, a rare weapon that can harm the Two Fingers. Nokron lies under Limgrave: after Radahn falls, a falling star leaves a crater that is the way down. That is the city the picture shows when you pick this route.||',
      '||Ranni uses it to kill her own Two Fingers. Why: as an {Empyrean|empyrean}, she was chosen to be a tool of the Two Fingers and the Greater Will. Casting off her body was not enough to be free, and while those Fingers live she cannot shape an age of her own. The price is high: Blaidd is the shadow the Two Fingers gave her, made to turn on her if she disobeys. He refuses, but finally goes mad and dies.||',
      '||After that you can pledge yourself to her, which unlocks one of the endings.||',
    ], facts: [['Related', 'Chapter 7']] },
  },
  slides: [
    {
      title: 'Waking in a strange land',
      text: 'You, a {Tarnished|tarnished} of no renown, arrive in Limgrave. You have no army, only the light of {Grace|grace} to guide you. A Tarnished is usually accompanied by a guide called a {Finger Maiden|finger maiden}, but you do not have one. On paper, the goal is simple: collect {Great Runes|great rune}, enter the Erdtree, become {Elden Lord|elden lord}.',
      more: [
        'At the start of your journey you find a maiden who is already dead. She is thought to be the one meant to guide you. [?]',
      ],
    },
    {
      title: 'A traveling companion',
      text: '{Melina|melina}\'s body was once burned, so now she is only a spirit. She offers you an accord: she helps you, and you take her to the Erdtree. She has forgotten the purpose her mother gave her, and hopes to find it there. She also gives you {Torrent|torrent}, a loyal spirit steed. According to Melina, it was Torrent himself who chose you.',
      more: [
        '||Her mother is thought to be Marika. [?]||',
      ],
    },
    {
      title: 'Where throne seekers gather',
      text: '{Roundtable Hold|roundtable hold} is where the Tarnished meet, and it lies outside the Lands Between. Melina is the one who first invites you. The {Two Fingers|two fingers} give guidance here through an old interpreter named Enia, because they cannot speak to you directly. By common agreement fighting is forbidden, but everyone has plans of their own.',
      more: [
        'After the first visit, you can travel there from the map.',
        'The leader is Gideon, a Tarnished who gathers information through spies and also wants to be Elden Lord. ||Remember his name for Chapter 6.||',
        'Some of the others have stories of their own that unlock endings: ||Fia, Brother Corhyn and the Dung Eater (Chapter 7).||',
      ],
    },
    {
      title: 'Choose your route',
      text: 'Your big goal is Leyndell, the capital at the foot of the Erdtree. You only need two {Great Runes|great rune} to enter it, not all of them. There is no required order, so you are free to choose which region to visit first. Each place has its own ruler and its own story. Click your destination.',
    },
    {
      title: 'The king behind the mask',
      text: 'Two Great Runes open the way into Leyndell, the capital that held out through the war. The throne there is guarded by ||{Morgott|morgott}, who is also Margit||. He defends a tree that never accepted him. ||Born with horns, he was locked away as a child. Even so, he still loves the Erdtree and calls the other demigods traitors.||',
      more: [
        '||He uses the name Margit because the people would never accept an Omen as king. Almost no one knows who really rules them.||',
        '||After losing, he warns you: the Erdtree will reject you, just as it once rejected him.||',
      ],
      action: ['⚠ Remove the mask', 'Put it back'],
    },
    {
      title: 'The door that refuses',
      text: 'You won, yet the {Erdtree|erdtree} stays shut. Thorns block the entrance and turn everyone away, you included. The thorns are said to have been there ever since the Elden Ring was shattered. [?] Two Great Runes, one fallen king, and the answer is still no. The old rules turn out to be a dead end, but Melina knows another way.',
      more: [
        '||The other way Melina knows is considered the greatest of sins.||',
      ],
      action: ['Push the thorns', 'Step back'],
    },
    {
      title: 'Quick check',
      text: 'You followed all the rules, yet the way into the Erdtree still turned you away. The proper path has run out. Only the forbidden one is left, and it awaits you in Chapter 6.',
      quiz: [
        { q: 'What does a Finger Maiden do?', options: ['Guards the entrance to the Erdtree', 'Leads Roundtable Hold', 'Helps a Tarnished turn runes into strength'], why: 'You have no such companion, so Melina takes over the task.' },
        { q: 'What does Melina want?', options: ['To be taken to the Erdtree', 'To become queen', 'To go home to Caelid'], why: 'She has forgotten the purpose her mother gave her, and hopes to find it there.' },
        { q: 'Why do the Two Fingers use Enia as an interpreter?', options: ['Enia leads the Tarnished', 'They cannot speak to you directly', 'They live inside the Erdtree'], why: 'All their guidance at Roundtable Hold reaches you through this old woman.' },
        { q: 'How many Great Runes does it take to enter Leyndell?', options: ['One', 'Two', 'All of them'], why: 'You do not have to defeat everyone who holds one, and you are free to choose which region to visit first.' },
        { q: 'What is blocking the way into the Erdtree?', options: ['Ice', 'An army of giants', 'Thorns'], why: 'Everyone is turned away there, even you after your victory in Leyndell. That is why another way is needed.' },
      ],
    },
  ],
};
