/* IR-C03 · Speicher: wie sich ein Computer ein Bit merkt / 存储器：计算机怎样记住一个比特 / Memory: how a computer remembers a bit */
Lab.lesson({
  id: 'IR-C03',
  requires: [{ src: 'sims/speicher3d.js', module: true }],
  sim: () => Sims.speicher3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bit', hebel: 's', q: 1, reset: true, locked: ['hebel'] },
      text: {
        de: 'Ein Gatter vergisst sofort: Nimmt man das Signal weg, geht auch die Lampe aus. Ein Computer muss sich aber etwas merken können.\n\nHier sind zwei **NOR**-Gatter. Ein NOR gibt nur dann 1 aus, wenn **beide** Eingänge 0 sind. Das Besondere ist die Verdrahtung: Der Ausgang jedes Gatters führt zum Eingang des anderen. Gerade steht der Hebel auf „setzen“, und die Lampe leuchtet.',
        zh: '逻辑门转眼就忘：信号一撤，灯就灭。但计算机必须能记住东西。\n\n这里有两个 **NOR（或非）**门。只有**两个**输入都是 0 时，NOR 才输出 1。特别的是接线：每个门的输出都接到另一个门的输入。现在拨杆在“置 1”，灯亮着。',
        en: 'A gate forgets at once: take the signal away and the lamp goes out too. But a computer has to be able to remember something.\n\nHere are two **NOR** gates. A NOR puts out 1 only if **both** inputs are 0. The special thing is the wiring: the output of each gate leads to the input of the other. Right now the lever is on "set", and the lamp is lit.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bit', hebel: 'm', q: 1, hide: true, locked: ['hebel'] },
      text: {
        de: 'Der Hebel stand auf „setzen“, und die Lampe war an. Jetzt stellst du ihn in die **Mitte**. Von ihm kommt kein Signal mehr. Was macht die Lampe?',
        zh: '拨杆原来在“置 1”，灯亮着。现在你把它拨到**中间**，它不再发出信号。灯会怎样？',
        en: 'The lever was on "set", and the lamp was on. Now you move it to the **middle**. No signal comes from it any more. What does the lamp do?'
      },
      options: [
        { de: 'Sie geht aus.', zh: '熄灭。', en: 'It goes out.' },
        { de: 'Sie bleibt an.', zh: '继续亮着。', en: 'It stays on.' },
        { de: 'Sie blinkt.', zh: '闪烁。', en: 'It flashes.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bit', hebel: 'r', q: 0, reset: true },
      text: {
        de: 'Stelle den Hebel auf **setzen**, dann in die **Mitte**, dann auf **löschen** und wieder in die **Mitte**. Beobachte die Lampe.',
        zh: '把拨杆依次拨到**置 1**、**中间**、**清 0**，再回到**中间**。观察灯。',
        en: 'Move the lever to **set**, then to the **middle**, then to **reset** and back to the **middle**. Watch the lamp.'
      },
      goal: s => s.seen.includes('m:1') && s.seen.includes('m:0'),
      done: {
        de: 'In der Mitte ist die Lampe einmal an und einmal aus, je nachdem, was **vorher** war. Die Schaltung hat ein Gedächtnis! Der Strom läuft im Kreis: Jedes Gatter hält das andere fest. So ein Speicher für ein Bit heißt **Flipflop**.',
        zh: '拨杆同样在中间，灯却一次亮、一次灭，取决于**之前**是什么。这个电路有记忆！信号绕着圈走：两个门互相锁住对方。这种存一个比特的电路叫**触发器**。',
        en: 'In the middle the lamp is once on and once off, depending on what was **before**. The circuit has a memory! The signal runs in a circle: each gate holds the other in place. Such a store for one bit is called a **flip-flop**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zahl', x: 9, mem: 5, strom: true, hide: true, locked: ['x', 'sp', 'strom'] },
      text: {
        de: 'Vier Speicherzellen merken sich eine Zahl von 0 bis 15. Gespeichert ist die **5**. Jemand stellt am Eingang eine **9** ein, drückt aber **nicht** auf „speichern“. Was steht im Speicher?',
        zh: '四个存储单元可以记住一个 0 到 15 的数。现在存着 **5**。有人把输入端调成 **9**，但**没有**按“保存”。存储器里是什么？',
        en: 'Four memory cells remember a number from 0 to 15. The **5** is stored. Someone sets a **9** at the input but does **not** press "save". What is in the memory?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '9', zh: '9', en: '9' }, { de: '14', zh: '14', en: '14' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zahl', x: 5, mem: 5, strom: true, reset: true, locked: ['strom'] },
      text: {
        de: 'Stelle am Eingang **9** ein und sieh auf den Speicher. Drücke erst dann auf **speichern**.',
        zh: '把输入端调成 **9**，看看存储器。然后才按**保存**。',
        en: 'Set **9** at the input and look at the memory. Only then press **save**.'
      },
      goal: s => s.seen.includes('z:9:5:1') && s.seen.includes('z:9:9:1'),
      done: {
        de: 'Der Speicher hört erst auf den Eingang, wenn das Signal „speichern“ kommt. So kann der Prozessor in Ruhe rechnen und das Ergebnis im richtigen Augenblick festhalten. Die alte 5 ist jetzt überschrieben.',
        zh: '只有“保存”信号到来时，存储器才理会输入。这样处理器可以从容计算，在恰当的时刻把结果固定下来。原来的 5 已经被覆盖了。',
        en: 'The memory listens to the input only when the signal "save" comes. So the processor can calculate in peace and hold on to the result at the right moment. The old 5 has now been overwritten.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zahl', x: 9, mem: 9, strom: true, reset: true },
      text: {
        de: 'Und wenn der Strom ausfällt? Schalte ihn **aus** und wieder **ein**.',
        zh: '如果停电呢？把电源**关掉**，再**打开**。',
        en: 'And if the power fails? Switch it **off** and **on** again.'
      },
      goal: s => s.seen.includes('z:9:weg:0') && s.seen.includes('z:9:weg:1'),
      done: {
        de: 'Weg! Der Zustand lebte nur vom Strom im Kreis. Deshalb ist beim Absturz alles verloren, was nicht gesichert war. Dieser schnelle Speicher heißt **Arbeitsspeicher**.',
        zh: '没了！这种状态全靠电路里的电流维持。所以死机时，没保存的内容就全丢了。这种快速的存储器叫**内存**。',
        en: 'Gone! The state lived only on the current in the circle. That is why everything that was not saved is lost in a crash. This fast memory is called **working memory**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zahl', x: 9, mem: 9, strom: true, locked: ['x', 'sp', 'strom'] },
      text: {
        de: 'Zum Aufheben braucht es einen anderen Speicher. In einer SD-Karte oder im Handy werden **Elektronen eingesperrt**, in winzigen Fallen aus Glas. Dort bleiben sie jahrelang, auch ohne Strom. Dafür geht das Schreiben langsamer.\n\nDarum hat jedes Gerät beides: einen schnellen Arbeitsspeicher zum Rechnen und einen großen, langsameren zum Aufbewahren. „Speichern“ heißt: vom einen in den anderen kopieren.',
        zh: '要长期保存，需要另一种存储器。在 SD 卡或手机里，**电子被关在**极小的玻璃“陷阱”中，没有电也能待上好多年，不过写入比较慢。\n\n所以每台设备都有两种：快速的内存用来计算，容量大而较慢的用来保存。“保存文件”就是从前者复制到后者。',
        en: 'Keeping things needs another kind of memory. In an SD card or a phone, **electrons are locked up** in tiny traps made of glass. They stay there for years, even without power. In return, writing is slower.\n\nThat is why every device has both: a fast working memory for calculating and a large, slower one for keeping. "Saving" means copying from the one to the other.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann gibt ein NOR-Gatter eine 1 aus?', zh: 'NOR 门什么时候输出 1？', en: 'When does a NOR gate put out a 1?' },
          options: [
            { de: 'wenn mindestens ein Eingang 1 ist', zh: '至少一个输入是 1 时', en: 'when at least one input is 1' },
            { de: 'wenn beide Eingänge 1 sind', zh: '两个输入都是 1 时', en: 'when both inputs are 1' },
            { de: 'wenn beide Eingänge 0 sind', zh: '两个输入都是 0 时', en: 'when both inputs are 0' }
          ],
          answer: 2,
          explain: { de: 'NOR heißt „nicht ODER“.', zh: 'NOR 的意思是“‘或’的反面”。', en: 'NOR means "not OR".' }
        },
        {
          q: { de: 'Wodurch kann das Flipflop sich etwas merken?', zh: '触发器靠什么记住东西？', en: 'What enables the flip-flop to remember something?' },
          options: [
            { de: 'Die Ausgänge führen auf die Eingänge zurück.', zh: '输出接回到输入。', en: 'The outputs lead back to the inputs.' },
            { de: 'In den Gattern sitzen kleine Magnete.', zh: '门里有小磁铁。', en: 'There are small magnets in the gates.' },
            { de: 'Die Lampe leuchtet nach.', zh: '灯有余辉。', en: 'The lamp has an afterglow.' }
          ],
          answer: 0,
          explain: { de: 'So hält sich der Zustand selbst.', zh: '这样状态就能自己保持。', en: 'So the state holds itself.' }
        },
        {
          q: {
            de: 'Du schreibst einen Text, ohne ihn zu speichern. Der Akku fällt heraus. Wo war der Text?',
            zh: '你在写一篇文章，还没保存，电池掉了出来。文章原来在哪里？',
            en: 'You are writing a text without saving it. The battery falls out. Where was the text?'
          },
          options: [
            { de: 'auf der SD-Karte', zh: '在 SD 卡里', en: 'on the SD card' },
            { de: 'im Arbeitsspeicher', zh: '在内存里', en: 'in the working memory' },
            { de: 'im Bildschirm', zh: '在屏幕里', en: 'in the screen' }
          ],
          answer: 1,
          explain: { de: 'Er braucht ständig Strom und ist nun leer.', zh: '内存需要一直供电，现在已经空了。', en: 'It needs power all the time and is now empty.' }
        }
      ]
    }
  ]
});
