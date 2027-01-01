/* MK-B17 · Wissen: Ein Kästchen, das es nicht gibt */
Lab.deep({
  id: 'MK-B17',
  lead: {
    de: 'Aus 64 werden scheinbar 65 Kästchen. Der Fehler ist so klein, dass man ihn in der Zeichnung nicht sieht, und gerade deshalb ist er so lehrreich.',
    zh: '64 格好像变成了 65 格。误差小得在图上看不出来，正因为如此才特别有启发。',
    en: 'Out of 64 squares there seem to come 65. The error is so small that you cannot see it in the drawing, and that is exactly why it is so instructive.'
  },
  seen: {
    de: '<table><tr><th>Quadrat</th><th>Rechteck</th><th>Unterschied</th></tr><tr><td>5 · 5 = 25</td><td>3 · 8 = 24</td><td>1 Kästchen Überlappung</td></tr><tr><td>8 · 8 = 64</td><td>5 · 13 = 65</td><td>1 Kästchen Lücke</td></tr><tr><td>13 · 13 = 169</td><td>8 · 21 = 168</td><td>1 Kästchen Überlappung</td></tr></table>',
    zh: '<table><tr><th>正方形</th><th>长方形</th><th>差别</th></tr><tr><td>5 × 5 = 25</td><td>3 × 8 = 24</td><td>重叠 1 格</td></tr><tr><td>8 × 8 = 64</td><td>5 × 13 = 65</td><td>空出 1 格</td></tr><tr><td>13 × 13 = 169</td><td>8 × 21 = 168</td><td>重叠 1 格</td></tr></table>',
    en: '<table><tr><th>square</th><th>rectangle</th><th>difference</th></tr><tr><td>5 · 5 = 25</td><td>3 · 8 = 24</td><td>overlap of 1 square</td></tr><tr><td>8 · 8 = 64</td><td>5 · 13 = 65</td><td>gap of 1 square</td></tr><tr><td>13 · 13 = 169</td><td>8 · 21 = 168</td><td>overlap of 1 square</td></tr></table>'
  },
  why: {
    de: '**Warum kann sich die Fläche nicht ändern?** Verschieben und Drehen ändert keine Länge und keinen Winkel, also auch keine Fläche. Die vier Teile haben zusammen immer 64 Kästchen. Passt das mit dem Umriss nicht zusammen, dann füllen die Teile den Umriss eben nicht genau aus.\n\n**Wo liegt die Lücke?** An der Diagonale des Rechtecks. Dort stoßen ein Dreieck und ein Trapez aneinander. Das Dreieck steigt auf 8 Kästchen um 3, also mit 3/8 = 0,375. Das Trapez steigt auf 5 Kästchen um 2, also mit 2/5 = 0,4. Die Kante knickt deshalb ein wenig. Die echte Diagonale hätte die Steigung 5/13 ≈ 0,385, genau dazwischen.\n\n**Wie dünn ist der Spalt?** Die Lücke ist ein sehr schmales Parallelogramm, dessen lange Diagonale die Diagonale des Rechtecks ist. Diese ist √(25 + 169) ≈ 13,9 Kästchen lang. Bei einer Fläche von 1 ist der Spalt auch an der dicksten Stelle nur ungefähr 0,14 Kästchen breit. Bei Kästchen von 1 cm wären das 1,4 mm, und zu den Ecken hin läuft er ganz spitz zu. Ein etwas dicker Strich verdeckt ihn.\n\n**Warum gerade 5, 8 und 13?** Diese Zahlen folgen der Fibonacci-Regel: Jede ist die Summe der beiden vorigen. Nenne drei aufeinanderfolgende p, q und p + q. Der Unterschied ist q · q − p · (p + q). Umgeformt ist das q · (q − p) − p · p. Das ist der vorige Unterschied mit umgekehrtem Vorzeichen, denn q − p ist die Fibonacci-Zahl vor p. Am Anfang der Folge steht der Unterschied 1. Also bleibt er immer 1 oder −1, und Lücke und Überlappung wechseln sich ab.\n\n**Gäbe es eine Zerlegung, die genau aufgeht?** Ja, wenn beide Steigungen wirklich gleich wären. Dann müsste das Verhältnis der Teilstrecken der **Goldene Schnitt** sein, ungefähr 1,618. Das ist keine Bruchzahl. Mit ganzen Kästchen klappt es deshalb nie. Die Fibonacci-Brüche 8/5 und 13/8 kommen ihm nur sehr nahe.\n\n**Was heißt das für Beweise?** Eine Zeichnung ist ein Spürhund, kein Zeuge. Sie schlägt vor, wo eine Gerade liegen könnte. Bewiesen wird es mit gleichen Steigungen, mit Winkeln oder mit Flächen.\n\n**Musterlösung: fast auf einer Geraden.** „Liegen A(1|1), B(9|4) und C(22|9) auf einer Geraden? Von A nach B geht es 8 nach rechts und 3 nach oben. Von B nach C geht es 13 nach rechts und 5 nach oben. Die Steigungen sind 3/8 und 5/13. Es ist 3 · 13 = 39, aber 5 · 8 = 40. Die Brüche sind verschieden, also liegen die Punkte nicht auf einer Geraden.“\n\nVerglichen wurde mit ganzen Zahlen, nicht mit gerundeten Dezimalzahlen. So kann kein Rundungsfehler stören.',
    zh: '**为什么面积不会改变？** 平移和旋转不改变长度和角度，也就不改变面积。四块合起来永远是 64 格。如果与外框对不上，那就说明拼块没有正好填满外框。\n\n**缝在哪里？** 在长方形的对角线上。那里一个三角形与一个梯形相接。三角形每 8 格升高 3 格，坡度 3/8 = 0.375。梯形每 5 格升高 2 格，坡度 2/5 = 0.4。所以这条边有一点弯折。真正的对角线坡度是 5/13 ≈ 0.385，正好在两者之间。\n\n**缝有多细？** 空隙是一个非常窄的平行四边形，它的长对角线就是长方形的对角线，长 √(25 + 169) ≈ 13.9 格。面积为 1，所以最宽处也只有约 0.14 格。如果每格 1 厘米，就是 1.4 毫米，而且越靠近角越尖细。稍粗一点的线就把它盖住了。\n\n**为什么偏偏是 5、8、13？** 这些数符合斐波那契规律：每个数是前两个数之和。设相邻三个为 p、q 和 p + q。差为 q × q − p × (p + q)，变形得 q × (q − p) − p × p。q − p 正是 p 前面的斐波那契数，所以这就是前一个差变号。数列开头的差是 1，因此差永远是 1 或 −1，空隙与重叠交替出现。\n\n**有没有正好拼得上的剪法？** 有，只要两个坡度真的相等。这时两段长度的比必须是**黄金比**，约 1.618。它不是分数，所以用整数格永远做不到。斐波那契分数 8/5 和 13/8 只是非常接近它。\n\n**这对证明意味着什么？** 图是嗅探犬，不是证人。它提示哪里可能有一条直线，而证明要靠相等的坡度、角或面积。\n\n**标准解答：几乎共线。** “A(1, 1)、B(9, 4)、C(22, 9) 共线吗？从 A 到 B 向右 8、向上 3；从 B 到 C 向右 13、向上 5。坡度是 3/8 和 5/13。3 × 13 = 39，而 5 × 8 = 40。两个分数不相等，所以三点不共线。”\n\n这里比较的是整数，而不是四舍五入后的小数，所以不会受舍入误差影响。',
    en: '**Why can the area not change?** Moving and turning change no length and no angle, and so no area. The four pieces always have 64 squares together. If that does not match the outline, then the pieces simply do not fill the outline exactly.\n\n**Where is the gap?** Along the diagonal of the rectangle. There a triangle and a trapezium meet. The triangle rises by 3 over 8 squares, so with 3/8 = 0.375. The trapezium rises by 2 over 5 squares, so with 2/5 = 0.4. That is why the edge bends a little. The true diagonal would have the slope 5/13 ≈ 0.385, exactly in between.\n\n**How thin is the gap?** The gap is a very narrow parallelogram whose long diagonal is the diagonal of the rectangle. This is √(25 + 169) ≈ 13.9 squares long. With an area of 1, the gap is only about 0.14 squares wide even at its thickest place. With squares of 1 cm that would be 1.4 mm, and towards the corners it tapers to a point. A slightly thick line hides it.\n\n**Why 5, 8 and 13 of all numbers?** These numbers follow the Fibonacci rule: each is the sum of the two before. Call three consecutive ones p, q and p + q. The difference is q · q − p · (p + q). Rearranged this is q · (q − p) − p · p. That is the previous difference with the sign reversed, because q − p is the Fibonacci number before p. At the beginning of the sequence the difference is 1. So it always stays 1 or −1, and gap and overlap alternate.\n\n**Would there be a dissection that works out exactly?** Yes, if both slopes were really equal. Then the ratio of the parts would have to be the **golden ratio**, about 1.618. That is not a fraction. So it never works with whole squares. The Fibonacci fractions 8/5 and 13/8 only come very close to it.\n\n**What does this mean for proofs?** A drawing is a sniffer dog, not a witness. It suggests where a straight line could be. The proof is done with equal slopes, with angles or with areas.\n\n**Model solution: almost on a line.** “Do A(1, 1), B(9, 4) and C(22, 9) lie on a straight line? From A to B it goes 8 to the right and 3 up. From B to C it goes 13 to the right and 5 up. The slopes are 3/8 and 5/13. Now 3 · 13 = 39, but 5 · 8 = 40. The fractions are different, so the points do not lie on a straight line.”\n\nWhole numbers were compared, not rounded decimals. So no rounding error can interfere.'
  },
  formula: {
    intro: { de: 'Für drei aufeinanderfolgende Fibonacci-Zahlen p, q, p + q gilt:', zh: '对相邻的三个斐波那契数 p、q、p + q：', en: 'For three consecutive Fibonacci numbers p, q, p + q:' },
    eq: { de: 'q · q − p · (p + q) = 1 oder −1', zh: 'q × q − p × (p + q) = 1 或 −1', en: 'q · q − p · (p + q) = 1 or −1' },
    read: {
      de: 'Quadrat der mittleren Zahl minus Produkt der äußeren ist abwechselnd 1 und −1.',
      zh: '中间数的平方减去两边两数的积，交替为 1 和 −1。',
      en: 'The square of the middle number minus the product of the outer ones is alternately 1 and −1.'
    },
    symbols: [
      ['q', { de: 'Seite des Quadrats', zh: '正方形的边长', en: 'side of the square' }],
      ['p, p + q', { de: 'Seiten des Rechtecks', zh: '长方形的两边', en: 'sides of the rectangle' }]
    ],
    example: { de: 'p = 13, q = 21: 441 − 13 · 34 = 441 − 442 = −1.', zh: 'p = 13，q = 21：441 − 13 × 34 = 441 − 442 = −1。', en: 'p = 13, q = 21: 441 − 13 · 34 = 441 − 442 = −1.' },
    deeper: {
      de: 'Den Abstand eines Punktes von einer Geraden prüft man gut mit der Fläche des Dreiecks. Für A(1|1), B(9|4), C(22|9) ist sie (8 · 8 − 3 · 21) : 2 = 1/2. Nur bei der Fläche 0 liegen drei Punkte auf einer Geraden.',
      zh: '检验三点是否共线，用三角形面积很方便。对 A(1, 1)、B(9, 4)、C(22, 9)，面积是 (8 × 8 − 3 × 21) ÷ 2 = 1/2。只有面积为 0 时三点才共线。',
      en: 'Whether three points lie on a line is easily tested with the area of the triangle. For A(1, 1), B(9, 4), C(22, 9) it is (8 · 8 − 3 · 21) : 2 = 1/2. Only when the area is 0 do three points lie on a straight line.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man sieht doch, dass es passt.“', zh: '“明明看得出来是吻合的。”', en: '“But you can see that it fits.”' },
      fix: {
        de: 'Das Auge erkennt Winkelunterschiede von etwa 1° an einer langen Kante kaum. Hier sind es ungefähr 1,2°.',
        zh: '眼睛很难看出长边上约 1° 的角度差。这里大约是 1.2°。',
        en: 'The eye hardly notices differences of about 1° along a long edge. Here it is about 1.2°.'
      }
    },
    {
      claim: { de: '„Es liegt am ungenauen Ausschneiden.“', zh: '“是剪得不准。”', en: '“It is because of inaccurate cutting.”' },
      fix: {
        de: 'Auch mit perfekt geschnittenen Teilen bleibt die Lücke. Sie ist genau 1 Kästchen groß, nicht ungefähr.',
        zh: '即使剪得完美，缝仍然存在，而且正好是 1 格，不是大约。',
        en: 'Even with perfectly cut pieces the gap remains. It is exactly 1 square, not roughly.'
      }
    },
    {
      claim: { de: '„0,38 und 0,38 sind gleich, also ist die Linie gerade.“', zh: '“都是 0.38，所以是直线。”', en: '“0.38 and 0.38 are equal, so the line is straight.”' },
      fix: {
        de: 'Gerundete Zahlen können gleich aussehen, obwohl die Brüche verschieden sind. Vergleiche Brüche über Kreuz.',
        zh: '四舍五入后可能看起来相等，而分数其实不同。应交叉相乘来比较。',
        en: 'Rounded numbers can look equal although the fractions are different. Compare fractions by cross-multiplying.'
      }
    }
  ],
  life: {
    de: '**Bauen:** Eine Wand, die auf 2 m nur 1 mm schief ist, sieht gerade aus. Über 20 m ist es schon 1 cm. Kleine Winkelfehler wachsen mit der Länge.\n\n**Computergrafik:** Programme prüfen mit ganzen Zahlen, ob Punkte auf einer Geraden liegen, weil gerundete Kommazahlen falsche Antworten geben können.\n\n**Zum Ausprobieren:** Schneide ein 8 × 8-Quadrat aus Karopapier in die vier Teile und lege das Rechteck auf dunkles Papier. Siehst du die Lücke?\n\n**Aufgabe zum Weiterdenken:** Ein 10 × 10-Quadrat wird genauso zerlegt, mit den Teilstrecken 6 und 4. Das Rechteck hat dann die Seiten 6 und 16. Wie groß ist der Unterschied, und ist es eine Lücke oder eine Überlappung? Warum würde hier niemand getäuscht?',
    zh: '**建筑：** 一面墙在 2 米内只歪 1 毫米，看上去是直的；到 20 米就差 1 厘米了。小的角度误差随长度增大。\n\n**计算机图形：** 程序用整数来判断点是否共线，因为四舍五入的小数可能给出错误答案。\n\n**动手试试：** 把方格纸上的 8 × 8 正方形剪成四块，在深色纸上拼出长方形。你看得见那条缝吗？\n\n**思考题：** 把 10 × 10 的正方形同样剪开，分成 6 和 4 两段。长方形的边长是 6 和 16。相差多少？是空隙还是重叠？为什么这里骗不了人？',
    en: '**Building:** a wall that is only 1 mm out of true over 2 m looks straight. Over 20 m it is already 1 cm. Small errors of angle grow with length.\n\n**Computer graphics:** programs use whole numbers to test whether points lie on a line, because rounded decimals can give wrong answers.\n\n**Try it out:** cut an 8 × 8 square of squared paper into the four pieces and lay the rectangle on dark paper. Do you see the gap?\n\n**A problem to think about:** a 10 × 10 square is cut in the same way, with the parts 6 and 4. The rectangle then has the sides 6 and 16. How large is the difference, and is it a gap or an overlap? Why would nobody be deceived here?'
  },
  quiz: [
    {
      q: {
        de: 'Ein 34 × 34-Quadrat wird zum Rechteck 21 × 55 gelegt. Es ist 34 · 34 = 1156. Was passiert?',
        zh: '34 × 34 的正方形拼成 21 × 55 的长方形。34 × 34 = 1156。会怎样？',
        en: 'A 34 × 34 square is laid as a rectangle 21 × 55. We have 34 · 34 = 1156. What happens?'
      },
      options: [
        { de: 'Lücke von 1', zh: '空出 1 格', en: 'gap of 1' },
        { de: 'Überlappung von 1', zh: '重叠 1 格', en: 'overlap of 1' },
        { de: 'passt genau', zh: '正好', en: 'fits exactly' }
      ],
      answer: 1,
      explain: { de: '21 · 55 = 1155. Die Teile haben 1 Kästchen zu viel.', zh: '21 × 55 = 1155，拼块多 1 格。', en: '21 · 55 = 1155. The pieces have 1 square too many.' }
    },
    {
      q: { de: 'Liegen (0|0), (6|4) und (15|10) auf einer Geraden?', zh: '(0, 0)、(6, 4)、(15, 10) 共线吗？', en: 'Do (0, 0), (6, 4) and (15, 10) lie on a straight line?' },
      options: [{ de: 'ja', zh: '共线', en: 'yes' }, { de: 'nein', zh: '不共线', en: 'no' }, { de: 'Das lässt sich nur messen.', zh: '只能靠测量。', en: 'That can only be measured.' }],
      answer: 0,
      explain: { de: '4/6 = 10/15 = 2/3, denn 4 · 15 = 60 = 6 · 10.', zh: '4/6 = 10/15 = 2/3，因为 4 × 15 = 60 = 6 × 10。', en: '4/6 = 10/15 = 2/3, because 4 · 15 = 60 = 6 · 10.' }
    },
    {
      q: {
        de: 'Warum würde der Trick mit 3 × 3 und 2 × 5 (Lücke 1 Kästchen) kaum jemanden täuschen?',
        zh: '为什么用 3 × 3 和 2 × 5（空隙 1 格）来变这个戏法，几乎骗不了人？',
        en: 'Why would the trick with 3 × 3 and 2 × 5 (gap of 1 square) hardly deceive anybody?'
      },
      options: [
        { de: 'weil die Lücke dort größer als 1 Kästchen ist', zh: '因为那里的空隙大于 1 格', en: 'because the gap is larger than 1 square there' },
        { de: 'weil dort gar keine Lücke entsteht', zh: '因为那里没有空隙', en: 'because no gap arises there' },
        {
          de: 'weil dieselbe Lückenfläche auf eine kurze Diagonale verteilt und darum breit ist',
          zh: '因为同样大的空隙摊在短短的对角线上，显得很宽',
          en: 'because the same gap area is spread over a short diagonal and is therefore wide'
        }
      ],
      answer: 2,
      explain: {
        de: '2 · 5 − 9 = 1. Die Diagonale ist nur etwa 5,4 lang, der Spalt also rund 2,6-mal so breit wie bei 5 × 13.',
        zh: '2 × 5 − 9 = 1。对角线只有约 5.4 长，缝的宽度约为 5 × 13 时的 2.6 倍。',
        en: '2 · 5 − 9 = 1. The diagonal is only about 5.4 long, so the gap is about 2.6 times as wide as for 5 × 13.'
      }
    }
  ],
  ledger: [
    { v: 0.375, calc: () => 3 / 8, note: '' },
    { v: 13.93, calc: () => Math.hypot(5, 13), note: '' },
    { v: 0.1436, calc: () => 2 / Math.hypot(5, 13), note: '' },
    { v: 1155, calc: () => 21 * 55, note: '' },
    { v: 1156, calc: () => 34 * 34, note: '' },
    { v: 1.245, calc: () => (Math.atan(0.4) - Math.atan(0.375)) * 180 / Math.PI, note: '' },
    { v: 0.5, calc: () => (8 * 8 - 3 * 21) / 2, note: '' },
    { v: 2.586, calc: () => Math.hypot(5, 13) / Math.hypot(2, 5), note: '' }
  ]
});
