/* M-C33 · Die undichte Flasche: Wie weit spritzt das Wasser? / 漏水的瓶子：水能喷多远？ / The leaking bottle: how far does the water squirt? */
Lab.lesson({
  id: 'M-C33',
  requires: [{ src: 'sims/ausfluss3d.js', module: true }],
  sim: () => Sims.ausfluss3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'druck', h: 10, locked: ['h'] },
      text: {
        de: 'Eine oben offene Flasche hat ein kleines Loch in der Seite. Das Wasser schießt waagerecht heraus und fällt in einem Bogen auf den Tisch. Wovon hängt ab, **wie schnell** es herauskommt und **wie weit** es spritzt?\n\nUnser Modell rechnet ohne Reibung, mit einem sehr kleinen Loch und mit 9,81 m/s² für den freien Fall. Gemessen wird die Wasserhöhe immer **ab dem Loch**.',
        zh: '一只瓶口敞开的瓶子，侧面有一个小孔。水沿水平方向喷出，划一道弧线落到桌上。水喷得**多快**、**多远**，取决于什么？\n\n我们的模型不计摩擦，小孔非常小，自由落体加速度取 9.81 m/s²。水深总是**从小孔处**量起。',
        en: 'A bottle that is open at the top has a small hole in its side. The water shoots out horizontally and falls in an arc onto the table. What determines **how fast** it comes out and **how far** it squirts?\n\nOur model calculates without friction, with a very small hole and with 9.81 m/s² for free fall. The water height is always measured **from the hole**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'druck', h: 40, hide: true, locked: ['h'] },
      text: {
        de: 'Das Wasser steht 40 cm über dem Loch. Dann sinkt es auf **10 cm**, also auf ein Viertel. Wie schnell ist der Strahl jetzt?',
        zh: '水面比小孔高 40 cm。后来降到 **10 cm**，也就是四分之一。现在水流的速度是多少？',
        en: 'The water stands 40 cm above the hole. Then it falls to **10 cm**, so to a quarter. How fast is the jet now?'
      },
      options: [
        { de: 'ein Viertel so schnell', zh: '四分之一', en: 'a quarter as fast' },
        { de: 'halb so schnell', zh: '一半', en: 'half as fast' },
        { de: 'genauso schnell', zh: '一样快', en: 'just as fast' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'druck', h: 40, reset: true },
      text: { de: 'Vergleiche die Tempos bei **40 cm** und **10 cm**.', zh: '比较 **40 cm** 和 **10 cm** 时的速度。', en: 'Compare the speeds at **40 cm** and **10 cm**.' },
      goal: s => s.seen.includes('h:40') && s.seen.includes('h:10'),
      done: {
        de: '2,8 m/s und 1,4 m/s, also die **Hälfte**. Das Wasser kommt genau so schnell heraus, als wäre es vom Wasserspiegel bis zum Loch **frei gefallen**. Die Lageenergie oben wird zur Bewegungsenergie im Strahl.\n\nWeil Bewegungsenergie mit dem Quadrat des Tempos wächst, braucht doppeltes Tempo die vierfache Höhe.',
        zh: '2.8 m/s 和 1.4 m/s，正好是**一半**。水喷出的速度，就像它从水面**自由下落**到小孔一样。上方的势能变成了水流的动能。\n\n动能与速度的平方成正比，所以速度加倍需要四倍的高度。',
        en: '2.8 m/s and 1.4 m/s, so **half**. The water comes out exactly as fast as if it had **fallen freely** from the water surface to the hole. The potential energy at the top becomes the kinetic energy of the jet.\n\nBecause kinetic energy grows with the square of the speed, twice the speed needs four times the height.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'loch', y: 5, hide: true, locked: ['y'] },
      text: {
        de: 'Die Flasche steht auf dem Tisch, das Wasser ist **40 cm** hoch. Du darfst ein Loch in 10 cm, 20 cm oder 30 cm Höhe bohren. Bei welchem trifft der Strahl am weitesten entfernt auf den Tisch?',
        zh: '瓶子立在桌上，水深 **40 cm**。你可以在 10 cm、20 cm 或 30 cm 高处钻一个孔。哪个孔喷出的水落到桌上最远？',
        en: 'The bottle stands on the table, the water is **40 cm** deep. You may drill a hole at a height of 10 cm, 20 cm or 30 cm. For which one does the jet hit the table farthest away?'
      },
      options: [
        { de: 'bei 10 cm, dort ist der Druck am größten', zh: '10 cm，那里压强最大', en: 'at 10 cm, where the pressure is greatest' },
        { de: 'bei 30 cm, dort fällt das Wasser am längsten', zh: '30 cm，水下落的时间最长', en: 'at 30 cm, where the water falls longest' },
        { de: 'bei 20 cm', zh: '20 cm', en: 'at 20 cm' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'loch', y: 5, reset: true },
      text: {
        de: 'Teste **10, 20 und 30 cm**. Vergleiche besonders 10 und 30.',
        zh: '试一试 **10、20 和 30 cm**，特别比较 10 和 30。',
        en: 'Test **10, 20 and 30 cm**. Compare 10 and 30 in particular.'
      },
      goal: s => ['y:10', 'y:20', 'y:30'].every(x => s.seen.includes(x)),
      done: {
        de: '20 cm gewinnt mit 40 cm Weite. Unten ist das Wasser schnell, hat aber kaum Zeit zu fallen. Oben hat es viel Zeit, ist aber langsam. In der **Mitte** passt beides am besten zusammen.\n\nUnd 10 cm und 30 cm spritzen **gleich weit**, je 34,6 cm: Tempo und Fallzeit haben nur die Rollen getauscht.',
        zh: '20 cm 的孔赢了，射程 40 cm。低处的水快，但几乎没有时间下落；高处时间多，但水慢。在**正中间**，两者配合得最好。\n\n而 10 cm 和 30 cm **一样远**，都是 34.6 cm：速度和下落时间只是互换了角色。',
        en: '20 cm wins with a range of 40 cm. At the bottom the water is fast but has hardly any time to fall. At the top it has plenty of time but is slow. In the **middle** the two fit together best.\n\nAnd 10 cm and 30 cm squirt **equally far**, 34.6 cm each: speed and falling time have merely swapped roles.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Am Anfang stehen 30 cm Wasser über dem Loch. Nach **80 s** läuft nichts mehr heraus. Die Flasche ist überall gleich weit. Wie viel steht nach der **halben** Zeit, also nach 40 s, noch über dem Loch?',
        zh: '开始时，小孔上方有 30 cm 水。**80 s** 后不再流出。瓶子上下一样粗。过了**一半**时间，也就是 40 s 时，孔上方还有多少水？',
        en: 'At the start there are 30 cm of water above the hole. After **80 s** nothing flows out any more. The bottle has the same width everywhere. How much is still above the hole after **half** the time, so after 40 s?'
      },
      options: [{ de: '7,5 cm', zh: '7.5 cm', en: '7.5 cm' }, { de: '15 cm', zh: '15 cm', en: '15 cm' }, { de: '22,5 cm', zh: '22.5 cm', en: '22.5 cm' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zeit', t: 0, reset: true },
      text: { de: 'Lies die Höhe bei **40 s** ab und dann bei **80 s**.', zh: '读出 **40 s** 时的水深，再看 **80 s**。', en: 'Read off the height at **40 s** and then at **80 s**.' },
      goal: s => s.seen.includes('t:40') && s.seen.includes('t:80'),
      done: {
        de: 'Nach 40 s sind nur noch 7,5 cm da, ein **Viertel**. In der ersten Hälfte der Zeit laufen drei Viertel heraus, in der zweiten nur noch eines.\n\nJe weniger Wasser über dem Loch steht, desto langsamer fließt es. Darum tröpfelt es am Ende so lange.',
        zh: '40 s 后只剩 7.5 cm，是**四分之一**。前一半时间流走四分之三，后一半时间只流走四分之一。\n\n孔上方的水越少，流得就越慢，所以最后要滴很久。',
        en: 'After 40 s only 7.5 cm are left, a **quarter**. In the first half of the time three quarters flow out, in the second only one.\n\nThe less water there is above the hole, the more slowly it flows. That is why it dribbles for so long at the end.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'loch', y: 20 },
      text: {
        de: '**So untersuchst du es:** Nimm eine leere Plastikflasche. Ein Erwachsener sticht mit einem heißen Nagel ein kleines, glattes Loch. Klebe es zu, fülle Wasser ein und stelle die Flasche an den Rand einer Wanne. Miss, wie weit der Strahl kommt, und lies gleichzeitig die Wasserhöhe ab. Der Deckel muss **offen** sein.\n\n**Was du sehen wirst:** Der echte Strahl ist etwas kürzer als berechnet, weil Reibung am Lochrand bremst. Ist er immer um denselben Anteil kürzer, stimmt das Gesetz trotzdem.\n\n**Im Wettbewerb** wird oft nach einem Diagramm gefragt. Trage das **Quadrat** des Tempos über der Höhe auf, dann entsteht eine Gerade.',
        zh: '**这样来研究：** 拿一个空塑料瓶。请大人用烧热的钉子扎一个光滑的小孔。把孔贴住，灌水，把瓶子放在水盆边上。测量水喷得多远，同时读出水深。瓶盖必须**打开**。\n\n**你会看到：** 真实的水流比计算的稍近一些，因为孔边有摩擦。如果总是短同样的比例，规律仍然成立。\n\n**竞赛中**常常要求画图。把速度的**平方**对水深作图，就会得到一条直线。',
        en: '**How to investigate it:** take an empty plastic bottle. An adult pierces a small, smooth hole with a hot nail. Tape it over, fill in water and put the bottle at the edge of a tub. Measure how far the jet reaches and read off the water height at the same time. The cap must be **open**.\n\n**What you will see:** the real jet is a little shorter than calculated, because friction at the edge of the hole slows it down. If it is always shorter by the same fraction, the law still holds.\n\n**In a competition** you are often asked for a graph. Plot the **square** of the speed against the height, and you get a straight line.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du willst den Strahl aus demselben Loch **dreimal** so schnell machen. Wie hoch muss das Wasser darüber stehen, im Vergleich zu vorher?',
            zh: '你想让同一个孔喷出的水快到**三倍**。孔上方的水深要是原来的多少倍？',
            en: 'You want to make the jet from the same hole **three times** as fast. How high must the water above it be compared with before?'
          },
          options: [
            { de: 'dreimal so hoch', zh: '三倍', en: 'three times as high' },
            { de: 'sechsmal so hoch', zh: '六倍', en: 'six times as high' },
            { de: 'neunmal so hoch', zh: '九倍', en: 'nine times as high' }
          ],
          answer: 2,
          explain: { de: 'Das Tempo wächst mit der Wurzel der Höhe: 3² = 9.', zh: '速度与水深的平方根成正比：3² = 9。', en: 'The speed grows with the square root of the height: 3² = 9.' }
        },
        {
          q: {
            de: 'Die Flasche wird mit Öl gefüllt, das leichter ist als Wasser. Reibung vernachlässigen wir. Gleiche Höhe über dem Loch. Wie schnell ist der Strahl?',
            zh: '瓶里换成比水轻的油。不计摩擦，孔上方的高度相同。喷出的速度怎样？',
            en: 'The bottle is filled with oil, which is lighter than water. We neglect friction. Same height above the hole. How fast is the jet?'
          },
          options: [
            { de: 'genauso schnell wie bei Wasser', zh: '和水一样快', en: 'just as fast as with water' },
            { de: 'langsamer', zh: '更慢', en: 'slower' },
            { de: 'schneller', zh: '更快', en: 'faster' }
          ],
          answer: 0,
          explain: {
            de: 'Weniger Druck, aber auch weniger Masse zum Beschleunigen. Es ist wie beim freien Fall.',
            zh: '压强小了，但要加速的质量也小了。就像自由落体一样。',
            en: 'Less pressure, but also less mass to accelerate. It is as in free fall.'
          }
        },
        {
          q: {
            de: 'Du schraubst den Deckel der tropfenden Flasche luftdicht zu. Das Loch ist sehr klein. Was passiert nach kurzer Zeit?',
            zh: '你把漏水的瓶子的盖子拧紧，不漏气。小孔非常小。不久会怎样？',
            en: 'You screw the cap of the leaking bottle on airtight. The hole is very small. What happens after a short time?'
          },
          options: [
            { de: 'Das Wasser spritzt schneller.', zh: '水喷得更快。', en: 'The water squirts faster.' },
            { de: 'Der Strahl hört auf.', zh: '水流停止。', en: 'The jet stops.' },
            { de: 'Es ändert sich nichts.', zh: '没有变化。', en: 'Nothing changes.' }
          ],
          answer: 1,
          explain: {
            de: 'Oben sinkt der Luftdruck, bis der Außendruck das Wasser zurückhält.',
            zh: '瓶内上方的气压下降，直到外面的大气压把水挡住。',
            en: 'The air pressure at the top falls until the outside pressure holds the water back.'
          }
        },
        {
          q: {
            de: 'Wasser steht 60 cm hoch auf dem Tisch. Ein Loch in 10 cm Höhe spritzt eine bestimmte Weite. Welches andere Loch spritzt ohne Reibung genauso weit?',
            zh: '桌上的瓶子水深 60 cm。10 cm 高处的孔喷到某一距离。不计摩擦，哪个高度的孔喷得同样远？',
            en: 'Water stands 60 cm high on the table. A hole at a height of 10 cm squirts a certain distance. Which other hole squirts equally far without friction?'
          },
          options: [
            { de: 'das in 30 cm Höhe', zh: '30 cm 高的孔', en: 'the one at 30 cm' },
            { de: 'das in 50 cm Höhe', zh: '50 cm 高的孔', en: 'the one at 50 cm' },
            { de: 'das in 20 cm Höhe', zh: '20 cm 高的孔', en: 'the one at 20 cm' }
          ],
          answer: 1,
          explain: {
            de: 'Die Paare liegen gleich weit von der Mitte entfernt: 10 und 50.',
            zh: '成对的孔到正中间的距离相等：10 和 50。',
            en: 'The pairs lie equally far from the middle: 10 and 50.'
          }
        }
      ]
    }
  ]
});
