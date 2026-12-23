/* O-D18 · Wissen: Das Prisma: minimale Ablenkung / 棱镜的最小偏向角 / The prism: minimum deviation */
Lab.deep({
  id: 'O-D18',
  lead: {
    de: 'Ein [[prisma|Prisma]] lenkt Licht zur Basis hin ab. Wie stark, hängt vom [[einfallswinkel|Einfallswinkel]] α ab, aber nie ist die Ablenkung δ kleiner als ein bestimmter Wert δ_min. Genau dort läuft der Strahl symmetrisch durch das Glas – und daraus kann man die Brechzahl des Glases sehr genau bestimmen.',
    zh: '[[prisma]]使光向底边偏折。偏折多少取决于[[einfallswinkel]] α，但偏向角 δ 永远不会小于某个值 δ_min。恰好在那里，光线对称地穿过玻璃——由此可以非常精确地测出玻璃的折射率。',
    en: 'A [[prisma|prism]] bends light towards its base. How much depends on the [[einfallswinkel|angle of incidence]] α, but the deviation δ is never smaller than a certain value δ_min. Exactly there the ray runs symmetrically through the glass – and from this the refractive index of the glass can be found very precisely.'
  },
  seen: {
    de: `Vor dir stand ein Prisma aus Glas mit dem Spitzenwinkel γ = 60°. Ein Strahl traf unter dem Winkel α auf die erste Fläche, wurde zweimal gebrochen und verließ das Glas in eine neue Richtung. Der Winkel zwischen der ursprünglichen und der neuen Richtung ist die Ablenkung δ.

Dann hast du α zwischen 30° und 80° verändert. Die Anzeige und das Diagramm zeigen zum Beispiel:

<table><tr><th>α</th><th>Austrittswinkel</th><th>δ</th></tr><tr><td>30°</td><td>82,0°</td><td>52,0°</td></tr><tr><td>40°</td><td>60,3°</td><td>40,3°</td></tr><tr><td>49°</td><td>49,6°</td><td>38,6°</td></tr><tr><td>60°</td><td>40,2°</td><td>40,2°</td></tr><tr><td>80°</td><td>30,4°</td><td>50,4°</td></tr></table>

Die Ablenkung sinkt also zuerst, erreicht bei α ≈ 49° ihren kleinsten Wert 38,6° und steigt dann wieder. Im Diagramm sieht die Kurve wie eine flache Wanne aus.

Beachte, dass die Kurve nicht symmetrisch ist: Links vom Minimum fällt sie steil ab, rechts steigt sie sanfter an. Am Boden ist sie fast waagerecht. Dort kannst du α um einige Grad verstellen, und die Ablenkung δ ändert sich kaum.

Bei α = 49° verlief der Strahl im Glas praktisch parallel zur Basis: Mit den beiden [[lot|Loten]] bildete er 29,8° und 30,2°, also fast genau gleiche Winkel.

Zum Schluss hast du rotes und blaues Licht getrennt anzeigen lassen. Bei α = 49° wurde Rot um 38,4° abgelenkt, Blau um 39,1°.`,
    zh: `你面前是一块顶角 γ = 60° 的玻璃棱镜。光线以角 α 射到第一个面上，经过两次折射后沿新的方向离开玻璃。原方向与新方向之间的夹角就是偏向角 δ。

接着你在 30° 到 80° 之间改变 α。读数和图表给出的结果例如：

<table><tr><th>α</th><th>出射角</th><th>δ</th></tr><tr><td>30°</td><td>82.0°</td><td>52.0°</td></tr><tr><td>40°</td><td>60.3°</td><td>40.3°</td></tr><tr><td>49°</td><td>49.6°</td><td>38.6°</td></tr><tr><td>60°</td><td>40.2°</td><td>40.2°</td></tr><tr><td>80°</td><td>30.4°</td><td>50.4°</td></tr></table>

可见偏向角先减小，在 α ≈ 49° 时达到最小值 38.6°，然后又增大。图上的曲线像一个平缓的浴盆。

注意曲线并不对称：最小值左侧下降很陡，右侧上升较缓。底部几乎是水平的。在那里把 α 改变几度，偏向角 δ 几乎不变。

α = 49° 时，光线在玻璃中几乎平行于底边传播：它与两条[[lot]]的夹角分别是 29.8° 和 30.2°，几乎完全相等。

最后你让红光和蓝光分别显示。α = 49° 时，红光偏折 38.4°，蓝光偏折 39.1°。`,
    en: `In front of you stood a glass prism with the apex angle γ = 60°. A ray hit the first face at the angle α, was refracted twice and left the glass in a new direction. The angle between the original and the new direction is the deviation δ.

Then you varied α between 30° and 80°. The readout and the diagram show for example:

<table><tr><th>α</th><th>exit angle</th><th>δ</th></tr><tr><td>30°</td><td>82.0°</td><td>52.0°</td></tr><tr><td>40°</td><td>60.3°</td><td>40.3°</td></tr><tr><td>49°</td><td>49.6°</td><td>38.6°</td></tr><tr><td>60°</td><td>40.2°</td><td>40.2°</td></tr><tr><td>80°</td><td>30.4°</td><td>50.4°</td></tr></table>

So the deviation first falls, reaches its smallest value of 38.6° at α ≈ 49° and then rises again. In the diagram the curve looks like a shallow trough.

Note that the curve is not symmetric: left of the minimum it falls steeply, to the right it rises more gently. At the bottom it is almost level. There you can change α by a few degrees and the deviation δ hardly changes.

At α = 49° the ray ran practically parallel to the base inside the glass: it made 29.8° and 30.2° with the two [[lot|normals]], that is almost exactly equal angles.

Finally you had red and blue light shown separately. At α = 49° red was deviated by 38.4°, blue by 39.1°.`
  },
  why: {
    de: `Beim Eintritt in das Glas wird der Strahl zum Lot hin [[brechung|gebrochen]], beim Austritt vom Lot weg. An den schrägen Flächen eines Prismas addieren sich beide Knicke: Beide drehen den Strahl zur Basis hin. Eine planparallele Glasplatte ist anders: Dort hebt der zweite Knick den ersten wieder auf.

Sind β₁ und β₂ die Winkel im Glas zu den beiden Loten, so gilt immer **β₁ + β₂ = γ**, hier 60°. Macht man α größer, wächst β₁ und β₂ schrumpft. Die beiden Flächen teilen sich also die Arbeit verschieden auf. Bei kleinem α trifft der Strahl die zweite Fläche sehr schräg und knickt dort stark; bei großem α passiert das an der ersten Fläche. Dazwischen liegt das Minimum.

Warum liegt es gerade beim symmetrischen Weg? Licht kann jeden Weg auch rückwärts gehen. Schickt man den Strahl also unter dem Austrittswinkel hinein, kommt er unter α heraus und wird genauso stark abgelenkt. In der Tabelle siehst du das: α = 40° und α ≈ 60° ergeben fast dasselbe δ. Zu jedem δ über dem Minimum gehören also zwei Einfallswinkel, die die Rollen tauschen. Beim Minimum fallen beide zu einem einzigen zusammen. Dann muss Einfallswinkel gleich Austrittswinkel sein.

Ein Vergleich aus dem Alltag: In einer Talsohle gibt es zu jeder Höhe zwei Stellen, eine links und eine rechts. Ganz unten bleibt nur eine.

Wie groß ist δ_min? Das legt das Prisma selbst fest: Je größer die Brechzahl und je größer der Spitzenwinkel γ, desto stärker wird jeder Strahl mindestens abgelenkt. Der Einfallswinkel entscheidet nur, wie weit man über diesem Mindestwert liegt. Deshalb verrät δ_min etwas über das Material, wenn man γ kennt.

Die Farben: Die Brechzahl des Glases hängt von der [[wellenlaenge|Wellenlänge]] ab. Für Rot ist sie 1,5143, für Blau 1,5224. Blau wird also an beiden Flächen etwas stärker gebrochen. Dieses Auseinanderziehen heißt [[dispersion|Dispersion]]; aus weißem Licht wird ein [[spektrum|Spektrum]].`,
    zh: `光进入玻璃时向法线方向[[brechung]]，射出时偏离法线。在棱镜两个倾斜的面上，两次偏折是相加的：两次都使光线转向底边。平行玻璃板则不同：第二次偏折会把第一次抵消。

设玻璃中光线与两条法线的夹角为 β₁ 和 β₂，总有 **β₁ + β₂ = γ**，这里是 60°。α 增大时，β₁ 增大而 β₂ 减小，也就是说两个面分担偏折的比例在变。α 小时，光线很斜地射向第二个面，在那里偏折很大；α 大时，大偏折发生在第一个面。最小值就在两者之间。

为什么最小值恰好出现在对称光路上？光路是可逆的。如果让光线以出射角射入，它就以 α 射出，偏折程度完全一样。表中可以看到：α = 40° 和 α ≈ 60° 给出几乎相同的 δ。所以每一个大于最小值的 δ 都对应两个入射角，二者互换角色。在最小值处两者合为一个，这时入射角必定等于出射角。

生活中的比喻：在山谷里，每个高度都有左右两个位置；只有最低点只剩一个。

δ_min 有多大？这由棱镜本身决定：折射率越大、顶角 γ 越大，光线至少要偏折的角度就越大。入射角只决定实际偏向角比这个最小值大多少。所以只要知道 γ，δ_min 就能透露材料的信息。

颜色方面：玻璃的折射率与[[wellenlaenge]]有关。红光是 1.5143，蓝光是 1.5224。所以蓝光在两个面上都偏折得稍多一些。这种把颜色分开的现象叫[[dispersion]]；白光由此变成[[spektrum]]。`,
    en: `On entering the glass the ray is [[brechung|refracted]] towards the normal, on leaving away from it. At the slanted faces of a prism the two bends add up: both turn the ray towards the base. A plane-parallel glass plate is different: there the second bend cancels the first.

If β₁ and β₂ are the angles inside the glass to the two normals, then always **β₁ + β₂ = γ**, here 60°. Make α larger and β₁ grows while β₂ shrinks. So the two faces share the work differently. For small α the ray hits the second face very obliquely and bends strongly there; for large α that happens at the first face. The minimum lies in between.

Why is it at the symmetric path? Light can also travel every path backwards. So if you send the ray in at the exit angle, it comes out at α and is deviated by just the same amount. You see this in the table: α = 40° and α ≈ 60° give almost the same δ. So every δ above the minimum belongs to two angles of incidence that swap roles. At the minimum the two merge into one. Then the angle of incidence must equal the exit angle.

An everyday comparison: in a valley every height has two places, one on the left and one on the right. Right at the bottom only one is left.

How large is δ_min? The prism itself fixes that: the larger the refractive index and the larger the apex angle γ, the more every ray is deviated at the very least. The angle of incidence only decides how far above this minimum you are. So δ_min tells you something about the material if you know γ.

The colours: the refractive index of the glass depends on the [[wellenlaenge|wavelength]]. For red it is 1.5143, for blue 1.5224. So blue is refracted a little more at both faces. This pulling apart is called [[dispersion|dispersion]]; white light becomes a [[spektrum|spectrum]].`
  },
  formula: {
    intro: {
      de: `Bei minimaler Ablenkung ist der Weg symmetrisch. Daraus folgen drei Schritte:

1. Im Glas sind beide Winkel gleich: β₁ = β₂. Wegen β₁ + β₂ = γ ist β₁ = γ/2.

2. Außen sind Eintritts- und Austrittswinkel gleich α. Die Ablenkung ist an jeder Fläche α − β₁, zusammen δ_min = 2α − γ. Also ist α = (δ_min + γ)/2.

3. An der ersten Fläche gilt das Brechungsgesetz sin α = n · sin β₁ (außen Luft mit n ≈ 1).

Setzt man 1 und 2 in 3 ein und löst nach n auf, erhält man die Formel.`,
      zh: `最小偏向角时光路是对称的。由此分三步：

1. 玻璃内两个角相等：β₁ = β₂。因为 β₁ + β₂ = γ，所以 β₁ = γ/2。

2. 玻璃外的入射角和出射角都等于 α。每个面上的偏折是 α − β₁，合起来 δ_min = 2α − γ。所以 α = (δ_min + γ)/2。

3. 第一个面上满足折射定律 sin α = n · sin β₁（外面是空气，n ≈ 1）。

把 1 和 2 代入 3，解出 n，就得到公式。`,
      en: `At minimum deviation the path is symmetric. This gives three steps:

1. Inside the glass both angles are equal: β₁ = β₂. Since β₁ + β₂ = γ, β₁ = γ/2.

2. Outside, the angles of entry and exit both equal α. The deviation at each face is α − β₁, together δ_min = 2α − γ. So α = (δ_min + γ)/2.

3. At the first face the law of refraction holds: sin α = n · sin β₁ (air outside, n ≈ 1).

Put 1 and 2 into 3, solve for n, and you have the formula.`
    },
    eq: 'n = sin((δ_min + γ)/2) / sin(γ/2)',
    read: {
      de: 'n ist gleich Sinus von der halben Summe aus δ_min und γ, geteilt durch Sinus von γ halbe.',
      zh: 'n 等于 δ_min 与 γ 之和的一半的正弦，除以 γ 一半的正弦。',
      en: 'n equals the sine of half the sum of δ_min and γ, divided by the sine of half of γ.'
    },
    symbols: [
      ['n', { de: 'Brechzahl des Glases (ohne Einheit)', zh: '玻璃的折射率（无单位）', en: 'refractive index of the glass (no unit)' }],
      ['δ_min', { de: 'kleinste Ablenkung in Grad', zh: '最小偏向角，单位度', en: 'smallest deviation in degrees' }],
      ['γ', { de: 'Spitzenwinkel des Prismas in Grad', zh: '棱镜顶角，单位度', en: 'apex angle of the prism in degrees' }]
    ],
    example: {
      de: `Das Minimum liegt genauer bei δ_min ≈ 38,65°; die Anzeige zeigt 38,6°. Mit γ = 60°:

(38,65° + 60°)/2 ≈ 49,32°

n = sin 49,32° / sin 30° ≈ 0,7584 / 0,5 ≈ **1,517**

Das ist die Brechzahl, mit der das Experiment für den einfarbigen Strahl rechnet. Rundet man die Winkel früher, ändert sich die dritte Nachkommastelle.`,
      zh: `最小值更精确地是 δ_min ≈ 38.65°；读数显示 38.6°。取 γ = 60°：

(38.65° + 60°)/2 ≈ 49.32°

n = sin 49.32° / sin 30° ≈ 0.7584 / 0.5 ≈ **1.517**

这正是实验中单色光线所用的折射率。如果过早对角度取整，第三位小数就会改变。`,
      en: `More precisely the minimum is at δ_min ≈ 38.65°; the readout shows 38.6°. With γ = 60°:

(38.65° + 60°)/2 ≈ 49.32°

n = sin 49.32° / sin 30° ≈ 0.7584 / 0.5 ≈ **1.517**

This is the refractive index the experiment uses for the single-colour ray. If you round the angles earlier, the third decimal place changes.`
    },
    deeper: {
      de: 'Warum ist die Methode so genau? Nahe am Minimum ändert sich δ kaum, wenn man α verändert: Bei 44° sind es 39,1°, bei 54° sind es 39,0°. Ein kleiner Fehler beim Einstellen verfälscht δ_min deshalb fast gar nicht. Und γ und δ_min kann man mit einem Spektrometer sehr genau messen.',
      zh: '这个方法为什么这么精确？在最小值附近，改变 α 时 δ 几乎不变：α = 44° 时是 39.1°，α = 54° 时是 39.0°。因此调节时的小误差几乎不影响 δ_min。而 γ 和 δ_min 可以用分光计测得非常准。',
      en: 'Why is the method so precise? Near the minimum δ hardly changes when α is varied: at 44° it is 39.1°, at 54° it is 39.0°. So a small setting error hardly affects δ_min at all. And γ and δ_min can be measured very precisely with a spectrometer.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je größer der Einfallswinkel, desto größer die Ablenkung.“', zh: '“入射角越大，偏向角越大。”', en: '"The larger the angle of incidence, the larger the deviation."' },
      fix: {
        de: 'Das stimmt nur oberhalb von etwa 49°. Darunter wird δ kleiner, wenn α wächst: Von 30° auf 49° sinkt es von 52,0° auf 38,6°.',
        zh: '这只在大约 49° 以上才成立。在此之下，α 增大时 δ 减小：从 30° 到 49°，δ 由 52.0° 降到 38.6°。',
        en: 'That is only true above about 49°. Below that, δ gets smaller as α grows: from 30° to 49° it falls from 52.0° to 38.6°.'
      }
    },
    {
      claim: { de: '„Bei minimaler Ablenkung trifft der Strahl senkrecht auf das Prisma.“', zh: '“最小偏向角时，光线垂直射到棱镜上。”', en: '"At minimum deviation the ray hits the prism perpendicularly."' },
      fix: {
        de: 'Nein, bei diesem Prisma ist α dann etwa 49°. Symmetrisch heißt nicht senkrecht, sondern: Eintritt und Austritt sind spiegelbildlich, und im Glas läuft der Strahl parallel zur Basis.',
        zh: '不是，对这块棱镜来说，此时 α 约为 49°。对称不等于垂直，而是指入射和出射互为镜像，光线在玻璃中平行于底边。',
        en: 'No, for this prism α is then about 49°. Symmetric does not mean perpendicular; it means that entry and exit mirror each other and the ray runs parallel to the base inside the glass.'
      }
    },
    {
      claim: { de: '„Das Prisma färbt das Licht.“', zh: '“棱镜给光染上了颜色。”', en: '"The prism colours the light."' },
      fix: {
        de: 'Die Farben stecken schon im weißen Licht. Das Prisma lenkt sie nur verschieden stark ab und trennt sie dadurch.',
        zh: '这些颜色本来就在白光里。棱镜只是让它们偏折的程度不同，从而把它们分开。',
        en: 'The colours are already in the white light. The prism only deviates them by different amounts and so separates them.'
      }
    },
    {
      claim: { de: '„Rot hat die größere Wellenlänge und wird deshalb stärker abgelenkt.“', zh: '“红光波长较长，所以偏折更强。”', en: '"Red has the longer wavelength and is therefore deviated more."' },
      fix: {
        de: 'Im Glas ist die Brechzahl für kurze Wellenlängen größer. Deshalb wird Blau stärker abgelenkt als Rot, hier um 39,1° statt 38,4°.',
        zh: '在玻璃中，短波长的折射率更大。所以蓝光比红光偏折更强，这里是 39.1° 而不是 38.4°。',
        en: 'In glass the refractive index is larger for short wavelengths. So blue is deviated more than red, here 39.1° instead of 38.4°.'
      }
    }
  ],
  life: {
    de: `**Spektrometer:** Ein Prisma zerlegt das Licht einer Lampe in seine Farben. Oft stellt man es auf minimale Ablenkung: Diese Stellung lässt sich eindeutig wiederfinden, und Strahlen, die nicht ganz parallel ankommen, werden fast gleich stark abgelenkt. Das hilft, ein scharfes Bild zu bekommen. Bei einer Gaslampe zeigen die farbigen Linien, welche Stoffe darin leuchten.

**Werkstoffprüfung:** Man schleift aus einem Glas ein Prisma und misst δ_min mit Licht einer bestimmten Farbe. Daraus folgt die Brechzahl für genau diese Farbe. Glashersteller und Entwickler von Objektiven brauchen solche Werte.

**Glitzern:** Geschliffene Glaskristalle am Fenster werfen im Sonnenlicht bunte Flecken an die Wand.

**Regenbogen:** Auch Wassertropfen brechen Licht und zerlegen es in Farben. Beim Hauptregenbogen wird das Licht zusätzlich einmal im Tropfen reflektiert, und auch da gibt es eine kleinste Ablenkung, bei der sich viele Strahlen häufen.`,
    zh: `**分光计：** 棱镜把灯光分解成各种颜色。常常把它调到最小偏向角：这个位置可以准确地重新找到，而且不完全平行射来的光线偏向角几乎相同，这有助于得到清晰的像。对于气体灯，从彩色谱线可以看出里面是哪些物质在发光。

**材料检测：** 把一种玻璃磨成棱镜，用某一种颜色的光测出 δ_min，就能得出玻璃对这种颜色的折射率。玻璃厂商和镜头设计者需要这样的数值。

**闪光：** 挂在窗边的磨面玻璃水晶在阳光下会在墙上投出彩色光斑。

**彩虹：** 水滴也使光折射并分成各种颜色。形成主虹时，光还要在水滴内反射一次，那里同样存在一个最小偏向角，许多光线聚集在那里。`,
    en: `**Spectrometers:** a prism splits the light of a lamp into its colours. It is often set to minimum deviation: this position can be found again unambiguously, and rays that do not arrive quite parallel are deviated almost equally. That helps to get a sharp image. For a gas lamp, the coloured lines show which substances are glowing in it.

**Testing materials:** you grind a prism from a glass and measure δ_min with light of one particular colour. This gives the refractive index for exactly that colour. Glass makers and designers of camera lenses need such values.

**Sparkle:** cut glass crystals in a window throw coloured spots onto the wall in sunlight.

**Rainbow:** water droplets also refract light and split it into colours. For the primary rainbow the light is additionally reflected once inside the drop, and there too is a smallest deviation where many rays pile up.`
  },
  quiz: [
    {
      q: { de: 'Ein Prisma in Luft mit γ = 60° hat für gelbes Licht δ_min = 48°. Welche Brechzahl hat das Glas?', zh: '空气中一块 γ = 60° 的棱镜对黄光的最小偏向角 δ_min = 48°。玻璃的折射率是多少？', en: 'A prism in air with γ = 60° has δ_min = 48° for yellow light. What is the refractive index of the glass?' },
      options: [
        { de: 'etwa 1,62', zh: '约 1.62', en: 'about 1.62' },
        { de: 'etwa 1,49', zh: '约 1.49', en: 'about 1.49' },
        { de: 'etwa 1,80', zh: '约 1.80', en: 'about 1.80' }
      ],
      answer: 0,
      explain: { de: 'n = sin((48° + 60°)/2) / sin 30° = sin 54° / 0,5 ≈ 1,62.', zh: 'n = sin((48° + 60°)/2) / sin 30° = sin 54° / 0.5 ≈ 1.62。', en: 'n = sin((48° + 60°)/2) / sin 30° = sin 54° / 0.5 ≈ 1.62.' }
    },
    {
      q: { de: 'Beim Prisma aus dem Experiment gilt: α = 40° ergibt den Austrittswinkel 60,3° und δ = 40,3°. Wie groß ist δ, wenn der Strahl unter 60,3° einfällt?', zh: '实验中的棱镜：α = 40° 时出射角为 60.3°，δ = 40.3°。若光线以 60.3° 入射，δ 是多少？', en: 'For the prism in the experiment, α = 40° gives the exit angle 60.3° and δ = 40.3°. What is δ if the ray arrives at 60.3°?' },
      options: [
        { de: '40,3°', zh: '40.3°', en: '40.3°' },
        { de: '60,3°', zh: '60.3°', en: '60.3°' },
        { de: '38,6°', zh: '38.6°', en: '38.6°' },
        { de: '20,3°', zh: '20.3°', en: '20.3°' }
      ],
      answer: 0,
      explain: { de: 'Der Lichtweg ist umkehrbar: Der Strahl läuft denselben Weg rückwärts, tritt unter 40° aus und wird um dasselbe δ abgelenkt.', zh: '光路可逆：光线沿同一条路反向传播，以 40° 射出，偏向角相同。', en: 'The light path is reversible: the ray runs the same way backwards, leaves at 40° and is deviated by the same δ.' }
    },
    {
      q: { de: 'Ein Prisma mit γ = 40° steht in minimaler Ablenkung. Welchen Winkel bildet der Strahl im Glas mit jedem der beiden Lote?', zh: '顶角 γ = 40° 的棱镜处于最小偏向角。玻璃内光线与两条法线各成多大角？', en: 'A prism with γ = 40° is set to minimum deviation. What angle does the ray inside the glass make with each of the two normals?' },
      options: [
        { de: '20°', zh: '20°', en: '20°' },
        { de: '30°', zh: '30°', en: '30°' },
        { de: '40°', zh: '40°', en: '40°' }
      ],
      answer: 0,
      explain: { de: 'β₁ + β₂ = γ, und bei Symmetrie sind beide gleich: β = γ/2 = 20°.', zh: 'β₁ + β₂ = γ，对称时两角相等：β = γ/2 = 20°。', en: 'β₁ + β₂ = γ, and with symmetry both are equal: β = γ/2 = 20°.' }
    }
  ],
  ledger: (() => {
    const R = Math.PI / 180;
    const p = (a, n) => { const b1 = Math.asin(Math.sin(a * R) / n) / R, b2 = 60 - b1, a2 = Math.asin(n * Math.sin(b2 * R)) / R; return { b1, b2, a2, d: a + a2 - 60 }; };
    const N = 1.5168, dmin = () => 2 * Math.asin(N / 2) / R - 60;
    const r = (v, calc, note) => ({ v, calc, note });
    return [
      r(82.0, () => p(30, N).a2, 'exit angle at 30'), r(52.0, () => p(30, N).d, 'delta at 30'),
      r(60.3, () => p(40, N).a2, 'exit angle at 40'), r(40.3, () => p(40, N).d, 'delta at 40'),
      r(49.6, () => p(49, N).a2, 'exit angle at 49'), r(38.6, () => p(49, N).d, 'delta at 49'),
      r(40.2, () => p(60, N).a2, 'exit angle at 60'), r(40.2, () => p(60, N).d, 'delta at 60'),
      r(30.4, () => p(80, N).a2, 'exit angle at 80'), r(50.4, () => p(80, N).d, 'delta at 80'),
      r(29.8, () => p(49, N).b1, 'beta1 at 49'), r(30.2, () => p(49, N).b2, 'beta2 at 49'),
      r(38.4, () => p(49, 1.5143).d, 'red delta at 49'), r(39.1, () => p(49, 1.5224).d, 'blue delta at 49'),
      r(1.5143, () => 1.5143, 'n red (sim)'), r(1.5224, () => 1.5224, 'n blue (sim)'),
      r(38.65, dmin, 'delta min'), r(49.32, () => (dmin() + 60) / 2, 'alpha at minimum'),
      r(0.7584, () => Math.sin((dmin() + 60) / 2 * R), 'sine'), r(1.517, () => Math.sin((dmin() + 60) / 2 * R) / 0.5, 'n from formula'),
      r(39.1, () => p(44, N).d, 'delta at 44'), r(39.0, () => p(54, N).d, 'delta at 54'),
      r(1.62, () => Math.sin(54 * R) / 0.5, 'quiz n'), r(20, () => 40 / 2, 'quiz beta')
    ];
  })()
});
