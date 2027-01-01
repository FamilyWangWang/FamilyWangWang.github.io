/* IN-C12 · QR-Code mit Fleck: Eine Gerade repariert ihn / 有污渍的二维码：用一条直线修复 / A QR code with a stain: a line repairs it */
Lab.lesson({
  id: 'IN-C12',
  requires: [{ src: 'sims/gerade3d.js', module: true }],
  sim: () => Sims.gerade3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weg', f: 0, locked: ['f'] },
      text: {
        de: 'Ein QR-Code lässt sich oft noch lesen, obwohl ein Stück fehlt. Dahinter steckt eine erstaunlich einfache Idee.\n\nDie Nachricht besteht hier aus **zwei** Zahlen: Start **3** und Schritt **2**. Statt nur sie zu senden, rechnen wir daraus sechs Werte: 3, 5, 7, 9, 11, 13. Als Punkte gezeichnet liegen sie auf **einer Geraden**.',
        zh: '二维码缺了一块，往往还能读出来。背后的想法出奇地简单。\n\n这里的消息是**两个**数：起点 **3** 和步长 **2**。我们不只发送这两个数，而是用它们算出六个值：3、5、7、9、11、13。画成点，它们都在**一条直线**上。',
        en: 'A QR code can often still be read although a piece is missing. Behind this there is an astonishingly simple idea.\n\nHere the message consists of **two** numbers: start **3** and step **2**. Instead of sending only them, we calculate six values from them: 3, 5, 7, 9, 11, 13. Drawn as points they lie on **one line**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', f: 4, hide: true, locked: ['f'] },
      text: {
        de: 'Unterwegs gehen **vier** der sechs Werte verloren. Der Empfänger weiß, welche fehlen und dass alle auf einer Geraden lagen. Kann er die Nachricht noch ausrechnen?',
        zh: '途中丢了六个值中的**四个**。接收者知道缺的是哪几个，也知道它们原本在一条直线上。他还能算出消息吗？',
        en: 'On the way **four** of the six values get lost. The receiver knows which are missing and that all lay on one line. Can they still work out the message?'
      },
      options: [
        { de: 'Nein, es fehlt mehr als die Hälfte.', zh: '不能，丢了一半以上。', en: 'No, more than half is missing.' },
        { de: 'Nur ungefähr', zh: '只能算个大概', en: 'Only roughly' },
        { de: 'Ja, ganz genau', zh: '能，而且完全准确', en: 'Yes, exactly' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'weg', f: 0, reset: true },
      text: { de: 'Lösche nach und nach Werte: erst **4**, dann **5**.', zh: '一个一个删掉：先到 **4** 个，再到 **5** 个。', en: 'Delete values one by one: first **4**, then **5**.' },
      goal: s => s.seen.includes('f:4') && s.seen.includes('f:5'),
      done: {
        de: '**Zwei** Punkte legen eine Gerade fest, egal welche zwei. Bleibt nur einer übrig, passen unendlich viele Geraden.\n\nEine Nachricht aus 2 Zahlen braucht also 2 heile Werte. Alle weiteren sind **Reserve**. Bei drei Zahlen nimmt man eine Parabel, dann genügen drei Punkte, und so weiter.',
        zh: '**两个**点就确定一条直线，随便哪两个都行。只剩一个点时，有无数条直线经过它。\n\n所以，由 2 个数组成的消息需要 2 个完好的值，其余都是**备用**。如果消息是三个数，就用抛物线，那时三个点就够了，以此类推。',
        en: '**Two** points fix a line, no matter which two. If only one is left, infinitely many lines fit.\n\nSo a message of 2 numbers needs 2 intact values. All the others are a **reserve**. For three numbers you take a parabola, then three points are enough, and so on.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'falsch', e: 2, hide: true, locked: ['e'] },
      text: {
        de: 'Schlimmer: Jetzt kommen alle sechs Werte an, aber **zwei sind falsch**, und niemand weiß, welche. Der Empfänger sucht die Gerade mit den **meisten** Punkten. Findet er sicher die richtige?',
        zh: '更糟的情况：六个值都到了，但**有两个是错的**，而且不知道是哪两个。接收者寻找经过**最多**点的直线。他一定能找到正确的那条吗？',
        en: 'Worse: now all six values arrive, but **two are wrong**, and nobody knows which. The receiver looks for the line with the **most** points. Do they surely find the right one?'
      },
      options: [
        {
          de: 'Ja, vier Punkte liegen auf ihr, auf jeder anderen höchstens drei.',
          zh: '能，有四个点在它上面，其他任何直线上最多三个。',
          en: 'Yes, four points lie on it, on any other at most three.'
        },
        { de: 'Nein, falsche Werte verraten sich nie.', zh: '不能，错误的值从不露馅。', en: 'No, wrong values never give themselves away.' },
        { de: 'Nur, wenn die falschen nebeneinanderliegen', zh: '只有错的两个相邻时才行', en: 'Only if the wrong ones are next to each other' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'falsch', e: 0, reset: true },
      text: { de: 'Erhöhe die Fehler auf **2** und dann auf **3**.', zh: '把错误增加到 **2** 个，再到 **3** 个。', en: 'Increase the mistakes to **2** and then to **3**.' },
      goal: s => s.seen.includes('e:2') && s.seen.includes('e:3'),
      done: {
        de: 'Bei 2 Fehlern steht es 4 Punkte gegen höchstens 2 in diesem Beispiel. Eine falsche Gerade kann höchstens einen richtigen Punkt treffen, dazu die zwei falschen: nie mehr als 3.\n\nBei 3 Fehlern kann es 3 gegen 3 stehen. Niemand kann mehr entscheiden. Unbekannte Fehler kosten also **doppelt** so viel Reserve wie bekannte Lücken: 4 Reservewerte heilen 4 Lücken oder 2 Fehler.',
        zh: '有 2 个错误时，本例中是 4 个点对最多 2 个点。一条错误的直线最多经过一个正确的点，加上两个错的：绝不会超过 3 个。\n\n有 3 个错误时，可能是 3 对 3，谁也无法判断。所以未知的错误所耗的备用量是已知缺失的**两倍**：4 个备用值能补 4 个缺失，或改正 2 个错误。',
        en: 'With 2 mistakes it is 4 points against at most 2 in this example. A wrong line can hit at most one correct point, plus the two wrong ones: never more than 3.\n\nWith 3 mistakes it can be 3 against 3. Nobody can decide any more. So unknown mistakes cost **twice** as much reserve as known gaps: 4 reserve values heal 4 gaps or 2 mistakes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'qr', q: 'L', p: 20, hide: true, locked: ['q', 'p'] },
      text: {
        de: 'QR-Codes gibt es in vier Stufen. Sie verkraften bis zu rund **7 % (L), 15 % (M), 25 % (Q)** oder **30 % (H)** beschädigte Datenwörter. Ein Fleck zerstört **20 %**. Welche Stufen sind noch lesbar?',
        zh: '二维码有四个级别，最多能承受约 **7%（L）、15%（M）、25%（Q）、30%（H）** 的码字损坏。一块污渍毁掉了 **20%**。哪些级别还能读？',
        en: 'QR codes come in four levels. They cope with up to about **7% (L), 15% (M), 25% (Q)** or **30% (H)** of damaged code words. A stain destroys **20%**. Which levels are still readable?'
      },
      options: [{ de: 'alle vier', zh: '四个都能', en: 'all four' }, { de: 'nur H', zh: '只有 H', en: 'only H' }, { de: 'Q und H', zh: 'Q 和 H', en: 'Q and H' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'qr', q: 'L', p: 20, reset: true },
      text: {
        de: 'Lass den Schaden bei **20 %** und vergleiche **M** und **Q**.',
        zh: '把损坏保持在 **20%**，比较 **M** 和 **Q**。',
        en: 'Leave the damage at **20%** and compare **M** and **Q**.'
      },
      goal: s => s.seen.includes('q:M:aus') && s.seen.includes('q:Q:ok'),
      done: {
        de: 'M reicht nur bis 15 %, Q bis 25 %. Mehr Schutz hat einen Preis: Bei Stufe H sind fast zwei Drittel aller Datenwörter Reserve. Der Code wird größer, oder es passt weniger hinein.\n\nDie drei großen Quadrate in den Ecken gehören nicht dazu. Ohne sie findet die Kamera den Code schlecht. Bedecke sie also nie.',
        zh: 'M 只到 15%，Q 到 25%。保护越多，代价越大：H 级里将近三分之二的码字都是备用。码会变大，或者能装的内容变少。\n\n角上的三个大方块不算在内。没有它们，相机就很难找到二维码，所以千万别盖住。',
        en: 'M reaches only to 15%, Q to 25%. More protection has its price: at level H almost two thirds of all code words are reserve. The code gets larger, or less fits in.\n\nThe three large squares in the corners are not part of this. Without them the camera has trouble finding the code. So never cover them.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'qr', q: 'H', p: 12 },
      text: {
        de: 'Echte QR-Codes benutzen dieselbe Idee mit Kurven höheren Grades und einer besonderen Rechenart, bei der nur 256 Zahlen vorkommen. Man nennt sie **Reed-Solomon-Codes**. Sie stecken auch in CDs, im Digitalfernsehen und in den Funksignalen von Raumsonden.\n\n**Zum Ausprobieren:** Drucke einen QR-Code aus und decke die Mitte mit immer größeren Papierstücken ab. Wann gibt das Handy auf? **Vorsicht** bei fremden Codes: Sieh dir die Adresse an, bevor du sie öffnest.',
        zh: '真正的二维码用的是同样的想法，只是用更高次的曲线，以及一种只有 256 个数的特殊算法。它叫**里德–所罗门码**，也用在 CD、数字电视和太空探测器的无线电信号里。\n\n**动手试试：** 打印一个二维码，用越来越大的纸片盖住中间。手机什么时候放弃？对来历不明的码要**小心**：打开之前先看清网址。',
        en: 'Real QR codes use the same idea with curves of higher degree and a special kind of arithmetic in which only 256 numbers occur. They are called **Reed-Solomon codes**. They are also found in CDs, in digital television and in the radio signals of space probes.\n\n**To try out:** print a QR code and cover the middle with larger and larger pieces of paper. When does the phone give up? **Be careful** with unknown codes: look at the address before you open it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Gesendet wurden Punkte einer Geraden. Angekommen sind sicher richtig: bei x = 0 der Wert 4, bei x = 3 der Wert 10. Welcher Wert gehört zu x = 5?',
            zh: '发送的是一条直线上的点。确定无误收到的是：x = 0 时为 4，x = 3 时为 10。x = 5 时应为多少？',
            en: 'Points of a line were sent. Received as certainly correct: at x = 0 the value 4, at x = 3 the value 10. Which value belongs to x = 5?'
          },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '14', zh: '14', en: '14' }, { de: '16', zh: '16', en: '16' }],
          answer: 1,
          explain: { de: 'Schritt (10 − 4) : 3 = 2, also 4 + 5 · 2 = 14.', zh: '步长 (10 − 4) ÷ 3 = 2，所以 4 + 5 × 2 = 14。', en: 'Step (10 − 4) : 3 = 2, so 4 + 5 · 2 = 14.' }
        },
        {
          q: {
            de: 'Eine Nachricht aus 2 Zahlen wird als 8 Punkte einer Geraden gesendet. Wie viele bekannte Lücken sind höchstens erlaubt?',
            zh: '由 2 个数组成的消息用一条直线上的 8 个点发送。最多允许丢失几个（知道位置）？',
            en: 'A message of 2 numbers is sent as 8 points of a line. How many known gaps are allowed at most?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }, { de: '3', zh: '3', en: '3' }],
          answer: 0,
          explain: { de: 'Zwei Punkte müssen übrig bleiben.', zh: '必须剩下两个点。', en: 'Two points must remain.' }
        },
        {
          q: {
            de: 'Und wie viele falsche Werte an unbekannter Stelle sind bei diesen 8 Punkten sicher heilbar?',
            zh: '同样这 8 个点，位置未知的错误值最多能保证改正几个？',
            en: 'And how many wrong values at unknown places can surely be healed with these 8 points?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }, { de: '3', zh: '3', en: '3' }],
          answer: 2,
          explain: { de: '6 Reservewerte, jeder unbekannte Fehler kostet zwei.', zh: '6 个备用值，每个未知错误要耗两个。', en: '6 reserve values, each unknown mistake costs two.' }
        },
        {
          q: {
            de: 'Ein QR-Code der Stufe Q hat in der Mitte ein Logo, das 10 % der Datenwörter verdeckt. Was stimmt?',
            zh: '一个 Q 级二维码中间有个图标，遮住了 10% 的码字。哪个说法正确？',
            en: 'A QR code of level Q has a logo in the middle that covers 10% of the code words. What is true?'
          },
          options: [
            { de: 'Er ist nicht mehr lesbar.', zh: '已经读不出来了。', en: 'It is no longer readable.' },
            { de: 'Er ist lesbar, verträgt aber weniger weiteren Schaden.', zh: '还能读，但能承受的其他损坏变少了。', en: 'It is readable but tolerates less further damage.' },
            { de: 'Das Logo macht ihn sicherer.', zh: '图标使它更可靠。', en: 'The logo makes it safer.' }
          ],
          answer: 1,
          explain: { de: 'Von rund 25 % Reserve sind 10 % schon verbraucht.', zh: '约 25% 的余量已经用掉 10%。', en: 'Of about 25% reserve 10% are already used up.' }
        }
      ]
    }
  ]
});
