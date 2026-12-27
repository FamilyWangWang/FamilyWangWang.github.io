/* C-D28 · Polykondensation: Nylon und Polyester / 缩聚反应：尼龙与聚酯 / Polycondensation: nylon and polyester */
Lab.lesson({
  id: 'C-D28',
  requires: [{ src: 'sims/kunststoff3d.js', module: true }],
  sim: () => Sims.kunststoff3d({ mode: 'kette' }),
  steps: [
    {
      type: 'explain',
      sim: { typ: 'nylon', L: 0, reset: true, locked: ['typ', 'L'] },
      text: {
        de: 'Nylon entsteht aus zwei Sorten von Bausteinen. Die orangen Würfel tragen an beiden Enden eine Säuregruppe –COOH, die blauen Kugeln an beiden Enden eine Aminogruppe –NH₂.\n\nTreffen die beiden Gruppen zusammen, entsteht eine Amidbindung, und ein Molekül Wasser wird frei:\n\n<span class="formula">–COOH + H₂N– → –CO–NH– + H₂O</span>\n\nWeil jeder Baustein zwei Enden hat, kann die Kette wachsen. Eine Reaktion dieser Art heißt [[polykondensation]].',
        zh: '尼龙由两种单元构成。橙色方块两端各有一个羧基 –COOH，蓝色小球两端各有一个氨基 –NH₂。\n\n两种基团相遇时，形成酰胺键，并放出一个水分子：\n\n<span class="formula">–COOH + H₂N– → –CO–NH– + H₂O</span>\n\n每个单元都有两端，所以链可以增长。这类反应叫[[polykondensation]]。',
        en: 'Nylon is made from two kinds of building blocks. The orange cubes carry an acid group –COOH at both ends, the blue balls an amino group –NH₂ at both ends.\n\nWhen the two groups meet, an amide bond forms and a molecule of water is released:\n\n<span class="formula">–COOH + H₂N– → –CO–NH– + H₂O</span>\n\nBecause every block has two ends, the chain can grow. A reaction of this kind is called [[polykondensation]].'
      }
    },
    {
      type: 'predict',
      sim: { typ: 'nylon', L: 0, hide: true, locked: ['typ', 'L'] },
      text: {
        de: '40 Bausteine liegen bereit. Nun werden zufällig 20 Bindungen geknüpft. Wie viele Bausteine hat ein Molekül danach im Mittel?',
        zh: '有 40 个单元。现在随机形成 20 个键。之后每个分子平均有多少个单元？',
        en: '40 building blocks are ready. Now 20 bonds are formed at random. How many blocks does a molecule have on average afterwards?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '20', zh: '20', en: '20' }, { de: '10', zh: '10', en: '10' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { typ: 'nylon', L: 0, reset: true, locked: ['typ'] },
      text: {
        de: 'Prüfe es mit 20 Bindungen. Knüpfe dann weiter, bis die Moleküle im Mittel 10 Bausteine lang sind.',
        zh: '用 20 个键检验一下。然后继续形成键，直到分子平均有 10 个单元。',
        en: 'Check it with 20 bonds. Then go on until the molecules are 10 blocks long on average.'
      },
      goal: s => s.seen.includes('l:20') && s.seen.includes('l:36'),
      done: {
        de: '20 Bindungen: 20 Moleküle, im Mittel 2 Bausteine. Für 10 Bausteine braucht man 36 Bindungen, das sind 90 % Umsatz.',
        zh: '20 个键：20 个分子，平均 2 个单元。要达到 10 个单元，需要 36 个键，即 90 % 的转化率。',
        en: '20 bonds: 20 molecules, 2 blocks on average. For 10 blocks you need 36 bonds, that is 90% conversion.'
      }
    },
    {
      type: 'explain',
      sim: { typ: 'nylon', L: 36, locked: ['typ', 'L'] },
      text: {
        de: 'Jede neue Bindung macht aus zwei Molekülen eines. Aus N₀ Bausteinen werden beim Umsatz p also N₀ · (1 − p) Moleküle. Der mittlere Polymerisationsgrad ist\n\n<span class="formula">Xₙ = 1 / (1 − p)</span>\n\nDie Ketten bleiben lange kurz und werden erst ganz am Ende lang.',
        zh: '每个新键都使两个分子合成一个。因此，转化率为 p 时，N₀ 个单元变成 N₀ · (1 − p) 个分子。平均聚合度是\n\n<span class="formula">Xₙ = 1 / (1 − p)</span>\n\n链在很长时间里都很短，直到最后才变长。',
        en: 'Every new bond turns two molecules into one. So at conversion p, N₀ blocks become N₀ · (1 − p) molecules. The mean degree of polymerisation is\n\n<span class="formula">Xₙ = 1 / (1 − p)</span>\n\nThe chains stay short for a long time and get long only at the very end.'
      }
    },
    {
      type: 'predict',
      sim: { typ: 'pet', L: 38, hide: true, locked: ['typ', 'L'] },
      text: {
        de: 'Bei 95 % Umsatz sind die Ketten im Mittel 20 Bausteine lang. Welcher Umsatz ist für 100 Bausteine nötig?',
        zh: '转化率 95 % 时，链平均有 20 个单元。要达到 100 个单元，需要多大的转化率？',
        en: 'At 95% conversion the chains are 20 blocks long on average. What conversion is needed for 100 blocks?'
      },
      options: [{ de: '96 %', zh: '96 %', en: '96%' }, { de: '97,5 %', zh: '97.5 %', en: '97.5%' }, { de: '99 %', zh: '99 %', en: '99%' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { typ: 'pet', L: 30, reset: true, locked: [] },
      text: {
        de: 'Wechsle zu PET und verfolge die letzten Schritte: 38 und dann 39 Bindungen.',
        zh: '换成 PET，看看最后几步：先 38 个键，再 39 个键。',
        en: 'Switch to PET and follow the last steps: 38 and then 39 bonds.'
      },
      goal: s => s.typ === 'pet' && s.seen.includes('l:38') && s.seen.includes('l:39'),
      done: {
        de: 'Eine einzige Bindung mehr, und das Mittel springt von 20 auf 40. Zwei halbe Ketten sind zu einer ganzen geworden.',
        zh: '只多一个键，平均值就从 20 跳到 40。两段半链合成了一整条。',
        en: 'A single bond more, and the mean jumps from 20 to 40. Two half chains have become a whole one.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Worin unterscheidet sich die Polykondensation von der Polymerisation des Ethens?',
            zh: '缩聚反应与乙烯的加聚有什么不同？',
            en: 'How does polycondensation differ from the polymerisation of ethene?'
          },
          options: [
            { de: 'Es entstehen keine langen Ketten.', zh: '不生成长链。', en: 'No long chains form.' },
            {
              de: 'Bei jeder neuen Bindung wird ein kleines Molekül wie Wasser frei.',
              zh: '每形成一个键，就放出一个水这样的小分子。',
              en: 'With every new bond a small molecule such as water is released.'
            },
            { de: 'Sie braucht Moleküle mit C=C-Doppelbindungen.', zh: '它需要含有 C=C 双键的分子。', en: 'It needs molecules with C=C double bonds.' }
          ],
          answer: 1,
          explain: {
            de: 'Beim Ethen klappen nur Doppelbindungen auf, nichts wird abgespalten.',
            zh: '乙烯只是打开双键，没有放出任何东西。',
            en: 'With ethene only double bonds open, nothing is split off.'
          }
        },
        {
          q: { de: 'Wie groß ist Xₙ bei p = 0,98?', zh: 'p = 0.98 时，Xₙ 是多少？', en: 'How large is Xₙ at p = 0.98?' },
          options: [{ de: '98', zh: '98', en: '98' }, { de: '2', zh: '2', en: '2' }, { de: '50', zh: '50', en: '50' }],
          answer: 2,
          explain: { de: '1 / (1 − 0,98) = 1 / 0,02 = 50.', zh: '1 / (1 − 0.98) = 1 / 0.02 = 50。', en: '1 / (1 − 0.98) = 1 / 0.02 = 50.' }
        },
        {
          q: { de: 'Warum pumpt man bei der PET-Herstellung am Ende ein Vakuum?', zh: '制造 PET 时，为什么最后要抽真空？', en: 'Why is a vacuum applied at the end of making PET?' },
          options: [
            {
              de: 'um das abgespaltene kleine Molekül zu entfernen und so den Umsatz zu erhöhen',
              zh: '除去脱下的小分子，从而提高转化率',
              en: 'to remove the small molecule split off and so raise the conversion'
            },
            { de: 'damit das PET kalt wird', zh: '使 PET 变冷', en: 'so that the PET gets cold' },
            { de: 'damit die Ketten wieder zerfallen', zh: '使链重新断开', en: 'so that the chains fall apart again' }
          ],
          answer: 0,
          explain: {
            de: 'Die Veresterung ist ein Gleichgewicht. Nimmt man ein Produkt weg, läuft sie weiter.',
            zh: '酯化是平衡反应。拿走一种产物，反应就继续进行。',
            en: 'Esterification is an equilibrium. If you take away a product, it goes on.'
          }
        }
      ]
    }
  ]
});
