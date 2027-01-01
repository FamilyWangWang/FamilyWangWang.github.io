/* IN-B10 · Wissen: Zwei Ordnungen, die überall stecken */
Lab.deep({
  id: 'IN-B10',
  lead: {
    de: 'Ein Stapel gibt zuletzt Abgelegtes zuerst zurück, eine Schlange zuerst Gekommenes. Aus diesen zwei einfachen Regeln entstehen Rückgängig-Knöpfe, Klammerprüfer und Warteräume.',
    zh: '栈先还回最后放的，队列先接待最先来的。就靠这两条简单规则，做成了撤销按钮、括号检查和等候室。',
    en: 'A stack returns first what was put down last, a queue what came first. From these two simple rules undo buttons, bracket checkers and waiting rooms arise.'
  },
  seen: {
    de: 'Hinein kamen A, B, C, D.\n\n<table><tr><th></th><th>heraus</th></tr><tr><td>Stapel</td><td>D, C, B, A</td></tr><tr><td>Schlange</td><td>A, B, C, D</td></tr></table>\n\nIm Browser lagen nach zweimal „Zurück“ das Meer und die Wale auf dem Vor-Stapel. Mit der neuen Seite Haie wurde er geleert. Beim Klammerprüfen war ( [ ] ) ( ) richtig. ( [ ) scheiterte beim dritten Zeichen, und bei ( ( ) [ ] blieb am Ende eine Klammer übrig.',
    zh: '放入的顺序是 A、B、C、D。\n\n<table><tr><th></th><th>取出</th></tr><tr><td>栈</td><td>D、C、B、A</td></tr><tr><td>队列</td><td>A、B、C、D</td></tr></table>\n\n在浏览器里点两次“后退”后，前进栈里有海洋和鲸鱼。打开新页面“鲨鱼”后，它被清空。检查括号时，( [ ] ) ( ) 正确；( [ ) 在第三个字符就失败；( ( ) [ ] 读完后还剩一个括号。',
    en: 'In went A, B, C, D.\n\n<table><tr><th></th><th>out</th></tr><tr><td>stack</td><td>D, C, B, A</td></tr><tr><td>queue</td><td>A, B, C, D</td></tr></table>\n\nIn the browser, after clicking “back” twice, the ocean and the whales lay on the forward stack. With the new page sharks it was emptied. When checking brackets, ( [ ] ) ( ) was correct. ( [ ) failed at the third sign, and with ( ( ) [ ] one bracket was left at the end.'
  },
  why: {
    de: '**Warum dreht der Stapel die Reihenfolge um?** An das unterste Teil kommst du erst, wenn alle darüber weg sind. Also muss das Letzte zuerst gehen. Legst du alles auf einen zweiten Stapel um, wird noch einmal umgedreht, und die alte Reihenfolge ist wieder da.\n\n**Warum erlaubt man sich so strenge Regeln?** Man könnte ja auch mitten hineingreifen. Der Vorteil der Strenge: Das Programm muss nicht suchen. Es kennt immer genau eine Stelle, an der etwas geschieht. Auflegen und Abheben dauern gleich lang, egal ob drei oder drei Millionen Teile darin liegen.\n\n**Warum braucht „Rückgängig“ einen Stapel?** Rückgängig machen soll man zuerst das, was man **zuletzt** getan hat. Sonst könnte man ein Wort löschen wollen, das es noch gar nicht gibt. Jede Aktion kommt auf den Stapel, der Knopf hebt die oberste ab und macht sie ungeschehen.\n\n**Warum verschwindet das „Vor“, wenn man etwas Neues tut?** Der Vor-Stapel enthält einen Weg, den es einmal gab. Biegst du ab, passt er nicht mehr zu deinem Weg. Manche Programme heben solche Abzweigungen auf, dann wird aus dem Stapel aber ein ganzer **Baum**.\n\n**Warum genügt Zählen beim Klammerprüfen nicht?** In ( [ ) ] kommen von jeder Sorte gleich viele vor, und doch ist es falsch: Die runde Klammer wird geschlossen, während die eckige noch offen ist. Bei ineinander liegenden Dingen muss immer das **innerste** zuerst fertig werden. Das ist genau das zuletzt Geöffnete.\n\n**Wie ruft ein Programm Hilfe?** Ein Programmteil kann einen anderen aufrufen und der wieder einen. Ist der letzte fertig, geht es beim vorletzten weiter. Auch diese Merkzettel liegen auf einem Stapel. Ruft sich ein Programmteil endlos selbst auf, läuft der Stapel voll. Programmierer nennen das **Stapelüberlauf**.\n\n**Wo ist die Schlange besser?** Überall, wo es gerecht zugehen soll. Druckaufträge, Anrufe im Callcenter oder Videos in der Warteliste kommen in der Reihenfolge ihrer Ankunft dran. Auf einem Stapel müsste der erste Kunde warten, bis niemand Neues mehr kommt.\n\n**Gibt es auch Mischformen?** Ja. In der Notaufnahme kommt der schwerste Fall zuerst dran, nicht der erste. So eine Ordnung heißt **Vorrangschlange**. Und wenn eine Schlange in einem Ring aus festen Plätzen wandert, muss niemand aufrücken: Man merkt sich nur, wo vorn und wo hinten ist.',
    zh: '**栈为什么会颠倒顺序？** 要拿到最底下的，必须先拿走上面所有的。所以最后放的最先走。如果再全部转到另一个栈上，又颠倒一次，就恢复了原来的顺序。\n\n**为什么要定这么严格的规则？** 明明可以从中间抽。严格的好处是：程序不用寻找，它始终只在一个固定的位置操作。放入和取出所花的时间都一样，不管里面有三件还是三百万件。\n\n**“撤销”为什么需要栈？** 首先该撤销的是**最后**做的事，否则可能要去删一个还不存在的词。每个操作都放到栈上，按一下按钮就取下最上面的一个并还原。\n\n**做了新的事，“前进”为什么会消失？** 前进栈里是一条曾经有过的路。一旦拐弯，它就与你的路对不上了。有些程序会保留这些岔路，那时栈就变成了一棵完整的**树**。\n\n**检查括号时，只数个数为什么不够？** ( [ ) ] 里每种左右括号一样多，却是错的：方括号还开着，圆括号就关上了。层层嵌套的东西，总要**最里面的**先完成，那正是最后打开的。\n\n**程序怎样请别的部分帮忙？** 一个程序段可以调用另一个，后者又可以再调用别的。最后那个做完，就回到倒数第二个继续。这些“便条”也放在栈上。如果一个程序段无休止地调用自己，栈就满了，程序员称之为**栈溢出**。\n\n**队列在哪里更合适？** 凡是要讲公平的地方：打印任务、客服电话、待播的视频，都按到达的先后处理。如果用栈，第一位顾客要等到再没有新人来才轮到。\n\n**有混合的形式吗？** 有。在急诊室，先看最严重的病人，而不是最先来的。这种排列叫**优先队列**。如果让队列在一圈固定的座位上移动，谁也不必往前挪：只要记住队首和队尾在哪里。',
    en: '**Why does the stack reverse the order?** You only get to the lowest item when all those above are gone. So the last one must go first. If you move everything to a second stack, it is reversed once more, and the old order is back.\n\n**Why allow yourself such strict rules?** You could also reach into the middle. The advantage of strictness: the program does not have to search. It always knows exactly one place where something happens. Putting on and taking off take equally long, whether three or three million items lie there.\n\n**Why does “undo” need a stack?** You should first undo what you did **last**. Otherwise you might want to delete a word that does not exist yet. Every action goes onto the stack, the button takes the top one off and reverses it.\n\n**Why does “forward” disappear when you do something new?** The forward stack contains a path that once existed. If you turn off, it no longer fits your path. Some programs keep such branches, but then the stack becomes a whole **tree**.\n\n**Why is counting not enough when checking brackets?** In ( [ ) ] there are equally many of each kind, and yet it is wrong: the round bracket is closed while the square one is still open. With things nested in each other the **innermost** must always be finished first. That is exactly the one opened last.\n\n**How does a program call for help?** One part of a program can call another, and that one yet another. When the last is finished, work goes on at the last but one. These notes also lie on a stack. If a part calls itself endlessly, the stack fills up. Programmers call this a **stack overflow**.\n\n**Where is the queue better?** Wherever things are meant to be fair. Print jobs, calls in a call centre or videos in a waiting list are served in the order of their arrival. On a stack the first customer would have to wait until nobody new comes any more.\n\n**Are there also mixed forms?** Yes. In casualty the most serious case is treated first, not the first to arrive. Such an order is called a **priority queue**. And if a queue moves around a ring of fixed places, nobody has to move up: you only remember where front and back are.'
  },
  formula: {
    intro: { de: 'So prüft der Rechner Klammern:', zh: '计算机这样检查括号：', en: 'This is how the computer checks brackets:' },
    eq: {
      de: 'öffnet: auflegen · schließt: oberste muss passen · Ende: Stapel leer',
      zh: '左括号：放上 · 右括号：须与栈顶配对 · 结束：栈为空',
      en: 'opens: put on · closes: top one must match · end: stack empty'
    },
    read: {
      de: 'Sind alle drei Bedingungen erfüllt, ist der Ausdruck richtig geklammert.',
      zh: '三个条件都满足，括号就正确。',
      en: 'If all three conditions are met, the expression is bracketed correctly.'
    },
    symbols: [
      [{ de: 'auflegen', zh: '放上', en: 'put on' }, { de: 'englisch push', zh: '英语叫 push', en: 'push' }],
      [{ de: 'abheben', zh: '取下', en: 'take off' }, { de: 'englisch pop', zh: '英语叫 pop', en: 'pop' }]
    ],
    example: {
      de: '( [ ] ): auflegen (, auflegen [, ] passt zu [, ) passt zu (, Stapel leer: richtig.',
      zh: '( [ ] )：放上 (，放上 [，] 配 [，) 配 (，栈空：正确。',
      en: '( [ ] ): put on (, put on [, ] matches [, ) matches (, stack empty: correct.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Stapel und Schlange unterscheiden sich nur im Namen.“', zh: '“栈和队列只是名字不同。”', en: '“Stack and queue differ only in name.”' },
      fix: {
        de: 'Sie geben dieselben Dinge in entgegengesetzter Reihenfolge zurück, wenn erst alles hinein- und dann alles herausgeht.',
        zh: '如果先全部放入再全部取出，两者返回的顺序正好相反。',
        en: 'They return the same things in opposite order if everything goes in first and then everything comes out.'
      }
    },
    {
      claim: { de: '„Ein Stapel ist ungerecht, also schlecht.“', zh: '“栈不公平，所以不好。”', en: '“A stack is unfair, so it is bad.”' },
      fix: {
        de: 'Für Warteschlangen stimmt das. Beim Rückgängigmachen ist das Zuletzt-zuerst genau richtig.',
        zh: '用来排队确实不好。但用来撤销，后进先出正合适。',
        en: 'For waiting lines that is true. For undoing, last-in-first-out is exactly right.'
      }
    },
    {
      claim: { de: '„Gleich viele öffnende und schließende Klammern heißt richtig.“', zh: '“左右括号一样多就是正确。”', en: '“Equally many opening and closing brackets means correct.”' },
      fix: { de: ') ( hat auch von jeder Sorte eine und ist trotzdem falsch.', zh: ') ( 也是各一个，却是错的。', en: ') ( also has one of each and is still wrong.' }
    }
  ],
  life: {
    de: '**Geschirrschrank:** Oben liegen immer dieselben Teller, die unteren werden fast nie benutzt. So wirkt ein Stapel.\n\n**Supermarktregal:** Mitarbeiter räumen neue Milch nach hinten ein, damit die ältere zuerst verkauft wird. Das ist eine Schlange.\n\n**Rangiergleis:** Auf ein Gleis ohne Ausgang fährt der erste Wagen ganz nach hinten und kommt als letzter wieder heraus.\n\n**Zum Ausprobieren:** Schreibe (3 + [2 · (1 + 4)]) auf und prüfe die Klammern mit Münzen als Stapel. Wie hoch wird er höchstens?',
    zh: '**碗柜：** 用的总是上面那几个盘子，下面的几乎不动。这就是栈的效果。\n\n**超市货架：** 店员把新牛奶放到后面，让旧的先卖掉。这是队列。\n\n**尽头铁轨：** 在没有出口的轨道上，第一节车厢开到最里面，出来时却是最后一节。\n\n**动手试试：** 写下 (3 + [2 × (1 + 4)])，用硬币当栈来检查括号。栈最高有几层？',
    en: '**Crockery cupboard:** the same plates always lie on top, the lower ones are almost never used. This is the effect of a stack.\n\n**Supermarket shelf:** staff put new milk in at the back so that the older one is sold first. That is a queue.\n\n**Shunting track:** on a track without an exit the first wagon goes right to the back and comes out last.\n\n**Try it out:** write down (3 + [2 · (1 + 4)]) and check the brackets with coins as a stack. How high does it get at most?'
  },
  quiz: [
    {
      q: {
        de: 'Auf einen leeren Stapel: A auflegen, B auflegen, abheben, C auflegen, D auflegen, abheben, abheben. Was liegt noch da?',
        zh: '空栈：放 A，放 B，取一个，放 C，放 D，取一个，再取一个。还剩什么？',
        en: 'On an empty stack: put on A, put on B, take off, put on C, put on D, take off, take off. What is left?'
      },
      options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'C', zh: 'C', en: 'C' }, { de: 'nichts', zh: '什么也没有', en: 'nothing' }],
      answer: 0,
      explain: { de: 'Abgehoben wurden B, D und C.', zh: '取走的是 B、D、C。', en: 'B, D and C were taken off.' }
    },
    {
      q: {
        de: 'Dieselben Befehle mit einer Schlange statt eines Stapels. Wer bleibt übrig?',
        zh: '同样的操作换成队列，剩下谁？',
        en: 'The same commands with a queue instead of a stack. Who is left?'
      },
      options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'D', zh: 'D', en: 'D' }],
      answer: 2,
      explain: { de: 'Zuerst gehen A, dann B, dann C.', zh: '先走 A，再走 B，再走 C。', en: 'First A goes, then B, then C.' }
    },
    {
      q: {
        de: 'Du schreibst ein Wort, machst es fett, machst es rot. Dann drückst du zweimal „Rückgängig“. Was siehst du?',
        zh: '你写了一个词，加粗，再变红。然后按两次“撤销”。你看到什么？',
        en: 'You write a word, make it bold, make it red. Then you press “undo” twice. What do you see?'
      },
      options: [
        { de: 'nichts mehr', zh: '什么都没了', en: 'nothing any more' },
        { de: 'das Wort, normal und schwarz', zh: '普通的黑色的词', en: 'the word, normal and black' },
        { de: 'das Wort, fett und schwarz', zh: '加粗的黑色的词', en: 'the word, bold and black' }
      ],
      answer: 1,
      explain: { de: 'Erst verschwindet das Rot, dann das Fett.', zh: '先去掉红色，再去掉加粗。', en: 'First the red disappears, then the bold.' }
    }
  ],
  ledger: [{ v: 4, calc: () => 'ABCD'.length, note: '' }, { v: 3, calc: () => '([)'.length, note: '' }]
});
