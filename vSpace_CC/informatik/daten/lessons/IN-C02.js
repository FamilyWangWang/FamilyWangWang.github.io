/* IN-C02 · Die Türme von Hanoi: Rekursion / 汉诺塔：递归 / The Towers of Hanoi: recursion */
Lab.lesson({
  id: 'IN-C02',
  requires: [{ src: 'sims/hanoi3d.js', module: true }],
  sim: () => Sims.hanoi3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'spiel', reset: true, locked: ['k01', 'k02', 'k10', 'k12', 'k20', 'k21', 'neu'] },
      text: {
        de: 'Ein altes Rätsel: Der Turm auf Stab A soll nach **C**. Du darfst immer nur **eine** Scheibe bewegen, und nie darf eine größere auf einer kleineren liegen.\n\nDas Rätsel ist mehr als ein Spiel. Es zeigt eine der stärksten Ideen der Informatik: eine Aufgabe lösen, indem man sie auf **dieselbe Aufgabe in kleiner** zurückführt.',
        zh: '一个古老的谜题：把 A 柱上的塔移到 **C** 柱。每次只能移动**一个**圆盘，而且大盘永远不能放在小盘上面。\n\n这不只是游戏。它展示了信息学里最强大的思想之一：把一个问题归结为**同一个问题的缩小版**来解决。',
        en: 'An old puzzle: the tower on peg A is to go to **C**. You may move only **one** disc at a time, and a larger one must never lie on a smaller one.\n\nThe puzzle is more than a game. It shows one of the most powerful ideas in computing: solving a task by tracing it back to **the same task, only smaller**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'spiel', reset: true },
      text: {
        de: 'Bringe die drei Scheiben nach **C**. Die Zahl der Züge ist egal. Schaffst du es sogar in 7?',
        zh: '把三个圆盘移到 **C**。步数不限。你能只用 7 步吗？',
        en: 'Bring the three discs to **C**. The number of moves does not matter. Can you even do it in 7?'
      },
      goal: s => s.seen.includes('fertig'),
      done: {
        de: 'Geschafft! Weniger als 7 Züge sind nicht möglich. Das Geheimnis: Die große Scheibe kann erst wandern, wenn die beiden kleineren zusammen auf B liegen.',
        zh: '完成！少于 7 步是不可能的。秘诀是：两个小盘都到了 B 柱上，大盘才能移动。',
        en: 'Done! Fewer than 7 moves are not possible. The secret: the large disc can move only when the two smaller ones lie together on B.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'auto', zug: 0, hide: true, locked: ['zug'] },
      text: {
        de: 'Jetzt sind es **vier** Scheiben. Für drei brauchst du mindestens 7 Züge. Wie viele sind es für vier? Überlege, was vor und nach dem Zug der größten Scheibe geschehen muss.',
        zh: '现在有**四个**圆盘。三个至少要 7 步。四个呢？想一想，最大的圆盘移动之前和之后必须做什么。',
        en: 'Now there are **four** discs. For three you need at least 7 moves. How many is it for four? Think about what must happen before and after the largest disc moves.'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '14', zh: '14', en: '14' }, { de: '15', zh: '15', en: '15' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'auto', zug: 0, reset: true },
      text: {
        de: 'Lass dir die beste Lösung zeigen. Halte beim **8. Zug** an, danach geh bis zum Ende.',
        zh: '看看最好的解法。在**第 8 步**停一下，然后走到最后。',
        en: 'Let the best solution be shown. Stop at **move 8**, then go to the end.'
      },
      goal: s => s.seen.includes('a:8') && s.seen.includes('a:15'),
      done: {
        de: 'Erst der Dreierturm nach B (7 Züge), dann die große Scheibe (1), dann der Dreierturm nach C (7). Um vier zu lösen, löst man zweimal **drei**. Und drei löst man mit zweimal zwei. So etwas heißt **Rekursion**.',
        zh: '先把三层塔移到 B（7 步），再移大盘（1 步），再把三层塔移到 C（7 步）。解四层，就是解两次**三层**；解三层，就是解两次两层。这就叫**递归**。',
        en: 'First the tower of three to B (7 moves), then the large disc (1), then the tower of three to C (7). To solve four, you solve **three** twice. And three is solved by two twice. This is called **recursion**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'riesen', nn: 64, hide: true, locked: ['nn'] },
      text: {
        de: 'Eine Legende erzählt von Mönchen, die **64** goldene Scheiben umlegen. Jede Sekunde eine, ohne Pause und ohne Fehler. Wann sind sie fertig?',
        zh: '传说有僧人在搬动 **64** 个金盘，每秒一个，不停歇，也不出错。他们什么时候能完成？',
        en: 'A legend tells of monks moving **64** golden discs. One every second, without a break and without mistakes. When will they be finished?'
      },
      options: [
        { de: 'nach viel längerer Zeit, als das Weltall alt ist', zh: '要比宇宙的年龄长得多', en: 'after far longer than the age of the universe' },
        { de: 'nach etwa einem Jahr', zh: '大约一年后', en: 'after about a year' },
        { de: 'nach etwa 100 Jahren', zh: '大约 100 年后', en: 'after about 100 years' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'riesen', nn: 10, reset: true },
      text: { de: 'Vergleiche 10, 20, 30 und **64** Scheiben.', zh: '比较 10、20、30 和 **64** 个圆盘。', en: 'Compare 10, 20, 30 and **64** discs.' },
      goal: s => [10, 20, 30, 64].every(n => s.seen.includes('n:' + n)),
      done: {
        de: 'Jede Scheibe mehr **verdoppelt** die Zahl der Züge und legt noch einen drauf. Das Weltall ist 13,8 Milliarden Jahre alt, die Mönche bräuchten 585 Milliarden.',
        zh: '每多一个圆盘，步数就**翻倍**再加一。宇宙的年龄是 138 亿年，而僧人需要 5850 亿年。',
        en: 'Each further disc **doubles** the number of moves and adds one more. The universe is 13.8 billion years old, the monks would need 585 billion.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'auto', zug: 8, locked: ['zug'] },
      text: {
        de: 'Ein Programm für die Türme passt in drei Zeilen, für beliebig viele Scheiben:\n\n1. Bringe alle außer der größten auf den freien Stab.\n2. Bewege die größte.\n3. Bringe die anderen auf sie drauf.\n\nZeile 1 und 3 rufen **dasselbe Programm** wieder auf, nur mit einer Scheibe weniger. Wichtig ist das Ende: Bei null Scheiben ist nichts zu tun. Ohne dieses Ende würde das Programm nie aufhören.',
        zh: '解汉诺塔的程序只要三行，圆盘多少都行：\n\n1. 把除最大盘以外的全部移到空闲的柱子。\n2. 移动最大盘。\n3. 把其他的移到它上面。\n\n第 1 行和第 3 行又调用**同一个程序**，只是少一个圆盘。重要的是结束条件：零个圆盘时什么也不用做。没有这个条件，程序永远停不下来。',
        en: 'A program for the towers fits into three lines, for any number of discs:\n\n1. Bring all but the largest to the free peg.\n2. Move the largest.\n3. Bring the others on top of it.\n\nLines 1 and 3 call **the same program** again, only with one disc fewer. The ending is important: with zero discs there is nothing to do. Without this ending the program would never stop.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Für 5 Scheiben braucht man mindestens 31 Züge. Wie viele für 6?',
            zh: '5 个圆盘至少要 31 步。6 个呢？',
            en: 'For 5 discs you need at least 31 moves. How many for 6?'
          },
          options: [{ de: '62', zh: '62', en: '62' }, { de: '63', zh: '63', en: '63' }, { de: '37', zh: '37', en: '37' }],
          answer: 1,
          explain: { de: '31 + 1 + 31 = 63', zh: '31 + 1 + 31 = 63', en: '31 + 1 + 31 = 63' }
        },
        {
          q: {
            de: 'Wie oft bewegt sich in der besten Lösung die größte Scheibe?',
            zh: '在最好的解法中，最大的圆盘移动几次？',
            en: 'How often does the largest disc move in the best solution?'
          },
          options: [
            { de: 'einmal', zh: '一次', en: 'once' },
            { de: 'bei jedem zweiten Zug', zh: '每隔一步', en: 'every second move' },
            { de: 'gar nicht', zh: '不移动', en: 'not at all' }
          ],
          answer: 0,
          explain: { de: 'Sie muss nur einmal von A nach C.', zh: '它只需从 A 到 C 移一次。', en: 'It only has to go from A to C once.' }
        },
        {
          q: { de: 'Was braucht jede Rekursion, damit sie aufhört?', zh: '每个递归要能停下来，需要什么？', en: 'What does every recursion need in order to stop?' },
          options: [
            { de: 'einen besonders schnellen Computer', zh: '特别快的计算机', en: 'an especially fast computer' },
            { de: 'mindestens vier Scheiben', zh: '至少四个圆盘', en: 'at least four discs' },
            { de: 'einen einfachsten Fall, der sofort gelöst ist', zh: '一个能立刻解决的最简单情形', en: 'a simplest case that is solved at once' }
          ],
          answer: 2,
          explain: { de: 'Hier: null Scheiben, nichts zu tun.', zh: '这里就是：零个圆盘，什么也不用做。', en: 'Here: zero discs, nothing to do.' }
        }
      ]
    }
  ]
});
