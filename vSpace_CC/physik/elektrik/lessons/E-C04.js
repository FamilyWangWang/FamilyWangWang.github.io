/* E-C04 · Der Elektromotor / 电动机 / The electric motor */
Lab.lesson({
  id: 'E-C04',
  requires: ['sims/induction.js', { src: 'sims/induction3d.js', module: true }],
  sim: () => Sims.induction3d({ mode: 'motor', modes: ['motor'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'motor', modes: ['motor'], Um: 6, upol: 1, comm: false, run: false, reset: true, records: [], locked: ['mode', 'Um', 'comm', 'run', 'swapU', 'record'] },
      text: {
        de: 'Eine drehbare Spule steht zwischen dem Nord- und dem Südpol zweier Magnete. Fließt Strom durch die Spule, wird sie selbst zu einem Magneten (wie beim Elektromagneten): Ihre Pole werden von den festen Magneten angezogen bzw. abgestoßen.\n\nZuerst ist die Spule über zwei **Schleifringe** an eine 6-V-Gleichspannungsquelle angeschlossen. Die Spulenfläche steht anfangs parallel zu den Feldlinien.',
        zh: '一个可以转动的线圈位于两块磁铁的 N 极和 S 极之间。线圈通电后，它本身就变成了一个磁铁（和电磁铁一样）：它的磁极受到固定磁铁的吸引或排斥。\n\n首先，线圈通过两个**滑环**接到 6 V 直流电源上。开始时，线圈平面与磁感线平行。',
        en: 'A coil that can turn sits between the north and south poles of two magnets. When a current flows through the coil, it becomes a magnet itself (as in the electromagnet): its poles are attracted or repelled by the fixed magnets.\n\nFirst the coil is connected to a 6 V DC supply through two **slip rings**. At the start the face of the coil is parallel to the field lines.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'Um', 'comm', 'swapU', 'record'] },
      text: {
        de: 'Schalte den Strom ein (Knopf oder Klick auf die Spule) und beobachte, was die Spule tut, bis sie zur Ruhe kommt.',
        zh: '接通电流（按按钮或点击线圈），观察线圈的运动，直到它静止下来。',
        en: 'Switch the current on (button or click the coil) and watch what the coil does until it comes to rest.'
      },
      goal: s => s.seen.includes('motor|rings|stopped'),
      done: {
        de: 'Die Spule dreht sich eine Vierteldrehung, pendelt kurz hin und her und bleibt dann stehen – quer zu den Feldlinien. Dort steht ihr Nordpol dem Südpol des Magneten gegenüber und umgekehrt: Die Kräfte halten sie fest. So entsteht noch kein Motor.',
        zh: '线圈转了四分之一圈，来回摆动几下，然后停在与磁感线垂直的位置。这时线圈的 N 极正对着磁铁的 S 极，S 极正对着 N 极：磁力把它固定住了。这样还不能成为电动机。',
        en: 'The coil turns a quarter turn, swings to and fro briefly and then stops – across the field lines. There its north pole faces the magnet\'s south pole and vice versa: the forces hold it in place. That is not yet a motor.'
      }
    },
    {
      type: 'predict',
      sim: { run: false, locked: ['mode', 'Um', 'comm', 'run', 'swapU', 'record'] },
      text: {
        de: 'Was müsste man tun, damit sich die Spule weiterdreht, wenn sie quer zum Feld steht?',
        zh: '线圈与磁场垂直时，怎样做才能让它继续转动？',
        en: 'What would you have to do to keep the coil turning when it stands across the field?'
      },
      options: [
        { de: 'In genau diesem Moment die Stromrichtung in der Spule umkehren', zh: '正好在这个时刻改变线圈中的电流方向', en: 'Reverse the current in the coil at exactly that moment' },
        { de: 'Die Spannung erhöhen', zh: '提高电压', en: 'Increase the voltage' },
        { de: 'Den Strom ausschalten', zh: '断开电流', en: 'Switch the current off' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { comm: true, locked: ['mode', 'Um', 'comm', 'swapU', 'record'] },
      text: {
        de: 'Jetzt ist die Spule über einen **[[kommutator]]** angeschlossen: zwei Halbringe, die die Anschlüsse bei jeder halben Umdrehung vertauschen. Schalte den Strom ein und beobachte mindestens 2 Sekunden.',
        zh: '现在线圈通过**[[kommutator]]**连接：两个半环，每转半圈就把接线对调一次。接通电流，至少观察 2 秒。',
        en: 'Now the coil is connected through a **[[kommutator]]**: two half-rings that swap the connections every half turn. Switch the current on and watch for at least 2 seconds.'
      },
      goal: s => s.seen.includes('motor|comm|run'),
      done: {
        de: 'Die Spule dreht sich ununterbrochen: Jedes Mal, wenn sie quer zum Feld steht, kehrt der Kommutator die Stromrichtung um, ihre Pole tauschen die Plätze, und sie wird weitergedreht. Das ist ein Gleichstrom-[[elektromotor]].',
        zh: '线圈持续不断地转动：每当它转到与磁场垂直的位置时，换向器就改变电流方向，线圈的磁极互换位置，于是线圈被继续推着转动。这就是直流[[elektromotor]]。',
        en: 'The coil turns continuously: every time it stands across the field, the commutator reverses the current, its poles swap places and it is pushed on round. This is a DC [[elektromotor]].'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['Um', 'fRot', 'fU'], locked: ['mode', 'comm', 'swapU'] },
      text: {
        de: 'Lass den Motor bei **2 V, 4 V und 6 V** laufen und trage jeweils die Drehfrequenz ein (vorher jeweils warten, bis sich die Anzeige kaum noch ändert, mindestens 5 s).',
        zh: '让电动机分别在 **2 V、4 V 和 6 V** 下转动，每次等读数基本不再变化（至少 5 秒）后记录转速。',
        en: 'Run the motor at **2 V, 4 V and 6 V** and record the rotation frequency each time (each time first wait until the reading hardly changes any more, at least 5 s).'
      },
      goal: s => [2, 4, 6].every(u => s.records.some(r => r.Um === u && r.comm)),
      done: {
        de: 'Etwa 0,9 · 1,8 · 2,8 Umdrehungen pro Sekunde: Höhere Spannung – größerer Strom – größere Kräfte – schnellere Drehung. (Ganz proportional ist es nicht: Die sich drehende Spule induziert eine Gegenspannung, und Reibung bremst.)',
        zh: '大约每秒 0.9 · 1.8 · 2.8 转：电压越高——电流越大——力越大——转得越快。（并不完全成正比：转动的线圈会感应出一个反向电压，而且摩擦也会使它减速。）',
        en: 'About 0.9 · 1.8 · 2.8 turns per second: higher voltage – larger current – larger forces – faster rotation. (It is not exactly proportional: the turning coil induces a back voltage, and friction slows it down.)'
      }
    },
    {
      type: 'task',
      sim: { Um: 6, locked: ['mode', 'Um', 'comm', 'record'] },
      text: {
        de: 'Tausche die Pole der Spannungsquelle und beobachte die Drehrichtung.',
        zh: '对调电源的正负极，观察转动方向。',
        en: 'Swap the terminals of the supply and watch the direction of rotation.'
      },
      goal: s => s.seen.includes('motor|dir|1') && s.seen.includes('motor|dir|-1'),
      done: {
        de: 'Die Drehrichtung kehrt sich um. Ein Akkuschrauber nutzt genau das für Links- und Rechtslauf.',
        zh: '转动方向反过来了。电动螺丝刀正是用这个方法实现正转和反转的。',
        en: 'The direction of rotation reverses. A cordless screwdriver uses exactly this to run forwards and backwards.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine stromdurchflossene Spule im Magnetfeld erfährt Kräfte, die sie quer zum Feld drehen.</li><li>Der [[kommutator]] kehrt die Stromrichtung jede halbe Umdrehung um – so dreht sich die Spule weiter: [[elektromotor]].</li><li>Höhere Spannung → schnellere Drehung; Pole tauschen → umgekehrte Drehrichtung.</li><li>Echte Motoren haben viele Spulen und einen Eisenkern (Anker) und oft Elektromagnete statt Dauermagneten; Drehstrommotoren und viele Wechselstrommotoren kommen ohne Kommutator aus.</li><li>Ein Motor ist umgekehrt auch ein [[generator]].</li></ul>',
        zh: '**小结**\n\n<ul><li>磁场中的通电线圈受到力的作用，转到与磁场垂直的位置。</li><li>[[kommutator]]每转半圈改变一次电流方向——线圈就能持续转动：这就是[[elektromotor]]。</li><li>电压越高 → 转得越快；对调电源正负极 → 转动方向相反。</li><li>真实的电动机有许多线圈和铁芯（转子），常用电磁铁代替永磁体；三相电动机和许多交流电动机不需要换向器。</li><li>反过来，电动机也可以作为[[generator]]使用。</li></ul>',
        en: '**Summary**\n\n<ul><li>A current-carrying coil in a magnetic field feels forces that turn it across the field.</li><li>The [[kommutator]] reverses the current every half turn – so the coil keeps turning: [[elektromotor]].</li><li>Higher voltage → faster rotation; swapped terminals → opposite direction.</li><li>Real motors have many coils on an iron core (armature) and often electromagnets instead of permanent magnets; three-phase motors and many AC motors need no commutator.</li><li>Run the other way round, a motor is also a [[generator]].</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu braucht ein Gleichstrommotor den Kommutator?', zh: '直流电动机为什么需要换向器？', en: 'What does a DC motor need the commutator for?' },
          options: [{ de: 'Er kehrt die Stromrichtung in der Spule jede halbe Umdrehung um.', zh: '每转半圈改变一次线圈中的电流方向。', en: 'It reverses the current in the coil every half turn.' }, { de: 'Er verstärkt das Magnetfeld.', zh: '它增强磁场。', en: 'It strengthens the magnetic field.' }, { de: 'Er macht aus Gleichstrom Wechselstrom für das Netz.', zh: '它把直流电变成供电网用的交流电。', en: 'It turns DC into AC for the mains.' }],
          answer: 0,
          explain: { de: 'Ohne Kommutator bliebe die Spule nach einer halben Umdrehung quer zu den Feldlinien stehen. Der Kommutator polt den Strom in der Spule genau dann um, sodass sie weiterdreht. Mit dem Stromnetz hat er nichts zu tun.', zh: '没有换向器，线圈转半圈后就会停在与磁感线垂直的位置。换向器恰好在这时改变线圈中的电流方向，使线圈继续转动。它与电网无关。', en: 'Without a commutator the coil would stop after half a turn, across the field lines. The commutator reverses the current in the coil at exactly that moment, so it keeps turning. It has nothing to do with the mains.' }
        },
        {
          q: { de: 'Wie kehrt man die Drehrichtung eines Gleichstrommotors um?', zh: '怎样改变直流电动机的转动方向？', en: 'How do you reverse the direction of a DC motor?' },
          options: [{ de: 'Pole der Spannungsquelle tauschen', zh: '对调电源的正负极', en: 'Swap the terminals of the supply' }, { de: 'Spannung erhöhen', zh: '提高电压', en: 'Increase the voltage' }, { de: 'Den Kommutator entfernen', zh: '去掉换向器', en: 'Remove the commutator' }],
          answer: 0,
          explain: { de: 'Vertauscht man die Pole der Spannungsquelle, fließt der Strom in der Spule andersherum; die Kräfte im Magnetfeld kehren sich um, und der Motor dreht rückwärts. Mehr Spannung macht ihn nur schneller.', zh: '把电源正负极对调，线圈中的电流方向反过来；磁场中的受力方向也反过来，电动机就反转。提高电压只会让它转得更快。', en: 'If you swap the terminals of the voltage source, the current in the coil flows the other way; the forces in the magnetic field reverse and the motor turns backwards. More voltage only makes it faster.' }
        },
        {
          q: { de: 'In welcher Stellung bleibt eine Spule mit Schleifringen an Gleichspannung stehen?', zh: '用滑环连接直流电源的线圈会停在什么位置？', en: 'In which position does a coil with slip rings on DC come to rest?' },
          options: [{ de: 'Spulenfläche quer zu den Feldlinien', zh: '线圈平面与磁感线垂直', en: 'Coil face across the field lines' }, { de: 'Spulenfläche parallel zu den Feldlinien', zh: '线圈平面与磁感线平行', en: 'Coil face parallel to the field lines' }, { de: 'Sie bleibt nie stehen.', zh: '它永远不会停下。', en: 'It never comes to rest.' }],
          answer: 0,
          explain: { de: 'Mit Schleifringen polt nichts um. Die Spule dreht sich wie eine Kompassnadel in die Gleichgewichtslage: Ihr Magnetfeld zeigt in Richtung des äußeren Feldes, die Spulenfläche steht quer zu den Feldlinien. Dort pendelt sie aus und bleibt stehen.', zh: '用滑环时电流方向不会改变。线圈像小磁针一样转到平衡位置：它的磁场与外磁场方向一致，线圈平面与磁感线垂直。它在那里来回摆动后停下。', en: 'With slip rings nothing reverses the current. The coil turns like a compass needle into its equilibrium position: its magnetic field points along the external field, and the coil face is across the field lines. There it swings to and fro and comes to rest.' }
        }
      ]
    }
  ]
});
