/* Y-B04 · Der Dünndarm / 小肠 / The small intestine */
Lab.lesson({
  id: 'Y-B04',
  requires: [{ src: 'sims/darm3d.js', module: true }],
  sim: () => Sims.darm3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'darm', stufe: 0, reset: true, locked: ['stufe'] },
      text: {
        de: 'Du isst ein Brot. Im Magen und im Darm wird es in winzige Teile zerlegt. Doch erst wenn diese Teile durch die Darmwand ins Blut gelangen, hast du etwas davon.\n\nDas geschieht vor allem im [[duenndarm]]. Er ist beim lebenden Erwachsenen rund 3 m lang und 2,5 cm weit. Wäre er innen glatt wie ein Gartenschlauch, hätte er nur **0,24 m²** Fläche. Das ist ungefähr eine aufgeschlagene Zeitungsseite.',
        zh: '你吃了一片面包。它在胃和肠里被分解成极小的部分。可是，只有当这些小部分穿过肠壁进入血液，才对你有用。\n\n这主要发生在[[duenndarm]]里。活着的成年人的小肠约长 3 m，宽 2.5 cm。如果内壁像水管一样光滑，面积只有 **0.24 m²**，大约是一张摊开的报纸版面。',
        en: 'You eat a slice of bread. In the stomach and the gut it is broken down into tiny parts. But only when these parts pass through the gut wall into the blood are they of any use to you.\n\nThis happens above all in the [[duenndarm]]. In a living adult it is about 3 m long and 2.5 cm wide. If it were as smooth inside as a garden hose, it would have a surface of only **0.24 m²**. That is about one opened page of a newspaper.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'darm', stufe: 0, reset: true, locked: [] },
      text: {
        de: 'Sieh genauer hin: Gehe alle vier Stufen durch und beobachte, wie die Fläche wächst.',
        zh: '看得更细一些：依次看完四个层次，观察面积怎样增大。',
        en: 'Look closer: go through all four levels and watch how the surface grows.'
      },
      goal: s => [0, 1, 2, 3].every(i => s.seen.includes('d:' + i)),
      done: {
        de: 'Falten, [[darmzotten]] und [[mikrovilli]] vergrößern die Fläche jedes Mal weiter: von 0,24 m² auf rund 32 m². Das ist so viel wie ein großes Wohnzimmer.',
        zh: '皱襞、[[darmzotten]]和[[mikrovilli]]一次次使面积增大：从 0.24 m² 增加到约 32 m²，相当于一间大客厅。',
        en: 'Folds, [[darmzotten]] and [[mikrovilli]] enlarge the surface each time: from 0.24 m² to about 32 m². That is as much as a large living room.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'darm', stufe: 2, hide: true, locked: ['stufe'] },
      text: {
        de: 'Die Fläche ist jetzt riesig, der Darm aber nicht länger geworden. Was bringt die große Fläche?',
        zh: '现在面积很大，肠子却没有变长。大面积有什么好处？',
        en: 'The surface is now huge, but the gut has not become longer. What is the large surface good for?'
      },
      options: [
        { de: 'Der Darm kann das Essen besser zerkleinern.', zh: '肠子能把食物磨得更碎。', en: 'The gut can chop the food better.' },
        { de: 'Der Darm wird fester und reißt nicht.', zh: '肠子更结实，不会破。', en: 'The gut gets firmer and does not tear.' },
        { de: 'In derselben Zeit gelangen mehr Nährstoffe ins Blut.', zh: '同样的时间里，有更多营养物质进入血液。', en: 'More nutrients get into the blood in the same time.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'finger', n: 10, h: 0.4, reset: true, locked: ['n', 'h'] },
      text: {
        de: 'Wie können kleine Finger so viel ausmachen? Hier ist ein Stück Darmwand von **1 mm × 1 mm** stark vergrößert. Jeder Finger ist 0,15 mm dick.\n\nEin Finger verdeckt unten einen Kreis, hat aber oben denselben Kreis wieder. Dazugewonnen ist also genau seine **Seitenwand**. Sie ist ein aufgerolltes Rechteck: Umfang mal Höhe.',
        zh: '小小的“手指”怎么会有这么大的作用？这里把 **1 mm × 1 mm** 的肠壁放大了很多。每根小手指粗 0.15 mm。\n\n小手指在底部盖住一个圆，但顶部又有一个同样的圆。所以真正增加的正好是它的**侧面**。侧面展开是一个长方形：周长乘高。',
        en: 'How can small fingers make such a difference? Here a piece of gut wall of **1 mm × 1 mm** is strongly enlarged. Each finger is 0.15 mm thick.\n\nA finger covers a circle at the bottom but has the same circle again at the top. So what is gained is exactly its **side wall**. It is a rolled-up rectangle: circumference times height.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'finger', n: 10, h: 0.4, hide: true, locked: ['n', 'h'] },
      text: {
        de: 'Die Finger werden doppelt so hoch, Anzahl und Dicke bleiben gleich. Was geschieht mit der Fläche aller Seitenwände zusammen?',
        zh: '小手指的高度加倍，个数和粗细不变。所有侧面的总面积会怎样？',
        en: 'The fingers become twice as high; number and thickness stay the same. What happens to the area of all side walls together?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变成 2 倍。', en: 'It doubles.' },
        { de: 'Sie vervierfacht sich.', zh: '变成 4 倍。', en: 'It becomes four times as large.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'finger', n: 10, h: 0.4, reset: true, locked: [] },
      text: {
        de: 'Baue die Darmwand nach: Aus 1 mm² Boden sollen mindestens 6,5 mm² Fläche werden.',
        zh: '仿造肠壁：让 1 mm² 的底面变成至少 6.5 mm² 的面积。',
        en: 'Rebuild the gut wall: 1 mm² of floor should become at least 6.5 mm² of surface.'
      },
      goal: s => 1 + s.n * Math.PI * 0.15 * s.h >= 6.5,
      done: {
        de: 'Viele hohe Finger, dicht an dicht. So ähnlich ist es im Darm: 20 bis 40 Zotten stehen auf jedem Quadratmillimeter, und jede ist etwa einen halben Millimeter hoch.',
        zh: '又多又高的小手指，一根挨着一根。肠子里也差不多：每平方毫米有 20 到 40 根绒毛，每根约半毫米高。',
        en: 'Many high fingers, close together. It is similar in the gut: 20 to 40 villi stand on each square millimetre, and each is about half a millimetre high.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In jeder Darmzotte liegen feine Blutgefäße. Warum so nah an der Oberfläche?',
            zh: '每根小肠绒毛里都有细小的血管。为什么离表面这么近？',
            en: 'In every villus there are fine blood vessels. Why so close to the surface?'
          },
          options: [
            { de: 'Damit die Zotte rot aussieht.', zh: '为了让绒毛看起来是红色的。', en: 'So that the villus looks red.' },
            {
              de: 'Damit die Nährstoffe nur einen sehr kurzen Weg ins Blut haben.',
              zh: '使营养物质只需走很短的路就能进入血液。',
              en: 'So that the nutrients have only a very short way into the blood.'
            },
            { de: 'Damit das Blut dort verdaut werden kann.', zh: '使血液可以在那里被消化。', en: 'So that the blood can be digested there.' }
          ],
          answer: 1,
          explain: {
            de: 'Große Fläche und kurzer Weg: Beides macht die Aufnahme schnell.',
            zh: '面积大、路程短，两者都使吸收加快。',
            en: 'A large surface and a short way: both make the uptake fast.'
          }
        },
        {
          q: {
            de: 'Ein Finger ist 0,15 mm dick und 1 mm hoch. Wie groß ist seine Seitenwand ungefähr?',
            zh: '一根小手指粗 0.15 mm，高 1 mm。它的侧面面积大约是多少？',
            en: 'A finger is 0.15 mm thick and 1 mm high. Roughly how large is its side wall?'
          },
          options: [{ de: '0,15 mm²', zh: '0.15 mm²', en: '0.15 mm²' }, { de: '1,15 mm²', zh: '1.15 mm²', en: '1.15 mm²' }, { de: '0,47 mm²', zh: '0.47 mm²', en: '0.47 mm²' }],
          answer: 2,
          explain: {
            de: 'Umfang mal Höhe: π · 0,15 mm · 1 mm ≈ 0,47 mm².',
            zh: '周长乘高：π · 0.15 mm · 1 mm ≈ 0.47 mm²。',
            en: 'Circumference times height: π · 0.15 mm · 1 mm ≈ 0.47 mm².'
          }
        },
        {
          q: {
            de: 'Bei einer Krankheit werden die Darmzotten flach. Was ist die Folge?',
            zh: '患某种病时，小肠绒毛会变平。后果是什么？',
            en: 'In a certain illness the villi become flat. What is the result?'
          },
          options: [
            { de: 'Der Körper nimmt weniger Nährstoffe auf.', zh: '身体吸收的营养物质减少。', en: 'The body takes up fewer nutrients.' },
            { de: 'Das Essen wird im Magen festgehalten.', zh: '食物留在胃里出不来。', en: 'The food is held back in the stomach.' },
            { de: 'Der Darm wird dadurch länger.', zh: '肠子会因此变长。', en: 'This makes the gut longer.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Fläche schrumpft, und viele Nährstoffe verlassen den Körper ungenutzt. So ist es bei der Zöliakie, wenn Betroffene Gluten essen.',
            zh: '面积缩小，许多营养物质没被利用就排出体外。乳糜泻患者吃了麸质就会这样。',
            en: 'The surface shrinks, and many nutrients leave the body unused. This happens in coeliac disease when those affected eat gluten.'
          }
        }
      ]
    }
  ]
});
