/* S-D15 · Wissen: Brechung von Wasserwellen / 水波的折射 / Refraction of water waves */
Lab.deep({
  id: 'S-D15',
  lead: {
    de: 'In flachem Wasser laufen Wellen langsamer. Trifft eine gerade Welle schräg auf die Grenze zum flachen Wasser, dann wird ein Ende zuerst gebremst, und die Welle ändert ihre Richtung. Das ist die [[brechung|Brechung]]: **sin α / sin β = c₁ / c₂**.',
    zh: '水越浅，波走得越慢。如果直线波斜着射到浅水区的边界上，它的一端先被减速，波的传播方向就改变了。这就是[[brechung]]：**sin α / sin β = c₁ / c₂**。',
    en: 'Waves travel more slowly in shallow water. When a straight wave meets the edge of the shallow water at an angle, one end is slowed down first and the wave changes direction. This is [[brechung|refraction]]: **sin α / sin β = c₁ / c₂**.'
  },
  seen: {
    de: `Lange Dünung läuft auf eine Stufe im Meeresboden zu. Links ist das Wasser 4 m tief, rechts am Anfang nur 1 m. Alle 20 s kommt ein Kamm, also ist f = 0,05 Hz. Die Bewegung im Bild siehst du in Zeitraffer.

Die hellen Linien im Diagramm sind [[wellenfront|Wellenfronten]], zum Beispiel die Wellenkämme. Ihr Abstand ist die [[wellenlaenge|Wellenlänge]] λ. Links beträgt sie 125 m, rechts nur 63 m. Das Labor zeigt auch die Geschwindigkeiten: c₁ = 6,26 m/s und c₂ = 3,13 m/s.

Die rote Linie gibt die Laufrichtung an. Die gestrichelte Kante ist die Grenze. Senkrecht zu ihr steht das [[lot|Lot]]. Von ihm aus misst man den [[einfallswinkel|Einfallswinkel]] α und den [[brechungswinkel|Brechungswinkel]] β. Bei α = 30° war β = 14,5°, bei α = 60° war β = 25,7°. Bei α = 0° lief die Welle geradeaus, nur mit kürzerer Wellenlänge.

Zuletzt hast du bei α = 45° die Tiefe gesucht, bei der β = 30° ist: Es sind 2 m. So ändern sich die Werte bei α = 45°:

<table><tr><th>Tiefe rechts</th><th>c₂</th><th>λ₂</th><th>β</th></tr><tr><td>1 m</td><td>3,13 m/s</td><td>63 m</td><td>20,7°</td></tr><tr><td>2 m</td><td>4,43 m/s</td><td>89 m</td><td>30,0°</td></tr><tr><td>4 m</td><td>6,26 m/s</td><td>125 m</td><td>45,0°</td></tr></table>

In der letzten Zeile ist es rechts so tief wie links. Dann gibt es keine Grenze für die Welle, und sie läuft ungeknickt weiter.`,
    zh: `长长的涌浪传向海底的一个台阶。左侧水深 4 m，右侧开始时只有 1 m。每 20 s 来一个波峰，即 f = 0.05 Hz。画面中的运动是快放的。

图表中的亮线是[[wellenfront]]，例如波峰。相邻两线的距离就是[[wellenlaenge]] λ。左边是 125 m，右边只有 63 m。实验室还显示速度：c₁ = 6.26 m/s，c₂ = 3.13 m/s。

红线表示传播方向。虚线处的边缘就是边界。与它垂直的是[[lot]]。[[einfallswinkel]] α 和[[brechungswinkel]] β 都从法线量起。α = 30° 时 β = 14.5°，α = 60° 时 β = 25.7°。α = 0° 时波直线前进，只是波长变短。

最后你在 α = 45° 时寻找使 β = 30° 的水深：是 2 m。α = 45° 时各数值这样变化：

<table><tr><th>右侧水深</th><th>c₂</th><th>λ₂</th><th>β</th></tr><tr><td>1 m</td><td>3.13 m/s</td><td>63 m</td><td>20.7°</td></tr><tr><td>2 m</td><td>4.43 m/s</td><td>89 m</td><td>30.0°</td></tr><tr><td>4 m</td><td>6.26 m/s</td><td>125 m</td><td>45.0°</td></tr></table>

最后一行里右边和左边一样深。这时对波来说没有边界，它不弯折地继续前进。`,
    en: `Long swell runs towards a step in the sea floor. On the left the water is 4 m deep, on the right only 1 m at first. A crest arrives every 20 s, so f = 0.05 Hz. The motion in the picture is speeded up.

The light lines in the diagram are [[wellenfront|wavefronts]], for example the crests. Their spacing is the [[wellenlaenge|wavelength]] λ. On the left it is 125 m, on the right only 63 m. The lab also shows the speeds: c₁ = 6.26 m/s and c₂ = 3.13 m/s.

The red line shows the direction of travel. The dashed edge is the boundary. At right angles to it stands the [[lot|normal]]. The [[einfallswinkel|angle of incidence]] α and the [[brechungswinkel|angle of refraction]] β are measured from it. At α = 30°, β was 14.5°; at α = 60°, β was 25.7°. At α = 0° the wave went straight on, only with a shorter wavelength.

Finally, at α = 45°, you looked for the depth at which β = 30°: it is 2 m. This is how the values change at α = 45°:

<table><tr><th>depth on the right</th><th>c₂</th><th>λ₂</th><th>β</th></tr><tr><td>1 m</td><td>3.13 m/s</td><td>63 m</td><td>20.7°</td></tr><tr><td>2 m</td><td>4.43 m/s</td><td>89 m</td><td>30.0°</td></tr><tr><td>4 m</td><td>6.26 m/s</td><td>125 m</td><td>45.0°</td></tr></table>

In the last row the water is as deep on the right as on the left. Then there is no boundary for the wave, and it runs on without bending.`
  },
  why: {
    de: `**Warum ist die Welle im flachen Wasser langsamer?** Damit ein Wellenberg weiterrückt, muss Wasser waagerecht nachströmen: vorn baut es den Berg auf, hinten baut es ihn ab. Angetrieben wird das von der Schwerkraft, denn das höhere Wasser drückt stärker. In einer langen Welle in flachem Wasser strömt das Wasser von der Oberfläche bis zum Boden hin und her. Ist wenig Tiefe da, steht nur ein schmaler „Durchgang“ zur Verfügung. Es dauert länger, bis genug Wasser angekommen ist, und der Berg rückt langsamer voran. Die Rechnung dazu ergibt **c = √(g·h)**.

**Warum bleibt die Frequenz gleich?** An der Grenze staut sich nichts an, und kein Wellenkamm geht verloren. In jeder Minute kommen 3 Kämme an, also laufen auch 3 Kämme weiter. Weil sie dort langsamer sind, folgen sie dichter aufeinander: **λ = c / f**.

**Warum knickt die Welle ab?** Stell dir eine Reihe von Menschen vor, die sich untergehakt haben und schräg von einer Wiese auf tiefen Sand marschieren. Wer zuerst im Sand ist, macht kürzere Schritte. Die anderen laufen auf der Wiese noch mit langen Schritten weiter. Dadurch schwenkt die ganze Reihe herum. Genauso ergeht es der Wellenfront: Ihr eines Ende ist schon im flachen Wasser und langsam, das andere noch im tiefen und schnell.

Trifft die Front parallel zur Kante auf (α = 0°), dann erreichen alle Stellen die Grenze gleichzeitig. Keine Seite hat einen Vorsprung, die Richtung bleibt, nur λ wird kürzer.

**Wie gut ist das Modell?** c = √(g·h) gilt, wenn die Wellenlänge viel größer als die Wassertiefe ist. Hier passt das gut: 125 m Wellenlänge bei 4 m Tiefe. Kurze Wellen, die ein leichter Wind auf demselben Wasser macht, sind dagegen nur wenige Meter lang oder noch kürzer. Sie „spüren“ den Boden in 4 m Tiefe kaum und werden an der Stufe viel schwächer gebrochen. Außerdem wird an einer echten Stufe ein Teil der Welle reflektiert; das zeigt das Labor nicht.`,
    zh: `**为什么浅水里的波更慢？** 波峰要向前移动，水就得沿水平方向流动：在前面堆起波峰，在后面把它撤掉。推动这一过程的是重力，因为较高处的水压得更重。在浅水的长波中，从水面到水底的水都在来回流动。水浅时，可供流过的“通道”很窄。要等更久才能流来足够的水，波峰前进得就慢。具体计算给出 **c = √(g·h)**。

**为什么频率不变？** 边界处不会积压，也不会丢失波峰。每分钟到达 3 个波峰，就有 3 个波峰继续前进。因为它们在那边走得慢，前后挨得更近：**λ = c / f**。

**为什么波会弯折？** 想象一排人互相挽着胳膊，斜着从草地走进很深的沙地。先进沙地的人步子变小，其余的人在草地上仍然迈大步。于是整排人转了方向。波面也是这样：它的一端已经进入浅水、走得慢，另一端还在深水、走得快。

如果波面与边界平行地到达（α = 0°），各处同时到达边界。没有哪一边领先，方向不变，只有 λ 变短。

**这个模型有多准？** c = √(g·h) 的适用条件是波长远大于水深。这里很符合：水深 4 m，波长 125 m。而微风在同一片水面上吹起的短波只有几米长，甚至更短。它们几乎“感觉”不到 4 m 深处的水底，在台阶处的折射也弱得多。另外，在真实的台阶处有一部分波会被反射，实验室没有显示这一点。`,
    en: `**Why is the wave slower in shallow water?** For a crest to move on, water has to flow horizontally: it builds the crest up in front and takes it down behind. Gravity drives this, because the higher water presses harder. In a long wave in shallow water the water flows back and forth from the surface right down to the bottom. With little depth there is only a narrow "passage". It takes longer until enough water has arrived, and the crest advances more slowly. The calculation gives **c = √(g·h)**.

**Why does the frequency stay the same?** Nothing piles up at the boundary, and no crest gets lost. Every minute 3 crests arrive, so 3 crests travel on. Because they are slower there, they follow each other more closely: **λ = c / f**.

**Why does the wave bend?** Imagine a row of people with linked arms marching at an angle from a meadow onto deep sand. Whoever reaches the sand first takes shorter steps. The others are still taking long steps on the meadow. So the whole row swings round. The same happens to the wavefront: one end is already in shallow water and slow, the other is still in deep water and fast.

If the front arrives parallel to the edge (α = 0°), all its points reach the boundary at the same time. Neither side gets ahead, the direction stays, only λ gets shorter.

**How good is the model?** c = √(g·h) holds when the wavelength is much larger than the depth of the water. It fits well here: a wavelength of 125 m in water 4 m deep. Short waves that a light wind makes on the same water, by contrast, are only a few metres long or even shorter. They hardly "feel" the bottom 4 m down and are refracted much less at the step. Also, a real step reflects part of the wave; the lab does not show that.`
  },
  formula: {
    intro: {
      de: 'Eine gerade Front kommt schräg an. Ihr Ende A berührt die Grenze zuerst, ihr Ende B ist noch um die Strecke BD von der Grenze entfernt; D ist der Punkt, an dem B auf die Grenze trifft. Dafür braucht B die Zeit t, also ist BD = c₁·t. In derselben Zeit läuft die Welle von A aus im flachen Wasser nur c₂·t weit, bis zum Punkt E der neuen Front. Die Dreiecke ABD und AED haben rechte Winkel bei B und bei E und die gemeinsame Seite AD. Im ersten liegt bei A der Winkel α, im zweiten bei D der Winkel β. Also gilt sin α = c₁·t / AD und sin β = c₂·t / AD. Teilst du beides, fallen t und AD weg.',
      zh: '一个直的波面斜着过来。它的 A 端先碰到边界，这时 B 端离边界还有一段距离 BD；D 是 B 到达边界的点。B 走这段路用时 t，所以 BD = c₁·t。同样的时间里，从 A 出发的波在浅水中只走了 c₂·t，到达新波面上的 E 点。三角形 ABD 和 AED 分别在 B 和 E 处是直角，并且有公共边 AD。在第一个三角形中，A 处的角是 α；在第二个三角形中，D 处的角是 β。所以 sin α = c₁·t / AD，sin β = c₂·t / AD。两式相除，t 和 AD 都消掉了。',
      en: 'A straight front arrives at an angle. Its end A touches the boundary first, while its end B is still the distance BD away from the boundary; D is the point where B reaches it. B needs the time t for this, so BD = c₁·t. In the same time the wave starting at A travels only c₂·t in the shallow water, to the point E of the new front. The triangles ABD and AED have right angles at B and at E and share the side AD. In the first, the angle at A is α; in the second, the angle at D is β. So sin α = c₁·t / AD and sin β = c₂·t / AD. Divide one by the other, and t and AD drop out.'
    },
    eq: 'sin α / sin β = c₁ / c₂ = λ₁ / λ₂    c = √(g·h)',
    read: {
      de: 'Sinus Alpha durch Sinus Beta gleich c eins durch c zwei, gleich Lambda eins durch Lambda zwei. c gleich Wurzel aus g mal h.',
      zh: 'α 的正弦除以 β 的正弦，等于 c 一除以 c 二，也等于 λ 一除以 λ 二。c 等于根号下 g 乘 h。',
      en: 'sine alpha over sine beta equals c one over c two, equals lambda one over lambda two. c equals the square root of g times h.'
    },
    symbols: [
      ['α', { de: 'Einfallswinkel: zwischen Laufrichtung und Lot, im ersten Bereich', zh: '入射角：第一个区域中传播方向与法线的夹角', en: 'angle of incidence: between direction of travel and normal, in the first region' }],
      ['β', { de: 'Brechungswinkel: derselbe Winkel nach der Grenze', zh: '折射角：越过边界后的同一种夹角', en: 'angle of refraction: the same angle after the boundary' }],
      ['c₁, c₂', { de: 'Wellengeschwindigkeit vor und nach der Grenze in m/s', zh: '边界前后的波速，单位 m/s', en: 'wave speed before and after the boundary in m/s' }],
      ['λ₁, λ₂', { de: 'Wellenlänge vor und nach der Grenze in m', zh: '边界前后的波长，单位 m', en: 'wavelength before and after the boundary in m' }],
      ['g', { de: 'Fallbeschleunigung 9,81 m/s²', zh: '重力加速度 9.81 m/s²', en: 'acceleration of free fall 9.81 m/s²' }],
      ['h', { de: 'Wassertiefe in m', zh: '水深，单位 m', en: 'depth of the water in m' }]
    ],
    example: {
      de: `Tief: c₁ = √(9,81 m/s² · 4 m) = 6,26 m/s. Flach (1 m): c₂ = √(9,81 m/s² · 1 m) = 3,13 m/s. Ein Viertel der Tiefe ergibt die halbe Geschwindigkeit.

Bei α = 60°: sin β = sin 60° · c₂ / c₁ = 0,866 · 0,5 = 0,433, also **β = 25,7°**.

Bei α = 45° und 2 m Tiefe: c₁ / c₂ = √(4 / 2) = 1,41 und sin 45° / sin 30° = 1,41. Es passt.`,
      zh: `深水区：c₁ = √(9.81 m/s² × 4 m) = 6.26 m/s。浅水区（1 m）：c₂ = √(9.81 m/s² × 1 m) = 3.13 m/s。水深变为四分之一，速度变为一半。

α = 60° 时：sin β = sin 60° · c₂ / c₁ = 0.866 × 0.5 = 0.433，所以 **β = 25.7°**。

α = 45°、水深 2 m 时：c₁ / c₂ = √(4 / 2) = 1.41，而 sin 45° / sin 30° = 1.41。两者相符。`,
      en: `Deep: c₁ = √(9.81 m/s² · 4 m) = 6.26 m/s. Shallow (1 m): c₂ = √(9.81 m/s² · 1 m) = 3.13 m/s. A quarter of the depth gives half the speed.

At α = 60°: sin β = sin 60° · c₂ / c₁ = 0.866 · 0.5 = 0.433, so **β = 25.7°**.

At α = 45° and 2 m depth: c₁ / c₂ = √(4 / 2) = 1.41 and sin 45° / sin 30° = 1.41. It fits.`
    },
    deeper: {
      de: 'Die allgemeine Formel für Schwerewellen auf Wasser lautet c² = (g / k) · tanh(k·h) mit k = 2π / λ. Für λ viel größer als h ist tanh(k·h) ≈ k·h, und es bleibt c² = g·h. Für h größer als etwa λ/2 ist tanh(k·h) ≈ 1: Dann spielt die Tiefe keine Rolle mehr. Für die Dünung mit T = 20 s weicht die Näherung in 4 m tiefem Wasser um weniger als 1 % ab. Eine kleine Wasserwelle mit f = 5 Hz ist dagegen nach dieser Formel in 4 cm tiefem Wasser nur gut 6 cm lang: Für sie ist das schon fast tiefes Wasser, und c = √(g·h) wäre falsch.',
      zh: '水面重力波的一般公式是 c² = (g / k) · tanh(k·h)，其中 k = 2π / λ。当 λ 远大于 h 时，tanh(k·h) ≈ k·h，于是得到 c² = g·h。当 h 大于约 λ/2 时，tanh(k·h) ≈ 1：水深就不再起作用。对 T = 20 s 的涌浪，在 4 m 深的水中近似值的偏差不到 1 %。而 f = 5 Hz 的小水波，按这个公式在 4 cm 深的水中波长只有 6 cm 多一点：对它来说这已几乎是深水，用 c = √(g·h) 就错了。',
      en: 'The general formula for gravity waves on water is c² = (g / k) · tanh(k·h) with k = 2π / λ. If λ is much larger than h, tanh(k·h) ≈ k·h, leaving c² = g·h. If h is more than about λ/2, tanh(k·h) ≈ 1: then the depth no longer matters. For the swell with T = 20 s the approximation is off by less than 1 % in water 4 m deep. A small water wave with f = 5 Hz, by contrast, is by this formula only a little over 6 cm long in water 4 cm deep: for it that is already almost deep water, and c = √(g·h) would be wrong.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im flachen Wasser sinkt die Frequenz, weil die Welle gebremst wird.“', zh: '“波被减速了，所以在浅水里频率变低。”', en: '"In shallow water the frequency drops because the wave is slowed down."' },
      fix: {
        de: 'Die [[frequenz]] gibt die Quelle der Wellen vor. An der Grenze kommen pro Sekunde so viele Kämme an, wie weiterlaufen. Kleiner werden c und λ.',
        zh: '[[frequenz]]由波源决定。边界处每秒到达多少波峰，就有多少继续前进。变小的是 c 和 λ。',
        en: 'The [[frequenz|frequency]] is set by the source. At the boundary as many crests travel on per second as arrive. What gets smaller are c and λ.'
      }
    },
    {
      claim: { de: '„Halb so schnell, also auch halb so großer Winkel.“', zh: '“速度减半，角度也减半。”', en: '"Half the speed, so half the angle too."' },
      fix: {
        de: 'Ist die Welle halb so schnell, dann wird sin β halb so groß wie sin α, nicht der Winkel selbst. Bei α = 60° ist β = 25,7° und nicht 30°.',
        zh: '波速减半时，sin β 是 sin α 的一半，减半的不是角度本身。α = 60° 时 β = 25.7°，不是 30°。',
        en: 'If the wave is half as fast, sin β is half of sin α; the angle itself is not halved. At α = 60°, β = 25.7°, not 30°.'
      }
    },
    {
      claim: { de: '„Ohne Richtungsänderung gibt es keine Brechung und auch sonst keine Änderung.“', zh: '“方向没变，就什么都没变。”', en: '"If the direction does not change, nothing changes."' },
      fix: {
        de: 'Bei senkrechtem Auftreffen bleibt die Richtung, aber Geschwindigkeit und Wellenlänge ändern sich trotzdem. Bei 1 m Tiefe sinkt λ von 125 m auf 63 m.',
        zh: '垂直入射时方向不变，但速度和波长照样改变。水深 1 m 时，λ 从 125 m 降到 63 m。',
        en: 'At perpendicular incidence the direction stays, but speed and wavelength still change. In water 1 m deep, λ drops from 125 m to 63 m.'
      }
    },
    {
      claim: { de: '„Die Welle schiebt das Wasser bis an den Strand mit.“', zh: '“波把水一路推到海滩上。”', en: '"The wave carries the water all the way to the beach."' },
      fix: {
        de: 'Draußen auf dem Meer wandert vor allem die Form und die Energie; die Wasserteilchen kreisen oder pendeln dabei nur ungefähr um ihren Platz. Erst in der Brandung, wenn die Welle bricht, wird Wasser deutlich nach vorn geworfen.',
        zh: '在外海，向前传播的主要是波形和能量；水粒子只是大致在原处打转或来回摆动。只有到了碎波带、波浪破碎时，水才明显地向前抛出。',
        en: 'Out at sea it is mainly the shape and the energy that travel; the water particles only circle or swing back and forth roughly where they are. Only in the surf, when the wave breaks, is water clearly thrown forward.'
      }
    }
  ],
  life: {
    de: `**Am Strand:** Meereswellen kommen oft schräg an. In flachem Wasser wird das küstennahe Ende eines Kamms früher langsam, und der Kamm dreht sich. Deshalb rollen die Wellen fast parallel zum Ufer heran.

**Landzungen und Buchten:** Vor einer Landzunge reicht das flache Wasser oft weiter ins Meer hinaus. Die Wellen schwenken von beiden Seiten auf sie zu und bringen dort viel Energie hin. In Buchten verteilt sich die Energie, dort ist es oft ruhiger.

**Tsunami:** Seine Wellenlänge misst oft weit über 100 km. Deshalb ist er selbst im 4000 m tiefen Ozean eine „Flachwasserwelle“: c = √(g·h) ergibt rund 700 km/h. Seekarten der Wassertiefe helfen, seine Ankunftszeit vorherzusagen.

**Licht:** Für Licht an der Grenze zwischen Luft und Glas gilt dasselbe Brechungsgesetz. Darauf beruhen Brillengläser und Linsen.

Im tiefen Wasser hängt die Geschwindigkeit von der Wellenlänge ab. Was dann mit einer Wellengruppe passiert, zeigt die nächste Lektion „Wellenpakete: Phasen- und Gruppengeschwindigkeit“.`,
    zh: `**在海滩上：** 海浪常常斜着过来。在浅水里，波峰靠岸的一端先慢下来，波峰就转了方向。所以海浪几乎平行于岸边涌来。

**岬角和海湾：** 岬角前方的浅水区常常向海里伸得更远。波从两侧转向它，把大量能量带到那里。在海湾里能量分散开来，那里往往比较平静。

**海啸：** 它的波长常常远超过 100 km。因此即使在 4000 m 深的大洋里，它也是“浅水波”：由 c = √(g·h) 得约 700 km/h。记录水深的海图有助于预报它到达的时间。

**光：** 光在空气和玻璃的界面上遵循同样的折射定律。眼镜片和透镜就以此为基础。

在深水中，速度取决于波长。这时一群波会怎样，下一课“波包：相速度与群速度”会告诉你。`,
    en: `**At the beach:** sea waves often arrive at an angle. In shallow water the end of a crest near the shore slows down earlier, and the crest turns. That is why the waves roll in almost parallel to the shore.

**Headlands and bays:** off a headland the shallow water often reaches further out to sea. The waves swing towards it from both sides and bring a lot of energy there. In bays the energy spreads out, and it is often calmer.

**Tsunami:** its wavelength is often well over 100 km. So even in an ocean 4000 m deep it is a "shallow-water wave": c = √(g·h) gives about 700 km/h. Charts of the water depth help to predict when it will arrive.

**Light:** light at the boundary between air and glass obeys the same law of refraction. Spectacle lenses and other lenses are based on it.

In deep water the speed depends on the wavelength. What then happens to a group of waves is shown in the next lesson, "Wave packets: phase and group velocity".`
  },
  quiz: [
    {
      q: {
        de: 'Es gilt c = √(g·h). Eine Welle mit λ₁ = 120 m läuft von 9 m tiefem in 1 m tiefes Wasser. Wie groß ist λ₂?',
        zh: '设 c = √(g·h) 成立。波长 λ₁ = 120 m 的波从 9 m 深的水进入 1 m 深的水。λ₂ 是多少？',
        en: 'Assume c = √(g·h). A wave with λ₁ = 120 m runs from water 9 m deep into water 1 m deep. What is λ₂?'
      },
      options: [
        { de: '40 m', zh: '40 m', en: '40 m' },
        { de: '13 m', zh: '13 m', en: '13 m' },
        { de: '120 m', zh: '120 m', en: '120 m' },
        { de: '360 m', zh: '360 m', en: '360 m' }
      ],
      answer: 0,
      explain: {
        de: 'Die Tiefe sinkt auf ein Neuntel, c also auf √(1/9) = 1/3. Bei gleicher Frequenz wird auch λ ein Drittel: 40 m.',
        zh: '水深变为九分之一，所以 c 变为 √(1/9) = 1/3。频率不变，λ 也变为三分之一：40 m。',
        en: 'The depth drops to a ninth, so c drops to √(1/9) = 1/3. At the same frequency λ also becomes a third: 40 m.'
      }
    },
    {
      q: {
        de: 'Eine Welle trifft mit sin α = 0,8 auf eine Grenze, hinter der sie halb so schnell ist. Was gilt?',
        zh: '一列波以 sin α = 0.8 射到边界上，越过边界后速度减半。哪一项正确？',
        en: 'A wave meets a boundary with sin α = 0.8; beyond it the wave is half as fast. Which is true?'
      },
      options: [
        { de: 'sin β = 0,4', zh: 'sin β = 0.4', en: 'sin β = 0.4' },
        { de: 'β = α / 2', zh: 'β = α / 2', en: 'β = α / 2' },
        { de: 'sin β = 1,6', zh: 'sin β = 1.6', en: 'sin β = 1.6' },
        { de: 'β = α', zh: 'β = α', en: 'β = α' }
      ],
      answer: 0,
      explain: {
        de: 'sin β = sin α · c₂ / c₁ = 0,8 · 0,5 = 0,4. Das Verhältnis gilt für die Sinuswerte, nicht für die Winkel.',
        zh: 'sin β = sin α · c₂ / c₁ = 0.8 × 0.5 = 0.4。成比例的是正弦值，不是角度。',
        en: 'sin β = sin α · c₂ / c₁ = 0.8 · 0.5 = 0.4. The ratio holds for the sines, not for the angles.'
      }
    },
    {
      q: {
        de: 'Lange Wellen (λ viel größer als die Tiefe) laufen schräg auf einen Strand zu, der zum Ufer hin gleichmäßig flacher wird. Was geschieht mit den Kämmen?',
        zh: '长波（λ 远大于水深）斜着传向海滩，水越靠岸越浅，变化均匀。波峰会怎样？',
        en: 'Long waves (λ much larger than the depth) approach at an angle a beach that gets steadily shallower towards the shore. What happens to the crests?'
      },
      options: [
        { de: 'Sie drehen sich allmählich immer mehr parallel zum Ufer.', zh: '它们逐渐转得越来越与岸平行。', en: 'They gradually turn to lie more and more parallel to the shore.' },
        { de: 'Sie drehen sich allmählich senkrecht zum Ufer.', zh: '它们逐渐转得与岸垂直。', en: 'They gradually turn perpendicular to the shore.' },
        { de: 'Sie behalten ihre Richtung, weil es keine scharfe Kante gibt.', zh: '方向保持不变，因为没有清晰的边界。', en: 'They keep their direction, because there is no sharp edge.' }
      ],
      answer: 0,
      explain: {
        de: 'Das uferseitige Ende eines Kamms ist im flacheren Wasser und damit langsamer. Auch ohne scharfe Kante bricht die Welle stetig zum Lot hin, also dreht sich der Kamm parallel zum Ufer.',
        zh: '波峰靠岸的一端处在更浅的水里，因而更慢。即使没有清晰的边界，波也会连续地向法线偏折，所以波峰转向与岸平行。',
        en: 'The shoreward end of a crest is in shallower water and therefore slower. Even without a sharp edge the wave is continuously refracted towards the normal, so the crest turns parallel to the shore.'
      }
    }
  ],
  ledger: [
    { v: 4, calc: () => 4, note: 'deep depth m' }, { v: 1, calc: () => 1, note: 'shallow depth m' }, { v: 5, calc: () => 5, note: 'small wave f Hz' }, { v: 2, calc: () => 2, note: 'depth found m' },
    { v: 125, calc: () => Math.sqrt(9.81 * 4) * 20, note: 'lambda1 m' },
    { v: 63, calc: () => Math.sqrt(9.81) * 20, note: 'lambda2 at 1 m' },
    { v: 89, calc: () => Math.sqrt(9.81 * 2) * 20, note: 'lambda2 at 2 m' },
    { v: 6.26, calc: () => Math.sqrt(9.81 * 4), note: 'c1' }, { v: 3.13, calc: () => Math.sqrt(9.81), note: 'c2 1 m' }, { v: 4.43, calc: () => Math.sqrt(9.81 * 2), note: 'c2 2 m' }, { v: 0.05, calc: () => 1 / 20, note: 'swell f Hz' }, { v: 3, calc: () => 60 / 20, note: 'crests per minute' }, { v: 40, calc: () => 120 * Math.sqrt(1 / 9), note: 'quiz lambda2 m' },
    { v: 30, calc: () => 30, note: 'angle' }, { v: 60, calc: () => 60, note: 'angle' }, { v: 45, calc: () => 45, note: 'angle' }, { v: 0, calc: () => 0, note: 'normal incidence' },
    { v: 14.5, calc: () => Math.asin(0.5 * 0.5) * 180 / Math.PI, note: 'beta at 30, 1 m' },
    { v: 25.7, calc: () => Math.asin(Math.sin(Math.PI / 3) / 2) * 180 / Math.PI, note: 'beta at 60, 1 m' },
    { v: 20.7, calc: () => Math.asin(Math.sin(Math.PI / 4) / 2) * 180 / Math.PI, note: 'beta at 45, 1 m' },
    { v: 30.0, calc: () => Math.asin(Math.sin(Math.PI / 4) * Math.sqrt(0.5)) * 180 / Math.PI, note: 'beta at 45, 2 m' },
    { v: 45.0, calc: () => 45, note: 'beta without step' },
    { v: 9.81, calc: () => 9.81, note: 'g' },
    { v: 0.866, calc: () => Math.sin(Math.PI / 3), note: 'sin 60' }, { v: 0.5, calc: () => Math.sqrt(1 / 4), note: 'c2/c1' }, { v: 0.433, calc: () => Math.sin(Math.PI / 3) / 2, note: 'sin beta' },
    { v: 1.41, calc: () => Math.SQRT2, note: 'c1/c2 at 2 m' },
    { v: 6, calc: () => { let k = 100; for (let i = 0; i < 60; i++) k = (10 * Math.PI) ** 2 / 9.81 / Math.tanh(0.04 * k); return Math.floor(200 * Math.PI / k); }, note: 'real wavelength cm at 4 cm, gravity only (a little over 6)' },
    { v: 100, calc: () => 100, note: 'tsunami wavelength km, typical' }, { v: 4000, calc: () => 4000, note: 'ocean depth m' },
    { v: 700, calc: () => Math.round(Math.sqrt(9.81 * 4000) * 3.6 / 100) * 100, note: 'tsunami speed km/h' }
  ]
});
