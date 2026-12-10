/* E-D09 · Der Transistor als Schalter / 晶体管作开关 / The transistor as a switch */
Lab.lesson({
  id: 'E-D09',
  requires: [{ src: 'sims/semi3d.js', module: true }],
  sim: () => Sims.semi3d({ mode: 'trans', base: 'pot', UB: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'trans', base: 'pot', UB: 0, locked: ['base', 'UB', 'light'] },
      text: {
        de: 'Ein npn-[[transistor]] besteht aus drei Halbleiterschichten: n – p – n. Seine Anschlüsse heißen **Emitter** (E), **Basis** (B) und **Kollektor** (C). Die mittlere p-Schicht, die Basis, ist sehr dünn.\n\nZwei Stromkreise:\n<ul><li>**Basisstromkreis:** Basisspannung U_B → Widerstand R_B = 4,7 kΩ → Basis → Emitter. Hier fließt der Basisstrom I_B.</li><li>**Kollektorstromkreis:** Batterie 6 V → Lampe (6 V / 60 Ω) → Kollektor → Emitter. Hier fließt der Kollektorstrom I_C.</li></ul>\n\nOhne Basisstrom sperrt der Transistor: Die Lampe bleibt dunkel.',
        zh: 'npn 型[[transistor]]由三层半导体组成：n – p – n。三个电极分别叫做**发射极**（E）、**基极**（B）和**集电极**（C）。中间的 p 层，即基区，非常薄。\n\n两个电路：\n<ul><li>**基极回路：**基极电压 U_B → 电阻 R_B = 4.7 kΩ → 基极 → 发射极。这里流过基极电流 I_B。</li><li>**集电极回路：**6 V 电池 → 灯泡（6 V / 60 Ω）→ 集电极 → 发射极。这里流过集电极电流 I_C。</li></ul>\n\n没有基极电流时晶体管截止：灯泡不亮。',
        en: 'An npn [[transistor]] consists of three semiconductor layers: n – p – n. Its terminals are called **emitter** (E), **base** (B) and **collector** (C). The middle p layer, the base, is very thin.\n\nTwo circuits:\n<ul><li>**Base circuit:** base voltage U_B → resistor R_B = 4.7 kΩ → base → emitter. The base current I_B flows here.</li><li>**Collector circuit:** 6 V battery → lamp (6 V / 60 Ω) → collector → emitter. The collector current I_C flows here.</li></ul>\n\nWithout base current the transistor blocks: the lamp stays dark.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'trans', base: 'pot', UB: 0, reset: true, locked: ['base', 'light'] },
      text: {
        de: 'Erhöhe die Basisspannung U_B in Schritten von 0,5 V bis 1 V. Beobachte I_B, I_C und die Lampe.',
        zh: '把基极电压 U_B 以 0.5 V 为步长增大到 1 V。观察 I_B、I_C 和灯泡。',
        en: 'Increase the base voltage U_B in steps of 0.5 V up to 1 V. Watch I_B, I_C and the lamp.'
      },
      goal: s => s.seen.includes('B:10'),
      done: {
        de: 'Bei 0,5 V fließt noch nichts: Basis und Emitter bilden einen pn-Übergang, also eine Diode mit etwa 0,7 V Schwellenspannung. Bei 1 V ist I_B = (1 V − 0,7 V) / 4,7 kΩ = 0,064 mA, und schon fließen I_C = 12,8 mA durch die Lampe: 200-mal so viel. Das Verhältnis B = I_C / I_B heißt [[stromverstaerkung]].',
        zh: '0.5 V 时还没有电流：基极和发射极构成一个 pn 结，也就是一个阈值电压约为 0.7 V 的二极管。1 V 时 I_B = (1 V − 0.7 V) / 4.7 kΩ = 0.064 mA，而灯泡中已经流过 I_C = 12.8 mA：是它的 200 倍。比值 B = I_C / I_B 叫做[[stromverstaerkung]]。',
        en: 'At 0.5 V nothing flows yet: base and emitter form a pn junction, i.e. a diode with a threshold of about 0.7 V. At 1 V, I_B = (1 V − 0.7 V) / 4.7 kΩ = 0.064 mA, and already I_C = 12.8 mA flows through the lamp: 200 times as much. The ratio B = I_C / I_B is called the [[stromverstaerkung]].'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'trans', base: 'pot', UB: 1, hide: true, locked: ['base', 'UB', 'light'] },
      text: {
        de: 'Bei U_B = 2 V beträgt der Basisstrom I_B = 0,28 mA. Die Stromverstärkung ist B = 200, die Lampe ist noch nicht voll an. Wie groß ist der Kollektorstrom?',
        zh: 'U_B = 2 V 时基极电流 I_B = 0.28 mA。电流放大系数 B = 200，灯泡还没有全亮。集电极电流有多大？',
        en: 'At U_B = 2 V the base current is I_B = 0.28 mA. The current gain is B = 200, and the lamp is not yet fully on. How large is the collector current?'
      },
      options: [
        { de: 'Etwa 55 mA', zh: '约 55 mA', en: 'About 55 mA' },
        { de: 'Etwa 0,28 mA', zh: '约 0.28 mA', en: 'About 0.28 mA' },
        { de: 'Etwa 0,56 mA', zh: '约 0.56 mA', en: 'About 0.56 mA' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'trans', base: 'pot', UB: 1, reset: true, locked: ['base', 'light'] },
      text: {
        de: 'Überprüfe: Stelle U_B = 2 V ein.',
        zh: '检验一下：调到 U_B = 2 V。',
        en: 'Check: set U_B = 2 V.'
      },
      goal: s => s.seen.includes('B:20'),
      done: {
        de: 'I_C = 200 · 0,277 mA ≈ 55 mA. Ein kleiner Strom im Basiskreis **steuert** einen großen Strom im Kollektorkreis. So arbeitet der Transistor als Verstärker.',
        zh: 'I_C = 200 × 0.277 mA ≈ 55 mA。基极回路中的小电流**控制**集电极回路中的大电流。晶体管就是这样作为放大器工作的。',
        en: 'I_C = 200 × 0.277 mA ≈ 55 mA. A small current in the base circuit **controls** a large current in the collector circuit. This is how the transistor works as an amplifier.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'trans', base: 'pot', UB: 2, hide: true, locked: ['base', 'UB', 'light'] },
      text: {
        de: 'Bei U_B = 5 V ist I_B = 0,91 mA, also 200 · I_B = 183 mA. Aber Batterie und Lampe allein lassen höchstens (6 V − 0,2 V) / 60 Ω = 97 mA zu (0,2 V bleiben am durchgeschalteten Transistor). Wie groß wird I_C?',
        zh: 'U_B = 5 V 时 I_B = 0.91 mA，200 × I_B = 183 mA。但是电池和灯泡最多只允许 (6 V − 0.2 V) / 60 Ω = 97 mA 的电流（完全导通的晶体管上还有 0.2 V）。I_C 会是多少？',
        en: 'At U_B = 5 V, I_B = 0.91 mA, so 200 · I_B = 183 mA. But battery and lamp alone allow at most (6 V − 0.2 V) / 60 Ω = 97 mA (0.2 V remain across the fully switched-on transistor). How large does I_C become?'
      },
      options: [
        { de: 'Etwa 97 mA, mehr lässt der Lampenkreis nicht zu.', zh: '约 97 mA，灯泡回路不允许更大的电流。', en: 'About 97 mA, the lamp circuit does not allow more.' },
        { de: '183 mA', zh: '183 mA', en: '183 mA' },
        { de: '0,91 mA', zh: '0.91 mA', en: '0.91 mA' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'trans', base: 'pot', UB: 2, reset: true, locked: ['base', 'light'] },
      text: {
        de: 'Stelle U_B = 5 V ein. Beobachte die Lampe und das Diagramm I_C(I_B).',
        zh: '调到 U_B = 5 V。观察灯泡和 I_C(I_B) 图。',
        en: 'Set U_B = 5 V. Watch the lamp and the graph I_C(I_B).'
      },
      goal: s => s.seen.includes('B:50'),
      done: {
        de: 'Der Transistor ist **gesättigt**: I_C bleibt bei 97 mA, die Lampe leuchtet voll. Schon ab etwa U_B = 3 V ist das so. Als **Schalter** nutzt man genau zwei Zustände: I_B = 0 (Schalter offen, Lampe aus) und Sättigung (Schalter geschlossen, Lampe an). Ein winziger Strom schaltet so einen großen Strom, ganz ohne bewegliche Teile.',
        zh: '晶体管已经**饱和**：I_C 保持在 97 mA，灯泡全亮。从大约 U_B = 3 V 起就是这样了。作为**开关**，人们恰好利用两种状态：I_B = 0（开关断开，灯灭）和饱和（开关闭合，灯亮）。这样，一个很小的电流就能控制一个大电流的通断，而且没有任何活动部件。',
        en: 'The transistor is **saturated**: I_C stays at 97 mA and the lamp is fully on. That is already the case from about U_B = 3 V. As a **switch** one uses exactly two states: I_B = 0 (switch open, lamp off) and saturation (switch closed, lamp on). A tiny current thus switches a large current, without any moving parts.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'trans', base: 'ldr', light: 'bright', locked: ['base', 'UB', 'light'] },
      text: {
        de: '**Anwendung: Dämmerungsschalter.** Die Basis hängt jetzt an einem Spannungsteiler: ein fester Widerstand von 10 kΩ zwischen +6 V und dem Basisknoten, und ein Fotowiderstand (LDR) zwischen Basisknoten und Minuspol.\n\nDer Widerstand eines LDR hängt vom Licht ab: hell etwa 1 kΩ, in der Dämmerung etwa 10 kΩ, im Dunkeln etwa 100 kΩ. Je größer sein Widerstand, desto größer ist sein Anteil an den 6 V, desto höher die Spannung am Basisknoten.',
        zh: '**应用：光控开关（暮光开关）。**现在基极接在一个分压器上：+6 V 和基极节点之间是一个 10 kΩ 的固定电阻，基极节点和负极之间是一个光敏电阻（LDR）。\n\n光敏电阻的阻值随光照变化：明亮时约 1 kΩ，黄昏时约 10 kΩ，黑暗中约 100 kΩ。它的电阻越大，分到的电压在 6 V 中占的比例越大，基极节点的电压就越高。',
        en: '**Application: twilight switch.** The base now hangs on a voltage divider: a fixed 10 kΩ resistor between +6 V and the base node, and a photoresistor (LDR) between the base node and the minus pole.\n\nThe resistance of an LDR depends on the light: bright about 1 kΩ, at dusk about 10 kΩ, in the dark about 100 kΩ. The larger its resistance, the larger its share of the 6 V, and the higher the voltage at the base node.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'trans', base: 'ldr', light: 'bright', hide: true, locked: ['base', 'UB', 'light'] },
      text: {
        de: 'Wann leuchtet die Lampe in dieser Schaltung?',
        zh: '在这个电路中，灯泡什么时候亮？',
        en: 'When does the lamp light up in this circuit?'
      },
      options: [
        { de: 'Wenn es dunkel wird', zh: '天变暗的时候', en: 'When it gets dark' },
        { de: 'Wenn es hell ist', zh: '天亮的时候', en: 'When it is bright' },
        { de: 'Immer gleich hell', zh: '总是一样亮', en: 'Always equally bright' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'trans', base: 'ldr', light: 'dusk', reset: true, locked: ['base', 'UB'] },
      text: {
        de: 'Probiere alle Helligkeiten aus, mindestens **hell** und **dunkel**.',
        zh: '试一试所有亮度，至少要试**明亮**和**黑暗**。',
        en: 'Try all brightness levels, at least **bright** and **dark**.'
      },
      goal: s => s.seen.includes('ldr:bright') && s.seen.includes('ldr:dark'),
      done: {
        de: 'Hell: Der Basisknoten liegt bei 6 V · 1 / 11 = 0,55 V, unter 0,7 V. Es fließt kein Basisstrom, die Lampe ist aus. In der Dämmerung fließen I_B = 0,46 mA und I_C = 92 mA, im Dunkeln ist der Transistor gesättigt (97 mA). So schalten sich Straßenlaternen und Nachtlichter von selbst ein.',
        zh: '明亮时：基极节点电压为 6 V × 1 / 11 = 0.55 V，低于 0.7 V。没有基极电流，灯泡不亮。黄昏时 I_B = 0.46 mA，I_C = 92 mA；黑暗中晶体管饱和（97 mA）。路灯和小夜灯就是这样自动点亮的。',
        en: 'Bright: the base node is at 6 V · 1 / 11 = 0.55 V, below 0.7 V. No base current flows and the lamp is off. At dusk I_B = 0.46 mA and I_C = 92 mA flow; in the dark the transistor is saturated (97 mA). This is how street lights and night lights switch on by themselves.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Transistor hat die Stromverstärkung B = 150. Es fließt I_B = 0,2 mA, der Transistor ist nicht gesättigt. Wie groß ist I_C?', zh: '某晶体管的电流放大系数 B = 150。I_B = 0.2 mA，晶体管未饱和。I_C 是多少？', en: 'A transistor has current gain B = 150. I_B = 0.2 mA flows and the transistor is not saturated. What is I_C?' },
          options: [{ de: '30 mA', zh: '30 mA', en: '30 mA' }, { de: '150 mA', zh: '150 mA', en: '150 mA' }, { de: '0,2 mA', zh: '0.2 mA', en: '0.2 mA' }],
          answer: 0,
          explain: { de: 'I_C = B · I_B = 150 · 0,2 mA = 30 mA.', zh: 'I_C = B · I_B = 150 × 0.2 mA = 30 mA。', en: 'I_C = B · I_B = 150 × 0.2 mA = 30 mA.' }
        },
        {
          q: { de: 'Warum fließt bei U_B = 0,5 V noch kein Basisstrom?', zh: '为什么 U_B = 0.5 V 时还没有基极电流？', en: 'Why does no base current flow yet at U_B = 0.5 V?' },
          options: [{ de: 'Die Basis-Emitter-Strecke ist ein pn-Übergang mit etwa 0,7 V Schwellenspannung.', zh: '基极–发射极之间是一个阈值电压约 0.7 V 的 pn 结。', en: 'The base–emitter path is a pn junction with a threshold of about 0.7 V.' }, { de: 'Der Widerstand R_B ist zu klein.', zh: '电阻 R_B 太小。', en: 'The resistor R_B is too small.' }, { de: 'Die Lampe ist zu schwach.', zh: '灯泡功率太小。', en: 'The lamp is too weak.' }],
          answer: 0,
          explain: { de: 'Wie bei einer Silicium-Diode fließt erst oberhalb von etwa 0,6 bis 0,7 V ein merklicher Strom.', zh: '和硅二极管一样，要超过大约 0.6 到 0.7 V 才有明显的电流。', en: 'As with a silicon diode, a noticeable current flows only above about 0.6 to 0.7 V.' }
        },
        {
          q: { de: 'Im Dämmerungsschalter werden LDR und 10-kΩ-Widerstand vertauscht (LDR jetzt oben, zwischen +6 V und Basis). Was passiert?', zh: '在暮光开关中把光敏电阻和 10 kΩ 电阻对调（光敏电阻在上方，接在 +6 V 和基极之间）。会怎样？', en: 'In the twilight switch the LDR and the 10 kΩ resistor are swapped (LDR now on top, between +6 V and the base). What happens?' },
          options: [{ de: 'Die Lampe leuchtet bei Helligkeit und geht im Dunkeln aus.', zh: '灯泡在明亮时亮，在黑暗中熄灭。', en: 'The lamp lights up in bright light and goes off in the dark.' }, { de: 'Nichts ändert sich.', zh: '什么都不变。', en: 'Nothing changes.' }, { de: 'Die Lampe leuchtet nie.', zh: '灯泡永远不亮。', en: 'The lamp never lights.' }],
          answer: 0,
          explain: { de: 'Bei Helligkeit ist der LDR klein, der untere 10-kΩ-Widerstand bekommt fast die ganzen 6 V: Die Basisspannung ist hoch. Im Dunkeln ist es umgekehrt.', zh: '明亮时光敏电阻很小，下面的 10 kΩ 电阻几乎分得全部 6 V：基极电压很高。黑暗中则相反。', en: 'In bright light the LDR is small and the lower 10 kΩ resistor gets almost the whole 6 V: the base voltage is high. In the dark it is the other way round.' }
        },
        {
          q: { de: 'Was bedeutet „gesättigt“ beim Transistor als Schalter?', zh: '晶体管作开关时，“饱和”是什么意思？', en: 'What does "saturated" mean for a transistor used as a switch?' },
          options: [{ de: 'I_C wird durch den äußeren Kreis begrenzt und steigt trotz größerem I_B nicht weiter.', zh: 'I_C 受外电路限制，即使 I_B 增大也不再增加。', en: 'I_C is limited by the external circuit and does not rise further even if I_B increases.' }, { de: 'Der Transistor ist kaputt.', zh: '晶体管坏了。', en: 'The transistor is broken.' }, { de: 'Es fließt kein Strom mehr.', zh: '不再有电流。', en: 'No current flows any more.' }],
          answer: 0,
          explain: { de: 'Der Transistor ist dann voll durchgeschaltet. Fast die ganze Spannung liegt an der Lampe, am Transistor nur noch etwa 0,2 V.', zh: '这时晶体管完全导通。几乎全部电压都加在灯泡上，晶体管上只剩约 0.2 V。', en: 'The transistor is then fully switched on. Almost the whole voltage is across the lamp, only about 0.2 V across the transistor.' }
        }
      ]
    }
  ]
});
