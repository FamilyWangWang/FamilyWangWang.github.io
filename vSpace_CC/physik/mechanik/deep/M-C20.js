/* M-C20 · Wissen: Energie aus der Nahrung: ein Schokoriegel als Treibstoff / 食物中的能量：巧克力棒当燃料 / Energy from food: a chocolate bar as fuel */
Lab.deep({
  id: 'M-C20',
  lead: {
    de: 'Wer eine Treppe hinaufsteigt, hebt seinen Körper gegen die Gewichtskraft: Er verrichtet [[hubarbeit|Hubarbeit]] **W = m · g · h**. Die Energie dafür stammt aus der Nahrung – aber die Muskeln setzen nur etwa ein Viertel davon in Hubarbeit um (der [[wirkungsgrad|Wirkungsgrad]] ist 25 %). Der Rest wird zu Wärme, darum braucht der Körper **E = W : 0,25** aus der Nahrung.',
    zh: '爬楼梯时，人把自己的身体抬起来，克服的是重力：做的是[[hubarbeit|提升功]] **W = m · g · h**。所需能量来自食物——但肌肉只把其中大约四分之一变成提升功（[[wirkungsgrad|效率]]为 25 %）。其余变成热，所以身体需要从食物中获得 **E = W ÷ 0.25**。',
    en: 'Anyone climbing stairs lifts their body against its weight: they do [[hubarbeit|lifting work]] **W = m · g · h**. The energy comes from food – but the muscles turn only about a quarter of it into lifting work (the [[wirkungsgrad|efficiency]] is 25 %). The rest becomes heat, so the body needs **E = W ÷ 0.25** from food.'
  },
  seen: {
    de: `Im Labor steht eine Person mit 50 kg neben einem Schokoriegel, der mit **1000 kJ** beschriftet ist. Du hast die Höhe h in Schritten von 50 m verändert. Das Labor zeigt dazu die Hubarbeit und die nötige Nahrungsenergie, und im Diagramm wandert ein Punkt entlang einer Geraden.

Zuerst solltest du schätzen, wie hoch man mit einem Riegel kommt. Dann hast du gemessen. Die Werte, die du gefunden hast:

<table><tr><th>Masse</th><th>Höhe</th><th>Hubarbeit</th><th>aus der Nahrung nötig</th><th>reicht ein Riegel?</th></tr><tr><td>50 kg</td><td>500 m</td><td>245 kJ</td><td>981 kJ</td><td>ja</td></tr><tr><td>50 kg</td><td>550 m</td><td>270 kJ</td><td>1079 kJ</td><td>nein</td></tr><tr><td>60 kg</td><td>400 m</td><td>235 kJ</td><td>942 kJ</td><td>ja</td></tr><tr><td>60 kg</td><td>450 m</td><td>265 kJ</td><td>1059 kJ</td><td>nein</td></tr></table>

Also schafft eine Person mit 50 kg mit einem Riegel **500 m**, eine Person mit 60 kg nur **400 m** (in 50-m-Schritten gemessen). Wer schwerer ist, hat mehr Masse zu heben und kommt mit derselben Energie weniger hoch.`,
    zh: `实验室里，一个 50 kg 的人旁边放着一根标着 **1000 kJ** 的巧克力棒。你以 50 m 为一档改变高度 h。实验室同时显示提升功和所需的食物能量，图中有一个点沿着一条直线移动。

一开始你要先估计一根巧克力棒能让人爬多高，然后再去测量。你找到的数值：

<table><tr><th>质量</th><th>高度</th><th>提升功</th><th>需要的食物能量</th><th>一根够吗？</th></tr><tr><td>50 kg</td><td>500 m</td><td>245 kJ</td><td>981 kJ</td><td>够</td></tr><tr><td>50 kg</td><td>550 m</td><td>270 kJ</td><td>1079 kJ</td><td>不够</td></tr><tr><td>60 kg</td><td>400 m</td><td>235 kJ</td><td>942 kJ</td><td>够</td></tr><tr><td>60 kg</td><td>450 m</td><td>265 kJ</td><td>1059 kJ</td><td>不够</td></tr></table>

所以 50 kg 的人靠一根巧克力棒能爬 **500 m**，60 kg 的人只能爬 **400 m**（按 50 m 一档测量）。体重越大，要抬起的质量越多，同样的能量爬得越低。`,
    en: `In the lab a person of 50 kg stands next to a chocolate bar labelled **1000 kJ**. You changed the height h in steps of 50 m. The lab shows the lifting work and the food energy needed, and in the graph a dot moves along a straight line.

First you had to guess how high one bar gets you. Then you measured. The values you found:

<table><tr><th>mass</th><th>height</th><th>lifting work</th><th>needed from food</th><th>is one bar enough?</th></tr><tr><td>50 kg</td><td>500 m</td><td>245 kJ</td><td>981 kJ</td><td>yes</td></tr><tr><td>50 kg</td><td>550 m</td><td>270 kJ</td><td>1079 kJ</td><td>no</td></tr><tr><td>60 kg</td><td>400 m</td><td>235 kJ</td><td>942 kJ</td><td>yes</td></tr><tr><td>60 kg</td><td>450 m</td><td>265 kJ</td><td>1059 kJ</td><td>no</td></tr></table>

So a person of 50 kg manages **500 m** with one bar, a person of 60 kg only **400 m** (measured in steps of 50 m). A heavier person has more mass to lift and gets less high with the same energy.`
  },
  why: {
    de: `Beim Steigen wirkt die [[gewichtskraft|Gewichtskraft]] m · g nach unten, du musst sie auf dem Weg h nach oben überwinden. Kraft mal Weg ist Arbeit, also W = m · g · h. Diese Arbeit steckt danach als Lageenergie in deinem Körper: Oben bist du „aufgeladen“, wie ein gespannter Bogen.

Die Muskeln sind aber keine perfekte Maschine. Sie verbrennen Nährstoffe, und dabei entsteht nur zu etwa einem Viertel Bewegung. Drei Viertel werden direkt zu Wärme. Das merkst du beim Bergaufgehen: Dir wird warm, du schwitzt, der Körper muss die Wärme loswerden. Der Wirkungsgrad ist das Verhältnis von nutzbarer Arbeit zu eingesetzter Energie: 25 % heißt, 1 kJ Hubarbeit kostet 4 kJ Nahrungsenergie.

Das Labor zeigt dir außerdem etwas Wichtiges: Im Diagramm liegen die Punkte auf einer Geraden. Doppelte Höhe bedeutet doppelte Arbeit und doppelte Nahrungsenergie – die beiden Größen sind **proportional**. Dasselbe gilt für die Masse.

Und es geht nichts verloren: Von den 981 kJ Nahrungsenergie, die bei 500 m nötig sind, landen rund 245 kJ als Lageenergie im Körper; die übrigen Kilojoule sind Wärme. Das ist die [[energieerhaltung|Energieerhaltung]]: Energie wechselt nur die Form.

Warum steigt die Nahrungsenergie so schnell mit der Höhe, obwohl ein Riegel nach viel klingt? Weil jeder Meter Höhe einen festen Betrag kostet: bei 50 kg sind es rund 0,49 kJ Hubarbeit, also etwa 2 kJ aus der Nahrung. Über 500 Höhenmeter summiert sich das zu fast einem ganzen Riegel – und wer dabei noch einen Rucksack trägt, braucht noch mehr.`,
    zh: `爬升时，[[gewichtskraft|重力]] m · g 向下作用，你必须在 h 的距离上向上克服它。力乘以距离就是功，所以 W = m · g · h。这份功之后以势能的形式存在你的身体里：到了上面，你就像一张拉满的弓，被“充了能”。

但肌肉并不是完美的机器。它们“燃烧”营养物质，其中只有大约四分之一变成运动，四分之三直接变成热。你爬山时会感觉到：身体发热、出汗，身体必须把热散掉。效率是可用的功与投入能量之比：25 % 表示 1 kJ 的提升功要花 4 kJ 食物能量。

实验还告诉你一件重要的事：图中的点落在一条直线上。高度加倍，功和食物能量也加倍——这两个量**成正比**。质量也是同样的道理。

而且没有任何能量丢失：在 500 m 高处所需的 981 kJ 食物能量中，大约 245 kJ 以势能的形式留在身体里，其余的千焦都变成了热。这就是[[energieerhaltung|能量守恒]]：能量只是换了形式。

为什么一根巧克力棒听起来能量很多，食物能量却随高度涨得这么快？因为每升高一米都要付出固定的代价：50 kg 时约为 0.49 kJ 的提升功，也就是约 2 kJ 的食物能量。爬 500 m 累积起来几乎是一整根巧克力棒——如果还背着背包，需要的就更多。`,
    en: `When you climb, the [[gewichtskraft|weight]] m · g pulls down, and you must overcome it upwards over the distance h. Force times distance is work, so W = m · g · h. Afterwards this work is stored in your body as potential energy: at the top you are "charged up", like a drawn bow.

But muscles are not a perfect machine. They burn nutrients, and only about a quarter of it ends up as motion. Three quarters become heat straight away. You notice it when walking uphill: you get warm, you sweat, the body has to get rid of the heat. Efficiency is the ratio of useful work to the energy put in: 25 % means 1 kJ of lifting work costs 4 kJ of food energy.

The lab also shows something important: in the graph the points lie on a straight line. Double the height means double the work and double the food energy – the two quantities are **proportional**. The same holds for the mass.

And nothing is lost: of the 981 kJ of food energy needed for 500 m, about 245 kJ end up as potential energy in the body, and the remaining kilojoules are heat. That is the [[energieerhaltung|conservation of energy]]: energy only changes its form.

Why does the food energy rise so quickly with height, although a bar sounds like a lot? Because every metre of height costs a fixed amount: at 50 kg about 0.49 kJ of lifting work, so about 2 kJ from food. Over 500 metres this adds up to almost a whole bar – and with a rucksack on your back it takes even more.`
  },
  formula: {
    intro: {
      de: 'Zwei kurze Formeln reichen. Erst die Hubarbeit, dann die Nahrungsenergie, die dafür nötig ist.',
      zh: '两个简短的公式就够了：先算提升功，再算为此所需的食物能量。',
      en: 'Two short formulas are enough. First the lifting work, then the food energy needed for it.'
    },
    eq: 'W = m · g · h  und  E = W : 0,25',
    read: {
      de: 'Hubarbeit gleich Masse mal Ortsfaktor mal Höhe. Nahrungsenergie gleich Hubarbeit geteilt durch Wirkungsgrad (0,25).',
      zh: '提升功等于质量乘以重力系数乘以高度。食物能量等于提升功除以效率（0.25）。',
      en: 'lifting work equals mass times gravitational field strength times height. Food energy equals lifting work divided by the efficiency (0.25).'
    },
    symbols: [
      ['W', { de: 'Hubarbeit in Joule (J) oder Kilojoule (kJ), 1 kJ = 1000 J', zh: '提升功，单位焦耳（J）或千焦（kJ），1 kJ = 1000 J', en: 'lifting work in joules (J) or kilojoules (kJ), 1 kJ = 1000 J' }],
      ['m', { de: 'Masse der Person in Kilogramm (kg)', zh: '人的质量，单位千克（kg）', en: 'mass of the person in kilograms (kg)' }],
      ['g', { de: 'Ortsfaktor: 9,81 N/kg (auf der Erde)', zh: '重力系数：9.81 N/kg（在地球上）', en: 'gravitational field strength: 9.81 N/kg (on Earth)' }],
      ['h', { de: 'Höhe in Metern (m)', zh: '高度，单位米（m）', en: 'height in metres (m)' }],
      ['E', { de: 'Energie aus der Nahrung in kJ', zh: '来自食物的能量，单位 kJ', en: 'energy from food in kJ' }]
    ],
    example: {
      de: `Person mit 50 kg, Höhe 500 m:

W = 50 kg · 9,81 N/kg · 500 m = 245 250 J ≈ **245 kJ**

E = 245 kJ : 0,25 ≈ **981 kJ** – das ist knapp weniger als die 1000 kJ des Riegels. Bei 550 m ergibt dieselbe Rechnung 1079 kJ: zu viel.

Umgekehrt: Wie hoch kommt man mit E = 1000 kJ? Nur ein Viertel wird Arbeit, also W = 250 kJ = 250 000 J. Aus W = m · g · h folgt h = W : (m · g) = 250 000 J : (50 kg · 9,81 N/kg) ≈ **510 m**. Das Labor misst nur in 50-m-Schritten, deshalb war 500 m der größte passende Wert.`,
      zh: `50 kg 的人，高度 500 m：

W = 50 kg · 9.81 N/kg · 500 m = 245 250 J ≈ **245 kJ**

E = 245 kJ ÷ 0.25 ≈ **981 kJ**——比巧克力棒的 1000 kJ 略少。同样的算法在 550 m 时得到 1079 kJ：太多了。

反过来：用 E = 1000 kJ 能爬多高？只有四分之一变成功，所以 W = 250 kJ = 250 000 J。由 W = m · g · h 得 h = W ÷ (m · g) = 250 000 J ÷ (50 kg · 9.81 N/kg) ≈ **510 m**。实验室只按 50 m 一档测量，所以最大的合适值是 500 m。`,
      en: `Person of 50 kg, height 500 m:

W = 50 kg · 9.81 N/kg · 500 m = 245,250 J ≈ **245 kJ**

E = 245 kJ ÷ 0.25 ≈ **981 kJ** – just under the 1000 kJ of the bar. At 550 m the same calculation gives 1079 kJ: too much.

The other way round: how high can you get with E = 1000 kJ? Only a quarter becomes work, so W = 250 kJ = 250,000 J. From W = m · g · h follows h = W ÷ (m · g) = 250,000 J ÷ (50 kg · 9.81 N/kg) ≈ **510 m**. The lab only measures in steps of 50 m, which is why 500 m was the greatest value that fits.`
    },
    deeper: {
      de: 'Auf Verpackungen steht der Brennwert oft in kJ und in kcal. 1 kcal sind etwa 4,19 kJ, ein Riegel mit 1000 kJ hat also etwa 239 kcal. Die 25 % sind ein Richtwert für Muskelarbeit; je nach Person und Bewegung liegt der Wert etwas höher oder niedriger.',
      zh: '包装上的热值常常同时用 kJ 和 kcal 标出。1 kcal 约等于 4.19 kJ，所以一根 1000 kJ 的巧克力棒约为 239 kcal。25 % 只是肌肉做功时的参考值；因人和运动方式不同，实际值会稍高或稍低。',
      en: 'On packaging the energy content is often given in kJ and in kcal. 1 kcal is about 4.19 kJ, so a bar with 1000 kJ has about 239 kcal. The 25 % is a guide value for muscle work; depending on the person and the movement the real value is a little higher or lower.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Energie, die nicht in die Höhe geht, ist verloren.“', zh: '“没有变成高度的那部分能量就消失了。”', en: '"The energy that does not go into height is lost."' },
      fix: {
        de: 'Energie geht nie verloren. Etwa drei Viertel der Nahrungsenergie werden in den Muskeln zu Wärme und heizen den Körper und die Umgebung. Nutzlos für die Hubarbeit ist sie, aber nicht verschwunden.',
        zh: '能量从不会消失。大约四分之三的食物能量在肌肉中变成热，使身体和周围环境升温。它对提升功没有用，但并没有消失。',
        en: 'Energy is never lost. About three quarters of the food energy become heat in the muscles and warm the body and its surroundings. It is useless for the lifting work, but it has not vanished.'
      }
    },
    {
      claim: { de: '„Die Hubarbeit ist die Energie, die man aus dem Riegel bekommt.“', zh: '“提升功就是从巧克力棒中得到的能量。”', en: '"The lifting work is the energy you get from the bar."' },
      fix: {
        de: 'Die Hubarbeit ist nur der nützliche Teil. Aus dem Riegel muss das Vierfache kommen: E = W : 0,25. Wer W = 245 kJ direkt mit 1000 kJ vergleicht, rechnet falsch und glaubt, er käme viermal so hoch.',
        zh: '提升功只是有用的那一部分。巧克力棒必须提供它的四倍：E = W ÷ 0.25。把 W = 245 kJ 直接和 1000 kJ 比较是错的，会误以为能爬到四倍的高度。',
        en: 'The lifting work is only the useful part. The bar has to supply four times as much: E = W ÷ 0.25. Comparing W = 245 kJ directly with 1000 kJ is wrong and makes you think you could climb four times as high.'
      }
    },
    {
      claim: { de: '„Wer schwerer ist, kommt mit derselben Energie genauso hoch.“', zh: '“体重更大的人，用同样的能量也能爬一样高。”', en: '"A heavier person gets just as high with the same energy."' },
      fix: {
        de: 'Die Hubarbeit wächst mit der Masse. Bei 60 kg kostet jeder Meter mehr als bei 50 kg, also reicht derselbe Riegel nur für 400 statt 500 m (in 50-m-Schritten gemessen).',
        zh: '提升功随质量增大。60 kg 的人每爬一米比 50 kg 的人花得多，所以同一根巧克力棒只够爬 400 m，而不是 500 m（按 50 m 一档测量）。',
        en: 'The lifting work grows with the mass. At 60 kg every metre costs more than at 50 kg, so the same bar only lasts for 400 instead of 500 m (measured in steps of 50 m).'
      }
    },
    {
      claim: { de: '„Kilojoule und Kilogramm sind beides Maße für ‚wie viel‘, also dasselbe.“', zh: '“千焦和千克都表示‘有多少’，所以是一回事。”', en: '"Kilojoules and kilograms both say \'how much\', so they are the same."' },
      fix: {
        de: 'Kilogramm messen Masse, Kilojoule messen Energie. Eine Person hat eine Masse von 50 kg; die Energie, die sie zum Steigen braucht, hängt von Masse **und** Höhe ab (W = m · g · h).',
        zh: '千克衡量质量，千焦衡量能量。一个人的质量是 50 kg；而他爬高需要的能量取决于质量**和**高度（W = m · g · h）。',
        en: 'Kilograms measure mass, kilojoules measure energy. A person has a mass of 50 kg; the energy needed to climb depends on mass **and** height (W = m · g · h).'
      }
    }
  ],
  life: {
    de: `**Wandern und Treppen:** Beim Aufstieg setzt der Körper nur etwa ein Viertel der Nahrungsenergie in Hubarbeit um. Der Rest ist Wärme – darum schwitzt man bergauf, auch wenn es kühl ist.

**Brennwert:** Auf Lebensmitteln steht die Energie in kJ und kcal. Mit der Formel E = W : 0,25 kannst du abschätzen, wie viel Nahrung eine Bergtour kostet. Das Ergebnis gilt nur für die reine Hubarbeit; Gehen, Atmen und Wärmehaushalt kommen noch dazu.

**Maschinen:** Auch technische Geräte haben einen Wirkungsgrad kleiner als 100 %. Einen Teil der Energie wandeln sie in Wärme um, die man nicht mehr nutzen kann.

Im nächsten Experiment, „Der Fallschirm: Luftwiderstand und Endgeschwindigkeit“, fällt ein Körper und wird dabei nicht beliebig schnell – die Luft bremst ihn.`,
    zh: `**徒步与爬楼梯：** 上坡时，身体只把大约四分之一的食物能量变成提升功，其余是热——所以即使天气凉，爬坡也会出汗。

**热值：** 食品上标着以 kJ 和 kcal 表示的能量。用公式 E = W ÷ 0.25 可以估计一次登山要消耗多少食物。结果只适用于纯粹的提升功；走路、呼吸和维持体温还要另外消耗。

**机器：** 技术设备的效率同样小于 100 %。它们把一部分能量变成再也无法利用的热。

下一个实验“降落伞：空气阻力与终极速度”中，物体下落时速度不会无限增大——空气会让它减速。`,
    en: `**Hiking and stairs:** on the way up the body turns only about a quarter of the food energy into lifting work. The rest is heat – which is why you sweat uphill even when it is cool.

**Energy content:** food labels give the energy in kJ and kcal. With the formula E = W ÷ 0.25 you can estimate how much food a mountain tour costs. The result only covers the pure lifting work; walking, breathing and keeping warm come on top.

**Machines:** technical devices also have an efficiency below 100 %. They turn part of the energy into heat that can no longer be used.

In the next experiment, "The parachute: air resistance and terminal speed", a body falls and does not become arbitrarily fast – the air slows it down.`
  },
  quiz: [
    {
      q: { de: 'Eine Person mit 40 kg steigt 100 m hoch (g ≈ 10 N/kg, Wirkungsgrad der Muskeln 25 %). Wie viel Nahrungsenergie braucht sie mindestens?', zh: '一个 40 kg 的人爬高 100 m（g ≈ 10 N/kg，肌肉效率 25 %）。这个人至少需要多少食物能量？', en: 'A person of 40 kg climbs 100 m (g ≈ 10 N/kg, muscle efficiency 25 %). How much food energy does the person need at least?' },
      options: [
        { de: '160 kJ', zh: '160 kJ', en: '160 kJ' },
        { de: '40 kJ', zh: '40 kJ', en: '40 kJ' },
        { de: '10 kJ', zh: '10 kJ', en: '10 kJ' },
        { de: '400 kJ', zh: '400 kJ', en: '400 kJ' }
      ],
      answer: 0,
      explain: { de: 'W = 40 kg · 10 N/kg · 100 m = 40 000 J = 40 kJ. Dann E = 40 kJ : 0,25 = 160 kJ. 40 kJ wäre nur die Hubarbeit.', zh: 'W = 40 kg · 10 N/kg · 100 m = 40 000 J = 40 kJ。于是 E = 40 kJ ÷ 0.25 = 160 kJ。40 kJ 只是提升功。', en: 'W = 40 kg · 10 N/kg · 100 m = 40,000 J = 40 kJ. Then E = 40 kJ ÷ 0.25 = 160 kJ. 40 kJ would only be the lifting work.' }
    },
    {
      q: { de: 'Zwei Personen steigen jeweils auf 400 m (g = 9,81 N/kg, Wirkungsgrad 25 %), die eine hat 50 kg, die andere 60 kg. Wer braucht mehr Nahrungsenergie?', zh: '两个人都爬到 400 m 高（g = 9.81 N/kg，效率 25 %），一个 50 kg，一个 60 kg。谁需要更多食物能量？', en: 'Two people each climb to 400 m (g = 9.81 N/kg, efficiency 25 %), one with 50 kg, the other with 60 kg. Who needs more food energy?' },
      options: [
        { de: 'Die Person mit 60 kg, weil die Hubarbeit mit der Masse wächst.', zh: '60 kg 的人，因为提升功随质量增大。', en: 'The person of 60 kg, because the lifting work grows with the mass.' },
        { de: 'Die Person mit 50 kg, weil sie leichter ist.', zh: '50 kg 的人，因为她更轻。', en: 'The person of 50 kg, because they are lighter.' },
        { de: 'Beide gleich viel, weil die Höhe gleich ist.', zh: '两人一样多，因为高度相同。', en: 'Both the same, because the height is the same.' }
      ],
      answer: 0,
      explain: { de: 'W = m · g · h: Bei gleichem h und g ist W proportional zu m. Die Person mit 60 kg braucht 942 kJ, die mit 50 kg nur 785 kJ.', zh: 'W = m · g · h：h 和 g 相同时，W 与 m 成正比。60 kg 的人需要 942 kJ，50 kg 的人只需要 785 kJ。', en: 'W = m · g · h: with the same h and g, W is proportional to m. The person of 60 kg needs 942 kJ, the person of 50 kg only 785 kJ.' }
    },
    {
      q: { de: 'Die Muskeln leisten 100 kJ Hubarbeit bei einem Wirkungsgrad von 25 %. Wie viel Energie wird dabei zu Wärme?', zh: '肌肉做了 100 kJ 的提升功，效率为 25 %。其中有多少能量变成了热？', en: 'The muscles do 100 kJ of lifting work at an efficiency of 25 %. How much energy becomes heat?' },
      options: [
        { de: '300 kJ', zh: '300 kJ', en: '300 kJ' },
        { de: '100 kJ', zh: '100 kJ', en: '100 kJ' },
        { de: '75 kJ', zh: '75 kJ', en: '75 kJ' },
        { de: '400 kJ', zh: '400 kJ', en: '400 kJ' }
      ],
      answer: 0,
      explain: { de: 'Aus der Nahrung kommen E = 100 kJ : 0,25 = 400 kJ. Davon sind 100 kJ Hubarbeit, die übrigen 400 kJ − 100 kJ = 300 kJ werden zu Wärme.', zh: '来自食物的能量 E = 100 kJ ÷ 0.25 = 400 kJ。其中 100 kJ 是提升功，其余 400 kJ − 100 kJ = 300 kJ 变成热。', en: 'The food supplies E = 100 kJ ÷ 0.25 = 400 kJ. Of this 100 kJ is lifting work; the rest, 400 kJ − 100 kJ = 300 kJ, becomes heat.' }
    }
  ],
  ledger: [
    { v: 245, calc: () => 50 * 9.81 * 500 / 1000, approx: true, note: 'W at 50 kg, 500 m in kJ' },
    { v: 981, calc: () => 50 * 9.81 * 500 / 1000 / 0.25, approx: true, note: 'E at 50 kg, 500 m in kJ' },
    { v: 270, calc: () => 50 * 9.81 * 550 / 1000, approx: true, note: 'W at 50 kg, 550 m' },
    { v: 1079, calc: () => 50 * 9.81 * 550 / 1000 / 0.25, approx: true, note: 'E at 50 kg, 550 m' },
    { v: 235, calc: () => 60 * 9.81 * 400 / 1000, approx: true, note: 'W at 60 kg, 400 m' },
    { v: 942, calc: () => 60 * 9.81 * 400 / 1000 / 0.25, approx: true, note: 'E at 60 kg, 400 m' },
    { v: 265, calc: () => 60 * 9.81 * 450 / 1000, approx: true, note: 'W at 60 kg, 450 m' },
    { v: 1059, calc: () => 60 * 9.81 * 450 / 1000 / 0.25, approx: true, note: 'E at 60 kg, 450 m' },
    { v: 245250, calc: () => 50 * 9.81 * 500, note: 'W in J at 50 kg, 500 m' },
    { v: 250, calc: () => 1000 * 0.25, note: 'usable work from one bar in kJ' },
    { v: 250000, calc: () => 1000 * 0.25 * 1000, note: 'same in J' },
    { v: 510, calc: () => 250000 / (50 * 9.81), approx: true, note: 'h from one bar at 50 kg in m' },
    { v: 0.49, calc: () => 50 * 9.81 / 1000, approx: true, note: 'kJ per metre at 50 kg' },
    { v: 2, calc: () => 50 * 9.81 / 1000 / 0.25, approx: true, note: 'food kJ per metre at 50 kg (≈)' },
    { v: 239, calc: () => 1000 / 4.19, approx: true, note: '1000 kJ in kcal' },
    { v: 785, calc: () => 50 * 9.81 * 400 / 1000 / 0.25, approx: true, note: 'quiz 2: E at 50 kg, 400 m' }
  ]
});
