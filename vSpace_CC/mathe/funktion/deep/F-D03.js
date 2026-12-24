/* F-D03 · Wissen: Die logarithmische Spirale / 对数螺线 / The logarithmic spiral */
Lab.deep({
  id: 'F-D03',
  lead: {
    de: 'Die [[logarithmische_spirale|logarithmische Spirale]] r = e^(b·θ) wird bei **jeder Umdrehung um denselben Faktor** größer. Deshalb schneidet sie alle Strahlen vom Zentrum unter **demselben Winkel** und sieht vergrößert oder verkleinert wie eine gedrehte Version ihrer selbst aus.',
    zh: '[[logarithmische_spirale]] r = e^(b·θ) **每转一圈都放大相同的倍数**。因此它与从中心出发的所有射线都成**同一个角度**，放大或缩小后看起来就像自身旋转了一下。',
    en: 'The [[logarithmische_spirale|logarithmic spiral]] r = e^(b·θ) grows by **the same factor with every turn**. That is why it meets all rays from the centre at **the same angle**, and enlarged or shrunk it looks like a turned version of itself.'
  },
  seen: {
    de: `Zuerst lag eine Spirale in Form eines Gehäuses auf dem Tisch, mit b = 0,175. In [[polarkoordinaten|Polarkoordinaten]] beschreibt man jeden Punkt durch seinen Abstand r vom Zentrum und den Drehwinkel θ. Am äußeren Ende der gezeichneten Spirale ist r = 1, nach innen wird r kleiner.

Dann solltest du mit dem Regler „Wachstumsparameter b“ erreichen, dass der Faktor pro Umdrehung 3,00 beträgt. Die Anzeige liefert zum Beispiel diese Werte:

<table><tr><th>b</th><th>Faktor pro Umdrehung</th><th>Winkel Radius–Tangente</th></tr><tr><td>0,100</td><td>1,87</td><td>84,3°</td></tr><tr><td>0,170</td><td>2,91</td><td>80,4°</td></tr><tr><td>0,175</td><td>3,00</td><td>80,1°</td></tr><tr><td>0,180</td><td>3,10</td><td>79,8°</td></tr></table>

Als Nächstes hast du vermutet, wie sich der Winkel zwischen Radius und [[tangente|Tangente]] nach innen ändert, und es geprüft: Du hast den roten Punkt zwei Umdrehungen nach innen geschoben, bis 720°. Der blaue Radius wurde kürzer, die grüne Tangente drehte sich mit, doch der Winkel zwischen beiden sah immer gleich aus. Die Anzeige nennt dafür 80,1°; sie berechnet diesen Wert allein aus b.

Danach hast du mit „Kopie verkleinern mit Faktor“ eine rote Kopie vom Zentrum aus schrumpfen lassen. Die meisten Faktoren ergaben eine sichtbar gedrehte Spirale. Bei 0,33 lag die Kopie auf dem Original; die Anzeige nannte dafür eine Drehung um 363°, also praktisch eine volle Umdrehung.

Zuletzt öffnete sich die Spirale mit b = 0,305 viel schneller, weil ihr Faktor pro Umdrehung mit etwa 6,80 mehr als doppelt so groß ist.`,
    zh: `开始时桌上是一条像贝壳的螺线，b = 0.175。在[[polarkoordinaten]]中，每个点用它到中心的距离 r 和转角 θ 来描述。在所画螺线的外端 r = 1，向内 r 变小。

接着你要用滑块“增长参数 b”使每圈的倍数为 3.00。读数给出的值例如：

<table><tr><th>b</th><th>每圈倍数</th><th>半径与切线夹角</th></tr><tr><td>0.100</td><td>1.87</td><td>84.3°</td></tr><tr><td>0.170</td><td>2.91</td><td>80.4°</td></tr><tr><td>0.175</td><td>3.00</td><td>80.1°</td></tr><tr><td>0.180</td><td>3.10</td><td>79.8°</td></tr></table>

然后你猜测半径与[[tangente]]的夹角向内如何变化，并做了检验：把红点向内移两整圈，到 720°。蓝色半径变短了，绿色切线跟着转动，但两者的夹角看上去始终一样。读数给出 80.1°，这个值只由 b 计算得出。

之后你用“副本缩小倍数”让一个红色副本从中心缩小。大多数倍数下得到的是明显转过角度的螺线。在 0.33 时副本落在原曲线上；读数给出的旋转角是 363°，也就是几乎正好一整圈。

最后 b = 0.305 的螺线张开得快得多，因为它每圈的倍数约为 6.80，是原来的两倍多。`,
    en: `First a shell-like spiral lay on the table, with b = 0.175. In [[polarkoordinaten|polar coordinates]] each point is described by its distance r from the centre and the angle of turn θ. At the outer end of the drawn spiral r = 1, and inwards r gets smaller.

Then you had to use the slider "Growth parameter b" to make the factor per turn 3.00. The readout gives, for example, these values:

<table><tr><th>b</th><th>factor per turn</th><th>angle radius–tangent</th></tr><tr><td>0.100</td><td>1.87</td><td>84.3°</td></tr><tr><td>0.170</td><td>2.91</td><td>80.4°</td></tr><tr><td>0.175</td><td>3.00</td><td>80.1°</td></tr><tr><td>0.180</td><td>3.10</td><td>79.8°</td></tr></table>

Next you guessed how the angle between radius and [[tangente|tangent]] changes inwards, and checked it: you moved the red point two turns inwards, to 720°. The blue radius got shorter, the green tangent turned along, but the angle between the two always looked the same. The readout gives 80.1° for it; it calculates this value from b alone.

After that you let a red copy shrink from the centre with "Shrink a copy by the factor". Most factors gave a visibly turned spiral. At 0.33 the copy lay on the original; the readout named a turn of 363° for this, that is, practically one full turn.

Finally the spiral with b = 0.305 opened much faster, because its factor per turn, about 6.80, is more than twice as large.`
  },
  why: {
    de: `**Gleicher Faktor pro Umdrehung.** Eine Umdrehung bedeutet: θ wächst um 2π. Nach den Potenzgesetzen ist

r(θ + 2π) = e^(b·θ + 2πb) = e^(2πb) · r(θ).

Der Faktor e^(2πb) enthält θ nicht. Er ist also überall gleich, ganz außen wie tief innen. Deshalb genügt eine einzige Zahl, um zu beschreiben, wie schnell sich die ganze Kurve öffnet. So wirkt die [[exponentialfunktion|Exponentialfunktion]]: Gleiche Schritte im Winkel vervielfachen den Abstand jeweils gleich stark. Es ist wie beim Zinseszins, nur zählt statt der Jahre der Drehwinkel.

**Warum ein fester Winkel?** Drehe den Punkt um ein winziges Stück Δθ weiter. Er bewegt sich dann in zwei Richtungen, die senkrecht aufeinander stehen:

<ul><li>quer zum Radius (Drehen): ungefähr r · Δθ,</li><li>längs des Radius nach außen: ungefähr Δr = r′ · Δθ = b · r · Δθ.</li></ul>

Die beiden Stücke bilden ein fast genau rechtwinkliges Dreieck. Für den Winkel α zwischen Radius und Weg gilt „Gegenkathete durch Ankathete“:

tan α = (r · Δθ) / (b · r · Δθ) = 1/b.

Für Δθ gegen 0 wird aus dem Wegstück die Richtung der Tangente. r und Δθ kürzen sich weg, übrig bleibt nur b. Deshalb ist α an jeder Stelle gleich. Entscheidend ist r′ = b · r: Der Abstand wächst im Verhältnis zu seiner eigenen Größe.

**Warum selbstähnlich?** Multipliziere alle Abstände mit z = e^(−bδ):

z · e^(bθ) = e^(b·(θ − δ)).

Beim Winkel θ hat die Kopie also den Abstand, den das Original beim Winkel θ − δ hatte. Das ist genau die um δ weitergedrehte Spirale. Ist δ eine volle Umdrehung oder ein Vielfaches davon, liegt die Kopie wieder auf dem Original. Diese [[selbstaehnlichkeit|Selbstähnlichkeit]] heißt: Ohne Maßstab und ohne die ursprüngliche Lage zu kennen, kannst du einem Bild der ganzen, unendlichen Spirale nicht ansehen, wie stark es vergrößert ist.

**Ein Vergleich:** Ein Schneckengehäuse, bei dem jede neue Windung die vergrößerte Ausgabe der vorigen ist, behält beim Wachsen seine Form. Das Tier braucht keinen neuen Bauplan.`,
    zh: `**每圈倍数相同。** 转一圈就是 θ 增加 2π。由指数运算法则：

r(θ + 2π) = e^(b·θ + 2πb) = e^(2πb) · r(θ)。

倍数 e^(2πb) 中不含 θ，所以处处相同，无论在最外面还是深处。因此只需一个数就能描述整条曲线张开得有多快。这就是[[exponentialfunktion]]的作用：角度走相同的步子，距离就乘上相同的倍数。这像复利，只是数的不是年数，而是转角。

**为什么角度固定？** 让点再转过很小的 Δθ。它沿两个互相垂直的方向移动：

<ul><li>垂直于半径（转动）：约 r · Δθ，</li><li>沿半径向外：约 Δr = r′ · Δθ = b · r · Δθ。</li></ul>

这两段组成一个几乎是直角的三角形。半径与路径的夹角 α 满足“对边比邻边”：

tan α = (r · Δθ) / (b · r · Δθ) = 1/b。

当 Δθ 趋于 0 时，这小段路径的方向就是切线方向。r 和 Δθ 约掉了，只剩 b。所以 α 处处相同。关键是 r′ = b · r：距离按与自身大小成正比的速度增长。

**为什么自相似？** 把所有距离乘以 z = e^(−bδ)：

z · e^(bθ) = e^(b·(θ − δ))。

于是在角度 θ 处，副本的距离等于原曲线在角度 θ − δ 处的距离。这正是再转过 δ 的螺线。如果 δ 是一整圈或其整数倍，副本又落在原曲线上。这种[[selbstaehnlichkeit]]意味着：如果没有比例尺，也不知道它原来的朝向，从整条无限螺线的图片上就看不出它被放大了多少。

**打个比方：** 如果蜗牛壳每一圈新的部分都是上一圈的放大版，它长大时形状就保持不变。这只动物不需要新的建造图纸。`,
    en: `**The same factor per turn.** One turn means θ grows by 2π. By the laws of exponents

r(θ + 2π) = e^(b·θ + 2πb) = e^(2πb) · r(θ).

The factor e^(2πb) does not contain θ. So it is the same everywhere, far outside as well as deep inside. A single number is therefore enough to describe how fast the whole curve opens. This is how the [[exponentialfunktion|exponential function]] works: equal steps in angle multiply the distance by the same amount each time. It is like compound interest, only the angle of turn counts instead of the years.

**Why a fixed angle?** Turn the point a tiny bit Δθ further. It then moves in two directions at right angles to each other:

<ul><li>across the radius (turning): about r · Δθ,</li><li>along the radius outwards: about Δr = r′ · Δθ = b · r · Δθ.</li></ul>

The two pieces form a triangle that is almost exactly right-angled. For the angle α between radius and path, "opposite over adjacent" gives

tan α = (r · Δθ) / (b · r · Δθ) = 1/b.

As Δθ tends to 0, the direction of this piece of path becomes that of the tangent. r and Δθ cancel, only b is left. So α is the same at every point. The key is r′ = b · r: the distance grows in proportion to its own size.

**Why self-similar?** Multiply all distances by z = e^(−bδ):

z · e^(bθ) = e^(b·(θ − δ)).

So at the angle θ the copy has the distance that the original had at the angle θ − δ. That is exactly the spiral turned further by δ. If δ is a full turn or a multiple of it, the copy lies on the original again. This [[selbstaehnlichkeit|self-similarity]] means: without a scale and without knowing its original orientation, you cannot tell from a picture of the whole, infinite spiral how much it is magnified.

**A comparison:** a snail shell in which each new whorl is the enlarged edition of the previous one keeps its shape while growing. The animal needs no new building plan.`
  },
  formula: {
    intro: {
      de: 'Drei Beziehungen genügen. Dabei ist q der Faktor pro Umdrehung.',
      zh: '三个关系式就够了。其中 q 是每圈的倍数。',
      en: 'Three relations are enough. Here q is the factor per turn.'
    },
    eq: 'r = e^(b·θ)    q = e^(2πb)    tan α = 1/b',
    read: {
      de: 'r ist gleich e hoch b mal Theta; q ist gleich e hoch zwei Pi b; Tangens Alpha ist gleich eins durch b.',
      zh: 'r 等于 e 的 b 乘 θ 次方；q 等于 e 的两倍 π 乘 b 次方；tan α 等于 b 分之一。',
      en: 'r equals e to the power b theta; q equals e to the power two pi b; tan alpha equals one over b.'
    },
    symbols: [
      ['r', { de: 'Abstand vom Zentrum (hier: äußeres Ende = 1)', zh: '到中心的距离（这里外端 = 1）', en: 'distance from the centre (here: outer end = 1)' }],
      ['θ', { de: 'Drehwinkel im Bogenmaß; nach innen negativ', zh: '转角（弧度）；向内为负', en: 'angle of turn in radians; negative inwards' }],
      ['b', { de: 'Wachstumsparameter, b > 0, ohne Einheit', zh: '增长参数，b > 0，无单位', en: 'growth parameter, b > 0, no unit' }],
      ['q', { de: 'Faktor pro Umdrehung, q > 1', zh: '每圈倍数，q > 1', en: 'factor per turn, q > 1' }],
      ['α', { de: 'Winkel zwischen Radius und Tangente', zh: '半径与切线的夹角', en: 'angle between radius and tangent' }]
    ],
    example: {
      de: `Gesucht ist b für q = 3:

e^(2πb) = 3
2πb = ln 3
**b = ln 3 / (2π) ≈ 0,175**

Winkel: tan α = 1/0,175, also **α ≈ 80,1°**.

Zwei Umdrehungen nach innen (θ = −4π): r = e^(−4π · 0,175) ≈ 0,11, also etwa ein Neuntel.`,
      zh: `求 q = 3 时的 b：

e^(2πb) = 3
2πb = ln 3
**b = ln 3 / (2π) ≈ 0.175**

角度：tan α = 1/0.175，所以 **α ≈ 80.1°**。

向内两圈（θ = −4π）：r = e^(−4π · 0.175) ≈ 0.11，约九分之一。`,
      en: `Find b for q = 3:

e^(2πb) = 3
2πb = ln 3
**b = ln 3 / (2π) ≈ 0.175**

Angle: tan α = 1/0.175, so **α ≈ 80.1°**.

Two turns inwards (θ = −4π): r = e^(−4π · 0.175) ≈ 0.11, about one ninth.`
    },
    deeper: {
      de: `**Unendlich viele Windungen, endliche Länge.** Für θ gegen −∞ geht r gegen 0, ohne je 0 zu werden. Die Bogenlänge von dort bis zum äußeren Ende ist das Integral über √(r² + r′²) = √(1 + b²) · e^(bθ). Von −∞ bis 0 ergibt das √(1 + b²) / b. Für b = 0,175 sind das etwa 5,80 Einheiten, obwohl die Kurve unendlich oft um das Zentrum läuft.

**Goldener Schnitt:** Soll der Faktor pro Vierteldrehung φ ≈ 1,618 sein, muss e^(b·π/2) = φ gelten, also b = 2 · ln φ / π ≈ 0,306.`,
      zh: `**无限多圈，长度有限。** θ 趋于 −∞ 时 r 趋于 0，但永远不等于 0。从那里到外端的弧长是 √(r² + r′²) = √(1 + b²) · e^(bθ) 的积分。从 −∞ 积到 0 得 √(1 + b²) / b。b = 0.175 时约为 5.80 个单位，尽管曲线绕中心无限多次。

**黄金比：** 要使每四分之一圈的倍数为 φ ≈ 1.618，须有 e^(b·π/2) = φ，即 b = 2 · ln φ / π ≈ 0.306。`,
      en: `**Infinitely many turns, finite length.** As θ tends to −∞, r tends to 0 without ever being 0. The arc length from there to the outer end is the integral of √(r² + r′²) = √(1 + b²) · e^(bθ). From −∞ to 0 this gives √(1 + b²) / b. For b = 0.175 that is about 5.80 units, although the curve goes round the centre infinitely often.

**Golden ratio:** for the factor per quarter turn to be φ ≈ 1.618, we need e^(b·π/2) = φ, so b = 2 · ln φ / π ≈ 0.306.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Innen ist die Spirale enger, also ändert sich auch der Winkel zur Tangente.“', zh: '“里面的螺线更紧，所以它与切线的夹角也会变。”', en: '"Inside, the spiral is tighter, so the angle to the tangent changes too."' },
      fix: {
        de: 'Die Windungsabstände werden innen kleiner, aber der Radius wird im selben Verhältnis kleiner. Der Winkel hängt nur vom Verhältnis r′ / r = b ab und bleibt gleich.',
        zh: '里面的圈距变小，但半径也按同样的比例变小。角度只取决于比值 r′ / r = b，所以保持不变。',
        en: 'The gaps between the turns get smaller inside, but the radius gets smaller in the same ratio. The angle depends only on the ratio r′ / r = b and stays the same.'
      }
    },
    {
      claim: { de: '„Nach genügend Umdrehungen erreicht die Spirale das Zentrum.“', zh: '“转够多圈之后，螺线就到达中心。”', en: '"After enough turns the spiral reaches the centre."' },
      fix: {
        de: 'e^(bθ) ist für jedes θ positiv. Die Spirale kommt dem Zentrum beliebig nahe, trifft es aber nie. Die Zeichnung im Labor bricht nur bei einem kleinen r ab.',
        zh: '对任何 θ，e^(bθ) 都是正数。螺线可以任意接近中心，但永远碰不到。实验室里的图只是在很小的 r 处停止绘制。',
        en: 'e^(bθ) is positive for every θ. The spiral comes arbitrarily close to the centre but never hits it. The drawing in the lab just stops at a small r.'
      }
    },
    {
      claim: { de: '„Pro Umdrehung kommt immer gleich viel Abstand dazu.“', zh: '“每转一圈，距离总是增加同样多。”', en: '"Every turn adds the same amount of distance."' },
      fix: {
        de: 'Das gilt für die archimedische Spirale r = c·θ. Bei der logarithmischen wird nicht addiert, sondern **multipliziert**: Die Windungsabstände wachsen nach außen mit.',
        zh: '这是阿基米德螺线 r = c·θ 的性质。对数螺线不是相加，而是**相乘**：圈距越往外越大。',
        en: 'That holds for the Archimedean spiral r = c·θ. The logarithmic one does not add but **multiplies**: the gaps between turns grow outwards.'
      }
    },
    {
      claim: { de: '„Beim Faktor 0,33 ist die Kopie mathematisch exakt deckungsgleich mit einem Teil der Spirale.“', zh: '“倍数 0.33 时，副本在数学上与螺线的一部分完全重合。”', en: '"At the factor 0.33 the copy coincides exactly with part of the spiral in the mathematical sense."' },
      fix: {
        de: 'Exakt wäre der Faktor 1/e^(2πb) ≈ 0,333. Die Zahl 0,33 ist gerundet: Sie entspricht einer Drehung um 363° statt 360°. Den kleinen Unterschied sieht man im Bild kaum.',
        zh: '精确的倍数是 1/e^(2πb) ≈ 0.333。0.33 是舍入值：它相当于旋转 363°，而不是 360°。这点差别在图上几乎看不出来。',
        en: 'The exact factor would be 1/e^(2πb) ≈ 0.333. The number 0.33 is rounded: it corresponds to a turn of 363° instead of 360°. The small difference is hardly visible in the picture.'
      }
    }
  ],
  life: {
    de: `Das Gehäuse eines Nautilus folgt näherungsweise einer logarithmischen Spirale, ebenso viele Schneckenhäuser. Echte Schalen weichen davon ab, und ihr Faktor pro Umdrehung ist nicht bei allen Tieren gleich.

Auch die Arme mancher Spiralgalaxien und die Wolkenbänder mancher Tiefdruckwirbel lassen sich grob so beschreiben. Das ist ein Modell, kein exaktes Naturgesetz.

In der Technik nutzt man den festen Winkel, etwa bei manchen Klemmgeräten beim Klettern: Ihre Nocken sind so geformt, dass sie in unterschiedlich breiten Rissen den Fels unter demselben Winkel berühren.

Die nächste Lektion heißt „Polarkurven: Herz, Spirale und Rosen“. Dort zeichnest du weitere Kurven mit r und θ.`,
    zh: `鹦鹉螺的壳近似于对数螺线，许多蜗牛壳也是如此。真实的壳会有偏差，而且并非所有动物每圈的倍数都一样。

一些旋涡星系的旋臂和一些低气压的云带也可以粗略地这样描述。这是一个模型，不是精确的自然定律。

技术上会利用这个固定角度，例如某些攀岩用的机械塞：它们的凸轮形状使其在宽窄不同的岩缝中都以同一角度接触岩石。

下一课是“极坐标曲线：心形线、螺线和玫瑰线”。在那里你会用 r 和 θ 画出更多曲线。`,
    en: `The shell of a nautilus approximately follows a logarithmic spiral, and so do many snail shells. Real shells deviate from it, and their factor per turn is not the same in all animals.

The arms of some spiral galaxies and the cloud bands of some low-pressure vortices can also be roughly described this way. This is a model, not an exact law of nature.

Technology uses the fixed angle, for example in some camming devices for climbing: their cams are shaped so that they touch the rock at the same angle in cracks of different widths.

The next lesson is called "Polar curves: heart, spiral and roses". There you draw more curves with r and θ.`
  },
  quiz: [
    {
      q: { de: 'Eine logarithmische Spirale wächst pro voller Umdrehung um den Faktor 5. Um welchen Faktor wächst sie bei einer halben Umdrehung nach außen?', zh: '一条对数螺线每转一整圈放大 5 倍。向外转半圈放大多少倍？', en: 'A logarithmic spiral grows by the factor 5 per full turn. By what factor does it grow in half a turn outwards?' },
      options: [
        { de: '√5 ≈ 2,24', zh: '√5 ≈ 2.24', en: '√5 ≈ 2.24' },
        { de: '2,5', zh: '2.5', en: '2.5' },
        { de: '5', zh: '5', en: '5' }
      ],
      answer: 0,
      explain: { de: 'Zwei halbe Umdrehungen ergeben zusammen den Faktor 5. Die Faktoren multiplizieren sich, also ist jeder √5.', zh: '两个半圈合起来是 5 倍。倍数相乘，所以每半圈是 √5 倍。', en: 'Two half turns together give the factor 5. Factors multiply, so each is √5.' }
    },
    {
      q: { de: 'Für welches b beträgt der Faktor pro Umdrehung genau 2?', zh: 'b 取何值时每圈倍数恰好为 2？', en: 'For which b is the factor per turn exactly 2?' },
      options: [
        { de: 'b = ln 2 / (2π)', zh: 'b = ln 2 / (2π)', en: 'b = ln 2 / (2π)' },
        { de: 'b = 2π · ln 2', zh: 'b = 2π · ln 2', en: 'b = 2π · ln 2' },
        { de: 'b = 1/π', zh: 'b = 1/π', en: 'b = 1/π' }
      ],
      answer: 0,
      explain: { de: 'Aus e^(2πb) = 2 folgt durch Logarithmieren 2πb = ln 2.', zh: '由 e^(2πb) = 2 取对数得 2πb = ln 2。', en: 'Taking logarithms in e^(2πb) = 2 gives 2πb = ln 2.' }
    },
    {
      q: { de: 'Du verkleinerst die ganze Spirale r = e^(bθ) (b > 0) vom Zentrum aus mit dem Faktor e^(−πb). Was entsteht?', zh: '把整条螺线 r = e^(bθ)（b > 0）从中心按倍数 e^(−πb) 缩小。得到什么？', en: 'You shrink the whole spiral r = e^(bθ) (b > 0) from the centre by the factor e^(−πb). What results?' },
      options: [
        { de: 'Die um 180° gedrehte Spirale, die nicht auf der ursprünglichen liegt', zh: '转过 180° 的螺线，它不与原曲线重合', en: 'The spiral turned by 180°, which does not lie on the original' },
        { de: 'Wieder genau die ursprüngliche Spirale', zh: '又正好是原来的螺线', en: 'Exactly the original spiral again' },
        { de: 'Eine Spirale mit kleinerem b', zh: 'b 更小的螺线', en: 'A spiral with a smaller b' }
      ],
      answer: 0,
      explain: { de: 'Der Faktor e^(−bδ) wirkt wie eine Drehung um δ, hier δ = π. Das ist eine halbe und keine volle Umdrehung. b ändert sich nicht.', zh: '倍数 e^(−bδ) 相当于旋转 δ，这里 δ = π，是半圈而不是整圈。b 不变。', en: 'The factor e^(−bδ) acts like a turn by δ, here δ = π. That is half a turn, not a full one. b does not change.' }
    }
  ],
  ledger: [
    { v: 0.175, calc: () => Math.round(Math.log(3) / (2 * Math.PI) * 1000) / 1000, note: 'b for factor 3' },
    { v: 1.87, calc: () => Math.exp(2 * Math.PI * 0.1), note: 'factor b=0.1' },
    { v: 2.91, calc: () => Math.exp(2 * Math.PI * 0.17), note: 'factor b=0.17' },
    { v: 3.00, calc: () => Math.exp(2 * Math.PI * 0.175), note: 'factor b=0.175' },
    { v: 3.10, calc: () => Math.exp(2 * Math.PI * 0.18), note: 'factor b=0.18' },
    { v: 84.3, calc: () => Math.atan(1 / 0.1) * 180 / Math.PI, note: 'angle b=0.1' },
    { v: 80.4, calc: () => Math.atan(1 / 0.17) * 180 / Math.PI, note: 'angle b=0.17' },
    { v: 80.1, calc: () => Math.atan(1 / 0.175) * 180 / Math.PI, note: 'angle b=0.175' },
    { v: 79.8, calc: () => Math.atan(1 / 0.18) * 180 / Math.PI, note: 'angle b=0.18' },
    { v: 720, calc: () => 2 * 360, note: 'two turns in degrees' },
    { v: 363, calc: () => -Math.log(0.33) / 0.175 * 180 / Math.PI, note: 'turn shown at z=0.33' },
    { v: 0.333, calc: () => 1 / Math.exp(2 * Math.PI * 0.175), note: 'exact factor' },
    { v: 0.11, calc: () => Math.exp(-4 * Math.PI * 0.175), note: 'r two turns in' },
    { v: 5.80, calc: () => Math.sqrt(1 + 0.175 * 0.175) / 0.175, note: 'arc length' },
    { v: 1.618, calc: () => (1 + Math.sqrt(5)) / 2, note: 'golden ratio' },
    { v: 0.306, calc: () => 2 * Math.log((1 + Math.sqrt(5)) / 2) / Math.PI, note: 'golden b' },
    { v: 6.80, calc: () => Math.exp(2 * Math.PI * 0.305), note: 'factor b=0.305' },
    { v: 2.24, calc: () => Math.sqrt(5), note: 'quiz root 5' }
  ]
});
