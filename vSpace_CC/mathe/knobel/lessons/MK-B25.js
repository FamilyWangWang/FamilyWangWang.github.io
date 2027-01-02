/* MK-B25 · Bonbons verteilen mit zwei Trennstäben / 分糖果：隔板法 / Sharing sweets with two dividers */
Lab.lesson({
  id: 'MK-B25',
  requires: [{ src: 'sims/bonbon3d.js', module: true }],
  sim: () => Sims.bonbon3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'reihe', n: 5, a: 1, b: 4 },
      text: {
        de: 'Fünf **gleiche** Bonbons werden an drei Kinder verteilt: Ada, Ben und Cem. Jemand darf auch leer ausgehen.\n\nDer Trick: Lege die Bonbons in eine Reihe und setze **zwei Trennstäbe** dazwischen. Links vom ersten Stab: für Ada. Zwischen den Stäben: für Ben. Rechts: für Cem.\n\nTippe ein Bonbon an, dann rückt ein Stab dorthin.',
        zh: '把五颗**一样的**糖果分给三个孩子：Ada、Ben 和 Cem。可以有人一颗也没有。\n\n窍门：把糖果排成一行，中间放**两块隔板**。第一块左边的给 Ada，两块之间的给 Ben，右边的给 Cem。\n\n点一颗糖果，就有一块隔板移到那里。',
        en: 'Five **equal** sweets are shared among three children: Ada, Ben and Cem. Somebody may also get nothing.\n\nThe trick: lay the sweets in a row and put **two dividers** in between. Left of the first divider: for Ada. Between the dividers: for Ben. Right: for Cem.\n\nTap a sweet, and a divider moves there.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'reihe', n: 2, reset: true, locked: ['n'] },
      text: {
        de: 'Zuerst mit nur **zwei** Bonbons: Finde **alle** Verteilungen.',
        zh: '先用**两颗**糖果：找出**所有**分法。',
        en: 'First with only **two** sweets: find **all** distributions.'
      },
      goal: s => s.seen.filter(x => x.startsWith('r2:')).length >= 6,
      done: {
        de: 'Es sind **6**. Dreimal bekommt jemand beide, dreimal geht genau einer leer aus.\n\nJede Verteilung gehört zu genau einer Stellung der Stäbe, und umgekehrt.',
        zh: '共 **6** 种。三种是一个人拿两颗，三种是恰好一个人没有。\n\n每种分法恰好对应隔板的一种位置，反过来也是。',
        en: 'There are **6**. Three times somebody gets both, three times exactly one child gets nothing.\n\nEvery distribution belongs to exactly one position of the dividers, and vice versa.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reihe', n: 5, a: 2, b: 5, hide: true, locked: ['n', 'tap'] },
      text: {
        de: 'Bei fünf Bonbons gibt es **sieben** Plätze: fünf für Bonbons, zwei für Stäbe. Wie viele Möglichkeiten gibt es, die Plätze der beiden Stäbe zu wählen?',
        zh: '五颗糖果时共有**七个**位置：五个放糖果，两个放隔板。选两块隔板的位置，有几种选法？',
        en: 'With five sweets there are **seven** places: five for sweets, two for dividers. How many ways are there to choose the places of the two dividers?'
      },
      options: [
        { de: '7 · 2 = 14', zh: '7 × 2 = 14', en: '7 · 2 = 14' },
        { de: '7 · 6 = 42', zh: '7 × 6 = 42', en: '7 · 6 = 42' },
        { de: '7 · 6 : 2 = 21', zh: '7 × 6 ÷ 2 = 21', en: '7 · 6 : 2 = 21' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'reihe', n: 5, reset: true, locked: ['n'] },
      text: {
        de: 'Finde mindestens **acht** der 21 Verteilungen. Im Dreieck rechts leuchten die gefundenen auf.',
        zh: '找出 21 种分法中的至少**八种**。找到的会在三角形里亮起来。',
        en: 'Find at least **eight** of the 21 distributions. In the triangle the ones found light up.'
      },
      goal: s => s.seen.filter(x => x.startsWith('r5:')).length >= 8,
      done: {
        de: 'Alle 21 Verteilungen bilden ein **Dreieck** mit 1 + 2 + 3 + 4 + 5 + 6 Feldern. In den Ecken bekommt ein Kind alles, in der Mitte ist es fast gerecht.',
        zh: '21 种分法排成一个**三角形**，共 1 + 2 + 3 + 4 + 5 + 6 格。三个角上是一个孩子拿走全部，中间差不多公平。',
        en: 'All 21 distributions form a **triangle** with 1 + 2 + 3 + 4 + 5 + 6 fields. At the corners one child gets everything, in the middle it is almost fair.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mind', n: 6, a: 1, b: 3, hide: true, locked: ['tap'] },
      text: {
        de: 'Neue Regel: **Jedes** Kind bekommt mindestens eines der **sechs** Bonbons. Jetzt stehen die Stäbe in den **Lücken** zwischen den Bonbons, in jeder Lücke höchstens einer. Wie viele Verteilungen gibt es?',
        zh: '新规则：**六颗**糖果，**每个**孩子至少一颗。现在隔板放在糖果之间的**空隙**里，每个空隙最多一块。有几种分法？',
        en: 'New rule: **every** child gets at least one of the **six** sweets. Now the dividers stand in the **gaps** between the sweets, at most one in every gap. How many distributions are there?'
      },
      options: [
        { de: '5 · 4 : 2 = 10', zh: '5 × 4 ÷ 2 = 10', en: '5 · 4 : 2 = 10' },
        { de: '6 · 5 : 2 = 15', zh: '6 × 5 ÷ 2 = 15', en: '6 · 5 : 2 = 15' },
        { de: '21, wie vorhin', zh: '21，和刚才一样', en: '21, as before' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mind', n: 6, reset: true },
      text: { de: 'Finde **alle zehn**. Tippe dazu die Lücken an.', zh: '找出**全部十种**。点击空隙。', en: 'Find **all ten**. Tap the gaps to do so.' },
      goal: s => s.seen.filter(x => x.startsWith('m6:')).length >= 10,
      done: {
        de: 'Sechs Bonbons haben **fünf** Lücken, zwei davon wählt man aus.\n\nEs geht auch anders: Gib zuerst jedem Kind ein Bonbon. Dann bleiben **drei** übrig, die man frei verteilt. Auch das sind 5 · 4 : 2 = 10 Möglichkeiten.',
        zh: '六颗糖果有**五个**空隙，从中选两个。\n\n还有一种想法：先给每个孩子一颗，剩下**三颗**随便分。这也是 5 × 4 ÷ 2 = 10 种。',
        en: 'Six sweets have **five** gaps, and two of them are chosen.\n\nThere is another way: first give every child one sweet. Then **three** are left, which are shared freely. That again gives 5 · 4 : 2 = 10 possibilities.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'reihe', n: 5, a: 2, b: 4 },
      text: {
        de: '**Die Idee dahinter:** Man zählt nicht die Verteilungen selbst, sondern etwas anderes, das **genau dazu passt**, hier die Plätze der Stäbe. Passt zu jeder Verteilung genau eine Stellung, dann sind es gleich viele.\n\nSo eine Zuordnung eins zu eins ist eines der stärksten Zählwerkzeuge.\n\nVorsicht: Der Trick gilt nur für **gleiche** Bonbons. Sind sie alle verschieden, gibt es viel mehr Möglichkeiten.',
        zh: '**背后的思想：**不直接数分法，而去数另一样**恰好与它对应**的东西，这里是隔板的位置。如果每种分法恰好对应一种位置，它们就一样多。\n\n这样的一一对应是最有力的计数工具之一。\n\n注意：这个窍门只适用于**一样的**糖果。如果每颗都不同，可能性会多得多。',
        en: '**The idea behind it:** you do not count the distributions themselves but something else that **fits them exactly**, here the places of the dividers. If exactly one position belongs to every distribution, there are equally many.\n\nSuch a one-to-one matching is one of the strongest tools for counting.\n\nCareful: the trick holds only for **equal** sweets. If they are all different, there are many more possibilities.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Vier gleiche Bonbons für **zwei** Kinder, auch leer ausgehen ist erlaubt. Wie viele Verteilungen gibt es?',
            zh: '四颗一样的糖果分给**两个**孩子，可以一颗不给。有几种分法？',
            en: 'Four equal sweets for **two** children, getting nothing is allowed. How many distributions are there?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '16', zh: '16', en: '16' }],
          answer: 1,
          explain: {
            de: 'Ein Stab auf fünf Plätzen. Das erste Kind bekommt 0, 1, 2, 3 oder 4.',
            zh: '一块隔板，五个位置。第一个孩子得 0、1、2、3 或 4 颗。',
            en: 'One divider on five places. The first child gets 0, 1, 2, 3 or 4.'
          }
        },
        {
          q: {
            de: 'Vier gleiche Bonbons für **drei** Kinder, auch leer ausgehen ist erlaubt. Wie viele Verteilungen?',
            zh: '四颗一样的糖果分给**三个**孩子，可以一颗不给。有几种分法？',
            en: 'Four equal sweets for **three** children, getting nothing is allowed. How many distributions?'
          },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '30', zh: '30', en: '30' }, { de: '15', zh: '15', en: '15' }],
          answer: 2,
          explain: { de: 'Sechs Plätze, zwei Stäbe: 6 · 5 : 2 = 15.', zh: '六个位置，两块隔板：6 × 5 ÷ 2 = 15。', en: 'Six places, two dividers: 6 · 5 : 2 = 15.' }
        },
        {
          q: {
            de: 'Zehn gleiche Kekse, drei Teller, auf **jedem** soll mindestens einer liegen. Wie viele Möglichkeiten?',
            zh: '十块一样的饼干放进三个盘子，**每个**盘子至少一块。有几种放法？',
            en: 'Ten equal biscuits, three plates, at least one on **every** plate. How many possibilities?'
          },
          options: [
            { de: '9 · 8 : 2 = 36', zh: '9 × 8 ÷ 2 = 36', en: '9 · 8 : 2 = 36' },
            { de: '10 · 9 : 2 = 45', zh: '10 × 9 ÷ 2 = 45', en: '10 · 9 : 2 = 45' },
            { de: '12 · 11 : 2 = 66', zh: '12 × 11 ÷ 2 = 66', en: '12 · 11 : 2 = 66' }
          ],
          answer: 0,
          explain: {
            de: 'Zehn Kekse haben neun Lücken, zwei werden gewählt. Die Teller sind dabei unterscheidbar.',
            zh: '十块饼干有九个空隙，选两个。这里盘子是可以区分的。',
            en: 'Ten biscuits have nine gaps, two are chosen. The plates can be told apart here.'
          }
        },
        {
          q: { de: 'Warum teilt man bei 7 · 6 noch **durch 2**?', zh: '7 × 6 为什么还要**除以 2**？', en: 'Why is 7 · 6 still divided **by 2**?' },
          options: [
            { de: 'weil zwei Kinder gleich viele bekommen', zh: '因为有两个孩子一样多', en: 'because two children get equally many' },
            { de: 'weil es zwei Regeln gibt', zh: '因为有两条规则', en: 'because there are two rules' },
            { de: 'weil die beiden Stäbe gleich sind', zh: '因为两块隔板是一样的', en: 'because the two dividers are the same' }
          ],
          answer: 2,
          explain: {
            de: 'Erst Platz 2, dann Platz 5 ergibt dasselbe Bild wie erst 5, dann 2.',
            zh: '先选 2 号再选 5 号，与先选 5 号再选 2 号，结果一样。',
            en: 'First place 2, then place 5 gives the same picture as first 5, then 2.'
          }
        }
      ]
    }
  ]
});
