/* O-B05 · Wissen: Totalreflexion / 全反射 / Total internal reflection */
Lab.deep({
  id: 'O-B05',
  lead: {
    de: 'Wenn Licht im Inneren von Plexiglas oder Wasser auf die Grenze zur Luft trifft, wird es vom Lot weg gebrochen. Ab einem bestimmten Einfallswinkel, dem [[grenzwinkel]] α<sub>G</sub>, kommt gar kein Licht mehr heraus: Es wird vollständig zurückgeworfen. Das ist die [[totalreflexion]].',
    zh: '光在有机玻璃或水的内部射到与空气的分界面时，会偏离法线折射。入射角一旦超过某个值，即[[grenzwinkel]] α<sub>G</sub>，就完全没有光能射出去了：光被全部反射回来。这就是[[totalreflexion]]。',
    en: 'When light inside acrylic or water meets the boundary with air, it is bent away from the normal. Above a certain angle of incidence, the [[grenzwinkel]] α<sub>G</sub>, no light gets out at all: it is reflected completely. That is [[totalreflexion]].'
  },
  seen: {
    de: `Du hast die Lichtquelle auf die **runde Seite** des Halbzylinders gestellt. Dort trifft der Strahl senkrecht auf die Rundung und geht ohne Knick hinein. Erst an der geraden Seite passiert etwas: Der Strahl trifft von innen auf die Grenze zur Luft, mit dem Einfallswinkel α.

Bei α = 20° tritt das Licht in die Luft aus, und zwar **vom Lot weg**: β ≈ 31°. Daneben siehst du einen schwachen reflektierten Strahl.

Dann hast du α Grad für Grad vergrößert. β wächst dabei schneller als α, und der reflektierte Strahl wird immer heller. Bei α = 42° streift das austretende Licht fast die Oberfläche (β nahe 90°). Bei α = 43° verschwindet der gebrochene Strahl ganz – der reflektierte Strahl hat jetzt das gesamte Licht.

Dieselbe Suche hast du mit Wasser wiederholt:

<table><tr><th>Stoff</th><th>größter Winkel, bei dem Licht austritt</th><th>Grenzwinkel α<sub>G</sub></th></tr><tr><td>Plexiglas</td><td>42°</td><td>≈ 42°</td></tr><tr><td>Wasser</td><td>48°</td><td>≈ 49°</td></tr></table>

Der Schieberegler geht nur in ganzen Grad. Bei Wasser tritt bei 48° noch Licht aus, bei 49° nicht mehr; der Grenzwinkel liegt also zwischen 48° und 49° (gerechnet: 48,8°, gerundet ≈ 49°). Bei Plexiglas liegt er zwischen 42° und 43° (gerechnet: 42,2°, gerundet ≈ 42°).

Wasser ist optisch dünner als Plexiglas, deshalb ist sein Grenzwinkel größer.`,
    zh: `你把光源放在了半圆柱的**圆弧面**一侧。光线垂直射到圆弧面上，不拐弯地进入。直到平直面才发生变化：光线从里面射到与空气的分界面上，入射角为 α。

α = 20° 时，光射入空气，并且**偏离法线**：β ≈ 31°。旁边还能看到一条很弱的反射光线。

接着你把 α 一度一度地调大。β 比 α 增长得更快，反射光线也越来越亮。α = 42° 时，射出的光几乎贴着表面（β 接近 90°）。α = 43° 时，折射光线完全消失——所有的光都在反射光线里。

你用水又做了同样的寻找：

<table><tr><th>介质</th><th>光还能射出的最大角度</th><th>临界角 α<sub>G</sub></th></tr><tr><td>有机玻璃</td><td>42°</td><td>≈ 42°</td></tr><tr><td>水</td><td>48°</td><td>≈ 49°</td></tr></table>

滑块只能调整到整数度。水在 48° 时还有光射出，49° 时就没有了；所以临界角在 48° 和 49° 之间（计算值 48.8°，四舍五入约 49°）。有机玻璃的临界角在 42° 和 43° 之间（计算值 42.2°，四舍五入约 42°）。

水比有机玻璃更光疏，所以它的临界角更大。`,
    en: `You put the light source on the **curved side** of the half-cylinder. There the ray hits the curved surface at right angles and goes in without bending. Only at the flat side does something happen: the ray hits the boundary with air from inside, at the angle of incidence α.

At α = 20° the light gets out into the air, **away from the normal**: β ≈ 31°. Next to it you see a weak reflected ray.

Then you increased α degree by degree. β grows faster than α, and the reflected ray gets brighter and brighter. At α = 42° the light coming out just grazes the surface (β close to 90°). At α = 43° the refracted ray vanishes completely – the reflected ray now carries all the light.

You repeated the same search with water:

<table><tr><th>Material</th><th>largest angle at which light gets out</th><th>critical angle α<sub>G</sub></th></tr><tr><td>acrylic</td><td>42°</td><td>≈ 42°</td></tr><tr><td>water</td><td>48°</td><td>≈ 49°</td></tr></table>

The slider only moves in whole degrees. For water, light still gets out at 48° but not at 49°; so the critical angle lies between 48° and 49° (calculated: 48.8°, rounded ≈ 49°). For acrylic it lies between 42° and 43° (calculated: 42.2°, rounded ≈ 42°).

Water is optically less dense than acrylic, so its critical angle is larger.`
  },
  why: {
    de: `Beim Übergang von Plexiglas in Luft wird das Licht vom Lot weg gebrochen, der Austrittswinkel β ist also immer größer als α. Vergrößerst du α, wächst β schneller mit, bis β = 90° erreicht ist: Das Licht würde genau an der Oberfläche entlanglaufen. Der zugehörige Einfallswinkel ist der Grenzwinkel. Einen noch größeren Winkel als 90° gibt es nicht – also kann bei größerem α kein Licht mehr austreten.

Wohin geht es dann? Es wird nicht verschluckt, sondern **zurückgeworfen**, und zwar nach dem Reflexionsgesetz (Einfallswinkel = Reflexionswinkel). Kurz vor dem Grenzwinkel hast du gesehen, wie der reflektierte Strahl immer heller wurde; jenseits davon ist er so hell wie der einfallende.

Warum ist der Grenzwinkel bei Wasser größer? Der Unterschied zwischen Wasser und Luft ist kleiner als der zwischen Plexiglas und Luft. Das Licht wird beim Austritt weniger stark abgeknickt, und β erreicht 90° erst bei einem größeren α. Je dichter der Stoff, desto stärker der Knick und desto kleiner der Grenzwinkel.

Zwei Bedingungen müssen beide erfüllt sein: Das Licht kommt aus dem **optisch dichteren** Stoff, und α liegt **über** dem Grenzwinkel. Geht das Licht von Luft in Plexiglas, wird es zum Lot hin gebrochen. Dann gibt es immer einen Strahl im Plexiglas, egal wie schräg das Licht kommt.

Eine Alltagsvorstellung: Wer im Schwimmbecken unter Wasser sehr schräg nach oben auf die Oberfläche schaut, sieht sie wie einen Spiegel, in dem sich der Beckenboden zeigt.`,
    zh: `光从有机玻璃射入空气时，会偏离法线折射，所以出射角 β 总是比 α 大。把 α 调大，β 增长得更快，直到 β = 90°：这时光恰好沿着表面前进。对应的入射角就是临界角。比 90° 更大的角度是不存在的——所以 α 再大一些，就没有光能射出去了。

那光去了哪里？它没有被吸掉，而是被**反射回来**，遵守反射定律（入射角等于反射角）。快到临界角时，你看到反射光线越来越亮；超过之后，它和入射光一样亮。

为什么水的临界角更大？水和空气之间的差别比有机玻璃和空气之间的差别小。光射出时被折得没那么厉害，β 要到更大的 α 才达到 90°。介质越光密，折得越厉害，临界角就越小。

两个条件必须同时满足：光来自**光密介质**，并且 α **大于**临界角。光从空气射入有机玻璃时，是向法线偏折的。这时玻璃里总有一条光线，不管光多么倾斜地射来。

一个生活中的联想：在游泳池水下，从下往上看水面，水面像镜子一样，能看到池底的倒影。`,
    en: `Going from acrylic into air, light is bent away from the normal, so the exit angle β is always larger than α. If you increase α, β grows even faster until β = 90°: the light would run exactly along the surface. The matching angle of incidence is the critical angle. There is no angle larger than 90°, so for a larger α no light can get out any more.

Where does it go then? It is not swallowed but **thrown back**, following the law of reflection (angle of incidence = angle of reflection). Just before the critical angle you saw the reflected ray getting brighter; beyond it, it is as bright as the incoming ray.

Why is the critical angle larger for water? The difference between water and air is smaller than between acrylic and air. The light is bent less when it leaves, and β reaches 90° only at a larger α. The denser the material, the stronger the bend and the smaller the critical angle.

Two conditions must both be met: the light comes from the **optically denser** material, and α is **above** the critical angle. If light goes from air into acrylic, it is bent towards the normal. Then there is always a ray inside the acrylic, however slanted the light arrives.

An everyday picture: if you look up at the water surface from under water in a swimming pool, the surface can act like a mirror and show the pool floor.`
  },
  mistakes: [
    {
      claim: { de: '„Totalreflexion gibt es auch, wenn Licht von Luft ins Glas geht.“', zh: '“光从空气射入玻璃时也会发生全反射。”', en: '"Total internal reflection also happens when light goes from air into glass."' },
      fix: {
        de: 'Nein. Von Luft in Glas wird das Licht zum Lot hin gebrochen, ein gebrochener Strahl existiert immer. Totalreflexion braucht den Weg vom optisch dichteren in den dünneren Stoff, zum Beispiel Plexiglas → Luft.',
        zh: '不会。光从空气射入玻璃时向法线偏折，折射光线总是存在。全反射需要光从光密介质射向光疏介质，例如有机玻璃 → 空气。',
        en: 'No. From air into glass the light is bent towards the normal, so a refracted ray always exists. Total internal reflection needs the path from the optically denser to the less dense material, for example acrylic → air.'
      }
    },
    {
      claim: { de: '„Bei Totalreflexion verschwindet das Licht.“', zh: '“发生全反射时，光就消失了。”', en: '"With total internal reflection the light disappears."' },
      fix: {
        de: 'Es verschwindet nur aus der Luft. Das ganze Licht läuft im Plexiglas im reflektierten Strahl weiter – deshalb heißt es „Total“-Reflexion.',
        zh: '光只是不再出现在空气里。所有的光都沿着反射光线继续在有机玻璃里传播——所以才叫“全”反射。',
        en: 'It only disappears from the air. All the light carries on inside the acrylic in the reflected ray – that is why it is called "total" reflection.'
      }
    },
    {
      claim: { de: '„Der Grenzwinkel ist bei allen Stoffen 42°.“', zh: '“所有介质的临界角都是 42°。”', en: '"The critical angle is 42° for every material."' },
      fix: {
        de: 'Die 42° gelten nur für Plexiglas gegen Luft. Wasser gegen Luft hat ≈ 49°, Diamant gegen Luft ≈ 24° (Diamant ist ein Wert aus der Praxis, n ≈ 2,42; im Labor gibt es nur Plexiglas und Wasser). Der Grenzwinkel hängt vom Stoff ab.',
        zh: '42° 只适用于有机玻璃对空气。水对空气约为 49°，钻石对空气约为 24°（钻石是实际数据，n ≈ 2.42；实验室里只有有机玻璃和水）。临界角取决于介质。',
        en: 'The 42° applies only to acrylic against air. Water against air has ≈ 49°, diamond against air ≈ 24° (diamond is a real-world value, n ≈ 2.42; the lab only has acrylic and water). The critical angle depends on the material.'
      }
    },
    {
      claim: { de: '„In einer Glasfaser sorgt eine Spiegelschicht innen dafür, dass das Licht nicht herauskommt.“', zh: '“光纤里面有一层镜面，光才出不去。”', en: '"In a glass fibre a mirror layer inside keeps the light from getting out."' },
      fix: {
        de: 'Es ist keine Spiegelschicht nötig. Das Licht trifft so flach auf die Wand, dass es total reflektiert wird. Dazu umgibt meist ein Mantel aus Glas mit etwas kleinerem Brechungsindex den Kern, also einen optisch dünneren Stoff.',
        zh: '不需要镜面层。光以很小的掠射角射到壁上，就会发生全反射。为此，纤芯外面通常包着一层折射率略小的玻璃外套，也就是光疏介质。',
        en: 'No mirror layer is needed. The light hits the wall so flatly that it is totally reflected. For that, the core is usually surrounded by a glass cladding with a slightly smaller refractive index, i.e. an optically less dense material.'
      }
    }
  ],
  life: {
    de: `**Glasfasern:** Das Licht wird in der Faser immer wieder total reflektiert und folgt so jeder nicht zu engen Biegung. Über solche [[lichtleiter]] läuft ein großer Teil des Internets.

**Ferngläser und Kameras:** Viele Prismen lenken das Licht durch Totalreflexion um. Sie brauchen keine Spiegelschicht, und sie reflektieren das Licht praktisch ohne Verlust.

**Diamant und Luftblasen:** Diamant (im Labor nicht dabei) hat laut Tabellenwert n ≈ 2,42 und damit einen sehr kleinen Grenzwinkel (≈ 24°). Viel Licht, das hineinkommt, wird im Stein mehrmals total reflektiert, bevor es wieder austritt. Das Glitzern von Luftblasen unter Wasser entsteht ebenfalls an der Grenze Wasser → Luft.

**Wie geht es weiter?** Die nächste Lektion zeigt, wie eine Sammellinse mit gebrochenem Licht Bilder erzeugt.`,
    zh: `**光纤：** 光在纤维里一次又一次地发生全反射，因此能顺着不太急的弯曲传播。互联网的很大一部分就是通过这样的[[lichtleiter]]传输的。

**望远镜和相机：** 许多棱镜靠全反射来改变光路。它们不需要镜面层，并且几乎没有损失地反射光。

**钻石和气泡：** 钻石（实验室里没有）按表中数据 n ≈ 2.42，因此临界角很小（约 24°）。进入宝石的光在里面常常要发生多次全反射才射出。水下气泡的闪光同样来自水 → 空气的分界面。

**接下来：** 下一课将展示凸透镜如何借助折射的光成像。`,
    en: `**Glass fibres:** the light is totally reflected again and again in the fibre and so follows any bend that is not too tight. A large part of the internet runs through such [[lichtleiter|optical fibres]].

**Binoculars and cameras:** many prisms turn the light with total internal reflection. They need no mirror coating, and they reflect the light with practically no loss.

**Diamond and air bubbles:** diamond (not in the lab) has n ≈ 2.42 from tables and so a very small critical angle (≈ 24°). Much of the light that enters the stone is totally reflected several times inside before it comes out again. The shine of air bubbles under water also comes from the water → air boundary.

**What next?** The next lesson shows how a converging lens forms images with refracted light.`
  },
  quiz: [
    {
      q: { de: 'Ein Lichtstrahl trifft im Plexiglas unter α = 35° auf die Grenze zur Luft. Der Grenzwinkel von Plexiglas gegen Luft ist 42°. Was passiert?', zh: '一束光在有机玻璃中以 α = 35° 射到与空气的分界面。有机玻璃对空气的临界角是 42°。会怎样？', en: 'A ray of light hits the boundary with air inside acrylic at α = 35°. The critical angle of acrylic against air is 42°. What happens?' },
      options: [
        { de: 'Ein Teil des Lichts tritt aus, vom Lot weg gebrochen; ein Teil wird reflektiert.', zh: '一部分光射出，偏离法线折射；一部分光被反射。', en: 'Part of the light gets out, bent away from the normal; part is reflected.' },
        { de: 'Das gesamte Licht wird reflektiert.', zh: '所有的光都被反射。', en: 'All of the light is reflected.' },
        { de: 'Das Licht tritt aus, zum Lot hin gebrochen.', zh: '光射出，向法线偏折。', en: 'The light gets out, bent towards the normal.' }
      ],
      answer: 0,
      explain: { de: '35° ist kleiner als der Grenzwinkel 42°, also gibt es keine Totalreflexion. Beim Übergang in den optisch dünneren Stoff wird das Licht vom Lot weg gebrochen.', zh: '35° 小于临界角 42°，所以不发生全反射。光射入光疏介质时偏离法线折射。', en: '35° is smaller than the critical angle of 42°, so there is no total internal reflection. Going into the optically less dense material, the light is bent away from the normal.' }
    },
    {
      q: { de: 'Grenzwinkel gegen Luft: Wasser ≈ 49°, Plexiglas ≈ 42°, Diamant ≈ 24°. Bei welchem Stoff tritt Totalreflexion schon bei dem kleinsten Einfallswinkel auf?', zh: '对空气的临界角：水 ≈ 49°，有机玻璃 ≈ 42°，钻石 ≈ 24°。哪种介质在最小的入射角下就会发生全反射？', en: 'Critical angles against air: water ≈ 49°, acrylic ≈ 42°, diamond ≈ 24°. In which material does total internal reflection already occur at the smallest angle of incidence?' },
      options: [
        { de: 'Diamant', zh: '钻石', en: 'Diamond' },
        { de: 'Plexiglas', zh: '有机玻璃', en: 'Acrylic' },
        { de: 'Wasser', zh: '水', en: 'Water' }
      ],
      answer: 0,
      explain: { de: 'Totalreflexion beginnt, sobald α den Grenzwinkel überschreitet. Der kleinste Grenzwinkel gehört zum Diamant, also beginnt sie dort schon ab etwas über 24°.', zh: '只要 α 超过临界角就会发生全反射。钻石的临界角最小，所以在比 24° 稍大时就开始了。', en: 'Total internal reflection starts as soon as α exceeds the critical angle. Diamond has the smallest one, so it starts there at just over 24°.' }
    },
    {
      q: { de: 'Ein Lichtstrahl in Luft trifft unter 80° auf eine Plexiglasscheibe (Grenzwinkel gegen Luft 42°). Wird er total reflektiert?', zh: '空气中的一束光以 80° 射到有机玻璃板上（对空气的临界角为 42°）。它会发生全反射吗？', en: 'A ray of light in air hits an acrylic pane at 80° (critical angle against air 42°). Is it totally reflected?' },
      options: [
        { de: 'Nein, ein Teil des Lichts dringt ins Plexiglas ein, zum Lot hin gebrochen.', zh: '不会，一部分光进入有机玻璃，向法线偏折。', en: 'No, part of the light enters the acrylic, bent towards the normal.' },
        { de: 'Ja, weil 80° größer als 42° ist.', zh: '会，因为 80° 大于 42°。', en: 'Yes, because 80° is larger than 42°.' },
        { de: 'Ja, weil das Licht sehr flach auftrifft.', zh: '会，因为光射得很倾斜。', en: 'Yes, because the light arrives very flatly.' }
      ],
      answer: 0,
      explain: { de: 'Totalreflexion gibt es nur beim Übergang in den optisch dünneren Stoff. Hier geht das Licht von Luft in das dichtere Plexiglas und wird zum Lot hin gebrochen. Der Grenzwinkel spielt dabei keine Rolle.', zh: '只有光射向光疏介质时才可能全反射。这里光从空气射入更光密的有机玻璃，向法线偏折。临界角在这里不起作用。', en: 'Total internal reflection only happens going into the optically less dense material. Here the light goes from air into the denser acrylic and is bent towards the normal. The critical angle plays no role.' }
    }
  ],
  ledger: [
    { v: 31, calc: () => Math.round(Math.asin(1.49 * Math.sin(20 * Math.PI / 180)) * 180 / Math.PI), note: 'beta at alpha 20 deg, acrylic n=1.49' },
    { v: 42, calc: () => Math.floor(Math.asin(1 / 1.49) * 180 / Math.PI), note: 'acrylic critical angle (largest whole degree; exact 42.2)' },
    { v: 43, calc: () => Math.floor(Math.asin(1 / 1.49) * 180 / Math.PI) + 1, note: 'first whole degree with total reflection, acrylic' },
    { v: 48, calc: () => Math.floor(Math.asin(1 / 1.33) * 180 / Math.PI), note: 'water: largest whole degree with light out (exact 48.75)' },
    { v: 49, calc: () => Math.round(Math.asin(1 / 1.33) * 180 / Math.PI), note: 'water critical angle rounded' },
    { v: 48.8, calc: () => Math.round(Math.asin(1 / 1.33) * 1800 / Math.PI) / 10, note: 'water critical angle, 1 decimal' },
    { v: 42.2, calc: () => Math.round(Math.asin(1 / 1.49) * 1800 / Math.PI) / 10, note: 'acrylic critical angle, 1 decimal' },
    { v: 24, calc: () => Math.round(Math.asin(1 / 2.42) * 180 / Math.PI), note: 'diamond critical angle, n=2.42' }
  ]
});
