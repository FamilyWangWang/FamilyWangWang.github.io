/* HS-C04 · Wissen: Wenn Kreise sich wieder treffen */
Lab.deep({
  id: 'HS-C04',
  lead: {
    de: 'Zwei Zählungen laufen nebeneinander und treffen sich erst nach 52 Jahren wieder. Dahinter steckt das kleinste gemeinsame Vielfache. Es regelt auch Busfahrpläne, Zahnräder und Planeten.',
    zh: '两种计数并排走，要过 52 年才重新相遇。背后是最小公倍数。公交时刻表、齿轮和行星也都遵守它。',
    en: 'Two counts run side by side and only meet again after 52 years. Behind this is the least common multiple. It also governs bus timetables, gear wheels and planets.'
  },
  seen: {
    de: '<table><tr><th>Räder</th><th>Treffen nach</th></tr><tr><td>4 und 6</td><td>12</td></tr><tr><td>5 und 6</td><td>30</td></tr><tr><td>8 und 12</td><td>24</td></tr><tr><td>13 und 20</td><td>260 Tage</td></tr><tr><td>260 und 365</td><td>18 980 Tage</td></tr></table>\n\n18 980 Tage sind 52 Jahre zu 365 Tagen und 73 Runden zu 260 Tagen. Am Neujahrstag rückte das 260er-Rad jedes Jahr um 105 Tage weiter.',
    zh: '<table><tr><th>轮子</th><th>重逢需要</th></tr><tr><td>4 和 6</td><td>12</td></tr><tr><td>5 和 6</td><td>30</td></tr><tr><td>8 和 12</td><td>24</td></tr><tr><td>13 和 20</td><td>260 天</td></tr><tr><td>260 和 365</td><td>18 980 天</td></tr></table>\n\n18 980 天是 52 个 365 天的年，也是 73 圈 260 天。每到新年，260 日轮就比上一年前进 105 天。',
    en: '<table><tr><th>wheels</th><th>meeting after</th></tr><tr><td>4 and 6</td><td>12</td></tr><tr><td>5 and 6</td><td>30</td></tr><tr><td>8 and 12</td><td>24</td></tr><tr><td>13 and 20</td><td>260 days</td></tr><tr><td>260 and 365</td><td>18,980 days</td></tr></table>\n\n18,980 days are 52 years of 365 days and 73 rounds of 260 days. On New Year’s Day the 260 wheel moved on by 105 days every year.'
  },
  why: {
    de: '**Warum treffen sich die Marken nicht schon früher?** Das erste Rad steht nach 260, 520, 780 … Tagen am Anfang, das zweite nach 365, 730, 1095 … Nur eine Zahl, die in beiden Reihen steht, bringt beide zusammen. Die kleinste davon ist 18 980.\n\n**Warum nicht 260 · 365?** Auch das ist ein gemeinsames Vielfaches, aber nicht das kleinste. Beide Zahlen enthalten die 5: 260 = 5 · 52 und 365 = 5 · 73. Diese 5 muss man nur einmal zählen: 5 · 52 · 73. Je mehr zwei Zahlen gemeinsam haben, desto früher treffen sie sich.\n\n**Warum haben 13 und 20 eine so lange Runde?** Sie haben keinen gemeinsamen Teiler außer 1. Solche Zahlen nennt man **teilerfremd**. Dann läuft man durch wirklich alle 260 Paare, bevor sich eines wiederholt. Jeder Tag bekommt einen eigenen Namen. Mit 10 und 20 gäbe es nur 20 verschiedene Paare.\n\n**Weshalb gerade 260 Tage?** Das weiß niemand sicher. Es gibt mehrere Vorschläge: neun Monate einer Schwangerschaft, die Zeit zwischen Aussaat und Ernte oder einfach 13 mal 20, zwei wichtige Zahlen der Maya. Vielleicht gefiel gerade, dass so vieles zusammenpasste.\n\n**Warum zwanzig Tagesnamen?** Die Maya zählten in Zwanzigerschritten, wahrscheinlich mit Fingern und Zehen. Ein Punkt bedeutete eins, ein Strich fünf, und es gab ein eigenes Zeichen für **null**. Das hatten die Römer nie.\n\n**Passt der Haab genau zur Sonne?** Nicht ganz. Ein Sonnenjahr dauert rund 365,24 Tage. Mit genau 365 verschiebt sich der Kalender alle vier Jahre um fast einen Tag. In 52 Jahren macht das etwa 13 Tage. Die Maya beobachteten den Himmel sehr genau und haben das wahrscheinlich bemerkt. Trotzdem ließen sie die Zählung ungestört weiterlaufen. Wir fügen stattdessen Schalttage ein.\n\n**Warum hat der Haab Reste?** Er bestand aus 18 Abschnitten mit je 20 Tagen, das sind 360. Die übrigen 5 Tage galten als heikle Zeit. Auch hier sieht man, wie die Zahl 20 und der Lauf der Sonne nicht glatt zusammengehen.\n\n**Wozu brauchte man noch eine dritte Zählung?** Nach 52 Jahren wiederholt sich alles. Steht auf einem Stein nur die Kalenderrunde, könnte sie 52 oder 104 Jahre älter sein. Für die Geschichte der Könige war das zu ungenau. Die Lange Zählung nummeriert deshalb jeden Tag fortlaufend, ähnlich wie ein Kilometerzähler.\n\n**Und der Weltuntergang 2012?** Im Dezember 2012 sprang die große Stelle dieses Zählers um, nach 13 mal 144 000 Tagen. Auf Maya-Inschriften stehen sogar Daten, die viel später liegen. Wer an ein Ende glaubt, notiert keine Termine danach.\n\n**Gibt es die Maya noch?** Ja. Mehrere Millionen Menschen in Mexiko, Guatemala und den Nachbarländern sprechen Maya-Sprachen. In einigen Dörfern im Hochland von Guatemala zählen Kalenderkundige die 260 Tage bis heute.\n\n**Wie findet man das Vielfache ohne langes Aufschreiben?** Man zerlegt beide Zahlen in Primzahlen: 260 = 2 · 2 · 5 · 13 und 365 = 5 · 73. Nun nimmt man jeden Faktor so oft, wie er in einer der beiden Zahlen höchstens vorkommt: 2 · 2 · 5 · 13 · 73. Das ergibt wieder 18 980. So klappt es auch mit drei oder mehr Rädern.\n\n**Warum trägt der Neujahrstag immer andere Zahlen?** 365 Tage sind eine ganze Runde des 260er-Rades und 105 Tage dazu. Beim Zyklus aus 13 Zahlen bleibt Rest 1, denn 365 = 28 · 13 + 1. Die Zahl des Neujahrstags wächst also jedes Jahr um eins. Bei den 20 Namen bleibt Rest 5. Deshalb kamen nur vier der zwanzig Namen als Jahresanfang vor. Die Gelehrten konnten so Jahre nach ihrem ersten Tag benennen.\n\n**Gab es diese Zahnräder wirklich?** Nein. Die Maya bauten keine Kalendermaschine aus Rädern. Die Räder sind eine heutige Zeichnung, die das Zählen anschaulich macht. In den erhaltenen Büchern stehen Tabellen aus Punkten, Strichen und Bildzeichen. Ein Modell darf anders aussehen als das Original, solange es dieselben Regeln befolgt.\n\n**Woher wissen wir, welchem unserer Tage ein Maya-Datum entspricht?** Dafür braucht man Ereignisse, die in beiden Kalendern stehen. Spanische Berichte aus dem 16. Jahrhundert nennen solche Tage. Dazu kommen Finsternisse und Messungen an altem Holz. Heute gelten zwei Umrechnungen als gut begründet, die sich nur um zwei Tage unterscheiden. Darum liest man für 2012 den 21. oder den 23. Dezember.\n\n**Was geschah nach 52 Jahren?** Von den Azteken in Zentralmexiko, die dieselben beiden Zählungen benutzten, ist ein großes Fest überliefert. Alle Feuer wurden gelöscht, und auf einem Berg entzündete man ein neues. Ein Mensch erlebte das meist nur ein einziges Mal bewusst mit.',
    zh: '**标记为什么不能更早相遇？** 第一个轮子在第 260、520、780……天回到起点，第二个在第 365、730、1095……天。只有同时出现在两个数列里的数，才能让两者碰在一起。其中最小的是 18 980。\n\n**为什么不是 260 × 365？** 那也是公倍数，但不是最小的。两个数都含有 5：260 = 5 × 52，365 = 5 × 73。这个 5 只需算一次：5 × 52 × 73。两个数共有的因数越多，相遇就越早。\n\n**为什么 13 和 20 的一圈那么长？** 除了 1，它们没有公因数，这样的数叫**互质**。于是要走遍全部 260 种搭配，才会有重复，每一天都有自己的名字。如果是 10 和 20，就只有 20 种不同的搭配。\n\n**为什么偏偏是 260 天？** 没有人确切知道。有几种说法：怀孕的九个月，从播种到收获的时间，或者就是 13 乘 20——玛雅人的两个重要数字。也许人们喜欢的正是它能和那么多事情对上。\n\n**为什么有二十个日名？** 玛雅人逢二十进一，很可能是用手指加脚趾来数。一个点表示一，一条横线表示五，而且有专门的符号表示**零**。罗马人从来没有。\n\n**哈布历与太阳完全吻合吗？** 不完全。一个太阳年约 365.24 天。如果正好用 365 天，日历每四年就差将近一天，52 年约差 13 天。玛雅人观测天空非常仔细，很可能注意到了这一点，但仍让计数不受干扰地继续。我们则加上闰日。\n\n**哈布历为什么有零头？** 它由 18 段组成，每段 20 天，共 360 天。剩下的 5 天被看作不安稳的日子。这里也能看出，20 这个数和太阳的运行并不能整齐地合在一起。\n\n**为什么还需要第三种计数？** 52 年后一切重复。石头上如果只刻着历法循环，它也可能再早 52 年或 104 年。对记录国王的历史来说，这太不精确。所以长历法给每一天连续编号，就像里程表。\n\n**那 2012 年的世界末日呢？** 2012 年 12 月，经过 13 个 144 000 天，这个计数器的大位翻了一次。玛雅铭文上甚至有晚得多的日期。相信末日的人，是不会记下末日以后的日期的。\n\n**玛雅人还在吗？** 在。墨西哥、危地马拉及邻国有几百万人说玛雅语言。在危地马拉高地的一些村庄，懂历法的人至今仍在数着这 260 天。\n\n**不用长长地列数，怎样求这个公倍数？** 把两个数分解成质数：260 = 2 × 2 × 5 × 13，365 = 5 × 73。每个因数按它在其中一个数里出现的最多次数来取：2 × 2 × 5 × 13 × 73，又得到 18 980。三个或更多轮子也能这样算。\n\n**为什么新年那天的数字总在变？** 365 天是 260 日轮的一整圈再加 105 天。对 13 个数字来说余 1，因为 365 = 28 × 13 + 1，所以新年那天的数字每年加一。对 20 个日名来说余 5，因此二十个日名中只有四个能当一年的开头。学者们就可以用第一天来给年份命名。\n\n**真的有过这些齿轮吗？** 没有。玛雅人并没有造过齿轮历法机。齿轮是今天画出来的，让计数一目了然。保存下来的书里，是用点、横线和图形符号写成的表格。模型可以和原物样子不同，只要遵守同样的规则。\n\n**怎样知道一个玛雅日期是我们的哪一天？** 这需要两种历法都记载的事件。16 世纪西班牙人的记录提到过这样的日子。此外还有日月食和对古木的测定。今天有两种换算被认为根据充分，只相差两天。所以关于 2012 年，有的书写 12 月 21 日，有的写 23 日。\n\n**52 年过后会怎样？** 墨西哥中部的阿兹特克人使用同样的两种计数，他们留下了一个盛大节日的记载。所有的火都要熄灭，再在一座山上点起新火。一个人一生多半只能清楚地经历一次。',
    en: '**Why do the marks not meet earlier?** The first wheel is at the start after 260, 520, 780 … days, the second after 365, 730, 1095 … Only a number that is in both sequences brings them together. The smallest of these is 18,980.\n\n**Why not 260 · 365?** That is a common multiple too but not the least. Both numbers contain the 5: 260 = 5 · 52 and 365 = 5 · 73. This 5 need only be counted once: 5 · 52 · 73. The more two numbers have in common, the earlier they meet.\n\n**Why do 13 and 20 have such a long round?** They have no common divisor except 1. Such numbers are called **coprime**. Then you really run through all 260 pairs before one is repeated. Every day gets a name of its own. With 10 and 20 there would only be 20 different pairs.\n\n**Why 260 days?** Nobody knows for certain. There are several suggestions: the nine months of a pregnancy, the time between sowing and harvest or simply 13 times 20, two important numbers of the Maya. Perhaps people liked just that so much fitted together.\n\n**Why twenty day names?** The Maya counted in steps of twenty, probably with fingers and toes. A dot meant one, a bar five, and there was a sign of its own for **zero**. The Romans never had that.\n\n**Does the Haab fit the Sun exactly?** Not quite. A solar year lasts about 365.24 days. With exactly 365 the calendar shifts by almost one day every four years. In 52 years this makes about 13 days. The Maya watched the sky very carefully and probably noticed this. Still they let the count run on undisturbed. We insert leap days instead.\n\n**Why does the Haab have a remainder?** It consisted of 18 sections of 20 days each, which is 360. The remaining 5 days were regarded as a delicate time. Here too you see how the number 20 and the course of the Sun do not go together smoothly.\n\n**What was a third count needed for?** After 52 years everything repeats. If a stone only shows the Calendar Round, it could be 52 or 104 years older. For the history of kings this was too vague. So the Long Count numbers every day in sequence, rather like a mileage counter.\n\n**And the end of the world in 2012?** In December 2012 the large place of this counter turned over, after 13 times 144,000 days. Maya inscriptions even contain dates that lie much later. Whoever believes in an end does not note down dates after it.\n\n**Do the Maya still exist?** Yes. Several million people in Mexico, Guatemala and the neighbouring countries speak Maya languages. In some villages in the highlands of Guatemala calendar experts count the 260 days to this day.\n\n**How do you find the multiple without writing long lists?** You split both numbers into primes: 260 = 2 · 2 · 5 · 13 and 365 = 5 · 73. Now you take every factor as often as it occurs at most in one of the two numbers: 2 · 2 · 5 · 13 · 73. This gives 18,980 again. It works like this with three or more wheels too.\n\n**Why does New Year’s Day always carry different numbers?** 365 days are one whole round of the 260 wheel and 105 days more. In the cycle of 13 numbers a remainder of 1 is left, for 365 = 28 · 13 + 1. So the number of New Year’s Day grows by one every year. With the 20 names a remainder of 5 is left. That is why only four of the twenty names occurred as the beginning of a year. In this way scholars could name years after their first day.\n\n**Did these gear wheels really exist?** No. The Maya did not build a calendar machine out of wheels. The wheels are a drawing of today that makes the counting easy to see. The surviving books contain tables of dots, bars and picture signs. A model may look different from the original as long as it follows the same rules.\n\n**How do we know which of our days a Maya date corresponds to?** For this you need events that are in both calendars. Spanish reports from the 16th century name such days. Eclipses and measurements on old wood are added. Today two conversions are regarded as well founded, and they differ by only two days. That is why you read 21 or 23 December for 2012.\n\n**What happened after 52 years?** A great festival is recorded for the Aztecs in central Mexico, who used the same two counts. All fires were put out, and a new one was lit on a mountain. A person mostly experienced this consciously only once.'
  },
  formula: {
    intro: { de: 'Kleinstes gemeinsames Vielfaches:', zh: '最小公倍数：', en: 'Least common multiple:' },
    eq: 'kgV(a, b) = a · b : ggT(a, b)',
    read: { de: 'Produkt geteilt durch den größten gemeinsamen Teiler.', zh: '乘积除以最大公因数。', en: 'Product divided by the greatest common divisor.' },
    symbols: [
      ['kgV', { de: 'kleinstes gemeinsames Vielfaches', zh: '最小公倍数', en: 'least common multiple' }],
      ['ggT', { de: 'größter gemeinsamer Teiler', zh: '最大公因数', en: 'greatest common divisor' }]
    ],
    example: { de: '260 · 365 : 5 = 18 980.', zh: '260 × 365 ÷ 5 = 18 980。', en: '260 · 365 : 5 = 18,980.' },
    deeper: {
      de: 'Auch die Venus beachteten die Maya: Nach rund 584 Tagen steht sie wieder gleich am Himmel. Fünf solche Runden sind 2920 Tage, genau acht Jahre zu 365 Tagen. Zwei Kalenderrunden, also 104 Jahre, sind 65 Venusrunden. Dann treffen sich sogar drei Räder.',
      zh: '玛雅人也关注金星：约 584 天后，它又回到天空中同样的位置。五圈是 2920 天，正好是八个 365 天的年。两个历法循环，即 104 年，是 65 圈金星周期。这时，连三个轮子都会相遇。',
      en: 'The Maya also watched Venus: after about 584 days it stands in the same way in the sky again. Five such rounds are 2920 days, exactly eight years of 365 days. Two Calendar Rounds, so 104 years, are 65 Venus rounds. Then even three wheels meet.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man muss die beiden Zahlen immer malnehmen.“', zh: '“总是把两个数相乘就行。”', en: '“You always have to multiply the two numbers.”' },
      fix: { de: 'Das gilt nur, wenn sie keinen gemeinsamen Teiler außer 1 haben.', zh: '只有除 1 以外没有公因数时才对。', en: 'That only holds if they have no common divisor except 1.' }
    },
    {
      claim: { de: '„Der Maya-Kalender endete 2012.“', zh: '“玛雅历法在 2012 年结束了。”', en: '“The Maya calendar ended in 2012.”' },
      fix: {
        de: 'Ein Abschnitt war voll. Der nächste Tag wurde einfach weitergezählt.',
        zh: '只是一个周期满了，第二天照样往下数。',
        en: 'One section was full. The next day was simply counted on.'
      }
    },
    {
      claim: { de: '„Die Maya sind ausgestorben.“', zh: '“玛雅人已经灭绝了。”', en: '“The Maya have died out.”' },
      fix: {
        de: 'Viele alte Städte wurden verlassen, aber Millionen Nachkommen leben heute.',
        zh: '许多古城被遗弃了，但今天仍有几百万后代。',
        en: 'Many old cities were abandoned, but millions of descendants live today.'
      }
    }
  ],
  life: {
    de: '**Zahnräder:** Ingenieure wählen gern teilerfremde Zähnezahlen. Dann trifft ein schadhafter Zahn nicht immer denselben Partner, und alles nutzt sich gleichmäßig ab.\n\n**Müllabfuhr:** Papier alle 4 Wochen, Biomüll alle 2, Gelb alle 3: Nach 12 Wochen kommt alles wieder in derselben Woche.\n\n**China:** Auch der Sechzigerzyklus entsteht aus zwei Reihen mit 10 und 12 Zeichen. Warum 60 und nicht 120? Wegen der gemeinsamen 2.\n\n**Zum Ausprobieren:** Schneide zwei Pappscheiben mit 6 und 8 Strichen aus und drehe sie Strich für Strich.',
    zh: '**齿轮：** 工程师喜欢选互质的齿数。这样坏齿不会总是碰到同一个对手，磨损就均匀。\n\n**收垃圾：** 废纸每 4 周、厨余每 2 周、黄袋每 3 周一次：12 周后又在同一周全都来收。\n\n**中国：** 六十甲子也由两列组成：十天干和十二地支。为什么是 60 而不是 120？因为有公因数 2。\n\n**动手试试：** 剪两个纸板圆盘，一个画 6 条线，一个画 8 条线，一格一格地转。',
    en: '**Gear wheels:** engineers like to choose coprime numbers of teeth. Then a damaged tooth does not always hit the same partner, and everything wears evenly.\n\n**Waste collection:** paper every 4 weeks, organic waste every 2, packaging every 3: after 12 weeks everything comes in the same week again.\n\n**China:** the cycle of sixty too arises from two sequences with 10 and 12 signs. Why 60 and not 120? Because of the common 2.\n\n**Try it out:** cut out two cardboard discs with 6 and 8 marks and turn them mark by mark.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Räder haben 15 und 20 Zähne. Nach wie vielen Zähnen treffen sich die Marken?',
        zh: '两个轮子分别有 15 齿和 20 齿。多少齿后标记相遇？',
        en: 'Two wheels have 15 and 20 teeth. After how many teeth do the marks meet?'
      },
      options: [{ de: '300', zh: '300', en: '300' }, { de: '35', zh: '35', en: '35' }, { de: '60', zh: '60', en: '60' }],
      answer: 2,
      explain: { de: '15 · 20 : 5 = 60.', zh: '15 × 20 ÷ 5 = 60。', en: '15 · 20 : 5 = 60.' }
    },
    {
      q: {
        de: 'Zehn Himmelsstämme und zwölf Erdzweige rücken jeden Tag gemeinsam weiter. Wie viele verschiedene Paare entstehen?',
        zh: '十天干和十二地支每天同时前进一位。共有多少种不同的搭配？',
        en: 'Ten heavenly stems and twelve earthly branches move on together every day. How many different pairs arise?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '120', zh: '120', en: '120' }, { de: '22', zh: '22', en: '22' }],
      answer: 0,
      explain: { de: 'Das kleinste gemeinsame Vielfache von 10 und 12.', zh: '10 和 12 的最小公倍数。', en: 'The least common multiple of 10 and 12.' }
    },
    {
      q: {
        de: 'Ein Kalender hat genau 365 Tage ohne Schalttage. Um wie viel verschiebt er sich in 100 Jahren gegen die Sonne (Sonnenjahr 365,24 Tage)?',
        zh: '一种历法每年正好 365 天，没有闰日。100 年后它与太阳（太阳年 365.24 天）相差多少？',
        en: 'A calendar has exactly 365 days without leap days. By how much does it shift against the Sun in 100 years (solar year 365.24 days)?'
      },
      options: [
        { de: 'gar nicht', zh: '不差', en: 'not at all' },
        { de: 'um rund 24 Tage', zh: '约 24 天', en: 'by about 24 days' },
        { de: 'um rund 2 Tage', zh: '约 2 天', en: 'by about 2 days' }
      ],
      answer: 1,
      explain: { de: '100 · 0,24 Tage.', zh: '100 × 0.24 天。', en: '100 · 0.24 days.' }
    }
  ],
  ledger: [
    { v: 18980, calc: () => 260 * 365 / 5, note: '' },
    { v: 18980, calc: () => 52 * 365, note: '' },
    { v: 18980, calc: () => 73 * 260, note: '' },
    { v: 105, calc: () => 365 - 260, note: '' },
    { v: 13, calc: () => Math.round(52 * 0.2422), note: '' },
    { v: 2920, calc: () => 5 * 584, note: '' },
    { v: 2920, calc: () => 8 * 365, note: '' },
    { v: 65, calc: () => 104 * 365 / 584, note: '' },
    { v: 24, calc: () => 100 * 0.24, note: '' }
  ]
});
