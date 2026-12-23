/* S-D10 · Wissen: Schwebung: wenn zwei Töne fast gleich sind / 拍：当两个音几乎相同时 / Beats: when two tones are almost equal */
Lab.deep({
  id: 'S-D10',
  lead: {
    de: 'Klingen zwei Töne mit fast gleicher [[frequenz]] gleichzeitig, hörst du nicht zwei Töne, sondern **einen** Ton, dessen Lautstärke an- und abschwillt. Diese [[schwebung]] wiederholt sich so oft pro Sekunde, wie sich die beiden Frequenzen unterscheiden: **f_S = |f₁ − f₂|**.',
    zh: '两个[[frequenz]]几乎相同的音同时响起时，你听到的不是两个音，而是**一个**响度时强时弱的音。这就是[[schwebung]]：它每秒重复的次数等于两个频率之差：**f_S = |f₁ − f₂|**。',
    en: 'When two tones of almost equal [[frequenz]] sound together, you do not hear two tones but **one** tone whose loudness swells and fades. This [[schwebung|beat]] repeats as many times per second as the two frequencies differ: **f_b = |f₁ − f₂|**.'
  },
  seen: {
    de: `Im Labor standen zwei Stimmgabeln. Die linke schwingt immer mit 440 Hz, die Frequenz der rechten konntest du verändern. Das Labor selbst bleibt stumm: Es zeigt dir, was man am Ohr hören würde. Die blaue Kugel wird groß, wenn der Gesamtton laut ist, und klein, wenn er leise ist. Das Diagramm zeichnet die Lautstärke während der ersten Sekunde.

Zuerst hast du **442 Hz** eingestellt. Angezeigt wurde ein Ton von 441 Hz, dessen Lautstärke 2-mal pro Sekunde schwankt. Im Diagramm ist der Ton bei 0 s, 0,5 s und 1 s am lautesten, bei 0,25 s und 0,75 s verstummt er.

Danach hast du **436 Hz** und **444 Hz** verglichen: beide Male 4 Schwankungen pro Sekunde, aber verschiedene Tonhöhen. Zum Schluss hast du von 444 Hz aus auf **440 Hz** gestimmt. Die Schwankung wurde immer langsamer und verschwand.

<table><tr><th>rechte Gabel</th><th>gehörter Ton</th><th>Schwebungsfrequenz</th></tr><tr><td>436 Hz</td><td>438 Hz</td><td>4 Hz</td></tr><tr><td>440 Hz</td><td>440 Hz</td><td>keine Schwebung</td></tr><tr><td>442 Hz</td><td>441 Hz</td><td>2 Hz</td></tr><tr><td>444 Hz</td><td>442 Hz</td><td>4 Hz</td></tr></table>`,
    zh: `实验室里有两个音叉。左边的始终以 440 Hz 振动，右边的频率可以调节。实验室本身并不发声：它向你显示耳朵会听到什么。合成音响时蓝色的球变大，轻时变小。图表画出第一秒内的响度。

你先调到 **442 Hz**。显示的结果是：一个 441 Hz 的音，响度每秒起伏 2 次。图表上，这个音在 0 s、0.5 s 和 1 s 时最响，在 0.25 s 和 0.75 s 时消失。

接着你比较了 **436 Hz** 和 **444 Hz**：两次都是每秒起伏 4 次，但音高不同。最后你从 444 Hz 出发调到 **440 Hz**。起伏越来越慢，直到消失。

<table><tr><th>右边的音叉</th><th>听到的音</th><th>拍频</th></tr><tr><td>436 Hz</td><td>438 Hz</td><td>4 Hz</td></tr><tr><td>440 Hz</td><td>440 Hz</td><td>没有拍</td></tr><tr><td>442 Hz</td><td>441 Hz</td><td>2 Hz</td></tr><tr><td>444 Hz</td><td>442 Hz</td><td>4 Hz</td></tr></table>`,
    en: `In the lab there were two tuning forks. The left one always vibrates at 440 Hz, and you could change the frequency of the right one. The lab itself is silent: it shows you what an ear would hear. The blue sphere grows when the combined sound is loud and shrinks when it is soft. The diagram plots the loudness during the first second.

First you set **442 Hz**. The display showed a tone of 441 Hz whose loudness swells 2 times per second. In the diagram the tone is loudest at 0 s, 0.5 s and 1 s, and dies away at 0.25 s and 0.75 s.

Then you compared **436 Hz** and **444 Hz**: 4 swells per second both times, but different pitches. Finally you tuned from 444 Hz to **440 Hz**. The swelling became slower and slower and disappeared.

<table><tr><th>right fork</th><th>tone heard</th><th>beat frequency</th></tr><tr><td>436 Hz</td><td>438 Hz</td><td>4 Hz</td></tr><tr><td>440 Hz</td><td>440 Hz</td><td>no beats</td></tr><tr><td>442 Hz</td><td>441 Hz</td><td>2 Hz</td></tr><tr><td>444 Hz</td><td>442 Hz</td><td>4 Hz</td></tr></table>`
  },
  why: {
    de: `Jede Gabel schickt eine Schallwelle zu deinem Ohr: abwechselnd etwas höheren und etwas niedrigeren Luftdruck. Am Ohr addieren sich die beiden Druckschwankungen. Das ist die [[superposition|Überlagerung]].

Treffen zwei Überdrücke zusammen, verstärken sie sich: Der Ton ist laut. Trifft ein Überdruck der einen Welle auf einen Unterdruck der anderen, heben sie sich auf: Der Ton ist leise. Sind beide Wellen am Ohr gleich stark, herrscht dann für einen Augenblick Stille.

Zähle nun bei 440 Hz und 442 Hz mit. Beide starten im Gleichschritt.

<ul><li>Nach 0,25 s hat die linke Gabel 110 Schwingungen gemacht, die rechte 110,5. Die rechte ist eine halbe Schwingung voraus: Berg trifft Tal, es ist still.</li><li>Nach 0,5 s sind es 220 und 221 Schwingungen. Die rechte ist eine ganze Schwingung voraus: Berg trifft wieder Berg, es ist laut.</li></ul>

Jedes Mal, wenn die schnellere Gabel eine ganze Schwingung Vorsprung gewinnt, gibt es eine Schwebung. Bei 2 Hz Unterschied gewinnt sie 2 Schwingungen pro Sekunde, also hörst du 2 Schwebungen.

Das ist wie bei zwei Läufern auf einer Rundbahn: Wer pro Minute zwei Runden mehr schafft, überholt den anderen zweimal pro Minute, egal wie schnell beide sonst laufen.

Weil die Frequenzen so nah beieinander liegen, ändert sich der Gleichschritt nur langsam. Dein Ohr folgt den langsamen Änderungen der Lautstärke und hört die schnelle Schwingung als einen einzigen Ton mit der mittleren Frequenz. Liegen die Töne weit auseinander, gelingt das nicht mehr: Ab etwa 15 bis 20 Hz Unterschied klingt es rau, bei noch größerem Abstand hörst du zwei Töne. Die Wellen überlagern sich dabei weiterhin, nur dein Gehör nimmt es anders wahr.`,
    zh: `每个音叉都向你的耳朵发出一列声波：空气压强交替地略高、略低。在耳朵处，两个压强变化相加。这就是[[superposition|叠加]]。

两个高压相遇时互相加强：声音响。一列波的高压遇到另一列波的低压时互相抵消：声音轻。如果两列波在耳朵处一样强，这一瞬间就完全没有声音。

现在用 440 Hz 和 442 Hz 数一数。两者开始时步调一致。

<ul><li>0.25 s 后，左边的音叉振动了 110 次，右边 110.5 次。右边超前半次振动：波峰遇波谷，没有声音。</li><li>0.5 s 后，分别是 220 次和 221 次。右边超前一整次振动：波峰又遇波峰，声音响。</li></ul>

较快的音叉每多领先一整次振动，就产生一次拍。频率相差 2 Hz 时，它每秒多振动 2 次，所以你听到每秒 2 次拍。

这就像环形跑道上的两个人：每分钟多跑两圈的人，每分钟超过对方两次，不管两人本身跑得多快。

因为两个频率很接近，步调的变化很慢。耳朵能跟上响度的缓慢变化，并把快速的振动听成一个频率为平均值的音。两个音相差很远时就不行了：相差超过约 15 到 20 Hz，声音变得粗糙；相差更大时，你会听到两个音。这时两列波照样叠加，只是听觉的感受不同。`,
    en: `Each fork sends a sound wave to your ear: air pressure that is alternately a little higher and a little lower. At the ear the two pressure changes add up. This is [[superposition]].

When two high pressures meet, they reinforce each other: the sound is loud. When a high pressure of one wave meets a low pressure of the other, they cancel: the sound is soft. If both waves are equally strong at the ear, there is silence for an instant.

Now count along with 440 Hz and 442 Hz. Both start in step.

<ul><li>After 0.25 s the left fork has made 110 vibrations, the right one 110.5. The right one is half a vibration ahead: crest meets trough, silence.</li><li>After 0.5 s the counts are 220 and 221. The right one is a whole vibration ahead: crest meets crest again, loud.</li></ul>

Every time the faster fork gains one whole vibration, there is one beat. With a 2 Hz difference it gains 2 vibrations per second, so you hear 2 beats per second.

It is like two runners on a circular track: whoever manages two more laps per minute overtakes the other twice per minute, however fast they both run.

Because the frequencies are so close, their relative step changes only slowly. Your ear follows the slow changes in loudness and hears the fast vibration as a single tone of the average frequency. With tones far apart this no longer works: above a difference of about 15 to 20 Hz it sounds rough, and with an even larger gap you hear two tones. The waves still overlap, only your hearing perceives it differently.`
  },
  formula: {
    intro: {
      de: `Beide Gabeln sollen am Ohr mit derselben [[amplitude|Amplitude]] A ankommen. Dann addierst du zwei Sinusschwingungen: y = A·sin(2π·f₁·t) + A·sin(2π·f₂·t). Die Formel sin α + sin β = 2·sin((α+β)/2)·cos((α−β)/2) macht daraus ein Produkt:

**y = 2A·cos(π·(f₁ − f₂)·t) · sin(2π·f_m·t)** mit f_m = (f₁ + f₂)/2.

Der Sinus ist der schnelle Ton mit der mittleren Frequenz. Der Kosinus ändert sich langsam und bestimmt, wie weit der Ton gerade ausschlägt. Für die Lautstärke zählt nur sein Betrag: Ob er +1 oder −1 ist, der Ton ist beide Male am lautesten. Der Betrag erreicht in jeder Periode des Kosinus **zwei** Maxima. Der Kosinus hat die Frequenz |f₁ − f₂|/2, also gibt es |f₁ − f₂| Maxima pro Sekunde.`,
      zh: `设两个音叉的声波到达耳朵时[[amplitude]] A 相同。于是要把两个正弦振动相加：y = A·sin(2π·f₁·t) + A·sin(2π·f₂·t)。利用公式 sin α + sin β = 2·sin((α+β)/2)·cos((α−β)/2)，可以化成乘积：

**y = 2A·cos(π·(f₁ − f₂)·t) · sin(2π·f_m·t)**，其中 f_m = (f₁ + f₂)/2。

正弦部分是频率为平均值的快速振动，也就是听到的音。余弦部分变化缓慢，决定此刻振动的幅度。响度只看它的绝对值：它是 +1 还是 −1，声音都最响。绝对值在余弦的每个周期里出现**两次**最大。余弦的频率是 |f₁ − f₂|/2，所以每秒有 |f₁ − f₂| 次最大。`,
      en: `Let both forks arrive at the ear with the same [[amplitude]] A. Then you add two sine vibrations: y = A·sin(2π·f₁·t) + A·sin(2π·f₂·t). The formula sin α + sin β = 2·sin((α+β)/2)·cos((α−β)/2) turns this into a product:

**y = 2A·cos(π·(f₁ − f₂)·t) · sin(2π·f_m·t)** with f_m = (f₁ + f₂)/2.

The sine is the fast tone with the average frequency. The cosine changes slowly and sets how far the tone swings at this moment. For loudness only its absolute value counts: whether it is +1 or −1, the tone is loudest both times. The absolute value reaches **two** maxima in every period of the cosine. The cosine has the frequency |f₁ − f₂|/2, so there are |f₁ − f₂| maxima per second.`
    },
    eq: { de: 'f_S = |f₁ − f₂|    f_m = (f₁ + f₂) / 2    T_S = 1 / f_S', zh: 'f_S = |f₁ − f₂|    f_m = (f₁ + f₂) / 2    T_S = 1 / f_S', en: 'f_b = |f₁ − f₂|    f_m = (f₁ + f₂) / 2    T_b = 1 / f_b' },
    read: {
      de: 'Schwebungsfrequenz gleich Betrag der Differenz der Frequenzen. Gehörte Frequenz gleich Mittelwert. Schwebungsdauer gleich eins durch Schwebungsfrequenz.',
      zh: '拍频等于两频率之差的绝对值。听到的频率等于平均值。拍的周期等于拍频分之一。',
      en: 'Beat frequency equals the absolute difference of the frequencies. The frequency heard equals the average. Beat period equals one over the beat frequency.'
    },
    symbols: [
      ['f₁, f₂', { de: 'Frequenzen der beiden Töne in Hz', zh: '两个音的频率，单位 Hz', en: 'frequencies of the two tones in Hz' }],
      [{ de: 'f_S', zh: 'f_S', en: 'f_b' }, { de: 'Schwebungsfrequenz in Hz: Schwebungen pro Sekunde', zh: '拍频，单位 Hz：每秒拍的次数', en: 'beat frequency in Hz: beats per second' }],
      ['f_m', { de: 'Frequenz des gehörten Tons in Hz', zh: '听到的音的频率，单位 Hz', en: 'frequency of the tone heard, in Hz' }],
      [{ de: 'T_S', zh: 'T_S', en: 'T_b' }, { de: 'Schwebungsdauer in s: Zeit von einem lautesten Moment zum nächsten', zh: '拍的周期，单位 s：相邻两次最响之间的时间', en: 'beat period in s: time from one loudest moment to the next' }]
    ],
    example: {
      de: `Linke Gabel 440 Hz, rechte 442 Hz:

f_S = |440 Hz − 442 Hz| = **2 Hz**
f_m = (440 Hz + 442 Hz) / 2 = **441 Hz**
T_S = 1 / 2 Hz = **0,5 s**

Mit 436 Hz rechts: f_S = **4 Hz**, f_m = **438 Hz**, T_S = **0,25 s**.`,
      zh: `左边音叉 440 Hz，右边 442 Hz：

f_S = |440 Hz − 442 Hz| = **2 Hz**
f_m = (440 Hz + 442 Hz) / 2 = **441 Hz**
T_S = 1 / 2 Hz = **0.5 s**

右边为 436 Hz 时：f_S = **4 Hz**，f_m = **438 Hz**，T_S = **0.25 s**。`,
      en: `Left fork 440 Hz, right fork 442 Hz:

f_b = |440 Hz − 442 Hz| = **2 Hz**
f_m = (440 Hz + 442 Hz) / 2 = **441 Hz**
T_b = 1 / 2 Hz = **0.5 s**

With 436 Hz on the right: f_b = **4 Hz**, f_m = **438 Hz**, T_b = **0.25 s**.`
    },
    deeper: {
      de: 'Und wenn ein Ton stärker ist als der andere, mit den Amplituden A₁ und A₂? Im Gleichschritt addieren sie sich zu A₁ + A₂, im Gegentakt bleibt |A₁ − A₂| übrig. Die Lautstärke schwankt dann immer noch mit |f₁ − f₂|, aber der Ton verstummt nie ganz. Darum ist eine Schwebung am deutlichsten, wenn beide Töne gleich stark sind.',
      zh: '如果一个音比另一个强，振幅分别为 A₁ 和 A₂，会怎样？步调一致时两者相加为 A₁ + A₂，步调相反时还剩下 |A₁ − A₂|。响度仍以 |f₁ − f₂| 起伏，但声音永远不会完全消失。所以两个音一样强时，拍最明显。',
      en: 'What if one tone is stronger than the other, with amplitudes A₁ and A₂? In step they add to A₁ + A₂, in opposite step |A₁ − A₂| is left over. The loudness still swells with |f₁ − f₂|, but the tone never dies away completely. That is why a beat is clearest when both tones are equally strong.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Kosinus steht die halbe Differenz, also ist die Schwebungsfrequenz |f₁ − f₂|/2.“', zh: '“余弦里是频率差的一半，所以拍频是 |f₁ − f₂|/2。”', en: '"The cosine contains half the difference, so the beat frequency is |f₁ − f₂|/2."' },
      fix: {
        de: 'Für die Lautstärke zählt der **Betrag** des Kosinus. Er wird in jeder Periode zweimal groß. Bei 440 Hz und 442 Hz hat der Kosinus die Frequenz 1 Hz, laut wird es aber 2-mal pro Sekunde.',
        zh: '响度取决于余弦的**绝对值**。它在每个周期里两次达到最大。440 Hz 和 442 Hz 时，余弦的频率是 1 Hz，但每秒响 2 次。',
        en: 'The loudness follows the **absolute value** of the cosine. It becomes large twice in every period. With 440 Hz and 442 Hz the cosine has a frequency of 1 Hz, but it gets loud 2 times per second.'
      }
    },
    {
      claim: { de: '„Die erste Gabel hat 440 Hz, man hört 4 Schwebungen pro Sekunde, also hat die zweite 444 Hz.“', zh: '“第一个音叉是 440 Hz，每秒听到 4 次拍，所以第二个是 444 Hz。”', en: '"The first fork has 440 Hz and you hear 4 beats per second, so the second one has 444 Hz."' },
      fix: {
        de: 'Sie könnte auch 436 Hz haben. In der Formel steht ein Betrag, das Vorzeichen geht verloren. Um zu entscheiden, erhöht man die Frequenz der zweiten Gabel ein wenig: Wird die Schwebung schneller, lag sie über 440 Hz, wird sie langsamer, lag sie darunter.',
        zh: '它也可能是 436 Hz。公式里是绝对值，正负号丢失了。要判断是哪一个，可以把第二个音叉的频率稍微调高：拍变快，说明它原来高于 440 Hz；拍变慢，说明原来低于 440 Hz。',
        en: 'It could also have 436 Hz. The formula contains an absolute value, so the sign is lost. To decide, raise the frequency of the second fork a little: if the beat gets faster, it was above 440 Hz; if it gets slower, it was below.'
      }
    },
    {
      claim: { de: '„In den stillen Momenten hören die Gabeln auf zu schwingen.“', zh: '“没有声音的瞬间，音叉停止了振动。”', en: '"In the silent moments the forks stop vibrating."' },
      fix: {
        de: 'Beide schwingen weiter. Nur an deinem Ohr heben sich ihre Druckschwankungen gerade auf. Würdest du eine Gabel anhalten, wäre die andere auch in diesem Moment zu hören.',
        zh: '两个音叉都在继续振动，只是在你的耳朵处，它们的压强变化恰好抵消。如果按住其中一个音叉，即使在这一瞬间也能听到另一个。',
        en: 'Both keep vibrating. Only at your ear do their pressure changes cancel just then. If you stopped one fork, you would hear the other even at that moment.'
      }
    }
  ],
  life: {
    de: `**Stimmen:** Wer ein Instrument nach einer Stimmgabel stimmt, hört auf die Schwebung und dreht so lange am Wirbel oder an der Stimmschraube, bis sie immer langsamer wird und verschwindet. Bei 0,5 Hz Unterschied dauert eine Schwebung schon 2 s.

**Absichtliche Schwebung:** Manche Akkordeons und Orgelregister lassen zwei leicht verstimmte Töne zusammen klingen. So entsteht ein lebendiger, schwebender Klang.

**Messen:** Ein Radargerät zur Geschwindigkeitsmessung überlagert die ausgesendete Welle mit der zurückkommenden, deren Frequenz durch den Dopplereffekt leicht verschoben ist. Aus der Differenzfrequenz berechnet es die Geschwindigkeit.

Wellen verraten auch Dinge, die niemand sehen kann: In der nächsten Lektion erfährst du, wie **Erdbebenwellen das Erdinnere verraten**.`,
    zh: `**调音：** 用音叉给乐器调音的人听着拍，不断拧动弦轴或调音钉，直到拍越来越慢并消失。相差 0.5 Hz 时，一次拍已经长达 2 s。

**有意制造的拍：** 有些手风琴和管风琴音栓让两个略微走音的音一起响，产生生动的、波动起伏的音色。

**测量：** 测速雷达把发出的波与返回的波叠加，返回波的频率因多普勒效应略有偏移。仪器根据两者的频率差算出速度。

波还能揭示谁也看不见的东西：下一课你将看到**地震波怎样揭示地球内部**。`,
    en: `**Tuning:** someone tuning an instrument to a tuning fork listens to the beat and turns the tuning peg or pin until the beat gets slower and slower and disappears. At a 0.5 Hz difference one beat already lasts 2 s.

**Beats on purpose:** some accordions and organ stops let two slightly detuned tones sound together. This gives a lively, wavering sound.

**Measuring:** a speed radar superimposes the wave it sends out on the returning wave, whose frequency is slightly shifted by the Doppler effect. From the difference frequency it calculates the speed.

Waves also reveal things nobody can see: in the next lesson you find out how **earthquake waves reveal the Earth’s interior**.`
  },
  quiz: [
    {
      q: { de: 'Zwei Stimmgabeln mit 520 Hz und 523 Hz klingen gleichzeitig. Wie viel Zeit liegt zwischen zwei aufeinanderfolgenden lautesten Momenten?', zh: '频率为 520 Hz 和 523 Hz 的两个音叉同时发声。相邻两次最响之间相隔多长时间？', en: 'Two tuning forks of 520 Hz and 523 Hz sound together. How much time passes between two successive loudest moments?' },
      options: [
        { de: 'etwa 0,33 s', zh: '约 0.33 s', en: 'about 0.33 s' },
        { de: 'etwa 0,67 s', zh: '约 0.67 s', en: 'about 0.67 s' },
        { de: '3 s', zh: '3 s', en: '3 s' }
      ],
      answer: 0,
      explain: { de: 'f_S = |520 Hz − 523 Hz| = 3 Hz, also T_S = 1 / 3 Hz ≈ 0,33 s. 0,67 s ist die Periode des Kosinus, in der es zweimal laut wird.', zh: 'f_S = |520 Hz − 523 Hz| = 3 Hz，所以 T_S = 1 / 3 Hz ≈ 0.33 s。0.67 s 是余弦的周期，其中会响两次。', en: 'f_b = |520 Hz − 523 Hz| = 3 Hz, so T_b = 1 / 3 Hz ≈ 0.33 s. 0.67 s is the period of the cosine, in which it gets loud twice.' }
    },
    {
      q: { de: 'Eine Saite ergibt mit einer 440-Hz-Stimmgabel 4 Schwebungen pro Sekunde. Man lockert die Saite ein wenig (ihr Ton wird tiefer), und die Schwebung wird langsamer. Welche Frequenz hatte die Saite vorher?', zh: '一根弦与 440 Hz 音叉一起产生每秒 4 次拍。把弦稍微放松（音变低），拍变慢了。这根弦原来的频率是多少？', en: 'A string gives 4 beats per second with a 440 Hz fork. The string is loosened a little (its tone gets lower), and the beat gets slower. What was the string’s frequency before?' },
      options: [
        { de: '444 Hz', zh: '444 Hz', en: '444 Hz' },
        { de: '436 Hz', zh: '436 Hz', en: '436 Hz' },
        { de: '442 Hz', zh: '442 Hz', en: '442 Hz' }
      ],
      answer: 0,
      explain: { de: 'Möglich sind 436 Hz und 444 Hz. Der Ton wird tiefer und nähert sich dabei 440 Hz, also lag er darüber: 444 Hz.', zh: '可能的频率是 436 Hz 或 444 Hz。音变低时更接近 440 Hz，说明它原来高于 440 Hz：444 Hz。', en: 'Possible are 436 Hz and 444 Hz. As the tone gets lower it approaches 440 Hz, so it was above: 444 Hz.' }
    },
    {
      q: { de: 'Im Labor stellst du die rechte Gabel auf 434 Hz, die linke schwingt mit 440 Hz. Was zeigt die Anzeige?', zh: '在实验室里把右边的音叉调到 434 Hz，左边以 440 Hz 振动。显示的结果是什么？', en: 'In the lab you set the right fork to 434 Hz; the left one vibrates at 440 Hz. What does the display show?' },
      options: [
        { de: 'Ton von 437 Hz, 6 Schwebungen pro Sekunde', zh: '437 Hz 的音，每秒 6 次拍', en: 'a tone of 437 Hz, 6 beats per second' },
        { de: 'Ton von 437 Hz, 3 Schwebungen pro Sekunde', zh: '437 Hz 的音，每秒 3 次拍', en: 'a tone of 437 Hz, 3 beats per second' },
        { de: 'Ton von 874 Hz, 6 Schwebungen pro Sekunde', zh: '874 Hz 的音，每秒 6 次拍', en: 'a tone of 874 Hz, 6 beats per second' }
      ],
      answer: 0,
      explain: { de: 'Mittelwert: (440 Hz + 434 Hz) / 2 = 437 Hz. Differenz: 440 Hz − 434 Hz = 6 Hz.', zh: '平均值：(440 Hz + 434 Hz) / 2 = 437 Hz。差值：440 Hz − 434 Hz = 6 Hz。', en: 'Average: (440 Hz + 434 Hz) / 2 = 437 Hz. Difference: 440 Hz − 434 Hz = 6 Hz.' }
    }
  ],
  ledger: [
    { v: 441, calc: () => (440 + 442) / 2, note: 'tone at f2 = 442' },
    { v: 2, calc: () => Math.abs(440 - 442), note: 'beats at f2 = 442' },
    { v: 0.5, calc: () => 1 / 2, note: 'beat period at 2 Hz' },
    { v: 0.25, calc: () => 0.5 / 2, note: 'first silence at 2 Hz' },
    { v: 0.75, calc: () => 1.5 / 2, note: 'second silence at 2 Hz' },
    { v: 438, calc: () => (440 + 436) / 2, note: 'tone at f2 = 436' },
    { v: 442, calc: () => (440 + 444) / 2, note: 'tone at f2 = 444' },
    { v: 4, calc: () => Math.abs(440 - 436), note: 'beats at f2 = 436 / 444' },
    { v: 110, calc: () => 440 * 0.25, note: 'vibrations of left fork in 0.25 s' },
    { v: 110.5, calc: () => 442 * 0.25, note: 'right fork in 0.25 s' },
    { v: 220, calc: () => 440 * 0.5, note: 'left fork in 0.5 s' },
    { v: 221, calc: () => 442 * 0.5, note: 'right fork in 0.5 s' },
    { v: 1, calc: () => Math.abs(440 - 442) / 2, note: 'cosine frequency' },
    { v: 2, calc: () => 1 / 0.5, note: 'beat period at 0.5 Hz' },
    { v: 0.33, calc: () => 1 / (523 - 520), note: 'quiz 1' },
    { v: 0.67, calc: () => 2 / (523 - 520), note: 'quiz 1 wrong option' },
    { v: 3, calc: () => 523 - 520, note: 'quiz 1 beat frequency' },
    { v: 444, calc: () => 440 + 4, note: 'quiz 2' },
    { v: 436, calc: () => 440 - 4, note: 'quiz 2 other candidate' },
    { v: 437, calc: () => (440 + 434) / 2, note: 'quiz 3 tone' },
    { v: 6, calc: () => 440 - 434, note: 'quiz 3 beats' },
    { v: 874, calc: () => 440 + 434, note: 'quiz 3 wrong option' }
  ]
});
