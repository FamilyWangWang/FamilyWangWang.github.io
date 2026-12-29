/* HT-C03 · Die Enigma: eine Maschine mit einer Schwäche / 恩尼格玛机：有一个弱点的密码机 / The Enigma: a machine with one weakness */
Lab.lesson({
  id: 'HT-C03',
  requires: [{ src: 'sims/enigma3d.js', module: true }],
  sim: () => Sims.enigma3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tippen', n: 0, hide: true, locked: ['n'] },
      text: {
        de: 'Im **Zweiten Weltkrieg** funkte das deutsche Militär seine Befehle. Mithören konnte jeder, verstehen sollte sie niemand. Dafür gab es die **Enigma**: Man drückt eine Taste, und eine Lampe zeigt den Geheimbuchstaben.\n\nInnen läuft der Strom durch drei **Walzen** mit kreuz und quer gelegten Drähten, dann durch eine **Umkehrwalze** und auf anderem Weg zurück.',
        zh: '**第二次世界大战**中，德军用无线电传送命令。谁都能收听，却不该有人听懂。为此他们使用**恩尼格玛机**：按下一个键，一盏灯就显示密文字母。\n\n机器里，电流穿过三个内部接线错综复杂的**转子**，再经过**反射器**，沿另一条路返回。',
        en: 'In the **Second World War** the German military sent its orders by radio. Anyone could listen, nobody was supposed to understand. For this there was the **Enigma**: you press a key, and a lamp shows the secret letter.\n\nInside, the current runs through three **rotors** with criss-crossed wires, then through a **reflector** and back by another path.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tippen', n: 0, hide: true, locked: ['n'] },
      text: {
        de: 'Vor jedem Buchstaben dreht sich die rechte Walze um einen Schritt weiter. Die Walzen stehen am Anfang auf **AAA**. Du drückst zweimal hintereinander **A**. Leuchtet zweimal dieselbe Lampe?',
        zh: '每按一个字母之前，右边的转子先转一格。起始位置是 **AAA**。你连按两次 **A**，两次亮的是同一盏灯吗？',
        en: 'Before every letter the right rotor turns on by one step. At the start the rotors stand at **AAA**. You press **A** twice in a row. Does the same lamp light up both times?'
      },
      options: [
        { de: 'Ja, A wird immer gleich ersetzt.', zh: '是，A 总是换成同一个字母。', en: 'Yes, A is always replaced in the same way.' },
        { de: 'Nein, der Strom nimmt jetzt einen anderen Weg.', zh: '不是，电流现在走了另一条路。', en: 'No, the current now takes another path.' },
        { de: 'Nein, die Lampe leuchtet rein zufällig.', zh: '不是，灯是随机亮的。', en: 'No, the lamp lights up purely at random.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tippen', n: 0, reset: true },
      text: { de: 'Drücke **fünfmal** die Taste A.', zh: '按 **5 次** A 键。', en: 'Press the key A **five times**.' },
      goal: s => s.seen.includes('t:5'),
      done: {
        de: 'AAAAA wird zu **BDZGO**. Häufige Buchstaben zu zählen hilft hier also nicht. Aber etwas fällt auf: Ein A kommt nie heraus. Die Umkehrwalze schickt den Strom immer auf einem **anderen** Weg zurück. Deshalb wird kein Buchstabe je zu sich selbst.',
        zh: 'AAAAA 变成 **BDZGO**，所以数字母频率在这里没有用。但有一点很显眼：A 从来不会出现。反射器总让电流从**另一条**路返回，所以任何字母都不会变成它自己。',
        en: 'AAAAA becomes **BDZGO**. So counting frequent letters does not help here. But something stands out: an A never comes out. The reflector always sends the current back by a **different** path. That is why no letter ever becomes itself.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zurueck', st: 'AAA', hide: true, locked: ['st'] },
      text: {
        de: 'Der Empfänger hat die gleiche Maschine und stellt sie ebenfalls auf **AAA**. Er tippt den Geheimtext **BDZGO**. Was zeigen die Lampen?',
        zh: '收信方有同样的机器，也调到 **AAA**，然后输入密文 **BDZGO**。灯会显示什么？',
        en: 'The receiver has the same machine and also sets it to **AAA**, then types the secret text **BDZGO**. What do the lamps show?'
      },
      options: [
        { de: 'wieder BDZGO', zh: '还是 BDZGO', en: 'BDZGO again' },
        { de: 'einen neuen Geheimtext', zh: '一段新的密文', en: 'a new secret text' },
        { de: 'AAAAA', zh: 'AAAAA', en: 'AAAAA' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zurueck', st: 'AAB', reset: true },
      text: {
        de: 'Entschlüssele mit einer **falschen** Stellung (BAA) und dann mit der **richtigen** (AAA).',
        zh: '先用**错误**的位置（BAA）解密，再用**正确**的（AAA）。',
        en: 'Decode with a **wrong** position (BAA) and then with the **right** one (AAA).'
      },
      goal: s => s.seen.includes('z:BAA') && s.seen.includes('z:AAA'),
      done: {
        de: 'Derselbe Stromweg gilt in beiden Richtungen: Wird A zu B, so wird in derselben Stellung auch B zu A. Das ist bequem. Mit der falschen Stellung kommt nur Unsinn heraus. Geheim bleiben muss also die **Einstellung**, nicht die Maschine.',
        zh: '同一条电路两个方向都通：A 变成 B，那么在同一位置，B 也会变成 A，非常方便。位置错了，就只得到一堆乱码。所以要保密的是**设置**，而不是机器本身。',
        en: 'The same path of the current holds in both directions: if A becomes B, then in the same position B becomes A. That is convenient. With the wrong position only nonsense comes out. So it is the **setting** that must stay secret, not the machine.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wort', v: 0, hide: true, locked: ['v'] },
      text: {
        de: 'Du vermutest im Geheimtext das Wort **WETTERBERICHT** und schiebst es unter den Text. An einer Stelle steht dabei ein **T unter einem T**. Was folgt daraus?',
        zh: '你猜密文里藏着 **WETTERBERICHT**（天气预报）这个词，把它放在密文下面移动。在某个位置，出现了 **T 正对着 T**。这说明什么？',
        en: 'You suspect the word **WETTERBERICHT** (weather report) in the secret text and slide it along below the text. At one place a **T stands below a T**. What follows?'
      },
      options: [
        { de: 'Hier steht das Wort sicher nicht.', zh: '这个词肯定不在这里。', en: 'The word is certainly not here.' },
        { de: 'Hier steht das Wort sicher.', zh: '这个词肯定在这里。', en: 'The word is certainly here.' },
        { de: 'Daraus folgt nichts.', zh: '什么都说明不了。', en: 'Nothing follows.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'wort', v: 0, reset: true },
      text: {
        de: 'Verschiebe das Wort. Finde die **einzige** Stelle ohne roten Buchstaben.',
        zh: '移动这个词，找到**唯一**没有红色字母的位置。',
        en: 'Slide the word. Find the **only** place without a red letter.'
      },
      goal: s => s.seen.includes('w:5'),
      done: {
        de: 'Nur wenn 5 Buchstaben davor stehen, passt es. Neun von zehn Stellen fallen weg, ohne dass man eine einzige Einstellung probiert. Zu dieser Stelle suchte dann eine Maschine, die **Bombe**, die Walzenstellungen ab.',
        zh: '只有前面有 5 个字母时才合适。一种设置都没试，十个位置就排除了九个。然后由一台叫“**炸弹机**”的机器，针对这个位置搜索转子的设置。',
        en: 'It fits only with 5 letters in front. Nine of ten places drop out without trying a single setting. For this place a machine, the **bombe**, then searched through the rotor positions.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tippen', n: 5 },
      text: {
        de: 'Mit Steckern am Gehäuse gab es rund **159 Trillionen** Einstellungen. Durchprobieren war unmöglich. Geknackt wurde die Enigma trotzdem.\n\nZuerst gelang es ab 1932 polnischen Mathematikern: **Marian Rejewski**, Jerzy Różycki und Henryk Zygalski. Sie gaben ihr Wissen 1939 weiter. In Bletchley Park in England bauten **Alan Turing** und Gordon Welchman darauf auf, zusammen mit Tausenden Mitarbeitenden, die meisten davon Frauen.\n\nGeholfen haben auch Fehler der Bediener: immer gleiche Grüße, Wetterberichte zur gleichen Zeit. Das Mitlesen half den Alliierten im Kampf gegen das nationalsozialistische Deutschland. Um wie viel es den Krieg verkürzte, ist unter Historikern umstritten.',
        zh: '加上机壳上的插线，设置大约有 **1.59 × 10²⁰** 种，逐一尝试根本不可能。可是恩尼格玛机还是被破解了。\n\n最先成功的是波兰数学家，从 1932 年起：**马里安·雷耶夫斯基**、耶日·鲁日茨基和亨里克·佐加尔斯基。1939 年，他们把成果交给了盟友。在英国的布莱切利园，**艾伦·图灵**和戈登·韦尔奇曼在此基础上继续工作，同事有几千人，其中大多数是女性。\n\n操作员的失误也帮了忙：总是同样的问候语，定时发送的天气预报。破译帮助盟军对抗纳粹德国。它究竟让战争缩短了多少，历史学家看法不一。',
        en: 'With plug cables on the case there were about **159 quintillion** settings. Trying them all was impossible. The Enigma was broken all the same.\n\nPolish mathematicians succeeded first, from 1932 on: **Marian Rejewski**, Jerzy Różycki and Henryk Zygalski. They passed on their knowledge in 1939. At Bletchley Park in England **Alan Turing** and Gordon Welchman built on it, together with thousands of co-workers, most of them women.\n\nMistakes by the operators helped too: always the same greetings, weather reports at the same time. Reading the messages helped the Allies in the fight against Nazi Germany. By how much it shortened the war is disputed among historians.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Aus welchem Klartext kann der Geheimtext **XKV** bei der Enigma **nicht** entstanden sein?',
            zh: '用恩尼格玛机，密文 **XKV** **不可能**来自哪个明文？',
            en: 'From which plain text can the secret text **XKV** **not** have come with the Enigma?'
          },
          options: [{ de: 'UND', zh: 'UND', en: 'UND' }, { de: 'AKT', zh: 'AKT', en: 'AKT' }, { de: 'TOR', zh: 'TOR', en: 'TOR' }],
          answer: 1,
          explain: { de: 'Das K stünde unter sich selbst.', zh: 'K 会正对着它自己。', en: 'The K would stand below itself.' }
        },
        {
          q: {
            de: 'In einer festen Walzenstellung wird R zu M. Was wird in derselben Stellung aus M?',
            zh: '转子在某个固定位置时，R 变成 M。同一位置，M 会变成什么？',
            en: 'In a fixed rotor position R becomes M. What does M become in the same position?'
          },
          options: [{ de: 'M', zh: 'M', en: 'M' }, { de: 'Das hängt vom Zufall ab.', zh: '看运气。', en: 'That depends on chance.' }, { de: 'R', zh: 'R', en: 'R' }],
          answer: 2,
          explain: { de: 'Der Stromweg gilt in beide Richtungen.', zh: '电路两个方向都通。', en: 'The path of the current holds both ways.' }
        },
        {
          q: {
            de: 'Der Gegner erbeutet eine Enigma, kennt aber die Tageseinstellung nicht. Kann er Funksprüche sofort lesen?',
            zh: '敌人缴获了一台恩尼格玛机，但不知道当天的设置。他们能马上读懂电文吗？',
            en: 'The enemy captures an Enigma but does not know the setting of the day. Can they read messages at once?'
          },
          options: [
            { de: 'Nein, ohne Einstellung entsteht nur Unsinn.', zh: '不能，没有设置就只得到乱码。', en: 'No, without the setting only nonsense comes out.' },
            { de: 'Ja, die Maschine genügt.', zh: '能，有机器就够了。', en: 'Yes, the machine is enough.' },
            { de: 'Ja, wenn der Spruch kurz ist.', zh: '电文短的话就能。', en: 'Yes, if the message is short.' }
          ],
          answer: 0,
          explain: { de: 'Das Geheimnis steckt im Schlüssel, nicht im Gerät.', zh: '秘密在于密钥，不在于机器。', en: 'The secret lies in the key, not in the device.' }
        }
      ]
    }
  ]
});
