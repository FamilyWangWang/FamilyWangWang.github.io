/* O-B11 · Wissen: Das Periskop / 潜望镜 / The periscope */
Lab.deep({
  id: 'O-B11',
  lead: {
    de: 'Ein Periskop besteht aus zwei parallelen Spiegeln, die beide um 45° geneigt sind. Jeder Spiegel knickt das Licht nach dem [[reflexionsgesetz]] um 90° ab – zuerst nach unten, dann wieder zur Seite. So kommt das Licht vom Ziel über die Mauer hinweg ins Auge.',
    zh: '潜望镜由两面相互平行、倾角都是 45° 的镜子组成。每面镜子按[[reflexionsgesetz]]把光偏转 90°——先向下，再转向侧面。这样，来自目标的光就越过墙进入了眼睛。',
    en: 'A periscope consists of two parallel mirrors, both tilted at 45°. Following the [[reflexionsgesetz]], each mirror bends the light through 90° – first downwards, then sideways again. So the light from the target gets over the wall and into the eye.'
  },
  seen: {
    de: `Am Anfang standen beide Spiegel auf 45°, das Periskop war 40 cm lang. Das Licht vom Ziel läuft waagrecht auf den oberen Spiegel zu. Dort gilt: Einfallswinkel = Reflexionswinkel, jeweils gemessen zum Lot. Bei 45° Neigung sind das 45° + 45° = 90°, und der Strahl läuft senkrecht nach unten. Am unteren Spiegel passiert dasselbe noch einmal – der Strahl läuft wieder waagrecht, und zwar ins Auge.

Dann war der obere Spiegel verstellt (30°). Du hast ihn auf 45° zurückgedreht – erst dann erreichte das Licht das Auge. Der Spiegel dreht den Strahl um das **Doppelte** seiner Neigung (die Zeile 40° kannst du selbst einstellen):

<table><tr><th>Neigung des Spiegels</th><th>Ablenkung des waagrechten Strahls</th><th>Ergebnis</th></tr><tr><td>30°</td><td>60°</td><td>Strahl läuft schräg, trifft die Rohrwand</td></tr><tr><td>40°</td><td>80°</td><td>10° neben der Senkrechten, trifft die Rohrwand</td></tr><tr><td>45°</td><td>90°</td><td>Strahl läuft senkrecht, Licht erreicht das Auge</td></tr></table>

In der zweiten Aufgabe waren beide Spiegel verstellt und das Periskop nur 20 cm lang. Du hast beide Spiegel auf 45° gestellt und die Länge auf 60 cm gebracht: Der Lichtweg blieb derselbe, nur die senkrechte Strecke wurde länger.`,
    zh: `一开始两面镜子都是 45°，潜望镜长 40 cm。来自目标的光水平射向上面的镜子。在那里，入射角 = 反射角，都是从法线量起。倾角为 45° 时，两个角各为 45°，合起来 90°，光线于是垂直向下。到了下面的镜子，同样的事再发生一次——光线又变成水平的，并且进入眼睛。

后来上面的镜子被调歪了（30°）。你把它转回 45°——光这才到达眼睛。镜子使光线偏转的角度是它倾角的**两倍**（40° 那一行你可以自己调出来）：

<table><tr><th>镜子的倾角</th><th>水平光线的偏转角</th><th>结果</th></tr><tr><td>30°</td><td>60°</td><td>光线斜着走，射到管壁上</td></tr><tr><td>40°</td><td>80°</td><td>偏离竖直方向 10°，射到管壁上</td></tr><tr><td>45°</td><td>90°</td><td>光线竖直向下，光到达眼睛</td></tr></table>

第二个任务里两面镜子都被调歪了，潜望镜只有 20 cm 长。你把两面镜子都调到 45°，并把长度加到 60 cm：光路没有变，只是竖直的那一段变长了。`,
    en: `At the start both mirrors were at 45° and the periscope was 40 cm long. The light from the target travels horizontally towards the upper mirror. There, angle of incidence = angle of reflection, each measured from the normal. At a tilt of 45° that is 45° + 45° = 90°, and the ray runs straight down. At the lower mirror the same thing happens once more – the ray is horizontal again, and goes into the eye.

Then the upper mirror was knocked out of place (30°). You turned it back to 45° – only then did the light reach the eye. A mirror turns the ray by **twice** its tilt (you can set the 40° row yourself):

<table><tr><th>tilt of the mirror</th><th>deflection of the horizontal ray</th><th>result</th></tr><tr><td>30°</td><td>60°</td><td>ray runs at a slant, hits the tube wall</td></tr><tr><td>40°</td><td>80°</td><td>10° off the vertical, hits the tube wall</td></tr><tr><td>45°</td><td>90°</td><td>ray runs straight down, the light reaches the eye</td></tr></table>

In the second task both mirrors were out of place and the periscope was only 20 cm long. You set both mirrors to 45° and made the length 60 cm: the light path stayed the same, only the vertical stretch got longer.`
  },
  why: {
    de: `Ein ebener Spiegel wirft das Licht nach dem Reflexionsgesetz zurück: Einfallswinkel und Reflexionswinkel sind gleich groß. Wird der Spiegel um einen Winkel gedreht, dreht sich der reflektierte Strahl um den **doppelten** Winkel. Darum reagiert ein Periskop so empfindlich: Ist ein Spiegel nur 5° falsch, ist der Strahl schon um 10° falsch.

Für eine Ablenkung um genau 90° braucht der Strahl genau 45° Neigung. Die beiden Spiegel müssen außerdem **parallel** sein: Der erste lenkt den waagrechten Strahl nach unten, der zweite macht daraus wieder einen waagrechten Strahl in dieselbe Richtung wie zu Beginn. Du siehst das Ziel also in der Richtung, in der es liegt – nur von weiter oben.

Warum steht das Bild aufrecht und ist nicht seitenverkehrt? Jede Spiegelung vertauscht ein Bild einmal – so wie das Spiegelbild im Badezimmer vertauscht ist. Im Periskop wird zweimal gespiegelt: Der zweite Spiegel macht die Vertauschung des ersten wieder rückgängig. Das Bild sieht genauso aus wie das Ziel selbst, nur aus höherer Position betrachtet.

Die Länge des Rohrs ändert am Lichtweg nichts. Der Strahl läuft zwischen den Spiegeln einfach ein längeres Stück senkrecht. Ein längeres Periskop blickt nur von höher oben über die Mauer.`,
    zh: `平面镜按反射定律把光反射回去：入射角和反射角一样大。如果把镜子转动一个角度，反射光线就转动**两倍**的角度。所以潜望镜对角度这么敏感：镜子只差 5°，光线就已经差了 10°。

要让光线正好偏转 90°，镜子必须正好倾斜 45°。两面镜子还必须**平行**：第一面把水平光线转向下，第二面再把它变回水平，并且方向和一开始相同。所以你是沿着目标所在的方向看到它的——只是站得更高。

为什么像是正立的，而且左右不反？每反射一次，像就被颠倒一次——就像浴室镜子里的像是颠倒的。潜望镜里反射了两次：第二面镜子把第一面造成的颠倒又反转回来。所以像和目标本身看上去一样，只是从更高的位置看。

管子的长度不改变光路。光线在两面镜子之间只是多走一段竖直的路。更长的潜望镜只是从更高处越过墙去看。`,
    en: `A plane mirror throws light back according to the law of reflection: angle of incidence and angle of reflection are equal. If you turn the mirror by some angle, the reflected ray turns by **twice** that angle. That is why a periscope is so sensitive: if a mirror is only 5° wrong, the ray is already 10° wrong.

To deflect a ray by exactly 90°, the mirror needs a tilt of exactly 45°. The two mirrors must also be **parallel**: the first turns the horizontal ray downwards, the second turns it into a horizontal ray again, in the same direction as at the start. So you see the target in the direction where it really is – just from higher up.

Why is the image upright and not reversed left to right? Every reflection reverses an image once – like your reflection in the bathroom mirror. In the periscope there are two reflections: the second mirror undoes the reversal of the first. The image looks just like the target itself, only seen from a higher position.

The length of the tube changes nothing about the light path. Between the mirrors the ray simply travels a longer vertical stretch. A longer periscope just looks over the wall from higher up.`
  },
  mistakes: [
    {
      claim: { de: '„Ein Periskop vergrößert, wie ein Fernglas.“', zh: '“潜望镜像望远镜一样能放大。”', en: '"A periscope magnifies, like binoculars."' },
      fix: {
        de: 'Ein einfaches Periskop mit zwei ebenen Spiegeln lenkt das Licht nur um. Es vergrößert nichts: Das Ziel erscheint so groß, als stündest du bei gleicher Lichtweglänge direkt davor. Zum Vergrößern braucht man zusätzlich Linsen – die haben die Periskope von U-Booten.',
        zh: '只有两面平面镜的简单潜望镜只是改变光的方向。它不放大：目标看上去的大小，就和你在同样光程距离处直接看它一样。要放大还需要透镜——潜艇的潜望镜里就有。',
        en: 'A simple periscope with two plane mirrors only redirects the light. It magnifies nothing: the target looks as large as if you stood directly in front of it at the same light-path length. To magnify you also need lenses – the periscopes of submarines have them.'
      }
    },
    {
      claim: { de: '„Der Spiegel muss nur ungefähr bei 45° stehen.“', zh: '“镜子大致在 45° 就行。”', en: '"The mirror only needs to be roughly at 45°."' },
      fix: {
        de: 'Weil sich der Strahl um das Doppelte der Neigung dreht, verdoppelt sich jeder Fehler: 40° statt 45° ergibt 10° Abweichung im Strahl. In einem engen Rohr trifft der Strahl dann die Wand.',
        zh: '因为光线转过的角度是倾角的两倍，任何误差都会翻倍：用 40° 代替 45°，光线就偏了 10°。在窄管里，光线就射到管壁上了。',
        en: 'Because the ray turns by twice the tilt, every error doubles: 40° instead of 45° gives a 10° error in the ray. In a narrow tube the ray then hits the wall.'
      }
    },
    {
      claim: { de: '„Ein längeres Periskop lenkt das Licht anders.“', zh: '“潜望镜越长，光线转的角度越不一样。”', en: '"A longer periscope bends the light differently."' },
      fix: {
        de: 'Die Winkel an den Spiegeln hängen nicht von der Länge ab. Ein längeres Rohr verlängert nur die senkrechte Strecke dazwischen und hebt den Blickpunkt höher über die Mauer.',
        zh: '镜子处的角度与长度无关。更长的管子只是把中间竖直的那段拉长，把观察的位置抬得更高。',
        en: 'The angles at the mirrors do not depend on the length. A longer tube only lengthens the vertical stretch in between and raises the point of view higher over the wall.'
      }
    },
    {
      claim: { de: '„Zwei Spiegel machen das Bild doppelt seitenverkehrt.“', zh: '“两面镜子会使像左右相反两次，更乱。”', en: '"Two mirrors make the image doubly reversed."' },
      fix: {
        de: 'Zwei Vertauschungen heben sich auf, wie zweimal „nicht“ in einem Satz. Nach zwei Spiegelungen ist das Bild wieder seitenrichtig.',
        zh: '两次颠倒相互抵消，就像一句话里说了两次“不”。经过两次反射，像又恢复成左右不反。',
        en: 'Two reversals cancel, like two "nots" in one sentence. After two reflections the image is the right way round again.'
      }
    }
  ],
  life: {
    de: `**Über Hindernisse sehen:** Im Gedränge bei einem Umzug oder hinter einer hohen Mauer hilft ein einfaches Periskop aus zwei Spiegeln in einem Karton- oder Plastikrohr. Auch klassische U-Boot-Periskope und Beobachtungsperiskope von Panzern funktionieren nach diesem Prinzip. Dort sitzen zusätzlich Linsen, die das Bild vergrößern, und teils Prismen statt Spiegel.

**Am Spiegel gedreht:** Dass ein gedrehter Spiegel den Strahl um den doppelten Winkel dreht, nutzt man, wenn man kleine Drehungen sichtbar machen will: Schon 1° Spiegeldrehung verschiebt den Lichtpunkt an einer entfernten Wand deutlich.

**Weiter in der Optik:** In der nächsten Lektion, „Der Winkelspiegel: Bilder vervielfachen“, stellst du zwei Spiegel nicht parallel, sondern in einem Winkel zueinander – und siehst, wie viele Bilder entstehen.`,
    zh: `**越过障碍物看：** 在游行的人群中或高墙后面，用纸板管或塑料管加两面镜子做成的简易潜望镜就能帮上忙。老式潜艇潜望镜和坦克的观察潜望镜也是按这个原理工作的。它们里面还有透镜来放大像，有时还用棱镜代替镜子。

**转动镜子：** 转动的镜子把光线转过两倍的角度，人们利用这一点来显示微小的转动：镜子只转 1°，远处墙上的光点就明显移动。

**接下来：** 下一课“角镜：像的成倍增加”中，你把两面镜子不再放成平行，而是放成一个夹角——看看会出现多少个像。`,
    en: `**Seeing over obstacles:** in a crowd at a parade or behind a high wall, a simple periscope made of two mirrors in a cardboard or plastic tube helps. Classic submarine periscopes and the observation periscopes of tanks work on this principle too. They also contain lenses that enlarge the image, and sometimes prisms instead of mirrors.

**Turning a mirror:** that a turned mirror turns the ray by twice the angle is used to make tiny rotations visible: a mirror turning by just 1° moves the spot of light on a distant wall clearly.

**On in optics:** in the next lesson, "The angle mirror: multiplying images", you place two mirrors not parallel but at an angle to each other – and see how many images appear.`
  },
  quiz: [
    {
      q: { de: 'Ein waagrechter Lichtstrahl trifft einen ebenen Spiegel, der um 40° gegen die Waagrechte geneigt ist. Um wie viel Grad wird der Strahl abgelenkt?', zh: '一束水平光射到相对水平面倾斜 40° 的平面镜上。光线被偏转了多少度？', en: 'A horizontal ray of light hits a plane mirror tilted by 40° against the horizontal. By how many degrees is the ray deflected?' },
      options: [
        { de: '80°', zh: '80°', en: '80°' },
        { de: '40°', zh: '40°', en: '40°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '20°', zh: '20°', en: '20°' }
      ],
      answer: 0,
      explain: { de: 'Der Strahl dreht sich um das Doppelte der Neigung: 2 · 40° = 80°. Er läuft also 10° neben der Senkrechten.', zh: '光线转过倾角的两倍：2 · 40° = 80°。所以它偏离竖直方向 10°。', en: 'The ray turns by twice the tilt: 2 · 40° = 80°. So it runs 10° away from the vertical.' }
    },
    {
      q: { de: 'Beide Spiegel eines Periskops bleiben auf 45°. Das Rohr wird von 40 cm auf 60 cm verlängert. Was stimmt dann?', zh: '潜望镜的两面镜子都保持 45°。管子从 40 cm 加长到 60 cm。这时哪句话正确？', en: 'Both mirrors of a periscope stay at 45°. The tube is extended from 40 cm to 60 cm. What is then true?' },
      options: [
        { de: 'Das Licht erreicht weiter das Auge; man blickt von etwas höher über die Mauer.', zh: '光仍然到达眼睛；观察位置略微升高，从更高处越过墙。', en: 'The light still reaches the eye; you look over the wall from a bit higher up.' },
        { de: 'Das Licht erreicht das Auge nicht mehr, weil der Weg zu lang ist.', zh: '光不再到达眼睛，因为路程太长了。', en: 'The light no longer reaches the eye because the path is too long.' },
        { de: 'Das Bild steht auf dem Kopf.', zh: '像是倒立的。', en: 'The image is upside down.' }
      ],
      answer: 0,
      explain: { de: 'Die Winkel an den Spiegeln bleiben gleich, nur die senkrechte Strecke wird länger. Im Experiment lief das Periskop mit 60 cm genauso.', zh: '镜子处的角度不变，只是竖直的那段变长。实验里 60 cm 的潜望镜也同样正常工作。', en: 'The angles at the mirrors stay the same, only the vertical stretch gets longer. In the experiment the 60 cm periscope worked just the same.' }
    },
    {
      q: { de: 'Ein waagrechter Strahl trifft den oberen Spiegel eines Periskops, der um 45° gegen die Waagrechte geneigt ist. Wie groß ist der Einfallswinkel, gemessen zum Lot?', zh: '一束水平光射到潜望镜上方的镜子上，镜子相对水平面倾斜 45°。入射角（从法线量起）是多少？', en: 'A horizontal ray hits the upper mirror of a periscope, which is tilted by 45° against the horizontal. What is the angle of incidence, measured from the normal?' },
      options: [
        { de: '45°', zh: '45°', en: '45°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '0°', zh: '0°', en: '0°' },
        { de: '30°', zh: '30°', en: '30°' }
      ],
      answer: 0,
      explain: { de: 'Das Lot steht senkrecht auf dem Spiegel und ist ebenfalls um 45° gegen die Senkrechte geneigt; der Winkel zum waagrechten Strahl beträgt 45°. Der Reflexionswinkel ist dann auch 45°, zusammen 90°.', zh: '法线垂直于镜面，与水平光线的夹角也是 45°。所以入射角为 45°，反射角也是 45°，合起来 90°。', en: 'The normal stands perpendicular to the mirror, and it makes an angle of 45° with the horizontal ray. So the angle of incidence is 45°, the angle of reflection is 45° too, together 90°.' }
    }
  ],
  ledger: [
    { v: 90, calc: () => 2 * 45, note: 'deflection at a 45° mirror' },
    { v: 45, calc: () => 45, note: 'angle of incidence = reflection at 45° tilt' },
    { v: 60, calc: () => 2 * 30, note: 'deflection at 30° mirror' },
    { v: 80, calc: () => 2 * 40, note: 'deflection at 40° mirror' },
    { v: 10, calc: () => 90 - 2 * 40, note: 'ray off vertical at 40° tilt / 2 × 5° error' },
    { v: 90, calc: () => 45 + 45, note: 'sum of incidence and reflection angles' },
    { v: 10, calc: () => 2 * 5, note: 'ray error for a 5° mirror error' }
  ]
});
