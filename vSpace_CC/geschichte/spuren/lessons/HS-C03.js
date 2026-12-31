/* HS-C03 · Ötzi: eine Uhr aus Kohlenstoff / 冰人奥茨：用碳做的时钟 / Ötzi: a clock made of carbon */
Lab.lesson({
  id: 'HS-C03',
  requires: [{ src: 'sims/oetzi3d.js', module: true }],
  sim: () => Sims.oetzi3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fund', d: 'haut', locked: ['d'] },
      text: {
        de: '19. September **1991**, Ötztaler Alpen, 3210 m hoch: Zwei Wanderer sehen einen Menschen aus dem Eis ragen. Alle halten ihn für einen verunglückten Bergsteiger.\n\nDoch neben ihm liegt eine **Axt mit Kupferklinge**. Der Archäologe Konrad Spindler schätzt danach: mindestens 4000 Jahre alt. Ob das stimmt, verrät eine Uhr, die in jedem Lebewesen steckt: **Kohlenstoff-14**, kurz C-14.',
        zh: '**1991 年** 9 月 19 日，厄茨塔尔阿尔卑斯山，海拔 3210 m：两名徒步者看见冰里露出一个人。大家都以为是遇难的登山者。\n\n可是他身边有一把**铜刃斧**。考古学家康拉德·施平德勒据此估计：至少有 4000 年。对不对呢？有一只藏在每个生物体内的钟可以告诉我们：**碳-14**，简称 C-14。',
        en: '19 September **1991**, Ötztal Alps, 3210 m up: two hikers see a person sticking out of the ice. Everybody thinks it is a mountaineer who had an accident.\n\nBut beside him lies an **axe with a copper blade**. From this the archaeologist Konrad Spindler estimates: at least 4000 years old. Whether that is right is told by a clock hidden in every living thing: **carbon-14**, C-14 for short.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fund', d: 'haut', hide: true, locked: ['d'] },
      text: {
        de: 'Pflanzen nehmen C-14 aus der Luft auf, Tiere und Menschen mit der Nahrung. Nach dem Tod kommt nichts mehr nach, und das C-14 zerfällt langsam. Welchen Fund kann man damit **nicht** datieren?',
        zh: '植物从空气中吸收 C-14，动物和人从食物中得到它。死后不再补充，C-14 就慢慢衰变。哪一件**不能**用这个方法测年？',
        en: 'Plants take up C-14 from the air, animals and people with their food. After death no more is added, and the C-14 slowly decays. Which find can **not** be dated in this way?'
      },
      options: [
        { de: 'den Axtstiel aus Eibenholz', zh: '紫杉木的斧柄', en: 'the axe handle of yew wood' },
        { de: 'die Axtklinge aus reinem Kupfer', zh: '纯铜的斧刃', en: 'the axe blade of pure copper' },
        { de: 'die Matte aus Gras', zh: '草编的席子', en: 'the mat of grass' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fund', d: 'haut', reset: true },
      text: { de: 'Finde die **beiden** Funde, die keine C-14-Uhr haben.', zh: '找出**两件**没有 C-14 时钟的发现物。', en: 'Find the **two** finds that have no C-14 clock.' },
      goal: s => s.seen.includes('d:klinge') && s.seen.includes('d:spitze'),
      done: {
        de: 'Kupfer und Feuerstein haben nie gelebt. Ihr Alter erschließt man aus dem, was **dabei liegt**. Labore in Zürich und Oxford untersuchten winzige Proben von Gewebe und Knochen, Zürich dazu das Gras. Alles passte zum selben Alter.',
        zh: '铜和燧石从来没有生命。它们的年代，要靠**一起出土**的东西推断。苏黎世和牛津的实验室检测了极小的组织和骨骼样品，苏黎世还测了草。结果都指向同一个年代。',
        en: 'Copper and flint never lived. Their age is inferred from what lies **with them**. Laboratories in Zurich and Oxford examined tiny samples of tissue and bone, Zurich also the grass. Everything fitted the same age.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'uhr', a: 0, hide: true, locked: ['a'] },
      text: {
        de: 'Alle **5730 Jahre** zerfällt die Hälfte des C-14. In Ötzis Gewebe sind noch **57 %** des C-14 übrig, das ein lebender Mensch hat. Wie lange ist er ungefähr tot?',
        zh: '每过 **5730 年**，C-14 就衰变掉一半。奥茨的组织里，C-14 还剩活人的 **57 %**。他大约死了多久？',
        en: 'Every **5730 years** half of the C-14 decays. In Ötzi’s tissue **57 %** of the C-14 of a living person is left. About how long has he been dead?'
      },
      options: [
        { de: 'etwa 500 Jahre', zh: '约 500 年', en: 'about 500 years' },
        { de: 'etwa 4700 Jahre', zh: '约 4700 年', en: 'about 4700 years' },
        { de: 'etwa 10 000 Jahre', zh: '约 10 000 年', en: 'about 10,000 years' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'uhr', a: 0, reset: true },
      text: { de: 'Lass die Uhr laufen, bis noch **57 %** übrig sind.', zh: '让时钟走，直到还剩 **57 %**。', en: 'Let the clock run until **57 %** are left.' },
      goal: s => s.seen.includes('a:4600') || s.seen.includes('a:4700'),
      done: {
        de: 'Rund 4600 bis 4700 Jahre. Das ist etwas weniger als eine Halbwertszeit, denn es ist etwas mehr als die Hälfte übrig. Aber das ist nur das **Rohalter**. Die Rechnung setzt voraus, dass früher genau so viel C-14 in der Luft war wie heute. Und das stimmt nicht.',
        zh: '大约 4600～4700 年。比一个半衰期略短，因为剩下的比一半略多。不过这只是**原始年龄**。这种算法假定从前空气中的 C-14 和今天一样多，而事实并非如此。',
        en: 'About 4600 to 4700 years. That is slightly less than one half-life, because slightly more than half is left. But this is only the **raw age**. The calculation assumes that there was exactly as much C-14 in the air in the past as today. And that is not true.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'eichung', j: 3450, locked: ['j'] },
      text: {
        de: 'Zum Glück gibt es Holz, dessen Alter man **auf das Jahr genau** kennt: durch Jahresringe. Misst man darin das C-14, erfährt man, welches Rohalter zu welchem Kalenderjahr gehört. So entsteht die **Eichkurve**. Jeder Balken hier ist ein echter Wert daraus.\n\nLabore rechnen dabei aus Gewohnheit mit einer etwas kürzeren Halbwertszeit. So kommt für Ötzi das Rohalter **4550 ± 19 Jahre** heraus (blaues Band, mit der Unsicherheit der Kurve). Die Kurve gleicht das wieder aus.',
        zh: '幸好有些木头的年代可以**精确到年**：靠年轮。测出其中的 C-14，就知道哪个原始年龄对应哪个日历年份，这就是**校正曲线**。这里的每根柱子都是曲线上的真实数值。\n\n实验室按惯例使用稍短的半衰期来计算，于是奥茨的原始年龄是 **4550 ± 19 年**（蓝色带，含曲线本身的误差）。校正曲线会把这一差别抵消掉。',
        en: 'Fortunately there is wood whose age is known **to the exact year**: through tree rings. If you measure the C-14 in it, you learn which raw age belongs to which calendar year. This gives the **calibration curve**. Each bar here is a real value from it.\n\nBy convention laboratories calculate with a slightly shorter half-life. For Ötzi this gives the raw age **4550 ± 19 years** (blue band, including the uncertainty of the curve). The curve makes up for this again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eichung', j: 3500, hide: true, locked: ['j'] },
      text: {
        de: 'Die Eichkurve fällt nicht gleichmäßig, sie **schwankt auf und ab**. Was kann deshalb bei einem einzigen Rohalter geschehen?',
        zh: '校正曲线不是平稳下降的，而是**上下起伏**。那么，同一个原始年龄可能出现什么情况？',
        en: 'The calibration curve does not fall evenly, it **goes up and down**. What can therefore happen with a single raw age?'
      },
      options: [
        { de: 'Es passt zu mehreren getrennten Zeiträumen.', zh: '它对应好几段互相分开的时期。', en: 'It fits several separate periods.' },
        { de: 'Es passt immer zu genau einem Jahr.', zh: '它总是正好对应某一年。', en: 'It always fits exactly one year.' },
        { de: 'Es passt nie zu einem Kalenderjahr.', zh: '它不对应任何日历年份。', en: 'It never fits a calendar year.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'eichung', j: 3500, reset: true },
      text: {
        de: 'Suche ein passendes Jahr **vor 3300 v. Chr.** und eines **nach 3250 v. Chr.**',
        zh: '找一个**公元前 3300 年以前**的吻合年份，再找一个**公元前 3250 年以后**的。',
        en: 'Look for a fitting year **before 3300 BC** and one **after 3250 BC**.'
      },
      goal: s => [3330, 3340, 3350, 3360].some(j => s.seen.includes('j:' + j)) && [3130, 3140, 3150, 3190, 3200, 3210].some(j => s.seen.includes('j:' + j)),
      done: {
        de: 'Beides passt zur Messung. Die Fachleute nennen deshalb keinen einzelnen Wert, sondern Zeiträume: Ötzi lebte irgendwann zwischen etwa **3360 und 3100 v. Chr.** Genauer geht es mit C-14 allein nicht, egal wie gut man misst. Jedenfalls ist er über **5000 Jahre** alt, älter als die Pyramiden von Gizeh.',
        zh: '两个都符合测量结果。所以专家给出的不是一个数，而是几段时间：奥茨生活在大约**公元前 3360 年到公元前 3100 年**之间的某个时候。只靠 C-14，测得再准也不能更精确了。总之，他距今 **5000 多年**，比吉萨金字塔还早。',
        en: 'Both fit the measurement. That is why the experts do not give a single value but periods: Ötzi lived at some time between about **3360 and 3100 BC**. With C-14 alone it cannot be more exact, however well you measure. In any case he is more than **5000 years** old, older than the pyramids of Giza.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fund', d: 'spitze' },
      text: {
        de: 'Zehn Jahre nach dem Fund zeigte ein Röntgenbild, was alle übersehen hatten: In Ötzis linker Schulter steckt eine **Pfeilspitze**. Er wurde wohl getötet. Wer es war und warum, weiß niemand.\n\nAuch sonst erzählt er viel: Er war etwa 45 Jahre alt, hatte 61 Tätowierungen und zuletzt Steinbock und Einkorn gegessen. Das Kupfer seiner Axt stammt nach einer Untersuchung von 2017 aus der **Toskana**.\n\nHeute liegt er gekühlt im Südtiroler Archäologiemuseum in **Bozen**. Er war ein Mensch, kein Ausstellungsstück wie jedes andere. Deshalb wird auch darüber gesprochen, wie man ihn würdig zeigt.',
        zh: '发现十年后，一张 X 光片揭示了大家都漏看的东西：奥茨的左肩里有一枚**箭头**。他很可能是被人杀死的。是谁，为什么，没人知道。\n\n他还讲述了很多：大约 45 岁，身上有 61 处文身，最后一餐吃了羱羊肉和一粒小麦。2017 年的一项研究认为，斧头的铜来自**托斯卡纳**。\n\n如今他冷藏在**博尔扎诺**的南蒂罗尔考古博物馆。他是一个人，不是普通的展品。所以人们也在讨论，怎样有尊严地展示他。',
        en: 'Ten years after the find an X-ray showed what everyone had missed: an **arrowhead** is stuck in Ötzi’s left shoulder. He was probably killed. Who did it and why, nobody knows.\n\nHe tells us much more: he was about 45 years old, had 61 tattoos and had last eaten ibex and einkorn wheat. According to a study of 2017 the copper of his axe comes from **Tuscany**.\n\nToday he lies cooled in the South Tyrol Museum of Archaeology in **Bolzano**. He was a human being, not an exhibit like any other. So people also discuss how to show him with dignity.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wann beginnt die C-14-Uhr eines Baumstamms (genauer: eines seiner Jahresringe) zu laufen?',
            zh: '树干中某一圈年轮的 C-14 时钟从什么时候开始走？',
            en: 'When does the C-14 clock of a particular tree ring start running?'
          },
          options: [
            { de: 'wenn der Archäologe ihn findet', zh: '考古学家发现它的时候', en: 'when the archaeologist finds it' },
            { de: 'wenn er keinen neuen Kohlenstoff mehr aufnimmt', zh: '它不再吸收新的碳的时候', en: 'when it no longer takes up new carbon' },
            { de: 'wenn das Holz verbrennt', zh: '木头燃烧的时候', en: 'when the wood burns' }
          ],
          answer: 1,
          explain: { de: 'Ohne Nachschub nimmt das C-14 nur noch ab.', zh: '没有补充，C-14 就只减不增。', en: 'Without supply the C-14 only decreases.' }
        },
        {
          q: {
            de: 'In einem Holzstück ist noch ein Viertel des ursprünglichen C-14. Welches Rohalter ergibt sich mit der Halbwertszeit 5730 Jahre?',
            zh: '一块木头里还剩原来四分之一的 C-14。按半衰期 5730 年，原始年龄是多少？',
            en: 'A quarter of the original C-14 is left in a piece of wood. Which raw age follows with the half-life of 5730 years?'
          },
          options: [
            { de: 'etwa 1400 Jahre', zh: '约 1400 年', en: 'about 1400 years' },
            { de: 'etwa 5700 Jahre', zh: '约 5700 年', en: 'about 5700 years' },
            { de: 'etwa 11 500 Jahre', zh: '约 11 500 年', en: 'about 11,500 years' }
          ],
          answer: 2,
          explain: { de: 'Zwei Halbwertszeiten: 2 · 5730 = 11 460.', zh: '两个半衰期：2 × 5730 = 11 460。', en: 'Two half-lives: 2 · 5730 = 11,460.' }
        },
        {
          q: { de: 'Wozu braucht man die Eichkurve?', zh: '为什么需要校正曲线？', en: 'What is the calibration curve needed for?' },
          options: [
            { de: 'weil der C-14-Gehalt der Luft früher geschwankt hat', zh: '因为从前空气中的 C-14 含量有变化', en: 'because the C-14 content of the air varied in the past' },
            { de: 'weil die Halbwertszeit sich ständig ändert', zh: '因为半衰期一直在变', en: 'because the half-life keeps changing' },
            { de: 'weil Holz schneller zerfällt als Knochen', zh: '因为木头比骨头衰变得快', en: 'because wood decays faster than bone' }
          ],
          answer: 0,
          explain: { de: 'Die Halbwertszeit ist fest. Der Startwert war es nicht.', zh: '半衰期是固定的，起始值却不是。', en: 'The half-life is fixed. The starting value was not.' }
        },
        {
          q: {
            de: 'Warum datiert man Dinosaurier (mindestens 66 Millionen Jahre alt) nicht mit C-14?',
            zh: '恐龙至少有 6600 万年，为什么不用 C-14 测年？',
            en: 'Why are dinosaurs (at least 66 million years old) not dated with C-14?'
          },
          options: [
            { de: 'Dinosaurier enthielten keinen Kohlenstoff.', zh: '恐龙体内没有碳。', en: 'Dinosaurs contained no carbon.' },
            { de: 'Ihre Knochen sind zu groß.', zh: '它们的骨头太大。', en: 'Their bones are too big.' },
            { de: 'Nach so langer Zeit ist kein messbares C-14 mehr da.', zh: '过了这么久，已经没有测得出的 C-14 了。', en: 'After such a long time no measurable C-14 is left.' }
          ],
          answer: 2,
          explain: { de: 'Schon nach etwa 50 000 Jahren ist die Grenze erreicht.', zh: '大约 5 万年就到极限了。', en: 'The limit is reached after only about 50,000 years.' }
        }
      ]
    }
  ]
});
