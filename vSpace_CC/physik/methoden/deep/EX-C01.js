/* EX-C01 · Wissen: Wie sicher ist mein Ergebnis? */
Lab.deep({
  id: 'EX-C01',
  lead: {
    de: 'Ein Messergebnis besteht aus zwei Zahlen: dem Wert und seiner Unsicherheit. Ohne die zweite weiß niemand, was die erste taugt.',
    zh: '一个测量结果由两个数组成：数值和它的不确定度。没有第二个，谁也不知道第一个有多大用处。',
    en: 'A result of a measurement consists of two numbers: the value and its uncertainty. Without the second nobody knows what the first is worth.'
  },
  seen: {
    de: 'Die Platte war 80 mm lang, 40 mm breit, 5 mm dick und 43,2 g schwer:\n\n<table><tr><th>Messung</th><th>grob</th><th>fein</th></tr><tr><td>Länge</td><td>1,25 %</td><td>0,13 %</td></tr><tr><td>Breite</td><td>2,5 %</td><td>0,25 %</td></tr><tr><td>Dicke</td><td>20 %</td><td>2 %</td></tr><tr><td>Masse</td><td>2,3 %</td><td>0,23 %</td></tr></table>\n\nAlles grob gemessen ergab 26 %, nur die Dicke fein 8,1 %, Breite, Dicke und Masse fein 3,7 %.\n\nBeim Wiegen auf dem Arm war das Tier immer auf 0,2 kg unsicher. Für den Hund war das egal, für den Hamster zu viel.',
    zh: '金属板长 80 mm、宽 40 mm、厚 5 mm，重 43.2 g：\n\n<table><tr><th>测量</th><th>粗测</th><th>精测</th></tr><tr><td>长</td><td>1.25 %</td><td>0.13 %</td></tr><tr><td>宽</td><td>2.5 %</td><td>0.25 %</td></tr><tr><td>厚</td><td>20 %</td><td>2 %</td></tr><tr><td>质量</td><td>2.3 %</td><td>0.23 %</td></tr></table>\n\n全部粗测，合计 26 %；只精测厚度，8.1 %；精测宽、厚和质量，3.7 %。\n\n抱着称动物时，不确定度总是 0.2 kg。对狗无所谓，对仓鼠就太大了。',
    en: 'The plate was 80 mm long, 40 mm wide, 5 mm thick and had a mass of 43.2 g:\n\n<table><tr><th>measurement</th><th>rough</th><th>fine</th></tr><tr><td>length</td><td>1.25 %</td><td>0.13 %</td></tr><tr><td>width</td><td>2.5 %</td><td>0.25 %</td></tr><tr><td>thickness</td><td>20 %</td><td>2 %</td></tr><tr><td>mass</td><td>2.3 %</td><td>0.23 %</td></tr></table>\n\nEverything measured roughly gave 26 %, only the thickness fine 8.1 %, width, thickness and mass fine 3.7 %.\n\nWhen weighed in someone’s arms the animal was always uncertain by 0.2 kg. For the dog this did not matter, for the hamster it was too much.'
  },
  why: {
    de: '**Was bedeutet „±“?** 80 mm ± 1 mm heißt: Der wahre Wert liegt zwischen 79 mm und 81 mm. Die 1 mm ist die **absolute Unsicherheit**, sie hat dieselbe Einheit wie der Wert. Teilt man sie durch den Wert, erhält man die **relative Unsicherheit**, meist in Prozent.\n\n**Warum zählt man beim Malnehmen die Prozente zusammen?** Denk an ein Rechteck. Wird es 1 % länger, wächst die Fläche um 1 %. Wird es zusätzlich 2 % breiter, kommen noch einmal 2 % dazu. Zusammen sind es rund 3 %. Der winzige Rest in der Ecke, 1 % von 2 %, fällt nicht ins Gewicht. Beim Teilen ist es genauso.\n\n**Warum zählt man beim Abziehen nicht die Prozente zusammen?** Die Waage kann bei beiden Messungen um 0,1 kg danebenliegen, einmal nach oben und einmal nach unten. Dann ist die Differenz um 0,2 kg falsch, egal wie schwer die Person ist. Wichtig ist nur, wie groß das **Ergebnis** ist: 0,2 kg von 12 kg sind wenig, 0,2 kg von 0,1 kg sind doppelt so viel wie der ganze Hamster.\n\n**Wo steckt die Unsicherheit?** Beim Lineal in der Skala: Feiner als 1 mm liest man kaum ab. Dazu kommen zwei Enden, die man anlegen muss. Bei digitalen Geräten springt mindestens die letzte Ziffer. Und oft ist das Ding selbst nicht ganz gerade oder überall gleich dick. Miss die Dicke deshalb an mehreren Stellen und bilde den Mittelwert.\n\n**Gibt es einen Trick ohne besseres Gerät?** Ja: **Miss viele auf einmal.** Ein Blatt Papier ist etwa 0,1 mm dick, das Lineal scheitert daran. Ein Stapel von 500 Blatt ist 50 mm hoch, auf 1 mm genau. Geteilt durch 500 ist jedes Blatt 0,100 mm dick, auf 0,002 mm genau. Denselben Trick kennst du von zehn Pendelschwingungen am Stück.\n\n**Warum immer zuerst die schlechteste Messung verbessern?** In der Summe 1,25 + 2,5 + 20 + 2,3 bestimmt die 20 fast alles. Selbst eine völlig fehlerfreie Länge würde nur 1,25 Punkte sparen. Wer das weiß, spart viel Arbeit.\n\n**Wie viele Ziffern schreibt man hin?** Die Unsicherheit rundet man auf eine Ziffer, bei einer 1 vorn gern auf zwei. Das Ergebnis endet an derselben Stelle: 2,7 ± 0,1 oder 2,70 ± 0,07. Zwischenergebnisse rundet man noch nicht, sonst sammeln sich Rundungsfehler an.\n\n**Wann stimmen zwei Ergebnisse überein?** Eine Gruppe findet für die Dichte 2,7 ± 0,1, eine andere 2,85 ± 0,1 g/cm³. Die beiden Bereiche reichen bis 2,8 und ab 2,75. Sie überlappen sich, also widersprechen sich die Gruppen nicht. Ohne die Unsicherheiten hätte man gestritten, wer recht hat.\n\n**Wozu die Mühe bei der Platte?** Aluminium hat 2,7 g/cm³, Granit etwa genauso viel, Glas rund 2,5. Mit der Unsicherheit 0,7 kommen alle drei infrage, und sogar Magnesium mit 1,7 liegt nur knapp daneben. Mit 0,1 scheidet Glas aus. Erst die Unsicherheit entscheidet also, welche **Frage** eine Messung beantworten kann.',
    zh: '**“±”是什么意思？** 80 mm ± 1 mm 表示真实值在 79 mm 到 81 mm 之间。1 mm 是**绝对不确定度**，单位和数值相同。用它除以数值，就得到**相对不确定度**，通常写成百分数。\n\n**做乘法时为什么把百分数相加？** 想象一个长方形。长增加 1 %，面积就增加 1 %。宽再增加 2 %，又多出 2 %，合起来约 3 %。角上那一点点，也就是 2 % 的 1 %，小到可以忽略。除法也一样。\n\n**做减法时为什么不把百分数相加？** 秤在两次测量中都可能差 0.1 kg，一次偏高，一次偏低。这样差值就错了 0.2 kg，不管人有多重。关键是**结果**有多大：12 kg 中的 0.2 kg 很少，而对 0.1 kg 来说，0.2 kg 是整只仓鼠的两倍。\n\n**不确定度藏在哪里？** 直尺的在刻度里：比 1 mm 更细就很难读了，而且两端都要对齐。数字仪器至少最后一位会跳动。物体本身也常常不够直，或厚薄不均。所以厚度要在几个地方量。\n\n**没有更好的仪器，有什么窍门？** 有：**一次量许多个。** 一张纸大约厚 0.1 mm，直尺量不了。500 张一叠高 50 mm，误差 1 mm。除以 500，每张厚 0.100 mm，误差 0.002 mm。连续测十次摆动，用的就是同样的窍门。\n\n**为什么总要先改进最差的测量？** 在 1.25 + 2.5 + 20 + 2.3 这个和里，20 几乎决定了一切。就算长度完全没有误差，也只能省下 1.25。明白这一点，能省很多力气。\n\n**要写几位数字？** 不确定度保留一位数字，如果首位是 1，可以保留两位。结果写到同一位为止：2.7 ± 0.1 或 2.70 ± 0.07。中间结果先不要舍入，否则舍入误差会积累。\n\n**两个结果什么时候算一致？** 一组测得密度 2.7 ± 0.1，另一组测得 2.85 ± 0.1 g/cm³。两个范围一个到 2.8 为止，一个从 2.75 开始，有重叠，所以两组并不矛盾。没有不确定度，大家就会争论谁对谁错。\n\n**测金属板何必这么费事？** 铝的密度是 2.7 g/cm³，花岗岩差不多，玻璃约 2.5。不确定度为 0.7 时，三种都有可能，连 1.7 的镁也只差一点点。不确定度为 0.1 时，玻璃就被排除了。所以一次测量能回答什么**问题**，由不确定度决定。',
    en: '**What does "±" mean?** 80 mm ± 1 mm means: the true value lies between 79 mm and 81 mm. The 1 mm is the **absolute uncertainty**, it has the same unit as the value. Divided by the value it gives the **relative uncertainty**, mostly in per cent.\n\n**Why are the percentages added when multiplying?** Think of a rectangle. If it gets 1 % longer, the area grows by 1 %. If it also gets 2 % wider, another 2 % are added. Together it is about 3 %. The tiny rest in the corner, 1 % of 2 %, does not matter. Dividing works the same way.\n\n**Why are the percentages not added when subtracting?** The scale can be off by 0.1 kg in both measurements, once upwards and once downwards. Then the difference is wrong by 0.2 kg, no matter how heavy the person is. What matters is only how large the **result** is: 0.2 kg out of 12 kg is little, 0.2 kg against 0.1 kg is twice as much as the whole hamster.\n\n**Where does the uncertainty hide?** With the ruler in the scale: one can hardly read finer than 1 mm. In addition there are two ends to line up. With digital devices at least the last digit jumps. And often the thing itself is not quite straight or equally thick everywhere. So measure the thickness in several places.\n\n**Is there a trick without a better instrument?** Yes: **measure many at once.** A sheet of paper is about 0.1 mm thick, the ruler fails at that. A stack of 500 sheets is 50 mm high, to within 1 mm. Divided by 500, each sheet is 0.100 mm thick, to within 0.002 mm. You know the same trick from timing ten swings of a pendulum in one go.\n\n**Why always improve the worst measurement first?** In the sum 1.25 + 2.5 + 20 + 2.3 the 20 decides almost everything. Even a completely error-free length would save only 1.25 points. Knowing this saves a lot of work.\n\n**How many digits does one write?** The uncertainty is rounded to one digit, or to two if the first is a 1. The result ends at the same place: 2.7 ± 0.1 or 2.70 ± 0.07. Intermediate results are not rounded yet, otherwise rounding errors pile up.\n\n**When do two results agree?** One group finds a density of 2.7 ± 0.1, another 2.85 ± 0.1 g/cm³. One range reaches up to 2.8, the other starts at 2.75. They overlap, so the groups do not contradict each other. Without the uncertainties they would have argued about who is right.\n\n**Why take the trouble with the plate?** Aluminium has 2.7 g/cm³, granite about the same, glass around 2.5. With the uncertainty 0.7 all three are possible, and even magnesium with 1.7 is only just outside. With 0.1 glass is ruled out. So it is the uncertainty that decides which **question** a measurement can answer.'
  },
  formula: {
    intro: { de: 'Zwei Regeln für den ungünstigsten Fall:', zh: '最坏情况下的两条规则：', en: 'Two rules for the worst case:' },
    eq: 'z = x · y ,  z = x : y   →   Δz : z = Δx : x + Δy : y\nz = x + y ,  z = x − y   →   Δz = Δx + Δy',
    read: {
      de: 'Beim Malnehmen und Teilen addiert man die relativen Unsicherheiten, bei Summe und Differenz die absoluten.',
      zh: '乘除时把相对不确定度相加，加减时把绝对不确定度相加。',
      en: 'When multiplying and dividing, the relative uncertainties are added, for sums and differences the absolute ones.'
    },
    symbols: [
      ['Δx', { de: 'absolute Unsicherheit von x', zh: 'x 的绝对不确定度', en: 'absolute uncertainty of x' }],
      ['Δx : x', { de: 'relative Unsicherheit von x', zh: 'x 的相对不确定度', en: 'relative uncertainty of x' }]
    ],
    example: {
      de: 'Ein Läufer braucht für 50 m (auf 0,1 m genau) 8,0 s (auf 0,2 s genau). Wie schnell ist er?\n\n1. Geschwindigkeit: 50 m : 8,0 s = 6,25 m/s\n\n2. Strecke: 0,1 : 50 = 0,2 %\n\n3. Zeit: 0,2 : 8,0 = 2,5 %\n\n4. Zusammen: 2,7 %\n\n5. Absolut: 2,7 % von 6,25 m/s sind 0,17 m/s\n\nErgebnis: **6,3 ± 0,2 m/s**. Ein besseres Maßband würde nichts nützen, eine Lichtschranke dagegen viel.',
      zh: '一名跑步者跑 50 m（误差 0.1 m）用了 8.0 s（误差 0.2 s）。他或她有多快？\n\n1. 速度：50 m ÷ 8.0 s = 6.25 m/s\n\n2. 路程：0.1 ÷ 50 = 0.2 %\n\n3. 时间：0.2 ÷ 8.0 = 2.5 %\n\n4. 合计：2.7 %\n\n5. 绝对值：6.25 m/s 的 2.7 % 是 0.17 m/s\n\n结果：**6.3 ± 0.2 m/s**。换更好的卷尺没用，用光电门却大有帮助。',
      en: 'A runner needs 8.0 s (to within 0.2 s) for 50 m (to within 0.1 m). How fast is that?\n\n1. Speed: 50 m : 8.0 s = 6.25 m/s\n\n2. Distance: 0.1 : 50 = 0.2 %\n\n3. Time: 0.2 : 8.0 = 2.5 %\n\n4. Together: 2.7 %\n\n5. Absolute: 2.7 % of 6.25 m/s is 0.17 m/s\n\nResult: **6.3 ± 0.2 m/s**. A better measuring tape would be of no use, a light gate on the other hand would help a lot.'
    },
    deeper: {
      de: '**Und wenn eine Größe quadriert wird?** Dann zählt ihre relative Unsicherheit doppelt, denn x² = x · x. Beim Volumen einer Kugel zählt der Radius sogar dreifach.\n\n**Ist der ungünstigste Fall nicht übertrieben?** Oft schon. Dass alle Messungen gleichzeitig in die schlechte Richtung abweichen, ist selten. Sind die Abweichungen unabhängig voneinander, rechnet man in der Oberstufe wie beim Satz des Pythagoras: Man quadriert die Anteile, addiert sie und zieht die Wurzel. Aus 3 % und 4 % werden so nicht 7 %, sondern 5 %.',
      zh: '**如果一个量要平方呢？** 那么它的相对不确定度要算两次，因为 x² = x · x。求球的体积时，半径甚至要算三次。\n\n**最坏情况是不是太夸张了？** 常常是。所有测量同时往坏的方向偏，这很少见。如果各误差互相独立，高年级会像勾股定理那样算：先平方，再相加，然后开方。这样 3 % 和 4 % 合起来不是 7 %，而是 5 %。',
      en: '**And if a quantity is squared?** Then its relative uncertainty counts twice, because x² = x · x. For the volume of a sphere the radius even counts three times.\n\n**Is the worst case not exaggerated?** Often it is. That all measurements deviate in the bad direction at once is rare. If the deviations are independent of each other, in the upper years one calculates as with Pythagoras’ theorem: square the shares, add them and take the root. So 3 % and 4 % do not become 7 % but 5 %.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1 mm ist überall gleich schlimm.“', zh: '“1 mm 的误差在哪儿都一样严重。”', en: '"1 mm is equally bad everywhere."' },
      fix: { de: 'Bei 5 mm sind es 20 %, bei 80 mm nur 1,25 %.', zh: '对 5 mm 是 20 %，对 80 mm 只有 1.25 %。', en: 'For 5 mm it is 20 %, for 80 mm only 1.25 %.' }
    },
    {
      claim: { de: '„Mehr Nachkommastellen machen das Ergebnis genauer.“', zh: '“小数位越多，结果越准。”', en: '"More decimal places make the result more accurate."' },
      fix: {
        de: 'Der Taschenrechner weiß nichts von deinem Lineal. Genauer wird es nur durch bessere Messungen.',
        zh: '计算器不知道你用的是什么尺。只有测得更好，结果才会更准。',
        en: 'The calculator knows nothing about your ruler. Only better measurements make it more accurate.'
      }
    },
    {
      claim: { de: '„Beim Abziehen heben sich die Fehler auf.“', zh: '“相减时误差会抵消。”', en: '"When subtracting, the errors cancel."' },
      fix: {
        de: 'Darauf kann man sich nur verlassen, wenn beide Messungen denselben systematischen Fehler haben. Zufällige Abweichungen können sich genauso gut verstärken.',
        zh: '只有两次测量含有同样的系统误差时才靠得住。随机误差同样可能互相叠加。',
        en: 'One can only rely on that if both measurements have the same systematic error. Random deviations can just as well add up.'
      }
    }
  ],
  life: {
    de: '**Blitzer.** Bei Geschwindigkeitskontrollen in Deutschland zieht die Polizei einen Teil des Messwerts als Toleranz ab. So wird niemand nur wegen der Unsicherheit des Geräts bestraft.\n\n**Umfragen.** „Partei A 21 %, Partei B 20 %“ bei einer Unsicherheit von etwa 3 Punkten heißt: Niemand weiß, wer vorn liegt.\n\n**Sport.** Beim Schwimmen misst man auf Hundertstel. Tausendstel wären sinnlos, denn die Bahnen eines Beckens dürfen sich um einige Zentimeter in der Länge unterscheiden.\n\n**Rezept und Medikament.** Beim Mehl sind 5 g mehr egal, bei einem Medikament mit 5 mg Wirkstoff nicht. Frage immer: 5 g wovon?\n\n**Fieber.** Zeigt das Thermometer 37,9 °C und ist es auf 0,2 °C genau, liegt die Temperatur zwischen 37,7 °C und 38,1 °C. Ob die Grenze von 38 °C überschritten ist, lässt sich so nicht entscheiden.\n\n**Selbst ausprobieren.** Bestimme die Dichte einer Münze. Miss die Dicke eines Stapels von zehn gleichen Münzen und teile durch zehn. Um wie viel wird dein Ergebnis dadurch sicherer?',
    zh: '**测速。** 德国警察测速时，会从测量值中减去一部分作为容差，这样就不会有人只因仪器的不确定度而受罚。\n\n**民意调查。** “A 党 21 %，B 党 20 %”，而不确定度约为 3 个百分点，意思是：没人知道谁领先。\n\n**体育。** 游泳比赛计时到百分之一秒。千分之一秒没有意义，因为泳池各泳道的长度允许相差几厘米。\n\n**菜谱和药。** 面粉多 5 g 没关系，有效成分只有 5 mg 的药却差不得。永远要问：是多少里面的 5 g？\n\n**发烧。** 体温计显示 37.9 °C，误差 0.2 °C，体温就在 37.7 °C 到 38.1 °C 之间。是否超过 38 °C 这条界线，单凭这次测量无法判断。\n\n**自己试试。** 测一枚硬币的密度。量十枚相同硬币叠起来的厚度，再除以十。结果因此可靠了多少？',
    en: '**Speed cameras.** In speed checks in Germany the police subtract part of the measured value as a tolerance. So nobody is fined only because of the uncertainty of the device.\n\n**Polls.** "Party A 21 %, party B 20 %" with an uncertainty of about 3 points means: nobody knows who is ahead.\n\n**Sport.** In swimming, times are measured to hundredths. Thousandths would be pointless, because the lanes of a pool may differ in length by a few centimetres.\n\n**Recipe and medicine.** With flour 5 g more do not matter, with a medicine containing 5 mg of active substance they do. Always ask: 5 g out of how much?\n\n**Fever.** If the thermometer shows 37.9 °C and is accurate to 0.2 °C, the temperature lies between 37.7 °C and 38.1 °C. Whether the limit of 38 °C has been passed cannot be decided this way.\n\n**Try it yourself.** Find the density of a coin. Measure the thickness of a stack of ten equal coins and divide by ten. How much more certain does this make your result?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Würfel hat die Kantenlänge 10,0 mm ± 0,1 mm. Wie unsicher ist sein Volumen höchstens ungefähr?',
        zh: '一个立方体的棱长是 10.0 mm ± 0.1 mm。体积的不确定度最多约多少？',
        en: 'A cube has an edge of 10.0 mm ± 0.1 mm. How uncertain is its volume at most, roughly?'
      },
      options: [{ de: '1 %', zh: '1 %', en: '1 %' }, { de: '3 %', zh: '3 %', en: '3 %' }, { de: '10 %', zh: '10 %', en: '10 %' }],
      answer: 1,
      explain: { de: 'Die Kante kommt dreimal vor: 1 % + 1 % + 1 %.', zh: '棱长出现三次：1 % + 1 % + 1 %。', en: 'The edge appears three times: 1 % + 1 % + 1 %.' }
    },
    {
      q: {
        de: 'Ein leeres Glas wiegt 212 g, mit Zucker 220 g, beides auf 1 g genau. Wie viel Zucker ist darin?',
        zh: '空杯重 212 g，加糖后 220 g，两次都精确到 1 g。里面有多少糖？',
        en: 'An empty glass has a mass of 212 g, with sugar 220 g, both to within 1 g. How much sugar is in it?'
      },
      options: [{ de: '8 ± 0 g', zh: '8 ± 0 g', en: '8 ± 0 g' }, { de: '8 ± 1 g', zh: '8 ± 1 g', en: '8 ± 1 g' }, { de: '8 ± 2 g', zh: '8 ± 2 g', en: '8 ± 2 g' }],
      answer: 2,
      explain: { de: '1 g + 1 g = 2 g. Das sind schon 25 %.', zh: '1 g + 1 g = 2 g，已经是 25 % 了。', en: '1 g + 1 g = 2 g. That is already 25 %.' }
    },
    {
      q: {
        de: '200 Büroklammern wiegen zusammen 80 g ± 1 g. Wie schwer ist eine?',
        zh: '200 个回形针共重 80 g ± 1 g。一个多重？',
        en: '200 paper clips together have a mass of 80 g ± 1 g. What is the mass of one?'
      },
      options: [
        { de: '0,400 ± 0,005 g', zh: '0.400 ± 0.005 g', en: '0.400 ± 0.005 g' },
        { de: '0,4 ± 1 g', zh: '0.4 ± 1 g', en: '0.4 ± 1 g' },
        { de: '0,400 ± 0,2 g', zh: '0.400 ± 0.2 g', en: '0.400 ± 0.2 g' }
      ],
      answer: 0,
      explain: { de: 'Wert und Unsicherheit werden durch 200 geteilt.', zh: '数值和不确定度都除以 200。', en: 'Value and uncertainty are divided by 200.' }
    },
    {
      q: {
        de: 'Strom und Spannung sind auf 1 % und 6 % genau. Du willst den Widerstand R = U : I genauer kennen. Was tust du?',
        zh: '电流的不确定度是 1 %，电压是 6 %。你想更准确地知道电阻 R = U : I。该怎么做？',
        en: 'Current and voltage are accurate to 1 % and 6 %. You want to know the resistance R = U : I more exactly. What do you do?'
      },
      options: [
        { de: 'den Strom genauer messen', zh: '更准确地测电流', en: 'measure the current more exactly' },
        { de: 'die Spannung genauer messen', zh: '更准确地测电压', en: 'measure the voltage more exactly' },
        { de: 'mit mehr Stellen rechnen', zh: '计算时多取几位', en: 'calculate with more digits' }
      ],
      answer: 1,
      explain: { de: 'Die schlechteste Messung zuerst.', zh: '先改进最差的测量。', en: 'The worst measurement first.' }
    }
  ],
  ledger: [
    { v: 1.25, calc: () => 100 / 80, note: '' },
    { v: 2.5, calc: () => 100 / 40, note: '' },
    { v: 20, calc: () => 100 / 5, note: '' },
    { v: 2.3, calc: () => Math.round(1000 / 43.2) / 10, note: '' },
    { v: 26, calc: () => Math.round(1.25 + 2.5 + 20 + 2.31), note: '' },
    { v: 8.1, calc: () => Math.round(10 * (1.25 + 2.5 + 2 + 2.31)) / 10, note: '' },
    { v: 3.7, calc: () => Math.round(10 * (1.25 + 0.25 + 2 + 0.23)) / 10, note: '' },
    { v: 6.25, calc: () => 50 / 8, note: '' },
    { v: 2.7, calc: () => 0.2 + 2.5, note: '' },
    { v: 0.17, calc: () => Math.round(6.25 * 2.7) / 100, note: '' },
    { v: 0.002, calc: () => 1 / 500, note: '' },
    { v: 5, calc: () => Math.hypot(3, 4), note: '' },
    { v: 0.005, calc: () => 1 / 200, note: '' }
  ]
});
