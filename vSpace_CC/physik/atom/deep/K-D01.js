/* K-D01 · Wissen: Kernspaltung und Kernfusion / 核裂变与核聚变 / Fission and fusion */
Lab.deep({
  id: 'K-D01',
  lead: {
    de: 'Aus Atomkernen lässt sich auf zwei Wegen Energie gewinnen: Man **spaltet** sehr schwere Kerne ([[kernspaltung]]) oder **verschmilzt** sehr leichte ([[kernfusion]]). Beide Male sind die neuen Kerne fester gebunden als die alten, und die Differenz wird frei.',
    zh: '从原子核中获取能量有两条途径：让很重的原子核**分裂**（[[kernspaltung]]），或者让很轻的原子核**聚合**（[[kernfusion]]）。两种情况下，新的原子核都比原来的结合得更紧，差值被释放出来。',
    en: 'There are two ways to get energy out of atomic nuclei: **split** very heavy nuclei ([[kernspaltung]]) or **join** very light ones ([[kernfusion]]). Both times the new nuclei are more tightly bound than the old ones, and the difference is released.'
  },
  seen: {
    de: `Im Wasserbecken standen Brennstäbe, dazwischen die dunklen Steuerstäbe. Du hast mit 200 Neutronen begonnen und Generation für Generation gezählt. Je mehr Neutronen, desto heller leuchtete der Reaktorkern im Modell. Im Mittel erwartet man nach 10 Generationen:

<table><tr><th>Steuerstäbe</th><th>k</th><th>Neutronen</th></tr><tr><td>herausgezogen</td><td>1,25</td><td>rund 1860</td></tr><tr><td>halb eingefahren</td><td>1,00</td><td>rund 200</td></tr><tr><td>ganz eingefahren</td><td>0,70</td><td>rund 6</td></tr></table>

Deine Zahlen weichen davon ab, weil jede Spaltung zufällig ist.

Dann kam das Diagramm mit der Bindungsenergie pro Nukleon. Bei der Spaltung führen die Pfeile von U-235 (7,591 MeV) zu Ba-141 (8,326 MeV) und Kr-92 (8,513 MeV), mit Q ≈ 173 MeV. Bei der Fusion führen sie von H-2 (1,112 MeV) und H-3 (2,827 MeV) zu He-4 (7,074 MeV), mit Q ≈ 17,6 MeV. Alle Pfeile zeigen nach oben. Den genauen Wert eines Kerns nennt die Anzeige, wenn du ihn auswählst.`,
    zh: `水池里立着燃料棒，中间是深色的控制棒。你从 200 个中子开始，一代一代地数。中子越多，模型中的堆芯就越亮。10 代之后，平均可以预期：

<table><tr><th>控制棒</th><th>k</th><th>中子数</th></tr><tr><td>拔出</td><td>1.25</td><td>约 1860</td></tr><tr><td>插入一半</td><td>1.00</td><td>约 200</td></tr><tr><td>全部插入</td><td>0.70</td><td>约 6</td></tr></table>

你得到的数字会有偏差，因为每一次裂变都是随机的。

接着是比结合能图。裂变时，箭头从 U-235（7.591 MeV）指向 Ba-141（8.326 MeV）和 Kr-92（8.513 MeV），Q ≈ 173 MeV。聚变时，箭头从 H-2（1.112 MeV）和 H-3（2.827 MeV）指向 He-4（7.074 MeV），Q ≈ 17.6 MeV。所有箭头都向上。选中某个原子核时，读数会给出它的精确数值。`,
    en: `Fuel rods stood in the water pool, with the dark control rods between them. You started with 200 neutrons and counted generation by generation. The more neutrons, the brighter the model core glowed. On average you expect after 10 generations:

<table><tr><th>Control rods</th><th>k</th><th>Neutrons</th></tr><tr><td>pulled out</td><td>1.25</td><td>about 1860</td></tr><tr><td>half in</td><td>1.00</td><td>about 200</td></tr><tr><td>fully in</td><td>0.70</td><td>about 6</td></tr></table>

Your numbers differ from these, because every fission is random.

Then came the diagram of binding energy per nucleon. For fission the arrows lead from U-235 (7.591 MeV) to Ba-141 (8.326 MeV) and Kr-92 (8.513 MeV), with Q ≈ 173 MeV. For fusion they lead from H-2 (1.112 MeV) and H-3 (2.827 MeV) to He-4 (7.074 MeV), with Q ≈ 17.6 MeV. All arrows point upwards. The readout gives the exact value of a nucleus when you select it.`
  },
  why: {
    de: `Im Kern wirken zwei Kräfte gegeneinander. Die **Kernkraft** zieht Protonen und Neutronen sehr stark an, reicht aber nur bis zu den nächsten Nachbarn. Die **elektrische Abstoßung** der Protonen wirkt dagegen durch den ganzen Kern.

In kleinen Kernen sitzen viele Teilchen an der Oberfläche und haben wenige Nachbarn. Verschmelzen zwei leichte Kerne, bekommen die Teilchen mehr Nachbarn und sind fester gebunden. In sehr großen Kernen wird dagegen die Abstoßung stark. Teilt sich ein solcher Kern, wird sie kleiner. Dazwischen, bei Eisen und Nickel, liegt die günstigste Größe.

**Fester gebunden** heißt: Man bräuchte mehr Energie, um den Kern wieder zu zerlegen. Genau diese zusätzliche Energie wurde vorher abgegeben. Vergleiche eine Kugel, die in eine tiefere Mulde rollt: Unten liegt sie fester, und beim Hinunterrollen hat sie Energie abgegeben.

Damit sich ein U-235-Kern spaltet, muss er in der Regel erst ein Neutron einfangen. Das Neutron ist ungeladen und wird deshalb nicht abgestoßen. Bei der [[kettenreaktion]] lösen die 2 bis 3 neuen Neutronen weitere Spaltungen aus. Entscheidend ist der [[multiplikationsfaktor]] k: Wie viele davon spalten im Mittel wirklich wieder einen Kern? Die anderen entweichen oder werden eingefangen.

Für die Fusion müssen sich zwei positive Kerne so nahe kommen, dass die Kernkraft greift. Das gelingt nur, wenn sie sehr schnell sind, also bei extrem hoher Temperatur.

**Warum lässt sich ein Reaktor überhaupt regeln?** Die meisten neuen Neutronen entstehen sofort. Ein kleiner Teil, weniger als 1 %, kommt aber verzögert, im Mittel einige Sekunden später, aus den zerfallenden Bruchstücken. Ein Reaktor wird so betrieben, dass die sofortigen Neutronen allein nicht ausreichen: Erst mit diesen Nachzüglern ist er kritisch. Dadurch ändert sich die Leistung langsam genug, um sie mit den Steuerstäben zu regeln.

Der Moderator wirkt wie beim Billard: Das schnelle Neutron stößt mehrmals mit den Wasserstoffkernen im Wasser zusammen. Weil diese etwa gleich schwer sind wie das Neutron, verliert es dabei viel Tempo. Langsame Neutronen spalten U-235 viel häufiger.`,
    zh: `原子核里有两种力在较量。**核力**把质子和中子极强地吸在一起，但只能作用到紧挨着的邻居。而质子之间的**电斥力**却贯穿整个原子核。

在小原子核里，很多粒子处在表面，邻居很少。两个轻核聚合后，粒子的邻居变多，结合得更紧。在很大的原子核里，斥力变得很强；这样的核分裂以后，斥力就减小了。两者之间，在铁和镍附近，是最有利的大小。

**结合得更紧**的意思是：要把原子核重新拆开需要更多能量。这部分多出来的能量，在形成时已经放出去了。可以比作一个滚进更深坑里的球：在底部它陷得更牢，往下滚的时候已经放出了能量。

U-235 原子核通常要俘获一个中子后才会分裂。中子不带电，不会被排斥。在[[kettenreaktion]]中，新产生的 2 到 3 个中子又引起新的裂变。关键在于[[multiplikationsfaktor]] k：其中平均有几个真的又使原子核裂变？其余的逃逸或被俘获。

要发生聚变，两个带正电的原子核必须靠得足够近，让核力起作用。只有它们运动得非常快，也就是温度极高时，才能做到。

**反应堆为什么能够控制？**大多数新中子是立即产生的。但有一小部分（不到 1%）是延迟放出的，平均要过几秒钟才从衰变的裂变碎片中出来。反应堆的运行方式是：单靠立即产生的中子不够，只有算上这些“迟到者”才达到临界。因此功率变化得足够慢，可以用控制棒来调节。

慢化剂的作用就像打台球：快中子与水中的氢原子核多次碰撞。由于氢原子核和中子差不多重，中子的速度很快降下来。慢中子使 U-235 裂变的机会大得多。`,
    en: `Two forces compete in a nucleus. The **nuclear force** pulls protons and neutrons together very strongly, but only reaches the nearest neighbours. The **electric repulsion** between the protons, however, acts right across the nucleus.

In small nuclei many particles sit at the surface and have few neighbours. When two light nuclei fuse, the particles get more neighbours and are bound more tightly. In very large nuclei the repulsion becomes strong. When such a nucleus divides, it gets smaller. In between, at iron and nickel, lies the most favourable size.

**More tightly bound** means: you would need more energy to take the nucleus apart again. Exactly this extra energy was given off before. Compare a ball rolling into a deeper hollow: at the bottom it sits more firmly, and on the way down it gave off energy.

For a U-235 nucleus to split, it normally has to capture a neutron first. The neutron is uncharged and so is not repelled. In the [[kettenreaktion]] the 2 to 3 new neutrons trigger further fissions. What counts is the [[multiplikationsfaktor]] k: how many of them on average really split another nucleus? The others escape or are captured.

For fusion, two positive nuclei must come so close that the nuclear force takes hold. This only works if they are very fast, that is, at an extremely high temperature.

**Why can a reactor be controlled at all?** Most new neutrons appear at once. But a small part, less than 1%, is delayed and comes out of the decaying fragments, on average several seconds later. A reactor is run so that the prompt neutrons alone are not enough: it is critical only with these latecomers. So the power changes slowly enough to be regulated with the control rods.

The moderator works like billiards: the fast neutron collides several times with the hydrogen nuclei in the water. Because these are about as heavy as the neutron, it loses a lot of speed. Slow neutrons split U-235 far more often.`
  },
  formula: {
    intro: {
      de: 'Zwei Rechnungen gehören zum Experiment: wie die Neutronenzahl wächst oder schrumpft, und wie viel Energie eine Reaktion liefert.',
      zh: '实验中有两种计算：中子数怎样增长或减少，以及一个反应放出多少能量。',
      en: 'Two calculations belong to the experiment: how the number of neutrons grows or shrinks, and how much energy a reaction gives.'
    },
    eq: { de: 'N_n = N_0 · kⁿ    Q = B_nachher − B_vorher', zh: 'N_n = N_0 · kⁿ    Q = B_后 − B_前', en: 'N_n = N_0 · kⁿ    Q = B_after − B_before' },
    read: {
      de: 'Neutronenzahl nach n Generationen gleich Anfangszahl mal k hoch n. Frei werdende Energie gleich gesamte Bindungsenergie nachher minus vorher.',
      zh: 'n 代后的中子数等于初始数乘以 k 的 n 次方。放出的能量等于反应后的总结合能减去反应前的总结合能。',
      en: 'Number of neutrons after n generations equals the starting number times k to the power n. Energy released equals total binding energy afterwards minus before.'
    },
    symbols: [
      ['N_0, N_n', { de: 'Neutronen am Anfang und nach n Generationen (Mittelwert)', zh: '开始时和 n 代后的中子数（平均值）', en: 'neutrons at the start and after n generations (mean value)' }],
      ['k', { de: 'Multiplikationsfaktor (ohne Einheit)', zh: '增殖系数（无单位）', en: 'multiplication factor (no unit)' }],
      ['Q', { de: 'frei werdende Energie in MeV', zh: '放出的能量，单位 MeV', en: 'energy released in MeV' }],
      ['B', { de: 'gesamte Bindungsenergie aller Kerne in MeV (ein freies Neutron zählt 0)', zh: '所有原子核的总结合能，单位 MeV（自由中子记为 0）', en: 'total binding energy of all nuclei in MeV (a free neutron counts 0)' }]
    ],
    example: {
      de: `**Steuerstäbe heraus:** N = 200 · 1,25¹⁰ ≈ 1860. **Ganz eingefahren:** N = 200 · 0,70¹⁰ ≈ 6.

**Fusion:** Die gesamte Bindungsenergie ist „pro Nukleon“ mal Nukleonenzahl. He-4: 28,3 MeV, H-2: 2,2 MeV, H-3: 8,5 MeV. Also Q = 28,3 MeV − 2,2 MeV − 8,5 MeV = **17,6 MeV**.

**Spaltung:** Q = 1174,0 MeV + 783,2 MeV − 1783,9 MeV ≈ **173 MeV**.

**Pro Nukleon:** 17,6 MeV / 5 ≈ 3,5 MeV bei der Fusion, 173 MeV / 236 ≈ 0,7 MeV bei der Spaltung.`,
      zh: `**控制棒拔出：**N = 200 · 1.25¹⁰ ≈ 1860。**全部插入：**N = 200 · 0.70¹⁰ ≈ 6。

**聚变：**总结合能等于比结合能乘以核子数。He-4：28.3 MeV，H-2：2.2 MeV，H-3：8.5 MeV。所以 Q = 28.3 MeV − 2.2 MeV − 8.5 MeV = **17.6 MeV**。

**裂变：**Q = 1174.0 MeV + 783.2 MeV − 1783.9 MeV ≈ **173 MeV**。

**按每个核子：**聚变为 17.6 MeV / 5 ≈ 3.5 MeV，裂变为 173 MeV / 236 ≈ 0.7 MeV。`,
      en: `**Rods out:** N = 200 · 1.25¹⁰ ≈ 1860. **Fully in:** N = 200 · 0.70¹⁰ ≈ 6.

**Fusion:** the total binding energy is "per nucleon" times the number of nucleons. He-4: 28.3 MeV, H-2: 2.2 MeV, H-3: 8.5 MeV. So Q = 28.3 MeV − 2.2 MeV − 8.5 MeV = **17.6 MeV**.

**Fission:** Q = 1174.0 MeV + 783.2 MeV − 1783.9 MeV ≈ **173 MeV**.

**Per nucleon:** 17.6 MeV / 5 ≈ 3.5 MeV for fusion, 173 MeV / 236 ≈ 0.7 MeV for fission.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei k = 1 passiert nichts mehr.“', zh: '“k = 1 时就什么都不发生了。”', en: '"With k = 1 nothing happens any more."' },
      fix: {
        de: 'Doch: Es werden ständig Kerne gespalten, nur in jeder Generation im Mittel gleich viele. Der Reaktor liefert dann eine gleichbleibende Leistung.',
        zh: '不对：原子核仍在不断裂变，只是每一代的次数平均一样多。这时反应堆输出恒定的功率。',
        en: 'It does: nuclei keep splitting, just on average the same number in every generation. The reactor then delivers a constant power.'
      }
    },
    {
      claim: { de: '„Bei Spaltung und Fusion verschwinden Nukleonen und werden zu Energie.“', zh: '“裂变和聚变时，有核子消失，变成了能量。”', en: '"In fission and fusion, nucleons vanish and turn into energy."' },
      fix: {
        de: 'Kein Nukleon verschwindet: Vor und nach der Spaltung sind es 236, bei der Fusion 5. Sie sind nur anders und fester gebunden. Was das für die Masse bedeutet, zeigt die nächste Lektion.',
        zh: '没有任何核子消失：裂变前后都是 236 个，聚变前后都是 5 个。它们只是换了组合方式，结合得更紧。这对质量意味着什么，下一课会讲。',
        en: 'No nucleon vanishes: there are 236 before and after the fission, and 5 in the fusion. They are only arranged differently and bound more tightly. What this means for the mass is shown in the next lesson.'
      }
    },
    {
      claim: { de: '„Die Fusion liefert weniger Energie, denn 17,6 MeV sind weniger als 173 MeV.“', zh: '“聚变放出的能量更少，因为 17.6 MeV 小于 173 MeV。”', en: '"Fusion gives less energy, because 17.6 MeV is less than 173 MeV."' },
      fix: {
        de: 'Pro Reaktion ja. Aber in einem Kilogramm Brennstoff aus H-2 und H-3 können viel mehr Reaktionen ablaufen als in einem Kilogramm U-235. Pro Nukleon, also etwa pro Masse, liefert diese Fusion rund fünfmal so viel wie die sofort frei werdende Spaltungsenergie.',
        zh: '按每次反应算确实如此。但一千克由 H-2 和 H-3 组成的燃料中能发生的反应次数，比一千克 U-235 多得多。按每个核子（也就大致是按质量）计算，这种聚变放出的能量约是裂变立即放出能量的五倍。',
        en: 'Per reaction, yes. But a kilogram of fuel made of H-2 and H-3 allows far more reactions than a kilogram of U-235. Per nucleon, that is roughly per mass, this fusion gives about five times as much as fission releases at once.'
      }
    },
    {
      claim: { de: '„Die Steuerstäbe bremsen die Neutronen.“', zh: '“控制棒使中子减速。”', en: '"The control rods slow the neutrons down."' },
      fix: {
        de: 'Sie **fangen** Neutronen ein und senken so k. Das Abbremsen übernimmt der [[moderator]], meist Wasser.',
        zh: '控制棒是**吸收**中子，从而降低 k。使中子减速的是[[moderator]]，通常是水。',
        en: 'They **capture** neutrons and so lower k. Slowing down is the job of the [[moderator]], usually water.'
      }
    }
  ],
  life: {
    de: `**Kernkraftwerk:** Die Bruchstücke fliegen sehr schnell auseinander und werden im Brennstoff abgebremst. Dabei wird er heiß. Mit dieser Wärme entsteht Dampf, der eine Turbine mit Generator antreibt. Die Bruchstücke sind radioaktiv, und ihr Zerfall setzt weiter Wärme frei. Deshalb muss man auch nach dem Abschalten noch kühlen, und abgebrannte Brennstäbe müssen sehr lange sicher gelagert werden.

**Die Sonne:** In ihrem Inneren wird Wasserstoff in mehreren Schritten zu Helium. Davon lebt fast alles auf der Erde.

**Fusionsforschung:** Versuchsanlagen halten das über 100 Millionen Grad heiße Gas mit Magnetfeldern von den Wänden fern. Eine besonders große, ITER, wird in Frankreich gebaut. Ein Fusionskraftwerk, das Strom liefert, gibt es noch nicht.

Wie man Bindungsenergien aus Massen berechnet, lernst du in der nächsten Lektion „Massendefekt und Bindungsenergie“.`,
    zh: `**核电站：**裂变碎片高速飞开，在燃料中被减速，使燃料变热。这些热量产生蒸汽，推动汽轮机和发电机。裂变碎片具有放射性，它们衰变时还在不断放热，所以停堆以后仍要继续冷却，用过的燃料棒必须长期安全存放。

**太阳：**在太阳内部，氢经过几个步骤变成氦。地球上几乎一切生命都靠它。

**核聚变研究：**实验装置用磁场把超过 1 亿度的高温气体约束住，不让它碰到器壁。其中一个特别大的装置 ITER 正在法国建造。能供电的聚变电站目前还没有。

怎样根据质量算出结合能，你将在下一课“质量亏损与结合能”中学到。`,
    en: `**Nuclear power station:** the fragments fly apart very fast and are slowed down inside the fuel, which gets hot. This heat makes steam that drives a turbine and generator. The fragments are radioactive, and their decay goes on releasing heat. So cooling is still needed after shutdown, and spent fuel rods must be stored safely for a very long time.

**The Sun:** in its interior hydrogen turns into helium in several steps. Almost everything on Earth lives on this.

**Fusion research:** experimental facilities use magnetic fields to keep the gas, over 100 million degrees hot, away from the walls. A particularly large one, ITER, is being built in France. There is no fusion power station delivering electricity yet.

How to calculate binding energies from masses is the topic of the next lesson, "Mass defect and binding energy".`
  },
  quiz: [
    {
      q: { de: 'In einem Modell ist k = 2. Am Anfang sind es 100 Neutronen. Wie viele sind es im Mittel nach 3 Generationen?', zh: '某个模型中 k = 2，开始时有 100 个中子。3 代之后平均有多少个？', en: 'In a model k = 2. There are 100 neutrons at the start. How many are there on average after 3 generations?' },
      options: [
        { de: '800', zh: '800', en: '800' },
        { de: '600', zh: '600', en: '600' },
        { de: '106', zh: '106', en: '106' },
        { de: '300', zh: '300', en: '300' }
      ],
      answer: 0,
      explain: { de: 'In jeder Generation wird mit 2 multipliziert: 100 · 2³ = 800. Addieren statt multiplizieren wäre falsch.', zh: '每一代都乘以 2：100 · 2³ = 800。用加法代替乘法是错误的。', en: 'Each generation multiplies by 2: 100 · 2³ = 800. Adding instead of multiplying would be wrong.' }
    },
    {
      q: { de: 'Bei einer Kernreaktion ist die gesamte Bindungsenergie vorher 100 MeV und nachher 130 MeV. Was folgt?', zh: '某个核反应中，反应前总结合能为 100 MeV，反应后为 130 MeV。由此可知什么？', en: 'In a nuclear reaction the total binding energy is 100 MeV before and 130 MeV after. What follows?' },
      options: [
        { de: '30 MeV werden frei.', zh: '放出 30 MeV。', en: '30 MeV are released.' },
        { de: '30 MeV müssen zugeführt werden.', zh: '必须输入 30 MeV。', en: '30 MeV must be supplied.' },
        { de: '230 MeV werden frei.', zh: '放出 230 MeV。', en: '230 MeV are released.' }
      ],
      answer: 0,
      explain: { de: 'Die Produkte sind fester gebunden. Die Differenz Q = 130 MeV − 100 MeV = 30 MeV wird abgegeben.', zh: '产物结合得更紧，差值 Q = 130 MeV − 100 MeV = 30 MeV 被放出。', en: 'The products are more tightly bound. The difference Q = 130 MeV − 100 MeV = 30 MeV is given off.' }
    },
    {
      q: { de: 'Warum braucht die Fusion auf der Erde extrem hohe Temperaturen?', zh: '为什么在地球上实现聚变需要极高的温度？', en: 'Why does fusion on Earth need extremely high temperatures?' },
      options: [
        { de: 'Die Kerne sind beide positiv und müssen trotz Abstoßung sehr nahe zusammenkommen.', zh: '两个原子核都带正电，必须克服斥力靠得非常近。', en: 'Both nuclei are positive and must come very close despite repelling each other.' },
        { de: 'Die Kerne müssen zuerst schmelzen.', zh: '原子核必须先熔化。', en: 'The nuclei have to melt first.' },
        { de: 'Erst die Wärme erzeugt die Nukleonen, die verschmelzen.', zh: '热量先要产生出参与聚变的核子。', en: 'Heat first has to create the nucleons that fuse.' }
      ],
      answer: 0,
      explain: { de: 'Die Kernkraft wirkt nur auf sehr kurze Entfernung. Nur schnelle Kerne, also ein heißes Gas, kommen sich trotz der elektrischen Abstoßung nahe genug.', zh: '核力只在极短距离内起作用。只有高速的原子核（也就是高温气体）才能克服电斥力，靠得足够近。', en: 'The nuclear force acts only over a very short distance. Only fast nuclei, that is, a hot gas, get close enough despite the electric repulsion.' }
    }
  ],
  ledger: [
    { v: 1860, calc: () => 200 * Math.pow(1.25, 10), approx: true, note: 'mean neutrons after 10 generations, rods out' },
    { v: 6, calc: () => 200 * Math.pow(0.7, 10), approx: true, note: 'rods fully in' },
    { v: 7.591, calc: () => (92 * 1.00782503 + 143 * 1.00866492 - 235.0439299) * 931.494 / 235, note: 'B/A U-235' },
    { v: 8.326, calc: () => (56 * 1.00782503 + 85 * 1.00866492 - 140.914411) * 931.494 / 141, note: 'B/A Ba-141' },
    { v: 8.513, calc: () => (36 * 1.00782503 + 56 * 1.00866492 - 91.926156) * 931.494 / 92, note: 'B/A Kr-92' },
    { v: 1.112, calc: () => (1.00782503 + 1.00866492 - 2.01410178) * 931.494 / 2, note: 'B/A H-2' },
    { v: 2.827, calc: () => (1.00782503 + 2 * 1.00866492 - 3.01604928) * 931.494 / 3, note: 'B/A H-3' },
    { v: 7.074, calc: () => (2 * 1.00782503 + 2 * 1.00866492 - 4.00260325) * 931.494 / 4, note: 'B/A He-4' },
    { v: 28.3, calc: () => (2 * 1.00782503 + 2 * 1.00866492 - 4.00260325) * 931.494, note: 'B He-4' },
    { v: 2.2, calc: () => (1.00782503 + 1.00866492 - 2.01410178) * 931.494, note: 'B H-2' },
    { v: 8.5, calc: () => (1.00782503 + 2 * 1.00866492 - 3.01604928) * 931.494, note: 'B H-3' },
    { v: 17.6, calc: () => (2.01410178 + 3.01604928 - 4.00260325 - 1.00866492) * 931.494, note: 'Q fusion' },
    { v: 1174.0, calc: () => (56 * 1.00782503 + 85 * 1.00866492 - 140.914411) * 931.494, note: 'B Ba-141' },
    { v: 783.2, calc: () => (36 * 1.00782503 + 56 * 1.00866492 - 91.926156) * 931.494, note: 'B Kr-92' },
    { v: 1783.9, calc: () => (92 * 1.00782503 + 143 * 1.00866492 - 235.0439299) * 931.494, note: 'B U-235' },
    { v: 173, calc: () => (235.0439299 + 1.00866492 - 140.914411 - 91.926156 - 3 * 1.00866492) * 931.494, note: 'Q fission (prompt)' },
    { v: 3.5, calc: () => 17.6 / 5, note: 'fusion per nucleon' },
    { v: 0.7, calc: () => 173 / 236, note: 'fission per nucleon' },
    { v: 236, calc: () => 235 + 1, note: 'nucleons in fission' },
    { v: 800, calc: () => 100 * Math.pow(2, 3), note: 'quiz 1' },
    { v: 30, calc: () => 130 - 100, note: 'quiz 2' }
  ]
});
