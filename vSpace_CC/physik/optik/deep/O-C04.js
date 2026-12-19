/* O-C04 · Wissen: Das Fernrohr / 望远镜 / The telescope */
Lab.deep({
  id: 'O-C04',
  lead: {
    de: 'Ein Fernrohr bringt den Turm nicht näher – es vergrößert den [[sehwinkel]], unter dem du ihn siehst. Beim Keplerschen Fernrohr erzeugt das [[objektiv]] von dem fernen Turm ein kleines Zwischenbild, das [[okular]] betrachtet es wie eine [[lupe]]. Bei entspanntem Auge ist die Vergrößerung **V = f₁ / |f₂|**.',
    zh: '望远镜并没有把塔拉近——它放大的是你看塔时的[[sehwinkel]]。在开普勒望远镜中，[[objektiv]]先给远处的塔成一个小的中间像，[[okular]]再像[[lupe]]一样观察这个像。眼睛放松时，放大倍数为 **V = f₁ / |f₂|**。',
    en: 'A telescope does not bring the tower closer – it enlarges the [[sehwinkel]] under which you see it. In the Keplerian telescope the [[objektiv]] makes a small intermediate image of the distant tower, and the [[okular]] looks at it like a [[lupe]]. With a relaxed eye the magnification is **V = f₁ / |f₂|**.'
  },
  seen: {
    de: `Der Turm im Experiment ist so weit weg, dass sein Licht praktisch parallel ankommt. Mit bloßem Auge siehst du ihn unter einem winzigen Winkel von 0,03 (im Bogenmaß, das sind etwa 1,7°). Diesen Wert zeigt das Labor nicht an; er ist in der Simulation fest eingestellt.

Zuerst hast du den Schirm hinter das Objektiv (f₁ = 40 cm) geschoben. Scharf war das Bild bei **40 cm**: Parallele Strahlen treffen sich in der Brennebene, b = f₁. Das Bild ist reell, umgekehrt und klein – seine Höhe ist nur 40 cm · 0,03 = 1,2 cm (gerechnet, nicht angezeigt).

Dann kam der Schirm weg, und hinter das Objektiv kam das Okular mit f₂ = 8 cm; das Auge sitzt direkt dahinter. Beim Verschieben war das Bild zwischen etwa 46 cm und 48 cm scharf. Das Labor zeigt dabei die Vergrößerung:

<table><tr><th>Okular-Abstand</th><th>Vergrößerung V</th><th>Bild</th></tr><tr><td>46 cm</td><td>≈ 6,2</td><td>umgekehrt</td></tr><tr><td>48 cm</td><td>5,0</td><td>umgekehrt</td></tr></table>

Genau bei **48 cm = f₁ + f₂** ist das Auge entspannt: Das Zwischenbild liegt dann in der Brennebene des Okulars, die Strahlen verlassen es parallel. Etwas näher am Objektiv (bis 46 cm) tolerieren die Augen das leicht auseinanderlaufende Licht noch, V ist dort aber größer. Mit dem Okular f₂ = 4 cm war es bei etwa 44 cm scharf und V ≈ 10. Mit der **Zerstreuungslinse** (f = −8 cm) fandest du das scharfe Bild zwischen etwa 27 cm und 32 cm; bei **32 cm = f₁ − |f₂|** zeigt das Labor V = 5,0 – diesmal **aufrecht**. Weiter vorn im scharfen Bereich ist V kleiner (bei 27 cm etwa 2,8).`,
    zh: `实验里的塔离得非常远，它的光几乎是平行射来的。你用肉眼看它，视角很小，只有 0.03（弧度，约 1.7°）。实验室不显示这个值，它在模拟中是固定设定的。

你先把光屏放到物镜（f₁ = 40 cm）后面。像在 **40 cm** 处最清晰：平行光会聚在焦平面上，b = f₁。这个像是倒立、缩小的实像——它的高度只有 40 cm · 0.03 = 1.2 cm（算出来的，实验室不显示）。

然后拿走光屏，在物镜后面放上 f₂ = 8 cm 的目镜，眼睛紧贴在后面。移动时，在大约 46 cm 到 48 cm 之间像是清晰的。实验室同时显示放大倍数：

<table><tr><th>目镜位置</th><th>放大倍数 V</th><th>像</th></tr><tr><td>46 cm</td><td>≈ 6.2</td><td>倒立</td></tr><tr><td>48 cm</td><td>5.0</td><td>倒立</td></tr></table>

恰好在 **48 cm = f₁ + f₂** 时眼睛是放松的：中间像正好位于目镜的焦平面上，光线平行地从目镜射出。目镜稍靠近物镜（直到 46 cm）时，眼睛还能容忍略微发散的光，但那里的 V 更大。换成 f₂ = 4 cm 的目镜，大约在 44 cm 处清晰，V ≈ 10。用**凹透镜**（f = −8 cm）时，在大约 27 cm 到 32 cm 之间能看清；在 **32 cm = f₁ − |f₂|** 时实验室显示 V = 5.0——这次是**正立**的。在清晰范围的前端 V 更小（27 cm 处约为 2.8）。`,
    en: `The tower in the experiment is so far away that its light arrives practically parallel. With the naked eye you see it under a tiny angle of 0.03 (in radians, about 1.7°). The lab does not display this value; it is fixed in the simulation.

First you pushed the screen behind the objective (f₁ = 40 cm). The image was sharp at **40 cm**: parallel rays meet in the focal plane, b = f₁. The image is real, upside down and small – only 40 cm · 0.03 = 1.2 cm tall (calculated, not displayed).

Then the screen was removed and the eyepiece with f₂ = 8 cm was placed behind the objective, the eye right behind it. While moving it, the image was sharp between about 46 cm and 48 cm. The lab shows the magnification at the same time:

<table><tr><th>Eyepiece position</th><th>Magnification V</th><th>Image</th></tr><tr><td>46 cm</td><td>≈ 6.2</td><td>upside down</td></tr><tr><td>48 cm</td><td>5.0</td><td>upside down</td></tr></table>

Exactly at **48 cm = f₁ + f₂** the eye is relaxed: the intermediate image lies in the focal plane of the eyepiece, so the rays leave it parallel. Slightly closer to the objective (down to 46 cm) the eye still tolerates the slightly diverging light, but V is larger there. With the eyepiece f₂ = 4 cm it was sharp at about 44 cm and V ≈ 10. With the **diverging lens** (f = −8 cm) you found a sharp image between about 27 cm and 32 cm; at **32 cm = f₁ − |f₂|** the lab shows V = 5.0 – this time **upright**. Earlier in the sharp range V is smaller (about 2.8 at 27 cm).`
  },
  why: {
    de: `**Warum das Zwischenbild klein ist.** Das Objektiv macht aus dem fernen Turm nur ein Bild von 1,2 cm Höhe. Auf dem Schirm wirkt das nicht beeindruckend. Entscheidend ist aber der Winkel, unter dem dein Auge es später sieht.

**Warum das Okular hilft.** Das Okular wirkt wie eine Lupe. Du siehst das 1,2 cm hohe Bild aus nur 8 cm Entfernung (f₂; Auge entspannt und dicht am Okular gedacht) – unter einem Winkel von 1,2 cm / 8 cm = 0,15, also etwa 8,6°. Das Labor zeigt nur V an. Ohne Fernrohr waren es 0,03. Der Winkel ist **fünfmal** so groß: V = 0,15 / 0,03 = 5. Mit f₂ = 4 cm wäre es 1,2 cm / 4 cm = 0,3 – 10-mal so groß.

**Warum der Abstand f₁ + f₂ ist.** Das Zwischenbild liegt in der Brennebene des Objektivs. Soll das Auge entspannt bleiben, muss das Okular so stehen, dass dieses Bild auch in **seiner** Brennebene liegt. Beide Brennebenen fallen zusammen: Abstand = f₁ + f₂.

**Warum das Galileische Fernrohr aufrecht zeigt.** Die Zerstreuungslinse steht bei 32 cm – **vor** der Stelle, an der das Zwischenbild bei 40 cm entstehen würde. Die Strahlen laufen dort noch zusammen, werden von der Linse aber etwas gespreizt und verlassen sie parallel. Das umgekehrte Zwischenbild entsteht gar nicht erst, und das Bild bleibt aufrecht. Der Preis: Das Auge sieht nur durch einen kleinen Teil – Operngläser haben darum ein kleines Gesichtsfeld. Dafür ist das Rohr mit 32 cm statt 48 cm deutlich kürzer.

Ein Vergleich: Das Objektiv sammelt wie ein großer Trichter möglichst viel Licht und formt daraus ein Bild; das Okular ist die Lupe, mit der du dieses Bild genau ansiehst.`,
    zh: `**为什么中间像很小。** 物镜把远处的塔只成了一个 1.2 cm 高的像。放在光屏上看，并不起眼。但关键是你的眼睛之后看它时的视角。

**为什么目镜有用。** 目镜像放大镜一样工作。你从只有 8 cm（f₂）的距离看这个 1.2 cm 高的像（设眼睛放松且紧贴目镜）——视角是 1.2 cm / 8 cm = 0.15，约 8.6°。这些视角实验室也不显示，只显示 V。不用望远镜时只有 0.03。视角变成了 **5 倍**：V = 0.15 / 0.03 = 5。用 f₂ = 4 cm 时是 1.2 cm / 4 cm = 0.3——10 倍。

**为什么间距是 f₁ + f₂。** 中间像位于物镜的焦平面上。要让眼睛保持放松，目镜必须放在这样的位置：这个像同时也在**它自己的**焦平面上。两个焦平面重合：间距 = f₁ + f₂。

**为什么伽利略望远镜成正立的像。** 凹透镜放在 32 cm 处——**在**中间像本来要在 40 cm 处形成的位置**之前**。光线在那里还在会聚，但被凹透镜稍稍分开，平行地射出。倒立的中间像根本没有形成，所以像保持正立。代价是：眼睛只能通过很小的一部分去看——所以观剧镜的视野很小。好处是镜筒只有 32 cm，而不是 48 cm，短得多。

打个比方：物镜像一个大漏斗，尽量多地收集光并用它成像；目镜则是你用来仔细察看这个像的放大镜。`,
    en: `**Why the intermediate image is small.** The objective makes only a 1.2 cm tall image of the distant tower. On the screen that looks unimpressive. What matters is the angle under which your eye sees it later.

**Why the eyepiece helps.** The eyepiece works like a magnifier. You see the 1.2 cm tall image from only 8 cm away (f₂; eye relaxed and imagined right at the eyepiece) – under an angle of 1.2 cm / 8 cm = 0.15, about 8.6°. The lab does not display these angles either, only V. Without a telescope it was 0.03. The angle is **five times** as large: V = 0.15 / 0.03 = 5. With f₂ = 4 cm it would be 1.2 cm / 4 cm = 0.3 – 10 times as large.

**Why the distance is f₁ + f₂.** The intermediate image lies in the focal plane of the objective. For the eye to stay relaxed, the eyepiece must stand so that this image also lies in **its own** focal plane. Both focal planes coincide: distance = f₁ + f₂.

**Why the Galilean telescope shows an upright image.** The diverging lens stands at 32 cm – **before** the place where the intermediate image would form at 40 cm. The rays are still converging there, but the lens spreads them a little and they leave it parallel. The inverted intermediate image never forms, so the image stays upright. The price: the eye sees through only a small part – opera glasses therefore have a small field of view. In return the tube is much shorter, 32 cm instead of 48 cm.

A comparison: the objective is like a big funnel that collects as much light as possible and forms an image from it; the eyepiece is the magnifier with which you inspect that image.`
  },
  formula: {
    intro: {
      de: 'Die Vergrößerung eines Fernrohrs ist ein **Winkelverhältnis**: Winkel mit Fernrohr geteilt durch Winkel ohne Fernrohr. Aus dem Strahlengang folgt, dass dafür nur die beiden Brennweiten zählen.',
      zh: '望远镜的放大倍数是一个**视角之比**：用望远镜时的视角除以不用时的视角。由光路可以得出，只有两个焦距起作用。',
      en: 'The magnification of a telescope is a **ratio of angles**: the angle with the telescope divided by the angle without it. The ray paths show that only the two focal lengths matter.'
    },
    eq: 'V = f₁ / |f₂|',
    read: {
      de: 'V gleich Objektivbrennweite durch Betrag der Okularbrennweite. Linsenabstand bei entspanntem Auge: Kepler d = f₁ + f₂, Galilei d = f₁ − |f₂|.',
      zh: 'V 等于物镜焦距除以目镜焦距的绝对值。眼睛放松时的两镜间距：开普勒式 d = f₁ + f₂，伽利略式 d = f₁ − |f₂|。',
      en: 'V equals objective focal length divided by the absolute value of the eyepiece focal length. Lens distance with a relaxed eye: Kepler d = f₁ + f₂, Galileo d = f₁ − |f₂|.'
    },
    symbols: [
      ['V', { de: 'Vergrößerung (Zahl ohne Einheit): Sehwinkel mit Fernrohr durch Sehwinkel ohne Fernrohr', zh: '放大倍数（无单位）：用望远镜的视角除以不用望远镜的视角', en: 'magnification (a pure number): visual angle with the telescope divided by the angle without it' }],
      ['f₁', { de: 'Brennweite des Objektivs, in cm', zh: '物镜的焦距，单位 cm', en: 'focal length of the objective, in cm' }],
      ['f₂', { de: 'Brennweite des Okulars, in cm (beim Galileischen Fernrohr negativ, darum der Betrag)', zh: '目镜的焦距，单位 cm（伽利略式为负，所以取绝对值）', en: 'focal length of the eyepiece, in cm (negative for the Galilean one, hence the absolute value)' }],
      ['d', { de: 'Abstand der beiden Linsen bei entspanntem Auge, in cm', zh: '眼睛放松时两透镜的间距，单位 cm', en: 'distance between the two lenses with a relaxed eye, in cm' }]
    ],
    example: {
      de: `Für einen sehr fernen Gegenstand und ein entspanntes Auge gilt: Kepler mit f₁ = 40 cm und f₂ = 4 cm: V = 40 cm / 4 cm = **10**, Linsenabstand d = 40 cm + 4 cm = **44 cm** – das Labor zeigte bei etwa 44 cm scharf V ≈ 10.

Galilei mit f₁ = 40 cm und f₂ = −8 cm: V = 40 cm / 8 cm = **5**, Linsenabstand d = 40 cm − 8 cm = **32 cm**.

Wichtig: V ist ein Quotient, d eine Summe. Verwechsle die beiden nicht.`,
      zh: `对极远的物体、眼睛放松的情形：开普勒式，f₁ = 40 cm、f₂ = 4 cm：V = 40 cm / 4 cm = **10**，两镜间距 d = 40 cm + 4 cm = **44 cm**——实验室在大约 44 cm 处清晰，V ≈ 10。

伽利略式，f₁ = 40 cm、f₂ = −8 cm：V = 40 cm / 8 cm = **5**，两镜间距 d = 40 cm − 8 cm = **32 cm**。

注意：放大倍数 V 是商，间距 d 是和。不要把两者混在一起。`,
      en: `For a very distant object and a relaxed eye: Kepler with f₁ = 40 cm and f₂ = 4 cm: V = 40 cm / 4 cm = **10**, lens distance d = 40 cm + 4 cm = **44 cm** – the lab was sharp at about 44 cm with V ≈ 10.

Galileo with f₁ = 40 cm and f₂ = −8 cm: V = 40 cm / 8 cm = **5**, lens distance d = 40 cm − 8 cm = **32 cm**.

Important: V is a quotient, d is a sum. Do not mix the two up.`
    },
    deeper: {
      de: 'Woher kommt V = f₁ / f₂? Der Turm erscheint unter dem Winkel α. Das Zwischenbild hat die Höhe h = f₁ · α. Das Okular sieht dieses Bild aus dem Abstand f₂ unter dem Winkel α′ = h / f₂ = f₁ · α / f₂. Also V = α′ / α = f₁ / f₂. Das gilt für kleine Winkel (im Bogenmaß).',
      zh: 'V = f₁ / f₂ 从何而来？塔的视角为 α。中间像的高度为 h = f₁ · α。目镜在距离 f₂ 处看到这个像，视角 α′ = h / f₂ = f₁ · α / f₂。所以 V = α′ / α = f₁ / f₂。这适用于小角度（以弧度计）。',
      en: 'Where does V = f₁ / f₂ come from? The tower appears under the angle α. The intermediate image has the height h = f₁ · α. The eyepiece sees this image from the distance f₂ under the angle α′ = h / f₂ = f₁ · α / f₂. So V = α′ / α = f₁ / f₂. This holds for small angles (in radians).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Fernrohr holt den Turm näher heran.“', zh: '“望远镜把塔拉近了。”', en: '"The telescope pulls the tower closer."' },
      fix: {
        de: 'Der Turm bleibt, wo er ist. Das Fernrohr vergrößert nur den Winkel, unter dem du ihn siehst. V = 5 heißt: Der Sehwinkel ist 5-mal so groß, wie ohne Fernrohr.',
        zh: '塔还在原来的地方。望远镜只是放大了你看塔的视角。V = 5 表示：视角是不用望远镜时的 5 倍。',
        en: 'The tower stays where it is. The telescope only enlarges the angle under which you see it. V = 5 means the visual angle is 5 times as large as without the telescope.'
      }
    },
    {
      claim: { de: '„Das Objektiv macht das Bild groß, das Okular macht es nur scharf.“', zh: '“物镜把像放大，目镜只负责让像清晰。”', en: '"The objective makes the image big, the eyepiece only makes it sharp."' },
      fix: {
        de: 'Das Zwischenbild des Objektivs ist mit 1,2 cm sogar sehr klein. Erst das Okular, das als Lupe wirkt, macht daraus einen großen Sehwinkel. Je kürzer f₂, desto größer V.',
        zh: '物镜的中间像只有 1.2 cm，其实很小。是起放大镜作用的目镜才把它变成大的视角。f₂ 越短，V 越大。',
        en: 'The intermediate image of the objective is very small, only 1.2 cm. Only the eyepiece, acting as a magnifier, turns it into a large visual angle. The shorter f₂, the bigger V.'
      }
    },
    {
      claim: { de: '„Bei f₁ = 40 cm und f₂ = 8 cm ist V = 40 + 8 = 48.“', zh: '“f₁ = 40 cm、f₂ = 8 cm 时 V = 40 + 8 = 48。”', en: '"With f₁ = 40 cm and f₂ = 8 cm, V = 40 + 8 = 48."' },
      fix: {
        de: 'Die 48 cm sind der **Abstand** der Linsen, nicht die Vergrößerung. V ist ein Quotient: 40 cm / 8 cm = 5.',
        zh: '48 cm 是两透镜的**间距**，不是放大倍数。V 是商：40 cm / 8 cm = 5。',
        en: 'The 48 cm is the **distance** of the lenses, not the magnification. V is a quotient: 40 cm / 8 cm = 5.'
      }
    },
    {
      claim: { de: '„Das Bild steht auf dem Kopf, weil das Fernrohr falsch gebaut ist.“', zh: '“像是倒的，是因为望远镜做错了。”', en: '"The image is upside down because the telescope is built wrongly."' },
      fix: {
        de: 'Das ist beim Keplerschen Fernrohr normal: Das Zwischenbild des Objektivs ist umgekehrt, und das Okular dreht es nicht zurück. Das Galileische Fernrohr vermeidet es, ein Fernglas dreht das Bild mit Prismen zurück.',
        zh: '开普勒望远镜本来就是这样：物镜的中间像是倒立的，目镜不会把它转回来。伽利略望远镜避免了这一点，双筒望远镜则用棱镜把像转正。',
        en: 'This is normal for the Keplerian telescope: the intermediate image of the objective is inverted, and the eyepiece does not turn it back. The Galilean telescope avoids it; binoculars turn the image back with prisms.'
      }
    }
  ],
  life: {
    de: `**Fernglas:** Es besteht aus zwei Keplerschen Fernrohren. Zwei Prismen drehen das Bild durch [[totalreflexion]] wieder richtig herum und falten nebenbei den langen Lichtweg zusammen – darum ist das Gehäuse eines Fernglases viel kürzer als f₁ + f₂.

**Opernglas:** Ein Galileisches Fernrohr: aufrechtes Bild, kurzes Rohr, kleine Vergrößerung.

**Sternenhimmel:** Weil die Sterne keine „richtige“ Seite haben, stört das umgekehrte Bild nicht – das astronomische Fernrohr ist ein Kepler-Fernrohr. Die ganz großen Fernrohre der Astronomie benutzen meist einen Hohlspiegel statt einer Objektivlinse.

**Grenze:** Wie viel ein Fernrohr wirklich zeigt, hängt nicht nur von V ab. Dass auch bei perfekten Linsen feine Details verschwimmen, liegt daran, dass Licht eine Welle ist – das ist das Thema der nächsten Lektion „Licht als Welle: Huygens“.`,
    zh: `**双筒望远镜：** 它由两个开普勒望远镜组成。两块棱镜通过[[totalreflexion]]把像重新转正，同时把很长的光路折叠起来——所以双筒镜的外壳比 f₁ + f₂ 短得多。

**观剧镜：** 伽利略望远镜：正立的像、短镜筒、放大倍数小。

**星空：** 星星没有“正确的”方向，所以倒立的像无所谓——天文望远镜就是开普勒望远镜。最大的天文望远镜多数用凹面镜代替物镜透镜。

**极限：** 望远镜到底能看清多少，不只取决于 V。即使透镜完美，细节也会变模糊，这是因为光是一种波——这是下一课“光的波动性：惠更斯原理”的主题。`,
    en: `**Binoculars:** They consist of two Keplerian telescopes. Two prisms turn the image the right way up again by [[totalreflexion]] and fold up the long light path at the same time – so the housing of binoculars is much shorter than f₁ + f₂.

**Opera glasses:** A Galilean telescope: upright image, short tube, small magnification.

**Starry sky:** Stars have no "right" way up, so the inverted image does not matter – the astronomical telescope is a Keplerian telescope. The very large astronomical telescopes mostly use a concave mirror instead of an objective lens.

**Limit:** How much a telescope really shows does not depend on V alone. That fine details blur even with perfect lenses is because light is a wave – this is the topic of the next lesson, "Light as a wave: Huygens".`
  },
  quiz: [
    {
      q: { de: 'Keplersches Fernrohr, f₁ = 60 cm, f₂ = 5 cm, Blick auf einen sehr fernen Gegenstand, Auge entspannt. Welche Vergrößerung hat es?', zh: '开普勒望远镜，f₁ = 60 cm，f₂ = 5 cm，观察极远处的物体，眼睛放松。放大倍数是多少？', en: 'Keplerian telescope, f₁ = 60 cm, f₂ = 5 cm, looking at a very distant object with a relaxed eye. What is its magnification?' },
      options: [
        { de: '12', zh: '12', en: '12' },
        { de: '65', zh: '65', en: '65' },
        { de: '55', zh: '55', en: '55' },
        { de: '300', zh: '300', en: '300' }
      ],
      answer: 0,
      explain: { de: 'V = f₁ / f₂ = 60 cm / 5 cm = 12. Die 65 wäre die Summe (der Linsenabstand), die 55 die Differenz, die 300 das Produkt.', zh: 'V = f₁ / f₂ = 60 cm / 5 cm = 12。65 是和（即两镜间距），55 是差，300 是积。', en: 'V = f₁ / f₂ = 60 cm / 5 cm = 12. The 65 would be the sum (the lens distance), the 55 the difference, the 300 the product.' }
    },
    {
      q: { de: 'Galileisches Fernrohr mit f₁ = 30 cm und f₂ = −6 cm, Auge entspannt, sehr ferner Gegenstand. Wie groß ist der Linsenabstand?', zh: '伽利略望远镜，f₁ = 30 cm，f₂ = −6 cm，眼睛放松，观察极远的物体。两镜间距是多少？', en: 'Galilean telescope with f₁ = 30 cm and f₂ = −6 cm, relaxed eye, very distant object. How large is the lens distance?' },
      options: [
        { de: '24 cm', zh: '24 cm', en: '24 cm' },
        { de: '36 cm', zh: '36 cm', en: '36 cm' },
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '180 cm', zh: '180 cm', en: '180 cm' }
      ],
      answer: 0,
      explain: { de: 'd = f₁ − |f₂| = 30 cm − 6 cm = 24 cm. Die 36 cm wären der Abstand beim Keplerschen Fernrohr, die 5 ist die Vergrößerung V = 30 / 6.', zh: 'd = f₁ − |f₂| = 30 cm − 6 cm = 24 cm。36 cm 是开普勒望远镜的间距，5 是放大倍数 V = 30 / 6。', en: 'd = f₁ − |f₂| = 30 cm − 6 cm = 24 cm. The 36 cm would be the distance for a Keplerian telescope, the 5 is the magnification V = 30 / 6.' }
    },
    {
      q: { de: 'Ein Keplersches Fernrohr hat f₁ = 40 cm und das Okular f₂ = 8 cm (V = 5). Das Objektiv bleibt, das Okular wird getauscht; Gegenstand sehr fern, Auge entspannt. Welches gibt die doppelte Vergrößerung?', zh: '开普勒望远镜的 f₁ = 40 cm，目镜 f₂ = 8 cm（V = 5）。物镜不变，只换目镜；物体极远，眼睛放松。哪个目镜给出两倍的放大倍数？', en: 'A Keplerian telescope has f₁ = 40 cm and the eyepiece f₂ = 8 cm (V = 5). The objective stays, the eyepiece is exchanged; very distant object, relaxed eye. Which one gives twice the magnification?' },
      options: [
        { de: 'f₂ = 4 cm', zh: 'f₂ = 4 cm', en: 'f₂ = 4 cm' },
        { de: 'f₂ = 16 cm', zh: 'f₂ = 16 cm', en: 'f₂ = 16 cm' },
        { de: 'f₂ = 2 cm', zh: 'f₂ = 2 cm', en: 'f₂ = 2 cm' },
        { de: 'f₂ = 10 cm', zh: 'f₂ = 10 cm', en: 'f₂ = 10 cm' }
      ],
      answer: 0,
      explain: { de: 'Für V = 10 braucht man f₂ = 40 cm / 10 = 4 cm: Halbe Okularbrennweite, doppelte Vergrößerung. Mit 16 cm wäre V = 2,5, mit 2 cm wäre V = 20, mit 10 cm wäre V = 4.', zh: 'V = 10 需要 f₂ = 40 cm / 10 = 4 cm：目镜焦距减半，放大倍数加倍。f₂ = 16 cm 时 V = 2.5，f₂ = 2 cm 时 V = 20，f₂ = 10 cm 时 V = 4。', en: 'For V = 10 you need f₂ = 40 cm / 10 = 4 cm: half the eyepiece focal length, double the magnification. With 16 cm V would be 2.5, with 2 cm V = 20, with 10 cm V = 4.' }
    }
  ],
  ledger: [
    { v: 0.03, calc: () => 0.03, note: 'angle of the far tower (rad), FAR_ANGLE' },
    { v: 1.7, calc: () => 0.03 * 180 / Math.PI, approx: true, note: 'tower angle in degrees' },
    { v: 40, calc: () => 40, note: 'sharp image distance = f1' },
    { v: 1.2, calc: () => 40 * 0.03, note: 'intermediate image height in cm' },
    { v: 46, calc: () => 46, note: 'sharp range start for f2 = 8' },
    { v: 48, calc: () => 40 + 8, note: 'f1 + f2' },
    { v: 6.2, calc: () => { const f1 = 40, f2 = 8, d = 46, g = d - f1, b = g * f2 / (g - f2) /* negative: virtual */, dist = -b + 2 /* eye 2 cm behind */, h = 1.2 * (-b / g); return (h / dist) / 0.03; }, approx: true, note: 'V displayed at d = 46 cm (thin lens on the intermediate image, eye 2 cm behind)' },
    { v: 2.8, calc: () => { const f1 = 40, f2 = -8, d = 27, g = d - f1, b = g * f2 / (g - f2), dist = -b + 2, h = 1.2 * (b / g) /* lens before the image: virtual object */; return (h / dist) / 0.03; }, approx: true, note: 'V displayed for Galilei at d = 27 cm' },
    { v: 5, calc: () => 40 / 8, note: 'V = f1/f2' },
    { v: 44, calc: () => 40 + 4, note: 'f1 + f2, f2 = 4' },
    { v: 10, calc: () => 40 / 4, note: 'V for f2 = 4' },
    { v: 27, calc: () => 27, note: 'Galilei sharp range start' },
    { v: 32, calc: () => 40 - 8, note: 'f1 - |f2|' },
    { v: 0.15, calc: () => 1.2 / 8, note: 'angle through eyepiece f2 = 8' },
    { v: 8.6, calc: () => 0.15 * 180 / Math.PI, approx: true, note: 'that angle in degrees' },
    { v: 0.3, calc: () => 1.2 / 4, note: 'angle through eyepiece f2 = 4' },
    { v: 2.5, calc: () => 40 / 16, note: 'quiz 3: V with f2 = 16' },
    { v: 4, calc: () => 40 / 10, note: 'quiz 3: V with f2 = 10' },
    { v: 20, calc: () => 40 / 2, note: 'quiz 3: V with f2 = 2' },
    { v: 12, calc: () => 60 / 5, note: 'quiz 1' },
    { v: 65, calc: () => 60 + 5, note: 'quiz 1 sum' },
    { v: 55, calc: () => 60 - 5, note: 'quiz 1 difference' },
    { v: 300, calc: () => 60 * 5, note: 'quiz 1 product' },
    { v: 24, calc: () => 30 - 6, note: 'quiz 2' },
    { v: 36, calc: () => 30 + 6, note: 'quiz 2 Kepler distance' },
    { v: 5, calc: () => 30 / 6, note: 'quiz 2 V' },
    { v: 180, calc: () => 30 * 6, note: 'quiz 2 product' }
  ]
});
