/* M-C29 · Wissen: Wie zäh ist Öl? Die Kugel als Messgerät */
Lab.deep({
  id: 'M-C29',
  lead: {
    de: 'Eine Stahlkugel sinkt durch Öl, und die Stoppuhr verrät, wie zäh das Öl ist. Man muss nur wissen, warum die Kugel nicht schneller wird.',
    zh: '钢球在油里下沉，秒表就能告诉你油有多黏。关键是要明白：为什么小球不会越来越快。',
    en: 'A steel ball sinks through oil, and the stopwatch tells how thick the oil is. One only has to know why the ball does not get faster.'
  },
  seen: {
    de: 'Strecke zwischen den Marken: 20 cm. Rizinusöl, Stahlkugeln:\n\n<table><tr><th>Radius</th><th>Temperatur</th><th>Zeit</th><th>Tempo</th></tr><tr><td>1 mm</td><td>20 °C</td><td>13,2 s</td><td>15 mm/s</td></tr><tr><td>1,5 mm</td><td>20 °C</td><td>5,9 s</td><td>34 mm/s</td></tr><tr><td>2 mm</td><td>20 °C</td><td>3,3 s</td><td>60 mm/s</td></tr><tr><td>1 mm</td><td>10 °C</td><td>32,5 s</td><td>6,2 mm/s</td></tr><tr><td>1 mm</td><td>30 °C</td><td>6,0 s</td><td>33 mm/s</td></tr></table>\n\nDoppelter Radius heißt vierfaches Tempo. Und 10 °C mehr machen das Öl mehr als doppelt so dünnflüssig.',
    zh: '两标记间的距离：20 cm。蓖麻油，钢球：\n\n<table><tr><th>半径</th><th>温度</th><th>时间</th><th>速度</th></tr><tr><td>1 mm</td><td>20 °C</td><td>13.2 s</td><td>15 mm/s</td></tr><tr><td>1.5 mm</td><td>20 °C</td><td>5.9 s</td><td>34 mm/s</td></tr><tr><td>2 mm</td><td>20 °C</td><td>3.3 s</td><td>60 mm/s</td></tr><tr><td>1 mm</td><td>10 °C</td><td>32.5 s</td><td>6.2 mm/s</td></tr><tr><td>1 mm</td><td>30 °C</td><td>6.0 s</td><td>33 mm/s</td></tr></table>\n\n半径加倍，速度变成四倍。温度升高 10 °C，油的黏度就降到一半以下。',
    en: 'Distance between the marks: 20 cm. Castor oil, steel balls:\n\n<table><tr><th>radius</th><th>temperature</th><th>time</th><th>speed</th></tr><tr><td>1 mm</td><td>20 °C</td><td>13.2 s</td><td>15 mm/s</td></tr><tr><td>1.5 mm</td><td>20 °C</td><td>5.9 s</td><td>34 mm/s</td></tr><tr><td>2 mm</td><td>20 °C</td><td>3.3 s</td><td>60 mm/s</td></tr><tr><td>1 mm</td><td>10 °C</td><td>32.5 s</td><td>6.2 mm/s</td></tr><tr><td>1 mm</td><td>30 °C</td><td>6.0 s</td><td>33 mm/s</td></tr></table>\n\nTwice the radius means four times the speed. And 10 °C more make the oil more than twice as runny.'
  },
  why: {
    de: '**Was ist Viskosität?** Stell dir eine Flüssigkeit als Stapel dünner Schichten vor. Wenn sie fließt, gleiten die Schichten aneinander vorbei und bremsen sich gegenseitig. Bei Honig bremsen sie stark, bei Wasser kaum. Wie stark, sagt eine Zahl: die Viskosität η.\n\n**Warum wird die Kugel nicht immer schneller?** Drei Kräfte wirken. Die Gewichtskraft zieht nach unten, der Auftrieb drückt nach oben, und die Reibung bremst. Gewichtskraft und Auftrieb bleiben immer gleich. Die Reibung aber wächst mit dem Tempo. Am Anfang ist die Kugel langsam, die Reibung klein, also wird sie schneller. Dadurch wächst die Reibung, bis alle drei Kräfte zusammen null ergeben. Ab da ändert sich das Tempo nicht mehr. In zähem Öl dauert das nur einige Tausendstelsekunden.\n\n**Warum liegt die obere Marke tiefer als die Oberfläche?** Damit die Kugel ihr Endtempo sicher erreicht hat. Außerdem stört das Eintauchen: Oft kommt eine kleine Luftblase mit. Auch die untere Marke liegt ein Stück über dem Boden, weil das Öl dort nicht mehr frei ausweichen kann.\n\n**Woran erkennt man, dass das Tempo gleich bleibt?** Man bringt eine dritte Marke in der Mitte an und stoppt zwei Zeiten. Sind beide gleich, ist das Tempo gleich. Diese Kontrolle kostet nichts und macht aus einer Annahme eine Messung.\n\n**Warum viermal so schnell bei doppeltem Radius?** Das Gewicht wächst mit dem Volumen, also auf das Achtfache. Auch der Auftrieb wird achtmal so groß. Die Reibung ist bei gleichem Tempo nur doppelt so groß. Damit sie das achtfache Gewicht ausgleicht, muss das Tempo auf das Vierfache steigen: 2 · 4 = 8.\n\n**Warum trägt man gegen r² auf?** Weil dann eine Gerade durch den Ursprung herauskommt, wenn das Gesetz stimmt. Ob drei Punkte auf einer gekrümmten Linie liegen, kann das Auge kaum prüfen. Bei einer Geraden sieht man es sofort. Die Steigung liefert zugleich einen Mittelwert aus allen Kugeln.\n\n**Warum ist die Temperatur so wichtig?** Die Teilchen der Flüssigkeit müssen sich aneinander vorbeidrängeln. In der Wärme bewegen sie sich heftiger und kommen leichter vorbei. Bei Rizinusöl macht schon 1 °C fast ein Zehntel aus. Eine warme Hand am Glas kann also die Messung verfälschen.\n\n**Wie oft soll man messen?** Jede Kugel mindestens fünfmal. Die Reaktionszeit am Knopf schwankt um etwa 0,2 s. Bei 13 s fällt das kaum auf, bei 3 s sind es schon rund 7 %. Deshalb nimmt man für genaue Werte lieber kleine Kugeln und eine lange Strecke. Fällt eine Kugel nah an der Wand entlang, zählt der Versuch nicht. Eine Pinzette oder ein kurzes Röhrchen in der Mitte hilft beim Loslassen.',
    zh: '**什么是黏度？** 把液体想象成一叠薄层。流动时，各层互相滑过，彼此拖拽。蜂蜜拖得厉害，水几乎不拖。拖拽的程度用一个数表示：黏度 η。\n\n**为什么小球不会越来越快？** 有三个力在作用：重力向下拉，浮力向上推，摩擦阻力使它减速。重力和浮力始终不变，阻力却随速度增大。一开始小球慢，阻力小，所以加速；速度一大，阻力也增大，直到三个力合起来为零。此后速度不再变化。在黏稠的油里，这只需千分之几秒。\n\n**为什么上面的标记比液面低？** 为了保证小球已经达到最终速度。另外，入液时也有干扰：常常会带进一个小气泡。下面的标记也离底部有一段距离，因为在底部附近，油不能自由地让开。\n\n**怎样判断速度真的不变？** 在中间再做第三个标记，测两段时间。两段一样长，速度就没有变。这种检查不花什么功夫，却把假设变成了测量。\n\n**为什么半径加倍，速度变成四倍？** 重量随体积增大，变成八倍，浮力也变成八倍。而在同样速度下，阻力只有两倍。要抵消八倍的重量，速度就得升到四倍：2 × 4 = 8。\n\n**为什么以 r² 为横轴？** 因为规律成立时，会得到一条过原点的直线。三个点是否在某条曲线上，眼睛很难判断；是不是在一条直线上，却一眼就能看出来。斜率还同时给出了所有小球的平均结果。\n\n**为什么温度这么重要？** 液体分子要从彼此身边挤过去。温度高时运动更剧烈，更容易挤过去。对蓖麻油来说，1 °C 就差将近十分之一。所以，一只温暖的手握着玻璃筒，就可能使测量出错。\n\n**该测几次？** 每种小球至少五次。按秒表的反应时间约有 0.2 s 的波动。对 13 s 来说几乎看不出，对 3 s 来说就已经约 7 % 了。所以要测得准，最好用小球和较长的距离。小球如果贴着筒壁落下，这一次就不算。用镊子，或在正中放一小段细管，有助于把球放准。',
    en: '**What is viscosity?** Imagine a liquid as a stack of thin layers. When it flows, the layers slide past each other and brake one another. In honey they brake strongly, in water hardly at all. How strongly is given by a number: the viscosity η.\n\n**Why does the ball not get faster and faster?** Three forces act. The weight pulls downwards, the buoyancy pushes upwards, and the friction brakes. Weight and buoyancy always stay the same. But the friction grows with the speed. At first the ball is slow and the friction small, so it speeds up. This makes the friction grow until all three forces add up to zero. From then on the speed no longer changes. In thick oil this takes only a few thousandths of a second.\n\n**Why is the upper mark below the surface?** So that the ball has certainly reached its final speed. Besides, entering the oil disturbs things: often a small air bubble comes along. The lower mark is also a little above the bottom, because there the oil can no longer move aside freely.\n\n**How can one tell that the speed stays the same?** One adds a third mark in the middle and takes two times. If both are equal, the speed is constant. This check costs nothing and turns an assumption into a measurement.\n\n**Why four times as fast with twice the radius?** The weight grows with the volume, so eightfold. The buoyancy also becomes eight times as large. At the same speed the friction is only twice as large. For it to balance the eightfold weight, the speed must rise fourfold: 2 · 4 = 8.\n\n**Why plot against r²?** Because then a straight line through the origin comes out if the law is right. The eye can hardly check whether three points lie on a curved line. With a straight line one sees it at once. The slope also gives a mean over all the balls.\n\n**Why is the temperature so important?** The particles of the liquid have to squeeze past each other. When it is warm they move more violently and get past more easily. For castor oil just 1 °C makes almost a tenth. So a warm hand on the glass can spoil the measurement.\n\n**How often should one measure?** Every ball at least five times. The reaction time at the button varies by about 0.2 s. With 13 s this is hardly noticeable, with 3 s it is already about 7 %. So for exact values one prefers small balls and a long distance. If a ball falls close along the wall, the run does not count. Tweezers or a short tube in the middle help with letting go.'
  },
  formula: {
    intro: {
      de: 'Aus dem Gleichgewicht der drei Kräfte folgt das Tempo der Kugel (Gesetz von Stokes):',
      zh: '由三个力的平衡得到小球的速度（斯托克斯定律）：',
      en: 'The speed of the ball follows from the balance of the three forces (Stokes’ law):'
    },
    eq: 'v = 2 · r² · (ρK − ρF) · g / (9 · η)\nη = 2 · r² · (ρK − ρF) · g / (9 · v)',
    read: {
      de: 'Großer Radius und schwere Kugel machen schnell, zähe Flüssigkeit macht langsam.',
      zh: '半径大、球重，就快；液体黏，就慢。',
      en: 'A large radius and a heavy ball make it fast, a thick liquid makes it slow.'
    },
    symbols: [
      ['v', { de: 'Endtempo der Kugel in m/s', zh: '小球的最终速度，m/s', en: 'final speed of the ball in m/s' }],
      ['r', { de: 'Radius der Kugel in m', zh: '小球半径，m', en: 'radius of the ball in m' }],
      ['ρK, ρF', { de: 'Dichte von Kugel und Flüssigkeit in kg/m³', zh: '小球和液体的密度，kg/m³', en: 'density of ball and liquid in kg/m³' }],
      ['η', { de: 'Viskosität in Pa·s', zh: '黏度，Pa·s', en: 'viscosity in Pa·s' }]
    ],
    example: {
      de: 'Die 2-mm-Stahlkugel (7800 kg/m³) sinkt in Glycerin (1260 kg/m³) mit 0,040 m/s.\n\n1. r² = 0,002 m · 0,002 m = 0,000004 m²\n\n2. Dichteunterschied: 7800 − 1260 = 6540 kg/m³\n\n3. Oben: 2 · 0,000004 · 6540 · 9,81 = 0,513\n\n4. Geteilt durch 9: 0,057\n\n5. Geteilt durch 0,040 m/s: **η = 1,4 Pa·s**',
      zh: '2 mm 钢球（7800 kg/m³）在甘油（1260 kg/m³）中以 0.040 m/s 下沉。\n\n1. r² = 0.002 m × 0.002 m = 0.000004 m²\n\n2. 密度差：7800 − 1260 = 6540 kg/m³\n\n3. 分子：2 × 0.000004 × 6540 × 9.81 = 0.513\n\n4. 除以 9：0.057\n\n5. 再除以 0.040 m/s：**η = 1.4 Pa·s**',
      en: 'The 2 mm steel ball (7800 kg/m³) sinks in glycerol (1260 kg/m³) at 0.040 m/s.\n\n1. r² = 0.002 m · 0.002 m = 0.000004 m²\n\n2. Difference in density: 7800 − 1260 = 6540 kg/m³\n\n3. Top: 2 · 0.000004 · 6540 · 9.81 = 0.513\n\n4. Divided by 9: 0.057\n\n5. Divided by 0.040 m/s: **η = 1.4 Pa·s**'
    },
    deeper: {
      de: '**Wann gilt das Gesetz?** Nur wenn die Flüssigkeit ruhig und ohne Wirbel um die Kugel strömt. Das prüft man mit der Reynolds-Zahl: Tempo mal Durchmesser mal Dichte, geteilt durch die Viskosität. Sie sollte kleiner als etwa 0,5 sein. Für die 2-mm-Kugel in Glycerin ergibt sich 0,040 · 0,004 · 1260 : 1,41 = 0,14. Das passt. In Wasser wäre die Zahl riesig, und das Gesetz würde völlig falsche Werte liefern.\n\n**Der Rand des Glases** bremst zusätzlich, denn das verdrängte Öl muss an der Kugel vorbei nach oben. In einem engen Rohr misst man deshalb eine zu große Viskosität. Das Modell rechnet mit einem sehr weiten Gefäß. Im echten Versuch sollte das Glas mindestens zwanzigmal so weit sein wie die Kugel, oder man rechnet mit einer Korrektur.\n\n**Welche Messung zählt am meisten?** Der Radius geht mit dem Quadrat ein. Ein Fehler von 2 % beim Radius bringt schon 4 % beim Ergebnis. Ein Messschieber oder eine Mikrometerschraube lohnt sich also mehr als eine bessere Stoppuhr.',
      zh: '**这条定律什么时候成立？** 只有液体平稳、没有旋涡地绕过小球时才成立。可以用雷诺数来检验：速度乘直径乘密度，再除以黏度。它应小于约 0.5。2 mm 的球在甘油中：0.040 × 0.004 × 1260 ÷ 1.41 = 0.14，符合要求。在水里这个数会非常大，定律给出的数值就完全错了。\n\n**筒壁**也会使球减速，因为被排开的油要从球旁边往上流。所以在细管里测出的黏度会偏大。模型假设容器非常宽。真做实验时，筒的直径至少应是小球的二十倍，否则就要修正。\n\n**哪个量最要紧？** 半径以平方的形式出现。半径误差 2 %，结果就差 4 %。所以用卡尺或千分尺，比换一只更好的秒表更值得。',
      en: '**When does the law hold?** Only when the liquid flows around the ball calmly and without eddies. This is checked with the Reynolds number: speed times diameter times density, divided by the viscosity. It should be less than about 0.5. For the 2 mm ball in glycerol this gives 0.040 · 0.004 · 1260 : 1.41 = 0.14. That fits. In water the number would be huge, and the law would give completely wrong values.\n\n**The wall of the glass** brakes as well, because the displaced oil has to flow upwards past the ball. So in a narrow tube one measures too large a viscosity. The model assumes a very wide vessel. In a real experiment the glass should be at least twenty times as wide as the ball, or one uses a correction.\n\n**Which measurement matters most?** The radius enters squared. An error of 2 % in the radius already brings 4 % in the result. So a caliper or a micrometer is worth more than a better stopwatch.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zäh und dicht ist dasselbe.“', zh: '“黏和密度大是一回事。”', en: '"Thick and dense are the same."' },
      fix: {
        de: 'Nein. Rizinusöl ist rund tausendmal so zäh wie Wasser und schwimmt trotzdem darauf, weil es eine kleinere Dichte hat.',
        zh: '不对。蓖麻油的黏度约是水的一千倍，却浮在水上，因为它的密度更小。',
        en: 'No. Castor oil is about a thousand times as viscous as water and still floats on it, because its density is lower.'
      }
    },
    {
      claim: { de: '„Bei gleichem Tempo wirkt keine Kraft mehr.“', zh: '“速度不变就没有力了。”', en: '"At constant speed no force acts any more."' },
      fix: { de: 'Es wirken drei Kräfte. Sie heben sich nur gegenseitig auf.', zh: '仍有三个力，只是互相抵消了。', en: 'Three forces act. They just cancel each other out.' }
    },
    {
      claim: { de: '„Ich stoppe ab dem Loslassen.“', zh: '“从松手开始计时。”', en: '"I start timing when I let go."' },
      fix: {
        de: 'Dann misst du Loslassen, Eintauchen und Anlaufen mit. Erst ab der oberen Marke ist das Tempo sicher gleich.',
        zh: '那样会把松手、入液和加速都算进去。从上标记开始，速度才肯定不变。',
        en: 'Then you also measure letting go, entering and speeding up. Only from the upper mark on is the speed certainly constant.'
      }
    }
  ],
  life: {
    de: '**Motoröl.** Auf der Flasche steht zum Beispiel 5W-30. Die Zahlen beschreiben, wie zähflüssig das Öl bei Kälte und bei Hitze ist. Im Winter muss es noch fließen, im heißen Motor darf es nicht zu dünn werden.\n\n**Honig und Ketchup.** Ein Glas Honig im warmen Wasserbad läuft viel schneller vom Löffel. Ketchup dagegen wird durch Schütteln dünn: Seine Viskosität hängt davon ab, wie stark man ihn bewegt. Für ihn gilt das Kugelgesetz nicht.\n\n**Lava.** Dünnflüssige Lava läuft weit und bildet flache Vulkane, zähe Lava staut sich und kann explodieren.\n\n**Im Wettbewerb.** Die Aufgabe „Bestimme die Viskosität“ prüft Handwerk: Marken setzen, Zeiten mehrfach stoppen, gegen r² auftragen, Temperatur notieren.',
    zh: '**机油。** 瓶上写着例如 5W-30，这些数字说明油在低温和高温时有多黏。冬天它还得流得动，发动机热了又不能太稀。\n\n**蜂蜜和番茄酱。** 把蜂蜜罐放进温水里，蜂蜜从勺子上流下来就快多了。番茄酱则是摇一摇就变稀：它的黏度取决于搅动的强弱，小球定律对它不适用。\n\n**熔岩。** 稀的熔岩流得远，形成平缓的火山；黏的熔岩会堵住，可能引起爆发。\n\n**竞赛中。** “测定黏度”这类题考的是基本功：设好标记、多次计时、以 r² 作图、记下温度。',
    en: '**Engine oil.** On the bottle it says for example 5W-30. The numbers describe how thick the oil is in the cold and in the heat. In winter it must still flow, in the hot engine it must not get too thin.\n\n**Honey and ketchup.** A jar of honey in a warm water bath runs off the spoon much faster. Ketchup, on the other hand, gets thin by shaking: its viscosity depends on how strongly it is moved. The ball law does not hold for it.\n\n**Lava.** Runny lava flows far and forms flat volcanoes, thick lava gets stuck and can explode.\n\n**In a competition.** The task "find the viscosity" tests craft: setting marks, timing several times, plotting against r², noting the temperature.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Kugel braucht von Marke 1 zu Marke 2 genau 4,0 s und von Marke 2 zu Marke 3 genau 3,0 s. Beide Strecken sind gleich lang. Was folgt?',
        zh: '小球从标记 1 到 2 用 4.0 s，从 2 到 3 用 3.0 s，两段一样长。由此得出什么？',
        en: 'A ball needs exactly 4.0 s from mark 1 to mark 2 and exactly 3.0 s from mark 2 to mark 3. Both distances are equal. What follows?'
      },
      options: [
        { de: 'Die Kugel wird noch schneller, Marke 1 liegt zu hoch.', zh: '小球还在加速，标记 1 太高了。', en: 'The ball is still getting faster, mark 1 is too high.' },
        { de: 'Alles in Ordnung, einfach mitteln.', zh: '没问题，取平均就行。', en: 'All fine, simply take the mean.' },
        { de: 'Die Flüssigkeit wird nach unten zäher.', zh: '液体越往下越黏。', en: 'The liquid gets thicker towards the bottom.' }
      ],
      answer: 0,
      explain: { de: 'Kürzere Zeit für die gleiche Strecke heißt größeres Tempo.', zh: '同样的路程用时更短，说明速度更大。', en: 'Less time for the same distance means a higher speed.' }
    },
    {
      q: {
        de: 'Eine Aluminiumkugel und eine Stahlkugel sind gleich groß. Welche sinkt im selben Öl schneller?',
        zh: '铝球和钢球一样大。在同一种油里，哪个沉得更快？',
        en: 'An aluminium ball and a steel ball are the same size. Which sinks faster in the same oil?'
      },
      options: [
        { de: 'die Aluminiumkugel', zh: '铝球', en: 'the aluminium ball' },
        { de: 'beide gleich schnell', zh: '一样快', en: 'both equally fast' },
        { de: 'die Stahlkugel', zh: '钢球', en: 'the steel ball' }
      ],
      answer: 2,
      explain: { de: 'Gleicher Auftrieb, gleiche Reibung, aber mehr Gewicht.', zh: '浮力相同，阻力规律相同，但钢球更重。', en: 'Same buoyancy, same friction law, but more weight.' }
    },
    {
      q: {
        de: 'Du misst den Radius 3 % zu groß. Wie falsch wird die Viskosität etwa?',
        zh: '你把半径量大了 3 %。黏度大约会错多少？',
        en: 'You measure the radius 3 % too large. How wrong does the viscosity get, roughly?'
      },
      options: [
        { de: '3 % zu groß', zh: '偏大 3 %', en: '3 % too large' },
        { de: '6 % zu groß', zh: '偏大 6 %', en: '6 % too large' },
        { de: '9 % zu groß', zh: '偏大 9 %', en: '9 % too large' }
      ],
      answer: 1,
      explain: { de: 'Der Radius geht im Quadrat ein, der relative Fehler verdoppelt sich.', zh: '半径以平方出现，相对误差加倍。', en: 'The radius enters squared, the relative error doubles.' }
    },
    {
      q: { de: 'Warum gehört die Temperatur ins Protokoll?', zh: '为什么要记录温度？', en: 'Why does the temperature belong in the record?' },
      options: [
        { de: 'Weil die Stoppuhr sonst falsch geht.', zh: '不然秒表会走不准。', en: 'Because otherwise the stopwatch runs wrong.' },
        { de: 'Weil die Viskosität stark von ihr abhängt.', zh: '因为黏度与温度关系很大。', en: 'Because the viscosity depends strongly on it.' },
        { de: 'Weil Stahl in der Wärme schmilzt.', zh: '因为钢受热会熔化。', en: 'Because steel melts when warm.' }
      ],
      answer: 1,
      explain: {
        de: 'Rizinusöl ist bei 30 °C nicht einmal halb so zäh wie bei 20 °C.',
        zh: '30 °C 的蓖麻油，黏度不到 20 °C 时的一半。',
        en: 'Castor oil at 30 °C is not even half as viscous as at 20 °C.'
      }
    }
  ],
  ledger: [
    { v: 13.2, calc: () => 200 / (2 * 1e-6 * 6840 * 9.81 / (9 * 0.986) * 1000), note: 'time 1 mm 20 °C' },
    { v: 5.9, calc: () => 200 / (2 * 2.25e-6 * 6840 * 9.81 / (9 * 0.986) * 1000), note: '1.5 mm' },
    { v: 3.3, calc: () => 200 / (2 * 4e-6 * 6840 * 9.81 / (9 * 0.986) * 1000), note: '2 mm' },
    { v: 32.5, calc: () => 200 / (2 * 1e-6 * 6840 * 9.81 / (9 * 2.42) * 1000), note: '10 °C' },
    { v: 6, calc: () => 200 / (2 * 1e-6 * 6840 * 9.81 / (9 * 0.451) * 1000), note: '30 °C' },
    { v: 6540, calc: () => 7800 - 1260, note: 'density difference' },
    { v: 0.513, calc: () => 2 * 0.000004 * 6540 * 9.81, note: 'top' },
    { v: 0.057, calc: () => 0.513 / 9, note: 'by 9' },
    { v: 1.4, calc: () => 0.057 / 0.04, note: 'eta' },
    { v: 0.14, calc: () => 0.04 * 0.004 * 1260 / 1.41, note: 'Reynolds' }
  ]
});
