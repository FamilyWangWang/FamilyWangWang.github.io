/* U-B02 · Die Mondphasen / 月相 / The phases of the Moon */
Lab.lesson({
  id: 'U-B02',
  requires: [{ src: 'sims/astro3d.js', module: true }],
  sim: () => Sims.astro3d({ mode: 'moon', ph: 90 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'moon', ph: 90, locked: ['ph'] },
      text: {
        de: 'Der Mond leuchtet nicht selbst, er wird von der Sonne beleuchtet. **Eine Hälfte** des Mondes ist immer hell: die, die zur Sonne zeigt.\n\nIn etwa 29,5 Tagen umläuft der Mond die Erde. Je nach seiner Stellung sehen wir von der Erde aus mehr oder weniger von seiner hellen Hälfte: Das sind die [[mondphase|Mondphasen]]. Die Skizze zeigt, wie der Mond von der Erde aus (Nordhalbkugel) aussieht.\n\nDie Grafik ist nicht maßstäblich: In Wirklichkeit ist der Mond etwa 30 Erddurchmesser entfernt, die Sonne 400-mal weiter.',
        zh: '月球自己不发光，它被太阳照亮。月球**总有一半**是亮的：朝向太阳的那一半。\n\n月球大约 29.5 天绕地球一周。根据它所处的位置，我们从地球上看到的亮面有多有少：这就是[[mondphase|月相]]。示意图显示从地球上（北半球）看到的月亮。\n\n图不是按比例画的：实际上月球离地球约 30 个地球直径远，太阳还要远 400 倍。',
        en: 'The Moon does not shine by itself; it is lit by the Sun. **One half** of the Moon is always bright: the half facing the Sun.\n\nThe Moon orbits the Earth in about 29.5 days. Depending on its position, we see more or less of its bright half from the Earth: these are the [[mondphase|phases of the Moon]]. The sketch shows how the Moon looks from the Earth (northern hemisphere).\n\nThe picture is not to scale: in reality the Moon is about 30 Earth diameters away, the Sun 400 times farther.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'moon', ph: 0, reset: true },
      text: {
        de: 'Bringe den Mond in die Stellung, in der wir ihn als **Vollmond** sehen.',
        zh: '把月球移到我们看到**满月**的位置。',
        en: 'Move the Moon to the position in which we see it as a **full moon**.'
      },
      goal: s => s.seen.includes('ph:180'),
      done: {
        de: 'Beim Vollmond steht der Mond der Sonne gegenüber, von der Erde aus gesehen. Wir blicken genau auf seine helle Hälfte. Der Vollmond geht auf, wenn die Sonne untergeht, und steht um Mitternacht am höchsten.',
        zh: '满月时，从地球上看，月球与太阳相对。我们正好看到它的整个亮面。满月在太阳落山时升起，午夜时位于最高处。',
        en: 'At full moon the Moon is opposite the Sun, as seen from the Earth. We look straight at its bright half. The full moon rises when the Sun sets and is highest at midnight.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'moon', ph: 180, hide: true, locked: ['ph'] },
      text: {
        de: 'Wo steht der Mond bei **Neumond**, wenn wir ihn gar nicht sehen?',
        zh: '**新月**时我们完全看不到月亮，这时月球在哪里？',
        en: 'Where is the Moon at **new moon**, when we cannot see it at all?'
      },
      options: [
        { de: 'Zwischen Erde und Sonne', zh: '在地球和太阳之间', en: 'Between the Earth and the Sun' },
        { de: 'Im Schatten der Erde', zh: '在地球的影子里', en: 'In the Earth\'s shadow' },
        { de: 'Hinter der Sonne', zh: '在太阳背后', en: 'Behind the Sun' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'moon', ph: 180, reset: true },
      text: {
        de: 'Überprüfe: Stelle den Neumond ein.',
        zh: '检验一下：调到新月。',
        en: 'Check: set the new moon.'
      },
      goal: s => s.seen.includes('ph:0'),
      done: {
        de: 'Der Mond steht zwischen Erde und Sonne und zeigt uns seine dunkle Seite. Außerdem steht er am Taghimmel nahe der Sonne und ginge in ihrem Licht unter. Der Erdschatten hat mit den Mondphasen nichts zu tun: Er trifft den Mond nur bei einer Mondfinsternis, und die gibt es nur bei Vollmond.',
        zh: '月球在地球和太阳之间，把暗面朝向我们。而且它在白天的天空中靠近太阳，即使有亮光也会被阳光淹没。地球的影子与月相无关：它只在月食时才落到月球上，而月食只发生在满月时。',
        en: 'The Moon is between the Earth and the Sun and shows us its dark side. Besides, it stands in the daytime sky near the Sun and would be lost in its glare. The Earth\'s shadow has nothing to do with the phases: it only falls on the Moon during a lunar eclipse, and that only happens at full moon.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'moon', ph: 45, locked: ['ph'] },
      text: {
        de: 'Der Mond läuft gegen den Uhrzeigersinn um die Erde (von Norden gesehen). Nach dem Neumond wird er jeden Abend etwas voller: Er **nimmt zu** und ist auf der Nordhalbkugel **rechts** beleuchtet. Nach dem Vollmond **nimmt er ab** und ist links beleuchtet.\n\nMerkregel: Sieht der Mond aus wie das ( eines kleinen **a**, nimmt er **a**b. Die rechts beleuchtete Sichel ) erinnert an ein altes Schreibschrift-**z**: Er nimmt **z**u.\n\nAuf der Südhalbkugel steht man „kopfüber“: Dort ist es genau umgekehrt.',
        zh: '从北方看，月球沿逆时针方向绕地球运行。新月之后，它每晚都更圆一点：它在**渐盈**，在北半球是**右边**亮。满月之后它**渐亏**，左边亮。\n\n记忆方法：农历上半月（初一到十五）月亮渐盈，右边亮，初七、初八前后是上弦月；农历下半月月亮渐亏，左边亮，二十二、二十三前后是下弦月。\n\n在南半球，人相当于“倒过来”看：情况正好相反。',
        en: 'The Moon goes round the Earth anticlockwise (seen from the north). After new moon it gets a little fuller every evening: it is **waxing** and in the northern hemisphere it is lit on the **right**. After full moon it is **waning** and lit on the left.\n\nA common memory aid: "DOC" – the waxing crescent looks like a D, then full O, the waning crescent looks like a C.\n\nIn the southern hemisphere people stand "upside down": there it is exactly the other way round.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'moon', ph: 45, hide: true, locked: ['ph'] },
      text: {
        de: 'Der **zunehmende Halbmond** (Mond 90° von der Sonne entfernt): Wann steht er am höchsten am Himmel? Tipp: Die Sonne steht um 12 Uhr am höchsten, der Vollmond (180°) um 24 Uhr.',
        zh: '**上弦月**（月球与太阳相距 90°）：它什么时候位于天空最高处？提示：太阳在 12 时最高，满月（180°）在 24 时最高。',
        en: 'The **first quarter** (Moon 90° from the Sun): when is it highest in the sky? Hint: the Sun is highest at 12:00, the full moon (180°) at 24:00.'
      },
      options: [
        { de: 'Gegen 18 Uhr', zh: '约 18 时', en: 'At about 18:00' },
        { de: 'Gegen 6 Uhr', zh: '约 6 时', en: 'At about 6:00' },
        { de: 'Gegen 12 Uhr', zh: '约 12 时', en: 'At about 12:00' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'moon', ph: 0, reset: true },
      text: {
        de: 'Überprüfe: Stelle den zunehmenden Halbmond ein.',
        zh: '检验一下：调到上弦月。',
        en: 'Check: set the first quarter.'
      },
      goal: s => s.seen.includes('ph:90'),
      done: {
        de: 'Er steht gegen 18 Uhr am höchsten, also am Abendhimmel im Süden, wenn die Sonne gerade untergeht. Pro 15° Abstand von der Sonne steht der Mond eine Stunde später am höchsten; jeden Tag rückt er etwa 12° weiter, also rund 50 Minuten.',
        zh: '它在约 18 时最高，也就是太阳刚落山时出现在南方的傍晚天空中。月球与太阳每相距 15°，它到达最高点的时间就晚一小时；月球每天前进约 12°，也就是大约 50 分钟。',
        en: 'It is highest at about 18:00, i.e. in the southern evening sky just as the Sun sets. For every 15° from the Sun the Moon is highest one hour later; each day it moves on by about 12°, i.e. roughly 50 minutes.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'moon', ph: 90, reset: true },
      text: {
        de: 'Stelle den **abnehmenden Halbmond** ein. Wann kann man ihn am besten sehen?',
        zh: '调到**下弦月**。什么时候最容易看到它？',
        en: 'Set the **last quarter**. When can you see it best?'
      },
      goal: s => s.seen.includes('ph:270'),
      done: {
        de: 'Der abnehmende Halbmond (270°) ist links beleuchtet und steht gegen 6 Uhr morgens am höchsten. Er geht etwa um Mitternacht auf: Man sieht ihn in der zweiten Nachthälfte und am Morgenhimmel, oft noch nach Sonnenaufgang.',
        zh: '下弦月（270°）左边亮，约早上 6 时位于最高处。它大约在午夜升起：可以在后半夜和早晨的天空中看到，日出后往往还能看见。',
        en: 'The last quarter (270°) is lit on the left and is highest at about 6:00 in the morning. It rises around midnight: you see it in the second half of the night and in the morning sky, often even after sunrise.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Kurz nach Sonnenuntergang siehst du im Westen eine schmale Mondsichel. Welche Phase ist es?', zh: '日落后不久，你在西方看到一弯细细的月牙。这是什么月相？', en: 'Shortly after sunset you see a thin crescent Moon in the west. Which phase is it?' },
          options: [{ de: 'Zunehmende Sichel', zh: '娥眉月（渐盈）', en: 'Waxing crescent' }, { de: 'Abnehmende Sichel', zh: '残月（渐亏）', en: 'Waning crescent' }, { de: 'Vollmond', zh: '满月', en: 'Full moon' }],
          answer: 0,
          explain: { de: 'Die Sichel steht nahe der untergehenden Sonne, östlich von ihr (45°): Sie ist ein paar Tage nach Neumond.', zh: '月牙靠近正在落下的太阳，位于其东侧（45°）：这是新月后几天。', en: 'The crescent is close to the setting Sun, east of it (45°): it is a few days after new moon.' }
        },
        {
          q: { de: 'Warum sehen wir Mondphasen?', zh: '为什么会有月相？', en: 'Why do we see phases of the Moon?' },
          options: [{ de: 'Wir sehen je nach Stellung des Mondes verschieden viel von seiner beleuchteten Hälfte.', zh: '根据月球位置的不同，我们看到它被照亮那一半的多少不同。', en: 'Depending on the Moon\'s position we see different amounts of its lit half.' }, { de: 'Der Erdschatten bedeckt einen Teil des Mondes.', zh: '地球的影子遮住了月球的一部分。', en: 'The Earth\'s shadow covers part of the Moon.' }, { de: 'Wolken verdecken einen Teil des Mondes.', zh: '云遮住了月球的一部分。', en: 'Clouds cover part of the Moon.' }],
          answer: 0,
          explain: { de: 'Die Hälfte zur Sonne ist immer hell; nur unser Blickwinkel ändert sich.', zh: '朝向太阳的一半总是亮的；变化的只是我们观察的角度。', en: 'The half facing the Sun is always bright; only our viewing angle changes.' }
        },
        {
          q: { de: 'Wann geht der Vollmond auf?', zh: '满月什么时候升起？', en: 'When does the full moon rise?' },
          options: [{ de: 'Etwa bei Sonnenuntergang', zh: '大约在日落时', en: 'About at sunset' }, { de: 'Etwa bei Sonnenaufgang', zh: '大约在日出时', en: 'About at sunrise' }, { de: 'Etwa mittags', zh: '大约在中午', en: 'About at noon' }],
          answer: 0,
          explain: { de: 'Er steht der Sonne gegenüber: Geht sie im Westen unter, geht er im Osten auf.', zh: '它与太阳相对：太阳在西方落下时，它从东方升起。', en: 'It is opposite the Sun: as the Sun sets in the west, the Moon rises in the east.' }
        },
        {
          q: { de: 'Wie viel Prozent der Mondscheibe sind bei einem Halbmond beleuchtet?', zh: '上弦月或下弦月时，月面有百分之几被照亮？', en: 'What percentage of the Moon\'s disc is lit at a quarter Moon?' },
          options: [{ de: '50 %', zh: '50 %', en: '50 %' }, { de: '25 %', zh: '25 %', en: '25 %' }, { de: '100 %', zh: '100 %', en: '100 %' }],
          answer: 0,
          explain: { de: 'Wir sehen die halbe Scheibe hell. Der Name „Viertel“ kommt daher, dass der Mond ein Viertel seines Umlaufs zurückgelegt hat.', zh: '我们看到半个月面是亮的。英语和德语叫“四分之一”，是因为月球走完了公转的四分之一。', en: 'We see half the disc lit. The name "quarter" comes from the Moon having completed a quarter of its orbit.' }
        }
      ]
    }
  ]
});
