/* E-C20 · Zwei Lampen, zwei Schalter, nur zwei Drähte / 两盏灯、两个开关，却只有两根线 / Two lamps, two switches, only two wires */
Lab.lesson({
  id: 'E-C20',
  requires: [{ src: 'sims/dioden3d.js', module: true }],
  sim: () => Sims.dioden3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schalt', a: 0, b: 0, locked: ['a', 'b'] },
      text: {
        de: 'Zwei Lampen im Gartenhaus sollen vom Wohnhaus aus **einzeln** geschaltet werden. Dazwischen liegen aber nur **zwei Drähte**, gerade genug für einen einzigen Stromkreis. Unmöglich?\n\nMit **Wechselspannung** und vier **Dioden** geht es. Eine Diode lässt Strom nur in eine Richtung durch, im Schaltplan dorthin, wohin das Dreieck zeigt. Wir rechnen mit idealen Dioden und einer ungefährlichen Spannung von 12 V. Der Strom im Diagramm wechselt in 0,04 s zweimal hin und her.',
        zh: '花园小屋里的两盏灯，要从住房里**分别**开关。可是中间只有**两根导线**，刚够一个电路用。不可能吗？\n\n用**交流电**和四只**二极管**就行。二极管只让电流朝一个方向通过，在电路图中就是三角形所指的方向。我们用理想二极管和安全的 12 V 电压来计算。图中的电流在 0.04 s 内来回变化两次。',
        en: 'Two lamps in the garden shed are to be switched **separately** from the house. But there are only **two wires** in between, just enough for a single circuit. Impossible?\n\nWith **alternating voltage** and four **diodes** it works. A diode lets current through in one direction only, in the circuit diagram the way the triangle points. We calculate with ideal diodes and a harmless voltage of 12 V. The current in the diagram goes back and forth twice in 0.04 s.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schalt', a: 1, b: 0, hide: true, locked: ['a', 'b'] },
      text: {
        de: 'Nur **Schalter 1** ist geschlossen. Seine Diode zeigt zu den Lampen hin. Welche Lampe leuchtet?',
        zh: '只有**开关 1** 合上。它的二极管指向灯的方向。哪盏灯亮？',
        en: 'Only **switch 1** is closed. Its diode points towards the lamps. Which lamp lights?'
      },
      options: [{ de: 'beide', zh: '两盏都亮', en: 'both' }, { de: 'nur Lampe 1', zh: '只有灯 1', en: 'only lamp 1' }, { de: 'nur Lampe 2', zh: '只有灯 2', en: 'only lamp 2' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schalt', a: 1, b: 0, reset: true },
      text: { de: 'Lass **nur Lampe 2** leuchten und danach **beide**.', zh: '先让**只有灯 2** 亮，再让**两盏都**亮。', en: 'Let **only lamp 2** light and then **both**.' },
      goal: s => s.seen.includes('schalt:01') && s.seen.includes('schalt:11'),
      done: {
        de: 'Wechselstrom fließt 50-mal pro Sekunde hin und 50-mal zurück. Schalter 1 lässt nur die **Hinwege** in die Leitung, Schalter 2 nur die **Rückwege**. Am anderen Ende sortieren die Dioden wieder: Lampe 1 nimmt die Hinwege, Lampe 2 die Rückwege.\n\nZwei Nachrichten teilen sich also dieselbe Leitung.',
        zh: '交流电每秒向前流 50 次，向回流 50 次。开关 1 只让**向前**的部分进入导线，开关 2 只让**向回**的部分进入。在另一端，二极管又把它们分开：灯 1 取向前的，灯 2 取向回的。\n\n就这样，两条信息共用同一条线路。',
        en: 'Alternating current flows forwards 50 times a second and back 50 times. Switch 1 lets only the **forward** parts into the line, switch 2 only the **return** parts. At the other end the diodes sort them again: lamp 1 takes the forward parts, lamp 2 the return parts.\n\nSo two messages share the same line.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ohne', a: 1, b: 0, hide: true, locked: ['a', 'b'] },
      text: {
        de: 'Jemand hat die beiden Dioden **an den Lampen** vergessen, die an den Schaltern sind noch da. Nur Schalter 1 ist geschlossen. Was passiert?',
        zh: '有人忘了装**灯旁边**的两只二极管，开关旁边的还在。只有开关 1 合上。会怎样？',
        en: 'Someone has forgotten the two diodes **at the lamps**, those at the switches are still there. Only switch 1 is closed. What happens?'
      },
      options: [
        { de: 'Nur Lampe 1 leuchtet.', zh: '只有灯 1 亮。', en: 'Only lamp 1 lights.' },
        { de: 'Keine Lampe leuchtet.', zh: '两盏都不亮。', en: 'No lamp lights.' },
        { de: 'Beide Lampen leuchten.', zh: '两盏灯都亮。', en: 'Both lamps light.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ohne', a: 1, b: 0, reset: true },
      text: {
        de: 'Vergleiche: nur Schalter 1 geschlossen, dann **beide** Schalter geschlossen.',
        zh: '比较：只合上开关 1，然后**两个**开关都合上。',
        en: 'Compare: only switch 1 closed, then **both** switches closed.'
      },
      goal: s => s.seen.includes('ohne:10') && s.seen.includes('ohne:11'),
      done: {
        de: 'Beide leuchten, und beide Schalter wirken auf beide Lampen. Ohne Dioden am Ende wird nicht mehr sortiert: Jeder Lampe ist egal, in welche Richtung der Strom fließt.\n\nMit beiden Schaltern kommen beide Halbwellen an, die Lampen haben 100 %. Das ist nun ein Schalter mit **zwei Helligkeiten**.',
        zh: '两盏都亮，而且两个开关对两盏灯都起作用。末端没有二极管，就不再分拣：灯泡不在乎电流朝哪个方向流。\n\n两个开关都合上时，两个半波都到达，灯泡是 100%。这就成了有**两档亮度**的开关。',
        en: 'Both light, and both switches act on both lamps. Without diodes at the end nothing is sorted any more: a lamp does not care in which direction the current flows.\n\nWith both switches both half-waves arrive, the lamps have 100%. This is now a switch with **two brightnesses**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'quelle', q: 1, hide: true, locked: ['q'] },
      text: {
        de: 'Alle vier Dioden sind wieder da, beide Schalter geschlossen. Du ersetzt die Wechselspannung durch eine **Batterie** mit 12 V, Pluspol oben an den Schaltern. Welche Lampe leuchtet?',
        zh: '四只二极管都装回去了，两个开关都合上。你把交流电源换成 12 V 的**电池**，正极在上方，接开关。哪盏灯亮？',
        en: 'All four diodes are back, both switches closed. You replace the alternating voltage by a 12 V **battery**, with the plus pole at the top at the switches. Which lamp lights?'
      },
      options: [
        { de: 'nur Lampe 1', zh: '只有灯 1', en: 'only lamp 1' },
        { de: 'beide, wie vorher', zh: '两盏都亮，和之前一样', en: 'both, as before' },
        { de: 'nur Lampe 2', zh: '只有灯 2', en: 'only lamp 2' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'quelle', q: 1, reset: true },
      text: { de: 'Schließe die Batterie an und drehe sie dann **um**.', zh: '接上电池，然后把它**反接**。', en: 'Connect the battery and then **reverse** it.' },
      goal: s => s.seen.includes('q:2') && s.seen.includes('q:3'),
      done: {
        de: 'Eine Batterie schickt den Strom immer in dieselbe Richtung. Es gibt nur Hinwege, also leuchtet nur Lampe 1, dafür mit voller Leistung. Umgedreht leuchtet nur Lampe 2.\n\nDer Trick braucht wirklich **Wechselspannung**.',
        zh: '电池总是把电流推向同一个方向，只有“向前”，所以只有灯 1 亮，不过是满功率。反接后，只有灯 2 亮。\n\n这个把戏确实需要**交流电**。',
        en: 'A battery always sends the current in the same direction. There are only forward parts, so only lamp 1 lights, but at full power. Reversed, only lamp 2 lights.\n\nThe trick really needs **alternating voltage**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schalt', a: 1, b: 1 },
      text: {
        de: '**So löst man solche Rätsel im Wettbewerb:** 1. Zeichne den Strom für die **positive** Halbwelle ein. Dioden in Sperrrichtung denkst du dir als offene Stelle. 2. Mache dasselbe für die **negative** Halbwelle. 3. Lege beide Bilder übereinander.\n\n**Der Preis des Tricks:** Jede Lampe bekommt nur die halbe Zeit Strom. Bei gleichem Widerstand sind das 50 % der Leistung, und sie flackert 50-mal pro Sekunde.\n\n**Sicherheit:** Baue das nur mit einem Schulnetzgerät bis 12 V. Niemals mit der Steckdose!',
        zh: '**竞赛中这样解这类谜题：** 1. 画出**正**半波时的电流。反向的二极管就当作断开。2. 对**负**半波做同样的事。3. 把两张图叠在一起。\n\n**这个把戏的代价：** 每盏灯只有一半时间有电流。电阻不变时，功率是 50%，而且每秒闪烁 50 次。\n\n**安全：** 只能用不超过 12 V 的学校电源来做，绝不能接插座！',
        en: '**How to solve such puzzles in a competition:** 1. Draw the current for the **positive** half-wave. Think of diodes in reverse direction as an open gap. 2. Do the same for the **negative** half-wave. 3. Put the two pictures on top of each other.\n\n**The price of the trick:** each lamp gets current only half of the time. With the same resistance that is 50% of the power, and it flickers 50 times a second.\n\n**Safety:** build this only with a school power supply of up to 12 V. Never with the mains socket!'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du drehst **beide** Dioden an den Lampen um, die an den Schaltern bleiben. Was macht Schalter 1 jetzt?',
            zh: '你把灯旁的**两只**二极管都反过来，开关旁的不变。现在开关 1 控制什么？',
            en: 'You turn round **both** diodes at the lamps, those at the switches stay. What does switch 1 do now?'
          },
          options: [
            { de: 'Er schaltet Lampe 1.', zh: '控制灯 1。', en: 'It switches lamp 1.' },
            { de: 'Er schaltet nichts mehr.', zh: '什么也不控制了。', en: 'It no longer switches anything.' },
            { de: 'Er schaltet Lampe 2.', zh: '控制灯 2。', en: 'It switches lamp 2.' }
          ],
          answer: 2,
          explain: { de: 'Die Hinwege nimmt nun Lampe 2.', zh: '现在向前的电流由灯 2 取走。', en: 'Lamp 2 now takes the forward parts.' }
        },
        {
          q: {
            de: 'Eine Glühlampe hängt über eine einzige ideale Diode an 12 V Wechselspannung. Der Widerstand soll fest sein. Welchen Teil der normalen Leistung nimmt sie auf?',
            zh: '一盏灯泡通过一只理想二极管接到 12 V 交流电。假设电阻不变。它消耗正常功率的多少？',
            en: 'A bulb is connected to 12 V AC through a single ideal diode. Assume a fixed resistance. What part of its normal power does it take?'
          },
          options: [{ de: 'ein Viertel', zh: '四分之一', en: 'a quarter' }, { de: 'die Hälfte', zh: '一半', en: 'half' }, { de: 'alles', zh: '全部', en: 'all of it' }],
          answer: 1,
          explain: {
            de: 'In der Hälfte der Zeit ist alles wie sonst, in der anderen fließt nichts.',
            zh: '一半时间和平时一样，另一半时间没有电流。',
            en: 'Half of the time everything is as usual, in the other half nothing flows.'
          }
        },
        {
          q: {
            de: 'Zwei Dioden liegen hintereinander in Reihe, ihre Dreiecke zeigen **aufeinander zu**. Wann fließt bei Wechselspannung Strom hindurch?',
            zh: '两只二极管串联，三角形**相对而指**。接交流电时，什么时候有电流通过？',
            en: 'Two diodes are in series, their triangles point **towards each other**. When does current flow through them with alternating voltage?'
          },
          options: [
            { de: 'nie', zh: '从不', en: 'never' },
            { de: 'in jeder zweiten Halbwelle', zh: '每隔一个半波', en: 'in every second half-wave' },
            { de: 'immer', zh: '总是', en: 'always' }
          ],
          answer: 0,
          explain: { de: 'In jeder Richtung sperrt eine der beiden.', zh: '无论哪个方向，总有一只截止。', en: 'In each direction one of the two blocks.' }
        },
        {
          q: {
            de: 'Statt einer Lampe wird ein kleiner Gleichstrommotor zwischen die beiden Drähte gehängt, ohne weitere Dioden. Schalter 1 zu: Er dreht rechts herum. Was macht er, wenn nur Schalter 2 zu ist?',
            zh: '不用灯，而是在两根导线之间接一个小直流电动机，不加二极管。合上开关 1，它顺时针转。只合上开关 2 时会怎样？',
            en: 'Instead of a lamp a small DC motor is connected between the two wires, without further diodes. Switch 1 closed: it turns clockwise. What does it do when only switch 2 is closed?'
          },
          options: [
            { de: 'Er dreht auch rechts herum.', zh: '也顺时针转。', en: 'It also turns clockwise.' },
            { de: 'Er dreht links herum.', zh: '逆时针转。', en: 'It turns anticlockwise.' },
            { de: 'Er steht still.', zh: '不转。', en: 'It stands still.' }
          ],
          answer: 1,
          explain: { de: 'Der Strom fließt nun stoßweise in die andere Richtung.', zh: '电流现在一阵一阵地朝另一个方向流。', en: 'The current now flows in pulses in the other direction.' }
        }
      ]
    }
  ]
});
