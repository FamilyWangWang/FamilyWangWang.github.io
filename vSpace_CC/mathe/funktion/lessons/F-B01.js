/* F-B01 · Füllgraphen / 注水图像 / Filling graphs */
Lab.lesson({
  id: 'F-B01',
  requires: [{ src: 'sims/vessel3d.js', module: true }],
  sim: () => Sims.vessel3d({ vessel: 'cyl' }),
  steps: [
    {
      type: 'explain',
      sim: { vessel: 'cyl', t: 0, hide: false, reset: true, locked: ['vessel', 't'] },
      text: {
        de: 'Aus dem Hahn fließt Wasser gleichmäßig in ein Gefäß – in jeder Sekunde gleich viel. Die Füllhöhe h hängt von der Zeit t ab: Zu jedem Zeitpunkt gehört genau eine Höhe. h ist eine [[funktion]] der Zeit.\n\nUnten wird der **Füllgraph** gezeichnet: waagrecht die Zeit, senkrecht die Höhe.',
        zh: '水从水龙头均匀地流进容器——每秒流进的水一样多。水位 h 取决于时间 t：每个时刻对应唯一一个高度。h 是时间的[[funktion]]。\n\n下面画出**注水图像**：横轴是时间，纵轴是水位。',
        en: 'Water runs evenly from the tap into a vessel – the same amount every second. The water level h depends on the time t: every moment has exactly one height. h is a [[funktion]] of time.\n\nBelow, the **filling graph** is drawn: time across, height up.'
      }
    },
    {
      type: 'task',
      sim: { vessel: 'cyl', t: 0, hide: false, locked: ['vessel'] },
      text: {
        de: 'Fülle den Zylinder.',
        zh: '给圆柱注水。',
        en: 'Fill the cylinder.'
      },
      goal: s => s.seen.includes('cyl'),
      done: {
        de: 'Im Zylinder ist jede Schicht gleich groß. Also steigt das Wasser in jeder Sekunde um gleich viel: Der Graph ist eine **gerade Linie** – h wächst gleichmäßig mit t.',
        zh: '圆柱里每一层都一样大。所以水位每秒升高的量相同：图像是一条**直线**——h 随 t 均匀增长。',
        en: 'In the cylinder every layer is the same size. So the water rises by the same amount every second: the graph is a **straight line** – h grows evenly with t.'
      }
    },
    {
      type: 'predict',
      sim: { vessel: 'glass', t: 0, hide: true, locked: ['vessel', 't'] },
      text: {
        de: 'Jetzt das Spitzglas: unten eng, oben weit. Wie sieht sein Füllgraph aus?',
        zh: '现在换成尖底杯：下面窄，上面宽。它的注水图像是什么样的？',
        en: 'Now the cone glass: narrow at the bottom, wide at the top. What does its filling graph look like?'
      },
      options: [
        { de: 'Erst steil, dann immer flacher – das Wasser steigt anfangs schnell, später langsam.', zh: '先陡后缓——水位开始升得快，后来越来越慢。', en: 'Steep at first, then flatter and flatter – the water rises fast at first, later slowly.' },
        { de: 'Erst flach, dann immer steiler.', zh: '先缓后陡。', en: 'Flat at first, then steeper and steeper.' },
        { de: 'Eine gerade Linie wie beim Zylinder.', zh: '和圆柱一样是一条直线。', en: 'A straight line as with the cylinder.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { vessel: 'glass', t: 0, hide: false, locked: [] },
      text: {
        de: 'Fülle das Spitzglas und den Erlenmeyerkolben (unten weit, oben ein enger Hals).',
        zh: '给尖底杯和锥形瓶（下面宽，上面一个细颈）注水。',
        en: 'Fill the cone glass and the Erlenmeyer flask (wide at the bottom, a narrow neck at the top).'
      },
      goal: s => s.seen.includes('glass') && s.seen.includes('erl'),
      done: {
        de: 'Je weiter das Gefäß an der Wasseroberfläche ist, desto mehr Wasser braucht ein Zentimeter Höhe – desto **flacher** wird der Graph. Beim Spitzglas wird er immer flacher, beim Erlenmeyerkolben immer steiler; im zylindrischen Hals ist er wieder gerade (und sehr steil).',
        zh: '水面处容器越宽，升高 1 cm 需要的水就越多——图像就越**平缓**。尖底杯的图像越来越平缓，锥形瓶的越来越陡；到了圆柱形的瓶颈又变成直线（而且很陡）。',
        en: 'The wider the vessel at the water surface, the more water one centimetre of height needs – the **flatter** the graph. For the cone glass it gets flatter and flatter, for the Erlenmeyer flask steeper and steeper; in the cylindrical neck it is straight again (and very steep).'
      }
    },
    {
      type: 'predict',
      sim: { vessel: 'bulb', t: 0, hide: true, locked: ['vessel', 't'] },
      text: {
        de: 'Der Rundkolben: unten eine Kugel, oben ein enger Hals. Wie steigt das Wasser?',
        zh: '圆底烧瓶：下面是一个球，上面一个细颈。水位怎样上升？',
        en: 'The round flask: a sphere at the bottom, a narrow neck on top. How does the water rise?'
      },
      options: [
        { de: 'Schnell – dann langsamer (Mitte der Kugel) – dann wieder schneller und im Hals gleichmäßig schnell.', zh: '快——然后变慢（球的中间）——然后又变快，到瓶颈里匀速而且很快。', en: 'Fast – then slower (middle of the sphere) – then faster again, and in the neck evenly fast.' },
        { de: 'Langsam – dann schneller – dann wieder langsamer.', zh: '慢——然后变快——然后又变慢。', en: 'Slowly – then faster – then slower again.' },
        { de: 'Immer gleich schnell.', zh: '始终一样快。', en: 'Always equally fast.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { vessel: 'bulb', t: 0, hide: false, locked: [] },
      text: {
        de: 'Fülle den Rundkolben und das Stufengefäß. Vergleiche mit den Graphen von vorher (gestrichelt).',
        zh: '给圆底烧瓶和阶梯容器注水。和前面的图像（虚线）比较。',
        en: 'Fill the round flask and the step vessel. Compare with the earlier graphs (dashed).'
      },
      goal: s => s.seen.includes('bulb') && s.seen.includes('step'),
      done: {
        de: 'Beim Rundkolben wird der Graph erst flacher, in der Mitte der Kugel ist er am flachsten, dann wird er wieder steiler – eine S-förmige Kurve, im Hals gerade. Beim Stufengefäß besteht er aus zwei geraden Stücken mit einem **Knick**: genau dort, wo das Gefäß plötzlich enger wird.',
        zh: '圆底烧瓶的图像先变缓，在球的中间最平，然后又变陡——一条 S 形曲线，到瓶颈变成直线。阶梯容器的图像由两段直线组成，中间有一个**折点**：正好在容器突然变窄的地方。',
        en: 'For the round flask the graph first gets flatter, is flattest at the middle of the sphere, then steeper again – an S-shaped curve, straight in the neck. For the step vessel it consists of two straight pieces with a **kink**: exactly where the vessel suddenly gets narrower.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Füllgraph ist eine einzige gerade Linie. Welches Gefäß kann es sein?', zh: '一个注水图像是一整条直线。可能是哪种容器？', en: 'A filling graph is one single straight line. Which vessel can it be?' },
          options: [{ de: 'Ein Gefäß, das überall gleich weit ist (z. B. Zylinder oder Prisma)', zh: '处处一样宽的容器（例如圆柱或棱柱）', en: 'A vessel that is equally wide everywhere (e.g. cylinder or prism)' }, { de: 'Ein Trichter', zh: '漏斗', en: 'A funnel' }, { de: 'Eine Kugel', zh: '球形容器', en: 'A sphere' }],
          answer: 0,
          explain: { de: 'Nur wenn jede Schicht gleich viel Wasser fasst, steigt der Spiegel gleichmäßig.', zh: '只有每一层装的水一样多，水位才会均匀上升。', en: 'Only if every layer holds the same amount of water does the level rise evenly.' }
        },
        {
          q: { de: 'Eine Vase wird nach oben immer weiter. Wie verläuft ihr Füllgraph?', zh: '一个花瓶越往上越宽。它的注水图像怎样？', en: 'A vase gets wider and wider towards the top. How does its filling graph run?' },
          options: [{ de: 'immer steiler', zh: '越来越陡', en: 'steeper and steeper' }, { de: 'immer flacher', zh: '越来越平缓', en: 'flatter and flatter' }, { de: 'gerade', zh: '直线', en: 'straight' }],
          answer: 1,
          explain: { de: 'Oben braucht jeder Zentimeter mehr Wasser – der Spiegel steigt langsamer, der Graph wird flacher.', zh: '越往上，每升高 1 cm 需要的水越多——水位升得越慢，图像越平缓。', en: 'Higher up each centimetre needs more water – the level rises more slowly, the graph gets flatter.' }
        },
        {
          q: { de: 'Wo ist ein Füllgraph am steilsten?', zh: '注水图像在哪里最陡？', en: 'Where is a filling graph steepest?' },
          options: [{ de: 'Wo das Gefäß am weitesten ist', zh: '容器最宽的地方', en: 'Where the vessel is widest' }, { de: 'Wo das Gefäß am engsten ist', zh: '容器最窄的地方', en: 'Where the vessel is narrowest' }, { de: 'Immer ganz oben', zh: '总是在最上面', en: 'Always at the very top' }],
          answer: 1,
          explain: { de: 'Wo der Querschnitt klein ist, reicht wenig Wasser für viel Höhe – der Spiegel steigt am schnellsten.', zh: '横截面小的地方，一点水就能升高很多——水位上升最快。', en: 'Where the cross-section is small, little water gives a lot of height – the level rises fastest.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { vessel: 'bulb', t: 30, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die Füllhöhe ist eine [[funktion]] der Zeit; der Füllgraph zeigt sie.</li><li>Gleich weites Gefäß → gerade Linie.</li><li>Wird das Gefäß weiter, wird der Graph flacher; wird es enger, steiler.</li><li>Ein plötzlicher Sprung in der Breite gibt einen Knick.</li></ul>',
        zh: '**小结**\n\n<ul><li>水位是时间的[[funktion]]；注水图像把它画出来。</li><li>处处一样宽的容器 → 直线。</li><li>容器变宽，图像变平缓；变窄，图像变陡。</li><li>宽度突然变化，图像就出现折点。</li></ul>',
        en: '**Summary**\n\n<ul><li>The water level is a [[funktion]] of time; the filling graph shows it.</li><li>Equally wide vessel → straight line.</li><li>Where the vessel gets wider, the graph gets flatter; where it gets narrower, steeper.</li><li>A sudden jump in width gives a kink.</li></ul>'
      }
    }
  ]
});
