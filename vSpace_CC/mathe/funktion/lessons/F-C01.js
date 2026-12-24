/* F-C01 · Riesenrad und Sinusfunktion / 摩天轮与正弦函数 / Ferris wheel and the sine function */
Lab.lesson({
  id: 'F-C01',
  requires: [{ src: 'sims/wheel3d.js', module: true }],
  sim: () => Sims.wheel3d({ R: 5, M: 7, T: 40 }),
  steps: [
    {
      type: 'explain',
      sim: { R: 5, M: 7, T: 40, t: 0, hide: false, reset: true, locked: ['R', 'M', 'T', 't'] },
      text: {
        de: 'Ein Riesenrad: Radius R = 5 m, die Achse ist M = 7 m hoch, eine Runde dauert T = 40 s. Wir beobachten die rote Gondel. Die Uhr startet, wenn sie rechts auf Höhe der Achse ist und gerade nach oben fährt.\n\nIhre Höhe h hängt von der Zeit t ab – rechts zeigt eine Messlatte die Höhe, unten entsteht der Graph.',
        zh: '一座摩天轮：半径 R = 5 m，轴高 M = 7 m，转一圈需要 T = 40 s。我们观察红色吊舱。当它在右边、与轴同高并正往上走时开始计时。\n\n它的高度 h 取决于时间 t——右边的标尺显示高度，下面画出图像。',
        en: 'A Ferris wheel: radius R = 5 m, the hub is M = 7 m high, one turn takes T = 40 s. We watch the red gondola. The clock starts when it is on the right at hub height, just moving upwards.\n\nIts height h depends on the time t – a measuring pole on the right shows the height, the graph appears below.'
      }
    },
    {
      type: 'task',
      sim: { R: 5, M: 7, T: 40, t: 0, hide: false, locked: ['R', 'M', 'T'] },
      text: {
        de: 'Lass das Rad eine Runde drehen.',
        zh: '让摩天轮转一圈。',
        en: 'Let the wheel turn once.'
      },
      goal: s => s.seen.includes('round'),
      done: {
        de: 'Die Gondel steigt von 7 m auf 12 m (nach 10 s, einem Viertel der Runde), fällt auf 2 m (nach 30 s) und ist nach 40 s wieder bei 7 m. Der Graph ist eine gleichmäßige Welle – eine **Sinuskurve**. Danach wiederholt sich alles: Die Funktion ist **periodisch**.',
        zh: '吊舱从 7 m 升到 12 m（10 s 后，即四分之一圈），降到 2 m（30 s 后），40 s 后又回到 7 m。图像是一条均匀的波浪线——**正弦曲线**。之后一切重复：这个函数是**周期性**的。',
        en: 'The gondola rises from 7 m to 12 m (after 10 s, a quarter turn), falls to 2 m (after 30 s) and is back at 7 m after 40 s. The graph is an even wave – a **sine curve**. After that everything repeats: the function is **periodic**.'
      }
    },
    {
      type: 'predict',
      sim: { R: 5, M: 7, T: 40, hide: false, locked: ['R', 'M', 'T', 't'] },
      text: {
        de: 'Jetzt dreht sich das Rad langsamer: Eine Runde dauert 60 s statt 40 s. Was passiert mit der Kurve?',
        zh: '现在摩天轮转得慢一些：转一圈要 60 s，而不是 40 s。曲线会怎样？',
        en: 'Now the wheel turns more slowly: one turn takes 60 s instead of 40 s. What happens to the curve?'
      },
      options: [
        { de: 'Sie wird höher.', zh: '变高。', en: 'It gets higher.' },
        { de: 'Sie wird in Zeitrichtung gestreckt – gleich hoch, aber breiter.', zh: '沿时间方向被拉长——一样高，但更宽。', en: 'It is stretched along the time axis – same height, but wider.' },
        { de: 'Sie bleibt genau gleich.', zh: '完全不变。', en: 'It stays exactly the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { R: 5, M: 7, T: 40, hide: false, locked: [] },
      text: {
        de: 'Probiere es aus: Lass das Rad mit zwei verschiedenen Rundenzeiten T und mit zwei verschiedenen Radien R je eine ganze Runde drehen. Die letzte Runde bleibt gestrichelt zum Vergleich stehen.',
        zh: '试一试：用两种不同的转圈时间 T 和两种不同的半径 R，各让摩天轮转完整一圈。上一圈会留下虚线供比较。',
        en: 'Try it: let the wheel make a full turn with two different turn times T and with two different radii R. The last turn stays as a dashed curve for comparison.'
      },
      goal: s => s.seen.filter(x => x.startsWith('T:')).length >= 2 && s.seen.filter(x => x.startsWith('R:')).length >= 2,
      done: {
        de: 'Die drei Zahlen haben feste Rollen:\n\n<ul><li>**R** ist die [[amplitude]]: So weit geht die Kurve über und unter die Mittellinie.</li><li>**M** ist die Mittellinie (grün gestrichelt): Um sie herum schwingt die Kurve.</li><li>**T** ist die [[periode]]: Nach dieser Zeit wiederholt sich die Kurve.</li></ul>',
        zh: '三个数各有固定的作用：\n\n<ul><li>**R** 是[[amplitude]]：曲线在中线上下最远到达的距离。</li><li>**M** 是中线（绿色虚线）：曲线绕着它上下摆动。</li><li>**T** 是[[periode]]：经过这段时间曲线就重复一次。</li></ul>',
        en: 'The three numbers have fixed roles:\n\n<ul><li>**R** is the [[amplitude]]: this far the curve goes above and below the midline.</li><li>**M** is the midline (green dashed): the curve swings around it.</li><li>**T** is the [[periode]]: after this time the curve repeats.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { R: 5, M: 7, T: 40, t: 80, hide: false, locked: [] },
      text: {
        de: 'Als Formel: **h(t) = M + R · sin(360° · t / T)**.\n\nDer Sinus selbst ist das kleinste Riesenrad: Radius 1, Achse auf Höhe 0, eine Runde = 360°. sin(α) ist die Höhe eines Punktes, der sich auf dem Einheitskreis um den Winkel α gedreht hat. Jede gleichmäßige Drehbewegung, von der Seite betrachtet, ergibt eine solche [[sinusfunktion]] – beim Riesenrad ebenso wie bei einem Rad, das sich auf der Stelle dreht. Auch Ebbe und Flut verlaufen ungefähr so.',
        zh: '写成公式：**h(t) = M + R · sin(360° · t / T)**。\n\n正弦本身就是最小的摩天轮：半径 1，轴在高度 0，一圈 = 360°。sin(α) 就是单位圆上一个点转过角 α 后的高度。任何匀速转动从侧面看，都给出这样一个[[sinusfunktion]]——摩天轮是这样，在原地转动的轮子也是这样。潮汐的涨落也大致如此。',
        en: 'As a formula: **h(t) = M + R · sin(360° · t / T)**.\n\nThe sine itself is the smallest Ferris wheel: radius 1, hub at height 0, one turn = 360°. sin(α) is the height of a point that has turned by the angle α on the unit circle. Any uniform rotation, seen from the side, gives such a [[sinusfunktion]] – a Ferris wheel just like a wheel turning on the spot. The tides also follow roughly this pattern.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Riesenrad hat die Achse in 12 m Höhe und den Radius 10 m. Wie hoch ist eine Gondel an ihrem tiefsten Punkt?', zh: '一座摩天轮轴高 12 m，半径 10 m。吊舱在最低点时有多高？', en: 'A Ferris wheel has its hub 12 m high and a radius of 10 m. How high is a gondola at its lowest point?' },
          options: [{ de: '2 m', zh: '2 m', en: '2 m' }, { de: '10 m', zh: '10 m', en: '10 m' }, { de: '22 m', zh: '22 m', en: '22 m' }],
          answer: 0,
          explain: { de: 'Tiefster Punkt = M − R = 12 m − 10 m = 2 m (der höchste wäre M + R = 22 m).', zh: '最低点 = M − R = 12 m − 10 m = 2 m（最高点是 M + R = 22 m）。', en: 'Lowest point = M − R = 12 m − 10 m = 2 m (the highest would be M + R = 22 m).' }
        },
        {
          q: { de: 'h(t) = 6 + 5 · sin(360° · t / 40). Wie lange dauert eine Runde?', zh: 'h(t) = 6 + 5 · sin(360° · t / 40)。转一圈要多久？', en: 'h(t) = 6 + 5 · sin(360° · t / 40). How long does one turn take?' },
          options: [{ de: '5 s', zh: '5 s', en: '5 s' }, { de: '6 s', zh: '6 s', en: '6 s' }, { de: '40 s', zh: '40 s', en: '40 s' }],
          answer: 2,
          explain: { de: 'Nach t = 40 s ist der Winkel 360° – eine ganze Runde. 5 ist der Radius, 6 die Achshöhe.', zh: 't = 40 s 时角度为 360°——正好一圈。5 是半径，6 是轴高。', en: 'At t = 40 s the angle is 360° – one full turn. 5 is the radius, 6 the hub height.' }
        },
        {
          q: { de: 'Wie hoch ist dieselbe Gondel (h(t) = 6 + 5 · sin(360° · t / 40)) nach 10 s?', zh: '同一个吊舱（h(t) = 6 + 5 · sin(360° · t / 40)）10 s 后有多高？', en: 'How high is the same gondola (h(t) = 6 + 5 · sin(360° · t / 40)) after 10 s?' },
          options: [{ de: '1 m', zh: '1 m', en: '1 m' }, { de: '6 m', zh: '6 m', en: '6 m' }, { de: '11 m', zh: '11 m', en: '11 m' }],
          answer: 2,
          explain: { de: '360° · 10 / 40 = 90°, sin 90° = 1: h = 6 + 5 = 11 m – nach einer Viertelrunde ganz oben.', zh: '360° × 10 / 40 = 90°，sin 90° = 1：h = 6 + 5 = 11 m——转了四分之一圈，到了最高点。', en: '360° · 10 / 40 = 90°, sin 90° = 1: h = 6 + 5 = 11 m – at the top after a quarter turn.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { R: 5, M: 7, T: 40, t: 120, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine gleichmäßige Drehung, von der Seite gesehen, ergibt eine [[sinusfunktion]].</li><li>h(t) = M + R · sin(360° · t / T)</li><li>R: [[amplitude]], M: Mittellinie, T: [[periode]].</li><li>Höchster Wert M + R, tiefster M − R.</li></ul>',
        zh: '**小结**\n\n<ul><li>匀速转动从侧面看，得到[[sinusfunktion]]。</li><li>h(t) = M + R · sin(360° · t / T)</li><li>R：[[amplitude]]，M：中线，T：[[periode]]。</li><li>最大值 M + R，最小值 M − R。</li></ul>',
        en: '**Summary**\n\n<ul><li>An even rotation, seen from the side, gives a [[sinusfunktion]].</li><li>h(t) = M + R · sin(360° · t / T)</li><li>R: [[amplitude]], M: midline, T: [[periode]].</li><li>Highest value M + R, lowest M − R.</li></ul>'
      }
    }
  ]
});
