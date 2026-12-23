/* R-D04 · Wissen: Das Löslichkeitsprodukt / 溶度积 / The solubility product */
Lab.deep({
  id: 'R-D04',
  lead: {
    de: 'Auch ein „unlösliches“ Salz löst sich ein wenig. In der gesättigten Lösung über dem Feststoff hat das Produkt der Ionenkonzentrationen bei fester Temperatur einen festen Wert: das [[loeslichkeitsprodukt]] K<sub>L</sub>. Damit kannst du vorhersagen, **wie viel** sich löst und **ob** etwas ausfällt.',
    zh: '“不溶”的盐其实也会溶解一点点。在固体上方的饱和溶液中，离子浓度的乘积在温度一定时是一个定值：[[loeslichkeitsprodukt]] K<sub>L</sub>。利用它可以预测能溶解**多少**，以及**是否**会有沉淀。',
    en: 'Even an “insoluble” salt dissolves a little. In the saturated solution above the solid, the product of the ion concentrations has a fixed value at a fixed temperature: the [[loeslichkeitsprodukt]] K<sub>L</sub>. With it you can predict **how much** dissolves and **whether** something precipitates.'
  },
  seen: {
    de: `Im Becherglas war 1 L Wasser bei 25 °C. Du hast Silberchlorid in Portionen von 1 mg zugegeben. Die Anzeige unter dem Bild nannte, was gelöst ist und was als Bodenkörper liegen bleibt:

<table><tr><th>Zustand</th><th>gelöst</th><th>Bodenkörper</th><th>c(Ag⁺)</th><th>c(Cl⁻)</th></tr><tr><td>1 mg AgCl</td><td>1,00 mg</td><td>0,00 mg</td><td>7,0 · 10⁻⁶ mol/L</td><td>7,0 · 10⁻⁶ mol/L</td></tr><tr><td>2 mg AgCl</td><td>1,92 mg</td><td>0,08 mg</td><td>1,3 · 10⁻⁵ mol/L</td><td>1,3 · 10⁻⁵ mol/L</td></tr><tr><td>+ 0,01 mol NaCl</td><td>0,00 mg</td><td>2,00 mg</td><td>1,8 · 10⁻⁸ mol/L</td><td>0,010 mol/L</td></tr></table>

Beim ersten Milligramm löste sich alles. Beim zweiten blieb ein kleiner weißer Rest am Boden: Die Lösung war [[gesaettigt|gesättigt]], und der Punkt im Diagramm lag auf der K<sub>L</sub>-Linie.

Dann kam das Kochsalz. Der Haufen am Boden wurde größer, und die grauen Ag⁺-Kugeln verschwanden bis auf eine. Grüne Cl⁻-Kugeln und violette Na⁺-Kugeln gab es dagegen viele. Die Zahl der Kugeln ist logarithmisch dargestellt: Eine Kugel weniger heißt nicht „ein Ion weniger“.

Im Modus „Mischen“ hast du c(Ag⁺) und c(Cl⁻) direkt nach dem Mischen gewählt, jeweils 10⁻⁶, 10⁻⁵ oder 10⁻⁴ mol/L. Bei 10⁻⁴ und 10⁻⁶ meldete die Anzeige Q = 1,0 · 10⁻¹⁰ mol²/L²: **kein Niederschlag**. Bei 10⁻⁴ und 10⁻⁵ ist Q = 1,0 · 10⁻⁹ mol²/L²: **Niederschlag**.`,
    zh: `烧杯里是 25 °C 的 1 L 水。你每次加入 1 mg 氯化银。图下方的读数给出溶解了多少、还有多少固体留在杯底：

<table><tr><th>状态</th><th>已溶解</th><th>固体</th><th>c(Ag⁺)</th><th>c(Cl⁻)</th></tr><tr><td>1 mg AgCl</td><td>1.00 mg</td><td>0.00 mg</td><td>7.0 · 10⁻⁶ mol/L</td><td>7.0 · 10⁻⁶ mol/L</td></tr><tr><td>2 mg AgCl</td><td>1.92 mg</td><td>0.08 mg</td><td>1.3 · 10⁻⁵ mol/L</td><td>1.3 · 10⁻⁵ mol/L</td></tr><tr><td>+ 0.01 mol NaCl</td><td>0.00 mg</td><td>2.00 mg</td><td>1.8 · 10⁻⁸ mol/L</td><td>0.010 mol/L</td></tr></table>

第一次加入的 1 mg 全部溶解了。加入第二个 1 mg 后，杯底留下了一点白色固体：溶液已经[[gesaettigt]]，图中的点落在 K<sub>L</sub> 线上。

接着加入食盐。杯底的固体堆变大了，灰色的 Ag⁺ 小球只剩一个，绿色的 Cl⁻ 小球和紫色的 Na⁺ 小球却很多。小球的数目是按对数比例表示的：少一个小球并不表示“少一个离子”。

在“混合”模式中，你选择刚混合后的 c(Ag⁺) 和 c(Cl⁻)，每个可取 10⁻⁶、10⁻⁵ 或 10⁻⁴ mol/L。取 10⁻⁴ 和 10⁻⁶ 时读数为 Q = 1.0 · 10⁻¹⁰ mol²/L²：**无沉淀**。取 10⁻⁴ 和 10⁻⁵ 时 Q = 1.0 · 10⁻⁹ mol²/L²：**产生沉淀**。`,
    en: `The beaker held 1 L of water at 25 °C. You added silver chloride in portions of 1 mg. The readout below the picture said how much was dissolved and how much stayed as solid:

<table><tr><th>state</th><th>dissolved</th><th>solid</th><th>c(Ag⁺)</th><th>c(Cl⁻)</th></tr><tr><td>1 mg AgCl</td><td>1.00 mg</td><td>0.00 mg</td><td>7.0 · 10⁻⁶ mol/L</td><td>7.0 · 10⁻⁶ mol/L</td></tr><tr><td>2 mg AgCl</td><td>1.92 mg</td><td>0.08 mg</td><td>1.3 · 10⁻⁵ mol/L</td><td>1.3 · 10⁻⁵ mol/L</td></tr><tr><td>+ 0.01 mol NaCl</td><td>0.00 mg</td><td>2.00 mg</td><td>1.8 · 10⁻⁸ mol/L</td><td>0.010 mol/L</td></tr></table>

The first milligram dissolved completely. With the second, a small white rest stayed at the bottom: the solution was [[gesaettigt|saturated]], and the point in the chart lay on the K<sub>L</sub> line.

Then came the table salt. The heap at the bottom grew, and the grey Ag⁺ spheres disappeared except for one. Green Cl⁻ spheres and violet Na⁺ spheres, however, were plentiful. The number of spheres is shown on a log scale: one sphere less does not mean “one ion less”.

In “mix” mode you chose c(Ag⁺) and c(Cl⁻) right after mixing, each 10⁻⁶, 10⁻⁵ or 10⁻⁴ mol/L. At 10⁻⁴ and 10⁻⁶ the readout showed Q = 1.0 · 10⁻¹⁰ mol²/L²: **no precipitate**. At 10⁻⁴ and 10⁻⁵, in contrast, it is Q = 1.0 · 10⁻⁹ mol²/L²: **precipitate**.`
  },
  why: {
    de: `An der Oberfläche der Kristalle passieren ständig zwei Dinge: Ionen lösen sich ab, und gelöste Ionen lagern sich wieder an. Je mehr Ionen in der Lösung sind, desto öfter trifft eines auf den Kristall. Sind beide Vorgänge gleich schnell, ändert sich nichts mehr. Das ist ein dynamisches [[gleichgewicht_chem|chemisches Gleichgewicht]].

Wie bei einer Drehtür: Ständig gehen Leute hinein und hinaus, aber die Zahl im Raum bleibt gleich.

Für AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) liefert das [[massenwirkungsgesetz|Massenwirkungsgesetz]] zunächst K = c(Ag⁺) · c(Cl⁻) / c(AgCl). Die „Konzentration“ des reinen Feststoffs ist immer gleich; man zieht sie in die Konstante hinein. Übrig bleibt K<sub>L</sub> = c(Ag⁺) · c(Cl⁻). Ob ein Krümel oder ein großer Haufen am Boden liegt, spielt deshalb keine Rolle: Eine größere Oberfläche beschleunigt Lösen **und** Anlagern.

**Gleichioniger Zusatz.** Kochsalz liefert viele Cl⁻-Ionen. Nun treffen Ag⁺-Ionen viel öfter auf ein Cl⁻, das Anlagern überwiegt, und AgCl fällt aus. Das geht so lange, bis das Produkt wieder K<sub>L</sub> ist. Weil c(Cl⁻) jetzt etwa 750-mal so groß ist, muss c(Ag⁺) etwa 750-mal kleiner sein. Das entspricht dem [[le_chatelier|Prinzip von Le Chatelier]]: Die Lösung weicht der Zugabe von Cl⁻ aus, indem sie Cl⁻ verbraucht.

**Ionenprodukt Q.** Q berechnet man genauso wie K<sub>L</sub>, aber mit den momentanen Konzentrationen. Ist Q größer als K<sub>L</sub>, ist die Lösung übersättigt, und so viel fällt aus, bis Q = K<sub>L</sub> ist. Ist Q kleiner, bleibt alles gelöst, und vorhandener Feststoff würde sich weiter auflösen. Im Diagramm heißt das: oberhalb der Linie Fällung, unterhalb alles gelöst.`,
    zh: `在晶体表面不停地发生两件事：离子脱离晶体进入溶液，溶液中的离子又重新附着上去。溶液中的离子越多，撞到晶体上的机会就越多。当两个过程一样快时，宏观上就不再变化。这是动态的[[gleichgewicht_chem]]。

就像旋转门：人不停地进进出出，屋里的人数却保持不变。

对于 AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)，[[massenwirkungsgesetz]]首先给出 K = c(Ag⁺) · c(Cl⁻) / c(AgCl)。纯固体的“浓度”总是一样的，可以并入常数，剩下的就是 K<sub>L</sub> = c(Ag⁺) · c(Cl⁻)。所以杯底是一小粒还是一大堆固体都没有关系：表面积变大，溶解**和**附着同时加快。

**同离子效应。** 食盐提供大量 Cl⁻。现在 Ag⁺ 遇到 Cl⁻ 的机会多得多，附着占了上风，AgCl 沉淀出来，直到乘积重新等于 K<sub>L</sub>。由于 c(Cl⁻) 现在大约是原来的 750 倍，c(Ag⁺) 就必须缩小约 750 倍。这符合[[le_chatelier]]：加入了 Cl⁻，体系就通过消耗 Cl⁻ 来减弱这一改变。

**离子积 Q。** Q 的算法与 K<sub>L</sub> 相同，但用的是此刻的浓度。Q 大于 K<sub>L</sub> 时，溶液过饱和，会一直沉淀到 Q = K<sub>L</sub>。Q 较小时全部保持溶解，如果杯中有固体，它还会继续溶解。在图中就是：线的上方沉淀，下方全部溶解。`,
    en: `Two things happen all the time at the surface of the crystals: ions come off, and dissolved ions settle back on. The more ions are in the solution, the more often one hits the crystal. When both processes are equally fast, nothing changes any more. This is a dynamic [[gleichgewicht_chem|chemical equilibrium]].

It is like a revolving door: people keep going in and out, but the number in the room stays the same.

For AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) the [[massenwirkungsgesetz|law of mass action]] first gives K = c(Ag⁺) · c(Cl⁻) / c(AgCl). The “concentration” of the pure solid is always the same, so it is absorbed into the constant. What remains is K<sub>L</sub> = c(Ag⁺) · c(Cl⁻). So it does not matter whether a crumb or a big heap lies at the bottom: a larger surface speeds up dissolving **and** settling.

**Common-ion effect.** Table salt supplies many Cl⁻ ions. Now Ag⁺ ions meet a Cl⁻ far more often, settling wins, and AgCl precipitates. This goes on until the product is K<sub>L</sub> again. Because c(Cl⁻) is now about 750 times as large, c(Ag⁺) has to be about 750 times smaller. This matches [[le_chatelier|Le Chatelier's principle]]: the system counteracts the added Cl⁻ by using up Cl⁻.

**Ion product Q.** You calculate Q just like K<sub>L</sub>, but with the momentary concentrations. If Q is larger than K<sub>L</sub>, the solution is supersaturated, and enough precipitates until Q = K<sub>L</sub>. If Q is smaller, everything stays dissolved, and any solid present would dissolve further. In the chart: precipitation above the line, all dissolved below.`
  },
  formula: {
    intro: {
      de: 'Für ein Salz, das in ein Kation und ein Anion zerfällt, ist K<sub>L</sub> ein einfaches Produkt. Allgemein gilt für AₘBₙ(s) ⇌ m Aⁿ⁺ + n Bᵐ⁻: K<sub>L</sub> = cᵐ(Aⁿ⁺) · cⁿ(Bᵐ⁻). Die Koeffizienten werden zu Exponenten.',
      zh: '对于解离成一种阳离子和一种阴离子（各一个）的盐，K<sub>L</sub> 就是一个简单的乘积。一般地，对 AₘBₙ(s) ⇌ m Aⁿ⁺ + n Bᵐ⁻ 有：K<sub>L</sub> = cᵐ(Aⁿ⁺) · cⁿ(Bᵐ⁻)。化学计量数变成指数。',
      en: 'For a salt that splits into one cation and one anion, K<sub>L</sub> is a simple product. In general, for AₘBₙ(s) ⇌ m Aⁿ⁺ + n Bᵐ⁻: K<sub>L</sub> = cᵐ(Aⁿ⁺) · cⁿ(Bᵐ⁻). The coefficients become exponents.'
    },
    eq: { de: 'Kₗ = c(Ag⁺) · c(Cl⁻)    s = √Kₗ (reines Wasser)', zh: 'Kₗ = c(Ag⁺) · c(Cl⁻)    s = √Kₗ（纯水）', en: 'Kₗ = c(Ag⁺) · c(Cl⁻)    s = √Kₗ (pure water)' },
    read: {
      de: 'K L ist gleich Konzentration der Silberionen mal Konzentration der Chloridionen. In reinem Wasser ist die molare Löslichkeit s die Wurzel aus K L.',
      zh: 'K L 等于银离子浓度乘以氯离子浓度。在纯水中，摩尔溶解度 s 等于 K L 的平方根。',
      en: 'K L equals the concentration of silver ions times the concentration of chloride ions. In pure water the molar solubility s is the square root of K L.'
    },
    symbols: [
      ['Kₗ', { de: 'Löslichkeitsprodukt, für AgCl bei 25 °C: 1,8 · 10⁻¹⁰ mol²/L²', zh: '溶度积，AgCl 在 25 °C 时为 1.8 · 10⁻¹⁰ mol²/L²', en: 'solubility product, for AgCl at 25 °C: 1.8 · 10⁻¹⁰ mol²/L²' }],
      ['c', { de: '[[stoffmengenkonzentration|Stoffmengenkonzentration]] in der gesättigten Lösung, mol/L', zh: '饱和溶液中的[[stoffmengenkonzentration]]，mol/L', en: '[[stoffmengenkonzentration|amount concentration]] in the saturated solution, mol/L' }],
      ['s', { de: 'molare Löslichkeit: wie viel mol Salz sich je Liter lösen, mol/L', zh: '摩尔溶解度：每升能溶解多少摩尔盐，mol/L', en: 'molar solubility: how many mol of salt dissolve per litre, mol/L' }]
    ],
    example: {
      de: `**Reines Wasser.** Jedes gelöste AgCl gibt ein Ag⁺ und ein Cl⁻: c(Ag⁺) = c(Cl⁻) = s. Also s² = K<sub>L</sub> und s = √(1,8 · 10⁻¹⁰) mol/L = **1,3 · 10⁻⁵ mol/L**. Mit M(AgCl) = 143,3 g/mol sind das in 1 L Wasser 1,9 mg.

**Mit 0,01 mol NaCl.** Jetzt ist c(Ag⁺) = s und c(Cl⁻) = 0,01 mol/L + s. Da s winzig ist, gilt c(Cl⁻) ≈ 0,01 mol/L. Damit s = 1,8 · 10⁻¹⁰ / 0,01 mol/L = **1,8 · 10⁻⁸ mol/L**.

**Wie viel Silber fällt aus?** 1,8 · 10⁻⁸ / 1,3 · 10⁻⁵ ≈ 0,0013. Nur rund 0,13 % der vorher gelösten Ag⁺-Ionen bleiben gelöst, also fallen rund 99,87 % aus.`,
      zh: `**纯水。** 每溶解一个 AgCl 单元，就得到一个 Ag⁺ 和一个 Cl⁻：c(Ag⁺) = c(Cl⁻) = s。所以 s² = K<sub>L</sub>，s = √(1.8 · 10⁻¹⁰) mol/L = **1.3 · 10⁻⁵ mol/L**。由 M(AgCl) = 143.3 g/mol，在 1 L 水中相当于 1.9 mg。

**加入 0.01 mol NaCl。** 现在 c(Ag⁺) = s，c(Cl⁻) = 0.01 mol/L + s。由于 s 极小，c(Cl⁻) ≈ 0.01 mol/L。所以 s = 1.8 · 10⁻¹⁰ / 0.01 mol/L = **1.8 · 10⁻⁸ mol/L**。

**有多少银沉淀出来？** 1.8 · 10⁻⁸ / 1.3 · 10⁻⁵ ≈ 0.0013。原来溶解的 Ag⁺ 中只有约 0.13 % 仍留在溶液里，也就是说约 99.87 % 沉淀了出来。`,
      en: `**Pure water.** Each dissolved AgCl gives one Ag⁺ and one Cl⁻: c(Ag⁺) = c(Cl⁻) = s. So s² = K<sub>L</sub> and s = √(1.8 · 10⁻¹⁰) mol/L = **1.3 · 10⁻⁵ mol/L**. With M(AgCl) = 143.3 g/mol that is 1.9 mg in 1 L of water.

**With 0.01 mol NaCl.** Now c(Ag⁺) = s and c(Cl⁻) = 0.01 mol/L + s. Since s is tiny, c(Cl⁻) ≈ 0.01 mol/L. So s = 1.8 · 10⁻¹⁰ / 0.01 mol/L = **1.8 · 10⁻⁸ mol/L**.

**How much silver precipitates?** 1.8 · 10⁻⁸ / 1.3 · 10⁻⁵ ≈ 0.0013. Only about 0.13 % of the Ag⁺ ions dissolved before stay in solution, so about 99.87 % precipitate.`
    },
    deeper: {
      de: 'Das Modell rechnet nur mit Ag⁺ und Cl⁻. In Wirklichkeit liegt ein Teil des gelösten Silbers auch als ungeladenes AgCl oder als Komplex [AgCl₂]⁻ vor. Bei viel Chlorid löst sich deshalb wieder mehr Silber, als K<sub>L</sub> allein erwarten lässt. Außerdem gilt das Produkt genau nur für „wirksame“ Konzentrationen (Aktivitäten): In salzhaltigen Lösungen schirmen sich die Ionen gegenseitig ab, und die Löslichkeit steigt etwas.',
      zh: '模型只考虑 Ag⁺ 和 Cl⁻。实际上，溶解的银还有一部分以不带电的 AgCl 或配离子 [AgCl₂]⁻ 的形式存在。因此在氯离子很多时，溶解的银会比仅按 K<sub>L</sub> 预计的多。另外，严格成立的是“有效浓度”（活度）的乘积：在含盐的溶液中离子彼此屏蔽，溶解度会略有升高。',
      en: 'The model counts only Ag⁺ and Cl⁻. In reality part of the dissolved silver is also present as uncharged AgCl or as the complex [AgCl₂]⁻. With a lot of chloride, more silver therefore dissolves than K<sub>L</sub> alone suggests. Also, the product holds exactly only for “effective” concentrations (activities): in salty solutions the ions screen each other, and the solubility rises a little.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Unlöslich heißt: Es löst sich gar nichts.“', zh: '“不溶就是一点也不溶解。”', en: '“Insoluble means that nothing dissolves at all.”' },
      fix: {
        de: 'AgCl löst sich, nur sehr wenig: 1,9 mg je Liter Wasser bei 25 °C. Deshalb löste sich das erste 1 mg, das du zugegeben hast, vollständig.',
        zh: 'AgCl 会溶解，只是很少：25 °C 时每升水 1.9 mg。所以你第一次加入的 1 mg 全部溶解了。',
        en: 'AgCl does dissolve, just very little: 1.9 mg per litre of water at 25 °C. That is why the first 1 mg you added dissolved completely.'
      }
    },
    {
      claim: { de: '„Mehr Bodenkörper macht die Lösung konzentrierter.“', zh: '“杯底固体越多，溶液就越浓。”', en: '“More solid at the bottom makes the solution more concentrated.”' },
      fix: {
        de: 'Ist die Lösung gesättigt, bleibt zusätzliches Salz bei gleicher Temperatur einfach liegen. Der Feststoff steht nicht in K<sub>L</sub>.',
        zh: '溶液一旦饱和，在温度不变时，多加的盐只会留在杯底。固体不出现在 K<sub>L</sub> 中。',
        en: 'Once the solution is saturated, extra salt simply stays at the bottom at the same temperature. The solid does not appear in K<sub>L</sub>.'
      }
    },
    {
      claim: { de: '„In jeder gesättigten AgCl-Lösung ist c(Ag⁺) = c(Cl⁻).“', zh: '“任何饱和 AgCl 溶液中都有 c(Ag⁺) = c(Cl⁻)。”', en: '“In every saturated AgCl solution c(Ag⁺) = c(Cl⁻).”' },
      fix: {
        de: 'Das ist sicher so, wenn alle Ag⁺- und Cl⁻-Ionen aus dem AgCl stammen, aber nicht allgemein. Mit Kochsalz war c(Cl⁻) = 0,010 mol/L und c(Ag⁺) nur 1,8 · 10⁻⁸ mol/L. Fest ist nur das **Produkt**.',
        zh: '当所有 Ag⁺ 和 Cl⁻ 都来自 AgCl 时确实如此，但这并不普遍成立。加入食盐后 c(Cl⁻) = 0.010 mol/L，而 c(Ag⁺) 只有 1.8 · 10⁻⁸ mol/L。固定的只是**乘积**。',
        en: 'That is certainly so if all Ag⁺ and Cl⁻ ions come from the AgCl, but not in general. With table salt, c(Cl⁻) was 0.010 mol/L and c(Ag⁺) was only 1.8 · 10⁻⁸ mol/L. Only the **product** is fixed.'
      }
    },
    {
      claim: { de: '„Das Salz mit dem kleineren K<sub>L</sub> ist immer schwerer löslich.“', zh: '“K<sub>L</sub> 较小的盐一定更难溶。”', en: '“The salt with the smaller K<sub>L</sub> is always less soluble.”' },
      fix: {
        de: 'Vergleichen darf man so nur Salze gleichen Formeltyps. Silberchromat Ag₂CrO₄ hat mit K<sub>L</sub> ≈ 1,1 · 10⁻¹² mol³/L³ die kleinere Zahl. Wegen K<sub>L</sub> = 4s³ ist aber s ≈ 6,5 · 10⁻⁵ mol/L, also mehr als bei AgCl.',
        zh: '只有化学式类型相同的盐才能这样比较。铬酸银 Ag₂CrO₄ 的 K<sub>L</sub> ≈ 1.1 · 10⁻¹² mol³/L³，数值更小。但由 K<sub>L</sub> = 4s³ 得 s ≈ 6.5 · 10⁻⁵ mol/L，比 AgCl 还大。',
        en: 'Only salts with the same type of formula may be compared this way. Silver chromate Ag₂CrO₄, with K<sub>L</sub> ≈ 1.1 · 10⁻¹² mol³/L³, has the smaller number. But since K<sub>L</sub> = 4s³, s ≈ 6.5 · 10⁻⁵ mol/L, which is more than for AgCl.'
      }
    }
  ],
  life: {
    de: `**Nachweis von Chlorid:** Tropft man Silbernitrat-Lösung in eine mit Salpetersäure angesäuerte, chloridhaltige Probe, entsteht eine weiße Trübung aus AgCl. So prüft man im Labor Wasser auf Chlorid.

**Röntgen:** Bariumsulfat BaSO₄ dient als Kontrastmittel für Magen und Darm. Gelöste Ba²⁺-Ionen sind giftig, aber BaSO₄ löst sich so wenig, dass man den Brei trinken kann.

**Kläranlage:** Eisen- oder Aluminiumsalze fällen Phosphat als schwer lösliches Salz aus. So wird weniger Phosphat in Flüsse eingeleitet.

**Nierensteine:** Viele bestehen aus Calciumoxalat. Sie können wachsen, wenn der Harn damit stark übersättigt ist. Viel trinken verdünnt ihn.

In der nächsten Lektion geht es um eine andere Größe: **Reaktionsenthalpie und der Satz von Hess**.`,
    zh: `**检验氯离子：** 向用硝酸酸化过的含氯离子样品中滴加硝酸银溶液，会出现由 AgCl 形成的白色浑浊。实验室就这样检验水中的氯离子。

**X 光检查：** 硫酸钡 BaSO₄ 用作胃肠造影剂。溶解的 Ba²⁺ 有毒，但 BaSO₄ 溶解得极少，因此这种糊状液体可以喝下去。

**污水处理厂：** 用铁盐或铝盐把磷酸根以难溶盐的形式沉淀出来，使排入河流的磷酸盐减少。

**肾结石：** 许多肾结石由草酸钙组成。当尿液中草酸钙严重过饱和时，结石可能长大。多喝水可以稀释尿液。

下一课讨论另一个物理量：**反应焓与盖斯定律**。`,
    en: `**Testing for chloride:** if you drop silver nitrate solution into a chloride sample acidified with nitric acid, a white cloudiness of AgCl appears. This is how water is tested for chloride in the lab.

**X-rays:** barium sulfate BaSO₄ serves as a contrast agent for stomach and bowel. Dissolved Ba²⁺ ions are poisonous, but BaSO₄ dissolves so little that the paste can be swallowed.

**Sewage plants:** iron or aluminium salts precipitate phosphate as a sparingly soluble salt. So less phosphate is discharged into rivers.

**Kidney stones:** many consist of calcium oxalate. They can grow when the urine is strongly supersaturated with it. Drinking a lot dilutes it.

The next lesson is about another quantity: **Enthalpy of reaction and Hess’s law**.`
  },
  quiz: [
    {
      q: { de: 'Man mischt gleiche Volumina von AgNO₃-Lösung und NaCl-Lösung, beide mit c = 2 · 10⁻⁵ mol/L, bei 25 °C (K<sub>L</sub> = 1,8 · 10⁻¹⁰ mol²/L²). Fällt AgCl aus?', zh: '在 25 °C 把等体积的 AgNO₃ 溶液和 NaCl 溶液混合，两者浓度都是 c = 2 · 10⁻⁵ mol/L（K<sub>L</sub> = 1.8 · 10⁻¹⁰ mol²/L²）。AgCl 会沉淀吗？', en: 'Equal volumes of AgNO₃ and NaCl solutions, both with c = 2 · 10⁻⁵ mol/L, are mixed at 25 °C (K<sub>L</sub> = 1.8 · 10⁻¹⁰ mol²/L²). Does AgCl precipitate?' },
      options: [
        { de: 'Nein: Q = 1 · 10⁻¹⁰ mol²/L² ist kleiner als K<sub>L</sub>.', zh: '不会：Q = 1 · 10⁻¹⁰ mol²/L² 小于 K<sub>L</sub>。', en: 'No: Q = 1 · 10⁻¹⁰ mol²/L² is smaller than K<sub>L</sub>.' },
        { de: 'Ja: Q = 4 · 10⁻¹⁰ mol²/L² ist größer als K<sub>L</sub>.', zh: '会：Q = 4 · 10⁻¹⁰ mol²/L² 大于 K<sub>L</sub>。', en: 'Yes: Q = 4 · 10⁻¹⁰ mol²/L² is larger than K<sub>L</sub>.' },
        { de: 'Ja, denn AgCl ist schwer löslich und fällt deshalb immer aus.', zh: '会，因为 AgCl 难溶，所以总会沉淀。', en: 'Yes, because AgCl is sparingly soluble and therefore always precipitates.' }
      ],
      answer: 0,
      explain: { de: 'Beim Mischen gleicher Volumina halbiert sich jede Konzentration auf 1 · 10⁻⁵ mol/L. Also Q = 1 · 10⁻¹⁰ mol²/L², kein Niederschlag.', zh: '等体积混合时每种浓度减半，变为 1 · 10⁻⁵ mol/L。所以 Q = 1 · 10⁻¹⁰ mol²/L²，没有沉淀。', en: 'Mixing equal volumes halves each concentration to 1 · 10⁻⁵ mol/L. So Q = 1 · 10⁻¹⁰ mol²/L², no precipitate.' }
    },
    {
      q: { de: 'Bariumsulfat: K<sub>L</sub> = 1,1 · 10⁻¹⁰ mol²/L² bei 25 °C. Welche molare Löslichkeit hat BaSO₄ in reinem Wasser (idealisiert, nur Ba²⁺ und SO₄²⁻)?', zh: '硫酸钡：25 °C 时 K<sub>L</sub> = 1.1 · 10⁻¹⁰ mol²/L²。BaSO₄ 在纯水中的摩尔溶解度是多少（理想化，只考虑 Ba²⁺ 和 SO₄²⁻）？', en: 'Barium sulfate: K<sub>L</sub> = 1.1 · 10⁻¹⁰ mol²/L² at 25 °C. What is the molar solubility of BaSO₄ in pure water (idealised, only Ba²⁺ and SO₄²⁻)?' },
      options: [
        { de: 'etwa 1,0 · 10⁻⁵ mol/L', zh: '约 1.0 · 10⁻⁵ mol/L', en: 'about 1.0 · 10⁻⁵ mol/L' },
        { de: 'etwa 5,5 · 10⁻¹¹ mol/L', zh: '约 5.5 · 10⁻¹¹ mol/L', en: 'about 5.5 · 10⁻¹¹ mol/L' },
        { de: 'etwa 1,1 · 10⁻¹⁰ mol/L', zh: '约 1.1 · 10⁻¹⁰ mol/L', en: 'about 1.1 · 10⁻¹⁰ mol/L' }
      ],
      answer: 0,
      explain: { de: 's² = K<sub>L</sub>, also s = √(1,1 · 10⁻¹⁰) mol/L ≈ 1,0 · 10⁻⁵ mol/L. Die Wurzel ist nötig, nicht das Halbieren.', zh: 's² = K<sub>L</sub>，所以 s = √(1.1 · 10⁻¹⁰) mol/L ≈ 1.0 · 10⁻⁵ mol/L。应当开平方，而不是取一半。', en: 's² = K<sub>L</sub>, so s = √(1.1 · 10⁻¹⁰) mol/L ≈ 1.0 · 10⁻⁵ mol/L. You need the square root, not half.' }
    },
    {
      q: { de: 'In einer gesättigten CaF₂-Lösung (CaF₂ ⇌ Ca²⁺ + 2 F⁻) lösen sich s mol je Liter in reinem Wasser. Wie lautet K<sub>L</sub>, ausgedrückt durch s?', zh: 'CaF₂ 饱和溶液（CaF₂ ⇌ Ca²⁺ + 2 F⁻）中，每升纯水溶解 s mol。用 s 表示 K<sub>L</sub> 应为什么？', en: 'In a saturated CaF₂ solution (CaF₂ ⇌ Ca²⁺ + 2 F⁻) s mol dissolve per litre of pure water. What is K<sub>L</sub> in terms of s?' },
      options: [
        { de: 'K<sub>L</sub> = 4s³', zh: 'K<sub>L</sub> = 4s³', en: 'K<sub>L</sub> = 4s³' },
        { de: 'K<sub>L</sub> = s²', zh: 'K<sub>L</sub> = s²', en: 'K<sub>L</sub> = s²' },
        { de: 'K<sub>L</sub> = 2s³', zh: 'K<sub>L</sub> = 2s³', en: 'K<sub>L</sub> = 2s³' },
        { de: 'K<sub>L</sub> = 2s²', zh: 'K<sub>L</sub> = 2s²', en: 'K<sub>L</sub> = 2s²' }
      ],
      answer: 0,
      explain: { de: 'c(Ca²⁺) = s und c(F⁻) = 2s. Also K<sub>L</sub> = s · (2s)² = 4s³.', zh: 'c(Ca²⁺) = s，c(F⁻) = 2s。所以 K<sub>L</sub> = s · (2s)² = 4s³。', en: 'c(Ca²⁺) = s and c(F⁻) = 2s. So K<sub>L</sub> = s · (2s)² = 4s³.' }
    }
  ],
  ledger: [
    { v: 1.92, calc: () => Math.sqrt(1.8e-10) * 143.3 * 1000, note: 'dissolved mg at saturation' },
    { v: 0.08, calc: () => 2 - Math.sqrt(1.8e-10) * 143.3 * 1000, note: 'solid at 2 mg' },
    { v: 7.0e-6, calc: () => 0.001 / 143.3, note: 'c at 1 mg' },
    { v: 1.3e-5, calc: () => Math.sqrt(1.8e-10), note: 's in water' },
    { v: 1.8e-8, calc: () => (-0.01 + Math.sqrt(1e-4 + 4 * 1.8e-10)) / 2, note: 'c(Ag+) with NaCl' },
    { v: 0.010, calc: () => 0.01 + 1.8e-8, note: 'c(Cl-) with NaCl' },
    { v: 1.0e-10, calc: () => 1e-4 * 1e-6, note: 'Q mix -4,-6' },
    { v: 1.0e-9, calc: () => 1e-4 * 1e-5, note: 'Q mix -4,-5' },
    { v: 750, calc: () => Math.sqrt(1.8e-10) / 1.8e-8, approx: true, note: 'factor' },
    { v: 1.9, calc: () => Math.sqrt(1.8e-10) * 143.3 * 1000, note: 'mg per litre' },
    { v: 0.0013, calc: () => 1.8e-8 / Math.sqrt(1.8e-10), note: 'fraction left' },
    { v: 0.13, calc: () => 100 * 1.8e-8 / Math.sqrt(1.8e-10), note: 'percent left' },
    { v: 99.87, calc: () => 100 * (1 - 1.8e-8 / Math.sqrt(1.8e-10)), note: 'percent precipitated' },
    { v: 6.5e-5, calc: () => Math.cbrt(1.1e-12 / 4), note: 'Ag2CrO4 solubility' },
    { v: 1e-5, calc: () => 2e-5 / 2, note: 'quiz 1 after mixing' },
    { v: 4e-10, calc: () => 2e-5 * 2e-5, note: 'quiz 1 wrong option' },
    { v: 1.0e-5, calc: () => Math.sqrt(1.1e-10), note: 'quiz 2' },
    { v: 5.5e-11, calc: () => 1.1e-10 / 2, note: 'quiz 2 wrong option' }
  ]
});
