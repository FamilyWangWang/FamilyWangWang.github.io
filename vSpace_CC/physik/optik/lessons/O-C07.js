/* O-C07 · Zucker messen mit einem Lichtring / 用光环测含糖量 / Measuring sugar with a ring of light */
Lab.lesson({
  id: 'O-C07',
  requires: [{ src: 'sims/brechzahl3d.js', module: true }],
  sim: () => Sims.brechzahl3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { h: 10, c: 0, x: false, plot: 'h', reset: true, locked: ['h', 'c'] },
      text: {
        de: 'Unter einer flachen Schale leuchtet ein Laser auf nasses, weißes Papier. Von diesem Fleck geht Licht in **alle Richtungen** durch das Wasser nach oben.\n\nAuf dem Papier siehst du etwas Seltsames: Um den Fleck ist es dunkel, weiter außen hell. Die Grenze ist ein scharfer **Kreis**.',
        zh: '一束激光从下面照到浅盘底部湿的白纸上。光从这个亮点向**各个方向**穿过水往上走。\n\n纸上出现了奇怪的现象：亮点周围是暗的，再往外却是亮的，分界线是一个清晰的**圆**。',
        en: 'Under a flat dish a laser shines on wet white paper. From this spot light goes up through the water in **all directions**.\n\nOn the paper you see something strange: around the spot it is dark, further out it is bright. The border is a sharp **circle**.'
      }
    },
    {
      type: 'predict',
      sim: { h: 10, c: 0, x: false, plot: 'h', hide: true, locked: ['h', 'c'] },
      text: {
        de: 'Woher kommt das Licht im hellen Bereich, weit weg vom Laserfleck?',
        zh: '离激光点很远的明亮区域，光是从哪来的？',
        en: 'Where does the light in the bright region, far away from the laser spot, come from?'
      },
      options: [
        { de: 'Es wurde an der Wasseroberfläche vollständig zurückgeworfen.', zh: '它在水面上被全部反射了回来。', en: 'It was thrown back completely at the water surface.' },
        { de: 'Das Wasser leuchtet dort selbst.', zh: '那里的水自己在发光。', en: 'The water itself glows there.' },
        { de: 'Der Laser strahlt auch zur Seite.', zh: '激光器也向侧面发光。', en: 'The laser also shines sideways.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { h: 10, c: 0, x: false, plot: 'h', locked: ['h', 'c'] },
      text: {
        de: 'Steil auftreffendes Licht verlässt das Wasser. Trifft es **flacher** als der Grenzwinkel auf die Oberfläche, wird es ganz zurückgeworfen: [[totalreflexion|Totalreflexion]]. Für Wasser ist der Grenzwinkel 48,6°, vom Lot aus gemessen.\n\nDieses Licht fällt erst in einigem Abstand wieder auf das Papier. Deshalb beginnt die Helligkeit an einem Kreis.',
        zh: '较陡地射向水面的光会离开水。如果光线与水面的夹角**更小**，超过临界角，就会被全部反射：[[totalreflexion|全反射]]。水的临界角是 48.6°（从法线量起）。\n\n这部分光要隔一段距离才落回纸上，所以明亮区从一个圆开始。',
        en: 'Light that hits steeply leaves the water. If it hits the surface at a **shallower** angle than the critical angle, it is thrown back completely: [[totalreflexion|total reflection]]. For water the critical angle is 48.6°, measured from the normal.\n\nThis light only falls on the paper again some distance away. That is why the brightness begins at a circle.'
      }
    },
    {
      type: 'task',
      sim: { h: 10, c: 0, x: false, plot: 'h', reset: true, locked: ['c'] },
      text: { de: 'Miss den dunklen Kreis bei **allen vier** Wasserhöhen.', zh: '在**四种**水深下都测出暗圆的直径。', en: 'Measure the dark circle at **all four** water heights.' },
      goal: s => [5, 10, 15, 20].every(h => s.seen.includes('h:' + h + ':0')),
      done: {
        de: 'Die Punkte liegen auf einer Geraden durch den Ursprung. Der Durchmesser ist immer das **4,54-Fache** der Wasserhöhe. Diese Zahl hängt nur noch von der Flüssigkeit ab.',
        zh: '各点落在一条过原点的直线上。直径总是水深的 **4.54 倍**。这个数只取决于液体。',
        en: 'The points lie on a straight line through the origin. The diameter is always **4.54 times** the water height. This number depends only on the liquid.'
      }
    },
    {
      type: 'predict',
      sim: { h: 10, c: 0, x: false, plot: 'h', hide: true, locked: ['h', 'c'] },
      text: {
        de: 'Zuckerwasser bricht das Licht **stärker** als Wasser. Der Grenzwinkel wird dadurch kleiner. Was geschieht bei gleicher Höhe mit dem dunklen Kreis?',
        zh: '糖水对光的折射比水**更强**，临界角因此变小。液层高度相同，暗圆会怎样？',
        en: 'Sugar water refracts light **more strongly** than water. This makes the critical angle smaller. What happens to the dark circle at the same height?'
      },
      options: [
        { de: 'Er wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { h: 10, c: 0, x: false, plot: 'n', reset: true, locked: ['h'] },
      text: {
        de: 'Stelle eine **Eichkurve** her: Miss bei 10 mm Höhe alle sechs Lösungen von 0 % bis 50 % Zucker.',
        zh: '做一条**校准曲线**：液高 10 mm，测量含糖 0 % 到 50 % 的全部六种溶液。',
        en: 'Make a **calibration curve**: at a height of 10 mm measure all six solutions from 0 % to 50 % sugar.'
      },
      goal: s => [0, 10, 20, 30, 40, 50].every(c => s.seen.includes('h:10:' + c)),
      done: {
        de: 'Aus dem Durchmesser lässt sich die **Brechzahl** n berechnen. Sie steigt von 1,333 auf 1,420. Die Kurve ist fast gerade, nach oben hin etwas steiler.',
        zh: '由直径可以算出**折射率** n。它从 1.333 升到 1.420。曲线几乎是直的，越往上略微变陡。',
        en: 'From the diameter the **refractive index** n can be worked out. It rises from 1.333 to 1.420. The curve is almost straight, a little steeper towards the top.'
      }
    },
    {
      type: 'task',
      sim: { h: 10, c: 0, x: true, plot: 'n', reset: true, locked: ['h'] },
      text: {
        de: 'Rechts steht ein **Sirup** mit unbekanntem Zuckergehalt, ebenfalls 10 mm hoch. Finde links die Lösung mit genau demselben Kreis.',
        zh: '右边是含糖量未知的**糖浆**，同样高 10 mm。在左边找出圆的大小完全相同的溶液。',
        en: 'On the right is a **syrup** of unknown sugar content, also 10 mm high. Find the solution on the left with exactly the same circle.'
      },
      goal: s => s.x && s.c === 40,
      done: {
        de: '40 % Zucker! So arbeiten auch Winzer und Imker: Ein **Refraktometer** braucht nur einen Tropfen und zeigt über die Brechung den Zuckergehalt an.',
        zh: '含糖 40 %！酿酒师和养蜂人也这样做：**折光仪**只需一滴，就能通过折射显示含糖量。',
        en: '40 % sugar! Winegrowers and beekeepers work like this too: a **refractometer** needs only one drop and shows the sugar content by refraction.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Bei 6 mm Wasserhöhe ist der dunkle Kreis 27 mm breit. Wie breit ist er bei 12 mm?',
            zh: '水深 6 mm 时，暗圆宽 27 mm。水深 12 mm 时多宽？',
            en: 'At a water height of 6 mm the dark circle is 27 mm wide. How wide is it at 12 mm?'
          },
          options: [{ de: '27 mm', zh: '27 mm', en: '27 mm' }, { de: '54 mm', zh: '54 mm', en: '54 mm' }, { de: '108 mm', zh: '108 mm', en: '108 mm' }],
          answer: 1,
          explain: { de: 'Doppelte Höhe, doppelter Durchmesser.', zh: '高度加倍，直径加倍。', en: 'Twice the height, twice the diameter.' }
        },
        {
          q: {
            de: 'Zwei klare Flüssigkeiten, gleiche Höhe. Bei A ist der Kreis kleiner. Welche bricht stärker?',
            zh: '两种透明液体，高度相同。A 的圆更小。哪种折射更强？',
            en: 'Two clear liquids, equal height. The circle is smaller for A. Which refracts more strongly?'
          },
          options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'beide gleich', zh: '一样强', en: 'both equally' }],
          answer: 0,
          explain: {
            de: 'Stärkere Brechung, kleinerer Grenzwinkel, kleinerer Kreis.',
            zh: '折射越强，临界角越小，圆也越小。',
            en: 'Stronger refraction, smaller critical angle, smaller circle.'
          }
        },
        {
          q: {
            de: 'Wozu misst man zuerst Lösungen mit bekanntem Zuckergehalt?',
            zh: '为什么要先测含糖量已知的溶液？',
            en: 'Why does one first measure solutions with a known sugar content?'
          },
          options: [
            { de: 'damit der Laser warm wird', zh: '为了让激光器预热', en: 'so that the laser warms up' },
            { de: 'damit das Papier nass bleibt', zh: '为了让纸保持湿润', en: 'so that the paper stays wet' },
            { de: 'damit man später vom Kreis auf den Zucker schließen kann', zh: '为了以后能由圆推出含糖量', en: 'so that later the sugar can be inferred from the circle' }
          ],
          answer: 2,
          explain: { de: 'Das ist die Eichkurve.', zh: '这就是校准曲线。', en: 'This is the calibration curve.' }
        }
      ]
    }
  ]
});
