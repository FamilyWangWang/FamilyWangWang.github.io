/* Z-D10 · Wissen: Überspannung: Zink statt Wasserstoff / 超电势：析出锌而不是氢气 / Overpotential: zinc instead of hydrogen */
Lab.deep({
  id: 'Z-D10',
  lead: {
    de: 'Aus den Potentialen allein lässt sich nicht immer vorhersagen, was bei einer [[elektrolyse]] entsteht. Vor allem Gase brauchen eine zusätzliche Spannung, die [[ueberspannung]]. Sie kann die Reihenfolge umdrehen: Dann scheidet sich **Zink statt Wasserstoff** ab.',
    zh: '只看电势，并不总能预言[[elektrolyse]]的产物。尤其是气体需要额外的电压，即[[ueberspannung]]。它可以使先后顺序颠倒：于是析出的是**锌而不是氢气**。',
    en: 'Potentials alone do not always predict what forms in an [[elektrolyse|electrolysis]]. Gases in particular need an extra voltage, the [[ueberspannung|overpotential]]. It can reverse the order: then **zinc is deposited instead of hydrogen**.'
  },
  seen: {
    de: `Du hast an eine [[elektrolyse|Elektrolysezelle]] mit saurer Zinksulfatlösung (pH 1) eine Spannung angelegt und sie mit dem Regler in Schritten von 0,1 V erhöht. Ohne Überspannungen zeigte das Labor eine [[zersetzungsspannung]] von 1,23 V. Ab 1,3 V stiegen an beiden Elektroden Bläschen auf: Wasserstoff an der [[kathode|Kathode]] (−), Sauerstoff an der [[anode|Anode]] (+).

Mit dem Schalter „Überspannungen berücksichtigen“ änderte sich das Bild. Die Zersetzungsspannung stieg auf 2,43 V. Ab 2,5 V bildete sich an der Kathode eine graue Zinkschicht, an der Anode entstand weiter Sauerstoff.

Danach hast du Kochsalzlösung untersucht (die Anode ist hier aus Graphit, die Kathode aus Stahl):

<table><tr><th>Lösung</th><th>Überspannungen</th><th>Zersetzungsspannung</th><th>Kathode (−)</th><th>Anode (+)</th></tr><tr><td>Zinksulfat</td><td>nein</td><td>1,23 V</td><td>Wasserstoff</td><td>Sauerstoff</td></tr><tr><td>Zinksulfat</td><td>ja</td><td>2,43 V</td><td>Zink</td><td>Sauerstoff</td></tr><tr><td>Kochsalz</td><td>nein</td><td>1,23 V</td><td>Wasserstoff</td><td>Sauerstoff</td></tr><tr><td>Kochsalz</td><td>ja</td><td>2,13 V</td><td>Wasserstoff</td><td>Chlor</td></tr></table>

Im Diagramm zeigen gestrichelte Linien die Potentiale ohne Überspannung und dicke Linien die wirksamen Werte. Die rote Verbindung dazwischen ist die Überspannung.`,
    zh: `你给装有酸性硫酸锌溶液（pH 1）的[[elektrolyse]]槽加电压，用滑块以 0.1 V 为一步逐渐提高。不考虑超电势时，实验室显示[[zersetzungsspannung]]为 1.23 V。从 1.3 V 起两个电极上都冒出气泡：[[kathode]]（−）上是氢气，[[anode]]（+）上是氧气。

打开开关“考虑超电势”后，情况变了。分解电压升到 2.43 V。从 2.5 V 起，阴极上出现灰色的锌层，阳极上仍然生成氧气。

接着你研究了食盐水（这里阳极是石墨，阴极是钢）：

<table><tr><th>溶液</th><th>超电势</th><th>分解电压</th><th>阴极（−）</th><th>阳极（+）</th></tr><tr><td>硫酸锌</td><td>不考虑</td><td>1.23 V</td><td>氢气</td><td>氧气</td></tr><tr><td>硫酸锌</td><td>考虑</td><td>2.43 V</td><td>锌</td><td>氧气</td></tr><tr><td>食盐</td><td>不考虑</td><td>1.23 V</td><td>氢气</td><td>氧气</td></tr><tr><td>食盐</td><td>考虑</td><td>2.13 V</td><td>氢气</td><td>氯气</td></tr></table>

图中虚线是不考虑超电势时的电势，粗线是实际起作用的数值。两者之间的红色连线就是超电势。`,
    en: `You applied a voltage to an [[elektrolyse|electrolysis]] cell with acidic zinc sulfate solution (pH 1) and raised it with the slider in steps of 0.1 V. Without overpotentials the lab showed a [[zersetzungsspannung|decomposition voltage]] of 1.23 V. From 1.3 V bubbles rose at both electrodes: hydrogen at the [[kathode|cathode]] (−), oxygen at the [[anode]] (+).

With the switch "Take overpotentials into account" the picture changed. The decomposition voltage rose to 2.43 V. From 2.5 V a grey layer of zinc formed on the cathode, while oxygen still formed at the anode.

Then you examined salt solution (here the anode is graphite and the cathode steel):

<table><tr><th>solution</th><th>overpotentials</th><th>decomposition voltage</th><th>cathode (−)</th><th>anode (+)</th></tr><tr><td>zinc sulfate</td><td>no</td><td>1.23 V</td><td>hydrogen</td><td>oxygen</td></tr><tr><td>zinc sulfate</td><td>yes</td><td>2.43 V</td><td>zinc</td><td>oxygen</td></tr><tr><td>salt</td><td>no</td><td>1.23 V</td><td>hydrogen</td><td>oxygen</td></tr><tr><td>salt</td><td>yes</td><td>2.13 V</td><td>hydrogen</td><td>chlorine</td></tr></table>

In the diagram dashed lines show the potentials without overpotential and thick lines the effective values. The red link between them is the overpotential.`
  },
  why: {
    de: `An jeder Elektrode gibt es oft mehrere mögliche Reaktionen. An der Kathode (−) nehmen Teilchen Elektronen auf ([[reduktion]]). Dort läuft zuerst die Reaktion mit dem **höchsten** Potential ab. An der Anode (+) geben Teilchen Elektronen ab ([[oxidation]]). Dort beginnt die Reaktion mit dem **niedrigsten** Potential. So braucht man die kleinste Spannung.

Die Potentiale aus Tabelle und Nernst-Gleichung beschreiben aber ein Gleichgewicht, bei dem kein Strom fließt. Sie sagen nichts darüber, wie **schnell** eine Reaktion abläuft. Damit Wasserstoff entsteht, muss ein H⁺-[[ion]] ein [[elektron_chem|Elektron]] aufnehmen. Dann müssen sich Wasserstoffteilchen zu H₂-Molekülen verbinden und als Bläschen ablösen. Einzelne dieser Schritte sind auf manchen Oberflächen stark gehemmt. Erst eine zusätzliche Spannung lässt die Reaktion merklich ablaufen. Bei Sauerstoff ist es besonders mühsam: Aus zwei Wassermolekülen müssen vier Elektronen entfernt werden, bevor ein O₂-Molekül entsteht.

Viele Metalle, auch Zink, scheiden sich dagegen fast ohne Hemmung ab. Deshalb verschiebt die Überspannung vor allem die Gase: an der Kathode nach unten, an der Anode nach oben. Bei Zink fällt Wasserstoff von −0,06 V auf −0,81 V und liegt nun **unter** Zink mit −0,76 V. In der Kochsalzlösung steigt Sauerstoff von +0,82 V auf +1,82 V, Chlor aber nur von +1,32 V auf +1,42 V. Jetzt ist Chlor zuerst an der Reihe.

Ein Vergleich: Zwei Wege führen über einen Berg. Der eine Pass ist niedriger, aber der Weg ist voller Geröll. Der andere ist etwas höher, doch gut ausgebaut. Die meisten nehmen dann den zweiten.

Wie groß die Überspannung ist, hängt vom Elektrodenmaterial, von der Oberfläche, von der [[stromstaerke]] und auch von der Temperatur ab. An Platin ist sie für Wasserstoff klein, an Zink, Blei oder Quecksilber groß. Die Werte im Labor sind feste Modellwerte.`,
    zh: `每个电极上常常有几种可能的反应。在阴极（−）上，粒子得到电子（[[reduktion]]），那里电势**最高**的反应最先进行。在阳极（+）上，粒子失去电子（[[oxidation]]），那里电势**最低**的反应最先开始。这样所需的电压最小。

但是表中和能斯特方程给出的电势描述的是没有电流时的平衡，它们并不说明反应进行得有多**快**。要生成氢气，H⁺ [[ion]]必须得到一个[[elektron_chem]]，然后氢粒子要结合成 H₂ 分子，并以气泡形式脱离。在某些表面上，其中个别步骤受到很大阻碍。只有再加一些电压，反应才能明显进行。氧气尤其费力：要从两个水分子中取走四个电子，才能生成一个 O₂ 分子。

而许多金属（包括锌）析出时几乎没有阻碍。因此超电势主要移动气体的电势：阴极上向下，阳极上向上。在锌上，氢气从 −0.06 V 降到 −0.81 V，这时比 −0.76 V 的锌**更低**。在食盐水中，氧气从 +0.82 V 升到 +1.82 V，氯气却只从 +1.32 V 升到 +1.42 V。现在轮到氯气先生成。

打个比方：翻山有两条路。一个山口较低，但路上全是碎石；另一个稍高一些，路却修得很好。大多数人就会走第二条。

超电势的大小取决于电极材料、表面、[[stromstaerke]]，也与温度有关。氢气在铂上超电势很小，在锌、铅或汞上很大。实验室中的数值是固定的模型值。`,
    en: `At each electrode several reactions are often possible. At the cathode (−) particles take up electrons ([[reduktion|reduction]]). There the reaction with the **highest** potential runs first. At the anode (+) particles give up electrons ([[oxidation|oxidation]]). There the reaction with the **lowest** potential starts first. This needs the smallest voltage.

But the potentials from tables and the Nernst equation describe an equilibrium in which no current flows. They say nothing about how **fast** a reaction runs. For hydrogen to form, an H⁺ [[ion]] must take up an [[elektron_chem|electron]]. Then hydrogen particles have to join into H₂ molecules and leave as bubbles. Some of these steps are strongly hindered on certain surfaces. Only an extra voltage makes the reaction run noticeably. Oxygen is especially laborious: four electrons must be removed from two water molecules before one O₂ molecule forms.

Many metals, zinc among them, are by contrast deposited with almost no hindrance. So overpotential mainly shifts the gases: downwards at the cathode, upwards at the anode. On zinc, hydrogen drops from −0.06 V to −0.81 V and now lies **below** zinc at −0.76 V. In salt solution oxygen rises from +0.82 V to +1.82 V, but chlorine only from +1.32 V to +1.42 V. Now chlorine is first in line.

A comparison: two routes lead over a mountain. One pass is lower, but the path is covered in loose rocks. The other is a little higher but well built. Most people then take the second.

The size of an overpotential depends on the electrode material, the surface, the [[stromstaerke|current]] and also the temperature. For hydrogen it is small on platinum and large on zinc, lead or mercury. The values in the lab are fixed model values.`
  },
  formula: {
    intro: {
      de: 'Zuerst bestimmt man für jede mögliche Reaktion das wirksame Potential. Dann wählt man an der Kathode das höchste und an der Anode das niedrigste. Die Differenz ist die Zersetzungsspannung.',
      zh: '先求出每个可能反应的实际电势。然后在阴极取最高的，在阳极取最低的。两者之差就是分解电压。',
      en: 'First find the effective potential for every possible reaction. Then take the highest at the cathode and the lowest at the anode. The difference is the decomposition voltage.'
    },
    eq: 'E_K = E − η_K    E_A = E + η_A    U_Z = E_A − E_K',
    read: {
      de: 'E Kathode ist E minus Eta. E Anode ist E plus Eta. U Z ist E Anode minus E Kathode.',
      zh: '阴极的 E 等于 E 减伊塔。阳极的 E 等于 E 加伊塔。U Z 等于阳极的 E 减阴极的 E。',
      en: 'The cathode E is E minus eta. The anode E is E plus eta. U Z is the anode E minus the cathode E.'
    },
    symbols: [
      ['E', { de: 'Abscheidungspotential ohne Überspannung in V', zh: '不考虑超电势时的析出电势，单位 V', en: 'deposition potential without overpotential in V' }],
      ['η_K, η_A', { de: 'Betrag der Überspannung an Kathode und Anode in V', zh: '阴极和阳极超电势的大小，单位 V', en: 'size of the overpotential at cathode and anode in V' }],
      ['E_K, E_A', { de: 'wirksames Potential der tatsächlich ablaufenden Reaktion in V', zh: '实际发生的反应的实际电势，单位 V', en: 'effective potential of the reaction that actually runs, in V' }],
      ['U_Z', { de: 'Zersetzungsspannung in V (Widerstand der Lösung vernachlässigt)', zh: '分解电压，单位 V（忽略溶液电阻）', en: 'decomposition voltage in V (resistance of the solution neglected)' }]
    ],
    example: {
      de: `**Zinksulfat:** Anode: E_A = 1,17 V + 0,50 V = 1,67 V. Kathode: Wasserstoff −0,06 V − 0,75 V = −0,81 V, Zink −0,76 V. Das höhere gewinnt: E_K = −0,76 V.

U_Z = 1,67 V − (−0,76 V) = 2,43 V.

**Kochsalzlösung:** Anode: Sauerstoff 0,82 V + 1,00 V = 1,82 V, Chlor 1,32 V + 0,10 V = 1,42 V. Das niedrigere gewinnt: E_A = 1,42 V. Kathode: E_K = −0,41 V − 0,30 V = −0,71 V.

U_Z = 1,42 V − (−0,71 V) = 2,13 V.`,
      zh: `**硫酸锌：**阳极：E_A = 1.17 V + 0.50 V = 1.67 V。阴极：氢气 −0.06 V − 0.75 V = −0.81 V，锌 −0.76 V。较高者胜出：E_K = −0.76 V。

U_Z = 1.67 V − (−0.76 V) = 2.43 V。

**食盐水：**阳极：氧气 0.82 V + 1.00 V = 1.82 V，氯气 1.32 V + 0.10 V = 1.42 V。较低者胜出：E_A = 1.42 V。阴极：E_K = −0.41 V − 0.30 V = −0.71 V。

U_Z = 1.42 V − (−0.71 V) = 2.13 V。`,
      en: `**Zinc sulfate:** anode: E_A = 1.17 V + 0.50 V = 1.67 V. Cathode: hydrogen −0.06 V − 0.75 V = −0.81 V, zinc −0.76 V. The higher one wins: E_K = −0.76 V.

U_Z = 1.67 V − (−0.76 V) = 2.43 V.

**Salt solution:** anode: oxygen 0.82 V + 1.00 V = 1.82 V, chlorine 1.32 V + 0.10 V = 1.42 V. The lower one wins: E_A = 1.42 V. Cathode: E_K = −0.41 V − 0.30 V = −0.71 V.

U_Z = 1.42 V − (−0.71 V) = 2.13 V.`
    },
    deeper: {
      de: 'Die elektrische Arbeit ist W = U · I · t = U · Q. Für 1 mol Zink fließen 2 mol Elektronen, also Q = 2 · 96 485 C. Mit U = 2,43 V sind das mindestens W ≈ 469 kJ. Davon gehen 2 · 96 485 C · 0,50 V ≈ 96 kJ auf die Überspannung des Sauerstoffs zurück. In echten Anlagen ist die Zellspannung noch höher, unter anderem weil die Lösung einen elektrischen Widerstand hat.',
      zh: '电功 W = U · I · t = U · Q。生成 1 mol 锌要通过 2 mol 电子，即 Q = 2 · 96 485 C。当 U = 2.43 V 时，至少需要 W ≈ 469 kJ。其中 2 · 96 485 C · 0.50 V ≈ 96 kJ 来自氧气的超电势。实际工厂中的槽电压更高，原因之一是溶液有电阻。',
      en: 'The electrical work is W = U · I · t = U · Q. For 1 mol of zinc, 2 mol of electrons flow, so Q = 2 · 96,485 C. With U = 2.43 V this is at least W ≈ 469 kJ. Of this, 2 · 96,485 C · 0.50 V ≈ 96 kJ is due to the overpotential of oxygen. In real plants the cell voltage is higher still, partly because the solution has an electrical resistance.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Was die Potentialtabelle vorhersagt, entsteht immer.“', zh: '“电势表预言什么，就一定生成什么。”', en: '"Whatever the table of potentials predicts is always what forms."' },
      fix: {
        de: 'Die Tabelle beschreibt das Gleichgewicht ohne Strom. Bei fließendem Strom zählen auch die Hemmungen. Nach der Tabelle müsste in der Zinksulfatlösung Wasserstoff entstehen, mit den Überspannungen des Modells scheidet sich Zink ab.',
        zh: '表描述的是没有电流时的平衡。有电流时，反应受到的阻碍也要考虑。按表，硫酸锌溶液中应生成氢气；考虑模型中的超电势后，析出的是锌。',
        en: 'The table describes equilibrium without current. When current flows, the hindrances count too. By the table, hydrogen should form in the zinc sulfate solution; with the overpotentials of the model, zinc is deposited.'
      }
    },
    {
      claim: { de: '„Die Überspannung ist eine feste Eigenschaft des Gases.“', zh: '“超电势是气体固有的固定性质。”', en: '"Overpotential is a fixed property of the gas."' },
      fix: {
        de: 'Sie hängt vom Zusammenspiel mit der Elektrode ab. Wasserstoff hat an Platin fast keine, an Zink eine große Überspannung. Außerdem wächst sie mit der Stromstärke.',
        zh: '它取决于气体与电极的配合。氢气在铂上几乎没有超电势，在锌上却很大。而且它随电流增大而增大。',
        en: 'It depends on the interplay with the electrode. Hydrogen has almost none on platinum and a large one on zinc. It also grows with the current.'
      }
    },
    {
      claim: { de: '„Überspannungen sind nur ein Nachteil.“', zh: '“超电势只有坏处。”', en: '"Overpotentials are only a drawback."' },
      fix: {
        de: 'Sie kosten Energie, weil eine höhere Spannung nötig ist. Sie ermöglichen aber auch die Gewinnung von Zink aus wässriger Lösung und von Chlor aus Kochsalzlösung.',
        zh: '它确实要多耗能量，因为需要更高的电压。但正是它使人们能从水溶液中得到锌、从食盐水中得到氯气。',
        en: 'They cost energy, because a higher voltage is needed. But they also make it possible to obtain zinc from aqueous solution and chlorine from salt solution.'
      }
    },
    {
      claim: { de: '„Unterhalb der Zersetzungsspannung entsteht einfach weniger, aber dasselbe.“', zh: '“低于分解电压时，只是生成得少一些。”', en: '"Below the decomposition voltage the same things form, just less of them."' },
      fix: {
        de: 'Im Modell gibt es unterhalb von U_Z keinen Umsatz: Die angelegte Spannung reicht nicht aus, um die Gegenspannung der Zelle und die Überspannungen zu überwinden. In Wirklichkeit fließt nur ein sehr kleiner Reststrom.',
        zh: '在模型中，低于 U_Z 时完全没有反应：外加电压不足以克服电解槽的反向电压和超电势。实际上只有很小的残余电流。',
        en: 'In the model nothing is converted below U_Z: the applied voltage is not enough to overcome the back voltage of the cell and the overpotentials. In reality only a very small residual current flows.'
      }
    }
  ],
  life: {
    de: `**Zinkgewinnung:** Der größte Teil des Zinks entsteht weltweit durch Elektrolyse saurer Zinksulfatlösung. Die Kathoden bestehen dort aus Aluminiumblechen. Sie überziehen sich sofort mit Zink, das später abgezogen wird. Die Lösung muss sehr rein sein, denn Spuren mancher Metalle senken die Überspannung, und dann entsteht Wasserstoff.

**Chlor-Alkali-Elektrolyse:** Aus Kochsalzlösung gewinnt man Chlor, Wasserstoff und Natronlauge. Heute verwendet man dafür meist beschichtete Titananoden.

**Bleiakku:** Seine Zellspannung von rund 2 V liegt über 1,23 V. Er zersetzt sein Wasser trotzdem nur wenig, weil die Gase an seinen Elektroden große Überspannungen haben.

**Grüner Wasserstoff:** Bei der Wasserelektrolyse will man die Überspannung möglichst klein halten. Deshalb wird an besseren [[katalysator|Katalysatoren]] geforscht.

**Wie geht es weiter?** In der nächsten Lektion „Redoxtitration mit Permanganat“ zählst du Elektronen mit der Bürette.`,
    zh: `**炼锌：**世界上大部分锌是通过电解酸性硫酸锌溶液得到的。那里的阴极是铝板。铝板很快就覆上一层锌，之后再把锌剥下来。溶液必须非常纯净，因为某些金属哪怕只有痕量，也会降低超电势，于是生成氢气。

**氯碱电解：**从食盐水中得到氯气、氢气和氢氧化钠溶液。今天大多使用有涂层的钛阳极。

**铅酸蓄电池：**单格电压约 2 V，高于 1.23 V。它的水却分解得很少，因为气体在它的电极上有很大的超电势。

**绿氢：**电解水时希望超电势尽量小。因此人们在研究更好的[[katalysator]]。

**接下来：** 下一课“高锰酸钾氧化还原滴定”中，你要用滴定管来数电子。`,
    en: `**Zinc production:** Most of the world's zinc is made by electrolysis of acidic zinc sulfate solution. The cathodes there are aluminium sheets. They are soon covered with zinc, which is later stripped off. The solution must be very pure, because traces of some metals lower the overpotential, and then hydrogen forms.

**Chlor-alkali electrolysis:** Chlorine, hydrogen and sodium hydroxide solution are obtained from salt solution. Today mostly coated titanium anodes are used.

**Lead-acid battery:** Its cell voltage of about 2 V is above 1.23 V. Yet it decomposes only little of its water, because the gases have large overpotentials on its electrodes.

**Green hydrogen:** In water electrolysis one wants to keep the overpotential as small as possible. That is why better [[katalysator|catalysts]] are being researched.

**What next?** In the next lesson, “Redox titration with permanganate”, you count electrons with a burette.`
  },
  quiz: [
    {
      q: { de: 'Saure Zinksulfatlösung (Zink −0,76 V, Wasserstoff −0,06 V ohne Überspannung). An einer anderen Kathode hat Wasserstoff nur 0,30 V Überspannung, Zink keine. Was entsteht dort zuerst?', zh: '酸性硫酸锌溶液（锌 −0.76 V，不考虑超电势时氢气 −0.06 V）。在另一种阴极上，氢气的超电势只有 0.30 V，锌没有。那里首先生成什么？', en: 'Acidic zinc sulfate solution (zinc −0.76 V, hydrogen −0.06 V without overpotential). On a different cathode hydrogen has an overpotential of only 0.30 V, zinc none. What forms there first?' },
      options: [
        { de: 'Wasserstoff', zh: '氢气', en: 'hydrogen' },
        { de: 'Zink', zh: '锌', en: 'zinc' },
        { de: 'Sauerstoff', zh: '氧气', en: 'oxygen' }
      ],
      answer: 0,
      explain: { de: 'Wasserstoff liegt bei −0,06 V − 0,30 V = −0,36 V. Das ist höher als −0,76 V, also kommt Wasserstoff zuerst.', zh: '氢气的电势为 −0.06 V − 0.30 V = −0.36 V，高于 −0.76 V，所以氢气先生成。', en: 'Hydrogen lies at −0.06 V − 0.30 V = −0.36 V. That is higher than −0.76 V, so hydrogen comes first.' }
    },
    {
      q: { de: 'Zinksulfat-Modell: Zink scheidet sich bei −0,76 V ab, Sauerstoff bei +1,17 V. Angenommen, der Sauerstoff hätte keine Überspannung, Wasserstoff aber weiter 0,75 V. Wie groß ist die Zersetzungsspannung?', zh: '硫酸锌模型：锌在 −0.76 V 析出，氧气在 +1.17 V。假设氧气没有超电势，而氢气仍有 0.75 V。分解电压是多少？', en: 'Zinc sulfate model: zinc is deposited at −0.76 V, oxygen at +1.17 V. Suppose oxygen had no overpotential while hydrogen still had 0.75 V. What is the decomposition voltage?' },
      options: [
        { de: '1,93 V', zh: '1.93 V', en: '1.93 V' },
        { de: '2,43 V', zh: '2.43 V', en: '2.43 V' },
        { de: '1,23 V', zh: '1.23 V', en: '1.23 V' }
      ],
      answer: 0,
      explain: { de: 'Die Kathode liefert weiter Zink: U_Z = 1,17 V − (−0,76 V) = 1,93 V.', zh: '阴极仍然析出锌：U_Z = 1.17 V − (−0.76 V) = 1.93 V。', en: 'The cathode still gives zinc: U_Z = 1.17 V − (−0.76 V) = 1.93 V.' }
    },
    {
      q: { de: 'Kochsalzlösung: Sauerstoff +0,82 V, Chlor +1,32 V. An einer neuen Anode hat Sauerstoff nur 0,20 V und Chlor 0,10 V Überspannung. Was entsteht dort zuerst?', zh: '食盐水：氧气 +0.82 V，氯气 +1.32 V。在一种新阳极上，氧气的超电势只有 0.20 V，氯气为 0.10 V。那里首先生成什么？', en: 'Salt solution: oxygen +0.82 V, chlorine +1.32 V. On a new anode oxygen has an overpotential of only 0.20 V and chlorine 0.10 V. What forms there first?' },
      options: [
        { de: 'Sauerstoff', zh: '氧气', en: 'oxygen' },
        { de: 'Chlor', zh: '氯气', en: 'chlorine' },
        { de: 'Wasserstoff', zh: '氢气', en: 'hydrogen' }
      ],
      answer: 0,
      explain: { de: 'Sauerstoff: 0,82 V + 0,20 V = 1,02 V. Chlor: 1,32 V + 0,10 V = 1,42 V. An der Anode gewinnt das niedrigere Potential.', zh: '氧气：0.82 V + 0.20 V = 1.02 V。氯气：1.32 V + 0.10 V = 1.42 V。阳极上电势较低者胜出。', en: 'Oxygen: 0.82 V + 0.20 V = 1.02 V. Chlorine: 1.32 V + 0.10 V = 1.42 V. At the anode the lower potential wins.' }
    }
  ],
  ledger: [
    { v: 1.23, calc: () => 1.17 - (-0.06), note: 'Uz zn without eta' },
    { v: 1.3, calc: () => Math.ceil(1.23 * 10) / 10, note: 'first slider value with reaction' },
    { v: 2.43, calc: () => (1.17 + 0.50) - (-0.76), note: 'Uz zn with eta' },
    { v: 2.5, calc: () => Math.ceil(2.43 * 10) / 10, note: 'first slider value with reaction' },
    { v: 2.13, calc: () => (1.32 + 0.10) - (-0.41 - 0.30), note: 'Uz NaCl with eta' },
    { v: 0.81, calc: () => -(-0.06 - 0.75), note: 'H2 on Zn' },
    { v: 1.82, calc: () => 0.82 + 1.00, note: 'O2 on graphite' },
    { v: 1.42, calc: () => 1.32 + 0.10, note: 'Cl2 on graphite' },
    { v: 0.71, calc: () => -(-0.41 - 0.30), note: 'H2 on steel' },
    { v: 1.67, calc: () => 1.17 + 0.50, note: 'O2 zn case' },
    { v: 469, calc: () => Math.round(2 * 96485 * 2.43 / 1000), note: 'kJ per mol Zn' },
    { v: 96, calc: () => Math.round(2 * 96485 * 0.50 / 1000), note: 'kJ from O2 overpotential' },
    { v: 0.36, calc: () => -(-0.06 - 0.30), note: 'quiz H2' },
    { v: 1.93, calc: () => 1.17 + 0.76, note: 'quiz Uz' },
    { v: 1.02, calc: () => 0.82 + 0.20, note: 'quiz O2' },
    { v: 0.1, calc: () => 0.1, note: 'slider step / Cl2 overpotential' },
    { v: 0.06, calc: () => 0.06, note: 'H2 potential pH 1' },
    { v: 0.76, calc: () => 0.76, note: 'Zn potential' },
    { v: 0.82, calc: () => 0.82, note: 'O2 pH 7' },
    { v: 1.32, calc: () => 1.32, note: 'Cl2' },
    { v: 1.17, calc: () => 1.17, note: 'O2 pH 1' },
    { v: 0.50, calc: () => 0.50, note: 'eta O2 zn' },
    { v: 0.75, calc: () => 0.75, note: 'eta H2 on Zn' },
    { v: 0.41, calc: () => 0.41, note: 'H2 pH 7' },
    { v: 0.30, calc: () => 0.30, note: 'eta H2 steel / quiz' },
    { v: 0.20, calc: () => 0.20, note: 'quiz eta O2' }
  ]
});
