/* E-D05 · Wissen: Geladene Teilchen im Magnetfeld / 磁场中的带电粒子 / Charged particles in a magnetic field */
Lab.deep({
  id: 'E-D05',
  lead: {
    de: 'Ein Magnetfeld drückt ein bewegtes geladenes Teilchen immer zur Seite, nie nach vorn oder hinten. Die [[lorentzkraft]] steht senkrecht auf der Geschwindigkeit, ändert nur die Richtung und zwingt das Teilchen auf eine Kreisbahn mit r = m · v / (q · B). Aus dem Kreisradius lässt sich die [[spezifische_ladung]] e / m des Elektrons bestimmen.',
    zh: '磁场总是把运动的带电粒子推向一侧，而不是向前或向后。[[lorentzkraft]]垂直于速度，只改变方向——于是粒子被迫做圆周运动，r = m · v / (q · B)。由圆的半径就可以求出电子的[[spezifische_ladung]] e / m。',
    en: 'A magnetic field always pushes a moving charged particle sideways, never forwards or backwards. The [[lorentzkraft]] is at right angles to the velocity, so it only changes the direction – and forces the particle onto a circular path with r = m · v / (q · B). From the radius of the circle you can find the [[spezifische_ladung]] e / m of the electron.'
  },
  seen: {
    de: `Im [[fadenstrahlrohr]] schießt eine Elektronenkanone Elektronen durch Wasserstoffgas bei sehr niedrigem Druck. Wo ein Elektron ein Gasatom trifft, leuchtet es auf – so siehst du den Strahl. Bei I = 0 flog er geradeaus.

Dann hast du I erhöht. Die beiden [[helmholtz_spulen]] erzeugen im Rohr ein fast homogenes Feld, B = 0,78 mT/A · I. Der Strahl bog ab, wurde zum Kreisbogen und schließlich zu einem **geschlossenen Kreis**: je stärker das Feld, desto enger der Kreis.

Danach hast du gemessen: Der Strahl sollte die Markierung bei 8 cm treffen, der Kreisdurchmesser war also d = 8 cm, der Radius r = 4 cm. Das Ergebnis:

<table><tr><th>U</th><th>I</th><th>B</th><th>d</th><th>e / m</th></tr><tr><td>200 V</td><td>1,53 A</td><td>1,19 mT</td><td>8 cm</td><td>1,76 · 10¹¹ C/kg</td></tr><tr><td>300 V</td><td>1,87 A</td><td>1,46 mT</td><td>8 cm</td><td>1,76 · 10¹¹ C/kg</td></tr></table>

Bei höherer Spannung sind die Elektronen schneller, deshalb musste das Feld stärker sein, um denselben Kreis zu erzwingen. Trotzdem kam beide Male derselbe Wert für e / m heraus: Er hängt nicht von deiner Wahl von U ab, er ist eine Eigenschaft des Elektrons.`,
    zh: `在[[fadenstrahlrohr]]里，电子枪把电子射入压强很低的氢气。电子撞到气体原子的地方，原子就发光——于是你看到了电子束。线圈电流 I = 0 时，电子束沿直线飞行。

然后你增大了 I。两个[[helmholtz_spulen]]在管内产生近似匀强的磁场，B = 0.78 mT/A · I。电子束开始弯曲，成为一段圆弧，最后成为一个**闭合的圆**：磁场越强，圆越小。

接着你做了测量：电子束要打在 8 cm 的标记上，所以圆的直径 d = 8 cm，半径 r = 4 cm。结果如下：

<table><tr><th>U</th><th>I</th><th>B</th><th>d</th><th>e / m</th></tr><tr><td>200 V</td><td>1.53 A</td><td>1.19 mT</td><td>8 cm</td><td>1.76 × 10¹¹ C/kg</td></tr><tr><td>300 V</td><td>1.87 A</td><td>1.46 mT</td><td>8 cm</td><td>1.76 × 10¹¹ C/kg</td></tr></table>

电压更高时，电子更快；所以要得到同样的圆，磁场必须更强。尽管如此，两次得到的 e / m 却是同一个值。这一点很关键：结果与你选择的 U 无关——它是电子自身的性质。`,
    en: `In the [[fadenstrahlrohr]] an electron gun shoots electrons through hydrogen gas at very low pressure. Where an electron hits a gas atom, the atom glows – that is how you see the beam. With the coil current I = 0 it flew straight on.

Then you raised I. The two [[helmholtz_spulen]] produce a nearly uniform field in the tube, B = 0.78 mT/A · I. The beam bent, became an arc and finally a **closed circle**: the stronger the field, the tighter the circle.

After that you measured: the beam had to hit the mark at 8 cm, so the diameter of the circle was d = 8 cm and the radius r = 4 cm. The result:

<table><tr><th>U</th><th>I</th><th>B</th><th>d</th><th>e / m</th></tr><tr><td>200 V</td><td>1.53 A</td><td>1.19 mT</td><td>8 cm</td><td>1.76 · 10¹¹ C/kg</td></tr><tr><td>300 V</td><td>1.87 A</td><td>1.46 mT</td><td>8 cm</td><td>1.76 · 10¹¹ C/kg</td></tr></table>

At the higher voltage the electrons are faster, so the field had to be stronger to force the same circle. Even so, both times the same value for e / m came out. That is the key point: the result does not depend on which U you chose – it is a property of the electron.`
  },
  why: {
    de: `Die Lorentzkraft wirkt nur auf Ladungen, die sich bewegen, und nur auf den Teil der Bewegung quer zum Feld. Ihre Richtung ist senkrecht zu v **und** senkrecht zu B. Ein Elektron, das in der Zeichenebene fliegt, während B senkrecht aus ihr herauszeigt, wird deshalb in der Ebene seitlich weggedrückt.

Eine Kraft senkrecht zur Bewegung verrichtet keine Arbeit. Die Bewegungsenergie bleibt gleich, also auch der Betrag von v; nur die Richtung dreht sich. Das ist eine Kreisbewegung: Die Lorentzkraft ist die [[zentripetalkraft]]. Beide gleichgesetzt:

e · v · B = m · v² / r.

Das v kürzt sich teilweise weg, und es bleibt r = m · v / (e · B). Der Kreis ist umso größer, je schneller oder schwerer das Teilchen ist, und umso kleiner, je stärker das Feld ist.

Woher kommt v? Von der Beschleunigung in der Elektronenkanone. Dort wird die elektrische Energie e · U vollständig zu Bewegungsenergie: ½ · m · v² = e · U. (Das gilt, wenn die Elektronen aus der Ruhe starten und nicht annähernd Lichtgeschwindigkeit erreichen – bei 200 V und 300 V ist das gut erfüllt.) Setzt du dieses v in die Kreisbedingung ein, fällt v heraus, und es bleiben nur gemessene Größen: U, B und r.

Ein Vergleich: Ein Hammerwerfer hält die Kugel an der Kette im Kreis. Die Kette zieht immer zur Mitte, nie in Flugrichtung – die Kugel wird nicht schneller, nur umgelenkt. Lässt er los, fliegt sie geradeaus, wie das Elektron bei ausgeschaltetem Spulenstrom.

Die Umlaufdauer ist überraschend einfach: T = 2π · r / v = 2π · m / (e · B). Das v kürzt sich heraus. Für B = 1,19 mT sind das etwa 30 ns, ob der Kreis groß oder klein ist.`,
    zh: `洛伦兹力只作用在运动的电荷上，并且只与垂直于磁场的那部分运动有关。它的方向既垂直于 v，**又**垂直于 B。比如电子在纸面内飞行，B 垂直地指出纸面，那么电子就在纸面内被推向侧面。

与运动方向垂直的力不做功。动能不变，所以 v 的大小也不变，只有方向在转。这正是圆周运动的情形：洛伦兹力就是[[zentripetalkraft]]。令两者相等：

e · v · B = m · v² / r。

约去一个 v，得到 r = m · v / (e · B)。粒子越快（或越重），圆越大；磁场越强，圆越小。

v 从哪里来？来自电子枪里的加速。电能 e · U 在那里全部变成动能：½ · m · v² = e · U。（条件是电子从静止出发，并且速度远小于光速——200 V 和 300 V 时这一条件很好地满足。）把这个 v 代入圆周条件，v 就完全消去了，剩下的方程里只有你测得的量：U、B 和 r。

打个比方：链球运动员用链子拉着球转圈。链子总是拉向圆心，从不指向运动方向——球不会变快，只是被改变方向。他一松手，球就沿直线飞出，就像关掉线圈电流后的电子一样。

顺便说一下，周期出奇地简单：T = 2π · r / v = 2π · m / (e · B)，v 被约去了。B = 1.19 mT 时，约为 30 ns，不管圆大还是小。`,
    en: `The Lorentz force acts only on charges that move, and only on the part of the motion across the field. Its direction is at right angles to v **and** to B. An electron flying in the plane of the page while B points straight out of it is therefore pushed sideways within that plane.

A force at right angles to the motion does no work. The kinetic energy stays the same, so does the size of v. Only the direction turns. This is exactly the situation of circular motion: the Lorentz force is the [[zentripetalkraft]]. Setting the two equal:

e · v · B = m · v² / r.

One v cancels and r = m · v / (e · B) remains. The circle is larger the faster (or heavier) the particle is, and smaller the stronger the field is.

Where does v come from? From the acceleration in the electron gun. There the electrical energy e · U turns completely into kinetic energy: ½ · m · v² = e · U. (This holds if the electrons start from rest and come nowhere near the speed of light – at 200 V and 300 V that is well satisfied.) Put v from this equation into the circle condition and v drops out entirely, leaving an equation with only quantities you measure: U, B and r.

A comparison: a hammer thrower keeps the ball on a chain moving in a circle. The chain always pulls towards the centre, never along the direction of flight – the ball does not get faster, only redirected. If the thrower lets go, it flies straight, just like the electron when the coil current is switched off.

The period of revolution, by the way, is surprisingly simple: T = 2π · r / v = 2π · m / (e · B). The v cancels. For B = 1.19 mT this gives about 30 ns, whether the circle is large or small.`
  },
  formula: {
    intro: {
      de: 'Zwei Bedingungen legen die Bahn fest: Die Lorentzkraft liefert die Zentripetalkraft, und die Beschleunigungsspannung liefert die Bewegungsenergie. Setzt du beide zusammen, bleibt nur noch e / m übrig.',
      zh: '两个条件决定轨迹：洛伦兹力提供向心力，加速电压提供动能。把两者合起来，就只剩下 e / m。',
      en: 'Two conditions fix the path: the Lorentz force supplies the centripetal force, and the accelerating voltage supplies the kinetic energy. Combine them and only e / m is left.'
    },
    eq: 'e / m = 2 · U / (r² · B²)',
    read: {
      de: 'Die spezifische Ladung e durch m ist gleich 2 U geteilt durch r Quadrat mal B Quadrat. ',
      zh: '比荷 e / m 等于 2U 除以 r 的平方乘以 B 的平方。',
      en: 'The specific charge e over m equals 2 U divided by r squared times B squared.'
    },
    symbols: [
      ['e / m', { de: 'spezifische Ladung des Elektrons in C/kg (Ladung geteilt durch Masse)', zh: '电子的比荷，单位 C/kg（电荷除以质量）', en: 'specific charge of the electron in C/kg (charge divided by mass)' }],
      ['U', { de: 'Beschleunigungsspannung in Volt (V)', zh: '加速电压，单位伏特（V）', en: 'accelerating voltage in volts (V)' }],
      ['r', { de: 'Radius der Kreisbahn in Metern (m), r = d / 2', zh: '圆轨道的半径，单位米（m），r = d / 2', en: 'radius of the circular path in metres (m), r = d / 2' }],
      ['B', { de: 'magnetische Flussdichte in Tesla (T), hier B = 0,78 mT/A · I', zh: '磁感应强度，单位特斯拉（T），这里 B = 0.78 mT/A · I', en: 'magnetic flux density in tesla (T), here B = 0.78 mT/A · I' }]
    ],
    example: {
      de: `Für U = 200 V braucht der Kreis mit r = 4 cm = 0,04 m ein Feld von B = 1,192 mT = 0,001192 T (das entspricht I ≈ 1,53 A). Dann ist

e / m = 2 · 200 / (0,04² · 0,001192²) = 400 / (0,0016 · 1,421 · 10⁻⁶) ≈ **1,76 · 10¹¹ C/kg**.

Die Geschwindigkeit folgt aus ½ · m · v² = e · U, also v = √(2 · (e / m) · U) = √(2 · 1,76 · 10¹¹ · 200) ≈ **8,4 · 10⁶ m/s**. Bei 300 V sind es etwa 1,03 · 10⁷ m/s.`,
      zh: `U = 200 V 时，半径 r = 4 cm = 0.04 m 的圆需要 B = 1.192 mT = 0.001192 T 的磁场（对应 I ≈ 1.53 A）。于是

e / m = 2 · 200 / (0.04² · 0.001192²) = 400 / (0.0016 · 1.421 × 10⁻⁶) ≈ **1.76 × 10¹¹ C/kg**。

速度由 ½ · m · v² = e · U 得出，即 v = √(2 · (e / m) · U) = √(2 · 1.76 × 10¹¹ · 200) ≈ **8.4 × 10⁶ m/s**。300 V 时约为 1.03 × 10⁷ m/s。`,
      en: `For U = 200 V the circle with r = 4 cm = 0.04 m needs a field of B = 1.192 mT = 0.001192 T (this corresponds to I ≈ 1.53 A). Then

e / m = 2 · 200 / (0.04² · 0.001192²) = 400 / (0.0016 · 1.421 · 10⁻⁶) ≈ **1.76 · 10¹¹ C/kg**.

The speed follows from ½ · m · v² = e · U, so v = √(2 · (e / m) · U) = √(2 · 1.76 · 10¹¹ · 200) ≈ **8.4 · 10⁶ m/s**. At 300 V it is about 1.03 · 10⁷ m/s.`,
    },
    deeper: {
      de: 'Warum zeigt das Fadenstrahlrohr nur dann einen geschlossenen Kreis, wenn die Elektronen genau senkrecht zu B starten? Zerlege v in eine Komponente parallel zu B und eine senkrecht dazu. Die senkrechte Komponente wird zur Kreisbewegung, die parallele bleibt unverändert und schiebt das Teilchen entlang der Feldlinien weiter. Zusammen entsteht eine Schraubenbahn (Helix). Genau diese Bahn laufen geladene Teilchen im Erdmagnetfeld.',
      zh: '为什么只有当电子恰好垂直于 B 射出时，细电子束管里才会出现闭合的圆？把 v 分解成平行于 B 的分量和垂直于 B 的分量。垂直分量变成圆周运动；平行分量不变，推着粒子沿磁感线继续前进。合起来就是一条螺旋线。带电粒子在地磁场中走的正是这样的轨迹。',
      en: 'Why does the fine-beam tube show a closed circle only if the electrons start exactly at right angles to B? Split v into a component parallel to B and one perpendicular to it. The perpendicular part becomes the circular motion; the parallel part stays unchanged and carries the particle on along the field lines. Together they make a helix. Charged particles move on exactly this kind of path in the magnetic field of the Earth.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Lorentzkraft beschleunigt das Elektron – es wird auf der Kreisbahn immer schneller.“', zh: '“洛伦兹力使电子加速——电子在圆轨道上越转越快。”', en: '"The Lorentz force accelerates the electron – it gets faster and faster on the circle."' },
      fix: {
        de: 'Die Kraft steht senkrecht zur Bewegung und verrichtet keine Arbeit. Sie ändert nur die Richtung von v; schneller macht das Elektron allein die Spannung U in der Elektronenkanone.',
        zh: '这个力垂直于运动方向，不做功，只改变 v 的方向。速度的大小不变；使电子变快的只有电子枪里的电压 U。',
        en: 'The force is at right angles to the motion and does no work. It only changes the direction of v. The speed stays the same; only the voltage U in the electron gun makes the electron faster.'
      }
    },
    {
      claim: { de: '„Die Kraft zeigt in Richtung der Feldlinien, wie bei einem Magneten, der Eisen anzieht.“', zh: '“这个力沿磁感线方向，就像磁铁吸引铁一样。”', en: '"The force points along the field lines, like a magnet attracting iron."' },
      fix: {
        de: 'Die Lorentzkraft steht senkrecht auf B **und** senkrecht auf v. Entlang der Feldlinien wirkt keine Kraft. Bewegt sich ein Elektron genau parallel zu B, fliegt es geradeaus weiter.',
        zh: '洛伦兹力既垂直于 B，**又**垂直于 v。沿磁感线方向没有力。电子恰好平行于 B 运动时，就沿直线继续飞行。',
        en: 'The Lorentz force is at right angles to B **and** to v. Along the field lines no force acts. An electron moving exactly parallel to B flies straight on.'
      }
    },
    {
      claim: { de: '„Schnellere Elektronen werden stärker abgelenkt, deshalb wird der Kreis bei höherem U kleiner.“', zh: '“更快的电子偏转得更厉害，所以 U 越大，圆越小。”', en: '"Faster electrons are deflected more, so the circle gets smaller at higher U."' },
      fix: {
        de: 'Zwar wächst die Kraft mit v, aber auch der Radius: r = m · v / (e · B). Ein schnelleres Elektron läuft auf einem größeren Kreis; bei gleichem B ist r proportional zu v, also zu √U.',
        zh: '力确实随 v 增大，但半径也随 v 增大：r = m · v / (e · B)。更快的电子走更大的圆。B 不变时，r 与 v 成正比，也就与 √U 成正比。',
        en: 'The force does grow with v, but the radius grows with v as well: r = m · v / (e · B). A faster electron runs on a larger circle. At the same B, r is proportional to v, so to √U.'
      }
    },
    {
      claim: { de: '„Auch ein ruhendes Elektron im Magnetfeld wird vom Feld weggedrückt.“', zh: '“静止的电子在磁场中也会被磁场推开。”', en: '"Even a resting electron in a magnetic field is pushed away by the field."' },
      fix: {
        de: 'F = q · v · B ist null, wenn v = 0. Ein ruhendes Teilchen spürt im reinen Magnetfeld keine Kraft. Erst die Bewegung quer zum Feld erzeugt die Lorentzkraft.',
        zh: 'v = 0 时 F = q · v · B 等于零。在单纯的磁场中，静止的粒子不受力。只有垂直于磁场的运动才产生洛伦兹力。',
        en: 'F = q · v · B is zero when v = 0. In a pure magnetic field a resting particle feels no force. Only motion across the field creates the Lorentz force.'
      }
    }
  ],
  life: {
    de: `**Massenspektrometer:** Ionen gleicher Ladung und gleicher Geschwindigkeit laufen im Magnetfeld auf Kreisen, deren Radius mit der Masse wächst (r = m · v / (q · B)). So trennt man Atome und Moleküle nach ihrer Masse, etwa in Chemie und Medizin oder zur Altersbestimmung von Funden.

**Teilchenbeschleuniger:** Ringförmige Beschleuniger halten ihre Teilchenstrahlen mit starken Magneten auf der Kreisbahn. Je schneller die Teilchen, desto stärker müssen die Magnete sein, sonst wird der Kreis zu groß.

**Polarlicht:** Geladene Teilchen aus dem Sonnenwind folgen im Erdmagnetfeld schraubenförmig den Feldlinien und werden zu den Polen gelenkt. Dort treffen sie auf Luftmoleküle in der Atmosphäre und bringen sie zum Leuchten – so wie im Fadenstrahlrohr die Wasserstoffatome.


Im nächsten Schritt geht es um den umgekehrten Zusammenhang: Wie ein sich änderndes Magnetfeld eine Spannung erzeugt. Die Lektion heißt „Induktionsgesetz und lenzsche Regel“.`,
    zh: `**质谱仪：** 电荷相同、速度相同的离子在磁场中沿圆周运动，半径随质量增大（r = m · v / (q · B)）。这样就能按质量把原子和分子分开，用于化学、医学，或者测定文物的年代。

**粒子加速器：** 环形加速器用强磁铁把粒子束约束在圆轨道上。粒子越快，磁铁就必须越强，否则圆会变得太大。

**极光：** 来自太阳风的带电粒子在地磁场中沿磁感线螺旋前进，被引向两极。在那里它们撞上大气中的空气分子，使其发光——就像细电子束管里的氢原子一样。


下一课讲相反的关系：变化的磁场如何产生电压。这一课叫“法拉第电磁感应定律与楞次定律”。`,
    en: `**Mass spectrometer:** ions of the same charge and speed move on circles in the magnetic field whose radius grows with the mass (r = m · v / (q · B)). This separates atoms and molecules by mass, for example in chemistry, in medicine or for dating finds.

**Particle accelerators:** ring-shaped accelerators keep their particle beams on a circular path with strong magnets. The faster the particles, the stronger the magnets must be, otherwise the circle becomes too large.

**Northern lights:** charged particles from the solar wind spiral along the field lines of the Earth's magnetic field and are guided towards the poles. There they hit air molecules in the atmosphere and make them glow – just like the hydrogen atoms in the fine-beam tube.


The next lesson is about the reverse connection: how a changing magnetic field produces a voltage. It is called "Faraday's law and Lenz's rule".`
  },
  quiz: [
    {
      q: { de: 'Ein Elektron läuft im Fadenstrahlrohr senkrecht zu einem homogenen Feld B auf einem Kreis. Nur die Beschleunigungsspannung wird von 200 V auf 400 V verdoppelt, B bleibt gleich. Um welchen Faktor ändert sich der Radius?', zh: '电子在细电子束管里垂直于匀强磁场 B 做圆周运动。只把加速电压从 200 V 加倍到 400 V，B 不变。半径变为原来的多少倍？', en: 'In the fine-beam tube an electron moves on a circle at right angles to a uniform field B. Only the accelerating voltage is doubled from 200 V to 400 V, B stays the same. By what factor does the radius change?' },
      options: [
        { de: 'um etwa 1,4 (√2)', zh: '约 1.4 倍（√2）', en: 'about 1.4 (√2)' },
        { de: 'um 2', zh: '2 倍', en: '2' },
        { de: 'um 4', zh: '4 倍', en: '4' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'v = √(2 · (e / m) · U), also wächst v mit √U. Wegen r = m · v / (e · B) wächst r bei gleichem B ebenfalls mit √U: √2 ≈ 1,41.', zh: 'v = √(2 · (e / m) · U)，所以 v 随 √U 增大。由 r = m · v / (e · B)，B 不变时 r 也随 √U 增大：√2 ≈ 1.41。', en: 'v = √(2 · (e / m) · U), so v grows with √U. Because r = m · v / (e · B), at the same B the radius also grows with √U: √2 ≈ 1.41.' }
    },
    {
      q: { de: 'Ein Teilchen A und ein Teilchen B haben dieselbe Masse und dieselbe Geschwindigkeit und fliegen senkrecht in dasselbe homogene Magnetfeld. A hat die Ladung q, B die Ladung 2q (gleiches Vorzeichen). Wie verhalten sich die Radien?', zh: '粒子 A 和粒子 B 质量相同、速度相同，垂直射入同一个匀强磁场。A 的电荷为 q，B 的电荷为 2q（符号相同）。两者的半径之比怎样？', en: 'Particle A and particle B have the same mass and the same speed and fly at right angles into the same uniform magnetic field. A has the charge q, B has the charge 2q (same sign). How do the radii compare?' },
      options: [
        { de: 'Der Radius von B ist halb so groß wie der von A.', zh: 'B 的半径是 A 的一半。', en: 'The radius of B is half that of A.' },
        { de: 'Der Radius von B ist doppelt so groß wie der von A.', zh: 'B 的半径是 A 的两倍。', en: 'The radius of B is twice that of A.' },
        { de: 'Beide Radien sind gleich.', zh: '两者半径相同。', en: 'Both radii are equal.' },
        { de: 'Der Radius von B ist ein Viertel von dem von A.', zh: 'B 的半径是 A 的四分之一。', en: 'The radius of B is a quarter of that of A.' }
      ],
      answer: 0,
      explain: { de: 'r = m · v / (q · B): Bei gleichem m, v und B ist r umgekehrt proportional zur Ladung. Doppelte Ladung bedeutet halben Radius.', zh: 'r = m · v / (q · B)：m、v、B 相同时，r 与电荷成反比。电荷加倍，半径减半。', en: 'r = m · v / (q · B): at the same m, v and B the radius is inversely proportional to the charge. Double the charge means half the radius.' }
    },
    {
      q: { de: 'Ein Elektron läuft senkrecht zum Feld B = 1,19 mT auf einem Kreis. Es wird auf die doppelte Geschwindigkeit gebracht, B bleibt gleich, und es fliegt weiter senkrecht zum Feld. Wie ändert sich die Umlaufdauer T = 2π · m / (e · B)? (Die Geschwindigkeit bleibt weit unter der Lichtgeschwindigkeit.)', zh: '电子垂直于磁场 B = 1.19 mT 做圆周运动。把它的速度加倍，B 不变，电子仍垂直于磁场飞行。周期 T = 2π · m / (e · B) 怎样变化？（速度仍远小于光速。）', en: 'An electron moves on a circle at right angles to the field B = 1.19 mT. It is brought to twice the speed, B stays the same, and it still flies at right angles to the field. How does the period T = 2π · m / (e · B) change? (The speed stays far below the speed of light.)' },
      options: [
        { de: 'Die Umlaufdauer bleibt gleich (der Kreis wird doppelt so groß).', zh: '周期不变（圆的半径变为两倍）。', en: 'The period stays the same (the circle becomes twice as large).' },
        { de: 'Die Umlaufdauer halbiert sich.', zh: '周期减半。', en: 'The period halves.' },
        { de: 'Die Umlaufdauer verdoppelt sich.', zh: '周期加倍。', en: 'The period doubles.' }
      ],
      answer: 0,
      explain: { de: 'In T = 2π · m / (e · B) kommt v nicht vor. Der doppelt so schnelle Elektron läuft auf einem doppelt so großen Kreis, braucht aber für den längeren Weg genauso lange.', zh: 'T = 2π · m / (e · B) 中没有 v。速度加倍的电子走半径加倍的圆，路程更长，但所用的时间相同。', en: 'In T = 2π · m / (e · B) the speed v does not appear. The electron with twice the speed runs on a circle of twice the radius, but needs just as long for the longer path.' }
    }
  ],
  ledger: [
    { v: 0.78, calc: () => 0.78, note: 'mT per A, coil constant' },
    { v: 1.53, calc: () => Math.sqrt(2 * 200 / 1.75882e11) / 0.04 / (Math.pow(0.8, 1.5) * 4e-7 * Math.PI * 130 / 0.15), approx: true, note: 'I at 200 V for d = 8 cm: r = sqrt(2U m/e)/B, B = KB·I' },
    { v: 1.19, calc: () => 1e3 * Math.pow(0.8, 1.5) * 4e-7 * Math.PI * 130 / 0.15 * 1.53, approx: true, note: 'B at I = 1.53 A in mT' },
    { v: 1.87, calc: () => Math.sqrt(2 * 300 / 1.75882e11) / 0.04 / (Math.pow(0.8, 1.5) * 4e-7 * Math.PI * 130 / 0.15), approx: true, note: 'I at 300 V (sim 1.875, slider shows 1.87)' },
    { v: 1.46, calc: () => 1e3 * Math.pow(0.8, 1.5) * 4e-7 * Math.PI * 130 / 0.15 * 1.87, approx: true, note: 'B at I = 1.87 A in mT' },
    { v: 4, calc: () => 8 / 2, note: 'radius in cm' },
    { v: 0.04, calc: () => 8 / 2 / 100, note: 'radius in m' },
    { v: 0.0016, calc: () => 0.04 * 0.04, note: 'r squared' },
    { v: 1.192, calc: () => 1000 * Math.sqrt(2 * 200 / (0.0016 * 1.76e11)), approx: true, note: 'exact B for r = 4 cm at 200 V, mT' },
    { v: 400, calc: () => 2 * 200, note: '2U' },
    { v: 1.421, calc: () => 1.192 * 1.192, approx: true, note: 'B squared in 1e-6 T^2' },
    { v: 1.76e11, calc: () => 400 / (0.0016 * 0.001192 * 0.001192), approx: true, note: 'e/m' },
    { v: 8.4e6, calc: () => Math.sqrt(2 * 1.76e11 * 200), approx: true, note: 'v at 200 V in m/s' },
    { v: 1.03e7, calc: () => Math.sqrt(2 * 1.76e11 * 300), approx: true, note: 'v at 300 V in m/s' },
    { v: 30, calc: () => 2 * Math.PI / (1.76e11 * 1.19e-3) * 1e9, approx: true, note: 'period in ns' },
    { v: 1.41, calc: () => Math.sqrt(2), approx: true, note: 'sqrt 2 factor' }
  ]
});
