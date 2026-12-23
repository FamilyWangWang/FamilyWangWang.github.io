/* O-D14 · Wissen: Luftspiegelungen / 海市蜃楼 / Mirages */
Lab.deep({
  id: 'O-D14',
  lead: {
    de: 'Ist die Luft unten anders warm als oben, ändert sich ihre Brechzahl mit der Höhe. Licht läuft dann nicht gerade, sondern krümmt sich sanft zur **kälteren, dichteren** Luft hin. Weil dein Gehirn annimmt, Licht sei geradeaus gekommen, siehst du Dinge an Stellen, wo sie nicht sind: eine **Luftspiegelung**.',
    zh: '如果下层空气和上层空气的温度不同，空气的折射率就随高度变化。这时光不走直线，而是缓缓地向**较冷、较密**的空气弯曲。由于大脑默认光是笔直射来的，你会在本来没有东西的地方看到东西：这就是**海市蜃楼**。',
    en: 'If the air is at a different temperature below than above, its refractive index changes with height. Light then does not travel straight but curves gently towards the **colder, denser** air. Because your brain assumes that the light came in a straight line, you see things where they are not: a **mirage**.'
  },
  seen: {
    de: `Du standest auf einer geraden Straße, die Augen 1,6 m hoch, ein Auto 1 km entfernt. Der gelbe Lichtweg zeigte, wohin du in einer bestimmten Blickrichtung schaust. Gemessen wird in Bogenminuten (′): 60′ sind ein Grad. Bei gleich warmer Luft sahst du von oben nach unten nur Himmel, Auto, Straße.

Über dem heißen Asphalt hast du zuerst vermutet und dann nachgeprüft, wohin ein flach nach unten gerichteter Lichtweg läuft. Das Labor zeigt dann:

<table><tr><th>Blickrichtung</th><th>Das Auge sieht</th></tr><tr><td>−1′ und höher</td><td>Himmel</td></tr><tr><td>−2′ bis −6′</td><td>Auto, aufrecht</td></tr><tr><td>−7′ bis −11′</td><td>Auto, auf dem Kopf</td></tr><tr><td>−12′ bis −18′</td><td>Himmel auf der Straße („Pfütze“)</td></tr><tr><td>−19′ und −20′</td><td>Straße, etwa 340 m und 310 m entfernt</td></tr></table>

Danach ging es ans Meer: ein 20 m hohes Schiff in 25 km Entfernung. Bei gleichmäßig warmer Luft traf keine Blickrichtung das Schiff. Über kaltem Wasser dagegen tauchte es zwischen +14′ und +16′ auf, also **über** der Waagerechten.`,
    zh: `你站在一条笔直的路上，眼睛高 1.6 m，1 km 外停着一辆汽车。黄色光路显示你朝某个方向看时看到哪里。方向用角分（′）来量：60′ 等于 1 度。空气温度均匀时，从上往下依次只看到天空、汽车、路面。

在炎热的沥青路上，你先猜测、再验证一条略微向下的光路会怎样走。实验室给出的结果是：

<table><tr><th>视线方向</th><th>眼睛看到</th></tr><tr><td>−1′ 及以上</td><td>天空</td></tr><tr><td>−2′ 到 −6′</td><td>正立的汽车</td></tr><tr><td>−7′ 到 −11′</td><td>倒立的汽车</td></tr><tr><td>−12′ 到 −18′</td><td>路面上的天空（“水洼”）</td></tr><tr><td>−19′ 和 −20′</td><td>路面，分别约在 340 m 和 310 m 远处</td></tr></table>

接着来到海边：25 km 外有一艘 20 m 高的船。空气温度均匀时，没有任何视线方向能射到船。而在冷水面上，船在 +14′ 到 +16′ 之间出现了，也就是在水平线**上方**。`,
    en: `You stood on a straight road, eyes 1.6 m high, with a car 1 km away. The yellow light path showed where you are looking in a particular direction. Directions are measured in arcminutes (′): 60′ make one degree. In uniformly warm air you saw, from top to bottom, just sky, car, road.

Over the hot asphalt you first guessed and then checked where a light path pointing gently downwards goes. The lab then shows:

<table><tr><th>Direction of view</th><th>The eye sees</th></tr><tr><td>−1′ and higher</td><td>sky</td></tr><tr><td>−2′ to −6′</td><td>car, upright</td></tr><tr><td>−7′ to −11′</td><td>car, upside down</td></tr><tr><td>−12′ to −18′</td><td>sky on the road (“puddle”)</td></tr><tr><td>−19′ and −20′</td><td>road, about 340 m and 310 m away</td></tr></table>

Then you went to the sea: a ship 20 m high, 25 km away. In uniformly warm air no direction of view hit the ship. Over cold water, however, it appeared between +14′ and +16′, that is, **above** the horizontal.`
  },
  why: {
    de: `Heiße Luft dehnt sich aus und wird dünner. Dünnere Luft bremst das Licht weniger: Ihre Brechzahl liegt noch näher bei 1. Die Unterschiede sind winzig, etwa in der fünften Nachkommastelle.

Stell dir eine [[wellenfront|Wellenfront]] vor, die flach nach unten in die heiße Schicht läuft. Ihr unterer Rand ist in dünnerer Luft und deshalb etwas schneller als der obere. Die Front schwenkt, und die Ausbreitungsrichtung dreht sich nach oben. Es ist wie bei einer Reihe Menschen, die untergehakt marschieren: Geht das eine Ende schneller, schwenkt die ganze Reihe zur langsameren Seite. So erklärt es das [[huygens_prinzip|Huygens-Prinzip]].

Eine Spiegelfläche gibt es dabei nirgends. Die [[brechung|Brechung]] geschieht nach und nach, in unendlich vielen kleinen Schritten.

**Warum ein Spiegelbild?** Von der Autotür gelangt Licht auf zwei Wegen in dein Auge: fast direkt und im Bogen dicht über der Straße. Du siehst das Auto also zweimal. Auf dem unteren Weg gilt: Je tiefer du blickst, desto **höher** trifft der Lichtweg das Auto. Oben und unten sind vertauscht. Noch tiefer verfehlt der Bogen das Auto und endet am Himmel.

**Am kalten Meer** ist es umgekehrt: Unten liegt kalte, dichte Luft. Die Lichtwege krümmen sich nach unten, im Modell des Labors etwa dreimal so stark wie die Erdoberfläche. So kann Licht vom Schiff der Wölbung des Meeres folgen. Du blickst leicht nach oben und siehst das Schiff über dem Horizont, obwohl es bei gleichmäßig warmer Luft verdeckt wäre.`,
    zh: `热空气膨胀，变得稀薄。稀薄的空气对光的阻碍更小：它的折射率更接近 1。这种差别极小，大约出现在小数点后第五位。

想象一个[[wellenfront|波阵面]]斜着向下进入热空气层。它的下端处在较稀薄的空气中，所以比上端快一点。波阵面于是偏转，传播方向转向上方。这就像一排手挽手行进的人：一端走得快，整排就向走得慢的那一侧拐过去。[[huygens_prinzip]]就是这样解释的。

这里哪儿都没有镜面。[[brechung]]是一点一点地、分成无数个小步发生的。

**为什么会有倒影？**车门发出的光经两条路进入你的眼睛：一条几乎是直达的，另一条贴着路面上方拐个弯。所以你看到两次汽车。在下面那条路上，你看得越低，光路射中汽车的位置越**高**。上下就颠倒了。再往下看，弯曲的光路从汽车上方越过，终点落在天空。

**在寒冷的海面上**情况相反：下面是冷而密的空气。光路向下弯曲，在实验室的模型里，弯曲程度大约是地球表面的三倍。因此来自船的光可以顺着海面的弧度传播。你稍微向上看，就在地平线上方看到了船，尽管在温度均匀的空气中它本该被挡住。`,
    en: `Hot air expands and becomes thinner. Thinner air slows light down less: its refractive index is even closer to 1. The differences are tiny, roughly in the fifth decimal place.

Imagine a [[wellenfront|wavefront]] running gently downwards into the hot layer. Its lower edge is in thinner air and therefore a little faster than its upper edge. The front swivels, and the direction of travel turns upwards. It is like a row of people marching arm in arm: if one end walks faster, the whole row swings towards the slower side. This is how [[huygens_prinzip|Huygens' principle]] explains it.

There is no mirror surface anywhere. The [[brechung|refraction]] happens bit by bit, in countless small steps.

**Why a mirror image?** Light from the car door reaches your eye along two paths: almost directly, and in an arc just above the road. So you see the car twice. On the lower path: the lower you look, the **higher** up on the car the path arrives. Top and bottom are swapped. Lower still, the arc misses the car and ends in the sky.

**Over the cold sea** it is the other way round: cold, dense air lies below. The light paths curve downwards, in the lab's model about three times as strongly as the Earth's surface. So light from the ship can follow the curvature of the sea. You look slightly upwards and see the ship above the horizon, although in uniformly warm air it would be hidden.`
  },
  formula: {
    intro: {
      de: 'Wie flach muss man schauen, damit der Lichtweg noch umkehrt? In ebenen Luftschichten gilt das Brechungsgesetz Schicht für Schicht: n · cos θ bleibt gleich, wobei θ der Winkel zur Waagerechten ist. Am tiefsten Punkt ist θ = 0. Ist die Brechzahl dort um Δn kleiner als am Auge (n ≈ 1) und θ klein (cos θ ≈ 1 − θ²/2), folgt für den Winkel θ am Auge: θ² ≈ 2 · Δn.',
      zh: '要看得多平，光路才能折回？在水平分层的空气中，折射定律逐层成立：n · cos θ 保持不变，其中 θ 是与水平方向的夹角。在最低点 θ = 0。如果那里的折射率比眼睛处小 Δn（n ≈ 1），且 θ 很小（cos θ ≈ 1 − θ²/2），则眼睛处的角度 θ 满足 θ² ≈ 2 · Δn。',
      en: 'How flat must you look for the light path to turn back? In flat layers of air the law of refraction holds layer by layer: n · cos θ stays the same, where θ is the angle to the horizontal. At the lowest point θ = 0. If the refractive index there is smaller by Δn than at the eye (n ≈ 1) and θ is small (cos θ ≈ 1 − θ²/2), the angle θ at the eye satisfies θ² ≈ 2 · Δn.'
    },
    eq: 'θ_max ≈ √(2 · Δn)',
    read: {
      de: 'Der größte Blickwinkel nach unten, bei dem das Licht noch umkehrt, ist etwa die Wurzel aus zwei mal Delta n.',
      zh: '光还能折回的最大俯视角，约等于二乘 Δn 的平方根。',
      en: 'The largest downward viewing angle at which the light still turns back is about the square root of two times delta n.'
    },
    symbols: [
      ['θ_max', { de: 'größter Winkel unter der Waagerechten, im Bogenmaß (1 rad ≈ 3438′)', zh: '水平线下方的最大角度，用弧度表示（1 rad ≈ 3438′）', en: 'largest angle below the horizontal, in radians (1 rad ≈ 3438′)' }],
      ['Δn', { de: 'Unterschied der Brechzahl zwischen der Luft am Auge und direkt am Boden (ohne Einheit)', zh: '眼睛处空气与紧贴地面空气的折射率之差（无单位）', en: 'difference in refractive index between the air at the eye and right at the ground (no unit)' }]
    ],
    example: {
      de: `Das Labor rechnet für die heiße Straße mit Δn = 0,000014:

θ_max ≈ √(2 · 0,000014) ≈ 0,0053 rad ≈ **18′**

Das passt: Bei −18′ siehst du noch den Himmel, bei −19′ schon die Straße.`,
      zh: `实验室对炎热路面采用 Δn = 0.000014：

θ_max ≈ √(2 · 0.000014) ≈ 0.0053 rad ≈ **18′**

结果吻合：−18′ 时还能看到天空，−19′ 时看到的已经是路面。`,
      en: `For the hot road the lab uses Δn = 0.000014:

θ_max ≈ √(2 · 0.000014) ≈ 0.0053 rad ≈ **18′**

This fits: at −18′ you still see the sky, at −19′ you already see the road.`
    },
    deeper: {
      de: 'Ein fast waagerechter Lichtweg hat eine Krümmung, die gleich der Änderung der Brechzahl pro Meter Höhe ist. Die Erdoberfläche hat die Krümmung 1 / 6371 km, also rund 0,00000016 pro Meter. Über dem kalten Meer nimmt n im Modell bis 40 m Höhe um 0,00000047 pro Meter nach oben ab. Der Lichtweg krümmt sich also rund dreimal so stark wie die Erde; sein Krümmungsradius beträgt etwa 2100 km.',
      zh: '几乎水平的光路，其曲率等于折射率沿高度每米的变化量。地球表面的曲率是 1 / 6371 km，即每米约 0.00000016。在寒冷海面上，模型中 40 m 高度以下 n 每升高 1 m 减小 0.00000047。所以光路的弯曲程度约为地球的三倍，曲率半径大约 2100 km。',
      en: 'A nearly horizontal light path has a curvature equal to the change of refractive index per metre of height. The Earth\'s surface has the curvature 1 / 6371 km, about 0.00000016 per metre. Over the cold sea, n in the model decreases upwards, up to a height of 40 m, by 0.00000047 per metre. So the light path curves about three times as strongly as the Earth; its radius of curvature is about 2100 km.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Pfütze auf der Straße bildet man sich nur ein.“', zh: '“路上的水洼只是幻觉。”', en: '"The puddle on the road is only imagined."' },
      fix: {
        de: 'Es kommt wirklich Licht vom Himmel aus Richtung Straße in dein Auge, man kann es fotografieren. Falsch ist nur die Deutung „dort liegt Wasser“.',
        zh: '来自天空的光确实从路面的方向射进你的眼睛，还能拍下来。错的只是“那里有水”这个判断。',
        en: 'Light from the sky really does reach your eye from the direction of the road, and it can be photographed. Only the interpretation “there is water” is wrong.'
      }
    },
    {
      claim: { de: '„Der heiße Asphalt selbst spiegelt das Licht.“', zh: '“是炎热的沥青本身在反射光。”', en: '"The hot asphalt itself reflects the light."' },
      fix: {
        de: 'Die Lichtwege kehren **vor** der Straße um, ohne sie zu berühren. Der Asphalt heizt nur die Luft darüber auf. Bei gleich warmer Luft siehst du in den „Pfützen“-Richtungen (−12′ bis −18′) nur Asphalt.',
        zh: '光路在**到达**路面之前就折回了，根本没有碰到它。沥青只是把上方的空气烤热。空气温度均匀时，在“水洼”那些视线方向（−12′ 到 −18′）上看到的只是沥青。',
        en: 'The light paths turn back **before** reaching the road, without touching it. The asphalt only heats the air above it. In uniformly warm air the “puddle” directions (−12′ to −18′) show nothing but asphalt.'
      }
    },
    {
      claim: { de: '„Licht krümmt sich zur heißen Luft hin, weil es dort schneller ist.“', zh: '“热空气里光更快，所以光向热空气弯曲。”', en: '"Light curves towards the hot air because it is faster there."' },
      fix: {
        de: 'Genau umgekehrt: Die schnellere Seite der Wellenfront eilt voraus, und dadurch schwenkt das Licht zur **langsameren** Seite, also zur kälteren, dichteren Luft.',
        zh: '正好相反：波阵面较快的一侧抢在前面，光因此拐向**较慢**的一侧，即较冷、较密的空气。',
        en: 'It is exactly the other way round: the faster side of the wavefront runs ahead, so the light swings towards the **slower** side, the colder, denser air.'
      }
    },
    {
      claim: { de: '„Eine Luftspiegelung entsteht nur bei großer Hitze.“', zh: '“只有天气很热时才会出现蜃景。”', en: '"A mirage only occurs when it is very hot."' },
      fix: {
        de: 'Entscheidend ist nicht die Temperatur selbst, sondern ihre Änderung mit der Höhe. Auch über kaltem Meer entstehen Luftspiegelungen, dort nach oben.',
        zh: '关键不在温度本身，而在温度随高度的变化。寒冷的海面上同样会出现蜃景，只是像出现在上方。',
        en: 'What matters is not the temperature itself but how it changes with height. Mirages also occur over cold seas, there with the image shifted upwards.'
      }
    }
  ],
  life: {
    de: `**Auf der Autofahrt** siehst du an sonnigen Sommertagen oft „nasse Stellen“ weit vorn, die verschwinden, wenn du näher kommst.

**Sonnenuntergang:** Die Luft wird nach oben dünner, deshalb krümmt sich Sonnenlicht in der Atmosphäre. Du siehst die Sonne noch knapp über dem Horizont, obwohl sie geometrisch schon darunter steht.

**Astronomie und Vermessung:** Sterne nahe am Horizont erscheinen etwas höher, als sie stehen. Wer genau messen will, muss diese Refraktion herausrechnen.

Hier hat geschichtete Luft wie ein Spiegel gewirkt. Im nächsten Experiment, **Hohlspiegel und Parabolspiegel**, geht es um echte, gekrümmte Spiegel und darum, wo sie das Licht sammeln.`,
    zh: `**坐车时**，在晴朗的夏日常能看到前方远处有“湿漉漉的路面”，走近了就消失。

**日落：** 空气越往高处越稀薄，所以阳光在大气中会弯曲。你看到太阳还略高于地平线，其实按几何位置它已经落到地平线下了。

**天文与测量：** 靠近地平线的星星看起来比实际位置高一些。要想精确测量，就必须扣除这种大气折射。

这里分层的空气起到了镜子般的作用。下一个实验**凹面镜与抛物面镜**研究真正的弯曲镜面，看看它们把光会聚到哪里。`,
    en: `**On a car journey** on sunny summer days you often see “wet patches” far ahead that vanish as you get closer.

**Sunset:** the air gets thinner higher up, so sunlight curves in the atmosphere. You still see the Sun just above the horizon although geometrically it is already below it.

**Astronomy and surveying:** stars near the horizon appear a little higher than they are. Anyone who wants to measure precisely has to correct for this refraction.

Here layered air acted like a mirror. The next experiment, **Concave and parabolic mirrors**, is about real curved mirrors and where they collect light.`
  },
  quiz: [
    {
      q: { de: 'Angenommen, der Unterschied Δn zwischen Augenhöhe und Boden wäre viermal so groß. Wie ändert sich θ_max ≈ √(2 · Δn)?', zh: '假设眼睛高度与地面之间的折射率差 Δn 变为原来的四倍。θ_max ≈ √(2 · Δn) 怎样变化？', en: 'Suppose the difference Δn between eye level and ground were four times as large. How does θ_max ≈ √(2 · Δn) change?' },
      options: [
        { de: 'Es verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Es vervierfacht sich.', zh: '变为四倍。', en: 'It becomes four times as large.' },
        { de: 'Es halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'θ_max wächst mit der Wurzel aus Δn, und √4 = 2. Die „Pfütze“ wäre dann auch bei steileren Blicken zu sehen.', zh: 'θ_max 与 Δn 的平方根成正比，而 √4 = 2。这样即使俯视得更陡，也能看到“水洼”。', en: 'θ_max grows with the square root of Δn, and √4 = 2. The “puddle” would then also be visible when looking down more steeply.' }
    },
    {
      q: { de: 'Über der heißen Straße siehst du im unteren Bild das Auto auf dem Kopf. Woran liegt das?', zh: '在炎热的路面上，下方那个像里汽车是倒立的。原因是什么？', en: 'Over the hot road you see the car upside down in the lower image. Why?' },
      options: [
        { de: 'Auf dem gekrümmten Weg trifft ein tieferer Blick das Auto weiter oben.', zh: '沿弯曲的光路，看得越低，射中汽车的位置越高。', en: 'Along the curved path, a lower line of sight hits the car higher up.' },
        { de: 'Das Auge dreht alle gespiegelten Bilder um.', zh: '眼睛会把所有倒影翻转过来。', en: 'The eye turns all mirrored images over.' },
        { de: 'Die heiße Luft dreht das Licht um seine eigene Achse.', zh: '热空气使光绕自身轴线旋转。', en: 'The hot air rotates the light about its own axis.' }
      ],
      answer: 0,
      explain: { de: 'Die Reihenfolge der Punkte ist vertauscht: tiefer blicken heißt höher am Auto ankommen. Das ergibt ein kopfstehendes Bild.', zh: '各点的顺序颠倒了：看得越低，到达汽车的位置越高。于是形成倒立的像。', en: 'The order of the points is reversed: looking lower means arriving higher on the car. This gives an inverted image.' }
    },
    {
      q: { de: 'Bei welcher Schichtung kann das 20 m hohe Schiff in 25 km Entfernung sichtbar werden?', zh: '在哪种空气分层下，25 km 外那艘 20 m 高的船可能变得可见？', en: 'With which layering can the 20 m high ship 25 km away become visible?' },
      options: [
        { de: 'kalte Luft unten, wärmere darüber', zh: '下面是冷空气，上面较暖', en: 'cold air below, warmer air above' },
        { de: 'heiße Luft unten, kühlere darüber', zh: '下面是热空气，上面较凉', en: 'hot air below, cooler air above' },
        { de: 'überall gleich warme Luft', zh: '处处温度相同的空气', en: 'air that is equally warm everywhere' }
      ],
      answer: 0,
      explain: { de: 'Nur dann krümmt sich das Licht nach unten, mit der Wölbung des Meeres mit. Heiße Luft unten krümmt es nach oben, weg vom Wasser.', zh: '只有这时光才向下弯曲，顺着海面的弧度走。下面是热空气时，光向上弯，远离水面。', en: 'Only then does the light curve downwards, along with the curvature of the sea. Hot air below curves it upwards, away from the water.' }
    }
  ],
  ledger: [
    { v: 340, calc: () => { let x = 0, y = 1.6, s = -19 / 60 * Math.PI / 180; while (y > 0) { x += 0.5; s += (1.4e-5 / 0.3 * Math.exp(-y / 0.3) + 1 / 6371000) * 0.5; y += s * 0.5; } return Math.round(x / 10) * 10; }, note: 'hot road, a=-19: ground hit as in mirRay, rounded to 10 m' },
    { v: 310, calc: () => { let x = 0, y = 1.6, s = -20 / 60 * Math.PI / 180; while (y > 0) { x += 0.5; s += (1.4e-5 / 0.3 * Math.exp(-y / 0.3) + 1 / 6371000) * 0.5; y += s * 0.5; } return Math.round(x / 10) * 10; }, note: 'hot road, a=-20: ground hit as in mirRay, rounded to 10 m' },
    { v: 0.000014, calc: () => 1.4e-5, note: 'MIR.A in geoopt3d.js' },
    { v: 0.0053, calc: () => Math.sqrt(2 * 1.4e-5), note: 'theta_max in rad' },
    { v: 18, calc: () => Math.sqrt(2 * 1.4e-5) * 180 / Math.PI * 60, note: 'theta_max in arcminutes' },
    { v: 3438, calc: () => 180 * 60 / Math.PI, note: 'arcminutes per radian' },
    { v: 0.00000047, calc: () => 4.7e-7, note: 'MIR.G, gradient per metre over cold sea' },
    { v: 0.00000016, calc: () => 1 / 6371000, note: 'Earth curvature per metre' },
    { v: 14, calc: () => { const hit = [...Array(41).keys()].map(k => k - 20).filter(a => { let x = 0, y = 1.6, s = a / 60 * Math.PI / 180; while (x < 40000) { s += ((y < 40 ? -4.7e-7 : 0) + 1 / 6371000) * 10; y += s * 10; x += 10; if (x >= 25000 && x <= 25060 && y >= 0 && y <= 20) return true; if (y <= 0 || y > 200) return false; } return false; }); return hit[0]; }, note: 'cold sea: lowest viewing direction (arcmin) that hits the ship, as in mirRay' },
    { v: 16, calc: () => { const hit = [...Array(41).keys()].map(k => k - 20).filter(a => { let x = 0, y = 1.6, s = a / 60 * Math.PI / 180; while (x < 40000) { s += ((y < 40 ? -4.7e-7 : 0) + 1 / 6371000) * 10; y += s * 10; x += 10; if (x >= 25000 && x <= 25060 && y >= 0 && y <= 20) return true; if (y <= 0 || y > 200) return false; } return false; }); return hit[hit.length - 1]; }, note: 'cold sea: highest viewing direction (arcmin) that hits the ship' },
    { v: 2100, calc: () => Math.round(1 / 4.7e-7 / 1000 / 100) * 100, note: 'ray radius of curvature in km' }
  ]
});
