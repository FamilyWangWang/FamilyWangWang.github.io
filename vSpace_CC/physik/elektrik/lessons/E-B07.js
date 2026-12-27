/* E-B07 · Kurzschluss, Sicherung, Sicherheit / 短路、保险丝与用电安全 / Short circuit, fuses and safety */
Lab.lesson({
  id: 'E-B07',
  requires: ['sims/network.js', { src: 'sims/network3d.js', module: true }],
  sim: () => Sims.network3d({ topo: 'parallel', c1: 'l6', c2: 'none', U: 6, ri: 0.5 }),
  steps: [
    {
      type: 'explain',
      sim: { topo: 'parallel', topos: ['parallel'], c1: 'l6', c2: 'none', comps: ['l6', 'wire', 'none'], U: 6, ri: 0.5, vAt: 's1', power: false, showFuse: true, fuse: 0,
        cols: ['circ', 'Uv', 'I'], records: [], locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'fuse', 'record'] },
      text: {
        de: 'Eine Lampe (6 V / 3 W) leuchtet am Netzgerät. Halter 2 liegt **parallel** zur Lampe und ist noch leer. Das Amperemeter zeigt 0,49 A.\n\nEin echtes Netzgerät liefert nicht beliebig viel Strom: In ihm selbst steckt ein kleiner Widerstand, der [[innenwiderstand]] (hier 0,5 Ω).\n\nWas passiert, wenn jemand die beiden Anschlüsse von Halter 2 mit einem **dicken Draht** verbindet?',
        zh: '一个灯泡（6 V / 3 W）接在电源上正常发光。支架 2 与灯泡**并联**，现在还是空的。电流表显示 0.49 A。\n\n真实的电源不能提供无限大的电流：电源内部本身也有一个小电阻，叫做[[innenwiderstand]]（这里是 0.5 Ω）。\n\n如果有人用一根**粗导线**把支架 2 的两个接线柱连起来，会发生什么？',
        en: 'A bulb (6 V / 3 W) shines on the power supply. Holder 2 is **in parallel** with the bulb and still empty. The ammeter shows 0.49 A.\n\nA real power supply cannot deliver any amount of current: inside it there is a small resistance, the [[innenwiderstand]] (here 0.5 Ω).\n\nWhat happens if someone joins the two terminals of holder 2 with a **thick wire**?'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der dicke Draht wird parallel zur Lampe gesteckt. Was passiert?',
        zh: '把粗导线与灯泡并联。会发生什么？',
        en: 'The thick wire is plugged in parallel with the bulb. What happens?'
      },
      options: [
        { de: 'Die Lampe geht aus, und ein riesiger Strom fließt durch den Draht.', zh: '灯泡熄灭，导线中有极大的电流。', en: 'The bulb goes out, and a huge current flows through the wire.' },
        { de: 'Die Lampe leuchtet heller.', zh: '灯泡更亮了。', en: 'The bulb shines more brightly.' },
        { de: 'Nichts – der Draht ist ja kein Gerät.', zh: '什么也不发生——导线又不是用电器。', en: 'Nothing – the wire is not an appliance.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'U', 'vAt', 'fuse'] },
      text: {
        de: 'Stecke den **dicken Draht** in Halter 2 und trage die Messwerte ein.',
        zh: '把**粗导线**插到支架 2 上，并记录数据。',
        en: 'Plug the **thick wire** into holder 2 and record the values.'
      },
      goal: s => s.records.some(r => r.c2 === 'wire' && r.I > 5000),
      done: {
        de: 'Ein [[kurzschluss]]! Der Strom nimmt den bequemen Weg durch den Draht, fast ohne Widerstand: Das Amperemeter zeigt **10,9 A** – rund 22-mal so viel wie vorher. An der Lampe liegen nur noch 0,54 V, sie geht aus. Die Kabel werden heiß – in einer Wohnung könnte das einen Brand auslösen.',
        zh: '这就是[[kurzschluss]]！电流从几乎没有电阻的导线中“抄近路”流过：电流表显示 **10.9 A**——约为原来的 22 倍。灯泡两端只剩 0.54 V，灯泡熄灭了。导线会发烫——在家里这可能引起火灾。',
        en: 'A [[kurzschluss]]! The current takes the easy path through the wire with almost no resistance: the ammeter shows **10.9 A** – about 22 times as much as before. Only 0.54 V is left across the bulb, so it goes out. The leads get hot – in a home this could start a fire.'
      }
    },
    {
      type: 'explain',
      sim: { c2: 'none', fuse: 2, locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'fuse', 'record'] },
      text: {
        de: 'Davor schützt eine [[sicherung]]. Sie wird in die Hauptleitung geschaltet (im Bild links vorne). Die Feinsicherung enthält einen dünnen Draht. Fließt mehr als 2 A, wird er so heiß, dass er schmilzt – der Stromkreis ist unterbrochen, bevor die Kabel gefährlich heiß werden.\n\nJetzt steckt eine 2-A-Sicherung im Kreis. Die Lampe leuchtet wie vorher.',
        zh: '[[sicherung]]可以防止这种危险。它接在干路上（在画面左前方）。玻璃管保险丝里有一根细金属丝。电流超过 2 A 时，它会热得熔断——在导线变得危险之前，电路就被切断了。\n\n现在电路中接入了一个 2 A 的保险丝。灯泡和刚才一样亮。',
        en: 'A [[sicherung]] protects against this. It is connected in the main line (front left in the picture). The fuse contains a thin wire. If more than 2 A flows, it gets so hot that it melts – the circuit is broken before the leads become dangerously hot.\n\nNow a 2 A fuse is in the circuit. The bulb shines as before.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'U', 'vAt', 'fuse'] },
      text: {
        de: 'Verursache noch einmal einen Kurzschluss mit dem dicken Draht. Nimm den Draht danach wieder heraus und setze eine **neue Sicherung** ein (Knopf oder Klick auf die Sicherung).',
        zh: '再用粗导线造成一次短路。然后把导线拿掉，换上**新的保险丝**（点击按钮或点击保险丝）。',
        en: 'Cause a short circuit again with the thick wire. Then take the wire out again and fit a **new fuse** (button or click the fuse).'
      },
      goal: s => s.fuseCount > 0 && s.c2 !== 'wire' && !s.fuseBlown && s.res.b1 > 0.5 && s.fuse > 0,
      done: {
        de: 'Beim Kurzschluss ist die Sicherung sofort **durchgebrannt**, der Strom war null, kein Kabel wurde heiß. Erst nachdem der Fehler (der Draht) beseitigt war, durfte eine neue Sicherung eingesetzt werden – genau so muss man es auch zu Hause machen.',
        zh: '短路时保险丝立刻**熔断**了，电流变为零，导线没有发烫。只有在排除故障（拿掉导线）之后，才能换上新的保险丝——在家里也必须这样做。',
        en: 'In the short circuit the fuse **blew** at once, the current dropped to zero and no lead got hot. Only after the fault (the wire) had been removed could a new fuse be fitted – that is exactly how it must be done at home too.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'c1', 'U', 'vAt', 'record'] },
      text: {
        de: 'Im Haus schützen **Sicherungsautomaten** (meist 16 A) jeden Stromkreis. Sie lösen nicht nur beim Kurzschluss aus, sondern auch bei [[ueberlastung]]: wenn zu viele Geräte an derselben Leitung hängen, z. B. Wasserkocher, Föhn und Heizlüfter an einer Mehrfachsteckdose (zusammen über 20 A).\n\nDer **FI-Schutzschalter** schaltet ab, wenn Strom über einen falschen Weg abfließt – etwa durch einen Menschen. Er rettet Leben.\n\nRegeln: Nie an Steckdosen basteln, keine beschädigten Kabel benutzen, keine Mehrfachsteckdosen hintereinander stecken, elektrische Geräte fern vom Wasser halten.',
        zh: '家里的每条电路都由**自动空气开关**（通常 16 A）保护。它不仅在短路时跳闸，在[[ueberlastung]]时也会跳闸：同一条线路上接了太多用电器，例如电水壶、电吹风和暖风机同时插在一个插线板上（合计超过 20 A）。\n\n**漏电保护器**在电流从错误的路径流走（例如流过人体）时切断电路。它能救命。\n\n安全规则：不要摆弄插座，不要使用破损的电线，不要把插线板一个接一个地串起来，用电器要远离水。',
        en: 'At home **circuit breakers** (usually 16 A) protect every circuit. They trip not only in a short circuit but also with an [[ueberlastung]]: when too many appliances hang on the same line, e.g. kettle, hairdryer and fan heater on one power strip (together over 20 A).\n\nThe **residual current device (RCD)** switches off when current leaks away by a wrong path – for example through a person. It saves lives.\n\nRules: never tinker with sockets, never use damaged cables, never plug power strips into each other, keep electrical appliances away from water.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[kurzschluss]]: Der Strom findet einen Weg (fast) ohne Widerstand; der Strom wird riesig, Kabel werden heiß – Brandgefahr.</li><li>Die [[sicherung]] in der Hauptleitung unterbricht den Kreis, wenn der Strom zu groß wird (Kurzschluss oder [[ueberlastung]]).</li><li>Erst den Fehler beseitigen, dann eine neue Sicherung einsetzen bzw. den Automaten wieder einschalten.</li><li>Der FI-Schutzschalter schützt Menschen.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[kurzschluss]]：电流找到了一条（几乎）没有电阻的通路；电流变得极大，导线发烫——有起火危险。</li><li>接在干路上的[[sicherung]]在电流过大时（短路或[[ueberlastung]]）切断电路。</li><li>先排除故障，再换上新的保险丝或重新合上空气开关。</li><li>漏电保护器保护人身安全。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[kurzschluss]]: the current finds a path with (almost) no resistance; the current becomes huge and leads get hot – fire risk.</li><li>The [[sicherung]] in the main line breaks the circuit when the current gets too large (short circuit or [[ueberlastung]]).</li><li>Remove the fault first, then fit a new fuse or switch the breaker back on.</li><li>The RCD protects people.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo muss eine Sicherung eingebaut werden?', zh: '保险丝应该接在哪里？', en: 'Where must a fuse be fitted?' },
          options: [{ de: 'In die Hauptleitung, damit der ganze Strom durch sie fließt', zh: '接在干路上，让全部电流都流过它', en: 'In the main line, so that all the current flows through it' }, { de: 'Parallel zu einer Lampe', zh: '与某个灯泡并联', en: 'In parallel with a bulb' }, { de: 'Irgendwo, das ist egal', zh: '接在哪里都行', en: 'Anywhere, it does not matter' }],
          answer: 0,
          explain: { de: 'Die Sicherung soll den gesamten Strom überwachen, darum gehört sie in die Hauptleitung, in Reihe mit allem, was sie schützt. Parallel zu einer Lampe würde sie nur einen Teil des Stroms sehen – oder die Lampe kurzschließen.', zh: '保险丝要监控全部电流，所以必须串联在干路上，和它所保护的所有用电器串联。如果并联在灯泡两端，它只会通过一部分电流——或者把灯泡短路。', en: 'The fuse must monitor the total current, so it belongs in the main line, in series with everything it protects. In parallel with a lamp it would only see part of the current – or short-circuit the lamp.' }
        },
        {
          q: { de: 'Wasserkocher (9 A), Föhn (8 A) und Heizlüfter (9 A) hängen an einem 16-A-Stromkreis. Was passiert?', zh: '电水壶（9 A）、电吹风（8 A）和暖风机（9 A）接在同一条 16 A 的电路上。会发生什么？', en: 'A kettle (9 A), a hairdryer (8 A) and a fan heater (9 A) are on one 16 A circuit. What happens?' },
          options: [{ de: 'Überlastung – der Sicherungsautomat schaltet ab.', zh: '过载——空气开关跳闸。', en: 'Overload – the circuit breaker trips.' }, { de: 'Nichts, jedes Gerät braucht weniger als 16 A.', zh: '什么也不发生，每个用电器都不到 16 A。', en: 'Nothing, each appliance needs less than 16 A.' }],
          answer: 0,
          explain: { de: 'Die Geräte sind parallel geschaltet, ihre Ströme addieren sich: 9 A + 8 A + 9 A = 26 A. Das ist viel mehr als 16 A – der Sicherungsautomat schaltet ab, bevor die Leitung zu heiß wird.', zh: '这些电器是并联的，电流相加：9 A + 8 A + 9 A = 26 A。远大于 16 A——空气开关会在导线过热之前跳闸。', en: 'The appliances are in parallel, so their currents add up: 9 A + 8 A + 9 A = 26 A. That is far more than 16 A – the circuit breaker trips before the wire gets too hot.' }
        },
        {
          q: { de: 'Die Sicherung ist durchgebrannt. Was tust du zuerst?', zh: '保险丝熔断了。你首先应该做什么？', en: 'The fuse has blown. What do you do first?' },
          options: [{ de: 'Die Ursache suchen und beseitigen', zh: '找出并排除故障原因', en: 'Find and remove the cause' }, { de: 'Die Sicherung durch einen Draht ersetzen', zh: '用一根铁丝代替保险丝', en: 'Replace the fuse with a piece of wire' }, { de: 'Eine stärkere Sicherung einsetzen', zh: '换一个更大的保险丝', en: 'Fit a stronger fuse' }],
          answer: 0,
          explain: { de: 'Die Sicherung hat einen Fehler (Kurzschluss oder Überlastung) angezeigt. Erst muss die Ursache weg. Ein Draht oder eine stärkere Sicherung würde den Schutz aufheben – die Leitung könnte heiß werden und einen Brand auslösen.', zh: '保险丝熔断说明出了故障（短路或过载）。首先要排除原因。用铁丝代替或换更大的保险丝会使保护失效——导线可能过热并引起火灾。', en: 'The fuse has signalled a fault (short circuit or overload). First the cause must be removed. A wire or a stronger fuse would cancel the protection – the wiring could overheat and start a fire.' }
        }
      ]
    }
  ]
});
