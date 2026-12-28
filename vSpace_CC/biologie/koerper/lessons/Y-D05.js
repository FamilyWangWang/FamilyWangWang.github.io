/* Y-D05 · Die Sehzelle: ein Lichtteilchen genügt / 视细胞：一个光子就够了 / The vision cell: one particle of light is enough */
Lab.lesson({
  id: 'Y-D05',
  requires: [{ src: 'sims/seh3d.js', module: true }],
  sim: () => Sims.seh3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kas', t: 0, reset: true, locked: ['t'] },
      text: {
        de: 'In deiner Netzhaut sitzen rund 120 Millionen **Stäbchen** für die Dämmerung und 6 Millionen **Zapfen** für Farben. Hier liegt ein Stäbchen auf der Seite.\n\nLinks stapeln sich Scheiben voller **Rhodopsin**, einem Protein mit einem Lichtfänger aus Vitamin A. Rechts gibt die Zelle Botenstoff an die nächste Zelle ab. Oben strömt Natrium durch offene Kanäle (grün) hinein. Es ist dunkel.',
        zh: '你的视网膜里约有 1.2 亿个**视杆细胞**，负责昏暗光线，还有 600 万个**视锥细胞**，负责颜色。这里是一个横放的视杆细胞。\n\n左边叠着充满**视紫红质**的膜盘，这种蛋白质带有由维生素 A 构成的捕光分子。右边把递质交给下一个细胞。上方钠离子从开着的通道（绿色）流入。现在是黑暗。',
        en: 'In your retina there are about 120 million **rods** for dim light and 6 million **cones** for colours. Here a rod lies on its side.\n\nOn the left there is a stack of discs full of **rhodopsin**, a protein with a light catcher made of vitamin A. On the right the cell passes messenger substance to the next cell. At the top sodium flows in through open channels (green). It is dark.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kas', t: 0, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Eine Nervenzelle wird bei einem Reiz positiver und schüttet Botenstoff aus. Ein Stäbchen steht im Dunkeln bei −40 mV. Wenn Licht seine Natriumkanäle **schließt**: Was geschieht mit der Spannung?',
        zh: '神经细胞受到刺激时变得更正，并释放递质。视杆细胞在黑暗中是 −40 mV。如果光使它的钠通道**关闭**，电压会怎样？',
        en: 'When stimulated a nerve cell becomes more positive and releases messenger substance. A rod is at −40 mV in the dark. If light **closes** its sodium channels, what happens to the voltage?'
      },
      options: [
        { de: 'Sie steigt auf etwa +30 mV.', zh: '升到约 +30 mV。', en: 'It rises to about +30 mV.' },
        { de: 'Sie bleibt bei −40 mV.', zh: '保持在 −40 mV。', en: 'It stays at −40 mV.' },
        { de: 'Sie wird negativer, etwa −70 mV.', zh: '变得更负，约 −70 mV。', en: 'It becomes more negative, about −70 mV.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kas', t: 0, reset: true },
      text: { de: 'Verfolge die Kette vom Lichtteilchen bis zur Nachricht.', zh: '从光子开始，一步步追踪到最终的消息。', en: 'Follow the chain from the particle of light to the message.' },
      goal: s => [1, 2, 3, 4, 5].every(i => s.seen.includes('t:' + i)),
      done: {
        de: 'Ein einziges Lichtteilchen lässt rund 100 000 Moleküle cGMP verschwinden. Dieser Stoff hält die Kanäle offen. Ohne ihn schließen sie sich, und kein Natrium strömt mehr ein. Die Sehzelle meldet Licht also durch **Schweigen**: Sie schüttet weniger Botenstoff aus. (Das Bild zeigt den Vorgang stark vereinfacht. Ein Teilchen schließt in Wirklichkeit nur wenige Prozent der Kanäle.)',
        zh: '仅仅一个光子就能让约 100 000 个 cGMP 分子消失。正是这种物质让通道保持开放。没有它，通道关闭，钠不再流入。所以视细胞用**沉默**来报告光：它释放的递质变少了。（图中大大简化了。实际上一个光子只关闭百分之几的通道。）',
        en: 'A single particle of light makes about 100,000 molecules of cGMP disappear. This substance keeps the channels open. Without it they close, and no more sodium flows in. So the vision cell reports light by **silence**: it releases less messenger substance. (The picture is strongly simplified. In reality one particle closes only a few per cent of the channels.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hell', n: 0, hide: true, reset: true, locked: ['n'] },
      text: {
        de: '30 Lichtteilchen pro Sekunde senken die Spannung um 15 mV. Was bewirken **300**, also zehnmal so viele?',
        zh: '每秒 30 个光子使电压下降 15 mV。**300 个**，也就是十倍，会怎样？',
        en: '30 particles of light per second lower the voltage by 15 mV. What do **300**, ten times as many, do?'
      },
      options: [
        { de: 'eine Senkung um 150 mV', zh: '下降 150 mV', en: 'a drop of 150 mV' },
        { de: 'eine Senkung um knapp 30 mV', zh: '下降将近 30 mV', en: 'a drop of almost 30 mV' },
        { de: 'gar keine Änderung mehr', zh: '完全没有变化', en: 'no change at all any more' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'hell', n: 0, reset: true },
      text: {
        de: 'Erhöhe die Helligkeit bis 300. Vergleiche den Gewinn von 0 auf 30 mit dem von 270 auf 300.',
        zh: '把亮度增加到 300。比较从 0 到 30 与从 270 到 300 的变化。',
        en: 'Raise the brightness to 300. Compare the gain from 0 to 30 with that from 270 to 300.'
      },
      goal: s => s.seen.includes('n:30') && s.seen.includes('n:270') && s.seen.includes('n:300'),
      done: {
        de: 'Die ersten 30 Teilchen bringen 15 mV, die letzten 30 nicht einmal 0,3 mV. Die Kanäle sind fast alle zu, das Stäbchen ist **gesättigt**. Darum siehst du bei Tageslicht nur mit den Zapfen, und im Dämmerlicht, wenn nur Stäbchen arbeiten, sind alle Katzen grau.',
        zh: '最初的 30 个光子带来 15 mV，最后的 30 个还不到 0.3 mV。通道几乎全关了，视杆细胞已经**饱和**。所以白天你只靠视锥细胞看东西；而昏暗中只有视杆细胞工作，看什么都是灰的。',
        en: 'The first 30 particles bring 15 mV, the last 30 not even 0.3 mV. Almost all channels are closed, the rod is **saturated**. That is why you see only with the cones in daylight, and in dim light, when only rods work, all cats are grey.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'dunk', m: 0, reset: true },
      text: {
        de: 'Du gehst aus dem hellen Haus in die Nacht. Warte, bis die Stäbchen übernehmen, und dann weiter bis 30 Minuten.',
        zh: '你从明亮的屋子走进黑夜。等到视杆细胞接手，再继续等到 30 分钟。',
        en: 'You go from the bright house into the night. Wait until the rods take over, and then on to 30 minutes.'
      },
      goal: s => s.seen.includes('st') && s.seen.includes('m:30'),
      done: {
        de: 'Zuerst werden die Zapfen empfindlicher, nach etwa 5 Minuten ist dort Schluss. Rund 11 Minuten nach dem Start überholen die Stäbchen: Die Kurve hat einen Knick. Nach 30 Minuten genügt weniger als ein Zehntausendstel der Helligkeit vom Anfang. Ein einziger Blick aufs Handy macht vieles davon zunichte.',
        zh: '先是视锥细胞变得更灵敏，约 5 分钟后就到头了。大约 11 分钟时视杆细胞超过它们，曲线出现一个拐点。30 分钟后，只需不到最初亮度的万分之一。看一眼手机，就会前功尽弃大半。',
        en: 'First the cones become more sensitive, after about 5 minutes they reach their end. Around 11 minutes after the start the rods overtake: the curve has a kink. After 30 minutes less than a ten-thousandth of the initial brightness is enough. A single look at your phone undoes much of it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann gibt ein Stäbchen am meisten Botenstoff ab?', zh: '视杆细胞什么时候释放的递质最多？', en: 'When does a rod release the most messenger substance?' },
          options: [
            { de: 'im Dunkeln', zh: '在黑暗中', en: 'in the dark' },
            { de: 'bei grellem Licht', zh: '在强光下', en: 'in glaring light' },
            { de: 'beim Wechsel der Farbe', zh: '颜色改变时', en: 'when the colour changes' }
          ],
          answer: 0,
          explain: {
            de: 'Im Dunkeln sind die Kanäle offen, die Spannung liegt bei −40 mV. Licht drosselt die Abgabe.',
            zh: '黑暗中通道开着，电压为 −40 mV。光会使释放减少。',
            en: 'In the dark the channels are open and the voltage is −40 mV. Light throttles the release.'
          }
        },
        {
          q: {
            de: 'Warum hilft es, schwache Sterne ein wenig neben der Blickrichtung zu betrachten?',
            zh: '看暗弱的星星时，视线稍微偏开一点为什么有帮助？',
            en: 'Why does it help to look slightly beside a faint star?'
          },
          options: [
            { de: 'Dort ist das Auge dünner.', zh: '那里的眼球更薄。', en: 'The eye is thinner there.' },
            { de: 'In der Mitte der Netzhaut gibt es keine Stäbchen.', zh: '视网膜正中央没有视杆细胞。', en: 'There are no rods in the middle of the retina.' },
            { de: 'Sterne leuchten dann stärker.', zh: '那时星星更亮。', en: 'Stars shine more brightly then.' }
          ],
          answer: 1,
          explain: {
            de: 'Genau in der Mitte sitzen nur Zapfen, und die sind für Schwaches zu unempfindlich.',
            zh: '正中央只有视锥细胞，对弱光不够灵敏。',
            en: 'Exactly in the middle there are only cones, and they are not sensitive enough for faint light.'
          }
        },
        {
          q: {
            de: '1 Rhodopsin schaltet 100 G-Proteine an, jedes davon führt zum Abbau von 1000 cGMP. Wie stark ist die Verstärkung?',
            zh: '1 个视紫红质激活 100 个 G 蛋白，每个又使 1000 个 cGMP 被分解。放大了多少倍？',
            en: '1 rhodopsin switches on 100 G proteins, each of which leads to the breakdown of 1000 cGMP. How large is the amplification?'
          },
          options: [
            { de: '1100-fach', zh: '1100 倍', en: '1100-fold' },
            { de: '10 000-fach', zh: '10 000 倍', en: '10,000-fold' },
            { de: '100 000-fach', zh: '100 000 倍', en: '100,000-fold' }
          ],
          answer: 2,
          explain: { de: 'Die Stufen werden multipliziert: 100 · 1000 = 100 000.', zh: '各级相乘：100 · 1000 = 100 000。', en: 'The stages are multiplied: 100 · 1000 = 100,000.' }
        }
      ]
    }
  ]
});
