/* T-C02 · Flammenfärbung und Linienspektren / 焰色反应与线状光谱 / Flame tests and line spectra */
Lab.lesson({
  id: 'T-C02',
  requires: [{ src: 'sims/analyt3d.js', module: true }],
  sim: () => Sims.analyt3d({ mode: 'flame', salt: 'Na' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'flame', salt: 'Na', spec: false, cobalt: false, locked: ['salt', 'spec', 'cobalt'] },
      text: {
        de: 'Hält man ein Magnesiastäbchen mit etwas Kochsalz in die nichtleuchtende Brennerflamme, leuchtet sie kräftig gelb. Diese [[flammenfaerbung|Flammenfärbung]] stammt vom Natrium, nicht vom Chlorid.\n\nViele Metalle, vor allem Alkali- und Erdalkalimetalle, färben die Flamme typisch. So lassen sie sich schnell nachweisen.',
        zh: '把蘸有少许食盐的氧化镁棒伸入不发光的灯焰中，火焰会发出明亮的黄光。这种[[flammenfaerbung|焰色]]来自钠，而不是氯离子。\n\n许多金属，尤其是碱金属和碱土金属，会使火焰呈现特征颜色。这样就能快速检验它们。',
        en: 'If you hold a magnesia rod with a little table salt in the non-luminous burner flame, it glows bright yellow. This [[flammenfaerbung|flame colour]] comes from the sodium, not from the chloride.\n\nMany metals, especially alkali and alkaline earth metals, give the flame a typical colour. This makes them quick to detect.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'flame', salt: 'Na', spec: false, cobalt: false, reset: true, locked: ['spec', 'cobalt'] },
      text: {
        de: 'Probiere mindestens vier verschiedene Salze aus.',
        zh: '至少试一试四种不同的盐。',
        en: 'Try at least four different salts.'
      },
      goal: s => s.seen.filter(x => /^f:(Li|Na|K|Ca|Sr|Ba|Cu|NaK)$/.test(x)).length >= 4,
      done: {
        de: 'In der heißen Flamme werden Elektronen der Metallatome auf höhere Energieniveaus angeregt. Fallen sie zurück, geben sie die Energie als Licht ganz bestimmter Wellenlängen ab. Weil jedes Element andere Energieniveaus hat, leuchtet jedes in seiner eigenen Farbe.',
        zh: '在高温火焰中，金属原子的电子被激发到较高的能级。当它们跃迁回去时，以特定波长的光的形式放出能量。由于每种元素的能级不同，每种元素都发出自己特有颜色的光。',
        en: 'In the hot flame electrons of the metal atoms are excited to higher energy levels. When they fall back, they give off the energy as light of very particular wavelengths. Because every element has different energy levels, each glows in its own colour.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'flame', salt: 'Li', spec: false, cobalt: false, reset: true, locked: ['cobalt'] },
      text: {
        de: 'Lithium und Strontium färben die Flamme beide rot. Schalte das Spektroskop ein und vergleiche ihre Spektren.',
        zh: '锂和锶都使火焰呈红色。打开分光镜，比较它们的光谱。',
        en: 'Lithium and strontium both colour the flame red. Switch on the spectroscope and compare their spectra.'
      },
      goal: s => s.seen.includes('sp:Li') && s.seen.includes('sp:Sr'),
      done: {
        de: 'Das Spektroskop zerlegt das Licht: Statt eines Regenbogens erscheinen einzelne helle Linien, ein [[linienspektrum|Linienspektrum]]. Lithium zeigt vor allem eine Linie bei 671 nm, Strontium mehrere rote und orange Linien und eine blaue bei 461 nm. Für das Auge gleich, im Spektrum klar verschieden: Das Linienspektrum ist wie ein Fingerabdruck.',
        zh: '分光镜把光分解开：出现的不是彩虹，而是一条条明亮的谱线，即[[linienspektrum|线状光谱]]。锂主要有一条 671 nm 的谱线，锶则有几条红色和橙色谱线，以及一条 461 nm 的蓝线。肉眼看来相同，光谱中却明显不同：线状光谱就像指纹。',
        en: 'The spectroscope splits up the light: instead of a rainbow, single bright lines appear, a [[linienspektrum|line spectrum]]. Lithium shows mainly one line at 671 nm, strontium several red and orange lines and a blue one at 461 nm. The same to the eye, clearly different in the spectrum: the line spectrum is like a fingerprint.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'flame', salt: 'NaK', spec: false, cobalt: false, locked: ['salt', 'spec', 'cobalt'] },
      text: {
        de: 'Eine Probe enthält Natrium und Kalium. Das kräftige Gelb des Natriums überdeckt das schwache Violett des Kaliums. Blaues Cobaltglas verschluckt gelbes Licht (Wellenlängen zwischen etwa 500 und 650 nm). Was siehst du durch das Cobaltglas?',
        zh: '一个样品同时含有钠和钾。钠的强烈黄色掩盖了钾微弱的紫色。蓝色钴玻璃能吸收黄光（波长约 500 到 650 nm）。透过钴玻璃你会看到什么？',
        en: 'A sample contains sodium and potassium. The strong yellow of sodium hides the weak violet of potassium. Blue cobalt glass absorbs yellow light (wavelengths between about 500 and 650 nm). What do you see through the cobalt glass?'
      },
      options: [
        { de: 'Eine violett-rosa Flamme (Kalium)', zh: '紫红色的火焰（钾）', en: 'A violet-pink flame (potassium)' },
        { de: 'Gar nichts', zh: '什么也看不到', en: 'Nothing at all' },
        { de: 'Immer noch eine gelbe Flamme', zh: '仍然是黄色火焰', en: 'Still a yellow flame' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'flame', salt: 'NaK', spec: false, cobalt: false, reset: true, locked: ['salt'] },
      text: {
        de: 'Überprüfe: Halte das Cobaltglas vor die Flamme.',
        zh: '检验一下：把钴玻璃放在火焰前。',
        en: 'Check: hold the cobalt glass in front of the flame.'
      },
      goal: s => s.seen.includes('co:NaK'),
      done: {
        de: 'Das Glas schluckt die Natriumlinie bei 589 nm, lässt aber die Kaliumlinien bei 766/770 nm (tiefrot) und 404 nm (violett) durch. So wird Kalium neben Natrium nachweisbar.',
        zh: '钴玻璃吸收了 589 nm 的钠线，却让 766/770 nm（深红）和 404 nm（紫）的钾线通过。这样就能在有钠存在时检出钾。',
        en: 'The glass absorbs the sodium line at 589 nm but lets the potassium lines at 766/770 nm (deep red) and 404 nm (violet) through. This makes potassium detectable next to sodium.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'flame', salt: 'none', spec: true, cobalt: false, ref: true, reset: true, locked: ['spec', 'cobalt'] },
      text: {
        de: 'Unten siehst du das Spektrum einer unbekannten Probe X. Finde das Salz mit denselben Linien.',
        zh: '下方是未知样品 X 的光谱。找出具有相同谱线的盐。',
        en: 'Below you see the spectrum of an unknown sample X. Find the salt with the same lines.'
      },
      goal: s => s.seen.includes('match'),
      done: {
        de: 'Probe X enthält Lithium: eine starke Linie bei 671 nm und eine schwache bei 610 nm. Mit Spektren lassen sich sogar Elemente in Sternen nachweisen; Helium wurde 1868 zuerst im Sonnenspektrum entdeckt.',
        zh: '样品 X 含锂：一条 671 nm 的强线和一条 610 nm 的弱线。利用光谱甚至能检测恒星中的元素；氦就是 1868 年首先在太阳光谱中发现的。',
        en: 'Sample X contains lithium: a strong line at 671 nm and a weak one at 610 nm. Spectra even reveal elements in stars; helium was first discovered in the solar spectrum in 1868.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wodurch entsteht das Licht der Flammenfärbung?', zh: '焰色反应的光是怎样产生的？', en: 'How is the light of a flame test produced?' },
          options: [{ de: 'Angeregte Elektronen fallen auf niedrigere Energieniveaus zurück.', zh: '受激发的电子跃迁回较低的能级。', en: 'Excited electrons fall back to lower energy levels.' }, { de: 'Das Salz verbrennt mit Sauerstoff.', zh: '盐与氧气燃烧。', en: 'The salt burns with oxygen.' }, { de: 'Das Salz reflektiert das Licht der Flamme.', zh: '盐反射火焰的光。', en: 'The salt reflects the light of the flame.' }],
          answer: 0,
          explain: { de: 'Die Energiedifferenz bestimmt die Wellenlänge des ausgesandten Lichts.', zh: '能级差决定了发出的光的波长。', en: 'The energy difference determines the wavelength of the emitted light.' }
        },
        {
          q: { de: 'Warum ist ein Linienspektrum aussagekräftiger als die Flammenfarbe?', zh: '为什么线状光谱比焰色更有说服力？', en: 'Why is a line spectrum more conclusive than the flame colour?' },
          options: [{ de: 'Gleich aussehende Farben können aus ganz verschiedenen Linien bestehen.', zh: '看起来相同的颜色可能由完全不同的谱线组成。', en: 'Colours that look the same can consist of quite different lines.' }, { de: 'Das Spektroskop macht die Flamme heißer.', zh: '分光镜使火焰更热。', en: 'The spectroscope makes the flame hotter.' }, { de: 'Weil das Auge keine Farben sieht.', zh: '因为眼睛看不见颜色。', en: 'Because the eye sees no colours.' }],
          answer: 0,
          explain: { de: 'Beispiel: Lithium und Strontium färben beide rot.', zh: '例如：锂和锶都呈红色。', en: 'Example: lithium and strontium both colour the flame red.' }
        },
        {
          q: { de: 'Welches Element färbt die Flamme intensiv gelb?', zh: '哪种元素使火焰呈强烈的黄色？', en: 'Which element colours the flame intense yellow?' },
          options: [{ de: 'Natrium', zh: '钠', en: 'Sodium' }, { de: 'Kalium', zh: '钾', en: 'Potassium' }, { de: 'Kupfer', zh: '铜', en: 'Copper' }],
          answer: 0,
          explain: { de: 'Die Natrium-D-Linie bei 589 nm, auch das Licht alter Straßenlaternen.', zh: '钠的 D 线（589 nm），也是老式路灯的光。', en: 'The sodium D line at 589 nm, also the light of old street lamps.' }
        },
        {
          q: { de: 'Wozu dient das Cobaltglas beim Kaliumnachweis?', zh: '检验钾时钴玻璃有什么作用？', en: 'What is the cobalt glass for in the potassium test?' },
          options: [{ de: 'Es filtert das störende Gelb des Natriums heraus.', zh: '滤掉干扰的钠黄光。', en: 'It filters out the interfering yellow of sodium.' }, { de: 'Es verstärkt die Flamme.', zh: '增强火焰。', en: 'It intensifies the flame.' }, { de: 'Es färbt die Flamme violett.', zh: '把火焰染成紫色。', en: 'It colours the flame violet.' }],
          answer: 0,
          explain: { de: 'Natrium ist fast überall als Verunreinigung vorhanden.', zh: '钠几乎到处都作为杂质存在。', en: 'Sodium is present as an impurity almost everywhere.' }
        }
      ]
    }
  ]
});
