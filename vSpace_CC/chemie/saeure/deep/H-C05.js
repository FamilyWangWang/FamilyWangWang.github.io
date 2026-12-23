/* H-C05 · Wissen: Natronlauge und ihr pH-Wert / 氢氧化钠溶液及其 pH 值 / Sodium hydroxide solution and its pH */
Lab.deep({
  id: 'H-C05',
  lead: {
    de: 'Festes Natriumhydroxid und Wasser ergeben [[natronlauge|Natronlauge]]. Die [[hydroxid|Hydroxid-Ionen]] darin machen sie **basisch**. Wie hoch der [[ph_wert]] ist, hängt davon ab, wie viele davon in jedem Liter sind – und das kann man **vorher ausrechnen**.',
    zh: '固体氢氧化钠和水可以配成[[natronlauge]]。其中的[[hydroxid]]使它呈**碱性**。[[ph_wert]]有多高，取决于每升溶液里有多少这种离子——而且这个值可以**事先算出来**。',
    en: 'Solid sodium hydroxide and water give [[natronlauge|sodium hydroxide solution]]. The [[hydroxid|hydroxide ions]] in it make it **basic**. How high the [[ph_wert]] is depends on how many of them are in each litre – and you can **calculate it in advance**.'
  },
  seen: {
    de: `Im Modell stand ein Gefäß mit Lösung, daneben lagen weiße Kügelchen als Zeichen für das Natriumhydroxid. Du kennst zwei Größen: die **Masse** an NaOH und das **Volumen der Lösung**. Die Anzeige unter den Reglern nennt dazu die [[konzentration|Konzentration]] c, den pH-Wert und die Farbe von Universalindikator.

Am Anfang waren es 0,4 g in 1 L. Danach hast du vorhergesagt, was beim Verdünnen auf 5 L passiert. Die Rechnung ergibt für diese Lösung pH 11,30 statt 12,00: Der pH-Wert **sinkt in Richtung 7**.

In der ersten Aufgabe solltest du 1 L mit genau pH 12 herstellen. Mit 0,2 g zeigt das Modell pH 11,70, erst mit **0,4 g** sind es 12,00.

In der zweiten Aufgabe waren 2 g NaOH fest vorgegeben, und du hast das Volumen vergrößert:

<table><tr><th>Volumen</th><th>c in mol/L</th><th>pH</th><th>Universalindikator</th></tr><tr><td>0,5 L</td><td>0,100</td><td>13,00</td><td>dunkelviolett</td></tr><tr><td>1,0 L</td><td>0,050</td><td>12,70</td><td>violett</td></tr><tr><td>1,5 L</td><td>0,033</td><td>12,52</td><td>violett</td></tr><tr><td>2,0 L</td><td>0,025</td><td>12,40</td><td>violett</td></tr></table>

Bis **1,5 L** bleibt der pH-Wert bei mindestens 12,5. Mit 2 L ist er darunter. In der Zusammenfassung stehen 8 g in 0,5 L: c = 0,400 mol/L und pH 13,60.`,
    zh: `模型里有一个装着溶液的容器，旁边的白色小球代表氢氧化钠。有两个量由你决定或已经给定：NaOH 的**质量**和**溶液的体积**。滑块下方的读数给出[[konzentration]] c、pH 值和通用指示剂的颜色。

一开始是 1 L 溶液里有 0.4 g。接着你预测了稀释到 5 L 会怎样。计算表明，这时 pH 是 11.30 而不是 12.00：pH 值**向 7 下降**。

第一个任务要求配制 1 L pH 正好为 12 的溶液。用 0.2 g 时模型显示 pH 11.70，用 **0.4 g** 才是 12.00。

第二个任务里 NaOH 固定为 2 g，你逐步增大体积：

<table><tr><th>体积</th><th>c（mol/L）</th><th>pH</th><th>通用指示剂</th></tr><tr><td>0.5 L</td><td>0.100</td><td>13.00</td><td>深紫色</td></tr><tr><td>1.0 L</td><td>0.050</td><td>12.70</td><td>紫色</td></tr><tr><td>1.5 L</td><td>0.033</td><td>12.52</td><td>紫色</td></tr><tr><td>2.0 L</td><td>0.025</td><td>12.40</td><td>紫色</td></tr></table>

体积不超过 **1.5 L** 时，pH 至少为 12.5；到 2 L 就低于它了。小结部分是 0.5 L 里有 8 g：c = 0.400 mol/L，pH 13.60。`,
    en: `In the model there was a vessel with solution, and next to it white beads stood for the sodium hydroxide. Two quantities are set by you or given: the **mass** of NaOH and the **volume of the solution**. The read-out below the sliders gives the [[konzentration|concentration]] c, the pH and the colour of universal indicator.

At the start there was 0.4 g in 1 L. Then you predicted what happens on diluting to 5 L. The calculation gives pH 11.30 instead of 12.00 for this solution: the pH **falls towards 7**.

In the first task you had to make 1 L with exactly pH 12. With 0.2 g the model shows pH 11.70, only with **0.4 g** is it 12.00.

In the second task 2 g of NaOH were fixed, and you increased the volume:

<table><tr><th>Volume</th><th>c in mol/L</th><th>pH</th><th>Universal indicator</th></tr><tr><td>0.5 L</td><td>0.100</td><td>13.00</td><td>dark violet</td></tr><tr><td>1.0 L</td><td>0.050</td><td>12.70</td><td>violet</td></tr><tr><td>1.5 L</td><td>0.033</td><td>12.52</td><td>violet</td></tr><tr><td>2.0 L</td><td>0.025</td><td>12.40</td><td>violet</td></tr></table>

Up to **1.5 L** the pH stays at least 12.5. With 2 L it is below that. The summary shows 8 g in 0.5 L: c = 0.400 mol/L and pH 13.60.`
  },
  why: {
    de: `**Was beim Lösen passiert:** Festes Natriumhydroxid besteht schon aus Ionen. Wassermoleküle holen sie aus dem Gitter heraus und umhüllen sie:

NaOH → Na⁺ + OH⁻

Dabei wird viel Wärme frei, die Lösung kann heiß werden. Jede Formeleinheit NaOH liefert genau **ein** OH⁻-Ion. Die Na⁺-Ionen sorgen nur dafür, dass die Lösung insgesamt elektrisch neutral bleibt. Für die basische Wirkung sind allein die OH⁻-Ionen verantwortlich.

**Vom Wiegen zum Teilchenzählen:** Ionen kann man nicht einzeln zählen, aber wiegen. Die [[stoffmenge|Stoffmenge]] zählt Teilchen in großen Paketen; ein solches Paket heißt 1 mol. 1 mol NaOH wiegt 40 g ([[molare_masse|molare Masse]]). Also teilt man die Masse durch 40 g/mol und erhält die Stoffmenge. Teilt man diese durch das Volumen, erhält man die Konzentration.

**Vom OH⁻ zum pH:** Der pH-Wert misst eigentlich die Oxonium-Ionen H₃O⁺. Auch in einer Lauge gibt es davon ein paar. In verdünnten wässrigen Lösungen bei 25 °C hängen beide fest zusammen: c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ (mol/L)². Das ist wie eine Wippe: Geht die eine Konzentration hoch, muss die andere herunter. Viele OH⁻ bedeuten also sehr wenige H₃O⁺ und damit einen **hohen** pH-Wert.

**Warum Verdünnen den pH-Wert senkt:** Mehr Wasser macht aus derselben Zahl von OH⁻-Ionen eine dünnere Lösung. Das ist wie bei Sirup: Dieselbe Menge in mehr Wasser schmeckt schwächer. Die Wippe lässt dann die H₃O⁺-Konzentration wieder steigen, und der pH-Wert wandert zur 7.

**Grenzen des Modells:** Die Anzeige rechnet mit der einfachen Formel und nimmt an, dass sich das NaOH vollständig in Ionen teilt. Bei sehr konzentrierten Laugen weichen echte Messwerte etwas ab. Auch das Volumen ist hier das Volumen der **fertigen Lösung**: Im Labor löst man zuerst in wenig Wasser, lässt abkühlen und füllt dann bis zur Marke auf. Außerdem nimmt festes NaOH aus der Luft Wasser und Kohlenstoffdioxid auf, deshalb verschließt man die Dose sofort wieder.`,
    zh: `**溶解时发生了什么：** 固体氢氧化钠本来就由离子组成。水分子把它们从晶格中拉出来并包围住：

NaOH → Na⁺ + OH⁻

这个过程放出很多热，溶液可能变得很烫。每个 NaOH 单元正好提供**一个** OH⁻ 离子。Na⁺ 离子只是让溶液整体保持电中性。碱性完全来自 OH⁻ 离子。

**从称量到数粒子：** 离子没法逐个清点，但可以称。[[stoffmenge]]把粒子按“包”来数，这样的“包”叫摩尔。1 mol NaOH 重 40 g（[[molare_masse]]）。所以用质量除以 40 g/mol 得到物质的量，再除以体积就得到浓度。

**从 OH⁻ 到 pH：** pH 值本来量的是水合氢离子 H₃O⁺。碱溶液里也有少量这种离子。在 25 °C 的稀水溶液中，两者紧密相关：c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ (mol/L)²。这就像跷跷板：一个浓度升高，另一个就必须降低。所以 OH⁻ 很多就意味着 H₃O⁺ 极少，pH 值**很高**。

**为什么稀释使 pH 降低：** 水加多了，同样数目的 OH⁻ 离子分散得更稀。这就像糖浆：同样多的糖浆兑更多的水，味道就淡了。跷跷板让 H₃O⁺ 浓度重新升高，pH 值向 7 移动。

**模型的局限：** 读数按简单公式计算，并假定 NaOH 完全分成离子。对很浓的碱液，实际测量值会略有偏差。另外，这里的体积指**配好的溶液**的体积：在实验室里要先用少量水溶解，冷却后再加水到刻度线。固体 NaOH 还会吸收空气中的水和二氧化碳，所以取完要马上盖好瓶子。`,
    en: `**What happens on dissolving:** solid sodium hydroxide already consists of ions. Water molecules pull them out of the lattice and surround them:

NaOH → Na⁺ + OH⁻

A lot of heat is released, and the solution can get hot. Each formula unit of NaOH supplies exactly **one** OH⁻ ion. The Na⁺ ions only keep the solution electrically neutral as a whole. The basic effect comes from the OH⁻ ions alone.

**From weighing to counting particles:** ions cannot be counted one by one, but they can be weighed. The [[stoffmenge|amount of substance]] counts particles in packets called moles. 1 mol of NaOH weighs 40 g ([[molare_masse|molar mass]]). So you divide the mass by 40 g/mol to get the amount of substance. Divide that by the volume and you get the concentration.

**From OH⁻ to pH:** the pH actually measures the hydronium ions H₃O⁺. Even an alkaline solution contains a few of them. In dilute aqueous solutions at 25 °C the two are tied together: c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ (mol/L)². It is like a seesaw: if one concentration goes up, the other has to go down. Many OH⁻ therefore mean very few H₃O⁺ and so a **high** pH.

**Why diluting lowers the pH:** more water turns the same number of OH⁻ ions into a thinner solution. It is like syrup: the same amount in more water tastes weaker. The seesaw then lets the H₃O⁺ concentration rise again, and the pH moves towards 7.

**Limits of the model:** the display uses the simple formula and assumes that NaOH splits completely into ions. For very concentrated alkalis real readings differ a little. Also, the volume here is the volume of the **finished solution**: in the lab you first dissolve in a little water, let it cool and then fill up to the mark. In addition, solid NaOH takes up water and carbon dioxide from the air, so you close the container again at once.`
  },
  formula: {
    intro: {
      de: 'lg ist der Zehnerlogarithmus: lg x fragt, mit welcher Zahl man 10 potenzieren muss, um x zu erhalten, zum Beispiel lg 0,01 = −2. In lg c setzt man nur den Zahlenwert in mol/L ein. Die Formel für den pH-Wert gilt für Natronlauge bei 25 °C.',
      zh: 'lg 是以 10 为底的对数：lg x 问的是“10 的几次方等于 x”，例如 lg 0.01 = −2。在 lg c 中只代入以 mol/L 为单位的数值。这个 pH 公式适用于 25 °C 的氢氧化钠溶液。',
      en: 'lg is the base-10 logarithm: lg x asks which power of 10 gives x, for example lg 0.01 = −2. In lg c you put in only the number in mol/L. The pH formula holds for sodium hydroxide solution at 25 °C.'
    },
    eq: { de: 'n = m : M    c = n : V    pH = 14 + lg c', zh: 'n = m ÷ M    c = n ÷ V    pH = 14 + lg c', en: 'n = m ÷ M    c = n ÷ V    pH = 14 + lg c' },
    read: {
      de: 'Stoffmenge gleich Masse durch molare Masse. Konzentration gleich Stoffmenge durch Volumen. pH gleich vierzehn plus Zehnerlogarithmus der Konzentration.',
      zh: '物质的量等于质量除以摩尔质量。浓度等于物质的量除以体积。pH 等于十四加上浓度的常用对数。',
      en: 'Amount of substance equals mass divided by molar mass. Concentration equals amount of substance divided by volume. pH equals fourteen plus the common logarithm of the concentration.'
    },
    symbols: [
      ['m', { de: 'Masse des Natriumhydroxids in g', zh: '氢氧化钠的质量，单位 g', en: 'mass of the sodium hydroxide in g' }],
      ['M', { de: 'molare Masse von NaOH: 40 g/mol', zh: 'NaOH 的摩尔质量：40 g/mol', en: 'molar mass of NaOH: 40 g/mol' }],
      ['n', { de: 'Stoffmenge in mol', zh: '物质的量，单位 mol', en: 'amount of substance in mol' }],
      ['V', { de: 'Volumen der Lösung in L', zh: '溶液的体积，单位 L', en: 'volume of the solution in L' }],
      ['c', { de: 'Konzentration der Natronlauge in mol/L', zh: '氢氧化钠溶液的浓度，单位 mol/L', en: 'concentration of the sodium hydroxide solution in mol/L' }]
    ],
    example: {
      de: `2 g NaOH in 1,5 L Lösung:

n = 2 g : 40 g/mol = 0,05 mol

c = 0,05 mol : 1,5 L ≈ 0,033 mol/L

pH = 14 + lg 0,033 ≈ 14 − 1,48 = **12,52**

Rückwärts für die erste Aufgabe: pH 12 heißt lg c = −2, also c = 0,01 mol/L. In 1 L sind das 0,01 mol und damit m = 0,01 mol · 40 g/mol = **0,4 g**.`,
      zh: `2 g NaOH 配成 1.5 L 溶液：

n = 2 g ÷ 40 g/mol = 0.05 mol

c = 0.05 mol ÷ 1.5 L ≈ 0.033 mol/L

pH = 14 + lg 0.033 ≈ 14 − 1.48 = **12.52**

第一个任务反过来算：pH 12 表示 lg c = −2，所以 c = 0.01 mol/L。1 L 里就是 0.01 mol，因此 m = 0.01 mol · 40 g/mol = **0.4 g**。`,
      en: `2 g of NaOH in 1.5 L of solution:

n = 2 g ÷ 40 g/mol = 0.05 mol

c = 0.05 mol ÷ 1.5 L ≈ 0.033 mol/L

pH = 14 + lg 0.033 ≈ 14 − 1.48 = **12.52**

Backwards for the first task: pH 12 means lg c = −2, so c = 0.01 mol/L. In 1 L this is 0.01 mol and therefore m = 0.01 mol · 40 g/mol = **0.4 g**.`
    },
    deeper: {
      de: 'Woher kommt die 14? Aus c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ folgt mit c(OH⁻) = c: c(H₃O⁺) = 10⁻¹⁴ : c. Der pH-Wert ist −lg c(H₃O⁺), also 14 + lg c. Bei extrem stark verdünnter Lauge stimmt das nicht mehr, weil dann auch die OH⁻-Ionen aus dem Wasser selbst zählen.',
      zh: '14 从哪里来？由 c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ 以及 c(OH⁻) = c 可得 c(H₃O⁺) = 10⁻¹⁴ ÷ c。pH 是 −lg c(H₃O⁺)，也就是 14 + lg c。当碱溶液极稀时，这个公式不再成立，因为水自身的 OH⁻ 离子也要算进去。',
      en: 'Where does the 14 come from? From c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ and c(OH⁻) = c follows c(H₃O⁺) = 10⁻¹⁴ ÷ c. The pH is −lg c(H₃O⁺), that is 14 + lg c. For an extremely dilute alkali this is no longer right, because the OH⁻ ions from the water itself then count too.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so viel NaOH gibt den doppelten pH-Wert.“', zh: '“NaOH 加倍，pH 值就加倍。”', en: '"Twice as much NaOH gives twice the pH."' },
      fix: {
        de: 'Der pH-Wert ist eine Skala in Zehnerstufen. In 1 L liefern 0,2 g pH 11,70 und 0,4 g pH 12,00. Die Konzentration verdoppelt sich, der pH-Wert steigt nur um etwa 0,3. Eine ganze Stufe braucht die **10-mal** so große Konzentration.',
        zh: 'pH 是按 10 倍分级的标尺。1 L 里 0.2 g 得到 pH 11.70，0.4 g 得到 pH 12.00。浓度加倍，pH 只升高约 0.3。要升高整整一级，需要 **10 倍**的浓度。',
        en: 'The pH is a scale in steps of ten. In 1 L, 0.2 g gives pH 11.70 and 0.4 g gives pH 12.00. The concentration doubles, but the pH rises by only about 0.3. One whole step needs **10 times** the concentration.'
      }
    },
    {
      claim: { de: '„Mit genug Wasser wird aus der Lauge eine Säure.“', zh: '“水加得够多，碱就会变成酸。”', en: '"With enough water an alkali turns into an acid."' },
      fix: {
        de: 'Wasser bringt keinen Überschuss an H₃O⁺ mit. Beim Verdünnen nähert sich der pH-Wert der 7 von oben, unterschreitet sie aber nicht. Sauer wird die Lösung erst, wenn man genug Säure dazugibt.',
        zh: '水不会带来多余的 H₃O⁺。稀释时 pH 从上方接近 7，但不会低于 7。只有加入足够的酸，溶液才会变成酸性。',
        en: 'Water brings no surplus of H₃O⁺. On dilution the pH approaches 7 from above but does not drop below it. The solution turns acidic only when you add enough acid.'
      }
    },
    {
      claim: { de: '„Die Natrium-Ionen machen die Lösung basisch.“', zh: '“是钠离子使溶液呈碱性。”', en: '"The sodium ions make the solution basic."' },
      fix: {
        de: 'Kochsalzwasser enthält ebenfalls Na⁺-Ionen und ist trotzdem neutral. Basisch machen die **OH⁻-Ionen**. Auch Kalkwasser enthält kein Natrium und ist doch eine Lauge.',
        zh: '食盐水同样含有 Na⁺ 离子，却是中性的。使溶液呈碱性的是 **OH⁻ 离子**。石灰水不含钠，却仍然是碱溶液。',
        en: 'Salt water also contains Na⁺ ions and is still neutral. It is the **OH⁻ ions** that make a solution basic. Limewater contains no sodium and is nevertheless alkaline.'
      }
    },
    {
      claim: { de: '„Laugen sind weniger gefährlich als Säuren.“', zh: '“碱没有酸那么危险。”', en: '"Alkalis are less dangerous than acids."' },
      fix: {
        de: 'Starke Laugen zerstören Eiweiß und dringen dabei tief ins Gewebe ein. Am Auge sind sie oft noch schlimmer als Säuren. Deshalb immer eine Schutzbrille tragen und bei Spritzern sofort lange mit Wasser spülen und Hilfe holen.',
        zh: '强碱会破坏蛋白质，并且能深入组织内部。对眼睛来说，它常常比酸更危险。所以一定要戴护目镜；万一溅到，立即用大量水长时间冲洗并求助。',
        en: 'Strong alkalis destroy proteins and penetrate deep into tissue. For the eyes they are often even worse than acids. So always wear safety goggles, and after splashes rinse with water at once and for a long time and get help.'
      }
    }
  ],
  life: {
    de: `**Bäckerei:** Laugenbrezeln werden vor dem Backen kurz in verdünnte, aber dennoch ätzende Natronlauge getaucht. Das hilft beim Entstehen der braunen Kruste und des typischen Geschmacks. Beim Backen reagiert die Lauge weiter, sodass die fertige Brezel ungefährlich ist.

**Haushalt:** Manche Abflussreiniger enthalten festes Natriumhydroxid. Sie zersetzen Haare und Fett im Rohr und sind deshalb auch für Haut und Augen gefährlich. Das Warnsymbol auf der Packung zeigt: ätzend.

**Industrie:** Kocht man Fette mit Natronlauge, entsteht Seife.

In der nächsten Lektion geht es um „Neutralisation und Titration“: Dort gibst du Lauge zu einer Säure und findest heraus, wann beide sich genau ausgleichen.`,
    zh: `**面包房：** 德式碱水面包（Brezel）烘烤前要在稀的（但仍有腐蚀性的）氢氧化钠溶液里浸一下。这有助于形成棕色的外皮和特有的风味。烘烤时碱继续发生反应，所以做好的面包是安全的。

**家里：** 有些管道疏通剂含有固体氢氧化钠。它能分解管道里的头发和油脂，因此对皮肤和眼睛也很危险。包装上的警示标志表示：有腐蚀性。

**工业：** 油脂和氢氧化钠溶液一起煮，就得到肥皂。

下一课是“中和与滴定”：你将把碱液滴入酸中，找出两者什么时候正好抵消。`,
    en: `**Bakery:** pretzels are dipped briefly into sodium hydroxide solution before baking; it is dilute but still corrosive. This helps to form the brown crust and the typical taste. During baking the lye reacts further, so the finished pretzel is harmless.

**Home:** some drain cleaners contain solid sodium hydroxide. They break down hair and grease in the pipe and are therefore also dangerous for skin and eyes. The warning symbol on the pack means: corrosive.

**Industry:** boiling fats with sodium hydroxide solution produces soap.

The next lesson is "Neutralisation and titration": there you add an alkali to an acid and find out when the two exactly balance.`
  },
  quiz: [
    {
      q: { de: 'Wie viel NaOH (40 g/mol) braucht man für 2 L Natronlauge mit c = 0,1 mol/L?', zh: '配制 2 L c = 0.1 mol/L 的氢氧化钠溶液需要多少 NaOH（40 g/mol）？', en: 'How much NaOH (40 g/mol) is needed for 2 L of sodium hydroxide solution with c = 0.1 mol/L?' },
      options: [
        { de: '8 g', zh: '8 g', en: '8 g' },
        { de: '4 g', zh: '4 g', en: '4 g' },
        { de: '2 g', zh: '2 g', en: '2 g' },
        { de: '80 g', zh: '80 g', en: '80 g' }
      ],
      answer: 0,
      explain: { de: 'n = c · V = 0,1 mol/L · 2 L = 0,2 mol. m = 0,2 mol · 40 g/mol = 8 g.', zh: 'n = c · V = 0.1 mol/L · 2 L = 0.2 mol。m = 0.2 mol · 40 g/mol = 8 g。', en: 'n = c · V = 0.1 mol/L · 2 L = 0.2 mol. m = 0.2 mol · 40 g/mol = 8 g.' }
    },
    {
      q: { de: 'Eine Natronlauge hat bei 25 °C die Konzentration c = 0,001 mol/L. Welchen pH-Wert hat sie?', zh: '25 °C 时某氢氧化钠溶液的浓度 c = 0.001 mol/L。它的 pH 是多少？', en: 'At 25 °C a sodium hydroxide solution has the concentration c = 0.001 mol/L. What is its pH?' },
      options: [
        { de: '11', zh: '11', en: '11' },
        { de: '3', zh: '3', en: '3' },
        { de: '13', zh: '13', en: '13' },
        { de: '14', zh: '14', en: '14' }
      ],
      answer: 0,
      explain: { de: 'lg 0,001 = −3, also pH = 14 − 3 = 11. Der Wert 3 wäre der pH einer starken Säure mit dieser Konzentration (bei einwertiger Säure).', zh: 'lg 0.001 = −3，所以 pH = 14 − 3 = 11。3 是同浓度一元强酸的 pH 值。', en: 'lg 0.001 = −3, so pH = 14 − 3 = 11. The value 3 would be the pH of a strong monoprotic acid with this concentration.' }
    },
    {
      q: { de: 'Zu 1 L Natronlauge mit pH 13 wird Wasser gegeben, bis es 10 L sind. Was gilt für die Zahl der gelösten Na⁺-Ionen?', zh: '向 1 L pH 13 的氢氧化钠溶液中加水到 10 L。溶解的 Na⁺ 离子总数会怎样？', en: 'Water is added to 1 L of sodium hydroxide solution with pH 13 until there are 10 L. What happens to the number of dissolved Na⁺ ions?' },
      options: [
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie wird zehnmal kleiner.', zh: '变为原来的十分之一。', en: 'It becomes ten times smaller.' },
        { de: 'Sie wird zehnmal größer.', zh: '变为原来的十倍。', en: 'It becomes ten times larger.' }
      ],
      answer: 0,
      explain: { de: 'Wasser nimmt keine Na⁺-Ionen weg und bringt keine mit. Nur ihre Konzentration sinkt auf ein Zehntel.', zh: '加水既不带走也不带来 Na⁺ 离子，只是它们的浓度降为十分之一。', en: 'Water neither removes nor adds Na⁺ ions. Only their concentration falls to a tenth.' }
    }
  ],
  ledger: [
    { v: 0.4, calc: () => 0.4, note: 'start mass in g' },
    { v: 11.30, calc: () => 14 + Math.log10(0.4 / 40 / 5), note: 'pH 0.4 g in 5 L' },
    { v: 12.00, calc: () => 14 + Math.log10(0.4 / 40 / 1), note: 'pH 0.4 g in 1 L' },
    { v: 11.70, calc: () => 14 + Math.log10(0.2 / 40 / 1), note: 'pH 0.2 g in 1 L' },
    { v: 0.100, calc: () => 2 / 40 / 0.5, note: 'c 2 g in 0.5 L' },
    { v: 13.00, calc: () => 14 + Math.log10(2 / 40 / 0.5), note: 'pH 0.5 L' },
    { v: 0.050, calc: () => 2 / 40 / 1, note: 'c 1 L' },
    { v: 12.70, calc: () => 14 + Math.log10(2 / 40 / 1), note: 'pH 1 L' },
    { v: 0.033, calc: () => 2 / 40 / 1.5, note: 'c 1.5 L' },
    { v: 12.52, calc: () => 14 + Math.log10(2 / 40 / 1.5), note: 'pH 1.5 L' },
    { v: 0.025, calc: () => 2 / 40 / 2, note: 'c 2 L' },
    { v: 12.40, calc: () => 14 + Math.log10(2 / 40 / 2), note: 'pH 2 L' },
    { v: 12.5, calc: () => 12.5, note: 'task limit' },
    { v: 0.400, calc: () => 8 / 40 / 0.5, note: 'c 8 g in 0.5 L' },
    { v: 13.60, calc: () => 14 + Math.log10(8 / 40 / 0.5), note: 'pH 8 g in 0.5 L' },
    { v: 40, calc: () => 23 + 16 + 1, note: 'molar mass NaOH, rounded' },
    { v: 0.05, calc: () => 2 / 40, note: 'n of 2 g' },
    { v: 1.48, calc: () => -Math.log10(2 / 40 / 1.5), note: '-lg c' },
    { v: 0.01, calc: () => 10 ** (12 - 14), note: 'c for pH 12' },
    { v: 0.3, calc: () => Math.round(Math.log10(2) * 10) / 10, note: 'pH rise on doubling' },
    { v: 8, calc: () => 0.1 * 2 * 40, note: 'quiz 1 mass' },
    { v: 11, calc: () => 14 + Math.log10(0.001), note: 'quiz 2 pH' },
    { v: 0.2, calc: () => 0.2, note: 'slider start mass; also quiz 1 n in mol' },
    { v: 0.5, calc: () => 0.5, note: 'volume step in L' },
    { v: 1.5, calc: () => 1.5, note: 'volume in L' },
    { v: 25, calc: () => 25, note: 'temperature in °C' },
    { v: 14, calc: () => -Math.log10(1e-14), note: 'pKw at 25 °C' },
    { v: 80, calc: () => 2 * 40, note: 'quiz 1 distractor' },
    { v: 0.001, calc: () => 10 ** (11 - 14), note: 'quiz 2 concentration' }
  ]
});
