/* Y-C13 · Allergie: Fehlalarm der Abwehr / 过敏：免疫系统的误报 / Allergy: a false alarm of the defences */
Lab.lesson({
  id: 'Y-C13',
  requires: [{ src: 'sims/allergie3d.js', module: true }],
  sim: () => Sims.allergie3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ablauf', st: 0, reset: true, locked: ['st'] },
      text: {
        de: 'Pollen sind harmlos. Trotzdem läuft vielen Menschen im Frühling die Nase, und die Augen jucken. In Deutschland hat etwa jeder Siebte einmal **Heuschnupfen**.\n\nWir schauen in die Schleimhaut der Nase.',
        zh: '花粉本身无害。可一到春天，许多人流鼻涕、眼睛发痒。在德国，大约每七个人就有一个得过**花粉症**。\n\n我们来看鼻子的黏膜。',
        en: 'Pollen is harmless. Yet in spring many people have a running nose and itching eyes. In Germany about one person in seven gets **hay fever** at some time.\n\nWe look into the lining of the nose.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ablauf', st: 0, hide: true, locked: ['st'] },
      text: {
        de: 'Jemand wird später eine Birkenallergie haben. Was merkt er beim **allerersten** Kontakt mit Birkenpollen?',
        zh: '某人以后会对桦树花粉过敏。**第一次**接触桦树花粉时，会有什么感觉？',
        en: 'Somebody will have a birch allergy later. What does this person notice at the **very first** contact with birch pollen?'
      },
      options: [
        { de: 'sofort heftiges Niesen', zh: '马上猛烈打喷嚏', en: 'violent sneezing at once' },
        { de: 'nichts', zh: '没有感觉', en: 'nothing' },
        { de: 'Fieber', zh: '发烧', en: 'fever' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ablauf', st: 0, reset: true },
      text: { de: 'Gehe Schritt für Schritt **bis zum Niesen**.', zh: '一步一步走到**打喷嚏**为止。', en: 'Go step by step **up to the sneezing**.' },
      goal: s => [1, 2, 3, 4].every(i => s.seen.includes('a:' + i)),
      done: {
        de: 'Beim ersten Mal entstehen nur Antikörper der Sorte **IgE**. Sie sitzen dann wie Zünder auf den Mastzellen. Erst ein späterer Kontakt löst aus, dafür in wenigen Minuten.',
        zh: '第一次只产生 **IgE** 类抗体。它们像引信一样装在肥大细胞上。以后再接触才会触发，而且只要几分钟。',
        en: 'The first time only antibodies of the type **IgE** are made. Then they sit on the mast cells like fuses. Only a later contact sets them off, but within a few minutes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruecke', stellen: 1, hide: true, locked: ['stellen'] },
      text: {
        de: 'Auf der Mastzelle sitzen viele Antikörper. Ein Eiweiß hat nur **eine einzige** Bindestelle und dockt an einem davon an. Schüttet die Zelle Histamin aus?',
        zh: '肥大细胞上有许多抗体。一个蛋白质只有**一个**结合位点，它与其中一个抗体结合。细胞会释放组胺吗？',
        en: 'Many antibodies sit on the mast cell. A protein has only **one single** docking place and docks to one of them. Does the cell release histamine?'
      },
      options: [
        { de: 'Ja, jede Berührung genügt.', zh: '会，碰一下就够了。', en: 'Yes, any touch is enough.' },
        { de: 'Ja, aber erst nach Tagen.', zh: '会，但要几天后。', en: 'Yes, but only after days.' },
        { de: 'Nein, es verbindet keine zwei Antikörper.', zh: '不会，它没有连起两个抗体。', en: 'No, it does not link two antibodies.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bruecke', stellen: 1, reset: true },
      text: {
        de: 'Vergleiche Eiweiße mit **einer** und mit **zwei** Bindestellen.',
        zh: '比较有**一个**和**两个**结合位点的蛋白质。',
        en: 'Compare proteins with **one** and with **two** docking places.'
      },
      goal: s => s.seen.includes('b:1') && s.seen.includes('b:2'),
      done: {
        de: 'Erst wenn ein Eiweiß zwei Antikörper **überbrückt**, geht die Zelle los. Diese Sicherung verhindert, dass sie bei jeder Kleinigkeit auslöst.',
        zh: '只有当一个蛋白质把两个抗体**连成桥**时，细胞才会触发。这道“保险”防止它一有动静就发作。',
        en: 'Only when a protein **bridges** two antibodies does the cell go off. This safety catch prevents it from firing at every little thing.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mittel', mit: 'ohne', hide: true, locked: ['mit'] },
      text: {
        de: 'Gegen Heuschnupfen gibt es Tabletten, die **Antihistaminika** heißen. Was tun sie?',
        zh: '治花粉症有一种药片叫**抗组胺药**。它起什么作用？',
        en: 'Against hay fever there are tablets called **antihistamines**. What do they do?'
      },
      options: [
        { de: 'Sie besetzen die Andockstellen des Histamins.', zh: '占住组胺的受体。', en: 'They occupy the docking places of the histamine.' },
        { de: 'Sie zerstören die Pollen in der Nase.', zh: '破坏鼻子里的花粉。', en: 'They destroy the pollen in the nose.' },
        { de: 'Sie töten die Mastzellen ab.', zh: '杀死肥大细胞。', en: 'They kill the mast cells.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mittel', mit: 'ohne', reset: true },
      text: { de: 'Vergleiche alle **drei Möglichkeiten**.', zh: '比较全部**三种情况**。', en: 'Compare all **three possibilities**.' },
      goal: s => ['m:ohne', 'm:tablette', 'm:meiden'].every(x => s.seen.includes(x)),
      done: {
        de: 'Die Tablette ändert am Histamin nichts. Sie verhindert nur, dass es wirkt. Nimmt man sie vor dem Kontakt, hilft sie am besten. Am gründlichsten wirkt, den Auslöser zu meiden.',
        zh: '药片并不改变组胺的量，只是不让它起作用。接触之前服用效果最好。最彻底的办法是避开过敏原。',
        en: 'The tablet does not change the histamine. It only prevents it from working. It helps best if it is taken before the contact. The most thorough way is to avoid the trigger.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Lea hat seit Jahren Erdbeeren gegessen, ohne Probleme. Jetzt bekommt sie davon Ausschlag. Kann das eine Allergie sein?',
            zh: 'Lea 多年来吃草莓都没事，现在一吃就起疹子。这可能是过敏吗？',
            en: 'Lea has eaten strawberries for years without problems. Now she gets a rash from them. Can that be an allergy?'
          },
          options: [
            { de: 'Nein, eine Allergie hat man von Geburt an.', zh: '不可能，过敏是天生的。', en: 'No, you have an allergy from birth.' },
            { de: 'Ja, eine Allergie kann nach vielen Kontakten entstehen.', zh: '可能，过敏可以在多次接触后才出现。', en: 'Yes, an allergy can develop after many contacts.' },
            { de: 'Nein, gegen Obst gibt es keine Allergie.', zh: '不可能，水果不会引起过敏。', en: 'No, there is no allergy to fruit.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Körper muss vorher erst IgE gebildet haben. Ob es wirklich eine ist, klärt ein Arzt.',
            zh: '身体要先产生 IgE。到底是不是，要由医生判断。',
            en: 'The body must have made IgE first. A doctor finds out whether it really is one.'
          }
        },
        {
          q: { de: 'Warum wird die Nase bei Heuschnupfen eng?', zh: '花粉症时鼻子为什么会堵？', en: 'Why does the nose get narrow in hay fever?' },
          options: [
            { de: 'Weil die Schleimhaut anschwillt.', zh: '因为黏膜肿胀。', en: 'Because the lining swells.' },
            { de: 'Weil Pollen sie verstopfen.', zh: '因为花粉把它堵住了。', en: 'Because pollen blocks it.' },
            { de: 'Weil der Knochen wächst.', zh: '因为骨头变大了。', en: 'Because the bone grows.' }
          ],
          answer: 0,
          explain: {
            de: 'Histamin macht die Blutgefäße undicht, Wasser tritt ins Gewebe.',
            zh: '组胺让血管渗漏，水进入组织。',
            en: 'Histamine makes the blood vessels leak, and water enters the tissue.'
          }
        },
        {
          q: {
            de: 'Worin unterscheidet sich eine Allergie von der Abwehr einer Grippe?',
            zh: '过敏和抵抗流感有什么不同？',
            en: 'What is the difference between an allergy and the defence against flu?'
          },
          options: [
            { de: 'Bei der Allergie gibt es keine Antikörper.', zh: '过敏时没有抗体。', en: 'In an allergy there are no antibodies.' },
            { de: 'Eine Allergie ist ansteckend.', zh: '过敏会传染。', en: 'An allergy is contagious.' },
            { de: 'Die Abwehr bekämpft etwas Harmloses.', zh: '免疫系统攻击的是无害的东西。', en: 'The defences fight something harmless.' }
          ],
          answer: 2,
          explain: { de: 'Der Alarm ist echt, aber der Feind ist keiner.', zh: '警报是真的，“敌人”却不是敌人。', en: 'The alarm is real, but the enemy is not one.' }
        }
      ]
    }
  ]
});
