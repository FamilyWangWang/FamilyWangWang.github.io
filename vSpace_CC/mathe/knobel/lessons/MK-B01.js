/* MK-B01 · Das Schubfachprinzip: Socken im Dunkeln / 抽屉原理：黑暗中摸袜子 / The pigeonhole principle: socks in the dark */
Lab.lesson({
  id: 'MK-B01',
  requires: [{ src: 'sims/schubfach3d.js', module: true }],
  sim: () => Sims.schubfach3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'socken', f: 4, n: 0, locked: ['f', 'n'] },
      text: {
        de: 'Es ist dunkel. In der Schublade liegen sehr viele Socken in **4 Farben**, alle durcheinander. Du ziehst einzelne Socken heraus und siehst die Farbe erst draußen.\n\nDu willst nur eines: **ganz sicher** zwei Socken in derselben Farbe. Welche Farbe, ist dir egal.',
        zh: '天很黑。抽屉里有许多袜子，共 **4 种颜色**，全混在一起。你一只一只往外摸，拿到外面才看得见颜色。\n\n你只有一个要求：**保证**有两只颜色相同。是什么颜色都行。',
        en: 'It is dark. In the drawer there are very many socks in **4 colours**, all mixed up. You take out single socks and see the colour only outside.\n\nYou want just one thing: two socks of the same colour **for certain**. Which colour does not matter.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'socken', f: 4, n: 0, hide: true, locked: ['f', 'n'] },
      text: {
        de: 'Wie viele Socken musst du **mindestens** ziehen, damit ein gleichfarbiges Paar ganz sicher dabei ist?',
        zh: '**至少**要摸出几只，才能保证其中有两只同色？',
        en: 'What is the **smallest** number of socks you must take so that a pair of one colour is certain?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '5', zh: '5', en: '5' }, { de: '8', zh: '8', en: '8' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'socken', f: 4, n: 0, reset: true },
      text: {
        de: 'Hier läuft es immer **so ungünstig wie möglich**. Ziehe erst 4 und dann 5 Socken.',
        zh: '这里总是按**最倒霉的情况**发展。先摸 4 只，再摸 5 只。',
        en: 'Here things always go **as unluckily as possible**. Take 4 socks first and then 5.'
      },
      goal: s => s.seen.includes('s:4:4') && s.seen.includes('s:4:5'),
      done: {
        de: 'Mit viel Pech haben die ersten vier Socken vier verschiedene Farben. Für die fünfte ist dann keine neue Farbe mehr übrig.\n\nDenke dir für jede Farbe ein Fach. **5 Socken in 4 Fächern: In mindestens einem Fach liegen zwei.** Das ist das Schubfachprinzip.',
        zh: '运气很差时，前四只是四种不同的颜色。第五只就没有新颜色可选了。\n\n给每种颜色想象一个格子。**5 只袜子放进 4 个格子：至少有一个格子里有两只。** 这就是抽屉原理。',
        en: 'With a lot of bad luck the first four socks have four different colours. Then no new colour is left for the fifth.\n\nImagine a box for each colour. **5 socks in 4 boxes: at least one box holds two.** This is the pigeonhole principle.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'faecher', b: 13, v: 'gleich', hide: true, locked: ['b', 'v'] },
      text: {
        de: 'Jetzt kommen **13 Bälle** in **4 Fächer**, egal wie. Was ist immer richtig?',
        zh: '现在把 **13 个球**随意放进 **4 个格子**。哪句话总是对的？',
        en: 'Now **13 balls** go into **4 boxes**, no matter how. What is always true?'
      },
      options: [
        { de: 'In jedem Fach liegen mindestens 3.', zh: '每个格子至少有 3 个。', en: 'Every box holds at least 3.' },
        { de: 'In einem Fach liegen genau 4.', zh: '有一个格子恰好有 4 个。', en: 'One box holds exactly 4.' },
        { de: 'In mindestens einem Fach liegen 4 oder mehr.', zh: '至少有一个格子里有 4 个或更多。', en: 'At least one box holds 4 or more.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'faecher', b: 13, v: 'gleich', reset: true, locked: ['b'] },
      text: { de: 'Probiere mit den 13 Bällen **alle drei** Verteilungen.', zh: '用 13 个球试试**全部三种**放法。', en: 'Try **all three** ways of sharing with the 13 balls.' },
      goal: s => ['gleich', 'bunt', 'alle'].every(v => s.seen.includes('b:13:' + v)),
      done: {
        de: '4, 6 oder sogar 13 im vollsten Fach, aber nie weniger als 4. Der Grund: Mit höchstens 3 in jedem Fach kommt man nur auf 4 · 3 = 12 Bälle. Es sind aber 13.\n\nSo sieht ein kurzer **Beweis** aus: Man nimmt das Gegenteil an und stößt auf etwas Unmögliches.',
        zh: '最满的格子里有 4 个、6 个甚至 13 个，但绝不会少于 4 个。原因：如果每格最多 3 个，总共最多只有 4 × 3 = 12 个球，可球有 13 个。\n\n一个简短的**证明**就是这样：先假设相反的情况，然后得出不可能的结果。',
        en: '4, 6 or even 13 in the fullest box, but never fewer than 4. The reason: with at most 3 in each box you only get to 4 · 3 = 12 balls. But there are 13.\n\nThis is what a short **proof** looks like: you assume the opposite and run into something impossible.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', c: '', hide: true, locked: ['leer'] },
      text: {
        de: 'Auf 8 Karten stehen die Zahlen 1 bis 8. Du wählst Karten aus. Wie viele kannst du **höchstens** nehmen, ohne dass zwei davon zusammen 9 ergeben?',
        zh: '8 张卡片上写着 1 到 8。你来选卡片。**最多**能选几张，使其中任何两张之和都不是 9？',
        en: 'There are 8 cards with the numbers 1 to 8. You choose cards. How many can you take **at most** without two of them making 9 together?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'summe', c: '', reset: true },
      text: {
        de: 'Wähle **vier** Karten ohne ein 9er-Paar. Nimm danach eine **fünfte** dazu.',
        zh: '先选**四张**，其中没有两张之和为 9。然后再加**第五张**。',
        en: 'Choose **four** cards without a pair making 9. Then add a **fifth**.'
      },
      goal: s => s.seen.includes('vier') && s.seen.includes('fuenf'),
      done: {
        de: 'Die Fächer sind hier die **Paare** 1 + 8, 2 + 7, 3 + 6 und 4 + 5. Aus jedem Fach darf nur eine Karte kommen, also höchstens vier. Bei fünf Karten stammen zwei aus demselben Fach.\n\nDas ist der eigentliche Trick bei solchen Aufgaben: die **passenden Fächer** finden.',
        zh: '这里的格子是这些**数对**：1 + 8、2 + 7、3 + 6、4 + 5。每格只能取一张，所以最多四张。选五张，必有两张来自同一格。\n\n解这类题的关键就是：找到**合适的格子**。',
        en: 'Here the boxes are the **pairs** 1 + 8, 2 + 7, 3 + 6 and 4 + 5. Only one card may come from each box, so at most four. With five cards two come from the same box.\n\nThat is the real trick in such problems: finding the **right boxes**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'faecher', b: 13, v: 'bunt' },
      text: {
        de: '**So gehst du in einer Wettbewerbsaufgabe vor:**\n\n1. Was sind die **Gegenstände**, was sind die **Fächer**?\n2. Gibt es mehr Gegenstände als Fächer? Dann landen zwei im selben Fach.\n3. Zeige auch, dass eine kleinere Zahl **nicht** reicht. Ein Gegenbeispiel genügt.\n\nDer zweite Teil wird oft vergessen: 5 Socken reichen, aber 4 reichen nicht, denn es könnten vier verschiedene Farben sein.',
        zh: '**竞赛题可以这样做：**\n\n1. 哪些是**物品**，哪些是**格子**？\n2. 物品比格子多吗？那么必有两件在同一格。\n3. 还要说明更小的数**不够**。举一个反例就行。\n\n第二部分常被忘记：5 只袜子够了，但 4 只不够，因为可能是四种不同的颜色。',
        en: '**How to proceed in a competition problem:**\n\n1. What are the **objects**, what are the **boxes**?\n2. Are there more objects than boxes? Then two land in the same box.\n3. Also show that a smaller number is **not** enough. One counterexample will do.\n\nThe second part is often forgotten: 5 socks are enough, but 4 are not, because there could be four different colours.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In einem Raum sind 13 Personen. Was ist sicher?', zh: '房间里有 13 个人。哪件事是肯定的？', en: 'There are 13 people in a room. What is certain?' },
          options: [
            { de: 'Zwei haben im selben Monat Geburtstag.', zh: '有两人在同一个月过生日。', en: 'Two have their birthday in the same month.' },
            { de: 'Zwei haben am selben Tag Geburtstag.', zh: '有两人在同一天过生日。', en: 'Two have their birthday on the same day.' },
            { de: 'In jedem Monat hat jemand Geburtstag.', zh: '每个月都有人过生日。', en: 'Somebody has a birthday in every month.' }
          ],
          answer: 0,
          explain: { de: '13 Personen, 12 Monate als Fächer.', zh: '13 个人，12 个月作格子。', en: '13 people, 12 months as boxes.' }
        },
        {
          q: {
            de: 'In der Schublade sind viele Socken in 3 Farben. Wie viele musst du mindestens ziehen, um sicher ein gleichfarbiges Paar zu haben?',
            zh: '抽屉里有许多袜子，共 3 种颜色。至少摸几只，才保证有两只同色？',
            en: 'The drawer holds many socks in 3 colours. What is the smallest number you must take to have a pair of one colour for certain?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }],
          answer: 2,
          explain: { de: 'Eine mehr als die Zahl der Farben.', zh: '比颜色数多一只。', en: 'One more than the number of colours.' }
        },
        {
          q: {
            de: '21 Kinder verteilen sich auf 5 Gruppen. Wie viele Kinder hat die größte Gruppe **mindestens**?',
            zh: '21 个孩子分成 5 组。人数最多的组**至少**有几个孩子？',
            en: '21 children split into 5 groups. How many children does the largest group have **at least**?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
          answer: 1,
          explain: { de: 'Mit höchstens 4 je Gruppe wären es nur 20 Kinder.', zh: '如果每组最多 4 人，总共只有 20 个孩子。', en: 'With at most 4 per group there would only be 20 children.' }
        },
        {
          q: {
            de: 'Aus den Zahlen 1 bis 10 werden einige ausgewählt. Keine zwei dürfen zusammen 11 ergeben. Wie viele gehen höchstens?',
            zh: '从 1 到 10 中选一些数，任何两个之和都不能是 11。最多能选几个？',
            en: 'Some of the numbers 1 to 10 are chosen. No two may make 11 together. How many are possible at most?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }, { de: '9', zh: '9', en: '9' }],
          answer: 0,
          explain: {
            de: 'Die Fächer sind 1 + 10, 2 + 9, 3 + 8, 4 + 7 und 5 + 6, also fünf.',
            zh: '格子是 1 + 10、2 + 9、3 + 8、4 + 7、5 + 6，共五个。',
            en: 'The boxes are 1 + 10, 2 + 9, 3 + 8, 4 + 7 and 5 + 6, so five.'
          }
        }
      ]
    }
  ]
});
