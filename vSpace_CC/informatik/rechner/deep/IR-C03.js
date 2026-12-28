/* IR-C03 · Wissen: Speicher */
Lab.deep({
  id: 'IR-C03',
  lead: {
    de: 'Ein Flipflop hält ein Bit fest, indem zwei Gatter sich gegenseitig stützen. Es ist rasend schnell, vergisst aber ohne Strom alles. Deshalb hat jeder Computer mehrere Arten von Speicher.',
    zh: '触发器让两个门互相支撑，从而锁住一个比特。它快得惊人，但一断电就全忘了。所以每台计算机都有几种存储器。',
    en: 'A flip-flop holds on to a bit by having two gates support each other. It is blindingly fast but forgets everything without power. That is why every computer has several kinds of memory.'
  },
  seen: {
    de: 'Der Hebel und die Lampe:\n\n<table><tr><th>Hebel</th><th>Lampe</th></tr><tr><td>setzen</td><td>1</td></tr><tr><td>löschen</td><td>0</td></tr><tr><td>Mitte</td><td>bleibt, wie sie vorher war</td></tr></table>\n\nDie vier Zellen behielten die 5, bis „speichern“ gedrückt wurde. Ohne Strom war alles weg.',
    zh: '拨杆和灯：\n\n<table><tr><th>拨杆</th><th>灯</th></tr><tr><td>置 1</td><td>1</td></tr><tr><td>清 0</td><td>0</td></tr><tr><td>中间</td><td>保持原来的状态</td></tr></table>\n\n四个单元一直保持 5，直到按下“保存”。断电后全没了。',
    en: 'The lever and the lamp:\n\n<table><tr><th>lever</th><th>lamp</th></tr><tr><td>set</td><td>1</td></tr><tr><td>reset</td><td>0</td></tr><tr><td>middle</td><td>stays as it was before</td></tr></table>\n\nThe four cells kept the 5 until "save" was pressed. Without power everything was gone.'
  },
  why: {
    de: '**Wie halten sich zwei Gatter gegenseitig fest?** Stell dir zwei Leute vor, die Rücken an Rücken lehnen. Jeder steht nur, weil der andere steht. Gibt das untere NOR eine 1 aus, zwingt sie das obere auf 0. Und diese 0 sorgt dafür, dass das untere bei 1 bleibt. Umgekehrt klappt es genauso. Es gibt also zwei stabile Lagen und nichts dazwischen, wie bei einer Wippe.\n\n**Was, wenn man setzen und löschen zugleich drückt?** Dann geben beide Gatter 0 aus. Das ist keine gültige Antwort. Lässt man beide Tasten genau gleichzeitig los, entscheidet der Zufall, welches Gatter schneller ist. Darum verhindern echte Schaltungen diesen Fall.\n\n**Wozu die Taste „speichern“?** In einem Prozessor ändern sich die Signale ständig, während noch gerechnet wird. Erst wenn alles fertig ist, kommt der **Takt**, und tausende [[flipflop|Flipflops]] übernehmen im selben Augenblick. Wie beim Fotografieren: Erst stellen sich alle auf, dann klickt es.\n\n**Besteht der Arbeitsspeicher aus Flipflops?** Nur der kleine, sehr schnelle Teil im Prozessor, der **Cache**. Für jedes Bit braucht man dort sechs Transistoren. Der große Arbeitsspeicher kommt mit einem Transistor und einem winzigen Kondensator aus. Ist der geladen, bedeutet das 1.\n\n**Warum „vergisst“ dieser Speicher?** Der Kondensator ist undicht. Nach wenigen Hundertstelsekunden wäre er leer. Darum liest der Computer alle Zellen etwa 15-mal pro Sekunde aus und lädt sie nach, auch wenn du gar nichts tust. Das kostet Strom.\n\n**Wie speichert ein USB-Stick ohne Strom?** In jeder Zelle liegt eine winzige Insel, rundherum von Glas umgeben. Mit hoher Spannung zwingt man Elektronen durch das Glas hindurch auf die Insel. Danach kommen sie nicht mehr weg. Möglich macht das der **Tunneleffekt** aus der Quantenphysik.\n\n**Halten solche Speicher ewig?** Nein. Jedes Schreiben beschädigt das Glas ein wenig, nach einigen tausend Mal ist Schluss. Der Stick verteilt die Arbeit deshalb auf alle Zellen. Nach vielen Jahren in der Schublade können auch Elektronen entwischen.\n\n**Und Festplatten?** Sie speichern in Magneten: Zeigt ein winziger Fleck nach oben, ist es eine 1, nach unten eine 0. Ein Lesekopf schwebt wenige Millionstel Millimeter darüber. Das ist billig, aber langsam, weil sich etwas bewegen muss.\n\n**Warum nicht nur die beste Sorte nehmen?** Weil es keine gibt. Schnell ist teuer und klein, groß ist langsam. Der Trick ist die Mischung: Was gerade gebraucht wird, liegt nah am Prozessor, der Rest weiter weg. Wie bei dir: Das offene Heft liegt auf dem Tisch, die anderen im Regal, die alten im Keller.\n\n**Was passiert beim Löschen?** Meist nur wenig. Der Computer streicht den Eintrag im Inhaltsverzeichnis. Die Daten selbst bleiben, bis etwas Neues darübergeschrieben wird. Darum kann man gelöschte Fotos manchmal retten, und darum sollte man ein altes Handy vor dem Verkauf richtig zurücksetzen.\n\n**Wie viel passt hinein?** Ein Handy mit 128 Gigabyte hat rund eine Billion Bits. Legte man für jedes ein Reiskorn hin, wären das etwa 25 000 Tonnen Reis, also rund tausend volle Lastwagen.',
    zh: '**两个门怎样互相锁住？** 想象两个人背靠背站着，每个人能站住都是因为对方站着。下面的 NOR 输出 1，就迫使上面的输出 0；而这个 0 又保证下面的继续输出 1。反过来也一样。所以有两种稳定状态，没有中间状态，就像跷跷板。\n\n**同时置 1 和清 0 会怎样？** 两个门都输出 0，这不是有效的答案。如果两个信号恰好同时撤掉，就看哪个门碰巧快一点，全凭运气。所以真正的电路会避免这种情况。\n\n**为什么要有“保存”键？** 处理器还在计算时，信号一直在变。等一切都算完，**时钟**才发出信号，成千上万个[[flipflop|触发器]]在同一瞬间接收。就像拍照：大家先站好，然后按快门。\n\n**内存是由触发器组成的吗？** 只有处理器里那一小块非常快的部分是，叫**缓存**，每个比特要用六个晶体管。大容量的内存每个比特只用一个晶体管和一个极小的电容。电容有电就表示 1。\n\n**这种存储器为什么会“忘记”？** 电容会漏电，过百分之几秒就空了。所以计算机每秒大约 15 次把所有单元读出来再充上电，即使你什么都没做。这要耗电。\n\n**U 盘没有电怎样存储？** 每个单元里有一个极小的“孤岛”，四周都被玻璃包着。用高电压迫使电子穿过玻璃到岛上，之后它们就出不来了。这靠的是量子物理的**隧道效应**。\n\n**这种存储器能永远用下去吗？** 不能。每次写入都会稍微损伤玻璃，几千次之后就不行了。所以 U 盘会把写入平均分配给所有单元。在抽屉里放很多年，电子也可能跑掉。\n\n**硬盘呢？** 它用磁性存储：一个极小的区域磁性朝上是 1，朝下是 0。读写头悬在上方几纳米处。它便宜但慢，因为有东西要转动。\n\n**为什么不只用最好的那一种？** 因为没有最好的。快的又贵又小，大的又慢。诀窍是混合使用：正在用的放在处理器旁边，其余的放远些。就像你：打开的作业本在桌上，其他的在书架上，旧的在地下室。\n\n**删除时发生了什么？** 通常很少。计算机只是把目录里的条目划掉，数据本身还在，直到被新内容覆盖。所以删掉的照片有时能找回来，也所以卖旧手机之前要彻底重置。\n\n**能装多少？** 128 GB 的手机大约有一万亿个比特。如果每个比特放一粒米，大约是 25 000 吨大米，约一千辆满载的卡车。',
    en: '**How do two gates hold each other in place?** Imagine two people leaning back to back. Each stands only because the other stands. If the lower NOR puts out a 1, it forces the upper one to 0. And this 0 makes sure that the lower one stays at 1. The other way round it works just the same. So there are two stable states and nothing in between, as with a seesaw.\n\n**What if you press set and reset at the same time?** Then both gates put out 0. That is not a valid answer. If both signals are let go at exactly the same moment, chance decides which gate is faster. That is why real circuits prevent this case.\n\n**What is the "save" button for?** In a processor the signals keep changing while the calculation is still going on. Only when everything is finished does the **clock** tick, and thousands of [[flipflop|flip-flops]] take over at the same moment. As in taking a photo: first everyone gets into position, then it clicks.\n\n**Does working memory consist of flip-flops?** Only the small, very fast part inside the processor, the **cache**. There six transistors are needed for every bit. The large working memory manages with one transistor and a tiny capacitor. If that is charged, it means 1.\n\n**Why does this memory "forget"?** The capacitor leaks. After a few hundredths of a second it would be empty. So the computer reads out all the cells about 15 times a second and recharges them, even if you do nothing at all. That costs electricity.\n\n**How does a USB stick store without power?** In every cell there is a tiny island, surrounded by glass on all sides. A high voltage forces electrons through the glass onto the island. After that they cannot get away. What makes this possible is the **tunnel effect** from quantum physics.\n\n**Do such memories last for ever?** No. Every writing damages the glass a little, and after a few thousand times it is over. So the stick spreads the work over all its cells. After many years in a drawer electrons can escape too.\n\n**And hard disks?** They store in magnets: if a tiny spot points up, it is a 1, if down, a 0. A read head floats a few millionths of a millimetre above it. That is cheap but slow, because something has to move.\n\n**Why not take only the best kind?** Because there is none. Fast is expensive and small, large is slow. The trick is the mixture: what is needed right now lies close to the processor, the rest further away. As with you: the open exercise book is on the desk, the others on the shelf, the old ones in the cellar.\n\n**What happens when you delete something?** Usually very little. The computer crosses out the entry in the table of contents. The data themselves remain until something new is written over them. That is why deleted photos can sometimes be rescued, and why you should reset an old phone properly before selling it.\n\n**How much fits in?** A phone with 128 gigabytes has around a trillion bits. If you put down a grain of rice for each, that would be about 25,000 tonnes of rice, around a thousand full lorries.'
  },
  formula: {
    intro: { de: 'Die beiden Gatter des Flipflops:', zh: '触发器的两个门：', en: 'The two gates of the flip-flop:' },
    eq: { de: 'Q = NOR(Löschen, P),  P = NOR(Setzen, Q)', zh: 'Q = NOR(清0, P)，P = NOR(置1, Q)', en: 'Q = NOR(reset, P),  P = NOR(set, Q)' },
    read: {
      de: 'Jeder Ausgang hängt vom anderen ab. Q ist die Lampe, P ist immer das Gegenteil davon.',
      zh: '每个输出都取决于另一个。Q 是灯，P 总是它的反面。',
      en: 'Each output depends on the other. Q is the lamp, P is always its opposite.'
    },
    symbols: [
      ['Q', { de: 'das gespeicherte Bit', zh: '存储的比特', en: 'the stored bit' }],
      ['P', { de: 'Ausgang des anderen Gatters', zh: '另一个门的输出', en: 'output of the other gate' }],
      ['NOR', { de: '1 nur dann, wenn beide Eingänge 0 sind', zh: '只有两个输入都是 0 时才是 1', en: '1 only if both inputs are 0' }]
    ],
    example: {
      de: 'Gespeichert ist Q = 0, also P = 1. Jetzt kommt Setzen = 1, Löschen = 0.\n\n1. Oberes Gatter: P = NOR(1, 0) = 0\n\n2. Unteres Gatter: Q = NOR(0, 0) = 1. Die Lampe geht an.\n\n3. Oberes Gatter noch einmal: P = NOR(1, 1) = 0. Nichts ändert sich mehr.\n\n4. Setzen geht zurück auf 0: P = NOR(0, 1) = 0 und Q = NOR(0, 0) = 1. Die Lampe bleibt an.',
      zh: '存储的是 Q = 0，所以 P = 1。现在置1 = 1，清0 = 0。\n\n1. 上面的门：P = NOR(1, 0) = 0\n\n2. 下面的门：Q = NOR(0, 0) = 1，灯亮。\n\n3. 再看上面的门：P = NOR(1, 1) = 0，不再变化。\n\n4. 置1 回到 0：P = NOR(0, 1) = 0，Q = NOR(0, 0) = 1，灯继续亮着。',
      en: 'Stored is Q = 0, so P = 1. Now set = 1, reset = 0 arrives.\n\n1. Upper gate: P = NOR(1, 0) = 0\n\n2. Lower gate: Q = NOR(0, 0) = 1. The lamp goes on.\n\n3. Upper gate once more: P = NOR(1, 1) = 0. Nothing changes any more.\n\n4. Set goes back to 0: P = NOR(0, 1) = 0 and Q = NOR(0, 0) = 1. The lamp stays on.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Speicher ist Speicher.“', zh: '“存储器都一样。”', en: '"Memory is memory."' },
      fix: {
        de: 'Arbeitsspeicher (zum Beispiel 8 GB) und Datenspeicher (zum Beispiel 128 GB) sind zwei verschiedene Dinge. Der eine vergisst beim Ausschalten, der andere nicht.',
        zh: '内存（例如 8 GB）和存储空间（例如 128 GB）是两回事。前者关机就忘，后者不会。',
        en: 'Working memory (for example 8 GB) and storage (for example 128 GB) are two different things. The one forgets when switched off, the other does not.'
      }
    },
    {
      claim: { de: '„Gelöscht ist weg.“', zh: '“删除了就没了。”', en: '"Deleted is gone."' },
      fix: {
        de: 'Oft wird nur der Platz freigegeben. Und im Internet hat vielleicht längst jemand eine Kopie.',
        zh: '往往只是把空间标记为可用。而在网上，也许早就有人存了副本。',
        en: 'Often the space is only released. And on the internet someone may long since have a copy.'
      }
    },
    {
      claim: { de: '„Ein voller Speicher macht das Handy schwerer.“', zh: '“存满了手机会变重。”', en: '"A full memory makes the phone heavier."' },
      fix: {
        de: 'Es werden nur Elektronen verschoben. Der Unterschied ist weit kleiner, als irgendeine Waage messen kann.',
        zh: '只是移动了电子。差别远远小于任何秤能测出的程度。',
        en: 'Only electrons are moved around. The difference is far smaller than any scales can measure.'
      }
    },
    {
      claim: { de: '„In der Cloud liegen Daten in der Luft.“', zh: '“云端的数据飘在空中。”', en: '"In the cloud data are in the air."' },
      fix: {
        de: 'Sie liegen auf Festplatten und Chips in großen Hallen, die viel Strom und Kühlung brauchen.',
        zh: '它们存在大型机房的硬盘和芯片里，需要大量电力和冷却。',
        en: 'They lie on hard disks and chips in large halls that need a lot of electricity and cooling.'
      }
    }
  ],
  life: {
    de: '**Kugelschreiber.** Einmal drücken: Mine draußen. Noch einmal: Mine drin. Er merkt sich ein Bit, ganz ohne Strom.\n\n**Die 3-2-1-Regel.** Von wichtigen Dingen hebt man **3** Kopien auf, auf **2** verschiedenen Arten von Speicher, **1** davon an einem anderen Ort.\n\n**Neustart hilft.** „Schon mal aus- und wieder eingeschaltet?“ Das leert den Arbeitsspeicher, und verklemmte Programme beginnen von vorn.\n\n**Alte Schätze.** Eine Tontafel ist nach 4000 Jahren noch lesbar, eine Diskette oft nach 30 nicht mehr. Druck deine liebsten Fotos aus!',
    zh: '**圆珠笔。** 按一下，笔芯出来；再按一下，缩回去。它不用电就记住了一个比特。\n\n**3-2-1 规则。** 重要的东西保存 **3** 份，用 **2** 种不同的存储介质，其中 **1** 份放在别的地方。\n\n**重启有用。** “关机再开机试过了吗？”这样会清空内存，卡住的程序重新开始。\n\n**古老的宝藏。** 泥板过了 4000 年还能读，软盘往往 30 年就读不出了。把最喜欢的照片打印出来吧！',
    en: '**Ballpoint pen.** Press once: the tip is out. Once more: the tip is in. It remembers one bit, entirely without power.\n\n**The 3-2-1 rule.** Of important things you keep **3** copies, on **2** different kinds of storage, **1** of them in another place.\n\n**Restarting helps.** "Have you tried switching it off and on again?" That empties the working memory, and jammed programs start afresh.\n\n**Old treasures.** A clay tablet is still readable after 4000 years, a floppy disk often not after 30. Print out your favourite photos!'
  },
  quiz: [
    {
      q: {
        de: 'Bei einem Flipflop ist Setzen = 0 und Löschen = 0. Welchen Wert hat das gespeicherte Bit?',
        zh: '触发器的置1 = 0，清0 = 0。存储的比特是多少？',
        en: 'In a flip-flop set = 0 and reset = 0. What is the value of the stored bit?'
      },
      options: [
        { de: 'den, den es vorher hatte', zh: '和之前一样', en: 'the one it had before' },
        { de: 'immer 0', zh: '总是 0', en: 'always 0' },
        { de: 'immer 1', zh: '总是 1', en: 'always 1' }
      ],
      answer: 0,
      explain: { de: 'Genau das ist die Aufgabe eines Speichers.', zh: '这正是存储器的作用。', en: 'That is precisely the job of a memory.' }
    },
    {
      q: {
        de: 'Warum liest ein Computer seinen Arbeitsspeicher ständig neu aus, auch wenn er nichts zu tun hat?',
        zh: '计算机没有事做时，为什么也要不断重读内存？',
        en: 'Why does a computer keep reading out its working memory even when it has nothing to do?'
      },
      options: [
        { de: 'um Viren zu suchen', zh: '为了找病毒', en: 'to look for viruses' },
        { de: 'weil die winzigen Kondensatoren sich sonst entladen', zh: '因为否则微小的电容会漏光电', en: 'because the tiny capacitors would otherwise discharge' },
        { de: 'damit die Uhr richtig geht', zh: '为了让时钟走准', en: 'so that the clock is right' }
      ],
      answer: 1,
      explain: { de: 'Beim Lesen werden sie gleich wieder aufgeladen.', zh: '读的时候顺便重新充电。', en: 'As they are read they are recharged straight away.' }
    },
    {
      q: {
        de: 'Du willst Fotos 10 Jahre lang behalten. Welcher Speicher ist dafür **ungeeignet**?',
        zh: '你想把照片保存 10 年。哪种存储器**不合适**？',
        en: 'You want to keep photos for 10 years. Which memory is **unsuitable** for this?'
      },
      options: [
        { de: 'eine externe Festplatte', zh: '移动硬盘', en: 'an external hard disk' },
        { de: 'zwei Kopien an verschiedenen Orten', zh: '放在不同地方的两份副本', en: 'two copies in different places' },
        { de: 'der Arbeitsspeicher', zh: '内存', en: 'the working memory' }
      ],
      answer: 2,
      explain: { de: 'Er ist nach dem Ausschalten leer.', zh: '关机后它就空了。', en: 'It is empty after switching off.' }
    }
  ],
  ledger: [
    { v: 1.024, calc: () => 128e9 * 8 / 1e12, note: 'trillion bits' },
    { v: 25600, calc: () => 1.024e12 * 25e-3 / 1e6, note: 'tonnes at 25 mg per grain, text: 25 000' },
    { v: 15.6, calc: () => 1 / 0.064, note: 'refresh per second, text: 15' }
  ]
});
