/* IN-C01 · Verschlüsseln: von Caesar bis heute / 加密：从恺撒到今天 / Encryption: from Caesar to today */
Lab.lesson({
  id: 'IN-C01',
  requires: [{ src: 'sims/krypto3d.js', module: true }],
  sim: () => Sims.krypto3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'scheibe', fall: 'h', k: 3, reset: true, locked: ['k'] },
      text: {
        de: 'Der römische Feldherr **Caesar** schrieb geheime Briefe so: Er ersetzte jeden Buchstaben durch den, der drei Plätze weiter im Alphabet steht. Aus A wurde D, aus HALLO wurde KDOOR.\n\nDie Scheibe nimmt dir die Arbeit ab. Außen steht der Klartext, innen der Geheimtext. Wie weit man dreht, ist der **Schlüssel**.',
        zh: '罗马统帅**恺撒**这样写密信：把每个字母换成字母表里后面第三个。A 变成 D，HALLO 变成 KDOOR。\n\n这个圆盘替你完成工作。外圈是明文，内圈是密文。转动的格数就是**密钥**。',
        en: 'The Roman general **Caesar** wrote secret letters like this: he replaced every letter by the one three places further on in the alphabet. A became D, and the German greeting HALLO became KDOOR.\n\nThe disc does the work for you. Outside is the plain text, inside the secret text. How far you turn it is the **key**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'scheibe', fall: 'g', k: 0, reset: true },
      text: {
        de: 'Du hast eine geheime Nachricht abgefangen: **QBWPALY**. Der Schlüssel ist unbekannt. Finde das Wort: Es ist der Name eines **Planeten**.',
        zh: '你截获了一条密文：**QBWPALY**，密钥未知。找出这个词：它是一颗**行星**的（德语、英语）名字。',
        en: 'You have intercepted a secret message: **QBWPALY**. The key is unknown. Find the word: it is the name of a **planet**.'
      },
      goal: s => s.seen.includes('g:7'),
      done: {
        de: 'JUPITER, Schlüssel 7. Du hast einfach alle Schlüssel ausprobiert. Es gibt nur 25 davon, das dauert eine Minute. Ein Computer braucht weniger als eine Millionstelsekunde.',
        zh: 'JUPITER（木星），密钥是 7。你只是把所有密钥都试了一遍。总共才 25 个，一分钟就够了。计算机连百万分之一秒都用不了。',
        en: 'JUPITER, key 7. You simply tried all the keys. There are only 25 of them, which takes a minute. A computer needs less than a millionth of a second.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'haeufig', v: 0, hide: true, locked: ['v'] },
      text: {
        de: 'Bei einem langen Geheimtext geht es noch schneller, ganz ohne Probieren. Im Diagramm siehst du, wie oft jeder Buchstabe vorkommt. Der häufigste Buchstabe im deutschen Text ist **E**. Im Geheimtext (rot) ist es **P**. Welcher Schlüssel wurde benutzt?',
        zh: '如果密文很长，不用试也能更快破解。图中显示每个字母出现的频率。德语文本里最常见的字母是 **E**，密文（红色）里是 **P**。用的是哪个密钥？',
        en: 'With a long secret text it goes even faster, without any trying. The diagram shows how often each letter occurs. The most common letter in a German text is **E**. In the secret text (red) it is **P**. Which key was used?'
      },
      options: [{ de: '11', zh: '11', en: '11' }, { de: '5', zh: '5', en: '5' }, { de: '16', zh: '16', en: '16' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'haeufig', v: 0, reset: true },
      text: { de: 'Verschiebe die roten Säulen, bis beide **Muster** zusammenpassen.', zh: '移动红色柱子，直到两组**图形**吻合。', en: 'Shift the red columns until both **patterns** match.' },
      goal: s => s.seen.includes('f:11'),
      done: {
        de: 'Von E bis P sind es 11 Schritte. Das Verstecken der Buchstaben genügt also nicht: Das **Muster** der Sprache bleibt sichtbar. Diesen Trick beschrieb der Gelehrte al-Kindi in Bagdad schon vor über 1100 Jahren.',
        zh: '从 E 到 P 是 11 步。可见把字母藏起来还不够：语言的**规律**仍然看得见。巴格达学者肯迪在 1100 多年前就描述了这个办法。',
        en: 'From E to P it is 11 steps. So hiding the letters is not enough: the **pattern** of the language stays visible. The scholar al-Kindi in Baghdad described this trick more than 1100 years ago.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'farben', stufe: 3, hide: true, locked: ['stufe'] },
      text: {
        de: 'Neues Problem: Anna und Ben kennen sich nicht und brauchen einen **gemeinsamen** Schlüssel. Aber die Spionin sieht alles, was sie schicken.\n\nAnna mischt öffentliches Gelb mit ihrem geheimen Rot, Ben mit seinem geheimen Blau. Sie tauschen die Mischungen. Dann gibt jeder noch **einmal seine eigene** Geheimfarbe dazu. Was kommt heraus?',
        zh: '新问题：安娜和本互不相识，却需要一个**共同的**密钥。可是间谍能看到他们寄出的一切。\n\n安娜把公开的黄色与自己秘密的红色混合，本则与自己秘密的蓝色混合。他们交换混合色，然后各自再加入**自己的**秘密颜色。结果怎样？',
        en: 'A new problem: Anna and Ben do not know each other and need a **shared** key. But the spy sees everything they send.\n\nAnna mixes public yellow with her secret red, Ben with his secret blue. They swap the mixtures. Then each adds **their own** secret colour once more. What is the result?'
      },
      options: [
        { de: 'Beide haben verschiedene Farben.', zh: '两人得到不同的颜色。', en: 'Both have different colours.' },
        { de: 'Anna, Ben und die Spionin haben die gleiche Farbe.', zh: '安娜、本和间谍得到同样的颜色。', en: 'Anna, Ben and the spy have the same colour.' },
        { de: 'Anna und Ben haben die gleiche Farbe, die Spionin nicht.', zh: '安娜和本得到同样的颜色，间谍没有。', en: 'Anna and Ben have the same colour, the spy does not.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'farben', stufe: 0, reset: true },
      text: { de: 'Geh alle **fünf Schritte** durch.', zh: '走完全部**五个步骤**。', en: 'Go through all **five steps**.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('m:' + i)),
      done: {
        de: 'Beide haben Gelb + Rot + Blau. Die Spionin kann nur mischen, was sie gesehen hat, und dann ist zu viel Gelb darin. Entmischen kann sie nicht: Mischen ist leicht, Trennen fast unmöglich. So eine **Einbahnstraße** gibt es auch mit Zahlen. Darauf beruht das Internet.',
        zh: '两人得到的都是黄 + 红 + 蓝。间谍只能把看到的颜色混在一起，里面的黄色就太多了。她无法把颜色分开：混合容易，分离几乎不可能。数字中也有这样的**单行道**，互联网就建立在它上面。',
        en: 'Both have yellow + red + blue. The spy can only mix what she has seen, and then there is too much yellow in it. She cannot unmix: mixing is easy, separating almost impossible. Such a **one-way street** also exists with numbers. The internet is based on it.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'farben', stufe: 4, locked: ['stufe'] },
      text: {
        de: 'Genau das macht dein Browser, wenn vor einer Adresse **https** steht. In Sekundenbruchteilen vereinbart er mit der Webseite einen geheimen Schlüssel, obwohl jeder zuhören könnte. Danach verschlüsselt er alles mit einem Verfahren, das so viele Schlüssel hat, dass alle Computer der Welt Milliarden Jahre zum Durchprobieren bräuchten.\n\nDie größte Schwachstelle bist dann meistens du: ein zu kurzes Passwort oder ein Klick auf eine gefälschte Seite.',
        zh: '当网址前有 **https** 时，你的浏览器做的正是这件事。在不到一秒的时间里，它和网站商定一个秘密密钥，尽管人人都可能在偷听。之后它加密一切所用的方法，密钥多到全世界的计算机要试几十亿年才能试完。\n\n这时最大的弱点往往是你自己：太短的密码，或者点进了假网站。',
        en: 'This is exactly what your browser does when an address begins with **https**. In a fraction of a second it agrees on a secret key with the website, although anyone could be listening. Then it encrypts everything with a method that has so many keys that all the computers in the world would need billions of years to try them.\n\nThe greatest weakness is then usually you: a password that is too short or a click on a fake page.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Mit dem Schlüssel 2 wird aus Z der Buchstabe …', zh: '用密钥 2，Z 变成哪个字母？', en: 'With the key 2, Z becomes the letter …' },
          options: [{ de: 'X', zh: 'X', en: 'X' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'Man kann Z nicht verschlüsseln.', zh: 'Z 无法加密。', en: 'Z cannot be encrypted.' }],
          answer: 1,
          explain: { de: 'Nach Z geht es wieder bei A los: Z, A, B.', zh: 'Z 之后又从 A 开始：Z、A、B。', en: 'After Z it starts again at A: Z, A, B.' }
        },
        {
          q: { de: 'Warum ist die Caesar-Verschlüsselung heute unsicher?', zh: '恺撒加密在今天为什么不安全？', en: 'Why is the Caesar cipher not secure today?' },
          options: [
            { de: 'Es gibt nur 25 Schlüssel, die sind schnell durchprobiert.', zh: '只有 25 个密钥，很快就能试完。', en: 'There are only 25 keys, which are quickly tried out.' },
            { de: 'Weil Caesar tot ist.', zh: '因为恺撒死了。', en: 'Because Caesar is dead.' },
            { de: 'Die Buchstaben werden unleserlich.', zh: '字母会变得看不清。', en: 'The letters become illegible.' }
          ],
          answer: 0,
          explain: { de: 'Außerdem verraten die Häufigkeiten den Schlüssel.', zh: '另外，字母频率也会泄露密钥。', en: 'Besides, the frequencies give the key away.' }
        },
        {
          q: { de: 'Was muss beim Farbentausch unbedingt geheim bleiben?', zh: '在交换颜色时，什么必须保密？', en: 'What must absolutely stay secret when swapping colours?' },
          options: [
            { de: 'das Gelb', zh: '黄色', en: 'the yellow' },
            { de: 'die beiden Mischungen Orange und Grün', zh: '橙色和绿色两种混合色', en: 'the two mixtures orange and green' },
            { de: 'Annas Rot und Bens Blau', zh: '安娜的红色和本的蓝色', en: 'Anna’s red and Ben’s blue' }
          ],
          answer: 2,
          explain: {
            de: 'Mit nur einer der beiden Farben könnte die Spionin das Braun nachmischen.',
            zh: '间谍只要得到其中一种，就能配出那个棕色。',
            en: 'With just one of the two colours the spy could mix the brown herself.'
          }
        }
      ]
    }
  ]
});
