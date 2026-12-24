/* C-D04 · Seifen und Tenside / 肥皂与表面活性剂 / Soaps and surfactants */
Lab.lesson({
  id: 'C-D04',
  requires: [{ src: 'sims/soap3d.js', module: true }],
  sim: () => Sims.soap3d({ A: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { A: 0, oil: false, reset: true, locked: ['A', 'oil', 'wash'] },
      text: {
        de: 'Kocht man Fett mit Natronlauge, wird der Ester gespalten ([[hydrolyse]]): Es entstehen Glycerin und die Natriumsalze der Fettsäuren – [[seife]].\n\nEin Seifen-Anion, etwa das Stearat C₁₇H₃₅COO⁻, hat zwei ganz verschiedene Enden: eine lange Kohlenwasserstoff-Kette, die Wasser meidet ([[hydrophob]]), und eine geladene COO⁻-Gruppe, die Wasser liebt ([[hydrophil]]). Im Modell ist der Kopf blau, der Schwanz gelb.',
        zh: '把油脂和氢氧化钠溶液一起煮，酯就会分解（[[hydrolyse]]）：生成甘油和脂肪酸的钠盐——[[seife]]。\n\n肥皂的阴离子，例如硬脂酸根 C₁₇H₃₅COO⁻，有两个截然不同的末端：一条长长的碳氢链，它排斥水（[[hydrophob]]）；以及一个带电荷的 COO⁻ 基团，它亲近水（[[hydrophil]]）。模型中头部是蓝色，尾部是黄色。',
        en: 'If you boil fat with sodium hydroxide solution, the ester is split ([[hydrolyse]]): glycerol and the sodium salts of the fatty acids form – [[seife]].\n\nA soap anion, such as stearate C₁₇H₃₅COO⁻, has two very different ends: a long hydrocarbon chain that avoids water ([[hydrophob]]) and a charged COO⁻ group that loves water ([[hydrophil]]). In the model the head is blue, the tail yellow.'
      }
    },
    {
      type: 'predict',
      sim: { A: 0, oil: false, locked: ['A', 'oil', 'wash'] },
      text: {
        de: 'Man gibt ein wenig Seife in Wasser. Wo sammeln sich die Seifenteilchen zuerst?',
        zh: '往水里加一点肥皂。肥皂粒子首先聚集在哪里？',
        en: 'A little soap is added to water. Where do the soap particles gather first?'
      },
      options: [
        { de: 'gleichmäßig verteilt im ganzen Wasser', zh: '均匀分布在整个水中', en: 'spread evenly through all the water' },
        { de: 'an der Wasseroberfläche – Kopf im Wasser, Schwanz in der Luft', zh: '在水面上——头在水中，尾在空气中', en: 'at the water surface – head in the water, tail in the air' },
        { de: 'am Boden des Gefäßes', zh: '在容器底部', en: 'at the bottom of the vessel' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { A: 0, oil: false, locked: ['oil', 'wash'] },
      text: {
        de: 'Gib Seife ins Wasser, bis die Oberfläche voll besetzt ist.',
        zh: '往水里加肥皂，直到水面被完全占满。',
        en: 'Add soap to the water until the surface is fully covered.'
      },
      goal: s => s.A >= 20,
      done: {
        de: 'Die Seifenteilchen stellen sich an die Oberfläche: Der hydrophile Kopf bleibt im Wasser, der hydrophobe Schwanz ragt in die Luft. So stören sie den Zusammenhalt der Wassermoleküle an der Oberfläche – die [[oberflaechenspannung]] sinkt. Deshalb benetzt Seifenwasser Stoffe viel besser als reines Wasser. Stoffe mit dieser Wirkung heißen [[tensid]]e.',
        zh: '肥皂粒子排列在水面上：亲水的头留在水中，疏水的尾伸向空气。这样它们削弱了水面上水分子之间的结合——[[oberflaechenspannung]]降低。所以肥皂水比纯水更容易润湿织物。具有这种作用的物质叫作[[tensid]]。',
        en: 'The soap particles line up at the surface: the hydrophilic head stays in the water, the hydrophobic tail sticks up into the air. This disturbs the cohesion of the water molecules at the surface – the [[oberflaechenspannung]] drops. That is why soapy water wets fabric much better than pure water. Substances with this effect are called [[tensid]]s.'
      }
    },
    {
      type: 'predict',
      sim: { A: 20, oil: false, locked: ['A', 'oil', 'wash'] },
      text: {
        de: 'Die Oberfläche ist voll. Man gibt noch mehr Seife dazu. Was machen die neuen Teilchen im Wasser?',
        zh: '水面已经满了。再加入更多肥皂。新加入的粒子在水中会怎样？',
        en: 'The surface is full. More soap is added. What do the new particles do in the water?'
      },
      options: [
        { de: 'Sie lagern sich zu Kugeln zusammen, die Schwänze nach innen.', zh: '它们聚集成球，尾部朝内。', en: 'They gather into balls with the tails pointing inwards.' },
        { de: 'Sie lagern sich zu Kugeln zusammen, die Köpfe nach innen.', zh: '它们聚集成球，头部朝内。', en: 'They gather into balls with the heads pointing inwards.' },
        { de: 'Sie fallen als Flocken aus.', zh: '它们以絮状物的形式沉淀出来。', en: 'They come out as flakes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { A: 20, oil: false, locked: ['oil', 'wash'] },
      text: {
        de: 'Gib weitere Seife zu, bis sich mindestens drei solcher Kugeln gebildet haben.',
        zh: '继续加肥皂，直到至少形成三个这样的球。',
        en: 'Add more soap until at least three such balls have formed.'
      },
      goal: s => s.A >= 56,
      done: {
        de: 'Im Wasser bilden die Teilchen [[mizelle]]n: Die hydrophoben Schwänze verstecken sich im Inneren vor dem Wasser, die hydrophilen Köpfe zeigen nach außen ins Wasser. (Echte Mizellen enthalten meist 50 bis 100 Teilchen.)',
        zh: '粒子在水中形成[[mizelle]]：疏水的尾部藏在内部，避开水；亲水的头部朝外，伸向水中。（真实的胶束通常包含 50 到 100 个粒子。）',
        en: 'In the water the particles form [[mizelle]]s: the hydrophobic tails hide inside, away from the water, and the hydrophilic heads point outwards into the water. (Real micelles usually contain 50 to 100 particles.)'
      }
    },
    {
      type: 'predict',
      sim: { A: 32, oil: true, washed: false, locked: ['A', 'oil', 'wash'] },
      text: {
        de: 'Auf einem Stoffstück ist ein Ölfleck. Was bewirkt die Seife beim Waschen?',
        zh: '一块布上有油渍。洗涤时肥皂起什么作用？',
        en: 'There is an oil stain on a piece of fabric. What does the soap do during washing?'
      },
      options: [
        { de: 'Die Schwänze dringen ins Öl ein; das Öl löst sich als Tröpfchen, von Seifenteilchen umhüllt.', zh: '尾部钻进油里；油变成小油滴脱落，被肥皂粒子包围。', en: 'The tails go into the oil; the oil comes off as droplets wrapped in soap particles.' },
        { de: 'Die Seife reagiert mit dem Öl zu Wasser.', zh: '肥皂与油反应生成水。', en: 'The soap reacts with the oil to form water.' },
        { de: 'Die Köpfe dringen ins Öl ein und lösen es auf.', zh: '头部钻进油里，把油溶解。', en: 'The heads go into the oil and dissolve it.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { A: 0, oil: true, washed: false, reset: true, locked: ['oil'] },
      text: {
        de: 'Wasche den Fleck zuerst mit reinem Wasser (0 Seifenteilchen), dann mit Seifenwasser.',
        zh: '先用清水（0 个肥皂粒子）洗油渍，再用肥皂水洗。',
        en: 'Wash the stain first with pure water (0 soap particles), then with soapy water.'
      },
      goal: s => s.seen.includes('wash:0') && s.seen.includes('wash:soap'),
      done: {
        de: 'Reines Wasser perlt am Öl ab – Öl und Wasser mischen sich nicht. Mit Seife dringen die hydrophoben Schwänze ins Öl ein, die Köpfe bleiben im Wasser. Beim Waschen löst sich das Öl in kleinen Tröpfchen, ringsum von Seifenteilchen umhüllt. Diese Tröpfchen bleiben im Wasser verteilt (eine Emulsion) und werden mit dem Waschwasser weggespült.',
        zh: '清水从油上滚落——油和水不能混合。有了肥皂，疏水的尾部钻进油里，头部留在水中。洗涤时，油变成小油滴脱落，周围被肥皂粒子包住。这些小油滴分散在水中（形成乳浊液），随洗涤水被冲走。',
        en: 'Pure water runs off the oil – oil and water do not mix. With soap, the hydrophobic tails go into the oil and the heads stay in the water. When you wash, the oil comes off in small droplets, wrapped all round by soap particles. These droplets stay spread through the water (an emulsion) and are rinsed away with the washing water.'
      }
    },
    {
      type: 'explain',
      sim: { A: 32, oil: true, washed: true, locked: [] },
      text: {
        de: 'Seife hat Nachteile: In hartem, kalkhaltigem Wasser bilden die Seifen-Anionen mit Ca²⁺-Ionen schwer lösliche Kalkseife (grauer Belag), und Seifenlösungen sind leicht alkalisch.\n\nModerne Waschmittel enthalten deshalb synthetische [[tensid]]e. Sie sind genauso gebaut – ein hydrophober Schwanz und ein hydrophiler Kopf –, fallen mit Kalk aber viel weniger leicht aus.',
        zh: '肥皂也有缺点：在含钙多的硬水中，肥皂阴离子与 Ca²⁺ 离子生成难溶的钙皂（灰色的垢），而且肥皂溶液呈弱碱性。\n\n因此现代洗涤剂含有合成的[[tensid]]。它们的结构相同——一条疏水的尾和一个亲水的头——但与钙离子生成沉淀要难得多。',
        en: 'Soap has drawbacks: in hard, chalky water the soap anions form poorly soluble lime soap with Ca²⁺ ions (a grey deposit), and soap solutions are slightly alkaline.\n\nModern detergents therefore contain synthetic [[tensid]]s. They are built the same way – a hydrophobic tail and a hydrophilic head – but precipitate with lime much less readily.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Teil eines Seifen-Anions ist hydrophil?', zh: '肥皂阴离子的哪一部分是亲水的？', en: 'Which part of a soap anion is hydrophilic?' },
          options: [{ de: 'die COO⁻-Gruppe', zh: 'COO⁻ 基团', en: 'the COO⁻ group' }, { de: 'die Kohlenwasserstoff-Kette', zh: '碳氢链', en: 'the hydrocarbon chain' }, { de: 'beide gleich', zh: '两者一样', en: 'both equally' }],
          answer: 0,
          explain: { de: 'Die geladene COO⁻-Gruppe wird von Wassermolekülen umlagert; die unpolare Kette nicht.', zh: '带电的 COO⁻ 基团能被水分子包围；非极性的碳氢链则不能。', en: 'The charged COO⁻ group is surrounded by water molecules; the non-polar chain is not.' }
        },
        {
          q: { de: 'Wie sind Seifenteilchen in einer Mizelle im Wasser angeordnet?', zh: '水中胶束里的肥皂粒子是怎样排列的？', en: 'How are soap particles arranged in a micelle in water?' },
          options: [{ de: 'Köpfe innen, Schwänze außen', zh: '头在内，尾在外', en: 'heads inside, tails outside' }, { de: 'Schwänze innen, Köpfe außen', zh: '尾在内，头在外', en: 'tails inside, heads outside' }, { de: 'alle parallel nebeneinander', zh: '全部平行并排', en: 'all side by side in parallel' }],
          answer: 1,
          explain: { de: 'Die hydrophoben Schwänze meiden das Wasser und liegen innen; die hydrophilen Köpfe zeigen ins Wasser.', zh: '疏水的尾部避开水，位于内部；亲水的头部朝向水。', en: 'The hydrophobic tails avoid the water and lie inside; the hydrophilic heads face the water.' }
        },
        {
          q: { de: 'Warum wäscht Seife in hartem Wasser schlechter?', zh: '为什么肥皂在硬水中洗涤效果较差？', en: 'Why does soap wash less well in hard water?' },
          options: [{ de: 'Seifen-Anionen bilden mit Ca²⁺ schwer lösliche Kalkseife.', zh: '肥皂阴离子与 Ca²⁺ 生成难溶的钙皂。', en: 'Soap anions form poorly soluble lime soap with Ca²⁺.' }, { de: 'Hartes Wasser hat eine höhere Oberflächenspannung.', zh: '硬水的表面张力更大。', en: 'Hard water has a higher surface tension.' }, { de: 'Hartes Wasser ist zu kalt.', zh: '硬水温度太低。', en: 'Hard water is too cold.' }],
          answer: 0,
          explain: { de: 'Die Ca²⁺-Ionen fangen die Seifen-Anionen als Niederschlag ab; sie fehlen dann beim Waschen.', zh: 'Ca²⁺ 离子把肥皂阴离子变成沉淀；洗涤时就缺少了这些肥皂阴离子。', en: 'The Ca²⁺ ions capture the soap anions as a precipitate; they are then missing for washing.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { A: 44, oil: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[seife]] entsteht aus Fett und Natronlauge; Seifen-Anionen haben einen [[hydrophil]]en Kopf (COO⁻) und einen [[hydrophob]]en Schwanz.</li><li>An der Wasseroberfläche senken sie die [[oberflaechenspannung]]; im Wasser bilden sie [[mizelle]]n.</li><li>Beim Waschen umhüllen sie Öl und Fett und lösen sie als Tröpfchen ab.</li><li>[[tensid]]e in Waschmitteln funktionieren genauso, bilden aber keine Kalkseife.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[seife]]由油脂和氢氧化钠溶液制成；肥皂阴离子有一个[[hydrophil]]头（COO⁻）和一个[[hydrophob]]尾。</li><li>在水面上它们降低[[oberflaechenspannung]]；在水中形成[[mizelle]]。</li><li>洗涤时，它们包住油脂，使之成为小油滴脱落。</li><li>洗涤剂中的[[tensid]]作用相同，但不会生成钙皂。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[seife]] is made from fat and sodium hydroxide solution; soap anions have a [[hydrophil]] head (COO⁻) and a [[hydrophob]] tail.</li><li>At the water surface they lower the [[oberflaechenspannung]]; in the water they form [[mizelle]]s.</li><li>During washing they wrap oil and grease and lift them off as droplets.</li><li>[[tensid]]s in detergents work the same way but do not form lime soap.</li></ul>'
      }
    }
  ]
});
