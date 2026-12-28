/* TB-B03 · Wissen: Turmkräne */
Lab.deep({
  id: 'TB-B03',
  lead: {
    de: 'Ein Turmkran ist ein riesiger Hebel, der niemals ganz im Gleichgewicht ist. Gerade das macht ihn sicher.',
    zh: '塔吊是一根巨大的杠杆，从来没有完全平衡过。恰恰因为这样，它才安全。',
    en: 'A tower crane is a huge lever that is never quite balanced. This is exactly what makes it safe.'
  },
  seen: {
    de: 'Der Begrenzer erlaubt höchstens 100 t·m:\n\n<table><tr><th>Last</th><th>weitester Abstand</th><th>Last · Abstand</th></tr><tr><td>8 t</td><td>12,5 m</td><td>100 t·m</td></tr><tr><td>4 t</td><td>25 m</td><td>100 t·m</td></tr><tr><td>2 t</td><td>50 m</td><td>100 t·m</td></tr></table>\n\nBeim Gegengewicht passten nur 10 t. Mit 5 t kippte der beladene Kran nach vorn, mit 15 t der leere nach hinten.',
    zh: '限制器最多允许 100 t·m：\n\n<table><tr><th>重物</th><th>最远距离</th><th>重物 · 距离</th></tr><tr><td>8 t</td><td>12.5 m</td><td>100 t·m</td></tr><tr><td>4 t</td><td>25 m</td><td>100 t·m</td></tr><tr><td>2 t</td><td>50 m</td><td>100 t·m</td></tr></table>\n\n平衡重只有 10 t 合适。5 t 时满载的塔吊向前倒，15 t 时空的塔吊向后倒。',
    en: 'The limiter allows at most 100 t·m:\n\n<table><tr><th>load</th><th>farthest distance</th><th>load · distance</th></tr><tr><td>8 t</td><td>12.5 m</td><td>100 t·m</td></tr><tr><td>4 t</td><td>25 m</td><td>100 t·m</td></tr><tr><td>2 t</td><td>50 m</td><td>100 t·m</td></tr></table>\n\nOf the counterweights only 10 t fitted. With 5 t the loaded crane tipped forwards, with 15 t the empty one backwards.'
  },
  why: {
    de: '**Warum zählt der Abstand so viel?** Der Ausleger ist ein [[hebel|Hebel]] mit dem Drehpunkt am Turm. Eine Last am Ende eines langen Hebels dreht stärker als dieselbe Last nahe am Turm. Diese Drehwirkung heißt beim Kran [[lastmoment|Lastmoment]].\n\n**Warum misst man in Tonnenmetern?** Weil man damit leicht rechnen kann: Tonnen mal Meter. In der Physik würde man die Masse erst in Newton umrechnen: 1 t·m entspricht rund 10 000 Nm.\n\n**Wann kippt ein Kran überhaupt?** Er kippt um die Kante seines Fußes. Solange sein Gesamtgewicht ihn stärker zurückdreht, als die Last ihn nach außen dreht, bleibt er stehen. Ein breiter, schwerer Fuß hilft doppelt: mehr Gewicht und ein längerer Hebel.\n\n**Warum braucht er dann noch ein [[gegengewicht|Gegengewicht]]?** Ohne müsste der Turm die ganze Drehwirkung allein aushalten. Er würde ständig in eine Richtung gebogen und müsste viel dicker sein. Das Gegengewicht halbiert die größte Biegung.\n\n**Warum genau für die halbe Last?** Leer fehlt die Last ganz, voll ist sie ganz da. Gleicht das Gegengewicht die halbe Last aus, ist der Unterschied in beiden Fällen gleich groß, nur in entgegengesetzter Richtung. Jede andere Wahl macht einen der beiden Fälle schlimmer.\n\n**Warum sind Ausleger und Turm Gitter?** Sie bestehen aus lauter Dreiecken, wie eine Fachwerkbrücke. Das ist steif und leicht, und der Wind bläst hindurch.\n\n**Wie wird ein Kran so hoch?** Er baut sich selbst! Ein Rahmen drückt das Oberteil einige Meter hoch, in die Lücke schiebt man ein neues Turmstück. An hohen Häusern wird er zusätzlich mit Stangen am Gebäude befestigt.\n\n**Warum darf er sich nach Feierabend frei drehen?** Bläst der Wind von der Seite auf den langen Ausleger, drückt er enorm. Kann der Kran nachgeben, stellt er sich von selbst in den Wind und bietet nur noch seine schmale Seite.',
    zh: '**距离为什么这么重要？** 吊臂是一根[[hebel|杠杆]]，支点在塔身。同样的重物，挂在长杠杆的末端，转动作用比靠近塔身时大。对塔吊来说，这种转动作用叫[[lastmoment|起重力矩]]。\n\n**为什么用“吨·米”？** 因为算起来方便：吨乘米。物理里要先把质量换成牛顿：1 t·m 约合 10 000 Nm。\n\n**塔吊到底什么时候会倒？** 它会绕底座的边缘翻倒。只要自身总重往回转的作用大于重物往外转的作用，它就站得住。底座又宽又重有双重好处：重量更大，力臂更长。\n\n**那为什么还要[[gegengewicht|平衡重]]？** 没有它，全部转动作用都要由塔身承受。塔身会一直朝一个方向弯，就得粗得多。有了平衡重，最大的弯曲减半。\n\n**为什么正好抵消一半的重物？** 空载时完全没有重物，满载时全都在。平衡重抵消一半，两种情况的差就一样大，只是方向相反。选别的数值，总有一种情况更糟。\n\n**吊臂和塔身为什么是格构？** 它们由许多三角形组成，和桁架桥一样。又硬又轻，风还能穿过去。\n\n**塔吊怎么变得那么高？** 它自己把自己建高！一个框架把上部顶起几米，再把新的一节塔身推进空隙。旁边是高楼时，还会用杆件把它固定在楼上。\n\n**下班后为什么让它自由转动？** 风从侧面吹到长长的吊臂上，推力非常大。塔吊如果能顺着转，就会自己转到顺风方向，只露出窄的一面。',
    en: '**Why does the distance count so much?** The jib is a [[hebel|lever]] with its pivot at the mast. A load at the end of a long lever turns more strongly than the same load near the mast. In a crane this turning effect is called the [[lastmoment|load moment]].\n\n**Why is it measured in tonne-metres?** Because this makes calculating easy: tonnes times metres. In physics you would first convert the mass into newtons: 1 t·m corresponds to about 10,000 Nm.\n\n**When does a crane tip over at all?** It tips over the edge of its foot. As long as its total weight turns it back more strongly than the load turns it outwards, it stays up. A wide, heavy foot helps twice: more weight and a longer lever.\n\n**Why does it still need a [[gegengewicht|counterweight]] then?** Without one the mast would have to withstand the whole turning effect alone. It would constantly be bent in one direction and would have to be much thicker. The counterweight halves the greatest bending.\n\n**Why exactly for half the load?** Empty, the load is missing completely, full, it is all there. If the counterweight balances half the load, the difference is equally large in both cases, only in the opposite direction. Any other choice makes one of the two cases worse.\n\n**Why are jib and mast lattices?** They consist of nothing but triangles, like a truss bridge. This is stiff and light, and the wind blows through.\n\n**How does a crane get so high?** It builds itself! A frame pushes the upper part up by a few metres, and a new piece of mast is slid into the gap. Next to tall houses it is also fastened to the building with bars.\n\n**Why may it turn freely after work?** If the wind blows on the long jib from the side, it pushes enormously. If the crane can give way, it turns into the wind by itself and offers only its narrow side.'
  },
  formula: {
    intro: { de: 'Darf der Kran diese Last an dieser Stelle heben?', zh: '塔吊能在这个位置吊起这个重物吗？', en: 'May the crane lift this load at this place?' },
    eq: { de: 'Lastmoment = Last · Abstand', zh: '起重力矩 = 重物 · 距离', en: 'load moment = load · distance' },
    read: {
      de: 'Das Ergebnis muss kleiner oder gleich dem Wert sein, für den der Kran gebaut ist.',
      zh: '结果必须小于或等于塔吊设计的数值。',
      en: 'The result must be less than or equal to the value for which the crane is built.'
    },
    symbols: [
      [{ de: 'Last', zh: '重物', en: 'load' }, { de: 'in Tonnen, mit Haken und Seil', zh: '单位吨，包括吊钩和钢缆', en: 'in tonnes, including hook and rope' }],
      [
        { de: 'Abstand', zh: '距离', en: 'distance' },
        { de: 'waagerecht vom Turm zum Haken, in Metern', zh: '从塔身到吊钩的水平距离，单位米', en: 'horizontally from the mast to the hook, in metres' }
      ]
    ],
    example: {
      de: 'Ein Kran ist für 180 t·m gebaut. Er soll Betonplatten von je 1,5 t heben, 40 m vom Turm entfernt.\n\n1. Eine Platte: 1,5 · 40 = 60 t·m\n\n2. Wie viele gehen auf einmal? 180 : 60 = 3 Platten\n\n3. Bei 30 m Abstand: 180 : 30 = 6 t, also 6 : 1,5 = 4 Platten',
      zh: '一台塔吊按 180 t·m 设计。要吊每块 1.5 t 的混凝土板，离塔身 40 m。\n\n1. 一块板：1.5 · 40 = 60 t·m\n\n2. 一次能吊几块？180 : 60 = 3 块\n\n3. 距离 30 m 时：180 : 30 = 6 t，即 6 : 1.5 = 4 块',
      en: 'A crane is built for 180 t·m. It is to lift concrete slabs of 1.5 t each, 40 m from the mast.\n\n1. One slab: 1.5 · 40 = 60 t·m\n\n2. How many go at once? 180 : 60 = 3 slabs\n\n3. At a distance of 30 m: 180 : 30 = 6 t, so 6 : 1.5 = 4 slabs'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Kran, der 8 t heben kann, kann überall 8 t heben.“', zh: '“能吊 8 t 的塔吊，在哪里都能吊 8 t。”', en: '"A crane that can lift 8 t can lift 8 t everywhere."' },
      fix: {
        de: 'Die 8 t gelten nur nahe am Turm. An der Spitze ist es ein Viertel davon.',
        zh: '8 t 只适用于靠近塔身的地方，到吊臂末端只剩四分之一。',
        en: 'The 8 t apply only near the mast. At the tip it is a quarter of that.'
      }
    },
    {
      claim: { de: '„Das Gegengewicht ist genau so schwer wie die Last.“', zh: '“平衡重和重物一样重。”', en: '"The counterweight is exactly as heavy as the load."' },
      fix: {
        de: 'Es ist meist viel schwerer, denn es hängt an einem kürzeren Hebel und muss auch den Ausleger ausgleichen.',
        zh: '它通常重得多，因为它的力臂短，还要平衡吊臂。',
        en: 'It is usually much heavier, for it hangs on a shorter lever and also has to balance the jib.'
      }
    },
    {
      claim: {
        de: '„Der höchste Kran kippt am leichtesten, weil er so hoch ist.“',
        zh: '“塔吊越高，吊东西时越容易倒。”',
        en: '"The tallest crane tips most easily when lifting because it is so high."'
      },
      fix: {
        de: 'Für die Drehwirkung der Last zählt nur der waagerechte Abstand, nicht die Höhe. Gegen den Wind ist die Höhe aber ein Problem.',
        zh: '重物的转动作用只看水平距离，与高度无关。不过对付大风时，高度确实是个问题。',
        en: 'For the turning effect of the load only the horizontal distance counts, not the height. Against the wind, however, the height is a problem.'
      }
    }
  ],
  life: {
    de: '**Wasserflasche.** Halte eine volle Flasche nah am Körper, dann mit gestrecktem Arm. Deine Schulter ist der Kranturm.\n\n**Kran aus Stift und Lineal.** Lege ein Lineal quer auf einen dicken Stift und klebe an ein Ende Münzen. Wie viele brauchst du am anderen Ende, wenn du sie weiter innen auflegst?\n\n**Schild am Kran.** Suche an einer Baustelle die Tafeln am Ausleger: 1,5 oder 3,0 steht darauf, die erlaubten Tonnen an dieser Stelle.\n\n**Gabelstapler.** Hinten sitzt ein schwerer Eisenblock. Auch er ist ein Gegengewicht, und deshalb hebt der Stapler nie mit ausgestreckter Gabel.',
    zh: '**水瓶。** 把一瓶满的水贴近身体拿着，再伸直手臂拿着。你的肩膀就是塔身。\n\n**笔和尺子做的塔吊。** 把尺子横放在一支粗笔上，一头粘几枚硬币。另一头的硬币放得更靠里时，需要几枚？\n\n**塔吊上的牌子。** 在工地找找吊臂上的牌子：写着 1.5 或 3.0，就是那个位置允许的吨数。\n\n**叉车。** 车尾有一大块铁，它也是平衡重。所以叉车总让货物贴近车身。',
    en: '**Water bottle.** Hold a full bottle close to your body, then with your arm stretched out. Your shoulder is the mast of the crane.\n\n**Crane made of a pen and a ruler.** Lay a ruler across a thick pen and stick coins to one end. How many do you need at the other end if you put them farther in?\n\n**Sign on the crane.** At a building site look for the signs on the jib: they say 1.5 or 3.0, the tonnes allowed at that place.\n\n**Forklift.** At the back sits a heavy block of iron. It is a counterweight too, and that is why a forklift always carries its load close to the body.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Kran darf 5 t bei 30 m heben. Wie weit darf er 3 t hinausfahren?',
        zh: '一台塔吊在 30 m 处可吊 5 t。吊 3 t 时可以移到多远？',
        en: 'A crane may lift 5 t at 30 m. How far out may it move 3 t?'
      },
      options: [{ de: '35 m', zh: '35 m', en: '35 m' }, { de: '50 m', zh: '50 m', en: '50 m' }, { de: '18 m', zh: '18 m', en: '18 m' }],
      answer: 1,
      explain: { de: '5 · 30 = 150 und 150 : 3 = 50', zh: '5 · 30 = 150，150 : 3 = 50', en: '5 · 30 = 150 and 150 : 3 = 50' }
    },
    {
      q: { de: 'Ein leerer Kran mit gut gewähltem Gegengewicht wird …', zh: '平衡重选得合适，空载的塔吊会……', en: 'An empty crane with a well-chosen counterweight is …' },
      options: [
        { de: 'nach hinten gebogen', zh: '向后弯', en: 'bent backwards' },
        { de: 'nach vorn gebogen', zh: '向前弯', en: 'bent forwards' },
        { de: 'überhaupt nicht gebogen', zh: '完全不弯', en: 'not bent at all' }
      ],
      answer: 0,
      explain: {
        de: 'Das Gegengewicht ist für die halbe Last ausgelegt, und die fehlt gerade.',
        zh: '平衡重是按一半重物设计的，而现在没有重物。',
        en: 'The counterweight is designed for half the load, and that is missing just now.'
      }
    },
    {
      q: {
        de: 'Was braucht ein Kranwagen vor allem, damit er nicht kippt?',
        zh: '汽车吊要不翻倒，最需要什么？',
        en: 'What does a mobile crane need above all so that it does not tip over?'
      },
      options: [
        { de: 'volle Tanks', zh: '满满的油箱', en: 'full tanks' },
        { de: 'eine hohe Kabine', zh: '很高的驾驶室', en: 'a high cab' },
        { de: 'weit ausgefahrene Stützen', zh: '伸得很开的支腿', en: 'supports extended far out' }
      ],
      answer: 2,
      explain: { de: 'Ein breiter Fuß schiebt die Kippkante nach außen.', zh: '底座宽，翻倒的边缘就更靠外。', en: 'A wide foot moves the tipping edge outwards.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 8 * 12.5, note: '' },
    { v: 100, calc: () => 2 * 50, note: '' },
    { v: 10, calc: () => (100 + 50) / 15, note: '' },
    { v: 60, calc: () => 1.5 * 40, note: '' },
    { v: 3, calc: () => 180 / 60, note: '' },
    { v: 6, calc: () => 180 / 30, note: '' },
    { v: 4, calc: () => 6 / 1.5, note: '' },
    { v: 50, calc: () => 5 * 30 / 3, note: '' }
  ]
});
