/* J-C07 · Korallenriff: eine Wohngemeinschaft in Gefahr / 珊瑚礁：陷入危险的共同体 / Coral reef: a partnership in danger */
Lab.lesson({
  id: 'J-C07',
  requires: [{ src: 'sims/riff3d.js', module: true }],
  sim: () => Sims.riff3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', ort: 'p', reset: true, locked: ['ort'] },
      text: {
        de: 'Eine Koralle sieht aus wie eine Pflanze oder ein Stein. In Wirklichkeit ist sie eine Siedlung aus tausenden kleinen **Tieren**, den Polypen. Einer ist hier aufgeschnitten.\n\nRiffe bedecken weniger als 1 % des Meeresbodens. Trotzdem lebt dort etwa ein Viertel aller Meeresarten.',
        zh: '珊瑚看起来像植物或石头，其实是成千上万只小**动物**——珊瑚虫——的聚居地。这里切开了一只。\n\n珊瑚礁只占海底的不到 1 %，却住着大约四分之一的海洋物种。',
        en: 'A coral looks like a plant or a stone. In reality it is a settlement of thousands of small **animals**, the polyps. One is cut open here.\n\nReefs cover less than 1 % of the sea floor. Even so, about a quarter of all marine species live there.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', ort: 'p', reset: true },
      text: {
        de: 'Sieh dir alle vier Teile an. Woher bekommt der Polyp die **meiste** Nahrung?',
        zh: '把四个部分都看一遍。珊瑚虫**大部分**食物从哪里来？',
        en: 'Look at all four parts. Where does the polyp get **most** of its food?'
      },
      goal: s => ['p', 't', 'a', 'k'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Von den Algen in seinem Gewebe! Sie machen aus Licht Zucker und geben ihn ab. Dafür bekommen sie Schutz und Dünger. So ein Zusammenleben, bei dem beide gewinnen, heißt **Symbiose**.',
        zh: '来自它组织里的藻类！藻类用光制造糖，分给珊瑚虫；作为回报，得到保护和养料。这种双方都受益的共同生活叫**共生**。',
        en: 'From the algae in its tissue! They make sugar from light and share it. In return they get shelter and fertiliser. Living together so that both gain is called **symbiosis**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', ort: 'k', hide: true, locked: ['ort'] },
      text: {
        de: 'Korallen mit solchen Algen bauen ihre Riffe fast nur in **flachem, klarem** Wasser, meist bis etwa 50 m Tiefe. Warum?',
        zh: '带有这种藻类的珊瑚几乎只在**又浅又清**的水里造礁，大多不超过约 50 m 深。为什么？',
        en: 'Corals with such algae build their reefs almost only in **shallow, clear** water, mostly down to about 50 m. Why?'
      },
      options: [
        { de: 'Weiter unten ist zu wenig Platz.', zh: '更深处空间不够。', en: 'There is too little space farther down.' },
        { de: 'Weiter unten gibt es kein Salz.', zh: '更深处没有盐。', en: 'There is no salt farther down.' },
        { de: 'Ihre Algen brauchen Licht.', zh: '它们的藻类需要光。', en: 'Their algae need light.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'hitze', temp: 29, wochen: 0, reset: true },
      text: {
        de: '29 °C ist hier der wärmste normale Monat. Mach das Wasser nur **1 °C** wärmer und lass die Hitze andauern, bis die Korallen **weiß** werden.',
        zh: '这里最热的正常月份是 29 °C。让水只升高 **1 °C**，并一直持续，直到珊瑚变**白**。',
        en: '29 °C is the warmest normal month here. Make the water just **1 °C** warmer and let the heat last until the corals turn **white**.'
      },
      goal: s => s.seen.includes('h:30:4') || s.seen.includes('h:30:6'),
      done: {
        de: 'Nach vier Wochen bleicht das Riff. Unter Hitzestress machen die Algen schädliche Stoffe, und der Polyp wirft sie hinaus. Ohne die braunen Algen sieht man das weiße Kalkskelett durch das Gewebe.',
        zh: '四周后，珊瑚礁白化。在高温压力下，藻类产生有害物质，珊瑚虫把它们赶出去。没有了棕色的藻类，透过组织就能看到白色的石灰质骨骼。',
        en: 'After four weeks the reef bleaches. Under heat stress the algae make harmful substances, and the polyp throws them out. Without the brown algae you see the white limestone skeleton through the tissue.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hitze', temp: 30, wochen: 4, hide: true, locked: ['temp', 'wochen'] },
      text: {
        de: 'Eine Koralle ist frisch **gebleicht**. Kurz danach kühlt das Wasser wieder ab. Ist sie verloren?',
        zh: '一株珊瑚刚刚**白化**，不久水温就降下来了。它没救了吗？',
        en: 'A coral has just **bleached**. Shortly afterwards the water cools down again. Is it lost?'
      },
      options: [
        { de: 'Ja, weiße Korallen sind immer tot.', zh: '是，白色的珊瑚总是死的。', en: 'Yes, white corals are always dead.' },
        { de: 'Nein, sie kann wieder Algen aufnehmen und sich erholen.', zh: '不，它可以重新接纳藻类并恢复。', en: 'No, it can take up algae again and recover.' },
        { de: 'Nein, sie braucht die Algen gar nicht.', zh: '不，它根本不需要藻类。', en: 'No, it does not need the algae at all.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'hitze', temp: 29, wochen: 0, reset: true },
      text: {
        de: 'Wie lange überlebt das Riff bei **31 °C**? Finde den Punkt, an dem die meisten Korallen sterben. Finde ihn auch bei **30 °C**.',
        zh: '在 **31 °C** 下，珊瑚礁能撑多久？找到大部分珊瑚死亡的时刻。**30 °C** 时也找一找。',
        en: 'How long does the reef survive at **31 °C**? Find the point at which most corals die. Find it at **30 °C** too.'
      },
      goal: s => s.seen.includes('h:31:4') && s.seen.includes('h:30:8'),
      done: {
        de: 'Doppelte Übertemperatur, halbe Zeit: 2 °C · 4 Wochen oder 1 °C · 8 Wochen ergeben beide **8 Gradwochen**. Die gebleichte Koralle verhungert, und Fadenalgen überwuchern sie. Mit den Korallen verschwinden auch die Fische.',
        zh: '超出的温度加倍，时间减半：2 °C · 4 周或 1 °C · 8 周，都是 **8 度周**。白化的珊瑚饿死，丝状藻类长满全身。珊瑚消失，鱼也跟着消失。',
        en: 'Twice the excess temperature, half the time: 2 °C · 4 weeks or 1 °C · 8 weeks both give **8 degree weeks**. The bleached coral starves, and thread-like algae grow over it. With the corals the fish disappear too.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'hitze', temp: 29, wochen: 0, locked: ['temp', 'wochen'] },
      text: {
        de: 'Früher gab es große Bleichen nur alle 25 bis 30 Jahre, heute etwa alle sechs Jahre. Ein Riff braucht aber rund zehn Jahre, um sich zu erholen.\n\nAm meisten hilft es, die Erderwärmung zu bremsen. Schutzgebiete, sauberes Wasser und Sonnencreme ohne schädliche Stoffe nehmen den Riffen zusätzlichen Stress.',
        zh: '从前，大规模白化每 25 到 30 年才发生一次，现在大约每六年一次。而珊瑚礁大约需要十年才能恢复。\n\n最有用的是减缓全球变暖。保护区、干净的水和不含有害成分的防晒霜，也能减轻珊瑚礁的额外压力。',
        en: 'In the past, large bleachings happened only every 25 to 30 years, today about every six years. But a reef needs around ten years to recover.\n\nWhat helps most is slowing global warming. Protected areas, clean water and sun cream without harmful substances relieve the reefs of additional stress.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist eine Koralle?', zh: '珊瑚是什么？', en: 'What is a coral?' },
          options: [
            { de: 'ein Stein', zh: '石头', en: 'a stone' },
            { de: 'eine Siedlung kleiner Tiere', zh: '小动物的聚居地', en: 'a settlement of small animals' },
            { de: 'eine Wasserpflanze', zh: '水生植物', en: 'a water plant' }
          ],
          answer: 1,
          explain: { de: 'Die Polypen sind mit Quallen verwandt.', zh: '珊瑚虫是水母的亲戚。', en: 'The polyps are related to jellyfish.' }
        },
        {
          q: { de: 'Warum wird eine Koralle bei Hitze weiß?', zh: '珊瑚遇到高温为什么变白？', en: 'Why does a coral turn white in the heat?' },
          options: [
            { de: 'Sie verliert ihre Algen, und das Skelett scheint durch.', zh: '它失去了藻类，骨骼透了出来。', en: 'It loses its algae, and the skeleton shows through.' },
            { de: 'Salz lagert sich auf ihr ab.', zh: '盐沉积在它上面。', en: 'Salt settles on it.' },
            { de: 'Die Sonne bleicht den Kalk.', zh: '太阳把石灰晒白了。', en: 'The sun bleaches the limestone.' }
          ],
          answer: 0,
          explain: { de: 'Die Farbe stammt zum großen Teil von den Algen.', zh: '颜色大部分来自藻类。', en: 'The colour comes largely from the algae.' }
        },
        {
          q: {
            de: 'Das Wasser ist 2 °C zu warm. Nach wie vielen Wochen sind 4 Gradwochen erreicht?',
            zh: '水温超出 2 °C。几周后达到 4 度周？',
            en: 'The water is 2 °C too warm. After how many weeks are 4 degree weeks reached?'
          },
          options: [{ de: 'nach 8', zh: '8 周', en: 'after 8' }, { de: 'nach 4', zh: '4 周', en: 'after 4' }, { de: 'nach 2', zh: '2 周', en: 'after 2' }],
          answer: 2,
          explain: { de: '2 °C · 2 Wochen = 4 Gradwochen', zh: '2 °C · 2 周 = 4 度周', en: '2 °C · 2 weeks = 4 degree weeks' }
        }
      ]
    }
  ]
});
