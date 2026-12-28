/* GM-C03 · Bevölkerungspyramide / 人口金字塔 / Population pyramid */
Lab.lesson({
  id: 'GM-C03',
  requires: [{ src: 'sims/pyramide3d.js', module: true }],
  sim: () => Sims.pyramide3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lesen', land: 'deutschland', reset: true, locked: ['land'] },
      text: {
        de: 'Stell dir vor, alle Menschen eines Landes stellen sich nach dem Alter auf: Kinder unten, die Ältesten oben, Männer links, Frauen rechts. Das ist eine **[[bevoelkerungspyramide|Bevölkerungspyramide]]**.\n\nDie Breite zeigt, wie viel Prozent zu einer Altersgruppe gehören. Hier siehst du Deutschland. Suche deine eigene Gruppe: 10–19.',
        zh: '想象一个国家的所有人按年龄排好：孩子在最下面，最老的人在最上面，男左女右。这就是**[[bevoelkerungspyramide]]**。\n\n宽度表示这个年龄组占百分之几。这里是德国。找找你自己所在的组：10–19 岁。',
        en: 'Imagine all the people of a country lining up by age: children at the bottom, the oldest at the top, men on the left, women on the right. This is a **[[bevoelkerungspyramide]]**.\n\nThe width shows what percentage belongs to an age group. Here you see Germany. Look for your own group: 10–19.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lesen', land: 'niger', hide: true, locked: ['land'] },
      text: {
        de: 'In Niger in Westafrika bekommt eine Frau im Durchschnitt mehr als sechs Kinder. Wie viel Prozent der Menschen sind dort unter 20?',
        zh: '在西非的尼日尔，每位妇女平均生六个多孩子。那里 20 岁以下的人占多少？',
        en: 'In Niger in West Africa a woman has more than six children on average. What percentage of the people there are under 20?'
      },
      options: [{ de: 'etwa 20 %', zh: '约 20 %', en: 'about 20 %' }, { de: 'etwa 40 %', zh: '约 40 %', en: 'about 40 %' }, { de: 'fast 60 %', zh: '将近 60 %', en: 'almost 60 %' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lesen', land: 'brasilien', reset: true },
      text: {
        de: 'Vergleiche **alle vier** Länder. Wo ist die Form wirklich eine Pyramide?',
        zh: '比较**四个**国家。哪个国家的形状真的像金字塔？',
        en: 'Compare **all four** countries. Where is the shape really a pyramid?'
      },
      goal: s => ['niger', 'brasilien', 'deutschland', 'japan'].every(l => s.seen.includes('l:' + l)),
      done: {
        de: 'Nur Niger: 58 % sind unter 20, nur 4 % sind 60 oder älter. Brasilien wird unten schon schmaler. Deutschland hat einen Bauch bei 50–59, Japan ist oben breiter als unten: 35 % sind 60 oder älter. Die Form erzählt, wie viele Kinder in den letzten Jahrzehnten geboren wurden.',
        zh: '只有尼日尔：58 % 的人不到 20 岁，60 岁以上只有 4 %。巴西的底部已经变窄。德国在 50–59 岁处鼓起来，日本则上宽下窄：60 岁以上占 35 %。形状告诉我们过去几十年出生了多少孩子。',
        en: 'Only Niger: 58 % are under 20 and only 4 % are 60 or older. Brazil is already getting narrower at the bottom. Germany has a bulge at 50–59, and Japan is wider at the top than at the bottom: 35 % are 60 or older. The shape tells how many children were born in recent decades.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lesen', land: 'deutschland', locked: ['land'] },
      text: {
        de: 'Woher kommt der Bauch in Deutschland? In den 1960er-Jahren wurden besonders viele Kinder geboren, die **Babyboomer**. Dieser Berg wandert seither jedes Jahr ein Stück nach oben. Bald gehen sie alle in Rente.\n\nAuch Einwanderung und Kriege hinterlassen Spuren. Eine Bevölkerungspyramide ist also ein Geschichtsbuch.',
        zh: '德国的“肚子”是怎么来的？20 世纪 60 年代出生的孩子特别多，叫**婴儿潮一代**。从那时起，这个鼓包每年往上移一点。很快他们都要退休了。\n\n移民和战争也会留下痕迹。所以人口金字塔就像一本历史书。',
        en: 'Where does the bulge in Germany come from? In the 1960s especially many children were born, the **baby boomers**. Since then this bulge has moved up a little every year. Soon they will all retire.\n\nImmigration and wars leave traces as well. So a population pyramid is a history book.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zukunft', kinder: 2, jahr: 0, hide: true, locked: ['kinder', 'jahr'] },
      text: {
        de: 'Ein Modell-Land hat 80 Millionen Einwohner. Ab heute bekommt jede Frau genau 2 Kinder. Was passiert auf lange Sicht mit der Einwohnerzahl?',
        zh: '一个模型国家有 8000 万人。从今天起，每位妇女正好生 2 个孩子。长期来看，人口会怎样？',
        en: 'A model country has 80 million inhabitants. From today every woman has exactly 2 children. What happens to the population in the long run?'
      },
      options: [
        { de: 'Sie bleibt ungefähr gleich.', zh: '大致不变。', en: 'It stays about the same.' },
        { de: 'Sie verdoppelt sich.', zh: '翻一倍。', en: 'It doubles.' },
        { de: 'Sie halbiert sich.', zh: '减少一半。', en: 'It halves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zukunft', kinder: 2, jahr: 0, reset: true },
      text: {
        de: 'Lass bei **1**, **2** und **3** Kindern je **80 Jahre** vergehen und vergleiche.',
        zh: '分别在 **1**、**2**、**3** 个孩子时过去 **80 年**，比较结果。',
        en: 'Let **80 years** pass with **1**, **2** and **3** children each and compare.'
      },
      goal: s => ['1:80', '2:80', '3:80'].every(x => s.seen.includes('z:' + x)),
      done: {
        de: 'Bei 2 Kindern bleiben es rund 84 Millionen. Bei 1 Kind sind es nur noch 31 Millionen, und mehr als die Hälfte ist 60 oder älter. Bei 3 Kindern sind es 187 Millionen. Kleine Unterschiede in den Familien verändern ein ganzes Land. Das Modell rechnet ohne Zuwanderung.',
        zh: '2 个孩子时保持在约 8400 万。1 个孩子时只剩 3100 万，一半以上是 60 岁以上的人。3 个孩子时达到 1.87 亿。家庭里的小差别会改变整个国家。这个模型没有计算移民。',
        en: 'With 2 children it stays at about 84 million. With 1 child there are only 31 million left, and more than half are 60 or older. With 3 children there are 187 million. Small differences in families change a whole country. The model leaves out immigration.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zukunft', kinder: 1, jahr: 40, locked: ['kinder', 'jahr'] },
      text: {
        de: 'Junge und alte Länder haben verschiedene Aufgaben. In Niger braucht man jedes Jahr neue Schulen und Arbeitsplätze. In Japan und Deutschland müssen weniger Berufstätige für mehr Rentner sorgen, und es fehlen Pflegekräfte.\n\nWeltweit bekommen Frauen im Schnitt nur noch gut 2 Kinder, 1960 waren es noch etwa 5. Bessere Medizin, Schule für Mädchen und Familienplanung haben das verändert.',
        zh: '年轻的国家和老龄化的国家面临不同的任务。尼日尔每年都需要新的学校和工作岗位。在日本和德国，较少的上班族要供养更多退休的人，护理人员也不够。\n\n现在全世界平均每位妇女只生 2 个多孩子，1960 年还是约 5 个。医疗进步、女孩上学和计划生育带来了这种变化。',
        en: 'Young and old countries have different tasks. Niger needs new schools and jobs every year. In Japan and Germany fewer working people have to provide for more pensioners, and there is a shortage of carers.\n\nWorldwide women now have only a little over 2 children on average, while in 1960 it was still about 5. Better medicine, school for girls and family planning have changed this.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Pyramide ist unten sehr breit und oben ganz spitz. Was weißt du über das Land?',
            zh: '一个人口金字塔底部很宽，顶部很尖。这个国家怎样？',
            en: 'A pyramid is very wide at the bottom and very pointed at the top. What do you know about the country?'
          },
          options: [
            { de: 'Es gibt viele Rentner.', zh: '退休的人很多。', en: 'There are many pensioners.' },
            { de: 'Es werden viele Kinder geboren.', zh: '出生的孩子很多。', en: 'Many children are born.' },
            { de: 'Es ist sehr groß.', zh: '国土很大。', en: 'It is very large.' }
          ],
          answer: 1,
          explain: { de: 'Die unterste Stufe sind die Jüngsten.', zh: '最下面一层是最小的孩子。', en: 'The lowest step are the youngest.' }
        },
        {
          q: {
            de: '2024 ist der Bauch bei 50–59 Jahren. Wo liegt er 2044?',
            zh: '2024 年鼓包在 50–59 岁。2044 年会在哪里？',
            en: 'In 2024 the bulge is at 50–59 years. Where will it be in 2044?'
          },
          options: [
            { de: 'bei 30–39', zh: '30–39 岁', en: 'at 30–39' },
            { de: 'immer noch bei 50–59', zh: '仍在 50–59 岁', en: 'still at 50–59' },
            { de: 'bei 70–79', zh: '70–79 岁', en: 'at 70–79' }
          ],
          answer: 2,
          explain: { de: 'Alle werden in 20 Jahren 20 Jahre älter.', zh: '20 年后，每个人都大了 20 岁。', en: 'In 20 years everyone gets 20 years older.' }
        },
        {
          q: {
            de: 'Warum genügt 1 Kind pro Frau nicht, um die Einwohnerzahl zu halten?',
            zh: '为什么每位妇女只生 1 个孩子不能维持人口？',
            en: 'Why is 1 child per woman not enough to keep the population stable?'
          },
          options: [
            { de: 'Ein Kind ersetzt nur einen von zwei Elternteilen.', zh: '一个孩子只能代替父母两人中的一个。', en: 'One child replaces only one of two parents.' },
            { de: 'Kinder ziehen immer weg.', zh: '孩子总会搬走。', en: 'Children always move away.' },
            { de: 'Die Menschen werden kleiner.', zh: '人会变矮。', en: 'People get smaller.' }
          ],
          answer: 0,
          explain: { de: 'Jede Generation wäre nur halb so groß wie die vorige.', zh: '每一代人只有上一代的一半。', en: 'Each generation would be only half as large as the one before.' }
        }
      ]
    }
  ]
});
