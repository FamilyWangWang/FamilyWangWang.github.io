/* Y-B08 · Das Auge: Pupille und blinder Fleck / 眼睛：瞳孔与盲点 / The eye: pupil and blind spot */
Lab.lesson({
  id: 'Y-B08',
  requires: [{ src: 'sims/auge3d.js', module: true }],
  sim: () => Sims.auge3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'pupille', licht: 2, reset: true, locked: ['licht'] },
      text: {
        de: 'Ein aufgeschnittenes Auge. Licht kommt von links durch die durchsichtige Hornhaut, dann durch ein Loch: die **Pupille**. Dahinter sitzt die Linse.\n\nDie bunte **Iris** ist ein Muskelring um dieses Loch. Hinten fängt die **Netzhaut** das Bild auf. Dort sitzen über 100 Millionen Sehzellen.',
        zh: '一只切开的眼睛。光从左边穿过透明的角膜，再穿过一个孔：**瞳孔**。瞳孔后面是晶状体。\n\n带颜色的**虹膜**是围着这个孔的一圈肌肉。后面的**视网膜**接收图像，那里有一亿多个感光细胞。',
        en: 'An eye cut open. Light comes from the left through the transparent cornea, then through a hole: the **pupil**. Behind it sits the lens.\n\nThe coloured **iris** is a ring of muscle around this hole. At the back the **retina** catches the image. More than 100 million light-sensitive cells sit there.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pupille', licht: 2, reset: true },
      text: {
        de: 'Mach es immer heller, bis die **Sonne** scheint. Wie weit ist die Pupille dann?',
        zh: '让光线越来越亮，直到出**太阳**。这时瞳孔有多大？',
        en: 'Make it brighter and brighter until the **sun** shines. How wide is the pupil then?'
      },
      goal: s => s.seen.includes('p:3') && s.seen.includes('p:4'),
      done: {
        de: 'Nur noch 2 mm. So kommt nicht zu viel Licht auf die Netzhaut. Das geschieht von selbst, du kannst es nicht mit dem Willen steuern.',
        zh: '只剩 2 mm，这样就不会有太多光照到视网膜上。这是自动发生的，你无法用意志控制。',
        en: 'Only 2 mm. That way not too much light reaches the retina. This happens by itself, you cannot control it at will.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pupille', licht: 0, hide: true, locked: ['licht'] },
      text: {
        de: 'Nachts wächst der **Durchmesser** der Pupille von 2 mm auf 8 mm, also auf das Vierfache. Wie viel mehr Licht kommt hinein?',
        zh: '夜里瞳孔的**直径**从 2 mm 变成 8 mm，是原来的 4 倍。进来的光是原来的多少倍？',
        en: 'At night the **diameter** of the pupil grows from 2 mm to 8 mm, four times as wide. How much more light gets in?'
      },
      options: [
        { de: '4-mal so viel', zh: '4 倍', en: '4 times as much' },
        { de: '8-mal so viel', zh: '8 倍', en: '8 times as much' },
        { de: '16-mal so viel', zh: '16 倍', en: '16 times as much' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'pupille', licht: 4, reset: true },
      text: {
        de: 'Mach es wieder dunkel, bis zur **Nacht**. Lies ab, wie viel Licht im Vergleich zu 2 mm hineinkommt.',
        zh: '再把光线调暗，一直到**夜晚**。读出进光量是 2 mm 时的多少倍。',
        en: 'Make it dark again, down to **night**. Read off how much light gets in compared with 2 mm.'
      },
      goal: s => s.seen.includes('p:0') && s.seen.includes('p:1'),
      done: {
        de: 'Entscheidend ist die **Fläche** des Lochs: 4 · 4 = 16. Trotzdem reicht das nicht, denn der Unterschied zwischen Sonne und Nacht ist viele Millionen Mal größer. Den Rest erledigt die Netzhaut selbst: Ihre Sehzellen werden im Dunkeln nach und nach empfindlicher. Das dauert 20 bis 30 Minuten.',
        zh: '关键是孔的**面积**：4 · 4 = 16。但这还不够，因为白天和夜里的亮度相差千百万倍。其余的由视网膜自己完成：感光细胞在黑暗中慢慢变得更灵敏，这需要 20 到 30 分钟。',
        en: 'What counts is the **area** of the hole: 4 · 4 = 16. Even so that is not enough, because the difference between sunshine and night is many millions of times greater. The retina itself does the rest: its cells gradually become more sensitive in the dark. That takes 20 to 30 minutes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fleck', winkel: 0, beide: false, hide: true, locked: ['winkel', 'beide'] },
      text: {
        de: 'Wo der **Sehnerv** das Auge verlässt, gibt es keine Sehzellen. Du schaust nur mit dem **linken** Auge auf das Kreuz. Ein Stern wandert langsam nach links. Was siehst du, wenn sein Bild genau auf diese Stelle fällt?',
        zh: '**视神经**离开眼睛的地方没有感光细胞。你只用**左眼**看着十字，一颗星星慢慢向左移动。当它的像正好落在那个位置时，你会看到什么？',
        en: 'Where the **optic nerve** leaves the eye there are no light-sensitive cells. You look at the cross with your **left** eye only. A star slowly moves to the left. What do you see when its image falls exactly on this place?'
      },
      options: [
        { de: 'Der Stern ist weg, dort ist einfach das weiße Papier.', zh: '星星不见了，那里只有白纸。', en: 'The star is gone, there is simply white paper.' },
        { de: 'Dort ist ein schwarzes Loch.', zh: '那里有个黑洞。', en: 'There is a black hole.' },
        { de: 'Der Stern wird doppelt.', zh: '星星变成两个。', en: 'The star doubles.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'fleck', winkel: 0, beide: false, reset: true },
      text: {
        de: 'Schiebe den Stern zur Seite, bis er verschwindet. Öffne an dieser Stelle dann **beide Augen**.',
        zh: '把星星移向旁边，直到它消失。然后在这个位置把**两只眼睛**都睁开。',
        en: 'Move the star sideways until it vanishes. Then open **both eyes** at this place.'
      },
      goal: s => s.seen.includes('f:15:0') && s.seen.includes('f:15:1'),
      done: {
        de: 'Bei etwa 15° fällt das Bild auf den **blinden Fleck**. Das Gehirn malt die Lücke mit der Umgebung aus, darum bemerkst du sie nie. Mit beiden Augen gibt es keine Lücke: Was das eine nicht sieht, sieht das andere.',
        zh: '在大约 15° 处，像落在**盲点**上。大脑用周围的画面把空缺补上，所以你从来没有注意到它。两只眼睛都睁开就没有空缺：一只看不到的，另一只能看到。',
        en: 'At about 15° the image falls on the **blind spot**. The brain fills the gap with the surroundings, so you never notice it. With both eyes there is no gap: what one eye does not see, the other does.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fleck', winkel: 0, beide: false, locked: ['winkel', 'beide'] },
      text: {
        de: 'Schaust du etwas direkt an, fällt das Bild auf den **Gelben Fleck**. Dort sitzen die **Zapfen** besonders dicht. Sie sehen scharf und in Farbe, brauchen aber viel Licht.\n\nAußen herum sitzen vor allem **Stäbchen**. Sie kommen mit sehr wenig Licht aus, unterscheiden aber keine Farben. Darum sind nachts alle Katzen grau.',
        zh: '当你直视某个东西时，像落在**黄斑**上。那里的**视锥细胞**特别密，看得清楚，也能分辨颜色，但需要很多光。\n\n周围主要是**视杆细胞**，只要一点点光就能工作，却分不出颜色。所以德国人说：夜里的猫都是灰色的。',
        en: 'When you look straight at something, the image falls on the **yellow spot**. The **cones** are packed especially densely there. They see sharply and in colour but need a lot of light.\n\nAround it there are mainly **rods**. They manage with very little light but cannot tell colours apart. That is why all cats are grey at night.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Pupille wird doppelt so breit. Wie viel Licht kommt hinein?',
            zh: '瞳孔直径变成 2 倍，进光量变成多少倍？',
            en: 'The pupil becomes twice as wide. How much light gets in?'
          },
          options: [
            { de: 'doppelt so viel', zh: '2 倍', en: 'twice as much' },
            { de: 'viermal so viel', zh: '4 倍', en: 'four times as much' },
            { de: 'gleich viel', zh: '不变', en: 'the same amount' }
          ],
          answer: 1,
          explain: { de: 'Die Fläche wächst mit dem Quadrat: 2 · 2 = 4.', zh: '面积按平方增长：2 · 2 = 4。', en: 'The area grows with the square: 2 · 2 = 4.' }
        },
        {
          q: { de: 'Was liegt am blinden Fleck?', zh: '盲点处是什么？', en: 'What is at the blind spot?' },
          options: [
            { de: 'eine Verletzung der Netzhaut', zh: '视网膜上的伤', en: 'an injury of the retina' },
            { de: 'die Linse', zh: '晶状体', en: 'the lens' },
            { de: 'der Austritt des Sehnervs', zh: '视神经穿出的地方', en: 'the exit of the optic nerve' }
          ],
          answer: 2,
          explain: {
            de: 'Jedes gesunde Auge hat ihn. Dort ist kein Platz für Sehzellen.',
            zh: '每只健康的眼睛都有盲点，那里没有感光细胞的位置。',
            en: 'Every healthy eye has one. There is no room for light-sensitive cells there.'
          }
        },
        {
          q: { de: 'Warum erkennst du bei schwachem Mondlicht kaum Farben?', zh: '微弱的月光下为什么几乎看不出颜色？', en: 'Why can you hardly see colours in faint moonlight?' },
          options: [
            {
              de: 'Nur die Stäbchen arbeiten dann noch, und sie sehen keine Farben.',
              zh: '这时只有视杆细胞还在工作，它们分不出颜色。',
              en: 'Only the rods still work then, and they see no colours.'
            },
            { de: 'Nachts verlieren die Dinge ihre Farbe.', zh: '东西在夜里会失去颜色。', en: 'Things lose their colour at night.' },
            { de: 'Die Pupille ist geschlossen.', zh: '瞳孔关上了。', en: 'The pupil is closed.' }
          ],
          answer: 0,
          explain: { de: 'Die farbtüchtigen Zapfen brauchen viel mehr Licht.', zh: '能分辨颜色的视锥细胞需要多得多的光。', en: 'The cones, which see colour, need much more light.' }
        }
      ]
    }
  ]
});
