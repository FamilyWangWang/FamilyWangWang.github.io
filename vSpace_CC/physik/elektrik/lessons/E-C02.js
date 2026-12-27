/* E-C02 · Widerstände kombinieren / 电阻的串联与并联 / Combining resistors */
Lab.lesson({
  id: 'E-C02',
  requires: ['sims/network.js', { src: 'sims/network3d.js', module: true }],
  sim: () => Sims.network3d({ topo: 'series', c1: 'r100', c2: 'r50', U: 12, vAt: 'both' }),
  steps: [
    {
      type: 'explain',
      sim: { topo: 'series', topos: ['series'], c1: 'r100', c2: 'r50', comps: ['r50', 'r100', 'r200'], U: 0, vAt: 'both', cols: ['circ', 'U', 'I', 'R'], records: [], locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Zwei Widerstände kann man hintereinander ([[reihe]]) oder nebeneinander ([[parallel]]) schalten. Für das Netzgerät wirken beide zusammen wie **ein einziger** Widerstand – der [[ersatzwiderstand]] R.\n\nIhn misst man genau wie in der letzten Stunde: Spannung U am Netzgerät und Strom I in der Hauptleitung, dann\n\n<span class="formula">R = U / I</span>\n\nIm Bild sind ein 100-Ω- und ein 50-Ω-Widerstand in Reihe geschaltet.',
        zh: '两个电阻可以一个接一个地连接（[[reihe]]），也可以并排连接（[[parallel]]）。对电源来说，两个电阻合起来就像**一个**电阻——这就是[[ersatzwiderstand]] R。\n\n测量方法和上一课一样：测出电源电压 U 和干路电流 I，然后\n\n<span class="formula">R = U / I</span>\n\n画面中一个 100 Ω 电阻和一个 50 Ω 电阻串联。',
        en: 'Two resistors can be connected one after the other ([[reihe]]) or side by side ([[parallel]]). To the power supply both together act like **one single** resistor – the [[ersatzwiderstand]] R.\n\nYou measure it just as in the last lesson: voltage U at the supply and current I in the main line, then\n\n<span class="formula">R = U / I</span>\n\nIn the picture a 100 Ω and a 50 Ω resistor are connected in series.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie groß ist der Ersatzwiderstand von 100 Ω und 50 Ω **in Reihe**?',
        zh: '100 Ω 和 50 Ω **串联**时，等效电阻是多少？',
        en: 'What is the equivalent resistance of 100 Ω and 50 Ω **in series**?'
      },
      options: [
        { de: '150 Ω', zh: '150 Ω', en: '150 Ω' },
        { de: '75 Ω', zh: '75 Ω', en: '75 Ω' },
        { de: '33 Ω', zh: '33 Ω', en: '33 Ω' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { U: 12, locked: ['topo', 'U', 'vAt'] },
      text: {
        de: 'Trage die Messwerte für **100 Ω + 50 Ω** ein. Stecke dann in Halter 2 ebenfalls **100 Ω** und trage auch **100 Ω + 100 Ω** ein.',
        zh: '记录 **100 Ω + 50 Ω** 的测量值。然后在支架 2 中也换上 **100 Ω**，再记录 **100 Ω + 100 Ω** 的数据。',
        en: 'Record the values for **100 Ω + 50 Ω**. Then put **100 Ω** into holder 2 as well and record **100 Ω + 100 Ω** too.'
      },
      goal: s => {
        const has = (a, b) => s.records.some(r => r.topo === 'series' && ((r.c1 === a && r.c2 === b) || (r.c1 === b && r.c2 === a)));
        return has('r100', 'r50') && has('r100', 'r100');
      },
      done: {
        de: '100 Ω + 50 Ω: I = 80 mA, also R = 12 V / 0,080 A = **150 Ω**. 100 Ω + 100 Ω: I = 60 mA, R = **200 Ω**. In Reihe addieren sich die Widerstände: Der Strom muss durch beide hindurch.',
        zh: '100 Ω + 50 Ω：I = 80 mA，所以 R = 12 V / 0.080 A = **150 Ω**。100 Ω + 100 Ω：I = 60 mA，R = **200 Ω**。串联时电阻相加：电流必须依次通过两个电阻。',
        en: '100 Ω + 50 Ω: I = 80 mA, so R = 12 V / 0.080 A = **150 Ω**. 100 Ω + 100 Ω: I = 60 mA, R = **200 Ω**. In series the resistances add up: the current has to pass through both.'
      }
    },
    {
      type: 'task',
      sim: { c1: 'r100', c2: 'r50', U: 12, vAt: 's1', cols: ['circ', 'vAt', 'Uv', 'I'], records: [], locked: ['topo', 'c1', 'c2', 'U'] },
      text: {
        de: 'Wie teilt sich die Spannung auf? Miss bei **100 Ω + 50 Ω** die Spannung an **R₁** und an **R₂** und trage beide ein.',
        zh: '电压是怎样分配的？在 **100 Ω + 50 Ω** 电路中，测量 **R₁** 和 **R₂** 两端的电压并记录。',
        en: 'How is the voltage shared? With **100 Ω + 50 Ω**, measure the voltage across **R₁** and across **R₂** and record both.'
      },
      goal: s => ['s1', 's2'].every(v => s.records.some(r => r.topo === 'series' && r.c1 === 'r100' && r.c2 === 'r50' && r.vAt === v)),
      done: {
        de: 'U₁ = **8,00 V** an 100 Ω, U₂ = **4,00 V** an 50 Ω. Zusammen 12 V, und das Verhältnis ist 8 : 4 = 100 : 50. Die Spannungen verhalten sich wie die Widerstände: **U₁ / U₂ = R₁ / R₂**. So eine Schaltung heißt [[spannungsteiler]].',
        zh: '100 Ω 两端 U₁ = **8.00 V**，50 Ω 两端 U₂ = **4.00 V**。合起来是 12 V，比值是 8 : 4 = 100 : 50。电压之比等于电阻之比：**U₁ / U₂ = R₁ / R₂**。这样的电路叫做[[spannungsteiler]]。',
        en: 'U₁ = **8.00 V** across 100 Ω, U₂ = **4.00 V** across 50 Ω. Together 12 V, and the ratio is 8 : 4 = 100 : 50. The voltages are in the same ratio as the resistances: **U₁ / U₂ = R₁ / R₂**. Such a circuit is called a [[spannungsteiler]].'
      }
    },
    {
      type: 'explain',
      sim: { vAt: 'both', locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: '**Reihenschaltung**\n\n<span class="formula">R = R₁ + R₂</span>\n\nDurch beide Widerstände fließt derselbe Strom I. Die Teilspannungen sind U₁ = R₁ · I und U₂ = R₂ · I; zusammen ergeben sie U = (R₁ + R₂) · I.\n\nDer Ersatzwiderstand ist also **größer** als jeder einzelne Widerstand.',
        zh: '**串联电路**\n\n<span class="formula">R = R₁ + R₂</span>\n\n通过两个电阻的电流 I 相同。分电压为 U₁ = R₁ · I 和 U₂ = R₂ · I；合起来 U = (R₁ + R₂) · I。\n\n所以等效电阻比任何一个电阻都**大**。',
        en: '**Series circuit**\n\n<span class="formula">R = R₁ + R₂</span>\n\nThe same current I flows through both resistors. The partial voltages are U₁ = R₁ · I and U₂ = R₂ · I; together U = (R₁ + R₂) · I.\n\nSo the equivalent resistance is **larger** than each single resistance.'
      }
    },
    {
      type: 'predict',
      sim: { topo: 'parallel', topos: ['parallel'], c1: 'r100', c2: 'r100', U: 0, vAt: 'src', records: [], cols: ['circ', 'U', 'I', 'R'], locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Jetzt zwei Widerstände mit je **100 Ω parallel**. Der Strom hat nun zwei Wege. Wie groß ist der Ersatzwiderstand?',
        zh: '现在两个各为 **100 Ω** 的电阻**并联**。电流有两条路可走。等效电阻是多少？',
        en: 'Now two resistors of **100 Ω** each **in parallel**. The current now has two paths. What is the equivalent resistance?'
      },
      options: [
        { de: '50 Ω', zh: '50 Ω', en: '50 Ω' },
        { de: '100 Ω', zh: '100 Ω', en: '100 Ω' },
        { de: '200 Ω', zh: '200 Ω', en: '200 Ω' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { U: 12, locked: ['topo', 'U', 'vAt'] },
      text: {
        de: 'Trage **100 Ω ‖ 100 Ω** ein. Wechsle dann Halter 2 auf **50 Ω** und trage auch **100 Ω ‖ 50 Ω** ein.',
        zh: '记录 **100 Ω ‖ 100 Ω** 的数据。然后把支架 2 换成 **50 Ω**，再记录 **100 Ω ‖ 50 Ω**。',
        en: 'Record **100 Ω ‖ 100 Ω**. Then change holder 2 to **50 Ω** and record **100 Ω ‖ 50 Ω** too.'
      },
      goal: s => {
        const has = (a, b) => s.records.some(r => r.topo === 'parallel' && ((r.c1 === a && r.c2 === b) || (r.c1 === b && r.c2 === a)));
        return has('r100', 'r100') && has('r100', 'r50');
      },
      done: {
        de: '100 Ω ‖ 100 Ω: I = 240 mA, R = **50 Ω**. 100 Ω ‖ 50 Ω: I = 120 mA + 240 mA = 360 mA, R = **33,3 Ω**. Parallel geschaltet ist der Ersatzwiderstand **kleiner** als der kleinste Einzelwiderstand – jeder neue Zweig öffnet einen zusätzlichen Weg für den Strom.',
        zh: '100 Ω ‖ 100 Ω：I = 240 mA，R = **50 Ω**。100 Ω ‖ 50 Ω：I = 120 mA + 240 mA = 360 mA，R = **33.3 Ω**。并联时等效电阻比最小的那个电阻还**小**——每多一条支路，电流就多一条通路。',
        en: '100 Ω ‖ 100 Ω: I = 240 mA, R = **50 Ω**. 100 Ω ‖ 50 Ω: I = 120 mA + 240 mA = 360 mA, R = **33.3 Ω**. In parallel the equivalent resistance is **smaller** than the smallest single one – every new branch opens an extra path for the current.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'U', 'vAt', 'record'] },
      text: {
        de: '**Parallelschaltung**\n\nAn beiden Zweigen liegt dieselbe Spannung U; die Zweigströme addieren sich: I = I₁ + I₂ = U / R₁ + U / R₂. Daraus folgt\n\n<span class="formula">1 / R = 1 / R₁ + 1 / R₂</span>\n\nBeispiel 100 Ω ‖ 50 Ω: 1/R = 1/100 Ω + 2/100 Ω = 3/100 Ω, also R = 33,3 Ω.\n\nFür zwei **gleiche** Widerstände ist R genau die Hälfte. Probiere auch 200 Ω ‖ 100 Ω (Rechnung: 66,7 Ω).',
        zh: '**并联电路**\n\n两条支路两端的电压 U 相同；支路电流相加：I = I₁ + I₂ = U / R₁ + U / R₂。由此得到\n\n<span class="formula">1 / R = 1 / R₁ + 1 / R₂</span>\n\n例如 100 Ω ‖ 50 Ω：1/R = 1/100 Ω + 2/100 Ω = 3/100 Ω，所以 R = 33.3 Ω。\n\n两个**相同**的电阻并联，R 正好是一半。也试试 200 Ω ‖ 100 Ω（计算结果：66.7 Ω）。',
        en: '**Parallel circuit**\n\nBoth branches have the same voltage U; the branch currents add up: I = I₁ + I₂ = U / R₁ + U / R₂. It follows that\n\n<span class="formula">1 / R = 1 / R₁ + 1 / R₂</span>\n\nExample 100 Ω ‖ 50 Ω: 1/R = 1/100 Ω + 2/100 Ω = 3/100 Ω, so R = 33.3 Ω.\n\nFor two **identical** resistors R is exactly half. Try 200 Ω ‖ 100 Ω as well (calculated: 66.7 Ω).'
      }
    },
    {
      type: 'explain',
      sim: { topo: 'series', topos: ['series', 'parallel'], c1: 'r200', c2: 'r100', U: 12, vAt: 'both', locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[reihe]]: gleicher Strom, Spannungen addieren sich; **R = R₁ + R₂** – größer als jeder Einzelwiderstand.</li><li>[[spannungsteiler]]: U₁ / U₂ = R₁ / R₂.</li><li>[[parallel]]: gleiche Spannung, Ströme addieren sich; **1/R = 1/R₁ + 1/R₂** – kleiner als der kleinste Einzelwiderstand.</li><li>Der [[ersatzwiderstand]] ist R = U / I, gemessen mit U am Netzgerät und I in der Hauptleitung.</li></ul>\n\nJetzt darfst du frei probieren: Schaltung, Bauteile und Spannung sind freigegeben.',
        zh: '**小结**\n\n<ul><li>[[reihe]]：电流相同，电压相加；**R = R₁ + R₂**——比任何一个电阻都大。</li><li>[[spannungsteiler]]：U₁ / U₂ = R₁ / R₂。</li><li>[[parallel]]：电压相同，电流相加；**1/R = 1/R₁ + 1/R₂**——比最小的那个电阻还小。</li><li>[[ersatzwiderstand]] R = U / I，其中 U 是电源电压，I 是干路电流。</li></ul>\n\n现在可以自由尝试：电路、元件和电压都可以随意改变。',
        en: '**Summary**\n\n<ul><li>[[reihe]]: same current, voltages add up; **R = R₁ + R₂** – larger than each single resistance.</li><li>[[spannungsteiler]]: U₁ / U₂ = R₁ / R₂.</li><li>[[parallel]]: same voltage, currents add up; **1/R = 1/R₁ + 1/R₂** – smaller than the smallest single resistance.</li><li>The [[ersatzwiderstand]] is R = U / I, with U at the supply and I in the main line.</li></ul>\n\nNow you can experiment freely: circuit, parts and voltage are all unlocked.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen Ersatzwiderstand haben 220 Ω und 330 Ω in Reihe?', zh: '220 Ω 和 330 Ω 串联，等效电阻是多少？', en: 'What is the equivalent resistance of 220 Ω and 330 Ω in series?' },
          options: [{ de: '550 Ω', zh: '550 Ω', en: '550 Ω' }, { de: '132 Ω', zh: '132 Ω', en: '132 Ω' }, { de: '110 Ω', zh: '110 Ω', en: '110 Ω' }],
          answer: 0,
          explain: { de: 'In Reihe addieren sich die Widerstände: R = 220 Ω + 330 Ω = 550 Ω. (132 Ω wäre die Parallelschaltung.)', zh: '串联时电阻相加：R = 220 Ω + 330 Ω = 550 Ω。（132 Ω 是并联的结果。）', en: 'In series the resistances add: R = 220 Ω + 330 Ω = 550 Ω. (132 Ω would be the parallel circuit.)' }
        },
        {
          q: { de: 'Welchen Ersatzwiderstand haben 60 Ω und 30 Ω parallel?', zh: '60 Ω 和 30 Ω 并联，等效电阻是多少？', en: 'What is the equivalent resistance of 60 Ω and 30 Ω in parallel?' },
          options: [{ de: '20 Ω', zh: '20 Ω', en: '20 Ω' }, { de: '45 Ω', zh: '45 Ω', en: '45 Ω' }, { de: '90 Ω', zh: '90 Ω', en: '90 Ω' }],
          answer: 0,
          explain: { de: '1/R = 1/60 Ω + 2/60 Ω = 3/60 Ω = 1/20 Ω.', zh: '1/R = 1/60 Ω + 2/60 Ω = 3/60 Ω = 1/20 Ω。', en: '1/R = 1/60 Ω + 2/60 Ω = 3/60 Ω = 1/20 Ω.' }
        },
        {
          q: { de: '30 Ω und 10 Ω sind in Reihe an 12 V angeschlossen. Welche Spannung liegt am 30-Ω-Widerstand?', zh: '30 Ω 和 10 Ω 串联接在 12 V 上。30 Ω 电阻两端的电压是多少？', en: '30 Ω and 10 Ω are connected in series to 12 V. What is the voltage across the 30 Ω resistor?' },
          options: [{ de: '9 V', zh: '9 V', en: '9 V' }, { de: '3 V', zh: '3 V', en: '3 V' }, { de: '6 V', zh: '6 V', en: '6 V' }],
          answer: 0,
          explain: { de: 'Gesamtwiderstand 40 Ω, Strom I = 12 V : 40 Ω = 0,3 A. Am 30-Ω-Widerstand: U = 30 Ω · 0,3 A = 9 V. Kürzer mit dem Spannungsteiler: Die Spannungen verhalten sich wie die Widerstände, 3 : 1.', zh: '总电阻 40 Ω，电流 I = 12 V ÷ 40 Ω = 0.3 A。30 Ω 电阻上的电压：U = 30 Ω × 0.3 A = 9 V。用分压规律更快：电压之比等于电阻之比，3 : 1。', en: 'Total resistance 40 Ω, current I = 12 V ÷ 40 Ω = 0.3 A. Across the 30 Ω resistor: U = 30 Ω × 0.3 A = 9 V. Quicker with the voltage divider: the voltages are in the ratio of the resistances, 3 : 1.' }
        },
        {
          q: { de: 'Zu einem Widerstand wird ein zweiter parallel geschaltet. Was passiert mit dem Strom in der Hauptleitung (gleiche Spannung)?', zh: '给一个电阻再并联一个电阻（电压不变）。干路电流会怎样？', en: 'A second resistor is connected in parallel with a first one (same voltage). What happens to the current in the main line?' },
          options: [{ de: 'Er wird größer.', zh: '变大。', en: 'It gets larger.' }, { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' }, { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Der neue Zweig ist ein zusätzlicher Weg für den Strom; der Strom im ersten Zweig bleibt gleich. Die Zweigströme addieren sich, also wird der Strom in der Hauptleitung größer – der Ersatzwiderstand ist kleiner geworden.', zh: '新的支路为电流多提供了一条通路；第一条支路的电流不变。各支路电流相加，所以干路电流变大——等效电阻变小了。', en: 'The new branch is an extra path for the current; the current in the first branch stays the same. The branch currents add, so the current in the main line increases – the equivalent resistance has become smaller.' }
        }
      ]
    }
  ]
});
