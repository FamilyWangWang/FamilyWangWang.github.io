/* E-A01 · Der einfache Stromkreis / 简单电路 / The simple circuit */
Lab.lesson({
  id: 'E-A01',
  requires: ['sims/circuit.js', { src: 'sims/circuit3d.js', module: true }],
  sim: () => Sims.circuit3d({ mode: 'series', n: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'series', n: 1, present: [true, true, true], closed: false, meters: false, locked: ['mode', 'n', 'meters', 'bulbs', 'switch'] },
      text: {
        de: 'Damit eine [[lampe]] leuchtet, braucht sie eine Spannungsquelle – hier ein Netzgerät, sonst oft eine [[batterie]]. Jede Quelle hat zwei Anschlüsse: den [[pluspol]] (+, rot) und den [[minuspol]] (−, blau).\n\nAuf der Steckplatte sind die Quelle, ein [[schalter]] und eine Lampe durch Kabel verbunden; jedes Kabel ist eine [[leitung]]. Unter dem 3D-Bild siehst du dieselbe Anordnung als Zeichnung.',
        zh: '[[lampe]]要发光，需要一个电源——这里是学生电源，平时也常用[[batterie]]。每个电源都有两个接线柱：[[pluspol]]（+，红色）和[[minuspol]]（−，蓝色）。\n\n插接板上，电源、一个[[schalter]]和一个灯泡用[[leitung]]连在一起。3D 画面下方是同样的电路图。',
        en: 'For a [[lampe]] to shine it needs a power source – here a power supply, often a [[batterie]]. Every source has two terminals: the [[pluspol]] (+, red) and the [[minuspol]] (−, blue).\n\nOn the plug-in board the source, a [[schalter]] and a bulb are joined by [[leitung]]s. Below the 3D view you see the same set-up as a drawing.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der Schalter ist offen. Leuchtet die Lampe?',
        zh: '开关是断开的。灯泡会亮吗？',
        en: 'The switch is open. Does the bulb light up?'
      },
      options: [
        { de: 'Nein – der Weg für den Strom ist unterbrochen.', zh: '不会——电流的通路断开了。', en: 'No – the path for the current is broken.' },
        { de: 'Ja, ein bisschen.', zh: '会，稍微亮一点。', en: 'Yes, a little.' },
        { de: 'Ja, ganz hell.', zh: '会，非常亮。', en: 'Yes, very brightly.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: '**Schließe den Schalter**: Klicke auf ihn (im 3D-Bild oder in der Zeichnung). Beobachte die Lampe und die blauen Punkte.',
        zh: '**合上开关**：点击开关（在 3D 画面或电路图中都可以）。观察灯泡和蓝色的小点。',
        en: '**Close the switch**: click it (in the 3D view or in the drawing). Watch the bulb and the blue dots.'
      },
      goal: s => s.closed && s.present[0],
      done: {
        de: 'Die Lampe leuchtet! Jetzt ist der [[stromkreis]] **geschlossen**: Vom Pluspol führt ein lückenloser Weg durch Schalter und Lampe zurück zum Minuspol. Die Punkte zeigen, wie der Strom fließt.',
        zh: '灯泡亮了！现在[[stromkreis]]**闭合**了：从正极出发，经过开关和灯泡回到负极，有一条没有断开的通路。小点表示电流的流动。',
        en: 'The bulb lights up! Now the [[stromkreis]] is **closed**: from the positive terminal there is an unbroken path through the switch and the bulb back to the negative terminal. The dots show the current flowing.'
      }
    },
    {
      type: 'predict',
      sim: { closed: true, locked: ['mode', 'n', 'meters', 'bulbs', 'switch'] },
      text: {
        de: 'Der Schalter bleibt geschlossen, aber jemand dreht die **Lampe aus der Fassung**. Was passiert?',
        zh: '开关保持闭合，但有人把**灯泡从灯座上拧下来**了。会发生什么？',
        en: 'The switch stays closed, but someone **unscrews the bulb** from its holder. What happens?'
      },
      options: [
        { de: 'Es fließt kein Strom mehr – der Kreis ist offen.', zh: '电流停止——电路断开了。', en: 'No current flows any more – the circuit is open.' },
        { de: 'Der Strom fließt weiter durch die leere Fassung.', zh: '电流继续流过空灯座。', en: 'The current keeps flowing through the empty holder.' },
        { de: 'Der Strom wird stärker.', zh: '电流变得更大。', en: 'The current gets stronger.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'meters', 'switch'] },
      text: {
        de: 'Probiere es: Klicke auf die Lampe, um sie herauszudrehen.',
        zh: '试一试：点击灯泡，把它拧下来。',
        en: 'Try it: click the bulb to unscrew it.'
      },
      goal: s => s.closed && !s.present[0],
      done: {
        de: 'Die Punkte stehen still: Ohne Lampe ist der Weg unterbrochen, der Stromkreis ist **offen** – genau wie beim offenen Schalter. Ein Schalter macht also nichts anderes, als den Stromkreis zu öffnen und zu schließen.',
        zh: '小点不动了：没有灯泡，通路就断了，电路是**断开**的——和开关断开时一样。所以开关的作用就是把电路接通或断开。',
        en: 'The dots stand still: without the bulb the path is broken, the circuit is **open** – just like with the switch open. So a switch does nothing but open and close the circuit.'
      }
    },
    {
      type: 'explain',
      sim: { present: [true, true, true], locked: ['mode', 'n', 'meters'] },
      text: {
        de: '**Vorsicht!** Mit Batterien und Netzgeräten bis 24 V darf man im Unterricht experimentieren. Die **Steckdose** dagegen liefert 230 V – das ist **lebensgefährlich**. Niemals selbst etwas in eine Steckdose stecken außer den richtigen Steckern!\n\nAuch eine Batterie darf man nie direkt mit einem Draht von + nach − verbinden (Kurzschluss): Der Draht wird heiß, die Batterie wird zerstört.',
        zh: '**注意！** 在课堂上可以用电池和 24 V 以下的学生电源做实验。而**插座**的电压是 230 V——这会**危及生命**。除了合适的插头，绝对不要把任何东西插进插座！\n\n也绝不能用一根导线直接把电池的 + 和 − 连起来（短路）：导线会变得很烫，电池会被损坏。',
        en: '**Careful!** At school you may experiment with batteries and power supplies up to 24 V. The **mains socket**, however, delivers 230 V – that is **life-threatening**. Never put anything into a socket except the proper plugs!\n\nNever connect a battery\'s + and − directly with a wire either (short circuit): the wire gets hot and the battery is destroyed.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'meters'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein einfacher [[stromkreis]] besteht aus Spannungsquelle, Schalter, Lampe und den Kabeln dazwischen; jedes davon ist eine [[leitung]].</li><li>Die Lampe leuchtet nur, wenn der Stromkreis **geschlossen** ist: ein lückenloser Weg vom [[pluspol]] zum [[minuspol]].</li><li>Ist der Weg irgendwo unterbrochen (offener Schalter, herausgedrehte Lampe), fließt kein Strom.</li><li>Nie an der Steckdose experimentieren!</li></ul>\n\nDu kannst jetzt auch eine zweite oder dritte Lampe dazunehmen.',
        zh: '**小结**\n\n<ul><li>简单的[[stromkreis]]由电源、开关、灯泡和连接它们的[[leitung]]组成。</li><li>只有电路**闭合**时灯泡才亮：从[[pluspol]]到[[minuspol]]有一条没有断开的通路。</li><li>只要通路在某处断开（开关断开、灯泡被拧下），就没有电流。</li><li>绝对不要用插座做实验！</li></ul>\n\n现在你也可以再加上第二个或第三个灯泡试试。',
        en: '**Summary**\n\n<ul><li>A simple [[stromkreis]] consists of a power source, a switch, a bulb and the connecting wires; each of them is a [[leitung]].</li><li>The bulb only shines when the circuit is **closed**: an unbroken path from the [[pluspol]] to the [[minuspol]].</li><li>If the path is broken anywhere (open switch, unscrewed bulb), no current flows.</li><li>Never experiment with the mains socket!</li></ul>\n\nYou can now add a second or third bulb, too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann leuchtet eine Lampe im Stromkreis?', zh: '电路中的灯泡什么时候会亮？', en: 'When does a bulb in a circuit light up?' },
          options: [{ de: 'Wenn der Stromkreis geschlossen ist', zh: '电路闭合时', en: 'When the circuit is closed' }, { de: 'Wenn der Schalter offen ist', zh: '开关断开时', en: 'When the switch is open' }, { de: 'Immer, wenn eine Batterie in der Nähe ist', zh: '只要附近有电池就亮', en: 'Whenever a battery is nearby' }],
          answer: 0
        },
        {
          q: { de: 'Was macht ein Schalter?', zh: '开关的作用是什么？', en: 'What does a switch do?' },
          options: [{ de: 'Er schließt oder unterbricht den Stromkreis.', zh: '接通或断开电路。', en: 'It closes or breaks the circuit.' }, { de: 'Er erzeugt den Strom.', zh: '产生电流。', en: 'It makes the current.' }, { de: 'Er macht die Lampe heller.', zh: '让灯泡更亮。', en: 'It makes the bulb brighter.' }],
          answer: 0
        },
        {
          q: { de: 'Womit darfst du nicht experimentieren?', zh: '不能用什么做实验？', en: 'What must you not experiment with?' },
          options: [{ de: 'Mit der Steckdose (230 V)', zh: '插座（230 V）', en: 'The mains socket (230 V)' }, { de: 'Mit einer 4,5-V-Batterie', zh: '4.5 V 的电池', en: 'A 4.5 V battery' }, { de: 'Mit einem Netzgerät 6 V', zh: '6 V 的学生电源', en: 'A 6 V power supply' }],
          answer: 0
        }
      ]
    }
  ]
});
