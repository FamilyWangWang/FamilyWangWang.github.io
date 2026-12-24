/* P-C03 · Wissen: Das Ziegenproblem / 三门问题 / The Monty Hall problem */
Lab.deep({
  id: 'P-C03',
  lead: {
    de: 'Drei Türen, ein Auto, zwei Ziegen: Nachdem der Moderator eine Ziege gezeigt hat, solltest du **wechseln**. Damit gewinnst du mit der [[wahrscheinlichkeit|Wahrscheinlichkeit]] ⅔, mit Bleiben nur mit ⅓. Der Grund: Der Moderator weiß, wo das Auto steht, und öffnet deshalb nie die Tür mit dem Auto.',
    zh: '三扇门、一辆汽车、两只山羊：主持人亮出一只山羊之后，你应该**换门**。这样获胜的[[wahrscheinlichkeit|概率]]是 ⅔，不换只有 ⅓。原因是：主持人知道汽车在哪里，所以从不打开有汽车的那扇门。',
    en: 'Three doors, one car, two goats: after the host has shown a goat, you should **switch**. You then win with the [[wahrscheinlichkeit|probability]] ⅔, by staying only with ⅓. The reason: the host knows where the car is and so never opens the car door.'
  },
  seen: {
    de: `Auf der Bühne standen drei Türen. Zuerst solltest du raten, ob Bleiben, Wechseln oder keines von beiden besser ist. Dann hast du selbst gespielt: eine Tür gewählt, den Moderator eine Ziege zeigen sehen und dich mit **Bleiben** oder **Wechseln** entschieden. Danach gingen alle Türen auf. Nach wenigen Spielen konnte man noch nichts entscheiden.

Deshalb hast du unter **Strategie für viele Spiele** erst die eine und dann die andere Strategie gewählt und mit **+100 Spiele** jeweils mindestens 100 Spiele laufen lassen. Die beiden Säulen im Diagramm zeigen die Gewinnquote, darunter steht, wie viele Spiele gewonnen wurden. Auch deine Spiele von Hand zählen dort mit.

Deine genauen Zahlen sind Zufall und bei jedem Versuch anders. Bei genau 100 Spielen ist ungefähr Folgendes zu erwarten:

<table><tr><th>Türen</th><th>Strategie</th><th>erwartete Gewinne</th><th>meist zwischen</th></tr><tr><td>3</td><td>Bleiben</td><td>etwa 33</td><td>24 und 43</td></tr><tr><td>3</td><td>Wechseln</td><td>etwa 67</td><td>57 und 76</td></tr><tr><td>10</td><td>Wechseln</td><td>etwa 90</td><td>84 und 96</td></tr></table>

In der letzten Aufgabe waren es 10 Türen: Nach deiner Wahl öffnete der Moderator 8 andere Türen, hinter allen standen Ziegen. Außer deiner Tür blieb nur eine einzige zu, und Wechseln gewann in etwa 9 von 10 Spielen.`,
    zh: `舞台上有三扇门。你先要猜：不换好、换门好，还是都一样。然后你自己玩：选一扇门，看主持人亮出一只山羊，再决定**不换**或**换门**。之后所有的门都打开。只玩几局还看不出什么。

所以你在**多局游戏的策略**里先选一种、再选另一种策略，用 **+100 局** 让每种策略至少玩 100 局。图中的两根柱子表示获胜比例，下面写着赢了多少局。你亲手玩的局也计算在内。

你得到的具体数字是随机的，每次实验都不同。恰好玩 100 局时，大致可以预期：

<table><tr><th>门数</th><th>策略</th><th>预期获胜局数</th><th>通常在</th></tr><tr><td>3</td><td>不换</td><td>约 33</td><td>24 到 43 之间</td></tr><tr><td>3</td><td>换门</td><td>约 67</td><td>57 到 76 之间</td></tr><tr><td>10</td><td>换门</td><td>约 90</td><td>84 到 96 之间</td></tr></table>

最后一个任务有 10 扇门：你选好后，主持人打开另外 8 扇门，后面全是山羊。除了你的门，只剩一扇还关着，换门大约赢 10 局中的 9 局。`,
    en: `There were three doors on the stage. First you had to guess whether staying, switching or neither is better. Then you played yourself: you picked a door, watched the host show a goat and decided to **Stay** or to **Switch**. After that all doors opened. A few games could not settle anything.

So under **Strategy for many games** you chose first one strategy and then the other, and with **+100 games** you let each play at least 100 games. The two bars in the chart show the win rates, and below them you read how many games were won. The games you played by hand are counted there too.

Your exact numbers are random and differ every time. With exactly 100 games you can expect roughly this:

<table><tr><th>doors</th><th>strategy</th><th>expected wins</th><th>mostly between</th></tr><tr><td>3</td><td>Stay</td><td>about 33</td><td>24 and 43</td></tr><tr><td>3</td><td>Switch</td><td>about 67</td><td>57 and 76</td></tr><tr><td>10</td><td>Switch</td><td>about 90</td><td>84 and 96</td></tr></table>

In the last task there were 10 doors: after your pick the host opened 8 other doors, with goats behind all of them. Apart from your door only one stayed closed, and switching won about 9 in 10 games.`
  },
  why: {
    de: `**Alle Fälle durchgehen.** Sagen wir, du wählst Tür 1. Das Auto steht mit gleicher Wahrscheinlichkeit hinter Tür 1, 2 oder 3:

<table><tr><th>Auto hinter</th><th>Moderator öffnet</th><th>Bleiben</th><th>Wechseln</th></tr><tr><td>Tür 1</td><td>Tür 2 oder 3</td><td>Auto</td><td>Ziege</td></tr><tr><td>Tür 2</td><td>Tür 3</td><td>Ziege</td><td>Auto</td></tr><tr><td>Tür 3</td><td>Tür 2</td><td>Ziege</td><td>Auto</td></tr></table>

Von drei gleich wahrscheinlichen Fällen gewinnt Bleiben in einem, Wechseln in zweien. Für Tür 2 oder 3 als erste Wahl sieht die Tabelle genauso aus.

**Der Gedanke dahinter.** Wechseln macht aus jeder falschen ersten Wahl einen Gewinn und aus jeder richtigen eine Niete. Denn hast du zuerst eine Ziege gewählt, muss der Moderator die andere Ziege zeigen, und übrig bleibt das Auto. Und falsch ist die erste Wahl in 2 von 3 Fällen.

**Ein Vergleich:** Stell dir vor, du darfst statt des Wechselns „beide anderen Türen auf einmal“ nehmen. Das ist offensichtlich doppelt so gut wie deine eine Tür. Dass hinter mindestens einer der beiden eine Ziege steht, wusstest du vorher. Der Moderator zeigt sie dir nur und lässt die bessere der beiden übrig. Bei 10 Türen ist es noch deutlicher: deine eine Tür gegen alle 9 anderen.

**Warum ist das Wissen so wichtig?** Ändern wir die Regel: Der Moderator weiß nichts und öffnet zufällig eine der anderen Türen. Zufällig sieht man eine Ziege. Dann hilft Wechseln **nicht** mehr. Denk an 300 Spiele: In etwa 100 war deine erste Wahl richtig, und immer erscheint eine Ziege. In etwa 200 war sie falsch, aber nur in der Hälfte davon, also etwa 100, trifft der Moderator die Ziege; sonst verrät er das Auto. Unter den Spielen mit Ziege gewinnen Bleiben und Wechseln also gleich oft, je ½. Dieselbe geöffnete Tür bedeutet je nach Regel etwas anderes.

**Warum braucht man viele Spiele?** Die relative Häufigkeit (Gewinne geteilt durch Spiele) schwankt bei wenigen Spielen stark. Je mehr Spiele, desto näher liegt sie meist bei der Wahrscheinlichkeit: das [[gesetz_grosse_zahlen|Gesetz der großen Zahlen]].`,
    zh: `**把所有情况过一遍。**假设你选 1 号门。汽车在 1、2、3 号门后面的可能性相同：

<table><tr><th>汽车在</th><th>主持人打开</th><th>不换</th><th>换门</th></tr><tr><td>1 号门</td><td>2 号或 3 号门</td><td>汽车</td><td>山羊</td></tr><tr><td>2 号门</td><td>3 号门</td><td>山羊</td><td>汽车</td></tr><tr><td>3 号门</td><td>2 号门</td><td>山羊</td><td>汽车</td></tr></table>

在三种可能性相同的情况中，不换赢一种，换门赢两种。如果第一次选 2 号或 3 号门，表格也是一样的。

**背后的道理。**换门把每一次选错变成赢，把每一次选对变成输。因为如果你一开始选的是山羊，主持人只能亮出另一只山羊，剩下的就是汽车。而第一次选错的情况占三分之二。

**打个比方：**假设不是换门，而是让你“把另外两扇门一起拿走”。这显然比你那一扇门好一倍。这两扇门后面至少有一只山羊，你事先就知道。主持人只是把它指给你看，留下两扇中更好的那一扇。10 扇门时更明显：你的一扇门对另外全部 9 扇。

**主持人知道答案为什么这么重要？**把规则改一下：主持人什么也不知道，随机打开另外的某一扇门。碰巧看到的是山羊。这时换门就**不再**有好处了。想象 300 局：大约 100 局里你第一次选对了，这时一定出现山羊。大约 200 局里你选错了，但其中只有一半，即约 100 局，主持人打开的是山羊；另一半他会直接露出汽车。所以在出现山羊的那些局里，不换和换门赢的次数一样多，各占 ½。同样是打开一扇门，规则不同，含义就不同。

**为什么要玩很多局？**相对频率（获胜局数除以总局数）在局数少时波动很大。局数越多，它通常越接近概率：这就是[[gesetz_grosse_zahlen|大数定律]]。`,
    en: `**Go through all cases.** Say you pick door 1. The car is equally likely to be behind door 1, 2 or 3:

<table><tr><th>car behind</th><th>host opens</th><th>Stay</th><th>Switch</th></tr><tr><td>door 1</td><td>door 2 or 3</td><td>car</td><td>goat</td></tr><tr><td>door 2</td><td>door 3</td><td>goat</td><td>car</td></tr><tr><td>door 3</td><td>door 2</td><td>goat</td><td>car</td></tr></table>

Of three equally likely cases, staying wins in one and switching in two. With door 2 or 3 as first pick the table looks the same.

**The idea behind it.** Switching turns every wrong first pick into a win and every right one into a loss. For if you first picked a goat, the host has to show the other goat, and the car is what remains. And the first pick is wrong in 2 of 3 cases.

**A comparison:** imagine that instead of switching you may take “both other doors at once”. That is obviously twice as good as your one door. You knew beforehand that at least one of the two hides a goat. The host only shows it to you and leaves the better of the two. With 10 doors it is even clearer: your one door against all 9 others.

**Why is the host’s knowledge so important?** Let us change the rule: the host knows nothing and opens one of the other doors at random. By chance you see a goat. Then switching does **not** help any more. Think of 300 games: in about 100 your first pick was right, and a goat always appears. In about 200 it was wrong, but only in half of these, so about 100, does the host hit a goat; otherwise he reveals the car. So among the games with a goat, staying and switching win equally often, ½ each. The same opened door means something different under a different rule.

**Why do you need many games?** The relative frequency (wins divided by games) varies a lot when there are few games. The more games, the closer it usually is to the probability: the [[gesetz_grosse_zahlen|law of large numbers]].`
  },
  formula: {
    intro: {
      de: 'Bei n Türen mit einem Auto wählst du eine, der Moderator öffnet wissend n − 2 Ziegentüren. „Bleiben“ und „Wechseln“ sind Gegenereignisse: Genau eine der beiden Strategien gewinnt.',
      zh: 'n 扇门中有一辆汽车，你选一扇，主持人有意打开 n − 2 扇山羊门。“不换获胜”和“换门获胜”是对立事件：两种策略中恰好有一种会赢。',
      en: 'With n doors and one car you pick one, and the host knowingly opens n − 2 goat doors. Winning by staying and winning by switching are complementary events: exactly one of the two strategies wins.'
    },
    eq: 'P(Bleiben) = 1/n    P(Wechseln) = 1 − 1/n = (n − 1)/n',
    read: {
      de: 'Bleiben gewinnt mit eins durch n, Wechseln mit eins minus eins durch n.',
      zh: '不换的获胜概率是 n 分之一，换门的获胜概率是一减 n 分之一。',
      en: 'Staying wins with one over n, switching with one minus one over n.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Türen (im Labor 3 oder 10)', zh: '门的数量（实验室里是 3 或 10）', en: 'number of doors (3 or 10 in the lab)' }],
      ['P', { de: 'Wahrscheinlichkeit zu gewinnen (Zahl von 0 bis 1, ohne Einheit)', zh: '获胜概率（0 到 1 之间的数，没有单位）', en: 'probability of winning (a number from 0 to 1, no unit)' }],
    ],
    example: {
      de: `n = 3: P(Bleiben) = 1/3 ≈ 33 %, P(Wechseln) = 2/3 ≈ 67 %.

n = 10: P(Bleiben) = 1/10 = 10 %, P(Wechseln) = 9/10 = 90 %. In 100 Spielen mit Wechseln erwartest du also 100 · 9/10 = 90 Gewinne.`,
      zh: `n = 3：P(不换) = 1/3 ≈ 33%，P(换门) = 2/3 ≈ 67%。

n = 10：P(不换) = 1/10 = 10%，P(换门) = 9/10 = 90%。所以换门玩 100 局，预期赢 100 × 9/10 = 90 局。`,
      en: `n = 3: P(stay) = 1/3 ≈ 33 %, P(switch) = 2/3 ≈ 67 %.

n = 10: P(stay) = 1/10 = 10 %, P(switch) = 9/10 = 90 %. So in 100 games with switching you expect 100 · 9/10 = 90 wins.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei Türen sind noch zu, also steht es 50 zu 50.“', zh: '“还剩两扇门关着，所以是 50 对 50。”', en: '“Two doors are still closed, so it is 50 to 50.”' },
      fix: {
        de: 'Zwei Möglichkeiten sind nicht automatisch gleich wahrscheinlich. Deine Tür hast du blind gewählt. Die andere hat der Moderator mit Absicht übrig gelassen, weil er das Auto nicht öffnen darf. Deshalb ⅓ gegen ⅔.',
        zh: '两种可能并不自动等于可能性相同。你的门是盲选的。另一扇门是主持人有意留下的，因为他不能打开有汽车的门。所以是 ⅓ 对 ⅔。',
        en: 'Two possibilities are not automatically equally likely. You picked your door blindly. The host left the other one on purpose, because he must not open the car. Hence ⅓ against ⅔.'
      }
    },
    {
      claim: { de: '„Ich habe fünfmal gespielt, Bleiben hat öfter gewonnen, also ist Bleiben besser.“', zh: '“我玩了五局，不换赢得多，所以不换更好。”', en: '“I played five games and staying won more often, so staying is better.”' },
      fix: {
        de: 'Bei so wenigen Spielen kommt so etwas durch Zufall leicht vor. Erst viele Wiederholungen zeigen den Unterschied zuverlässig.',
        zh: '局数这么少时，这种结果很容易碰巧出现。只有重复很多次，差别才能可靠地显现。',
        en: 'With so few games this can easily happen by chance. Only many repetitions show the difference reliably.'
      }
    },
    {
      claim: { de: '„Ich habe gewechselt und verloren, also war Wechseln falsch.“', zh: '“我换了门却输了，可见换门是错的。”', en: '“I switched and lost, so switching was wrong.”' },
      fix: {
        de: 'Wechseln verliert bei 3 Türen in 1 von 3 Spielen. Es war trotzdem die bessere Entscheidung, denn man beurteilt sie nach der Wahrscheinlichkeit, die man vorher kennt, nicht nach einem einzelnen Ausgang.',
        zh: '3 扇门时，换门在 3 局中会输 1 局。但它仍是更好的决定，因为判断一个决定要看事先知道的概率，而不是某一次的结果。',
        en: 'With 3 doors switching loses 1 game in 3. It was still the better decision, because you judge a decision by the probability known beforehand, not by one single outcome.'
      }
    },
    {
      claim: { de: '„Ich habe dreimal mit Bleiben verloren, jetzt muss ein Gewinn kommen.“', zh: '“我不换已经输了三次，这次该赢了。”', en: '“I lost three times by staying, now a win has to come.”' },
      fix: {
        de: 'Jedes Spiel beginnt neu, das Auto wird neu ausgelost. Frühere Spiele ändern nichts: Bleiben gewinnt auch jetzt mit ⅓.',
        zh: '每一局都重新开始，汽车的位置重新随机决定。以前的结果不起作用：这次不换的获胜概率仍是 ⅓。',
        en: 'Every game starts afresh, and the car is placed anew. Earlier games change nothing: staying still wins with ⅓.'
      }
    }
  ],
  life: {
    de: `Die Aufgabe ist nach Monty Hall benannt, dem Moderator der US-Spielshow „Let’s Make a Deal“. In der echten Show galten die festen Regeln aus dem Labor allerdings nicht immer. Gerade deshalb lohnt es sich, bei jeder Wahrscheinlichkeitsfrage zuerst zu klären: **Wie ist die Information entstanden?** Zeigt jemand absichtlich etwas oder zufällig?

Du kannst das Spiel zu Hause mit drei Spielkarten nachspielen: ein Ass als Auto, zwei andere Karten als Ziegen. Wer moderiert, muss vorher die Karten ansehen und darf nie das Ass aufdecken.

Viele Wiederholungen mit Zufall helfen auch Fachleuten: Computer spielen Zufallsexperimente sehr oft durch, um Wahrscheinlichkeiten zu schätzen, die schwer zu berechnen sind. In der nächsten Lektion „Buffons Nadel: π durch Zufall“ lässt sich so sogar die Zahl π bestimmen.`,
    zh: `这个问题以美国游戏节目“Let’s Make a Deal”的主持人 Monty Hall 命名。不过真实节目里并不总是遵守实验室中的固定规则。正因如此，遇到概率问题时值得先弄清：**信息是怎样得来的？**对方是有意展示，还是碰巧展示？

你可以在家用三张扑克牌重玩这个游戏：一张 A 当汽车，另外两张当山羊。当主持人的人必须事先看过牌，而且绝不能翻开那张 A。

大量重复随机实验对专业人员也很有用：计算机把随机实验模拟很多很多次，来估计那些难以直接计算的概率。下一课“蒲丰投针：用随机求 π”里，甚至可以用这种方法求出 π。`,
    en: `The problem is named after Monty Hall, the host of the US game show “Let’s Make a Deal”. In the real show, however, the fixed rules of the lab did not always apply. That is exactly why, with any probability question, it pays to ask first: **how did the information come about?** Does someone show something on purpose or by chance?

You can replay the game at home with three playing cards: an ace as the car and two other cards as goats. Whoever acts as host has to look at the cards first and must never turn over the ace.

Many random repetitions help experts too: computers play through chance experiments very many times to estimate probabilities that are hard to calculate. In the next lesson, “Buffon's needle: π by chance”, you can even find the number π this way.`
  },
  quiz: [
    {
      q: { de: '3 Türen, Regeln wie im Labor: Der Moderator hat eine Ziege gezeigt. Nun kommt eine Person dazu, die nichts gesehen hat, und wählt per fairem Münzwurf eine der zwei geschlossenen Türen. Wie oft gewinnt sie?', zh: '3 扇门，规则同实验室：主持人已亮出一只山羊。这时来了一个什么都没看到的人，抛一枚均匀硬币从两扇关着的门中选一扇。这个人获胜的概率是多少？', en: '3 doors, rules as in the lab: the host has shown a goat. Now a person joins who has seen nothing and picks one of the two closed doors by a fair coin toss. How often does this person win?' },
      options: [{ de: 'mit ½', zh: '½', en: 'with ½' }, { de: 'mit ⅓', zh: '⅓', en: 'with ⅓' }, { de: 'mit ⅔', zh: '⅔', en: 'with ⅔' }],
      answer: 0,
      explain: { de: 'Mit je ½ landet die Münze auf der Tür mit ⅓ oder auf der mit ⅔: ½ · ⅓ + ½ · ⅔ = ½. Wer weiß, welche Tür die erste Wahl war, kann es besser machen.', zh: '硬币以各 ½ 的概率选中机会为 ⅓ 或 ⅔ 的门：½ × ⅓ + ½ × ⅔ = ½。知道哪扇门是最初选择的人可以做得更好。', en: 'With ½ each the coin lands on the door with ⅓ or the one with ⅔: ½ · ⅓ + ½ · ⅔ = ½. Someone who knows which door was picked first can do better.' }
    },
    {
      q: { de: '100 Türen, ein Auto. Du wählst eine, der Moderator weiß Bescheid und öffnet 98 andere Ziegentüren. Wie groß ist P(Gewinn beim Wechseln)?', zh: '100 扇门，一辆汽车。你选一扇，知道答案的主持人打开另外 98 扇山羊门。换门获胜的概率是多少？', en: '100 doors, one car. You pick one, and the host, who knows, opens 98 other goat doors. What is the probability of winning by switching?' },
      options: [{ de: '99/100', zh: '99/100', en: '99/100' }, { de: '1/2', zh: '1/2', en: '1/2' }, { de: '1/100', zh: '1/100', en: '1/100' }, { de: '1/98', zh: '1/98', en: '1/98' }],
      answer: 0,
      explain: { de: 'Deine erste Wahl stimmt mit 1/100. Wechseln gewinnt in allen anderen Fällen: 1 − 1/100 = 99/100.', zh: '第一次选对的概率是 1/100。其余情况换门都会赢：1 − 1/100 = 99/100。', en: 'Your first pick is right with 1/100. Switching wins in all other cases: 1 − 1/100 = 99/100.' }
    },
    {
      q: { de: 'Neue Regel bei 3 Türen: Der Moderator weiß **nicht**, wo das Auto ist, und öffnet zufällig eine der beiden anderen Türen. Diesmal steht dort eine Ziege. Wie groß ist jetzt die Gewinnwahrscheinlichkeit beim Wechseln?', zh: '3 扇门的新规则：主持人**不知道**汽车在哪里，从另外两扇门中随机打开一扇。这一次后面是山羊。现在换门获胜的概率是多少？', en: 'New rule with 3 doors: the host does **not** know where the car is and opens one of the other two doors at random. This time there is a goat. What is the probability of winning by switching now?' },
      options: [{ de: '½', zh: '½', en: '½' }, { de: '⅔', zh: '⅔', en: '⅔' }, { de: '⅓', zh: '⅓', en: '⅓' }],
      answer: 0,
      explain: { de: 'Ziege und erste Wahl richtig: ⅓. Ziege und erste Wahl falsch: ⅔ · ½ = ⅓. Beide Fälle sind gleich wahrscheinlich, also ½.', zh: '出现山羊且第一次选对：⅓。出现山羊且第一次选错：⅔ × ½ = ⅓。两种情况可能性相同，所以是 ½。', en: 'Goat and first pick right: ⅓. Goat and first pick wrong: ⅔ · ½ = ⅓. Both cases are equally likely, so ½.' }
    }
  ],
  ledger: [
    { v: 33, calc: () => Math.round(100 / 3), note: 'expected wins staying, 100 games, 3 doors' },
    { v: 67, calc: () => Math.round(200 / 3), note: 'expected wins switching, 100 games, 3 doors' },
    { v: 90, calc: () => 100 * 9 / 10, note: 'expected wins switching, 100 games, 10 doors' },
    { v: 10, calc: () => 100 / 10, note: 'P(stay) in % with 10 doors' },
    { v: 24, calc: () => Math.round(100 / 3 - 2 * Math.sqrt(100 * 2 / 9)), note: 'mean minus 2 sigma, stay' },
    { v: 43, calc: () => Math.round(100 / 3 + 2 * Math.sqrt(100 * 2 / 9)), note: 'mean plus 2 sigma, stay' },
    { v: 57, calc: () => Math.round(200 / 3 - 2 * Math.sqrt(100 * 2 / 9)), note: 'mean minus 2 sigma, switch' },
    { v: 76, calc: () => Math.round(200 / 3 + 2 * Math.sqrt(100 * 2 / 9)), note: 'mean plus 2 sigma, switch' },
    { v: 84, calc: () => Math.round(90 - 2 * Math.sqrt(100 * 0.09)), note: 'mean minus 2 sigma, 10 doors' },
    { v: 96, calc: () => Math.round(90 + 2 * Math.sqrt(100 * 0.09)), note: 'mean plus 2 sigma, 10 doors' },
    { v: 100, calc: () => 300 / 3, note: 'goat games with right first pick (also the wrong ones that show a goat: 200 / 2)' },
    { v: 200, calc: () => 300 * 2 / 3, note: 'games with wrong first pick in 300' },
    { v: 98, calc: () => 100 - 2, note: 'goat doors opened with 100 doors' },
    { v: 99, calc: () => 100 - 1, note: 'numerator of P(switch), 100 doors' }
  ]
});
