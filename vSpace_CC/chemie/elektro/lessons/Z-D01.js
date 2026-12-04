/* Z-D01 · Korrosion und Korrosionsschutz / 腐蚀与防腐 / Corrosion and corrosion protection */
Lab.lesson({
  id: 'Z-D01',
  requires: [{ src: 'sims/corr3d.js', module: true }],
  sim: () => Sims.corr3d({ obj: 'nail' }),
  steps: [
    {
      type: 'explain',
      sim: { obj: 'nail', done: false, reset: true, locked: ['obj', 'wait'] },
      text: {
        de: 'Rost zerstört jedes Jahr Brücken, Autos und Rohre im Wert von vielen Milliarden Euro. Eisen rostet nur, wenn Wasser **und** Sauerstoff da sind – Salz beschleunigt das. Rosten ist eine elektrochemische Reaktion: [[korrosion]].\n\nIn der Petrischale liegt ein Eisennagel in einem Gel aus Salzwasser mit **Ferroxyl-Indikator**. Er färbt sich an zwei Stellen:\n\n<ul><li>**blau**, wo Fe²⁺-Ionen entstehen – dort wird Eisen oxidiert,</li><li>**rosa**, wo OH⁻-Ionen entstehen – dort wird Sauerstoff reduziert.</li></ul>',
        zh: '每年铁锈都会毁坏价值数十亿欧元的桥梁、汽车和管道。铁只有在有水**和**氧气时才会生锈——盐会加快生锈。生锈是一种电化学反应：[[korrosion]]。\n\n培养皿里有一根铁钉，放在含有**铁氰化物指示剂（Ferroxyl 指示剂）**的盐水凝胶中。指示剂会在两种地方变色：\n\n<ul><li>生成 Fe²⁺ 离子的地方变成**蓝色**——那里的铁被氧化，</li><li>生成 OH⁻ 离子的地方变成**粉红色**——那里的氧气被还原。</li></ul>',
        en: 'Every year rust destroys bridges, cars and pipes worth many billions of euros. Iron only rusts when water **and** oxygen are present – salt speeds it up. Rusting is an electrochemical reaction: [[korrosion]].\n\nThe Petri dish holds an iron nail in a gel of salt water with **ferroxyl indicator**. It changes colour in two kinds of places:\n\n<ul><li>**blue** where Fe²⁺ ions form – iron is oxidised there,</li><li>**pink** where OH⁻ ions form – oxygen is reduced there.</li></ul>'
      }
    },
    {
      type: 'task',
      sim: { obj: 'nail', done: false, locked: ['obj'] },
      text: {
        de: 'Lass einen Tag vergehen und beobachte, wo sich das Gel färbt.',
        zh: '让一天的时间过去，观察凝胶在哪里变色。',
        en: 'Let one day pass and watch where the gel changes colour.'
      },
      goal: s => s.seen.includes('wait:nail'),
      done: {
        de: 'Blau an Kopf und Spitze, rosa am Schaft. Kopf und Spitze wurden bei der Herstellung stark verformt; dort gibt das Eisen leichter Elektronen ab. Ein und derselbe Nagel hat also eine Anode und eine Kathode – ein [[lokalelement]]:\n\n<ul><li>Anode (Kopf, Spitze): Fe → Fe²⁺ + 2 e⁻</li><li>Kathode (Schaft): O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</li></ul>Die Elektronen fließen im Metall, die Ionen wandern im Salzwasser. Fe²⁺ und OH⁻ bilden Eisenhydroxid, das mit weiterem Sauerstoff zu braunem Rost wird.',
        zh: '钉头和钉尖处呈蓝色，钉身处呈粉红色。钉头和钉尖在制造时发生了强烈的变形；那里的铁更容易失去电子。所以同一根铁钉上既有阳极又有阴极——形成了一个[[lokalelement]]：\n\n<ul><li>阳极（钉头、钉尖）：Fe → Fe²⁺ + 2 e⁻</li><li>阴极（钉身）：O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</li></ul>电子在金属中流动，离子在盐水中移动。Fe²⁺ 和 OH⁻ 生成氢氧化亚铁，再与氧气反应变成棕色的铁锈。',
        en: 'Blue at the head and tip, pink along the shaft. Head and tip were strongly deformed when the nail was made; the iron gives up electrons more easily there. So one and the same nail has an anode and a cathode – a [[lokalelement]]:\n\n<ul><li>anode (head, tip): Fe → Fe²⁺ + 2 e⁻</li><li>cathode (shaft): O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</li></ul>The electrons flow in the metal, the ions move in the salt water. Fe²⁺ and OH⁻ form iron hydroxide, which turns into brown rust with more oxygen.'
      }
    },
    {
      type: 'predict',
      sim: { obj: 'cu', done: false, locked: ['obj', 'wait'] },
      text: {
        de: 'Jetzt ist um die Mitte des Nagels ein Kupferdraht gewickelt. Was erwartest du nach einem Tag?',
        zh: '现在铁钉中间缠了一圈铜丝。你预计一天以后会怎样？',
        en: 'Now a copper wire is wound round the middle of the nail. What do you expect after one day?'
      },
      options: [
        { de: 'Das Eisen wird stärker angegriffen: viel Blau am Nagel, rosa am Kupfer.', zh: '铁被腐蚀得更厉害：铁钉周围有大片蓝色，铜周围呈粉红色。', en: 'The iron is attacked more: lots of blue at the nail, pink at the copper.' },
        { de: 'Das Kupfer schützt das Eisen: kein Blau mehr.', zh: '铜保护了铁：不再出现蓝色。', en: 'The copper protects the iron: no more blue.' },
        { de: 'Das Kupfer wird angegriffen, das Eisen nicht.', zh: '铜被腐蚀，铁没有。', en: 'The copper is attacked, the iron is not.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { obj: 'cu', done: false, locked: [] },
      text: {
        de: 'Prüfe es: Lass den Nagel mit Kupferdraht einen Tag liegen. Mache danach denselben Versuch mit einem Nagel, um den ein **Zinkstreifen** gewickelt ist.',
        zh: '验证一下：让缠着铜丝的铁钉放置一天。然后用缠着**锌条**的铁钉做同样的实验。',
        en: 'Check it: leave the nail with copper wire for one day. Then do the same test with a nail wrapped in a **zinc strip**.'
      },
      goal: s => s.seen.includes('wait:cu') && s.seen.includes('wait:zn'),
      done: {
        de: '**Kupfer** ist edler als Eisen. Im Lokalelement Eisen/Kupfer ist das Eisen die Anode – es korrodiert schneller als allein. Am Kupfer wird nur Sauerstoff reduziert.\n\n**Zink** ist unedler als Eisen. Jetzt ist das Zink die Anode und wird oxidiert (Zn → Zn²⁺ + 2 e⁻); das Eisen ist Kathode und bleibt verschont – kein Blau. Das Zink „opfert“ sich für das Eisen: eine [[opferanode]]. So schützt man Schiffsrümpfe, Rohrleitungen und Warmwasserboiler.',
        zh: '**铜**比铁更不活泼。在铁/铜局部电池中，铁是阳极——它比单独存在时腐蚀得更快。铜上只发生氧气的还原。\n\n**锌**比铁更活泼。现在锌是阳极并被氧化（Zn → Zn²⁺ + 2 e⁻）；铁是阴极，不受腐蚀——没有蓝色。锌为铁“牺牲”了自己：这就是[[opferanode]]。船体、管道和热水器就是用这种方法保护的。',
        en: '**Copper** is more noble than iron. In the iron/copper local cell iron is the anode – it corrodes faster than on its own. Only oxygen is reduced at the copper.\n\n**Zinc** is less noble than iron. Now zinc is the anode and is oxidised (Zn → Zn²⁺ + 2 e⁻); iron is the cathode and is spared – no blue. Zinc “sacrifices” itself for the iron: a [[opferanode]]. This is how ship hulls, pipelines and hot-water tanks are protected.'
      }
    },
    {
      type: 'predict',
      sim: { obj: 'sheetSn', done: false, locked: ['obj', 'wait'] },
      text: {
        de: 'Konservendosen bestehen aus verzinntem Eisenblech (Weißblech): Eisen mit einer dünnen Schicht Zinn. Zinn ist edler als Eisen. Was passiert, wenn die Zinnschicht einen Kratzer bekommt und Salzwasser daran kommt?',
        zh: '罐头盒是用镀锡铁板（马口铁）做的：铁表面有一层薄薄的锡。锡比铁更不活泼。如果锡层被划破，而且接触到盐水，会怎样？',
        en: 'Food cans are made of tin-plated iron sheet (tinplate): iron with a thin layer of tin. Tin is more noble than iron. What happens if the tin layer gets a scratch and salt water gets to it?'
      },
      options: [
        { de: 'Das Eisen im Kratzer rostet besonders schnell.', zh: '划痕处的铁锈蚀得特别快。', en: 'The iron in the scratch rusts particularly fast.' },
        { de: 'Das Zinn schützt das Eisen im Kratzer trotzdem.', zh: '锡仍然能保护划痕处的铁。', en: 'The tin still protects the iron in the scratch.' },
        { de: 'Das Zinn rostet anstelle des Eisens.', zh: '锡代替铁生锈。', en: 'The tin rusts instead of the iron.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { obj: 'sheetSn', done: false, locked: [] },
      text: {
        de: 'Teste das zerkratzte verzinnte Blech und das zerkratzte **verzinkte** Blech (mit Zink überzogen, z. B. Leitplanken, Gartenzäune).',
        zh: '检验有划痕的镀锡铁板和有划痕的**镀锌**铁板（表面镀了锌，例如公路护栏、花园栅栏）。',
        en: 'Test the scratched tin-plated sheet and the scratched **galvanised** sheet (coated with zinc, e.g. crash barriers, garden fences).'
      },
      goal: s => s.seen.includes('wait:sheetSn') && s.seen.includes('wait:sheetZn'),
      done: {
        de: 'Verzinnt: Blau im Kratzer. Das freiliegende Eisen ist die Anode, die große Zinnfläche die Kathode – eine kleine Anode neben einer großen Kathode korrodiert besonders schnell. Zinn schützt nur, solange die Schicht ganz ist.\n\nVerzinkt: Kein Blau. Das Zink um den Kratzer ist die Anode und wird angegriffen, das Eisen im Kratzer ist Kathode. Eine Zinkschicht schützt also auch dann noch, wenn sie beschädigt ist.',
        zh: '镀锡：划痕处呈蓝色。裸露的铁是阳极，大面积的锡是阴极——小阳极挨着大阴极，腐蚀得特别快。锡层只有在完好无损时才能起保护作用。\n\n镀锌：没有蓝色。划痕周围的锌是阳极，受到腐蚀；划痕处的铁是阴极。所以锌层即使被损坏，仍然能起保护作用。',
        en: 'Tin-plated: blue in the scratch. The exposed iron is the anode, the large tin surface the cathode – a small anode next to a large cathode corrodes particularly fast. Tin only protects as long as the layer is intact.\n\nGalvanised: no blue. The zinc around the scratch is the anode and is attacked, the iron in the scratch is the cathode. So a zinc layer still protects even when it is damaged.'
      }
    },
    {
      type: 'explain',
      sim: { obj: 'sheetZn', done: true, locked: [] },
      text: {
        de: 'Wege, Eisen vor Korrosion zu schützen:\n\n<ul><li>**Wasser und Sauerstoff fernhalten:** Lack, Öl, Kunststoff, Emaille.</li><li>**Überzug mit einem edleren Metall** (Zinn, Chrom, Nickel): schützt nur, solange er unbeschädigt ist.</li><li>**Überzug mit einem unedleren Metall** ([[verzinken]]): schützt auch bei Kratzern.</li><li>**Opferanode:** ein Block aus Zink oder Magnesium, leitend mit dem Eisen verbunden; er wird nach und nach verbraucht und muss ersetzt werden.</li><li>**Legieren:** Edelstahl mit Chrom und Nickel bildet eine dichte Oxidschicht.</li></ul>',
        zh: '保护铁不被腐蚀的方法：\n\n<ul><li>**隔绝水和氧气：**涂漆、涂油、包塑料、搪瓷。</li><li>**镀上一层更不活泼的金属**（锡、铬、镍）：只有在镀层完好时才有保护作用。</li><li>**镀上一层更活泼的金属**（[[verzinken]]）：即使有划痕也能起保护作用。</li><li>**牺牲阳极：**一块与铁导电相连的锌块或镁块；它会逐渐被消耗，需要定期更换。</li><li>**制成合金：**含铬和镍的不锈钢会形成一层致密的氧化膜。</li></ul>',
        en: 'Ways to protect iron from corrosion:\n\n<ul><li>**Keep water and oxygen away:** paint, oil, plastic, enamel.</li><li>**Coating with a more noble metal** (tin, chromium, nickel): only protects as long as it is undamaged.</li><li>**Coating with a less noble metal** ([[verzinken]]): protects even when scratched.</li><li>**Sacrificial anode:** a block of zinc or magnesium connected to the iron; it is used up bit by bit and has to be replaced.</li><li>**Alloying:** stainless steel with chromium and nickel forms a dense oxide layer.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was zeigt die Blaufärbung des Ferroxyl-Indikators an?', zh: '铁氰化物指示剂变蓝表示什么？', en: 'What does the blue colour of the ferroxyl indicator show?' },
          options: [{ de: 'Dort entstehen Fe²⁺-Ionen – Eisen wird oxidiert.', zh: '那里生成 Fe²⁺ 离子——铁被氧化。', en: 'Fe²⁺ ions form there – iron is oxidised.' }, { de: 'Dort entstehen OH⁻-Ionen.', zh: '那里生成 OH⁻ 离子。', en: 'OH⁻ ions form there.' }, { de: 'Dort ist besonders viel Salz.', zh: '那里的盐特别多。', en: 'There is a lot of salt there.' }],
          answer: 0,
          explain: { de: 'Blau = Fe²⁺ = Anode. Rosa zeigt die OH⁻-Ionen an der Kathode.', zh: '蓝色 = Fe²⁺ = 阳极。粉红色表示阴极上的 OH⁻ 离子。', en: 'Blue = Fe²⁺ = anode. Pink shows the OH⁻ ions at the cathode.' }
        },
        {
          q: { de: 'Welches Metall eignet sich als Opferanode für einen Stahltank?', zh: '哪种金属适合作为钢罐的牺牲阳极？', en: 'Which metal is suitable as a sacrificial anode for a steel tank?' },
          options: [{ de: 'Kupfer', zh: '铜', en: 'copper' }, { de: 'Magnesium', zh: '镁', en: 'magnesium' }, { de: 'Silber', zh: '银', en: 'silver' }],
          answer: 1,
          explain: { de: 'Die Opferanode muss unedler sein als Eisen, damit sie statt des Eisens oxidiert wird. Magnesium steht weit links in der Redoxreihe.', zh: '牺牲阳极必须比铁更活泼，这样它才会代替铁被氧化。镁在氧化还原顺序中排在很靠左的位置。', en: 'The sacrificial anode must be less noble than iron so that it is oxidised instead of the iron. Magnesium stands far left in the redox series.' }
        },
        {
          q: { de: 'Warum rostet eine zerkratzte Konservendose am Kratzer schneller als ein unbeschichtetes Eisenblech?', zh: '为什么有划痕的罐头盒在划痕处比没有镀层的铁板锈得更快？', en: 'Why does a scratched food can rust faster at the scratch than an uncoated iron sheet?' },
          options: [{ de: 'Eisen und das edlere Zinn bilden ein Lokalelement, in dem das Eisen die Anode ist.', zh: '铁和更不活泼的锡组成局部电池，铁在其中是阳极。', en: 'Iron and the more noble tin form a local cell in which iron is the anode.' }, { de: 'Zinn ist giftig für Eisen.', zh: '锡对铁有毒。', en: 'Tin is poisonous to iron.' }, { de: 'Zinn zieht Wasser an.', zh: '锡能吸水。', en: 'Tin attracts water.' }],
          answer: 0,
          explain: { de: 'Das Zinn wirkt als große Kathode; der ganze Elektronenstrom kommt aus dem kleinen Stück Eisen im Kratzer.', zh: '锡相当于一个大阴极；全部电子流都来自划痕处那一小块铁。', en: 'The tin acts as a large cathode; the whole electron current comes from the small piece of iron in the scratch.' }
        },
        {
          q: { de: 'Welche Reaktion läuft bei der Sauerstoffkorrosion an der Kathode ab?', zh: '在吸氧腐蚀中，阴极上发生什么反应？', en: 'Which reaction takes place at the cathode in oxygen corrosion?' },
          options: [{ de: 'Fe → Fe²⁺ + 2 e⁻', zh: 'Fe → Fe²⁺ + 2 e⁻', en: 'Fe → Fe²⁺ + 2 e⁻' }, { de: 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻', zh: 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻', en: 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻' }, { de: 'Fe²⁺ + 2 e⁻ → Fe', zh: 'Fe²⁺ + 2 e⁻ → Fe', en: 'Fe²⁺ + 2 e⁻ → Fe' }],
          answer: 1,
          explain: { de: 'An der Kathode wird Sauerstoff reduziert; die entstehenden OH⁻-Ionen färben den Indikator rosa.', zh: '阴极上氧气被还原；生成的 OH⁻ 离子使指示剂变成粉红色。', en: 'Oxygen is reduced at the cathode; the OH⁻ ions formed turn the indicator pink.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { obj: 'zn', done: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[korrosion]] von Eisen ist eine Redoxreaktion in einem [[lokalelement]]: Anode Fe → Fe²⁺ + 2 e⁻, Kathode O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻.</li><li>Ein edleres Metall in Kontakt mit Eisen beschleunigt die Korrosion des Eisens (Kupferdraht, zerkratztes Weißblech).</li><li>Ein unedleres Metall schützt das Eisen, weil es selbst die Anode wird: [[opferanode]], [[verzinken]].</li></ul>',
        zh: '**小结**\n\n<ul><li>铁的[[korrosion]]是在[[lokalelement]]中进行的氧化还原反应：阳极 Fe → Fe²⁺ + 2 e⁻，阴极 O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻。</li><li>与铁接触的更不活泼的金属会加快铁的腐蚀（铜丝、有划痕的马口铁）。</li><li>更活泼的金属能保护铁，因为它自己成为阳极：[[opferanode]]、[[verzinken]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[korrosion]] of iron is a redox reaction in a [[lokalelement]]: anode Fe → Fe²⁺ + 2 e⁻, cathode O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻.</li><li>A more noble metal in contact with iron speeds up the corrosion of the iron (copper wire, scratched tinplate).</li><li>A less noble metal protects the iron because it becomes the anode itself: [[opferanode]], [[verzinken]].</li></ul>'
      }
    }
  ]
});
