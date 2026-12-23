/* R-D08 · Wissen: Gibbs-Energie / 吉布斯自由能 / Gibbs energy */
Lab.deep({
  id: 'R-D08',
  lead: {
    de: 'Ob eine Reaktion von selbst ablaufen kann, entscheiden zwei Dinge gemeinsam: die Energie und die [[entropie_chem|Entropie]]. Die [[gibbs_energie]] verrechnet beide: **ΔG = ΔH − T · ΔS**. Ist ΔG negativ, kann der Vorgang freiwillig ablaufen.',
    zh: '一个反应能否自发进行，由两个因素共同决定：能量和[[entropie_chem]]。[[gibbs_energie]]把两者放在一起计算：**ΔG = ΔH − T · ΔS**。若 ΔG 为负，过程就能自发进行。',
    en: 'Whether a reaction can run by itself is decided by two things together: energy and [[entropie_chem|entropy]]. The [[gibbs_energie]] combines both: **ΔG = ΔH − T · ΔS**. If ΔG is negative, the process can run by itself.'
  },
  seen: {
    de: `Du hast vier Vorgänge untersucht. In der 3D-Ansicht standen oder hingen drei Säulen an der Nullebene: orange für ΔH, blau für −T·ΔS und grün oder rot für ΔG, die Summe der beiden. Grün heißt ΔG < 0, rot heißt ΔG > 0. In der Schemazeichnung „ΔG und Temperatur“ ist ΔG(T) eine gerade Linie; wo sie die Null kreuzt, liegt der Vorzeichenwechsel, und der Punkt markiert deine eingestellte Temperatur.

**Eis schmilzt:** Bei 250 K zeigte das Labor ΔG = +0,51 kJ/mol – das Eis schmilzt nicht. Du hast die Temperatur erhöht. Bei 270 K waren es noch +0,07 kJ/mol, bei 275 K dann −0,04 kJ/mol: Das Vorzeichen war gekippt.

**Kalk brennen:** Bei 300 K war ΔG mit +129,7 kJ/mol stark positiv. Erst zwischen 1105 K (+0,1 kJ/mol) und 1110 K (−0,7 kJ/mol) wurde es negativ.

**Ammoniak-Synthese:** Hier war es umgekehrt. Bei 300 K stand ΔG bei −32,3 kJ/mol. Beim Erhitzen stieg es: 460 K ergaben −0,5 kJ/mol, 465 K schon +0,5 kJ/mol.

**Salz löst sich:** Bei 300 K zeigte das Labor ΔG = −6,91 kJ/mol, obwohl ΔH positiv ist.

<table><tr><th>Vorgang</th><th>ΔH in kJ/mol</th><th>ΔS in J/(mol·K)</th><th>Vorzeichenwechsel</th></tr><tr><td>Eis schmilzt</td><td>+6,01</td><td>+22,0</td><td>273 K</td></tr><tr><td>Salz löst sich</td><td>+25,7</td><td>+108,7</td><td>236 K</td></tr><tr><td>Kalk brennen</td><td>+178</td><td>+161</td><td>1106 K</td></tr><tr><td>Ammoniak-Synthese</td><td>−92</td><td>−199</td><td>462 K</td></tr></table>`,
    zh: `你研究了四个过程。在 3D 视图里，三根柱子立在零平面上或挂在它下面：橙色表示 ΔH，蓝色表示 −T·ΔS，绿色或红色表示 ΔG，即两者之和。绿色表示 ΔG < 0，红色表示 ΔG > 0。在示意图“ΔG 与温度”中，ΔG(T) 是一条直线；它与零线相交处就是变号点，圆点标出你设定的温度。

**冰融化：** 在 250 K 时实验室显示 ΔG = +0.51 kJ/mol——冰不融化。你升高了温度。270 K 时还是 +0.07 kJ/mol，275 K 时变成 −0.04 kJ/mol：符号翻转了。

**煅烧石灰石：** 300 K 时 ΔG 是很大的正值 +129.7 kJ/mol。直到 1105 K（+0.1 kJ/mol）和 1110 K（−0.7 kJ/mol）之间它才变为负值。

**合成氨：** 这里情况相反。300 K 时 ΔG 为 −32.3 kJ/mol。加热时它上升：460 K 是 −0.5 kJ/mol，465 K 已经是 +0.5 kJ/mol。

**盐溶解：** 300 K 时实验室显示 ΔG = −6.91 kJ/mol，尽管 ΔH 为正。

<table><tr><th>过程</th><th>ΔH / (kJ/mol)</th><th>ΔS / (J/(mol·K))</th><th>变号温度</th></tr><tr><td>冰融化</td><td>+6.01</td><td>+22.0</td><td>273 K</td></tr><tr><td>盐溶解</td><td>+25.7</td><td>+108.7</td><td>236 K</td></tr><tr><td>煅烧石灰石</td><td>+178</td><td>+161</td><td>1106 K</td></tr><tr><td>合成氨</td><td>−92</td><td>−199</td><td>462 K</td></tr></table>`,
    en: `You studied four processes. In the 3D view three columns stood on the zero plane or hung below it: orange for ΔH, blue for −T·ΔS and green or red for ΔG, the sum of the two. Green means ΔG < 0, red means ΔG > 0. In the schematic "ΔG and temperature", ΔG(T) is a straight line; where it crosses zero the sign changes, and the dot marks your chosen temperature.

**Ice melts:** At 250 K the lab showed ΔG = +0.51 kJ/mol – the ice does not melt. You raised the temperature. At 270 K it was still +0.07 kJ/mol, at 275 K it was −0.04 kJ/mol: the sign had flipped.

**Burning lime:** At 300 K ΔG was strongly positive at +129.7 kJ/mol. Only between 1105 K (+0.1 kJ/mol) and 1110 K (−0.7 kJ/mol) did it turn negative.

**Ammonia synthesis:** Here it was the other way round. At 300 K ΔG was −32.3 kJ/mol. On heating it rose: 460 K gave −0.5 kJ/mol, 465 K already +0.5 kJ/mol.

**Salt dissolves:** At 300 K the lab showed ΔG = −6.91 kJ/mol, although ΔH is positive.

<table><tr><th>Process</th><th>ΔH in kJ/mol</th><th>ΔS in J/(mol·K)</th><th>Change of sign</th></tr><tr><td>Ice melts</td><td>+6.01</td><td>+22.0</td><td>273 K</td></tr><tr><td>Salt dissolves</td><td>+25.7</td><td>+108.7</td><td>236 K</td></tr><tr><td>Burning lime</td><td>+178</td><td>+161</td><td>1106 K</td></tr><tr><td>Ammonia synthesis</td><td>−92</td><td>−199</td><td>462 K</td></tr></table>`
  },
  why: {
    de: `In der Natur gibt es zwei „Triebkräfte“. Die erste: Energie abgeben. Ein Vorgang mit negativer [[reaktionsenthalpie|Reaktionsenthalpie]] ΔH setzt Wärme an die Umgebung frei. Die zweite: Entropie gewinnen. Die Entropie ist, vereinfacht gesagt, ein Maß dafür, auf wie viele Arten sich Teilchen und Energie verteilen können. Schmilzt Eis, verlassen die Wassermoleküle ihre festen Plätze. Löst sich ein Salz, verteilen sich die Ionen im Wasser. Entsteht ein Gas wie CO₂, haben die Teilchen noch viel mehr Platz. In allen drei Fällen ist ΔS positiv. Bei der Ammoniaksynthese werden aus vier Gasteilchen nur zwei: ΔS ist negativ.

Wie stark die Entropie zählt, hängt von der **Temperatur** ab, denn ΔS wird mit T multipliziert. Bei tiefer Temperatur ist der Term T·ΔS klein, und ΔH bestimmt das Vorzeichen. Bei hoher Temperatur wird T·ΔS groß und kann ΔH übertreffen.

Ein Vergleich: Ein Angebot kostet dich etwas (ΔH > 0), bringt dir aber auch einen Vorteil (ΔS > 0). Wie viel der Vorteil zählt, legt die Temperatur fest. Erst wenn er schwerer wiegt als der Preis, lohnt sich das Geschäft.

Daraus folgen vier Fälle. ΔH < 0 und ΔS > 0: ΔG ist immer negativ. ΔH > 0 und ΔS < 0: ΔG ist immer positiv. Haben ΔH und ΔS **dasselbe** Vorzeichen, entscheidet die Temperatur: Sind beide positiv, läuft der Vorgang oberhalb einer bestimmten Temperatur freiwillig ab, sind beide negativ, unterhalb davon.

Zwei Grenzen des Modells: Das Labor rechnet so, als ob ΔH und ΔS bei jeder Temperatur gleich blieben. In Wirklichkeit ändern sie sich etwas, hohe Übergangstemperaturen sind also nur Näherungen. Außerdem gelten die Werte für Standardbedingungen (Gase mit 1 bar, gelöste Stoffe mit 1 mol/L). Bei anderen Drücken oder Konzentrationen verschiebt sich die Grenze.`,
    zh: `自然界有两种“驱动力”。第一种：放出能量。[[reaktionsenthalpie]] ΔH 为负的过程向环境释放热量。第二种：增加熵。简单地说，熵衡量粒子和能量可以有多少种分布方式。冰融化时，水分子离开固定的位置。盐溶解时，离子在水中分散开。生成 CO₂ 这样的气体时，粒子的活动空间大得多。这三种情况下 ΔS 都是正的。合成氨时四个气体粒子只变成两个：ΔS 是负的。

熵起多大作用取决于**温度**，因为 ΔS 要乘以 T。温度低时，T·ΔS 项很小，由 ΔH 决定符号。温度高时，T·ΔS 变大，可以超过 ΔH。

打个比方：一笔交易要你付出代价（ΔH > 0），但也给你好处（ΔS > 0）。好处值多少，由温度决定。只有当好处比代价更重时，交易才划算。

由此得出四种情况。ΔH < 0 且 ΔS > 0：ΔG 总是负的。ΔH > 0 且 ΔS < 0：ΔG 总是正的。若 ΔH 和 ΔS 符号**相同**，则由温度决定：两者都为正时，过程在某个温度以上自发进行；两者都为负时，在该温度以下自发进行。

模型有两点局限：实验室计算时假定 ΔH 和 ΔS 在任何温度下都不变。实际上它们略有变化，所以较高的转变温度只是近似值。另外，这些数值适用于标准条件（气体为 1 bar，溶质为 1 mol/L）。压强或浓度不同时，分界温度会移动。`,
    en: `Nature has two "driving forces". The first: giving off energy. A process with a negative [[reaktionsenthalpie|enthalpy of reaction]] ΔH releases heat to the surroundings. The second: gaining entropy. Put simply, entropy measures in how many ways particles and energy can be spread out. When ice melts, the water molecules leave their fixed places. When a salt dissolves, the ions spread through the water. When a gas such as CO₂ forms, the particles have far more room. In all three cases ΔS is positive. In ammonia synthesis four gas particles become only two: ΔS is negative.

How much entropy counts depends on the **temperature**, because ΔS is multiplied by T. At low temperature the term T·ΔS is small and ΔH decides the sign. At high temperature T·ΔS becomes large and can outweigh ΔH.

A comparison: an offer costs you something (ΔH > 0) but also brings you a benefit (ΔS > 0). The temperature fixes how much the benefit counts. Only when it weighs more than the price is the deal worth it.

This gives four cases. ΔH < 0 and ΔS > 0: ΔG is always negative. ΔH > 0 and ΔS < 0: ΔG is always positive. If ΔH and ΔS have the **same** sign, the temperature decides: if both are positive, the process runs by itself above a certain temperature, if both are negative, below it.

Two limits of the model: the lab calculates as if ΔH and ΔS stayed the same at every temperature. In reality they change somewhat, so high transition temperatures are only approximations. Also, the values apply to standard conditions (gases at 1 bar, dissolved substances at 1 mol/L). At other pressures or concentrations the boundary shifts.`
  },
  formula: {
    intro: {
      de: 'Die Gibbs-Helmholtz-Gleichung gilt bei konstantem Druck und konstanter Temperatur. Die Temperatur setzt du in Kelvin ein.',
      zh: '吉布斯-亥姆霍兹方程适用于恒压、恒温条件。温度要用开尔文代入。',
      en: 'The Gibbs–Helmholtz equation applies at constant pressure and constant temperature. Insert the temperature in kelvin.'
    },
    eq: 'ΔG = ΔH − T · ΔS',
    read: {
      de: 'Delta G gleich Delta H minus T mal Delta S. Beim Vorzeichenwechsel ist ΔG = 0, also T = ΔH / ΔS.',
      zh: 'ΔG 等于 ΔH 减去 T 乘 ΔS。变号处 ΔG = 0，所以 T = ΔH / ΔS。',
      en: 'delta G equals delta H minus T times delta S. At the change of sign ΔG = 0, so T = ΔH / ΔS.'
    },
    symbols: [
      ['ΔG', { de: 'Änderung der Gibbs-Energie in kJ/mol', zh: '吉布斯自由能变，单位 kJ/mol', en: 'change in Gibbs energy in kJ/mol' }],
      ['ΔH', { de: 'Reaktionsenthalpie in kJ/mol', zh: '反应焓，单位 kJ/mol', en: 'enthalpy of reaction in kJ/mol' }],
      ['T', { de: 'absolute Temperatur in K (°C + 273)', zh: '绝对温度，单位 K（°C + 273）', en: 'absolute temperature in K (°C + 273)' }],
      ['ΔS', { de: 'Reaktionsentropie in J/(mol·K), vor dem Rechnen in kJ umwandeln', zh: '反应熵，单位 J/(mol·K)，计算前换算成 kJ', en: 'entropy of reaction in J/(mol·K), convert to kJ before calculating' }]
    ],
    example: {
      de: `Kalk brennen bei 300 K: ΔS = +161 J/(mol·K) = +0,161 kJ/(mol·K).

ΔG = 178 kJ/mol − 300 K · 0,161 kJ/(mol·K) = 178 kJ/mol − 48,3 kJ/mol = **+129,7 kJ/mol**.

Die Grenze: T = 178 000 J/mol ÷ 161 J/(mol·K) ≈ **1106 K**, das sind etwa 833 °C.

Salz bei 300 K: ΔG = 25,7 − 300 · 0,1087 ≈ −6,91 kJ/mol.`,
      zh: `300 K 时煅烧石灰石：ΔS = +161 J/(mol·K) = +0.161 kJ/(mol·K)。

ΔG = 178 kJ/mol − 300 K · 0.161 kJ/(mol·K) = 178 kJ/mol − 48.3 kJ/mol = **+129.7 kJ/mol**。

分界点：T = 178 000 J/mol ÷ 161 J/(mol·K) ≈ **1106 K**，约 833 °C。

300 K 时的盐：ΔG = 25.7 − 300 · 0.1087 ≈ −6.91 kJ/mol。`,
      en: `Burning lime at 300 K: ΔS = +161 J/(mol·K) = +0.161 kJ/(mol·K).

ΔG = 178 kJ/mol − 300 K · 0.161 kJ/(mol·K) = 178 kJ/mol − 48.3 kJ/mol = **+129.7 kJ/mol**.

The boundary: T = 178,000 J/mol ÷ 161 J/(mol·K) ≈ **1106 K**, about 833 °C.

Salt at 300 K: ΔG = 25.7 − 300 · 0.1087 ≈ −6.91 kJ/mol.`
    },
    deeper: {
      de: 'Woher kommt das Kriterium? Nach dem zweiten Hauptsatz läuft ein Vorgang freiwillig ab, wenn die Entropie von System **und** Umgebung zusammen zunimmt. Gibt das System bei konstantem Druck die Enthalpie ab, nimmt die Umgebung sie als Wärme auf: ΔS(Umgebung) = −ΔH / T. Also ist ΔS(gesamt) = ΔS − ΔH / T = −ΔG / T. Eine Zunahme der Gesamtentropie bedeutet damit genau ΔG < 0.',
      zh: '这个判据从何而来？根据热力学第二定律，当系统**和**环境的总熵增加时，过程自发进行。恒压下系统放出的焓被环境作为热量吸收：ΔS(环境) = −ΔH / T。因此 ΔS(总) = ΔS − ΔH / T = −ΔG / T。总熵增加就恰好意味着 ΔG < 0。',
      en: 'Where does the criterion come from? By the second law, a process runs by itself if the entropy of system **and** surroundings together increases. At constant pressure the surroundings take up the enthalpy given off by the system as heat: ΔS(surroundings) = −ΔH / T. So ΔS(total) = ΔS − ΔH / T = −ΔG / T. An increase in total entropy therefore means exactly ΔG < 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Nur exotherme Vorgänge laufen freiwillig ab.“', zh: '“只有放热过程才能自发进行。”', en: '"Only exothermic processes run by themselves."' },
      fix: {
        de: 'Ammoniumnitrat löst sich endotherm und trotzdem freiwillig. Der Entropiegewinn ist größer als der „Preis“ ΔH: Bei 300 K ist T·ΔS ≈ 32,6 kJ/mol, ΔH nur 25,7 kJ/mol.',
        zh: '硝酸铵溶解是吸热的，却仍然自发进行。熵增带来的好处大于“代价”ΔH：300 K 时 T·ΔS ≈ 32.6 kJ/mol，而 ΔH 只有 25.7 kJ/mol。',
        en: 'Ammonium nitrate dissolves endothermically and still by itself. The entropy gain outweighs the "price" ΔH: at 300 K, T·ΔS ≈ 32.6 kJ/mol while ΔH is only 25.7 kJ/mol.'
      }
    },
    {
      claim: { de: '„ΔG < 0 heißt, die Reaktion läuft schnell ab.“', zh: '“ΔG < 0 就表示反应很快。”', en: '"ΔG < 0 means the reaction is fast."' },
      fix: {
        de: 'ΔG sagt nur, ob eine Reaktion ablaufen kann, nicht wie schnell. Diamant zu Graphit hat bei 25 °C ein leicht negatives ΔG, trotzdem bleibt ein Diamant praktisch unverändert: Die Aktivierungsenergie ist riesig.',
        zh: 'ΔG 只说明反应能否进行，不说明有多快。金刚石变成石墨在 25 °C 时的 ΔG 略小于零，但金刚石实际上保持不变：活化能极大。',
        en: 'ΔG only says whether a reaction can run, not how fast. Diamond turning into graphite has a slightly negative ΔG at 25 °C, yet a diamond stays practically unchanged: the activation energy is huge.'
      }
    },
    {
      claim: { de: '„Unterhalb von 1106 K entsteht aus Kalk überhaupt kein CO₂.“', zh: '“低于 1106 K 时石灰石完全不产生 CO₂。”', en: '"Below 1106 K limestone gives off no CO₂ at all."' },
      fix: {
        de: 'Die 1106 K gelten für CO₂ mit 1 bar. Schon darunter stellt sich ein [[gleichgewicht_chem|chemisches Gleichgewicht]] mit wenig CO₂ ein. Wird das Gas abgeführt, läuft die Zersetzung auch bei tieferer Temperatur weiter.',
        zh: '1106 K 这个值针对的是压强为 1 bar 的 CO₂。低于它时也会建立[[gleichgewicht_chem]]，只是 CO₂ 很少。如果把气体排走，分解在较低温度下也能继续。',
        en: 'The 1106 K applies to CO₂ at 1 bar. Below it a [[gleichgewicht_chem|chemical equilibrium]] with a little CO₂ is already set up. If the gas is removed, the decomposition continues at lower temperature too.'
      }
    },
    {
      claim: { de: '„ΔH = 178 und ΔS = 161 kann ich direkt einsetzen.“', zh: '“ΔH = 178、ΔS = 161 可以直接代入。”', en: '"I can put in ΔH = 178 and ΔS = 161 directly."' },
      fix: {
        de: 'Die Einheiten passen nicht: ΔH steht in kJ, ΔS in J. Rechne ΔS = 0,161 kJ/(mol·K) oder ΔH = 178 000 J/mol, sonst liegst du um den Faktor 1000 daneben.',
        zh: '单位不一致：ΔH 用 kJ，ΔS 用 J。要换成 ΔS = 0.161 kJ/(mol·K) 或 ΔH = 178 000 J/mol，否则结果会差 1000 倍。',
        en: 'The units do not match: ΔH is in kJ, ΔS in J. Use ΔS = 0.161 kJ/(mol·K) or ΔH = 178,000 J/mol, otherwise you are off by a factor of 1000.'
      }
    }
  ],
  life: {
    de: `**Kühlpack:** Manche Sofort-Kühlpacks enthalten Ammoniumnitrat und einen kleinen Wasserbeutel. Zerdrückst du ihn, mischt sich das Salz mit dem Wasser. Es löst sich freiwillig, holt sich die Wärme aus der Umgebung, und deine Schwellung wird gekühlt.

**Kalkofen:** Aus Kalkstein wird Branntkalk, ein wichtiger Rohstoff für Mörtel. Damit ΔG negativ wird, muss stark geheizt werden.

**Haber-Bosch-Verfahren:** Ammoniak ist die Grundlage vieler Dünger. Bei rund 450 °C (723 K) ergibt die Rechnung ΔG ≈ +52 kJ/mol, das Gleichgewicht liegt also ungünstig. Man wählt die hohe Temperatur wegen der Geschwindigkeit, setzt einen Katalysator ein und erhöht den Druck, um die Ausbeute zu verbessern.

Wie schnell eine Reaktion wirklich abläuft, untersuchst du in der nächsten Lektion „Geschwindigkeitsgesetz und Reaktionsordnung“.`,
    zh: `**冷敷袋：** 有些速冷冰袋里装着硝酸铵和一个小水袋。挤破水袋后，硝酸铵与水混合。它自发溶解，从周围吸收热量，让肿起的地方降温。

**石灰窑：** 石灰石变成生石灰，这是配制灰浆的重要原料。要让 ΔG 变为负值，必须强力加热。

**哈伯-博施法：** 氨是许多化肥的基础。在约 450 °C（723 K）时，计算得 ΔG ≈ +52 kJ/mol，平衡很不利。选择高温是为了反应速率，同时使用催化剂，并提高压强来改善产率。

反应到底进行得多快，你将在下一课“速率方程与反应级数”中研究。`,
    en: `**Cold pack:** some instant cold packs contain ammonium nitrate and a small bag of water. When you crush that bag, the salt mixes with the water. It dissolves by itself, takes heat from the surroundings and cools your swelling.

**Lime kiln:** limestone becomes quicklime, an important raw material for mortar. To make ΔG negative, it must be heated strongly.

**Haber–Bosch process:** ammonia is the basis of many fertilisers. At around 450 °C (723 K) the calculation gives ΔG ≈ +52 kJ/mol, so the equilibrium is unfavourable. The high temperature is chosen for speed, a catalyst is used, and the pressure is raised to improve the yield.

How fast a reaction really runs you will study in the next lesson, "Rate law and reaction order".`
  },
  quiz: [
    {
      q: { de: 'ΔH = +10 kJ/mol, ΔS = +30 J/(mol·K). Wie groß ist ΔG bei 300 K?', zh: 'ΔH = +10 kJ/mol，ΔS = +30 J/(mol·K)。300 K 时 ΔG 是多少？', en: 'ΔH = +10 kJ/mol, ΔS = +30 J/(mol·K). What is ΔG at 300 K?' },
      options: [
        { de: '+1 kJ/mol', zh: '+1 kJ/mol', en: '+1 kJ/mol' },
        { de: '−1 kJ/mol', zh: '−1 kJ/mol', en: '−1 kJ/mol' },
        { de: '−8990 kJ/mol', zh: '−8990 kJ/mol', en: '−8990 kJ/mol' },
        { de: '+19 kJ/mol', zh: '+19 kJ/mol', en: '+19 kJ/mol' }
      ],
      answer: 0,
      explain: { de: 'ΔS = 0,030 kJ/(mol·K), also ΔG = 10 − 300 · 0,030 = +1 kJ/mol. −8990 entsteht, wenn man J und kJ verwechselt.', zh: 'ΔS = 0.030 kJ/(mol·K)，所以 ΔG = 10 − 300 · 0.030 = +1 kJ/mol。得到 −8990 是因为混淆了 J 和 kJ。', en: 'ΔS = 0.030 kJ/(mol·K), so ΔG = 10 − 300 · 0.030 = +1 kJ/mol. −8990 comes from mixing up J and kJ.' }
    },
    {
      q: { de: 'ΔH = −20 kJ/mol, ΔS = −50 J/(mol·K), beide temperaturunabhängig. Bei welchen Temperaturen ist ΔG < 0?', zh: 'ΔH = −20 kJ/mol，ΔS = −50 J/(mol·K)，两者都与温度无关。在什么温度下 ΔG < 0？', en: 'ΔH = −20 kJ/mol, ΔS = −50 J/(mol·K), both independent of temperature. At which temperatures is ΔG < 0?' },
      options: [
        { de: 'unterhalb von 400 K', zh: '低于 400 K', en: 'below 400 K' },
        { de: 'oberhalb von 400 K', zh: '高于 400 K', en: 'above 400 K' },
        { de: 'bei jeder Temperatur', zh: '任何温度下', en: 'at every temperature' },
        { de: 'bei keiner Temperatur', zh: '任何温度下都不', en: 'at no temperature' }
      ],
      answer: 0,
      explain: { de: 'ΔG = 0 bei T = 20 000 J/mol ÷ 50 J/(mol·K) = 400 K. Darunter ist der Term −T·ΔS (positiv) kleiner als der Betrag von ΔH.', zh: 'ΔG = 0 时 T = 20 000 J/mol ÷ 50 J/(mol·K) = 400 K。低于它时，正的 −T·ΔS 项小于 ΔH 的绝对值。', en: 'ΔG = 0 at T = 20,000 J/mol ÷ 50 J/(mol·K) = 400 K. Below it the positive term −T·ΔS is smaller than the size of ΔH.' }
    },
    {
      q: { de: 'Eine Reaktion hat ΔH > 0 und ΔS < 0. Was gilt für jede Temperatur T > 0 (ΔH und ΔS konstant)?', zh: '某反应 ΔH > 0 且 ΔS < 0。对任意温度 T > 0（ΔH 和 ΔS 恒定）哪个说法成立？', en: 'A reaction has ΔH > 0 and ΔS < 0. What holds for every temperature T > 0 (ΔH and ΔS constant)?' },
      options: [
        { de: 'ΔG ist positiv.', zh: 'ΔG 为正。', en: 'ΔG is positive.' },
        { de: 'ΔG ist negativ.', zh: 'ΔG 为负。', en: 'ΔG is negative.' },
        { de: 'ΔG wechselt bei T = ΔH / ΔS das Vorzeichen.', zh: 'ΔG 在 T = ΔH / ΔS 处变号。', en: 'ΔG changes sign at T = ΔH / ΔS.' }
      ],
      answer: 0,
      explain: { de: 'ΔH ist positiv und −T·ΔS auch. Die Summe zweier positiver Zahlen ist positiv. ΔH / ΔS wäre hier negativ, so eine absolute Temperatur gibt es nicht.', zh: 'ΔH 为正，−T·ΔS 也为正。两个正数之和是正数。此处 ΔH / ΔS 为负，不存在这样的绝对温度。', en: 'ΔH is positive and so is −T·ΔS. The sum of two positive numbers is positive. ΔH / ΔS would be negative here, and there is no such absolute temperature.' }
    }
  ],
  ledger: [
    { v: 0.51, calc: () => 6.01 - 250 * 22 / 1000, note: 'ice 250 K' },
    { v: 0.07, calc: () => 6.01 - 270 * 22 / 1000, note: 'ice 270 K' },
    { v: 0.04, calc: () => -(6.01 - 275 * 22 / 1000), note: 'ice 275 K (magnitude)' },
    { v: 129.7, calc: () => 178 - 300 * 0.161, note: 'lime 300 K' },
    { v: 0.1, calc: () => 178 - 1105 * 0.161, note: 'lime 1105 K' },
    { v: 0.7, calc: () => -(178 - 1110 * 0.161), note: 'lime 1110 K (magnitude)' },
    { v: 32.3, calc: () => -(-92 + 300 * 0.199), note: 'NH3 300 K (magnitude)' },
    { v: 0.5, calc: () => -(-92 + 460 * 0.199), note: 'NH3 460 K (magnitude)' },
    { v: 0.5, calc: () => -92 + 465 * 0.199, note: 'NH3 465 K' },
    { v: 6.91, calc: () => -(25.7 - 300 * 0.1087), note: 'salt 300 K (magnitude)' },
    { v: 273, calc: () => 6010 / 22, note: 'T0 ice' },
    { v: 236, calc: () => 25700 / 108.7, note: 'T0 salt' },
    { v: 1106, calc: () => 178000 / 161, note: 'T0 lime' },
    { v: 462, calc: () => 92000 / 199, note: 'T0 NH3' },
    { v: 0.161, calc: () => 161 / 1000, note: 'S in kJ' },
    { v: 48.3, calc: () => 300 * 0.161, note: 'T S lime' },
    { v: 833, calc: () => 1106 - 273, note: 'T0 lime in C' },
    { v: 32.6, calc: () => 300 * 0.1087, note: 'T S salt' },
    { v: 723, calc: () => 450 + 273, note: '450 C in K' },
    { v: 52, calc: () => -92 + 723 * 0.199, note: 'NH3 at 723 K' },
    { v: 1, calc: () => 10 - 300 * 0.03, note: 'quiz 1' },
    { v: 8990, calc: () => -(10 - 300 * 30), note: 'quiz 1 wrong (magnitude)' },
    { v: 400, calc: () => 20000 / 50, note: 'quiz 2' }
  ]
});
