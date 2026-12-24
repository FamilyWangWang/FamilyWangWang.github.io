/* H-D08 · Wissen: Salzlösungen: sauer, neutral oder basisch? / 盐溶液：酸性、中性还是碱性？ / Salt solutions: acidic, neutral or basic? */
Lab.deep({
  id: 'H-D08',
  lead: {
    de: 'Ein Salz ist nicht automatisch neutral. Ob seine Lösung sauer, neutral oder basisch ist, hängt davon ab, ob eines seiner [[ion|Ionen]] mit Wasser ein [[proton|Proton]] austauscht.',
    zh: '盐不一定是中性的。它的溶液呈酸性、中性还是碱性，取决于其中是否有某种[[ion]]与水交换[[proton]]。',
    en: 'A salt is not automatically neutral. Whether its solution is acidic, neutral or basic depends on whether one of its [[ion|ions]] exchanges a [[proton]] with water.'
  },
  seen: {
    de: `Im Becherglas war jeweils ein Salz gelöst, immer mit c = 0,1 mol/L. Die Kugeln stehen für seine beiden Ionen. Die Flüssigkeit war wie ein [[indikator|Universalindikator]] gefärbt, und die Anzeige nannte die Reaktion mit Wasser und den [[ph_wert|pH-Wert]].

Zuerst hast du Kochsalz (NaCl) gesehen: grüne Lösung, pH 7,0, „keines der Ionen reagiert mit Wasser“. Dann hast du für Ammoniumchlorid (NH₄Cl) eine Vorhersage gemacht und sie geprüft. Danach kamen Natriumacetat (CH₃COONa) und Soda (Na₂CO₃).

<table><tr><th>Salz</th><th>Ionen</th><th>Reaktion mit Wasser</th><th>pH</th></tr><tr><td>NaCl</td><td>Na⁺, Cl⁻</td><td>keine</td><td>7,0</td></tr><tr><td>NH₄Cl</td><td>NH₄⁺, Cl⁻</td><td>NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺</td><td>5,1</td></tr><tr><td>CH₃COONa</td><td>Na⁺, CH₃COO⁻</td><td>CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</td><td>8,9</td></tr><tr><td>Na₂CO₃</td><td>Na⁺, CO₃²⁻</td><td>CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻</td><td>11,7</td></tr></table>

Die Farbe wanderte von Grün zu Orange beim Ammoniumchlorid, zu Blau beim Natriumacetat und zu Violett bei der Soda. In jedem Salz, das nicht neutral war, reagierte nur **eines** der beiden Ionen. Das andere war bloß Zuschauer.

Zum Vorhersagen reichen also zwei Fragen: Aus welcher Säure und aus welcher Base ist das Salz entstanden? Und welcher der beiden Partner war schwach? Bei NH₄Cl ist die Base Ammoniak schwach, bei Natriumacetat und Soda ist es die Säure. Bei NaCl ist keiner von beiden schwach. Die Lösung „erbt“ sozusagen den Charakter des stärkeren Partners: starke Säure und schwache Base ergeben eine saure, schwache Säure und starke Base eine basische Lösung.`,
    zh: `烧杯里每次溶解一种盐，浓度都是 c = 0.1 mol/L。小球代表它的两种离子。液体按[[indikator|通用指示剂]]的颜色显示，读数给出与水的反应和[[ph_wert]]。

你先看到食盐（NaCl）：溶液绿色，pH 7.0，“没有离子与水反应”。然后你对氯化铵（NH₄Cl）作了预测并加以验证。接着是醋酸钠（CH₃COONa）和纯碱（Na₂CO₃）。

<table><tr><th>盐</th><th>离子</th><th>与水的反应</th><th>pH</th></tr><tr><td>NaCl</td><td>Na⁺、Cl⁻</td><td>无</td><td>7.0</td></tr><tr><td>NH₄Cl</td><td>NH₄⁺、Cl⁻</td><td>NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺</td><td>5.1</td></tr><tr><td>CH₃COONa</td><td>Na⁺、CH₃COO⁻</td><td>CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</td><td>8.9</td></tr><tr><td>Na₂CO₃</td><td>Na⁺、CO₃²⁻</td><td>CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻</td><td>11.7</td></tr></table>

颜色从绿色变为氯化铵的橙色、醋酸钠的蓝色和纯碱的紫色。在每种不呈中性的盐里，两种离子中只有**一种**发生反应，另一种只是旁观者。

所以预测时只需问两个问题：这种盐由哪种酸和哪种碱生成？两者中哪一个是弱的？NH₄Cl 中弱的是碱（氨），醋酸钠和纯碱中弱的是酸，NaCl 中两者都不弱。可以说溶液“继承”了较强一方的性质：强酸弱碱生成的盐溶液呈酸性，弱酸强碱生成的呈碱性。`,
    en: `Each time one salt was dissolved in the beaker, always with c = 0.1 mol/L. The balls stand for its two ions. The liquid was coloured like [[indikator|universal indicator]], and the read-out gave the reaction with water and the [[ph_wert|pH]].

First you saw table salt (NaCl): a green solution, pH 7.0, "none of the ions reacts with water". Then you made a prediction for ammonium chloride (NH₄Cl) and checked it. After that came sodium acetate (CH₃COONa) and soda (Na₂CO₃).

<table><tr><th>Salt</th><th>Ions</th><th>Reaction with water</th><th>pH</th></tr><tr><td>NaCl</td><td>Na⁺, Cl⁻</td><td>none</td><td>7.0</td></tr><tr><td>NH₄Cl</td><td>NH₄⁺, Cl⁻</td><td>NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺</td><td>5.1</td></tr><tr><td>CH₃COONa</td><td>Na⁺, CH₃COO⁻</td><td>CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</td><td>8.9</td></tr><tr><td>Na₂CO₃</td><td>Na⁺, CO₃²⁻</td><td>CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻</td><td>11.7</td></tr></table>

The colour moved from green to orange for ammonium chloride, to blue for sodium acetate and to violet for soda. In every salt that was not neutral, only **one** of the two ions reacted. The other was just a spectator.

So two questions are enough for a prediction: from which acid and which base was the salt made? And which of the two partners was weak? In NH₄Cl the weak one is the base, ammonia; in sodium acetate and soda it is the acid. In NaCl neither is weak. The solution "inherits", so to speak, the character of the stronger partner: strong acid and weak base give an acidic solution, weak acid and strong base a basic one.`
  },
  why: {
    de: `**Was in Wasser passiert.** Beim Lösen zerfällt das Salz vollständig in seine Ionen. Jedes Ion kann nun selbst eine Säure oder eine Base sein. Nach Brønsted ist eine Säure ein [[protonendonator|Protonendonator]] und eine Base ein [[protonenakzeptor|Protonenakzeptor]].

**Paare gehören zusammen.** Gibt eine Säure ihr Proton ab, bleibt ihre korrespondierende Base zurück, zusammen bilden sie ein [[saeure_base_paar|Säure-Base-Paar]]. Je stärker die Säure, desto schwächer die Base dazu.

<ul><li>Cl⁻ gehört zur starken Säure HCl. HCl hat ihr Proton praktisch vollständig abgegeben, also holt Cl⁻ es nicht zurück.</li><li>Na⁺ gehört zur starken Base Natriumhydroxid. Es hat selbst kein Proton abzugeben und bindet in Wasser praktisch keine [[hydroxid|Hydroxid-Ionen]].</li><li>NH₄⁺ gehört zur schwachen Base Ammoniak. Es gibt selbst ein Proton an Wasser ab: Es entstehen [[oxonium|Oxonium-Ionen]], die Lösung wird sauer.</li><li>CH₃COO⁻ und CO₃²⁻ gehören zu [[schwache_saeure|schwachen Säuren]]. Sie nehmen dem Wasser ein Proton weg: Es entstehen Hydroxid-Ionen, die Lösung wird basisch.</li></ul>

**Ein Vergleich.** Stell dir die Ionen als Menschen vor, die einen Ball festhalten, das Proton. Wer ihn nur ungern hergibt (schwache Säure), greift als Partner ohne Ball auch gern wieder zu (stärkere Base). Essigsäure hält ihr Proton fester als HCl, HCO₃⁻ noch viel fester als Essigsäure. Darum ist CO₃²⁻ eine viel stärkere Base als CH₃COO⁻, und die Sodalösung ist basischer.

**Nur wenige reagieren.** Die Pfeile ⇌ zeigen ein Gleichgewicht, das hier weit links liegt. Bei 0,1 mol/L gibt von den Ammonium-Ionen nur etwa 0,0075 % sein Proton ab, von den Carbonat-Ionen nehmen etwa 4,5 % eines auf. Die Kugeln im Becherglas zeigen deshalb nur die Ionen aus dem Salz, nicht die wenigen Reaktionsprodukte.

**Grenzen.** Die Regel gilt so für Salze, bei denen nur ein Ion reagiert. Reagieren beide (wie bei Ammoniumacetat), muss man beide Konstanten vergleichen. Auch kleine, hoch geladene Metall-Ionen wie Al³⁺ machen Lösungen sauer.`,
    zh: `**在水中发生了什么。** 盐溶解时完全解离成离子。每种离子本身都可能是酸或碱。按照布朗斯特理论，酸是[[protonendonator]]，碱是[[protonenakzeptor]]。

**酸碱成对。** 酸给出质子后，留下它的共轭碱，两者组成一个[[saeure_base_paar]]。酸越强，对应的碱越弱。

<ul><li>Cl⁻ 来自强酸 HCl。HCl 几乎完全给出了质子，所以 Cl⁻ 不会把它要回来。</li><li>Na⁺ 来自强碱氢氧化钠。它自身没有可给出的质子，在水中也几乎不结合[[hydroxid]]。</li><li>NH₄⁺ 来自弱碱氨。它把一个质子给水：生成[[oxonium]]，溶液呈酸性。</li><li>CH₃COO⁻ 和 CO₃²⁻ 来自[[schwache_saeure]]。它们从水中夺取质子：生成氢氧根离子，溶液呈碱性。</li></ul>

**打个比方。** 把离子想象成拿着球（质子）的人。不愿把球交出去的人（弱酸），一旦没了球（共轭碱），也很想把球抓回来（碱性较强）。醋酸比 HCl 抓得紧，HCO₃⁻ 又比醋酸抓得紧得多。所以 CO₃²⁻ 是比 CH₃COO⁻ 强得多的碱，纯碱溶液碱性更强。

**只有少数离子反应。** 箭头 ⇌ 表示平衡，这里的平衡远远偏向左边。在 0.1 mol/L 时，铵离子中只有约 0.0075 % 给出质子，碳酸根离子中约 4.5 % 接受一个质子。所以烧杯里的小球只表示盐本身的离子，没有画出少量的反应产物。

**局限。** 这条规则适用于只有一种离子反应的盐。如果两种离子都反应（如醋酸铵），就要比较两个常数。另外，像 Al³⁺ 这样又小又带高电荷的金属离子也会使溶液呈酸性。`,
    en: `**What happens in water.** When it dissolves, the salt splits completely into its ions. Each ion can itself be an acid or a base. According to Brønsted, an acid is a [[protonendonator|proton donor]] and a base a [[protonenakzeptor|proton acceptor]].

**Pairs belong together.** When an acid gives off its proton, its conjugate base remains; together they form a [[saeure_base_paar|conjugate acid–base pair]]. The stronger the acid, the weaker its base.

<ul><li>Cl⁻ belongs to the strong acid HCl. HCl has given off its proton practically completely, so Cl⁻ does not take it back.</li><li>Na⁺ belongs to the strong base sodium hydroxide. It has no proton of its own to give and binds practically no [[hydroxid|hydroxide ions]] in water.</li><li>NH₄⁺ belongs to the weak base ammonia. It gives a proton to water: [[oxonium|hydronium ions]] form and the solution becomes acidic.</li><li>CH₃COO⁻ and CO₃²⁻ belong to [[schwache_saeure|weak acids]]. They take a proton away from water: hydroxide ions form and the solution becomes basic.</li></ul>

**A comparison.** Picture the ions as people holding a ball, the proton. Someone who gives it up only reluctantly (weak acid) is, once without the ball, also keen to grab it again (stronger base). Acetic acid holds its proton more firmly than HCl, and HCO₃⁻ much more firmly still than acetic acid. That is why CO₃²⁻ is a much stronger base than CH₃COO⁻, and the soda solution is more basic.

**Only a few react.** The arrows ⇌ show an equilibrium, which here lies far to the left. At 0.1 mol/L, only about 0.0075 % of the ammonium ions give off their proton, and about 4.5 % of the carbonate ions take one up. So the balls in the beaker show only the ions from the salt, not the few reaction products.

**Limits.** The rule works like this for salts where only one ion reacts. If both react (as in ammonium acetate), you have to compare both constants. Small, highly charged metal ions such as Al³⁺ also make solutions acidic.`
  },
  formula: {
    intro: {
      de: 'Für ein Säure-Base-Paar gilt bei 25 °C: pKs + pKb = 14. Reagiert nur ein kleiner Teil der Ionen, kann man den pH-Wert mit einer Näherung berechnen. c ist die Konzentration des reagierenden Ions in mol/L, lg der Zehnerlogarithmus.',
      zh: '25 °C 时，一对共轭酸碱满足 pKa + pKb = 14。如果只有很少一部分离子反应，可以用近似式计算 pH。c 是发生反应的离子的浓度（mol/L），lg 是常用对数。',
      en: 'For a conjugate acid–base pair at 25 °C: pKa + pKb = 14. If only a small part of the ions reacts, the pH can be calculated with an approximation. c is the concentration of the reacting ion in mol/L, lg the common logarithm.'
    },
    eq: { de: 'Säure: pH ≈ ½ · (pKs − lg c)    Base: pH ≈ 14 − ½ · (pKb − lg c)', zh: '酸：pH ≈ ½ · (pKa − lg c)    碱：pH ≈ 14 − ½ · (pKb − lg c)', en: 'acid: pH ≈ ½ · (pKa − lg c)    base: pH ≈ 14 − ½ · (pKb − lg c)' },
    read: {
      de: 'Saures Ion: pH ungefähr die Hälfte von pKs minus lg c. Basisches Ion: erst ebenso mit pKb den pOH-Wert bilden, dann von 14 abziehen.',
      zh: '酸性离子：pH 约等于 pKa 减 lg c 的一半。碱性离子：先用 pKb 同样算出 pOH，再用 14 去减。',
      en: 'Acidic ion: pH is about half of pKa minus lg c. Basic ion: first form the pOH in the same way with pKb, then subtract it from 14.'
    },
    symbols: [
      [{ de: 'pKs', zh: 'pKa', en: 'pKa' }, { de: 'Säurekonstante des Ions als [[pks_wert|pKs-Wert]] (ohne Einheit)', zh: '该离子作为酸的 [[pks_wert]]（无单位）', en: '[[pks_wert|pKa]] of the ion as an acid (no unit)' }],
      ['pKb', { de: 'Basenkonstante des Ions, pKb = 14 − pKs des Partners (ohne Einheit)', zh: '该离子作为碱的常数，pKb = 14 − 其共轭酸的 pKa（无单位）', en: 'base constant of the ion, pKb = 14 − pKa of its partner (no unit)' }],
      ['c', { de: 'Ausgangskonzentration des reagierenden Ions in mol/L', zh: '反应离子的初始浓度，单位 mol/L', en: 'initial concentration of the reacting ion in mol/L' }]
    ],
    example: {
      de: `Für c = 0,1 mol/L ist lg c = −1.

**NH₄⁺** (pKs = 9,25): pH ≈ ½ · (9,25 + 1) = 5,125, gerundet 5,1.

**CH₃COO⁻** (Essigsäure pKs = 4,75, also pKb = 9,25): pOH ≈ 5,125, pH ≈ 14 − 5,125 = 8,875, gerundet 8,9.

**CO₃²⁻** (HCO₃⁻ pKs = 10,33, also pKb = 3,67): pH ≈ 14 − ½ · (3,67 + 1) = 11,665, gerundet 11,7.

Alle drei stimmen mit der Anzeige im Labor überein.`,
      zh: `c = 0.1 mol/L 时，lg c = −1。

**NH₄⁺**（pKa = 9.25）：pH ≈ ½ · (9.25 + 1) = 5.125，取 5.1。

**CH₃COO⁻**（醋酸 pKa = 4.75，所以 pKb = 9.25）：pOH ≈ 5.125，pH ≈ 14 − 5.125 = 8.875，取 8.9。

**CO₃²⁻**（HCO₃⁻ 的 pKa = 10.33，所以 pKb = 3.67）：pH ≈ 14 − ½ · (3.67 + 1) = 11.665，取 11.7。

三个结果都与实验室读数一致。`,
      en: `For c = 0.1 mol/L, lg c = −1.

**NH₄⁺** (pKa = 9.25): pH ≈ ½ · (9.25 + 1) = 5.125, rounded 5.1.

**CH₃COO⁻** (acetic acid pKa = 4.75, so pKb = 9.25): pOH ≈ 5.125, pH ≈ 14 − 5.125 = 8.875, rounded 8.9.

**CO₃²⁻** (HCO₃⁻ pKa = 10.33, so pKb = 3.67): pH ≈ 14 − ½ · (3.67 + 1) = 11.665, rounded 11.7.

All three agree with the read-out in the lab.`
    },
    deeper: {
      de: 'Für die schwache Säure NH₄⁺ gilt Ks = x² : (c − x), wobei x die Konzentration der Oxonium-Ionen ist. Ist x viel kleiner als c, wird daraus x² ≈ Ks · c. Logarithmieren ergibt die Näherung. Das Labor löst die quadratische Gleichung genau; bei diesen Salzen ändert das die gerundeten pH-Werte nicht. Die Eigendissoziation des Wassers wird vernachlässigt, was bei sehr starker Verdünnung nicht mehr erlaubt ist.',
      zh: '对弱酸 NH₄⁺ 有 Ka = x² ÷ (c − x)，其中 x 是水合氢离子的浓度。若 x 远小于 c，就得到 x² ≈ Ka · c。取对数即得近似式。实验室精确求解这个二次方程；对这几种盐，取整后的 pH 不变。这里忽略了水的自耦电离，溶液极稀时就不能这样做了。',
      en: 'For the weak acid NH₄⁺, Ka = x² ÷ (c − x), where x is the concentration of hydronium ions. If x is much smaller than c, this becomes x² ≈ Ka · c. Taking logarithms gives the approximation. The lab solves the quadratic equation exactly; for these salts this does not change the rounded pH values. The autoprotolysis of water is neglected, which is no longer allowed at very high dilution.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Salze entstehen bei der Neutralisation, also sind ihre Lösungen neutral.“', zh: '“盐是中和反应生成的，所以它们的溶液是中性的。”', en: '"Salts come from neutralisation, so their solutions are neutral."' },
      fix: {
        de: 'Die [[neutralisation|Neutralisation]] sagt nur, wie das Salz entstanden ist. Neutral bleibt die Lösung, wenn beide Ionen von starken Partnern stammen, wie bei NaCl. Ammoniumchlorid ergibt pH 5,1, Soda pH 11,7.',
        zh: '[[neutralisation]]只说明盐是怎样生成的。当两种离子都来自强的酸碱时（如 NaCl），溶液才保持中性。氯化铵得到 pH 5.1，纯碱得到 pH 11.7。',
        en: '[[neutralisation|Neutralisation]] only tells you how the salt was made. The solution stays neutral when both ions come from strong partners, as with NaCl. Ammonium chloride gives pH 5.1, soda pH 11.7.'
      }
    },
    {
      claim: { de: '„Natriumacetat ist basisch, weil das Natrium zu Natriumhydroxid wird.“', zh: '“醋酸钠呈碱性，是因为钠变成了氢氧化钠。”', en: '"Sodium acetate is basic because the sodium turns into sodium hydroxide."' },
      fix: {
        de: 'Na⁺ bleibt unverändert in Lösung. Die Hydroxid-Ionen entstehen, weil das Acetat-Ion einem Wassermolekül ein Proton wegnimmt.',
        zh: 'Na⁺ 在溶液中保持不变。氢氧根离子是因为醋酸根离子从水分子中夺走质子而生成的。',
        en: 'Na⁺ stays in solution unchanged. The hydroxide ions form because the acetate ion takes a proton from a water molecule.'
      }
    },
    {
      claim: { de: '„Wenn die Lösung sauer ist, hat jedes Ammonium-Ion sein Proton abgegeben.“', zh: '“溶液呈酸性，说明每个铵离子都给出了质子。”', en: '"If the solution is acidic, every ammonium ion has given off its proton."' },
      fix: {
        de: 'Schon sehr wenige Oxonium-Ionen verschieben den pH-Wert deutlich. Bei 0,1 mol/L reagiert nur etwa 0,0075 % der NH₄⁺-Ionen.',
        zh: '极少量的水合氢离子就能明显改变 pH。在 0.1 mol/L 时只有约 0.0075 % 的 NH₄⁺ 离子反应。',
        en: 'Very few hydronium ions already shift the pH noticeably. At 0.1 mol/L only about 0.0075 % of the NH₄⁺ ions react.'
      }
    },
    {
      claim: { de: '„Das Ion einer schwachen Säure ist eine starke Base.“', zh: '“弱酸的离子就是强碱。”', en: '"The ion of a weak acid is a strong base."' },
      fix: {
        de: 'Es ist eine Base, aber nicht unbedingt eine starke. Acetat ist nur eine schwache Base. Es gilt bloß die Reihenfolge: Je schwächer die Säure, desto stärker ihre korrespondierende Base.',
        zh: '它是碱，但不一定是强碱。醋酸根只是弱碱。成立的只是这个次序：酸越弱，它的共轭碱越强。',
        en: 'It is a base, but not necessarily a strong one. Acetate is only a weak base. What holds is the ranking: the weaker the acid, the stronger its conjugate base.'
      }
    }
  ],
  life: {
    de: `**Waschsoda** (Natriumcarbonat) wird zum Putzen benutzt: Ihre basische Lösung hilft, fettigen Schmutz zu lösen.

**Seife** besteht aus Natrium- oder Kaliumsalzen der Fettsäuren, also schwacher Säuren. Deshalb reagiert Seifenwasser basisch.

**Natron** (NaHCO₃) ergibt nur eine schwach basische Lösung. Sein Ion HCO₃⁻ kann ein Proton aufnehmen oder abgeben, die Aufnahme überwiegt.

Die nächste Lektion „Das Ostwaldsche Verdünnungsgesetz“ fragt, welcher Anteil einer schwachen Säure bei Verdünnung Protonen abgibt.`,
    zh: `**洗涤碱**（碳酸钠）常用于清洁：它的碱性溶液有助于去除油污。

**肥皂**由脂肪酸（弱酸）的钠盐或钾盐组成，所以肥皂水呈碱性。

**小苏打**（NaHCO₃）的溶液只呈弱碱性。它的离子 HCO₃⁻ 既能接受也能给出质子，以接受为主。

下一课“奥斯特瓦尔德稀释定律”研究：弱酸被稀释时，有多大比例给出质子。`,
    en: `**Washing soda** (sodium carbonate) is used for cleaning: its basic solution helps to remove greasy dirt.

**Soap** consists of sodium or potassium salts of fatty acids, which are weak acids. That is why soapy water is basic.

**Baking soda** (NaHCO₃) gives only a weakly basic solution. Its ion HCO₃⁻ can take up or give off a proton; taking up wins.

The next lesson, "Ostwald’s dilution law", asks what fraction of a weak acid gives off protons when it is diluted.`
  },
  quiz: [
    {
      q: { de: 'Welche Lösung (jeweils 0,1 mol/L) ist sauer?', zh: '下列哪种溶液（均为 0.1 mol/L）呈酸性？', en: 'Which solution (each 0.1 mol/L) is acidic?' },
      options: [
        { de: 'Ammoniumnitrat, NH₄NO₃', zh: '硝酸铵 NH₄NO₃', en: 'ammonium nitrate, NH₄NO₃' },
        { de: 'Natriumnitrat, NaNO₃', zh: '硝酸钠 NaNO₃', en: 'sodium nitrate, NaNO₃' },
        { de: 'Kaliumcarbonat, K₂CO₃', zh: '碳酸钾 K₂CO₃', en: 'potassium carbonate, K₂CO₃' },
        { de: 'Kaliumchlorid, KCl', zh: '氯化钾 KCl', en: 'potassium chloride, KCl' }
      ],
      answer: 0,
      explain: { de: 'NH₄⁺ ist eine schwache Säure, NO₃⁻ gehört zur starken Säure HNO₃ und reagiert nicht. K₂CO₃ ist basisch, die anderen beiden sind neutral.', zh: 'NH₄⁺ 是弱酸，NO₃⁻ 来自强酸 HNO₃，不反应。K₂CO₃ 呈碱性，另外两种呈中性。', en: 'NH₄⁺ is a weak acid; NO₃⁻ belongs to the strong acid HNO₃ and does not react. K₂CO₃ is basic, the other two are neutral.' }
    },
    {
      q: { de: 'Flusssäure HF hat pKs = 3,2, Blausäure HCN hat pKs = 9,2. Welche Lösung ist bei gleicher Konzentration (0,1 mol/L) basischer?', zh: '氢氟酸 HF 的 pKa = 3.2，氢氰酸 HCN 的 pKa = 9.2。浓度相同（0.1 mol/L）时，哪种溶液碱性更强？', en: 'Hydrofluoric acid HF has pKa = 3.2, hydrocyanic acid HCN has pKa = 9.2. At equal concentration (0.1 mol/L), which solution is more basic?' },
      options: [
        { de: 'Natriumcyanid (NaCN)', zh: '氰化钠（NaCN）', en: 'sodium cyanide (NaCN)' },
        { de: 'Natriumfluorid (NaF)', zh: '氟化钠（NaF）', en: 'sodium fluoride (NaF)' },
        { de: 'Beide gleich, weil beide Na⁺ enthalten', zh: '一样，因为都含 Na⁺', en: 'Both equal, since both contain Na⁺' }
      ],
      answer: 0,
      explain: { de: 'HCN ist die viel schwächere Säure, also ist CN⁻ die stärkere Base. Na⁺ reagiert nicht.', zh: 'HCN 是弱得多的酸，所以 CN⁻ 是更强的碱。Na⁺ 不反应。', en: 'HCN is the much weaker acid, so CN⁻ is the stronger base. Na⁺ does not react.' }
    },
    {
      q: { de: 'Eine NH₄Cl-Lösung wird von 0,1 auf 0,001 mol/L verdünnt (25 °C, pKs = 9,25). Wie groß ist dann ungefähr der pH-Wert?', zh: '把 NH₄Cl 溶液从 0.1 稀释到 0.001 mol/L（25 °C，pKa = 9.25）。此时 pH 大约是多少？', en: 'An NH₄Cl solution is diluted from 0.1 to 0.001 mol/L (25 °C, pKa = 9.25). What is the pH then, roughly?' },
      options: [
        { de: '6,1', zh: '6.1', en: '6.1' },
        { de: '5,1', zh: '5.1', en: '5.1' },
        { de: '7,1', zh: '7.1', en: '7.1' },
        { de: '3,1', zh: '3.1', en: '3.1' }
      ],
      answer: 0,
      explain: { de: 'pH ≈ ½ · (9,25 + 3) = 6,125. Beim Verdünnen auf ein Hundertstel steigt der pH-Wert um 1, nicht um 2 wie bei einer starken Säure.', zh: 'pH ≈ ½ · (9.25 + 3) = 6.125。稀释到百分之一时 pH 升高 1，而不像强酸那样升高 2。', en: 'pH ≈ ½ · (9.25 + 3) = 6.125. Diluting to a hundredth raises the pH by 1, not by 2 as for a strong acid.' }
    }
  ],
  ledger: [
    { v: 0.1, calc: () => 0.1, note: 'concentration in lab' },
    { v: 7.0, calc: () => 7, note: 'NaCl' },
    { v: 5.1, calc: () => Math.round(-Math.log10((-5.62e-10 + Math.sqrt(5.62e-10 ** 2 + 4 * 5.62e-10 * 0.1)) / 2) * 10) / 10, note: 'NH4Cl pH' },
    { v: 8.9, calc: () => Math.round((14 + Math.log10((-5.62e-10 + Math.sqrt(5.62e-10 ** 2 + 4 * 5.62e-10 * 0.1)) / 2)) * 10) / 10, note: 'NaAc pH' },
    { v: 11.7, calc: () => Math.round((14 + Math.log10((-2.14e-4 + Math.sqrt(2.14e-4 ** 2 + 4 * 2.14e-4 * 0.1)) / 2)) * 10) / 10, note: 'Na2CO3 pH' },
    { v: 0.0075, calc: () => Math.round((-5.62e-10 + Math.sqrt(5.62e-10 ** 2 + 4 * 5.62e-10 * 0.1)) / 2 / 0.1 * 100 * 10000) / 10000, note: '% NH4+ reacting' },
    { v: 4.5, calc: () => Math.round((-2.14e-4 + Math.sqrt(2.14e-4 ** 2 + 4 * 2.14e-4 * 0.1)) / 2 / 0.1 * 100 * 10) / 10, note: '% carbonate reacting' },
    { v: 25, calc: () => 25, note: 'temperature °C' },
    { v: 14, calc: () => 14, note: 'pKw' },
    { v: 9.25, calc: () => 14 - 4.75, note: 'pKs NH4+ and pKb acetate' },
    { v: 4.75, calc: () => 4.75, note: 'pKs acetic acid' },
    { v: 10.33, calc: () => 10.33, note: 'pKs HCO3-' },
    { v: 3.67, calc: () => 14 - 10.33, note: 'pKb carbonate' },
    { v: 5.125, calc: () => (9.25 + 1) / 2, note: 'approximation' },
    { v: 8.875, calc: () => 14 - 5.125, note: 'approximation' },
    { v: 11.665, calc: () => 14 - (3.67 + 1) / 2, note: 'approximation' },
    { v: 3.2, calc: () => 3.2, note: 'pKs HF' },
    { v: 9.2, calc: () => 9.2, note: 'pKs HCN' },
    { v: 0.001, calc: () => 0.001, note: 'diluted concentration' },
    { v: 6.1, calc: () => Math.round((9.25 + 3) / 2 * 10) / 10, note: 'quiz 3' },
    { v: 7.1, calc: () => 7.1, note: 'quiz 3 distractor' },
    { v: 3.1, calc: () => 3.1, note: 'quiz 3 distractor' },
    { v: 6.125, calc: () => (9.25 + 3) / 2, note: 'quiz 3 unrounded' }
  ]
});
