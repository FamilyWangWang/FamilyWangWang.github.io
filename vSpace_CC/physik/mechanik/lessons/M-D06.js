/* M-D06 · Drehmoment und Gleichgewicht / 力矩与转动平衡 / Torque and rotational equilibrium */
Lab.lesson({
  id: 'M-D06',
  requires: [{ src: 'sims/rot3d.js', module: true }],
  sim: () => Sims.rot3d({ mode: 'torque', r2: 20, al: 90 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'torque', r2: 20, al: 90, locked: ['r2', 'al'] },
      text: {
        de: 'Eine Holzscheibe (Radius 20 cm) kann sich um eine waagerechte Achse drehen. Links hängt eine Last von **200 g** im Abstand **r₁ = 10 cm** von der Achse (Gewichtskraft 1,96 N). Allein würde sie die Scheibe gegen den Uhrzeigersinn drehen.\n\nRechts ist ein Kraftmesser im Abstand **r₂** eingehängt. Er hält die Scheibe im Gleichgewicht. Wie groß seine Kraft sein muss, hängt davon ab, **wo** und **in welcher Richtung** er zieht.',
        zh: '一块木圆盘（半径 20 cm）可以绕水平轴转动。左边距转轴 **r₁ = 10 cm** 处挂着 **200 g** 的负载（重力 1.96 N）。单独作用时，它会使圆盘逆时针转动。\n\n右边距转轴 **r₂** 处挂着一个测力计，它使圆盘保持平衡。测力计需要多大的力，取决于它在**哪里**拉、朝**哪个方向**拉。',
        en: 'A wooden disc (radius 20 cm) can turn about a horizontal axle. On the left a load of **200 g** hangs at a distance **r₁ = 10 cm** from the axle (weight 1.96 N). On its own it would turn the disc anticlockwise.\n\nOn the right a spring balance is hooked in at the distance **r₂**. It holds the disc in equilibrium. How large its force must be depends on **where** and **in which direction** it pulls.'
      }
    },
    {
      type: 'predict',
      sim: { r2: 10, al: 90, hideF: true, locked: ['r2', 'al'] },
      text: {
        de: 'Bei r₂ = 20 cm (senkrecht zum Radius gezogen) zeigt der Kraftmesser 0,98 N. Jetzt hängt er bei **r₂ = 10 cm** und zieht wieder senkrecht zum Radius. Welche Kraft braucht man für das Gleichgewicht?',
        zh: '在 r₂ = 20 cm 处（垂直于半径拉）测力计示数为 0.98 N。现在把它挂在 **r₂ = 10 cm** 处，仍然垂直于半径拉。要保持平衡需要多大的力？',
        en: 'At r₂ = 20 cm (pulling perpendicular to the radius) the spring balance reads 0.98 N. Now it hangs at **r₂ = 10 cm** and again pulls perpendicular to the radius. What force is needed for equilibrium?'
      },
      options: [
        { de: 'Doppelt so viel: 1,96 N', zh: '两倍：1.96 N', en: 'Twice as much: 1.96 N' },
        { de: 'Halb so viel: 0,49 N', zh: '一半：0.49 N', en: 'Half as much: 0.49 N' },
        { de: 'Gleich viel: 0,98 N', zh: '一样：0.98 N', en: 'The same: 0.98 N' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { al: 90, hideF: false, locked: ['al'] },
      text: {
        de: 'Hänge den Kraftmesser nacheinander bei **r₂ = 5, 10, 15 und 20 cm** ein (immer senkrecht zum Radius). Vergleiche jeweils das Produkt F · r₂.',
        zh: '依次把测力计挂在 **r₂ = 5、10、15、20 cm** 处（始终垂直于半径拉）。比较每次的乘积 F · r₂。',
        en: 'Hook the spring balance in at **r₂ = 5, 10, 15 and 20 cm** in turn (always perpendicular to the radius). Compare the product F · r₂ each time.'
      },
      goal: s => [5, 10, 15, 20].every(r => s.seen.includes(`F:${r}:90`)),
      done: {
        de: 'F = 3,92 N · 1,96 N · 1,31 N · 0,98 N. Jedes Mal ist **F · r₂ = 0,196 N·m**, genau so viel wie auf der Lastseite: 1,96 N · 0,10 m. Dieses Produkt aus Kraft und Abstand heißt [[drehmoment]] M. Gleichgewicht herrscht, wenn das linksdrehende und das rechtsdrehende Drehmoment gleich groß sind.',
        zh: 'F = 3.92 N · 1.96 N · 1.31 N · 0.98 N。每次都有 **F · r₂ = 0.196 N·m**，正好等于负载一侧的 1.96 N × 0.10 m。力与距离的这个乘积叫做[[drehmoment]] M。当使物体逆时针转动和顺时针转动的力矩大小相等时，物体处于平衡状态。',
        en: 'F = 3.92 N · 1.96 N · 1.31 N · 0.98 N. Each time **F · r₂ = 0.196 N·m**, exactly as much as on the load side: 1.96 N × 0.10 m. This product of force and distance is called the [[drehmoment]] M. There is equilibrium when the anticlockwise and the clockwise torques are equally large.'
      }
    },
    {
      type: 'predict',
      sim: { r2: 20, al: 30, hideF: true, locked: ['r2', 'al'] },
      text: {
        de: 'Der Kraftmesser hängt wieder bei r₂ = 20 cm, zieht aber jetzt **schräg**: unter α = 30° zum Radius statt unter 90°. Welche Kraft braucht man jetzt für das Gleichgewicht?',
        zh: '测力计又挂在 r₂ = 20 cm 处，但现在**斜着**拉：与半径成 α = 30°，而不是 90°。现在要保持平衡需要多大的力？',
        en: 'The spring balance hangs at r₂ = 20 cm again, but now pulls **at a slant**: at α = 30° to the radius instead of 90°. What force is needed for equilibrium now?'
      },
      options: [
        { de: 'Mehr als 0,98 N', zh: '大于 0.98 N', en: 'More than 0.98 N' },
        { de: 'Weniger als 0,98 N', zh: '小于 0.98 N', en: 'Less than 0.98 N' },
        { de: 'Genau 0,98 N, der Angriffspunkt ist ja derselbe', zh: '正好 0.98 N，因为作用点没变', en: 'Exactly 0.98 N, the point of action is the same after all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { r2: 20, hideF: false, locked: ['r2'] },
      text: {
        de: 'Lass r₂ = 20 cm und stelle nacheinander **α = 60°, 45° und 30°** ein. Achte in der Skizze auf die grüne Strecke: den Abstand der Achse von der Wirkungslinie der Kraft (gestrichelt).',
        zh: '保持 r₂ = 20 cm，依次设置 **α = 60°、45° 和 30°**。注意示意图中的绿色线段：转轴到力的作用线（虚线）的距离。',
        en: 'Keep r₂ = 20 cm and set **α = 60°, 45° and 30°** in turn. In the sketch watch the green segment: the distance from the axle to the line of action of the force (dashed).'
      },
      goal: s => [60, 45, 30].every(a => s.seen.includes(`F:20:${a}`)),
      done: {
        de: 'F = 1,13 N · 1,39 N · 1,96 N. Je schräger, desto größer die Kraft. Entscheidend ist nicht r₂, sondern der [[hebelarm]] a = r₂ · sin α, der senkrechte Abstand von der Achse zur Wirkungslinie. Bei 30° ist a = 10 cm, also halb so groß wie bei 90°, und man braucht doppelt so viel Kraft. Es gilt immer **F · a = 0,196 N·m**.',
        zh: 'F = 1.13 N · 1.39 N · 1.96 N。拉得越斜，所需的力越大。起决定作用的不是 r₂，而是[[hebelarm]] a = r₂ · sin α，即转轴到力的作用线的垂直距离。30° 时 a = 10 cm，只有 90° 时的一半，所以需要两倍的力。总有 **F · a = 0.196 N·m**。',
        en: 'F = 1.13 N · 1.39 N · 1.96 N. The more slanted, the larger the force. What matters is not r₂ but the [[hebelarm]] a = r₂ · sin α, the perpendicular distance from the axle to the line of action. At 30° a = 10 cm, half as much as at 90°, so you need twice the force. It is always **F · a = 0.196 N·m**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Das [[drehmoment]] beschreibt, wie stark eine Kraft einen Körper um eine Achse dreht:\n\n<span class="formula">M = F · a = F · r · sin α</span>\n\nEinheit: 1 N·m. Dabei ist r der Abstand des Angriffspunkts von der Achse und α der Winkel zwischen Kraft und Radius. Zieht die Kraft genau in Richtung des Radius (α = 0°), ist M = 0: Sie dreht gar nicht.\n\nEin Körper ist im **Drehgleichgewicht**, wenn die Summe der linksdrehenden gleich der Summe der rechtsdrehenden Drehmomente ist.\n\nBeispiele:\n<ul><li>Die Türklinke sitzt weit weg von den Scharnieren: großer Hebelarm, kleine Kraft.</li><li>Ein langer Schraubenschlüssel löst festsitzende Schrauben leichter.</li><li>Beim Fahrrad wirkt die Kraft am Pedal am besten, wenn die Kurbel waagerecht steht.</li></ul>',
        zh: '[[drehmoment]]描述一个力使物体绕轴转动的效果有多强：\n\n<span class="formula">M = F · a = F · r · sin α</span>\n\n单位：1 N·m。其中 r 是作用点到转轴的距离，α 是力与半径之间的夹角。如果力恰好沿半径方向（α = 0°），则 M = 0：它根本不能使物体转动。\n\n当使物体逆时针转动的力矩之和等于使其顺时针转动的力矩之和时，物体处于**转动平衡**状态。\n\n例子：\n<ul><li>门把手装在远离门铰链的地方：力臂大，所需的力小。</li><li>用长扳手更容易拧松很紧的螺丝。</li><li>骑自行车时，曲柄处于水平位置时踩踏板最省力。</li></ul>',
        en: 'The [[drehmoment]] describes how strongly a force turns a body about an axis:\n\n<span class="formula">M = F · a = F · r · sin α</span>\n\nUnit: 1 N·m. Here r is the distance of the point of action from the axis and α the angle between the force and the radius. If the force pulls exactly along the radius (α = 0°), M = 0: it does not turn at all.\n\nA body is in **rotational equilibrium** when the sum of the anticlockwise torques equals the sum of the clockwise torques.\n\nExamples:\n<ul><li>The door handle sits far from the hinges: large lever arm, small force.</li><li>A long spanner loosens tight screws more easily.</li><li>On a bicycle the force on the pedal works best when the crank is horizontal.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[drehmoment]] M = F · a, mit dem [[hebelarm]] a = r · sin α (senkrechter Abstand Achse – Wirkungslinie).</li><li>Doppelter Hebelarm → halbe Kraft für dasselbe Drehmoment.</li><li>Gleichgewicht: Summe der linksdrehenden = Summe der rechtsdrehenden Drehmomente.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[drehmoment]] M = F · a，其中[[hebelarm]] a = r · sin α（转轴到力的作用线的垂直距离）。</li><li>力臂加倍 → 产生同样的力矩只需一半的力。</li><li>平衡条件：逆时针力矩之和 = 顺时针力矩之和。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[drehmoment]] M = F · a, with the [[hebelarm]] a = r · sin α (perpendicular distance axis – line of action).</li><li>Twice the lever arm → half the force for the same torque.</li><li>Equilibrium: sum of the anticlockwise torques = sum of the clockwise torques.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Du ziehst am Ende eines 25 cm langen Schraubenschlüssels mit 40 N, senkrecht zum Schlüssel. Wie groß ist das Drehmoment auf die Schraube?', zh: '你在一把 25 cm 长的扳手末端垂直于扳手施加 40 N 的力。作用在螺丝上的力矩有多大？', en: 'You pull at the end of a 25 cm spanner with 40 N, perpendicular to the spanner. How large is the torque on the screw?' },
          options: [{ de: '10 N·m', zh: '10 N·m', en: '10 N·m' }, { de: '1000 N·m', zh: '1000 N·m', en: '1000 N·m' }, { de: '1,6 N·m', zh: '1.6 N·m', en: '1.6 N·m' }],
          answer: 0,
          explain: { de: 'M = F · a = 40 N · 0,25 m = 10 N·m. Der Abstand muss in Metern eingesetzt werden.', zh: 'M = F · a = 40 N × 0.25 m = 10 N·m。距离必须用米作单位代入。', en: 'M = F · a = 40 N × 0.25 m = 10 N·m. The distance must be put in in metres.' }
        },
        {
          q: { de: 'Eine Kraft von 10 N greift 0,5 m von der Achse entfernt an, unter 30° zum Radius. Wie groß ist das Drehmoment?', zh: '一个 10 N 的力作用在距转轴 0.5 m 处，与半径成 30°。力矩有多大？', en: 'A force of 10 N acts 0.5 m from the axis, at 30° to the radius. How large is the torque?' },
          options: [{ de: '2,5 N·m', zh: '2.5 N·m', en: '2.5 N·m' }, { de: '5 N·m', zh: '5 N·m', en: '5 N·m' }, { de: '4,3 N·m', zh: '4.3 N·m', en: '4.3 N·m' }],
          answer: 0,
          explain: { de: 'Hebelarm a = 0,5 m · sin 30° = 0,25 m, also M = 10 N · 0,25 m = 2,5 N·m. 5 N·m gälte nur, wenn die Kraft senkrecht zum Radius zöge.', zh: '力臂 a = 0.5 m × sin 30° = 0.25 m，所以 M = 10 N × 0.25 m = 2.5 N·m。只有当力垂直于半径时才是 5 N·m。', en: 'Lever arm a = 0.5 m × sin 30° = 0.25 m, so M = 10 N × 0.25 m = 2.5 N·m. 5 N·m would only hold if the force pulled perpendicular to the radius.' }
        },
        {
          q: { de: 'Du drückst senkrecht gegen eine Tür. Wo musst du drücken, damit du sie mit der kleinsten Kraft aufdrehen kannst?', zh: '你垂直于门面推门。推哪里时，用最小的力就能把门推开？', en: 'You push perpendicular against a door. Where must you push to open it with the smallest force?' },
          options: [{ de: 'Am Rand, möglichst weit weg von den Scharnieren', zh: '门边缘，离铰链尽量远的地方', en: 'At the edge, as far from the hinges as possible' }, { de: 'Dicht neben den Scharnieren', zh: '紧挨着铰链的地方', en: 'Right next to the hinges' }, { de: 'Das ist egal, es kommt nur auf die Kraft an.', zh: '无所谓，只取决于力的大小。', en: 'It makes no difference, only the force matters.' }],
          answer: 0,
          explain: { de: 'Für dasselbe Drehmoment M = F · a braucht man bei großem Hebelarm a die kleinste Kraft. Am weitesten von der Drehachse (den Scharnieren) ist der Rand der Tür – deshalb sitzt dort die Klinke.', zh: '要产生同样的力矩 M = F · a，力臂 a 越大，所需的力越小。离转轴（铰链）最远的是门的边缘——所以门把手装在那里。', en: 'For the same torque M = F · a the largest lever arm a needs the smallest force. The edge of the door is farthest from the axis (the hinges) – that is why the handle is there.' }
        },
        {
          q: { de: 'Am Rand der Scheibe zieht eine Kraft genau in Richtung des Radius nach außen. Welches Drehmoment übt sie aus?', zh: '在圆盘边缘，一个力恰好沿半径方向向外拉。它产生的力矩是多少？', en: 'At the edge of the disc a force pulls exactly along the radius, outwards. What torque does it exert?' },
          options: [{ de: 'Null', zh: '零', en: 'Zero' }, { de: 'Das größtmögliche', zh: '最大可能的力矩', en: 'The largest possible one' }, { de: 'Halb so viel wie senkrecht dazu', zh: '垂直拉时的一半', en: 'Half as much as perpendicular to it' }],
          answer: 0,
          explain: { de: 'Die Wirkungslinie geht durch die Achse, der Hebelarm ist a = r · sin 0° = 0. Also ist M = 0: Die Kraft zieht nur an der Achse, sie dreht die Scheibe nicht.', zh: '力的作用线通过转轴，力臂 a = r · sin 0° = 0。所以 M = 0：这个力只是拉转轴，不会使圆盘转动。', en: 'The line of action passes through the axis, the lever arm is a = r · sin 0° = 0. So M = 0: the force only pulls on the axle, it does not turn the disc.' }
        }
      ]
    }
  ]
});
