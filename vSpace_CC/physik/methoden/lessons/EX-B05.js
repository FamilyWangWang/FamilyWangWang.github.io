/* EX-B05 · Das Protokoll: So kann es jeder wiederholen / 实验记录：让别人也能重复 / The record: so that anyone can repeat it */
Lab.lesson({
  id: 'EX-B05',
  requires: [{ src: 'sims/protokoll3d.js', module: true }],
  sim: () => Sims.protokoll3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: {
        teil: 'labor',
        menge: false,
        start: false,
        deckel: false,
        raum: false,
        sorte: false,
        hide: true,
        reset: true,
        locked: ['menge', 'start', 'deckel', 'raum', 'sorte']
      },
      text: {
        de: 'In einem Heft steht nur ein Satz: „**Miss, wie warm der Tee nach 20 Minuten ist.**“\n\nZehn Gruppen wollen den Versuch wiederholen. Was nicht im Heft steht, muss jede Gruppe selbst entscheiden: Wie viel Tee? Wie heiß am Anfang? Mit Deckel?',
        zh: '本子上只有一句话：“**测一测 20 分钟后茶有多热。**”\n\n十个小组想重复这个实验。本子上没写的，每组只好自己决定：多少茶？开始时多热？盖不盖盖子？',
        en: 'In a notebook there is only one sentence: “**Measure how warm the tea is after 20 minutes.**”\n\nTen groups want to repeat the experiment. What the notebook does not say, each group must decide for itself: how much tea? How hot at the start? With a lid?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'labor', menge: false, start: false, deckel: false, raum: false, sorte: false, hide: true, locked: ['menge', 'start', 'deckel', 'raum', 'sorte'] },
      text: {
        de: 'Alle zehn Gruppen messen sorgfältig. Wie ähnlich werden ihre Ergebnisse sein?',
        zh: '十个小组都测得很认真。它们的结果会有多接近？',
        en: 'All ten groups measure carefully. How similar will their results be?'
      },
      options: [
        { de: 'fast gleich, höchstens 2 °C auseinander', zh: '几乎一样，最多差 2 °C', en: 'almost equal, at most 2 °C apart' },
        { de: 'etwa 10 °C auseinander', zh: '相差大约 10 °C', en: 'about 10 °C apart' },
        { de: 'mehr als 40 °C auseinander', zh: '相差 40 °C 以上', en: 'more than 40 °C apart' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'labor', menge: false, start: false, deckel: false, raum: false, sorte: false, reset: true, locked: ['menge', 'deckel', 'raum'] },
      text: {
        de: '33 °C bis 76 °C, also 43 °C auseinander! Schreibe zuerst dazu: **„Pfefferminztee“**. Hilft das? Schreibe dann auch: **„Start bei 80 °C“**.',
        zh: '从 33 °C 到 76 °C，相差 43 °C！先补上一句：**“薄荷茶”**。有用吗？然后再补上：**“从 80 °C 开始”**。',
        en: '33 °C to 76 °C, so 43 °C apart! First add: **“peppermint tea”**. Does that help? Then also add: **“start at 80 °C”**.'
      },
      goal: s => s.seen.includes('l:00001') && s.seen.includes('l:01001'),
      done: {
        de: 'Die Teesorte ändert nichts, denn sie hat auf das Abkühlen keinen merklichen Einfluss. Die Starttemperatur dagegen senkt die Spanne auf 26 °C. Ein gutes Protokoll ist nicht lang. Es enthält, **was das Ergebnis beeinflusst**.',
        zh: '茶的种类没有影响，因为它对变凉几乎不起作用。而写明起始温度后，差距降到 26 °C。好的记录不在于长，而在于写清**哪些东西会影响结果**。',
        en: 'The kind of tea changes nothing, because it has no noticeable influence on the cooling. The starting temperature, however, brings the range down to 26 °C. A good record is not long. It contains **what influences the result**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'labor', menge: false, start: false, deckel: false, raum: false, sorte: false, reset: true },
      text: {
        de: 'Schaffst du es mit **nur drei Angaben**, dass die Gruppen höchstens **5 °C** auseinanderliegen?',
        zh: '你能**只用三条说明**，让各组相差不超过 **5 °C** 吗？',
        en: 'Can you manage with **only three statements** that the groups are at most **5 °C** apart?'
      },
      goal: s => s.seen.includes('l:11100'),
      done: {
        de: 'Menge, Starttemperatur und Deckel: Nur noch 3 °C Unterschied. Der Rest kommt von den verschieden warmen Räumen. Jetzt können andere deinen Versuch wirklich **wiederholen** und prüfen.',
        zh: '茶量、起始温度和盖子：只差 3 °C 了，剩下的来自各房间温度不同。现在别人真的可以**重复**并检验你的实验了。',
        en: 'Amount, starting temperature and lid: only 3 °C difference left. The rest comes from the different room temperatures. Now others can really **repeat** and check your experiment.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'labor', menge: true, start: true, deckel: true, raum: true, sorte: false, locked: ['menge', 'start', 'deckel', 'raum', 'sorte'] },
      text: {
        de: 'Ein Protokoll hat fast immer dieselben Teile:\n\n- **Frage**: Was will ich wissen? Was vermute ich?\n- **Material und Aufbau**, am besten mit Skizze\n- **Durchführung**: Was habe ich in welcher Reihenfolge getan?\n- **Beobachtung**: Was habe ich gesehen und gemessen, mit Einheiten?\n- **Auswertung**: Was bedeutet das? Wie sicher ist es?',
        zh: '实验记录几乎总是由这几部分组成：\n\n- **问题**：我想知道什么？我猜会怎样？\n- **材料和装置**，最好配一张草图\n- **步骤**：我按什么顺序做了什么？\n- **观察**：我看到了什么、测到了什么，带单位\n- **分析**：这说明什么？有多可靠？',
        en: 'A record almost always has the same parts:\n\n- **Question**: what do I want to know? What do I expect?\n- **Material and set-up**, best with a sketch\n- **Procedure**: what did I do and in what order?\n- **Observation**: what did I see and measure, with units?\n- **Evaluation**: what does it mean? How certain is it?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kerze', ph: 0, reset: true },
      text: {
        de: 'Ein anderer Versuch: Eine Kerze steht in gefärbtem Wasser. Schau dir alle **vier Schritte** genau an.',
        zh: '另一个实验：蜡烛立在染了色的水里。仔细看完全部**四个步骤**。',
        en: 'Another experiment: a candle stands in coloured water. Look closely at all **four steps**.'
      },
      goal: s => [0, 1, 2, 3].every(i => s.seen.includes('k:' + i)),
      done: {
        de: 'Merke dir vor allem, **wann** das Wasser steigt: Solange die Flamme brennt, bleibt es unten. Es steigt erst, wenn sie ausgeht.',
        zh: '特别注意水是**什么时候**上升的：火苗燃着时，水没有升；火灭了，水才升上来。',
        en: 'Note above all **when** the water rises: as long as the flame burns, it stays down. It rises only when the flame goes out.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kerze', ph: 3, hide: true, locked: ['ph'] },
      text: { de: 'Welcher Satz gehört in den Abschnitt **Beobachtung**?', zh: '哪句话应该写进**观察**部分？', en: 'Which sentence belongs in the section **observation**?' },
      options: [
        { de: 'Die Flamme hat den Sauerstoff verbraucht.', zh: '火苗把氧气用完了。', en: 'The flame has used up the oxygen.' },
        { de: 'Im Glas ist ein Unterdruck entstanden.', zh: '杯里形成了低压。', en: 'A low pressure has formed in the glass.' },
        { de: 'Das Wasser steigt, nachdem die Flamme erloschen ist.', zh: '火苗熄灭后，水上升了。', en: 'The water rises after the flame has gone out.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'kerze', ph: 3, locked: ['ph'] },
      text: {
        de: 'Die anderen beiden Sätze sind **Deutungen**. Man sieht weder Sauerstoff noch Druck.\n\nHier hilft die genaue Beobachtung sogar, eine bekannte Erklärung zu prüfen. Viele sagen, das Wasser ersetze den verbrauchten Sauerstoff. Dann müsste es schon steigen, **während** die Kerze brennt. In Wahrheit kühlt nach dem Erlöschen vor allem die heiße Luft ab und zieht sich zusammen.',
        zh: '另外两句是**解释**。氧气和压强都是看不见的。\n\n在这里，仔细的观察甚至能检验一个流行的说法。很多人说，水补上了用掉的氧气。那样的话，蜡烛**还在烧的时候**水就该上升了。其实主要是火灭之后热空气变冷、收缩。',
        en: 'The other two sentences are **interpretations**. One can see neither oxygen nor pressure.\n\nHere the exact observation even helps to test a well-known explanation. Many say that the water replaces the oxygen used up. Then it would have to rise **while** the candle is burning. In truth it is mainly the hot air that cools and shrinks after the flame has gone out.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Angabe ist für ein Protokoll über das Abkühlen von Tee am wenigsten wichtig?',
            zh: '记录茶的冷却实验时，哪一项最不重要？',
            en: 'Which statement is least important for a record about the cooling of tea?'
          },
          options: [
            { de: 'die Menge des Tees', zh: '茶的多少', en: 'the amount of tea' },
            { de: 'die Teesorte', zh: '茶的种类', en: 'the kind of tea' },
            { de: 'die Starttemperatur', zh: '起始温度', en: 'the starting temperature' }
          ],
          answer: 1,
          explain: { de: 'Sie beeinflusst das Abkühlen nicht merklich.', zh: '它对冷却几乎没有影响。', en: 'It does not noticeably influence the cooling.' }
        },
        {
          q: { de: 'Was ist eine Beobachtung?', zh: '哪一句是观察？', en: 'What is an observation?' },
          options: [
            { de: 'Der Stoff ist giftig.', zh: '这种物质有毒。', en: 'The substance is poisonous.' },
            { de: 'Es ist ein Gas mit Kohlenstoff entstanden.', zh: '产生了一种含碳的气体。', en: 'A gas containing carbon has formed.' },
            { de: 'Die Lösung wurde nach 10 s blau.', zh: '10 s 后溶液变蓝了。', en: 'The solution turned blue after 10 s.' }
          ],
          answer: 2,
          explain: { de: 'Man kann es sehen und mit der Uhr messen.', zh: '这是能看到、能用表测出来的。', en: 'It can be seen and measured with a clock.' }
        },
        {
          q: {
            de: 'Du hast dich beim Aufschreiben einer Messung vertan. Was machst du im Protokoll?',
            zh: '记录测量值时写错了。在记录本上该怎么办？',
            en: 'You made a mistake when writing down a measurement. What do you do in the record?'
          },
          options: [
            { de: 'einmal durchstreichen und den richtigen Wert danebenschreiben', zh: '划一道线，在旁边写上正确的值', en: 'cross it out once and write the right value beside it' },
            { de: 'mit Korrekturflüssigkeit übermalen', zh: '用涂改液盖掉', en: 'paint over it with correction fluid' },
            { de: 'die ganze Seite herausreißen', zh: '把整页撕掉', en: 'tear out the whole page' }
          ],
          answer: 0,
          explain: { de: 'So bleibt für alle sichtbar, was geändert wurde.', zh: '这样大家都能看到改了什么。', en: 'So everyone can see what was changed.' }
        }
      ]
    }
  ]
});
