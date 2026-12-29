/* L-C12 · Eine Pumpe zählen: das Pantoffeltierchen unter dem Mikroskop / 数一数水泵：显微镜下的草履虫 / Counting a pump: Paramecium under the microscope */
Lab.lesson({
  id: 'L-C12',
  requires: [{ src: 'sims/vakuole3d.js', module: true }],
  sim: () => Sims.vakuole3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { salz: 0, zelle: 1, Te: 20, t: 0, f: 0, reset: true, locked: ['salz', 'zelle', 'Te', 'f'] },
      text: {
        de: 'Im Süßwasser dringt ständig Wasser in das Pantoffeltierchen ein, durch Osmose. Zwei **pulsierende Bläschen** sammeln es und stoßen es mit einem Ruck hinaus.\n\nIn einer Wettbewerbsaufgabe musst du diese Stöße unter dem Mikroskop zählen. Schiebe die Stoppuhr und beobachte das **vordere** Bläschen: Es wächst langsam und fällt plötzlich zusammen.',
        zh: '在淡水里，水会因渗透不断进入草履虫。两个**伸缩泡**把水收集起来，再猛地一下排出去。\n\n有的竞赛题就要求在显微镜下数收缩次数。拖动秒表，观察**前面**那个伸缩泡：它慢慢变大，又突然缩小。',
        en: 'In fresh water, water keeps entering the slipper animalcule, by osmosis. Two **contractile vacuoles** collect it and expel it with a jerk.\n\nIn a contest task you have to count these strokes under the microscope. Move the stopwatch and watch the **front** vacuole: it grows slowly and suddenly collapses.'
      }
    },
    {
      type: 'task',
      sim: { salz: 0, zelle: 1, Te: 20, t: 0, f: 0, reset: true, locked: ['salz', 'zelle', 'Te'] },
      text: {
        de: 'Lass die Uhr **60 Sekunden** laufen, zähle die Stöße des vorderen Bläschens und stelle deine Zahl ein.',
        zh: '让秒表走满 **60 秒**，数前伸缩泡收缩了几次，并把数字调出来。',
        en: 'Let the clock run for **60 seconds**, count the strokes of the front vacuole and set your number.'
      },
      goal: s => s.t === 60 && s.f === 6,
      done: {
        de: '6 Stöße in einer Minute, also alle 10 Sekunden einer. Im Diagramm ist jeder senkrechte Absturz ein Stoß.',
        zh: '一分钟 6 次，也就是每 10 秒一次。图中每一次垂直下落就是一次收缩。',
        en: '6 strokes in one minute, so one every 10 seconds. In the diagram each vertical drop is one stroke.'
      }
    },
    {
      type: 'predict',
      sim: { salz: 0.2, zelle: 1, Te: 20, t: 0, f: 0, hide: true, reset: true, locked: ['salz', 'zelle', 'Te', 't', 'f'] },
      text: {
        de: 'Jetzt enthält das Wasser etwas **Salz** (0,2 %). Wie verändert sich die Zahl der Stöße?',
        zh: '现在水里有一点**盐**（0.2 %）。收缩次数怎样变化？',
        en: 'Now the water contains a little **salt** (0.2 %). How does the number of strokes change?'
      },
      options: [
        { de: 'Sie wird größer, das Salz muss hinaus.', zh: '变多，因为要把盐排出去。', en: 'It gets larger, the salt has to be expelled.' },
        { de: 'Sie wird kleiner, es dringt weniger Wasser ein.', zh: '变少，因为进来的水少了。', en: 'It gets smaller, less water enters.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { salz: 0, zelle: 1, Te: 20, t: 0, f: 0, reset: true, locked: ['zelle', 'Te', 'f'] },
      text: { de: 'Miss je 60 Sekunden bei **allen vier** Salzgehalten.', zh: '在**四种**含盐量下各测 60 秒。', en: 'Measure for 60 seconds at **all four** salt contents.' },
      goal: s => [0, 0.1, 0.2, 0.3].every(x => s.seen.includes(x + ':1:20')),
      done: {
        de: '6, 4, 2 und 0 Stöße. Bei 0,3 % ist außen etwa so viel gelöst wie innen. Es dringt kaum noch Wasser ein, die Pumpe ruht. Im Meer leben viele Einzeller ganz ohne Pumpe.',
        zh: '6、4、2、0 次。0.3 % 时，外面溶解的物质和里面差不多，几乎没有水再进来，泵就休息了。海里的许多单细胞生物根本没有这种泵。',
        en: '6, 4, 2 and 0 strokes. At 0.3 % there is about as much dissolved outside as inside. Hardly any water enters, the pump rests. In the sea many single-celled organisms live without any pump.'
      }
    },
    {
      type: 'predict',
      sim: { salz: 0.2, zelle: 1, Te: 20, t: 0, f: 0, hide: true, reset: true, locked: ['salz', 'zelle', 'Te', 't', 'f'] },
      text: {
        de: 'Bei 0,2 % zählst du in einer Minute nur 2 Stöße. Ein Stoß mehr oder weniger wäre ein Fehler von 50 %. Wie misst du **genauer**?',
        zh: '0.2 % 时一分钟只有 2 次。多数或少数一次，误差就是 50 %。怎样测得**更准**？',
        en: 'At 0.2 % you count only 2 strokes in a minute. One stroke more or less would be an error of 50 %. How do you measure **more accurately**?'
      },
      options: [
        { de: 'eine kürzere Zeit zählen', zh: '数更短的时间', en: 'count for a shorter time' },
        { de: 'die Zeit für viele Stöße stoppen und teilen', zh: '测很多次收缩所用的时间，再相除', en: 'time many strokes and divide' },
        { de: 'das Licht heller stellen', zh: '把灯调亮', en: 'turn up the light' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { salz: 0, zelle: 1, Te: 20, t: 0, f: 0, reset: true, locked: ['salz', 'Te', 'f'] },
      text: {
        de: 'Tiere sind verschieden. Miss **drei** Zellen in Süßwasser, je 60 Sekunden, und vergleiche die Diagramme.',
        zh: '个体之间有差别。在淡水中测**三个**细胞，各 60 秒，比较图线。',
        en: 'Animals differ. Measure **three** cells in fresh water, 60 seconds each, and compare the diagrams.'
      },
      goal: s => [1, 2, 3].every(z => s.seen.includes('0:' + z + ':20')),
      done: {
        de: 'Zelle 1 stößt alle 10 s, Zelle 2 alle 9,1 s, Zelle 3 alle 11,1 s. Ein einziges Tier wäre Zufall. Man gibt den **Mittelwert** mehrerer Zellen an.',
        zh: '细胞 1 每 10 s 收缩一次，细胞 2 每 9.1 s，细胞 3 每 11.1 s。只测一个就全凭运气。要给出多个细胞的**平均值**。',
        en: 'Cell 1 pumps every 10 s, cell 2 every 9.1 s, cell 3 every 11.1 s. A single animal would be chance. One states the **mean** of several cells.'
      }
    },
    {
      type: 'predict',
      sim: { salz: 0, zelle: 1, Te: 20, t: 9, f: 0, reset: true, locked: ['salz', 'zelle', 'Te', 't', 'f'] },
      text: {
        de: 'Vor dem Stoß hat das Bläschen 12 µm Durchmesser, also rund 900 µm³ Inhalt. Die Zelle hat 270 000 µm³. **Zwei** Bläschen pumpen je 6-mal pro Minute. Wie lange dauert es, bis so viel Wasser hinausgepumpt ist, wie die Zelle groß ist?',
        zh: '收缩前，伸缩泡直径 12 µm，容积约 900 µm³。细胞体积 270 000 µm³。**两个**伸缩泡每分钟各收缩 6 次。要多久才能泵出相当于整个细胞体积的水？',
        en: 'Before the stroke the vacuole has a diameter of 12 µm, so a content of about 900 µm³. The cell has 270 000 µm³. **Two** vacuoles pump 6 times a minute each. How long does it take to pump out as much water as the cell is big?'
      },
      options: [
        { de: 'etwa 25 Minuten', zh: '约 25 分钟', en: 'about 25 minutes' },
        { de: 'etwa 25 Stunden', zh: '约 25 小时', en: 'about 25 hours' },
        { de: 'etwa 25 Tage', zh: '约 25 天', en: 'about 25 days' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { salz: 0, zelle: 1, Te: 10, t: 0, f: 0, reset: true, locked: ['salz', 'zelle', 'f'] },
      text: {
        de: 'Noch eine Störgröße: Die Lampe des Mikroskops **wärmt**. Miss bei 10 °C, 20 °C und 30 °C.',
        zh: '还有一个干扰因素：显微镜的灯会**发热**。在 10 °C、20 °C、30 °C 下测量。',
        en: 'One more disturbance: the lamp of the microscope **warms**. Measure at 10 °C, 20 °C and 30 °C.'
      },
      goal: s => [10, 20, 30].every(T => s.seen.includes('0:1:' + T)),
      done: {
        de: '3 – 6 – 9,6 Stöße pro Minute. Zehn Grad mehr machen viel aus! Wer eine halbe Stunde lang mit heller Lampe zählt, misst am Ende die Wärme statt des Salzes.',
        zh: '每分钟 3、6、9.6 次。十度之差影响很大！如果开着强光数上半小时，最后测到的就是温度，而不是盐的作用。',
        en: '3 – 6 – 9.6 strokes per minute. Ten degrees more make a big difference! Whoever counts for half an hour with a bright lamp finally measures the heat instead of the salt.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '10 Stöße dauern 80 Sekunden. Wie viele sind das pro Minute?',
            zh: '10 次收缩用了 80 秒。每分钟多少次？',
            en: '10 strokes take 80 seconds. How many are that per minute?'
          },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '6', zh: '6', en: '6' }, { de: '7,5', zh: '7.5', en: '7.5' }],
          answer: 2,
          explain: { de: '80 : 10 = 8 s je Stoß, 60 : 8 = 7,5.', zh: '80 ÷ 10 = 8 s 一次，60 ÷ 8 = 7.5。', en: '80 : 10 = 8 s per stroke, 60 : 8 = 7.5.' }
        },
        {
          q: { de: 'Was würde geschehen, wenn die Pumpe in Süßwasser ausfiele?', zh: '如果在淡水中泵失灵，会怎样？', en: 'What would happen if the pump failed in fresh water?' },
          options: [
            { de: 'Die Zelle schrumpft.', zh: '细胞缩小。', en: 'The cell shrinks.' },
            { de: 'Die Zelle schwillt an und platzt.', zh: '细胞胀大，最后破裂。', en: 'The cell swells and bursts.' },
            { de: 'Nichts, sie braucht das Wasser.', zh: '没事，它需要水。', en: 'Nothing, it needs the water.' }
          ],
          answer: 1,
          explain: { de: 'Das Wasser dringt weiter ein. Eine feste Zellwand hat sie nicht.', zh: '水继续进来，而它没有坚硬的细胞壁。', en: 'The water keeps entering. It has no firm cell wall.' }
        },
        {
          q: { de: 'Welche Größe wird bei der Salzreihe absichtlich verändert?', zh: '在盐度实验中，哪个量是有意改变的？', en: 'Which quantity is changed on purpose in the salt series?' },
          options: [
            { de: 'der Salzgehalt', zh: '含盐量', en: 'the salt content' },
            { de: 'die Zahl der Stöße', zh: '收缩次数', en: 'the number of strokes' },
            { de: 'die Temperatur', zh: '温度', en: 'the temperature' }
          ],
          answer: 0,
          explain: { de: 'Die Stöße werden gemessen, die Temperatur bleibt gleich.', zh: '收缩次数是测出来的，温度保持不变。', en: 'The strokes are measured, the temperature stays the same.' }
        }
      ]
    }
  ]
});
