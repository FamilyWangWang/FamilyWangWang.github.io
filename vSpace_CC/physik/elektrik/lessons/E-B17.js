/* E-B17 · Schalterrätsel: Mehrheit und Ziffern / 开关谜题：少数服从多数，数字变换 / Switch puzzles: majority and digits */
Lab.lesson({
  id: 'E-B17',
  requires: [{ src: 'sims/schaltraetsel3d.js', module: true }],
  sim: () => Sims.schaltraetsel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'mehr', plan: 'reihe', a: 1, b: 1, c: 0, locked: ['plan'] },
      text: {
        de: 'Drei Personen stimmen ab. Jede hat einen Taster: **A**, **B** oder **C**. Die Lampe soll leuchten, wenn **mindestens zwei** drücken, sonst nicht.\n\nEin Taster darf **mehrere Kontakte** haben. Drückt man A, schließen sich alle Kontakte mit dem Buchstaben A zugleich. Hier liegen A, B und C in Reihe. A und B sind gedrückt, und trotzdem bleibt es dunkel.',
        zh: '三个人投票，每人一个按钮：**A**、**B** 或 **C**。**至少两个人**按下时灯才亮，否则不亮。\n\n一个按钮可以带**好几个触点**。按下 A，所有标着 A 的触点同时接通。这里 A、B、C 是串联的。A 和 B 都按下了，灯却还是不亮。',
        en: 'Three people vote. Each has a push button: **A**, **B** or **C**. The lamp should light when **at least two** press, otherwise not.\n\nA button may have **several contacts**. If you press A, all contacts with the letter A close at the same time. Here A, B and C are in series. A and B are pressed, and still it stays dark.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mehr', plan: 'reihe', a: 0, b: 0, c: 0, hide: true, locked: ['plan', 'a', 'b', 'c'] },
      text: {
        de: 'Welche Schaltung lässt die Lampe **genau dann** leuchten, wenn mindestens zwei der drei Taster gedrückt sind?',
        zh: '哪种电路能让灯**恰好**在三个按钮中至少按下两个时才亮？',
        en: 'Which circuit makes the lamp light **exactly when** at least two of the three buttons are pressed?'
      },
      options: [
        { de: 'alle drei Kontakte parallel', zh: '三个触点全部并联', en: 'all three contacts in parallel' },
        { de: 'A und B in Reihe, dazu C parallel', zh: 'A 和 B 串联，再与 C 并联', en: 'A and B in series, with C in parallel' },
        { de: 'drei parallele Zweige: A–B, B–C und C–A', zh: '三条并联支路：A–B、B–C、C–A', en: 'three parallel branches: A–B, B–C and C–A' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'mehr', plan: 'reihe', a: 0, b: 0, c: 0, reset: true },
      text: {
        de: 'Prüfe die Schaltungen. Finde diejenige, bei der **alle 8 Fälle** stimmen.',
        zh: '检验各种电路，找出**8 种情况全部正确**的那一种。',
        en: 'Test the circuits. Find the one in which **all 8 cases** are right.'
      },
      goal: s => s.seen.includes('p:paare'),
      done: {
        de: 'Drei Zweige, für jedes Paar einer. **In Reihe** heißt: beide müssen drücken. **Parallel** heißt: Ein geschlossener Zweig genügt.\n\nDie anderen machen Fehler: Alle in Reihe verlangt drei Stimmen, alle parallel nur eine. Bei der vierten Schaltung könnte C allein entscheiden.',
        zh: '三条支路，每一对各占一条。**串联**的意思是：两个都要按。**并联**的意思是：有一条接通就够了。\n\n其他电路都有错：全部串联需要三票，全部并联一票就够。剩下的那种，C 一个人就能决定。',
        en: 'Three branches, one for each pair. **In series** means: both must press. **In parallel** means: one closed branch is enough.\n\nThe others make mistakes: all in series demands three votes, all in parallel only one. In the remaining circuit C alone could decide.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mehr', plan: 'paare', a: 1, b: 1, c: 0, hide: true, locked: ['plan', 'a', 'b', 'c'] },
      text: {
        de: 'In der Schaltung mit drei Zweigen drücken A und B, und die Lampe leuchtet. Nun drückt auch noch C. Batteriespannung fest, Drähte und Kontakte ohne Widerstand. Wie leuchtet die Lampe jetzt?',
        zh: '在三条支路的电路里，A 和 B 按下，灯亮着。现在 C 也按下。电池电压不变，导线和触点没有电阻。灯现在怎样？',
        en: 'In the circuit with three branches A and B press, and the lamp is lit. Now C presses too. Fixed battery voltage, wires and contacts without resistance. How does the lamp shine now?'
      },
      options: [
        { de: 'dreimal so hell', zh: '亮三倍', en: 'three times as bright' },
        { de: 'genauso hell', zh: '一样亮', en: 'just as bright' },
        { de: 'dunkler', zh: '更暗', en: 'dimmer' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'mehr', plan: 'paare', a: 0, b: 0, c: 0, reset: true, locked: ['plan'] },
      text: {
        de: 'Drücke zuerst genau **zwei** Taster, dann alle **drei**. Achte auf die Zahl der geschlossenen Zweige.',
        zh: '先只按**两个**按钮，再**三个**都按下。注意接通的支路数。',
        en: 'First press exactly **two** buttons, then all **three**. Watch the number of closed branches.'
      },
      goal: s => s.seen.includes('k:111') && ['k:110', 'k:101', 'k:011'].some(x => s.seen.includes(x)),
      done: {
        de: 'Bei zweien ist ein Zweig geschlossen, bei dreien sind es alle drei. Die Lampe leuchtet gleich hell, denn sie liegt immer an derselben Batteriespannung. Der Strom hat nur mehr Wege zur Auswahl.',
        zh: '按两个时，接通一条支路；按三个时，三条都接通。灯一样亮，因为它两端始终是同样的电池电压。电流只是多了几条路可走。',
        en: 'With two pressed one branch is closed, with three all three are. The lamp shines equally brightly, because it is always at the same battery voltage. The current only has more paths to choose from.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ziffer', sa: 'D', sb: 'D', sc: 'D', sd: 'D', pos: 1, hide: true, locked: ['sa', 'sb', 'sc', 'sd', 'pos'] },
      text: {
        de: 'Eine Anzeige hat sieben Balken, a bis g. Ein einziger Umschalter soll zwischen **4** und **5** wechseln. Die 4 besteht aus b, c, f, g, die 5 aus a, c, d, f, g. Wie viele Balken können **dauernd** leuchten?',
        zh: '一个显示器有七段，a 到 g。只用一个转换开关，要在 **4** 和 **5** 之间切换。4 由 b、c、f、g 组成，5 由 a、c、d、f、g 组成。有几段可以**一直**亮着？',
        en: 'A display has seven segments, a to g. A single changeover switch should switch between **4** and **5**. The 4 consists of b, c, f, g, the 5 of a, c, d, f, g. How many segments can be lit **all the time**?'
      },
      options: [{ de: 'zwei', zh: '两段', en: 'two' }, { de: 'drei', zh: '三段', en: 'three' }, { de: 'vier', zh: '四段', en: 'four' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ziffer', sa: 'D', sb: 'D', sc: 'D', sd: 'D', pos: 1, reset: true },
      text: {
        de: 'f und g sind schon dauernd angeschlossen, e bleibt frei. Schließe a, b, c und d richtig an. Lege dann den Schalter um und prüfe **beide** Stellungen.',
        zh: 'f 和 g 已经一直通电，e 不接。把 a、b、c、d 接到正确的位置，然后扳动开关，检查**两个**位置。',
        en: 'f and g are already connected permanently, e stays free. Connect a, b, c and d correctly. Then flip the switch and test **both** positions.'
      },
      goal: s => s.seen.includes('z:21D2:1') && s.seen.includes('z:21D2:2'),
      done: {
        de: '**c, f, g** kommen in beiden Ziffern vor und leuchten dauernd. **b** gehört nur zur 4, also an Stellung 1. **a und d** gehören nur zur 5, also zusammen an Stellung 2. Aus sieben Balken wird so eine Aufgabe für einen einzigen Schalter.',
        zh: '**c、f、g** 在两个数字里都有，一直亮着。**b** 只属于 4，接位置 1。**a 和 d** 只属于 5，一起接到位置 2。这样，七段的问题只用一个开关就解决了。',
        en: '**c, f, g** occur in both digits and are lit all the time. **b** belongs only to the 4, so it goes to position 1. **a and d** belong only to the 5, so both go to position 2. In this way seven segments become a task for a single switch.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mehr', plan: 'paare', a: 1, b: 0, c: 1 },
      text: {
        de: '**So gehst du im Wettbewerb vor:** 1. Schreibe **alle Fälle** in eine Tabelle. Bei drei Tastern sind es 2 · 2 · 2 = 8. 2. Markiere, wann die Lampe leuchten soll. 3. Übersetze: „und“ wird zur Reihe, „oder“ zur Parallelschaltung. 4. Prüfe jeden Fall einzeln, auch die, in denen es dunkel bleiben muss.\n\nDas Vergessen der dunklen Fälle ist der häufigste Fehler. Eine Schaltung, die immer leuchtet, erfüllt auch jeden hellen Fall.',
        zh: '**竞赛中可以这样做：** 1. 把**所有情况**列成表。三个按钮共有 2 × 2 × 2 = 8 种。2. 标出灯应该亮的情况。3. 翻译：“并且”变成串联，“或者”变成并联。4. 逐一检验每种情况，包括灯必须不亮的情况。\n\n最常见的错误，就是忘了检验不亮的情况。一个永远亮着的电路，也满足所有“亮”的要求。',
        en: '**How to proceed in a competition:** 1. Write **all cases** in a table. With three buttons there are 2 · 2 · 2 = 8. 2. Mark when the lamp should light. 3. Translate: “and” becomes series, “or” becomes parallel. 4. Check every single case, including those in which it must stay dark.\n\nForgetting the dark cases is the most common mistake. A circuit that is always lit also satisfies every bright case.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Vier Personen haben je einen Taster. Die Lampe soll nur leuchten, wenn alle vier drücken. Wie schaltet man die Kontakte?',
            zh: '四个人各有一个按钮。只有四个人都按下，灯才亮。触点应该怎样接？',
            en: 'Four people have one button each. The lamp should light only if all four press. How do you connect the contacts?'
          },
          options: [
            { de: 'alle in Reihe', zh: '全部串联', en: 'all in series' },
            { de: 'alle parallel', zh: '全部并联', en: 'all in parallel' },
            { de: 'zwei Zweige mit je zwei in Reihe', zh: '两条支路，每条两个串联', en: 'two branches with two in series each' }
          ],
          answer: 0,
          explain: { de: '„Alle zugleich“ ist eine Und-Bedingung.', zh: '“全都要”是“并且”的条件。', en: '“All at once” is an and-condition.' }
        },
        {
          q: {
            de: 'Wie viele verschiedene Fälle muss man bei vier Tastern prüfen, die jeweils gedrückt oder losgelassen sind?',
            zh: '四个按钮，每个可以按下或松开。一共要检验多少种不同的情况？',
            en: 'How many different cases must be checked with four buttons that are each pressed or released?'
          },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '12', zh: '12', en: '12' }, { de: '16', zh: '16', en: '16' }],
          answer: 2,
          explain: {
            de: '2 · 2 · 2 · 2 = 16. Jeder weitere Taster verdoppelt die Zahl.',
            zh: '2 × 2 × 2 × 2 = 16。每多一个按钮，数目就加倍。',
            en: '2 · 2 · 2 · 2 = 16. Every further button doubles the number.'
          }
        },
        {
          q: {
            de: 'A und B liegen in Reihe. Parallel dazu liegt C. Wann leuchtet die Lampe?',
            zh: 'A 和 B 串联，再与 C 并联。灯什么时候亮？',
            en: 'A and B are in series. C is in parallel with them. When does the lamp light?'
          },
          options: [
            { de: 'nur wenn alle drei gedrückt sind', zh: '只有三个都按下时', en: 'only when all three are pressed' },
            { de: 'wenn C gedrückt ist oder A und B zusammen', zh: 'C 按下时，或 A 和 B 同时按下时', en: 'when C is pressed, or A and B together' },
            { de: 'immer wenn genau zwei gedrückt sind, sonst nie', zh: '恰好按下两个时，其他时候都不亮', en: 'whenever exactly two are pressed, otherwise never' }
          ],
          answer: 1,
          explain: { de: 'C allein schließt schon einen vollständigen Zweig.', zh: 'C 单独就能接通一条完整的支路。', en: 'C alone already closes a complete branch.' }
        },
        {
          q: {
            de: 'Eine Anzeige wechselt zwischen 1 (Balken b, c) und 7 (Balken a, b, c). Welche Balken muss man schalten?',
            zh: '显示器在 1（b、c 两段）和 7（a、b、c 三段）之间切换。需要用开关控制哪几段？',
            en: 'A display switches between 1 (segments b, c) and 7 (segments a, b, c). Which segments must be switched?'
          },
          options: [{ de: 'nur a', zh: '只有 a', en: 'only a' }, { de: 'b und c', zh: 'b 和 c', en: 'b and c' }, { de: 'a, b und c', zh: 'a、b 和 c', en: 'a, b and c' }],
          answer: 0,
          explain: { de: 'b und c leuchten in beiden Ziffern.', zh: 'b 和 c 在两个数字里都亮。', en: 'b and c are lit in both digits.' }
        }
      ]
    }
  ]
});
