/* I-C13 · Wissen: Papier falten bis zum Mond: der Logarithmus / 把纸折到月球：对数 / Folding paper to the Moon: the logarithm */
Lab.deep({
  id: 'I-C13',
  lead: {
    de: 'Wird eine Größe immer wieder verdoppelt, wächst sie **exponentiell**: nach n Verdopplungen ist sie 2ⁿ-mal so groß. Die Umkehrfrage „Wie oft muss man verdoppeln, um ein bestimmtes Vielfaches zu erreichen?“ beantwortet der **Logarithmus zur Basis 2**.',
    zh: '一个量如果不断加倍，它就是**指数增长**：加倍 n 次后，它是原来的 2ⁿ 倍。反过来问“要加倍多少次才能达到某个倍数？”，回答这个问题的就是**以 2 为底的对数**。',
    en: 'If a quantity is doubled again and again, it grows **exponentially**: after n doublings it is 2ⁿ times as large. The reverse question, “How often must you double to reach a certain multiple?”, is answered by the **logarithm to base 2**.'
  },
  seen: {
    de: `Im Labor liegt ein Papierstapel. Ein Blatt ist 0,1 mm dick. Mit dem Regler **Anzahl Faltungen** stellst du ein, wie oft gefaltet wird. Die Anzeige nennt dann die Zahl der Faltungen, die Zahl der Lagen und die Dicke. Zuerst waren 3 Faltungen fest eingestellt: 8 Lagen, 0,8 mm.

Dann hast du geschätzt, wie viele Faltungen bis zum Mond nötig sind. Die Anzeige war dabei verdeckt.

In der ersten Aufgabe solltest du 1 m überschreiten. Bei 13 Faltungen zeigt die Anzeige 819,2 mm, bei 14 Faltungen 1,6 m. In der zweiten Aufgabe ging es um den Mond, der 384 400 km entfernt ist. Hier lohnt es sich, genau hinzusehen:

<table><tr><th>Faltungen</th><th>Dicke</th></tr><tr><td>3</td><td>0,8 mm</td></tr><tr><td>13</td><td>819,2 mm</td></tr><tr><td>14</td><td>1,6 m</td></tr><tr><td>41</td><td>219 902 km</td></tr><tr><td>42</td><td>439 805 km</td></tr></table>

Der Stapel erreicht den Mond also schon bei **42 Faltungen**.

Im Diagramm unter der 3D-Ansicht ist die Dicke eine Gerade, und ein Punkt markiert darauf die eingestellte Zahl der Faltungen. Die senkrechte Achse ist **logarithmisch**: Gleiche Abstände bedeuten gleiche Faktoren, nicht gleiche Unterschiede.`,
    zh: `实验室里有一叠纸。一张纸厚 0.1 mm。用滑块**对折次数**可以设定对折多少次。读数会给出对折次数、层数和厚度。一开始固定为对折 3 次：8 层，0.8 mm。

接着你猜测到达月球需要对折多少次。这时读数是隐藏的。

第一个任务要超过 1 m。对折 13 次时读数是 819.2 mm，对折 14 次时是 1.6 m。第二个任务是关于月球的，月球距离我们 384 400 km。这里值得仔细看一看：

<table><tr><th>对折次数</th><th>厚度</th></tr><tr><td>3</td><td>0.8 mm</td></tr><tr><td>13</td><td>819.2 mm</td></tr><tr><td>14</td><td>1.6 m</td></tr><tr><td>41</td><td>219 902 km</td></tr><tr><td>42</td><td>439 805 km</td></tr></table>

可见纸叠在**对折 42 次**时就已经到达月球。

在 3D 视图下方的图表中，厚度是一条直线，直线上的一个点标出当前设定的对折次数。竖轴是**对数刻度**：相等的间距表示相等的倍数，而不是相等的差。`,
    en: `In the lab there is a stack of paper. One sheet is 0.1 mm thick. With the slider **Number of folds** you set how often it is folded. The readout then gives the number of folds, the number of layers and the thickness. At first it was fixed at 3 folds: 8 layers, 0.8 mm.

Then you guessed how many folds are needed to reach the Moon. The readout was hidden.

In the first task you had to pass 1 m. At 13 folds the readout shows 819.2 mm, at 14 folds 1.6 m. The second task was about the Moon, which is 384,400 km away. Here it pays to look closely:

<table><tr><th>Folds</th><th>Thickness</th></tr><tr><td>3</td><td>0.8 mm</td></tr><tr><td>13</td><td>819.2 mm</td></tr><tr><td>14</td><td>1.6 m</td></tr><tr><td>41</td><td>219,902 km</td></tr><tr><td>42</td><td>439,805 km</td></tr></table>

So the stack already reaches the Moon at **42 folds**.

In the diagram below the 3D view the thickness is a straight line, and a point on it marks the number of folds you have set. The vertical axis is **logarithmic**: equal distances mean equal factors, not equal differences.`
  },
  why: {
    de: `**Warum 2ⁿ?** Beim Falten legst du den ganzen Stapel auf sich selbst. Aus jeder Lage werden zwei. Am Anfang ist es 1 Lage, dann 2, dann 4, dann 8. Nach n Faltungen hast du n-mal mit 2 multipliziert, also 2ⁿ Lagen. Die Dicke ist 0,1 mm · 2ⁿ. Eine solche Funktion heißt [[exponentialfunktion|Exponentialfunktion]]: Die Unbekannte steht im Exponenten.

**Warum wächst das so schnell?** Vergleiche: Legst du jedes Mal nur **ein** Blatt dazu, hast du nach 42 Schritten 43 Blätter, also 4,3 mm. Beim Verdoppeln kommt dagegen jedes Mal so viel dazu, wie schon da ist. Deshalb ist der letzte Schritt genauso groß wie alles davor: Von 41 auf 42 Faltungen wächst der Stapel um noch einmal 219 902 km.

**Was ist der Logarithmus?** log₂ x ist diejenige Zahl n, für die 2ⁿ = x gilt. Dabei muss n nicht ganz sein. Weil 2ⁿ mit größerem n ohne Sprünge immer größer wird, von fast 0 bis über jede Grenze, gibt es zu jedem positiven x genau ein solches n. Deshalb darf man nach dem Exponenten fragen. Es ist wie beim Zurückspulen: Das Potenzieren führt von n zu x, der Logarithmus führt von x zurück zu n.

**Bis zum Mond.** Wie viele Blattdicken passen in die Entfernung? 384 400 km sind 3,844 · 10¹¹ mm. Geteilt durch 0,1 mm ergibt das 3,844 · 10¹². Gesucht ist das kleinste ganze n mit 2ⁿ ≥ 3,844 · 10¹². Eine Schätzung hilft: 2¹⁰ = 1024 ist ungefähr 1000. Also ist 2⁴⁰ etwa 10¹². Es fehlt noch der Faktor 3,844, und dafür reichen zwei weitere Verdopplungen (Faktor 4). So landet man bei 42. Genauer: log₂(3,844 · 10¹²) ≈ 41,8. Da man nur ganz falten kann, rundet man auf 42 auf.

**Warum eine Gerade?** Auf der logarithmischen Achse steht ein Wert so hoch, wie sein Zehnerlogarithmus angibt. Es gilt lg(0,1 · 2ⁿ) = lg 0,1 + n · lg 2. Das hat die Form y = b + m · n: eine Gerade. Jede Faltung hebt den Punkt um den gleichen Betrag lg 2 ≈ 0,30, also um etwa drei Zehntel einer Zehnerstufe.

**Eine praktische Regel.** Weil 2¹⁰ = 1024 nahe bei 1000 liegt, bringen zehn Faltungen ungefähr den Faktor tausend: aus Millimetern werden Meter, aus Metern Kilometer. Allgemein gilt log₂(a · b) = log₂ a + log₂ b, denn 2ᵐ · 2ⁿ = 2ᵐ⁺ⁿ. Beim Potenzieren werden die Exponenten addiert, deshalb wird beim Logarithmieren aus einem Produkt eine Summe. Für die tausendfache Dicke braucht man also jedes Mal etwa 10 Faltungen mehr, egal wie dick der Stapel schon ist. Darum ist auch die Reise zum Mond so kurz: Jede weitere Zehnergruppe von Faltungen macht den Stapel noch einmal ungefähr tausendmal so dick.`,
    zh: `**为什么是 2ⁿ？** 对折时，你把整叠纸叠到它自己上面。每一层变成两层。开始是 1 层，然后 2、4、8 层。对折 n 次就是乘了 n 次 2，所以有 2ⁿ 层。厚度是 0.1 mm · 2ⁿ。这样的函数叫[[exponentialfunktion|指数函数]]：未知数在指数位置上。

**为什么增长这么快？** 比较一下：如果每次只加**一张**纸，42 步后只有 43 张，即 4.3 mm。而加倍时，每次增加的量和已经有的一样多。所以最后一步和前面所有步加起来一样大：从对折 41 次到 42 次，纸叠又增加了 219 902 km。

**什么是对数？** log₂ x 是满足 2ⁿ = x 的那个数 n。这里 n 不一定是整数。因为随着 n 增大，2ⁿ 不间断地一直增大，从接近 0 到任意大，所以对每个正数 x 恰好有一个这样的 n。因此可以反过来问指数是多少。就像倒带：乘方从 n 走到 x，对数从 x 走回 n。

**到月球。** 这段距离里能放下多少个纸的厚度？384 400 km 是 3.844 · 10¹¹ mm。除以 0.1 mm 得 3.844 · 10¹²。要找满足 2ⁿ ≥ 3.844 · 10¹² 的最小整数 n。估算很有用：2¹⁰ = 1024 约等于 1000。所以 2⁴⁰ 约为 10¹²。还差 3.844 倍，再加倍两次（4 倍）就够了。于是得到 42。精确地说：log₂(3.844 · 10¹²) ≈ 41.8。因为只能整次对折，所以向上取整为 42。

**为什么是直线？** 在对数轴上，一个值画多高由它的常用对数决定。有 lg(0.1 · 2ⁿ) = lg 0.1 + n · lg 2。这是 y = b + m · n 的形式：一条直线。每折一次，点上升同样的 lg 2 ≈ 0.30，约为一个十倍级的十分之三。

**一个实用的规律。** 因为 2¹⁰ = 1024 接近 1000，十次对折大约带来一千倍：毫米变成米，米变成千米。一般地有 log₂(a · b) = log₂ a + log₂ b，因为 2ᵐ · 2ⁿ = 2ᵐ⁺ⁿ。乘方相乘时指数相加，所以取对数时乘积变成和。因此无论纸叠现在多厚，要厚一千倍都大约再多折 10 次。到月球的路之所以这么短，也是这个原因：每多十次对折，纸叠又大约厚一千倍。`,
    en: `**Why 2ⁿ?** When you fold, you put the whole stack onto itself. Every layer becomes two. At first there is 1 layer, then 2, 4, 8. After n folds you have multiplied by 2 n times, so there are 2ⁿ layers. The thickness is 0.1 mm · 2ⁿ. Such a function is called an [[exponentialfunktion|exponential function]]: the unknown is in the exponent.

**Why does it grow so fast?** Compare: if you add only **one** sheet each time, after 42 steps you have 43 sheets, that is 4.3 mm. When doubling, each step adds as much as is already there. So the last step is as big as everything before it: from 41 to 42 folds the stack grows by another 219,902 km.

**What is the logarithm?** log₂ x is the number n for which 2ⁿ = x. Here n need not be a whole number. Because 2ⁿ keeps growing without jumps as n grows, from almost 0 to beyond any bound, there is exactly one such n for every positive x. That is why you may ask for the exponent. It is like rewinding: raising to a power leads from n to x, the logarithm leads from x back to n.

**To the Moon.** How many sheet thicknesses fit into the distance? 384,400 km are 3.844 · 10¹¹ mm. Divided by 0.1 mm this gives 3.844 · 10¹². We want the smallest whole n with 2ⁿ ≥ 3.844 · 10¹². An estimate helps: 2¹⁰ = 1024 is about 1000. So 2⁴⁰ is about 10¹². A factor of 3.844 is still missing, and two more doublings (factor 4) are enough for it. This gives 42. Precisely: log₂(3.844 · 10¹²) ≈ 41.8. Since you can only fold whole times, you round up to 42.

**Why a straight line?** On a logarithmic axis a value is drawn as high as its common logarithm says. We have lg(0.1 · 2ⁿ) = lg 0.1 + n · lg 2. This has the form y = b + m · n: a straight line. Each fold raises the point by the same amount lg 2 ≈ 0.30, about three tenths of one power-of-ten step.

**A handy rule.** Because 2¹⁰ = 1024 is close to 1000, ten folds give roughly a factor of a thousand: millimetres become metres, metres become kilometres. In general log₂(a · b) = log₂ a + log₂ b, because 2ᵐ · 2ⁿ = 2ᵐ⁺ⁿ. When powers are multiplied the exponents are added, so taking the logarithm turns a product into a sum. So for a thickness a thousand times larger you always need about 10 more folds, however thick the stack already is. That is also why the trip to the Moon is so short: each further group of ten folds makes the stack roughly a thousand times thicker again.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln, die sich umkehren: die eine führt von den Faltungen zur Dicke, die andere zurück.',
      zh: '两个互为逆运算的公式：一个从对折次数得到厚度，另一个反过来。',
      en: 'Two formulas that undo each other: one leads from the folds to the thickness, the other back.'
    },
    eq: { de: 'd = d₀ · 2ⁿ    n = log₂(d : d₀)    log₂ x = lg x : lg 2', zh: 'd = d₀ · 2ⁿ    n = log₂(d ÷ d₀)    log₂ x = lg x ÷ lg 2', en: 'd = d₀ · 2ⁿ    n = log₂(d ÷ d₀)    log₂ x = lg x ÷ lg 2' },
    read: {
      de: '„d gleich d null mal zwei hoch n“ und „n gleich Logarithmus zur Basis 2 von d durch d null“.',
      zh: '“d 等于 d 零乘二的 n 次方”，以及“n 等于以 2 为底 d 除以 d 零的对数”。',
      en: '“d equals d nought times two to the n” and “n equals log to base 2 of d over d nought”.'
    },
    symbols: [
      ['d', { de: 'Dicke des Stapels (Länge)', zh: '纸叠的厚度（长度）', en: 'thickness of the stack (a length)' }],
      ['d₀', { de: 'Dicke eines Blattes, hier 0,1 mm', zh: '一张纸的厚度，这里是 0.1 mm', en: 'thickness of one sheet, here 0.1 mm' }],
      ['n', { de: 'Anzahl der Faltungen (ohne Einheit)', zh: '对折次数（无单位）', en: 'number of folds (no unit)' }],
      ['lg', { de: 'Zehnerlogarithmus, Taste „log“ am Taschenrechner', zh: '常用对数，即计算器上的“log”键', en: 'common logarithm, the “log” key on a calculator' }]
    ],
    example: {
      de: 'Über 1 m: d : d₀ = 1000 mm : 0,1 mm = 10 000. n = log₂ 10 000 = lg 10 000 : lg 2 = 4 : 0,30103 ≈ 13,3. Also 14 Faltungen. Probe: 13 ergeben 819,2 mm, 14 ergeben 1,6 m.',
      zh: '超过 1 m：d ÷ d₀ = 1000 mm ÷ 0.1 mm = 10 000。n = log₂ 10 000 = lg 10 000 ÷ lg 2 = 4 ÷ 0.30103 ≈ 13.3。所以对折 14 次。验算：13 次得 819.2 mm，14 次得 1.6 m。',
      en: 'Over 1 m: d ÷ d₀ = 1000 mm ÷ 0.1 mm = 10,000. n = log₂ 10,000 = lg 10,000 ÷ lg 2 = 4 ÷ 0.30103 ≈ 13.3. So 14 folds. Check: 13 give 819.2 mm, 14 give 1.6 m.'
    },
    deeper: {
      de: 'Warum ist log₂ x = lg x : lg 2? Aus 2ⁿ = x folgt durch Logarithmieren beider Seiten lg(2ⁿ) = lg x. Nach dem Potenzgesetz ist lg(2ⁿ) = n · lg 2. Teilt man durch lg 2, steht n allein da.',
      zh: '为什么 log₂ x = lg x ÷ lg 2？由 2ⁿ = x，两边取常用对数得 lg(2ⁿ) = lg x。根据幂的对数法则，lg(2ⁿ) = n · lg 2。除以 lg 2 就得到 n。',
      en: 'Why is log₂ x = lg x ÷ lg 2? From 2ⁿ = x, taking the common logarithm of both sides gives lg(2ⁿ) = lg x. By the power rule lg(2ⁿ) = n · lg 2. Dividing by lg 2 leaves n alone.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bis zum Mond braucht man Millionen Faltungen.“', zh: '“到月球要对折几百万次。”', en: '“To reach the Moon you need millions of folds.”' },
      fix: { de: 'Jede Faltung verdoppelt, statt nur etwas dazuzulegen. Schon 42 Verdopplungen machen aus 0,1 mm mehr als die Entfernung zum Mond.', zh: '每次对折是加倍，而不是只添一点。仅 42 次加倍，0.1 mm 就超过了到月球的距离。', en: 'Each fold doubles instead of just adding a bit. Only 42 doublings turn 0.1 mm into more than the distance to the Moon.' }
    },
    {
      claim: { de: '„Nach 20 Faltungen ist der Stapel doppelt so dick wie nach 10.“', zh: '“对折 20 次的厚度是对折 10 次的两倍。”', en: '“After 20 folds the stack is twice as thick as after 10.”' },
      fix: { de: 'Er ist 2¹⁰ = 1024-mal so dick: Jede der zehn zusätzlichen Faltungen verdoppelt noch einmal.', zh: '它厚 2¹⁰ = 1024 倍：多出的十次对折，每一次都再加倍。', en: 'It is 2¹⁰ = 1024 times as thick: each of the ten extra folds doubles once more.' }
    },
    {
      claim: { de: '„log₂ 1024 ist 1024 : 2 = 512.“', zh: '“log₂ 1024 就是 1024 ÷ 2 = 512。”', en: '“log₂ 1024 is 1024 ÷ 2 = 512.”' },
      fix: { de: 'Der Logarithmus teilt nicht, er zählt Faktoren: Wie oft muss man die 2 multiplizieren? 2¹⁰ = 1024, also ist log₂ 1024 = 10.', zh: '对数不是除法，而是数因子个数：要把 2 乘多少次？2¹⁰ = 1024，所以 log₂ 1024 = 10。', en: 'The logarithm does not divide, it counts factors: how often must you multiply by 2? 2¹⁰ = 1024, so log₂ 1024 = 10.' }
    },
    {
      claim: { de: '„Man kann jedes Blatt 42-mal falten, man braucht nur genug Kraft.“', zh: '“只要力气够大，任何纸都能对折 42 次。”', en: '“Any sheet can be folded 42 times if you are strong enough.”' },
      fix: { de: 'Das Modell rechnet nur die Verdopplung. In Wirklichkeit wird die Fläche jedes Mal halbiert und der Stapel bald dicker als breit. Ein DIN-A4-Blatt wäre nach 7 Faltungen 12,8 mm dick, aber nur etwa 18 mm mal 26 mm groß.', zh: '这个模型只计算加倍。实际上每折一次面积减半，纸叠很快就又厚又小。一张 A4 纸对折 7 次后厚 12.8 mm，大小却只有约 18 mm × 26 mm。', en: 'The model only counts the doubling. In reality the area halves each time and the stack soon becomes thick and tiny. A DIN A4 sheet after 7 folds would be 12.8 mm thick but only about 18 mm by 26 mm.' }
    }
  ],
  life: {
    de: `Wo etwas sich immer wieder verdoppelt, hilft der Logarithmus. Ein Ratespiel zeigt das umgekehrt: Du denkst dir eine ganze Zahl von 1 bis 1000, und jemand stellt Ja-Nein-Fragen, die die Möglichkeiten jedes Mal möglichst genau halbieren. Weil 2¹⁰ = 1024 ≥ 1000 ist, genügen höchstens 10 Fragen.

Auch Bakterien können sich durch Teilung verdoppeln, solange Platz und Nahrung reichen. Und in der Chemie ist die pH-Skala logarithmisch: Ein pH-Schritt bedeutet einen Faktor 10 in der Konzentration der Wasserstoffionen.

In der nächsten Lektion „Reiskörner auf dem Schachbrett: Zweierpotenzen“ verdoppelt sich die Zahl der Körner von Feld zu Feld.`,
    zh: `只要有东西不断加倍，对数就很有用。一个猜数游戏从反面说明了这一点：你想一个 1 到 1000 之间的整数，别人问只能回答“是”或“否”的问题，每次尽量把可能性减半。因为 2¹⁰ = 1024 ≥ 1000，最多 10 个问题就够了。

细菌也可以通过分裂加倍，只要空间和营养足够。化学中的 pH 标度也是对数的：pH 相差 1，氢离子浓度相差 10 倍。

下一课“棋盘上的米粒：2 的幂”中，米粒数从一格到下一格不断加倍。`,
    en: `Wherever something doubles again and again, the logarithm helps. A guessing game shows this in reverse: you think of a whole number from 1 to 1000, and someone asks yes-no questions that halve the possibilities as evenly as they can each time. Because 2¹⁰ = 1024 ≥ 1000, at most 10 questions are enough.

Bacteria can also double by dividing, as long as there is enough space and food. And in chemistry the pH scale is logarithmic: one pH step means a factor of 10 in the concentration of hydrogen ions.

In the next lesson, “Rice grains on the chessboard: powers of two”, the number of grains doubles from square to square.`
  },
  quiz: [
    {
      q: { de: 'Was ist log₂ 64?', zh: 'log₂ 64 等于多少？', en: 'What is log₂ 64?' },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '32', zh: '32', en: '32' }, { de: '8', zh: '8', en: '8' }],
      answer: 0,
      explain: { de: '2⁶ = 64. Der Logarithmus ist der gesuchte Exponent.', zh: '2⁶ = 64。对数就是要找的指数。', en: '2⁶ = 64. The logarithm is the exponent you are looking for.' }
    },
    {
      q: { de: 'Ein Stapel aus 0,1 mm dicken Blättern soll bei idealem Falten mindestens 1 cm dick werden. Wie viele Faltungen braucht man mindestens?', zh: '一叠由 0.1 mm 厚的纸组成、理想对折的纸叠要至少厚 1 cm。最少要对折几次？', en: 'A stack of 0.1 mm sheets is to become at least 1 cm thick with ideal folding. What is the smallest number of folds?' },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '6', zh: '6', en: '6' }, { de: '100', zh: '100', en: '100' }],
      answer: 0,
      explain: { de: '1 cm : 0,1 mm = 100. 2⁶ = 64 reicht nicht, 2⁷ = 128 reicht.', zh: '1 cm ÷ 0.1 mm = 100。2⁶ = 64 不够，2⁷ = 128 够了。', en: '1 cm ÷ 0.1 mm = 100. 2⁶ = 64 is not enough, 2⁷ = 128 is.' }
    },
    {
      q: { de: 'Um wie viel wächst die Dicke beim nächsten Falten, wenn der Stapel gerade 5 cm dick ist?', zh: '纸叠现在厚 5 cm，再对折一次，厚度增加多少？', en: 'The stack is now 5 cm thick. By how much does the thickness grow with the next fold?' },
      options: [{ de: 'um 5 cm', zh: '增加 5 cm', en: 'by 5 cm' }, { de: 'um 0,1 mm', zh: '增加 0.1 mm', en: 'by 0.1 mm' }, { de: 'um 10 cm', zh: '增加 10 cm', en: 'by 10 cm' }],
      answer: 0,
      explain: { de: 'Die Dicke verdoppelt sich auf 10 cm. Dazu kommen also genau 5 cm.', zh: '厚度加倍到 10 cm，所以增加的正好是 5 cm。', en: 'The thickness doubles to 10 cm, so exactly 5 cm are added.' }
    }
  ],
  ledger: [
    { v: 8, calc: () => 2 ** 3, note: 'layers after 3 folds' },
    { v: 42, calc: () => Math.ceil(Math.log2(384400 * 1e6 / 0.1)), note: 'folds to the Moon' },
    { v: 41, calc: () => Math.ceil(Math.log2(384400 * 1e6 / 0.1)) - 1, note: 'one fold fewer' },
    { v: 14, calc: () => Math.ceil(Math.log2(10000)), note: 'folds over 1 m' },
    { v: 13, calc: () => Math.ceil(Math.log2(10000)) - 1, note: 'one fold fewer' },
    { v: 3.844, calc: () => 384400 * 1e6 / 0.1 / 1e12, note: 'sheet thicknesses to the Moon / 10^12' },
    { v: 128, calc: () => 2 ** 7, note: '2^7' },
    { v: 64, calc: () => 2 ** 6, note: '2^6' },
    { v: 0.8, calc: () => 0.1 * 2 ** 3, note: 'thickness 3 folds, mm' },
    { v: 819.2, calc: () => 0.1 * 2 ** 13, note: '13 folds, mm' },
    { v: 1.6, calc: () => Math.round(0.1 * 2 ** 14 / 100) / 10, note: '14 folds, m' },
    { v: 219902, calc: () => Math.round(0.1 * 2 ** 41 / 1e6), note: '41 folds, km' },
    { v: 439805, calc: () => Math.round(0.1 * 2 ** 42 / 1e6), note: '42 folds, km' },
    { v: 4.3, calc: () => 43 * 0.1, note: '43 sheets, mm' },
    { v: 43, calc: () => 1 + 42, note: 'sheets after adding one 42 times' },
    { v: 41.8, calc: () => Math.round(Math.log2(384400 * 1e6 / 0.1) * 10) / 10, note: 'log2 Moon' },
    { v: 0.3, calc: () => Math.round(Math.log10(2) * 100) / 100, note: 'lg 2' },
    { v: 0.30103, calc: () => Math.round(Math.log10(2) * 1e5) / 1e5, note: 'lg 2 precise' },
    { v: 13.3, calc: () => Math.round(Math.log2(10000) * 10) / 10, note: 'log2 10000' },
    { v: 10000, calc: () => 1000 / 0.1, note: '1 m / 0.1 mm' },
    { v: 1024, calc: () => 2 ** 10, note: '2^10' },
    { v: 12.8, calc: () => 0.1 * 2 ** 7, note: 'A4 after 7 folds, mm' },
    { v: 18, calc: () => Math.floor(297 / 16), note: 'A4 after 7 folds, short side mm' },
    { v: 26, calc: () => Math.floor(210 / 8), note: 'A4 after 7 folds, long side mm' }
  ]
});
