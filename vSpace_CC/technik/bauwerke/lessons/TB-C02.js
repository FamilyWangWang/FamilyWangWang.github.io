/* TB-C02 · Die Hängebrücke: alles hängt am Seil / 悬索桥：全靠一根缆 / The suspension bridge: everything hangs on a cable */
Lab.lesson({
  id: 'TB-C02',
  requires: [{ src: 'sims/haenge3d.js', module: true }],
  sim: () => Sims.haenge3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bruecke', hang: 40, anker: 'mit', reset: true, locked: ['hang', 'anker'] },
      text: {
        de: 'Die längsten Brücken der Welt sind **Hängebrücken**. Zwei Türme, dazwischen ein dickes Seil, und an dünnen Seilen hängt die Fahrbahn.\n\nBeim Bogen wird alles gedrückt, hier wird das Tragseil nur **gezogen**. Ein gezogenes Seil kann nicht ausknicken. Deshalb darf es so schlank sein.',
        zh: '世界上最长的桥都是**悬索桥**：两座塔，中间一条粗缆，桥面用细绳吊在上面。\n\n拱里处处受压，而这里的主缆只**受拉**。受拉的缆不会弯折，所以可以这么细。',
        en: 'The longest bridges in the world are **suspension bridges**. Two towers, a thick cable between them, and the deck hangs on thin ropes.\n\nIn an arch everything is pushed, here the main cable is only **pulled**. A pulled cable cannot buckle. That is why it may be so slender.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'seil', gew: 'eins', reset: true },
      text: {
        de: 'Zuerst ein einfaches Seil. Hänge **ein** Gewicht daran und dann **neun gleiche**. Welche Form nimmt das Seil an?',
        zh: '先看一根普通的绳子。挂**一个**重物，再挂**九个相同的**。绳子成什么形状？',
        en: 'First a simple rope. Hang **one** weight on it and then **nine equal ones**. What shape does the rope take?'
      },
      goal: s => s.seen.includes('s:eins') && s.seen.includes('s:viele'),
      done: {
        de: 'Mit einem Gewicht: zwei gerade Stücke. Mit neun: eine Kurve aus kurzen geraden Stücken. Ein Seil stellt sich immer so ein, dass es überall nur gezogen wird. Bei gleichmäßig verteilter Last ist das eine **Parabel**, wie bei der Brücke.',
        zh: '一个重物：两段直线。九个重物：由短直线组成的曲线。绳子总会自己摆成处处只受拉的形状。负载均匀分布时，就是**抛物线**，和桥上一样。',
        en: 'With one weight: two straight pieces. With nine: a curve made of short straight pieces. A rope always arranges itself so that it is only pulled everywhere. With an evenly spread load this is a **parabola**, as on the bridge.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruecke', hang: 40, anker: 'mit', hide: true, locked: ['hang', 'anker'] },
      text: {
        de: 'Hohe Türme sind teuer. Man könnte das Seil straffer spannen: nur **10 m** Durchhang statt **40 m**. Die Fahrbahn bleibt gleich schwer. Was passiert mit dem Zug in der Seilmitte?',
        zh: '高塔很贵。可以把主缆拉得更直：垂度只有 **10 m**，而不是 **40 m**。桥面重量不变。主缆中点的拉力会怎样？',
        en: 'High towers are expensive. One could stretch the cable tighter: only **10 m** of sag instead of **40 m**. The deck stays equally heavy. What happens to the pull in the middle of the cable?'
      },
      options: [
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er verdoppelt sich.', zh: '变成两倍。', en: 'It doubles.' },
        { de: 'Er wird viermal so groß.', zh: '变成四倍。', en: 'It becomes four times as large.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bruecke', hang: 50, anker: 'mit', reset: true, locked: ['anker'] },
      text: {
        de: 'Stelle den Durchhang auf **40 m**, **20 m** und **10 m** und notiere den Zug.',
        zh: '把垂度依次调到 **40 m**、**20 m** 和 **10 m**，记下拉力。',
        en: 'Set the sag to **40 m**, **20 m** and **10 m** and note the pull.'
      },
      goal: s => ['f:40', 'f:20', 'f:10'].every(x => s.seen.includes(x)),
      done: {
        de: '6250 kN, 12 500 kN, 25 000 kN: Halber Durchhang, doppelter Zug. Ein flaches Seil zieht fast nur zur Seite und kaum nach oben. Um dasselbe Gewicht zu tragen, muss es darum viel stärker gespannt sein. Hohe Türme sparen also Seil.',
        zh: '6250 kN、12 500 kN、25 000 kN：垂度减半，拉力加倍。平直的缆几乎只向两边拉，很少往上拉。要承担同样的重量，就得绷得紧得多。所以塔高一些，缆就可以细一些。',
        en: '6250 kN, 12,500 kN, 25,000 kN: half the sag, twice the pull. A flat cable pulls almost only sideways and hardly upwards. So to carry the same weight it has to be stretched much more tightly. High towers therefore save cable.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruecke', hang: 25, anker: 'mit', hide: true, locked: ['hang', 'anker'] },
      text: {
        de: 'Von den Türmen laufen die Seile weiter bis zu schweren **Ankerblöcken** am Ufer. Unsere Türme stehen auf schmalen Füßen. Was geschieht, wenn man diese äußeren Seile löst?',
        zh: '主缆越过塔顶，一直通到岸上沉重的**锚碇**。我们的塔底座很窄。如果松开外侧的缆，会怎样？',
        en: 'From the towers the cables run on to heavy **anchor blocks** on the shore. Our towers stand on narrow feet. What happens if these outer cables are released?'
      },
      options: [
        { de: 'Nichts, die Türme tragen das ganze Gewicht.', zh: '没事，重量都由塔承担。', en: 'Nothing, the towers carry the whole weight.' },
        { de: 'Die Türme kippen nach außen.', zh: '塔向外倒。', en: 'The towers topple outwards.' },
        { de: 'Die Türme kippen nach innen.', zh: '塔向里倒。', en: 'The towers topple inwards.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bruecke', hang: 25, anker: 'mit', reset: true, locked: ['hang'] },
      text: { de: '**Löse** die äußeren Seile. **Spanne** sie danach wieder.', zh: '**松开**外侧的缆，然后再**拉紧**。', en: '**Release** the outer cables. Then **tighten** them again.' },
      goal: s => s.seen.includes('a:ohne') && s.seen.includes('a:mit'),
      done: {
        de: 'Das Seil in der Mitte zieht jeden Turm nach innen, mit 10 000 kN. Das äußere Seil zieht genauso stark nach außen. Beides hebt sich auf, und dem Turm bleibt nur Druck nach unten. Den Zug hält am Ende der Ankerblock: ein riesiger Klotz aus Beton.',
        zh: '中间的缆用 10 000 kN 的力把每座塔往里拉，外侧的缆以同样的力往外拉。两者抵消，塔只承受向下的压力。最后承受拉力的是锚碇：一大块混凝土。',
        en: 'The cable in the middle pulls each tower inwards with 10,000 kN. The outer cable pulls outwards just as strongly. The two cancel, and only downward pressure remains for the tower. In the end the pull is held by the anchor block: a huge lump of concrete.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bruecke', hang: 25, anker: 'mit' },
      text: {
        de: 'Stell die Hängebrücke auf den Kopf, und du hast einen **Bogen**: Aus Zug wird Druck, aus dem Zug nach innen ein Schub nach außen. Sogar die Rechnung ist dieselbe.\n\nEin Nachteil bleibt: Ein Seil ist weich. Bei Sturm kann die Fahrbahn schwingen. Deshalb baut man sie heute steif und windschnittig wie einen Flugzeugflügel.',
        zh: '把悬索桥倒过来，就是一座**拱**：拉变成压，向里的拉力变成向外的推力，连算法都一样。\n\n缺点还是有的：缆是软的，刮大风时桥面可能摆动。所以如今的桥面做得很刚硬，还像机翼一样呈流线型。',
        en: 'Turn the suspension bridge upside down and you have an **arch**: pull becomes push, the inward pull becomes an outward thrust. Even the calculation is the same.\n\nOne disadvantage remains: a cable is soft. In a storm the deck can swing. That is why it is built stiff and streamlined today, like an aircraft wing.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Hängebrücke hat 30 m Durchhang und 9000 kN Zug in der Seilmitte. Bei gleicher Last und Länge und 15 m Durchhang wären es …',
            zh: '一座悬索桥垂度 30 m，主缆中点拉力 9000 kN。负载和跨度不变，垂度改为 15 m，拉力是……',
            en: 'A suspension bridge has 30 m of sag and 9000 kN of pull in the middle of the cable. With the same load and length and 15 m of sag it would be …'
          },
          options: [{ de: '18 000 kN', zh: '18 000 kN', en: '18,000 kN' }, { de: '4500 kN', zh: '4500 kN', en: '4500 kN' }, { de: '36 000 kN', zh: '36 000 kN', en: '36,000 kN' }],
          answer: 0,
          explain: { de: 'Halber Durchhang, doppelter Zug.', zh: '垂度减半，拉力加倍。', en: 'Half the sag, twice the pull.' }
        },
        {
          q: { de: 'Welche Kraft wirkt vor allem in den Türmen?', zh: '塔里主要是什么力？', en: 'Which force acts mainly in the towers?' },
          options: [{ de: 'Zug', zh: '拉力', en: 'pull' }, { de: 'Druck', zh: '压力', en: 'push' }, { de: 'gar keine', zh: '没有力', en: 'none at all' }],
          answer: 1,
          explain: { de: 'Die Seile drücken von beiden Seiten nach unten.', zh: '两侧的缆都把塔往下压。', en: 'The cables on both sides press them downwards.' }
        },
        {
          q: {
            de: 'Warum kann man eine Wäscheleine nicht völlig gerade spannen, wenn etwas daran hängt?',
            zh: '晾衣绳上挂着东西时，为什么不可能绷得完全笔直？',
            en: 'Why can a washing line with something on it not be stretched completely straight?'
          },
          options: [
            { de: 'Weil die Leine zu schwer ist.', zh: '因为绳子太重。', en: 'Because the line is too heavy.' },
            { de: 'Weil Leinen immer nachgeben.', zh: '因为绳子总会松。', en: 'Because lines always give way.' },
            { de: 'Weil ein waagerechtes Seil nicht nach oben ziehen kann.', zh: '因为水平的绳子没有向上的拉力。', en: 'Because a horizontal rope cannot pull upwards.' }
          ],
          answer: 2,
          explain: { de: 'Je flacher, desto größer der Zug, ohne Grenze.', zh: '越平，拉力越大，没有上限。', en: 'The flatter, the larger the pull, without limit.' }
        }
      ]
    }
  ]
});
