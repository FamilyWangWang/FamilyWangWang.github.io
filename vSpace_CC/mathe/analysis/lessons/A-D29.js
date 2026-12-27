/* A-D29 · Die Ableitung des Sinus am Rad / 轮子上的正弦导数 / The derivative of the sine on a wheel */
Lab.lesson({
  id: 'A-D29',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'sinus' }),
  steps: [
    {
      type: 'explain',
      sim: { w: 0, abl: false, reset: true, locked: ['abl'] },
      text: {
        de: 'Ein Rad mit dem Radius 1 dreht sich gegen den Uhrzeigersinn. Der rote Punkt startet rechts. Seine Höhe über der Achse ist **sin t**, wenn t der Drehwinkel ist.\n\nWir messen den Winkel im **Bogenmaß**: t ist die Länge des Weges, den der Punkt auf dem Rand zurückgelegt hat. Eine ganze Umdrehung sind 2π ≈ 6,28.\n\nDer blaue Pfeil zeigt, wohin sich der Punkt gerade bewegt. Drehe das Rad und beobachte ihn.',
        zh: '一个半径为 1 的轮子逆时针转动。红点从右边出发。如果 t 是转过的角，它在轴上方的高度就是 **sin t**。\n\n角用**弧度**来量：t 等于红点沿轮边走过的路程。转一整圈是 2π ≈ 6.28。\n\n蓝色箭头表示红点此刻朝哪里运动。转动轮子，观察箭头。',
        en: 'A wheel with radius 1 turns anticlockwise. The red point starts on the right. Its height above the axle is **sin t**, where t is the angle turned.\n\nWe measure the angle in **radians**: t is the length of the path the point has covered along the rim. One full turn is 2π ≈ 6.28.\n\nThe blue arrow shows where the point is moving right now. Turn the wheel and watch it.'
      }
    },
    {
      type: 'predict',
      sim: { w: 0, abl: false, hide: true, locked: ['w', 'abl'] },
      text: {
        de: 'An welcher Stelle nimmt die Höhe des Punktes am schnellsten zu?',
        zh: '在哪个位置，红点的高度增加得最快？',
        en: 'At which place does the height of the point increase fastest?'
      },
      options: [
        { de: 'ganz rechts, bei 0°', zh: '最右边，0° 处', en: 'on the far right, at 0°' },
        { de: 'auf halbem Weg nach oben, bei 45°', zh: '上升到一半，45° 处', en: 'halfway up, at 45°' },
        { de: 'ganz oben, bei 90°', zh: '最高处，90° 处', en: 'at the very top, at 90°' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { w: 0, abl: true, locked: ['abl'] },
      text: {
        de: 'Der grüne Pfeil ist der senkrechte Anteil: So schnell steigt der Punkt. Drehe langsam von 0° bis 90° und lies ihn auch bei 60° ab.',
        zh: '绿色箭头是竖直分量，表示红点上升得多快。慢慢从 0° 转到 90°，并在 60° 处读数。',
        en: 'The green arrow is the vertical part: that is how fast the point rises. Turn slowly from 0° to 90° and also read it at 60°.'
      },
      goal: s => ['w:0:1', 'w:60:1', 'w:90:1'].every(k => s.seen.includes(k)),
      done: {
        de: 'Bei 0° zeigt der Pfeil genau nach oben: Anteil 1. Bei 60° ist er noch 0,5, bei 90° bewegt sich der Punkt nur noch waagerecht: Anteil 0.\n\nDiese Zahlen kennst du: 1, 0,5, 0 sind cos 0°, cos 60° und cos 90°.',
        zh: '0° 处箭头正好朝上：分量是 1。60° 处还有 0.5，90° 处红点只做水平运动：分量是 0。\n\n这些数你认识：1、0.5、0 就是 cos 0°、cos 60° 和 cos 90°。',
        en: 'At 0° the arrow points straight up: the part is 1. At 60° it is still 0.5, at 90° the point only moves horizontally: the part is 0.\n\nYou know these numbers: 1, 0.5, 0 are cos 0°, cos 60° and cos 90°.'
      }
    },
    {
      type: 'explain',
      sim: { w: 60, abl: true, locked: ['abl'] },
      text: {
        de: 'Warum gerade der Kosinus? Wächst t um ein kleines Stück h, läuft der Punkt den Weg h auf dem Rand. Der Pfeil hat deshalb die Länge 1 (Weg geteilt durch h) und steht senkrecht auf der Speiche.\n\nDie Speiche ist um t gegen die Waagerechte gedreht, also ist der Pfeil um t gegen die Senkrechte gedreht. Sein senkrechter Anteil ist cos t:\n\n<span class="formula">(sin t)′ = cos t</span>',
        zh: '为什么恰好是余弦？t 增加一小段 h 时，红点沿轮边走过的路程就是 h。所以箭头的长度是 1（路程除以 h），并且与辐条垂直。\n\n辐条与水平方向的夹角是 t，所以箭头与竖直方向的夹角也是 t。它的竖直分量就是 cos t：\n\n<span class="formula">(sin t)′ = cos t</span>',
        en: 'Why the cosine? If t grows by a small amount h, the point covers the distance h along the rim. So the arrow has length 1 (distance divided by h) and is perpendicular to the spoke.\n\nThe spoke is turned by t from the horizontal, so the arrow is turned by t from the vertical. Its vertical part is cos t:\n\n<span class="formula">(sin t)′ = cos t</span>'
      }
    },
    {
      type: 'predict',
      sim: { w: 150, abl: false, hide: true, locked: ['w', 'abl'] },
      text: {
        de: 'Das Rad steht bei 150°, der Punkt ist links oben. Welches Vorzeichen hat die Ableitung des Sinus dort?',
        zh: '轮子转到 150°，红点在左上方。正弦的导数在那里是什么符号？',
        en: 'The wheel stands at 150°, the point is at the upper left. What sign does the derivative of the sine have there?'
      },
      options: [
        { de: 'positiv, denn der Punkt ist oberhalb der Achse', zh: '正的，因为红点在轴的上方', en: 'positive, because the point is above the axle' },
        { de: 'negativ, denn der Punkt sinkt', zh: '负的，因为红点在下降', en: 'negative, because the point is sinking' },
        { de: 'null', zh: '零', en: 'zero' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { w: 90, abl: true, locked: ['abl'] },
      text: {
        de: 'Drehe weiter bis 360°. Schau dir 150°, 180° und 270° genau an.',
        zh: '继续转到 360°。仔细看 150°、180° 和 270°。',
        en: 'Keep turning to 360°. Look closely at 150°, 180° and 270°.'
      },
      goal: s => ['w:150:1', 'w:180:1', 'w:270:1', 'w:360:1'].every(k => s.seen.includes(k)),
      done: {
        de: '150°: Höhe 0,5, aber senkrechter Anteil −0,866. 180°: Der Punkt sinkt am schnellsten, −1. 270°: tiefster Punkt, Anteil 0.\n\nDer grüne Graph ist der Kosinus: Er läuft dem Sinus um eine Viertelumdrehung voraus.',
        zh: '150°：高度 0.5，但竖直分量是 −0.866。180°：红点下降得最快，−1。270°：最低点，分量为 0。\n\n绿色图像就是余弦：它比正弦超前四分之一圈。',
        en: '150°: height 0.5, but vertical part −0.866. 180°: the point sinks fastest, −1. 270°: lowest point, part 0.\n\nThe green graph is the cosine: it is a quarter turn ahead of the sine.'
      }
    },
    {
      type: 'explain',
      sim: { w: 30, abl: true, locked: ['abl'] },
      text: {
        de: 'Der waagerechte Anteil des Pfeils ist −sin t, er zeigt in der oberen Hälfte nach links. Er gehört zur waagerechten Lage cos t. So geht es immer im Kreis:\n\n<span class="formula">sin → cos → −sin → −cos → sin</span>\n\nDas gilt nur im Bogenmaß. Misst man in Grad, legt der Punkt pro Grad nur π/180 ≈ 0,0175 zurück, und dieser Faktor stünde in jeder Ableitung.',
        zh: '箭头的水平分量是 −sin t，在上半圈它指向左边。它对应水平位置 cos t 的变化。求导就这样循环下去：\n\n<span class="formula">sin → cos → −sin → −cos → sin</span>\n\n这只在弧度制下成立。如果用度来量，红点每转 1 度只走 π/180 ≈ 0.0175，每次求导都要多出这个因子。',
        en: 'The horizontal part of the arrow is −sin t; in the upper half it points to the left. It belongs to the horizontal position cos t. So it always goes round in a circle:\n\n<span class="formula">sin → cos → −sin → −cos → sin</span>\n\nThis holds only in radians. If you measure in degrees, the point covers only π/180 ≈ 0.0175 per degree, and this factor would appear in every derivative.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Steigung hat der Graph von sin x im Ursprung (x im Bogenmaß)?',
            zh: 'sin x 的图像在原点处的斜率是多少（x 用弧度）？',
            en: 'What is the slope of the graph of sin x at the origin (x in radians)?'
          },
          options: [{ de: '0', zh: '0', en: '0' }, { de: '1', zh: '1', en: '1' }, { de: 'π', zh: 'π', en: 'π' }],
          answer: 1,
          explain: {
            de: '(sin x)′ = cos x und cos 0 = 1. Der Graph startet mit 45° (bei gleichen Einheiten auf beiden Achsen).',
            zh: '(sin x)′ = cos x，cos 0 = 1。如果两轴单位相同，图像以 45° 出发。',
            en: '(sin x)′ = cos x and cos 0 = 1. The graph starts at 45° (with equal units on both axes).'
          }
        },
        {
          q: { de: 'Was ist die Ableitung von f(x) = cos x?', zh: 'f(x) = cos x 的导数是什么？', en: 'What is the derivative of f(x) = cos x?' },
          options: [{ de: 'sin x', zh: 'sin x', en: 'sin x' }, { de: '−cos x', zh: '−cos x', en: '−cos x' }, { de: '−sin x', zh: '−sin x', en: '−sin x' }],
          answer: 2,
          explain: {
            de: 'Gleich nach x = 0 wird cos x kleiner, die Ableitung muss dort also negativ sein: −sin x.',
            zh: '刚过 x = 0，cos x 就变小，所以那里导数必须是负的：−sin x。',
            en: 'Just after x = 0, cos x gets smaller, so the derivative must be negative there: −sin x.'
          }
        },
        {
          q: { de: 'Leite f(t) = 3 · sin(2t) ab.', zh: '求 f(t) = 3 · sin(2t) 的导数。', en: 'Differentiate f(t) = 3 · sin(2t).' },
          options: [
            { de: '6 · cos(2t)', zh: '6 · cos(2t)', en: '6 · cos(2t)' },
            { de: '3 · cos(2t)', zh: '3 · cos(2t)', en: '3 · cos(2t)' },
            { de: '6 · cos t', zh: '6 · cos t', en: '6 · cos t' }
          ],
          answer: 0,
          explain: {
            de: 'Kettenregel: innere Ableitung 2, der Faktor 3 bleibt: 3 · 2 · cos(2t).',
            zh: '链式法则：内层导数是 2，系数 3 保留：3 · 2 · cos(2t)。',
            en: 'Chain rule: inner derivative 2, the factor 3 stays: 3 · 2 · cos(2t).'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { w: 45, abl: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>sin t ist die Höhe eines Punktes auf dem Einheitskreis.</li><li>Seine Steiggeschwindigkeit ist der senkrechte Anteil des Pfeils: (sin t)′ = cos t.</li><li>Weiter geht es mit (cos t)′ = −sin t.</li><li>Das gilt im Bogenmaß.</li></ul>',
        zh: '**小结**\n\n<ul><li>sin t 是单位圆上一点的高度。</li><li>它上升的速度就是箭头的竖直分量：(sin t)′ = cos t。</li><li>接下来 (cos t)′ = −sin t。</li><li>这些公式在弧度制下成立。</li></ul>',
        en: '**Summary**\n\n<ul><li>sin t is the height of a point on the unit circle.</li><li>Its rate of climb is the vertical part of the arrow: (sin t)′ = cos t.</li><li>It continues with (cos t)′ = −sin t.</li><li>This holds in radians.</li></ul>'
      }
    }
  ]
});
