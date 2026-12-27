/* C-C09 · Drei Kunststoffproben: Welche ist welche? / 三种塑料样品：哪个是哪个？ / Three plastic samples: which is which? */
Lab.lesson({
  id: 'C-C09',
  requires: [{ src: 'sims/kunststoff3d.js', module: true }],
  sim: () => Sims.kunststoff3d({ mode: 'netz' }),
  steps: [
    {
      type: 'explain',
      sim: { probe: 'A', T: 20, kraft: 'ohne', innen: false, reset: true, locked: ['probe', 'kraft', 'T', 'innen'] },
      text: {
        de: 'Drei Streifen ohne Etikett liegen im Labor: A, B und C. Bekannt ist nur, dass einer zu jeder Gruppe gehört:\n\n• [[thermoplast]]: lässt sich schmelzen und neu formen\n• [[elastomer]]: gummiartig\n• [[duroplast]]: hart, auch in der Hitze\n\nDu hast zwei Prüfungen: ziehen und erhitzen.',
        zh: '实验室里有三根没有标签的样条：A、B 和 C。只知道每一类各有一根：\n\n• [[thermoplast]]：可以熔化后重新成形\n• [[elastomer]]：像橡胶一样\n• [[duroplast]]：坚硬，加热时也一样\n\n你有两种检验方法：拉伸和加热。',
        en: 'Three strips without labels lie in the laboratory: A, B and C. All that is known is that one belongs to each group:\n\n• [[thermoplast]]: can be melted and shaped again\n• [[elastomer]]: like rubber\n• [[duroplast]]: hard, even when hot\n\nYou have two tests: pulling and heating.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'A', T: 20, kraft: 'ohne', innen: false, reset: true, locked: ['T', 'innen'] },
      text: { de: 'Ziehe bei 20 °C an jeder Probe und lass sie wieder los.', zh: '在 20 °C 时拉伸每一种样品，再松开。', en: 'Pull each sample at 20 °C and let it go again.' },
      goal: s => ['A', 'B', 'C'].every(p => s.seen.includes(`z:${p}:zieh`) && s.seen.includes(`z:${p}:los`)),
      done: {
        de: 'A dehnt sich auf 220 % und springt zurück auf 100 %. B dehnt sich nicht messbar. C wird 160 % lang und bleibt bei 155 %.',
        zh: 'A 拉长到 220 %，松开后弹回 100 %。B 没有可测出的伸长。C 拉长到 160 %，松开后停在 155 %。',
        en: 'A stretches to 220% and springs back to 100%. B does not stretch measurably. C gets 160% long and stays at 155%.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'C', T: 20, kraft: 'ohne', innen: false, hide: true, locked: ['probe', 'kraft', 'T', 'innen'] },
      text: { de: 'Welche Probe wird beim Erhitzen schmelzen?', zh: '加热时哪种样品会熔化？', en: 'Which sample will melt when heated?' },
      options: [
        { de: 'A, das Gummiartige', zh: 'A，像橡胶的那个', en: 'A, the rubbery one' },
        { de: 'B, das Harte', zh: 'B，硬的那个', en: 'B, the hard one' },
        { de: 'C, das Verformte', zh: 'C，变形后不恢复的那个', en: 'C, the one that stayed deformed' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { probe: 'A', T: 20, kraft: 'ohne', innen: false, reset: true, locked: ['kraft', 'innen'] },
      text: { de: 'Erhitze alle drei Proben bis auf 300 °C.', zh: '把三种样品都加热到 300 °C。', en: 'Heat all three samples to 300 °C.' },
      goal: s => ['A', 'B', 'C'].every(p => s.seen.includes('w:' + p)),
      done: {
        de: 'C schmilzt ab 140 °C. A und B schmelzen nie, sie verkohlen, A schon ab 260 °C. Also: C Thermoplast, A Elastomer, B Duroplast.',
        zh: 'C 从 140 °C 起熔化。A 和 B 从不熔化，而是炭化，A 从 260 °C 就开始。所以：C 是热塑性塑料，A 是弹性体，B 是热固性塑料。',
        en: 'C melts from 140 °C. A and B never melt, they char, A as early as 260 °C. So C is the thermoplastic, A the elastomer and B the thermoset.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'A', T: 20, kraft: 'ohne', innen: false, hide: true, locked: ['probe', 'kraft', 'T', 'innen'] },
      text: {
        de: 'Was hält die Ketten im Gummi (A) so zusammen, dass er nach dem Ziehen zurückspringt?',
        zh: '橡胶（A）里是什么把分子链连在一起，使它拉伸后能弹回？',
        en: 'What holds the chains in the rubber (A) together so that it springs back after pulling?'
      },
      options: [
        { de: 'wenige feste Bindungen zwischen den Ketten', zh: '链之间少量牢固的化学键', en: 'a few firm bonds between the chains' },
        { de: 'gar nichts, die Ketten liegen lose nebeneinander', zh: '什么也没有，链松散地并排着', en: 'nothing at all, the chains lie loosely side by side' },
        { de: 'sehr viele feste Bindungen dicht an dicht', zh: '大量密集的牢固化学键', en: 'very many firm bonds close together' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { probe: 'A', T: 20, kraft: 'ohne', innen: true, reset: true, locked: [] },
      text: { de: 'Sieh in alle drei Proben hinein und ziehe auch einmal an A.', zh: '看看三种样品的内部，也拉一下 A。', en: 'Look inside all three samples and also pull A once.' },
      goal: s => ['A', 'B', 'C'].every(p => s.seen.includes('i:' + p)) && s.seen.includes('z:A:zieh'),
      done: {
        de: 'Rot sind die Verknüpfungen: bei A wenige, bei B viele, bei C keine. Beim Ziehen strecken sich die Ketten von A.',
        zh: '红色的是连接点：A 很少，B 很多，C 没有。拉伸时，A 的链被拉直。',
        en: 'The links are red: few in A, many in B, none in C. When A is pulled, its chains straighten.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Kunststoffe kann man durch Einschmelzen recyceln?', zh: '哪些塑料可以通过熔化来回收？', en: 'Which plastics can be recycled by melting?' },
          options: [
            { de: 'nur Duroplaste', zh: '只有热固性塑料', en: 'only thermosets' },
            { de: 'nur Thermoplaste', zh: '只有热塑性塑料', en: 'only thermoplastics' },
            { de: 'alle', zh: '全部', en: 'all of them' }
          ],
          answer: 1,
          explain: {
            de: 'Nur ihre Ketten können aneinander vorbeigleiten, ohne zu zerreißen.',
            zh: '只有它们的链能彼此滑过而不断裂。',
            en: 'Only their chains can slide past each other without breaking.'
          }
        },
        {
          q: {
            de: 'Ein Pfannengriff soll heiß werden dürfen, ohne weich zu werden. Man nimmt …',
            zh: '锅柄受热时不能变软，应选用……',
            en: 'A pan handle may get hot but must not go soft. You use …'
          },
          options: [
            { de: 'Polyethen.', zh: '聚乙烯。', en: 'polyethene.' },
            { de: 'einen Thermoplast mit niedriger Schmelztemperatur.', zh: '熔点低的热塑性塑料。', en: 'a thermoplastic with a low melting temperature.' },
            { de: 'einen Duroplast.', zh: '热固性塑料。', en: 'a thermoset.' }
          ],
          answer: 2,
          explain: { de: 'Das dichte Netz hält die Form, bis der Stoff verkohlt.', zh: '密集的网络保持形状，直到材料炭化。', en: 'The dense network keeps the shape until the substance chars.' }
        },
        {
          q: {
            de: 'Beim Vulkanisieren gibt man Schwefel zu Naturkautschuk. Was bewirkt mehr Schwefel?',
            zh: '硫化时，在天然橡胶中加入硫。硫加得越多，效果是？',
            en: 'In vulcanisation sulfur is added to natural rubber. What does more sulfur do?'
          },
          options: [
            { de: 'mehr Verknüpfungen, das Gummi wird härter', zh: '连接点更多，橡胶更硬', en: 'more links, the rubber gets harder' },
            { de: 'kürzere Ketten, das Gummi wird flüssig', zh: '链更短，橡胶变成液体', en: 'shorter chains, the rubber becomes liquid' },
            { de: 'Das Gummi lässt sich danach schmelzen.', zh: '之后橡胶可以熔化。', en: 'The rubber can be melted afterwards.' }
          ],
          answer: 0,
          explain: {
            de: 'Schwefelbrücken verbinden die Ketten. Mit sehr viel Schwefel entsteht Hartgummi.',
            zh: '硫桥把链连接起来。硫很多时得到硬橡胶。',
            en: 'Sulfur bridges connect the chains. With a great deal of sulfur you get hard rubber.'
          }
        }
      ]
    }
  ]
});
