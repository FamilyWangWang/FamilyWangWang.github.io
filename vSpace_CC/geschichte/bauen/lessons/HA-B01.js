/* HA-B01 · Die Burg: Warum stehen Türme vor der Mauer? / 城堡：塔楼为什么凸出在墙外？ / The castle: why do towers stand in front of the wall? */
Lab.lesson({
  id: 'HA-B01',
  requires: [{ src: 'sims/burg3d.js', module: true }],
  sim: () => Sims.burg3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'winkel', form: 'ohne', reset: true, locked: ['form'] },
      text: {
        de: 'Zwei Verteidiger stehen oben auf der Mauer. Sie beobachten, wer unten herankommt.\n\nIm Modell kann sich niemand weit hinauslehnen: Wer sich vorbeugt, wird selbst getroffen.',
        zh: '两名守卫站在城墙上，观察谁从下面靠近。\n\n模型里谁也不能把身子探出去太远：探出去的人自己会被射中。',
        en: 'Two defenders stand on top of the wall. They watch who comes near below.\n\nIn the model nobody can lean out far: whoever bends forward gets hit.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'winkel', form: 'ohne', hide: true, locked: ['form'] },
      text: {
        de: 'Die Mauer ist gerade, ohne Turm. Wo ist ein Angreifer für die Verteidiger oben **unsichtbar**?',
        zh: '城墙是直的，没有塔楼。攻城者在哪里会让上面的守卫**看不见**？',
        en: 'The wall is straight, without a tower. Where is an attacker **invisible** to the defenders above?'
      },
      options: [
        { de: 'dicht am Fuß der Mauer', zh: '紧贴墙脚的地方', en: 'close to the foot of the wall' },
        { de: 'zehn Meter vor der Mauer', zh: '墙前十米处', en: 'ten metres in front of the wall' },
        { de: 'nirgends', zh: '没有这样的地方', en: 'nowhere' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'winkel', form: 'ohne', reset: true },
      text: {
        de: 'Baue in die Mitte einen **eckigen** Turm, der vor die Mauer ragt. Wie viel rotes Feld bleibt?',
        zh: '在中间建一座凸出墙外的**方形**塔楼。红色区域还剩多少？',
        en: 'Build a **square** tower in the middle that sticks out from the wall. How much red ground is left?'
      },
      goal: s => s.seen.includes('w:eckig'),
      done: {
        de: 'Von 60 m² bleiben gut 7 m². Vom Turm aus schaut man **an der Mauer entlang** und sieht jeden, der sich an ihren Fuß drückt. Nur vor der Stirnseite des Turms selbst ist noch ein Streifen, den niemand sieht.',
        zh: '从 60 m² 减到 7 m² 多一点。站在塔楼上，可以**沿着墙面看过去**，贴在墙脚的人一个也跑不掉。只有塔楼自己的正前方，还剩一条谁也看不见的地带。',
        en: 'Of 60 m² a good 7 m² are left. From the tower people look **along the wall** and see everyone who presses against its foot. Only in front of the tower itself is there still a strip that nobody sees.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'winkel', form: 'eckig', reset: true },
      text: { de: 'Mach den Turm **rund**.', zh: '把塔楼改成**圆形**。', en: 'Make the tower **round**.' },
      goal: s => s.seen.includes('w:rund'),
      done: {
        de: 'Fast nichts bleibt übrig. Die Blicke der beiden Verteidiger streifen am runden Turm vorbei und treffen sich dicht vor ihm. Solche Flächen, die niemand sieht, heißen **toter Winkel**.',
        zh: '几乎没有了。两名守卫的视线擦着圆塔过去，在塔前很近的地方就相交了。这种谁也看不见的地方叫**死角**。',
        en: 'Almost nothing is left. The lines of sight of the two defenders graze past the round tower and meet close in front of it. Ground that nobody can see is called **dead ground**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'leiter', h: 6, hide: true, locked: ['h'] },
      text: {
        de: 'Eine Leiter lehnt immer gleich steil an. Die Mauer wird **doppelt** so hoch gebaut. Wie lang muss die Leiter nun sein?',
        zh: '梯子总是以同样的角度靠着。城墙加高到**两倍**。梯子现在要多长？',
        en: 'A ladder always leans at the same angle. The wall is built **twice** as high. How long must the ladder be now?'
      },
      options: [
        { de: 'genauso lang', zh: '一样长', en: 'just as long' },
        { de: 'doppelt so lang', zh: '两倍长', en: 'twice as long' },
        { de: 'viermal so lang', zh: '四倍长', en: 'four times as long' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'leiter', h: 6, reset: true },
      text: { de: 'Vergleiche eine Mauer von **6 m** mit einer von **12 m**.', zh: '比较 **6 m** 和 **12 m** 高的城墙。', en: 'Compare a wall of **6 m** with one of **12 m**.' },
      goal: s => s.seen.includes('l:6') && s.seen.includes('l:12'),
      done: {
        de: '6,4 m und 12,8 m. Eine Leiter von fast 13 m ist schwer und biegt sich durch. Viele Menschen müssen sie tragen und aufrichten, während von oben geschossen wird.',
        zh: '6.4 m 和 12.8 m。将近 13 m 的梯子又重又会弯。得有许多人抬着它、把它竖起来，而上面一直有人射箭。',
        en: '6.4 m and 12.8 m. A ladder of almost 13 m is heavy and bends. Many people must carry it and set it up while they are being shot at from above.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vorrat', men: 200, hide: true, locked: ['men'] },
      text: {
        de: 'In der Burg liegen 12 000 kg Korn. Jeder isst 1 kg am Tag. Bei **200** Menschen reicht das 60 Tage. Und bei nur **40** Menschen?',
        zh: '城堡里存着 12 000 kg 粮食，每人每天吃 1 kg。**200** 人能吃 60 天。如果只有 **40** 人呢？',
        en: 'In the castle there are 12,000 kg of grain. Everyone eats 1 kg a day. With **200** people it lasts 60 days. And with only **40** people?'
      },
      options: [{ de: '60 Tage', zh: '60 天', en: '60 days' }, { de: '120 Tage', zh: '120 天', en: '120 days' }, { de: '300 Tage', zh: '300 天', en: '300 days' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'vorrat', men: 200, reset: true },
      text: {
        de: 'Mit höchstens wie vielen Menschen hält die Burg **200 Tage** durch?',
        zh: '最多多少人，城堡才能坚持 **200 天**？',
        en: 'With at most how many people does the castle hold out for **200 days**?'
      },
      goal: s => s.seen.includes('v:60'),
      done: {
        de: 'Mit 60. Deshalb war eine kleine Besatzung kein Nachteil: Wenige Menschen konnten eine gute Burg halten und aßen langsam. Angreifer draußen mussten viel mehr Leute satt bekommen.',
        zh: '60 人。所以守军少并不吃亏：几十个人就能守住一座好城堡，粮食也消耗得慢。城外的攻城者要喂饱的人多得多。',
        en: 'With 60. That is why a small garrison was no disadvantage: a few people could hold a good castle and ate slowly. The attackers outside had to feed many more.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'winkel', form: 'rund' },
      text: {
        de: 'Runde Türme haben noch einen Vorteil: Sie haben keine **Ecke**. Als König Johann 1215 die Burg Rochester in England belagerte, ließ er unter einer Ecke des großen Turms einen Gang graben, bis sie einstürzte. Beim Wiederaufbau wurde diese Ecke rund.\n\nDie meisten Burgen wurden übrigens nie gestürmt. Oft gab man auf, weil Essen oder Wasser ausgingen.',
        zh: '圆塔还有一个好处：没有**角**。1215 年英格兰国王约翰围攻罗切斯特城堡时，派人在大塔楼的一个角下面挖地道，直到那个角塌下来。重建时，这个角就修成了圆的。\n\n其实大多数城堡从没被强攻过。守军投降，往往是因为粮食或水用完了。',
        en: 'Round towers have another advantage: they have no **corner**. When King John besieged Rochester Castle in England in 1215, he had a tunnel dug under one corner of the great tower until it collapsed. When it was rebuilt, this corner was made round.\n\nBy the way, most castles were never stormed. People often gave up because food or water ran out.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ragt ein Turm aus der Mauer heraus?', zh: '塔楼为什么要凸出墙外？', en: 'Why does a tower stick out of the wall?' },
          options: [
            { de: 'Damit man an der Mauer entlangsehen kann.', zh: '为了能沿着墙面看过去。', en: 'So that people can look along the wall.' },
            { de: 'Damit die Mauer weniger Steine braucht.', zh: '为了让城墙少用石头。', en: 'So that the wall needs fewer stones.' },
            { de: 'Damit der Wind die Mauer nicht umwirft.', zh: '为了不让风把墙吹倒。', en: 'So that the wind does not blow the wall over.' }
          ],
          answer: 0,
          explain: { de: 'So wird der Fuß der Mauer sichtbar.', zh: '这样就能看见墙脚。', en: 'So the foot of the wall can be seen.' }
        },
        {
          q: { de: 'Was ist ein toter Winkel?', zh: '什么是死角？', en: 'What is dead ground?' },
          options: [
            { de: 'eine Stelle, an der niemand mehr lebt', zh: '没有人住的地方', en: 'a place where nobody lives any more' },
            { de: 'eine Fläche, die ein Beobachter nicht sehen kann', zh: '观察者看不见的地方', en: 'an area that an observer cannot see' },
            { de: 'eine Ecke von genau 90 Grad', zh: '正好 90 度的角', en: 'a corner of exactly 90 degrees' }
          ],
          answer: 1,
          explain: { de: 'Das Wort benutzt man heute auch beim Lastwagen.', zh: '今天说卡车时也用这个词。', en: 'With lorries people speak of a blind spot today.' }
        },
        {
          q: {
            de: '6000 kg Korn, 50 Menschen, 1 kg pro Tag für jeden. Wie lange reicht es?',
            zh: '6000 kg 粮食，50 人，每人每天 1 kg。能吃多久？',
            en: '6000 kg of grain, 50 people, 1 kg per day for each. How long does it last?'
          },
          options: [{ de: '30 Tage', zh: '30 天', en: '30 days' }, { de: '120 Tage', zh: '120 天', en: '120 days' }, { de: '300 Tage', zh: '300 天', en: '300 days' }],
          answer: 1,
          explain: { de: '6000 : 50 = 120', zh: '6000 ÷ 50 = 120', en: '6000 : 50 = 120' }
        }
      ]
    }
  ]
});
