/* P-C08 · Das Histogramm: Schulwege in Klassen / 直方图：上学路上的时间 / The histogram: journeys to school */
Lab.lesson({
  id: 'P-C08',
  requires: [{ src: 'sims/daten3d.js', module: true }],
  sim: () => Sims.daten3d({ mode: 'histo' }),
  steps: [
    {
      type: 'explain',
      sim: { w: 10, zus: false, hoehe: 'anz', reset: true, locked: ['w', 'zus', 'hoehe'] },
      text: {
        de: '40 Kinder haben gemessen, wie lange ihr Schulweg dauert. Jede orange Kugel ist ein Kind.\n\nFür die Säulen werden die Zeiten in **Klassen** eingeteilt: 0 bis unter 10 Minuten, 10 bis unter 20 Minuten und so weiter. Die Höhe gibt an, wie viele Kinder in der Klasse liegen. Ein solches Bild heißt [[histogramm]].',
        zh: '40 个孩子测了上学要花多少时间。每个橙色小球代表一个孩子。\n\n画柱子时，把时间分成**组**：0 至不到 10 分钟，10 至不到 20 分钟，依此类推。高度表示这一组有多少人。这样的图叫[[histogramm]]。',
        en: '40 children measured how long their journey to school takes. Each orange ball is one child.\n\nFor the bars the times are divided into **classes**: 0 to under 10 minutes, 10 to under 20 minutes and so on. The height tells how many children are in the class. Such a picture is called a [[histogramm]].'
      }
    },
    {
      type: 'predict',
      sim: { w: 10, zus: false, hoehe: 'anz', hide: true, locked: ['w', 'zus', 'hoehe'] },
      text: {
        de: 'Eben gab es zwei Gipfel: viele Kinder unter 10 Minuten (sie gehen zu Fuß) und viele zwischen 20 und 30 Minuten (sie fahren Bus). Jetzt nehmen wir breitere Klassen: 0–20, 20–40 und 40–60. Was passiert mit den zwei Gipfeln?',
        zh: '刚才有两个高峰：许多孩子不到 10 分钟（步行），许多孩子在 20 到 30 分钟之间（坐公交）。现在取更宽的组：0–20、20–40 和 40–60。两个高峰会怎样？',
        en: 'Just now there were two peaks: many children under 10 minutes (they walk) and many between 20 and 30 minutes (they take the bus). Now we take wider classes: 0–20, 20–40 and 40–60. What happens to the two peaks?'
      },
      options: [
        { de: 'Sie sind noch deutlicher zu sehen.', zh: '看得更清楚了。', en: 'They can be seen even more clearly.' },
        { de: 'Sie sind nicht mehr als zwei Gipfel zu erkennen.', zh: '再也看不出是两个高峰了。', en: 'They can no longer be recognised as two peaks.' },
        { de: 'Es entstehen vier Gipfel.', zh: '会出现四个高峰。', en: 'Four peaks appear.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { w: 10, zus: false, hoehe: 'anz', locked: ['zus', 'hoehe'] },
      text: { de: 'Stelle die Klassenbreiten 20, 1 und 5 ein und vergleiche.', zh: '把组距调成 20、1 和 5，作比较。', en: 'Set the class widths 20, 1 and 5 and compare.' },
      goal: s => ['20', '1', '5'].every(w => s.seen.includes('w:' + w)),
      done: {
        de: 'Breite 20: Die Säulen 18 und 19 sind fast gleich hoch, das Tal dazwischen ist weg. Breite 1: ein Kamm aus vielen kleinen Zacken. Breite 5: Man sieht zwei Gipfel mit je 8 Kindern.\n\nDie Daten sind jedes Mal dieselben. Nur die Einteilung ändert das Bild.',
        zh: '组距 20：18 和 19 两根柱子几乎一样高，中间的低谷不见了。组距 1：像一把有许多小齿的梳子。组距 5：能看到两个高峰，各 8 人。\n\n每次的数据都一样，改变图形的只是分组方式。',
        en: 'Width 20: the bars 18 and 19 are almost equally high, the valley between the peaks is gone. Width 1: a comb of many small teeth. Width 5: you see two peaks with 8 children each.\n\nThe data are the same each time. Only the division into classes changes the picture.'
      }
    },
    {
      type: 'explain',
      sim: { w: 10, zus: false, hoehe: 'anz', locked: ['zus', 'hoehe'] },
      text: {
        de: 'Wie viele Klassen sind gut? Eine Faustregel: ungefähr die Wurzel aus der Anzahl der Daten. Bei 40 Kindern ist √40 ≈ 6,3, also etwa 6 Klassen. Das passt zur Breite 10.\n\nProbiere trotzdem immer zwei oder drei Breiten aus. Was bei allen zu sehen ist, ist eher kein Zufall.',
        zh: '分多少组合适？经验规则：大约取数据个数的平方根。40 个孩子，√40 ≈ 6.3，所以约 6 组，正好对应组距 10。\n\n不过最好总是试两三种组距。每种都能看到的特征，多半不是偶然。',
        en: 'How many classes are good? A rule of thumb: about the square root of the number of data. For 40 children √40 ≈ 6.3, so about 6 classes. That fits the width 10.\n\nEven so, always try two or three widths. What you can see in all of them is probably not chance.'
      }
    },
    {
      type: 'predict',
      sim: { w: 10, zus: false, hoehe: 'anz', hide: true, locked: ['w', 'zus', 'hoehe'] },
      text: {
        de: 'Von 30 bis 60 Minuten gibt es nur 6, 2 und 1 Kinder. Wir fassen die drei Klassen zu einer zusammen: 9 Kinder in einer Säule, die dreimal so breit ist. Wie hoch muss sie sein, damit ihre **Fläche** zu den anderen Säulen passt? (Bei den anderen: Höhe 1 bedeutet 1 Kind je 10 Minuten Breite.)',
        zh: '30 到 60 分钟之间只有 6、2 和 1 个孩子。我们把三组合并：9 个孩子在一根三倍宽的柱子里。它要多高，**面积**才与其他柱子相称？（其他柱子：高度 1 表示每 10 分钟宽度 1 人。）',
        en: 'From 30 to 60 minutes there are only 6, 2 and 1 children. We merge the three classes into one: 9 children in a bar three times as wide. How high must it be so that its **area** fits the other bars? (For the others: height 1 means 1 child per 10 minutes of width.)'
      },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '27', zh: '27', en: '27' }, { de: '3', zh: '3', en: '3' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { w: 10, zus: false, hoehe: 'anz', locked: ['w'] },
      text: {
        de: 'Fasse 30 bis 60 Minuten zusammen. Vergleiche die beiden Möglichkeiten für die Höhe und lass die richtige eingestellt.',
        zh: '把 30 至 60 分钟合并。比较两种高度的画法，最后停在正确的那种。',
        en: 'Merge 30 to 60 minutes. Compare the two choices for the height and leave the correct one set.'
      },
      goal: s => s.zus && s.hoehe === 'dichte' && s.seen.includes('z:anz') && s.seen.includes('z:dichte'),
      done: {
        de: 'Mit der Höhe 9 sieht es aus, als hätten sehr viele Kinder einen langen Weg. Mit der Höhe 3 stimmt der Eindruck: 3 Kinder je 10 Minuten, mal 3 Abschnitte, sind 9 Kinder.\n\nIm Histogramm zählt die **Fläche**.',
        zh: '高度取 9 时，看起来好像有很多孩子路程很长。取 3 时印象才对：每 10 分钟 3 人，乘 3 段，就是 9 人。\n\n直方图里，重要的是**面积**。',
        en: 'With height 9 it looks as if very many children had a long journey. With height 3 the impression is right: 3 children per 10 minutes, times 3 sections, are 9 children.\n\nIn a histogram the **area** counts.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Kind braucht genau 20 Minuten. In welche Klasse gehört es, wenn die Klassen „von … bis unter …“ heißen?',
            zh: '一个孩子正好用 20 分钟。如果分组是“从……至不到……”，它属于哪一组？',
            en: 'A child needs exactly 20 minutes. Which class does it belong to if the classes are "from … to under …"?'
          },
          options: [
            { de: '10 bis unter 20', zh: '10 至不到 20', en: '10 to under 20' },
            { de: '20 bis unter 30', zh: '20 至不到 30', en: '20 to under 30' },
            { de: 'in beide', zh: '两组都算', en: 'both' }
          ],
          answer: 1,
          explain: {
            de: '„Unter 20“ schließt die 20 aus. Jeder Wert gehört in genau eine Klasse.',
            zh: '“不到 20”不包括 20。每个值恰好属于一组。',
            en: '"Under 20" excludes 20. Every value belongs to exactly one class.'
          }
        },
        {
          q: {
            de: 'Eine Säule reicht von 20 bis 40 Minuten. Ihre Höhe ist „3 Kinder je 10 Minuten“. Wie viele Kinder sind das?',
            zh: '一根柱子从 20 到 40 分钟，高度是“每 10 分钟 3 人”。一共多少人？',
            en: 'A bar reaches from 20 to 40 minutes. Its height is "3 children per 10 minutes". How many children is that?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }, { de: '60', zh: '60', en: '60' }],
          answer: 0,
          explain: { de: 'Die Klasse ist 2-mal 10 Minuten breit: 2 · 3 = 6.', zh: '这一组宽 2 个 10 分钟：2 · 3 = 6。', en: 'The class is 2 times 10 minutes wide: 2 · 3 = 6.' }
        },
        {
          q: { de: 'Für welche Daten passt ein Histogramm?', zh: '哪种数据适合用直方图？', en: 'For which data does a histogram fit?' },
          options: [
            { de: 'Lieblingsfarben einer Klasse', zh: '全班最喜欢的颜色', en: 'favourite colours of a class' },
            { de: 'Haustierarten einer Klasse', zh: '全班养的宠物种类', en: 'kinds of pets in a class' },
            { de: 'Körpergrößen von 200 Personen', zh: '200 人的身高', en: 'body heights of 200 people' }
          ],
          answer: 2,
          explain: {
            de: 'Ein Histogramm braucht eine Zahlenachse. Farben und Tierarten haben keine Reihenfolge, dafür nimmt man ein Säulendiagramm.',
            zh: '直方图需要数轴。颜色和动物种类没有顺序，要用条形图。',
            en: 'A histogram needs a number axis. Colours and kinds of animals have no order; for them you use a bar chart.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { w: 10, zus: false, hoehe: 'anz', locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[histogramm]] zeigt, wie sich viele Messwerte verteilen. Dazu teilt man sie in Klassen ein.</li><li>Zu breite Klassen verdecken die Form, zu schmale zeigen nur Zufall.</li><li>Jeder Wert gehört in genau eine Klasse: „von a bis unter b“.</li><li>Die Fläche der Säule steht für die Anzahl. Bei verschieden breiten Klassen ist die Höhe Anzahl durch Breite.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[histogramm]]显示许多测量值怎样分布，为此要把它们分组。</li><li>组太宽会掩盖形状，太窄则只看到偶然的起伏。</li><li>每个值恰好属于一组：“从 a 至不到 b”。</li><li>柱子的面积代表个数。组距不同时，高度等于个数除以组距。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[histogramm]] shows how many measured values are distributed. To do this you divide them into classes.</li><li>Classes that are too wide hide the shape, classes that are too narrow show only chance.</li><li>Every value belongs to exactly one class: "from a to under b".</li><li>The area of a bar stands for the number. If the classes have different widths, the height is number divided by width.</li></ul>'
      }
    }
  ]
});
