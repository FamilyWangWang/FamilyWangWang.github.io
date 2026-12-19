/* M-D01 · Wissen: Waagerechter und schräger Wurf / 平抛与斜抛运动 / Projectile motion */
Lab.deep({
  id: 'M-D01',
  lead: {
    de: 'Jeder Wurf ist eine [[superposition]] zweier Bewegungen, die einander nicht stören: waagerecht gleichförmig weiter, senkrecht im freien Fall. Aus dieser einen Idee folgen die Parabelbahn, die Fallzeit t = √(2H / g) und die Wurfweite beim schrägen Wurf.',
    zh: '每一次抛体运动都是两个互不影响的运动的[[superposition]]：水平方向继续匀速运动，竖直方向做自由落体。由这一个想法就能得出抛物线轨迹、下落时间 t = √(2H / g)，以及斜抛的射程。',
    en: 'Every throw is a [[superposition]] of two motions that do not disturb each other: uniform motion horizontally, free fall vertically. This one idea gives the parabolic path, the fall time t = √(2H / g) and the range of the oblique throw.'
  },
  seen: {
    de: `Das Wurfgerät steht H = 80 cm über dem Sand. Es schießt die rote Kugel mit v₀ = 1,5 m/s waagerecht ab und lässt im selben Augenblick die graue Kugel fallen. Beide landen **gleichzeitig** nach 0,404 s. Im Stroboskopbild (alle 0,05 s) liegen sie immer auf gleicher Höhe: Die waagerechte Bewegung der roten Kugel ändert nichts an ihrem Fallen.

Zugleich kommt die rote Kugel in jedem 0,05-s-Abschnitt gleich weit nach rechts, nämlich 1,5 m/s · 0,05 s = 7,5 cm. Nach 0,20 s ist sie 30 cm vom Wurfgerät entfernt und um ½ · 9,81 m/s² · (0,20 s)² ≈ 20 cm gefallen.

Dann hast du die [[wurfweite]] bei verschiedenen v₀ gemessen. Die Flugzeit blieb 0,404 s:

<table><tr><th>v₀</th><th>Wurfweite</th><th>x<sub>W</sub> / v₀</th></tr><tr><td>1,0 m/s</td><td>40 cm</td><td>0,40 s</td></tr><tr><td>1,5 m/s</td><td>61 cm</td><td>0,40 s</td></tr><tr><td>2,0 m/s</td><td>81 cm</td><td>0,40 s</td></tr></table>

Beim schrägen Wurf (v₀ = 3,0 m/s, Start auf Höhe des Sandes) war die Weite bei **45°** am größten, nämlich 92 cm. Bei 30° und 60° waren es je 79 cm, bei 15° und 75° je 46 cm.`,
    zh: `发射器离沙面 H = 80 cm。它以 v₀ = 1.5 m/s 水平射出红球，同一瞬间放开灰球。两球**同时**落地，用时 0.404 s。在频闪照片（每 0.05 s 一次）中，它们始终在同一高度：红球的水平运动丝毫不影响它的下落。

同时，红球在每个 0.05 s 里向右前进的距离都相同：1.5 m/s × 0.05 s = 7.5 cm。0.20 s 后，它离发射器 30 cm，下落了 ½ × 9.81 m/s² × (0.20 s)² ≈ 20 cm。

接着你在不同的 v₀ 下测量了[[wurfweite]]。飞行时间始终是 0.404 s：

<table><tr><th>v₀</th><th>射程</th><th>x<sub>W</sub> / v₀</th></tr><tr><td>1.0 m/s</td><td>40 cm</td><td>0.40 s</td></tr><tr><td>1.5 m/s</td><td>61 cm</td><td>0.40 s</td></tr><tr><td>2.0 m/s</td><td>81 cm</td><td>0.40 s</td></tr></table>

斜抛时（v₀ = 3.0 m/s，起点与沙面等高），**45°** 时射程最大，为 92 cm。30° 和 60° 都是 79 cm，15° 和 75° 都是 46 cm。`,
    en: `The launcher stands H = 80 cm above the sand. It fires the red ball horizontally at v₀ = 1.5 m/s and drops the grey ball at the same instant. Both land **at the same time**, after 0.404 s. In the stroboscope picture (every 0.05 s) they are always at the same height: the horizontal motion of the red ball does not change its falling at all.

At the same time the red ball moves the same distance to the right in every 0.05 s interval, namely 1.5 m/s · 0.05 s = 7.5 cm. After 0.20 s it is 30 cm from the launcher and has fallen ½ · 9.81 m/s² · (0.20 s)² ≈ 20 cm.

Then you measured the [[wurfweite|range]] for different v₀. The flight time stayed 0.404 s:

<table><tr><th>v₀</th><th>range</th><th>x<sub>W</sub> / v₀</th></tr><tr><td>1.0 m/s</td><td>40 cm</td><td>0.40 s</td></tr><tr><td>1.5 m/s</td><td>61 cm</td><td>0.40 s</td></tr><tr><td>2.0 m/s</td><td>81 cm</td><td>0.40 s</td></tr></table>

In the oblique throw (v₀ = 3.0 m/s, start at the level of the sand) the range was largest at **45°**, namely 92 cm. At 30° and 60° it was 79 cm each, at 15° and 75° 46 cm each.`
  },
  why: {
    de: `Warum darf man die Bewegung in zwei Teile zerlegen? Nach dem Abwurf wirkt (ohne Luftwiderstand) nur die Gewichtskraft, und sie zeigt senkrecht nach unten. Nach dem Trägheitsgesetz ändert sich die waagerechte Geschwindigkeit deshalb nie. Die senkrechte Geschwindigkeit wächst dagegen wie beim freien Fall in jeder Sekunde um 9,81 m/s (g = 9,81 m/s²). Die beiden Richtungen sind unabhängig – das ist der Inhalt der Superposition.

Der Vergleich mit der grauen Kugel zeigt es: Ihr Fall beginnt mit senkrechter Geschwindigkeit null, genau wie bei der roten. Also fallen beide gleich.

**Die Bahn.** Setzt man t = x / v₀ in y = ½ · g · t² ein, erhält man y = g · x² / (2 · v₀²): Die Fallstrecke wächst mit dem Quadrat der Entfernung – eine Parabel. Bei v₀ = 1,5 m/s ist g / (2 · v₀²) ≈ 2,2 pro Meter; nach 0,30 m ist die Kugel also ≈ 20 cm gefallen, wie oben berechnet.

**Aufprall.** Die rote Kugel trifft mit v = √(v₀² + (g · t)²) ≈ 4,2 m/s auf, unter einem Winkel von etwa 69° zur Waagerechten (tan β = g · t / v₀ ≈ 2,6). Die graue Kugel hat nur die senkrechte Geschwindigkeit g · t ≈ 4,0 m/s.

**Schräger Wurf.** Hier zerlegt man den Anfangsvektor: v₀ · cos α waagerecht, v₀ · sin α senkrecht nach oben. Die Kugel steigt, bis die senkrechte Geschwindigkeit null ist, und fällt dann symmetrisch zurück. Im höchsten Punkt ist also nicht die ganze Geschwindigkeit null, sondern nur ihre senkrechte Komponente; die waagerechte, v₀ · cos α, bleibt.

Bei einem flachen Winkel ist die waagerechte Komponente groß, aber die Kugel ist nur kurz in der Luft. Bei einem steilen Winkel ist sie lange in der Luft, aber waagerecht langsam. Bei gleicher Abwurf- und Landehöhe (ohne Luftwiderstand) ist 45° der beste Kompromiss. Bei α und 90° − α vertauschen sich die beiden Komponenten (cos α ↔ sin α); die Weite ist dann gleich, nur Flugzeit und Scheitelhöhe unterscheiden sich.`,
    zh: `为什么可以把运动分成两部分？抛出后（不计空气阻力）只有重力作用，而重力竖直向下。根据惯性定律，水平速度因此永远不变。竖直速度则和自由落体一样，每秒增加 9.81 m/s（g = 9.81 m/s²）。两个方向互相独立——这就是叠加原理的内容。

和灰球一比就清楚了：它下落时竖直速度从零开始，红球也一样。所以两球下落一样快。

**轨迹。** 把 t = x / v₀ 代入 y = ½ · g · t²，得 y = g · x² / (2 · v₀²)：下落距离与水平距离的平方成正比——这是一条抛物线。v₀ = 1.5 m/s 时，g / (2 · v₀²) ≈ 2.2 每米；水平走 0.30 m 后，球已下落 ≈ 20 cm，与上面算的一致。

**落地。** 红球落地时速度 v = √(v₀² + (g · t)²) ≈ 4.2 m/s，与水平方向成约 69° 角（tan β = g · t / v₀ ≈ 2.6）。灰球只有竖直速度 g · t ≈ 4.0 m/s。

**斜抛。** 这里要分解初速度：v₀ · cos α 水平，v₀ · sin α 竖直向上。球上升到竖直速度为零，然后对称地落回。所以在最高点，并不是全部速度为零，而只是竖直分量为零；水平分量 v₀ · cos α 依然存在。

抛射角小时，水平分量大，但球在空中的时间短。角度大时，球在空中很久，但水平方向慢。在抛出点和落点等高（不计空气阻力）时，45° 是最好的折中。对 α 和 90° − α，两个分量互换（cos α ↔ sin α），射程相同，只是飞行时间和最大高度不同。`,
    en: `Why may the motion be split into two parts? After release (without air resistance) only the weight acts, and it points straight down. By the law of inertia the horizontal velocity therefore never changes. The vertical velocity, on the other hand, grows as in free fall by 9.81 m/s every second (g = 9.81 m/s²). The two directions are independent – that is the content of superposition.

The grey ball shows it: its fall starts with vertical velocity zero, exactly like the red one. So both fall alike.

**The path.** Putting t = x / v₀ into y = ½ · g · t² gives y = g · x² / (2 · v₀²): the drop grows with the square of the distance – a parabola. At v₀ = 1.5 m/s, g / (2 · v₀²) ≈ 2.2 per metre; after 0.30 m the ball has dropped ≈ 20 cm, as calculated above.

**Impact.** The red ball hits with v = √(v₀² + (g · t)²) ≈ 4.2 m/s, at an angle of about 69° to the horizontal (tan β = g · t / v₀ ≈ 2.6). The grey ball has only the vertical speed g · t ≈ 4.0 m/s.

**Oblique throw.** Here you split the initial vector: v₀ · cos α horizontally, v₀ · sin α vertically upward. The ball rises until the vertical velocity is zero and then falls back symmetrically. At the top, therefore, not the whole velocity is zero, only its vertical component; the horizontal one, v₀ · cos α, remains.

At a flat angle the horizontal component is large, but the ball is in the air only briefly. At a steep angle it stays up long but is slow horizontally. For equal launch and landing height (no air resistance) 45° is the best compromise. For α and 90° − α the two components swap (cos α ↔ sin α); the range is then equal, only flight time and peak height differ.`
  },
  formula: {
    intro: {
      de: 'Die Reichweite des schrägen Wurfs entsteht aus drei Schritten: Flugzeit bestimmen, in die waagerechte Bewegung einsetzen, vereinfachen. Start und Landung liegen auf gleicher Höhe, ohne Luftwiderstand.',
      zh: '斜抛射程由三步得出：求飞行时间，代入水平运动，化简。起点和落点等高，不计空气阻力。',
      en: 'The range of the oblique throw comes from three steps: find the flight time, put it into the horizontal motion, simplify. Start and landing are at the same height, no air resistance.'
    },
    eq: 'x_W = v0² · sin(2α) / g',
    read: {
      de: 'Wurfweite gleich v-null im Quadrat mal Sinus von zwei Alpha, geteilt durch g.',
      zh: '射程等于 v₀ 的平方乘以 α 的二倍角的正弦，再除以 g。',
      en: 'range equals v-zero squared times sine of two alpha, divided by g.'
    },
    symbols: [
      ['x_W', { de: 'Wurfweite in Metern (m)', zh: '射程，单位米（m）', en: 'range in metres (m)' }],
      ['v₀', { de: 'Abwurfgeschwindigkeit in m/s', zh: '抛出速度，单位 m/s', en: 'launch speed in m/s' }],
      ['α', { de: 'Abwurfwinkel gegen die Waagerechte', zh: '与水平方向的抛射角', en: 'launch angle above the horizontal' }],
      ['g', { de: 'Ortsfaktor, 9,81 m/s²', zh: '重力加速度，9.81 m/s²', en: 'gravitational acceleration, 9.81 m/s²' }]
    ],
    example: {
      de: `**Schritt 1:** Gelandet ist die Kugel, wenn y = 0: v₀ · sin α · t − ½ · g · t² = 0. Neben t = 0 löst t = 2 · v₀ · sin α / g die Gleichung.

**Schritt 2:** Waagerecht: x<sub>W</sub> = v₀ · cos α · t = 2 · v₀² · sin α · cos α / g.

**Schritt 3:** Mit 2 · sin α · cos α = sin(2α) folgt die Formel.

Zahlen aus dem Experiment (v₀ = 3,0 m/s, α = 45°): x<sub>W</sub> = (3,0 m/s)² · sin 90° / 9,81 m/s² = **0,92 m**. Die Flugzeit ist t = 2 · 3,0 m/s · sin 45° / 9,81 m/s² ≈ 0,43 s, die Scheitelhöhe (v₀ · sin α)² / (2 · g) ≈ 0,23 m.

Bei α = 30°: sin 60° = 0,866, also x<sub>W</sub> = 0,92 m · 0,866 ≈ **0,79 m** – wie gemessen.

Für den waagerechten Wurf gilt analog t = √(2H / g) und x<sub>W</sub> = v₀ · t; bei v₀ = 2,0 m/s: 2,0 m/s · 0,404 s ≈ 0,81 m.`,
      zh: `**第 1 步：** 球落地时 y = 0：v₀ · sin α · t − ½ · g · t² = 0。除 t = 0 外，t = 2 · v₀ · sin α / g 是这个方程的解。

**第 2 步：** 水平方向：x<sub>W</sub> = v₀ · cos α · t = 2 · v₀² · sin α · cos α / g。

**第 3 步：** 利用 2 · sin α · cos α = sin(2α)，得到公式。

用实验中的数据（v₀ = 3.0 m/s，α = 45°）：x<sub>W</sub> = (3.0 m/s)² · sin 90° / 9.81 m/s² = **0.92 m**。飞行时间 t = 2 × 3.0 m/s × sin 45° / 9.81 m/s² ≈ 0.43 s，最大高度 (v₀ · sin α)² / (2 · g) ≈ 0.23 m。

α = 30° 时：sin 60° = 0.866，所以 x<sub>W</sub> = 0.92 m × 0.866 ≈ **0.79 m**——与测量结果一致。

平抛类似：t = √(2H / g)，x<sub>W</sub> = v₀ · t；v₀ = 2.0 m/s 时：2.0 m/s × 0.404 s ≈ 0.81 m。`,
      en: `**Step 1:** The ball has landed when y = 0: v₀ · sin α · t − ½ · g · t² = 0. Besides t = 0, the solution is t = 2 · v₀ · sin α / g.

**Step 2:** Horizontally: x<sub>W</sub> = v₀ · cos α · t = 2 · v₀² · sin α · cos α / g.

**Step 3:** With 2 · sin α · cos α = sin(2α) the formula follows.

Numbers from the experiment (v₀ = 3.0 m/s, α = 45°): x<sub>W</sub> = (3.0 m/s)² · sin 90° / 9.81 m/s² = **0.92 m**. The flight time is t = 2 · 3.0 m/s · sin 45° / 9.81 m/s² ≈ 0.43 s, the peak height (v₀ · sin α)² / (2 · g) ≈ 0.23 m.

At α = 30°: sin 60° = 0.866, so x<sub>W</sub> = 0.92 m · 0.866 ≈ **0.79 m** – as measured.

For the horizontal throw, analogously, t = √(2H / g) and x<sub>W</sub> = v₀ · t; at v₀ = 2.0 m/s: 2.0 m/s · 0.404 s ≈ 0.81 m.`
    },
    deeper: {
      de: 'Warum liegt das Optimum bei 45°? sin(2α) ist höchstens 1, und das gilt genau für 2α = 90°. Das setzt gleiche Abwurf- und Landehöhe voraus. Wirft man von höher als der Landestelle, wird der beste Winkel kleiner als 45°, denn die Kugel hat ohnehin Fallzeit „geschenkt“. Der Luftwiderstand verkleinert den optimalen Winkel ebenfalls.',
      zh: '为什么最佳角度是 45°？sin(2α) 最大为 1，恰好在 2α = 90° 时取到。这要求抛出点和落点等高。如果从比落点高的地方抛出，最佳角度会小于 45°，因为球本来就“白得”了一些下落时间。空气阻力同样会使最佳角度变小。',
      en: 'Why is the optimum at 45°? sin(2α) is at most 1, which happens exactly for 2α = 90°. This assumes equal launch and landing height. If you throw from higher than the landing spot, the best angle becomes smaller than 45°, because the ball has been "given" extra fall time. Air resistance also lowers the optimal angle.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die schnellere Kugel braucht länger bis zum Boden, weil sie weiter fliegt.“', zh: '“更快的球飞得更远，所以落地需要更长时间。”', en: '"The faster ball takes longer to reach the ground because it flies farther."' },
      fix: {
        de: 'Die Fallzeit hängt nur von der Höhe ab: t = √(2H / g). Bei H = 80 cm sind es 0,404 s, ob v₀ nun 1,0 m/s oder 2,0 m/s beträgt. Die schnellere Kugel kommt in dieser Zeit nur weiter.',
        zh: '下落时间只取决于高度：t = √(2H / g)。H = 80 cm 时，无论 v₀ 是 1.0 m/s 还是 2.0 m/s，都是 0.404 s。更快的球只是在这段时间里走得更远。',
        en: 'The fall time depends only on the height: t = √(2H / g). At H = 80 cm it is 0.404 s whether v₀ is 1.0 m/s or 2.0 m/s. The faster ball just gets farther in that time.'
      }
    },
    {
      claim: { de: '„Im höchsten Punkt der Bahn steht die Kugel kurz still.“', zh: '“球在轨迹最高点瞬间静止。”', en: '"At the top of the path the ball stops for a moment."' },
      fix: {
        de: 'Nur die senkrechte Geschwindigkeit ist dort null. Die waagerechte Komponente v₀ · cos α bleibt erhalten, die Kugel fliegt oben waagerecht weiter. Bei v₀ = 3,0 m/s und 45° sind das etwa 2,1 m/s.',
        zh: '那里只有竖直速度为零。水平分量 v₀ · cos α 保持不变，球在最高点水平向前飞。v₀ = 3.0 m/s、45° 时，约为 2.1 m/s。',
        en: 'Only the vertical velocity is zero there. The horizontal component v₀ · cos α stays, so the ball moves on horizontally at the top. For v₀ = 3.0 m/s and 45° that is about 2.1 m/s.'
      }
    },
    {
      claim: { de: '„Die Kugel wird erst vom Wurfgerät getragen und fällt dann erst später.“', zh: '“球先被发射的力带着走，然后才开始下落。”', en: '"The ball is first carried by the launcher and only later starts to fall."' },
      fix: {
        de: 'Der Fall beginnt im Augenblick des Abschusses, denn die Gewichtskraft wirkt immer. Das Stroboskop zeigt es: Auf jeder Aufnahme liegt die rote Kugel auf gleicher Höhe wie die graue.',
        zh: '下落从发射的那一瞬间就开始了，因为重力始终在作用。频闪照片说明了这一点：每一张照片上，红球都和灰球在同一高度。',
        en: 'The fall starts at the instant of firing, because the weight always acts. The stroboscope shows it: in every picture the red ball is at the same height as the grey one.'
      }
    },
    {
      claim: { de: '„45° ist bei jedem Wurf der beste Winkel.“', zh: '“任何抛体都是 45° 最好。”', en: '"45° is the best angle for every throw."' },
      fix: {
        de: 'Nur bei gleicher Abwurf- und Landehöhe und ohne Luftwiderstand. Wird die Kugel aus der Höhe abgeworfen oder bremst die Luft stark, ist ein flacherer Winkel besser. Dass Würfe unter α und unter 90° − α gleich weit gehen, gilt ebenfalls nur bei gleicher Abwurf- und Landehöhe ohne Luftwiderstand.',
        zh: '只有在抛出点和落点等高、且不计空气阻力时才成立。如果从高处抛出，或空气阻力很大，较小的角度更好。以 α 和 90° − α 抛出射程相同，同样只在抛出点和落点等高、且不计空气阻力时成立。',
        en: 'Only for equal launch and landing height and without air resistance. If the ball is released from a height or the air slows it a lot, a flatter angle is better. That throws at α and at 90° − α go equally far also holds only for equal launch and landing height without air resistance.'
      }
    }
  ],
  life: {
    de: `**Sport:** Beim Weitsprung wählt man einen flachen Absprungwinkel von etwa 20°. Nach der Formel wäre 45° besser, aber aus dem Anlauf lässt sich die hohe waagerechte Geschwindigkeit nicht ohne Verlust nach oben umlenken. Beim Kugelstoßen liegt der Winkel wegen der Abstoßhöhe ebenfalls unter 45°.

**Wasserstrahl:** Ein Gartenschlauch spritzt unter etwa 45° am weitesten – solange die Luft den Strahl kaum bremst, ist die Bahn nahezu eine Parabel.

**Fußball und Tennis:** Hier verändern Luftwiderstand und Drall die Bahn deutlich; die Parabel ist nur eine erste Näherung.

**Kreisende Würfe:** Ein Hammerwerfer lässt den Hammer erst kreisen und löst ihn dann; ab dem Loslassen fliegt der Hammer (ohne Luftwiderstand) wie bei einem schrägen Wurf, nur von einer Starthöhe über dem Boden. Wie so eine Kreisbahn selbst zustande kommt, untersuchst du in der nächsten Lektion mit dem Titel „Die Kreisbewegung“ (D02).`,
    zh: `**体育：** 跳远时运动员以大约 20° 的较小角度起跳。按公式 45° 更好，但助跑得到的很大的水平速度无法无损失地转向上方。推铅球时由于出手点较高，最佳角度同样小于 45°。

**水柱：** 花园水管以约 45° 喷得最远——只要空气几乎不阻碍水柱，轨迹就近似一条抛物线。

**足球与网球：** 这里空气阻力和旋转会明显改变轨迹；抛物线只是第一步近似。

**绕圈后抛出：** 链球运动员先让链球转圈，再松手；从松手那一刻起（不计空气阻力），链球像斜抛一样飞行，只不过起点离地有一定高度。这样的圆周轨迹本身是怎样形成的，你将在下一课《圆周运动》（D02）中研究。`,
    en: `**Sport:** In the long jump athletes take off at a flat angle of about 20°. By the formula 45° would be better, but the high horizontal speed from the run-up cannot be turned upward without loss. In shot put, too, the angle is below 45° because of the release height.

**Water jet:** A garden hose sprays farthest at about 45° – as long as the air hardly slows the jet, the path is nearly a parabola.

**Football and tennis:** Here air resistance and spin change the path noticeably; the parabola is only a first approximation.

**Throws after circling:** A hammer thrower first swings the hammer in circles and then lets go; from the moment of release the hammer flies (without air resistance) like an oblique throw, only from a starting height above the ground. How such a circular path comes about, you will investigate in the next lesson, titled "Circular motion" (D02).`
  },
  quiz: [
    {
      q: { de: 'Zwei Kugeln verlassen ohne Luftwiderstand gleichzeitig eine 80 cm hohe Tischkante waagerecht, die eine mit 1,0 m/s, die andere mit 2,0 m/s. Was gilt für die Fallzeiten?', zh: '不计空气阻力，两个小球同时从 80 cm 高的桌边水平飞出，一个 1.0 m/s，另一个 2.0 m/s。下落时间有什么关系？', en: 'Without air resistance, two balls leave an 80 cm high table edge horizontally at the same moment, one at 1.0 m/s, the other at 2.0 m/s. What holds for the fall times?' },
      options: [
        { de: 'Beide sind gleich, etwa 0,40 s.', zh: '两者相同，约 0.40 s。', en: 'They are equal, about 0.40 s.' },
        { de: 'Die schnellere fällt kürzer, nämlich etwa 0,20 s.', zh: '较快的下落时间较短，约 0.20 s。', en: 'The faster one falls for a shorter time, about 0.20 s.' },
        { de: 'Die schnellere fällt länger, nämlich etwa 0,81 s.', zh: '较快的下落时间较长，约 0.81 s。', en: 'The faster one falls for longer, about 0.81 s.' }
      ],
      answer: 0,
      explain: {
        de: 'Senkrecht fallen beide frei aus 80 cm: t = √(2 · 0,80 m / 9,81 m/s²) ≈ 0,40 s. Die waagerechte Geschwindigkeit geht in die Fallzeit nicht ein.',
        zh: '竖直方向上两球都从 80 cm 高处自由下落：t = √(2 × 0.80 m ÷ 9.81 m/s²) ≈ 0.40 s。水平速度对下落时间没有影响。',
        en: 'Vertically both fall freely from 80 cm: t = √(2 · 0.80 m / 9.81 m/s²) ≈ 0.40 s. The horizontal speed does not enter the fall time.'
      }
    },
    {
      q: { de: 'Eine Kugel wird mit v₀ = 3,0 m/s unter 45° von ebenem Boden geworfen (ohne Luftwiderstand, g = 9,81 m/s²). Wie weit fliegt sie ungefähr?', zh: '一个小球在水平地面上以 v₀ = 3.0 m/s、45° 抛出（不计空气阻力，g = 9.81 m/s²）。它大约飞多远？', en: 'A ball is thrown from level ground at v₀ = 3.0 m/s and 45° (no air resistance, g = 9.81 m/s²). About how far does it fly?' },
      options: [
        { de: '0,92 m', zh: '0.92 m', en: '0.92 m' },
        { de: '1,8 m', zh: '1.8 m', en: '1.8 m' },
        { de: '0,46 m', zh: '0.46 m', en: '0.46 m' }
      ],
      answer: 0,
      explain: {
        de: 'x_W = v₀² · sin(2α) / g = (3,0 m/s)² · sin 90° / 9,81 m/s² ≈ 0,92 m. Wer mit 1,8 m rechnet, hat sin(2α) verdoppelt; 0,46 m ist die Weite bei 15° und 75°.',
        zh: 'x_W = v₀² · sin(2α) / g = (3.0 m/s)² × sin 90° ÷ 9.81 m/s² ≈ 0.92 m。得 1.8 m 是把 sin(2α) 多算了一倍；0.46 m 是 15° 和 75° 时的射程。',
        en: 'x_W = v₀² · sin(2α) / g = (3.0 m/s)² · sin 90° / 9.81 m/s² ≈ 0.92 m. 1.8 m would double sin(2α); 0.46 m is the range at 15° and 75°.'
      }
    },
    {
      q: { de: 'Ein Ball fliegt ohne Luftwiderstand unter 45° schräg nach oben. Was gilt in seinem höchsten Punkt?', zh: '一个球不计空气阻力，以 45° 斜向上抛出。在最高点时哪个说法正确？', en: 'A ball flies obliquely upward at 45° without air resistance. What holds at its highest point?' },
      options: [
        { de: 'Die senkrechte Geschwindigkeit ist null, die waagerechte ist unverändert.', zh: '竖直速度为零，水平速度不变。', en: 'The vertical velocity is zero, the horizontal one is unchanged.' },
        { de: 'Die gesamte Geschwindigkeit ist null.', zh: '整个速度为零。', en: 'The whole velocity is zero.' },
        { de: 'Die waagerechte Geschwindigkeit ist null, die senkrechte ist unverändert.', zh: '水平速度为零，竖直速度不变。', en: 'The horizontal velocity is zero, the vertical one is unchanged.' }
      ],
      answer: 0,
      explain: {
        de: 'Die Gewichtskraft wirkt nur senkrecht. Sie hat die senkrechte Komponente bis auf null abgebremst, die waagerechte aber nie verändert.',
        zh: '重力只作用在竖直方向。它把竖直分量减小到零，却从未改变水平分量。',
        en: 'The weight acts only vertically. It has reduced the vertical component to zero but never changed the horizontal one.'
      }
    }
  ],
  ledger: [
    { v: 80, calc: () => 0.80 * 100, note: 'H in cm' },
    { v: 0.404, calc: () => Math.sqrt(2 * 0.8 / 9.81), note: 'fall time for H = 0.8 m' },
    { v: 0.40, calc: () => Math.sqrt(2 * 0.8 / 9.81), approx: true, note: 'fall time ≈ 0.40 s' },
    { v: 7.5, calc: () => 1.5 * 0.05 * 100, note: 'step per 0.05 s in cm' },
    { v: 30, calc: () => 1.5 * 0.2 * 100, note: 'x after 0.20 s in cm' },
    { v: 20, calc: () => 0.5 * 9.81 * 0.2 * 0.2 * 100, approx: true, note: 'drop after 0.20 s in cm' },
    { v: 40, calc: () => 1.0 * Math.sqrt(2 * 0.8 / 9.81) * 100, approx: true, note: 'range at 1.0 m/s in cm' },
    { v: 61, calc: () => 1.5 * Math.sqrt(2 * 0.8 / 9.81) * 100, approx: true, note: 'range at 1.5 m/s in cm' },
    { v: 81, calc: () => 2.0 * Math.sqrt(2 * 0.8 / 9.81) * 100, approx: true, note: 'range at 2.0 m/s in cm' },
    { v: 0.81, calc: () => 2.0 * 0.404, approx: true, note: 'range at 2.0 m/s in m' },
    { v: 92, calc: () => 9 / 9.81 * 100, approx: true, note: 'range 45° in cm' },
    { v: 0.92, calc: () => 9 / 9.81, approx: true, note: 'range 45° in m' },
    { v: 79, calc: () => 9 / 9.81 * Math.sin(Math.PI / 3) * 100, approx: true, note: 'range 30°/60° in cm' },
    { v: 0.79, calc: () => 9 / 9.81 * Math.sin(Math.PI / 3), approx: true, note: 'range 30° in m' },
    { v: 0.866, calc: () => Math.sin(Math.PI / 3), approx: true, note: 'sin 60°' },
    { v: 46, calc: () => 9 / 9.81 * 0.5 * 100, approx: true, note: 'range 15°/75° in cm' },
    { v: 0.46, calc: () => 9 / 9.81 * 0.5, approx: true, note: 'range 15° in m' },
    { v: 2.2, calc: () => 9.81 / (2 * 1.5 * 1.5), approx: true, note: 'g/(2 v0²) per m' },
    { v: 4.2, calc: () => Math.sqrt(1.5 * 1.5 + Math.pow(9.81 * 0.404, 2)), approx: true, note: 'impact speed in m/s' },
    { v: 69, calc: () => Math.atan(9.81 * 0.404 / 1.5) * 180 / Math.PI, approx: true, note: 'impact angle in deg' },
    { v: 2.6, calc: () => 9.81 * 0.404 / 1.5, approx: true, note: 'tan of impact angle' },
    { v: 4.0, calc: () => 9.81 * 0.404, approx: true, note: 'vertical speed at impact' },
    { v: 0.43, calc: () => 2 * 3 * Math.sin(Math.PI / 4) / 9.81, approx: true, note: 'flight time 45° at 3 m/s' },
    { v: 0.23, calc: () => Math.pow(3 * Math.sin(Math.PI / 4), 2) / (2 * 9.81), approx: true, note: 'peak height in m' },
    { v: 2.1, calc: () => 3 * Math.cos(Math.PI / 4), approx: true, note: 'horizontal component at 45°' },
    { v: 1.8, calc: () => 2 * 9 / 9.81, approx: true, note: 'quiz wrong option: doubled range' },
    { v: 0.2, calc: () => 0.404 / 2, approx: true, note: 'quiz wrong option: half fall time' },
    { v: 0.81, calc: () => 2 * 0.404, approx: true, note: 'quiz wrong option: doubled fall time' }
  ]
});
