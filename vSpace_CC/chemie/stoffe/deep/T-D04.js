/* T-D04 · Wissen: Osmose und osmotischer Druck / 渗透与渗透压 / Osmosis and osmotic pressure */
Lab.deep({
  id: 'T-D04',
  lead: {
    de: 'Durch eine halbdurchlässige Membran kommt Wasser hindurch, gelöste Teilchen nicht. Netto wandert das Wasser dorthin, wo mehr Teilchen gelöst sind: Das ist die [[osmose]]. Der Druck auf die Lösung, der diesen Strom gerade stoppt, heißt **osmotischer Druck π**.',
    zh: '半透膜让水通过，却不让溶解的粒子通过。净结果是水向溶解粒子更多的一侧迁移：这就是[[osmose]]。施加在溶液上、刚好能阻止这股水流的压强，叫做**渗透压 π**。',
    en: 'A semipermeable membrane lets water through, but not dissolved particles. The net result is that water moves to where more particles are dissolved: this is [[osmose]]. The pressure on the solution that just stops this flow is called the **osmotic pressure π**.'
  },
  seen: {
    de: `Im Labor stand ein Becken mit einer Membran in der Mitte: links reines Wasser, rechts eine Lösung mit einem Kolben darüber. Blaue Punkte stellten Wasser dar, die größeren Punkte den gelösten Stoff (orange für Zucker, violett für Kochsalz). Sie blieben immer rechts der Membran. Ihre Zahl zeigt nur die Konzentration an: 4 Punkte bei 0,1 mol/L, 24 Punkte bei 0,6 mol/L.

Zuerst hast du bei **Zucker, 0,1 mol/L** den Kolbendruck hochgestellt. Ohne Druck zeigte der Pfeil nach rechts, in die Lösung hinein. Bei 2,4 bis 2,5 bar verschwand er, und die Anzeige meldete „kein Netto-Wasserstrom (Gleichgewicht)“. Berechnet wurde π = 2,48 bar.

Dann hast du vorhergesagt, was mit **Kochsalz** bei gleicher Konzentration passiert, und es geprüft: Erst bei 4,9 bis 5,0 bar war der Strom gestoppt, denn π = 4,96 bar.

Schließlich kam „Meerwasser“, also **NaCl, 0,6 mol/L**, mit π = 29,73 bar. Stellst du den Kolben deutlich darüber, etwa auf 29,9 bar oder mehr, dreht sich der Pfeil um: Wasser wird aus der Salzlösung herausgepresst.

<table><tr><th>Lösung</th><th>c</th><th>π (Anzeige)</th></tr><tr><td>Zucker</td><td>0,1 mol/L</td><td>2,48 bar</td></tr><tr><td>Kochsalz</td><td>0,1 mol/L</td><td>4,96 bar</td></tr><tr><td>Kochsalz</td><td>0,6 mol/L</td><td>29,73 bar</td></tr></table>

Im Diagramm daneben siehst du π über c als zwei Geraden: Die Gerade für Kochsalz ist doppelt so steil wie die für Zucker. Die gestrichelte Linie ist dein Kolbendruck.`,
    zh: `实验室里有一个中间隔着膜的水槽：左边是纯水，右边是溶液，上面有一个活塞。蓝色小点代表水，较大的点代表溶质（糖为橙色，食盐为紫色）。它们始终留在膜的右侧。点的数目只表示浓度：0.1 mol/L 时 4 个点，0.6 mol/L 时 24 个点。

你先对 **0.1 mol/L 糖溶液**增大活塞压强。不加压时，箭头指向右边，即流入溶液。在 2.4 到 2.5 bar 之间箭头消失，读数显示“没有净水流（平衡）”。计算值为 π = 2.48 bar。

接着你预测了相同浓度的**食盐**会怎样，并做了验证：到 4.9 至 5.0 bar 水流才停止，因为 π = 4.96 bar。

最后是“海水”，即 **0.6 mol/L NaCl**，π = 29.73 bar。把活塞压强调得明显高于它，例如 29.9 bar 或更高，箭头就反过来：水被从盐溶液中压出去。

<table><tr><th>溶液</th><th>c</th><th>π（读数）</th></tr><tr><td>糖</td><td>0.1 mol/L</td><td>2.48 bar</td></tr><tr><td>食盐</td><td>0.1 mol/L</td><td>4.96 bar</td></tr><tr><td>食盐</td><td>0.6 mol/L</td><td>29.73 bar</td></tr></table>

旁边的图把 π 随 c 的变化画成两条直线：食盐那条的斜率是糖那条的两倍。虚线表示你设定的活塞压强。`,
    en: `The lab showed a tank with a membrane in the middle: pure water on the left, a solution with a piston above it on the right. Blue dots stood for water, the larger dots for the dissolved substance (orange for sugar, violet for salt). They always stayed to the right of the membrane. Their number only indicates the concentration: 4 dots at 0.1 mol/L, 24 dots at 0.6 mol/L.

First you raised the piston pressure for **sugar, 0.1 mol/L**. Without pressure the arrow pointed to the right, into the solution. At 2.4 to 2.5 bar it vanished, and the readout said "no net water flow (equilibrium)". The calculated value was π = 2.48 bar.

Then you predicted what happens with **salt** at the same concentration and checked it: the flow stopped only at 4.9 to 5.0 bar, because π = 4.96 bar.

Finally came "seawater", that is **NaCl, 0.6 mol/L**, with π = 29.73 bar. If you set the piston clearly above this, say to 29.9 bar or more, the arrow turns round: water is pressed out of the salt solution.

<table><tr><th>Solution</th><th>c</th><th>π (readout)</th></tr><tr><td>sugar</td><td>0.1 mol/L</td><td>2.48 bar</td></tr><tr><td>salt</td><td>0.1 mol/L</td><td>4.96 bar</td></tr><tr><td>salt</td><td>0.6 mol/L</td><td>29.73 bar</td></tr></table>

The diagram beside it shows π against c as two straight lines: the line for salt is twice as steep as the one for sugar. The dashed line is your piston pressure.`
  },
  why: {
    de: `Wasser[[molekuel|moleküle]] bewegen sich ständig und ungeordnet. Sie treffen die Membran von beiden Seiten, und viele gelangen hindurch, in beide Richtungen. Entscheidend ist der Unterschied zwischen Hin und Zurück.

Links ist nur Wasser. Rechts ist das Wasser mit gelösten Teilchen **vermischt**. Ein Gemisch hat mehr Möglichkeiten, seine Teilchen anzuordnen, also eine größere Entropie. Deshalb hat Wasser in einer Lösung eine geringere Neigung, diese wieder zu verlassen, als reines Wasser. Also gehen mehr Moleküle von links nach rechts als zurück. Vereinfacht gesagt: Die Lösung „hält das Wasser fest“, ganz ohne dass die gelösten Teilchen daran ziehen müssten.

Drückt nun der Kolben auf die Lösung, steigt dort die Neigung des Wassers, die Lösung zu verlassen. Beim richtigen Druck, eben π, sind beide Richtungen gleich häufig. Das ist ein **dynamisches Gleichgewicht**: Moleküle wechseln weiter die Seite, nur netto ändert sich nichts. Drückst du noch stärker, überwiegt der Weg zurück: **Umkehrosmose**.

Ein Vergleich: Zwischen zwei Räumen ist eine Drehtür, durch die ständig Leute in beide Richtungen gehen. Ist es in einem Raum so interessant, dass seltener jemand hinausgeht, füllt er sich. Schiebt man die Leute von dort mit etwas Druck zur Tür, gleicht sich der Strom wieder aus.

Wichtig ist, dass es auf die **Zahl** der gelösten Teilchen ankommt. Ein großes Zuckermolekül und ein kleines Natrium-[[ion]] zählen in verdünnter Lösung gleich viel. Kochsalz zerfällt beim Lösen in Na⁺ und Cl⁻, liefert also pro Formeleinheit zwei Teilchen. Darum ist π bei gleicher [[konzentration]] doppelt so groß. Solche Eigenschaften, die nur von der Teilchenzahl abhängen, heißen kolligative Eigenschaften; auch die Gefrierpunktserniedrigung gehört dazu.`,
    zh: `水[[molekuel|分子]]不停地做无规则运动。它们从两侧撞到膜上，很多分子穿过去，两个方向都有。关键在于去和回之间的差别。

左边只有水。右边的水与溶解的粒子**混合**在一起。混合物中粒子的排列方式更多，也就是熵更大。因此，溶液中的水离开溶液的倾向比纯水离开的倾向小。于是从左到右的分子比返回的多。简单地说：溶液“留住了水”，并不需要溶质粒子去拉它们。

现在用活塞压溶液，水离开溶液的倾向就增大。在恰当的压强，也就是 π 时，两个方向一样频繁。这是**动态平衡**：分子仍在换边，只是净结果不变。压得更大，返回的水就占优势：**反渗透**。

打个比方：两个房间之间有一扇旋转门，人们不停地双向进出。如果一个房间很有趣，出来的人较少，它就会越来越满。给里面的人稍微施加压力往门口推，人流又能持平。

重要的是起作用的是溶解粒子的**数目**。在稀溶液中，一个大的蔗糖分子和一个小的钠[[ion]]作用相同。食盐溶解时解离成 Na⁺ 和 Cl⁻，每个化学式单位提供两个粒子。所以在相同[[konzentration]]下 π 是两倍。这类只取决于粒子数目的性质叫做依数性；凝固点降低也属于依数性。`,
    en: `Water [[molekuel|molecules]] move constantly and randomly. They hit the membrane from both sides, and many get through, in both directions. What matters is the difference between there and back.

On the left there is only water. On the right the water is **mixed** with dissolved particles. A mixture has more ways of arranging its particles, so a larger entropy. That is why water in a solution has a smaller tendency to leave it than pure water has to leave. So more molecules go from left to right than back. Put simply: the solution "holds on to the water", without the dissolved particles having to pull on it at all.

Now if the piston presses on the solution, the tendency of the water to leave the solution rises. At the right pressure, namely π, both directions are equally frequent. This is a **dynamic equilibrium**: molecules keep changing sides, only the net result is nothing. Press even harder and the way back wins: **reverse osmosis**.

A comparison: between two rooms is a revolving door through which people keep going both ways. If one room is so interesting that fewer people walk out, it fills up. Push the people in it towards the door with a little pressure, and the flow balances again.

What counts is the **number** of dissolved particles. In a dilute solution a big sugar molecule and a small sodium [[ion]] count the same. Salt splits into Na⁺ and Cl⁻ on dissolving, so each formula unit supplies two particles. That is why π is twice as large at the same [[konzentration|concentration]]. Properties like this, which depend only on the number of particles, are called colligative properties; freezing point depression is one of them too.`
  },
  formula: {
    intro: {
      de: 'Van ’t Hoff erkannte: Für verdünnte Lösungen sieht das Gesetz genauso aus wie das Gasgesetz p = (n/V)·R·T. Die gelösten Teilchen verhalten sich rechnerisch wie Gasteilchen im Volumen der Lösung.',
      zh: '范特霍夫发现：对于稀溶液，这条规律与气体定律 p = (n/V)·R·T 形式完全相同。在计算上，溶解的粒子就像处在溶液体积中的气体粒子。',
      en: 'Van ’t Hoff found that for dilute solutions the law looks just like the gas law p = (n/V)·R·T. In the calculation the dissolved particles behave like gas particles in the volume of the solution.'
    },
    eq: 'π = i · c · R · T',
    read: {
      de: 'Pi gleich i mal c mal R mal T.',
      zh: 'π 等于 i 乘 c 乘 R 乘 T。',
      en: 'pi equals i times c times R times T.'
    },
    symbols: [
      ['π', { de: 'osmotischer Druck in bar (nicht die Kreiszahl!)', zh: '渗透压，单位 bar（不是圆周率！）', en: 'osmotic pressure in bar (not the circle number!)' }],
      ['i', { de: 'Zahl der Teilchen pro Formeleinheit: Zucker 1, NaCl 2 (ideal)', zh: '每个化学式单位产生的粒子数：糖为 1，NaCl 为 2（理想情况）', en: 'number of particles per formula unit: sugar 1, NaCl 2 (ideal)' }],
      ['c', { de: 'Stoffmengenkonzentration in mol/L', zh: '物质的量浓度，单位 mol/L', en: 'amount concentration in mol/L' }],
      ['R', { de: 'Gaskonstante, 0,08314 L·bar/(mol·K)', zh: '气体常数，0.08314 L·bar/(mol·K)', en: 'gas constant, 0.08314 L·bar/(mol·K)' }],
      ['T', { de: 'absolute Temperatur in K; im Labor fest 298 K (25 °C)', zh: '热力学温度，单位 K；实验室中固定为 298 K（25 °C）', en: 'absolute temperature in K; fixed in the lab at 298 K (25 °C)' }]
    ],
    example: {
      de: `**Zucker, 0,1 mol/L:** π = 1 · 0,1 · 0,08314 · 298 bar = **2,48 bar**.

**Kochsalz, 0,1 mol/L:** π = 2 · 0,1 · 0,08314 · 298 bar = **4,96 bar**.

**„Meerwasser“, 0,6 mol/L NaCl:** π = 2 · 0,6 · 0,08314 · 298 bar = **29,73 bar**.

Das Labor rechnet mit dem idealen Modell. In echten Salzlösungen beeinflussen sich die Ionen gegenseitig, π ist dann etwas kleiner als berechnet. Die Formel gilt umso besser, je verdünnter die Lösung ist.`,
      zh: `**0.1 mol/L 糖溶液：** π = 1 × 0.1 × 0.08314 × 298 bar = **2.48 bar**。

**0.1 mol/L 食盐溶液：** π = 2 × 0.1 × 0.08314 × 298 bar = **4.96 bar**。

**“海水”，0.6 mol/L NaCl：** π = 2 × 0.6 × 0.08314 × 298 bar = **29.73 bar**。

实验室用的是理想模型。在真实的盐溶液中，离子之间相互影响，π 会比计算值略小。溶液越稀，公式越准确。`,
      en: `**Sugar, 0.1 mol/L:** π = 1 · 0.1 · 0.08314 · 298 bar = **2.48 bar**.

**Salt, 0.1 mol/L:** π = 2 · 0.1 · 0.08314 · 298 bar = **4.96 bar**.

**"Seawater", 0.6 mol/L NaCl:** π = 2 · 0.6 · 0.08314 · 298 bar = **29.73 bar**.

The lab uses the ideal model. In real salt solutions the ions affect each other, so π is somewhat smaller than calculated. The formula works better the more dilute the solution is.`
    },
    deeper: {
      de: 'Wie groß sind 2,48 bar? Ohne Kolben könnte die Lösung in einem Steigrohr in die Höhe steigen, bis der Schweredruck der Flüssigkeitssäule den osmotischen Druck ausgleicht: ρ·g·h = π. Mit ρ ≈ 1000 kg/m³ ergibt sich h = 248 000 Pa / (1000 kg/m³ · 9,81 m/s²) ≈ 25 m. Das gilt nur, wenn die Lösung dabei nicht merklich verdünnt wird; in Wirklichkeit sinkt c durch das einströmende Wasser und die Säule bleibt niedriger. Unser Labor zeigt keine Steigsäule, sondern misst den Gegendruck mit dem Kolben.',
      zh: '2.48 bar 有多大？如果没有活塞，溶液可以沿一根立管上升，直到液柱的压强与渗透压抵消：ρ·g·h = π。取 ρ ≈ 1000 kg/m³，得 h = 248 000 Pa ÷ (1000 kg/m³ × 9.81 m/s²) ≈ 25 m。这只在溶液没有明显被稀释时成立；实际上流入的水使 c 减小，液柱会矮一些。我们的实验室没有画液柱，而是用活塞测量反向压强。',
      en: 'How big is 2.48 bar? Without a piston the solution could rise in a standpipe until the pressure of the liquid column balances the osmotic pressure: ρ·g·h = π. With ρ ≈ 1000 kg/m³ this gives h = 248,000 Pa / (1000 kg/m³ · 9.81 m/s²) ≈ 25 m. This holds only if the solution is not noticeably diluted; in reality the inflowing water lowers c and the column stays lower. Our lab shows no rising column but measures the counter-pressure with the piston.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Gleichgewicht geht kein Wassermolekül mehr durch die Membran.“', zh: '“达到平衡时，没有水分子再穿过膜了。”', en: '"At equilibrium no water molecule crosses the membrane any more."' },
      fix: {
        de: 'Die Moleküle wandern weiter, nur in beide Richtungen gleich oft. Die Anzeige sagt deshalb „kein **Netto**-Wasserstrom“.',
        zh: '分子仍在迁移，只是两个方向次数相同。所以读数写的是“没有**净**水流”。',
        en: 'The molecules keep crossing, just equally often in both directions. That is why the readout says "no **net** water flow".'
      }
    },
    {
      claim: { de: '„Gleiche Konzentration heißt gleicher osmotischer Druck.“', zh: '“浓度相同，渗透压就相同。”', en: '"Same concentration means same osmotic pressure."' },
      fix: {
        de: 'Es zählen die Teilchen, nicht die Formeleinheiten. Bei 0,1 mol/L liefert Kochsalz doppelt so viele Teilchen wie Zucker: 4,96 bar statt 2,48 bar.',
        zh: '起作用的是粒子数，而不是化学式单位数。同为 0.1 mol/L，食盐提供的粒子是糖的两倍：4.96 bar，而不是 2.48 bar。',
        en: 'What counts is particles, not formula units. At 0.1 mol/L salt supplies twice as many particles as sugar: 4.96 bar instead of 2.48 bar.'
      }
    },
    {
      claim: { de: '„Bei der Osmose wandert der gelöste Stoff zum reinen Wasser, bis sich alles ausgeglichen hat.“', zh: '“渗透时，溶质向纯水一侧迁移，直到两边均匀。”', en: '"In osmosis the dissolved substance moves to the pure water until everything has evened out."' },
      fix: {
        de: 'Das wäre [[diffusion]] ohne Membran. Hier hält die halbdurchlässige Membran den gelösten Stoff zurück; netto wandert nur das Wasser.',
        zh: '那是没有膜时的[[diffusion]]。这里半透膜把溶质挡住了，发生净迁移的只有水。',
        en: 'That would be [[diffusion]] without a membrane. Here the semipermeable membrane holds the dissolved substance back; only the water has a net movement.'
      }
    },
    {
      claim: { de: '„Mit knapp 30 bar kann man Meerwasser vollständig entsalzen.“', zh: '“用不到 30 bar 的压强就能把海水彻底淡化。”', en: '"Just under 30 bar is enough to desalinate seawater completely."' },
      fix: {
        de: 'Presst man Wasser heraus, wird die zurückbleibende Lösung salziger und π steigt. Ist die Hälfte des Wassers weg, sind es 1,2 mol/L und nach dem idealen Modell schon 59,5 bar. Vollständig geht es so nicht.',
        zh: '把水压出去后，剩下的溶液越来越咸，π 随之升高。当一半的水被压走时，浓度是 1.2 mol/L，按理想模型 π 已达 59.5 bar。这样无法彻底淡化。',
        en: 'As water is pressed out, the remaining solution gets saltier and π rises. Once half the water is gone it is 1.2 mol/L and, in the ideal model, already 59.5 bar. You cannot get it all out this way.'
      }
    }
  ],
  life: {
    de: `**Trinkwasser aus dem Meer:** Entsalzungsanlagen pressen Meerwasser mit 55–70 bar durch Membranen. Das ist Umkehrosmose, und die Pumpen dafür brauchen viel Energie.

**Medizin:** Die übliche Kochsalzlösung für Infusionen (0,9 % NaCl) ist isotonisch: Sie hat etwa denselben osmotischen Druck wie das Blut. So gewinnen oder verlieren die roten Blutkörperchen netto kein Wasser. In reinem Wasser würden sie anschwellen und platzen.

**Küche:** Streust du Salz auf Gurkenscheiben, tritt nach einer Weile Saft aus. Außen ist die Teilchenkonzentration viel höher als in den Zellen.

**Pflanzen:** Welker Salat wird in Wasser wieder knackig. Seine Zellen nehmen Wasser auf, und der Innendruck spannt die Zellwände.

In der nächsten Lektion, **Kolloide und der Tyndall-Effekt**, geht es um Teilchen, die größer sind als die in einer echten Lösung, und darum, wie ein Laserstrahl sie sichtbar macht.`,
    zh: `**从海水中取得饮用水：** 海水淡化厂用 55–70 bar 的压强把海水压过膜。这就是反渗透，驱动它的水泵要耗费很多能量。

**医学：** 常用的输液用生理盐水（0.9 % NaCl）是等渗的：它的渗透压与血液大致相同。这样红细胞的水分没有净增减。放在纯水里，它们会膨胀并破裂。

**厨房：** 在黄瓜片上撒盐，过一会儿就会渗出汁水。细胞外的粒子浓度比细胞内高得多。

**植物：** 蔫了的生菜泡在水里会重新变脆。细胞吸水，内部压强把细胞壁撑紧。

下一课**胶体与丁达尔效应**讨论比真溶液中的粒子更大的粒子，以及一束激光怎样让它们显现出来。`,
    en: `**Drinking water from the sea:** desalination plants press seawater through membranes at 55–70 bar. This is reverse osmosis, and the pumps for it need a lot of energy.

**Medicine:** the usual saline solution for infusions (0.9 % NaCl) is isotonic: it has about the same osmotic pressure as blood. So red blood cells have no net gain or loss of water. In pure water they would swell and burst.

**Kitchen:** sprinkle salt on cucumber slices and after a while juice comes out. The particle concentration outside is much higher than inside the cells.

**Plants:** limp lettuce becomes crisp again in water. Its cells take up water, and the pressure inside stretches the cell walls tight.

The next lesson, **Colloids and the Tyndall effect**, is about particles bigger than those in a true solution, and how a laser beam makes them visible.`
  },
  quiz: [
    {
      q: { de: 'Welche Lösung hat bei 298 K den größten osmotischen Druck (ideal gerechnet, Salze vollständig in Ionen zerfallen)?', zh: '298 K 时，下列哪种溶液的渗透压最大（按理想情况计算，盐完全解离）？', en: 'Which solution has the largest osmotic pressure at 298 K (ideal calculation, salts fully split into ions)?' },
      options: [
        { de: '0,2 mol/L NaCl', zh: '0.2 mol/L NaCl', en: '0.2 mol/L NaCl' },
        { de: '0,3 mol/L Zucker', zh: '0.3 mol/L 糖', en: '0.3 mol/L sugar' },
        { de: '0,1 mol/L CaCl₂', zh: '0.1 mol/L CaCl₂', en: '0.1 mol/L CaCl₂' },
        { de: '0,35 mol/L Glucose', zh: '0.35 mol/L 葡萄糖', en: '0.35 mol/L glucose' }
      ],
      answer: 0,
      explain: { de: 'Entscheidend ist i · c: NaCl 0,4 mol/L, Zucker 0,3 mol/L, CaCl₂ 3 · 0,1 = 0,3 mol/L, Glucose 0,35 mol/L.', zh: '关键是 i · c：NaCl 为 0.4 mol/L，糖 0.3 mol/L，CaCl₂ 为 3 × 0.1 = 0.3 mol/L，葡萄糖 0.35 mol/L。', en: 'What counts is i · c: NaCl 0.4 mol/L, sugar 0.3 mol/L, CaCl₂ 3 · 0.1 = 0.3 mol/L, glucose 0.35 mol/L.' }
    },
    {
      q: { de: 'Auf eine Zuckerlösung mit 0,3 mol/L (298 K) drückt ein Kolben mit 10 bar, auf der anderen Membranseite ist reines Wasser ohne Zusatzdruck. Was passiert?', zh: '0.3 mol/L 糖溶液（298 K）上的活塞施加 10 bar 的压强，膜的另一侧是不加压的纯水。会发生什么？', en: 'A piston presses with 10 bar on a 0.3 mol/L sugar solution (298 K); on the other side of the membrane is pure water with no extra pressure. What happens?' },
      options: [
        { de: 'Netto wird Wasser aus der Lösung zum reinen Wasser gepresst.', zh: '水从溶液被净压向纯水一侧。', en: 'On balance water is pressed out of the solution into the pure water.' },
        { de: 'Netto strömt Wasser in die Lösung.', zh: '水净流入溶液。', en: 'On balance water flows into the solution.' },
        { de: 'Es gibt keinen Netto-Strom.', zh: '没有净水流。', en: 'There is no net flow.' }
      ],
      answer: 0,
      explain: { de: 'π = 0,3 · 0,08314 · 298 bar = 7,43 bar. Der Kolbendruck ist größer: Umkehrosmose.', zh: 'π = 0.3 × 0.08314 × 298 bar = 7.43 bar。活塞压强更大：反渗透。', en: 'π = 0.3 · 0.08314 · 298 bar = 7.43 bar. The piston pressure is larger: reverse osmosis.' }
    },
    {
      q: { de: 'Eine Membran trennt zwei Zuckerlösungen: links 0,2 mol/L, rechts 0,5 mol/L, gleicher Druck und gleiche Temperatur. Wohin wandert netto Wasser?', zh: '膜隔开两种糖溶液：左边 0.2 mol/L，右边 0.5 mol/L，压强和温度相同。水净向哪边迁移？', en: 'A membrane separates two sugar solutions: 0.2 mol/L on the left, 0.5 mol/L on the right, same pressure and temperature. Which way does water move on balance?' },
      options: [
        { de: 'von links nach rechts', zh: '从左向右', en: 'from left to right' },
        { de: 'von rechts nach links', zh: '从右向左', en: 'from right to left' },
        { de: 'gar nicht, weil auf beiden Seiten eine Lösung ist', zh: '不迁移，因为两边都是溶液', en: 'not at all, because both sides are solutions' }
      ],
      answer: 0,
      explain: { de: 'Wasser wandert netto zur Seite mit der höheren Teilchenkonzentration, hier nach rechts.', zh: '水净向粒子浓度较高的一侧迁移，这里是右边。', en: 'On balance water moves to the side with the higher particle concentration, here to the right.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => Math.round(40 * 0.1), note: 'solute dots at c = 0.1' },
    { v: 24, calc: () => Math.round(40 * 0.6), note: 'solute dots at c = 0.6' },
    { v: 2.48, calc: () => 1 * 0.1 * 0.08314 * 298, note: 'pi sugar 0.1' },
    { v: 2.5, calc: () => Math.round(1 * 0.1 * 0.08314 * 298 * 10) / 10, note: 'slider setting for equilibrium, sugar' },
    { v: 2.4, calc: () => Math.ceil((1 * 0.1 * 0.08314 * 298 - 0.1) * 10) / 10, note: 'first slider value showing equilibrium, sugar' },
    { v: 4.9, calc: () => Math.ceil((2 * 0.1 * 0.08314 * 298 - 0.1) * 10) / 10, note: 'first slider value showing equilibrium, NaCl' },
    { v: 4.96, calc: () => 2 * 0.1 * 0.08314 * 298, note: 'pi NaCl 0.1' },
    { v: 5.0, calc: () => Math.round(2 * 0.1 * 0.08314 * 298 * 10) / 10, note: 'slider setting for equilibrium, NaCl' },
    { v: 29.73, calc: () => 2 * 0.6 * 0.08314 * 298, note: 'pi NaCl 0.6' },
    { v: 29.9, calc: () => Math.ceil((2 * 0.6 * 0.08314 * 298 + 0.1) * 10) / 10, note: 'first slider value where sim shows reverse flow' },
    { v: 248000, calc: () => 248000, note: '2.48 bar in Pa (rounded)' },
    { v: 25, calc: () => 248000 / (1000 * 9.81), approx: true, note: 'height of water column' },
    { v: 1.2, calc: () => 0.6 * 2, note: 'c after half the water is removed' },
    { v: 59.5, calc: () => 2 * 1.2 * 0.08314 * 298, note: 'pi at 1.2 mol/L NaCl' },
    { v: 0.4, calc: () => 2 * 0.2, note: 'quiz i*c NaCl' },
    { v: 0.3, calc: () => 3 * 0.1, note: 'quiz i*c CaCl2' },
    { v: 7.43, calc: () => 0.3 * 0.08314 * 298, note: 'quiz pi 0.3 mol/L' }
  ]
});
