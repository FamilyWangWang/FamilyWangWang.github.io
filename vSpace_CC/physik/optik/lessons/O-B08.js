/* O-B08 · Farben und Spektrum / 颜色与光谱 / Colours and the spectrum */
Lab.lesson({
  id: 'O-B08',
  requires: ['sims/colors.js', { src: 'sims/colors3d.js', module: true }],
  sim: () => Sims.colors3d({ mode: 'prism', filter: 'none' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'prism', filter: 'none', hide: true, locked: ['filter'] },
      text: {
        de: 'Sonnenlicht und das Licht einer Glühlampe nennen wir **weiß**. Aber ist weißes Licht wirklich „eine“ Farbe?\n\nIsaac Newton hat das um 1670 untersucht: Er ließ einen schmalen Lichtstrahl durch ein **[[prisma]]** aus Glas fallen – genau wie hier im abgedunkelten Raum.',
        zh: '太阳光和白炽灯的光，我们叫它**白光**。可白光真的只是“一种”颜色吗？\n\n牛顿在 1670 年前后研究过这个问题：他让一束很窄的光穿过一块玻璃**[[prisma]]**——就像这里暗室里的实验一样。',
        en: 'We call sunlight and the light of a light bulb **white**. But is white light really "one" colour?\n\nIsaac Newton investigated this around 1670: he let a narrow beam of light pass through a glass **[[prisma]]** – just like here in the darkened room.'
      }
    },
    {
      type: 'predict',
      sim: { hide: true, locked: ['filter'] },
      text: {
        de: 'Was siehst du auf dem Schirm hinter dem Prisma?',
        zh: '棱镜后面的光屏上会出现什么？',
        en: 'What do you see on the screen behind the prism?'
      },
      options: [
        { de: 'Ein Farbband wie beim Regenbogen', zh: '一条像彩虹一样的彩色光带', en: 'A band of colours like a rainbow' },
        { de: 'Einen weißen Fleck, nur etwas verschoben', zh: '一个白色光斑，只是位置偏了一点', en: 'A white spot, just shifted a little' },
        { de: 'Einen blauen Fleck, weil Glas bläulich ist', zh: '一个蓝色光斑，因为玻璃有点发蓝', en: 'A blue spot, because glass is bluish' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['filter'] },
      text: {
        de: 'Das weiße Licht wird in ein Farbband zerlegt: das **[[spektrum]]**. Die Farben sind immer in derselben Reihenfolge:\n\n**Rot – Orange – Gelb – Grün – Blau – Violett**\n\nWeißes Licht ist also eine **Mischung** aus all diesen Farben. Das Prisma bricht jede Farbe etwas anders: **Rot am schwächsten, Violett am stärksten**. Darum laufen sie auseinander. Das nennt man [[dispersion]]. (Im Modell ist die Auffächerung etwas verstärkt, damit man sie besser sieht.)\n\nGenau so entsteht ein **Regenbogen** – die vielen Regentropfen wirken wie kleine Prismen.',
        zh: '白光被分解成一条彩色光带：**[[spektrum]]**。颜色的顺序总是一样的：\n\n**红 – 橙 – 黄 – 绿 – 蓝 – 紫**\n\n所以白光是所有这些颜色**混合**而成的。棱镜对每种颜色的折射程度略有不同：**红光偏折最小，紫光偏折最大**，于是它们就分开了。这叫做[[dispersion]]。（为了看得更清楚，模型里把色散效果放大了一些。）\n\n**彩虹**也是这样形成的——无数雨滴就像一个个小棱镜。',
        en: 'The white light is split into a band of colours: the **[[spektrum]]**. The colours always come in the same order:\n\n**red – orange – yellow – green – blue – violet**\n\nSo white light is a **mixture** of all these colours. The prism bends each colour a little differently: **red the least, violet the most**. That is why they spread apart. This is called [[dispersion]]. (The model exaggerates the spreading a little so it is easier to see.)\n\nThis is exactly how a **rainbow** forms – the many raindrops act like little prisms.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Stelle einen **roten Farbfilter** vor die Lampe. Was bleibt vom Spektrum übrig?',
        zh: '在光源前放一块**红色滤色片**。光谱还剩下什么？',
        en: 'Put a **red colour filter** in front of the lamp. What is left of the spectrum?'
      },
      goal: s => s.filter === 'red',
      done: {
        de: 'Nur der rote Teil. Der Filter **färbt** das Licht nicht rot – er **lässt nur das rote Licht durch** und schluckt (absorbiert) alle anderen Farben. Probiere auch Grün und Blau.',
        zh: '只剩下红色部分。滤色片并没有把光**染**成红色——它**只让红光通过**，把其他颜色都吸收掉了。也试试绿色和蓝色的滤色片。',
        en: 'Only the red part. The filter does not **dye** the light red – it **only lets red light through** and swallows (absorbs) all the other colours. Try green and blue as well.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['filter'] },
      text: {
        de: 'Jetzt stellst du einen roten **und** einen grünen Filter hintereinander. Was kommt durch?',
        zh: '现在把红色**和**绿色两块滤色片叠在一起。能通过什么光？',
        en: 'Now you put a red **and** a green filter one behind the other. What gets through?'
      },
      options: [
        { de: '(Fast) gar nichts', zh: '（几乎）什么都过不去', en: '(Almost) nothing' },
        { de: 'Gelbes Licht', zh: '黄光', en: 'Yellow light' },
        { de: 'Rotes und grünes Licht', zh: '红光和绿光', en: 'Red and green light' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Probiere es aus: Wähle „rot + grün“.',
        zh: '试一试：选择“红 + 绿”。',
        en: 'Try it: choose "red + green".'
      },
      goal: s => s.filter === 'redgreen',
      done: {
        de: 'Der rote Filter lässt nur Rot durch – und genau das schluckt der grüne Filter. Es bleibt **kein Licht** übrig. Filter nehmen immer nur Farben **weg**.',
        zh: '红色滤色片只让红光通过——而绿色滤色片正好把红光吸收了。结果**一点光也不剩**。滤色片只会把颜色**去掉**。',
        en: 'The red filter only lets red through – and the green filter swallows exactly that. **No light** is left. Filters only ever **take away** colours.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'mix', r: true, g: false, b: false, stick: false, locked: ['r', 'g', 'b', 'stick'] },
      text: {
        de: '**Farben mischen mit Licht**\n\nUmgekehrt kann man farbiges Licht auch **zusammenmischen**. Hier stehen drei Scheinwerfer: **rot, grün und blau**. Ihre Lichtflecke überlappen sich auf einem weißen Schirm.\n\nDort, wo sich zwei Lichtflecke überlagern, **addiert** sich das Licht. Das heißt [[additiv]] Farbmischung.',
        zh: '**用光来混合颜色**\n\n反过来，也可以把彩色的光**混合**在一起。这里有三盏聚光灯：**红、绿、蓝**。它们的光斑在白色光屏上互相重叠。\n\n两个光斑重叠的地方，光会**相加**。这叫做[[additiv]]。',
        en: '**Mixing colours with light**\n\nConversely, coloured light can also be **mixed together**. Here are three spotlights: **red, green and blue**. Their light spots overlap on a white screen.\n\nWhere two light spots overlap, the light **adds up**. This is called [[additiv]] colour mixing.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['r', 'g', 'b', 'stick'] },
      text: {
        de: 'Welche Farbe entsteht, wenn sich **rotes und grünes** Licht mischen?',
        zh: '**红光和绿光**混合，会得到什么颜色？',
        en: 'What colour do you get when **red and green** light mix?'
      },
      options: [
        { de: 'Gelb', zh: '黄色', en: 'Yellow' },
        { de: 'Braun', zh: '棕色', en: 'Brown' },
        { de: 'Schwarz', zh: '黑色', en: 'Black' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['stick'] },
      text: {
        de: 'Schalte genau die Lampen ein, die zusammen **Gelb** ergeben, und schau auf die Mitte des Schirms.',
        zh: '只打开能混合出**黄色**的那几盏灯，看看光屏的中间。',
        en: 'Switch on exactly the lamps that together make **yellow**, and look at the middle of the screen.'
      },
      goal: s => s.r && s.g && !s.b,
      done: {
        de: 'Rot + Grün = **Gelb**! Mit Farbkasten-Farben würde das Braun ergeben – Licht mischt sich anders als Malfarben. Licht wird **addiert**, Malfarben **schlucken** Licht.',
        zh: '红 + 绿 = **黄**！要是用颜料混合，会得到棕色——光的混合和颜料不一样。光是**相加**的，颜料则是**吸收**光。',
        en: 'Red + green = **yellow**! With paints this would give brown – light mixes differently from paint. Light is **added**, paints **swallow** light.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['stick'] },
      text: {
        de: 'Und jetzt: Mische **Weiß**.',
        zh: '现在：混合出**白色**。',
        en: 'And now: mix **white**.'
      },
      goal: s => s.r && s.g && s.b,
      done: {
        de: 'Rot + Grün + Blau = **Weiß**. Diese drei heißen **Grundfarben** der Lichtmischung. Schau mit einer Lupe auf einen Handy- oder Fernsehbildschirm: Er besteht nur aus winzigen roten, grünen und blauen Punkten (RGB)!',
        zh: '红 + 绿 + 蓝 = **白**。这三种颜色叫做光的**三原色**。用放大镜看看手机或电视屏幕：它是由许多极小的红、绿、蓝点组成的（RGB）！',
        en: 'Red + green + blue = **white**. These three are the **primary colours** of light. Look at a phone or TV screen with a magnifier: it consists only of tiny red, green and blue dots (RGB)!'
      }
    },
    {
      type: 'task',
      sim: { r: true, g: true, b: true, locked: [] },
      text: {
        de: 'Stelle einen weißen **Stab** vor den Schirm. Welche Farben haben seine Schatten?',
        zh: '在光屏前放一根白色的**杆**。它的影子是什么颜色？',
        en: 'Put a white **rod** in front of the screen. What colours are its shadows?'
      },
      goal: s => s.stick && s.r && s.g && s.b,
      done: {
        de: 'Drei **farbige Schatten**! Jedem Schatten fehlt das Licht **einer** Lampe: Wo Rot fehlt, mischen sich Grün + Blau zu **Cyan**; wo Grün fehlt, ergibt Rot + Blau **Magenta**; wo Blau fehlt, Rot + Grün **Gelb**. Schalte einzelne Lampen aus und beobachte, welcher Schatten verschwindet.',
        zh: '三个**彩色的影子**！每个影子里都缺了**一盏**灯的光：缺红光的地方，绿 + 蓝混合成**青色**；缺绿光的地方，红 + 蓝是**品红**；缺蓝光的地方，红 + 绿是**黄色**。关掉某一盏灯，看看哪个影子消失了。',
        en: 'Three **coloured shadows**! Each shadow is missing the light of **one** lamp: where red is missing, green + blue mix to **cyan**; where green is missing, red + blue give **magenta**; where blue is missing, red + green give **yellow**. Switch off single lamps and watch which shadow disappears.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Weißes Licht ist eine Mischung aller Spektralfarben. Ein Prisma zerlegt es (Dispersion).</li><li>Ein Farbfilter lässt nur seine Farbe durch und **absorbiert** die anderen.</li><li>Ein Gegenstand sieht rot aus, weil er nur rotes Licht zurückwirft und die anderen Farben schluckt. Im grünen Licht sieht eine rote Tomate darum fast **schwarz** aus.</li><li>Additive Farbmischung: Rot + Grün = Gelb, Grün + Blau = Cyan, Rot + Blau = Magenta, alle drei = Weiß.</li></ul>',
        zh: '**小结**\n\n<ul><li>白光是所有光谱色混合而成的，棱镜能把它分解开（色散）。</li><li>滤色片只让自己颜色的光通过，把其他颜色**吸收**掉。</li><li>物体看起来是红色，是因为它只反射红光、吸收其他颜色的光。所以在绿光下，红番茄看起来几乎是**黑色**的。</li><li>光的加色混合：红 + 绿 = 黄，绿 + 蓝 = 青，红 + 蓝 = 品红，三种一起 = 白。</li></ul>',
        en: '**Summary**\n\n<ul><li>White light is a mixture of all spectral colours. A prism splits it (dispersion).</li><li>A colour filter only lets its own colour through and **absorbs** the others.</li><li>An object looks red because it only sends back red light and swallows the other colours. That is why a red tomato looks almost **black** in green light.</li><li>Additive colour mixing: red + green = yellow, green + blue = cyan, red + blue = magenta, all three = white.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Farbe wird von einem Prisma am stärksten gebrochen?', zh: '经过棱镜时，哪种颜色偏折得最厉害？', en: 'Which colour is bent most strongly by a prism?' },
          options: [{ de: 'Violett', zh: '紫色', en: 'violet' }, { de: 'Rot', zh: '红色', en: 'red' }, { de: 'Gelb', zh: '黄色', en: 'yellow' }],
          answer: 0,
          explain: { de: 'Glas bricht kurzwelliges Licht stärker als langwelliges. Violett wird also am stärksten abgelenkt, Rot am schwächsten – so entsteht die Farbfolge im Spektrum.', zh: '玻璃对短波光的折射比对长波光强。所以紫光偏折最大，红光偏折最小——这样就形成了光谱的颜色顺序。', en: 'Glass refracts short-wavelength light more strongly than long-wavelength light. Violet is therefore deflected most, red least – that produces the order of colours in the spectrum.' }
        },
        {
          q: { de: 'Eine rote Tomate liegt im rein grünen Licht. Wie sieht sie aus?', zh: '一个红番茄放在纯绿光下。它看起来是什么颜色？', en: 'A red tomato lies in pure green light. What does it look like?' },
          options: [{ de: 'fast schwarz', zh: '几乎是黑色', en: 'almost black' }, { de: 'rot', zh: '红色', en: 'red' }, { de: 'gelb', zh: '黄色', en: 'yellow' }],
          answer: 0,
          explain: { de: 'Sie wirft nur rotes Licht zurück – und rotes Licht ist keines da.', zh: '它只反射红光——而这里根本没有红光。', en: 'It only sends back red light – and there is no red light.' }
        },
        {
          q: { de: 'Ein Bildschirmpunkt soll gelb leuchten. Welche Lämpchen leuchten?', zh: '屏幕上的一个点要显示黄色。哪些小灯要亮？', en: 'A screen pixel should glow yellow. Which tiny lights are on?' },
          options: [{ de: 'rot und grün', zh: '红和绿', en: 'red and green' }, { de: 'nur gelb', zh: '只有黄', en: 'only yellow' }, { de: 'grün und blau', zh: '绿和蓝', en: 'green and blue' }],
          answer: 0,
          explain: { de: 'Ein Bildschirm hat nur rote, grüne und blaue Lämpchen. Rot und Grün zusammen ergeben für unser Auge Gelb (additive Farbmischung). Grün und Blau ergäben Cyan.', zh: '屏幕上只有红、绿、蓝三种小灯。红光和绿光混合，在我们眼里就是黄色（加色混合）。绿光和蓝光混合则是青色。', en: 'A screen only has red, green and blue lamps. Red and green together look yellow to our eye (additive colour mixing). Green and blue would give cyan.' }
        },
        {
          q: { de: 'Was macht ein blauer Farbfilter mit weißem Licht?', zh: '蓝色滤色片对白光起什么作用？', en: 'What does a blue colour filter do to white light?' },
          options: [{ de: 'Er lässt nur das Blau durch und schluckt die anderen Farben.', zh: '只让蓝光通过，吸收其他颜色。', en: 'It only lets blue through and swallows the other colours.' }, { de: 'Er färbt alle Farben blau.', zh: '把所有颜色都染成蓝色。', en: 'It dyes all colours blue.' }, { de: 'Er macht das Licht heller.', zh: '让光变得更亮。', en: 'It makes the light brighter.' }],
          answer: 0,
          explain: { de: 'Ein Filter färbt nichts, er nimmt nur weg: Von den Farben im weißen Licht lässt er nur das Blau durch und verschluckt den Rest. Das Licht dahinter ist deshalb dunkler, nicht heller.', zh: '滤色片不会给光“染色”，它只会去掉一部分：在白光的各种颜色中，它只让蓝光通过，把其余的吸收掉。所以透过它的光更暗，而不是更亮。', en: 'A filter does not colour anything, it only takes away: of the colours in white light it lets only the blue through and absorbs the rest. The light behind it is therefore darker, not brighter.' }
        }
      ]
    }
  ]
});
