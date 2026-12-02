/* M-D03 · Impuls und Stöße / 动量与碰撞 / Momentum and collisions */
Lab.lesson({
  id: 'M-D03',
  requires: ['sims/collide.js', { src: 'sims/collide3d.js', module: true }],
  sim: () => Sims.collide3d({ m1: 200, m2: 200, type: 'elastic' }),
  steps: [
    {
      type: 'explain',
      sim: { m1: 200, m2: 200, type: 'elastic', records: [], locked: ['m1', 'm2', 'type', 'start', 'record'] },
      text: {
        de: 'Billardkugeln, Autos bei einem Unfall, Spielzeugautos auf dem Teppich: Wenn zwei Körper zusammenstoßen, ändern sich ihre Geschwindigkeiten. Gibt es dabei etwas, das gleich bleibt?\n\nAuf einer **Luftkissenbahn** schweben zwei Gleiter auf einem dünnen Luftpolster – fast ohne Reibung. Gleiter 1 wird mit 0,40 m/s auf Gleiter 2 geschossen, der in der Mitte ruht. Vorne und hinten haben sie Federbügel als Puffer.\n\nZwei Lichtschranken A und B speichern die Dunkelzeit Δt jeder 5 cm breiten Fahne. Daraus folgt die Geschwindigkeit v = b / Δt. (Nach links fahrend zählt sie negativ.)',
        zh: '台球相撞、汽车事故、地毯上的玩具车：两个物体相撞时，它们的速度都会改变。在这个过程中，有没有什么量是保持不变的？\n\n在**气垫导轨**上，两个滑块浮在一层薄薄的气垫上——几乎没有摩擦。滑块 1 以 0.40 m/s 的速度射向静止在中间的滑块 2。它们的前后都装有弹簧圈作为缓冲。\n\n光电门 A 和 B 记下每个 5 cm 宽挡光片的挡光时间 Δt，由此得到速度 v = b / Δt。（向左运动时速度记为负值。）',
        en: 'Billiard balls, cars in an accident, toy cars on the carpet: when two bodies collide, their speeds change. Is there anything that stays the same?\n\nOn an **air track** two gliders float on a thin cushion of air – almost without friction. Glider 1 is launched at 0.40 m/s towards glider 2, which rests in the middle. They have spring loops as bumpers.\n\nTwo light gates A and B store the dark time Δt of each 5 cm wide flag. This gives the velocity v = b / Δt. (Moving to the left counts as negative.)'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['m1', 'm2', 'type', 'start', 'record'] },
      text: {
        de: 'Beide Gleiter haben 200 g. Was passiert beim Stoß?',
        zh: '两个滑块都是 200 g。碰撞时会发生什么？',
        en: 'Both gliders have 200 g. What happens in the collision?'
      },
      options: [
        { de: 'Gleiter 1 bleibt stehen, Gleiter 2 fährt mit 0,40 m/s weiter.', zh: '滑块 1 停下，滑块 2 以 0.40 m/s 继续运动。', en: 'Glider 1 stops, glider 2 moves on at 0.40 m/s.' },
        { de: 'Beide fahren mit 0,20 m/s weiter.', zh: '两个滑块都以 0.20 m/s 继续运动。', en: 'Both move on at 0.20 m/s.' },
        { de: 'Gleiter 1 prallt mit 0,40 m/s zurück.', zh: '滑块 1 以 0.40 m/s 被弹回。', en: 'Glider 1 bounces back at 0.40 m/s.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['m1', 'm2', 'type'] },
      text: {
        de: 'Schieß Gleiter 1 ab (Klick auf ihn oder den Knopf) und trage die Messwerte ein, wenn beide Lichtschranken gemessen haben.',
        zh: '发射滑块 1（点击它或按钮），两个光电门都测出数据后，记录下来。',
        en: 'Launch glider 1 (click it or the button) and record the values once both gates have measured.'
      },
      goal: s => s.records.some(r => r.type === 'elastic' && r.m1 === 200 && r.m2 === 200),
      done: {
        de: 'Gleiter 1 bleibt stehen, Gleiter 2 übernimmt die ganze Geschwindigkeit: v₂′ = 0,40 m/s – wie bei einem geraden Stoß beim Billard.',
        zh: '滑块 1 停了下来，滑块 2 获得了全部速度：v₂′ = 0.40 m/s——就像台球的正碰一样。',
        en: 'Glider 1 stops, glider 2 takes over the whole velocity: v₂′ = 0.40 m/s – like a head-on shot in billiards.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['type'] },
      text: {
        de: 'Jetzt mit verschiedenen Massen: Miss **400 g gegen 200 g** und **200 g gegen 400 g** und trage beide ein. Vergleiche in der Tabelle die beiden Impuls-Zeilen.',
        zh: '现在换不同的质量：分别测量 **400 g 撞 200 g** 和 **200 g 撞 400 g**，把两次都记录下来。比较表格中两行动量的值。',
        en: 'Now with different masses: measure **400 g against 200 g** and **200 g against 400 g** and record both. Compare the two momentum rows in the table.'
      },
      goal: s => s.records.some(r => r.type === 'elastic' && r.m1 === 400 && r.m2 === 200) && s.records.some(r => r.type === 'elastic' && r.m1 === 200 && r.m2 === 400),
      done: {
        de: 'Der schwere Gleiter (400 g) fährt nach dem Stoß langsamer weiter (+0,13 m/s), der leichte saust mit 0,53 m/s davon. Trifft der leichte auf den schweren, prallt er zurück (−0,13 m/s).\n\nAber in jeder Spalte ist **m₁ · v₁ = m₁ · v₁′ + m₂ · v₂′**: 0,160 kg·m/s vorher und nachher, bzw. 0,080 kg·m/s.',
        zh: '重的滑块（400 g）碰后以较小的速度继续前进（+0.13 m/s），轻的以 0.53 m/s 飞快地冲出去。轻的撞重的时会被弹回（−0.13 m/s）。\n\n但是每一列都有 **m₁ · v₁ = m₁ · v₁′ + m₂ · v₂′**：碰前碰后都是 0.160 kg·m/s，或者都是 0.080 kg·m/s。',
        en: 'The heavy glider (400 g) moves on more slowly after the collision (+0.13 m/s), the light one shoots off at 0.53 m/s. When the light one hits the heavy one, it bounces back (−0.13 m/s).\n\nBut in every column **m₁ · v₁ = m₁ · v₁′ + m₂ · v₂′**: 0.160 kg·m/s before and after, or 0.080 kg·m/s.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['record'] },
      text: {
        de: 'Das Produkt aus Masse und Geschwindigkeit heißt [[impuls]]:\n\n<span class="formula">p = m · v</span>    Einheit kg·m/s\n\nDer Impuls hat eine Richtung: Nach links ist er negativ. Bei allen Stößen gilt der [[impulserhaltung]]:\n\n*Wirken keine äußeren Kräfte, ist der Gesamtimpuls vor und nach dem Stoß gleich.*\n\n<span class="formula">m₁ · v₁ + m₂ · v₂ = m₁ · v₁′ + m₂ · v₂′</span>\n\nDer Grund ist das dritte newtonsche Gesetz: Während des Stoßes drücken sich die Gleiter gleich stark und gleich lange gegenseitig weg – was der eine an Impuls verliert, gewinnt der andere.',
        zh: '质量与速度的乘积叫做[[impuls]]：\n\n<span class="formula">p = m · v</span>    单位 kg·m/s\n\n动量有方向：向左时为负。在所有碰撞中都满足[[impulserhaltung]]：\n\n*如果没有外力作用，碰撞前后的总动量相等。*\n\n<span class="formula">m₁ · v₁ + m₂ · v₂ = m₁ · v₁′ + m₂ · v₂′</span>\n\n原因是牛顿第三定律：碰撞时，两个滑块相互推开的力大小相等、作用时间相同——一个失去多少动量，另一个就得到多少动量。',
        en: 'The product of mass and velocity is called the [[impuls]]:\n\n<span class="formula">p = m · v</span>    unit kg·m/s\n\nMomentum has a direction: to the left it is negative. In every collision the [[impulserhaltung]] holds:\n\n*If no external forces act, the total momentum before and after the collision is the same.*\n\n<span class="formula">m₁ · v₁ + m₂ · v₂ = m₁ · v₁′ + m₂ · v₂′</span>\n\nThe reason is Newton\'s third law: during the collision the gliders push each other apart equally hard and for equally long – whatever momentum one loses, the other gains.'
      }
    },
    {
      type: 'predict',
      sim: { m1: 200, m2: 200, type: 'inelastic', locked: ['m1', 'm2', 'type', 'start', 'record'] },
      text: {
        de: 'Jetzt hat Gleiter 1 vorne eine Nadel und Gleiter 2 hinten Knete: Beim Stoß bleiben sie aneinander hängen. Wie schnell fahren beide (200 g + 200 g) danach zusammen weiter?',
        zh: '现在滑块 1 前端装了一根针，滑块 2 后端粘着橡皮泥：碰撞后它们粘在一起。两个滑块（200 g + 200 g）随后一起以多大的速度运动？',
        en: 'Now glider 1 has a needle at the front and glider 2 has clay at the back: in the collision they stick together. How fast do both (200 g + 200 g) move on together?'
      },
      options: [
        { de: '0,20 m/s', zh: '0.20 m/s', en: '0.20 m/s' },
        { de: '0,40 m/s', zh: '0.40 m/s', en: '0.40 m/s' },
        { de: '0,28 m/s', zh: '0.28 m/s', en: '0.28 m/s' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['type'] },
      text: {
        de: 'Miss den unelastischen Stoß mit 200 g und 200 g und trage die Werte ein. Vergleiche auch die Bewegungsenergie vorher und nachher.',
        zh: '测量 200 g 和 200 g 的完全非弹性碰撞，并记录数据。再比较碰撞前后的动能。',
        en: 'Measure the inelastic collision with 200 g and 200 g and record the values. Also compare the kinetic energy before and after.'
      },
      goal: s => s.records.some(r => r.type === 'inelastic' && r.m1 === 200 && r.m2 === 200),
      done: {
        de: 'Beide fahren mit 0,20 m/s weiter: Der Impuls ist wieder erhalten (0,080 kg·m/s). Die Bewegungsenergie aber sinkt von 16 mJ auf 8 mJ – die Hälfte wurde beim Verformen der Knete in [[innere_energie]] umgewandelt.',
        zh: '两个滑块一起以 0.20 m/s 运动：动量仍然守恒（0.080 kg·m/s）。但动能从 16 mJ 减少到 8 mJ——有一半在橡皮泥变形时转化成了[[innere_energie]]。',
        en: 'Both move on at 0.20 m/s: momentum is conserved again (0.080 kg·m/s). But the kinetic energy drops from 16 mJ to 8 mJ – half of it was converted into [[innere_energie]] when the clay was deformed.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zwei Arten von Stößen**\n\n<table><tr><th></th><th>[[elastischer_stoss]]</th><th>[[unelastischer_stoss]]</th></tr><tr><td>Impuls</td><td>bleibt erhalten</td><td>bleibt erhalten</td></tr><tr><td>Bewegungsenergie</td><td>bleibt erhalten</td><td>wird zum Teil zu innerer Energie</td></tr><tr><td>Beispiel</td><td>Billardkugeln, Federpuffer</td><td>Autounfall, Knete</td></tr></table>\n\n**Rückstoß:** Auch wenn anfangs alles ruht (Gesamtimpuls 0), gilt der Impulserhaltungssatz. Springst du von einem Boot ans Ufer, fährt das Boot rückwärts. Eine Rakete stößt Gas mit großem Impuls nach hinten aus und bekommt denselben Impuls nach vorn – sie funktioniert auch im leeren Weltraum.',
        zh: '**两类碰撞**\n\n<table><tr><th></th><th>[[elastischer_stoss]]</th><th>[[unelastischer_stoss]]</th></tr><tr><td>动量</td><td>守恒</td><td>守恒</td></tr><tr><td>动能</td><td>守恒</td><td>一部分转化为内能</td></tr><tr><td>例子</td><td>台球、弹簧缓冲</td><td>车祸、橡皮泥</td></tr></table>\n\n**反冲：** 即使开始时一切都静止（总动量为 0），动量守恒定律也成立。你从小船上跳到岸上时，小船会向后退。火箭向后喷出具有很大动量的燃气，自身就获得向前的同样大小的动量——所以它在真空的太空中也能飞行。',
        en: '**Two kinds of collisions**\n\n<table><tr><th></th><th>[[elastischer_stoss]]</th><th>[[unelastischer_stoss]]</th></tr><tr><td>momentum</td><td>conserved</td><td>conserved</td></tr><tr><td>kinetic energy</td><td>conserved</td><td>partly becomes internal energy</td></tr><tr><td>example</td><td>billiard balls, spring bumpers</td><td>car crash, clay</td></tr></table>\n\n**Recoil:** even if everything is at rest at first (total momentum 0), conservation of momentum holds. If you jump from a boat onto the bank, the boat moves backwards. A rocket pushes gas out backwards with a large momentum and gets the same momentum forwards – so it works in empty space too.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[impuls]]: **p = m · v** (mit Richtung), Einheit kg·m/s.</li><li>[[impulserhaltung]]: Ohne äußere Kräfte ist der Gesamtimpuls vor und nach einem Stoß gleich.</li><li>**[[elastischer_stoss]]:** Auch die Bewegungsenergie bleibt erhalten. **[[unelastischer_stoss]]** (die Körper bleiben zusammen): Ein Teil der Bewegungsenergie wird zu innerer Energie.</li><li>Gleiche Massen, elastisch: Die Geschwindigkeiten werden ausgetauscht.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[impuls]]：**p = m · v**（有方向），单位 kg·m/s。</li><li>[[impulserhaltung]]：没有外力时，碰撞前后的总动量相等。</li><li>[[elastischer_stoss]]中动能也守恒；[[unelastischer_stoss]]（物体粘在一起）中有一部分动能转化为内能。</li><li>质量相等的弹性碰撞：两个物体交换速度。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[impuls]]: **p = m · v** (with direction), unit kg·m/s.</li><li>[[impulserhaltung]]: without external forces the total momentum before and after a collision is the same.</li><li>In an [[elastischer_stoss]] the kinetic energy is conserved too; in an [[unelastischer_stoss]] (the bodies stick together) part of it becomes internal energy.</li><li>Equal masses, elastic: the velocities are exchanged.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen Impuls hat ein Ball (0,5 kg) mit 4 m/s?', zh: '一个以 4 m/s 运动的球（0.5 kg）的动量是多少？', en: 'What is the momentum of a ball (0.5 kg) moving at 4 m/s?' },
          options: [{ de: '2 kg·m/s', zh: '2 kg·m/s', en: '2 kg·m/s' }, { de: '8 kg·m/s', zh: '8 kg·m/s', en: '8 kg·m/s' }, { de: '4 J', zh: '4 J', en: '4 J' }],
          answer: 0,
          explain: { de: 'p = m · v = 0,5 kg · 4 m/s = 2 kg·m/s. (Joule ist die Einheit der Energie, nicht des Impulses.)', zh: 'p = m · v = 0.5 kg × 4 m/s = 2 kg·m/s。（焦耳是能量的单位，不是动量的单位。）', en: 'p = m · v = 0.5 kg × 4 m/s = 2 kg·m/s. (The joule is the unit of energy, not of momentum.)' }
        },
        {
          q: { de: 'Ein Wagen (1 kg, 3 m/s) stößt auf einen ruhenden Wagen (2 kg); beide bleiben aneinander hängen. Wie schnell sind sie danach?', zh: '一辆小车（1 kg，3 m/s）撞上一辆静止的小车（2 kg），两车粘在一起。碰后它们的速度是多少？', en: 'A cart (1 kg, 3 m/s) hits a resting cart (2 kg); they stick together. How fast are they afterwards?' },
          options: [{ de: '1 m/s', zh: '1 m/s', en: '1 m/s' }, { de: '1,5 m/s', zh: '1.5 m/s', en: '1.5 m/s' }, { de: '3 m/s', zh: '3 m/s', en: '3 m/s' }],
          answer: 0,
          explain: { de: 'Impulserhaltung: vorher 1 kg · 3 m/s = 3 kg·m/s. Danach bewegen sich 3 kg gemeinsam: v = 3 kg·m/s : 3 kg = 1 m/s.', zh: '动量守恒：碰撞前 1 kg × 3 m/s = 3 kg·m/s。碰撞后 3 kg 一起运动：v = 3 kg·m/s ÷ 3 kg = 1 m/s。', en: 'Conservation of momentum: before, 1 kg × 3 m/s = 3 kg·m/s. Afterwards 3 kg move together: v = 3 kg·m/s ÷ 3 kg = 1 m/s.' }
        },
        {
          q: { de: 'Was bleibt bei einem unelastischen Stoß erhalten?', zh: '完全非弹性碰撞中什么守恒？', en: 'What is conserved in an inelastic collision?' },
          options: [{ de: 'Nur der Impuls', zh: '只有动量', en: 'Only the momentum' }, { de: 'Nur die Bewegungsenergie', zh: '只有动能', en: 'Only the kinetic energy' }, { de: 'Impuls und Bewegungsenergie', zh: '动量和动能', en: 'Momentum and kinetic energy' }],
          answer: 0,
          explain: { de: 'Der Impuls bleibt bei jedem Stoß erhalten. Beim unelastischen Stoß wird aber ein Teil der Bewegungsenergie in Verformung und Wärme umgewandelt. Im Beispiel: vorher 4,5 J, nachher nur noch 1,5 J.', zh: '任何碰撞中动量都守恒。但在非弹性碰撞中，一部分动能转化为形变和热。在上题的例子中：碰撞前 4.5 J，碰撞后只剩 1.5 J。', en: 'Momentum is conserved in every collision. In an inelastic collision, however, part of the kinetic energy is converted into deformation and heat. In the example: 4.5 J before, only 1.5 J afterwards.' }
        },
        {
          q: { de: 'Warum kann eine Rakete im leeren Weltraum beschleunigen?', zh: '火箭为什么能在真空的太空中加速？', en: 'Why can a rocket accelerate in empty space?' },
          options: [{ de: 'Sie stößt Gas nach hinten aus und erhält den gleichen Impuls nach vorn.', zh: '它向后喷出燃气，自身获得向前的等大动量。', en: 'It pushes gas out backwards and gets the same momentum forwards.' }, { de: 'Das Gas drückt gegen die Luft hinter der Rakete.', zh: '燃气推动火箭后面的空气。', en: 'The gas pushes against the air behind the rocket.' }, { de: 'Im Weltraum gibt es keine Trägheit.', zh: '太空中没有惯性。', en: 'There is no inertia in space.' }],
          answer: 0,
          explain: { de: 'Rakete und Gas zusammen haben vorher den Gesamtimpuls null. Stößt die Rakete Gas mit Impuls nach hinten aus, bekommt sie einen gleich großen Impuls nach vorn. Dazu braucht sie keine Luft, gegen die sie sich abstößt.', zh: '火箭和燃气在开始时总动量为零。火箭向后喷出带有动量的燃气，自己就获得大小相等、方向向前的动量。为此它不需要空气来“蹬”。', en: 'Rocket and gas together start with a total momentum of zero. If the rocket throws gas out backwards with some momentum, it gets an equal momentum forwards. It needs no air to push against.' }
        }
      ]
    }
  ]
});
