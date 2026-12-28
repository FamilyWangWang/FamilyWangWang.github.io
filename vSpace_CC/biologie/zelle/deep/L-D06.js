/* L-D06 · Wissen: Atmungskette */
Lab.deep({
  id: 'L-D06',
  lead: {
    de: 'Die [[atmungskette|Atmungskette]] ist der letzte Schritt beim Abbau der Nahrung. Elektronen wandern über vier Proteinkomplexe zum Sauerstoff, und mit ihrer Energie werden Protonen gepumpt. Das Gefälle treibt die ATP-Synthase an. So entstehen rund neun Zehntel des [[atp|ATP]] in einer Zelle, die genug Sauerstoff hat.',
    zh: '[[atmungskette]]是分解食物的最后一步。电子经过四个蛋白复合体走向氧气，它们的能量用来泵质子，质子梯度再推动 ATP 合酶。在氧气充足的细胞里，大约十分之九的 [[atp]] 就是这样产生的。',
    en: 'The [[atmungskette]] is the last step in the breakdown of food. Electrons travel through four protein complexes to oxygen, and their energy is used to pump protons. The gradient drives the ATP synthase. About nine tenths of the [[atp|ATP]] in a cell with enough oxygen are made in this way.'
  },
  seen: {
    de: 'Gepumpte Protonen und ATP je Elektronenpaar:\n\n<table><tr><th>Start</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>Summe</th><th>ATP</th></tr><tr><td>NADH</td><td>4</td><td>–</td><td>4</td><td>2</td><td>10</td><td>2,5</td></tr><tr><td>FADH₂</td><td>–</td><td>0</td><td>4</td><td>2</td><td>6</td><td>1,5</td></tr></table>\n\nStörungen (Modellwerte, normaler Sauerstoffverbrauch = 100):\n\n<table><tr><th>Zustand</th><th>Sauerstoff</th><th>Energie im ATP</th><th>Wärme</th></tr><tr><td>ungestört</td><td>100</td><td>40</td><td>60</td></tr><tr><td>Blausäure</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Entkoppler</td><td>250</td><td>4</td><td>246</td></tr><tr><td>ATP-Synthase verstopft</td><td>20</td><td>0</td><td>20</td></tr></table>',
    zh: '每对电子泵出的质子和生成的 ATP：\n\n<table><tr><th>起点</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>合计</th><th>ATP</th></tr><tr><td>NADH</td><td>4</td><td>–</td><td>4</td><td>2</td><td>10</td><td>2.5</td></tr><tr><td>FADH₂</td><td>–</td><td>0</td><td>4</td><td>2</td><td>6</td><td>1.5</td></tr></table>\n\n各种干扰（模型值，正常耗氧量 = 100）：\n\n<table><tr><th>状态</th><th>氧气</th><th>ATP 中的能量</th><th>热</th></tr><tr><td>正常</td><td>100</td><td>40</td><td>60</td></tr><tr><td>氰化物</td><td>0</td><td>0</td><td>0</td></tr><tr><td>解偶联剂</td><td>250</td><td>4</td><td>246</td></tr><tr><td>ATP 合酶被堵</td><td>20</td><td>0</td><td>20</td></tr></table>',
    en: 'Protons pumped and ATP per electron pair:\n\n<table><tr><th>start</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>sum</th><th>ATP</th></tr><tr><td>NADH</td><td>4</td><td>–</td><td>4</td><td>2</td><td>10</td><td>2.5</td></tr><tr><td>FADH₂</td><td>–</td><td>0</td><td>4</td><td>2</td><td>6</td><td>1.5</td></tr></table>\n\nDisturbances (model values, normal oxygen use = 100):\n\n<table><tr><th>state</th><th>oxygen</th><th>energy in ATP</th><th>heat</th></tr><tr><td>undisturbed</td><td>100</td><td>40</td><td>60</td></tr><tr><td>cyanide</td><td>0</td><td>0</td><td>0</td></tr><tr><td>uncoupler</td><td>250</td><td>4</td><td>246</td></tr><tr><td>ATP synthase plugged</td><td>20</td><td>0</td><td>20</td></tr></table>'
  },
  why: {
    de: '**Warum so viele Schritte?** Reagieren Wasserstoff und Sauerstoff direkt, knallt es, und die ganze Energie wird auf einen Schlag zu Wärme. In der Atmungskette fallen die Elektronen eine Treppe hinunter. Jede große Stufe gibt gerade genug ab, um einige Protonen zu pumpen. So bleibt ein Teil der Energie nutzbar.\n\n**Warum ist Sauerstoff so wichtig?** Er zieht Elektronen von allen Stoffen in der Kette am stärksten an. Fehlt er, kann Komplex IV seine Elektronen nicht loswerden. Dann stauen sie sich bis zum Anfang zurück, und auch NADH kann nichts mehr abgeben. Nach wenigen Minuten ohne Sauerstoff sterben Nervenzellen im Gehirn.\n\n**Wie werden aus Elektronen Protonenpumpen?** Nimmt ein Komplex ein Elektron auf, ändert er seine Form ein wenig. Dadurch öffnet sich ein Weg für Protonen, einmal auf der inneren und einmal auf der äußeren Seite. Komplex III nutzt einen anderen Trick: Ein kleiner Bote, das Ubichinon, holt Protonen auf einer Seite ab und lässt sie auf der anderen los.\n\n**Woher weiß die Kette, wie viel sie arbeiten soll?** Vom Gefälle selbst. Braucht die Zelle wenig ATP, stehen die Synthasen fast still. Die Protonen stauen sich, und gegen diesen Druck pumpen die Komplexe langsamer. Läufst du los, sinkt der Druck, und die Kette beschleunigt sofort.\n\n**Was geschieht in braunem Fett?** Dort sitzt das Protein Thermogenin in der Membran. Es lässt Protonen zurück, ohne dass ATP entsteht. Die Kette läuft auf Hochtouren, und fast alles wird Wärme. Braun ist dieses Fett, weil es so viele [[mitochondrien|Mitochondrien]] mit eisenhaltigen Proteinen enthält.\n\n**Wer kam auf die Idee?** Peter Mitchell behauptete 1961, dass nur ein Protonengefälle die Kette mit dem ATP verbindet. Viele Fachleute suchten damals einen unbekannten Zwischenstoff und lachten ihn aus. Dann stellte man in kleinen Bläschen künstlich ein Gefälle her, und es entstand ATP ganz ohne Kette. 1978 erhielt Mitchell den Nobelpreis.\n\n**Wie viel ATP bringt ein Traubenzucker?** Beim vollständigen Abbau entstehen 10 NADH und 2 FADH₂, dazu 4 ATP auf direktem Weg. Das ergibt 10 · 2,5 + 2 · 1,5 + 4 = 32 ATP. In vielen Zellen sind es nur 30, weil der Transport ins Mitochondrium etwas kostet. Ältere Bücher nennen 38. Damals rechnete man mit 3 und 2 ATP je Träger.\n\n**Und ohne Sauerstoff?** Dann bleibt nur die Gärung. Sie liefert 2 ATP je Traubenzucker und macht aus dem Rest Milchsäure oder Alkohol. Beim Sprint nutzen Muskeln diesen Weg zusätzlich, weil er sehr schnell ist. Auf Dauer reicht er nicht: Er holt nur ein Sechzehntel des ATP aus derselben Menge Zucker.\n\n**Warum hat das Mitochondrium zwei Membranen?** Seine Vorfahren waren frei lebende Bakterien, die vor rund zwei Milliarden Jahren in eine größere Zelle gerieten. Die innere Membran ist ihre alte Zellhaut, in der schon damals eine Atmungskette saß. Heute ist sie in viele Falten gelegt. So passen Tausende Ketten nebeneinander.',
    zh: '**为什么要这么多步骤？** 氢气和氧气直接反应会爆炸，全部能量一下子变成热。在呼吸链里，电子像下楼梯一样逐级下降，每个大台阶放出的能量刚好够泵几个质子，于是一部分能量保持可用。\n\n**氧气为什么这么重要？** 在整条链中，它吸引电子的能力最强。没有氧气，复合体 IV 就无法把电子交出去，电子一直堵到起点，NADH 也交不出电子了。缺氧几分钟，大脑里的神经细胞就会死亡。\n\n**电子怎样带动质子泵？** 复合体接收电子时，形状会稍微改变，于是为质子打开一条通道，先朝内侧，再朝外侧。复合体 III 用另一种办法：一个小信使泛醌在一侧带上质子，到另一侧放下。\n\n**呼吸链怎么知道该干多少活？** 靠梯度本身。细胞需要的 ATP 少时，合酶几乎不动，质子越积越多，复合体顶着这股压力泵得就慢。你一跑起来，压力下降，呼吸链立刻加速。\n\n**棕色脂肪里发生什么？** 那里的膜上有一种叫产热蛋白的蛋白质，它让质子流回去而不生成 ATP。呼吸链全速运转，能量几乎都变成热。这种脂肪呈棕色，是因为含有大量[[mitochondrien]]，其中有含铁的蛋白质。\n\n**是谁想到的？** 1961 年，彼得·米切尔提出：把呼吸链和 ATP 联系起来的只是质子梯度。当时许多专家在寻找一种未知的中间物质，嘲笑他。后来人们在小囊泡里人工造出梯度，没有呼吸链也生成了 ATP。1978 年米切尔获得诺贝尔奖。\n\n**一个葡萄糖能产生多少 ATP？** 完全分解产生 10 个 NADH 和 2 个 FADH₂，另有 4 个 ATP 直接生成。合计 10 · 2.5 + 2 · 1.5 + 4 = 32 个 ATP。许多细胞只有 30 个，因为运进线粒体要花一些能量。旧书上写 38 个，那时按每个载体 3 个和 2 个 ATP 计算。\n\n**没有氧气呢？** 那就只剩发酵。每个葡萄糖只产生 2 个 ATP，其余变成乳酸或酒精。冲刺时肌肉也会同时用这条路，因为它非常快。但长期靠它不够：同样多的糖，只能得到十六分之一的 ATP。\n\n**线粒体为什么有两层膜？** 它的祖先是独立生活的细菌，大约二十亿年前进入了一个更大的细胞。内膜就是当年细菌的细胞膜，那时上面已经有呼吸链了。如今内膜折出许多褶皱，能并排放下成千上万条呼吸链。',
    en: '**Why so many steps?** If hydrogen and oxygen react directly there is a bang, and all the energy becomes heat at one stroke. In the respiratory chain the electrons fall down a staircase. Every large step gives off just enough to pump a few protons. So part of the energy stays usable.\n\n**Why is oxygen so important?** Of all the substances in the chain it attracts electrons most strongly. If it is missing, complex IV cannot get rid of its electrons. Then they pile up back to the beginning, and NADH cannot hand over anything either. After a few minutes without oxygen nerve cells in the brain die.\n\n**How do electrons drive proton pumps?** When a complex takes up an electron, it changes its shape a little. This opens a way for protons, once on the inner and once on the outer side. Complex III uses another trick: a small messenger, ubiquinone, picks up protons on one side and lets go of them on the other.\n\n**How does the chain know how hard to work?** From the gradient itself. If the cell needs little ATP, the synthases almost stand still. The protons pile up, and against this pressure the complexes pump more slowly. When you start to run, the pressure drops, and the chain speeds up at once.\n\n**What happens in brown fat?** There the protein thermogenin sits in the membrane. It lets protons back without any ATP being made. The chain runs at full speed, and almost everything becomes heat. This fat is brown because it contains so many [[mitochondrien|mitochondria]] with proteins containing iron.\n\n**Who had the idea?** In 1961 Peter Mitchell claimed that only a proton gradient links the chain with the ATP. Many experts were looking for an unknown intermediate substance at the time and laughed at him. Then a gradient was made artificially in small vesicles, and ATP was formed without any chain. In 1978 Mitchell received the Nobel Prize.\n\n**How much ATP does one glucose yield?** Complete breakdown gives 10 NADH and 2 FADH₂, plus 4 ATP directly. That makes 10 · 2.5 + 2 · 1.5 + 4 = 32 ATP. In many cells it is only 30, because transport into the mitochondrion costs something. Older books say 38. At that time people reckoned with 3 and 2 ATP per carrier.\n\n**And without oxygen?** Then only fermentation is left. It yields 2 ATP per glucose and turns the rest into lactic acid or alcohol. In a sprint muscles use this path as well, because it is very fast. In the long run it is not enough: it gets only one sixteenth of the ATP out of the same amount of sugar.\n\n**Why does the mitochondrion have two membranes?** Its ancestors were free-living bacteria that got into a larger cell about two billion years ago. The inner membrane is their old cell membrane, in which a respiratory chain sat even then. Today it is laid in many folds. So thousands of chains fit side by side.'
  },
  formula: {
    intro: { de: 'Wie viel von der Energie des NADH steckt am Ende im ATP?', zh: 'NADH 的能量最后有多少进入 ATP？', en: 'How much of the energy of NADH ends up in ATP?' },
    eq: { de: 'η = n · ΔG(ATP) / (z · F · ΔE)', zh: 'η = n · ΔG(ATP) / (z · F · ΔE)', en: 'η = n · ΔG(ATP) / (z · F · ΔE)' },
    read: {
      de: 'Der Wirkungsgrad ist die Energie im gebildeten ATP, geteilt durch die Energie, die beim Weg der Elektronen zum Sauerstoff frei wird.',
      zh: '效率等于生成的 ATP 中的能量，除以电子走到氧气所释放的能量。',
      en: 'The efficiency is the energy in the ATP made, divided by the energy released on the electrons’ way to oxygen.'
    },
    symbols: [
      ['n', { de: 'ATP je NADH, hier 2,5', zh: '每个 NADH 生成的 ATP，这里是 2.5', en: 'ATP per NADH, here 2.5' }],
      [
        'ΔG(ATP)',
        {
          de: 'Energie für 1 mol ATP, unter Standardbedingungen 30,5 kJ',
          zh: '生成 1 mol ATP 的能量，标准条件下为 30.5 kJ',
          en: 'energy for 1 mol of ATP, 30.5 kJ under standard conditions'
        }
      ],
      ['z', { de: 'Zahl der Elektronen, hier 2', zh: '电子数，这里是 2', en: 'number of electrons, here 2' }],
      ['ΔE', { de: 'Spannung zwischen NADH und Sauerstoff, 1,14 V', zh: 'NADH 与氧气之间的电压，1.14 V', en: 'voltage between NADH and oxygen, 1.14 V' }]
    ],
    example: {
      de: '1. Frei werden 2 · 96 485 · 1,14 ≈ 220 000 J = 220 kJ je mol NADH.\n\n2. Im ATP stecken 2,5 · 30,5 ≈ 76 kJ.\n\n3. η = 76 / 220 ≈ 0,35, also 35 %.\n\nIn der lebenden Zelle ist ATP mehr wert, ungefähr 50 kJ je mol. Dann sind es sogar 57 %. Ein Automotor schafft etwa 35 bis 40 %.',
      zh: '1. 每摩尔 NADH 释放 2 · 96 485 · 1.14 ≈ 220 000 J = 220 kJ。\n\n2. ATP 中有 2.5 · 30.5 ≈ 76 kJ。\n\n3. η = 76 / 220 ≈ 0.35，即 35 %。\n\n在活细胞里，ATP 更“值钱”，每摩尔约 50 kJ，那样甚至达到 57 %。汽车发动机大约是 35 到 40 %。',
      en: '1. 2 · 96,485 · 1.14 ≈ 220,000 J = 220 kJ are released per mol of NADH.\n\n2. The ATP contains 2.5 · 30.5 ≈ 76 kJ.\n\n3. η = 76 / 220 ≈ 0.35, that is 35 %.\n\nIn the living cell ATP is worth more, about 50 kJ per mol. Then it is even 57 %. A car engine manages about 35 to 40 %.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der eingeatmete Sauerstoff wird als CO₂ ausgeatmet.“', zh: '“吸进的氧气变成 CO₂ 呼出。”', en: '"The oxygen we breathe in is breathed out as CO₂."' },
      fix: {
        de: 'Er wird zu Wasser. Das CO₂ entsteht vorher aus dem Kohlenstoff der Nahrung.',
        zh: '它变成了水。CO₂ 是在此之前由食物中的碳产生的。',
        en: 'It becomes water. The CO₂ is formed earlier from the carbon of the food.'
      }
    },
    {
      claim: { de: '„Atmen heißt: Luft holen, mehr nicht.“', zh: '“呼吸就是吸气和呼气。”', en: '"Breathing means drawing in air, nothing more."' },
      fix: {
        de: 'Die Lunge liefert nur an. Verbraucht wird der Sauerstoff in den Zellen, in der Zellatmung.',
        zh: '肺只负责运送，氧气是在细胞里消耗的，这叫细胞呼吸。',
        en: 'The lungs only deliver. The oxygen is used in the cells, in cellular respiration.'
      }
    },
    {
      claim: { de: '„Bei Blausäure fehlt der Sauerstoff im Blut.“', zh: '“氰化物中毒时血液里缺氧。”', en: '"With cyanide poisoning oxygen is missing in the blood."' },
      fix: {
        de: 'Im Blut ist genug davon. Die Zellen können ihn nur nicht mehr nutzen. Das Blut in den Venen bleibt deshalb sogar hellrot.',
        zh: '血液里的氧气足够，只是细胞无法利用。所以静脉血甚至保持鲜红。',
        en: 'There is enough of it in the blood. The cells just cannot use it any more. That is why the blood in the veins even stays bright red.'
      }
    },
    {
      claim: { de: '„Wärme aus der Atmungskette ist nur Verlust.“', zh: '“呼吸链产生的热只是浪费。”', en: '"Heat from the respiratory chain is only waste."' },
      fix: { de: 'Sie hält Säugetiere und Vögel auf ihrer Körpertemperatur.', zh: '它让哺乳动物和鸟类保持体温。', en: 'It keeps mammals and birds at their body temperature.' }
    }
  ],
  life: {
    de: '**Sport**: Ausdauertraining vermehrt die Mitochondrien in den Muskeln. Dann kann pro Minute mehr Sauerstoff verarbeitet werden, und man ermüdet später.\n\n**Dein Tagesumsatz**: In Ruhe verbraucht ein Erwachsener rund 360 Liter Sauerstoff am Tag. Das sind 15 mol und reicht für etwa 75 mol ATP. Das wären 38 kg! Vorrätig sind nur rund 50 g. Jedes ATP-Molekül wird also viele Hundert Mal am Tag neu geladen.\n\n**Brandrauch**: Brennt Schaumstoff, entsteht oft Blausäure. Feuerwehren haben deshalb ein Gegenmittel dabei, ein Vitamin-B12-ähnliches Molekül, das sie einfängt.\n\n**Aronstab**: Diese Pflanze heizt ihren Blütenkolben mit einer Kurzform der Atmungskette auf bis zu 40 °C. Der Duft verdunstet und lockt Fliegen an.',
    zh: '**运动**：耐力训练会增加肌肉里的线粒体，每分钟能处理更多氧气，人就不那么容易累。\n\n**你每天的周转量**：成年人安静时每天消耗约 360 升氧气，即 15 mol，能生成约 75 mol ATP，相当于 38 kg！而体内存量只有约 50 g。所以每个 ATP 分子每天要重新充电好几百次。\n\n**火灾烟雾**：泡沫塑料燃烧时常产生氰化氢。消防队因此备有解毒剂，那是一种类似维生素 B12 的分子，能把它捕获。\n\n**疆南星**：这种植物用一种简化的呼吸链，把花序加热到 40 °C，让气味散发出去，引来苍蝇。',
    en: '**Sport**: endurance training increases the number of mitochondria in the muscles. Then more oxygen can be processed per minute, and you tire later.\n\n**Your daily turnover**: at rest an adult uses about 360 litres of oxygen a day. That is 15 mol and enough for about 75 mol of ATP. This would be 38 kg! Only about 50 g are in stock. So every ATP molecule is recharged many hundred times a day.\n\n**Smoke from fires**: when foam burns, hydrogen cyanide is often formed. Fire brigades therefore carry an antidote, a molecule similar to vitamin B12, which catches it.\n\n**Arum**: this plant heats its flower spike to as much as 40 °C with a short form of the respiratory chain. The scent evaporates and attracts flies.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Zelle gibt 4 NADH und 2 FADH₂ an die Atmungskette ab. Wie viele Protonen werden gepumpt?',
        zh: '细胞向呼吸链交出 4 个 NADH 和 2 个 FADH₂。一共泵出多少质子？',
        en: 'A cell hands 4 NADH and 2 FADH₂ to the respiratory chain. How many protons are pumped?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '52', zh: '52', en: '52' }, { de: '13', zh: '13', en: '13' }],
      answer: 1,
      explain: { de: '4 · 10 + 2 · 6 = 52', zh: '4 · 10 + 2 · 6 = 52', en: '4 · 10 + 2 · 6 = 52' }
    },
    {
      q: {
        de: 'Ein Stoff verstopft die ATP-Synthase. Dann gibt man noch einen Entkoppler dazu. Was geschieht mit dem Sauerstoffverbrauch?',
        zh: '一种物质堵住了 ATP 合酶，再加入解偶联剂。耗氧量会怎样？',
        en: 'A substance plugs the ATP synthase. Then an uncoupler is added. What happens to the use of oxygen?'
      },
      options: [
        { de: 'Er bleibt niedrig.', zh: '仍然很低。', en: 'It stays low.' },
        { de: 'Er sinkt auf null.', zh: '降到零。', en: 'It falls to zero.' },
        { de: 'Er steigt stark an.', zh: '大幅上升。', en: 'It rises strongly.' }
      ],
      answer: 2,
      explain: {
        de: 'Die Protonen finden wieder einen Weg zurück, der Druck ist weg, und die Kette läuft schnell. ATP entsteht trotzdem nicht.',
        zh: '质子又有路可回，压力消失，呼吸链快速运转，但仍不产生 ATP。',
        en: 'The protons find a way back again, the pressure is gone, and the chain runs fast. Still no ATP is made.'
      }
    },
    {
      q: { de: 'Welcher Versuch stützte Mitchells Idee am besten?', zh: '哪个实验最有力地支持了米切尔的想法？', en: 'Which experiment supported Mitchell’s idea best?' },
      options: [
        {
          de: 'Ein künstliches Protonengefälle ließ in Bläschen ATP entstehen.',
          zh: '在囊泡中用人工质子梯度产生了 ATP。',
          en: 'An artificial proton gradient made ATP form in vesicles.'
        },
        { de: 'Mitochondrien verbrauchen Sauerstoff.', zh: '线粒体消耗氧气。', en: 'Mitochondria use oxygen.' },
        { de: 'ATP enthält Phosphor.', zh: 'ATP 含有磷。', en: 'ATP contains phosphorus.' }
      ],
      answer: 0,
      explain: {
        de: 'Ohne Kette und ohne Nahrung blieb nur das Gefälle als Antrieb übrig.',
        zh: '没有呼吸链，也没有食物，剩下的动力只有梯度。',
        en: 'Without the chain and without food only the gradient was left as the drive.'
      }
    }
  ],
  ledger: [
    { v: 10, calc: () => 4 + 4 + 2, note: undefined },
    { v: 2.5, calc: () => 10 / 4, note: undefined },
    { v: 1.5, calc: () => 6 / 4, note: undefined },
    { v: 246, calc: () => 250 - 4, note: undefined },
    { v: 32, calc: () => 10 * 2.5 + 2 * 1.5 + 4, note: undefined },
    { v: 220, calc: () => 2 * 96485 * 1.14 / 1000, note: 'rounded' },
    { v: 76, calc: () => 2.5 * 30.5, note: 'rounded' },
    { v: 0.35, calc: () => 76 / 220, note: 'rounded' },
    { v: 57, calc: () => 100 * 2.5 * 50 / 220, note: 'rounded' },
    { v: 15, calc: () => 360 / 24, note: undefined },
    { v: 75, calc: () => 15 * 5, note: undefined },
    { v: 38, calc: () => 75 * 0.507, note: 'rounded' },
    { v: 38, calc: () => 10 * 3 + 2 * 2 + 4, note: undefined },
    { v: 52, calc: () => 4 * 10 + 2 * 6, note: undefined },
    { v: 0.0625, calc: () => 2 / 32, note: 'text: ein Sechzehntel' }
  ]
});
