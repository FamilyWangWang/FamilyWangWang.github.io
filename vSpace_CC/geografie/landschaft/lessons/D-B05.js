/* D-B05 · Mäander und Altarm / 曲流与牛轭湖 / Meanders and oxbow lakes */
Lab.lesson({
  id: 'D-B05',
  requires: [{ src: 'sims/maeander3d.js', module: true }],
  sim: () => Sims.maeander3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bogen', ort: 'mitte', hide: true, reset: true, locked: ['ort'] },
      text: {
        de: 'Im flachen Land fließt fast kein Fluss geradeaus. Er zieht Schleifen, die [[maeander|Mäander]] heißen, nach einem Fluss in der heutigen Türkei.\n\nDu siehst eine aufgeschnittene Flusskurve. Links ist die **Innenseite**, rechts die **Außenseite** der Kurve.',
        zh: '在平原上，几乎没有河流是笔直的。它会画出一道道弯，叫作[[maeander]]。这个词（Mäander）来自今天土耳其的一条河。\n\n你看到的是一段切开的河弯：左边是弯道的**内侧**，右边是**外侧**。',
        en: 'In flat country hardly any river runs straight. It draws loops called [[maeander]]s, named after a river in what is now Turkey.\n\nYou can see a river bend cut open. On the left is the **inside** of the bend, on the right the **outside**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bogen', ort: 'mitte', hide: true, locked: ['ort'] },
      text: { de: 'Wo fließt das Wasser in der Kurve am schnellsten?', zh: '在弯道里，哪里的水流得最快？', en: 'Where does the water flow fastest in the bend?' },
      options: [
        { de: 'innen, dort ist der Weg kürzer', zh: '内侧，因为那里路程短', en: 'on the inside, the way is shorter there' },
        { de: 'außen', zh: '外侧', en: 'on the outside' },
        { de: 'überall gleich schnell', zh: '到处一样快', en: 'equally fast everywhere' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bogen', ort: 'mitte', reset: true },
      text: { de: 'Miss Tempo und Tiefe an **allen drei Stellen**.', zh: '在**三个位置**都测一测流速和深度。', en: 'Measure speed and depth at **all three places**.' },
      goal: s => ['innen', 'mitte', 'aussen'].every(o => s.seen.includes('o:' + o)),
      done: {
        de: 'Außen ist der Fluss schnell und tief, innen langsam und flach. Schnelles Wasser reißt am Ufer Erde weg: Außen entsteht ein Steilufer, der **[[prallhang|Prallhang]]**. Langsames Wasser lässt Sand und Kies liegen: Innen wächst eine flache Bank, der **[[gleithang|Gleithang]]**.',
        zh: '外侧又快又深，内侧又慢又浅。急流冲走岸边的泥土，外侧形成陡岸，叫**[[prallhang]]**。缓流让沙和砾石沉下来，内侧长出平缓的浅滩，叫**[[gleithang]]**。',
        en: 'On the outside the river is fast and deep, on the inside slow and shallow. Fast water tears soil from the bank: a steep bank forms on the outside, the **[[prallhang]]**. Slow water drops sand and gravel: a gentle bank grows on the inside, the **[[gleithang]]**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lauf', zeit: 0, hide: true, locked: ['zeit'] },
      text: {
        de: 'Jetzt siehst du den Fluss von oben, mit einer schwachen Kurve in der Mitte. Außen wird abgetragen, innen abgelagert. Was wird in den nächsten Jahrhunderten aus der Kurve?',
        zh: '现在从上面看这条河，中间有一个小弯。外侧被冲走，内侧在堆积。几百年后这个弯会怎样？',
        en: 'Now you see the river from above, with a slight bend in the middle. The outside is worn away, the inside is built up. What becomes of the bend in the next centuries?'
      },
      options: [
        { de: 'Sie wird immer weiter.', zh: '越来越弯。', en: 'It gets wider and wider.' },
        { de: 'Der Fluss wird gerade.', zh: '河变直。', en: 'The river becomes straight.' },
        { de: 'Nichts, sie bleibt gleich.', zh: '没有变化。', en: 'Nothing, it stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'lauf', zeit: 0, reset: true },
      text: {
        de: 'Lass die Zeit laufen, bis aus der Schleife ein **Altarm** wird. Achte vorher auf die Länge des Flusses.',
        zh: '让时间前进，直到弯道变成**牛轭湖**。在那之前注意河流的长度。',
        en: 'Let time run until the loop becomes an **oxbow lake**. Before that, watch the length of the river.'
      },
      goal: s => s.seen.includes('altarm') && s.seen.includes('z:400'),
      done: {
        de: 'Die Schleife wächst, bis nur noch ein schmaler Hals übrig ist. Bei einem Hochwasser bricht der Fluss durch und nimmt die Abkürzung. Er ist plötzlich viel kürzer. Die alte Schleife bleibt als stiller See zurück: ein **[[altarm|Altarm]]**.',
        zh: '弯道越长越大，最后只剩下窄窄的“颈部”。一次洪水冲开它，河流就抄了近路，一下子短了许多。原来的弯道留下来，成为安静的湖：**[[altarm]]**。',
        en: 'The loop grows until only a narrow neck is left. During a flood the river breaks through and takes the short cut. Suddenly it is much shorter. The old loop remains as a quiet lake: an **[[altarm]]**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lauf', zeit: 500, locked: ['zeit'] },
      text: {
        de: 'Im Altarm fließt nichts mehr. Er verlandet: Schlamm und Pflanzen füllen ihn langsam auf. Für Frösche, Libellen und Wasservögel ist er bis dahin ein Paradies.\n\nDie 500 Jahre gelten für unser Modell. Echte Flüsse brauchen je nach Größe und Boden Jahrzehnte bis Jahrtausende. Viele Schleifen hat auch der Mensch abgeschnitten, zum Beispiel am Oberrhein, um den Fluss zu begradigen.',
        zh: '牛轭湖里的水不再流动。泥和植物慢慢把它填满，最后变成陆地。在那之前，它是青蛙、蜻蜓和水鸟的乐园。\n\n500 年只是模型的时间。真实的河流因大小和土壤不同，需要几十年到几千年。许多弯道也是人切断的，比如在上莱茵河，为的是把河道裁直。',
        en: 'Nothing flows in the oxbow lake any more. It silts up: mud and plants slowly fill it. Until then it is a paradise for frogs, dragonflies and water birds.\n\nThe 500 years are for our model. Real rivers need decades to millennia, depending on their size and the soil. Many loops were also cut off by people, for example on the Upper Rhine, to straighten the river.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du willst an einer Flusskurve ein Haus bauen. Wo ist das Ufer am stärksten vom Abtragen bedroht?',
            zh: '你想在河弯旁盖房子。哪里的河岸最容易被冲走？',
            en: 'You want to build a house at a river bend. Where is the bank most at risk of being worn away?'
          },
          options: [
            { de: 'auf der Innenseite', zh: '内侧', en: 'on the inside' },
            { de: 'auf der Außenseite', zh: '外侧', en: 'on the outside' },
            { de: 'auf beiden Seiten gleich', zh: '两侧一样', en: 'the same on both sides' }
          ],
          answer: 1,
          explain: { de: 'Außen fließt das Wasser am schnellsten und nagt am Ufer.', zh: '外侧水流最快，不断冲刷河岸。', en: 'On the outside the water is fastest and gnaws at the bank.' }
        },
        {
          q: {
            de: 'Wo findest du am Fluss am ehesten einen flachen Kiesstrand zum Spielen?',
            zh: '在河边哪里最容易找到平缓的砾石滩？',
            en: 'Where along a river are you most likely to find a shallow gravel beach to play on?'
          },
          options: [
            { de: 'am Prallhang', zh: '在凹岸（冲刷岸）', en: 'at the cut bank' },
            { de: 'mitten im Fluss', zh: '在河中央', en: 'in the middle of the river' },
            { de: 'am Gleithang', zh: '在凸岸（堆积岸）', en: 'at the slip-off slope' }
          ],
          answer: 2,
          explain: { de: 'Langsames Wasser lässt Kies und Sand liegen.', zh: '水流慢的地方，砾石和沙会沉下来。', en: 'Slow water drops gravel and sand.' }
        },
        {
          q: {
            de: 'Ein See hat die Form eines Hufeisens und liegt neben einem Fluss. Wie ist er wahrscheinlich entstanden?',
            zh: '河边有一个马蹄形的湖。它很可能是怎样形成的？',
            en: 'A lake is shaped like a horseshoe and lies next to a river. How did it probably form?'
          },
          options: [
            { de: 'Der Fluss hat eine Schleife abgeschnitten.', zh: '河流截断了一个弯道。', en: 'The river cut off a loop.' },
            { de: 'Ein Meteorit ist eingeschlagen.', zh: '陨石撞出来的。', en: 'A meteorite struck.' },
            { de: 'Ein Vulkankrater hat sich gefüllt.', zh: '火山口积了水。', en: 'A volcanic crater filled up.' }
          ],
          answer: 0,
          explain: { de: 'Die Hufeisenform ist die alte Flussschleife.', zh: '马蹄形就是原来的河弯。', en: 'The horseshoe shape is the old river loop.' }
        }
      ]
    }
  ]
});
