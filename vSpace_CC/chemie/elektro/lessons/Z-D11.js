/* Z-D11 · Redoxtitration mit Permanganat / 高锰酸钾氧化还原滴定 / Redox titration with permanganate */
Lab.lesson({
  id: 'Z-D11',
  requires: [{ src: 'sims/oxzahl3d.js', module: true }],
  sim: () => Sims.oxzahl3d({ mode: 'perm' }),
  steps: [
    {
      type: 'explain',
      sim: { probe: 'A', V: 0, reset: true, locked: ['probe', 'strahl', 'tropf', 'neu'] },
      text: {
        de: 'Im Kolben sind 20,0 mL einer angesäuerten Lösung mit Eisen(II)-Ionen. Ihre Konzentration ist unbekannt.\n\nIn der Bürette steht tiefviolette Kaliumpermanganat-Lösung, 0,020 mol/L. Das [[permanganat]]-Ion entreißt dem Fe²⁺ Elektronen und wird dabei zum fast farblosen Mn²⁺:\n\n<span class="formula">MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O</span>',
        zh: '锥形瓶里有 20.0 mL 酸化的亚铁离子溶液，浓度未知。\n\n滴定管里是深紫色的高锰酸钾溶液，0.020 mol/L。[[permanganat]]离子夺走 Fe²⁺ 的电子，自己变成几乎无色的 Mn²⁺：\n\n<span class="formula">MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O</span>',
        en: 'The flask holds 20.0 mL of an acidified solution with iron(II) ions. Its concentration is unknown.\n\nThe burette contains deep violet potassium permanganate solution, 0.020 mol/L. The [[permanganat]] ion takes electrons from Fe²⁺ and turns into Mn²⁺, which is almost colourless:\n\n<span class="formula">MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O</span>'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'A', V: 0, hide: true, locked: ['probe', 'strahl', 'tropf', 'neu'] },
      text: {
        de: 'Man gibt nach und nach violette Lösung zu, ohne einen weiteren Indikator. Woran erkennt man, dass alles Fe²⁺ verbraucht ist?',
        zh: '逐渐加入紫色溶液，不另加指示剂。怎样知道 Fe²⁺ 已经全部用完？',
        en: 'You gradually add violet solution without any other indicator. How can you tell that all the Fe²⁺ is used up?'
      },
      options: [
        { de: 'Die Lösung wird schlagartig farblos.', zh: '溶液突然变成无色。', en: 'The solution suddenly becomes colourless.' },
        {
          de: 'Ein Tropfen bleibt zum ersten Mal rosa, statt zu verschwinden.',
          zh: '第一次有一滴保持粉红色，不再褪去。',
          en: 'For the first time a drop stays pink instead of vanishing.'
        },
        { de: 'Das ist ohne Indikator unmöglich.', zh: '没有指示剂就不可能知道。', en: 'That is impossible without an indicator.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { probe: 'A', V: 0, reset: true, locked: ['probe'] },
      text: {
        de: 'Titriere Probe A. Gib anfangs jeweils 1 mL zu und gegen Ende nur noch Tropfen, bis die Farbe **gerade eben** bleibt. Der Endpunkt liegt nahe bei 20 mL.',
        zh: '滴定样品 A。开始时每次加 1 mL，接近终点时只加一滴一滴，直到颜色**刚刚好**不褪。终点在 20 mL 附近。',
        en: 'Titrate sample A. Add 1 mL at a time at first and only drops towards the end, until the colour **just** stays. The end point is close to 20 mL.'
      },
      goal: s => s.seen.includes('e:A'),
      done: {
        de: 'Bis 20,0 mL verschwindet die Farbe, bei 20,1 mL bleibt sie. Verbrauch: 20,0 mL.',
        zh: '到 20.0 mL 为止颜色都会褪去，20.1 mL 时保持不褪。用量：20.0 mL。',
        en: 'Up to 20.0 mL the colour vanishes, at 20.1 mL it stays. Volume used: 20.0 mL.'
      }
    },
    {
      type: 'explain',
      sim: { probe: 'A', V: 201, locked: ['probe', 'strahl', 'tropf', 'neu'] },
      text: {
        de: 'Nun lässt sich rechnen:\n\n1. n(MnO₄⁻) = 0,020 mol/L · 20,0 mL = 0,40 mmol\n2. Jedes MnO₄⁻ braucht 5 Fe²⁺: n(Fe²⁺) = 5 · 0,40 mmol = 2,0 mmol\n3. c(Fe²⁺) = 2,0 mmol : 20,0 mL = 0,10 mol/L',
        zh: '现在可以计算：\n\n1. n(MnO₄⁻) = 0.020 mol/L · 20.0 mL = 0.40 mmol\n2. 每个 MnO₄⁻ 需要 5 个 Fe²⁺：n(Fe²⁺) = 5 · 0.40 mmol = 2.0 mmol\n3. c(Fe²⁺) = 2.0 mmol ÷ 20.0 mL = 0.10 mol/L',
        en: 'Now you can calculate:\n\n1. n(MnO₄⁻) = 0.020 mol/L · 20.0 mL = 0.40 mmol\n2. Each MnO₄⁻ needs 5 Fe²⁺: n(Fe²⁺) = 5 · 0.40 mmol = 2.0 mmol\n3. c(Fe²⁺) = 2.0 mmol ÷ 20.0 mL = 0.10 mol/L'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'A', V: 0, hide: true, locked: ['probe', 'strahl', 'tropf', 'neu'] },
      text: { de: 'Woher kommt der Faktor 5?', zh: '系数 5 从哪里来？', en: 'Where does the factor 5 come from?' },
      options: [
        {
          de: 'Mn sinkt von +7 auf +2 und nimmt 5 Elektronen auf, jedes Fe²⁺ gibt nur 1 ab.',
          zh: 'Mn 从 +7 降到 +2，得到 5 个电子，而每个 Fe²⁺ 只给出 1 个。',
          en: 'Mn falls from +7 to +2 and takes up 5 electrons, each Fe²⁺ gives only 1.'
        },
        { de: 'MnO₄⁻ besteht aus 5 Atomen.', zh: 'MnO₄⁻ 由 5 个原子组成。', en: 'MnO₄⁻ consists of 5 atoms.' },
        { de: 'Eisen ist fünfmal so schwer wie Mangan.', zh: '铁的质量是锰的五倍。', en: 'Iron is five times as heavy as manganese.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { probe: 'B', V: 0, reset: true, locked: ['probe'] },
      text: {
        de: 'Bestimme den Endpunkt von Probe B. Hast du zu viel zugegeben, beginne neu.',
        zh: '确定样品 B 的终点。如果加多了，就重新开始。',
        en: 'Find the end point of sample B. If you have added too much, start again.'
      },
      goal: s => s.seen.includes('e:B'),
      done: {
        de: 'Verbrauch 12,0 mL: 0,24 mmol MnO₄⁻, also 1,2 mmol Fe²⁺ in 20,0 mL. Das sind 0,060 mol/L.',
        zh: '用量 12.0 mL：0.24 mmol MnO₄⁻，即 20.0 mL 中有 1.2 mmol Fe²⁺，浓度 0.060 mol/L。',
        en: 'Volume used 12.0 mL: 0.24 mmol of MnO₄⁻, so 1.2 mmol of Fe²⁺ in 20.0 mL. That is 0.060 mol/L.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Für eine Fe²⁺-Probe braucht man 0,10 mmol MnO₄⁻ (saure Lösung). Wie viel Fe²⁺ war darin?',
            zh: '滴定一份 Fe²⁺ 样品（酸性）用去 0.10 mmol MnO₄⁻。其中有多少 Fe²⁺？',
            en: 'An Fe²⁺ sample needs 0.10 mmol of MnO₄⁻ (acidic solution). How much Fe²⁺ was in it?'
          },
          options: [
            { de: '0,020 mmol', zh: '0.020 mmol', en: '0.020 mmol' },
            { de: '0,10 mmol', zh: '0.10 mmol', en: '0.10 mmol' },
            { de: '0,50 mmol', zh: '0.50 mmol', en: '0.50 mmol' }
          ],
          answer: 2,
          explain: { de: '5 · 0,10 mmol = 0,50 mmol.', zh: '5 · 0.10 mmol = 0.50 mmol。', en: '5 · 0.10 mmol = 0.50 mmol.' }
        },
        {
          q: { de: 'Warum muss die Lösung sauer sein?', zh: '为什么溶液必须是酸性的？', en: 'Why must the solution be acidic?' },
          options: [
            { de: 'damit die Farbe schöner wird', zh: '使颜色更好看', en: 'so that the colour is nicer' },
            {
              de: 'H⁺-Ionen werden verbraucht, um aus dem Sauerstoff des MnO₄⁻ Wasser zu bilden',
              zh: '要消耗 H⁺ 离子，把 MnO₄⁻ 中的氧变成水',
              en: 'H⁺ ions are used up to form water from the oxygen of the MnO₄⁻'
            },
            { de: 'damit sich Eisen löst, das als Metall vorliegt', zh: '使金属铁溶解', en: 'so that metallic iron dissolves' }
          ],
          answer: 1,
          explain: {
            de: '8 H⁺ pro MnO₄⁻. Ohne genug Säure entsteht stattdessen brauner Braunstein MnO₂.',
            zh: '每个 MnO₄⁻ 需要 8 个 H⁺。酸不够时，会生成棕色的二氧化锰 MnO₂。',
            en: '8 H⁺ per MnO₄⁻. Without enough acid, brown manganese dioxide MnO₂ forms instead.'
          }
        },
        {
          q: {
            de: 'Du titrierst zu weit, die Lösung ist kräftig violett. Du rechnest mit dem abgelesenen Volumen. Der berechnete Eisengehalt ist dann …',
            zh: '你滴过了头，溶液呈深紫色，却仍用读出的体积计算。算出的铁含量会……',
            en: 'You titrate too far and the solution is strongly violet. You calculate with the volume you read. The iron content you calculate is then …'
          },
          options: [{ de: 'zu hoch', zh: '偏高', en: 'too high' }, { de: 'zu niedrig', zh: '偏低', en: 'too low' }, { de: 'trotzdem richtig', zh: '仍然正确', en: 'still correct' }],
          answer: 0,
          explain: {
            de: 'Der Überschuss hat kein Fe²⁺ oxidiert, wird aber mitgezählt.',
            zh: '多余的部分并没有氧化 Fe²⁺，却被算了进去。',
            en: 'The surplus has not oxidised any Fe²⁺ but is counted all the same.'
          }
        }
      ]
    }
  ]
});
