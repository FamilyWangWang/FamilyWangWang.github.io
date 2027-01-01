/* D-C16 · Atoll: Der Ring, unter dem ein Vulkan liegt / 环礁：圆环下面藏着一座火山 / Atoll: the ring with a volcano below it */
Lab.lesson({
  id: 'D-C16',
  requires: [{ src: 'sims/atoll3d.js', module: true }],
  sim: () => Sims.atoll3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'werden', t: 0, locked: ['t'] },
      text: {
        de: 'Mitten im Pazifik liegen ringförmige Inseln, nur wenige Meter hoch, mit einer flachen **Lagune** in der Mitte. Rundherum ist das Meer kilometertief. Wie kommt ein Ring dorthin?\n\nDer junge Charles Darwin hatte 1835 eine Idee. Sie beginnt mit einer **Vulkaninsel**, um die Korallen ein Riff gebaut haben. Im Modell siehst du sie aufgeschnitten.',
        zh: '太平洋中央有一些环形的岛，只高出海面几米，中间是浅浅的**潟湖**，周围的海却有几千米深。这个圆环是怎么来的？\n\n1835 年，年轻的查尔斯·达尔文有了一个想法。它从一座**火山岛**开始，珊瑚在岛的四周筑起了礁。模型里的岛是切开的。',
        en: 'In the middle of the Pacific there are ring-shaped islands, only a few metres high, with a shallow **lagoon** in the middle. All round the sea is kilometres deep. How does a ring get there?\n\nIn 1835 the young Charles Darwin had an idea. It starts with a **volcanic island** around which corals have built a reef. In the model you see it cut open.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'werden', t: 10, hide: true, locked: ['t'] },
      text: {
        de: 'Der Vulkan erlischt, und die Insel **sinkt** ganz langsam. Korallen leben nur nahe der Oberfläche, im Licht. Das Riff wächst deshalb ständig nach **oben**. Was bleibt nach 10 Millionen Jahren?',
        zh: '火山熄灭后，岛非常缓慢地**下沉**。珊瑚只能生活在靠近海面、有光的地方，所以礁不断**向上**生长。1000 万年后剩下什么？',
        en: 'The volcano goes out, and the island **sinks** very slowly. Corals only live near the surface, in the light. So the reef keeps growing **upwards**. What is left after 10 million years?'
      },
      options: [
        { de: 'nichts, alles ist versunken', zh: '什么也没有，全沉了', en: 'nothing, everything has sunk' },
        { de: 'ein Riffring ohne Insel', zh: '一圈没有岛的礁', en: 'a ring of reef without an island' },
        { de: 'eine höhere Insel als zuvor', zh: '比原来更高的岛', en: 'a higher island than before' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'werden', t: 0, reset: true },
      text: {
        de: 'Lass die Zeit laufen: erst **3**, dann **10** Millionen Jahre.',
        zh: '让时间流逝：先到 **3**，再到 **10** 百万年。',
        en: 'Let time run: first **3**, then **10** million years.'
      },
      goal: s => s.seen.includes('t:3') && s.seen.includes('t:10'),
      done: {
        de: 'Zuerst liegt das Riff dicht am Ufer: ein **Saumriff**. Sinkt die Insel, bleibt das Riff an seinem Platz und wächst in die Höhe. Zwischen Riff und Insel entsteht Wasser: ein **Barriereriff** mit Lagune.\n\nIst der Gipfel verschwunden, bleibt nur noch der Ring: das **Atoll**. Darauf häufen Wellen Korallensand zu flachen Inseln auf.',
        zh: '最初礁紧贴岸边，叫**岸礁**。岛下沉后，礁留在原地向上长，礁与岛之间出现一片水：带潟湖的**堡礁**。\n\n山顶也消失后，只剩下圆环，就是**环礁**。海浪把珊瑚砂堆在上面，形成低平的小岛。',
        en: 'At first the reef lies close to the shore: a **fringing reef**. If the island sinks, the reef stays in its place and grows upwards. Water appears between reef and island: a **barrier reef** with a lagoon.\n\nOnce the summit has disappeared, only the ring is left: the **atoll**. On it waves pile up coral sand into low islands.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bohr', b: 1000, hide: true, locked: ['b'] },
      text: {
        de: 'Hat Darwin recht? 1952 bohrte man auf dem Atoll **Enewetak** tief hinunter. Was müsste man nach Darwins Idee in **1000 m** Tiefe finden?',
        zh: '达尔文说得对吗？1952 年，人们在**埃内韦塔克**环礁上往深处钻探。按达尔文的想法，在 **1000 m** 深处应该找到什么？',
        en: 'Is Darwin right? In 1952 people drilled deep down on the atoll **Enewetak**. According to Darwin\'s idea, what should be found at a depth of **1000 m**?'
      },
      options: [
        { de: 'Kalk von Korallen, die im flachen Wasser lebten', zh: '由浅水珊瑚形成的石灰岩', en: 'limestone from corals that lived in shallow water' },
        { de: 'Sand aus der Wüste', zh: '沙漠里的沙', en: 'sand from the desert' },
        { de: 'lebende Korallen', zh: '活的珊瑚', en: 'living corals' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bohr', b: 0, reset: true },
      text: { de: 'Bohre, bis du auf den **Vulkan** stößt.', zh: '一直钻到碰上**火山**。', en: 'Drill until you hit the **volcano**.' },
      goal: s => s.seen.includes('b:1400'),
      done: {
        de: 'Auf rund 1400 m nur Kalk, dann **Basalt**, also Vulkangestein. In dieser Tiefe ist es stockfinster, dort können solche Korallen nie gelebt haben. Der Boden muss unter ihnen **abgesunken** sein, während oben immer neue wuchsen.\n\nDarwin hatte das aus Karten und Beobachtungen gefolgert, mehr als hundert Jahre vor der Bohrung.',
        zh: '约 1400 m 全是石灰岩，再往下是**玄武岩**，也就是火山岩。那么深的地方一片漆黑，这类珊瑚绝不可能在那里生活过。一定是它们脚下的地面**下沉**了，而上面不断长出新的珊瑚。\n\n达尔文只凭地图和观察就推断出这一点，比钻探早了一百多年。',
        en: 'For about 1400 m only limestone, then **basalt**, that is volcanic rock. At this depth it is pitch dark, such corals can never have lived there. The ground must have **sunk** below them while new ones kept growing on top.\n\nDarwin had concluded this from maps and observations, more than a hundred years before the drilling.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rennen', a: 8, hide: true, locked: ['a'] },
      text: {
        de: 'Ein Riff wächst im Modell höchstens **5 mm** im Jahr. Das Meer steigt jetzt **8 mm** im Jahr, und das **10 000 Jahre** lang. Wie tief liegt das Riff dann?',
        zh: '模型里，珊瑚礁每年最多长 **5 mm**。海面每年上升 **8 mm**，持续 **一万年**。那时礁在多深处？',
        en: 'In the model a reef grows by at most **5 mm** a year. The sea now rises by **8 mm** a year, for **10,000 years**. How deep does the reef lie then?'
      },
      options: [{ de: '3 cm', zh: '3 cm', en: '3 cm' }, { de: '80 m', zh: '80 m', en: '80 m' }, { de: '30 m', zh: '30 m', en: '30 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rennen', a: 4, reset: true },
      text: {
        de: 'Finde den schnellsten Anstieg, bei dem das Riff noch **an der Oberfläche** bleibt. Prüfe auch **8 mm**.',
        zh: '找出礁仍能留在**海面**的最快上升速度，再检查 **8 mm**。',
        en: 'Find the fastest rise at which the reef still stays **at the surface**. Check **8 mm** too.'
      },
      goal: s => s.seen.includes('a:5') && s.seen.includes('a:8'),
      done: {
        de: 'Bis 5 mm im Jahr hält das Riff mit. Bei 8 mm fehlen jedes Jahr 3 mm, in 10 000 Jahren 30 m. Dort ist es für viele Riffbauer zu dunkel: Das Riff **ertrinkt**.\n\nZurzeit steigt das Meer weltweit um rund 4 mm im Jahr. Gesunde Riffe könnten das schaffen. Doch wird das Wasser zu warm, verlieren Korallen ihre Algen, **bleichen** aus und wachsen kaum noch.',
        zh: '每年不超过 5 mm，礁就跟得上。8 mm 时每年差 3 mm，一万年差 30 m。那里对许多造礁珊瑚来说太暗了：礁被**淹死**。\n\n目前全球海面每年上升约 4 mm，健康的礁也许应付得了。但海水太热时，珊瑚会失去体内的藻类，**白化**，几乎不再生长。',
        en: 'Up to 5 mm a year the reef keeps up. At 8 mm, 3 mm are missing every year, in 10,000 years 30 m. There it is too dark for many reef builders: the reef **drowns**.\n\nAt present the sea is rising by about 4 mm a year worldwide. Healthy reefs could manage that. But if the water gets too warm, corals lose their algae, **bleach** and hardly grow any more.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'werden', t: 5 },
      text: {
        de: 'Warum sinkt so eine Insel? Die Platte darunter war über dem heißen Fleck warm und leicht. Wandert sie weiter, kühlt sie ab, wird dichter und sinkt tiefer ein. Außerdem drückt das Gewicht des Vulkans.\n\nDie **Malediven** sind solche Atolle. Dort liegt fast kein Ort höher als 2 m über dem Meer.\n\n**Zum Ausprobieren:** Stelle eine Schüssel umgedreht in die Badewanne, lege einen Ring aus Knete um die Wasserlinie und lass Wasser nachlaufen. Erhöhe den Ring immer bis zur Oberfläche.',
        zh: '这样的岛为什么会下沉？下面的板块在热点上方时又热又轻。板块移开后变冷、变密，就沉得更深。此外还有火山自身的重量往下压。\n\n**马尔代夫**就是这样的环礁，几乎没有哪里高出海面 2 m 以上。\n\n**动手试试：** 把碗倒扣在浴缸里，沿水线围一圈橡皮泥，再慢慢加水，同时不断把圈加高到水面。',
        en: 'Why does such an island sink? The plate below it was warm and light over the hot spot. As it moves on, it cools, gets denser and sinks in deeper. Besides, the weight of the volcano presses down.\n\nThe **Maldives** are such atolls. Almost no place there lies more than 2 m above the sea.\n\n**Try it out:** put a bowl upside down in the bathtub, lay a ring of modelling clay around the water line and let more water run in. Keep raising the ring up to the surface.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Reihenfolge hat Darwin vorgeschlagen?', zh: '达尔文提出的顺序是什么？', en: 'Which order did Darwin suggest?' },
          options: [
            { de: 'Atoll, Barriereriff, Saumriff', zh: '环礁、堡礁、岸礁', en: 'atoll, barrier reef, fringing reef' },
            { de: 'Barriereriff, Saumriff, Atoll', zh: '堡礁、岸礁、环礁', en: 'barrier reef, fringing reef, atoll' },
            { de: 'Saumriff, Barriereriff, Atoll', zh: '岸礁、堡礁、环礁', en: 'fringing reef, barrier reef, atoll' }
          ],
          answer: 2,
          explain: {
            de: 'Je weiter die Insel sinkt, desto größer wird der Abstand, bis sie ganz fehlt.',
            zh: '岛沉得越多，距离越大，直到岛完全消失。',
            en: 'The further the island sinks, the larger the gap, until it is gone.'
          }
        },
        {
          q: {
            de: 'Eine Insel ragt 300 m auf und sinkt um 0,1 mm im Jahr. Wann verschwindet ihr Gipfel?',
            zh: '一座岛高出海面 300 m，每年下沉 0.1 mm。山顶多久后消失？',
            en: 'An island is 300 m high and sinks by 0.1 mm a year. When does its summit disappear?'
          },
          options: [
            { de: 'nach 3 Millionen Jahren', zh: '300 万年后', en: 'after 3 million years' },
            { de: 'nach 3000 Jahren', zh: '3000 年后', en: 'after 3000 years' },
            { de: 'nach 30 Jahren', zh: '30 年后', en: 'after 30 years' }
          ],
          answer: 0,
          explain: { de: '300 000 mm : 0,1 mm = 3 000 000.', zh: '300 000 mm ÷ 0.1 mm = 3 000 000。', en: '300,000 mm : 0.1 mm = 3,000,000.' }
        },
        {
          q: { de: 'Warum können Riffkorallen nicht in 1000 m Tiefe wachsen?', zh: '造礁珊瑚为什么不能在 1000 m 深处生长？', en: 'Why can reef corals not grow at a depth of 1000 m?' },
          options: [
            { de: 'Das Wasser ist dort zu süß.', zh: '那里的水太淡。', en: 'The water there is too fresh.' },
            { de: 'Dort ist kein Licht für die Algen in ihnen.', zh: '那里没有光供体内的藻类使用。', en: 'There is no light for the algae inside them.' },
            { de: 'Haie fressen sie.', zh: '被鲨鱼吃掉。', en: 'Sharks eat them.' }
          ],
          answer: 1,
          explain: { de: 'Die Algen versorgen die Korallen mit Zucker und brauchen Sonne.', zh: '藻类给珊瑚提供糖分，它们需要阳光。', en: 'The algae supply the corals with sugar and need sun.' }
        },
        {
          q: {
            de: 'In einem Gebiet fern aller Vulkane **hebt** sich der Meeresboden langsam. Entsteht dort nach Darwins Idee ein Atoll?',
            zh: '某个地区的海底在慢慢**抬升**。按达尔文的想法，那里会形成环礁吗？',
            en: 'In an area the sea floor slowly **rises**. Does an atoll form there according to Darwin\'s idea?'
          },
          options: [
            { de: 'Nein, das Riff käme aus dem Wasser und stürbe ab.', zh: '不会，礁会露出水面而死亡。', en: 'No, the reef would come out of the water and die.' },
            { de: 'Ja, sogar schneller.', zh: '会，而且更快。', en: 'Yes, even faster.' },
            { de: 'Ja, aber eckig.', zh: '会，不过是方的。', en: 'Yes, but angular.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Ring entsteht nur, wenn die Insel gegenüber dem Meer sinkt.',
            zh: '只有岛相对海面下沉，才会形成圆环。',
            en: 'The ring only forms if the island sinks compared with the sea.'
          }
        }
      ]
    }
  ]
});
