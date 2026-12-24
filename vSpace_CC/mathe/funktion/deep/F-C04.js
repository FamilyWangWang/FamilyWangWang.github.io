/* F-C04 · Wissen: Würfelzerfall und Exponentialfunktion / 掷骰子"衰变"与指数函数 / Dice decay and the exponential function */
Lab.deep({
  id: 'F-C04',
  lead: {
    de: 'Wenn in jedem Schritt derselbe **Anteil** wegfällt, wird mit einem festen Faktor multipliziert. Daraus entsteht eine [[exponentialfunktion]]: Die Anzahl nimmt erst schnell, dann immer langsamer ab und halbiert sich in gleichen Abständen.',
    zh: '如果每一步都去掉同样的**比例**，就相当于乘以一个固定的因数。由此得到[[exponentialfunktion]]：数量起初减少得快，以后越来越慢，并且每隔同样长的时间就减半。',
    en: 'If the same **share** goes away in every step, you multiply by a fixed factor. This gives an [[exponentialfunktion]]: the number falls fast at first, then more and more slowly, and halves at equal intervals.'
  },
  seen: {
    de: `Auf dem Filztisch lagen 100 Würfel. Mit „▶ Würfeln“ wurden alle noch vorhandenen Würfel geworfen. Jeder Würfel mit einer Sechs färbte sich rot und verschwand. Die Anzeige nannte die Runde k, die übrigen Würfel N und die Zahl der zuletzt weggenommenen Sechser. Im Diagramm kam in jeder Runde ein roter Punkt dazu. Die grüne gestrichelte Linie markiert die Hälfte.

Zuerst hast du gewürfelt, bis höchstens 50 Würfel übrig waren, meist nach etwa 4 Runden. Am Anfang fielen ungefähr 17 Würfel pro Runde weg, später weniger. Danach hast du getippt, wann nur noch etwa ein Viertel da ist. Richtig ist: nach etwa 8 Runden. Mit „+5 Runden“ ging es bis mindestens Runde 12, und du hast „Modell N₀ · (5/6)^k zeigen“ eingeschaltet. Die goldene gestrichelte Kurve verlief nahe an deinen Punkten.

Deine Zahlen sind Zufall und sehen bei jedem Versuch etwas anders aus. Das Modell liefert dagegen feste Werte (gerundet):

<table><tr><th>Runde k</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>8</th><th>12</th></tr><tr><td>Modell N</td><td>100</td><td>83</td><td>69</td><td>58</td><td>48</td><td>23</td><td>11</td></tr></table>

Zum Schluss hast du mit 200 Würfeln begonnen. Die Hälfte (100) war wieder nach etwa 4 Runden erreicht.`,
    zh: `绒布桌面上放着 100 个骰子。点“▶ 掷一轮”，所有剩下的骰子都被掷一次。掷出六点的骰子变红，然后消失。读数显示轮数 k、剩下的骰子数 N，以及上一轮拿走了几个六点。图上每轮增加一个红点。绿色虚线标出一半。

首先你一直掷到最多剩 50 个，通常大约 4 轮。开始时每轮大约拿走 17 个，后来越来越少。接着你猜什么时候只剩约四分之一。正确答案是大约 8 轮之后。你用“+5 轮”至少掷到第 12 轮，并打开“显示模型 N₀ · (5/6)^k”。金色虚线曲线离你的点很近。

你得到的数是随机的，每次实验都会有些不同。模型给出的则是固定的值（四舍五入）：

<table><tr><th>轮数 k</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>8</th><th>12</th></tr><tr><td>模型 N</td><td>100</td><td>83</td><td>69</td><td>58</td><td>48</td><td>23</td><td>11</td></tr></table>

最后你从 200 个骰子开始。又是大约 4 轮就只剩一半（100 个）。`,
    en: `There were 100 dice on the felt table. With "▶ Throw" all remaining dice were thrown. Every die showing a six turned red and vanished. The readout gave the round k, the dice left N and the number of sixes taken away last time. In the diagram a red dot was added each round. The green dashed line marks one half.

First you threw until at most 50 dice were left, usually after about 4 rounds. At the start about 17 dice went per round, later fewer. Then you guessed when only about a quarter would be left. The right answer is after about 8 rounds. With "+5 rounds" you went to at least round 12 and switched on "Show the model N₀ · (5/6)^k". The golden dashed curve ran close to your dots.

Your numbers are random and differ a little in every trial. The model, however, gives fixed values (rounded):

<table><tr><th>round k</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>8</th><th>12</th></tr><tr><td>model N</td><td>100</td><td>83</td><td>69</td><td>58</td><td>48</td><td>23</td><td>11</td></tr></table>

At the end you started with 200 dice. Half of them (100) was again reached after about 4 rounds.`
  },
  why: {
    de: `**Warum der Faktor 5/6?** Ein Würfel hat sechs gleich wahrscheinliche Augenzahlen. Fünf davon lassen ihn im Spiel, nur die Sechs wirft ihn hinaus. Die [[wahrscheinlichkeit]] zu bleiben ist also 5/6. Deshalb bleiben **im Mittel** fünf Sechstel der vorhandenen Würfel übrig. Bei vielen Würfeln liegt das Ergebnis meist nahe daran.

**Warum entsteht eine Potenz?** Die nächste Runde kennt nur die Würfel, die noch da sind. Vom Rest bleiben wieder 5/6. Nach einer Runde sind es im Mittel 100 · 5/6, nach zwei Runden 100 · 5/6 · 5/6, nach k Runden 100 mal k Faktoren 5/6, also 100 · (5/6)<sup>k</sup>. Die Variable steht im Exponenten.

**Warum wird die Kurve flacher?** Weg fällt im Mittel immer ein Sechstel von dem, was noch da ist. Wo wenig ist, kann auch nur wenig wegfallen. Bei einer linearen Funktion wäre dagegen die Abnahme in jeder Runde gleich groß, und die Gerade würde irgendwann die Null erreichen. Die Modellkurve kommt der Null beliebig nahe, erreicht sie aber nie, denn jeder Faktor ist positiv.

**Warum ist die Halbwertszeit immer gleich?** Geh von irgendeiner Runde k aus und warte T weitere Runden. Dann kommen T neue Faktoren dazu: N(k + T) = N(k) · (5/6)<sup>T</sup>. Wie stark die Anzahl schrumpft, hängt also nur von T ab, nicht von k und nicht von N₀. Ist (5/6)<sup>T</sup> = 1/2, halbiert sich jede beliebige Anzahl in derselben Zeit T. Deshalb dauerte es mit 200 Würfeln nicht doppelt so lange.

**Wie erkennt man so ein Wachstum in Messwerten?** Teile jeden Wert durch den vorherigen. Bei einer linearen Abnahme ist die **Differenz** zweier Nachbarwerte immer gleich, bei einer exponentiellen der **Quotient**. In der Tabelle oben ist 83 : 100 = 0,83 und 58 : 69 ≈ 0,84. Beides liegt nahe bei 5/6; kleine Unterschiede kommen vom Runden. Die Differenzen dagegen werden immer kleiner: von 100 auf 83 sind es 17, von 69 auf 58 nur noch 11. Prüfe das auch an deinen eigenen Würfen: Dort schwankt der Quotient stärker, weil jede Runde vom Zufall abhängt, besonders wenn nur noch wenige Würfel übrig sind.

Ein Vergleich: Ein Rabatt von 20 % nimmt von einem teuren Mantel mehr Euro weg als von einer billigen Mütze, der Anteil ist aber derselbe.

Die echten Würfel halten sich nur ungefähr an das Modell. Bei wenigen Würfeln macht der Zufall viel aus, und irgendwann ist vielleicht wirklich keiner mehr da.`,
    zh: `**为什么因数是 5/6？** 一个骰子有六个可能性相同的点数。其中五个让它留下，只有六点让它出局。所以留下的[[wahrscheinlichkeit]]是 5/6。因此**平均**剩下现有骰子的六分之五。骰子很多时，实际结果通常很接近这个值。

**为什么出现乘方？** 下一轮只涉及还在的骰子。剩下的又保留 5/6。一轮后平均是 100 · 5/6，两轮后是 100 · 5/6 · 5/6，k 轮后是 100 乘以 k 个 5/6，即 100 · (5/6)<sup>k</sup>。变量在指数上。

**为什么曲线越来越平？** 平均来说，每次去掉的总是现有数量的六分之一。现有的少，能去掉的也就少。而线性函数每轮减少的量一样多，直线迟早会降到零。模型曲线可以无限接近零，但永远达不到零，因为每个因数都是正数。

**为什么半衰期总是一样？** 从任意一轮 k 出发，再等 T 轮，就多了 T 个因数：N(k + T) = N(k) · (5/6)<sup>T</sup>。可见数量缩小多少只取决于 T，与 k 和 N₀ 都无关。如果 (5/6)<sup>T</sup> = 1/2，那么任何数量都在同样的时间 T 内减半。所以用 200 个骰子并没有花两倍的时间。

**怎样从数据中认出这种变化？** 把每个值除以前一个值。线性减少时，相邻两个值的**差**总是相同；指数减少时，相同的是它们的**商**。在上面的表格里，83 ÷ 100 = 0.83，58 ÷ 69 ≈ 0.84，两者都接近 5/6，小的差别来自四舍五入。差却越来越小：从 100 到 83 相差 17，从 69 到 58 只相差 11。也可以用你自己掷出的数检验一下：那里的商波动更大，因为每一轮都取决于偶然，剩下的骰子很少时尤其如此。

打个比方：同样减价 20 % 时，贵大衣减掉的钱比便宜帽子多，但减掉的比例是一样的。

真实的骰子只是大致符合模型。骰子很少时，偶然性的影响很大，最后也可能真的一个都不剩。`,
    en: `**Why the factor 5/6?** A die has six equally likely faces. Five of them keep it in the game, only the six throws it out. So the [[wahrscheinlichkeit]] of staying is 5/6. So **on average** five sixths of the dice present remain. With many dice, the result is usually close to this.

**Why does a power appear?** The next round only concerns the dice that are still there. Of these, again 5/6 remain. After one round there are on average 100 · 5/6, after two rounds 100 · 5/6 · 5/6, after k rounds 100 times k factors of 5/6, that is 100 · (5/6)<sup>k</sup>. The variable is in the exponent.

**Why does the curve get flatter?** On average, what goes is always one sixth of what is still there. Where there is little, only little can go. With a linear function the decrease would be the same in every round, and the straight line would reach zero sooner or later. The model curve gets as close to zero as you like but never reaches it, because every factor is positive.

**Why is the half-life always the same?** Start from any round k and wait T more rounds. Then T new factors are added: N(k + T) = N(k) · (5/6)<sup>T</sup>. So how much the number shrinks depends only on T, not on k and not on N₀. If (5/6)<sup>T</sup> = 1/2, any number at all halves in the same time T. That is why it did not take twice as long with 200 dice.

**How can you recognise such a change in data?** Divide each value by the one before. With a linear decrease the **difference** of two neighbouring values is always the same, with an exponential one the **quotient**. In the table above 83 divided by 100 = 0.83 and 58 divided by 69 ≈ 0.84. Both are close to 5/6; small differences come from rounding. The differences, however, keep getting smaller: from 100 to 83 it is 17, from 69 to 58 only 11. Test this with your own throws too: there the quotient fluctuates more, because every round depends on chance, especially when only few dice are left.

A comparison: a 20 % discount takes more euros off an expensive coat than off a cheap cap, but the share is the same.

Real dice follow the model only roughly. With few dice chance matters a lot, and at some point there may really be none left.`
  },
  formula: {
    intro: {
      de: 'Die Anzahl nach k Runden ist die Anfangszahl mal k-mal derselbe Faktor q. Beim Würfeln mit der Sechser-Regel ist q = 5/6.',
      zh: 'k 轮后的数量等于开始时的数量乘以 k 次同一个因数 q。按“六点拿走”的规则掷骰子，q = 5/6。',
      en: 'The number after k rounds is the starting number times the same factor q, k times. For the dice with the six rule, q = 5/6.'
    },
    eq: 'N(k) = N₀ · q^k',
    read: {
      de: 'N von k gleich N null mal q hoch k.',
      zh: 'N(k) 等于 N 零乘以 q 的 k 次方。',
      en: 'N of k equals N zero times q to the power k.'
    },
    symbols: [
      ['N(k)', { de: 'Anzahl nach k Runden (im Modell)', zh: 'k 轮后的数量（模型值）', en: 'number after k rounds (in the model)' }],
      ['N₀', { de: 'Anzahl am Anfang', zh: '开始时的数量', en: 'number at the start' }],
      ['q', { de: 'Faktor pro Runde, hier 5/6 (ohne Einheit)', zh: '每轮的因数，这里是 5/6（无单位）', en: 'factor per round, here 5/6 (no unit)' }],
      ['k', { de: 'Nummer der Runde', zh: '轮数', en: 'number of the round' }]
    ],
    example: {
      de: `100 Würfel, k = 4: N(4) = 100 · (5/6)<sup>4</sup> = 100 · 625/1296 ≈ **48**. Das ist knapp unter der Hälfte.

k = 8: N(8) = 100 · (5/6)<sup>8</sup> ≈ **23**, etwa ein Viertel.

200 Würfel, k = 4: N(4) ≈ **96**, wieder knapp unter der Hälfte.`,
      zh: `100 个骰子，k = 4：N(4) = 100 · (5/6)<sup>4</sup> = 100 · 625/1296 ≈ **48**，略少于一半。

k = 8：N(8) = 100 · (5/6)<sup>8</sup> ≈ **23**，大约四分之一。

200 个骰子，k = 4：N(4) ≈ **96**，同样略少于一半。`,
      en: `100 dice, k = 4: N(4) = 100 · (5/6)<sup>4</sup> = 100 · 625/1296 ≈ **48**. That is just under half.

k = 8: N(8) = 100 · (5/6)<sup>8</sup> ≈ **23**, about a quarter.

200 dice, k = 4: N(4) ≈ **96**, again just under half.`
    },
    deeper: {
      de: `Die [[halbwertszeit]] T erfüllt (5/6)<sup>T</sup> = 1/2. Logarithmieren auf beiden Seiten gibt T · lg(5/6) = lg(1/2), also T = lg 0,5 : lg(5/6) ≈ **3,8** Runden. Gewürfelt wird nur in ganzen Runden, deshalb steht in der Lektion „etwa 4“.`,
      zh: `[[halbwertszeit]] T 满足 (5/6)<sup>T</sup> = 1/2。两边取对数得 T · lg(5/6) = lg(1/2)，所以 T = lg 0.5 ÷ lg(5/6) ≈ **3.8** 轮。掷骰子只能按整轮进行，所以课里说“大约 4 轮”。`,
      en: `The [[halbwertszeit]] T satisfies (5/6)<sup>T</sup> = 1/2. Taking logarithms on both sides gives T · log(5/6) = log(1/2), so T = log 0.5 divided by log(5/6) ≈ **3.8** rounds. You can only throw whole rounds, which is why the lesson says "about 4".`
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Anfang fallen etwa 17 Würfel weg, also ist nach 6 Runden alles weg.“', zh: '“开始时大约拿走 17 个，所以 6 轮后就全没了。”', en: '"About 17 dice go at first, so after 6 rounds they are all gone."' },
      fix: {
        de: 'Die 17 sind ein Sechstel von 100. Später ist es ein Sechstel von viel weniger Würfeln. Im Modell sind nach 6 Runden noch etwa 33 da.',
        zh: '17 是 100 的六分之一。以后是少得多的骰子的六分之一。按模型，6 轮后还有大约 33 个。',
        en: 'The 17 is one sixth of 100. Later it is one sixth of far fewer dice. In the model about 33 are still there after 6 rounds.'
      }
    },
    {
      claim: { de: '„Nach zwei Halbwertszeiten ist nichts mehr übrig.“', zh: '“经过两个半衰期就什么都不剩了。”', en: '"After two half-lives nothing is left."' },
      fix: {
        de: 'Die zweite [[halbwertszeit]] halbiert nur den Rest. Es bleibt die Hälfte der Hälfte, also ein Viertel.',
        zh: '第二个[[halbwertszeit]]只把剩下的部分减半。剩下的是一半的一半，也就是四分之一。',
        en: 'The second [[halbwertszeit]] only halves the rest. Half of a half remains, that is one quarter.'
      }
    },
    {
      claim: { de: '„Ein Würfel, der lange keine Sechs gezeigt hat, ist bald dran.“', zh: '“很久没掷出六点的骰子，很快就该轮到它了。”', en: '"A die that has not shown a six for a long time is due soon."' },
      fix: {
        de: 'Ein Würfel hat kein Gedächtnis. In jeder Runde ist die Wahrscheinlichkeit für eine Sechs 1/6, egal was vorher kam.',
        zh: '骰子没有记忆。不管以前掷出过什么，每一轮掷出六点的概率都是 1/6。',
        en: 'A die has no memory. In every round the probability of a six is 1/6, whatever came before.'
      }
    },
    {
      claim: { de: '„Liegen meine Punkte neben der Kurve, ist das Modell falsch.“', zh: '“我的点不在曲线上，说明模型错了。”', en: '"My dots are off the curve, so the model is wrong."' },
      fix: {
        de: 'Die Kurve beschreibt den Mittelwert über viele Versuche. Ein einzelner Versuch streut zufällig darum. Kleine Abweichungen sind normal.',
        zh: '曲线描述的是很多次实验的平均值。单次实验会在它周围随机波动，小的偏差是正常的。',
        en: 'The curve describes the average over many trials. A single trial scatters randomly around it. Small deviations are normal.'
      }
    }
  ],
  life: {
    de: `**Radioaktivität:** Atomkerne zerfallen zufällig, so wie ein Würfel zufällig die Sechs zeigt, nur ohne feste Runden. Für sehr viele Kerne gilt eine [[halbwertszeit]]. Bei Iod-131, das in der Medizin verwendet wird, sind es etwa 8 Tage. Mit Kohlenstoff-14 bestimmt man das Alter alter Holzfunde.

**Medikamente:** Viele Wirkstoffe baut der Körper ungefähr so ab, dass in gleichen Zeiten derselbe Anteil verschwindet.

**Heißer Tee:** Der Temperaturunterschied zur Raumluft nimmt näherungsweise exponentiell ab.

Ist der Faktor größer als 1, wächst die Größe statt zu schrumpfen. Darum geht es in der nächsten Lektion „Zinseszins: Wie das Geld von selbst wächst“.`,
    zh: `**放射性：** 原子核的衰变是随机的，就像骰子随机掷出六点，只是没有固定的轮次。对于数量极多的原子核，有一个[[halbwertszeit]]。医学上使用的碘-131，半衰期约为 8 天。利用碳-14 可以测定古代木制遗物的年代。

**药物：** 许多药物成分在体内的代谢大致是：相同的时间内消失相同的比例。

**热茶：** 它与室内空气的温度差近似按指数规律减小。

如果因数大于 1，这个量就不是缩小而是增长。下一课“复利：钱如何自己增长”讲的就是这个。`,
    en: `**Radioactivity:** Atomic nuclei decay at random, just as a die shows a six at random, only without fixed rounds. For very many nuclei there is a [[halbwertszeit]]. For iodine-131, which is used in medicine, it is about 8 days. Carbon-14 is used to find the age of old wooden objects.

**Medicines:** The body breaks down many active substances roughly so that in equal times the same share disappears.

**Hot tea:** The temperature difference to the room air decreases approximately exponentially.

If the factor is greater than 1, the quantity grows instead of shrinking. That is the topic of the next lesson, "Compound interest: how money grows by itself".`
  },
  quiz: [
    {
      q: { de: 'Sechser-Regel, 600 Würfel am Anfang. Wie viele sind nach 2 Runden im Mittel noch da?', zh: '按“六点拿走”的规则，开始有 600 个骰子。2 轮后平均还剩多少个？', en: 'Six rule, 600 dice at the start. How many are left on average after 2 rounds?' },
      options: [
        { de: 'etwa 417', zh: '约 417 个', en: 'about 417' },
        { de: 'etwa 400', zh: '约 400 个', en: 'about 400' },
        { de: 'etwa 500', zh: '约 500 个', en: 'about 500' }
      ],
      answer: 0,
      explain: { de: '600 · 5/6 = 500 nach einer Runde, 500 · 5/6 ≈ 417 nach zwei Runden. 400 wäre zweimal 100 abgezogen.', zh: '一轮后 600 · 5/6 = 500，两轮后 500 · 5/6 ≈ 417。400 是两次各减 100 得到的，是错的。', en: '600 · 5/6 = 500 after one round, 500 · 5/6 ≈ 417 after two. 400 would be subtracting 100 twice.' }
    },
    {
      q: { de: 'Ein Stoff hat die Halbwertszeit 8 Tage. Am Anfang sind es 80 mg. Wie viel ist nach 24 Tagen noch nicht zerfallen?', zh: '某种物质的半衰期是 8 天。开始时有 80 mg。24 天后还有多少没有衰变？', en: 'A substance has a half-life of 8 days. At the start there are 80 mg. How much has not yet decayed after 24 days?' },
      options: [
        { de: '10 mg', zh: '10 mg', en: '10 mg' },
        { de: '20 mg', zh: '20 mg', en: '20 mg' },
        { de: '0 mg', zh: '0 mg', en: '0 mg' }
      ],
      answer: 0,
      explain: { de: '24 Tage sind 3 Halbwertszeiten: 80, 40, 20, 10 mg.', zh: '24 天是 3 个半衰期：80、40、20、10 mg。', en: '24 days are 3 half-lives: 80, 40, 20, 10 mg.' }
    },
    {
      q: { de: 'Bei welcher Regel nimmt die Anzahl der Würfel linear ab?', zh: '按哪条规则，骰子的数量是线性减少的？', en: 'With which rule does the number of dice decrease linearly?' },
      options: [
        { de: 'In jeder Runde werden genau 10 Würfel weggenommen.', zh: '每轮正好拿走 10 个骰子。', en: 'In every round exactly 10 dice are taken away.' },
        { de: 'In jeder Runde wird die Hälfte der übrigen Würfel weggenommen.', zh: '每轮拿走剩下骰子的一半。', en: 'In every round half of the remaining dice are taken away.' },
        { de: 'In jeder Runde wird jeder Würfel mit einer Sechs weggenommen.', zh: '每轮拿走所有掷出六点的骰子。', en: 'In every round every die showing a six is taken away.' }
      ],
      answer: 0,
      explain: { de: 'Linear heißt: pro Schritt gleich viel weg. Die beiden anderen Regeln nehmen einen Anteil weg.', zh: '线性的意思是每一步减少同样多。另外两条规则去掉的是一个比例。', en: 'Linear means the same amount goes each step. The other two rules take away a share.' }
    }
  ],
  ledger: [
    { v: 17, calc: () => 100 / 6, note: 'sixes in round 1 on average' },
    { v: 0.83, calc: () => 83 / 100, note: 'quotient from rounded table' },
    { v: 0.84, calc: () => 58 / 69, note: 'quotient from rounded table' },
    { v: 11, calc: () => 69 - 58, note: 'difference from rounded table' },
    { v: 83, calc: () => 100 * Math.pow(5 / 6, 1), note: 'model k = 1' },
    { v: 69, calc: () => 100 * Math.pow(5 / 6, 2), note: 'model k = 2' },
    { v: 58, calc: () => 100 * Math.pow(5 / 6, 3), note: 'model k = 3' },
    { v: 48, calc: () => 100 * Math.pow(5 / 6, 4), note: 'model k = 4' },
    { v: 23, calc: () => 100 * Math.pow(5 / 6, 8), note: 'model k = 8' },
    { v: 11, calc: () => 100 * Math.pow(5 / 6, 12), note: 'model k = 12' },
    { v: 96, calc: () => 200 * Math.pow(5 / 6, 4), note: 'model 200 dice k = 4' },
    { v: 33, calc: () => 100 * Math.pow(5 / 6, 6), note: 'model k = 6' },
    { v: 3.8, calc: () => Math.log(0.5) / Math.log(5 / 6), note: 'half-life in rounds' },
    { v: 417, calc: () => 600 * Math.pow(5 / 6, 2), note: 'quiz 1' },
    { v: 10, calc: () => 80 / Math.pow(2, 24 / 8), note: 'quiz 2' }
  ]
});
