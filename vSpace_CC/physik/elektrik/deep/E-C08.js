/* E-C08 · Wissen: Ørsteds Versuch – Strom erzeugt ein Magnetfeld / 奥斯特实验 / Ørsted's experiment */
Lab.deep({
  id: 'E-C08',
  lead: {
    de: 'Ein elektrischer Strom ist von einem [[magnetfeld|Magnetfeld]] umgeben. Du erkennst es daran, dass eine Kompassnadel in der Nähe des Drahtes ausschlägt. Die [[feldlinien|Feldlinien]] laufen als Kreise um den Draht, und ihre Richtung gibt die **Rechte-Hand-Regel** an.',
    zh: '电流周围存在[[magnetfeld|磁场]]。你可以从导线附近指南针的磁针发生偏转看出来。[[feldlinien|磁感线]]是绕着导线的圆，它们的方向由**右手定则**确定。',
    en: 'An electric current is surrounded by a [[magnetfeld|magnetic field]]. You can tell because a compass needle near the wire is deflected. The [[feldlinien|field lines]] run as circles around the wire, and their direction follows the **right-hand rule**.'
  },
  seen: {
    de: `Im Aufbau lief ein Kupferdraht in Nord-Süd-Richtung, genau über der Kompassnadel. Bei 0 A zeigte die Nadel nach Norden, also parallel zum Draht. Dann hast du Strom eingeschaltet, und die Nadel drehte sich zur Seite. Das Labor zeigt dir bei jedem Strom, um wie viel Grad:

<table><tr><th>Strom nach Norden</th><th>Nadel unter dem Draht</th></tr><tr><td>1 A</td><td>27° nach Westen</td></tr><tr><td>2 A</td><td>45° nach Westen</td></tr><tr><td>3 A</td><td>56° nach Westen</td></tr><tr><td>4 A</td><td>63° nach Westen</td></tr><tr><td>5 A</td><td>68° nach Westen</td></tr></table>

Bei **−3 A** (Strom nach Süden) drehte sich die Nadel um 56° nach Osten. Stand der Kompass **über** dem Draht, schlug sie bei 3 A um 56° nach Osten aus, also genau andersherum als darunter.

Zum Schluss kam der senkrechte Draht mit acht Kompassen ringsum. Bei +5 A (nach oben) stellten sich die Nadeln fast auf einen Kreis, von oben gesehen gegen den Uhrzeigersinn. Bei −5 A (nach unten) war es im Uhrzeigersinn.`,
    zh: `实验装置里，一根铜导线沿南北方向拉直，正好在指南针的磁针上方。电流为 0 A 时，磁针指北，与导线平行。然后你接通电流，磁针就向侧面转动。每个电流下转了多少度，实验室都会显示：

<table><tr><th>向北的电流</th><th>导线下方的磁针</th></tr><tr><td>1 A</td><td>向西偏 27°</td></tr><tr><td>2 A</td><td>向西偏 45°</td></tr><tr><td>3 A</td><td>向西偏 56°</td></tr><tr><td>4 A</td><td>向西偏 63°</td></tr><tr><td>5 A</td><td>向西偏 68°</td></tr></table>

**−3 A**（电流向南）时，磁针向东偏 56°。指南针放在导线**上方**时，3 A 使磁针向东偏 56°，方向正好和在下方时相反。

最后是竖直导线，周围放着八个指南针。+5 A（向上）时，磁针几乎排成一个圆，从上往下看为逆时针。−5 A（向下）时则为顺时针。`,
    en: `In the set-up a copper wire ran north–south, exactly above the compass needle. At 0 A the needle pointed north, parallel to the wire. Then you switched on a current, and the needle turned sideways. For each current the lab shows by how many degrees:

<table><tr><th>Current northwards</th><th>Needle below the wire</th></tr><tr><td>1 A</td><td>27° to the west</td></tr><tr><td>2 A</td><td>45° to the west</td></tr><tr><td>3 A</td><td>56° to the west</td></tr><tr><td>4 A</td><td>63° to the west</td></tr><tr><td>5 A</td><td>68° to the west</td></tr></table>

At **−3 A** (current southwards) the needle turned 56° to the east. With the compass **above** the wire, 3 A deflected it 56° to the east, exactly the opposite way from below.

Finally came the vertical wire with eight compasses around it. At +5 A (upwards) the needles lined up almost on a circle, anticlockwise seen from above. At −5 A (downwards) it was clockwise.`
  },
  why: {
    de: `Die Kompassnadel ist ein kleiner Magnet. Sie richtet sich nach dem Magnetfeld aus, das an ihrem Ort herrscht. Ohne Strom ist das nur das [[erdmagnetfeld|Erdmagnetfeld]], und es zeigt nach Norden. Mit Strom kommt das Feld des Drahtes dazu, und die Nadel stellt sich in die Richtung der **Summe** beider Felder.

Wichtig: Die Nadel reagiert nicht auf den Draht selbst, sondern nur auf das Feld, das der Strom erzeugt. Das erkennst du daran, dass sie bei 0 A völlig unbeeindruckt bleibt. Vom Draht merkt sie nichts, solange kein Strom fließt.

Das Drahtfeld zeigt quer zum Draht, denn die Feldlinien sind Kreise um ihn herum. Der Draht liegt in Nord-Süd-Richtung. Deshalb zeigt sein Feld an der Nadel nach Westen oder Osten, und das Erdfeld zeigt weiter nach Norden. Die Nadel stellt sich schräg dazwischen.

Im Modell des Labors ist das Erdfeld 1 und das Drahtfeld am Kompass |I| / 2. Bei 2 A sind beide Felder gleich stark, die Nadel steht genau in der Mitte, bei 45°. Bei 4 A ist das Drahtfeld doppelt so stark wie das Erdfeld: 63°. Mehr Strom heißt also mehr Ausschlag. Der Ausschlag wächst aber weniger als der Strom und erreicht 90° nie ganz, weil das Erdfeld nie verschwindet. Darum hat die Nadel bei 5 A erst 68°.

Beim senkrechten Draht mit den acht Kompassen ist das Drahtfeld an den Nadeln viel stärker als das Erdfeld (im Modell 1,5 · |I|). Deshalb zeigen die Nadeln dort fast genau entlang des Kreises, und nur „fast“, weil das Erdfeld immer noch ein wenig mitzieht.

**Oben und unten:** Die Feldlinien umkreisen den Draht. Oben zeigen sie in die eine Richtung, unten in die entgegengesetzte. Das erklärt, warum die Nadel über dem Draht anders herum ausschlägt als darunter.

**Rechte-Hand-Regel:** Der Daumen der rechten Hand zeigt in Stromrichtung. Die gekrümmten Finger zeigen dann die Richtung der Feldlinien. Beim Strom nach oben zeigt der Daumen nach oben, die Finger laufen von oben gesehen gegen den Uhrzeigersinn. Das hast du am Ring der acht Kompasse gesehen. Kehrst du den Strom um, kehrt sich auch die Richtung der Feldlinien um.

Eine Alltagshilfe: Stell dir eine Schraube mit Rechtsgewinde vor. Drehst du sie im Uhrzeigersinn, geht sie vom Betrachter weg hinein. Ein Strom, der vom Betrachter weg fließt, hat also ein Feld im Uhrzeigersinn. Beim Strom nach unten, von oben gesehen, ist es genau so.`,
    zh: `指南针的磁针是一块小磁铁。它会沿着所在位置的磁场方向排列。没有电流时，那里只有[[erdmagnetfeld|地磁场]]，它指向北方。有电流时，导线的磁场叠加上来，磁针就停在两个磁场**合成**的方向上。

要注意：磁针反应的不是导线本身，而是电流产生的磁场。0 A 时它完全不受影响，就说明了这一点。没有电流时，它对导线毫无感觉。

导线的磁场垂直于导线，因为磁感线是绕着导线的圆。导线沿南北方向，所以它在磁针处的磁场指向西或东，而地磁场仍然指向北。磁针就斜着停在两者之间。

在实验室的模型里，地磁场为 1，导线在指南针处的磁场为 |I| / 2。2 A 时两个磁场一样强，磁针正好在中间，偏 45°。4 A 时导线磁场是地磁场的两倍：63°。电流越大，偏转越大。但偏转增加得比电流慢，而且永远达不到 90°，因为地磁场不会消失。所以 5 A 时磁针只偏了 68°。

竖直导线加八个指南针时，导线磁场在磁针处比地磁场强得多（模型中为 1.5 · |I|）。所以磁针几乎沿着圆周方向，只是“几乎”，因为地磁场仍然有一点牵引。

**上方和下方：** 磁感线绕着导线转圈。在上方，它们指向一边，在下方则指向相反的一边。这就解释了为什么导线上方的磁针偏转方向和下方相反。

**右手定则：** 右手拇指指向电流方向，弯曲的四指就指向磁感线的方向。电流向上时，拇指向上，从上往下看四指沿逆时针方向。你在八个指南针组成的圆圈上已经看到了。电流反向，磁感线的方向也随之反向。

一个生活中的帮助：想象一颗右旋螺丝。顺时针拧，它就向远离你的方向拧进去。所以远离观察者流动的电流，磁场是顺时针的。电流向下、从上往下看时，正是这种情形。`,
    en: `The compass needle is a small magnet. It lines up with the magnetic field at its place. Without current that is only the [[erdmagnetfeld|Earth's magnetic field]], which points north. With current the wire's field is added, and the needle settles in the direction of the **sum** of both fields.

Note: the needle does not react to the wire itself but only to the field the current produces. You can tell because it stays completely unmoved at 0 A. It notices nothing of the wire as long as no current flows.

The wire's field points across the wire, because the field lines are circles around it. The wire runs north–south. So its field at the needle points west or east, while the Earth's field still points north. The needle ends up at an angle between the two.

In the lab's model the Earth's field is 1 and the wire's field at the compass is |I| / 2. At 2 A both fields are equally strong, the needle stands exactly in the middle, at 45°. At 4 A the wire's field is twice the Earth's field: 63°. More current means more deflection. But the deflection grows more slowly than the current and never quite reaches 90°, because the Earth's field never disappears. That is why the needle is at only 68° at 5 A.

With the vertical wire and the eight compasses, the wire's field at the needles is much stronger than the Earth's field (in the model 1.5 · |I|). So the needles point almost exactly along the circle, and only "almost" because the Earth's field still pulls a little.

**Above and below:** the field lines circle around the wire. Above it they point one way, below it the opposite way. That explains why the needle above the wire is deflected the other way from the one below.

**Right-hand rule:** the thumb of your right hand points in the direction of the current. The curled fingers then show the direction of the field lines. With the current upwards, the thumb points up and the fingers run anticlockwise seen from above. You saw that on the ring of eight compasses. Reverse the current and the direction of the field lines reverses too.

An everyday aid: think of a screw with a right-hand thread. Turn it clockwise and it goes in, away from you. So a current flowing away from the viewer has a clockwise field. A current downwards, seen from above, is exactly that case.`
  },
  formula: {
    intro: {
      de: 'Die Nadel steht in Richtung der Summe aus Erdfeld (nach Norden) und Drahtfeld (quer dazu). Beide Felder stehen senkrecht aufeinander und bilden ein rechtwinkliges Dreieck. Der Ausschlag α ist der Winkel zwischen dem Erdfeld und der Summe.',
      zh: '磁针停在地磁场（向北）与导线磁场（与之垂直）的合成方向上。两个磁场互相垂直，构成一个直角三角形。偏转角 α 是地磁场与合成方向之间的夹角。',
      en: 'The needle points along the sum of the Earth\'s field (north) and the wire\'s field (across it). The two fields are perpendicular and form a right-angled triangle. The deflection α is the angle between the Earth\'s field and the sum.'
    },
    eq: 'tan α = B_Draht / B_Erde = (|I| / 2) / 1 = |I| / 2',
    read: {
      de: 'Der Tangens des Ausschlags ist das Verhältnis von Drahtfeld zu Erdfeld. Das gilt im Modell des Labors, in dem das Erdfeld 1 gesetzt ist. Den Winkel selbst liefert die Taste tan⁻¹ des Taschenrechners.',
      zh: '偏转角的正切等于导线磁场与地磁场之比。这在实验室的模型里成立，模型中地磁场取为 1。角度本身用计算器的 tan⁻¹ 键求出。',
      en: 'The tangent of the deflection is the ratio of the wire\'s field to the Earth\'s field. This holds in the lab\'s model, where the Earth\'s field is set to 1. The angle itself comes from the tan⁻¹ key of the calculator.'
    },
    symbols: [
      ['α', { de: 'Ausschlag der Nadel aus der Nordrichtung, in Grad (°)', zh: '磁针偏离北向的角度，单位度（°）', en: 'deflection of the needle from north, in degrees (°)' }],
      ['I', { de: 'Stromstärke in Ampere (A); im Modell ist das Drahtfeld am Kompass |I| / 2', zh: '电流，单位安培（A）；模型中导线在指南针处的磁场为 |I| / 2', en: 'current in amperes (A); in the model the wire\'s field at the compass is |I| / 2' }],
      ['B', { de: 'Feldstärke in Modelleinheiten: Erdfeld 1, Drahtfeld |I| / 2', zh: '磁场强弱，模型单位：地磁场 1，导线磁场 |I| / 2', en: 'field strength in model units: Earth\'s field 1, wire\'s field |I| / 2' }]
    ],
    example: {
      de: `Bei 3 A: tan α = 3 / 2 = 1,5, also α = tan⁻¹ 1,5 ≈ 56,3°. Das Labor zeigt gerundet **56°**. Die 56,3° sind gerechnet, das Labor zeigt nur ganze Grad.

Bei 1 A: tan α = 0,5, also α ≈ 26,6°. Das Labor zeigt **27°**.

Bei 5 A: tan α = 2,5, also α ≈ 68,2°, im Labor **68°**. Für 90° müsste der Tangens unendlich groß sein. Das gibt es bei jedem endlichen Strom nicht.`,
      zh: `3 A 时：tan α = 3 / 2 = 1.5，所以 α = tan⁻¹ 1.5 ≈ 56.3°。实验室四舍五入后显示 **56°**。56.3° 是算出来的，实验室只显示整数度。

1 A 时：tan α = 0.5，所以 α ≈ 26.6°。实验室显示 **27°**。

5 A 时：tan α = 2.5，所以 α ≈ 68.2°，实验室显示 **68°**。要得到 90°，正切必须无穷大，而任何有限的电流都做不到。`,
      en: `At 3 A: tan α = 3 / 2 = 1.5, so α = tan⁻¹ 1.5 ≈ 56.3°. The lab shows the rounded **56°**. The 56.3° is calculated; the lab shows whole degrees only.

At 1 A: tan α = 0.5, so α ≈ 26.6°. The lab shows **27°**.

At 5 A: tan α = 2.5, so α ≈ 68.2°, in the lab **68°**. For 90° the tangent would have to be infinite, which no finite current achieves.`
    },
    deeper: {
      de: 'Wie passt das Modell zur Wirklichkeit? Das Magnetfeld eines langen geraden Drahtes ist B = μ₀ · I / (2π · r) = 2 · 10⁻⁷ T·m/A · I / r. Die waagerechte Komponente des Erdfeldes beträgt in Deutschland etwa 20 µT. Das Modell „Drahtfeld = |I| / 2 des Erdfeldes“ entspricht dann ungefähr einem Kompass im Abstand r ≈ 4 · 10⁻⁷ T·m/A / 20 µT = 2 cm vom Draht. Das ist eine Abschätzung, das Labor rechnet nicht mit Abständen.',
      zh: '模型与现实如何对应？长直导线的磁场为 B = μ₀ · I / (2π · r) = 2 · 10⁻⁷ T·m/A · I / r。德国地磁场的水平分量约为 20 µT。于是“导线磁场 = 地磁场的 |I| / 2”大致相当于指南针距导线 r ≈ 4 · 10⁻⁷ T·m/A / 20 µT = 2 cm。这只是估算，实验室并不用距离来计算。',
      en: 'How does the model fit reality? The field of a long straight wire is B = μ₀ · I / (2π · r) = 2 · 10⁻⁷ T·m/A · I / r. The horizontal part of the Earth\'s field in Germany is about 20 µT. The model "wire\'s field = |I| / 2 of the Earth\'s field" then corresponds roughly to a compass at a distance r ≈ 4 · 10⁻⁷ T·m/A / 20 µT = 2 cm from the wire. This is an estimate; the lab does not calculate with distances.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kupferdraht ist magnetisch, deshalb lenkt er die Nadel ab.“', zh: '“铜导线有磁性，所以它使磁针偏转。”', en: '"The copper wire is magnetic, so it deflects the needle."' },
      fix: {
        de: 'Bei 0 A bleibt die Nadel in Ruhe. Kupfer ist nicht magnetisch. Erst der fließende Strom erzeugt das Magnetfeld, und es verschwindet, sobald der Strom aufhört.',
        zh: '0 A 时磁针纹丝不动。铜没有磁性。只有流动的电流才产生磁场，电流一停，磁场就消失。',
        en: 'At 0 A the needle stays put. Copper is not magnetic. Only the flowing current produces the magnetic field, and it disappears as soon as the current stops.'
      }
    },
    {
      claim: { de: '„Die Feldlinien laufen vom Draht weg oder auf ihn zu, wie bei einem Magnetpol.“', zh: '“磁感线从导线向外发出或指向导线，就像磁极那样。”', en: '"The field lines run away from the wire or towards it, like at a magnetic pole."' },
      fix: {
        de: 'Sie umkreisen den Draht in geschlossenen Kreisen. Das zeigte der Ring aus acht Kompassen: Die Nadeln stehen fast genau tangential zum Kreis, nicht auf den Draht gerichtet.',
        zh: '它们是绕着导线的闭合圆。八个指南针围成的圈说明了这一点：磁针几乎沿圆的切线方向排列，并不指向导线。',
        en: 'They circle the wire in closed circles. The ring of eight compasses showed it: the needles lie almost exactly along the tangent of the circle, not pointing at the wire.'
      }
    },
    {
      claim: { de: '„Bei 5 A müsste die Nadel genau quer zum Draht stehen, also bei 90°.“', zh: '“5 A 时磁针应该正好垂直于导线，也就是偏 90°。”', en: '"At 5 A the needle should stand exactly across the wire, that is at 90°."' },
      fix: {
        de: 'Das Erdfeld wirkt weiter nach Norden. Die Nadel folgt der Summe beider Felder. Im Modell sind es bei 5 A 68°, und bei jedem Strom bleibt sie unter 90°.',
        zh: '地磁场仍然向北起作用。磁针沿着两个磁场的合成方向。模型中 5 A 时是 68°，任何电流下都小于 90°。',
        en: 'The Earth\'s field keeps acting northwards. The needle follows the sum of both fields. In the model it is 68° at 5 A, and at every current it stays below 90°.'
      }
    },
    {
      claim: { de: '„Kehrt man den Strom um, zeigt die Nadel wieder nach Norden.“', zh: '“电流反向后，磁针又指向北。”', en: '"Reverse the current and the needle points north again."' },
      fix: {
        de: 'Sie schlägt dann zur anderen Seite aus. Bei 3 A nach Westen, bei −3 A nach Osten, beide Male um 56°. Nur bei 0 A zeigt sie nach Norden.',
        zh: '磁针会向另一侧偏转。3 A 时向西，−3 A 时向东，两次都是 56°。只有 0 A 时它才指北。',
        en: 'It is then deflected to the other side. To the west at 3 A, to the east at −3 A, by 56° both times. Only at 0 A does it point north.'
      }
    }
  ],
  life: {
    de: `**Historisch:** Ørsted zeigte 1820 zum ersten Mal, dass Elektrizität und Magnetismus zusammenhängen. Bis dahin hielt man sie für zwei getrennte Erscheinungen. Daraus wurde die Elektrotechnik mit Elektromagneten, Motoren und Generatoren.

**Im Labor:** Wenn du bei 3 A den Kompass erst unter, dann über den Draht legst, siehst du den Beweis für die Kreise: Gäbe es nur ein Feld in eine feste Richtung, würde die Nadel beide Male gleich ausschlagen.

**Auf dem Schiff:** Fließen in der Nähe eines Kompasses große Gleichströme in Kabeln, lenken sie die Nadel ab. Deshalb verlegt man Hin- und Rückleitung dicht nebeneinander: Die Ströme fließen entgegengesetzt, und ihre Felder heben sich weitgehend auf.

**Als Nächstes:** Ein einzelner Draht hat ein schwaches Feld. Wickelt man ihn zu einer Spule mit Eisenkern, addieren sich die Felder der vielen Windungen. Das ist der Elektromagnet – das Thema der nächsten Lektion, „Der Elektromagnet“.`,
    zh: `**历史上：** 1820 年，奥斯特第一次表明电和磁是有联系的。在此之前，人们认为它们是两种互不相干的现象。后来由此发展出了电磁铁、电动机和发电机等电工技术。

**在实验室里：** 3 A 时，你先把指南针放在导线下方，再放到上方，就看到了磁感线是圆的证据：如果只有一个方向固定的磁场，磁针两次的偏转就会相同。

**在船上：** 如果指南针附近的电缆里有大的直流电流，就会使磁针偏转。所以人们把来回两根导线紧挨着铺设：两者电流方向相反，磁场大部分相互抵消。

**下一课：** 一根导线的磁场很弱。把它绕成带铁芯的线圈，许多匝的磁场就叠加起来。这就是电磁铁——下一课“电磁铁”的主题。`,
    en: `**Historically:** in 1820 Ørsted showed for the first time that electricity and magnetism are connected. Until then they were thought to be two separate phenomena. From this grew electrical engineering with electromagnets, motors and generators.

**In the lab:** at 3 A, put the compass first below, then above the wire, and you see the proof of the circles: if there were only one field in a fixed direction, the needle would be deflected the same way both times.

**On a ship:** if large direct currents flow in cables near a compass, they deflect the needle. That is why the outgoing and return wires are laid close together: the currents flow in opposite directions, so their fields largely cancel.

**Next:** a single wire has a weak field. Wind it into a coil with an iron core and the fields of the many turns add up. That is the electromagnet – the topic of the next lesson, “The electromagnet”.`
  },
  quiz: [
    {
      q: { de: 'Der Kompass liegt unter dem Nord-Süd-Draht. Es fließen 3 A nach Süden. Was zeigt das Labor für die Nadel?', zh: '指南针在南北向导线的下方。有 3 A 的电流向南流。实验室中磁针怎样？', en: 'The compass lies below the north–south wire. 3 A flows southwards. What does the lab show for the needle?' },
      options: [
        { de: '56° nach Osten gedreht', zh: '向东偏转 56°', en: 'turned 56° to the east' },
        { de: '56° nach Westen gedreht', zh: '向西偏转 56°', en: 'turned 56° to the west' },
        { de: 'zeigt weiter nach Norden', zh: '仍然指北', en: 'still points north' },
        { de: '90° nach Osten gedreht', zh: '向东偏转 90°', en: 'turned 90° to the east' }
      ],
      answer: 0,
      explain: { de: 'Bei 3 A nach Norden dreht sich die Nadel unter dem Draht nach Westen. Umgekehrter Strom bedeutet umgekehrtes Feld: nach Osten, mit gleichem Betrag 56°. Ganz 90° erreicht sie wegen des Erdfeldes nicht.', zh: '3 A 向北时，导线下方的磁针向西偏。电流反向则磁场反向：向东，大小同样是 56°。因为地磁场，它达不到 90°。', en: 'With 3 A northwards the needle below the wire turns west. Reversed current means a reversed field: east, by the same 56°. It does not reach 90° because of the Earth\'s field.' }
    },
    {
      q: { de: 'In einem senkrechten Draht fließt der Strom nach oben. Wie laufen die Feldlinien, von oben gesehen?', zh: '竖直导线中的电流向上流。从上往下看，磁感线怎样走？', en: 'In a vertical wire the current flows upwards. How do the field lines run, seen from above?' },
      options: [
        { de: 'gegen den Uhrzeigersinn um den Draht', zh: '绕导线逆时针', en: 'anticlockwise around the wire' },
        { de: 'im Uhrzeigersinn um den Draht', zh: '绕导线顺时针', en: 'clockwise around the wire' },
        { de: 'geradlinig auf den Draht zu', zh: '沿直线指向导线', en: 'in straight lines towards the wire' }
      ],
      answer: 0,
      explain: { de: 'Daumen der rechten Hand nach oben: Von oben gesehen krümmen sich die Finger gegen den Uhrzeigersinn. So zeigt es auch der Ring der acht Kompasse bei +5 A.', zh: '右手拇指向上：从上往下看，四指沿逆时针方向弯曲。八个指南针在 +5 A 时也是这样。', en: 'Thumb of the right hand pointing up: seen from above, the fingers curl anticlockwise. The ring of eight compasses shows that at +5 A too.' }
    },
    {
      q: { de: 'Im Modell des Labors (Erdfeld 1, Drahtfeld am Kompass |I| / 2) fließen 1 A durch den Draht. Wie groß ist der Ausschlag der Nadel?', zh: '在实验室的模型中（地磁场为 1，导线在指南针处的磁场为 |I| / 2），导线中有 1 A 电流。磁针偏转多大？', en: 'In the lab\'s model (Earth\'s field 1, wire\'s field at the compass |I| / 2) 1 A flows through the wire. How large is the needle\'s deflection?' },
      options: [
        { de: 'etwa 27°', zh: '约 27°', en: 'about 27°' },
        { de: 'etwa 23°', zh: '约 23°', en: 'about 23°' },
        { de: 'etwa 45°', zh: '约 45°', en: 'about 45°' },
        { de: 'etwa 90°', zh: '约 90°', en: 'about 90°' }
      ],
      answer: 0,
      explain: { de: 'Das Drahtfeld ist 0,5, das Erdfeld 1: tan α = 0,5, also α ≈ 26,6°, im Labor gerundet 27°. Die Nadel liegt zwischen beiden Feldern, aber näher am Erdfeld. Es ist mehr als die Hälfte von 45° (2 A), denn der Ausschlag wächst nicht gleichmäßig mit dem Strom.', zh: '导线磁场是 0.5，地磁场是 1：tan α = 0.5，所以 α ≈ 26.6°，实验室四舍五入显示 27°。磁针在两个磁场方向之间，更靠近地磁场。这比 2 A 时 45° 的一半还大，因为偏转并不是随电流均匀增加的。', en: 'The wire\'s field is 0.5, the Earth\'s field 1: tan α = 0.5, so α ≈ 26.6°, rounded to 27° in the lab. The needle lies between the two fields but nearer the Earth\'s field. That is more than half of 45° (2 A), because the deflection does not grow evenly with the current.' }
    }
  ],
  ledger: [
    { v: 27, calc: () => Math.atan(1 / 2) * 180 / Math.PI, approx: true, note: 'deflection at 1 A (deg, rounded)' },
    { v: 45, calc: () => Math.atan(2 / 2) * 180 / Math.PI, note: 'deflection at 2 A' },
    { v: 56, calc: () => Math.atan(3 / 2) * 180 / Math.PI, approx: true, note: 'deflection at 3 A' },
    { v: 63, calc: () => Math.atan(4 / 2) * 180 / Math.PI, approx: true, note: 'deflection at 4 A' },
    { v: 68, calc: () => Math.atan(5 / 2) * 180 / Math.PI, approx: true, note: 'deflection at 5 A' },
    { v: 90, calc: () => 90, note: 'upper bound of the deflection (right angle)' },
    { v: 1820, calc: () => 1820, note: 'year of the experiment' },
    { v: 0.5, calc: () => 1 / 2, note: 'wire field at 1 A' },
    { v: 1.5, calc: () => 3 / 2, note: 'tan at 3 A' },
    { v: 2.5, calc: () => 5 / 2, note: 'tan at 5 A' },
    { v: 56.3, calc: () => Math.atan(3 / 2) * 180 / Math.PI, note: 'calculated deflection at 3 A' },
    { v: 26.6, calc: () => Math.atan(1 / 2) * 180 / Math.PI, note: 'calculated deflection at 1 A' },
    { v: 68.2, calc: () => Math.atan(5 / 2) * 180 / Math.PI, note: 'calculated deflection at 5 A' },
    { v: 2, calc: () => 4e-7 / 20e-6 * 100, note: 'distance in cm for wire field = I/2 of 20 µT' },
    { v: 23, calc: () => 45 / 2, approx: true, note: 'wrong: half of 45 (rounded 22.5)' }
  ]
});
