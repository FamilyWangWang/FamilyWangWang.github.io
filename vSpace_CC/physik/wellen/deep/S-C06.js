/* S-C06 · Wissen: Die Gitarrensaite – Bünde, Oktave und Quinte / 吉他弦：品、八度与五度 / The guitar string: frets, octave and fifth */
Lab.deep({
  id: 'S-C06',
  lead: {
    de: 'Bei einer gespannten Saite gilt: Je kürzer das schwingende Stück, desto höher der Ton. Bei gleicher Spannung und derselben Saite ist die [[frequenz]] umgekehrt proportional zur Länge: **f ~ 1 : L**. Halbe Länge ergibt die doppelte Frequenz (Oktave), zwei Drittel der Länge ergeben die Quinte.',
    zh: '对于绷紧的弦：振动的那一段越短，音就越高。张力不变、同一根弦时，[[frequenz]]与长度成反比：**f ~ 1 ÷ L**。长度减半，频率加倍（八度）；长度变为三分之二，就得到纯五度。',
    en: 'For a stretched string: the shorter the vibrating piece, the higher the note. At the same tension and for the same string the [[frequenz]] is inversely proportional to the length: **f ~ 1 ÷ L**. Half the length gives double the frequency (octave), two thirds of the length gives the fifth.'
  },
  seen: {
    de: `Im Labor war die A-Saite einer Gitarre zu sehen. Auf ihrer ganzen Länge von 65 cm schwingt sie mit 110 Hz. Mit dem Regler „Schwingende Saitenlänge“ hast du das Stück zwischen Bund und Steg verkürzt (30 bis 65 cm, in Schritten von 0,5 cm). Das Labor zeigt dazu immer die Rechnung: f = 110 Hz · 65 cm ÷ L.

Zuerst solltest du vorhersagen, was bei halber Länge passiert. Dann hast du gesucht, wie lang die Saite höchstens sein darf, damit sie mindestens 220 Hz (eine Oktave höher) erreicht:

<table><tr><th>L</th><th>f</th><th>Ergebnis</th></tr><tr><td>32,5 cm</td><td>220,0 Hz</td><td>genau eine Oktave</td></tr><tr><td>33 cm</td><td>216,7 Hz</td><td>zu tief</td></tr><tr><td>43 cm</td><td>166,3 Hz</td><td>Quinte erreicht (mindestens 165 Hz)</td></tr><tr><td>43,5 cm</td><td>164,4 Hz</td><td>knapp zu tief</td></tr></table>

Im Diagramm lag der Messpunkt auf einer Kurve, die nach rechts hin abfällt, und zwar steil bei kurzen und flach bei langen Saiten. Die orangefarbenen Linien markieren 165 Hz und 220 Hz.

Bei der Quinte hast du dich in 0,5-cm-Schritten an die Grenze herangetastet. Genau wäre ein Wert dazwischen: zwei Drittel von 65 cm sind 43,3 cm.`,
    zh: `实验室里是吉他的 A 弦。它以 65 cm 的全长振动时频率为 110 Hz。你用“振动弦长”滑块缩短品与琴码之间的那一段（30 到 65 cm，每档 0.5 cm）。实验室每次都显示算式：f = 110 Hz · 65 cm ÷ L。

你先预测了长度减半会怎样。然后你找出：弦最长可以是多少，才能达到至少 220 Hz（高八度）：

<table><tr><th>L</th><th>f</th><th>结果</th></tr><tr><td>32.5 cm</td><td>220.0 Hz</td><td>正好高八度</td></tr><tr><td>33 cm</td><td>216.7 Hz</td><td>偏低</td></tr><tr><td>43 cm</td><td>166.3 Hz</td><td>达到五度（至少 165 Hz）</td></tr><tr><td>43.5 cm</td><td>164.4 Hz</td><td>略偏低</td></tr></table>

图表里的测量点落在一条向右下降的曲线上：弦短时陡，弦长时平缓。橙色虚线标出 165 Hz 和 220 Hz。

对于五度，你以 0.5 cm 为步长逼近了临界值。准确值落在两档之间：65 cm 的三分之二是 43.3 cm。`,
    en: `The lab showed the A string of a guitar. Over its full length of 65 cm it vibrates at 110 Hz. With the slider "Vibrating string length" you shortened the piece between fret and bridge (30 to 65 cm, in steps of 0.5 cm). The lab always shows the calculation too: f = 110 Hz · 65 cm ÷ L.

First you predicted what happens at half the length. Then you searched for the greatest length that still reaches at least 220 Hz (one octave higher):

<table><tr><th>L</th><th>f</th><th>Result</th></tr><tr><td>32.5 cm</td><td>220.0 Hz</td><td>exactly one octave</td></tr><tr><td>33 cm</td><td>216.7 Hz</td><td>too low</td></tr><tr><td>43 cm</td><td>166.3 Hz</td><td>fifth reached (at least 165 Hz)</td></tr><tr><td>43.5 cm</td><td>164.4 Hz</td><td>just too low</td></tr></table>

In the diagram the dot sat on a curve that falls towards the right, steeply for short strings and flatly for long ones. The orange lines mark 165 Hz and 220 Hz.

For the fifth you approached the limit in steps of 0.5 cm. The exact value lies in between: two thirds of 65 cm is 43.3 cm.`
  },
  why: {
    de: `Eine gespannte Saite schwingt im Grundton als Ganzes hin und her. Die Störung läuft an der Saite entlang, wird an den Enden zurückgeworfen und kommt wieder. Je kürzer die Saite, desto schneller ist ein Hin und Her geschafft, desto öfter pro Sekunde schwingt sie – bei gleicher Spannung ist das genau **f ~ 1 : L**. Die Länge geht nur einfach ein. Beim Xylophon-Stab ist es anders: Dort gilt f ~ 1 : L², weil der Stab sich biegt.

Wenn du mit dem Finger einen Bund niederdrückst, endet die schwingende Saite dort. Das Stück zwischen Bund und Steg klingt, der Rest ist stumm. Deshalb ändert sich der Ton schlagartig, sobald du den Finger einen Bund weiter setzt: Die Saite hat dann eine neue, kürzere Länge, und die Frequenz folgt der Formel unten.

Jetzt kommt das Wichtige: Zwei Töne klingen für uns verwandt, wenn ihre Frequenzen in einem einfachen **Verhältnis** stehen. 2 : 1 ist die Oktave, 3 : 2 ist die Quinte. Weil die Länge umgekehrt zur Frequenz geht, steht dasselbe Verhältnis auf dem Griffbrett kopfüber: Oktave = Länge 1 : 2, Quinte = Länge 2 : 3.

Ein Vergleich: Wenn ein Sparkonto jedes Jahr um denselben Prozentsatz wächst, werden die Zuwächse in Euro immer größer. Bei den Bünden läuft es spiegelbildlich: Jeder Schritt teilt die Länge durch denselben Faktor, also werden die Strecken immer kürzer. Bei gleichstufiger Stimmung bedeutet ein Halbton Frequenz mal 1,059, also Länge durch 1,059. Nach 12 Halbtönen ist die Frequenz verdoppelt (1,059¹² ≈ 2) und die Saite halbiert. Von 65 cm bleibt nach dem ersten Bund 61,4 cm übrig, der Abstand ist 3,65 cm. Zwischen dem 11. und dem 12. Bund (34,4 cm → 32,5 cm) sind es nur noch 1,93 cm. Darum rücken die Bünde zum Steg hin immer enger zusammen. Der 12. Bund sitzt genau in der Saitenmitte.`,
    zh: `绷紧的弦在基音时整体来回振动。扰动沿弦传播，在两端被反射，再回来。弦越短，来回一次越快，每秒振动得越多——张力不变时正是 **f ~ 1 ÷ L**。长度只以一次方出现。木琴音条就不同：它是 f ~ 1 ÷ L²，因为音条是弯曲振动。

用手指把弦按在某个品上，弦的振动就在那里结束。品与琴码之间的一段发声，其余部分不响。所以你把手指移到下一个品时，音会立刻改变：弦有了新的、更短的长度，频率则按下面的公式变化。

关键在这里：两个音的频率成简单的**比例**时，我们听起来就觉得相近。2 : 1 是八度，3 : 2 是纯五度。弦长与频率成反比，所以同样的比例在指板上是倒过来的：八度 = 长度 1 : 2，五度 = 长度 2 : 3。

打个比方：存款每年按同一百分比增长，每年增加的钱数越来越多。品的情形正好相反：每一步都把长度除以同一个倍数，所以每一段越来越短。在十二平均律中，一个半音意味着频率乘以 1.059，即长度除以 1.059。经过 12 个半音，频率加倍（1.059¹² ≈ 2），弦长减半。65 cm 的弦按第 1 品后剩 61.4 cm，间距 3.65 cm。而第 11 品与第 12 品之间（34.4 cm → 32.5 cm）只剩 1.93 cm。所以品越靠近琴码越密。第 12 品正好在弦的中点。`,
    en: `A stretched string vibrates back and forth as a whole in its fundamental. The disturbance runs along the string, is reflected at the ends and comes back. The shorter the string, the faster one round trip is done and the more often per second it vibrates – at the same tension that is exactly **f ~ 1 ÷ L**. The length enters only to the first power. The xylophone bar is different: there f ~ 1 ÷ L², because the bar bends.

When you press a fret down with a finger, the vibrating string ends there. The piece between fret and bridge sounds, the rest is silent. That is why the note changes at once when you move your finger to the next fret: the string then has a new, shorter length, and the frequency follows the formula below.

Now the important part: two notes sound related to us when their frequencies are in a simple **ratio**. 2 : 1 is the octave, 3 : 2 is the fifth. Because the length goes inversely with the frequency, the same ratio is turned upside down on the fingerboard: octave = length 1 : 2, fifth = length 2 : 3.

A comparison: if a savings account grows by the same percentage every year, the yearly gains in euros keep growing. Frets are the mirror image: every step divides the length by the same factor, so the distances keep shrinking. In equal temperament a semitone means frequency times 1.059, so length divided by 1.059. After 12 semitones the frequency is doubled (1.059¹² ≈ 2) and the string halved. From 65 cm, 61.4 cm remain after the first fret, a distance of 3.65 cm. Between the 11th and the 12th fret (34.4 cm → 32.5 cm) it is only 1.93 cm. That is why the frets get closer and closer together towards the bridge. The 12th fret sits exactly in the middle of the string.`
  },
  formula: {
    intro: {
      de: 'Bei gleicher Spannung bleibt das Produkt aus Frequenz und Länge gleich. Die offene Saite ist der Bezugspunkt: 110 Hz bei 65 cm.',
      zh: '张力不变时，频率与长度的乘积保持不变。以空弦为基准：65 cm 时 110 Hz。',
      en: 'At the same tension the product of frequency and length stays the same. The open string is the reference: 110 Hz at 65 cm.'
    },
    eq: 'f = 110 Hz · 65 cm / L',
    read: {
      de: 'f gleich 110 Hertz mal 65 Zentimeter durch L. Allgemein: f₁ · L₁ = f₂ · L₂.',
      zh: 'f 等于 110 赫兹乘 65 厘米除以 L。一般地：f₁ · L₁ = f₂ · L₂。',
      en: 'f equals 110 hertz times 65 centimetres divided by L. In general: f₁ · L₁ = f₂ · L₂.'
    },
    symbols: [
      ['f', { de: 'Frequenz der schwingenden Saite in Hertz (Hz)', zh: '振动弦的频率，单位赫兹（Hz）', en: 'frequency of the vibrating string in hertz (Hz)' }],
      ['L', { de: 'schwingende Länge zwischen Bund und Steg in Zentimetern (cm)', zh: '品与琴码之间的振动长度，单位厘米（cm）', en: 'vibrating length between fret and bridge in centimetres (cm)' }]
    ],
    example: {
      de: `Gesucht: die Länge für 220 Hz. Umgestellt: L = 110 Hz · 65 cm / 220 Hz = **32,5 cm**.

Bei 33 cm: f = 110 Hz · 65 cm / 33 cm = **216,7 Hz** – also zu tief.

Für die Quinte (165 Hz): L = 110 Hz · 65 cm / 165 Hz = **43,3 cm**. Das sind zwei Drittel von 65 cm. Das Labor lässt nur 0,5-cm-Schritte zu, deshalb kommst du auf 43 cm mit 166,3 Hz.`,
      zh: `求 220 Hz 对应的长度。变形：L = 110 Hz · 65 cm / 220 Hz = **32.5 cm**。

33 cm 时：f = 110 Hz · 65 cm / 33 cm = **216.7 Hz**——偏低。

五度（165 Hz）：L = 110 Hz · 65 cm / 165 Hz = **43.3 cm**。这是 65 cm 的三分之二。实验室只能以 0.5 cm 为步长，所以你得到的是 43 cm，对应 166.3 Hz。`,
      en: `Wanted: the length for 220 Hz. Rearranged: L = 110 Hz · 65 cm / 220 Hz = **32.5 cm**.

At 33 cm: f = 110 Hz · 65 cm / 33 cm = **216.7 Hz** – too low.

For the fifth (165 Hz): L = 110 Hz · 65 cm / 165 Hz = **43.3 cm**. That is two thirds of 65 cm. The lab only allows steps of 0.5 cm, so you end up at 43 cm with 166.3 Hz.`
    },
    deeper: {
      de: 'Ein Halbton hat das Frequenzverhältnis 2^(1/12) ≈ 1,059. Zwölf Halbtöne ergeben 2. Die Quinte hat sieben Halbtöne: 1,059⁷ ≈ 1,498, fast genau 3 : 2 = 1,5. Darum liegt der 7. Bund bei 65 cm / 1,498 ≈ 43,4 cm, ganz nah an 43,3 cm. Das ist ein Kompromiss der gleichstufigen Stimmung: Alle Halbtöne sind gleich groß, dafür sind fast alle Intervalle außer der Oktave ein ganz klein wenig unrein.',
      zh: '一个半音的频率比是 2^(1/12) ≈ 1.059。十二个半音合起来是 2。五度包含七个半音：1.059⁷ ≈ 1.498，几乎正好是 3 : 2 = 1.5。所以第 7 品位于 65 cm / 1.498 ≈ 43.4 cm，与 43.3 cm 非常接近。这是十二平均律的折中：所有半音一样大，代价是除八度外，几乎所有音程都略微不纯。',
      en: 'A semitone has the frequency ratio 2^(1/12) ≈ 1.059. Twelve semitones give 2. The fifth spans seven semitones: 1.059⁷ ≈ 1.498, almost exactly 3 : 2 = 1.5. So the 7th fret sits at 65 cm / 1.498 ≈ 43.4 cm, very close to 43.3 cm. This is the compromise of equal temperament: all semitones are equal, but almost all intervals except the octave are very slightly impure.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Bünde sind gleich weit voneinander entfernt.“', zh: '“品与品之间的距离都相等。”', en: '"The frets are all the same distance apart."' },
      fix: {
        de: 'Jeder Halbton verkürzt die Restlänge um denselben **Faktor**, nicht um dieselbe Strecke. Darum ist der Abstand zum 1. Bund 3,65 cm, zwischen 11. und 12. Bund nur 1,93 cm.',
        zh: '每个半音把剩余长度缩短相同的**倍数**，而不是相同的距离。所以到第 1 品是 3.65 cm，第 11 与第 12 品之间只有 1.93 cm。',
        en: 'Each semitone shortens the remaining length by the same **factor**, not by the same distance. So the distance to the 1st fret is 3.65 cm, between the 11th and 12th fret only 1.93 cm.'
      }
    },
    {
      claim: { de: '„Halbe Länge heißt halbe Frequenz.“', zh: '“长度减半，频率也减半。”', en: '"Half the length means half the frequency."' },
      fix: {
        de: 'Es ist umgekehrt: Bei der Saite gilt f ~ 1 : L. Halbe Länge gibt doppelte Frequenz, 32,5 cm bringen 220 Hz statt 110 Hz.',
        zh: '恰好相反：弦的规律是 f ~ 1 ÷ L。长度减半，频率加倍：32.5 cm 对应 220 Hz，而不是 110 Hz。',
        en: 'It is the other way round: for a string f ~ 1 ÷ L. Half the length gives double the frequency: 32.5 cm gives 220 Hz instead of 110 Hz.'
      }
    },
    {
      claim: { de: '„Für die Quinte verhalten sich die Längen wie 3 : 2.“', zh: '“五度是弦长的 3 : 2。”', en: '"For the fifth the length ratio is 3 : 2, like the frequency ratio."' },
      fix: {
        de: 'Die Frequenzen verhalten sich wie 3 : 2, die Längen deshalb wie 2 : 3. Die höhere Quinte braucht die **kürzere** Saite: 43,3 cm statt 65 cm. Eine Saite von 97,5 cm (3 : 2 der Länge) würde tiefer klingen, nicht höher.',
        zh: '频率之比是 3 : 2，所以长度之比是 2 : 3。更高的五度需要**更短**的弦：43.3 cm，而不是 65 cm。97.5 cm（长度比 3 : 2）的弦会更低而不是更高。',
        en: 'The frequencies are in the ratio 3 : 2, so the lengths are in the ratio 2 : 3. The higher fifth needs the **shorter** string: 43.3 cm instead of 65 cm. A string of 97.5 cm (length ratio 3 : 2) would sound lower, not higher.'
      }
    },
    {
      claim: { de: '„Man kann nur durch Verkürzen den Ton erhöhen.“', zh: '“只有缩短弦才能让音变高。”', en: '"The only way to raise the pitch is to shorten the string."' },
      fix: {
        de: 'Auch mehr Spannung erhöht den Ton, und eine dünnere, leichtere Saite klingt höher. Beim Stimmen drehst du an der Mechanik und spannst die Saite, die Länge bleibt gleich. Das Labor hielt die Spannung konstant – darum ging es dort nur um die Länge.',
        zh: '加大张力也能升高音，更细更轻的弦同样更高。调音时你拧弦钮拉紧弦，长度不变。实验室中张力保持不变——所以那里只涉及长度。',
        en: 'More tension also raises the pitch, and a thinner, lighter string sounds higher. When tuning you turn the tuning peg and tighten the string, the length stays the same. The lab kept the tension constant – so only the length mattered there.'
      }
    }
  ],
  life: {
    de: `**Gitarre und Bass:** Die Bünde sind Metallstege im Griffbrett. Der 12. Bund liegt in der Mitte der Saite und ergibt die Oktave über der leeren Saite. Beim 7. Bund liegt die Quinte über der leeren Saite (gleichstufig fast rein, siehe oben).

**Geige und Cello:** Sie haben keine Bünde. Die Spielerin findet jede Tonhöhe durch die Stelle, an der sie die Saite greift – das Abstandsgefühl folgt derselben Kurve wie im Labor.

**Klavier und Harfe:** Die tiefen Saiten sind lang und dick, die hohen kurz und dünn. Bei der Harfe sieht man das schön an der Form.

Eine Saite allein klingt aber recht leise. Wie ein Instrument den Ton laut macht, zeigt die nächste Lektion „Der Resonanzkasten: lauter – und was noch?“.`,
    zh: `**吉他和贝斯：** 品是指板上的金属条。第 12 品在弦的中点，比空弦高八度。第 7 品是空弦上方的五度（十二平均律中几乎纯，见上文）。

**小提琴和大提琴：** 它们没有品。演奏者靠按弦的位置找到每个音高——位置的间隔跟实验室里的曲线遵循同样的规律。

**钢琴和竖琴：** 低音弦又长又粗，高音弦又短又细。竖琴的形状把这一点表现得很清楚。

不过，一根弦单独发出的声音很轻。乐器怎样把声音放大，下一课“共鸣箱：更响——还有呢？”会讲到。`,
    en: `**Guitar and bass:** the frets are metal bars in the fingerboard. The 12th fret sits in the middle of the string and gives the octave above the open string. At the 7th fret you get the fifth above the open string (almost pure in equal temperament, see above).

**Violin and cello:** they have no frets. The player finds every pitch by where the string is pressed – the spacing follows the same curve as in the lab.

**Piano and harp:** the low strings are long and thick, the high ones short and thin. On a harp the shape shows this nicely.

A string on its own sounds fairly quiet, though. How an instrument makes the sound loud is shown by the next lesson, "The resonance box: louder – and what else?".`
  },
  quiz: [
    {
      q: { de: 'Dieselbe Saite schwingt bei gleicher Spannung auf 80 cm mit 100 Hz. Welche Frequenz hat sie auf 50 cm?', zh: '张力不变，同一根弦在 80 cm 时频率为 100 Hz。在 50 cm 时频率是多少？', en: 'The same string at constant tension vibrates at 100 Hz at 80 cm. What frequency does it have at 50 cm?' },
      options: [
        { de: '160 Hz', zh: '160 Hz', en: '160 Hz' },
        { de: '62,5 Hz', zh: '62.5 Hz', en: '62.5 Hz' },
        { de: '100 Hz', zh: '100 Hz', en: '100 Hz' },
        { de: '256 Hz', zh: '256 Hz', en: '256 Hz' }
      ],
      answer: 0,
      explain: { de: 'f ~ 1 : L: 100 Hz · 80 : 50 = 160 Hz. 62,5 Hz hätte man mit umgekehrtem Verhältnis erhalten.', zh: 'f ~ 1 ÷ L：100 Hz · 80 ÷ 50 = 160 Hz。62.5 Hz 是把比例弄反的结果。', en: 'f ~ 1 ÷ L: 100 Hz · 80 : 50 = 160 Hz. 62.5 Hz comes from using the inverted ratio.' }
    },
    {
      q: { de: 'Eine leere Saite klingt mit 200 Hz. Auf welchen Bruchteil ihrer Länge muss man sie verkürzen (gleiche Spannung), damit sie die Quinte darüber (300 Hz) spielt?', zh: '一根空弦频率为 200 Hz。张力不变，要把弦缩短到原长的几分之几，才能发出上方的五度（300 Hz）？', en: 'An open string sounds at 200 Hz. To what fraction of its length must it be shortened (same tension) to play the fifth above it (300 Hz)?' },
      options: [
        { de: 'auf zwei Drittel', zh: '三分之二', en: 'two thirds' },
        { de: 'auf das Anderthalbfache (also länger)', zh: '二分之三（即更长）', en: 'three halves (i.e. longer)' },
        { de: 'auf die Hälfte', zh: '一半', en: 'one half' },
        { de: 'auf ein Drittel', zh: '三分之一', en: 'one third' }
      ],
      answer: 0,
      explain: { de: 'Frequenzverhältnis 300 : 200 = 3 : 2, Längenverhältnis 2 : 3. Die Hälfte würde 400 Hz geben, die Oktave.', zh: '频率比 300 : 200 = 3 : 2，长度比 2 : 3。一半的长度会得到 400 Hz，即八度。', en: 'Frequency ratio 300 : 200 = 3 : 2, length ratio 2 : 3. Half the length would give 400 Hz, the octave.' }
    },
    {
      q: { de: 'Warum ist der Abstand zwischen zwei Bünden nahe am Steg kleiner als nahe am Kopf der Gitarre?', zh: '为什么靠近琴码的两个品之间的距离，比靠近琴头的要小？', en: 'Why is the distance between two frets near the bridge smaller than near the head of the guitar?' },
      options: [
        { de: 'Jeder Halbton verkürzt die gerade vorhandene Länge um denselben Faktor, und der Anteil einer kürzeren Länge ist ein kleineres Stück.', zh: '每个半音把当前的长度缩短相同的倍数，较短长度的同一比例对应更小的一段。', en: 'Each semitone shortens the current length by the same factor, and that fraction of a shorter length is a smaller piece.' },
        { de: 'Die Saite wird zum Steg hin dicker, daher passen die Bünde enger.', zh: '弦越靠近琴码越粗，所以品更密。', en: 'The string gets thicker towards the bridge, so the frets fit closer.' },
        { de: 'Die Töne werden zum Steg hin tiefer.', zh: '越靠近琴码，音越低。', en: 'The notes get lower towards the bridge.' }
      ],
      answer: 0,
      explain: { de: 'Ein Halbton heißt Länge durch 1,059. Von 61 cm sind das etwa 3,4 cm, von 34 cm nur etwa 1,9 cm. Die Töne werden zum Steg hin höher, nicht tiefer.', zh: '一个半音就是长度除以 1.059。对 61 cm 来说约为 3.4 cm，对 34 cm 来说只有约 1.9 cm。越靠近琴码，音越高，而不是越低。', en: 'A semitone means length divided by 1.059. Of 61 cm that is about 3.4 cm, of 34 cm only about 1.9 cm. The notes get higher towards the bridge, not lower.' }
    }
  ],
  ledger: [
    { v: 220, calc: () => 110 * 65 / 32.5, note: 'f at L = 32.5 cm (octave)' },
    { v: 32.5, calc: () => 65 / 2, note: 'half of 65 cm' },
    { v: 216.7, calc: () => 110 * 65 / 33, note: 'f at 33 cm (1 decimal)' },
    { v: 166.3, calc: () => 110 * 65 / 43, note: 'f at 43 cm' },
    { v: 164.4, calc: () => 110 * 65 / 43.5, note: 'f at 43.5 cm' },
    { v: 43.3, calc: () => 65 * 2 / 3, note: 'two thirds of 65 cm' },
    { v: 43.3, calc: () => 110 * 65 / 165, note: 'L for 165 Hz' },
    { v: 1.059, calc: () => Math.pow(2, 1 / 12), note: 'semitone ratio (3 decimals)' },
    { v: 2, calc: () => Math.pow(1.0594631, 12), approx: true, note: '1.059^12 ≈ 2' },
    { v: 61.4, calc: () => 65 / Math.pow(2, 1 / 12), note: 'length after 1st fret' },
    { v: 3.65, calc: () => 65 - 65 / Math.pow(2, 1 / 12), note: 'distance to 1st fret' },
    { v: 34.4, calc: () => 65 / Math.pow(2, 11 / 12), note: 'length at 11th fret' },
    { v: 1.93, calc: () => 65 / Math.pow(2, 11 / 12) - 32.5, note: 'distance 11th to 12th fret' },
    { v: 1.498, calc: () => Math.pow(2, 7 / 12), note: 'seven semitones' },
    { v: 43.4, calc: () => 65 / Math.pow(2, 7 / 12), note: '7th fret position' },
    { v: 97.5, calc: () => 65 * 3 / 2, note: 'wrong 3:2 length' },
    { v: 160, calc: () => 100 * 80 / 50, note: 'quiz 1' },
    { v: 62.5, calc: () => 100 * 50 / 80, note: 'quiz 1 wrong' },
    { v: 300, calc: () => 200 * 3 / 2, note: 'quiz 2 fifth' },
    { v: 400, calc: () => 200 * 2, note: 'quiz 2 octave' },
    { v: 3.4, calc: () => 61 - 61 / 1.059 + 0.0, approx: true, note: 'quiz 3 semitone at 61 cm (≈)' },
    { v: 1.9, calc: () => 34 - 34 / 1.059, approx: true, note: 'quiz 3 semitone at 34 cm (≈)' }
  ]
});
