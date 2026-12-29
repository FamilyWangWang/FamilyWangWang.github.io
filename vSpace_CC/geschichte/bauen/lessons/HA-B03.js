/* HA-B03 · Die Pyramide: zwei Millionen Blöcke / 金字塔：两百多万块石头 / The pyramid: two million blocks */
Lab.lesson({
  id: 'HA-B03',
  requires: [{ src: 'sims/pyramide3d.js', module: true }],
  sim: () => Sims.pyramide3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rampe', grad: 12, reset: true, locked: ['grad'] },
      text: {
        de: 'Die große Pyramide des **Cheops** ist rund 4500 Jahre alt. Sie war 147 m hoch und besteht aus etwa 2,3 Millionen Blöcken. Ein Block wiegt im Mittel 2,5 Tonnen.\n\nSicher ist: Man zog Blöcke auf **Schlitten** und benutzte **Rampen**. Wie die Rampen genau verliefen, ist bis heute umstritten.',
        zh: '**胡夫**大金字塔约有 4500 年历史。它原高 147 m，由大约 230 万块石头砌成，平均每块重 2.5 吨。\n\n可以肯定的是：人们用**滑橇**拖石头，也用了**坡道**。坡道究竟怎么铺，至今还有争论。',
        en: 'The great pyramid of **Khufu** is about 4500 years old. It was 147 m high and consists of about 2.3 million blocks. A block weighs 2.5 tonnes on average.\n\nOne thing is certain: people pulled blocks on **sledges** and used **ramps**. How exactly the ramps ran is disputed to this day.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rampe', grad: 12, hide: true, locked: ['grad'] },
      text: {
        de: 'Bei 12° Steigung ziehen 41 Menschen einen Block. Der Schlitten **reibt** am Boden. Die Rampe wird nun viermal so flach: 3°. Wie viele braucht man?',
        zh: '坡度 12° 时，拉一块石头要 41 人。滑橇和地面有**摩擦**。现在坡道平缓到四分之一：3°。需要多少人？',
        en: 'At a slope of 12° it takes 41 people to pull a block. The sledge **rubs** on the ground. Now the ramp is made four times as flat: 3°. How many are needed?'
      },
      options: [
        { de: 'etwa 10, also ein Viertel', zh: '约 10 人，即四分之一', en: 'about 10, so a quarter' },
        { de: 'deutlich mehr als ein Viertel', zh: '远多于四分之一', en: 'clearly more than a quarter' },
        { de: 'mehr als 41', zh: '超过 41 人', en: 'more than 41' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rampe', grad: 8, reset: true },
      text: {
        de: 'Vergleiche **3°** mit **12°**. Achte auf Menschen **und** Länge der Rampe.',
        zh: '比较 **3°** 和 **12°**。注意人数**和**坡道长度。',
        en: 'Compare **3°** with **12°**. Watch the people **and** the length of the ramp.'
      },
      goal: s => s.seen.includes('r:3') && s.seen.includes('r:12'),
      done: {
        de: '29 oder 41 Menschen. Die Reibung bleibt nämlich fast gleich, egal wie flach die Rampe ist. Dafür wächst die Rampe von 280 m auf 1140 m! Eine flache Rampe spart Kraft, ist aber selbst ein riesiges Bauwerk.',
        zh: '29 人或 41 人。因为不管坡道多平，摩擦几乎不变。代价是坡道从 280 m 变成 1140 m！平缓的坡道省力，但它本身就是一项巨大工程。',
        en: '29 or 41 people. The friction stays almost the same, however flat the ramp is. In return the ramp grows from 280 m to 1140 m! A flat ramp saves force but is itself a huge structure.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'menge', x: 50, hide: true, locked: ['x'] },
      text: {
        de: 'Die Pyramide ist bis zur **halben Höhe** gebaut. Wie viele der Steine liegen schon?',
        zh: '金字塔已经建到**一半高**。用掉了多少石头？',
        en: 'The pyramid is built up to **half its height**. How many of the stones are already in place?'
      },
      options: [{ de: 'etwa 50 %', zh: '约 50 %', en: 'about 50 %' }, { de: 'etwa 70 %', zh: '约 70 %', en: 'about 70 %' }, { de: 'etwa 88 %', zh: '约 88 %', en: 'about 88 %' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'menge', x: 50, reset: true },
      text: {
        de: 'Bei welcher Höhe ist ungefähr die **Hälfte der Steine** verbaut?',
        zh: '建到多高时，大约用掉**一半的石头**？',
        en: 'At which height is about **half of the stones** in place?'
      },
      goal: s => s.seen.includes('m:20'),
      done: {
        de: 'Schon bei 20 % der Höhe, also knapp 30 m! Die fehlende Spitze ist eine kleine Pyramide. Bei halber Höhe ist sie halb so breit, halb so tief und halb so hoch: ½ · ½ · ½ = ⅛ der Steine. Der Bau ist unten am größten und oben nur noch schwierig.',
        zh: '才 20 % 的高度，还不到 30 m！缺的塔尖是一座小金字塔。建到一半高时，它的长、宽、高都是一半：½ × ½ × ½ = ⅛ 的石头。下面工程量最大，上面只是难度大。',
        en: 'Already at 20 % of the height, just under 30 m! The missing top is a small pyramid. At half height it is half as wide, half as deep and half as high: ½ · ½ · ½ = ⅛ of the stones. At the bottom the work is greatest, at the top it is only difficult.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', jahre: 20, hide: true, locked: ['jahre'] },
      text: {
        de: '2,3 Millionen Blöcke in **20 Jahren**. Gearbeitet wird an 300 Tagen im Jahr, zehn Stunden am Tag. Wie oft muss ein Block fertig liegen?',
        zh: '**20 年**砌 230 万块。每年工作 300 天，每天十小时。多久就得放好一块？',
        en: '2.3 million blocks in **20 years**. People work on 300 days a year, ten hours a day. How often must a block be in place?'
      },
      options: [
        { de: 'etwa alle eineinhalb Minuten', zh: '大约每一分半钟', en: 'about every one and a half minutes' },
        { de: 'etwa alle 15 Minuten', zh: '大约每 15 分钟', en: 'about every 15 minutes' },
        { de: 'etwa alle eineinhalb Stunden', zh: '大约每一个半小时', en: 'about every one and a half hours' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zeit', jahre: 20, reset: true },
      text: {
        de: 'Wie sieht eine Stunde Arbeit bei **10** und bei **30** Jahren Bauzeit aus?',
        zh: '工期 **10** 年和 **30** 年时，一小时的活是什么样？',
        en: 'What does one hour of work look like with **10** and with **30** years of building?'
      },
      goal: s => s.seen.includes('z:10') && s.seen.includes('z:30'),
      done: {
        de: '77 oder 26 Blöcke in jeder Stunde. Ein einziger Schlittenweg genügt dafür nicht: Viele Gruppen arbeiteten gleichzeitig auf mehreren Wegen. Das größte Wunder der Pyramide ist die **Organisation**.',
        zh: '每小时 77 块或 26 块。只靠一条滑橇道远远不够：许多小组同时在好几条路上干活。金字塔最大的奇迹是**组织**。',
        en: '77 or 26 blocks in every hour. A single sledge track is not enough for that: many teams worked at the same time on several tracks. The greatest wonder of the pyramid is the **organisation**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'menge', x: 80 },
      text: {
        de: 'Wer arbeitete dort? Neben den Pyramiden fand man Bäckereien, Schlafhäuser und Gräber der Arbeiter. Verheilte Knochenbrüche zeigen, dass Verletzte versorgt wurden. Vermutlich waren es bezahlte Handwerker und Bauern, die für einige Monate kamen, nicht Tausende Sklaven in Ketten.\n\nIm Jahr 2013 fand man am Roten Meer sogar das **Tagebuch** eines Aufsehers namens Merer, der Kalksteinblöcke mit dem Schiff brachte.',
        zh: '是谁在那里干活？人们在金字塔旁找到了面包房、宿舍和工人的坟墓。愈合的骨折说明伤员得到了照顾。他们很可能是有报酬的工匠，以及来服役几个月的农民，而不是成千上万戴着锁链的奴隶。\n\n2013 年，人们在红海边甚至找到一位名叫梅勒的监工的**日记**，他负责用船运石灰石。',
        en: 'Who worked there? Next to the pyramids bakeries, sleeping quarters and graves of the workers were found. Healed bone fractures show that the injured were cared for. Probably they were paid craftsmen and farmers who came for a few months, not thousands of slaves in chains.\n\nIn 2013 even the **diary** of an overseer called Merer was found by the Red Sea. He brought limestone blocks by ship.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was gewinnt und was verliert man mit einer flacheren Rampe?', zh: '坡道更平缓，得到什么、失去什么？', en: 'What is gained and what is lost with a flatter ramp?' },
          options: [
            { de: 'weniger Kraft, aber ein längerer Weg', zh: '省力，但路更长', en: 'less force but a longer way' },
            { de: 'weniger Kraft und ein kürzerer Weg', zh: '省力，路也更短', en: 'less force and a shorter way' },
            { de: 'mehr Kraft, aber ein kürzerer Weg', zh: '费力，但路更短', en: 'more force but a shorter way' }
          ],
          answer: 0,
          explain: { de: 'Das gilt für jede schiefe Ebene.', zh: '所有斜面都是这样。', en: 'That holds for every inclined plane.' }
        },
        {
          q: {
            de: 'Eine Pyramide ist bis zur halben Höhe fertig. Welcher Teil der Steine fehlt noch?',
            zh: '金字塔建到一半高。还缺几分之几的石头？',
            en: 'A pyramid is finished up to half its height. Which part of the stones is still missing?'
          },
          options: [{ de: 'ein Achtel', zh: '八分之一', en: 'an eighth' }, { de: 'ein Viertel', zh: '四分之一', en: 'a quarter' }, { de: 'die Hälfte', zh: '一半', en: 'half' }],
          answer: 0,
          explain: { de: '½ · ½ · ½ = ⅛', zh: '½ × ½ × ½ = ⅛', en: '½ · ½ · ½ = ⅛' }
        },
        {
          q: { de: 'Was weiß man über den Bau **nicht** sicher?', zh: '关于建造过程，哪一点还**不**确定？', en: 'What is **not** known for certain about the building?' },
          options: [
            { de: 'ob es Schlitten gab', zh: '有没有滑橇', en: 'whether there were sledges' },
            { de: 'wie die Rampen genau verliefen', zh: '坡道究竟怎样铺设', en: 'how exactly the ramps ran' },
            { de: 'aus welchem Stein der größte Teil ist', zh: '主要用的是什么石头', en: 'which stone most of it is made of' }
          ],
          answer: 1,
          explain: { de: 'Es gibt mehrere Vorschläge und keinen Beweis.', zh: '有好几种设想，但没有证据。', en: 'There are several proposals and no proof.' }
        }
      ]
    }
  ]
});
