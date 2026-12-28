/* IN-C07 · Digitale Fingerabdrücke und Blockketten / 数字指纹与区块链 / Digital fingerprints and block chains */
Lab.lesson({
  id: 'IN-C07',
  requires: [{ src: 'sims/hash3d.js', module: true }],
  sim: () => Sims.hash3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'abdruck', wort: 'HAUS', reset: true, locked: ['wort'] },
      text: {
        de: 'Hat jemand an einer Datei heimlich etwas geändert? Man könnte jeden Buchstaben vergleichen. Schneller geht es mit einem **digitalen Fingerabdruck**.\n\nEine feste Rechnung verrührt den ganzen Text zu einer kurzen Zahl, hier mit 16 Bits. Gleicher Text ergibt immer denselben Abdruck. In der Informatik heißt das **Hashwert**.',
        zh: '有没有人偷偷改过文件？可以逐个字母比较，但用**数字指纹**更快。\n\n一种固定的计算把整段文字搅成一个很短的数，这里是 16 个比特。相同的文字总是得到相同的指纹。信息学里叫做**哈希值**。',
        en: 'Has someone secretly changed something in a file? You could compare every letter. A **digital fingerprint** is quicker.\n\nA fixed calculation stirs the whole text into one short number, here with 16 bits. The same text always gives the same fingerprint. In computing this is called a **hash value**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'abdruck', wort: 'HAUS', reset: true },
      text: {
        de: 'Ändere nur ganz wenig: Probiere **MAUS**, **HAUS!** und **HAUSBOOTE**.',
        zh: '只改一点点：试试 **MAUS**、**HAUS!** 和 **HAUSBOOTE**。',
        en: 'Change only very little: try **MAUS**, **HAUS!** and **HAUSBOOTE**.'
      },
      goal: s => ['MAUS', 'HAUS!', 'HAUSBOOTE'].every(x => s.seen.includes('a:' + x)),
      done: {
        de: 'Aus HAUS wird MAUS, nur ein Buchstabe, und schon sind 9 von 16 Bits anders. Ob vier oder neun Buchstaben, der Abdruck ist immer gleich lang. Aus dem Abdruck kann man den Text nicht zurückrechnen.',
        zh: 'HAUS 变成 MAUS，只差一个字母，16 个比特里就有 9 个不同。不管四个还是九个字母，指纹总是一样长。从指纹倒推不出原文。',
        en: 'HAUS turns into MAUS, only one letter, and already 9 of 16 bits are different. Whether four or nine letters, the fingerprint always has the same length. You cannot work back from the fingerprint to the text.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kette', hide: true, reset: true, locked: ['faelschen', 'neu'] },
      text: {
        de: 'Nun eine Kette: Jeder Block enthält eine Zahlung **und den Fingerabdruck des vorigen Blocks**. Jemand macht in Block 2 aus einer 3 heimlich eine 300 und ändert sonst nichts. Wo fällt das auf?',
        zh: '现在是一条链：每个区块里有一笔付款，**还有前一块的指纹**。有人偷偷把第 2 块里的 3 改成 300，别的都不动。哪里会露馅？',
        en: 'Now a chain: every block contains a payment **and the fingerprint of the block before**. Someone secretly turns a 3 into a 300 in block 2 and changes nothing else. Where does it show?'
      },
      options: [
        { de: 'nirgends', zh: '哪里都看不出', en: 'nowhere' },
        {
          de: 'in Block 3: Dort steht noch der alte Fingerabdruck von Block 2',
          zh: '第 3 块：那里还记着第 2 块原来的指纹',
          en: 'in block 3: it still holds the old fingerprint of block 2'
        },
        { de: 'in Block 1', zh: '第 1 块', en: 'in block 1' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kette', reset: true, locked: ['neu'] },
      text: {
        de: '**Fälsche Block 2** und such die Stelle, an der die Kette bricht.',
        zh: '**篡改第 2 块**，找出链条断开的地方。',
        en: '**Forge block 2** and look for the place where the chain breaks.'
      },
      goal: s => s.seen.includes('bruch:3'),
      done: {
        de: 'Block 2 hat jetzt einen neuen Abdruck, aber in Block 3 steht der alte. Die Verbindung zwischen 2 und 3 ist gebrochen. Jeder, der nachrechnet, bemerkt es sofort.',
        zh: '第 2 块有了新指纹，但第 3 块里记的是旧的。2 和 3 之间断开了。任何人验算一下就会马上发现。',
        en: 'Block 2 now has a new fingerprint, but block 3 holds the old one. The link between 2 and 3 is broken. Anyone who checks the calculation notices at once.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kette', falsch: true, alt: [0, 55447, 31964, 19523], hide: true, locked: ['faelschen', 'neu'] },
      text: {
        de: 'Der Fälscher ist schlau: Er schreibt den neuen Abdruck von Block 2 in **Block 3** hinein. Ist die Kette damit wieder heil?',
        zh: '造假者很聪明：他把第 2 块的新指纹写进了**第 3 块**。链条这样就完好了吗？',
        en: 'The forger is clever: they write the new fingerprint of block 2 into **block 3**. Is the chain whole again now?'
      },
      options: [
        { de: 'Ja, jetzt passt alles.', zh: '是的，现在全对上了。', en: 'Yes, everything fits now.' },
        { de: 'Nein, sie bricht wieder zwischen 1 und 2.', zh: '不，又在 1 和 2 之间断开。', en: 'No, it breaks again between 1 and 2.' },
        { de: 'Nein, jetzt bricht sie zwischen 3 und 4.', zh: '不，现在在 3 和 4 之间断开。', en: 'No, now it breaks between 3 and 4.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kette', reset: true },
      text: {
        de: 'Fälsche Block 2 und berechne dann Block für Block neu, bis die Kette heil ist. Vergleiche ihr Ende mit Bens Kopie.',
        zh: '篡改第 2 块，然后一块一块重新计算，直到链条完好。把末端和本手里的副本比较一下。',
        en: 'Forge block 2 and then recalculate block by block until the chain is whole. Compare its end with Ben’s copy.'
      },
      goal: s => s.seen.includes('heil'),
      done: {
        de: 'Auch Block 3 hat sich ja geändert, also bekommt auch er einen neuen Abdruck. Der Fälscher muss **alle** folgenden Blöcke neu berechnen. Und dann sieht das Ende anders aus als in allen Kopien, die andere besitzen.',
        zh: '第 3 块也被改动了，所以它的指纹也变了。造假者必须把后面**所有**区块都重算一遍。而且这样一来，末端和别人手里的副本都不一样。',
        en: 'Block 3 has changed too, after all, so it also gets a new fingerprint. The forger has to recalculate **all** the following blocks. And then the end looks different from all the copies that others have.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kette', reset: true },
      text: {
        de: 'Das ist eine **Blockchain**. Bitcoin benutzt sie seit 2009: Tausende Computer haben dieselbe Kette, und das Rechnen eines Blocks wird absichtlich schwer gemacht.\n\nUnser Abdruck mit 16 Bits ist nur ein Spielzeug. Es gibt ja nur 65 536 verschiedene, zwei Texte mit demselben findet man schnell. Echte haben 256 Bits. Auch dein Passwort speichert eine gute Webseite nur als Abdruck.',
        zh: '这就是**区块链**。比特币从 2009 年起使用它：几千台计算机都存着同一条链，而且计算一个区块被故意弄得很难。\n\n我们 16 比特的指纹只是玩具，总共只有 65 536 种，很快就能找到指纹相同的两段文字。真正的有 256 比特。好的网站也只保存你密码的指纹。',
        en: 'This is a **block chain**. Bitcoin has used one since 2009: thousands of computers have the same chain, and calculating a block is made hard on purpose.\n\nOur fingerprint with 16 bits is only a toy. After all, there are only 65,536 different ones, and two texts with the same one are quickly found. Real ones have 256 bits. A good website also stores your password only as a fingerprint.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Dateien haben **verschiedene** Fingerabdrücke. Was folgt daraus?',
            zh: '两个文件的指纹**不同**。由此可知什么？',
            en: 'Two files have **different** fingerprints. What follows from this?'
          },
          options: [
            { de: 'Die Dateien sind verschieden.', zh: '两个文件不同。', en: 'The files are different.' },
            { de: 'Die Dateien sind verschieden groß.', zh: '两个文件大小不同。', en: 'The files have different sizes.' },
            { de: 'Eine davon enthält ein Virus.', zh: '其中一个有病毒。', en: 'One of them contains a virus.' }
          ],
          answer: 0,
          explain: { de: 'Gleiche Dateien hätten immer denselben Abdruck.', zh: '相同的文件指纹一定相同。', en: 'Identical files would always have the same fingerprint.' }
        },
        {
          q: {
            de: 'Was steht in jedem Block einer Blockchain neben den Daten?',
            zh: '区块链的每个区块里，除了数据还有什么？',
            en: 'What does every block of a block chain contain besides the data?'
          },
          options: [
            { de: 'das Passwort des Besitzers', zh: '主人的密码', en: 'the owner’s password' },
            { de: 'eine Kopie aller Blöcke', zh: '所有区块的副本', en: 'a copy of all the blocks' },
            { de: 'der Fingerabdruck des vorigen Blocks', zh: '前一块的指纹', en: 'the fingerprint of the previous block' }
          ],
          answer: 2,
          explain: { de: 'Daran hängt die ganze Kette.', zh: '整条链就靠它连接。', en: 'The whole chain hangs on it.' }
        },
        {
          q: {
            de: 'Warum speichert eine Webseite nur den Fingerabdruck deines Passworts?',
            zh: '网站为什么只保存密码的指纹？',
            en: 'Why does a website store only the fingerprint of your password?'
          },
          options: [
            { de: 'weil er kürzer aussieht', zh: '因为看起来更短', en: 'because it looks shorter' },
            {
              de: 'damit ein Dieb der Liste die Passwörter nicht direkt lesen kann',
              zh: '这样名单被偷走，小偷也不能直接读出密码',
              en: 'so that a thief of the list cannot read the passwords directly'
            },
            { de: 'damit du es nicht vergisst', zh: '免得你忘记', en: 'so that you do not forget it' }
          ],
          answer: 1,
          explain: { de: 'Beim Anmelden wird nur der Abdruck verglichen.', zh: '登录时只比较指纹。', en: 'When you log in only the fingerprint is compared.' }
        }
      ]
    }
  ]
});
