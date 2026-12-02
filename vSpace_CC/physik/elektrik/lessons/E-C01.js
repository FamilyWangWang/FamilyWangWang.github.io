/* E-C01 · Elektrische Leistung und Energie / 电功率与电能 / Electric power and energy */
Lab.lesson({
  id: 'E-C01',
  requires: ['sims/network.js', { src: 'sims/network3d.js', module: true }],
  sim: () => Sims.network3d({ topo: 'single', c1: 'l12', U: 12, vAt: 's1', power: true }),
  steps: [
    {
      type: 'explain',
      sim: { topo: 'single', topos: ['single'], c1: 'l12', comps: ['l12', 'l12h'], U: 12, vAt: 's1', power: false, cols: ['c1', 'U', 'I', 'P'], records: [], locked: ['topo', 'c1', 'U', 'vAt', 'record', 'timer'] },
      text: {
        de: 'Auf jeder Glühlampe stehen zwei Zahlen, z. B. **12 V / 1,2 W** oder **12 V / 3 W**. Das sind ihre [[nennwerte]]: Bei 12 V leuchtet sie richtig, und dann setzt sie in jeder Sekunde 1,2 [[joule]] bzw. 3 Joule elektrische Energie in Licht und Wärme um.\n\nDie Energie pro Zeit heißt [[leistung]] P, Einheit [[watt]]: 1 W = 1 J/s.\n\nKann man die Leistung aus Spannung und Stromstärke bestimmen?',
        zh: '每个灯泡上都标有两个数字，例如 **12 V / 1.2 W** 或 **12 V / 3 W**。这是它的[[nennwerte]]：在 12 V 下灯泡正常发光，这时它每秒把 1.2 [[joule]]或 3 焦耳的电能转化为光和热。\n\n单位时间内转化的能量叫做[[leistung]] P，单位是[[watt]]：1 W = 1 J/s。\n\n能不能用电压和电流求出功率呢？',
        en: 'Every bulb carries two numbers, e.g. **12 V / 1.2 W** or **12 V / 3 W**. These are its [[nennwerte]]: at 12 V it glows properly, and then every second it turns 1.2 or 3 [[joule]]s of electrical energy into light and heat.\n\nEnergy per time is called [[leistung]] P, unit [[watt]]: 1 W = 1 J/s.\n\nCan the power be worked out from voltage and current?'
      }
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'U', 'vAt', 'timer'] },
      text: {
        de: 'Trage die Messwerte für die Lampe **12 V / 1,2 W** ein. Wechsle dann zur Lampe **12 V / 3 W** und trage auch ihre Werte ein. Welche leuchtet heller?',
        zh: '记录 **12 V / 1.2 W** 灯泡的测量值。然后换成 **12 V / 3 W** 的灯泡，也记录它的数据。哪个灯泡更亮？',
        en: 'Record the values for the **12 V / 1.2 W** bulb. Then change to the **12 V / 3 W** bulb and record its values too. Which one is brighter?'
      },
      goal: s => ['l12', 'l12h'].every(k => s.records.some(r => r.c1 === k && r.U === 12)),
      done: {
        de: '1,2-W-Lampe: 12 V und **100 mA**; 12 · 0,1 = **1,2**. 3-W-Lampe: 12 V und **250 mA**; 12 · 0,25 = **3**. Das Produkt aus Spannung und Stromstärke ist genau die aufgedruckte Leistung – die 3-W-Lampe leuchtet heller.',
        zh: '1.2 W 灯泡：12 V，**100 mA**；12 × 0.1 = **1.2**。3 W 灯泡：12 V，**250 mA**；12 × 0.25 = **3**。电压与电流的乘积正好等于标出的功率——3 W 的灯泡更亮。',
        en: '1.2 W bulb: 12 V and **100 mA**; 12 × 0.1 = **1.2**. 3 W bulb: 12 V and **250 mA**; 12 × 0.25 = **3**. The product of voltage and current is exactly the printed power – the 3 W bulb is brighter.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'U', 'vAt', 'record', 'timer'] },
      text: {
        de: 'Die elektrische [[leistung]] ist\n\n<span class="formula">P = U · I</span>\n\nEinheit: **1 W = 1 V · 1 A**. Die Spannung sagt, wie viel Energie jede Ladung mitbringt, die Stromstärke, wie viel Ladung pro Sekunde fließt.\n\nMit R = U / I kann man auch schreiben: **P = U² / R = R · I²**.',
        zh: '电[[leistung]]为\n\n<span class="formula">P = U · I</span>\n\n单位：**1 W = 1 V · 1 A**。电压表示每份电荷携带多少能量，电流表示每秒流过多少电荷。\n\n利用 R = U / I，也可以写成：**P = U² / R = R · I²**。',
        en: 'The electric [[leistung]] is\n\n<span class="formula">P = U · I</span>\n\nUnit: **1 W = 1 V · 1 A**. The voltage tells how much energy each charge carries, the current how much charge flows per second.\n\nUsing R = U / I you can also write: **P = U² / R = R · I²**.'
      }
    },
    {
      type: 'predict',
      sim: { c1: 'r50', comps: ['r50'], U: 6, records: [], locked: ['topo', 'c1', 'U', 'vAt', 'record', 'timer'] },
      text: {
        de: 'Ein Widerstand von 50 Ω liegt an 6 V. Die Spannung wird auf **12 V verdoppelt**. Wie ändert sich die Leistung?',
        zh: '一个 50 Ω 的电阻接在 6 V 上。把电压**加倍**到 **12 V**，功率会怎样变化？',
        en: 'A 50 Ω resistor is on 6 V. The voltage is **doubled to 12 V**. How does the power change?'
      },
      options: [
        { de: 'Sie wird viermal so groß.', zh: '变为原来的四倍。', en: 'It becomes four times as large.' },
        { de: 'Sie wird doppelt so groß.', zh: '变为原来的两倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'vAt', 'timer'] },
      text: {
        de: 'Trage die Werte des 50-Ω-Widerstands bei **6 V** und bei **12 V** ein.',
        zh: '记录 50 Ω 电阻在 **6 V** 和 **12 V** 时的数据。',
        en: 'Record the values of the 50 Ω resistor at **6 V** and at **12 V**.'
      },
      goal: s => [6, 12].every(u => s.records.some(r => r.c1 === 'r50' && r.U === u)),
      done: {
        de: '6 V: 120 mA, P = **0,72 W**. 12 V: 240 mA, P = **2,88 W** – viermal so viel. Doppelte Spannung bedeutet auch doppelten Strom, und P = U · I wächst deshalb mit dem **Quadrat** der Spannung (P = U² / R). Ein Widerstand wird dabei spürbar warm.',
        zh: '6 V：120 mA，P = **0.72 W**。12 V：240 mA，P = **2.88 W**——是原来的四倍。电压加倍，电流也加倍，所以 P = U · I 与电压的**平方**成正比（P = U² / R）。电阻会明显发热。',
        en: '6 V: 120 mA, P = **0.72 W**. 12 V: 240 mA, P = **2.88 W** – four times as much. Double the voltage also means double the current, so P = U · I grows with the **square** of the voltage (P = U² / R). The resistor gets noticeably warm.'
      }
    },
    {
      type: 'predict',
      sim: { c1: 'l6', comps: ['l6'], U: 6, records: [], locked: ['topo', 'c1', 'U', 'vAt', 'record', 'timer'] },
      text: {
        de: 'Jetzt steckt eine Lampe **6 V / 3 W** im Halter, sie leuchtet bei 6 V normal. Was passiert, wenn du die Spannung langsam auf 12 V erhöhst?',
        zh: '现在支架上是一个 **6 V / 3 W** 的灯泡，在 6 V 时正常发光。如果把电压慢慢升高到 12 V，会发生什么？',
        en: 'Now a **6 V / 3 W** bulb sits in the holder; it glows normally at 6 V. What happens if you slowly raise the voltage to 12 V?'
      },
      options: [
        { de: 'Sie wird zuerst heller und brennt dann durch.', zh: '先变亮，然后烧断。', en: 'It gets brighter first and then burns out.' },
        { de: 'Sie leuchtet mit 12 W viermal so hell, nichts passiert.', zh: '以 12 W 发出四倍亮的光，不会有问题。', en: 'It glows four times as bright with 12 W, nothing else happens.' },
        { de: 'Sie wird dunkler.', zh: '变暗。', en: 'It gets dimmer.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'vAt', 'record', 'timer'] },
      text: {
        de: 'Erhöhe die Spannung Schritt für Schritt (Drehknopf oder Schieberegler) und beobachte die Lampe und das Amperemeter.',
        zh: '一步一步升高电压（拖动旋钮或使用滑块），观察灯泡和电流表。',
        en: 'Raise the voltage step by step (knob or slider) and watch the bulb and the ammeter.'
      },
      goal: s => s.blown[0],
      done: {
        de: 'Bei 8 V nimmt die Lampe schon 4,7 W auf, bei 9 V ist der Glühdraht zu heiß und **schmilzt durch** – der Strom fällt auf 0. Darum gehört an jedes Gerät die richtige Spannung: Die [[nennwerte]] sind keine Empfehlung, sondern eine Grenze.',
        zh: '在 8 V 时灯泡的功率已经达到 4.7 W，到 9 V 时灯丝过热**熔断**了——电流降为 0。所以每个用电器都要接在合适的电压上：[[nennwerte]]不是建议，而是界限。',
        en: 'At 8 V the bulb already takes 4.7 W, at 9 V the filament gets too hot and **melts through** – the current drops to 0. That is why every device needs the right voltage: the [[nennwerte]] are not a suggestion but a limit.'
      }
    },
    {
      type: 'explain',
      sim: { c1: 'l12h', comps: ['l12', 'l12h'], U: 12, power: true, locked: ['topo', 'c1', 'U', 'vAt', 'record', 'timer'] },
      text: {
        de: 'Wie viel [[elektrische_energie]] ein Gerät umsetzt, hängt von der Leistung **und** von der Zeit ab:\n\n<span class="formula">E = P · t = U · I · t</span>\n\nEinheit: 1 J = 1 W · 1 s. Unten gibt es jetzt eine Stoppuhr, die E während der Messung aufsummiert.',
        zh: '一个用电器消耗多少[[elektrische_energie]]，取决于功率**和**时间：\n\n<span class="formula">E = P · t = U · I · t</span>\n\n单位：1 J = 1 W · 1 s。下面现在有一个秒表，在计时的同时把电能 E 累加起来。',
        en: 'How much [[elektrische_energie]] a device converts depends on the power **and** on the time:\n\n<span class="formula">E = P · t = U · I · t</span>\n\nUnit: 1 J = 1 W · 1 s. Below there is now a stopwatch that adds up E during the measurement.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'U', 'vAt', 'record'] },
      text: {
        de: 'Starte die Stoppuhr und lass die 3-W-Lampe mindestens **10 Sekunden** leuchten. Welche Energie zeigt der Zähler?',
        zh: '启动秒表，让 3 W 灯泡至少亮 **10 秒**。计数器显示消耗了多少电能？',
        en: 'Start the stopwatch and let the 3 W bulb glow for at least **10 seconds**. What energy does the counter show?'
      },
      goal: s => s.timer.t >= 10 && s.c1 === 'l12h' && s.U === 12,
      done: {
        de: 'Nach 10 s sind es **30 J**: Die Lampe setzt jede Sekunde 3 J um. Nach einer Stunde wären es 3 W · 3600 s = 10 800 J.',
        zh: '10 s 后是 **30 J**：灯泡每秒转化 3 J 的电能。一小时就是 3 W × 3600 s = 10 800 J。',
        en: 'After 10 s it is **30 J**: the bulb converts 3 J every second. After one hour it would be 3 W × 3600 s = 10,800 J.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'U', 'vAt', 'record'] },
      text: {
        de: 'Im Haushalt rechnet man mit größeren Einheiten: Leistung in Kilowatt, Zeit in Stunden, Energie in [[kilowattstunde]]n:\n\n<span class="formula">1 kWh = 1000 W · 3600 s = 3 600 000 J</span>\n\nBeispiel: Ein Wasserkocher mit 2000 W braucht für 3 Minuten 2 kW · 0,05 h = **0,1 kWh**. Bei 0,35 € pro kWh kostet das 3,5 Cent.\n\nEine LED-Lampe mit 8 W ist so hell wie eine alte Glühlampe mit 60 W; in 1000 Stunden spart sie 52 kWh.',
        zh: '在家庭用电中使用更大的单位：功率用千瓦，时间用小时，电能用[[kilowattstunde]]（度）：\n\n<span class="formula">1 kWh = 1000 W · 3600 s = 3 600 000 J</span>\n\n例如：2000 W 的电水壶烧 3 分钟，消耗 2 kW × 0.05 h = **0.1 kWh**。如果每度电 0.35 欧元，就是 3.5 欧分。\n\n8 W 的 LED 灯和过去 60 W 的白炽灯一样亮；用 1000 小时可以节省 52 kWh。',
        en: 'At home larger units are used: power in kilowatts, time in hours, energy in [[kilowattstunde]]s:\n\n<span class="formula">1 kWh = 1000 W · 3600 s = 3,600,000 J</span>\n\nExample: a 2000 W kettle running for 3 minutes uses 2 kW × 0.05 h = **0.1 kWh**. At €0.35 per kWh that costs 3.5 cents.\n\nAn 8 W LED lamp is as bright as an old 60 W bulb; over 1000 hours it saves 52 kWh.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[leistung]]: **P = U · I**, Einheit 1 [[watt]] = 1 V · A = 1 J/s.</li><li>An einem festen Widerstand ist P = U² / R: doppelte Spannung → vierfache Leistung.</li><li>Die [[nennwerte]] (z. B. 6 V / 3 W) gelten bei der richtigen Spannung; viel mehr Spannung zerstört das Gerät.</li><li>[[elektrische_energie]]: **E = P · t**; 1 [[kilowattstunde]] = 3,6 Millionen J.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[leistung]]：**P = U · I**，单位 1 [[watt]] = 1 V · A = 1 J/s。</li><li>对于一个固定电阻 P = U² / R：电压加倍 → 功率变为四倍。</li><li>[[nennwerte]]（例如 6 V / 3 W）是在合适电压下的数值；电压高得多会损坏用电器。</li><li>[[elektrische_energie]]：**E = P · t**；1 [[kilowattstunde]] = 360 万 J。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[leistung]]: **P = U · I**, unit 1 [[watt]] = 1 V · A = 1 J/s.</li><li>For a fixed resistor P = U² / R: double the voltage → four times the power.</li><li>The [[nennwerte]] (e.g. 6 V / 3 W) apply at the right voltage; much more voltage destroys the device.</li><li>[[elektrische_energie]]: **E = P · t**; 1 [[kilowattstunde]] = 3.6 million J.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Föhn nimmt an 230 V einen Strom von 5 A auf. Welche Leistung hat er?', zh: '电吹风接在 230 V 上，电流为 5 A。它的功率是多少？', en: 'A hairdryer takes a current of 5 A at 230 V. What is its power?' },
          options: [{ de: '1150 W', zh: '1150 W', en: '1150 W' }, { de: '46 W', zh: '46 W', en: '46 W' }, { de: '235 W', zh: '235 W', en: '235 W' }],
          answer: 0,
          explain: { de: 'P = U · I = 230 V · 5 A = 1150 W.', zh: 'P = U · I = 230 V × 5 A = 1150 W。', en: 'P = U · I = 230 V × 5 A = 1150 W.' }
        },
        {
          q: { de: 'Welcher Strom fließt durch eine Lampe 12 V / 6 W, wenn sie richtig leuchtet?', zh: '12 V / 6 W 的灯泡正常发光时，通过它的电流是多少？', en: 'What current flows through a 12 V / 6 W bulb when it glows properly?' },
          options: [{ de: '0,5 A', zh: '0.5 A', en: '0.5 A' }, { de: '2 A', zh: '2 A', en: '2 A' }, { de: '72 A', zh: '72 A', en: '72 A' }],
          answer: 0,
          explain: { de: 'I = P / U = 6 W : 12 V = 0,5 A.', zh: 'I = P / U = 6 W ÷ 12 V = 0.5 A。', en: 'I = P / U = 6 W ÷ 12 V = 0.5 A.' }
        },
        {
          q: { de: 'Ein Fernseher mit 100 W läuft 5 Stunden. Wie viel Energie braucht er?', zh: '100 W 的电视机开了 5 小时。它消耗了多少电能？', en: 'A 100 W TV runs for 5 hours. How much energy does it use?' },
          options: [{ de: '0,5 kWh', zh: '0.5 kWh', en: '0.5 kWh' }, { de: '500 kWh', zh: '500 kWh', en: '500 kWh' }, { de: '20 kWh', zh: '20 kWh', en: '20 kWh' }],
          answer: 0,
          explain: { de: 'E = P · t = 0,1 kW · 5 h = 0,5 kWh.', zh: 'E = P · t = 0.1 kW × 5 h = 0.5 kWh。', en: 'E = P · t = 0.1 kW × 5 h = 0.5 kWh.' }
        },
        {
          q: { de: 'Wie viel Joule sind 1 kWh?', zh: '1 kWh 等于多少焦耳？', en: 'How many joules are 1 kWh?' },
          options: [{ de: '3 600 000 J', zh: '3 600 000 J', en: '3,600,000 J' }, { de: '1000 J', zh: '1000 J', en: '1,000 J' }, { de: '3600 J', zh: '3600 J', en: '3,600 J' }],
          answer: 0,
          explain: { de: '1 kWh = 1000 W · 3600 s = 3 600 000 Ws = 3 600 000 J.', zh: '1 kWh = 1000 W × 3600 s = 3 600 000 Ws = 3 600 000 J。', en: '1 kWh = 1000 W × 3600 s = 3 600 000 Ws = 3 600 000 J.' }
        }
      ]
    }
  ]
});
