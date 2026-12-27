/* E-C07 · Der Transformator / 变压器 / The transformer */
Lab.lesson({
  id: 'E-C07',
  requires: ['sims/induction.js', { src: 'sims/induction3d.js', module: true }],
  sim: () => Sims.induction3d({ mode: 'trafo', modes: ['trafo'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'trafo', modes: ['trafo'], N1: 600, N2: 300, src: 'ac', yoke: true, load: false, reset: true, records: [], locked: ['mode', 'N1', 'N2', 'src', 'yoke', 'load', 'record'] },
      text: {
        de: 'Ein Handy-Ladegerät macht aus 230 V etwa 5 V, Überlandleitungen arbeiten mit 380 000 V. Möglich macht das der [[transformator]].\n\nAuf einem Eisenkern sitzen zwei Spulen ohne leitende Verbindung: Die **[[primaerspule]]** (N₁ Windungen) liegt an 6 V, an der **[[sekundaerspule]]** (N₂ Windungen) misst ein Spannungsmesser U₂. Ein Eisenstück oben, das **Joch**, schließt den Kern zu einem Ring.',
        zh: '手机充电器把 230 V 变成大约 5 V，高压输电线使用 380 000 V 的电压。这都是靠[[transformator]]实现的。\n\n一个铁芯上套着两个线圈，它们之间没有导线相连：**[[primaerspule]]**（N₁ 匝）接 6 V 电压，**[[sekundaerspule]]**（N₂ 匝）上接一个电压表测 U₂。上面的一块铁叫做**铁轭**，它把铁芯连成一个闭合的环。',
        en: 'A phone charger turns 230 V into about 5 V, and overhead power lines work at 380 000 V. The [[transformator]] makes this possible.\n\nTwo coils with no electrical connection between them sit on an iron core: the **[[primaerspule]]** (N₁ turns) is connected to 6 V, and a voltmeter measures U₂ on the **[[sekundaerspule]]** (N₂ turns). A piece of iron on top, the **yoke**, closes the core into a ring.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'N1', 'N2', 'yoke', 'load', 'record'] },
      text: {
        de: 'Vergleiche: Lege an die Primärspule erst **Gleichspannung** und dann **Wechselspannung** (jeweils 6 V). Was zeigt der Spannungsmesser an der Sekundärspule?',
        zh: '比较：先给原线圈接 **直流电压**，再接 **交流电压**（都是 6 V）。副线圈上的电压表显示什么？',
        en: 'Compare: first connect **direct voltage**, then **alternating voltage** to the primary coil (6 V each). What does the voltmeter on the secondary coil show?'
      },
      goal: s => s.seen.some(k => k.startsWith('tr|dc|')) && s.seen.some(k => k.startsWith('tr|ac|')) && s.src === 'ac',
      done: {
        de: 'Bei Gleichspannung: **0 V** (in Wirklichkeit entsteht nur beim Ein- und Ausschalten kurz eine Spannung; das zeigt die Simulation nicht). Bei Wechselspannung: **3 V**. Die Primärspule macht den Eisenkern zu einem Elektromagneten. Nur bei Wechselspannung ändert sich sein Feld ständig – und dieses wechselnde Feld induziert in der Sekundärspule eine Spannung.',
        zh: '接直流电压：**0 V**（实际上只有在接通和断开的瞬间才会出现短暂的电压；本实验没有模拟这一点）。接交流电压：**3 V**。原线圈使铁芯成为电磁铁。只有接交流电压时，它的磁场才不断变化——这个变化的磁场在副线圈中感应出电压。',
        en: 'With direct voltage: **0 V** (in reality a brief voltage appears only when switching on and off; the simulation does not show it). With alternating voltage: **3 V**. The primary coil turns the iron core into an electromagnet. Only with alternating voltage does its field keep changing – and this changing field induces a voltage in the secondary coil.'
      }
    },
    {
      type: 'task',
      sim: { N1: 600, src: 'ac', records: [], cols: ['N1', 'N2', 'U2', 'ratioU', 'ratioN'], locked: ['mode', 'N1', 'src', 'yoke', 'load'] },
      text: {
        de: 'N₁ = 600 bleibt. Setze Sekundärspulen mit **300, 600 und 1200 Windungen** ein und trage jedes Mal U₂ ein.',
        zh: 'N₁ = 600 保持不变。依次换上 **300、600 和 1200 匝**的副线圈，每次记录 U₂。',
        en: 'N₁ = 600 stays. Use secondary coils with **300, 600 and 1200 turns** and record U₂ each time.'
      },
      goal: s => [300, 600, 1200].every(n => s.records.some(r => r.N1 === 600 && r.N2 === n && r.src === 'ac' && r.yoke)),
      done: {
        de: '300: 3 V · 600: 6 V · 1200: 12 V. Das Spannungsverhältnis ist gleich dem Windungsverhältnis:\n\n<span class="formula">U₂ / U₁ = N₂ / N₁</span>',
        zh: '300 匝：3 V · 600 匝：6 V · 1200 匝：12 V。电压之比等于匝数之比：\n\n<span class="formula">U₂ / U₁ = N₂ / N₁</span>',
        en: '300: 3 V · 600: 6 V · 1200: 12 V. The voltage ratio equals the turns ratio:\n\n<span class="formula">U₂ / U₁ = N₂ / N₁</span>'
      }
    },
    {
      type: 'task',
      sim: { N2: 600, records: [], cols: ['N1', 'N2', 'U2', 'ratioU', 'ratioN'], locked: ['mode', 'N2', 'src', 'yoke', 'load'] },
      text: {
        de: 'Jetzt bleibt N₂ = 600. Probiere Primärspulen mit **300 und 1200 Windungen** und trage U₂ ein.',
        zh: '现在 N₂ = 600 保持不变。试一试 **300 匝和 1200 匝**的原线圈，记录 U₂。',
        en: 'Now N₂ = 600 stays. Try primary coils with **300 and 1200 turns** and record U₂.'
      },
      goal: s => [300, 1200].every(n => s.records.some(r => r.N1 === n && r.N2 === 600 && r.src === 'ac' && r.yoke)),
      done: {
        de: 'N₁ = 300: U₂ = 12 V (hochtransformiert), N₁ = 1200: U₂ = 3 V (heruntertransformiert). Auch hier gilt U₂/U₁ = N₂/N₁.',
        zh: 'N₁ = 300：U₂ = 12 V（升压），N₁ = 1200：U₂ = 3 V（降压）。这里也满足 U₂/U₁ = N₂/N₁。',
        en: 'N₁ = 300: U₂ = 12 V (stepped up), N₁ = 1200: U₂ = 3 V (stepped down). Again U₂/U₁ = N₂/N₁.'
      }
    },
    {
      type: 'task',
      sim: { N1: 600, N2: 600, records: [], cols: ['N1', 'N2', 'U2'], locked: ['mode', 'N1', 'N2', 'src', 'load'] },
      text: {
        de: 'Nimm das **Joch ab** (Schalter oder Klick auf das Joch) und vergleiche U₂ mit und ohne Joch. Trage beide Werte ein.',
        zh: '**取下铁轭**（用开关或点击铁轭），比较有铁轭和没有铁轭时的 U₂，记录两个值。',
        en: '**Take the yoke off** (switch or click the yoke) and compare U₂ with and without it. Record both values.'
      },
      goal: s => [true, false].every(y => s.records.some(r => r.yoke === y && r.N1 === 600 && r.N2 === 600)),
      done: {
        de: 'Mit Joch: 6 V, ohne Joch nur noch etwa 2,1 V. Ohne geschlossenen Eisenkern gehen viele Feldlinien der Primärspule an der Sekundärspule vorbei. Der geschlossene Kern führt das Magnetfeld fast vollständig durch beide Spulen.',
        zh: '有铁轭：6 V；没有铁轭：只有大约 2.1 V。没有闭合铁芯时，原线圈的许多磁感线都不经过副线圈。闭合铁芯几乎把全部磁场引导着穿过两个线圈。',
        en: 'With the yoke: 6 V, without it only about 2.1 V. Without a closed iron core, many field lines from the primary coil miss the secondary coil. The closed core guides almost all of the magnetic field through both coils.'
      }
    },
    {
      type: 'task',
      sim: { N1: 600, N2: 300, yoke: true, load: true, records: [], cols: ['N1', 'N2', 'U2', 'I2', 'I1', 'P'], locked: ['mode', 'src', 'yoke', 'load'] },
      text: {
        de: 'An die Sekundärspule ist jetzt eine Lampe (10 Ω) angeschlossen. Miss mit **N₁ = 600, N₂ = 300** und mit **N₁ = 300, N₂ = 600** die Ströme I₁ und I₂ und trage beide Messungen ein.',
        zh: '副线圈上现在接了一个灯泡（10 Ω）。分别在 **N₁ = 600、N₂ = 300** 和 **N₁ = 300、N₂ = 600** 时测量电流 I₁ 和 I₂，记录两组数据。',
        en: 'A lamp (10 Ω) is now connected to the secondary coil. Measure the currents I₁ and I₂ with **N₁ = 600, N₂ = 300** and with **N₁ = 300, N₂ = 600**, and record both.'
      },
      goal: s => [[600, 300], [300, 600]].every(([a, b]) => s.records.some(r => r.N1 === a && r.N2 === b && r.load && r.yoke)),
      done: {
        de: 'N₁ = 600, N₂ = 300: U₂ = 3 V, I₂ = 0,30 A, I₁ = 0,15 A. N₁ = 300, N₂ = 600: U₂ = 12 V, I₂ = 1,20 A, I₁ = 2,40 A. Die Ströme verhalten sich **umgekehrt** wie die Windungszahlen: I₁/I₂ = N₂/N₁. Beide Seiten haben dieselbe Leistung (0,9 W bzw. 14,4 W) – ein idealer Transformator verliert keine Energie.',
        zh: 'N₁ = 600、N₂ = 300：U₂ = 3 V，I₂ = 0.30 A，I₁ = 0.15 A。N₁ = 300、N₂ = 600：U₂ = 12 V，I₂ = 1.20 A，I₁ = 2.40 A。电流之比与匝数之比**相反**：I₁/I₂ = N₂/N₁。两边的功率相同（分别是 0.9 W 和 14.4 W）——理想变压器没有能量损失。',
        en: 'N₁ = 600, N₂ = 300: U₂ = 3 V, I₂ = 0.30 A, I₁ = 0.15 A. N₁ = 300, N₂ = 600: U₂ = 12 V, I₂ = 1.20 A, I₁ = 2.40 A. The currents are in the **inverse** ratio of the turns: I₁/I₂ = N₂/N₁. Both sides have the same power (0.9 W and 14.4 W) – an ideal transformer loses no energy.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Warum Hochspannungsleitungen?** Eine Leitung mit dem Widerstand R erwärmt sich mit der Verlustleistung P = I² · R. Transformiert man die Spannung auf das 1000-Fache hoch, braucht man für dieselbe Leistung nur ein Tausendstel des Stroms – die Verluste sinken auf ein **Millionstel**. Vor den Städten wird die Spannung mit Transformatoren wieder heruntergesetzt.\n\nGroße Transformatoren haben einen Wirkungsgrad von 95 % bis über 99 %, kleine oft deutlich weniger; ein kleiner Rest erwärmt Spulen und Kern.',
        zh: '**为什么要用高压输电？**电阻为 R 的输电线发热损失的功率是 P = I² · R。如果把电压升高到原来的 1000 倍，输送同样的功率只需要千分之一的电流——损失降到原来的**百万分之一**。在城市附近，再用变压器把电压降下来。\n\n大型变压器的效率在 95 % 到 99 % 以上，小型变压器往往低得多；剩下的一小部分能量使线圈和铁芯发热。',
        en: '**Why high-voltage lines?** A line with resistance R heats up with a power loss P = I² · R. If you step the voltage up 1000 times, you need only a thousandth of the current for the same power – the losses drop to a **millionth**. Near the towns, transformers step the voltage down again.\n\nLarge transformers have an efficiency of 95 % to over 99 %, small ones often much less; a small rest heats the coils and the core.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[transformator]] besteht aus [[primaerspule]] und [[sekundaerspule]] auf einem geschlossenen Eisenkern.</li><li>Er funktioniert nur mit [[wechselspannung]] – durch [[induktion]].</li><li>U₂ / U₁ = N₂ / N₁ (Spannungen wie die Windungszahlen).</li><li>I₁ / I₂ = N₂ / N₁ (Ströme umgekehrt), Leistung bleibt (fast) gleich.</li><li>Hochspannung verringert die Leitungsverluste.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[transformator]]由闭合铁芯上的[[primaerspule]]和[[sekundaerspule]]组成。</li><li>它只能用于[[wechselspannung]]——利用的是[[induktion]]。</li><li>U₂ / U₁ = N₂ / N₁（电压之比等于匝数之比）。</li><li>I₁ / I₂ = N₂ / N₁（电流之比与匝数之比相反），功率（几乎）不变。</li><li>高压输电可以减少线路损失。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[transformator]] consists of a [[primaerspule]] and a [[sekundaerspule]] on a closed iron core.</li><li>It only works with [[wechselspannung]] – by [[induktion]].</li><li>U₂ / U₁ = N₂ / N₁ (voltages in the ratio of the turns).</li><li>I₁ / I₂ = N₂ / N₁ (currents the other way round); the power stays (almost) the same.</li><li>High voltage reduces the line losses.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Transformator soll 230 V in 11,5 V umwandeln. Die Primärspule hat 2000 Windungen. Wie viele braucht die Sekundärspule?', zh: '变压器要把 230 V 变成 11.5 V，原线圈有 2000 匝。副线圈需要多少匝？', en: 'A transformer should turn 230 V into 11.5 V. The primary coil has 2000 turns. How many does the secondary need?' },
          options: [{ de: '100', zh: '100', en: '100' }, { de: '40 000', zh: '40 000', en: '40 000' }, { de: '1000', zh: '1000', en: '1000' }],
          answer: 0,
          explain: { de: 'N₂ = N₁ · U₂/U₁ = 2000 · 11,5/230 = 100.', zh: 'N₂ = N₁ · U₂/U₁ = 2000 × 11.5/230 = 100。', en: 'N₂ = N₁ · U₂/U₁ = 2000 × 11.5/230 = 100.' }
        },
        {
          q: { de: 'Warum funktioniert ein Transformator nicht mit Gleichspannung?', zh: '为什么变压器不能用于直流电压？', en: 'Why does a transformer not work with direct voltage?' },
          options: [{ de: 'Das Magnetfeld ändert sich nicht, also wird nichts induziert.', zh: '磁场不变化，所以不会感应出电压。', en: 'The magnetic field does not change, so nothing is induced.' }, { de: 'Gleichspannung ist zu schwach.', zh: '直流电压太弱。', en: 'Direct voltage is too weak.' }, { de: 'Der Eisenkern schmilzt.', zh: '铁芯会熔化。', en: 'The iron core melts.' }],
          answer: 0,
          explain: { de: 'Die Sekundärspule bekommt nur eine Spannung, wenn sich das Magnetfeld im Eisenkern ändert. Gleichstrom erzeugt nach dem Einschalten ein konstantes Feld – es wird nichts mehr induziert.', zh: '只有铁芯中的磁场发生变化时，副线圈才会产生电压。直流电接通后产生的是恒定磁场——不再有感应电压。', en: 'The secondary coil only gets a voltage when the magnetic field in the iron core changes. Direct current produces a constant field once switched on – nothing more is induced.' }
        },
        {
          q: { de: 'Die Spannung wird hochtransformiert. Was passiert mit der Stromstärke auf der Sekundärseite?', zh: '电压被升高了。副线圈一侧的电流会怎样？', en: 'The voltage is stepped up. What happens to the current on the secondary side?' },
          options: [{ de: 'Sie wird kleiner als auf der Primärseite.', zh: '比原线圈一侧小。', en: 'It is smaller than on the primary side.' }, { de: 'Sie wird größer.', zh: '变大。', en: 'It gets larger.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Die Leistung bleibt (fast) gleich: U₁ · I₁ ≈ U₂ · I₂. Höhere Spannung heißt kleinerer Strom: I₁ / I₂ = N₂ / N₁. Im Versuch: N₁ = 300, N₂ = 600 – doppelte Spannung, halber Strom.', zh: '功率（几乎）不变：U₁ · I₁ ≈ U₂ · I₂。电压升高意味着电流减小：I₁ / I₂ = N₂ / N₁。实验中：N₁ = 300，N₂ = 600——电压加倍，电流减半。', en: 'The power stays (almost) the same: U₁ · I₁ ≈ U₂ · I₂. Higher voltage means smaller current: I₁ / I₂ = N₂ / N₁. In the experiment: N₁ = 300, N₂ = 600 – double the voltage, half the current.' }
        }
      ]
    }
  ]
});
