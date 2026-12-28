/* L-D05 · Wissen: Lichtreaktion */
Lab.deep({
  id: 'L-D05',
  lead: {
    de: 'In den [[thylakoid|Thylakoiden]] der Chloroplasten hebt Licht Elektronen zweimal auf ein höheres Energieniveau. Auf dem Weg vom Wasser zum NADP⁺ entstehen Sauerstoff, NADPH und ein Protonengefälle, das die Bildung von [[atp|ATP]] antreibt. Ohne diese Reaktion gäbe es kaum Sauerstoff in der Luft.',
    zh: '在叶绿体的[[thylakoid]]中，光两次把电子提升到更高的能级。电子从水走到 NADP⁺，途中产生氧气、NADPH 和推动 [[atp]] 合成的质子梯度。没有这个反应，空气中几乎不会有氧气。',
    en: 'In the [[thylakoid|thylakoids]] of the chloroplasts light lifts electrons to a higher energy level twice. On the way from water to NADP⁺ oxygen, NADPH and a proton gradient are produced, and the gradient drives the making of [[atp|ATP]]. Without this reaction there would be hardly any oxygen in the air.'
  },
  seen: {
    de: 'Der Weg eines Elektrons und die Spannung an jeder Station (je negativer, desto energiereicher ist das Elektron):\n\n<table><tr><th>Station</th><th>Spannung</th><th>Was geschieht</th></tr><tr><td>Wasser</td><td>+0,82 V</td><td>gibt das Elektron ab, Sauerstoff entsteht</td></tr><tr><td>Photosystem II</td><td>+1,2 V → −0,7 V</td><td>erstes Licht</td></tr><tr><td>Cytochrom-Komplex</td><td>+0,3 V</td><td>pumpt Protonen nach innen</td></tr><tr><td>Photosystem I</td><td>+0,45 V → −1,3 V</td><td>zweites Licht</td></tr><tr><td>NADP⁺</td><td>−0,32 V</td><td>nimmt das Elektron auf, NADPH entsteht</td></tr></table>\n\nIm Lampenversuch ergab A allein 40, B allein 5, beide zusammen 65 statt 45. Das sind Modellwerte, der Effekt selbst ist gemessen.',
    zh: '一个电子的路线，以及每一站的电势（越负，电子能量越高）：\n\n<table><tr><th>站点</th><th>电势</th><th>发生什么</th></tr><tr><td>水</td><td>+0.82 V</td><td>交出电子，生成氧气</td></tr><tr><td>光系统 II</td><td>+1.2 V → −0.7 V</td><td>第一次光照</td></tr><tr><td>细胞色素复合体</td><td>+0.3 V</td><td>把质子泵到内侧</td></tr><tr><td>光系统 I</td><td>+0.45 V → −1.3 V</td><td>第二次光照</td></tr><tr><td>NADP⁺</td><td>−0.32 V</td><td>接收电子，生成 NADPH</td></tr></table>\n\n灯光实验中，单独 A 为 40，单独 B 为 5，两灯一起是 65 而不是 45。这些是模型值，但效应本身是实测到的。',
    en: 'The path of an electron and the voltage at each station (the more negative, the richer in energy the electron is):\n\n<table><tr><th>station</th><th>voltage</th><th>what happens</th></tr><tr><td>water</td><td>+0.82 V</td><td>gives off the electron, oxygen is formed</td></tr><tr><td>photosystem II</td><td>+1.2 V → −0.7 V</td><td>first light</td></tr><tr><td>cytochrome complex</td><td>+0.3 V</td><td>pumps protons inwards</td></tr><tr><td>photosystem I</td><td>+0.45 V → −1.3 V</td><td>second light</td></tr><tr><td>NADP⁺</td><td>−0.32 V</td><td>takes up the electron, NADPH is formed</td></tr></table>\n\nIn the lamp experiment A alone gave 40, B alone 5, both together 65 instead of 45. These are model values, the effect itself has been measured.'
  },
  why: {
    de: '**Warum braucht es zweimal Licht?** Ein Elektron muss von +0,82 V am Wasser bis −0,32 V am NADP⁺ gehoben werden. Rechnerisch würde ein rotes Photon mit rund 1,8 eV dafür genügen. Aber ein Teil der Energie geht bei jedem Schritt verloren, und unterwegs soll noch ein Protonengefälle entstehen. Mit zwei Stufen ist genug für beides da.\n\n**Was macht das Chlorophyll?** In jedem [[photosystem|Photosystem]] fangen über hundert Farbstoffmoleküle das Licht ein. Sie geben die Energie von Molekül zu Molekül weiter, bis sie bei einem besonderen Chlorophyllpaar in der Mitte ankommt. Nur dieses Paar gibt tatsächlich ein Elektron ab. Die übrigen wirken wie ein Trichter.\n\n**Wie wird Wasser gespalten?** Photosystem II holt sich sein Elektron mit großer Kraft zurück. Neben ihm sitzt ein winziger Haufen aus vier Manganatomen und einem Calciumatom. Er sammelt vier Lücken nacheinander und nimmt dann zwei Wassermolekülen auf einmal vier Elektronen ab. Übrig bleiben ein Molekül O₂ und vier Protonen.\n\n**Wozu dienen die Protonen?** Sie sammeln sich im Innenraum des Thylakoids. Vier stammen aus dem Wasser, acht weitere pumpt der Cytochrom-Komplex hinein, gerechnet je O₂. Das Innere wird sauer, etwa pH 5, außen herrscht pH 8. Durch die ATP-Synthase strömen die Protonen zurück und drehen dabei ihren Rotor.\n\n**Reicht das ATP?** Für den nächsten Teil, den Calvin-Zyklus, braucht die Pflanze 3 ATP auf 2 NADPH. Der beschriebene Weg liefert aber nur rund 2,6 ATP auf 2 NADPH. Die Lücke schließt ein Umweg: Photosystem I kann seine Elektronen zum Cytochrom-Komplex zurückschicken. Dann laufen sie im Kreis, es entsteht nur ATP und kein NADPH.\n\n**Warum leuchtet ein Blatt?** Etwa ein bis zwei Prozent des aufgenommenen Lichts gibt das Chlorophyll als dunkelrotes Leuchten ab. Ist der Weg der Elektronen blockiert, wird es mehr. Mit bloßem Auge sieht man das nicht, weil das übrige Licht viel heller ist. Eine Lösung aus Spinatblättern leuchtet unter einer UV-Lampe deutlich rot.\n\n**Woher weiß man, dass der Sauerstoff aus dem Wasser stammt?** Samuel Ruben und Martin Kamen gaben Algen 1941 Wasser mit dem schweren Isotop ¹⁸O. Der Sauerstoff in den Blasen war genauso schwer. Markierten sie stattdessen das CO₂, blieb er gewöhnlich.\n\n**Was, wenn es zu viel Licht gibt?** In der Mittagssonne nimmt ein Blatt oft mehr Energie auf, als der Calvin-Zyklus verbrauchen kann. Dann stauen sich die Elektronen, und es entstehen aggressive Sauerstoffverbindungen. Pflanzen schützen sich: Sie wandeln einen Teil der Energie schon in den Farbstoffen in Wärme um. Ein Protein im Photosystem II geht trotzdem ständig kaputt. Bei starkem Licht wird es etwa jede halbe Stunde ausgetauscht.\n\n**Seit wann gibt es das?** Die ersten Lebewesen, die Wasser spalten konnten, waren Cyanobakterien vor mehr als 2,4 Milliarden Jahren. Ihr Abfallstoff Sauerstoff veränderte die ganze Erde. Eisen im Meer rostete, und später bildete sich die Ozonschicht.',
    zh: '**为什么需要两次光照？** 电子要从水的 +0.82 V 提升到 NADP⁺ 的 −0.32 V。按计算，一个约 1.8 eV 的红光光子就够了。但每一步都会损失一部分能量，而且途中还要建立质子梯度。分两级，两件事才都够用。\n\n**叶绿素做什么？** 每个[[photosystem]]里有一百多个色素分子捕捉光。它们把能量一个传一个，直到中心一对特殊的叶绿素。只有这一对真正交出电子，其余的像一个漏斗。\n\n**水是怎样分解的？** 光系统 II 会用很强的力量把电子补回来。它旁边有一小团原子：四个锰和一个钙。它先后积累四个空位，然后一次从两个水分子取走四个电子，剩下一个 O₂ 分子和四个质子。\n\n**质子有什么用？** 它们聚集在类囊体内腔。按每个 O₂ 计算，四个来自水，另外八个由细胞色素复合体泵入。内部变酸，pH 约为 5，外面是 pH 8。质子经 ATP 合酶流回去，带动它的转子。\n\n**ATP 够用吗？** 下一阶段卡尔文循环每用 2 个 NADPH 需要 3 个 ATP，而上面这条路每 2 个 NADPH 只提供约 2.6 个 ATP。缺口靠一条回路来补：光系统 I 可以把电子送回细胞色素复合体。电子于是绕圈走，只产生 ATP，不产生 NADPH。\n\n**叶子为什么会发光？** 叶绿素把吸收的光的百分之一到二以暗红色荧光放出。电子的路被堵时，荧光会增强。肉眼看不出来，因为其他光亮得多。但菠菜叶的提取液在紫外灯下会明显发红光。\n\n**怎么知道氧气来自水？** 1941 年，塞缪尔·鲁宾和马丁·卡门给藻类含重同位素 ¹⁸O 的水，气泡里的氧气也同样重。如果改为标记 CO₂，氧气就是普通的。\n\n**光太强怎么办？** 正午的阳光下，叶子吸收的能量常常超过卡尔文循环能用掉的。电子堵塞，就会产生有破坏性的氧化物。植物会自我保护：在色素里就把一部分能量变成热。即便如此，光系统 II 里有一种蛋白质还是不断损坏，强光下大约每半小时就要更换一次。\n\n**这个反应有多久了？** 最早能分解水的生物是 24 亿多年前的蓝细菌。它们的“废物”氧气改变了整个地球：海里的铁生了锈，后来又形成了臭氧层。',
    en: '**Why is light needed twice?** An electron has to be lifted from +0.82 V at the water to −0.32 V at NADP⁺. By calculation one red photon with about 1.8 eV would be enough. But part of the energy is lost at every step, and a proton gradient is to be built on the way as well. With two stages there is enough for both.\n\n**What does the chlorophyll do?** In every [[photosystem]] more than a hundred pigment molecules catch the light. They pass the energy from molecule to molecule until it reaches a special pair of chlorophylls in the middle. Only this pair really gives off an electron. The others act like a funnel.\n\n**How is water split?** Photosystem II pulls its electron back with great force. Next to it sits a tiny cluster of four manganese atoms and one calcium atom. It collects four gaps one after the other and then takes four electrons from two water molecules at once. One molecule of O₂ and four protons are left.\n\n**What are the protons for?** They collect in the inner space of the thylakoid. Four come from the water, eight more are pumped in by the cytochrome complex, counted per O₂. The inside becomes acidic, about pH 5, outside it is pH 8. The protons flow back through the ATP synthase and turn its rotor.\n\n**Is there enough ATP?** For the next part, the Calvin cycle, the plant needs 3 ATP for every 2 NADPH. But the path described supplies only about 2.6 ATP for 2 NADPH. A detour closes the gap: photosystem I can send its electrons back to the cytochrome complex. Then they run in a circle, and only ATP is made, no NADPH.\n\n**Why does a leaf glow?** The chlorophyll gives off about one to two per cent of the absorbed light as a dark red glow. If the path of the electrons is blocked, it becomes more. You cannot see this with the naked eye because the other light is much brighter. A solution made from spinach leaves glows clearly red under a UV lamp.\n\n**How do we know that the oxygen comes from the water?** In 1941 Samuel Ruben and Martin Kamen gave algae water with the heavy isotope ¹⁸O. The oxygen in the bubbles was just as heavy. When they labelled the CO₂ instead, it stayed ordinary.\n\n**What if there is too much light?** In the midday sun a leaf often takes in more energy than the Calvin cycle can use. Then the electrons pile up, and aggressive oxygen compounds are formed. Plants protect themselves: they turn part of the energy into heat already in the pigments. Even so, one protein in photosystem II keeps breaking. In strong light it is replaced about every half hour.\n\n**How long has this existed?** The first living things able to split water were cyanobacteria more than 2.4 billion years ago. Their waste product oxygen changed the whole Earth. Iron in the sea rusted, and later the ozone layer formed.'
  },
  formula: {
    intro: { de: 'Wie viel Energie steckt im NADPH?', zh: 'NADPH 中储存了多少能量？', en: 'How much energy is stored in NADPH?' },
    eq: { de: 'ΔG = z · F · ΔE', zh: 'ΔG = z · F · ΔE', en: 'ΔG = z · F · ΔE' },
    read: {
      de: 'Die gespeicherte Energie ist die Zahl der Elektronen mal der Faraday-Konstante mal der überwundenen Spannung.',
      zh: '储存的能量等于电子数乘以法拉第常数再乘以所克服的电压。',
      en: 'The energy stored is the number of electrons times the Faraday constant times the voltage overcome.'
    },
    symbols: [
      ['z', { de: 'Zahl der Elektronen, hier 2 je NADPH', zh: '电子数，每个 NADPH 为 2', en: 'number of electrons, here 2 per NADPH' }],
      ['F', { de: 'Faraday-Konstante, 96 485 C/mol', zh: '法拉第常数，96 485 C/mol', en: 'Faraday constant, 96,485 C/mol' }],
      ['ΔE', { de: 'Unterschied der Spannungen zwischen Start und Ziel', zh: '起点与终点的电势差', en: 'difference of the voltages between start and goal' }]
    ],
    example: {
      de: 'Vom Wasser (+0,82 V) bis zum NADP⁺ (−0,32 V), für 1 mol NADPH:\n\n1. ΔE = 0,82 V + 0,32 V = 1,14 V\n\n2. ΔG = 2 · 96 485 · 1,14 ≈ 220 000 J = 220 kJ\n\n3. Dafür braucht es 4 mol Photonen, denn jedes der 2 Elektronen wird zweimal angehoben. Rotes Licht mit 680 nm liefert 176 kJ je mol, zusammen 704 kJ.\n\nIm NADPH landen also rund 31 % der Lichtenergie. Dazu kommt noch das ATP.',
      zh: '从水（+0.82 V）到 NADP⁺（−0.32 V），生成 1 mol NADPH：\n\n1. ΔE = 0.82 V + 0.32 V = 1.14 V\n\n2. ΔG = 2 · 96 485 · 1.14 ≈ 220 000 J = 220 kJ\n\n3. 需要 4 mol 光子，因为 2 个电子各被提升两次。680 nm 的红光每摩尔提供 176 kJ，一共 704 kJ。\n\n所以大约 31 % 的光能存进了 NADPH，另外还有 ATP。',
      en: 'From water (+0.82 V) to NADP⁺ (−0.32 V), for 1 mol of NADPH:\n\n1. ΔE = 0.82 V + 0.32 V = 1.14 V\n\n2. ΔG = 2 · 96,485 · 1.14 ≈ 220,000 J = 220 kJ\n\n3. This takes 4 mol of photons, because each of the 2 electrons is lifted twice. Red light of 680 nm supplies 176 kJ per mol, together 704 kJ.\n\nSo about 31 % of the light energy ends up in the NADPH. The ATP comes on top.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Pflanzen machen aus CO₂ Sauerstoff.“', zh: '“植物把 CO₂ 变成氧气。”', en: '"Plants turn CO₂ into oxygen."' },
      fix: {
        de: 'Der Sauerstoff kommt aus dem Wasser. Aus dem CO₂ wird später Zucker.',
        zh: '氧气来自水，CO₂ 之后变成糖。',
        en: 'The oxygen comes from the water. The CO₂ becomes sugar later.'
      }
    },
    {
      claim: { de: '„Photosystem I kommt zuerst.“', zh: '“光系统 I 在前。”', en: '"Photosystem I comes first."' },
      fix: { de: 'Die Nummern folgen der Entdeckung. Der Weg beginnt bei II.', zh: '编号按发现的先后，路线从 II 开始。', en: 'The numbers follow the discovery. The path begins at II.' }
    },
    {
      claim: { de: '„Das Licht liefert die Elektronen.“', zh: '“电子是光提供的。”', en: '"The light supplies the electrons."' },
      fix: {
        de: 'Licht liefert nur Energie. Die Elektronen stammen aus dem Wasser.',
        zh: '光只提供能量，电子来自水。',
        en: 'Light supplies only energy. The electrons come from the water.'
      }
    },
    {
      claim: { de: '„Pflanzen atmen nicht.“', zh: '“植物不呼吸。”', en: '"Plants do not breathe."' },
      fix: {
        de: 'Auch Pflanzenzellen haben Mitochondrien und verbrauchen Sauerstoff, Tag und Nacht. Am Tag erzeugen sie nur viel mehr, als sie verbrauchen.',
        zh: '植物细胞也有线粒体，日夜都消耗氧气。只是白天产生的远多于消耗的。',
        en: 'Plant cells have mitochondria too and use oxygen day and night. By day they simply produce far more than they use.'
      }
    }
  ],
  life: {
    de: '**Unkrautmittel**: Einige Mittel wie Metribuzin im Kartoffelfeld blockieren den Ausgang von Photosystem II. Resistente Unkräuter haben dort oft nur einen einzigen Baustein im Protein verändert.\n\n**Satelliten**: Das schwache rote Leuchten der Pflanzen lässt sich aus dem Weltall messen. So erkennt man Dürre, bevor die Blätter braun werden.\n\n**Gewächshaus**: LED-Lampen strahlen dort oft rosa, weil Chlorophyll vor allem rotes und blaues Licht nutzt. Etwas dunkles Rot dazu steigert die Ausbeute, wie Emerson gezeigt hat.\n\n**Künstliche Blätter**: Forscher bauen Anlagen, die mit Sonnenlicht Wasser spalten und Wasserstoff liefern. Das Vorbild ist der Manganhaufen im Blatt.',
    zh: '**除草剂**：马铃薯田里用的嗪草酮等药剂会堵住光系统 II 的出口。有抗性的杂草，往往只改变了那里蛋白质的一个氨基酸。\n\n**卫星**：植物微弱的红色荧光可以从太空测到，叶子还没变黄就能发现干旱。\n\n**温室**：LED 灯常发粉红色光，因为叶绿素主要利用红光和蓝光。加一点深红光会提高产量，正如埃默森所示。\n\n**人造树叶**：研究人员在制造用阳光分解水、产生氢气的装置，榜样就是叶子里的那团锰原子。',
    en: '**Weed killers**: some agents such as metribuzin in potato fields block the exit of photosystem II. Resistant weeds have often changed just a single building block of the protein there.\n\n**Satellites**: the weak red glow of plants can be measured from space. In this way drought is noticed before the leaves turn brown.\n\n**Greenhouses**: LED lamps there often shine pink, because chlorophyll uses mainly red and blue light. A little dark red added raises the yield, as Emerson showed.\n\n**Artificial leaves**: researchers build devices that split water with sunlight and supply hydrogen. The model is the manganese cluster in the leaf.'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Photonen sind mindestens nötig, um ein Molekül O₂ freizusetzen, wenn dafür 4 Elektronen bis zum NADP⁺ wandern?',
        zh: '放出一个 O₂ 分子需要 4 个电子一直走到 NADP⁺，至少要多少个光子？',
        en: 'How many photons are needed at least to release one molecule of O₂ if 4 electrons travel all the way to NADP⁺ for this?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }, { de: '2', zh: '2', en: '2' }],
      answer: 1,
      explain: { de: 'Jedes der 4 Elektronen wird zweimal angehoben: 4 · 2 = 8.', zh: '4 个电子各被提升两次：4 · 2 = 8。', en: 'Each of the 4 electrons is lifted twice: 4 · 2 = 8.' }
    },
    {
      q: {
        de: 'Die Membran der Thylakoide wird für Protonen undicht. Was entsteht dann kaum noch?',
        zh: '类囊体膜对质子变得漏水。什么几乎不再生成？',
        en: 'The thylakoid membrane becomes leaky for protons. What is hardly made any more?'
      },
      options: [{ de: 'Sauerstoff', zh: '氧气', en: 'oxygen' }, { de: 'NADPH', zh: 'NADPH', en: 'NADPH' }, { de: 'ATP', zh: 'ATP', en: 'ATP' }],
      answer: 2,
      explain: {
        de: 'Ohne Gefälle steht die ATP-Synthase still. Der Weg der Elektronen läuft weiter.',
        zh: '没有梯度，ATP 合酶就停转，电子的路线则照常运行。',
        en: 'Without a gradient the ATP synthase stands still. The path of the electrons goes on.'
      }
    },
    {
      q: { de: 'Wozu schickt Photosystem I manchmal Elektronen im Kreis?', zh: '光系统 I 为什么有时让电子绕圈？', en: 'Why does photosystem I sometimes send electrons in a circle?' },
      options: [
        { de: 'um zusätzliches ATP zu gewinnen', zh: '为了多得到一些 ATP', en: 'to gain additional ATP' },
        { de: 'um mehr Sauerstoff abzugeben', zh: '为了放出更多氧气', en: 'to give off more oxygen' },
        { de: 'um Chlorophyll zu sparen', zh: '为了节省叶绿素', en: 'to save chlorophyll' }
      ],
      answer: 0,
      explain: { de: 'Der Calvin-Zyklus braucht mehr ATP als NADPH.', zh: '卡尔文循环需要的 ATP 比 NADPH 多。', en: 'The Calvin cycle needs more ATP than NADPH.' }
    }
  ],
  ledger: [
    { v: 1.14, calc: () => 0.82 + 0.32, note: undefined },
    { v: 220, calc: () => 2 * 96485 * 1.14 / 1000, note: 'rounded' },
    { v: 176, calc: () => 0.119627 / 680e-9 / 1000, note: 'rounded' },
    { v: 704, calc: () => 4 * 176, note: undefined },
    { v: 31, calc: () => 100 * 220 / 704, note: 'rounded' },
    { v: 2.6, calc: () => 12 / (14 / 3), note: 'rounded' },
    { v: 1.8, calc: () => 1239.84 / 680, note: 'rounded' },
    { v: 45, calc: () => 40 + 5, note: undefined },
    { v: 65, calc: () => Math.min(65, 95), note: undefined }
  ]
});
