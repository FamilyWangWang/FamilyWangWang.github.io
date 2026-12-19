/* M-D13 · Wissen: Dynamischer Auftrieb am Tragflügel / 机翼的升力 / Lift on a wing */
Lab.deep({
  id: 'M-D13',
  lead: {
    de: 'Ein Flügel trägt, weil er die Luft so umlenkt, dass über ihm ein kleinerer Druck herrscht als unter ihm. Dieser Druckunterschied wirkt auf die ganze Flügelfläche und ergibt eine Kraft nach oben, den **dynamischen Auftrieb**. Er wächst mit dem Quadrat der Geschwindigkeit: **F_A = c_A · ½ρv² · A**.',
    zh: '机翼之所以能托起飞机，是因为它把空气这样偏转：机翼上方的压强比下方小。这个压强差作用在整个机翼面上，合成一个向上的力，即**动态升力**。它随速度的平方增大：**F_A = c_A · ½ρv² · A**。',
    en: 'A wing carries because it turns the air so that the pressure above it is lower than below it. This pressure difference acts on the whole wing area and adds up to an upward force, the **dynamic lift**. It grows with the square of the speed: **F_A = c_A · ½ρv² · A**.'
  },
  seen: {
    de: `Im Windkanal strömte Luft (ρ = 1,2 kg/m³) von links an einem Flügelschnitt vorbei. Die Simulation rechnet eine ideale, reibungsfreie Strömung; die Zahl c_A (Auftriebsbeiwert) und die Kraft je Quadratmeter Flügelfläche liest du unter dem Bild ab.

**Symmetrischer Flügel, α = 0°:** c_A = 0. Oben und unten sind die Stromlinien gleich, der Druck ist auf beiden Seiten gleich, die Druckkurven liegen übereinander. Kein Auftrieb.

**Angestellt, α = 8°:** Über dem Flügel rücken die Stromlinien zusammen, dort ist die Luft schneller und der Druck kleiner (blau, besonders stark an der Nase). Darunter ist der Druck etwas größer. Ergebnis: c_A = 0,95. Bei 200 km/h sind das 1770 N je m² Flügelfläche, so viel wie die Gewichtskraft von 180 kg.

So wächst der Auftrieb mit dem Anstellwinkel (symmetrischer Flügel, 200 km/h):

<table><tr><th>α</th><th>c_A</th><th>Auftrieb je m²</th></tr><tr><td>0°</td><td>0</td><td>0 N</td></tr><tr><td>4°</td><td>0,48</td><td>890 N</td></tr><tr><td>8°</td><td>0,95</td><td>1770 N</td></tr><tr><td>12°</td><td>1,43</td><td>2640 N</td></tr></table>

**Gewölbtes Profil, α = 0°:** c_A = 0,50, also schon bei waagerechter Anströmung Auftrieb (920 N je m² bei 200 km/h). Die Vorhersage „Ja, nach oben“ war richtig.

**Geschwindigkeit:** Bei α = 4° hast du 150 km/h und 300 km/h verglichen: rund 500 N gegen 1990 N je m². Doppelte Geschwindigkeit, vierfacher Auftrieb.`,
    zh: `在风洞里，空气（ρ = 1.2 kg/m³）从左边流过一段翼剖面。模拟计算的是理想的、无摩擦的流动；升力系数 c_A 和每平方米机翼面积上的力，你可以在图下方读到。

**对称机翼，α = 0°：** c_A = 0。上下两侧流线相同，两侧压强相同，压强曲线重合。没有升力。

**有迎角，α = 8°：** 机翼上方流线变密，那里空气更快、压强更小（蓝色，前缘处尤其强）。下方压强略大。结果：c_A = 0.95。在 200 km/h 时，每平方米机翼面积上的升力为 1770 N，相当于 180 kg 物体的重力。

升力随迎角这样增大（对称机翼，200 km/h）：

<table><tr><th>α</th><th>c_A</th><th>每 m² 升力</th></tr><tr><td>0°</td><td>0</td><td>0 N</td></tr><tr><td>4°</td><td>0.48</td><td>890 N</td></tr><tr><td>8°</td><td>0.95</td><td>1770 N</td></tr><tr><td>12°</td><td>1.43</td><td>2640 N</td></tr></table>

**弯曲翼型，α = 0°：** c_A = 0.50，即气流水平吹来时就已有升力（200 km/h 时每 m² 为 920 N）。预测“有，向上”是对的。

**速度：** 在 α = 4° 时你比较了 150 km/h 和 300 km/h：每 m² 约 500 N 对 1990 N。速度加倍，升力变为 4 倍。`,
    en: `In the wind tunnel, air (ρ = 1.2 kg/m³) flowed from the left past a section of a wing. The simulation calculates an ideal, frictionless flow; the number c_A (lift coefficient) and the force per square metre of wing area are shown below the picture.

**Symmetric wing, α = 0°:** c_A = 0. The streamlines are the same above and below, the pressure is the same on both sides, the pressure curves lie on top of each other. No lift.

**Tilted, α = 8°:** above the wing the streamlines move closer together; there the air is faster and the pressure lower (blue, especially strong at the nose). Below, the pressure is a little higher. Result: c_A = 0.95. At 200 km/h that is 1770 N per m² of wing area, as much as the weight force of 180 kg.

This is how the lift grows with the angle of attack (symmetric wing, 200 km/h):

<table><tr><th>α</th><th>c_A</th><th>Lift per m²</th></tr><tr><td>0°</td><td>0</td><td>0 N</td></tr><tr><td>4°</td><td>0.48</td><td>890 N</td></tr><tr><td>8°</td><td>0.95</td><td>1770 N</td></tr><tr><td>12°</td><td>1.43</td><td>2640 N</td></tr></table>

**Cambered profile, α = 0°:** c_A = 0.50, so there is lift even when the air arrives horizontally (920 N per m² at 200 km/h). The prediction "Yes, upwards" was right.

**Speed:** at α = 4° you compared 150 km/h and 300 km/h: about 500 N against 1990 N per m². Twice the speed, four times the lift.`
  },
  why: {
    de: `Es gibt zwei gleichwertige Beschreibungen derselben Kraft.

**Druckbild:** Die Luft muss dem Flügel folgen. Am angestellten oder gewölbten Flügel entsteht dadurch um das Profil eine Strömung, die oben schneller und unten langsamer ist als die Anströmung. Wo die Luft schneller ist, ist der Druck kleiner. Das beschreibt das [[bernoulli|Gesetz von Bernoulli]] entlang einer Stromlinie: p + ½ρv² = konstant. Der Druck auf der Oberseite sinkt, der Druck auf der Unterseite steigt etwas. Die Summe der Druckkräfte auf alle Flächenstücke zeigt nach oben. Der größte Teil kommt vom Sog oben.

**Impulsbild:** Der Flügel lenkt die anströmende Luft nach unten ab. Die Luft bekommt dabei einen Impuls nach unten, also drückt sie mit der entgegengesetzten Kraft den Flügel nach oben (Wechselwirkungsprinzip). Das Druckbild und das Impulsbild liefern bei richtiger Rechnung dasselbe F_A; das eine ist keine „bessere“ Erklärung als das andere.

**Warum die Strömung so wird:** Das Profil hat eine scharfe Hinterkante. Die Luft kann sie nicht umströmen, sondern verlässt sie glatt (Kutta-Bedingung). Das legt die Zirkulation Γ fest, einen Kreisstrom, der sich der Anströmung überlagert und oben beschleunigt, unten bremst. Die Simulation benutzt genau das: Γ = 4π · V · a · sin(α + β), c_A = 2Γ / (V · c) (V Anströmgeschwindigkeit, a eine Längengröße des Profils, c die Profiltiefe, β der Wölbungswinkel). Bei symmetrischem Profil ist β = 0, bei α = 0° wird Γ = 0 und damit c_A = 0. Die Wölbung entspricht einem β > 0: Es bleibt Auftrieb bei α = 0°.

**Warum v²:** Der Druckunterschied entsteht aus dem Unterschied von ½ρv² zwischen den Seiten, und die Strömungsgeschwindigkeiten oben und unten sind proportional zur Fluggeschwindigkeit. Also wächst Δp mit v². Dasselbe gilt für ½ρv² als Maß für die Bewegungsenergie der Luft je m³: Es heißt **Staudruck**.

**Grenze des Modells:** Das Modell kennt keine Reibung. In echter Luft löst sich bei zu großem α die Strömung von der Oberseite ab (bei vielen Profilen ab etwa 15°) – der Auftrieb bricht ein. Das ist der Strömungsabriss.`,
    zh: `同一个力有两种等价的描述。

**压强图像：** 空气必须沿着机翼流动。在有迎角或有弯度的机翼周围，因此形成这样的流动：上方比来流更快，下方更慢。空气越快，压强越小。这一点由沿流线的[[bernoulli]]描述：p + ½ρv² = 常数。上表面压强降低，下表面压强略有升高。所有面元上的压力之和向上。其中大部分来自上方的吸力。

**动量图像：** 机翼把来流空气向下偏转。空气因此获得向下的动量，于是以相反方向的力把机翼向上推（作用与反作用）。计算无误时，压强图像和动量图像给出同一个 F_A；其中一种并不比另一种“更好”。

**流动为什么会这样：** 翼型的后缘是尖的。空气不能绕过它，而是平滑地离开（库塔条件）。这就确定了环量 Γ——一个叠加在来流上的环流，使上方加速、下方减速。模拟用的正是这个：Γ = 4π · V · a · sin(α + β)，c_A = 2Γ / (V · c)（V 为来流速度，a 为翼型的一个长度参数，c 为翼弦长，β 为弯度角）。对称翼型 β = 0，α = 0° 时 Γ = 0，所以 c_A = 0。弯度相当于 β > 0：α = 0° 时仍有升力。

**为什么是 v²：** 压强差来自两侧 ½ρv² 的差，而上下两侧的流速都与飞行速度成正比。所以 Δp 随 v² 增大。½ρv² 也可看作每立方米空气的动能，称为**动压**。

**模型的界限：** 模型没有摩擦。在真实空气中，迎角过大时气流从上表面分离（许多翼型在大约 15° 以上）——升力骤降。这就是失速。`,
    en: `There are two equivalent descriptions of the same force.

**Pressure picture:** the air has to follow the wing. At a tilted or cambered wing this creates a flow around the profile that is faster above and slower below than the oncoming air. Where the air is faster, the pressure is lower. [[bernoulli|Bernoulli's law]] describes this along a streamline: p + ½ρv² = constant. The pressure on the upper side drops, the pressure on the lower side rises a little. The sum of the pressure forces on all surface pieces points upwards. Most of it comes from the suction on top.

**Momentum picture:** the wing turns the oncoming air downwards. The air gains downward momentum, so it pushes the wing up with the opposite force (action and reaction). Calculated correctly, the pressure picture and the momentum picture give the same F_A; neither is a "better" explanation than the other.

**Why the flow looks like this:** the profile has a sharp trailing edge. The air cannot flow round it, it leaves smoothly (Kutta condition). This fixes the circulation Γ, a circular flow added to the oncoming flow that speeds the air up on top and slows it down below. The simulation uses exactly this: Γ = 4π · V · a · sin(α + β), c_A = 2Γ / (V · c) (V oncoming speed, a a length parameter of the profile, c the chord length, β the camber angle). A symmetric profile has β = 0, at α = 0° Γ = 0 and so c_A = 0. Camber corresponds to β > 0: there is still lift at α = 0°.

**Why v²:** the pressure difference comes from the difference of ½ρv² between the two sides, and the flow speeds above and below are proportional to the airspeed. So Δp grows with v². ½ρv² can also be seen as the kinetic energy of the air per cubic metre; it is called the **dynamic pressure**.

**Limit of the model:** the model has no friction. In real air the flow separates from the upper side at too large an α (for many profiles above about 15°) – the lift collapses. That is the stall.`
  },
  formula: {
    intro: {
      de: 'Der Auftrieb ist der Druckunterschied mal die Fläche. Der Druckunterschied ist ein Vielfaches des Staudrucks ½ρv²; dieses Vielfache steckt im Auftriebsbeiwert c_A.',
      zh: '升力就是压强差乘以面积。压强差是动压 ½ρv² 的若干倍；这个倍数就包含在升力系数 c_A 里。',
      en: 'The lift is the pressure difference times the area. The pressure difference is a multiple of the dynamic pressure ½ρv²; this multiple is contained in the lift coefficient c_A.'
    },
    eq: 'F_A = c_A · ½ · ρ · v² · A',
    read: {
      de: 'Auftriebskraft gleich Auftriebsbeiwert mal ein halb Rho mal v Quadrat mal Flügelfläche.',
      zh: '升力等于升力系数乘以二分之一 ρ 乘 v 的平方，再乘机翼面积。',
      en: 'lift equals lift coefficient times one half rho times v squared times wing area.'
    },
    symbols: [
      ['F_A', { de: 'Auftriebskraft in Newton (N), senkrecht zur Anströmung', zh: '升力，单位牛顿（N），垂直于来流', en: 'lift force in newtons (N), perpendicular to the oncoming flow' }],
      ['c_A', { de: 'Auftriebsbeiwert (ohne Einheit); hängt von Profil und Anstellwinkel ab', zh: '升力系数（无单位）；取决于翼型和迎角', en: 'lift coefficient (no unit); depends on profile and angle of attack' }],
      ['ρ', { de: 'Dichte der Luft in kg/m³ (hier 1,2 kg/m³)', zh: '空气密度，单位 kg/m³（这里 1.2 kg/m³）', en: 'density of air in kg/m³ (here 1.2 kg/m³)' }],
      ['v', { de: 'Geschwindigkeit der Anströmung in m/s (km/h durch 3,6 teilen)', zh: '来流速度，单位 m/s（km/h 除以 3.6）', en: 'speed of the oncoming air in m/s (divide km/h by 3.6)' }],
      ['A', { de: 'Flügelfläche in m²', zh: '机翼面积，单位 m²', en: 'wing area in m²' }]
    ],
    example: {
      de: `**Die Messung aus dem Experiment (α = 4°, symmetrisch, A = 1 m², c_A = 0,478):**

150 km/h: v = 150 / 3,6 m/s = 41,7 m/s. Staudruck ½ρv² = 0,5 · 1,2 kg/m³ · (41,7 m/s)² ≈ 1042 N/m². F_A = 0,478 · 1042 N ≈ **500 N**.

300 km/h: v = 83,3 m/s, ½ρv² ≈ 4167 N/m². F_A = 0,478 · 4167 N ≈ **1990 N**.

Verhältnis: 1990 / 500 ≈ 4, denn (83,3 / 41,7)² = 2² = 4.

**Wie groß muss die Fläche sein?** Ein Flugzeug von 2000 kg hat die Gewichtskraft 19 620 N. Im waagerechten Flug bei 200 km/h (v = 55,6 m/s, ½ρv² ≈ 1852 N/m²) und c_A = 0,95 trägt jeder m² 1852 N/m² · 0,95 ≈ 1760 N. Nötig: A = 19 620 N / 1760 N/m² ≈ **11 m²**.`,
      zh: `**实验中的测量（α = 4°，对称，A = 1 m²，c_A = 0.478）：**

150 km/h：v = 150 / 3.6 m/s = 41.7 m/s。动压 ½ρv² = 0.5 · 1.2 kg/m³ · (41.7 m/s)² ≈ 1042 N/m²。F_A = 0.478 · 1042 N ≈ **500 N**。

300 km/h：v = 83.3 m/s，½ρv² ≈ 4167 N/m²。F_A = 0.478 · 4167 N ≈ **1990 N**。

比值：1990 / 500 ≈ 4，因为 (83.3 / 41.7)² = 2² = 4。

**面积要多大？** 一架 2000 kg 的飞机重力为 19 620 N。在 200 km/h（v = 55.6 m/s，½ρv² ≈ 1852 N/m²）平飞、c_A = 0.95 时，每 m² 机翼承担 1852 N/m² · 0.95 ≈ 1760 N。所需面积：A = 19 620 N / 1760 N/m² ≈ **11 m²**。`,
      en: `**The measurement from the experiment (α = 4°, symmetric, A = 1 m², c_A = 0.478):**

150 km/h: v = 150 / 3.6 m/s = 41.7 m/s. Dynamic pressure ½ρv² = 0.5 · 1.2 kg/m³ · (41.7 m/s)² ≈ 1042 N/m². F_A = 0.478 · 1042 N ≈ **500 N**.

300 km/h: v = 83.3 m/s, ½ρv² ≈ 4167 N/m². F_A = 0.478 · 4167 N ≈ **1990 N**.

Ratio: 1990 / 500 ≈ 4, because (83.3 / 41.7)² = 2² = 4.

**How large must the area be?** A plane of 2000 kg has a weight force of 19,620 N. In level flight at 200 km/h (v = 55.6 m/s, ½ρv² ≈ 1852 N/m²) and c_A = 0.95, each m² carries 1852 N/m² · 0.95 ≈ 1760 N. Needed: A = 19,620 N / 1760 N/m² ≈ **11 m²**.`
    },
    deeper: {
      de: 'Warum wird der Druckunterschied bei doppelter Anströmgeschwindigkeit genau 4-mal so groß? Die Bernoulli-Gleichung beschreibt die Differenz Δp = ½ρ(v_oben² − v_unten²). Sind v_oben und v_unten beide proportional zur Anströmgeschwindigkeit V, dann ist Δp proportional zu V². Bei den Zahlen aus dem Experiment ist das bei ruhig strömender, nicht zusammendrückbarer Luft genau erfüllt. Erst nahe der Schallgeschwindigkeit (kompressible Strömung) gilt die einfache Beziehung nicht mehr.',
      zh: '为什么来流速度加倍时压强差正好变为 4 倍？伯努利方程给出 Δp = ½ρ(v_上² − v_下²)。如果 v_上 和 v_下 都与来流速度 V 成正比，Δp 就与 V² 成正比。对实验中的数据，在平稳、不可压缩的气流里这一点严格成立。只有接近声速（可压缩流动）时，这个简单关系才不再适用。',
      en: 'Why is the pressure difference exactly 4 times as large at twice the flow speed? Bernoulli\'s equation gives Δp = ½ρ(v_top² − v_bottom²). If v_top and v_bottom are both proportional to the oncoming speed V, then Δp is proportional to V². For the numbers of the experiment this holds exactly for smooth, incompressible air. Only close to the speed of sound (compressible flow) does the simple relation fail.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Luft über dem Flügel hat den längeren Weg und muss gleichzeitig an der Hinterkante ankommen wie die Luft darunter – deshalb ist sie schneller.“', zh: '“机翼上方的空气路程更长，必须和下方的空气同时到达后缘，所以更快。”', en: '"The air above the wing has the longer way and has to reach the trailing edge at the same time as the air below – so it is faster."' },
      fix: {
        de: 'Diese „Gleiche-Laufzeit-Erklärung“ ist falsch. Es gibt keinen Grund, warum zwei benachbarte Luftteilchen gleichzeitig hinten ankommen müssen, und in der Rechnung und in Messungen kommt die Luft oben deutlich **früher** an. Auch ein symmetrisches Profil hat oben und unten gleich lange Wege und trägt trotzdem, sobald es angestellt ist. Maßgeblich ist das Strömungsfeld: Die Luft wird umgelenkt, die Hinterkante bestimmt die Zirkulation.',
        zh: '这种“等时到达”的解释是错的。没有任何理由要求相邻的两个空气微团同时到达后缘；计算和测量都表明上方的空气到达得明显**更早**。对称翼型上下路程一样长，只要有迎角照样产生升力。关键在于整个流场：空气被偏转，后缘决定环量。',
        en: 'This "equal transit time" explanation is wrong. There is no reason why two neighbouring air parcels should reach the trailing edge at the same time, and in calculations and measurements the air on top arrives clearly **earlier**. A symmetric profile has equally long paths above and below and still carries as soon as it is tilted. What counts is the whole flow field: the air is turned, and the trailing edge fixes the circulation.'
      }
    },
    {
      claim: { de: '„Ein Flügel braucht eine gewölbte Oberseite, sonst gibt es keinen Auftrieb.“', zh: '“机翼必须上表面弯曲，否则没有升力。”', en: '"A wing needs a curved upper side, otherwise there is no lift."' },
      fix: {
        de: 'Der symmetrische Flügel in der Simulation hat bei α = 8° c_A = 0,95. Auch ein flaches Brett trägt, wenn es angestellt ist. Die Wölbung verschiebt nur die Kurve: Bei α = 0° gibt sie schon c_A = 0,50.',
        zh: '模拟中的对称机翼在 α = 8° 时 c_A = 0.95。一块平板只要有迎角也能产生升力。弯度只是把曲线整体抬高：α = 0° 时已有 c_A = 0.50。',
        en: 'The symmetric wing in the simulation has c_A = 0.95 at α = 8°. Even a flat board carries when it is tilted. Camber only shifts the curve: at α = 0° it already gives c_A = 0.50.'
      }
    },
    {
      claim: { de: '„Doppelte Geschwindigkeit bedeutet doppelten Auftrieb.“', zh: '“速度加倍，升力也加倍。”', en: '"Twice the speed means twice the lift."' },
      fix: {
        de: 'Der Auftrieb hängt von v² ab. Bei gleichem Profil, gleichem Anstellwinkel und gleicher Dichte hat doppeltes v den 4-fachen Auftrieb (500 N → 1990 N), 3-faches v den 9-fachen.',
        zh: '升力与 v² 有关。翼型、迎角和空气密度都不变时，v 加倍使升力变为 4 倍（500 N → 1990 N），v 变为 3 倍则升力变为 9 倍。',
        en: 'The lift depends on v². With the same profile, the same angle of attack and the same density, doubling v makes the lift 4 times as large (500 N → 1990 N), 3 times v makes it 9 times as large.'
      }
    },
    {
      claim: { de: '„Je größer der Anstellwinkel, desto mehr Auftrieb – ohne Grenze.“', zh: '“迎角越大，升力越大，没有上限。”', en: '"The larger the angle of attack, the more lift – without limit."' },
      fix: {
        de: 'Das gilt nur im reibungsfreien Modell (c_A = 1,43 bei 12°). In echter Luft reißt die Strömung bei zu großem α ab, bei vielen Profilen ab etwa 15°, und der Auftrieb sinkt stark: Strömungsabriss.',
        zh: '这只在无摩擦的模型里成立（12° 时 c_A = 1.43）。在真实空气中，迎角过大时气流分离，许多翼型大约在 15° 以上，升力急剧下降：失速。',
        en: 'That holds only in the frictionless model (c_A = 1.43 at 12°). In real air the flow separates at too large an α, for many profiles above about 15°, and the lift drops sharply: stall.'
      }
    }
  ],
  life: {
    de: `**Flugzeuge:** Beim Start und bei der Landung ist v klein. Damit F_A trotzdem das Gewicht trägt, fahren die Piloten Landeklappen aus und vergrößern so Wölbung und Fläche, also c_A. Im Reiseflug ist v groß und c_A klein.

**Natur:** Vögel stellen ihre Flügel an und ändern die Wölbung; wer genau hinschaut, sieht beim Landen die Federn aufgefächert.

**Segeln und Windräder:** Ein Segel, das schräg angeströmt wird, wirkt wie ein senkrecht stehender Flügel; sein „Auftrieb“ zeigt dann zur Seite und nach vorn. Ein Rotorblatt einer Windkraftanlage ist ein Flügel im Kreis.

**Rennwagen:** Der Heckflügel ist ein umgedrehter Flügel: Seine Kraft zeigt nach unten und drückt das Auto auf die Straße.

**Wie es weitergeht:** In der nächsten Lektion, „Die Corioliskraft auf der Drehscheibe“, wechselst du das Bezugssystem: Du betrachtest Bewegungen von einer rotierenden Scheibe aus.`,
    zh: `**飞机：** 起飞和降落时 v 较小。为了让 F_A 仍能托起重量，飞行员放下襟翼，增大弯度和面积，也就增大了 c_A。巡航时 v 大、c_A 小。

**自然界：** 鸟类调整翅膀的迎角和弯度；仔细观察，降落时可以看到羽毛展开。

**帆船和风力机：** 受到斜向气流的帆像一个竖直的机翼，它的“升力”指向侧面和前方。风力发电机的叶片就是一个在圆周上运动的机翼。

**赛车：** 尾翼是一个倒置的机翼：它的力向下，把车压在路面上。

**接下来：** 下一课“转盘上的科里奥利力”中，你要换一个参考系：从旋转的圆盘上观察运动。`,
    en: `**Aeroplanes:** at take-off and landing v is small. For F_A to carry the weight anyway, pilots extend the flaps and so increase camber and area, and thus c_A. In cruise v is large and c_A small.

**Nature:** birds adjust the angle and the camber of their wings; look closely when one lands and you see the feathers fanned out.

**Sailing and wind turbines:** a sail meeting the wind at an angle acts like an upright wing; its "lift" points sideways and forwards. A rotor blade of a wind turbine is a wing moving in a circle.

**Racing cars:** the rear wing is an upside-down wing: its force points downwards and presses the car onto the road.

**What comes next:** in the next lesson, "The Coriolis force on a turntable", you change the frame of reference: you look at motion from a rotating disc.`
  },
  quiz: [
    {
      q: { de: 'Die Luft strömt über einen Flügel mit 70 m/s, darunter mit 60 m/s (Luftdichte 1,2 kg/m³, Höhenunterschied vernachlässigt, nicht zusammendrückbar). Wie groß ist der Druckunterschied nach Bernoulli?', zh: '空气在机翼上方以 70 m/s、下方以 60 m/s 流过（空气密度 1.2 kg/m³，忽略高度差，不可压缩）。根据伯努利原理，压强差是多少？', en: 'Air flows over a wing at 70 m/s and below it at 60 m/s (air density 1.2 kg/m³, height difference neglected, incompressible). What is the pressure difference by Bernoulli?' },
      options: [
        { de: '780 Pa', zh: '780 Pa', en: '780 Pa' },
        { de: '60 Pa', zh: '60 Pa', en: '60 Pa' },
        { de: '7800 Pa', zh: '7800 Pa', en: '7800 Pa' }
      ],
      answer: 0,
      explain: { de: 'Δp = ½ρ(v_oben² − v_unten²) = 0,5 · 1,2 kg/m³ · (4900 − 3600) m²/s² = 780 Pa. Die 60 Pa entstehen, wenn man erst die Differenz der Geschwindigkeiten bildet und dann quadriert; das ist falsch.', zh: 'Δp = ½ρ(v_上² − v_下²) = 0.5 · 1.2 kg/m³ · (4900 − 3600) m²/s² = 780 Pa。若先求速度之差再平方，就得到 60 Pa，这是错的。', en: 'Δp = ½ρ(v_top² − v_bottom²) = 0.5 · 1.2 kg/m³ · (4900 − 3600) m²/s² = 780 Pa. You get 60 Pa if you subtract the speeds first and then square; that is wrong.' }
    },
    {
      q: { de: 'Ein Flügel erzeugt bei 100 km/h einen Auftrieb von 800 N. Profil, Anstellwinkel, Fläche und Luftdichte bleiben gleich, die Geschwindigkeit wird 200 km/h. Wie groß ist F_A?', zh: '一个机翼在 100 km/h 时产生 800 N 的升力。翼型、迎角、面积和空气密度都不变，速度变为 200 km/h。F_A 是多少？', en: 'A wing produces a lift of 800 N at 100 km/h. Profile, angle of attack, area and air density stay the same, the speed becomes 200 km/h. What is F_A?' },
      options: [
        { de: '3200 N', zh: '3200 N', en: '3200 N' },
        { de: '1600 N', zh: '1600 N', en: '1600 N' },
        { de: '800 N', zh: '800 N', en: '800 N' },
        { de: '6400 N', zh: '6400 N', en: '6400 N' }
      ],
      answer: 0,
      explain: { de: 'F_A ist proportional zu v². Doppelte Geschwindigkeit ergibt den Faktor 4: 4 · 800 N = 3200 N. 1600 N wäre das 2-Fache, 6400 N das 8-Fache.', zh: 'F_A 与 v² 成正比。速度加倍，系数为 4：4 · 800 N = 3200 N。1600 N 只是 2 倍，6400 N 是 8 倍。', en: 'F_A is proportional to v². Twice the speed gives a factor of 4: 4 · 800 N = 3200 N. 1600 N would be 2 times, 6400 N 8 times.' }
    },
    {
      q: { de: 'Welche der folgenden Aussagen über den Auftrieb ist **falsch**?', zh: '关于升力，下列哪一种说法是**错**的？', en: 'Which of the following statements about lift is **wrong**?' },
      options: [
        { de: 'Die Luft über dem Flügel hat den längeren Weg und muss gleichzeitig mit der unteren Luft hinten ankommen, darum ist sie schneller.', zh: '机翼上方的空气路程更长，必须与下方的空气同时到达后缘，所以更快。', en: 'The air above the wing has the longer way and must reach the rear at the same time as the air below, so it is faster.' },
        { de: 'Der Flügel lenkt die Luft nach unten ab; die Gegenkraft der Luft trägt den Flügel.', zh: '机翼把空气向下偏转；空气的反作用力托起机翼。', en: 'The wing deflects the air downwards; the reaction force of the air carries the wing.' },
        { de: 'Bei gleicher Fläche und Geschwindigkeit trägt ein Flügel mit größerem c_A mehr.', zh: '面积和速度相同时，c_A 更大的机翼承载更多。', en: 'With the same area and speed, a wing with a larger c_A carries more.' }
      ],
      answer: 0,
      explain: { de: 'Die Gleiche-Laufzeit-Erklärung stimmt nicht: Die Luft oben kommt früher hinten an. Die beiden anderen Aussagen stimmen und gehören zur Formel F_A = c_A · ½ρv² · A.', zh: '“等时到达”的解释不成立：上方的空气更早到达后方。另外两个说法是对的，也与公式 F_A = c_A · ½ρv² · A 一致。', en: 'The equal-transit-time explanation is not true: the air on top arrives at the rear earlier. The other two statements are right and fit the formula F_A = c_A · ½ρv² · A.' }
    }
  ],
  ledger: [
    { v: 1.2, calc: () => 1.2, note: 'air density kg/m3 (sim RHOA)' },
    { v: 0.95, calc: () => 0.9539, approx: true, note: 'c_A at 8 deg (2 decimals)' },
    { v: 0.48, calc: () => 0.4781, approx: true, note: 'c_A at 4 deg' },
    { v: 0.478, calc: () => 0.4781, approx: true, note: 'c_A at 4 deg (3 decimals)' },
    { v: 1.43, calc: () => 1.4251, approx: true, note: 'c_A at 12 deg' },
    { v: 0.5, calc: () => 0.4985, approx: true, note: 'c_A cambered at 0 deg' },
    { v: 0.50, calc: () => 0.4985, approx: true, note: 'c_A cambered at 0 deg' },
    { v: 1770, calc: () => 1766.6, approx: true, note: 'lift/m2 at 8 deg, 200 km/h (rounded to 10)' },
    { v: 180, calc: () => 1766.6 / 9.81, approx: true, note: 'kg equivalent at 8 deg, 200 km/h' },
    { v: 890, calc: () => 885.4, approx: true, note: 'lift/m2 at 4 deg, 200 km/h' },
    { v: 2640, calc: () => 2639.1, approx: true, note: 'lift/m2 at 12 deg, 200 km/h' },
    { v: 920, calc: () => 923.1, approx: true, note: 'lift/m2 cambered 0 deg, 200 km/h' },
    { v: 500, calc: () => 498.1, approx: true, note: 'lift/m2 at 4 deg, 150 km/h' },
    { v: 1990, calc: () => 1992.2, approx: true, note: 'lift/m2 at 4 deg, 300 km/h' },
    { v: 41.7, calc: () => 150 / 3.6, approx: true, note: '150 km/h in m/s' },
    { v: 83.3, calc: () => 300 / 3.6, approx: true, note: '300 km/h in m/s' },
    { v: 55.6, calc: () => 200 / 3.6, approx: true, note: '200 km/h in m/s' },
    { v: 1042, calc: () => 0.5 * 1.2 * (150 / 3.6) ** 2, approx: true, note: 'dynamic pressure at 150 km/h' },
    { v: 4167, calc: () => 0.5 * 1.2 * (300 / 3.6) ** 2, approx: true, note: 'dynamic pressure at 300 km/h' },
    { v: 1852, calc: () => 0.5 * 1.2 * (200 / 3.6) ** 2, approx: true, note: 'dynamic pressure at 200 km/h' },
    { v: 4, calc: () => (300 / 150) ** 2, note: 'lift ratio for doubled speed' },
    { v: 2, calc: () => 300 / 150, note: 'speed ratio' },
    { v: 19620, calc: () => 2000 * 9.81, note: 'weight force of 2000 kg' },
    { v: 1760, calc: () => 1852 * 0.95, approx: true, note: 'lift per m2 at 200 km/h, c_A 0.95' },
    { v: 11, calc: () => 19620 / 1760, approx: true, note: 'wing area needed' },
    { v: 780, calc: () => 0.5 * 1.2 * (70 ** 2 - 60 ** 2), note: 'quiz 1' },
    { v: 4900, calc: () => 70 ** 2, note: '70 squared' },
    { v: 3600, calc: () => 60 ** 2, note: '60 squared' },
    { v: 60, calc: () => 0.5 * 1.2 * (70 - 60) ** 2, note: 'wrong option: squared difference' },
    { v: 7800, calc: () => 10 * 780, note: 'distractor' },
    { v: 3200, calc: () => 4 * 800, note: 'quiz 2' },
    { v: 1600, calc: () => 2 * 800, note: 'quiz 2 distractor' },
    { v: 6400, calc: () => 8 * 800, note: 'quiz 2 distractor' },
    { v: 9, calc: () => 3 ** 2, note: 'tripled speed' }
  ]
});
