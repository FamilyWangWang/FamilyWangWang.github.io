/* W-C05 · Innere Energie / 内能 / Internal energy */
Lab.lesson({
  id: 'W-C05',
  requires: ['sims/thermodyn.js', { src: 'sims/thermodyn3d.js', module: true }],
  sim: () => Sims.thermodyn3d({ mode: 'shot', modes: ['shot'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'shot', modes: ['shot'], mat: 'pb', L: 1, m: 100, n: 0, records: [], locked: ['mat', 'L', 'm', 'turn', 'cool', 'record'] },
      text: {
        de: 'Die Teilchen eines Körpers bewegen sich ständig und üben Kräfte aufeinander aus. Ihre gesamte Bewegungs- und Lageenergie heißt [[innere_energie]] U. Je höher die Temperatur, desto schneller bewegen sich die Teilchen – desto größer ist U.\n\nDie innere Energie kann man auf zwei Arten erhöhen: durch [[waerme]] (ein heißerer Körper gibt Energie ab, z. B. eine Flamme) oder durch **Arbeit** (z. B. Reibung, Verformen, Zusammendrücken).\n\nJames Joule machte dazu 1845 berühmte Versuche. Hier ein einfacher: In einem geschlossenen Papprohr liegen 100 g Bleischrot. Dreht man das Rohr um, fällt der Schrot 1,0 m tief und prallt auf. Ein Thermometer misst die Temperatur des Schrots.',
        zh: '物体中的粒子在不停地运动，并且相互作用。它们的动能和势能的总和叫做[[innere_energie]] U。温度越高，粒子运动越快——U 就越大。\n\n有两种方法可以增大内能：通过[[waerme]]传递（较热的物体放出能量，例如火焰），或者通过**做功**（例如摩擦、使物体变形、压缩）。\n\n焦耳在 1845 年做过著名的实验。这里是一个简单的实验：一根封闭的纸管里装有 100 g 铅粒。把管子翻转过来，铅粒下落 1.0 m 并撞击管底。温度计测量铅粒的温度。',
        en: 'The particles of a body are always moving and exert forces on each other. Their total kinetic and potential energy is called the [[innere_energie]] U. The higher the temperature, the faster the particles move – the larger U is.\n\nThere are two ways to increase the internal energy: by [[waerme]] (a hotter body gives off energy, e.g. a flame) or by **work** (e.g. friction, deforming, compressing).\n\nJames Joule did famous experiments on this in 1845. Here is a simple one: a closed cardboard tube holds 100 g of lead shot. When you turn the tube over, the shot falls 1.0 m and hits the bottom. A thermometer measures the temperature of the shot.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['n', 'dT', 'E'], locked: ['mat', 'L', 'm', 'cool'] },
      text: {
        de: 'Drehe das Rohr **50-mal** um (Knopf „10× umdrehen“ oder das Rohr im 3D-Bild anklicken) und trage die Temperaturerhöhung ein. Wir nehmen an, dass keine Wärme an das Rohr und die Luft verloren geht.',
        zh: '把管子翻转 **50 次**（按“翻转 10 次”按钮，或在 3D 画面中点击管子），记录温度的升高。我们假设没有热量散失到管子和空气中。',
        en: 'Turn the tube over **50 times** (button “Turn over 10×”, or click the tube in the 3D view) and record the rise in temperature. We assume that no heat is lost to the tube or the air.'
      },
      goal: s => s.records.some(r => r.mat === 'pb' && r.L === 1 && r.m === 100 && r.n === 50),
      done: {
        de: 'Δϑ = 3,8 K. Bei jedem Fall wird Lageenergie m · g · h zu Bewegungsenergie und beim Aufprall zu innerer Energie des Schrots. 50 Fälle: 50 · 0,1 kg · 9,81 N/kg · 1 m = 49 J.',
        zh: 'Δϑ = 3.8 K。每次下落时，重力势能 m · g · h 转化为动能，撞击时又转化为铅粒的内能。50 次下落：50 × 0.1 kg × 9.81 N/kg × 1 m = 49 J。',
        en: 'Δϑ = 3.8 K. In every fall, potential energy m · g · h becomes kinetic energy and, on impact, internal energy of the shot. 50 falls: 50 × 0.1 kg × 9.81 N/kg × 1 m = 49 J.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['n', 'dT', 'E'], locked: ['mat', 'L', 'm', 'cool'] },
      text: {
        de: 'Drehe weiter, bis es insgesamt **100** Umdrehungen sind, und trage den Wert wieder ein.',
        zh: '继续翻转，直到总共 **100** 次，再记录一次。',
        en: 'Keep turning until there are **100** turns in total, and record the value again.'
      },
      goal: s => s.records.some(r => r.mat === 'pb' && r.L === 1 && r.m === 100 && r.n === 100),
      done: {
        de: 'Δϑ = 7,6 K – doppelte Arbeit, doppelte Temperaturerhöhung.',
        zh: 'Δϑ = 7.6 K——做功加倍，温度升高也加倍。',
        en: 'Δϑ = 7.6 K – twice the work, twice the rise in temperature.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mat', 'L', 'm', 'turn', 'cool', 'record'] },
      text: {
        de: 'Jetzt kommen **200 g** Bleischrot ins Rohr (Fallhöhe weiter 1,0 m, wieder ab 20 °C, keine Wärmeverluste). Wie groß ist die Temperaturerhöhung nach 100 Umdrehungen?',
        zh: '现在管子里装 **200 g** 铅粒（下落高度仍为 1.0 m，仍从 20 °C 开始，没有热量散失）。翻转 100 次后温度升高多少？',
        en: 'Now **200 g** of lead shot go into the tube (height of fall still 1.0 m, again starting at 20 °C, no heat losses). How large is the rise in temperature after 100 turns?'
      },
      options: [
        { de: 'wieder 7,6 K', zh: '仍是 7.6 K', en: '7.6 K again' },
        { de: '15,2 K – doppelt so viel', zh: '15.2 K——两倍', en: '15.2 K – twice as much' },
        { de: '3,8 K – halb so viel', zh: '3.8 K——一半', en: '3.8 K – half as much' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { m: 200, n: 0, cols: ['m', 'n', 'dT', 'E'], locked: ['mat', 'L', 'm'] },
      text: {
        de: 'Prüfe es mit 200 g: 100 Umdrehungen, dann eintragen.',
        zh: '用 200 g 检验：翻转 100 次，然后记录。',
        en: 'Check it with 200 g: 100 turns, then record.'
      },
      goal: s => s.records.some(r => r.mat === 'pb' && r.L === 1 && r.m === 200 && r.n === 100),
      done: {
        de: 'Wieder 7,6 K. Die doppelte Masse bekommt zwar doppelt so viel Energie (98 J statt 49 J), braucht aber auch doppelt so viel für dieselbe Erwärmung. Es gilt\n\n<span class="formula">n · m · g · h = c · m · Δϑ   →   Δϑ = n · g · h / c</span>\n\nDie Masse kürzt sich heraus.',
        zh: '仍是 7.6 K。质量加倍，得到的能量虽然也加倍（98 J 而不是 49 J），但升高同样的温度也需要两倍的能量。有\n\n<span class="formula">n · m · g · h = c · m · Δϑ   →   Δϑ = n · g · h / c</span>\n\n质量被约掉了。',
        en: '7.6 K again. Twice the mass does get twice the energy (98 J instead of 49 J), but it also needs twice as much for the same warming. We have\n\n<span class="formula">n · m · g · h = c · m · Δϑ   →   Δϑ = n · g · h / c</span>\n\nThe mass cancels out.'
      }
    },
    {
      type: 'task',
      sim: { m: 100, n: 0, cols: ['mat', 'L', 'n', 'dT', 'c'], locked: ['m'] },
      text: {
        de: 'Miss jeweils nach 100 Umdrehungen (vorher „Neu“ drücken): Blei mit **0,5 m** Fallhöhe und **Kupferschrot** mit 1,0 m Fallhöhe.',
        zh: '每次翻转 100 次后测量（之前先按“重新开始”）：下落高度 **0.5 m** 的铅粒，以及下落高度 1.0 m 的**铜粒**。',
        en: 'Measure after 100 turns each time (press “Start again” first): lead with a height of fall of **0.5 m**, and **copper shot** with a height of fall of 1.0 m.'
      },
      goal: s => s.records.some(r => r.mat === 'pb' && r.L === 0.5 && r.n === 100) && s.records.some(r => r.mat === 'cu' && r.L === 1 && r.n === 100),
      done: {
        de: 'Halbe Fallhöhe: 3,8 K. Kupfer: nur 2,5 K, weil Kupfer eine dreimal so große [[waermekapazitaet]] hat (385 statt 129 J/(kg·K)). Die letzte Tabellenzeile rechnet c aus deinen Messungen zurück (bis auf die Ablesegenauigkeit des Thermometers von 0,1 K) – so bestimmte Joule, wie viel Arbeit derselben Erwärmung entspricht wie eine bestimmte Wärme.',
        zh: '下落高度减半：3.8 K。铜：只有 2.5 K，因为铜的[[waermekapazitaet]]是铅的三倍（385 而不是 129 J/(kg·K)）。表格最后一行根据你的测量反推出 c（误差来自温度计 0.1 K 的读数精度）——焦耳就是这样确定了多少功与多少热量产生相同的升温效果。',
        en: 'Half the height of fall: 3.8 K. Copper: only 2.5 K, because copper has three times the [[waermekapazitaet]] (385 instead of 129 J/(kg·K)). The last row of the table works c out from your readings (up to the 0.1 K reading accuracy of the thermometer) – this is how Joule found how much work produces the same warming as a given amount of heat.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[innere_energie]] U: die gesamte Energie der Teilchen eines Körpers. Höhere Temperatur → größeres U.</li><li>U ändert sich durch zugeführte [[waerme]] Q oder durch am Körper verrichtete Arbeit W:</li></ul><span class="formula">ΔU = Q + W</span><ul><li>Am Ergebnis sieht man nicht, ob durch Wärme oder durch Arbeit erwärmt wurde: 7,6 K bleiben 7,6 K.</li><li>Für die Erwärmung ohne Phasenübergang gilt ΔU = c · m · Δϑ.</li><li>Energie geht nicht verloren, sie wird nur umgewandelt ([[energieerhaltung]]).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[innere_energie]] U：物体中所有粒子的能量的总和。温度越高 → U 越大。</li><li>U 可以通过吸收[[waerme]] Q 或者外界对物体做功 W 而改变：</li></ul><span class="formula">ΔU = Q + W</span><ul><li>从结果看不出物体是被加热的还是被做功而升温的：7.6 K 就是 7.6 K。</li><li>没有物态变化时，升温满足 ΔU = c · m · Δϑ。</li><li>能量不会消失，只会转化（[[energieerhaltung]]）。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[innere_energie]] U: the total energy of the particles of a body. Higher temperature → larger U.</li><li>U changes through heat Q supplied ([[waerme]]) or through work W done on the body:</li></ul><span class="formula">ΔU = Q + W</span><ul><li>You cannot tell from the result whether the body was warmed by heat or by work: 7.6 K is 7.6 K.</li><li>For warming without a change of state, ΔU = c · m · Δϑ.</li><li>Energy is not lost, it is only converted ([[energieerhaltung]]).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Beim schnellen Aufpumpen eines Fahrradreifens wird die Luftpumpe warm. Wodurch nimmt die innere Energie der Luft in der Pumpe hier vor allem zu?', zh: '快速给自行车打气时，打气筒会变热。这里筒内空气的内能主要是通过什么增加的？', en: 'When you pump up a bicycle tyre quickly, the pump gets warm. What mainly increases the internal energy of the air in the pump here?' },
          options: [{ de: 'durch Arbeit beim Zusammendrücken der Luft', zh: '压缩空气时所做的功', en: 'by the work done in compressing the air' }, { de: 'durch Wärme aus der Umgebung', zh: '从周围环境吸收的热量', en: 'by heat from the surroundings' }, { de: 'Sie nimmt gar nicht zu.', zh: '内能根本没有增加。', en: 'It does not increase at all.' }],
          answer: 0,
          explain: { de: 'Beim Zusammendrücken wird Arbeit an der Luft verrichtet. Weil das schnell geht, kann kaum Wärme abfließen: Die innere Energie steigt, die Luft wird heiß. Die Umgebung ist ja kühler als die Pumpe, sie liefert keine Wärme dazu.', zh: '压缩时对空气做了功。因为压得很快，热量几乎来不及散失：内能增加，空气变热。周围环境比打气筒凉，它并没有提供热量。', en: 'Compressing the air does work on it. Because it happens quickly, hardly any heat can flow away: the internal energy rises and the air gets hot. The surroundings are cooler than the pump, so they supply no heat.' }
        },
        {
          q: { de: 'Bleischrot (c = 129 J/(kg·K)) fällt im Rohr 200-mal 1,0 m tief. Keine Wärmeverluste. Um wie viel steigt seine Temperatur?', zh: '铅粒（c = 129 J/(kg·K)）在管中下落 200 次，每次 1.0 m。没有热量散失。它的温度升高多少？', en: 'Lead shot (c = 129 J/(kg·K)) falls 1.0 m in the tube 200 times. No heat losses. By how much does its temperature rise?' },
          options: [{ de: 'etwa 15 K', zh: '约 15 K', en: 'about 15 K' }, { de: 'etwa 7,6 K', zh: '约 7.6 K', en: 'about 7.6 K' }, { de: 'etwa 1,5 K', zh: '约 1.5 K', en: 'about 1.5 K' }],
          answer: 0,
          explain: { de: 'Δϑ = n · g · h / c = 200 · 9,81 · 1 / 129 K ≈ 15,2 K – unabhängig von der Masse.', zh: 'Δϑ = n · g · h / c = 200 × 9.81 × 1 / 129 K ≈ 15.2 K——与质量无关。', en: 'Δϑ = n · g · h / c = 200 × 9.81 × 1 / 129 K ≈ 15.2 K – independent of the mass.' }
        },
        {
          q: { de: 'Ein Körper bekommt 300 J Wärme zugeführt, und gleichzeitig wird an ihm 200 J Arbeit verrichtet. Wie ändert sich seine innere Energie?', zh: '一个物体吸收了 300 J 的热量，同时外界对它做了 200 J 的功。它的内能怎样变化？', en: 'A body is given 300 J of heat, and at the same time 200 J of work is done on it. How does its internal energy change?' },
          options: [{ de: 'Sie steigt um 500 J.', zh: '增加 500 J。', en: 'It rises by 500 J.' }, { de: 'Sie steigt um 100 J.', zh: '增加 100 J。', en: 'It rises by 100 J.' }, { de: 'Sie steigt um 300 J.', zh: '增加 300 J。', en: 'It rises by 300 J.' }],
          answer: 0,
          explain: { de: 'ΔU = Q + W = 300 J + 200 J = 500 J.', zh: 'ΔU = Q + W = 300 J + 200 J = 500 J。', en: 'ΔU = Q + W = 300 J + 200 J = 500 J.' }
        }
      ]
    }
  ]
});
