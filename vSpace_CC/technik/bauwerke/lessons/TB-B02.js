/* TB-B02 · Der Balken: Warum sind Träger wie ein I geformt? / 梁：钢梁为什么像字母 I？ / The beam: why are girders shaped like an I? */
Lab.lesson({
  id: 'TB-B02',
  requires: [{ src: 'sims/balken3d.js', module: true }],
  sim: () => Sims.balken3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'brett', lage: 'flach', laenge: 2, last: 0, reset: true, locked: ['lage', 'laenge', 'last'] },
      text: {
        de: 'Ein Brett liegt über einem Bach. Es ist 18 cm breit und 3 cm dick. Stellst du dich darauf, biegt es sich durch.\n\nKannst du dasselbe Brett steifer machen, ohne mehr Holz zu nehmen?',
        zh: '一块木板架在小溪上，18 cm 宽，3 cm 厚。你站上去，它就会弯。\n\n不多用木头，能让同一块木板更硬挺吗？',
        en: 'A board lies across a stream. It is 18 cm wide and 3 cm thick. If you stand on it, it bends.\n\nCan you make the same board stiffer without using more wood?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'brett', lage: 'flach', laenge: 2, last: 0, reset: true, locked: ['laenge'] },
      text: {
        de: 'Belaste das flache Brett mit **60 kg** und lies die Durchbiegung ab. Stelle es dann **hochkant** und belaste es genauso.',
        zh: '给平放的木板加 **60 kg**，读出下弯量。然后把它**立起来**，加同样的重物。',
        en: 'Load the flat board with **60 kg** and read off the bending. Then put it **on edge** and load it in the same way.'
      },
      goal: s => s.seen.includes('b:flach:2') && s.seen.includes('b:hoch:2'),
      done: {
        de: '22,4 mm gegen 0,6 mm: Hochkant ist dasselbe Brett **36-mal** so steif! Schau auf den Querschnitt: Oben wird das Holz gedrückt, unten gezogen, in der Mitte passiert fast nichts. Hochkant liegen Ober- und Unterrand weit auseinander und können sich gut gegen das Biegen stemmen.',
        zh: '22.4 mm 对 0.6 mm：立起来以后，同一块木板硬了 **36 倍**！看看横截面：上面的木头受压，下面受拉，中间几乎没事。立放时，上下边缘离得远，抵抗弯曲就很有力。',
        en: '22.4 mm against 0.6 mm: on edge the same board is **36 times** as stiff! Look at the cross-section: at the top the wood is pushed, at the bottom pulled, in the middle hardly anything happens. On edge the upper and lower rims are far apart and can resist the bending well.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'brett', lage: 'flach', laenge: 4, last: 60, hide: true, locked: ['lage', 'laenge', 'last'] },
      text: {
        de: 'Zurück zum flachen Brett mit 60 kg. Bei 2 m Abstand biegt es sich um 22 mm durch. Der Bach ist nun **doppelt so breit**: 4 m, bei gleich dickem Brett. Wie stark biegt es sich jetzt?',
        zh: '回到平放的木板，重物 60 kg。跨度 2 m 时下弯 22 mm。现在小溪**宽了一倍**：4 m，木板厚度不变。会弯多少？',
        en: 'Back to the flat board with 60 kg. At a distance of 2 m it bends by 22 mm. Now the stream is **twice as wide**: 4 m, with an equally thick board. How much does it bend now?'
      },
      options: [
        { de: 'etwa 45 mm, doppelt so viel', zh: '大约 45 mm，两倍', en: 'about 45 mm, twice as much' },
        { de: 'etwa 90 mm, viermal so viel', zh: '大约 90 mm，四倍', en: 'about 90 mm, four times as much' },
        { de: 'etwa 180 mm, achtmal so viel', zh: '大约 180 mm，八倍', en: 'about 180 mm, eight times as much' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'brett', lage: 'flach', laenge: 1, last: 60, reset: true },
      text: {
        de: 'Prüfe es: Belaste das flache Brett mit 60 kg bei **1 m**, **2 m** und **4 m** Abstand.',
        zh: '验证一下：平放的木板加 60 kg，跨度分别取 **1 m**、**2 m** 和 **4 m**。',
        en: 'Check it: load the flat board with 60 kg at distances of **1 m**, **2 m** and **4 m**.'
      },
      goal: s => ['b:flach:1', 'b:flach:2', 'b:flach:4'].every(x => s.seen.includes(x)),
      done: {
        de: '2,8 mm, 22,4 mm, 179,6 mm: Jede Verdopplung bringt das **Achtfache**. Die Länge zählt also dreimal: 2 · 2 · 2. Deshalb brauchen lange Brücken Pfeiler oder ganz andere Bauweisen.',
        zh: '2.8 mm、22.4 mm、179.6 mm：每加倍一次，就变成**八倍**。长度要算三次：2 · 2 · 2。所以长桥需要桥墩，或者完全不同的结构。',
        en: '2.8 mm, 22.4 mm, 179.6 mm: every doubling brings **eight times** as much. So the length counts three times: 2 · 2 · 2. That is why long bridges need piers or quite different designs.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'profil', form: 'voll', hide: true, locked: ['form'] },
      text: {
        de: 'Drei Stahlträger, alle 4 m lang und **gleich schwer**: ein Vierkantstab (5,5 cm dick), ein Rohr (12 cm dick) und ein Träger in Form eines **I** (20 cm hoch). Welcher biegt sich am wenigsten?',
        zh: '三根钢梁，都是 4 m 长、**一样重**：实心方钢（5.5 cm 粗）、圆管（12 cm 粗）和截面像字母 **I** 的梁（20 cm 高）。哪根弯得最少？',
        en: 'Three steel girders, all 4 m long and **equally heavy**: a square bar (5.5 cm thick), a tube (12 cm thick) and a girder shaped like an **I** (20 cm high). Which bends least?'
      },
      options: [
        { de: 'der Vierkantstab, denn er ist massiv', zh: '方钢，因为是实心的', en: 'the square bar, for it is solid' },
        { de: 'der I-förmige Träger', zh: '工字形的梁', en: 'the I-shaped girder' },
        { de: 'das Rohr, denn es ist rund', zh: '圆管，因为是圆的', en: 'the tube, for it is round' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'profil', form: 'voll', reset: true },
      text: {
        de: 'Eine Tonne hängt an jedem Träger. Vergleiche alle vier Formen, auch den **liegenden** Doppel-T-Träger.',
        zh: '每根梁都压着一吨重物。比较四种形状，也包括**横放**的工字钢。',
        en: 'One tonne rests on each girder. Compare all four shapes, including the I-beam **on its side**.'
      },
      goal: s => ['p:voll', 'p:rohr', 'p:I', 'p:H'].every(x => s.seen.includes(x)),
      done: {
        de: '84,7 mm, 13,5 mm, 3,2 mm: Der I-Träger ist 26-mal so steif wie der massive Stab. Fast sein ganzer Stahl liegt ganz oben und ganz unten, wo er gebraucht wird. Auf die Seite gelegt, ist der Vorteil fast weg: 42,2 mm.',
        zh: '84.7 mm、13.5 mm、3.2 mm：工字钢比实心方钢硬 26 倍。它的钢几乎都在最上面和最下面，正好用在需要的地方。横放时，优势几乎没了：42.2 mm。',
        en: '84.7 mm, 13.5 mm, 3.2 mm: the I-beam is 26 times as stiff as the solid bar. Almost all its steel lies at the very top and the very bottom, where it is needed. Laid on its side, the advantage is almost gone: 42.2 mm.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'profil', form: 'I' },
      text: {
        de: 'Die Regel der Bauleute: **Material nach außen!** Der dünne Steg in der Mitte hält Ober- und Untergurt nur auf Abstand.\n\nEin Fachwerk geht noch weiter und löst sogar den Steg in einzelne Stäbe auf. Und weil es auf die Höhe ankommt, sind Deckenbalken immer höher als breit.',
        zh: '建筑师的规则：**材料往外放！** 中间薄薄的腹板只负责把上下翼缘撑开。\n\n桁架走得更远，连腹板都拆成了一根根的杆。因为高度最重要，所以屋顶的木梁总是高大于宽。',
        en: 'The builders’ rule: **material to the outside!** The thin web in the middle only keeps the upper and lower flanges apart.\n\nA truss goes even further and breaks up the web into single bars. And because the height is what counts, ceiling beams are always higher than they are wide.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie legt man einen Balken von 8 cm × 16 cm als Deckenbalken ein?',
            zh: '一根 8 cm × 16 cm 的木梁，用作楼板梁时该怎样放？',
            en: 'How do you place a beam of 8 cm × 16 cm as a ceiling beam?'
          },
          options: [
            { de: 'mit der langen Seite waagerecht', zh: '长边水平', en: 'with the long side horizontal' },
            { de: 'mit der langen Seite senkrecht', zh: '长边竖直', en: 'with the long side vertical' },
            { de: 'das ist gleichgültig', zh: '怎样都行', en: 'it makes no difference' }
          ],
          answer: 1,
          explain: { de: 'Je höher, desto steifer.', zh: '越高越硬挺。', en: 'The higher, the stiffer.' }
        },
        {
          q: {
            de: 'Ein Regalbrett von 1 m biegt sich um 2 mm durch. Bei gleicher Last in der Mitte wäre ein gleich dickes Brett von 2 m …',
            zh: '1 m 长的搁板下弯 2 mm。中间放同样的重物，同样厚的 2 m 搁板会下弯……',
            en: 'A shelf 1 m long bends by 2 mm. With the same load in the middle an equally thick shelf of 2 m would bend by …'
          },
          options: [
            { de: '4 mm durchgebogen', zh: '4 mm', en: '4 mm' },
            { de: '8 mm durchgebogen', zh: '8 mm', en: '8 mm' },
            { de: '16 mm durchgebogen', zh: '16 mm', en: '16 mm' }
          ],
          answer: 2,
          explain: { de: 'Doppelte Länge, achtfache Durchbiegung: 8 · 2 mm.', zh: '长度加倍，下弯八倍：8 · 2 mm。', en: 'Twice the length, eight times the bending: 8 · 2 mm.' }
        },
        {
          q: {
            de: 'Wo darf man in einen belasteten Balken am ehesten ein Loch bohren?',
            zh: '在受力的梁上，在哪里钻孔影响最小？',
            en: 'Where may you drill a hole into a loaded beam with the least harm?'
          },
          options: [
            { de: 'auf halber Höhe', zh: '高度的正中间', en: 'at half its height' },
            { de: 'an der Unterkante', zh: '下边缘', en: 'at the lower edge' },
            { de: 'an der Oberkante', zh: '上边缘', en: 'at the upper edge' }
          ],
          answer: 0,
          explain: { de: 'Dort wird das Material kaum gezogen oder gedrückt.', zh: '那里的材料几乎不受拉也不受压。', en: 'There the material is hardly pulled or pushed.' }
        }
      ]
    }
  ]
});
