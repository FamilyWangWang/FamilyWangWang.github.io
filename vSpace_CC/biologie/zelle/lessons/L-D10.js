/* L-D10 · Der Calvin-Zyklus: Zucker aus Luft / 卡尔文循环：用空气造糖 / The Calvin cycle: sugar from air */
Lab.lesson({
  id: 'L-D10',
  requires: [{ src: 'sims/calvin3d.js', module: true }],
  sim: () => Sims.calvin3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kreis', t: 0, reset: true, locked: ['t'] },
      text: {
        de: 'Ein Baum wiegt Tonnen. Fast sein ganzer Kohlenstoff stammt aus der **Luft**. Eingebaut wird er hier, im Inneren der [[chloroplasten|Chloroplasten]].\n\nJede Kugel ist ein Kohlenstoff-Atom. Drei CO₂ treffen auf drei Zuckermoleküle mit je fünf C-Atomen (C5). Das Enzym **Rubisco** heftet sie zusammen. Links vorn liegt der Vorrat aus der [[photosystem|Lichtreaktion]]: ATP und NADPH.',
        zh: '一棵树重达几吨，它的碳几乎全部来自**空气**。碳就是在这里，在[[chloroplasten|叶绿体]]内部被固定下来的。\n\n每个小球是一个碳原子。三个 CO₂ 遇到三个五碳糖（C5），**Rubisco** 酶把它们连在一起。左前方是[[photosystem|光反应]]提供的储备：ATP 和 NADPH。',
        en: 'A tree weighs tonnes. Almost all its carbon comes from the **air**. It is built in here, inside the [[chloroplasten|chloroplasts]].\n\nEvery ball is a carbon atom. Three CO₂ meet three sugar molecules with five C atoms each (C5). The enzyme **Rubisco** joins them. At the front left lies the supply from the [[photosystem|light reactions]]: ATP and NADPH.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', t: 0, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Drei CO₂ kommen herein, also 3 C-Atome. Alle drei C5-Zucker sollen am Ende **wieder da** sein. Wie viele C3-Zucker (je 3 C-Atome) bleiben pro Runde als Gewinn?',
        zh: '进来三个 CO₂，即 3 个碳原子。最后三个五碳糖必须**全部恢复**。每一轮能净得多少个三碳糖（各含 3 个碳）？',
        en: 'Three CO₂ come in, that is 3 C atoms. In the end all three C5 sugars are to be **there again**. How many C3 sugars (3 C atoms each) remain as a gain per round?'
      },
      options: [{ de: 'einer', zh: '一个', en: 'one' }, { de: 'drei', zh: '三个', en: 'three' }, { de: 'sechs', zh: '六个', en: 'six' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kreis', t: 0, reset: true },
      text: {
        de: 'Geh einmal ganz herum. Zähle bei jedem Schritt die C-Atome und den Verbrauch.',
        zh: '完整走一圈，每一步都数一数碳原子和消耗。',
        en: 'Go round once completely. At every step count the C atoms and the consumption.'
      },
      goal: s => [1, 2, 3, 4].every(i => s.seen.includes('t:' + i)),
      done: {
        de: '15 + 3 = 18 C-Atome, und es bleiben immer 18. Einer von sechs C3-Zuckern verlässt den Kreis. Die übrigen fünf (15 C) werden zu drei C5 umgebaut. Preis: **9 ATP und 6 NADPH**. Für einen Traubenzucker (6 C) braucht es zwei solche Runden.',
        zh: '15 + 3 = 18 个碳原子，始终是 18 个。六个三碳糖中有一个离开循环，其余五个（15 个碳）重新变成三个五碳糖。代价：**9 个 ATP 和 6 个 NADPH**。造一个葡萄糖（6 个碳）需要这样两轮。',
        en: '15 + 3 = 18 C atoms, and it always stays 18. One of the six C3 sugars leaves the cycle. The other five (15 C) are rebuilt into three C5. The price: **9 ATP and 6 NADPH**. For one glucose (6 C) two such rounds are needed.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stopp', x: 'ok', z: 0, hide: true, reset: true, locked: ['x', 'z'] },
      text: {
        de: 'Melvin Calvin schaltete bei Algen plötzlich das **Licht aus**. CO₂ war weiter da. Rubisco arbeitet auch im Dunkeln noch eine Weile. ATP und NADPH fehlen aber sofort. Was geschieht mit der Menge an **C3-Säure**?',
        zh: '梅尔文·卡尔文突然把照在藻类上的**灯关掉**，CO₂ 仍然充足。Rubisco 在黑暗中还能工作一会儿，但 ATP 和 NADPH 立刻就没有了。**三碳酸**的量会怎样？',
        en: 'Melvin Calvin suddenly switched **off the light** on algae. CO₂ was still there. Rubisco goes on working in the dark for a while. But ATP and NADPH are missing at once. What happens to the amount of **C3 acid**?'
      },
      options: [
        { de: 'Sie nimmt ab.', zh: '减少。', en: 'It decreases.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie nimmt zu.', zh: '增加。', en: 'It increases.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stopp', x: 'ok', z: 0, reset: true },
      text: {
        de: 'Prüfe beide Versuche mindestens 40 Sekunden lang: **Licht aus** und danach **kein CO₂**.',
        zh: '两个实验都至少观察 40 秒：先**关灯**，再**去掉 CO₂**。',
        en: 'Check both experiments for at least 40 seconds: **light off** and then **no CO₂**.'
      },
      goal: s => s.seen.includes('x:licht') && s.seen.includes('x:co2'),
      done: {
        de: 'Licht aus: C3-Säure staut sich, C5 wird knapp. Ohne CO₂ ist es umgekehrt. Genau so erkannte Calvin die Reihenfolge der Schritte: Staut sich ein Stoff, fehlt der Schritt **danach**. Verfolgt hat er die Stoffe mit radioaktivem ¹⁴C. 1961 gab es dafür den Nobelpreis.',
        zh: '关灯：三碳酸堆积，五碳糖减少。去掉 CO₂ 则正好相反。卡尔文就是这样弄清步骤顺序的：哪种物质堆积，就说明它**之后**的一步停了。他用放射性 ¹⁴C 追踪这些物质，1961 年获得诺贝尔奖。',
        en: 'Light off: C3 acid piles up, C5 becomes scarce. Without CO₂ it is the other way round. This is how Calvin found the order of the steps: if a substance piles up, the step **after** it is missing. He followed the substances with radioactive ¹⁴C. In 1961 he received the Nobel Prize for this.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'warm', T: 20, reset: true },
      text: {
        de: 'Rubisco greift manchmal daneben und packt O₂ statt CO₂. Bei Hitze geschieht das öfter. **Mais** pumpt deshalb CO₂ zu seinem Rubisco, das kostet aber zusätzliches ATP. Finde eine Temperatur, bei der Weizen vorn liegt, und eine, bei der Mais vorn liegt.',
        zh: 'Rubisco 有时会抓错，把 O₂ 当成 CO₂，天热时更频繁。**玉米**因此把 CO₂ 泵到 Rubisco 旁边，但要多花 ATP。找一个小麦领先的温度，再找一个玉米领先的温度。',
        en: 'Rubisco sometimes misses and grabs O₂ instead of CO₂. In heat this happens more often. **Maize** therefore pumps CO₂ to its Rubisco, but this costs additional ATP. Find a temperature at which wheat leads and one at which maize leads.'
      },
      goal: s => [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28].some(x => s.seen.includes('w:' + x)) && [29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40].some(x => s.seen.includes('w:' + x)),
      done: {
        de: 'Im Modell liegt die Grenze zwischen 28 und 29 °C. Im kühlen Frühling lohnt sich die Pumpe nicht, im heißen Sommer schon. Pflanzen wie Mais, Hirse und Zuckerrohr heißen **C4-Pflanzen**, denn bei ihnen landet das CO₂ zuerst in einem Stoff mit vier C-Atomen.',
        zh: '模型中的分界在 28 到 29 °C 之间。凉爽的春天，这台“泵”不划算；炎热的夏天就值得了。玉米、小米、甘蔗这类植物叫 **C4 植物**，因为 CO₂ 先进入一种含四个碳的物质。',
        en: 'In the model the border lies between 28 and 29 °C. In a cool spring the pump does not pay, in a hot summer it does. Plants such as maize, millet and sugar cane are called **C4 plants**, because in them the CO₂ first ends up in a substance with four C atoms.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu braucht der Calvin-Zyklus die Lichtreaktion?', zh: '卡尔文循环为什么需要光反应？', en: 'What does the Calvin cycle need the light reactions for?' },
          options: [
            { de: 'Sie liefert das CO₂.', zh: '它提供 CO₂。', en: 'They supply the CO₂.' },
            { de: 'Sie liefert ATP und NADPH.', zh: '它提供 ATP 和 NADPH。', en: 'They supply ATP and NADPH.' },
            { de: 'Sie liefert den Sauerstoff für den Zucker.', zh: '它提供造糖用的氧气。', en: 'They supply the oxygen for the sugar.' }
          ],
          answer: 1,
          explain: {
            de: 'Deshalb steht der Zyklus auch still, wenn es länger dunkel ist.',
            zh: '所以黑暗时间一长，循环也会停下来。',
            en: 'That is why the cycle also stops when it is dark for longer.'
          }
        },
        {
          q: {
            de: 'Wie viele ATP und NADPH kostet ein Traubenzucker (6 CO₂)?',
            zh: '造一个葡萄糖（6 个 CO₂）要多少 ATP 和 NADPH？',
            en: 'How many ATP and NADPH does one glucose (6 CO₂) cost?'
          },
          options: [
            { de: '9 ATP und 6 NADPH', zh: '9 个 ATP 和 6 个 NADPH', en: '9 ATP and 6 NADPH' },
            { de: '6 ATP und 6 NADPH', zh: '6 个 ATP 和 6 个 NADPH', en: '6 ATP and 6 NADPH' },
            { de: '18 ATP und 12 NADPH', zh: '18 个 ATP 和 12 个 NADPH', en: '18 ATP and 12 NADPH' }
          ],
          answer: 2,
          explain: { de: 'Für 3 CO₂ sind es 9 und 6, für 6 CO₂ doppelt so viel.', zh: '3 个 CO₂ 需要 9 和 6，6 个 CO₂ 就是两倍。', en: 'For 3 CO₂ it is 9 and 6, for 6 CO₂ twice as much.' }
        },
        {
          q: {
            de: 'Bei einem Versuch staut sich plötzlich der C5-Zucker. Was fehlt am ehesten?',
            zh: '某次实验中五碳糖突然堆积。最可能缺少什么？',
            en: 'In an experiment the C5 sugar suddenly piles up. What is most likely missing?'
          },
          options: [{ de: 'CO₂', zh: 'CO₂', en: 'CO₂' }, { de: 'ATP', zh: 'ATP', en: 'ATP' }, { de: 'Licht', zh: '光', en: 'light' }],
          answer: 0,
          explain: {
            de: 'C5 wird verbraucht, wenn Rubisco CO₂ daran heftet. Fehlt CO₂, bleibt C5 liegen.',
            zh: 'Rubisco 把 CO₂ 接到五碳糖上时才消耗它。没有 CO₂，五碳糖就剩下了。',
            en: 'C5 is used up when Rubisco attaches CO₂ to it. If CO₂ is missing, C5 is left lying.'
          }
        }
      ]
    }
  ]
});
