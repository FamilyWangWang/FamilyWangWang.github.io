/* S-D08 · Wissen: Klangfarbe und Fourier-Synthese / 音色与傅里叶合成 / Timbre and Fourier synthesis */
const mx = (shape, N) => { let m = 0; for (let i = 0; i <= 2000; i++) { const x = i / 2000 * 2 * Math.PI; let s = 0; for (let n = 1; n <= N; n++) { let a = 0; if (shape === 'saw') a = 2 / Math.PI * (n % 2 ? 1 : -1) / n; else if (n % 2) a = shape === 'square' ? 4 / Math.PI / n : 8 / Math.PI ** 2 * (((n - 1) / 2) % 2 ? -1 : 1) / (n * n); s += a * Math.sin(n * x); } m = Math.max(m, s); } return m; };
Lab.deep({
  id: 'S-D08',
  lead: {
    de: 'Jeder periodische Klang lässt sich aus reinen Sinustönen zusammensetzen. Ihre Frequenzen sind f, 2f, 3f … – der Grundton und die [[oberton|Obertöne]]. Die Tonhöhe hört man am Grundton f, die [[klangfarbe|Klangfarbe]] steckt darin, wie stark die einzelnen Teiltöne sind.',
    zh: '任何周期性的声音都可以由纯正弦音合成。它们的频率是 f、2f、3f……——即基音和[[oberton]]。音调由基音 f 决定，[[klangfarbe]]则取决于各个分音有多强。',
    en: 'Every periodic sound can be put together from pure sine tones. Their frequencies are f, 2f, 3f … – the fundamental and the [[oberton|overtones]]. You hear the pitch from the fundamental f; the [[klangfarbe|timbre]] lies in how strong the individual partials are.'
  },
  seen: {
    de: `Im Labor liegen hinten die einzelnen Teiltöne (grün), vorn ihre Summe (rot). Jede grüne Welle ist ein reiner Sinus: Der n-te Teilton macht n Schwingungen, während der Grundton eine macht. Die Balken zeigen die [[amplitude|Amplituden]], also das **Spektrum**. Der abspielbare Ton hat den Grundton 220 Hz.

Zuerst stand das Rechteck mit Teiltönen bis n = 5 da. Das sind nur die Teiltöne 1, 3 und 5, und die Summe hat schon zwei „Stufen“ mit Wellen darauf. Ihr größter Wert ist 1,19, das Ziel ist 1. Dann hast du den höchsten Teilton auf 25 gestellt: Die Flanken werden steiler, die flachen Stücke glatter. Der größte Wert ist aber immer noch 1,18. Die Spitze neben der Sprungstelle rückt nur näher an den Sprung und wird schmaler.

Danach hast du mit 5 als höchstem Teilton die Formen verglichen:

<table><tr><th>Kurvenform</th><th>Teiltöne</th><th>größter Wert</th></tr><tr><td>Rechteck</td><td>1, 3, 5</td><td>1,19</td></tr><tr><td>Sägezahn</td><td>1, 2, 3, 4, 5</td><td>1,01</td></tr><tr><td>Dreieck</td><td>1, 3, 5</td><td>0,93</td></tr></table>

Das Dreieck sieht schon fast fertig aus, nur die Spitzen sind noch etwas rund. Rechteck und Sägezahn sind deutlich wellig. Beim Sägezahn liegt der größte Wert zwar nahe bei 1, die Form stimmt aber noch lange nicht.`,
    zh: `在实验室里，后面是各个分音（绿色），前面是它们的叠加（红色）。每条绿色曲线都是纯正弦波：基音振动一次时，第 n 个分音振动 n 次。柱子表示各分音的[[amplitude]]，也就是**频谱**。播放的声音基音为 220 Hz。

一开始显示的是最高分音 n = 5 的方波。这里只有第 1、3、5 分音，叠加结果已经有两个带波纹的“台阶”。它的最大值是 1.19，目标是 1。然后你把最高分音调到 25：边沿变陡，平坦部分变得更平滑。但最大值仍有 1.18。跳变旁的尖峰只是更靠近跳变处，并且变窄了。

接着你在最高分音为 5 时比较了几种波形：

<table><tr><th>波形</th><th>分音</th><th>最大值</th></tr><tr><td>方波</td><td>1、3、5</td><td>1.19</td></tr><tr><td>锯齿波</td><td>1、2、3、4、5</td><td>1.01</td></tr><tr><td>三角波</td><td>1、3、5</td><td>0.93</td></tr></table>

三角波看起来几乎已经成形，只是尖角还有点圆。方波和锯齿波还明显带着波纹。锯齿波的最大值虽然接近 1，形状却还差得很远。`,
    en: `In the lab the individual partials (green) lie at the back, their sum (red) at the front. Each green wave is a pure sine: the n-th partial makes n vibrations while the fundamental makes one. The bars show the [[amplitude|amplitudes]], that is, the **spectrum**. The fundamental of the sound played is 220 Hz.

First you saw the square wave with partials up to n = 5. These are only partials 1, 3 and 5, and the sum already has two "steps" with ripples on them. Its largest value is 1.19, the target is 1. Then you set the highest partial to 25: the edges get steeper, the flat parts smoother. But the largest value is still 1.18. The spike beside the jump only moves closer to the jump and gets narrower.

After that you compared the shapes with 5 as the highest partial:

<table><tr><th>Waveform</th><th>Partials</th><th>Largest value</th></tr><tr><td>square</td><td>1, 3, 5</td><td>1.19</td></tr><tr><td>sawtooth</td><td>1, 2, 3, 4, 5</td><td>1.01</td></tr><tr><td>triangle</td><td>1, 3, 5</td><td>0.93</td></tr></table>

The triangle already looks almost finished, only the tips are still a little round. Square and sawtooth are clearly wavy. For the sawtooth the largest value is close to 1, but the shape is still far from right.`
  },
  why: {
    de: `Überlagern sich Schwingungen, so addieren sich in jedem Augenblick ihre Auslenkungen. Haben alle die Frequenzen f, 2f, 3f …, dann passt jede eine ganze Zahl von Malen in eine [[periodendauer|Periode]] T = 1/f. Nach der Zeit T beginnt alles von vorn: Die Summe hat wieder die Tonhöhe des Grundtons, aber eine neue Form. Joseph Fourier zeigte den Weg auch in umgekehrter Richtung: Praktisch jede periodische Kurve lässt sich so zerlegen.

Das ist wie bei einem Kochrezept: Die Zutaten sind immer Sinusschwingungen, die Mengen sind die Amplituden. Andere Mengen ergeben einen anderen Geschmack – hier eine andere Kurvenform und eine andere Klangfarbe.

**Ecken und Sprünge sind teuer.** Ein langsamer Sinus kann sich nicht plötzlich ändern. Für einen steilen Sprung braucht man schnelle, also hohe Teiltöne, und zwar mit spürbarer Stärke. Rechteck und Sägezahn springen: Ihre Amplituden fallen nur wie 1/n. Das Dreieck hat bloß Knicke: Seine Amplituden fallen wie 1/n². Der 5. Teilton hat beim Rechteck ein Fünftel der Grundton-Amplitude, beim Dreieck nur ein Fünfundzwanzigstel. Darum reichen beim Dreieck schon wenige Teiltöne, und es klingt weicher als die beiden anderen.

**Das Gibbs-Phänomen.** Neben einem Sprung schießt die Summe über das Ziel hinaus. Mit mehr Teiltönen wird diese Spitze immer schmaler, aber nicht niedriger: Beim Rechteck bleibt sie rund 0,18 über der 1. Gemessen an der Sprunghöhe von 2 (von −1 auf +1) sind das etwa 9 %. An jeder festen Stelle neben dem Sprung nähert sich die Summe trotzdem dem richtigen Wert, denn die Spitze zieht irgendwann an dieser Stelle vorbei.`,
    zh: `几个振动叠加时，每一时刻它们的位移相加。如果它们的频率都是 f、2f、3f……，那么每一个在一个[[periodendauer]] T = 1/f 里都恰好完成整数次振动。过了时间 T，一切从头开始：叠加结果的音调仍是基音的音调，但形状是新的。约瑟夫·傅里叶还指出了反过来的方向：几乎任何周期性曲线都能这样分解。

这就像菜谱：原料永远是正弦振动，用量就是振幅。用量不同，味道就不同——这里则是波形不同、音色不同。

**尖角和跳变很“费料”。** 缓慢的正弦波无法突然变化。要做出陡峭的跳变，需要快速的、也就是高次的分音，而且要有足够的强度。方波和锯齿波有跳变：它们的振幅只按 1/n 衰减。三角波只有折角：它的振幅按 1/n² 衰减。第 5 分音在方波中是基音振幅的五分之一，在三角波中只有二十五分之一。所以三角波只用很少的分音就够了，听起来也比另外两种柔和。

**吉布斯现象。** 在跳变旁边，叠加结果会冲过目标值。分音越多，这个尖峰越窄，却不会变低：方波的尖峰始终比 1 高出约 0.18。相对于高度为 2 的跳变（从 −1 到 +1），这大约是 9%。不过在跳变旁任何一个固定位置上，叠加值仍会逼近正确值，因为尖峰最终会从这个位置移过去。`,
    en: `When vibrations are superposed, their displacements add at every instant. If they all have frequencies f, 2f, 3f …, then each fits a whole number of times into one [[periodendauer|period]] T = 1/f. After the time T everything starts again: the sum has the pitch of the fundamental once more, but a new shape. Joseph Fourier also showed the way in the opposite direction: practically every periodic curve can be taken apart like this.

It is like a recipe: the ingredients are always sine vibrations, the quantities are the amplitudes. Other quantities give another flavour – here another waveform and another timbre.

**Corners and jumps are expensive.** A slow sine cannot change suddenly. A steep jump needs fast, that is high, partials, and with noticeable strength. Square and sawtooth jump: their amplitudes fall off only like 1/n. The triangle only has kinks: its amplitudes fall off like 1/n². The 5th partial has a fifth of the fundamental's amplitude in the square wave, but only a twenty-fifth in the triangle. That is why a few partials are enough for the triangle, and it sounds softer than the other two.

**The Gibbs phenomenon.** Beside a jump the sum overshoots the target. With more partials this spike gets ever narrower, but not lower: for the square wave it stays about 0.18 above 1. Compared with the jump height of 2 (from −1 to +1) that is about 9 %. At every fixed point beside the jump the sum still approaches the right value, because sooner or later the spike moves past that point.`
  },
  formula: {
    intro: {
      de: 'Die Fourier-Synthese ist eine Summe: Jeder Teilton ist eine Sinusschwingung mit eigener Amplitude. Allgemein kann jeder Teilton außerdem zeitlich verschoben sein (Phase). Im Labor gibt es keine solchen Verschiebungen, nur Vorzeichen. Eine andere Phase ändert die Kurvenform und den größten Wert, bei einem gleichmäßigen Ton hört man davon aber meist kaum etwas.',
      zh: '傅里叶合成就是一个求和：每个分音都是一个有自己振幅的正弦振动。一般情况下，每个分音还可以在时间上错开（相位）。实验室里没有这种错开，只有正负号。改变相位会改变波形和最大值，但对一个持续稳定的音，人耳通常几乎听不出来。',
      en: 'Fourier synthesis is a sum: each partial is a sine vibration with its own amplitude. In general each partial can also be shifted in time (phase). The lab has no such shifts, only signs. A different phase changes the waveform and the largest value, but for a steady tone you usually hardly hear it.'
    },
    eq: 'y(t) = a₁ · sin(2πf·t) + a₂ · sin(2π·2f·t) + a₃ · sin(2π·3f·t) + …',
    read: {
      de: 'y von t ist a-eins mal Sinus von zwei Pi f t, plus a-zwei mal Sinus von zwei Pi mal 2 f t, und so weiter.',
      zh: 'y(t) 等于 a₁ 乘以 sin 2πft，加上 a₂ 乘以 sin 2π·2f·t，依此类推。',
      en: 'y of t equals a-one times sine of two pi f t, plus a-two times sine of two pi times 2 f t, and so on.'
    },
    symbols: [
      ['y(t)', { de: 'Auslenkung der Summe zur Zeit t (hier ohne Einheit, Ziel zwischen −1 und +1)', zh: 't 时刻叠加后的位移（这里无单位，目标值在 −1 与 +1 之间）', en: 'displacement of the sum at time t (here without unit, target between −1 and +1)' }],
      ['f', { de: '[[frequenz]] des Grundtons in Hz', zh: '基音的[[frequenz]]，单位 Hz', en: '[[frequenz]] of the fundamental in Hz' }],
      ['aₙ', { de: 'Amplitude des n-ten Teiltons; negatives Vorzeichen: Die Welle ist gespiegelt', zh: '第 n 个分音的振幅；负号表示波形上下翻转', en: 'amplitude of the n-th partial; a negative sign: the wave is flipped' }],
      ['n', { de: 'Nummer des Teiltons: 1 ist der Grundton, 2 der erste Oberton', zh: '分音的序号：1 是基音，2 是第一泛音', en: 'number of the partial: 1 is the fundamental, 2 the first overtone' }]
    ],
    example: {
      de: `Rechteck aus dem Experiment: aₙ = 4 / (π · n) für ungerades n, sonst 0. Mit f = 220 Hz und Teiltönen bis n = 5:

a₁ = **1,27** bei 220 Hz, a₃ = **0,42** bei 660 Hz, a₅ = **0,25** bei 1100 Hz.

Nach einer Viertelperiode sind die drei Sinuswerte +1, −1 und +1. Also y = 1,27 − 0,42 + 0,25 = **1,10**. Das Ziel ist dort 1. Mit mehr Teiltönen pendelt der Wert immer enger um 1.`,
      zh: `实验中的方波：n 为奇数时 aₙ = 4 / (π · n)，否则为 0。取 f = 220 Hz，分音到 n = 5：

220 Hz 处 a₁ = **1.27**，660 Hz 处 a₃ = **0.42**，1100 Hz 处 a₅ = **0.25**。

过了四分之一周期，三个正弦值分别是 +1、−1、+1。所以 y = 1.27 − 0.42 + 0.25 = **1.10**。该处的目标值是 1。分音越多，这个值就越紧地围绕 1 摆动。`,
      en: `The square wave of the experiment: aₙ = 4 / (π · n) for odd n, otherwise 0. With f = 220 Hz and partials up to n = 5:

a₁ = **1.27** at 220 Hz, a₃ = **0.42** at 660 Hz, a₅ = **0.25** at 1100 Hz.

After a quarter period the three sine values are +1, −1 and +1. So y = 1.27 − 0.42 + 0.25 = **1.10**. The target there is 1. With more partials the value swings ever more closely around 1.`
    },
    deeper: {
      de: `Die drei Spektren im Labor:

<ul><li>Rechteck: aₙ = 4 / (π n), nur ungerade n</li><li>Sägezahn: aₙ = ±2 / (π n), alle n, Vorzeichen abwechselnd</li><li>Dreieck: aₙ = ±8 / (π² n²), nur ungerade n, Vorzeichen abwechselnd</li></ul>

Beim Sägezahn nähert sich der größte Wert dem Gibbs-Wert erst langsam: Mit Teiltönen bis 25 zeigt das Labor 1,14.`,
      zh: `实验室里的三种频谱：

<ul><li>方波：aₙ = 4 / (π n)，只有奇数 n</li><li>锯齿波：aₙ = ±2 / (π n)，所有 n，正负交替</li><li>三角波：aₙ = ±8 / (π² n²)，只有奇数 n，正负交替</li></ul>

锯齿波的最大值趋近吉布斯值比较慢：分音取到 25 时，实验室显示 1.14。`,
      en: `The three spectra in the lab:

<ul><li>square: aₙ = 4 / (π n), odd n only</li><li>sawtooth: aₙ = ±2 / (π n), all n, signs alternating</li><li>triangle: aₙ = ±8 / (π² n²), odd n only, signs alternating</li></ul>

For the sawtooth the largest value approaches the Gibbs value only slowly: with partials up to 25 the lab shows 1.14.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Obertöne verändern die Tonhöhe.“', zh: '“泛音会改变音调。”', en: '"The overtones change the pitch."' },
      fix: {
        de: 'Bei diesen Klängen nicht: Die Summe wiederholt sich im Takt des Grundtons. Rechteck, Sägezahn und Dreieck mit 220 Hz klingen gleich hoch, aber verschieden in der Klangfarbe.',
        zh: '对这里的声音来说不会：叠加结果按基音的节拍重复。220 Hz 的方波、锯齿波和三角波音调相同，只是音色不同。',
        en: 'Not for these sounds: the sum repeats in the rhythm of the fundamental. Square, sawtooth and triangle at 220 Hz have the same pitch but differ in timbre.'
      }
    },
    {
      claim: { de: '„Mit genug Teiltönen verschwindet das Überschwingen.“', zh: '“分音足够多，过冲就会消失。”', en: '"With enough partials the overshoot disappears."' },
      fix: {
        de: 'Die Spitze wird nur schmaler. Auch bei sehr vielen Teiltönen ragt sie beim Rechteck noch etwa 18 % über den Zielwert 1 hinaus.',
        zh: '尖峰只是变窄。即使分音非常多，方波的尖峰仍比目标值 1 高出约 18%。',
        en: 'The spike only gets narrower. Even with very many partials it still sticks out about 18 % above the target value 1 in the square wave.'
      }
    },
    {
      claim: { de: '„Der größte Wert zeigt, wie gut die Näherung ist: nahe bei 1 heißt gut.“', zh: '“最大值能说明逼近得好不好：接近 1 就是好。”', en: '"The largest value shows how good the approximation is: close to 1 means good."' },
      fix: {
        de: 'Er ist nur ein einziger Punkt der Kurve. Der Sägezahn bis n = 5 erreicht 1,01 und ist trotzdem stark wellig; das Dreieck erreicht nur 0,93 und trifft die Form viel besser. Vergleiche die ganze Kurve.',
        zh: '它只是曲线上的一个点。n = 5 的锯齿波达到 1.01，却仍然波纹明显；三角波只到 0.93，形状却好得多。要比较整条曲线。',
        en: 'It is only a single point of the curve. The sawtooth up to n = 5 reaches 1.01 and is still very wavy; the triangle reaches only 0.93 and matches the shape much better. Compare the whole curve.'
      }
    },
    {
      claim: { de: '„Ein Oberton ist dasselbe wie ein Teilton mit derselben Nummer.“', zh: '“第几泛音和第几分音是一回事。”', en: '"An overtone is the same as the partial with the same number."' },
      fix: {
        de: 'Die Zählung ist verschoben: Der Grundton ist der 1. Teilton, der 1. Oberton ist der 2. Teilton. Beim Grundton 220 Hz hat der 1. Oberton also 440 Hz.',
        zh: '编号差一位：基音是第 1 分音，第 1 泛音是第 2 分音。基音为 220 Hz 时，第 1 泛音就是 440 Hz。',
        en: 'The counting is shifted: the fundamental is the 1st partial, the 1st overtone is the 2nd partial. With a 220 Hz fundamental the 1st overtone is therefore 440 Hz.'
      }
    }
  ],
  life: {
    de: `**Instrumente:** Eine Flöte klingt vor allem in hoher Lage weich, denn dort sind ihre Obertöne schwach. Eine gestrichene Geigensaite hat viele kräftige Obertöne und klingt hell. Bei der Klarinette sind in tiefer Lage die ungeraden Teiltöne besonders stark.

**Sprache:** Ein gesungenes „a“ und ein „i“ auf demselben Ton unterscheiden sich im Spektrum. Mund und Zunge verstärken jeweils andere Obertöne.

**Technik:** Ein Equalizer macht einzelne Frequenzbereiche lauter oder leiser. Manche Synthesizer bauen Klänge aus Sinustönen auf. MP3 zerlegt Musik in Frequenzanteile und speichert das, was man kaum hört, sparsam oder gar nicht.

Als Nächstes geht es um eine Schallquelle, die sich schnell bewegt: **Überschall und der Machsche Kegel**.`,
    zh: `**乐器：** 长笛尤其在高音区声音柔和，因为那里泛音很弱。用弓拉的小提琴弦有很多强泛音，听起来明亮。单簧管在低音区的奇数次分音特别强。

**语音：** 在同一个音高上唱“啊”和“衣”，频谱不同。口腔和舌头每次加强的是不同的泛音。

**技术：** 均衡器可以把某些频段调响或调轻。有些合成器用正弦音搭出各种音色。MP3 把音乐分解成频率成分，几乎听不到的部分就少存或不存。

下一课讲快速运动的声源：**超声速与马赫锥**。`,
    en: `**Instruments:** a flute sounds soft especially in its high register, where its overtones are weak. A bowed violin string has many strong overtones and sounds bright. In its low register the clarinet has especially strong odd partials.

**Speech:** a sung "ah" and "ee" on the same note differ in their spectrum. Mouth and tongue boost different overtones each time.

**Technology:** an equaliser makes single frequency ranges louder or quieter. Some synthesizers build sounds from sine tones. MP3 splits music into frequency components and stores what you can barely hear sparingly or not at all.

Next comes a sound source that moves fast: **Supersonic speed and the Mach cone**.`
  },
  quiz: [
    {
      q: { de: 'Ein periodischer Klang enthält die Teiltöne 300 Hz, 600 Hz und 900 Hz. Wie lang ist eine Periode der Summe?', zh: '一个周期性声音含有 300 Hz、600 Hz、900 Hz 三个分音。叠加结果的一个周期有多长？', en: 'A periodic sound contains the partials 300 Hz, 600 Hz and 900 Hz. How long is one period of the sum?' },
      options: [
        { de: '1/300 s', zh: '1/300 s', en: '1/300 s' },
        { de: '1/900 s', zh: '1/900 s', en: '1/900 s' },
        { de: '1/1800 s', zh: '1/1800 s', en: '1/1800 s' },
        { de: '1/600 s', zh: '1/600 s', en: '1/600 s' }
      ],
      answer: 0,
      explain: { de: 'Erst nach 1/300 s haben alle drei Teiltöne gleichzeitig ganze Schwingungen gemacht: 1, 2 und 3.', zh: '要过 1/300 s，三个分音才同时完成整数次振动：分别为 1、2、3 次。', en: 'Only after 1/300 s have all three partials completed whole vibrations together: 1, 2 and 3.' }
    },
    {
      q: { de: 'Beim Rechteck wird der höchste Teilton von 5 auf 25 erhöht. Was passiert mit der Spitze neben der Sprungstelle?', zh: '方波的最高分音从 5 提高到 25。跳变旁的尖峰会怎样？', en: 'For the square wave the highest partial is raised from 5 to 25. What happens to the spike beside the jump?' },
      options: [
        { de: 'Sie wird schmaler und bleibt fast gleich hoch.', zh: '它变窄，高度几乎不变。', en: 'It gets narrower and stays almost equally high.' },
        { de: 'Sie wird fünfmal niedriger.', zh: '它降到原来的五分之一。', en: 'It gets five times lower.' },
        { de: 'Sie wird breiter.', zh: '它变宽。', en: 'It gets wider.' }
      ],
      answer: 0,
      explain: { de: 'Das Gibbs-Phänomen: Der größte Wert ändert sich nur von 1,19 auf 1,18, die Spitze rückt aber nah an den Sprung.', zh: '这就是吉布斯现象：最大值只从 1.19 变为 1.18，但尖峰紧贴到跳变处。', en: 'The Gibbs phenomenon: the largest value only changes from 1.19 to 1.18, but the spike moves close to the jump.' }
    },
    {
      q: { de: 'Beim Dreieck hat der Grundton die Amplitude 0,81. Welche Amplitude (Betrag) hat der 3. Teilton?', zh: '三角波基音的振幅是 0.81。第 3 分音的振幅（绝对值）是多少？', en: 'In the triangle wave the fundamental has amplitude 0.81. What is the amplitude (magnitude) of the 3rd partial?' },
      options: [
        { de: '0,09', zh: '0.09', en: '0.09' },
        { de: '0,27', zh: '0.27', en: '0.27' },
        { de: '0,81', zh: '0.81', en: '0.81' },
        { de: '0', zh: '0', en: '0' }
      ],
      answer: 0,
      explain: { de: 'Beim Dreieck fallen die Amplituden wie 1/n², also 0,81 / 9 = 0,09. Mit 1/n käme man auf 0,27.', zh: '三角波的振幅按 1/n² 衰减，即 0.81 / 9 = 0.09。按 1/n 算才会得到 0.27。', en: 'In the triangle the amplitudes fall off like 1/n², so 0.81 / 9 = 0.09. Using 1/n would give 0.27.' }
    }
  ],
  ledger: [
    { v: 1.19, calc: () => mx('square', 5), note: 'largest value, square up to 5' },
    { v: 1.18, calc: () => mx('square', 25), note: 'largest value, square up to 25' },
    { v: 1.01, calc: () => mx('saw', 5), note: 'largest value, saw up to 5' },
    { v: 0.93, calc: () => mx('tri', 5), note: 'largest value, triangle up to 5' },
    { v: 1.14, calc: () => mx('saw', 25), note: 'largest value, saw up to 25' },
    { v: 0.18, calc: () => mx('square', 25) - 1, note: 'overshoot above 1' },
    { v: 9, calc: () => 100 * (mx('square', 25) - 1) / 2, note: 'overshoot in % of jump height' },
    { v: 18, calc: () => 100 * (mx('square', 25) - 1), note: 'overshoot in % of target value' },
    { v: 1.27, calc: () => 4 / Math.PI, note: 'a1 square' },
    { v: 0.42, calc: () => 4 / Math.PI / 3, note: 'a3 square' },
    { v: 0.25, calc: () => 4 / Math.PI / 5, note: 'a5 square' },
    { v: 1.10, calc: () => 4 / Math.PI * (1 - 1 / 3 + 1 / 5), note: 'sum at quarter period' },
    { v: 660, calc: () => 3 * 220, note: '3rd partial' },
    { v: 1100, calc: () => 5 * 220, note: '5th partial' },
    { v: 440, calc: () => 2 * 220, note: '1st overtone' },
    { v: 0.81, calc: () => 8 / (Math.PI * Math.PI), note: 'a1 triangle' },
    { v: 0.09, calc: () => 8 / (Math.PI * Math.PI) / 9, note: 'a3 triangle' },
    { v: 0.27, calc: () => 8 / (Math.PI * Math.PI) / 3, note: 'distractor: a1 / 3' }
  ]
});
