/* Y-D03 · Antikörper: Millionen Schlüssel aus wenigen Teilen / 抗体：少数零件拼出百万把钥匙 / Antibodies: millions of keys from a few parts */
Lab.lesson({
  id: 'Y-D03',
  requires: [{ src: 'sims/antik3d.js', module: true }],
  sim: () => Sims.antik3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', v: 1, d: 2, j: 1, reset: true, locked: ['v', 'd', 'j'] },
      text: {
        de: 'Ein [[antikoerper|Antikörper]] sieht aus wie ein **Y**. An den beiden Spitzen haftet er an einem Erreger, aber nur, wenn die Form genau passt.\n\nJede Körperabwehrzelle vom Typ **B** stellt eine einzige Sorte her. Dein Körper hat viele Millionen Sorten, sogar gegen Erreger, die es noch gar nicht gibt. Der Mensch hat aber nur rund 20 000 Gene. Wie kann das gehen?',
        zh: '[[antikoerper|抗体]]的形状像字母 **Y**。两个尖端可以粘住病原体，但只有形状完全吻合才行。\n\n每个 **B** 细胞只生产一种抗体。你的身体里有几百万种，甚至能对付还没有出现过的病原体。可是人类只有大约 2 万个基因。这怎么可能？',
        en: 'An [[antikoerper|antibody]] looks like a **Y**. With its two tips it sticks to a germ, but only if the shape fits exactly.\n\nEvery defence cell of type **B** makes one single kind. Your body has many millions of kinds, even against germs that do not exist yet. But a human being has only about 20,000 genes. How is that possible?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', v: 1, d: 2, j: 1, reset: true },
      text: {
        de: 'Beim Reifen würfelt jede B-Zelle: Sie nimmt je ein **V-**, ein **D-** und ein **J-Stück** und klebt sie zusammen. Finde die Kombination, die zu diesem Erreger passt.',
        zh: '每个 B 细胞成熟时都会“掷骰子”：各取一个 **V**、一个 **D** 和一个 **J** 片段拼起来。找出与这个病原体吻合的组合。',
        en: 'While maturing every B cell throws dice: it takes one **V**, one **D** and one **J piece** and glues them together. Find the combination that fits this germ.'
      },
      goal: s => s.seen.includes('passt'),
      done: {
        de: 'V3, D1, J2. Hier genügten 9 Stücke für 4 · 3 · 2 = 24 verschiedene Antikörper. Die nicht gewählten Stücke dazwischen schneidet die Zelle aus ihrer DNA heraus. Sie kann danach nie mehr eine andere Sorte wählen.',
        zh: 'V3、D1、J2。这里 9 个片段就能组成 4 · 3 · 2 = 24 种抗体。没选中的中间片段会从这个细胞的 DNA 里剪掉，它以后再也不能换成别的组合。',
        en: 'V3, D1, J2. Here 9 pieces were enough for 4 · 3 · 2 = 24 different antibodies. The unchosen pieces in between are cut out of the cell’s DNA. After that it can never choose another kind.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', v: 1, d: 2, j: 1, hide: true, reset: true, locked: ['v', 'd', 'j'] },
      text: {
        de: 'Beim Menschen gibt es für die schwere Kette rund **40** V-, **23** D- und **6** J-Stücke. Wie viele verschiedene schwere Ketten lassen sich daraus bauen?',
        zh: '人类重链大约有 **40** 个 V、**23** 个 D 和 **6** 个 J 片段。能拼出多少种不同的重链？',
        en: 'In humans there are about **40** V, **23** D and **6** J pieces for the heavy chain. How many different heavy chains can be built from them?'
      },
      options: [{ de: '69', zh: '69', en: '69' }, { de: '920', zh: '920', en: '920' }, { de: '5520', zh: '5520', en: '5520' }],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'bau', v: 3, d: 1, j: 2 },
      text: {
        de: '40 · 23 · 6 = 5520. Dazu kommt die leichte Kette (hell) mit rund 320 Möglichkeiten. Zusammen sind das 5520 · 320, also fast **1,8 Millionen** Sorten aus nur etwa 150 Genstücken.\n\nAn den Klebestellen baut die Zelle noch zufällig Buchstaben ein. Damit steigt die Zahl auf viele Milliarden. Welche Sorte einmal gebraucht wird, weiß niemand im Voraus.',
        zh: '40 · 23 · 6 = 5520。再加上轻链（浅色）的大约 320 种可能，一共 5520 · 320，将近 **180 万**种，而基因片段只有约 150 个。\n\n在拼接处，细胞还会随机插入一些“字母”，种类数因此增加到许多亿。哪一种将来会派上用场，事先谁也不知道。',
        en: '40 · 23 · 6 = 5520. Then there is the light chain (pale) with about 320 possibilities. Together that makes 5520 · 320, almost **1.8 million** kinds from only about 150 gene pieces.\n\nAt the joints the cell also inserts letters at random. This raises the number to many billions. Nobody knows in advance which kind will one day be needed.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'klon', n: 0, hide: true, reset: true, locked: ['n'] },
      text: {
        de: 'Ein Erreger dringt ein. In deinem Blut schwimmen viele B-Zellen mit verschiedenen Antikörpern auf ihrer Oberfläche. Wie entstehen jetzt viele passende Antikörper?',
        zh: '病原体入侵了。血液里游着许多 B 细胞，表面带着不同的抗体。大量吻合的抗体是怎样产生的？',
        en: 'A germ gets in. Many B cells with different antibodies on their surface swim in your blood. How do many matching antibodies come about now?'
      },
      options: [
        { de: 'Alle B-Zellen vermehren sich gleich stark.', zh: '所有 B 细胞同样地增殖。', en: 'All B cells multiply equally.' },
        {
          de: 'Nur die Zelle, deren Antikörper schon zufällig passt, vermehrt sich.',
          zh: '只有抗体恰好吻合的那个细胞增殖。',
          en: 'Only the cell whose antibody already fits by chance multiplies.'
        },
        { de: 'Der Erreger formt die Antikörper so um, dass sie passen.', zh: '病原体把抗体改造成吻合的形状。', en: 'The germ reshapes the antibodies so that they fit.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'klon', n: 0, reset: true },
      text: {
        de: 'Lass die passende B-Zelle sich zehnmal teilen, zwei Teilungen pro Tag.',
        zh: '让吻合的 B 细胞分裂十次，每天两次。',
        en: 'Let the matching B cell divide ten times, two divisions per day.'
      },
      goal: s => s.seen.includes('c:10'),
      done: {
        de: 'Nach 5 Tagen sind aus einer Zelle 1024 geworden, alle mit demselben Antikörper. Viele werden zu Fabriken, die ihn ins Blut abgeben, einige bleiben als **Gedächtniszellen** übrig. Darum dauert die erste Abwehr mehrere Tage. Beim zweiten Mal steht schon eine ganze Truppe bereit.',
        zh: '5 天后，一个细胞变成了 1024 个，抗体全都相同。许多变成把抗体释放到血液里的工厂，一些留下来当**记忆细胞**。所以第一次防御要花好几天，第二次时已有一整队待命。',
        en: 'After 5 days one cell has become 1024, all with the same antibody. Many become factories that release it into the blood, some remain as **memory cells**. That is why the first defence takes several days. The second time a whole troop is already standing by.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Baukasten hat 5 V-, 4 D- und 3 J-Stücke. Wie viele Ketten aus je einem Stück sind möglich?',
            zh: '一个积木盒里有 5 个 V、4 个 D、3 个 J 片段。各取一个，能拼出多少种链？',
            en: 'A kit has 5 V, 4 D and 3 J pieces. How many chains with one piece of each are possible?'
          },
          options: [{ de: '60', zh: '60', en: '60' }, { de: '12', zh: '12', en: '12' }, { de: '125', zh: '125', en: '125' }],
          answer: 0,
          explain: { de: '5 · 4 · 3 = 60', zh: '5 · 4 · 3 = 60', en: '5 · 4 · 3 = 60' }
        },
        {
          q: { de: 'Woran erkennt ein Antikörper einen Erreger?', zh: '抗体靠什么识别病原体？', en: 'How does an antibody recognise a germ?' },
          options: [
            { de: 'an der Farbe', zh: '颜色', en: 'by its colour' },
            { de: 'an der Temperatur', zh: '温度', en: 'by its temperature' },
            { de: 'an der Form und Ladung einer Stelle auf seiner Oberfläche', zh: '病原体表面某处的形状和电荷', en: 'by the shape and charge of a spot on its surface' }
          ],
          answer: 2,
          explain: {
            de: 'Verändert der Erreger diese Stelle, passt der alte Antikörper schlechter. Deshalb gibt es jedes Jahr eine neue Grippeimpfung.',
            zh: '如果病原体改变了这个部位，旧抗体就不那么吻合了。所以每年都有新的流感疫苗。',
            en: 'If the germ changes this spot, the old antibody fits less well. That is why there is a new flu vaccination every year.'
          }
        },
        {
          q: {
            de: 'Was haben alle Nachkommen einer B-Zelle zunächst gemeinsam?',
            zh: '同一个 B 细胞的所有后代，起初有什么共同点？',
            en: 'What do all descendants of one B cell have in common at first?'
          },
          options: [
            { de: 'Sie stellen alle verschiedene Antikörper her.', zh: '生产各不相同的抗体。', en: 'They all make different antibodies.' },
            { de: 'Sie stellen denselben Antikörper her.', zh: '生产同一种抗体。', en: 'They make the same antibody.' },
            { de: 'Sie leben alle genau einen Tag.', zh: '都正好活一天。', en: 'They all live exactly one day.' }
          ],
          answer: 1,
          explain: {
            de: 'Sie haben dieselben zusammengeklebten Genstücke geerbt. Man nennt sie einen Klon.',
            zh: '它们继承了同样拼接好的基因片段，合称一个克隆。',
            en: 'They have inherited the same glued gene pieces. They are called a clone.'
          }
        }
      ]
    }
  ]
});
