/* O-D01 · Wissen: Licht als Welle: Huygens / 光的波动性：惠更斯原理 / Light as a wave: Huygens */
Lab.deep({
  id: 'O-D01',
  lead: {
    de: 'Ob Licht Teilchen oder Welle ist, lässt sich an zwei Dingen entscheiden, die nur Wellen können: [[beugung|Beugung]] und [[interferenz|Interferenz]]. Das [[huygens_prinzip|huygenssche Prinzip]] erklärt beides: Jeder Punkt einer [[wellenfront]] sendet eine kreisförmige [[elementarwelle]] aus, und die Überlagerung aller Elementarwellen ergibt die weitere Welle.',
    zh: '光是粒子还是波，可以用只有波才能做到的两件事来判断：[[beugung|衍射]]和[[interferenz|干涉]]。[[huygens_prinzip|惠更斯原理]]对两者都能解释：[[wellenfront]]上的每一点都发出一个圆形[[elementarwelle]]，所有子波叠加起来就得到继续传播的波。',
    en: 'Whether light is made of particles or waves can be decided by two things only waves can do: [[beugung|diffraction]] and [[interferenz|interference]]. [[huygens_prinzip|Huygens\' principle]] explains both: every point of a [[wellenfront|wavefront]] sends out a circular [[elementarwelle|wavelet]], and the superposition of all wavelets makes up the wave that goes on.'
  },
  seen: {
    de: `Du hast in der Wellenwanne gearbeitet, weil man Wasserwellen sehen kann – Licht nicht. Die Wellen laufen mit c = 10 cm/s von links auf eine Wand mit Öffnung. Bei 2 Hz ist die Wellenlänge λ = 5 cm, bei 4 Hz nur λ = 2,5 cm. Die Anzeige im Bild nennt dir das Verhältnis w / λ aus Öffnungsbreite w und Wellenlänge.

<table><tr><th>Öffnung w</th><th>λ</th><th>w / λ</th><th>hinter der Wand</th></tr><tr><td>12 cm</td><td>5 cm</td><td>2,4</td><td>fast gerades Bündel, nur an den Rändern gebeugt</td></tr><tr><td>3 cm</td><td>5 cm</td><td>0,6</td><td>Kreiswellen nach allen Seiten</td></tr><tr><td>3 cm</td><td>2,5 cm</td><td>1,2</td><td>deutlich gebündelter</td></tr></table>

Mit der Option „Elementarwellen zeigen“ hast du gesehen: In der breiten Öffnung sitzen viele Ausgangspunkte nebeneinander, in der schmalen bleibt praktisch nur einer.

Danach schwangen zwei Tauchkörper im gleichen Takt (d = 6 cm, λ = 5 cm). Der Messfühler zeigt den Ausschlag, bezogen auf eine einzelne Quelle (= 100 %), und den Gangunterschied Δs = r₁ − r₂. Auf den ruhigen Linien lag der Ausschlag unter 25 %, an den unruhigsten Stellen über 185 %. Bei zwei gleich starken Quellen wären 0 % und 200 % das Ideal.`,
    zh: `你在水波槽里做实验，因为水波看得见，光却看不见。水波以 c = 10 cm/s 从左边传向一堵带开口的墙。频率 2 Hz 时波长 λ = 5 cm，4 Hz 时只有 λ = 2.5 cm。图中的显示给出开口宽度 w 与波长之比 w / λ。

<table><tr><th>开口 w</th><th>λ</th><th>w / λ</th><th>墙后</th></tr><tr><td>12 cm</td><td>5 cm</td><td>2.4</td><td>几乎是平直的波束，只在边缘衍射</td></tr><tr><td>3 cm</td><td>5 cm</td><td>0.6</td><td>向四面八方的圆形波</td></tr><tr><td>3 cm</td><td>2.5 cm</td><td>1.2</td><td>明显更集中</td></tr></table>

打开“显示子波”后你看到：宽开口里并排有许多波源点，窄开口里实际上只剩一个。

接着两个振子以相同的节拍振动（d = 6 cm，λ = 5 cm）。探针显示相对于单个波源（= 100 %）的振幅，以及光程差 Δs = r₁ − r₂。在平静的线上振幅低于 25 %，在最剧烈的位置高于 185 %。两个波源同样强时，理想值是 0 % 和 200 %。`,
    en: `You worked in the ripple tank because water waves can be seen and light cannot. The waves run at c = 10 cm/s from the left towards a wall with an opening. At 2 Hz the wavelength is λ = 5 cm, at 4 Hz only λ = 2.5 cm. The display in the picture gives the ratio w / λ of opening width w to wavelength.

<table><tr><th>opening w</th><th>λ</th><th>w / λ</th><th>behind the wall</th></tr><tr><td>12 cm</td><td>5 cm</td><td>2.4</td><td>almost straight bundle, diffracted only at the edges</td></tr><tr><td>3 cm</td><td>5 cm</td><td>0.6</td><td>circular waves in all directions</td></tr><tr><td>3 cm</td><td>2.5 cm</td><td>1.2</td><td>clearly more bundled</td></tr></table>

With "Show wavelets" you saw: in the wide opening many starting points sit side by side, in the narrow one practically only one is left.

Then two dippers oscillated in step (d = 6 cm, λ = 5 cm). The probe shows the amplitude relative to one source alone (= 100 %) and the path difference Δs = r₁ − r₂. On the quiet lines the amplitude was below 25 %, at the liveliest places above 185 %. For two equally strong sources the ideal values are 0 % and 200 %.`
  },
  why: {
    de: `**Elementarwellen.** Stell dir vor, du schneidest aus einer laufenden Welle ein Stück heraus. Jeder Punkt der Wellenfront schwingt und regt seine Umgebung an – er ist selbst eine kleine Wellenquelle. Alle diese Quellen schwingen im Takt, und ihre Kreiswellen überlagern sich. Nach vorn verstärken sie sich zur neuen geraden Front. Zur Seite löschen sie sich weitgehend aus, weil dort Berg auf Tal trifft. Nur so bleibt eine breite Welle ein Bündel.

**Am Rand.** Am Rand der Öffnung fehlen die Nachbarn, die die seitlichen Anteile auslöschen würden. Deshalb biegt die Welle dort ein wenig in den Schattenraum – das ist Beugung. In einer schmalen Öffnung gibt es nur noch den Rand: Die Elementarwelle läuft frei nach allen Seiten.

**Entscheidend ist w / λ.** Ob Beugung auffällt, hängt nicht von der Öffnung allein ab, sondern vom Verhältnis zur Wellenlänge. Bei w / λ = 2,4 gibt es fast ein Bündel, bei 0,6 eine Kreiswelle, bei 1,2 dazwischen. Licht hat λ ≈ 0,0005 mm = 500 nm. Eine Tür ist millionenfach breiter – dort ist das Verhältnis riesig, und das Licht scheint geradlinig zu laufen. Beugung ist deutlich sichtbar, wenn die Öffnung nur einige Wellenlängen breit ist oder weniger.

**Interferenz.** Zwei Quellen im gleichen Takt senden Wellen, die an einem Punkt unterschiedlich weite Wege hinter sich haben. Der Gangunterschied Δs bestimmt, ob an diesem Punkt Berg auf Berg oder Berg auf Tal trifft. Weil Δs von Ort zu Ort wechselt, entsteht ein festes Muster aus ruhigen und unruhigen Linien. Genau dieses Muster zeigte Thomas Young 1802 mit Licht an zwei engen Spalten. Ein Strom von Teilchen könnte sich nicht auslöschen – das spricht für eine Welle.

**Reflexion und Brechung.** Auch sie folgen aus dem Prinzip. Bei der Reflexion liefert die Einhüllende der Elementarwellen: Einfallswinkel gleich Ausfallswinkel. Im Glas ist Licht langsamer als in Luft (c₂ < c₁): Die Elementarwellen kommen dort weniger weit, die Wellenfront knickt ab, und es gilt sin α / sin β = c₁ / c₂ (Winkel zum Lot). Die Frequenz bleibt gleich, die Wellenlänge wird kleiner. Newtons Teilchenmodell verlangte dagegen schnelleres Licht im Glas. Foucault fand 1850 in Wasser die kleinere Geschwindigkeit – für das Wellenmodell.`,
    zh: `**子波。** 想象从一列行进的波里截出一段。波面上的每一点都在振动，并带动周围——它本身就是一个小波源。所有这些波源同步振动，它们的圆形波叠加起来。向前，它们加强成新的平直波面；向两侧，它们大多相互抵消，因为那里波峰遇到波谷。宽的波正是这样才保持为一束。

**边缘。** 在开口的边缘缺少相邻的子波来抵消侧向的部分。所以波在那里稍稍弯进阴影区——这就是衍射。在很窄的开口里只剩下边缘：子波自由地向各个方向传播。

**关键是 w / λ。** 衍射是否明显，不只取决于开口本身，而取决于它与波长之比。w / λ = 2.4 时几乎是一束，0.6 时是圆形波，1.2 介于两者之间。光的 λ ≈ 0.0005 mm = 500 nm。门的宽度是它的几百万倍——比值极大，光看上去沿直线传播。开口只有几个波长宽或更窄时，衍射才明显可见。

**干涉。** 两个同步的波源发出的波，到达某一点时走过的路程不同。光程差 Δs 决定了这一点是波峰遇波峰，还是波峰遇波谷。Δs 随位置变化，于是出现由平静线和剧烈线组成的稳定图样。1802 年托马斯·杨正是用光和两条窄缝显示了这种图样。粒子流不可能相互抵消——这支持光是波。

**反射和折射。** 它们同样可由这一原理得出。反射时，子波的包络面给出：入射角等于反射角。光在玻璃里比在空气里慢（c₂ < c₁）：子波在那里传得没那么远，波面于是转折，并且 sin α / sin β = c₁ / c₂（角度从法线量起）。频率不变，波长变小。牛顿的粒子模型却要求光在玻璃里更快。1850 年傅科测得光在水中的速度更小——这支持波动模型。`,
    en: `**Wavelets.** Imagine cutting a piece out of a running wave. Every point of the wavefront oscillates and sets its surroundings moving – it is itself a small source of waves. All these sources oscillate in step and their circular waves superpose. Forwards they reinforce into the new straight front. Sideways they largely cancel, because there crest meets trough. Only this keeps a wide wave a bundle.

**At the edge.** At the edge of the opening the neighbours are missing that would cancel the sideways parts. So the wave bends a little into the shadow – that is diffraction. In a narrow opening only the edge is left: the wavelet runs freely in all directions.

**What counts is w / λ.** Whether diffraction is noticeable depends not on the opening alone but on its ratio to the wavelength. At w / λ = 2.4 there is almost a bundle, at 0.6 a circular wave, at 1.2 something in between. Light has λ ≈ 0.0005 mm = 500 nm. A door is millions of times wider – the ratio is huge there and light seems to travel in straight lines. Diffraction is clearly visible when the opening is only a few wavelengths wide or less.

**Interference.** Two sources in step send waves that have travelled different distances when they reach a point. The path difference Δs decides whether crest meets crest or crest meets trough there. Since Δs changes from place to place, a fixed pattern of quiet and lively lines appears. This is exactly the pattern Thomas Young showed in 1802 with light and two narrow slits. A stream of particles could not cancel itself – this points to a wave.

**Reflection and refraction.** They follow from the principle as well. For reflection the envelope of the wavelets gives: angle of incidence equals angle of reflection. In glass light is slower than in air (c₂ < c₁): the wavelets get less far there, the wavefront turns, and sin α / sin β = c₁ / c₂ (angles measured from the normal). The frequency stays the same, the wavelength gets smaller. Newton's particle model, by contrast, required faster light in glass. In 1850 Foucault found the lower speed in water – in favour of the wave model.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen reichen für das Experiment: Die erste verknüpft Wellenlänge und Frequenz, die zweite sagt, wo zwei gleichphasige Quellen verstärken und wo sie auslöschen.',
      zh: '这个实验只需要两个公式：第一个把波长和频率联系起来，第二个说明两个同相波源在哪里加强、在哪里抵消。',
      en: 'Two equations are enough for the experiment: the first links wavelength and frequency, the second says where two sources in phase reinforce and where they cancel.'
    },
    eq: 'c = λ · f;   Δs = k · λ (Verstärkung), Δs = (k + ½) · λ (Auslöschung)',
    read: {
      de: 'Ausbreitungsgeschwindigkeit gleich Wellenlänge mal Frequenz. Verstärkung, wenn der Gangunterschied ein ganzzahliges Vielfaches von λ ist, Auslöschung bei einem halbzahligen Vielfachen; k = 0, ±1, ±2 …',
      zh: '传播速度等于波长乘频率。光程差是波长的整数倍时加强，是半波长的奇数倍时抵消；k = 0、±1、±2……',
      en: 'propagation speed equals wavelength times frequency. Reinforcement when the path difference is a whole multiple of λ, cancellation at a half-integer multiple; k = 0, ±1, ±2 …'
    },
    symbols: [
      ['c', { de: 'Ausbreitungsgeschwindigkeit der Welle in cm/s (hier 10 cm/s)', zh: '波的传播速度，单位 cm/s（这里是 10 cm/s）', en: 'propagation speed of the wave in cm/s (here 10 cm/s)' }],
      ['λ', { de: 'Wellenlänge in cm: Abstand zweier benachbarter Wellenberge', zh: '波长，单位 cm：相邻两个波峰的距离', en: 'wavelength in cm: distance between two neighbouring crests' }],
      ['f', { de: 'Frequenz in Hz (1 Hz = 1 / s)', zh: '频率，单位 Hz（1 Hz = 1 / s）', en: 'frequency in Hz (1 Hz = 1 / s)' }],
      ['Δs', { de: 'Gangunterschied r₁ − r₂ in cm: Wegunterschied vom Punkt zu den beiden Quellen', zh: '光程差 r₁ − r₂，单位 cm：该点到两个波源的路程之差', en: 'path difference r₁ − r₂ in cm: difference of the distances from the point to the two sources' }],
      ['k', { de: 'ganze Zahl (0, ±1, ±2 …)', zh: '整数（0、±1、±2……）', en: 'integer (0, ±1, ±2 …)' }]
    ],
    example: {
      de: `**Wellenlänge:** Bei f = 2 Hz ist λ = c / f = 10 cm/s / 2 Hz = **5 cm**. Bei f = 4 Hz ist λ = 10 cm/s / 4 Hz = **2,5 cm** – so stand es im Experiment.

**Ein Punkt der Wellenwanne:** Er ist 20 cm von der einen und 12,5 cm von der anderen Quelle entfernt (beide Quellen im Takt, λ = 5 cm). Dann ist Δs = 20 cm − 12,5 cm = 7,5 cm. Geteilt durch λ: Δs / λ = 7,5 / 5 = **1,5**. Das ist ein halbzahliges Vielfaches, also (k + ½) mit k = 1: Auslöschung, der Ausschlag liegt nahe bei 0 %.

Bei Δs = 5 cm = 1 λ oder Δs = 10 cm = 2 λ dagegen gäbe es Verstärkung.`,
      zh: `**波长：** f = 2 Hz 时，λ = c / f = 10 cm/s ÷ 2 Hz = **5 cm**。f = 4 Hz 时，λ = 10 cm/s ÷ 4 Hz = **2.5 cm**——实验里就是这样的。

**水波槽里的一个点：** 它到一个波源 20 cm，到另一个波源 12.5 cm（两个波源同步，λ = 5 cm）。于是 Δs = 20 cm − 12.5 cm = 7.5 cm。除以 λ：Δs / λ = 7.5 / 5 = **1.5**。这是半波长的奇数倍，即 (k + ½)，k = 1：相互抵消，振幅接近 0 %。

而 Δs = 5 cm = 1 λ 或 Δs = 10 cm = 2 λ 时，则是相互加强。`,
      en: `**Wavelength:** at f = 2 Hz, λ = c / f = 10 cm/s / 2 Hz = **5 cm**. At f = 4 Hz, λ = 10 cm/s / 4 Hz = **2.5 cm** – as in the experiment.

**A point in the ripple tank:** it is 20 cm from one source and 12.5 cm from the other (both sources in step, λ = 5 cm). Then Δs = 20 cm − 12.5 cm = 7.5 cm. Divided by λ: Δs / λ = 7.5 / 5 = **1.5**. That is a half-integer multiple, so (k + ½) with k = 1: cancellation, the amplitude is close to 0 %.

At Δs = 5 cm = 1 λ or Δs = 10 cm = 2 λ there would be reinforcement instead.`
    },
    deeper: {
      de: 'Die einfache Konstruktion mit Einhüllenden sagt nicht, warum keine Welle rückwärts läuft. Das klärte erst Augustin Fresnel mit der Interferenz der Elementarwellen: Rückwärts löschen sie sich aus (streng begründete es später Kirchhoff). Für einen einzelnen Spalt der Breite w liegt das erste Minimum bei sin α = λ / w. Für w = 12 cm und λ = 5 cm ist das 0,42, für w = 3 cm und λ = 2,5 cm schon 0,83. Wird w kleiner als λ, gibt es gar kein Minimum mehr: Die Welle verteilt sich über den ganzen Raum hinter der Wand. Die Zahlen gelten für diese Faustregel; die Simulation rechnet die Überlagerung der Elementarwellen selbst aus.',
      zh: '用包络面的简单作图并没有说明为什么没有向后传播的波。这是奥古斯丁·菲涅耳借助子波的干涉才解决的：向后时子波相互抵消（严格的论证后来由基尔霍夫给出）。对宽度为 w 的单缝，第一个极小出现在 sin α = λ / w 处。w = 12 cm、λ = 5 cm 时为 0.42，w = 3 cm、λ = 2.5 cm 时已是 0.83。当 w 小于 λ 时就不再有极小：波分布在墙后的整个空间。这些数字适用于这条经验规则；模拟则是自己计算子波的叠加。',
      en: 'The simple construction with envelopes does not say why no wave runs backwards. Augustin Fresnel settled that with the interference of the wavelets: backwards they cancel (Kirchhoff later gave the rigorous proof). For a single slit of width w the first minimum lies at sin α = λ / w. For w = 12 cm and λ = 5 cm that is 0.42, for w = 3 cm and λ = 2.5 cm already 0.83. If w gets smaller than λ there is no minimum at all: the wave spreads over the whole space behind the wall. The numbers belong to this rule of thumb; the simulation computes the superposition of the wavelets itself.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beugung gibt es nur bei sehr kleinen Öffnungen.“', zh: '“只有开口非常小时才有衍射。”', en: '"Diffraction only happens at very small openings."' },
      fix: {
        de: 'Auch die breite Öffnung (w / λ = 2,4) beugt die Welle, nämlich an den Rändern. Sie fällt nur kaum auf. Je kleiner das Verhältnis w / λ, desto stärker ist sie. Maßgeblich ist also die Wellenlänge, nicht die Öffnung allein.',
        zh: '宽开口（w / λ = 2.4）同样使波衍射，只是发生在边缘，不太显眼。w / λ 越小，衍射越强。所以起决定作用的是波长，而不只是开口本身。',
        en: 'The wide opening (w / λ = 2.4) also diffracts the wave, namely at the edges. It is just hardly noticeable. The smaller the ratio w / λ, the stronger it is. So the wavelength counts, not the opening alone.'
      }
    },
    {
      claim: { de: '„Bei Auslöschung geht Energie verloren.“', zh: '“抵消时能量就消失了。”', en: '"With cancellation, energy is lost."' },
      fix: {
        de: 'Die Energie wird umverteilt: Wo die Wellen sich auslöschen, ist das Wasser ruhig, dafür schwingt es an den verstärkenden Stellen stärker als bei einer einzelnen Quelle (bis 200 %). Die Wellen selbst bleiben unverändert und laufen jenseits des Treffpunkts weiter.',
        zh: '能量只是被重新分配：在抵消的地方水面平静，而在加强的地方振动比单个波源时更强（可达 200 %）。波本身没有改变，穿过相遇点后继续传播。',
        en: 'The energy is redistributed: where the waves cancel, the water is calm; at the reinforcing places it oscillates more strongly than for one source (up to 200 %). The waves themselves stay unchanged and run on beyond the meeting point.'
      }
    },
    {
      claim: { de: '„Beugung heißt: Die Welle wird an den Kanten reflektiert.“', zh: '“衍射就是波在边缘被反射。”', en: '"Diffraction means the wave is reflected at the edges."' },
      fix: {
        de: 'Reflexion schickt die Welle zurück. Bei Beugung läuft die Welle weiter, aber auch in Richtungen, die ein geradliniger Strahl nicht erreichen würde: in den geometrischen Schattenraum hinter der Wand.',
        zh: '反射是把波送回来。衍射时波继续向前传播，却也进入直线光束到不了的方向：墙后的几何阴影区。',
        en: 'Reflection sends the wave back. In diffraction the wave goes on, but also into directions a straight ray would not reach: the geometric shadow behind the wall.'
      }
    },
    {
      claim: { de: '„Da Licht nicht beugt, ist es kein Wellenvorgang.“', zh: '“光不衍射，所以它不是波。”', en: '"Light does not diffract, so it is not a wave."' },
      fix: {
        de: 'Licht beugt sehr wohl, nur ist seine Wellenlänge so klein (etwa 0,0005 mm), dass Fenster und Türen viel zu groß sind. An sehr feinen Spalten sieht man Beugung und Interferenz deutlich.',
        zh: '光当然会衍射，只是它的波长太小（约 0.0005 mm），窗和门相比之下大得多。在非常细的缝处，衍射和干涉都清晰可见。',
        en: 'Light diffracts very well, but its wavelength is so small (about 0.0005 mm) that windows and doors are far too large. At very fine slits diffraction and interference show clearly.'
      }
    }
  ],
  life: {
    de: `**Schall und Funk um die Ecke:** Schall mit 440 Hz hat bei etwa 340 m/s eine Wellenlänge von rund 0,77 m – ähnlich groß wie eine Tür. Darum hörst du jemanden, den du nicht siehst: Der Schall wird an der Türöffnung gebeugt. UKW-Radio mit 100 MHz hat λ = 3 m und kommt oft noch hinter Häusern an; auch dort hilft die Beugung (neben Reflexion an Gebäuden).

**Licht:** Licht hat λ ≈ 0,0005 mm, deshalb wirft ein Fenster einen scharfen Lichtfleck. Wo man dennoch Beugung sieht, sind die Strukturen sehr fein: eine CD, ein Haar vor einem Laserpointer, ein Vorhang aus feinem Stoff vor einer Straßenlampe.

**Wellenbild in der Technik:** Weil Licht gebeugt wird, kann ein Mikroskop nur Strukturen auflösen, die nicht viel kleiner als die Wellenlänge sind.

Wie sich das Licht hinter einem Spalt genau verteilt, untersuchst du in der nächsten Lektion: Beugung.`,
    zh: `**拐弯的声音和电波：** 440 Hz 的声音在大约 340 m/s 时波长约 0.77 m——和一扇门差不多大。所以你听得到看不见的人：声音在门口发生了衍射。100 MHz 的调频广播 λ = 3 m，常常在房屋后面仍能收到；除了建筑物的反射，衍射也起作用。

**光：** 光的 λ ≈ 0.0005 mm，所以窗户投下的光斑边缘清晰。仍能看到衍射的地方，结构都很细：一张 CD、激光笔前的一根头发、路灯前的细纱窗帘。

**技术中的波动图像：** 因为光会衍射，显微镜只能分辨不比波长小很多的结构。

光在狭缝后究竟如何分布，你将在下一课研究：光的衍射。`,
    en: `**Sound and radio round the corner:** sound at 440 Hz has a wavelength of about 0.77 m at roughly 340 m/s – about as large as a door. That is why you hear someone you cannot see: the sound is diffracted at the doorway. FM radio at 100 MHz has λ = 3 m and often still arrives behind houses; diffraction helps there too (besides reflection from buildings).

**Light:** light has λ ≈ 0.0005 mm, so a window casts a sharp patch of light. Where you still see diffraction, the structures are very fine: a CD, a hair in front of a laser pointer, a curtain of fine fabric in front of a street lamp.

**Wave picture in technology:** because light is diffracted, a microscope can only resolve structures that are not much smaller than the wavelength.

How the light is distributed exactly behind a slit is what you investigate in the next lesson: Diffraction.`
  },
  quiz: [
    {
      q: {
        de: 'Wasserwellen mit f = 5 Hz laufen mit c = 10 cm/s auf eine Wand mit Öffnung. Hinter welcher Öffnung breiten sie sich am stärksten als Kreiswelle aus?',
        zh: '频率 f = 5 Hz、传播速度 c = 10 cm/s 的水波传向一堵带开口的墙。通过哪个开口后，它们最接近圆形波向外扩展？',
        en: 'Water waves with f = 5 Hz travel at c = 10 cm/s towards a wall with an opening. Behind which opening do they spread out most strongly as a circular wave?'
      },
      options: [
        { de: '1 cm breit', zh: '宽 1 cm', en: '1 cm wide' },
        { de: '10 cm breit', zh: '宽 10 cm', en: '10 cm wide' },
        { de: '40 cm breit', zh: '宽 40 cm', en: '40 cm wide' }
      ],
      answer: 0,
      explain: { de: 'λ = c / f = 10 / 5 = 2 cm. Die Öffnung mit w = 1 cm ist kleiner als λ (w / λ = 0,5): Nur eine Elementarwelle bleibt, sie läuft als Kreiswelle weiter. Bei 10 cm (w / λ = 5) und 40 cm (w / λ = 20) bleibt die Welle ein Bündel.', zh: 'λ = c / f = 10 / 5 = 2 cm。w = 1 cm 的开口比 λ 小（w / λ = 0.5）：只剩一个子波，以圆形波继续传播。10 cm（w / λ = 5）和 40 cm（w / λ = 20）时，波仍是一束。', en: 'λ = c / f = 10 / 5 = 2 cm. The opening with w = 1 cm is smaller than λ (w / λ = 0.5): only one wavelet is left and runs on as a circular wave. At 10 cm (w / λ = 5) and 40 cm (w / λ = 20) the wave stays a bundle.' }
    },
    {
      q: {
        de: 'Zwei gleich starke Quellen schwingen im gleichen Takt, λ = 5 cm. Ein Punkt ist 17,5 cm von der einen und 10 cm von der anderen Quelle entfernt. Was passiert dort?',
        zh: '两个同样强的波源以相同的节拍振动，λ = 5 cm。某点到一个波源 17.5 cm，到另一个 10 cm。那里会发生什么？',
        en: 'Two equally strong sources oscillate in step, λ = 5 cm. A point is 17.5 cm from one source and 10 cm from the other. What happens there?'
      },
      options: [
        { de: 'Auslöschung: Das Wasser bleibt nahezu ruhig.', zh: '抵消：水面几乎静止。', en: 'Cancellation: the water stays almost still.' },
        { de: 'Verstärkung: Der Ausschlag ist etwa doppelt so groß wie bei einer Quelle.', zh: '加强：振幅约为单个波源时的两倍。', en: 'Reinforcement: the amplitude is about twice that of one source.' },
        { de: 'Es kommt nur die Welle der näheren Quelle an.', zh: '只有较近波源的波到达。', en: 'Only the wave of the nearer source arrives.' }
      ],
      answer: 0,
      explain: { de: 'Δs = 17,5 cm − 10 cm = 7,5 cm = 1,5 λ. Das ist ein halbzahliges Vielfaches von λ: Berg trifft auf Tal, die Wellen löschen sich aus. Beide Wellen kommen an, nur eben mit entgegengesetztem Vorzeichen.', zh: 'Δs = 17.5 cm − 10 cm = 7.5 cm = 1.5 λ。这是半波长的奇数倍：波峰遇到波谷，两列波相互抵消。两列波都到达了，只是符号相反。', en: 'Δs = 17.5 cm − 10 cm = 7.5 cm = 1.5 λ. That is a half-integer multiple of λ: crest meets trough, the waves cancel. Both waves arrive, just with opposite signs.' }
    },
    {
      q: {
        de: 'Licht mit λ = 600 nm in Luft tritt in Glas ein, in dem seine Geschwindigkeit nur 1 / 1,5 der Geschwindigkeit in Luft beträgt (es ist 1,5-mal langsamer). Welche Wellenlänge hat es im Glas? (Die Frequenz ändert sich beim Übergang nicht.)',
        zh: '空气中 λ = 600 nm 的光进入玻璃，玻璃中的光速只有空气中的 1 / 1.5（即慢 1.5 倍）。它在玻璃中的波长是多少？（过界面时频率不变。）',
        en: 'Light with λ = 600 nm in air enters glass, where its speed is only 1 / 1.5 of that in air (it is 1.5 times slower). What is its wavelength in the glass? (The frequency does not change at the boundary.)'
      },
      options: [
        { de: '400 nm', zh: '400 nm', en: '400 nm' },
        { de: '900 nm', zh: '900 nm', en: '900 nm' },
        { de: '600 nm', zh: '600 nm', en: '600 nm' },
        { de: '1200 nm', zh: '1200 nm', en: '1200 nm' }
      ],
      answer: 0,
      explain: { de: 'Aus c = λ · f bei gleichem f folgt: Wird c auf das 1 / 1,5-Fache kleiner, schrumpft auch λ auf 600 nm / 1,5 = 400 nm.', zh: '由 c = λ · f，f 不变，c 缩小到 1 / 1.5，λ 也缩小为 600 nm / 1.5 = 400 nm。', en: 'From c = λ · f at the same f: if c becomes 1 / 1.5 as large, λ shrinks too, to 600 nm / 1.5 = 400 nm.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 10 / 2, note: 'λ at f = 2 Hz in cm (c = 10 cm/s)' },
    { v: 2.5, calc: () => 10 / 4, note: 'λ at f = 4 Hz in cm' },
    { v: 2.4, calc: () => 12 / 5, note: 'w/λ wide opening' },
    { v: 0.6, calc: () => 3 / 5, note: 'w/λ narrow opening' },
    { v: 1.2, calc: () => 3 / 2.5, note: 'w/λ narrow, λ = 2.5' },
    { v: 500, calc: () => 0.0005 * 1e6, note: 'λ of light 0.0005 mm in nm' },
    { v: 7.5, calc: () => 20 - 12.5, note: 'Δs example in cm' },
    { v: 1.5, calc: () => 7.5 / 5, note: 'Δs/λ example' },
    { v: 10, calc: () => 2 * 5, note: 'Δs = 2λ in cm' },
    { v: 0.42, calc: () => 5 / 12, note: 'sin α = λ/w, wide', approx: true },
    { v: 0.83, calc: () => 2.5 / 3, note: 'sin α = λ/w, narrow', approx: true },
    { v: 0.77, calc: () => 340 / 440, note: 'λ of 440 Hz sound in m', approx: true },
    { v: 3, calc: () => 3e8 / 100e6, note: 'λ of 100 MHz radio in m' },
    { v: 2, calc: () => 10 / 5, note: 'quiz 1: λ in cm' },
    { v: 0.5, calc: () => 1 / 2, note: 'quiz 1: w/λ for 1 cm' },
    { v: 20, calc: () => 40 / 2, note: 'quiz 1: w/λ for 40 cm' },
    { v: 7.5, calc: () => 17.5 - 10, note: 'quiz 2: Δs in cm' },
    { v: 400, calc: () => 600 / 1.5, note: 'quiz 3: λ in glass in nm' }
  ]
});
