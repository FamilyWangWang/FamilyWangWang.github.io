/* Y-D02 · Synapse / 突触 / Synapse */
Lab.lesson({
  id: 'Y-D02',
  requires: [{ src: 'sims/synapse3d.js', module: true }],
  sim: () => Sims.synapse3d({ mode: 'modell' }),
  steps: [
    {
      type: 'predict',
      sim: { stoff: 'ohne', zeit: 0, hide: true, reset: true, locked: ['stoff', 'zeit'] },
      text: {
        de: 'Ein Nerv endet an einer Muskelfaser. Diese Kontaktstelle heißt [[synapse]]. Zwischen beiden liegt ein Spalt von etwa 50 Nanometern, gefüllt mit Flüssigkeit. Ein elektrischer Impuls erreicht das Nervenende. Wie kommt das Signal hinüber?',
        zh: '神经末梢终止在肌纤维上，这个接触点叫[[synapse]]。两者之间有约 50 纳米宽、充满液体的间隙。电冲动到达神经末梢后，信号怎样过去？',
        en: 'A nerve ends at a muscle fibre. This point of contact is called a [[synapse]]. Between the two there is a gap of about 50 nanometres, filled with liquid. An electrical impulse reaches the nerve ending. How does the signal get across?'
      },
      options: [
        { de: 'Ein Funke springt über.', zh: '电火花跳过去。', en: 'A spark jumps across.' },
        { de: 'Das Nervenende gibt einen chemischen Stoff ab.', zh: '神经末梢释放一种化学物质。', en: 'The nerve ending releases a chemical substance.' },
        { de: 'Das Nervenende berührt kurz den Muskel.', zh: '神经末梢短暂地碰一下肌肉。', en: 'The nerve ending touches the muscle briefly.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { stoff: 'ohne', zeit: 0, reset: true, locked: ['stoff'] },
      text: {
        de: 'Verfolge ein einzelnes Signal in Schritten bis mindestens 15 ms. Achte auf die Bläschen, die orangen Teilchen und den Muskel.',
        zh: '一步步追踪一个信号，至少到 15 ms。注意小泡、橙色颗粒和肌肉。',
        en: 'Follow a single signal step by step up to at least 15 ms. Watch the bubbles, the orange particles and the muscle.'
      },
      goal: s => s.seen.includes('s:ohne'),
      done: {
        de: 'Die Bläschen entleeren den [[botenstoff]] Acetylcholin. Er bindet an [[rezeptor|Rezeptoren]] (grün), Ionen strömen in den Muskel, und die Schwelle wird überschritten. Ein Enzym im Spalt (violett) zerlegt den Stoff sofort. Nach etwa 3 ms ist der Spalt fast leer und bereit für das nächste Signal.',
        zh: '小泡放出[[botenstoff]]乙酰胆碱。它与[[rezeptor]]（绿色）结合，离子流入肌肉，超过阈值。间隙中的酶（紫色）立刻把它分解。约 3 ms 后，间隙几乎空了，可以接收下一个信号。',
        en: 'The bubbles release the [[botenstoff]] acetylcholine. It binds to [[rezeptor|receptors]] (green), ions flow into the muscle, and the threshold is crossed. An enzyme in the gap (violet) breaks the substance down at once. After about 3 ms the gap is almost empty and ready for the next signal.'
      }
    },
    {
      type: 'predict',
      sim: { stoff: 'curare', zeit: 0, hide: true, reset: true, locked: ['stoff', 'zeit'] },
      text: {
        de: '**Curare** ist ein Pfeilgift aus Südamerika. Es setzt sich auf die Rezeptoren, ohne sie zu öffnen, und versperrt so dem Acetylcholin den Platz. Hier sind 7 von 8 Rezeptoren besetzt. Was geschieht, wenn der Nerv feuert?',
        zh: '**箭毒**是南美洲的一种箭头毒药。它占住受体却不打开它们，乙酰胆碱就没有位置了。这里 8 个受体中有 7 个被占。神经放电时会怎样？',
        en: '**Curare** is an arrow poison from South America. It sits on the receptors without opening them and so blocks the place for acetylcholine. Here 7 of 8 receptors are occupied. What happens when the nerve fires?'
      },
      options: [
        { de: 'Der Muskel zieht sich schwächer, aber dauerhaft zusammen.', zh: '肌肉收缩较弱，但一直收缩。', en: 'The muscle contracts more weakly but permanently.' },
        { de: 'Der Nerv gibt keinen Botenstoff mehr ab.', zh: '神经不再释放递质。', en: 'The nerve no longer releases any messenger.' },
        { de: 'Der Muskel bleibt schlaff.', zh: '肌肉保持松弛。', en: 'The muscle stays limp.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { stoff: 'curare', zeit: 0, reset: true },
      text: {
        de: 'Vergleiche Curare mit **Botulinumtoxin** (Botox), jeweils bis 15 ms. Beide lähmen. An welcher Stelle greifen sie an?',
        zh: '比较箭毒和**肉毒毒素**（保妥适），都到 15 ms。两者都会造成麻痹。它们分别作用在哪里？',
        en: 'Compare curare with **botulinum toxin** (botox), each up to 15 ms. Both paralyse. At which point do they act?'
      },
      goal: s => s.seen.includes('s:curare') && s.seen.includes('s:botox'),
      done: {
        de: 'Botox verhindert, dass sich die Bläschen entleeren. Bei Curare ist der Botenstoff da, findet aber fast keinen freien Rezeptor. Die Spannung steigt nur um 7 mV und bleibt unter der Schwelle von 20 mV. Das Ergebnis ist gleich: Lähmung.',
        zh: '肉毒毒素阻止小泡释放内容物。用箭毒时递质是有的，却几乎找不到空闲的受体，电压只升高 7 mV，达不到 20 mV 的阈值。结果相同：麻痹。',
        en: 'Botox prevents the bubbles from emptying. With curare the messenger is there but finds almost no free receptor. The voltage rises by only 7 mV and stays below the threshold of 20 mV. The result is the same: paralysis.'
      }
    },
    {
      type: 'predict',
      sim: { stoff: 'hemmer', zeit: 0, hide: true, reset: true, locked: ['stoff', 'zeit'] },
      text: {
        de: 'Nervengifte wie Sarin blockieren das **Enzym**, das Acetylcholin zerlegt. Rezeptoren und Bläschen arbeiten normal. Was passiert mit dem Muskel nach einem einzigen Signal?',
        zh: '沙林等神经毒剂会阻断分解乙酰胆碱的**酶**。受体和小泡都正常工作。只来一个信号之后，肌肉会怎样？',
        en: 'Nerve agents such as sarin block the **enzyme** that breaks down acetylcholine. Receptors and bubbles work normally. What happens to the muscle after a single signal?'
      },
      options: [
        { de: 'Er bleibt viel länger erregt.', zh: '兴奋的时间长得多。', en: 'It stays excited for much longer.' },
        { de: 'Er wird gar nicht erregt.', zh: '完全不兴奋。', en: 'It is not excited at all.' },
        { de: 'Er wird genauso kurz erregt wie sonst.', zh: '兴奋时间和平时一样短。', en: 'It is excited just as briefly as usual.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { stoff: 'hemmer', zeit: 0, reset: true },
      text: { de: 'Prüfe es bis mindestens 15 ms.', zh: '检验一下，至少到 15 ms。', en: 'Check it up to at least 15 ms.' },
      goal: s => s.seen.includes('s:hemmer'),
      done: {
        de: 'Statt knapp 3 ms bleibt die Spannung hier über 20 ms lang oberhalb der Schwelle. In Wirklichkeit folgen Krämpfe und schließlich ebenfalls Lähmung, weil die Muskelfaser dauernd erregt ist und nicht mehr antworten kann. Ein Signal braucht also auch ein **Ende**.',
        zh: '电压超过阈值的时间不再是不到 3 ms，而是 20 ms 以上。实际上会先痉挛，最后也会麻痹，因为肌纤维一直处于兴奋状态，不能再作出反应。所以信号也需要**结束**。',
        en: 'Instead of just under 3 ms the voltage stays above the threshold for more than 20 ms here. In reality cramps follow and finally paralysis too, because the muscle fibre is constantly excited and can no longer respond. So a signal also needs an **end**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum läuft ein Signal an dieser Synapse nur vom Nerv zum Muskel?',
            zh: '在这种突触上，信号为什么只能从神经传到肌肉？',
            en: 'Why does a signal at this synapse run only from nerve to muscle?'
          },
          options: [
            { de: 'Weil der Muskel schwerer ist.', zh: '因为肌肉更重。', en: 'Because the muscle is heavier.' },
            {
              de: 'Weil die Bläschen nur im Nervenende und die Rezeptoren auf der Muskelseite sitzen.',
              zh: '因为小泡只在神经末梢，受体在肌肉一侧。',
              en: 'Because the bubbles are only in the nerve ending and the receptors on the muscle side.'
            },
            { de: 'Weil der Spalt schräg ist.', zh: '因为间隙是斜的。', en: 'Because the gap is slanted.' }
          ],
          answer: 1,
          explain: { de: 'Sender und Empfänger sind verschieden gebaut.', zh: '发送方和接收方的构造不同。', en: 'Sender and receiver are built differently.' }
        },
        {
          q: {
            de: 'Bei einer Operation wurde ein curareähnliches Mittel gegeben. Womit lässt sich die Wirkung schneller beenden?',
            zh: '手术中用了类似箭毒的药物。用什么能更快地解除它的作用？',
            en: 'During an operation a curare-like drug was given. What can end its effect more quickly?'
          },
          options: [
            { de: 'mit Botulinumtoxin', zh: '肉毒毒素', en: 'with botulinum toxin' },
            { de: 'mit noch mehr Curare', zh: '更多的箭毒', en: 'with even more curare' },
            { de: 'mit einem milden Hemmer des abbauenden Enzyms', zh: '一种温和的、抑制分解酶的药物', en: 'with a mild inhibitor of the enzyme that breaks the messenger down' }
          ],
          answer: 2,
          explain: {
            de: 'Dann sammelt sich mehr Acetylcholin an und verdrängt das Mittel von den Rezeptoren.',
            zh: '这样乙酰胆碱积累得更多，把药物从受体上挤走。',
            en: 'Then more acetylcholine collects and pushes the drug off the receptors.'
          }
        },
        {
          q: {
            de: 'Wovon hängt es ab, ob ein Botenstoff eine Zelle erregt oder hemmt?',
            zh: '递质使细胞兴奋还是抑制，取决于什么？',
            en: 'What does it depend on whether a messenger excites or inhibits a cell?'
          },
          options: [
            { de: 'vom Rezeptor der empfangenden Zelle', zh: '接收细胞的受体', en: 'on the receptor of the receiving cell' },
            { de: 'von der Breite des Spalts', zh: '间隙的宽度', en: 'on the width of the gap' },
            { de: 'von der Länge des Nervs', zh: '神经的长度', en: 'on the length of the nerve' }
          ],
          answer: 0,
          explain: {
            de: 'Acetylcholin erregt den Skelettmuskel, bremst aber das Herz. Dort sitzen andere Rezeptoren.',
            zh: '乙酰胆碱使骨骼肌兴奋，却使心跳减慢。那里的受体不同。',
            en: 'Acetylcholine excites skeletal muscle but slows the heart. There are different receptors there.'
          }
        }
      ]
    }
  ]
});
