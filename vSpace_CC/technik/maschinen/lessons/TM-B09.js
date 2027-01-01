/* TM-B09 · Das Fahrradrad: dünne Speichen, die nur ziehen / 自行车轮：只会拉的细辐条 / The bicycle wheel: thin spokes that only pull */
Lab.lesson({
  id: 'TM-B09',
  requires: [{ src: 'sims/laufrad3d.js', module: true }],
  sim: () => Sims.laufrad3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'last', F: 0, locked: ['F'] },
      text: {
        de: 'Eine Speiche ist nur etwa 2 mm dick. Drückst du einen so langen, dünnen Draht von beiden Enden zusammen, knickt er sofort weg. Trotzdem trägt ein Rad dich samt Rucksack.\n\nDer Trick: Beim Bau werden alle Speichen kräftig **gespannt**. In diesem Modell zieht jede der 32 Speichen mit 1000 N an der Nabe. Je kräftiger eine Speiche zieht, desto dicker ist sie gezeichnet.',
        zh: '一根辐条只有大约 2 mm 粗。把这么长、这么细的钢丝从两头往里压，它马上就弯了。可是车轮却能承受你和书包的重量。\n\n诀窍是：装车轮时，所有辐条都被用力**拉紧**。在这个模型里，32 根辐条每根都以 1000 N 拉着花鼓。画得越粗，表示拉力越大。',
        en: 'A spoke is only about 2 mm thick. If you push such a long, thin wire together from both ends, it buckles at once. Still, a wheel carries you and your rucksack.\n\nThe trick: when the wheel is built, all spokes are **tightened** strongly. In this model each of the 32 spokes pulls on the hub with 1000 N. The harder a spoke pulls, the thicker it is drawn.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'last', F: 400, hide: true, locked: ['F'] },
      text: {
        de: 'Jetzt drückt eine Last von **400 N** auf die Nabe. Was geschieht mit den Speichen, die gerade **unten** sind?',
        zh: '现在花鼓上压着 **400 N** 的重量。此刻在**最下面**的辐条会怎样？',
        en: 'Now a load of **400 N** presses on the hub. What happens to the spokes that are at the **bottom** at the moment?'
      },
      options: [
        { de: 'Sie werden zusammengedrückt und stützen die Nabe wie Säulen.', zh: '它们被压缩，像柱子一样撑住花鼓。', en: 'They are compressed and prop up the hub like columns.' },
        { de: 'Sie ziehen weniger stark als vorher.', zh: '它们的拉力比原来小。', en: 'They pull less strongly than before.' },
        { de: 'Sie ziehen stärker als vorher.', zh: '它们的拉力比原来大。', en: 'They pull more strongly than before.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'last', F: 0, reset: true },
      text: {
        de: 'Stelle die Last auf **400 N** und auf **800 N**. Beobachte die roten Balken.',
        zh: '把重量调到 **400 N** 和 **800 N**。观察红色的柱子。',
        en: 'Set the load to **400 N** and to **800 N**. Watch the red bars.'
      },
      goal: s => s.seen.includes('l:400') && s.seen.includes('l:800'),
      done: {
        de: 'Die vier untersten Speichen ziehen nur noch mit 900 N, dann mit 800 N. Zusammen fehlen also genau 400 N und 800 N Zug nach unten.\n\nVorher zogen alle Speichen gleich stark, und die Nabe war im Gleichgewicht. Zieht es unten **weniger**, bleibt oben ein Überschuss. Der trägt dich. Keine Speiche muss je drücken.',
        zh: '最下面四根辐条只用 900 N、再后来只用 800 N 拉。合起来，向下的拉力正好少了 400 N 和 800 N。\n\n原来所有辐条拉得一样用力，花鼓处于平衡。下面拉得**少了**，上面就有富余，正是它托住你。没有一根辐条需要去压。',
        en: 'The four lowest spokes pull with only 900 N, then with 800 N. Together exactly 400 N and 800 N of downward pull are missing.\n\nBefore, all spokes pulled equally hard and the hub was in balance. If there is **less** pull at the bottom, a surplus is left at the top. That carries you. No spoke ever has to push.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spann', T: 200, hide: true, locked: ['T'] },
      text: {
        de: 'Ein Rad wurde schlampig gebaut: Jede Speiche zieht nur mit **200 N**. Du fährst durch ein Schlagloch, und kurz lasten **1200 N** auf der Nabe. Was machen die vier untersten Speichen?',
        zh: '一个车轮装得马虎：每根辐条只有 **200 N** 拉力。你骑过一个坑，花鼓上瞬间压着 **1200 N**。最下面四根辐条会怎样？',
        en: 'A wheel was built carelessly: each spoke pulls with only **200 N**. You ride through a pothole, and for a moment **1200 N** rest on the hub. What do the four lowest spokes do?'
      },
      options: [
        { de: 'Sie werden schlaff.', zh: '它们变松。', en: 'They go slack.' },
        { de: 'Sie reißen.', zh: '它们被拉断。', en: 'They snap.' },
        { de: 'Sie ziehen noch mit 100 N.', zh: '它们还有 100 N 拉力。', en: 'They still pull with 100 N.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spann', T: 200, reset: true },
      text: {
        de: 'Finde die **kleinste** einstellbare Spannung, bei der im Schlagloch keine Speiche schlaff wird. Prüfe auch **1000 N**.',
        zh: '找出**最小**的可选预紧力，使过坑时没有辐条变松。也试试 **1000 N**。',
        en: 'Find the **smallest** selectable tension at which no spoke goes slack in the pothole. Also check **1000 N**.'
      },
      goal: s => s.seen.includes('s:400') && s.seen.includes('s:1000'),
      done: {
        de: 'Bei 400 N bleiben 100 N übrig, bei 1000 N sind es 700 N. Jede der vier Speichen verliert 300 N, denn 1200 N : 4 = 300 N.\n\nEine schlaffe Speiche hält die Felge nicht mehr, und das Rad kann sich verziehen. Außerdem lockert sich ihre Mutter. Gute Räder werden deshalb viel stärker gespannt als gerade nötig.',
        zh: '400 N 时还剩 100 N，1000 N 时还剩 700 N。四根辐条每根减少 300 N，因为 1200 N ÷ 4 = 300 N。\n\n松了的辐条拉不住轮圈，车轮可能变形，辐条帽也会松动。所以好的车轮拉得比刚好够用的紧得多。',
        en: 'At 400 N, 100 N are left, at 1000 N it is 700 N. Each of the four spokes loses 300 N, because 1200 N : 4 = 300 N.\n\nA slack spoke no longer holds the rim, and the wheel can go out of true. Its nut also works loose. That is why good wheels are tightened much more than just necessary.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'frei', n: 60, hide: true, locked: ['n'] },
      text: {
        de: 'Im Hinterrad sitzt der **Freilauf**. Du rollst bergab, das Rad dreht sich **120-mal** in der Minute. Du trittst gemütlich mit, sodass sich das Ritzel nur **60-mal** dreht. Treibst du das Rad an?',
        zh: '后轮里有**飞轮**。你骑车下坡，车轮每分钟转 **120 圈**。你悠闲地蹬着，链轮每分钟只转 **60 圈**。你在带动车轮吗？',
        en: 'The rear wheel contains the **freewheel**. You are rolling downhill, the wheel turns **120 times** a minute. You pedal along gently, so that the cog turns only **60 times**. Are you driving the wheel?'
      },
      options: [
        { de: 'Ja, halb so stark wie sonst.', zh: '是的，力量只有平时的一半。', en: 'Yes, half as strongly as usual.' },
        { de: 'Nein, ich bremse es sogar.', zh: '没有，反而在刹车。', en: 'No, I am even braking it.' },
        { de: 'Nein, das Ritzel klickt nur mit.', zh: '没有，链轮只是跟着咔哒响。', en: 'No, the cog just clicks along.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'frei', n: 0, reset: true },
      text: {
        de: 'Vergleiche **0**, **60** und **120** Umdrehungen des Ritzels. Schau auf die roten Klinken.',
        zh: '比较链轮每分钟 **0**、**60** 和 **120** 转。观察红色的棘爪。',
        en: 'Compare **0**, **60** and **120** turns of the cog. Look at the red pawls.'
      },
      goal: s => ['f:0', 'f:60', 'f:120'].every(x => s.seen.includes(x)),
      done: {
        de: '48 Klicks, 24 Klicks, keine. Der Ring im Rad hat 24 schräge Zähne. Ist das Rad schneller als das Ritzel, rutschen die Klinken über die flachen Seiten und klicken.\n\nErst wenn das Ritzel schneller werden **will** als das Rad, stemmen sich die Klinken gegen die steilen Seiten. Dann nimmt es das Rad mit. So eine Sperre in nur eine Richtung heißt **Ratsche**.',
        zh: '48 下、24 下、没有。车轮里的圈有 24 个斜齿。车轮比链轮快时，棘爪滑过平缓的一面，发出咔哒声。\n\n只有链轮**想要**比车轮更快时，棘爪才顶住陡的一面，把车轮带动。这种只在一个方向锁住的机构叫**棘轮**。',
        en: '48 clicks, 24 clicks, none. The ring in the wheel has 24 slanted teeth. If the wheel is faster than the cog, the pawls slide over the gentle sides and click.\n\nOnly when the cog **wants** to become faster than the wheel do the pawls push against the steep sides. Then it takes the wheel along. Such a lock in only one direction is called a **ratchet**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'last', F: 800 },
      text: {
        de: '**Zum Nachprüfen am eigenen Rad:** Zupfe die Speichen auf einer Radseite nacheinander wie Saiten. Gleich lange Speichen mit gleicher Spannung klingen gleich hoch. Eine lockere klingt tief oder scheppert.\n\nHebe dann das Hinterrad an, drehe es und lausche auf den Freilauf. Halte die Finger dabei von Speichen und Kette fern. Lockere Speichen lässt du in der Werkstatt nachziehen.',
        zh: '**检查自己的车：** 像拨琴弦那样，依次拨动车轮同一侧的辐条。长度相同、松紧相同的辐条，音高一样。松的辐条声音低，或者哐啷响。\n\n再抬起后轮转一转，听飞轮的声音。手指要远离辐条和链条。发现辐条松了，请修车店来拉紧。',
        en: '**To check on your own bike:** pluck the spokes on one side of a wheel one after another like strings. Spokes of the same length and tension sound equally high. A loose one sounds low or rattles.\n\nThen lift the rear wheel, spin it and listen to the freewheel. Keep your fingers away from spokes and chain. Have loose spokes tightened in the workshop.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum können Speichen so dünn sein?', zh: '辐条为什么可以这么细？', en: 'Why can spokes be so thin?' },
          options: [
            { de: 'weil sie nur gezogen werden', zh: '因为它们只受拉', en: 'because they are only pulled' },
            { de: 'weil die Luft im Reifen alles trägt', zh: '因为轮胎里的空气承受一切', en: 'because the air in the tyre carries everything' },
            { de: 'weil sie aus Aluminium sind', zh: '因为它们是铝做的', en: 'because they are made of aluminium' }
          ],
          answer: 0,
          explain: {
            de: 'Auf Zug hält ein dünner Stahldraht sehr viel aus. Nur beim Drücken knickt er.',
            zh: '细钢丝受拉时非常结实，只有受压才会弯。',
            en: 'A thin steel wire withstands a lot when pulled. It only buckles when pushed.'
          }
        },
        {
          q: {
            de: 'Modellrad: alle Speichen 900 N, Last 600 N, getragen von den vier untersten. Wie stark ziehen diese noch?',
            zh: '模型车轮：每根辐条 900 N，重量 600 N，由最下面四根承担。它们还有多大拉力？',
            en: 'Model wheel: all spokes 900 N, load 600 N, taken by the four lowest ones. How strongly do these still pull?'
          },
          options: [{ de: '300 N', zh: '300 N', en: '300 N' }, { de: '750 N', zh: '750 N', en: '750 N' }, { de: '1050 N', zh: '1050 N', en: '1050 N' }],
          answer: 1,
          explain: { de: '600 N : 4 = 150 N weniger je Speiche.', zh: '600 N ÷ 4 = 150 N，每根减少这么多。', en: '600 N : 4 = 150 N less per spoke.' }
        },
        {
          q: {
            de: 'Du rollst und trittst dabei **rückwärts**. Das Rad dreht sich gleich schnell weiter. Wie klickt der Freilauf?',
            zh: '你一边滑行一边**倒着**蹬，车轮转速不变。飞轮的咔哒声怎样？',
            en: 'You are rolling and pedal **backwards**. The wheel keeps turning equally fast. How does the freewheel click?'
          },
          options: [
            { de: 'langsamer als bei stehenden Pedalen', zh: '比脚蹬不动时慢', en: 'more slowly than with the pedals still' },
            { de: 'schneller als bei stehenden Pedalen', zh: '比脚蹬不动时快', en: 'faster than with the pedals still' },
            { de: 'gar nicht', zh: '完全不响', en: 'not at all' }
          ],
          answer: 1,
          explain: {
            de: 'Der Unterschied der Drehzahlen wird größer, also laufen mehr Zähne je Sekunde vorbei.',
            zh: '两者转速差变大，每秒经过的齿就更多。',
            en: 'The difference in rotation speed gets larger, so more teeth pass per second.'
          }
        },
        {
          q: {
            de: 'Welches Gerät nutzt ebenfalls eine Sperre, die nur in eine Richtung hält?',
            zh: '下面哪种东西也用到只在一个方向锁住的机构？',
            en: 'Which device also uses a lock that holds in only one direction?'
          },
          options: [
            { de: 'eine Türklinke', zh: '门把手', en: 'a door handle' },
            { de: 'ein Lichtschalter', zh: '电灯开关', en: 'a light switch' },
            { de: 'ein Kabelbinder', zh: '扎线带', en: 'a cable tie' }
          ],
          answer: 2,
          explain: { de: 'Der Kabelbinder lässt sich zuziehen, aber nicht wieder öffnen.', zh: '扎线带只能拉紧，不能拉开。', en: 'A cable tie can be pulled tight but not opened again.' }
        }
      ]
    }
  ]
});
