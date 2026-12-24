/* G-C25 · Wissen: Der Sinussatz: Peilung zum Leuchtturm / 正弦定理：观测灯塔 / The law of sines: sighting a lighthouse */
Lab.deep({
  id: 'G-C25',
  lead: {
    de: 'Wie weit ist ein Leuchtturm entfernt, zu dem man nicht hingehen kann? Man misst an der Küste eine Strecke und zwei Winkel. Der Rest ist Rechnen: In jedem Dreieck gilt der Sinussatz **a : sin α = b : sin β = c : sin γ**.',
    zh: '一座走不过去的灯塔，离我们有多远？只要在岸上量出一段距离和两个角，剩下的就是计算：任何三角形都满足正弦定理 **a ÷ sin α = b ÷ sin β = c ÷ sin γ**。',
    en: 'How far away is a lighthouse you cannot walk to? You measure one distance on the coast and two angles. The rest is calculation: every triangle obeys the law of sines **a ÷ sin α = b ÷ sin β = c ÷ sin γ**.'
  },
  seen: {
    de: `An der Küste liegen zwei Messpunkte A und B. Ihre Strecke AB ist **500 m** lang. Man nennt sie die **Basis** oder Standlinie. Draußen im Wasser steht der Leuchtturm L.

Zuerst hast du vorhergesagt, welche Seite in einem Dreieck dem größeren Winkel gegenüberliegt. Dann hast du selbst gepeilt. Zu Beginn standen beide Regler auf 40°. Die Sehstrahlen trafen sich weit vor dem Turm: Die Anzeige meldete γ = 100°, etwa 326 m Entfernung von A und „Ziel verfehlt“.

Du hast die Peilwinkel bei A und bei B in Schritten von 5° verstellt, bis beide Strahlen durch den Turm gingen. Danach kam die Boje an die Reihe. So sehen die beiden Treffer aus:

<table><tr><th>Ziel</th><th>α</th><th>β</th><th>γ</th><th>von A</th><th>von B</th></tr><tr><td>Leuchtturm</td><td>60°</td><td>70°</td><td>50°</td><td>613 m</td><td>565 m</td></tr><tr><td>Boje</td><td>45°</td><td>80°</td><td>55°</td><td>601 m</td><td>432 m</td></tr></table>

Die Anzeige rundet auf ganze Meter. Beim Turm wie bei der Boje ist B der nähere Messpunkt. Gemessen hast du dabei nur Winkel. Den Weg über das Wasser musste niemand abschreiten.`,
    zh: `海岸上有两个测量点 A 和 B，线段 AB 长 **500 m**，叫作**基线**。灯塔 L 立在水中。

你先预测了三角形中大角所对的是哪一条边，然后亲自观测。一开始两个滑块都在 40°，两条视线在灯塔前面很远处就相交了：读数显示 γ = 100°，到 A 的距离约 326 m，“没有对准目标”。

你以 5° 为一档调节 A 处和 B 处的观测角，直到两条视线都穿过灯塔。接着又观测了浮标。两次对准的结果如下：

<table><tr><th>目标</th><th>α</th><th>β</th><th>γ</th><th>到 A</th><th>到 B</th></tr><tr><td>灯塔</td><td>60°</td><td>70°</td><td>50°</td><td>613 m</td><td>565 m</td></tr><tr><td>浮标</td><td>45°</td><td>80°</td><td>55°</td><td>601 m</td><td>432 m</td></tr></table>

读数四舍五入到整米。无论是灯塔还是浮标，B 都是较近的测量点。整个过程你只测了角度，没有人需要走过水面去量距离。`,
    en: `On the coast there are two measuring points A and B. The segment AB is **500 m** long and is called the **baseline**. The lighthouse L stands out in the water.

First you predicted which side of a triangle lies opposite the larger angle. Then you did the sighting yourself. At the start both sliders were at 40°. The lines of sight met far short of the lighthouse: the readout showed γ = 100°, about 326 m distance from A and "target missed".

You changed the sighting angles at A and at B in steps of 5° until both lines went through the lighthouse. After that came the buoy. These are the two hits:

<table><tr><th>Target</th><th>α</th><th>β</th><th>γ</th><th>from A</th><th>from B</th></tr><tr><td>lighthouse</td><td>60°</td><td>70°</td><td>50°</td><td>613 m</td><td>565 m</td></tr><tr><td>buoy</td><td>45°</td><td>80°</td><td>55°</td><td>601 m</td><td>432 m</td></tr></table>

The readout rounds to whole metres. For the lighthouse and for the buoy alike, B is the closer measuring point. All you measured were angles. Nobody had to pace out the way across the water.`
  },
  why: {
    de: `**Warum reichen zwei Winkel?** Ein Peilwinkel bei A legt nur eine Richtung fest, also einen Strahl. Das Ziel kann irgendwo darauf liegen. Weil hier α + β < 180° ist, schneidet der Strahl von B ihn in genau einem Punkt. Mit der Basis AB und den Winkeln α und β ist das Dreieck ABL also eindeutig festgelegt. Das ist der Kongruenzsatz WSW. Den dritten Winkel liefert die [[winkelsumme]]: γ = 180° − α − β.

**Woher kommt der Sinussatz?** Zeichne von L aus die Höhe h senkrecht auf die Basis AB. Sind α und β spitz wie bei Turm und Boje, so zerfällt das Dreieck dadurch in zwei rechtwinklige Dreiecke. In jedem ist h die [[gegenkathete]] zum Winkel an der Basis.

• Links, beim Winkel α: sin α = h : AL, also h = AL · sin α.

• Rechts, beim Winkel β: sin β = h : BL, also h = BL · sin β.

Es ist beide Male **dieselbe Höhe**. Darum gilt AL · sin α = BL · sin β. Teilt man beide Seiten durch sin α · sin β, erhält man AL : sin β = BL : sin α. Jede Seite steht genau über dem [[sinus]] des Winkels, der ihr **gegenüberliegt**: AL liegt bei B gegenüber, BL bei A.

Zeichnet man eine andere Höhe, etwa von A aus auf die Seite BL, so kommt auf dieselbe Weise auch die dritte Seite AB mit sin γ dazu.

**Warum liegt dem größeren Winkel die längere Seite gegenüber?** Nimm zuerst spitze Winkel: Zwischen 0° und 90° wächst der Sinus mit dem Winkel. Beim Sinussatz ist das Verhältnis Seite : Sinus für alle drei Seiten gleich. Also gehört zum größeren Sinus auch die längere Seite. Bei der Boje ist α = 45° kleiner als β = 80°, und deshalb ist BL kürzer als AL.

Denk an eine Schere: Je weiter du eine Schere öffnest, desto weiter liegen die Spitzen auseinander. Ein großer Winkel „spreizt“ die gegenüberliegende Seite.`,
    zh: `**为什么两个角就够了？** A 处的观测角只确定一个方向，也就是一条射线，目标可能在射线上的任何位置。这里 α + β < 180°，所以从 B 出发的射线与它正好相交于一点。所以有了基线 AB 和角 α、β，三角形 ABL 就唯一确定了，这就是“角边角”全等判定。第三个角由[[winkelsumme]]得出：γ = 180° − α − β。

**正弦定理从哪里来？** 从 L 向基线 AB 作垂直的高 h，当 α 和 β 都是锐角时（灯塔和浮标都是如此），三角形就分成两个直角三角形。在每一个里，h 都是基线处那个角的[[gegenkathete]]。

• 左边，对角 α：sin α = h ÷ AL，所以 h = AL · sin α。

• 右边，对角 β：sin β = h ÷ BL，所以 h = BL · sin β。

两次说的是**同一条高**，所以 AL · sin α = BL · sin β。两边同除以 sin α · sin β，得到 AL ÷ sin β = BL ÷ sin α。每条边下面除的，正是它**所对的角**的[[sinus]]：AL 对着 B 处的角，BL 对着 A 处的角。

换一条高，例如从 A 向边 BL 作高，用同样的方法，第三条边 AB 和 sin γ 也就加进来了。

**为什么大角对长边？** 先看锐角：在 0° 到 90° 之间，角越大，正弦越大。正弦定理说三条边的“边 ÷ 正弦”都相等，所以正弦大的角，对的边也长。浮标的情况是 α = 45° 小于 β = 80°，因此 BL 比 AL 短。

可以想象一把剪刀：张得越开，两个尖端离得越远。大角把对面的边“撑开”了。`,
    en: `**Why are two angles enough?** A sighting angle at A only fixes a direction, that is, a ray. The target could be anywhere on it. Here α + β < 180°, so the ray from B crosses it at exactly one point. So the baseline AB and the angles α and β fix the triangle ABL uniquely. This is the ASA congruence rule. The [[winkelsumme]] gives the third angle: γ = 180° − α − β.

**Where does the law of sines come from?** Draw the height h from L at right angles to the baseline AB. If α and β are acute, as for the lighthouse and the buoy, it splits the triangle into two right triangles. In each of them h is the [[gegenkathete]] of the angle on the baseline.

• On the left, at angle α: sin α = h ÷ AL, so h = AL · sin α.

• On the right, at angle β: sin β = h ÷ BL, so h = BL · sin β.

Both times it is **the same height**. Therefore AL · sin α = BL · sin β. Dividing both sides by sin α · sin β gives AL ÷ sin β = BL ÷ sin α. Each side stands exactly over the [[sinus]] of the angle **opposite** it: AL is opposite the angle at B, BL opposite the angle at A.

If you draw another height, say from A onto the side BL, the third side AB joins in the same way, together with sin γ.

**Why does the longer side lie opposite the larger angle?** Take acute angles first: between 0° and 90° the sine grows with the angle. The law of sines says that side ÷ sine is the same for all three sides. So the larger sine goes with the longer side. For the buoy α = 45° is smaller than β = 80°, and that is why BL is shorter than AL.

Picture a pair of scissors: the wider you open them, the further apart the tips are. A large angle "spreads" the opposite side.`
  },
  formula: {
    intro: {
      de: 'Die Seiten heißen nach der gegenüberliegenden Ecke: a liegt gegenüber von A, b gegenüber von B, c gegenüber von L. Hier ist also a = BL, b = AL und c = AB = 500 m.',
      zh: '边按它对面的顶点命名：a 对着 A，b 对着 B，c 对着 L。因此这里 a = BL，b = AL，c = AB = 500 m。',
      en: 'Each side is named after the opposite corner: a is opposite A, b opposite B, c opposite L. So here a = BL, b = AL and c = AB = 500 m.'
    },
    eq: { de: 'a : sin α = b : sin β = c : sin γ', zh: 'a ÷ sin α = b ÷ sin β = c ÷ sin γ', en: 'a ÷ sin α = b ÷ sin β = c ÷ sin γ' },
    read: {
      de: 'a durch Sinus Alpha gleich b durch Sinus Beta gleich c durch Sinus Gamma.',
      zh: 'a 除以 sin α 等于 b 除以 sin β，等于 c 除以 sin γ。',
      en: 'a over sine alpha equals b over sine beta equals c over sine gamma.'
    },
    symbols: [
      ['a, b, c', { de: 'Seitenlängen des Dreiecks, alle in derselben Einheit, hier in Metern', zh: '三角形的边长，单位要一致，这里用米', en: 'side lengths of the triangle, all in the same unit, here metres' }],
      ['α, β, γ', { de: 'die Winkel, die den Seiten a, b, c gegenüberliegen', zh: '边 a、b、c 所对的角', en: 'the angles opposite the sides a, b, c' }]
    ],
    example: {
      de: `**Leuchtturm:** α = 60°, β = 70°.

1. Dritter Winkel: γ = 180° − 60° − 70° = 50°.

2. Gesucht ist b = AL. Man nimmt das Paar, das man vollständig kennt, c und γ: b : sin β = c : sin γ.

3. Umstellen: b = c · sin β : sin γ = 500 m · 0,9397 : 0,7660 ≈ **613 m**.

4. Ebenso a = BL = 500 m · 0,8660 : 0,7660 ≈ **565 m**.

Runde erst am Ende, sonst weicht das Ergebnis leicht ab. Achte auch darauf, dass dein Taschenrechner auf Grad (DEG) steht.`,
      zh: `**灯塔：** α = 60°，β = 70°。

1. 第三个角：γ = 180° − 60° − 70° = 50°。

2. 要求的是 b = AL。选用完全已知的那一对 c 和 γ：b ÷ sin β = c ÷ sin γ。

3. 变形：b = c · sin β ÷ sin γ = 500 m · 0.9397 ÷ 0.7660 ≈ **613 m**。

4. 同样，a = BL = 500 m · 0.8660 ÷ 0.7660 ≈ **565 m**。

到最后一步才四舍五入，否则结果会略有偏差。还要注意计算器应设在角度制（DEG）。`,
      en: `**Lighthouse:** α = 60°, β = 70°.

1. Third angle: γ = 180° − 60° − 70° = 50°.

2. We want b = AL. Use the pair you know completely, c and γ: b ÷ sin β = c ÷ sin γ.

3. Rearrange: b = c · sin β ÷ sin γ = 500 m · 0.9397 ÷ 0.7660 ≈ **613 m**.

4. Likewise a = BL = 500 m · 0.8660 ÷ 0.7660 ≈ **565 m**.

Round only at the end, or the result drifts a little. Also check that your calculator is set to degrees (DEG).`
    },
    deeper: {
      de: 'Und stumpfe Winkel? Am Anfang war γ = 100°. Für einen stumpfen Winkel setzt man fest: sin γ = sin(180° − γ), hier also sin 100° = sin 80°. Die Höhe fällt dann auf die Verlängerung einer Seite, und dort steht genau der Nebenwinkel 180° − γ. So gilt der Sinussatz für jedes Dreieck. Auch die längste Seite liegt dann dem stumpfen Winkel gegenüber: 180° − γ = α + β ist größer als α und größer als β, und da γ stumpf ist, ist dieser Nebenwinkel spitz. Also ist sin γ größer als sin α und sin β.',
      zh: '那钝角呢？一开始 γ = 100°。对钝角规定：sin γ = sin(180° − γ)，这里就是 sin 100° = sin 80°。这时高落在某条边的延长线上，那里出现的正是邻补角 180° − γ。所以正弦定理对任何三角形都成立。最长的边也对着钝角：180° − γ = α + β 大于 α，也大于 β，又因为 γ 是钝角，这个邻补角是锐角。所以 sin γ 大于 sin α 和 sin β。',
      en: 'What about obtuse angles? At the start γ was 100°. For an obtuse angle one defines sin γ = sin(180° − γ), so here sin 100° = sin 80°. The height then falls on the extension of a side, and exactly the supplementary angle 180° − γ appears there. So the law of sines holds for every triangle. The longest side is then opposite the obtuse angle too: 180° − γ = α + β is larger than α and larger than β, and since γ is obtuse, this supplementary angle is acute. So sin γ is larger than sin α and sin β.'
    }
  },
  mistakes: [
    {
      claim: { de: '„AL gehört zum Winkel α, weil beide bei A liegen.“', zh: '“AL 和角 α 都挨着 A，所以它们配成一对。”', en: '"AL goes with angle α because both are at A."' },
      fix: {
        de: 'Im Sinussatz gehören Seite und **gegenüberliegender** Winkel zusammen. AL berührt A, liegt aber gegenüber von B. Also gehört AL zu β.',
        zh: '正弦定理里配对的是边和它**所对**的角。AL 虽然连着 A，但对着 B。所以 AL 与 β 配对。',
        en: 'The law of sines pairs a side with the angle **opposite** it. AL touches A but lies opposite B. So AL goes with β.'
      }
    },
    {
      claim: { de: '„Doppelter Winkel, doppelt so lange Gegenseite.“', zh: '“角大一倍，对边就长一倍。”', en: '"Twice the angle means twice the opposite side."' },
      fix: {
        de: 'Die Seiten verhalten sich wie die Sinuswerte, nicht wie die Winkel. Bei α = 30° und β = 60° ist b : a = sin 60° : sin 30° ≈ 1,73 und nicht 2.',
        zh: '边长之比等于正弦之比，而不是角度之比。α = 30°、β = 60° 时，b ÷ a = sin 60° ÷ sin 30° ≈ 1.73，不是 2。',
        en: 'The sides are in the ratio of the sines, not of the angles. With α = 30° and β = 60°, b ÷ a = sin 60° ÷ sin 30° ≈ 1.73, not 2.'
      }
    },
    {
      claim: { de: '„BL = 500 m · sin 60°, mehr braucht man nicht.“', zh: '“BL = 500 m · sin 60°，这样就行了。”', en: '"BL = 500 m · sin 60°, that is all you need."' },
      fix: {
        de: 'Die Formel „Gegenkathete = Hypotenuse · Sinus“ gilt nur im rechtwinkligen Dreieck. Beim Leuchtturm ist kein Winkel 90°. Man muss noch durch sin γ teilen: BL = 500 m · sin 60° : sin 50°.',
        zh: '“对边 = 斜边 · 正弦”只适用于直角三角形。灯塔的三角形没有 90° 的角。还要除以 sin γ：BL = 500 m · sin 60° ÷ sin 50°。',
        en: 'The rule "opposite side = hypotenuse · sine" holds only in a right triangle. The lighthouse triangle has no 90° angle. You still have to divide by sin γ: BL = 500 m · sin 60° ÷ sin 50°.'
      }
    },
    {
      claim: { de: '„Ein kleiner Messfehler beim Winkel macht immer nur einen kleinen Fehler bei der Entfernung.“', zh: '“角度测量的小误差，总是只让距离差一点点。”', en: '"A small error in an angle always causes only a small error in the distance."' },
      fix: {
        de: 'Es kommt auf γ an. Verstellst du β beim Leuchtturm von 70° auf 75°, ändert sich AL von 613 m auf 683 m. Bei α = β = 85° ist γ nur 10° und AL ≈ 2868 m. Stellst du dann β auf 80°, sind es nur noch etwa 1903 m: Dieselben 5° ändern hier fast 1000 m.',
        zh: '这要看 γ 有多大。在灯塔处把 β 从 70° 调到 75°，AL 从 613 m 变成 683 m。当 α = β = 85° 时，γ 只有 10°，AL ≈ 2868 m；这时把 β 调到 80°，就只剩约 1903 m：同样的 5°，这里差了将近 1000 m。',
        en: 'It depends on γ. If you move β at the lighthouse from 70° to 75°, AL changes from 613 m to 683 m. With α = β = 85°, γ is only 10° and AL ≈ 2868 m. Now set β to 80° and it is only about 1903 m: the same 5° make a difference of almost 1000 m here.'
      }
    }
  ],
  life: {
    de: `**Landvermessung:** Bei der Triangulation überzieht man eine Landschaft mit einem Netz von Dreiecken. Man misst eine Basis sehr genau und danach vor allem Winkel. Mit dem Sinussatz folgen alle anderen Seiten. Viele alte Landkarten sind so entstanden.

**Seefahrt:** Bei der Kreuzpeilung peilt man von einem Schiff aus zwei bekannte Landmarken an. Wo sich die beiden Linien auf der Seekarte schneiden, liegt das Schiff.

**Astronomie:** Die Entfernung naher Sterne bestimmt man aus zwei Blickrichtungen, die im Abstand eines halben Jahres gemessen werden. Die Basis ist dann der Durchmesser der Erdbahn. Weil der Winkel γ winzig ist, muss sehr genau gemessen werden.

Was aber, wenn ein See zwischen zwei Punkten liegt und du zwei Seiten und den Winkel dazwischen kennst? Dann hilft der Sinussatz nicht direkt. Darum geht es in der nächsten Lektion „Der Kosinussatz: Entfernung über einen See“.`,
    zh: `**大地测量：** 三角测量用一张由许多三角形组成的网覆盖一片土地。先非常精确地量出一条基线，之后主要测角度，其余的边都能用正弦定理算出。很多老地图就是这样绘成的。

**航海：** 交叉定位时，从船上观测两个位置已知的地标。两条方位线在海图上的交点就是船的位置。

**天文学：** 测较近恒星的距离，是利用相隔半年测得的两个观测方向。这时基线就是地球轨道的直径。由于角 γ 极小，测量必须非常精确。

可是，如果两点之间隔着一个湖，而你知道两条边和它们的夹角呢？这时正弦定理不能直接用。下一课“余弦定理：隔湖测距”就讲这个问题。`,
    en: `**Land surveying:** triangulation covers a landscape with a net of triangles. One baseline is measured very accurately, and after that mainly angles. The law of sines then gives all the other sides. Many old maps were made this way.

**Seafaring:** to take a cross bearing, you sight two known landmarks from a ship. The ship is where the two lines cross on the chart.

**Astronomy:** the distance of nearby stars is found from two viewing directions measured half a year apart. The baseline is then the diameter of the Earth's orbit. Because the angle γ is tiny, the measurement has to be very precise.

But what if a lake lies between two points and you know two sides and the angle between them? Then the law of sines does not help directly. That is the topic of the next lesson, "The law of cosines: distance across a lake".`
  },
  quiz: [
    {
      q: { de: 'In einem Dreieck ist α = 50° und β = 60°. Welche Seite ist die längste?', zh: '三角形中 α = 50°，β = 60°。哪条边最长？', en: 'In a triangle α = 50° and β = 60°. Which side is the longest?' },
      options: [
        { de: 'c', zh: 'c', en: 'c' },
        { de: 'a', zh: 'a', en: 'a' },
        { de: 'b', zh: 'b', en: 'b' }
      ],
      answer: 0,
      explain: { de: 'γ = 180° − 50° − 60° = 70° ist der größte Winkel. Ihm liegt c gegenüber.', zh: 'γ = 180° − 50° − 60° = 70° 是最大的角，它对的边是 c。', en: 'γ = 180° − 50° − 60° = 70° is the largest angle. The side c lies opposite it.' }
    },
    {
      q: { de: 'In einem Dreieck ist a = 10 cm, α = 30° und β = 45°. Wie lang ist b ungefähr?', zh: '三角形中 a = 10 cm，α = 30°，β = 45°。b 大约是多少？', en: 'In a triangle a = 10 cm, α = 30° and β = 45°. About how long is b?' },
      options: [
        { de: '14,1 cm', zh: '14.1 cm', en: '14.1 cm' },
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '7,1 cm', zh: '7.1 cm', en: '7.1 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' }
      ],
      answer: 0,
      explain: { de: 'b = a · sin β : sin α = 10 cm · 0,7071 : 0,5 ≈ 14,1 cm. 15 cm käme heraus, wenn man mit den Winkeln statt mit den Sinuswerten rechnet.', zh: 'b = a · sin β ÷ sin α = 10 cm · 0.7071 ÷ 0.5 ≈ 14.1 cm。用角度代替正弦值计算才会得到 15 cm。', en: 'b = a · sin β ÷ sin α = 10 cm · 0.7071 ÷ 0.5 ≈ 14.1 cm. You get 15 cm if you calculate with the angles instead of the sines.' }
    },
    {
      q: { de: 'Mit welchen Angaben kannst du die übrigen Seiten direkt mit dem Sinussatz berechnen?', zh: '已知哪些条件时，可以直接用正弦定理求出其余的边？', en: 'With which data can you calculate the remaining sides directly with the law of sines?' },
      options: [
        { de: 'eine Seite und zwei Winkel', zh: '一条边和两个角', en: 'one side and two angles' },
        { de: 'drei Winkel, aber keine Seite', zh: '三个角，但没有任何边长', en: 'three angles but no side' },
        { de: 'zwei Seiten und der Winkel dazwischen', zh: '两条边和它们的夹角', en: 'two sides and the angle between them' }
      ],
      answer: 0,
      explain: { de: 'Mit zwei Winkeln kennt man alle drei, also auch den Winkel gegenüber der bekannten Seite. Drei Winkel allein legen nur die Form fest, nicht die Größe. Bei zwei Seiten mit eingeschlossenem Winkel fehlt zu jedem bekannten Stück der Partner.', zh: '知道两个角就知道了全部三个角，包括已知边所对的角。只给三个角只能确定形状，不能确定大小。已知两边及夹角时，没有一组完整的“边和对角”。', en: 'With two angles you know all three, including the one opposite the known side. Three angles alone fix only the shape, not the size. With two sides and the included angle, no known piece has its partner.' }
    }
  ],
  ledger: [
    { v: 326, calc: () => Math.round(500 * Math.sin(40 * Math.PI / 180) / Math.sin(100 * Math.PI / 180)), note: 'AL at 40/40' },
    { v: 100, calc: () => 180 - 40 - 40, note: 'gamma at 40/40' },
    { v: 50, calc: () => 180 - 60 - 70, note: 'gamma lighthouse' },
    { v: 55, calc: () => 180 - 45 - 80, note: 'gamma buoy' },
    { v: 613, calc: () => Math.round(500 * Math.sin(70 * Math.PI / 180) / Math.sin(50 * Math.PI / 180)), note: 'AL lighthouse' },
    { v: 565, calc: () => Math.round(500 * Math.sin(60 * Math.PI / 180) / Math.sin(50 * Math.PI / 180)), note: 'BL lighthouse' },
    { v: 601, calc: () => Math.round(500 * Math.sin(80 * Math.PI / 180) / Math.sin(55 * Math.PI / 180)), note: 'AL buoy' },
    { v: 432, calc: () => Math.round(500 * Math.sin(45 * Math.PI / 180) / Math.sin(55 * Math.PI / 180)), note: 'BL buoy' },
    { v: 0.9397, calc: () => Math.sin(70 * Math.PI / 180), note: 'sin 70' },
    { v: 0.8660, calc: () => Math.sin(60 * Math.PI / 180), note: 'sin 60' },
    { v: 0.7660, calc: () => Math.sin(50 * Math.PI / 180), note: 'sin 50' },
    { v: 1.73, calc: () => Math.sin(60 * Math.PI / 180) / Math.sin(30 * Math.PI / 180), note: 'sine ratio 60/30' },
    { v: 683, calc: () => Math.round(500 * Math.sin(75 * Math.PI / 180) / Math.sin(45 * Math.PI / 180)), note: 'AL at 60/75' },
    { v: 2868, calc: () => Math.round(500 * Math.sin(85 * Math.PI / 180) / Math.sin(10 * Math.PI / 180)), note: 'AL at 85/85' },
    { v: 1903, calc: () => Math.round(500 * Math.sin(80 * Math.PI / 180) / Math.sin(15 * Math.PI / 180)), note: 'AL at 85/80' },
    { v: 0.7071, calc: () => Math.sin(45 * Math.PI / 180), note: 'sin 45' },
    { v: 14.1, calc: () => 10 * Math.sin(45 * Math.PI / 180) / 0.5, note: 'quiz b in cm' }
  ]
});
