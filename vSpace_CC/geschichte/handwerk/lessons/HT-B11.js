/* HT-B11 · Das Langschiff: gespaltenes Holz, zwei Antriebe / 维京长船：劈出来的木板，两种动力 / The longship: split wood, two drives */
Lab.lesson({
  id: 'HT-B11',
  requires: [{ src: 'sims/langschiff3d.js', module: true }],
  sim: () => Sims.langschiff3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fahrt', art: 'segel', b: 135, locked: ['art', 'b'] },
      text: {
        de: 'Um **1042** wird bei **Dublin** ein Kriegsschiff gebaut: fast 30 m lang, aber nur 3,8 m breit, mit Platz für 60 Ruderer. Jahrzehnte später liegt es versenkt in einem Fjord in Dänemark, als Sperre gegen Feinde.\n\nForscher fanden rund ein Viertel des Holzes wieder. Danach bauten sie das Schiff noch einmal, mit nachgebauten alten Werkzeugen. Was sie dabei lernten, probierst du jetzt aus.',
        zh: '大约 **1042 年**，**都柏林**附近造了一艘战船：长近 30 m，宽却只有 3.8 m，能坐 60 名桨手。几十年后，它被沉在丹麦的一个峡湾里，用来阻挡敌人。\n\n研究人员找回了大约四分之一的木料，然后用仿制的古代工具，把这艘船重新造了一遍。他们学到了什么，现在你来试试。',
        en: 'Around **1042** a warship is built near **Dublin**: almost 30 m long but only 3.8 m wide, with room for 60 rowers. Decades later it lies sunk in a fjord in Denmark, as a barrier against enemies.\n\nResearchers found about a quarter of the wood again. Then they built the ship once more, with copies of old tools. You will now try out what they learned.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spalten', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Die Planken wurden nicht gesägt, sondern mit Keilen **gespalten**. Man halbiert den Eichenstamm, dann jede Hälfte, dann jedes Viertel und immer so weiter. Wie viele Teile hat man, wenn man **viermal** hintereinander alles halbiert?',
        zh: '船板不是锯的，而是用楔子**劈**开的。把橡树干劈成两半，每半再劈两半，每块再劈，一直这样下去。连续**四轮**全部对半劈开后，有多少块？',
        en: 'The planks were not sawn but **split** with wedges. The oak trunk is halved, then each half, then each quarter and so on. How many pieces are there after halving everything **four times** in a row?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '16', zh: '16', en: '16' }, { de: '32', zh: '32', en: '32' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'spalten', n: 0, reset: true },
      text: { de: 'Spalte den Stamm in **16** Teile.', zh: '把树干劈成 **16** 块。', en: 'Split the trunk into **16** pieces.' },
      goal: s => s.seen.includes('n:4'),
      done: {
        de: 'Jeder Keil wird zu einer Planke behauen. 16 waren üblich, nur bei sehr dicken Eichen gelangen 32. Der Riss folgt den **Fasern** von selbst. Beim Sägen würden viele Fasern durchgeschnitten. Gespaltene Planken sind deshalb bei gleicher Dicke zäher, man kann sie dünner machen, und das Schiff wird leicht und biegsam.',
        zh: '每块楔形木料再砍削成一块船板。一般劈成 16 块，只有特别粗的橡树才能劈成 32 块。裂缝会自己沿着**木纤维**走，而锯子会切断许多纤维。所以同样厚度下，劈出的板更坚韧，可以做得更薄，船也就又轻又有弹性。',
        en: 'Each wedge is hewn into a plank. 16 was usual, only with very thick oaks did 32 succeed. The split follows the **fibres** by itself. A saw would cut through many fibres. So split planks are tougher at the same thickness, they can be made thinner, and the ship becomes light and flexible.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'gang', d: 60, reset: true },
      text: {
        de: 'Eine Bordwand soll aus höchstens **16** Reihen Planken bestehen, wie beim Gokstad-Schiff. Finde einen Stamm, der dick genug ist.',
        zh: '一侧船壁最多用 **16** 行船板，和戈克斯塔德船一样。找一根足够粗的树干。',
        en: 'One side is to consist of at most **16** rows of planks, as in the Gokstad ship. Find a trunk that is thick enough.'
      },
      goal: s => ['d:70', 'd:80', 'd:90', 'd:100', 'd:110', 'd:120'].some(x => s.seen.includes(x)),
      done: {
        de: 'Eine Planke kann höchstens so breit werden wie der **halbe** Stamm, denn der Keil reicht nur von der Mitte bis zur Rinde. Der Kern und das weiche Splintholz außen fallen auch noch weg. Darum brauchte man dicke, gerade Eichen ohne Äste. Jede Reihe überlappt die untere und wird mit Eisennieten verbunden: Das nennt man **Klinkerbau**.',
        zh: '船板最宽也只有树干直径的**一半**，因为楔形木料只从中心到树皮。树心和外层松软的边材还要去掉。所以需要又粗又直、没有枝杈的橡树。每一行压住下面一行的边缘，用铁铆钉连接，这叫**搭接式造船法**。',
        en: 'A plank can be at most as wide as **half** the trunk, because the wedge reaches only from the middle to the bark. The heart and the soft sapwood outside are cut away too. So thick, straight oaks without branches were needed. Each row overlaps the one below and is joined with iron rivets: this is called **clinker building**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fahrt', art: 'segel', b: 0, hide: true, locked: ['art', 'b'] },
      text: {
        de: 'Das Ziel liegt genau dort, **woher der Wind kommt**. Wie kommt das Schiff mit seinem Rahsegel dorthin?',
        zh: '目的地正好在**风吹来的方向**。船上挂的是横帆，怎样才能到那里？',
        en: 'The destination lies exactly **where the wind comes from**. How does the ship with its square sail get there?'
      },
      options: [
        { de: 'Segel setzen und geradeaus fahren', zh: '张满帆，直着开过去', en: 'set the sail and go straight ahead' },
        { de: 'Es ist unmöglich, dorthin zu kommen.', zh: '根本到不了。', en: 'It is impossible to get there.' },
        { de: 'geradeaus rudern oder im Zickzack segeln', zh: '直着划过去，或者走之字形航行', en: 'row straight ahead or sail in a zigzag' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fahrt', art: 'segel', b: 60, reset: true },
      text: {
        de: 'Finde einen Wind, bei dem **Rudern** schneller ist, und einen, bei dem **Segeln** schneller ist. Stelle jedes Mal den besseren Antrieb ein.',
        zh: '找出一种**划桨**更快的风向，再找一种**用帆**更快的风向。每次都换上更好的动力。',
        en: 'Find a wind in which **rowing** is faster and one in which **sailing** is faster. Set the better drive each time.'
      },
      goal: s => ['k:riemen:0', 'k:riemen:15', 'k:riemen:30', 'k:riemen:45', 'k:riemen:60'].some(x => s.seen.includes(x)) && ['k:segel:75', 'k:segel:90', 'k:segel:105', 'k:segel:120', 'k:segel:135', 'k:segel:150', 'k:segel:165', 'k:segel:180'].some(x => s.seen.includes(x)),
      done: {
        de: 'Mit dem Wind von der Seite oder von hinten ist das Segel unschlagbar, und die Mannschaft kann sich ausruhen. Gegen den Wind helfen nur Muskeln oder Kreuzen im Zickzack. Bei Versuchen mit einem anderen Nachbau kam man bis auf etwa **65°** an den Wind heran, 60° hält das Museum in Roskilde für möglich. Zwei Antriebe machten das Schiff unabhängig.',
        zh: '风从侧面或后面来时，帆无可匹敌，船员还能休息。逆风时只能靠力气，或者走之字形。用另一艘复原船做试验，船头与风向最小夹到约 **65°**，罗斯基勒的博物馆认为 60° 也有可能。两种动力让船不受风向摆布。',
        en: 'With the wind from the side or from behind the sail is unbeatable, and the crew can rest. Against the wind only muscles or zigzagging help. In trials with another replica people got to about **65°** to the wind, the museum in Roskilde thinks 60° possible. Two drives made the ship independent.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fahrt', art: 'riemen', b: 30 },
      text: {
        de: 'Ein Langschiff lag nur etwa **1 m** tief im Wasser. Es konnte Flüsse hinauffahren und am flachen Strand landen, ohne Hafen. Das machte Überfälle so überraschend.\n\nDoch die meisten Menschen in Skandinavien waren Bauern, Handwerker und Händler. Für Waren baute man breitere Schiffe mit kleiner Mannschaft. „Wikinger“ hießen eher die, die auf solche Fahrten gingen, nicht das ganze Volk.\n\n**2007** segelte der Nachbau, die „Havhingsten“, von Roskilde nach Dublin, dorthin, wo das Original herkam. Woher weiß man das so genau? Die **Jahresringe** im Holz passen zu Eichen aus der Gegend von Dublin.',
        zh: '长船吃水只有约 **1 m**，能沿河上溯，不用港口，直接停在浅滩上。所以袭击总让人措手不及。\n\n不过，斯堪的纳维亚的大多数人是农民、工匠和商人。运货用的是更宽、船员更少的船。“维京人”更多是指出海远征的人，而不是整个民族。\n\n**2007 年**，复原船“海上骏马号”从罗斯基勒驶往都柏林，回到原船的诞生地。怎么知道得这么清楚？木头里的**年轮**与都柏林一带的橡树相符。',
        en: 'A longship lay only about **1 m** deep in the water. It could go up rivers and land on a flat beach, without a harbour. That made raids so surprising.\n\nBut most people in Scandinavia were farmers, craftspeople and traders. For goods wider ships with a small crew were built. “Vikings” were rather those who went on such voyages, not the whole people.\n\nIn **2007** the replica, the “Sea Stallion”, sailed from Roskilde to Dublin, to where the original came from. How do we know so exactly? The **tree rings** in the wood match oaks from the area of Dublin.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum spaltete man die Stämme, statt sie zu sägen?', zh: '为什么把树干劈开，而不是锯开？', en: 'Why were the trunks split instead of sawn?' },
          options: [
            { de: 'Gespaltenes Holz schwimmt, gesägtes nicht.', zh: '劈开的木头会浮，锯开的不会。', en: 'Split wood floats, sawn wood does not.' },
            { de: 'Die Fasern bleiben ganz, und die Planke ist zäher.', zh: '木纤维保持完整，船板更坚韧。', en: 'The fibres stay whole, and the plank is tougher.' },
            { de: 'Gespaltene Planken sind breiter als der Stamm.', zh: '劈出的板比树干还宽。', en: 'Split planks are wider than the trunk.' }
          ],
          answer: 1,
          explain: { de: 'Der Riss läuft an den Fasern entlang.', zh: '裂缝顺着纤维走。', en: 'The split runs along the fibres.' }
        },
        {
          q: {
            de: 'Ein Stamm ist 80 cm dick und wird vom Kern aus in Keile gespalten. Wie breit kann eine Planke höchstens werden, noch ohne Abfall?',
            zh: '一根直径 80 cm 的树干，从中心向外劈成楔形。不计损耗，船板最宽是多少？',
            en: 'A trunk is 80 cm thick and is split into wedges from the centre. How wide can a plank be at most, not counting waste?'
          },
          options: [{ de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '80 cm', zh: '80 cm', en: '80 cm' }, { de: '160 cm', zh: '160 cm', en: '160 cm' }],
          answer: 0,
          explain: { de: 'Vom Kern bis zur Rinde ist es der halbe Durchmesser.', zh: '从中心到树皮正好是半个直径。', en: 'From the heart to the bark is half the diameter.' }
        },
        {
          q: { de: 'Was heißt Klinkerbau?', zh: '“搭接式造船法”是什么意思？', en: 'What does clinker building mean?' },
          options: [
            { de: 'Die Planken liegen Kante an Kante.', zh: '船板边对边拼接。', en: 'The planks lie edge to edge.' },
            { de: 'Das Schiff ist aus gebrannten Ziegeln.', zh: '船是用烧制的砖造的。', en: 'The ship is made of fired bricks.' },
            { de: 'Jede Planke überlappt die nächste.', zh: '每块船板都搭在相邻的板上。', en: 'Each plank overlaps the next.' }
          ],
          answer: 2,
          explain: { de: 'In der Überlappung sitzen die Nieten.', zh: '铆钉就打在重叠处。', en: 'The rivets sit in the overlap.' }
        },
        {
          q: {
            de: 'Warum konnte ein Langschiff an vielen Orten auftauchen, die für tiefe Schiffe unerreichbar waren?',
            zh: '许多吃水深的船到不了的地方，长船为什么能去？',
            en: 'Why could a longship turn up in many places that deep ships could not reach?'
          },
          options: [
            { de: 'Es war aus Eisen.', zh: '它是铁做的。', en: 'It was made of iron.' },
            { de: 'Es fuhr immer schneller als der Wind.', zh: '它总比风还快。', en: 'It was always faster than the wind.' },
            { de: 'Es hatte wenig Tiefgang.', zh: '它吃水很浅。', en: 'It had a shallow draught.' }
          ],
          answer: 2,
          explain: { de: 'Etwa 1 m Wasser genügte.', zh: '约 1 m 深的水就够了。', en: 'About 1 m of water was enough.' }
        }
      ]
    }
  ]
});
