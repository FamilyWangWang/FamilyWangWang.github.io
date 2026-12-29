/* TG-C03 · Kopfhörer gegen Lärm: Schall löscht Schall / 降噪耳机：用声音消灭声音 / Noise-cancelling headphones: sound wipes out sound */
Lab.lesson({
  id: 'TG-C03',
  requires: [{ src: 'sims/ruhe3d.js', module: true }],
  sim: () => Sims.ruhe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'summe', a: 0, phi: 0, reset: true, locked: ['a', 'phi'] },
      text: {
        de: 'Schall ist eine Druckwelle: Die Luft wird abwechselnd ein wenig zusammengedrückt und auseinandergezogen.\n\nEin Kopfhörer gegen Lärm hört mit einem **Mikrofon** zu und spielt sofort einen zweiten Schall ab, den **Gegenschall**. An deinem Ohr zählt nur die **Summe** aus beiden.',
        zh: '声音是压力波：空气交替地被稍稍压紧和拉开。\n\n降噪耳机用**麦克风**听外面的声音，并立刻放出第二个声音，叫**反相声**。你的耳朵感受到的只是两者的**总和**。',
        en: 'Sound is a pressure wave: the air is alternately pressed together a little and pulled apart.\n\nNoise-cancelling headphones listen with a **microphone** and at once play a second sound, the **anti-sound**. At your ear only the **sum** of both counts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', a: 1, phi: 0, hide: true, locked: ['a', 'phi'] },
      text: {
        de: 'Der Gegenschall ist genauso stark wie der Lärm und schwingt **im Gleichtakt**: Beide drücken und ziehen im selben Moment. Was hörst du?',
        zh: '反相声和噪声一样强，而且**步调一致**：两者同时压、同时拉。你会听到什么？',
        en: 'The anti-sound is exactly as strong as the noise and vibrates **in step** with it: both push and pull at the same moment. What do you hear?'
      },
      options: [
        { de: 'Stille', zh: '安静', en: 'silence' },
        { de: 'denselben Lärm wie vorher', zh: '和原来一样的噪声', en: 'the same noise as before' },
        { de: 'mehr Lärm als vorher', zh: '比原来更响', en: 'more noise than before' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'summe', a: 1, phi: 0, reset: true },
      text: { de: 'Verschiebe den Gegenschall, bis es **still** wird.', zh: '移动反相声，直到变得**安静**。', en: 'Shift the anti-sound until it becomes **silent**.' },
      goal: s => s.seen.includes('s:1:180'),
      done: {
        de: 'Bei **180°** und gleicher Stärke: Immer wenn der Lärm drückt, zieht der Gegenschall, und umgekehrt. Die Summe ist null. Stimmt die Stärke oder die Verschiebung nicht, bleibt ein Rest.',
        zh: '在 **180°**、强度相同时：噪声压的时候，反相声正好拉，反过来也一样，总和为零。强度或错开的量不对，就会剩下一些。',
        en: 'At **180°** and equal strength: whenever the noise pushes, the anti-sound pulls, and the other way round. The sum is zero. If the strength or the shift is not right, something remains.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'verzug', f: 3000, hide: true, locked: ['f'] },
      text: {
        de: 'Mikrofon und Chip brauchen in unserem Modell **0,1 ms**, bis der Gegenschall kommt. Bei welchem Ton stört diese Verspätung am meisten?',
        zh: '在我们的模型里，麦克风和芯片要 **0.1 ms** 才能放出反相声。这点延迟对哪种声音影响最大？',
        en: 'In our model the microphone and chip need **0.1 ms** until the anti-sound comes. For which tone does this delay matter most?'
      },
      options: [
        { de: 'beim hohen Ton mit 3000 Hz', zh: '3000 Hz 的高音', en: 'for the high tone of 3000 Hz' },
        { de: 'beim tiefen Ton mit 100 Hz', zh: '100 Hz 的低音', en: 'for the low tone of 100 Hz' },
        { de: 'bei allen gleich', zh: '都一样', en: 'for all of them equally' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'verzug', f: 100, reset: true },
      text: { de: 'Prüfe alle **vier** Töne.', zh: '检查全部**四个**音。', en: 'Check all **four** tones.' },
      goal: s => [100, 300, 1000, 3000].every(f => s.seen.includes('f:' + f)),
      done: {
        de: '100 Hz wird 24 dB leiser, 1000 Hz nur 4 dB, und 3000 Hz wird sogar **lauter**. Bei 3000 Hz dauert eine Schwingung nur 0,33 ms. Da sind 0,1 ms fast ein Drittel davon, und der Gegenschall kommt im falschen Moment.',
        zh: '100 Hz 轻了 24 dB，1000 Hz 只轻 4 dB，3000 Hz 反而**更响**。3000 Hz 振动一次只要 0.33 ms，0.1 ms 就占了将近三分之一，反相声来得不是时候。',
        en: '100 Hz becomes 24 dB quieter, 1000 Hz only 4 dB, and 3000 Hz even becomes **louder**. At 3000 Hz one vibration takes only 0.33 ms. Then 0.1 ms is nearly a third of it, and the anti-sound comes at the wrong moment.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wahl', laerm: 100, schutz: 'aus', reset: true },
      text: {
        de: 'Du sitzt im Flugzeug. Vergleiche beim **Brummen** alle vier Arten von Schutz. Prüfe dann die **Polster** beim Zischen.',
        zh: '你坐在飞机里。对**低鸣**比较四种防护。然后检查嘶嘶声下的**耳垫**。',
        en: 'You are sitting in a plane. For the **hum** compare all four kinds of protection. Then check the **cushions** with the hissing.'
      },
      goal: s => ['aus', 'polster', 'aktiv', 'beides'].every(q => s.seen.includes('w:100:' + q)) && s.seen.includes('w:4000:polster'),
      done: {
        de: 'Gegen das tiefe Brummen helfen Polster kaum (3 dB), der Gegenschall sehr (24 dB). Beim Zischen ist es umgekehrt: Polster schaffen 35 dB, und der Gegenschall wird dort abgeschaltet. Zusammen decken sie alles ab.',
        zh: '对低沉的嗡鸣，耳垫几乎没用（3 dB），反相声很有效（24 dB）。嘶嘶声正好相反：耳垫能减 35 dB，反相声在那里会关掉。两者合起来就全覆盖了。',
        en: 'Against the deep hum cushions hardly help (3 dB), the anti-sound very much (24 dB). With the hissing it is the other way round: cushions manage 35 dB, and the anti-sound is switched off there. Together they cover everything.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wahl', laerm: 1000, schutz: 'beides' },
      text: {
        de: 'Stimmen liegen dazwischen. Darum hörst du eine Durchsage im Flugzeug mit solchen Kopfhörern oft sogar **besser**: Das Brummen, das sie überdeckt hat, ist weg.\n\nDie Energie des Lärms verschwindet nicht spurlos: Die Membran des Lautsprechers bewegt sich so, dass sich am Ohr kein Druck aufbaut.',
        zh: '说话声处在中间。所以戴着这种耳机，飞机上的广播反而常常听得**更清楚**：盖住它的嗡鸣没有了。\n\n噪声的能量并不是凭空消失：扬声器的振膜这样运动，使耳边不会产生压力变化。',
        en: 'Voices lie in between. That is why you often hear an announcement in a plane even **better** with such headphones: the hum that covered it is gone.\n\nThe energy of the noise does not vanish without trace: the diaphragm of the speaker moves in such a way that no pressure builds up at the ear.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Gegenschall ist genau um 180° verschoben, aber nur halb so stark wie der Lärm. Wie viel vom Druck bleibt übrig?',
            zh: '反相声正好错开 180°，但强度只有噪声的一半。压力还剩多少？',
            en: 'The anti-sound is shifted by exactly 180° but is only half as strong as the noise. How much of the pressure is left?'
          },
          options: [{ de: 'nichts', zh: '没有', en: 'nothing' }, { de: 'die Hälfte', zh: '一半', en: 'half' }, { de: 'das Anderthalbfache', zh: '一倍半', en: 'one and a half times' }],
          answer: 1,
          explain: { de: '1 − 0,5 = 0,5', zh: '1 − 0.5 = 0.5', en: '1 − 0.5 = 0.5' }
        },
        {
          q: { de: 'Welches Geräusch schaltet ein solcher Kopfhörer am besten aus?', zh: '这种耳机最能消除哪种声音？', en: 'Which noise do such headphones switch off best?' },
          options: [
            { de: 'gleichmäßiges, tiefes Motorbrummen', zh: '均匀低沉的发动机声', en: 'the steady, deep hum of an engine' },
            { de: 'einen plötzlichen Knall', zh: '突然的一声爆响', en: 'a sudden bang' },
            { de: 'das Zwitschern von Vögeln', zh: '鸟叫声', en: 'the twittering of birds' }
          ],
          answer: 0,
          explain: { de: 'Tief und regelmäßig: Da bleibt genug Zeit für den Gegenschall.', zh: '低沉又有规律：反相声来得及。', en: 'Low and regular: there is enough time for the anti-sound.' }
        },
        {
          q: {
            de: 'Eine Schwingung dauert 10 ms. Um wie viel muss der Gegenschall gegen den Lärm verschoben sein?',
            zh: '一次振动要 10 ms。反相声要和噪声错开多少？',
            en: 'One vibration takes 10 ms. By how much must the anti-sound be shifted against the noise?'
          },
          options: [{ de: '10 ms', zh: '10 ms', en: '10 ms' }, { de: '2,5 ms', zh: '2.5 ms', en: '2.5 ms' }, { de: '5 ms', zh: '5 ms', en: '5 ms' }],
          answer: 2,
          explain: { de: '180° sind eine halbe Schwingung.', zh: '180° 就是半次振动。', en: '180° is half a vibration.' }
        }
      ]
    }
  ]
});
