/* W-D03 · Hauptsätze der Thermodynamik / 热力学定律 / Laws of thermodynamics */
Lab.lesson({
  id: 'W-D03',
  requires: ['sims/thermodyn.js', { src: 'sims/thermodyn3d.js', module: true }],
  sim: () => Sims.thermodyn3d({ mode: 'process', modes: ['process'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'process', modes: ['process'], proc: 'V', reset: true, records: [], locked: ['proc', 'x', 'start', 'record'] },
      text: {
        de: 'Im Zylinder sind 0,04 mol Luft eingeschlossen, die wir als ideales Gas behandeln: am Anfang V = 1,0 L, T = 300 K, p ≈ 1,0 bar. Die [[innere_energie]] eines idealen Gases hängt nur von der Temperatur ab: ΔU = n · C_V · ΔT mit C_V = 20,8 J/(mol·K) für Luft.\n\nDer [[erster_hauptsatz|erste Hauptsatz der Thermodynamik]] ist der Energieerhaltungssatz für Wärme und Arbeit:\n\n<span class="formula">ΔU = Q + W</span>\n\nQ ist die dem Gas zugeführte Wärme, W die **am Gas** verrichtete Arbeit. Dehnt sich das Gas aus, verrichtet es selbst Arbeit – dann ist W negativ. Im p-V-Diagramm ist |W| die Fläche unter der Kurve.',
        zh: '气缸中封闭着 0.04 mol 空气，我们把它当作理想气体：开始时 V = 1.0 L，T = 300 K，p ≈ 1.0 bar。理想气体的[[innere_energie]]只与温度有关：ΔU = n · C_V · ΔT，对于空气 C_V = 20.8 J/(mol·K)。\n\n[[erster_hauptsatz]]就是关于热和功的能量守恒定律：\n\n<span class="formula">ΔU = Q + W</span>\n\nQ 是气体吸收的热量，W 是**外界对气体**做的功。气体膨胀时，它自己对外做功——这时 W 为负。在 p-V 图中，|W| 就是曲线下方的面积。',
        en: 'The cylinder contains 0.04 mol of air, which we treat as an ideal gas: at the start V = 1.0 L, T = 300 K, p ≈ 1.0 bar. The [[innere_energie]] of an ideal gas depends only on the temperature: ΔU = n · C_V · ΔT with C_V = 20.8 J/(mol·K) for air.\n\nThe [[erster_hauptsatz]] is the law of conservation of energy for heat and work:\n\n<span class="formula">ΔU = Q + W</span>\n\nQ is the heat supplied to the gas, W the work done **on the gas**. If the gas expands, it does work itself – then W is negative. In the p-V diagram, |W| is the area under the curve.'
      }
    },
    {
      type: 'task',
      sim: { proc: 'V', reset: true, records: [], cols: ['proc', 'T', 'V', 'Q', 'W', 'dU'], locked: ['proc', 'start'] },
      text: {
        de: '**[[isochor]]**: Der Kolben ist festgeklemmt, V bleibt gleich. Erwärme das Gas von 300 K auf **400 K** und trage den Messwert ein.',
        zh: '**[[isochor]]**：活塞被卡住，V 保持不变。把气体从 300 K 加热到 **400 K**，记录测量值。',
        en: '**[[isochor]]**: the piston is clamped, V stays the same. Heat the gas from 300 K to **400 K** and record the reading.'
      },
      goal: s => s.records.some(r => r.proc === 'V' && Math.abs(r.T0 - 300) < 0.5 && Math.abs(r.T - 400) < 0.5),
      done: {
        de: 'Q = +83,1 J, W = 0, ΔU = +83,1 J. Das Gas kann keine Arbeit verrichten, die ganze Wärme erhöht die innere Energie. Der Druck steigt auf 1,33 bar.',
        zh: 'Q = +83.1 J，W = 0，ΔU = +83.1 J。气体不能做功，吸收的热量全部用来增加内能。压强升高到 1.33 bar。',
        en: 'Q = +83.1 J, W = 0, ΔU = +83.1 J. The gas cannot do any work; all the heat increases the internal energy. The pressure rises to 1.33 bar.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['proc', 'x', 'start', 'record'] },
      text: {
        de: 'Jetzt **[[isobar]]**: Ein Gewicht liegt auf dem frei beweglichen Kolben, p bleibt gleich. Das Gas wird wieder von 300 K auf 400 K erwärmt. Wie viel Wärme braucht man dafür, verglichen mit dem isochoren Fall?',
        zh: '现在是**[[isobar]]**过程：一个重物压在可自由移动的活塞上，p 保持不变。气体同样从 300 K 加热到 400 K。与等容过程相比，需要多少热量？',
        en: 'Now **[[isobar]]**: a weight rests on the freely moving piston, p stays the same. The gas is again heated from 300 K to 400 K. How much heat is needed for this, compared with the isochoric case?'
      },
      options: [
        { de: 'mehr', zh: '更多', en: 'more' },
        { de: 'gleich viel', zh: '一样多', en: 'the same' },
        { de: 'weniger', zh: '更少', en: 'less' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { proc: 'p', reset: true, cols: ['proc', 'T', 'V', 'Q', 'W', 'dU'], locked: ['proc', 'start'] },
      text: {
        de: 'Erwärme isobar von 300 K auf **400 K** und trage den Messwert ein.',
        zh: '等压地从 300 K 加热到 **400 K**，记录测量值。',
        en: 'Heat isobarically from 300 K to **400 K** and record the reading.'
      },
      goal: s => s.records.some(r => r.proc === 'p' && Math.abs(r.T0 - 300) < 0.5 && Math.abs(r.T - 400) < 0.5),
      done: {
        de: 'Q = +116,4 J, W = −33,3 J, ΔU = +83,1 J. Das Gas dehnt sich auf 1,33 L aus und schiebt den Kolben samt Gewicht hoch – dafür gibt es 33,3 J als Arbeit ab. Die innere Energie steigt **genauso** wie im isochoren Fall, denn sie hängt nur von T ab.',
        zh: 'Q = +116.4 J，W = −33.3 J，ΔU = +83.1 J。气体膨胀到 1.33 L，把活塞连同重物推上去——为此它对外做了 33.3 J 的功。内能的增加与等容过程**完全一样**，因为内能只取决于 T。',
        en: 'Q = +116.4 J, W = −33.3 J, ΔU = +83.1 J. The gas expands to 1.33 L and pushes the piston and the weight up – for this it gives off 33.3 J as work. The internal energy rises **exactly as much** as in the isochoric case, because it depends only on T.'
      }
    },
    {
      type: 'task',
      sim: { proc: 'T', reset: true, cols: ['proc', 'T', 'V', 'Q', 'W', 'dU'], locked: ['proc', 'start'] },
      text: {
        de: '**[[isotherm]]**: Der Zylinder steht in einem großen Wasserbad, T bleibt 300 K. Lass das Gas langsam auf **2,0 L** ausdehnen und trage den Messwert ein.',
        zh: '**[[isotherm]]**过程：气缸放在一个大水槽中，T 保持 300 K。让气体缓慢膨胀到 **2.0 L**，记录测量值。',
        en: '**[[isotherm]]**: the cylinder stands in a large water bath, T stays 300 K. Let the gas expand slowly to **2.0 L** and record the reading.'
      },
      goal: s => s.records.some(r => r.proc === 'T' && Math.abs(r.V0 - 1) < 0.005 && Math.abs(r.V - 2) < 0.005),
      done: {
        de: 'ΔU = 0, Q = +69,2 J, W = −69,2 J. Die Temperatur bleibt gleich, also auch U. Die ganze aufgenommene Wärme gibt das Gas als Arbeit wieder ab. Der Druck halbiert sich (Boyle-Mariotte).',
        zh: 'ΔU = 0，Q = +69.2 J，W = −69.2 J。温度不变，所以 U 也不变。气体把吸收的热量全部以做功的形式放出。压强减半（玻意耳–马略特定律）。',
        en: 'ΔU = 0, Q = +69.2 J, W = −69.2 J. The temperature stays the same, and so does U. The gas gives off all the heat it takes in as work. The pressure halves (Boyle–Mariotte).'
      }
    },
    {
      type: 'predict',
      sim: { proc: 'Q', reset: true, locked: ['proc', 'x', 'start', 'record'] },
      text: {
        de: '**[[adiabatisch]]**: Der Zylinder ist dick wärmeisoliert, es kann keine Wärme hinein oder heraus (Q = 0). Das Gas dehnt sich von 1,0 L auf 2,0 L aus und schiebt dabei den Kolben. Was passiert mit seiner Temperatur?',
        zh: '**[[adiabatisch]]**过程：气缸用厚厚的隔热材料包着，热量既不能进也不能出（Q = 0）。气体从 1.0 L 膨胀到 2.0 L，同时推动活塞。它的温度会怎样？',
        en: '**[[adiabatisch]]**: the cylinder is thickly insulated, no heat can get in or out (Q = 0). The gas expands from 1.0 L to 2.0 L, pushing the piston. What happens to its temperature?'
      },
      options: [
        { de: 'Sie sinkt.', zh: '降低。', en: 'It falls.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['proc', 'T', 'V', 'Q', 'W', 'dU'], locked: ['proc', 'start'] },
      text: {
        de: 'Lass das Gas adiabatisch auf **2,0 L** ausdehnen und trage den Messwert ein.',
        zh: '让气体绝热膨胀到 **2.0 L**，记录测量值。',
        en: 'Let the gas expand adiabatically to **2.0 L** and record the reading.'
      },
      goal: s => s.records.some(r => r.proc === 'Q' && Math.abs(r.V0 - 1) < 0.005 && Math.abs(r.V - 2) < 0.005),
      done: {
        de: 'T sinkt auf 227 K, Q = 0, W = −60,4 J, ΔU = −60,4 J. Ohne Wärmezufuhr kann das Gas die Arbeit nur aus seiner inneren Energie bezahlen – es kühlt ab. Umgekehrt erwärmt sich Luft beim schnellen Zusammendrücken (Luftpumpe, Dieselmotor).',
        zh: 'T 降到 227 K，Q = 0，W = −60.4 J，ΔU = −60.4 J。没有热量输入时，气体只能用自己的内能来对外做功——于是它冷却了。反过来，快速压缩空气时空气会变热（打气筒、柴油机）。',
        en: 'T falls to 227 K, Q = 0, W = −60.4 J, ΔU = −60.4 J. With no heat supplied, the gas can only pay for the work out of its internal energy – it cools down. Conversely, air warms up when it is compressed quickly (bicycle pump, diesel engine).'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Der erste Hauptsatz sagt, dass Energie erhalten bleibt. Er sagt aber nicht, **in welche Richtung** Vorgänge von selbst ablaufen. Das regelt der [[zweiter_hauptsatz|zweite Hauptsatz der Thermodynamik]]:\n\n<ul><li>Wärme fließt von selbst nur vom wärmeren zum kälteren Körper, nie umgekehrt.</li><li>Es gibt keine periodisch arbeitende Maschine, die Wärme aus **einem** Wärmebehälter aufnimmt und vollständig in Arbeit umwandelt.</li></ul>\n\nEine Wärmekraftmaschine muss deshalb immer einen Teil der Wärme an einen kälteren Körper abgeben. Probiere es aus: Baue mit „Neuer Startpunkt“ aus mehreren Schritten einen geschlossenen Kreisprozess (zurück zu 1 L / 300 K) – zum Beispiel isotherm ausdehnen, isochor abkühlen, isotherm zusammendrücken, isochor erwärmen.',
        zh: '热力学第一定律说明能量守恒。但它没有说明过程会自发地朝**哪个方向**进行。这由[[zweiter_hauptsatz]]来决定：\n\n<ul><li>热量只能自发地从较热的物体传给较冷的物体，而不能反过来。</li><li>不存在这样一种循环工作的机器：它从**单一**热源吸收热量，并把它全部转化为功。</li></ul>\n\n所以热机必须总是把一部分热量放给较冷的物体。试一试：用“设为新的起点”把几个步骤连起来，组成一个闭合的循环过程（回到 1 L / 300 K）——例如等温膨胀、等容冷却、等温压缩、等容加热。',
        en: 'The first law says that energy is conserved. But it does not say **in which direction** processes run by themselves. That is settled by the [[zweiter_hauptsatz]]:\n\n<ul><li>Heat flows by itself only from the warmer to the colder body, never the other way.</li><li>There is no machine working in cycles that takes heat from **one** reservoir and turns it completely into work.</li></ul>\n\nA heat engine must therefore always give off part of the heat to a colder body. Try it: use “New start point” to build a closed cycle out of several steps (back to 1 L / 300 K) – for example expand isothermally, cool isochorically, compress isothermally, heat isochorically.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Gas nimmt 500 J Wärme auf und verrichtet dabei 200 J Arbeit an der Umgebung. Wie ändert sich seine innere Energie?', zh: '气体吸收了 500 J 的热量，同时对外界做了 200 J 的功。它的内能怎样变化？', en: 'A gas takes in 500 J of heat and does 200 J of work on its surroundings. How does its internal energy change?' },
          options: [{ de: 'Sie steigt um 300 J.', zh: '增加 300 J。', en: 'It rises by 300 J.' }, { de: 'Sie steigt um 700 J.', zh: '增加 700 J。', en: 'It rises by 700 J.' }, { de: 'Sie sinkt um 200 J.', zh: '减少 200 J。', en: 'It falls by 200 J.' }],
          answer: 0,
          explain: { de: 'ΔU = Q + W = 500 J + (−200 J) = 300 J; das Gas verrichtet die Arbeit, also ist W (am Gas) negativ.', zh: 'ΔU = Q + W = 500 J + (−200 J) = 300 J；是气体对外做功，所以 W（外界对气体做的功）为负。', en: 'ΔU = Q + W = 500 J + (−200 J) = 300 J; the gas does the work, so W (on the gas) is negative.' }
        },
        {
          q: { de: 'Ein ideales Gas dehnt sich isotherm aus. Was gilt?', zh: '理想气体等温膨胀。下列哪一项正确？', en: 'An ideal gas expands isothermally. Which is true?' },
          options: [{ de: 'ΔU = 0: Die aufgenommene Wärme wird vollständig als Arbeit abgegeben.', zh: 'ΔU = 0：吸收的热量全部以做功的形式放出。', en: 'ΔU = 0: all the heat taken in is given off as work.' }, { de: 'Q = 0: Es wird keine Wärme ausgetauscht.', zh: 'Q = 0：没有热交换。', en: 'Q = 0: no heat is exchanged.' }, { de: 'W = 0: Es wird keine Arbeit verrichtet.', zh: 'W = 0：不做功。', en: 'W = 0: no work is done.' }],
          answer: 0,
          explain: { de: 'Die innere Energie eines idealen Gases hängt nur von der Temperatur ab. Isotherm heißt T = konstant, also ΔU = 0. Aus ΔU = Q + W folgt Q = −W: Die aufgenommene Wärme wird vollständig als Arbeit nach außen abgegeben.', zh: '理想气体的内能只取决于温度。等温意味着 T 不变，所以 ΔU = 0。由 ΔU = Q + W 得 Q = −W：吸收的热量全部以功的形式对外输出。', en: 'The internal energy of an ideal gas depends only on its temperature. Isothermal means T is constant, so ΔU = 0. From ΔU = Q + W it follows that Q = −W: the heat taken in is given out completely as work.' }
        },
        {
          q: { de: 'Warum wird Luft in einer Luftpumpe warm, wenn man sie schnell zusammendrückt?', zh: '为什么快速压缩打气筒里的空气时，空气会变热？', en: 'Why does the air in a pump get warm when you compress it quickly?' },
          options: [{ de: 'Es wird Arbeit am Gas verrichtet, und in der kurzen Zeit kann kaum Wärme abfließen – U steigt.', zh: '外界对气体做功，而在这么短的时间里几乎没有热量散出——U 增大。', en: 'Work is done on the gas, and in the short time hardly any heat can flow away – U rises.' }, { de: 'Durch das Zusammendrücken entstehen neue Luftteilchen.', zh: '压缩时产生了新的空气粒子。', en: 'Compressing it creates new air particles.' }, { de: 'Die Hand gibt Wärme an die Luft ab.', zh: '手把热量传给了空气。', en: 'The hand gives off heat to the air.' }],
          answer: 0,
          explain: { de: 'Beim schnellen Zusammendrücken ist W > 0 (Arbeit am Gas), und in der kurzen Zeit fließt kaum Wärme ab (Q ≈ 0). Nach ΔU = Q + W steigt die innere Energie, also die Temperatur. Neue Teilchen entstehen nicht.', zh: '快速压缩时 W > 0（对气体做功），而在很短的时间内几乎没有热量散失（Q ≈ 0）。由 ΔU = Q + W，内能增加，温度也就升高。并没有产生新的粒子。', en: 'With quick compression W > 0 (work on the gas), and in the short time hardly any heat flows away (Q ≈ 0). By ΔU = Q + W the internal energy, and so the temperature, rises. No new particles are created.' }
        }
      ]
    }
  ]
});
