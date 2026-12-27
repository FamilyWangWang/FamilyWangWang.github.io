/* P-D09 · Wissen: Markow-Ketten – das Wetter von morgen / 马尔可夫链 / Markov chains */
Lab.deep({
  id: 'P-D09',
  lead: {
    de: 'In einer [[markow_kette|Markow-Kette]] hängt der nächste Zustand nur vom jetzigen ab. Aus einer einzigen Übergangstabelle kannst du berechnen, wie wahrscheinlich Sonne, Wolken oder Regen in einigen Tagen sind. Nach vielen Schritten spielt der Start in unserem Wettermodell praktisch keine Rolle mehr.',
    zh: '在[[markow_kette]]中，下一个状态只取决于当前状态。用一张转移表就能算出几天后晴、多云、下雨的概率。在我们的天气模型里，走了很多步之后，起点实际上就不再起作用了。',
    en: 'In a [[markow_kette|Markov chain]] the next state depends only on the current one. From a single transition table you can calculate how likely sun, clouds or rain are in a few days. After many steps the start practically no longer matters in our weather model.'
  },
  seen: {
    de: `Im Labor stehen drei Scheiben: gelb für Sonne, grau für Wolken, blau für Regen. Die Säule auf jeder Scheibe zeigt die [[wahrscheinlichkeit|Wahrscheinlichkeit]] dieses Wetters. Die Pfeile zwischen den Scheiben zeigen die Wechsel; je dicker, desto wahrscheinlicher. Für „das Wetter bleibt gleich“ ist kein Pfeil gezeichnet. Alle Übergänge stehen in dieser Tabelle:

<table><tr><th>heute \\ morgen</th><th>Sonne</th><th>Wolken</th><th>Regen</th></tr><tr><th>Sonne</th><td>0,6</td><td>0,3</td><td>0,1</td></tr><tr><th>Wolken</th><td>0,3</td><td>0,4</td><td>0,3</td></tr><tr><th>Regen</th><td>0,2</td><td>0,4</td><td>0,4</td></tr></table>

Zuerst hast du bei Sonne gestartet und mit dem Regler **Anzahl der Tage danach** zwei Tage verfolgt. Unter dem Bild stand für morgen Sonne 60 %, Wolken 30 %, Regen 10 %, für übermorgen 47 %, 34 % und 19 %.

Dann solltest du vermuten, ob die Sonnenchance in 10 Tagen davon abhängt, ob heute die Sonne scheint oder es regnet. Zur Prüfung hast du unter **Wetter am Starttag** Regen gewählt und 10 Tage verfolgt. Ergebnis: Sonne 39,3 %, Wolken 36,1 %, Regen 24,6 %. Auch beim Start mit Sonne zeigt das Labor nach 10 Tagen genau diese Werte. Im **Diagramm** laufen die drei Kurven schon nach wenigen Tagen fast waagerecht.

<table><tr><th>Tag</th><td>0</td><td>1</td><td>2</td><td>3</td><td>10</td></tr><tr><th>Sonne, Start Sonne</th><td>100 %</td><td>60 %</td><td>47 %</td><td>42,2 %</td><td>39,3 %</td></tr><tr><th>Sonne, Start Regen</th><td>0 %</td><td>20 %</td><td>32 %</td><td>36,6 %</td><td>39,3 %</td></tr></table>`,
    zh: `实验室里有三个圆盘：黄色代表晴，灰色代表多云，蓝色代表雨。每个圆盘上的柱子表示这种天气的[[wahrscheinlichkeit|概率]]。圆盘之间的箭头表示天气的变化；越粗表示越可能。“天气保持不变”没有画箭头。所有转移都在这张表里：

<table><tr><th>今天 \\ 明天</th><th>晴</th><th>多云</th><th>雨</th></tr><tr><th>晴</th><td>0.6</td><td>0.3</td><td>0.1</td></tr><tr><th>多云</th><td>0.3</td><td>0.4</td><td>0.3</td></tr><tr><th>雨</th><td>0.2</td><td>0.4</td><td>0.4</td></tr></table>

首先你从晴天开始，用滑块**之后的天数**追踪了两天。图下面显示：明天晴 60 %，多云 30 %，雨 10 %；后天分别是 47 %、34 % 和 19 %。

接着你要猜一猜：10 天后出太阳的可能性，是否取决于今天是晴还是雨。为了验证，你在**起始日的天气**中选了雨，走了 10 天。结果：晴 39.3 %，多云 36.1 %，雨 24.6 %。如果从晴天开始，实验室在 10 天后显示的也正是这些数值。在**图表**中，三条曲线只过几天就几乎水平了。

<table><tr><th>天</th><td>0</td><td>1</td><td>2</td><td>3</td><td>10</td></tr><tr><th>晴的概率，起点晴</th><td>100 %</td><td>60 %</td><td>47 %</td><td>42.2 %</td><td>39.3 %</td></tr><tr><th>晴的概率，起点雨</th><td>0 %</td><td>20 %</td><td>32 %</td><td>36.6 %</td><td>39.3 %</td></tr></table>`,
    en: `In the lab there are three discs: yellow for sun, grey for clouds, blue for rain. The column on each disc shows the [[wahrscheinlichkeit|probability]] of that weather. The arrows between the discs show the changes; the thicker, the more likely. No arrow is drawn for "the weather stays the same". All transitions are in this table:

<table><tr><th>today \\ tomorrow</th><th>sun</th><th>clouds</th><th>rain</th></tr><tr><th>sun</th><td>0.6</td><td>0.3</td><td>0.1</td></tr><tr><th>clouds</th><td>0.3</td><td>0.4</td><td>0.3</td></tr><tr><th>rain</th><td>0.2</td><td>0.4</td><td>0.4</td></tr></table>

First you started with sun and followed two days with the slider **Number of days later**. Below the picture it said for tomorrow sun 60 %, clouds 30 %, rain 10 %, and for the day after tomorrow 47 %, 34 % and 19 %.

Then you had to guess whether the chance of sun in 10 days depends on whether it is sunny or raining today. To check, you chose rain under **Weather on the first day** and followed 10 days. Result: sun 39.3 %, clouds 36.1 %, rain 24.6 %. When starting with sun, too, the lab shows exactly these values after 10 days. In the **Diagram** the three curves run almost flat after only a few days.

<table><tr><th>day</th><td>0</td><td>1</td><td>2</td><td>3</td><td>10</td></tr><tr><th>sun, start sun</th><td>100 %</td><td>60 %</td><td>47 %</td><td>42.2 %</td><td>39.3 %</td></tr><tr><th>sun, start rain</th><td>0 %</td><td>20 %</td><td>32 %</td><td>36.6 %</td><td>39.3 %</td></tr></table>`
  },
  why: {
    de: `**Ein Schritt weiter: die Pfadregel.** Wie kommt man übermorgen zur Sonne? Über drei verschiedene Zwischenstationen: Sonne, Wolken oder Regen morgen. Denk an ein [[baumdiagramm|Baumdiagramm]]: Entlang eines Pfades werden die Wahrscheinlichkeiten multipliziert ([[pfadregel|Pfadregel]]), die Pfade zum selben Ziel werden addiert. Start Sonne: 0,6 · 0,6 + 0,3 · 0,3 + 0,1 · 0,2 = 0,47. Dass im zweiten Faktor nur das Wetter von morgen zählt, ist genau die Markow-Annahme.

Dieselbe Rechnung für alle drei Ziele ist eine Multiplikation mit der [[matrix|Matrix]] M: Neue Verteilung (Zeilenvektor) = alte Verteilung mal M. Nach n Tagen gilt also: Startverteilung mal Mⁿ.

**Warum vergisst die Kette ihren Start?** Nenne q die Wahrscheinlichkeit für Sonne nach n Tagen. Es gibt drei Werte: für den Start mit Sonne, mit Wolken und mit Regen. Am Anfang sind sie 1, 0 und 0. Um den Wert für n + 1 Tage zu bekommen, schaut man auf den ersten Tag: Je nach dessen Wetter bleibt ein alter Wert übrig. Jeder neue Wert ist also ein **gewichteter Mittelwert der drei alten**, mit den Gewichten aus einer Zeile der Tabelle.

Ein Mittelwert liegt nie außerhalb der gemittelten Zahlen. Darum kann der größte Wert nicht wachsen und der kleinste nicht sinken. Mehr noch: Zwei beliebige Zeilen der Tabelle haben einen gemeinsamen Anteil von mindestens 0,6. Für Sonne und Regen ist das 0,2 + 0,3 + 0,1 = 0,6 (jeweils die kleinere Zahl jeder Spalte). Dieser gemeinsame Anteil liefert beiden Mittelwerten denselben Beitrag und fällt in der Differenz weg. Nur ein Gewicht von höchstens 0,4 kann noch Unterschiede erzeugen. Also schrumpft der Abstand zwischen größtem und kleinstem Wert pro Tag mindestens auf das 0,4-Fache.

Nach n Tagen ist er höchstens 0,4ⁿ, nach 10 Tagen rund 0,0001, also etwa ein Hundertstel Prozentpunkt. Für Wolken und Regen geht es genauso. Alle drei Startwerte rücken auf eine gemeinsame Zahl zusammen.

Es ist wie beim Mischen von Farben: Wenn du in zwei Bechern immer wieder 60 % des Inhalts durch dieselbe Mischung ersetzt, sehen sie sich bald zum Verwechseln ähnlich.

**Was bleibt am Ende?** Ändert sich die Verteilung nicht mehr, dann muss gelten π · M = π. Das ist die [[stationaere_verteilung|stationäre Verteilung]]. Von der Sonne fließt dabei genauso viel Wahrscheinlichkeit weg, wie von Wolken und Regen neu hinzukommt. Das Wetter selbst kann sich weiter von Tag zu Tag ändern; nur die Wahrscheinlichkeiten stehen still.`,
    zh: `**走一步：路径乘法法则。**后天怎样到达晴天？要经过三个不同的中间站：明天是晴、多云或雨。想象一个[[baumdiagramm|树状图]]：沿一条路径把概率相乘（[[pfadregel|路径乘法法则]]），通向同一终点的路径相加。从晴天开始：0.6 · 0.6 + 0.3 · 0.3 + 0.1 · 0.2 = 0.47。第二个因数只看明天的天气，这正是马尔可夫假设。

对三个终点做同样的计算，就是乘以[[matrix|矩阵]] M：新分布（行向量）= 旧分布乘以 M。所以 n 天后：起始分布乘以 Mⁿ。

**链为什么会忘记起点？**把 n 天后晴天的概率记作 q。它有三个值：分别对应从晴、多云、雨开始。最初是 1、0、0。要得到 n + 1 天的值，先看第一天：第一天是什么天气，就接着用哪个旧值。所以每个新值都是**三个旧值的加权平均**，权重来自表中的一行。

平均值绝不会超出被平均的那些数的范围。所以最大值不会变大，最小值不会变小。不仅如此：表中任意两行都有至少 0.6 的公共部分。对晴和雨两行是 0.2 + 0.3 + 0.1 = 0.6（每一列取较小的数）。这部分公共权重给两个平均值同样的贡献，相减时就抵消了。只有至多 0.4 的权重还能造成差别。因此最大值与最小值之差每过一天至少缩小到原来的 0.4 倍。

n 天后这个差至多是 0.4ⁿ，10 天后约 0.0001，也就是大约百分之一个百分点。多云和雨的情形完全一样。三个起点的数值一起靠向同一个数。

这就像调颜色：如果一次又一次把两个杯子里 60 % 的液体换成相同的混合液，它们很快就几乎分不出来了。

**最后剩下什么？**分布不再变化时，必须满足 π · M = π。这就是[[stationaere_verteilung]]。这时从晴天流出的概率，恰好等于从多云和雨天流入的概率。天气本身仍然可能一天一个样；静止不动的只是概率。`,
    en: `**One step further: the path rule.** How do you reach sun the day after tomorrow? Via three different stops: sun, clouds or rain tomorrow. Picture a [[baumdiagramm|tree diagram]]: along a path the probabilities are multiplied ([[pfadregel|path rule]]), paths to the same target are added. Start sun: 0.6 · 0.6 + 0.3 · 0.3 + 0.1 · 0.2 = 0.47. That only tomorrow's weather counts in the second factor is exactly the Markov assumption.

The same calculation for all three targets is a multiplication by the [[matrix]] M: new distribution (row vector) = old distribution times M. So after n days: starting distribution times Mⁿ.

**Why does the chain forget its start?** Call q the probability of sun after n days. There are three values: for a start with sun, with clouds and with rain. At the beginning they are 1, 0 and 0. To get the value for n + 1 days, look at the first day: depending on its weather, one old value applies to the rest. So each new value is a **weighted average of the three old ones**, with the weights from one row of the table.

An average never lies outside the numbers being averaged. So the largest value cannot grow and the smallest cannot fall. More than that: any two rows of the table have a common part of at least 0.6. For sun and rain it is 0.2 + 0.3 + 0.1 = 0.6 (the smaller number in each column). This common part gives both averages the same contribution and cancels in the difference. Only a weight of at most 0.4 can still create differences. So the gap between the largest and smallest value shrinks each day to at most 0.4 times what it was.

After n days it is at most 0.4ⁿ, after 10 days about 0.0001, roughly a hundredth of a percentage point. Clouds and rain work the same way. All three starting values close in on one common number.

It is like mixing paint: if you keep replacing 60 % of the contents of two cups with the same mixture, they soon look practically identical.

**What remains in the end?** If the distribution no longer changes, then π · M = π must hold. This is the [[stationaere_verteilung|stationary distribution]]. Then exactly as much probability flows away from sun as flows in from clouds and rain. The weather itself can still change from day to day; only the probabilities stand still.`
  },
  formula: {
    intro: {
      de: 'Ist pₙ die Verteilung (Sonne, Wolken, Regen) nach n Tagen als Zeilenvektor, so gilt:',
      zh: '设 pₙ 是 n 天后的分布（晴、多云、雨），写成行向量，则有：',
      en: 'If pₙ is the distribution (sun, clouds, rain) after n days, written as a row vector, then:'
    },
    eq: 'pₙ₊₁ = pₙ · M    pₙ = p₀ · Mⁿ    π · M = π',
    read: {
      de: 'Die nächste Verteilung ist die jetzige mal M. Nach n Schritten multipliziert man die Startverteilung n-mal mit M. Die stationäre Verteilung bleibt beim Multiplizieren mit M gleich.',
      zh: '下一个分布等于当前分布乘以 M。n 步后，就是起始分布乘以 M n 次。平稳分布乘以 M 后保持不变。',
      en: 'The next distribution is the current one times M. After n steps, the starting distribution is multiplied by M n times. The stationary distribution stays the same when multiplied by M.'
    },
    symbols: [
      ['M', { de: 'Übergangsmatrix: Zeile = heute, Spalte = morgen; jede Zeile hat die Summe 1', zh: '转移矩阵：行 = 今天，列 = 明天；每一行之和为 1', en: 'transition matrix: row = today, column = tomorrow; every row sums to 1' }],
      ['pₙ', { de: 'Wahrscheinlichkeiten für Sonne, Wolken, Regen nach n Tagen', zh: 'n 天后晴、多云、雨的概率', en: 'probabilities of sun, clouds, rain after n days' }],
      ['π', { de: 'stationäre Verteilung; ihre Einträge haben die Summe 1', zh: '平稳分布；各分量之和为 1', en: 'stationary distribution; its entries sum to 1' }]
    ],
    example: {
      de: `**Start Regen, zwei Tage:** p₁ = (0,2 | 0,4 | 0,4). Für Sonne übermorgen: 0,2 · 0,6 + 0,4 · 0,3 + 0,4 · 0,2 = 0,32. Ebenso Wolken 0,38 und Regen 0,30. Probe: 0,32 + 0,38 + 0,30 = 1.

**Stationäre Verteilung** π = (s | w | r). Aus π · M = π folgt für Sonne und Wolken:
s = 0,6s + 0,3w + 0,2r und w = 0,3s + 0,4w + 0,4r.
Mit 10 malgenommen: 4s = 3w + 2r und 6w = 3s + 4r. Aus der ersten Gleichung folgt 2r = 4s − 3w. In die zweite eingesetzt: 6w = 3s + 8s − 6w, also w = 11s/12. Dann ist r = 5s/8. Die Summe s + w + r = 1 ergibt s · 61/24 = 1. Also π = (24/61 | 22/61 | 15/61), gerundet 39,3 %, 36,1 % und 24,6 %, genau die Werte im Labor.`,
      zh: `**从雨天开始，走两天：**p₁ = (0.2 | 0.4 | 0.4)。后天晴：0.2 · 0.6 + 0.4 · 0.3 + 0.4 · 0.2 = 0.32。同样多云 0.38，雨 0.30。检验：0.32 + 0.38 + 0.30 = 1。

**平稳分布** π = (s | w | r)。由 π · M = π，对晴和多云得到：
s = 0.6s + 0.3w + 0.2r 和 w = 0.3s + 0.4w + 0.4r。
两边乘以 10：4s = 3w + 2r 和 6w = 3s + 4r。由第一个方程得 2r = 4s − 3w。代入第二个：6w = 3s + 8s − 6w，所以 w = 11s/12。于是 r = 5s/8。由 s + w + r = 1 得 s · 61/24 = 1。所以 π = (24/61 | 22/61 | 15/61)，四舍五入为 39.3 %、36.1 % 和 24.6 %，正是实验室里的数值。`,
      en: `**Start rain, two days:** p₁ = (0.2 | 0.4 | 0.4). Sun the day after tomorrow: 0.2 · 0.6 + 0.4 · 0.3 + 0.4 · 0.2 = 0.32. Likewise clouds 0.38 and rain 0.30. Check: 0.32 + 0.38 + 0.30 = 1.

**Stationary distribution** π = (s | w | r). From π · M = π we get for sun and clouds:
s = 0.6s + 0.3w + 0.2r and w = 0.3s + 0.4w + 0.4r.
Multiplied by 10: 4s = 3w + 2r and 6w = 3s + 4r. The first equation gives 2r = 4s − 3w. Substituted into the second: 6w = 3s + 8s − 6w, so w = 11s/12. Then r = 5s/8. The sum s + w + r = 1 gives s · 61/24 = 1. So π = (24/61 | 22/61 | 15/61), rounded 39.3 %, 36.1 % and 24.6 %, exactly the values in the lab.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach Sonne ist übermorgen Sonne 0,6 · 0,6 = 36 % wahrscheinlich.“', zh: '“晴天之后，后天仍晴的概率是 0.6 · 0.6 = 36 %。”', en: '"After sun, sun the day after tomorrow has probability 0.6 · 0.6 = 36 %."' },
      fix: {
        de: 'Das ist nur der eine Pfad Sonne–Sonne–Sonne. Auch über Wolken oder Regen morgen kann es übermorgen wieder sonnig sein. Alle drei Pfade zusammen ergeben 47 %.',
        zh: '这只是“晴—晴—晴”这一条路径。明天多云或下雨，后天也可能重新放晴。三条路径加起来是 47 %。',
        en: 'That is only the single path sun–sun–sun. It can also be sunny again after clouds or rain tomorrow. All three paths together give 47 %.'
      }
    },
    {
      claim: { de: '„Nach langer Zeit sind alle drei Wetterarten gleich wahrscheinlich, also je ein Drittel.“', zh: '“时间长了，三种天气的可能性相同，各占三分之一。”', en: '"In the long run all three kinds of weather are equally likely, one third each."' },
      fix: {
        de: 'Vergessen wird nur der Start, nicht die Tabelle. Die Tabelle behandelt die drei Wetterarten verschieden: Sonne bleibt zum Beispiel mit 0,6 erhalten, Regen nur mit 0,4. Deshalb ergeben sich die verschiedenen Werte 24/61, 22/61 und 15/61.',
        zh: '被忘记的只是起点，而不是转移表。转移表对三种天气并不一视同仁：例如晴天保持不变的概率是 0.6，雨天只有 0.4。所以得到的是三个不同的值 24/61、22/61 和 15/61。',
        en: 'Only the start is forgotten, not the table. The table does not treat the three kinds of weather alike: sun, for example, persists with 0.6, rain only with 0.4. That is why you get the different values 24/61, 22/61 and 15/61.'
      }
    },
    {
      claim: { de: '„Wenn es lange geregnet hat, muss bald die Sonne kommen.“', zh: '“雨下了很久，太阳很快就该出来了。”', en: '"After a long spell of rain the sun is bound to come soon."' },
      fix: {
        de: 'In diesem Modell zählt nur heute. Nach einem Regentag ist Sonne morgen zu 20 % wahrscheinlich, egal ob es vorher einen oder zehn Regentage gab. Die 39,3 % gelten für einen weit entfernten Tag, wenn man das Wetter dazwischen nicht kennt.',
        zh: '在这个模型里只有今天起作用。雨天之后，明天晴的概率是 20 %，不管之前下了一天还是十天雨。39.3 % 指的是很久以后的某一天，而且不知道中间的天气。',
        en: 'In this model only today counts. After a rainy day, sun tomorrow has probability 20 %, whether it rained one day or ten days before. The 39.3 % applies to a day far ahead when you do not know the weather in between.'
      }
    },
    {
      claim: { de: '„Jede Markow-Kette vergisst ihren Start.“', zh: '“任何马尔可夫链都会忘记起点。”', en: '"Every Markov chain forgets its start."' },
      fix: {
        de: 'Nein. Wechselt eine Kette mit Sicherheit bei jedem Schritt zwischen A und B, dann verrät der Zustand auch nach 100 Schritten noch den Start. Unsere Kette vergisst ihn, weil sich je zwei Zeilen der Tabelle stark überschneiden.',
        zh: '不对。如果一条链每一步都必然在 A 和 B 之间切换，那么走了 100 步后，状态仍能暴露起点。我们的链之所以忘记起点，是因为表中任意两行有很大的重叠。',
        en: 'No. If a chain switches between A and B with certainty at every step, the state still reveals the start after 100 steps. Our chain forgets it because any two rows of the table overlap strongly.'
      }
    }
  ],
  life: {
    de: `**Modell und Wirklichkeit:** Echtes Wetter hängt nicht nur vom heutigen Tag ab, sondern auch von Jahreszeit, Luftdruck und vielem mehr. Unsere Tabelle ist ein vereinfachtes Beispiel und keine Wettervorhersage.

**Suchmaschinen:** Das ursprüngliche PageRank-Verfahren von Google beschreibt jemanden, der zufällig Links anklickt und manchmal auf eine beliebige Seite springt. Die stationäre Verteilung dieser Markow-Kette gibt an, wie wichtig jede Seite ist.

**Brettspiele:** Bei Spielen mit Würfeln und Sprungfeldern kann man die Position einer Figur als Markow-Kette beschreiben, wenn der nächste Zug nur vom jetzigen Feld und dem Wurf abhängt.

**Texte:** Einfache Modelle für Wortvorschläge schätzen das nächste Wort nur aus dem letzten Wort. Auch das ist eine Markow-Kette; sie zeigt, wie viel Zusammenhang dabei verloren geht.

In der nächsten Lektion **Umfrage und Konfidenzintervall** kennst du die Wahrscheinlichkeit nicht mehr, sondern schätzt sie aus einer Stichprobe.`,
    zh: `**模型与现实：**真实的天气并不只取决于今天，还与季节、气压以及许多因素有关。我们的表只是一个简化的例子，不是天气预报。

**搜索引擎：**谷歌最初的 PageRank 方法描述一个随机点击链接、偶尔跳到任意网页的人。这条马尔可夫链的平稳分布表示每个网页的重要程度。

**棋盘游戏：**在掷骰子、带跳跃格的游戏里，如果下一步只取决于当前的格子和掷出的点数，棋子的位置就可以用马尔可夫链描述。

**文本：**简单的词语联想模型只根据上一个词估计下一个词。这也是一条马尔可夫链；从中可以看出这样会丢失多少上下文。

在下一课**民意调查与置信区间**中，概率不再是已知的，你要用样本来估计它。`,
    en: `**Model and reality:** real weather does not depend only on today but also on the season, air pressure and much more. Our table is a simplified example, not a weather forecast.

**Search engines:** Google's original PageRank method describes someone who clicks links at random and sometimes jumps to any page. The stationary distribution of this Markov chain says how important each page is.

**Board games:** in games with dice and jump squares, the position of a piece can be described as a Markov chain if the next move depends only on the current square and the throw.

**Text:** simple word-suggestion models estimate the next word from the last word only. That is a Markov chain too, and it shows how much context gets lost.

In the next lesson, **Polls and confidence intervals**, you no longer know the probability but estimate it from a sample.`
  },
  quiz: [
    {
      q: { de: 'Im Wettermodell: Heute ist es bewölkt. Wie wahrscheinlich ist übermorgen Regen?', zh: '在这个天气模型中：今天多云。后天下雨的概率是多少？', en: 'In the weather model: today it is cloudy. How likely is rain the day after tomorrow?' },
      options: [
        { de: '27 %', zh: '27 %', en: '27 %' },
        { de: '30 %', zh: '30 %', en: '30 %' },
        { de: '9 %', zh: '9 %', en: '9 %' },
        { de: '24,6 %', zh: '24.6 %', en: '24.6 %' }
      ],
      answer: 0,
      explain: { de: '0,3 · 0,1 + 0,4 · 0,3 + 0,3 · 0,4 = 0,27. Die drei Summanden gehören zu Sonne, Wolken und Regen am morgigen Tag.', zh: '0.3 · 0.1 + 0.4 · 0.3 + 0.3 · 0.4 = 0.27。三个加数分别对应明天晴、多云、雨。', en: '0.3 · 0.1 + 0.4 · 0.3 + 0.3 · 0.4 = 0.27. The three terms belong to sun, clouds and rain tomorrow.' }
    },
    {
      q: { de: 'Im Wettermodell: Heute scheint die Sonne. Wie wahrscheinlich ist „morgen Regen und übermorgen Sonne“?', zh: '在这个天气模型中：今天晴。“明天下雨且后天晴”的概率是多少？', en: 'In the weather model: today it is sunny. How likely is "rain tomorrow and sun the day after"?' },
      options: [
        { de: '2 %', zh: '2 %', en: '2 %' },
        { de: '30 %', zh: '30 %', en: '30 %' },
        { de: '47 %', zh: '47 %', en: '47 %' },
        { de: '12 %', zh: '12 %', en: '12 %' }
      ],
      answer: 0,
      explain: { de: 'Ein einzelner Pfad: erst Sonne→Regen (0,1), dann Regen→Sonne (0,2). Das Produkt ist 0,02.', zh: '单一路径：先是晴→雨（0.1），再是雨→晴（0.2）。乘积是 0.02。', en: 'A single path: first sun→rain (0.1), then rain→sun (0.2). The product is 0.02.' }
    },
    {
      q: { de: 'Zwei Zustände: Von A bleibt man mit 0,8 in A (sonst B). Von B wechselt man mit 0,6 nach A (sonst bleibt man in B). Wie lautet die stationäre Verteilung (A | B)?', zh: '两个状态：在 A 时以 0.8 的概率留在 A（否则到 B）。在 B 时以 0.6 的概率转到 A（否则留在 B）。平稳分布 (A | B) 是什么？', en: 'Two states: from A you stay in A with 0.8 (otherwise B). From B you move to A with 0.6 (otherwise stay in B). What is the stationary distribution (A | B)?' },
      options: [
        { de: '(0,75 | 0,25)', zh: '(0.75 | 0.25)', en: '(0.75 | 0.25)' },
        { de: '(0,8 | 0,2)', zh: '(0.8 | 0.2)', en: '(0.8 | 0.2)' },
        { de: '(0,5 | 0,5)', zh: '(0.5 | 0.5)', en: '(0.5 | 0.5)' },
        { de: '(0,6 | 0,4)', zh: '(0.6 | 0.4)', en: '(0.6 | 0.4)' }
      ],
      answer: 0,
      explain: { de: 'a = 0,8a + 0,6b, also 0,2a = 0,6b und a = 3b. Mit a + b = 1 folgt a = 0,75.', zh: 'a = 0.8a + 0.6b，即 0.2a = 0.6b，a = 3b。由 a + b = 1 得 a = 0.75。', en: 'a = 0.8a + 0.6b, so 0.2a = 0.6b and a = 3b. With a + b = 1 this gives a = 0.75.' }
    }
  ],
  ledger: (() => {
    const M = [[0.6, 0.3, 0.1], [0.3, 0.4, 0.3], [0.2, 0.4, 0.4]];
    const dist = (s, n) => { let p = [0, 0, 0]; p[s] = 1; for (let t = 0; t < n; t++) p = [0, 1, 2].map(j => p.reduce((a, x, i) => a + x * M[i][j], 0)); return p; };
    const pct = (s, n, j) => Math.round(dist(s, n)[j] * 1000) / 10;
    const common = (a, b) => M[a].reduce((t, x, j) => t + Math.min(x, M[b][j]), 0);
    return [
      { v: 60, calc: () => pct(0, 1, 0), note: 'sun day 1 from sun' },
      { v: 30, calc: () => pct(0, 1, 1), note: 'clouds day 1 from sun' },
      { v: 10, calc: () => pct(0, 1, 2), note: 'rain day 1 from sun' },
      { v: 47, calc: () => pct(0, 2, 0), note: 'sun day 2 from sun' },
      { v: 34, calc: () => pct(0, 2, 1), note: 'clouds day 2 from sun' },
      { v: 19, calc: () => pct(0, 2, 2), note: 'rain day 2 from sun' },
      { v: 39.3, calc: () => pct(2, 10, 0), note: 'sun day 10 from rain' },
      { v: 36.1, calc: () => pct(2, 10, 1), note: 'clouds day 10' },
      { v: 24.6, calc: () => pct(2, 10, 2), note: 'rain day 10' },
      { v: 39.3, calc: () => pct(0, 10, 0), note: 'sun day 10 from sun' },
      { v: 42.2, calc: () => pct(0, 3, 0), note: 'sun day 3 from sun' },
      { v: 20, calc: () => pct(2, 1, 0), note: 'sun day 1 from rain' },
      { v: 32, calc: () => pct(2, 2, 0), note: 'sun day 2 from rain' },
      { v: 36.6, calc: () => pct(2, 3, 0), note: 'sun day 3 from rain' },
      { v: 0.47, calc: () => dist(0, 2)[0], note: 'two-step sum' },
      { v: 0.6, calc: () => common(0, 2), note: 'smallest row overlap (sun, rain)' },
      { v: 0.4, calc: () => 1 - Math.min(common(0, 1), common(0, 2), common(1, 2)), note: 'contraction factor' },
      { v: 0.0001, calc: () => Math.round(Math.pow(0.4, 10) * 1e4) / 1e4, note: '0.4^10' },
      { v: 0.32, calc: () => dist(2, 2)[0], note: 'sun day 2 from rain' },
      { v: 0.38, calc: () => dist(2, 2)[1], note: 'clouds day 2 from rain' },
      { v: 0.3, calc: () => dist(2, 2)[2], note: 'rain day 2 from rain' },
      { v: 11, calc: () => 8 + 3, note: '12w = 11s' },
      { v: 61, calc: () => 24 + 22 + 15, note: 'denominator' },
      { v: 24, calc: () => Math.round(dist(0, 60)[0] * 61), note: 'stationary sun in 61ths' },
      { v: 22, calc: () => Math.round(dist(0, 60)[1] * 61), note: 'stationary clouds in 61ths' },
      { v: 15, calc: () => Math.round(dist(0, 60)[2] * 61), note: 'stationary rain in 61ths' },
      { v: 36, calc: () => 0.6 * 0.6 * 100, note: 'single path (misconception)' },
      { v: 27, calc: () => pct(1, 2, 2), note: 'quiz 1' },
      { v: 0.27, calc: () => dist(1, 2)[2], note: 'quiz 1 as decimal' },
      { v: 0.02, calc: () => M[0][2] * M[2][0], note: 'quiz 2 as decimal' },
      { v: 2, calc: () => M[0][2] * M[2][0] * 100, note: 'quiz 2' },
      { v: 0.75, calc: () => 0.6 / (0.2 + 0.6), note: 'quiz 3' }
    ];
  })()
});
