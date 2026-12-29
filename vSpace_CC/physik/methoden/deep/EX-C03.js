/* EX-C03 · Wissen: Messungen klug planen */
Lab.deep({
  id: 'EX-C03',
  lead: {
    de: 'Sechs Messungen können fast nichts verraten oder sehr viel. Es kommt darauf an, wo man misst.',
    zh: '六次测量，可能几乎什么也说明不了，也可能说明很多。关键在于测哪些地方。',
    en: 'Six measurements can tell almost nothing or a great deal. It depends on where one measures.'
  },
  seen: {
    de: 'Zwanzigmal wurde die Härte einer Feder bestimmt, jedes Mal mit sechs Messungen, die auf 0,05 N genau waren. Der wahre Wert war 0,50 N/cm:\n\n<table><tr><th>Plan</th><th>gefundene Steigungen</th></tr><tr><td>eng, 4 bis 6 cm</td><td>0,43 bis 0,58 N/cm</td></tr><tr><td>verteilt, 0 bis 10 cm</td><td>0,49 bis 0,52 N/cm</td></tr><tr><td>nur 0 cm und 10 cm</td><td>0,49 bis 0,51 N/cm</td></tr></table>\n\nBeim Gummiband versagte der dritte Plan. Seine Kraft wuchs erst steil, dann flach, dann wieder steil. Zwischen den Enden hatte aber niemand gemessen.',
    zh: '弹簧的硬度测定了二十遍，每遍测六次，每次精确到 0.05 N。真实值是 0.50 N/cm：\n\n<table><tr><th>方案</th><th>得到的斜率</th></tr><tr><td>集中，4 到 6 cm</td><td>0.43 到 0.58 N/cm</td></tr><tr><td>分散，0 到 10 cm</td><td>0.49 到 0.52 N/cm</td></tr><tr><td>只测 0 cm 和 10 cm</td><td>0.49 到 0.51 N/cm</td></tr></table>\n\n对橡皮筋，第三种方案失败了。它的力先陡，后平，再变陡，可是两端之间没人测过。',
    en: 'The stiffness of a spring was determined twenty times, each time with six measurements accurate to 0.05 N. The true value was 0.50 N/cm:\n\n<table><tr><th>plan</th><th>slopes found</th></tr><tr><td>close, 4 to 6 cm</td><td>0.43 to 0.58 N/cm</td></tr><tr><td>spread, 0 to 10 cm</td><td>0.49 to 0.52 N/cm</td></tr><tr><td>only 0 cm and 10 cm</td><td>0.49 to 0.51 N/cm</td></tr></table>\n\nWith the rubber band the third plan failed. Its force grew steeply at first, then gently, then steeply again. But nobody had measured between the ends.'
  },
  why: {
    de: '**Warum hilft ein weiter Bereich?** Die Steigung ist ein Höhenunterschied geteilt durch einen Abstand. Der Fehler beim Ablesen steckt im Höhenunterschied und bleibt immer gleich groß. Teilt man ihn durch 10 cm statt durch 2 cm, wird er fünfmal kleiner. Das ist kostenlose Genauigkeit!\n\n**Warum misst man trotzdem in der Mitte?** Zwei Punkte liegen immer auf einer Geraden. Erst die Punkte dazwischen zeigen, ob die Gerade stimmt. Wer die Form eines Zusammenhangs noch **nicht kennt**, verteilt die Messungen. Wer sicher weiß, dass es eine Gerade ist, und nur ihre Steigung sucht, darf sich auf die Enden konzentrieren.\n\n**Lieber viele Stellen oder oft wiederholen?** Wiederholen zeigt, wie stark die Werte streuen, und der Mittelwert wird sicherer. Viele Stellen zeigen die Form. Meist ist eine Mischung gut: sechs bis acht verschiedene Stellen, und jede dreimal.\n\n**Wie viel bringt viermal so viel Arbeit?** Weniger, als man denkt. Zufällige Abweichungen gleichen sich beim Mitteln nur langsam aus. Viermal so viele Messungen **halbieren** die Unsicherheit, hundertmal so viele senken sie auf ein Zehntel. Ein größerer Bereich oder ein besseres Gerät lohnt sich oft mehr.\n\n**In welcher Reihenfolge misst man?** Nicht einfach von klein nach groß. Vielleicht wird während des Versuchs das Zimmer wärmer oder die Batterie schwächer. Dann sieht eine langsame Veränderung aus wie ein echter Zusammenhang. Mischt man die Reihenfolge, wird daraus nur ein harmloses Streuen.\n\n**Wozu ein Vorversuch?** Mit zwei, drei schnellen Messungen findet man heraus, ob das Gerät ausreicht, wo die Grenzen liegen und wo etwas Spannendes geschieht. Dort legt man später mehr Messpunkte hin. Eine Feder darf man zum Beispiel nicht so weit dehnen, dass sie sich bleibend verformt. Auch das findet man im Vorversuch heraus.\n\n**Wie bereitet man die Tabelle vor?** Zeichne sie, bevor du anfängst: eine Spalte für die eingestellte Größe, drei für die Wiederholungen, eine für den Mittelwert. In den Kopf kommen Größe und Einheit. Wer die Tabelle erst hinterher macht, merkt zu spät, dass eine Zeile fehlt.\n\n**Warum zeichnet man schon während des Messens mit?** Trage jeden Punkt sofort grob in ein Diagramm ein. So fällt ein Ausreißer auf, solange der Versuch noch aufgebaut ist, und du kannst die Messung wiederholen. Du siehst auch gleich, wo sich die Kurve stark ändert und wo ein zusätzlicher Punkt lohnt.',
    zh: '**为什么范围要大？** 斜率是高度差除以距离。读数误差在高度差里，大小总是一样。除以 10 cm 而不是 2 cm，它就小到五分之一。这是白得的精度！\n\n**那为什么还要测中间？** 两个点总在一条直线上，要靠中间的点才知道直线对不对。如果**还不知道**是什么关系，就把测量分散开。如果确定是直线，只想求斜率，就可以集中在两端。\n\n**多测几处，还是多重复几次？** 重复能看出数值有多分散，平均值也更可靠。多测几处能看出形状。通常两者结合最好：六到八个不同的位置，每处三次。\n\n**多花四倍力气能好多少？** 比想象的少。求平均时，随机误差抵消得很慢。测量次数是四倍，不确定度才**减半**；一百倍，才降到十分之一。扩大范围或换更好的仪器，往往更划算。\n\n**按什么顺序测？** 不要只是从小到大。实验过程中，房间可能变暖，电池可能变弱。这样缓慢的变化看起来就像真正的规律。把顺序打乱，它就只变成无害的分散。\n\n**为什么要做预实验？** 用两三次快速测量，就能知道仪器够不够用、界限在哪里、哪里有有趣的变化。以后就在那里多测几个点。比如弹簧，就不能拉到永久变形的程度。\n\n**怎样准备表格？** 开始之前就画好：一列写设定的量，三列写重复测量，一列写平均值。表头写上量和单位。事后才画表的人，发现漏了一行时已经太晚。\n\n**为什么边测边画图？** 每得到一个点，马上大致画到图上。这样在装置还没拆时就能发现异常值，可以重测。你也能立刻看出曲线在哪里变化大，值得多测一个点。',
    en: '**Why does a wide range help?** The slope is a difference in height divided by a distance. The reading error sits in the difference in height and always stays the same size. Divided by 10 cm instead of 2 cm it becomes five times smaller. That is accuracy for free!\n\n**Why does one still measure in the middle?** Two points always lie on a straight line. Only the points in between show whether the line is right. Whoever does **not yet know** the shape of a relation spreads the measurements. Whoever knows for certain that it is a straight line and only wants its slope may concentrate on the ends.\n\n**Many places or many repeats?** Repeating shows how strongly the values scatter, and the mean becomes more certain. Many places show the shape. Mostly a mixture is good: six to eight different places, and each three times.\n\n**How much does four times the work bring?** Less than one thinks. When averaging, random deviations balance out only slowly. Four times as many measurements **halve** the uncertainty, a hundred times as many reduce it to a tenth. A larger range or a better instrument is often more worthwhile.\n\n**In which order does one measure?** Not simply from small to large. Perhaps the room gets warmer during the experiment or the battery weaker. Then a slow change looks like a real relation. If the order is mixed, it only becomes harmless scatter.\n\n**What is a trial run for?** With two or three quick measurements one finds out whether the instrument is good enough, where the limits are and where something exciting happens. Later one puts more points there. A spring, for example, must not be stretched so far that it is permanently deformed.\n\n**How is the table prepared?** Draw it before you start: one column for the quantity you set, three for the repeats, one for the mean. The heading holds quantity and unit. Whoever makes the table afterwards notices too late that a row is missing.\n\n**Why plot while still measuring?** Enter every point roughly in a diagram at once. Then an outlier stands out while the experiment is still set up, and you can repeat the measurement. You also see straight away where the curve changes strongly and an extra point is worthwhile.'
  },
  formula: {
    intro: {
      de: 'Wie unsicher ist die Steigung zwischen zwei Messungen höchstens?',
      zh: '由两次测量求出的斜率，不确定度最多是多少？',
      en: 'How uncertain is the slope between two measurements at most?'
    },
    eq: 'Δk = 2 · Δy : (x₂ − x₁)',
    read: {
      de: 'Doppelter Ablesefehler, geteilt durch den Abstand der beiden Messstellen.',
      zh: '读数误差的两倍，除以两个测量位置的距离。',
      en: 'Twice the reading error, divided by the distance between the two places.'
    },
    symbols: [
      ['Δy', { de: 'Unsicherheit einer Ablesung', zh: '一次读数的不确定度', en: 'uncertainty of one reading' }],
      ['x₂ − x₁', { de: 'Abstand der Messstellen', zh: '两个测量位置的距离', en: 'distance between the places' }],
      ['Δk', { de: 'Unsicherheit der Steigung', zh: '斜率的不确定度', en: 'uncertainty of the slope' }]
    ],
    example: {
      de: 'Jede Kraft ist auf 0,05 N genau, die Feder hat 0,50 N/cm.\n\n1. Messung bei 4 cm und 6 cm: 2 · 0,05 N : 2 cm = 0,05 N/cm, das sind 10 %\n\n2. Messung bei 0 cm und 10 cm: 2 · 0,05 N : 10 cm = 0,01 N/cm, das sind 2 %\n\nFünfmal so großer Abstand, ein Fünftel der Unsicherheit.',
      zh: '每个力精确到 0.05 N，弹簧是 0.50 N/cm。\n\n1. 在 4 cm 和 6 cm 处测：2 × 0.05 N ÷ 2 cm = 0.05 N/cm，即 10 %\n\n2. 在 0 cm 和 10 cm 处测：2 × 0.05 N ÷ 10 cm = 0.01 N/cm，即 2 %\n\n距离是五倍，不确定度是五分之一。',
      en: 'Every force is accurate to 0.05 N, the spring has 0.50 N/cm.\n\n1. Measuring at 4 cm and 6 cm: 2 · 0.05 N : 2 cm = 0.05 N/cm, which is 10 %\n\n2. Measuring at 0 cm and 10 cm: 2 · 0.05 N : 10 cm = 0.01 N/cm, which is 2 %\n\nFive times the distance, a fifth of the uncertainty.'
    },
    deeper: {
      de: '**Warum halbieren erst vier Messungen die Unsicherheit?** Die Summe von n zufälligen Abweichungen wächst nicht mit n, sondern nur mit √n, weil sich vieles aufhebt. Beim Mitteln teilt man durch n. Übrig bleibt √n : n = 1 : √n. Für n = 4 ist das ½, für n = 100 ist es 1/10. Bei systematischen Abweichungen gilt das nicht, sie bleiben in voller Größe.',
      zh: '**为什么四次测量才让不确定度减半？** n 个随机误差之和不是按 n 增长，而是只按 √n 增长，因为许多误差互相抵消了。求平均要除以 n，剩下 √n ÷ n = 1 ÷ √n。n = 4 时是 ½，n = 100 时是 1/10。系统误差不是这样，它会原样保留。',
      en: '**Why does it take four measurements to halve the uncertainty?** The sum of n random deviations does not grow with n but only with √n, because much cancels out. For the mean one divides by n. What remains is √n : n = 1 : √n. For n = 4 this is ½, for n = 100 it is 1/10. This does not hold for systematic deviations, they stay at full size.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Hauptsache viele Messungen.“', zh: '“测得多就行。”', en: '"The main thing is many measurements."' },
      fix: {
        de: 'Zwanzig Messungen an fast derselben Stelle sagen über die Steigung weniger als zwei weit auseinander.',
        zh: '在几乎同一处测二十次，对斜率的了解还不如相距很远的两次。',
        en: 'Twenty measurements at almost the same place say less about the slope than two far apart.'
      }
    },
    {
      claim: { de: '„Die Endpunkte passen, also ist es eine Gerade.“', zh: '“两端吻合，所以是直线。”', en: '"The end points fit, so it is a straight line."' },
      fix: {
        de: 'Zwei Punkte passen immer. Nur Messungen dazwischen können die Vermutung widerlegen.',
        zh: '两个点总能连成直线。只有中间的测量才可能推翻猜想。',
        en: 'Two points always fit. Only measurements in between can refute the guess.'
      }
    },
    {
      claim: { de: '„Planen kostet nur Zeit.“', zh: '“做计划只会浪费时间。”', en: '"Planning only costs time."' },
      fix: {
        de: 'Fünf Minuten Plan und Vorversuch sparen oft den ganzen zweiten Durchgang.',
        zh: '花五分钟做计划和预实验，常常能省下整个重做的时间。',
        en: 'Five minutes for a plan and a trial run often save the whole second attempt.'
      }
    },
    {
      claim: {
        de: '„Je weiter, desto besser, also dehne ich die Feder bis zum Anschlag.“',
        zh: '“越远越好，那我把弹簧拉到底。”',
        en: '"The further the better, so I stretch the spring to the limit."'
      },
      fix: {
        de: 'Der Bereich endet dort, wo das Gerät oder die Probe Schaden nimmt. Eine überdehnte Feder ist danach eine andere Feder.',
        zh: '范围到会损坏仪器或样品的地方为止。拉过头的弹簧，之后就不是原来那根弹簧了。',
        en: 'The range ends where the instrument or the sample is damaged. An overstretched spring is a different spring afterwards.'
      }
    }
  ],
  life: {
    de: '**Wettbewerb.** Bei einer praktischen Aufgabe ist die Zeit knapp. Verteile sie bewusst: kurz lesen, Vorversuch, Tabelle vorbereiten, messen, zeichnen. Der letzte Teil dauert immer länger als gedacht.\n\n**Wetterballon.** Er misst die Temperatur vom Boden bis in 30 km Höhe. Hätte man nur unten und oben gemessen, hätte niemand bemerkt, dass sie in der Höhe wieder steigt.\n\n**Trinkwasser.** Proben nimmt man an verschiedenen Stellen und zu verschiedenen Zeiten. Hundert Proben aus demselben Hahn würden wenig über das ganze Netz sagen.\n\n**Selbst ausprobieren.** Wie hängt die Zeit für das Abbrennen eines Teelichts von der Größe des Glases darüber ab? Plane zuerst: Welche Gläser, wie oft, welche Tabelle? Führe es nur zusammen mit einem Erwachsenen durch.',
    zh: '**竞赛。** 实验题时间很紧。要有意识地分配：快速读题、预实验、画好表格、测量、作图。最后一部分总比想的更久。\n\n**探空气球。** 它从地面一直测到 30 km 高空的温度。如果只测最低处和最高处，谁也不会发现温度在高处又会上升。\n\n**饮用水。** 要在不同地点、不同时间取样。从同一个水龙头取一百份水样，对整个管网几乎说明不了什么。\n\n**自己试试。** 蜡烛被杯子罩住后能烧多久，和杯子大小有什么关系？先做计划：用哪些杯子、每个几次、表格怎么画？一定要和大人一起做。',
    en: '**Competition.** In a practical task time is short. Divide it deliberately: read briefly, trial run, prepare the table, measure, draw. The last part always takes longer than expected.\n\n**Weather balloon.** It measures the temperature from the ground up to a height of 30 km. If only the bottom and the top had been measured, nobody would have noticed that it rises again high up.\n\n**Drinking water.** Samples are taken at different places and at different times. A hundred samples from the same tap would say little about the whole network.\n\n**Try it yourself.** How does the time a tea light burns depend on the size of the glass over it? Plan first: which glasses, how often, which table? Do it only together with an adult.'
  },
  quiz: [
    {
      q: {
        de: 'Du suchst die Steigung einer sicher geraden Linie, jede Ablesung ist auf 1 mm genau. Mit welchen zwei Stellen wird sie am genauesten?',
        zh: '已经确定是直线，要求斜率，每次读数精确到 1 mm。取哪两处最准？',
        en: 'You want the slope of a line known to be straight, each reading is accurate to 1 mm. Which two places give it most exactly?'
      },
      options: [
        { de: 'x = 1 und x = 9', zh: 'x = 1 和 x = 9', en: 'x = 1 and x = 9' },
        { de: 'x = 4 und x = 6', zh: 'x = 4 和 x = 6', en: 'x = 4 and x = 6' },
        { de: 'x = 7 und x = 9', zh: 'x = 7 和 x = 9', en: 'x = 7 and x = 9' }
      ],
      answer: 0,
      explain: { de: 'Der größte Abstand gewinnt.', zh: '距离最大的最好。', en: 'The largest distance wins.' }
    },
    {
      q: {
        de: 'Der Mittelwert aus 5 Messungen ist auf 0,6 s sicher. Alle Abweichungen sind zufällig. Wie viele Messungen brauchst du ungefähr für 0,3 s?',
        zh: '5 次测量的平均值，不确定度为 0.6 s，误差都是随机的。要达到 0.3 s，大约需要测几次？',
        en: 'The mean of 5 measurements is certain to 0.6 s. All deviations are random. How many measurements do you need for 0.3 s, roughly?'
      },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '15', zh: '15', en: '15' }, { de: '20', zh: '20', en: '20' }],
      answer: 2,
      explain: { de: 'Halbe Unsicherheit, vierfache Anzahl: 4 · 5 = 20', zh: '不确定度减半，次数变四倍：4 × 5 = 20', en: 'Half the uncertainty, four times the number: 4 · 5 = 20' }
    },
    {
      q: {
        de: 'Du kennst die Form des Zusammenhangs noch nicht. Welcher Plan ist am besten?',
        zh: '你还不知道这个关系的形状。哪种方案最好？',
        en: 'You do not yet know the shape of the relation. Which plan is best?'
      },
      options: [
        { de: 'sechsmal an derselben Stelle', zh: '在同一处测六次', en: 'six times at the same place' },
        { de: 'sechs Stellen über den ganzen Bereich', zh: '在整个范围内取六处', en: 'six places over the whole range' },
        { de: 'dreimal ganz unten, dreimal ganz oben', zh: '最低处三次，最高处三次', en: 'three times at the bottom, three times at the top' }
      ],
      answer: 1,
      explain: { de: 'Nur so sieht man eine Krümmung.', zh: '只有这样才看得出弯曲。', en: 'Only this way can a bend be seen.' }
    },
    {
      q: {
        de: 'Du misst den Widerstand eines Drahts bei steigender Länge, einmal der Reihe nach. Der Draht wird dabei immer wärmer. Was hilft?',
        zh: '你按长度从小到大依次测导线的电阻，导线越测越热。怎么办？',
        en: 'You measure the resistance of a wire at increasing length, once in order. The wire gets warmer and warmer. What helps?'
      },
      options: [
        { de: 'schneller aufschreiben', zh: '记得快一点', en: 'writing faster' },
        { de: 'nur die letzte Messung verwenden', zh: '只用最后一次测量', en: 'using only the last measurement' },
        { de: 'die Längen in gemischter Reihenfolge messen', zh: '打乱长度的顺序来测', en: 'measuring the lengths in mixed order' }
      ],
      answer: 2,
      explain: {
        de: 'Sonst sieht die Erwärmung aus wie eine Wirkung der Länge. Pausen zum Abkühlen helfen zusätzlich.',
        zh: '否则发热看上去就像长度的影响。中间停一停、让它冷却也有帮助。',
        en: 'Otherwise the warming looks like an effect of the length. Pauses for cooling help as well.'
      }
    }
  ],
  ledger: [
    { v: 0.05, calc: () => 2 * 0.05 / 2, note: '' },
    { v: 0.01, calc: () => 2 * 0.05 / 10, note: '' },
    { v: 10, calc: () => 100 * 0.05 / 0.5, note: '' },
    { v: 2, calc: () => 100 * 0.01 / 0.5, note: '' },
    { v: 20, calc: () => 5 * 4, note: '' }
  ]
});
