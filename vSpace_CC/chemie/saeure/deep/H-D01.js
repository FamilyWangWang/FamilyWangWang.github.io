/* H-D01 · Wissen: Titrationskurven schwacher Säuren / 弱酸的滴定曲线 / Titration curves of weak acids */
Lab.deep({
  id: 'H-D01',
  lead: {
    de: 'Eine [[schwache_saeure]] braucht bei der [[titration]] genauso viel Lauge wie eine starke Säure in gleicher Menge und Konzentration, aber ihre Kurve hat eine andere Form. Sie verrät nicht nur die Konzentration, sondern auch die **Stärke der Säure**: Am [[halbaequivalenzpunkt]] liest du den [[pks_wert]] direkt ab.',
    zh: '[[titration]]中，[[schwache_saeure]]需要的碱和同体积、同浓度的强酸一样多，但曲线的形状不同。它不仅告诉你浓度，还告诉你**酸有多强**：在[[halbaequivalenzpunkt]]可以直接读出 [[pks_wert]]。',
    en: 'In a [[titration]] a [[schwache_saeure]] needs just as much base as a strong acid of the same volume and concentration, but its curve has a different shape. It reveals not only the concentration but also the **strength of the acid**: at the [[halbaequivalenzpunkt]] you read off the [[pks_wert]] directly.'
  },
  seen: {
    de: `Im Kolben waren 20 mL Essigsäure mit c = 0,1 mol/L und Phenolphthalein, in der Bürette Natronlauge mit c = 0,1 mol/L. Das pH-Meter zeigte am Anfang 2,88. Salzsäure gleicher Konzentration startet bei 1,00.

Du hast bis 30 mL titriert und die Kurve betrachtet, dann neu angesetzt und genau 10,0 mL zugegeben: pH 4,76. Zum Schluss hast du Indikatoren verglichen. Diese Werte zeigt das Modell:

<table><tr><th>V(Natronlauge) in mL</th><th>pH Essigsäure</th><th>zum Vergleich: pH Salzsäure</th></tr><tr><td>0,0</td><td>2,88</td><td>1,00</td></tr><tr><td>1,0</td><td>3,51</td><td>1,04</td></tr><tr><td>5,0</td><td>4,28</td><td>1,22</td></tr><tr><td>10,0</td><td>4,76</td><td>1,48</td></tr><tr><td>15,0</td><td>5,24</td><td>1,85</td></tr><tr><td>19,9</td><td>7,06</td><td>3,60</td></tr><tr><td>20,0</td><td>8,73</td><td>7,00</td></tr><tr><td>20,1</td><td>10,40</td><td>10,40</td></tr><tr><td>30,0</td><td>12,30</td><td>12,30</td></tr></table>

Beim [[indikator]] kam es darauf an: Methylorange begann schon bei 0,3 mL, die Farbe zu ändern, und war ab 6,1 mL gelb. Bromthymolblau wurde bei 19,0 mL grün. Phenolphthalein blieb bis 19,9 mL farblos und wurde bei 20,0 mL rosa.`,
    zh: `烧瓶里是 20 mL c = 0.1 mol/L 的醋酸和酚酞，滴定管里是 c = 0.1 mol/L 的氢氧化钠溶液。开始时 pH 计显示 2.88，而同浓度的盐酸从 1.00 开始。

你先滴定到 30 mL 观察曲线，然后重新开始，正好加入 10.0 mL，测得 pH 4.76。最后比较了几种指示剂。模型显示的数值如下：

<table><tr><th>V（氢氧化钠溶液）/ mL</th><th>醋酸的 pH</th><th>对照：盐酸的 pH</th></tr><tr><td>0.0</td><td>2.88</td><td>1.00</td></tr><tr><td>1.0</td><td>3.51</td><td>1.04</td></tr><tr><td>5.0</td><td>4.28</td><td>1.22</td></tr><tr><td>10.0</td><td>4.76</td><td>1.48</td></tr><tr><td>15.0</td><td>5.24</td><td>1.85</td></tr><tr><td>19.9</td><td>7.06</td><td>3.60</td></tr><tr><td>20.0</td><td>8.73</td><td>7.00</td></tr><tr><td>20.1</td><td>10.40</td><td>10.40</td></tr><tr><td>30.0</td><td>12.30</td><td>12.30</td></tr></table>

[[indikator]]的选择很关键：甲基橙在 0.3 mL 时就开始变色，从 6.1 mL 起已是黄色。溴百里酚蓝在 19.0 mL 时变绿。酚酞到 19.9 mL 一直无色，在 20.0 mL 变成粉红色。`,
    en: `The flask held 20 mL of acetic acid with c = 0.1 mol/L and phenolphthalein, the burette sodium hydroxide solution with c = 0.1 mol/L. At the start the pH meter showed 2.88. Hydrochloric acid of the same concentration starts at 1.00.

You titrated up to 30 mL and looked at the curve, then started again and added exactly 10.0 mL: pH 4.76. Finally you compared indicators. These are the values of the model:

<table><tr><th>V(NaOH solution) in mL</th><th>pH acetic acid</th><th>for comparison: pH hydrochloric acid</th></tr><tr><td>0.0</td><td>2.88</td><td>1.00</td></tr><tr><td>1.0</td><td>3.51</td><td>1.04</td></tr><tr><td>5.0</td><td>4.28</td><td>1.22</td></tr><tr><td>10.0</td><td>4.76</td><td>1.48</td></tr><tr><td>15.0</td><td>5.24</td><td>1.85</td></tr><tr><td>19.9</td><td>7.06</td><td>3.60</td></tr><tr><td>20.0</td><td>8.73</td><td>7.00</td></tr><tr><td>20.1</td><td>10.40</td><td>10.40</td></tr><tr><td>30.0</td><td>12.30</td><td>12.30</td></tr></table>

The choice of [[indikator]] mattered: methyl orange started to change colour already at 0.3 mL and was yellow from 6.1 mL. Bromothymol blue turned green at 19.0 mL. Phenolphthalein stayed colourless up to 19.9 mL and turned pink at 20.0 mL.`
  },
  why: {
    de: `**Das Gleichgewicht.** Essigsäure (kurz HA) gibt ihr Proton nur teilweise ab:

HA + H₂O ⇌ A⁻ + H₃O⁺

Das [[massenwirkungsgesetz]] liefert die Säurekonstante Ks = c(H₃O⁺) · c(A⁻) : c(HA). Für Essigsäure rechnet das Modell mit Ks = 1,74 · 10⁻⁵ mol/L, also pKs = −lg Ks = 4,76. Am Anfang sind nur etwa 1,3 % der Moleküle zerfallen.

**Warum trotzdem 20 mL?** Die Lauge reagiert nicht nur mit den wenigen freien H₃O⁺-Ionen. Sobald OH⁻ eines wegnimmt, bildet das Gleichgewicht neue nach. Insgesamt läuft HA + OH⁻ → A⁻ + H₂O praktisch vollständig ab. Es zählt die gesamte [[stoffmenge]] an Säure: 2 mmol.

**Der flache Bereich.** Die zugegebene Lauge verwandelt HA in A⁻. Der pH-Wert hängt nun vom **Verhältnis** c(A⁻) : c(HA) ab. Nach 5 mL stehen 0,5 mmol Acetat neben 1,5 mmol Säure, nach 15 mL ist es umgekehrt. Das Verhältnis wächst zwar von 1 : 3 auf 3 : 1, doch der pH-Wert zählt Zehnerstufen und steigt nur von 4,28 auf 5,24. Eine solche Mischung aus schwacher Säure und zugehöriger Base fängt Lauge ab: Sie ist ein [[puffer]]. Mitten in diesem Bereich liegt der [[halbaequivalenzpunkt]]. Dort sind beide Konzentrationen gleich, und der pH-Wert verrät den pKs-Wert. So kann man auch den pKs-Wert einer unbekannten schwachen Säure bestimmen, ohne ihre Konzentration zu kennen (wenn sie weder zu stark noch zu verdünnt ist): Man liest das Volumen am Äquivalenzpunkt ab, halbiert es und sucht auf der Kurve den zugehörigen pH-Wert.

**Der Äquivalenzpunkt.** Bei 20 mL ist die Säure verbraucht. Im Kolben ist dasselbe wie in einer Lösung von Natriumacetat. Acetat ist die korrespondierende Base der Essigsäure. Ein sehr kleiner Teil der Acetat-Ionen holt sich von Wassermolekülen ein Proton:

A⁻ + H₂O ⇌ HA + OH⁻

Deshalb ist die Lösung basisch: pH 8,73.

**Danach** bestimmt die überschüssige Natronlauge den pH-Wert. Darum sind beide Kurven hinter dem [[aequivalenzpunkt]] praktisch gleich. Vor ihm liegt die Essigsäurekurve höher, der Sprung ist also kürzer: Von 19,9 mL bis 20,1 mL geht er von 7,06 auf 10,40, bei Salzsäure von 3,60 auf 10,40.

**Wie ein Laden mit Lager:** Die Säure hält von ihrem Vorrat immer nur wenige Protonen „im Umlauf“. Wird eines abgeholt, rückt aus dem Lager das nächste nach, bis das Lager leer ist.`,
    zh: `**平衡。** 醋酸（简写为 HA）只部分地交出质子：

HA + H₂O ⇌ A⁻ + H₃O⁺

由[[massenwirkungsgesetz]]得到酸常数 Ka = c(H₃O⁺) · c(A⁻) ÷ c(HA)。对醋酸，模型取 Ka = 1.74 · 10⁻⁵ mol/L，即 pKa = −lg Ka = 4.76。开始时只有约 1.3 % 的分子电离。

**为什么仍然需要 20 mL？** 碱并不只和那少量自由的 H₃O⁺ 离子反应。OH⁻ 一拿走一个，平衡就补充新的。总的结果是 HA + OH⁻ → A⁻ + H₂O，几乎进行到底。算数的是酸的全部[[stoffmenge]]：2 mmol。

**平缓区。** 加入的碱把 HA 变成 A⁻。这时 pH 取决于 c(A⁻) 与 c(HA) 的**比值**。加 5 mL 后，是 0.5 mmol 醋酸根和 1.5 mmol 酸；加 15 mL 后正好反过来。比值虽然从 1 : 3 增到 3 : 1，但 pH 数的是“十倍”台阶，只从 4.28 升到 5.24。弱酸和它对应的碱组成的这种混合物能“接住”碱：它就是[[puffer]]。[[halbaequivalenzpunkt]]就在这一区域的中间。那里两种浓度相等，pH 直接给出 pKa。所以即使不知道浓度，也能测定未知弱酸的 pKa（前提是酸不太强、溶液不太稀）：读出化学计量点的体积，取它的一半，再在曲线上找到对应的 pH。

**化学计量点。** 加到 20 mL 时酸用完了。烧瓶里的东西和醋酸钠溶液一样。醋酸根是醋酸的共轭碱。很少一部分醋酸根离子从水分子那里夺取质子：

A⁻ + H₂O ⇌ HA + OH⁻

所以溶液呈碱性：pH 8.73。

**过了这一点**，pH 由过量的氢氧化钠决定。因此过了[[aequivalenzpunkt]]，两条曲线几乎相同。在它之前醋酸的曲线更高，所以突跃更短：从 19.9 mL 到 20.1 mL，pH 由 7.06 到 10.40，而盐酸是由 3.60 到 10.40。

**就像从仓库取货：** 酸的库存里，任何时候只有少量质子“摆在货架上”。取走一个，仓库就补上一个，直到仓库空了为止。`,
    en: `**The equilibrium.** Acetic acid (HA for short) gives up its proton only partly:

HA + H₂O ⇌ A⁻ + H₃O⁺

The [[massenwirkungsgesetz]] gives the acid constant Ka = c(H₃O⁺) · c(A⁻) ÷ c(HA). For acetic acid the model uses Ka = 1.74 · 10⁻⁵ mol/L, so pKa = −lg Ka = 4.76. At the start only about 1.3 % of the molecules have dissociated.

**Why still 20 mL?** The base does not react only with the few free H₃O⁺ ions. As soon as OH⁻ takes one away, the equilibrium forms new ones. Overall HA + OH⁻ → A⁻ + H₂O goes practically to completion. What counts is the whole [[stoffmenge]] of acid: 2 mmol.

**The flat region.** The added base turns HA into A⁻. The pH now depends on the **ratio** c(A⁻) : c(HA). After 5 mL there are 0.5 mmol of acetate next to 1.5 mmol of acid, after 15 mL it is the other way round. The ratio grows from 1 : 3 to 3 : 1, but the pH counts steps of ten and only rises from 4.28 to 5.24. Such a mixture of a weak acid and its base absorbs added base: it is a [[puffer]]. The [[halbaequivalenzpunkt]] lies in the middle of this region. There both concentrations are equal, and the pH reveals the pKa. So you can determine the pKa of an unknown weak acid even without knowing its concentration (if it is neither too strong nor too dilute): read the volume at the equivalence point, halve it and find the matching pH on the curve.

**The equivalence point.** At 20 mL the acid is used up. The flask holds the same as a solution of sodium acetate. Acetate is the conjugate base of acetic acid. A very small part of the acetate ions take a proton from water molecules:

A⁻ + H₂O ⇌ HA + OH⁻

That is why the solution is basic: pH 8.73.

**Afterwards** the surplus sodium hydroxide decides the pH. So beyond the [[aequivalenzpunkt]] the two curves are practically the same. Before it the acetic acid curve lies higher, so the jump is shorter: from 19.9 mL to 20.1 mL it goes from 7.06 to 10.40, with hydrochloric acid from 3.60 to 10.40.

**Like a shop with a storeroom:** at any moment only a few of the acid's protons are "on the shelf". When one is taken, the next comes from the storeroom, until the storeroom is empty.`
  },
  formula: {
    intro: {
      de: 'Löst man die Säurekonstante nach c(H₃O⁺) auf und bildet den negativen Zehnerlogarithmus, erhält man die **Henderson-Hasselbalch-Gleichung**. Mit ihr berechnest du den flachen Teil der Kurve. Sie ist eine Näherung: Man setzt c(A⁻) proportional zur zugegebenen Lauge und c(HA) proportional zur noch fehlenden. Nahe 0 mL und nahe 20 mL gilt das nicht mehr.',
      zh: '把酸常数的式子解出 c(H₃O⁺)，再取常用对数的相反数，就得到**亨德森–哈塞尔巴尔赫方程**。用它可以计算曲线的平缓部分。它是近似式：认为 c(A⁻) 与已加入的碱成正比，c(HA) 与还缺的碱成正比。接近 0 mL 和 20 mL 时就不再适用。',
      en: 'Solve the acid constant for c(H₃O⁺) and take the negative common logarithm: you get the **Henderson–Hasselbalch equation**. It gives the flat part of the curve. It is an approximation: c(A⁻) is taken proportional to the base added and c(HA) to the base still missing. Near 0 mL and near 20 mL this no longer holds.'
    },
    eq: { de: 'pH = pKₛ + lg( c(A⁻) : c(HA) )', zh: 'pH = pKa + lg( c(A⁻) ÷ c(HA) )', en: 'pH = pKa + lg( c(A⁻) ÷ c(HA) )' },
    read: {
      de: 'pH-Wert gleich pKs-Wert plus Zehnerlogarithmus von Basenkonzentration durch Säurekonzentration.',
      zh: 'pH 等于 pKa 加上“碱的浓度除以酸的浓度”的常用对数。',
      en: 'pH equals pKa plus the common logarithm of base concentration divided by acid concentration.'
    },
    symbols: [
      ['pH', { de: 'pH-Wert der Lösung', zh: '溶液的 pH 值', en: 'pH of the solution' }],
      [{ de: 'pKₛ', zh: 'pKa', en: 'pKa' }, { de: 'negativer Zehnerlogarithmus der Säurekonstante (Essigsäure: 4,76)', zh: '酸常数的负常用对数（醋酸：4.76）', en: 'negative common logarithm of the acid constant (acetic acid: 4.76)' }],
      ['c(A⁻)', { de: 'Konzentration der korrespondierenden Base in mol/L', zh: '共轭碱的浓度，单位 mol/L', en: 'concentration of the conjugate base in mol/L' }],
      ['c(HA)', { de: 'Konzentration der nicht zerfallenen Säure in mol/L', zh: '未电离的酸的浓度，单位 mol/L', en: 'concentration of the undissociated acid in mol/L' }]
    ],
    example: {
      de: `**Nach 5 mL:** c(A⁻) : c(HA) = 5 : 15, also pH = 4,76 + lg(1 : 3) = **4,28**.

**Nach 10 mL:** Verhältnis 1, lg 1 = 0, also pH = pKs = **4,76**.

**Am Anfang** (andere Näherung): c(H₃O⁺) ≈ √(Ks · c), daraus pH ≈ ½ · (pKs − lg c) = ½ · (4,76 + 1) = **2,88**.

**Am Äquivalenzpunkt:** 2 mmol Acetat in 40 mL, also c = 0,05 mol/L. Die Basenkonstante ist Kb = Kw : Ks (bei 25 °C ist Kw = 10⁻¹⁴ mol²/L²), also Kb = 5,75 · 10⁻¹⁰ mol/L. Aus c(OH⁻) ≈ √(Kb · c) folgt pOH = 5,27 und pH = 14 − 5,27 = **8,73**.`,
      zh: `**加入 5 mL 后：** c(A⁻) : c(HA) = 5 : 15，所以 pH = 4.76 + lg(1 ÷ 3) = **4.28**。

**加入 10 mL 后：** 比值为 1，lg 1 = 0，所以 pH = pKa = **4.76**。

**开始时**（另一个近似）：c(H₃O⁺) ≈ √(Ka · c)，于是 pH ≈ ½ · (pKa − lg c) = ½ × (4.76 + 1) = **2.88**。

**化学计量点：** 2 mmol 醋酸根在 40 mL 中，c = 0.05 mol/L。碱常数 Kb = Kw ÷ Ka（25 °C 时 Kw = 10⁻¹⁴ mol²/L²），即 Kb = 5.75 · 10⁻¹⁰ mol/L。由 c(OH⁻) ≈ √(Kb · c) 得 pOH = 5.27，pH = 14 − 5.27 = **8.73**。`,
      en: `**After 5 mL:** c(A⁻) : c(HA) = 5 : 15, so pH = 4.76 + lg(1 ÷ 3) = **4.28**.

**After 10 mL:** the ratio is 1, lg 1 = 0, so pH = pKa = **4.76**.

**At the start** (a different approximation): c(H₃O⁺) ≈ √(Ka · c), hence pH ≈ ½ · (pKa − lg c) = ½ · (4.76 + 1) = **2.88**.

**At the equivalence point:** 2 mmol of acetate in 40 mL, so c = 0.05 mol/L. The base constant is Kb = Kw ÷ Ka (at 25 °C Kw = 10⁻¹⁴ mol²/L²), so Kb = 5.75 · 10⁻¹⁰ mol/L. From c(OH⁻) ≈ √(Kb · c) follow pOH = 5.27 and pH = 14 − 5.27 = **8.73**.`
    },
    deeper: {
      de: 'Wo versagt die Näherung? Nach 1 mL liefert Henderson-Hasselbalch pH = 4,76 + lg(1 : 19) = 3,48, das genaue Modell zeigt 3,51. Die Säure zerfällt nämlich selbst ein wenig und liefert zusätzliches A⁻. Bei 0 mL wäre c(A⁻) = 0 eingesetzt, und der Logarithmus wäre gar nicht definiert.',
      zh: '近似式在哪里失效？加入 1 mL 后，亨德森–哈塞尔巴尔赫方程给出 pH = 4.76 + lg(1 ÷ 19) = 3.48，而精确模型显示 3.51。因为酸本身也略有电离，多提供了一些 A⁻。在 0 mL 处若代入 c(A⁻) = 0，对数根本没有定义。',
      en: 'Where does the approximation fail? After 1 mL Henderson–Hasselbalch gives pH = 4.76 + lg(1 ÷ 19) = 3.48, the exact model shows 3.51. The acid itself dissociates a little and supplies extra A⁻. At 0 mL you would insert c(A⁻) = 0, and the logarithm would not even be defined.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine schwache Säure ist eine verdünnte Säure.“', zh: '“弱酸就是稀的酸。”', en: '"A weak acid is a dilute acid."' },
      fix: {
        de: '**Schwach** beschreibt, wie weit die Moleküle Protonen abgeben (Ks). **Verdünnt** beschreibt, wie viel Säure pro Liter gelöst ist (c). Essigsäure und Salzsäure hatten hier beide 0,1 mol/L, trotzdem starteten sie bei pH 2,88 und 1,00.',
        zh: '**弱**说的是分子交出质子的程度（Ka）；**稀**说的是每升溶液里溶了多少酸（c）。这里醋酸和盐酸都是 0.1 mol/L，起始 pH 却分别是 2.88 和 1.00。',
        en: '**Weak** describes how far the molecules give up protons (Ka). **Dilute** describes how much acid is dissolved per litre (c). Here acetic acid and hydrochloric acid were both 0.1 mol/L, yet they started at pH 2.88 and 1.00.'
      }
    },
    {
      claim: { de: '„Am Halbäquivalenzpunkt ist die Hälfte der Säuremoleküle von selbst zerfallen.“', zh: '“在半计量点，有一半的酸分子是自己电离掉的。”', en: '"At the half-equivalence point half of the acid molecules have dissociated by themselves."' },
      fix: {
        de: 'Fast alle Acetat-Ionen stammen dann aus der Reaktion mit der Lauge. Die Säure allein zerfällt nur zu etwa 1,3 %. Die Lauge hat die eine Hälfte umgesetzt, die andere liegt noch als HA vor.',
        zh: '这时几乎所有的醋酸根离子都来自与碱的反应。酸自身的电离只有约 1.3 %。是碱把一半的酸变成了醋酸根，另一半仍然是 HA。',
        en: 'Almost all acetate ions then come from the reaction with the base. On its own the acid dissociates only to about 1.3 %. The base has converted one half, the other is still present as HA.'
      }
    },
    {
      claim: { de: '„Der Indikator muss bei pH 7 umschlagen.“', zh: '“指示剂必须在 pH 7 变色。”', en: '"The indicator has to change colour at pH 7."' },
      fix: {
        de: 'Er muss im Sprung der jeweiligen Kurve umschlagen. Bei Essigsäure liegt der Äquivalenzpunkt bei 8,73, deshalb passt Phenolphthalein (8,2 bis 10). Bromthymolblau mit seinem Bereich um pH 7 wird schon vor 20 mL grün.',
        zh: '它必须在相应曲线的突跃范围内变色。醋酸的化学计量点在 8.73，所以酚酞（8.2 到 10）合适。溴百里酚蓝的变色范围在 pH 7 附近，不到 20 mL 就已经变绿了。',
        en: 'It has to change within the jump of that particular curve. With acetic acid the equivalence point is at 8.73, so phenolphthalein (8.2 to 10) fits. Bromothymol blue, with its range around pH 7, turns green before 20 mL.'
      }
    }
  ],
  life: {
    de: `**Essig prüfen:** Der Essigsäuregehalt von Speiseessig lässt sich durch Titration mit Natronlauge und Phenolphthalein bestimmen.

**Wirkstoffe:** Viele Arzneistoffe sind schwache Säuren oder Basen. Ihr pKs-Wert, den man unter anderem durch Titration messen kann, beeinflusst, ob sie im Körper geladen oder ungeladen vorliegen.

**Blut:** Dein Blut hält seinen pH-Wert mit Puffersystemen in engen Grenzen. Eines davon besteht aus Kohlensäure (gelöstem Kohlenstoffdioxid) und Hydrogencarbonat.

Den flachen Bereich deiner Kurve untersuchst du genauer in der nächsten Lektion „Puffer“.`,
    zh: `**检验食醋：** 食醋中的醋酸含量可以用氢氧化钠溶液滴定、酚酞作指示剂来测定。

**药物：** 许多药物成分是弱酸或弱碱。它们的 pKa 值（可以用滴定等方法测量）影响它们在体内是带电还是不带电。

**血液：** 血液靠缓冲体系把 pH 值保持在很窄的范围内。其中一个体系由碳酸（溶解的二氧化碳）和碳酸氢根组成。

曲线上的平缓区，你会在下一课“缓冲溶液”里进一步研究。`,
    en: `**Testing vinegar:** the acetic acid content of table vinegar can be determined by titration with sodium hydroxide solution and phenolphthalein.

**Drugs:** many active ingredients are weak acids or bases. Their pKa, which can be measured by titration among other methods, influences whether they are charged or uncharged in the body.

**Blood:** your blood keeps its pH within narrow limits with buffer systems. One of them consists of carbonic acid (dissolved carbon dioxide) and hydrogencarbonate.

You will study the flat region of your curve more closely in the next lesson "Buffers".`
  },
  quiz: [
    {
      q: { de: '20 mL Essigsäure (0,1 mol/L, pKs = 4,76) wurden mit 15 mL Natronlauge (0,1 mol/L) versetzt. Welcher pH-Wert ergibt sich näherungsweise?', zh: '向 20 mL 醋酸（0.1 mol/L，pKa = 4.76）中加入 15 mL 氢氧化钠溶液（0.1 mol/L）。pH 大约是多少？', en: '15 mL of sodium hydroxide solution (0.1 mol/L) were added to 20 mL of acetic acid (0.1 mol/L, pKa = 4.76). What is the approximate pH?' },
      options: [
        { de: '5,24', zh: '5.24', en: '5.24' },
        { de: '4,28', zh: '4.28', en: '4.28' },
        { de: '2,88', zh: '2.88', en: '2.88' }
      ],
      answer: 0,
      explain: { de: '15 mL Lauge ergeben 1,5 mmol A⁻, übrig sind 0,5 mmol HA. pH = 4,76 + lg 3 = 5,24.', zh: '15 mL 碱生成 1.5 mmol A⁻，剩下 0.5 mmol HA。pH = 4.76 + lg 3 = 5.24。', en: '15 mL of base give 1.5 mmol of A⁻, 0.5 mmol of HA are left. pH = 4.76 + lg 3 = 5.24.' }
    },
    {
      q: { de: 'Statt Essigsäure titrierst du gleich viel Methansäure gleicher Konzentration (pKs = 3,75, also stärker). Was gilt?', zh: '把醋酸换成同体积、同浓度的甲酸（pKa = 3.75，酸性更强）进行滴定。哪种说法正确？', en: 'Instead of acetic acid you titrate the same volume of methanoic acid of the same concentration (pKa = 3.75, so stronger). What is true?' },
      options: [
        { de: 'Gleiches Äquivalenzvolumen; der pH-Wert am Halbäquivalenzpunkt und am Äquivalenzpunkt ist niedriger.', zh: '化学计量点体积相同；半计量点和化学计量点的 pH 都更低。', en: 'Same equivalence volume; the pH at the half-equivalence and equivalence points is lower.' },
        { de: 'Das Äquivalenzvolumen ist größer, weil die Säure stärker ist.', zh: '因为酸更强，化学计量点体积更大。', en: 'The equivalence volume is larger because the acid is stronger.' },
        { de: 'Gleiches Äquivalenzvolumen und am Äquivalenzpunkt derselbe pH-Wert.', zh: '化学计量点体积相同，该处的 pH 也相同。', en: 'Same equivalence volume and the same pH at the equivalence point.' }
      ],
      answer: 0,
      explain: { de: 'Das Volumen hängt nur von der Stoffmenge ab. Am Halbäquivalenzpunkt ist pH ≈ pKs, also tiefer. Die korrespondierende Base der stärkeren Säure ist schwächer, deshalb liegt auch der Äquivalenzpunkt tiefer.', zh: '体积只取决于物质的量。半计量点 pH ≈ pKa，所以更低。酸越强，它的共轭碱越弱，因此化学计量点的 pH 也更低。', en: 'The volume depends only on the amount of substance. At the half-equivalence point pH ≈ pKa, so it is lower. The stronger acid has the weaker conjugate base, so the equivalence point is lower too.' }
    },
    {
      q: { de: 'Warum steigt der pH-Wert zwischen 5 mL und 15 mL Natronlauge nur um etwa eine Einheit?', zh: '为什么在加入氢氧化钠溶液 5 mL 到 15 mL 之间，pH 只升高约一个单位？', en: 'Why does the pH rise by only about one unit between 5 mL and 15 mL of sodium hydroxide solution?' },
      options: [
        { de: 'OH⁻ reagiert mit HA zu A⁻, und das Verhältnis c(A⁻) : c(HA) ändert sich nur von 1 : 3 auf 3 : 1.', zh: 'OH⁻ 与 HA 反应生成 A⁻，比值 c(A⁻) : c(HA) 只从 1 : 3 变到 3 : 1。', en: 'OH⁻ reacts with HA to A⁻, and the ratio c(A⁻) : c(HA) only changes from 1 : 3 to 3 : 1.' },
        { de: 'Die schwache Säure reagiert in diesem Bereich nicht mit der Lauge.', zh: '弱酸在这个范围内不与碱反应。', en: 'In this range the weak acid does not react with the base.' },
        { de: 'Die Lauge wird durch die zugegebene Menge Wasser unwirksam.', zh: '加进来的水使碱失效了。', en: 'The added water makes the base ineffective.' }
      ],
      answer: 0,
      explain: { de: 'Der pH-Wert folgt dem Logarithmus dieses Verhältnisses. Von 1 : 3 bis 3 : 1 sind es nur 2 · lg 3 ≈ 0,95 Einheiten.', zh: 'pH 随这个比值的对数变化。从 1 : 3 到 3 : 1 只有 2 · lg 3 ≈ 0.95 个单位。', en: 'The pH follows the logarithm of this ratio. From 1 : 3 to 3 : 1 is only 2 · lg 3 ≈ 0.95 units.' }
    }
  ],
  ledger: [
    { v: 2.88, calc: () => -Math.log10(-1.74e-5 / 2 + Math.sqrt(1.74e-5 ** 2 / 4 + 1.74e-6)), note: 'pH at 0 mL' },
    { v: 1.00, calc: () => -Math.log10(0.1), note: 'HCl pH 0 mL' },
    { v: 3.51, calc: () => { const Ka = 1.74e-5, C = 2 / 21, N = 0.1 / 21; return -Math.log10((-(Ka + N) + Math.sqrt((Ka + N) ** 2 + 4 * Ka * (C - N))) / 2); }, note: 'pH at 1 mL' },
    { v: 1.04, calc: () => -Math.log10(1.9 / 21), note: 'HCl 1 mL' },
    { v: 4.28, calc: () => -Math.log10(1.74e-5) + Math.log10(1 / 3), note: 'pH at 5 mL' },
    { v: 1.22, calc: () => -Math.log10(1.5 / 25), note: 'HCl 5 mL' },
    { v: 4.76, calc: () => -Math.log10(1.74e-5), note: 'pKa, pH at 10 mL' },
    { v: 1.48, calc: () => -Math.log10(1 / 30), note: 'HCl 10 mL' },
    { v: 5.24, calc: () => -Math.log10(1.74e-5) + Math.log10(3), note: 'pH at 15 mL' },
    { v: 1.85, calc: () => -Math.log10(0.5 / 35), note: 'HCl 15 mL' },
    { v: 7.06, calc: () => -Math.log10(1.74e-5) + Math.log10(199), note: 'pH at 19.9 mL' },
    { v: 3.60, calc: () => -Math.log10(0.01 / 39.9), note: 'HCl 19.9 mL' },
    { v: 8.73, calc: () => 14 + Math.log10(Math.sqrt(1e-14 / 1.74e-5 * 0.05)), note: 'pH at equivalence' },
    { v: 7.00, calc: () => 7, note: 'HCl equivalence' },
    { v: 10.40, calc: () => 14 + Math.log10(0.01 / 40.1), note: 'pH at 20.1 mL' },
    { v: 12.30, calc: () => 14 + Math.log10(1 / 50), note: 'pH at 30 mL' },
    { v: 0.3, calc: () => { const h = Math.pow(10, -3.1), q = 1e-14 / h - h, a = 1.74e-5 / (1.74e-5 + h); return Math.ceil(10 * (2 * a + 20 * q) / (0.1 - q)) / 10; }, note: 'first tenth of mL with pH >= 3.1 (sim)' },
    { v: 6.1, calc: () => { const h = Math.pow(10, -4.4), q = 1e-14 / h - h, a = 1.74e-5 / (1.74e-5 + h); return Math.ceil(10 * (2 * a + 20 * q) / (0.1 - q)) / 10; }, note: 'first tenth of mL with pH >= 4.4 (sim)' },
    { v: 19.0, calc: () => { const h = Math.pow(10, -6), q = 1e-14 / h - h, a = 1.74e-5 / (1.74e-5 + h); return Math.ceil(10 * (2 * a + 20 * q) / (0.1 - q)) / 10; }, note: 'btb green from 19.0 mL (pH 6.04)' },
    { v: 1.74, calc: () => 1.74, note: 'Ka mantissa (sim)' },
    { v: 1.3, calc: () => 100 * Math.sqrt(1.74e-5 * 0.1) / 0.1, note: 'degree of dissociation in %' },
    { v: 2, calc: () => 0.1 * 20, note: 'mmol acid' },
    { v: 0.5, calc: () => 0.1 * 5, note: 'mmol acetate after 5 mL' },
    { v: 1.5, calc: () => 2 - 0.5, note: 'mmol acid after 5 mL' },
    { v: 0.05, calc: () => 2 / 40, note: 'c acetate at equivalence' },
    { v: 5.75, calc: () => 1e-14 / 1.74e-5 * 1e10, note: 'Kb mantissa' },
    { v: 5.27, calc: () => -Math.log10(Math.sqrt(1e-14 / 1.74e-5 * 0.05)), note: 'pOH at equivalence' },
    { v: 3.48, calc: () => -Math.log10(1.74e-5) + Math.log10(1 / 19), note: 'Henderson at 1 mL' },
    { v: 0.95, calc: () => 2 * Math.log10(3), note: 'pH span 5 to 15 mL' }
  ]
});
