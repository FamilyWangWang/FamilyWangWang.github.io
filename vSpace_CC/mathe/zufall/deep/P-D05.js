/* P-D05 · Wissen: Der Hypothesentest / 假设检验 / The hypothesis test */
function tail(n, p, k) { let s = 0, t = Math.pow(1 - p, n); for (let i = 0; i <= n; i++) { if (i >= k) s += t; t *= (n - i) / (i + 1) * p / (1 - p); } return s; }
Lab.deep({
  id: 'P-D05',
  lead: {
    de: 'Mit einem **Hypothesentest** entscheidest du anhand zufälliger Daten, ob du eine Behauptung verwirfst. Die Regel dafür legst du **vor** dem Versuch fest. Sie kann sich irren, aber unter klaren Annahmen über die Münze kannst du berechnen, wie oft das passiert.',
    zh: '用**假设检验**，可以根据随机数据决定是否拒绝一个说法。判断规则要在试验**之前**定好。这条规则可能出错，但只要对硬币作出明确的假设，出错的概率就可以算出来。',
    en: 'With a **hypothesis test** you decide from random data whether to reject a claim. You fix the rule for this **before** the experiment. The rule can be wrong, but under clear assumptions about the coin you can calculate how often that happens.'
  },
  seen: {
    de: `Im Labor fallen 100 Münzen auf ein Tablett. ★ bedeutet Kopf, K ist die Anzahl der Köpfe. Die Behauptung „Die Münze ist fair“ heißt **Nullhypothese H₀**: p = ½. Die Regel lautet: Ist K ≥ 59, wird H₀ verworfen, sonst bleibt sie stehen.

Zuerst hast du mit **▶ 1 Test (100 Würfe)** eine faire Münze geprüft. Meist kommt dabei ein K zwischen 40 und 60 heraus. Dann hast du mit **+100 Tests** mindestens 300 Tests gesammelt. Im Diagramm steht für jeden Wert von K eine Säule, die zeigt, wie viele Tests ihn geliefert haben. Ab k = 59 sind die Säulen rot. Obwohl die Münze fair ist, landen auch dort Tests, auf lange Sicht etwa 4 bis 5 %.

Mit der gezinkten Münze (p = 0,6) wanderte der Säulenberg nach rechts. Aber nur ein Teil der Tests war rot, auf lange Sicht etwa 62 %. Die übrigen rund 38 % entlarven die Münze nicht.

Zuletzt hast du den **kritischen Wert** auf k = 55 verschoben. Die Daten blieben gleich, nur die Grenze zwischen Grau und Rot wanderte.

<table><tr><th>kritischer Wert k</th><th>faire Münze: H₀ verworfen</th><th>Münze mit p = 0,6: H₀ nicht verworfen</th></tr><tr><td>55</td><td>18,4 %</td><td>13,1 %</td></tr><tr><td>59</td><td>4,4 %</td><td>37,7 %</td></tr></table>

Die Tabelle zeigt berechnete Wahrscheinlichkeiten. Deine Anteile im Labor schwanken zufällig um diese Werte, bei wenigen hundert Tests auch um einige Prozentpunkte.`,
    zh: `实验室里，100 枚硬币落在托盘上。★ 表示正面，K 是正面的个数。“硬币是公平的”这个说法叫作**原假设 H₀**：p = ½。规则是：如果 K ≥ 59，就拒绝 H₀，否则保留它。

你先用 **▶ 做 1 次检验（抛 100 次）** 检验了一枚公平的硬币。K 通常在 40 到 60 之间。然后你用 **+100 次检验** 积累了至少 300 次检验。图中每个 K 值对应一根柱子，表示有多少次检验得到了这个值。从 k = 59 起柱子是红色的。虽然硬币是公平的，仍有一些检验落在那里，长期来看大约占 4% 到 5%。

换成做过手脚的硬币（p = 0.6），柱子堆整体向右移。但只有一部分检验是红色的，长期来看大约占 62%。其余约 38% 识破不了这枚硬币。

最后你把**临界值**移到 k = 55。数据没有变，只是灰色和红色的分界线移动了。

<table><tr><th>临界值 k</th><th>公平硬币：拒绝 H₀</th><th>p = 0.6 的硬币：不拒绝 H₀</th></tr><tr><td>55</td><td>18.4%</td><td>13.1%</td></tr><tr><td>59</td><td>4.4%</td><td>37.7%</td></tr></table>

表中是计算出的概率。你在实验室里得到的比例会在这些值附近随机波动，只有几百次检验时，相差几个百分点也不奇怪。`,
    en: `In the lab 100 coins fall onto a tray. ★ means heads, and K is the number of heads. The claim "the coin is fair" is called the **null hypothesis H₀**: p = ½. The rule is: if K ≥ 59, H₀ is rejected, otherwise it stands.

First you tested a fair coin with **▶ 1 test (100 tosses)**. K mostly lies between 40 and 60. Then you used **+100 tests** to collect at least 300 tests. In the diagram each value of K has a bar showing how many tests gave it. From k = 59 on the bars are red. Although the coin is fair, some tests land there too, in the long run about 4 to 5 %.

With the loaded coin (p = 0.6) the pile of bars moved to the right. But only some of the tests were red, in the long run about 62 %. The remaining 38 % or so do not expose the coin.

Finally you moved the **critical value** to k = 55. The data stayed the same, only the border between grey and red moved.

<table><tr><th>critical value k</th><th>fair coin: H₀ rejected</th><th>coin with p = 0.6: H₀ not rejected</th></tr><tr><td>55</td><td>18.4 %</td><td>13.1 %</td></tr><tr><td>59</td><td>4.4 %</td><td>37.7 %</td></tr></table>

The table shows calculated probabilities. Your shares in the lab vary randomly around these values, with a few hundred tests even by some percentage points.`
  },
  why: {
    de: `**Was K tut, wenn p bekannt ist.** Die 100 Würfe sind unabhängig, und jeder zeigt mit derselben Wahrscheinlichkeit p Kopf. Darum folgt K einer [[binomialverteilung|Binomialverteilung]] mit n = 100. Für die faire Münze ist der [[erwartungswert|Erwartungswert]] 50 und die [[standardabweichung|Standardabweichung]] 5, für p = 0,6 sind es 60 und etwa 4,9.

**Warum irrt der Test?** Auch eine faire Münze kann viele Köpfe liefern. Das ist selten, aber nicht unmöglich. Verwirfst du H₀, obwohl sie stimmt, ist das der **Fehler erster Art**. Seine Wahrscheinlichkeit α erhält man, indem man unter H₀ die Wahrscheinlichkeiten aller Werte von K ab k addiert. Umgekehrt liefert die gezinkte Münze manchmal wenige Köpfe. Bleibt H₀ stehen, obwohl sie falsch ist, ist das der **Fehler zweiter Art** mit der Wahrscheinlichkeit β.

**Warum gerade 59?** Man gibt oft vor, dass α höchstens 5 % sein soll. Mit k = 58 wäre α ≈ 6,7 %, also zu groß. Mit k = 59 ist α ≈ 4,4 %. Damit ist 59 der kleinste kritische Wert, der die Vorgabe einhält. Die Grenze von 5 % ist dabei eine Vereinbarung und kein Naturgesetz. Wer vorsichtiger sein will, verlangt zum Beispiel höchstens 1 % und braucht dann einen größeren kritischen Wert.

**Warum tauscht k den einen Fehler gegen den anderen?** Erhöhst du k, fallen Werte aus dem **Ablehnungsbereich** K ≥ k heraus. Ihre Wahrscheinlichkeiten sind positiv. Also wird α kleiner, und im selben Schritt wird β größer, weil dieselben Werte nun zu „nicht verwerfen“ gehören. Das ist wie bei einem Rauchmelder: Stellst du ihn unempfindlicher ein, gibt es weniger Fehlalarme, aber er übersieht eher ein Feuer.

**Warum helfen mehr Würfe?** Sie helfen, wenn man den kritischen Wert passend mitwachsen lässt. Betrachte den Anteil K/n. Seine Standardabweichung ist √(p(1 − p)/n). Vervierfachst du n, halbiert sie sich. Die beiden Verteilungen um 0,5 und um 0,6 werden schmaler und überlappen weniger. Beispiel: Bei 400 Würfen und k = 218 ist α ≈ 4,0 % und β ≈ 1,1 %. Diese Werte sind berechnet, denn im Labor hat ein Test immer 100 Würfe. Mit k = 59 bei 400 Würfen würde fast jeder Test verwerfen.`,
    zh: `**p 已知时 K 的表现。**100 次抛掷相互独立，每次出现正面的概率都是同一个 p。所以 K 服从 n = 100 的[[binomialverteilung|二项分布]]。公平硬币的[[erwartungswert|期望]]是 50，[[standardabweichung|标准差]]是 5；p = 0.6 时分别是 60 和约 4.9。

**检验为什么会出错？**公平的硬币也可能出现很多正面。这种情况少见，但并非不可能。H₀ 正确却被拒绝，就是**第一类错误**。它的概率 α 这样得到：在 H₀ 下，把 K 从 k 起所有取值的概率相加。反过来，做过手脚的硬币有时也只出现较少的正面。H₀ 错误却被保留，就是**第二类错误**，概率为 β。

**为什么偏偏是 59？**人们常要求 α 最多为 5%。若取 k = 58，α ≈ 6.7%，太大了。取 k = 59 时 α ≈ 4.4%。所以 59 是满足这个要求的最小临界值。5% 这个界限只是一种约定，不是自然定律。想更谨慎的人，比如可以要求最多 1%，这时就需要更大的临界值。

**为什么移动 k 是用一种错误换另一种？**提高 k，一些取值就离开了**拒绝域** K ≥ k。它们的概率都是正数。因此 α 变小，同时 β 变大，因为这些取值现在归到了“不拒绝”一边。这就像烟雾报警器：调得迟钝一些，误报少了，但更容易漏掉真正的火情。

**为什么多抛几次有帮助？**只要让临界值相应地增大，多抛就有帮助。看正面的比例 K/n。它的标准差是 √(p(1 − p)/n)。n 变为 4 倍，标准差减半。以 0.5 和 0.6 为中心的两个分布变窄，重叠减少。例如：抛 400 次、取 k = 218，则 α ≈ 4.0%，β ≈ 1.1%。这些是计算值，因为实验室里每次检验固定抛 100 次。如果抛 400 次仍用 k = 59，几乎每次检验都会拒绝。`,
    en: `**How K behaves when p is known.** The 100 tosses are independent, and each shows heads with the same probability p. So K follows a [[binomialverteilung|binomial distribution]] with n = 100. For the fair coin the [[erwartungswert|expected value]] is 50 and the [[standardabweichung|standard deviation]] 5; for p = 0.6 they are 60 and about 4.9.

**Why does the test make errors?** Even a fair coin can give many heads. That is rare but not impossible. Rejecting H₀ although it is true is the **type I error**. Its probability α is obtained by adding, under H₀, the probabilities of all values of K from k on. Conversely, the loaded coin sometimes gives few heads. Keeping H₀ although it is false is the **type II error**, with probability β.

**Why 59 of all numbers?** One often requires α to be at most 5 %. With k = 58, α ≈ 6.7 %, which is too large. With k = 59, α ≈ 4.4 %. So 59 is the smallest critical value that meets the requirement. The 5 % limit is a convention, not a law of nature. Someone who wants to be more careful may demand at most 1 %, for example, and then needs a larger critical value.

**Why does k trade one error for the other?** If you raise k, some values leave the **rejection region** K ≥ k. Their probabilities are positive. So α gets smaller, and in the same step β gets larger, because these values now belong to "do not reject". It is like a smoke detector: make it less sensitive and there are fewer false alarms, but it more easily misses a fire.

**Why do more tosses help?** They help if you let the critical value grow suitably with them. Look at the share K/n. Its standard deviation is √(p(1 − p)/n). If you make n four times as large, it is halved. The two distributions around 0.5 and around 0.6 become narrower and overlap less. Example: with 400 tosses and k = 218, α ≈ 4.0 % and β ≈ 1.1 %. These values are calculated, since a test in the lab always has 100 tosses. With k = 59 and 400 tosses almost every test would reject.`
  },
  formula: {
    intro: {
      de: 'Für n Würfe, die Regel „H₀ verwerfen, wenn K ≥ k“ und eine gezinkte Münze mit p = 0,6 sind die beiden Fehlerwahrscheinlichkeiten Summen von Binomialwahrscheinlichkeiten.',
      zh: '抛 n 次、规则为“K ≥ k 时拒绝 H₀”、做过手脚的硬币取 p = 0.6 时，两类错误的概率都是二项概率的和。',
      en: 'For n tosses, the rule "reject H₀ if K ≥ k" and a loaded coin with p = 0.6, both error probabilities are sums of binomial probabilities.'
    },
    eq: { de: 'α = P(K ≥ k | p = 0,5)    β = P(K ≤ k − 1 | p = 0,6)    P(K = i) = (n über i) · pⁱ · (1 − p)ⁿ⁻ⁱ', zh: 'α = P(K ≥ k | p = 0.5)    β = P(K ≤ k − 1 | p = 0.6)    P(K = i) = C(n, i) · pⁱ · (1 − p)ⁿ⁻ⁱ', en: 'α = P(K ≥ k | p = 0.5)    β = P(K ≤ k − 1 | p = 0.6)    P(K = i) = (n choose i) · pⁱ · (1 − p)ⁿ⁻ⁱ' },
    read: {
      de: 'Alpha ist die Wahrscheinlichkeit für mindestens k Köpfe bei fairer Münze. Beta ist die Wahrscheinlichkeit für höchstens k minus 1 Köpfe bei der gezinkten Münze.',
      zh: 'α 是硬币公平时至少出现 k 次正面的概率。β 是硬币做过手脚时最多出现 k 减 1 次正面的概率。',
      en: 'Alpha is the probability of at least k heads with a fair coin. Beta is the probability of at most k minus 1 heads with the loaded coin.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Würfe pro Test', zh: '每次检验的抛掷次数', en: 'number of tosses per test' }],
      ['K', { de: 'Anzahl der Köpfe (Zufallsgröße)', zh: '正面个数（随机变量）', en: 'number of heads (random variable)' }],
      ['k', { de: 'kritischer Wert', zh: '临界值', en: 'critical value' }],
      ['p', { de: 'Wahrscheinlichkeit für Kopf bei einem Wurf', zh: '单次抛掷出现正面的概率', en: 'probability of heads on one toss' }],
      ['α, β', { de: 'Wahrscheinlichkeit des Fehlers erster bzw. zweiter Art', zh: '第一类、第二类错误的概率', en: 'probability of the type I and type II error' }]
    ],
    example: {
      de: 'Mit n = 100 und k = 59 ergibt die Summe der Binomialwahrscheinlichkeiten von i = 59 bis 100 bei p = 0,5: α ≈ 4,4 %. Von i = 0 bis 58 bei p = 0,6 ergibt sie β ≈ 37,7 %. Die gezinkte Münze wird also mit 1 − β ≈ 62,3 % entdeckt.',
      zh: '取 n = 100、k = 59：当 p = 0.5 时，把 i = 59 到 100 的二项概率相加，得 α ≈ 4.4%。当 p = 0.6 时，把 i = 0 到 58 的相加，得 β ≈ 37.7%。所以做过手脚的硬币被发现的概率是 1 − β ≈ 62.3%。',
      en: 'With n = 100 and k = 59, adding the binomial probabilities from i = 59 to 100 at p = 0.5 gives α ≈ 4.4 %. Adding from i = 0 to 58 at p = 0.6 gives β ≈ 37.7 %. So the loaded coin is detected with probability 1 − β ≈ 62.3 %.'
    }
  },
  mistakes: [
    {
      claim: { de: '„H₀ wurde nicht verworfen, also ist die Münze fair.“', zh: '“H₀ 没有被拒绝，所以硬币是公平的。”', en: '"H₀ was not rejected, so the coin is fair."' },
      fix: { de: 'Die Daten reichen nur nicht aus, um H₀ zu verwerfen. Eine Münze mit p = 0,6 besteht den Test mit k = 59 in etwa 38 % der Fälle.', zh: '这只说明数据不足以拒绝 H₀。在 k = 59 的检验中，p = 0.6 的硬币大约有 38% 的情况能通过。', en: 'The data are just not enough to reject H₀. A coin with p = 0.6 passes the test with k = 59 in about 38 % of cases.' }
    },
    {
      claim: { de: '„α = 4,4 % heißt: Nach einer Ablehnung ist die Münze nur mit 4,4 % fair.“', zh: '“α = 4.4% 的意思是：拒绝之后，硬币公平的概率只有 4.4%。”', en: '"α = 4.4 % means: after a rejection the coin is fair with only 4.4 %."' },
      fix: { de: 'α ist unter der Annahme berechnet, dass H₀ stimmt: So oft wird eine faire Münze beschuldigt, wenn man viele solche Münzen mit derselben Regel prüft. Wie wahrscheinlich eine bestimmte Münze fair ist, sagt α nicht. Dazu müsste man unter anderem wissen, wie häufig gezinkte Münzen überhaupt sind.', zh: 'α 是在假定 H₀ 成立的条件下算出的：用同一规则检验很多枚公平硬币时，被冤枉的就占这么大比例。它并不说明某一枚硬币是公平的概率有多大。要知道这一点，除其他信息外，还得知道做过手脚的硬币本来有多常见。', en: 'α is calculated assuming H₀ is true: this is how often a fair coin gets accused when many such coins are tested with the same rule. It does not say how likely a particular coin is to be fair. For that you would need to know, among other things, how common loaded coins are in the first place.' }
    },
    {
      claim: { de: '„Ich werfe erst und wähle dann den kritischen Wert passend.“', zh: '“我先抛，再挑一个合适的临界值。”', en: '"I toss first and then choose a suitable critical value."' },
      fix: { de: 'Wer die Grenze nach dem Ergebnis legt, kann fast jedes gewünschte Urteil erzeugen. Das berechnete α gilt nur, wenn die Regel vorher feststand.', zh: '看到结果再定界线，几乎想得出什么结论都行。算出的 α 只有在规则事先定好时才成立。', en: 'If you set the border after seeing the result, you can produce almost any verdict you like. The calculated α only holds if the rule was fixed beforehand.' }
    },
    {
      claim: { de: '„Ein großes k ist immer besser, weil dann niemand zu Unrecht beschuldigt wird.“', zh: '“k 越大越好，因为这样就没有人被冤枉。”', en: '"A large k is always better, because then nobody is wrongly accused."' },
      fix: { de: 'α wird dann klein, aber β groß: Der Test entdeckt die gezinkte Münze immer seltener. Welcher Fehler schlimmer ist, hängt von den Folgen ab.', zh: '这样 α 变小，但 β 变大：检验越来越难发现做过手脚的硬币。哪种错误更严重，要看后果。', en: 'α then gets small but β large: the test detects the loaded coin less and less often. Which error is worse depends on the consequences.' }
    }
  ],
  life: {
    de: `In der **Qualitätskontrolle** wird oft eine Stichprobe geprüft. Liegt die Zahl der fehlerhaften Teile über einer vorher festgelegten Grenze, wird die Lieferung zurückgewiesen. Auch in **Medikamentenstudien** testet man meist gegen die Nullhypothese „kein Unterschied“, und das Signifikanzniveau steht vor Beginn im Studienplan. Auch dort gilt: Ein nicht verworfenes H₀ zeigt noch nicht, dass es wirklich keinen Unterschied gibt.

Im nächsten Lernschritt, **„Zwei Merkmale: Korrelation“**, untersuchst du, wie zwei Größen zusammenhängen.`,
    zh: `在**质量检验**中常常抽查一部分产品。如果次品数超过事先定好的界限，这批货就被退回。在**药物研究**中，通常也是针对“没有差别”这一原假设做检验，显著性水平在研究开始前就写进方案。那里同样如此：没有拒绝 H₀，并不表明真的没有差别。

下一课 **“两个特征：相关”** 将研究两个量之间有什么联系。`,
    en: `In **quality control** a sample is often checked. If the number of faulty parts exceeds a limit fixed in advance, the delivery is rejected. **Drug trials**, too, usually test against the null hypothesis "no difference", and the significance level is written into the study plan before it starts. There, too, not rejecting H₀ does not yet show that there really is no difference.

In the next lesson, **"Two variables: correlation"**, you will study how two quantities are related.`
  },
  quiz: [
    {
      q: { de: 'Faire Münze, 100 Würfe, Regel K ≥ 59. Was bedeutet α ≈ 4,4 %?', zh: '公平硬币，抛 100 次，规则 K ≥ 59。α ≈ 4.4% 表示什么？', en: 'Fair coin, 100 tosses, rule K ≥ 59. What does α ≈ 4.4 % mean?' },
      options: [
        { de: 'Auf lange Sicht wird H₀ in etwa 4,4 % solcher Tests zu Unrecht verworfen.', zh: '长期来看，这样的检验中约有 4.4% 错误地拒绝了 H₀。', en: 'In the long run H₀ is wrongly rejected in about 4.4 % of such tests.' },
        { de: 'Von je 100 Würfen zeigen 4,4 Würfe Kopf.', zh: '每 100 次抛掷中有 4.4 次是正面。', en: 'Of every 100 tosses, 4.4 show heads.' },
        { de: 'Die gezinkte Münze wird in 4,4 % der Tests entdeckt.', zh: '做过手脚的硬币在 4.4% 的检验中被发现。', en: 'The loaded coin is detected in 4.4 % of the tests.' }
      ],
      answer: 0,
      explain: { de: 'α ist die Wahrscheinlichkeit, H₀ zu verwerfen, obwohl sie stimmt. Sie zählt ganze Tests, nicht einzelne Würfe.', zh: 'α 是 H₀ 成立时却拒绝它的概率。它数的是整次检验，而不是单次抛掷。', en: 'α is the probability of rejecting H₀ although it is true. It counts whole tests, not single tosses.' }
    },
    {
      q: { de: 'Bei 100 Würfen wird k von 59 auf 55 gesenkt. Was passiert?', zh: '抛 100 次，把 k 从 59 降到 55。会发生什么？', en: 'With 100 tosses, k is lowered from 59 to 55. What happens?' },
      options: [
        { de: 'α steigt und β sinkt.', zh: 'α 上升，β 下降。', en: 'α rises and β falls.' },
        { de: 'α sinkt und β steigt.', zh: 'α 下降，β 上升。', en: 'α falls and β rises.' },
        { de: 'α und β sinken beide.', zh: 'α 和 β 都下降。', en: 'α and β both fall.' }
      ],
      answer: 0,
      explain: { de: 'Der Ablehnungsbereich wird größer. α steigt von etwa 4,4 % auf 18,4 %, β sinkt von etwa 37,7 % auf 13,1 %.', zh: '拒绝域变大。α 从约 4.4% 升到 18.4%，β 从约 37.7% 降到 13.1%。', en: 'The rejection region gets larger. α rises from about 4.4 % to 18.4 %, β falls from about 37.7 % to 13.1 %.' }
    },
    {
      q: { de: 'Die Regel ist vorher festgelegt: K ≥ 59. Ein Test liefert K = 59. Wie entscheidest du?', zh: '规则事先定为 K ≥ 59。一次检验得到 K = 59。你怎样判断？', en: 'The rule was fixed in advance: K ≥ 59. A test gives K = 59. What do you decide?' },
      options: [
        { de: 'H₀ wird verworfen.', zh: '拒绝 H₀。', en: 'H₀ is rejected.' },
        { de: 'H₀ wird nicht verworfen, weil erst 60 zählt.', zh: '不拒绝 H₀，因为从 60 才算。', en: 'H₀ is not rejected, because only 60 counts.' },
        { de: 'Man wirft so lange weiter, bis K eindeutig ist.', zh: '继续抛下去，直到 K 明确为止。', en: 'One keeps tossing until K is clear.' }
      ],
      answer: 0,
      explain: { de: '„K ≥ 59“ schließt 59 ein. Nachträglich weiterzuwerfen würde die Regel ändern.', zh: '“K ≥ 59”包括 59。事后继续抛就等于改了规则。', en: '"K ≥ 59" includes 59. Tossing on afterwards would change the rule.' }
    }
  ],
  ledger: [
    { v: 4.4, calc: () => tail(100, 0.5, 59) * 100, note: 'alpha, k = 59 (%)' },
    { v: 18.4, calc: () => tail(100, 0.5, 55) * 100, note: 'alpha, k = 55 (%)' },
    { v: 13.1, calc: () => (1 - tail(100, 0.6, 55)) * 100, note: 'beta, k = 55 (%)' },
    { v: 37.7, calc: () => (1 - tail(100, 0.6, 59)) * 100, note: 'beta, k = 59 (%)' },
    { v: 38, calc: () => Math.round((1 - tail(100, 0.6, 59)) * 100), note: 'beta rounded' },
    { v: 62, calc: () => Math.round(tail(100, 0.6, 59) * 100), note: 'power rounded' },
    { v: 62.3, calc: () => tail(100, 0.6, 59) * 100, note: 'power (%)' },
    { v: 6.7, calc: () => tail(100, 0.5, 58) * 100, note: 'alpha, k = 58 (%)' },
    { v: 50, calc: () => 100 * 0.5, note: 'expected value fair' },
    { v: 5, calc: () => Math.sqrt(100 * 0.5 * 0.5), note: 'sd fair' },
    { v: 60, calc: () => 100 * 0.6, note: 'expected value p = 0.6' },
    { v: 4.9, calc: () => Math.sqrt(100 * 0.6 * 0.4), note: 'sd p = 0.6' },
    { v: 4.0, calc: () => tail(400, 0.5, 218) * 100, note: 'alpha, n = 400, k = 218 (%)' },
    { v: 1.1, calc: () => (1 - tail(400, 0.6, 218)) * 100, note: 'beta, n = 400, k = 218 (%)' }
  ]
});
