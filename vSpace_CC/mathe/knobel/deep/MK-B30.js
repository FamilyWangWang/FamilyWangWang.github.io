/* MK-B30 · Wissen: Vollständige Induktion: einmal anstoßen, immer weitergeben */
Lab.deep({
  id: 'MK-B30',
  lead: {
    de: 'Wie beweist man eine Aussage für alle natürlichen Zahlen, ohne je fertig zu werden? Man beweist nur zwei Dinge: den Anfang und den Schritt.',
    zh: '怎样证明一个对所有自然数成立的命题，而不至于永远做不完？只要证明两件事：起点和递推。',
    en: 'How do you prove a statement for all natural numbers without going on for ever? You prove only two things: the beginning and the step.'
  },
  seen: {
    de: '<table><tr><th>Brett, ein Feld frei</th><th>übrige Felder</th><th>Winkelsteine</th></tr><tr><td>2 × 2</td><td>3</td><td>1</td></tr><tr><td>4 × 4</td><td>15</td><td>5</td></tr><tr><td>8 × 8</td><td>63</td><td>21</td></tr><tr><td>16 × 16</td><td>255</td><td>85</td></tr></table>',
    zh: '<table><tr><th>棋盘，空一格</th><th>其余的格</th><th>角块</th></tr><tr><td>2 × 2</td><td>3</td><td>1</td></tr><tr><td>4 × 4</td><td>15</td><td>5</td></tr><tr><td>8 × 8</td><td>63</td><td>21</td></tr><tr><td>16 × 16</td><td>255</td><td>85</td></tr></table>',
    en: '<table><tr><th>board, one field free</th><th>other fields</th><th>corner pieces</th></tr><tr><td>2 × 2</td><td>3</td><td>1</td></tr><tr><td>4 × 4</td><td>15</td><td>5</td></tr><tr><td>8 × 8</td><td>63</td><td>21</td></tr><tr><td>16 × 16</td><td>255</td><td>85</td></tr></table>'
  },
  why: {
    de: '**Warum reichen Anfang und Schritt?** Der Anfang sagt: Die Aussage gilt für 1. Der Schritt sagt: Gilt sie für eine Zahl, so auch für die nächste. Also gilt sie für 2, dann für 3, und so erreicht man jede Zahl nach endlich vielen Schritten.\n\n**Ist das nicht ein Kreisschluss?** Im Schritt nimmt man die Aussage für n an. Man behauptet aber nicht, dass sie dort stimmt. Man zeigt nur: **Wenn** sie für n stimmt, **dann** auch für n + 1. Erst zusammen mit dem Anfang wird daraus die Wahrheit.\n\n**Warum liegt der erste Winkelstein in der Mitte?** Das große Brett soll auf vier kleine zurückgeführt werden. Der Satz über das kleine Brett braucht aber **genau ein** freies Feld. Nur ein Viertel hat eines. Der Stein in der Mitte nimmt je ein Feld der drei anderen weg, und schon passen alle vier zur Annahme.\n\n**Warum wird der Satz für jedes freie Feld bewiesen?** Im Schritt liegen die Lücken an verschiedenen Stellen. Hätte man nur „eine Ecke ist frei“ bewiesen, dürfte man den Satz auf das Viertel mit dem beliebigen Feld nicht anwenden. Manchmal ist die **stärkere** Aussage leichter zu beweisen.\n\n**Musterlösung: die Summe 1 + 2 + … + n.** „Behauptung: Die Summe ist n · (n + 1) : 2. Anfang: Für n = 1 ist 1 = 1 · 2 : 2. Schritt: Die Behauptung gelte für ein n. Dann ist 1 + … + n + (n + 1) = n · (n + 1) : 2 + (n + 1). Ich klammere n + 1 aus und erhalte (n + 1) · (n + 2) : 2. Das ist die Behauptung für n + 1. Also gilt sie für alle natürlichen Zahlen n.“\n\nDen Beweis mit den Winkelsteinen veröffentlichte Solomon Golomb 1954.',
    zh: '**为什么起点和递推就够了？** 起点说：命题对 1 成立。递推说：如果对某个数成立，那么对下一个数也成立。所以对 2 成立，于是对 3 成立，这样经过有限步就能到达每一个数。\n\n**这不是循环论证吗？** 在递推中，我们假设命题对 n 成立，但并没有断言它真的成立。我们只是证明：**如果**对 n 成立，**那么**对 n + 1 也成立。与起点合在一起，才得到事实。\n\n**为什么第一块角块放在中间？** 要把大棋盘归结为四个小棋盘。但是关于小棋盘的结论需要**恰好一个**空格，而只有一个四分之一里有。中间那块从另外三个里各拿走一格，四个就都符合假设了。\n\n**为什么要对每个空格都证明？** 在递推中，各处的空格位置不同。如果只证明了“空一个角”，就不能把结论用到空格位置任意的那个四分之一上。有时候，**更强**的命题反而更容易证明。\n\n**标准解答：1 + 2 + … + n 的和。** “命题：和等于 n × (n + 1) ÷ 2。起点：n = 1 时，1 = 1 × 2 ÷ 2。递推：假设命题对某个 n 成立。那么 1 + … + n + (n + 1) = n × (n + 1) ÷ 2 + (n + 1)。提出公因式 n + 1，得 (n + 1) × (n + 2) ÷ 2。这正是 n + 1 时的命题。所以它对所有自然数 n 成立。”\n\n角块的证明由所罗门·戈洛姆于 1954 年发表。',
    en: '**Why are the beginning and the step enough?** The beginning says: the statement holds for 1. The step says: if it holds for a number, then for the next too. So it holds for 2, then for 3, and in this way you reach every number after finitely many steps.\n\n**Is that not a circular argument?** In the step you assume the statement for n. But you do not claim that it is true there. You only show: **if** it is true for n, **then** for n + 1 too. Only together with the beginning does this become the truth.\n\n**Why does the first corner piece lie in the middle?** The large board is to be reduced to four small ones. But the theorem about the small board needs **exactly one** free field. Only one quarter has one. The piece in the middle takes one field from each of the three others, and at once all four fit the assumption.\n\n**Why is the theorem proved for every free field?** In the step the gaps lie at different places. If you had proved only “a corner is free”, you could not apply the theorem to the quarter with the arbitrary field. Sometimes the **stronger** statement is easier to prove.\n\n**Model solution: the sum 1 + 2 + … + n.** “Claim: the sum is n · (n + 1) : 2. Beginning: for n = 1 we have 1 = 1 · 2 : 2. Step: let the claim hold for some n. Then 1 + … + n + (n + 1) = n · (n + 1) : 2 + (n + 1). I factor out n + 1 and get (n + 1) · (n + 2) : 2. This is the claim for n + 1. So it holds for all natural numbers n.”\n\nThe proof with the corner pieces was published by Solomon Golomb in 1954.'
  },
  formula: {
    intro: { de: 'Für eine Aussage A(n) über natürliche Zahlen:', zh: '对关于自然数的命题 A(n)：', en: 'For a statement A(n) about natural numbers:' },
    eq: { de: 'A(1) und (A(n) ⇒ A(n + 1)) ⇒ A(n) für alle n', zh: 'A(1) 且 (A(n) ⇒ A(n + 1)) ⇒ A(n) 对所有 n 成立', en: 'A(1) and (A(n) ⇒ A(n + 1)) ⇒ A(n) for all n' },
    read: {
      de: 'Anfang und Schritt zusammen ergeben die Aussage für alle natürlichen Zahlen.',
      zh: '起点加上递推，就得到对所有自然数成立的命题。',
      en: 'Beginning and step together give the statement for all natural numbers.'
    },
    symbols: [
      ['A(n)', { de: 'die Aussage für die Zahl n', zh: '对数 n 的命题', en: 'the statement for the number n' }],
      ['⇒', { de: '„daraus folgt“', zh: '“由此推出”', en: '“from this follows”' }]
    ],
    example: { de: '1 + 2 + … + 100 = 100 · 101 : 2 = 5050.', zh: '1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5050。', en: '1 + 2 + … + 100 = 100 · 101 : 2 = 5050.' },
    deeper: {
      de: 'Der Anfang muss nicht bei 1 liegen. 2ⁿ > n² stimmt zum Beispiel für alle n ab 5. Die Induktion startet dann bei 5: 32 > 25.',
      zh: '起点不一定是 1。例如 2ⁿ > n² 对 5 以上的所有 n 成立，归纳就从 5 开始：32 > 25。',
      en: 'The beginning need not be at 1. For example 2ⁿ > n² is true for all n from 5 on. The induction then starts at 5: 32 > 25.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Anfang ist so leicht, den lasse ich weg.“', zh: '“起点太简单了，我就不写了。”', en: '“The beginning is so easy, I leave it out.”' },
      fix: {
        de: 'Ohne Anfang beweist man Unsinn. „n = n + 1“ lässt sich von n auf n + 1 weitergeben, stimmt aber nie.',
        zh: '没有起点，连荒唐的话也能“证明”。“n = n + 1”可以从 n 传到 n + 1，却从不成立。',
        en: 'Without a beginning you prove nonsense. “n = n + 1” can be passed on from n to n + 1, yet it is never true.'
      }
    },
    {
      claim: { de: '„Es klappt für 1, 2, 3, 4, also immer.“', zh: '“1、2、3、4 都行，所以总是行。”', en: '“It works for 1, 2, 3, 4, so always.”' },
      fix: {
        de: 'Beispiele sind kein Schritt. Erst die Begründung „von n zu n + 1“ gilt für alle.',
        zh: '例子不是递推。只有“从 n 到 n + 1”的理由才对所有数有效。',
        en: 'Examples are not a step. Only the reason “from n to n + 1” holds for all.'
      }
    },
    {
      claim: { de: '„Im Schritt rechne ich mit n = 5.“', zh: '“递推时我用 n = 5 来算。”', en: '“In the step I calculate with n = 5.”' },
      fix: {
        de: 'Der Schritt muss für ein **beliebiges** n gelten, mit Buchstaben und nicht mit einer Zahl.',
        zh: '递推必须对**任意** n 成立，用字母，而不是用一个具体的数。',
        en: 'The step must hold for **any** n, with letters and not with one number.'
      }
    }
  ],
  life: {
    de: '**Programme:** Ein Programm kann ein großes Problem lösen, indem es sich selbst für kleinere Teile aufruft, wie beim Brett. Dass es richtig arbeitet, beweist man mit Induktion.\n\n**Zum Ausprobieren:** Schneide aus Karopapier 21 Winkelsteine und ein Brett mit 8 × 8 Feldern. Jemand legt eine Münze auf ein beliebiges Feld. Du belegst den Rest, und zwar mit dem Stein in der Mitte zuerst.\n\n**Aufgabe zum Weiterdenken:** n Geraden in der Ebene, keine zwei sind parallel und keine drei gehen durch einen Punkt. In wie viele Gebiete teilen sie die Ebene? Überlege, wie viele neue Gebiete die nächste Gerade bringt, und beweise deine Formel durch Induktion.',
    zh: '**程序：** 程序可以像铺棋盘那样，对较小的部分调用自己，从而解决大问题。它是否正确，要用归纳法来证明。\n\n**动手试试：** 用方格纸剪 21 块角块和一个 8 × 8 格的棋盘。让别人把一枚硬币放在任意一格。你来铺满其余部分，先放中间那块。\n\n**思考题：** 平面上有 n 条直线，任意两条不平行，任意三条不共点。它们把平面分成多少个区域？想一想下一条直线增加多少个区域，再用归纳法证明你的公式。',
    en: '**Programs:** a program can solve a large problem by calling itself for smaller parts, as with the board. That it works correctly is proved by induction.\n\n**Try it yourself:** cut 21 corner pieces and a board with 8 × 8 fields out of squared paper. Somebody puts a coin on any field. You cover the rest, with the piece in the middle first.\n\n**A problem to think about:** n straight lines in the plane, no two parallel and no three through one point. Into how many regions do they divide the plane? Think about how many new regions the next line brings, and prove your formula by induction.'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Winkelsteine braucht ein Brett mit 16 × 16 Feldern, von denen eines frei bleibt?',
        zh: '16 × 16 格的棋盘空一格，需要几块角块？',
        en: 'How many corner pieces does a board with 16 × 16 fields need if one of them stays free?'
      },
      options: [{ de: '64', zh: '64', en: '64' }, { de: '85', zh: '85', en: '85' }, { de: '84', zh: '84', en: '84' }],
      answer: 1,
      explain: { de: '(256 − 1) : 3 = 85. Oder 4 · 21 + 1.', zh: '(256 − 1) ÷ 3 = 85，或 4 × 21 + 1。', en: '(256 − 1) : 3 = 85. Or 4 · 21 + 1.' }
    },
    {
      q: {
        de: 'Eine Aussage gilt für n = 3, und der Schritt von n auf n + 1 gilt für alle n ab 3. Für welche Zahlen ist sie bewiesen?',
        zh: '命题对 n = 3 成立，并且从 n 到 n + 1 的递推对 3 以上的所有 n 有效。它对哪些数得到了证明？',
        en: 'A statement holds for n = 3, and the step from n to n + 1 holds for all n from 3 on. For which numbers is it proved?'
      },
      options: [
        { de: 'für alle natürlichen Zahlen', zh: '所有自然数', en: 'for all natural numbers' },
        { de: 'nur für 3 und 4', zh: '只有 3 和 4', en: 'only for 3 and 4' },
        { de: 'für alle ab 3', zh: '从 3 起的所有数', en: 'for all from 3 on' }
      ],
      answer: 2,
      explain: {
        de: 'Über 1 und 2 weiß man nichts, der Schritt geht nur vorwärts.',
        zh: '关于 1 和 2 什么也不知道，递推只能向前。',
        en: 'Nothing is known about 1 and 2; the step only goes forwards.'
      }
    },
    {
      q: { de: 'Was darf man im Induktionsschritt benutzen?', zh: '在递推中可以使用什么？', en: 'What may you use in the induction step?' },
      options: [
        { de: 'dass die Aussage für n gilt', zh: '命题对 n 成立', en: 'that the statement holds for n' },
        { de: 'dass die Aussage für n + 1 gilt', zh: '命题对 n + 1 成立', en: 'that the statement holds for n + 1' },
        { de: 'dass die Aussage für alle Zahlen gilt', zh: '命题对所有数成立', en: 'that the statement holds for all numbers' }
      ],
      answer: 0,
      explain: { de: 'n + 1 ist gerade das, was gezeigt werden soll.', zh: 'n + 1 正是要证明的。', en: 'n + 1 is exactly what has to be shown.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 16 - 1, note: '' },
    { v: 5, calc: () => 15 / 3, note: '' },
    { v: 63, calc: () => 64 - 1, note: '' },
    { v: 21, calc: () => 63 / 3, note: '' },
    { v: 255, calc: () => 256 - 1, note: '' },
    { v: 85, calc: () => 255 / 3, note: '' },
    { v: 5050, calc: () => 100 * 101 / 2, note: '' },
    { v: 32, calc: () => 2 ** 5, note: '' },
    { v: 25, calc: () => 5 * 5, note: '' }
  ]
});
