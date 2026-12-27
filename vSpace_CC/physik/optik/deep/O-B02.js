/* O-B02 · Wissen: Das Reflexionsgesetz / 反射定律 / The law of reflection */
Lab.deep({
  id: 'O-B02',
  lead: {
    de: 'Trifft ein [[lichtstrahl]] auf einen glatten [[spiegel|ebenen Spiegel]], wird er zurückgeworfen – und zwar nach einer einfachen Regel: Der [[reflexionswinkel]] α\' ist genauso groß wie der [[einfallswinkel]] α. Beide misst man vom [[lot]] aus. Das ist das [[reflexionsgesetz]]: **α\' = α**.',
    zh: '[[lichtstrahl]]射到光滑的[[spiegel]]上会被反射回来，而且遵守一条简单的规则：[[reflexionswinkel]] α\' 和[[einfallswinkel]] α 一样大。两个角都从[[lot]]量起。这就是[[reflexionsgesetz]]：**α\' = α**。',
    en: 'When a [[lichtstrahl]] hits a smooth [[spiegel]], it is thrown back – and by a simple rule: the [[reflexionswinkel]] α\' is exactly as large as the [[einfallswinkel]] α. Both are measured from the [[lot]]. This is the [[reflexionsgesetz]]: **α\' = α**.'
  },
  seen: {
    de: `Auf der [[optische_scheibe|optischen Scheibe]] schickte die [[lichtquelle]] einen roten Strahl auf den Spiegel in der Mitte. Die gestrichelte Linie, das Lot, steht im Auftreffpunkt senkrecht auf dem Spiegel.

Zuerst solltest du schätzen, wie groß α\' bei α = 40° ist. Dann hast du „Winkel anzeigen“ eingeschaltet: Die Scheibe zeigte α\' = 40°. Wer 50° gewählt hat, hat vom Spiegel aus gemessen (90° − 40° = 50°). Wer 80° gewählt hat, hat den Winkel zwischen den beiden Strahlen genommen (40° + 40° = 80°).

Danach hast du die Lichtquelle am Rand der Scheibe entlanggezogen und mindestens vier Messwerte eingetragen. Deine Tabelle könnte so aussehen:

<table><tr><th>α</th><th>α\'</th></tr><tr><td>20°</td><td>20°</td></tr><tr><td>35°</td><td>35°</td></tr><tr><td>50°</td><td>50°</td></tr><tr><td>65°</td><td>65°</td></tr></table>

In jeder Zeile sind beide Winkel gleich. Die Scheibe zeigt α\' auf ganze Grad gerundet.

Zuletzt hast du α = 0° eingestellt: Der Strahl fällt senkrecht auf den Spiegel und kommt auf demselben Weg zurück.`,
    zh: `在[[optische_scheibe]]上，[[lichtquelle]]把一束红光射向中间的镜子。虚线是法线，它在入射点处与镜面垂直。

一开始你要估计：α = 40° 时 α\' 有多大。然后你打开了“显示角度”：圆盘上显示 α\' = 40°。选 50° 的同学是从镜面量起的（90° − 40° = 50°）；选 80° 的同学取的是两条光线之间的夹角（40° + 40° = 80°）。

之后你沿圆盘边缘拖动光源，至少记录了四组数据。你的表格大概是这样的：

<table><tr><th>α</th><th>α\'</th></tr><tr><td>20°</td><td>20°</td></tr><tr><td>35°</td><td>35°</td></tr><tr><td>50°</td><td>50°</td></tr><tr><td>65°</td><td>65°</td></tr></table>

每一行里两个角都相等。圆盘上的 α\' 四舍五入到整数度。

最后你把 α 调到 0°：光线垂直射到镜面上，沿原路返回。`,
    en: `On the [[optische_scheibe]], the [[lichtquelle]] sent a red ray onto the mirror in the middle. The dashed line, the normal, is perpendicular to the mirror at the point where the ray hits.

First you were to guess how large α\' is for α = 40°. Then you turned on "Show angles": the disc showed α\' = 40°. If you chose 50°, you measured from the mirror (90° − 40° = 50°). If you chose 80°, you took the angle between the two rays (40° + 40° = 80°).

Then you dragged the light source along the edge of the disc and recorded at least four readings. Your table could look like this:

<table><tr><th>α</th><th>α\'</th></tr><tr><td>20°</td><td>20°</td></tr><tr><td>35°</td><td>35°</td></tr><tr><td>50°</td><td>50°</td></tr><tr><td>65°</td><td>65°</td></tr></table>

In every row both angles are equal. The disc shows α\' rounded to whole degrees.

Finally you set α = 0°: the ray hits the mirror perpendicularly and comes back the same way.`
  },
  why: {
    de: `Ein glatter Spiegel wirft Licht in genau eine Richtung zurück. Diese Richtung hängt vom Lot ab: Der reflektierte Strahl liegt auf der anderen Seite des Lots, gleich weit davon entfernt wie der einfallende. Wie ein Ball, der schräg gegen eine glatte Wand rollt und gespiegelt wegfliegt.

Warum misst man vom Lot und nicht vom Spiegel? Das Lot ist die feste Bezugslinie im Auftreffpunkt. Weil es senkrecht zur Spiegelfläche steht, lässt sich der Winkel zum Spiegel leicht umrechnen: Winkel zum Spiegel = 90° − Einfallswinkel.

Außerdem liegen einfallender Strahl, Lot und reflektierter Strahl immer in einer Ebene. Auf der Scheibe siehst du das daran, dass alle drei auf der Scheibe liegen – der reflektierte Strahl weicht nicht nach oben oder unten ab.

Fällt der Strahl entlang des Lots ein (α = 0°), ist auch α\' = 0°: Das Licht läuft auf demselben Weg zurück. Allgemein ist der Lichtweg **umkehrbar**: Käme das Licht entlang des reflektierten Strahls, würde es genau den Weg des einfallenden Strahls rückwärts laufen.`,
    zh: `光滑的镜子把光只反射向一个方向。这个方向由法线决定：反射光线在法线的另一侧，与法线的夹角和入射光线的一样大。就像一个球斜着滚向光滑的墙，然后对称地弹开。

为什么要从法线量角，而不是从镜面量？法线是入射点处固定的参考线。因为它与镜面垂直，所以与镜面的夹角很容易换算：与镜面的夹角 = 90° − 入射角。

另外，入射光线、法线和反射光线总是在同一个平面内。在圆盘上你看到的是：三者都在圆盘上——反射光线不会向上或向下偏离。

光线沿法线入射（α = 0°）时，α\' 也是 0°：光沿原路返回。一般来说光路是**可逆的**：如果光沿着反射光线的方向射来，它会沿着原入射光线的路径反向传播。`,
    en: `A smooth mirror throws light back in exactly one direction. That direction depends on the normal: the reflected ray lies on the other side of the normal, just as far from it as the incoming ray. Like a ball that rolls at a slant against a smooth wall and bounces off symmetrically.

Why measure from the normal and not from the mirror? The normal is the fixed reference line at the point of impact. Because it is perpendicular to the mirror surface, the angle to the mirror is easy to convert: angle to the mirror = 90° − angle of incidence.

Also, the incoming ray, the normal and the reflected ray always lie in one plane. On the disc you see this because all three lie on the disc – the reflected ray does not drift up or down.

If the ray comes in along the normal (α = 0°), α\' = 0° too: the light goes back the same way. In general the light path is **reversible**: if light came along the reflected ray, it would travel the path of the incoming ray backwards.`
  },
  formula: {
    intro: {
      de: 'Das Reflexionsgesetz ist die einfachste Formel der Optik: Zwei Winkel sind gleich. Sie gilt für jeden Auftreffpunkt auf einem glatten Spiegel.',
      zh: '反射定律是光学里最简单的公式：两个角相等。它对光滑镜面上的每个入射点都成立。',
      en: 'The law of reflection is the simplest formula in optics: two angles are equal. It holds at every point of impact on a smooth mirror.'
    },
    eq: 'α\' = α',
    read: {
      de: 'Reflexionswinkel gleich Einfallswinkel – beide gemessen vom Lot.',
      zh: '反射角等于入射角——都从法线量起。',
      en: 'angle of reflection equals angle of incidence – both measured from the normal.'
    },
    symbols: [
      ['α', { de: 'Einfallswinkel in Grad (°): zwischen einfallendem Strahl und Lot', zh: '入射角，单位度（°）：入射光线与法线之间', en: 'angle of incidence in degrees (°): between incoming ray and normal' }],
      ['α\'', { de: 'Reflexionswinkel in Grad (°): zwischen reflektiertem Strahl und Lot', zh: '反射角，单位度（°）：反射光线与法线之间', en: 'angle of reflection in degrees (°): between reflected ray and normal' }]
    ],
    example: {
      de: `Bei α = 40° ist α\' = **40°**. Der Winkel zwischen den beiden Strahlen ist dann 40° + 40° = 80°, der Winkel zwischen einfallendem Strahl und Spiegel 90° − 40° = 50°.

Aufgabe aus dem Quiz: Der Strahl bildet mit der Spiegelfläche 70°. Dann ist α = 90° − 70° = **20°**, und α\' = 20°.`,
      zh: `α = 40° 时，α\' = **40°**。两条光线之间的夹角是 40° + 40° = 80°；入射光线与镜面的夹角是 90° − 40° = 50°。

测验里的题目：光线与镜面的夹角是 70°。那么 α = 90° − 70° = **20°**，α\' = 20°。`,
      en: `At α = 40°, α\' = **40°**. The angle between the two rays is then 40° + 40° = 80°, and the angle between the incoming ray and the mirror is 90° − 40° = 50°.

Quiz task: the ray makes 70° with the mirror surface. Then α = 90° − 70° = **20°**, and α\' = 20°.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Einfallswinkel ist der Winkel zwischen Strahl und Spiegel.“', zh: '“入射角是光线与镜面之间的夹角。”', en: '"The angle of incidence is the angle between the ray and the mirror."' },
      fix: {
        de: 'Man misst vom Lot aus. Der Winkel zur Spiegelfläche ist der Rest zu 90°. Bei 70° zum Spiegel ist α = 20°.',
        zh: '要从法线量起。与镜面的夹角是和 90° 相差的那部分。与镜面成 70° 时，α = 20°。',
        en: 'You measure from the normal. The angle to the mirror surface is the remainder up to 90°. At 70° to the mirror, α = 20°.'
      }
    },
    {
      claim: { de: '„Bei α = 40° ist der Winkel zwischen den Strahlen 40°.“', zh: '“α = 40° 时，两条光线之间的夹角是 40°。”', en: '"At α = 40°, the angle between the rays is 40°."' },
      fix: {
        de: 'α\' = 40° ist der Winkel zum Lot, nicht zum anderen Strahl. Zwischen den beiden Strahlen liegen α + α\' = 80°.',
        zh: 'α\' = 40° 是与法线的夹角，不是与另一条光线的夹角。两条光线之间是 α + α\' = 80°。',
        en: 'α\' = 40° is the angle to the normal, not to the other ray. Between the two rays lie α + α\' = 80°.'
      }
    },
    {
      claim: { de: '„Bei senkrechtem Einfall geht das Licht in den Spiegel hinein.“', zh: '“光垂直射来时，会进入镜子里面。”', en: '"With perpendicular incidence the light goes into the mirror."' },
      fix: {
        de: 'Auch dann gilt α\' = α: Mit α = 0° ist α\' = 0°, das Licht läuft auf demselben Weg zurück. (Ein Teil des Lichts kann vom Spiegelmaterial aufgenommen werden, aber nichts „verschwindet“ nach der Regel.)',
        zh: '这时同样有 α\' = α：α = 0° 时 α\' = 0°，光沿原路返回。（镜子材料会吸收一部分光，但按这条规则，光并不会“消失”。）',
        en: 'Even then α\' = α holds: with α = 0°, α\' = 0°, and the light goes back the same way. (The mirror material may absorb some of the light, but by this rule nothing "disappears".)'
      }
    }
  ],
  life: {
    de: `**Billard und Ballspiele:** Ein Ball, der schräg gegen die Bande rollt, wird ganz ähnlich zurückgeworfen – der Vergleich mit dem Reflexionsgesetz ist hilfreich, aber nur ein Vergleich.

**Rückstrahler am Fahrrad:** Er wirft das Licht der Autoscheinwerfer auch bei schrägem Einfall zurück zum Auto, weil mehrere Spiegelflächen hintereinander das Licht umlenken.

**Spiegelbild:** Mit dem Reflexionsgesetz kann man begründen, wo du im Spiegel dein Bild siehst – das ist das Thema der nächsten Lektion, „Bilder am ebenen Spiegel“.`,
    zh: `**台球和球类运动：** 斜着滚向边框的球，被弹回的方式与此很相似——用反射定律来类比很有帮助，但只是类比。

**自行车反光片：** 即使车灯的光斜着射来，它也能把光射回汽车，因为几个反射面依次改变光的方向。

**镜中的像：** 用反射定律可以说明你在镜子里看到的像在哪里——这是下一课“平面镜成像”的内容。`,
    en: `**Billiards and ball games:** a ball rolling at a slant against the cushion is thrown back in a very similar way – the comparison with the law of reflection helps, but it is only a comparison.

**Bicycle reflector:** it sends the light of a car's headlights back to the car even when it comes in at a slant, because several mirror surfaces in a row redirect the light.

**Mirror image:** the law of reflection lets you work out where you see your image in a mirror – that is the topic of the next lesson, "Images in a plane mirror".`
  },
  quiz: [
    {
      q: { de: 'Ein Strahl trifft unter α = 35° auf einen glatten ebenen Spiegel. Wie groß ist der Winkel zwischen dem reflektierten Strahl und dem Lot?', zh: '一束光以 α = 35° 射到光滑的平面镜上。反射光线与法线的夹角是多少？', en: 'A ray hits a smooth plane mirror at α = 35°. How large is the angle between the reflected ray and the normal?' },
      options: [
        { de: '35°', zh: '35°', en: '35°' },
        { de: '55°', zh: '55°', en: '55°' },
        { de: '70°', zh: '70°', en: '70°' }
      ],
      answer: 0,
      explain: { de: 'α\' = α = 35°. 55° wäre der Winkel zur Spiegelfläche (90° − 35°), 70° der Winkel zwischen den beiden Strahlen.', zh: 'α\' = α = 35°。55° 是与镜面的夹角（90° − 35°），70° 是两条光线之间的夹角。', en: 'α\' = α = 35°. 55° would be the angle to the mirror surface (90° − 35°), 70° the angle between the two rays.' }
    },
    {
      q: { de: 'Ein Strahl trifft den ebenen Spiegel und bildet mit der Spiegelfläche 30°. Wie groß ist der Reflexionswinkel α\'?', zh: '一束光射到平面镜上，与镜面的夹角为 30°。反射角 α\' 是多少？', en: 'A ray hits the plane mirror and makes 30° with the mirror surface. How large is the angle of reflection α\'?' },
      options: [
        { de: '60°', zh: '60°', en: '60°' },
        { de: '30°', zh: '30°', en: '30°' },
        { de: '120°', zh: '120°', en: '120°' }
      ],
      answer: 0,
      explain: { de: 'α = 90° − 30° = 60°, also α\' = 60°. 30° ist der Winkel zum Spiegel, nicht zum Lot.', zh: 'α = 90° − 30° = 60°，所以 α\' = 60°。30° 是与镜面的夹角，不是与法线的夹角。', en: 'α = 90° − 30° = 60°, so α\' = 60°. 30° is the angle to the mirror, not to the normal.' }
    },
    {
      q: { de: 'Ein Strahl trifft genau senkrecht auf einen glatten ebenen Spiegel (α = 0°). Wohin läuft der reflektierte Strahl?', zh: '一束光恰好垂直射到光滑的平面镜上（α = 0°）。反射光线向哪里走？', en: 'A ray hits a smooth plane mirror exactly perpendicularly (α = 0°). Where does the reflected ray go?' },
      options: [
        { de: 'Auf demselben Weg zurück.', zh: '沿原路返回。', en: 'Straight back along the same path.' },
        { de: 'Parallel zum Spiegel weiter.', zh: '平行于镜面继续前进。', en: 'On, parallel to the mirror.' },
        { de: 'Unter 45° zum Lot.', zh: '与法线成 45°。', en: 'At 45° to the normal.' }
      ],
      answer: 0,
      explain: { de: 'α\' = α = 0°: Der reflektierte Strahl liegt auf dem Lot, also auf dem Weg des einfallenden Strahls.', zh: 'α\' = α = 0°：反射光线在法线上，也就是在入射光线的路径上。', en: 'α\' = α = 0°: the reflected ray lies along the normal, so on the path of the incoming ray.' }
    }
  ],
  ledger: [
    { v: 50, calc: () => 90 - 40, note: 'angle to mirror at alpha 40' },
    { v: 80, calc: () => 40 + 40, note: 'angle between rays at alpha 40' },
    { v: 90, calc: () => 90, note: 'normal perpendicular to mirror' },
    { v: 20, calc: () => 90 - 70, note: 'alpha for 70 deg to mirror' },
    { v: 55, calc: () => 90 - 35, note: 'quiz 1: angle to mirror' },
    { v: 70, calc: () => 35 + 35, note: 'quiz 1: angle between rays' },
    { v: 60, calc: () => 90 - 30, note: 'quiz 2' }
  ]
});
