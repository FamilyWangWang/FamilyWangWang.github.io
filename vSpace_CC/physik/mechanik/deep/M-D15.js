/* M-D15 · Wissen: Das Foucault-Pendel: die Erde dreht sich / 傅科摆：地球在自转 / The Foucault pendulum: the Earth turns */
Lab.deep({
  id: 'M-D15',
  lead: {
    de: 'Am Pol behält ein ideales, frei schwingendes Pendel seine Schwingungsebene im Raum bei – der Faden zieht nur längs, nie quer zur Ebene. Die Erde dreht sich aber unter dem Pendel weg. Für einen Beobachter am Boden dreht sich die Ebene deshalb mit der Rate **15,04°/h · sin φ**. So lässt sich die Erdrotation beweisen, ohne in den Himmel zu schauen.',
    zh: '在极点，理想的、自由摆动的摆会在空间中保持它的摆动平面——摆线只沿线方向拉，从不垂直于该平面施力。可是地球在摆的下方转开了。因此对站在地面上的观察者来说，摆动平面以 **15.04°/小时 · sin φ** 的速率转动。这样就不用看天空，也能证明地球在自转。',
    en: 'At a pole, an ideal, freely swinging pendulum keeps its plane of swing in space – the wire pulls only along itself, never across the plane. But the Earth turns away beneath the pendulum. For an observer on the floor the plane therefore turns at the rate **15.04°/h · sin φ**. This proves the rotation of the Earth without looking at the sky.'
  },
  seen: {
    de: `Zuerst hast du das Pendel am Breitengrad φ = 49° beobachtet, ungefähr der Breite von Paris. Im Diagramm war die Schwingungsrichtung alle 2 Stunden eingezeichnet. Pro Stunde dreht sie sich um 15,04°/h · sin 49° ≈ 11,35°, in 2 Stunden also um etwa 22,7° – und zwar im Uhrzeigersinn, von oben gesehen. Nach 10 Stunden sind es rund 113,5°.

Dann hast du den **Nordpol** (φ = 90°) und 24 Stunden eingestellt. Dort ist sin φ = 1, die Ebene dreht sich mit 15,04°/h. Nach 24 h zeigt die Anzeige 361°, nicht 360°: Eine volle Drehung der Erde gegenüber den Sternen dauert nur 23,93 h, ein Sterntag. Nach 23,93 h war die Ebene also schon einmal herum.

Am **Äquator** (φ = 0°) blieb die Ebene stehen: sin 0° = 0. Und für die Breite, bei der eine volle Drehung 48 h dauert, hast du φ = 30° gefunden.

<table><tr><th>Ort</th><th>φ</th><th>sin φ</th><th>Drehrate</th><th>volle Drehung</th></tr><tr><td>Nordpol</td><td>90°</td><td>1</td><td>15,04°/h</td><td>23,9 h</td></tr><tr><td>Deutschland</td><td>50°</td><td>0,766</td><td>11,52°/h</td><td>31,2 h</td></tr><tr><td>Kairo (etwa)</td><td>30°</td><td>0,5</td><td>7,52°/h</td><td>47,9 h</td></tr><tr><td>Äquator</td><td>0°</td><td>0</td><td>0°/h</td><td>nie</td></tr></table>

Je weiter weg vom Pol, desto langsamer dreht sich die Ebene.`,
    zh: `你先在纬度 φ = 49°（大约是巴黎的纬度）观察了摆。图表中每 2 小时画出一次摆动方向。每小时转 15.04°/小时 · sin 49° ≈ 11.35°，2 小时大约转 22.7°——从上方看是顺时针。10 小时后约为 113.5°。

然后你选了**北极**（φ = 90°）和 24 小时。那里 sin φ = 1，平面以 15.04°/小时的速率转动。24 小时后显示 361°，而不是 360°：地球相对于恒星自转一周只需 23.93 小时，即一个恒星日。所以 23.93 小时后平面已经转完一圈。

在**赤道**（φ = 0°）平面不动：sin 0° = 0。至于转一整圈需要 48 小时的纬度，你找到了 φ = 30°。

<table><tr><th>地点</th><th>φ</th><th>sin φ</th><th>转动速率</th><th>转一整圈</th></tr><tr><td>北极</td><td>90°</td><td>1</td><td>15.04°/小时</td><td>23.9 小时</td></tr><tr><td>德国</td><td>50°</td><td>0.766</td><td>11.52°/小时</td><td>31.2 小时</td></tr><tr><td>开罗（大约）</td><td>30°</td><td>0.5</td><td>7.52°/小时</td><td>47.9 小时</td></tr><tr><td>赤道</td><td>0°</td><td>0</td><td>0°/小时</td><td>永远不转</td></tr></table>

离极点越远，平面转得越慢。`,
    en: `First you watched the pendulum at latitude φ = 49°, roughly that of Paris. The diagram showed the swing direction every 2 hours. Per hour it turns by 15.04°/h · sin 49° ≈ 11.35°, so in 2 hours by about 22.7° – clockwise, seen from above. After 10 hours that is about 113.5°.

Then you set the **North Pole** (φ = 90°) and 24 hours. There sin φ = 1 and the plane turns at 15.04°/h. After 24 h the display shows 361°, not 360°: one full rotation of the Earth relative to the stars takes only 23.93 h, a sidereal day. So after 23.93 h the plane had already come full circle.

At the **equator** (φ = 0°) the plane stood still: sin 0° = 0. And for the latitude where a full turn takes 48 h you found φ = 30°.

<table><tr><th>Place</th><th>φ</th><th>sin φ</th><th>rate of turning</th><th>full turn</th></tr><tr><td>North Pole</td><td>90°</td><td>1</td><td>15.04°/h</td><td>23.9 h</td></tr><tr><td>Germany</td><td>50°</td><td>0.766</td><td>11.52°/h</td><td>31.2 h</td></tr><tr><td>Cairo (about)</td><td>30°</td><td>0.5</td><td>7.52°/h</td><td>47.9 h</td></tr><tr><td>Equator</td><td>0°</td><td>0</td><td>0°/h</td><td>never</td></tr></table>

The farther from the pole, the slower the plane turns.`
  },
  why: {
    de: `Beginne mit dem [[traegheitsgesetz]]: Ohne Kraft quer zur Bewegung ändert ein Körper seine Richtung nicht. Beim [[fadenpendel]] wirkt auf die Kugel nur die Gewichtskraft und die Zugkraft des Fadens. Beide liegen in der senkrechten Ebene, in der das Pendel schwingt. Quer zu dieser Ebene fehlt jede Kraft. Wenn das Pendel idealisiert reibungsfrei schwingt, wird seine Ebene daher nicht einfach mitgedreht. Am Pol bleibt sie sogar ganz fest – bezogen auf die Sterne, also auf ein [[inertialsystem]]. An anderen Orten kippt die Senkrechte mit der Erde mit, und die Ebene muss dieser Kippung folgen.

Der Boden gehört nicht dazu. Er ist an die Erde gebunden und dreht sich in 23,93 h einmal um die Erdachse. Wer auf dem Boden steht, sieht darum die Ebene sich drehen, obwohl sich das Pendel nicht gedreht hat.

Am **Nordpol** ist das leicht zu verstehen: Der Aufhängepunkt liegt auf der Erdachse. Die Erde dreht sich unter dem Pendel wie ein Plattenteller, in 23,93 h einmal. Von oben gesehen dreht sich die Erde gegen den Uhrzeigersinn, die Ebene scheint sich also im Uhrzeigersinn zu drehen.

Am **Äquator** liegt die Erdachse waagerecht, parallel zum Boden. Der Boden kippt dort nur mit, er dreht sich nicht um die senkrechte Achse. Die Ebene bleibt gegenüber dem Boden stehen.

Dazwischen zählt nur der Teil der Erddrehung, der um die Senkrechte des Ortes dreht. Er ist umso kleiner, je flacher der Boden zur Erdachse liegt, und das beschreibt der Faktor sin φ.

Für die Beschreibung im mitdrehenden System der Erde braucht man eine Scheinkraft, die [[corioliskraft]]. Sie lenkt das Pendel auf der Nordhalbkugel nach rechts ab. Beides ist dieselbe Physik, nur aus zwei Blickwinkeln.`,
    zh: `先看[[traegheitsgesetz]]：只要没有垂直于运动方向的力，物体就不会改变方向。[[fadenpendel]]的摆球只受重力和摆线的拉力。两者都在摆动所在的竖直平面内。垂直于这个平面的力完全没有。所以理想的、没有摩擦的摆，它的平面不会简单地跟着地球转。在极点，它甚至完全固定不动——相对于恒星，也就是相对于一个[[inertialsystem]]。在其他地方，竖直方向随地球一起倾转，平面必须跟着这种倾转。

地面不属于惯性系。它固定在地球上，23.93 小时绕地轴转一圈。所以站在地面上的人看到平面在转，尽管摆本身并没有转。

在**北极**很容易理解：悬挂点在地轴上。地球像唱片机的转盘一样在摆的下面转，23.93 小时一圈。从上方看，地球逆时针自转，所以平面看起来是顺时针转动。

在**赤道**，地轴是水平的，与地面平行。地面在那里只是被带着翻转，并不绕竖直轴转动。平面相对于地面保持不动。

在两者之间，只有绕当地竖直方向转动的那一部分地球自转起作用。地面相对于地轴越平，这一部分就越小，这就是因子 sin φ。

在随地球转动的参考系里描述，需要一种惯性力，即[[corioliskraft]]。它在北半球把摆向右偏。这是同一种物理，只是从两个角度来看。`,
    en: `Start with the [[traegheitsgesetz]]: without a force across its motion, a body does not change direction. On a [[fadenpendel]] the bob feels only its weight and the pull of the wire. Both lie in the vertical plane in which the pendulum swings. Across this plane there is no force at all. If the pendulum swings ideally without friction, its plane is therefore not simply turned along with the Earth. At a pole it even stays completely fixed – relative to the stars, that is, to an [[inertialsystem]]. Elsewhere the vertical tilts along with the Earth, and the plane has to follow this tilt.

The floor does not belong to it. It is tied to the Earth and turns once about the Earth's axis in 23.93 h. Someone standing on the floor therefore sees the plane turn, although the pendulum itself has not turned.

At the **North Pole** this is easy to see: the suspension point lies on the Earth's axis. The Earth turns beneath the pendulum like a turntable, once in 23.93 h. Seen from above, the Earth turns anticlockwise, so the plane seems to turn clockwise.

At the **equator** the Earth's axis is horizontal, parallel to the ground. There the floor is only tipped along; it does not turn about the vertical axis. The plane stays fixed relative to the floor.

In between, only the part of the Earth's rotation about the local vertical counts. The flatter the floor lies relative to the axis, the smaller it is, and that is described by the factor sin φ.

To describe it in the co-rotating frame of the Earth you need an apparent force, the [[corioliskraft]]. It deflects the pendulum to the right on the northern hemisphere. Both descriptions are the same physics seen from two viewpoints.`
  },
  formula: {
    intro: {
      de: 'Die Erde dreht sich einmal pro Sterntag, also mit 360° in 23,93 h. Davon wirkt am Breitengrad φ nur der Anteil sin φ als Drehung um die Senkrechte. Daraus folgt die Drehrate der Schwingungsebene.',
      zh: '地球每个恒星日自转一周，即 23.93 小时转 360°。在纬度 φ 处，只有 sin φ 这一部分是绕竖直方向的转动。由此得出摆动平面的转动速率。',
      en: 'The Earth turns once per sidereal day, that is 360° in 23.93 h. At latitude φ only the fraction sin φ acts as a rotation about the vertical. This gives the rate at which the swing plane turns.'
    },
    eq: 'ω = Ω · sin φ  mit  Ω = 360° / 23,93 h = 15,04°/h;  T_Ebene = 23,93 h / sin φ',
    read: {
      de: 'Die Drehrate der Ebene ist gleich der Drehrate der Erde mal Sinus der geografischen Breite. Die Zeit für eine volle Drehung ist ein Sterntag geteilt durch sin φ.',
      zh: '平面的转动速率等于地球的转速乘以地理纬度的正弦。转一整圈的时间等于一个恒星日除以 sin φ。',
      en: 'The rate at which the plane turns equals the Earth\'s rate of rotation times the sine of the geographic latitude. The time for a full turn is one sidereal day divided by sin φ.'
    },
    symbols: [
      ['ω', { de: 'Drehrate der Schwingungsebene in °/h (Nordhalbkugel: im Uhrzeigersinn)', zh: '摆动平面的转动速率，单位 °/小时（北半球：顺时针）', en: 'rate of turning of the swing plane in °/h (northern hemisphere: clockwise)' }],
      ['Ω', { de: 'Drehrate der Erde gegenüber den Sternen: 360° in 23,93 h = 15,04°/h', zh: '地球相对于恒星的自转速率：23.93 小时转 360° = 15.04°/小时', en: 'rate of rotation of the Earth relative to the stars: 360° in 23.93 h = 15.04°/h' }],
      ['φ', { de: 'geografische Breite (Pol 90°, Äquator 0°)', zh: '地理纬度（极点 90°，赤道 0°）', en: 'geographic latitude (pole 90°, equator 0°)' }],
      ['T_Ebene', { de: 'Zeit für eine volle Drehung der Ebene in h', zh: '平面转一整圈所需的时间，单位小时', en: 'time for one full turn of the plane in h' }]
    ],
    example: {
      de: `**Deutschland, φ = 50°:** sin 50° = 0,766. Die Rate ist ω = 15,04°/h · 0,766 = **11,52°/h**, also rund 11,5°/h. Eine volle Drehung dauert 23,93 h / 0,766 = **31,2 h**, etwa 31 h.

**Kairo, φ = 30°:** sin 30° = 0,5, also ω = 7,52°/h und T_Ebene = 23,93 h / 0,5 = **47,9 h**.

**Probe am Nordpol über 24 h:** 15,04°/h · 24 h = 361°. Das passt zu deiner Anzeige.`,
      zh: `**德国，φ = 50°：** sin 50° = 0.766。速率为 ω = 15.04°/小时 · 0.766 = **11.52°/小时**，约 11.5°/小时。转一整圈需要 23.93 小时 / 0.766 = **31.2 小时**，约 31 小时。

**开罗，φ = 30°：** sin 30° = 0.5，所以 ω = 7.52°/小时，T_Ebene = 23.93 小时 / 0.5 = **47.9 小时**。

**北极 24 小时的验算：** 15.04°/小时 · 24 小时 = 361°。与你看到的显示一致。`,
      en: `**Germany, φ = 50°:** sin 50° = 0.766. The rate is ω = 15.04°/h · 0.766 = **11.52°/h**, about 11.5°/h. A full turn takes 23.93 h / 0.766 = **31.2 h**, about 31 h.

**Cairo, φ = 30°:** sin 30° = 0.5, so ω = 7.52°/h and T_Ebene = 23.93 h / 0.5 = **47.9 h**.

**Check at the North Pole over 24 h:** 15.04°/h · 24 h = 361°. That matches your display.`
    },
    deeper: {
      de: 'Warum genau sin φ? Die Drehung der Erde ist ein Vektor Ω entlang der Erdachse. Am Ort mit Breite φ zerlegt man ihn in die Senkrechte (Anteil Ω · sin φ) und die waagerechte Nordrichtung (Anteil Ω · cos φ). Nur der senkrechte Anteil dreht die Schwingungsebene gegenüber dem Boden; der waagerechte kippt den Boden nur. Das gilt für kleine Schwingungsweiten, bei denen sich das Pendel fast in einer Ebene bewegt.',
      zh: '为什么恰好是 sin φ？地球的自转是沿地轴方向的矢量 Ω。在纬度 φ 的地方，把它分解为竖直分量（Ω · sin φ）和水平朝北的分量（Ω · cos φ）。只有竖直分量使摆动平面相对于地面转动；水平分量只是让地面翻转。这适用于摆幅较小的情况，此时摆近似在一个平面内运动。',
      en: 'Why exactly sin φ? The rotation of the Earth is a vector Ω along the Earth\'s axis. At latitude φ you split it into the vertical (part Ω · sin φ) and the horizontal northward direction (part Ω · cos φ). Only the vertical part turns the swing plane relative to the floor; the horizontal part merely tips the floor. This holds for small amplitudes, where the pendulum moves almost in one plane.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Erddrehung schiebt das Pendel zur Seite und dreht so seine Ebene.“', zh: '“地球自转把摆推向一边，从而转动了它的平面。”', en: '"The Earth\'s rotation pushes the pendulum sideways and turns its plane."' },
      fix: {
        de: 'Es gibt keine Kraft, die das Pendel quer zu seiner Ebene schiebt. Am Pol bleibt die Ebene im Raum, relativ zu den Sternen, unverändert. Gedreht wird der Boden, nicht das Pendel.',
        zh: '没有任何力把摆垂直于它的平面推开。在极点，摆动平面在空间中，也就是相对于恒星，保持不变。转动的是地面，而不是摆。',
        en: 'No force pushes the pendulum across its plane. At a pole the plane stays unchanged in space, relative to the stars. It is the floor that turns, not the pendulum.'
      }
    },
    {
      claim: { de: '„Am Äquator dreht sich die Erde nicht, deshalb dreht sich dort auch nichts.“', zh: '“赤道上地球不转，所以那里什么也不会转。”', en: '"At the equator the Earth does not turn, so nothing turns there."' },
      fix: {
        de: 'Auch der Äquator wird mit der Erde herumgetragen. Aber die Erdachse liegt dort waagerecht, und der Boden dreht sich nicht um die Senkrechte. Darum bleibt die Ebene gegenüber dem Boden stehen: sin 0° = 0.',
        zh: '赤道也随地球一起被带着转。但那里的地轴是水平的，地面并不绕竖直方向转动。所以平面相对于地面保持不动：sin 0° = 0。',
        en: 'The equator is carried round with the Earth too. But there the axis is horizontal, and the floor does not turn about the vertical. So the plane stays fixed relative to the floor: sin 0° = 0.'
      }
    },
    {
      claim: { de: '„Überall dauert eine volle Drehung der Ebene einen Tag.“', zh: '“平面转一整圈在任何地方都需要一天。”', en: '"A full turn of the plane takes one day everywhere."' },
      fix: {
        de: 'Das gilt nur an den Polen. Sonst dauert es 23,93 h / sin φ: in Deutschland etwa 31 h, bei φ = 30° rund 48 h, am Äquator nie.',
        zh: '只有在极点才是这样。其他地方需要 23.93 小时 / sin φ：在德国约 31 小时，φ = 30° 时约 48 小时，赤道上永远不转。',
        en: 'That is true only at the poles. Elsewhere it takes 23.93 h / sin φ: about 31 h in Germany, about 48 h at φ = 30°, never at the equator.'
      }
    },
    {
      claim: { de: '„Am Pol braucht die Ebene genau 24 Stunden.“', zh: '“在极点，平面正好需要 24 小时。”', en: '"At the pole the plane needs exactly 24 hours."' },
      fix: {
        de: 'Sie braucht 23,93 h, einen Sterntag. Die Erde dreht sich gegenüber den Sternen in 23,93 h einmal, nicht in 24 h. In 24 h sind es daher 361°.',
        zh: '需要 23.93 小时，即一个恒星日。地球相对于恒星 23.93 小时自转一周，而不是 24 小时。所以 24 小时内转过 361°。',
        en: 'It needs 23.93 h, a sidereal day. The Earth turns once relative to the stars in 23.93 h, not in 24 h. In 24 h that makes 361°.'
      }
    }
  ],
  life: {
    de: `**Paris 1851:** Léon Foucault hängte im Panthéon eine 28 kg schwere Kugel an einen 67 m langen Draht. Mit g = 9,81 m/s² schwingt so ein Pendel mit T = 2π · √(67 m / 9,81 m/s²) ≈ 16,4 s pro Hin-und-Her. Weil das Pendel so lang und schwer ist, schwingt es sehr lange, und die Drehung der Ebene ist schon nach kurzer Zeit zu erkennen. Viele Museen und Universitäten haben seither eigene Foucault-Pendel aufgehängt. Damit sie nicht ausschwingen, werden sie bei Bedarf von außen nachgetrieben.

**Dieselbe Physik im Wetter:** Die Corioliskraft lenkt Luftströmungen auf der Nordhalbkugel nach rechts ab. Darum drehen sich Tiefdruckgebiete dort gegen den Uhrzeigersinn um ihr Zentrum.

**Sterntag im Weltraum:** Ein Satellit, der genau einen Sterntag für einen Umlauf braucht und in Drehrichtung der Erde auf einer Kreisbahn über dem Äquator kreist, steht am Himmel scheinbar still. Mit solchen Bahnen beschäftigt sich die nächste Lektion: „Satellitenbahnen und geostationäre Satelliten“.`,
    zh: `**1851 年的巴黎：** 莱昂·傅科在先贤祠里用一根 67 m 长的钢丝挂起 28 kg 的球。取 g = 9.81 m/s²，这样的摆来回一次需要 T = 2π · √(67 m / 9.81 m/s²) ≈ 16.4 s。摆又长又重，所以能摆很久，不久就能看出平面在转动。此后许多博物馆和大学都挂起了自己的傅科摆。为了不让它停下来，需要时会从外部给它补充推动。

**天气里的同一种物理：** 科里奥利力使北半球的气流向右偏转。所以那里的低压区绕中心逆时针旋转。

**太空中的恒星日：** 一颗绕地球一圈恰好用一个恒星日、沿地球自转方向在赤道上空作圆周运动的卫星，在天空中看起来静止不动。下一课研究这样的轨道：“卫星轨道与地球静止卫星”。`,
    en: `**Paris 1851:** Léon Foucault hung a 28 kg ball on a 67 m wire in the Panthéon. With g = 9.81 m/s² such a pendulum takes T = 2π · √(67 m / 9.81 m/s²) ≈ 16.4 s per swing back and forth. Because it is so long and heavy it swings for a very long time, and the turning of the plane can be seen after a short time. Since then many museums and universities have hung their own Foucault pendulums. To keep them from dying down they are driven from outside when needed.

**The same physics in the weather:** the Coriolis force deflects air flows to the right on the northern hemisphere. That is why low-pressure areas there turn anticlockwise around their centre.

**The sidereal day in space:** a satellite that needs exactly one sidereal day for one orbit and circles above the equator on a circular path in the direction of the Earth's rotation seems to stand still in the sky. The next lesson deals with such orbits: "Satellite orbits and geostationary satellites".`
  },
  quiz: [
    {
      q: { de: 'Ein ideales Foucault-Pendel hängt bei φ = 30°. Wie schnell dreht sich seine Schwingungsebene gegenüber dem Boden?', zh: '一个理想的傅科摆挂在 φ = 30° 处。它的摆动平面相对于地面转得多快？', en: 'An ideal Foucault pendulum hangs at φ = 30°. How fast does its swing plane turn relative to the floor?' },
      options: [
        { de: 'etwa 7,5°/h', zh: '约 7.5°/小时', en: 'about 7.5°/h' },
        { de: 'etwa 15°/h', zh: '约 15°/小时', en: 'about 15°/h' },
        { de: 'etwa 13°/h', zh: '约 13°/小时', en: 'about 13°/h' },
        { de: 'gar nicht', zh: '不转', en: 'not at all' }
      ],
      answer: 0,
      explain: { de: 'ω = 15,04°/h · sin 30° = 15,04°/h · 0,5 ≈ 7,5°/h. 15°/h gäbe es am Pol, gar keine Drehung am Äquator.', zh: 'ω = 15.04°/小时 · sin 30° = 15.04°/小时 · 0.5 ≈ 7.5°/小时。15°/小时是极点的值，赤道上则完全不转。', en: 'ω = 15.04°/h · sin 30° = 15.04°/h · 0.5 ≈ 7.5°/h. 15°/h would be the value at the pole, no turning at all at the equator.' }
    },
    {
      q: { de: 'Wie lange braucht die Ebene bei φ = 60° für eine volle Drehung? (sin 60° = 0,866; Sterntag 23,93 h)', zh: '在 φ = 60° 处，平面转一整圈需要多久？（sin 60° = 0.866；恒星日 23.93 小时）', en: 'How long does the plane need for one full turn at φ = 60°? (sin 60° = 0.866; sidereal day 23.93 h)' },
      options: [
        { de: 'etwa 27,6 h', zh: '约 27.6 小时', en: 'about 27.6 h' },
        { de: 'etwa 20,7 h', zh: '约 20.7 小时', en: 'about 20.7 h' },
        { de: 'etwa 47,9 h', zh: '约 47.9 小时', en: 'about 47.9 h' },
        { de: '23,93 h', zh: '23.93 小时', en: '23.93 h' }
      ],
      answer: 0,
      explain: { de: 'T_Ebene = 23,93 h / 0,866 ≈ 27,6 h. Wer mit 0,866 multipliziert, erhält 20,7 h – die Zeit wird aber länger als am Pol, weil die Ebene langsamer dreht.', zh: 'T_Ebene = 23.93 小时 / 0.866 ≈ 27.6 小时。乘以 0.866 会得到 20.7 小时——但这里时间应当比极点更长，因为平面转得更慢。', en: 'T_Ebene = 23.93 h / 0.866 ≈ 27.6 h. Multiplying by 0.866 gives 20.7 h – but the time must be longer than at the pole, because the plane turns more slowly.' }
    },
    {
      q: { de: 'Ein reibungsfreies Pendel schwingt am Nordpol. Wie verhält sich seine Schwingungsebene relativ zu den Sternen?', zh: '一个无摩擦的摆在北极摆动。它的摆动平面相对于恒星如何变化？', en: 'A frictionless pendulum swings at the North Pole. How does its swing plane behave relative to the stars?' },
      options: [
        { de: 'Sie bleibt unverändert.', zh: '保持不变。', en: 'It stays unchanged.' },
        { de: 'Sie dreht sich im Uhrzeigersinn mit 15,04°/h.', zh: '以 15.04°/小时顺时针转动。', en: 'It turns clockwise at 15.04°/h.' },
        { de: 'Sie dreht sich gegen den Uhrzeigersinn mit 15,04°/h.', zh: '以 15.04°/小时逆时针转动。', en: 'It turns anticlockwise at 15.04°/h.' }
      ],
      answer: 0,
      explain: { de: 'Auf das Pendel wirkt keine Kraft quer zur Ebene. Die 15,04°/h gelten nur gegenüber dem Boden, der sich mit der Erde dreht.', zh: '摆上没有垂直于平面的力。15.04°/小时只是相对于随地球转动的地面而言。', en: 'No force acts across the plane on the pendulum. The 15.04°/h applies only relative to the floor, which turns with the Earth.' }
    }
  ],
  ledger: [
    { v: 15.04, calc: () => 360 / 23.93, approx: true, note: 'Earth rotation rate in deg/h' },
    { v: 23.93, calc: () => 23.93, note: 'sidereal day in h (sim SID)' },
    { v: 11.35, calc: () => 360 / 23.93 * Math.sin(49 * Math.PI / 180), approx: true, note: 'rate at 49 deg' },
    { v: 22.7, calc: () => 2 * 360 / 23.93 * Math.sin(49 * Math.PI / 180), approx: true, note: 'turn in 2 h at 49 deg' },
    { v: 113.5, calc: () => 10 * 360 / 23.93 * Math.sin(49 * Math.PI / 180), approx: true, note: 'turn in 10 h at 49 deg' },
    { v: 361, calc: () => 24 * 360 / 23.93, approx: true, note: 'turn in 24 h at pole' },
    { v: 23.9, calc: () => 23.93, approx: true, note: 'full turn at pole, 1 decimal' },
    { v: 0.766, calc: () => Math.sin(50 * Math.PI / 180), approx: true, note: 'sin 50' },
    { v: 11.52, calc: () => 360 / 23.93 * Math.sin(50 * Math.PI / 180), approx: true, note: 'rate at 50 deg' },
    { v: 11.5, calc: () => 360 / 23.93 * Math.sin(50 * Math.PI / 180), approx: true, note: 'rate at 50 deg, rounded' },
    { v: 31.2, calc: () => 23.93 / Math.sin(50 * Math.PI / 180), approx: true, note: 'full turn at 50 deg' },
    { v: 31, calc: () => 23.93 / Math.sin(50 * Math.PI / 180), approx: true, note: 'full turn at 50 deg, rounded' },
    { v: 7.52, calc: () => 360 / 23.93 * 0.5, approx: true, note: 'rate at 30 deg' },
    { v: 7.5, calc: () => 360 / 23.93 * 0.5, approx: true, note: 'rate at 30 deg, rounded' },
    { v: 47.9, calc: () => 23.93 / 0.5, approx: true, note: 'full turn at 30 deg' },
    { v: 48, calc: () => 23.93 / 0.5, approx: true, note: 'full turn at 30 deg, rounded' },
    { v: 16.4, calc: () => 2 * Math.PI * Math.sqrt(67 / 9.81), approx: true, note: 'period of the Panthéon pendulum in s' },
    { v: 27.6, calc: () => 23.93 / 0.866, approx: true, note: 'full turn at 60 deg' },
    { v: 20.7, calc: () => 23.93 * 0.866, approx: true, note: 'wrong calc at 60 deg' }
  ]
});
