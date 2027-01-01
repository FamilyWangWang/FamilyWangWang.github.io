/* MK-B08 · Ritter und Schurken: logisch schließen / 骑士与无赖：逻辑推理 / Knights and knaves: logical reasoning */
Lab.lesson({
  id: 'MK-B08',
  requires: [{ src: 'sims/ritter3d.js', module: true }],
  sim: () => Sims.ritter3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { p: 1, v: 'RR', locked: ['p', 't0', 't1', 't2', 'tap'], hide: true },
      text: {
        de: 'Auf einer Insel leben nur zwei Sorten Menschen:\n\n**Ritter** sagen immer die Wahrheit.\n**Schurken** lügen immer.\n\nVon außen sieht man ihnen das nicht an. Du triffst A und B. Nur A spricht: **„Wir sind beide Schurken.“** Was sind die beiden?',
        zh: '岛上只住着两种人：\n\n**骑士**永远说真话。\n**无赖**永远说假话。\n\n光看外表分不出来。你遇到 A 和 B，只有 A 说了话：**“我们俩都是无赖。”** 他们各是什么人？',
        en: 'Only two kinds of people live on an island:\n\n**Knights** always tell the truth.\n**Knaves** always lie.\n\nYou cannot tell from the outside. You meet A and B. Only A speaks: **“We are both knaves.”** What are the two?'
      }
    },
    {
      type: 'predict',
      sim: { p: 1, v: 'RR', hide: true, locked: ['p', 't0', 't1', 't2'] },
      text: { de: 'Zuerst nur ein Gedanke: Kann **A ein Ritter** sein?', zh: '先想一步：**A 可能是骑士**吗？', en: 'First just one thought: can **A be a knight**?' },
      options: [
        { de: 'ja', zh: '能', en: 'yes' },
        { de: 'nein, sonst wäre sein Satz falsch', zh: '不能，否则这句话就是假的', en: 'no, otherwise the statement would be false' },
        { de: 'das kann man nicht wissen', zh: '无法知道', en: 'you cannot know' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 1, v: 'RR', reset: true, locked: ['p'] },
      text: {
        de: 'Prüfe **alle vier** Möglichkeiten. Tippe die Figuren an, um sie zu wechseln.',
        zh: '检验**全部四种**可能。点人物可以改变身份。',
        en: 'Test **all four** possibilities. Tap the figures to switch them.'
      },
      goal: s => ['RR', 'RS', 'SR', 'SS'].every(x => s.seen.includes('v:1:' + x)),
      done: {
        de: 'Nur eine passt: **A ist ein Schurke, B ein Ritter.** Der Satz „Wir sind beide Schurken“ ist dann gelogen.\n\nBei zwei Personen gibt es 2 · 2 = 4 Fälle. Alle durchzugehen ist ein vollständiger Beweis. Das nennt man **Fallunterscheidung**.',
        zh: '只有一种说得通：**A 是无赖，B 是骑士。** 这时“我们俩都是无赖”就是谎话。\n\n两个人共有 2 × 2 = 4 种情况。全部检查一遍就是完整的证明，这叫**分类讨论**。',
        en: 'Only one fits: **A is a knave, B a knight.** Then the statement “We are both knaves” is a lie.\n\nWith two people there are 2 · 2 = 4 cases. Going through all of them is a complete proof. This is called **proof by cases**.'
      }
    },
    {
      type: 'predict',
      sim: { p: 2, v: 'SR', hide: true, locked: ['p', 't0', 't1', 't2'] },
      text: {
        de: 'Zwei andere Inselbewohner. A sagt: **„Mindestens einer von uns ist ein Schurke.“** Nimm an, A wäre ein Schurke. Was folgt?',
        zh: '另外两个岛民。A 说：**“我们俩至少有一个是无赖。”** 假设 A 是无赖，会怎样？',
        en: 'Two other islanders. A says: **“At least one of us is a knave.”** Assume that A is a knave. What follows?'
      },
      options: [
        { de: 'Alles passt, B ist ein Ritter.', zh: '说得通，B 是骑士。', en: 'Everything fits, B is a knight.' },
        { de: 'B muss auch ein Schurke sein.', zh: 'B 也一定是无赖。', en: 'B must be a knave too.' },
        { de: 'Sein Satz wäre dann wahr. Das ist ein Widerspruch.', zh: '那他的话就是真的，矛盾。', en: 'The statement would then be true. That is a contradiction.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { p: 2, v: 'RR', reset: true, locked: ['p'] },
      text: { de: 'Finde die passende Annahme für Rätsel 2.', zh: '找出谜题 2 中说得通的假设。', en: 'Find the fitting assumption for riddle 2.' },
      goal: s => s.seen.includes('loes:2'),
      done: {
        de: '**A ist ein Ritter und B ein Schurke.** Der Weg ohne Probieren: Wäre A ein Schurke, hätte er die Wahrheit gesagt. Also ist A ein Ritter. Sein Satz stimmt, und der Schurke muss B sein.\n\nDas war ein **Widerspruchsbeweis**: annehmen, folgern, auf Unmögliches stoßen, die Annahme verwerfen.',
        zh: '**A 是骑士，B 是无赖。** 不靠尝试的推理：如果 A 是无赖，他就说了真话，不可能。所以 A 是骑士，他的话为真，无赖只能是 B。\n\n这是**反证法**：先假设，再推理，碰到不可能，于是否定假设。',
        en: '**A is a knight and B a knave.** The way without trying: if A were a knave, A would have told the truth. So A is a knight. The statement is true, and the knave must be B.\n\nThat was a **proof by contradiction**: assume, conclude, run into something impossible, reject the assumption.'
      }
    },
    {
      type: 'task',
      sim: { p: 3, v: 'RRR', reset: true, locked: ['p'] },
      text: {
        de: 'Drei Personen, drei Sätze, acht Fälle. Löse Rätsel 3. Überlege zuerst: Was folgt, wenn A ein **Ritter** ist?',
        zh: '三个人，三句话，八种情况。解出谜题 3。先想：如果 A 是**骑士**，会推出什么？',
        en: 'Three people, three statements, eight cases. Solve riddle 3. Think first: what follows if A is a **knight**?'
      },
      goal: s => s.seen.includes('loes:3'),
      done: {
        de: '**Wenn A ein Ritter ist**, dann ist B ein Schurke. B lügt also, und C ist ein Ritter. Dann sagt C die Wahrheit, und A wäre ein Schurke. Widerspruch!\n\n**Also ist A ein Schurke.** Dann ist B ein Ritter, und B sagt die Wahrheit: C ist ein Schurke. C behauptet, A und B seien beide Schurken. Das ist falsch, passt also zu einem Schurken.',
        zh: '**如果 A 是骑士**，B 就是无赖。B 说谎，所以 C 是骑士。那么 C 说真话，A 就是无赖。矛盾！\n\n**所以 A 是无赖。** 于是 B 是骑士，说的是真话：C 是无赖。C 声称 A 和 B 都是无赖，这是假话，正符合无赖的身份。',
        en: '**If A is a knight**, then B is a knave. So B lies, and C is a knight. Then C tells the truth, and A would be a knave. Contradiction!\n\n**So A is a knave.** Then B is a knight and tells the truth: C is a knave. C claims that A and B are both knaves. That is false, so it fits a knave.'
      }
    },
    {
      type: 'explain',
      sim: { p: 3, v: 'SRS', locked: ['p'] },
      text: {
        de: '**So schreibst du eine Lösung auf:**\n\n1. Mit einer Annahme beginnen: „Angenommen, A ist ein Ritter.“\n2. Jeden Schritt mit **„dann“** oder **„also“** begründen.\n3. Den Widerspruch nennen.\n4. Den anderen Fall bis zum Ende führen.\n5. Am Schluss eine **Probe**: Passen alle drei Sätze?\n\nOhne die Probe fehlt etwas: Es könnte ja sein, dass das Rätsel **gar keine** Lösung hat.',
        zh: '**解答可以这样写：**\n\n1. 从假设开始：“假设 A 是骑士。”\n2. 每一步都用**“那么”**或**“所以”**说明理由。\n3. 指出矛盾。\n4. 把另一种情况推到底。\n5. 最后**检验**：三句话都说得通吗？\n\n没有检验就不完整：说不定这个谜题**根本没有**答案。',
        en: '**This is how to write down a solution:**\n\n1. Begin with an assumption: “Assume that A is a knight.”\n2. Give a reason for each step with **“then”** or **“so”**.\n3. Name the contradiction.\n4. Follow the other case to the end.\n5. Finally a **check**: do all three statements fit?\n\nWithout the check something is missing: it could be that the riddle has **no** solution at all.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Inselbewohner sagt: „Ich bin ein Schurke.“ Was stimmt?', zh: '一个岛民说：“我是无赖。”哪句对？', en: 'An islander says: “I am a knave.” What is true?' },
          options: [
            { de: 'Diesen Satz kann dort niemand sagen.', zh: '岛上没有人能说出这句话。', en: 'Nobody there can say this sentence.' },
            { de: 'Es ist ein Schurke.', zh: '他是无赖。', en: 'It is a knave.' },
            { de: 'Es ist ein Ritter.', zh: '他是骑士。', en: 'It is a knight.' }
          ],
          answer: 0,
          explain: {
            de: 'Ein Ritter würde lügen, ein Schurke die Wahrheit sagen. Beides ist unmöglich.',
            zh: '骑士说这话是撒谎，无赖说这话是说真话，都不可能。',
            en: 'A knight would be lying, a knave would be telling the truth. Both are impossible.'
          }
        },
        {
          q: {
            de: 'A sagt: „B ist ein Schurke.“ B sagt: „Wir sind beide Ritter.“ Was sind sie?',
            zh: 'A 说：“B 是无赖。”B 说：“我们俩都是骑士。”他们是什么人？',
            en: 'A says: “B is a knave.” B says: “We are both knights.” What are they?'
          },
          options: [
            { de: 'beide Schurken', zh: '都是无赖', en: 'both knaves' },
            { de: 'A Schurke, B Ritter', zh: 'A 无赖，B 骑士', en: 'A knave, B knight' },
            { de: 'A Ritter, B Schurke', zh: 'A 骑士，B 无赖', en: 'A knight, B knave' }
          ],
          answer: 2,
          explain: {
            de: 'Wäre B ein Ritter, wären beide Ritter, und A hätte gelogen. Also ist B ein Schurke, und A sagt die Wahrheit.',
            zh: '如果 B 是骑士，两人就都是骑士，可 A 却说了谎。所以 B 是无赖，A 说的是真话。',
            en: 'If B were a knight, both would be knights and A would have lied. So B is a knave, and A tells the truth.'
          }
        },
        {
          q: { de: 'Was ist das **Gegenteil** von „Alle drei sind Ritter“?', zh: '“三个人都是骑士”的**否定**是什么？', en: 'What is the **opposite** of “All three are knights”?' },
          options: [
            { de: 'Alle drei sind Schurken.', zh: '三个人都是无赖。', en: 'All three are knaves.' },
            { de: 'Mindestens einer ist ein Schurke.', zh: '至少有一个是无赖。', en: 'At least one is a knave.' },
            { de: 'Genau einer ist ein Schurke.', zh: '恰好有一个是无赖。', en: 'Exactly one is a knave.' }
          ],
          answer: 1,
          explain: { de: 'Ein einziges Gegenbeispiel macht „alle“ falsch.', zh: '只要有一个反例，“都”就不成立。', en: 'A single counterexample makes “all” false.' }
        },
        {
          q: {
            de: 'Wie viele Fälle gibt es bei **fünf** Personen, die jeweils Ritter oder Schurke sind?',
            zh: '**五个**人，每人是骑士或无赖，共有多少种情况？',
            en: 'How many cases are there with **five** people who are each a knight or a knave?'
          },
          options: [{ de: '32', zh: '32', en: '32' }, { de: '10', zh: '10', en: '10' }, { de: '25', zh: '25', en: '25' }],
          answer: 0,
          explain: {
            de: '2 · 2 · 2 · 2 · 2 = 32. Darum lohnt sich geschicktes Schließen.',
            zh: '2 × 2 × 2 × 2 × 2 = 32。所以值得巧妙推理。',
            en: '2 · 2 · 2 · 2 · 2 = 32. That is why clever reasoning pays off.'
          }
        }
      ]
    }
  ]
});
