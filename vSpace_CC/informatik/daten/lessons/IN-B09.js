/* IN-B09 · Starke Passwörter: Länge schlägt Sonderzeichen / 强密码：长度胜过特殊符号 / Strong passwords: length beats symbols */
Lab.lesson({
  id: 'IN-B09',
  requires: [{ src: 'sims/passw3d.js', module: true }],
  sim: () => Sims.passw3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schloss', n: 1, locked: ['n'] },
      text: {
        de: 'Ein Zahlenschloss mit **einer** Ziffer hat 10 Möglichkeiten: 0 bis 9. Jeder kleine Würfel rechts steht für eine davon. Wer alle durchprobiert, findet die richtige garantiert.\n\nMit Passwörtern ist es genauso. Ein Angreifer lässt ein Programm probieren. Die Frage ist nur, **wie lange** es braucht.',
        zh: '只有**一位**数字的密码锁有 10 种可能：0 到 9。右边每个小方块代表一种。全部试一遍，一定能找到正确的那个。\n\n密码也是这样。攻击者让程序去试。问题只在于要试**多久**。',
        en: 'A combination lock with **one** digit has 10 possibilities: 0 to 9. Each small cube on the right stands for one of them. If you try them all, you are certain to find the right one.\n\nPasswords are just the same. An attacker lets a program try. The only question is **how long** it takes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schloss', n: 3, hide: true, locked: ['n'] },
      text: {
        de: 'Wie viele Möglichkeiten hat ein Schloss mit **drei** Ziffern?',
        zh: '**三位**数字的锁有多少种可能？',
        en: 'How many possibilities does a lock with **three** digits have?'
      },
      options: [{ de: '30', zh: '30', en: '30' }, { de: '300', zh: '300', en: '300' }, { de: '1000', zh: '1000', en: '1000' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'schloss', n: 1, reset: true },
      text: {
        de: 'Erhöhe auf **zwei** und dann auf **drei** Ziffern. Achte auf die Form.',
        zh: '增加到**两位**，再到**三位**。注意形状。',
        en: 'Go up to **two** and then to **three** digits. Watch the shape.'
      },
      goal: s => s.seen.includes('n:2') && s.seen.includes('n:3'),
      done: {
        de: '10, 100, 1000: erst eine Reihe, dann eine Fläche, dann ein Würfel. Jede weitere Ziffer **multipliziert** mit 10.\n\nAllgemein: Zahl der Zeichen, so oft mit sich selbst malgenommen, wie das Passwort lang ist.',
        zh: '10、100、1000：先是一排，再是一面，最后是一个立方体。每多一位就**乘**以 10。\n\n一般规律：可用字符的个数自乘，密码有几位就乘几次。',
        en: '10, 100, 1000: first a row, then an area, then a cube. Every further digit **multiplies** by 10.\n\nIn general: the number of signs, multiplied by itself as often as the password is long.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'laenge', a: 95, L: 8, hide: true, locked: ['a', 'L'] },
      text: {
        de: 'Beide Passwörter sind rein zufällig gewürfelt. **A**: 8 Zeichen, auch mit Sonderzeichen (95 verschiedene Zeichen). **B**: 12 Zeichen, nur kleine Buchstaben (26 verschiedene). Welches hält beim Durchprobieren länger?',
        zh: '两个密码都是完全随机产生的。**A**：8 个字符，含特殊符号（95 种字符）。**B**：12 个字符，只有小写字母（26 种）。逐个试的话，哪个撑得更久？',
        en: 'Both passwords are made purely at random. **A**: 8 signs, also with symbols (95 different signs). **B**: 12 signs, only small letters (26 different). Which one lasts longer against trying everything?'
      },
      options: [
        { de: 'A, wegen der Sonderzeichen', zh: 'A，因为有特殊符号', en: 'A, because of the symbols' },
        { de: 'B, wegen der Länge', zh: 'B，因为更长', en: 'B, because of the length' },
        { de: 'beide etwa gleich lang', zh: '差不多', en: 'both about the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'laenge', a: 26, L: 8, reset: true },
      text: {
        de: 'Stelle beide ein: **95 Zeichen, Länge 8** und **26 Zeichen, Länge 12**. Der Angreifer schafft im Modell eine Milliarde Versuche je Sekunde.',
        zh: '把两种都调出来：**95 种字符、长度 8**，和 **26 种字符、长度 12**。模型中攻击者每秒试十亿次。',
        en: 'Set both: **95 signs, length 8** and **26 signs, length 12**. In the model the attacker manages one billion tries per second.'
      },
      goal: s => s.seen.includes('z:95:8') && s.seen.includes('z:26:12'),
      done: {
        de: 'A: rund 77 Tage. B: rund 3 Jahre. Vier kleine Buchstaben mehr bringen mehr als alle Sonderzeichen.\n\nDenn jedes weitere Zeichen multipliziert mit 26. Schon zwei zusätzliche Buchstaben, also Länge 14, ergeben über 2000 Jahre. Im Durchschnitt findet der Angreifer das Passwort nach der halben Zeit.',
        zh: 'A：约 77 天。B：约 3 年。多四个小写字母，比所有特殊符号都管用。\n\n因为每多一个字符就乘以 26。再加两个字母，即长度 14，就要 2000 多年。平均来说，攻击者用一半时间就能找到。',
        en: 'A: about 77 days. B: about 3 years. Four more small letters bring more than all the symbols.\n\nFor every further sign multiplies by 26. Just two additional letters, so length 14, make more than 2000 years. On average the attacker finds the password after half the time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'woerter', w: 4, hide: true, locked: ['w'] },
      text: {
        de: 'Ein langes Passwort merkt man sich schwer. Idee: **zufällige Wörter** aus einer Liste mit 7776 Wörtern würfeln. Ein Wort ist sofort geknackt. Mit jedem weiteren Wort wächst die Zahl der Möglichkeiten …',
        zh: '长密码难记。有个办法：从一份 7776 个词的表里**随机**掷骰子选词。一个词马上就能破解。每多一个词，可能的数目就……',
        en: 'A long password is hard to remember. Idea: use dice to pick **random words** from a list of 7776 words. One word is cracked at once. With every further word the number of possibilities …'
      },
      options: [
        { de: 'verdoppelt sich', zh: '翻一倍', en: 'doubles' },
        { de: 'wird 7776-mal so groß', zh: '变成 7776 倍', en: 'becomes 7776 times as large' },
        { de: 'wächst um 7776', zh: '增加 7776', en: 'grows by 7776' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'woerter', w: 1, reset: true },
      text: {
        de: 'Finde heraus, ab wie vielen Wörtern es **über 100 Jahre** dauert.',
        zh: '找出需要几个词，才要**100 年以上**。',
        en: 'Find out from how many words on it takes **more than 100 years**.'
      },
      goal: s => s.seen.includes('w:4') && s.seen.includes('w:5'),
      done: {
        de: 'Vier Wörter: rund 42 Tage. **Fünf** Wörter: rund 900 Jahre.\n\nWichtig ist der **Zufall**. Fünf Würfel bestimmen hier jedes Wort. Denkst du dir selbst einen Satz aus oder nimmst ein Zitat, probiert ein Angreifer das viel früher. Dasselbe gilt für Namen, Geburtstage und „Passwort1!“.',
        zh: '四个词：约 42 天。**五个**词：约 900 年。\n\n关键在于**随机**。这里每个词都由五颗骰子决定。如果你自己编一句话或用名言，攻击者会早得多就试到。姓名、生日和“Passwort1!”也一样。',
        en: 'Four words: about 42 days. **Five** words: about 900 years.\n\nWhat matters is **chance**. Here five dice decide on each word. If you make up a sentence yourself or take a quotation, an attacker tries that much earlier. The same goes for names, birthdays and “Password1!”.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'laenge', a: 26, L: 14 },
      text: {
        de: '**Drei Regeln für den Alltag:**\n\n1. Für jedes wichtige Konto ein **eigenes** Passwort. Wird ein Dienst bestohlen, sind die anderen sicher.\n2. Ein **Passwortmanager** würfelt und merkt sich lange Passwörter für dich.\n3. **Zwei Schritte** einschalten: Dann reicht das Passwort allein nicht.\n\nGib dein Passwort niemandem, auch nicht „dem Support“. Und tippe nie ein echtes Passwort in eine Testseite ein.',
        zh: '**日常三条规则：**\n\n1. 每个重要账号用**不同的**密码。一家网站被盗，其他的仍然安全。\n2. **密码管理器**能替你随机生成并记住长密码。\n3. 打开**两步验证**：这样光有密码还不够。\n\n不要把密码告诉任何人，包括自称“客服”的人。也不要在测试网页上输入真实密码。',
        en: '**Three rules for everyday life:**\n\n1. A **separate** password for every important account. If one service is robbed, the others are safe.\n2. A **password manager** makes up and remembers long passwords for you.\n3. Switch on **two steps**: then the password alone is not enough.\n\nGive your password to nobody, not even to “support”. And never type a real password into a test page.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Code besteht aus 2 zufälligen Kleinbuchstaben (je 26 möglich). Wie viele Codes gibt es?',
            zh: '一个代码由 2 个随机小写字母组成（各有 26 种）。共有多少种？',
            en: 'A code consists of 2 random small letters (26 possible each). How many codes are there?'
          },
          options: [{ de: '676', zh: '676', en: '676' }, { de: '52', zh: '52', en: '52' }, { de: '262', zh: '262', en: '262' }],
          answer: 0,
          explain: { de: '26 · 26 = 676.', zh: '26 × 26 = 676。', en: '26 · 26 = 676.' }
        },
        {
          q: {
            de: 'Ein zufälliges Passwort aus Ziffern wird um **zwei** Ziffern verlängert. Das Durchprobieren dauert dann …',
            zh: '一个随机的纯数字密码加长**两位**。全部试一遍需要……',
            en: 'A random password of digits is made longer by **two** digits. Trying everything then takes …'
          },
          options: [
            { de: '2-mal so lange', zh: '2 倍时间', en: '2 times as long' },
            { de: '20-mal so lange', zh: '20 倍时间', en: '20 times as long' },
            { de: '100-mal so lange', zh: '100 倍时间', en: '100 times as long' }
          ],
          answer: 2,
          explain: { de: 'Zweimal mal 10.', zh: '乘两次 10。', en: 'Twice times 10.' }
        },
        {
          q: {
            de: 'Warum ist „Sommer2026!“ schwach, obwohl es 11 Zeichen und ein Sonderzeichen hat?',
            zh: '“Sommer2026!”有 11 个字符和特殊符号，为什么仍然很弱？',
            en: 'Why is “Summer2026!” weak although it has 11 signs and a symbol?'
          },
          options: [
            { de: 'Es hat zu wenige Buchstaben.', zh: '字母太少。', en: 'It has too few letters.' },
            { de: 'Ausrufezeichen sind verboten.', zh: '不许用感叹号。', en: 'Exclamation marks are forbidden.' },
            { de: 'Solche Muster probieren Angreifer zuerst.', zh: '攻击者会先试这类模式。', en: 'Attackers try such patterns first.' }
          ],
          answer: 2,
          explain: {
            de: 'Die Rechnung mit allen Möglichkeiten gilt nur für zufällige Passwörter.',
            zh: '按所有可能来计算，只对随机密码成立。',
            en: 'The calculation with all possibilities only holds for random passwords.'
          }
        },
        {
          q: {
            de: 'Warum soll man dasselbe starke Passwort nicht auf vielen Seiten benutzen?',
            zh: '为什么不应在许多网站用同一个强密码？',
            en: 'Why should you not use the same strong password on many sites?'
          },
          options: [
            { de: 'Es wird durch häufiges Tippen schwächer.', zh: '输入多了会变弱。', en: 'It gets weaker through frequent typing.' },
            { de: 'Wird eine Seite bestohlen, passt es auch auf den anderen.', zh: '一家被盗，其他网站也能登录。', en: 'If one site is robbed, it fits the others too.' },
            { de: 'Es dauert dann länger beim Anmelden.', zh: '登录会变慢。', en: 'Logging in then takes longer.' }
          ],
          answer: 1,
          explain: {
            de: 'Angreifer probieren gestohlene Passwörter sofort auf anderen Seiten.',
            zh: '攻击者会马上拿偷来的密码去试别的网站。',
            en: 'Attackers try stolen passwords on other sites at once.'
          }
        }
      ]
    }
  ]
});
