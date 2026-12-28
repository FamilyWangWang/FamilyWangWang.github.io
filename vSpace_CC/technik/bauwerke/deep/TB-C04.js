/* TB-C04 · Wissen: Stahlbeton und Spannbeton */
Lab.deep({
  id: 'TB-C04',
  lead: {
    de: 'Kein Baustoff der Welt wird häufiger verwendet. Sein Geheimnis ist nicht, dass Beton oder Stahl so stark wären, sondern dass jeder die Schwäche des anderen ausgleicht.',
    zh: '世界上没有哪种建筑材料用得比它更多。秘密不在于混凝土或钢多么强，而在于它们互相弥补弱点。',
    en: 'No building material in the world is used more often. Its secret is not that concrete or steel are so strong but that each makes up for the weakness of the other.'
  },
  seen: {
    de: 'Balken 4 m lang, 20 cm breit, 30 cm hoch, Last in der Mitte:\n\n<table><tr><th>Balken</th><th>erste Risse</th><th>Bruch</th></tr><tr><td>ohne Stahl</td><td>etwa 9 kN</td><td>zugleich</td></tr><tr><td>Stahl oben</td><td>etwa 9 kN</td><td>zugleich</td></tr><tr><td>Stahl unten</td><td>etwa 9 kN</td><td>etwa 40 kN</td></tr><tr><td>Stahl unten, vorgespannt</td><td>etwa 39 kN</td><td>über 60 kN</td></tr></table>',
    zh: '梁长 4 m，宽 20 cm，高 30 cm，负载在中间：\n\n<table><tr><th>梁</th><th>开始出现裂纹</th><th>断裂</th></tr><tr><td>没有钢筋</td><td>约 9 kN</td><td>同时断裂</td></tr><tr><td>钢筋在上</td><td>约 9 kN</td><td>同时断裂</td></tr><tr><td>钢筋在下</td><td>约 9 kN</td><td>约 40 kN</td></tr><tr><td>钢筋在下，预应力</td><td>约 39 kN</td><td>超过 60 kN</td></tr></table>',
    en: 'Beam 4 m long, 20 cm wide, 30 cm high, load in the middle:\n\n<table><tr><th>beam</th><th>first cracks</th><th>failure</th></tr><tr><td>no steel</td><td>about 9 kN</td><td>at the same time</td></tr><tr><td>steel at the top</td><td>about 9 kN</td><td>at the same time</td></tr><tr><td>steel at the bottom</td><td>about 9 kN</td><td>about 40 kN</td></tr><tr><td>steel at the bottom, prestressed</td><td>about 39 kN</td><td>over 60 kN</td></tr></table>'
  },
  why: {
    de: '**Warum ist Beton beim Ziehen so schwach?** Beton besteht aus Kies und Sand, verklebt mit Zementstein. Darin gibt es immer winzige Risse und Poren. Drückt man, werden sie zugepresst. Zieht man, reißt der größte von ihnen weiter auf, und dann gibt es kein Halten mehr.\n\n**Warum reißt der Balken unten?** Er biegt sich durch wie ein Brett: Oben wird er kürzer, unten länger. Länger werden heißt gezogen werden. In der Mitte des Balkens ist die Biegung am größten, deshalb beginnt der Riss dort.\n\n**Was macht der Stahl unten?** Reißt der Beton, übernimmt der Stahl die ganze [[zugkraft|Zugkraft]]. Oben bleibt der Beton heil und übernimmt die [[druckkraft|Druckkraft]]. Beide Kräfte liegen etwa 23 cm auseinander und bilden zusammen das Drehmoment, das der Biegung widersteht.\n\n**Warum nützt Stahl oben nichts?** Dort wird gedrückt, und das kann der Beton schon allein. Unten fehlt weiterhin etwas, das zieht. In echten Balken liegt oben trotzdem etwas dünner Stahl, um den Korb beim Betonieren zusammenzuhalten.\n\n**Wieso rutscht der Stahl nicht heraus?** Die Stäbe haben schräge Rippen. An ihnen verzahnt sich der Beton. Außerdem biegt man die Enden oft zu Haken.\n\n**Warum lockert er sich nicht bei Hitze und Kälte?** Beide Stoffe dehnen sich pro Meter und Grad um etwa 0,01 mm aus. Das ist reiner Zufall, und ohne ihn gäbe es keinen [[stahlbeton|Stahlbeton]].\n\n**Warum rostet er nicht?** Zementstein ist stark basisch. Dadurch überzieht sich der Stahl mit einer hauchdünnen Schutzschicht. Mit den Jahren dringt aber Kohlendioxid aus der Luft ein und hebt diesen Schutz auf. Deshalb liegen mindestens 2 bis 5 cm Beton über dem Stahl.\n\n**Was passiert, wenn er doch rostet?** Rost braucht mehr Platz als Eisen und sprengt den Beton von innen ab. Streusalz beschleunigt das. Viele alte Brücken müssen deshalb erneuert werden.\n\n**Was ist die Idee beim [[spannbeton|Spannbeton]]?** Man benutzt die Stärke des Betons, um seine Schwäche zu verstecken. Der gespannte Stahl drückt den unteren Teil schon vorher zusammen. Die Last muss diesen Druck erst abbauen, bevor Zug entsteht.\n\n**Warum nimmt man dafür besonderen Stahl?** Beton schrumpft und kriecht mit der Zeit ein wenig, und der Stahl entspannt sich dabei. Gewöhnlicher Stahl hätte danach kaum noch Spannung. Hochfester Stahl lässt sich viel weiter dehnen und behält das meiste.\n\n**Warum warnt ein guter Balken vor dem Bruch?** Man legt absichtlich nicht zu viel Stahl ein. Dann beginnt bei Überlast der Stahl sich zu strecken, die Risse öffnen sich weit, und der Balken hängt sichtbar durch. Bei zu viel Stahl würde dagegen oben plötzlich der Beton zerplatzen.\n\n**Wer hat das erfunden?** Unter anderem ein Gärtner: Joseph Monier legte ab 1867 Drahtgeflecht in seine Blumenkübel, damit sie nicht mehr zersprangen.',
    zh: '**混凝土受拉为什么这么弱？** 混凝土是石子和沙，用水泥石粘在一起，里面总有细小的裂缝和孔洞。受压时，它们被压紧；受拉时，最大的那条就继续裂开，再也收不住。\n\n**梁为什么从下面裂？** 它像木板一样弯下去：上面变短，下面变长。变长就是受拉。梁的正中间弯得最厉害，所以裂缝从那里开始。\n\n**下面的钢筋起什么作用？** 混凝土裂开后，全部[[zugkraft|拉力]]由钢筋接手。上部的混凝土完好，承受[[druckkraft|压力]]。两个力相距约 23 cm，合起来形成抵抗弯曲的力矩。\n\n**钢筋放在上面为什么没用？** 那里受压，混凝土自己就能对付。下面仍然缺少能拉住的东西。实际的梁上部也放一些细钢筋，用来在浇筑时固定钢筋笼。\n\n**钢筋为什么不会滑出来？** 钢筋上有斜的凸肋，混凝土和它们咬合在一起。两端还常常弯成钩。\n\n**冷热变化时为什么不会松动？** 两种材料每米每升高一度都伸长约 0.01 mm。这纯属巧合，没有它就没有[[stahlbeton|钢筋混凝土]]。\n\n**钢筋为什么不生锈？** 水泥石是强碱性的，钢筋表面因此形成一层极薄的保护膜。但年深日久，空气中的二氧化碳会渗进来，破坏这层保护。所以钢筋外面至少要有 2 到 5 cm 的混凝土。\n\n**要是真的生锈了呢？** 铁锈比铁占地方，会从里面把混凝土撑裂。撒在路上的融雪盐会加快这个过程。许多旧桥因此不得不翻新。\n\n**[[spannbeton|预应力混凝土]]的想法是什么？** 用混凝土的长处来掩盖它的短处。张紧的钢筋事先把下部压紧。负载要先抵消这份压力，才会产生拉力。\n\n**为什么要用特殊的钢？** 混凝土会随时间略微收缩和徐变，钢筋也就松一些。普通钢筋到那时几乎没有张力了。高强钢能拉长得多，大部分张力都能保住。\n\n**好的梁为什么在断裂前会发出警告？** 设计时故意不放太多钢筋。这样超载时，钢筋先被拉长，裂缝张得很大，梁明显下垂。钢筋太多的话，上面的混凝土会突然压碎。\n\n**是谁发明的？** 其中一位是园丁：约瑟夫·莫尼埃从 1867 年起在花盆里放铁丝网，好让花盆不再开裂。',
    en: '**Why is concrete so weak when pulled?** Concrete consists of gravel and sand glued together with hardened cement. There are always tiny cracks and pores in it. If you push, they are pressed shut. If you pull, the largest of them tears further open, and then nothing holds any more.\n\n**Why does the beam tear at the bottom?** It bends like a board: at the top it becomes shorter, at the bottom longer. Becoming longer means being pulled. In the middle of the beam the bending is greatest, so the crack starts there.\n\n**What does the steel at the bottom do?** When the concrete tears, the steel takes over the whole [[zugkraft|pull]]. At the top the concrete stays intact and takes over the [[druckkraft|push]]. The two forces lie about 23 cm apart and together form the torque that resists the bending.\n\n**Why is steel at the top useless?** There it is pushed, and the concrete can already manage that alone. At the bottom something that pulls is still missing. In real beams there is some thin steel at the top all the same, to hold the cage together during casting.\n\n**Why does the steel not slip out?** The bars have slanting ribs. The concrete interlocks with them. Besides, the ends are often bent into hooks.\n\n**Why does it not come loose in heat and cold?** Both materials expand by about 0.01 mm per metre and degree. This is pure chance, and without it there would be no [[stahlbeton|reinforced concrete]].\n\n**Why does it not rust?** Hardened cement is strongly alkaline. This covers the steel with an extremely thin protective layer. Over the years, however, carbon dioxide from the air gets in and cancels this protection. That is why at least 2 to 5 cm of concrete lie over the steel.\n\n**What happens if it rusts all the same?** Rust needs more space than iron and bursts the concrete from inside. Road salt speeds this up. Many old bridges have to be renewed because of it.\n\n**What is the idea of [[spannbeton|prestressed concrete]]?** The strength of concrete is used to hide its weakness. The stretched steel pushes the lower part together beforehand. The load first has to use up this pressure before any pull arises.\n\n**Why is special steel used for it?** Concrete shrinks and creeps a little over time, and the steel relaxes as it does so. Ordinary steel would have hardly any tension left afterwards. High-strength steel can be stretched much further and keeps most of it.\n\n**Why does a good beam warn before it fails?** Not too much steel is put in on purpose. Then under overload the steel begins to stretch, the cracks open wide, and the beam sags visibly. With too much steel, on the other hand, the concrete at the top would suddenly burst.\n\n**Who invented this?** Among others a gardener: from 1867 Joseph Monier put wire mesh into his flower tubs so that they no longer cracked.'
  },
  formula: {
    intro: {
      de: 'Wie viel trägt der Balken, wenn der Stahl den Zug übernimmt?',
      zh: '拉力由钢筋承受时，梁能承重多少？',
      en: 'How much does the beam carry when the steel takes over the pull?'
    },
    eq: { de: 'M = Z · z', zh: 'M = Z · z', en: 'M = Z · z' },
    read: {
      de: 'Das Biegemoment, das der Balken aushält, ist die Zugkraft im Stahl mal ihr Abstand zur Druckkraft im Beton.',
      zh: '梁能承受的弯矩，等于钢筋的拉力乘以它到混凝土压力的距离。',
      en: 'The bending moment the beam withstands is the pull in the steel times its distance from the push in the concrete.'
    },
    symbols: [
      [
        'M',
        {
          de: 'Biegemoment, in kNm. Bei einer Last F in der Mitte ist M = F · L : 4',
          zh: '弯矩，单位 kNm。负载 F 在中间时，M = F · L : 4',
          en: 'bending moment, in kNm. With a load F in the middle M = F · L : 4'
        }
      ],
      ['Z', { de: 'größte Zugkraft im Stahl, in kN', zh: '钢筋的最大拉力，单位 kN', en: 'greatest pull in the steel, in kN' }],
      ['z', { de: 'Abstand der beiden Kräfte, in m', zh: '两个力之间的距离，单位 m', en: 'distance between the two forces, in m' }]
    ],
    example: {
      de: 'Der Balken aus dem Versuch: drei Stäbe mit 12 mm Durchmesser, L = 4 m, z = 0,234 m.\n\n1. Fläche eines Stabs: 3,14 · 6 · 6 = 113 mm², alle drei: 339 mm²\n\n2. Stahl hält 500 N pro mm²: 339 · 500 = 169 500 N, also rund 170 kN\n\n3. Moment: 170 · 0,234 = 39,8 kNm\n\n4. Last: F = 4 · M : L = 4 · 39,8 : 4 = 39,8 kN. Bei 40 kN bricht er',
      zh: '实验里的梁：三根直径 12 mm 的钢筋，L = 4 m，z = 0.234 m。\n\n1. 一根的截面积：3.14 · 6 · 6 = 113 mm²，三根共 339 mm²\n\n2. 钢每 mm² 能承受 500 N：339 · 500 = 169 500 N，约 170 kN\n\n3. 弯矩：170 · 0.234 = 39.8 kNm\n\n4. 负载：F = 4 · M : L = 4 · 39.8 : 4 = 39.8 kN。到 40 kN 就断',
      en: 'The beam from the experiment: three bars 12 mm in diameter, L = 4 m, z = 0.234 m.\n\n1. Area of one bar: 3.14 · 6 · 6 = 113 mm², all three: 339 mm²\n\n2. Steel withstands 500 N per mm²: 339 · 500 = 169,500 N, so about 170 kN\n\n3. Moment: 170 · 0.234 = 39.8 kNm\n\n4. Load: F = 4 · M : L = 4 · 39.8 : 4 = 39.8 kN. At 40 kN it breaks'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Stahl macht den Beton fester.“', zh: '“钢筋让混凝土变得更结实。”', en: '"The steel makes the concrete stronger."' },
      fix: {
        de: 'Der Beton bleibt, wie er ist, und reißt genauso früh. Der Stahl übernimmt nur seine Aufgabe, wo er versagt.',
        zh: '混凝土还是原来的样子，也一样早开裂。钢筋只是在它不行的地方接替它。',
        en: 'The concrete stays as it is and cracks just as early. The steel only takes over its task where it fails.'
      }
    },
    {
      claim: { de: '„Stahl gehört immer nach unten.“', zh: '“钢筋总是放在下面。”', en: '"Steel always belongs at the bottom."' },
      fix: {
        de: 'Er gehört dorthin, wo gezogen wird. Bei Balkonen und über Zwischenstützen ist das oben.',
        zh: '应该放在受拉的地方。阳台和中间支座上方，受拉的是上部。',
        en: 'It belongs where it is pulled. In balconies and above intermediate supports that is at the top.'
      }
    },
    {
      claim: { de: '„Beton trocknet.“', zh: '“混凝土是晾干的。”', en: '"Concrete dries."' },
      fix: {
        de: 'Er härtet, weil sich Zement chemisch mit Wasser verbindet. Er wird sogar unter Wasser fest.',
        zh: '它变硬是因为水泥和水发生化学反应，在水下也能变硬。',
        en: 'It hardens because cement combines chemically with water. It even sets under water.'
      }
    },
    {
      claim: { de: '„Risse im Beton heißen Einsturzgefahr.“', zh: '“混凝土有裂纹就要塌了。”', en: '"Cracks in concrete mean danger of collapse."' },
      fix: {
        de: 'Haarrisse unter etwa 0,3 mm sind eingeplant. Breite Risse, Rostflecken und Abplatzungen muss ein Fachmann ansehen.',
        zh: '0.3 mm 以下的细裂纹在设计之内。宽裂缝、锈迹和剥落就要请专业人员检查。',
        en: 'Hairline cracks below about 0.3 mm are planned for. Wide cracks, rust stains and spalling must be looked at by an expert.'
      }
    }
  ],
  life: {
    de: '**Kreide und Klebeband.** Zerbrich ein Stück Tafelkreide über zwei Stiften. Klebe dann Paketband auf die Unterseite eines anderen Stücks und versuche es noch einmal. Und nun mit dem Band oben.\n\n**Bücherreihe.** Presse zehn Bücher nebeneinander zwischen den Händen zusammen und hebe sie hoch. Kein Buch fällt heraus: Das ist Vorspannung.\n\n**Parkhaus.** Schau unter die Decke: Dicke Balken, manchmal mit runden Kappen an den Enden. Dort sitzen die Anker des Spannstahls.\n\n**Klima.** Für die Herstellung von Zement entstehen etwa 7 bis 8 Prozent des Kohlendioxids, das Menschen ausstoßen. Schlanker bauen spart also mehr als Geld.',
    zh: '**粉笔和胶带。** 把粉笔架在两支笔上压断。再在另一支粉笔的下面贴上包装胶带，重新试试。然后把胶带贴在上面试试。\n\n**一排书。** 用双手把十本书并排夹紧，抬起来。一本也不会掉：这就是预应力。\n\n**停车楼。** 抬头看看顶棚：粗大的梁，两端有时有圆形的盖子。那里就是预应力钢筋的锚具。\n\n**气候。** 人类排放的二氧化碳中，大约 7 % 到 8 % 来自水泥生产。把结构做得更轻巧，省下的不只是钱。',
    en: '**Chalk and tape.** Break a piece of blackboard chalk over two pencils. Then stick parcel tape on the underside of another piece and try again. And now with the tape on top.\n\n**Row of books.** Press ten books side by side between your hands and lift them up. No book falls out: this is prestress.\n\n**Car park.** Look under the ceiling: thick beams, sometimes with round caps at the ends. There sit the anchors of the prestressing steel.\n\n**Climate.** The production of cement causes about 7 to 8 per cent of the carbon dioxide that people emit. So building more slenderly saves more than money.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Balken liegt auf **drei** Stützen: links, rechts und in der Mitte. Wo wird er direkt über der mittleren Stütze gezogen?',
        zh: '一根梁架在**三**个支座上：左、右和中间。在中间支座正上方，它哪里受拉？',
        en: 'A beam lies on **three** supports: left, right and in the middle. Where is it pulled directly above the middle support?'
      },
      options: [
        { de: 'an der Oberseite', zh: '上面', en: 'on the upper side' },
        { de: 'an der Unterseite', zh: '下面', en: 'on the underside' },
        { de: 'nirgends', zh: '哪里都不受拉', en: 'nowhere' }
      ],
      answer: 0,
      explain: { de: 'Dort wölbt er sich nach oben wie über einen Baumstamm.', zh: '那里它向上拱起，就像架在树干上。', en: 'There it arches upwards as if over a tree trunk.' }
    },
    {
      q: {
        de: 'Man nimmt vier statt drei gleiche Stäbe in unserem Balken. Die Bruchlast steigt etwa auf …',
        zh: '我们的梁里放四根同样的钢筋，而不是三根。断裂负载大约升到……',
        en: 'Four equal bars are used instead of three in our beam. The failure load rises to about …'
      },
      options: [{ de: '43 kN', zh: '43 kN', en: '43 kN' }, { de: '80 kN', zh: '80 kN', en: '80 kN' }, { de: '53 kN', zh: '53 kN', en: '53 kN' }],
      answer: 2,
      explain: { de: '40 · 4 : 3 = 53, solange oben der Beton hält.', zh: '40 · 4 : 3 = 53，前提是上面的混凝土撑得住。', en: '40 · 4 : 3 = 53, as long as the concrete at the top holds.' }
    },
    {
      q: { de: 'Wozu dient die Vorspannung vor allem?', zh: '预应力主要有什么用？', en: 'What is prestressing mainly for?' },
      options: [
        { de: 'Sie macht den Balken leichter zu gießen.', zh: '让梁更容易浇筑。', en: 'It makes the beam easier to cast.' },
        { de: 'Sie hält den Beton unter Druck, damit er nicht reißt.', zh: '让混凝土保持受压，不开裂。', en: 'It keeps the concrete under pressure so that it does not crack.' },
        { de: 'Sie verhindert, dass Beton hart wird.', zh: '防止混凝土变硬。', en: 'It prevents concrete from hardening.' }
      ],
      answer: 1,
      explain: { de: 'Ohne Risse kommt auch kein Wasser an den Stahl.', zh: '没有裂纹，水也就碰不到钢筋。', en: 'Without cracks no water reaches the steel either.' }
    }
  ],
  ledger: [
    { v: 113, calc: () => 3.14 * 36, note: 'rounded' },
    { v: 339, calc: () => 113 * 3, note: '' },
    { v: 169500, calc: () => 339 * 500, note: '' },
    { v: 39.8, calc: () => 170 * 0.234, note: 'rounded' },
    { v: 9, calc: () => 3 * 0.003 * 1000 * 4 / 4, note: '' },
    { v: 39, calc: () => 13 * 0.003 * 1000, note: '' },
    { v: 0.234, calc: () => 0.9 * 0.26, note: '' },
    { v: 53, calc: () => 40 * 4 / 3, note: 'rounded' },
    { v: 10, calc: () => 300 / 60 + 300 * 0.05 / 3, note: 'N/mm², prestress at the lower edge' }
  ]
});
