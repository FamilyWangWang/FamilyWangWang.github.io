/* H-D04 · Wissen: Autoprotolyse und Ionenprodukt des Wassers / 水的自耦电离与离子积 / Autoprotolysis and the ion product of water */
Lab.deep({
  id: 'H-D04',
  lead: {
    de: 'Wasser reagiert mit sich selbst. Dabei stellt sich ein [[gleichgewicht|Gleichgewicht]] ein, in dem nur sehr wenige H₃O⁺- und OH⁻-Ionen vorliegen. Das Produkt ihrer Konzentrationen ist bei fester Temperatur konstant. Diese eine Bedingung koppelt in jeder verdünnten wässrigen Lösung die beiden Konzentrationen: Kennt man die eine, kennt man auch die andere.',
    zh: '水会和自己发生反应，建立起一个[[gleichgewicht]]，其中只有极少量的 H₃O⁺ 和 OH⁻。温度一定时两者浓度的乘积是常数。就是这一个条件，把任何稀水溶液里的两个浓度联系在一起：知道其中一个，就知道另一个。',
    en: 'Water reacts with itself. This sets up an [[gleichgewicht]] with only very few H₃O⁺ and OH⁻ ions. The product of their concentrations is constant at a fixed temperature. This single condition links the two concentrations in any dilute aqueous solution: if you know one, you know the other.'
  },
  seen: {
    de: `Im Becherglas zeigte die Farbe des Universalindikators den pH-Wert. Daneben standen zwei Türme, rot für c(H₃O⁺) und blau für c(OH⁻). Ihre Höhe ist **logarithmisch**: Ein Ring mehr bedeutet zehnmal so viel.

In reinem Wasser bei 25 °C waren beide Türme gleich hoch. Mit Salzsäure und k = 3 wuchs der rote Turm um 4 Ringe, der blaue schrumpfte um 4 Ringe. Bei k = 8 stand fast wieder alles wie bei reinem Wasser: pH 6,98. Zuletzt hast du reines Wasser erwärmt: Beide Türme wuchsen gemeinsam.

<table><tr><th>Lösung</th><th>pH</th><th>pOH</th></tr><tr><td>reines Wasser, 25 °C</td><td>7,00</td><td>7,00</td></tr><tr><td>HCl, k = 3, 25 °C</td><td>3,00</td><td>11,00</td></tr><tr><td>HCl, k = 8, 25 °C</td><td>6,98</td><td>7,02</td></tr><tr><td>reines Wasser, 50 °C</td><td>6,63</td><td>6,63</td></tr><tr><td>reines Wasser, 100 °C</td><td>6,13</td><td>6,13</td></tr></table>`,
    zh: `烧杯里通用指示剂的颜色显示 pH 值。旁边立着两根柱子，红色代表 c(H₃O⁺)，蓝色代表 c(OH⁻)。柱高是**对数**的：多一个环，浓度就是原来的十倍。

25 °C 的纯水中两根柱子一样高。选盐酸、k = 3 时，红柱增加 4 个环，蓝柱减少 4 个环。k = 8 时几乎又回到纯水的样子：pH 6.98。最后你把纯水加热：两根柱子一起长高。

<table><tr><th>溶液</th><th>pH</th><th>pOH</th></tr><tr><td>纯水，25 °C</td><td>7.00</td><td>7.00</td></tr><tr><td>HCl，k = 3，25 °C</td><td>3.00</td><td>11.00</td></tr><tr><td>HCl，k = 8，25 °C</td><td>6.98</td><td>7.02</td></tr><tr><td>纯水，50 °C</td><td>6.63</td><td>6.63</td></tr><tr><td>纯水，100 °C</td><td>6.13</td><td>6.13</td></tr></table>`,
    en: `In the beaker the colour of the universal indicator showed the pH. Next to it stood two towers, red for c(H₃O⁺) and blue for c(OH⁻). Their height is **logarithmic**: one ring more means ten times as much.

In pure water at 25 °C both towers were equally high. With hydrochloric acid and k = 3 the red tower grew by 4 rings and the blue one shrank by 4 rings. At k = 8 everything looked almost like pure water again: pH 6.98. Finally you heated pure water: both towers grew together.

<table><tr><th>Solution</th><th>pH</th><th>pOH</th></tr><tr><td>pure water, 25 °C</td><td>7.00</td><td>7.00</td></tr><tr><td>HCl, k = 3, 25 °C</td><td>3.00</td><td>11.00</td></tr><tr><td>HCl, k = 8, 25 °C</td><td>6.98</td><td>7.02</td></tr><tr><td>pure water, 50 °C</td><td>6.63</td><td>6.63</td></tr><tr><td>pure water, 100 °C</td><td>6.13</td><td>6.13</td></tr></table>`
  },
  why: {
    de: `**Die Reaktion.** Ein Wassermolekül gibt ein [[proton]] an ein anderes ab: 2 H₂O ⇌ H₃O⁺ + OH⁻. Das eine wirkt als Säure, das andere als Base. Diese [[autoprotolyse|Autoprotolyse]] läuft ständig in beide Richtungen. Im Gleichgewicht reagieren in jeder Sekunde genauso viele Molekülpaare zu Ionen, wie sich Ionenpaare wieder vereinigen.

**Woher kommt das Ionenprodukt?** Das [[massenwirkungsgesetz|Massenwirkungsgesetz]] liefert zunächst K = c(H₃O⁺) · c(OH⁻) / c²(H₂O). In einem Liter Wasser sind rund 55,3 mol H₂O. Davon reagiert so wenig, dass sich c(H₂O) praktisch nicht ändert. Deshalb zieht man diese Konstante in K hinein: K_W = K · c²(H₂O) = c(H₃O⁺) · c(OH⁻). In verdünnten Lösungen gilt dieselbe Beziehung.

**Wie selten ist das?** Bei 25 °C ist c(H₃O⁺) = 10⁻⁷ mol/L. Geteilt durch 55,3 mol/L ergibt das: Nur etwa eines von 553 Millionen Molekülen liegt gerade als H₃O⁺ vor.

**Die Wippe.** Kommt Säure hinzu, steigt c(H₃O⁺). Damit das Produkt gleich bleibt, muss c(OH⁻) sinken: H₃O⁺ und OH⁻ vereinigen sich zu Wasser. Das ist das [[le_chatelier|Prinzip von Le Chatelier]]. Es ist wie bei einer Wippe, nur dass hier nicht die Summe, sondern das **Produkt** festliegt; auf der logarithmischen Skala wird daraus die Summe pH + pOH.

**Zwei Quellen für H₃O⁺.** In Salzsäure kommen H₃O⁺-Ionen aus der Säure und aus dem Wasser. Jedes OH⁻ stammt aus der Autoprotolyse, und mit ihm entstand genau ein H₃O⁺. Also liefert das Wasser so viel H₃O⁺, wie c(OH⁻) anzeigt. Bei k = 3 sind das nur 10⁻¹¹ mol/L, völlig vernachlässigbar. Bei k = 8 sind es 9,51 · 10⁻⁸ mol/L, rund 9,5-mal so viel wie aus der Säure. Es ist etwas weniger als in reinem Wasser, weil die Säure die Autoprotolyse zurückdrängt. Die H₃O⁺-Mengen aus beiden Quellen ergeben 1,05 · 10⁻⁷ mol/L. Du darfst also nicht einfach 10⁻⁷ und 10⁻⁸ addieren.

**Temperatur.** Die Autoprotolyse ist [[endotherm]]. Beim Erwärmen verschiebt sich das Gleichgewicht nach rechts, K_W wird größer. Bei 50 °C ist K_W = 5,50 · 10⁻¹⁴ mol²/L², also 5,5-mal so groß wie bei 25 °C. H₃O⁺ und OH⁻ entstehen aber immer paarweise, deshalb bleibt reines Wasser neutral.

**Von K_W zu pK_W.** Logarithmiert man beide Seiten von K_W = c(H₃O⁺) · c(OH⁻), wird aus dem Produkt eine Summe. Mit dem Minuszeichen davor steht dann da: pK_W = pH + pOH. Neutral ist eine Lösung, wenn beide Anteile gleich groß sind, also bei pH = pK_W / 2. Sauer ist sie, wenn der pH-Wert darunter liegt, basisch, wenn er darüber liegt. Die Grenze wandert demnach mit der Temperatur.`,
    zh: `**反应本身。** 一个水分子把[[proton]]交给另一个水分子：2 H₂O ⇌ H₃O⁺ + OH⁻。一个充当酸，另一个充当碱。这种[[autoprotolyse|自耦电离]]一直在两个方向上进行。平衡时，每秒钟电离的分子对和重新结合的离子对一样多。

**离子积从哪里来？** 由[[massenwirkungsgesetz]]先得到 K = c(H₃O⁺) · c(OH⁻) / c²(H₂O)。一升水里约有 55.3 mol H₂O。参加反应的极少，c(H₂O) 实际上不变。所以把这个常数并进 K：K_W = K · c²(H₂O) = c(H₃O⁺) · c(OH⁻)。在稀溶液中同一关系仍然成立。

**这有多罕见？** 25 °C 时 c(H₃O⁺) = 10⁻⁷ mol/L。除以 55.3 mol/L 可知：大约每 5.53 亿个分子里只有一个此刻以 H₃O⁺ 的形式存在。

**跷跷板。** 加入酸，c(H₃O⁺) 上升。要保持乘积不变，c(OH⁻) 必须下降：H₃O⁺ 和 OH⁻ 结合成水。这就是[[le_chatelier]]。它像跷跷板，只不过固定的不是和，而是**乘积**；在对数标尺上就变成了 pH + pOH 这个和。

**H₃O⁺ 有两个来源。** 盐酸里的 H₃O⁺ 来自酸，也来自水。每个 OH⁻ 都出自自耦电离，同时恰好生成一个 H₃O⁺。所以水提供的 H₃O⁺ 就等于 c(OH⁻)。k = 3 时只有 10⁻¹¹ mol/L，完全可以忽略。k = 8 时是 9.51 · 10⁻⁸ mol/L，约为酸所提供的 9.5 倍。它比纯水中略少，因为酸抑制了水的自耦电离。两个来源合起来是 1.05 · 10⁻⁷ mol/L。所以不能简单地把 10⁻⁷ 和 10⁻⁸ 相加。

**温度。** 自耦电离是[[endotherm]]的。加热使平衡右移，K_W 变大。50 °C 时 K_W = 5.50 · 10⁻¹⁴ mol²/L²，是 25 °C 时的 5.5 倍。但 H₃O⁺ 和 OH⁻ 总是成对生成，所以纯水仍是中性的。

**从 K_W 到 pK_W。** 对 K_W = c(H₃O⁺) · c(OH⁻) 两边取对数，乘积就变成和。前面加上负号就得到：pK_W = pH + pOH。当两部分一样大，即 pH = pK_W / 2 时，溶液是中性的。pH 低于它时呈酸性，高于它时呈碱性。因此这条分界线会随温度移动。`,
    en: `**The reaction.** One water molecule passes a [[proton]] to another: 2 H₂O ⇌ H₃O⁺ + OH⁻. One acts as an acid, the other as a base. This [[autoprotolyse|autoprotolysis]] runs in both directions all the time. At equilibrium, as many molecule pairs ionise each second as ion pairs recombine.

**Where does the ion product come from?** The [[massenwirkungsgesetz|law of mass action]] first gives K = c(H₃O⁺) · c(OH⁻) / c²(H₂O). One litre of water holds about 55.3 mol of H₂O. So little of it reacts that c(H₂O) practically does not change. So this constant is absorbed into K: K_W = K · c²(H₂O) = c(H₃O⁺) · c(OH⁻). The same relation holds in dilute solutions.

**How rare is this?** At 25 °C, c(H₃O⁺) = 10⁻⁷ mol/L. Dividing by 55.3 mol/L shows: only about one molecule in 553 million is present as H₃O⁺ at any moment.

**The seesaw.** Add acid and c(H₃O⁺) rises. To keep the product the same, c(OH⁻) has to fall: H₃O⁺ and OH⁻ combine to water. This is [[le_chatelier]]. It works like a seesaw, except that not the sum but the **product** is fixed; on the logarithmic scale this becomes the sum pH + pOH.

**Two sources of H₃O⁺.** In hydrochloric acid, H₃O⁺ ions come from the acid and from the water. Every OH⁻ comes from autoprotolysis, and exactly one H₃O⁺ was formed with it. So the water supplies as much H₃O⁺ as c(OH⁻) shows. At k = 3 that is only 10⁻¹¹ mol/L, completely negligible. At k = 8 it is 9.51 · 10⁻⁸ mol/L, about 9.5 times what the acid gives. It is a little less than in pure water because the acid pushes back the autoprotolysis. Both sources together give 1.05 · 10⁻⁷ mol/L. So you must not simply add 10⁻⁷ and 10⁻⁸.

**Temperature.** Autoprotolysis is [[endotherm]]. Heating shifts the equilibrium to the right and K_W grows. At 50 °C, K_W = 5.50 · 10⁻¹⁴ mol²/L², which is 5.5 times its value at 25 °C. But H₃O⁺ and OH⁻ always form in pairs, so pure water stays neutral.

**From K_W to pK_W.** Take the logarithm of both sides of K_W = c(H₃O⁺) · c(OH⁻) and the product becomes a sum. With a minus sign in front this reads: pK_W = pH + pOH. A solution is neutral when both parts are equal, that is at pH = pK_W / 2. It is acidic when the pH lies below that and basic when it lies above. So the dividing line moves with temperature.`
  },
  formula: {
    intro: {
      de: 'Für eine starke Säure mit der Konzentration c braucht man zwei Bedingungen. Erstens das Ionenprodukt. Zweitens ist die Lösung elektrisch neutral: c(H₃O⁺) = c(Cl⁻) + c(OH⁻). Mit x = c(H₃O⁺) und c(Cl⁻) = c wird daraus x = c + K_W / x. Multipliziert mit x ergibt sich x² − c · x − K_W = 0. Nur die positive Lösung ist sinnvoll.',
      zh: '对浓度为 c 的强酸需要两个条件。第一是离子积。第二是溶液呈电中性：c(H₃O⁺) = c(Cl⁻) + c(OH⁻)。记 x = c(H₃O⁺)，c(Cl⁻) = c，就有 x = c + K_W / x。两边乘以 x 得 x² − c · x − K_W = 0。只有正根有意义。',
      en: 'For a strong acid of concentration c you need two conditions. First, the ion product. Second, the solution is electrically neutral: c(H₃O⁺) = c(Cl⁻) + c(OH⁻). With x = c(H₃O⁺) and c(Cl⁻) = c this becomes x = c + K_W / x. Multiplying by x gives x² − c · x − K_W = 0. Only the positive root makes sense.'
    },
    eq: 'c(H₃O⁺) = (c + √(c² + 4 · K_W)) / 2    pH + pOH = pK_W',
    read: {
      de: 'c von H-drei-O-plus ist gleich c plus Wurzel aus c Quadrat plus vier K-W, das Ganze durch zwei. pH plus pOH ist gleich pK-W.',
      zh: 'H₃O⁺ 的浓度等于 c 加上根号下（c 平方加四倍 K_W），再除以二。pH 加 pOH 等于 pK_W。',
      en: 'The concentration of H-three-O-plus equals c plus the square root of c squared plus four K-W, all divided by two. pH plus pOH equals pK-W.'
    },
    symbols: [
      ['c', { de: 'Ausgangskonzentration der starken Säure in mol/L', zh: '强酸的起始浓度，单位 mol/L', en: 'initial concentration of the strong acid in mol/L' }],
      ['K_W', { de: 'Ionenprodukt des Wassers in mol²/L²', zh: '水的离子积，单位 mol²/L²', en: 'ion product of water in mol²/L²' }],
      ['pK_W', { de: 'negativer Zehnerlogarithmus des Zahlenwerts von K_W', zh: 'K_W 数值的负常用对数', en: 'negative common logarithm of the numerical value of K_W' }]
    ],
    example: {
      de: `Salzsäure mit k = 8 bei 25 °C: c = 10⁻⁸ mol/L, K_W = 10⁻¹⁴ mol²/L².

c² + 4 · K_W = 10⁻¹⁶ + 4 · 10⁻¹⁴ = 4,01 · 10⁻¹⁴. Die Wurzel ist 2,0025 · 10⁻⁷. Also x = (0,1 · 10⁻⁷ + 2,0025 · 10⁻⁷) / 2 = 1,05 · 10⁻⁷ mol/L und pH = 6,98.

Bei k = 7 liefert dieselbe Rechnung pH = 6,79, bei k = 6 schon pH = 6,00: Hier darf man das Wasser vernachlässigen.`,
      zh: `25 °C、k = 8 的盐酸：c = 10⁻⁸ mol/L，K_W = 10⁻¹⁴ mol²/L²。

c² + 4 · K_W = 10⁻¹⁶ + 4 · 10⁻¹⁴ = 4.01 · 10⁻¹⁴。开方得 2.0025 · 10⁻⁷。所以 x = (0.1 · 10⁻⁷ + 2.0025 · 10⁻⁷) / 2 = 1.05 · 10⁻⁷ mol/L，pH = 6.98。

k = 7 时同样的计算给出 pH = 6.79，k = 6 时已是 pH = 6.00：这时可以忽略水的贡献。`,
      en: `Hydrochloric acid with k = 8 at 25 °C: c = 10⁻⁸ mol/L, K_W = 10⁻¹⁴ mol²/L².

c² + 4 · K_W = 10⁻¹⁶ + 4 · 10⁻¹⁴ = 4.01 · 10⁻¹⁴. The square root is 2.0025 · 10⁻⁷. So x = (0.1 · 10⁻⁷ + 2.0025 · 10⁻⁷) / 2 = 1.05 · 10⁻⁷ mol/L and pH = 6.98.

At k = 7 the same calculation gives pH = 6.79, at k = 6 already pH = 6.00: here the water may be neglected.`
    },
    deeper: {
      de: 'Für Natronlauge läuft alles spiegelbildlich: Die Formel liefert dann c(OH⁻). Bei k = 8 und 25 °C ergibt sich pH 7,02, knapp auf der basischen Seite. Alle Rechnungen setzen ideal verdünnte Lösungen voraus. Bei höheren Konzentrationen stören sich die Ionen gegenseitig, und man rechnet mit Aktivitäten statt Konzentrationen.',
      zh: '对氢氧化钠溶液，一切都是镜像的：公式给出的是 c(OH⁻)。25 °C、k = 8 时得到 pH 7.02，略偏碱性。所有计算都假定是理想稀溶液。浓度较高时离子之间相互影响，要用活度代替浓度。',
      en: 'For sodium hydroxide everything is mirrored: the formula then gives c(OH⁻). At k = 8 and 25 °C the result is pH 7.02, just on the basic side. All calculations assume ideally dilute solutions. At higher concentrations the ions disturb each other, and one uses activities instead of concentrations.'
    }
  },
  mistakes: [
    {
      claim: { de: '„In einer Säure gibt es keine OH⁻-Ionen.“', zh: '“酸溶液里没有 OH⁻ 离子。”', en: '"There are no OH⁻ ions in an acid."' },
      fix: { de: 'Das Ionenprodukt gilt auch dort. Bei k = 3 ist c(OH⁻) = 10⁻¹¹ mol/L: sehr wenig, aber nicht null.', zh: '离子积在那里同样成立。k = 3 时 c(OH⁻) = 10⁻¹¹ mol/L：很少，但不是零。', en: 'The ion product holds there too. At k = 3, c(OH⁻) = 10⁻¹¹ mol/L: very little, but not zero.' }
    },
    {
      claim: { de: '„Das Wasser liefert immer 10⁻⁷ mol/L H₃O⁺.“', zh: '“水总是提供 10⁻⁷ mol/L 的 H₃O⁺。”', en: '"Water always supplies 10⁻⁷ mol/L of H₃O⁺."' },
      fix: { de: 'Bei 25 °C gilt das nur in neutralen Lösungen wie reinem Wasser. Eine Säure drängt die Autoprotolyse zurück, Wärme verstärkt sie.', zh: '25 °C 时，这只在纯水这样的中性溶液中成立。酸会抑制自耦电离，升温则使它增强。', en: 'At 25 °C that is true only in neutral solutions such as pure water. An acid pushes the autoprotolysis back, heat strengthens it.' }
    },
    {
      claim: { de: '„Heißes Wasser hat einen pH unter 7 und greift deshalb an wie eine Säure.“', zh: '“热水的 pH 小于 7，所以像酸一样有腐蚀性。”', en: '"Hot water has a pH below 7, so it attacks things like an acid."' },
      fix: { de: 'In reinem heißem Wasser sind c(H₃O⁺) und c(OH⁻) gleich. Es ist neutral; nur der Neutralpunkt liegt tiefer.', zh: '纯净的热水中 c(H₃O⁺) 和 c(OH⁻) 相等。它是中性的，只是中性点变低了。', en: 'In pure hot water c(H₃O⁺) and c(OH⁻) are equal. It is neutral; only the neutral point lies lower.' }
    },
    {
      claim: { de: '„pH + pOH = 14 gilt immer.“', zh: '“pH + pOH = 14 永远成立。”', en: '"pH + pOH = 14 always holds."' },
      fix: { de: 'Die Summe ist pK_W und hängt von der Temperatur ab. 14 gilt bei 25 °C; bei 50 °C sind es 13,26.', zh: '这个和是 pK_W，随温度变化。25 °C 时是 14，50 °C 时是 13.26。', en: 'The sum is pK_W and depends on temperature. It is 14 at 25 °C; at 50 °C it is 13.26.' }
    }
  ],
  life: {
    de: `**Reinstwasser.** In der Chipfertigung wird Wasser so gründlich gereinigt, dass fast nur noch die Ionen aus der Autoprotolyse Strom leiten. Seine Leitfähigkeit ist bei 25 °C rund 0,055 µS/cm. Darunter kommt man bei dieser Temperatur auch mit noch besserer Reinigung nicht. Die Messung zeigt deshalb, ob noch fremde Ionen im Wasser sind.

**Offenes Glas.** Steht sehr reines Wasser an der Luft, löst sich Kohlenstoffdioxid darin. Dabei entstehen zusätzliche H₃O⁺-Ionen, und der pH-Wert sinkt auf etwa 5,6.

In der nächsten Lektion geht es um „Mehrprotonige Säuren“.`,
    zh: `**超纯水。** 芯片制造中，水被提纯到几乎只剩自耦电离产生的离子在导电。它在 25 °C 时的电导率约为 0.055 µS/cm。在这个温度下，提纯做得再好也低不过这个值。因此测电导率可以检查水中是否还有别的离子。

**敞口的杯子。** 很纯的水放在空气中，会溶入二氧化碳，生成额外的 H₃O⁺ 离子，pH 降到大约 5.6。

下一课是“多元酸”。`,
    en: `**Ultrapure water.** In chip production, water is cleaned so thoroughly that almost only the ions from autoprotolysis still conduct. Its conductivity at 25 °C is about 0.055 µS/cm. At this temperature even better cleaning cannot go below that. So measuring it shows whether foreign ions are still in the water.

**An open glass.** If very pure water stands in air, carbon dioxide dissolves in it. This creates extra H₃O⁺ ions, and the pH drops to about 5.6.

The next lesson is "Polyprotic acids".`
  },
  quiz: [
    {
      q: { de: 'Salzsäure mit c = 10⁻⁷ mol/L bei 25 °C, ideal verdünnt und ohne Kohlenstoffdioxid aus der Luft. Welcher pH-Wert?', zh: '25 °C、c = 10⁻⁷ mol/L 的盐酸，理想稀溶液，不含来自空气的二氧化碳。pH 是多少？', en: 'Hydrochloric acid with c = 10⁻⁷ mol/L at 25 °C, ideally dilute and without carbon dioxide from the air. What is the pH?' },
      options: [
        { de: '6,79', zh: '6.79', en: '6.79' },
        { de: '7,00', zh: '7.00', en: '7.00' },
        { de: '6,70', zh: '6.70', en: '6.70' }
      ],
      answer: 0,
      explain: { de: 'x = (10⁻⁷ + √5 · 10⁻⁷) / 2 = 1,62 · 10⁻⁷ mol/L, pH = 6,79. Wer einfach 10⁻⁷ + 10⁻⁷ addiert, erhält fälschlich 6,70.', zh: 'x = (10⁻⁷ + √5 · 10⁻⁷) / 2 = 1.62 · 10⁻⁷ mol/L，pH = 6.79。直接把 10⁻⁷ + 10⁻⁷ 相加会错误地得到 6.70。', en: 'x = (10⁻⁷ + √5 · 10⁻⁷) / 2 = 1.62 · 10⁻⁷ mol/L, pH = 6.79. Simply adding 10⁻⁷ + 10⁻⁷ wrongly gives 6.70.' }
    },
    {
      q: { de: 'Reines Wasser hat bei 0 °C den Wert pK_W = 14,94. Welche Aussage stimmt?', zh: '0 °C 时纯水的 pK_W = 14.94。哪个说法正确？', en: 'At 0 °C pure water has pK_W = 14.94. Which statement is true?' },
      options: [
        { de: 'pH = 7,47, und das Wasser ist neutral.', zh: 'pH = 7.47，水是中性的。', en: 'pH = 7.47, and the water is neutral.' },
        { de: 'pH = 7,47, und das Wasser ist basisch.', zh: 'pH = 7.47，水呈碱性。', en: 'pH = 7.47, and the water is basic.' },
        { de: 'pH = 7,00, und das Wasser ist neutral.', zh: 'pH = 7.00，水是中性的。', en: 'pH = 7.00, and the water is neutral.' }
      ],
      answer: 0,
      explain: { de: 'In reinem Wasser ist pH = pOH = pK_W / 2 = 7,47. Gleich viele H₃O⁺ und OH⁻ bedeuten neutral.', zh: '纯水中 pH = pOH = pK_W / 2 = 7.47。H₃O⁺ 和 OH⁻ 一样多就是中性。', en: 'In pure water pH = pOH = pK_W / 2 = 7.47. Equal amounts of H₃O⁺ and OH⁻ mean neutral.' }
    },
    {
      q: { de: 'Salzsäure mit c = 0,001 mol/L bei 25 °C: Wie viel H₃O⁺ stammt aus der Autoprotolyse des Wassers?', zh: '25 °C、c = 0.001 mol/L 的盐酸中，有多少 H₃O⁺ 来自水的自耦电离？', en: 'Hydrochloric acid with c = 0.001 mol/L at 25 °C: how much H₃O⁺ comes from the autoprotolysis of water?' },
      options: [
        { de: '10⁻¹¹ mol/L', zh: '10⁻¹¹ mol/L', en: '10⁻¹¹ mol/L' },
        { de: '10⁻⁷ mol/L', zh: '10⁻⁷ mol/L', en: '10⁻⁷ mol/L' },
        { de: '10⁻³ mol/L', zh: '10⁻³ mol/L', en: '10⁻³ mol/L' }
      ],
      answer: 0,
      explain: { de: 'Das Wasser bildet H₃O⁺ und OH⁻ paarweise. Also ist sein Beitrag gleich c(OH⁻) = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L.', zh: '水成对地生成 H₃O⁺ 和 OH⁻，所以它的贡献等于 c(OH⁻) = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L。', en: 'Water forms H₃O⁺ and OH⁻ in pairs. So its share equals c(OH⁻) = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L.' }
    }
  ],
  ledger: [
    { v: 6.98, calc: () => -Math.log10((1e-8 + Math.sqrt(1e-16 + 4e-14)) / 2), note: 'pH HCl k=8' },
    { v: 7.02, calc: () => 14 + Math.log10((1e-8 + Math.sqrt(1e-16 + 4e-14)) / 2), note: 'pOH HCl k=8 / pH NaOH k=8' },
    { v: 6.63, calc: () => 13.26 / 2, note: 'neutral pH 50 C' },
    { v: 6.13, calc: () => 12.26 / 2, note: 'neutral pH 100 C' },
    { v: 7.47, calc: () => 14.94 / 2, note: 'neutral pH 0 C' },
    { v: 55.3, calc: () => 997 / 18.015, note: 'c(H2O) at 25 C' },
    { v: 553000000, calc: () => 55.3 / 1e-7, note: 'molecules per ion' },
    { v: 9.51, calc: () => 1e-14 / ((1e-8 + Math.sqrt(1e-16 + 4e-14)) / 2) * 1e8, note: 'c(OH-) k=8 in 1e-8' },
    { v: 1.05, calc: () => (1e-8 + Math.sqrt(1e-16 + 4e-14)) / 2 * 1e7, note: 'c(H3O+) k=8 in 1e-7' },
    { v: 9.5, calc: () => 1e-14 / ((1e-8 + Math.sqrt(1e-16 + 4e-14)) / 2) / 1e-8, note: 'water share / acid share at k=8' },
    { v: 5.50, calc: () => 10 ** -13.26 * 1e14, note: 'Kw 50 C in 1e-14' },
    { v: 5.5, calc: () => 10 ** (14 - 13.26), note: 'ratio Kw 50/25' },
    { v: 4.01, calc: () => (1e-16 + 4e-14) * 1e14, note: 'discriminant' },
    { v: 2.0025, calc: () => Math.sqrt(1e-16 + 4e-14) * 1e7, note: 'root' },
    { v: 6.79, calc: () => -Math.log10((1e-7 + Math.sqrt(5e-14)) / 2), note: 'pH k=7' },
    { v: 6.00, calc: () => -Math.log10((1e-6 + Math.sqrt(1e-12 + 4e-14)) / 2), note: 'pH k=6' },
    { v: 1.62, calc: () => (1 + Math.sqrt(5)) / 2, note: 'x for c=1e-7 in 1e-7' },
    { v: 6.70, calc: () => -Math.log10(2e-7), note: 'naive sum' },
    { v: 0.055, calc: () => 1e-7 / 1000 * (349.8 + 198) * 1e6, note: 'conductivity of pure water, uS/cm' }
  ]
});
