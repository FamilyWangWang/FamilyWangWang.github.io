/* IN-B10 · Stapel und Schlange: Wer kommt zuerst wieder heraus? / 栈和队列：谁先出来？ / Stack and queue: who comes out first? */
Lab.lesson({
  id: 'IN-B10',
  requires: [{ src: 'sims/stapel3d.js', module: true }],
  sim: () => Sims.stapel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'folge', art: 'stapel', t: 3, locked: ['art', 't'] },
      text: {
        de: 'Programme müssen sich ständig Dinge merken und später wieder hervorholen. Zwei Ordnungen kommen dabei überall vor.\n\nBeim **Stapel** legst du immer oben auf und nimmst immer oben weg, wie bei Tellern. Bei der **Schlange** stellst du dich hinten an, und vorn wird jemand bedient.',
        zh: '程序总要记住一些东西，以后再取出来。有两种排列方式到处都用得到。\n\n**栈**总是放在最上面，也从最上面拿走，像一摞盘子。**队列**则是排在末尾，从最前面开始接待。',
        en: 'Programs constantly have to remember things and fetch them again later. Two kinds of order turn up everywhere.\n\nWith a **stack** you always put on top and always take from the top, like plates. In a **queue** you join at the back, and someone is served at the front.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'folge', art: 'stapel', t: 8, hide: true, locked: ['art', 't'] },
      text: {
        de: 'Auf den Stapel kommen nacheinander **A, B, C, D**. Dann wird viermal weggenommen. In welcher Reihenfolge?',
        zh: '依次把 **A、B、C、D** 放上栈，然后取四次。取出的顺序是？',
        en: '**A, B, C, D** are put on the stack one after the other. Then something is taken off four times. In which order?'
      },
      options: [
        { de: 'A, B, C, D', zh: 'A、B、C、D', en: 'A, B, C, D' },
        { de: 'D, C, B, A', zh: 'D、C、B、A', en: 'D, C, B, A' },
        { de: 'D, A, B, C', zh: 'D、A、B、C', en: 'D, A, B, C' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'folge', art: 'stapel', t: 4, reset: true },
      text: {
        de: 'Spiele beide bis **Schritt 8** durch, erst den Stapel, dann die Schlange.',
        zh: '两种都走到**第 8 步**：先栈，后队列。',
        en: 'Play both through to **step 8**, first the stack, then the queue.'
      },
      goal: s => s.seen.includes('stapel:8') && s.seen.includes('schlange:8'),
      done: {
        de: 'Stapel: D, C, B, A. Schlange: A, B, C, D.\n\nDer Stapel dreht die Reihenfolge um: **zuletzt hinein, zuerst heraus**. Die Schlange behält sie bei: **zuerst hinein, zuerst heraus**. Druckaufträge warten in einer Schlange, denn wer zuerst kommt, soll zuerst dran sein.',
        zh: '栈：D、C、B、A。队列：A、B、C、D。\n\n栈把顺序反过来：**后进先出**。队列保持顺序：**先进先出**。打印任务排成队列，因为先来的应该先打印。',
        en: 'Stack: D, C, B, A. Queue: A, B, C, D.\n\nThe stack reverses the order: **last in, first out**. The queue keeps it: **first in, first out**. Print jobs wait in a queue, because whoever comes first should be served first.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'web', v: 4, hide: true, locked: ['v'] },
      text: {
        de: 'Du surfst: **Start → Wale → Meer**. Dann klickst du zweimal auf „Zurück“. Wo bist du, und was merkt sich der Browser für „Vor“?',
        zh: '你在上网：**首页 → 鲸鱼 → 海洋**。然后点两次“后退”。你在哪里？浏览器为“前进”记住了什么？',
        en: 'You are surfing: **Home → Whales → Ocean**. Then you click “back” twice. Where are you, and what does the browser remember for “forward”?'
      },
      options: [
        { de: 'Start; gemerkt: nichts', zh: '首页；什么也没记', en: 'Home; remembered: nothing' },
        { de: 'Start; gemerkt: Wale und Meer', zh: '首页；记住了鲸鱼和海洋', en: 'Home; remembered: Whales and Ocean' },
        { de: 'Wale; gemerkt: Meer', zh: '鲸鱼；记住了海洋', en: 'Whales; remembered: Ocean' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'web', v: 0, reset: true },
      text: {
        de: 'Gehe Klick für Klick bis **6**. Beobachte beim letzten Klick den Stapel „Vor“.',
        zh: '一次一次点到**第 6 次**。最后一次点击时，注意“前进”栈。',
        en: 'Go click by click up to **6**. At the last click watch the stack “forward”.'
      },
      goal: s => s.seen.includes('v:5') && s.seen.includes('v:6'),
      done: {
        de: 'Der Browser braucht **zwei Stapel**. „Zurück“ legt die aktuelle Seite auf den Vor-Stapel und holt die oberste vom Zurück-Stapel. „Vor“ macht es umgekehrt.\n\nBesuchst du aber eine **neue** Seite, hier die Haie, wird der Vor-Stapel geleert. Das Meer ist von hier aus nicht mehr „vorn“. Rückgängig und Wiederholen in Schreibprogrammen funktionieren genauso.',
        zh: '浏览器需要**两个栈**。“后退”把当前页放到前进栈上，再从后退栈顶取一页。“前进”正好相反。\n\n但如果访问**新**页面，这里是鲨鱼，前进栈就被清空：从这里出发，海洋不再在“前面”了。文字处理软件的撤销和重做也是这样。',
        en: 'The browser needs **two stacks**. “Back” puts the current page onto the forward stack and fetches the top one from the back stack. “Forward” does it the other way round.\n\nBut if you visit a **new** page, here the sharks, the forward stack is emptied. From here the ocean is no longer “ahead”. Undo and redo in word processors work in the same way.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'klammer', e: 'kreuz', p: 5, hide: true, locked: ['e', 'p'] },
      text: {
        de: 'Ein Programm prüft Klammern. Regel: Jede schließende Klammer muss zur **zuletzt** geöffneten passen. Der Ausdruck ist **( [ ) ] ( )**. Was kommt heraus?',
        zh: '程序在检查括号。规则：每个右括号必须与**最后**打开的那个配对。式子是 **( [ ) ] ( )**。结果如何？',
        en: 'A program checks brackets. Rule: every closing bracket must match the one opened **last**. The expression is **( [ ) ] ( )**. What is the result?'
      },
      options: [
        { de: 'Richtig, es gibt ja gleich viele von jeder Sorte.', zh: '正确，因为每种左右括号一样多。', en: 'Correct, there are equally many of each kind.' },
        { de: 'Fehler beim dritten Zeichen', zh: '第三个字符出错', en: 'Error at the third sign' },
        { de: 'Fehler erst am Ende', zh: '到最后才出错', en: 'Error only at the end' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'klammer', e: 'gut', p: 0, reset: true },
      text: {
        de: 'Lies alle **drei Ausdrücke** Zeichen für Zeichen, bis das Urteil feststeht.',
        zh: '把**三个式子**都逐个字符读下去，直到得出结论。',
        en: 'Read all **three expressions** sign by sign until the verdict is clear.'
      },
      goal: s => ['k:gut', 'k:kreuz', 'k:offen'].every(x => s.seen.includes(x)),
      done: {
        de: 'Eine öffnende Klammer kommt auf den Stapel. Eine schließende nimmt die oberste weg, aber nur, wenn sie passt.\n\n( [ ) scheitert sofort: Oben liegt [, nicht (. Beim dritten Ausdruck passt jedes Paar, doch am Ende liegt noch eine Klammer da. Richtig ist es nur, wenn der Stapel am Schluss **leer** ist. Jedes Programm, das Formeln oder Quelltext liest, arbeitet mit solchen Stapeln.',
        zh: '左括号放到栈上。右括号取走最上面的一个，但前提是它们配对。\n\n( [ ) 马上失败：最上面是 [，不是 (。第三个式子里每一对都配上了，但最后还剩一个括号。只有结束时栈是**空的**，才算正确。凡是读取公式或源代码的程序，都要用到这样的栈。',
        en: 'An opening bracket goes onto the stack. A closing one takes the top one away, but only if it matches.\n\n( [ ) fails at once: on top there is [, not (. In the third expression every pair matches, but at the end a bracket is left. It is only correct if the stack is **empty** at the end. Every program that reads formulas or source code works with such stacks.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'folge', art: 'schlange', t: 4 },
      text: {
        de: '**Zum Ausprobieren:** Lege fünf Spielkarten offen nebeneinander. Räume sie nacheinander auf einen Stapel und decke sie dann von oben wieder auf. Die Reihenfolge ist umgekehrt. Mit **zwei** Stapeln hintereinander stimmt sie wieder.\n\nSo kann man aus zwei Stapeln eine Schlange bauen. Solche Tricks sind typisch für die Informatik.',
        zh: '**动手试试：** 把五张扑克牌正面朝上排成一行。依次叠成一摞，再从上面一张张翻开：顺序反过来了。如果连着用**两**摞，顺序又对了。\n\n所以可以用两个栈做出一个队列。这样的窍门是信息学的典型思路。',
        en: '**To try out:** lay five playing cards face up side by side. Put them onto a pile one after the other and then deal them from the top again. The order is reversed. With **two** piles in a row it is right again.\n\nSo you can build a queue from two stacks. Such tricks are typical of computing.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf einen leeren Stapel kommen 5, dann 8. Eins wird weggenommen. Dann kommt 3 dazu. Was liegt jetzt oben, was darunter?',
            zh: '往空栈里放 5，再放 8；取走一个；再放 3。现在上面是什么，下面是什么？',
            en: 'Onto an empty stack go 5, then 8. One is taken off. Then 3 is added. What is now on top, what below?'
          },
          options: [
            { de: 'oben 3, darunter 5', zh: '上面 3，下面 5', en: '3 on top, 5 below' },
            { de: 'oben 3, darunter 8', zh: '上面 3，下面 8', en: '3 on top, 8 below' },
            { de: 'oben 5, darunter 3', zh: '上面 5，下面 3', en: '5 on top, 3 below' }
          ],
          answer: 0,
          explain: { de: 'Weggenommen wurde die 8.', zh: '被取走的是 8。', en: 'The 8 was taken off.' }
        },
        {
          q: { de: 'Was sollte eine **Schlange** sein?', zh: '哪一个应该用**队列**？', en: 'What should be a **queue**?' },
          options: [
            { de: 'Rückgängig im Malprogramm', zh: '画图软件的撤销', en: 'undo in a paint program' },
            { de: 'Anrufer in der Warteschleife', zh: '电话客服的等待者', en: 'callers on hold' },
            { de: 'der Zurück-Knopf im Browser', zh: '浏览器的后退按钮', en: 'the back button in the browser' }
          ],
          answer: 1,
          explain: { de: 'Wer zuerst anruft, soll zuerst drankommen.', zh: '先打来的应先接听。', en: 'Whoever calls first should be served first.' }
        },
        {
          q: { de: 'Welcher Ausdruck ist nach der Regel richtig geklammert?', zh: '按规则，哪个式子的括号正确？', en: 'Which expression is bracketed correctly by the rule?' },
          options: [{ de: '[ ( ] )', zh: '[ ( ] )', en: '[ ( ] )' }, { de: '( ( ) ]', zh: '( ( ) ]', en: '( ( ) ]' }, { de: '[ ( ) ( ) ]', zh: '[ ( ) ( ) ]', en: '[ ( ) ( ) ]' }],
          answer: 2,
          explain: {
            de: 'Hier schließt jede Klammer die zuletzt geöffnete, und am Ende ist keine offen.',
            zh: '这里每个右括号都关上最后打开的那个，最后没有剩余。',
            en: 'Here every bracket closes the one opened last, and none is open at the end.'
          }
        },
        {
          q: {
            de: 'In eine leere Schlange kommen A, B, C. Zwei werden bedient, dann kommt D. Wer ist als Nächstes dran?',
            zh: '空队列里依次来了 A、B、C。接待了两位，又来了 D。下一位是谁？',
            en: 'A, B, C join an empty queue. Two are served, then D comes. Who is next?'
          },
          options: [{ de: 'D', zh: 'D', en: 'D' }, { de: 'C', zh: 'C', en: 'C' }, { de: 'A', zh: 'A', en: 'A' }],
          answer: 1,
          explain: { de: 'A und B sind weg, C steht vorn.', zh: 'A 和 B 走了，C 在最前。', en: 'A and B are gone, C is at the front.' }
        }
      ]
    }
  ]
});
