// Chapter 2, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  numen: 'Numen: Marika\'s people, said to have come from beyond the Lands Between. They are long-lived and few in number.',
  'golden order': 'Golden Order: the system of law and faith centered on the Erdtree and Marika.',
  'two fingers': 'Two Fingers: envoys shaped like two giant fingers. They convey the will of the Greater Will and choose the candidates for godhood.',
  godfrey: 'Godfrey: Marika\'s first Elden Lord, who led the war against the giants.',
  radagon: 'Radagon: a red-haired champion, husband of Rennala and later Marika\'s second husband.',
  rennala: 'Rennala: queen of Caria and head of the academy of sorcery in Liurnia.',
  'scarlet rot': 'Scarlet Rot: a spreading red decay that ruins living things.',
});
LANGS.en.content[2] = {
  items: {
    Maliketh: { name: 'Maliketh', role: 'Black Blade, keeper of death', detail: [
      'Marika\'s loyal servant and half-brother. He has the shape of a wolf-like beast. It is thought that the {Two Fingers|two fingers} gave him to Marika as a guardian while she was still a candidate for godhood. [?]',
      'He once defeated the Gloam-Eyed Queen from Chapter 1, who wielded a god-killing flame. He then sealed {Destined Death|destined death} inside his blade, which earned him the name Black Blade.',
      '||He was robbed: Ranni stole a shard of that death for the Night of the Black Knives. Maliketh then bound the rest of the seal to his own body.||',
      '||He then took the name Gurranq, a beast clergyman, and lives in the Bestial Sanctum in Caelid. There he asks you to bring him Deathroot, the roots of death that spread after that night (Chapter 3), so he can eat it.||',
      '||Why? It is thought to be guilt over the death that slipped past him. But however much he eats, the hunger never goes away. [?]||',
      '||You fight him in Farum Azula. When he falls, Destined Death is released, and the thorns sealing the Erdtree can finally burn away (Chapter 6).||',
    ], facts: [['Title', 'Black Blade'], ['Guards', 'Destined Death'], ['Featured in', 'Chapters 1, 3, 6']] },
    'Marika + Godfrey': { name: 'Marika + Godfrey', role: 'The golden line', detail: [
      'Godwyn, the widely admired golden son, becomes the victim in Chapter 3.',
      'The twins Morgott and Mohg were born {Omen|omen}. Omen babies usually have their horns cut off, and most die from it. Because the twins were royal, their horns were spared, but they were chained and hidden beneath the capital.',
      'Godrick, the ruler of Stormveil, is a distant descendant of this line.',
    ], facts: [['Children', 'Godwyn, Morgott, Mohg'], ['Featured in', 'Chapters 3, 4, 5']] },
    'Radagon + Rennala': { name: 'Radagon + Rennala', role: 'The line of the moon', detail: [
      'Radahn grew up to be a general, Rykard a judge of the realm, and Ranni was chosen as a candidate for godhood. It is Ranni who sets off the chaos in Chapter 3.',
      'When Radagon married Marika, all three became the queen\'s stepchildren and were counted as {demigods|demigod} too.',
    ], facts: [['Children', 'Radahn, Rykard, Ranni'], ['Featured in', 'Chapters 3, 4, 5']] },
    'Marika + Radagon': { name: 'Marika + Radagon', role: 'The cursed twins', detail: [
      'Marika and Radagon had twins: Miquella and Malenia. Both are {Empyreans|empyrean}, meaning candidates to replace Marika as god.',
      'But both were born cursed. Miquella stays in a child\'s body forever. Malenia has the {Scarlet Rot|scarlet rot}, a disease that rots her body from within.',
      'They look after each other. Malenia is the warrior who protects Miquella, while Miquella looks for a way to hold back Malenia\'s rot. He is thought to have wanted to escape his own curse too. [?]',
      '||Why cursed? Radagon and Marika turn out to be one and the same being, so the twins were born of a single person. Many read this as the source of their flaws. [?]||',
    ], facts: [['Children', 'Miquella, Malenia'], ['Featured in', 'Chapters 4, 8']] },
  },
  slides: [
    {
      title: 'From Numen to goddess',
      text: 'Marika is said to be one of the {Numen|numen}, a long-lived people who supposedly came from beyond the Lands Between. The {Two Fingers|two fingers}, envoys of the Greater Will, are thought to have chosen her as an {Empyrean|empyrean}, a candidate for godhood. [?] She then became a goddess and the vessel of the {Elden Ring|elden ring}, and founded the {Golden Order|golden order}. Her decisions drive almost the entire story.',
      more: [
        'As commonly read, the Two Fingers also gave her a loyal wolf-like servant, Maliketh. [?]',
        'Marika\'s past only comes to light in Chapter 8.',
      ],
    },
    {
      title: 'The queen\'s sword',
      text: 'Marika\'s first husband, {Godfrey|godfrey}, was a warrior who led the golden armies and became the first {Elden Lord|elden lord} of the age of the Erdtree. Their greatest enemy: the giants, whose fire was able to burn the {Erdtree|erdtree}. The giants lost in the end, but the flame in their forge could not be put out. So Marika cursed the one surviving giant to tend it forever.',
      more: [
        'Why fight the giants? They were old enemies of the Erdtree, and fear of their fire is thought to be Marika\'s main reason. [?]',
        'Godfrey carried Serosh, a lion counselor who held back his lust for battle.',
        'Remember that forge flame. ||It becomes the key in Chapter 6.||',
      ],
      action: ['Try to put it out', 'Let it burn'],
    },
    {
      title: 'Death under lock and key',
      text: 'Marika removed {Destined Death|destined death}, which is true death, from the Elden Ring. Maliketh, her loyal servant, sealed it inside his sword. From then on people could still fall, but their souls returned to the Erdtree: death that is truly final was gone from the order of the world. The royal family seemed immortal, but now there was one thing that would be extremely dangerous if stolen.',
      more: [
        'Why lock it away? The Golden Order was born from this act. Marika\'s own reason is never stated. It is thought that she wanted a world without true death, or wanted to put out the god-killing flame of the Godskins. [?]',
        'Whether this came before or after the war with the giants is uncertain. The sealing is the foundation of the Golden Order, so it may have come first. [?]',
      ],
      action: ['Lock it', 'Peek at the seal'],
    },
    {
      title: 'A war that ended in a wedding',
      text: 'In Liurnia, a red-haired champion named {Radagon|radagon} led a golden army against {Rennala|rennala}, queen of moon sorcery. They went to war twice. The second war ended with no winner, and they married instead and had three children: Radahn, Rykard and Ranni. But after Godfrey was banished, Radagon left Rennala to become Marika\'s second husband and the second Elden Lord. Rennala was heartbroken and never recovered.',
      more: [
        'How the first war ended is unclear: some think Radagon had the upper hand, others call it a draw. [?]',
        'How did Godfrey come to be banished? He had won every war. It is said that once no worthy opponent was left, the light in his eyes faded. Marika stripped {Grace|grace} from him and his warriors.',
        'Her reason, in Marika\'s own message: they were sent away to fight, live and die in a distant land. After their deaths, their Grace would be restored so they could come home, fight again and grow stronger. They became the first {Tarnished|tarnished}.',
        'It is thought that Marika was preparing a reserve army for a long-term plan. The game never spells that plan out. [?]',
        'Why Radagon was the one chosen to replace Godfrey was a great puzzle at the time.',
        'Chapter 5 tells what became of Rennala.',
      ],
    },
    {
      title: 'The family tree',
      text: 'This family is complicated. Marika married twice: first Godfrey, then Radagon, who already had three children with Rennala. The queen\'s children, stepchildren and descendants are all called demigods, and almost every conflict from here on is a feud among them. The tree is not complete yet: ||there are other children who only appear in Chapter 8.|| Click through it one branch at a time.',
    },
    {
      title: 'The palace\'s biggest secret',
      text: 'Remember Radagon, Marika\'s second husband? He came from another marriage, then rose to become the second Elden Lord, and people wondered why he was the one chosen. ||It turns out Radagon and Marika are one and the same being, not two people. One being with two forms: sometimes it appears as Queen Marika, sometimes as Radagon the red-haired champion. So Marika\'s second husband was herself.||',
      more: [
        '||How you find out in the game: in Leyndell, take the lift down from the Erdtree Sanctuary to a large statue of Radagon. Cast the Law of Regression incantation (it needs fairly high Intelligence) in front of it. The statue changes and a message appears: Radagon is Marika.||',
        '||Who needs the answer? Goldmask, a scholar of the Golden Order who is stuck. Once you tell him, he carries on with his research, and the result unlocks one of the endings in Chapter 7.||',
        '||Why it matters (1): Miquella and Malenia, the children of this "couple", were really born of a single being. This is often linked to their curses. [?]||',
        '||Why it matters (2): the two forms seem to want opposite things. Marika shattered the Elden Ring, while Radagon tried to repair it. You will see this in Chapter 4.||',
        '||What is still a mystery: since when the two have been one, whether Radagon was part of Marika from the start, and how he could live apart while married to Rennala. The game does not answer; every explanation going around is a theory. [?]||',
      ],
      action: ['||Speak the incantation||', 'Undo it'],
    },
    {
      title: 'Quick check',
      text: 'From the outside, the kingdom looked perfect: the giants were beaten and the royal family seemed immortal. But it was all built on exile, secrets and a locked-away death. Try these five questions before moving on. Coming next: someone steals from behind that lock.',
      quiz: [
        { q: 'Who was Marika\'s first Elden Lord?', options: ['Godfrey', 'Radahn', 'Godrick'],
          why: 'Marika\'s first husband led the golden armies against the giants. Radagon only took his place after he was banished.' },
        { q: 'What did Maliketh seal away?', options: ['The giants\' flame', 'Destined Death', 'The Erdtree'],
          why: 'Marika removed this true death from the Elden Ring, and Maliketh locked it inside his sword. That is how he earned the name Black Blade.' },
        { q: 'Where did the first Tarnished come from?', options: ['Rennala\'s students', 'The dragons', 'Godfrey\'s army, stripped of Grace'],
          why: 'Once every war was won, Marika took that blessing from Godfrey and his warriors and sent them away to a distant land.' },
        { q: 'Why was the giants\' fire a danger to Marika\'s kingdom?', options: ['It could wake the dragons', 'It could melt Maliketh\'s sword', 'It could burn the Erdtree'],
          why: 'The forge flame kept burning even after the giants lost. Since it could not be put out, Marika cursed the one surviving giant to tend it.' },
        { q: 'How did the second war between Radagon and Rennala end?', options: ['Rennala was banished from Liurnia', 'With no winner, and then they married', 'Radagon won and seized the academy'],
          why: 'Radahn, Rykard and Ranni were born of that marriage. Radagon later left Rennala to become Marika\'s second husband.' },
      ],
    },
  ],
};
