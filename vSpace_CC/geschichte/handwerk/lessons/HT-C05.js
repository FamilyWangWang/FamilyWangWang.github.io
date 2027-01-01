/* HT-C05 · Newcomens Maschine: Die Luft macht die Arbeit / 纽科门蒸汽机：干活的是空气 / Newcomen’s engine: the air does the work */
Lab.lesson({
  id: 'HT-C05',
  requires: [{ src: 'sims/newcomen3d.js', module: true }],
  sim: () => Sims.newcomen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'takt', p: 0, locked: ['p'] },
      text: {
        de: 'England um 1700: Die Bergwerke werden tiefer und laufen voll Wasser. Pferde schaffen das Pumpen kaum noch.\n\n**1712** stellt der Eisenhändler **Thomas Newcomen** bei Dudley eine Maschine auf. Sie pumpt Tag und Nacht, etwa zwölfmal in der Minute. Links hängt das Pumpengestänge im Schacht, rechts steht der Zylinder über dem Kessel.',
        zh: '1700 年前后的英国：矿井越挖越深，里面灌满了水，用马抽水已经快应付不了。\n\n**1712 年**，五金商人**托马斯·纽科门**在达德利附近装起一台机器，日夜抽水，每分钟约十二次。左边是矿井里的泵杆，右边的汽缸立在锅炉上面。',
        en: 'England around 1700: the mines get deeper and fill with water. Horses can hardly manage the pumping any more.\n\nIn **1712** the ironmonger **Thomas Newcomen** sets up a machine near Dudley. It pumps day and night, about twelve times a minute. On the left the pump rod hangs in the shaft, on the right the cylinder stands above the boiler.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'takt', p: 0, hide: true, locked: ['p'] },
      text: {
        de: 'Der Dampf im Zylinder hat kaum mehr Druck als die Luft draußen. Was drückt den Kolben beim **Arbeitshub** nach unten?',
        zh: '汽缸里的蒸汽压力几乎不比外面的空气大。**做功行程**中，是什么把活塞压下去的？',
        en: 'The steam in the cylinder has hardly more pressure than the air outside. What pushes the piston down in the **working stroke**?'
      },
      options: [
        { de: 'der Dampf von unten', zh: '下面的蒸汽', en: 'the steam from below' },
        { de: 'ein Arbeiter am Hebel', zh: '扳杠杆的工人', en: 'a worker at the lever' },
        { de: 'die Luft von oben', zh: '上面的空气', en: 'the air from above' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'takt', p: 0, reset: true },
      text: { de: 'Geh durch **alle vier** Takte.', zh: '走完**全部四步**。', en: 'Go through **all four** phases.' },
      goal: s => [0, 1, 2, 3].every(i => s.seen.includes('p:' + i)),
      done: {
        de: 'Dampf füllt den Zylinder und verdrängt die Luft. Ein Spritzer kaltes Wasser macht aus dem Dampf ein paar Tropfen: Aus etwa **1700 Litern** Dampf wird 1 Liter Wasser. Unter dem Kolben ist es fast leer.\n\nNun drückt die Luft ihn hinunter. Der Dampf schafft nur den leeren Raum, **die Arbeit macht die Luft**. Darum heißt sie atmosphärische Maschine.',
        zh: '蒸汽充满汽缸，把空气赶走。喷一点冷水，蒸汽就变成几滴水：约 **1700 升**蒸汽只变成 1 升水。活塞下面几乎空了。\n\n这时空气把它压下去。蒸汽只是制造了空间里的“空”，**干活的是空气**。所以它叫大气式蒸汽机。',
        en: 'Steam fills the cylinder and drives out the air. A splash of cold water turns the steam into a few drops: about **1700 litres** of steam become 1 litre of water. It is almost empty under the piston.\n\nNow the air pushes it down. The steam only creates the empty space, **the air does the work**. That is why it is called an atmospheric engine.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kraft', d: 40, hide: true, locked: ['d'] },
      text: {
        de: 'Die Maschine soll stärker werden. Man baut einen Kolben mit **doppeltem Durchmesser**, sonst bleibt alles gleich. Wie ändert sich die Kraft der Luft?',
        zh: '机器要更有力。把活塞**直径加倍**，其他不变。空气的力怎样变化？',
        en: 'The engine is to get stronger. A piston with **twice the diameter** is built, everything else stays the same. How does the force of the air change?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变成两倍。', en: 'It doubles.' },
        { de: 'Sie wird viermal so groß.', zh: '变成四倍。', en: 'It gets four times as large.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kraft', d: 20, reset: true },
      text: { de: 'Miss die Kraft bei **40 cm** und bei **80 cm**.', zh: '测出 **40 cm** 和 **80 cm** 时的力。', en: 'Measure the force at **40 cm** and at **80 cm**.' },
      goal: s => s.seen.includes('d:40') && s.seen.includes('d:80'),
      done: {
        de: '6,3 kN und 25,1 kN: **viermal** so viel. Die Luft drückt auf jeden Quadratzentimeter gleich stark, und die Fläche wächst mit dem Quadrat des Durchmessers.\n\nVoll wären es 10 N je Quadratzentimeter. Weil etwas Dampf übrig bleibt und vieles reibt, rechnen wir mit der Hälfte. Newcomens erster Zylinder maß gut einen halben Meter.',
        zh: '6.3 kN 和 25.1 kN：**四倍**。空气对每平方厘米压得一样重，而面积与直径的平方成正比。\n\n全部算上是每平方厘米 10 N。因为会残留一些蒸汽，又有许多摩擦，我们按一半计算。纽科门第一台机器的汽缸直径约半米多。',
        en: '6.3 kN and 25.1 kN: **four times** as much. The air pushes equally hard on every square centimetre, and the area grows with the square of the diameter.\n\nIn full it would be 10 N per square centimetre. Because some steam is left over and much rubs, we reckon with half. Newcomen’s first cylinder measured a good half metre.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kohle', c: 'aussen', hide: true, locked: ['c'] },
      text: {
        de: 'Die Maschine fraß Unmengen Kohle. Bei jedem Hub spritzt kaltes Wasser in den **heißen Zylinder**. Was ist daran so verschwenderisch?',
        zh: '这台机器吃掉大量煤。每个行程都有冷水喷进**灼热的汽缸**。浪费在哪里？',
        en: 'The engine devoured masses of coal. At every stroke cold water sprays into the **hot cylinder**. What is so wasteful about it?'
      },
      options: [
        { de: 'Das Wasser ist teuer.', zh: '水很贵。', en: 'The water is expensive.' },
        {
          de: 'Die Zylinderwand wird jedes Mal abgekühlt und muss neu geheizt werden.',
          zh: '缸壁每次都被冷却，又要重新加热。',
          en: 'The cylinder wall is cooled each time and has to be heated up again.'
        },
        { de: 'Kaltes Wasser löscht das Feuer.', zh: '冷水把火浇灭了。', en: 'Cold water puts out the fire.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kohle', c: 'innen', reset: true },
      text: { de: 'Vergleiche das Kühlen **im** Zylinder und **nebenan**.', zh: '比较**在汽缸里**冷却和**在旁边**冷却。', en: 'Compare cooling **in** the cylinder and **next door**.' },
      goal: s => s.seen.includes('c:innen') && s.seen.includes('c:aussen'),
      done: {
        de: '1765 kam **James Watt** darauf, den Dampf in ein eigenes, kaltes Gefäß strömen zu lassen: den **Kondensator**. Der Zylinder bleibt heiß, das Gefäß bleibt kalt.\n\nSeine Maschinen brauchten für dieselbe Arbeit weniger als die Hälfte der Kohle (Modellwert 40 statt 100). Watt hat die Dampfmaschine also nicht erfunden, sondern entscheidend verbessert.',
        zh: '1765 年，**詹姆斯·瓦特**想到让蒸汽流进一个单独的冷容器：**冷凝器**。汽缸保持灼热，容器保持冰凉。\n\n做同样的功，他的机器用煤不到一半（模型值 40 对 100）。所以瓦特并没有发明蒸汽机，而是作了决定性的改进。',
        en: 'In 1765 **James Watt** had the idea of letting the steam flow into a separate, cold vessel: the **condenser**. The cylinder stays hot, the vessel stays cold.\n\nHis engines needed less than half the coal for the same work (model value 40 instead of 100). So Watt did not invent the steam engine but improved it decisively.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'takt', p: 2 },
      text: {
        de: 'Newcomens Maschinen nutzten weniger als **1 %** der Energie in der Kohle. Neben einer Grube, wo Kohle fast nichts kostete, war das egal. Deshalb liefen Hunderte davon, manche über hundert Jahre.\n\n**Zum Ausprobieren:** Spüle eine leere Plastikflasche mit warmem Leitungswasser aus, gieße es weg, schraube sie sofort fest zu und halte sie unter kaltes Wasser. Die Luft drückt sie ein. Nimm kein kochendes Wasser.',
        zh: '纽科门的机器只利用了煤中不到 **1%** 的能量。在煤几乎不要钱的矿井旁，这无所谓。所以有几百台在运转，有些用了一百多年。\n\n**动手试试：** 用温热的自来水涮一下空塑料瓶，倒掉，马上拧紧瓶盖，放到冷水下冲。空气会把它压瘪。不要用开水。',
        en: 'Newcomen’s engines used less than **1%** of the energy in the coal. Next to a pit, where coal cost almost nothing, this did not matter. So hundreds of them ran, some for over a hundred years.\n\n**Try it out:** rinse an empty plastic bottle with warm tap water, pour it away, screw it shut at once and hold it under cold water. The air pushes it in. Do not use boiling water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf 200 cm² Kolbenfläche wirken 5 N je cm². Wie groß ist die Kraft?',
            zh: '活塞面积 200 cm²，每 cm² 受 5 N。力有多大？',
            en: '5 N per cm² act on a piston area of 200 cm². How large is the force?'
          },
          options: [{ de: '1000 N', zh: '1000 N', en: '1000 N' }, { de: '40 N', zh: '40 N', en: '40 N' }, { de: '205 N', zh: '205 N', en: '205 N' }],
          answer: 0,
          explain: { de: '200 · 5 N.', zh: '200 × 5 N。', en: '200 · 5 N.' }
        },
        {
          q: { de: 'Warum entsteht unter dem Kolben fast ein leerer Raum?', zh: '为什么活塞下面几乎变成真空？', en: 'Why does an almost empty space form under the piston?' },
          options: [
            { de: 'Eine Pumpe saugt die Luft ab.', zh: '有泵把空气抽走。', en: 'A pump sucks out the air.' },
            { de: 'Der Dampf verbrennt.', zh: '蒸汽烧掉了。', en: 'The steam burns up.' },
            { de: 'Aus viel Dampf wird wenig Wasser.', zh: '大量蒸汽变成一点点水。', en: 'Much steam becomes little water.' }
          ],
          answer: 2,
          explain: { de: 'Wasser braucht viel weniger Platz als Dampf.', zh: '水占的地方比蒸汽小得多。', en: 'Water needs much less room than steam.' }
        },
        {
          q: {
            de: 'Würde Newcomens Maschine auf dem luftleeren Mond arbeiten (Dampf und Kühlung vorhanden)?',
            zh: '在没有空气的月球上，纽科门的机器能工作吗（假设有蒸汽和冷却）？',
            en: 'Would Newcomen’s engine work on the airless Moon (steam and cooling available)?'
          },
          options: [
            { de: 'Nein, es fehlt, was den Kolben hinunterdrückt.', zh: '不能，没有东西把活塞压下去。', en: 'No, what pushes the piston down is missing.' },
            { de: 'Ja, sogar besser.', zh: '能，而且更好。', en: 'Yes, even better.' },
            { de: 'Ja, aber nur nachts.', zh: '能，但只在夜里。', en: 'Yes, but only at night.' }
          ],
          answer: 0,
          explain: { de: 'Ohne Luftdruck kein Arbeitshub.', zh: '没有大气压，就没有做功行程。', en: 'Without air pressure no working stroke.' }
        },
        {
          q: { de: 'Was war Watts entscheidende Idee von 1765?', zh: '瓦特 1765 年的关键想法是什么？', en: 'What was Watt’s decisive idea of 1765?' },
          options: [
            { de: 'Dampf überhaupt zu benutzen', zh: '第一次使用蒸汽', en: 'to use steam at all' },
            { de: 'den Dampf außerhalb des Zylinders abzukühlen', zh: '在汽缸外面冷却蒸汽', en: 'to cool the steam outside the cylinder' },
            { de: 'Kohle durch Holz zu ersetzen', zh: '用木头代替煤', en: 'to replace coal by wood' }
          ],
          answer: 1,
          explain: { de: 'So muss der Zylinder nicht ständig neu geheizt werden.', zh: '这样汽缸就不必反复加热。', en: 'So the cylinder does not have to be heated up again all the time.' }
        }
      ]
    }
  ]
});
