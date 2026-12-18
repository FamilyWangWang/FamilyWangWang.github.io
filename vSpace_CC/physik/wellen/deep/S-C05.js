/* S-C05 · Wissen: Das Xylophon – kürzere Stäbe, höhere Töne / 木琴 / The xylophone */
Lab.deep({
  id: 'S-C05',
  lead: {
    de: 'Ein Klangstab schwingt, indem er sich auf und ab biegt. Seine [[frequenz]] hängt nicht einfach umgekehrt von der Länge ab, sondern vom **Quadrat** der Länge: **f ~ 1 / L²**. Halbe Länge heißt deshalb vierfache Frequenz – zwei [[oktave|Oktaven]] höher.',
    zh: '音条靠上下弯曲来振动。它的[[frequenz]]并不简单地与长度成反比，而是与长度的**平方**成反比：**f ~ 1 / L²**。所以长度减半，频率变为四倍——高两个[[oktave]]。',
    en: 'A bar vibrates by bending up and down. Its [[frequenz|frequency]] does not simply depend inversely on the length, but on the **square** of the length: **f ~ 1 / L²**. Half the length therefore means four times the frequency – two [[oktave|octaves]] higher.'
  },
  seen: {
    de: `Im Labor liegt ein Klangstab aus einem Material und mit einer Dicke. Mit dem Regler „Länge des Klangstabs“ änderst du nur die Länge (15 bis 40 cm, in Schritten von 0,5 cm). Das Labor zeigt dir die Länge am Stab und den Ton in Hertz, auf ganze Hertz gerundet. Alle Werte dazwischen kannst du nicht einstellen.

Der Ausgangsstab ist **30 cm** lang und klingt mit **440 Hz**, dem Kammerton a′. Dann hast du vorhergesagt, was bei 15 cm passiert. Danach hast du zwei Aufgaben gelöst und dabei diese Längen eingestellt:

<table><tr><th>Länge L</th><th>Ton f</th><th>f : 440 Hz</th></tr><tr><td>30 cm</td><td>440 Hz</td><td>1</td></tr><tr><td>21,5 cm</td><td>857 Hz</td><td>1,95</td></tr><tr><td>21 cm</td><td>898 Hz</td><td>2,04</td></tr><tr><td>15,5 cm</td><td>1648 Hz</td><td>3,75</td></tr><tr><td>15 cm</td><td>1760 Hz</td><td>4</td></tr></table>

**Aufgabe 1: eine Oktave höher.** Eine Oktave heißt doppelte Frequenz, also mindestens 880 Hz. Bei 21,5 cm fehlen noch 23 Hz (857 Hz), bei 21 cm ist es genug (898 Hz). Der längste Stab, der es in deinen 0,5-cm-Schritten schafft, ist also 21 cm lang. Der genaue Wert 30 cm / √2 ≈ 21,2 cm wird nur **gerechnet**: Am Regler lässt er sich nicht einstellen, und das Labor zeigt ihn nicht. Die Hälfte von 30 cm, also 15 cm, wäre viel zu kurz gewesen: Sie liefert 1760 Hz, nicht 880 Hz.

**Aufgabe 2: zwei Oktaven höher.** Gesucht waren mindestens 1760 Hz. Bei 15 cm ist es genau 1760 Hz, bei 15,5 cm nur 1648 Hz. Hier passt die halbe Länge tatsächlich: (30 / 15)² = 4, also die vierfache Frequenz.

Hast du bei der Vorhersage „halbe Länge, doppelte Frequenz“ erwartet, lagst du daneben. Das wäre die Regel für eine Saite, nicht für einen Stab.`,
    zh: `实验室里有一根音条，材料和厚度都不变。用滑块“音条长度”只改变它的长度（15 到 40 cm，每档 0.5 cm）。实验室在音条上显示长度，并以赫兹显示音高，四舍五入到整数赫兹。中间的其他数值无法设置。

起始的音条长 **30 cm**，发出 **440 Hz**，即标准音 a′。然后你预测了 15 cm 时会怎样。接着你完成了两个任务，并设置了下面这些长度：

<table><tr><th>长度 L</th><th>音高 f</th><th>f ÷ 440 Hz</th></tr><tr><td>30 cm</td><td>440 Hz</td><td>1</td></tr><tr><td>21.5 cm</td><td>857 Hz</td><td>1.95</td></tr><tr><td>21 cm</td><td>898 Hz</td><td>2.04</td></tr><tr><td>15.5 cm</td><td>1648 Hz</td><td>3.75</td></tr><tr><td>15 cm</td><td>1760 Hz</td><td>4</td></tr></table>

**任务 1：高一个八度。** 高八度就是频率加倍，即至少 880 Hz。21.5 cm 时还差 23 Hz（857 Hz），21 cm 时已经够了（898 Hz）。在 0.5 cm 一档的步进中，能做到的最长音条是 21 cm。准确值 30 cm ÷ √2 ≈ 21.2 cm 只能**计算**：滑块上设置不出来，实验室也不显示它。取 30 cm 的一半，即 15 cm，就太短了：它给出的是 1760 Hz，而不是 880 Hz。

**任务 2：高两个八度。** 要求至少 1760 Hz。15 cm 时正好是 1760 Hz，15.5 cm 时只有 1648 Hz。这次恰好是长度减半：(30 ÷ 15)² = 4，即频率变为四倍。

如果你在预测时认为“长度减半，频率加倍”，那就错了。那是琴弦的规律，不是音条的规律。`,
    en: `In the lab lies a bar of one material and one thickness. The slider "Length of the bar" changes only its length (15 to 40 cm, in steps of 0.5 cm). The lab shows the length at the bar and the note in hertz, rounded to whole hertz. You cannot set any values in between.

The starting bar is **30 cm** long and sounds at **440 Hz**, the concert pitch A. Then you predicted what happens at 15 cm. After that you solved two tasks and set these lengths:

<table><tr><th>Length L</th><th>Note f</th><th>f : 440 Hz</th></tr><tr><td>30 cm</td><td>440 Hz</td><td>1</td></tr><tr><td>21.5 cm</td><td>857 Hz</td><td>1.95</td></tr><tr><td>21 cm</td><td>898 Hz</td><td>2.04</td></tr><tr><td>15.5 cm</td><td>1648 Hz</td><td>3.75</td></tr><tr><td>15 cm</td><td>1760 Hz</td><td>4</td></tr></table>

**Task 1: one octave higher.** An octave means double the frequency, so at least 880 Hz. At 21.5 cm it falls short by 23 Hz (857 Hz), at 21 cm it is enough (898 Hz). The longest bar that manages it in your 0.5 cm steps is 21 cm. The exact value 30 cm / √2 ≈ 21.2 cm is only **calculated**: you cannot set it on the slider, and the lab does not show it. Half of 30 cm, that is 15 cm, would have been far too short: it gives 1760 Hz, not 880 Hz.

**Task 2: two octaves higher.** At least 1760 Hz was needed. At 15 cm it is exactly 1760 Hz, at 15.5 cm only 1648 Hz. This time half the length really fits: (30 / 15)² = 4, so four times the frequency.

If you predicted "half the length, double the frequency", you were wrong. That is the rule for a string, not for a bar.`
  },
  why: {
    de: `Wird ein Stab angeschlagen, biegt er sich durch. Der gebogene Stab will zurück in seine gerade Form, schießt darüber hinaus, biegt sich auf die andere Seite – er schwingt. Die Kraft, die ihn zurückholt, kommt von seiner eigenen Steifigkeit.

Bei einem langen Stab ist das Biegen „bequem“: Das Ende bewegt sich weit, die rücktreibende Kraft ist klein und der Stab braucht lange für eine Schwingung. Ein kurzer Stab lässt sich dagegen kaum biegen, die Kraft ist groß, und die Schwingung geht schnell. Die genaue Rechnung ergibt für den Grundton eines frei schwingenden Stabs: Wird die Länge mit einem Faktor k multipliziert, wird die Frequenz durch k² geteilt. Das gilt nur, wenn Material, Dicke und Lagerung gleich bleiben – das Labor ändert wirklich nur die Länge.

Eine Saite funktioniert anders. Sie wird nicht durch Steifigkeit zurückgezogen, sondern durch ihre **Spannung**. Bei gleicher Spannung und gleicher Saite gilt f ~ 1 / L: Halbe Länge heißt doppelte Frequenz. Darum darf man die beiden Fälle nicht verwechseln.

Für die Musik hat das eine schöne Folge: Eine Oktave ist ein Frequenzverhältnis 2 : 1. Beim Stab braucht man dafür nur das Längenverhältnis √2 : 1, also etwa 1,41 : 1. Ein Xylophon über mehrere Oktaven wird dadurch nicht übermäßig lang: Zwei Oktaven bedeuten Frequenz mal 4, also nur Länge mal 2. Bei einer Saite bräuchte man für dieselben zwei Oktaven die vierfache Länge.`,
    zh: `音条被敲击时会弯曲。弯曲的音条想要回到笔直的形状，冲过头，又向另一侧弯曲——这就是振动。把它拉回来的力来自它自身的刚度。

长音条弯起来“很轻松”：端点移动得很远，回复力小，振动一次要很久。短音条则几乎弯不动，回复力大，振动很快。对自由振动的音条，精确计算（基频）的结果是：长度乘以因子 k，频率就除以 k²。这只在材料、厚度和支撑方式都不变时成立——实验室确实只改变长度。

琴弦的情况不同。它不是靠刚度，而是靠**张力**被拉回。张力和琴弦相同时 f ~ 1 / L：长度减半，频率加倍。所以不能把这两种情况搞混。

这给音乐带来一个好结果：八度是 2 : 1 的频率比。对音条来说，只需要 √2 : 1 的长度比，约 1.41 : 1。因此跨越多个八度的木琴不会长得离谱：两个八度意味着频率乘以 4，长度只需乘以 2。若是琴弦，同样的两个八度需要四倍的长度。`,
    en: `When a bar is struck, it bends. The bent bar wants to return to its straight shape, overshoots, bends to the other side – it vibrates. The force that pulls it back comes from its own stiffness.

For a long bar bending is "easy": the end moves far, the restoring force is small, and one vibration takes long. A short bar hardly bends at all, the force is large, and the vibration is fast. The exact calculation gives, for the fundamental of a freely vibrating bar: if the length is multiplied by a factor k, the frequency is divided by k². This holds only if material, thickness and mounting stay the same – the lab really changes only the length.

A string works differently. It is pulled back not by stiffness but by its **tension**. For the same tension and the same string, f ~ 1 / L: half the length means double the frequency. That is why the two cases must not be mixed up.

This has a nice consequence for music: an octave is a frequency ratio of 2 : 1. For a bar, a length ratio of only √2 : 1, about 1.41 : 1, is needed. A xylophone spanning several octaves therefore does not become enormously long: two octaves mean frequency times 4, so length only times 2. For a string, the same two octaves would need four times the length.`
  },
  formula: {
    intro: {
      de: 'Für frei schwingende Stäbe aus gleichem Material, mit gleicher Dicke und gleicher Lagerung gilt: Das Produkt f · L² ist immer gleich (Grundton). Hat man einen Stab mit bekannter Länge L₁ und Frequenz f₁, berechnet man damit jeden anderen.',
      zh: '对材料、厚度和支撑方式都相同的自由振动音条，乘积 f · L² 总是相等（基频）。已知一根音条的长度 L₁ 和频率 f₁，就能算出其他任何一根。',
      en: 'For freely vibrating bars of the same material, thickness and mounting, the product f · L² is always the same (fundamental). With one bar of known length L₁ and frequency f₁ you can calculate any other.'
    },
    eq: 'f₂ = f₁ · (L₁ / L₂)²',
    read: {
      de: 'Neue Frequenz gleich alte Frequenz mal (alte Länge durch neue Länge) zum Quadrat.',
      zh: '新频率等于旧频率乘以（旧长度除以新长度）的平方。',
      en: 'new frequency equals old frequency times (old length divided by new length) squared.'
    },
    symbols: [
      ['f₁, f₂', { de: 'Frequenz des alten und des neuen Stabs in Hertz (Hz)', zh: '旧音条和新音条的频率，单位赫兹（Hz）', en: 'frequency of the old and the new bar in hertz (Hz)' }],
      ['L₁, L₂', { de: 'Länge des alten und des neuen Stabs, beide in derselben Einheit, z. B. cm', zh: '旧音条和新音条的长度，单位相同，例如 cm', en: 'length of the old and the new bar, both in the same unit, e.g. cm' }]
    ],
    example: {
      de: `Ausgangsstab: L₁ = 30 cm, f₁ = 440 Hz. Neuer Stab: L₂ = 15,5 cm.

Längenverhältnis: 30 / 15,5 ≈ 1,935. Quadrat: 1,935² ≈ 3,746. Frequenz: 440 Hz · 3,746 ≈ **1648 Hz** – genau der Wert aus dem Labor.

Umgekehrt: Für 880 Hz muss (30 / L₂)² = 2 sein. Also 30 / L₂ = √2 ≈ 1,41 und L₂ = 30 cm / 1,414 ≈ **21,2 cm**. Diese Länge ist im Labor nicht einstellbar; die Nachbarwerte 21 cm und 21,5 cm liefern 898 Hz und 857 Hz.`,
      zh: `起始音条：L₁ = 30 cm，f₁ = 440 Hz。新音条：L₂ = 15.5 cm。

长度比：30 / 15.5 ≈ 1.935。平方：1.935² ≈ 3.746。频率：440 Hz · 3.746 ≈ **1648 Hz**——正是实验室显示的值。

反过来：要得到 880 Hz，必须有 (30 / L₂)² = 2。所以 30 / L₂ = √2 ≈ 1.41，L₂ = 30 cm / 1.414 ≈ **21.2 cm**。这个长度在实验室里无法设置；相邻的 21 cm 和 21.5 cm 分别得到 898 Hz 和 857 Hz。`,
      en: `Starting bar: L₁ = 30 cm, f₁ = 440 Hz. New bar: L₂ = 15.5 cm.

Length ratio: 30 / 15.5 ≈ 1.935. Square: 1.935² ≈ 3.746. Frequency: 440 Hz · 3.746 ≈ **1648 Hz** – exactly the value from the lab.

The other way round: for 880 Hz we need (30 / L₂)² = 2. So 30 / L₂ = √2 ≈ 1.41 and L₂ = 30 cm / 1.414 ≈ **21.2 cm**. This length cannot be set in the lab; the neighbours 21 cm and 21.5 cm give 898 Hz and 857 Hz.`
    },
    deeper: {
      de: 'Das Labor verändert nur die Länge. Die genaue Theorie zeigt: Bei einem Stab mit rechteckigem Querschnitt ist f proportional zu d / L², wobei d die Dicke in Schwingungsrichtung ist. Ein doppelt so dicker Stab klingt also doppelt so hoch. Bei echten Xylophonen werden die Töne außerdem durch eine ausgehöhlte Unterseite der Stäbe fein gestimmt – das zeigt das Labor nicht.',
      zh: '实验室只改变长度。精确的理论表明：对矩形截面的音条，f 与 d / L² 成正比，其中 d 是沿振动方向的厚度。所以厚度加倍的音条，音高也加倍。真实的木琴还会靠挖空音条的下侧来微调音高——这个实验室没有展示。',
      en: 'The lab changes only the length. The exact theory shows: for a bar with a rectangular cross-section, f is proportional to d / L², where d is the thickness in the direction of vibration. A bar twice as thick therefore sounds twice as high. Real xylophones are also fine-tuned by hollowing out the underside of the bars – the lab does not show that.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Halbe Länge, doppelte Frequenz – das gilt für alle schwingenden Körper.“', zh: '“长度减半，频率加倍——所有振动体都是这样。”', en: '"Half the length, double the frequency – that holds for every vibrating body."' },
      fix: {
        de: 'Das gilt für eine Saite bei gleicher Spannung. Beim Stab, der sich biegt, gilt f ~ 1 / L²: Bei halber Länge steigt die Frequenz auf das Vierfache (15 cm: 1760 Hz).',
        zh: '这只适用于张力相同的琴弦。弯曲振动的音条满足 f ~ 1 / L²：长度减半，频率升为四倍（15 cm：1760 Hz）。',
        en: 'That holds for a string at the same tension. A bar that bends obeys f ~ 1 / L²: at half the length the frequency rises to four times (15 cm: 1760 Hz).'
      }
    },
    {
      claim: { de: '„Eine Oktave höher: Stab auf die halbe Länge kürzen.“', zh: '“高一个八度：把音条截成一半长。”', en: '"An octave higher: cut the bar to half its length."' },
      fix: {
        de: 'Die halbe Länge ergibt die vierfache Frequenz, also zwei Oktaven. Für eine Oktave (doppelte Frequenz) teilt man die Länge durch √2 ≈ 1,41: 30 cm → etwa 21,2 cm.',
        zh: '长度减半得到的是四倍频率，即高两个八度。要高一个八度（频率加倍），把长度除以 √2 ≈ 1.41：30 cm → 约 21.2 cm。',
        en: 'Half the length gives four times the frequency, that is two octaves. For one octave (double frequency) divide the length by √2 ≈ 1.41: 30 cm → about 21.2 cm.'
      }
    },
    {
      claim: { de: '„21 cm und 21,5 cm klingen fast gleich, der Unterschied ist winzig.“', zh: '“21 cm 和 21.5 cm 听起来差不多，差别很小。”', en: '"21 cm and 21.5 cm sound almost the same, the difference is tiny."' },
      fix: {
        de: 'Wegen des Quadrats reagiert der Ton empfindlich auf die Länge: 0,5 cm Unterschied sind hier 898 Hz gegen 857 Hz, also 41 Hz. Wer Klangstäbe stimmt, muss genau arbeiten.',
        zh: '因为有平方，音高对长度很敏感：只差 0.5 cm，就是 898 Hz 对 857 Hz，相差 41 Hz。调音条必须很精确。',
        en: 'Because of the square the note reacts sensitively to the length: a difference of 0.5 cm here is 898 Hz against 857 Hz, that is 41 Hz. Tuning bars needs precise work.'
      }
    },
    {
      claim: { de: '„Der Ton hängt nur davon ab, wie fest man zuschlägt.“', zh: '“音高只取决于敲得多用力。”', en: '"The note depends only on how hard you strike."' },
      fix: {
        de: 'Fester Schlag macht den Ton lauter, nicht höher. Die Tonhöhe legt hier die Länge des Stabs fest (bei gleichem Material und gleicher Dicke).',
        zh: '用力敲只会让声音更响，不会更高。在这里音高由音条的长度决定（材料和厚度相同）。',
        en: 'A harder strike makes the note louder, not higher. Here the pitch is fixed by the length of the bar (same material, same thickness).'
      }
    }
  ],
  life: {
    de: `**Xylophon und Metallophon:** Die Stäbe sind nach der Länge geordnet – die längsten klingen am tiefsten, die kürzesten am höchsten. Die Stäbe liegen auf Unterlagen und können sich dazwischen frei biegen. Wegen f ~ 1 / L² wächst die Länge von Ton zu Ton nur langsam, und das Instrument bleibt handlich.

**Stimmen:** Wer einen Stab stimmen will, ändert seine Länge oder Form und prüft die Frequenz mit einem Stimmgerät.

**Ein Blick voraus:** In der nächsten Lektion, „Die Gitarrensaite: Bünde, Oktave und Quinte“, kommt die Saite dran – und dort gilt tatsächlich „halbe Länge, doppelte Frequenz“.`,
    zh: `**木琴和金属琴：** 音条按长度排列——最长的音最低，最短的音最高。音条架在支撑物上，中间部分可以自由弯曲。因为 f ~ 1 / L²，从一个音到下一个音，长度只缓慢增加，乐器因此仍然便于使用。

**调音：** 想给音条调音的人，会改变它的长度或形状，并用调音器检查频率。

**预告：** 下一课“吉他弦：品、八度与五度”讲琴弦——在那里，“长度减半，频率加倍”确实成立。`,
    en: `**Xylophone and metallophone:** the bars are arranged by length – the longest sound lowest, the shortest highest. The bars rest on supports and can bend freely in between. Because of f ~ 1 / L² the length grows only slowly from note to note, and the instrument stays handy.

**Tuning:** whoever wants to tune a bar changes its length or shape and checks the frequency with a tuner.

**A look ahead:** the next lesson, "The guitar string: frets, octave and fifth", is about the string – and there "half the length, double the frequency" really holds.`
  },
  quiz: [
    {
      q: { de: 'Ein Stab mit 30 cm klingt mit 440 Hz. Ein Stab aus gleichem Material und gleicher Dicke ist nur 10 cm lang. Welche Frequenz hat er?', zh: '30 cm 的音条发出 440 Hz。材料和厚度相同、只有 10 cm 长的音条，频率是多少？', en: 'A 30 cm bar sounds at 440 Hz. A bar of the same material and thickness is only 10 cm long. What is its frequency?' },
      options: [
        { de: '3960 Hz', zh: '3960 Hz', en: '3960 Hz' },
        { de: '1320 Hz', zh: '1320 Hz', en: '1320 Hz' },
        { de: '2640 Hz', zh: '2640 Hz', en: '2640 Hz' },
        { de: '880 Hz', zh: '880 Hz', en: '880 Hz' }
      ],
      answer: 0,
      explain: { de: 'Ein Drittel der Länge, also (30 / 10)² = 9 mal die Frequenz: 440 Hz · 9 = 3960 Hz. 1320 Hz (Faktor 3) wäre der Wert für eine Saite.', zh: '长度变为三分之一，所以频率是 (30 ÷ 10)² = 9 倍：440 Hz · 9 = 3960 Hz。1320 Hz（因子 3）是琴弦的结果。', en: 'One third of the length, so (30 / 10)² = 9 times the frequency: 440 Hz · 9 = 3960 Hz. 1320 Hz (factor 3) would be the value for a string.' }
    },
    {
      q: { de: 'Zwei Stäbe aus gleichem Material und gleicher Dicke: Stab A ist 20 cm, Stab B 25 cm lang. Welche Aussage stimmt?', zh: '两根材料和厚度相同的音条：A 长 20 cm，B 长 25 cm。哪个说法正确？', en: 'Two bars of the same material and thickness: bar A is 20 cm, bar B 25 cm long. Which statement is right?' },
      options: [
        { de: 'A klingt höher, und das Frequenzverhältnis f(A) : f(B) ist (25 / 20)² ≈ 1,56.', zh: 'A 的音更高，频率比 f(A) : f(B) 为 (25 ÷ 20)² ≈ 1.56。', en: 'A sounds higher, and the frequency ratio f(A) : f(B) is (25 / 20)² ≈ 1.56.' },
        { de: 'A klingt höher, und das Frequenzverhältnis f(A) : f(B) ist 25 / 20 = 1,25.', zh: 'A 的音更高，频率比 f(A) : f(B) 为 25 ÷ 20 = 1.25。', en: 'A sounds higher, and the frequency ratio f(A) : f(B) is 25 / 20 = 1.25.' },
        { de: 'B klingt höher, weil er mehr Material hat.', zh: 'B 的音更高，因为它的材料更多。', en: 'B sounds higher, because it has more material.' }
      ],
      answer: 0,
      explain: { de: 'Der kürzere Stab klingt höher. Wegen f ~ 1 / L² ist das Verhältnis das Quadrat des umgekehrten Längenverhältnisses: 1,25² ≈ 1,56. Mit 1,25 hätte man das Quadrat vergessen.', zh: '较短的音条音更高。由于 f ~ 1 / L²，频率比是长度比的平方：1.25² ≈ 1.56。得到 1.25 是忘了平方。', en: 'The shorter bar sounds higher. Because f ~ 1 / L², the ratio is the square of the length ratio: 1.25² ≈ 1.56. 1.25 would mean forgetting the square.' }
    },
    {
      q: { de: 'Ein Stab mit 30 cm klingt mit 440 Hz. Wie lang muss ein Stab aus gleichem Material und gleicher Dicke sein, damit er genau 880 Hz hat? (Gerechnet, nicht am Regler eingestellt.)', zh: '30 cm 的音条发出 440 Hz。材料和厚度相同的音条要多长，才正好是 880 Hz？（计算题，不是用滑块设置。）', en: 'A 30 cm bar sounds at 440 Hz. How long must a bar of the same material and thickness be to sound at exactly 880 Hz? (Calculated, not set on the slider.)' },
      options: [
        { de: 'ca. 21,2 cm', zh: '约 21.2 cm', en: 'about 21.2 cm' },
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '22,5 cm', zh: '22.5 cm', en: '22.5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' }
      ],
      answer: 0,
      explain: { de: 'Es muss (30 / L)² = 2 sein, also L = 30 cm / √2 ≈ 21,2 cm. 15 cm ergibt 1760 Hz, 22,5 cm nur etwa 782 Hz.', zh: '必须 (30 ÷ L)² = 2，所以 L = 30 cm ÷ √2 ≈ 21.2 cm。15 cm 得到 1760 Hz，22.5 cm 只有约 782 Hz。', en: 'It must be (30 / L)² = 2, so L = 30 cm / √2 ≈ 21.2 cm. 15 cm gives 1760 Hz, 22.5 cm only about 782 Hz.' }
    }
  ],
  ledger: [
    { v: 898, calc: () => Math.round(440 * (30 / 21) ** 2), note: 'f at 21 cm' },
    { v: 857, calc: () => Math.round(440 * (30 / 21.5) ** 2), note: 'f at 21.5 cm' },
    { v: 1648, calc: () => Math.round(440 * (30 / 15.5) ** 2), note: 'f at 15.5 cm' },
    { v: 1760, calc: () => 440 * (30 / 15) ** 2, note: 'f at 15 cm' },
    { v: 880, calc: () => 2 * 440, note: 'double of 440' },
    { v: 1.95, calc: () => 857 / 440, approx: true, note: 'ratio 857/440' },
    { v: 2.04, calc: () => 898 / 440, approx: true, note: 'ratio 898/440' },
    { v: 3.75, calc: () => 1648 / 440, approx: true, note: 'ratio 1648/440' },
    { v: 4, calc: () => (30 / 15) ** 2, note: 'factor at half length' },
    { v: 21.2, calc: () => 30 / Math.SQRT2, approx: true, note: '30 cm / sqrt2' },
    { v: 1.41, calc: () => Math.SQRT2, approx: true, note: 'sqrt 2' },
    { v: 1.935, calc: () => 30 / 15.5, approx: true, note: 'length ratio 30/15.5' },
    { v: 3.746, calc: () => (30 / 15.5) ** 2, approx: true, note: 'square of ratio' },
    { v: 1.414, calc: () => Math.SQRT2, approx: true, note: 'sqrt 2' },
    { v: 23, calc: () => 880 - 857, note: 'shortfall at 21.5 cm' },
    { v: 41, calc: () => 898 - 857, note: 'difference 898 - 857' },
    { v: 9, calc: () => (30 / 10) ** 2, note: 'quiz 1 factor' },
    { v: 3960, calc: () => 440 * 9, note: 'quiz 1' },
    { v: 1320, calc: () => 440 * 3, note: 'quiz 1 wrong option' },
    { v: 1.25, calc: () => 25 / 20, note: 'quiz 2 length ratio' },
    { v: 1.56, calc: () => (25 / 20) ** 2, approx: true, note: 'quiz 2 square' },
    { v: 782, calc: () => Math.round(440 * (30 / 22.5) ** 2), approx: true, note: 'f at 22.5 cm' }
  ]
});
