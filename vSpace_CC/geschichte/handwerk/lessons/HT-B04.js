/* HT-B04 · Der Wagen, der immer nach Süden zeigt / 指南车：永远指向南方的车 / The chariot that always points south */
Lab.lesson({
  id: 'HT-B04',
  requires: [{ src: 'sims/suedwagen3d.js', module: true }],
  sim: () => Sims.suedwagen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kurve', g: 0, reset: true, locked: ['g'] },
      text: {
        de: 'Chinesische Schriften berichten von einem Wagen mit einer Figur, deren Arm **immer nach Süden** zeigt. Um das Jahr 235 soll der Ingenieur **Ma Jun** einen gebaut haben.\n\nDarin steckt kein Magnet, nur Räder und Zahnräder. Wie genau der Wagen des Ma Jun innen aussah, weiß niemand. Unser Modell ist ein Nachbau, wie man ihn sich heute denkt.',
        zh: '中国古书记载了一种车，车上的木人手臂**始终指向南方**。据说公元 235 年前后，工匠**马钧**造出过一辆。\n\n车里没有磁铁，只有车轮和齿轮。马钧那辆车的内部到底是什么样，没有人知道。我们的模型是今天的人设想的复原方案。',
        en: 'Chinese writings tell of a chariot with a figure whose arm **always points south**. Around the year 235 the engineer **Ma Jun** is said to have built one.\n\nThere is no magnet inside, only wheels and gears. Nobody knows exactly what Ma Jun’s chariot looked like inside. Our model is a reconstruction as people imagine it today.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kurve', g: 0, hide: true, locked: ['g'] },
      text: {
        de: 'Der Wagen dreht sich um **90° nach links**. Was muss die Figur auf dem Wagen tun, damit sie weiter nach Süden zeigt?',
        zh: '车**向左转 90°**。车上的木人要怎样转，才能继续指着南方？',
        en: 'The chariot turns **90° to the left**. What must the figure on the chariot do so that it still points south?'
      },
      options: [
        { de: 'sich auf dem Wagen 90° nach rechts drehen', zh: '在车上向右转 90°', en: 'turn 90° to the right on the chariot' },
        { de: 'sich auf dem Wagen 90° nach links drehen', zh: '在车上向左转 90°', en: 'turn 90° to the left on the chariot' },
        { de: 'fest auf dem Wagen stehen bleiben', zh: '在车上固定不动', en: 'stay fixed on the chariot' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kurve', g: 0, reset: true },
      text: { de: 'Fahre einen **ganzen Kreis**. Beobachte Wagen und Figur.', zh: '开**一整圈**。观察车和木人。', en: 'Drive a **full circle**. Watch chariot and figure.' },
      goal: s => s.seen.includes('k:90') && s.seen.includes('k:360'),
      done: {
        de: 'Der Wagen dreht sich, die Figur nicht. Das Getriebe muss also jede Drehung des Wagens **genau rückgängig** machen. Woher weiß es, wie weit sich der Wagen gedreht hat?',
        zh: '车在转，木人不转。也就是说，齿轮必须把车的每次转动**正好抵消**。可它怎么知道车转了多少呢？',
        en: 'The chariot turns, the figure does not. So the gears must **exactly undo** every turn of the chariot. How do they know how far the chariot has turned?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'raeder', R: 3, hide: true, locked: ['R'] },
      text: {
        de: 'In einer Linkskurve legt das rechte Rad mehr Weg zurück als das linke. Der Wagen macht immer eine Vierteldrehung, einmal in einer **engen**, einmal in einer **weiten** Kurve. Wann ist der **Unterschied** der beiden Wege größer?',
        zh: '左转弯时，右轮比左轮走的路长。车每次都转四分之一圈，一次走**急**弯，一次走**大**弯。两轮路程的**差**哪次更大？',
        en: 'In a left bend the right wheel covers more ground than the left one. The chariot always makes a quarter turn, once in a **tight** and once in a **wide** bend. When is the **difference** of the two ways larger?'
      },
      options: [
        { de: 'in der engen Kurve', zh: '急弯时', en: 'in the tight bend' },
        { de: 'in beiden gleich', zh: '两次一样', en: 'the same in both' },
        { de: 'in der weiten Kurve', zh: '大弯时', en: 'in the wide bend' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'raeder', R: 6, reset: true },
      text: { de: 'Vergleiche den Radius **3 m** mit **10 m**.', zh: '比较半径 **3 m** 和 **10 m**。', en: 'Compare a radius of **3 m** with **10 m**.' },
      goal: s => s.seen.includes('r:3') && s.seen.includes('r:10'),
      done: {
        de: 'Beide Male **3,14 m**! Der Unterschied hängt nur vom Drehwinkel und vom Abstand der Räder ab. Darin steckt die ganze Idee: Zahnräder bilden den Unterschied der beiden Räder und drehen die Figur um genau diesen Winkel zurück.',
        zh: '两次都是 **3.14 m**！这个差只取决于转过的角度和两轮的间距。整个设计的窍门就在这里：齿轮算出两个车轮的差，再让木人往回转同样的角度。',
        en: 'Both times **3.14 m**! The difference depends only on the angle of the turn and on the distance between the wheels. That is the whole idea: gears form the difference of the two wheels and turn the figure back by exactly this angle.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fehler', p: '0', weg: 0, hide: true, locked: ['p', 'weg'] },
      text: {
        de: 'Ein Rad ist nur um **0,1 %** zu groß, das sind bei einem Rad von 1 m Durchmesser **1 mm**. Der Wagen fährt schnurgerade. Bleibt die Figur richtig?',
        zh: '一个轮子只大了 **0.1 %**，直径 1 m 的轮子就是大 **1 mm**。车笔直地走。木人还指得准吗？',
        en: 'One wheel is too large by only **0.1%**, that is **1 mm** for a wheel of 1 m diameter. The chariot drives dead straight. Does the figure stay right?'
      },
      options: [
        { de: 'Ja, so kleine Fehler merkt man nie.', zh: '准，这么小的误差永远看不出来。', en: 'Yes, such small errors are never noticed.' },
        { de: 'Nein, der Fehler wächst mit jedem Meter.', zh: '不准，误差每走一米就增加一点。', en: 'No, the error grows with every metre.' },
        { de: 'Sie dreht sich sofort um 90°.', zh: '它会马上转 90°。', en: 'It turns by 90° at once.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fehler', p: '0', weg: 0, reset: true },
      text: {
        de: 'Fahre mit 0,1 % Fehler **1000 m** und mit 1 % Fehler **100 m**.',
        zh: '用 0.1 % 的误差行驶 **1000 m**，再用 1 % 的误差行驶 **100 m**。',
        en: 'Drive **1000 m** with an error of 0.1% and **100 m** with an error of 1%.'
      },
      goal: s => s.seen.includes('f:0.1:1000') && s.seen.includes('f:1:100'),
      done: {
        de: 'Beide Male **29°**. Ein Millimeter genügt, und nach einem Kilometer zeigt die Figur deutlich falsch. Ein Kompass sucht die Richtung jedes Mal neu, der Wagen dagegen **rechnet nur mit** und merkt seine Fehler nie.',
        zh: '两次都是 **29°**。只差一毫米，走一公里后木人就明显指错了。指南针每次都重新寻找方向，而这辆车只会**一路累加**，永远发现不了自己的错误。',
        en: 'Both times **29°**. One millimetre is enough, and after a kilometre the figure is clearly wrong. A compass looks for the direction anew every time, but the chariot only **keeps count** and never notices its errors.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kurve', g: 90 },
      text: {
        de: 'Deshalb taugte der Wagen kaum für lange Reisen. Er fuhr wohl eher bei feierlichen Umzügen des Kaisers mit. Eine genauere Beschreibung mit Zahnrädern stammt aus der **Song-Zeit**, von einem Wagen aus dem Jahr 1027.\n\nDie Idee lebt weiter: Auch Roboter zählen die Umdrehungen ihrer Räder und schließen daraus, wohin sie schauen. Und sie haben dasselbe Problem.',
        zh: '所以这种车不大适合长途旅行，更可能是在皇帝的仪仗队里使用。较详细、提到齿轮的记载来自**宋代**，说的是 1027 年造的一辆。\n\n这个想法今天还活着：机器人也数自己车轮转了多少圈，由此推算朝向。它们也有同样的麻烦。',
        en: 'That is why the chariot was hardly any use for long journeys. It probably took part in solemn processions of the emperor. A closer description with gears comes from the **Song period**, of a chariot from the year 1027.\n\nThe idea lives on: robots too count the turns of their wheels and work out from this which way they face. And they have the same problem.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Woran erkennt das Getriebe eine Kurve?', zh: '齿轮靠什么知道车在转弯？', en: 'How do the gears recognise a bend?' },
          options: [
            { de: 'an der Sonne', zh: '靠太阳', en: 'by the sun' },
            { de: 'am Unterschied der beiden Radwege', zh: '靠两轮路程的差', en: 'by the difference of the two wheel paths' },
            { de: 'an einem Magneten', zh: '靠磁铁', en: 'by a magnet' }
          ],
          answer: 1,
          explain: { de: 'Geradeaus ist der Unterschied null.', zh: '直行时差为零。', en: 'Straight on the difference is zero.' }
        },
        {
          q: {
            de: 'Nach 200 m ist die Figur um 6° falsch, weil ein Rad zu groß ist. Der Wagen fährt immer geradeaus. Wie groß ist der Fehler nach 1000 m?',
            zh: '因为一个轮子偏大，200 m 后木人偏了 6°。车一直直行。1000 m 后偏多少？',
            en: 'After 200 m the figure is wrong by 6° because one wheel is too large. The chariot always drives straight on. How large is the error after 1000 m?'
          },
          options: [{ de: '6°', zh: '6°', en: '6°' }, { de: '12°', zh: '12°', en: '12°' }, { de: '30°', zh: '30°', en: '30°' }],
          answer: 2,
          explain: { de: 'Fünfmal so weit, fünfmal so großer Fehler.', zh: '路程五倍，误差五倍。', en: 'Five times the distance, five times the error.' }
        },
        {
          q: { de: 'Was ist der wichtigste Unterschied zum Kompass?', zh: '与指南针最重要的区别是什么？', en: 'What is the most important difference from a compass?' },
          options: [
            { de: 'Der Wagen muss am Anfang richtig eingestellt werden.', zh: '车在出发时必须先调准方向。', en: 'The chariot must be set correctly at the start.' },
            { de: 'Der Wagen zeigt nur bei Nacht.', zh: '车只在夜里才指方向。', en: 'The chariot points only at night.' },
            { de: 'Der Wagen braucht ein stärkeres Magnetfeld.', zh: '车需要更强的磁场。', en: 'The chariot needs a stronger magnetic field.' }
          ],
          answer: 0,
          explain: { de: 'Er hält nur die Richtung, die man ihm gibt.', zh: '它只能保持人们给它的方向。', en: 'It only keeps the direction it is given.' }
        }
      ]
    }
  ]
});
