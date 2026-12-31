/* E-C18 · Gemischte Lämpchen: Welches leuchtet heller? / 混接的小灯：哪只更亮？ / Mixed lamps: which one is brighter? */
Lab.lesson({
  id: 'E-C18',
  requires: [{ src: 'sims/lampen3d.js', module: true }],
  sim: () => Sims.lampen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zwei', art: 'par', locked: ['art'] },
      text: {
        de: 'Zwei Glühlämpchen, beide für **6 V** gebaut. Auf dem roten steht **3 W**, auf dem blauen **1 W**. Parallel an 6 V bekommt jedes seine 6 V, und das rote leuchtet dreimal so stark.\n\nIn dieser Lektion rechnen wir so, als hätte jedes Lämpchen einen **festen Widerstand**: das starke 12 Ω, das schwache 36 Ω. Solche Schaltungsrätsel kommen in Physikwettbewerben oft vor.',
        zh: '两只小灯泡，都是按 **6 V** 设计的。红座的标着 **3 W**，蓝座的标着 **1 W**。并联接到 6 V 上，每只都得到 6 V，红的功率是蓝的三倍。\n\n这节课里，我们假设每只灯的**电阻固定不变**：强灯 12 Ω，弱灯 36 Ω。这类电路谜题在物理竞赛里很常见。',
        en: 'Two small filament lamps, both built for **6 V**. The red one is marked **3 W**, the blue one **1 W**. In parallel at 6 V each gets its 6 V, and the red one has three times the power.\n\nIn this lesson we calculate as if each lamp had a **fixed resistance**: the strong one 12 Ω, the weak one 36 Ω. Circuit puzzles like this are common in physics competitions.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', art: 'reihe', hide: true, locked: ['art'] },
      text: {
        de: 'Jetzt liegen beide **in Reihe** an derselben 6-V-Batterie. Rechne mit festen Widerständen. Welches Lämpchen hat die größere Leistung?',
        zh: '现在把两只灯**串联**，接到同一个 6 V 电池上。按固定电阻计算，哪只灯的功率更大？',
        en: 'Now both are **in series** at the same 6 V battery. Calculate with fixed resistances. Which lamp has the greater power?'
      },
      options: [
        { de: 'das starke (3 W)', zh: '强灯（3 W）', en: 'the strong one (3 W)' },
        { de: 'das schwache (1 W)', zh: '弱灯（1 W）', en: 'the weak one (1 W)' },
        { de: 'beide gleich viel', zh: '两只一样', en: 'both the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', art: 'par', reset: true },
      text: { de: 'Vergleiche beide Schaltungen. Achte auf Spannung und Leistung.', zh: '比较两种接法，注意电压和功率。', en: 'Compare both circuits. Watch the voltage and the power.' },
      goal: s => s.seen.includes('a:par') && s.seen.includes('a:reihe'),
      done: {
        de: 'In Reihe fließt durch beide **derselbe Strom**. Dann bekommt der größere Widerstand mehr Spannung, hier 4,5 V statt 1,5 V, und auch dreimal so viel Leistung. Die Rangfolge hat sich umgedreht!\n\nMerke: Die Watt-Zahl auf der Lampe gilt nur bei der aufgedruckten Spannung.',
        zh: '串联时，流过两只灯的**电流相同**。电阻大的分到更多电压，这里是 4.5 V 对 1.5 V，功率也是三倍。次序正好颠倒了！\n\n记住：灯上标的瓦数，只在标明的电压下才成立。',
        en: 'In series the **same current** flows through both. The larger resistance then gets more voltage, here 4.5 V against 1.5 V, and also three times the power. The order is reversed!\n\nRemember: the watts printed on a lamp only hold at the printed voltage.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gruppe', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Neue Schaltung mit lauter **gleichen** Lämpchen (6 V, 1 W) an einer Batterie, die immer 9 V liefert: ein einzelnes in Reihe mit einer Gruppe. In der Gruppe ist bisher nur **ein** Lämpchen. Du schaltest dort ein **zweites parallel** dazu. Was macht das einzelne Lämpchen?',
        zh: '新电路，用的全是**相同**的灯（6 V，1 W），电池始终提供 9 V：一只单独的灯，与一组灯串联。这一组里目前只有**一只**灯，你再**并联**上第二只。那只单独的灯会怎样？',
        en: 'A new circuit with **equal** lamps only (6 V, 1 W) at a battery that always supplies 9 V: a single one in series with a group. So far there is only **one** lamp in the group. You connect a **second one in parallel** to it. What does the single lamp do?'
      },
      options: [
        { de: 'Es wird heller.', zh: '变亮。', en: 'It gets brighter.' },
        { de: 'Es wird dunkler.', zh: '变暗。', en: 'It gets dimmer.' },
        { de: 'Es bleibt gleich hell.', zh: '亮度不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gruppe', n: 1, reset: true },
      text: {
        de: 'Finde heraus, bei wie vielen Lämpchen in der Gruppe das einzelne **genau 1 W** bekommt.',
        zh: '找出并联组里有几只灯时，单独的那只**正好得到 1 W**。',
        en: 'Find out with how many lamps in the group the single one gets **exactly 1 W**.'
      },
      goal: s => s.seen.includes('n:2'),
      done: {
        de: 'Bei zwei. Zwei gleiche Lämpchen parallel haben nur den halben Widerstand. Die 9 V teilen sich dann im Verhältnis 2 : 1, also 6 V und 3 V.\n\nMit drei oder vier in der Gruppe bekommt das einzelne **mehr als 6 V**. Es leuchtet grell und kann durchbrennen, während die Gruppe immer dunkler wird.',
        zh: '两只。两只相同的灯并联，电阻只有一半。9 V 就按 2 : 1 分配，也就是 6 V 和 3 V。\n\n组里有三只或四只时，单独的那只得到**超过 6 V**，亮得刺眼，可能烧坏，而组里的灯却越来越暗。',
        en: 'With two. Two equal lamps in parallel have only half the resistance. The 9 V then split in the ratio 2 : 1, that is 6 V and 3 V.\n\nWith three or four in the group the single one gets **more than 6 V**. It glares and may burn out, while the group gets dimmer and dimmer.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vier', plan: 'gemischt', hide: true, locked: ['plan'] },
      text: {
        de: 'Jetzt gibt es **12 V**. In jedem Zweig liegen ein starkes Lämpchen (12 Ω) und ein schwaches (36 Ω) in Reihe. Welche Spannung bekommt das **schwache**?',
        zh: '现在电源是 **12 V**。每条支路里，一只强灯（12 Ω）和一只弱灯（36 Ω）串联。**弱灯**得到多少电压？',
        en: 'Now there are **12 V**. In each branch a strong lamp (12 Ω) and a weak one (36 Ω) are in series. What voltage does the **weak** one get?'
      },
      options: [{ de: '3 V', zh: '3 V', en: '3 V' }, { de: '6 V', zh: '6 V', en: '6 V' }, { de: '9 V', zh: '9 V', en: '9 V' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'vier', plan: 'alle', reset: true },
      text: {
        de: 'Finde den Bauplan, bei dem **alle vier** Lämpchen an 12 V genau ihre 6 V bekommen.',
        zh: '找出一种方案，让**四只灯**接在 12 V 上时都正好得到 6 V。',
        en: 'Find the plan in which **all four** lamps get exactly their 6 V at 12 V.'
      },
      goal: s => s.seen.includes('p:gleich'),
      done: {
        de: 'Gleiche gehören zusammen in einen Zweig. Zwei gleiche Widerstände teilen 12 V gerecht in 6 V und 6 V. Dass im starken Zweig 0,5 A fließen und im schwachen nur 0,17 A, stört nicht, denn die Zweige sind unabhängig.',
        zh: '相同的灯要放在同一条支路里。两个相同的电阻把 12 V 平分成 6 V 和 6 V。强灯支路的电流是 0.5 A，弱灯支路只有 0.17 A，这没有关系，因为两条支路互不影响。',
        en: 'Equal ones belong together in one branch. Two equal resistances share 12 V fairly, 6 V and 6 V. It does not matter that 0.5 A flow in the strong branch and only 0.17 A in the weak one, because the branches are independent.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zwei', art: 'reihe' },
      text: {
        de: '**Wo endet das Modell?** Der Glühfaden ist kalt viel leitfähiger als heiß. Bei halber Spannung ist sein Widerstand also kleiner als bei voller. In echt bleibt das starke Lämpchen in der Reihenschaltung deshalb fast dunkel. Die Rangfolge stimmt trotzdem.\n\n**So gehst du im Wettbewerb vor:** 1. Schreibe auf, was du annimmst. 2. Berechne jeden Widerstand aus dem Aufdruck: R = U² : P. 3. Fasse Gruppen zusammen. 4. Berechne Strom, Spannungen, Leistungen. 5. Vergleiche mit dem Aufdruck.\n\n**LEDs** sind anders. Sie haben keinen festen Widerstand und brauchen immer etwas, das den Strom begrenzt.',
        zh: '**模型在哪里失效？** 灯丝冷的时候，导电能力比热的时候强得多。所以电压减半时，它的电阻比满电压时小。实际串联时，强灯因此几乎不亮。不过次序仍然是对的。\n\n**竞赛中可以这样做：** 1. 写清楚你的假设。2. 由标注算出每只灯的电阻：R = U² ÷ P。3. 把各组合并。4. 算出电流、电压、功率。5. 与标注值比较。\n\n**LED** 不一样。它没有固定的电阻，总需要有东西来限制电流。',
        en: '**Where does the model end?** A cold filament conducts much better than a hot one. At half the voltage its resistance is therefore smaller than at full voltage. In reality the strong lamp stays almost dark in the series circuit. The order is still right.\n\n**How to proceed in a competition:** 1. Write down what you assume. 2. Calculate each resistance from the print: R = U² : P. 3. Combine groups. 4. Calculate current, voltages, powers. 5. Compare with the print.\n\n**LEDs** are different. They have no fixed resistance and always need something that limits the current.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei verschiedene Lämpchen liegen in Reihe. Durch welches fließt der größere Strom?',
            zh: '两只不同的灯串联，流过哪一只的电流更大？',
            en: 'Two different lamps are in series. Through which one does the larger current flow?'
          },
          options: [
            { de: 'durch das mit dem größeren Widerstand', zh: '电阻大的那只', en: 'through the one with the larger resistance' },
            { de: 'durch das näher am Pluspol', zh: '靠近正极的那只', en: 'through the one nearer to the positive pole' },
            { de: 'Durch beide fließt gleich viel.', zh: '两只一样大。', en: 'The same current flows through both.' }
          ],
          answer: 2,
          explain: { de: 'Im unverzweigten Stromkreis geht kein Strom verloren.', zh: '没有分支的电路里，电流处处相等。', en: 'In a circuit without branches no current is lost.' }
        },
        {
          q: {
            de: 'Zwei gleiche Lämpchen (je 6 V, 1 W, fester Widerstand) liegen in Reihe an 6 V. Welche Leistung hat jedes?',
            zh: '两只相同的灯（各 6 V，1 W，电阻固定）串联接在 6 V 上。每只的功率是多少？',
            en: 'Two equal lamps (6 V, 1 W each, fixed resistance) are in series at 6 V. What power does each have?'
          },
          options: [{ de: '0,25 W', zh: '0.25 W', en: '0.25 W' }, { de: '0,5 W', zh: '0.5 W', en: '0.5 W' }, { de: '1 W', zh: '1 W', en: '1 W' }],
          answer: 0,
          explain: {
            de: 'Halbe Spannung und halber Strom: ein Viertel der Leistung.',
            zh: '电压减半，电流也减半：功率是四分之一。',
            en: 'Half the voltage and half the current: a quarter of the power.'
          }
        },
        {
          q: {
            de: 'Ein Lämpchen liegt in Reihe mit zwei parallelen, alle drei gleich. Eines der beiden parallelen brennt durch. Was macht das einzelne?',
            zh: '一只灯与两只并联的灯串联，三只都相同。并联的两只中有一只烧断了。单独的那只会怎样？',
            en: 'One lamp is in series with two parallel ones, all three equal. One of the two parallel ones burns out. What does the single one do?'
          },
          options: [
            { de: 'Es geht aus.', zh: '熄灭。', en: 'It goes out.' },
            { de: 'Es wird dunkler.', zh: '变暗。', en: 'It gets dimmer.' },
            { de: 'Es wird heller.', zh: '变亮。', en: 'It gets brighter.' }
          ],
          answer: 1,
          explain: { de: 'Der Gesamtwiderstand steigt, also sinkt der Strom.', zh: '总电阻变大，电流就变小。', en: 'The total resistance rises, so the current falls.' }
        },
        {
          q: {
            de: 'Auf einem Lämpchen steht 12 V, 6 W. Wie groß ist sein Widerstand im Betrieb?',
            zh: '一只灯标着 12 V、6 W。正常发光时它的电阻是多少？',
            en: 'A lamp is marked 12 V, 6 W. What is its resistance in operation?'
          },
          options: [{ de: '2 Ω', zh: '2 Ω', en: '2 Ω' }, { de: '24 Ω', zh: '24 Ω', en: '24 Ω' }, { de: '72 Ω', zh: '72 Ω', en: '72 Ω' }],
          answer: 1,
          explain: {
            de: 'I = 6 W : 12 V = 0,5 A und R = 12 V : 0,5 A = 24 Ω.',
            zh: 'I = 6 W ÷ 12 V = 0.5 A，R = 12 V ÷ 0.5 A = 24 Ω。',
            en: 'I = 6 W : 12 V = 0.5 A and R = 12 V : 0.5 A = 24 Ω.'
          }
        }
      ]
    }
  ]
});
