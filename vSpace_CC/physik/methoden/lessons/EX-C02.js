/* EX-C02 · Aus der Kurve eine Gerade machen / 把曲线变成直线 / Turning a curve into a straight line */
Lab.lesson({
  id: 'EX-C02',
  requires: [{ src: 'sims/gerade3d.js', module: true }],
  sim: () => Sims.gerade3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fall', p: 1, hide: true, reset: true, locked: ['p'] },
      text: {
        de: 'Eine Kugel fällt. Gemessen wurde, wie weit sie nach 0,1 s, 0,2 s … 0,6 s gefallen ist. Im Diagramm liegen die Punkte auf einer **Kurve**.\n\nAber welche Kurve ist es? Vielleicht s ~ t², vielleicht s ~ t³? Mit bloßem Auge kann man das kaum unterscheiden. Eine Gerade dagegen erkennt jeder.',
        zh: '一个小球下落。测量了它在 0.1 s、0.2 s……0.6 s 后落下多远。图中的点落在一条**曲线**上。\n\n但这是哪种曲线？也许 s ~ t²，也许 s ~ t³？肉眼很难分辨。而是不是直线，谁都看得出来。',
        en: 'A ball falls. It was measured how far it has fallen after 0.1 s, 0.2 s … 0.6 s. In the diagram the points lie on a **curve**.\n\nBut which curve is it? Perhaps s ~ t², perhaps s ~ t³? With the naked eye this can hardly be told apart. A straight line, however, everyone recognises.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fall', p: 1, hide: true, locked: ['p'] },
      text: {
        de: 'Vermutung: Der Weg wächst mit dem **Quadrat** der Zeit. Was muss man auf der waagerechten Achse auftragen, damit die Punkte dann auf einer Geraden liegen?',
        zh: '猜想：路程与时间的**平方**成正比。横轴上应该放什么，各点才会落在一条直线上？',
        en: 'Guess: the distance grows with the **square** of the time. What must be put on the horizontal axis so that the points then lie on a straight line?'
      },
      options: [
        { de: 't², also 0,01 · 0,04 · 0,09 …', zh: 't²，即 0.01、0.04、0.09……', en: 't², so 0.01 · 0.04 · 0.09 …' },
        { de: '√t, also die Wurzel der Zeit', zh: '√t，即时间的平方根', en: '√t, so the root of the time' },
        { de: '2 · t, also die doppelte Zeit', zh: '2 · t，即时间的两倍', en: '2 · t, so twice the time' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'fall', p: 1, reset: true },
      text: {
        de: 'Probiere **x²** und **x³** aus. Bei welcher Achse liegen die Punkte auf einer Geraden durch den Ursprung?',
        zh: '试试 **x²** 和 **x³**。用哪种横轴时，各点落在过原点的直线上？',
        en: 'Try out **x²** and **x³**. With which axis do the points lie on a straight line through the origin?'
      },
      goal: s => s.seen.includes('fall:2') && s.seen.includes('fall:3'),
      done: {
        de: 'Bei t² liegen sie im Mittel nur 0,1 % neben der Geraden, bei t³ sind es 4,8 %. Also gilt **s ~ t²**. Diesen Trick nennt man **Linearisieren**.',
        zh: '用 t² 时，各点平均只偏离直线 0.1 %；用 t³ 时是 4.8 %。所以 **s ~ t²**。这个办法叫**线性化**。',
        en: 'With t² they are on average only 0.1 % off the line, with t³ it is 4.8 %. So **s ~ t²** holds. This trick is called **linearising**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fall', p: 2, locked: ['p'] },
      text: {
        de: 'Die Gerade schenkt uns noch etwas: ihre **Steigung**. Hier sind es 4,89 m/s².\n\nFür den [[freier_fall|freien Fall]] gilt s = ½ · g · t². Die Steigung ist also ½ · g. Daraus folgt g = 2 · 4,89 m/s² ≈ **9,8 m/s²**. In dieses Ergebnis sind alle sechs Messungen eingegangen.',
        zh: '直线还送给我们一样东西：**斜率**。这里是 4.89 m/s²。\n\n[[freier_fall|自由落体]]满足 s = ½ · g · t²，所以斜率就是 ½ · g。由此得 g = 2 × 4.89 m/s² ≈ **9.8 m/s²**。六次测量全都用上了。',
        en: 'The straight line gives us something else: its **slope**. Here it is 4.89 m/s².\n\nFor [[freier_fall|free fall]] s = ½ · g · t² holds. So the slope is ½ · g. From this follows g = 2 · 4.89 m/s² ≈ **9.8 m/s²**. All six measurements have gone into this result.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pendel', p: 1, hide: true, reset: true, locked: ['p'] },
      text: {
        de: 'Ein Pendel von 0,25 m braucht 1,01 s für eine Schwingung, eines von 1 m braucht 2,02 s. Vierfache Länge, doppelte Zeit. Welche Achse macht daraus eine Gerade?',
        zh: '0.25 m 长的摆摆动一次要 1.01 s，1 m 长的要 2.02 s。长度四倍，时间两倍。哪种横轴能把它变成直线？',
        en: 'A pendulum of 0.25 m needs 1.01 s for one swing, one of 1 m needs 2.02 s. Four times the length, twice the time. Which axis makes a straight line of this?'
      },
      options: [{ de: 'l²', zh: 'l²', en: 'l²' }, { de: '√l', zh: '√l', en: '√l' }, { de: '1 : l', zh: '1 : l', en: '1 : l' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pendel', p: 1, reset: true },
      text: {
        de: 'Prüfe deine Vorhersage. Finde die Achse, bei der die Punkte am besten auf einer Geraden liegen.',
        zh: '检验你的预测。找出让各点最接近直线的横轴。',
        en: 'Test your prediction. Find the axis with which the points lie best on a straight line.'
      },
      goal: s => s.seen.includes('pendel:0.5') && s.p === 0.5,
      done: {
        de: 'Mit √l sind es nur noch 0,2 %. Also gilt T ~ √l, mit der Steigung 2,00. Schau noch einmal auf x: Dort sieht die Kurve fast gerade aus, die Gerade ginge aber nicht durch den Ursprung. Ein Pendel ohne Länge hätte dann eine Schwingungszeit von 0,68 s. Das ergibt keinen Sinn.',
        zh: '用 √l 时只有 0.2 %。所以 T ~ √l，斜率为 2.00。再看看 x：那里的曲线几乎是直的，但直线不过原点。那样的话，长度为零的摆也要摆 0.68 s，这说不通。',
        en: 'With √l it is only 0.2 %. So T ~ √l holds, with the slope 2.00. Look at x once more: there the curve looks almost straight, but the line would not pass through the origin. A pendulum without length would then have a period of 0.68 s. That makes no sense.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'druck', p: 1, reset: true },
      text: {
        de: 'Luft wird in einer Spritze zusammengedrückt: 60 mL bei 34 kPa, 10 mL bei 202 kPa. Der Druck **steigt**, wenn das Volumen **sinkt**. Finde die Achse für eine Gerade.',
        zh: '注射器里的空气被压缩：60 mL 时 34 kPa，10 mL 时 202 kPa。体积**变小**，压强**变大**。找出能得到直线的横轴。',
        en: 'Air is compressed in a syringe: 60 mL at 34 kPa, 10 mL at 202 kPa. The pressure **rises** when the volume **falls**. Find the axis for a straight line.'
      },
      goal: s => s.seen.includes('druck:-1') && s.p === -1,
      done: {
        de: 'p ~ 1 : V, die beiden sind antiproportional. Die Steigung ist etwa 2008 kPa · mL. Genau so groß ist auch das Produkt p · V, und zwar bei jeder Messung ungefähr.',
        zh: 'p ~ 1 : V，两者成反比。斜率约为 2008 kPa · mL，每次测量的乘积 p · V 也大约是这么多。',
        en: 'p ~ 1 : V, the two are inversely proportional. The slope is about 2008 kPa · mL. The product p · V is just as large, roughly so for every measurement.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'druck', p: -1, locked: ['p'] },
      text: {
        de: 'So gehst du bei eigenen Versuchen vor:\n\n1. Überlege: Was geschieht, wenn ich eine Größe **verdopple**?\n2. Trage die vermutete Potenz auf der Achse auf.\n3. Liegen die Punkte auf einer Geraden durch den Ursprung? Dann passt die Vermutung zu den Daten.\n4. Lies die Steigung ab und denke an ihre Einheit.',
        zh: '自己做实验时可以这样做：\n\n1. 想一想：一个量**加倍**时会怎样？\n2. 把猜想的幂放到横轴上。\n3. 各点落在过原点的直线上吗？那么猜想与数据相符。\n4. 读出斜率，别忘了单位。',
        en: 'This is how to proceed with your own experiments:\n\n1. Think: what happens when I **double** one quantity?\n2. Put the suspected power on the axis.\n3. Do the points lie on a straight line through the origin? Then the guess fits the data.\n4. Read off the slope and think of its unit.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Doppelte Zeit, vierfacher Weg. Welche Auftragung gibt eine Gerade?',
            zh: '时间加倍，路程变四倍。怎样作图会得到直线？',
            en: 'Twice the time, four times the distance. Which plot gives a straight line?'
          },
          options: [
            { de: 's gegen t', zh: 's 对 t', en: 's against t' },
            { de: 's gegen t²', zh: 's 对 t²', en: 's against t²' },
            { de: 's gegen 1 : t', zh: 's 对 1 : t', en: 's against 1 : t' }
          ],
          answer: 1,
          explain: { de: '2² = 4', zh: '2² = 4', en: '2² = 4' }
        },
        {
          q: { de: 'Warum ist eine Gerade so nützlich?', zh: '直线为什么这么有用？', en: 'Why is a straight line so useful?' },
          options: [
            { de: 'Man erkennt Abweichungen gut und kann die Steigung ablesen.', zh: '容易看出偏差，还能读出斜率。', en: 'Deviations are easy to see and the slope can be read off.' },
            { de: 'Dann braucht man nur noch zwei Messungen.', zh: '这样就只需要测两次。', en: 'Then only two measurements are needed.' },
            { de: 'Dann sind alle Messungen fehlerfrei.', zh: '这样所有测量就没有误差了。', en: 'Then all measurements are free of error.' }
          ],
          answer: 0,
          explain: { de: 'Mit nur zwei Punkten sähe man keine Krümmung.', zh: '只有两个点就看不出弯曲。', en: 'With only two points no bend could be seen.' }
        },
        {
          q: {
            de: 'Trägt man s gegen t² auf, ist die Steigung 0,80 m/s². Es gilt s = ½ · a · t². Wie groß ist die Beschleunigung a?',
            zh: '以 s 对 t² 作图，斜率是 0.80 m/s²。已知 s = ½ · a · t²，加速度 a 是多少？',
            en: 'If s is plotted against t², the slope is 0.80 m/s². s = ½ · a · t² holds. How large is the acceleration a?'
          },
          options: [
            { de: '0,40 m/s²', zh: '0.40 m/s²', en: '0.40 m/s²' },
            { de: '0,80 m/s²', zh: '0.80 m/s²', en: '0.80 m/s²' },
            { de: '1,60 m/s²', zh: '1.60 m/s²', en: '1.60 m/s²' }
          ],
          answer: 2,
          explain: { de: 'Die Steigung ist ½ · a, also ist a doppelt so groß.', zh: '斜率是 ½ · a，所以 a 是它的两倍。', en: 'The slope is ½ · a, so a is twice as large.' }
        }
      ]
    }
  ]
});
