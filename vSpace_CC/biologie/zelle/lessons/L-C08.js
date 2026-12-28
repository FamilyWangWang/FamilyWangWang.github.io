/* L-C08 · Viren: Piraten in der Zelle / 病毒：细胞里的海盗 / Viruses: pirates in the cell */
Lab.lesson({
  id: 'L-C08',
  requires: [{ src: 'sims/virus3d.js', module: true }],
  sim: () => Sims.virus3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', ort: 's', reset: true, locked: ['ort'] },
      text: {
        de: 'Ein Virus, aufgeschnitten. In Wirklichkeit ist es etwa 0,1 µm groß: Zehntausend davon nebeneinander sind einen Millimeter lang.\n\nEs hat keine Zelle, isst nicht, atmet nicht und wächst nicht. Ist es überhaupt ein Lebewesen? Die meisten Fachleute sagen: eher nicht.',
        zh: '一个切开的病毒。实际上它只有约 0.1 µm 大：一万个排成一排才有 1 毫米长。\n\n它没有细胞，不吃东西，不呼吸，也不生长。它算生物吗？大多数专家说：恐怕不算。',
        en: 'A virus, cut open. In reality it is about 0.1 µm in size: ten thousand of them side by side are one millimetre long.\n\nIt has no cell, does not eat, does not breathe and does not grow. Is it a living thing at all? Most experts say: rather not.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', ort: 's', reset: true },
      text: { de: 'Sieh dir die drei Teile an. Mehr gibt es nicht!', zh: '看看这三个部分。再没有别的了！', en: 'Look at the three parts. There is nothing more!' },
      goal: s => ['s', 'h', 'e'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Schlüssel, Verpackung, Bauplan: Das ist alles. Die Hülle aus Fett ist auch die Schwachstelle. Seife löst sie auf, darum hilft Händewaschen. Viren ohne Hülle, wie das Norovirus, sind zäher.',
        zh: '钥匙、包装、蓝图：就这些。脂肪包膜也是它的弱点：肥皂能把它溶解，所以洗手有用。没有包膜的病毒，比如诺如病毒，就更顽强。',
        en: 'Key, packaging, building plan: that is all. The fatty envelope is also the weak point. Soap dissolves it, which is why washing hands helps. Viruses without an envelope, such as norovirus, are tougher.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zyklus', stufe: 0, anti: false, hide: true, locked: ['stufe', 'anti'] },
      text: {
        de: 'Bakterien vermehren sich in warmer Brühe von allein. Was machen **Viren** in derselben Brühe, wenn keine Zellen darin sind?',
        zh: '细菌在温热的肉汤里会自己繁殖。如果同样的肉汤里没有细胞，**病毒**会怎样？',
        en: 'Bacteria multiply by themselves in warm broth. What do **viruses** do in the same broth if there are no cells in it?'
      },
      options: [
        { de: 'gar nichts, sie vermehren sich nicht', zh: '什么也不做，不会繁殖', en: 'nothing at all, they do not multiply' },
        { de: 'Sie vermehren sich noch schneller.', zh: '繁殖得更快。', en: 'They multiply even faster.' },
        { de: 'Sie werden größer.', zh: '长得更大。', en: 'They get bigger.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zyklus', stufe: 0, anti: false, reset: true, locked: ['anti'] },
      text: { de: 'Verfolge das Virus durch alle **fünf Schritte**.', zh: '跟着病毒走完全部**五个步骤**。', en: 'Follow the virus through all **five steps**.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('z:' + i + ':0')),
      done: {
        de: 'Das Virus bringt nur den Plan. Material, Maschinen und Energie stellt die Zelle. Sie baut Hunderte neue Viren und geht dabei oft zugrunde. Das macht krank, zusammen mit der heftigen Antwort des Immunsystems.',
        zh: '病毒只带来蓝图，材料、机器和能量都由细胞提供。细胞造出几百个新病毒，自己往往因此死亡。这使人生病，再加上免疫系统的激烈反应。',
        en: 'The virus brings only the plan. The cell supplies material, machines and energy. It builds hundreds of new viruses and often perishes in the process. That makes you ill, together with the fierce response of the immune system.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zyklus', stufe: 0, anti: true, hide: true, locked: ['stufe', 'anti'] },
      text: {
        de: 'Nach einer Impfung hast du **Antikörper** im Blut. Sie setzen sich genau auf die Spikes des Virus. Was bewirkt das?',
        zh: '接种疫苗后，你的血液里有**抗体**，它们正好粘在病毒的刺突蛋白上。这有什么作用？',
        en: 'After a vaccination you have **antibodies** in your blood. They settle exactly on the spikes of the virus. What does that do?'
      },
      options: [
        { de: 'Das Virus zerplatzt sofort.', zh: '病毒立刻爆裂。', en: 'The virus bursts at once.' },
        { de: 'Das Virus wird größer und langsamer.', zh: '病毒变大变慢。', en: 'The virus gets bigger and slower.' },
        { de: 'Der Schlüssel passt nicht mehr ins Schloss.', zh: '钥匙插不进锁了。', en: 'The key no longer fits the lock.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zyklus', stufe: 0, anti: false, reset: true },
      text: {
        de: 'Schalte die **Antikörper** ein und versuche, das Virus bis zum letzten Schritt zu bringen.',
        zh: '打开**抗体**，试着让病毒走到最后一步。',
        en: 'Switch on the **antibodies** and try to bring the virus to the last step.'
      },
      goal: s => s.seen.includes('z:4:1') && s.seen.includes('z:0:1'),
      done: {
        de: 'Es kommt nicht einmal durch den ersten Schritt. Fresszellen räumen die beklebten Viren dann weg. Verändern sich die Spikes durch Kopierfehler, passen alte Antikörper schlechter. Darum gibt es jedes Jahr eine neue Grippeimpfung.',
        zh: '它连第一步都过不去。之后吞噬细胞把粘满抗体的病毒清理掉。如果刺突蛋白因复制错误而改变，旧抗体就不那么合适了，所以每年都有新的流感疫苗。',
        en: 'It does not even get past the first step. Scavenger cells then clear away the covered viruses. If the spikes change through copying errors, old antibodies fit less well. That is why there is a new flu vaccine every year.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zyklus', stufe: 4, anti: false, locked: ['stufe', 'anti'] },
      text: {
        de: 'Jedes Virus hat sein eigenes Schloss. Schnupfenviren passen zu Zellen in der Nase, Hepatitisviren zur Leber. Viele Viren befallen nur eine Tierart. Es gibt sogar welche, die nur Bakterien angreifen: die **Phagen**.\n\nManche Viren sind nützlich: Forscher bauen sie um, damit sie gesunde Gene in kranke Zellen bringen.',
        zh: '每种病毒都有自己的锁。感冒病毒适合鼻腔细胞，肝炎病毒适合肝脏。许多病毒只感染一种动物，甚至有专门攻击细菌的病毒：**噬菌体**。\n\n有些病毒很有用：研究者改造它们，让它们把健康的基因送进患病的细胞。',
        en: 'Every virus has its own lock. Cold viruses fit cells in the nose, hepatitis viruses the liver. Many viruses attack only one animal species. There are even some that attack only bacteria: the **phages**.\n\nSome viruses are useful: researchers rebuild them so that they carry healthy genes into diseased cells.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was braucht ein Virus unbedingt, um sich zu vermehren?', zh: '病毒繁殖必须要有什么？', en: 'What does a virus absolutely need to multiply?' },
          options: [
            { de: 'Zucker und Wärme', zh: '糖和温暖', en: 'sugar and warmth' },
            { de: 'eine lebende Zelle', zh: '一个活细胞', en: 'a living cell' },
            { de: 'Sonnenlicht', zh: '阳光', en: 'sunlight' }
          ],
          answer: 1,
          explain: { de: 'Es hat keine eigenen Maschinen, um etwas herzustellen.', zh: '它没有自己的“机器”来制造任何东西。', en: 'It has no machines of its own to make anything.' }
        },
        {
          q: { de: 'Warum zerstört Seife viele Viren?', zh: '肥皂为什么能破坏许多病毒？', en: 'Why does soap destroy many viruses?' },
          options: [
            { de: 'Sie löst die Hülle aus Fett auf.', zh: '它溶解脂肪包膜。', en: 'It dissolves the fatty envelope.' },
            { de: 'Sie ist zu heiß für sie.', zh: '对病毒来说太烫。', en: 'It is too hot for them.' },
            { de: 'Sie verstopft ihren Mund.', zh: '它堵住病毒的嘴。', en: 'It blocks their mouth.' }
          ],
          answer: 0,
          explain: { de: 'Seife löst Fett, genau wie beim Geschirrspülen.', zh: '肥皂能溶解脂肪，就像洗碗一样。', en: 'Soap dissolves fat, just as when washing up.' }
        },
        {
          q: {
            de: 'Warum kann ein Hund normalerweise kein menschliches Schnupfenvirus bekommen?',
            zh: '狗通常为什么不会感染人的感冒病毒？',
            en: 'Why can a dog not normally catch a human cold virus?'
          },
          options: [
            { de: 'Hunde haben keine Zellen in der Nase.', zh: '狗的鼻子里没有细胞。', en: 'Dogs have no cells in their nose.' },
            { de: 'Hunde sind immer geimpft.', zh: '狗总是打过疫苗。', en: 'Dogs are always vaccinated.' },
            { de: 'Seinen Zellen fehlt das passende Schloss.', zh: '它的细胞没有匹配的锁。', en: 'Its cells lack the matching lock.' }
          ],
          answer: 2,
          explain: { de: 'Ohne passenden Rezeptor kann das Virus nicht andocken.', zh: '没有匹配的受体，病毒就无法附着。', en: 'Without a matching receptor the virus cannot dock.' }
        }
      ]
    }
  ]
});
