/* HT-B02 · Die Triere: 170 Ruderer in drei Reihen / 三列桨战船：170 名桨手分三排 / The trireme: 170 rowers in three rows */
Lab.lesson({
  id: 'HT-B02',
  requires: [{ src: 'sims/triere3d.js', module: true }],
  sim: () => Sims.triere3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'reihen', k: '1', reset: true, locked: ['k'] },
      text: {
        de: 'Vor 2500 Jahren kämpften die Griechen mit der **Triere**. Dieses Schiff hatte vorn einen Rammsporn aus Bronze. Seine Waffe war das eigene Tempo.\n\nAngetrieben wurde es von **170 Ruderern**, 85 auf jeder Seite. Jeder braucht nach vorn und hinten 89 cm Platz.',
        zh: '2500 年前，希腊人用**三列桨战船**作战。船头装有青铜撞角，武器就是船自身的速度。\n\n推动它的是 **170 名桨手**，每侧 85 名。每人前后需要 89 cm 的空间。',
        en: '2500 years ago the Greeks fought with the **trireme**. This ship had a ram of bronze at the front. Its weapon was its own speed.\n\nIt was driven by **170 rowers**, 85 on each side. Each needs 89 cm of space from front to back.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reihen', k: '1', hide: true, locked: ['k'] },
      text: {
        de: 'Alle 85 Ruderer einer Seite sitzen in **einer** Reihe hintereinander. Wie lang wird allein der Ruderraum?',
        zh: '一侧的 85 名桨手前后排成**一**列。光是划桨区就有多长？',
        en: 'All 85 rowers of one side sit in **one** row behind each other. How long does the rowing space alone become?'
      },
      options: [{ de: 'etwa 25 m', zh: '约 25 m', en: 'about 25 m' }, { de: 'etwa 38 m', zh: '约 38 m', en: 'about 38 m' }, { de: 'etwa 76 m', zh: '约 76 m', en: 'about 76 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'reihen', k: '1', reset: true },
      text: { de: 'Setze die Ruderer in **drei** Reihen übereinander.', zh: '让桨手上下坐成**三**排。', en: 'Put the rowers in **three** rows above each other.' },
      goal: s => s.seen.includes('r:3'),
      done: {
        de: '25 statt 76 m. Ein kurzes Schiff ist leichter, biegt sich nicht durch und **dreht** schnell. Die drei Reihen sitzen etwas versetzt, damit sich die Ruder nicht in die Quere kommen. Echte Trieren waren mit Bug und Heck knapp 40 m lang.',
        zh: '25 m，而不是 76 m。船短就轻，不会弯，**转向**也快。三排座位稍稍错开，桨才不会互相打架。真正的战船连船头船尾在内将近 40 m 长。',
        en: '25 instead of 76 m. A short ship is lighter, does not sag and **turns** quickly. The three rows sit slightly offset so that the oars do not get in each other’s way. Real triremes were just under 40 m long with bow and stern.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tempo', ru: 170, hide: true, locked: ['ru'] },
      text: {
        de: 'Alle 170 rudern mit voller Kraft: 4,6 m/s. Nun rudert nur noch die **Hälfte**, jeder genauso stark. Das Schiff bleibt gleich schwer. Wie schnell ist es noch?',
        zh: '170 人全力划：4.6 m/s。现在只有**一半**的人划，每人用力不变，船的重量也不变。还有多快？',
        en: 'All 170 row with full strength: 4.6 m/s. Now only **half** of them row, each just as hard. The ship stays equally heavy. How fast is it still?'
      },
      options: [
        { de: 'halb so schnell', zh: '一半快', en: 'half as fast' },
        { de: 'etwa vier Fünftel so schnell', zh: '约五分之四快', en: 'about four fifths as fast' },
        { de: 'genauso schnell', zh: '一样快', en: 'just as fast' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tempo', ru: 90, reset: true },
      text: { de: 'Vergleiche **20** Ruderer mit **170**.', zh: '比较 **20** 名和 **170** 名桨手。', en: 'Compare **20** rowers with **170**.' },
      goal: s => s.seen.includes('t:20') && s.seen.includes('t:170'),
      done: {
        de: 'Mehr als achtmal so viele Menschen, aber nur doppelt so schnell! Das Wasser bremst immer stärker, je schneller man fährt. Doppeltes Tempo kostet **achtmal** so viel Leistung. Auf langen Fahrten ruderte deshalb oft nur ein Teil der Mannschaft, oder man segelte.',
        zh: '人数是八倍多，速度却只有两倍！船越快，水的阻力越大。速度加倍，功率要**八倍**。所以长途航行时常常只有一部分人划，或者升帆。',
        en: 'More than eight times as many people but only twice as fast! The water brakes more and more, the faster the ship goes. Twice the speed costs **eight times** the power. On long trips therefore often only part of the crew rowed, or they sailed.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ramm', v: 2, wi: 90, hide: true, locked: ['v', 'wi'] },
      text: {
        de: 'Das Schiff trifft senkrecht auf die Bordwand. Es fährt nun **4 m/s statt 2 m/s**. Wie viel Bewegungsenergie bringt es mit?',
        zh: '战船垂直撞上敌船侧面。现在速度是 **4 m/s 而不是 2 m/s**。它带来的动能是多少？',
        en: 'The ship hits the side at a right angle. It now travels at **4 m/s instead of 2 m/s**. How much kinetic energy does it bring?'
      },
      options: [
        { de: 'doppelt so viel', zh: '两倍', en: 'twice as much' },
        { de: 'viermal so viel', zh: '四倍', en: 'four times as much' },
        { de: 'achtmal so viel', zh: '八倍', en: 'eight times as much' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ramm', v: 4, wi: 60, reset: true },
      text: {
        de: 'Lass das Tempo bei **4 m/s**. Vergleiche einen Stoß unter **90°** mit einem unter **30°**.',
        zh: '速度保持 **4 m/s**。比较 **90°** 和 **30°** 的撞击。',
        en: 'Keep the speed at **4 m/s**. Compare an impact at **90°** with one at **30°**.'
      },
      goal: s => s.seen.includes('s:4:90') && s.seen.includes('s:4:30'),
      done: {
        de: '360 kJ gegen 90 kJ. Schräg gleitet der Sporn eher an der Wand entlang. Darum war das Wenden so wichtig: Wer schneller drehte, traf die Breitseite des Gegners. Gleich danach musste man **rückwärts** rudern, sonst hing man fest.',
        zh: '360 kJ 对 90 kJ。斜着撞，撞角容易顺着船舷滑过去。所以转向极其重要：谁转得快，谁就能撞上对方的侧面。撞完必须马上**倒划**，不然就卡住了。',
        en: '360 kJ against 90 kJ. At a slant the ram rather slides along the side. That is why turning was so important: whoever turned faster hit the broadside of the enemy. Straight afterwards the crew had to row **backwards**, otherwise they were stuck.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tempo', ru: 170 },
      text: {
        de: 'Kein einziges Wrack einer Triere ist erhalten. Woher weiß man dann so viel? Aus Bildern, aus Texten und aus den **Schiffshäusern** im Hafen von Athen, deren Maße man noch messen kann.\n\n1987 baute man die **Olympias** nach und ruderte sie mit Freiwilligen. Sie erreichte im Sprint etwa 9 Knoten, das sind gut 4,6 m/s. Die Ruderer in Athen waren übrigens meist freie Männer, die Lohn bekamen: Bürger, Zugezogene und Fremde.',
        zh: '没有一艘三列桨战船的残骸保存下来。那怎么知道这么多？靠图画、文字，还有雅典港口的**船坞**遗迹，它们的尺寸今天还能量。\n\n1987 年人们复原了一艘“**奥林匹亚斯号**”，由志愿者划桨。冲刺时达到约 9 节，即 4.6 m/s 多一点。顺便说，雅典的桨手大多是领工资的自由人：有公民，有外来居民，也有外乡人。',
        en: 'Not a single wreck of a trireme has survived. How then do people know so much? From pictures, from texts and from the **ship sheds** in the harbour of Athens, whose dimensions can still be measured.\n\nIn 1987 the **Olympias** was built as a replica and rowed by volunteers. In a sprint it reached about 9 knots, that is a good 4.6 m/s. By the way, the rowers in Athens were mostly free men who received wages: citizens, resident foreigners and strangers.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum saßen die Ruderer in drei Reihen übereinander?', zh: '桨手为什么上下坐三排？', en: 'Why did the rowers sit in three rows above each other?' },
          options: [
            { de: 'Damit das Schiff kurz und wendig bleibt.', zh: '为了让船短而灵活。', en: 'So that the ship stays short and agile.' },
            { de: 'Damit die oberen das Meer sehen.', zh: '为了让上排的人看见大海。', en: 'So that those at the top see the sea.' },
            { de: 'Damit das Schiff schwerer wird.', zh: '为了让船更重。', en: 'So that the ship becomes heavier.' }
          ],
          answer: 0,
          explain: { de: 'Viel Muskelkraft auf wenig Länge.', zh: '在很短的长度里集中很多力气。', en: 'Much muscle power on little length.' }
        },
        {
          q: {
            de: 'Ein Schiff soll doppelt so schnell fahren. Wie viel Leistung braucht es ungefähr?',
            zh: '船要快一倍，大约需要多大功率？',
            en: 'A ship is to go twice as fast. About how much power does it need?'
          },
          options: [
            { de: 'doppelt so viel', zh: '两倍', en: 'twice as much' },
            { de: 'viermal so viel', zh: '四倍', en: 'four times as much' },
            { de: 'achtmal so viel', zh: '八倍', en: 'eight times as much' }
          ],
          answer: 2,
          explain: { de: '2 · 2 · 2 = 8', zh: '2 × 2 × 2 = 8', en: '2 · 2 · 2 = 8' }
        },
        {
          q: { de: 'Wo trifft der Rammsporn am wirksamsten?', zh: '撞角撞在哪里最有效？', en: 'Where does the ram hit most effectively?' },
          options: [
            { de: 'senkrecht in die Seite des Gegners', zh: '垂直撞进敌船侧面', en: 'at a right angle into the enemy’s side' },
            { de: 'schräg an der Seite entlang', zh: '斜着擦过侧面', en: 'at a slant along the side' },
            { de: 'genau von vorn auf den Sporn des Gegners', zh: '正面撞上敌船的撞角', en: 'exactly from the front onto the enemy’s ram' }
          ],
          answer: 0,
          explain: { de: 'Dann wirkt die ganze Bewegung quer zur dünnen Wand.', zh: '这时全部运动都垂直作用在薄薄的船舷上。', en: 'Then the whole motion acts across the thin wall.' }
        }
      ]
    }
  ]
});
