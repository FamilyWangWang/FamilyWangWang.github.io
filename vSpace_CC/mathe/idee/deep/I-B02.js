/* I-B02 · Wissen: Gleichungen lösen mit der Waage */
Lab.deep({
  id: 'I-B02',
  lead: {
    de: 'Eine [[gleichung|Gleichung]] ist wie eine Waage im Gleichgewicht. Machst du auf beiden Seiten dasselbe, bleibt sie im Gleichgewicht. So kommst du Schritt für Schritt dahin, dass x allein steht.',
    zh: '[[gleichung]]就像一架平衡的天平。两边做同样的事，天平就保持平衡。这样你就能一步一步让 x 单独留在一边。',
    en: 'An [[gleichung|equation]] is like a level balance. If you do the same on both sides, it stays level. That way you get x on its own, step by step.'
  },
  seen: {
    de: `Links lagen 3 orange Päckchen und 2 kleine Gewichtsstücke, rechts 1 Päckchen und 8 Gewichtsstücke. Jedes Päckchen wiegt x Gewichtsstücke. Die Waage war waagerecht, also galt 3x + 2 = x + 8.

Dann hast du mit dem Regler „Umformungsschritt“ auf beiden Seiten Schritt für Schritt dasselbe getan:

<table>
<tr><th>Schritt</th><th>links</th><th>rechts</th></tr>
<tr><td>Start</td><td>3x + 2</td><td>x + 8</td></tr>
<tr><td>ein Päckchen weg</td><td>2x + 2</td><td>8</td></tr>
<tr><td>2 Gewichtsstücke weg</td><td>2x</td><td>6</td></tr>
<tr><td>beide Seiten halbieren</td><td>x</td><td>3</td></tr>
</table>

Nach jedem Schritt blieb die Waage im Gleichgewicht. Am Ende liegt links ein Päckchen und rechts liegen 3 Gewichtsstücke: **x = 3**.

Danach hast du den Schalter „nur auf der linken Seite umformen“ eingeschaltet und so nur links ein Päckchen weggenommen. Links lagen 2x + 2, also 8 Gewichtsstücke, rechts x + 8, also 11. Die Waage neigte sich nach rechts.

Zuletzt hast du zwei weitere Gleichungen gelöst: 4x + 1 = 2x + 9 und 5x + 3 = 2x + 15. Beide Male kam **x = 4** heraus.`,
    zh: `左盘里有 3 个橙色小包和 2 个小砝码，右盘里有 1 个小包和 8 个砝码。每个小包重 x 个砝码。天平是平的，所以 3x + 2 = x + 8 成立。

然后你用“变形步骤”滑块，一步一步在两边做同样的事：

<table>
<tr><th>步骤</th><th>左边</th><th>右边</th></tr>
<tr><td>开始</td><td>3x + 2</td><td>x + 8</td></tr>
<tr><td>各拿走一个小包</td><td>2x + 2</td><td>8</td></tr>
<tr><td>各拿走 2 个砝码</td><td>2x</td><td>6</td></tr>
<tr><td>两边都取一半</td><td>x</td><td>3</td></tr>
</table>

每一步之后天平都保持平衡。最后左盘是一个小包，右盘是 3 个砝码：**x = 3**。

接着你打开了开关“只在左边变形”，只从左盘拿走了一个小包。左边是 2x + 2，也就是 8 个砝码；右边是 x + 8，也就是 11 个。天平向右倾斜了。

最后你又解了两个方程：4x + 1 = 2x + 9 和 5x + 3 = 2x + 15。两次的结果都是 **x = 4**。`,
    en: `The left pan held 3 orange parcels and 2 small weights, the right pan 1 parcel and 8 weights. Every parcel weighs x weights. The balance was level, so 3x + 2 = x + 8 was true.

Then, with the "Transformation step" slider, you did the same thing on both sides, step by step:

<table>
<tr><th>Step</th><th>left</th><th>right</th></tr>
<tr><td>start</td><td>3x + 2</td><td>x + 8</td></tr>
<tr><td>one parcel off</td><td>2x + 2</td><td>8</td></tr>
<tr><td>2 weights off</td><td>2x</td><td>6</td></tr>
<tr><td>halve both sides</td><td>x</td><td>3</td></tr>
</table>

After every step the balance stayed level. In the end there is one parcel on the left and 3 weights on the right: **x = 3**.

Next you turned on the switch "transform the left side only" and so took a parcel off the left pan only. The left held 2x + 2, that is 8 weights, the right x + 8, that is 11. The balance tipped to the right.

Finally you solved two more equations: 4x + 1 = 2x + 9 and 5x + 3 = 2x + 15. Both times the result was **x = 4**.`
  },
  why: {
    de: `Die Buchstaben sehen neu aus, die Idee ist einfach: x ist eine Zahl, die du noch nicht kennst. Das Gleichheitszeichen sagt: Links und rechts steht **derselbe Wert**.

Stell dir zwei gleich schwere Taschen vor. Nimmst du aus beiden 2 Äpfel, die alle gleich schwer sind, dann sind die Taschen immer noch gleich schwer. Nimmst du nur aus einer etwas heraus, wird diese leichter. Genau das geschah im Experiment: Links fehlte ein Päckchen, also 3 Gewichtsstücke, und darum waren es links 8 und rechts 11.

Aber woher weißt du, dass am Ende dieselbe Lösung steht wie am Anfang? Weil du **jeden Schritt rückgängig machen kannst**. Aus x = 3 wird durch Verdoppeln wieder 2x = 6, dann mit 2 dazu 2x + 2 = 8 und mit einem x dazu 3x + 2 = x + 8. Passt eine Zahl zur alten Gleichung, dann passt sie auch zur neuen. Und wegen des Rückwegs gilt das auch umgekehrt. Die Gleichungen haben also genau dieselbe Lösung. Solche Schritte heißen [[aequivalenzumformung|Äquivalenzumformungen]].

Deshalb ist auch Malnehmen mit 0 verboten: Daraus wird immer 0 = 0, und der Rückweg ist verloren. Durch 0 teilen kann man gar nicht.`,
    zh: `字母看起来陌生，道理却很简单：x 是一个你还不知道的数。等号的意思是：左边和右边是**同一个值**。

想象两个一样重的袋子。如果从两个袋子里各拿出 2 个同样重的苹果，两个袋子仍然一样重。如果只从一个里面拿，这个袋子就变轻了。实验里正是如此：左边少了一个小包，也就是 3 个砝码的重量，所以左边是 8，右边是 11。

可是，你怎么知道最后的解和开始时的解相同呢？因为**每一步都可以倒回去**。从 x = 3 出发，两边加倍得到 2x = 6，再各加 2 得到 2x + 2 = 8，再各加一个 x 得到 3x + 2 = x + 8。一个数如果符合原来的方程，也就符合新方程；因为能倒回去，反过来也一样。所以这些方程的解完全相同。这样的步骤叫做[[aequivalenzumformung]]。

所以两边乘以 0 是不允许的：结果总是 0 = 0，再也倒不回去了。而除以 0 根本做不到。`,
    en: `The letters may look new, but the idea is simple: x is a number you do not know yet. The equals sign says: left and right have **the same value**.

Picture two bags of equal weight. Take 2 equally heavy apples out of each, and the bags are still equally heavy. Take something out of only one, and that bag gets lighter. That is what happened in the experiment: the left side lost a parcel, that is 3 weights, so it had 8 while the right had 11.

But how do you know the final equation has the same solution as the first one? Because **you can undo every step**. From x = 3, doubling gives 2x = 6 again, adding 2 gives 2x + 2 = 8, and adding one x gives 3x + 2 = x + 8. If a number fits the old equation, it also fits the new one. And because of the way back, this works in reverse too. So the equations have exactly the same solution. Such steps are called [[aequivalenzumformung|equivalence transformations]].

That is why multiplying by 0 is forbidden: it always gives 0 = 0, and the way back is lost. Dividing by 0 is not possible at all.`
  },
  formula: {
    intro: {
      de: 'Man schreibt die Schritte untereinander. Hinter dem senkrechten Strich steht, was du mit **beiden** Seiten machst.',
      zh: '步骤一行一行往下写。竖线后面写的是你对**两边**做的运算。',
      en: 'You write the steps one below the other. After the vertical bar you note what you do to **both** sides.'
    },
    eq: '3x + 2 = x + 8 | − x    2x + 2 = 8 | − 2    2x = 6 | : 2    x = 3',
    read: {
      de: 'Zuerst x abziehen, dann 2 abziehen, dann durch 2 teilen. x ist 3.',
      zh: '先减去 x，再减去 2，最后除以 2。x 等于 3。',
      en: 'First subtract x, then subtract 2, then divide by 2. x is 3.'
    },
    symbols: [
      ['x', { de: 'die unbekannte Zahl: so viele Gewichtsstücke wiegt ein Päckchen', zh: '未知数：一个小包相当于多少个砝码', en: 'the unknown number: how many weights one parcel weighs' }],
      ['3x', { de: '3 · x, also x + x + x (drei Päckchen)', zh: '3 · x，即 x + x + x（三个小包）', en: '3 · x, that is x + x + x (three parcels)' }],
      ['|', { de: 'Umformungsstrich: danach steht die Rechnung für beide Seiten', zh: '变形记号：后面写两边要做的运算', en: 'transformation bar: after it comes the operation for both sides' }]
    ],
    example: {
      de: `Mache immer die **Probe**: Setze die Lösung in die erste Gleichung ein.

Links: 3 · 3 + 2 = 11. Rechts: 3 + 8 = 11. Beide Seiten sind gleich, also stimmt x = 3.`,
      zh: `每次都要**验算**：把解代入最初的方程。

左边：3 · 3 + 2 = 11。右边：3 + 8 = 11。两边相等，所以 x = 3 正确。`,
      en: `Always **check**: put the solution into the first equation.

Left: 3 · 3 + 2 = 11. Right: 3 + 8 = 11. Both sides are equal, so x = 3 is right.`
    },
    deeper: {
      de: 'Nicht jede Gleichung hat genau eine Lösung. Bei x + 2 = x + 5 bleibt nach „− x“ nur 2 = 5 übrig. Das ist falsch, also gibt es **keine** Lösung. Bei 2x + 4 = 2x + 4 bleibt 4 = 4: Jede Zahl passt.',
      zh: '并不是每个方程都恰好有一个解。x + 2 = x + 5 两边减去 x 后只剩 2 = 5，这是错的，所以**没有**解。2x + 4 = 2x + 4 减去 2x 后剩下 4 = 4：任何数都符合。',
      en: 'Not every equation has exactly one solution. In x + 2 = x + 5, subtracting x leaves only 2 = 5. That is false, so there is **no** solution. In 2x + 4 = 2x + 4 you are left with 4 = 4: every number fits.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Es reicht, auf der Seite zu rechnen, die mich stört.“', zh: '“只在碍事的那一边计算就行了。”', en: '"It is enough to calculate on the side that bothers me."' },
      fix: {
        de: 'Dann gerät die Waage aus dem Gleichgewicht. Jeder Schritt muss auf **beiden** Seiten gleich ausgeführt werden.',
        zh: '那样天平就会失去平衡。每一步都必须在**两边**同样进行。',
        en: 'Then the balance is no longer level. Every step must be done the same way on **both** sides.'
      }
    },
    {
      claim: { de: '„3x − x = 3.“', zh: '“3x − x = 3。”', en: '"3x − x = 3."' },
      fix: {
        de: 'Du nimmst von 3 Päckchen eines weg, es bleiben 2 Päckchen: 3x − x = 2x. Das x verschwindet nicht einfach.',
        zh: '3 个小包里拿走一个，还剩 2 个：3x − x = 2x。x 不会就这样消失。',
        en: 'Take one of 3 parcels away and 2 parcels remain: 3x − x = 2x. The x does not simply disappear.'
      }
    },
    {
      claim: { de: '„Aus 2x = 6 folgt x = 6 − 2 = 4.“', zh: '“由 2x = 6 得 x = 6 − 2 = 4。”', en: '"From 2x = 6 follows x = 6 − 2 = 4."' },
      fix: {
        de: '2x bedeutet 2 **mal** x. Das Malnehmen machst du durch Teilen rückgängig: x = 6 : 2 = 3. Probe: 2 · 3 = 6, aber 2 · 4 = 8.',
        zh: '2x 表示 2 **乘以** x。乘法要用除法来还原：x = 6 : 2 = 3。验算：2 · 3 = 6，而 2 · 4 = 8。',
        en: '2x means 2 **times** x. You undo multiplying by dividing: x = 6 : 2 = 3. Check: 2 · 3 = 6, but 2 · 4 = 8.'
      }
    }
  ],
  life: {
    de: `**Sparen:** Ein Rad kostet 240 €. Du hast schon 60 € und legst jede Woche 15 € dazu. Nach w Wochen reicht das Geld genau, wenn 60 + 15w = 240 ist. Erst 60 abziehen, dann durch 15 teilen: w = 12 Wochen.

**Küche:** 3 gleiche Becher Joghurt und eine 50-g-Schale wiegen zusammen 500 g. Dann gilt 3x + 50 = 500, und ein Becher wiegt x = 150 g.

In der nächsten Lektion, **„Binomische Formeln zum Anfassen“**, siehst du mit Flächen, warum beim Quadrieren einer Summe mehr herauskommt, als man zuerst denkt.`,
    zh: `**攒钱：** 一辆自行车 240 欧元。你已经有 60 欧元，每周再存 15 欧元。如果 60 + 15w = 240，那么 w 周后钱刚好够。先减 60，再除以 15：w = 12 周。

**厨房：** 3 杯相同的酸奶和一个 50 g 的碗一共重 500 g。于是 3x + 50 = 500，一杯重 x = 150 g。

下一课 **“摸得着的完全平方公式”** 里，你会用面积看到，为什么和的平方比人们起初想的要多。`,
    en: `**Saving:** a bike costs 240 €. You already have 60 € and add 15 € every week. After w weeks you have exactly enough money if 60 + 15w = 240. First subtract 60, then divide by 15: w = 12 weeks.

**Kitchen:** 3 identical pots of yoghurt and a 50 g bowl weigh 500 g together. So 3x + 50 = 500, and one pot weighs x = 150 g.

In the next lesson, **"Binomial formulas you can touch"**, you use areas to see why squaring a sum gives more than you might first think.`
  },
  quiz: [
    {
      q: { de: 'Was ergibt sich, wenn du bei 3x − 5 = 16 auf beiden Seiten 5 addierst?', zh: '在 3x − 5 = 16 的两边都加 5，得到什么？', en: 'What do you get if you add 5 to both sides of 3x − 5 = 16?' },
      options: [
        { de: '3x = 21', zh: '3x = 21', en: '3x = 21' },
        { de: '3x = 11', zh: '3x = 11', en: '3x = 11' },
        { de: '3x − 10 = 21', zh: '3x − 10 = 21', en: '3x − 10 = 21' }
      ],
      answer: 0,
      explain: { de: '− 5 und + 5 heben sich links auf, rechts steht 16 + 5 = 21. Danach durch 3 teilen: x = 7.', zh: '左边的 − 5 和 + 5 抵消，右边是 16 + 5 = 21。再除以 3：x = 7。', en: 'On the left − 5 and + 5 cancel, on the right you get 16 + 5 = 21. Then divide by 3: x = 7.' }
    },
    {
      q: { de: 'Löse 6x + 1 = 2x + 21.', zh: '解 6x + 1 = 2x + 21。', en: 'Solve 6x + 1 = 2x + 21.' },
      options: [
        { de: 'x = 5', zh: 'x = 5', en: 'x = 5' },
        { de: 'x = 4', zh: 'x = 4', en: 'x = 4' },
        { de: 'x = 20', zh: 'x = 20', en: 'x = 20' }
      ],
      answer: 0,
      explain: { de: '| − 2x: 4x + 1 = 21. | − 1: 4x = 20. | : 4: x = 5. Probe: 6 · 5 + 1 = 31 = 2 · 5 + 21.', zh: '| − 2x：4x + 1 = 21。| − 1：4x = 20。| : 4：x = 5。验算：6 · 5 + 1 = 31 = 2 · 5 + 21。', en: '| − 2x: 4x + 1 = 21. | − 1: 4x = 20. | : 4: x = 5. Check: 6 · 5 + 1 = 31 = 2 · 5 + 21.' }
    },
    {
      q: { de: 'Wie prüfst du, ob x = 4 die Gleichung 5x − 2 = 3x + 6 löst?', zh: '怎样检验 x = 4 是不是方程 5x − 2 = 3x + 6 的解？', en: 'How do you check whether x = 4 solves 5x − 2 = 3x + 6?' },
      options: [
        { de: 'Ich setze 4 in beide Seiten ein: links 18, rechts 18. Also ja.', zh: '把 4 代入两边：左边 18，右边 18。所以是解。', en: 'I put 4 into both sides: left 18, right 18. So yes.' },
        { de: 'Ich setze 4 nur links ein: Es kommt 18 heraus, also ja.', zh: '只把 4 代入左边：得到 18，所以是解。', en: 'I put 4 into the left side only: I get 18, so yes.' },
        { de: 'x = 4 kann keine Lösung sein, weil auf beiden Seiten ein x steht.', zh: '两边都有 x，所以 x = 4 不可能是解。', en: 'x = 4 cannot be a solution, because there is an x on both sides.' }
      ],
      answer: 0,
      explain: { de: 'Erst wenn beide Seiten denselben Wert haben, ist die Zahl eine Lösung: 5 · 4 − 2 = 18 und 3 · 4 + 6 = 18.', zh: '只有两边的值相等，这个数才是解：5 · 4 − 2 = 18，3 · 4 + 6 = 18。', en: 'A number is a solution only if both sides have the same value: 5 · 4 − 2 = 18 and 3 · 4 + 6 = 18.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => (8 - 2) / (3 - 1), note: 'x for gl a' },
    { v: 6, calc: () => 8 - 2, note: '2x after step 2' },
    { v: 8, calc: () => 2 * 3 + 2, note: 'left pan, wrong step' },
    { v: 11, calc: () => 3 + 8, note: 'right pan, wrong step; also check 3*3+2' },
    { v: 4, calc: () => (9 - 1) / (4 - 2), note: 'x for gl b' },
    { v: 4, calc: () => (15 - 3) / (5 - 2), note: 'x for gl c' },
    { v: 12, calc: () => (240 - 60) / 15, note: 'weeks' },
    { v: 150, calc: () => (500 - 50) / 3, note: 'pot mass in g' },
    { v: 21, calc: () => 16 + 5, note: 'quiz 1' },
    { v: 7, calc: () => (16 + 5) / 3, note: 'quiz 1 x' },
    { v: 20, calc: () => 21 - 1, note: 'quiz 2: 4x' },
    { v: 5, calc: () => (21 - 1) / (6 - 2), note: 'quiz 2' },
    { v: 31, calc: () => 6 * 5 + 1, note: 'quiz 2 check' },
    { v: 18, calc: () => 5 * 4 - 2, note: 'quiz 3' }
  ]
});
