/* R-B11 · Wann rostet Eisen? / 铁什么时候生锈？ / When does iron rust? */
Lab.lesson({
  id: 'R-B11',
  requires: [{ src: 'sims/versuch8_3d.js', module: true }],
  sim: () => Sims.versuch8_3d({ mode: 'rost' }),
  steps: [
    {
      type: 'explain',
      sim: { reihe: 'A', tag: 0, reset: true, locked: ['reihe', 'tag'] },
      text: {
        de: 'In vier Reagenzgläsern steckt je ein blanker Eisennagel:\n\n1: trockene Luft, mit einem Trockenmittel und einem Stopfen\n2: abgekochtes Wasser, darauf eine Ölschicht. Beim Kochen ist die gelöste Luft entwichen, das Öl hält neue Luft fern.\n3: Wasser, oben offen\n4: Salzwasser, oben offen\n\nNun wartet man 14 Tage.',
        zh: '四支试管里各有一枚光亮的铁钉：\n\n1：干燥空气，放有干燥剂，塞着塞子\n2：煮沸过的水，上面有一层油。煮沸时溶解的空气跑掉了，油又挡住了新的空气。\n3：水，上端敞开\n4：盐水，上端敞开\n\n然后等 14 天。',
        en: 'There is a shiny iron nail in each of four test tubes:\n\n1: dry air, with a drying agent and a stopper\n2: boiled water with a layer of oil on top. Boiling drove out the dissolved air, and the oil keeps new air away.\n3: water, open at the top\n4: salt water, open at the top\n\nNow you wait for 14 days.'
      }
    },
    {
      type: 'predict',
      sim: { reihe: 'A', tag: 0, hide: true, locked: ['reihe', 'tag'] },
      text: { de: 'Welche Nägel werden rosten?', zh: '哪些铁钉会生锈？', en: 'Which nails will rust?' },
      options: [
        { de: 'nur 3 und 4', zh: '只有 3 和 4', en: 'only 3 and 4' },
        { de: '2, 3 und 4, denn alle drei sind nass', zh: '2、3 和 4，因为这三个都是湿的', en: '2, 3 and 4, because all three are wet' },
        { de: 'alle vier', zh: '四个全部', en: 'all four' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { reihe: 'A', tag: 0, reset: true, locked: ['reihe'] },
      text: { de: 'Lass die Zeit laufen, bis Tag 14.', zh: '让时间走到第 14 天。', en: 'Let time run until day 14.' },
      goal: s => s.seen.includes('r:A:14'),
      done: {
        de: 'Glas 1 und 2: kein Rost. Glas 3: 79 % der Fläche. Glas 4: 99 %. Eisen braucht zum Rosten also **Wasser und Sauerstoff zugleich**. Salz macht es schneller.',
        zh: '试管 1 和 2：没有生锈。试管 3：79 % 的面积。试管 4：99 %。所以铁生锈**同时需要水和氧气**。盐会使它更快。',
        en: 'Tubes 1 and 2: no rust. Tube 3: 79% of the surface. Tube 4: 99%. So iron needs **water and oxygen at the same time** to rust. Salt makes it faster.'
      }
    },
    {
      type: 'explain',
      sim: { reihe: 'A', tag: 14, locked: ['reihe', 'tag'] },
      text: {
        de: 'Beim Rosten verbindet sich Eisen mit Sauerstoff und Wasser:\n\n**Eisen + Sauerstoff + Wasser → [[rost|Rost]]**\n\nDas ist eine langsame [[oxidation]]. Rost ist ein neuer Stoff: rotbraun, bröckelig und nicht mehr so fest wie Eisen. Er blättert ab, und darunter rostet es weiter.',
        zh: '生锈时，铁与氧气和水结合：\n\n**铁 + 氧气 + 水 → [[rost|铁锈]]**\n\n这是缓慢的[[oxidation]]。铁锈是一种新物质：红棕色、松脆，不像铁那样结实。它会一片片剥落，下面的铁继续生锈。',
        en: 'When it rusts, iron combines with oxygen and water:\n\n**iron + oxygen + water → [[rost|rust]]**\n\nThis is a slow [[oxidation]]. Rust is a new substance: reddish brown, crumbly and no longer as strong as iron. It flakes off, and underneath the rusting goes on.'
      }
    },
    {
      type: 'predict',
      sim: { reihe: 'B', tag: 0, hide: true, locked: ['reihe', 'tag'] },
      text: {
        de: 'Zweite Reihe, alles in Salzwasser. Nagel 3 ist lackiert, Nagel 4 mit Zink überzogen. Beide haben einen Kratzer bis aufs Eisen. Was geschieht am Kratzer?',
        zh: '第二组，全部在盐水中。3 号钉涂了漆，4 号钉镀了锌。两者都有一道划痕，露出了铁。划痕处会怎样？',
        en: 'Second series, all in salt water. Nail 3 is painted, nail 4 is coated with zinc. Both have a scratch down to the iron. What happens at the scratch?'
      },
      options: [
        { de: 'Beide rosten dort.', zh: '两者都在那里生锈。', en: 'Both rust there.' },
        { de: 'Nur der verzinkte Nagel rostet dort.', zh: '只有镀锌的钉子在那里生锈。', en: 'Only the zinc-coated nail rusts there.' },
        { de: 'Nur der lackierte Nagel rostet dort.', zh: '只有涂漆的钉子在那里生锈。', en: 'Only the painted nail rusts there.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { reihe: 'B', tag: 0, reset: true, locked: ['reihe'] },
      text: {
        de: 'Prüfe es: Warte wieder bis Tag 14 und sieh dir die Kratzer an.',
        zh: '检验一下：再等到第 14 天，看看划痕。',
        en: 'Check it: wait until day 14 again and look at the scratches.'
      },
      goal: s => s.seen.includes('r:B:14'),
      done: {
        de: 'Der Lack schützt nur, solange er dicht ist. Zink schützt sogar die zerkratzte Stelle, denn es reagiert leichter als Eisen und opfert sich.',
        zh: '漆只有完整时才起保护作用。锌连划伤的地方也能保护，因为它比铁更容易反应，牺牲了自己。',
        en: 'Paint protects only as long as it is unbroken. Zinc protects even the scratched place, because it reacts more easily than iron and sacrifices itself.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum wurde das Wasser in Glas 2 vorher gekocht?', zh: '为什么 2 号试管里的水要先煮沸？', en: 'Why was the water in tube 2 boiled first?' },
          options: [
            { de: 'damit es wärmer ist', zh: '使它更热', en: 'so that it is warmer' },
            { de: 'damit kein gelöster Sauerstoff mehr darin ist', zh: '使里面不再有溶解的氧气', en: 'so that there is no more dissolved oxygen in it' },
            { de: 'damit alle Keime tot sind', zh: '把细菌都杀死', en: 'so that all germs are dead' }
          ],
          answer: 1,
          explain: {
            de: 'In gewöhnlichem Wasser ist immer etwas Luft gelöst. Davon leben auch Fische.',
            zh: '普通的水里总溶有一些空气，鱼也靠它生活。',
            en: 'Ordinary water always has some air dissolved in it. Fish live on it too.'
          }
        },
        {
          q: {
            de: 'Welche beiden Gläser muss man vergleichen, um den Einfluss von **Salz** zu sehen?',
            zh: '要看出**盐**的影响，应该比较哪两支试管？',
            en: 'Which two tubes must you compare to see the effect of **salt**?'
          },
          options: [{ de: '1 und 4', zh: '1 和 4', en: '1 and 4' }, { de: '2 und 3', zh: '2 和 3', en: '2 and 3' }, { de: '3 und 4', zh: '3 和 4', en: '3 and 4' }],
          answer: 2,
          explain: { de: 'Sie unterscheiden sich nur im Salz. Alles andere ist gleich.', zh: '它们只有盐不同，其他都一样。', en: 'They differ only in the salt. Everything else is the same.' }
        },
        {
          q: {
            de: 'Was wiegt ein verrosteter Nagel mitsamt seinem Rost, verglichen mit vorher?',
            zh: '生锈的钉子连同铁锈一起称，和以前相比怎样？',
            en: 'What does a rusted nail weigh together with all its rust, compared with before?'
          },
          options: [{ de: 'mehr', zh: '更重', en: 'more' }, { de: 'weniger', zh: '更轻', en: 'less' }, { de: 'gleich viel', zh: '一样重', en: 'the same' }],
          answer: 0,
          explain: { de: 'Sauerstoff und Wasser sind dazugekommen.', zh: '增加了氧和水。', en: 'Oxygen and water have been added.' }
        }
      ]
    }
  ]
});
