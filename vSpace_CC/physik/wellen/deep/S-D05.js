/* S-D05 · Wissen: Resonanz / 共振 / Resonance */
Lab.deep({
  id: 'S-D05',
  lead: {
    de: 'Wird ein schwingungsfähiges System ständig von außen angeregt, schwingt es nach dem Einschwingen mit der Frequenz des Erregers. Passt diese Frequenz zur [[eigenfrequenz]] f₀ des Systems, wächst die [[amplitude]] stark an: Das ist [[resonanz]]. Die [[daempfung]] bestimmt, wie weit sie wachsen kann.',
    zh: '一个能振动的系统如果不断受到外界驱动，稳定后就按驱动的频率振动。当这个频率与系统的[[eigenfrequenz]] f₀ 相符时，[[amplitude]]会急剧增大：这就是[[resonanz]]。它能增大到什么程度，由[[daempfung]]决定。',
    en: 'When a system that can oscillate is driven again and again from outside, it settles into an oscillation at the frequency of the driver. If this frequency matches the [[eigenfrequenz]] f₀ of the system, the [[amplitude]] grows strongly: this is [[resonanz]]. The [[daempfung]] decides how far it can grow.'
  },
  seen: {
    de: `Du hattest ein Federpendel mit m = 200 g und D = 20 N/m. Angestoßen und losgelassen, würde es mit f₀ = 1,59 Hz schwingen. Ein Motor bewegte aber den Aufhängepunkt der Feder dauernd um 0,5 cm auf und ab, mit der **Erregerfrequenz** f, die du gewählt hast. Du hast jedes Mal gewartet, bis „gleichmäßig“ erschien, und dann die Amplitude eingetragen:

<table><tr><th>f</th><th>Amplitude, schwach (Luft)</th><th>Amplitude, stark (Flügel in Wasser)</th></tr><tr><td>0,5 Hz</td><td>0,6 cm</td><td>–</td></tr><tr><td>1,0 Hz</td><td>–</td><td>0,8 cm</td></tr><tr><td>1,4 Hz</td><td>2,2 cm</td><td>–</td></tr><tr><td>1,5 Hz</td><td>4,1 cm</td><td>–</td></tr><tr><td>1,6 Hz</td><td>9,7 cm</td><td>2,5 cm</td></tr><tr><td>1,7 Hz</td><td>3,3 cm</td><td>–</td></tr><tr><td>1,8 Hz</td><td>1,8 cm</td><td>–</td></tr><tr><td>3,0 Hz</td><td>0,2 cm</td><td>–</td></tr></table>

Trägst du die Werte bei schwacher Dämpfung über f auf, entsteht die **Resonanzkurve** mit einem schmalen, hohen Gipfel nahe f₀. Bei 1,6 Hz schwingt der Körper fast 20-mal so weit wie der Aufhängepunkt. Im Diagramm zeigt die gestrichelte Kurve die Bewegung des Motors, die blaue die des Körpers.

Dabei siehst du auch die **Phase**: Deutlich unterhalb von f₀ bewegen sich Motor und Körper fast im gleichen Takt, deutlich oberhalb fast genau gegeneinander. Bei starker Dämpfung kamst du bei 1,6 Hz nur noch auf 2,5 cm statt 9,7 cm. Die ganze Resonanzkurve ist dann viel niedriger und zugleich breiter.`,
    zh: `你用的是一个弹簧振子：m = 200 g，D = 20 N/m。拉一下再松手，它本来会以 f₀ = 1.59 Hz 振动。可是电动机让弹簧的悬挂点不停地上下移动 0.5 cm，移动的频率就是你选的**驱动频率** f。你每次都等到出现“已稳定”，再记录振幅：

<table><tr><th>f</th><th>振幅，弱（空气）</th><th>振幅，强（水中的叶片）</th></tr><tr><td>0.5 Hz</td><td>0.6 cm</td><td>–</td></tr><tr><td>1.0 Hz</td><td>–</td><td>0.8 cm</td></tr><tr><td>1.4 Hz</td><td>2.2 cm</td><td>–</td></tr><tr><td>1.5 Hz</td><td>4.1 cm</td><td>–</td></tr><tr><td>1.6 Hz</td><td>9.7 cm</td><td>2.5 cm</td></tr><tr><td>1.7 Hz</td><td>3.3 cm</td><td>–</td></tr><tr><td>1.8 Hz</td><td>1.8 cm</td><td>–</td></tr><tr><td>3.0 Hz</td><td>0.2 cm</td><td>–</td></tr></table>

把弱阻尼时的数值对 f 作图，就得到**共振曲线**：在 f₀ 附近有一个又窄又高的峰。在 1.6 Hz 时，物体摆动的幅度几乎是悬挂点的 20 倍。图像中的虚线表示电动机的运动，蓝线表示物体的运动。

在图像上还能看出**相位**：明显低于 f₀ 时，电动机和物体几乎同步运动；明显高于 f₀ 时，二者几乎正好相反。阻尼强时，在 1.6 Hz 只测到 2.5 cm，而不是 9.7 cm。这时整条共振曲线低得多，同时也更宽。`,
    en: `You had a spring pendulum with m = 200 g and D = 20 N/m. Pulled and let go, it would oscillate at f₀ = 1.59 Hz. But a motor kept moving the top of the spring up and down by 0.5 cm, at the **driving frequency** f that you chose. Each time you waited until "steady" appeared and then recorded the amplitude:

<table><tr><th>f</th><th>Amplitude, weak (air)</th><th>Amplitude, strong (vane in water)</th></tr><tr><td>0.5 Hz</td><td>0.6 cm</td><td>–</td></tr><tr><td>1.0 Hz</td><td>–</td><td>0.8 cm</td></tr><tr><td>1.4 Hz</td><td>2.2 cm</td><td>–</td></tr><tr><td>1.5 Hz</td><td>4.1 cm</td><td>–</td></tr><tr><td>1.6 Hz</td><td>9.7 cm</td><td>2.5 cm</td></tr><tr><td>1.7 Hz</td><td>3.3 cm</td><td>–</td></tr><tr><td>1.8 Hz</td><td>1.8 cm</td><td>–</td></tr><tr><td>3.0 Hz</td><td>0.2 cm</td><td>–</td></tr></table>

If you plot the weak-damping values against f, you get the **resonance curve** with a narrow, tall peak close to f₀. At 1.6 Hz the body swings almost 20 times as far as the suspension point. In the graph the dashed curve shows the motion of the motor, the blue one that of the body.

You can also see the **phase** there: well below f₀ motor and body move almost in step, well above it almost exactly against each other. With strong damping you reached only 2.5 cm instead of 9.7 cm at 1.6 Hz. The whole resonance curve is then much lower and also wider.`
  },
  why: {
    de: `Bei einer [[erzwungene_schwingung|erzwungenen Schwingung]] führt der Motor dem Pendel über die Feder Energie zu, und die Dämpfung nimmt ihm Energie weg. Entscheidend ist, **wann** der Motor zieht.

**Sehr langsam** (0,5 Hz): Der Körper hat genug Zeit und geht einfach mit dem Aufhängepunkt mit, fast im gleichen Takt. Seine Amplitude ist kaum größer als 0,5 cm.

**Sehr schnell** (3 Hz): Der Körper ist zu träge. Bevor er richtig in eine Richtung losgelaufen ist, zieht der Motor schon wieder in die andere. Er zittert nur ein wenig, und zwar fast genau gegenphasig.

**Nahe f₀:** Der Motor läuft dem Körper etwa eine Viertelperiode voraus. Dadurch wirkt die zusätzliche Federkraft, die der Motor erzeugt, fast immer in die Richtung, in die sich der Körper gerade bewegt. In jeder Periode kommt Energie dazu, und die Amplitude wächst.

Sie wächst aber nicht ewig. Je weiter der Körper schwingt, desto schneller bewegt er sich und desto mehr Energie geht durch die Dämpfung verloren. Gleichmäßig ist die Schwingung, wenn in jeder Periode genauso viel Energie dazukommt, wie verloren geht. Darum dauert das Einschwingen etwas.

Es ist wie beim Anschubsen einer Schaukel: Kleine Stöße im richtigen Takt summieren sich, Stöße im falschen Takt treiben manchmal an und bremsen manchmal, sodass sich nicht viel ansammelt.`,
    zh: `在[[erzwungene_schwingung]]中，电动机通过弹簧给振子输入能量，阻尼则把能量带走。关键在于电动机**什么时候**拉。

**很慢时**（0.5 Hz）：物体有足够的时间，只是跟着悬挂点一起动，步调几乎一致。它的振幅比 0.5 cm 大不了多少。

**很快时**（3 Hz）：物体的惯性让它跟不上。它还没有朝一个方向好好动起来，电动机就已经往反方向拉了。它只是轻微抖动，而且几乎正好反相。

**在 f₀ 附近：** 电动机比物体大约超前四分之一周期。这样一来，电动机给弹簧带来的那部分额外的力，几乎总是顺着物体此刻运动的方向。每个周期都有能量加进来，振幅就越来越大。

但它不会无限增大。物体摆得越远，运动就越快，被阻尼带走的能量也越多。当每个周期输入的能量与损失的能量一样多时，振动就稳定了。所以达到稳定需要一段时间。

这就像推秋千：节拍对了，一次次小小的推力会累积起来；节拍不对，推力有时加速、有时阻碍，积累不起多少。`,
    en: `In a [[erzwungene_schwingung]] the motor feeds energy into the pendulum through the spring, and damping takes energy away. What matters is **when** the motor pulls.

**Very slow** (0.5 Hz): the body has enough time and simply follows the suspension point, almost in step. Its amplitude is hardly more than 0.5 cm.

**Very fast** (3 Hz): the body is too sluggish. Before it has really started moving one way, the motor is already pulling the other way. It only trembles a little, almost exactly in opposite phase.

**Near f₀:** the motor runs about a quarter period ahead of the body. So the extra spring force that the motor creates almost always acts in the direction the body is moving at that moment. Energy is added in every period, and the amplitude grows.

It does not grow for ever, though. The farther the body swings, the faster it moves and the more energy damping removes. The oscillation is steady when each period adds as much energy as is lost. That is why it takes a while to settle.

It is like pushing a swing: small pushes in the right rhythm add up, pushes in the wrong rhythm sometimes help and sometimes brake, so not much builds up.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen reichen für die Lage und die Höhe des Gipfels. Die erste liefert die Eigenfrequenz, die zweite die Amplitude, wenn genau mit f₀ angeregt wird. δ ist die Abklingkonstante: schwach δ = 0,25 1/s, stark δ = 1 1/s.',
      zh: '要知道峰的位置和高度，两个公式就够了。第一个给出固有频率，第二个给出恰好用 f₀ 驱动时的振幅。δ 是衰减常数：弱阻尼 δ = 0.25 1/s，强阻尼 δ = 1 1/s。',
      en: 'Two equations are enough for the position and height of the peak. The first gives the natural frequency, the second the amplitude when the driving frequency is exactly f₀. δ is the decay constant: weak δ = 0.25 1/s, strong δ = 1 1/s.'
    },
    eq: 'f₀ = 1/(2π) · √(D/m)    A(f₀) = s₀ · π · f₀ / δ',
    read: {
      de: 'f null gleich eins durch zwei Pi mal Wurzel aus D durch m. Die Amplitude bei f null ist s null mal Pi mal f null durch Delta.',
      zh: 'f₀ 等于二派分之一乘以根号下 D 除以 m。f₀ 处的振幅等于 s₀ 乘 π 乘 f₀ 再除以 δ。',
      en: 'f nought equals one over two pi times the square root of D over m. The amplitude at f nought is s nought times pi times f nought over delta.'
    },
    symbols: [
      ['f₀', { de: 'Eigenfrequenz in Hz', zh: '固有频率，单位 Hz', en: 'natural frequency in Hz' }],
      ['D', { de: 'Federkonstante in N/m', zh: '劲度系数，单位 N/m', en: 'spring constant in N/m' }],
      ['m', { de: 'Masse des Körpers in kg', zh: '物体质量，单位 kg', en: 'mass of the body in kg' }],
      ['s₀', { de: 'Amplitude des Aufhängepunkts (hier 0,5 cm)', zh: '悬挂点的振幅（这里是 0.5 cm）', en: 'amplitude of the suspension point (here 0.5 cm)' }],
      ['δ', { de: 'Abklingkonstante der Dämpfung in 1/s', zh: '阻尼的衰减常数，单位 1/s', en: 'decay constant of the damping in 1/s' }]
    ],
    example: {
      de: `Eigenfrequenz: m = 0,2 kg, also f₀ = 1/(2π) · √(20 / 0,2) Hz = 1/(2π) · 10 Hz = **1,59 Hz**.

Schwache Dämpfung: A(f₀) = 0,5 cm · π · 1,59 / 0,25 ≈ **10 cm**. Gemessen hast du bei 1,6 Hz 9,7 cm, denn 1,6 Hz liegt knapp neben f₀.

Starke Dämpfung: A(f₀) = 0,5 cm · π · 1,59 / 1 ≈ **2,5 cm**, wie in deiner Tabelle. Vierfaches δ, ein Viertel der Höhe.`,
      zh: `固有频率：m = 0.2 kg，所以 f₀ = 1/(2π) · √(20 / 0.2) Hz = 1/(2π) · 10 Hz = **1.59 Hz**。

弱阻尼：A(f₀) = 0.5 cm · π · 1.59 / 0.25 ≈ **10 cm**。你在 1.6 Hz 时测到 9.7 cm，因为 1.6 Hz 与 f₀ 还差一点点。

强阻尼：A(f₀) = 0.5 cm · π · 1.59 / 1 ≈ **2.5 cm**，和你的表格一致。δ 变为四倍，峰高就只有四分之一。`,
      en: `Natural frequency: m = 0.2 kg, so f₀ = 1/(2π) · √(20 / 0.2) Hz = 1/(2π) · 10 Hz = **1.59 Hz**.

Weak damping: A(f₀) = 0.5 cm · π · 1.59 / 0.25 ≈ **10 cm**. At 1.6 Hz you measured 9.7 cm, because 1.6 Hz is slightly off f₀.

Strong damping: A(f₀) = 0.5 cm · π · 1.59 / 1 ≈ **2.5 cm**, as in your table. Four times the δ, a quarter of the height.`
    },
    deeper: {
      de: 'Die ganze Resonanzkurve im Versuch folgt aus A(f) = s₀ / √((1 − f²/f₀²)² + (δ·f/(π·f₀²))²). Für sehr kleine f ergibt sich A ≈ s₀, für sehr große f geht A gegen null. Der höchste Punkt liegt genau genommen ein wenig unterhalb von f₀; bei den Dämpfungen im Versuch ist der Unterschied klein.',
      zh: '实验中的整条共振曲线由 A(f) = s₀ / √((1 − f²/f₀²)² + (δ·f/(π·f₀²))²) 给出。f 很小时 A ≈ s₀；f 很大时 A 趋于零。严格地说，最高点在 f₀ 稍低一点的地方；对实验中的这两种阻尼，差别很小。',
      en: 'The whole resonance curve of the experiment follows from A(f) = s₀ / √((1 − f²/f₀²)² + (δ·f/(π·f₀²))²). For very small f it gives A ≈ s₀, for very large f A goes to zero. Strictly speaking, the highest point lies a little below f₀; for the damping values in the experiment the difference is small.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je schneller man anregt, desto größer die Amplitude.“', zh: '“驱动得越快，振幅越大。”', en: '"The faster you drive, the larger the amplitude."' },
      fix: {
        de: 'Nur bis in die Nähe von f₀. Danach wird die Amplitude wieder kleiner: Bei 3,0 Hz waren es nur 0,2 cm, weniger als der Aufhängepunkt selbst ausschlägt.',
        zh: '只在接近 f₀ 之前是这样。越过之后振幅又变小：3.0 Hz 时只有 0.2 cm，比悬挂点自身的振幅还小。',
        en: 'Only up to near f₀. Beyond it the amplitude falls again: at 3.0 Hz it was only 0.2 cm, less than the suspension point itself moves.'
      }
    },
    {
      claim: { de: '„Bei Resonanz schwingt das Pendel plötzlich mit seiner eigenen Frequenz, egal was der Motor tut.“', zh: '“共振时，振子就按自己的频率振动，不管电动机怎么动。”', en: '"At resonance the pendulum oscillates at its own frequency, whatever the motor does."' },
      fix: {
        de: 'Die gleichmäßige erzwungene Schwingung hat **immer** die Erregerfrequenz f, auch bei 0,5 Hz oder 3,0 Hz. Die Eigenfrequenz entscheidet nur darüber, wie groß die Amplitude wird.',
        zh: '稳定的受迫振动**总是**按驱动频率 f 进行，0.5 Hz 或 3.0 Hz 时也一样。固有频率只决定振幅有多大。',
        en: 'The steady forced oscillation **always** has the driving frequency f, also at 0.5 Hz or 3.0 Hz. The natural frequency only decides how large the amplitude becomes.'
      }
    },
    {
      claim: { de: '„Für eine riesige Schwingung braucht man einen großen Antrieb.“', zh: '“要有很大的振动，就需要很大的驱动。”', en: '"A huge oscillation needs a huge drive."' },
      fix: {
        de: 'Der Motor bewegte den Aufhängepunkt nur um 0,5 cm, und doch kam der Körper auf 9,7 cm. Die Energie sammelt sich über viele Perioden an, solange der Takt stimmt und die Dämpfung schwach ist.',
        zh: '电动机只让悬挂点移动 0.5 cm，物体的振幅却达到了 9.7 cm。只要节拍对、阻尼弱，能量就能在许多个周期里不断积累。',
        en: 'The motor moved the suspension point by only 0.5 cm, yet the body reached 9.7 cm. Energy piles up over many periods as long as the rhythm fits and the damping is weak.'
      }
    },
    {
      claim: { de: '„Starke Dämpfung macht alle Schwingungen viermal kleiner.“', zh: '“强阻尼让所有的振动都缩小到四分之一。”', en: '"Strong damping makes every oscillation four times smaller."' },
      fix: {
        de: 'Das gilt nur nahe der Resonanz. Weit weg davon wirkt die Dämpfung kaum: Bei 1,0 Hz zeigt der Versuch mit Wasser 0,8 cm und in Luft ebenfalls 0,8 cm.',
        zh: '这只在共振附近成立。离共振远时，阻尼几乎不起作用：1.0 Hz 时，实验显示浸在水中是 0.8 cm，在空气中同样是 0.8 cm。',
        en: 'That holds only near resonance. Far from it damping hardly matters: at 1.0 Hz the lab shows 0.8 cm with the water and also 0.8 cm in air.'
      }
    }
  ],
  life: {
    de: `**Schaukel:** Wer im Takt der Eigenschwingung anschubst, bringt die Schaukel auch mit kleinen Stößen nach und nach hoch hinaus.

**Waschmaschine:** Beim Hochdrehen zum Schleudern rüttelt sie oft kurz stark. Dann passt die Drehfrequenz der ungleich verteilten Wäsche gerade zu einer Eigenfrequenz der aufgehängten Trommel. Dreht sie schneller, wird es wieder ruhiger.

**Bauwerke:** Brücken und hohe Türme werden so geplant, dass Wind oder Schritte sie nicht aufschaukeln, oder sie bekommen Schwingungsdämpfer.

**Musik:** Auch Luft in einem Rohr hat Eigenfrequenzen. Darum geht es als Nächstes bei „Pfeifen: stehende Schallwellen in Luftsäulen“.`,
    zh: `**秋千：** 按固有振动的节拍推，即使每次只轻轻一推，秋千也能一点点荡得很高。

**洗衣机：** 加速到脱水转速时，常常会有一小会儿震得很厉害。这时分布不均的衣物的转动频率正好与悬挂着的滚筒的某个固有频率相符。转得更快后，又会平稳下来。

**建筑物：** 设计桥梁和高塔时，要保证风或脚步不会让它越摇越厉害，或者给它装上减振器。

**音乐：** 管子里的空气也有固有频率。下一课《管乐：空气柱中的驻声波》讲的就是它。`,
    en: `**Swing:** if you push in the rhythm of the natural oscillation, even small pushes gradually take the swing high.

**Washing machine:** while speeding up to spin, it often shakes hard for a moment. Then the rotation frequency of the unevenly spread laundry just matches a natural frequency of the suspended drum. At higher speed it runs more quietly again.

**Structures:** bridges and tall towers are designed so that wind or footsteps cannot build up their swaying, or they get vibration dampers.

**Music:** air in a pipe has natural frequencies too. That is the topic of the next lesson, "Pipes: standing sound waves in air columns".`
  },
  quiz: [
    {
      q: { de: 'Ein Federpendel mit f₀ = 2 Hz wird dauerhaft mit 5 Hz angeregt. Mit welcher Frequenz schwingt der Körper, wenn die Bewegung gleichmäßig ist?', zh: '一个 f₀ = 2 Hz 的弹簧振子一直以 5 Hz 被驱动。运动稳定后，物体以什么频率振动？', en: 'A spring pendulum with f₀ = 2 Hz is driven continuously at 5 Hz. At what frequency does the body oscillate once the motion is steady?' },
      options: [
        { de: '5 Hz', zh: '5 Hz', en: '5 Hz' },
        { de: '2 Hz', zh: '2 Hz', en: '2 Hz' },
        { de: '3 Hz', zh: '3 Hz', en: '3 Hz' },
        { de: '7 Hz', zh: '7 Hz', en: '7 Hz' }
      ],
      answer: 0,
      explain: { de: 'Eine gleichmäßige erzwungene Schwingung hat immer die Erregerfrequenz. Weil 5 Hz weit über f₀ liegt, ist die Amplitude klein.', zh: '稳定的受迫振动总是按驱动频率进行。由于 5 Hz 远高于 f₀，振幅很小。', en: 'A steady forced oscillation always has the driving frequency. Because 5 Hz is far above f₀, the amplitude is small.' }
    },
    {
      q: { de: 'Am selben Pendel wie im Versuch wird die Masse von 200 g auf 800 g vervierfacht, D bleibt 20 N/m. Bei welcher Erregerfrequenz liegt jetzt ungefähr die Resonanz (schwache Dämpfung)?', zh: '把实验中振子的质量从 200 g 增加到四倍，即 800 g，D 仍是 20 N/m。现在共振大约出现在哪个驱动频率（弱阻尼）？', en: 'On the pendulum of the experiment the mass is quadrupled from 200 g to 800 g, D stays 20 N/m. At about which driving frequency is the resonance now (weak damping)?' },
      options: [
        { de: '0,80 Hz', zh: '0.80 Hz', en: '0.80 Hz' },
        { de: '3,18 Hz', zh: '3.18 Hz', en: '3.18 Hz' },
        { de: '0,40 Hz', zh: '0.40 Hz', en: '0.40 Hz' },
        { de: '1,59 Hz', zh: '1.59 Hz', en: '1.59 Hz' }
      ],
      answer: 0,
      explain: { de: 'f₀ ist proportional zu 1/√m. Vierfache Masse halbiert f₀: 1,59 Hz / 2 ≈ 0,80 Hz.', zh: 'f₀ 与 1/√m 成正比。质量变为四倍，f₀ 减半：1.59 Hz ÷ 2 ≈ 0.80 Hz。', en: 'f₀ is proportional to 1/√m. Four times the mass halves f₀: 1.59 Hz / 2 ≈ 0.80 Hz.' }
    },
    {
      q: { de: 'Ein Gerät steht auf Federn und wird genau mit seiner Eigenfrequenz gerüttelt. Die Frequenz des Rüttelns lässt sich nicht ändern. Was verkleinert die Amplitude?', zh: '一台仪器装在弹簧上，外界正好以它的固有频率摇晃它。摇晃的频率无法改变。什么办法能减小振幅？', en: 'A device stands on springs and is shaken exactly at its natural frequency. The shaking frequency cannot be changed. What reduces the amplitude?' },
      options: [
        { de: 'Einen Schwingungsdämpfer einbauen, der die Dämpfung erhöht', zh: '装一个能增大阻尼的减振器', en: 'Fit a damper that increases the damping' },
        { de: 'Die Dämpfung verringern', zh: '减小阻尼', en: 'Reduce the damping' },
        { de: 'Länger warten, bis die Schwingung von selbst aufhört', zh: '多等一会儿，振动会自己停下', en: 'Wait longer until the oscillation stops by itself' }
      ],
      answer: 0,
      explain: { de: 'Bei Resonanz ist die Amplitude etwa umgekehrt proportional zur Dämpfung. Weniger Dämpfung würde sie vergrößern, und solange weiter gerüttelt wird, hört die Schwingung nicht auf.', zh: '共振时振幅大约与阻尼成反比。减小阻尼会使振幅更大；只要摇晃不停，振动就不会停下。', en: 'At resonance the amplitude is roughly inversely proportional to the damping. Less damping would make it larger, and as long as the shaking goes on, the oscillation does not stop.' }
    }
  ],
  ledger: [
    { v: 1.59, calc: () => Math.sqrt(20 / 0.2) / (2 * Math.PI), note: 'f0 in Hz' },
    { v: 0.6, calc: () => 100 * 0.5 / Math.sqrt((100 - (Math.PI) ** 2) ** 2 + 4 * 0.0625 * (Math.PI) ** 2), note: 'A weak 0.5 Hz' },
    { v: 0.8, calc: () => 50 / Math.sqrt((100 - (2 * Math.PI) ** 2) ** 2 + 4 * (2 * Math.PI) ** 2), note: 'A strong 1.0 Hz' },
    { v: 2.2, calc: () => 50 / Math.sqrt((100 - (2.8 * Math.PI) ** 2) ** 2 + 0.25 * (2.8 * Math.PI) ** 2), note: 'A weak 1.4' },
    { v: 4.1, calc: () => 50 / Math.sqrt((100 - (3 * Math.PI) ** 2) ** 2 + 0.25 * (3 * Math.PI) ** 2), note: 'A weak 1.5' },
    { v: 9.7, calc: () => 50 / Math.sqrt((100 - (3.2 * Math.PI) ** 2) ** 2 + 0.25 * (3.2 * Math.PI) ** 2), note: 'A weak 1.6' },
    { v: 2.5, calc: () => 50 / Math.sqrt((100 - (3.2 * Math.PI) ** 2) ** 2 + 4 * (3.2 * Math.PI) ** 2), note: 'A strong 1.6' },
    { v: 3.3, calc: () => 50 / Math.sqrt((100 - (3.4 * Math.PI) ** 2) ** 2 + 0.25 * (3.4 * Math.PI) ** 2), note: 'A weak 1.7' },
    { v: 1.8, calc: () => 50 / Math.sqrt((100 - (3.6 * Math.PI) ** 2) ** 2 + 0.25 * (3.6 * Math.PI) ** 2), note: 'A weak 1.8' },
    { v: 0.2, calc: () => 50 / Math.sqrt((100 - (6 * Math.PI) ** 2) ** 2 + 0.25 * (6 * Math.PI) ** 2), note: 'A weak 3.0' },
    { v: 20, calc: () => Math.ceil(50 / Math.sqrt((100 - (3.2 * Math.PI) ** 2) ** 2 + 0.25 * (3.2 * Math.PI) ** 2) / 0.5), note: 'ratio body/suspension at 1.6 Hz = 19.46, written „almost 20“' },
    { v: 0.8, calc: () => 50 / Math.sqrt((100 - (2 * Math.PI) ** 2) ** 2 + 0.25 * (2 * Math.PI) ** 2), note: 'A weak 1.0 Hz' },
    { v: 10, calc: () => Math.sqrt(20 / 0.2), note: 'omega0 = sqrt(D/m) in 1/s' },
    { v: 10, calc: () => 0.5 * Math.PI * 1.59 / 0.25, approx: true, note: 'A(f0) weak in cm' },
    { v: 2.5, calc: () => 0.5 * Math.PI * 1.59 / 1, approx: true, note: 'A(f0) strong in cm' },
    { v: 0.80, calc: () => Math.sqrt(20 / 0.8) / (2 * Math.PI), note: 'quiz 2' },
    { v: 3.18, calc: () => 2 * Math.sqrt(20 / 0.2) / (2 * Math.PI), note: 'quiz 2 wrong option' },
    { v: 0.40, calc: () => Math.sqrt(20 / 0.2) / (2 * Math.PI) / 4, note: 'quiz 2 wrong option' }
  ]
});
