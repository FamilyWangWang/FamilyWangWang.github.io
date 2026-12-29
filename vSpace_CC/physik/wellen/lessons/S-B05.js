/* S-B05 · Das singende Glas: Mehr Wasser, tiefer oder höher? / 会唱歌的杯子：水多了，音变低还是变高？ / The singing glass: more water, lower or higher? */
Lab.lesson({
  id: 'S-B05',
  requires: [{ src: 'sims/weinglas3d.js', module: true }],
  sim: () => Sims.weinglas3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'glas', f: 0, ziel: 0, reset: true, locked: ['teil', 'f'] },
      text: {
        de: 'Reibe mit einem nassen Finger über den Rand eines Weinglases, und es beginnt zu singen. Der Finger haftet und rutscht viele Male in der Sekunde. Dadurch schwingt die **Glaswand** hin und her.\n\nLeer klingt dieses Glas mit 880 Hz. Du kannst den Ton anhören.',
        zh: '用湿手指沿酒杯口摩擦，杯子就会唱起歌来。手指每秒许多次地粘住又滑开，使**杯壁**来回振动。\n\n这只空杯子的音是 880 Hz。你可以听一听。',
        en: 'Rub a wet finger around the rim of a wine glass, and it begins to sing. The finger sticks and slips many times a second. This makes the **glass wall** swing back and forth.\n\nEmpty, this glass sounds at 880 Hz. You can listen to the tone.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glas', f: 0, ziel: 0, hide: true, reset: true, locked: ['teil', 'f', 'ton'] },
      text: {
        de: 'Du füllst das Glas mit Wasser und reibst wieder. Wie ändert sich der Ton?',
        zh: '往杯里装水，再摩擦。音会怎样变？',
        en: 'You fill the glass with water and rub again. How does the tone change?'
      },
      options: [
        { de: 'Er wird höher.', zh: '变高。', en: 'It gets higher.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird tiefer.', zh: '变低。', en: 'It gets lower.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'glas', f: 0, ziel: 0, reset: true, locked: ['teil'] },
      text: {
        de: 'Miss bei leerem Glas, bei **40 %** und bei **80 %** Füllung.',
        zh: '分别测量空杯、装水 **40 %** 和 **80 %** 的情况。',
        en: 'Measure with the glass empty, at **40 %** and at **80 %** filling.'
      },
      goal: s => ['glas:0', 'glas:40', 'glas:80'].every(x => s.seen.includes(x)),
      done: {
        de: '880 Hz, 867 Hz, 720 Hz. Das Wasser muss mitschwingen und macht die Wand träger. Unten stört es kaum, denn dort bewegt sich das Glas wenig. Oben am Rand wirkt es stark.',
        zh: '880 Hz、867 Hz、720 Hz。水要跟着一起振动，使杯壁变得“迟钝”。在下部影响很小，因为那里的玻璃几乎不动；靠近杯口时影响就大了。',
        en: '880 Hz, 867 Hz, 720 Hz. The water has to swing along and makes the wall more sluggish. At the bottom it hardly matters, because there the glass moves little. Near the rim it has a strong effect.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'flasche', f: 0, ziel: 0, hide: true, reset: true, locked: ['teil', 'f', 'ton'] },
      text: {
        de: 'Nun eine **Flasche**: Du bläst über die Öffnung, und sie tutet. Jetzt füllst du Wasser hinein. Wie ändert sich dieser Ton?',
        zh: '现在换**瓶子**：在瓶口吹气，它会呜呜响。再往里装水，这个音会怎样变？',
        en: 'Now a **bottle**: you blow across the opening, and it hoots. Now you fill in water. How does this tone change?'
      },
      options: [
        { de: 'Er wird höher.', zh: '变高。', en: 'It gets higher.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird tiefer.', zh: '变低。', en: 'It gets lower.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'flasche', f: 0, ziel: 0, reset: true, locked: ['teil'] },
      text: {
        de: 'Miss bei leerer Flasche, bei **40 %** und bei **80 %** Füllung.',
        zh: '分别测量空瓶、装水 **40 %** 和 **80 %** 的情况。',
        en: 'Measure with the bottle empty, at **40 %** and at **80 %** filling.'
      },
      goal: s => ['flasche:0', 'flasche:40', 'flasche:80'].every(x => s.seen.includes(x)),
      done: {
        de: '180 Hz, 232 Hz, 402 Hz. Hier schwingt nicht das Glas, sondern die **Luft** in der Flasche. Mehr Wasser heißt weniger Luft, und weniger Luft federt härter: Der Ton steigt.',
        zh: '180 Hz、232 Hz、402 Hz。这里振动的不是玻璃，而是瓶里的**空气**。水多，空气就少；空气少了，“弹簧”就更硬，音就升高。',
        en: '180 Hz, 232 Hz, 402 Hz. Here it is not the glass that swings but the **air** in the bottle. More water means less air, and less air is a stiffer spring: the tone rises.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'glas', f: 0, ziel: 784, reset: true, locked: ['teil'] },
      text: {
        de: 'Stimme das Glas wie ein Instrument: Es soll den Ton g″ mit **784 Hz** spielen (gestrichelte Linie), auf 10 Hz genau.',
        zh: '像调乐器一样调杯子：让它发出 g″ 音，**784 Hz**（虚线），误差不超过 10 Hz。',
        en: 'Tune the glass like an instrument: it should play the note G5 at **784 Hz** (dashed line), to within 10 Hz.'
      },
      goal: s => s.teil === 'glas' && Math.abs(880 / Math.sqrt(1 + 1.21 * (s.f / 100) ** 4) - 784) <= 10,
      done: {
        de: 'Zwischen zwei Dritteln und 70 % Füllung sitzt der Ton. Mit acht Gläsern kann man so eine ganze Tonleiter bauen. Eine solche **Glasharfe** gibt es wirklich.',
        zh: '装水约 70 % 时，音就准了。用八只杯子就能做出整个音阶。这种**玻璃琴**真的存在。',
        en: 'At about 70 % filling the note is right. With eight glasses one can build a whole scale. Such a **glass harp** really exists.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glas', f: 40, ziel: 0, hide: true, reset: true, locked: ['teil', 'f', 'ton'] },
      text: {
        de: 'Du **klopfst** mit einem Löffel gegen eine Flasche, statt darüber zu blasen. Dann füllst du Wasser hinein und klopfst wieder. Was passiert mit dem Ton?',
        zh: '这次不吹瓶口，而是用勺子**敲**瓶子。然后装水，再敲。音会怎样？',
        en: 'You **tap** a bottle with a spoon instead of blowing across it. Then you fill in water and tap again. What happens to the tone?'
      },
      options: [
        { de: 'Er steigt, wie beim Blasen.', zh: '升高，和吹的时候一样。', en: 'It rises, as with blowing.' },
        { de: 'Er sinkt, wie beim geriebenen Glas.', zh: '降低，和摩擦杯子一样。', en: 'It falls, as with the rubbed glass.' },
        { de: 'Es kommt kein Ton.', zh: '没有声音。', en: 'There is no tone.' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Worauf muss man zuerst achten, wenn man einen Ton erklären will?',
            zh: '要解释一个音，首先要弄清楚什么？',
            en: 'What must one pay attention to first when explaining a tone?'
          },
          options: [
            { de: 'wie laut er ist', zh: '它有多响', en: 'how loud it is' },
            { de: 'was eigentlich schwingt', zh: '到底是什么在振动', en: 'what is actually vibrating' },
            { de: 'wie teuer das Glas ist', zh: '杯子多贵', en: 'how expensive the glass is' }
          ],
          answer: 1,
          explain: { de: 'Glaswand oder Luft: Davon hängt alles ab.', zh: '是杯壁还是空气：一切都取决于这一点。', en: 'Glass wall or air: everything depends on that.' }
        },
        {
          q: {
            de: 'Zwei gleiche Flaschen, eine fast leer, eine fast voll. Welche klingt beim Anblasen höher?',
            zh: '两只一样的瓶子，一只几乎空，一只几乎满。吹的时候哪只音更高？',
            en: 'Two equal bottles, one almost empty, one almost full. Which sounds higher when blown?'
          },
          options: [
            { de: 'die fast volle', zh: '几乎满的', en: 'the almost full one' },
            { de: 'die fast leere', zh: '几乎空的', en: 'the almost empty one' },
            { de: 'beide gleich', zh: '一样', en: 'both the same' }
          ],
          answer: 0,
          explain: { de: 'Wenig Luft, hoher Ton.', zh: '空气少，音就高。', en: 'Little air, high tone.' }
        },
        {
          q: {
            de: 'Zwei Freunde streiten: „Mehr Wasser macht tiefer!“ – „Nein, höher!“ Beide haben richtig gehört. Wie ist das möglich?',
            zh: '两个朋友在争论：“水多了音变低！”——“不，变高！”两人都没听错。这怎么可能？',
            en: 'Two friends argue: “More water makes it lower!” – “No, higher!” Both heard correctly. How is that possible?'
          },
          options: [
            { de: 'Einer hat warmes Wasser benutzt.', zh: '其中一人用了热水。', en: 'One used warm water.' },
            { de: 'Einer hat gerieben, der andere geblasen.', zh: '一人是摩擦，另一人是吹。', en: 'One rubbed, the other blew.' },
            { de: 'Töne hört jeder anders.', zh: '每个人听到的音不一样。', en: 'Everyone hears tones differently.' }
          ],
          answer: 1,
          explain: { de: 'Beim Reiben schwingt das Glas, beim Blasen die Luft.', zh: '摩擦时玻璃振动，吹气时空气振动。', en: 'With rubbing the glass vibrates, with blowing the air.' }
        }
      ]
    }
  ]
});
