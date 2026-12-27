/* Y-B05 · Wirbelsäule / 脊柱 / Spine */
Lab.lesson({
  id: 'Y-B05',
  requires: [{ src: 'sims/wirbel3d.js', module: true }],
  sim: () => Sims.wirbel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', was: 'brust', hide: true, reset: true, locked: ['was'] },
      text: {
        de: 'Das ist eine menschliche Wirbelsäule von der Seite. Vorn ist rechts. Sie besteht aus vielen einzelnen Knochen, den **Wirbeln**.\n\nZwischen den Wirbeln liegen blaue Polster, die [[bandscheibe]]n. Von der Seite gesehen hat die Wirbelsäule die Form eines doppelten S.',
        zh: '这是从侧面看到的人的脊柱，右边是身体前方。它由许多块骨头组成，叫**椎骨**。\n\n椎骨之间有蓝色的软垫，叫[[bandscheibe]]。从侧面看，脊柱像两个连在一起的 S。',
        en: 'This is a human spine seen from the side. The front is on the right. It consists of many single bones, the **vertebrae**.\n\nBetween the vertebrae there are blue cushions, the [[bandscheibe]]s. Seen from the side, the spine has the shape of a double S.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', was: 'hals', reset: true },
      text: {
        de: 'Sieh dir alle fünf Abschnitte an. Wie viele Wirbel haben sie? Wo sind die Wirbel am dicksten?',
        zh: '看看全部五个部分。各有几块椎骨？哪里的椎骨最粗？',
        en: 'Look at all five sections. How many vertebrae do they have? Where are the vertebrae thickest?'
      },
      goal: s => ['hals', 'brust', 'lende', 'kreuz', 'steiss'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Hals, Brust und Lende haben zusammen 7 + 12 + 5 = 24 bewegliche Wirbel. Darunter sind die Wirbel zu Kreuzbein und Steißbein verwachsen. Nach unten werden die Wirbel dicker, denn sie tragen immer mehr Gewicht.',
        zh: '颈、胸、腰一共有 7 + 12 + 5 = 24 块能活动的椎骨。再往下，椎骨长在一起，成为骶骨和尾骨。越往下椎骨越粗，因为承受的重量越来越大。',
        en: 'Neck, chest and lower back together have 7 + 12 + 5 = 24 movable vertebrae. Below them the vertebrae have fused into the sacrum and the tailbone. Further down the vertebrae get thicker because they carry more and more weight.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', art: 'rund', m: 0, hide: true, reset: true, locked: ['art', 'm'] },
      text: {
        de: 'Jemand beugt sich mit rundem Rücken nach vorn. Oberkörper, Kopf und Arme wiegen zusammen etwa 40 kg. Die Rückenmuskeln halten den Oberkörper fest. Wie stark wird die unterste Bandscheibe zusammengedrückt?',
        zh: '有人弯着腰向前俯身。上身、头和手臂加起来约重 40 kg，由背部肌肉拉住。最下面的椎间盘受到多大的挤压？',
        en: 'Someone bends forwards with a bent back. Upper body, head and arms together weigh about 40 kg. The back muscles hold the upper body. How strongly is the lowest disc squeezed?'
      },
      options: [
        { de: 'so stark wie vom Gewicht von etwa 40 kg', zh: '相当于约 40 kg 的重量', en: 'as by the weight of about 40 kg' },
        { de: 'so stark wie vom Gewicht von etwa 240 kg', zh: '相当于约 240 kg 的重量', en: 'as by the weight of about 240 kg' },
        { de: 'fast gar nicht, denn die Muskeln halten alles', zh: '几乎没有，因为肌肉承担了一切', en: 'hardly at all, because the muscles hold everything' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'heben', art: 'rund', m: 0, reset: true, locked: ['art'] },
      text: {
        de: 'Lies die Kraft ohne Kiste ab. Stelle dann eine Kiste von 20 kg ein.',
        zh: '读出没有箱子时的力，然后把箱子调到 20 kg。',
        en: 'Read off the force without a box. Then set a box of 20 kg.'
      },
      goal: s => s.seen.includes('h:rund:20'),
      done: {
        de: 'Schon ohne Kiste sind es 2400 N, mit 20 kg sogar 4400 N. Die Muskeln ziehen nur 5 cm hinter der Bandscheibe, die Last hängt weit davor. Deshalb müssen sie sehr kräftig ziehen, und dieser Zug drückt die Wirbel zusammen.',
        zh: '没有箱子就已经有 2400 N，加上 20 kg 后达到 4400 N。肌肉只在椎间盘后方 5 cm 处拉，而重物在前面很远。所以肌肉要用很大的力，这个拉力把椎骨压在一起。',
        en: 'Even without a box it is 2400 N, with 20 kg as much as 4400 N. The muscles pull only 5 cm behind the disc, the load hangs far in front of it. So they have to pull very hard, and this pull presses the vertebrae together.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', art: 'knie', m: 20, hide: true, reset: true, locked: ['art', 'm'] },
      text: {
        de: 'Jetzt wird dieselbe 20-kg-Kiste aus den Knien gehoben, mit geradem Rücken und nah am Körper. Mit rundem Rücken waren es 4400 N. Und jetzt?',
        zh: '现在屈膝蹲下，挺直背，把同一个 20 kg 的箱子贴近身体搬起。弯腰时是 4400 N，现在呢？',
        en: 'Now the same 20 kg box is lifted from the knees, with a straight back and close to the body. With a bent back it was 4400 N. And now?'
      },
      options: [
        { de: 'genauso viel, denn die Kiste ist gleich schwer', zh: '一样大，因为箱子一样重', en: 'just as much, because the box weighs the same' },
        { de: 'mehr, weil man tiefer hinuntergeht', zh: '更大，因为蹲得更低', en: 'more, because you go down lower' },
        { de: 'deutlich weniger', zh: '小得多', en: 'clearly less' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'heben', art: 'rund', m: 20, reset: true, locked: ['m'] },
      text: { de: 'Vergleiche beide Arten zu heben bei 20 kg.', zh: '比较搬 20 kg 时的两种方法。', en: 'Compare both ways of lifting at 20 kg.' },
      goal: s => s.seen.includes('h:rund:20') && s.seen.includes('h:knie:20'),
      done: {
        de: 'Aus den Knien sind es nur noch 2560 N statt 4400 N. Die Last ist gleich, aber der Hebel ist kürzer, weil Kiste und Oberkörper näher an der Wirbelsäule sind.',
        zh: '屈膝搬只有 2560 N，而不是 4400 N。重物一样，但箱子和上身离脊柱更近，力臂更短。',
        en: 'From the knees it is only 2560 N instead of 4400 N. The load is the same, but the lever is shorter because box and upper body are closer to the spine.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu dienen die Bandscheiben?', zh: '椎间盘有什么用？', en: 'What are the discs for?' },
          options: [
            { de: 'Sie leiten Befehle vom Gehirn weiter.', zh: '传递大脑的命令。', en: 'They pass on orders from the brain.' },
            { de: 'Sie federn Stöße ab und machen die Wirbelsäule beweglich.', zh: '缓冲震动，并让脊柱能弯曲。', en: 'They cushion shocks and make the spine movable.' },
            { de: 'Sie bilden neue Blutzellen.', zh: '制造新的血细胞。', en: 'They form new blood cells.' }
          ],
          answer: 1,
          explain: {
            de: 'Befehle leitet das Rückenmark, das im Wirbelkanal hinter den Bandscheiben liegt.',
            zh: '传递命令的是脊髓，它在椎间盘后面的椎管里。',
            en: 'Orders are passed on by the spinal cord, which lies in the canal behind the discs.'
          }
        },
        {
          q: { de: 'Warum sind Lendenwirbel dicker als Halswirbel?', zh: '腰椎为什么比颈椎粗？', en: 'Why are lumbar vertebrae thicker than neck vertebrae?' },
          options: [
            {
              de: 'Sie tragen den ganzen Oberkörper, die Halswirbel nur den Kopf.',
              zh: '腰椎承担整个上身，颈椎只承担头部。',
              en: 'They carry the whole upper body, the neck vertebrae only the head.'
            },
            { de: 'Sie sind viel älter.', zh: '它们的年龄大得多。', en: 'They are much older.' },
            { de: 'Dort sind mehrere Wirbel verwachsen.', zh: '那里有几块椎骨长在一起。', en: 'Several vertebrae have fused there.' }
          ],
          answer: 0,
          explain: { de: 'Verwachsen sind nur die Wirbel in Kreuzbein und Steißbein.', zh: '长在一起的只有骶骨和尾骨里的椎骨。', en: 'Only the vertebrae in the sacrum and tailbone are fused.' }
        },
        {
          q: {
            de: 'Du hebst eine schwere Getränkekiste vom Boden. Was schont deinen Rücken am meisten?',
            zh: '你要从地上搬起一箱沉重的饮料。怎样最能保护背部？',
            en: 'You lift a heavy crate of drinks from the floor. What spares your back most?'
          },
          options: [
            {
              de: 'Beine gestreckt lassen und die Arme weit nach vorn strecken.',
              zh: '双腿伸直，手臂远远向前伸。',
              en: 'Keep your legs straight and stretch your arms far forwards.'
            },
            { de: 'Rücken rund machen und schnell hochreißen.', zh: '弓着背，快速猛拉起来。', en: 'Bend your back and jerk it up quickly.' },
            { de: 'In die Knie gehen und die Kiste nah am Körper halten.', zh: '屈膝蹲下，让箱子贴近身体。', en: 'Bend your knees and keep the crate close to your body.' }
          ],
          answer: 2,
          explain: {
            de: 'Je näher die Last an der Wirbelsäule ist, desto kleiner ist ihr Hebel.',
            zh: '重物离脊柱越近，力臂就越短。',
            en: 'The closer the load is to the spine, the shorter its lever.'
          }
        }
      ]
    }
  ]
});
