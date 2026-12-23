/* E-D22 · Wissen: Der Faradaysche Käfig / 法拉第笼 / The Faraday cage */
Lab.deep({
  id: 'E-D22',
  lead: {
    de: 'Im Inneren eines Leiters – und im ladungsfreien Hohlraum einer leitenden Hülle – ist ein [[elektrisches_feld|elektrisches Feld]] im Gleichgewicht null. Verschiebbare Elektronen sammeln sich durch [[influenz|Influenz]] so an der Oberfläche, dass ihr Gegenfeld das äußere Feld innen genau aufhebt. Das macht einen **[[faraday_kaefig|Faradayschen Käfig]]** aus: Auch ein Drahtgitter schirmt sein Inneres ab.',
    zh: '处于静电平衡时，导体内部——以及导电外壳所围住的、内部无电荷的空腔——的[[elektrisches_feld]]为零。可自由移动的电子通过[[influenz]]聚集到表面，它们的反向电场在内部恰好抵消外电场。这就是**[[faraday_kaefig]]**的原理：连金属网也能屏蔽它的内部。',
    en: 'Inside a conductor – and in the charge-free cavity of a conducting shell – the [[elektrisches_feld|electric field]] is zero in equilibrium. Mobile electrons gather on the surface by [[influenz|induction]] so that their counter-field exactly cancels the outside field inside. That is what makes a **[[faraday_kaefig|Faraday cage]]**: even a wire mesh shields its interior.'
  },
  seen: {
    de: `Zwischen zwei großen Platten (oben +, unten −) herrschte ein [[homogenes_feld|homogenes Feld]] von E₀ = 10 kV/m. Die grüne Sonde zeigte auf der senkrechten Mittelachse überall 10 kV/m.

Dann kam eine ungeladene Hohlkugel aus Metall (Radius 0,35 m) in die Mitte. Mit der Sonde im Inneren hast du **0 kV/m** abgelesen. Außen sah das Bild ganz anders aus: Die Elektronen waren nach oben gewandert (blau), unten blieb positive Ladung (rot), und die Feldlinien drängten sich auf die Kugel zu. Das Ergebnis deiner Messungen:

<table><tr><th>Gegenstand</th><th>Sondenort</th><th>Feldstärke</th></tr><tr><td>keiner</td><td>überall</td><td>10 kV/m</td></tr><tr><td>Metallkugel</td><td>innen</td><td>0 kV/m</td></tr><tr><td>Metallkugel</td><td>0,4 m über dem Mittelpunkt</td><td>23,4 kV/m</td></tr><tr><td>Metallkugel</td><td>direkt an der Oberseite (0,35 m)</td><td>30 kV/m</td></tr><tr><td>Drahtkäfig</td><td>innen</td><td>praktisch 0 kV/m</td></tr><tr><td>Kunststoffkugel</td><td>innen</td><td>5 kV/m</td></tr></table>

Zuletzt hast du die Metallkugel zusätzlich mit 300 nC geladen: Innen blieb es bei 0 kV/m. Die Ladung saß auf der äußeren Oberfläche.`,
    zh: `两块大平板之间（上 +，下 −）有一个 E₀ = 10 kV/m 的[[homogenes_feld]]。绿色探针在竖直中轴线上处处显示 10 kV/m。

然后在中间放入一个不带电的空心金属球（半径 0.35 m）。探针放在球内时，你读到 **0 kV/m**。球外的情形完全不同：电子移到了上侧（蓝色），下侧留下正电荷（红色），电场线向球面挤拢。你的测量结果：

<table><tr><th>物体</th><th>探针位置</th><th>场强</th></tr><tr><td>无</td><td>处处</td><td>10 kV/m</td></tr><tr><td>金属球</td><td>内部</td><td>0 kV/m</td></tr><tr><td>金属球</td><td>球心上方 0.4 m</td><td>23.4 kV/m</td></tr><tr><td>金属球</td><td>紧贴顶部表面（0.35 m）</td><td>30 kV/m</td></tr><tr><td>金属丝笼</td><td>内部</td><td>几乎为 0 kV/m</td></tr><tr><td>塑料球</td><td>内部</td><td>5 kV/m</td></tr></table>

最后你又给金属球充上 300 nC 电荷：内部仍是 0 kV/m。电荷位于外表面。`,
    en: `Between two large plates (top +, bottom −) there was a [[homogenes_feld|uniform field]] of E₀ = 10 kV/m. The green probe showed 10 kV/m everywhere on the vertical centre line.

Then an uncharged hollow metal sphere (radius 0.35 m) was put in the middle. With the probe inside you read **0 kV/m**. Outside, the picture looked very different: the electrons had moved to the top (blue), positive charge was left at the bottom (red), and the field lines crowded onto the sphere. The results of your measurements:

<table><tr><th>Object</th><th>Probe position</th><th>Field strength</th></tr><tr><td>none</td><td>everywhere</td><td>10 kV/m</td></tr><tr><td>metal sphere</td><td>inside</td><td>0 kV/m</td></tr><tr><td>metal sphere</td><td>0.4 m above the centre</td><td>23.4 kV/m</td></tr><tr><td>metal sphere</td><td>right at the top (0.35 m)</td><td>30 kV/m</td></tr><tr><td>wire cage</td><td>inside</td><td>practically 0 kV/m</td></tr><tr><td>plastic sphere</td><td>inside</td><td>5 kV/m</td></tr></table>

Finally you also charged the metal sphere with 300 nC: the inside stayed at 0 kV/m. The charge sat on the outer surface.`
  },
  why: {
    de: `Ein [[leiter|Leiter]] enthält frei bewegliche Elektronen. Läge im Metall ein Feld, so würde es sie sofort in Bewegung setzen. Die Verschiebung hört erst auf, wenn die Kraft auf jedes Elektron null ist – also **E = 0 im Metall**. Das ist die Bedingung für das Gleichgewicht, und sie legt alles Weitere fest.

Beim Einschalten des äußeren Feldes laufen deshalb Elektronen zur Oberseite, bis ihr eigenes Feld im Inneren das äußere gerade aufhebt. Die Schicht aus Influenzladung ist dünn, nur wenige Atomlagen. Sie wirkt wie ein Gegenfeld, das genau so groß ist wie nötig.

Aus E = 0 im Metall folgt zweierlei. Erstens: **Feldlinien enden senkrecht an der Oberfläche.** Gäbe es ein Feld längs der Oberfläche, würde es die Elektronen weiter verschieben. Zweitens: **Überschussladung sitzt außen.** Nach dem Satz von Gauß ist der [[elektrischer_fluss|Fluss]] durch eine Fläche im Metall null, weil dort E = 0 gilt – also schließt sie keine Ladung ein. Im Metall und im Hohlraum ist nirgends Überschussladung, sie muss auf der äußeren Oberfläche liegen. Deshalb ist es egal, ob die Kugel mit 0 oder 300 nC geladen ist: innen bleibt es feldfrei.

Außen ist es anders: Die [[e_feldlinien|Feldlinien]] weichen dem Inneren aus und drängen sich an der Kugel zusammen. Darum misst du 0,4 m über dem Mittelpunkt 23,4 kV/m und direkt am Pol sogar 30 kV/m, das Dreifache von E₀. Der Käfig nimmt dem Inneren das Feld ab und gibt es außen dazu.

Beim **Drahtkäfig** reichen die Influenzladungen auf den Drähten aus, um die Lücken zu überbrücken: Im Inneren ist das Feld praktisch null, nur dicht an einer Lücke dringt ein wenig Feld ein. Je kleiner die Lücken im Vergleich zum Käfig, desto besser die Abschirmung.

Beim **Isolator** gibt es keine freien Elektronen. Die Moleküle werden nur verformt, es entstehen kleine Dipole, deren Gegenfeld das äußere Feld bloß teilweise aufhebt. Bei der Kunststoffkugel bleiben 5 kV/m, die Hälfte. Nur Leiter schirmen vollständig ab.`,
    zh: `[[leiter]]里有可自由移动的电子。如果金属内有电场，它会立刻推动这些电子。电子的移动只有在每个电子所受的力为零时才会停止——也就是**金属内 E = 0**。这就是平衡条件，其余一切都由它决定。

因此加上外电场时，电子会跑向上侧，直到它们自己的电场在内部恰好抵消外电场。这层感应电荷很薄，只有几层原子。它就像一个大小刚好合适的反向电场。

由金属内 E = 0 可以推出两件事。第一：**电场线垂直地终止于表面。** 如果沿表面有电场分量，它会使电子继续移动。第二：**多余的电荷在外表面。** 根据高斯定理，穿过金属内部任一闭合面的[[elektrischer_fluss]]为零（因为那里 E = 0），所以它不包含电荷。金属内和空腔里都没有多余电荷，它只能在外表面。因此球上是 0 还是 300 nC 都无所谓：内部始终没有电场。

球外则不同：[[e_feldlinien]]避开内部，挤向球面。所以球心上方 0.4 m 处测得 23.4 kV/m，正对顶部表面甚至达到 30 kV/m，是 E₀ 的三倍。笼子把内部的电场拿走，加到了外部。

**金属丝笼**上的感应电荷足以补上空隙：内部的电场几乎为零，只有紧挨空隙处才有一点电场渗入。空隙相对于笼子越小，屏蔽越好。

**绝缘体**里没有自由电子。分子只是变形，形成小电偶极子，它们的反向电场只部分抵消外电场。塑料球内还剩 5 kV/m，一半。只有导体才能完全屏蔽。`,
    en: `A [[leiter|conductor]] contains freely moving electrons. If there were a field in the metal, it would set them moving at once. The shifting stops only when the force on every electron is zero – that is, **E = 0 in the metal**. This is the condition for equilibrium, and it fixes everything else.

When the outside field is switched on, electrons therefore run to the top until their own field inside just cancels the outside field. The layer of induced charge is thin, only a few atomic layers. It acts like a counter-field of exactly the size needed.

Two things follow from E = 0 in the metal. First: **field lines end perpendicularly at the surface.** A field along the surface would keep moving the electrons. Second: **excess charge sits on the outside.** By Gauss’s law the [[elektrischer_fluss|flux]] through any surface inside the metal is zero, because E = 0 there – so it encloses no charge. There is no excess charge in the metal or in the cavity, so it must lie on the outer surface. That is why it does not matter whether the sphere carries 0 or 300 nC: the inside stays field-free.

Outside it is different: the [[e_feldlinien|field lines]] avoid the interior and crowd onto the sphere. That is why you measure 23.4 kV/m at 0.4 m above the centre and even 30 kV/m right at the top, three times E₀. The cage takes the field away from the inside and adds it to the outside.

With the **wire cage** the induced charges on the wires are enough to bridge the gaps: inside, the field is practically zero, and only close to a gap does a little field get in. The smaller the gaps compared with the cage, the better the shielding.

An **insulator** has no free electrons. Its molecules are only distorted, forming small dipoles whose counter-field cancels the outside field only partly. In the plastic sphere 5 kV/m remain, half. Only conductors shield completely.`
  },
  formula: {
    intro: {
      de: 'Für eine Kugel (Radius a) im homogenen Feld E₀ lässt sich das Feld im Inneren geschlossen angeben. Eine Kugel aus einem Isolator mit der Dielektrizitätszahl εr hat innen ein homogenes Feld:',
      zh: '对于处在匀强电场 E₀ 中的球（半径 a），内部电场可以写成封闭的公式。由相对介电常数为 εr 的绝缘体制成的球，内部是匀强电场：',
      en: 'For a sphere (radius a) in a uniform field E₀ the field inside can be written in closed form. A sphere of an insulator with relative permittivity εr has a uniform field inside:'
    },
    eq: 'E_innen = 3 · E₀ / (εr + 2)',
    read: {
      de: 'E innen gleich drei mal E null durch (εr plus zwei). Für ein Metall geht εr gegen unendlich, dann wird E innen null.',
      zh: 'E 内 等于 三 乘 E₀ 除以（εr 加 二）。对金属来说 εr 趋于无穷大，E 内 就趋于零。',
      en: 'E inside equals three times E zero divided by (εr plus two). For a metal εr goes to infinity, and E inside goes to zero.'
    },
    symbols: [
      ['E_innen', { de: 'Feldstärke im Inneren der Kugel in kV/m', zh: '球内部的场强，单位 kV/m', en: 'field strength inside the sphere in kV/m' }],
      ['E₀', { de: 'Feldstärke des äußeren homogenen Feldes in kV/m', zh: '外部匀强电场的场强，单位 kV/m', en: 'field strength of the outside uniform field in kV/m' }],
      ['εr', { de: 'Dielektrizitätszahl des Stoffes (Zahl ohne Einheit)', zh: '物质的相对介电常数（无单位）', en: 'relative permittivity of the material (no unit)' }]
    ],
    example: {
      de: `Kunststoffkugel mit εr = 4 in E₀ = 10 kV/m: E_innen = 3 · 10 kV/m / (4 + 2) = 30 kV/m / 6 = **5 kV/m** – dein Messwert.

Für die Metallkugel bleibt der Nenner riesig, und E_innen ist null. Am Pol der Metallkugel gilt außen E = 3 · E₀ = 3 · 10 kV/m = **30 kV/m**. Diese Feldstärke gehört zu einer Flächenladungsdichte σ = ε₀ · E = 8,854 · 10⁻¹² C/(V·m) · 30 000 V/m ≈ 2,66 · 10⁻⁷ C/m² = **266 nC/m²**.

Trägt die Kugel zusätzlich Q = 300 nC und ist E₀ = 0, so ist das Feld direkt außen E = k · Q / a² = 8,988 · 10⁹ V·m/C · 3 · 10⁻⁷ C / (0,35 m)² ≈ **22,0 kV/m**, radial nach außen.`,
      zh: `εr = 4 的塑料球处于 E₀ = 10 kV/m 的电场中：E 内 = 3 · 10 kV/m / (4 + 2) = 30 kV/m / 6 = **5 kV/m**——正是你的测量值。

对于金属球，分母趋于无穷大，E 内为零。在金属球的极点，球外 E = 3 · E₀ = 3 · 10 kV/m = **30 kV/m**。这个场强对应的面电荷密度为 σ = ε₀ · E = 8.854 · 10⁻¹² C/(V·m) · 30 000 V/m ≈ 2.66 · 10⁻⁷ C/m² = **266 nC/m²**。

如果球另外带有 Q = 300 nC，且 E₀ = 0，则紧贴球外的场强为 E = k · Q / a² = 8.988 · 10⁹ V·m/C · 3 · 10⁻⁷ C / (0.35 m)² ≈ **22.0 kV/m**，沿半径向外。`,
      en: `Plastic sphere with εr = 4 in E₀ = 10 kV/m: E_inside = 3 · 10 kV/m / (4 + 2) = 30 kV/m / 6 = **5 kV/m** – your measured value.

For the metal sphere the denominator becomes huge, and E_inside is zero. At the pole of the metal sphere the outside field is E = 3 · E₀ = 3 · 10 kV/m = **30 kV/m**. This field strength belongs to a surface charge density σ = ε₀ · E = 8.854 · 10⁻¹² C/(V·m) · 30,000 V/m ≈ 2.66 · 10⁻⁷ C/m² = **266 nC/m²**.

If the sphere also carries Q = 300 nC and E₀ = 0, the field just outside is E = k · Q / a² = 8.988 · 10⁹ V·m/C · 3 · 10⁻⁷ C / (0.35 m)² ≈ **22.0 kV/m**, radially outwards.`
    },
    deeper: {
      de: 'Der Wert 23,4 kV/m folgt aus der Überlagerung des homogenen Feldes mit dem Feld eines Dipols im Kugelmittelpunkt. Auf der Achse im Abstand r ≥ a gilt E = E₀ · (1 + 2 a³ / r³). Bei r = 0,4 m: 10 kV/m · (1 + 2 · 0,35³ / 0,4³) = 10 kV/m · 2,34 = 23,4 kV/m. Bei r = a ergibt sich der Faktor 3.',
      zh: '23.4 kV/m 来自匀强电场与位于球心的电偶极子电场的叠加。在轴线上、距离 r ≥ a 处，E = E₀ · (1 + 2 a³ / r³)。r = 0.4 m 时：10 kV/m · (1 + 2 · 0.35³ / 0.4³) = 10 kV/m · 2.34 = 23.4 kV/m。r = a 时系数为 3。',
      en: 'The value 23.4 kV/m comes from superposing the uniform field and the field of a dipole at the centre of the sphere. On the axis at distance r ≥ a, E = E₀ · (1 + 2 a³ / r³). At r = 0.4 m: 10 kV/m · (1 + 2 · 0.35³ / 0.4³) = 10 kV/m · 2.34 = 23.4 kV/m. At r = a the factor is 3.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Faradayscher Käfig muss ganz geschlossen sein, jede Lücke macht ihn wirkungslos.“', zh: '“法拉第笼必须完全封闭，任何空隙都会使它失效。”', en: '"A Faraday cage must be completely closed; any gap makes it useless."' },
      fix: {
        de: 'Ein Gitter genügt. Der Drahtkäfig im Experiment hatte große Lücken und schirmte das Innere trotzdem praktisch vollständig ab; nur dicht an den Lücken drang ein wenig Feld ein. Je kleiner die Lücken im Vergleich zum Käfig, desto weniger Feld kommt hinein.',
        zh: '网就够了。实验中的金属丝笼有很大的空隙，仍几乎完全屏蔽了内部；只有紧挨空隙处才有一点电场渗入。空隙相对于笼子越小，渗入的电场越少。',
        en: 'A mesh is enough. The wire cage in the experiment had large gaps and still shielded the interior almost completely; only close to the gaps did a little field get in. The smaller the gaps compared with the cage, the less field gets in.'
      }
    },
    {
      claim: { de: '„Jedes Material schirmt ab, Kunststoff nur etwas schlechter.“', zh: '“任何材料都能屏蔽，塑料只是差一点。”', en: '"Any material shields; plastic is just a bit worse."' },
      fix: {
        de: 'Ein Isolator schwächt das Feld nur: Bei εr = 4 bleiben im Inneren 5 kV/m von 10 kV/m, und das Feld ist dort sogar homogen. Vollständig abschirmen kann nur ein Leiter, weil nur dort Ladungen frei genug sind, um das Feld ganz aufzuheben.',
        zh: '绝缘体只是削弱电场：εr = 4 时，内部在 10 kV/m 中还剩 5 kV/m，而且那里的电场是匀强的。只有导体能完全屏蔽，因为只有导体里的电荷能自由移动到足以完全抵消电场。',
        en: 'An insulator only weakens the field: at εr = 4, 5 kV/m of the 10 kV/m remain inside, and the field there is even uniform. Only a conductor can shield completely, because only there are charges free enough to cancel the field entirely.'
      }
    },
    {
      claim: { de: '„Die Metallkugel nimmt das Feld einfach weg – draußen ändert sich nichts.“', zh: '“金属球只是把电场拿走了——球外没有变化。”', en: '"The metal sphere simply removes the field – nothing changes outside."' },
      fix: {
        de: 'Das Feld verschwindet nicht, es wird umgeleitet. Die Feldlinien drängen sich auf die Kugel zu: 0,4 m über dem Mittelpunkt sind es 23,4 kV/m statt 10 kV/m, am Pol 30 kV/m. Genau deshalb sind Spitzen und Kanten an Leitern so kritisch (nächste Stunde).',
        zh: '电场并没有消失，而是被改道了。电场线向球面挤拢：球心上方 0.4 m 处是 23.4 kV/m，而不是 10 kV/m；在极点是 30 kV/m。这正是导体上的尖端和棱边如此关键的原因（下一课）。',
        en: 'The field does not vanish, it is redirected. The field lines crowd onto the sphere: 23.4 kV/m instead of 10 kV/m at 0.4 m above the centre, 30 kV/m at the pole. That is exactly why points and edges on conductors matter so much (next lesson).'
      }
    },
    {
      claim: { de: '„Lädt man die Metallhohlkugel auf, ist auch innen ein Feld.“', zh: '“给空心金属球充电后，内部也有电场。”', en: '"If you charge the hollow metal sphere, there is a field inside too."' },
      fix: {
        de: 'Die gleichnamigen Ladungen stoßen sich ab und gehen ganz auf die äußere Oberfläche. Innen bleibt es bei 0 kV/m, auch mit 300 nC. Das gilt, solange kein Körper mit Ladung im Hohlraum steckt.',
        zh: '同种电荷相互排斥，全部到外表面上去。即使带 300 nC，内部仍是 0 kV/m。这一结论成立的前提是空腔内没有带电的物体。',
        en: 'Like charges repel and all go to the outer surface. The inside stays at 0 kV/m, even with 300 nC. This holds as long as no charged body sits inside the cavity.'
      }
    }
  ],
  life: {
    de: `**Auto:** Bei Gewitter schützt die Metallkarosserie. Der Blitzstrom fließt außen über das Blech, im Inneren ist das Feld praktisch null. Die Gummireifen spielen dabei keine Rolle; ein Cabrio mit Stoffdach bietet diesen Schutz nicht.

**Flugzeug:** Der Rumpf ist ein Leiter. Blitze, die einschlagen, laufen über die Außenhaut ab.

**Mikrowellenherd:** Im Fenster der Tür sitzt ein Metallgitter. Seine Löcher sind viel kleiner als die Wellenlänge der Mikrowellen (etwa 12 cm), sie bleiben deshalb im Gerät, während du hindurchsehen kannst. (Das Gitter schirmt nicht nur statische Felder ab, sondern auch Wellen, solange die Löcher viel kleiner als die Wellenlänge sind.)

**Elektronik:** Abgeschirmte Kabel und Gehäuse aus Blech halten Störfelder von empfindlichen Schaltungen fern.

Dass sich das Feld an Leitern ungleichmäßig verteilt, ist die Grundlage der nächsten Stunde: Spitzenwirkung und Blitzableiter.`,
    zh: `**汽车：** 雷雨时金属车身起保护作用。雷电电流沿外面的钢板流过，车内的电场几乎为零。橡胶轮胎在这里不起作用；布篷敞篷车没有这种保护。

**飞机：** 机身是导体。击中飞机的雷电沿外壳导走。

**微波炉：** 炉门窗口里有一层金属网。网孔比微波的波长（约 12 cm）小得多，所以微波留在炉内，而你仍能透过网孔看进去。（金属网不仅屏蔽静电场，只要网孔远小于波长，也能屏蔽电磁波。）

**电子设备：** 屏蔽电缆和金属外壳使干扰电场远离敏感电路。

电场在导体上分布不均匀，这是下一课的基础：尖端效应与避雷针。`,
    en: `**Car:** in a thunderstorm the metal body protects you. The lightning current flows over the sheet metal on the outside, and inside the field is practically zero. The rubber tyres play no part; a convertible with a fabric roof does not give this protection.

**Aircraft:** the fuselage is a conductor. Lightning that strikes runs off over the outer skin.

**Microwave oven:** the window in the door has a metal mesh. Its holes are much smaller than the wavelength of the microwaves (about 12 cm), so the waves stay in the oven while you can still look through. (The mesh shields not only static fields but also waves, as long as the holes are much smaller than the wavelength.)

**Electronics:** shielded cables and sheet-metal housings keep interfering fields away from sensitive circuits.

That the field is distributed unevenly on conductors is the basis of the next lesson: The point effect and lightning rods.`
  },
  quiz: [
    {
      q: {
        de: 'Eine massive Kugel aus Kunststoff mit εr = 4 steht in einem homogenen Feld von E₀ = 20 kV/m. Wie groß ist das Feld in ihrem Inneren?',
        zh: '一个 εr = 4 的实心塑料球放在 E₀ = 20 kV/m 的匀强电场中。球内部的场强是多少？',
        en: 'A solid plastic sphere with εr = 4 stands in a uniform field of E₀ = 20 kV/m. How large is the field inside it?'
      },
      options: [
        { de: '10 kV/m', zh: '10 kV/m', en: '10 kV/m' },
        { de: '0 kV/m', zh: '0 kV/m', en: '0 kV/m' },
        { de: '20 kV/m', zh: '20 kV/m', en: '20 kV/m' },
        { de: '60 kV/m', zh: '60 kV/m', en: '60 kV/m' }
      ],
      answer: 0,
      explain: {
        de: 'E_innen = 3 · 20 kV/m / (4 + 2) = 10 kV/m. Null gäbe es nur bei einem Leiter; 20 kV/m hieße, der Kunststoff hätte keine Wirkung; 60 kV/m wäre der Zähler ohne Division.',
        zh: 'E 内 = 3 · 20 kV/m / (4 + 2) = 10 kV/m。只有导体才会得到零；20 kV/m 意味着塑料毫无作用；60 kV/m 是没有做除法的分子。',
        en: 'E_inside = 3 · 20 kV/m / (4 + 2) = 10 kV/m. Zero would only occur for a conductor; 20 kV/m would mean the plastic had no effect; 60 kV/m is the numerator without the division.'
      }
    },
    {
      q: {
        de: 'Eine ungeladene Metallkugel steht in einem homogenen Feld von E₀ = 10 kV/m. Wie groß ist das Feld direkt an der Oberfläche am Pol (dort, wo die Feldlinien auftreffen)?',
        zh: '一个不带电的金属球放在 E₀ = 10 kV/m 的匀强电场中。紧贴表面、电场线到达的极点处，场强是多少？',
        en: 'An uncharged metal sphere stands in a uniform field of E₀ = 10 kV/m. How large is the field right at the surface at the pole (where the field lines arrive)?'
      },
      options: [
        { de: '30 kV/m', zh: '30 kV/m', en: '30 kV/m' },
        { de: '10 kV/m', zh: '10 kV/m', en: '10 kV/m' },
        { de: '0 kV/m', zh: '0 kV/m', en: '0 kV/m' },
        { de: '5 kV/m', zh: '5 kV/m', en: '5 kV/m' }
      ],
      answer: 0,
      explain: {
        de: 'Die Feldlinien drängen sich auf die Kugel zu; am Pol gilt E = 3 · E₀ = 30 kV/m. Null gilt nur im Inneren.',
        zh: '电场线向球面挤拢；在极点 E = 3 · E₀ = 30 kV/m。只有内部才是零。',
        en: 'The field lines crowd onto the sphere; at the pole E = 3 · E₀ = 30 kV/m. Zero holds only inside.'
      }
    },
    {
      q: {
        de: 'Eine Metallhohlkugel (Radius 0,35 m) trägt 300 nC; es gibt kein äußeres Feld. Wie groß ist das Feld direkt außen an der Oberfläche?',
        zh: '一个空心金属球（半径 0.35 m）带有 300 nC 电荷；没有外电场。紧贴球外表面的场强是多少？',
        en: 'A hollow metal sphere (radius 0.35 m) carries 300 nC; there is no outside field. How large is the field right outside at the surface?'
      },
      options: [
        { de: 'etwa 22,0 kV/m', zh: '约 22.0 kV/m', en: 'about 22.0 kV/m' },
        { de: '0 kV/m', zh: '0 kV/m', en: '0 kV/m' },
        { de: 'etwa 11,0 kV/m', zh: '约 11.0 kV/m', en: 'about 11.0 kV/m' },
        { de: 'etwa 44,0 kV/m', zh: '约 44.0 kV/m', en: 'about 44.0 kV/m' }
      ],
      answer: 0,
      explain: {
        de: 'Außen wirkt die Ladung wie eine Punktladung im Mittelpunkt: E = k · Q / a² = 8,988 · 10⁹ · 3 · 10⁻⁷ / 0,35² V/m ≈ 22,0 kV/m. Null gilt nur im Inneren.',
        zh: '在球外，电荷的效果相当于球心处的点电荷：E = k · Q / a² = 8.988 · 10⁹ · 3 · 10⁻⁷ / 0.35² V/m ≈ 22.0 kV/m。只有内部才是零。',
        en: 'Outside, the charge acts like a point charge at the centre: E = k · Q / a² = 8.988 · 10⁹ · 3 · 10⁻⁷ / 0.35² V/m ≈ 22.0 kV/m. Zero holds only inside.'
      }
    }
  ],
  ledger: [
    { v: 0.35, calc: () => 0.35, note: 'sphere radius a in m' },
    { v: 0.4, calc: () => 0.4, note: 'probe distance in m' },
    { v: 23.4, calc: () => 10 * (1 + 2 * Math.pow(0.35 / 0.4, 3)), note: 'E on axis at r = 0.4 m, kV/m' },
    { v: 2.34, calc: () => 1 + 2 * Math.pow(0.35 / 0.4, 3), note: 'factor at r = 0.4 m' },
    { v: 30, calc: () => 3 * 10, note: 'E at pole of the metal sphere, kV/m' },
    { v: 5, calc: () => 3 * 10 / (4 + 2), note: 'E inside plastic sphere, kV/m' },
    { v: 6, calc: () => 4 + 2, note: 'εr + 2' },
    { v: 266, calc: () => 8.854e-12 * 30000 * 1e9, note: 'σ in nC/m² at the pole' },
    { v: 2.66e-7, calc: () => 8.854e-12 * 30000, note: 'σ in C/m²' },
    { v: 22.0, calc: () => 8.988e9 * 300e-9 / (0.35 * 0.35) / 1000, note: 'kQ/a² in kV/m' },
    { v: 11.0, calc: () => 8.988e9 * 300e-9 / (0.35 * 0.35) / 1000 / 2, note: 'quiz 3 wrong option (half)' },
    { v: 44.0, calc: () => 8.988e9 * 300e-9 / (0.35 * 0.35) / 1000 * 2, note: 'quiz 3 wrong option (double)' },
    { v: 10, calc: () => 3 * 20 / (4 + 2), note: 'quiz 1: E inside plastic, kV/m' },
    { v: 60, calc: () => 3 * 20, note: 'quiz 1 wrong option (numerator)' }
  ]
});
