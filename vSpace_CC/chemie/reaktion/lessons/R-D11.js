/* R-D11 · Temperatur und Geschwindigkeit: die Arrhenius-Gleichung / 温度与速率：阿伦尼乌斯方程 / Temperature and rate: the Arrhenius equation */
Lab.lesson({
  id: 'R-D11',
  requires: [{ src: 'sims/kin3d.js', module: true }],
  sim: () => Sims.kin3d({ mode: 'arr', T: 300, Ea: 50 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'arr', T: 300, Ea: 20, cat: false, reset: true, locked: ['T', 'Ea', 'cat'] },
      text: {
        de: 'Nicht jeder Zusammenstoß führt zur Reaktion. Die Teilchen müssen zusammen mindestens die **[[aktivierungsenergie]] Ea** mitbringen.\n\nIn einem Gas haben die Teilchen sehr unterschiedliche Energien. Die Kurve zeigt ihre Verteilung (Maxwell-Boltzmann-Verteilung): Die meisten Teilchen haben wenig Energie, nur wenige sehr viel. Die orange Fläche rechts von Ea ist der Anteil der Teilchen, die genug Energie haben. Hier ist zur Veranschaulichung Ea = 20 kJ/mol gewählt.',
        zh: '并不是每次碰撞都能导致反应。粒子必须至少带有**[[aktivierungsenergie]] Ea**。\n\n气体中粒子的能量差别很大。曲线显示了它们的分布（麦克斯韦-玻尔兹曼分布）：大多数粒子能量较低，只有少数粒子能量很高。Ea 右边的橙色面积就是能量足够的粒子所占的比例。这里为了直观，取 Ea = 20 kJ/mol。',
        en: 'Not every collision leads to reaction. The particles must bring at least the **[[aktivierungsenergie]] Ea** with them.\n\nIn a gas the particles have very different energies. The curve shows their distribution (Maxwell–Boltzmann distribution): most particles have little energy, only a few have a lot. The orange area to the right of Ea is the share of particles that have enough energy. To make it visible, Ea = 20 kJ/mol is chosen here.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'arr', T: 300, Ea: 50, cat: false, locked: ['Ea', 'cat'] },
      text: {
        de: 'Typisch sind eher 50 kJ/mol – dann ist der Anteil winzig, und man liest ihn rechts auf der logarithmischen Skala ab. Erhöhe die Temperatur von 300 K auf 310 K.',
        zh: '更典型的值大约是 50 kJ/mol——这时比例极小，要在右边的对数刻度上读取。把温度从 300 K 升高到 310 K。',
        en: 'More typical is about 50 kJ/mol – then the share is tiny and is read on the logarithmic scale on the right. Raise the temperature from 300 K to 310 K.'
      },
      goal: s => s.seen.includes('T:310'),
      done: {
        de: 'Bei 300 K haben etwa 1,0 · 10⁻⁸ der Teilchen genug Energie, bei 310 K etwa 1,9 · 10⁻⁸ – fast doppelt so viele. Die Zahl der Stöße steigt dabei nur um knapp 2 %. Darum gilt als Faustregel die **RGT-Regel** (Reaktionsgeschwindigkeit-Temperatur-Regel): 10 K mehr verdoppeln bis vervierfachen etwa die Reaktionsgeschwindigkeit.',
        zh: '300 K 时大约有 1.0 · 10⁻⁸ 的粒子能量足够，310 K 时大约 1.9 · 10⁻⁸——几乎多了一倍。而碰撞次数只增加不到 2%。所以有一条经验规则**范特霍夫规则**（RGT 规则）：温度升高 10 K，反应速率大约增加到 2 至 4 倍。',
        en: 'At 300 K about 1.0 · 10⁻⁸ of the particles have enough energy, at 310 K about 1.9 · 10⁻⁸ – almost twice as many. The number of collisions rises by less than 2 %. That is why the rule of thumb (**van ’t Hoff rule**) says: 10 K more roughly doubles to quadruples the rate of reaction.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'arr', T: 300, Ea: 50, cat: false, locked: ['T', 'Ea', 'cat'] },
      text: {
        de: 'Ein Katalysator senkt die Aktivierungsenergie bei 300 K von 50 auf 35 kJ/mol. Wie ändert sich der Anteil der Teilchen mit genug Energie?',
        zh: '在 300 K 下，催化剂把活化能从 50 kJ/mol 降到 35 kJ/mol。能量足够的粒子比例如何变化？',
        en: 'A catalyst lowers the activation energy at 300 K from 50 to 35 kJ/mol. How does the share of particles with enough energy change?'
      },
      options: [
        { de: 'Er wird mehr als hundertmal so groß.', zh: '变为原来的一百多倍。', en: 'It becomes more than a hundred times as large.' },
        { de: 'Er wird etwa 1,4-mal so groß (50 ÷ 35).', zh: '大约变为 1.4 倍（50 ÷ 35）。', en: 'It becomes about 1.4 times as large (50 ÷ 35).' },
        { de: 'Er ändert sich nicht, die Temperatur bleibt ja gleich.', zh: '不变，因为温度没变。', en: 'It does not change, the temperature stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'arr', T: 300, Ea: 50, cat: false, locked: ['T', 'Ea'] },
      text: {
        de: 'Schalte den Katalysator ein.',
        zh: '加入催化剂。',
        en: 'Switch the catalyst on.'
      },
      goal: s => s.seen.includes('cat'),
      done: {
        de: 'Mit Ea = 35 kJ/mol haben etwa 3,5 · 10⁻⁶ der Teilchen genug Energie – rund 350-mal so viele wie vorher. Der Anteil hängt **exponentiell** von Ea ab. Darum wirken Katalysatoren so stark.',
        zh: 'Ea = 35 kJ/mol 时大约有 3.5 · 10⁻⁶ 的粒子能量足够——约为原来的 350 倍。这个比例与 Ea 呈**指数**关系。所以催化剂的作用如此显著。',
        en: 'With Ea = 35 kJ/mol about 3.5 · 10⁻⁶ of the particles have enough energy – around 350 times as many as before. The share depends **exponentially** on Ea. That is why catalysts are so effective.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'arr', T: 300, Ea: 50, cat: false, locked: [] },
      text: {
        de: 'Den Zusammenhang beschreibt die **Arrhenius-Gleichung**:\n\n<span class="formula">k = A · e^(−Ea / (R·T))</span>\n\nk ist die Geschwindigkeitskonstante, A ein Faktor für Stoßzahl und Ausrichtung der Teilchen, R = 8,314 J/(mol·K). Misst man k bei zwei Temperaturen, kann man daraus Ea berechnen.\n\nDie RGT-Regel gilt nur ungefähr: Bei kleiner Aktivierungsenergie ist die Temperatur weniger wichtig, bei großer wichtiger. Probiere es mit den Reglern aus.',
        zh: '这个关系由**阿伦尼乌斯方程**描述：\n\n<span class="formula">k = A · e^(−Ea / (R·T))</span>\n\nk 是速率常数，A 是与碰撞次数和粒子取向有关的因子，R = 8.314 J/(mol·K)。在两个温度下测出 k，就能算出 Ea。\n\n范特霍夫规则只是近似：活化能小时温度的影响较小，活化能大时影响较大。用滑块试一试。',
        en: 'The relation is described by the **Arrhenius equation**:\n\n<span class="formula">k = A · e^(−Ea / (R·T))</span>\n\nk is the rate constant, A a factor for the number of collisions and the orientation of the particles, R = 8.314 J/(mol·K). If k is measured at two temperatures, Ea can be calculated from it.\n\nThe van ’t Hoff rule only holds roughly: with a small activation energy temperature matters less, with a large one more. Try it with the sliders.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum laufen Reaktionen bei höherer Temperatur schneller ab?', zh: '为什么温度升高时反应变快？', en: 'Why do reactions run faster at a higher temperature?' },
          options: [{ de: 'Vor allem, weil viel mehr Teilchen die Aktivierungsenergie erreichen.', zh: '主要是因为有多得多的粒子达到了活化能。', en: 'Mainly because many more particles reach the activation energy.' }, { de: 'Vor allem, weil die Teilchen viel häufiger zusammenstoßen.', zh: '主要是因为粒子碰撞频繁得多。', en: 'Mainly because the particles collide much more often.' }, { de: 'Weil die Aktivierungsenergie sinkt.', zh: '因为活化能降低了。', en: 'Because the activation energy falls.' }],
          answer: 0,
          explain: { de: 'Von 300 auf 310 K steigt die Stoßzahl nur um knapp 2 %, der Anteil energiereicher Teilchen aber fast auf das Doppelte. Ea selbst bleibt gleich.', zh: '从 300 K 到 310 K，碰撞次数只增加不到 2%，而高能粒子的比例几乎翻倍。Ea 本身不变。', en: 'From 300 to 310 K the number of collisions rises by less than 2 %, but the share of energetic particles almost doubles. Ea itself stays the same.' }
        },
        {
          q: { de: 'Eine Reaktion folgt der RGT-Regel mit Faktor 2 pro 10 K. Um wie viel schneller läuft sie bei 20 K mehr?', zh: '某反应遵循范特霍夫规则，每升高 10 K 速率加倍。温度升高 20 K 时快多少？', en: 'A reaction follows the van ’t Hoff rule with a factor of 2 per 10 K. How much faster does it run at 20 K more?' },
          options: [{ de: 'etwa 4-mal so schnell', zh: '大约快 4 倍', en: 'about 4 times as fast' }, { de: 'etwa 2-mal so schnell', zh: '大约快 2 倍', en: 'about twice as fast' }, { de: 'etwa 20-mal so schnell', zh: '大约快 20 倍', en: 'about 20 times as fast' }],
          answer: 0,
          explain: { de: 'Zweimal 10 K: 2 · 2 = 4.', zh: '两个 10 K：2 · 2 = 4。', en: 'Twice 10 K: 2 · 2 = 4.' }
        },
        {
          q: { de: 'Was ändert ein Katalysator nicht?', zh: '催化剂不会改变什么？', en: 'What does a catalyst not change?' },
          options: [{ de: 'die Reaktionsenthalpie ΔH', zh: '反应焓 ΔH', en: 'the enthalpy of reaction ΔH' }, { de: 'die Aktivierungsenergie', zh: '活化能', en: 'the activation energy' }, { de: 'die Geschwindigkeitskonstante', zh: '速率常数', en: 'the rate constant' }],
          answer: 0,
          explain: { de: 'Anfangs- und Endzustand bleiben gleich, also auch ΔH. Der Katalysator öffnet nur einen Weg mit niedrigerer Aktivierungsenergie und erhöht so k.', zh: '始态和终态不变，所以 ΔH 也不变。催化剂只是开辟了一条活化能更低的途径，从而增大 k。', en: 'The initial and final states stay the same, so ΔH does too. The catalyst only opens a route with a lower activation energy and so increases k.' }
        }
      ]
    }
  ]
});
