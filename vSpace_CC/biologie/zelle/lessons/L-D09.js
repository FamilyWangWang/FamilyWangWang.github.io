/* L-D09 · Der genetische Fingerabdruck / 基因指纹 / The genetic fingerprint */
Lab.lesson({
  id: 'L-D09',
  requires: [{ src: 'sims/gel3d.js', module: true }],
  sim: () => Sims.gel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gel', t: 0, reset: true, locked: ['t'] },
      text: {
        de: 'Ein Haar mit Wurzel am Tatort: Von wem stammt es? Zuerst vermehrt man winzige Mengen [[dna|DNA]] mit der [[pcr|PCR]]. Danach sortiert man die Stücke **nach Länge**.\n\nDazu dient ein **Gel**, eine Art feiner Wackelpudding mit Poren. Die DNA kommt links in kleine Taschen. Ihr Gerüst ist negativ geladen, also wandert sie im elektrischen Feld zum Pluspol. Blau ist ein Maßstab aus Stücken bekannter Länge, gelb ein unbekanntes Stück.',
        zh: '案发现场有一根带发根的头发：是谁的？先用 [[pcr|PCR]] 把极少量的 [[dna|DNA]] 扩增，再把片段**按长短**分开。\n\n用的是**凝胶**，像布满细孔的果冻。DNA 加在左边的小槽里。它的骨架带负电，所以在电场中移向正极。蓝色是已知长度的标尺，黄色是未知片段。',
        en: 'A hair with its root at the scene of a crime: whose is it? First tiny amounts of [[dna|DNA]] are multiplied with [[pcr|PCR]]. Then the pieces are sorted **by length**.\n\nThis is done with a **gel**, a kind of fine jelly with pores. The DNA goes into small slots on the left. Its backbone is negatively charged, so in the electric field it moves towards the positive pole. Blue is a ladder of pieces of known length, yellow is an unknown piece.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gel', t: 0, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Kurze und lange DNA-Stücke starten zugleich. Welche kommen im Gel am weitesten?',
        zh: '短的和长的 DNA 片段同时出发。哪些在凝胶里走得最远？',
        en: 'Short and long pieces of DNA start at the same time. Which get furthest in the gel?'
      },
      options: [
        { de: 'die langen, denn sie tragen mehr Ladung', zh: '长的，因为带的电荷更多', en: 'the long ones, because they carry more charge' },
        { de: 'alle gleich weit', zh: '都一样远', en: 'all equally far' },
        { de: 'die kurzen, denn sie schlüpfen leichter durch die Poren', zh: '短的，因为更容易钻过细孔', en: 'the short ones, because they slip through the pores more easily' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gel', t: 0, reset: true },
      text: {
        de: 'Lass das Gel 60 Minuten laufen. Schätze dann am Maßstab die Länge des gelben Stücks.',
        zh: '让凝胶跑 60 分钟，然后对照标尺估计黄色片段的长度。',
        en: 'Let the gel run for 60 minutes. Then use the ladder to estimate the length of the yellow piece.'
      },
      goal: s => s.seen.includes('t:60'),
      done: {
        de: 'Das gelbe Stück liegt in der Mitte zwischen 200 und 400. Es hat aber nicht 300 Basenpaare, sondern rund **280**. Jede Verdopplung der Länge kostet gleich viel Weg, hier 1,2 cm. Der Maßstab ist also logarithmisch.',
        zh: '黄色片段位于 200 和 400 的正中间，但它不是 300，而是约 **280** 个碱基对。长度每翻一倍，少走的路程都一样，这里是 1.2 cm。所以这把标尺是对数的。',
        en: 'The yellow piece lies in the middle between 200 and 400. Yet it does not have 300 base pairs but about **280**. Every doubling of the length costs the same distance, here 1.2 cm. So the scale is logarithmic.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'spur', n: 1, w: 'A', hide: true, reset: true, locked: ['n', 'w'] },
      text: {
        de: 'An manchen Stellen unserer DNA steht ein kurzes Muster mehrmals hintereinander, etwa GATA-GATA-GATA. **Wie oft**, das ist von Mensch zu Mensch verschieden.\n\nJeder hat jede Stelle zweimal, einmal von der Mutter und einmal vom Vater. Darum gibt es pro Stelle meist zwei Streifen. Diese Stellen liegen zwischen den Genen und verraten nichts über Aussehen oder Krankheiten.',
        zh: '我们 DNA 的某些位置上，一小段图案会连续重复多次，例如 GATA-GATA-GATA。**重复几次**，因人而异。\n\n每个人每个位点都有两份，一份来自母亲，一份来自父亲，所以每个位点通常有两条带。这些位点位于基因之间，不会透露长相或疾病。',
        en: 'In some places of our DNA a short pattern stands several times in a row, such as GATA-GATA-GATA. **How often** differs from person to person.\n\nEveryone has every place twice, once from the mother and once from the father. So there are mostly two bands per place. These places lie between the genes and reveal nothing about looks or diseases.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'spur', n: 1, w: 'A', reset: true },
      text: {
        de: 'Drei Personen, eine Spur. Vergleiche A, B und C, zuerst an einer Stelle. Nimm dann weitere Stellen dazu, bis nur noch **eine** Person passt. Prüfe sie an allen drei Stellen.',
        zh: '三个人，一份痕迹。先在一个位点上比较 A、B、C，再增加位点，直到只剩**一个人**吻合。最后在三个位点上核对此人。',
        en: 'Three people, one trace. Compare A, B and C, first at one place. Then add more places until only **one** person fits. Check that person at all three places.'
      },
      goal: s => s.seen.includes('v:A1') && s.seen.includes('v:B1') && (s.seen.includes('v:C1') || s.seen.includes('v:C2') || s.seen.includes('v:C3')) && (s.seen.includes('v:A2') || s.seen.includes('v:A3')) && s.seen.includes('v:B3'),
      done: {
        de: 'An der ersten Stelle passen A **und** B. Erst die zweite schließt A aus: Ein einziger falscher Streifen genügt dafür. B passt überall. Ein Beweis der Schuld ist das aber nicht. Es zeigt nur, von wem das Haar sehr wahrscheinlich stammt.',
        zh: '在第一个位点，A **和** B 都吻合。第二个位点才排除 A：只要有一条带不对就够了。B 处处吻合。但这并不证明有罪，只说明头发很可能是谁的。',
        en: 'At the first place A **and** B fit. Only the second rules out A: a single wrong band is enough for that. B fits everywhere. But this is no proof of guilt. It only shows whose hair it very probably is.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'vater', v: 1, reset: true },
      text: {
        de: 'Wer ist der Vater? Das Kind hat jeden zweiten Streifen von ihm. Gelb sind die Streifen, die **nicht** von der Mutter kommen. Prüfe alle drei Männer.',
        zh: '谁是父亲？孩子每个位点有一条带来自父亲。黄色是**不是**来自母亲的条带。检查三位男士。',
        en: 'Who is the father? At every place the child has one band from him. Yellow marks the bands that do **not** come from the mother. Check all three men.'
      },
      goal: s => [1, 2, 3].every(v => s.seen.includes('m:' + v)),
      done: {
        de: 'Nur Mann 2 besitzt alle drei gelben Streifen. Mann 1 fehlt einer, Mann 3 fehlen zwei. In echten Tests untersucht man 16 und mehr Stellen, sonst könnte ein Fremder zufällig passen.',
        zh: '只有 2 号男士拥有全部三条黄色带。1 号缺一条，3 号缺两条。真正的检测要看 16 个以上的位点，否则陌生人也可能碰巧吻合。',
        en: 'Only man 2 has all three yellow bands. Man 1 lacks one, man 3 lacks two. Real tests examine 16 or more places, otherwise a stranger could fit by chance.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein DNA-Stück liegt im Gel weiter vom Start entfernt als ein anderes. Was weißt du darüber?',
            zh: '一个 DNA 片段比另一个离起点更远。这说明什么？',
            en: 'One piece of DNA lies further from the start in the gel than another. What do you know about it?'
          },
          options: [
            { de: 'Es ist kürzer.', zh: '它更短。', en: 'It is shorter.' },
            { de: 'Es ist länger.', zh: '它更长。', en: 'It is longer.' },
            { de: 'Es enthält mehr Gene.', zh: '它含有更多基因。', en: 'It contains more genes.' }
          ],
          answer: 0,
          explain: { de: 'Kurze Stücke kommen schneller durch die Poren.', zh: '短片段更快穿过细孔。', en: 'Short pieces get through the pores faster.' }
        },
        {
          q: {
            de: 'An jeder Stelle passt ein Fremder zufällig mit der Wahrscheinlichkeit 1/10. Wie groß ist die Wahrscheinlichkeit, dass er an 6 unabhängigen Stellen passt?',
            zh: '每个位点上，陌生人碰巧吻合的概率是 1/10。6 个独立位点全部吻合的概率是多少？',
            en: 'At every place a stranger fits by chance with probability 1/10. What is the probability that he or she fits at 6 independent places?'
          },
          options: [{ de: '6/10', zh: '6/10', en: '6/10' }, { de: '1/60', zh: '1/60', en: '1/60' }, { de: '1/1 000 000', zh: '1/1 000 000', en: '1/1,000,000' }],
          answer: 2,
          explain: { de: 'Man multipliziert: 1/10 sechsmal ergibt 1/10⁶.', zh: '要相乘：六个 1/10 相乘得 1/10⁶。', en: 'You multiply: 1/10 six times gives 1/10⁶.' }
        },
        {
          q: { de: 'Eineiige Zwillinge: Was zeigt ihr genetischer Fingerabdruck?', zh: '同卵双胞胎的基因指纹会怎样？', en: 'Identical twins: what does their genetic fingerprint show?' },
          options: [
            { de: 'An der Hälfte der Stellen gleiche Streifen', zh: '一半位点的条带相同', en: 'the same bands at half of the places' },
            { de: 'überall die gleichen Streifen', zh: '所有条带都相同', en: 'the same bands everywhere' },
            { de: 'überall verschiedene Streifen', zh: '所有条带都不同', en: 'different bands everywhere' }
          ],
          answer: 1,
          explain: {
            de: 'Sie stammen aus derselben befruchteten Eizelle. Der übliche Test kann sie nicht unterscheiden.',
            zh: '他们来自同一个受精卵，常规检测无法区分。',
            en: 'They come from the same fertilised egg cell. The usual test cannot tell them apart.'
          }
        }
      ]
    }
  ]
});
