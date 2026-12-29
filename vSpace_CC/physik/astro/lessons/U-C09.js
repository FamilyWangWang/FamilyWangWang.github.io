/* U-C09 · Riesenteleskope: Lichteimer am Boden und im All / 巨型望远镜：地面和太空中的“光桶” / Giant telescopes: light buckets on the ground and in space */
Lab.lesson({
  id: 'U-C09',
  requires: [{ src: 'sims/spiegel3d.js', module: true }],
  sim: () => Sims.spiegel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'licht', D: 0.1, reset: true, locked: ['D'] },
      text: {
        de: 'Ferne Galaxien sind vor allem eines: **schwach**. Ein Teleskop ist deshalb zuerst ein Eimer für Licht. Je größer die Öffnung, desto mehr Licht fängt es ein.\n\nZum Vergleich dient dein Auge: Bei Nacht ist die Pupille etwa 6 mm weit.',
        zh: '遥远的星系首先有一个特点：**暗**。所以望远镜首先是一只“光桶”。口径越大，接到的光越多。\n\n拿你的眼睛作比较：夜里瞳孔约 6 mm 宽。',
        en: 'Distant galaxies are above all one thing: **faint**. So a telescope is first of all a bucket for light. The wider the opening, the more light it catches.\n\nYour eye serves as a comparison: at night the pupil is about 6 mm wide.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'licht', D: 2.4, hide: true, locked: ['D'] },
      text: {
        de: 'Ein Spiegel wird durch einen mit **doppeltem Durchmesser** ersetzt. Wie viel Licht sammelt er jetzt?',
        zh: '把镜子换成**直径两倍**的。现在收集多少光？',
        en: 'A mirror is replaced by one with **twice the diameter**. How much light does it collect now?'
      },
      options: [
        { de: 'doppelt so viel', zh: '两倍', en: 'twice as much' },
        { de: 'viermal so viel', zh: '四倍', en: 'four times as much' },
        { de: 'achtmal so viel', zh: '八倍', en: 'eight times as much' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'licht', D: 0.1, reset: true },
      text: {
        de: 'Vergleiche alle **vier** Teleskope. Der Mensch daneben hat immer denselben Maßstab.',
        zh: '比较全部**四**台望远镜。旁边的人始终是同一比例。',
        en: 'Compare all **four** telescopes. The person next to them always has the same scale.'
      },
      goal: s => ['D:0.1', 'D:2.4', 'D:6.5', 'D:39'].every(x => s.seen.includes(x)),
      done: {
        de: 'Es zählt die **Fläche**: doppelter Durchmesser, vierfaches Licht. Der 39-m-Spiegel wäre als ein Stück Glas unmöglich zu gießen und zu tragen. Er besteht aus 798 Sechsecken, die Motoren millionstelmillimetergenau ausrichten.',
        zh: '关键是**面积**：直径加倍，光变四倍。39 m 的镜子不可能用一整块玻璃铸成、搬运。它由 798 块六边形组成，由电机以百万分之几毫米的精度对齐。',
        en: 'What counts is the **area**: twice the diameter, four times the light. A 39 m mirror could not possibly be cast and carried as one piece of glass. It consists of 798 hexagons that motors line up to within millionths of a millimetre.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'falten', kl: 0, reset: true, locked: ['kl'] },
      text: {
        de: 'Das James-Webb-Teleskop arbeitet 1,5 Millionen km von der Erde entfernt. Sein Spiegel aus 18 vergoldeten Sechsecken ist 6,5 m groß.\n\nIn der Rakete war aber nur Platz für **4,6 m**.',
        zh: '韦布望远镜在离地球 150 万 km 处工作。它的镜子由 18 块镀金六边形组成，直径 6.5 m。\n\n可是火箭里只有 **4.6 m** 的空间。',
        en: 'The James Webb telescope works 1.5 million km from the Earth. Its mirror of 18 gold-plated hexagons is 6.5 m in size.\n\nBut in the rocket there was only room for **4.6 m**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'falten', kl: 0, reset: true },
      text: {
        de: '**Klappe** die Seitenflügel nach hinten, bis der Spiegel in die Rakete passt.',
        zh: '把两翼向后**折**，直到镜子能装进火箭。',
        en: '**Fold** the wings back until the mirror fits into the rocket.'
      },
      goal: s => s.seen.some(x => ['k:70', 'k:80', 'k:90'].includes(x)),
      done: {
        de: 'Geschafft! Auch der Sonnenschutz, so groß wie ein Tennisplatz, war gefaltet. Nach dem Start im Dezember 2021 faltete sich alles in rund zwei Wochen von selbst auf. Ein einziger Klemmer hätte das Teleskop unbrauchbar gemacht.',
        zh: '成功！网球场大小的遮阳帘也是折起来的。2021 年 12 月发射后，一切在约两周内自动展开。只要卡住一次，望远镜就可能报废。',
        en: 'Done! The sunshield, as large as a tennis court, was folded too. After the launch in December 2021 everything unfolded by itself within about two weeks. A single jam could have made the telescope useless.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'luft', ort: 'boden', hide: true, locked: ['ort'] },
      text: {
        de: 'Zwei Sterne stehen sehr eng beieinander. Was stört das Bild eines großen Teleskops auf einem Berg **am meisten**?',
        zh: '两颗恒星靠得很近。山上的大望远镜成像时，**最大**的干扰是什么？',
        en: 'Two stars stand very close together. What disturbs the picture of a large telescope on a mountain **most**?'
      },
      options: [
        { de: 'Der Berg ist zu weit von den Sternen entfernt.', zh: '山离恒星太远。', en: 'The mountain is too far from the stars.' },
        { de: 'Der Spiegel ist zu groß.', zh: '镜子太大。', en: 'The mirror is too large.' },
        { de: 'die unruhige Luft', zh: '不平静的空气', en: 'the restless air' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'luft', ort: 'boden', reset: true },
      text: {
        de: 'Vergleiche das Bild **am Boden** mit den **zwei** Auswegen.',
        zh: '把**地面**的图像和**两种**解决办法比较。',
        en: 'Compare the picture **on the ground** with the **two** ways out.'
      },
      goal: s => ['o:boden', 'o:laser', 'o:all'].every(x => s.seen.includes(x)),
      done: {
        de: 'Warme und kalte Luft brechen das Licht verschieden. Darum funkeln Sterne auch für dein Auge. Der biegsame Spiegel macht am Boden scharf, im All gibt es die Störung gar nicht.',
        zh: '冷热空气对光的折射不同，所以你的眼睛也看到星星闪烁。可变形的镜子让地面图像变清晰，而太空里根本没有这种干扰。',
        en: 'Warm and cold air refract the light differently. That is why stars twinkle for your eye too. The bending mirror makes things sharp on the ground, in space the disturbance does not exist at all.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Spiegel hat 2 m Durchmesser, ein anderer 6 m. Wie viel mehr Licht sammelt der große?',
            zh: '一面镜子直径 2 m，另一面 6 m。大的多收集几倍的光？',
            en: 'One mirror has a diameter of 2 m, another one of 6 m. How much more light does the large one collect?'
          },
          options: [
            { de: '3-mal so viel', zh: '3 倍', en: '3 times as much' },
            { de: '9-mal so viel', zh: '9 倍', en: '9 times as much' },
            { de: '12-mal so viel', zh: '12 倍', en: '12 times as much' }
          ],
          answer: 1,
          explain: { de: '3 · 3 = 9', zh: '3 · 3 = 9', en: '3 · 3 = 9' }
        },
        {
          q: {
            de: 'Warum sehen Teleskope im All schärfer als gleich große am Boden ohne Hilfsmittel?',
            zh: '为什么太空望远镜比地面上同样大小、没有校正的望远镜看得更清楚？',
            en: 'Why do telescopes in space see more sharply than equally large ones on the ground without aids?'
          },
          options: [
            { de: 'Weil sie näher an den Sternen sind.', zh: '因为离恒星更近。', en: 'Because they are closer to the stars.' },
            { de: 'Weil keine Luft das Licht verbiegt.', zh: '因为没有空气扰动光线。', en: 'Because no air bends the light.' },
            { de: 'Weil es im All heller ist.', zh: '因为太空更亮。', en: 'Because it is brighter in space.' }
          ],
          answer: 1,
          explain: {
            de: 'Ein paar Hundert Kilometer näher sind bei Lichtjahren völlig egal.',
            zh: '相对于光年，近几百千米毫无意义。',
            en: 'A few hundred kilometres closer do not matter at all compared with light-years.'
          }
        },
        {
          q: {
            de: 'Warum baut man die größten Teleskope trotzdem am Boden?',
            zh: '为什么最大的望远镜还是建在地面上？',
            en: 'Why are the largest telescopes built on the ground all the same?'
          },
          options: [
            {
              de: 'Weil sie nicht in eine Rakete passen und sich am Boden warten lassen.',
              zh: '因为装不进火箭，而且在地面上可以维护。',
              en: 'Because they do not fit into a rocket and can be serviced on the ground.'
            },
            { de: 'Weil die Luft das Bild verbessert.', zh: '因为空气能改善图像。', en: 'Because the air improves the picture.' },
            { de: 'Weil man im All keine Sterne sieht.', zh: '因为在太空看不到星星。', en: 'Because you see no stars in space.' }
          ],
          answer: 0,
          explain: { de: '39 m Spiegel samt Kuppel wiegen Tausende Tonnen.', zh: '39 m 的镜子连同圆顶重达数千吨。', en: 'A 39 m mirror with its dome weighs thousands of tonnes.' }
        }
      ]
    }
  ]
});
