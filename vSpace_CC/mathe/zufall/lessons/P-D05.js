/* P-D05 · Der Hypothesentest / 假设检验 / The hypothesis test */
Lab.lesson({
  id: 'P-D05',
  requires: [{ src: 'sims/test3d.js', module: true }],
  sim: () => Sims.test3d({ p: 0.5, k: 59 }),
  steps: [
    {
      type: 'explain',
      sim: { p: 0.5, k: 59, reset: true, locked: ['p', 'k', 'test'] },
      text: {
        de: 'Jemand behauptet: „Meine Münze ist fair.“ Wir haben den Verdacht, dass sie zu oft **Kopf** (★) zeigt. Prüfen lässt sich das nur mit Würfen – und Würfe sind zufällig.\n\nDeshalb legen wir **vorher** eine Regel fest:\n\n<ul><li>**Nullhypothese H₀:** Die Münze ist fair, p = ½.</li><li>Wir werfen 100-mal und zählen die Köpfe K.</li><li>Ist **K ≥ 59**, verwerfen wir H₀ („die Münze bevorzugt Kopf“). Sonst bleibt H₀ stehen.</li></ul>Ein solches Verfahren heißt **Hypothesentest**. Die Zahl 59 ist der kritische Wert k.',
        zh: '有人声称：“我的硬币是公平的。”我们怀疑它出现**正面**（★）的次数太多。这只能通过抛硬币来检验——而抛硬币的结果是随机的。\n\n所以我们**事先**定下一条规则：\n\n<ul><li>**原假设 H₀：**硬币是公平的，p = ½。</li><li>抛 100 次，数正面的次数 K。</li><li>如果 **K ≥ 59**，就拒绝 H₀（“硬币偏向正面”）。否则保留 H₀。</li></ul>这样的方法叫作**假设检验**。59 这个数叫作临界值 k。',
        en: 'Someone claims: “My coin is fair.” We suspect it shows **heads** (★) too often. That can only be checked by tossing – and tosses are random.\n\nSo we fix a rule **in advance**:\n\n<ul><li>**Null hypothesis H₀:** the coin is fair, p = ½.</li><li>We toss 100 times and count the heads K.</li><li>If **K ≥ 59**, we reject H₀ (“the coin favours heads”). Otherwise H₀ stands.</li></ul>Such a procedure is called a **hypothesis test**. The number 59 is the critical value k.'
      }
    },
    {
      type: 'task',
      sim: { p: 0.5, k: 59, locked: ['p', 'k'] },
      text: {
        de: 'Die Münze ist hier tatsächlich fair. Führe einen Test durch: 100 Münzen fallen auf das Tablett.',
        zh: '这里的硬币确实是公平的。做一次检验：100 枚硬币落在托盘上。',
        en: 'Here the coin really is fair. Carry out one test: 100 coins fall onto the tray.'
      },
      goal: s => s.seen.includes('test'),
      done: {
        de: 'Meist landet K irgendwo zwischen 40 und 60 – und dann wird H₀ zu Recht nicht verworfen. Aber kann eine faire Münze auch einmal 59 oder mehr Köpfe liefern?',
        zh: 'K 通常落在 40 到 60 之间——这时不拒绝 H₀，是正确的。可是，公平的硬币会不会偶尔也出现 59 次或更多正面呢？',
        en: 'Mostly K lands somewhere between 40 and 60 – and then H₀ is rightly not rejected. But can a fair coin also produce 59 or more heads now and then?'
      }
    },
    {
      type: 'predict',
      sim: { p: 0.5, k: 59, locked: ['p', 'k', 'test'] },
      text: {
        de: 'Wir wiederholen den Test sehr oft mit der **fairen** Münze. Wie oft wird H₀ trotzdem verworfen?',
        zh: '我们用这枚**公平**的硬币把检验重复很多次。仍然会有多少次拒绝 H₀？',
        en: 'We repeat the test very often with the **fair** coin. How often is H₀ rejected anyway?'
      },
      options: [
        { de: 'nie – eine faire Münze besteht den Test immer', zh: '从不——公平的硬币总能通过检验', en: 'never – a fair coin always passes the test' },
        { de: 'in etwa 4 bis 5 von 100 Tests', zh: '大约 100 次检验中有 4 到 5 次', en: 'in about 4 to 5 of 100 tests' },
        { de: 'in etwa der Hälfte der Tests', zh: '大约一半的检验', en: 'in about half of the tests' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 0.5, k: 59, locked: ['p', 'k'] },
      text: {
        de: 'Führe mit der fairen Münze mindestens 300 Tests durch. Rot sind die Tests mit K ≥ 59.',
        zh: '用公平的硬币至少做 300 次检验。红色的是 K ≥ 59 的检验。',
        en: 'Carry out at least 300 tests with the fair coin. Red are the tests with K ≥ 59.'
      },
      goal: s => s.tests[0.5] >= 300,
      done: {
        de: 'Auf lange Sicht verwerfen etwa **4 bis 5 %** der Tests H₀, obwohl die Münze fair ist; bei 300 Tests schwankt der Anteil noch. Das ist der **Fehler 1. Art**: H₀ wird verworfen, obwohl H₀ stimmt. Seine Wahrscheinlichkeit heißt **Signifikanzniveau α**; hier ist α = P(K ≥ 59 | p = ½) ≈ 4,4 %.',
        zh: '长期来看，大约 **4% 到 5%** 的检验会拒绝 H₀，尽管硬币是公平的；只做 300 次检验时，这个比例还会波动。这就是**第一类错误**：H₀ 正确，却被拒绝。它的概率叫作**显著性水平 α**；这里 α = P(K ≥ 59 | p = ½) ≈ 4.4%。',
        en: 'In the long run about **4 to 5 %** of the tests reject H₀ although the coin is fair; with 300 tests the share still fluctuates. This is the **type I error**: H₀ is rejected although H₀ is true. Its probability is called the **significance level α**; here α = P(K ≥ 59 | p = ½) ≈ 4.4 %.'
      }
    },
    {
      type: 'predict',
      sim: { p: 0.5, k: 59, locked: ['p', 'k', 'test'] },
      text: {
        de: 'Jetzt ist die Münze wirklich gezinkt: p = 0,6. Wie oft entdeckt unser Test das (also K ≥ 59)?',
        zh: '现在硬币真的做过手脚：p = 0.6。我们的检验有多少次能发现这一点（也就是 K ≥ 59）？',
        en: 'Now the coin really is loaded: p = 0.6. How often does our test detect that (i.e. K ≥ 59)?'
      },
      options: [
        { de: 'fast immer', zh: '几乎每次', en: 'almost always' },
        { de: 'in etwa 6 von 10 Tests', zh: '大约 10 次中有 6 次', en: 'in about 6 of 10 tests' },
        { de: 'nur in etwa 1 von 20 Tests', zh: '大约 20 次中只有 1 次', en: 'only in about 1 of 20 tests' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 0.6, k: 59, locked: ['p', 'k'] },
      text: {
        de: 'Führe mit der gezinkten Münze (p = 0,6) mindestens 300 Tests durch.',
        zh: '用做过手脚的硬币（p = 0.6）至少做 300 次检验。',
        en: 'Carry out at least 300 tests with the loaded coin (p = 0.6).'
      },
      goal: s => s.tests[0.6] >= 300,
      done: {
        de: 'Nur etwa **62 %** der Tests entlarven die Münze. In den übrigen rund 38 % bleibt H₀ stehen, obwohl sie falsch ist – der **Fehler 2. Art** (β ≈ 38 %). Wenn H₀ nicht verworfen wird, ist sie also **nicht bewiesen**.',
        zh: '只有大约 **62%** 的检验识破了这枚硬币。其余约 38% 的检验中，H₀ 虽然是错的，却被保留了——这就是**第二类错误**（β ≈ 38%）。所以，不拒绝 H₀ **并不等于证明了** H₀。',
        en: 'Only about **62 %** of the tests expose the coin. In the remaining 38 % or so, H₀ stands although it is false – the **type II error** (β ≈ 38 %). So when H₀ is not rejected, it is **not proven**.'
      }
    },
    {
      type: 'task',
      sim: { p: 0.6, k: 59, locked: [] },
      text: {
        de: 'Mache den Test „strenger gegen die Münze“: Setze den kritischen Wert auf k = 55. Schau dir dann die Ergebnisse für beide Münzen an (fair und p = 0,6).',
        zh: '让检验对硬币“更严格”：把临界值设为 k = 55。然后分别看看两枚硬币（公平的和 p = 0.6 的）的结果。',
        en: 'Make the test “tougher on the coin”: set the critical value to k = 55. Then look at the results for both coins (fair and p = 0.6).'
      },
      goal: s => s.seen.includes('view:0.5:55') && s.seen.includes('view:0.6:55'),
      done: {
        de: 'Mit k = 55 entdeckt der Test die gezinkte Münze öfter (β sinkt auf etwa 13 %) – aber er beschuldigt jetzt auch die faire Münze viel öfter (α steigt auf etwa 18 %). Verschiebt man k, wird der eine Fehler kleiner und der andere größer. Beide zugleich verkleinern kann man nur mit **mehr Würfen** pro Test – und einem dazu passend neu gewählten k.',
        zh: 'k = 55 时，检验更常识破做过手脚的硬币（β 降到约 13%）——但它也更常冤枉公平的硬币（α 升到约 18%）。移动 k，一种错误变小，另一种就变大。想同时减小两种错误，只能在每次检验中**多抛几次**，并相应地重新选定 k。',
        en: 'With k = 55 the test detects the loaded coin more often (β falls to about 13 %) – but it now also accuses the fair coin much more often (α rises to about 18 %). Moving k makes one error smaller and the other larger. Both can only be reduced together with **more tosses** per test – and a k chosen anew to match.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist der Fehler 1. Art?', zh: '什么是第一类错误？', en: 'What is the type I error?' },
          options: [{ de: 'H₀ wird verworfen, obwohl H₀ stimmt.', zh: 'H₀ 正确，却被拒绝。', en: 'H₀ is rejected although H₀ is true.' }, { de: 'H₀ wird nicht verworfen, obwohl H₀ falsch ist.', zh: 'H₀ 错误，却没有被拒绝。', en: 'H₀ is not rejected although H₀ is false.' }, { de: 'Man zählt die Köpfe falsch.', zh: '数错了正面的次数。', en: 'The heads are counted wrongly.' }],
          answer: 0,
          explain: { de: 'Fehler 1. Art: eine richtige Nullhypothese wird verworfen (hier: die faire Münze wird beschuldigt). Die zweite Antwort beschreibt den Fehler 2. Art.', zh: '第一类错误：正确的原假设被拒绝（这里：公平的硬币被冤枉）。第二个选项说的是第二类错误。', en: 'Type I error: a true null hypothesis is rejected (here: the fair coin is accused). The second answer describes the type II error.' }
        },
        {
          q: { de: 'Ein Test (k = 59) liefert K = 57. Was folgt daraus?', zh: '一次检验（k = 59）得到 K = 57。由此能得出什么？', en: 'A test (k = 59) gives K = 57. What follows?' },
          options: [{ de: 'Die Münze ist bewiesenermaßen fair.', zh: '证明了硬币是公平的。', en: 'The coin is proven to be fair.' }, { de: 'H₀ wird nicht verworfen – bewiesen ist damit aber nichts.', zh: '不拒绝 H₀——但这并没有证明什么。', en: 'H₀ is not rejected – but nothing is proven by that.' }, { de: 'Die Münze ist gezinkt.', zh: '硬币做过手脚。', en: 'The coin is loaded.' }],
          answer: 1,
          explain: { de: '57 < 59, also bleibt H₀ stehen. Eine Münze mit p = 0,6 liefert aber oft auch K = 57 – der Fehler 2. Art ist groß.', zh: '57 < 59，所以保留 H₀。但 p = 0.6 的硬币也常常得到 K = 57——第二类错误的概率很大。', en: '57 < 59, so H₀ stands. But a coin with p = 0.6 often gives K = 57 as well – the type II error is large.' }
        },
        {
          q: { de: 'Wie kann man den Fehler 1. Art und den Fehler 2. Art gleichzeitig kleiner machen?', zh: '怎样才能同时减小第一类错误和第二类错误？', en: 'How can the type I and type II errors be made smaller at the same time?' },
          options: [{ de: 'den kritischen Wert k erhöhen', zh: '提高临界值 k', en: 'raise the critical value k' }, { de: 'den kritischen Wert k senken', zh: '降低临界值 k', en: 'lower the critical value k' }, { de: 'pro Test öfter werfen und k passend neu wählen', zh: '每次检验多抛几次，并相应重新选 k', en: 'toss more often per test' }],
          answer: 2,
          explain: { de: 'Ein größeres k macht α kleiner und β größer, ein kleineres k umgekehrt. Nur mehr Würfe trennen die Verteilungen für p = 0,5 und p = 0,6 besser.', zh: 'k 增大，α 变小而 β 变大；k 减小则相反。只有多抛几次，p = 0.5 和 p = 0.6 的分布才会分得更开。', en: 'A larger k makes α smaller and β larger, a smaller k the other way round. Only more tosses separate the distributions for p = 0.5 and p = 0.6 better.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { p: 0.5, k: 59, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Hypothesentest: Nullhypothese H₀ und Entscheidungsregel (hier K ≥ k) werden vorher festgelegt.</li><li>Fehler 1. Art: H₀ verworfen, obwohl sie stimmt – Wahrscheinlichkeit α (Signifikanzniveau).</li><li>Fehler 2. Art: H₀ nicht verworfen, obwohl sie falsch ist – Wahrscheinlichkeit β.</li><li>Ein anderes k tauscht α gegen β; beide sinken nur mit mehr Daten.</li><li>„Nicht verworfen“ heißt nicht „bewiesen“.</li></ul>',
        zh: '**小结**\n\n<ul><li>假设检验：事先确定原假设 H₀ 和判断规则（这里是 K ≥ k）。</li><li>第一类错误：H₀ 正确却被拒绝——概率为 α（显著性水平）。</li><li>第二类错误：H₀ 错误却没被拒绝——概率为 β。</li><li>改变 k 只是用 α 换 β；要让两者都变小，只能增加数据。</li><li>“不拒绝”不等于“已证明”。</li></ul>',
        en: '**Summary**\n\n<ul><li>Hypothesis test: the null hypothesis H₀ and the decision rule (here K ≥ k) are fixed in advance.</li><li>Type I error: H₀ rejected although it is true – probability α (significance level).</li><li>Type II error: H₀ not rejected although it is false – probability β.</li><li>A different k trades α against β; both fall only with more data.</li><li>“Not rejected” does not mean “proven”.</li></ul>'
      }
    }
  ]
});
