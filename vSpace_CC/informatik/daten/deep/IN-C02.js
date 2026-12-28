/* IN-C02 · Wissen: Rekursion */
Lab.deep({
  id: 'IN-C02',
  lead: {
    de: 'Rekursion heißt: Ein Verfahren löst eine Aufgabe, indem es sich selbst für eine kleinere aufruft. Das macht Programme erstaunlich kurz. Ob sie auch schnell sind, ist eine andere Frage.',
    zh: '递归就是：一个方法通过调用自己去解决更小的问题，来解决原来的问题。这让程序短得惊人。至于快不快，那是另一回事。',
    en: 'Recursion means: a method solves a task by calling itself for a smaller one. This makes programs astonishingly short. Whether they are also fast is another question.'
  },
  seen: {
    de: 'So viele Züge brauchen die Türme mindestens:\n\n<table><tr><th>Scheiben</th><th>Züge</th><th>bei 1 Zug pro Sekunde</th></tr><tr><td>3</td><td>7</td><td>7 Sekunden</td></tr><tr><td>4</td><td>15</td><td>15 Sekunden</td></tr><tr><td>10</td><td>1023</td><td>17 Minuten</td></tr><tr><td>20</td><td>1 048 575</td><td>12 Tage</td></tr><tr><td>64</td><td>über 18 Trillionen</td><td>585 Milliarden Jahre</td></tr></table>',
    zh: '移动塔至少需要的步数：\n\n<table><tr><th>圆盘</th><th>步数</th><th>每秒 1 步</th></tr><tr><td>3</td><td>7</td><td>7 秒</td></tr><tr><td>4</td><td>15</td><td>15 秒</td></tr><tr><td>10</td><td>1023</td><td>17 分钟</td></tr><tr><td>20</td><td>1 048 575</td><td>12 天</td></tr><tr><td>64</td><td>1800 亿亿多</td><td>5850 亿年</td></tr></table>',
    en: 'This is how many moves the towers need at least:\n\n<table><tr><th>discs</th><th>moves</th><th>at 1 move per second</th></tr><tr><td>3</td><td>7</td><td>7 seconds</td></tr><tr><td>4</td><td>15</td><td>15 seconds</td></tr><tr><td>10</td><td>1023</td><td>17 minutes</td></tr><tr><td>20</td><td>1,048,575</td><td>12 days</td></tr><tr><td>64</td><td>over 18 billion billion</td><td>585 billion years</td></tr></table>'
  },
  why: {
    de: '**Warum geht es nicht mit weniger Zügen?** Irgendwann muss die größte Scheibe von A weg. Dafür muss sie frei liegen, und ein anderer Stab muss leer sein. Also stehen in diesem Augenblick alle anderen Scheiben zusammen auf dem dritten Stab. Erst der kleine Turm, dann die große Scheibe, dann noch einmal der kleine Turm: Daran führt kein Weg vorbei.\n\n**Muss ich mir dafür alle Züge merken?** Nein, und das ist das Schöne an der [[rekursion|Rekursion]]. Du musst nur wissen, wie man von „drei“ auf „vier“ kommt. Dass „drei“ klappt, darauf darfst du dich verlassen, denn es beruht auf „zwei“, das auf „eins“ und das auf „null“.\n\n**Kennt man das aus der Mathematik?** Ja. Fallen Dominosteine so, dass jeder den nächsten umwirft, und stößt du den ersten an, dann fallen alle. Beweise nach diesem Muster heißen **vollständige Induktion**. Rekursion ist dieselbe Idee, nur zum Rechnen statt zum Beweisen.\n\n**Was macht der Computer, während er wartet?** Ruft sich ein Programm selbst auf, legt er einen Zettel ab: Hier war ich, hier geht es weiter. Darauf kommt der nächste Zettel und so weiter. Dieser Stapel heißt **Stack**. Ist die kleinste Aufgabe gelöst, nimmt er die Zettel von oben wieder weg.\n\n**Was, wenn man das Ende vergisst?** Dann wächst der Zettelstapel, bis kein Platz mehr ist. Das Programm bricht mit der Meldung **Stack Overflow** ab. Nach diesem Fehler ist sogar eine berühmte Hilfeseite für Programmierer benannt.\n\n**Wo steckt Rekursion noch?** Im Mergesort: Sortiere die linke Hälfte, sortiere die rechte Hälfte, mische. Und die Hälften? Genauso. Auch Ordner auf dem Computer sind rekursiv: In einem Ordner liegen Dateien und wieder Ordner.\n\n**Gibt es sie in der Natur?** Ein Ast sieht aus wie ein kleiner Baum, ein Zweig wie ein kleiner Ast. Farnblätter, Blutgefäße und Blumenkohl sind ähnlich gebaut. Im Computer zeichnet ein Programm mit wenigen Zeilen einen ganzen Baum: Zeichne einen Strich, dann an seinem Ende zwei kleinere Bäume.\n\n**Ist Rekursion immer eine gute Idee?** Nicht immer. Manche Aufgaben zerfallen dabei in Teile, die wieder und wieder dieselben sind. Berechnet man die Fibonacci-Zahlen 1, 1, 2, 3, 5, 8 ganz naiv, rechnet der Computer schon für die vierzigste über hundert Millionen Mal. Merkt er sich die Zwischenergebnisse, sind es 40 Schritte.\n\n**Warum ist Verdoppeln so gefährlich?** Wächst die Arbeit bei jedem Schritt auf das Doppelte, hilft auch ein schnellerer Computer kaum. Ein tausendmal schnellerer schafft bei den Türmen in derselben Zeit nur 10 Scheiben mehr. Verfahren mit solchem Wachstum nennt man **exponentiell**.\n\n**Ist das auch einmal nützlich?** Oh ja. Genau darauf beruht die Sicherheit von Passwörtern und Schlüsseln: Jedes zusätzliche Bit verdoppelt die Arbeit des Angreifers.\n\n**Woher kommt das Rätsel?** Der französische Mathematiker Édouard Lucas brachte es 1883 als Spielzeug heraus. Die Legende mit den Mönchen und den 64 goldenen Scheiben gehörte zur Werbung. Mit der Stadt Hanoi hat das Spiel nichts zu tun, der Name klang nur geheimnisvoll. Auch der angebliche Erfinder, ein Professor „Claus“, war nur sein verdrehter Name: Aus Lucas wird mit vertauschten Buchstaben Claus.',
    zh: '**为什么步数不能更少？** 最大的圆盘总有一刻要离开 A。为此它上面必须是空的，还要有一根空柱子。所以在那一刻，其他所有圆盘都在第三根柱子上。先移小塔，再移大盘，再移一次小塔：没有别的办法。\n\n**我得记住所有步骤吗？** 不用，这正是[[rekursion|递归]]的美妙之处。你只要知道怎样从“三”到“四”。“三”一定行得通，你尽管放心，因为它建立在“二”上，“二”建立在“一”上，“一”建立在“零”上。\n\n**数学里见过这种想法吗？** 见过。多米诺骨牌如果每一块都能推倒下一块，而你又推倒了第一块，那么全部都会倒。按这种方式进行的证明叫**数学归纳法**。递归是同一个思想，只是用来计算，而不是用来证明。\n\n**等待时计算机在做什么？** 程序调用自己时，计算机放下一张便条：我做到这里，回来从这里继续。上面再放下一张，如此等等。这一叠便条叫**栈**。最小的问题解决以后，再从上面一张张拿走。\n\n**忘了写结束条件会怎样？** 便条越堆越高，直到没有地方。程序中止，报错 **Stack Overflow（栈溢出）**。一个著名的程序员互助网站就以这个错误命名。\n\n**哪里还有递归？** 归并排序：把左半边排好，把右半边排好，再合并。那两半怎么排？同样的方法。电脑里的文件夹也是递归的：文件夹里有文件，还有文件夹。\n\n**自然界里有吗？** 大树枝像一棵小树，小树枝又像一根小的大树枝。蕨类的叶子、血管和花椰菜的结构也类似。计算机用几行程序就能画出整棵树：画一条线，再在末端画两棵更小的树。\n\n**递归总是好主意吗？** 不一定。有些问题拆开后，同样的部分会反复出现。如果老老实实按定义计算斐波那契数 1、1、2、3、5、8……，仅第四十个就要计算一亿多次。如果记住中间结果，只要 40 步。\n\n**翻倍为什么这么可怕？** 如果每一步工作量都翻倍，更快的计算机也帮不上多少忙。快一千倍的计算机，在同样的时间里只能多对付 10 个圆盘。这种增长叫**指数增长**。\n\n**它也有用处吗？** 当然。密码和密钥的安全正是靠它：每多一个比特，攻击者的工作就翻倍。\n\n**这个谜题从哪里来？** 法国数学家爱德华·卢卡斯在 1883 年把它当玩具推出。僧人和 64 个金盘的传说是广告的一部分。游戏和河内这座城市没有关系，只是名字听起来很神秘。所谓的发明者“克劳斯教授”（Claus）也只是他自己名字的变位：把 Lucas 的字母换个顺序就是 Claus。',
    en: '**Why does it not work with fewer moves?** At some point the largest disc has to leave A. For this it must lie free, and another peg must be empty. So at this moment all the other discs stand together on the third peg. First the small tower, then the large disc, then the small tower once more: there is no way round it.\n\n**Do I have to remember all the moves?** No, and that is the beauty of [[rekursion|recursion]]. You only need to know how to get from "three" to "four". You may rely on "three" working, because it rests on "two", that on "one" and that on "zero".\n\n**Is this known from mathematics?** Yes. If dominoes stand so that each knocks over the next, and you push the first, then all of them fall. Proofs following this pattern are called **mathematical induction**. Recursion is the same idea, only for calculating instead of proving.\n\n**What does the computer do while it waits?** If a program calls itself, the computer puts down a note: I was here, this is where to go on. On top comes the next note and so on. This pile is called the **stack**. When the smallest task is solved, it takes the notes away again from the top.\n\n**What if you forget the ending?** Then the pile of notes grows until there is no more room. The program breaks off with the message **stack overflow**. A famous help site for programmers is even named after this error.\n\n**Where else is recursion found?** In merge sort: sort the left half, sort the right half, merge. And the halves? In the same way. Folders on a computer are recursive too: in a folder there are files and folders again.\n\n**Does it exist in nature?** A branch looks like a small tree, a twig like a small branch. Fern leaves, blood vessels and cauliflowers are built in a similar way. In the computer a program of a few lines draws a whole tree: draw a line, then two smaller trees at its end.\n\n**Is recursion always a good idea?** Not always. Some tasks fall apart into pieces that are the same again and again. If you calculate the Fibonacci numbers 1, 1, 2, 3, 5, 8 quite naively, the computer calculates more than a hundred million times for the fortieth alone. If it remembers the intermediate results, it takes 40 steps.\n\n**Why is doubling so dangerous?** If the work doubles with every step, even a faster computer hardly helps. One a thousand times faster manages only 10 more discs of the towers in the same time. Methods that grow like this are called **exponential**.\n\n**Is that ever useful?** Oh yes. The security of passwords and keys rests on exactly this: each additional bit doubles the attacker’s work.\n\n**Where does the puzzle come from?** The French mathematician Édouard Lucas brought it out as a toy in 1883. The legend of the monks and the 64 golden discs was part of the advertising. The game has nothing to do with the city of Hanoi, the name simply sounded mysterious. Even the supposed inventor, a Professor "Claus", was only his own name scrambled: swap the letters of Lucas and you get Claus.'
  },
  formula: {
    intro: { de: 'Die kleinste Zahl der Züge für n Scheiben:', zh: 'n 个圆盘的最少步数：', en: 'The smallest number of moves for n discs:' },
    eq: 'Z(n) = 2 · Z(n − 1) + 1 = 2ⁿ − 1',
    read: {
      de: 'Zweimal so viele Züge wie für eine Scheibe weniger, und einen für die größte. Direkt ausgerechnet: 2 hoch n, minus 1.',
      zh: '是少一个圆盘时步数的两倍，再加移动最大盘的一步。直接计算：2 的 n 次方减 1。',
      en: 'Twice as many moves as for one disc fewer, plus one for the largest. Worked out directly: 2 to the power n, minus 1.'
    },
    symbols: [
      ['n', { de: 'Zahl der Scheiben', zh: '圆盘数', en: 'number of discs' }],
      ['Z(n)', { de: 'kleinste Zahl der Züge', zh: '最少步数', en: 'smallest number of moves' }],
      [{ de: 'Z(0) = 0', zh: 'Z(0) = 0', en: 'Z(0) = 0' }, { de: 'das Ende: ohne Scheiben kein Zug', zh: '结束条件：没有圆盘就不用移动', en: 'the ending: without discs no move' }]
    ],
    example: {
      de: 'Wie lange brauchst du für 7 Scheiben, wenn ein Zug 2 Sekunden dauert?\n\n1. Mit der Regel „doppelt plus eins“: 1, 3, 7, 15, 31, 63, 127\n\n2. Direkt: 2⁷ − 1 = 128 − 1 = 127. Stimmt überein.\n\n3. Zeit: 127 · 2 = 254 Sekunden, etwas über 4 Minuten\n\nFür 14 Scheiben dauert es nicht doppelt so lange, sondern 2¹⁴ − 1 = 16 383 Züge, also rund 9 Stunden.',
      zh: '7 个圆盘，每步 2 秒，需要多久？\n\n1. 用“加倍再加一”的规则：1、3、7、15、31、63、127\n\n2. 直接算：2⁷ − 1 = 128 − 1 = 127，结果一致。\n\n3. 时间：127 · 2 = 254 秒，4 分钟多一点\n\n14 个圆盘不是两倍时间，而是 2¹⁴ − 1 = 16 383 步，大约 9 小时。',
      en: 'How long do you need for 7 discs if one move takes 2 seconds?\n\n1. With the rule "double plus one": 1, 3, 7, 15, 31, 63, 127\n\n2. Directly: 2⁷ − 1 = 128 − 1 = 127. The same.\n\n3. Time: 127 · 2 = 254 seconds, a little over 4 minutes\n\nFor 14 discs it does not take twice as long but 2¹⁴ − 1 = 16,383 moves, that is around 9 hours.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das ist ein Zirkelschluss: Etwas wird mit sich selbst erklärt.“', zh: '“这是循环论证：用自己解释自己。”', en: '"That is circular: something is explained by itself."' },
      fix: {
        de: 'Nein, die Aufgabe wird bei jedem Schritt kleiner. Irgendwann ist sie so klein, dass die Antwort klar ist.',
        zh: '不是。每一步问题都变小，最后小到答案一目了然。',
        en: 'No, the task gets smaller with every step. At some point it is so small that the answer is clear.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Scheiben, doppelt so viele Züge.“', zh: '“圆盘加倍，步数也加倍。”', en: '"Twice as many discs, twice as many moves."' },
      fix: { de: 'Schon **eine** Scheibe mehr verdoppelt die Züge.', zh: '只多**一个**圆盘，步数就翻倍了。', en: 'Just **one** more disc doubles the moves.' }
    },
    {
      claim: { de: '„Rekursion ist immer langsamer als eine Schleife.“', zh: '“递归总比循环慢。”', en: '"Recursion is always slower than a loop."' },
      fix: {
        de: 'Es kommt auf das Verfahren an. Mergesort ist rekursiv und sehr schnell.',
        zh: '要看具体方法。归并排序是递归的，而且非常快。',
        en: 'It depends on the method. Merge sort is recursive and very fast.'
      }
    },
    {
      claim: { de: '„Mein Programm ist kurz, also läuft es auch kurz.“', zh: '“程序短，运行时间就短。”', en: '"My program is short, so it runs for a short time."' },
      fix: {
        de: 'Drei Zeilen können Milliarden Jahre beschäftigt sein, wie die Türme zeigen.',
        zh: '三行程序也可能忙上几十亿年，汉诺塔就是例子。',
        en: 'Three lines can be busy for billions of years, as the towers show.'
      }
    }
  ],
  life: {
    de: '**Mit Münzen spielen.** Nimm 2 Euro, 50 Cent, 20 Cent und 10 Cent, der Größe nach gestapelt, und drei Untertassen. Schaffst du die 15 Züge ohne Fehler?\n\n**Zwei Spiegel.** Stell dich zwischen zwei Spiegel: In jedem Bild steckt wieder ein kleineres. Das ist Rekursion ohne Ende.\n\n**Russische Puppen.** Öffne die Puppe. Ist noch eine darin? Dann mach mit ihr dasselbe. Die kleinste lässt sich nicht öffnen, das ist der einfachste Fall.\n\n**Datensicherung.** Manche Firmen benutzen den Rhythmus der Türme, um zu entscheiden, welche von mehreren Sicherungen heute überschrieben wird.',
    zh: '**用硬币玩。** 把大小不同的四枚硬币按大小叠好，再拿三个小碟子。你能不出错地走完 15 步吗？\n\n**两面镜子。** 站在两面相对的镜子之间：每个影像里又有一个更小的影像。这是没有尽头的递归。\n\n**俄罗斯套娃。** 打开娃娃。里面还有一个？那就对它做同样的事。最小的打不开，那就是最简单的情形。\n\n**数据备份。** 有些公司用汉诺塔的节奏来决定今天覆盖哪一份备份。',
    en: '**Play with coins.** Take four coins of different sizes, stacked in order of size, and three saucers. Can you manage the 15 moves without a mistake?\n\n**Two mirrors.** Stand between two mirrors: in every image there is a smaller one again. That is recursion without an end.\n\n**Russian dolls.** Open the doll. Is there another inside? Then do the same with it. The smallest cannot be opened, that is the simplest case.\n\n**Backups.** Some companies use the rhythm of the towers to decide which of several backups is overwritten today.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Regel lautet: f(0) = 5 und f(n) = f(n − 1) + 3. Was ist f(2)?',
        zh: '规则是：f(0) = 5，f(n) = f(n − 1) + 3。f(2) 等于多少？',
        en: 'A rule says: f(0) = 5 and f(n) = f(n − 1) + 3. What is f(2)?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '11', zh: '11', en: '11' }, { de: '13', zh: '13', en: '13' }],
      answer: 1,
      explain: { de: 'f(1) = 8, f(2) = 11.', zh: 'f(1) = 8，f(2) = 11。', en: 'f(1) = 8, f(2) = 11.' }
    },
    {
      q: {
        de: 'Ein Programm ruft sich selbst auf, aber der einfachste Fall wurde vergessen. Was geschieht?',
        zh: '一个程序调用自己，但忘了写最简单的情形。会怎样？',
        en: 'A program calls itself, but the simplest case was forgotten. What happens?'
      },
      options: [
        { de: 'Es liefert sofort null.', zh: '立刻返回零。', en: 'It returns zero at once.' },
        { de: 'Es läuft rückwärts.', zh: '倒着运行。', en: 'It runs backwards.' },
        {
          de: 'Der Stapel der Zwischenstände läuft über, und es bricht ab.',
          zh: '保存中间状态的栈溢出，程序中止。',
          en: 'The pile of intermediate states overflows, and it breaks off.'
        }
      ],
      answer: 2,
      explain: {
        de: 'Jeder Aufruf legt einen Zettel ab, und keiner wird je weggenommen.',
        zh: '每次调用都放下一张便条，却从来没有拿走。',
        en: 'Every call puts down a note, and none is ever taken away.'
      }
    },
    {
      q: {
        de: 'Ein Rechner schafft in einer Stunde die Türme mit 30 Scheiben. Wie viele schafft in einer Stunde einer, der viermal so schnell ist?',
        zh: '一台计算机一小时能完成 30 个圆盘的汉诺塔。快四倍的计算机，一小时能完成多少个？',
        en: 'A computer manages the towers with 30 discs in an hour. How many does one that is four times as fast manage in an hour?'
      },
      options: [{ de: '32', zh: '32', en: '32' }, { de: '120', zh: '120', en: '120' }, { de: '60', zh: '60', en: '60' }],
      answer: 0,
      explain: { de: 'Jede Scheibe verdoppelt die Arbeit, und 4 = 2 · 2.', zh: '每多一个圆盘工作就翻倍，而 4 = 2 · 2。', en: 'Every disc doubles the work, and 4 = 2 · 2.' }
    }
  ],
  ledger: [
    { v: 127, calc: () => 2 ** 7 - 1, note: '' },
    { v: 254, calc: () => 127 * 2, note: '' },
    { v: 16383, calc: () => 2 ** 14 - 1, note: '' },
    { v: 9.1, calc: () => 16383 * 2 / 3600, note: 'h, text: 9' },
    { v: 585, calc: () => 2 ** 64 / 31556952 / 1e9, note: '' },
    { v: 10, calc: () => Math.round(Math.log2(1000)), note: '' },
    {
      v: 204668309,
      calc: () => { let a = 1, b = 1; for (let i = 3; i <= 40; i++) [a, b] = [b, a + b]; return 2 * b - 1; },
      note: 'calls for Fibonacci 40, text: over 100 million'
    }
  ]
});
