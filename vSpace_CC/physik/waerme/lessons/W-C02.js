/* W-C02 · Wärmeleitung / 热传导 / Conduction */
Lab.lesson({
  id: 'W-C02',
  requires: ['sims/transfer.js', { src: 'sims/transfer3d.js', module: true }],
  sim: () => Sims.transfer3d({ mode: 'cond' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'cond', reset: true, records: [], locked: ['mode', 'run', 'reset', 'record'] },
      text: {
        de: 'Hält man einen Metalllöffel in heißen Tee, wird bald auch der Griff warm. Die Wärme wandert durch das Metall, ohne dass sich das Metall bewegt – das ist [[waermeleitung]]. Im [[teilchenmodell]]: Die heißen, stark schwingenden Teilchen stoßen ihre Nachbarn an und geben so Energie weiter.\n\nVier gleich lange Stäbe aus **Kupfer, Aluminium, Eisen und Glas** treffen sich in der Mitte. Darunter steht ein Brenner. Auf den Stäben sitzen alle 2 cm Wachsperlen, die bei 55 °C abschmelzen.',
        zh: '把金属勺放进热茶里，很快勺柄也会变热。热量通过金属传递，而金属本身并不移动——这就是[[waermeleitung]]。用[[teilchenmodell]]解释：热的、剧烈振动的粒子撞击相邻的粒子，把能量传递下去。\n\n四根一样长的**铜、铝、铁和玻璃**棒在中间相连，下面放着一个燃烧器。棒上每隔 2 cm 粘着一颗蜡珠，温度达到 55 °C 时蜡珠就会熔化掉下来。',
        en: 'If you hold a metal spoon in hot tea, the handle soon gets warm too. The heat travels through the metal without the metal moving – this is [[waermeleitung]]. In the [[teilchenmodell]]: the hot, strongly vibrating particles bump into their neighbours and pass the energy on.\n\nFour rods of equal length made of **copper, aluminium, iron and glass** meet in the middle. A burner stands below. Wax beads sit every 2 cm along the rods and drop off at 55 °C.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'An welchem Stab fallen die Wachsperlen am schnellsten ab?',
        zh: '哪根棒上的蜡珠掉得最快？',
        en: 'On which rod do the wax beads drop fastest?'
      },
      options: [
        { de: 'Kupfer', zh: '铜', en: 'Copper' },
        { de: 'Eisen', zh: '铁', en: 'Iron' },
        { de: 'Glas', zh: '玻璃', en: 'Glass' },
        { de: 'An allen gleich schnell', zh: '一样快', en: 'Equally fast on all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode'] },
      text: {
        de: 'Zünde den Brenner an (Knopf oder Klick auf den Brenner) und lass ihn **2 Minuten** heizen. Halte dann an und trage die Zahl der abgefallenen Perlen ein.',
        zh: '点燃燃烧器（点击按钮或燃烧器），加热 **2 分钟**。然后暂停，记录掉下的蜡珠数。',
        en: 'Light the burner (button or click the burner) and let it heat for **2 minutes**. Then pause and record the number of beads that have dropped.'
      },
      goal: s => s.records.some(r => r.mode === 'cond' && r.t >= 120),
      done: {
        de: 'Nach 2 Minuten: Kupfer **9**, Aluminium **7**, Eisen **3**, Glas **0**. Kupfer leitet die Wärme am besten, Glas praktisch gar nicht.',
        zh: '2 分钟后：铜 **9** 颗，铝 **7** 颗，铁 **3** 颗，玻璃 **0** 颗。铜导热最好，玻璃几乎不导热。',
        en: 'After 2 minutes: copper **9**, aluminium **7**, iron **3**, glass **0**. Copper conducts heat best, glass practically not at all.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'reset'] },
      text: {
        de: 'Heize weiter bis **10 Minuten** und trage noch einmal ein.',
        zh: '继续加热到 **10 分钟**，再记录一次。',
        en: 'Keep heating up to **10 minutes** and record again.'
      },
      goal: s => s.records.some(r => r.mode === 'cond' && r.t >= 600),
      done: {
        de: 'Nach 10 Minuten: Kupfer 9, Aluminium 9, Eisen nur **5**, Glas **0**. Die äußeren Perlen am Eisenstab hängen noch: Eisen leitet die Wärme nur langsam nach, und ein Teil geht unterwegs an die Luft verloren. Ganz außen würde es selbst bei viel längerem Heizen keine 55 °C warm.',
        zh: '10 分钟后：铜 9 颗，铝 9 颗，铁只有 **5** 颗，玻璃 **0** 颗。铁棒外段的蜡珠还挂着：铁传导热量很慢，途中还有一部分散失到空气里。最外端即使加热更久也达不到 55 °C。',
        en: 'After 10 minutes: copper 9, aluminium 9, iron only **5**, glass **0**. The outer beads on the iron rod are still on: iron passes heat along only slowly, and some is lost to the air on the way. At the far end it would not reach 55 °C even with much longer heating.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Gute Wärmeleiter** sind alle Metalle, am besten Silber, Kupfer und Aluminium. **Schlechte Wärmeleiter** sind Glas, Holz, Kunststoff, Wasser und besonders **Luft**.\n\nDarauf beruht die [[waermedaemmung]]: Styropor, Wolle, Daunen und Doppelfenster halten viel ruhende Luft fest und lassen kaum Wärme durch. Kochtöpfe haben einen Boden aus Metall (gut leitend) und Griffe aus Kunststoff oder Holz (schlecht leitend).\n\nAuch das Gefühl täuscht deshalb: Ein Metallgeländer fühlt sich kälter an als Holz, weil es die Wärme schneller aus der Hand ableitet.',
        zh: '所有金属都是**热的良导体**，其中银、铜、铝最好。玻璃、木头、塑料、水，特别是**空气**，都是**热的不良导体**。\n\n[[waermedaemmung]]就是利用这一点：泡沫塑料、羊毛、羽绒和双层玻璃窗里存着大量静止的空气，几乎不让热量通过。锅底用金属（导热好），锅柄用塑料或木头（导热差）。\n\n冷热的感觉也会因此骗人：金属栏杆摸起来比木头凉，因为它更快地把手上的热导走。',
        en: '**Good conductors of heat** are all metals, best of all silver, copper and aluminium. **Poor conductors** are glass, wood, plastic, water and especially **air**.\n\n[[waermedaemmung]] is based on this: polystyrene, wool, down and double glazing hold a lot of still air and let hardly any heat through. Saucepans have a metal base (conducts well) and plastic or wooden handles (conduct poorly).\n\nThat is also why our sense fools us: a metal railing feels colder than wood because it draws heat out of the hand faster.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[waermeleitung]]: Wärme wandert durch einen Stoff von warm nach kalt, ohne dass sich der Stoff bewegt.</li><li>Metalle leiten Wärme gut (Kupfer am besten), Glas, Holz, Kunststoff und Luft schlecht.</li><li>[[waermedaemmung]] nutzt schlechte Leiter, vor allem eingeschlossene Luft.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[waermeleitung]]：热量从物体的高温部分传到低温部分，而物体本身不移动。</li><li>金属导热好（铜最好），玻璃、木头、塑料和空气导热差。</li><li>[[waermedaemmung]]利用的是热的不良导体，特别是封闭的空气。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[waermeleitung]]: heat travels through a material from warm to cold without the material moving.</li><li>Metals conduct heat well (copper best); glass, wood, plastic and air poorly.</li><li>[[waermedaemmung]] uses poor conductors, above all trapped air.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum hat eine Bratpfanne einen Griff aus Kunststoff?', zh: '为什么煎锅的手柄是塑料做的？', en: 'Why does a frying pan have a plastic handle?' },
          options: [{ de: 'Kunststoff leitet die Wärme schlecht.', zh: '塑料导热差。', en: 'Plastic conducts heat poorly.' }, { de: 'Kunststoff leitet die Wärme gut.', zh: '塑料导热好。', en: 'Plastic conducts heat well.' }, { de: 'Damit die Pfanne leichter ist.', zh: '为了让锅更轻。', en: 'To make the pan lighter.' }],
          answer: 0,
          explain: { de: 'Kunststoff ist ein schlechter Wärmeleiter. Die Hitze der Pfanne kommt kaum bis zur Hand. Ein Metallgriff würde schnell heiß.', zh: '塑料是热的不良导体。锅的热量几乎传不到手上。金属把手很快就会变烫。', en: 'Plastic is a poor conductor of heat. The heat of the pan hardly reaches the hand. A metal handle would get hot quickly.' }
        },
        {
          q: { de: 'Warum hält ein Wollpullover warm?', zh: '为什么羊毛衫保暖？', en: 'Why does a woollen jumper keep you warm?' },
          options: [{ de: 'Zwischen den Fasern ist viel ruhende Luft, die schlecht leitet.', zh: '纤维之间有大量静止的空气，而空气导热差。', en: 'There is a lot of still air between the fibres, which conducts poorly.' }, { de: 'Wolle erzeugt Wärme.', zh: '羊毛会产生热量。', en: 'Wool produces heat.' }, { de: 'Wolle leitet die Wärme besonders gut.', zh: '羊毛导热特别好。', en: 'Wool conducts heat especially well.' }],
          answer: 0,
          explain: { de: 'Wolle erzeugt keine Wärme. Zwischen den Fasern ist viel Luft eingeschlossen, die sich kaum bewegen kann – und ruhende Luft leitet Wärme sehr schlecht. So hält der Pullover die Körperwärme zurück.', zh: '羊毛本身不产生热量。纤维之间夹着许多几乎不能流动的空气——静止的空气导热很差。所以毛衣能把身体的热量留住。', en: 'Wool does not produce heat. A lot of air is trapped between the fibres and can hardly move – and still air conducts heat very poorly. So the jumper keeps the body\'s heat in.' }
        },
        {
          q: { de: 'Welcher Stoff ist der beste Wärmeleiter?', zh: '哪种物质导热最好？', en: 'Which material is the best conductor of heat?' },
          options: [{ de: 'Kupfer', zh: '铜', en: 'Copper' }, { de: 'Eisen', zh: '铁', en: 'Iron' }, { de: 'Glas', zh: '玻璃', en: 'Glass' }],
          answer: 0,
          explain: { de: 'Im Versuch kam die Wärme im Kupferstab am schnellsten an, im Eisen deutlich langsamer, im Glas praktisch gar nicht. Kupfer ist einer der besten Wärmeleiter überhaupt – darum haben gute Töpfe oft einen Kupferboden.', zh: '实验中热量在铜棒里传得最快，在铁棒里慢得多，在玻璃棒里几乎传不过去。铜是最好的导热体之一——所以好锅常常有铜底。', en: 'In the experiment the heat travelled fastest in the copper rod, much more slowly in iron, and practically not at all in glass. Copper is one of the best heat conductors of all – that is why good pans often have a copper base.' }
        }
      ]
    }
  ]
});
