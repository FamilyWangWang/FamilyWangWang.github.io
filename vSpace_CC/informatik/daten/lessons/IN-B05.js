/* IN-B05 · Fehler finden: der Trick mit der Prüfkarte / 找出错误：校验牌的把戏 / Finding errors: the check card trick */
Lab.lesson({
  id: 'IN-B05',
  requires: [{ src: 'sims/pruef3d.js', module: true }],
  sim: () => Sims.pruef3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'reihe', n: 0, reset: true, locked: ['n'] },
      text: {
        de: 'Schwarze und weiße Karten sind Bits: 1 und 0. Sieben davon sind eine Nachricht. Auf dem Weg durch Kabel und Funk kann ein Bit umkippen, zum Beispiel durch eine Störung.\n\nDarum legt der Absender eine achte Karte dazu, die **Prüfkarte**. Er wählt sie so, dass die Zahl der schwarzen Karten immer **gerade** ist. Hier sind es vier.',
        zh: '黑牌和白牌就是比特：1 和 0。其中七张是一条消息。经过电缆和无线电时，某个比特可能因为干扰翻转。\n\n所以发送者加上第八张牌：**校验牌**。它的选法是：让黑牌的总数始终是**偶数**。这里是四张。',
        en: 'Black and white cards are bits: 1 and 0. Seven of them are a message. On the way through cables and radio a bit can flip, for example because of interference.\n\nThat is why the sender adds an eighth card, the **check card**. It is chosen so that the number of black cards is always **even**. Here there are four.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'reihe', n: 0, reset: true },
      text: {
        de: 'Drehe unterwegs **eine** Karte um. Woran merkt der Empfänger, dass etwas nicht stimmt?',
        zh: '途中翻转**一张**牌。接收者怎样发现出了错？',
        en: 'Flip **one** card on the way. How does the receiver notice that something is wrong?'
      },
      goal: s => s.seen.includes('r:1'),
      done: {
        de: 'Jetzt sind es fünf schwarze Karten, eine **ungerade** Zahl. Das kann nicht richtig sein. Der Empfänger weiß allerdings nicht, welche Karte falsch ist. Er bittet um eine neue Sendung.',
        zh: '现在有五张黑牌，是**奇数**，肯定不对。不过接收者不知道错的是哪一张，只能请求重发。',
        en: 'Now there are five black cards, an **odd** number. That cannot be right. However, the receiver does not know which card is wrong. They ask for it to be sent again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reihe', n: 2, hide: true, locked: ['n'] },
      text: {
        de: 'Diesmal kippen **zwei** Karten um. Bemerkt der Empfänger den Fehler?',
        zh: '这次有**两张**牌翻转了。接收者能发现错误吗？',
        en: 'This time **two** cards flip. Does the receiver notice the error?'
      },
      options: [
        { de: 'Ja, zwei Fehler fallen noch mehr auf.', zh: '能，两个错误更明显。', en: 'Yes, two errors stand out even more.' },
        { de: 'Nein, die Zahl der schwarzen ist wieder gerade.', zh: '不能，黑牌数又是偶数了。', en: 'No, the number of black ones is even again.' },
        { de: 'Nur, wenn beide Karten vorher schwarz waren.', zh: '只有两张原来都是黑牌时才能。', en: 'Only if both cards were black before.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'reihe', n: 1, reset: true },
      text: { de: 'Prüfe **2**, **3** und **4** umgedrehte Karten.', zh: '检验翻转 **2**、**3** 和 **4** 张牌的情况。', en: 'Check **2**, **3** and **4** flipped cards.' },
      goal: s => [2, 3, 4].every(n => s.seen.includes('r:' + n)),
      done: {
        de: 'Jedes Umdrehen macht aus gerade ungerade und umgekehrt. Bemerkt wird nur eine **ungerade** Zahl von Fehlern. Zum Glück sind einzelne Fehler viel häufiger als doppelte.',
        zh: '每翻一张，奇偶就变一次。只有错误数是**奇数**时才能发现。幸好单个错误比成对的常见得多。',
        en: 'Each flip turns even into odd and vice versa. Only an **odd** number of errors is noticed. Luckily single errors are much more common than double ones.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gitter', z: 1, s: 1, hide: true, locked: ['z', 's'] },
      text: {
        de: 'Nun liegen 25 Karten im Quadrat. Jede **Zeile** und jede **Spalte** bekommt eine eigene Prüfkarte (mit Goldrand). Danach wurde eine einzige Karte umgedreht. Was kann der Empfänger herausfinden?',
        zh: '现在 25 张牌排成方阵。每**行**、每**列**都有自己的校验牌（金边）。之后有一张牌被翻转了。接收者能查出什么？',
        en: 'Now 25 cards lie in a square. Every **row** and every **column** gets a check card of its own (with a gold edge). After that a single card was flipped. What can the receiver find out?'
      },
      options: [
        { de: 'genau, welche Karte es ist', zh: '究竟是哪一张', en: 'exactly which card it is' },
        { de: 'nur, dass etwas falsch ist', zh: '只知道有错', en: 'only that something is wrong' },
        { de: 'nur, in welcher Zeile sie liegt', zh: '只知道在哪一行', en: 'only which row it is in' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gitter', z: 1, s: 1, reset: true },
      text: {
        de: 'Finde die umgedrehte Karte: Suche die Zeile und die Spalte mit einer **ungeraden** Zahl schwarzer Karten.',
        zh: '找出被翻转的牌：找到黑牌数为**奇数**的那一行和那一列。',
        en: 'Find the flipped card: look for the row and the column with an **odd** number of black cards.'
      },
      goal: s => s.seen.includes('g:4:2'),
      done: {
        de: 'Zeile 4 und Spalte 2 sind ungerade. Wo sie sich kreuzen, liegt der Fehler. Dreht man die Karte zurück, ist alles **repariert**, ohne dass jemand die Nachricht noch einmal schicken muss.',
        zh: '第 4 行和第 2 列是奇数，交叉处就是错误。把牌翻回来，一切就**修好了**，不用任何人重新发送。',
        en: 'Row 4 and column 2 are odd. Where they cross lies the error. If you turn the card back, everything is **repaired** without anyone having to send the message again.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gitter', z: 4, s: 2, locked: ['z', 's'] },
      text: {
        de: 'Zusätzliche Bits, die Fehler verraten oder sogar reparieren, stecken fast überall: im Mobilfunk, auf Speicherkarten und im **QR-Code**. Den kannst du noch lesen, wenn ein Stück verschmutzt ist.\n\nDie Raumsonde Voyager funkt aus über 20 Milliarden Kilometern Entfernung. Um ein Bild noch einmal zu bitten, würde fast zwei Tage dauern. Da ist es besser, wenn die Erde Fehler selbst ausbessern kann.\n\nDen Kartentrick kannst du vorführen: Lass jemanden 25 Karten legen, füge „damit es schwerer wird“ eine Zeile und eine Spalte an und finde dann jede umgedrehte Karte.',
        zh: '能发现甚至修复错误的附加比特几乎无处不在：手机通信、存储卡，还有**二维码**。即使弄脏了一块，二维码仍然能读出来。\n\n旅行者号探测器在 200 多亿公里外发来信号。请求重发一张图要将近两天，所以最好地球能自己修复错误。\n\n这个牌的把戏你可以表演：请别人摆 25 张牌，你“为了增加难度”再加一行一列，然后就能找出任何一张被翻的牌。',
        en: 'Extra bits that reveal or even repair errors are almost everywhere: in mobile networks, on memory cards and in the **QR code**. You can still read it when a piece of it is dirty.\n\nThe space probe Voyager transmits from more than 20 billion kilometres away. Asking for a picture again would take almost two days. It is better if the Earth can mend errors by itself.\n\nYou can perform the card trick: let someone lay out 25 cards, add a row and a column "to make it harder" and then find any flipped card.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Nachricht 1 0 1 1 bekommt ein Prüfbit, damit die Zahl der Einsen gerade ist. Welches?',
            zh: '给消息 1 0 1 1 加一个校验位，使 1 的个数为偶数。应该加什么？',
            en: 'The message 1 0 1 1 gets a check bit so that the number of ones is even. Which one?'
          },
          options: [{ de: '0', zh: '0', en: '0' }, { de: 'egal', zh: '都可以', en: 'it does not matter' }, { de: '1', zh: '1', en: '1' }],
          answer: 2,
          explain: { de: 'Drei Einsen sind ungerade. Mit einer vierten wird es gerade.', zh: '三个 1 是奇数，加上第四个就成了偶数。', en: 'Three ones are odd. With a fourth it becomes even.' }
        },
        {
          q: {
            de: 'Ein Prüfbit am Ende einer Reihe. Vier Bits kippen um. Was geschieht?',
            zh: '一行末尾有一个校验位。有四个比特翻转了。会怎样？',
            en: 'A check bit at the end of a row. Four bits flip. What happens?'
          },
          options: [
            { de: 'Der Fehler wird nicht bemerkt.', zh: '错误没有被发现。', en: 'The error is not noticed.' },
            { de: 'Der Fehler wird bemerkt.', zh: '错误被发现。', en: 'The error is noticed.' },
            { de: 'Der Fehler wird repariert.', zh: '错误被修复。', en: 'The error is repaired.' }
          ],
          answer: 0,
          explain: {
            de: 'Vier ist gerade, also bleibt auch die Zahl der Einsen gerade.',
            zh: '四是偶数，所以 1 的个数仍为偶数。',
            en: 'Four is even, so the number of ones stays even as well.'
          }
        },
        {
          q: {
            de: 'Wie viele Prüfkarten braucht ein Quadrat aus 5 × 5 Karten mindestens, wenn jede Zeile und jede Spalte eine eigene bekommt?',
            zh: '5 × 5 的方阵，每行每列各要一张校验牌，至少需要几张？',
            en: 'How many check cards does a square of 5 × 5 cards need at least if every row and every column gets its own?'
          },
          options: [{ de: '25', zh: '25', en: '25' }, { de: '10', zh: '10', en: '10' }, { de: '5', zh: '5', en: '5' }],
          answer: 1,
          explain: {
            de: '5 Zeilen und 5 Spalten. Die Karte in der Ecke ist eine Zugabe.',
            zh: '5 行加 5 列。角上那张是额外的。',
            en: '5 rows and 5 columns. The card in the corner is an extra.'
          }
        }
      ]
    }
  ]
});
