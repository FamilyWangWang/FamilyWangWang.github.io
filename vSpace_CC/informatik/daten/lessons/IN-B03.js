/* IN-B03 · Suchen: immer die Hälfte weg / 查找：每次去掉一半 / Searching: half gone every time */
Lab.lesson({
  id: 'IN-B03',
  requires: [{ src: 'sims/such3d.js', module: true }],
  sim: () => Sims.such3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'suche', verf: 'r', schritt: 0, reset: true, locked: ['verf', 'schritt'] },
      text: {
        de: 'Vor dir stehen 31 Kisten. In jeder liegt eine Zahl, und die Zahlen sind **geordnet**: links die kleinste, rechts die größte.\n\nGesucht ist die **71**. In welcher Kiste liegt sie? Ein Computer sieht immer nur in eine Kiste hinein. Also muss er klug auswählen, welche er öffnet.',
        zh: '你面前有 31 个箱子，每个里面有一个数，而且这些数是**排好序的**：左边最小，右边最大。\n\n要找的是 **71**。它在哪个箱子里？计算机每次只能看一个箱子，所以必须聪明地选择打开哪一个。',
        en: 'In front of you are 31 boxes. In each lies a number, and the numbers are **in order**: the smallest on the left, the largest on the right.\n\nThe number **71** is wanted. Which box is it in? A computer can look into only one box at a time. So it must choose cleverly which one to open.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'suche', verf: 'r', schritt: 0, reset: true, locked: ['verf'] },
      text: { de: 'Öffne die Kisten **der Reihe nach**, bis du die 71 findest.', zh: '**一个接一个**地打开箱子，直到找到 71。', en: 'Open the boxes **one by one** until you find 71.' },
      goal: s => s.seen.includes('r:23'),
      done: {
        de: '23 Kisten! Hätte die Zahl ganz rechts gelegen, wären es sogar 31 gewesen. So muss man suchen, wenn die Zahlen durcheinander liegen. Hier sind sie aber geordnet.',
        zh: '打开了 23 个箱子！如果它在最右边，就要打开 31 个。数字杂乱时只能这样找。但这里的数是排好序的。',
        en: '23 boxes! If the number had been on the far right, it would even have been 31. This is how you have to search when the numbers are jumbled. But here they are in order.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'suche', verf: 'h', schritt: 0, hide: true, locked: ['verf', 'schritt'] },
      text: {
        de: 'Neue Idee: Öffne die **mittlere** Kiste. Ist die Zahl darin zu klein, fallen alle Kisten links davon weg. Ist sie zu groß, alle rechts davon. Danach öffnest du wieder die Mitte vom Rest. Wie viele der 31 Kisten musst du so **höchstens** öffnen?',
        zh: '新主意：打开**正中间**的箱子。里面的数太小，左边的箱子就全部排除；太大，右边的就全部排除。然后再打开剩下部分的中间。这样 31 个箱子里**最多**要打开几个？',
        en: 'New idea: open the box in the **middle**. If the number in it is too small, all the boxes to its left drop out. If it is too large, all those to its right. Then you open the middle of the rest again. How many of the 31 boxes must you open **at most** this way?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '16', zh: '16', en: '16' }, { de: '10', zh: '10', en: '10' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'suche', verf: 'h', schritt: 0, reset: true, locked: ['verf'] },
      text: { de: 'Suche die 71 durch **Halbieren**.', zh: '用**折半**的方法找 71。', en: 'Search for 71 by **halving**.' },
      goal: s => s.seen.includes('h:5'),
      done: {
        de: 'Übrig waren 31, dann 15, 7, 3 und 1 Kiste. Nach **5** Kisten ist jede Zahl gefunden, manche schon früher. Das Verfahren heißt **binäre Suche**.',
        zh: '剩下的箱子依次是 31、15、7、3、1 个。**5** 个箱子之内，任何数都能找到，有的更早。这种方法叫**二分查找**。',
        en: 'What remained was 31, then 15, 7, 3 and 1 box. After **5** boxes every number is found, some even earlier. The method is called **binary search**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'viele', n: 31, hide: true, locked: ['n'] },
      text: {
        de: 'Nun stehen da **63** Kisten statt 31. Wie viele musst du beim Halbieren höchstens **mehr** öffnen?',
        zh: '现在箱子不是 31 个，而是 **63** 个。用折半法，最多要**多**打开几个？',
        en: 'Now there are **63** boxes instead of 31. How many **more** must you open at most when halving?'
      },
      options: [{ de: '32 mehr', zh: '多 32 个', en: '32 more' }, { de: '5 mehr', zh: '多 5 个', en: '5 more' }, { de: 'eine mehr', zh: '多 1 个', en: 'one more' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'viele', n: 7, reset: true },
      text: {
        de: 'Sieh dir an, wie es weitergeht. Gehe bis über **eine Million** Kisten.',
        zh: '看看接下来会怎样，一直到**一百多万**个箱子。',
        en: 'See how it goes on. Go up to more than **one million** boxes.'
      },
      goal: s => [31, 1023, 1048575].every(n => s.seen.includes('n:' + n)),
      done: {
        de: 'Eine Million Kisten, und 20 genügen! Der erste Blick wirft schon die Hälfte weg, also eine halbe Million. Jede Verdopplung kostet nur **eine** Kiste mehr.',
        zh: '一百万个箱子，只要打开 20 个！第一眼就排除了一半，也就是五十万个。数量每翻一倍，只需多打开**一个**。',
        en: 'A million boxes, and 20 are enough! The very first look throws half away, that is half a million. Each doubling costs only **one** more box.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'viele', n: 1048575, locked: ['n'] },
      text: {
        de: 'Der Haken: Es klappt nur, wenn alles **geordnet** ist. Darum lohnt sich das Sortieren aus der letzten Lektion. Einmal sortieren kostet Zeit, danach geht jede Suche blitzschnell.\n\nDu machst es selbst so, wenn du im Wörterbuch nachschlägst: aufschlagen, zu weit, ein Stück zurück. Datenbanken, Kontaktlisten und Suchmaschinen beruhen auf derselben Idee.',
        zh: '前提是：一切必须**排好序**。所以上一课的排序很值得。排一次序要花时间，之后每次查找都快如闪电。\n\n你查字典时也是这样做的：翻开，过头了，往回翻一点。数据库、通讯录和搜索引擎都基于同样的想法。',
        en: 'The catch: it works only if everything is **in order**. That is why the sorting from the last lesson pays off. Sorting once takes time, after that every search is lightning fast.\n\nYou do it yourself when you look something up in a dictionary: open it, too far, back a bit. Databases, contact lists and search engines are based on the same idea.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Beim Halbieren öffnest du eine Kiste und findest eine Zahl, die zu groß ist. Wo suchst du weiter?',
            zh: '折半查找时，你打开一个箱子，发现里面的数太大。接下来在哪里找？',
            en: 'When halving you open a box and find a number that is too large. Where do you go on searching?'
          },
          options: [
            { de: 'rechts davon', zh: '它的右边', en: 'to its right' },
            { de: 'links davon', zh: '它的左边', en: 'to its left' },
            { de: 'wieder ganz von vorn', zh: '从头开始', en: 'from the very beginning again' }
          ],
          answer: 1,
          explain: { de: 'Rechts werden die Zahlen nur noch größer.', zh: '往右的数只会更大。', en: 'To the right the numbers only get larger.' }
        },
        {
          q: { de: 'Wann funktioniert die binäre Suche **nicht**?', zh: '什么时候二分查找**不**管用？', en: 'When does binary search **not** work?' },
          options: [
            { de: 'wenn es sehr viele Zahlen sind', zh: '数字非常多的时候', en: 'when there are very many numbers' },
            { de: 'wenn die gesuchte Zahl ganz links liegt', zh: '要找的数在最左边时', en: 'when the wanted number is at the far left' },
            { de: 'wenn die Zahlen durcheinander liegen', zh: '数字没有排好序时', en: 'when the numbers are jumbled' }
          ],
          answer: 2,
          explain: {
            de: 'Dann sagt „zu klein“ nichts darüber, auf welcher Seite man weitersuchen muss.',
            zh: '那样“太小”并不能告诉你该往哪边找。',
            en: 'Then "too small" says nothing about the side on which to go on.'
          }
        },
        {
          q: {
            de: 'Höchstens wie viele Kisten muss man bei 7 geordneten Kisten durch Halbieren öffnen?',
            zh: '有 7 个排好序的箱子，折半查找最多要打开几个？',
            en: 'With 7 ordered boxes, how many must be opened at most by halving?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '7', zh: '7', en: '7' }],
          answer: 0,
          explain: { de: 'Es bleiben 7, dann 3, dann 1.', zh: '剩下的依次是 7、3、1。', en: 'What remains is 7, then 3, then 1.' }
        }
      ]
    }
  ]
});
