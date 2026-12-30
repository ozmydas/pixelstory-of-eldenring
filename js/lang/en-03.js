// Chapter 3, bahasa 'en'. Dimuat setelah en.js.
Object.assign(LANGS.en.glossary, {
  ranni: 'Ranni: daughter of Radagon and Rennala, an Empyrean who rejected the Two Fingers.',
  godwyn: 'Godwyn: son of Marika and Godfrey, the first demigod to die.',
  'black knives': 'Night of the Black Knives: the night Godwyn was murdered with knives powered by Destined Death.',
  'black knife assassins': 'Black Knife Assassins: a band of women armed with black blades, the ones who killed Godwyn.',
  deathroot: 'Deathroot: roots of death that grew from Godwyn\'s incomplete death.',
  'living death': 'Those Who Live in Death: the dead who rise again under the influence of Deathroot.',
});
LANGS.en.content[3] = {
  items: {
    'c3 Godwyn': { name: 'Godwyn', role: 'His soul died, his body remained', detail: [
      'A son of Marika and Godfrey, and deeply admired. He once defeated Fortissax, an ancient dragon, and then befriended him.',
      '||Fortissax stayed loyal. After Godwyn died, the dragon fought the death growing inside his friend\'s body until it corrupted him too.||',
      'The black blades killed only his soul. His body did not die with it, so he could not return to the Erdtree as he should.',
      'The body was buried at the roots of the Erdtree, where it kept growing and changing shape. This is the source of the chaos on the next slide.',
    ], facts: [['Parents', 'Marika and Godfrey'], ['Lost', 'Soul'], ['Left behind', 'Body']] },
    'c3 Ranni': { name: 'Ranni', role: '||Her body died, her soul went free||', detail: [
      '||That same night she killed her own body with the power she had stolen. Her soul moved into a doll.||',
      '||Her old body, with its half of the mark of death, can be found at the top of the Divine Tower of Liurnia.||',
      '||With the chosen body gone, the Two Fingers could no longer direct her. She was free to seek her own path, which leads to one of the endings in Chapter 7.||',
    ], facts: [['Lost', '||Body||'], ['Left behind', '||Soul||'], ['Goal', '||Freedom from the Two Fingers||']] },
    'c3 suspect Ranni': { name: 'Ranni', role: '||The mastermind, by her own account||', detail: [
      '||She admits to arranging the theft and the making of the knives.||',
      '||She also gives the reason herself: she would not be controlled by the Two Fingers.||',
      '||The two have been cursing each other ever since. The Two Fingers keep sending shadowy assassins after her. Chapter 5 continues her story.||',
    ], facts: [['Status', '||Confirmed||']] },
    'c3 assassins': { name: 'The assassins', role: 'The ones who carried it out', detail: [
      'A band of assassins, all of them women. They are said to be {Numen|numen}, the same people as Marika, and to have had close ties with her. [?]',
      'Their silver armor and cloaks fool the eye, so they are almost invisible when they strike.',
      '||Their blades were given the power of a shard of Destined Death stolen by Ranni. That is why they could kill a demigod.||',
      '||Their leader was Alecto. After that night she was sealed in an evergaol, a magical prison, on a plateau in southwestern Liurnia. Nobody knows who locked her there. You can fight her there. [?]||',
      '||Tiche, Alecto\'s daughter, died protecting her mother while the two were fleeing the capital. After defeating Alecto, you can summon Tiche\'s spirit to fight beside you.||',
      'Why they joined the plot is never explained. There are also hints linking them to the Eternal Cities. [?]',
    ], facts: [['Status', 'Definitely did it, motive unknown']] },
    'c3 Rykard': { name: 'Rykard', role: '||Ranni\'s ally||', detail: [
      'Ranni\'s brother, a judge of the realm who would later rebel against the Golden Order.',
      '||That night Ranni gave him a reward: the Blasphemous Claw, a stone carved with the power of Destined Death, as a backup weapon in case Maliketh had to be faced.|| What he did to earn it is never explained. [?]',
    ], facts: [['Status', '||Involved, exact role unclear||']] },
    'c3 Marika': { name: 'Marika', role: 'The most surprising suspect', detail: [
      'Some believe she knew, or even had a hand in it, because the assassins were so close to her people. There is no conclusive proof. [?]',
      'The puzzling part: Godwyn was her own son, and his death is said to have driven her to shatter the Elden Ring (Chapter 4). That can be read as grief, or as a plan. [?]',
    ], facts: [['Status', 'Theory']] },
  },
  slides: [
    {
      title: 'The princess who refused to be chosen',
      text: '{Ranni|ranni} is the daughter of Radagon and Rennala. The {Two Fingers|two fingers} chose her as an {Empyrean|empyrean}, a candidate for godhood who could one day replace Marika. It was a great honor, but she refused to let others run her life. The trouble was that as long as she wore that chosen body, she was still bound. To break free, she needed an extreme way out.',
      more: [
        'Just as Marika was once given Maliketh, Ranni was given a loyal servant named Blaidd, a half-wolf warrior. He was raised alongside her like a brother.',
        '||Without his knowing, the Two Fingers built a safeguard into Blaidd: if Ranni rebelled, he would slowly go mad and become a danger to her. Even so, Blaidd stays on Ranni\'s side.||',
      ],
    },
    {
      title: 'The impossible theft',
      text: 'Remember Chapter 2: true death, or {Destined Death|destined death}, had been locked away under Maliketh\'s guard. Yet that guard could be beaten. ||Ranni stole a sliver of that power from Maliketh.|| From that sliver came knives able to kill a {demigod|demigod}. These knives brought true death back into the world, and on the next slide they find their victim.',
      more: [
        '||Her reason: Ranni wanted to be free. As an Empyrean, her body was already "reserved" to become a god under the Greater Will and the Two Fingers. She refused to be their puppet.||',
        '||Her way out was to get rid of that body. It is thought that an ordinary death was not enough, because since Destined Death was sealed no death was truly complete. So she needed a shard of that true death. [?]||',
        '||Ranni herself performed the ritual that put that death into the knives. How she managed to steal it from Maliketh is never told. [?]||',
        '||After the theft, Maliketh bound what was left of the seal to his own body so it could never be stolen again.||',
      ],
      action: ['Take the sliver', 'Put it back'],
    },
    {
      title: 'One night, two victims',
      text: 'One foggy winter night, {assassins with black knives|black knife assassins} struck. {Godwyn|godwyn} was killed, the first demigod to die in this age. Why he was chosen as the victim is never clearly explained. [?] That night became known as the {Night of the Black Knives|black knives}. Click the Godwyn and Ranni buttons to see what was so strange about it.',
      more: [
        '||That night a single death was split in two. Ranni died in body only, while her soul survived. Godwyn died in soul only. It is thought that this was the plan: the other half of the death had to fall on someone else. [?]||',
        '||The proof is on both bodies: each received half of the mark of death (the Cursemark of Death). It should have been one full circle, but it split because two demigods died at the same moment.||',
        '||The result: Ranni lives on as a soul inside a doll, free of the Two Fingers. Godwyn became a living body without a soul, which later gave rise to Deathroot.||',
      ],
    },
    {
      title: 'The body that kept growing',
      text: 'Godwyn\'s body, which had not died with him, fused with the roots of the Erdtree and kept changing. From there spread {Deathroot|deathroot}, roots of death that make the dead rise again. The risen are called {Those Who Live in Death|living death}, and the Golden Order hunts them. To some they are monsters. To others they are victims who never asked to be born that way.',
      more: [
        '||This disagreement about them becomes one of the endings in Chapter 7.||',
        '||Their defender is Fia, a woman who wants to give Godwyn a second life and be a mother to the risen dead.||',
      ],
      action: ['Spread the roots', 'Pull them back'],
    },
    {
      title: 'The investigation board',
      text: 'Who was involved in the murder of Godwyn? We know for certain who carried it out, but who stood behind them is less simple. Some confessed, others are only suspected. Check the status on each card to keep fact apart from theory. Click each name on the board.',
    },
    {
      title: 'Quick check',
      text: 'Godwyn\'s death was not the end but the trigger. That one night made the dead rise and left questions that are still unanswered. Coming next: Marika picks up a hammer.',
      quiz: [
        { q: 'Why did Ranni refuse to be chosen by the Two Fingers?', options: ['She was afraid of Maliketh', 'She would not let others run her life', 'She wanted to become Elden Lord'], why: 'Being an Empyrean was a great honor. But as long as she wore that chosen body, she was still bound.' },
        { q: 'What was strange about Godwyn\'s death?', options: ['His soul died but his body did not', 'He came back to life as a king', 'He vanished'], why: 'Because his death was incomplete, he could not return to the Erdtree as he should.' },
        { q: 'Why could the knives kill a demigod?', options: ['They were made of gold', 'They were cursed by giants', 'They contained Destined Death'], why: 'This is the true death that Maliketh had locked away and guarded. A sliver of it is enough to kill a demigod.' },
        { q: 'What happens as Deathroot spreads?', options: ['The Erdtree bears fruit again', 'The dead rise', 'The ancient dragons return to power'], why: 'These roots of death spread from Godwyn\'s body, which merged with the roots of the Erdtree. Those affected are called Those Who Live in Death, and the Golden Order hunts them.' },
        { q: 'Has Marika\'s involvement been proven?', options: ['Yes, she admitted it', 'Yes, the assassins testified', 'No, it is a theory'], why: 'She is a suspect because the assassins are said to be close to her people, but there is no conclusive proof.' },
      ],
    },
  ],
};
