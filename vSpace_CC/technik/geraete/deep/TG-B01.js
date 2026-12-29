/* TG-B01 · Wissen: Der Touchscreen */
Lab.deep({
  id: 'TG-B01',
  lead: {
    de: 'Das Glas hat keine Tasten und spürt keinen Druck. Es merkt nur, dass etwas Leitendes in der Nähe ist, und rechnet daraus auf den Zehntelmillimeter genau deinen Finger aus.',
    zh: '玻璃没有按键，也感觉不到压力。它只知道附近有个能导电的东西，却能由此把手指的位置算到十分之一毫米。',
    en: 'The glass has no keys and feels no pressure. It only notices that something conducting is near, and from this it works out your finger to a tenth of a millimetre.'
  },
  seen: {
    de: 'Was der Bildschirm bemerkt:\n\n<table><tr><th>Auf dem Glas</th><th>Signal</th><th>Warum?</th></tr><tr><td>Finger</td><td>stark</td><td>leitet, liegt nah an</td></tr><tr><td>Wollhandschuh</td><td>fast keins</td><td>Abstand zu groß</td></tr><tr><td>Plastikstift</td><td>keins</td><td>leitet nicht</td></tr><tr><td>Handschuh mit Metallfäden</td><td>stark</td><td>Fäden leiten</td></tr></table>\n\nEin Finger bei 12 mm wurde richtig erkannt, obwohl dort gar keine Leitung liegt. Bei zwei Fingern reichte es nicht, ganze Zeilen und Spalten zu messen: Zwei Geisterpunkte tauchten auf.',
    zh: '屏幕能感觉到什么：\n\n<table><tr><th>玻璃上的东西</th><th>信号</th><th>为什么？</th></tr><tr><td>手指</td><td>强</td><td>导电，贴得近</td></tr><tr><td>毛线手套</td><td>几乎没有</td><td>距离太大</td></tr><tr><td>塑料笔</td><td>没有</td><td>不导电</td></tr><tr><td>含金属丝的手套</td><td>强</td><td>金属丝导电</td></tr></table>\n\n手指放在 12 mm 处，虽然那里没有导线，位置仍然算对了。两根手指时，只测整行整列不够：出现了两个假的点。',
    en: 'What the screen notices:\n\n<table><tr><th>on the glass</th><th>signal</th><th>why?</th></tr><tr><td>finger</td><td>strong</td><td>conducts, lies close</td></tr><tr><td>woollen glove</td><td>almost none</td><td>distance too large</td></tr><tr><td>plastic pen</td><td>none</td><td>does not conduct</td></tr><tr><td>glove with metal threads</td><td>strong</td><td>the threads conduct</td></tr></table>\n\nA finger at 12 mm was recognised correctly although there is no line there at all. With two fingers it was not enough to measure whole rows and columns: two ghost points appeared.'
  },
  why: {
    de: '**Was speichern die Leitungen?** Zwei Leiter, die sich nahekommen, ohne sich zu berühren, können Ladung festhalten. So etwas heißt **Kondensator**. An jeder Kreuzung des Gitters sitzt ein winziger Kondensator.\n\n**Was tut der Finger?** Dein Körper besteht vor allem aus salzigem Wasser und leitet. Kommt er nahe, wird er selbst ein Teil des Kondensators und verändert, wie viel Ladung an dieser Stelle gespeichert wird. Die Änderung ist winzig, weniger als ein Milliardstel der Ladung, die durch eine Taschenlampe in einer Sekunde fließt. Der Chip misst sie trotzdem.\n\n**Warum ist die Messung so genau?** Eine Fingerkuppe ist breiter als der Abstand der Leitungen. Sie wirkt deshalb auf mehrere Leitungen zugleich, auf die nächste am stärksten. Aus allen Signalen bildet der Chip einen **gewichteten Mittelwert**: Jede Leitung stimmt mit ab, und starke Signale zählen mehr.\n\n**Woher kommen die Geisterpunkte?** Wer nur weiß „Spalte 2 und 6“ und „Zeile 2 und 6“, kennt nicht die Paare. Darum fragt das Gerät jede Kreuzung einzeln ab: Es schickt einen Impuls in Zeile 1 und horcht an allen Spalten, dann in Zeile 2 und so weiter.\n\n**Warum sieht man die Leitungen nicht?** Sie bestehen meist aus Indiumzinnoxid, einem Stoff, der leitet und trotzdem durchsichtig ist, wenn man ihn dünner als ein Tausendstel Millimeter aufträgt.\n\n**Und andere Bildschirme?** An manchen Kassen drückt man noch zwei biegsame Schichten zusammen. Dort klappt es auch mit Plastikstift und Handschuh, aber meist nur mit einem Punkt zugleich.',
    zh: '**导线储存了什么？** 两个导体靠得很近却不接触，就能留住电荷，这叫**电容器**。导线网的每个交叉点都是一个微小的电容器。\n\n**手指做了什么？** 人体主要是含盐的水，能导电。手指靠近时，自己也成了电容器的一部分，改变了这里储存的电荷。变化极小，不到手电筒一秒钟流过电荷的十亿分之一，但芯片仍然测得出来。\n\n**为什么测得这么准？** 指尖比导线间距宽，所以同时影响好几根线，最近的影响最大。芯片把所有信号算成一个**加权平均值**：每根线都参加投票，信号强的票更重。\n\n**假的点从哪里来？** 只知道“第 2、6 列”和“第 2、6 行”，并不知道怎么配对。所以设备逐个查询交叉点：先往第 1 行送一个脉冲，在所有列上听，再送第 2 行，依此类推。\n\n**为什么看不见导线？** 它们大多用氧化铟锡制成。这种材料能导电，涂得比千分之一毫米还薄时又是透明的。\n\n**别的屏幕呢？** 有些收银机的屏幕还是靠把两层软膜压在一起。那种用塑料笔、戴手套都行，但通常一次只能识别一个点。',
    en: '**What do the lines store?** Two conductors that come close without touching can hold charge. Such a thing is called a **capacitor**. At every crossing of the grid sits a tiny capacitor.\n\n**What does the finger do?** Your body consists mainly of salty water and conducts. When it comes near, it becomes part of the capacitor itself and changes how much charge is stored at this place. The change is tiny, less than a billionth of the charge that flows through a torch in one second. The chip measures it all the same.\n\n**Why is the measurement so precise?** A fingertip is wider than the spacing of the lines. So it acts on several lines at once, most strongly on the nearest. From all the signals the chip forms a **weighted mean**: every line has a vote, and strong signals count more.\n\n**Where do the ghost points come from?** If you only know "columns 2 and 6" and "rows 2 and 6", you do not know the pairs. That is why the device asks every crossing by itself: it sends a pulse into row 1 and listens at all the columns, then into row 2 and so on.\n\n**Why can\'t you see the lines?** They usually consist of indium tin oxide, a material that conducts and is still transparent if it is applied thinner than a thousandth of a millimetre.\n\n**And other screens?** At some tills you still press two flexible layers together. There it also works with a plastic pen and a glove, but usually only with one point at a time.'
  },
  formula: {
    intro: { de: 'Wie aus Signalen ein Ort wird:', zh: '怎样把信号变成位置：', en: 'How signals become a position:' },
    eq: {
      de: 'Ort = Summe (Signal · Lage der Leitung) : Summe der Signale',
      zh: '位置 = （信号 · 导线位置）之和 : 信号之和',
      en: 'position = sum (signal · place of the line) : sum of the signals'
    },
    read: {
      de: 'Je stärker das Signal einer Leitung, desto mehr zieht sie das Ergebnis zu sich.',
      zh: '某根线的信号越强，结果就越靠近它。',
      en: 'The stronger the signal of a line, the more it pulls the result towards itself.'
    },
    symbols: [
      [
        { de: 'Signal', zh: '信号', en: 'signal' },
        { de: 'Änderung der gespeicherten Ladung, hier von 0 bis 100', zh: '储存电荷的变化，这里从 0 到 100', en: 'change of the stored charge, here from 0 to 100' }
      ]
    ],
    example: {
      de: 'Die Leitungen bei 10 mm und 15 mm melden 80 und 60, die anderen fast nichts.\n\n1. Signal mal Lage: 80 · 10 + 60 · 15 = 1700\n\n2. Summe der Signale: 80 + 60 = 140\n\n3. Ort: 1700 : 140 ≈ 12,1 mm\n\nDer Finger lag bei 12 mm. Das Ergebnis stimmt auf ein Zehntel genau.',
      zh: '10 mm 和 15 mm 处的线报告 80 和 60，其他几乎为零。\n\n1. 信号乘位置：80 · 10 + 60 · 15 = 1700\n\n2. 信号之和：80 + 60 = 140\n\n3. 位置：1700 : 140 ≈ 12.1 mm\n\n手指其实在 12 mm 处，结果准确到十分之一毫米。',
      en: 'The lines at 10 mm and 15 mm report 80 and 60, the others almost nothing.\n\n1. Signal times place: 80 · 10 + 60 · 15 = 1700\n\n2. Sum of the signals: 80 + 60 = 140\n\n3. Position: 1700 : 140 ≈ 12.1 mm\n\nThe finger was at 12 mm. The result is right to a tenth.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man muss fest drücken, damit es klappt.“', zh: '“要用力按才行。”', en: '"You have to press hard for it to work."' },
      fix: {
        de: 'Druck spielt keine Rolle. Fest gedrückt liegt nur mehr Haut auf.',
        zh: '压力不起作用，用力按只是让更多皮肤贴上去。',
        en: 'Pressure does not matter. Pressing hard only puts more skin on the glass.'
      }
    },
    {
      claim: { de: '„Der Bildschirm erkennt die Wärme der Hand.“', zh: '“屏幕感觉到手的温度。”', en: '"The screen recognises the warmth of the hand."' },
      fix: {
        de: 'Auch eine kalte Wurst oder ein Metalllöffel in der Hand funktionieren.',
        zh: '一根冷香肠或手里拿着的金属勺也管用。',
        en: 'A cold sausage or a metal spoon held in the hand works too.'
      }
    },
    {
      claim: { de: '„Durch den Finger fließt spürbar Strom.“', zh: '“手指上有感觉得到的电流。”', en: '"A noticeable current flows through the finger."' },
      fix: {
        de: 'Zwischen Finger und Leitung liegt Glas. Es verschieben sich nur winzige Ladungen.',
        zh: '手指和导线之间隔着玻璃，只有极少的电荷在移动。',
        en: 'There is glass between finger and line. Only tiny charges shift.'
      }
    }
  ],
  life: {
    de: '**Forschen.** Tippe mit einem Löffel, einem Radiergummi, einer Möhre und einem Bleistift. Welche Dinge wirken? Halte sie dabei fest in der Hand.\n\n**Alufolie.** Wickle Folie um einen Plastikstift, bis sie deine Finger berührt. Aus dem nutzlosen Stift wird ein Eingabestift.\n\n**Regen.** Tropfen auf dem Glas werden als Finger gedeutet. Gute Geräte erkennen das Muster und schalten in einen Nassmodus.\n\n**Laptop.** Das Touchpad arbeitet genauso, nur ohne Bild darunter.',
    zh: '**做研究。** 用勺子、橡皮、胡萝卜和铅笔点屏幕。哪些管用？要用手紧紧握住它们。\n\n**铝箔。** 把铝箔裹在塑料笔上，一直裹到碰到你的手指。没用的笔就变成了触控笔。\n\n**下雨。** 玻璃上的水滴会被当成手指。好的设备能认出这种图样，切换到湿手模式。\n\n**笔记本电脑。** 触控板的原理一样，只是下面没有画面。',
    en: '**Do research.** Tap with a spoon, a rubber, a carrot and a pencil. Which things work? Hold them firmly in your hand.\n\n**Aluminium foil.** Wrap foil round a plastic pen until it touches your fingers. The useless pen becomes a stylus.\n\n**Rain.** Drops on the glass are taken for fingers. Good devices recognise the pattern and switch to a wet mode.\n\n**Laptop.** The touchpad works in the same way, only without a picture below.'
  },
  quiz: [
    {
      q: {
        de: 'Die Leitungen bei 20 mm und 25 mm melden 30 und 90, die anderen nichts. Wo liegt der Finger?',
        zh: '20 mm 和 25 mm 处的线报告 30 和 90，其他为零。手指在哪里？',
        en: 'The lines at 20 mm and 25 mm report 30 and 90, the others nothing. Where is the finger?'
      },
      options: [{ de: '22,5 mm', zh: '22.5 mm', en: '22.5 mm' }, { de: '23,75 mm', zh: '23.75 mm', en: '23.75 mm' }, { de: '25 mm', zh: '25 mm', en: '25 mm' }],
      answer: 1,
      explain: { de: '(30 · 20 + 90 · 25) : 120 = 23,75', zh: '(30 · 20 + 90 · 25) : 120 = 23.75', en: '(30 · 20 + 90 · 25) : 120 = 23.75' }
    },
    {
      q: {
        de: 'Warum trägt man im Winter Handschuhe mit Metallfäden in den Fingerspitzen?',
        zh: '为什么冬天的触屏手套在指尖织入金属丝？',
        en: 'Why do winter gloves have metal threads in the fingertips?'
      },
      options: [
        { de: 'Sie sind wärmer.', zh: '更暖和。', en: 'They are warmer.' },
        { de: 'Sie drücken stärker auf das Glas.', zh: '压玻璃压得更重。', en: 'They press harder on the glass.' },
        { de: 'Sie verbinden die Haut leitend mit der Außenseite.', zh: '把皮肤和手套外面用导体连起来。', en: 'They connect the skin to the outside by a conductor.' }
      ],
      answer: 2,
      explain: { de: 'So reicht dein leitender Körper bis ans Glas.', zh: '这样你这个导体就一直延伸到玻璃上。', en: 'In this way your conducting body reaches the glass.' }
    },
    {
      q: {
        de: 'Zwei Finger liegen genau in derselben Spalte, aber in verschiedenen Zeilen. Gemessen werden nur ganze Zeilen und Spalten. Gibt es Geisterpunkte?',
        zh: '两根手指正好在同一列，但在不同的行。只测整行整列。会有假的点吗？',
        en: 'Two fingers lie in exactly the same column but in different rows. Only whole rows and columns are measured. Are there ghost points?'
      },
      options: [
        { de: 'Nein, es gibt nur zwei Kreuzungen.', zh: '没有，只有两个交叉点。', en: 'No, there are only two crossings.' },
        { de: 'Ja, einen.', zh: '有，一个。', en: 'Yes, one.' },
        { de: 'Ja, zwei.', zh: '有，两个。', en: 'Yes, two.' }
      ],
      answer: 0,
      explain: { de: 'Eine Spalte mal zwei Zeilen ergibt zwei Punkte.', zh: '一列乘两行等于两个点。', en: 'One column times two rows gives two points.' }
    }
  ],
  ledger: [
    { v: 1700, calc: () => 80 * 10 + 60 * 15, note: '' },
    { v: 140, calc: () => 80 + 60, note: '' },
    { v: 12.1, calc: () => 1700 / 140, note: '' },
    { v: 23.75, calc: () => (30 * 20 + 90 * 25) / 120, note: '' }
  ]
});
