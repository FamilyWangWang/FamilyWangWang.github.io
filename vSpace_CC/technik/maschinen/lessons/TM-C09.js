/* TM-C09 · Der Roboterarm: rückwärts gerechnet / 机械臂：倒着算 / The robot arm: calculated backwards */
Lab.lesson({
  id: 'TM-C09',
  requires: [{ src: 'sims/arm3d.js', module: true }],
  sim: () => Sims.arm3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'griff', a: 0, b: 30, pfosten: false, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Ein Roboterarm kennt nur seine **Winkel**. In jedem Gelenk sitzt ein Motor mit einem Sensor, mehr weiß er nicht.\n\nWo ist dann seine Hand? Das lässt sich leicht ausrechnen. Schwer ist die umgekehrte Frage: **Welche Winkel** bringen die Hand genau zur Schraube?',
        zh: '机械臂只知道自己的**角度**。每个关节里有一个带传感器的电机，别的它都不知道。\n\n那么它的手在哪里？这很容易算出来。难的是反过来的问题：**哪些角度**能让手正好到螺丝那里？',
        en: 'A robot arm knows only its **angles**. In every joint sits a motor with a sensor, it knows nothing more.\n\nWhere is its hand then? That is easy to calculate. The reverse question is hard: **which angles** bring the hand exactly to the screw?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'griff', a: 0, b: 30, pfosten: false, reset: true },
      text: {
        de: 'Bringe die Hand zur grünen **Schraube**. Beide Armteile sind 50 cm lang.',
        zh: '把手送到绿色的**螺丝**处。两段手臂都长 50 cm。',
        en: 'Bring the hand to the green **screw**. Both parts of the arm are 50 cm long.'
      },
      goal: s => s.seen.includes('g:unten') || s.seen.includes('g:oben'),
      done: {
        de: 'Durch Probieren dauert es. Ein Roboter rechnet es mit Dreiecken aus, denn Oberarm, Unterarm und die Strecke zum Ziel bilden eines. Das heißt **Rückwärtsrechnung** (inverse Kinematik).',
        zh: '靠试要花时间。机器人用三角形来算，因为上臂、前臂和到目标的连线正好组成一个三角形。这叫**逆运动学**。',
        en: 'By trial it takes time. A robot calculates it with triangles, because upper arm, forearm and the line to the goal form one. This is called **inverse kinematics**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'griff', hide: true, locked: ['a', 'b'] },
      text: {
        de: 'Der Arm hat zwei Gelenke und bewegt sich nur in dieser Ebene. Wie viele Stellungen bringen die Hand zu **derselben** Schraube?',
        zh: '机械臂有两个关节，只在这个平面里运动。有几种姿势能让手到达**同一颗**螺丝？',
        en: 'The arm has two joints and moves only in this plane. How many positions bring the hand to **the same** screw?'
      },
      options: [{ de: 'genau eine', zh: '只有一种', en: 'exactly one' }, { de: 'zwei', zh: '两种', en: 'two' }, { de: 'beliebig viele', zh: '无数种', en: 'any number' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'griff', a: 20, b: 60, pfosten: false, reset: true },
      text: {
        de: 'Eine Lösung ist eingestellt. Finde die **andere**: Der Ellbogen soll nach oben zeigen.',
        zh: '已经摆好了一种。找出**另一种**：让肘关节朝上。',
        en: 'One solution is set. Find the **other**: the elbow is to point upwards.'
      },
      goal: s => s.seen.includes('g:unten') && s.seen.includes('g:oben'),
      done: {
        de: 'Schulter 80°, Ellbogen −60°. Das Dreieck aus den beiden Armteilen lässt sich an der Linie zum Ziel **spiegeln**. Du kennst das: Auch du kannst mit gesenktem oder mit gehobenem Ellbogen nach etwas greifen.',
        zh: '肩 80°，肘 −60°。两段手臂组成的三角形，可以沿着到目标的连线**翻折**。你也熟悉：伸手拿东西时，肘可以朝下，也可以抬起来。',
        en: 'Shoulder 80°, elbow −60°. The triangle made of the two parts of the arm can be **mirrored** in the line to the goal. You know this: you too can reach for something with your elbow low or raised.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'griff', a: 100, b: -30, pfosten: true, reset: true },
      text: {
        de: 'Nun steht ein **Pfosten** im Weg. Erreiche die Schraube, ohne ihn zu berühren.',
        zh: '现在有一根**柱子**挡路。不碰到它，够到螺丝。',
        en: 'Now a **post** is in the way. Reach the screw without touching it.'
      },
      goal: s => s.seen.includes('p'),
      done: {
        de: 'Nur die Stellung mit dem Ellbogen **oben** ist frei. Zwei Lösungen zu haben ist also kein Ärger, sondern ein Vorteil. Fabrikroboter haben meist sechs Gelenke und damit noch mehr Auswahl.',
        zh: '只有肘关节**朝上**的姿势走得通。所以有两种解不是麻烦，而是优势。工厂机器人通常有六个关节，选择更多。',
        en: 'Only the position with the elbow **up** is free. So having two solutions is no trouble but an advantage. Factory robots usually have six joints and thus even more choice.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fehler', r: 1, hide: true, locked: ['r'] },
      text: {
        de: 'Der Motor in der Schulter liegt um nur **0,1°** daneben. Bei 1 m Reichweite landet die Hand 1,7 mm daneben. Wie viel ist es bei **2 m**?',
        zh: '肩部电机只偏了 **0.1°**。伸出 1 m 时，手偏 1.7 mm。**2 m** 时偏多少？',
        en: 'The motor in the shoulder is off by only **0.1°**. At 1 m of reach the hand lands 1.7 mm off. How much is it at **2 m**?'
      },
      options: [
        { de: 'auch 1,7 mm', zh: '也是 1.7 mm', en: 'also 1.7 mm' },
        { de: 'etwa 7 mm', zh: '约 7 mm', en: 'about 7 mm' },
        { de: 'etwa 3,5 mm', zh: '约 3.5 mm', en: 'about 3.5 mm' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fehler', r: 1, reset: true },
      text: { de: 'Miss bei **1 m**, **2 m** und **3 m**.', zh: '在 **1 m**、**2 m** 和 **3 m** 处测量。', en: 'Measure at **1 m**, **2 m** and **3 m**.' },
      goal: s => [1, 2, 3].every(r => s.seen.includes('r:' + r)),
      done: {
        de: '1,7 mm, 3,5 mm, 5,2 mm: Der Fehler wächst mit der Reichweite. Darum sind die Getriebe in der Schulter die genauesten und teuersten. Ein guter Fabrikroboter trifft dieselbe Stelle auf weniger als 0,1 mm genau wieder.',
        zh: '1.7 mm、3.5 mm、5.2 mm：误差随伸出距离增大。所以肩部的减速器最精密、最贵。好的工厂机器人能重复回到同一位置，误差不到 0.1 mm。',
        en: '1.7 mm, 3.5 mm, 5.2 mm: the error grows with the reach. That is why the gears in the shoulder are the most exact and most expensive. A good factory robot hits the same place again to less than 0.1 mm.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'strecken', b1: 90, reset: true },
      text: {
        de: 'Noch eine Überraschung: Der Ellbogen streckt sich jedes Mal um **10°** weiter. Vergleiche **90°** mit **15°**.',
        zh: '还有一个意外：肘关节每次再伸直 **10°**。比较 **90°** 和 **15°**。',
        en: 'One more surprise: the elbow straightens by **10°** more each time. Compare **90°** with **15°**.'
      },
      goal: s => s.seen.includes('b:90') && s.seen.includes('b:15'),
      done: {
        de: '59 mm gegen nur 8 mm! Fast gestreckt bewirkt der Ellbogen kaum noch etwas. Um dort schnell nach außen zu fahren, müssten die Motoren rasen. Deshalb meiden Roboter die ganz gestreckte Stellung.',
        zh: '59 mm 对只有 8 mm！手臂快伸直时，肘关节几乎不起作用。要在那里快速向外移动，电机就得飞转。所以机器人会避开完全伸直的姿势。',
        en: '59 mm against only 8 mm! Almost stretched, the elbow has hardly any effect. To move outwards fast there, the motors would have to race. That is why robots avoid the fully stretched position.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Beide Armteile sind 50 cm lang. Das Ziel ist genau 1 m entfernt. Wie viele Stellungen gibt es?',
            zh: '两段手臂各长 50 cm，目标正好在 1 m 处。有几种姿势？',
            en: 'Both parts of the arm are 50 cm long. The goal is exactly 1 m away. How many positions are there?'
          },
          options: [{ de: 'keine', zh: '没有', en: 'none' }, { de: 'eine', zh: '一种', en: 'one' }, { de: 'zwei', zh: '两种', en: 'two' }],
          answer: 1,
          explain: {
            de: 'Der Arm ist gerade gestreckt, das Spiegelbild sieht gleich aus.',
            zh: '手臂正好伸直，翻折后还是一样。',
            en: 'The arm is stretched straight, its mirror image looks the same.'
          }
        },
        {
          q: { de: 'Welche Frage ist die Rückwärtsrechnung?', zh: '哪个问题是逆运动学？', en: 'Which question is inverse kinematics?' },
          options: [
            { de: 'Wo ist die Hand, wenn die Winkel 20° und 60° sind?', zh: '角度是 20° 和 60° 时，手在哪里？', en: 'Where is the hand if the angles are 20° and 60°?' },
            { de: 'Wie schwer ist der Arm?', zh: '手臂有多重？', en: 'How heavy is the arm?' },
            { de: 'Welche Winkel bringen die Hand an diesen Ort?', zh: '哪些角度能把手送到这个位置？', en: 'Which angles bring the hand to this place?' }
          ],
          answer: 2,
          explain: { de: 'Gegeben ist der Ort, gesucht sind die Winkel.', zh: '已知位置，求角度。', en: 'The place is given, the angles are wanted.' }
        },
        {
          q: {
            de: 'In welchem Gelenk stört ein kleiner Winkelfehler am meisten, wenn der Arm weit ausgestreckt ist?',
            zh: '手臂伸得很远时，哪个关节的小误差影响最大？',
            en: 'In which joint does a small error of angle matter most when the arm is stretched far out?'
          },
          options: [
            { de: 'in der Schulter', zh: '肩关节', en: 'in the shoulder' },
            { de: 'im Ellbogen', zh: '肘关节', en: 'in the elbow' },
            { de: 'im Handgelenk', zh: '腕关节', en: 'in the wrist' }
          ],
          answer: 0,
          explain: { de: 'Sie ist am weitesten von der Hand entfernt.', zh: '它离手最远。', en: 'It is farthest from the hand.' }
        }
      ]
    }
  ]
});
