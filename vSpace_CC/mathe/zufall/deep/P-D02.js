/* P-D02 · Wissen: Erwartungswert und Streuung / 期望与离散程度 / Expected value and spread */
Lab.deep({
  id: 'P-D02',
  lead: {
    de: 'Der [[erwartungswert]] E(X) sagt, was eine [[zufallsgroesse]] X auf lange Sicht **im Mittel** liefert. Die [[standardabweichung]] σ sagt, wie weit die einzelnen Werte typischerweise davon entfernt liegen. Zwei Spiele können denselben Erwartungswert haben und trotzdem verschieden riskant sein.',
    zh: '[[erwartungswert]] E(X) 表示[[zufallsgroesse]] X 长期来看**平均**给出多少。[[standardabweichung]] σ 表示单个数值通常离它有多远。两个游戏的期望可以相同，风险却不一样。',
    en: 'The [[erwartungswert]] E(X) says what a [[zufallsgroesse]] X gives **on average** in the long run. The [[standardabweichung]] σ says how far the single values typically lie from it. Two games can have the same expected value and still be differently risky.'
  },
  seen: {
    de: `Auf dem Tisch lag das [[gluecksrad]] von **Spiel A**: Das Feld „0 €“ nimmt die halbe Scheibe ein, die Felder „1 €“ und „2 €“ je ein Viertel. Jedes Spiel kostet 1 € Einsatz. X ist die Auszahlung.

Du hast vorhergesagt, was langfristig mit deinem Geld passiert, und dann mit **× 100** und **× 1000** mindestens 1000-mal gespielt. Unter der Tabelle standen die mittlere Auszahlung und der mittlere Gewinn pro Spiel. Nach 1000 Spielen könnte es so aussehen:

<table><tr><th>Feld</th><th>absolut</th><th>relativ</th></tr><tr><td>0 €</td><td>493</td><td>0,493</td></tr><tr><td>1 €</td><td>262</td><td>0,262</td></tr><tr><td>2 €</td><td>245</td><td>0,245</td></tr></table>

Mittlere Auszahlung: (262 · 1 € + 245 · 2 €) / 1000 = 0,752 €, also ein Gewinn von −0,248 € pro Spiel. Deine eigenen Zahlen weichen etwas ab.

Mit eingeschalteten Wahrscheinlichkeiten zeigte das Labor zusätzlich die Winkel (180°, 90°, 90°), die Werte P (1/2, 1/4, 1/4), E(X) = 0,75 € und σ ≈ 0,83 €.

Dann kam **Spiel B**: zwei halbe Felder mit „0,50 €“ und „1 €“. Wieder mindestens 1000 Spiele, wieder eine mittlere Auszahlung nahe 0,75 €, denn der Erwartungswert ist derselbe wie bei A. Danach hast du vorhergesagt, bei welchem Spiel die Auszahlungen stärker streuen. Die Auflösung: bei A, mit σ ≈ 0,83 € gegenüber 0,25 € bei B. Stellst du das Rad auf **Spiel B** und sind die Wahrscheinlichkeiten eingeschaltet, zeigt das Labor E(X) = 0,75 € und σ ≈ 0,25 €.`,
    zh: `台上放着**游戏 A** 的[[gluecksrad]]：“0 €”这一格占半个圆，“1 €”和“2 €”各占四分之一。每局下注 1 €。X 是奖金。

你先预测长期来看钱会怎样，然后用 **× 100** 和 **× 1000** 至少玩了 1000 次。表格下面显示平均奖金和平均每局盈亏。玩 1000 次后可能是这样：

<table><tr><th>格</th><th>频数</th><th>频率</th></tr><tr><td>0 €</td><td>493</td><td>0.493</td></tr><tr><td>1 €</td><td>262</td><td>0.262</td></tr><tr><td>2 €</td><td>245</td><td>0.245</td></tr></table>

平均奖金：(262 × 1 € + 245 × 2 €) / 1000 = 0.752 €，也就是每局盈亏 −0.248 €。你自己的数会稍有不同。

打开概率显示后，实验室还给出角度（180°、90°、90°）、概率 P（1/2、1/4、1/4）、E(X) = 0.75 € 和 σ ≈ 0.83 €。

接着是**游戏 B**：两个半圆，“0.50 €”和“1 €”。同样至少玩 1000 次，平均奖金同样接近 0.75 €，因为它的期望和 A 相同。然后你预测哪个游戏的奖金离散程度更大。答案是 A：A 的 σ ≈ 0.83 €，B 只有 0.25 €。把转盘换成**游戏 B** 并打开概率显示，实验室给出 E(X) = 0.75 € 和 σ ≈ 0.25 €。`,
    en: `On the bench lay the [[gluecksrad]] of **Game A**: the sector "0 €" takes half the disc, the sectors "1 €" and "2 €" a quarter each. Every game costs a stake of 1 €. X is the payout.

You predicted what happens to your money in the long run and then played at least 1000 times with **× 100** and **× 1000**. Below the table you saw the mean payout and the mean profit per game. After 1000 games it might look like this:

<table><tr><th>Sector</th><th>count</th><th>relative</th></tr><tr><td>0 €</td><td>493</td><td>0.493</td></tr><tr><td>1 €</td><td>262</td><td>0.262</td></tr><tr><td>2 €</td><td>245</td><td>0.245</td></tr></table>

Mean payout: (262 · 1 € + 245 · 2 €) / 1000 = 0.752 €, so a profit of −0.248 € per game. Your own numbers will differ a little.

With the probabilities switched on, the lab also showed the angles (180°, 90°, 90°), the values P (1/2, 1/4, 1/4), E(X) = 0.75 € and σ ≈ 0.83 €.

Then came **Game B**: two half sectors with "0.50 €" and "1 €". Again at least 1000 games, again a mean payout near 0.75 €, because the expected value is the same as for A. Then you predicted in which game the payouts spread more. The answer: in A, with σ ≈ 0.83 € against 0.25 € in B. If you set the wheel to **Game B** with the probabilities switched on, the lab shows E(X) = 0.75 € and σ ≈ 0.25 €.`
  },
  why: {
    de: `**Warum gewichtet man mit den Wahrscheinlichkeiten?** Spiele n-mal. Der Wert x₁ komme h₁-mal vor, x₂ h₂-mal und so weiter. Der Mittelwert ist

(x₁ · h₁ + x₂ · h₂ + …) / n = x₁ · (h₁ / n) + x₂ · (h₂ / n) + …

Rechts stehen die **relativen Häufigkeiten**. Nach dem Gesetz der großen Zahlen liegen sie bei vielen Wiederholungen mit hoher Wahrscheinlichkeit nahe bei den Wahrscheinlichkeiten p₁, p₂, … Ersetzt man sie dadurch, steht da E(X) = x₁ · p₁ + x₂ · p₂ + … Der Erwartungswert ist also der Mittelwert, den man auf lange Sicht erwartet.

**Wann ist ein Spiel fair?** Bei einem Einsatz e ist der Gewinn pro Spiel X − e, im Mittel also E(X) − e. Ist das negativ, gewinnt auf lange Sicht der Veranstalter; ist es positiv, gewinnst du; bei null ist das Spiel fair. Fair heißt aber nicht, dass du nach jeder Spielserie genau bei null stehst: Einzelne Spieler können trotzdem deutlich gewinnen oder verlieren. Unsere beiden Räder wären fair, wenn ein Spiel 0,75 € kosten würde.

**Warum quadriert man die Abstände?** Die einfachen Abweichungen x − E heben sich im Mittel immer auf: (x₁ − E) · p₁ + (x₂ − E) · p₂ + … = (x₁ · p₁ + x₂ · p₂ + …) − E · (p₁ + p₂ + …) = E − E = 0. Sie taugen daher nicht als Maß für die Streuung. Quadrate sind nie negativ und können sich nicht aufheben. Ihr gewichtetes Mittel heißt **Varianz** V(X). Weil V(X) hier in „Euro zum Quadrat“ gemessen wird, zieht man die Wurzel: σ hat wieder die Einheit Euro.

**Was merkt man davon beim Spielen?** Auch der Mittelwert aus n Spielen schwankt von Versuch zu Versuch. Seine Standardabweichung ist σ / √n. Bei 1000 Spielen sind das für A etwa 0,026 €, für B nur etwa 0,008 €. Für A liegt der Mittelwert aus 1000 Spielen deshalb in etwa 95 von 100 Versuchen zwischen 0,70 € und 0,80 €. B pendelt sich noch viel ruhiger ein. Es ist wie bei zwei Schulwegen, die im Mittel gleich lang dauern: Der eine braucht fast immer gleich lang, der andere mal viel kürzer, mal viel länger.`,
    zh: `**为什么要用概率加权？**设玩 n 次，数值 x₁ 出现 h₁ 次，x₂ 出现 h₂ 次，依此类推。平均值是

(x₁ · h₁ + x₂ · h₂ + …) / n = x₁ · (h₁ / n) + x₂ · (h₂ / n) + …

右边是**频率**。根据大数定律，重复次数很多时，频率以很大的概率接近概率 p₁、p₂……用概率代替频率，就得到 E(X) = x₁ · p₁ + x₂ · p₂ + …。所以期望就是长期来看应当得到的平均值。

**什么样的游戏是公平的？**下注为 e 时，每局盈亏是 X − e，平均为 E(X) − e。如果它是负的，长期来看组织者赚钱；如果是正的，你赚钱；如果等于零，游戏就是公平的。但公平并不意味着每玩一轮你都正好不赚不赔：个别玩家仍可能明显赢钱或输钱。如果每局收 0.75 €，我们的两个转盘就都是公平的。

**为什么要把距离平方？**直接用偏差 x − E，加权平均总是互相抵消：(x₁ − E) · p₁ + (x₂ − E) · p₂ + … = (x₁ · p₁ + x₂ · p₂ + …) − E · (p₁ + p₂ + …) = E − E = 0。所以它不能用来衡量离散程度。平方永远不为负，不会抵消。它们的加权平均叫作**方差** V(X)。这里 V(X) 的单位是“欧元的平方”，所以再开平方：σ 的单位又是欧元。

**玩的时候怎样感觉到？**n 次游戏的平均值本身，每次实验也会有波动，它的标准差是 σ / √n。玩 1000 次时，A 大约是 0.026 €，B 只有约 0.008 €。因此对 A 来说，100 次这样的实验里大约有 95 次，1000 局的平均值落在 0.70 € 到 0.80 € 之间。B 则稳定得多。这好比两条平均用时相同的上学路：一条几乎每次都一样久，另一条有时快很多，有时慢很多。`,
    en: `**Why weight with the probabilities?** Play n times. Let the value x₁ occur h₁ times, x₂ occur h₂ times and so on. The mean is

(x₁ · h₁ + x₂ · h₂ + …) / n = x₁ · (h₁ / n) + x₂ · (h₂ / n) + …

On the right stand the **relative frequencies**. By the law of large numbers, after many repetitions they are, with high probability, close to the probabilities p₁, p₂, … Replace them by these and you get E(X) = x₁ · p₁ + x₂ · p₂ + … So the expected value is the mean you expect in the long run.

**When is a game fair?** With a stake e the profit per game is X − e, on average E(X) − e. If this is negative, the organisers win in the long run; if it is positive, you win; if it is zero, the game is fair. But fair does not mean that you end up exactly at zero after every series of games: single players can still win or lose noticeably. Both our wheels would be fair if a game cost 0.75 €.

**Why square the distances?** The plain deviations x − E always cancel on average: (x₁ − E) · p₁ + (x₂ − E) · p₂ + … = (x₁ · p₁ + x₂ · p₂ + …) − E · (p₁ + p₂ + …) = E − E = 0. So they cannot measure spread. Squares are never negative and cannot cancel. Their weighted mean is called the **variance** V(X). Since V(X) is measured here in "euros squared", you take the root: σ is in euros again.

**How do you notice this while playing?** The mean of n games also varies from one experiment to the next. Its standard deviation is σ / √n. For 1000 games that is about 0.026 € for A, only about 0.008 € for B. So for A the mean of 1000 games lies between 0.70 € and 0.80 € in about 95 of 100 experiments. B settles far more calmly still. It is like two ways to school that take equally long on average: one takes almost the same time every day, the other sometimes much less, sometimes much more.`
  },
  formula: {
    intro: {
      de: 'Die Zufallsgröße X nehme die Werte x₁, x₂, … mit den Wahrscheinlichkeiten p₁, p₂, … an; die p ergeben zusammen 1. Man rechnet in zwei Schritten: erst E(X), dann damit σ. Ein [[faires_spiel]] liegt vor, wenn der Einsatz genau E(Auszahlung) ist.',
      zh: '设随机变量 X 取值 x₁、x₂……，相应的概率为 p₁、p₂……，各概率之和为 1。分两步计算：先求 E(X)，再用它求 σ。当下注正好等于奖金的期望时，就是[[faires_spiel]]。',
      en: 'Let the random variable X take the values x₁, x₂, … with the probabilities p₁, p₂, …; the p add up to 1. You calculate in two steps: first E(X), then with it σ. It is a [[faires_spiel]] if the stake is exactly E(payout).'
    },
    eq: 'E(X) = x₁ · p₁ + x₂ · p₂ + …    V(X) = (x₁ − E(X))² · p₁ + (x₂ − E(X))² · p₂ + …    σ = √V(X)',
    read: {
      de: 'E von X ist die Summe aus Wert mal Wahrscheinlichkeit. Die Varianz ist die Summe aus quadriertem Abstand mal Wahrscheinlichkeit, σ ist ihre Wurzel.',
      zh: 'X 的期望等于各个“数值乘概率”之和。方差等于各个“距离的平方乘概率”之和，σ 是方差的平方根。',
      en: 'E of X is the sum of value times probability. The variance is the sum of squared distance times probability, σ is its square root.'
    },
    symbols: [
      ['X', { de: 'Zufallsgröße, hier die Auszahlung in €', zh: '随机变量，这里是奖金，单位 €', en: 'random variable, here the payout in €' }],
      ['xᵢ, pᵢ', { de: 'möglicher Wert und seine Wahrscheinlichkeit', zh: '可能的取值及其概率', en: 'possible value and its probability' }],
      ['E(X)', { de: 'Erwartungswert, hier in €', zh: '期望，这里单位是 €', en: 'expected value, here in €' }],
      ['V(X)', { de: 'Varianz, hier in €²', zh: '方差，这里单位是 €²', en: 'variance, here in €²' }],
      ['σ', { de: 'Standardabweichung, gleiche Einheit wie X', zh: '标准差，单位与 X 相同', en: 'standard deviation, same unit as X' }]
    ],
    example: {
      de: `**Spiel A:** E(X) = 0 € · 1/2 + 1 € · 1/4 + 2 € · 1/4 = 0,75 €. Die Abstände von 0,75 € sind 0,75 €, 0,25 € und 1,25 €. Also V(X) = 0,75² · 1/2 + 0,25² · 1/4 + 1,25² · 1/4 = 0,6875 (in €²) und σ = √0,6875 € ≈ 0,83 €.

**Spiel B:** E(X) = 0,50 € · 1/2 + 1 € · 1/2 = 0,75 €. Beide Abstände sind 0,25 €, also V(X) = 0,0625 (in €²) und σ = 0,25 €.

Der Gewinn ist G = X − 1 €. Damit ist E(G) = 0,75 € − 1 € = −0,25 €. Bei 100 Spielen verlierst du im Mittel 25 €. Die Streuung von G ist dieselbe wie die von X, denn das Abziehen einer festen Zahl verschiebt alle Werte und den Erwartungswert gleich weit.`,
      zh: `**游戏 A：** E(X) = 0 € × 1/2 + 1 € × 1/4 + 2 € × 1/4 = 0.75 €。到 0.75 € 的距离是 0.75 €、0.25 € 和 1.25 €。所以 V(X) = 0.75² × 1/2 + 0.25² × 1/4 + 1.25² × 1/4 = 0.6875（单位 €²），σ = √0.6875 € ≈ 0.83 €。

**游戏 B：** E(X) = 0.50 € × 1/2 + 1 € × 1/2 = 0.75 €。两个距离都是 0.25 €，所以 V(X) = 0.0625（单位 €²），σ = 0.25 €。

盈亏是 G = X − 1 €。于是 E(G) = 0.75 € − 1 € = −0.25 €。玩 100 次，平均输 25 €。G 的离散程度和 X 一样，因为减去一个固定的数，所有取值和期望都平移同样的距离。`,
      en: `**Game A:** E(X) = 0 € · 1/2 + 1 € · 1/4 + 2 € · 1/4 = 0.75 €. The distances from 0.75 € are 0.75 €, 0.25 € and 1.25 €. So V(X) = 0.75² · 1/2 + 0.25² · 1/4 + 1.25² · 1/4 = 0.6875 (in €²) and σ = √0.6875 € ≈ 0.83 €.

**Game B:** E(X) = 0.50 € · 1/2 + 1 € · 1/2 = 0.75 €. Both distances are 0.25 €, so V(X) = 0.0625 (in €²) and σ = 0.25 €.

The profit is G = X − 1 €. So E(G) = 0.75 € − 1 € = −0.25 €. In 100 games you lose 25 € on average. The spread of G is the same as that of X, because subtracting a fixed number shifts all values and the expected value equally far.`
    },
    deeper: {
      de: 'Kürzer geht es mit V(X) = E(X²) − E(X)². Beweisidee: (x − E)² = x² − 2 · E · x + E² ausmultiplizieren, mit p gewichten und addieren: E(X²) − 2 · E · E + E² = E(X²) − E². Für Spiel A ist E(X²) = 1 · 1/4 + 4 · 1/4 = 1,25, also V(X) = 1,25 − 0,5625 = 0,6875.',
      zh: '更简便的算法是 V(X) = E(X²) − E(X)²。证明思路：把 (x − E)² = x² − 2 · E · x + E² 展开，乘以 p 再相加：E(X²) − 2 · E · E + E² = E(X²) − E²。对游戏 A，E(X²) = 1 × 1/4 + 4 × 1/4 = 1.25，所以 V(X) = 1.25 − 0.5625 = 0.6875。',
      en: 'A shorter way is V(X) = E(X²) − E(X)². Proof idea: expand (x − E)² = x² − 2 · E · x + E², weight with p and add: E(X²) − 2 · E · E + E² = E(X²) − E². For game A, E(X²) = 1 · 1/4 + 4 · 1/4 = 1.25, so V(X) = 1.25 − 0.5625 = 0.6875.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Erwartungswert ist der Wert, mit dem ich beim nächsten Spiel rechnen kann.“', zh: '“期望就是下一局我会拿到的数。”', en: '"The expected value is what I can expect to get in the next game."' },
      fix: {
        de: '0,75 € kommt weder bei Spiel A noch bei Spiel B als Auszahlung vor. E(X) beschreibt den Mittelwert vieler Spiele, nicht ein einzelnes.',
        zh: '无论游戏 A 还是游戏 B，都不会付出 0.75 €。E(X) 描述的是很多局的平均值，不是某一局。',
        en: 'Neither Game A nor Game B ever pays 0.75 €. E(X) describes the mean of many games, not a single one.'
      }
    },
    {
      claim: { de: '„Nach vielen Nieten muss jetzt ein Gewinn kommen.“', zh: '“连着很多次没中，下一次该中了。”', en: '"After many blanks a win must come now."' },
      fix: {
        de: 'Das Rad hat kein Gedächtnis. Bei jeder Drehung ist P(0 €) bei Spiel A wieder 1/2. Der Mittelwert nähert sich E(X), weil frühe Abweichungen unter immer mehr Spielen an Gewicht verlieren, nicht weil sie ausgeglichen werden.',
        zh: '转盘没有记忆。游戏 A 每转一次，P(0 €) 仍是 1/2。平均值靠近 E(X)，是因为早先的偏差在越来越多的局数里分量越来越小，而不是因为它被“补回来”了。',
        en: 'The wheel has no memory. In Game A, P(0 €) is 1/2 again at every spin. The mean approaches E(X) because early deviations weigh less and less among more and more games, not because they are made up for.'
      }
    },
    {
      claim: { de: '„Gleicher Erwartungswert, also sind die Spiele gleich.“', zh: '“期望相同，所以两个游戏一样。”', en: '"Same expected value, so the games are the same."' },
      fix: {
        de: 'E(X) sagt nur, wo die Mitte liegt. Spiel A kann das Doppelte des Einsatzes auszahlen oder nichts, Spiel B immer mindestens den halben Einsatz. Das zeigt σ: 0,83 € gegen 0,25 €.',
        zh: 'E(X) 只说明中心在哪里。游戏 A 可能付下注的两倍，也可能什么都没有；游戏 B 至少总能拿回一半下注。这由 σ 反映：0.83 € 对 0.25 €。',
        en: 'E(X) only tells where the centre is. Game A can pay twice the stake or nothing, Game B always at least half the stake. σ shows this: 0.83 € against 0.25 €.'
      }
    },
    {
      claim: { de: '„Nach 1000 Spielen muss die mittlere Auszahlung genau 0,75 € sein.“', zh: '“玩了 1000 次，平均奖金一定正好是 0.75 €。”', en: '"After 1000 games the mean payout must be exactly 0.75 €."' },
      fix: {
        de: 'Der Mittelwert bleibt zufällig. Bei Spiel A sind Abweichungen von einigen Cent ganz normal. Mehr Spiele machen große Abweichungen nur unwahrscheinlicher.',
        zh: '平均值仍然是随机的。游戏 A 中相差几分钱完全正常。多玩只是让较大的偏差变得更不可能。',
        en: 'The mean stays random. In Game A, deviations of a few cents are quite normal. More games only make large deviations less likely.'
      }
    }
  ],
  life: {
    de: `**Lotterien** sind nicht fair: Beim deutschen Lotto wird nur etwa die Hälfte der Einsätze als Gewinn ausgeschüttet, der Erwartungswert liegt also weit unter dem Einsatz.

**Versicherungen** rechnen mit Erwartungswerten: Der Beitrag liegt in der Regel über der erwarteten Schadenszahlung, denn er muss auch Kosten decken. Man bezahlt dafür, ein großes Risiko loszuwerden.

Bei **Geldanlagen** nutzt man die Standardabweichung der Renditen als ein Maß für das Risiko.

Die nächste Lektion, „Die Normalverteilung“, stellt eine Verteilung vor, die allein durch Erwartungswert μ und Standardabweichung σ festgelegt ist.`,
    zh: `**彩票**并不公平：德国 Lotto 只把大约一半的投注额作为奖金发出，所以期望远低于下注。

**保险**按期望来计算：保费通常高于预期的赔付额，因为它还要覆盖各项成本。人们付钱是为了摆脱一个大风险。

**理财投资**中，收益率的标准差是衡量风险的一种指标。

下一课“正态分布”介绍一种只由期望 μ 和标准差 σ 就能确定的分布。`,
    en: `**Lotteries** are not fair: the German Lotto pays out only about half of the stakes as prizes, so the expected value lies far below the stake.

**Insurance** works with expected values: the premium is usually higher than the expected claim payment, because it must also cover costs. You pay to get rid of a large risk.

For **investments** the standard deviation of the returns is used as one measure of risk.

The next lesson, "The normal distribution", presents a distribution that is fixed by the expected value μ and the standard deviation σ alone.`
  },
  quiz: [
    {
      q: { de: 'Ein Los kostet 1 €. Mit Wahrscheinlichkeit 0,2 bekommt man 4 €, sonst nichts. Wie groß ist der Erwartungswert des Gewinns (Auszahlung minus Einsatz)?', zh: '一张彩券 1 €。以 0.2 的概率得 4 €，否则什么都没有。盈亏（奖金减下注）的期望是多少？', en: 'A ticket costs 1 €. With probability 0.2 you get 4 €, otherwise nothing. What is the expected profit (payout minus stake)?' },
      options: [
        { de: '−0,20 €', zh: '−0.20 €', en: '−0.20 €' },
        { de: '0,80 €', zh: '0.80 €', en: '0.80 €' },
        { de: '3 €', zh: '3 €', en: '3 €' },
        { de: '0 €', zh: '0 €', en: '0 €' }
      ],
      answer: 0,
      explain: { de: 'E(Auszahlung) = 4 € · 0,2 = 0,80 €. Davon geht 1 € Einsatz ab: −0,20 €.', zh: '奖金期望 = 4 € × 0.2 = 0.80 €。减去下注 1 €：−0.20 €。', en: 'E(payout) = 4 € · 0.2 = 0.80 €. Subtract the stake of 1 €: −0.20 €.' }
    },
    {
      q: { de: 'X nimmt die Werte −2 und 2 jeweils mit Wahrscheinlichkeit 1/2 an. Wie groß ist σ?', zh: 'X 以各 1/2 的概率取 −2 和 2。σ 是多少？', en: 'X takes the values −2 and 2, each with probability 1/2. What is σ?' },
      options: [
        { de: '2', zh: '2', en: '2' },
        { de: '0', zh: '0', en: '0' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 0,
      explain: { de: 'E(X) = 0, beide quadrierten Abstände sind 4, also V(X) = 4 und σ = 2. Null wäre das Mittel der Abweichungen ohne Quadrat, 4 ist die Varianz.', zh: 'E(X) = 0，两个距离的平方都是 4，所以 V(X) = 4，σ = 2。0 是不平方时偏差的平均值，4 是方差。', en: 'E(X) = 0, both squared distances are 4, so V(X) = 4 and σ = 2. Zero is the mean of the unsquared deviations, 4 is the variance.' }
    },
    {
      q: { de: 'Spiel C zahlt 4 € oder 6 €, Spiel D zahlt 0 € oder 10 €, jeweils mit Wahrscheinlichkeit 1/2. Was stimmt?', zh: '游戏 C 付 4 € 或 6 €，游戏 D 付 0 € 或 10 €，每种概率都是 1/2。哪个说法正确？', en: 'Game C pays 4 € or 6 €, Game D pays 0 € or 10 €, each with probability 1/2. Which is true?' },
      options: [
        { de: 'Gleicher Erwartungswert, D hat die größere Standardabweichung.', zh: '期望相同，D 的标准差更大。', en: 'Same expected value, D has the larger standard deviation.' },
        { de: 'D hat den größeren Erwartungswert.', zh: 'D 的期望更大。', en: 'D has the larger expected value.' },
        { de: 'Gleicher Erwartungswert und gleiche Standardabweichung.', zh: '期望和标准差都相同。', en: 'Same expected value and same standard deviation.' }
      ],
      answer: 0,
      explain: { de: 'Beide haben E = 5 €. Bei C ist jeder Abstand 1 €, bei D 5 €, also σ = 1 € und σ = 5 €.', zh: '两者 E 都是 5 €。C 的每个距离是 1 €，D 是 5 €，所以 σ 分别为 1 € 和 5 €。', en: 'Both have E = 5 €. In C every distance is 1 €, in D 5 €, so σ = 1 € and σ = 5 €.' }
    }
  ],
  ledger: [
    { v: 180, calc: () => 360 * 2 / 4, note: 'angle of 0 € sector' },
    { v: 90, calc: () => 360 / 4, note: 'angle of 1 € and 2 € sectors' },
    { v: 0.493, calc: () => 493 / 1000, note: 'sample rel. frequency' },
    { v: 0.262, calc: () => 262 / 1000, note: 'sample rel. frequency' },
    { v: 0.245, calc: () => 245 / 1000, note: 'sample rel. frequency' },
    { v: 0.752, calc: () => (262 + 2 * 245) / 1000, note: 'sample mean payout' },
    { v: -0.248, calc: () => (262 + 2 * 245) / 1000 - 1, note: 'sample mean profit' },
    { v: 0.75, calc: () => 1 / 4 + 2 / 4, note: 'E(X) game A and B' },
    { v: 0.83, calc: () => Math.sqrt(0.75 ** 2 / 2 + 0.25 ** 2 / 4 + 1.25 ** 2 / 4), note: 'sigma A' },
    { v: 0.25, calc: () => Math.sqrt(0.25 ** 2 / 2 + 0.25 ** 2 / 2), note: 'sigma B' },
    { v: 0.026, calc: () => Math.sqrt(0.6875 / 1000), note: 'sigma of mean A, n = 1000' },
    { v: 0.008, calc: () => 0.25 / Math.sqrt(1000), note: 'sigma of mean B, n = 1000' },
    { v: 1.25, calc: () => 0.75 + 0.5, note: 'distance of 2 € from E' },
    { v: 0.6875, calc: () => 0.75 ** 2 / 2 + 0.25 ** 2 / 4 + 1.25 ** 2 / 4, note: 'V(X) A' },
    { v: 0.0625, calc: () => 0.25 ** 2, note: 'V(X) B' },
    { v: -0.25, calc: () => 0.75 - 1, note: 'E(profit)' },
    { v: 25, calc: () => 100 * 0.25, note: 'mean loss in 100 games' },
    { v: 1.25, calc: () => 1 / 4 + 4 / 4, note: 'E(X^2) A' },
    { v: 0.5625, calc: () => 0.75 ** 2, note: 'E squared' },
    { v: 0.248, calc: () => 1 - (262 + 2 * 245) / 1000, note: 'sample loss' },
    { v: 0.7, calc: () => Math.round((0.75 - 2 * Math.sqrt(0.6875 / 1000)) * 100) / 100, note: 'approx 95 % band, lower' },
    { v: 0.8, calc: () => Math.round((0.75 + 2 * Math.sqrt(0.6875 / 1000)) * 100) / 100, note: 'approx 95 % band, upper' },
    { v: -0.2, calc: () => 4 * 0.2 - 1, note: 'quiz 1' },
    { v: 0.8, calc: () => 4 * 0.2, note: 'quiz 1 E(payout)' }
  ]
});
