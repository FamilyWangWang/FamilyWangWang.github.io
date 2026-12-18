/* U-B05 · Wissen: Sonnenhöhe und Schattenlänge / 太阳高度与影子长度 / Sun elevation and shadow length */
(() => {
  const R = Math.PI / 180, PHI = 50 * R;
  const u = (dec, h) => { const d = dec * R, H = 15 * (h - 12) * R; return Math.sin(d) * Math.sin(PHI) + Math.cos(d) * Math.cos(PHI) * Math.cos(H); };
  const el = (dec, h) => Math.round(Math.asin(u(dec, h)) / R);
  const sh = (dec, h) => { const x = u(dec, h); return Math.sqrt(1 - x * x) / x; };
Lab.deep({
  id: 'U-B05',
  lead: {
    de: 'Der Schatten eines senkrechten Stabs zeigt immer von der Sonne weg. Wie lang er ist, hängt nur von der [[sonnenhoehe]] ab, dem Winkel zwischen Sonne und Horizont: Steht die Sonne hoch, ist der Schatten kurz; steht sie tief, ist er lang. Weil die Sonne im Lauf des Tages und des Jahres ihre Höhe ändert, ändert sich auch der Schatten.',
    zh: '竖直杆的影子总是背向太阳。影子有多长，只取决于[[sonnenhoehe]]，即太阳与地平线的夹角：太阳高，影子短；太阳低，影子长。太阳的高度在一天中和一年中都在变化，影子也随之变化。',
    en: 'The shadow of an upright stick always points away from the Sun. How long it is depends only on the [[sonnenhoehe|Sun’s elevation]], the angle between the Sun and the horizon: a high Sun gives a short shadow, a low Sun a long one. Because the Sun’s elevation changes through the day and through the year, the shadow changes too.'
  },
  seen: {
    de: `Der Ort im Experiment liegt bei 50° nördlicher Breite, der Stab ist 1 m lang. Du hast mit der Ortszeit gearbeitet, bei der die Sonne um 12 Uhr genau im Süden steht.

**21. Juni:** Morgens um 9 Uhr steht die Sonne 46° hoch, der Schatten ist 0,96 m lang. Er wird kürzer, bis die Sonne um 12 Uhr ihren höchsten Punkt erreicht: 63°, Schatten **0,50 m**, genau nach Norden gerichtet. Am Nachmittag wird er wieder länger (drei Stunden nach Mittag wieder 46° und 0,96 m) und zeigt nun nach Osten. Morgens zeigte er nach Westen.

**Mittags im Vergleich:**

<table><tr><th>Tag</th><th>Sonnenhöhe um 12 Uhr</th><th>Schatten</th></tr><tr><td>21. Juni</td><td>63°</td><td>0,50 m</td></tr><tr><td>21. März</td><td>40°</td><td>1,19 m</td></tr><tr><td>21. Dezember</td><td>17°</td><td>3,36 m</td></tr></table>

Am 21. Dezember hast du außerdem die frühen Stunden geprüft: Um 8 Uhr ist die Sonne noch unter dem Horizont, es gibt keinen Schatten. Um 9 Uhr steht sie nur 6° hoch, und der Schatten ist 8,85 m lang – fast neun Mal so lang wie der Stab.`,
    zh: `实验地点在北纬 50°，杆长 1 m。你用的是地方时，太阳在 12 点时正好在南方。

**6 月 21 日：** 上午 9 点太阳高 46°，影长 0.96 m。影子逐渐变短，到 12 点太阳升到最高点：63°，影长 **0.50 m**，正好指向北方。下午影子又变长（正午后三小时又是 46° 和 0.96 m），这时指向东方。早晨它指向西方。

**中午的比较：**

<table><tr><th>日期</th><th>12 点的太阳高度</th><th>影长</th></tr><tr><td>6 月 21 日</td><td>63°</td><td>0.50 m</td></tr><tr><td>3 月 21 日</td><td>40°</td><td>1.19 m</td></tr><tr><td>12 月 21 日</td><td>17°</td><td>3.36 m</td></tr></table>

在 12 月 21 日你还查看了清晨：8 点时太阳还在地平线下，没有影子。9 点时太阳只有 6° 高，影长 8.85 m——差不多是杆长的九倍。`,
    en: `The place in the experiment is at 50° north, and the stick is 1 m long. You worked with local solar time, in which the Sun is exactly due south at 12 o’clock.

**21 June:** at 9 o’clock in the morning the Sun is 46° high and the shadow is 0.96 m long. It gets shorter until the Sun reaches its highest point at 12 o’clock: 63°, shadow **0.50 m**, pointing due north. In the afternoon it grows again (three hours after noon again 46° and 0.96 m) and now points east. In the morning it pointed west.

**Midday compared:**

<table><tr><th>Day</th><th>Sun elevation at 12 o’clock</th><th>Shadow</th></tr><tr><td>21 June</td><td>63°</td><td>0.50 m</td></tr><tr><td>21 March</td><td>40°</td><td>1.19 m</td></tr><tr><td>21 December</td><td>17°</td><td>3.36 m</td></tr></table>

On 21 December you also checked the early hours: at 8 o’clock the Sun is still below the horizon, so there is no shadow. At 9 o’clock it is only 6° high and the shadow is 8.85 m long – almost nine times the length of the stick.`
  },
  why: {
    de: `Stell dir die Sonnenstrahlen als gerade Linien vor. Ein Strahl streift die Spitze des Stabs und trifft den Boden am Ende des Schattens. Stab, Schatten und Strahl bilden ein Dreieck. Steht die Sonne hoch, fällt der Strahl steil ein und trifft den Boden schon nahe am Stab. Steht die Sonne tief, fällt er flach ein und trifft den Boden weit entfernt.

Warum hängt die Mittagshöhe vom Datum ab? Die Erdachse ist gegen die Bahn der Erde um die Sonne geneigt. Im Juni ist unsere Halbkugel der Sonne zugeneigt, im Dezember von ihr abgewandt. Darum steht die Sonne im Sommer mittags hoch (63°) und im Winter tief (17°). Zum Frühlingsanfang liegt sie dazwischen (40°). Der Unterschied von 46° zwischen Sommer und Winter ist ungefähr doppelt so groß wie die Achsneigung von rund 23,4°.

Auch die Tageslänge hängt damit zusammen: Im Sommer ist die Sonne etwa 16 Stunden über dem Horizont, im Winter nur etwa 8.

Die Richtung des Schattens verrät die Tageszeit. Die Sonne wandert von Osten über Süden nach Westen, der Schatten dreht sich entgegengesetzt von Westen über Norden nach Osten. Eine [[sonnenuhr]] nutzt genau das.

Flach einfallendes Licht hat noch eine zweite Folge: Dieselbe Lichtmenge verteilt sich auf eine größere Fläche, wie der Strahl einer schräg gehaltenen Taschenlampe. Pro Quadratmeter Boden kommt weniger Wärme an. Das ist ein Grund, warum es im Winter kälter ist.`,
    zh: `把阳光想象成直线。一条光线擦过杆的顶端，落在影子的末端。杆、影子和光线构成一个三角形。太阳高时，光线陡直射下，落地点离杆很近；太阳低时，光线平射，落地点离杆很远。

为什么中午的太阳高度和日期有关？地轴相对于地球绕太阳的轨道是倾斜的。6 月我们这个半球朝向太阳，12 月则背向太阳。所以夏天中午太阳高（63°），冬天低（17°），春分时在两者之间（40°）。夏天和冬天的 46° 之差，约为地轴倾角约 23.4° 的两倍。

昼长也与此有关：夏天太阳在地平线上约 16 小时，冬天只有约 8 小时。

影子的方向能告诉我们时间。太阳从东经南向西移动，影子则相反，从西经北向东转动。[[sonnenuhr]]用的正是这一点。

斜射的光还有第二个后果：同样多的光分布在更大的面积上，就像斜着拿的手电筒的光束。每平方米地面得到的热量更少。这是冬天更冷的原因之一。`,
    en: `Picture the Sun’s rays as straight lines. One ray just touches the tip of the stick and hits the ground at the end of the shadow. Stick, shadow and ray form a triangle. With a high Sun the ray comes in steeply and hits the ground close to the stick. With a low Sun it comes in flat and hits the ground far away.

Why does the midday elevation depend on the date? The Earth’s axis is tilted against the Earth’s orbit around the Sun. In June our half of the Earth leans towards the Sun, in December away from it. So at midday the Sun is high in summer (63°) and low in winter (17°); at the start of spring it is in between (40°). The 46° difference between summer and winter is roughly twice the axis tilt of about 23.4°.

The length of the day is linked to this too: in summer the Sun is above the horizon for about 16 hours, in winter for only about 8.

The direction of the shadow tells the time of day. The Sun moves from east through south to west, the shadow the other way round, from west through north to east. A [[sonnenuhr|sundial]] uses exactly that.

Flat incoming light has a second effect: the same amount of light spreads over a larger area, like the beam of a torch held at a slant. Less warmth arrives per square metre of ground. That is one reason why it is colder in winter.`
  },
  mistakes: [
    {
      claim: { de: '„Mittags steht die Sonne bei uns im Zenit, direkt über dem Stab.“', zh: '“在我们这里，中午太阳在头顶正上方。”', en: '"At midday the Sun is directly overhead here."' },
      fix: {
        de: 'Bei 50° Nord steht die Sonne nie senkrecht über dir. Selbst am 21. Juni erreicht sie mittags nur 63° – deshalb hat der Stab auch dann noch 0,50 m Schatten. Mittags steht die Sonne im Süden, der Schatten zeigt nach Norden.',
        zh: '在北纬 50° 太阳从不会垂直位于头顶。即使在 6 月 21 日，中午也只有 63°——所以杆这时仍有 0.50 m 的影子。中午太阳在南方，影子指向北方。',
        en: 'At 50° north the Sun is never directly overhead. Even on 21 June it only reaches 63° at midday – so the stick still has a 0.50 m shadow. At midday the Sun is in the south, and the shadow points north.'
      }
    },
    {
      claim: { de: '„Im Sommer ist es warm, weil die Erde der Sonne näher ist.“', zh: '“夏天热，是因为地球离太阳更近。”', en: '"It is warm in summer because the Earth is closer to the Sun."' },
      fix: {
        de: 'Der Grund ist die Sonnenhöhe, nicht der Abstand. Im Sommer ist die Sonne hoch, ihr Licht fällt steiler ein, und die Tage sind länger. Im Experiment hast du nichts am Abstand verändert, nur das Datum – und der Mittagsschatten wurde von 0,50 m auf 3,36 m länger.',
        zh: '原因是太阳高度，而不是距离。夏天太阳高，光线更陡直地射下，白昼也更长。实验中你没有改变距离，只改变了日期——中午的影长就从 0.50 m 变成了 3.36 m。',
        en: 'The reason is the Sun’s elevation, not the distance. In summer the Sun is high, its light comes in more steeply, and the days are longer. In the experiment you did not change any distance, only the date – and the midday shadow went from 0.50 m to 3.36 m.'
      }
    },
    {
      claim: { de: '„Der kürzeste Schatten des Tages ist um 12 Uhr der Armbanduhr.“', zh: '“一天中最短的影子出现在手表上的 12 点。”', en: '"The shortest shadow of the day is at 12 o’clock on your wristwatch."' },
      fix: {
        de: 'Der Schatten ist am kürzesten, wenn die Sonne am höchsten steht, also genau im Süden. Das ist 12 Uhr **Ortszeit**. Unsere Uhren zeigen Zonenzeit, dazu kommt im Sommer die Sommerzeit. Darum liegt der Mittag auf der Armbanduhr oft später als 12 Uhr.',
        zh: '影子最短是在太阳最高、也就是正好在南方的时候。那是地方时 12 点。我们的手表显示的是区时，夏天还要加上夏令时。所以手表上的正午常常晚于 12 点。',
        en: 'The shadow is shortest when the Sun is highest, that is, exactly in the south. That is 12 o’clock **local solar time**. Our watches show zone time, and in summer daylight saving time on top. So midday on a wristwatch is often later than 12 o’clock.'
      }
    }
  ],
  life: {
    de: `**Sonnenuhr:** Der Schattenstab (Gnomon) wirft einen Schatten, dessen Richtung auf einer Skala die Uhrzeit anzeigt. 

**Hausbau:** Ein Dachvorsprung hält die hohe Sommersonne vom Fenster ab, lässt aber die tiefe Wintersonne ins Zimmer.

**Nächste Lektion:** Im nächsten Experiment geht es um die Mondphasen: Warum sehen wir den Mond mal als Sichel, mal als volle Scheibe?`,
    zh: `**日晷：** 晷针（指时针）投下的影子，其方向在刻度盘上指示时间。

**建筑：** 屋檐能挡住夏天高高的太阳，却让冬天低低的阳光照进房间。

**下一课：** 下一个实验是月相：为什么我们看到的月亮有时是弯月，有时是圆盘？`,
    en: `**Sundial:** the gnomon (the shadow stick) casts a shadow whose direction on a scale shows the time.

**Building:** a roof overhang keeps the high summer Sun off the window but lets the low winter Sun into the room.

**Next lesson:** the next experiment is about the phases of the Moon: why do we see the Moon sometimes as a crescent, sometimes as a full disc?`
  },
  quiz: [
    {
      q: { de: 'Wie lang ist der Mittagsschatten des 1-m-Stabs bei 50° N am 21. Dezember, verglichen mit dem Mittagsschatten am 21. Juni?', zh: '北纬 50° 处，12 月 21 日中午 1 m 长杆的影子与 6 月 21 日中午的影子相比如何？', en: 'At 50° N, how does the midday shadow of the 1 m stick on 21 December compare with the midday shadow on 21 June?' },
      options: [
        { de: 'Viel länger, weil die Sonne mittags tiefer steht.', zh: '长得多，因为中午太阳较低。', en: 'Much longer, because the Sun is lower at midday.' },
        { de: 'Gleich lang, weil es beide Male Mittag ist.', zh: '一样长，因为都是中午。', en: 'The same, because it is midday both times.' },
        { de: 'Kürzer, weil es im Winter kälter ist.', zh: '更短，因为冬天更冷。', en: 'Shorter, because it is colder in winter.' }
      ],
      answer: 0,
      explain: { de: 'Im Dezember steht die Mittagssonne nur 17° hoch (Schatten 3,36 m), im Juni 63° (Schatten 0,50 m). Die Temperatur beeinflusst die Schattenlänge nicht.', zh: '12 月中午太阳只有 17° 高（影长 3.36 m），6 月是 63°（影长 0.50 m）。温度不影响影长。', en: 'In December the midday Sun is only 17° high (shadow 3.36 m), in June 63° (shadow 0.50 m). Temperature has no effect on the shadow length.' }
    },
    {
      q: { de: 'Der Schatten des Stabs zeigt (bei 50° N, Ortszeit) genau nach Norden. Wie spät ist es?', zh: '杆的影子（北纬 50°，地方时）正好指向北方。现在几点？', en: 'The stick’s shadow points exactly north (at 50° N, local solar time). What time is it?' },
      options: [
        { de: '12 Uhr', zh: '12 点', en: '12 o’clock' },
        { de: '6 Uhr', zh: '6 点', en: '6 o’clock' },
        { de: '18 Uhr', zh: '18 点', en: '18 o’clock' }
      ],
      answer: 0,
      explain: { de: 'Nur um 12 Uhr Ortszeit steht die Sonne genau im Süden, dann zeigt der Schatten genau nach Norden. Vormittags zeigt er nach Westen, nachmittags nach Osten.', zh: '只有地方时 12 点太阳才正好在南方，影子才正好指向北方。上午指向西，下午指向东。', en: 'Only at 12 o’clock local solar time is the Sun exactly in the south, and then the shadow points exactly north. In the morning it points west, in the afternoon east.' }
    },
    {
      q: { de: 'Warum ist es im Winter bei uns kälter, obwohl die Sonne scheint?', zh: '为什么我们这里冬天虽然有太阳，却更冷？', en: 'Why is it colder in winter here even when the Sun is shining?' },
      options: [
        { de: 'Die Sonne steht tiefer, ihr Licht verteilt sich auf eine größere Fläche, und die Tage sind kürzer.', zh: '太阳较低，光分布在更大的面积上，而且白昼更短。', en: 'The Sun is lower, its light spreads over a larger area, and the days are shorter.' },
        { de: 'Die Sonne ist im Winter viel weiter von der Erde entfernt.', zh: '冬天太阳离地球远得多。', en: 'In winter the Sun is much farther from the Earth.' },
        { de: 'Die Sonne strahlt im Winter weniger Licht aus.', zh: '冬天太阳发出的光更少。', en: 'In winter the Sun emits less light.' }
      ],
      answer: 0,
      explain: { de: 'Entscheidend sind die geringere Sonnenhöhe (flacher Einfall, größere Fläche pro Lichtmenge) und die kürzere Tageslänge (etwa 8 statt 16 Stunden). Die Sonne selbst strahlt immer gleich, und der Abstandsunterschied ist klein.', zh: '关键是太阳高度较低（斜射，同样的光照在更大的面积上）和白昼较短（约 8 小时而不是 16 小时）。太阳本身发光不变，距离的差别也很小。', en: 'What matters is the lower Sun (flat incidence, the same light over a larger area) and the shorter day (about 8 instead of 16 hours). The Sun itself shines the same all year, and the change in distance is small.' }
    }
  ],
  ledger: [
    { v: 46, calc: () => el(23.44, 9), note: 'Sun elevation 21 June 9:00 (°)' },
    { v: 0.96, calc: () => Math.round(sh(23.44, 9) * 100) / 100, note: 'shadow 21 June 9:00 (m)' },
    { v: 63, calc: () => el(23.44, 12), note: 'elevation 21 June noon' },
    { v: 0.5, calc: () => Math.round(sh(23.44, 12) * 100) / 100, note: 'shadow 21 June noon' },
    { v: 40, calc: () => el(0, 12), note: 'elevation 21 March noon' },
    { v: 1.19, calc: () => Math.round(sh(0, 12) * 100) / 100, note: 'shadow 21 March noon' },
    { v: 17, calc: () => el(-23.44, 12), note: 'elevation 21 Dec noon' },
    { v: 3.36, calc: () => Math.round(sh(-23.44, 12) * 100) / 100, note: 'shadow 21 Dec noon' },
    { v: 6, calc: () => el(-23.44, 9), note: 'elevation 21 Dec 9:00' },
    { v: 8.85, calc: () => Math.round(sh(-23.44, 9) * 100) / 100, note: 'shadow 21 Dec 9:00' },
    { v: 46, calc: () => el(23.44, 12) - el(-23.44, 12), note: 'summer-winter midday difference (63 − 17)' },
    { v: 23.4, calc: () => 23.44, approx: true, note: 'axis tilt (≈)' },
    { v: 16, calc: () => 2 * Math.acos(-Math.tan(PHI) * Math.tan(23.44 * R)) / R / 15, approx: true, note: 'day length 21 June at 50° N (h, ≈)' },
    { v: 8, calc: () => 2 * Math.acos(-Math.tan(PHI) * Math.tan(-23.44 * R)) / R / 15, approx: true, note: 'day length 21 Dec at 50° N (h, ≈)' }
  ]
});
})();
