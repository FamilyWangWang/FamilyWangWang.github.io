/* M-C36 · Wie dicht ist Eis? Messen nur mit einer Küchenwaage / 冰的密度：只用一台厨房秤 / How dense is ice? Measuring with just a kitchen scale */
Lab.lesson({
  id: 'M-C36',
  requires: [{ src: 'sims/eiswaage3d.js', module: true }],
  sim: () => Sims.eiswaage3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'eis', z: 0, locked: ['ze'] },
      text: {
        de: 'Du willst die **Dichte von Eis** bestimmen. Du hast eine Küchenwaage, ein Gefäß mit Wasser und eine dünne Nadel, aber **kein Lineal und keinen Messbecher**.\n\nFür die Dichte brauchst du Masse und Volumen. Die Masse ist leicht. Das Volumen muss die Waage auch noch verraten. Das Gefäß mit Wasser steht schon auf der Waage, und sie ist auf **null** gestellt. 1 cm³ Wasser wiegt 1 g. Das Eis im Modell hat eine feste Dichte und schmilzt während der Messung nicht.',
        zh: '你想测出**冰的密度**。手边有一台厨房秤、一杯水和一根细针，但**没有尺子，也没有量杯**。\n\n求密度需要质量和体积。质量很容易。体积也得靠秤来告诉我们。装水的杯子已经放在秤上，秤已**清零**。1 cm³ 水重 1 g。模型中的冰密度固定，测量时不融化。',
        en: 'You want to find the **density of ice**. You have a kitchen scale, a beaker of water and a thin needle, but **no ruler and no measuring jug**.\n\nFor the density you need mass and volume. The mass is easy. The scale has to reveal the volume too. The beaker of water is already on the scale, and the scale is set to **zero**. 1 cm³ of water has a mass of 1 g. The ice in the model has a fixed density and does not melt during the measurement.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eis', z: 2, hide: true, locked: ['ze'] },
      text: {
        de: 'Das Eisstück schwimmt, und die Waage zeigt 92 g. Jetzt drückst du es mit der dünnen Nadel **ganz unter Wasser**. Es berührt den Boden nicht. Was zeigt die Waage?',
        zh: '冰块漂在水面，秤显示 92 g。现在用细针把它**完全压到水面以下**，但不碰杯底。秤显示多少？',
        en: 'The piece of ice floats and the scale shows 92 g. Now you push it **completely under water** with the thin needle. It does not touch the bottom. What does the scale show?'
      },
      options: [
        { de: 'weniger als 92 g', zh: '少于 92 g', en: 'less than 92 g' },
        { de: 'genau 92 g', zh: '正好 92 g', en: 'exactly 92 g' },
        { de: 'mehr als 92 g', zh: '多于 92 g', en: 'more than 92 g' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'eis', z: 0, reset: true },
      text: {
        de: 'Lass das Eis erst **schwimmen** und tauche es dann **ganz unter**. Merke dir beide Zahlen.',
        zh: '先让冰**漂浮**，再把它**完全压入水中**。记住两个读数。',
        en: 'First let the ice **float** and then push it **completely under**. Remember both numbers.'
      },
      goal: s => s.seen.includes('e:1') && s.seen.includes('e:2'),
      done: {
        de: '92 g und 100 g. Die erste Zahl ist die **Masse**. Die zweite verrät das **Volumen**: Ganz untergetaucht verdrängt das Eis 100 g Wasser, also 100 cm³.\n\nDichte = 92 g : 100 cm³ = **0,92 g/cm³**. Die Nadel muss 8 g „nachhelfen“, weil der Auftrieb größer ist als das Gewicht. Diesen Druck spürt auch die Waage.',
        zh: '92 g 和 100 g。第一个数是**质量**。第二个数透露了**体积**：完全浸没时，冰排开 100 g 水，也就是 100 cm³。\n\n密度 = 92 g ÷ 100 cm³ = **0.92 g/cm³**。浮力比重力大，细针要再“帮忙”压 8 g，这个压力秤也感受得到。',
        en: '92 g and 100 g. The first number is the **mass**. The second reveals the **volume**: completely under water the ice displaces 100 g of water, that is 100 cm³.\n\nDensity = 92 g : 100 cm³ = **0.92 g/cm³**. The needle has to “help” with 8 g, because the buoyancy is larger than the weight. The scale feels this push too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stein', z: 1, hide: true, locked: ['zs'] },
      text: {
        de: 'Ein Stein hat 250 g und 100 cm³. Er hängt an einem dünnen Faden **ganz im Wasser** und berührt den Boden nicht. Den Faden hält ein Ständer **neben** der Waage. Was zeigt die auf null gestellte Waage?',
        zh: '一块石头 250 g，体积 100 cm³。它用细线吊着，**完全浸在水中**，不碰杯底。细线挂在秤**旁边**的支架上。已清零的秤显示多少？',
        en: 'A stone has 250 g and 100 cm³. It hangs on a thin thread **completely in the water** and does not touch the bottom. The thread is held by a stand **beside** the scale. What does the scale, set to zero before, show?'
      },
      options: [{ de: '0 g', zh: '0 g', en: '0 g' }, { de: '100 g', zh: '100 g', en: '100 g' }, { de: '250 g', zh: '250 g', en: '250 g' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stein', z: 0, reset: true },
      text: {
        de: 'Hänge den Stein **ins Wasser** und lege ihn danach **auf den Boden** des Gefäßes.',
        zh: '先把石头**吊在水中**，再把它**放到杯底**。',
        en: 'Hang the stone **in the water** and then lay it **on the bottom** of the beaker.'
      },
      goal: s => s.seen.includes('s:1') && s.seen.includes('s:2'),
      done: {
        de: 'Hängend 100 g, am Boden 250 g. Das Wasser drückt den Stein mit dem Auftrieb nach oben. Genauso stark drückt der Stein das Wasser nach unten, und das merkt die Waage. Den Rest trägt der Faden.\n\nAuch hier genügen zwei Anzeigen: 250 g : 100 cm³ = 2,5 g/cm³. Die Methode klappt für alles, was sich nicht auflöst und kein Wasser aufsaugt.',
        zh: '吊着时 100 g，放在杯底 250 g。水用浮力把石头往上推，石头就用同样大的力把水往下压，秤感受到的就是它。其余的由细线承担。\n\n这里两个读数也够了：250 g ÷ 100 cm³ = 2.5 g/cm³。只要物体不溶解、不吸水，这个方法都适用。',
        en: 'Hanging 100 g, on the bottom 250 g. The water pushes the stone upwards with the buoyancy. The stone pushes the water downwards just as strongly, and the scale notices that. The thread carries the rest.\n\nHere too two readings are enough: 250 g : 100 cm³ = 2.5 g/cm³. The method works for everything that does not dissolve or soak up water.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'genau', g: 10, hide: true, locked: ['g'] },
      text: {
        de: 'Deine Waage rundet auf **ganze Gramm**. Ein kleiner Eiswürfel bringt schwimmend 9 g und untergetaucht 10 g. Andere Fehler gibt es nicht. Was weißt du sicher über seine Dichte?',
        zh: '你的秤把读数**四舍五入到整克**。一小块冰漂浮时 9 g，压入水中 10 g。没有别的误差。关于它的密度，你能肯定什么？',
        en: 'Your scale rounds to **whole grams**. A small ice cube gives 9 g floating and 10 g pushed under. There are no other errors. What do you know for certain about its density?'
      },
      options: [
        { de: 'Sie ist genau 0,90 g/cm³.', zh: '正好是 0.90 g/cm³。', en: 'It is exactly 0.90 g/cm³.' },
        { de: 'Sie liegt zwischen 0,89 und 0,91 g/cm³.', zh: '在 0.89 到 0.91 g/cm³ 之间。', en: 'It lies between 0.89 and 0.91 g/cm³.' },
        { de: 'Sie liegt zwischen 0,81 und 1,00 g/cm³.', zh: '在 0.81 到 1.00 g/cm³ 之间。', en: 'It lies between 0.81 and 1.00 g/cm³.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'genau', g: 10, reset: true },
      text: {
        de: 'Nimm größere Stücke: **100 cm³** und **200 cm³**. Beobachte den blauen Bereich.',
        zh: '换成更大的冰块：**100 cm³** 和 **200 cm³**。观察蓝色范围。',
        en: 'Take larger pieces: **100 cm³** and **200 cm³**. Watch the blue range.'
      },
      goal: s => s.seen.includes('g:100') && s.seen.includes('g:200'),
      done: {
        de: '10 cm³: 0,81 bis 1,00. 100 cm³: 0,91 bis 0,93. 200 cm³: 0,92 auf zwei Stellen genau.\n\nDer Rundungsfehler bleibt höchstens ein halbes Gramm. Bei einer großen Anzeige ist das nur noch ein winziger **Anteil**. Hast du nur kleine Würfel, tauche zwanzig auf einmal unter, zum Beispiel mit einem feinen Sieb, dessen eigene Verdrängung du vorher misst.',
        zh: '10 cm³：0.81 到 1.00。100 cm³：0.91 到 0.93。200 cm³：精确到两位小数就是 0.92。\n\n舍入误差最多半克。读数大时，它只占很小的**比例**。如果只有小冰块，就一次压入二十块，比如用细网筛，并事先测好网筛自己排开的水。',
        en: '10 cm³: 0.81 to 1.00. 100 cm³: 0.91 to 0.93. 200 cm³: 0.92 to two decimal places.\n\nThe rounding error stays at most half a gram. With a large reading that is only a tiny **fraction**. If you have only small cubes, push twenty under at once, for example with a fine sieve whose own displacement you measure beforehand.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'eis', z: 2, locked: ['ze'] },
      text: {
        de: '**So überzeugst du die Jury:** 1. Skizze mit allen Kräften. 2. Schreibe auf, was jede Anzeige bedeutet: schwimmend die Masse, untergetaucht das verdrängte Wasser. 3. Miss mehrmals mit verschiedenen Stücken. 4. Gib an, wie genau dein Ergebnis ist.\n\n**Fehlerquellen bei echtem Eis:** Es schmilzt, also nimm eiskaltes Wasser und arbeite schnell. Weißes Eis enthält Luftblasen und ist leichter. Die Nadel muss dünn sein, sonst verdrängt sie selbst Wasser.',
        zh: '**这样说服评委：** 1. 画出示意图，标上所有的力。2. 写清每个读数的含义：漂浮时是质量，浸没时是排开的水。3. 用不同的冰块多测几次。4. 说明结果有多准确。\n\n**真冰的误差来源：** 冰会融化，所以要用冰水，动作要快。发白的冰含有气泡，更轻。针一定要细，否则它自己也排开水。',
        en: '**How to convince the jury:** 1. A sketch with all forces. 2. Write down what each reading means: floating the mass, pushed under the displaced water. 3. Measure several times with different pieces. 4. State how accurate your result is.\n\n**Sources of error with real ice:** it melts, so use ice-cold water and work quickly. White ice contains air bubbles and is lighter. The needle must be thin, otherwise it displaces water itself.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Stück Wachs: schwimmend zeigt die Waage 45 g, mit einer dünnen Nadel ganz untergetaucht 50 g. Wie groß ist die Dichte? (1 cm³ Wasser wiegt 1 g.)',
            zh: '一块蜡：漂浮时秤显示 45 g，用细针完全压入水中显示 50 g。密度是多少？（1 cm³ 水重 1 g。）',
            en: 'A piece of wax: floating the scale shows 45 g, pushed completely under with a thin needle 50 g. What is the density? (1 cm³ of water has 1 g.)'
          },
          options: [
            { de: '0,9 g/cm³', zh: '0.9 g/cm³', en: '0.9 g/cm³' },
            { de: '1,1 g/cm³', zh: '1.1 g/cm³', en: '1.1 g/cm³' },
            { de: '0,5 g/cm³', zh: '0.5 g/cm³', en: '0.5 g/cm³' }
          ],
          answer: 0,
          explain: { de: '45 g Masse, 50 cm³ Volumen: 45 : 50 = 0,9.', zh: '质量 45 g，体积 50 cm³：45 ÷ 50 = 0.9。', en: '45 g mass, 50 cm³ volume: 45 : 50 = 0.9.' }
        },
        {
          q: {
            de: 'Eine Metallkugel hängt am Faden ganz im Wasser, ohne den Boden zu berühren. Die Waage unter dem Gefäß steigt um 20 g. Was weißt du jetzt?',
            zh: '一个金属球用细线吊着，完全浸在水中，不碰杯底。杯子下面的秤增加了 20 g。现在你知道什么？',
            en: 'A metal ball hangs on a thread completely in the water without touching the bottom. The scale under the beaker rises by 20 g. What do you know now?'
          },
          options: [
            { de: 'Die Kugel hat eine Masse von 20 g.', zh: '球的质量是 20 g。', en: 'The ball has a mass of 20 g.' },
            { de: 'Der Faden zieht mit 20 g.', zh: '细线承担 20 g。', en: 'The thread carries 20 g.' },
            { de: 'Die Kugel hat ein Volumen von 20 cm³.', zh: '球的体积是 20 cm³。', en: 'The ball has a volume of 20 cm³.' }
          ],
          answer: 2,
          explain: { de: 'Die Zunahme ist die Masse des verdrängten Wassers.', zh: '增加量就是排开的水的质量。', en: 'The increase is the mass of the displaced water.' }
        },
        {
          q: {
            de: 'Du steckst einen Finger ins Wasser, ohne Wand oder Boden zu berühren. Es läuft nichts über. Was macht die Waage unter dem Glas?',
            zh: '你把一根手指伸进水里，不碰杯壁和杯底，水也没有溢出。杯子下面的秤怎样变化？',
            en: 'You dip a finger into the water without touching wall or bottom. Nothing spills. What does the scale under the glass do?'
          },
          options: [
            { de: 'Sie zeigt weniger an.', zh: '读数变小。', en: 'It shows less.' },
            { de: 'Sie zeigt mehr an.', zh: '读数变大。', en: 'It shows more.' },
            { de: 'Sie ändert sich nicht.', zh: '没有变化。', en: 'It does not change.' }
          ],
          answer: 1,
          explain: {
            de: 'Das Wasser drückt den Finger hoch, der Finger drückt das Wasser hinunter.',
            zh: '水把手指往上推，手指把水往下压。',
            en: 'The water pushes the finger up, the finger pushes the water down.'
          }
        },
        {
          q: {
            de: 'Die Waage rundet auf ganze Gramm. Womit wird die Dichte von Eis am genauesten?',
            zh: '秤四舍五入到整克。用什么测冰的密度最准？',
            en: 'The scale rounds to whole grams. With what do you get the density of ice most accurately?'
          },
          options: [
            { de: 'mit einem Würfel von 5 g', zh: '一块 5 g 的冰', en: 'with one cube of 5 g' },
            { de: 'mit einem Stück von 20 g', zh: '一块 20 g 的冰', en: 'with one piece of 20 g' },
            { de: 'mit einem Stück von 150 g', zh: '一块 150 g 的冰', en: 'with one piece of 150 g' }
          ],
          answer: 2,
          explain: { de: 'Ein halbes Gramm ist bei 150 g der kleinste Anteil.', zh: '半克在 150 g 中所占的比例最小。', en: 'Half a gram is the smallest fraction of 150 g.' }
        }
      ]
    }
  ]
});
