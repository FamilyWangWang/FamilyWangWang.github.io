/* T-D08 · Wissen: Gase in Wasser: das Henry-Gesetz / 气体在水中的溶解：亨利定律 / Gases in water: Henry's law */
Lab.deep({
  id: 'T-D08',
  lead: {
    de: 'Wie viel Gas sich in Wasser löst, hängt vom Gas, von der Temperatur und vom Druck dieses Gases über dem Wasser ab. Das [[henry_gesetz|Henry-Gesetz]] sagt: Die gelöste Konzentration ist proportional zum [[partialdruck|Partialdruck]], **c = k_H · p**.',
    zh: '气体能在水里溶解多少，取决于气体种类、温度，以及水面上方这种气体的压强。[[henry_gesetz]]指出：溶解的浓度与[[partialdruck]]成正比，**c = k_H · p**。',
    en: 'How much gas dissolves in water depends on the gas, on the temperature and on the pressure of this gas above the water. [[henry_gesetz|Henry’s law]] says: the dissolved concentration is proportional to the [[partialdruck|partial pressure]], **c = k_H · p**.'
  },
  seen: {
    de: `Im Labor stand ein Zylinder mit Wasser, darüber ein Gasraum mit Kolben. Die Kugeln sind ein Modell für Gasteilchen: oben im Gasraum, unten die gelösten. Unter dem Bild zeigt die Anzeige k_H, p und die gelöste Menge c, einmal in mmol/L und einmal in mg/L.

Zuerst hast du bei CO₂ und 25 °C den Druck von 1 bar auf 4 bar erhöht. Im Gasraum und im Wasser waren danach deutlich mehr Kugeln zu sehen, und die Anzeige stieg von 34,00 mmol/L auf 136,00 mmol/L, also genau auf das Vierfache.

Dann hast du geschätzt, was in einem Teich passiert, der wärmer wird, und es mit Sauerstoff bei 0,2 bar nachgeprüft: 10 °C und 40 °C. Bei 40 °C löst sich weniger als bei 10 °C. Im Wasser schwebt dabei jeweils nur eine einzelne Kugel, denn es löst sich sehr wenig O₂; den Unterschied zeigt dir die Anzeige. Zum Schluss hast du bei 1 bar und 25 °C die drei Gase verglichen.

<table><tr><th>Gas</th><th>T</th><th>p</th><th>c in mmol/L</th><th>in mg/L</th></tr><tr><td>CO₂</td><td>25 °C</td><td>1,0 bar</td><td>34,00</td><td>1496,0</td></tr><tr><td>CO₂</td><td>25 °C</td><td>4,0 bar</td><td>136,00</td><td>5984,0</td></tr><tr><td>O₂</td><td>10 °C</td><td>0,2 bar</td><td>0,35</td><td>11,3</td></tr><tr><td>O₂</td><td>40 °C</td><td>0,2 bar</td><td>0,20</td><td>6,3</td></tr><tr><td>O₂</td><td>25 °C</td><td>1,0 bar</td><td>1,30</td><td>41,6</td></tr><tr><td>N₂</td><td>25 °C</td><td>1,0 bar</td><td>0,64</td><td>17,9</td></tr></table>

Das Diagramm zeigt für das gewählte Gas drei Ursprungsgeraden, eine für jede Temperatur. Die Gerade für 10 °C verläuft am steilsten, die für 40 °C am flachsten.`,
    zh: `实验室里有一个装水的圆筒，上面是带活塞的气相空间。小球是气体粒子的模型：上面是气相中的粒子，下面是溶解的粒子。画面下方的读数给出 k_H、p 和溶解量 c，分别用 mmol/L 和 mg/L 表示。

首先，你在 CO₂、25 °C 下把压强从 1 bar 增加到 4 bar。之后气相和水中的小球都明显变多，读数从 34.00 mmol/L 升到 136.00 mmol/L，正好是原来的四倍。

接着你猜测了池塘变暖时会发生什么，并用 0.2 bar 的氧气验证：10 °C 和 40 °C。40 °C 时溶解得比 10 °C 时少。由于 O₂ 溶解得很少，两种情况下水中都只漂着一个小球，差别要从读数上看。最后你在 1 bar、25 °C 下比较了三种气体。

<table><tr><th>气体</th><th>T</th><th>p</th><th>c（mmol/L）</th><th>（mg/L）</th></tr><tr><td>CO₂</td><td>25 °C</td><td>1.0 bar</td><td>34.00</td><td>1496.0</td></tr><tr><td>CO₂</td><td>25 °C</td><td>4.0 bar</td><td>136.00</td><td>5984.0</td></tr><tr><td>O₂</td><td>10 °C</td><td>0.2 bar</td><td>0.35</td><td>11.3</td></tr><tr><td>O₂</td><td>40 °C</td><td>0.2 bar</td><td>0.20</td><td>6.3</td></tr><tr><td>O₂</td><td>25 °C</td><td>1.0 bar</td><td>1.30</td><td>41.6</td></tr><tr><td>N₂</td><td>25 °C</td><td>1.0 bar</td><td>0.64</td><td>17.9</td></tr></table>

图表中，对所选气体画出三条过原点的直线，每个温度一条。10 °C 的直线最陡，40 °C 的最平缓。`,
    en: `In the lab there was a cylinder of water with a gas space and a piston above it. The balls are a model for gas particles: in the gas space at the top, the dissolved ones below. Under the picture the readout gives k_H, p and the dissolved amount c, in mmol/L and in mg/L.

First you raised the pressure from 1 bar to 4 bar with CO₂ at 25 °C. After that there were clearly more balls in the gas space and in the water, and the readout rose from 34.00 mmol/L to 136.00 mmol/L, exactly four times as much.

Then you guessed what happens in a pond that gets warmer and checked it with oxygen at 0.2 bar: 10 °C and 40 °C. Less dissolves at 40 °C than at 10 °C. In the water only a single ball floats in each case because very little O₂ dissolves; the readout shows you the difference. Finally you compared the three gases at 1 bar and 25 °C.

<table><tr><th>gas</th><th>T</th><th>p</th><th>c in mmol/L</th><th>in mg/L</th></tr><tr><td>CO₂</td><td>25 °C</td><td>1.0 bar</td><td>34.00</td><td>1,496.0</td></tr><tr><td>CO₂</td><td>25 °C</td><td>4.0 bar</td><td>136.00</td><td>5,984.0</td></tr><tr><td>O₂</td><td>10 °C</td><td>0.2 bar</td><td>0.35</td><td>11.3</td></tr><tr><td>O₂</td><td>40 °C</td><td>0.2 bar</td><td>0.20</td><td>6.3</td></tr><tr><td>O₂</td><td>25 °C</td><td>1.0 bar</td><td>1.30</td><td>41.6</td></tr><tr><td>N₂</td><td>25 °C</td><td>1.0 bar</td><td>0.64</td><td>17.9</td></tr></table>

For the chosen gas the diagram shows three straight lines through the origin, one for each temperature. The line for 10 °C is the steepest, the one for 40 °C the flattest.`
  },
  why: {
    de: `An der Wasseroberfläche passieren ständig zwei Dinge: Gasteilchen treffen auf das Wasser und werden aufgenommen, und gelöste Teilchen verlassen das Wasser wieder. Anfangs, bei noch wenig gelöstem Gas, treten mehr ein als aus. Je mehr gelöst ist, desto mehr treten auch wieder aus. Sind beide Raten gleich, ist ein **dynamisches Gleichgewicht** erreicht: Die Konzentration bleibt konstant, obwohl weiter Teilchen hin und her wandern.

**Warum proportional zum Druck?** Verdoppelst du den Partialdruck (bei gleicher Temperatur), sind doppelt so viele Teilchen in jedem Liter Gasraum. Also treffen pro Sekunde doppelt so viele auf die Oberfläche. Gleich viele wie hineingehen müssen auch wieder heraus, und das geschieht erst, wenn doppelt so viele gelöst sind. Stell dir eine Halle mit Drehtür vor: Stehen draußen doppelt so viele Leute, kommen doppelt so viele herein. Ein Ausgleich stellt sich erst ein, wenn drinnen auch doppelt so viele sind, von denen wieder welche hinausgehen.

**Warum zählt der Partialdruck?** Jedes Gas eines Gemisches stellt sein eigenes Gleichgewicht ein. Für den Sauerstoff in der Luft zählt nur sein Anteil am Druck, etwa 0,2 bar von 1 bar.

**Warum weniger bei Wärme?** Beim Lösen dieser Gase wird Wärme frei. Nach dem Prinzip von Le Chatelier verschiebt Erwärmen das Gleichgewicht in die Richtung, die Wärme aufnimmt, also hin zum Gas. Anschaulich: In warmem Wasser bewegen sich die Teilchen heftiger, und gelöste Gasteilchen entkommen leichter.

**Warum unterscheiden sich die Gase?** Wie stark Wassermoleküle ein Gasteilchen anziehen, ist verschieden. N₂ und O₂ sind unpolar und klein und werden schwach gehalten. CO₂ hat polare Bindungen, wird stärker angezogen und reagiert zu einem kleinen Teil zu Kohlensäure.`,
    zh: `水面上不停地发生两件事：气体粒子撞到水面被水吸收，溶解的粒子又离开水。开始时溶解的气体还少，进去的比出来的多。溶解得越多，出来的也越多。当两个速率相等时，就达到了**动态平衡**：浓度保持不变，尽管粒子仍在进进出出。

**为什么与压强成正比？** 把分压加倍（温度不变），气相每升中的粒子数就加倍，于是每秒撞到水面的粒子也加倍。进去多少就得出来多少，而这要等溶解的粒子也加倍时才能实现。想象一个装旋转门的大厅：门外的人多一倍，进来的人就多一倍；只有厅里的人也多一倍、出去的人随之增多时，两边才达到平衡。

**为什么看分压？** 混合气体中每种气体各自建立平衡。对空气中的氧气来说，只算它在总压中的那一份，大约 1 bar 中的 0.2 bar。

**为什么温度高时溶解得少？** 这几种气体溶解时放热。根据勒夏特列原理，升温使平衡向吸热的方向移动，也就是向气体方向移动。直观地说：温水中粒子运动更剧烈，溶解的气体粒子更容易逃出去。

**为什么不同气体不一样？** 水分子对不同气体粒子的吸引力不同。N₂ 和 O₂ 是非极性的小分子，被水拉住得很弱。CO₂ 含有极性键，受到的吸引更强，还有一小部分反应生成碳酸。`,
    en: `Two things happen all the time at the water surface: gas particles hit the water and are taken up, and dissolved particles leave the water again. At first, while little gas is dissolved, more go in than come out. The more is dissolved, the more come out. When both rates are equal, a **dynamic equilibrium** is reached: the concentration stays constant although particles keep moving in and out.

**Why proportional to the pressure?** If you double the partial pressure (at the same temperature), there are twice as many particles in every litre of gas space. So twice as many hit the surface each second. As many must come out as go in, and that only happens when twice as many are dissolved. Picture a hall with a revolving door: with twice as many people outside, twice as many come in. A balance is reached only when there are twice as many inside too, some of whom go out again.

**Why the partial pressure?** Each gas in a mixture reaches its own equilibrium. For the oxygen in air only its share of the pressure counts, about 0.2 bar out of 1 bar.

**Why less when it is warm?** Heat is released when these gases dissolve. By Le Chatelier’s principle, warming shifts the equilibrium in the direction that takes up heat, that is, towards the gas. Picture it this way: in warm water the particles move more violently, and dissolved gas particles escape more easily.

**Why do the gases differ?** Water molecules attract different gas particles with different strength. N₂ and O₂ are small non-polar molecules and are held weakly. CO₂ has polar bonds, is attracted more strongly and reacts to a small extent to form carbonic acid.`
  },
  formula: {
    intro: {
      de: 'Das Henry-Gesetz gilt für verdünnte Lösungen bei mäßigem Druck und für Gase, die nur wenig mit Wasser reagieren.',
      zh: '亨利定律适用于稀溶液、压强不太高的情况，并且要求气体与水几乎不反应。',
      en: 'Henry’s law holds for dilute solutions at moderate pressure and for gases that react only little with water.'
    },
    eq: 'c = k_H · p',
    read: {
      de: 'Konzentration gleich Henry-Konstante mal Partialdruck.',
      zh: '浓度等于亨利常数乘以分压。',
      en: 'concentration equals Henry constant times partial pressure.'
    },
    symbols: [
      ['c', { de: 'Stoffmengenkonzentration des gelösten Gases in mol/L', zh: '溶解气体的物质的量浓度，单位 mol/L', en: 'molar concentration of the dissolved gas in mol/L' }],
      ['k_H', { de: 'Henry-Konstante in mol/(L·bar); hängt vom Gas, vom Lösungsmittel und von der Temperatur ab', zh: '亨利常数，单位 mol/(L·bar)；取决于气体、溶剂和温度', en: 'Henry constant in mol/(L·bar); depends on the gas, the solvent and the temperature' }],
      ['p', { de: 'Partialdruck des Gases über der Lösung in bar', zh: '溶液上方该气体的分压，单位 bar', en: 'partial pressure of the gas above the solution in bar' }]
    ],
    example: {
      de: `Sprudel, CO₂ bei 25 °C, k_H = 34 mmol/(L·bar), p = 4 bar:

c = 34 mmol/(L·bar) · 4 bar = **136 mmol/L**

Mit der molaren Masse M = 44 g/mol: 0,136 mol/L · 44 g/mol ≈ **6,0 g/L**. In einer 1,5-L-Flasche wären das etwa 9 g CO₂ (wenn die Flasche 1,5 L Flüssigkeit enthält).`,
      zh: `气泡水，25 °C 的 CO₂，k_H = 34 mmol/(L·bar)，p = 4 bar：

c = 34 mmol/(L·bar) · 4 bar = **136 mmol/L**

用摩尔质量 M = 44 g/mol：0.136 mol/L · 44 g/mol ≈ **6.0 g/L**。一个装有 1.5 L 液体的瓶子里大约有 9 g CO₂。`,
      en: `Sparkling water, CO₂ at 25 °C, k_H = 34 mmol/(L·bar), p = 4 bar:

c = 34 mmol/(L·bar) · 4 bar = **136 mmol/L**

With the molar mass M = 44 g/mol: 0.136 mol/L · 44 g/mol ≈ **6.0 g/L**. A bottle holding 1.5 L of liquid would contain about 9 g of CO₂.`
    },
    deeper: {
      de: 'Die Temperaturabhängigkeit rechnet das Modell mit k_H(T) = k_H(25 °C) · exp[C · (1/T − 1/298,15 K)], T in Kelvin. Für O₂ ist C = 1700 K. Bei 10 °C (283,15 K) ergibt sich k_H ≈ 1,76 mmol/(L·bar), bei 40 °C (313,15 K) nur 0,99 mmol/(L·bar). Ein größeres C bedeutet eine stärkere Abhängigkeit: CO₂ hat C = 2400 K, N₂ nur 1300 K.',
      zh: '模型用 k_H(T) = k_H(25 °C) · exp[C · (1/T − 1/298.15 K)] 计算温度的影响，T 用开尔文。O₂ 的 C = 1700 K。10 °C（283.15 K）时 k_H ≈ 1.76 mmol/(L·bar)，40 °C（313.15 K）时只有 0.99 mmol/(L·bar)。C 越大，对温度越敏感：CO₂ 的 C = 2400 K，N₂ 只有 1300 K。',
      en: 'The model calculates the temperature dependence with k_H(T) = k_H(25 °C) · exp[C · (1/T − 1/298.15 K)], T in kelvin. For O₂, C = 1700 K. At 10 °C (283.15 K) this gives k_H ≈ 1.76 mmol/(L·bar), at 40 °C (313.15 K) only 0.99 mmol/(L·bar). A larger C means a stronger dependence: CO₂ has C = 2400 K, N₂ only 1300 K.'
    }
  },
  mistakes: [
    {
      claim: { de: '„In warmem Wasser löst sich alles besser, also auch Gase.“', zh: '“温水里什么都溶得更多，气体也一样。”', en: '"Everything dissolves better in warm water, so gases do too."' },
      fix: {
        de: 'Viele Feststoffe wie Zucker lösen sich in warmem Wasser besser, aber nicht alle. Bei den Gasen O₂, CO₂ und N₂ ist es hier umgekehrt: Ihre [[loeslichkeit]] sinkt, wenn das Wasser wärmer wird.',
        zh: '很多固体（如蔗糖）在温水中溶解得更多，但并非全部。而对这里的气体 O₂、CO₂、N₂ 来说恰好相反：水越热，它们的[[loeslichkeit]]越低。',
        en: 'Many solids such as sugar dissolve better in warm water, but not all. For the gases O₂, CO₂ and N₂ it is the other way round: their [[loeslichkeit|solubility]] falls as the water gets warmer.'
      }
    },
    {
      claim: { de: '„Bei vierfachem Druck wird die Henry-Konstante viermal so groß.“', zh: '“压强变为四倍，亨利常数也变为四倍。”', en: '"At four times the pressure the Henry constant becomes four times as large."' },
      fix: {
        de: 'k_H bleibt gleich, solange Gas und Temperatur gleich bleiben. Die Anzeige zeigte bei 1 bar und bei 4 bar dieselben 34,00 mmol/(L·bar). Vervierfacht hat sich die Konzentration c.',
        zh: '只要气体和温度不变，k_H 就不变。1 bar 和 4 bar 时读数中都是 34.00 mmol/(L·bar)。变为四倍的是浓度 c。',
        en: 'k_H stays the same as long as gas and temperature stay the same. At 1 bar and at 4 bar the readout showed the same 34.00 mmol/(L·bar). What became four times as large is the concentration c.'
      }
    },
    {
      claim: { de: '„Bei 1 bar Luftdruck löst sich Sauerstoff mit p = 1 bar.“', zh: '“气压是 1 bar，所以计算氧气溶解就用 p = 1 bar。”', en: '"At 1 bar air pressure, oxygen dissolves with p = 1 bar."' },
      fix: {
        de: 'Es zählt der Partialdruck des Sauerstoffs, in Luft etwa 0,2 bar. Bei 25 °C ergibt das nur 0,26 mmol/L statt 1,30 mmol/L.',
        zh: '要用氧气自己的分压，在空气中约为 0.2 bar。25 °C 时结果只有 0.26 mmol/L，而不是 1.30 mmol/L。',
        en: 'What counts is the partial pressure of oxygen, about 0.2 bar in air. At 25 °C that gives only 0.26 mmol/L instead of 1.30 mmol/L.'
      }
    },
    {
      claim: { de: '„Im Gleichgewicht geht kein Gas mehr ins Wasser.“', zh: '“达到平衡后，气体就不再进入水中了。”', en: '"At equilibrium no more gas goes into the water."' },
      fix: {
        de: 'Es gehen weiter Teilchen hinein, aber pro Sekunde genauso viele heraus. Deshalb ändert sich die Konzentration nicht mehr.',
        zh: '仍有粒子不断进入，只是每秒出来的一样多，所以浓度不再变化。',
        en: 'Particles keep going in, but just as many come out each second. That is why the concentration no longer changes.'
      }
    }
  ],
  life: {
    de: `**Sprudel:** In der Flasche steht CO₂ unter Druck über dem Getränk. Beim Öffnen entweicht dieses Gas, der CO₂-Partialdruck sinkt stark, und das Getränk enthält nun viel mehr CO₂, als zum neuen Gleichgewicht gehört. Nach und nach entweicht der Überschuss. Eine kalte, fest verschlossene Flasche bleibt länger spritzig.

**Tauchen:** Beim Tauchen mit Druckluft gilt: Mit der Tiefe steigt der Druck der Atemluft, und im Körper löst sich mehr Stickstoff. Wer zu schnell auftaucht, riskiert, dass er als Bläschen ausperlt. Deshalb tauchen Taucher langsam auf und machen bei Bedarf Pausen.

**Gewässer:** Wird ein Fluss durch Hitze oder warmes Kühlwasser erwärmt, kann er weniger Sauerstoff halten. Gleichzeitig brauchen Fische im warmen Wasser mehr davon.

Wie sich ein Stoff zwischen zwei Phasen verteilt, spielt auch in der nächsten Lektion, **Gaschromatographie**, eine wichtige Rolle.`,
    zh: `**气泡水：** 瓶子里饮料上方是有压强的 CO₂。开瓶时这些气体跑掉，CO₂ 分压大大降低，饮料里的 CO₂ 就远多于新平衡应有的量，多余部分逐渐逸出。冷藏并拧紧瓶盖，气泡能保持得更久。

**潜水：** 使用压缩空气潜水时，越深，呼吸气体的压强越大，体内溶解的氮气越多。上浮过快时，氮气可能形成气泡析出。所以潜水员要慢慢上浮，必要时中途停留。

**水体：** 河水因高温或温热的冷却水排放而升温后，能保持的氧气变少，而鱼在温水中却需要更多氧气。

物质在两相之间如何分配，在下一课**气相色谱法**中同样起着重要作用。`,
    en: `**Sparkling water:** in the bottle there is CO₂ under pressure above the drink. When you open it, this gas escapes, the CO₂ partial pressure drops sharply, and the drink now holds much more CO₂ than belongs to the new equilibrium. The excess escapes bit by bit. A cold, tightly closed bottle stays fizzy longer.

**Diving:** when you dive with compressed air, the pressure of the breathing gas rises with depth, and more nitrogen dissolves in the body. A diver who surfaces too fast risks that it forms bubbles. That is why divers come up slowly and make stops when needed.

**Rivers and lakes:** when a river is warmed by a heatwave or by warm cooling water, it can hold less oxygen. At the same time fish need more of it in warm water.

How a substance is shared between two phases also plays an important part in the next lesson, **Gas chromatography**.`
  },
  quiz: [
    {
      q: { de: 'CO₂ hat bei 25 °C k_H = 34 mmol/(L·bar). Wie groß ist c im Gleichgewicht bei p = 2 bar CO₂?', zh: '25 °C 时 CO₂ 的 k_H = 34 mmol/(L·bar)。CO₂ 分压 p = 2 bar、达到平衡时 c 是多少？', en: 'At 25 °C, CO₂ has k_H = 34 mmol/(L·bar). What is c at equilibrium at p = 2 bar of CO₂?' },
      options: [
        { de: '68 mmol/L', zh: '68 mmol/L', en: '68 mmol/L' },
        { de: '17 mmol/L', zh: '17 mmol/L', en: '17 mmol/L' },
        { de: '36 mmol/L', zh: '36 mmol/L', en: '36 mmol/L' },
        { de: '34 mmol/L', zh: '34 mmol/L', en: '34 mmol/L' }
      ],
      answer: 0,
      explain: { de: 'c = k_H · p = 34 mmol/(L·bar) · 2 bar = 68 mmol/L.', zh: 'c = k_H · p = 34 mmol/(L·bar) · 2 bar = 68 mmol/L。', en: 'c = k_H · p = 34 mmol/(L·bar) · 2 bar = 68 mmol/L.' }
    },
    {
      q: { de: 'Über Wasser steht Sauerstoff, das Gleichgewicht ist erreicht. Was erhöht die gelöste O₂-Konzentration im neuen Gleichgewicht?', zh: '水面上方是氧气，已达到平衡。哪种做法能提高新平衡时溶解的 O₂ 浓度？', en: 'There is oxygen above water and equilibrium has been reached. What raises the dissolved O₂ concentration at the new equilibrium?' },
      options: [
        { de: 'Das Wasser abkühlen, bei gleichem O₂-Partialdruck.', zh: '把水冷却，O₂ 分压不变。', en: 'Cooling the water, at the same O₂ partial pressure.' },
        { de: 'Länger warten, ohne sonst etwas zu ändern.', zh: '再多等一会儿，其他都不变。', en: 'Waiting longer without changing anything else.' },
        { de: 'N₂ zugeben, wobei O₂-Partialdruck und Temperatur gleich bleiben.', zh: '通入 N₂，但 O₂ 分压和温度保持不变。', en: 'Adding N₂ while the O₂ partial pressure and temperature stay the same.' },
        { de: 'Das Wasser erwärmen, bei gleichem O₂-Partialdruck.', zh: '把水加热，O₂ 分压不变。', en: 'Warming the water, at the same O₂ partial pressure.' }
      ],
      answer: 0,
      explain: { de: 'k_H wird beim Abkühlen größer. Im Gleichgewicht ändert Warten nichts, und für O₂ zählt nur sein eigener Partialdruck.', zh: '降温时 k_H 变大。处于平衡时再等也不变，而 O₂ 只看它自己的分压。', en: 'k_H grows on cooling. At equilibrium waiting changes nothing, and for O₂ only its own partial pressure counts.' }
    },
    {
      q: { de: 'In Luft gilt p(O₂) = 0,21 bar und p(N₂) = 0,78 bar. Bei 25 °C ist k_H(O₂) = 1,30 und k_H(N₂) = 0,64 mmol/(L·bar). Was stimmt für Wasser im Gleichgewicht mit Luft?', zh: '空气中 p(O₂) = 0.21 bar，p(N₂) = 0.78 bar。25 °C 时 k_H(O₂) = 1.30，k_H(N₂) = 0.64 mmol/(L·bar)。对与空气达到平衡的水，哪项正确？', en: 'In air p(O₂) = 0.21 bar and p(N₂) = 0.78 bar. At 25 °C, k_H(O₂) = 1.30 and k_H(N₂) = 0.64 mmol/(L·bar). What is true for water in equilibrium with air?' },
      options: [
        { de: 'Es ist fast doppelt so viel N₂ wie O₂ gelöst (in mol/L).', zh: '溶解的 N₂ 接近 O₂ 的两倍（按 mol/L）。', en: 'Nearly twice as much N₂ as O₂ is dissolved (in mol/L).' },
        { de: 'Es ist mehr O₂ als N₂ gelöst, weil k_H(O₂) größer ist.', zh: '溶解的 O₂ 比 N₂ 多，因为 k_H(O₂) 更大。', en: 'More O₂ than N₂ is dissolved, because k_H(O₂) is larger.' },
        { de: 'Von beiden ist gleich viel gelöst.', zh: '两者溶解得一样多。', en: 'Equal amounts of both are dissolved.' },
        { de: 'Es ist fast viermal so viel N₂ wie O₂ gelöst.', zh: '溶解的 N₂ 接近 O₂ 的四倍。', en: 'Nearly four times as much N₂ as O₂ is dissolved.' }
      ],
      answer: 0,
      explain: { de: 'N₂: 0,64 · 0,78 ≈ 0,50 mmol/L; O₂: 1,30 · 0,21 ≈ 0,27 mmol/L. Das Verhältnis ist etwa 1,8.', zh: 'N₂：0.64 · 0.78 ≈ 0.50 mmol/L；O₂：1.30 · 0.21 ≈ 0.27 mmol/L。比值约为 1.8。', en: 'N₂: 0.64 · 0.78 ≈ 0.50 mmol/L; O₂: 1.30 · 0.21 ≈ 0.27 mmol/L. The ratio is about 1.8.' }
    }
  ],
  ledger: [
    { v: 34.00, calc: () => 3.4e-2 * 1000, note: 'CO2 1 bar 25 °C, mmol/L; also k_H' },
    { v: 136.00, calc: () => 3.4e-2 * 4 * 1000, note: 'CO2 4 bar 25 °C, mmol/L' },
    { v: 1496.0, calc: () => 3.4e-2 * 44 * 1000, note: 'CO2 1 bar, mg/L' },
    { v: 5984.0, calc: () => 3.4e-2 * 4 * 44 * 1000, note: 'CO2 4 bar, mg/L' },
    { v: 0.35, calc: () => 1.3e-3 * Math.exp(1700 * (1 / 283.15 - 1 / 298.15)) * 0.2 * 1000, note: 'O2 0.2 bar 10 °C, mmol/L' },
    { v: 11.3, calc: () => 1.3e-3 * Math.exp(1700 * (1 / 283.15 - 1 / 298.15)) * 0.2 * 32000, note: 'O2 0.2 bar 10 °C, mg/L' },
    { v: 0.20, calc: () => 1.3e-3 * Math.exp(1700 * (1 / 313.15 - 1 / 298.15)) * 0.2 * 1000, note: 'O2 0.2 bar 40 °C, mmol/L' },
    { v: 6.3, calc: () => 1.3e-3 * Math.exp(1700 * (1 / 313.15 - 1 / 298.15)) * 0.2 * 32000, note: 'O2 0.2 bar 40 °C, mg/L' },
    { v: 1.30, calc: () => 1.3e-3 * 1000, note: 'O2 1 bar 25 °C' },
    { v: 41.6, calc: () => 1.3e-3 * 32000, note: 'O2 1 bar, mg/L' },
    { v: 0.64, calc: () => 6.4e-4 * 1000, note: 'N2 1 bar 25 °C' },
    { v: 17.9, calc: () => 6.4e-4 * 28000, note: 'N2 1 bar, mg/L' },
    { v: 0.136, calc: () => 3.4e-2 * 4, note: 'mol/L' },
    { v: 6.0, calc: () => 3.4e-2 * 4 * 44, note: 'g/L' },
    { v: 9, calc: () => 3.4e-2 * 4 * 44 * 1.5, approx: true, note: 'g in 1.5 L' },
    { v: 1.76, calc: () => 1.3e-3 * Math.exp(1700 * (1 / 283.15 - 1 / 298.15)) * 1000, note: 'k_H O2 10 °C' },
    { v: 0.99, calc: () => 1.3e-3 * Math.exp(1700 * (1 / 313.15 - 1 / 298.15)) * 1000, note: 'k_H O2 40 °C' },
    { v: 0.26, calc: () => 1.3 * 0.2, note: 'O2 from air 25 °C' },
    { v: 68, calc: () => 34 * 2, note: 'quiz 1' },
    { v: 17, calc: () => 34 / 2, note: 'quiz 1 wrong' },
    { v: 36, calc: () => 34 + 2, note: 'quiz 1 wrong' },
    { v: 0.50, calc: () => 0.64 * 0.78, note: 'quiz 3 N2' },
    { v: 0.27, calc: () => 1.3 * 0.21, note: 'quiz 3 O2' },
    { v: 1.8, calc: () => (0.64 * 0.78) / (1.3 * 0.21), note: 'quiz 3 ratio' }
  ]
});
