/* H-D02 · Wissen: Puffer / 缓冲溶液 / Buffers */
(function () {
  'use strict';
  /* same charge balance as sims/buffer.js: volume in mL, Na+, Cl- and total acetate in mmol */
  const solve = (V, na, cl, ac) => {
    const f = p => { const h = Math.pow(10, -p); return h + na / V - 1e-14 / h - cl / V - (ac / V) * 1.74e-5 / (1.74e-5 + h); };
    let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2;
  };
  const water = (a, b) => solve(100 + a + b, b, a, 0);
  const buf = (a, b) => solve(100 + a + b, 10 + b, a, 20);
  const pKs = -Math.log10(1.74e-5);

  Lab.deep({
    id: 'H-D02',
    lead: {
      de: 'Ein [[puffer]] enthält eine [[schwache_saeure|schwache Säure]] und die zu ihr gehörende Base in größerer Menge. Kommt etwas Säure oder Lauge dazu, fängt einer der beiden Partner sie ab, und der [[ph_wert]] ändert sich nur wenig – solange dieser Partner noch nicht aufgebraucht ist.',
      zh: '[[puffer]]里同时含有较多的[[schwache_saeure]]和它对应的碱。加入少量酸或碱时，其中一方会把它“接住”，[[ph_wert]]只变化一点点——前提是这一方还没有用完。',
      en: 'A [[puffer]] contains a [[schwache_saeure|weak acid]] and the base that belongs to it, both in larger amounts. When some acid or base is added, one of the two partners catches it, and the [[ph_wert]] changes only a little – as long as that partner is not used up.'
    },
    seen: {
      de: `Links standen 100 mL reines Wasser (pH 7,00), rechts 100 mL Acetatpuffer (pH 4,76). Der Puffer enthält je 0,1 mol/L Essigsäure und Natriumacetat, also je 10 mmol. In beiden Gläsern war Universalindikator: das Wasser grün, der Puffer gelborange.

Jeder Klick gab 1 mL [[salzsaeure]] oder [[natronlauge]] (je 1 mol/L, also 1 mmol) in **beide** Gläser. Nach dem ersten Milliliter Salzsäure wurde das Wasser rötlich und zeigte pH 2,00. Der Puffer sank nur auf 4,67, seine Farbe blieb fast gleich.

Dann kam Lauge dazu. Der erste Milliliter Natronlauge neutralisierte zuerst die Salzsäure von vorher: Das Wasser war wieder bei pH 7,00, der Puffer bei 4,76. Gibt man einen zweiten Milliliter Natronlauge dazu (unterm Strich 1 mL Lauge), springt das Wasser auf 11,99, der Puffer steigt nur auf 4,85.

Danach wurde neu angesetzt und nur Salzsäure zugegeben:

<table><tr><th>Salzsäure</th><th>Wasser pH</th><th>Puffer pH</th></tr><tr><td>0 mL</td><td>7,00</td><td>4,76</td></tr><tr><td>1 mL</td><td>2,00</td><td>4,67</td></tr><tr><td>5 mL</td><td>1,32</td><td>4,28</td></tr><tr><td>7 mL</td><td>1,18</td><td>4,01</td></tr><tr><td>8 mL</td><td>1,13</td><td>3,81</td></tr><tr><td>10 mL</td><td>1,04</td><td>2,75</td></tr></table>

Im Diagramm verläuft die Pufferkurve in diesem Bereich zuerst flach und knickt dann immer steiler nach unten.`,
      zh: `左边是 100 mL 纯水（pH 7.00），右边是 100 mL 醋酸盐缓冲溶液（pH 4.76）。缓冲溶液中醋酸和醋酸钠各为 0.1 mol/L，也就是各 10 mmol。两个烧杯里都有通用指示剂：水是绿色，缓冲溶液是橙黄色。

每点一次，就向**两个**烧杯各加 1 mL [[salzsaeure]]或[[natronlauge]]（均为 1 mol/L，即 1 mmol）。加入第一毫升盐酸后，水变得发红，pH 为 2.00。缓冲溶液只降到 4.67，颜色几乎没变。

接着加碱。第一毫升氢氧化钠溶液先把之前的盐酸中和掉了：水回到 pH 7.00，缓冲溶液回到 4.76。如果再加第二毫升氢氧化钠溶液（相当于净加 1 mL 碱），水一下子就跳到 11.99，缓冲溶液只升到 4.85。

之后重新配制，只加盐酸：

<table><tr><th>盐酸</th><th>水 pH</th><th>缓冲溶液 pH</th></tr><tr><td>0 mL</td><td>7.00</td><td>4.76</td></tr><tr><td>1 mL</td><td>2.00</td><td>4.67</td></tr><tr><td>5 mL</td><td>1.32</td><td>4.28</td></tr><tr><td>7 mL</td><td>1.18</td><td>4.01</td></tr><tr><td>8 mL</td><td>1.13</td><td>3.81</td></tr><tr><td>10 mL</td><td>1.04</td><td>2.75</td></tr></table>

在图上，缓冲溶液的曲线在这一段起初很平，后来越来越陡地向下弯。`,
      en: `On the left were 100 mL of pure water (pH 7.00), on the right 100 mL of acetate buffer (pH 4.76). The buffer contains 0.1 mol/L each of acetic acid and sodium acetate, so 10 mmol of each. Both beakers held universal indicator: the water was green, the buffer yellow-orange.

Each click added 1 mL of [[salzsaeure]] or [[natronlauge]] (1 mol/L each, so 1 mmol) to **both** beakers. After the first millilitre of hydrochloric acid the water turned reddish and showed pH 2.00. The buffer only fell to 4.67, and its colour stayed almost the same.

Then base was added. The first millilitre of sodium hydroxide solution first neutralised the earlier hydrochloric acid: the water was back at pH 7.00, the buffer at 4.76. If you add a second millilitre of sodium hydroxide solution (a net 1 mL of base), the water jumps to 11.99, while the buffer rises only to 4.85.

After that everything was started again and only hydrochloric acid was added:

<table><tr><th>Hydrochloric acid</th><th>Water pH</th><th>Buffer pH</th></tr><tr><td>0 mL</td><td>7.00</td><td>4.76</td></tr><tr><td>1 mL</td><td>2.00</td><td>4.67</td></tr><tr><td>5 mL</td><td>1.32</td><td>4.28</td></tr><tr><td>7 mL</td><td>1.18</td><td>4.01</td></tr><tr><td>8 mL</td><td>1.13</td><td>3.81</td></tr><tr><td>10 mL</td><td>1.04</td><td>2.75</td></tr></table>

In the diagram the buffer curve is at first flat in this range and then bends downwards more and more steeply.`
    },
    why: {
      de: `Im reinen Wasser gibt es fast nichts, was zugegebene Ionen abfangen kann. Die [[oxonium|Oxonium-Ionen]] H₃O⁺ der Salzsäure bleiben frei: 1 mmol in 101 mL sind rund 0,0099 mol/L, also pH 2,00.

Im Puffer treffen sie auf viele Acetat-Ionen. Diese sind die Base zur Essigsäure und nehmen ein Proton auf:

<span class="formula">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O</span>

Aus der starken Säure wird so die schwache Essigsäure, die nur zu einem kleinen Teil Protonen abgibt. Kommt Lauge dazu, springt der andere Partner ein:

<span class="formula">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</span>

Essigsäure und Acetat bilden ein [[saeure_base_paar]]: ein Vorrat für beide Richtungen.

Wie groß die Änderung ist, hängt nicht einfach von der zugegebenen Menge ab, sondern vom **Verhältnis** der beiden Partner. Nach 1 mL Salzsäure sind es 9 mmol Acetat und 11 mmol Essigsäure statt 10 und 10. Dieses Verhältnis hat sich nur wenig verändert, und in die Formel geht sogar nur sein Logarithmus ein.

Ein Vergleich aus dem Alltag: Ein Schwamm nimmt verschüttetes Wasser auf, und der Tisch bleibt trocken. Ist der Schwamm voll, läuft alles daneben. Genauso ist es beim Puffer: Nach 10 mL Salzsäure ist praktisch das ganze Acetat verbraucht, und jede weitere Säure bleibt als H₃O⁺ in der Lösung. Wie viel ein Puffer abfangen kann, heißt [[pufferkapazitaet]]. Sie ist umso größer, je mehr von beiden Partnern gelöst ist.

Wer einen Puffer für einen bestimmten pH-Wert braucht, wählt deshalb eine schwache Säure, deren pKs nahe bei diesem Wert liegt. Dann sind beide Partner in ähnlich großer Menge vorhanden, und der Puffer kann sowohl Säure als auch Lauge gut abfangen. Ist von Anfang an viel mehr Säure als Base gelöst, so ist der Vorrat gegen zugegebene Säure klein.`,
      zh: `纯水里几乎没有能接住外来离子的粒子。盐酸带来的[[oxonium]] H₃O⁺ 全部保持自由：101 mL 里有 1 mmol，约 0.0099 mol/L，所以 pH 是 2.00。

在缓冲溶液里，它们遇到大量醋酸根离子。醋酸根是醋酸对应的碱，会接受一个质子：

<span class="formula">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O</span>

强酸就这样变成了弱酸醋酸，而醋酸只有很小一部分会给出质子。如果加入碱，就轮到另一方出场：

<span class="formula">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</span>

醋酸和醋酸根是一组[[saeure_base_paar]]：两个方向都有储备。

pH 变化多大，并不简单地取决于加了多少，而是取决于两个伙伴的**比值**。加 1 mL 盐酸后，醋酸根是 9 mmol，醋酸是 11 mmol，原来是 10 和 10。比值变化很小，而公式里出现的还只是它的对数。

打个生活中的比方：海绵吸走洒出来的水，桌子就保持干燥；海绵吸满了，水就全流到外面。缓冲溶液也一样：加了 10 mL 盐酸后，醋酸根几乎全部用完，再加的酸就以 H₃O⁺ 的形式留在溶液里。缓冲溶液能接住多少，叫作[[pufferkapazitaet]]。两个伙伴溶解得越多，缓冲容量就越大。

因此，想配出某个 pH 的缓冲溶液，就挑一种 pKa 接近这个值的弱酸。这样两个伙伴的量差不多，对酸和碱都能很好地缓冲。如果一开始溶解的酸比碱多得多，抵挡外加酸的储备就很少。`,
      en: `Pure water contains almost nothing that can catch added ions. The [[oxonium|hydronium ions]] H₃O⁺ from the hydrochloric acid stay free: 1 mmol in 101 mL is about 0.0099 mol/L, so pH 2.00.

In the buffer they meet many acetate ions. These are the base belonging to acetic acid and accept a proton:

<span class="formula">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O</span>

So the strong acid is turned into the weak acetic acid, only a small part of which gives away protons. When base is added, the other partner steps in:

<span class="formula">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</span>

Acetic acid and acetate form a [[saeure_base_paar]]: a reserve for both directions.

How large the change is does not depend simply on the amount added, but on the **ratio** of the two partners. After 1 mL of hydrochloric acid there are 9 mmol of acetate and 11 mmol of acetic acid instead of 10 and 10. This ratio has changed only a little, and the formula even contains just its logarithm.

An everyday comparison: a sponge soaks up spilled water and the table stays dry. Once the sponge is full, everything runs past it. A buffer is the same: after 10 mL of hydrochloric acid practically all the acetate is used up, and any further acid stays in the solution as H₃O⁺. How much a buffer can catch is called its [[pufferkapazitaet]]. It is larger the more of both partners is dissolved.

So if you need a buffer for a particular pH, you choose a weak acid whose pKa is close to that value. Then both partners are present in similar amounts, and the buffer can catch both acid and base well. If much more acid than base is dissolved from the start, the reserve against added acid is small.`
    },
    formula: {
      intro: {
        de: `Ausgangspunkt ist das Massenwirkungsgesetz für die Säure HA + H₂O ⇌ A⁻ + H₃O⁺:

<span class="formula">Ks = c(H₃O⁺) · c(A⁻) : c(HA)</span>

Nach c(H₃O⁺) auflösen: c(H₃O⁺) = Ks · c(HA) : c(A⁻). Nun auf beiden Seiten den negativen Zehnerlogarithmus bilden. Links steht dann der pH-Wert, rechts −lg Ks = [[pks_wert|pKs]] und −lg(c(HA) : c(A⁻)) = +lg(c(A⁻) : c(HA)).`,
        zh: `从酸的质量作用定律出发，反应为 HA + H₂O ⇌ A⁻ + H₃O⁺：

<span class="formula">Ka = c(H₃O⁺) · c(A⁻) ÷ c(HA)</span>

解出 c(H₃O⁺)：c(H₃O⁺) = Ka · c(HA) ÷ c(A⁻)。然后两边取负的常用对数。左边就是 pH，右边是 −lg Ka = [[pks_wert|pKa]]，以及 −lg(c(HA) ÷ c(A⁻)) = +lg(c(A⁻) ÷ c(HA))。`,
        en: `The starting point is the law of mass action for the acid HA + H₂O ⇌ A⁻ + H₃O⁺:

<span class="formula">Ka = c(H₃O⁺) · c(A⁻) ÷ c(HA)</span>

Solve for c(H₃O⁺): c(H₃O⁺) = Ka · c(HA) ÷ c(A⁻). Now take the negative decimal logarithm of both sides. On the left you get the pH, on the right −lg Ka = [[pks_wert|pKa]] and −lg(c(HA) ÷ c(A⁻)) = +lg(c(A⁻) ÷ c(HA)).`
      },
      eq: { de: 'pH = pKs + lg ( c(A⁻) : c(HA) )', zh: 'pH = pKa + lg ( c(A⁻) ÷ c(HA) )', en: 'pH = pKa + lg ( c(A⁻) ÷ c(HA) )' },
      read: {
        de: 'pH gleich pKs plus Zehnerlogarithmus von Basenkonzentration durch Säurekonzentration (Henderson-Hasselbalch-Gleichung).',
        zh: 'pH 等于 pKa 加上“碱的浓度除以酸的浓度”的常用对数（亨德森–哈塞尔巴尔赫方程）。',
        en: 'pH equals pKa plus the decimal logarithm of base concentration over acid concentration (Henderson–Hasselbalch equation).'
      },
      symbols: [
        ['pKs', { de: 'negativer Zehnerlogarithmus der Säurekonstante Ks (in mol/L); für Essigsäure 4,76', zh: '即 pKa：酸常数 Ka（以 mol/L 计）的负常用对数；醋酸为 4.76', en: 'pKa: negative decimal logarithm of the acid constant Ka (in mol/L); 4.76 for acetic acid' }],
        ['c(A⁻)', { de: 'Konzentration der Base (Acetat) in mol/L', zh: '碱（醋酸根）的浓度，mol/L', en: 'concentration of the base (acetate) in mol/L' }],
        ['c(HA)', { de: 'Konzentration der Säure (Essigsäure) in mol/L', zh: '酸（醋酸）的浓度，mol/L', en: 'concentration of the acid (acetic acid) in mol/L' }]
      ],
      example: {
        de: `Beide Partner sind im selben Volumen gelöst. Deshalb darf man statt der Konzentrationen die Stoffmengen einsetzen.

Frischer Puffer: pH = 4,76 + lg(10 : 10) = 4,76.

Nach 1 mL Salzsäure: pH = 4,76 + lg(9 : 11) ≈ 4,67.

Nach 7 mL: pH = 4,76 + lg(3 : 17) ≈ 4,01. Nach 8 mL: pH = 4,76 + lg(2 : 18) ≈ 3,81. Alle Werte passen zur Anzeige im Labor.`,
        zh: `两个伙伴溶在同一体积里，所以可以用物质的量代替浓度代入。

刚配好的缓冲溶液：pH = 4.76 + lg(10 ÷ 10) = 4.76。

加 1 mL 盐酸后：pH = 4.76 + lg(9 ÷ 11) ≈ 4.67。

加 7 mL 后：pH = 4.76 + lg(3 ÷ 17) ≈ 4.01。加 8 mL 后：pH = 4.76 + lg(2 ÷ 18) ≈ 3.81。这些值都和实验室里的显示一致。`,
        en: `Both partners are dissolved in the same volume. So you may insert the amounts of substance instead of the concentrations.

Fresh buffer: pH = 4.76 + lg(10 ÷ 10) = 4.76.

After 1 mL of hydrochloric acid: pH = 4.76 + lg(9 ÷ 11) ≈ 4.67.

After 7 mL: pH = 4.76 + lg(3 ÷ 17) ≈ 4.01. After 8 mL: pH = 4.76 + lg(2 ÷ 18) ≈ 3.81. All values agree with the readings in the lab.`
      },
      deeper: {
        de: 'Die Gleichung ist eine Näherung: Man setzt ein, was eingewogen wurde, und vernachlässigt, dass die Säure selbst ein wenig protolysiert. Das geht gut, solange beide Partner in viel größerer Konzentration vorliegen als H₃O⁺ und OH⁻. Nach 10 mL Salzsäure wäre c(A⁻) = 0, und der Logarithmus ist nicht definiert. Dann rechnet man wie bei einer reinen schwachen Säure: 20 mmol Essigsäure in 110 mL ergeben pH ≈ 2,75.',
        zh: '这个方程是近似式：代入的是配制时的用量，忽略了酸本身也会有少量质子转移。只要两个伙伴的浓度远大于 H₃O⁺ 和 OH⁻ 的浓度，就很准确。加 10 mL 盐酸后 c(A⁻) 就成了 0，对数没有意义。这时要按单纯的弱酸来算：110 mL 中有 20 mmol 醋酸，pH ≈ 2.75。',
        en: 'The equation is an approximation: you insert what was weighed in and neglect that the acid itself protolyses a little. That works well as long as both partners are far more concentrated than H₃O⁺ and OH⁻. After 10 mL of hydrochloric acid c(A⁻) would be 0, and the logarithm is not defined. Then you calculate as for a pure weak acid: 20 mmol of acetic acid in 110 mL give pH ≈ 2.75.'
      }
    },
    mistakes: [
      {
        claim: { de: '„Ein Puffer hat immer pH 7.“', zh: '“缓冲溶液的 pH 总是 7。”', en: '"A buffer always has pH 7."' },
        fix: { de: 'Der pH-Wert hängt vom pKs der Säure und vom Verhältnis der Partner ab. Der Acetatpuffer im Labor liegt bei 4,76, also deutlich im Sauren.', zh: 'pH 取决于酸的 pKa 和两个伙伴的比值。实验中的醋酸盐缓冲溶液是 4.76，明显呈酸性。', en: 'The pH depends on the pKa of the acid and the ratio of the partners. The acetate buffer in the lab is at 4.76, clearly acidic.' }
      },
      {
        claim: { de: '„Im Puffer ändert sich der pH-Wert gar nicht.“', zh: '“缓冲溶液的 pH 完全不变。”', en: '"In a buffer the pH does not change at all."' },
        fix: { de: 'Er ändert sich, nur wenig: Nach 1 mL Salzsäure fiel er von 4,76 auf 4,67. Und wenn ein Partner aufgebraucht ist, ändert er sich rasch.', zh: '会变，只是很少：加 1 mL 盐酸后从 4.76 降到 4.67。而当某一方用完时，变化就很快。', en: 'It does change, just a little: after 1 mL of hydrochloric acid it fell from 4.76 to 4.67. And once one partner is used up, it changes quickly.' }
      },
      {
        claim: { de: '„Der Puffer neutralisiert alles auf pH 7.“', zh: '“缓冲溶液把一切都中和到 pH 7。”', en: '"The buffer neutralises everything to pH 7."' },
        fix: { de: 'Er hält den pH-Wert in der Nähe seines eigenen Ausgangswerts. Zugegebene H₃O⁺- oder OH⁻-Ionen werden weitgehend umgesetzt, aber die Lösung bleibt hier sauer.', zh: '它是让 pH 保持在自己原来值的附近。加入的 H₃O⁺ 或 OH⁻ 离子大部分被反应掉了，但这里的溶液仍然是酸性的。', en: 'It keeps the pH near its own starting value. Added H₃O⁺ or OH⁻ ions are largely converted, but the solution here stays acidic.' }
      },
      {
        claim: { de: '„Jede Säure und ihr Salz ergeben einen Puffer.“', zh: '“任何酸和它的盐都能组成缓冲溶液。”', en: '"Any acid and its salt make a buffer."' },
        fix: { de: 'Salzsäure und Natriumchlorid ergeben keinen: Das Chlorid-Ion ist eine so schwache Base, dass es praktisch kein H₃O⁺ abfängt. Man braucht eine schwache Säure mit ihrer Base.', zh: '盐酸和氯化钠就不行：氯离子这个碱太弱，实际上接不住 H₃O⁺。需要的是弱酸和它对应的碱。', en: 'Hydrochloric acid and sodium chloride do not: the chloride ion is such a weak base that it catches practically no H₃O⁺. You need a weak acid with its base.' }
      }
    ],
    life: {
      de: `Dein Blut wird bei pH 7,35 bis 7,45 gehalten. Ein wichtiger Puffer dort ist das Paar aus Kohlensäure und Hydrogencarbonat. Er arbeitet mit der Atmung (CO₂ wird abgeatmet) und den Nieren zusammen, die für Nachschub und Ausscheidung sorgen.

Im Labor eicht man pH-Meter mit Pufferlösungen, deren pH-Wert genau bekannt ist. Kalkhaltige Böden und Seen auf Kalkgestein fangen die Säure aus [[saurer_regen|saurem Regen]] viel besser ab als solche auf Granit.

Warum ist Essigsäure nur eine schwache Säure, Salzsäure dagegen eine starke? Darum geht es in der nächsten Lektion „Säurestärke und Molekülbau“.`,
      zh: `你的血液保持在 pH 7.35 到 7.45。其中一个重要的缓冲体系是碳酸和碳酸氢根。它和呼吸（呼出 CO₂）以及肾脏配合工作，由它们负责补充和排出。

实验室里用 pH 值准确已知的缓冲溶液来校准 pH 计。含石灰质的土壤以及石灰岩上的湖泊，比花岗岩上的更能抵御[[saurer_regen]]带来的酸。

为什么醋酸只是弱酸，而盐酸是强酸？下一课“酸性强弱与分子结构”就来讨论这个问题。`,
      en: `Your blood is kept at pH 7.35 to 7.45. An important buffer there is the pair of carbonic acid and hydrogencarbonate. It works together with breathing (CO₂ is breathed out) and the kidneys, which take care of supply and removal.

In the laboratory pH meters are calibrated with buffer solutions whose pH is precisely known. Soils containing lime and lakes on limestone cope with the acid from [[saurer_regen|acid rain]] much better than those on granite.

Why is acetic acid only a weak acid, while hydrochloric acid is a strong one? That is the topic of the next lesson, "Acid strength and molecular structure".`
    },
    quiz: [
      {
        q: { de: 'Ein Acetatpuffer (pKs = 4,76) enthält zehnmal so viel Acetat wie Essigsäure. Welchen pH-Wert hat er ungefähr?', zh: '某醋酸盐缓冲溶液（pKa = 4.76）中醋酸根是醋酸的十倍。它的 pH 大约是多少？', en: 'An acetate buffer (pKa = 4.76) contains ten times as much acetate as acetic acid. What is its pH, roughly?' },
        options: [{ de: '5,76', zh: '5.76', en: '5.76' }, { de: '3,76', zh: '3.76', en: '3.76' }, { de: '4,76', zh: '4.76', en: '4.76' }, { de: '14,76', zh: '14.76', en: '14.76' }],
        answer: 0,
        explain: { de: 'lg 10 = 1, also pH = 4,76 + 1 = 5,76. Mehr Base bedeutet höherer pH-Wert.', zh: 'lg 10 = 1，所以 pH = 4.76 + 1 = 5.76。碱越多，pH 越高。', en: 'lg 10 = 1, so pH = 4.76 + 1 = 5.76. More base means a higher pH.' }
      },
      {
        q: { de: 'In den frischen Laborpuffer (je 10 mmol) kommen 2 mL Salzsäure (1 mol/L). Welche Stoffmengen liegen danach ungefähr vor?', zh: '向实验中刚配好的缓冲溶液（各 10 mmol）中加入 2 mL 盐酸（1 mol/L）。之后两者的物质的量大约是多少？', en: '2 mL of hydrochloric acid (1 mol/L) go into the fresh lab buffer (10 mmol each). Roughly which amounts are present afterwards?' },
        options: [{ de: '8 mmol Acetat und 12 mmol Essigsäure', zh: '醋酸根 8 mmol，醋酸 12 mmol', en: '8 mmol acetate and 12 mmol acetic acid' }, { de: '12 mmol Acetat und 8 mmol Essigsäure', zh: '醋酸根 12 mmol，醋酸 8 mmol', en: '12 mmol acetate and 8 mmol acetic acid' }, { de: '8 mmol Acetat und 10 mmol Essigsäure', zh: '醋酸根 8 mmol，醋酸 10 mmol', en: '8 mmol acetate and 10 mmol acetic acid' }],
        answer: 0,
        explain: { de: '2 mmol H₃O⁺ verwandeln 2 mmol Acetat in Essigsäure. Das eine sinkt, das andere steigt um denselben Betrag.', zh: '2 mmol H₃O⁺ 把 2 mmol 醋酸根变成醋酸。一个减少，另一个增加同样多。', en: '2 mmol of H₃O⁺ turn 2 mmol of acetate into acetic acid. One falls, the other rises by the same amount.' }
      },
      {
        q: { de: 'Zwei Acetatpuffer, je 100 mL: A mit je 0,1 mol/L, B mit je 0,01 mol/L. In beide kommt 1 mL Salzsäure (1 mol/L). Was passiert?', zh: '两种醋酸盐缓冲溶液各 100 mL：A 中两者各 0.1 mol/L，B 中各 0.01 mol/L。各加 1 mL 盐酸（1 mol/L）。会怎样？', en: 'Two acetate buffers of 100 mL each: A with 0.1 mol/L of each partner, B with 0.01 mol/L of each. 1 mL of hydrochloric acid (1 mol/L) goes into both. What happens?' },
        options: [{ de: 'Der pH-Wert von B fällt viel stärker als der von A.', zh: 'B 的 pH 下降得比 A 多得多。', en: 'The pH of B falls much more than that of A.' }, { de: 'Beide ändern sich gleich, weil das Verhältnis am Anfang gleich ist.', zh: '两者变化一样，因为开始时比值相同。', en: 'Both change equally, because the ratio is the same at the start.' }, { de: 'Der pH-Wert von A fällt stärker, weil A mehr Essigsäure enthält.', zh: 'A 的 pH 下降得更多，因为 A 含醋酸更多。', en: 'The pH of A falls more, because A contains more acetic acid.' }],
        answer: 0,
        explain: { de: 'B enthält nur 1 mmol Acetat, das von 1 mmol Säure praktisch ganz verbraucht wird: pH etwa 3,2. A hat 10 mmol und sinkt nur auf 4,67.', zh: 'B 只含 1 mmol 醋酸根，1 mmol 酸几乎把它用光：pH 约为 3.2。A 有 10 mmol，只降到 4.67。', en: 'B contains only 1 mmol of acetate, which 1 mmol of acid uses up practically completely: pH about 3.2. A has 10 mmol and only falls to 4.67.' }
      }
    ],
    ledger: [
      { v: 7.00, calc: () => water(0, 0), note: 'pure water' },
      { v: 4.76, calc: () => buf(0, 0), note: 'fresh buffer / pKa' },
      { v: 2.00, calc: () => water(1, 0), note: 'water, 1 mL HCl' },
      { v: 4.67, calc: () => buf(1, 0), note: 'buffer, 1 mL HCl' },
      { v: 11.99, calc: () => water(1, 2), note: 'water, 1 mL HCl + 2 mL NaOH' },
      { v: 4.85, calc: () => buf(1, 2), note: 'buffer, net 1 mL NaOH' },
      { v: 1.32, calc: () => water(5, 0), note: 'water 5 mL' },
      { v: 4.28, calc: () => buf(5, 0), note: 'buffer 5 mL' },
      { v: 1.18, calc: () => water(7, 0), note: 'water 7 mL' },
      { v: 4.01, calc: () => buf(7, 0), note: 'buffer 7 mL' },
      { v: 1.13, calc: () => water(8, 0), note: 'water 8 mL' },
      { v: 3.81, calc: () => buf(8, 0), note: 'buffer 8 mL' },
      { v: 1.04, calc: () => water(10, 0), note: 'water 10 mL' },
      { v: 2.75, calc: () => buf(10, 0), note: 'buffer 10 mL' },
      { v: 0.0099, calc: () => 1 / 101, note: 'c(H3O+) in water after 1 mL' },
      { v: 5.76, calc: () => pKs + 1, note: 'quiz ratio 10' },
      { v: 3.2, calc: () => solve(101, 1, 1, 2), note: 'dilute buffer after 1 mL HCl' }
    ]
  });
})();
