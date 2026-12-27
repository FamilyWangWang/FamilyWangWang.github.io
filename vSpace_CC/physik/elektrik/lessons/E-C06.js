/* E-C06 · Generator und Wechselstrom / 发电机与交流电 / Generator and alternating current */
Lab.lesson({
  id: 'E-C06',
  requires: ['sims/induction.js', { src: 'sims/induction3d.js', module: true }],
  sim: () => Sims.induction3d({ mode: 'gen', modes: ['gen'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gen', modes: ['gen'], Ng: 200, f: 1, comm: false, run: false, reset: true, records: [], locked: ['mode', 'Ng', 'f', 'comm', 'run', 'record'] },
      text: {
        de: 'Bei der [[induktion|elektromagnetischen Induktion]] muss sich das Magnetfeld in der Spule ändern. Statt den Magneten hin und her zu schieben, kann man auch die **Spule im Magnetfeld drehen**: Mal steht ihre Fläche quer zum Feld (viele Feldlinien gehen hindurch), mal parallel dazu (keine).\n\nZwischen einem Nord- und einem Südpol (B = 0,1 T) dreht sich eine rechteckige Spule mit 200 Windungen und 16 cm² Fläche. Über zwei **[[schleifring]]e** und Kohlebürsten ist sie mit einem Oszilloskop verbunden. Das ist ein [[generator]].',
        zh: '[[induktion]]要求线圈中的磁场发生变化。除了把磁铁来回推拉，还可以**让线圈在磁场中转动**：有时线圈平面与磁场垂直（穿过的磁感线很多），有时与磁场平行（没有磁感线穿过）。\n\n在 N 极和 S 极之间（B = 0.1 T），一个 200 匝、面积 16 cm² 的矩形线圈可以转动。线圈通过两个[[schleifring]]和碳刷接到示波器上。这就是[[generator]]。',
        en: 'For [[induktion]] the magnetic field in the coil must change. Instead of pushing a magnet to and fro, you can also **turn the coil in the magnetic field**: sometimes its face is across the field (many field lines pass through), sometimes parallel to it (none).\n\nBetween a north and a south pole (B = 0.1 T) turns a rectangular coil with 200 turns and an area of 16 cm². Two **[[schleifring]]** contacts and carbon brushes connect it to an oscilloscope. This is a [[generator]].'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'Ng', 'f', 'comm', 'record'] },
      text: {
        de: 'Drehe die Kurbel (Knopf oder Klick auf die Kurbel) und beobachte das Oszilloskop mindestens eine Umdrehung lang.',
        zh: '转动手柄（按按钮或点击手柄），观察示波器至少一整圈。',
        en: 'Turn the crank (button or click the crank) and watch the oscilloscope for at least one turn.'
      },
      goal: s => s.seen.includes('gen|200|1|rings'),
      done: {
        de: 'Die Spannung ändert ständig Größe und Richtung: Sie folgt einer **Sinuskurve**. Bei einer Umdrehung pro Sekunde (1 Hz) dauert eine volle Schwingung T = 1 s, der Höchstwert ist Û = 0,20 V. Eine solche Spannung heißt [[wechselspannung]]. Am größten ist sie, wenn die Spulenfläche gerade parallel zum Feld steht – dann ändert sich der Fluss am schnellsten.',
        zh: '电压的大小和方向在不断变化：它按**正弦曲线**变化。每秒转一圈（1 Hz）时，一次完整的振动需要 T = 1 s，最大值是 Û = 0.20 V。这样的电压叫做[[wechselspannung]]。当线圈平面正好与磁场平行时电压最大——这时磁通量变化得最快。',
        en: 'The voltage keeps changing size and direction: it follows a **sine curve**. At one turn per second (1 Hz) a full oscillation takes T = 1 s, and the highest value is Û = 0.20 V. Such a voltage is called an [[wechselspannung]]. It is largest when the coil face is parallel to the field – that is when the flux changes fastest.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['Ng', 'f', 'Uhat', 'UhatF'], locked: ['mode', 'Ng', 'comm'] },
      text: {
        de: 'Drehe die Spule mit **1 Hz, 2 Hz und 4 Hz** und trage jedes Mal den Scheitelwert Û ein.',
        zh: '分别以 **1 Hz、2 Hz 和 4 Hz** 转动线圈，每次记录峰值 Û。',
        en: 'Turn the coil at **1 Hz, 2 Hz and 4 Hz** and record the peak value Û each time.'
      },
      goal: s => [1, 2, 4].every(f => s.records.some(r => r.f === f && r.Ng === 200 && !r.comm)),
      done: {
        de: '1 Hz: 0,20 V · 2 Hz: 0,40 V · 4 Hz: 0,80 V. Der [[scheitelwert]] ist proportional zur Drehfrequenz (Û/f = 0,201 V/Hz), und die Periodendauer T = 1/f wird kürzer.',
        zh: '1 Hz：0.20 V · 2 Hz：0.40 V · 4 Hz：0.80 V。[[scheitelwert]]与转动频率成正比（Û/f = 0.201 V/Hz），周期 T = 1/f 变短。',
        en: '1 Hz: 0.20 V · 2 Hz: 0.40 V · 4 Hz: 0.80 V. The [[scheitelwert]] is proportional to the rotation frequency (Û/f = 0.201 V/Hz), and the period T = 1/f gets shorter.'
      }
    },
    {
      type: 'task',
      sim: { f: 2, records: [], cols: ['Ng', 'f', 'Uhat'], locked: ['mode', 'f', 'comm'] },
      text: {
        de: 'Jetzt bei 2 Hz: Vergleiche Spulen mit **200 und 400 Windungen** und trage beide Scheitelwerte ein.',
        zh: '现在保持 2 Hz：比较 **200 匝和 400 匝**的线圈，记录两个峰值。',
        en: 'Now at 2 Hz: compare coils with **200 and 400 turns** and record both peak values.'
      },
      goal: s => [200, 400].every(n => s.records.some(r => r.Ng === n && r.f === 2)),
      done: {
        de: '200 Windungen: 0,40 V, 400 Windungen: 0,80 V. Zusammen gilt:\n\n<span class="formula">Û = N · B · A · ω   mit ω = 2π · f</span>\n\nProbe: 200 · 0,1 T · 0,0016 m² · 2π · 2 Hz = 0,40 V. ✓',
        zh: '200 匝：0.40 V，400 匝：0.80 V。综合起来：\n\n<span class="formula">Û = N · B · A · ω，其中 ω = 2π · f</span>\n\n验算：200 × 0.1 T × 0.0016 m² × 2π × 2 Hz = 0.40 V。✓',
        en: '200 turns: 0.40 V, 400 turns: 0.80 V. Altogether:\n\n<span class="formula">Û = N · B · A · ω   with ω = 2π · f</span>\n\nCheck: 200 × 0.1 T × 0.0016 m² × 2π × 2 Hz = 0.40 V. ✓'
      }
    },
    {
      type: 'task',
      sim: { Ng: 200, f: 1, records: [], locked: ['mode', 'Ng', 'f', 'record'] },
      text: {
        de: 'Fahrraddynamos und Kraftwerke liefern Wechselspannung. Für manche Geräte braucht man aber eine Spannung, die immer in dieselbe Richtung zeigt. Schalte auf einen **[[kommutator]]** um (zwei Halbringe, die die Anschlüsse jede halbe Umdrehung vertauschen) und drehe die Kurbel eine Umdrehung lang.',
        zh: '自行车发电机和发电厂提供的都是交流电压。但有些用电器需要方向始终不变的电压。换成**[[kommutator]]**（两个半环，每转半圈把接线对调一次），转动手柄至少一圈。',
        en: 'Bicycle dynamos and power stations deliver alternating voltage. But some devices need a voltage that always points the same way. Switch to a **[[kommutator]]** (two half-rings that swap the connections every half turn) and turn the crank for one turn.'
      },
      goal: s => s.seen.includes('gen|200|1|comm'),
      done: {
        de: 'Jetzt sind alle Bögen nach oben geklappt: eine **pulsierende Gleichspannung**. Genau so ist ein Gleichstromgenerator gebaut – und umgekehrt ein Gleichstrommotor.',
        zh: '现在所有的弧线都翻到了上方：这是**脉动的直流电压**。直流发电机就是这样构造的——反过来，直流电动机也是这样。',
        en: 'Now all the arches are flipped upwards: a **pulsating direct voltage**. That is exactly how a DC generator is built – and, the other way round, a DC motor.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Eine Lampe an Wechselspannung leuchtet so hell wie an einer Gleichspannung, die man [[effektivwert]] nennt:\n\n<span class="formula">U<sub>eff</sub> = Û / √2</span>\n\nUnsere Steckdose liefert U<sub>eff</sub> = 230 V mit f = 50 Hz. Der Scheitelwert ist also Û = 230 V · √2 ≈ 325 V, und 100-mal pro Sekunde ist die Spannung kurz null.\n\nIn Kraftwerken drehen Dampf-, Wasser- oder Windturbinen riesige Generatoren – dort dreht sich meist der Elektromagnet, und die Spulen stehen fest.',
        zh: '灯泡接在交流电压上，和接在某一直流电压上一样亮，这个直流电压叫做[[effektivwert]]：\n\n<span class="formula">U<sub>eff</sub> = Û / √2</span>\n\n我们的插座提供 U<sub>eff</sub> = 230 V、f = 50 Hz 的电压。所以峰值是 Û = 230 V × √2 ≈ 325 V，每秒有 100 次电压短暂为零。\n\n在发电厂里，蒸汽轮机、水轮机或风力涡轮机带动巨大的发电机——那里通常是电磁铁在转动，线圈固定不动。',
        en: 'A lamp on an alternating voltage glows as brightly as on a direct voltage called the [[effektivwert]]:\n\n<span class="formula">U<sub>eff</sub> = Û / √2</span>\n\nOur mains socket gives U<sub>eff</sub> = 230 V at f = 50 Hz. So the peak value is Û = 230 V × √2 ≈ 325 V, and 100 times a second the voltage is briefly zero.\n\nIn power stations, steam, water or wind turbines drive huge generators – there it is usually the electromagnet that turns while the coils stay fixed.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine Spule, die sich im Magnetfeld dreht, liefert eine sinusförmige [[wechselspannung]] – das ist ein [[generator]].</li><li>[[scheitelwert]] Û = N · B · A · 2πf: proportional zu Windungszahl, Feldstärke, Fläche und Drehfrequenz.</li><li>Periodendauer T = 1/f.</li><li>[[schleifring]]e → Wechselspannung; [[kommutator]] → pulsierende Gleichspannung.</li><li>[[effektivwert]] U<sub>eff</sub> = Û/√2; Netz: 230 V, 50 Hz.</li></ul>',
        zh: '**小结**\n\n<ul><li>在磁场中转动的线圈产生正弦式的[[wechselspannung]]——这就是[[generator]]。</li><li>[[scheitelwert]] Û = N · B · A · 2πf：与匝数、磁感应强度、面积和转动频率成正比。</li><li>周期 T = 1/f。</li><li>[[schleifring]] → 交流电压；[[kommutator]] → 脉动直流电压。</li><li>[[effektivwert]] U<sub>eff</sub> = Û/√2；家庭电路：230 V，50 Hz。</li></ul>',
        en: '**Summary**\n\n<ul><li>A coil turning in a magnetic field gives a sinusoidal [[wechselspannung]] – that is a [[generator]].</li><li>[[scheitelwert]] Û = N · B · A · 2πf: proportional to number of turns, field strength, area and rotation frequency.</li><li>Period T = 1/f.</li><li>[[schleifring]] contacts → alternating voltage; [[kommutator]] → pulsating direct voltage.</li><li>[[effektivwert]] U<sub>eff</sub> = Û/√2; mains: 230 V, 50 Hz.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Generator wird doppelt so schnell gedreht. Was ändert sich?', zh: '发电机转速加倍。什么会改变？', en: 'A generator is turned twice as fast. What changes?' },
          options: [{ de: 'Scheitelwert doppelt so groß, Periodendauer halb so lang', zh: '峰值变为两倍，周期减半', en: 'Peak value twice as large, period half as long' }, { de: 'Nur die Periodendauer', zh: '只有周期', en: 'Only the period' }, { de: 'Nichts', zh: '什么都不变', en: 'Nothing' }],
          answer: 0,
          explain: { de: 'Doppelte Drehzahl: Das Magnetfeld in der Spule ändert sich doppelt so schnell, also doppelter Scheitelwert. Und eine Umdrehung dauert nur halb so lang, also halbe Periodendauer (doppelte Frequenz).', zh: '转速加倍：线圈中磁场变化快一倍，所以峰值加倍。转一圈只需一半时间，所以周期减半（频率加倍）。', en: 'Double the speed: the magnetic field in the coil changes twice as fast, so the peak value doubles. And one turn takes only half as long, so the period halves (double the frequency).' }
        },
        {
          q: { de: 'Wie groß ist der Scheitelwert einer Wechselspannung mit U_eff = 12 V?', zh: '有效值 U_eff = 12 V 的交流电压，峰值是多少？', en: 'What is the peak value of an alternating voltage with U_eff = 12 V?' },
          options: [{ de: 'etwa 17 V', zh: '大约 17 V', en: 'about 17 V' }, { de: '12 V', zh: '12 V', en: '12 V' }, { de: 'etwa 8,5 V', zh: '大约 8.5 V', en: 'about 8.5 V' }],
          answer: 0,
          explain: { de: 'Û = 12 V · √2 ≈ 17 V.', zh: 'Û = 12 V × √2 ≈ 17 V。', en: 'Û = 12 V × √2 ≈ 17 V.' }
        },
        {
          q: { de: 'Wozu dient der Kommutator?', zh: '换向器有什么作用？', en: 'What is the commutator for?' },
          options: [{ de: 'Er vertauscht die Anschlüsse jede halbe Umdrehung, sodass die Spannung ihre Richtung behält.', zh: '每转半圈把接线对调一次，使电压方向保持不变。', en: 'It swaps the connections every half turn so the voltage keeps its direction.' }, { de: 'Er verstärkt das Magnetfeld.', zh: '它增强磁场。', en: 'It strengthens the magnetic field.' }, { de: 'Er bremst die Spule.', zh: '它使线圈减速。', en: 'It slows the coil down.' }],
          answer: 0,
          explain: { de: 'Im Generator kehrt die induzierte Spannung in der Spule jede halbe Umdrehung ihre Richtung um. Der Kommutator vertauscht genau dann die Anschlüsse – außen kommt eine pulsierende Spannung mit gleichbleibender Richtung an.', zh: '发电机中，线圈里的感应电压每转半圈改变一次方向。换向器恰好在这时交换接线——外电路得到的是方向不变的脉动电压。', en: 'In the generator the induced voltage in the coil reverses its direction every half turn. The commutator swaps the connections at exactly that moment – outside you get a pulsating voltage that keeps its direction.' }
        }
      ]
    }
  ]
});
