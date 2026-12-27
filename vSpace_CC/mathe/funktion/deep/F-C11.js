/* F-C11 · Wissen: Licht unter Wasser: der Logarithmus */
Lab.deep({
  id: 'F-C11',
  lead: {
    de: 'Wie tief muss man tauchen, bis nur noch ein Zehntel des Lichts da ist? Die gesuchte Zahl steht im Exponenten. Um sie zu finden, braucht man den [[logarithmus|Logarithmus]].',
    zh: '要潜多深，光才只剩十分之一？要找的数在指数上。要找到它，就需要[[logarithmus]]。',
    en: 'How deep must you dive until only a tenth of the light is left? The number you want is in the exponent. To find it you need the [[logarithmus|logarithm]].'
  },
  seen: {
    de: 'Eine Taucherin schwamm durch eine Wassersäule. Die Schichten wurden nach unten immer dunkler. Daneben lief ein Punkt auf der Kurve I(x) = 100 · bˣ.\n\n<table><tr><th>Tiefe</th><th>klares Wasser, b = 0,8</th><th>trübes Wasser, b = 0,5</th></tr><tr><td>0 m</td><td>100 %</td><td>100 %</td></tr><tr><td>3 m</td><td>51,2 %</td><td>12,5 %</td></tr><tr><td>6 m</td><td>26,2 %</td><td>1,6 %</td></tr><tr><td>9 m</td><td>13,4 %</td><td>0,2 %</td></tr></table>\n\nDu hast die Stelle gesucht, an der noch 10 % übrig sind. Im klaren Wasser war das bei 10,3 m, im trüben schon bei 3,3 m. Beim ersten Mal musstest du probieren, beim zweiten Mal konntest du rechnen.',
    zh: '一位潜水员在水柱中下潜，越往下水层越暗。旁边有一个点沿曲线 I(x) = 100 · bˣ 移动。\n\n<table><tr><th>深度</th><th>清水，b = 0.8</th><th>浑水，b = 0.5</th></tr><tr><td>0 m</td><td>100 %</td><td>100 %</td></tr><tr><td>3 m</td><td>51.2 %</td><td>12.5 %</td></tr><tr><td>6 m</td><td>26.2 %</td><td>1.6 %</td></tr><tr><td>9 m</td><td>13.4 %</td><td>0.2 %</td></tr></table>\n\n你寻找光还剩 10 % 的位置。清水里在 10.3 m 处，浑水里在 3.3 m 处就到了。第一次要靠尝试，第二次就可以计算了。',
    en: 'A diver swam down through a column of water. The layers became darker and darker towards the bottom. Beside it a point ran along the curve I(x) = 100 · bˣ.\n\n<table><tr><th>depth</th><th>clear water, b = 0.8</th><th>murky water, b = 0.5</th></tr><tr><td>0 m</td><td>100 %</td><td>100 %</td></tr><tr><td>3 m</td><td>51.2 %</td><td>12.5 %</td></tr><tr><td>6 m</td><td>26.2 %</td><td>1.6 %</td></tr><tr><td>9 m</td><td>13.4 %</td><td>0.2 %</td></tr></table>\n\nYou looked for the place where 10 % is left. In clear water that was at 10.3 m, in murky water already at 3.3 m. The first time you had to try things out, the second time you could calculate.'
  },
  why: {
    de: '**Warum nimmt das Licht so ab?** Jede Wasserschicht verschluckt einen festen Anteil von dem, was oben bei ihr ankommt. Die erste Schicht nimmt 20 von 100 weg, bleiben 80. Die zweite nimmt wieder 20 %, aber von 80, also nur 16. Es bleiben 64. Die Verluste werden immer kleiner, und ganz dunkel wird es nach dieser Formel nie.\n\n**Was fragt der Logarithmus?** Er stellt die Frage von hinten. Die Potenz fragt: Was ergibt 0,8 mal sich selbst, zehnmal? Der Logarithmus fragt: Wie oft muss ich malnehmen, bis 0,1 herauskommt? Bei einfachen Zahlen siehst du es sofort: log₂(8) = 3, weil 2 · 2 · 2 = 8. Bei 0,1 und 0,8 kommt eine krumme Zahl heraus, weil zehnmal zu wenig und elfmal zu viel ist.\n\n**Warum darf man log c durch log b teilen?** Stell dir vor, du schreibst alle Zahlen als Zehnerpotenzen. 0,8 ist 10 hoch −0,0969. Jeder Meter zählt also −0,0969 zum Zehnerexponenten dazu. Gesucht ist der Exponent −1, denn 0,1 ist 10 hoch −1. Wie oft passt −0,0969 in −1? Etwa 10,3-mal. Genau das ist die Division.\n\n**Aus Malnehmen wird Zusammenzählen:** Zwei gleich lange Strecken nacheinander bedeuten zweimal denselben Faktor. 3,1 m halbieren das Licht, weitere 3,1 m halbieren es noch einmal. So erklärt sich auch die zweite Vorhersage: 10,3 m geben ein Zehntel, 20,6 m ein Zehntel vom Zehntel, also 1 %.\n\n**Ein Vergleich:** Falte ein Blatt Papier. Nach jedem Falten ist es doppelt so dick. Die Frage „Wie dick nach 5-mal Falten?“ beantwortet die Potenz: 32 Lagen. Die Frage „Wie oft muss ich falten, bis es 32 Lagen sind?“ beantwortet der Logarithmus: 5.\n\n**Hängt die Halbierungstiefe davon ab, wo man startet?** Nein. Miss von der Oberfläche aus: Nach 3,1 m ist die Hälfte da. Miss von 5 m Tiefe aus: Nach weiteren 3,1 m ist die Hälfte von dem da, was in 5 m Tiefe war. Der Grund steht in der Potenzregel: 0,8 hoch (5 + 3,1) ist 0,8 hoch 5 mal 0,8 hoch 3,1. Der zweite Faktor ist immer ungefähr 0,5. Genauso arbeitet man mit der Halbwertszeit eines radioaktiven Stoffes.\n\n**Warum ist das Ergebnis meist keine ganze Zahl?** Potenzen mit ganzen Exponenten springen: 0,8¹⁰ ist etwa 0,107, 0,8¹¹ etwa 0,086. Die 0,1 liegt dazwischen. Exponenten wie 10,3 füllen die Lücken. Im Labor hat das der Schieberegler gemacht, denn die Taucherin kann ja auch 10,3 m tief sein.\n\n**Probe nicht vergessen:** Setze das Ergebnis ein. 0,8 hoch 10,3 ergibt etwa 0,1004. Das passt, der kleine Rest kommt vom Runden.',
    zh: '**光为什么这样减弱？** 每层水都吸收到达它上面的光的固定比例。第一层从 100 中拿走 20，剩 80。第二层又拿走 20 %，但那是 80 的 20 %，只有 16，剩 64。损失越来越小；按这个公式，永远不会完全变黑。\n\n**对数问的是什么？** 它把问题反过来。乘方问：0.8 自乘十次得多少？对数问：要乘多少次才得到 0.1？数字简单时一眼就能看出：log₂(8) = 3，因为 2 · 2 · 2 = 8。对 0.1 和 0.8 得到的不是整数，因为十次太少，十一次又太多。\n\n**为什么可以用 log c 除以 log b？** 设想把所有的数都写成 10 的乘方。0.8 是 10 的 −0.0969 次方。所以每一米都给 10 的指数加上 −0.0969。目标指数是 −1，因为 0.1 是 10 的 −1 次方。−1 里面有几个 −0.0969？大约 10.3 个。这正是除法。\n\n**乘法变成加法：** 连续两段同样长的路，就是乘两次同样的倍数。3.1 m 使光减半，再 3.1 m 又减半。这也解释了第二个预测：10.3 m 剩十分之一，20.6 m 剩十分之一的十分之一，也就是 1 %。\n\n**打个比方：** 对折一张纸，每折一次厚度加倍。“折 5 次有多厚？”由乘方回答：32 层。“要折几次才有 32 层？”由对数回答：5。\n\n**减半深度与起点有关吗？** 无关。从水面量起：3.1 m 后剩一半。从 5 m 深处量起：再下 3.1 m，剩下 5 m 处光强的一半。原因在乘方的规则里：0.8 的 (5 + 3.1) 次方，等于 0.8 的 5 次方乘 0.8 的 3.1 次方。第二个因子总是约等于 0.5。放射性物质的半衰期也是同样的道理。\n\n**为什么结果多半不是整数？** 整数次的乘方是跳着走的：0.8¹⁰ 约为 0.107，0.8¹¹ 约为 0.086，0.1 就在两者之间。像 10.3 这样的指数填补了空隙。实验里靠滑块做到这一点，因为潜水员当然可以停在 10.3 m 深处。\n\n**别忘了检验：** 把结果代进去。0.8 的 10.3 次方约为 0.1004。对得上，那一点误差来自四舍五入。',
    en: '**Why does the light decrease like this?** Every layer of water swallows a fixed share of what arrives at its top. The first layer takes 20 out of 100, leaving 80. The second takes 20 % again, but of 80, so only 16. That leaves 64. The losses get smaller and smaller, and according to this formula it never becomes completely dark.\n\n**What does the logarithm ask?** It asks the question from the other end. The power asks: what is 0.8 multiplied by itself ten times? The logarithm asks: how often must I multiply until 0.1 comes out? With simple numbers you see it at once: log₂(8) = 3, because 2 · 2 · 2 = 8. For 0.1 and 0.8 the result is not a whole number, because ten times is too few and eleven times too many.\n\n**Why may you divide log c by log b?** Imagine writing all numbers as powers of ten. 0.8 is 10 to the −0.0969. So every metre adds −0.0969 to the exponent of ten. The exponent you want is −1, because 0.1 is 10 to the −1. How often does −0.0969 fit into −1? About 10.3 times. That is exactly the division.\n\n**Multiplying becomes adding:** two equal distances one after the other mean the same factor twice. 3.1 m halve the light, another 3.1 m halve it again. This also explains the second prediction: 10.3 m give a tenth, 20.6 m a tenth of a tenth, that is 1 %.\n\n**A comparison:** fold a sheet of paper. After every fold it is twice as thick. The question "How thick after 5 folds?" is answered by the power: 32 layers. The question "How often must I fold until there are 32 layers?" is answered by the logarithm: 5.\n\n**Does the halving depth depend on where you start?** No. Measure from the surface: after 3.1 m half is left. Measure from a depth of 5 m: after another 3.1 m half of what was there at 5 m is left. The reason lies in the rule for powers: 0.8 to the (5 + 3.1) is 0.8 to the 5 times 0.8 to the 3.1. The second factor is always about 0.5. The half-life of a radioactive substance works in the same way.\n\n**Why is the result usually not a whole number?** Powers with whole exponents jump: 0.8¹⁰ is about 0.107, 0.8¹¹ about 0.086. The 0.1 lies between them. Exponents like 10.3 fill the gaps. In the lab the slider did this, because of course the diver can be at a depth of 10.3 m.\n\n**Do not forget to check:** put the result in. 0.8 to the 10.3 gives about 0.1004. That fits, the small remainder comes from rounding.'
  },
  formula: {
    intro: { de: 'Der Logarithmus und die Lösung der Exponentialgleichung:', zh: '对数与指数方程的解：', en: 'The logarithm and the solution of the exponential equation:' },
    eq: 'bˣ = c   ⇔   x = log_b(c) = log c / log b',
    read: { de: 'x ist der Logarithmus von c zur Basis b.', zh: 'x 是以 b 为底 c 的对数。', en: 'x is the logarithm of c to the base b.' },
    symbols: [
      ['b', { de: 'Basis, größer als 0 und nicht 1', zh: '底数，大于 0 且不等于 1', en: 'base, greater than 0 and not 1' }],
      ['c', { de: 'der erreichte Wert, größer als 0', zh: '达到的值，大于 0', en: 'the value reached, greater than 0' }],
      ['x', { de: 'der gesuchte Exponent', zh: '要求的指数', en: 'the exponent wanted' }],
      ['log', { de: 'Logarithmus zur Basis 10 (Taste auf dem Rechner)', zh: '以 10 为底的对数（计算器按键）', en: 'logarithm to base 10 (key on the calculator)' }]
    ],
    example: {
      de: 'Auf einem Konto liegen 1000 €. Es gibt 3 % Zinsen im Jahr. Wann sind es 1500 €?\n\n1. Ansatz: 1000 · 1,03ˣ = 1500.\n\n2. Durch 1000 teilen: 1,03ˣ = 1,5.\n\n3. x = log 1,5 / log 1,03 = 0,1761 / 0,01284 ≈ **13,7**.\n\n4. Nach 13 Jahren reicht es noch nicht (1468,53 €), nach 14 Jahren schon (1512,59 €).',
      zh: '账户里有 1000 €，年利率 3 %。什么时候达到 1500 €？\n\n1. 列方程：1000 · 1.03ˣ = 1500。\n\n2. 除以 1000：1.03ˣ = 1.5。\n\n3. x = log 1.5 / log 1.03 = 0.1761 / 0.01284 ≈ **13.7**。\n\n4. 13 年后还不够（1468.53 €），14 年后就够了（1512.59 €）。',
      en: 'There are €1000 in an account. The interest is 3 % per year. When will there be €1500?\n\n1. Set up: 1000 · 1.03ˣ = 1500.\n\n2. Divide by 1000: 1.03ˣ = 1.5.\n\n3. x = log 1.5 / log 1.03 = 0.1761 / 0.01284 ≈ **13.7**.\n\n4. After 13 years it is not yet enough (€1468.53), after 14 years it is (€1512.59).'
    },
    deeper: {
      de: 'Für Logarithmen gelten drei Regeln, die man an den Potenzen ablesen kann: log(u · v) = log u + log v, log(u / v) = log u − log v und log(uⁿ) = n · log u. Die dritte Regel ist es, die x aus dem Exponenten holt: Aus bˣ = c wird x · log b = log c. Welche Basis man benutzt, ist dabei gleichgültig, solange oben und unten dieselbe steht. Es gibt auch Logarithmen von Zahlen unter 1, sie sind bei einer Basis über 1 negativ. Von 0 oder von negativen Zahlen gibt es keinen, denn bˣ ist immer positiv.\n\nIst die Basis die Zahl e, heißt der Logarithmus [[nat_logarithmus|natürlicher Logarithmus]] und wird ln geschrieben. Auch damit ist x = ln c / ln b.',
      zh: '对数有三条规则，都可以从乘方看出：log(u · v) = log u + log v，log(u / v) = log u − log v，log(uⁿ) = n · log u。正是第三条规则把 x 从指数上取下来：bˣ = c 变成 x · log b = log c。用哪个底数都可以，只要分子和分母用同一个。小于 1 的数也有对数，底数大于 1 时它是负的。0 和负数没有对数，因为 bˣ 总是正的。\n\n底数是 e 时，叫[[nat_logarithmus]]，写作 ln。用它同样有 x = ln c / ln b。',
      en: 'Logarithms obey three rules that can be read off from powers: log(u · v) = log u + log v, log(u / v) = log u − log v and log(uⁿ) = n · log u. It is the third rule that brings x down from the exponent: bˣ = c becomes x · log b = log c. It does not matter which base you use, as long as it is the same above and below. Numbers below 1 have logarithms too; for a base above 1 they are negative. There is none for 0 or for negative numbers, because bˣ is always positive.\n\nIf the base is the number e, the logarithm is called the [[nat_logarithmus|natural logarithm]] and written ln. With it, too, x = ln c / ln b.'
    }
  },
  mistakes: [
    {
      claim: { de: '„0,8ˣ = 0,1 löst man mit 0,1 : 0,8.“', zh: '“0.8ˣ = 0.1 用 0.1 ÷ 0.8 来解。”', en: '"You solve 0.8ˣ = 0.1 by 0.1 ÷ 0.8."' },
      fix: {
        de: 'Teilen löst 0,8 · x = 0,1. Steht x im Exponenten, brauchst du den Logarithmus.',
        zh: '除法解的是 0.8 · x = 0.1。x 在指数上时要用对数。',
        en: 'Division solves 0.8 · x = 0.1. If x is in the exponent, you need the logarithm.'
      }
    },
    {
      claim: { de: '„log c / log b ist dasselbe wie log(c / b).“', zh: '“log c / log b 就是 log(c / b)。”', en: '"log c / log b is the same as log(c / b)."' },
      fix: {
        de: 'log(c / b) = log c − log b. Beim Rechner also zwei Logarithmen einzeln berechnen und dann teilen.',
        zh: 'log(c / b) = log c − log b。所以在计算器上要分别算两个对数，再相除。',
        en: 'log(c / b) = log c − log b. So on the calculator work out the two logarithms separately and then divide.'
      }
    },
    {
      claim: {
        de: '„Wenn nach 10,3 m noch 10 % da sind, ist nach 11,4 m alles weg.“',
        zh: '“10.3 m 处还剩 10 %，那么 11.4 m 处就全没了。”',
        en: '"If 10 % is left after 10.3 m, everything is gone after 11.4 m."'
      },
      fix: {
        de: 'Es wird nicht jedes Mal gleich viel weggenommen, sondern der gleiche Anteil. In 11,4 m Tiefe sind es noch rund 8 %.',
        zh: '每次减少的不是同样多的量，而是同样的比例。11.4 m 处还剩约 8 %。',
        en: 'It is not the same amount that is taken away each time but the same share. At 11.4 m about 8 % is still left.'
      }
    },
    {
      claim: { de: '„Ein Logarithmus kann nicht negativ sein.“', zh: '“对数不可能是负数。”', en: '"A logarithm cannot be negative."' },
      fix: {
        de: 'Doch: log₁₀(0,01) = −2. Nur die Zahl, von der man ihn nimmt, muss positiv sein.',
        zh: '可以：log₁₀(0.01) = −2。只是被取对数的数必须为正。',
        en: 'It can: log₁₀(0.01) = −2. Only the number you take it of must be positive.'
      }
    }
  ],
  life: {
    de: 'Logarithmen stecken in vielen Skalen. Der pH-Wert gibt den Zehnerexponenten der Säurestärke an: Eine Stufe weniger heißt zehnmal so viele Säureteilchen. Bei der Lautstärke bedeuten 10 Dezibel mehr die zehnfache Schallleistung. Auch die Stärke von Erdbeben wird so gemessen. Solche Skalen machen riesige Zahlenbereiche handlich.\n\nForscher bestimmen mit dem Logarithmus das Alter alter Knochen. Sie messen, welcher Anteil des radioaktiven Kohlenstoffs noch da ist, und rechnen daraus den Exponenten und damit die Zeit aus. Mit derselben Rechnung findet man, wann ein Medikament im Blut unter eine bestimmte Menge gesunken ist.\n\nFür Taucher ist das Licht wirklich wichtig. Meeresforscher beschreiben mit derselben Formel, bis zu welcher Tiefe Algen leben können. Als Grenze gilt oft die Tiefe, in der noch 1 % des Oberflächenlichts ankommt. In sehr klarem Meerwasser liegt sie bei 100 m und mehr, in trüben Flüssen bei wenigen Metern. Unser klares Wasser im Labor war also noch recht trüb im Vergleich zum offenen Ozean.\n\nIn der nächsten Lektion **Hyperbel und Asymptote: die Klassenfahrt** triffst du eine andere Kurve, die einer Geraden immer näher kommt und sie nie erreicht.',
    zh: '许多标度里都有对数。pH 值给出酸性强度中 10 的指数：低一级，酸性粒子就多到十倍。声音每增加 10 分贝，声功率就是十倍。地震的强度也是这样度量的。这样的标度能把极大的数值范围变得好用。\n\n研究人员用对数确定古代骨头的年代。他们测出放射性碳还剩下多大比例，由此算出指数，也就得到时间。用同样的计算还可以知道，血液里的药物什么时候降到某个量以下。\n\n对潜水来说，光确实很重要。海洋学家用同样的公式描述藻类能生活到多深。常用的界限是还能得到水面光 1 % 的深度。在非常清澈的海水里，它在 100 m 甚至更深；在浑浊的河里只有几米。所以和大洋相比，实验里的“清水”其实还相当浑。\n\n在下一课**双曲线与渐近线：班级旅行**中，你会遇到另一条曲线，它越来越接近一条直线，却永远到不了。',
    en: 'Logarithms are found in many scales. The pH value gives the exponent of ten for the strength of an acid: one step less means ten times as many acid particles. For sound, 10 decibels more mean ten times the sound power. The strength of earthquakes is measured in this way too. Such scales make huge ranges of numbers easy to handle.\n\nResearchers use the logarithm to find the age of old bones. They measure what share of the radioactive carbon is still there and work out the exponent and so the time. The same calculation tells you when a medicine in the blood has fallen below a certain amount.\n\nFor divers light really matters. Marine scientists use the same formula to describe down to what depth algae can live. The limit is often taken as the depth that still receives 1 % of the light at the surface. In very clear sea water it lies at 100 m and more, in murky rivers at a few metres. So our clear water in the lab was still rather murky compared with the open ocean.\n\nIn the next lesson, **Hyperbola and asymptote: the school trip**, you meet another curve that comes closer and closer to a straight line and never reaches it.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Bakterienzahl verdoppelt sich jede Stunde. Wann ist sie 64-mal so groß?',
        zh: '细菌数量每小时加倍。多久以后变成 64 倍？',
        en: 'A number of bacteria doubles every hour. When is it 64 times as large?'
      },
      options: [
        { de: 'nach 6 Stunden', zh: '6 小时后', en: 'after 6 hours' },
        { de: 'nach 32 Stunden', zh: '32 小时后', en: 'after 32 hours' },
        { de: 'nach 8 Stunden', zh: '8 小时后', en: 'after 8 hours' }
      ],
      answer: 0,
      explain: { de: 'log₂(64) = 6, denn 2⁶ = 64.', zh: 'log₂(64) = 6，因为 2⁶ = 64。', en: 'log₂(64) = 6, because 2⁶ = 64.' }
    },
    {
      q: { de: 'Zwischen welchen ganzen Zahlen liegt log₁₀(500)?', zh: 'log₁₀(500) 在哪两个整数之间？', en: 'Between which whole numbers does log₁₀(500) lie?' },
      options: [{ de: '2 und 3', zh: '2 和 3', en: '2 and 3' }, { de: '4 und 5', zh: '4 和 5', en: '4 and 5' }, { de: '49 und 51', zh: '49 和 51', en: '49 and 51' }],
      answer: 0,
      explain: { de: '10² = 100 ist zu klein, 10³ = 1000 zu groß.', zh: '10² = 100 太小，10³ = 1000 太大。', en: '10² = 100 is too small, 10³ = 1000 too large.' }
    },
    {
      q: {
        de: 'In einem See bleibt nach 5 m die Hälfte des Lichts. Nach wie vielen Metern ist es ein Achtel?',
        zh: '在一个湖里，5 m 后光剩一半。多少米后剩八分之一？',
        en: 'In a lake half of the light is left after 5 m. After how many metres is it one eighth?'
      },
      options: [{ de: '20 m', zh: '20 m', en: '20 m' }, { de: '15 m', zh: '15 m', en: '15 m' }, { de: '40 m', zh: '40 m', en: '40 m' }],
      answer: 1,
      explain: { de: 'Ein Achtel ist dreimal halbiert: 3 · 5 m = 15 m.', zh: '八分之一是减半三次：3 · 5 m = 15 m。', en: 'One eighth means halved three times: 3 · 5 m = 15 m.' }
    }
  ],
  ledger: [
    { v: 51.2, calc: () => 100 * 0.8 ** 3, note: '' },
    { v: 26.2, calc: () => 100 * 0.8 ** 6, note: '' },
    { v: 13.4, calc: () => 100 * 0.8 ** 9, note: '' },
    { v: 12.5, calc: () => 100 * 0.5 ** 3, note: '' },
    { v: 1.6, calc: () => 100 * 0.5 ** 6, note: '' },
    { v: 0.2, calc: () => 100 * 0.5 ** 9, note: '' },
    { v: 10.3, calc: () => Math.log(0.1) / Math.log(0.8), note: '' },
    { v: 3.3, calc: () => Math.log(0.1) / Math.log(0.5), note: '' },
    { v: 3.1, calc: () => Math.log(0.5) / Math.log(0.8), note: '' },
    { v: 20.6, calc: () => Math.log(0.01) / Math.log(0.8), note: '' },
    { v: -0.0969, calc: () => Math.log10(0.8), note: '' },
    { v: 0.1761, calc: () => Math.log10(1.5), note: '' },
    { v: 0.01284, calc: () => Math.log10(1.03), note: '' },
    { v: 13.7, calc: () => Math.log(1.5) / Math.log(1.03), note: '' },
    { v: 1468.53, calc: () => 1000 * 1.03 ** 13, note: '' },
    { v: 1512.59, calc: () => 1000 * 1.03 ** 14, note: '' },
    { v: 8, calc: () => 100 * 0.8 ** 11.4, note: 'rounded' },
    { v: 64, calc: () => 80 * 0.8, note: '' },
    { v: 16, calc: () => 80 * 0.2, note: '' },
    { v: 15, calc: () => 15, note: '' },
    { v: 32, calc: () => 2 ** 5, note: '' },
    { v: 11.4, calc: () => 11.4, note: 'given' },
    { v: 1.5, calc: () => 1500 / 1000, note: '' },
    { v: 1.03, calc: () => 1.03, note: '' },
    { v: 0.8, calc: () => 0.8, note: '' },
    { v: 0.5, calc: () => 0.5, note: '' },
    { v: 0.1, calc: () => 0.1, note: '' },
    { v: 0.01, calc: () => 0.01, note: '' }
  ]
});
