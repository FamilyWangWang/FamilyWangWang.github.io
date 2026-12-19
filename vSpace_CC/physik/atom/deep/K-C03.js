/* K-C03 · Wissen: Die Halbwertszeit / 半衰期 / Half-life */
Lab.deep({
  id: 'K-C03',
  lead: {
    de: 'Wann ein einzelner instabiler Atomkern zerfällt, ist reiner Zufall. Bei sehr vielen Kernen derselben Sorte aber gilt ein strenges Gesetz: Nach der [[halbwertszeit]] T½ ist genau die Hälfte übrig, nach der nächsten wieder die Hälfte davon, und so weiter. Die Menge nimmt also ab wie **(½)ⁿ**.',
    zh: '单个不稳定原子核何时衰变，完全是偶然的。但同一种原子核数量很多时，却有一条严格的规律：经过一个[[halbwertszeit]] T½ 后恰好剩下一半，再经过一个又剩下其中的一半，依此类推。数量因此按 **(½)ⁿ** 减少。',
    en: 'When a single unstable nucleus decays is pure chance. But for very many nuclei of the same kind a strict law holds: after the [[halbwertszeit]] T½ exactly half is left, after the next one half of that again, and so on. The amount therefore shrinks like **(½)ⁿ**.'
  },
  seen: {
    de: `Zuerst hast du Würfel geworfen: 600 Würfel standen für 600 Kerne, und bei jedem Wurf schied jeder Würfel mit einer Sechs aus. Die Wahrscheinlichkeit dafür ist bei jedem Würfel ein Sechstel, also bleiben im Mittel fünf Sechstel übrig. Eine typische Tabelle sieht so aus (erwartete Werte, deine Zahlen weichen ein wenig ab):

<table><tr><th>Würfe n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>übrig</td><td>600</td><td>500</td><td>417</td><td>347</td><td>289</td></tr></table>

Nach etwa 4 Würfen waren es höchstens 300. Dann hast du weitergewürfelt, und wieder dauerte es etwa 4 Würfe, bis nur noch 150 übrig waren. Es kommt nicht darauf an, ob du mit 600 oder mit 300 Würfeln startest: Die Zeit bis zur Hälfte bleibt gleich.

Danach kamen echte Kerne: Barium-137m aus einem Isotopengenerator, gemessen mit dem Zählrohr. Du hast den Zeitraffer ×10 benutzt und mit der Messmarke zwei Zeiten gesucht. Die Zählrate (ohne [[nulleffekt]]) war nach etwa 150 s auf die Hälfte gesunken und nach weiteren 150 s auf ein Viertel. Der genaue Wert ist T½ = 2,55 min, das sind 153 s. Die Messpunkte lagen nicht genau auf der Kurve, sondern streuten um sie herum.`,
    zh: `你先掷了骰子：600 个骰子代表 600 个原子核，每掷一次，掷出六点的骰子就被拿走。每个骰子被拿走的概率是六分之一，所以平均剩下六分之五。一张典型的表格如下（期望值，你的数据会略有不同）：

<table><tr><th>掷的次数 n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>剩下</td><td>600</td><td>500</td><td>417</td><td>347</td><td>289</td></tr></table>

大约掷 4 次后，剩下的不超过 300 个。然后你继续掷，又大约掷 4 次，剩下的就不超过 150 个了。从 600 个还是从 300 个开始都没有关系：减到一半所需的时间始终相同。

接着是真正的原子核：来自同位素发生器的钡-137m，用计数管测量。你用了快进 ×10，并用测量标记找出两个时刻。计数率（扣除[[nulleffekt]]）大约在 150 s 后降到一半，再过 150 s 降到四分之一。准确值是 T½ = 2.55 min，也就是 153 s。测量点并不恰好落在曲线上，而是在曲线周围分散。`,
    en: `First you threw dice: 600 dice stood for 600 nuclei, and with every throw each die showing a six dropped out. The probability of that is one sixth for each die, so on average five sixths remain. A typical table looks like this (expected values, your numbers differ a little):

<table><tr><th>throws n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>left</td><td>600</td><td>500</td><td>417</td><td>347</td><td>289</td></tr></table>

After about 4 throws at most 300 were left. Then you kept throwing, and again it took about 4 throws until only 150 were left. It does not matter whether you start with 600 or with 300 dice: the time to half stays the same.

Then came real nuclei: barium-137m from an isotope generator, measured with the counter tube. You used the time-lapse ×10 and looked for two times with the mark. The count rate (without [[nulleffekt|background]]) had fallen to half after about 150 s and to a quarter after another 150 s. The exact value is T½ = 2.55 min, which is 153 s. The data points did not lie exactly on the curve but scattered around it.`
  },
  why: {
    de: `Der Schlüssel ist ein Satz, der sich seltsam anhört: **Ein Kern altert nicht.** Er hat in jeder Sekunde dieselbe Wahrscheinlichkeit zu zerfallen, egal ob er eben erst entstanden ist oder schon eine Stunde existiert. Beim Würfeln ist es genauso: Ein Würfel, der schon fünfmal keine Sechs gezeigt hat, hat im nächsten Wurf wieder nur die Chance von einem Sechstel.

Daraus folgt das Gesetz. Wenn jeder Kern in einem Zeitabschnitt dieselbe Zerfallswahrscheinlichkeit hat, dann zerfällt in diesem Abschnitt immer derselbe **Bruchteil** der noch vorhandenen Kerne, nicht dieselbe Anzahl. Viele Kerne ergeben viele Zerfälle, wenige Kerne wenige. Darum wird die Abnahme mit der Zeit immer langsamer, die Kurve läuft flach aus und erreicht nie ganz die Null.

Dass der Bruchteil bei vielen Kernen so genau stimmt, liegt an der großen Zahl. Wirfst du nur 6 Würfel, kann der Zufall alles durcheinanderbringen. Bei 600 Würfeln weicht das Ergebnis kaum vom Erwartungswert ab, und in einer Probe mit Billionen Kernen ist die Abweichung nicht mehr messbar. Die kleinen Abweichungen, die du in der Kurve gesehen hast, sind der Rest des Zufalls.

Die Halbwertszeit ist die Zeit, nach der die Hälfte der Kerne zerfallen ist. Sie ist für jede Sorte eine feste Eigenschaft, die sich durch Erhitzen, Abkühlen oder chemische Reaktionen praktisch nicht verändern lässt. Beim Würfeln liegt sie bei etwa 3,8 Würfen, denn nach 3,8 Würfen ergibt (5/6)^3,8 etwa ½. Die Zählrate eines Präparats ist proportional zur [[aktivitaet]] A, also zur Zahl der Zerfälle pro Sekunde (Einheit [[becquerel]]). Sie sinkt daher im selben Takt wie die Zahl der noch nicht zerfallenen Kerne.

Wichtig: Die Halbwertszeit sagt nichts über einen einzelnen Kern. Sie sagt nur, dass bei sehr vielen Kernen nach T½ etwa die Hälfte zerfallen ist.`,
    zh: `关键是一句听起来奇怪的话：**原子核不会“变老”。**无论它刚刚产生还是已经存在了一个小时，它在每一秒衰变的概率都相同。掷骰子也是这样：一个骰子即使已经五次没有掷出六点，下一次掷出六点的机会仍然只有六分之一。

规律由此而来。如果每个原子核在一段时间内衰变的概率相同，那么在这段时间内衰变的总是剩余原子核的同一个**比例**，而不是同一个数量。原子核多，衰变就多；原子核少，衰变就少。所以减少得越来越慢，曲线逐渐变平，永远不会完全降到零。

原子核很多时，这个比例才如此精确，这是大数的缘故。只掷 6 个骰子，偶然性可以把结果搅得面目全非；掷 600 个骰子，结果几乎不偏离期望值；而在含有万亿个原子核的样品中，这种偏差已经测不出来了。你在曲线上看到的小偏差，就是偶然性留下的余波。

半衰期就是一半原子核发生衰变所需的时间。它是每种原子核固有的性质，加热、冷却或化学反应实际上都无法改变。掷骰子时它约为 3.8 次，因为掷 3.8 次后 (5/6)^3.8 约等于 ½。样品的计数率与[[aktivitaet]] A 成正比，也就是与每秒衰变的次数成正比（单位[[becquerel]]）。所以它与尚未衰变的原子核数量以同样的节奏下降。

重要的是：半衰期对单个原子核什么也没有说。它只说明，原子核数量很多时，经过 T½ 大约有一半发生了衰变。`,
    en: `The key is a sentence that sounds odd: **a nucleus does not age.** In every second it has the same probability of decaying, whether it has just been formed or has existed for an hour. Dice work the same way: a die that has shown no six five times in a row still has only a one-in-six chance on the next throw.

The law follows from that. If every nucleus has the same decay probability in a given time interval, then in that interval the same **fraction** of the nuclei still present decays, not the same number. Many nuclei give many decays, few nuclei few. So the decrease gets slower and slower, the curve flattens out and never quite reaches zero.

The fraction is so exact for many nuclei because of the large number. With only 6 dice, chance can throw everything into disorder. With 600 dice the result hardly differs from the expected value, and in a sample with trillions of nuclei the deviation can no longer be measured. The small deviations you saw in the curve are what is left of the chance.

The half-life is the time after which half of the nuclei have decayed. For each kind it is a fixed property that is practically unaffected by heating, cooling or chemical reactions. For the dice it is about 3.8 throws, since after 3.8 throws (5/6)^3.8 is about ½. The count rate of a sample is proportional to the [[aktivitaet]] A, the number of decays per second (unit [[becquerel]]). So it falls in step with the number of nuclei not yet decayed.

Important: the half-life says nothing about a single nucleus. It only says that with very many nuclei about half have decayed after T½.`
  },
  formula: {
    intro: {
      de: 'Jede Halbwertszeit halbiert den Rest. Wie viele Halbwertszeiten vergangen sind, ergibt sich aus der Zeit t geteilt durch T½. Das ist die Hochzahl der Hälfte.',
      zh: '每经过一个半衰期，剩下的就减半。已经过去了多少个半衰期，由时间 t 除以 T½ 得到，这就是 ½ 的指数。',
      en: 'Every half-life halves what is left. How many half-lives have passed is the time t divided by T½. That is the exponent of the half.'
    },
    eq: 'A(t) = A₀ · (1/2)^(t / T½)',
    read: {
      de: 'A von t gleich A null mal ein Halbes hoch t durch T-Halb. Dasselbe Gesetz gilt für die Zahl N der noch nicht zerfallenen Kerne.',
      zh: 'A(t) 等于 A₀ 乘以 ½ 的 t/T½ 次方。同样的规律也适用于尚未衰变的原子核数 N。',
      en: 'A of t equals A zero times one half to the power t over T-half. The same law holds for the number N of nuclei not yet decayed.'
    },
    symbols: [
      ['A(t)', { de: 'Aktivität zur Zeit t in Becquerel (Bq): Zerfälle pro Sekunde', zh: 't 时刻的活度，单位贝可勒尔（Bq）：每秒衰变次数', en: 'activity at time t in becquerel (Bq): decays per second' }],
      ['A₀', { de: 'Aktivität zu Beginn (t = 0) in Bq', zh: '开始时（t = 0）的活度，单位 Bq', en: 'activity at the start (t = 0) in Bq' }],
      ['t', { de: 'vergangene Zeit, in derselben Einheit wie T½', zh: '经过的时间，单位与 T½ 相同', en: 'elapsed time, in the same unit as T½' }],
      ['T½', { de: 'Halbwertszeit, z. B. in s, min oder Jahren', zh: '半衰期，例如用 s、min 或年表示', en: 'half-life, e.g. in s, min or years' }]
    ],
    example: {
      de: `Eine Barium-137m-Probe hat zu Beginn A₀ = 800 Bq, T½ = 2,55 min. Wie groß ist die Aktivität nach t = 7,65 min?

Zuerst die Zahl der Halbwertszeiten: 7,65 min / 2,55 min = 3. Dann A = 800 Bq · (½)³ = 800 Bq · ⅛ = **100 Bq**.

Probe mit dem Rest: 800 Bq nach der ersten Halbwertszeit 400 Bq, nach der zweiten 200 Bq, nach der dritten 100 Bq. Beide Wege führen zum selben Ergebnis.

Wichtig: t und T½ müssen in derselben Einheit stehen. Rechnest du t in Sekunden und T½ in Minuten, kommt Unsinn heraus.`,
      zh: `一个钡-137m 样品开始时 A₀ = 800 Bq，T½ = 2.55 min。经过 t = 7.65 min 后，活度是多少？

先求半衰期的个数：7.65 min / 2.55 min = 3。于是 A = 800 Bq · (½)³ = 800 Bq · ⅛ = **100 Bq**。

用逐次减半来检验：800 Bq，第一个半衰期后 400 Bq，第二个后 200 Bq，第三个后 100 Bq。两种方法结果相同。

注意：t 和 T½ 必须用同一个单位。如果 t 用秒、T½ 用分钟，结果就不对了。`,
      en: `A barium-137m sample has A₀ = 800 Bq at the start, T½ = 2.55 min. How large is the activity after t = 7.65 min?

First the number of half-lives: 7.65 min / 2.55 min = 3. Then A = 800 Bq · (½)³ = 800 Bq · ⅛ = **100 Bq**.

Check by halving step by step: 800 Bq, after the first half-life 400 Bq, after the second 200 Bq, after the third 100 Bq. Both ways give the same result.

Important: t and T½ must be in the same unit. If you take t in seconds and T½ in minutes, the result is nonsense.`
    },
    deeper: {
      de: 'Warum gerade „½ hoch t durch T½“? Wenn nach jeder Zeit T½ der Rest mit ½ multipliziert wird, dann wird er nach 2 · T½ mit ½ · ½ multipliziert, nach 3 · T½ mit ½ · ½ · ½. Der Exponent zählt also die Halbwertszeiten, und das gilt auch für Zeiten, die keine ganzen Vielfachen von T½ sind. Nach einer halben Halbwertszeit ist nicht „ein Viertel“ weg, sondern der Rest mit etwa 0,71 multipliziert, denn 0,71 · 0,71 ergibt etwa ½.',
      zh: '为什么恰好是“½ 的 t/T½ 次方”？每经过时间 T½，剩余部分乘以 ½；经过 2 · T½，就乘以 ½ · ½；经过 3 · T½，就乘以 ½ · ½ · ½。所以指数就是在数半衰期的个数，对于不是 T½ 整数倍的时间同样成立。经过半个半衰期，并不是“少了四分之一”，而是剩余部分乘以约 0.71，因为 0.71 · 0.71 约等于 ½。',
      en: 'Why exactly "one half to the power t over T½"? If after each time T½ what is left is multiplied by ½, then after 2 · T½ it is multiplied by ½ · ½, after 3 · T½ by ½ · ½ · ½. The exponent counts the half-lives, and that also holds for times that are not whole multiples of T½. After half a half-life it is not "a quarter" that is gone; what is left is multiplied by about 0.71, because 0.71 · 0.71 is about ½.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach zwei Halbwertszeiten ist alles zerfallen.“', zh: '“经过两个半衰期，全部都衰变完了。”', en: '"After two half-lives everything has decayed."' },
      fix: {
        de: 'Nach der ersten Halbwertszeit ist noch die Hälfte da, nach der zweiten noch ein Viertel, nach der dritten ein Achtel. Es bleibt immer ein Rest, der nur kleiner wird.',
        zh: '第一个半衰期后还剩一半，第二个后还剩四分之一，第三个后还剩八分之一。总会剩下一部分，只是越来越少。',
        en: 'After the first half-life half is still there, after the second a quarter, after the third an eighth. There is always a remainder, it just gets smaller.'
      }
    },
    {
      claim: { de: '„Ein Kern, der schon lange da ist, muss bald zerfallen.“', zh: '“存在了很久的原子核，很快就要衰变了。”', en: '"A nucleus that has been there for a long time must decay soon."' },
      fix: {
        de: 'Ein Kern altert nicht. Seine Wahrscheinlichkeit, in der nächsten Sekunde zu zerfallen, ist immer gleich, egal wie lange er schon existiert. Wie bei einem Würfel, der lange keine Sechs gezeigt hat: Er „schuldet“ dir keine.',
        zh: '原子核不会“变老”。无论它已经存在了多久，它在下一秒衰变的概率始终相同。就像一个很久没掷出六点的骰子：它并不“欠”你一个六点。',
        en: 'A nucleus does not age. Its probability of decaying in the next second is always the same, however long it has existed. Like a die that has shown no six for a long time: it does not "owe" you one.'
      }
    },
    {
      claim: { de: '„Bei zwei Halbwertszeiten ist die halbe Probe weg, denn jede nimmt die Hälfte der Anfangsmenge weg.“', zh: '“两个半衰期后，样品只剩一半，因为每个半衰期都拿走起始量的一半。”', en: '"After two half-lives half the sample is gone, since each one takes away half of the starting amount."' },
      fix: {
        de: 'Jede Halbwertszeit halbiert die Menge, die **gerade noch da ist**, nicht die Anfangsmenge. Aus 800 werden 400, dann 200, nicht 0. Nach zwei Halbwertszeiten ist ein Viertel übrig, drei Viertel sind zerfallen.',
        zh: '每个半衰期减半的是**当时还剩的**量，而不是起始量。800 变成 400，再变成 200，而不是 0。两个半衰期后剩下四分之一，四分之三已经衰变。',
        en: 'Each half-life halves the amount that is **still there**, not the starting amount. 800 becomes 400, then 200, not 0. After two half-lives a quarter is left, three quarters have decayed.'
      }
    },
    {
      claim: { de: '„Die Halbwertszeit sagt, wann ein bestimmter Kern zerfällt.“', zh: '“半衰期说明某个原子核什么时候衰变。”', en: '"The half-life tells when a particular nucleus decays."' },
      fix: {
        de: 'Für einen einzelnen Kern sagt sie nichts. Er kann in der nächsten Sekunde zerfallen oder erst nach sehr vielen Halbwertszeiten. Die Halbwertszeit beschreibt nur, wie sich sehr viele Kerne zusammen verhalten.',
        zh: '对单个原子核来说，它什么也没有说明。它可能在下一秒就衰变，也可能要等很多个半衰期之后才衰变。半衰期只描述大量原子核整体的行为。',
        en: 'For a single nucleus it says nothing. It may decay in the next second or only after very many half-lives. The half-life only describes how very many nuclei behave together.'
      }
    }
  ],
  life: {
    de: `**Altersbestimmung:** Lebewesen nehmen ständig Kohlenstoff auf, darunter ein winziger, fast gleichbleibender Anteil des radioaktiven C-14. Stirbt das Lebewesen, kommt kein neues C-14 mehr hinzu, und der Anteil sinkt mit T½ = 5730 Jahren. Aus dem Rest im Holz oder Knochen schließt man auf das Alter. Das klappt für einige Zehntausend Jahre, danach ist zu wenig C-14 übrig.

**Medizin:** Für Untersuchungen nimmt man gern Stoffe mit kurzer Halbwertszeit, etwa Technetium-99m mit etwa 6 Stunden. Es strahlt nach dem Test bald nicht mehr nennenswert. Iod-131 mit 8 Tagen wird bei Schilddrüsenerkrankungen eingesetzt.

**Atommüll:** Uran-238 hat eine Halbwertszeit von 4,5 Milliarden Jahren, manche Spaltprodukte dagegen nur Jahre. Je länger T½, desto länger muss man ein Lager sicher halten, aber desto geringer ist auch die Aktivität pro Menge.

Wie man sich vor Strahlung schützt, zeigt dir die nächste Lektion „Strahlenschutz“.`,
    zh: `**年代测定：**生物不断吸收碳，其中有极少量、几乎不变的放射性 C-14。生物死亡后不再有新的 C-14 加入，其比例按 T½ = 5730 年下降。根据木头或骨头中剩下的量，就能推算它的年代。这对几万年以内有效，再久，C-14 就剩得太少了。

**医学：**检查时常用半衰期短的物质，例如半衰期约 6 小时的锝-99m。检查结束后它很快就不再有明显的辐射。半衰期 8 天的碘-131 用于治疗甲状腺疾病。

**核废料：**铀-238 的半衰期是 45 亿年，而有些裂变产物只有几年。T½ 越长，储存库需要安全保持的时间就越长，但每单位质量的活度也越低。

怎样防护辐射，下一课“辐射防护”会告诉你。`,
    en: `**Dating:** living things constantly take up carbon, including a tiny, almost constant share of radioactive C-14. When the organism dies, no new C-14 arrives and the share falls with T½ = 5730 years. From what is left in the wood or bone one finds the age. This works for some tens of thousands of years; after that too little C-14 is left.

**Medicine:** for examinations one likes substances with a short half-life, such as technetium-99m with about 6 hours. After the test it soon no longer radiates noticeably. Iodine-131 with 8 days is used for thyroid diseases.

**Nuclear waste:** uranium-238 has a half-life of 4.5 billion years, while some fission products have only years. The longer T½, the longer a store must be kept safe, but the lower is also the activity per amount.

How to protect yourself from radiation is shown in the next lesson, "Radiation protection".`
  },
  quiz: [
    {
      q: {
        de: 'Eine Barium-137m-Probe (T½ = 2,55 min) hat zu Beginn eine Aktivität von 800 Bq. Wie groß ist sie nach 7,65 min (ohne Nulleffekt)?',
        zh: '一个钡-137m 样品（T½ = 2.55 min）开始时活度为 800 Bq。7.65 min 后（不计本底）活度是多少？',
        en: 'A barium-137m sample (T½ = 2.55 min) has an activity of 800 Bq at the start. How large is it after 7.65 min (without background)?'
      },
      options: [
        { de: '100 Bq', zh: '100 Bq', en: '100 Bq' },
        { de: '400 Bq', zh: '400 Bq', en: '400 Bq' },
        { de: '267 Bq', zh: '267 Bq', en: '267 Bq' },
        { de: '0 Bq', zh: '0 Bq', en: '0 Bq' }
      ],
      answer: 0,
      explain: { de: '7,65 min sind genau 3 Halbwertszeiten: 800 Bq · ⅛ = 100 Bq. 400 Bq wäre der Wert nach nur einer Halbwertszeit; 0 Bq erreicht die Aktivität nie.', zh: '7.65 min 恰好是 3 个半衰期：800 Bq · ⅛ = 100 Bq。400 Bq 是仅过一个半衰期的值；活度永远不会到 0 Bq。', en: '7.65 min is exactly 3 half-lives: 800 Bq · ⅛ = 100 Bq. 400 Bq would be the value after only one half-life; the activity never reaches 0 Bq.' }
    },
    {
      q: {
        de: 'Du startest einen Würfelversuch mit 60 statt 600 Würfeln (jede Sechs scheidet aus). Etwa nach wie vielen Würfen sind ungefähr 30 übrig?',
        zh: '你用 60 个而不是 600 个骰子做实验（掷出六点就被拿走）。大约掷多少次后，还剩约 30 个？',
        en: 'You start a dice experiment with 60 instead of 600 dice (each six drops out). After about how many throws are roughly 30 left?'
      },
      options: [
        { de: 'nach etwa 4 Würfen', zh: '大约 4 次之后', en: 'after about 4 throws' },
        { de: 'nach etwa 40 Würfen', zh: '大约 40 次之后', en: 'after about 40 throws' },
        { de: 'nach etwa 1 Wurf', zh: '大约 1 次之后', en: 'after about 1 throw' }
      ],
      answer: 0,
      explain: { de: 'Die Zeit bis zur Hälfte hängt nicht von der Anfangszahl ab, nur von der Wahrscheinlichkeit pro Wurf: etwa 3,8 Würfe, also gerundet 4. Bei nur 60 Würfeln streut das Ergebnis allerdings stärker.', zh: '减到一半所需的时间与起始数量无关，只取决于每次掷骰的概率：约 3.8 次，约等于 4 次。只有 60 个骰子时，结果的偏差会更大。', en: 'The time to half does not depend on the starting number, only on the probability per throw: about 3.8 throws, so roughly 4. With only 60 dice the result scatters more, though.' }
    },
    {
      q: {
        de: 'Von 1000 Iod-131-Kernen (T½ = 8 Tage) sind nach 16 Tagen noch etwa wie viele nicht zerfallen?',
        zh: '1000 个碘-131 原子核（T½ = 8 天）在 16 天后，大约还有多少个没有衰变？',
        en: 'Of 1000 iodine-131 nuclei (T½ = 8 days), roughly how many have not decayed after 16 days?'
      },
      options: [
        { de: 'etwa 250', zh: '约 250 个', en: 'about 250' },
        { de: 'etwa 500', zh: '约 500 个', en: 'about 500' },
        { de: 'etwa 125', zh: '约 125 个', en: 'about 125' },
        { de: 'genau 0', zh: '恰好 0 个', en: 'exactly 0' }
      ],
      answer: 0,
      explain: { de: '16 Tage sind 2 Halbwertszeiten: 1000 · ¼ = 250. Der Wert gilt im Mittel; bei so wenigen Kernen kann die tatsächliche Zahl etwas abweichen.', zh: '16 天是 2 个半衰期：1000 · ¼ = 250。这是平均值；原子核这么少时，实际数目可能略有偏差。', en: '16 days are 2 half-lives: 1000 · ¼ = 250. This is the average; with so few nuclei the actual number may differ a little.' }
    }
  ],
  ledger: [
    { v: 500, calc: () => 600 * 5 / 6, note: 'dice left after 1 throw (expected)' },
    { v: 417, calc: () => Math.round(600 * Math.pow(5 / 6, 2)), note: 'dice left after 2 throws' },
    { v: 347, calc: () => Math.round(600 * Math.pow(5 / 6, 3)), note: 'dice left after 3 throws' },
    { v: 289, calc: () => Math.round(600 * Math.pow(5 / 6, 4)), note: 'dice left after 4 throws' },
    { v: 153, calc: () => 2.55 * 60, approx: true, note: 'T½ of Ba-137m in s' },
    { v: 3.8, calc: () => Math.log(2) / Math.log(6 / 5), approx: true, note: 'dice half-life in throws' },
    { v: 0.71, calc: () => Math.sqrt(0.5), approx: true, note: 'factor after half a half-life' },
    { v: 7.65, calc: () => 3 * 2.55, note: 'three half-lives in min' },
    { v: 3, calc: () => 7.65 / 2.55, note: 'number of half-lives' },
    { v: 100, calc: () => 800 / 8, note: 'A after 3 half-lives' },
    { v: 400, calc: () => 800 / 2, note: 'A after 1 half-life' },
    { v: 200, calc: () => 800 / 4, note: 'A after 2 half-lives' },
    { v: 267, calc: () => Math.round(800 / 3), note: 'wrong quiz option (800/3)' },
    { v: 250, calc: () => 1000 / 4, note: 'quiz 3' },
    { v: 125, calc: () => 1000 / 8, note: 'quiz 3 wrong option' },
    { v: 16, calc: () => 2 * 8, note: 'quiz 3: two half-lives in days' }
  ]
});
