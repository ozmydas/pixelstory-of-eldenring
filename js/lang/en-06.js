// Chapter 6, bahasa 'en'. Tanpa ||...||: seluruh chapter sudah ditutup satu peringatan (gate).
Object.assign(LANGS.en.glossary, {
  'fire giant': '||Fire Giant: the last of the giants, cursed to tend the forge\'s flame forever.||',
  'frenzied flame': '||Frenzied Flame: a fire of madness that seeks to melt all life back into one.||',
  'three fingers': '||Three Fingers: bearer of the Frenzied Flame, the counterpart of the Two Fingers.||',
  maliketh: 'Maliketh: Marika\'s loyal servant and half-brother, who sealed away Destined Death.',
});
LANGS.en.content[6] = {
  items: {
    Melina: { name: 'Melina', role: 'Sacrifices herself', detail: [
      'The kindling she meant turns out to be herself. She has finally found her purpose, but insists that this is her choice, not just her mother\'s orders.',
      'She burns herself in the giants\' forge, and the Erdtree catches fire. She leaves Torrent with you.',
    ], facts: [['Result', 'Melina is gone'], ['Ending', 'The five non-Frenzy endings stay open']] },
    'Frenzied Flame': { name: 'Frenzied Flame', role: 'You carry the fire', detail: [
      'The {Three Fingers|three fingers}, hidden far beneath the capital, offer you the {flame of frenzy|frenzied flame}. If you accept it before reaching the forge, you are the kindling, so Melina does not have to sacrifice herself.',
      'What do the Three Fingers want? To make you a lord who burns the world down until all life melts back together.',
      'Melina pleads with you to stop, because she believes birth and life are worth preserving. If you accept the flame anyway, she ends your accord and leaves.',
    ], facts: [['Result', 'Ending locked in'], ['How to undo it', 'Miquella\'s needle, used in Placidusax\'s arena: the reward for a long chain of side stories']] },
    Gideon: { name: 'Gideon', role: 'The man who knew too much', detail: [
      'The leader of Roundtable Hold, who has been giving you information all along and once wanted to be Elden Lord himself.',
      'From everything he has learned, he concludes that Marika wants the Tarnished to struggle forever, and that no human can kill a god. So he tries to stop you.',
    ], facts: [['Motive', 'Convinced the throne cannot be won']] },
    Godfrey: { name: 'Godfrey', role: 'The first Tarnished', detail: [
      'Marika\'s first husband, banished in Chapter 2. Grace has called him home, and he has come to stand before the Elden Ring once more. That is usually read as a bid to win back his throne. [?]',
      'You find him cradling the body of Morgott, his son, whom you defeated in Chapter 5.',
      'Midway through the duel he tears off Serosh, the lion that held back his lust for battle. He casts off his title as king and fights as Hoarah Loux, his warrior name. After losing, he admits you are worthy of a crown.',
    ], facts: [['Then', 'The first Elden Lord'], ['Now', 'Your rival']] },
  },
  slides: [
    {
      title: 'The forbidden plan',
      text: 'Thorns seal the entrance to the {Erdtree|erdtree}, and the only way past them is to burn the tree. The idea comes from Melina, and the fire you need lies at the peak of the giants\' homeland. To followers of the Golden Order, burning this tree is the gravest sin of all. But without it, your journey to the Elden Ring ends here.',
      more: [
        'Melina promises to take care of the kindling herself, but does not explain what she means.',
        'This is the flame Marika failed to put out back in Chapter 2. She was right to fear it.',
      ],
    },
    {
      title: 'The last guardian',
      text: 'High in the snow, near the forge, waits the {Fire Giant|fire giant}, last of his kind. The other giants were wiped out by Godfrey\'s army, but Marika left one alive and cursed him to tend the forge\'s flame forever. He is more a prisoner than a villain. Yet you have come to use that very flame, so he has to be defeated.',
      more: [
        'The curse was meant to keep the flame always watched, so it would never touch the Erdtree.',
        'The giants borrowed the power of the Fell God, a deity Marika is said to have defeated. Its origins are unclear. [?]',
      ],
    },
    {
      title: 'Who will be the kindling?',
      text: 'High in the snowy mountains stands the giants\' forge, the only fire able to burn the thorns of the Erdtree. But that fire needs a spark: someone\'s life as kindling. Melina offers herself, while far below the capital lies another way, one that makes you the kindling. Your choice decides who is sacrificed, who stays at your side, and which endings you can still reach.',
      more: [
        'Why choose at all? The thorns sealing the Erdtree can only be burned with flame from the giants\' forge, and that fire needs someone\'s life as kindling. There are two ways to light it: Melina gives herself, or you take her place by accepting the Frenzied Flame.',
        'If it is Melina: she is gone for good, Torrent stays with you, and you can still choose among the five endings other than Frenzy. The price is your travelling companion.',
        'If it is the Frenzied Flame: Melina lives but leaves you, and your story is locked to Lord of Frenzied Flame, a world burned away. Only Miquella\'s Needle can undo that.',
      ],
    },
    {
      title: 'The city in the storm',
      text: 'The tree is burning, but the thorns still hold. You wake in Farum Azula, a city in the storm and home of the dragon king from Chapter 1. There {Maliketh|maliketh}, Marika\'s loyal servant, guards {Destined Death|destined death}, the death that was sealed away long ago. If he is defeated, death returns to the world, and only then can the thorns burn away.',
      more: [
        'You may have met him already: Gurranq, the beast clergyman who eats Deathroot in Caelid, is Maliketh.',
        'He had already failed to guard the seal once. Now he fails a second time, though all he ever did was stay loyal.',
      ],
      action: ['Release the seal', 'Hold it back'],
    },
    {
      title: 'Two rivals in the city of ash',
      text: 'The Erdtree has burned, and the capital, Leyndell, now lies buried in ash. The way into the tree is almost open, but two people are waiting there. Both are Tarnished, just like you: Gideon, who has been feeding you information all along, and Godfrey, the first Elden Lord, banished long ago. One is sure the throne can never be won. The other once sat on it.',
    },
    {
      title: 'Inside the tree',
      text: 'Beyond the thorns, Marika\'s imprisoned body turns into {Radagon|radagon} before your eyes. Because Radagon is Marika, you are facing the goddess and the defender of her order at the same time. When he falls, the {Elden Beast|elden beast}, servant of the Greater Will and the creature behind the Elden Ring, absorbs his body. This is your final opponent in the main story.',
      more: [
        'Why does Radagon attack? He never says. But he is known for his deep loyalty to the Golden Order, so he is thought to be defending it to the end. [?]',
        'Once you win, all that remains is Marika\'s broken body and the shards of the Ring. What happens next is up to you.',
      ],
    },
    {
      title: 'Quick check',
      text: 'The fire is lit, death has returned to the world, and your final opponent has fallen. All that remains are the shards of the Elden Ring and your decision, which awaits you in Chapter 7. Before you go there, try answering these five questions.',
      quiz: [
        { q: 'Why does the Erdtree have to burn?', options: ['Thorns block its entrance', 'To keep the city warm', 'The Two Fingers ordered it'],
          why: 'There is no other way in. Only flame from the giants\' forge can clear the barrier.' },
        { q: 'What is unleashed when Maliketh falls?', options: ['Radahn\'s Great Rune', 'Destined Death', 'Torrent'],
          why: 'Maliketh guards the death that was sealed away long ago. Only once death returns to the world can the Erdtree\'s thorns burn away.' },
        { q: 'Which first Tarnished comes home to challenge you?', options: ['Gideon', 'Godwyn', 'Godfrey'],
          why: 'He was Marika\'s first husband and the first Elden Lord, banished long ago. Grace called him home.' },
        { q: 'Why did Marika leave one giant alive?', options: ['He managed to hide', 'To tend the forge\'s flame', 'Because Godfrey asked her to'],
          why: 'Marika cursed him to that duty forever. That way the flame was always watched and would never touch the Erdtree.' },
        { q: 'What happens if you accept the Frenzied Flame before reaching the forge?', options: ['Melina does not have to sacrifice herself', 'The Erdtree never burns', 'Torrent becomes the kindling'],
          why: 'You become the kindling instead. But Melina leaves you, and your ending is locked in unless you use Miquella\'s Needle.' },
      ],
    },
  ],
};
