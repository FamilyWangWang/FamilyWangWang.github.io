/* TM-C08 · Der Hubschrauber: steuern mit der Taumelscheibe / 直升机：用倾斜盘操纵 / The helicopter: steering with the swash plate */
Lab.lesson({
  id: 'TM-C08',
  requires: [{ src: 'sims/heli3d.js', module: true }],
  sim: () => Sims.heli3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schweben', koll: 0, reset: true, locked: ['koll'] },
      text: {
        de: 'Eine Drohne steigt, indem ihre Rotoren schneller drehen. Beim Hubschrauber ist das anders: Sein großer Rotor dreht sich immer **gleich schnell**. Er wäre viel zu träge.\n\nStattdessen lässt sich jedes Blatt um seine lange Achse drehen. Steht es flach, erzeugt es keinen Auftrieb. Steht es schräg, drückt es Luft nach unten.',
        zh: '无人机上升，是让旋翼转得更快。直升机不一样：它的大旋翼总是以**同样的转速**转动，因为它太重，来不及变速。\n\n办法是让每片桨叶绕自己的长轴转动。放平时没有升力，斜起来就把空气往下压。',
        en: 'A drone rises by turning its rotors faster. A helicopter is different: its large rotor always turns at the **same speed**. It would be much too sluggish.\n\nInstead every blade can be turned about its long axis. If it lies flat, it creates no lift. If it is slanted, it pushes air downwards.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schweben', koll: 0, reset: true },
      text: {
        de: 'Der Hubschrauber wiegt 30 kN. Finde den Blattwinkel, bei dem er **schwebt**. Lass ihn dann mit **8°** steigen.',
        zh: '直升机重 30 kN。找出让它**悬停**的桨叶角度，再用 **8°** 让它上升。',
        en: 'The helicopter weighs 30 kN. Find the blade angle at which it **hovers**. Then let it rise with **8°**.'
      },
      goal: s => s.seen.includes('c:5') && s.seen.includes('c:8'),
      done: {
        de: 'Bei **5°** sind Auftrieb und Gewicht gleich. Mit dem Hebel links neben dem Sitz verstellt der Pilot alle Blätter gemeinsam. Der Rotor bleibt gleich schnell, nur der Motor muss stärker schieben.',
        zh: '**5°** 时升力等于重量。驾驶员用座椅左边的操纵杆同时改变所有桨叶。旋翼转速不变，只是发动机要更用力。',
        en: 'At **5°** lift and weight are equal. With the lever on the left of the seat the pilot adjusts all the blades together. The rotor keeps its speed, only the engine has to push harder.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'taumel', kipp: 0, hide: true, locked: ['kipp'] },
      text: {
        de: 'Jetzt soll er **vorwärts** fliegen. Dazu muss sich der Rotor nach vorn neigen. Wo braucht er dafür mehr Auftrieb?',
        zh: '现在要**向前**飞，旋翼必须前倾。哪里需要更大的升力？',
        en: 'Now it is to fly **forwards**. For this the rotor has to tilt forwards. Where does it need more lift?'
      },
      options: [
        { de: 'vorn', zh: '前面', en: 'at the front' },
        { de: 'hinten', zh: '后面', en: 'at the back' },
        { de: 'überall gleich viel mehr', zh: '到处都同样增加', en: 'equally more everywhere' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'taumel', kipp: 0, reset: true },
      text: {
        de: 'Kippe die gelbe **Taumelscheibe** um 2° nach vorn und dann um 2° nach hinten. Beobachte ein einzelnes Blatt auf seiner Runde.',
        zh: '把黄色的**倾斜盘**向前倾 2°，再向后倾 2°。盯住一片桨叶，看它转一圈的变化。',
        en: 'Tilt the yellow **swash plate** by 2° forwards and then by 2° backwards. Watch a single blade on its round.'
      },
      goal: s => s.seen.includes('t:2') && s.seen.includes('t:-2'),
      done: {
        de: 'Die Scheibe ist gekippt, aber sie dreht unten nicht mit. Oben gleiten Stangen auf ihr im Kreis und stellen jedes Blatt **bei jeder Runde** hinten steiler und vorn flacher. So hebt sich das Heck, und der Rotor zieht nach vorn. (In Wirklichkeit wird die Verstellung etwas früher ausgelöst.)',
        zh: '盘子倾斜了，下半部分并不转动。上面的拉杆沿着它转圈，让每片桨叶**每转一圈**都在后面变陡、在前面变平。于是机尾抬起，旋翼向前拉。（实际上，调整要提前一点开始。）',
        en: 'The plate is tilted, but its lower part does not turn. Above, rods glide round on it and set every blade steeper at the back and flatter at the front **on every round**. So the tail lifts and the rotor pulls forwards. (In reality the adjustment is triggered a little earlier.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vorwaerts', v: 250, hide: true, locked: ['v', 'aus'] },
      text: {
        de: 'Von oben gesehen dreht der Rotor links herum: **Rechts** laufen die Blätter nach vorn, links nach hinten. Der Hubschrauber fliegt nun mit 250 km/h. Alle Blätter haben denselben Winkel. Welche Seite trägt mehr?',
        zh: '从上往下看，旋翼逆时针转：**右侧**桨叶向前扫，左侧向后扫。直升机以 250 km/h 飞行，所有桨叶角度相同。哪一侧升力更大？',
        en: 'Seen from above, the rotor turns anticlockwise: on the **right** the blades move forwards, on the left backwards. The helicopter now flies at 250 km/h. All blades have the same angle. Which side carries more?'
      },
      options: [{ de: 'die rechte', zh: '右侧', en: 'the right' }, { de: 'die linke', zh: '左侧', en: 'the left' }, { de: 'beide gleich viel', zh: '两侧一样', en: 'both the same' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'vorwaerts', v: 0, aus: false, reset: true },
      text: { de: 'Fliege mit **250 km/h** und schalte dann den Ausgleich ein.', zh: '以 **250 km/h** 飞行，然后打开调整。', en: 'Fly at **250 km/h** and then switch on the balancing.' },
      goal: s => s.seen.includes('v:250') && s.seen.includes('a:250'),
      done: {
        de: 'Rechts treffen die Blattspitzen mit 289 m/s auf die Luft, links nur mit 151 m/s. Bei gleichem Winkel trüge die rechte Seite 3,7-mal so viel! Deshalb werden die Blätter rechts flacher und links steiler gestellt, wieder bei jeder Runde.',
        zh: '右侧桨尖以 289 m/s 迎向空气，左侧只有 151 m/s。角度相同的话，右侧升力是左侧的 3.7 倍！所以每转一圈，桨叶都要在右边变平、左边变陡。',
        en: 'On the right the blade tips meet the air at 289 m/s, on the left at only 151 m/s. With the same angle the right side would carry 3.7 times as much! That is why the blades are set flatter on the right and steeper on the left, again on every round.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'vorwaerts', v: 300, aus: true },
      text: {
        de: 'Daraus folgt eine Grenze: Je schneller der Flug, desto langsamer die Luft links. Irgendwann reißt sie dort ab. Darum schaffen gewöhnliche Hubschrauber kaum mehr als 350 km/h.\n\nUnd der kleine Rotor am Heck? Der Motor dreht den großen Rotor in eine Richtung, also will sich der Rumpf in die andere drehen. Der **Heckrotor** hält dagegen.',
        zh: '由此产生一个极限：飞得越快，左侧的气流越慢，到某个时候就会失速。所以普通直升机很难超过 350 km/h。\n\n机尾的小旋翼呢？发动机把大旋翼往一个方向转，机身就想往另一个方向转。**尾桨**就是来顶住它的。',
        en: 'From this follows a limit: the faster the flight, the slower the air on the left. At some point the flow breaks away there. That is why ordinary helicopters hardly manage more than 350 km/h.\n\nAnd the small rotor at the tail? The engine turns the large rotor one way, so the body wants to turn the other way. The **tail rotor** holds against it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Pilot möchte steigen, ohne sich zu neigen. Was verstellt er?',
            zh: '驾驶员想垂直上升，不倾斜。他调什么？',
            en: 'The pilot wants to climb without tilting. What is adjusted?'
          },
          options: [
            { de: 'die Drehzahl des Rotors', zh: '旋翼转速', en: 'the speed of the rotor' },
            { de: 'die Neigung der Taumelscheibe', zh: '倾斜盘的倾角', en: 'the tilt of the swash plate' },
            { de: 'den Winkel aller Blätter gemeinsam', zh: '所有桨叶的角度一起调', en: 'the angle of all the blades together' }
          ],
          answer: 2,
          explain: { de: 'Die Taumelscheibe wird dazu als Ganzes gehoben.', zh: '倾斜盘整体升高。', en: 'For this the swash plate is lifted as a whole.' }
        },
        {
          q: { de: 'Der Heckrotor fällt im Schwebeflug aus. Was passiert?', zh: '悬停时尾桨坏了。会怎样？', en: 'The tail rotor fails while hovering. What happens?' },
          options: [
            { de: 'Der Hubschrauber fällt wie ein Stein.', zh: '直升机像石头一样掉下来。', en: 'The helicopter falls like a stone.' },
            { de: 'Der Rumpf beginnt sich zu drehen.', zh: '机身开始旋转。', en: 'The body begins to spin.' },
            { de: 'Der Hauptrotor bleibt stehen.', zh: '主旋翼停转。', en: 'The main rotor stops.' }
          ],
          answer: 1,
          explain: { de: 'Nichts hält dem Drehmoment des Hauptrotors mehr stand.', zh: '没有东西再抵消主旋翼的扭矩。', en: 'Nothing holds against the torque of the main rotor any more.' }
        },
        {
          q: {
            de: 'Der Rotor hat Blattspitzen mit 200 m/s, der Hubschrauber fliegt 50 m/s. Wie schnell trifft die Luft die Spitze auf der Seite, die nach hinten läuft?',
            zh: '桨尖速度 200 m/s，直升机以 50 m/s 飞行。在向后扫的一侧，空气以多大速度迎向桨尖？',
            en: 'The rotor has blade tips at 200 m/s, the helicopter flies at 50 m/s. How fast does the air meet the tip on the side that moves backwards?'
          },
          options: [{ de: '150 m/s', zh: '150 m/s', en: '150 m/s' }, { de: '200 m/s', zh: '200 m/s', en: '200 m/s' }, { de: '250 m/s', zh: '250 m/s', en: '250 m/s' }],
          answer: 0,
          explain: { de: '200 − 50 = 150', zh: '200 − 50 = 150', en: '200 − 50 = 150' }
        }
      ]
    }
  ]
});
