/* L-D07 · DNA kopieren: die Replikation / 复制 DNA：半保留复制 / Copying DNA: replication */
Lab.lesson({
  id: 'L-D07',
  requires: [{ src: 'sims/replik3d.js', module: true }],
  sim: () => Sims.replik3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'mess', g: 0, reset: true, locked: ['g'] },
      text: {
        de: 'Vor jeder Teilung kopiert eine Zelle ihre ganze [[dna|DNA]]. Aber wie? Bleibt das Original ganz und daneben entsteht eine neue Kopie? Oder wird es aufgetrennt, und jede Hälfte ergänzt sich?\n\nMatthew Meselson und Franklin Stahl fanden 1958 einen Weg, das zu messen. Sie züchteten Bakterien mit **schwerem Stickstoff** ¹⁵N. Ihre DNA (violett) ist dadurch etwas schwerer. In einer schnellen Zentrifuge sammelt sie sich tiefer im Röhrchen. Danach bekamen die Bakterien nur noch leichten Stickstoff.',
        zh: '每次分裂前，细胞都要复制全部 [[dna|DNA]]。怎么复制呢？是原件保持完整，旁边另做一份新的？还是把它拆开，每一半各自补全？\n\n1958 年，马修·梅塞尔森和富兰克林·斯塔尔找到了测量的方法。他们用**重氮** ¹⁵N 培养细菌，DNA（紫色）因此略重，在高速离心机里聚在试管较低的位置。之后只给细菌普通的轻氮。',
        en: 'Before every division a cell copies all its [[dna|DNA]]. But how? Does the original stay whole while a new copy is made beside it? Or is it split, and each half is completed?\n\nIn 1958 Matthew Meselson and Franklin Stahl found a way to measure this. They grew bacteria with **heavy nitrogen** ¹⁵N. This makes their DNA (violet) slightly heavier. In a fast centrifuge it collects lower down in the tube. After that the bacteria were given only light nitrogen.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mess', g: 1, hide: true, reset: true, locked: ['g'] },
      text: {
        de: 'Angenommen, die Doppelhelix wird **aufgetrennt**, und an jede alte Hälfte lagert sich ein neuer, leichter Strang an. Was zeigt das Röhrchen nach **einer** Teilung?',
        zh: '假设双螺旋被**拆开**，每条旧链配上一条新的轻链。分裂**一次**后，试管里会看到什么？',
        en: 'Suppose the double helix is **split**, and a new light strand is added to each old half. What does the tube show after **one** division?'
      },
      options: [
        { de: 'zwei Streifen: einen schweren und einen leichten', zh: '两条带：一条重，一条轻', en: 'two bands: a heavy one and a light one' },
        { de: 'einen einzigen Streifen in der Mitte', zh: '只有中间一条带', en: 'a single band in the middle' },
        { de: 'einen einzigen leichten Streifen', zh: '只有一条轻带', en: 'a single light band' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'mess', g: 0, reset: true },
      text: {
        de: 'Lass die Bakterien sich teilen, bis 4 Teilungen erreicht sind. Verfolge die violetten Stränge.',
        zh: '让细菌一直分裂到第 4 次。注意紫色的链去了哪里。',
        en: 'Let the bacteria divide until 4 divisions are reached. Follow the violet strands.'
      },
      goal: s => ['g:1', 'g:2', 'g:4'].every(x => s.seen.includes(x)),
      done: {
        de: 'Nach einer Teilung gibt es nur den mittleren Streifen, nach zweien halb mittlere, halb leichte. Die alten Stränge verschwinden nie. Sie stecken immer in genau zwei Doppelsträngen, während die leichten zunehmen. Jede Kopie ist also **halb alt und halb neu**: Das heißt **semikonservativ**.',
        zh: '分裂一次后只有中间一条带，两次后一半在中间、一半是轻的。旧链从不消失，始终留在恰好两条双链里，而轻的越来越多。每份拷贝都是**一半旧、一半新**，这叫**半保留复制**。',
        en: 'After one division there is only the middle band, after two half middle and half light. The old strands never disappear. They are always in exactly two double strands, while the light ones increase. So every copy is **half old and half new**: this is called **semiconservative**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gabel', n: 1, lig: false, locked: ['n', 'lig'] },
      text: {
        de: 'Nun aus der Nähe. Ein Ring aus Protein, die **Helicase**, trennt die beiden Stränge. Dahinter setzt die **Polymerase** passende Bausteine an.\n\nEs gibt aber eine Schwierigkeit: Jeder Strang hat eine Richtung, von 5′ nach 3′, und die beiden alten Stränge laufen **gegeneinander**. Die Polymerase kann einen neuen Strang nur an seinem **3′-Ende** verlängern.',
        zh: '现在凑近看。一个环形蛋白质，**解旋酶**，把两条链分开。后面的**聚合酶**把配对的单体接上去。\n\n但有个难题：每条链都有方向，从 5′ 到 3′，而两条旧链方向**相反**。聚合酶只能在新链的 **3′ 端**继续延长。',
        en: 'Now from close up. A ring of protein, the **helicase**, separates the two strands. Behind it the **polymerase** adds matching building blocks.\n\nBut there is a difficulty: every strand has a direction, from 5′ to 3′, and the two old strands run in **opposite** directions. The polymerase can lengthen a new strand only at its **3′ end**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gabel', n: 0, hide: true, reset: true, locked: ['n', 'lig'] },
      text: {
        de: 'Am oberen Strang läuft die Polymerase der Gabel einfach hinterher. Am unteren müsste sie dafür in die verbotene Richtung bauen. Wie wird der untere Strang kopiert?',
        zh: '在上面那条链上，聚合酶跟着复制叉走就行。在下面，跟着走就得朝禁止的方向合成。下面的链是怎样复制的？',
        en: 'On the upper strand the polymerase simply follows the fork. On the lower one it would have to build in the forbidden direction for that. How is the lower strand copied?'
      },
      options: [
        { de: 'in kurzen Stücken, die von der Gabel weg gebaut werden', zh: '分成短片段，背着复制叉的方向合成', en: 'in short pieces that are built away from the fork' },
        { de: 'gar nicht, er bleibt einzeln', zh: '不复制，一直是单链', en: 'not at all, it stays single' },
        { de: 'Die Polymerase wechselt dort einfach die Richtung.', zh: '聚合酶在那里干脆改变方向。', en: 'The polymerase simply changes its direction there.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gabel', n: 0, lig: false, reset: true },
      text: {
        de: 'Öffne die Gabel bis 6000 Basenpaare. Verbinde danach die Stücke mit der **Ligase**.',
        zh: '把复制叉打开到 6000 个碱基对，然后用**连接酶**把片段接起来。',
        en: 'Open the fork up to 6000 base pairs. Then join the pieces with the **ligase**.'
      },
      goal: s => s.seen.includes('lig'),
      done: {
        de: 'Oben ein durchgehender Strang, unten vier Stücke. Jedes beginnt mit einem kurzen Startstück aus RNA (rot). Es wird später ersetzt, und die Ligase schließt die Lücken. Die Stücke heißen nach ihren Entdeckern Reiji und Tsuneko Okazaki **Okazaki-Fragmente**.',
        zh: '上面是一条连续的链，下面是四个片段。每个片段都以一小段 RNA（红色）开头，之后被替换，连接酶再把缺口封上。片段以发现者冈崎令治和冈崎恒子命名，叫**冈崎片段**。',
        en: 'At the top one continuous strand, at the bottom four pieces. Each begins with a short starter piece of RNA (red). It is replaced later, and the ligase closes the gaps. The pieces are named after their discoverers Reiji and Tsuneko Okazaki: **Okazaki fragments**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein alter Strang hat die Folge A T G C. Welche Bausteine lagern sich gegenüber an?',
            zh: '一条旧链的序列是 A T G C。对面会配上哪些单体？',
            en: 'An old strand has the sequence A T G C. Which building blocks are added opposite?'
          },
          options: [{ de: 'A T G C', zh: 'A T G C', en: 'A T G C' }, { de: 'G C A T', zh: 'G C A T', en: 'G C A T' }, { de: 'T A C G', zh: 'T A C G', en: 'T A C G' }],
          answer: 2,
          explain: {
            de: 'A paart mit T, G mit C. Darum enthält jede Hälfte die ganze Information.',
            zh: 'A 配 T，G 配 C。所以每一半都含有全部信息。',
            en: 'A pairs with T, G with C. So each half contains all the information.'
          }
        },
        {
          q: {
            de: 'Schwere DNA verdoppelt sich in leichter Nahrung dreimal. Welcher Anteil der Doppelstränge enthält noch einen schweren Strang?',
            zh: '重 DNA 在轻培养液中复制三次。还含有一条重链的双链占多少？',
            en: 'Heavy DNA doubles three times in light food. What share of the double strands still contains a heavy strand?'
          },
          options: [{ de: 'ein Viertel', zh: '四分之一', en: 'one quarter' }, { de: 'die Hälfte', zh: '一半', en: 'one half' }, { de: 'keiner', zh: '没有', en: 'none' }],
          answer: 0,
          explain: {
            de: 'Aus einem Doppelstrang werden 8. Die zwei alten Stränge stecken in zweien davon: 2 von 8.',
            zh: '一条双链变成 8 条，两条旧链分别在其中两条里：8 条中的 2 条。',
            en: 'One double strand becomes 8. The two old strands are in two of them: 2 out of 8.'
          }
        },
        {
          q: { de: 'Warum entsteht einer der beiden neuen Stränge in Stücken?', zh: '为什么两条新链中有一条是分段合成的？', en: 'Why is one of the two new strands made in pieces?' },
          options: [
            { de: 'Weil dort Bausteine fehlen.', zh: '因为那里缺少单体。', en: 'Because building blocks are missing there.' },
            {
              de: 'Weil die alten Stränge gegenläufig sind und die Polymerase nur am 3′-Ende anbaut.',
              zh: '因为两条旧链方向相反，而聚合酶只能在 3′ 端延长。',
              en: 'Because the old strands run in opposite directions and the polymerase adds only at the 3′ end.'
            },
            { de: 'Weil die Helicase den Strang zerschneidet.', zh: '因为解旋酶把链切断了。', en: 'Because the helicase cuts the strand.' }
          ],
          answer: 1,
          explain: {
            de: 'Die Helicase trennt die Stränge nur voneinander, sie zerschneidet sie nicht.',
            zh: '解旋酶只是把两条链分开，并不切断它们。',
            en: 'The helicase only separates the strands from each other, it does not cut them.'
          }
        }
      ]
    }
  ]
});
