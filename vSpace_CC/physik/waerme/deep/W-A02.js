/* W-A02 · Wissen: Das Thermometer / 温度计 / The thermometer */
Lab.deep({
  id: 'W-A02',
  lead: {
    de: 'Wird die Flüssigkeit in einem Thermometer wärmer, braucht sie mehr Platz. Dann steigt sie in einem dünnen Röhrchen nach oben. Eine Skala sagt dir, welche [[temperatur]] zu welcher Höhe gehört.',
    zh: '温度计里的液体变热时，需要更多的空间，于是沿着一根细管往上升。刻度告诉你，每个高度对应什么[[temperatur]]。',
    en: 'When the liquid in a thermometer gets warmer, it needs more room. Then it rises up a thin tube. A scale tells you which [[temperatur]] belongs to which height.'
  },
  seen: {
    de: `Dein Thermometer hatte zuerst **keine Skala**. Du konntest nur mit dem Lineal messen, wie lang die rote Säule ist.

Dann hast du es in **Eiswasser** gesteckt: Die Säule war 20 mm lang. In **siedendem Wasser** war sie 170 mm lang. Dazwischen liegen 150 mm.

Diesen Abstand haben wir in 100 gleiche Teile geteilt. Jeder Teil ist 1,5 mm lang und heißt **1 Grad Celsius** (1 °C). So hat das Thermometer seine Skala bekommen. Das nennt man **eichen**.

Im Leitungswasser war die Säule 47 mm lang. Das sind 27 mm mehr als im Eiswasser. In 27 mm passen 18 Teile zu je 1,5 mm. Das Wasser hat also 18 °C.

<table><tr><th>Wasser</th><th>Säule</th><th>Temperatur</th></tr><tr><td>Eiswasser</td><td>20 mm</td><td>0 °C</td></tr><tr><td>Leitungswasser</td><td>47 mm</td><td>18 °C</td></tr><tr><td>körperwarmes Wasser</td><td>75,5 mm</td><td>37 °C</td></tr><tr><td>Tee</td><td>113 mm</td><td>62 °C</td></tr><tr><td>siedendes Wasser</td><td>170 mm</td><td>100 °C</td></tr></table>`,
    zh: `你的温度计起初**没有刻度**。你只能用尺子量红色液柱有多长。

然后你把它插进**冰水混合物**：液柱长 20 mm。在**沸水**里，液柱长 170 mm。两者相差 150 mm。

我们把这段距离分成 100 等份。每一份长 1.5 mm，叫做 **1 摄氏度**（1 °C）。温度计就这样有了刻度。这叫做**校准**。

在自来水里，液柱长 47 mm，比在冰水里长 27 mm。27 mm 里能放下 18 个 1.5 mm。所以水温是 18 °C。

<table><tr><th>水</th><th>液柱</th><th>温度</th></tr><tr><td>冰水混合物</td><td>20 mm</td><td>0 °C</td></tr><tr><td>自来水</td><td>47 mm</td><td>18 °C</td></tr><tr><td>与体温相同的水</td><td>75.5 mm</td><td>37 °C</td></tr><tr><td>热茶</td><td>113 mm</td><td>62 °C</td></tr><tr><td>沸水</td><td>170 mm</td><td>100 °C</td></tr></table>`,
    en: `At first your thermometer had **no scale**. You could only measure with the ruler how long the red column was.

Then you put it into **ice water**: the column was 20 mm long. In **boiling water** it was 170 mm long. There are 150 mm in between.

We divided this distance into 100 equal parts. Each part is 1.5 mm long and is called **1 degree Celsius** (1 °C). This is how the thermometer got its scale. This is called **calibrating**.

In tap water the column was 47 mm long. That is 27 mm more than in ice water. 27 mm hold 18 parts of 1.5 mm each. So the water has 18 °C.

<table><tr><th>Water</th><th>Column</th><th>Temperature</th></tr><tr><td>ice water</td><td>20 mm</td><td>0 °C</td></tr><tr><td>tap water</td><td>47 mm</td><td>18 °C</td></tr><tr><td>body-warm water</td><td>75.5 mm</td><td>37 °C</td></tr><tr><td>tea</td><td>113 mm</td><td>62 °C</td></tr><tr><td>boiling water</td><td>170 mm</td><td>100 °C</td></tr></table>`
  },
  why: {
    de: `**Warum steigt die Säule?** Eine Flüssigkeit besteht aus winzigen Teilchen. Sie bewegen sich immer. Wird die Flüssigkeit wärmer, bewegen sie sich heftiger. Dabei halten sie im Mittel etwas mehr Abstand. Die Flüssigkeit braucht mehr Platz: Das ist die [[waermeausdehnung]].

**Warum ist das Röhrchen so dünn?** Die Flüssigkeit wird nur ein kleines bisschen größer. Unten im Thermometer sitzt aber ein Vorrat. Alles, was dort nicht mehr hineinpasst, muss ins Röhrchen. Weil es eng ist, wird aus wenig Flüssigkeit ein langes Stück Säule. Das Glas dehnt sich auch aus, aber viel weniger.

**Warum gerade Eis und siedendes Wasser?** Schmelzendes Eis aus reinem Wasser hat immer dieselbe Temperatur. Siedendes reines Wasser auch, wenn der Luftdruck normal ist. Deshalb kann man diese beiden **Fixpunkte** immer wieder genau herstellen.

**Welche Flüssigkeit passt?** In Zimmerthermometern ist oft Alkohol. Reiner Alkohol siedet aber schon bei etwa 78 °C. Unser Thermometer soll bis 100 °C messen. Darum steckt darin eine Flüssigkeit, die erst viel später siedet.`,
    zh: `**液柱为什么会上升？** 液体由非常小的粒子组成。这些粒子一直在运动。液体变热时，它们运动得更剧烈，彼此之间平均离得稍远一些。液体需要更多的空间：这就是[[waermeausdehnung]]。

**管子为什么这么细？** 液体只胀大一点点。但温度计下端存着许多液体。那里装不下的部分，只能挤进细管。管子很窄，所以一点点液体就变成长长一段液柱。玻璃也会膨胀，但少得多。

**为什么偏偏用冰和沸水？** 纯水结成的冰在熔化时，温度总是一样的。在标准大气压下，沸腾的纯水也是如此。所以这两个**定点**可以一次又一次准确地重新得到。

**用哪种液体合适？**室内温度计里常常是酒精。不过纯酒精大约 78 °C 就沸腾了。我们的温度计要测到 100 °C，所以里面装的是沸点高得多的液体。`,
    en: `**Why does the column rise?** A liquid is made of tiny particles. They are always moving. When the liquid gets warmer, they move more wildly. On average they then keep a little more distance. The liquid needs more room: this is [[waermeausdehnung]].

**Why is the tube so thin?** The liquid grows only a tiny bit. But at the bottom of the thermometer there is a store of liquid. Whatever no longer fits there has to go into the tube. Because the tube is narrow, a little liquid makes a long piece of column. The glass expands too, but much less.

**Why ice and boiling water?** Melting ice made of pure water always has the same temperature. So does boiling pure water, when the air pressure is normal. That is why these two **fixed points** can be made again and again exactly.

**Which liquid is suitable?** Room thermometers often contain alcohol. But pure alcohol already boils at about 78 °C. Our thermometer has to measure up to 100 °C. That is why it contains a liquid that boils only at a much higher temperature.`
  },
  mistakes: [
    {
      claim: { de: '„Im warmen Wasser werden die Teilchen selbst größer.“', zh: '“在热水里，粒子本身变大了。”', en: '"In warm water the particles themselves get bigger."' },
      fix: {
        de: 'Die Teilchen bleiben gleich groß, und es kommen auch keine neuen dazu. Sie brauchen nur mehr Platz, weil sie sich heftiger bewegen.',
        zh: '粒子的大小不变，也不会多出新的粒子。它们只是运动得更剧烈，因此需要更多的空间。',
        en: 'The particles stay the same size, and no new ones are added. They only need more room because they move more wildly.'
      }
    },
    {
      claim: { de: '„47 mm Säule bedeutet 47 °C.“', zh: '“液柱 47 mm 就是 47 °C。”', en: '"A 47 mm column means 47 °C."' },
      fix: {
        de: 'Millimeter sind eine Länge, Grad Celsius eine Temperatur. Bei diesem Thermometer liegt 0 °C bei 20 mm, und 1 °C sind 1,5 mm. 47 mm bedeuten deshalb 18 °C.',
        zh: '毫米是长度，摄氏度是温度。这支温度计的 0 °C 在 20 mm 处，1 °C 对应 1.5 mm。所以 47 mm 表示 18 °C。',
        en: 'Millimetres are a length, degrees Celsius a temperature. On this thermometer 0 °C is at 20 mm, and 1 °C is 1.5 mm. So 47 mm means 18 °C.'
      }
    },
    {
      claim: { de: '„Bei 0 °C ist keine Flüssigkeit im Röhrchen.“', zh: '“0 °C 时细管里没有液体。”', en: '"At 0 °C there is no liquid in the tube."' },
      fix: {
        de: 'Bei unserem Thermometer war die Säule bei 0 °C noch 20 mm lang. Die Null ist nur eine Marke, die man beim schmelzenden Eis gesetzt hat. Es gibt auch Temperaturen unter 0 °C, zum Beispiel an einem Frosttag.',
        zh: '我们的温度计在 0 °C 时，液柱还有 20 mm 长。零只是在熔化的冰那里做的一个记号。还有比 0 °C 更低的温度，例如在结冰的寒冷天气里。',
        en: 'On our thermometer the column was still 20 mm long at 0 °C. Zero is only a mark that was made at melting ice. There are also temperatures below 0 °C, for example on a frosty day.'
      }
    }
  ],
  life: {
    de: `Im Zimmer und draußen am Fenster hängen oft Flüssigkeitsthermometer. Das Fieberthermometer misst nur einen kleinen Bereich, ist dafür aber sehr fein unterteilt. Ein Digitalthermometer benutzt einen elektrischen Fühler.

Ein Tipp für echte Messungen: Warte, bis sich die Säule nicht mehr bewegt. Das Thermometer zeigt nämlich seine eigene Temperatur an. Es muss erst so warm oder kalt werden wie das Wasser.

In der nächsten Lektion „Das Teilchenmodell“ schaust du dir die winzigen Teilchen genauer an.`,
    zh: `房间里和窗外常挂着液体温度计。体温计只测很小的一段范围，但刻度分得很细。数字温度计用的是电子探头。

实际测量的小窍门：等到液柱不再移动。温度计显示的是它自己的温度，它得先变得和水一样热或一样冷。

在下一课“粒子模型”中，你会更仔细地看看这些非常小的粒子。`,
    en: `Liquid thermometers often hang in rooms and outside windows. A clinical thermometer covers only a small range, but is very finely divided. A digital thermometer uses an electrical sensor.

A tip for real measurements: wait until the column stops moving. A thermometer shows its own temperature. It first has to become as warm or as cold as the water.

In the next lesson, "The particle model", you take a closer look at the tiny particles.`
  },
  quiz: [
    {
      q: { de: 'Beim Thermometer aus dem Versuch ist die Säule 50 mm lang. Welche Temperatur ist das?', zh: '实验中的那支温度计，液柱长 50 mm。温度是多少？', en: 'On the thermometer from the experiment the column is 50 mm long. What temperature is that?' },
      options: [
        { de: '20 °C', zh: '20 °C', en: '20 °C' },
        { de: '30 °C', zh: '30 °C', en: '30 °C' },
        { de: '50 °C', zh: '50 °C', en: '50 °C' }
      ],
      answer: 0,
      explain: { de: 'Ab 20 mm (0 °C) ist die Säule 30 mm länger. In 30 mm passen 20 Teile zu je 1,5 mm: 20 °C.', zh: '从 20 mm（0 °C）算起，液柱长出 30 mm。30 mm 里能放下 20 个 1.5 mm：20 °C。', en: 'Counting from 20 mm (0 °C), the column is 30 mm longer. 30 mm hold 20 parts of 1.5 mm each: 20 °C.' }
    },
    {
      q: { de: 'Bei einem anderen Thermometer ist die Säule in Eiswasser 10 mm und in siedendem Wasser (normaler Luftdruck) 110 mm lang. Sie steigt für jedes Grad gleich viel. Jetzt ist sie 60 mm lang. Welche Temperatur ist das?', zh: '另一支温度计，在冰水里液柱长 10 mm，在沸水里（标准大气压）长 110 mm。每升高一度，液柱上升得一样多。现在液柱长 60 mm。温度是多少？', en: 'On another thermometer the column is 10 mm long in ice water and 110 mm in boiling water (normal air pressure). It rises by the same amount for every degree. Now it is 60 mm long. What temperature is that?' },
      options: [
        { de: '50 °C', zh: '50 °C', en: '50 °C' },
        { de: '60 °C', zh: '60 °C', en: '60 °C' },
        { de: '40 °C', zh: '40 °C', en: '40 °C' }
      ],
      answer: 0,
      explain: { de: 'Zwischen 0 °C und 100 °C liegen 100 mm, also ist 1 °C gleich 1 mm. 60 mm sind 50 mm über dem Eispunkt: 50 °C.', zh: '0 °C 到 100 °C 之间是 100 mm，所以 1 °C 对应 1 mm。60 mm 比冰点高 50 mm：50 °C。', en: 'There are 100 mm between 0 °C and 100 °C, so 1 °C is 1 mm. 60 mm is 50 mm above the ice point: 50 °C.' }
    },
    {
      q: { de: 'Zwei Thermometer haben unten gleich viel von derselben Flüssigkeit. Eines hat ein dünneres Röhrchen. Beide werden gleich stark erwärmt. Was passiert?', zh: '两支温度计下端装着同样多的同一种液体，其中一支的管子更细。两者升高同样多的温度。会怎样？', en: 'Two thermometers hold the same amount of the same liquid at the bottom. One has a thinner tube. Both are warmed by the same amount. What happens?' },
      options: [
        { de: 'Im dünneren Röhrchen steigt die Säule weiter.', zh: '细管里的液柱上升得更多。', en: 'The column rises further in the thinner tube.' },
        { de: 'Im dickeren Röhrchen steigt die Säule weiter.', zh: '粗管里的液柱上升得更多。', en: 'The column rises further in the wider tube.' },
        { de: 'Beide Säulen steigen gleich weit.', zh: '两支液柱上升得一样多。', en: 'Both columns rise equally far.' }
      ],
      answer: 0,
      explain: { de: 'Beide Flüssigkeiten dehnen sich gleich stark aus. Im engen Röhrchen braucht dieselbe Menge aber ein längeres Stück.', zh: '两份液体膨胀得一样多。但在细管里，同样多的液体要占更长的一段。', en: 'Both liquids expand equally. But in a narrow tube the same amount takes up a longer piece.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 20 + 1.5 * 0, note: 'column at 0 °C (mm)' },
    { v: 170, calc: () => 20 + 1.5 * 100, note: 'column at 100 °C (mm)' },
    { v: 150, calc: () => 170 - 20, note: 'distance ice to boiling (mm)' },
    { v: 1.5, calc: () => 150 / 100, note: 'mm per °C' },
    { v: 47, calc: () => 20 + 1.5 * 18, note: 'tap water column' },
    { v: 27, calc: () => 47 - 20, note: 'tap minus ice' },
    { v: 18, calc: () => 27 / 1.5, note: 'tap temperature' },
    { v: 75.5, calc: () => 20 + 1.5 * 37, note: 'body column' },
    { v: 37, calc: () => (75.5 - 20) / 1.5, note: 'body temperature' },
    { v: 113, calc: () => 20 + 1.5 * 62, note: 'tea column' },
    { v: 62, calc: () => (113 - 20) / 1.5, note: 'tea temperature' },
    { v: 30, calc: () => 50 - 20, note: 'quiz 1 difference' },
    { v: 20, calc: () => 30 / 1.5, note: 'quiz 1 result' },
    { v: 50, calc: () => 60 - 10, note: 'quiz 2 result' },
    { v: 100, calc: () => 110 - 10, note: 'quiz 2 span' }
  ]
});
