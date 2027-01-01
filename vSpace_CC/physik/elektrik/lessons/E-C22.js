/* E-C22 · Sieben Drähte, ein Seil: die Hochspannungsleitung / 七根线拧成一根：高压电缆 / Seven strands, one cable: the power line */
Lab.lesson({
  id: 'E-C22',
  requires: [{ src: 'sims/siebendraht3d.js', module: true }],
  sim: () => Sims.siebendraht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'riss', n: 7, locked: ['n'] },
      text: {
        de: 'Das Seil einer Hochspannungsleitung ist kein dicker Draht, sondern ein Bündel. Unser Modellseil hat **sieben gleiche Drähte** aus Aluminium. Jeder hat 0,7 Ω je Kilometer. Sie sind nur an den Enden des Seils verbunden, also **parallel** geschaltet.\n\nDurch das ganze Seil fließen immer 700 A. Wir rechnen wie bei Gleichstrom. Je wärmer ein Draht wird, desto röter ist er gezeichnet.',
        zh: '高压线的电缆不是一根粗线，而是一束。模型电缆由**七根相同的**铝线组成，每根每千米 0.7 Ω。它们只在电缆两端相连，也就是**并联**。\n\n整根电缆始终通过 700 A。我们按直流电计算。导线越热，画得越红。',
        en: 'The cable of a high-voltage line is not one thick wire but a bundle. Our model cable has **seven identical strands** of aluminium. Each has 0.7 Ω per kilometre. They are joined only at the ends of the cable, so they are connected in **parallel**.\n\n700 A always flow through the whole cable. We calculate as for direct current. The hotter a strand gets, the redder it is drawn.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'riss', n: 6, hide: true, locked: ['n'] },
      text: {
        de: 'Ein Draht **reißt** ganz durch. Durch das Seil fließen weiter 700 A. Welcher Strom fließt nun durch jeden der sechs heilen Drähte?',
        zh: '有一根导线完全**断开**。电缆中仍通过 700 A。现在六根完好的导线每根通过多大的电流？',
        en: 'One strand **breaks** completely. 700 A still flow through the cable. Which current now flows through each of the six intact strands?'
      },
      options: [{ de: 'etwa 117 A', zh: '约 117 A', en: 'about 117 A' }, { de: '100 A', zh: '100 A', en: '100 A' }, { de: '200 A', zh: '200 A', en: '200 A' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'riss', n: 7, reset: true },
      text: {
        de: 'Lass erst **einen** Draht reißen, dann so viele, dass nur noch **einer** übrig ist.',
        zh: '先让**一根**断开，再继续断到只剩**一根**。',
        en: 'First let **one** strand break, then so many that only **one** is left.'
      },
      goal: s => s.seen.includes('n:6') && s.seen.includes('n:1'),
      done: {
        de: 'Sieben heile Drähte: 0,1 Ω/km und 100 A je Draht. Sechs: 0,117 Ω/km und 117 A. Einer allein: 0,7 Ω/km und 700 A.\n\nDie Wärme in jedem Draht wächst mit dem **Quadrat** des Stroms. Bei sechs Drähten ist es schon das 1,36-Fache je Draht, beim letzten das 49-Fache. So kann ein einziger Riss die nächsten nach sich ziehen.',
        zh: '七根完好：0.1 Ω/km，每根 100 A。六根：0.117 Ω/km，117 A。只剩一根：0.7 Ω/km，700 A。\n\n每根线的发热随电流的**平方**增长。六根时每根已是原来的 1.36 倍，最后一根则是 49 倍。所以一根断开，可能引起其它的接连断开。',
        en: 'Seven intact strands: 0.1 Ω/km and 100 A per strand. Six: 0.117 Ω/km and 117 A. One alone: 0.7 Ω/km and 700 A.\n\nThe heat in each strand grows with the **square** of the current. With six strands it is already 1.36 times as much per strand, with the last one 49 times. So a single break can lead to the next ones.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stahl', k: 1, hide: true, locked: ['k'] },
      text: {
        de: 'In echten Seilen ist der mittlere Draht oft aus **Stahl**, damit das Seil nicht reißt. Im Modell hat er den **sechsfachen** Widerstand eines Aluminiumdrahts. Wie viel des Stroms fließt durch ihn?',
        zh: '真实的电缆中，中间那根常用**钢**，使电缆不易拉断。在模型中，它的电阻是一根铝线的**六倍**。它通过电流的多少？',
        en: 'In real cables the middle strand is often made of **steel** so that the cable does not tear. In the model it has **six times** the resistance of an aluminium strand. How much of the current flows through it?'
      },
      options: [{ de: 'etwa 14 %', zh: '约 14%', en: 'about 14%' }, { de: 'etwa 3 %', zh: '约 3%', en: 'about 3%' }, { de: 'gar keiner', zh: '完全没有', en: 'none at all' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stahl', k: 0, reset: true },
      text: {
        de: 'Tausche den mittleren Draht gegen **Stahl**. Was ändert sich am Widerstand des Seils?',
        zh: '把中间的导线换成**钢**。电缆的电阻有什么变化？',
        en: 'Replace the middle strand with **steel**. What changes in the resistance of the cable?'
      },
      goal: s => s.seen.includes('k:1'),
      done: {
        de: 'Nur 2,7 % gehen durch den Stahl, 19 A. An allen Drähten liegt dieselbe Spannung, also fließt durch den sechsfachen Widerstand ein **Sechstel** des Stroms. Zählt man in Sechsteln, sind es 6 · 6 + 1 = 37 Teile, und der Stahl bekommt einen davon.\n\nDer Widerstand steigt von 0,1 auf 0,114 Ω/km. Der Stahl trägt das Gewicht, das Aluminium trägt den Strom.',
        zh: '只有 2.7%，即 19 A，通过钢线。所有导线两端电压相同，电阻是六倍的，电流就是**六分之一**。以六分之一为一份，共有 6 × 6 + 1 = 37 份，钢线得到其中一份。\n\n电缆的电阻从 0.1 增加到 0.114 Ω/km。钢承担重量，铝承担电流。',
        en: 'Only 2.7% go through the steel, 19 A. The same voltage lies across all strands, so a **sixth** of the current flows through six times the resistance. Counting in sixths there are 6 · 6 + 1 = 37 parts, and the steel gets one of them.\n\nThe resistance rises from 0.1 to 0.114 Ω/km. The steel carries the weight, the aluminium carries the current.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vogel', d: 5, b: 0, hide: true, locked: ['d', 'b'] },
      text: {
        de: 'Ein Vogel sitzt auf dem Seil mit sieben Aluminiumdrähten. Seine Füße sind **5 cm** auseinander, sonst berührt er nichts. Im Seil fließen 700 A, und zum Nachbarseil herrschen 110 000 V. Welche Spannung liegt zwischen seinen **Füßen**?',
        zh: '一只鸟站在有七根铝线的电缆上，两脚相距 **5 cm**，不碰别的东西。电缆中通过 700 A，与相邻电缆之间的电压是 110 000 V。它**两脚之间**的电压是多少？',
        en: 'A bird sits on the cable with seven aluminium strands. Its feet are **5 cm** apart, and it touches nothing else. 700 A flow in the cable, and there are 110,000 V to the neighbouring cable. What voltage lies between its **feet**?'
      },
      options: [
        { de: 'etwa 110 000 V', zh: '约 110 000 V', en: 'about 110,000 V' },
        { de: 'etwa 7 V', zh: '约 7 V', en: 'about 7 V' },
        { de: 'wenige Tausendstel Volt', zh: '千分之几伏', en: 'a few thousandths of a volt' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'vogel', d: 5, b: 0, reset: true },
      text: {
        de: 'Stelle die Füße **50 cm** auseinander, wie bei einem riesigen Vogel. Lass ihn dann das **Nachbarseil** berühren.',
        zh: '把两脚距离调到 **50 cm**，像一只巨鸟。然后让它碰到**相邻的电缆**。',
        en: 'Put the feet **50 cm** apart, as with a giant bird. Then let it touch the **neighbouring cable**.'
      },
      goal: s => s.seen.includes('d:50') && s.seen.includes('b:1'),
      done: {
        de: '3,5 mV bei 5 cm, 35 mV bei 50 cm: viel weniger als eine Batterie. Das kurze Stück Seil zwischen den Füßen hat fast keinen Widerstand, also fällt dort fast keine Spannung ab.\n\nBerührt der Vogel zugleich das Nachbarseil, liegen **110 000 V** an ihm. Das ist tödlich. Gefährlich ist nicht das hohe Potenzial allein, sondern der **Unterschied** zwischen zwei Berührungsstellen. Halte selbst immer großen Abstand: Bei Hochspannung springt ein Funke auch ohne Berührung über.',
        zh: '5 cm 时 3.5 mV，50 cm 时 35 mV：远小于一节电池。两脚之间那一小段电缆几乎没有电阻，所以几乎没有电压。\n\n如果鸟同时碰到相邻的电缆，它身上就有 **110 000 V**，这是致命的。危险的不只是电位高，而是两个接触点之间的**差**。你自己一定要远离：高压时，不接触也会跳火花。',
        en: '3.5 mV at 5 cm, 35 mV at 50 cm: much less than a battery. The short piece of cable between the feet has almost no resistance, so there is almost no voltage across it.\n\nIf the bird touches the neighbouring cable at the same time, **110,000 V** lie across it. That is deadly. What is dangerous is not the high potential alone but the **difference** between two points of contact. Always keep a large distance yourself: at high voltage a spark jumps across even without touching.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stahl', k: 1 },
      text: {
        de: '**So löst man solche Aufgaben im Wettbewerb:** 1. Parallel heißt: **gleiche Spannung** an jedem Zweig. 2. Zähle den Strom in Teilen: Wer den sechsfachen Widerstand hat, bekommt ein Sechstel. 3. Addiere alle Teile, dann kennst du jeden Anteil. 4. Gesamtwiderstand = Spannung durch Gesamtstrom.\n\n**Gut zu wissen:** Zweige mit kleinerem Widerstand senken den Gesamtwiderstand stärker. Aber auch ein schlechter Leiter daneben macht ihn immer noch ein bisschen kleiner, nie größer.',
        zh: '**竞赛中这样解这类题：** 1. 并联意味着每条支路**电压相同**。2. 用“份”来数电流：电阻是六倍的，得到六分之一。3. 把各份相加，就知道每条支路所占的比例。4. 总电阻 = 电压 ÷ 总电流。\n\n**值得知道：** 电阻越小的支路，使总电阻降得越多。但并上一根不良导体，总电阻也还是会小一点点，绝不会变大。',
        en: '**How to solve such tasks in a competition:** 1. Parallel means: **the same voltage** across each branch. 2. Count the current in parts: whoever has six times the resistance gets a sixth. 3. Add up all parts, then you know each share. 4. Total resistance = voltage divided by total current.\n\n**Good to know:** branches with smaller resistance lower the total resistance more. But even a poor conductor alongside makes it a little smaller, never larger.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Fünf gleiche Drähte von je 2 Ω liegen parallel. Wie groß ist der Gesamtwiderstand?',
            zh: '五根相同的导线，每根 2 Ω，并联。总电阻是多少？',
            en: 'Five identical wires of 2 Ω each are in parallel. What is the total resistance?'
          },
          options: [{ de: '10 Ω', zh: '10 Ω', en: '10 Ω' }, { de: '2,5 Ω', zh: '2.5 Ω', en: '2.5 Ω' }, { de: '0,4 Ω', zh: '0.4 Ω', en: '0.4 Ω' }],
          answer: 2,
          explain: {
            de: 'Fünffacher Querschnitt, ein Fünftel des Widerstands: 2 Ω : 5.',
            zh: '截面积是五倍，电阻是五分之一：2 Ω ÷ 5。',
            en: 'Five times the cross-section, a fifth of the resistance: 2 Ω : 5.'
          }
        },
        {
          q: {
            de: 'Ein Draht mit 3 Ω und einer mit 6 Ω liegen parallel. Zusammen fließen 9 A. Wie viel fließt durch den mit 6 Ω?',
            zh: '3 Ω 和 6 Ω 的两根导线并联，总电流 9 A。6 Ω 那根通过多少？',
            en: 'A wire of 3 Ω and one of 6 Ω are in parallel. Together 9 A flow. How much flows through the one with 6 Ω?'
          },
          options: [{ de: '3 A', zh: '3 A', en: '3 A' }, { de: '6 A', zh: '6 A', en: '6 A' }, { de: '4,5 A', zh: '4.5 A', en: '4.5 A' }],
          answer: 0,
          explain: { de: 'Doppelter Widerstand, halber Strom: 6 A und 3 A.', zh: '电阻两倍，电流一半：6 A 和 3 A。', en: 'Twice the resistance, half the current: 6 A and 3 A.' }
        },
        {
          q: {
            de: 'Im Modellseil sind drei der sieben gleichen Drähte gerissen, es fließen weiter 700 A. Wie viel Strom führt ein heiler Draht?',
            zh: '模型电缆的七根相同导线断了三根，仍通过 700 A。每根完好的导线通过多少？',
            en: 'In the model cable three of the seven identical strands are broken, 700 A still flow. How much current does an intact strand carry?'
          },
          options: [{ de: '100 A', zh: '100 A', en: '100 A' }, { de: '175 A', zh: '175 A', en: '175 A' }, { de: '233 A', zh: '233 A', en: '233 A' }],
          answer: 1,
          explain: { de: 'Vier heile Drähte: 700 A : 4 = 175 A.', zh: '四根完好：700 A ÷ 4 = 175 A。', en: 'Four intact strands: 700 A : 4 = 175 A.' }
        },
        {
          q: { de: 'Warum geschieht dem Vogel auf einem einzelnen Seil nichts?', zh: '为什么只站在一根电缆上的鸟没事？', en: 'Why does nothing happen to the bird on a single cable?' },
          options: [
            { de: 'Zwischen seinen Füßen liegt fast keine Spannung.', zh: '它两脚之间几乎没有电压。', en: 'There is almost no voltage between its feet.' },
            { de: 'Das Seil ist mit Gummi isoliert.', zh: '电缆包着橡胶绝缘层。', en: 'The cable is insulated with rubber.' },
            { de: 'Vögel leiten keinen Strom.', zh: '鸟不导电。', en: 'Birds do not conduct electricity.' }
          ],
          answer: 0,
          explain: {
            de: 'Freileitungsseile sind meist blank, und Vögel leiten durchaus.',
            zh: '架空电缆通常是裸露的，而鸟其实是导电的。',
            en: 'Overhead cables are usually bare, and birds do conduct.'
          }
        }
      ]
    }
  ]
});
