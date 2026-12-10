/* E-D10 · Spule und Kondensator im Wechselstromkreis / 交流电路中的线圈与电容器 / Coil and capacitor in AC circuits */
Lab.lesson({
  id: 'E-D10',
  requires: [{ src: 'sims/acem3d.js', module: true }],
  sim: () => Sims.acem3d({ mode: 'ac', comp: 'R', f: 50 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ac', comp: 'R', f: 50, locked: ['comp', 'f'] },
      text: {
        de: 'Ein Generator liefert [[wechselstrom]] mit dem Effektivwert U_eff = 10 V. Seine Frequenz f lässt sich einstellen. Ein Strommesser zeigt den Effektivwert I_eff des Stroms. Das Oszilloskop in der Skizze zeigt den zeitlichen Verlauf von Spannung u(t) (gelb) und Strom i(t) (blau).\n\nZuerst ist ein ohmscher Widerstand R = 100 Ω angeschlossen. Nach dem ohmschen Gesetz gilt\n\n<span class="formula">I_eff = U_eff / R = 10 V / 100 Ω = 100 mA</span>',
        zh: '信号发生器输出有效值 U_eff = 10 V 的[[wechselstrom]]。它的频率 f 可以调节。电流表显示电流的有效值 I_eff。示意图中的示波器显示电压 u(t)（黄色）和电流 i(t)（蓝色）随时间的变化。\n\n先接入一个 R = 100 Ω 的电阻。根据欧姆定律\n\n<span class="formula">I_eff = U_eff / R = 10 V / 100 Ω = 100 mA</span>',
        en: 'A generator supplies [[wechselstrom]] with the effective (rms) value U_eff = 10 V. Its frequency f can be set. An ammeter shows the effective value I_eff of the current. The oscilloscope in the sketch shows voltage u(t) (yellow) and current i(t) (blue) over time.\n\nFirst a resistor R = 100 Ω is connected. By Ohm\'s law\n\n<span class="formula">I_eff = U_eff / R = 10 V / 100 Ω = 100 mA</span>'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ac', comp: 'R', f: 50, reset: true, locked: ['comp'] },
      text: {
        de: 'Stelle nacheinander 25 Hz und 200 Hz ein. Hängt der Strom durch den Widerstand von der Frequenz ab?',
        zh: '依次调到 25 Hz 和 200 Hz。通过电阻的电流与频率有关吗？',
        en: 'Set 25 Hz and then 200 Hz. Does the current through the resistor depend on the frequency?'
      },
      goal: s => s.seen.includes('ac:R:25') && s.seen.includes('ac:R:200'),
      done: {
        de: 'Nein: Immer 100 mA. Strom und Spannung erreichen ihre Maxima und Nulldurchgänge gleichzeitig, sie sind **in Phase**.',
        zh: '无关：始终是 100 mA。电流和电压同时达到最大值、同时过零，它们是**同相**的。',
        en: 'No: always 100 mA. Current and voltage reach their maxima and zero crossings at the same time; they are **in phase**.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ac', comp: 'L', f: 50, hide: true, locked: ['comp', 'f'] },
      text: {
        de: 'Jetzt eine [[spule]] mit Eisenkern (L = 0,318 H, ihr Drahtwiderstand ist vernachlässigbar). In ihr wird bei jeder Stromänderung eine Gegenspannung induziert (Selbstinduktion). Was passiert mit dem Strom, wenn man die Frequenz erhöht?',
        zh: '现在接入一个带铁芯的[[spule]]（L = 0.318 H，导线电阻可以忽略）。电流每次变化时，线圈中都会感应出一个反向电压（自感）。提高频率时，电流会怎样？',
        en: 'Now a [[spule]] with an iron core (L = 0.318 H, its wire resistance is negligible). Every change of current induces a counter-voltage in it (self-induction). What happens to the current when the frequency is increased?'
      },
      options: [
        { de: 'Er wird kleiner.', zh: '电流变小。', en: 'It gets smaller.' },
        { de: 'Er wird größer.', zh: '电流变大。', en: 'It gets larger.' },
        { de: 'Er bleibt gleich.', zh: '电流不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ac', comp: 'L', f: 50, reset: true, locked: ['comp'] },
      text: {
        de: 'Überprüfe es: Stelle mit der Spule 25 Hz und 200 Hz ein.',
        zh: '检验一下：接线圈时分别调到 25 Hz 和 200 Hz。',
        en: 'Check it: with the coil, set 25 Hz and 200 Hz.'
      },
      goal: s => s.seen.includes('ac:L:25') && s.seen.includes('ac:L:200'),
      done: {
        de: 'Je höher die Frequenz, desto schneller ändert sich der Strom und desto größer ist die Gegenspannung. Die Spule wirkt wie ein Widerstand, der mit f wächst, ein **induktiver** [[blindwiderstand]]:\n\n<span class="formula">X_L = 2π · f · L</span>\n\n25 Hz: 50 Ω → 200 mA · 50 Hz: 100 Ω → 100 mA · 200 Hz: 400 Ω → 25 mA. Bei Gleichstrom (f = 0) wäre X_L = 0: Dann begrenzt nur der Drahtwiderstand den Strom.',
        zh: '频率越高，电流变化越快，反向电压就越大。线圈的作用就像一个随 f 增大的电阻，即**感抗**（一种[[blindwiderstand]]）：\n\n<span class="formula">X_L = 2π · f · L</span>\n\n25 Hz：50 Ω → 200 mA · 50 Hz：100 Ω → 100 mA · 200 Hz：400 Ω → 25 mA。对直流（f = 0）则 X_L = 0：这时只有导线电阻限制电流。',
        en: 'The higher the frequency, the faster the current changes and the larger the counter-voltage. The coil acts like a resistance that grows with f, an **inductive** [[blindwiderstand]]:\n\n<span class="formula">X_L = 2π · f · L</span>\n\n25 Hz: 50 Ω → 200 mA · 50 Hz: 100 Ω → 100 mA · 200 Hz: 400 Ω → 25 mA. For direct current (f = 0), X_L = 0: then only the wire resistance limits the current.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ac', comp: 'C', f: 50, hide: true, locked: ['comp', 'f'] },
      text: {
        de: 'Nun ein [[kondensator]] (C = 31,8 μF). Durch ihn selbst fließen keine Ladungen hindurch. Er wird aber in jeder Halbperiode umgeladen, und dabei fließt in den Zuleitungen ein Strom. Was passiert mit dem Strom, wenn man die Frequenz erhöht?',
        zh: '现在接入一个[[kondensator]]（C = 31.8 μF）。电荷并不穿过电容器本身。但它在每个半周期都要反向充电，这时导线中就有电流。提高频率时，电流会怎样？',
        en: 'Now a [[kondensator]] (C = 31.8 μF). No charges flow through the capacitor itself. But it is recharged every half period, and during that a current flows in the leads. What happens to the current when the frequency is increased?'
      },
      options: [
        { de: 'Er wird größer.', zh: '电流变大。', en: 'It gets larger.' },
        { de: 'Er wird kleiner.', zh: '电流变小。', en: 'It gets smaller.' },
        { de: 'Er bleibt gleich.', zh: '电流不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ac', comp: 'C', f: 50, reset: true, locked: ['comp'] },
      text: {
        de: 'Überprüfe es: Stelle mit dem Kondensator 25 Hz und 200 Hz ein.',
        zh: '检验一下：接电容器时分别调到 25 Hz 和 200 Hz。',
        en: 'Check it: with the capacitor, set 25 Hz and 200 Hz.'
      },
      goal: s => s.seen.includes('ac:C:25') && s.seen.includes('ac:C:200'),
      done: {
        de: 'Je höher die Frequenz, desto öfter pro Sekunde wird der Kondensator umgeladen und desto größer ist der Strom. Der **kapazitive** Blindwiderstand sinkt mit f:\n\n<span class="formula">X_C = 1 / (2π · f · C)</span>\n\n25 Hz: 200 Ω → 50 mA · 50 Hz: 100 Ω → 100 mA · 200 Hz: 25 Ω → 400 mA. Bei Gleichstrom ist der Kondensator nach dem Aufladen eine Sperre: Es fließt kein Strom mehr.',
        zh: '频率越高，电容器每秒反向充电的次数越多，电流就越大。**容抗**随 f 增大而减小：\n\n<span class="formula">X_C = 1 / (2π · f · C)</span>\n\n25 Hz：200 Ω → 50 mA · 50 Hz：100 Ω → 100 mA · 200 Hz：25 Ω → 400 mA。对直流，电容器充满电后就把电流挡住：不再有电流。',
        en: 'The higher the frequency, the more often per second the capacitor is recharged and the larger the current. The **capacitive** reactance falls with f:\n\n<span class="formula">X_C = 1 / (2π · f · C)</span>\n\n25 Hz: 200 Ω → 50 mA · 50 Hz: 100 Ω → 100 mA · 200 Hz: 25 Ω → 400 mA. For direct current, the capacitor blocks once it is charged: no more current flows.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'ac', comp: 'C', f: 50, locked: ['comp', 'f'] },
      text: {
        de: 'Sieh dir das Oszilloskop an: Beim Kondensator sind Strom und Spannung **nicht in Phase**. Der Strom ist am größten, wenn sich die Spannung am schnellsten ändert, also beim Nulldurchgang der Spannung. Wenn die Spannung ihr Maximum erreicht, ist der Kondensator voll geladen und der Strom null.\n\nDer Strom erreicht sein Maximum also eine Viertelperiode **vor** der Spannung. Man sagt: Die [[phasenverschiebung]] beträgt 90°, der Strom eilt voraus.',
        zh: '看示波器：接电容器时，电流和电压**不同相**。电压变化最快时，即电压过零时，电流最大。电压达到最大值时，电容器充满，电流为零。\n\n所以电流比电压**提前**四分之一周期达到最大值。我们说：[[phasenverschiebung]]为 90°，电流超前。',
        en: 'Look at the oscilloscope: with the capacitor, current and voltage are **not in phase**. The current is largest when the voltage changes fastest, i.e. at the zero crossing of the voltage. When the voltage reaches its maximum, the capacitor is fully charged and the current is zero.\n\nSo the current reaches its maximum a quarter period **before** the voltage. One says: the [[phasenverschiebung]] is 90°, the current leads.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ac', comp: 'L', f: 50, hide: true, locked: ['comp', 'f'] },
      text: {
        de: 'Und bei der Spule? An einer idealen Spule ist die Spannung am größten, wenn sich der **Strom** am schnellsten ändert. Wann erreicht der Strom sein Maximum?',
        zh: '那么线圈呢？在理想线圈上，**电流**变化最快时电压最大。电流什么时候达到最大值？',
        en: 'And with the coil? Across an ideal coil the voltage is largest when the **current** changes fastest. When does the current reach its maximum?'
      },
      options: [
        { de: 'Eine Viertelperiode nach der Spannung', zh: '比电压晚四分之一周期', en: 'A quarter period after the voltage' },
        { de: 'Gleichzeitig mit der Spannung', zh: '与电压同时', en: 'At the same time as the voltage' },
        { de: 'Eine Viertelperiode vor der Spannung', zh: '比电压早四分之一周期', en: 'A quarter period before the voltage' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ac', comp: 'R', f: 50, reset: true, locked: ['f'] },
      text: {
        de: 'Vergleiche auf dem Oszilloskop Spule und Kondensator.',
        zh: '在示波器上比较线圈和电容器。',
        en: 'Compare the coil and the capacitor on the oscilloscope.'
      },
      goal: s => s.seen.includes('ac:L:50') && s.seen.includes('ac:C:50'),
      done: {
        de: 'Spule: Der Strom hinkt der Spannung um 90° hinterher. Kondensator: Der Strom eilt um 90° voraus. Merksatz: „Beim Kondensator eilt der Strom vor, bei Induktivitäten wird er sich verspäten.“ Weil Spulen hohe und Kondensatoren tiefe Frequenzen dämpfen, trennt man mit ihnen z. B. in Lautsprecherboxen Hoch- und Tieftöne (Frequenzweiche).',
        zh: '线圈：电流比电压滞后 90°。电容器：电流比电压超前 90°。由于线圈阻碍高频、电容器阻碍低频，人们用它们来分开高音和低音，例如音箱里的分频器。',
        en: 'Coil: the current lags the voltage by 90°. Capacitor: the current leads by 90°. English mnemonic: "ELI the ICE man" (in an inductor L, voltage E comes before current I; in a capacitor C, I comes before E). Because coils damp high and capacitors low frequencies, they are used e.g. in loudspeaker boxes to separate treble and bass (crossover).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie groß ist der Blindwiderstand der Spule (L = 0,318 H) bei 100 Hz?', zh: '线圈（L = 0.318 H）在 100 Hz 时的感抗是多少？', en: 'What is the reactance of the coil (L = 0.318 H) at 100 Hz?' },
          options: [{ de: '200 Ω', zh: '200 Ω', en: '200 Ω' }, { de: '50 Ω', zh: '50 Ω', en: '50 Ω' }, { de: '100 Ω', zh: '100 Ω', en: '100 Ω' }],
          answer: 0,
          explain: { de: 'X_L = 2π · 100 Hz · 0,318 H ≈ 200 Ω. Doppelte Frequenz, doppelter Blindwiderstand.', zh: 'X_L = 2π × 100 Hz × 0.318 H ≈ 200 Ω。频率加倍，感抗也加倍。', en: 'X_L = 2π × 100 Hz × 0.318 H ≈ 200 Ω. Double the frequency, double the reactance.' }
        },
        {
          q: { de: 'Wie groß ist der Strom durch den Kondensator (C = 31,8 μF) bei 100 Hz und U_eff = 10 V?', zh: '电容器（C = 31.8 μF）在 100 Hz、U_eff = 10 V 时的电流是多少？', en: 'What is the current through the capacitor (C = 31.8 μF) at 100 Hz and U_eff = 10 V?' },
          options: [{ de: '200 mA', zh: '200 mA', en: '200 mA' }, { de: '50 mA', zh: '50 mA', en: '50 mA' }, { de: '100 mA', zh: '100 mA', en: '100 mA' }],
          answer: 0,
          explain: { de: 'X_C = 1 / (2π · 100 Hz · 31,8 μF) ≈ 50 Ω, I = 10 V / 50 Ω = 200 mA.', zh: 'X_C = 1 / (2π × 100 Hz × 31.8 μF) ≈ 50 Ω，I = 10 V / 50 Ω = 200 mA。', en: 'X_C = 1 / (2π × 100 Hz × 31.8 μF) ≈ 50 Ω, I = 10 V / 50 Ω = 200 mA.' }
        },
        {
          q: { de: 'Ein Kondensator wird an eine Gleichspannung angeschlossen. Was gilt, nachdem er aufgeladen ist?', zh: '把电容器接到直流电压上。充满电以后会怎样？', en: 'A capacitor is connected to a DC voltage. What holds once it is charged?' },
          options: [{ de: 'Es fließt kein Strom mehr.', zh: '不再有电流。', en: 'No more current flows.' }, { de: 'Es fließt ein konstanter Strom.', zh: '有恒定的电流。', en: 'A constant current flows.' }, { de: 'Der Strom wird immer größer.', zh: '电流越来越大。', en: 'The current keeps increasing.' }],
          answer: 0,
          explain: { de: 'f = 0 bedeutet X_C → ∞. Der Kondensator sperrt Gleichstrom.', zh: 'f = 0 意味着 X_C → ∞。电容器隔断直流。', en: 'f = 0 means X_C → ∞. The capacitor blocks direct current.' }
        },
        {
          q: { de: 'Ein Hochtonlautsprecher soll nur hohe Frequenzen bekommen. Welches Bauteil schaltet man in Reihe davor?', zh: '高音扬声器只应接收高频信号。应在它前面串联哪个元件？', en: 'A tweeter should receive only high frequencies. Which component is connected in series in front of it?' },
          options: [{ de: 'Einen Kondensator', zh: '电容器', en: 'A capacitor' }, { de: 'Eine Spule', zh: '线圈', en: 'A coil' }, { de: 'Einen ohmschen Widerstand', zh: '电阻', en: 'A resistor' }],
          answer: 0,
          explain: { de: 'Der Kondensator hat bei hohen Frequenzen einen kleinen, bei tiefen einen großen Blindwiderstand. Er lässt also nur die hohen Töne gut durch.', zh: '电容器对高频的容抗小，对低频的容抗大。所以它只让高音顺利通过。', en: 'The capacitor has a small reactance at high and a large one at low frequencies. So it lets only the high notes through well.' }
        }
      ]
    }
  ]
});
