/* MK-B03 · Dominosteine auf dem Schachbrett / 棋盘上的多米诺骨牌 / Dominoes on the chessboard */
Lab.lesson({
  id: 'MK-B03',
  requires: [{ src: 'sims/domino3d.js', module: true }],
  sim: () => Sims.domino3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'klein', w: 'bunt', d: '', locked: ['w', 'neu', 'tap'] },
      text: {
        de: 'Ein Brett mit 4 · 4 Feldern. Zwei Ecken fehlen, es bleiben **14 Felder**. Ein Dominostein deckt genau **zwei Nachbarfelder** ab.\n\nSieben Steine sollen das Brett lückenlos bedecken. Keiner darf überstehen, keiner auf einem anderen liegen.',
        zh: '一块 4 × 4 的棋盘，缺了两个角，剩下 **14 格**。一块多米诺骨牌正好盖住**两个相邻的格子**。\n\n要用七块骨牌不留空隙地盖满棋盘，不能伸出去，也不能重叠。',
        en: 'A board with 4 · 4 squares. Two corners are missing, **14 squares** remain. A domino covers exactly **two neighbouring squares**.\n\nSeven dominoes are to cover the board without gaps. None may stick out, none may lie on another.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'klein', w: 'bunt', d: '', reset: true, locked: ['w'] },
      text: {
        de: 'Hier fehlen die **zwei oberen** Ecken. Bedecke das Brett: Tippe immer zwei Nachbarfelder an. Ein Tipp auf einen Stein nimmt ihn wieder weg.',
        zh: '这里缺的是**上面两个**角。盖满棋盘：每次点两个相邻的格子。点骨牌可以把它拿走。',
        en: 'Here the **two upper** corners are missing. Cover the board: always tap two neighbouring squares. Tapping a domino takes it away again.'
      },
      goal: s => s.seen.includes('voll:bunt'),
      done: {
        de: 'Sieben Steine, alles bedeckt. Jetzt fehlen stattdessen zwei **gegenüberliegende** Ecken. Auch dann bleiben 14 Felder übrig.',
        zh: '七块骨牌，全部盖满。现在改成缺**对角**的两个角，同样剩下 14 格。',
        en: 'Seven dominoes, everything covered. Now two **opposite** corners are missing instead. Again 14 squares remain.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'klein', w: 'ecken', d: '', hide: true, locked: ['w', 'neu'] },
      text: {
        de: 'Zwei **gegenüberliegende** Ecken fehlen. Lässt sich dieses Brett mit sieben Steinen bedecken?',
        zh: '缺了**对角**的两个角。这块棋盘能用七块骨牌盖满吗？',
        en: 'Two **opposite** corners are missing. Can this board be covered with seven dominoes?'
      },
      options: [
        { de: 'ja, denn 14 : 2 = 7', zh: '能，因为 14 ÷ 2 = 7', en: 'yes, because 14 : 2 = 7' },
        { de: 'ja, aber man muss schräg legen', zh: '能，但要斜着放', en: 'yes, but you have to lay them diagonally' },
        { de: 'nein', zh: '不能', en: 'no' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'klein', w: 'ecken', d: '', reset: true, locked: ['w'] },
      text: {
        de: 'Lege so viele Steine wie möglich. Hast du **sechs**, sieh dir die zwei freien Felder an.',
        zh: '尽量多放骨牌。放好**六块**后，看看剩下的两格。',
        en: 'Lay as many dominoes as possible. When you have **six**, look at the two free squares.'
      },
      goal: s => s.seen.includes('sechs'),
      done: {
        de: 'Die zwei freien Felder haben **dieselbe Farbe**. Das ist kein Pech!\n\nJeder Stein bedeckt ein **dunkles und ein helles** Feld. Gegenüberliegende Ecken sind beide dunkel. Es bleiben 6 dunkle und 8 helle Felder. Sieben Steine bräuchten von jeder Farbe sieben.',
        zh: '剩下的两格**颜色相同**。这不是运气不好！\n\n每块骨牌盖住**一个深色格和一个浅色格**。对角的两个角都是深色，于是剩下 6 个深色格和 8 个浅色格。七块骨牌需要每种颜色各七格。',
        en: 'The two free squares have **the same colour**. That is not bad luck!\n\nEvery domino covers **one dark and one light** square. Opposite corners are both dark. 6 dark and 8 light squares remain. Seven dominoes would need seven of each colour.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gross', r: '0,7', hide: true },
      text: {
        de: 'Jetzt das große Brett mit 8 · 8 Feldern. Du darfst **zwei beliebige** Felder herausnehmen. Wann passen 31 Dominosteine hinein?',
        zh: '现在换成 8 × 8 的大棋盘。你可以拿掉**任意两格**。什么时候能放进 31 块骨牌？',
        en: 'Now the large board with 8 · 8 squares. You may take out **any two** squares. When do 31 dominoes fit in?'
      },
      options: [
        { de: 'wenn die zwei Felder verschiedene Farben haben', zh: '当这两格颜色不同时', en: 'when the two squares have different colours' },
        { de: 'nur wenn es zwei Ecken sind', zh: '只有当它们是两个角时', en: 'only when they are two corners' },
        { de: 'immer', zh: '总是可以', en: 'always' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gross', r: '', reset: true },
      text: {
        de: 'Nimm erst zwei Felder **gleicher** Farbe heraus, dann zwei **verschiedene**. Das Programm legt jeweils so viele Steine wie möglich.',
        zh: '先拿掉两个**同色**的格子，再拿掉两个**异色**的。程序每次都会放尽可能多的骨牌。',
        en: 'First take out two squares of the **same** colour, then two **different** ones. The program lays as many dominoes as possible each time.'
      },
      goal: s => s.seen.includes('g:gleich') && s.seen.includes('g:versch'),
      done: {
        de: 'Gleiche Farbe: höchstens 30 Steine, zwei Felder bleiben frei. Verschiedene Farben: **immer** 31.\n\nFür die erste Aussage reicht das Zählen der Farben. Die zweite ist schwerer. Der Mathematiker Ralph Gomory fand dafür einen schönen Beweis, er steht auf der Wissensseite.',
        zh: '同色：最多 30 块，总剩两格。异色：**总能**放 31 块。\n\n第一句话只要数颜色就能说明。第二句更难，数学家拉尔夫·戈莫里找到了一个漂亮的证明，见知识页。',
        en: 'Same colour: at most 30 dominoes, two squares stay free. Different colours: **always** 31.\n\nFor the first statement counting the colours is enough. The second is harder. The mathematician Ralph Gomory found a beautiful proof for it, which is on the knowledge page.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'drei', e: -1, reset: true },
      text: {
        de: 'Jetzt Steine aus **drei** Feldern in einer Reihe und **drei** Farben. Ein Feld muss weg, 63 bleiben für 21 Steine. Finde ein Feld, bei dem **beide** Färbungen aufgehen: dreimal 21.',
        zh: '现在换成一排**三格**的骨牌，用**三种**颜色。要拿掉一格，剩下 63 格给 21 块骨牌。找出一格，使**两种**染色都相等：三个 21。',
        en: 'Now tiles of **three** squares in a row and **three** colours. One square must go, 63 remain for 21 tiles. Find a square for which **both** colourings balance: three times 21.'
      },
      goal: s => s.seen.includes('d:ok'),
      done: {
        de: 'Es gibt nur **vier** solche Felder, und bei ihnen klappt es wirklich: Die weißen Streifen zeigen eine Lösung. Bei allen anderen 60 Feldern ist es unmöglich.\n\nJeder Dreierstein bedeckt jede Farbe genau einmal. Man wählt die Färbung also so, dass **jeder Stein gleich viel** von jeder Farbe bekommt.',
        zh: '这样的格子只有**四个**，而且它们确实可行：白色长条就是一种摆法。其余 60 格都不可能。\n\n每块三格骨牌都正好盖住每种颜色一次。所以染色要选得让**每块骨牌盖住的各种颜色一样多**。',
        en: 'There are only **four** such squares, and with them it really works: the white strips show a solution. With all the other 60 squares it is impossible.\n\nEvery tile of three covers each colour exactly once. So you choose the colouring such that **every tile gets the same amount** of each colour.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Brett hat 5 · 5 Felder. Kann man es vollständig mit Dominosteinen bedecken?',
            zh: '棋盘有 5 × 5 格。能用多米诺骨牌完全盖满吗？',
            en: 'A board has 5 · 5 squares. Can it be covered completely with dominoes?'
          },
          options: [
            { de: 'nein, denn 25 ist ungerade', zh: '不能，因为 25 是奇数', en: 'no, because 25 is odd' },
            { de: 'ja, mit 12 Steinen', zh: '能，用 12 块', en: 'yes, with 12 dominoes' },
            { de: 'ja, mit 13 Steinen', zh: '能，用 13 块', en: 'yes, with 13 dominoes' }
          ],
          answer: 0,
          explain: {
            de: 'Jeder Stein bedeckt zwei Felder, also immer eine gerade Anzahl.',
            zh: '每块盖两格，总数总是偶数。',
            en: 'Every domino covers two squares, so always an even number.'
          }
        },
        {
          q: {
            de: 'Beim 5 · 5-Brett sind die Ecken dunkel. Ein Feld darf fehlen, der Rest soll mit 12 Steinen bedeckt werden. Welche Farbe muss das fehlende Feld haben?',
            zh: '5 × 5 棋盘的角是深色的。拿掉一格，其余用 12 块盖满。拿掉的格子必须是什么颜色？',
            en: 'On the 5 · 5 board the corners are dark. One square may be missing, the rest is to be covered with 12 dominoes. Which colour must the missing square have?'
          },
          options: [{ de: 'hell', zh: '浅色', en: 'light' }, { de: 'dunkel', zh: '深色', en: 'dark' }, { de: 'egal', zh: '都可以', en: 'either' }],
          answer: 1,
          explain: {
            de: 'Es gibt 13 dunkle und 12 helle Felder. Fehlen muss ein dunkles.',
            zh: '有 13 个深色格和 12 个浅色格，必须少一个深色的。',
            en: 'There are 13 dark and 12 light squares. A dark one must be missing.'
          }
        },
        {
          q: {
            de: 'Ein Springer zieht auf dem Schachbrett immer auf ein Feld der anderen Farbe. Er startet auf Weiß. Wo steht er nach 7 Zügen?',
            zh: '国际象棋里，马每走一步都会到另一种颜色的格子。它从白格出发，走 7 步后在哪里？',
            en: 'A knight on the chessboard always moves to a square of the other colour. It starts on white. Where is it after 7 moves?'
          },
          options: [
            { de: 'auf Weiß', zh: '白格', en: 'on white' },
            { de: 'hängt vom Weg ab', zh: '取决于走法', en: 'depends on the route' },
            { de: 'auf Schwarz', zh: '黑格', en: 'on black' }
          ],
          answer: 2,
          explain: {
            de: 'Nach einer ungeraden Zahl von Farbwechseln steht er auf der anderen Farbe.',
            zh: '颜色变换奇数次后，它在另一种颜色上。',
            en: 'After an odd number of colour changes it stands on the other colour.'
          }
        },
        {
          q: {
            de: 'Die Farben gehen auf: gleich viele dunkle und helle Felder. Was weißt du dann sicher?',
            zh: '两种颜色的格数相等。这时你能肯定什么？',
            en: 'The colours balance: equally many dark and light squares. What do you know for certain then?'
          },
          options: [
            { de: 'Eine Bedeckung gibt es auf jeden Fall.', zh: '一定能盖满。', en: 'A covering definitely exists.' },
            { de: 'Nur dass die Farbzählung kein Hindernis ist.', zh: '只知道颜色数目不构成障碍。', en: 'Only that counting colours is no obstacle.' },
            { de: 'Es gibt genau eine Bedeckung.', zh: '恰好只有一种盖法。', en: 'There is exactly one covering.' }
          ],
          answer: 1,
          explain: {
            de: 'Auch bei passenden Farben kann ein Feld eingesperrt sein. Man braucht noch ein Beispiel.',
            zh: '即使颜色相符，也可能有格子被围死。还需要一个例子。',
            en: 'Even with matching colours a square can be locked in. You still need an example.'
          }
        }
      ]
    }
  ]
});
