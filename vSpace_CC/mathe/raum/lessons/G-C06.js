/* G-C06 · Ähnliche Körper: k, k², k³ / 相似立体：k、k²、k³ / Similar solids: k, k², k³ */
Lab.lesson({
  id: 'G-C06',
  requires: [{ src: 'sims/scale3d.js', module: true }],
  sim: () => Sims.scale3d({ shape: 'cube' }),
  steps: [
    {
      type: 'explain',
      sim: { shape: 'cube', k: 1, view: 'skin', hide: ['A', 'V'], reset: true, locked: ['shape', 'k', 'view'] },
      text: {
        de: 'Vergrößert man einen Körper so, dass **alle** Längen k-mal so lang werden, entsteht ein [[aehnlich]]er Körper – wie ein Modellauto und das echte Auto.\n\nLinks steht der Körper in Originalgröße, rechts die Vergrößerung. Wir zählen, wie viele Einheitsquadrate auf die Oberfläche passen und wie viele Einheitswürfel hineinpassen.',
        zh: '把一个立体放大，使**所有**长度都变成原来的 k 倍，就得到一个[[aehnlich]]的立体——就像模型车和真车。\n\n左边是原来大小的立体，右边是放大后的。我们来数一数：表面上能铺多少个单位小正方形，里面能装多少个单位小方块。',
        en: 'Enlarge a solid so that **all** lengths become k times as long and you get a [[aehnlich]] solid – like a model car and the real car.\n\nOn the left is the solid at its original size, on the right the enlargement. We count how many unit squares cover the surface and how many unit cubes fit inside.'
      }
    },
    {
      type: 'predict',
      sim: { shape: 'cube', k: 1, view: 'skin', hide: ['A', 'V'], locked: ['shape', 'k', 'view'] },
      text: {
        de: 'Ein Würfel wird so vergrößert, dass seine Kante doppelt so lang ist. Wie viel Farbe braucht man jetzt zum Anstreichen?',
        zh: '把正方体放大，使棱长变成原来的两倍。现在刷漆需要多少颜料？',
        en: 'A cube is enlarged so that its edge is twice as long. How much paint is now needed to paint it?'
      },
      options: [
        { de: 'doppelt so viel', zh: '两倍', en: 'twice as much' },
        { de: 'viermal so viel', zh: '四倍', en: 'four times as much' },
        { de: 'achtmal so viel', zh: '八倍', en: 'eight times as much' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { shape: 'cube', k: 1, view: 'skin', hide: ['V'], locked: ['shape', 'view'] },
      text: {
        de: 'Vergrößere den Würfel auf k = 2 und k = 3 und zähle die Quadrate auf der Oberfläche.',
        zh: '把正方体放大到 k = 2 和 k = 3，数一数表面的小正方形。',
        en: 'Enlarge the cube to k = 2 and k = 3 and count the squares on the surface.'
      },
      goal: s => s.seen.includes('cube:skin-2') && s.seen.includes('cube:skin-3'),
      done: {
        de: 'Jede Fläche ist jetzt k × k Quadrate groß: Bei k = 2 sind es 4-mal, bei k = 3 9-mal so viele. Die Oberfläche wächst mit **k²**.',
        zh: '现在每个面由 k × k 个小正方形组成：k = 2 时是 4 倍，k = 3 时是 9 倍。表面积按 **k²** 增长。',
        en: 'Each face is now k × k squares: for k = 2 there are 4 times, for k = 3 9 times as many. The surface grows with **k²**.'
      }
    },
    {
      type: 'predict',
      sim: { shape: 'L', k: 1, view: 'cubes', hide: ['V'], locked: ['shape', 'k', 'view'] },
      text: {
        de: 'Die L-Form besteht aus 4 Würfeln. Aus wie vielen Würfeln besteht sie, wenn alle Längen verdoppelt werden?',
        zh: 'L 形由 4 个小方块组成。所有长度都变成两倍后，它由多少个小方块组成？',
        en: 'The L shape is made of 4 cubes. How many cubes make it up when all lengths are doubled?'
      },
      options: [
        { de: '8', zh: '8', en: '8' },
        { de: '16', zh: '16', en: '16' },
        { de: '32', zh: '32', en: '32' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { shape: 'L', k: 1, view: 'cubes', hide: [], locked: [] },
      text: {
        de: 'Vergrößere die L-Form auf k = 2 und k = 3. Probiere danach auch die anderen Figuren und schalte zwischen Würfeln und Oberfläche um.',
        zh: '把 L 形放大到 k = 2 和 k = 3。然后也试试别的图形，并在"小方块"和"表面"之间切换。',
        en: 'Enlarge the L shape to k = 2 and k = 3. Then try the other figures too and switch between cubes and surface.'
      },
      goal: s => [2, 3].every(k => s.seen.includes('L:cubes-' + k) || s.seen.includes('L:skin-' + k)),
      done: {
        de: 'Jeder Würfel der Figur wird zu k × k × k Würfeln: 4 · 8 = 32 und 4 · 27 = 108. Das Volumen wächst mit **k³** – für jede Figur, nicht nur für Würfel.',
        zh: '图形里的每个小方块都变成 k × k × k 个：4 × 8 = 32，4 × 27 = 108。体积按 **k³** 增长——对任何图形都成立，不只是正方体。',
        en: 'Every cube of the figure turns into k × k × k cubes: 4 · 8 = 32 and 4 · 27 = 108. The volume grows with **k³** – for every figure, not just cubes.'
      }
    },
    {
      type: 'explain',
      sim: { shape: 'stairs', k: 4, view: 'cubes', hide: [], locked: [] },
      text: {
        de: 'Das erklärt, warum Riesen nicht funktionieren. Wäre ein Mensch 10-mal so groß, wöge er 10³ = 1000-mal so viel. Die Tragkraft seiner Knochen hängt aber von ihrem Querschnitt ab – einer Fläche – und wüchse nur 10² = 100-mal. Darum haben Elefanten viel dickere Beine als Rehe.\n\nUmgekehrt: Kleine Tiere haben im Verhältnis zu ihrem Volumen viel Oberfläche. Eine Maus verliert deshalb schnell Wärme und muss viel fressen.',
        zh: '这就解释了为什么巨人行不通。如果一个人变成原来的 10 倍高，他的体重会变成 10³ = 1000 倍。可骨头的承重能力取决于它的横截面——一个面积——只会变成 10² = 100 倍。所以大象的腿比鹿粗得多。\n\n反过来：小动物相对于体积来说表面积很大。所以老鼠散热很快，得吃很多东西。',
        en: 'This explains why giants do not work. If a person were 10 times as tall, they would weigh 10³ = 1000 times as much. But the strength of their bones depends on their cross-section – an area – and would grow only 10² = 100 times. That is why elephants have much thicker legs than deer.\n\nConversely: small animals have a lot of surface compared with their volume. A mouse therefore loses heat quickly and has to eat a lot.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Modellauto ist im Maßstab 1 : 10 gebaut. Wie viel Lack braucht es im Vergleich zum echten Auto?', zh: '一辆模型车按 1 : 10 的比例制作。和真车相比，它需要多少漆？', en: 'A model car is built at a scale of 1 : 10. How much paint does it need compared with the real car?' },
          options: [{ de: '1/10', zh: '1/10', en: '1/10' }, { de: '1/100', zh: '1/100', en: '1/100' }, { de: '1/1000', zh: '1/1000', en: '1/1000' }],
          answer: 1,
          explain: { de: 'Lack bedeckt die Oberfläche, und Flächen ändern sich mit k²: (1/10)² = 1/100.', zh: '漆刷在表面上，面积按 k² 变化：(1/10)² = 1/100。', en: 'Paint covers the surface, and areas change with k²: (1/10)² = 1/100.' }
        },
        {
          q: { de: 'Ein Glas wird in allen Maßen verdoppelt. Wie viel passt jetzt hinein?', zh: '一个玻璃瓶的所有尺寸都变成两倍。现在能装多少？', en: 'A jar is doubled in all its dimensions. How much does it hold now?' },
          options: [{ de: 'doppelt so viel', zh: '两倍', en: 'twice as much' }, { de: 'viermal so viel', zh: '四倍', en: 'four times as much' }, { de: 'achtmal so viel', zh: '八倍', en: 'eight times as much' }],
          answer: 2,
          explain: { de: 'Das Fassungsvermögen ist ein Volumen: 2³ = 8.', zh: '容量是体积：2³ = 8。', en: 'The capacity is a volume: 2³ = 8.' }
        },
        {
          q: { de: 'Was passiert mit dem Verhältnis Oberfläche : Volumen, wenn ein Körper doppelt so groß wird?', zh: '立体变成两倍大时，"表面积 : 体积"这个比值会怎样？', en: 'What happens to the ratio surface : volume when a solid becomes twice as large?' },
          options: [{ de: 'Es halbiert sich.', zh: '变成一半。', en: 'It halves.' }, { de: 'Es bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }, { de: 'Es verdoppelt sich.', zh: '变成两倍。', en: 'It doubles.' }],
          answer: 0,
          explain: { de: 'Die Oberfläche wird 4-mal, das Volumen 8-mal so groß: 4/8 = 1/2.', zh: '表面积变成 4 倍，体积变成 8 倍：4/8 = 1/2。', en: 'The surface becomes 4 times, the volume 8 times as large: 4/8 = 1/2.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { shape: 'L', k: 3, view: 'skin', hide: [], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[aehnlich]]e Körper: alle Längen mal k.</li><li>Flächen (Oberfläche, Querschnitte) mal **k²**.</li><li>Volumen (und damit Masse) mal **k³**.</li><li>Darum ändert sich das Verhältnis Oberfläche : Volumen mit 1/k.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[aehnlich]]的立体：所有长度乘以 k。</li><li>面积（表面积、横截面）乘以 **k²**。</li><li>体积（因而质量）乘以 **k³**。</li><li>所以"表面积 : 体积"按 1/k 变化。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[aehnlich]] solids: all lengths times k.</li><li>Areas (surface, cross-sections) times **k²**.</li><li>Volume (and so mass) times **k³**.</li><li>So the ratio surface : volume changes with 1/k.</li></ul>'
      }
    }
  ]
});
