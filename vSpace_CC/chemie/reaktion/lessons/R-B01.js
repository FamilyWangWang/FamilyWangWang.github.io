/* R-B01 · Kennzeichen einer chemischen Reaktion / 化学反应的特征 / Signs of a chemical reaction */
const LOCK_ALL = ['exp', 'heat', 'magnet'];
Lab.lesson({
  id: 'R-B01',
  requires: ['sims/signs.js', { src: 'sims/signs3d.js', module: true }],
  sim: () => Sims.signs3d({ exp: 'wax', exps: ['wax'] }),
  steps: [
    {
      type: 'explain',
      sim: { exp: 'wax', exps: ['wax'], t: 0, phase: 'start', magnet: false, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Wenn man Stoffe erhitzt, verändern sie sich. Aber nicht jede Veränderung ist eine [[chem_reaktion]]. Die Frage ist: Ist danach ein **neuer Stoff** mit neuen Eigenschaften da – oder ist es noch derselbe Stoff, nur in anderer Form?\n\nRechts steht ein Gasbrenner, darüber ein Porzellanschälchen mit Kerzenwachs. Unten führst du Protokoll.',
        zh: '加热物质时，它们会发生变化。但并不是每种变化都是[[chem_reaktion]]。关键在于：之后是否出现了具有新性质的**新物质**——还是仍然是原来的物质，只是形态变了？\n\n右边是一个煤气灯，上面的瓷皿里放着蜡烛蜡。下面是实验记录。',
        en: 'When you heat substances, they change. But not every change is a [[chem_reaktion]]. The question is: is there a **new substance** with new properties afterwards – or is it still the same substance, only in another form?\n\nOn the right is a gas burner, above it a porcelain dish with candle wax. Below you keep a lab journal.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['exp', 'magnet'] },
      text: {
        de: 'Erhitze das Wachs. Lass es danach wieder abkühlen.',
        zh: '加热蜡，然后让它冷却。',
        en: 'Heat the wax. Then let it cool down again.'
      },
      goal: s => s.seen.includes('cool|wax'),
      done: {
        de: 'Das Wachs schmilzt und wird beim Abkühlen wieder fest – es bleibt Wachs. Nur der Aggregatzustand hat sich geändert. Das ist **keine** chemische Reaktion.',
        zh: '蜡熔化了，冷却后又变回固体——它仍然是蜡。改变的只是物态。这**不是**化学反应。',
        en: 'The wax melts and sets again on cooling – it stays wax. Only the state has changed. This is **not** a chemical reaction.'
      }
    },
    {
      type: 'task',
      sim: { exp: 'fes', exps: ['fes'], locked: ['exp', 'heat'] },
      text: {
        de: 'Im Reagenzglas ist ein [[stoffgemisch]] aus Eisenpulver und Schwefelpulver, im passenden Verhältnis (7 g Eisen auf 4 g Schwefel). Teste es zuerst mit dem Magneten.',
        zh: '试管里是铁粉和硫粉的[[stoffgemisch]]，比例合适（每 7 g 铁配 4 g 硫）。先用磁铁检验一下。',
        en: 'The test tube holds a [[stoffgemisch]] of iron powder and sulfur powder in the right ratio (7 g of iron to 4 g of sulfur). Test it with the magnet first.'
      },
      goal: s => s.seen.includes('mag|fes|0'),
      done: {
        de: 'Der Magnet zieht die Eisenteilchen aus dem Gemisch heraus. In einem Gemisch behält jeder Stoff seine Eigenschaften.',
        zh: '磁铁把铁粉从混合物中吸了出来。在混合物中，每种物质都保留着自己的性质。',
        en: 'The magnet pulls the iron particles out of the mixture. In a mixture every substance keeps its properties.'
      }
    },
    {
      type: 'predict',
      sim: { magnet: false, locked: LOCK_ALL },
      text: {
        de: 'Jetzt wird das Gemisch erhitzt. Wird das Produkt danach noch vom Magneten angezogen?',
        zh: '现在加热混合物。加热后的产物还会被磁铁吸引吗？',
        en: 'Now the mixture is heated. Will the product still be attracted by the magnet afterwards?'
      },
      options: [
        { de: 'Ja – das Eisen ist ja noch drin.', zh: '会——铁还在里面。', en: 'Yes – the iron is still in there.' },
        { de: 'Nein.', zh: '不会。', en: 'No.' },
        { de: 'Ja, und jetzt wird auch der Schwefel angezogen.', zh: '会，而且现在连硫也会被吸引。', en: 'Yes, and now the sulfur is attracted as well.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['exp'] },
      text: {
        de: 'Erhitze das Gemisch und beobachte genau. Teste das Produkt danach mit dem Magneten.',
        zh: '加热混合物，仔细观察。然后用磁铁检验产物。',
        en: 'Heat the mixture and watch closely. Then test the product with the magnet.'
      },
      goal: s => s.seen.includes('heat|fes') && s.seen.includes('mag|fes|1'),
      done: {
        de: 'Es ist ein neuer Stoff entstanden: schwarzes Eisensulfid, das nicht mehr magnetisch ist. Eisen und Schwefel sind darin fest miteinander verbunden.\n\nAußerdem: Das Glühen lief weiter, obwohl die Flamme schon weg war. Die Reaktion setzt selbst Energie frei – sie ist [[exotherm]].\n\n<span class="formula">Eisen + Schwefel → Eisensulfid</span>',
        zh: '生成了一种新物质：黑色的硫化亚铁，它没有磁性。铁和硫在其中牢固地结合在一起。\n\n另外：火焰已经移开了，发光却还在继续。这个反应自己会放出能量——它是[[exotherm]]的。\n\n<span class="formula">铁 + 硫 → 硫化亚铁</span>',
        en: 'A new substance has formed: black iron sulfide, which is no longer magnetic. Iron and sulfur are firmly bound to each other in it.\n\nAlso: the glow kept going although the flame was already gone. The reaction releases energy itself – it is [[exotherm]].\n\n<span class="formula">iron + sulfur → iron sulfide</span>'
      }
    },
    {
      type: 'task',
      sim: { exp: 'mg', exps: ['wax', 'fes', 'mg'], locked: ['exp', 'magnet'] },
      text: {
        de: 'Halte das Magnesiumband in die Flamme. (Im echten Labor: nie direkt ins Licht schauen!)',
        zh: '把镁条伸进火焰里。（在真实的实验室里：千万不要直视这道光！）',
        en: 'Hold the magnesium ribbon in the flame. (In a real lab: never look straight into the light!)'
      },
      goal: s => s.seen.includes('heat|mg'),
      done: {
        de: 'Magnesium verbrennt mit grellem Licht zu weißem Magnesiumoxid. Neuer Stoff – und viel Energie, die als Licht und Wärme frei wird.',
        zh: '镁燃烧时发出耀眼的光，生成白色的氧化镁。有新物质生成——还放出了大量的能量，以光和热的形式。',
        en: 'Magnesium burns with dazzling light to white magnesium oxide. A new substance – and a lot of energy released as light and heat.'
      }
    },
    {
      type: 'task',
      sim: { exp: 'cu', exps: ['wax', 'fes', 'mg', 'cu'], locked: ['exp', 'magnet'] },
      text: {
        de: 'Zum Schluss ein Kupferblech. Halte es in die Flamme.',
        zh: '最后是一块铜片。把它放到火焰里。',
        en: 'Finally a copper sheet. Hold it in the flame.'
      },
      goal: s => s.seen.includes('heat|cu'),
      done: {
        de: 'Das Kupfer reagiert mit dem Sauerstoff der Luft zu schwarzem Kupferoxid – wieder ein neuer Stoff. Auch diese Reaktion setzt Energie frei, aber zu wenig, um das Blech heiß zu halten: Ohne Flamme hört sie bald auf. Viele Reaktionen, auch die von Eisen und Schwefel, brauchen zuerst etwas Energie zum Starten ([[aktivierungsenergie]]).',
        zh: '铜和空气中的氧气反应，生成黑色的氧化铜——又是一种新物质。这个反应同样会放出能量，但不足以让铜片保持高温：离开火焰，反应很快就停止。很多反应（包括铁和硫的反应）一开始都需要一些能量才能启动（[[aktivierungsenergie]]）。',
        en: 'Copper reacts with the oxygen of the air to black copper oxide – again a new substance. This reaction also releases energy, but too little to keep the sheet hot: without the flame it soon stops. Many reactions, including that of iron and sulfur, first need some energy to start ([[aktivierungsenergie]]).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Vorgang ist eine chemische Reaktion?', zh: '下面哪个过程是化学反应？', en: 'Which process is a chemical reaction?' },
          options: [{ de: 'Wasser gefriert zu Eis.', zh: '水结成冰。', en: 'Water freezes to ice.' }, { de: 'Holz verbrennt zu Asche.', zh: '木头燃烧成灰。', en: 'Wood burns to ash.' }, { de: 'Zucker löst sich in Tee.', zh: '糖溶解在茶里。', en: 'Sugar dissolves in tea.' }],
          answer: 1,
          explain: { de: 'Asche, Kohlenstoffdioxid und Wasserdampf sind neue Stoffe. Eis ist immer noch Wasser; der gelöste Zucker bleibt Zucker (er kristallisiert beim Eindampfen wieder aus).', zh: '灰、二氧化碳和水蒸气都是新物质。冰仍然是水；溶解的糖仍然是糖（蒸干后又会结晶出来）。', en: 'Ash, carbon dioxide and water vapour are new substances. Ice is still water; dissolved sugar stays sugar (it crystallises again when the water is evaporated).' }
        },
        {
          q: { de: 'Was ist das wichtigste Kennzeichen einer chemischen Reaktion?', zh: '化学反应最重要的特征是什么？', en: 'What is the most important sign of a chemical reaction?' },
          options: [{ de: 'Es wird heiß.', zh: '变热了。', en: 'It gets hot.' }, { de: 'Es entstehen neue Stoffe mit neuen Eigenschaften.', zh: '生成了具有新性质的新物质。', en: 'New substances with new properties form.' }, { de: 'Die Farbe ändert sich.', zh: '颜色变了。', en: 'The colour changes.' }],
          answer: 1,
          explain: { de: 'Wärme und Farbe können sich auch ohne Reaktion ändern (Wachs wird beim Schmelzen warm und klar). Entscheidend ist die Stoffumwandlung; dazu kommt immer ein Energieumsatz.', zh: '不发生反应时，温度和颜色也可能改变（蜡熔化时变热、变透明）。关键是物质的转化；同时总伴随着能量的变化。', en: 'Heat and colour can change without a reaction too (wax gets warm and clear when it melts). What counts is the change of substance; it always comes with an energy change.' }
        },
        {
          q: { de: 'Eine Reaktion heißt exotherm, wenn …', zh: '如果……，这个反应就叫放热反应。', en: 'A reaction is called exothermic if …' },
          options: [{ de: '… sie Energie an die Umgebung abgibt.', zh: '……它向周围放出能量', en: '… it releases energy to the surroundings.' }, { de: '… sie nur mit Flamme abläuft.', zh: '……它只有在火焰中才能进行', en: '… it only runs with a flame.' }, { de: '… dabei ein Gas entsteht.', zh: '……反应中生成气体', en: '… a gas is formed.' }],
          answer: 0,
          explain: { de: 'Exotherm: Energie wird frei (Eisen + Schwefel glüht weiter, Magnesium leuchtet). Endotherm: Energie muss ständig zugeführt werden. Eine Flamme zum Starten allein macht eine Reaktion noch nicht endotherm.', zh: '放热：放出能量（铁和硫继续发光，镁发出强光）。吸热：必须持续提供能量。只用火焰来启动，并不说明反应是吸热的。', en: 'Exothermic: energy is released (iron + sulfur keeps glowing, magnesium shines). Endothermic: energy has to be supplied all the time. Needing a flame to start does not by itself make a reaction endothermic.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { exps: ['wax', 'fes', 'mg', 'cu'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\nKennzeichen einer [[chem_reaktion|chemischen Reaktion]]:\n\n<ul><li>**Stoffumwandlung:** Aus den Ausgangsstoffen entstehen neue Stoffe mit neuen Eigenschaften (Eisensulfid ist nicht magnetisch).</li><li>**Energieumwandlung:** [[exotherm]]e Reaktionen geben Energie ab (alle drei hier). [[endotherm]]e brauchen ständig Energie, z. B. das Zerlegen von Wasser mit elektrischem Strom.</li><li>Viele Reaktionen müssen erst angestoßen werden ([[aktivierungsenergie]]).</li></ul>Schmelzen, Erstarren und das Lösen von Zucker in Wasser sind keine Reaktionen: Der Stoff bleibt derselbe. In einem [[stoffgemisch]] behalten die Stoffe ihre Eigenschaften.',
        zh: '**小结**\n\n[[chem_reaktion]]的特征：\n\n<ul><li>**物质转化：**由反应物生成具有新性质的新物质（硫化亚铁没有磁性）。</li><li>**能量转化：**[[exotherm]]反应放出能量（这里的几个反应都是）。[[endotherm]]反应需要持续吸收能量，例如用电流分解水。</li><li>很多反应需要先“启动”（[[aktivierungsenergie]]）。</li></ul>熔化、凝固以及糖溶于水都不是化学反应：物质还是原来的物质。在[[stoffgemisch]]中各物质保留自己的性质。',
        en: '**Summary**\n\nSigns of a [[chem_reaktion]]:\n\n<ul><li>**Change of substance:** new substances with new properties form from the starting substances (iron sulfide is not magnetic).</li><li>**Change of energy:** [[exotherm]] reactions release energy (all the ones here). [[endotherm]] ones need energy all the time, e.g. splitting water with an electric current.</li><li>Many reactions have to be started first ([[aktivierungsenergie]]).</li></ul>Melting, freezing and dissolving sugar in water are not reactions: the substance stays the same. In a [[stoffgemisch]] the substances keep their properties.'
      }
    }
  ]
});
