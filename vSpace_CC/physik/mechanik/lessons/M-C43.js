/* M-C43 · Der versteckte Stoß / 藏起来的碰撞 / The hidden collision */
Lab.lesson({
  id: 'M-C43',
  requires: [{ src: 'sims/verdeckt3d.js', module: true }],
  sim: () => Sims.verdeckt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ort', x: 2, t: 3, zeit: 0, locked: ['x', 't'] },
      text: {
        de: 'Zwei Wagen gleiten ohne Reibung auf einer 4 m langen Bahn aufeinander zu. In der Mitte verdeckt eine Haube das Geschehen.\n\nIm **Fahrtbild** steht die Zeit nach oben. Jeder Wagen zeichnet eine Linie, solange man ihn sieht. Schiebe die Uhrzeit weiter und vergleiche.',
        zh: '两辆小车在 4 m 长的轨道上无摩擦地相向滑行，中间有个罩子挡住了视线。\n\n**运动图**中时间向上。小车看得见的时候会画出一条线。拨动时刻，比较一下。',
        en: 'Two carts glide towards each other without friction on a track 4 m long. In the middle a cover hides what happens.\n\nIn the **track diagram** time goes upwards. Every cart draws a line as long as you can see it. Move the time on and compare.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ort', x: 1.8, t: 3, zeit: 0, reset: true },
      text: {
        de: 'Ohne Kräfte fahren die Wagen **gleichmäßig** weiter, auch unter der Haube. Verschiebe den roten Punkt, bis alle vier Linien **ohne Knick** in ihn hineinlaufen.\n\nWo und wann war der Stoß?',
        zh: '没有力时，小车即使在罩子下面也**匀速**前进。移动红点，直到四条线都**笔直**地通到它。\n\n碰撞发生在哪里、什么时候？',
        en: 'Without forces the carts move on **uniformly**, under the cover too. Shift the red dot until all four lines run into it **without a bend**.\n\nWhere and when was the collision?'
      },
      goal: s => s.seen.includes('o:2.4:4'),
      done: {
        de: 'Bei **2,4 m** nach **4 s**. Blau fährt 0,6 m/s und schafft in 4 s 2,4 m. Gold kommt von 4 m mit 0,4 m/s und ist dann auch bei 2,4 m.\n\nAuch die Linien nach dem Stoß treffen sich rückwärts verlängert genau dort. Das ist eine gute Probe.',
        zh: '在 **2.4 m** 处，**4 s** 时。蓝车速度 0.6 m/s，4 s 走 2.4 m。金车从 4 m 处以 0.4 m/s 过来，这时也在 2.4 m。\n\n碰后的两条线倒着延长，也恰好在那里相交。这是很好的验算。',
        en: 'At **2.4 m** after **4 s**. Blue moves at 0.6 m/s and covers 2.4 m in 4 s. Gold comes from 4 m at 0.4 m/s and is then at 2.4 m too.\n\nThe lines after the collision also meet exactly there when extended backwards. That is a good check.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'masse', k: 1, zeit: 0, hide: true, locked: ['k', 'zeit'] },
      text: {
        de: 'Blau kam mit 0,6 m/s und verlässt die Haube mit **0,9 m/s rückwärts**. Gold kam mit 0,4 m/s und fährt danach nur noch **0,1 m/s** zurück. Welcher Wagen hat mehr Masse?',
        zh: '蓝车以 0.6 m/s 进去，以 **0.9 m/s 反向**出来。金车以 0.4 m/s 进去，出来时只以 **0.1 m/s** 返回。哪辆质量大？',
        en: 'Blue came at 0.6 m/s and leaves the cover at **0.9 m/s backwards**. Gold came at 0.4 m/s and afterwards moves back at only **0.1 m/s**. Which cart has more mass?'
      },
      options: [
        { de: 'Blau, denn es ist danach schneller', zh: '蓝车，因为它之后更快', en: 'blue, because it is faster afterwards' },
        { de: 'Gold, denn seine Geschwindigkeit ändert sich weniger', zh: '金车，因为它的速度变化较小', en: 'gold, because its velocity changes less' },
        { de: 'beide gleich viel', zh: '一样大', en: 'both the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'masse', k: 1, zeit: 0, reset: true },
      text: {
        de: 'Die dicken Linien sind gemessen, die gestrichelten berechnet das Modell für einen **elastischen** Stoß. Finde das Massenverhältnis, bei dem beide übereinstimmen.',
        zh: '粗线是测量结果，虚线是模型按**弹性**碰撞算出来的。找出使两者重合的质量比。',
        en: 'The thick lines are measured, the dashed ones are calculated by the model for an **elastic** collision. Find the mass ratio at which both agree.'
      },
      goal: s => s.seen.includes('k:3'),
      done: {
        de: 'Gold hat die **dreifache** Masse. Man kann es auch rechnen: Blau ändert sich um 0,6 + 0,9 = 1,5 m/s, Gold um 0,4 + 0,1 = 0,5 m/s.\n\nDie Kräfte beim Stoß sind gleich groß, also verhalten sich die Massen **umgekehrt** wie die Änderungen: 1,5 : 0,5 = 3.',
        zh: '金车的质量是**三倍**。也可以算出来：蓝车变化 0.6 + 0.9 = 1.5 m/s，金车变化 0.4 + 0.1 = 0.5 m/s。\n\n碰撞时两力大小相等，所以质量与速度变化成**反比**：1.5 : 0.5 = 3。',
        en: 'Gold has **three times** the mass. You can also calculate it: blue changes by 0.6 + 0.9 = 1.5 m/s, gold by 0.4 + 0.1 = 0.5 m/s.\n\nThe forces in the collision are equally large, so the masses are in the **inverse** ratio of the changes: 1.5 : 0.5 = 3.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'masse', k: 2, zeit: 6, reset: true },
      text: {
        de: 'Probiere zwei besondere Fälle: Massen **gleich** (1) und Gold **viermal** so schwer (4). Achte auf die gestrichelten Linien.',
        zh: '试两个特殊情况：质量**相等**（1）和金车**四倍**重（4）。注意虚线。',
        en: 'Try two special cases: masses **equal** (1) and gold **four times** as heavy (4). Watch the dashed lines.'
      },
      goal: s => s.seen.includes('k:1') && s.seen.includes('k:4'),
      done: {
        de: 'Bei gleichen Massen **tauschen** die Wagen ihre Geschwindigkeiten: Die Linien laufen gerade durch. Wären beide gleich gefärbt, sähe es aus, als wären sie durcheinander hindurchgefahren.\n\nBei 4 bleibt Gold unter der Haube **stehen**. Es kommt nur Blau wieder heraus.',
        zh: '质量相等时，两车**交换**速度：线笔直穿过。如果两车颜色一样，看上去就像互相穿过去了。\n\n为 4 时，金车**停**在罩子下面，只有蓝车出来。',
        en: 'With equal masses the carts **exchange** their velocities: the lines run straight through. If both had the same colour, it would look as if they had passed through each other.\n\nFor 4, gold **stays still** under the cover. Only blue comes out again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'klett', k: 1.5, zeit: 0, hide: true, locked: ['k', 'zeit'] },
      text: {
        de: 'Jetzt haben die Wagen **Klettband** und bleiben aneinander hängen. Blau hat 1 kg und 0,6 m/s, Gold 1,5 kg und 0,4 m/s entgegen. Was kommt unter der Haube hervor?',
        zh: '现在车上有**魔术贴**，碰后粘在一起。蓝车 1 kg、0.6 m/s，金车 1.5 kg、0.4 m/s 迎面而来。罩子下面会出来什么？',
        en: 'Now the carts have **Velcro** and stick together. Blue has 1 kg and 0.6 m/s, gold 1.5 kg and 0.4 m/s the other way. What comes out from under the cover?'
      },
      options: [
        { de: 'das Paar, langsam nach rechts', zh: '两车一起慢慢向右', en: 'the pair, slowly to the right' },
        { de: 'das Paar, langsam nach links', zh: '两车一起慢慢向左', en: 'the pair, slowly to the left' },
        { de: 'nichts, das Paar bleibt stehen', zh: '什么也没有，它们停住了', en: 'nothing, the pair stands still' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'klett', k: 1, zeit: 8, reset: true },
      text: {
        de: 'Verändere die Masse von Gold. Bei welchem Verhältnis bleibt das Paar stehen? Sieh dir auch **3** an.',
        zh: '改变金车的质量。比值是多少时两车停住？也看看 **3**。',
        en: 'Change the mass of gold. At which ratio does the pair stand still? Also look at **3**.'
      },
      goal: s => s.seen.includes('s:1.5') && s.seen.includes('s:3'),
      done: {
        de: 'Bei **1,5**: 1 · 0,6 = 1,5 · 0,4. Beide Impulse sind gleich groß und entgegengesetzt, zusammen null.\n\nDer Impuls bleibt erhalten, die Bewegungsenergie **nicht**: Sie ist ganz in Wärme und Verformung übergegangen. Bei 3 fährt das Paar mit 0,15 m/s nach links.',
        zh: '**1.5** 时：1 × 0.6 = 1.5 × 0.4。两个动量大小相等、方向相反，合起来为零。\n\n动量守恒，动能却**不**守恒：它全部变成了热和形变。为 3 时，两车以 0.15 m/s 向左走。',
        en: 'At **1.5**: 1 · 0.6 = 1.5 · 0.4. Both momenta are equally large and opposite, together zero.\n\nMomentum is conserved, kinetic energy is **not**: it has gone completely into heat and deformation. At 3 the pair moves left at 0.15 m/s.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Im Stoß ändert sich A um 2 m/s und B um 0,5 m/s. Wie verhalten sich die Massen?',
            zh: '碰撞中 A 的速度变化 2 m/s，B 变化 0.5 m/s。质量之比是多少？',
            en: 'In a collision A changes by 2 m/s and B by 0.5 m/s. What is the ratio of the masses?'
          },
          options: [
            { de: 'A hat die vierfache Masse.', zh: 'A 的质量是四倍。', en: 'A has four times the mass.' },
            { de: 'B hat die vierfache Masse.', zh: 'B 的质量是四倍。', en: 'B has four times the mass.' },
            { de: 'B hat die doppelte Masse.', zh: 'B 的质量是两倍。', en: 'B has twice the mass.' }
          ],
          answer: 1,
          explain: {
            de: 'Massen und Änderungen stehen im umgekehrten Verhältnis: 2 : 0,5 = 4.',
            zh: '质量与速度变化成反比：2 : 0.5 = 4。',
            en: 'Masses and changes are in inverse ratio: 2 : 0.5 = 4.'
          }
        },
        {
          q: {
            de: 'Warum darf man die Linien unter der Haube gerade weiterzeichnen?',
            zh: '为什么可以把罩子下面的线直着画下去？',
            en: 'Why may you continue the lines straight under the cover?'
          },
          options: [
            { de: 'Weil ohne Kraft das Tempo gleich bleibt.', zh: '因为没有力，速度不变。', en: 'Because without a force the speed stays the same.' },
            { de: 'Weil die Haube sie schiebt.', zh: '因为罩子推着它们。', en: 'Because the cover pushes them.' },
            { de: 'Weil alle Bewegungen gerade Linien ergeben.', zh: '因为所有运动画出来都是直线。', en: 'Because all motions give straight lines.' }
          ],
          answer: 0,
          explain: {
            de: 'Erst im Stoß wirkt eine Kraft, und nur dort knickt die Linie.',
            zh: '只有碰撞时才有力，线也只在那里转折。',
            en: 'Only in the collision does a force act, and only there does the line bend.'
          }
        },
        {
          q: {
            de: '2 kg mit 3 m/s treffen auf 1 kg in Ruhe und bleiben hängen. Wie schnell ist das Paar?',
            zh: '2 kg 的物体以 3 m/s 撞上静止的 1 kg 物体并粘住。之后速度多大？',
            en: '2 kg at 3 m/s hit 1 kg at rest and stick. How fast is the pair?'
          },
          options: [{ de: '1,5 m/s', zh: '1.5 m/s', en: '1.5 m/s' }, { de: '3 m/s', zh: '3 m/s', en: '3 m/s' }, { de: '2 m/s', zh: '2 m/s', en: '2 m/s' }],
          answer: 2,
          explain: { de: 'Impuls 2 · 3 = 6, verteilt auf 3 kg: 2 m/s.', zh: '动量 2 × 3 = 6，分给 3 kg：2 m/s。', en: 'Momentum 2 · 3 = 6, shared by 3 kg: 2 m/s.' }
        },
        {
          q: {
            de: 'Zwei gleich schwere, gleich gefärbte Wagen stoßen elastisch unter einer Haube. Was kann man von außen nicht entscheiden?',
            zh: '两辆质量和颜色都相同的小车在罩子下弹性碰撞。从外面无法判断什么？',
            en: 'Two carts of equal mass and colour collide elastically under a cover. What can you not decide from outside?'
          },
          options: [
            { de: 'ob sie gestoßen haben oder aneinander vorbeigefahren sind', zh: '它们是相撞了，还是擦肩而过', en: 'whether they collided or passed each other' },
            { de: 'wann sie sich begegnet sind', zh: '它们何时相遇', en: 'when they met' },
            { de: 'wo sie sich begegnet sind', zh: '它们在哪里相遇', en: 'where they met' }
          ],
          answer: 0,
          explain: { de: 'In beiden Fällen laufen die Linien gerade weiter.', zh: '两种情况下，线都笔直延续。', en: 'In both cases the lines run straight on.' }
        }
      ]
    }
  ]
});
