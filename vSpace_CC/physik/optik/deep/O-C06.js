/* O-C06 · Wissen: Drei Wege zur Brennweite */
Lab.deep({
  id: 'O-C06',
  lead: {
    de: 'Eine Linse ohne Aufschrift, eine Lampe, ein Schirm und ein Lineal: Damit lässt sich die Brennweite auf drei Arten bestimmen, von grob bis genau.',
    zh: '一块没有标注的透镜、一盏灯、一块屏和一把尺：用它们可以用三种方法测出焦距，从粗略到精确。',
    en: 'A lens without a label, a lamp, a screen and a ruler: with these the focal length can be found in three ways, from rough to exact.'
  },
  seen: {
    de: 'Alle drei Wege führten zu **f = 10 cm**:\n\n- **Fernes Licht:** Das Haus wurde 10 cm hinter der Linse scharf.\n- **Linsengleichung:** Lampe bei g = 30 cm, Bild bei b = 15 cm. Bei g = 15 cm lag das Bild bei 30 cm, bei g = 20 cm genau bei 20 cm.\n- **Zwei Stellungen:** Lampe und Schirm standen fest 45 cm auseinander. Scharf war es, wenn die Linse 15 cm oder 30 cm von der Lampe entfernt war.\n\nBei nur 40 cm Abstand blieb eine einzige scharfe Stellung übrig, darunter keine mehr.',
    zh: '三种方法都得到 **f = 10 cm**：\n\n- **远处的光：** 房子在透镜后 10 cm 处成清晰的像。\n- **透镜公式：** 灯在 g = 30 cm，像在 b = 15 cm。g = 15 cm 时像在 30 cm，g = 20 cm 时像正好在 20 cm。\n- **两个位置：** 灯和屏固定相距 45 cm。透镜离灯 15 cm 或 30 cm 时，像是清晰的。\n\n相距只有 40 cm 时，只剩一个清晰的位置；再近就没有了。',
    en: 'All three ways led to **f = 10 cm**:\n\n- **Distant light:** the house became sharp 10 cm behind the lens.\n- **Lens equation:** lamp at g = 30 cm, image at b = 15 cm. At g = 15 cm the image was at 30 cm, at g = 20 cm exactly at 20 cm.\n- **Two positions:** lamp and screen stood fixed 45 cm apart. It was sharp when the lens was 15 cm or 30 cm from the lamp.\n\nAt a distance of only 40 cm a single sharp position remained, below that none.'
  },
  why: {
    de: '**Warum kommt fernes Licht parallel an?** Von einem Punkt am Haus gehen Strahlen in alle Richtungen. Auf die kleine Linse treffen aber nur die, die fast genau dieselbe Richtung haben. Je weiter der Punkt entfernt ist, desto besser stimmt das. Ab etwa 10 m Entfernung ist der Fehler bei unserer Linse höchstens rund 1 %.\n\n**Was heißt „scharf“?** Alle Strahlen, die von einem Punkt der Lampe ausgehen und durch die Linse laufen, treffen sich wieder in einem Punkt. Steht der Schirm genau dort, entsteht ein Bildpunkt. Steht er davor oder dahinter, trifft jedes Strahlenbündel einen kleinen Kreis. Viele überlappende Kreise ergeben ein verwaschenes Bild.\n\n**Warum darf man g und b vertauschen?** Licht kann jeden Weg auch rückwärts gehen. Wenn die Lampe bei 30 cm ein Bild in 15 cm Abstand liefert, dann liefert eine Lampe bei 15 cm ein Bild in 30 cm Abstand. In der Gleichung sieht man das auch: 1 : g und 1 : b werden nur addiert, und die Reihenfolge ist egal.\n\n**Warum gibt es zwei scharfe Stellungen?** Genau aus diesem Grund. Ist der Abstand zwischen Lampe und Schirm fest, passt das Paar 15 und 30 ebenso gut wie 30 und 15. Einmal steht die Linse nahe an der Lampe, dann ist das Bild groß. Einmal steht sie nahe am Schirm, dann ist es klein.\n\n**Warum gibt es unter 4 · f kein Bild?** Rückt man Lampe und Schirm zusammen, wandern die beiden Stellungen aufeinander zu. Bei e = 4 · f fallen sie in der Mitte zusammen: g = b = 2 · f. Noch kleiner kann die Summe g + b nicht werden. Macht man g kleiner, wächst b stärker, als g schrumpft.\n\n**Warum ist Weg 3 der genaueste?** Eine echte Linse ist dick. Von wo aus soll man messen, von der Vorderseite, der Mitte oder der Rückseite? Bei Weg 1 und 2 geht dieser Fehler voll ein. Bei Weg 3 braucht man nur zwei Strecken: den Abstand e und die **Verschiebung** d. Bei einer Verschiebung ist es gleich, an welcher Stelle der Fassung man abliest, solange es immer dieselbe ist. Nur beim Abstand e bleibt ein winziger Rest.\n\n**Wie findet man die schärfste Stelle?** Nicht einmal hinschieben und fertig. Man nähert sich von links, bis es scharf wirkt, notiert den Wert, nähert sich dann von rechts und notiert wieder. Die Mitte ist besser als jeder der beiden Werte. Ein feines Muster, etwa ein Stück Millimeterpapier vor der Lampe, hilft dem Auge.\n\n**Welchen Weg soll man nehmen?** Am besten zwei. Der erste gibt in zehn Sekunden eine Schätzung, der dritte den genauen Wert. Passen beide zusammen, ist ein grober Fehler unwahrscheinlich.',
    zh: '**为什么远处的光是平行的？** 房子上的一点向各个方向发出光线，但射到小小透镜上的，只有方向几乎相同的那些。点越远，就越接近平行。对我们这块透镜来说，距离超过约 10 m，误差最多约 1 %。\n\n**“清晰”是什么意思？** 从灯上一点发出、穿过透镜的所有光线，会重新会聚到一点。屏正好在那里，就得到一个像点。屏在它前面或后面，每束光照到的就是一个小圆。许多小圆互相重叠，像就模糊了。\n\n**为什么 g 和 b 可以互换？** 光可以沿任何一条路原路返回。灯在 30 cm 处，像在 15 cm 处；那么灯在 15 cm 处，像就在 30 cm 处。从公式也看得出来：1/g 和 1/b 只是相加，顺序无所谓。\n\n**为什么有两个清晰的位置？** 正是这个原因。灯和屏的距离固定时，15 和 30 这一对行，30 和 15 也行。一次透镜靠近灯，像大；一次靠近屏，像小。\n\n**为什么小于 4f 就没有像？** 把灯和屏移近，两个位置就互相靠拢。e = 4f 时，它们在正中间重合：g = b = 2f。g + b 不可能更小了：g 减小时，b 增加得比 g 减少得更多。\n\n**为什么方法三最精确？** 真正的透镜是有厚度的。该从前表面、中间还是后表面量起？在方法一和方法二里，这个误差全部进入结果。方法三只需要两段长度：距离 e 和**移动量** d。量移动量时，读镜框上的哪个位置都行，只要每次读同一处。只有距离 e 里还留有极小的误差。\n\n**怎样找到最清晰的位置？** 不是推过去一次就完事。先从左边靠近，看着清晰了就记下数值；再从右边靠近，再记一次。两者的中间值比任何一个都好。在灯前放一张精细的图案，比如一小片毫米方格纸，眼睛更容易判断。\n\n**该用哪种方法？** 最好用两种。第一种十秒钟就能给出估计，第三种给出精确值。两者吻合，就不太可能有大错。',
    en: '**Why does distant light arrive parallel?** From a point on the house rays go in all directions. But only those with almost exactly the same direction hit the small lens. The further away the point is, the better this is true. For our lens, from a distance of about 10 m on, the error is at most about 1 %.\n\n**What does "sharp" mean?** All rays that leave one point of the lamp and pass through the lens meet again in one point. If the screen stands exactly there, an image point forms. If it stands in front of or behind it, each bundle of rays hits a small circle. Many overlapping circles give a blurred image.\n\n**Why may g and b be swapped?** Light can also travel every path backwards. If the lamp at 30 cm gives an image at 15 cm, then a lamp at 15 cm gives an image at 30 cm. One also sees it in the equation: 1 : g and 1 : b are only added, and the order does not matter.\n\n**Why are there two sharp positions?** For exactly this reason. If the distance between lamp and screen is fixed, the pair 15 and 30 fits just as well as 30 and 15. Once the lens is close to the lamp, then the image is large. Once it is close to the screen, then it is small.\n\n**Why is there no image below 4 · f?** If lamp and screen are moved together, the two positions approach each other. At e = 4 · f they meet in the middle: g = b = 2 · f. The sum g + b cannot get any smaller. If one makes g smaller, b grows by more than g shrinks.\n\n**Why is way 3 the most exact?** A real lens is thick. From where should one measure, from the front, the middle or the back? In ways 1 and 2 this error enters fully. In way 3 one needs only two lengths: the distance e and the **shift** d. For a shift it does not matter at which point of the mount one reads, as long as it is always the same. Only in the distance e a tiny remainder is left.\n\n**How does one find the sharpest position?** Not by pushing it there once and that is it. One approaches from the left until it looks sharp, notes the value, then approaches from the right and notes again. The middle is better than either of the two values. A fine pattern, such as a piece of graph paper in front of the lamp, helps the eye.\n\n**Which way should one take?** Preferably two. The first gives an estimate in ten seconds, the third the exact value. If both agree, a gross mistake is unlikely.'
  },
  formula: {
    intro: { de: 'Weg 2 und Weg 3 als Formeln:', zh: '方法二和方法三的公式：', en: 'Way 2 and way 3 as formulas:' },
    eq: '1/f = 1/g + 1/b\nf = (e² − d²) / (4 · e)',
    read: {
      de: 'e ist der feste Abstand zwischen Lampe und Schirm, d der Weg der Linse zwischen den beiden scharfen Stellungen.',
      zh: 'e 是灯和屏的固定距离，d 是透镜在两个清晰位置之间移动的距离。',
      en: 'e is the fixed distance between lamp and screen, d the path of the lens between the two sharp positions.'
    },
    symbols: [
      ['f', { de: 'Brennweite', zh: '焦距', en: 'focal length' }],
      ['g', { de: 'Gegenstandsweite, Lampe bis Linse', zh: '物距，灯到透镜', en: 'object distance, lamp to lens' }],
      ['b', { de: 'Bildweite, Linse bis Schirm', zh: '像距，透镜到屏', en: 'image distance, lens to screen' }],
      ['e, d', { de: 'Abstand und Verschiebung bei Weg 3', zh: '方法三中的距离和移动量', en: 'distance and shift in way 3' }]
    ],
    example: {
      de: 'Lampe und Schirm stehen 50 cm auseinander. Scharf ist es, wenn die Linse 13,8 cm und 36,2 cm von der Lampe entfernt ist.\n\n1. Verschiebung: d = 36,2 − 13,8 = 22,4 cm\n\n2. e² = 2500 cm², d² = 502 cm²\n\n3. Differenz: 1998 cm²\n\n4. Durch 4 · 50 cm = 200 cm: **f = 10,0 cm**',
      zh: '灯和屏相距 50 cm。透镜离灯 13.8 cm 和 36.2 cm 时，像清晰。\n\n1. 移动量：d = 36.2 − 13.8 = 22.4 cm\n\n2. e² = 2500 cm²，d² = 502 cm²\n\n3. 相差：1998 cm²\n\n4. 除以 4 × 50 cm = 200 cm：**f = 10.0 cm**',
      en: 'Lamp and screen are 50 cm apart. It is sharp when the lens is 13.8 cm and 36.2 cm from the lamp.\n\n1. Shift: d = 36.2 − 13.8 = 22.4 cm\n\n2. e² = 2500 cm², d² = 502 cm²\n\n3. Difference: 1998 cm²\n\n4. Divided by 4 · 50 cm = 200 cm: **f = 10.0 cm**'
    },
    deeper: {
      de: '**Woher kommt die Formel für Weg 3?** In der ersten Stellung ist g kleiner als b, in der zweiten sind sie vertauscht. Es gilt also g + b = e und b − g = d. Daraus folgt b = (e + d) : 2 und g = (e − d) : 2. Das Produkt ist g · b = (e² − d²) : 4. Die Linsengleichung kann man auch als f = g · b : (g + b) schreiben. Einsetzen liefert sofort f = (e² − d²) : (4 · e). Das Verfahren heißt nach seinem Erfinder **Bessel-Verfahren**.\n\n**Eine Gerade aus Weg 2.** Misst man viele Paare g und b, trägt man 1 : b gegen 1 : g auf. Die Punkte liegen auf einer fallenden Geraden, und dort, wo sie die Achsen schneidet, steht jeweils 1 : f. So nutzt man alle Messungen auf einmal und erkennt Ausreißer.\n\n**Farbige Ränder.** Glas bricht blaues Licht etwas stärker als rotes. Deshalb ist die Brennweite für Blau etwas kleiner. Wer sehr genau misst, setzt einen Farbfilter vor die Lampe.',
      zh: '**方法三的公式从哪来？** 在第一个位置 g 比 b 小，在第二个位置两者互换。所以 g + b = e，b − g = d。由此得 b = (e + d) ÷ 2，g = (e − d) ÷ 2，乘积 g · b = (e² − d²) ÷ 4。透镜公式也可以写成 f = g · b ÷ (g + b)。代进去就得到 f = (e² − d²) ÷ (4e)。这个方法以发明者的名字命名，叫**贝塞尔法**。\n\n**把方法二变成直线。** 测很多对 g 和 b，以 1/g 为横轴、1/b 为纵轴作图。各点落在一条下降的直线上，它与两轴的交点都是 1/f。这样一次用上全部测量，也容易看出异常值。\n\n**彩色的边。** 玻璃对蓝光的折射比红光稍强，所以蓝光的焦距略短。要测得很精确，可以在灯前放一块滤色片。',
      en: '**Where does the formula for way 3 come from?** In the first position g is smaller than b, in the second they are swapped. So g + b = e and b − g = d. From this b = (e + d) : 2 and g = (e − d) : 2. The product is g · b = (e² − d²) : 4. The lens equation can also be written as f = g · b : (g + b). Inserting gives f = (e² − d²) : (4 · e) at once. The procedure is called **Bessel’s method** after its inventor.\n\n**A straight line from way 2.** If one measures many pairs g and b, one plots 1 : b against 1 : g. The points lie on a falling straight line, and where it crosses the axes one reads 1 : f each time. In this way one uses all measurements at once and spots outliers.\n\n**Coloured edges.** Glass refracts blue light a little more strongly than red. That is why the focal length for blue is a little shorter. Whoever measures very exactly puts a colour filter in front of the lamp.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Bild entsteht immer im Brennpunkt.“', zh: '“像总是成在焦点上。”', en: '"The image always forms at the focus."' },
      fix: {
        de: 'Nur bei sehr fernen Gegenständen. Rückt der Gegenstand näher, wandert das Bild weiter weg.',
        zh: '只有物体非常远时才这样。物体移近，像就移远。',
        en: 'Only for very distant objects. If the object moves closer, the image moves further away.'
      }
    },
    {
      claim: { de: '„Halb abgedeckte Linse, halbes Bild.“', zh: '“遮住半块透镜，就只剩半个像。”', en: '"Lens half covered, half an image."' },
      fix: {
        de: 'Das Bild bleibt vollständig, es wird nur dunkler. Jeder Teil der Linse erzeugt das ganze Bild.',
        zh: '像仍然完整，只是变暗。透镜的每一部分都能成完整的像。',
        en: 'The image stays complete, it only gets darker. Every part of the lens makes the whole image.'
      }
    },
    {
      claim: { de: '„Zwei scharfe Stellungen heißt, ich habe falsch gemessen.“', zh: '“出现两个清晰位置，说明我测错了。”', en: '"Two sharp positions mean I measured wrongly."' },
      fix: {
        de: 'Sie müssen auftreten, sobald der Abstand größer als 4 · f ist. Genau das nutzt Weg 3.',
        zh: '只要距离大于 4f，就必然有两个。方法三用的正是这一点。',
        en: 'They must occur as soon as the distance is greater than 4 · f. Way 3 uses exactly this.'
      }
    }
  ],
  life: {
    de: '**Kamera.** Beim Scharfstellen verschiebt der Motor Linsen im Objektiv um Bruchteile eines Millimeters. Auf dem Objektiv steht die Brennweite, etwa 50 mm.\n\n**Auge.** Hier ist die Bildweite fest, denn die Netzhaut kann nicht wandern. Stattdessen ändert die Augenlinse ihre Brennweite.\n\n**Lesebrille.** Halte sie in die Sonne, aber nur kurz und über Stein, nie über Papier. Der Abstand des kleinsten Flecks ist die Brennweite. Die Stärke in Dioptrien ist 1 geteilt durch die Brennweite in Metern: 50 cm entsprechen 2 Dioptrien. Schau dabei nie durch die Linse in die Sonne!\n\n**Beamer.** Der Abstand zur Wand ist viel größer als die Brennweite. Darum steht das kleine Bild im Gerät fast im Brennpunkt, und an der Wand erscheint es riesig.',
    zh: '**相机。** 对焦时，马达把镜头里的镜片移动零点几毫米。镜头上标着焦距，例如 50 mm。\n\n**眼睛。** 这里像距是固定的，因为视网膜不能移动。改变的是晶状体的焦距。\n\n**老花镜。** 把它放在阳光下，只能短时间，而且下面要是石头，绝不能是纸。光斑最小时的距离就是焦距。度数（屈光度）是 1 除以以米为单位的焦距：50 cm 相当于 2 屈光度。千万不要透过镜片看太阳！\n\n**投影仪。** 到墙的距离远大于焦距，所以机器里的小图几乎就放在焦点上，墙上的像则非常大。',
    en: '**Camera.** When focusing, the motor shifts lenses inside by fractions of a millimetre. The focal length is written on the lens, for example 50 mm.\n\n**Eye.** Here the image distance is fixed, because the retina cannot move. Instead the eye lens changes its focal length.\n\n**Reading glasses.** Hold them in the sun, but only briefly and above stone, never above paper. The distance of the smallest spot is the focal length. The strength in dioptres is 1 divided by the focal length in metres: 50 cm correspond to 2 dioptres. Never look through the lens at the sun!\n\n**Projector.** The distance to the wall is much greater than the focal length. That is why the small picture in the device stands almost at the focus, and on the wall it appears huge.'
  },
  quiz: [
    {
      q: {
        de: 'g = 40 cm, b = 40 cm, das Bild ist scharf. Wie groß ist f?',
        zh: 'g = 40 cm，b = 40 cm，像清晰。f 是多少？',
        en: 'g = 40 cm, b = 40 cm, the image is sharp. What is f?'
      },
      options: [{ de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '80 cm', zh: '80 cm', en: '80 cm' }],
      answer: 0,
      explain: { de: 'g = b = 2 · f', zh: 'g = b = 2f', en: 'g = b = 2 · f' }
    },
    {
      q: {
        de: 'Eine Linse hat f = 15 cm. Wie weit müssen Lampe und Schirm mindestens auseinanderstehen?',
        zh: '一块透镜 f = 15 cm。灯和屏至少要相距多远？',
        en: 'A lens has f = 15 cm. How far apart must lamp and screen be at least?'
      },
      options: [{ de: '30 cm', zh: '30 cm', en: '30 cm' }, { de: '45 cm', zh: '45 cm', en: '45 cm' }, { de: '60 cm', zh: '60 cm', en: '60 cm' }],
      answer: 2,
      explain: { de: '4 · 15 cm = 60 cm', zh: '4 × 15 cm = 60 cm', en: '4 · 15 cm = 60 cm' }
    },
    {
      q: { de: 'Du klebst die untere Hälfte der Linse ab. Das scharfe Bild …', zh: '你把透镜的下半部分贴住。清晰的像……', en: 'You tape over the lower half of the lens. The sharp image …' },
      options: [
        { de: 'verliert die obere Hälfte', zh: '少了上半部分', en: 'loses its upper half' },
        { de: 'verliert die untere Hälfte', zh: '少了下半部分', en: 'loses its lower half' },
        { de: 'wird dunkler, bleibt aber ganz', zh: '变暗，但仍然完整', en: 'gets darker but stays complete' }
      ],
      answer: 2,
      explain: {
        de: 'Von jedem Punkt der Lampe treffen auch Strahlen die freie Hälfte.',
        zh: '灯上每一点都有光线射到没遮住的那一半。',
        en: 'From every point of the lamp rays also hit the free half.'
      }
    },
    {
      q: { de: 'Warum ist bei Weg 3 die Dicke der Linse kaum ein Problem?', zh: '为什么在方法三里透镜的厚度几乎不成问题？', en: 'Why is the thickness of the lens hardly a problem in way 3?' },
      options: [
        { de: 'Weil man nur Verschiebungen der Linse misst.', zh: '因为只量透镜移动了多少。', en: 'Because one only measures shifts of the lens.' },
        { de: 'Weil dicke Linsen keine Fehler machen.', zh: '因为厚透镜没有误差。', en: 'Because thick lenses make no errors.' },
        { de: 'Weil das Bild dort größer ist.', zh: '因为那里的像更大。', en: 'Because the image is larger there.' }
      ],
      answer: 0,
      explain: {
        de: 'Die Ablesestelle an der Fassung ist beide Male dieselbe und fällt heraus.',
        zh: '两次都读镜框上同一处，误差就抵消了。',
        en: 'The reading point on the mount is the same both times and cancels out.'
      }
    }
  ],
  ledger: [
    { v: 10, calc: () => 1 / (1 / 30 + 1 / 15), note: 'way 2' },
    { v: 10, calc: () => (45 ** 2 - 15 ** 2) / (4 * 45), note: 'way 3' },
    { v: 22.4, calc: () => 36.2 - 13.8, note: 'shift' },
    { v: 502, calc: () => 22.4 ** 2, note: 'd²' },
    { v: 1998, calc: () => 2500 - 502, note: 'difference' },
    { v: 200, calc: () => 4 * 50, note: '4e' },
    { v: 10, calc: () => 1998 / 200, note: 'f' },
    { v: 2, calc: () => 1 / 0.5, note: 'dioptres' }
  ]
});
