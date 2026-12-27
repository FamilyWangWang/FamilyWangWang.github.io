/* U-C02 · Wissen: Der Sternhimmel dreht sich – die Himmelskugel / 知识：转动的星空——天球 / The turning sky – the celestial sphere */
(function () {
  const R = Math.PI / 180;
  /* altitude of a star (ra in h, dec in °) at sidereal time lst (h) and latitude lat (°) – as in the sim */
  const alt = (ra, dec, lst, lat) => Math.asin(Math.sin(dec * R) * Math.sin(lat * R) + Math.cos(dec * R) * Math.cos((lst - ra) * 15 * R) * Math.cos(lat * R)) / R;
  const POL = [2.53, 89.26];
  Lab.deep({
    id: 'U-C02',
    lead: {
      de: 'Die Sterne scheinen auf einer riesigen Kugel um uns zu sitzen, der Himmelskugel. Weil sich die Erde einmal am Tag dreht (genau: in einem Sterntag von 23 h 56 min), kreist diese Kugel scheinbar um die **Erdachse**. Ihr Drehpunkt am Himmel ist der [[himmelspol]]: Seine Höhe über dem Horizont ist gleich deiner geographischen Breite φ – und sie entscheidet, welche Sterne nie untergehen.',
      zh: '恒星看起来镶嵌在环绕我们的一个巨大球面上，这就是天球。地球每天自转一圈（准确说是一个恒星日，23 小时 56 分），所以天球看起来绕**地轴**转动。它在天空中的转动中心是[[himmelspol]]：它在地平线以上的高度等于你所在的地理纬度 φ——这也决定了哪些恒星永不落下。',
      en: 'The stars seem to sit on a huge sphere around us, the celestial sphere. Because the Earth turns once a day (exactly: one sidereal day of 23 h 56 min), this sphere seems to turn around the **Earth\'s axis**. Its centre of rotation in the sky is the [[himmelspol|celestial pole]]: its altitude above the horizon equals your geographic latitude φ – and it decides which stars never set.'
    },
    seen: {
      de: `Du standest zuerst auf **50° N** und hast nach Norden geschaut. Nach deiner Vermutung zeigt das Labor unter dem Bild eine Zeile, zum Beispiel „Polarstern in 50,6° Höhe“. Der Regler „Uhrzeit (Sternzeit)“ springt in Schritten von 1 Stunde von 0 bis 23 h. Du hast mindestens vier Zeiten eingestellt und gesehen: Der Große Wagen wandert, der Polarstern bleibt fast an derselben Stelle. Pro Stunde dreht sich der Himmel um 360° / 24 = 15° (Näherung: genau sind es 360° in einem Sterntag); der Große Wagen kreist gegen den Uhrzeigersinn.

So veränderte sich die Höhe des Polarsterns (die Zeile im Labor):

<table><tr><th>Ort</th><th>0 h</th><th>6 h</th><th>12 h</th><th>18 h</th></tr><tr><td>50° N</td><td>50,6°</td><td>50,5°</td><td>49,4°</td><td>49,5°</td></tr><tr><td>90° N</td><td>89,3°</td><td>89,3°</td><td>89,3°</td><td>89,3°</td></tr></table>

In 50° N liegt er also immer bei etwa 50°, und die kleinen Abweichungen kommen daher, dass er 0,7° vom Himmelspol entfernt ist und selbst einen winzigen Kreis zieht. Am Nordpol steht er fast im Zenit, am Äquator bei etwa 0°, also am Horizont.

Dann hast du die **Sternspuren** eingeschaltet: Jeder Stern zeichnet in einem Tag einen Kreis um den Himmelspol. In 50° N blieben Großer Wagen und Kassiopeia ganz über dem Horizont, die Kreise des Orion tauchten darunter. Das Labor nannte als zirkumpolar: „Großer Wagen, Kassiopeia“. Bei **90° N** lief jeder sichtbare Stern auf gleicher Höhe parallel zum Horizont (der Große Wagen immer zwischen etwa 49° und 62°). Am **Äquator** (0°) stand bei „zirkumpolar“ nur „keines“.`,
      zh: `你先站在**北纬 50°**，面朝北方。在你作出猜测之后，图下面会显示一行文字，例如“北极星高度 50.6°”。“时间（恒星时）”滑块以 1 小时为步长，从 0 调到 23 h。你至少调了四个时间，看到：北斗七星在移动，北极星几乎停在原处。天空每小时转 360° / 24 = 15°（近似值：准确说是一个恒星日转 360°）；北斗七星逆时针转动。

北极星的高度（实验室中的那一行）是这样变化的：

<table><tr><th>地点</th><th>0 h</th><th>6 h</th><th>12 h</th><th>18 h</th></tr><tr><td>北纬 50°</td><td>50.6°</td><td>50.5°</td><td>49.4°</td><td>49.5°</td></tr><tr><td>北纬 90°</td><td>89.3°</td><td>89.3°</td><td>89.3°</td><td>89.3°</td></tr></table>

所以在北纬 50° 处它总在 50° 左右；小小的偏差来自于它离天极有 0.7°，自己也画一个很小的圆。在北极它几乎在天顶，在赤道约为 0°，也就是在地平线上。

接着你打开了**星迹**：每颗星在一天内绕天极画出一个圆。在北纬 50° 处，北斗七星和仙后座始终在地平线以上，猎户座的圆则沉到地平线以下。实验室在“拱极”一栏写的是“北斗七星、仙后座”。在**北纬 90°** 处，每颗可见的星都在同一高度平行于地平线转圈（北斗七星始终在约 49° 到 62° 之间）。在**赤道**（0°）上，“拱极”一栏只写着“无”。`,
      en: `You first stood at **50° N** and looked north. After your prediction the lab shows a line below the picture, such as "Polaris at altitude 50.6°". The "Time (sidereal time)" slider jumps in steps of 1 hour from 0 to 23 h. You set at least four times and saw: the Big Dipper moves, the Pole Star stays almost in the same place. The sky turns 360° / 24 = 15° per hour (an approximation: exactly, 360° per sidereal day); the Big Dipper circles anticlockwise.

This is how the altitude of the Pole Star changed (the line in the lab):

<table><tr><th>Place</th><th>0 h</th><th>6 h</th><th>12 h</th><th>18 h</th></tr><tr><td>50° N</td><td>50.6°</td><td>50.5°</td><td>49.4°</td><td>49.5°</td></tr><tr><td>90° N</td><td>89.3°</td><td>89.3°</td><td>89.3°</td><td>89.3°</td></tr></table>

At 50° N it is always at about 50°; the small differences arise because it is 0.7° away from the celestial pole and draws a tiny circle itself. At the North Pole it stands almost at the zenith, at the equator at about 0°, i.e. on the horizon.

Then you switched on the **star trails**: each star draws a circle around the celestial pole in one day. At 50° N the Big Dipper and Cassiopeia stayed entirely above the horizon, while Orion\'s circles dipped below it. The lab listed as circumpolar: "Big Dipper, Cassiopeia". At **90° N** every visible star ran at constant altitude parallel to the horizon (the Big Dipper always between about 49° and 62°). At the **equator** (0°) the "circumpolar" entry said only "none".`
    },
    why: {
      de: `Stell dir vor, du stehst in der Mitte einer riesigen, durchsichtigen Kugel, an deren Innenseite die Sterne kleben. Wie weit sie wirklich entfernt sind, siehst du nicht, nur ihre **Richtung**. Darum genügt die Kugel als Modell, um zu beschreiben, wo ein Stern steht.

Die Erde dreht sich einmal um ihre Achse, und du drehst dich mit. Es fühlt sich an wie im Karussell: Nicht du scheinst dich zu drehen, sondern die Umgebung, und zwar in die Gegenrichtung. Deshalb dreht sich der Himmel von Osten über Süden nach Westen. Verlängerst du die Erdachse nach Norden, trifft sie die Himmelskugel im **Himmelspol**, nahe beim Polarstern. Um diesen Punkt ziehen alle Sterne ihre Kreise. Der Himmelsäquator liegt genau über dem Erdäquator.

**Warum ist die Polhöhe gleich der Breite?** Am Nordpol zeigt die Erdachse senkrecht nach oben, der Pol steht im Zenit (90°). Am Äquator liegt die Achse waagerecht, der Pol steht am Horizont (0°). Dazwischen wächst die Höhe gleichmäßig: In 50° N steht der Pol 50° über dem Horizont.

**Warum sind manche Sterne zirkumpolar?** Ein Stern hat zum Himmelspol einen festen Winkelabstand (90° − δ) und zieht darum einen Kreis mit genau diesem Radius. Der Kreis bleibt ganz über dem Horizont, wenn sein Radius kleiner ist als die Polhöhe φ. Das ist die Bedingung in der Formel unten. Am Nordpol ist der Himmelsäquator der Horizont: Alle Sterne mit δ > 0 sind sichtbar und kreisen auf gleicher Höhe. Am Äquator geht der Pol am Horizont durch, dort geht jeder Stern auf und unter und ist 12 Stunden zu sehen.

Das Drehen ist nur **scheinbar**: Es dreht sich die Erde.`,
      zh: `想象你站在一个巨大的透明球的中心，恒星贴在球的内侧。你看不出它们到底有多远，只看得出**方向**。所以用这个球作模型，就足以描述一颗星在哪里。

地球绕自己的轴转一圈，你也跟着转。就像坐旋转木马：看起来转动的不是你，而是周围的景物，而且方向相反。所以天空从东经南向西转动。把地轴向北延长，它就在**天极**处与天球相交，天极靠近北极星。所有恒星都绕这个点画圆。天赤道正好在地球赤道的上空。

**为什么天极高度等于纬度？** 在北极，地轴竖直向上，天极在天顶（90°）。在赤道，地轴是水平的，天极在地平线上（0°）。在两者之间，高度均匀增加：在北纬 50° 处，天极在地平线以上 50°。

**为什么有些恒星是拱极星？** 一颗星到天极的角距离是固定的（90° − δ），所以它画出的圆半径正好是这个值。如果这个半径小于天极高度 φ，圆就完全在地平线以上。这就是下面公式里的条件。在北极，天赤道就是地平线：所有 δ > 0 的恒星都看得见，并在同一高度上转圈。在赤道，天极恰好在地平线上，每颗恒星都有升有落，每次可见 12 小时。

这种转动只是**视**转动：真正转动的是地球。`,
      en: `Imagine standing at the centre of a huge transparent sphere with the stars stuck to its inside. You cannot see how far away they really are, only their **direction**. That is why the sphere is enough as a model to say where a star is.

The Earth turns once around its axis, and you turn with it. It feels like a merry-go-round: it is not you who seems to turn but the surroundings, in the opposite direction. That is why the sky turns from east via south to west. Extend the Earth\'s axis northwards and it meets the celestial sphere at the **celestial pole**, near the Pole Star. All stars draw circles around this point. The celestial equator lies exactly above the Earth\'s equator.

**Why is the altitude of the pole equal to the latitude?** At the North Pole the Earth\'s axis points straight up, so the pole is at the zenith (90°). At the equator the axis is horizontal, so the pole is on the horizon (0°). In between the altitude grows evenly: at 50° N the pole stands 50° above the horizon.

**Why are some stars circumpolar?** A star has a fixed angular distance from the pole (90° − δ) and so draws a circle of exactly that radius. The circle stays entirely above the horizon if its radius is smaller than the altitude φ of the pole. That is the condition in the formula below. At the North Pole the celestial equator is the horizon: all stars with δ > 0 are visible and circle at constant altitude. At the equator the pole is on the horizon, every star rises and sets and is visible for 12 hours.

This turning is only **apparent**: in reality the Earth turns.`
    },
    formula: {
      intro: {
        de: 'Zwei Regeln reichen: Die Höhe des Himmelspols ist gleich der Breite, und ein Stern ist zirkumpolar, wenn sein Abstand zum Pol kleiner ist als diese Höhe. Dabei ist die Deklination δ sein Winkelabstand vom Himmelsäquator (nördlich positiv); die Regel gilt für Beobachter auf der Nordhalbkugel (φ ≥ 0°).',
        zh: '两条规则就够了：天极的高度等于纬度；如果一颗星到天极的距离小于这个高度，它就是拱极星。其中赤纬 δ 是它到天赤道的角距离（北为正）；该规则适用于北半球的观察者（φ ≥ 0°）。',
        en: 'Two rules are enough: the altitude of the celestial pole equals the latitude, and a star is circumpolar if its distance from the pole is smaller than that altitude. Here the declination δ is its angular distance from the celestial equator (north positive); the rule holds for observers in the northern hemisphere (φ ≥ 0°).'
      },
      eq: 'Polhöhe = φ ;  zirkumpolar, wenn δ > 90° − φ',
      read: {
        de: 'Polhöhe gleich Breite phi. Zirkumpolar, wenn die Deklination größer ist als 90 Grad minus phi.',
        zh: '天极高度等于纬度 φ。当赤纬大于 90° 减去 φ 时，该星是拱极星。',
        en: 'altitude of the pole equals latitude phi. Circumpolar if the declination is greater than 90 degrees minus phi.'
      },
      symbols: [
        ['φ', { de: 'geographische Breite des Beobachters in Grad (°), nördlich positiv', zh: '观察者的地理纬度，单位度（°），北为正', en: 'geographic latitude of the observer in degrees (°), north positive' }],
        ['δ', { de: 'Deklination des Sterns in Grad (°): Abstand vom Himmelsäquator', zh: '恒星的赤纬，单位度（°）：到天赤道的角距离', en: 'declination of the star in degrees (°): distance from the celestial equator' }],
        ['90° − δ', { de: 'Abstand des Sterns zum Himmelspol (Radius seines Kreises)', zh: '恒星到天极的角距离（它所画圆的半径）', en: 'distance of the star from the celestial pole (radius of its circle)' }]
      ],
      example: {
        de: `**50° N:** Grenze 90° − 50° = **40°**. Der Stern des Großen Wagens mit der kleinsten Deklination hat δ = 49,3°, die Kassiopeia mindestens δ = 56,5°: beides größer als 40°, also zirkumpolar. Orion hat höchstens δ = 7,4°, liegt weit darunter und geht auf und unter.

Wie tief sinkt er? Er ist 90° − 49,3° = 40,7° vom Pol entfernt. Der Pol steht 50° hoch, am tiefsten Punkt ist der Stern also 50° − 40,7° = **9,3°** über dem Horizont, noch gerade sichtbar.

**Am Nordpol:** φ = 90°, Grenze 90° − 90° = 0°. Jeder Stern mit δ > 0° ist zirkumpolar. Am Äquator: Grenze 90°, die kein Stern übertrifft.`,
        zh: `**北纬 50°：** 界限为 90° − 50° = **40°**。北斗七星中赤纬最小的那颗 δ = 49.3°，仙后座至少 δ = 56.5°：都大于 40°，所以是拱极星。猎户座最大 δ = 7.4°，远低于此，有升有落。

它最低能落到多低？它到天极的距离是 90° − 49.3° = 40.7°。天极高 50°，所以这颗星在最低点离地平线 50° − 40.7° = **9.3°**，刚好还看得见。

**在北极：** φ = 90°，界限为 90° − 90° = 0°。每颗 δ > 0° 的恒星都是拱极星。在赤道：界限是 90°，没有星能超过。`,
        en: `**50° N:** the limit is 90° − 50° = **40°**. The Big Dipper star with the smallest declination has δ = 49.3°, Cassiopeia at least δ = 56.5°: both are greater than 40°, so circumpolar. Orion has at most δ = 7.4°, far below, and rises and sets.

How low does it sink? It is 90° − 49.3° = 40.7° from the pole. The pole stands 50° high, so at its lowest point the star is 50° − 40.7° = **9.3°** above the horizon, just still visible.

**At the North Pole:** φ = 90°, the limit is 90° − 90° = 0°. Every star with δ > 0° is circumpolar. At the equator: the limit is 90°, which no star exceeds.`
      }
    },
    mistakes: [
      {
        claim: { de: '„Die Sterne bewegen sich wirklich um die Erde.“', zh: '“恒星真的在绕着地球转。”', en: '"The stars really move around the Earth."' },
        fix: {
          de: 'Die Bewegung ist scheinbar. Die Erde dreht sich in 24 Stunden einmal um ihre Achse, darum scheint sich der ganze Himmel in der Gegenrichtung zu drehen. Die Sterne selbst sind unterschiedlich weit weg und gar nicht an eine Kugel gebunden.',
          zh: '这是视运动。地球 24 小时绕轴转一圈，所以整个天空看起来朝相反方向转。恒星本身远近各不相同，并不是固定在某个球面上。',
          en: 'The motion is only apparent. The Earth turns once around its axis in 24 hours, so the whole sky seems to turn the other way. The stars themselves are at very different distances and are not fixed to any sphere.'
        }
      },
      {
        claim: { de: '„Der Polarstern steht überall auf der Erde gleich hoch.“', zh: '“北极星在地球上哪里看都一样高。”', en: '"The Pole Star is equally high everywhere on Earth."' },
        fix: {
          de: 'Seine Höhe ist gleich der Breite: 50° in 50° N, fast 90° am Nordpol, etwa 0° am Äquator. Weiter südlich als etwa 1° S liegt er unter dem Horizont und ist nicht zu sehen.',
          zh: '它的高度等于纬度：北纬 50° 处是 50°，北极附近接近 90°，赤道约 0°。在比约 1° S 更靠南的地方，它在地平线以下，看不到。',
          en: 'Its altitude equals the latitude: 50° at 50° N, almost 90° at the North Pole, about 0° at the equator. South of about 1° S it lies below the horizon and cannot be seen.'
        }
      },
      {
        claim: { de: '„Der Polarstern ist der hellste Stern am Himmel.“', zh: '“北极星是天空中最亮的星。”', en: '"The Pole Star is the brightest star in the sky."' },
        fix: {
          de: 'Er ist nur mittelhell. Er fällt auf, weil er fast still steht, nicht weil er so hell ist. Du findest ihn, indem du den Großen Wagen oder die Kassiopeia als Wegweiser nimmst.',
          zh: '它只是中等亮度。它引人注目，是因为几乎不动，而不是因为特别亮。你可以借助北斗七星或仙后座找到它。',
          en: 'It is only moderately bright. It stands out because it hardly moves, not because it is so bright. You find it using the Big Dipper or Cassiopeia as signposts.'
        }
      },
      {
        claim: { de: '„Ein Stern, der in Deutschland zirkumpolar ist, ist es am Äquator auch.“', zh: '“一颗星在德国是拱极星，那么在赤道也是拱极星。”', en: '"A star that is circumpolar in Germany is also circumpolar at the equator."' },
        fix: {
          de: 'Ob ein Stern zirkumpolar ist, hängt von der Breite ab: δ > 90° − φ. Am Äquator ist die Grenze 90°, also ist dort kein Stern zirkumpolar, auch der Große Wagen nicht.',
          zh: '一颗星是否拱极取决于纬度：δ > 90° − φ。在赤道界限是 90°，所以那里没有拱极星，北斗七星也不是。',
          en: 'Whether a star is circumpolar depends on the latitude: δ > 90° − φ. At the equator the limit is 90°, so no star is circumpolar there, not even the Big Dipper.'
        }
      }
    ],
    life: {
      de: `**Navigation:** Seefahrer haben auf der Nordhalbkugel den Polarstern gepeilt: Er zeigt Norden, und sein Winkel über dem Horizont gibt die Breite. Wer den Polarstern 35° hoch sieht, steht bei 35° N.

**Fotografie:** Wer eine Kamera lange belichtet auf den Himmel richtet, bekommt Kreisbögen um den Himmelspol – genau wie die Sternspuren im Labor.

**Reisen:** Wer von Europa nach Süden reist, sieht den Polarstern immer tiefer sinken, bis er am Äquator am Horizont steht und dahinter verschwindet. Dafür werden neue Sterne des Südhimmels sichtbar.

Im nächsten Experiment (**Sternbilder sind räumlich**) siehst du, dass die Sterne eines Sternbilds in Wirklichkeit ganz unterschiedlich weit entfernt sind – die Himmelskugel ist nur ein Bild, kein wirklicher Körper.`,
      zh: `**导航：** 北半球的航海者用北极星定位：它指示北方，它在地平线以上的角度就是纬度。看到北极星高 35°，就是站在北纬 35°。

**摄影：** 对着天空长时间曝光，会得到绕天极的圆弧——和实验室里的星迹一模一样。

**旅行：** 从欧洲往南走，北极星会越来越低，到赤道时正好在地平线上，再往南就看不见了。不过南天的新星星会出现。

在下一个实验（**星座其实是立体的**）里，你会看到同一星座的恒星其实远近差别很大——天球只是一个图像，并不是真正的物体。`,
      en: `**Navigation:** sailors in the northern hemisphere sighted the Pole Star: it shows north, and its angle above the horizon gives the latitude. If you see the Pole Star 35° high, you are at 35° N.

**Photography:** point a camera at the sky with a long exposure and you get arcs around the celestial pole – just like the star trails in the lab.

**Travelling:** if you travel south from Europe, the Pole Star sinks lower and lower until it stands on the horizon at the equator and disappears beyond it. In return, new stars of the southern sky become visible.

In the next experiment (**Constellations are three-dimensional**) you will see that the stars of a constellation are actually at very different distances – the celestial sphere is only a picture, not a real object.`
    },
    quiz: [
      {
        q: { de: 'Ein Seemann in der nördlichen Hemisphäre misst den Polarstern 35° über dem Horizont. Auf welcher Breite ist er?', zh: '北半球的一名水手测得北极星在地平线以上 35°。他在哪个纬度？', en: 'A sailor in the northern hemisphere measures the Pole Star 35° above the horizon. At what latitude is he?' },
        options: [
          { de: '35° N', zh: '北纬 35°', en: '35° N' },
          { de: '55° N', zh: '北纬 55°', en: '55° N' },
          { de: '90° N', zh: '北纬 90°', en: '90° N' },
          { de: '0° (Äquator)', zh: '0°（赤道）', en: '0° (equator)' }
        ],
        answer: 0,
        explain: { de: 'Polhöhe = geographische Breite, also φ = 35° N. 55° N käme heraus, wenn man 90° − 35° rechnete.', zh: '天极高度 = 地理纬度，所以 φ = 北纬 35°。算成 90° − 35° 才会得到北纬 55°。', en: 'Altitude of the pole = geographic latitude, so φ = 35° N. 55° N would come from calculating 90° − 35°.' }
      },
      {
        q: { de: 'Ein Stern hat die Deklination δ = 40°. In Berlin (φ = 52,5° N) ist er …', zh: '一颗恒星的赤纬 δ = 40°。在柏林（北纬 52.5°）它……', en: 'A star has declination δ = 40°. In Berlin (φ = 52.5° N) it is …' },
        options: [
          { de: 'nicht zirkumpolar, er geht auf und unter', zh: '不是拱极星，它有升有落', en: 'not circumpolar, it rises and sets' },
          { de: 'zirkumpolar, denn 40° > 90° − 52,5° = 37,5°', zh: '是拱极星，因为 40° > 90° − 52.5° = 37.5°', en: 'circumpolar, since 40° > 90° − 52.5° = 37.5°' },
          { de: 'nur im Sommer zirkumpolar', zh: '只在夏天是拱极星', en: 'circumpolar only in summer' }
        ],
        answer: 1,
        explain: { de: 'Die Grenze liegt bei 90° − 52,5° = 37,5°. Weil 40° größer ist, bleibt sein Kreis ganz über dem Horizont. Die Jahreszeit spielt keine Rolle.', zh: '界限是 90° − 52.5° = 37.5°。40° 比它大，所以它的圆完全在地平线以上。季节没有影响。', en: 'The limit is 90° − 52.5° = 37.5°. Since 40° is larger, its circle stays entirely above the horizon. The season does not matter.' }
      },
      {
        q: { de: 'Am Nordpol hat ein Stern die Deklination δ = 60°. Wie hoch steht er über dem Horizont?', zh: '在北极，一颗星的赤纬 δ = 60°。它在地平线以上多高？', en: 'At the North Pole a star has declination δ = 60°. How high is it above the horizon?' },
        options: [
          { de: 'Immer 60°', zh: '始终 60°', en: 'Always 60°' },
          { de: 'Immer 30°', zh: '始终 30°', en: 'Always 30°' },
          { de: 'Erst 0°, dann bis 60° und wieder zurück', zh: '先 0°，然后升到 60°，再降回来', en: 'First 0°, then up to 60° and back' }
        ],
        answer: 0,
        explain: { de: 'Am Nordpol ist der Himmelsäquator der Horizont, die Höhe eines Sterns ist gleich seiner Deklination und ändert sich im Lauf des Tages nicht. 30° wäre der Abstand zum Pol (90° − 60°).', zh: '在北极，天赤道就是地平线，恒星的高度等于它的赤纬，一天中不变。30° 是它到天极的距离（90° − 60°）。', en: 'At the North Pole the celestial equator is the horizon, a star\'s altitude equals its declination and does not change during the day. 30° would be the distance from the pole (90° − 60°).' }
      }
    ],
    ledger: [
      { v: 15, calc: () => 360 / 24, note: 'sky turns 15° per hour' },
      { v: 50.6, calc: () => alt(POL[0], POL[1], 0, 50), note: 'Polaris altitude 50° N, 0 h' },
      { v: 50.5, calc: () => alt(POL[0], POL[1], 6, 50), note: 'Polaris altitude 50° N, 6 h' },
      { v: 49.4, calc: () => alt(POL[0], POL[1], 12, 50), note: 'Polaris altitude 50° N, 12 h' },
      { v: 49.5, calc: () => alt(POL[0], POL[1], 18, 50), note: 'Polaris altitude 50° N, 18 h' },
      { v: 89.3, calc: () => alt(POL[0], POL[1], 0, 90), note: 'Polaris altitude 90° N' },
      { v: 0.7, calc: () => 90 - POL[1], note: 'Polaris distance from pole (≈)', approx: true },
      { v: 49, calc: () => alt(13.79, 49.31, 0, 90), note: 'lowest Big Dipper star at 90° N (≈)', approx: true },
      { v: 62, calc: () => alt(11.06, 61.75, 0, 90), note: 'highest Big Dipper star at 90° N (≈)', approx: true },
      { v: 40, calc: () => 90 - 50, note: 'circumpolar limit at 50° N' },
      { v: 49.3, calc: () => 49.31, note: 'min δ Big Dipper' },
      { v: 56.5, calc: () => 56.54, note: 'min δ Cassiopeia' },
      { v: 7.4, calc: () => 7.41, note: 'max δ Orion' },
      { v: 40.7, calc: () => 90 - 49.31, note: 'distance of lowest Big Dipper star from pole' },
      { v: 9.3, calc: () => 50 - (90 - 49.31), note: 'lowest altitude of that star at 50° N' },
      { v: 0, calc: () => 90 - 90, note: 'limit at North Pole' },
      { v: 37.5, calc: () => 90 - 52.5, note: 'limit in Berlin' },
      { v: 55, calc: () => 90 - 35, note: 'quiz 1 wrong option' },
      { v: 30, calc: () => 90 - 60, note: 'quiz 3 wrong option' }
    ]
  });
})();
