/* J-C12 · Wissen: Sparsam ohne zu rechnen */
Lab.deep({
  id: 'J-C12',
  lead: {
    de: 'Krähen lassen Schnecken aus einer Höhe fallen, bei der sie insgesamt am wenigsten steigen müssen. Sie geben nicht zu früh auf und wählen die großen. Das sieht nach Mathematik aus, ist aber ein Ergebnis von Auslese und Erfahrung.',
    zh: '乌鸦从总爬升最少的高度把海螺摔下去，不会过早放弃，还专挑大的。看起来像数学，其实是自然选择和经验的结果。',
    en: 'Crows drop whelks from a height at which they have to climb least in total. They do not give up too early, and they choose the large ones. This looks like mathematics but is a result of selection and experience.'
  },
  seen: {
    de: '<table><tr><th>Fallhöhe</th><th>Würfe im Mittel</th><th>gesamte Steighöhe</th></tr><tr><td>2 m</td><td>18,6</td><td>37,2 m</td></tr><tr><td>3 m</td><td>10,4</td><td>31,3 m</td></tr><tr><td>5 m</td><td>5,9</td><td>29,5 m</td></tr><tr><td>8 m</td><td>3,8</td><td>30,8 m</td></tr><tr><td>12 m</td><td>2,8</td><td>33,9 m</td></tr></table>\n\nZerbricht bei jedem Wurf ein Viertel, sind nach vier Würfen noch 32 von 100 heil, nach fünf noch 24. Nur große Schnecken brachten mehr ein, als sie kosteten: 8,5 kJ gegen 2,3 kJ (Modellwerte).',
    zh: '<table><tr><th>摔落高度</th><th>平均次数</th><th>总爬升</th></tr><tr><td>2 m</td><td>18.6</td><td>37.2 m</td></tr><tr><td>3 m</td><td>10.4</td><td>31.3 m</td></tr><tr><td>5 m</td><td>5.9</td><td>29.5 m</td></tr><tr><td>8 m</td><td>3.8</td><td>30.8 m</td></tr><tr><td>12 m</td><td>2.8</td><td>33.9 m</td></tr></table>\n\n如果每次碎四分之一，摔四次后 100 只里还有 32 只完好，五次后还有 24 只。只有大螺得到的比付出的多：8.5 kJ 对 2.3 kJ（模型值）。',
    en: '<table><tr><th>dropping height</th><th>drops on average</th><th>total climb</th></tr><tr><td>2 m</td><td>18.6</td><td>37.2 m</td></tr><tr><td>3 m</td><td>10.4</td><td>31.3 m</td></tr><tr><td>5 m</td><td>5.9</td><td>29.5 m</td></tr><tr><td>8 m</td><td>3.8</td><td>30.8 m</td></tr><tr><td>12 m</td><td>2.8</td><td>33.9 m</td></tr></table>\n\nIf a quarter breaks on every drop, 32 out of 100 are still whole after four drops, 24 after five. Only large whelks brought in more than they cost: 8.5 kJ against 2.3 kJ (model values).'
  },
  why: {
    de: '**Was kostet das Fliegen?** Beim Steigen muss die Krähe ihr eigenes Gewicht heben, rund 400 g, und die Schnecke dazu. Die Arbeit wächst mit der Höhe: doppelt so hoch, doppelt so viel Arbeit. Weil Muskeln den größten Teil der Energie als Wärme verlieren, verbraucht der Vogel ein Mehrfaches davon. Deshalb zählt jeder Meter.\n\n**Warum hilft mehr Höhe anfangs so viel?** Aus 2 m trifft die Schale langsam auf, sie bekommt nur selten einen Riss. Schon wenig mehr Höhe verkürzt die Reihe der Versuche stark: von fast 19 auf gut 10 Würfe.\n\n**Warum hilft sie später kaum noch?** Ab etwa 5 m zerbricht die Schale ohnehin nach wenigen Würfen. Unter einen Wurf kommt man nie. Aus 12 m sind es immer noch knapp drei. Der längere Weg lohnt sich dann nicht mehr. Außerdem springen Stücke weiter weg, und aus großer Höhe sieht die Krähe schlechter, wohin die Schnecke fällt. Andere Vögel stehen schon bereit.\n\n**Was ist ein Optimum?** Zwei Wirkungen ziehen in verschiedene Richtungen: weniger Würfe, längere Wege. Irgendwo dazwischen liegt der günstigste Punkt. Rund um ihn verläuft die Kurve flach. Ob 4 oder 7 m, macht weniger als 1 m Unterschied. Die Krähe muss also gar nicht genau treffen.\n\n**Warum soll man nicht wechseln?** Viele denken: Nach vier Fehlversuchen ist die Schnecke wohl besonders zäh. Wären alle gleich und jeder Wurf unabhängig vom vorigen, hätte sie dieselbe Chance wie jede neue. Was schon ausgegeben ist, bekommt man nicht zurück. Nur die Zukunft zählt. Menschen fallen darauf oft herein: Sie geben auf, kurz bevor es klappt, oder sie machen nur weiter, weil sie schon so viel investiert haben.\n\n**Und wenn die Schnecken doch verschieden hart sind?** Dann wäre eine, die oft überlebt hat, im Schnitt wirklich härter, und Wechseln könnte sich lohnen. Umgekehrt könnten Risse sie mit jedem Wurf schwächen. Zach hat das geprüft und fand von Wurf zu Wurf etwa gleiche Chancen. Ein Modell ist also nur so gut wie seine Annahmen.\n\n**Warum gerade die großen?** Sie sind schwerer, treffen mit mehr Energie auf und zerbrechen leichter. Und sie enthalten mehr Fleisch. Beides wirkt in dieselbe Richtung. Die Krähen heben oft mehrere auf und legen sie wieder hin, bevor sie losfliegen.\n\n**Wie kommt die Lösung in den Vogel?** Auf zwei Wegen. Vögel, die weniger Energie verschwenden, überleben eher und haben mehr Junge, so werden passende Neigungen vererbt. Und jede Krähe probiert selbst und merkt sich, was sich gelohnt hat. Krähen gehören zu den lernfähigsten Vögeln. Niemand muss dabei eine Formel kennen.\n\n**Beweist das, dass Tiere immer das Beste tun?** Nein. Sie müssen auch auf Feinde achten, kennen nicht jede Möglichkeit, und die Umwelt ändert sich. Solche Rechnungen sind vor allem nützlich, weil man sieht, wo ein Tier davon **abweicht**. Dann fragt man: Was haben wir übersehen?\n\n**Was hätte noch wichtig sein können?** Zum Beispiel die Zeit. Füttert die Krähe Junge, zählt vielleicht nicht, wie wenig Energie sie ausgibt, sondern wie viel Futter sie je Stunde heimbringt. Dann könnte eine etwas größere Höhe besser sein, weil sie schneller zum Ziel kommt. Man muss also zuerst wissen, **was** ein Tier sparen will.',
    zh: '**飞行要付出什么？** 上升时，乌鸦要举起自己的体重，约 400 g，还有那只螺。高度加倍，功也加倍。肌肉把大部分能量变成热散掉，所以鸟实际消耗的是它的好几倍。因此每一米都算数。\n\n**起初增加高度为什么帮助这么大？** 从 2 m 摔下，壳落地很慢，很少裂开。只要再高一点，次数就大大减少：从将近 19 次降到 10 次多。\n\n**后来为什么几乎没用了？** 5 m 以上，壳摔几次反正就碎。次数永远不会少于一次，从 12 m 摔仍要将近三次。多飞的路就不划算了。而且碎块会溅得更远，从很高的地方，乌鸦也看不清螺落到哪里，别的鸟早就等着了。\n\n**什么是最优？** 两种作用方向相反：次数变少，路程变长。最划算的点就在中间某处。它附近的曲线很平，4 m 还是 7 m，相差不到 1 m。所以乌鸦根本不必飞得分毫不差。\n\n**为什么不该换？** 许多人想：四次都没碎，这只螺大概特别硬。如果所有螺都一样，每次又与前一次无关，那么它的机会和任何一只新螺相同。已经付出的拿不回来，只有将来才算数。人常常在这上面犯错：快成功时放弃，或者只因为已经投入太多而硬撑下去。\n\n**如果螺的硬度不一样呢？** 那么多次没碎的那只，平均来说确实更硬，换一只可能划算。反过来，裂纹也可能使它一次比一次弱。扎克检查过，发现每次的机会大致相同。所以模型的好坏取决于它的假设。\n\n**为什么偏偏挑大的？** 它们更重，落地时能量更大，更容易碎，肉也更多，两点方向一致。乌鸦常常叼起几只又放下，然后才起飞。\n\n**答案怎样进到鸟的身体里？** 有两条路。少浪费能量的鸟更容易活下来，后代更多，合适的倾向就遗传下去。另外，每只乌鸦自己也会尝试，记住什么划算。乌鸦是最会学习的鸟之一。谁都不需要懂公式。\n\n**这证明动物总是做得最好吗？** 不。它们还要提防敌人，不知道所有的可能，环境也在变。这种计算最大的用处，是看出动物在哪里**偏离**了它。这时就要问：我们漏掉了什么？\n\n**还有什么可能很重要？** 例如时间。乌鸦喂雏鸟时，也许重要的不是花多少能量，而是每小时带回多少食物。这样稍高一点可能更好，因为更快得手。所以首先要弄清动物想节省的是**什么**。',
    en: '**What does flying cost?** When climbing the crow has to lift its own weight, about 400 g, and the whelk as well. The work grows with the height: twice as high, twice as much work. Because muscles lose most of the energy as heat, the bird uses several times that amount. That is why every metre counts.\n\n**Why does more height help so much at first?** From 2 m the shell lands slowly and only rarely gets a crack. Just a little more height shortens the series of attempts greatly: from almost 19 to a good 10 drops.\n\n**Why does it hardly help later?** From about 5 m the shell breaks after a few drops anyway. You can never get below one drop. From 12 m it is still just under three. Then the longer way is no longer worth it. Besides, pieces fly further away, and from a great height the crow sees less well where the whelk falls. Other birds are already waiting.\n\n**What is an optimum?** Two effects pull in different directions: fewer drops, longer ways. Somewhere in between lies the best point. Around it the curve is flat. Whether 4 or 7 m makes less than 1 m of difference. So the crow need not hit it exactly at all.\n\n**Why should one not switch?** Many think: after four failures the whelk is probably especially tough. If all were the same and every drop independent of the one before, it would have the same chance as any new one. What has already been spent does not come back. Only the future counts. People often fall for this: they give up shortly before it works, or they only go on because they have already invested so much.\n\n**And if the whelks do differ in hardness?** Then one that has survived often would on average really be harder, and switching could pay. Conversely, cracks could weaken it with every drop. Zach checked this and found roughly equal chances from drop to drop. So a model is only as good as its assumptions.\n\n**Why the large ones?** They are heavier, land with more energy and break more easily. And they contain more flesh. Both work in the same direction. The crows often pick up several and put them down again before they fly off.\n\n**How does the solution get into the bird?** In two ways. Birds that waste less energy are more likely to survive and have more young, so suitable tendencies are inherited. And every crow tries things out itself and remembers what paid off. Crows are among the birds that learn best. Nobody has to know a formula for this.\n\n**Does this prove that animals always do the best thing?** No. They also have to watch for enemies, do not know every possibility, and the environment changes. Such calculations are useful above all because one sees where an animal **deviates** from them. Then one asks: what have we overlooked?\n\n**What else could have been important?** Time, for example. If the crow feeds young, perhaps it does not matter how little energy it spends but how much food it brings home per hour. Then a somewhat greater height could be better because it gets there faster. So one first has to know **what** an animal wants to save.'
  },
  formula: {
    intro: { de: 'Gesamte Steighöhe:', zh: '总爬升高度：', en: 'Total climb:' },
    eq: 'S = N · H',
    read: { de: 'Anzahl der Würfe mal Fallhöhe.', zh: '次数乘以高度。', en: 'Number of drops times dropping height.' },
    symbols: [['N', { de: 'mittlere Zahl der Würfe', zh: '平均次数', en: 'mean number of drops' }], ['H', { de: 'Fallhöhe', zh: '摔落高度', en: 'dropping height' }]],
    example: { de: 'H = 5 m, N = 5,9: S = 29,5 m.', zh: 'H = 5 m，N = 5.9：S = 29.5 m。', en: 'H = 5 m, N = 5.9: S = 29.5 m.' },
    deeper: {
      de: 'Die Kurve im Modell ist N = 1 + 20,4 : (H − 0,84). Die 1 steht für den letzten, erfolgreichen Wurf. Unter 0,84 m zerbricht in diesem Modell nie etwas. Nach n Würfen mit der Bruchchance ein Viertel sind noch 100 · 0,75ⁿ heil, das ist dieselbe Rechnung wie beim radioaktiven Zerfall.',
      zh: '模型曲线是 N = 1 + 20.4 ÷ (H − 0.84)。1 代表最后成功的一次。在这个模型里，低于 0.84 m 永远摔不碎。每次碎裂机会为四分之一时，n 次后还剩 100 × 0.75ⁿ 只完好，和放射性衰变是同一种计算。',
      en: 'The curve in the model is N = 1 + 20.4 : (H − 0.84). The 1 stands for the last, successful drop. Below 0.84 m nothing ever breaks in this model. After n drops with a breaking chance of a quarter, 100 · 0.75ⁿ are still whole, the same calculation as in radioactive decay.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Krähe muss rechnen können.“', zh: '“乌鸦一定会算数。”', en: '“The crow must be able to calculate.”' },
      fix: {
        de: 'Das Verhalten passt zur Rechnung, ohne dass sie jemand ausführt. Auch ein Ball folgt einer Parabel, ohne sie zu kennen.',
        zh: '行为与计算相符，但并没有谁在计算。球也沿抛物线飞，却并不懂抛物线。',
        en: 'The behaviour fits the calculation without anyone carrying it out. A ball too follows a parabola without knowing it.'
      }
    },
    {
      claim: { de: '„Nach vier Fehlversuchen muss es beim fünften klappen.“', zh: '“四次没成，第五次就一定成。”', en: '“After four failures the fifth must work.”' },
      fix: {
        de: 'Bei unabhängigen Würfen bleibt die Chance gleich, hier ein Viertel.',
        zh: '每次互不相关时，机会不变，这里是四分之一。',
        en: 'With independent drops the chance stays the same, here a quarter.'
      }
    },
    {
      claim: { de: '„Die beste Höhe ist die mit den wenigsten Würfen.“', zh: '“次数最少的高度最好。”', en: '“The best height is the one with the fewest drops.”' },
      fix: { de: 'Gezählt wird die gesamte Arbeit, nicht die Zahl der Versuche.', zh: '要算的是总的付出，而不是次数。', en: 'What counts is the whole work, not the number of attempts.' }
    }
  ],
  life: {
    de: '**Einkaufen:** Der günstigere Laden am anderen Ende der Stadt lohnt sich nur, wenn die Ersparnis größer ist als Fahrt und Zeit.\n\n**Radfahren:** Ein kleiner Umweg um den Berg kann weniger Kraft kosten als der kurze Weg darüber.\n\n**Japan:** In manchen Städten legen Krähen Nüsse vor Autos, die an der Ampel halten, und holen sie sich bei Rot.\n\n**Zum Ausprobieren:** Lass rohe Spaghetti aus 0,5 m, 1 m und 2 m auf Fliesen fallen. Wie viele brechen jeweils von zehn?',
    zh: '**购物：** 城市另一头的便宜商店，只有省下的比路费和时间多时才划算。\n\n**骑车：** 绕过山走一点远路，可能比翻山的近路更省力。\n\n**日本：** 有些城市的乌鸦把坚果放在等红灯的汽车前面，等红灯时再去取。\n\n**动手试试：** 让生意大利面从 0.5 m、1 m 和 2 m 落到瓷砖上。每十根各断几根？',
    en: '**Shopping:** the cheaper shop at the other end of town is only worth it if the saving is greater than the trip and the time.\n\n**Cycling:** a small detour round the hill can cost less energy than the short way over it.\n\n**Japan:** in some towns crows put nuts in front of cars that are waiting at the traffic lights and fetch them when it is red.\n\n**Try it out:** drop raw spaghetti from 0.5 m, 1 m and 2 m onto tiles. How many out of ten break each time?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Vogel braucht aus 4 m im Mittel 8 Würfe, aus 6 m 5 und aus 9 m 4. Welche Höhe ist am sparsamsten?',
        zh: '某种鸟从 4 m 平均摔 8 次，6 m 摔 5 次，9 m 摔 4 次。哪个高度最省？',
        en: 'A bird needs 8 drops on average from 4 m, 5 from 6 m and 4 from 9 m. Which height is the most economical?'
      },
      options: [{ de: '4 m', zh: '4 m', en: '4 m' }, { de: '6 m', zh: '6 m', en: '6 m' }, { de: '9 m', zh: '9 m', en: '9 m' }],
      answer: 1,
      explain: { de: '32, 30 und 36 m.', zh: '32、30 和 36 m。', en: '32, 30 and 36 m.' }
    },
    {
      q: {
        de: 'Du wartest 20 Minuten auf einen Bus, der zufällig und im Mittel alle 15 Minuten kommt, jede Minute mit gleicher Chance. Was weißt du jetzt?',
        zh: '公交车随机到来，平均 15 分钟一班，每分钟机会相同。你已经等了 20 分钟。现在你知道什么？',
        en: 'You have been waiting 20 minutes for a bus that comes at random, every 15 minutes on average, with the same chance every minute. What do you know now?'
      },
      options: [
        { de: 'Die Chance für die nächste Minute ist wie am Anfang.', zh: '下一分钟的机会和开始时一样。', en: 'The chance for the next minute is as at the beginning.' },
        { de: 'Er muss jetzt sofort kommen.', zh: '它现在必须马上来。', en: 'It must come right now.' },
        { de: 'Er kommt heute nicht mehr.', zh: '今天不会来了。', en: 'It will not come today any more.' }
      ],
      answer: 0,
      explain: { de: 'Wie bei der Schnecke: Die Vergangenheit ändert die Chance nicht.', zh: '和海螺一样：过去不改变机会。', en: 'As with the whelk: the past does not change the chance.' }
    },
    {
      q: {
        de: 'Auf einer Insel fliegen die Krähen höher, als die Rechnung sagt. Was macht man als Wissenschaftler zuerst?',
        zh: '某岛的乌鸦飞得比计算的高。科学家首先该做什么？',
        en: 'On an island the crows fly higher than the calculation says. What does a scientist do first?'
      },
      options: [
        { de: 'die Krähen für dumm erklären', zh: '断定乌鸦很笨', en: 'declare the crows stupid' },
        { de: 'die Messung wegwerfen', zh: '把测量扔掉', en: 'throw away the measurement' },
        { de: 'prüfen, was im Modell fehlt, etwa ein weicherer Boden', zh: '检查模型漏了什么，例如地面更软', en: 'check what is missing in the model, such as softer ground' }
      ],
      answer: 2,
      explain: { de: 'Abweichungen sind oft das Spannendste.', zh: '偏差往往最有意思。', en: 'Deviations are often the most exciting part.' }
    }
  ],
  ledger: [
    { v: 18.6, calc: () => 1 + 20.4 / 1.16, note: '' },
    { v: 37.2, calc: () => 2 * (1 + 20.4 / 1.16), note: 'm' },
    { v: 10.4, calc: () => 1 + 20.4 / 2.16, note: '' },
    { v: 31.3, calc: () => 3 * (1 + 20.4 / 2.16), note: 'm' },
    { v: 5.9, calc: () => 1 + 20.4 / 4.16, note: '' },
    { v: 29.5, calc: () => 5 * (1 + 20.4 / 4.16), note: 'm' },
    { v: 3.8, calc: () => Math.floor(10 * (1 + 20.4 / 7.16)) / 10, note: '' },
    { v: 30.8, calc: () => 8 * (1 + 20.4 / 7.16), note: 'm' },
    { v: 2.8, calc: () => 1 + 20.4 / 11.16, note: '' },
    { v: 33.9, calc: () => 12 * (1 + 20.4 / 11.16), note: 'm' },
    { v: 32, calc: () => 100 * 0.75 ** 4, note: '' },
    { v: 24, calc: () => 100 * 0.75 ** 5, note: '' }
  ]
});
