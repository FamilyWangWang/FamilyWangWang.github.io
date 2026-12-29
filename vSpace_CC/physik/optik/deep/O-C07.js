/* O-C07 · Wissen: Zucker messen mit einem Lichtring */
Lab.deep({
  id: 'O-C07',
  lead: {
    de: 'Ein Lichtfleck unter Wasser zeichnet von selbst einen Kreis. Sein Durchmesser verrät, wie stark die Flüssigkeit das Licht bricht, und damit sogar, wie viel Zucker darin ist.',
    zh: '水下的一个光点会自己画出一个圆。圆的直径能告诉你液体折射光的能力有多强，甚至还能知道里面有多少糖。',
    en: 'A spot of light under water draws a circle all by itself. Its diameter tells how strongly the liquid refracts light, and even how much sugar is in it.'
  },
  seen: {
    de: 'Rund um den Laserfleck blieb das Papier dunkel, außen war es hell. Der dunkle Kreis bei Wasser:\n\n<table><tr><th>Höhe</th><th>Durchmesser</th><th>Verhältnis</th></tr><tr><td>5 mm</td><td>22,7 mm</td><td>4,54</td></tr><tr><td>10 mm</td><td>45,4 mm</td><td>4,54</td></tr><tr><td>20 mm</td><td>90,8 mm</td><td>4,54</td></tr></table>\n\nMit Zucker schrumpfte der Kreis: Bei 10 mm Höhe waren es 45,4 mm ohne Zucker, 43,1 mm mit 20 % und 39,7 mm mit 50 %. Der unbekannte Sirup hatte 40,8 mm, also **40 % Zucker**.',
    zh: '激光点周围的纸是暗的，外面是亮的。水中的暗圆：\n\n<table><tr><th>高度</th><th>直径</th><th>比值</th></tr><tr><td>5 mm</td><td>22.7 mm</td><td>4.54</td></tr><tr><td>10 mm</td><td>45.4 mm</td><td>4.54</td></tr><tr><td>20 mm</td><td>90.8 mm</td><td>4.54</td></tr></table>\n\n加了糖，圆就变小：液高 10 mm 时，无糖为 45.4 mm，含糖 20 % 为 43.1 mm，含糖 50 % 为 39.7 mm。未知糖浆是 40.8 mm，也就是**含糖 40 %**。',
    en: 'Around the laser spot the paper stayed dark, further out it was bright. The dark circle with water:\n\n<table><tr><th>height</th><th>diameter</th><th>ratio</th></tr><tr><td>5 mm</td><td>22.7 mm</td><td>4.54</td></tr><tr><td>10 mm</td><td>45.4 mm</td><td>4.54</td></tr><tr><td>20 mm</td><td>90.8 mm</td><td>4.54</td></tr></table>\n\nWith sugar the circle shrank: at a height of 10 mm it was 45.4 mm without sugar, 43.1 mm with 20 % and 39.7 mm with 50 %. The unknown syrup had 40.8 mm, so **40 % sugar**.'
  },
  why: {
    de: '**Wohin geht das Licht vom Fleck?** Das nasse Papier streut es in alle Richtungen. Ein Teil läuft senkrecht nach oben, ein Teil schräg, ein Teil sehr flach. Oben trifft jeder Strahl auf die Grenze zwischen Wasser und Luft.\n\n**Was passiert an der Oberfläche?** Steile Strahlen gehen fast ganz hinaus in die Luft, nur wenige Prozent werden gespiegelt. Je flacher der Strahl ankommt, desto stärker wird er beim Austritt zur Seite geknickt. Beim **Grenzwinkel** müsste er genau an der Oberfläche entlanglaufen. Noch flachere Strahlen haben keinen Ausgang mehr: Sie werden vollständig zurückgeworfen. Das ist die [[totalreflexion|Totalreflexion]].\n\n**Warum entsteht ein Kreis?** Ein Strahl am Grenzwinkel läuft schräg nach oben, wird gespiegelt und kommt gleich schräg wieder herunter. Er landet in einem festen Abstand vom Fleck. Alle steileren Strahlen landen näher, sind aber schwach, weil das meiste Licht entkommen ist. Alle flacheren landen weiter außen und bringen ihr ganzes Licht mit. Deshalb springt die Helligkeit genau dort. Und weil es in jeder Richtung gleich ist, wird die Grenze ein Kreis.\n\n**Warum wächst der Kreis mit der Höhe?** Der Weg nach oben und zurück ist wie ein Dreieck mit festen Winkeln. Verdoppelt man die Höhe, verdoppeln sich alle Seiten. Darum ist das **Verhältnis** aus Durchmesser und Höhe das, was zählt.\n\n**Warum schrumpft der Kreis bei Zucker?** Zuckerwasser hat eine größere **Brechzahl**: Licht ist darin langsamer als in Wasser. Der Knick an der Oberfläche fällt stärker aus, und der Grenzwinkel wird kleiner. Schon steilere Strahlen werden ganz zurückgeworfen, und die landen näher am Fleck.\n\n**Wozu die Eichkurve?** Man könnte aus dem Kreis die Brechzahl berechnen. Aber welche Brechzahl gehört zu 40 % Zucker? Das sagt keine einfache Formel. Also misst man Lösungen mit bekanntem Gehalt und zeichnet die Kurve. Danach liest man für jede unbekannte Probe den Gehalt ab. So arbeitet fast jedes Messgerät im Labor.\n\n**Was muss gleich bleiben?** Die Höhe, denn sie wirkt genauso stark wie die Flüssigkeit. Die Temperatur, denn warme Flüssigkeit bricht etwas schwächer. Und die Farbe des Lichts, denn Blau wird stärker gebrochen als Rot. Deshalb nimmt man einen Laser: Er hat nur eine einzige Farbe.\n\n**Achtung, Laser!** Nie in den Strahl oder in sein Spiegelbild auf der Oberfläche schauen. Für diesen Versuch reicht ein Laser der Klasse 1 oder 2.\n\n**Warum nasses Papier?** Trockenes Papier liegt nie ganz am Glas an. Dazwischen bleibt Luft, und das Licht müsste erst durch diese Luft. Dann käme es gar nicht flach genug ins Wasser, und der Kreis würde fehlen. Nasses Papier dagegen hat direkten Kontakt mit der Flüssigkeit, es streut das Licht in wirklich alle Richtungen. Deshalb drückt man vor dem Messen alle Luftblasen unter dem Papier heraus.',
    zh: '**从亮点发出的光去了哪里？** 湿纸把光向各个方向散射。一部分竖直向上，一部分斜着，一部分非常平。到了上面，每条光线都会碰到水和空气的分界面。\n\n**在水面上发生了什么？** 陡的光线几乎全部射到空气中，只有百分之几被反射。光线越平，射出时偏折得越厉害。到了**临界角**，它就得恰好贴着水面走。再平一些的光线就没有出路了：全部被反射回来。这就是[[totalreflexion|全反射]]。\n\n**为什么会出现圆？** 以临界角射出的光线斜着向上，被反射后又以同样的斜度回来，落在离亮点固定距离的地方。更陡的光线落得更近，但很弱，因为大部分光跑掉了。更平的光线落得更远，而且带着全部的光。所以亮度正好在那里突变。各个方向都一样，分界线就成了圆。\n\n**为什么圆随高度变大？** 上去再下来的路线，就像一个角度固定的三角形。高度加倍，所有的边都加倍。所以真正有意义的是直径与高度的**比值**。\n\n**为什么加糖后圆变小？** 糖水的**折射率**更大：光在里面比在水里慢。水面上的偏折更厉害，临界角就更小。较陡的光线也会被全部反射，而它们落得离亮点更近。\n\n**校准曲线有什么用？** 可以由圆算出折射率。但含糖 40 % 对应多大的折射率？没有简单的公式能回答。所以要测含量已知的溶液，画出曲线。以后任何未知样品都能从曲线上读出含量。实验室里几乎所有测量仪器都是这样工作的。\n\n**哪些要保持不变？** 高度，因为它的影响和液体一样大；温度，因为液体温度高时折射稍弱；还有光的颜色，因为蓝光比红光折射得更强。所以用激光：它只有一种颜色。\n\n**小心激光！** 绝不能直视光束，也不能看它在液面上的反射。这个实验用 1 类或 2 类激光就够了。\n\n**为什么要用湿纸？** 干纸不会完全贴住，中间总有空气，光就得先穿过这层空气。这样射进水里的光不够平，圆就不会出现。湿纸则与液体直接接触，能把光真正散射到所有方向。所以测量之前，要把纸下面的气泡全部挤出去。',
    en: '**Where does the light from the spot go?** The wet paper scatters it in all directions. Some goes straight up, some at a slant, some very flat. At the top every ray meets the border between water and air.\n\n**What happens at the surface?** Steep rays go out into the air almost completely, only a few per cent are reflected. The flatter the ray arrives, the more it is bent to the side when leaving. At the **critical angle** it would have to run exactly along the surface. Even flatter rays have no way out: they are thrown back completely. This is [[totalreflexion|total reflection]].\n\n**Why does a circle form?** A ray at the critical angle goes up at a slant, is reflected and comes down again at the same slant. It lands at a fixed distance from the spot. All steeper rays land closer but are weak, because most of the light has escaped. All flatter ones land further out and bring all their light along. That is why the brightness jumps exactly there. And because it is the same in every direction, the border becomes a circle.\n\n**Why does the circle grow with the height?** The path up and back is like a triangle with fixed angles. If the height is doubled, all sides double. That is why the **ratio** of diameter and height is what counts.\n\n**Why does the circle shrink with sugar?** Sugar water has a larger **refractive index**: light is slower in it than in water. The bend at the surface is stronger, and the critical angle becomes smaller. Even steeper rays are now thrown back completely, and they land closer to the spot.\n\n**What is the calibration curve for?** One could work out the refractive index from the circle. But which refractive index belongs to 40 % sugar? No simple formula tells that. So one measures solutions of known content and draws the curve. After that one reads off the content for every unknown sample. Almost every measuring instrument in the lab works like this.\n\n**What must stay the same?** The height, because it has just as strong an effect as the liquid. The temperature, because warm liquid refracts a little less. And the colour of the light, because blue is refracted more than red. That is why one takes a laser: it has only a single colour.\n\n**Careful, laser!** Never look into the beam or its reflection on the surface. For this experiment a class 1 or 2 laser is enough.\n\n**Why wet paper?** Dry paper never lies quite flat. Air remains in between, and the light would first have to pass through this air. Then it would not enter the water at a shallow enough angle, and the circle would be missing. Wet paper has direct contact with the liquid and scatters the light in truly all directions. That is why one presses out all air bubbles under the paper before measuring.'
  },
  formula: {
    intro: { de: 'Vom Durchmesser zur Brechzahl:', zh: '由直径求折射率：', en: 'From the diameter to the refractive index:' },
    eq: 'n = √(1 + (4 · h / D)²)',
    read: {
      de: 'Man teilt die vierfache Höhe durch den Durchmesser, quadriert, zählt 1 dazu und zieht die Wurzel.',
      zh: '用四倍的高度除以直径，平方，加 1，再开方。',
      en: 'One divides four times the height by the diameter, squares, adds 1 and takes the root.'
    },
    symbols: [
      ['n', { de: 'Brechzahl der Flüssigkeit', zh: '液体的折射率', en: 'refractive index of the liquid' }],
      ['h', { de: 'Höhe der Flüssigkeit', zh: '液层高度', en: 'height of the liquid' }],
      ['D', { de: 'Durchmesser des dunklen Kreises', zh: '暗圆的直径', en: 'diameter of the dark circle' }]
    ],
    example: {
      de: 'Speiseöl, 10 mm hoch, der dunkle Kreis ist 37,5 mm breit.\n\n1. 4 · 10 mm = 40 mm\n\n2. 40 : 37,5 = 1,067\n\n3. Quadrat: 1,138\n\n4. Plus 1: 2,138\n\n5. Wurzel: **n = 1,46**\n\nÖl bricht das Licht also deutlich stärker als Wasser mit 1,33.',
      zh: '食用油，高 10 mm，暗圆宽 37.5 mm。\n\n1. 4 × 10 mm = 40 mm\n\n2. 40 ÷ 37.5 = 1.067\n\n3. 平方：1.138\n\n4. 加 1：2.138\n\n5. 开方：**n = 1.46**\n\n可见油的折射明显比水（1.33）强。',
      en: 'Cooking oil, 10 mm high, the dark circle is 37.5 mm wide.\n\n1. 4 · 10 mm = 40 mm\n\n2. 40 : 37.5 = 1.067\n\n3. Square: 1.138\n\n4. Plus 1: 2.138\n\n5. Root: **n = 1.46**\n\nSo oil refracts light clearly more strongly than water with 1.33.'
    },
    deeper: {
      de: '**Woher kommt die Formel?** Der Strahl am Grenzwinkel steigt um h und wandert dabei um D : 4 zur Seite, denn bis zum Rand des Kreises sind es zwei gleiche Stücke. Also gilt tan α = D : (4 · h). Außerdem ist am Grenzwinkel sin α = 1 : n. In einem rechtwinkligen Dreieck mit der Gegenkathete 1 und der Hypotenuse n ist die andere Kathete √(n² − 1), also tan α = 1 : √(n² − 1). Setzt man beides gleich, folgt n² − 1 = (4 · h : D)².\n\n**Wie genau ist das?** Bei Wasser ändert 1 mm im Durchmesser die Brechzahl um etwa 0,013. Zwischen zwei Zuckerstufen liegen aber nur rund 0,016. Ein Lineal reicht also gerade für grobe Stufen. Mit einer dickeren Schicht wird der Kreis größer und das Ergebnis genauer. Oder man fotografiert den Kreis mit einem Lineal daneben und misst am Bildschirm.\n\n**Der Trick mit der Geraden.** Trägt man D gegen h auf, liefert die Steigung das Verhältnis D : h. Ein fester Fehler bei der Höhe, etwa weil das Papier unter der Flüssigkeit liegt, verschiebt die Gerade nur und stört die Steigung nicht.',
      zh: '**公式从哪来？** 以临界角射出的光线上升 h 时，向旁边移动 D ÷ 4，因为到圆边正好是两段相等的路。所以 tan α = D ÷ (4h)。另外在临界角处 sin α = 1 ÷ n。在直角三角形中，对边为 1、斜边为 n，另一条直角边是 √(n² − 1)，于是 tan α = 1 ÷ √(n² − 1)。两式相等，得 n² − 1 = (4h ÷ D)²。\n\n**有多精确？** 对水来说，直径差 1 mm，折射率约差 0.013。而相邻两档糖水只差约 0.016。所以用直尺只勉强够分辨大的档次。液层更厚，圆更大，结果就更准。也可以在圆旁边放一把尺拍照，再在屏幕上量。\n\n**用直线的窍门。** 以 h 为横轴、D 为纵轴作图，斜率就是 D ÷ h。如果高度有一个固定的误差，比如纸在液体下面占了一点厚度，直线只是平移，斜率不受影响。',
      en: '**Where does the formula come from?** The ray at the critical angle climbs by h and moves sideways by D : 4, because it takes two equal pieces to reach the edge of the circle. So tan α = D : (4 · h). Also at the critical angle sin α = 1 : n. In a right-angled triangle with opposite side 1 and hypotenuse n the other side is √(n² − 1), so tan α = 1 : √(n² − 1). Setting both equal gives n² − 1 = (4 · h : D)².\n\n**How exact is this?** For water 1 mm in the diameter changes the refractive index by about 0.013. But two neighbouring sugar steps differ by only about 0.016. So a ruler is just enough for coarse steps. With a thicker layer the circle gets larger and the result more exact. Or one photographs the circle with a ruler beside it and measures on the screen.\n\n**The trick with the straight line.** If one plots D against h, the slope gives the ratio D : h. A fixed error in the height, for example because the paper lies under the liquid, only shifts the line and does not disturb the slope.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der dunkle Kreis ist der Schatten der Schale.“', zh: '“暗圆是盘子的影子。”', en: '"The dark circle is the shadow of the dish."' },
      fix: {
        de: 'Dann würde er nicht mit der Wasserhöhe wachsen. Ohne Wasser verschwindet er ganz.',
        zh: '那它就不会随水深变大。没有水时，它完全消失。',
        en: 'Then it would not grow with the water height. Without water it disappears completely.'
      }
    },
    {
      claim: { de: '„Innen ist gar kein Licht.“', zh: '“圆里面完全没有光。”', en: '"There is no light inside at all."' },
      fix: {
        de: 'Ein wenig wird auch bei steilen Strahlen gespiegelt. Innen ist es nur viel dunkler.',
        zh: '陡的光线也会反射一点点。里面只是暗得多。',
        en: 'A little is reflected for steep rays too. Inside it is only much darker.'
      }
    },
    {
      claim: { de: '„Totalreflexion gibt es auch von Luft nach Wasser.“', zh: '“从空气进入水也会全反射。”', en: '"Total reflection also happens from air into water."' },
      fix: {
        de: 'Nein. Sie tritt nur auf, wenn Licht aus dem stärker brechenden Stoff in den schwächer brechenden will.',
        zh: '不会。只有光从折射率大的物质射向折射率小的物质时才会发生。',
        en: 'No. It only occurs when light wants to go from the more strongly refracting material into the weaker one.'
      }
    }
  ],
  life: {
    de: '**Weinberg und Imkerei.** Ein Refraktometer sieht aus wie ein kleines Fernrohr. Ein Tropfen Traubensaft genügt, und eine Hell-Dunkel-Grenze zeigt auf einer Skala den Zucker an. So wird der Tag der Weinlese bestimmt.\n\n**Glasfaser.** Licht, das flach genug auf den Rand trifft, bleibt in der Faser gefangen. So kommt das Internet über Tausende Kilometer.\n\n**Diamant.** Seine Brechzahl ist 2,42, der Grenzwinkel nur 24°. Licht wird innen mehrmals gespiegelt, deshalb funkelt er.\n\n**Unter Wasser im Schwimmbad.** Schau schräg nach oben: Ab einem bestimmten Winkel siehst du keine Decke mehr, sondern den Boden des Beckens gespiegelt.',
    zh: '**葡萄园和养蜂场。** 折光仪像一支小望远镜。一滴葡萄汁就够了，明暗分界线会在刻度上指出含糖量。收葡萄的日子就是这样定下来的。\n\n**光纤。** 光以足够平的角度射到边缘，就被困在纤维里。互联网就这样传过几千公里。\n\n**钻石。** 它的折射率是 2.42，临界角只有 24°。光在里面反射好几次，所以闪闪发亮。\n\n**游泳池水下。** 斜着往上看：超过一定角度，就看不到天花板，而是看到池底的倒影。',
    en: '**Vineyard and beekeeping.** A refractometer looks like a small telescope. One drop of grape juice is enough, and a light-dark border shows the sugar on a scale. In this way the day of the grape harvest is chosen.\n\n**Optical fibre.** Light that hits the edge at a shallow enough angle stays trapped in the fibre. This is how the internet travels thousands of kilometres.\n\n**Diamond.** Its refractive index is 2.42, the critical angle only 24°. Light is reflected inside several times, that is why it sparkles.\n\n**Under water in the pool.** Look upwards at a slant: from a certain angle on you no longer see the ceiling but the floor of the pool mirrored.'
  },
  quiz: [
    {
      q: {
        de: 'Bei 8 mm Höhe ist der dunkle Kreis 32 mm breit. Wie breit ist er in derselben Flüssigkeit bei 12 mm?',
        zh: '液高 8 mm 时暗圆宽 32 mm。同一种液体高 12 mm 时多宽？',
        en: 'At a height of 8 mm the dark circle is 32 mm wide. How wide is it in the same liquid at 12 mm?'
      },
      options: [{ de: '36 mm', zh: '36 mm', en: '36 mm' }, { de: '48 mm', zh: '48 mm', en: '48 mm' }, { de: '64 mm', zh: '64 mm', en: '64 mm' }],
      answer: 1,
      explain: { de: '32 : 8 = 4 und 4 · 12 = 48', zh: '32 ÷ 8 = 4，4 × 12 = 48', en: '32 : 8 = 4 and 4 · 12 = 48' }
    },
    {
      q: {
        de: 'Warum muss die Schichthöhe bei allen Zuckerlösungen gleich sein, wenn man nur die Durchmesser vergleicht?',
        zh: '只比较直径时，为什么所有糖水的液层高度必须相同？',
        en: 'Why must the layer height be the same for all sugar solutions if one only compares the diameters?'
      },
      options: [
        { de: 'Weil sonst der Zucker nach unten sinkt.', zh: '不然糖会沉下去。', en: 'Because otherwise the sugar sinks to the bottom.' },
        { de: 'Weil der Laser sonst zu schwach ist.', zh: '不然激光太弱。', en: 'Because otherwise the laser is too weak.' },
        { de: 'Weil auch die Höhe den Durchmesser ändert.', zh: '因为高度也会改变直径。', en: 'Because the height changes the diameter too.' }
      ],
      answer: 2,
      explain: { de: 'Zwei Änderungen zugleich ergeben keine Antwort.', zh: '同时改变两样，就得不到答案。', en: 'Two changes at once give no answer.' }
    },
    {
      q: {
        de: 'Eine Flüssigkeit ist stärker brechend als Wasser. Was gilt für ihren Grenzwinkel gegen Luft?',
        zh: '某种液体的折射比水强。它对空气的临界角如何？',
        en: 'A liquid refracts more strongly than water. What holds for its critical angle to air?'
      },
      options: [
        { de: 'Er ist kleiner als bei Wasser.', zh: '比水的小。', en: 'It is smaller than for water.' },
        { de: 'Er ist gleich groß.', zh: '一样大。', en: 'It is the same.' },
        { de: 'Er ist größer als bei Wasser.', zh: '比水的大。', en: 'It is larger than for water.' }
      ],
      answer: 0,
      explain: { de: 'sin α = 1 : n. Größeres n, kleinerer Winkel.', zh: 'sin α = 1 ÷ n，n 越大，角越小。', en: 'sin α = 1 : n. Larger n, smaller angle.' }
    },
    {
      q: {
        de: 'Ein Saft liegt auf der Eichkurve genau zwischen 10 % und 20 %. Was darf man sagen?',
        zh: '一种果汁在校准曲线上正好位于 10 % 和 20 % 之间。可以怎么说？',
        en: 'A juice lies exactly between 10 % and 20 % on the calibration curve. What may one say?'
      },
      options: [
        { de: 'Er enthält sicher keinen Zucker.', zh: '肯定不含糖。', en: 'It certainly contains no sugar.' },
        { de: 'Er bricht so stark wie Zuckerwasser mit etwa 15 %.', zh: '它的折射和约 15 % 的糖水一样强。', en: 'It refracts as strongly as sugar water with about 15 %.' },
        { de: 'Er enthält 30 % Zucker.', zh: '含糖 30 %。', en: 'It contains 30 % sugar.' }
      ],
      answer: 1,
      explain: {
        de: 'Genau genommen misst man die Brechung. Auch Säure und andere gelöste Stoffe tragen dazu ein wenig bei.',
        zh: '严格说，测到的是折射。酸和其他溶解的物质也有一点贡献。',
        en: 'Strictly speaking one measures the refraction. Acid and other dissolved substances contribute a little too.'
      }
    }
  ],
  ledger: [
    { v: 4.54, calc: () => 4 / Math.sqrt(1.333 ** 2 - 1), note: 'ratio' },
    { v: 22.7, calc: () => 5 * 4 / Math.sqrt(1.333 ** 2 - 1), note: '5 mm' },
    { v: 45.4, calc: () => 10 * 4 / Math.sqrt(1.333 ** 2 - 1), note: '10 mm' },
    { v: 90.8, calc: () => 20 * 4 / Math.sqrt(1.333 ** 2 - 1), note: '20 mm' },
    { v: 43.1, calc: () => 40 / Math.sqrt(1.364 ** 2 - 1), note: '20 %' },
    { v: 39.7, calc: () => 40 / Math.sqrt(1.42 ** 2 - 1), note: '50 %' },
    { v: 40.8, calc: () => 40 / Math.sqrt(1.4 ** 2 - 1), note: '40 %' },
    { v: 1.067, calc: () => 40 / 37.5, note: 'oil' },
    { v: 1.138, calc: () => (40 / 37.5) ** 2, note: 'square' },
    { v: 2.138, calc: () => 1.138 + 1, note: 'plus 1' },
    { v: 1.46, calc: () => Math.sqrt(2.138), note: 'n oil' },
    { v: 24, calc: () => Math.asin(1 / 2.42) * 180 / Math.PI, note: 'diamond' },
    { v: 0.013, calc: () => Math.sqrt(1 + (40 / 44.4) ** 2) - 1.333, note: 'per mm' },
    { v: 0.016, calc: () => 1.364 - 1.348, note: 'sugar step' }
  ]
});
