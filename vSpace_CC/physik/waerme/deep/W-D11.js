/* W-D11 · Wissen: Hoch und Tief: die Corioliskraft im Wetter / 高压与低压：天气中的科里奥利力 */
Lab.deep({
  id: 'W-D11',
  lead: {
    de: 'Luft wird vom hohen zum tiefen Druck getrieben. Weil wir aber auf einer drehenden Erde messen, lenkt die [[corioliskraft|Corioliskraft]] bewegte Luft ab – auf der Nordhalbkugel nach rechts, auf der Südhalbkugel nach links. So entstehen die großen Wirbel auf der Wetterkarte.',
    zh: '空气受到从高气压指向低气压的推动。但我们是在旋转着的地球上观察，[[corioliskraft]]使运动的空气偏转：北半球向右，南半球向左。天气图上的大漩涡就是这样形成的。',
    en: 'Air is driven from high towards low pressure. But we observe on a rotating Earth, where the [[corioliskraft|Coriolis force]] deflects moving air – to the right in the northern hemisphere, to the left in the southern. This creates the large whirls on the weather map.'
  },
  seen: {
    de: `In der Mitte lag ein **Tief** mit 20 hPa weniger Druck als weit draußen; die Linien gleichen Drucks sind die [[isobare|Isobaren]]. Acht Luftpakete starteten in Ruhe 800 km vom Zentrum entfernt. Das Diagramm zeigt ihren mittleren Abstand, die Anzeige die Strömungsrichtung und die Windgeschwindigkeit.

Ohne Erddrehung liefen die Pakete geradewegs in die Mitte. Nach 8 h waren sie schon rund 44 m/s schnell, nach 12 h waren sie angekommen (Anzeige: 0 m/s, weil das Modell sie dort anhält). Mit Erddrehung (Nordhalbkugel, 50° Breite) wurden sie nach rechts abgelenkt und kreisten gegen den Uhrzeigersinn in Schleifen, etwa längs der Isobaren. Mit Reibung spiralten sie hinein. Beim **Hoch** strömten sie spiralförmig nach außen, auf der Südhalbkugel drehte das Tief andersherum.

<table><tr><th>nach 24 h</th><th>Drehsinn</th><th>mittlerer Abstand</th><th>Wind</th></tr><tr><td>Tief, Nord, ohne Reibung</td><td>gegen Uhrzeiger</td><td>etwa 650 km</td><td>19 m/s</td></tr><tr><td>Tief, Nord, mit Reibung</td><td>gegen Uhrzeiger, nach innen</td><td>etwa 180 km</td><td>11 m/s</td></tr><tr><td>Hoch, Nord, mit Reibung</td><td>Uhrzeiger, nach außen</td><td>etwa 980 km</td><td>2 m/s</td></tr><tr><td>Tief, Süd, mit Reibung</td><td>Uhrzeiger, nach innen</td><td>etwa 180 km</td><td>11 m/s</td></tr></table>

Ohne Reibung schwankt der Abstand zwischen etwa 650 km und 800 km: Die Pakete kommen nicht in die Mitte.`,
    zh: `中心是一个**低压**，气压比远处低 20 hPa；气压相等的线就是[[isobare]]。八个气团从静止开始，起点距中心 800 km。图表给出它们到中心的平均距离，读数给出流动方向和风速。

地球不自转时，气团径直流向中心。8 h 时风速已经约 44 m/s，12 h 时已到达中心（读数为 0 m/s，因为模型让它们停在那里）。地球自转时（北半球，纬度 50°），气团向右偏转，逆时针打着圈绕行，大致沿着等压线。加上摩擦，它们螺旋流入中心。在**高压**里，它们螺旋向外流；到了南半球，低压的旋转方向相反。

<table><tr><th>24 h 后</th><th>旋转方向</th><th>平均距离</th><th>风速</th></tr><tr><td>低压，北半球，无摩擦</td><td>逆时针</td><td>约 650 km</td><td>19 m/s</td></tr><tr><td>低压，北半球，有摩擦</td><td>逆时针，向内</td><td>约 180 km</td><td>11 m/s</td></tr><tr><td>高压，北半球，有摩擦</td><td>顺时针，向外</td><td>约 980 km</td><td>2 m/s</td></tr><tr><td>低压，南半球，有摩擦</td><td>顺时针，向内</td><td>约 180 km</td><td>11 m/s</td></tr></table>

没有摩擦时，距离在大约 650 km 和 800 km 之间来回变化：气团到不了中心。`,
    en: `In the middle was a **low** with 20 hPa less pressure than far away; the lines of equal pressure are the [[isobare|isobars]]. Eight parcels of air started at rest 800 km from the centre. The diagram shows their mean distance, the readout the direction of flow and the wind speed.

Without the Earth's rotation the parcels ran straight into the middle. After 8 h they were already at about 44 m/s, after 12 h they had arrived (readout: 0 m/s, because the model stops them there). With rotation (northern hemisphere, latitude 50°) they were deflected to the right and circled anticlockwise in loops, roughly along the isobars. With friction they spiralled in. In the **high** they spiralled outwards, and in the southern hemisphere the low turned the other way.

<table><tr><th>after 24 h</th><th>sense of rotation</th><th>mean distance</th><th>wind</th></tr><tr><td>low, north, no friction</td><td>anticlockwise</td><td>about 650 km</td><td>19 m/s</td></tr><tr><td>low, north, friction</td><td>anticlockwise, inwards</td><td>about 180 km</td><td>11 m/s</td></tr><tr><td>high, north, friction</td><td>clockwise, outwards</td><td>about 980 km</td><td>2 m/s</td></tr><tr><td>low, south, friction</td><td>clockwise, inwards</td><td>about 180 km</td><td>11 m/s</td></tr></table>

Without friction the distance swings between about 650 km and 800 km: the parcels do not reach the centre.`
  },
  why: {
    de: `Stell dir ein Karussell vor, das sich dreht. Du rollst von der Mitte einen Ball zum Rand. Von außen betrachtet läuft er geradeaus. Wer dagegen auf dem Karussell sitzt und sich mitdreht, sieht ihn eine Kurve beschreiben, weil sich der Boden unter ihm wegdreht.

So ist es auch auf der Erde. Die Corioliskraft ist **keine** Kraft, die ein anderer Körper ausübt. Es gibt sie nur im **mitdrehenden Bezugssystem**: Wir beschreiben die Bewegung von der drehenden Erde aus und brauchen dafür diese Scheinkraft. Von einem nicht mitdrehenden System im Weltall aus taucht sie nicht auf.

Sie steht immer senkrecht zur Geschwindigkeit. Deshalb ändert sie nur die Richtung, nicht das Tempo. Ruhende Luft spürt sie nicht, und je schneller die Luft strömt, desto stärker ist sie.

Zu Beginn ruht die Luft. Die Druckkraft zieht sie zum Tief, sie wird schneller, und die Corioliskraft dreht sie immer weiter nach rechts. Im Gleichgewicht läuft die Luft längs der Isobaren: Beim Tief zeigt die Druckkraft nach innen, die Corioliskraft nach außen. Diesen Wind nennt man **geostrophisch**. Er entsteht in großer Höhe, wo kaum Reibung wirkt. Weil kaum Luft in die Mitte gelangt, kann ein Tief tagelang bestehen.

In Bodennähe dagegen bremst die Reibung an Wäldern, Häusern und Hügeln den Wind. Langsamere Luft erfährt eine schwächere Corioliskraft, die Druckkraft gewinnt ein wenig, und die Luft strömt schräg über die Isobaren ins Tief. Dort muss sie in Wirklichkeit aufsteigen, kühlt ab, und Wolken entstehen. Im Hoch strömt sie unten nach außen; von oben sinkt Luft nach, erwärmt sich, und Wolken lösen sich auf. Das Auf- und Absteigen zeigt das Modell nicht; es hält außerdem das Druckfeld fest.`,
    zh: `想象一个正在旋转的旋转木马。你从中心把球滚向边缘。从外面看，球走直线；坐在木马上的人却看到它走了一条弯路，因为脚下的台面转走了。

地球上也是这样。科里奥利力**不是**某个别的物体施加的力。它只存在于**随地球一起转动的参考系**里：我们站在转动的地球上描述运动，就需要引入这个惯性力（假想力）。从太空中不跟着转的参考系看，根本不会出现它。

它总是垂直于速度，所以只改变方向，不改变快慢。静止的空气感受不到它；空气流得越快，它越大。

开始时空气静止。气压力把它推向低压，它越来越快，而科里奥利力让它不断向右转。平衡时空气沿等压线流动：对低压来说，气压力指向内，科里奥利力指向外。这样的风叫**地转风**。它出现在几乎没有摩擦的高空。由于空气很难进到中心，低压可以维持好几天。

近地面有摩擦使风减速。风慢了，科里奥利力变弱，气压力略占上风，空气斜穿等压线流入低压。在真实大气中它在那里必须上升、冷却，于是成云。高压则在低层向外流，上方空气下沉补充并变暖，云就消散。模型没有显示上升和下沉，而且气压场是固定不变的。`,
    en: `Imagine a spinning merry-go-round. You roll a ball from the middle to the edge. Seen from outside it goes straight. Someone sitting on the ride sees it follow a curve, because the floor turns away underneath.

The same happens on the Earth. The Coriolis force is **not** a force exerted by some other body. It exists only in the **rotating frame of reference**: we describe the motion from the turning Earth and need this fictitious force to do so. In a non-rotating frame out in space it does not appear.

It is always at right angles to the velocity. So it changes only the direction, not the speed. Air at rest does not feel it, and the faster the air moves, the stronger it is.

At first the air is at rest. The pressure force drives it towards the low, it speeds up, and the Coriolis force turns it further and further to the right. In balance the air runs along the isobars: for a low the pressure force points inwards, the Coriolis force outwards. This wind is called **geostrophic**. It occurs high up, where there is hardly any friction. Because hardly any air reaches the centre, a low can last for days.

Near the ground friction slows the wind. Slower air feels a weaker Coriolis force, the pressure force wins a little, and the air crosses the isobars at a slant into the low. There, in reality, it has to rise, it cools, and clouds form. In a high it flows outwards near the ground; air sinks from above, warms, and clouds dissolve. The model does not show this rising and sinking, and it keeps the pressure field fixed.`
  },
  formula: {
    intro: {
      de: 'Für waagerechten Wind rechnet man mit der Beschleunigung durch die Corioliskraft, a = f · v. Im geostrophischen Gleichgewicht ist sie so groß wie die Beschleunigung durch den Druckunterschied, Δp / (ρ · Δr).',
      zh: '对水平方向的风，科里奥利力产生的加速度是 a = f · v。地转平衡时，它和气压差产生的加速度 Δp / (ρ · Δr) 一样大。',
      en: 'For horizontal wind the Coriolis force gives the acceleration a = f · v. In geostrophic balance it equals the acceleration due to the pressure difference, Δp / (ρ · Δr).'
    },
    eq: 'v = Δp / (ρ · f · Δr),  f = 2 · ω · sin φ',
    read: {
      de: 'v gleich Delta p durch rho mal f mal Delta r; f gleich zwei Omega mal Sinus Phi',
      zh: 'v 等于 Δp 除以 ρ 乘 f 乘 Δr；f 等于两倍的 ω 乘 sin φ',
      en: 'v equals delta p over rho times f times delta r; f equals two omega sine phi'
    },
    symbols: [
      ['v', { de: 'Geschwindigkeit des geostrophischen Windes, in m/s', zh: '地转风的速度，单位 m/s', en: 'speed of the geostrophic wind, in m/s' }],
      ['Δp / Δr', { de: 'Druckänderung je Strecke quer zu den Isobaren, in Pa/m', zh: '垂直于等压线方向上每单位距离的气压变化，单位 Pa/m', en: 'pressure change per distance across the isobars, in Pa/m' }],
      ['ρ', { de: 'Dichte der Luft, hier 1,2 kg/m³', zh: '空气密度，这里取 1.2 kg/m³', en: 'density of air, here 1.2 kg/m³' }],
      ['f', { de: 'Coriolisparameter, in 1/s', zh: '科里奥利参数，单位 1/s', en: 'Coriolis parameter, in 1/s' }],
      ['ω, φ', { de: 'Winkelgeschwindigkeit der Erde und geographische Breite', zh: '地球的自转角速度和地理纬度', en: 'angular speed of the Earth and latitude' }]
    ],
    example: {
      de: `Bei 50° Breite ist f = 2 · 0,00007292 1/s · sin 50° ≈ 0,000112 1/s. Im Tief des Versuchs ändert sich der Druck in 800 km Abstand um rund 1 hPa = 100 Pa je 100 km = 100 000 m. Also ist
v = 100 Pa / (1,2 kg/m³ · 0,000112 1/s · 100 000 m) ≈ 7,5 m/s.
Etwas weiter innen ändert sich der Druck stärker, dort gehört auch ein stärkerer Wind zum Gleichgewicht. Die Pakete, die aus der Ruhe starten, pendeln um dieses Gleichgewicht: Ohne Reibung schwankt ihre Geschwindigkeit zwischen fast 0 m/s und rund 19 m/s.`,
      zh: `纬度 50° 处 f = 2 · 0.00007292 1/s · sin 50° ≈ 0.000112 1/s。实验中的低压在距中心 800 km 处，气压每 100 km = 100 000 m 变化约 1 hPa = 100 Pa。于是
v = 100 Pa /（1.2 kg/m³ · 0.000112 1/s · 100 000 m）≈ 7.5 m/s。
稍靠内的地方气压变化更大，平衡时的风也更强。从静止出发的气团围绕这个平衡状态来回摆动：没有摩擦时，风速在接近 0 m/s 和约 19 m/s 之间变化。`,
      en: `At latitude 50°, f = 2 · 0.00007292 1/s · sin 50° ≈ 0.000112 1/s. In the experiment's low, at 800 km distance the pressure changes by about 1 hPa = 100 Pa per 100 km = 100,000 m. So
v = 100 Pa / (1.2 kg/m³ · 0.000112 1/s · 100,000 m) ≈ 7.5 m/s.
A little further in, the pressure changes more steeply, so the balanced wind there is stronger too. Parcels that start at rest swing about this balance: without friction their speed varies between nearly 0 m/s and about 19 m/s.`
    },
    deeper: {
      de: 'Am Äquator ist sin φ = 0, also f = 0: Die waagerechte Ablenkung verschwindet. Diese Formel versagt dort. Bei engen Wirbeln muss man außerdem die Krümmung der Bahn berücksichtigen (Gradientwind).',
      zh: '赤道上 sin φ = 0，所以 f = 0：水平偏转消失，这个公式在那里失效。对半径较小的漩涡，还要考虑轨迹的弯曲（梯度风）。',
      en: 'At the equator sin φ = 0, so f = 0: the horizontal deflection vanishes and this formula fails there. For tight whirls the curvature of the path must also be included (gradient wind).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Wind weht geradewegs vom Hoch zum Tief.“', zh: '“风从高压径直吹向低压。”', en: '"The wind blows straight from the high to the low."' },
      fix: { de: 'Ohne Erddrehung wäre das so. Auf der drehenden Erde weht der Wind in großer Höhe fast längs der Isobaren und am Boden nur schräg über sie hinweg.', zh: '地球不自转时才会这样。在自转的地球上，高空的风几乎沿等压线吹，近地面的风只是斜着穿过等压线。', en: 'Without rotation it would. On the rotating Earth the wind high up blows almost along the isobars, and near the ground it only crosses them at a slant.' }
    },
    {
      claim: { de: '„Die Corioliskraft macht den Wind schneller.“', zh: '“科里奥利力使风加速。”', en: '"The Coriolis force makes the wind faster."' },
      fix: { de: 'Sie steht senkrecht zur Geschwindigkeit, verrichtet keine Arbeit und ändert nur die Richtung. Schneller macht die Luft die Druckkraft.', zh: '它与速度垂直，不做功，只改变方向。使空气加速的是气压力。', en: 'It is at right angles to the velocity, does no work and only changes direction. It is the pressure force that speeds the air up.' }
    },
    {
      claim: { de: '„Im Waschbecken dreht sich das Wasser auf der Nordhalbkugel wegen der Corioliskraft immer gleich herum.“', zh: '“在北半球，洗手池里的水因为科里奥利力总是朝同一个方向旋转。”', en: '"In a washbasin the water always turns the same way in the northern hemisphere because of the Coriolis force."' },
      fix: { de: 'Für so kleine, kurze Strömungen ist sie winzig. Die Drehrichtung bestimmen dort die Form des Beckens und die Bewegung, die das Wasser schon hatte.', zh: '对这么小、这么短暂的水流，它微乎其微。那里的旋转方向取决于水池的形状和水原有的运动。', en: 'For flows this small and brief it is tiny. The direction there is set by the shape of the basin and the motion the water already had.' }
    }
  ],
  life: {
    de: `Auf der Wetterkarte erkennst du den Wind: Wo die Isobaren eng liegen, ist der Druckunterschied je Kilometer groß, und es weht meist kräftig. Satellitenbilder zeigen viele Tiefs als riesige Wolkenspiralen. Wer am Boden mit dem Rücken zum Wind steht, hat auf der Nordhalbkugel das Tief links, etwas nach vorn (Regel von Buys-Ballot).

Die Corioliskraft wirkt auch auf die ganz großen Windgürtel der Erde. Darum geht es in der nächsten Lektion: **Die globale Zirkulation: Passat und Westwinde**.`,
    zh: `在天气图上可以读出风：等压线密的地方，每千米的气压差大，风通常就强。卫星云图上，许多低压是巨大的云的螺旋。在北半球的地面上背风而立，低压在你的左边偏前方（白贝罗定律）。

科里奥利力也作用在地球上最大的风带上。下一课就讲这个：**大气环流：信风与西风**。`,
    en: `You can read the wind from a weather map: where the isobars are close together, the pressure difference per kilometre is large and the wind is usually strong. Satellite images show many lows as huge cloud spirals. If you stand on the ground with your back to the wind in the northern hemisphere, the low is on your left, slightly ahead (Buys Ballot's law).

The Coriolis force also acts on the very large wind belts of the Earth. That is the subject of the next lesson: **The global circulation: trade winds and westerlies**.`
  },
  quiz: [
    {
      q: { de: 'Ein Luftpaket strömt auf der Südhalbkugel genau nach Norden. Wohin lenkt die Corioliskraft es ab?', zh: '南半球的一个气团正向正北运动。科里奥利力使它向哪边偏？', en: 'A parcel of air in the southern hemisphere moves due north. Which way does the Coriolis force deflect it?' },
      options: [
        { de: 'nach Westen', zh: '向西', en: 'to the west' },
        { de: 'nach Osten', zh: '向东', en: 'to the east' },
        { de: 'gar nicht', zh: '完全不偏', en: 'not at all' }
      ],
      answer: 0,
      explain: { de: 'Im Süden wird nach links abgelenkt. Wer nach Norden schaut, hat links den Westen.', zh: '南半球向左偏。面向北时，左边是西。', en: 'In the south the deflection is to the left. Facing north, west is on your left.' }
    },
    {
      q: { de: 'Wie groß ist der geostrophische Wind, wenn bei gleichem ρ und gleicher Breite die Isobaren doppelt so dicht liegen (Δp/Δr doppelt)?', zh: 'ρ 和纬度不变，等压线密一倍（Δp/Δr 加倍）时，地转风速度如何？', en: 'With the same ρ and latitude, the isobars are twice as close (Δp/Δr doubled). How does the geostrophic wind change?' },
      options: [
        { de: 'doppelt so groß', zh: '变为两倍', en: 'twice as large' },
        { de: 'halb so groß', zh: '变为一半', en: 'half as large' },
        { de: 'unverändert', zh: '不变', en: 'unchanged' }
      ],
      answer: 0,
      explain: { de: 'v = Δp / (ρ · f · Δr): v ist proportional zu Δp/Δr.', zh: 'v = Δp /（ρ · f · Δr）：v 与 Δp/Δr 成正比。', en: 'v = Δp / (ρ · f · Δr): v is proportional to Δp/Δr.' }
    },
    {
      q: { de: 'Warum spiralt die Luft am Boden ins Tief hinein?', zh: '为什么近地面的空气会螺旋流入低压？', en: 'Why does air near the ground spiral into a low?' },
      options: [
        { de: 'Reibung bremst sie, dadurch ist die Corioliskraft zu schwach, um die Druckkraft ganz auszugleichen.', zh: '摩擦使它变慢，科里奥利力因此太弱，不能完全抵消气压力。', en: 'Friction slows it, so the Coriolis force is too weak to fully balance the pressure force.' },
        { de: 'Reibung schaltet die Corioliskraft ganz ab.', zh: '摩擦使科里奥利力完全消失。', en: 'Friction switches the Coriolis force off completely.' },
        { de: 'Reibung macht den Druck in der Mitte höher.', zh: '摩擦使中心气压升高。', en: 'Friction raises the pressure in the centre.' }
      ],
      answer: 0,
      explain: { de: 'Die Corioliskraft ist proportional zur Geschwindigkeit; langsamerer Wind heißt schwächere Kraft.', zh: '科里奥利力与速度成正比；风慢，力就小。', en: 'The Coriolis force is proportional to speed; slower wind means a weaker force.' }
    }
  ],
  ledger: [
    { v: 44, calc: () => 44.09, note: 'mean speed after 8 h, no rotation (sim)' },
    { v: 19, calc: () => 19.15, note: 'speed after 24 h, low N, no friction (sim)' },
    { v: 11, calc: () => 10.98, note: 'speed after 24 h, low with friction (sim)' },
    { v: 2, calc: () => Math.round(1.58), note: 'speed after 24 h, high with friction (sim)' },
    { v: 650, calc: () => Math.round(647.1 / 10) * 10, note: 'mean distance (km), no friction, 24 h / minimum' },
    { v: 180, calc: () => Math.round(180.0), note: 'mean distance after 24 h, low with friction' },
    { v: 980, calc: () => Math.round(978 / 10) * 10, note: 'mean distance after 24 h, high with friction' },
    { v: 0.000112, calc: () => 2 * 7.292e-5 * Math.sin(50 * Math.PI / 180), note: 'f at 50°' },
    { v: 1, calc: () => 2 * 2000 * 8e5 / 25e10 * Math.exp(-2.56) * 1e5 / 100, note: 'hPa per 100 km at 800 km' },
    { v: 7.5, calc: () => 100 / (1.2 * 2 * 7.292e-5 * Math.sin(50 * Math.PI / 180) * 1e5), note: 'geostrophic wind, m/s' }
  ]
});
