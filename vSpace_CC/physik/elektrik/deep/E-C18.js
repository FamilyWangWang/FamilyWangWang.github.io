/* E-C18 · Wissen: Gemischte Lämpchen */
Lab.deep({
  id: 'E-C18',
  lead: {
    de: 'Parallel leuchtet die starke Lampe heller, in Reihe die schwache. Wer den Widerstand aus dem Aufdruck berechnet, löst fast jedes Lampenrätsel.',
    zh: '并联时强灯更亮，串联时弱灯更亮。会从标注算出电阻，几乎所有灯泡谜题都能解开。',
    en: 'In parallel the strong lamp is brighter, in series the weak one. If you can calculate the resistance from the print, you can solve almost any lamp puzzle.'
  },
  seen: {
    de: 'Starkes Lämpchen: 6 V, 3 W, also 12 Ω. Schwaches Lämpchen: 6 V, 1 W, also 36 Ω.\n\n<table><tr><th>an 6 V</th><th>stark</th><th>schwach</th></tr><tr><td>parallel</td><td>6 V, 3 W</td><td>6 V, 1 W</td></tr><tr><td>in Reihe</td><td>1,5 V, 0,19 W</td><td>4,5 V, 0,56 W</td></tr></table>\n\nEin einzelnes Lämpchen in Reihe mit einer Gruppe an 9 V: Bei zwei Lämpchen in der Gruppe bekommt es genau 6 V, bei vier schon 7,2 V.',
    zh: '强灯：6 V，3 W，电阻 12 Ω。弱灯：6 V，1 W，电阻 36 Ω。\n\n<table><tr><th>接 6 V</th><th>强灯</th><th>弱灯</th></tr><tr><td>并联</td><td>6 V，3 W</td><td>6 V，1 W</td></tr><tr><td>串联</td><td>1.5 V，0.19 W</td><td>4.5 V，0.56 W</td></tr></table>\n\n单独一只灯与一组灯串联，接 9 V：组里有两只时，它正好得到 6 V；有四只时，已经是 7.2 V。',
    en: 'Strong lamp: 6 V, 3 W, so 12 Ω. Weak lamp: 6 V, 1 W, so 36 Ω.\n\n<table><tr><th>at 6 V</th><th>strong</th><th>weak</th></tr><tr><td>parallel</td><td>6 V, 3 W</td><td>6 V, 1 W</td></tr><tr><td>in series</td><td>1.5 V, 0.19 W</td><td>4.5 V, 0.56 W</td></tr></table>\n\nA single lamp in series with a group at 9 V: with two lamps in the group it gets exactly 6 V, with four already 7.2 V.'
  },
  why: {
    de: '**Warum hat die starke Lampe den kleineren Widerstand?** Beide sind für dieselbe Spannung gebaut. Mehr Leistung bei gleicher Spannung heißt mehr Strom. Mehr Strom fließt nur, wenn der Widerstand kleiner ist. Der Glühfaden der starken Lampe ist deshalb dicker oder kürzer.\n\n**Warum dreht sich die Rangfolge um?** Man muss fragen, was für beide Lampen **gleich** ist. Parallel ist es die Spannung. Dann gewinnt die Lampe, durch die mehr Strom fließt, also die mit dem kleinen Widerstand. In Reihe ist der Strom gleich. Dann gewinnt die Lampe, an der mehr Spannung liegt, also die mit dem großen Widerstand. Diese eine Frage löst die meisten Aufgaben: Was ist gleich?\n\n**Warum teilt sich die Spannung im Verhältnis der Widerstände?** Durch 12 Ω und 36 Ω fließt derselbe Strom. Für den dreifachen Widerstand braucht er die dreifache Spannung. Zusammen müssen beide Teile genau die Batteriespannung ergeben: 1,5 V + 4,5 V = 6 V.\n\n**Warum wird das einzelne Lämpchen heller, wenn in der Gruppe eines dazukommt?** Das neue Lämpchen öffnet dem Strom einen zweiten Weg. Der Widerstand der Gruppe halbiert sich. Der ganze Kreis hat nun weniger Widerstand, also fließt mehr Strom, und dieser Strom geht vollständig durch das einzelne. Die Gruppe bekommt dagegen weniger Spannung und wird dunkler.\n\n**Warum passen nicht alle vier an 12 V parallel?** Jedes Lämpchen bekäme 12 V statt 6 V. Bei festem Widerstand verdoppelt sich dann der Strom, und die Leistung wird viermal so groß. Statt 3 W wären es 12 W. Der Faden brennt durch.\n\n**Warum gehören gleiche zusammen?** In einem Zweig aus zwei gleichen Widerständen kann keiner bevorzugt sein. Aus dieser **Symmetrie** folgt ohne jede Rechnung: Jeder bekommt die Hälfte. Solche Überlegungen sparen im Wettbewerb viel Zeit.\n\n**Wie rechnet man größere Netze?** Von innen nach außen. Ersetze zuerst jede parallele Gruppe durch einen einzigen Widerstand, dann jede Reihe. Am Ende bleibt nur einer übrig, und du kennst den Gesamtstrom. Danach gehst du den Weg zurück und verteilst Spannung und Strom auf die Teile. Zur Kontrolle addierst du alle Leistungen. Die Summe muss genau so groß sein wie Batteriespannung mal Gesamtstrom.\n\n**Wie gut ist das Modell?** Bei einer echten Glühlampe wächst der Widerstand mit der Temperatur. Kalt beträgt er oft nur etwa ein Zehntel des Wertes im Betrieb. In unserer Reihenschaltung läuft die starke Lampe weit unter ihrer Leistung und bleibt kühl. Ihr Widerstand ist also noch kleiner als 12 Ω, und sie bekommt noch weniger Spannung als berechnet. Das Modell übertreibt den Unterschied nicht, es unterschätzt ihn sogar. Auch das Auge spielt mit: Ein nur schwach glühender Faden sendet fast nur unsichtbares Infrarot aus.\n\n**Und eine echte Batterie?** Wir nehmen an, dass sie immer dieselbe Spannung liefert. Belastet man eine kleine 9-V-Batterie mit vielen Lämpchen, sinkt ihre Spannung spürbar. Schreibe solche Annahmen in deine Lösung. Das bringt Punkte, denn es zeigt, dass du die Grenzen deiner Rechnung kennst.',
    zh: '**为什么强灯的电阻反而小？** 两只灯是为同样的电压设计的。电压相同而功率更大，说明电流更大。只有电阻更小，电流才会更大。所以强灯的灯丝更粗，或者更短。\n\n**次序为什么会颠倒？** 要问一句：对两只灯来说，什么是**相同**的？并联时，电压相同，流过电流多的灯胜出，也就是电阻小的那只。串联时，电流相同，分到电压多的灯胜出，也就是电阻大的那只。这一个问题就能解决大部分题目：什么是相同的？\n\n**为什么电压按电阻的比例分配？** 流过 12 Ω 和 36 Ω 的电流相同。电阻是三倍，就需要三倍的电压。两部分加起来，必须正好等于电池电压：1.5 V + 4.5 V = 6 V。\n\n**组里多接一只灯，为什么单独的那只会变亮？** 新的灯给电流开了第二条路。这一组的电阻减半，整个电路的电阻变小，电流变大，而这些电流全部要经过单独的那只灯。组里的灯分到的电压却变少了，于是变暗。\n\n**为什么四只灯不能全部并联到 12 V？** 那样每只灯得到的是 12 V，而不是 6 V。电阻固定时，电流翻倍，功率变成四倍。本来 3 W 的灯变成 12 W，灯丝就烧断了。\n\n**为什么相同的要放在一起？** 一条支路里有两个相同的电阻，谁也不会占便宜。由这种**对称性**，不用计算就知道：各分一半。这样的思路在竞赛里很省时间。\n\n**更大的电路怎么算？** 从里往外。先把每个并联组换成一个电阻，再把每条串联支路换成一个。最后只剩一个电阻，总电流就知道了。然后原路返回，把电压和电流分配到各部分。检验时把所有功率加起来，总和必须正好等于电池电压乘总电流。\n\n**模型有多准？** 真实灯泡的电阻随温度升高而变大。冷的时候，常常只有工作时的十分之一左右。在我们的串联电路里，强灯远远达不到额定功率，灯丝不热，它的电阻比 12 Ω 还小，分到的电压也比算出来的更少。所以模型没有夸大差别，反而低估了。眼睛也有影响：微微发热的灯丝发出的几乎全是看不见的红外线。\n\n**真实的电池呢？** 我们假设它的电压始终不变。小小的 9 V 电池如果带很多灯，电压会明显下降。把这样的假设写进解答里，可以得分，因为这说明你知道计算的适用范围。',
    en: '**Why does the strong lamp have the smaller resistance?** Both are built for the same voltage. More power at the same voltage means more current. More current only flows if the resistance is smaller. The filament of the strong lamp is therefore thicker or shorter.\n\n**Why is the order reversed?** You have to ask what is **the same** for both lamps. In parallel it is the voltage. Then the lamp with more current wins, the one with the small resistance. In series the current is the same. Then the lamp with more voltage wins, the one with the large resistance. This one question solves most tasks: what is the same?\n\n**Why does the voltage split in the ratio of the resistances?** The same current flows through 12 Ω and 36 Ω. For three times the resistance it needs three times the voltage. Together both parts must give exactly the battery voltage: 1.5 V + 4.5 V = 6 V.\n\n**Why does the single lamp get brighter when one is added to the group?** The new lamp opens a second path for the current. The resistance of the group is halved. The whole circuit now has less resistance, so more current flows, and all of this current goes through the single lamp. The group, in contrast, gets less voltage and becomes dimmer.\n\n**Why can the four not all be in parallel at 12 V?** Each lamp would get 12 V instead of 6 V. With a fixed resistance the current doubles, and the power becomes four times as large. Instead of 3 W it would be 12 W. The filament burns out.\n\n**Why do equal ones belong together?** In a branch of two equal resistances neither can be favoured. From this **symmetry** it follows without any calculation: each gets half. Such ideas save a lot of time in a competition.\n\n**How do you calculate larger networks?** From the inside to the outside. First replace each parallel group by a single resistance, then each series. In the end only one is left, and you know the total current. Then you go back the same way and share out voltage and current among the parts. As a check you add up all the powers. The sum must be exactly as large as battery voltage times total current.\n\n**How good is the model?** In a real filament lamp the resistance grows with temperature. When cold it is often only about a tenth of its value in operation. In our series circuit the strong lamp runs far below its rated power and stays cool. Its resistance is therefore even smaller than 12 Ω, and it gets even less voltage than calculated. The model does not exaggerate the difference, it even underestimates it. The eye plays a part too: a filament that glows only faintly sends out almost nothing but invisible infrared.\n\n**And a real battery?** We assume that it always supplies the same voltage. If you load a small 9 V battery with many lamps, its voltage drops noticeably. Write such assumptions into your solution. This earns points, because it shows that you know the limits of your calculation.'
  },
  formula: {
    intro: { de: 'Vom Aufdruck zum Widerstand:', zh: '由标注算电阻：', en: 'From the print to the resistance:' },
    eq: 'R = U² / P',
    read: {
      de: 'Widerstand gleich Nennspannung zum Quadrat geteilt durch Nennleistung.',
      zh: '电阻等于额定电压的平方除以额定功率。',
      en: 'Resistance equals rated voltage squared divided by rated power.'
    },
    symbols: [
      ['U', { de: 'aufgedruckte Spannung in V', zh: '标注的电压，单位 V', en: 'printed voltage in V' }],
      ['P', { de: 'aufgedruckte Leistung in W', zh: '标注的功率，单位 W', en: 'printed power in W' }],
      ['R', { de: 'Widerstand im Betrieb in Ω', zh: '工作时的电阻，单位 Ω', en: 'resistance in operation in Ω' }]
    ],
    example: {
      de: '6 V, 3 W: R = 36 : 3 = 12 Ω. In Reihe mit 36 Ω an 6 V fließen 6 : 48 = 0,125 A, und das starke Lämpchen hat 0,125² · 12 ≈ 0,19 W.',
      zh: '6 V，3 W：R = 36 ÷ 3 = 12 Ω。与 36 Ω 串联接 6 V 时，电流是 6 ÷ 48 = 0.125 A，强灯的功率是 0.125² × 12 ≈ 0.19 W。',
      en: '6 V, 3 W: R = 36 : 3 = 12 Ω. In series with 36 Ω at 6 V the current is 6 : 48 = 0.125 A, and the strong lamp has 0.125² · 12 ≈ 0.19 W.'
    },
    deeper: {
      de: 'Woher kommt U² : P? Aus P = U · I folgt I = P : U. Setzt man das in R = U : I ein, erhält man U² : P. Für den Vergleich zweier Lampen gibt es zwei Kurzformen: Bei gleicher Spannung gilt P = U² : R, also großer Widerstand, kleine Leistung. Bei gleichem Strom gilt P = I² · R, also großer Widerstand, große Leistung. Beide Formeln sind richtig. Man muss nur wissen, welche Größe gerade gleich bleibt.',
      zh: 'U² ÷ P 是怎么来的？由 P = U · I 得 I = P ÷ U，代入 R = U ÷ I，就得到 U² ÷ P。比较两只灯时有两个简便公式：电压相同时，P = U² ÷ R，电阻大则功率小；电流相同时，P = I² · R，电阻大则功率大。两个公式都对，只要弄清楚哪个量保持相同。',
      en: 'Where does U² : P come from? From P = U · I follows I = P : U. Put into R = U : I this gives U² : P. For comparing two lamps there are two short forms: at the same voltage P = U² : R, so large resistance, small power. At the same current P = I² · R, so large resistance, large power. Both formulas are correct. You only have to know which quantity stays the same.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die 3-W-Lampe ist immer die hellere.“', zh: '“3 W 的灯总是更亮。”', en: '“The 3 W lamp is always the brighter one.”' },
      fix: {
        de: 'Nur bei ihrer Nennspannung. In Reihe mit einer schwächeren bekommt sie kaum Spannung.',
        zh: '只有在额定电压下才是。和较弱的灯串联时，它几乎分不到电压。',
        en: 'Only at its rated voltage. In series with a weaker one it gets hardly any voltage.'
      }
    },
    {
      claim: {
        de: '„Die erste Lampe verbraucht den Strom, für die zweite bleibt weniger.“',
        zh: '“第一只灯把电流用掉了，留给第二只的就少了。”',
        en: '“The first lamp uses up the current, less is left for the second.”'
      },
      fix: {
        de: 'Der Strom ist überall im unverzweigten Kreis gleich. Umgesetzt wird Energie, nicht Strom.',
        zh: '没有分支的电路里，电流处处相等。被转化的是能量，不是电流。',
        en: 'The current is the same everywhere in a circuit without branches. Energy is converted, not current.'
      }
    },
    {
      claim: { de: '„Mehr Lampen parallel: Alles wird dunkler.“', zh: '“并联的灯越多，全都越暗。”', en: '“More lamps in parallel: everything gets dimmer.”' },
      fix: {
        de: 'Direkt an einer guten Quelle bleibt jede gleich hell. Und ein Lämpchen in Reihe vor der Gruppe wird sogar heller.',
        zh: '直接接在好的电源上，每只灯亮度不变。而与这一组串联的那只灯还会更亮。',
        en: 'Directly at a good source each stays equally bright. And a lamp in series before the group even gets brighter.'
      }
    }
  ],
  life: {
    de: '**Lichterketten:** In alten Ketten liegen viele Lämpchen in Reihe. Bei 23 Stück teilen sich 230 V in je 10 V. Brennt eines durch, wird die ganze Kette dunkel. Setzt man ein falsches Ersatzlämpchen ein, leuchtet es zu hell oder gar nicht.\n\n**Zu Hause:** Steckdosen und Lampen sind parallel geschaltet. Jedes Gerät bekommt die vollen 230 V und lässt sich einzeln schalten.\n\n**Autos:** Rücklicht und Bremslicht einer alten Lampe sitzen oft in einem Glas, mit zwei Fäden von 5 W und 21 W. Beide sind für 12 V gebaut.\n\n**Zum Ausprobieren:** Nimm zwei verschiedene kleine Glühlämpchen, eine Flachbatterie und Krokodilkabel. Schalte sie erst parallel, dann in Reihe. Achte darauf, dass die Batteriespannung nicht größer ist als der Aufdruck. Mit der Steckdose experimentiert man niemals.',
    zh: '**灯串：** 老式灯串里许多小灯串联。23 只灯分 230 V，每只 10 V。烧断一只，整串都灭。换上不合适的灯，它就会太亮，或者根本不亮。\n\n**家里：** 插座和电灯都是并联的。每个电器都得到完整的 230 V，也能单独开关。\n\n**汽车：** 老式灯泡常把尾灯和刹车灯装在同一个玻璃壳里，有 5 W 和 21 W 两根灯丝，都按 12 V 设计。\n\n**动手试试：** 找两只不同的小灯泡、一块扁电池和几根鳄鱼夹导线。先并联，再串联。注意电池电压不能超过灯上标的值。绝对不要用墙上的插座做实验。',
    en: '**Fairy lights:** in old strings many small lamps are in series. With 23 of them 230 V split into 10 V each. If one burns out, the whole string goes dark. If you put in a wrong replacement, it shines too brightly or not at all.\n\n**At home:** sockets and lamps are connected in parallel. Each device gets the full 230 V and can be switched on its own.\n\n**Cars:** the tail light and brake light of an old lamp often sit in one glass, with two filaments of 5 W and 21 W. Both are built for 12 V.\n\n**Try it out:** take two different small filament lamps, a flat battery and crocodile leads. Connect them first in parallel, then in series. Make sure that the battery voltage is not larger than the print. Never experiment with the wall socket.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Lampe A (12 V, 24 W) und eine Lampe B (12 V, 6 W) mit festen Widerständen liegen in Reihe an 12 V. Wie verhalten sich die Spannungen A : B?',
        zh: 'A 灯（12 V，24 W）和 B 灯（12 V，6 W）电阻固定，串联接 12 V。电压之比 A : B 是多少？',
        en: 'A lamp A (12 V, 24 W) and a lamp B (12 V, 6 W) with fixed resistances are in series at 12 V. What is the ratio of the voltages A : B?'
      },
      options: [{ de: '4 : 1', zh: '4 : 1', en: '4 : 1' }, { de: '1 : 1', zh: '1 : 1', en: '1 : 1' }, { de: '1 : 4', zh: '1 : 4', en: '1 : 4' }],
      answer: 2,
      explain: {
        de: 'A hat 6 Ω, B hat 24 Ω. Der größere Widerstand bekommt mehr Spannung.',
        zh: 'A 是 6 Ω，B 是 24 Ω。电阻大的分到更多电压。',
        en: 'A has 6 Ω, B has 24 Ω. The larger resistance gets more voltage.'
      }
    },
    {
      q: {
        de: 'Zwei gleiche Lampen liegen in Reihe an einer festen Spannung. Eine davon wird mit einem Draht überbrückt. Was macht die andere?',
        zh: '两只相同的灯串联，接在固定电压上。用导线把其中一只短接。另一只会怎样？',
        en: 'Two equal lamps are in series at a fixed voltage. One of them is bridged with a wire. What does the other one do?'
      },
      options: [
        { de: 'Sie geht aus.', zh: '熄灭。', en: 'It goes out.' },
        { de: 'Sie wird heller.', zh: '变亮。', en: 'It gets brighter.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 1,
      explain: { de: 'Sie bekommt jetzt die ganze Spannung statt der Hälfte.', zh: '它现在得到全部电压，而不是一半。', en: 'It now gets the whole voltage instead of half.' }
    },
    {
      q: {
        de: 'Welche Frage hilft beim Vergleich zweier Lampen in einer Schaltung zuerst?',
        zh: '比较电路里的两只灯，应该先问什么？',
        en: 'Which question helps first when comparing two lamps in a circuit?'
      },
      options: [
        { de: 'Haben beide denselben Strom oder dieselbe Spannung?', zh: '它们的电流相同，还是电压相同？', en: 'Do both have the same current or the same voltage?' },
        { de: 'Welche liegt näher an der Batterie?', zh: '哪只离电池更近？', en: 'Which one is nearer to the battery?' },
        { de: 'Welche ist größer gebaut?', zh: '哪只个头更大？', en: 'Which one is bigger in size?' }
      ],
      answer: 0,
      explain: {
        de: 'Danach weiß man, ob P = I² · R oder P = U² : R den Vergleich entscheidet.',
        zh: '然后就知道该用 P = I² · R 还是 P = U² ÷ R 来比较。',
        en: 'Then you know whether P = I² · R or P = U² : R decides the comparison.'
      }
    }
  ],
  ledger: [
    { v: 12, calc: () => 36 / 3, note: 'Ω' },
    { v: 36, calc: () => 36 / 1, note: 'Ω' },
    { v: 1.5, calc: () => 6 * 12 / 48, note: 'V' },
    { v: 4.5, calc: () => 6 * 36 / 48, note: 'V' },
    { v: 0.125, calc: () => 6 / 48, note: 'A' },
    { v: 0.19, calc: () => 0.125 ** 2 * 12, note: 'W' },
    { v: 0.56, calc: () => 0.125 ** 2 * 36, note: 'W' },
    { v: 7.2, calc: () => 9 * 4 / 5, note: 'V' },
    { v: 6, calc: () => 9 * 2 / 3, note: 'V' },
    { v: 48, calc: () => 12 + 36, note: 'Ω' },
    { v: 10, calc: () => 230 / 23, note: 'V' },
    { v: 24, calc: () => 144 / 6, note: 'Ω lamp B' },
    { v: 3, calc: () => 36 / 12, note: 'ratio' },
    { v: 4, calc: () => 24 / 6, note: 'ratio' }
  ]
});
