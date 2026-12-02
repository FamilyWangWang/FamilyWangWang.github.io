/* E-A02 · Leiter und Isolatoren / 导体与绝缘体 / Conductors and insulators */
Lab.lesson({
  id: 'E-A02',
  requires: ['sims/network.js', { src: 'sims/network3d.js', module: true }],
  sim: () => Sims.network3d({ topo: 'series', c1: 'l6', c2: 'cu', U: 6, ri: 0.5 }),
  steps: [
    {
      type: 'explain',
      sim: { topo: 'series', topos: ['series'], c1: 'l6', c2: 'cu', comps: ['l6', 'cu', 'fe', 'graph', 'salt', 'plast', 'wood', 'glass', 'rubber'], U: 6, ri: 0.5, vAt: 'src', power: false, showFuse: false, fuse: 0,
        cols: ['circ', 'I'], records: [], locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Leitet jeder Stoff den elektrischen Strom? Das prüfen wir mit einer **Prüfstrecke**: Eine Lampe (Halter 1) und ein Prüfgegenstand (Halter 2) sind in einen Stromkreis mit 6 V geschaltet. Leitet der Gegenstand, ist der Kreis geschlossen und die Lampe leuchtet. Das Amperemeter zeigt außerdem, wie viel Strom fließt.\n\nIm Moment steckt ein Kupferdraht in Halter 2.',
        zh: '是不是每种物质都能导电？我们用一个**检测电路**来检验：一个灯泡（支架 1）和一个待测物体（支架 2）串联在 6 V 的电路中。如果物体能导电，电路就是闭合的，灯泡就会亮。电流表还能显示电流有多大。\n\n现在支架 2 上是一根铜丝。',
        en: 'Does every substance conduct electric current? We test it with a **test circuit**: a bulb (holder 1) and a test object (holder 2) are in a 6 V circuit. If the object conducts, the circuit is closed and the bulb lights up. The ammeter also shows how much current flows.\n\nAt the moment a copper wire sits in holder 2.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'U', 'vAt'] },
      text: {
        de: 'Setze nacheinander alle Gegenstände in Halter 2 ein: **Kupfer, Eisen, Bleistiftmine, Salzwasser, Kunststoff, Holz, Glas, Gummi**. Trage für jeden die Messwerte ein.',
        zh: '依次把所有物体放到支架 2 上：**铜丝、铁钉、铅笔芯、盐水、塑料、木头、玻璃、橡胶**。每个都记录数据。',
        en: 'Put all the objects into holder 2 one after the other: **copper, iron, pencil lead, salt water, plastic, wood, glass, rubber**. Record the values for each.'
      },
      goal: s => ['cu', 'fe', 'graph', 'salt', 'plast', 'wood', 'glass', 'rubber'].every(k => s.records.some(r => r.c2 === k)),
      done: {
        de: 'Kupfer und Eisen: Die Lampe leuchtet hell, fast 0,5 A. Bleistiftmine (Graphit): Die Lampe glimmt nur, 0,22 A. Salzwasser: Die Lampe bleibt dunkel – aber das Amperemeter zeigt 30 mA, ein kleiner Strom fließt! Kunststoff, Holz, Glas und Gummi: **0 mA**.',
        zh: '铜和铁：灯泡很亮，电流接近 0.5 A。铅笔芯（石墨）：灯泡只发出微光，0.22 A。盐水：灯泡不亮——但电流表显示 30 mA，有一点电流！塑料、木头、玻璃和橡胶：**0 mA**。',
        en: 'Copper and iron: the bulb shines brightly, almost 0.5 A. Pencil lead (graphite): the bulb only glows, 0.22 A. Salt water: the bulb stays dark – but the ammeter shows 30 mA, a small current flows! Plastic, wood, glass and rubber: **0 mA**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'c1', 'U', 'vAt', 'record'] },
      text: {
        de: 'Stoffe, die den Strom gut leiten, heißen [[leiter]]. Dazu gehören alle **Metalle** (Kupfer, Eisen, Aluminium, Gold …) und Graphit.\n\nStoffe, die den Strom (fast) nicht leiten, heißen Isolatoren (Einzahl: [[isolator]]): Kunststoff, Gummi, Glas, Porzellan, trockenes Holz, Luft.\n\nDazwischen gibt es **schlechte Leiter** wie Salzwasser oder feuchte Erde. Auch der menschliche Körper leitet – deshalb ist die Steckdose so gefährlich.',
        zh: '能很好地导电的物质叫做[[leiter]]。所有**金属**（铜、铁、铝、金……）和石墨都是导体。\n\n（几乎）不导电的物质叫做[[isolator]]：塑料、橡胶、玻璃、陶瓷、干木头、空气。\n\n还有介于两者之间的**不良导体**，例如盐水和潮湿的泥土。人体也能导电——所以插座才这么危险。',
        en: 'Substances that conduct the current well are called conductors (one [[leiter]], many conductors). They include all **metals** (copper, iron, aluminium, gold …) and graphite.\n\nSubstances that (almost) do not conduct are called insulators (one [[isolator]], many insulators): plastic, rubber, glass, porcelain, dry wood, air.\n\nIn between there are **poor conductors** such as salt water or damp soil. The human body conducts too – that is why the mains socket is so dangerous.'
      }
    },
    {
      type: 'predict',
      sim: { c2: 'cu', locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Ein Kabel besteht aus Kupferdrähten in einer Kunststoffhülle. Warum?',
        zh: '一根电线由铜丝和外面的塑料皮组成。为什么这样做？',
        en: 'A cable consists of copper wires in a plastic sheath. Why?'
      },
      options: [
        { de: 'Das Kupfer leitet den Strom, der Kunststoff schützt uns davor.', zh: '铜丝导电，塑料皮保护我们不触电。', en: 'The copper carries the current, the plastic protects us from it.' },
        { de: 'Der Kunststoff leitet den Strom besser.', zh: '塑料导电更好。', en: 'The plastic conducts better.' },
        { de: 'Nur damit es schöner aussieht.', zh: '只是为了好看。', en: 'Just to look nicer.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'c1', 'U', 'vAt'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[leiter]]: Metalle und Graphit leiten den Strom gut.</li><li>Isolatoren ([[isolator]]): Kunststoff, Gummi, Glas, Porzellan, trockenes Holz, Luft leiten (fast) nicht.</li><li>Schlechte Leiter: Salzwasser, feuchte Erde, der menschliche Körper.</li><li>Kabel: innen Leiter (Kupfer), außen Isolator (Kunststoff). Beschädigte Kabel nie anfassen!</li></ul>',
        zh: '**小结**\n\n<ul><li>[[leiter]]：金属和石墨能很好地导电。</li><li>[[isolator]]：塑料、橡胶、玻璃、陶瓷、干木头、空气（几乎）不导电。</li><li>不良导体：盐水、潮湿的泥土、人体。</li><li>电线：里面是导体（铜），外面是绝缘体（塑料）。绝对不要碰破损的电线！</li></ul>',
        en: '**Summary**\n\n<ul><li>Conductors ([[leiter]]): metals and graphite conduct the current well.</li><li>Insulators ([[isolator]]): plastic, rubber, glass, porcelain, dry wood and air (almost) do not conduct.</li><li>Poor conductors: salt water, damp soil, the human body.</li><li>Cables: conductor inside (copper), insulator outside (plastic). Never touch damaged cables!</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Stoff ist ein guter Leiter?', zh: '哪种物质是良导体？', en: 'Which substance is a good conductor?' },
          options: [{ de: 'Aluminium', zh: '铝', en: 'Aluminium' }, { de: 'Porzellan', zh: '陶瓷', en: 'Porcelain' }, { de: 'Gummi', zh: '橡胶', en: 'Rubber' }],
          answer: 0,
          explain: { de: 'Metalle wie Aluminium, Kupfer und Eisen leiten den Strom gut. Porzellan und Gummi sind Isolatoren – deshalb nimmt man sie zum Isolieren von Leitungen.', zh: '铝、铜、铁等金属是良好的导体。陶瓷和橡胶是绝缘体——所以用它们来做导线的绝缘层。', en: 'Metals such as aluminium, copper and iron conduct current well. Porcelain and rubber are insulators – that is why they are used to insulate wires.' }
        },
        {
          q: { de: 'Warum haben Schraubenzieher für Elektriker Griffe aus Kunststoff?', zh: '为什么电工用的螺丝刀手柄是塑料的？', en: 'Why do electricians\' screwdrivers have plastic handles?' },
          options: [{ de: 'Kunststoff ist ein Isolator und schützt die Hand.', zh: '塑料是绝缘体，可以保护手。', en: 'Plastic is an insulator and protects the hand.' }, { de: 'Kunststoff ist leichter.', zh: '塑料更轻。', en: 'Plastic is lighter.' }, { de: 'Kunststoff leitet besser.', zh: '塑料导电更好。', en: 'Plastic conducts better.' }],
          answer: 0,
          explain: { de: 'Kunststoff ist ein Isolator: Selbst wenn die Metallspitze ein spannungsführendes Teil berührt, fließt kein Strom durch den Griff in die Hand.', zh: '塑料是绝缘体：即使金属头碰到了带电的部件，也不会有电流经过手柄流到手上。', en: 'Plastic is an insulator: even if the metal tip touches a live part, no current flows through the handle into the hand.' }
        },
        {
          q: { de: 'Die Lampe der Prüfstrecke bleibt dunkel. Heißt das sicher, dass gar kein Strom fließt?', zh: '检测电路中的灯泡不亮。这是否一定说明没有电流？', en: 'The test circuit\'s bulb stays dark. Does that certainly mean no current flows at all?' },
          options: [{ de: 'Nein – ein kleiner Strom (wie bei Salzwasser) reicht nur nicht zum Leuchten.', zh: '不一定——电流很小时（例如盐水）灯泡也不会亮。', en: 'No – a small current (as with salt water) is just not enough to light it.' }, { de: 'Ja, immer.', zh: '是的，一定没有电流。', en: 'Yes, always.' }],
          answer: 0,
          explain: { de: 'Eine Lampe braucht einen gewissen Strom, um zu leuchten. Bei Salzwasser blieb sie dunkel, aber das Amperemeter zeigte 30 mA. Ein schlechter Leiter lässt also durchaus Strom fließen – nur zu wenig für die Lampe.', zh: '灯泡需要一定大小的电流才能发光。接入盐水时灯泡不亮，但电流表显示 30 mA。所以不良导体中确实有电流——只是太小，不足以让灯泡发光。', en: 'A lamp needs a certain current to light up. With salt water it stayed dark, but the ammeter showed 30 mA. So a poor conductor does let current flow – just too little for the lamp.' }
        }
      ]
    }
  ]
});
