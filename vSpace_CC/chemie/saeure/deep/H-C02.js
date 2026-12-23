/* H-C02 · Wissen: Neutralisation und Titration / 中和与滴定 / Neutralisation and titration */
Lab.deep({
  id: 'H-C02',
  lead: {
    de: 'Säure und Lauge heben sich gegenseitig auf: Aus ihren reaktiven Teilchen wird Wasser. Diese [[neutralisation]] kann man genau abmessen. Bei einer [[titration]] verrät dir das verbrauchte Volumen der Lauge, **wie konzentriert eine Säure ist**.',
    zh: '酸和碱会互相抵消：它们中起反应的粒子变成了水。这种[[neutralisation]]可以精确地量出来。在[[titration]]中，用掉多少体积的碱，就能告诉你**酸有多浓**。',
    en: 'Acid and base cancel each other out: their reactive particles turn into water. This [[neutralisation]] can be measured precisely. In a [[titration]] the volume of base used tells you **how concentrated an acid is**.'
  },
  seen: {
    de: `Im Kolben waren 20 mL [[salzsaeure]] mit c = 0,1 mol/L und einigen Tropfen Bromthymolblau. Die Lösung war gelb, das pH-Meter zeigte 1,00. Darüber hing die [[buerette]] mit [[natronlauge]], ebenfalls c = 0,1 mol/L. Du hast zuerst geschätzt, wie viel Lauge man braucht, und dann titriert: mit **+ 1 mL**, mit **+ 0,1 mL (Tropfen)** oder mit **Hahn offen**. War die Lösung blau, hattest du die Stelle überfahren und konntest **Neu ansetzen**.

Bei genau 20,0 mL wurde die Lösung grün. Unter dem Versuchstisch entstand dabei die Titrationskurve. Diese Werte zeigt das Modell:

<table><tr><th>V(Natronlauge) in mL</th><th>pH</th><th>Farbe</th></tr><tr><td>0,0</td><td>1,00</td><td>gelb</td></tr><tr><td>10,0</td><td>1,48</td><td>gelb</td></tr><tr><td>19,0</td><td>2,59</td><td>gelb</td></tr><tr><td>19,9</td><td>3,60</td><td>gelb</td></tr><tr><td>20,0</td><td>7,00</td><td>grün</td></tr><tr><td>20,1</td><td>10,40</td><td>blau</td></tr><tr><td>30,0</td><td>12,30</td><td>blau</td></tr></table>

Danach stand im Kolben eine Salzsäure **unbekannter** Konzentration, wieder 20 mL. Diesmal schlug die Farbe schon bei 16,0 mL nach Grün um. Aus diesem Volumen folgt die Konzentration der Säure: 0,08 mol/L.`,
    zh: `烧瓶里有 20 mL c = 0.1 mol/L 的[[salzsaeure]]，还有几滴溴百里酚蓝。溶液是黄色的，pH 计显示 1.00。上方的[[buerette]]里装着[[natronlauge]]，浓度同样是 c = 0.1 mol/L。你先猜了需要多少碱，然后开始滴定：可以用 **+ 1 mL**、**+ 0.1 mL（一滴）**或**打开活塞**。如果溶液变蓝，就说明加过头了，可以点**重新开始**。

正好加到 20.0 mL 时，溶液变成绿色。实验台下方同时画出了滴定曲线。模型显示的数值如下：

<table><tr><th>V（氢氧化钠溶液）/ mL</th><th>pH</th><th>颜色</th></tr><tr><td>0.0</td><td>1.00</td><td>黄</td></tr><tr><td>10.0</td><td>1.48</td><td>黄</td></tr><tr><td>19.0</td><td>2.59</td><td>黄</td></tr><tr><td>19.9</td><td>3.60</td><td>黄</td></tr><tr><td>20.0</td><td>7.00</td><td>绿</td></tr><tr><td>20.1</td><td>10.40</td><td>蓝</td></tr><tr><td>30.0</td><td>12.30</td><td>蓝</td></tr></table>

接着，烧瓶里换成了**浓度未知**的盐酸，同样是 20 mL。这次加到 16.0 mL 时就变成了绿色。由这个体积可以算出酸的浓度：0.08 mol/L。`,
    en: `The flask held 20 mL of [[salzsaeure]] with c = 0.1 mol/L and a few drops of bromothymol blue. The solution was yellow, the pH meter showed 1.00. Above it hung the [[buerette]] with [[natronlauge]], also c = 0.1 mol/L. First you guessed how much base is needed, then you titrated: with **+ 1 mL**, with **+ 0.1 mL (drop)** or with **Tap open**. If the solution was blue, you had gone past the point and could **Start again**.

At exactly 20.0 mL the solution turned green. Below the bench the titration curve appeared. These are the values of the model:

<table><tr><th>V(NaOH solution) in mL</th><th>pH</th><th>Colour</th></tr><tr><td>0.0</td><td>1.00</td><td>yellow</td></tr><tr><td>10.0</td><td>1.48</td><td>yellow</td></tr><tr><td>19.0</td><td>2.59</td><td>yellow</td></tr><tr><td>19.9</td><td>3.60</td><td>yellow</td></tr><tr><td>20.0</td><td>7.00</td><td>green</td></tr><tr><td>20.1</td><td>10.40</td><td>blue</td></tr><tr><td>30.0</td><td>12.30</td><td>blue</td></tr></table>

After that the flask held hydrochloric acid of **unknown** concentration, again 20 mL. This time the colour changed to green already at 16.0 mL. From this volume follows the concentration of the acid: 0.08 mol/L.`
  },
  why: {
    de: `**Wer reagiert mit wem?** Salzsäure enthält [[oxonium|Oxonium-Ionen]] H₃O⁺ und Chlorid-Ionen Cl⁻. Natronlauge enthält Natrium-Ionen Na⁺ und [[hydroxid|Hydroxid-Ionen]] OH⁻. Es reagieren nur H₃O⁺ und OH⁻ miteinander:

H₃O⁺ + OH⁻ → 2 H₂O

Na⁺ und Cl⁻ machen nicht mit, sie bleiben gelöst. Am Ende hast du also eine Kochsalzlösung. Bei der Reaktion wird außerdem Wärme frei.

**Wie beim Tanzkurs:** Jedes OH⁻ braucht genau ein H₃O⁺ als Partner. Solange mehr H₃O⁺ da sind, bleiben welche übrig, und die Lösung ist sauer. Kommen mehr OH⁻ dazu, als Partner da sind, ist die Lösung basisch. Am [[aequivalenzpunkt]] geht die Rechnung genau auf.

**Warum springt der pH-Wert?** Zählen wir die Teilchen als [[stoffmenge]] in Millimol (1 mmol = 0,001 mol). Am Anfang sind in 20 mL Säure 2 mmol H₃O⁺. Nach 19,0 mL Lauge sind noch 0,1 mmol übrig, nach 19,9 mL nur noch 0,01 mmol. Von 19,0 mL bis 19,9 mL sinkt die Zahl der übrigen H₃O⁺ also auf ein Zehntel, und weil sich das Volumen dabei kaum ändert, auch ihre Konzentration. Der [[ph_wert]] zählt aber Zehnerstufen: Jedes Mal, wenn die Konzentration auf ein Zehntel fällt, steigt er um 1.

Weiter vorn braucht man für eine solche Stufe viele Milliliter. Kurz vor dem Äquivalenzpunkt genügen wenige Tropfen. Der letzte Tropfen räumt den Rest weg und bringt den pH-Wert auf 7, der nächste liefert schon OH⁻ im Überschuss. So steigt er zwischen 19,9 mL und 20,1 mL von 3,60 auf 10,40.

**Was macht der Indikator?** Bromthymolblau wechselt seine Farbe zwischen pH 6,0 und pH 7,6. Dieser Bereich ist in der Kurve als Streifen hinterlegt. Er liegt mitten im Sprung. Deshalb zeigt der Farbumschlag den Äquivalenzpunkt sehr genau an. Der [[indikator]] selbst ist nur in winziger Menge da und verfälscht das Ergebnis praktisch nicht.`,
    zh: `**谁和谁反应？** 盐酸里有[[oxonium]] H₃O⁺ 和氯离子 Cl⁻。氢氧化钠溶液里有钠离子 Na⁺ 和[[hydroxid]] OH⁻。只有 H₃O⁺ 和 OH⁻ 互相反应：

H₃O⁺ + OH⁻ → 2 H₂O

Na⁺ 和 Cl⁻ 不参加反应，仍然溶在水里。所以最后得到的是食盐水。反应时还会放出热量。

**就像舞蹈课配对：** 每个 OH⁻ 正好需要一个 H₃O⁺ 做舞伴。只要 H₃O⁺ 更多，就会有剩下的，溶液呈酸性。如果加进来的 OH⁻ 比舞伴还多，溶液就呈碱性。在[[aequivalenzpunkt]]，两边刚好配完。

**为什么 pH 会突跃？** 我们用[[stoffmenge]]来数粒子，单位用毫摩尔（1 mmol = 0.001 mol）。一开始，20 mL 酸里有 2 mmol H₃O⁺。加了 19.0 mL 碱后还剩 0.1 mmol，加到 19.9 mL 时只剩 0.01 mmol。也就是说，从 19.0 mL 到 19.9 mL，剩下的 H₃O⁺ 减少到十分之一；由于总体积几乎不变，它的浓度也约降到十分之一。而[[ph_wert]]数的是“十倍”的台阶：浓度每降到十分之一，pH 就升高 1。

在前面，要跨过这样一级需要好多毫升；快到化学计量点时，几滴就够了。最后一滴把剩下的清除掉，使 pH 达到 7，再下一滴就已经带来多余的 OH⁻。所以在 19.9 mL 到 20.1 mL 之间，pH 从 3.60 升到 10.40。

**指示剂起什么作用？** 溴百里酚蓝在 pH 6.0 到 7.6 之间变色。曲线图里用一条色带标出了这个范围。它正好位于突跃的中间，所以颜色变化能很准确地指示化学计量点。[[indikator]]本身的量极少，对结果几乎没有影响。`,
    en: `**Who reacts with whom?** Hydrochloric acid contains [[oxonium|hydronium ions]] H₃O⁺ and chloride ions Cl⁻. Sodium hydroxide solution contains sodium ions Na⁺ and [[hydroxid|hydroxide ions]] OH⁻. Only H₃O⁺ and OH⁻ react with each other:

H₃O⁺ + OH⁻ → 2 H₂O

Na⁺ and Cl⁻ take no part, they stay dissolved. So at the end you have a solution of table salt. The reaction also releases heat.

**Like a dance class:** each OH⁻ needs exactly one H₃O⁺ as a partner. As long as there are more H₃O⁺, some are left over and the solution is acidic. If more OH⁻ arrive than there are partners, the solution is basic. At the [[aequivalenzpunkt]] it works out exactly.

**Why does the pH jump?** Let us count the particles as [[stoffmenge]] in millimoles (1 mmol = 0.001 mol). At the start the 20 mL of acid hold 2 mmol of H₃O⁺. After 19.0 mL of base 0.1 mmol are left, after 19.9 mL only 0.01 mmol. So from 19.0 mL to 19.9 mL the number of remaining H₃O⁺ falls to a tenth, and since the volume hardly changes, so does their concentration. The [[ph_wert]], however, counts steps of ten: each time the concentration falls to a tenth, it rises by 1.

Early on you need many millilitres for such a step. Shortly before the equivalence point a few drops are enough. The last drop clears away the rest and brings the pH to 7, the next one already supplies surplus OH⁻. So between 19.9 mL and 20.1 mL it rises from 3.60 to 10.40.

**What does the indicator do?** Bromothymol blue changes colour between pH 6.0 and pH 7.6. This range is marked as a band in the curve. It lies in the middle of the jump. That is why the colour change shows the equivalence point very accurately. The [[indikator]] itself is present only in a tiny amount and practically does not distort the result.`
  },
  formula: {
    intro: {
      de: 'Die [[konzentration_chem]] c sagt, wie viel Mol eines Stoffes in einem Liter Lösung sind. Also ist die Stoffmenge n = c · V. Am Äquivalenzpunkt sind n(H₃O⁺) der Säure und n(OH⁻) der Lauge gleich. Die Gleichung unten gilt, wenn jedes Säureteilchen ein H₃O⁺ und jede Formeleinheit der Lauge ein OH⁻ liefert, wie bei Salzsäure und Natronlauge.',
      zh: '[[konzentration_chem]] c 表示每升溶液里有多少摩尔某种物质。所以物质的量 n = c · V。在化学计量点，酸提供的 n(H₃O⁺) 和碱提供的 n(OH⁻) 相等。下面的等式适用于：酸的每个粒子给出一个 H₃O⁺，碱的每个化学式单元给出一个 OH⁻，例如盐酸和氢氧化钠溶液。',
      en: 'The [[konzentration_chem]] c says how many moles of a substance are in one litre of solution. So the amount of substance is n = c · V. At the equivalence point n(H₃O⁺) of the acid and n(OH⁻) of the base are equal. The equation below holds if each acid particle gives one H₃O⁺ and each formula unit of the base one OH⁻, as with hydrochloric acid and sodium hydroxide solution.'
    },
    eq: { de: 'c(S) · V(S) = c(L) · V(L)    c(S) = c(L) · V(L) : V(S)', zh: 'c(S) · V(S) = c(L) · V(L)    c(S) = c(L) · V(L) ÷ V(S)', en: 'c(S) · V(S) = c(L) · V(L)    c(S) = c(L) · V(L) ÷ V(S)' },
    read: {
      de: 'Konzentration mal Volumen der Säure ist gleich Konzentration mal Volumen der Lauge. Nach c(S) aufgelöst: c der Lauge mal V der Lauge, geteilt durch V der Säure.',
      zh: '酸的浓度乘体积，等于碱的浓度乘体积。解出 c(S)：碱的浓度乘碱的体积，再除以酸的体积。',
      en: 'Concentration times volume of the acid equals concentration times volume of the base. Solved for c(S): c of the base times V of the base, divided by V of the acid.'
    },
    symbols: [
      ['c(S)', { de: 'Konzentration der Säure in mol/L', zh: '酸的浓度，单位 mol/L', en: 'concentration of the acid in mol/L' }],
      ['V(S)', { de: 'Volumen der Säure im Kolben in mL', zh: '烧瓶中酸的体积，单位 mL', en: 'volume of the acid in the flask in mL' }],
      ['c(L)', { de: 'bekannte Konzentration der Lauge in mol/L', zh: '碱的已知浓度，单位 mol/L', en: 'known concentration of the base in mol/L' }],
      ['V(L)', { de: 'bis zum Äquivalenzpunkt verbrauchtes Volumen der Lauge in mL', zh: '到化学计量点所用碱的体积，单位 mL', en: 'volume of base used up to the equivalence point in mL' }]
    ],
    example: {
      de: `Unbekannte Säure: V(S) = 20 mL, c(L) = 0,1 mol/L, Umschlag bei V(L) = 16,0 mL.

c(S) = 0,1 mol/L · 16,0 mL : 20 mL = **0,08 mol/L**

Die Milliliter kürzen sich weg, deshalb musst du nicht in Liter umrechnen, solange beide Volumen dieselbe Einheit haben. Kontrolle: Die unbekannte Säure brauchte weniger Lauge als die erste (16,0 mL statt 20,0 mL), also ist sie auch verdünnter.`,
      zh: `未知的酸：V(S) = 20 mL，c(L) = 0.1 mol/L，在 V(L) = 16.0 mL 时变色。

c(S) = 0.1 mol/L × 16.0 mL ÷ 20 mL = **0.08 mol/L**

毫升可以约掉，所以只要两个体积用同样的单位，就不必换算成升。检验：未知的酸比第一份酸用的碱少（16.0 mL 而不是 20.0 mL），所以它也更稀。`,
      en: `Unknown acid: V(S) = 20 mL, c(L) = 0.1 mol/L, colour change at V(L) = 16.0 mL.

c(S) = 0.1 mol/L · 16.0 mL ÷ 20 mL = **0.08 mol/L**

The millilitres cancel, so you need not convert to litres as long as both volumes have the same unit. Check: the unknown acid needed less base than the first one (16.0 mL instead of 20.0 mL), so it is also more dilute.`
    },
    deeper: {
      de: 'Schwefelsäure H₂SO₄ kann pro Teilchen zwei Protonen abgeben. Dann gilt n(OH⁻) = 2 · n(H₂SO₄) und die Formel bekommt den Faktor 2: 10 mL Schwefelsäure mit c = 0,1 mol/L brauchen 20 mL Natronlauge mit c = 0,1 mol/L.',
      zh: '硫酸 H₂SO₄ 的每个粒子能给出两个质子。这时 n(OH⁻) = 2 · n(H₂SO₄)，公式里要多一个因数 2：10 mL c = 0.1 mol/L 的硫酸需要 20 mL c = 0.1 mol/L 的氢氧化钠溶液。',
      en: 'Sulfuric acid H₂SO₄ can give away two protons per particle. Then n(OH⁻) = 2 · n(H₂SO₄) and the formula gets a factor of 2: 10 mL of sulfuric acid with c = 0.1 mol/L need 20 mL of sodium hydroxide solution with c = 0.1 mol/L.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der pH-Wert steigt bei jedem Milliliter Lauge gleich stark.“', zh: '“每加一毫升碱，pH 升高得一样多。”', en: '"The pH rises by the same amount with every millilitre of base."' },
      fix: {
        de: 'Die ersten 10 mL heben den pH-Wert nur von 1,00 auf 1,48. Zwischen 19,9 mL und 20,1 mL, also mit nur 0,2 mL, springt er von 3,60 auf 10,40. Die Kurve ist lange flach und dann sehr steil.',
        zh: '前 10 mL 只让 pH 从 1.00 升到 1.48。而在 19.9 mL 到 20.1 mL 之间，仅仅 0.2 mL，它就从 3.60 跃到 10.40。曲线先是长时间平缓，然后非常陡。',
        en: 'The first 10 mL lift the pH only from 1.00 to 1.48. Between 19.9 mL and 20.1 mL, with just 0.2 mL, it jumps from 3.60 to 10.40. The curve is flat for a long time and then very steep.'
      }
    },
    {
      claim: { de: '„Am Äquivalenzpunkt ist der pH-Wert immer 7.“', zh: '“化学计量点的 pH 总是 7。”', en: '"At the equivalence point the pH is always 7."' },
      fix: {
        de: 'Das gilt für eine starke Säure mit einer starken Lauge wie hier (25 °C). Titriert man die schwache Essigsäure mit Natronlauge, ist die Lösung am Äquivalenzpunkt leicht basisch, weil die Acetat-Ionen mit Wasser ein wenig OH⁻ bilden.',
        zh: '这适用于像本实验这样强酸和强碱的滴定（25 °C）。如果用氢氧化钠溶液滴定弱酸醋酸，在化学计量点溶液呈弱碱性，因为醋酸根离子会与水生成少量 OH⁻。',
        en: 'This holds for a strong acid with a strong base as here (25 °C). If you titrate the weak acetic acid with sodium hydroxide solution, the solution is slightly basic at the equivalence point, because the acetate ions form a little OH⁻ with water.'
      }
    },
    {
      claim: { de: '„Nach der Neutralisation ist nur noch reines Wasser im Kolben.“', zh: '“中和以后烧瓶里只剩纯水。”', en: '"After neutralisation there is only pure water in the flask."' },
      fix: {
        de: 'Die Na⁺- und Cl⁻-Ionen sind noch da. Die Lösung ist zwar neutral, aber eine Kochsalzlösung. Verdampft man das Wasser, bleibt Kochsalz zurück (dazu der wenige Farbstoff des Indikators).',
        zh: 'Na⁺ 和 Cl⁻ 离子还在。溶液虽然是中性的，但它是食盐水。把水蒸发掉，会剩下食盐（还有极少量的指示剂色素）。',
        en: 'The Na⁺ and Cl⁻ ions are still there. The solution is neutral, but it is a salt solution. If you evaporate the water, table salt remains (plus the little dye of the indicator).'
      }
    },
    {
      claim: { de: '„Zum Neutralisieren braucht man immer gleich viel Lauge wie Säure.“', zh: '“中和时碱的体积总是和酸的体积一样。”', en: '"To neutralise you always need the same volume of base as of acid."' },
      fix: {
        de: 'Gleiche Volumen braucht man nur, wenn die Konzentrationen passen, wie beim ersten Versuch mit zweimal 0,1 mol/L. Die unbekannte Säure war verdünnter, und 16,0 mL Lauge genügten für 20 mL Säure.',
        zh: '只有浓度匹配时体积才相同，比如第一次实验中两者都是 0.1 mol/L。未知的酸更稀，20 mL 酸只用了 16.0 mL 碱。',
        en: 'Equal volumes are needed only when the concentrations match, as in the first experiment with 0.1 mol/L twice. The unknown acid was more dilute, and 16.0 mL of base were enough for 20 mL of acid.'
      }
    }
  ],
  life: {
    de: `**Lebensmittelprüfung:** Wie viel Säure in Essig, Wein oder Fruchtsaft steckt, wird im Labor oft durch Titration mit Natronlauge bestimmt. Oft übernehmen das automatische Titriergeräte.

**Magen:** Manche Medikamente gegen Sodbrennen, die sogenannten Antazida, neutralisieren einen Teil der Magensäure.

**Umwelt:** Saure oder basische Abwässer aus Betrieben werden neutralisiert, bevor sie abgeleitet werden. Dabei misst man laufend den pH-Wert.

In der nächsten Lektion geht es um „Kalk und Säure: Entkalken“.`,
    zh: `**食品检验：** 醋、葡萄酒或果汁里含多少酸，实验室常常用氢氧化钠溶液滴定来测定。这项工作常常由自动滴定仪完成。

**胃：** 有些治疗胃灼热的药物（抗酸药）可以中和一部分胃酸。

**环境：** 工厂排出的酸性或碱性废水，要先中和再排放，过程中会持续测量 pH 值。

下一课是“石灰石与酸：除水垢”。`,
    en: `**Food testing:** how much acid vinegar, wine or fruit juice contains is often determined in the lab by titration with sodium hydroxide solution. Often automatic titrators do this job.

**Stomach:** some medicines against heartburn, the so-called antacids, neutralise part of the stomach acid.

**Environment:** acidic or basic waste water from factories is neutralised before it is discharged. The pH is measured continuously while doing so.

The next lesson is "Lime and acid: descaling".`
  },
  quiz: [
    {
      q: { de: '20 mL Salzsäure mit c = 0,05 mol/L werden mit Natronlauge mit c = 0,1 mol/L titriert. Bei welchem Volumen liegt der Äquivalenzpunkt?', zh: '用 c = 0.1 mol/L 的氢氧化钠溶液滴定 20 mL c = 0.05 mol/L 的盐酸。化学计量点在多少体积处？', en: '20 mL of hydrochloric acid with c = 0.05 mol/L are titrated with sodium hydroxide solution with c = 0.1 mol/L. At what volume is the equivalence point?' },
      options: [
        { de: '10 mL', zh: '10 mL', en: '10 mL' },
        { de: '20 mL', zh: '20 mL', en: '20 mL' },
        { de: '40 mL', zh: '40 mL', en: '40 mL' }
      ],
      answer: 0,
      explain: { de: 'V(L) = c(S) · V(S) : c(L) = 0,05 · 20 mL : 0,1 = 10 mL. Die Säure ist nur halb so konzentriert wie die Lauge, also genügt das halbe Volumen.', zh: 'V(L) = c(S) · V(S) ÷ c(L) = 0.05 × 20 mL ÷ 0.1 = 10 mL。酸的浓度只有碱的一半，所以一半体积就够了。', en: 'V(L) = c(S) · V(S) ÷ c(L) = 0.05 · 20 mL ÷ 0.1 = 10 mL. The acid is only half as concentrated as the base, so half the volume is enough.' }
    },
    {
      q: { de: 'Im ersten Versuch (20 mL Salzsäure und Natronlauge, beide 0,1 mol/L, Bromthymolblau) sind 15 mL Lauge zugegeben. Was gilt?', zh: '在第一个实验中（20 mL 盐酸和氢氧化钠溶液，浓度都是 0.1 mol/L，溴百里酚蓝作指示剂），已加入 15 mL 碱。哪种说法正确？', en: 'In the first experiment (20 mL of hydrochloric acid and sodium hydroxide solution, both 0.1 mol/L, bromothymol blue) 15 mL of base have been added. What is true?' },
      options: [
        { de: 'Die Lösung ist gelb, es sind noch H₃O⁺ übrig.', zh: '溶液是黄色的，还有剩余的 H₃O⁺。', en: 'The solution is yellow, some H₃O⁺ are left.' },
        { de: 'Die Lösung ist grün, sie ist schon neutral.', zh: '溶液是绿色的，已经呈中性。', en: 'The solution is green, it is already neutral.' },
        { de: 'Die Lösung ist blau, es sind OH⁻ im Überschuss.', zh: '溶液是蓝色的，OH⁻ 过量。', en: 'The solution is blue, there is a surplus of OH⁻.' }
      ],
      answer: 0,
      explain: { de: 'Für die Neutralisation braucht man 20 mL. Bei 15 mL ist noch ein Viertel der H₃O⁺ übrig, die Lösung ist sauer und gelb.', zh: '中和需要 20 mL。加到 15 mL 时还剩四分之一的 H₃O⁺，溶液呈酸性，显黄色。', en: 'Neutralisation needs 20 mL. At 15 mL a quarter of the H₃O⁺ is still left, the solution is acidic and yellow.' }
    },
    {
      q: { de: 'Welche Ionen aus Säure und Lauge bleiben bei der Titration von Salzsäure mit Natronlauge unverändert in der Lösung?', zh: '用氢氧化钠溶液滴定盐酸时，来自酸和碱的哪些离子在溶液中保持不变？', en: 'When hydrochloric acid is titrated with sodium hydroxide solution, which ions from the acid and the base stay unchanged in the solution?' },
      options: [
        { de: 'Na⁺ und Cl⁻', zh: 'Na⁺ 和 Cl⁻', en: 'Na⁺ and Cl⁻' },
        { de: 'H₃O⁺ und OH⁻', zh: 'H₃O⁺ 和 OH⁻', en: 'H₃O⁺ and OH⁻' },
        { de: 'H₃O⁺ und Na⁺', zh: 'H₃O⁺ 和 Na⁺', en: 'H₃O⁺ and Na⁺' }
      ],
      answer: 0,
      explain: { de: 'H₃O⁺ und OH⁻ reagieren zu Wasser. Na⁺ und Cl⁻ reagieren nicht und bleiben als gelöstes Kochsalz zurück.', zh: 'H₃O⁺ 和 OH⁻ 反应生成水。Na⁺ 和 Cl⁻ 不反应，以溶解的食盐形式留下。', en: 'H₃O⁺ and OH⁻ react to water. Na⁺ and Cl⁻ do not react and remain as dissolved salt.' }
    }
  ],
  ledger: [
    { v: 0.1, calc: () => 0.1, note: 'c of acid and base (given)' },
    { v: 1.00, calc: () => -Math.log10(0.1), note: 'pH at 0 mL' },
    { v: 1.48, calc: () => -Math.log10((2 - 1) / 30), note: 'pH at 10 mL' },
    { v: 2.59, calc: () => -Math.log10((2 - 1.9) / 39), note: 'pH at 19 mL' },
    { v: 3.60, calc: () => -Math.log10((2 - 1.99) / 39.9), note: 'pH at 19.9 mL' },
    { v: 7.00, calc: () => 7, note: 'pH at 20 mL' },
    { v: 10.40, calc: () => 14 + Math.log10((2.01 - 2) / 40.1), note: 'pH at 20.1 mL' },
    { v: 12.30, calc: () => 14 + Math.log10((3 - 2) / 50), note: 'pH at 30 mL' },
    { v: 20.0, calc: () => 0.1 * 20 / 0.1, note: 'equivalence volume' },
    { v: 16.0, calc: () => 0.08 * 20 / 0.1, note: 'equivalence volume, unknown acid' },
    { v: 0.08, calc: () => 0.1 * 16 / 20, note: 'c of unknown acid' },
    { v: 2, calc: () => 0.1 * 20, note: 'mmol H3O+ at start' },
    { v: 0.1, calc: () => 2 - 0.1 * 19, note: 'mmol left at 19 mL' },
    { v: 0.01, calc: () => 2 - 0.1 * 19.9, note: 'mmol left at 19.9 mL' },
    { v: 0.2, calc: () => 20.1 - 19.9, note: 'volume of the jump' },
    { v: 19, calc: () => 19, note: 'volume added, table' },
    { v: 19.9, calc: () => 20 - 0.1, note: 'one drop before equivalence' },
    { v: 20.1, calc: () => 20 + 0.1, note: 'one drop after equivalence' },
    { v: 30, calc: () => 30, note: 'end volume of the curve task' },
    { v: 6.0, calc: () => 6.0, note: 'bromothymol blue lower limit' },
    { v: 7.6, calc: () => 7.6, note: 'bromothymol blue upper limit' },
    { v: 10, calc: () => 0.05 * 20 / 0.1, note: 'quiz 1 volume' }
  ]
});
