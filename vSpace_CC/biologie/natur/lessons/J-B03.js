/* J-B03 · Insekten / 昆虫 / Insects */
Lab.lesson({
  id: 'J-B03',
  requires: [{ src: 'sims/insekt3d.js', module: true }],
  sim: () => Sims.insekt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', was: 'kopf', hide: true, reset: true, locked: ['was'] },
      text: {
        de: 'Das ist ein Schmetterling, stark vergrößert. Er gehört zu den **Insekten**, der artenreichsten Tiergruppe der Welt.\n\nInsekten haben keine Knochen. Ihr Körper steckt in einer festen Hülle aus Chitin, dem [[aussenskelett]]. Es stützt und schützt wie eine Ritterrüstung.',
        zh: '这是一只放大了很多倍的蝴蝶。它属于**昆虫**，世界上种类最多的动物。\n\n昆虫没有骨头。它们的身体包在一层坚硬的几丁质外壳里，叫[[aussenskelett]]。它像骑士的盔甲一样起支撑和保护作用。',
        en: 'This is a butterfly, strongly enlarged. It belongs to the **insects**, the group of animals with the most species in the world.\n\nInsects have no bones. Their body is in a firm case made of chitin, the [[aussenskelett]]. It supports and protects like a knight’s armour.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', was: 'kopf', reset: true },
      text: {
        de: 'Jedes Insekt hat drei Körperteile. Sieh dir alle an. Wo sitzen die Beine und die Flügel?',
        zh: '每只昆虫的身体都分三部分。全都看一看。腿和翅膀长在哪里？',
        en: 'Every insect has three parts of the body. Look at all of them. Where are the legs and the wings attached?'
      },
      goal: s => ['kopf', 'brust', 'hinterleib'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Alle 6 Beine und alle Flügel sitzen an der Brust. Daran erkennst du Insekten. Spinnen haben 8 Beine und gehören nicht dazu.',
        zh: '6 条腿和所有翅膀都长在胸部。这就是认出昆虫的方法。蜘蛛有 8 条腿，不是昆虫。',
        en: 'All 6 legs and all the wings are attached to the thorax. That is how you recognise insects. Spiders have 8 legs and do not belong to them.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'leben', art: 'falter', tag: 0, hide: true, reset: true, locked: ['art', 'tag'] },
      text: {
        de: 'Aus dem Ei schlüpft eine kleine Raupe. Ihr Kopf steckt in einer harten Kapsel, die nicht mitwachsen kann. Wie nimmt die Breite des Kopfes im Lauf der Wochen zu?',
        zh: '卵里孵出一条小毛虫。它的头包在硬壳里，硬壳不能跟着长大。几周里头的宽度怎样增加？',
        en: 'A small caterpillar hatches from the egg. Its head is in a hard capsule that cannot grow along. How does the width of the head increase over the weeks?'
      },
      options: [
        { de: 'jeden Tag ein kleines bisschen', zh: '每天增加一点点', en: 'a little every day' },
        { de: 'in Sprüngen', zh: '一级一级跳着增加', en: 'in jumps' },
        { de: 'gar nicht, der Kopf bleibt immer gleich', zh: '完全不变，头一直一样大', en: 'not at all, the head always stays the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'leben', art: 'falter', tag: 0, reset: true, locked: ['art'] },
      text: {
        de: 'Verfolge das Leben des Schmetterlings bis Tag 60. Die Tage sind Modellwerte.',
        zh: '看看蝴蝶到第 60 天的一生。这里的天数是模型数值。',
        en: 'Follow the life of the butterfly to day 60. The days are model values.'
      },
      goal: s => s.seen.includes('l:falter'),
      done: {
        de: 'Die Raupe streift ihre zu enge Hülle ab, sie [[haeutung|häutet sich]]. Nur dann wächst der Kopf, jedes Mal auf das 1,5-Fache. Danach baut sich in der [[puppe]] der ganze Körper um.',
        zh: '毛虫脱掉太紧的外壳，这叫[[haeutung]]。只有这时头才长大，每次变为原来的 1.5 倍。之后，整个身体在[[puppe]]里重新改造。',
        en: 'The caterpillar sheds its case when it gets too tight; this is a [[haeutung]]. Only then does the head grow, each time to 1.5 times the size. After that the whole body is rebuilt in the [[puppe]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'leben', art: 'schrecke', tag: 0, hide: true, reset: true, locked: ['art', 'tag'] },
      text: {
        de: 'Bei der Heuschrecke sieht schon das frisch geschlüpfte Jungtier wie eine winzige Heuschrecke aus, nur ohne Flügel. Welche Lebensstufe könnte bei ihr fehlen?',
        zh: '蝗虫刚孵出来的幼虫就像一只很小的蝗虫，只是没有翅膀。它可能缺少哪个生命阶段？',
        en: 'In the grasshopper even the freshly hatched young looks like a tiny grasshopper, only without wings. Which stage of life might be missing in it?'
      },
      options: [{ de: 'das Ei', zh: '卵', en: 'the egg' }, { de: 'die Häutung', zh: '蜕皮', en: 'the moult' }, { de: 'die Puppe', zh: '蛹', en: 'the pupa' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'leben', art: 'schrecke', tag: 0, reset: true, locked: ['art'] },
      text: { de: 'Verfolge die Heuschrecke bis Tag 60. Achte auf die Flügel.', zh: '看蝗虫一直到第 60 天。注意翅膀。', en: 'Follow the grasshopper to day 60. Watch the wings.' },
      goal: s => s.seen.includes('l:schrecke'),
      done: {
        de: 'Mit jeder Häutung wird sie größer und die Flügel wachsen. Weil sie sich nur wenig umbaut, braucht sie keine Puppe. Das heißt **unvollständige** [[metamorphose]], beim Schmetterling ist sie **vollständig**.',
        zh: '每蜕一次皮，它就变大，翅膀也长一些。因为改变不大，所以不需要蛹。这叫**不完全**[[metamorphose]]，蝴蝶则是**完全**变态。',
        en: 'With every moult it gets bigger and the wings grow. Because it is rebuilt only a little, it needs no pupa. This is called **incomplete** [[metamorphose]]; in the butterfly it is **complete**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Tier ist ein Insekt?', zh: '下面哪种动物是昆虫？', en: 'Which animal is an insect?' },
          options: [
            { de: 'Ameise: 6 Beine, dreiteiliger Körper', zh: '蚂蚁：6 条腿，身体分三部分', en: 'ant: 6 legs, body in three parts' },
            { de: 'Kreuzspinne: 8 Beine', zh: '十字园蛛：8 条腿', en: 'garden spider: 8 legs' },
            { de: 'Kellerassel: 14 Beine', zh: '潮虫：14 条腿', en: 'woodlouse: 14 legs' }
          ],
          answer: 0,
          explain: {
            de: 'Spinnen und Asseln sind mit den Insekten verwandt, haben aber mehr Beine.',
            zh: '蜘蛛和潮虫与昆虫有亲缘关系，但腿更多。',
            en: 'Spiders and woodlice are related to insects but have more legs.'
          }
        },
        {
          q: { de: 'Warum müssen sich junge Insekten häuten?', zh: '幼小的昆虫为什么必须蜕皮？', en: 'Why do young insects have to moult?' },
          options: [
            { de: 'Weil die Hülle schmutzig wird.', zh: '因为外壳脏了。', en: 'Because the case gets dirty.' },
            { de: 'Weil ihre harte Hülle nicht mitwächst.', zh: '因为坚硬的外壳不会跟着长大。', en: 'Because their hard case does not grow along.' },
            { de: 'Damit sie im Winter nicht frieren.', zh: '为了冬天不受冻。', en: 'So that they do not freeze in winter.' }
          ],
          answer: 1,
          explain: {
            de: 'Unter der alten Hülle liegt schon eine neue, noch weiche und größere.',
            zh: '旧壳下面已经有一层新的，还很软，也更大。',
            en: 'Under the old case there is already a new one, still soft and larger.'
          }
        },
        {
          q: { de: 'Was tut eine Schmetterlingsraupe vor allem?', zh: '蝴蝶的毛虫主要做什么？', en: 'What does a butterfly caterpillar mainly do?' },
          options: [
            { de: 'Blüten bestäuben', zh: '给花传粉', en: 'pollinate flowers' },
            { de: 'Eier legen', zh: '产卵', en: 'lay eggs' },
            { de: 'fressen und wachsen', zh: '吃和长大', en: 'eat and grow' }
          ],
          answer: 2,
          explain: {
            de: 'Bestäuben und Eier legen ist Sache der erwachsenen Falter.',
            zh: '传粉和产卵是成年蝴蝶的事。',
            en: 'Pollinating and laying eggs is the business of the adult butterflies.'
          }
        }
      ]
    }
  ]
});
