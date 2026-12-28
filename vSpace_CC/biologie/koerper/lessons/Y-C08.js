/* Y-C08 · Hormone: Botschaften im Blut / 激素：血液里的信使 / Hormones: messages in the blood */
Lab.lesson({
  id: 'Y-C08',
  requires: [{ src: 'sims/hormon3d.js', module: true }],
  sim: () => Sims.hormon3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schreck', zeit: 0, reset: true, locked: ['zeit'] },
      text: {
        de: 'Der Körper verschickt Nachrichten auf zwei Wegen. **Nerven** sind wie ein Telefon: blitzschnell und nur für einen Empfänger. **Hormone** sind wie ein Rundschreiben: Eine Drüse gibt sie ins Blut, und das Blut trägt sie überallhin.\n\nLesen können sie nur Zellen mit dem passenden Empfänger, dem **Rezeptor**.',
        zh: '身体用两种方式传递消息。**神经**像打电话：快如闪电，只通知一个对象。**激素**像群发通知：腺体把它放进血液，血液把它带到全身。\n\n只有带着合适接收器（**受体**）的细胞才能读懂它。',
        en: 'The body sends messages in two ways. **Nerves** are like a telephone: fast as lightning and for one receiver only. **Hormones** are like a circular: a gland releases them into the blood, and the blood carries them everywhere.\n\nOnly cells with the matching receiver, the **receptor**, can read them.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schreck', zeit: 0, reset: true },
      text: {
        de: 'Ein Hund springt dich bellend an! Stelle **1 Minute** nach dem Schreck ein. Was macht der Puls?',
        zh: '一条狗狂叫着向你扑来！调到受惊后 **1 分钟**。脉搏怎样了？',
        en: 'A dog leaps at you, barking! Set **1 minute** after the fright. What does the pulse do?'
      },
      goal: s => s.seen.includes('s:0') && s.seen.includes('s:1'),
      done: {
        de: 'Die Nebennieren schütten **Adrenalin** aus. Das Herz schlägt schneller, die Pupillen werden weit, Zucker strömt ins Blut. Du bist bereit zu kämpfen oder zu fliehen.',
        zh: '肾上腺释放出**肾上腺素**。心跳加快，瞳孔放大，糖涌进血液。你已经准备好战斗或逃跑。',
        en: 'The adrenal glands release **adrenaline**. The heart beats faster, the pupils widen, sugar streams into the blood. You are ready to fight or to flee.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schreck', zeit: 2, hide: true, locked: ['zeit'] },
      text: {
        de: 'Der Hund ist nach wenigen Sekunden wieder weg. Trotzdem klopft dein Herz noch **5 Minuten später** schneller als sonst. Warum vor allem?',
        zh: '几秒后狗就走了。可是 **5 分钟后**，你的心跳仍比平时快。主要原因是什么？',
        en: 'After a few seconds the dog is gone. Even so, your heart is still beating faster than usual **5 minutes later**. What is the main reason?'
      },
      options: [
        { de: 'Das Herz kann nicht so schnell langsamer werden.', zh: '心脏没法那么快慢下来。', en: 'The heart cannot slow down that fast.' },
        { de: 'Es ist noch Adrenalin im Blut.', zh: '血液里还有肾上腺素。', en: 'There is still adrenaline in the blood.' },
        { de: 'Der Hund ist noch in der Nähe.', zh: '狗还在附近。', en: 'The dog is still nearby.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schreck', zeit: 1, reset: true },
      text: { de: 'Verfolge Adrenalin und Puls, bis beide wieder normal sind.', zh: '跟踪肾上腺素和脉搏，直到两者恢复正常。', en: 'Follow adrenaline and pulse until both are normal again.' },
      goal: s => [1, 2, 3, 4].every(x => s.seen.includes('s:' + x)),
      done: {
        de: 'Ein Nervensignal ist in Sekundenbruchteilen vorbei. Ein Hormon muss erst abgebaut werden, das dauert Minuten, bei anderen Hormonen sogar Tage. Bewegung hilft: Wer nach dem Schreck losläuft, verbraucht den Zucker, der bereitgestellt wurde.',
        zh: '神经信号一瞬间就结束，激素却要先被分解，这需要几分钟，有些激素甚至要几天。活动一下有帮助：受惊后跑一跑，就能用掉已经准备好的糖。',
        en: 'A nerve signal is over in a fraction of a second. A hormone first has to be broken down, which takes minutes, with other hormones even days. Moving helps: if you run after a fright, you use up the sugar that was made ready.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regel', jod: 'm', wochen: 12, hide: true, locked: ['jod', 'wochen'] },
      text: {
        de: 'Die **Schilddrüse** macht ein Hormon, das den Körper auf Touren hält. Dafür braucht sie **Jod**. Nun fehlt Jod im Essen, und das Hormon wird knapp. Was tut die Hirnanhangsdrüse, die der Schilddrüse mit dem Hormon **TSH** Befehle gibt?',
        zh: '**甲状腺**制造一种让身体保持活力的激素，需要用到**碘**。现在食物里缺碘，这种激素不够了。垂体用激素 **TSH** 指挥甲状腺，它会怎么做？',
        en: 'The **thyroid** makes a hormone that keeps the body going. For this it needs **iodine**. Now the food lacks iodine and the hormone runs short. What does the pituitary gland do, which gives the thyroid its orders with the hormone **TSH**?'
      },
      options: [
        { de: 'Sie schickt mehr TSH.', zh: '发出更多 TSH。', en: 'It sends more TSH.' },
        { de: 'Sie schickt weniger TSH.', zh: '发出更少 TSH。', en: 'It sends less TSH.' },
        { de: 'Sie merkt nichts davon.', zh: '毫无察觉。', en: 'It does not notice.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'regel', jod: 'g', wochen: 0, reset: true },
      text: {
        de: 'Beobachte **12 Wochen** mit genug Jod und 12 Wochen mit zu wenig. Was wird aus der Schilddrüse?',
        zh: '观察碘充足的 **12 周**和碘不足的 12 周。甲状腺变成什么样了？',
        en: 'Watch **12 weeks** with enough iodine and 12 weeks with too little. What becomes of the thyroid?'
      },
      goal: s => s.seen.includes('r:g:12') && s.seen.includes('r:m:12'),
      done: {
        de: 'Normalerweise bremst das Schilddrüsenhormon das TSH, so wie ein Thermostat die Heizung abschaltet. Fehlt es, fällt die Bremse weg. Das viele TSH treibt die Drüse zum Wachsen, aber ohne Jod nützt das wenig. So entsteht ein **Kropf**. In diesem Modell läuft das im Zeitraffer, in Wirklichkeit dauert es meist Jahre.',
        zh: '平时甲状腺激素会抑制 TSH，就像温控器关掉暖气。激素不够，刹车就松开了。大量 TSH 促使腺体长大，但没有碘也帮不上忙，于是形成**甲状腺肿**（大脖子）。模型里是快进，实际上通常要好几年。',
        en: 'Normally the thyroid hormone slows down TSH, just as a thermostat switches off the heating. If it is missing, the brake is released. All that TSH drives the gland to grow, but without iodine this helps little. A **goitre** develops. In this model it runs in fast motion, in reality it usually takes years.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'regel', jod: 'g', wochen: 0, locked: ['jod', 'wochen'] },
      text: {
        de: 'Solche **Regelkreise** halten fast alles im Körper im Gleichgewicht. Der Blutzucker wird genauso geregelt, mit dem Hormon Insulin.\n\nHormone wirken in winzigen Mengen: Ein Teelöffel davon in einem Schwimmbecken wäre schon viel. Auch in der Pubertät geben Hormone den Startschuss: Die Hirnanhangsdrüse weckt Hoden oder Eierstöcke.',
        zh: '这样的**调节回路**让身体里几乎一切都保持平衡。血糖也是这样调节的，用的是胰岛素。\n\n激素只要极少量就起作用：一茶匙放进游泳池里已经算很多了。青春期也由激素发令起跑：垂体唤醒睾丸或卵巢。',
        en: 'Such **control loops** keep almost everything in the body in balance. Blood sugar is controlled in the same way, with the hormone insulin.\n\nHormones work in tiny amounts: a teaspoon of them in a swimming pool would already be a lot. In puberty too, hormones fire the starting gun: the pituitary gland wakes the testes or the ovaries.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Hormon kommt mit dem Blut an allen Zellen vorbei. Warum reagieren nur manche?',
            zh: '激素随血液经过所有细胞，为什么只有一些有反应？',
            en: 'A hormone passes all cells in the blood. Why do only some react?'
          },
          options: [
            { de: 'Nur sie haben den passenden Rezeptor.', zh: '只有它们带着合适的受体。', en: 'Only they have the matching receptor.' },
            { de: 'Nur sie sind durstig.', zh: '只有它们口渴。', en: 'Only they are thirsty.' },
            { de: 'Die anderen bekommen kein Blut.', zh: '其他细胞得不到血液。', en: 'The others get no blood.' }
          ],
          answer: 0,
          explain: { de: 'Ohne Rezeptor bleibt die Botschaft ungelesen.', zh: '没有受体，消息就读不到。', en: 'Without a receptor the message remains unread.' }
        },
        {
          q: {
            de: 'Was ist der größte Unterschied zwischen Nerven und Hormonen?',
            zh: '神经和激素最大的区别是什么？',
            en: 'What is the greatest difference between nerves and hormones?'
          },
          options: [
            { de: 'Hormone gibt es nur bei Kindern.', zh: '只有孩子才有激素。', en: 'Only children have hormones.' },
            { de: 'Nerven wirken nur nachts.', zh: '神经只在夜里起作用。', en: 'Nerves work only at night.' },
            {
              de: 'Nerven sind schnell und gezielt, Hormone langsamer und im ganzen Körper unterwegs.',
              zh: '神经快而准，激素较慢，但走遍全身。',
              en: 'Nerves are fast and targeted, hormones slower and travelling through the whole body.'
            }
          ],
          answer: 2,
          explain: { de: 'Darum nutzt der Körper beide.', zh: '所以身体两种都用。', en: 'That is why the body uses both.' }
        },
        {
          q: {
            de: 'Jemand nimmt Tabletten mit zu viel Schilddrüsenhormon. Was passiert mit dem TSH?',
            zh: '有人服用了过量的甲状腺激素片，TSH 会怎样？',
            en: 'Someone takes tablets with too much thyroid hormone. What happens to TSH?'
          },
          options: [
            { de: 'Es steigt.', zh: '上升。', en: 'It rises.' },
            { de: 'Es sinkt.', zh: '下降。', en: 'It falls.' },
            { de: 'Es bleibt genau gleich.', zh: '完全不变。', en: 'It stays exactly the same.' }
          ],
          answer: 1,
          explain: { de: 'Viel Hormon bremst die Hirnanhangsdrüse stark.', zh: '激素多，对垂体的抑制就强。', en: 'A lot of hormone strongly slows down the pituitary gland.' }
        }
      ]
    }
  ]
});
