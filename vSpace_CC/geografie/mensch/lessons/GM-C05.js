/* GM-C05 · Tagebau: eine Grube wandert durchs Land / 露天矿：会移动的大坑 / Open-cast mining: a pit moves across the land */
Lab.lesson({
  id: 'GM-C05',
  requires: [{ src: 'sims/tagebau3d.js', module: true }],
  sim: () => Sims.tagebau3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'grube', jahr: 0, reset: true, locked: ['jahr'] },
      text: {
        de: 'Felder, ein Dorf mit Kirche, darunter eine dunkle Schicht: **Braunkohle**. Sie entstand vor rund 15 Millionen Jahren aus Mooren und Sumpfwäldern.\n\nSie liegt flach, aber unter dicken Schichten Sand und Kies. Die blaue Linie zeigt das Grundwasser.',
        zh: '农田、带教堂的村庄，下面是一层深色的东西：**褐煤**。它是大约 1500 万年前由沼泽和湿地森林变成的。\n\n它埋得不算深，但上面盖着厚厚的沙子和砾石。蓝线表示地下水位。',
        en: 'Fields, a village with a church, and beneath them a dark layer: **lignite**, also called brown coal. It formed about 15 million years ago from bogs and swamp forests.\n\nIt does not lie deep, but it is covered by thick layers of sand and gravel. The blue line shows the groundwater.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'grube', jahr: 0, hide: true, locked: ['jahr'] },
      text: {
        de: 'In diesem Modell muss für **eine Tonne** Kohle Erde weggebaggert werden. Wie viel ungefähr?',
        zh: '在这个模型里，挖**一吨**煤要先挖走多少土？',
        en: 'In this model earth has to be dug away for **one tonne** of coal. Roughly how much?'
      },
      options: [
        { de: 'eine Schubkarre voll', zh: '一手推车', en: 'a wheelbarrow full' },
        { de: '5 m³, Dutzende Badewannen voll', zh: '5 m³，相当于几十个浴缸', en: '5 m³, dozens of bathtubs full' },
        { de: 'gar keine', zh: '完全不用', en: 'none at all' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'grube', jahr: 0, reset: true },
      text: {
        de: 'Lass die Bagger **40 Jahre** arbeiten. Achte auf das Dorf, das Grundwasser und das Land **hinter** der Grube.',
        zh: '让挖掘机工作 **40 年**。注意村庄、地下水，以及大坑**后面**的土地。',
        en: 'Let the excavators work for **40 years**. Watch the village, the groundwater and the land **behind** the pit.'
      },
      goal: s => [10, 20, 30, 40].every(j => s.seen.includes('g:' + j)),
      done: {
        de: 'Die Grube **wandert**: Vorne wird abgegraben, hinten mit derselben Erde wieder aufgefüllt. Dort wachsen neue Felder und Wälder. Das Dorf aber ist fort, seine Bewohner mussten umziehen. Und Pumpen senken ringsum das Grundwasser, damit die Grube nicht vollläuft.',
        zh: '大坑会**移动**：前面挖开，后面用同样的土回填，在那里长出新的农田和树林。可是村庄没有了，居民不得不搬走。为了不让坑里灌满水，水泵把周围的地下水位也降低了。',
        en: 'The pit **moves**: at the front it is dug, at the back it is filled again with the same earth. New fields and forests grow there. But the village is gone, and its inhabitants had to move. And pumps lower the groundwater all around so that the pit does not fill with water.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'see', quelle: 'g', jahre: 0, hide: true, locked: ['quelle', 'jahre'] },
      text: {
        de: 'Nach 40 Jahren ist Schluss. Warum kann man das **letzte** Loch nicht einfach wieder zuschütten?',
        zh: '40 年后开采结束。**最后**那个坑为什么不能直接填平？',
        en: 'After 40 years it is over. Why can the **last** hole not simply be filled in again?'
      },
      options: [
        { de: 'Weil die Bagger kaputt sind.', zh: '因为挖掘机坏了。', en: 'Because the excavators are broken.' },
        { de: 'Weil es verboten ist.', zh: '因为法律禁止。', en: 'Because it is forbidden.' },
        { de: 'Weil die Masse der Kohle fehlt.', zh: '因为煤已经被拿走，土不够了。', en: 'Because the mass of the coal is missing.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'see', quelle: 'g', jahre: 0, reset: true },
      text: {
        de: 'Die Pumpen sind aus, ein See entsteht. Wie lange dauert es, bis er **voll** ist: nur mit Grundwasser, und mit Hilfe des Flusses?',
        zh: '水泵关掉了，坑变成湖。要多久才**蓄满**：只靠地下水？再加上河水呢？',
        en: 'The pumps are off, a lake forms. How long does it take until it is **full**: only with groundwater, and with help from the river?'
      },
      goal: s => s.seen.includes('s:g:40') && s.seen.includes('s:f:10'),
      done: {
        de: '40 Jahre allein, 10 Jahre mit Flusswasser. Schnelles Füllen hat noch einen Vorteil: Das Wasser stützt die steilen Ufer, sonst können sie abrutschen. Und in den Kippen steckt ein Mineral, das an der Luft **Säure** bildet. Flusswasser verdünnt sie.',
        zh: '只靠地下水要 40 年，加上河水只要 10 年。快速注水还有一个好处：水能撑住陡峭的岸坡，否则可能滑坡。回填土里还有一种矿物，接触空气会生成**酸**，河水能把它稀释。',
        en: '40 years alone, 10 years with river water. Filling quickly has another advantage: the water supports the steep banks, which could otherwise slide. And the filled-up ground contains a mineral that forms **acid** in air. River water dilutes it.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'see', quelle: 'f', jahre: 0, reset: true, locked: ['quelle'] },
      text: {
        de: 'In trockenen Sommern hat der Fluss selbst zu wenig Wasser. Stell den See auf **voll** und überlege: Wem fehlt das Wasser in dieser Zeit?',
        zh: '在干旱的夏天，河里自己也缺水。把湖调到**蓄满**，想一想：这段时间谁会缺水？',
        en: 'In dry summers the river itself has too little water. Set the lake to **full** and think: who lacks the water during this time?'
      },
      goal: s => s.jahre >= 10 && s.seen.includes('s:f:' + s.jahre),
      done: {
        de: 'In unserem Modell nimmt der See dem Fluss jedes Jahr 60 Millionen m³ ab. Das fehlt flussabwärts: Städten, Schiffen, Fischen. Darum darf in Dürrezeiten oft gar nichts entnommen werden, und das Füllen dauert länger als geplant.',
        zh: '在我们的模型里，湖每年从河里取走 6000 万 m³ 水。下游的城市、船只和鱼就少了这些水。所以干旱时常常完全不准取水，蓄水也就比计划更慢。',
        en: 'In our model the lake takes 60 million m³ from the river every year. That is missing downstream: for cities, ships, fish. So in times of drought often nothing at all may be taken, and filling takes longer than planned.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'see', quelle: 'f', jahre: 40, locked: ['quelle', 'jahre'] },
      text: {
        de: 'In der Lausitz und bei Leipzig sind aus alten Tagebauen große Seenlandschaften entstanden, mit Stränden und Segelbooten. Im Rheinland soll einer der größten Seen Deutschlands folgen.\n\nBraunkohle setzt beim Verbrennen besonders viel [[co2]] frei. Deutschland will deshalb spätestens 2038 aus der Kohle aussteigen, im Rheinland schon 2030.',
        zh: '在劳西茨和莱比锡附近，旧露天矿变成了大片湖区，有沙滩和帆船。莱茵兰地区将来也会出现德国最大的湖泊之一。\n\n褐煤燃烧时放出的[[co2]]特别多。所以德国计划最晚在 2038 年停止用煤，莱茵兰地区在 2030 年就停止。',
        en: 'In Lusatia and near Leipzig large lake districts with beaches and sailing boats have developed from old mines. In the Rhineland one of the largest lakes in Germany is to follow.\n\nBurning lignite releases an especially large amount of [[co2]]. That is why Germany wants to give up coal by 2038 at the latest, and in the Rhineland as early as 2030.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum pumpt man rund um einen Tagebau Grundwasser ab?', zh: '为什么要抽走露天矿周围的地下水？', en: 'Why is groundwater pumped away around an open-cast mine?' },
          options: [
            { de: 'Sonst liefe die Grube voll.', zh: '否则坑里会灌满水。', en: 'Otherwise the pit would fill with water.' },
            { de: 'Damit die Kohle trocken brennt.', zh: '为了让煤干得能烧。', en: 'So that the coal burns dry.' },
            { de: 'Damit Brunnen tiefer werden.', zh: '为了让水井更深。', en: 'So that wells become deeper.' }
          ],
          answer: 0,
          explain: { de: 'Die Sohle liegt weit unter dem natürlichen Grundwasserspiegel.', zh: '坑底远低于天然的地下水位。', en: 'The floor lies far below the natural water table.' }
        },
        {
          q: { de: 'Was geschieht mit dem Land hinter der wandernden Grube?', zh: '大坑移动过后，后面的土地怎么样了？', en: 'What happens to the land behind the moving pit?' },
          options: [
            { de: 'Es bleibt für immer ein Loch.', zh: '永远是个坑。', en: 'It stays a hole for ever.' },
            { de: 'Es wird aufgefüllt und neu bepflanzt.', zh: '被回填并重新种上植物。', en: 'It is filled and planted again.' },
            { de: 'Es wird zum Meer.', zh: '变成海。', en: 'It becomes sea.' }
          ],
          answer: 1,
          explain: { de: 'Der Abraum von vorne füllt das Loch hinten.', zh: '前面挖出的土填到后面的坑里。', en: 'The overburden from the front fills the hole at the back.' }
        },
        {
          q: {
            de: 'Ein Restloch fasst 600 Millionen m³. Jedes Jahr kommen 30 Millionen m³ dazu. Wann ist es voll?',
            zh: '一个残留坑能装 6 亿 m³，每年流入 3000 万 m³。多久蓄满？',
            en: 'A remaining hole holds 600 million m³. Every year 30 million m³ are added. When is it full?'
          },
          options: [
            { de: 'nach 2 Jahren', zh: '2 年后', en: 'after 2 years' },
            { de: 'nach 18 Jahren', zh: '18 年后', en: 'after 18 years' },
            { de: 'nach 20 Jahren', zh: '20 年后', en: 'after 20 years' }
          ],
          answer: 2,
          explain: { de: '600 : 30 = 20.', zh: '600 : 30 = 20。', en: '600 : 30 = 20.' }
        }
      ]
    }
  ]
});
