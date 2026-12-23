/* W-D08 · Wissen: Reale Gase und der kritische Punkt / 真实气体与临界点 / Real gases and the critical point */
Lab.deep({
  id: 'W-D08',
  lead: {
    de: 'Ein [[ideales_gas]] kann man beliebig zusammendrücken, ohne dass es je flüssig wird. Echte Gase können flüssig werden, weil sich ihre Moleküle anziehen; außerdem brauchen die Moleküle selbst Platz. Durch Druck allein verflüssigen lässt sich ein Gas aber nur unterhalb einer bestimmten Temperatur: der Temperatur am [[kritischer_punkt|kritischen Punkt]].',
    zh: '[[ideales_gas]]可以任意压缩，却永远不会变成液体。真实气体能够液化，是因为它们的分子相互吸引。此外，分子本身也占有空间。但只靠加压使气体液化，只有在某个温度以下才办得到：这就是[[kritischer_punkt|临界点]]的温度。',
    en: 'An [[ideales_gas]] can be compressed as far as you like without ever becoming liquid. Real gases can liquefy because their molecules attract each other. In addition, the molecules themselves take up space. But pressure alone can liquefy a gas only below a certain temperature: the temperature at the [[kritischer_punkt|critical point]].'
  },
  seen: {
    de: `Im Labor steckt 1 mol Kohlenstoffdioxid (CO₂) in einem Zylinder. Daneben siehst du die Zustandsfläche mit den Achsen V, T und p. Du hast zuerst bei 280 K zusammengedrückt. Die Anzeige liefert zum Beispiel:

<table><tr><th>V</th><th>p</th><th>Zustand</th></tr><tr><td>0,40 L</td><td>42,4 bar</td><td>gasförmig</td></tr><tr><td>0,27 L</td><td>52,5 bar</td><td>gasförmig</td></tr><tr><td>0,20 L</td><td>52,8 bar</td><td>35 % flüssig</td></tr><tr><td>0,10 L</td><td>52,8 bar</td><td>90 % flüssig</td></tr><tr><td>0,08 L</td><td>54,9 bar</td><td>flüssig</td></tr><tr><td>0,07 L</td><td>108,9 bar</td><td>flüssig</td></tr></table>

Knapp unter 0,27 L erscheinen die ersten Tropfen. Von da an bleibt der Druck bei 52,8 bar stehen: Das ist der **Dampfdruck**. Nur der flüssige Anteil wächst. Ist alles flüssig, schießt der Druck in die Höhe.

Dann hast du 320 K eingestellt. Bei 0,40 L zeigt das Labor 51,7 bar, bei 0,20 L schon 78,1 bar, bei 0,10 L 100,1 bar und bei 0,07 L 230,6 bar. Der Druck steigt stetig, ohne waagerechtes Stück, und im Zylinder entsteht keine Flüssigkeitsoberfläche. Ab einem Druck über 74 bar nennt die Anzeige das CO₂ ein **überkritisches Fluid**.

Zum Schluss hast du bei einer Temperatur unter 304 K die Van-der-Waals-Schleife und die Isotherme des idealen Gases eingeblendet. Bei 290 K und 0,15 L steht das CO₂ bei 61,1 bar. Ein ideales Gas hätte dort 160,7 bar.`,
    zh: `实验室里，气缸中装着 1 mol 二氧化碳（CO₂）。旁边是以 V、T、p 为坐标轴的状态曲面。你先在 280 K 下压缩气体。读数例如：

<table><tr><th>V</th><th>p</th><th>状态</th></tr><tr><td>0.40 L</td><td>42.4 bar</td><td>气态</td></tr><tr><td>0.27 L</td><td>52.5 bar</td><td>气态</td></tr><tr><td>0.20 L</td><td>52.8 bar</td><td>35 % 为液体</td></tr><tr><td>0.10 L</td><td>52.8 bar</td><td>90 % 为液体</td></tr><tr><td>0.08 L</td><td>54.9 bar</td><td>液态</td></tr><tr><td>0.07 L</td><td>108.9 bar</td><td>液态</td></tr></table>

体积刚小于 0.27 L 时，出现第一批液滴。从这时起压强停在 52.8 bar：这就是**蒸气压**。增大的只是液体所占的比例。一旦全部成为液体，压强便急剧上升。

接着你把温度设为 320 K。0.40 L 时实验室显示 51.7 bar，0.20 L 时已是 78.1 bar，0.10 L 时 100.1 bar，0.07 L 时 230.6 bar。压强持续上升，没有水平段，气缸里也不出现液面。当压强超过 74 bar 时，读数把 CO₂ 称为**超临界流体**。

最后，你在低于 304 K 的温度下显示了范德瓦耳斯回线和理想气体的等温线。290 K、0.15 L 时，CO₂ 的压强是 61.1 bar。理想气体在这里则会有 160.7 bar。`,
    en: `In the lab, 1 mol of carbon dioxide (CO₂) sits in a cylinder. Next to it you see the surface of states with the axes V, T and p. First you compressed the gas at 280 K. The readout gives, for example:

<table><tr><th>V</th><th>p</th><th>state</th></tr><tr><td>0.40 L</td><td>42.4 bar</td><td>gas</td></tr><tr><td>0.27 L</td><td>52.5 bar</td><td>gas</td></tr><tr><td>0.20 L</td><td>52.8 bar</td><td>35 % liquid</td></tr><tr><td>0.10 L</td><td>52.8 bar</td><td>90 % liquid</td></tr><tr><td>0.08 L</td><td>54.9 bar</td><td>liquid</td></tr><tr><td>0.07 L</td><td>108.9 bar</td><td>liquid</td></tr></table>

Just below 0.27 L the first drops appear. From then on the pressure stays at 52.8 bar: this is the **vapour pressure**. Only the liquid fraction grows. Once everything is liquid, the pressure shoots up.

Then you set 320 K. At 0.40 L the lab shows 51.7 bar, at 0.20 L already 78.1 bar, at 0.10 L 100.1 bar and at 0.07 L 230.6 bar. The pressure rises steadily, with no horizontal part, and no liquid surface forms in the cylinder. Once the pressure is above 74 bar, the readout calls the CO₂ a **supercritical fluid**.

Finally, at a temperature below 304 K, you switched on the van der Waals loop and the ideal-gas isotherm. At 290 K and 0.15 L the CO₂ is at 61.1 bar. An ideal gas would have 160.7 bar there.`
  },
  why: {
    de: `Das Modell des idealen Gases tut so, als wären die Moleküle winzige Punkte, die sich nicht beachten. Echte Moleküle sind anders, und zwar in zwei Punkten.

**Sie brauchen Platz.** Von dem Volumen V steht ihnen nicht alles zur Verfügung. Ein Teil b ist durch die Moleküle selbst belegt. Deshalb steht in der Gleichung V − b. Bei sehr kleinem Volumen lässt sich kaum noch etwas zusammendrücken, und der Druck steigt steil.

**Sie ziehen sich an.** Ein Molekül, das gerade auf die Wand zufliegt, wird von seinen Nachbarn zurückgezogen. Es trifft die Wand schwächer, und der Druck ist kleiner. Diesen Abzug beschreibt a/V². Je enger die Moleküle beieinander sind, desto stärker wirkt er.

Stell dir eine volle Tanzfläche vor: Jeder braucht seinen Stehplatz (b), und wer sich an den Händen hält, prallt seltener mit voller Wucht gegen die Wand (a).

Ob das Gas flüssig wird, entscheidet ein **Wettkampf**: Die Anziehung will die Moleküle zusammenhalten, die Wärmebewegung reißt sie auseinander. Bei 280 K ist die Bewegung schwach genug. Drückt man die Moleküle nah zusammen, bleiben viele aneinander hängen: Das Gas kondensiert. Die dabei frei werdende Wärme geht an die Umgebung, so bleibt die Temperatur gleich. Weiteres Zusammendrücken lässt nur mehr Dampf zu Flüssigkeit werden, der Druck des restlichen Dampfes bleibt gleich.

Je höher die Temperatur, desto kürzer ist das waagerechte Stück. Flüssigkeit und Dampf werden sich immer ähnlicher: Die Flüssigkeit wird weniger dicht, der Dampf dichter. Am kritischen Punkt sind beide gleich, die Grenzfläche verschwindet. Darüber gewinnt die Wärmebewegung: Man kann das CO₂ so dicht wie eine Flüssigkeit pressen, aber es trennt sich nie in zwei Teile.`,
    zh: `理想气体模型把分子当作极小的点，彼此互不理睬。真实分子在两点上与此不同。

**分子占有空间。** 体积 V 并不能全部供它们活动，其中 b 这一部分被分子本身占去了。所以方程里写的是 V − b。体积很小时几乎压不动了，压强急剧上升。

**分子相互吸引。** 一个正飞向器壁的分子会被邻近分子往回拉。它撞击器壁的力量变弱，压强就变小。这个扣除量由 a/V² 描述。分子靠得越近，这种作用越强。

想象一个挤满人的舞池：每个人都要有站立的地方（b）；手拉着手的人，很少会全力撞到墙上（a）。

气体能否液化，取决于一场**较量**：吸引力要把分子聚在一起，热运动则要把它们拆开。在 280 K 时热运动足够弱。把分子压得很近，许多分子就粘在一起：气体凝结了。凝结放出的热量传给周围环境，所以温度保持不变。继续压缩只是让更多蒸气变成液体，剩余蒸气的压强不变。

温度越高，水平段越短。液体和蒸气变得越来越相像：液体密度变小，蒸气密度变大。在临界点两者完全相同，界面消失。高于临界温度时热运动占了上风：可以把 CO₂ 压得像液体一样致密，但它永远不会分成两部分。`,
    en: `The ideal-gas model pretends that molecules are tiny points that ignore each other. Real molecules differ in two ways.

**They take up space.** Not all of the volume V is available to them. A part b is occupied by the molecules themselves. That is why the equation contains V − b. At very small volume hardly anything can be squeezed any further, and the pressure rises steeply.

**They attract each other.** A molecule flying towards the wall is pulled back by its neighbours. It hits the wall more weakly, so the pressure is smaller. This deduction is described by a/V². The closer the molecules are, the stronger it is.

Imagine a crowded dance floor: everyone needs a spot to stand (b), and people holding hands rarely crash into the wall at full force (a).

Whether the gas becomes liquid is decided by a **contest**: attraction tries to hold the molecules together, thermal motion tears them apart. At 280 K the motion is weak enough. If you push the molecules close together, many of them stick: the gas condenses. The heat released goes to the surroundings, so the temperature stays the same. Further compression only turns more vapour into liquid, and the pressure of the remaining vapour stays the same.

The higher the temperature, the shorter the horizontal part. Liquid and vapour become more and more alike: the liquid gets less dense, the vapour denser. At the critical point the two are the same and the interface disappears. Above it thermal motion wins: you can squeeze the CO₂ as dense as a liquid, but it never separates into two parts.`
  },
  formula: {
    intro: {
      de: 'Die Van-der-Waals-Gleichung ist die Gleichung des idealen Gases mit zwei Korrekturen. Sie gilt hier für 1 mol Gas und ist ein Modell: Echte Gase folgen ihr nur ungefähr.',
      zh: '范德瓦耳斯方程就是加了两项修正的理想气体方程。这里写的是 1 mol 气体的形式，而且它是一个模型：真实气体只是大致符合。',
      en: 'The van der Waals equation is the ideal-gas equation with two corrections. Here it is written for 1 mol of gas, and it is a model: real gases follow it only approximately.'
    },
    eq: '(p + a/V²) · (V − b) = R · T',
    read: {
      de: 'p plus a durch V Quadrat, mal V minus b, gleich R mal T. Nach p aufgelöst: p = R · T / (V − b) − a / V².',
      zh: 'p 加上 V 平方分之 a，乘以 V 减 b，等于 R 乘 T。解出 p：p = R · T / (V − b) − a / V²。',
      en: 'p plus a over V squared, times V minus b, equals R times T. Solved for p: p = R · T / (V − b) − a / V².'
    },
    symbols: [
      ['p', { de: 'Druck in bar', zh: '压强，单位 bar', en: 'pressure in bar' }],
      ['V', { de: 'Volumen von 1 mol Gas in L', zh: '1 mol 气体的体积，单位 L', en: 'volume of 1 mol of gas in L' }],
      ['T', { de: 'Temperatur in K', zh: '温度，单位 K', en: 'temperature in K' }],
      ['R', { de: 'Gaskonstante: 0,08314 L·bar/(mol·K)', zh: '气体常数：0.08314 L·bar/(mol·K)', en: 'gas constant: 0.08314 L·bar/(mol·K)' }],
      ['a', { de: 'Maß für die Anziehung; CO₂: 3,64 L²·bar/mol²', zh: '吸引强弱的量度；CO₂：3.64 L²·bar/mol²', en: 'measure of the attraction; CO₂: 3.64 L²·bar/mol²' }],
      ['b', { de: 'Eigenvolumen der Moleküle; CO₂: 0,0427 L/mol', zh: '分子的自身体积；CO₂：0.0427 L/mol', en: 'own volume of the molecules; CO₂: 0.0427 L/mol' }]
    ],
    example: {
      de: `Für 1 mol CO₂ bei 280 K und V = 0,40 L:

R · T / (V − b) = 0,08314 · 280 / (0,40 − 0,0427) bar ≈ 65,2 bar

a / V² = 3,64 / 0,40² bar ≈ 22,8 bar

p = 65,2 bar − 22,8 bar = **42,4 bar**, genau wie in der Anzeige.

Ein ideales Gas hätte p = R · T / V = 58,2 bar. Die Anziehung senkt den Druck hier stärker, als das Eigenvolumen ihn erhöht.

Vorsicht: Im Zweiphasengebiet darfst du V nicht einfach in die Gleichung einsetzen. Dort gilt der waagerechte Dampfdruck, die Gleichung allein liefert die Schleife.`,
      zh: `1 mol CO₂，280 K，V = 0.40 L：

R · T / (V − b) = 0.08314 · 280 / (0.40 − 0.0427) bar ≈ 65.2 bar

a / V² = 3.64 / 0.40² bar ≈ 22.8 bar

p = 65.2 bar − 22.8 bar = **42.4 bar**，与读数完全一致。

理想气体则有 p = R · T / V = 58.2 bar。在这里，吸引使压强降低的量超过了自身体积使它升高的量。

注意：在两相区不能直接把 V 代入方程。那里压强是水平的蒸气压，单用方程得到的是回线。`,
      en: `For 1 mol of CO₂ at 280 K and V = 0.40 L:

R · T / (V − b) = 0.08314 · 280 / (0.40 − 0.0427) bar ≈ 65.2 bar

a / V² = 3.64 / 0.40² bar ≈ 22.8 bar

p = 65.2 bar − 22.8 bar = **42.4 bar**, exactly as in the readout.

An ideal gas would have p = R · T / V = 58.2 bar. Here the attraction lowers the pressure more than the molecules' own volume raises it.

Careful: in the two-phase region you must not simply put V into the equation. There the horizontal vapour pressure applies; the equation alone gives the loop.`
    },
    deeper: {
      de: `Am kritischen Punkt hat die Isotherme eine waagerechte Wendestelle: Die erste und die zweite Ableitung von p nach V sind null. Daraus folgt für das Modell:

V_k = 3 · b ≈ 0,128 L, T_k = 8 · a / (27 · R · b) ≈ 304 K, p_k = a / (27 · b²) ≈ 74 bar.

Die Maxwell-Konstruktion legt den Dampfdruck so fest, dass die Schleife oberhalb und unterhalb der waagerechten Linie gleich große Flächen einschließt. Echtes CO₂ hat T_k ≈ 304 K und p_k ≈ 74 bar; a und b sind so gewählt, dass das passt. Der Dampfdruck bei 280 K ist im Modell mit 52,8 bar aber deutlich höher als gemessen (etwa 42 bar).`,
      zh: `在临界点，等温线有一个水平拐点：p 对 V 的一阶和二阶导数都为零。由此在该模型中得到：

V_k = 3 · b ≈ 0.128 L，T_k = 8 · a / (27 · R · b) ≈ 304 K，p_k = a / (27 · b²) ≈ 74 bar。

麦克斯韦等面积法则这样确定蒸气压：回线在水平线上方和下方围成的面积相等。真实 CO₂ 的 T_k ≈ 304 K，p_k ≈ 74 bar；a 和 b 正是按此选取的。但模型给出的 280 K 蒸气压 52.8 bar 明显高于实测值（约 42 bar）。`,
      en: `At the critical point the isotherm has a horizontal point of inflection: the first and second derivatives of p with respect to V are zero. For the model this gives:

V_c = 3 · b ≈ 0.128 L, T_c = 8 · a / (27 · R · b) ≈ 304 K, p_c = a / (27 · b²) ≈ 74 bar.

The Maxwell construction fixes the vapour pressure so that the loop encloses equal areas above and below the horizontal line. Real CO₂ has T_c ≈ 304 K and p_c ≈ 74 bar; a and b are chosen to fit this. But the model's vapour pressure at 280 K, 52.8 bar, is clearly higher than the measured one (about 42 bar).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit genug Druck wird jedes Gas flüssig.“', zh: '“只要压强足够大，任何气体都能液化。”', en: '"With enough pressure every gas becomes liquid."' },
      fix: {
        de: 'Nur unterhalb der kritischen Temperatur. Stickstoff hat T_k ≈ 126 K (−147 °C). Bei Zimmertemperatur bleibt er auch bei 200 bar ohne Flüssigkeit. Man muss ihn zuerst stark abkühlen.',
        zh: '只有在临界温度以下才行。氮气的 T_k ≈ 126 K（−147 °C）。在室温下即使加到 200 bar 也不会出现液体。必须先把它大大冷却。',
        en: 'Only below the critical temperature. Nitrogen has T_c ≈ 126 K (−147 °C). At room temperature no liquid appears even at 200 bar. It has to be cooled strongly first.'
      }
    },
    {
      claim: { de: '„Beim Zusammendrücken steigt der Druck eines Gases immer.“', zh: '“压缩气体时，压强总是升高。”', en: '"Compressing a gas always raises its pressure."' },
      fix: {
        de: 'Im Zweiphasengebiet nicht: Bei 280 K zeigt das Labor bei 0,20 L und bei 0,10 L denselben Druck von 52,8 bar. Statt dass der Druck steigt, kondensiert mehr Gas. Das gilt, solange die Temperatur gleich bleibt.',
        zh: '在两相区并非如此：280 K 时，实验室在 0.20 L 和 0.10 L 处显示同样的压强 52.8 bar。压强没有升高，而是有更多气体凝结。前提是温度保持不变。',
        en: 'Not in the two-phase region: at 280 K the lab shows the same pressure, 52.8 bar, at 0.20 L and at 0.10 L. Instead of the pressure rising, more gas condenses. This holds as long as the temperature stays the same.'
      }
    },
    {
      claim: { de: '„Ein überkritisches Fluid ist einfach eine sehr heiße Flüssigkeit.“', zh: '“超临界流体就是很热的液体。”', en: '"A supercritical fluid is just a very hot liquid."' },
      fix: {
        de: 'Eine Flüssigkeit hat eine Oberfläche zum Dampf. Das überkritische Fluid hat keine: Es füllt den ganzen Raum wie ein Gas, kann aber so dicht wie eine Flüssigkeit sein. Und sehr heiß muss es nicht sein: Bei CO₂ genügen mehr als 31 °C und mehr als 74 bar.',
        zh: '液体和它的蒸气之间有液面。超临界流体没有：它像气体一样充满整个空间，却可以像液体一样致密。而且它不一定很热：对 CO₂ 来说，高于 31 °C 和高于 74 bar 就够了。',
        en: 'A liquid has a surface towards its vapour. A supercritical fluid has none: it fills the whole space like a gas but can be as dense as a liquid. And it need not be very hot: for CO₂, more than 31 °C and more than 74 bar are enough.'
      }
    },
    {
      claim: { de: '„Die Schleife der Gleichung zeigt, dass der Druck beim Verflüssigen erst steigt und dann fällt.“', zh: '“方程的回线说明，液化时压强先升后降。”', en: '"The loop of the equation shows that during liquefaction the pressure first rises and then falls."' },
      fix: {
        de: 'Ein Stück, auf dem der Druck beim Zusammendrücken fällt, ist instabil. Im Gleichgewicht folgt das CO₂ der waagerechten Linie, die die Schleife in zwei gleich große Flächen teilt.',
        zh: '压缩时压强反而下降的那一段是不稳定的。在平衡状态下，CO₂ 沿着水平线变化，这条线把回线分成面积相等的两部分。',
        en: 'A stretch on which the pressure falls on compression is unstable. In equilibrium the CO₂ follows the horizontal line that cuts the loop into two equal areas.'
      }
    }
  ],
  life: {
    de: `**Feuerzeug:** Butan hat eine kritische Temperatur weit über Zimmertemperatur, lässt sich dort also durch Druck verflüssigen. Sein Dampfdruck ist zudem klein: Schon wenige bar genügen, und im durchsichtigen Feuerzeug siehst du die Flüssigkeit.

**Gasflaschen:** In einer Stickstoffflasche ist bei Zimmertemperatur nur Gas. In einem CO₂-Feuerlöscher ist unterhalb von 31 °C dagegen verflüssigtes CO₂ unter hohem Druck.

**Kaffee ohne Koffein:** Überkritisches CO₂ dringt wie ein Gas in die Bohnen ein und löst das Koffein wie eine Flüssigkeit. Senkt man danach den Druck, entweicht das CO₂ als Gas aus den Bohnen.

Dass Dampf kondensieren kann, sieht man auch am Himmel. Darum geht es als Nächstes: **Luftfeuchte, Taupunkt und Wolken**.`,
    zh: `**打火机：** 丁烷的临界温度远高于室温，因此在室温下可以靠加压使它液化。而且它的蒸气压很小：几个 bar 就够了，在透明打火机里能看见液体。

**气瓶：** 室温下的氮气瓶里只有气体。而在 31 °C 以下的 CO₂ 灭火器里，是高压下的液态 CO₂。

**脱咖啡因的咖啡：** 超临界 CO₂ 像气体一样钻进咖啡豆，又像液体一样把咖啡因溶解出来。之后降低压强，CO₂ 就以气体形式从豆子里逸出。

蒸气会凝结，在天空中也能看到。下一课讲的就是：**湿度、露点与云**。`,
    en: `**Lighter:** butane has a critical temperature far above room temperature, so it can be liquefied there by pressure. Its vapour pressure is also small: just a few bar are enough, and in a see-through lighter you can watch the liquid.

**Gas cylinders:** a nitrogen cylinder at room temperature holds only gas. A CO₂ fire extinguisher below 31 °C, however, holds liquefied CO₂ under high pressure.

**Decaffeinated coffee:** supercritical CO₂ gets into the beans like a gas and dissolves the caffeine like a liquid. When the pressure is then lowered, the CO₂ escapes from the beans as a gas.

You can also see in the sky that vapour can condense. That is the next topic: **Humidity, dew point and clouds**.`
  },
  quiz: [
    {
      q: { de: 'Bei 280 K wird CO₂ in diesem Modell von 0,20 L auf 0,10 L zusammengedrückt, die Temperatur bleibt gleich. Was zeigt das Labor?', zh: '在本模型中，280 K 下把 CO₂ 从 0.20 L 压缩到 0.10 L，温度保持不变。实验室显示什么？', en: 'In this model, CO₂ at 280 K is compressed from 0.20 L to 0.10 L at constant temperature. What does the lab show?' },
      options: [
        { de: 'Der Druck bleibt bei 52,8 bar, der flüssige Anteil wächst von 35 % auf 90 %.', zh: '压强保持 52.8 bar，液体比例从 35 % 增加到 90 %。', en: 'The pressure stays at 52.8 bar; the liquid fraction grows from 35 % to 90 %.' },
        { de: 'Der Druck verdoppelt sich, wie bei einem idealen Gas.', zh: '压强像理想气体一样加倍。', en: 'The pressure doubles, as for an ideal gas.' },
        { de: 'Alles wird sofort flüssig, und der Druck fällt auf null.', zh: '气体立即全部液化，压强降为零。', en: 'Everything becomes liquid at once and the pressure drops to zero.' }
      ],
      answer: 0,
      explain: { de: 'Beide Volumen liegen im Zweiphasengebiet. Dort ist der Druck der Dampfdruck, und nur die Mengen von Flüssigkeit und Dampf ändern sich.', zh: '两个体积都在两相区内。那里压强就是蒸气压，改变的只是液体和蒸气的量。', en: 'Both volumes lie in the two-phase region. There the pressure is the vapour pressure, and only the amounts of liquid and vapour change.' }
    },
    {
      q: { de: 'Warum ist der Druck bei 280 K und 0,40 L kleiner als beim idealen Gas?', zh: '为什么在 280 K、0.40 L 时，压强比理想气体小？', en: 'Why is the pressure at 280 K and 0.40 L smaller than for an ideal gas?' },
      options: [
        { de: 'Die Anziehung der Moleküle wirkt hier stärker als ihr Eigenvolumen.', zh: '分子间吸引的影响在这里超过了自身体积的影响。', en: 'The attraction between the molecules outweighs their own volume here.' },
        { de: 'Das Eigenvolumen der Moleküle senkt den Druck.', zh: '分子的自身体积使压强降低。', en: 'The molecules\' own volume lowers the pressure.' },
        { de: 'Ein Teil des CO₂ ist schon flüssig.', zh: '一部分 CO₂ 已经变成液体。', en: 'Part of the CO₂ is already liquid.' }
      ],
      answer: 0,
      explain: { de: 'Das Eigenvolumen b allein würde den Druck erhöhen. Der Abzug a/V² ist mit 22,8 bar aber größer. Bei 0,40 L ist das CO₂ noch vollständig gasförmig.', zh: '单看自身体积 b，压强应当升高。但扣除量 a/V² 为 22.8 bar，作用更大。在 0.40 L 时 CO₂ 仍全部为气态。', en: 'The own volume b alone would raise the pressure. But the deduction a/V², 22.8 bar, is larger. At 0.40 L the CO₂ is still entirely gas.' }
    },
    {
      q: { de: 'Ein Stoff hat die kritische Temperatur 190 K. Kann man ihn bei 290 K allein durch Druck verflüssigen?', zh: '某物质的临界温度为 190 K。在 290 K 时能否只靠加压使它液化？', en: 'A substance has a critical temperature of 190 K. Can it be liquefied at 290 K by pressure alone?' },
      options: [
        { de: 'Nein, 290 K liegt über der kritischen Temperatur.', zh: '不能，290 K 高于临界温度。', en: 'No, 290 K is above the critical temperature.' },
        { de: 'Ja, man braucht nur einen genügend großen Druck.', zh: '能，只需要足够大的压强。', en: 'Yes, you just need a large enough pressure.' },
        { de: 'Ja, weil 290 K größer als 190 K ist.', zh: '能，因为 290 K 大于 190 K。', en: 'Yes, because 290 K is greater than 190 K.' }
      ],
      answer: 0,
      explain: { de: 'Oberhalb von T_k entsteht keine Grenze zwischen Flüssigkeit und Gas. Erst unter 190 K kann man den Stoff durch Druck verflüssigen.', zh: '高于 T_k 时不会形成液体与气体的分界。只有低于 190 K，才能靠加压使它液化。', en: 'Above T_c no boundary between liquid and gas forms. Only below 190 K can the substance be liquefied by pressure.' }
    }
  ],
  ledger: (() => {
    const R = 0.08314, a = 3.64, b = 0.04267;
    const p = (V, T) => R * T / (V - b) - a / (V * V);
    const sat = T => {
      const root = (lo, hi, q) => { let fl = p(lo, T) - q; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2, fm = p(m, T) - q; if (Math.sign(fm) === Math.sign(fl)) { lo = m; fl = fm; } else hi = m; } return (lo + hi) / 2; };
      let Vmin = 0, Vmax = 0, pmin = 0, pmax = 0, prev = p(b * 1.02, T), dir = -1;
      for (let V = b * 1.02; V < 3; V += 0.0002) { const q = p(V, T); if (dir < 0 && q > prev) { Vmin = V; pmin = prev; dir = 1; } else if (dir > 0 && q < prev) { Vmax = V; pmax = prev; break; } prev = q; }
      let lo = Math.max(pmin, 1e-4), hi = pmax, Vl = 0, Vg = 0, ps = 0;
      for (let i = 0; i < 60; i++) { ps = (lo + hi) / 2; Vl = root(b * 1.0001, Vmin, ps); Vg = root(Vmax, 50, ps); const ar = R * T * Math.log((Vg - b) / (Vl - b)) + a * (1 / Vg - 1 / Vl) - ps * (Vg - Vl); if (ar > 0) lo = ps; else hi = ps; }
      return { p: ps, Vl, Vg };
    };
    const x = (V, T) => { const s = sat(T); return (s.Vg - V) / (s.Vg - s.Vl) * 100; };
    return [
      { v: 42.4, calc: () => p(0.4, 280), note: 'p at 280 K, 0.40 L' },
      { v: 52.5, calc: () => p(0.27, 280), note: 'p at 280 K, 0.27 L (gas)' },
      { v: 52.8, calc: () => sat(280).p, note: 'vapour pressure at 280 K' },
      { v: 35, calc: () => x(0.2, 280), note: 'liquid fraction at 0.20 L, %' },
      { v: 90, calc: () => x(0.1, 280), note: 'liquid fraction at 0.10 L, %' },
      { v: 54.9, calc: () => p(0.08, 280), note: 'p at 0.08 L' },
      { v: 108.9, calc: () => p(0.07, 280), note: 'p at 0.07 L' },
      { v: 51.7, calc: () => p(0.4, 320), note: 'p at 320 K, 0.40 L' },
      { v: 78.1, calc: () => p(0.2, 320), note: 'p at 320 K, 0.20 L' },
      { v: 100.1, calc: () => p(0.1, 320), note: 'p at 320 K, 0.10 L' },
      { v: 230.6, calc: () => p(0.07, 320), note: 'p at 320 K, 0.07 L' },
      { v: 74, calc: () => a / (27 * b * b), note: 'critical pressure of the model' },
      { v: 304, calc: () => 8 * a / (27 * R * b), note: 'critical temperature of the model' },
      { v: 0.128, calc: () => 3 * b, note: 'critical volume' },
      { v: 61.1, calc: () => sat(290).p, note: 'vapour pressure at 290 K (V = 0.15 L)' },
      { v: 160.7, calc: () => R * 290 / 0.15, note: 'ideal gas at 290 K, 0.15 L' },
      { v: 65.2, calc: () => R * 280 / (0.4 - 0.0427), note: 'first term of the example' },
      { v: 22.8, calc: () => a / 0.16, note: 'a/V² at 0.40 L' },
      { v: 58.2, calc: () => R * 280 / 0.4, note: 'ideal gas at 280 K, 0.40 L' },
      { v: 31, calc: () => 8 * a / (27 * R * b) - 273.15, approx: true, note: 'critical temperature in °C' }
    ];
  })()
});
