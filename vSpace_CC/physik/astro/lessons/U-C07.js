/* U-C07 · Das Leben der Sterne: Schwer heißt kurz / 恒星的一生：越重越短命 / The life of the stars: heavy means short */
Lab.lesson({
  id: 'U-C07',
  requires: [{ src: 'sims/sterne3d.js', module: true }],
  sim: () => Sims.sterne3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'leben', m: 1, ph: 0, reset: true, locked: ['m', 'ph'] },
      text: {
        de: 'Sterne werden geboren, leuchten und vergehen. Am Anfang steht immer eine kalte **Gaswolke**, die durch ihre eigene Schwerkraft zusammenfällt.\n\nWird es in der Mitte rund 10 Millionen Grad heiß, verschmelzen Wasserstoffkerne zu Helium. Der Stern leuchtet.',
        zh: '恒星会诞生、发光、消亡。开始总是一团冰冷的**气体云**，在自身引力下坍缩。\n\n当中心热到约一千万度时，氢原子核聚合成氦。恒星就亮了。',
        en: 'Stars are born, shine and pass away. At the beginning there is always a cold **cloud of gas** that collapses by its own gravity.\n\nWhen it gets about 10 million degrees hot in the middle, hydrogen nuclei fuse to helium. The star shines.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'leben', m: 1, ph: 0, reset: true },
      text: {
        de: 'Verfolge das Leben eines Sterns wie der **Sonne** bis zum **Rest**.',
        zh: '跟着像**太阳**一样的恒星走完一生，直到**残骸**。',
        en: 'Follow the life of a star like the **Sun** up to the **remains**.'
      },
      goal: s => ['p:1:1', 'p:1:2', 'p:1:3', 'p:1:4'].every(x => s.seen.includes(x)),
      done: {
        de: '10 Milliarden Jahre ruhiges Leuchten, dann Roter Riese, Nebel und Weißer Zwerg. Unsere Sonne ist 4,6 Milliarden Jahre alt, also etwa in der Mitte ihres Lebens.',
        zh: '平稳发光 100 亿年，然后是红巨星、星云和白矮星。太阳现在 46 亿岁，大约人到中年。',
        en: '10 billion years of calm shining, then red giant, nebula and white dwarf. Our Sun is 4.6 billion years old, so about in the middle of its life.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vorrat', zeit: 0, hide: true, locked: ['zeit'] },
      text: {
        de: 'Vier Sterne entstehen gleichzeitig: mit 0,3, 1, 10 und 25 Sonnenmassen. Welcher leuchtet **am längsten**?',
        zh: '四颗恒星同时诞生：0.3、1、10 和 25 个太阳质量。哪颗发光**最久**？',
        en: 'Four stars are born at the same time: with 0.3, 1, 10 and 25 solar masses. Which one shines **longest**?'
      },
      options: [
        { de: 'der mit 0,3 Sonnenmassen', zh: '0.3 个太阳质量的', en: 'the one with 0.3 solar masses' },
        { de: 'der mit 25 Sonnenmassen, er hat am meisten Brennstoff', zh: '25 个太阳质量的，燃料最多', en: 'the one with 25 solar masses, it has the most fuel' },
        { de: 'alle gleich lang', zh: '都一样久', en: 'all equally long' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'vorrat', zeit: 0, reset: true },
      text: { de: 'Lass die Zeit laufen, bis nur noch **ein** Stern leuchtet.', zh: '让时间流逝，直到只剩**一颗**恒星发光。', en: 'Let time run until only **one** star is still shining.' },
      goal: s => s.seen.includes('v:7'),
      done: {
        de: 'Der schwerste geht zuerst aus! Er hat zwar 25-mal so viel Brennstoff, verbraucht ihn aber 80 000-mal so schnell. Der leichte Zwerg hat nach 10 Milliarden Jahren noch 95 % übrig.',
        zh: '最重的最先熄灭！它的燃料是 25 倍，但消耗快 8 万倍。轻的矮星在 100 亿年后还剩 95 %。',
        en: 'The heaviest goes out first! It has 25 times as much fuel but uses it 80,000 times as fast. The light dwarf still has 95 % left after 10 billion years.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'leben', m: 10, ph: 0, reset: true },
      text: {
        de: 'Wie enden schwere Sterne? Führe den Stern mit **10** und den mit **25** Sonnenmassen bis zum Rest.',
        zh: '重恒星怎样结束？让 **10** 和 **25** 个太阳质量的恒星都走到残骸阶段。',
        en: 'How do heavy stars end? Take the star with **10** and the one with **25** solar masses to the remains.'
      },
      goal: s => s.seen.includes('p:10:4') && s.seen.includes('p:25:4'),
      done: {
        de: 'Bei 10 Sonnenmassen gibt es eine **Supernova** und einen Neutronenstern, bei 25 bleibt meist ein Schwarzes Loch. Wo genau die Grenze liegt, wird noch erforscht.',
        zh: '10 个太阳质量的会发生**超新星爆发**并留下中子星，25 个的多半留下黑洞。确切的界限仍在研究中。',
        en: 'With 10 solar masses there is a **supernova** and a neutron star, with 25 mostly a black hole is left. Where exactly the border lies is still being studied.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'leben', m: 0.3, ph: 1, reset: true },
      text: {
        de: 'Und der kleine rote Stern mit **0,3** Sonnenmassen? Suche seinen **Rest**.',
        zh: '那颗 **0.3** 个太阳质量的小红星呢？找找它的**残骸**。',
        en: 'And the small red star with **0.3** solar masses? Look for its **remains**.'
      },
      goal: s => s.seen.includes('p:0.3:4'),
      done: {
        de: 'Es gibt noch keinen! Diese Sterne leben länger, als das Weltall alt ist. Jeder, der je entstanden ist, leuchtet noch heute.',
        zh: '还没有！这种恒星的寿命比宇宙的年龄还长。它们只要诞生过，今天都还在发光。',
        en: 'There are none yet! These stars live longer than the universe is old. Every one that was ever born is still shining today.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'leben', m: 10, ph: 3 },
      text: {
        de: '**Zusammengefasst**\n\n• Die **Masse** entscheidet über Farbe, Helligkeit, Lebensdauer und Ende.\n• Schwere Sterne verschwenden, leichte sparen.\n• Kohlenstoff, Sauerstoff und Eisen wurden in Sternen erbrütet und ins All geschleudert. Aus solchem Material entstanden die Erde und auch du.',
        zh: '**小结**\n\n• **质量**决定恒星的颜色、亮度、寿命和结局。\n• 重恒星挥霍，轻恒星节约。\n• 碳、氧和铁在恒星里炼成，再被抛向太空。地球和你，都由这样的物质组成。',
        en: '**Summary**\n\n• **Mass** decides the colour, brightness, lifetime and end.\n• Heavy stars waste, light ones save.\n• Carbon, oxygen and iron were bred in stars and thrown into space. The Earth and you too were made from such material.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Stern hat 10 Sonnenmassen und leuchtet 6000-mal so hell wie die Sonne. Warum lebt er kürzer?',
            zh: '一颗恒星有 10 个太阳质量，亮度是太阳的 6000 倍。为什么它活得更短？',
            en: 'A star has 10 solar masses and shines 6000 times as brightly as the Sun. Why does it live a shorter life?'
          },
          options: [
            { de: 'Er hat weniger Brennstoff.', zh: '燃料更少。', en: 'It has less fuel.' },
            { de: 'Er verbraucht viel mehr, als er zusätzlich hat.', zh: '消耗增加得远比燃料多。', en: 'Its use grows far more than its supply.' },
            { de: 'Er kühlt schneller aus.', zh: '冷却得更快。', en: 'It cools down faster.' }
          ],
          answer: 1,
          explain: { de: '10-facher Vorrat, 6000-facher Verbrauch', zh: '10 倍燃料，6000 倍消耗', en: '10 times the supply, 6000 times the use' }
        },
        {
          q: { de: 'Was wird am Ende aus unserer Sonne?', zh: '太阳最后会变成什么？', en: 'What will our Sun become in the end?' },
          options: [
            { de: 'ein Weißer Zwerg', zh: '白矮星', en: 'a white dwarf' },
            { de: 'ein Neutronenstern', zh: '中子星', en: 'a neutron star' },
            { de: 'ein Schwarzes Loch', zh: '黑洞', en: 'a black hole' }
          ],
          answer: 0,
          explain: { de: 'Für eine Supernova ist sie viel zu leicht.', zh: '它太轻，不会发生超新星爆发。', en: 'For a supernova it is far too light.' }
        },
        {
          q: {
            de: 'In einem Sternhaufen, dessen Sterne alle gleich alt sind, fehlen die blauen, schweren Sterne. Was folgt daraus?',
            zh: '一个星团里的恒星年龄相同，却没有蓝色的重恒星。说明什么？',
            en: 'In a star cluster whose stars are all the same age the blue, heavy stars are missing. What follows?'
          },
          options: [
            { de: 'Der Haufen ist ganz jung.', zh: '星团很年轻。', en: 'The cluster is very young.' },
            { de: 'Der Haufen ist schon alt.', zh: '星团已经老了。', en: 'The cluster is already old.' },
            { de: 'Der Haufen ist sehr klein.', zh: '星团很小。', en: 'The cluster is very small.' }
          ],
          answer: 1,
          explain: {
            de: 'Die schweren Sterne sind schon erloschen. So bestimmt man das Alter von Haufen.',
            zh: '重恒星已经熄灭了。天文学家就这样测定星团的年龄。',
            en: 'The heavy stars have already gone out. That is how the age of clusters is determined.'
          }
        }
      ]
    }
  ]
});
