/* IN-B06 · Musik aus Zahlen: Töne messen / 数字组成的音乐：测量声音 / Music made of numbers: measuring sounds */
Lab.lesson({
  id: 'IN-B06',
  requires: [{ src: 'sims/ton3d.js', module: true }],
  sim: () => Sims.ton3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stufen', b: 1, hide: true, locked: ['b'] },
      text: {
        de: 'Ein Ton ist eine Welle: Die Luft drückt mal stärker, mal schwächer gegen dein Ohr. Ein Computer kann keine Welle speichern, nur **Zahlen**.\n\nAlso misst er: viele Male in der Sekunde, wie stark die Luft gerade drückt. Zwei Fragen bleiben. **Wie genau** muss er messen? Und **wie oft**?',
        zh: '声音是一种波：空气对耳朵的压力时强时弱。计算机存不了波，只能存**数字**。\n\n所以它就去测量：一秒钟测很多次，看空气此刻压得多用力。还剩两个问题：要测得**多精确**？要测得**多频繁**？',
        en: 'A sound is a wave: the air presses against your ear now more strongly, now more weakly. A computer cannot store a wave, only **numbers**.\n\nSo it measures: many times a second, how strongly the air is pressing at the moment. Two questions remain. **How precisely** must it measure? And **how often**?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stufen', b: 1, reset: true },
      text: {
        de: 'Zuerst die Genauigkeit. Gib jedem Messwert **3**, dann **6 Bit**. Wie ändert sich die Treppe?',
        zh: '先看精确度。给每个测量值 **3** 比特，再给 **6 比特**。阶梯有什么变化？',
        en: 'First the precision. Give every measured value **3**, then **6 bits**. How does the staircase change?'
      },
      goal: s => s.seen.includes('s:3') && s.seen.includes('s:6'),
      done: {
        de: 'Mit 3 Bit gibt es 8 Stufen, mit 6 Bit schon 64. Jedes Bit mehr verdoppelt die Zahl der Stufen, und die Treppe schmiegt sich an die Welle. Eine CD nimmt 16 Bit: **65 536 Stufen**.',
        zh: '3 比特有 8 级，6 比特就有 64 级。每多一个比特，级数翻倍，阶梯就更贴近波形。CD 用 16 比特：**65 536 级**。',
        en: 'With 3 bits there are 8 steps, with 6 bits already 64. Each further bit doubles the number of steps, and the staircase hugs the wave. A CD uses 16 bits: **65,536 steps**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rate', fs: 900, hide: true, locked: ['fs'] },
      text: {
        de: 'Jetzt die Häufigkeit. Der Ton schwingt **800-mal** pro Sekunde (800 Hz). Wir messen nur **900-mal** pro Sekunde. Der Lautsprecher verbindet die Messwerte zur langsamsten Welle, die durch alle Punkte passt. Was hörst du?',
        zh: '再看频繁程度。声音每秒振动 **800 次**（800 Hz），我们每秒只测 **900 次**。扬声器用能穿过所有点的最慢的波把测量值连起来。你会听到什么？',
        en: 'Now the frequency. The tone vibrates **800 times** a second (800 Hz). We measure only **900 times** a second. The loudspeaker joins the measured values into the slowest wave that fits through all the points. What do you hear?'
      },
      options: [
        { de: 'denselben Ton', zh: '同样的声音', en: 'the same tone' },
        { de: 'denselben Ton, nur leiser', zh: '同样的声音，只是更轻', en: 'the same tone, only quieter' },
        { de: 'einen viel tieferen Ton', zh: '低得多的声音', en: 'a much lower tone' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rate', fs: 4000, reset: true },
      text: {
        de: 'Senke die Zahl der Messungen auf **900**. Vergleiche die blaue und die rote Welle.',
        zh: '把每秒测量次数降到 **900**。比较蓝色和红色的波。',
        en: 'Lower the number of measurements to **900**. Compare the blue and the red wave.'
      },
      goal: s => s.seen.includes('r:900'),
      done: {
        de: 'Aus 800 Hz werden **100 Hz**! Jede Messung trifft die Welle an einer etwas früheren Stelle als die vorige. Zusammen täuschen die Punkte eine ganz langsame Welle vor. Im Film drehen sich Räder deshalb manchmal rückwärts.',
        zh: '800 Hz 变成了 **100 Hz**！每次测量都落在波形中比上一次稍早一点的位置，连在一起就像一个很慢的波。电影里的车轮有时倒着转，也是这个原因。',
        en: '800 Hz turn into **100 Hz**! Each measurement hits the wave at a slightly earlier place than the one before. Together the points pretend to be a very slow wave. That is why wheels in films sometimes turn backwards.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rate', fs: 1600, hide: true, locked: ['fs'] },
      text: {
        de: 'Nun messen wir genau doppelt so oft, wie der Ton schwingt: **1600-mal** pro Sekunde. Die erste Messung trifft die Welle genau dort, wo sie durch die **Mitte** geht. Was kommt heraus?',
        zh: '现在测量次数正好是振动次数的两倍：每秒 **1600 次**。第一次测量恰好落在波穿过**中线**的地方。结果是什么？',
        en: 'Now we measure exactly twice as often as the tone vibrates: **1600 times** a second. The first measurement hits the wave exactly where it passes through the **middle**. What comes out?'
      },
      options: [
        { de: 'der richtige Ton', zh: '正确的声音', en: 'the right tone' },
        { de: 'Stille', zh: '没有声音', en: 'silence' },
        { de: 'ein doppelt so hoher Ton', zh: '音高加倍的声音', en: 'a tone twice as high' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rate', fs: 4000, reset: true },
      text: {
        de: 'Prüfe **1600**. Suche dann die kleinste Zahl darüber, bei der wieder 800 Hz herauskommen.',
        zh: '检验 **1600**。然后找出比它大、又能还原出 800 Hz 的最小数值。',
        en: 'Check **1600**. Then look for the smallest number above it at which 800 Hz come out again.'
      },
      goal: s => s.seen.includes('r:1600') && s.seen.includes('r:1700'),
      done: {
        de: 'Bei 1600 liegt jede Messung genau auf der Mitte: lauter Nullen, also Stille. Ab 1700 stimmt der Ton wieder. Die Regel: Miss **mehr als doppelt so oft**, wie der höchste Ton schwingt.',
        zh: '1600 时每次测量都落在中线上，全是零，所以没有声音。从 1700 起又对了。规则是：测量次数要**超过最高音振动次数的两倍**。',
        en: 'At 1600 every measurement lies exactly on the middle: nothing but zeros, so silence. From 1700 on the tone is right again. The rule: measure **more than twice as often** as the highest tone vibrates.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'rate', fs: 4000 },
      text: {
        de: 'Junge Menschen hören Töne bis etwa 20 000 Hz. Deshalb misst man für eine CD **44 100-mal** pro Sekunde, gut doppelt so oft.\n\nEine Sekunde Musik in Stereo sind dann 44 100 · 2 Byte · 2 Seiten = 176 400 Byte. Ein Lied von 3 Minuten füllt rund 32 Megabyte. MP3 macht daraus etwa 3.',
        zh: '年轻人能听到大约 20 000 Hz 的声音。所以 CD 每秒测量 **44 100 次**，比两倍多一点。\n\n一秒立体声音乐就是 44 100 · 2 字节 · 2 个声道 = 176 400 字节。一首 3 分钟的歌约 32 MB，MP3 能压到大约 3 MB。',
        en: 'Young people hear tones up to about 20,000 Hz. That is why **44,100 measurements** a second are taken for a CD, a little more than twice as many.\n\nOne second of music in stereo is then 44,100 · 2 bytes · 2 sides = 176,400 bytes. A song of 3 minutes fills around 32 megabytes. MP3 makes about 3 of them.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Stufen gibt es mit 4 Bit pro Messwert?', zh: '每个测量值 4 比特，有多少级？', en: 'How many steps are there with 4 bits per measured value?' },
          options: [{ de: '16', zh: '16', en: '16' }, { de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: '2 · 2 · 2 · 2 = 16', zh: '2 · 2 · 2 · 2 = 16', en: '2 · 2 · 2 · 2 = 16' }
        },
        {
          q: {
            de: 'Am Telefon wird 8000-mal pro Sekunde gemessen. Welcher Ton lässt sich damit **nicht** richtig übertragen?',
            zh: '电话每秒测量 8000 次。哪个声音**不能**正确传送？',
            en: 'On the telephone 8000 measurements are taken a second. Which tone can **not** be transmitted correctly with this?'
          },
          options: [{ de: '440 Hz', zh: '440 Hz', en: '440 Hz' }, { de: '3000 Hz', zh: '3000 Hz', en: '3000 Hz' }, { de: '6000 Hz', zh: '6000 Hz', en: '6000 Hz' }],
          answer: 2,
          explain: {
            de: 'Richtig geht es nur unter der Hälfte von 8000, also unter 4000 Hz.',
            zh: '只有低于 8000 的一半，也就是低于 4000 Hz 才行。',
            en: 'It only works below half of 8000, that is below 4000 Hz.'
          }
        },
        {
          q: { de: 'Was wird gespeichert, wenn der Computer einen Ton aufnimmt?', zh: '计算机录音时，存下来的是什么？', en: 'What is stored when the computer records a sound?' },
          options: [
            { de: 'die Luft', zh: '空气', en: 'the air' },
            { de: 'eine lange Reihe von Messwerten', zh: '一长串测量值', en: 'a long row of measured values' },
            { de: 'die Noten', zh: '乐谱', en: 'the sheet music' }
          ],
          answer: 1,
          explain: { de: 'Der Lautsprecher macht daraus wieder eine Bewegung.', zh: '扬声器再把它们变回振动。', en: 'The loudspeaker turns them back into movement.' }
        }
      ]
    }
  ]
});
