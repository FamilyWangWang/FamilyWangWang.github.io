/* HS-B02 · Jahresringe: Holz mit eingebautem Kalender / 树轮：自带日历的木头 / Tree rings: wood with a built-in calendar */
Lab.lesson({
  id: 'HS-B02',
  requires: [{ src: 'sims/ringe3d.js', module: true }],
  sim: () => Sims.ringe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'baum', j: 2020, reset: true, locked: ['j'] },
      text: {
        de: 'Diese Baumscheibe stammt von einem Modellbaum, der **2020** gefällt wurde. Jedes Jahr wächst außen, gleich unter der Rinde, ein neuer Ring.\n\nIm Frühling wächst helles, lockeres Holz, im Sommer dunkles, festes.',
        zh: '这块木盘来自一棵 **2020** 年砍下的模型树。每年都在最外面、紧贴树皮的地方长出一圈新年轮。\n\n春天长的木头浅而疏松，夏天长的深而紧密。',
        en: 'This slice comes from a model tree that was felled in **2020**. Every year a new ring grows on the outside, just under the bark.\n\nIn spring light, loose wood grows, in summer dark, dense wood.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'baum', j: 2020, hide: true, locked: ['j'] },
      text: {
        de: 'Bei diesem Baum fehlte in manchen Sommern nur das Wasser, sonst war alles gleich. Wie sieht der Ring eines sehr **trockenen** Jahres aus?',
        zh: '这棵树有些夏天只是缺水，其他条件都一样。特别**干旱**那年的年轮是什么样的？',
        en: 'In some summers this tree lacked only water, otherwise everything was the same. What does the ring of a very **dry** year look like?'
      },
      options: [
        { de: 'schmal', zh: '窄', en: 'narrow' },
        { de: 'breit', zh: '宽', en: 'wide' },
        { de: 'Es fehlt jeder Unterschied.', zh: '没有任何区别。', en: 'There is no difference.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'baum', j: 2010, reset: true },
      text: { de: 'Suche den **schmalsten** Ring. Aus welchem Jahr stammt er?', zh: '找出**最窄**的那圈年轮。是哪一年的？', en: 'Find the **narrowest** ring. Which year is it from?' },
      goal: s => s.seen.includes('j:2018'),
      done: {
        de: '2018, nur 1,3 mm. Viele Bäume derselben Gegend haben in solchen Jahren schmale Ringe. So entsteht ein Muster aus schmal und breit, fast wie ein **Strichcode**.',
        zh: '2018 年，只有 1.3 mm。同一地区的许多树在这样的年份都长得窄。于是形成了宽窄相间的图案，像**条形码**一样。',
        en: '2018, only 1.3 mm. Many trees of the same region have narrow rings in such years. This makes a pattern of narrow and wide, almost like a **barcode**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schieben', e: 1366, reset: true, locked: ['e'] },
      text: {
        de: '1962 kam in Bremen beim Baggern im Fluss Weser ein altes Schiff zum Vorschein. Wie alt ist es?\n\nVorn siehst du die Ringbreiten eines Balkens, hinten einen **Kalender** aus vielen Bäumen, deren Jahre bekannt sind. Beide Kurven sind für das Modell erfunden, das Ergebnis aber ist echt.',
        zh: '1962 年，人们在不来梅的威悉河里挖泥时，发现了一艘古船。它有多古老？\n\n前面是一根木料的年轮宽度，后面是用许多已知年代的树拼成的**年表**。两条曲线是为模型编的，但结果是真实的。',
        en: 'In 1962 an old ship came to light in Bremen during dredging in the river Weser. How old is it?\n\nIn front you see the ring widths of a timber, at the back a **calendar** made from many trees whose years are known. Both curves were invented for the model, but the result is real.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schieben', e: 1366, reset: true },
      text: { de: 'Verschiebe den Balken, bis die Kurven **zusammenpassen**.', zh: '移动木料，直到两条曲线**对上**。', en: 'Slide the timber until the curves **match**.' },
      goal: s => s.seen.includes('e:1378'),
      done: {
        de: 'Bei **1378** gehen die Kurven in 95 % der Jahre gemeinsam auf und ab. Sonst sind es meist um die 50 %, wie beim Münzwurf. Ein Jahr daneben, und nichts passt mehr. So genau ist kaum eine andere Methode.',
        zh: '对到 **1378** 年时，95 % 的年份里两条曲线同升同降。其他位置大多只有 50 % 左右，跟抛硬币差不多。只差一年，就全对不上。很少有别的方法这么精确。',
        en: 'At **1378** the curves go up and down together in 95% of the years. Elsewhere it is mostly around 50%, as with tossing a coin. One year off, and nothing fits. Hardly any other method is this exact.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rand', r: 'kern', hide: true, locked: ['r'] },
      text: {
        de: 'Ein Zimmermann hat den Balken eckig behauen, dabei sind die äußeren Ringe weggefallen. Der letzte erhaltene Ring ist von **1340**. Wann wurde der Baum gefällt?',
        zh: '木匠把木料削方，外面的年轮被削掉了。保留下来的最后一圈是 **1340** 年。树是什么时候砍的？',
        en: 'A carpenter cut the beam square, and the outer rings were lost. The last ring kept is from **1340**. When was the tree felled?'
      },
      options: [
        { de: 'genau 1340', zh: '正好 1340 年', en: 'exactly in 1340' },
        { de: 'vor 1340', zh: '1340 年以前', en: 'before 1340' },
        { de: 'nach 1340', zh: '1340 年以后', en: 'after 1340' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rand', r: 'kern', reset: true },
      text: {
        de: 'Vergleiche alle **drei** Balken. Welcher verrät das Jahr genau?',
        zh: '比较**三**种木料。哪一种能准确说出年份？',
        en: 'Compare all **three** beams. Which one gives the exact year?'
      },
      goal: s => ['r:kern', 'r:splint', 'r:rinde'].every(x => s.seen.includes(x)),
      done: {
        de: 'Nur der mit Rinde: **1378**. Außen liegt das helle **Splintholz**. Bei Eichen sind das meist etwa 10 bis 30 Ringe. Ist noch ein Teil davon da, kann man schätzen. Fehlt es ganz, kennt man nur das früheste mögliche Jahr.',
        zh: '只有带树皮的那根：**1378** 年。外层浅色的是**边材**，橡树通常有大约 10 到 30 圈。只要还留着一部分，就能估算。如果全没了，就只知道最早可能的年份。',
        en: 'Only the one with bark: **1378**. On the outside lies the light **sapwood**. In oaks these are mostly about 10 to 30 rings. If a part of it is left, one can estimate. If it is all gone, one knows only the earliest possible year.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'rand', r: 'rinde' },
      text: {
        de: 'Das Schiff aus der Weser ist die **Bremer Kogge**, gebaut um 1380. Sie steht heute im Deutschen Schifffahrtsmuseum in Bremerhaven.\n\nMit immer älteren Balken, deren Ringe sich überlappen, wurde der Kalender Stück für Stück verlängert. In Mitteleuropa reicht er heute mehr als **12 000 Jahre** zurück.',
        zh: '威悉河里的这艘船就是**不来梅柯克船**，建于 1380 年前后，现在陈列在不来梅港的德国航海博物馆。\n\n人们用越来越古老、年轮互相重叠的木料，把年表一段一段往前接。在中欧，它现在已经能追溯到 **12 000 多年**前。',
        en: 'The ship from the Weser is the **Bremen cog**, built around 1380. Today it stands in the German Maritime Museum in Bremerhaven.\n\nWith older and older timbers whose rings overlap, the calendar was extended piece by piece. In central Europe it now reaches back more than **12,000 years**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo wächst bei einem Baum der jüngste Ring?', zh: '树最新的年轮长在哪里？', en: 'Where does the youngest ring of a tree grow?' },
          options: [
            { de: 'genau in der Mitte', zh: '正中心', en: 'right in the middle' },
            { de: 'außen unter der Rinde', zh: '外面，树皮底下', en: 'on the outside under the bark' },
            { de: 'jedes Jahr an einer anderen Stelle', zh: '每年位置都不同', en: 'at a different place every year' }
          ],
          answer: 1,
          explain: { de: 'In der Mitte liegt das älteste Holz.', zh: '中心的木头最老。', en: 'The oldest wood lies in the middle.' }
        },
        {
          q: {
            de: 'Warum genügt es nicht, die Ringe eines alten Balkens einfach zu zählen?',
            zh: '为什么光数古木料的年轮还不够？',
            en: 'Why is it not enough simply to count the rings of an old beam?'
          },
          options: [
            { de: 'Dann kennt man das Alter des Baums, aber nicht das Jahr.', zh: '那样只知道树活了多少年，不知道是哪一年。', en: 'Then you know the age of the tree but not the year.' },
            { de: 'Alte Balken haben keine Ringe.', zh: '古木料没有年轮。', en: 'Old beams have no rings.' },
            { de: 'Ringe verändern nach dem Fällen ihre Zahl.', zh: '砍倒以后年轮的数目会变。', en: 'Rings change their number after felling.' }
          ],
          answer: 0,
          explain: { de: 'Erst der Vergleich mit dem Kalender liefert das Jahr.', zh: '与年表对比，才能得到年份。', en: 'Only the comparison with the calendar gives the year.' }
        },
        {
          q: {
            de: 'Ein Eichenbalken endet mit 8 Ringen Splintholz, der letzte ist von 1500. Eichen haben etwa 10 bis 30 Splintringe. Wann wurde gefällt?',
            zh: '一根橡木料外侧还剩 8 圈边材，最后一圈是 1500 年。橡树边材约 10 到 30 圈。何时砍伐？',
            en: 'An oak beam ends with 8 rings of sapwood, the last is from 1500. Oaks have about 10 to 30 sapwood rings. When was it felled?'
          },
          options: [
            { de: 'zwischen 1470 und 1490', zh: '1470 到 1490 年之间', en: 'between 1470 and 1490' },
            { de: 'genau 1508', zh: '正好 1508 年', en: 'exactly in 1508' },
            { de: 'etwa zwischen 1502 und 1522', zh: '大约 1502 到 1522 年之间', en: 'between about 1502 and 1522' }
          ],
          answer: 2,
          explain: { de: 'Es fehlen noch 2 bis 22 Ringe.', zh: '还缺 2 到 22 圈。', en: 'Another 2 to 22 rings are missing.' }
        }
      ]
    }
  ]
});
