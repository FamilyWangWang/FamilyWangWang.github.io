/* HA-B07 · Der Strebebogen: Wände aus Glas / 飞扶壁：玻璃做的墙 / The flying buttress: walls of glass */
Lab.lesson({
  id: 'HA-B07',
  requires: [{ src: 'sims/strebe3d.js', module: true }],
  sim: () => Sims.strebe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bogen', form: 'flach', reset: true, locked: ['form'] },
      text: {
        de: 'Ein Gewölbe aus Stein will auseinander. Es drückt nicht nur nach unten, sondern auch **zur Seite**, so wie zwei Karten, die du aneinanderlehnst.\n\nIm Modell ist das Kirchenschiff 12 m breit. Ein Stück Gewölbe wiegt 100 t.',
        zh: '石头拱顶总想往两边撑开。它不仅向下压，还会**向侧面**推，就像两张互相靠着的扑克牌。\n\n模型里的教堂中殿宽 12 m，一段拱顶重 100 t。',
        en: 'A stone vault wants to spread. It pushes not only downwards but also **sideways**, like two cards that you lean against each other.\n\nIn the model the nave is 12 m wide. One piece of vault weighs 100 t.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bogen', form: 'flach', hide: true, locked: ['form'] },
      text: {
        de: 'Drei Gewölbe sind gleich breit und gleich schwer: ein flaches, ein halbrundes und ein spitzes. Welches drückt am **wenigsten** zur Seite?',
        zh: '三个拱顶一样宽、一样重：扁平的、半圆的和尖的。哪一个向侧面推得**最轻**？',
        en: 'Three vaults are equally wide and equally heavy: a flat one, a half-round one and a pointed one. Which pushes sideways the **least**?'
      },
      options: [
        { de: 'das flache', zh: '扁平的', en: 'the flat one' },
        { de: 'das halbrunde', zh: '半圆的', en: 'the half-round one' },
        { de: 'das spitze', zh: '尖的', en: 'the pointed one' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bogen', form: 'flach', reset: true },
      text: { de: 'Vergleiche alle **drei** Formen.', zh: '比较**三**种形状。', en: 'Compare all **three** shapes.' },
      goal: s => ['b:flach', 'b:rund', 'b:spitz'].every(x => s.seen.includes(x)),
      done: {
        de: '50 t, 25 t und 16,7 t. Je **höher** das Gewölbe bei gleicher Breite, desto steiler leitet es sein Gewicht nach unten. Der Spitzbogen war also nicht nur Schmuck.',
        zh: '50 t、25 t 和 16.7 t。宽度相同，拱顶越**高**，重量就越陡地往下传。所以尖拱不只是装饰。',
        en: '50 t, 25 t and 16.7 t. The **higher** the vault for the same width, the more steeply it leads its weight down. So the pointed arch was more than decoration.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wand', d: 2, fen: 'nein', hide: true, locked: ['d', 'fen'] },
      text: {
        de: 'Eine 20 m hohe Wand hält den Schub gerade noch aus. Nun schneidet man **große Fenster** hinein, die Wand wird dadurch leichter. Was muss man tun, damit sie stehen bleibt?',
        zh: '一堵 20 m 高的墙刚好能顶住推力。现在开出**大窗户**，墙变轻了。要让它不倒，该怎么办？',
        en: 'A wall 20 m high can just withstand the push. Now **large windows** are cut into it, which makes the wall lighter. What must be done so that it stays standing?'
      },
      options: [
        { de: 'Sie dünner bauen, sie wiegt ja weniger.', zh: '造薄些，反正它轻了。', en: 'Build it thinner, since it weighs less.' },
        { de: 'Sie dicker bauen.', zh: '造厚些。', en: 'Build it thicker.' },
        { de: 'Nichts, Fenster ändern nichts.', zh: '不用管，窗户没有影响。', en: 'Nothing, windows change nothing.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wand', d: 1, fen: 'nein', reset: true },
      text: {
        de: 'Suche die dünnste Wand, die hält: erst **ohne**, dann **mit** großen Fenstern. Beobachte die Kraftlinie.',
        zh: '找出能站住的最薄的墙：先**没有**大窗，再**有**大窗。注意力线。',
        en: 'Look for the thinnest wall that stands: first **without**, then **with** large windows. Watch the line of force.'
      },
      goal: s => s.seen.includes('w:nein:2') && s.seen.includes('w:ja:2.5'),
      done: {
        de: '2 m ohne, 2,5 m mit Fenstern. Das Gewicht der Wand drückt die **Kraftlinie** nach unten in den Stein. Ist die Wand leicht, zeigt die Linie nach draußen, und die Wand kippt. So dicke Mauern machen die Fenster zu dunklen Schächten.',
        zh: '没有窗要 2 m，有窗要 2.5 m。墙的重量把**力线**压向下方，留在石头里。墙太轻，力线就跑到外面，墙会倒。可是墙这么厚，窗户就成了幽暗的深洞。',
        en: '2 m without, 2.5 m with windows. The weight of the wall presses the **line of force** down into the stone. If the wall is light, the line points outside and the wall tips over. With walls that thick, windows become dark shafts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strebe', form: 'spitz', g: 0, hide: true, locked: ['g'] },
      text: {
        de: 'Die gotische Lösung: Die Wand ist nur 1 m dick. Ein **Strebebogen** leitet den Schub zu einem Pfeiler draußen. Nun setzt man auf diesen Pfeiler ein schweres Türmchen aus Stein. Was bewirkt es?',
        zh: '哥特式的办法：墙只有 1 m 厚，由**飞扶壁**把推力传到外面的墩子上。如果再在墩子顶上放一座沉重的小石塔，会怎样？',
        en: 'The Gothic solution: the wall is only 1 m thick. A **flying buttress** leads the push to a pier outside. Now a heavy little tower of stone is put on this pier. What does it do?'
      },
      options: [
        { de: 'Der Pfeiler kippt leichter.', zh: '墩子更容易倒。', en: 'The pier tips more easily.' },
        { de: 'Der Pfeiler steht sicherer.', zh: '墩子站得更稳。', en: 'The pier stands more safely.' },
        { de: 'Es ist nur Schmuck.', zh: '只是装饰。', en: 'It is only decoration.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'strebe', form: 'spitz', g: 0, reset: true },
      text: {
        de: 'Wie schwer muss das Türmchen mindestens sein, damit der Pfeiler hält?',
        zh: '小尖塔至少要多重，墩子才站得住？',
        en: 'How heavy must the pinnacle be at least so that the pier holds?'
      },
      goal: s => s.seen.includes('s:spitz:20'),
      done: {
        de: '**20 t**. Das Gewicht von oben lenkt die Kraftlinie steiler nach unten, sie bleibt im Pfeiler. Diese Türmchen heißen **Fialen**. Die Wand dazwischen trägt nun fast nichts mehr und darf aus Glas sein.',
        zh: '**20 t**。上面的重量让力线更陡地向下，留在墩子里。这种**小尖塔**在哥特式教堂上到处都有。中间的墙几乎不再承重，可以用玻璃来做。',
        en: '**20 t**. The weight from above steers the line of force more steeply down, so it stays inside the pier. These little towers are called **pinnacles**. The wall in between now carries almost nothing and may be made of glass.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'strebe', form: 'spitz', g: 30 },
      text: {
        de: 'Die Baumeister des 13. Jahrhunderts konnten Kräfte nicht berechnen. Sie arbeiteten mit Erfahrung, Zeichnungen und Regeln.\n\nManchmal ging es schief: In **Beauvais** wurde das Gewölbe etwa 48 m hoch. 1284, wenige Jahre nach der Fertigstellung, stürzten Teile davon ein. Über die genaue Ursache streitet man bis heute.\n\nUnser Modell ist vereinfacht. Den Wind lassen wir weg, und der drückt auf hohe Kirchen kräftig.',
        zh: '13 世纪的工匠不会计算力。他们靠经验、图样和口诀。\n\n有时也会失败：**博韦**大教堂的拱顶高约 48 m，完工才几年，1284 年就塌了一部分。确切原因至今仍有争论。\n\n我们的模型是简化的，没有算风，而风对高大的教堂推力很大。',
        en: 'The master builders of the 13th century could not calculate forces. They worked with experience, drawings and rules.\n\nSometimes it went wrong: in **Beauvais** the vault was about 48 m high. In 1284, a few years after it was finished, parts of it collapsed. The exact cause is still disputed today.\n\nOur model is simplified. We leave out the wind, and it pushes hard on tall churches.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei gleich schwere Gewölbe: 12 m breit und 3 m hoch, 12 m breit und 6 m hoch. Wie verhält sich der seitliche Schub?',
            zh: '两个同样重的拱顶：都宽 12 m，一个高 3 m，一个高 6 m。侧向推力有什么关系？',
            en: 'Two vaults of equal weight: 12 m wide and 3 m high, 12 m wide and 6 m high. How do the sideways pushes compare?'
          },
          options: [
            { de: 'Beim flachen doppelt so groß.', zh: '扁的大一倍。', en: 'Twice as large for the flat one.' },
            { de: 'Beim hohen doppelt so groß.', zh: '高的大一倍。', en: 'Twice as large for the high one.' },
            { de: 'Bei beiden gleich.', zh: '两个一样。', en: 'The same for both.' }
          ],
          answer: 0,
          explain: { de: 'Im Modell waren es 50 t und 25 t.', zh: '模型里分别是 50 t 和 25 t。', en: 'In the model it was 50 t and 25 t.' }
        },
        {
          q: {
            de: 'Wann kippt eine Mauer ohne Mörtel, die von der Seite gedrückt wird?',
            zh: '一堵没有灰浆的墙受到侧向推力，什么时候会倒？',
            en: 'When does a wall without mortar tip over if it is pushed from the side?'
          },
          options: [
            { de: 'wenn sie mehr als 20 t wiegt', zh: '重量超过 20 t 时', en: 'when it weighs more than 20 t' },
            { de: 'sobald sie Fenster hat', zh: '只要有窗户', en: 'as soon as it has windows' },
            { de: 'wenn die Kraftlinie aus ihrem Fuß herausläuft', zh: '力线跑出墙脚时', en: 'when the line of force leaves its foot' }
          ],
          answer: 2,
          explain: { de: 'Dann stützt der Stein die Kraft nicht mehr.', zh: '那时石头就托不住这个力了。', en: 'Then the stone no longer supports the force.' }
        },
        {
          q: {
            de: 'Warum durfte die Wand zwischen den Strebepfeilern aus Glas sein?',
            zh: '扶壁墩之间的墙为什么可以用玻璃？',
            en: 'Why could the wall between the piers be made of glass?'
          },
          options: [
            { de: 'Weil Glas härter ist als Stein.', zh: '因为玻璃比石头硬。', en: 'Because glass is harder than stone.' },
            { de: 'Weil Strebebögen und Pfeiler den Schub übernehmen.', zh: '因为推力由飞扶壁和墩子承担。', en: 'Because flying buttresses and piers take the push.' },
            { de: 'Weil das Gewölbe nichts wiegt.', zh: '因为拱顶没有重量。', en: 'Because the vault weighs nothing.' }
          ],
          answer: 1,
          explain: { de: 'Die Last geht an der Glaswand vorbei.', zh: '力绕过了玻璃墙。', en: 'The load goes past the glass wall.' }
        }
      ]
    }
  ]
});
