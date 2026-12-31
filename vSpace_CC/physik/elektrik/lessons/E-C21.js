/* E-C21 · Lampe mit Vorwiderstand: der Arbeitspunkt / 灯泡串联电阻：工作点 / A lamp with a series resistor: the operating point */
Lab.lesson({
  id: 'E-C21',
  requires: [{ src: 'sims/arbeitspunkt3d.js', module: true }],
  sim: () => Sims.arbeitspunkt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wahl', R: 48, locked: ['R'] },
      text: {
        de: 'Eine Lampe mit der Aufschrift **6 V / 0,5 A** soll an eine Quelle mit **12 V**. Direkt angeschlossen würde sie durchbrennen. Ein **Vorwiderstand** in Reihe nimmt einen Teil der Spannung.\n\nAber welchen Teil? Der Draht der Lampe hat keinen festen Widerstand: Je heißer, desto größer. Im Diagramm zeigt die gelbe Kurve, welcher Strom bei welcher Spannung durch die Lampe fließt. Sie ist ein Modell für eine typische Glühlampe. Die Quelle liefert immer genau 12 V.',
        zh: '一盏标着 **6 V / 0.5 A** 的灯泡，要接到 **12 V** 的电源上。直接接会烧断。串联一个**电阻**可以分走一部分电压。\n\n可是分走多少呢？灯丝没有固定的电阻：越热，电阻越大。图中的黄色曲线表示不同电压下通过灯泡的电流。它是典型白炽灯的模型。电源始终正好是 12 V。',
        en: 'A lamp labelled **6 V / 0.5 A** is to be connected to a **12 V** source. Connected directly it would burn out. A **series resistor** takes part of the voltage.\n\nBut which part? The wire of the lamp has no fixed resistance: the hotter, the larger. In the diagram the yellow curve shows which current flows through the lamp at which voltage. It is a model of a typical filament lamp. The source always supplies exactly 12 V.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wahl', R: 48, hide: true, locked: ['R'] },
      text: {
        de: 'Welcher Vorwiderstand lässt die Lampe an 12 V **normal** leuchten, also bei 6 V und 0,5 A?',
        zh: '串联多大的电阻，能让灯泡接在 12 V 上**正常**发光，也就是 6 V、0.5 A？',
        en: 'Which series resistor lets the lamp shine **normally** on 12 V, that is at 6 V and 0.5 A?'
      },
      options: [{ de: '6 Ω', zh: '6 Ω', en: '6 Ω' }, { de: '24 Ω', zh: '24 Ω', en: '24 Ω' }, { de: '12 Ω', zh: '12 Ω', en: '12 Ω' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wahl', R: 48, reset: true },
      text: {
        de: 'Verkleinere den Vorwiderstand, bis die Lampe **genau 6 V** bekommt.',
        zh: '减小串联电阻，直到灯泡**正好得到 6 V**。',
        en: 'Reduce the series resistor until the lamp gets **exactly 6 V**.'
      },
      goal: s => s.seen.includes('R:12'),
      done: {
        de: '12 Ω. Für den Widerstand bleiben 12 V − 6 V = 6 V, und durch beide fließt derselbe Strom: 6 V : 0,5 A = 12 Ω.\n\nDie **blaue Gerade** zeigt, was Quelle und Widerstand der Lampe übrig lassen. Der rote Schnittpunkt mit der Lampenkurve ist der **Arbeitspunkt**. Nur dort passt beides zusammen.',
        zh: '12 Ω。电阻上剩下 12 V − 6 V = 6 V，而通过两者的电流相同：6 V ÷ 0.5 A = 12 Ω。\n\n**蓝色直线**表示电源和电阻给灯泡留下多少。它与灯泡曲线的红色交点就是**工作点**。只有在那里，两者才同时满足。',
        en: '12 Ω. For the resistor 12 V − 6 V = 6 V are left, and the same current flows through both: 6 V : 0.5 A = 12 Ω.\n\nThe **blue line** shows what source and resistor leave for the lamp. The red intersection with the lamp curve is the **operating point**. Only there do both fit together.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fest', R: 24, hide: true, locked: ['R'] },
      text: {
        de: 'Nun nimmst du **24 Ω** statt 12 Ω. Hätte die Lampe immer feste 12 Ω, bekäme sie ein Drittel der Spannung: 4 V. Wie viel bekommt die echte Lampe?',
        zh: '现在用 **24 Ω** 代替 12 Ω。如果灯泡的电阻固定为 12 Ω，它会得到电压的三分之一：4 V。真实的灯泡得到多少？',
        en: 'Now you take **24 Ω** instead of 12 Ω. If the lamp always had a fixed 12 Ω, it would get a third of the voltage: 4 V. How much does the real lamp get?'
      },
      options: [
        { de: 'weniger als 4 V', zh: '少于 4 V', en: 'less than 4 V' },
        { de: 'genau 4 V', zh: '正好 4 V', en: 'exactly 4 V' },
        { de: 'mehr als 4 V', zh: '多于 4 V', en: 'more than 4 V' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'fest', R: 12, reset: true },
      text: {
        de: 'Stelle **24 Ω** und dann **48 Ω** ein. Vergleiche den roten Punkt mit dem grauen.',
        zh: '调到 **24 Ω**，再调到 **48 Ω**。比较红点和灰点。',
        en: 'Set **24 Ω** and then **48 Ω**. Compare the red point with the grey one.'
      },
      goal: s => s.seen.includes('F:24') && s.seen.includes('F:48'),
      done: {
        de: '3,3 V statt 4 V, und bei 48 Ω nur 1,4 V statt 2,4 V. Weniger Strom heißt: Der Draht ist **kühler**, sein Widerstand kleiner. In der Reihe bekommt der kleinere Widerstand den kleineren Teil der Spannung.\n\nMit R = U : I für 6 V darf man also bei anderer Spannung nicht weiterrechnen. Die Kurve sagt es richtig.',
        zh: '是 3.3 V 而不是 4 V；48 Ω 时只有 1.4 V，而不是 2.4 V。电流小，灯丝就**更冷**，电阻更小。在串联电路中，较小的电阻分到较小的电压。\n\n所以，用 6 V 时的 R = U ÷ I 去算别的电压是不行的。曲线才给出正确结果。',
        en: '3.3 V instead of 4 V, and at 48 Ω only 1.4 V instead of 2.4 V. Less current means: the wire is **cooler**, its resistance smaller. In series the smaller resistance gets the smaller part of the voltage.\n\nSo you must not go on calculating with R = U : I from 6 V at another voltage. The curve tells it correctly.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fehler', z: 1, hide: true, locked: ['z'] },
      text: {
        de: 'Vorwiderstand 12 Ω. Der Draht der Lampe **brennt durch**. Was zeigt das ideale Voltmeter, das an den beiden Anschlüssen der Lampe hängt?',
        zh: '串联电阻 12 Ω。灯丝**烧断**了。接在灯泡两端的理想电压表显示多少？',
        en: 'Series resistor 12 Ω. The wire of the lamp **burns out**. What does the ideal voltmeter connected to the two contacts of the lamp show?'
      },
      options: [{ de: '0 V', zh: '0 V', en: '0 V' }, { de: '12 V', zh: '12 V', en: '12 V' }, { de: '6 V', zh: '6 V', en: '6 V' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fehler', z: 1, reset: true },
      text: {
        de: 'Lass die Lampe **durchbrennen** und **überbrücke** danach eine Lampe mit einem Draht.',
        zh: '让灯泡**烧断**，然后用导线把灯泡**短接**。',
        en: 'Let the lamp **burn out** and then **bridge** a lamp with a wire.'
      },
      goal: s => s.seen.includes('z:2') && s.seen.includes('z:3'),
      done: {
        de: 'Durchgebrannt: **12 V**, 0 A. Ohne Strom fällt am Widerstand nichts ab, also liegt die ganze Spannung an der Lücke. Überbrückt: **0 V**, 1 A. Jetzt nimmt der Widerstand alles.\n\nDas sind genau die beiden **Enden der blauen Geraden**. So zeichnet man sie: ein Punkt für „kein Strom“, einer für „keine Spannung“.',
        zh: '烧断：**12 V**，0 A。没有电流，电阻上就没有电压，全部电压都在断口处。短接：**0 V**，1 A。这时电压全在电阻上。\n\n这正是**蓝色直线的两个端点**。画法就是：一个点是“没有电流”，另一个点是“没有电压”。',
        en: 'Burnt out: **12 V**, 0 A. Without current there is no voltage at the resistor, so the whole voltage lies across the gap. Bridged: **0 V**, 1 A. Now the resistor takes everything.\n\nThese are exactly the two **ends of the blue line**. That is how you draw it: one point for “no current”, one for “no voltage”.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fest', R: 24 },
      text: {
        de: '**So löst man solche Aufgaben im Wettbewerb:** 1. Zeichne die gegebene Kurve des Bauteils ab. 2. Markiere auf der U-Achse die Spannung der Quelle und auf der I-Achse Spannung geteilt durch Vorwiderstand. 3. Verbinde beide Punkte. 4. Lies den Schnittpunkt ab und prüfe: Lampe plus Widerstand müssen zusammen die Spannung der Quelle ergeben.\n\n**Gut zu wissen:** Der Vorwiderstand wird warm. Bei 12 Ω verbraucht er genauso viel wie die Lampe, 3 W. Darum ist er nur eine Notlösung.',
        zh: '**竞赛中这样解这类题：** 1. 把给出的元件曲线画下来。2. 在 U 轴上标出电源电压，在 I 轴上标出电压除以串联电阻。3. 连接两点。4. 读出交点并检验：灯泡和电阻的电压加起来必须等于电源电压。\n\n**值得知道：** 串联电阻会发热。12 Ω 时它消耗的功率和灯泡一样多，都是 3 W。所以这只是应急办法。',
        en: '**How to solve such tasks in a competition:** 1. Copy the given curve of the component. 2. Mark the voltage of the source on the U axis and voltage divided by series resistance on the I axis. 3. Join the two points. 4. Read off the intersection and check: lamp plus resistor must together give the voltage of the source.\n\n**Good to know:** the series resistor gets warm. At 12 Ω it uses as much as the lamp, 3 W. So it is only a makeshift solution.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Lampe 4 V / 0,2 A soll an 9 V normal leuchten. Welcher Vorwiderstand passt?',
            zh: '一盏 4 V / 0.2 A 的灯泡要在 9 V 上正常发光。串联多大的电阻？',
            en: 'A lamp of 4 V / 0.2 A is to shine normally on 9 V. Which series resistor fits?'
          },
          options: [{ de: '45 Ω', zh: '45 Ω', en: '45 Ω' }, { de: '25 Ω', zh: '25 Ω', en: '25 Ω' }, { de: '20 Ω', zh: '20 Ω', en: '20 Ω' }],
          answer: 1,
          explain: { de: '(9 V − 4 V) : 0,2 A = 25 Ω.', zh: '(9 V − 4 V) ÷ 0.2 A = 25 Ω。', en: '(9 V − 4 V) : 0.2 A = 25 Ω.' }
        },
        {
          q: {
            de: 'Du vergrößerst den Vorwiderstand, die Quelle bleibt gleich. Wie ändert sich die blaue Gerade?',
            zh: '增大串联电阻，电源不变。蓝色直线怎样变化？',
            en: 'You increase the series resistor, the source stays the same. How does the blue line change?'
          },
          options: [
            { de: 'Sie wird flacher, ihr Ende auf der U-Achse bleibt.', zh: '变得更平，在 U 轴上的端点不动。', en: 'It gets flatter, its end on the U axis stays.' },
            { de: 'Sie verschiebt sich parallel nach rechts.', zh: '向右平移。', en: 'It shifts to the right, staying parallel.' },
            { de: 'Sie wird steiler.', zh: '变得更陡。', en: 'It gets steeper.' }
          ],
          answer: 0,
          explain: {
            de: 'Ohne Strom liegt immer die volle Spannung an, nur der größte Strom sinkt.',
            zh: '没有电流时总是全部电压，只是最大电流变小。',
            en: 'Without current the full voltage is always there, only the largest current falls.'
          }
        },
        {
          q: {
            de: 'Zehn gleiche Lampen leuchten in Reihe an 20 V. Eine brennt durch. Welche Spannung misst ein ideales Voltmeter an ihren Anschlüssen?',
            zh: '十盏相同的灯泡串联在 20 V 上。一盏烧断。理想电压表在它两端测得多少？',
            en: 'Ten identical lamps shine in series on 20 V. One burns out. What voltage does an ideal voltmeter measure at its contacts?'
          },
          options: [{ de: '2 V', zh: '2 V', en: '2 V' }, { de: '0 V', zh: '0 V', en: '0 V' }, { de: '20 V', zh: '20 V', en: '20 V' }],
          answer: 2,
          explain: { de: 'Es fließt kein Strom, an den anderen neun fällt nichts ab.', zh: '没有电流，另外九盏上没有电压。', en: 'No current flows, there is no voltage at the other nine.' }
        },
        {
          q: {
            de: 'Zwei verschiedene Bauteile liegen in Reihe an 12 V. Was ist im Arbeitspunkt für beide **gleich**?',
            zh: '两个不同的元件串联在 12 V 上。在工作点，两者的什么**相同**？',
            en: 'Two different components are in series on 12 V. What is **the same** for both at the operating point?'
          },
          options: [
            { de: 'der Widerstand', zh: '电阻', en: 'the resistance' },
            { de: 'die Spannung', zh: '电压', en: 'the voltage' },
            { de: 'der Strom', zh: '电流', en: 'the current' }
          ],
          answer: 2,
          explain: { de: 'In der Reihe gibt es nur einen Weg für den Strom.', zh: '串联电路中，电流只有一条路。', en: 'In series there is only one path for the current.' }
        }
      ]
    }
  ]
});
