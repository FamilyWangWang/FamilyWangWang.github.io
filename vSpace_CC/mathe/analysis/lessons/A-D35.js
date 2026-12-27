/* A-D35 · Mittelwert: Sand glatt streichen / 平均值：把沙子抹平 / Mean value: levelling sand */
Lab.lesson({
  id: 'A-D35',
  requires: [{ src: 'sims/integral3d.js', module: true }],
  sim: () => Sims.integral3d({ mode: 'mittel' }),
  steps: [
    {
      type: 'explain',
      sim: { m: 4, glatt: false, hide: true, reset: true, locked: ['m', 'glatt'] },
      text: {
        de: 'In einer flachen Glaskiste, 6 dm lang, liegt Sand. Seine Oberfläche folgt dem Graphen von\n\n<span class="formula">f(x) = (x² − 6x + 12) / 3</span>\n\nAn den Enden ist der Sand 4 dm hoch, in der Mitte nur 1 dm. Gleich streichen wir ihn glatt. Kein Sand geht verloren, und die Kiste ist überall gleich tief. Drehe die Kiste und sieh sie dir an.',
        zh: '一个扁平的玻璃箱，长 6 dm，里面装着沙子。沙面的形状是下面函数的图像：\n\n<span class="formula">f(x) = (x² − 6x + 12) / 3</span>\n\n两端沙高 4 dm，中间只有 1 dm。等一下我们把它抹平。沙子不会减少，箱子的前后厚度处处相同。转动箱子看一看。',
        en: 'In a flat glass box, 6 dm long, there is sand. Its surface follows the graph of\n\n<span class="formula">f(x) = (x² − 6x + 12) / 3</span>\n\nAt the ends the sand is 4 dm high, in the middle only 1 dm. Soon we will level it. No sand is lost, and the box is equally deep everywhere. Turn the box and look at it.'
      }
    },
    {
      type: 'predict',
      sim: { m: 4, glatt: false, hide: true, locked: ['m', 'glatt'] },
      text: {
        de: 'Wie hoch steht der Sand, wenn er glatt gestrichen ist? Höchste Stelle 4 dm, tiefste Stelle 1 dm.',
        zh: '抹平以后，沙子有多高？最高处 4 dm，最低处 1 dm。',
        en: 'How high does the sand stand when it has been levelled? Highest place 4 dm, lowest place 1 dm.'
      },
      options: [
        { de: 'genau 2,5 dm, in der Mitte zwischen 1 und 4', zh: '正好 2.5 dm，1 和 4 的正中间', en: 'exactly 2.5 dm, halfway between 1 and 4' },
        { de: 'unter 2,5 dm', zh: '低于 2.5 dm', en: 'below 2.5 dm' },
        { de: 'über 2,5 dm', zh: '高于 2.5 dm', en: 'above 2.5 dm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 3, glatt: false, locked: ['glatt'] },
      text: {
        de: 'Das violette Brett zeigt eine Höhe m. Der Sand darüber (rot) soll genau in die Lücken darunter (blau) passen. Finde dieses m.',
        zh: '紫色木板标出高度 m。木板以上的沙（红色）要正好填满以下的缺口（蓝色）。找出这个 m。',
        en: 'The purple board marks a height m. The sand above it (red) is to fit exactly into the gaps below it (blue). Find this m.'
      },
      goal: s => s.m === 2 && s.seen.includes('m:2'),
      done: {
        de: 'Bei **m = 2 dm** sind Berge und Lücken gleich groß, je 2,31 dm².\n\nBei 2,5 dm wäre zu wenig Sand da: nur 1,24 dm² oben, aber 4,24 dm² Lücken. Der breite Bereich mit niedrigem Sand zählt mehr als die schmalen Enden.',
        zh: '**m = 2 dm** 时，凸起和缺口一样大，都是 2.31 dm²。\n\n取 2.5 dm 时沙子不够：上面只有 1.24 dm²，缺口却有 4.24 dm²。沙面低的部分很宽，比窄窄的两端影响更大。',
        en: 'At **m = 2 dm** hills and gaps are equally large, 2.31 dm² each.\n\nAt 2.5 dm there would be too little sand: only 1.24 dm² above, but 4.24 dm² of gaps. The wide region with low sand counts more than the narrow ends.'
      }
    },
    {
      type: 'explain',
      sim: { m: 2, glatt: true, locked: ['m', 'glatt'] },
      text: {
        de: 'Beim Glattstreichen bleibt die Querschnittsfläche gleich. Vorher war sie das [[integral]] von f, hier 12 dm². Nachher ist sie ein Rechteck: Länge 6 mal Höhe m. Also m = 12 / 6 = 2.\n\nDas ist der [[mittelwert_f|Mittelwert]] der Funktion auf dem Intervall von a bis b:\n\n<span class="formula">m = 1/(b − a) · ∫ f(x) dx</span>',
        zh: '抹平时截面积不变。之前它是 f 的[[integral]]，这里是 12 dm²。之后它是一个长方形：长 6 乘以高 m。所以 m = 12 / 6 = 2。\n\n这就是函数在 a 到 b 区间上的[[mittelwert_f|平均值]]：\n\n<span class="formula">m = 1/(b − a) · ∫ f(x) dx</span>',
        en: 'Levelling does not change the area of the cross-section. Before, it was the [[integral]] of f, here 12 dm². Afterwards it is a rectangle: length 6 times height m. So m = 12 / 6 = 2.\n\nThis is the [[mittelwert_f|mean value]] of the function on the interval from a to b:\n\n<span class="formula">m = 1/(b − a) · ∫ f(x) dx</span>'
      }
    },
    {
      type: 'predict',
      sim: { m: 4, glatt: false, hide: true, locked: ['m', 'glatt'] },
      text: {
        de: 'Zurück zum ursprünglichen Sand (4 dm an den Enden, 1 dm in der Mitte). An wie vielen Stellen x war er genau 2 dm hoch, also so hoch wie der Mittelwert?',
        zh: '回到原来的沙子（两端 4 dm，中间 1 dm）。有几个位置 x 的沙高正好是 2 dm，也就是等于平均值？',
        en: 'Back to the original sand (4 dm at the ends, 1 dm in the middle). At how many places x was it exactly 2 dm high, that is as high as the mean value?'
      },
      options: [
        { de: 'an keiner', zh: '一个也没有', en: 'none' },
        { de: 'an einer, genau in der Mitte', zh: '一个，正中间', en: 'one, exactly in the middle' },
        { de: 'an zwei', zh: '两个', en: 'two' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { m: 2, glatt: false, locked: ['m'] },
      text: {
        de: 'Streiche den Sand glatt und vergleiche im Diagramm die gestrichelte alte Oberfläche mit der neuen.',
        zh: '把沙子抹平，并在图中比较虚线表示的旧沙面和新沙面。',
        en: 'Level the sand and compare the dashed old surface with the new one in the chart.'
      },
      goal: s => s.seen.includes('glatt'),
      done: {
        de: 'Die alte Linie schneidet die Höhe 2 zweimal, etwa bei x = 1,27 und x = 4,73.\n\nBei einem Graphen ohne Sprung kommt der Mittelwert immer mindestens einmal als Funktionswert vor: Er kann nicht überall darüber und nicht überall darunter liegen.',
        zh: '旧的曲线两次穿过高度 2，大约在 x = 1.27 和 x = 4.73。\n\n对没有跳跃的图像，平均值总会作为函数值至少出现一次：图像不可能处处高于它，也不可能处处低于它。',
        en: 'The old line crosses the height 2 twice, at about x = 1.27 and x = 4.73.\n\nFor a graph without a jump the mean value always occurs at least once as a value of the function: it cannot be above it everywhere, nor below it everywhere.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Das Integral von f von x = 2 bis x = 10 ist 40. Wie groß ist der Mittelwert von f auf diesem Intervall?',
            zh: 'f 从 x = 2 到 x = 10 的积分是 40。f 在这个区间上的平均值是多少？',
            en: 'The integral of f from x = 2 to x = 10 is 40. What is the mean value of f on this interval?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }, { de: '20', zh: '20', en: '20' }],
          answer: 0,
          explain: { de: 'Die Länge ist 10 − 2 = 8, und 40 / 8 = 5.', zh: '长度是 10 − 2 = 8，40 / 8 = 5。', en: 'The length is 10 − 2 = 8, and 40 / 8 = 5.' }
        },
        {
          q: {
            de: 'Wie groß ist der Mittelwert von f(x) = x auf dem Intervall von 0 bis 6?',
            zh: 'f(x) = x 在 0 到 6 上的平均值是多少？',
            en: 'What is the mean value of f(x) = x on the interval from 0 to 6?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }],
          answer: 2,
          explain: {
            de: 'Fläche des Dreiecks 18, geteilt durch 6 ergibt 3. Bei einer Geraden ist es die Mitte zwischen den Werten an den beiden Enden.',
            zh: '三角形面积是 18，除以 6 得 3。对直线来说，正是两端值的中间。',
            en: 'Area of the triangle 18, divided by 6 gives 3. For a straight line it is halfway between the values at the two ends.'
          }
        },
        {
          q: {
            de: 'Es ist 2 Stunden lang 10 °C warm, dann springt der Sensor um, und 6 Stunden lang sind es 18 °C. Wie hoch ist die mittlere Temperatur in diesen 8 Stunden?',
            zh: '前 2 小时温度是 10 °C，然后跳变，接下来 6 小时是 18 °C。这 8 小时的平均温度是多少？',
            en: 'For 2 hours it is 10 °C, then the reading jumps, and for 6 hours it is 18 °C. What is the mean temperature in these 8 hours?'
          },
          options: [{ de: '14 °C', zh: '14 °C', en: '14 °C' }, { de: '16 °C', zh: '16 °C', en: '16 °C' }, { de: '18 °C', zh: '18 °C', en: '18 °C' }],
          answer: 1,
          explain: {
            de: '(2 · 10 + 6 · 18) / 8 = 128 / 8 = 16. Die längere Zeit zählt mehr.',
            zh: '(2 · 10 + 6 · 18) / 8 = 128 / 8 = 16。时间长的部分影响更大。',
            en: '(2 · 10 + 6 · 18) / 8 = 128 / 8 = 16. The longer time counts more.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { m: 2, glatt: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Der Mittelwert ist die Höhe des Rechtecks mit derselben Fläche und derselben Breite.</li><li>m = 1/(b − a) · ∫ f(x) dx.</li><li>Über m liegt so viel Fläche wie in den Lücken darunter.</li><li>Er ist meist nicht die Mitte zwischen größtem und kleinstem Wert.</li></ul>',
        zh: '**小结**\n\n<ul><li>平均值就是面积相同、宽度相同的长方形的高。</li><li>m = 1/(b − a) · ∫ f(x) dx。</li><li>m 以上的面积等于 m 以下缺口的面积。</li><li>它通常不是最大值与最小值的正中间。</li></ul>',
        en: '**Summary**\n\n<ul><li>The mean value is the height of the rectangle with the same area and the same width.</li><li>m = 1/(b − a) · ∫ f(x) dx.</li><li>There is as much area above m as in the gaps below it.</li><li>It is usually not halfway between the largest and the smallest value.</li></ul>'
      }
    }
  ]
});
