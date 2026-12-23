/* U-D09 · Wissen: Das Analemma: die Acht der Sonne / 日行迹 / The analemma */
/* same model as sun() in sims/himmel3d.js (mode 'ana') */
const R = Math.PI / 180, CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
function simSun(mo, ecc, tilt) {
  const Nd = CUM[mo - 1] + 21, B = 2 * Math.PI * (Nd - 81) / 364;
  const eo = tilt ? 9.87 * Math.sin(2 * B) : 0, ee = ecc ? -7.53 * Math.cos(B) - 1.5 * Math.sin(B) : 0, eot = eo + ee;
  const dec = tilt ? 23.44 * Math.sin(2 * Math.PI * (Nd - 81) / 365) : 0, H = 0.25 * eot * R, d = dec * R, f = 50 * R;
  const east = -Math.cos(d) * Math.sin(H), north = Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(H) * Math.sin(f), up = Math.sin(d) * Math.sin(f) + Math.cos(d) * Math.cos(H) * Math.cos(f);
  return { eot, eo, ee, dec, B: B / R, h: Math.asin(up) / R, az: Math.atan2(-east, -north) / R };
}
const simEoT = n => { const B = 2 * Math.PI * (n - 81) / 364; return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B); };
Lab.deep({
  id: 'U-D09',
  lead: {
    de: 'Fotografiert man die Sonne ein Jahr lang immer zur gleichen mittleren Ortszeit, liegen ihre Bilder auf einer schlanken, schiefen Acht, dem [[analemma|Analemma]]. Ihre Höhe verrät die Neigung der Erdachse, ihre Breite zeigt, dass eine **Sonnenuhr** nicht gleichmäßig läuft.',
    zh: '一年中总在同一地方平时拍摄太阳，它的影像会排成一个细长、略歪的“八”字，即[[analemma]]。这个“八”字的高度反映地轴的倾斜，它的宽度说明**日晷**走得并不均匀。',
    en: 'If you photograph the Sun for a year always at the same mean local time, its images lie on a slim, lopsided figure eight, the [[analemma]]. Its height reveals the tilt of the Earth\'s axis, its width shows that a **sundial** does not run evenly.'
  },
  seen: {
    de: `Du hast auf 50° nördlicher Breite gestanden und die Sonne an jedem 21. um 12:00 Uhr mittlerer Ortszeit gesehen. **Mittlere Ortszeit** zeigt eine Uhr, die völlig gleichmäßig läuft und auf deinen Längengrad gestellt ist.

Mit dem Regler „Monat“ hast du die Sonne entlang der Acht verschoben. Die Anzeige nennt die **Deklination** (den Winkel der Sonne über oder unter dem Himmelsäquator), die [[zeitgleichung|Zeitgleichung]], die Höhe und die Abweichung von Süden:

<table><tr><th>Datum</th><th>Deklination</th><th>Zeitgleichung</th><th>Höhe</th><th>Richtung</th></tr><tr><td>21. Februar</td><td>−11,2°</td><td>−14,2 min</td><td>28,7°</td><td>4° östlich von Süd</td></tr><tr><td>21. Juni</td><td>+23,4°</td><td>−1,5 min</td><td>63,4°</td><td>0,8° östlich von Süd</td></tr><tr><td>21. Oktober</td><td>−11,7°</td><td>+15,9 min</td><td>28,2°</td><td>4,4° westlich von Süd</td></tr><tr><td>21. Dezember</td><td>−23,4°</td><td>+1 min</td><td>16,6°</td><td>0,2° westlich von Süd</td></tr></table>

Dann hast du „Erdbahn elliptisch“ ausgeschaltet: Es blieb eine symmetrische Acht. Danach war die Ellipse wieder an und „Erdachse geneigt“ aus: Die Sonne stand immer etwa 40° hoch, und aus der Acht wurde eine kurze waagerechte Linie. Im Diagramm der Zeitgleichung zeigen, solange beide Schalter an sind, die gestrichelten Kurven die beiden Anteile: violett die Achsneigung, grün die Ellipse. Die blaue Kurve ist ihre Summe, der rote Punkt markiert den gewählten Monat.`,
    zh: `你站在北纬 50°，在每月 21 日的地方平时 12:00 观察太阳。**地方平时**是一只走时完全均匀、按你所在经度校准的钟所显示的时间。

用“月份”滑块，你让太阳沿着“八”字移动。读数给出**赤纬**（太阳在天赤道以上或以下的角度）、[[zeitgleichung]]、高度和偏离正南的角度：

<table><tr><th>日期</th><th>赤纬</th><th>时差</th><th>高度</th><th>方向</th></tr><tr><td>2 月 21 日</td><td>−11.2°</td><td>−14.2 min</td><td>28.7°</td><td>南偏东 4°</td></tr><tr><td>6 月 21 日</td><td>+23.4°</td><td>−1.5 min</td><td>63.4°</td><td>南偏东 0.8°</td></tr><tr><td>10 月 21 日</td><td>−11.7°</td><td>+15.9 min</td><td>28.2°</td><td>南偏西 4.4°</td></tr><tr><td>12 月 21 日</td><td>−23.4°</td><td>+1 min</td><td>16.6°</td><td>南偏西 0.2°</td></tr></table>

然后你关掉“地球轨道为椭圆”：剩下一个对称的“八”字。接着重新打开椭圆、关掉“地轴倾斜”：太阳始终大约 40° 高，“八”字变成一条短短的水平线。在时差图上，当两个开关都打开时，两条虚线表示两个分量：紫色是地轴倾斜，绿色是椭圆轨道。蓝色曲线是两者之和，红点标出所选的月份。`,
    en: `You stood at 50° north and saw the Sun on every 21st at 12:00 mean local time. **Mean local time** is shown by a clock that runs perfectly evenly and is set to your own longitude.

With the "Month" slider you moved the Sun along the figure eight. The readout gives the **declination** (the angle of the Sun above or below the celestial equator), the [[zeitgleichung|equation of time]], the altitude and the deviation from south:

<table><tr><th>Date</th><th>Declination</th><th>Equation of time</th><th>Altitude</th><th>Direction</th></tr><tr><td>February 21</td><td>−11.2°</td><td>−14.2 min</td><td>28.7°</td><td>4° east of south</td></tr><tr><td>June 21</td><td>+23.4°</td><td>−1.5 min</td><td>63.4°</td><td>0.8° east of south</td></tr><tr><td>October 21</td><td>−11.7°</td><td>+15.9 min</td><td>28.2°</td><td>4.4° west of south</td></tr><tr><td>December 21</td><td>−23.4°</td><td>+1 min</td><td>16.6°</td><td>0.2° west of south</td></tr></table>

Then you switched off "Elliptical orbit of the Earth": a symmetric figure eight remained. After that the ellipse was on again and "Earth's axis tilted" off: the Sun was always about 40° high, and the figure eight became a short horizontal line. In the diagram of the equation of time, while both switches are on, the dashed curves show the two parts: purple for the axial tilt, green for the ellipse. The blue curve is their sum, the red dot marks the chosen month.`
  },
  why: {
    de: `Die Erde dreht sich gleichmäßig. Gleichzeitig läuft sie um die Sonne, deshalb scheint die Sonne vor den Sternen täglich rund 1° nach Osten zu wandern. Um dieses Stück muss sich die Erde **zusätzlich** drehen, bis die Sonne wieder im Süden steht. Ist der Schritt nach Osten größer als im Mittel, kommt die Sonne verspätet an, die Sonnenuhr verliert Zeit. Ist er kleiner, gewinnt sie Zeit. Diese kleinen Unterschiede summieren sich über Wochen zu Minuten.

**Ursache 1: die Ellipse.** Im Januar ist die Erde der Sonne am nächsten und läuft am schnellsten, im Juli ist es umgekehrt. Der tägliche Schritt der Sonne ist deshalb im Januar größer als im Juli. Dieser Anteil wiederholt sich einmal im Jahr.

**Ursache 2: die Achsneigung.** Für die Uhrzeit zählt nur der Schritt **parallel zum Himmelsäquator**. Die Sonne wandert aber auf der **Ekliptik**, der scheinbaren Jahresbahn der Sonne, die um 23,4° dagegen geneigt ist. Im März und September läuft sie schräg zum Äquator: Ein Teil des Schritts geht nach Norden oder Süden und fehlt nach Osten. Im Juni und Dezember läuft sie parallel zum Äquator, und zwar dort, wo die Stundenkreise enger beisammen liegen: Derselbe Schritt überstreicht einen größeren Winkel. Dieser Anteil wiederholt sich zweimal im Jahr.

Ein Vergleich: Du gehst jeden Tag gleich lange Schritte. Gehst du schräg zur Zielrichtung, kommst du in dieser Richtung weniger voran.

**Die Acht** entsteht, weil beides zusammenkommt: Die Höhe geht einmal im Jahr auf und ab, der Anteil der Neigung pendelt zweimal hin und her. Die Ellipse macht die beiden Schlaufen ungleich. Gäbe es keine der beiden Ursachen, lägen alle Sonnenbilder in einem einzigen Punkt. Dann wäre jede richtig aufgestellte Sonnenuhr zugleich eine gleichmäßige Uhr für ihren Ort.

**Modell und Wirklichkeit:** Das Labor rechnet mit Näherungsformeln. Die Werte weichen ein wenig von den astronomischen Jahrbüchern ab. Die Sonnenbilder sind stark vergrößert gezeichnet.`,
    zh: `地球自转是均匀的。同时它又绕太阳公转，所以太阳在恒星背景上好像每天向东移动约 1°。地球必须**多转**这一段，太阳才重新到达正南。如果向东的这一步比平均值大，太阳就到得晚，日晷就落后；如果比平均值小，日晷就赶前。这些微小的差别经过几个星期累积成几分钟。

**原因 1：椭圆轨道。** 一月地球离太阳最近、运行最快，七月则相反。因此太阳每天的步子在一月比七月大。这个分量一年重复一次。

**原因 2：地轴倾斜。** 对时间来说，只有**平行于天赤道**的那一步起作用。可是太阳沿着**黄道**（它一年中的视路径）运行，黄道相对天赤道倾斜 23.4°。三月和九月，太阳斜着穿过赤道：步子的一部分朝北或朝南，向东的部分就少了。六月和十二月，太阳的运动平行于赤道，而且所在位置的时圈靠得更近：同样的一步跨过更大的角度。这个分量一年重复两次。

打个比方：你每天迈同样长的步子。如果斜着走向目标方向，你在那个方向上前进得就少。

**“八”字**的出现是两者合在一起的结果：高度一年上下一次，而倾斜造成的分量左右摆动两次。椭圆轨道让两个圈变得不一样大。如果两个原因都不存在，所有太阳影像就会落在同一个点上。那时每只摆放正确的日晷同时也是本地的一只均匀走时的钟。

**模型与现实：** 实验室使用近似公式，数值与天文年历略有出入。画面中的太阳影像被大大放大了。`,
    en: `The Earth rotates evenly. At the same time it orbits the Sun, so the Sun seems to move about 1° eastwards against the stars every day. The Earth has to turn this bit **extra** until the Sun is in the south again. If the step to the east is larger than average, the Sun arrives late and the sundial loses time. If it is smaller, the sundial gains time. These small differences add up over weeks to minutes.

**Cause 1: the ellipse.** In January the Earth is closest to the Sun and moves fastest, in July it is the other way round. So the Sun's daily step is larger in January than in July. This part repeats once a year.

**Cause 2: the axial tilt.** For the time of day only the step **parallel to the celestial equator** counts. But the Sun moves along the **ecliptic**, its apparent yearly path, which is tilted by 23.4° against it. In March and September it crosses the equator at an angle: part of the step goes north or south and is missing towards the east. In June and December it moves parallel to the equator, at a place where the hour circles lie closer together: the same step covers a larger angle. This part repeats twice a year.

A comparison: every day you take steps of the same length. If you walk at an angle to your target direction, you get less far in that direction.

**The figure eight** arises because both come together: the altitude goes up and down once a year, while the part due to the tilt swings to and fro twice. The ellipse makes the two loops unequal. Without both causes all images of the Sun would lie at one single point. Then every correctly set up sundial would also be an even clock for its place.

**Model and reality:** the lab uses approximate formulas. The values differ a little from astronomical yearbooks. The images of the Sun are drawn greatly enlarged.`
  },
  formula: {
    intro: {
      de: 'Die Zeitgleichung sagt, wann die Sonne wirklich im Süden steht. Die Deklination sagt, wie hoch sie dann steht.',
      zh: '时差告诉我们太阳究竟什么时候位于正南，赤纬告诉我们那时它有多高。',
      en: 'The equation of time tells when the Sun is really in the south. The declination tells how high it is then.'
    },
    eq: 't_S = 12:00 − Z    h_S = 90° − φ + δ',
    read: {
      de: 'Die Uhrzeit des wahren Mittags ist zwölf Uhr mittlerer Ortszeit minus Zeitgleichung. Die Mittagshöhe ist neunzig Grad minus Breite plus Deklination.',
      zh: '真正午的时刻等于地方平时十二点减去时差。正午高度等于九十度减纬度加赤纬。',
      en: 'The time of true noon is twelve o\'clock mean local time minus the equation of time. The noon altitude is ninety degrees minus latitude plus declination.'
    },
    symbols: [
      ['t_S', { de: 'Zeitpunkt, an dem die Sonne genau im Süden steht (mittlere Ortszeit)', zh: '太阳位于正南的时刻（地方平时）', en: 'time when the Sun is exactly in the south (mean local time)' }],
      ['Z', { de: 'Zeitgleichung in Minuten; positiv: Sonnenuhr geht vor', zh: '时差，单位分钟；正值表示日晷走快', en: 'equation of time in minutes; positive: the sundial is fast' }],
      ['h_S', { de: 'Höhe der Sonne beim Durchgang durch den Süden', zh: '太阳经过正南时的高度', en: 'altitude of the Sun when it passes the south' }],
      ['φ', { de: 'geografische Breite, hier 50°', zh: '地理纬度，这里是 50°', en: 'geographic latitude, here 50°' }],
      ['δ', { de: 'Deklination der Sonne, zwischen −23,4° und +23,4°', zh: '太阳赤纬，在 −23.4° 和 +23.4° 之间', en: 'declination of the Sun, between −23.4° and +23.4°' }]
    ],
    example: {
      de: `**21. Oktober:** Z = +15,9 min, also t_S ≈ 11:44 Uhr. Um 12:00 Uhr ist die Sonne schon am Süden vorbei, nach Westen.

**21. Februar:** h_S = 90° − 50° − 11,2° = 28,8°. Das Labor zeigt 28,7°, denn um 12:00 Uhr ist die Sonne noch nicht ganz im Süden.`,
      zh: `**10 月 21 日：** Z = +15.9 min，所以 t_S ≈ 11:44。到 12:00 时，太阳已经越过正南，偏向西边。

**2 月 21 日：** h_S = 90° − 50° − 11.2° = 28.8°。实验室显示 28.7°，因为 12:00 时太阳还没有完全到达正南。`,
      en: `**October 21:** Z = +15.9 min, so t_S ≈ 11:44. At 12:00 the Sun has already passed the south and is towards the west.

**February 21:** h_S = 90° − 50° − 11.2° = 28.8°. The lab shows 28.7°, because at 12:00 the Sun is not quite in the south yet.`
    },
    deeper: {
      de: `So rechnet das Labor die Zeitgleichung (in Minuten), mit dem Tag N des Jahres und B = 360° · (N − 81) / 364:

Z = 9,87 · sin 2B − 7,53 · cos B − 1,5 · sin B

Der erste Term stammt von der Achsneigung (zwei Perioden im Jahr), die beiden anderen von der Ellipse (eine Periode). Für den 21. Februar ist N = 52, also B ≈ −28,7°. Der erste Term liefert −8,3 min, der Rest −5,9 min, zusammen Z ≈ −14,2 min.`,
      zh: `实验室这样计算时差（单位分钟），其中 N 是一年中的第几天，B = 360° · (N − 81) / 364：

Z = 9.87 · sin 2B − 7.53 · cos B − 1.5 · sin B

第一项来自地轴倾斜（一年两个周期），后两项来自椭圆轨道（一年一个周期）。2 月 21 日 N = 52，所以 B ≈ −28.7°。第一项给出 −8.3 min，其余给出 −5.9 min，合计 Z ≈ −14.2 min。`,
      en: `This is how the lab computes the equation of time (in minutes), with the day N of the year and B = 360° · (N − 81) / 364:

Z = 9.87 · sin 2B − 7.53 · cos B − 1.5 · sin B

The first term comes from the axial tilt (two periods a year), the other two from the ellipse (one period). For February 21, N = 52, so B ≈ −28.7°. The first term gives −8.3 min, the rest −5.9 min, together Z ≈ −14.2 min.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Um 12:00 Uhr Ortszeit steht die Sonne immer genau im Süden.“', zh: '“地方时 12:00，太阳总是正好在正南。”', en: '"At 12:00 local time the Sun is always exactly in the south."' },
      fix: {
        de: 'Das gilt für die **wahre** Ortszeit, also die Zeit der Sonnenuhr. Nach der mittleren Ortszeit kann der wahre Mittag bis zu etwa 16 Minuten früher oder gut 14 Minuten später liegen.',
        zh: '这只对**真**太阳时（日晷时间）成立。按地方平时，真正午最多可以提前约 16 分钟，或推迟 14 分钟多。',
        en: 'That holds for **true** local time, the time of a sundial. In mean local time true noon can be up to about 16 minutes earlier or a good 14 minutes later.'
      }
    },
    {
      claim: { de: '„Die Acht entsteht nur, weil die Erdbahn eine Ellipse ist.“', zh: '“‘八’字只是因为地球轨道是椭圆才出现。”', en: '"The figure eight arises only because the Earth\'s orbit is an ellipse."' },
      fix: {
        de: 'Im Labor bleibt die Acht auch mit Kreisbahn. Ohne Achsneigung verschwindet sie dagegen: Die Ellipse allein gibt nur eine kurze waagerechte Linie.',
        zh: '实验室里改成圆轨道后，“八”字依然存在。相反，没有地轴倾斜它就消失了：单靠椭圆轨道只得到一条短短的水平线。',
        en: 'In the lab the figure eight remains with a circular orbit. Without the axial tilt it disappears: the ellipse alone gives only a short horizontal line.'
      }
    },
    {
      claim: { de: '„Die Zeitgleichung entsteht, weil sich die Erde ungleichmäßig dreht.“', zh: '“时差是因为地球自转不均匀。”', en: '"The equation of time arises because the Earth rotates unevenly."' },
      fix: {
        de: 'Die Drehung ist für diesen Effekt praktisch völlig gleichmäßig. Ungleichmäßig ist der tägliche Schritt der Sonne parallel zum Himmelsäquator.',
        zh: '就这个效应而言，地球自转实际上完全均匀。不均匀的是太阳每天平行于天赤道迈出的那一步。',
        en: 'For this effect the rotation is practically perfectly even. What is uneven is the Sun\'s daily step parallel to the celestial equator.'
      }
    }
  ],
  life: {
    de: `**Sonnenuhren:** Wer eine Sonnenuhr genau ablesen will, muss die Zeitgleichung berücksichtigen. Dazu kommt der Längengrad: Die MEZ gilt für 15° Ost. Bei 7° Ost steht die Sonne im Mittel 32 Minuten später im Süden. Im Sommer kommt noch eine Stunde Sommerzeit dazu.

**Kurze Tage:** In Deutschland ist der früheste Sonnenuntergang schon vor dem 21. Dezember und der späteste Sonnenaufgang erst danach. Schuld ist vor allem, dass sich die Zeitgleichung dann schnell ändert.

**Globen:** Auf manchen Globen ist die Acht aufgedruckt, meist im Pazifik.

Die Neigung der Erdachse bestimmt die Höhe der Acht. Die Richtung dieser Achse bleibt aber nicht für immer gleich. Darum geht es in der nächsten Lektion „Präzession: der wandernde Polarstern“.`,
    zh: `**日晷：** 要准确读日晷，必须考虑时差。此外还有经度：中欧时间以东经 15° 为准。在东经 7°，太阳到达正南平均晚 32 分钟。夏天还要再加一小时夏令时。

**短短的白天：** 在德国，日落最早的一天在 12 月 21 日之前，日出最晚的一天则在它之后。主要原因是这段时间时差变化很快。

**地球仪：** 有些地球仪上印着这个“八”字，多半在太平洋上。

地轴倾斜决定了“八”字的高度。可是地轴的指向并不是永远不变的。这就是下一课“进动：会移动的北极星”的内容。`,
    en: `**Sundials:** to read a sundial accurately you have to take the equation of time into account. Then there is longitude: Central European Time refers to 15° east. At 7° east the Sun is in the south 32 minutes later on average. In summer one hour of summer time is added.

**Short days:** in Germany the earliest sunset comes before December 21 and the latest sunrise only after it. The main reason is that the equation of time changes quickly then.

**Globes:** on some globes the figure eight is printed, mostly in the Pacific.

The tilt of the Earth's axis determines the height of the figure eight. But the direction of this axis does not stay the same for ever. That is the topic of the next lesson, "Precession: the wandering pole star".`
  },
  quiz: [
    {
      q: { de: 'Die Zeitgleichung beträgt an einem Tag +10 min. Wann steht die Sonne genau im Süden (mittlere Ortszeit)?', zh: '某天时差为 +10 min。太阳在地方平时几点位于正南？', en: 'On some day the equation of time is +10 min. At what mean local time is the Sun exactly in the south?' },
      options: [
        { de: 'um 11:50 Uhr', zh: '11:50', en: 'at 11:50' },
        { de: 'um 12:10 Uhr', zh: '12:10', en: 'at 12:10' },
        { de: 'um 12:00 Uhr', zh: '12:00', en: 'at 12:00' }
      ],
      answer: 0,
      explain: { de: 'Positive Zeitgleichung heißt: Die Sonnenuhr geht vor. Sie zeigt schon 12:00 Uhr, wenn die gleichmäßige Uhr erst 11:50 Uhr zeigt.', zh: '时差为正表示日晷走快。当均匀走时的钟才指 11:50 时，日晷已经指 12:00。', en: 'A positive equation of time means the sundial is fast. It already shows 12:00 when the even clock shows only 11:50.' }
    },
    {
      q: { de: 'Ein Ort liegt auf 50° Nord, die Deklination der Sonne ist −10°. Wie hoch steht die Sonne beim Durchgang durch den Süden?', zh: '某地位于北纬 50°，太阳赤纬为 −10°。太阳经过正南时高度是多少？', en: 'A place is at 50° north and the Sun\'s declination is −10°. How high is the Sun when it passes the south?' },
      options: [
        { de: '30°', zh: '30°', en: '30°' },
        { de: '50°', zh: '50°', en: '50°' },
        { de: '40°', zh: '40°', en: '40°' },
        { de: '60°', zh: '60°', en: '60°' }
      ],
      answer: 0,
      explain: { de: 'h = 90° − 50° + (−10°) = 30°.', zh: 'h = 90° − 50° + (−10°) = 30°。', en: 'h = 90° − 50° + (−10°) = 30°.' }
    },
    {
      q: { de: 'Ein gedachter Planet hat eine Kreisbahn und eine geneigte Achse. Welche Aussage über seine Zeitgleichung stimmt?', zh: '假想的一颗行星沿圆轨道运行，自转轴倾斜。关于它的时差，哪句话正确？', en: 'An imagined planet has a circular orbit and a tilted axis. Which statement about its equation of time is correct?' },
      options: [
        { de: 'Sie schwankt, mit zwei Perioden pro Umlauf.', zh: '它会变化，每公转一周有两个周期。', en: 'It varies, with two periods per orbit.' },
        { de: 'Sie ist immer null.', zh: '它始终为零。', en: 'It is always zero.' },
        { de: 'Sie schwankt, mit einer Periode pro Umlauf.', zh: '它会变化，每公转一周有一个周期。', en: 'It varies, with one period per orbit.' }
      ],
      answer: 0,
      explain: { de: 'Es bleibt nur der Anteil der Achsneigung. Seine Sonne kreuzt den Äquator zweimal pro Umlauf schräg, deshalb wiederholt sich der Anteil zweimal.', zh: '只剩下倾斜造成的分量。它的太阳每公转一周两次斜穿赤道，所以这个分量重复两次。', en: 'Only the part due to the tilt remains. Its Sun crosses the equator at an angle twice per orbit, so this part repeats twice.' }
    }
  ],
  ledger: [
    { v: 11.2, calc: () => -simSun(2, true, true).dec, note: 'declination Feb 21 (magnitude)' },
    { v: 14.2, calc: () => -simSun(2, true, true).eot, note: 'EoT Feb 21 (magnitude)' },
    { v: 28.7, calc: () => simSun(2, true, true).h, note: 'altitude Feb 21' },
    { v: 4, calc: () => -simSun(2, true, true).az, note: 'deg east of south Feb 21' },
    { v: 23.4, calc: () => simSun(6, true, true).dec, note: 'declination Jun 21' },
    { v: 1.5, calc: () => -simSun(6, true, true).eot, note: 'EoT Jun 21 (magnitude)' },
    { v: 63.4, calc: () => simSun(6, true, true).h, note: 'altitude Jun 21' },
    { v: 0.8, calc: () => -simSun(6, true, true).az, note: 'deg east of south Jun 21' },
    { v: 11.7, calc: () => -simSun(10, true, true).dec, note: 'declination Oct 21 (magnitude)' },
    { v: 15.9, calc: () => simSun(10, true, true).eot, note: 'EoT Oct 21' },
    { v: 28.2, calc: () => simSun(10, true, true).h, note: 'altitude Oct 21' },
    { v: 4.4, calc: () => simSun(10, true, true).az, note: 'deg west of south Oct 21' },
    { v: 1, calc: () => simSun(12, true, true).eot, note: 'EoT Dec 21' },
    { v: 16.6, calc: () => simSun(12, true, true).h, note: 'altitude Dec 21' },
    { v: 0.2, calc: () => simSun(12, true, true).az, note: 'deg west of south Dec 21' },
    { v: 40, calc: () => simSun(2, true, false).h, note: 'altitude without tilt' },
    { v: 44, calc: () => 60 - Math.round(simSun(10, true, true).eot), note: 'minutes of 11:44' },
    { v: 28.8, calc: () => 90 - 50 - 11.2, note: 'noon altitude Feb 21 from formula' },
    { v: 28.7, calc: () => -simSun(2, true, true).B, note: '-B Feb 21' },
    { v: 8.3, calc: () => -simSun(2, true, true).eo, note: 'tilt term Feb 21' },
    { v: 5.9, calc: () => -simSun(2, true, true).ee, note: 'ellipse terms Feb 21' },
    { v: 16, calc: () => Math.round(Math.max(...Array.from({ length: 365 }, (_, i) => simEoT(i + 1)))), note: 'largest EoT of the model (true noon earliest)' },
    { v: 14, calc: () => Math.floor(-Math.min(...Array.from({ length: 365 }, (_, i) => simEoT(i + 1)))), note: 'most negative EoT of the model (a good 14 min later)' },
    { v: 32, calc: () => (15 - 7) * 4, note: 'longitude offset in minutes' }
  ]
});
