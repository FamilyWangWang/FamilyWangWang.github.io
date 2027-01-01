/* E-C23 · Mit Symmetrie durch den Schaltplan schauen / 用对称性看穿电路 / Seeing through a circuit with symmetry */
Lab.lesson({
  id: 'E-C23',
  requires: [{ src: 'sims/symmetrie3d.js', module: true }],
  sim: () => Sims.symmetrie3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bruecke', m: 10, hide: true, locked: ['m'] },
      text: {
        de: 'Fünf Widerstände von je **10 Ω** an 12 V: zwei oben, zwei unten und einer quer in der **Mitte**. Das ist weder eine reine Reihen- noch eine reine Parallelschaltung. Mit den gewohnten Regeln kommst du nicht weiter.\n\nEin anderer Gedanke hilft: Spiegele die Schaltung an der waagerechten Mittellinie. Oben und unten tauschen die Plätze, und sie sieht genauso aus wie vorher. Was folgt daraus?',
        zh: '五个 **10 Ω** 的电阻接在 12 V 上：上面两个，下面两个，**中间**横跨一个。它既不是单纯的串联，也不是单纯的并联，平常的规则用不上。\n\n换一种想法：沿水平中线把电路翻转过来。上下互换，看上去却和原来一模一样。这说明什么？',
        en: 'Five resistors of **10 Ω** each on 12 V: two at the top, two at the bottom and one across the **middle**. This is neither a pure series nor a pure parallel circuit. The usual rules do not get you any further.\n\nAnother thought helps: mirror the circuit at the horizontal centre line. Top and bottom change places, and it looks just as before. What follows from this?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruecke', m: 10, hide: true, locked: ['m'] },
      text: {
        de: 'Alle fünf Widerstände haben 10 Ω. Welcher Anteil des Gesamtstroms fließt durch den **mittleren**?',
        zh: '五个电阻都是 10 Ω。总电流中有多少流过**中间**那个？',
        en: 'All five resistors have 10 Ω. Which share of the total current flows through the **middle** one?'
      },
      options: [{ de: 'gar nichts', zh: '完全没有', en: 'nothing at all' }, { de: 'ein Drittel', zh: '三分之一', en: 'one third' }, { de: 'die Hälfte', zh: '一半', en: 'half' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bruecke', m: 10, reset: true },
      text: {
        de: 'Ersetze den mittleren Widerstand durch **einen Draht** und nimm ihn dann **ganz heraus**. Beobachte den Gesamtwiderstand.',
        zh: '把中间的电阻换成**一根导线**，再把它**完全拿掉**。观察总电阻。',
        en: 'Replace the middle resistor by **a wire** and then take it **out completely**. Watch the total resistance.'
      },
      goal: s => s.seen.includes('m:0') && s.seen.includes('m:-1'),
      done: {
        de: 'Immer **10 Ω**, und in der Mitte nie ein Strom. Oben und unten sind gleich gebaut, also liegt an beiden Mittelpunkten dieselbe Spannung: 6 V. Ohne Unterschied fließt nichts.\n\nDas ist der ganze Trick: **Punkte mit gleicher Spannung** darf man verbinden oder trennen, ohne dass sich etwas ändert. Übrig bleiben zweimal 20 Ω parallel, also 10 Ω.',
        zh: '始终是 **10 Ω**，中间从来没有电流。上下结构相同，所以两个中点的电压一样：6 V。没有差别，就没有电流。\n\n诀窍就在这里：**电位相同的点**可以连起来，也可以断开，什么都不会改变。剩下的就是两个 20 Ω 并联，即 10 Ω。',
        en: 'Always **10 Ω**, and never a current in the middle. Top and bottom are built the same, so both midpoints have the same voltage: 6 V. Without a difference nothing flows.\n\nThat is the whole trick: **points with equal voltage** may be joined or separated without anything changing. What is left is twice 20 Ω in parallel, that is 10 Ω.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'verh', x: 30, hide: true, locked: ['x'] },
      text: {
        de: 'Nun sind die Widerstände **verschieden**: oben 10 Ω und dann 20 Ω, unten 30 Ω und dann x. Bei welchem **x** fließt in der Mitte kein Strom?',
        zh: '现在电阻**各不相同**：上面先 10 Ω 再 20 Ω，下面先 30 Ω 再 x。**x** 是多少时，中间没有电流？',
        en: 'Now the resistors are **different**: at the top 10 Ω and then 20 Ω, at the bottom 30 Ω and then x. For which **x** does no current flow in the middle?'
      },
      options: [{ de: '40 Ω', zh: '40 Ω', en: '40 Ω' }, { de: '60 Ω', zh: '60 Ω', en: '60 Ω' }, { de: '20 Ω', zh: '20 Ω', en: '20 Ω' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'verh', x: 30, reset: true },
      text: {
        de: 'Verschiebe x, bis der Strom in der Mitte **null** ist. Achte darauf, wie der rote Pfeil die Richtung wechselt.',
        zh: '调节 x，直到中间的电流为**零**。注意红色箭头怎样改变方向。',
        en: 'Shift x until the current in the middle is **zero**. Watch how the red arrow changes direction.'
      },
      goal: s => s.seen.includes('x:60'),
      done: {
        de: '**60 Ω.** Oben teilen sich die 12 V im Verhältnis 10 : 20, unten im Verhältnis 30 : 60. Beide Male ist es 1 : 2, also liegen beide Mittelpunkte auf 8 V.\n\nDie Spiegelsymmetrie ist weg, aber gleiche Spannung genügt. So misst man auch sehr genau: Kennst du drei Widerstände und stellst auf null ab, verrät das **Verhältnis** den vierten. Das ist die Brückenschaltung von Wheatstone.',
        zh: '**60 Ω。** 上面 12 V 按 10 : 20 分配，下面按 30 : 60 分配。两边都是 1 : 2，所以两个中点都是 8 V。\n\n镜像对称没有了，但电位相同就够了。这也是很精确的测量方法：已知三个电阻，把电流调到零，由**比例**就得出第四个。这就是惠斯通电桥。',
        en: '**60 Ω.** At the top the 12 V divide in the ratio 10 : 20, at the bottom in the ratio 30 : 60. Both times it is 1 : 2, so both midpoints are at 8 V.\n\nThe mirror symmetry is gone, but equal voltage is enough. This is also a very accurate way to measure: if you know three resistors and adjust to zero, the **ratio** reveals the fourth. This is the Wheatstone bridge.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', p: 0, hide: true, locked: ['p'] },
      text: {
        de: 'Zwölf Widerstände von je **12 Ω** bilden die Kanten eines **Würfels**. Der Strom geht an einer Ecke hinein und an der **gegenüberliegenden** Ecke, quer durch den Würfel, hinaus. Wie groß ist der Gesamtwiderstand?',
        zh: '十二个 **12 Ω** 的电阻构成**立方体**的棱。电流从一个顶点流入，从穿过立方体中心**相对的**顶点流出。总电阻是多少？',
        en: 'Twelve resistors of **12 Ω** each form the edges of a **cube**. The current enters at one corner and leaves at the **opposite** corner, diagonally through the cube. What is the total resistance?'
      },
      options: [{ de: '36 Ω', zh: '36 Ω', en: '36 Ω' }, { de: '4 Ω', zh: '4 Ω', en: '4 Ω' }, { de: '10 Ω', zh: '10 Ω', en: '10 Ω' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', p: 0, reset: true },
      text: {
        de: 'Schließe die Quelle nun auch **quer über eine Fläche** und an **benachbarten Ecken** an.',
        zh: '再把电源接到**一个面对角的**两顶点，以及**相邻的**两顶点。',
        en: 'Now also connect the source **across a face** and to **neighbouring corners**.'
      },
      goal: s => s.seen.includes('p:1') && s.seen.includes('p:2'),
      done: {
        de: 'Quer durch: **10 Ω**, über die Fläche 9 Ω, an einer Kante 7 Ω.\n\nQuer durch den Würfel sehen die drei Kanten am Eingang gleich aus: Jede bekommt ein **Drittel** des Stroms. An den nächsten Ecken teilt er sich in zwei, also **Sechstel**. Am Ausgang sind es wieder Drittel. Folge einem Weg: 12 Ω · (1/3 + 1/6 + 1/3) = 10 Ω.',
        zh: '穿过立方体：**10 Ω**；面对角：9 Ω；一条棱两端：7 Ω。\n\n穿过立方体时，入口处的三条棱完全一样：各得电流的**三分之一**。到下一个顶点又一分为二，就是**六分之一**。出口处又是三分之一。沿一条路走：12 Ω ×（1/3 + 1/6 + 1/3）= 10 Ω。',
        en: 'Through the cube: **10 Ω**, across the face 9 Ω, at one edge 7 Ω.\n\nThrough the cube the three edges at the entrance look the same: each gets a **third** of the current. At the next corners it splits in two, so **sixths**. At the exit it is thirds again. Follow one path: 12 Ω · (1/3 + 1/6 + 1/3) = 10 Ω.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wuerfel', p: 0 },
      text: {
        de: '**So löst man solche Aufgaben im Wettbewerb:** 1. Suche eine Spiegelung oder Drehung, bei der die Schaltung **samt Anschlüssen** gleich aussieht. 2. Punkte, die dabei die Plätze tauschen, haben gleiche Spannung. 3. Verbinde sie in Gedanken zu einem Punkt oder lass Verbindungen zwischen ihnen weg. 4. Zeichne neu. Jetzt siehst du nur noch Reihe und parallel.\n\n**Vorsicht:** Auch die Anschlüsse müssen zur Symmetrie passen. Beim Würfel gibt es deshalb drei verschiedene Ergebnisse.',
        zh: '**竞赛中这样解这类题：** 1. 找一个翻转或旋转，使电路**连同接线端**看上去不变。2. 在这个过程中互换位置的点，电位相同。3. 想象把它们并成一点，或者去掉它们之间的连线。4. 重新画图，这时只剩下串联和并联。\n\n**小心：** 接线端也必须符合对称性。所以立方体才有三种不同的结果。',
        en: '**How to solve such tasks in a competition:** 1. Look for a reflection or rotation under which the circuit **including its connections** looks the same. 2. Points that change places in this have equal voltage. 3. In your mind, join them to one point or leave out connections between them. 4. Draw it again. Now you see only series and parallel.\n\n**Careful:** the connections must fit the symmetry too. That is why there are three different results for the cube.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In der Brücke sind alle vier äußeren Widerstände 50 Ω, der mittlere hat 7 Ω. Wie groß ist der Gesamtwiderstand?',
            zh: '电桥中四个外侧电阻都是 50 Ω，中间的是 7 Ω。总电阻是多少？',
            en: 'In the bridge all four outer resistors are 50 Ω, the middle one has 7 Ω. What is the total resistance?'
          },
          options: [{ de: '57 Ω', zh: '57 Ω', en: '57 Ω' }, { de: '50 Ω', zh: '50 Ω', en: '50 Ω' }, { de: '25 Ω', zh: '25 Ω', en: '25 Ω' }],
          answer: 1,
          explain: {
            de: 'Die Mitte ist stromlos. Zweimal 100 Ω parallel sind 50 Ω.',
            zh: '中间没有电流。两个 100 Ω 并联是 50 Ω。',
            en: 'The middle carries no current. Twice 100 Ω in parallel is 50 Ω.'
          }
        },
        {
          q: {
            de: 'Oben liegen 5 Ω und dann 15 Ω, unten 20 Ω und dann x. In der Mitte fließt kein Strom. Wie groß ist x?',
            zh: '上面先 5 Ω 再 15 Ω，下面先 20 Ω 再 x。中间没有电流。x 是多少？',
            en: 'At the top there are 5 Ω and then 15 Ω, at the bottom 20 Ω and then x. No current flows in the middle. What is x?'
          },
          options: [{ de: '60 Ω', zh: '60 Ω', en: '60 Ω' }, { de: '30 Ω', zh: '30 Ω', en: '30 Ω' }, { de: '15 Ω', zh: '15 Ω', en: '15 Ω' }],
          answer: 0,
          explain: { de: '5 : 15 ist 1 : 3, also 20 : 60.', zh: '5 : 15 就是 1 : 3，所以是 20 : 60。', en: '5 : 15 is 1 : 3, so 20 : 60.' }
        },
        {
          q: {
            de: 'Zwei Punkte einer Schaltung haben dieselbe Spannung gegen den Minuspol. Du verbindest sie mit einem idealen Draht. Was passiert?',
            zh: '电路中两点对负极的电压相同。你用理想导线把它们连起来。会发生什么？',
            en: 'Two points of a circuit have the same voltage against the negative pole. You connect them with an ideal wire. What happens?'
          },
          options: [
            { de: 'Es gibt einen Kurzschluss.', zh: '发生短路。', en: 'There is a short circuit.' },
            { de: 'Der Gesamtwiderstand sinkt.', zh: '总电阻变小。', en: 'The total resistance falls.' },
            { de: 'An den Strömen in den Bauteilen ändert sich nichts.', zh: '各元件中的电流都不变。', en: 'Nothing changes in the currents in the components.' }
          ],
          answer: 2,
          explain: { de: 'Ohne Spannungsunterschied fließt durch den Draht nichts.', zh: '没有电压差，导线中就没有电流。', en: 'Without a voltage difference nothing flows through the wire.' }
        },
        {
          q: {
            de: 'Strom fließt quer durch den Widerstandswürfel, von Ecke zu gegenüberliegender Ecke, insgesamt 6 A. Alle Kanten sind gleich. Wie viel fließt durch eine Kante am Eingang?',
            zh: '电流从一个顶点流入电阻立方体，从相对的顶点流出，共 6 A。所有棱都相同。入口处一条棱中的电流是多少？',
            en: 'Current flows diagonally through the resistor cube, from corner to opposite corner, 6 A in total. All edges are equal. How much flows through one edge at the entrance?'
          },
          options: [{ de: '1 A', zh: '1 A', en: '1 A' }, { de: '2 A', zh: '2 A', en: '2 A' }, { de: '0,5 A', zh: '0.5 A', en: '0.5 A' }],
          answer: 1,
          explain: { de: 'Drei gleichwertige Kanten: 6 A : 3.', zh: '三条等价的棱：6 A ÷ 3。', en: 'Three equivalent edges: 6 A : 3.' }
        }
      ]
    }
  ]
});
