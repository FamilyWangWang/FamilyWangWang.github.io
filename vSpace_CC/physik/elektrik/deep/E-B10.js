/* E-B10 · Wissen: Wovon hängt der Widerstand eines Drahtes ab? / 导线的电阻与什么有关？ / What does the resistance of a wire depend on? */
Lab.deep({
  id: 'E-B10',
  lead: {
    de: 'Der [[widerstand|Widerstand]] eines Drahtes wird größer, wenn der Draht **länger** ist, und kleiner, wenn er **dicker** ist. Außerdem kommt es auf das **Material** an. Alles zusammen steckt in einer Formel: **R = ρ · l / A**.',
    zh: '导线越**长**，[[widerstand|电阻]]越大；导线越**粗**，电阻越小。此外还与**材料**有关。这一切都包含在一个公式里：**R = ρ · l / A**。',
    en: 'The [[widerstand|resistance]] of a wire gets larger when the wire is **longer** and smaller when it is **thicker**. It also depends on the **material**. All of this is in one formula: **R = ρ · l / A**.'
  },
  seen: {
    de: `Am Anfang war ein Konstantandraht gespannt: 1 m lang, Querschnitt 0,5 mm². Das Messgerät zeigte 1 Ω und darunter: „bei 1 V fließen 1 A“.

**1. Länge ändern** (Material und Querschnitt gesperrt):

<table><tr><th>l</th><th>R</th><th>Strom bei 1 V</th></tr><tr><td>1 m</td><td>1 Ω</td><td>1 A</td></tr><tr><td>2 m</td><td>2 Ω</td><td>0,5 A</td></tr><tr><td>4 m</td><td>4 Ω</td><td>0,25 A</td></tr></table>

Doppelte Länge – doppelter Widerstand, halber Strom.

**2. Querschnitt ändern** (Länge 1 m, Konstantan): Zuerst solltest du vorhersagen, wie groß R bei 1 mm² ist. Gemessen hast du:

<table><tr><th>A</th><th>R</th><th>Strom bei 1 V</th></tr><tr><td>0,5 mm²</td><td>1 Ω</td><td>1 A</td></tr><tr><td>1 mm²</td><td>0,5 Ω</td><td>2 A</td></tr><tr><td>2 mm²</td><td>0,25 Ω</td><td>4 A</td></tr></table>

Doppelter Querschnitt – halber Widerstand, doppelter Strom.

**3. Material wechseln** (immer 1 m und 0,5 mm²): Kupfer 0,034 Ω, Eisen 0,2 Ω, Konstantan 1 Ω. Bei 1 V ergibt das für Kupfer rund 29,4 A, für Eisen 5 A, für Konstantan 1 A.`,
    zh: `一开始拉着一根康铜丝：长 1 m，横截面积 0.5 mm²。测量仪显示 1 Ω，下面写着：“加 1 V 时电流 1 A”。

**1. 改变长度**（材料和横截面积被锁定）：

<table><tr><th>l</th><th>R</th><th>1 V 时的电流</th></tr><tr><td>1 m</td><td>1 Ω</td><td>1 A</td></tr><tr><td>2 m</td><td>2 Ω</td><td>0.5 A</td></tr><tr><td>4 m</td><td>4 Ω</td><td>0.25 A</td></tr></table>

长度加倍——电阻加倍，电流减半。

**2. 改变横截面积**（长 1 m，康铜）：你先要预测 1 mm² 时 R 有多大。测得：

<table><tr><th>A</th><th>R</th><th>1 V 时的电流</th></tr><tr><td>0.5 mm²</td><td>1 Ω</td><td>1 A</td></tr><tr><td>1 mm²</td><td>0.5 Ω</td><td>2 A</td></tr><tr><td>2 mm²</td><td>0.25 Ω</td><td>4 A</td></tr></table>

横截面积加倍——电阻减半，电流加倍。

**3. 更换材料**（始终 1 m、0.5 mm²）：铜 0.034 Ω，铁 0.2 Ω，康铜 1 Ω。加 1 V 时，铜的电流约 29.4 A，铁 5 A，康铜 1 A。`,
    en: `At the start a constantan wire was stretched between the terminals: 1 m long, cross-section 0.5 mm². The meter showed 1 Ω and below it: "at 1 V a current of 1 A flows".

**1. Changing the length** (material and cross-section locked):

<table><tr><th>l</th><th>R</th><th>current at 1 V</th></tr><tr><td>1 m</td><td>1 Ω</td><td>1 A</td></tr><tr><td>2 m</td><td>2 Ω</td><td>0.5 A</td></tr><tr><td>4 m</td><td>4 Ω</td><td>0.25 A</td></tr></table>

Twice the length – twice the resistance, half the current.

**2. Changing the cross-section** (length 1 m, constantan): first you had to predict R at 1 mm². You measured:

<table><tr><th>A</th><th>R</th><th>current at 1 V</th></tr><tr><td>0.5 mm²</td><td>1 Ω</td><td>1 A</td></tr><tr><td>1 mm²</td><td>0.5 Ω</td><td>2 A</td></tr><tr><td>2 mm²</td><td>0.25 Ω</td><td>4 A</td></tr></table>

Twice the cross-section – half the resistance, twice the current.

**3. Changing the material** (always 1 m and 0.5 mm²): copper 0.034 Ω, iron 0.2 Ω, constantan 1 Ω. At 1 V that gives about 29.4 A for copper, 5 A for iron and 1 A for constantan.`
  },
  why: {
    de: `Im Metall wird der Strom von Elektronen getragen, die sich durch das Gitter aus Metallatomen schlängeln. Dabei stoßen sie immer wieder an die Atome – das ist der Widerstand.

**Länge:** Ein doppelt so langer Draht ist ein doppelt so langer Weg mit doppelt so vielen Hindernissen. Darum gilt R ~ l.

**Querschnitt:** Ein dicker Draht ist wie viele dünne Drähte, die nebeneinander liegen. Jeder Einzeldraht hat denselben Widerstand, aber der Strom verteilt sich auf alle. Mehr Platz – weniger Widerstand. Darum gilt R ~ 1 / A. Beachte: Es kommt auf den **Querschnitt** an, also die Fläche, und nicht auf den Durchmesser. Doppelter Durchmesser heißt vierfache Fläche.

**Material:** In Kupfer können sich die Elektronen leichter bewegen als in Eisen, in Eisen leichter als in Konstantan. Diese Eigenschaft des Stoffes beschreibt der [[spezifischer_widerstand|spezifische Widerstand]] ρ. Er ist der Widerstand eines Drahtes von 1 m Länge und 1 mm² Querschnitt. In der Messung siehst du das so: Der Konstantandraht hat ρ = 0,50 Ω·mm²/m. Mit 1 m Länge, aber nur dem halben Querschnitt (0,5 mm² statt 1 mm²) ist sein Widerstand doppelt so groß wie ρ, also 1 Ω.

Das Elektronenbild ist stark vereinfacht, erklärt aber die Richtung aller drei Abhängigkeiten. Alles gilt bei gleichbleibender Temperatur. Bei jeder Messung hast du außerdem die anderen Größen festgehalten, so konnte jede Abhängigkeit einzeln sichtbar werden.`,
    zh: `金属中的电流由电子携带，电子在金属原子组成的晶格间曲折前进。它们不断碰撞原子——这就是电阻。

**长度：** 导线长一倍，路程长一倍，障碍也多一倍。所以 R ∝ l。

**横截面积：** 粗导线就像许多并排放着的细导线。每根细导线的电阻相同，但电流分散到所有细导线上。通道多——电阻小。所以 R ∝ 1 / A。注意：起作用的是**横截面积**，即面积，而不是直径。直径加倍，面积就是四倍。

**材料：** 电子在铜中比在铁中容易运动，在铁中又比在康铜中容易运动。物质的这一性质用[[spezifischer_widerstand|电阻率]] ρ 来描述。它等于长 1 m、横截面积 1 mm² 的导线的电阻。在测量中可以这样看：康铜的 ρ = 0.50 Ω·mm²/m。导线长 1 m，但横截面积只有 1 mm² 的一半（0.5 mm²），所以电阻比 ρ 大一倍，即 1 Ω。

这个电子图像是很简化的，但能解释三种关系的变化方向。以上都是在温度不变时成立。此外，每次测量你都保持其余的量不变，所以每种关系都能单独显现出来。`,
    en: `In a metal the current is carried by electrons winding their way through the lattice of metal atoms. Again and again they bump into the atoms – that is the resistance.

**Length:** a wire twice as long is a path twice as long with twice as many obstacles. That is why R ∝ l.

**Cross-section:** a thick wire is like many thin wires lying side by side. Each single wire has the same resistance, but the current spreads over all of them. More room – less resistance. That is why R ∝ 1 / A. Note: what counts is the **cross-section**, the area, not the diameter. Twice the diameter means four times the area.

**Material:** electrons move more easily in copper than in iron, and more easily in iron than in constantan. This property of the substance is described by the [[spezifischer_widerstand|resistivity]] ρ. It is the resistance of a wire 1 m long with a cross-section of 1 mm². In the measurement you see it like this: constantan has ρ = 0.50 Ω·mm²/m. With a length of 1 m but only half the cross-section (0.5 mm² instead of 1 mm²), the resistance is twice ρ, that is 1 Ω.

The electron picture is greatly simplified, but it explains the direction of all three dependences. Everything holds at constant temperature. In every measurement you also held the other quantities fixed, so each dependence could show up on its own.`
  },
  formula: {
    intro: {
      de: 'Länge und Querschnitt haben wir einzeln untersucht, das Material über ρ ergänzt. In einer Formel zusammengesetzt:',
      zh: '我们分别研究了长度和横截面积，并用 ρ 加入了材料。合成一个公式：',
      en: 'We studied length and cross-section separately and added the material through ρ. Put together in one formula:'
    },
    eq: 'R = ρ · l / A',
    read: {
      de: 'R gleich Rho mal l durch A.',
      zh: 'R 等于 ρ 乘以 l 除以 A。',
      en: 'R equals rho times l divided by A.'
    },
    symbols: [
      ['R', { de: 'Widerstand in Ohm (Ω)', zh: '电阻，单位欧姆（Ω）', en: 'resistance in ohms (Ω)' }],
      ['ρ', { de: 'spezifischer Widerstand in Ω·mm²/m (Kupfer 0,017; Eisen 0,10; Konstantan 0,50)', zh: '电阻率，单位 Ω·mm²/m（铜 0.017；铁 0.10；康铜 0.50）', en: 'resistivity in Ω·mm²/m (copper 0.017; iron 0.10; constantan 0.50)' }],
      ['l', { de: 'Länge des Drahtes in Metern (m)', zh: '导线长度，单位米（m）', en: 'length of the wire in metres (m)' }],
      ['A', { de: 'Querschnitt in mm²', zh: '横截面积，单位 mm²', en: 'cross-section in mm²' }]
    ],
    example: {
      de: `Eisendraht, 2 m lang, 1 mm² dick (so zeigt es die Zusammenfassung im Labor): R = 0,10 · 2 / 1 Ω = **0,2 Ω**. Bei 1 V fließen also 1 V / 0,2 Ω = **5 A**.

Konstantan, 4 m, 0,5 mm²: R = 0,50 · 4 / 0,5 Ω = **4 Ω** – wie in deiner Messung.

Wichtig: ρ ist hier in Ω·mm²/m angegeben. Dann muss l in Metern und A in mm² eingesetzt werden, sonst stimmt die Einheit nicht.`,
      zh: `铁丝，长 2 m，粗 1 mm²（实验室小结里正是这个设置）：R = 0.10 · 2 / 1 Ω = **0.2 Ω**。加 1 V 时电流为 1 V / 0.2 Ω = **5 A**。

康铜，4 m，0.5 mm²：R = 0.50 · 4 / 0.5 Ω = **4 Ω**——与你的测量一致。

注意：这里 ρ 的单位是 Ω·mm²/m，所以 l 要用米，A 要用 mm² 代入，否则单位对不上。`,
      en: `Iron wire, 2 m long, 1 mm² thick (as the summary in the lab shows): R = 0.10 · 2 / 1 Ω = **0.2 Ω**. At 1 V a current of 1 V / 0.2 Ω = **5 A** flows.

Constantan, 4 m, 0.5 mm²: R = 0.50 · 4 / 0.5 Ω = **4 Ω** – as in your measurement.

Important: here ρ is given in Ω·mm²/m. So l must be put in in metres and A in mm², otherwise the unit does not fit.`
    },
    deeper: {
      de: 'Warum Ω·mm²/m? Aus R = ρ · l / A folgt ρ = R · A / l. Setzt man R in Ω, A in mm² und l in m ein, erhält man die Einheit Ω·mm²/m. In der Physik rechnet man oft mit m² statt mm²; dann ist ρ für Kupfer 1,7 · 10⁻⁸ Ω·m. Beide Angaben bedeuten dasselbe.',
      zh: '为什么是 Ω·mm²/m？由 R = ρ · l / A 得 ρ = R · A / l。R 取 Ω、A 取 mm²、l 取 m，就得到单位 Ω·mm²/m。物理中常用 m² 代替 mm²，这时铜的 ρ 是 1.7 · 10⁻⁸ Ω·m。两种写法意思相同。',
      en: 'Why Ω·mm²/m? From R = ρ · l / A follows ρ = R · A / l. Put R in Ω, A in mm² and l in m, and you get the unit Ω·mm²/m. In physics one often uses m² instead of mm²; then ρ for copper is 1.7 · 10⁻⁸ Ω·m. Both mean the same.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein dickerer Draht hat mehr Widerstand, weil mehr Metall da ist.“', zh: '“粗导线含的金属多，所以电阻更大。”', en: '"A thicker wire has more resistance because there is more metal."' },
      fix: {
        de: 'Es ist umgekehrt: Mehr Metall im Querschnitt heißt mehr Platz für den Strom, also **weniger** Widerstand. Bei 1 m Konstantan war 0,5 mm² gleich 1 Ω, 1 mm² nur 0,5 Ω und 2 mm² nur 0,25 Ω.',
        zh: '恰好相反：横截面中金属越多，电流的通道越多，电阻就**越小**。1 m 康铜丝，0.5 mm² 时 1 Ω，1 mm² 时只有 0.5 Ω，2 mm² 时只有 0.25 Ω。',
        en: 'It is the other way round: more metal in the cross-section means more room for the current, so **less** resistance. With 1 m of constantan, 0.5 mm² gave 1 Ω, 1 mm² only 0.5 Ω and 2 mm² only 0.25 Ω.'
      }
    },
    {
      claim: { de: '„Doppelter Querschnitt, dreimal so lang – das gleicht sich aus.“', zh: '“横截面积加倍、长度变成三倍——正好抵消。”', en: '"Twice the cross-section, three times as long – that balances out."' },
      fix: {
        de: 'Nur gleiche Faktoren heben sich auf. Hier ist R = ρ · 3l / 2A = 1,5-mal so groß wie vorher. Die Formel zeigt dir immer, welcher Faktor wo steht: l steht oben, A unten.',
        zh: '只有相同的倍数才会抵消。这里 R = ρ · 3l / 2A，是原来的 1.5 倍。公式会告诉你各个倍数的位置：l 在分子，A 在分母。',
        en: 'Only equal factors cancel. Here R = ρ · 3l / 2A, which is 1.5 times as large as before. The formula always shows where each factor goes: l on top, A at the bottom.'
      }
    },
    {
      claim: { de: '„Doppelter Durchmesser halbiert den Widerstand.“', zh: '“直径加倍，电阻减半。”', en: '"Twice the diameter halves the resistance."' },
      fix: {
        de: 'Für den Widerstand zählt die Querschnittsfläche. Bei doppeltem Durchmesser wird die Fläche viermal so groß, und der Widerstand sinkt auf ein Viertel.',
        zh: '起作用的是横截面积。直径加倍时，面积变为四倍，电阻降为原来的四分之一。',
        en: 'What counts is the cross-sectional area. With twice the diameter the area becomes four times as large and the resistance drops to a quarter.'
      }
    },
    {
      claim: { de: '„Der Widerstand eines Drahtes hängt davon ab, wie viel Spannung anliegt.“', zh: '“导线的电阻取决于加多大的电压。”', en: '"The resistance of a wire depends on how much voltage is applied."' },
      fix: {
        de: 'In der Formel R = ρ · l / A kommt keine Spannung vor. Der Widerstand ist eine Eigenschaft des Drahtes. Die Spannung bestimmt nur, wie groß der Strom ist. Das Labor rechnet den Strom bei 1 V aus – bei 2 V wäre er doppelt so groß, der Widerstand bliebe gleich.',
        zh: '公式 R = ρ · l / A 里没有电压。电阻是导线本身的性质，电压只决定电流有多大。实验室算的是 1 V 时的电流——加 2 V 时电流是两倍，电阻不变。',
        en: 'The formula R = ρ · l / A contains no voltage. Resistance is a property of the wire. The voltage only decides how large the current is. The lab calculates the current at 1 V – at 2 V it would be twice as large, the resistance would stay the same.'
      }
    }
  ],
  life: {
    de: `**Leitungen:** Kupfer hat einen kleinen spezifischen Widerstand und ist deshalb das Metall für Kabel. Ein Gerät mit großer Stromstärke, etwa ein Elektroherd, braucht ein Kabel mit großem Querschnitt: Das hat kleinen Widerstand und wird nicht so heiß wie ein dünnes. Das Kabel einer kleinen Tischlampe darf dünn sein.

**Heizdrähte:** Hier ist ein **großer** Widerstand erwünscht, damit der Draht heiß wird. Man nimmt Legierungen mit großem spezifischem Widerstand, zum Beispiel Nickel-Chrom, und dünne, lange Drähte.

Im nächsten Experiment, „Kurzschluss, Sicherung, Sicherheit“, siehst du, was passiert, wenn der Widerstand eines Stromkreises fast null wird und wozu eine Sicherung gut ist.`,
    zh: `**电缆：** 铜的电阻率小，所以是做电缆的金属。大电流的电器，比如电炉，需要横截面积大的电缆：它的电阻小，不会像细电缆那样发热严重。小台灯的电线可以很细。

**电热丝：** 这里需要的是**大**电阻，好让导线发热。人们用电阻率大的合金，例如镍铬合金，并且用又细又长的导线。

在下一个实验“短路、保险丝与用电安全”中，你会看到电路电阻几乎变成零时会发生什么，以及保险丝有什么用。`,
    en: `**Cables:** copper has a small resistivity and is therefore the metal for cables. An appliance with a large current, such as an electric cooker, needs a cable with a large cross-section: it has a small resistance and does not get as hot as a thin one. The cord of a small table lamp may be thin.

**Heating wires:** here a **large** resistance is wanted so that the wire gets hot. People use alloys with a large resistivity, for example nickel-chromium, and thin, long wires.

In the next experiment, "Short circuit, fuses and safety", you will see what happens when the resistance of a circuit becomes almost zero and what a fuse is for.`
  },
  quiz: [
    {
      q: { de: 'Ein Konstantandraht ist 3 m lang und hat 0,5 mm² Querschnitt (ρ = 0,50 Ω·mm²/m). Wie groß ist sein Widerstand?', zh: '一根康铜丝长 3 m，横截面积 0.5 mm²（ρ = 0.50 Ω·mm²/m）。它的电阻有多大？', en: 'A constantan wire is 3 m long and has a cross-section of 0.5 mm² (ρ = 0.50 Ω·mm²/m). What is its resistance?' },
      options: [
        { de: '3 Ω', zh: '3 Ω', en: '3 Ω' },
        { de: '0,33 Ω', zh: '0.33 Ω', en: '0.33 Ω' },
        { de: '1,5 Ω', zh: '1.5 Ω', en: '1.5 Ω' },
        { de: '0,75 Ω', zh: '0.75 Ω', en: '0.75 Ω' }
      ],
      answer: 0,
      explain: { de: 'R = 0,50 · 3 / 0,5 Ω = 3 Ω. Das passt zur Messung: 1 m hatte 1 Ω, dreifache Länge gibt dreifachen Widerstand.', zh: 'R = 0.50 · 3 / 0.5 Ω = 3 Ω。这与测量相符：1 m 为 1 Ω，三倍长度就是三倍电阻。', en: 'R = 0.50 · 3 / 0.5 Ω = 3 Ω. That fits the measurement: 1 m had 1 Ω, three times the length gives three times the resistance.' }
    },
    {
      q: { de: 'Ein Draht aus demselben Material wird doppelt so lang und hat nur den halben Querschnitt. Wie ändert sich sein Widerstand?', zh: '同一种材料的导线长度加倍，横截面积减半。它的电阻怎样变化？', en: 'A wire of the same material is made twice as long and has only half the cross-section. How does its resistance change?' },
      options: [
        { de: 'Er wird viermal so groß.', zh: '变为四倍。', en: 'It becomes four times as large.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Er wird halb so groß.', zh: '变为一半。', en: 'It becomes half as large.' }
      ],
      answer: 0,
      explain: { de: 'Doppelte Länge verdoppelt R, halber Querschnitt verdoppelt R noch einmal: R = ρ · 2l / (A/2) = 4 · ρ · l / A.', zh: '长度加倍使 R 加倍，横截面积减半又使 R 再加倍：R = ρ · 2l / (A/2) = 4 · ρ · l / A。', en: 'Twice the length doubles R, half the cross-section doubles R once more: R = ρ · 2l / (A/2) = 4 · ρ · l / A.' }
    },
    {
      q: { de: 'Ein Kupferdraht und ein Konstantandraht haben gleiche Länge und gleichen Querschnitt und liegen an derselben Spannung. Welcher Draht lässt den größeren Strom durch?', zh: '一根铜丝和一根康铜丝长度相同、横截面积相同，接在同一电压上。哪根导线通过的电流更大？', en: 'A copper wire and a constantan wire have the same length and the same cross-section and are connected to the same voltage. Which wire carries the larger current?' },
      options: [
        { de: 'Der Kupferdraht, weil sein Widerstand kleiner ist.', zh: '铜丝，因为它的电阻更小。', en: 'The copper wire, because its resistance is smaller.' },
        { de: 'Der Konstantandraht, weil sein Widerstand größer ist.', zh: '康铜丝，因为它的电阻更大。', en: 'The constantan wire, because its resistance is larger.' },
        { de: 'Beide gleich, weil Länge und Querschnitt gleich sind.', zh: '一样大，因为长度和横截面积相同。', en: 'Both the same, because length and cross-section are the same.' }
      ],
      answer: 0,
      explain: { de: 'Das Material zählt: ρ von Kupfer (0,017) ist viel kleiner als ρ von Konstantan (0,50). Bei gleicher Spannung fließt durch den kleineren Widerstand der größere Strom.', zh: '材料有关：铜的 ρ（0.017）远小于康铜的 ρ（0.50）。电压相同时，电阻小的导线通过的电流大。', en: 'The material counts: ρ of copper (0.017) is much smaller than ρ of constantan (0.50). At the same voltage the smaller resistance carries the larger current.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 0.50 * 1 / 0.5, note: 'R constantan 1 m, 0.5 mm² in Ω' },
    { v: 2, calc: () => 0.50 * 2 / 0.5, note: 'R constantan 2 m' },
    { v: 4, calc: () => 0.50 * 4 / 0.5, note: 'R constantan 4 m' },
    { v: 0.5, calc: () => 1 / (0.50 * 2 / 0.5), note: 'current at 1 V, 2 m' },
    { v: 0.25, calc: () => 1 / (0.50 * 4 / 0.5), note: 'current at 1 V, 4 m' },
    { v: 0.5, calc: () => 0.50 * 1 / 1, note: 'R constantan 1 mm²' },
    { v: 0.25, calc: () => 0.50 * 1 / 2, note: 'R constantan 2 mm²' },
    { v: 2, calc: () => 1 / (0.50 * 1 / 1), note: 'current at 1 V, 1 mm²' },
    { v: 4, calc: () => 1 / (0.50 * 1 / 2), note: 'current at 1 V, 2 mm²' },
    { v: 0.034, calc: () => 0.017 * 1 / 0.5, note: 'R copper 1 m, 0.5 mm²' },
    { v: 0.2, calc: () => 0.10 * 1 / 0.5, note: 'R iron 1 m, 0.5 mm²' },
    { v: 29.4, calc: () => 1 / (0.017 / 0.5), approx: true, note: 'copper current at 1 V (sim: 3 sig. digits)' },
    { v: 5, calc: () => 1 / (0.10 * 1 / 0.5), note: 'iron current at 1 V' },
    { v: 0.2, calc: () => 0.10 * 2 / 1, note: 'R iron 2 m, 1 mm²' },
    { v: 5, calc: () => 1 / (0.10 * 2 / 1), note: 'iron 2 m 1 mm² current at 1 V' },
    { v: 1.5, calc: () => (0.5 * 3 / 2) / (0.5 * 1 / 1), note: 'factor 3l / 2A' },
    { v: 3, calc: () => 0.50 * 3 / 0.5, note: 'quiz 1 R' },
    { v: 0.33, calc: () => 1 / 3, approx: true, note: 'quiz 1 wrong option 1/3' },
    { v: 0.75, calc: () => 0.5 * 3 / 2, note: 'quiz 1 wrong option' },
    { v: 0.1, calc: () => 0.10, note: 'rho iron (given)' },
    { v: 0.017, calc: () => 0.017, note: 'rho copper (given)' },
    { v: 1.7e-8, calc: () => 0.017 * 1e-6, note: 'rho copper in Ω·m' }
  ]
});
