/* L-C06 · Mendels Erbsen / 孟德尔的豌豆 / Mendel’s peas */
Lab.lesson({
  id: 'L-C06',
  requires: [{ src: 'sims/mendel3d.js', module: true }],
  sim: () => Sims.mendel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { a: 0, b: 2, n: 0, reset: true, locked: ['a', 'b', 'mehr', 'neu'] },
      text: {
        de: 'Um 1860 kreuzte der Mönch Gregor Mendel in Brünn Tausende Erbsenpflanzen und zählte die Nachkommen. So fand er die ersten Regeln der Vererbung.\n\nJede Pflanze hat zu jedem Merkmal **zwei** Erbanlagen, eine von jedem Elternteil. Solche Varianten eines Gens heißen [[allel|Allele]]. **G** macht gelbe Erbsen, **g** grüne. Die linke Pflanze hat GG, die rechte gg.',
        zh: '1860 年前后，修道士孟德尔在布尔诺让几千株豌豆杂交，并数出后代的数目。他由此发现了最早的遗传规律。\n\n每株植物对每种性状都有**两份**遗传信息，各来自一个亲本。同一基因的不同版本叫[[allel]]。**G** 使豌豆变黄，**g** 使豌豆变绿。左边的植株是 GG，右边的是 gg。',
        en: 'Around 1860 the monk Gregor Mendel crossed thousands of pea plants in Brno and counted the offspring. In this way he found the first rules of heredity.\n\nEach plant has **two** pieces of genetic information for each trait, one from each parent. Such variants of a gene are called [[allel]]s. **G** makes yellow peas, **g** green ones. The left plant has GG, the right one gg.'
      }
    },
    {
      type: 'predict',
      sim: { a: 0, b: 2, n: 0, hide: true, reset: true, locked: ['a', 'b', 'mehr', 'neu'] },
      text: {
        de: 'GG wird mit gg gekreuzt. Jede Keimzelle enthält nur eines der beiden Allele. Welche Kombination haben die Nachkommen?',
        zh: 'GG 与 gg 杂交。每个生殖细胞只含两个等位基因中的一个。后代是什么组合？',
        en: 'GG is crossed with gg. Each germ cell contains only one of the two alleles. Which combination do the offspring have?'
      },
      options: [
        { de: 'die Hälfte GG, die Hälfte gg', zh: '一半 GG，一半 gg', en: 'half GG, half gg' },
        { de: 'alle Gg', zh: '全部是 Gg', en: 'all Gg' },
        { de: 'alle GGgg', zh: '全部是 GGgg', en: 'all GGgg' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { a: 0, b: 2, n: 0, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Ernte mindestens 40 Erbsen aus dieser Kreuzung und sieh dir ihre Farbe an.',
        zh: '从这次杂交中至少收 40 粒豌豆，看看它们的颜色。',
        en: 'Harvest at least 40 peas from this cross and look at their colour.'
      },
      goal: s => s.n >= 40 && s.a === 0 && s.b === 2,
      done: {
        de: 'Alle sind gelb, obwohl jede auch ein g in sich trägt. Gelb ist [[dominant]]: Ein einziges G genügt. Grün ist [[rezessiv]]: Es zeigt sich nur bei gg.',
        zh: '全部是黄色，虽然每粒都带有一个 g。黄色是[[dominant]]：只要有一个 G 就够了。绿色是[[rezessiv]]：只有 gg 才显出来。',
        en: 'All are yellow, although each also carries a g. Yellow is [[dominant]]: a single G is enough. Green is [[rezessiv]]: it shows only with gg.'
      }
    },
    {
      type: 'predict',
      sim: { a: 1, b: 1, n: 0, hide: true, reset: true, locked: ['a', 'b', 'mehr', 'neu'] },
      text: {
        de: 'Nun werden zwei dieser gelben Gg-Pflanzen miteinander gekreuzt. Welche Farben erwartest du bei sehr vielen Erbsen?',
        zh: '现在让两株这样的黄色 Gg 植株杂交。豌豆数量很多时，你预计会有哪些颜色？',
        en: 'Now two of these yellow Gg plants are crossed with each other. Which colours do you expect among very many peas?'
      },
      options: [
        { de: 'etwa drei Viertel gelb, ein Viertel grün', zh: '约四分之三黄色，四分之一绿色', en: 'about three quarters yellow, one quarter green' },
        { de: 'nur gelbe', zh: '全是黄色', en: 'only yellow ones' },
        { de: 'etwa zur Hälfte gelb, zur Hälfte grün', zh: '约一半黄色，一半绿色', en: 'about half yellow, half green' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { a: 1, b: 1, n: 0, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Ernte 200 Erbsen. Achte darauf, wie sich der Anteil der gelben ändert, während es mehr werden.',
        zh: '收 200 粒豌豆。注意随着数量增加，黄色的比例怎样变化。',
        en: 'Harvest 200 peas. Watch how the share of yellow ones changes as their number grows.'
      },
      goal: s => s.a === 1 && s.b === 1 && s.n >= 200,
      done: {
        de: 'Am Anfang schwankt der Anteil, bei 200 Erbsen liegt er mit 77 % nahe an 75 %. Der Zufall gleicht sich bei großen Zahlen aus. Genau deshalb zählte Mendel so viele.',
        zh: '开始时比例会波动，到 200 粒时是 77 %，接近 75 %。数量大时，偶然的偏差会相互抵消。所以孟德尔才数了那么多。',
        en: 'At first the share fluctuates; with 200 peas it is 77 %, close to 75 %. With large numbers chance evens out. This is exactly why Mendel counted so many.'
      }
    },
    {
      type: 'task',
      sim: { a: 0, b: 1, n: 0, reset: true, locked: [] },
      text: {
        de: 'Finde zwei Eltern, bei denen **die Hälfte** der Nachkommen grün zu erwarten ist, und ernte mindestens 100 Erbsen.',
        zh: '找出两个亲本，使后代中预期有**一半**是绿色，并至少收 100 粒。',
        en: 'Find two parents for which **half** of the offspring can be expected to be green, and harvest at least 100 peas.'
      },
      goal: s => s.n >= 100 && ((s.a === 1 && s.b === 2) || (s.a === 2 && s.b === 1)),
      done: {
        de: 'Gg mit gg. So kann man eine gelbe Pflanze testen: Bekommt sie mit einer grünen auch grüne Nachkommen, trägt sie ein verstecktes g.',
        zh: 'Gg 与 gg。用这个办法可以检验一株黄色的植株：它与绿色的杂交后如果有绿色后代，就说明它带有隐藏的 g。',
        en: 'Gg with gg. In this way you can test a yellow plant: if it has green offspring with a green one, it carries a hidden g.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Erbse ist gelb. Was weißt du sicher über ihre Allele?',
            zh: '一粒豌豆是黄色的。关于它的等位基因，你能肯定什么？',
            en: 'A pea is yellow. What do you know for certain about its alleles?'
          },
          options: [
            { de: 'Sie hat GG.', zh: '它是 GG。', en: 'It has GG.' },
            { de: 'Sie hat Gg.', zh: '它是 Gg。', en: 'It has Gg.' },
            { de: 'Sie hat mindestens ein G.', zh: '它至少有一个 G。', en: 'It has at least one G.' }
          ],
          answer: 2,
          explain: {
            de: 'GG und Gg sehen gleich aus. Von außen kann man sie nicht unterscheiden.',
            zh: 'GG 和 Gg 看起来一样，从外表分不出来。',
            en: 'GG and Gg look the same. They cannot be told apart from the outside.'
          }
        },
        {
          q: {
            de: 'Zwei grüne Erbsenpflanzen werden gekreuzt. Welche Farbe haben die Nachkommen?',
            zh: '两株绿色豌豆杂交。后代是什么颜色？',
            en: 'Two green pea plants are crossed. What colour are the offspring?'
          },
          options: [
            { de: 'alle grün', zh: '全部绿色', en: 'all green' },
            { de: 'drei Viertel grün, ein Viertel gelb', zh: '四分之三绿色，四分之一黄色', en: 'three quarters green, one quarter yellow' },
            { de: 'alle gelb', zh: '全部黄色', en: 'all yellow' }
          ],
          answer: 0,
          explain: {
            de: 'Beide Eltern sind gg. Es gibt kein G, das weitergegeben werden könnte.',
            zh: '双亲都是 gg，没有 G 可以传下去。',
            en: 'Both parents are gg. There is no G that could be passed on.'
          }
        },
        {
          q: {
            de: 'Aus Gg mal Gg werden genau 4 Erbsen geerntet. Welche Aussage stimmt?',
            zh: 'Gg 与 Gg 杂交，只收了 4 粒豌豆。哪句话正确？',
            en: 'Exactly 4 peas are harvested from Gg times Gg. Which statement is right?'
          },
          options: [
            { de: 'Es sind immer genau 3 gelbe und 1 grüne.', zh: '一定正好是 3 粒黄、1 粒绿。', en: 'There are always exactly 3 yellow and 1 green.' },
            {
              de: '3 gelbe und 1 grüne sind am wahrscheinlichsten, es kann aber auch anders kommen.',
              zh: '3 黄 1 绿的可能性最大，但也可能是别的结果。',
              en: '3 yellow and 1 green are most likely, but it can also turn out differently.'
            },
            { de: 'Eine grüne ist unmöglich.', zh: '不可能有绿色。', en: 'A green one is impossible.' }
          ],
          answer: 1,
          explain: {
            de: 'Jede Erbse entsteht unabhängig mit 25 % Wahrscheinlichkeit für Grün. Vier gelbe kommen in etwa einem Drittel der Fälle vor.',
            zh: '每粒豌豆都独立形成，绿色的概率是 25 %。四粒全黄的情况约占三分之一。',
            en: 'Each pea arises independently with a 25 % probability of green. Four yellow ones occur in about a third of the cases.'
          }
        }
      ]
    }
  ]
});
