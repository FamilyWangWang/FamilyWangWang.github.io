/* I-C12 · Wissen: Das Heron-Verfahren / 希罗法 / Heron's method */
Lab.deep({
  id: 'I-C12',
  lead: {
    de: 'Die Seite eines Quadrats mit der Fläche A ist die [[quadratwurzel|Quadratwurzel]] √A. Mit dem Heron-Verfahren kommst du ihr nur durch Addieren und Dividieren beliebig nahe: Du formst ein Rechteck der Fläche A Schritt für Schritt so um, dass es **immer quadratischer** wird.',
    zh: '面积为 A 的正方形，边长就是[[quadratwurzel|平方根]] √A。用希罗法，只靠加法和除法就能无限接近它：把一个面积为 A 的长方形一步一步地改变形状，使它**越来越接近正方形**。',
    en: 'The side of a square with area A is the [[quadratwurzel|square root]] √A. With Heron’s method you can get as close to it as you like using only addition and division: you reshape a rectangle of area A step by step so that it becomes **more and more square**.'
  },
  seen: {
    de: `Im Labor lag ein blaues Rechteck mit der Fläche 2 cm². Am Start (Schritt 0) war es 2 cm lang und 1 cm breit. Ein orange umrandetes Quadrat gleicher Fläche zeigte das Ziel. Zuerst solltest du vorhersagen, was bei vielen Schritten passiert: Das Rechteck wird nicht schmaler und springt auch nicht zwischen zwei Formen hin und her, sondern nähert sich dem Quadrat. Mit dem Regler **Schritt** hast du das Rechteck umgeformt, und unter dem Bild standen beide Seiten auf 4 Nachkommastellen.

Bei jedem Schritt geschieht dasselbe: Die neue Länge ist der **Mittelwert** der beiden alten Seiten, die neue Breite ist 2 : Länge. So bleibt die Fläche genau 2 cm².

<table><tr><th>Schritt</th><th>Seiten bei A = 2 cm²</th><th>Seiten bei A = 10 cm²</th></tr><tr><td>0</td><td>2 und 1</td><td>10 und 1</td></tr><tr><td>1</td><td>1,5000 und 1,3333</td><td>5,5000 und 1,8182</td></tr><tr><td>2</td><td>1,4167 und 1,4118</td><td>3,6591 und 2,7329</td></tr><tr><td>3</td><td>1,4142 und 1,4142</td><td>3,1960 und 3,1289</td></tr><tr><td>4</td><td></td><td>3,1625 und 3,1621</td></tr><tr><td>5</td><td></td><td>3,1623 und 3,1623</td></tr></table>

Für A = 2 sahen die Seiten schon nach Schritt 3 gleich aus. Für A = 10, mit dem viel längeren Startrechteck, erst nach Schritt 5. Um das sicher zu erkennen, hast du jeweils auch den Schritt davor geprüft: Dort unterschieden sich die beiden Zahlen noch in den letzten Stellen.`,
    zh: `实验室里有一个面积为 2 cm² 的蓝色长方形。开始时（第 0 步）它长 2 cm、宽 1 cm。一个橙色线框的同面积正方形表示目标。你先要预测走很多步后会怎样：长方形不会越来越窄，也不会在两种形状之间来回跳，而是逐渐接近正方形。你用**步骤**滑块改变长方形的形状，图下方显示两条边长，保留 4 位小数。

每一步做的都一样：新的长是两条旧边的**平均数**，新的宽是 2 ÷ 长。这样面积始终正好是 2 cm²。

<table><tr><th>步骤</th><th>A = 2 cm² 时的边长</th><th>A = 10 cm² 时的边长</th></tr><tr><td>0</td><td>2 和 1</td><td>10 和 1</td></tr><tr><td>1</td><td>1.5000 和 1.3333</td><td>5.5000 和 1.8182</td></tr><tr><td>2</td><td>1.4167 和 1.4118</td><td>3.6591 和 2.7329</td></tr><tr><td>3</td><td>1.4142 和 1.4142</td><td>3.1960 和 3.1289</td></tr><tr><td>4</td><td></td><td>3.1625 和 3.1621</td></tr><tr><td>5</td><td></td><td>3.1623 和 3.1623</td></tr></table>

A = 2 时，第 3 步后两条边看起来就相同了。A = 10 时起始长方形细长得多，到第 5 步才相同。为了确认这一点，你每次还检查了前一步：那时两个数在最后几位上仍然不同。`,
    en: `In the lab there was a blue rectangle with an area of 2 cm². At the start (step 0) it was 2 cm long and 1 cm wide. A square of the same area with an orange outline showed the goal. First you had to predict what happens after many steps: the rectangle does not get narrower, nor does it jump between two shapes, but approaches the square. With the **Step** slider you reshaped the rectangle, and below the picture both sides were shown to 4 decimal places.

Each step does the same thing: the new length is the **mean** of the two old sides, the new width is 2 ÷ length. So the area stays exactly 2 cm².

<table><tr><th>Step</th><th>sides for A = 2 cm²</th><th>sides for A = 10 cm²</th></tr><tr><td>0</td><td>2 and 1</td><td>10 and 1</td></tr><tr><td>1</td><td>1.5000 and 1.3333</td><td>5.5000 and 1.8182</td></tr><tr><td>2</td><td>1.4167 and 1.4118</td><td>3.6591 and 2.7329</td></tr><tr><td>3</td><td>1.4142 and 1.4142</td><td>3.1960 and 3.1289</td></tr><tr><td>4</td><td></td><td>3.1625 and 3.1621</td></tr><tr><td>5</td><td></td><td>3.1623 and 3.1623</td></tr></table>

For A = 2 the sides already looked equal after step 3. For A = 10, with its much longer starting rectangle, only after step 5. To be sure of this, you also checked the step before each time: there the two numbers still differed in the last digits.`
  },
  why: {
    de: `Drei Überlegungen zeigen, warum das funktioniert. Die Seiten nennen wir x und A : x; die neue Länge ist m.

**1. √A liegt immer zwischen den Seiten.** Wären beide Seiten größer als √A, dann wäre die Fläche größer als A. Wären beide kleiner, wäre sie kleiner. Ist das Rechteck kein Quadrat, ist also eine Seite zu lang und die andere zu kurz. Es liegt nahe, in der Mitte weiterzusuchen.

**2. Der Mittelwert ist nie zu klein.** Mit den binomischen Formeln kannst du nachrechnen:

m² − A = ((x + A : x) : 2)² − A = ((x − A : x) : 2)²

Rechts steht ein Quadrat, und ein Quadrat ist nie negativ. Also ist m² mindestens A, und damit m mindestens √A. Gleichheit gibt es nur, wenn das Rechteck schon ein Quadrat war. Ab Schritt 1 ist die Länge deshalb die längere Seite und die Breite A : m die kürzere.

**3. Der Unterschied schrumpft.** Die neue Länge m liegt genau in der Mitte zwischen den alten Seiten. Die neue Breite ist kleiner als m, aber größer als die alte kürzere Seite, weil m kleiner ist als die alte längere Seite. Der neue Unterschied ist also **weniger als halb so groß** wie der alte.

In Wirklichkeit geht es viel schneller. Nennt man den alten Unterschied d, dann ist der neue Unterschied gleich d² : (4 · m). Ist d klein, so ist d² winzig. Bei A = 2 schrumpft der Unterschied von 1 über 0,1667 auf 0,0049 und dann auf etwa 0,000004. Darum verdoppelt sich die Zahl der richtigen Stellen ungefähr mit jedem Schritt.

Bei A = 10 ist der Unterschied am Anfang 9. Solange er groß ist, geht es langsamer voran: 9, dann 3,6818, dann 0,9262. Erst danach wird es rasant: 0,0671 und 0,0004.

Ein Vergleich: Es ist wie beim Zahlenraten, wenn man weiß, dass die gesuchte Zahl zwischen einer unteren und einer oberen Grenze liegt. Ab Schritt 1 liefert das Rechteck beide Grenzen von selbst: Die Länge ist nie kleiner als √A, die Breite nie größer. Mit jedem Schritt rücken die Grenzen enger zusammen. So weißt du immer, wie genau du schon bist, auch ohne √A zu kennen.`,
    zh: `三个想法说明为什么这个方法行得通。两条边记作 x 和 A ÷ x，新的长记作 m。

**1. √A 总在两条边之间。** 如果两条边都大于 √A，面积就大于 A；如果都小于 √A，面积就小于 A。所以只要长方形不是正方形，就一定有一条边太长、另一条太短。自然会想到在中间继续找。

**2. 平均数绝不会太小。** 用完全平方公式可以验算：

m² − A = ((x + A ÷ x) ÷ 2)² − A = ((x − A ÷ x) ÷ 2)²

右边是一个平方，平方绝不是负数。所以 m² 至少等于 A，即 m 至少等于 √A。只有当长方形本来就是正方形时才取等号。因此从第 1 步起，长是较长的边，宽 A ÷ m 是较短的边。

**3. 两边之差在缩小。** 新的长 m 正好在两条旧边的正中间。新的宽小于 m，却大于旧的短边，因为 m 小于旧的长边。所以新的差**不到**旧差的**一半**。

实际上快得多。把旧的差记作 d，则新的差等于 d² ÷ (4 · m)。d 很小时，d² 就极小。A = 2 时，差从 1 缩小到 0.1667，再到 0.0049，然后约为 0.000004。所以正确的位数每一步大约翻一倍。

A = 10 时，开始的差是 9。差还很大时进展较慢：9，然后 3.6818，然后 0.9262。之后就突飞猛进：0.0671 和 0.0004。

打个比方：这就像猜数字时已经知道答案在一个下限和一个上限之间。从第 1 步起，长方形自己给出这两个界限：长绝不小于 √A，宽绝不大于 √A。每走一步，两个界限就靠得更近。所以即使不知道 √A，你也总能知道自己已经有多精确。`,
    en: `Three ideas show why this works. We call the sides x and A ÷ x, and the new length m.

**1. √A always lies between the sides.** If both sides were larger than √A, the area would be larger than A. If both were smaller, it would be smaller. So if the rectangle is not a square, one side is too long and the other too short. It makes sense to keep searching in between.

**2. The mean is never too small.** By expanding the brackets you can check:

m² − A = ((x + A ÷ x) ÷ 2)² − A = ((x − A ÷ x) ÷ 2)²

On the right is a square, and a square is never negative. So m² is at least A, and therefore m is at least √A. Equality holds only if the rectangle was already a square. So from step 1 on, the length is the longer side and the width A ÷ m is the shorter one.

**3. The difference shrinks.** The new length m lies exactly halfway between the old sides. The new width is smaller than m but larger than the old shorter side, because m is smaller than the old longer side. So the new difference is **less than half** the old one.

In fact it is much faster. If d is the old difference, the new difference equals d² ÷ (4 · m). If d is small, d² is tiny. For A = 2 the difference shrinks from 1 to 0.1667, then to 0.0049 and then to about 0.000004. That is why the number of correct digits roughly doubles with every step.

For A = 10 the difference at the start is 9. While it is large, progress is slower: 9, then 3.6818, then 0.9262. Only then does it race: 0.0671 and 0.0004.

A comparison: it is like guessing a number when you know it lies between a lower and an upper bound. From step 1 on, the rectangle supplies both bounds by itself: the length is never smaller than √A, the width never larger. With every step the bounds move closer together. So you always know how accurate you already are, even without knowing √A.`
  },
  formula: {
    intro: {
      de: 'Ein Heron-Schritt für √A (A positiv, Startwert x positiv):',
      zh: '求 √A 的希罗法的一步（A 为正数，初值 x 为正数）：',
      en: 'One Heron step for √A (A positive, starting value x positive):'
    },
    eq: { de: 'x_neu = (x + A : x) : 2', zh: 'x_新 = (x + A ÷ x) ÷ 2', en: 'x_new = (x + A ÷ x) ÷ 2' },
    read: {
      de: '„x neu ist der Mittelwert aus x und A durch x.“',
      zh: '“新的 x 等于 x 与 A 除以 x 的平均数。”',
      en: '"x new is the mean of x and A divided by x."'
    },
    symbols: [
      ['A', { de: 'Fläche des Rechtecks (in cm²)', zh: '长方形的面积（单位 cm²）', en: 'area of the rectangle (in cm²)' }],
      ['x', { de: 'eine Seite des Rechtecks (in cm)', zh: '长方形的一条边（单位 cm）', en: 'one side of the rectangle (in cm)' }],
      ['A : x', { de: 'die andere Seite (in cm)', zh: '另一条边（单位 cm）', en: 'the other side (in cm)' }],
      [{ de: 'x_neu', zh: 'x_新', en: 'x_new' }, { de: 'neue Länge (in cm)', zh: '新的长（单位 cm）', en: 'new length (in cm)' }]
    ],
    example: {
      de: `Für A = 2 und Start x = 2, mit Brüchen gerechnet:

Schritt 1: (2 + 1) : 2 = 3/2
Schritt 2: (3/2 + 4/3) : 2 = 17/12 ≈ 1,4167
Schritt 3: (17/12 + 24/17) : 2 = 577/408 ≈ 1,4142

Probe zu Schritt 2: (17/12)² = 289/144, das ist nur 1/144 mehr als 2.`,
      zh: `取 A = 2、初值 x = 2，用分数计算：

第 1 步：(2 + 1) ÷ 2 = 3/2
第 2 步：(3/2 + 4/3) ÷ 2 = 17/12 ≈ 1.4167
第 3 步：(17/12 + 24/17) ÷ 2 = 577/408 ≈ 1.4142

检验第 2 步：(17/12)² = 289/144，只比 2 多 1/144。`,
      en: `For A = 2 and start x = 2, calculated with fractions:

Step 1: (2 + 1) ÷ 2 = 3/2
Step 2: (3/2 + 4/3) ÷ 2 = 17/12 ≈ 1.4167
Step 3: (17/12 + 24/17) ÷ 2 = 577/408 ≈ 1.4142

Check of step 2: (17/12)² = 289/144, which is only 1/144 more than 2.`
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Nach Schritt 3 sind beide Seiten gleich, also ist das Rechteck jetzt ein Quadrat.“',
        zh: '“第 3 步后两条边相等了，所以长方形现在是正方形了。”',
        en: '"After step 3 both sides are equal, so the rectangle is now a square."'
      },
      fix: {
        de: 'Nur die gerundeten Zahlen sind gleich. Die Seiten sind 577/408 cm und 816/577 cm, also verschiedene Brüche. Sie unterscheiden sich erst ab der sechsten Nachkommastelle.',
        zh: '相同的只是舍入后的数。两条边是 577/408 cm 和 816/577 cm，是两个不同的分数，从第六位小数起才看得出区别。',
        en: 'Only the rounded numbers are equal. The sides are 577/408 cm and 816/577 cm, two different fractions. They differ only from the sixth decimal place on.'
      }
    },
    {
      claim: {
        de: '„Wenn man genug Schritte macht, kommt √2 genau heraus.“',
        zh: '“只要步数够多，就能精确得到 √2。”',
        en: '"With enough steps you get √2 exactly."'
      },
      fix: {
        de: 'Vom Start 2 aus liefert jeder Schritt wieder einen Bruch. √2 ist aber irrational, also kein Bruch. Deshalb kommt man beliebig nah heran, erreicht den Wert aber nie.',
        zh: '从初值 2 出发，每一步得到的仍是分数。而 √2 是无理数，不是分数。所以可以任意接近它，却永远达不到。',
        en: 'Starting from 2, every step gives another fraction. But √2 is irrational, not a fraction. So you can get as close as you like but never reach it.'
      }
    },
    {
      claim: {
        de: '„Die neue Seite ist der Mittelwert, also ist sie genau √A.“',
        zh: '“新的边是平均数，所以它就是 √A。”',
        en: '"The new side is the mean, so it is exactly √A."'
      },
      fix: {
        de: 'Der Mittelwert liegt näher an √A als die längere Seite, ist aber immer noch zu groß, solange das Rechteck kein Quadrat ist. Bei 2 cm × 1 cm ist er 1,5 cm, und 1,5² = 2,25, nicht 2.',
        zh: '平均数比较长的边更接近 √A，但只要长方形不是正方形，它仍然偏大。对 2 cm × 1 cm 来说平均数是 1.5 cm，而 1.5² = 2.25，不是 2。',
        en: 'The mean is closer to √A than the longer side, but it is still too large as long as the rectangle is not a square. For 2 cm × 1 cm it is 1.5 cm, and 1.5² = 2.25, not 2.'
      }
    }
  ],
  life: {
    de: `Mit dem Heron-Verfahren kannst du Wurzeln mit den Grundrechenarten selbst berechnen. Soll ein quadratisches Beet 10 m² groß sein, liefert es die Seitenlänge: etwa 3,16 m. Du brauchst dafür keine Wurzeltaste, nur Addieren, Dividieren und etwas Geduld. Schon wenige Schritte genügen, wenn dein Startwert nicht allzu weit vom Ziel entfernt ist. Ein guter Startwert für √10 ist zum Beispiel 3, weil 3² = 9 nahe bei 10 liegt.

Die Idee „mit einem Schätzwert beginnen und ihn immer wieder verbessern“ ist in der Technik sehr wichtig. Das Heron-Verfahren ist ein Sonderfall des Newton-Verfahrens, mit dem man auch viele andere Gleichungen näherungsweise löst.

Als Nächstes geht es in der Lektion „Zehnerpotenzen und Volumeneinheiten“ darum, wie man mit Zehnerpotenzen große Zahlen kurz schreibt und Volumeneinheiten umrechnet.`,
    zh: `有了希罗法，你用基本的四则运算就能自己算出平方根。想做一个 10 m² 的正方形花坛，它能告诉你边长：约 3.16 m。不需要开方键，只要加法、除法和一点耐心。如果初值离目标不太远，几步就够了。例如求 √10 时，3 是个好的初值，因为 3² = 9 很接近 10。

“先估一个值，再反复改进”的想法在技术中非常重要。希罗法是牛顿法的一个特例，用牛顿法还能近似求解许多其他方程。

下一课“10 的幂与体积单位”要学习怎样用 10 的幂简便地写很大的数，以及怎样换算体积单位。`,
    en: `With Heron’s method you can work out square roots yourself using basic arithmetic. If a square flower bed is to have 10 m², it gives you the side length: about 3.16 m. You need no square-root key, only addition, division and a little patience. A few steps are enough if your starting value is not too far from the goal. A good starting value for √10 is 3, for example, because 3² = 9 is close to 10.

The idea “start with an estimate and improve it again and again” is very important in technology. Heron’s method is a special case of Newton’s method, which also solves many other equations approximately.

Next, the lesson “Powers of ten and units of volume” is about using powers of ten to write large numbers briefly and about converting units of volume.`
  },
  quiz: [
    {
      q: {
        de: 'Ein Rechteck ist 3 cm lang und 2 cm breit. Welche Seiten hat es nach einem Heron-Schritt?',
        zh: '一个长方形长 3 cm、宽 2 cm。用希罗法走一步后，两条边是多少？',
        en: 'A rectangle is 3 cm long and 2 cm wide. What are its sides after one Heron step?'
      },
      options: [
        { de: '2,5 cm und 2,4 cm', zh: '2.5 cm 和 2.4 cm', en: '2.5 cm and 2.4 cm' },
        { de: '2,5 cm und 2,5 cm', zh: '2.5 cm 和 2.5 cm', en: '2.5 cm and 2.5 cm' },
        { de: '3 cm und 2,5 cm', zh: '3 cm 和 2.5 cm', en: '3 cm and 2.5 cm' }
      ],
      answer: 0,
      explain: {
        de: 'Die Fläche ist 6 cm². Neue Länge: (3 + 2) : 2 = 2,5. Neue Breite: 6 : 2,5 = 2,4.',
        zh: '面积是 6 cm²。新的长：(3 + 2) ÷ 2 = 2.5。新的宽：6 ÷ 2.5 = 2.4。',
        en: 'The area is 6 cm². New length: (3 + 2) ÷ 2 = 2.5. New width: 6 ÷ 2.5 = 2.4.'
      }
    },
    {
      q: {
        de: 'Du machst einen Heron-Schritt mit einem positiven Wert x, der nicht gleich √A ist. Wie liegt die neue Länge?',
        zh: '取一个不等于 √A 的正数 x 做一步希罗法。新的长与 √A 相比如何？',
        en: 'You do one Heron step with a positive value x that is not equal to √A. Where does the new length lie?'
      },
      options: [
        { de: 'Sie ist immer größer als √A.', zh: '总是大于 √A。', en: 'It is always larger than √A.' },
        { de: 'Sie ist immer kleiner als √A.', zh: '总是小于 √A。', en: 'It is always smaller than √A.' },
        { de: 'Sie ist größer, wenn x zu klein war, sonst kleiner.', zh: 'x 偏小时它大于 √A，否则小于 √A。', en: 'It is larger if x was too small, otherwise smaller.' }
      ],
      answer: 0,
      explain: {
        de: 'm² − A ist ein Quadrat und hier nicht null, also positiv. Das gilt, egal ob x zu groß oder zu klein war.',
        zh: 'm² − A 是一个平方，这里不为零，所以是正数。不论 x 偏大还是偏小都成立。',
        en: 'm² − A is a square and here not zero, so it is positive. This holds whether x was too large or too small.'
      }
    },
    {
      q: {
        de: 'Für √25 startest du mit dem Rechteck 5 cm × 5 cm. Was passiert bei einem Heron-Schritt?',
        zh: '求 √25 时从 5 cm × 5 cm 的长方形开始。走一步希罗法会怎样？',
        en: 'For √25 you start with the rectangle 5 cm × 5 cm. What happens in one Heron step?'
      },
      options: [
        { de: 'Nichts ändert sich: Es bleibt 5 cm × 5 cm.', zh: '没有变化：仍是 5 cm × 5 cm。', en: 'Nothing changes: it stays 5 cm × 5 cm.' },
        { de: 'Die Länge wird 10 cm.', zh: '长变成 10 cm。', en: 'The length becomes 10 cm.' },
        { de: 'Die Länge wird 12,5 cm.', zh: '长变成 12.5 cm。', en: 'The length becomes 12.5 cm.' }
      ],
      answer: 0,
      explain: {
        de: 'Der Mittelwert von 5 und 5 ist 5. Ein Quadrat ist schon das Ziel und bleibt unverändert.',
        zh: '5 和 5 的平均数是 5。正方形已经是目标，保持不变。',
        en: 'The mean of 5 and 5 is 5. A square is already the goal and stays unchanged.'
      }
    }
  ],
  ledger: (() => {
    const h = (A, k) => { let x = A; for (let i = 0; i < k; i++) x = (x + A / x) / 2; return [x, A / x]; };
    const d = (A, k) => { const [x, y] = h(A, k); return x - y; };
    const L = (v, calc, note) => ({ v, calc, note });
    const out = [];
    [[2, 1, 1.5000, 1.3333], [2, 2, 1.4167, 1.4118], [2, 3, 1.4142, 1.4142], [10, 1, 5.5000, 1.8182], [10, 2, 3.6591, 2.7329], [10, 3, 3.1960, 3.1289], [10, 4, 3.1625, 3.1621], [10, 5, 3.1623, 3.1623]].forEach(([A, k, a, b]) => {
      out.push(L(a, () => h(A, k)[0], `length A=${A} step ${k}`), L(b, () => h(A, k)[1], `width A=${A} step ${k}`));
    });
    out.push(
      L(0.1667, () => d(2, 1), 'difference A=2 step 1'), L(0.0049, () => d(2, 2), 'difference A=2 step 2'), L(0.000004, () => d(2, 3), 'difference A=2 step 3'),
      L(3.6818, () => d(10, 1), 'difference A=10 step 1'), L(0.9262, () => d(10, 2), 'difference A=10 step 2'), L(0.0671, () => d(10, 3), 'difference A=10 step 3'), L(0.0004, () => d(10, 4), 'difference A=10 step 4'),
      L(577, () => Math.round(h(2, 3)[0] * 408), 'numerator of step 3'), L(816, () => Math.round(h(2, 3)[1] * 577), 'numerator of width step 3'),
      L(289, () => Math.round(h(2, 2)[0] ** 2 * 144), '(17/12)^2 numerator'),
      L(2.25, () => h(2, 1)[0] ** 2, '1.5 squared'), L(3.16, () => Math.sqrt(10), 'side of 10 m² bed'),
      L(2.4, () => 6 / 2.5, 'quiz width')
    );
    return out;
  })()
});
