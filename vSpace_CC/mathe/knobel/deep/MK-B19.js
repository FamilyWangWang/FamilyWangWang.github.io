/* MK-B19 · Wissen: Falten als genaue Geometrie */
Lab.deep({
  id: 'MK-B19',
  lead: {
    de: 'Papier kann mehr als ein ungenaues Geodreieck: Jeder Knick ist eine Spiegelachse. Damit lassen sich Winkel herstellen und sogar beweisen.',
    zh: '纸比不准的量角器更厉害：每道折痕都是一条对称轴。用它可以做出角，甚至可以证明。',
    en: 'Paper can do more than an inaccurate protractor: every crease is a mirror axis. With it angles can be made and even proved.'
  },
  seen: {
    de: '<table><tr><th>Faltung im Streifen</th><th>Start 80°</th><th>Start 30°</th></tr><tr><td>1</td><td>50°</td><td>75°</td></tr><tr><td>2</td><td>65°</td><td>52,5°</td></tr><tr><td>3</td><td>57,5°</td><td>63,75°</td></tr><tr><td>6</td><td>60,3125°</td><td>59,53°</td></tr></table>',
    zh: '<table><tr><th>纸带上的折叠次数</th><th>从 80° 开始</th><th>从 30° 开始</th></tr><tr><td>1</td><td>50°</td><td>75°</td></tr><tr><td>2</td><td>65°</td><td>52.5°</td></tr><tr><td>3</td><td>57.5°</td><td>63.75°</td></tr><tr><td>6</td><td>60.3125°</td><td>59.53°</td></tr></table>',
    en: '<table><tr><th>fold in the strip</th><th>start 80°</th><th>start 30°</th></tr><tr><td>1</td><td>50°</td><td>75°</td></tr><tr><td>2</td><td>65°</td><td>52.5°</td></tr><tr><td>3</td><td>57.5°</td><td>63.75°</td></tr><tr><td>6</td><td>60.3125°</td><td>59.53°</td></tr></table>'
  },
  why: {
    de: '**Warum ist ein Knick eine Spiegelachse?** Beim Umklappen dreht sich der eine Teil des Blattes um den Knick, bis er flach auf dem anderen liegt. Jeder Punkt landet auf der anderen Seite, gleich weit vom Knick entfernt und genau gegenüber. Das ist die Beschreibung einer Spiegelung. Papier dehnt sich dabei nicht, deshalb bleiben alle Längen und Winkel erhalten.\n\n**Warum halbiert der Knick Winkel?** Geht der Knick durch A und landet B auf B′, dann liegen AB und AB′ spiegelbildlich zum Knick. Beide bilden mit ihm denselben Winkel. So halbiert man jeden Winkel: Man faltet seinen einen Schenkel auf den anderen.\n\n**Warum liefert die Mittellinie 60°?** Die Mittellinie entsteht, wenn A auf B gefaltet wird. Sie ist also selbst ein Knick, und jeder Punkt auf ihr ist von A und B gleich weit entfernt. Landet B nun auf der Mittellinie in B′, so gilt B′A = B′B. Durch den zweiten Knick gilt auch AB′ = AB. Alle drei Strecken sind gleich lang, das Dreieck ist gleichseitig, und jeder Winkel ist 60°.\n\n**Gibt es nur eine passende Lage?** B läuft beim Ändern des Knicks auf einem Kreisbogen um A, von der rechten unteren Ecke bis zur linken oberen. Dabei rückt B immer weiter nach links. Die Mittellinie wird also genau einmal getroffen.\n\n**Warum kommt der Streifen von selbst auf 60°?** Ein Knick bildet mit der einen Kante den Winkel a. Am selben Punkt bleiben an der Kante 180° − a übrig. Der nächste Knick halbiert diesen Rest. Zur anderen Kante hin taucht der neue Winkel als Wechselwinkel wieder auf, denn die Kanten sind parallel. So beginnt dort dasselbe Spiel.\n\n**Warum wird der Fehler halbiert?** Schreibe a = 60° + e. Der Rest ist 120° − e, die Hälfte 60° − e/2. Aus dem Fehler e wird also −e/2. War der Winkel zu groß, ist der nächste zu klein, aber nur halb so stark. Der Winkel 60° selbst bleibt unverändert, denn 180° − 60° ist 120° und die Hälfte davon 60°. Man nennt ihn einen **Fixpunkt** der Rechnung.\n\n**Musterlösung: Wie oft muss man falten?** „Der erste Winkel a ist unbekannt, sicher ist nur, dass er zwischen 0° und 180° liegt. Wie viele Faltungen garantieren einen Fehler unter 1°? Der Anfangsfehler ist kleiner als 120°. Nach n Faltungen ist er kleiner als 120° : 2ⁿ. Für n = 6 ist das 1,875°, für n = 7 aber 0,9375°. Also reichen sieben Faltungen bei jedem Start.“\n\nDer Trick, statt des Winkels seinen **Abstand vom Ziel** zu betrachten, hilft auch bei vielen Zahlenfolgen.',
    zh: '**为什么折痕是对称轴？** 翻折时，纸的一部分绕折痕转动，直到平贴在另一部分上。每个点落到另一侧，离折痕一样远，而且正对着原来的位置。这正是反射的描述。纸不会伸长，所以所有长度和角度都不变。\n\n**为什么折痕平分角？** 折痕经过 A，B 落到 B′，那么 AB 与 AB′ 关于折痕对称，与折痕成相同的角。平分任何角都这样做：把角的一条边折到另一条边上。\n\n**为什么中线能给出 60°？** 把 A 折到 B 上就得到中线。所以它本身也是折痕，上面每一点到 A 和 B 的距离相等。当 B 落到中线上的 B′ 时，B′A = B′B。由第二道折痕又有 AB′ = AB。三条线段一样长，三角形是等边的，每个角都是 60°。\n\n**合适的位置只有一个吗？** 改变折痕时，B 沿以 A 为圆心的圆弧，从右下角走到左上角，而且一直向左移。所以它恰好碰到中线一次。\n\n**为什么纸带会自动趋近 60°？** 一道折痕与一条边成角 a。在同一点，沿边还剩 180° − a。下一道折痕把它平分。因为两边平行，新的角作为内错角出现在另一条边上，于是在那边重复同样的过程。\n\n**为什么误差减半？** 写 a = 60° + e。剩下的是 120° − e，一半是 60° − e/2。误差 e 变成 −e/2。角偏大，下一个就偏小，但只偏一半。60° 自身不变，因为 180° − 60° = 120°，它的一半是 60°。这叫做这个计算的**不动点**。\n\n**标准解答：要折多少次？** “第一个角 a 未知，只知道在 0° 与 180° 之间。折多少次能保证误差小于 1°？开始的误差小于 120°，折 n 次后小于 120° ÷ 2ⁿ。n = 6 时是 1.875°，n = 7 时是 0.9375°。所以不论怎样开始，折七次就够了。”\n\n不看角本身，而看它**与目标的差距**，这个窍门对许多数列也有用。',
    en: '**Why is a crease a mirror axis?** When folding over, one part of the sheet turns about the crease until it lies flat on the other. Every point lands on the other side, equally far from the crease and exactly opposite. That is the description of a reflection. Paper does not stretch in this, so all lengths and angles are preserved.\n\n**Why does the crease bisect angles?** If the crease passes through A and B lands on B′, then AB and AB′ are mirror images in the crease. Both make the same angle with it. This is how you halve any angle: you fold one of its arms onto the other.\n\n**Why does the middle line give 60°?** The middle line arises when A is folded onto B. So it is a crease itself, and every point on it is equally far from A and B. If B now lands on the middle line in B′, then B′A = B′B. By the second crease AB′ = AB as well. All three segments are equally long, the triangle is equilateral, and each angle is 60°.\n\n**Is there only one suitable position?** When the crease is changed, B runs along an arc around A, from the lower right corner to the upper left one. In doing so B always moves further to the left. So the middle line is met exactly once.\n\n**Why does the strip get to 60° by itself?** A crease makes the angle a with one edge. At the same point 180° − a is left along the edge. The next crease halves this rest. At the other edge the new angle appears again as an alternate angle, because the edges are parallel. So the same game begins there.\n\n**Why is the error halved?** Write a = 60° + e. The rest is 120° − e, half of it 60° − e/2. So the error e becomes −e/2. If the angle was too large, the next one is too small, but only half as much. The angle 60° itself stays unchanged, because 180° − 60° is 120° and half of that is 60°. It is called a **fixed point** of the calculation.\n\n**Model solution: how often must you fold?** “The first angle a is unknown, it is only certain that it lies between 0° and 180°. How many folds guarantee an error below 1°? The initial error is smaller than 120°. After n folds it is smaller than 120° : 2ⁿ. For n = 6 this is 1.875°, but for n = 7 it is 0.9375°. So seven folds are enough for every start.”\n\nThe trick of looking at the **distance from the target** instead of the angle helps with many sequences of numbers too.'
  },
  formula: {
    intro: { de: 'Im Papierstreifen gilt für den nächsten Winkel:', zh: '纸带上下一个角为：', en: 'In the strip of paper the next angle is:' },
    eq: 'a′ = (180° − a)/2',
    read: { de: 'Nimm den Rest bis 180° und halbiere ihn.', zh: '取到 180° 的剩余部分，再平分。', en: 'Take the rest up to 180° and halve it.' },
    symbols: [
      ['a', { de: 'letzter Winkel zwischen Knick und Kante', zh: '上一道折痕与纸边的角', en: 'last angle between crease and edge' }],
      ['a′', { de: 'nächster Winkel', zh: '下一个角', en: 'next angle' }]
    ],
    example: {
      de: 'a = 70°: a′ = 110° : 2 = 55°. Der Fehler +10° wird zu −5°.',
      zh: 'a = 70°：a′ = 110° ÷ 2 = 55°。误差 +10° 变成 −5°。',
      en: 'a = 70°: a′ = 110° : 2 = 55°. The error +10° becomes −5°.'
    },
    deeper: {
      de: 'Andere Faltregeln haben andere Fixpunkte. Halbiert man den Rest an jeder Kante **zweimal**, so gilt a′ = (180° − a)/4. Der Winkel bleibt gleich bei 36°, und der Fehler wird jedes Mal sogar geviertelt. 36° ist der Spitzenwinkel des regelmäßigen Fünfecksterns.',
      zh: '别的折法有别的不动点。如果在每条边上把剩余的角平分**两次**，就有 a′ = (180° − a)/4。角在 36° 时保持不变，误差每次甚至缩小到四分之一。36° 正是正五角星的尖角。',
      en: 'Other folding rules have other fixed points. If you halve the rest **twice** at each edge, then a′ = (180° − a)/4. The angle stays the same at 36°, and the error is even quartered each time. 36° is the angle at the tips of the regular five-pointed star.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Gefaltete Winkel sind nur ungefähr richtig.“', zh: '“折出来的角只是大概正确。”', en: '“Folded angles are only roughly right.”' },
      fix: {
        de: 'Die Ecke auf der Mittellinie ergibt in der Theorie **genau** 60°. Ungenau sind nur Papier und Finger. Der Streifen dagegen nähert sich 60° nur an.',
        zh: '角落到中线上，理论上**正好**是 60°，不准的只是纸和手指。而纸带只是不断接近 60°。',
        en: 'The corner on the middle line gives **exactly** 60° in theory. Only paper and fingers are inaccurate. The strip, on the other hand, only approaches 60°.'
      }
    },
    {
      claim: { de: '„Bei einem schlechten Start muss man neu anfangen.“', zh: '“开头折得不好就得重来。”', en: '“With a bad start you have to begin again.”' },
      fix: {
        de: 'Der Fehler halbiert sich immer. Eine Faltung mehr gleicht einen doppelt so großen Anfangsfehler aus.',
        zh: '误差总会减半。多折一次，就能弥补两倍大的初始误差。',
        en: 'The error always halves. One more fold makes up for an initial error twice as large.'
      }
    },
    {
      claim: { de: '„Der Knick bildet selbst 60° mit der Kante.“', zh: '“折痕本身与底边成 60°。”', en: '“The crease itself makes 60° with the edge.”' },
      fix: {
        de: 'Der Knick durch A bildet 30°. Erst die umgeklappte Kante AB′ steht unter 60°.',
        zh: '经过 A 的折痕成 30°，翻过去的边 AB′ 才成 60°。',
        en: 'The crease through A makes 30°. Only the folded edge AB′ makes 60°.'
      }
    }
  ],
  life: {
    de: '**Origami und Technik:** Sonnensegel von Raumsonden und Airbags werden nach berechneten Faltmustern zusammengelegt. Auch dort bleiben alle Längen im Material erhalten.\n\n**Zum Ausprobieren:** Nimm einen langen Papierstreifen, etwa 3 cm breit. Falte nach der Regel aus der Lektion zehnmal. Schneide die ersten Dreiecke ab. Die übrigen sehen gleichseitig aus. Miss mit dem Lineal nach.\n\n**Aufgabe zum Weiterdenken:** Jemand teilt den Rest 180° − a nicht in zwei, sondern genau in **drei** gleiche Teile und macht mit einem davon weiter. Welcher Winkel bleibt bei dieser Regel unverändert? Und was wird aus dem Fehler?',
    zh: '**折纸与技术：** 航天器的太阳帆和安全气囊都按计算好的折痕收纳。材料中的长度同样保持不变。\n\n**动手试试：** 取一条约 3 厘米宽的长纸带，按课上的规则折十次。剪掉开头几个三角形，其余的看起来就是等边的。用尺子量一量。\n\n**思考题：** 有人不是把剩余的 180° − a 平分为两份，而是正好分成**三**等份，用其中一份继续。在这个规则下，哪个角保持不变？误差又会怎样？',
    en: '**Origami and technology:** solar sails of space probes and airbags are packed by calculated folding patterns. There too all lengths in the material are preserved.\n\n**Try it out:** take a long strip of paper, about 3 cm wide. Fold ten times by the rule from the lesson. Cut off the first triangles. The others look equilateral. Check with a ruler.\n\n**A problem to think about:** somebody divides the rest 180° − a not into two but into exactly **three** equal parts and goes on with one of them. Which angle stays unchanged under this rule? And what happens to the error?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Winkel im Streifen ist 44°. Wie groß ist der übernächste (nach zwei Faltungen)?',
        zh: '纸带上一个角是 44°。再折两次之后的角是多少？',
        en: 'An angle in the strip is 44°. How large is the one after next (after two folds)?'
      },
      options: [{ de: '68°', zh: '68°', en: '68°' }, { de: '56°', zh: '56°', en: '56°' }, { de: '52°', zh: '52°', en: '52°' }],
      answer: 1,
      explain: {
        de: '44° → 68° → 56°. Der Fehler −16° wird zu +8° und dann zu −4°.',
        zh: '44° → 68° → 56°。误差 −16° 变 +8° 再变 −4°。',
        en: '44° → 68° → 56°. The error −16° becomes +8° and then −4°.'
      }
    },
    {
      q: {
        de: 'Der Anfangsfehler ist 32°. Nach wie vielen Faltungen ist er erstmals **kleiner** als 1°?',
        zh: '初始误差是 32°。折几次后误差第一次**小于** 1°？',
        en: 'The initial error is 32°. After how many folds is it **smaller** than 1° for the first time?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
      answer: 2,
      explain: { de: 'Nach 5 Faltungen ist er genau 1°, nach 6 dann 0,5°.', zh: '折 5 次后正好 1°，折 6 次后 0.5°。', en: 'After 5 folds it is exactly 1°, after 6 it is 0.5°.' }
    },
    {
      q: {
        de: 'Man faltet ein Blatt so, dass Punkt P auf Punkt Q landet. Was ist der Knick?',
        zh: '折纸使点 P 落在点 Q 上。折痕是什么？',
        en: 'A sheet is folded so that point P lands on point Q. What is the crease?'
      },
      options: [
        { de: 'die Mittelsenkrechte von PQ', zh: 'PQ 的垂直平分线', en: 'the perpendicular bisector of PQ' },
        { de: 'die Gerade durch P und Q', zh: '经过 P、Q 的直线', en: 'the line through P and Q' },
        { de: 'eine Parallele zu PQ', zh: 'PQ 的平行线', en: 'a parallel to PQ' }
      ],
      answer: 0,
      explain: { de: 'Alle Punkte des Knicks sind von P und Q gleich weit entfernt.', zh: '折痕上所有点到 P 和 Q 的距离相等。', en: 'All points of the crease are equally far from P and Q.' }
    }
  ],
  ledger: [
    { v: 60.3125, calc: () => 60 + 20 / 64, note: '' },
    { v: 59.53, calc: () => 60 - 30 / 64, note: '' },
    { v: 63.75, calc: () => 60 + 30 / 8, note: '' },
    { v: 57.5, calc: () => 60 - 20 / 8, note: '' },
    { v: 1.875, calc: () => 120 / 64, note: '' },
    { v: 0.9375, calc: () => 120 / 128, note: '' },
    { v: 36, calc: () => (180 - 36) / 4, note: '' },
    { v: 56, calc: () => (180 - (180 - 44) / 2) / 2, note: '' }
  ]
});
