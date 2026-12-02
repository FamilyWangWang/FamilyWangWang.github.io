/* E-B02 · UND- und ODER-Schaltung / 与电路和或电路 / AND and OR circuits */
Lab.lesson({
  id: 'E-B02',
  requires: ['sims/logic.js', { src: 'sims/logic3d.js', module: true }],
  sim: () => Sims.logic3d({ mode: 'and', modes: ['and'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'and', modes: ['and'], s1: false, s2: false, reset: true, locked: ['s1', 's2'] },
      text: {
        de: 'Auf dem Brett sind eine Flachbatterie (4,5 V), eine Lampe und **zwei** [[schalter]] S1 und S2. Die beiden Schalter liegen hintereinander in **einem** Stromkreis – sie bilden eine [[reihe]]. Der Strom muss durch beide Schalter fließen, um zur Lampe zu kommen.',
        zh: '板上有一个扁电池（4.5 V）、一个灯和**两个**[[schalter]] S1 和 S2。两个开关在**同一个**电路里一个接一个地连接——它们是[[reihe]]的。电流必须流过这两个开关，才能到达灯。',
        en: 'On the board there are a flat battery (4.5 V), a lamp and **two** switches S1 and S2 (see [[schalter]]). The two switches lie one after the other in **one** circuit – they form a [[reihe]]. The current has to flow through both switches to reach the lamp.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Probiere **alle vier** Möglichkeiten aus: beide offen, nur S1 zu, nur S2 zu, beide zu. Die Tabelle füllt sich dabei.',
        zh: '试一试**全部四种**情况：两个都断开、只有 S1 闭合、只有 S2 闭合、两个都闭合。表格会随之填好。',
        en: 'Try **all four** possibilities: both open, only S1 closed, only S2 closed, both closed. The table fills up as you go.'
      },
      goal: s => ['00', '01', '10', '11'].every(k => s.seen.includes('and|' + k)),
      done: {
        de: 'Die Lampe leuchtet nur, wenn S1 **und** S2 geschlossen sind. Ist auch nur ein Schalter offen, ist der Stromkreis unterbrochen. Das ist eine [[und_schaltung]].',
        zh: '只有当 S1 **和** S2 都闭合时，灯才亮。只要有一个开关断开，电路就断了。这就是[[und_schaltung]]。',
        en: 'The lamp lights only when S1 **and** S2 are closed. If even one switch is open, the circuit is broken. This is an [[und_schaltung]].'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'or', modes: ['or'], s1: false, s2: false, locked: ['s1', 's2'] },
      text: {
        de: 'Jetzt liegen die beiden Schalter **nebeneinander** ([[parallel]]): Es gibt zwei Wege für den Strom, durch S1 oder durch S2. Wann leuchtet die Lampe?',
        zh: '现在两个开关**并排**连接（[[parallel]]）：电流有两条路，可以经过 S1，也可以经过 S2。灯什么时候亮？',
        en: 'Now the two switches lie **side by side** ([[parallel]]): there are two paths for the current, through S1 or through S2. When does the lamp light?'
      },
      options: [
        { de: 'wenn mindestens einer der beiden Schalter geschlossen ist', zh: '至少有一个开关闭合时', en: 'when at least one of the two switches is closed' },
        { de: 'nur wenn beide Schalter geschlossen sind', zh: '只有两个开关都闭合时', en: 'only when both switches are closed' },
        { de: 'nur wenn genau ein Schalter geschlossen ist', zh: '只有恰好一个开关闭合时', en: 'only when exactly one switch is closed' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Probiere wieder alle vier Möglichkeiten aus.',
        zh: '再试一试全部四种情况。',
        en: 'Again, try all four possibilities.'
      },
      goal: s => ['00', '01', '10', '11'].every(k => s.seen.includes('or|' + k)),
      done: {
        de: 'Die Lampe leuchtet, wenn S1 **oder** S2 geschlossen ist – und natürlich auch, wenn beide zu sind. Nur wenn beide offen sind, bleibt sie dunkel. Das ist eine [[oder_schaltung]].',
        zh: '当 S1 **或** S2 闭合时，灯就亮——两个都闭合时当然也亮。只有两个都断开时，灯才不亮。这就是[[oder_schaltung]]。',
        en: 'The lamp lights when S1 **or** S2 is closed – and of course also when both are closed. Only when both are open does it stay dark. This is an [[oder_schaltung]].'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['s1', 's2'] },
      text: {
        de: '**Wo braucht man das?**\n\n<ul><li>UND: Eine gefährliche Presse startet nur, wenn der Arbeiter **beide** Hände auf zwei Tasten legt (Zweihandschaltung) – so kann keine Hand unter die Presse geraten. Eine Waschmaschine startet nur, wenn die Taste gedrückt **und** die Tür geschlossen ist.</li><li>ODER: Die Innenbeleuchtung im Auto geht an, wenn die Fahrertür **oder** die Beifahrertür geöffnet wird. Eine Klingel lässt sich von der Haustür **oder** von der Gartentür aus betätigen.</li></ul>',
        zh: '**在哪里用到？**\n\n<ul><li>与：危险的冲床只有在工人用**两只**手同时按住两个按钮时才会启动（双手控制）——这样任何一只手都不会伸到冲床下面。洗衣机只有在按下按钮**并且**门关好时才会启动。</li><li>或：打开驾驶座车门**或**副驾驶座车门时，车内灯都会亮。门铃可以在大门**或**花园门处按响。</li></ul>',
        en: '**Where is this used?**\n\n<ul><li>AND: a dangerous press starts only when the worker puts **both** hands on two buttons (two-hand control) – so no hand can get under the press. A washing machine starts only when the button is pressed **and** the door is shut.</li><li>OR: the interior light of a car comes on when the driver door **or** the passenger door is opened. A doorbell can be rung from the front door **or** from the garden gate.</li></ul>'
      }
    },
    {
      type: 'task',
      sim: { mode: 'toggle', modes: ['toggle'], s1: false, s2: false, locked: [] },
      text: {
        de: 'Im Treppenhaus soll man das Licht unten **und** oben ein- und ausschalten können. Dafür gibt es die [[wechselschaltung]] mit zwei Schaltern der Bauart [[wechselschalter]]: Jeder Schalter verbindet seinen Anschluss entweder mit dem oberen oder mit dem unteren Verbindungsdraht. Probiere alle vier Stellungen aus.',
        zh: '在楼梯间，人们希望在楼下**和**楼上都能开灯和关灯。为此要用由两个[[wechselschalter]]组成的[[wechselschaltung]]：每个开关把自己的接线端要么接到上面的连接导线，要么接到下面的连接导线。试一试全部四种位置。',
        en: 'On a staircase you want to switch the light on and off both downstairs **and** upstairs. This is done by [[wechselschaltung]] with two switches of the type [[wechselschalter]]: each switch connects its terminal either to the upper or to the lower connecting wire. Try all four positions.'
      },
      goal: s => ['00', '01', '10', '11'].every(k => s.seen.includes('toggle|' + k)),
      done: {
        de: 'Die Lampe leuchtet, wenn beide Schalter auf denselben Draht zeigen. Deshalb gilt: **Egal, wie der andere Schalter steht – jedes Umlegen eines Schalters schaltet die Lampe um.**',
        zh: '当两个开关接到同一根导线上时，灯就亮。所以：**不管另一个开关处在什么位置，拨动任何一个开关都会改变灯的亮灭。**',
        en: 'The lamp lights when both switches point to the same wire. That is why: **whatever position the other switch is in, flipping either switch changes the lamp.**'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Maschine soll nur laufen, wenn die Schutztür geschlossen **und** der Startknopf gedrückt ist. Wie schaltet man die beiden Schalter?', zh: '一台机器只有在防护门关好**并且**启动按钮被按下时才能运转。两个开关应该怎样连接？', en: 'A machine should run only when the safety door is shut **and** the start button is pressed. How do you connect the two switches?' },
          options: [{ de: 'in Reihe (UND-Schaltung)', zh: '串联（与电路）', en: 'in series (AND circuit)' }, { de: 'parallel (ODER-Schaltung)', zh: '并联（或电路）', en: 'in parallel (OR circuit)' }, { de: 'als Wechselschaltung', zh: '双控电路', en: 'as two-way switching' }],
          answer: 0,
          explain: { de: 'In Reihe fließt der Strom nur, wenn S1 **und** S2 geschlossen sind – ist einer offen, ist der Kreis unterbrochen. Bei einer Parallelschaltung würde schon ein einziger Schalter die Maschine starten.', zh: '串联时，只有 S1 **和** S2 都闭合才有电流——任何一个断开，电路就断了。如果并联，只要一个开关闭合机器就会启动。', en: 'In series, current only flows if S1 **and** S2 are closed – if either is open, the circuit is broken. In parallel, a single switch would already start the machine.' }
        },
        {
          q: { de: 'In einer ODER-Schaltung ist S1 offen und S2 geschlossen. Was macht die Lampe?', zh: '在或电路中，S1 断开，S2 闭合。灯怎样？', en: 'In an OR circuit, S1 is open and S2 is closed. What does the lamp do?' },
          options: [{ de: 'Sie leuchtet.', zh: '亮。', en: 'It lights.' }, { de: 'Sie bleibt aus.', zh: '不亮。', en: 'It stays off.' }, { de: 'Sie blinkt.', zh: '闪烁。', en: 'It flashes.' }],
          answer: 0,
          explain: { de: 'Bei der ODER-Schaltung liegen die Schalter parallel. Über den geschlossenen Schalter S2 gibt es einen geschlossenen Weg – die Lampe leuchtet, egal was S1 macht.', zh: '“或”电路中开关是并联的。经过闭合的 S2 有一条通路——灯泡会亮，不管 S1 怎样。', en: 'In the OR circuit the switches are in parallel. There is a closed path through the closed switch S2 – the lamp lights, whatever S1 does.' }
        },
        {
          q: { de: 'In einer UND-Schaltung ist S1 offen und S2 geschlossen. Was macht die Lampe?', zh: '在与电路中，S1 断开，S2 闭合。灯怎样？', en: 'In an AND circuit, S1 is open and S2 is closed. What does the lamp do?' },
          options: [{ de: 'Sie bleibt aus.', zh: '不亮。', en: 'It stays off.' }, { de: 'Sie leuchtet.', zh: '亮。', en: 'It lights.' }, { de: 'Sie leuchtet nur halb so hell.', zh: '只有一半亮度。', en: 'It lights at half brightness.' }],
          answer: 0,
          explain: { de: 'Bei der UND-Schaltung liegen die Schalter in Reihe. Der offene Schalter S1 unterbricht den einzigen Weg – es fließt gar kein Strom, die Lampe bleibt ganz aus.', zh: '“与”电路中开关是串联的。断开的 S1 切断了唯一的通路——完全没有电流，灯泡不亮。', en: 'In the AND circuit the switches are in series. The open switch S1 breaks the only path – no current flows at all, and the lamp stays off.' }
        }
      ]
    }
  ]
});
