/* IN-C08 · Suchbäume: Ordnung, die mitwächst / 搜索树：会生长的秩序 / Search trees: order that grows */
Lab.lesson({
  id: 'IN-C08',
  requires: [{ src: 'sims/baum3d.js', module: true }],
  sim: () => Sims.baum3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', folge: 'm', n: 0, reset: true, locked: ['folge', 'n'] },
      text: {
        de: 'In einer sortierten Liste findet man schnell. Aber wehe, es kommt etwas Neues dazu: Dann müssen alle dahinter einen Platz weiterrücken.\n\nEin **Suchbaum** löst das. Die Regel an jeder Stelle: **Kleinere nach links unten, größere nach rechts unten.** Ist dort frei, wird die neue Zahl angehängt.',
        zh: '在排好序的列表里查找很快。可是一旦来了新数据，后面的全都得往后挪一格。\n\n**搜索树**解决了这个问题。每一处的规则都是：**小的往左下，大的往右下。**那里空着，就把新数挂上去。',
        en: 'In a sorted list you find things quickly. But woe betide you if something new is added: then all those behind it have to move up one place.\n\nA **search tree** solves this. The rule at every place: **smaller ones down to the left, larger ones down to the right.** If it is free there, the new number is attached.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', folge: 'm', n: 0, reset: true, locked: ['folge'] },
      text: {
        de: 'Hänge die sieben Zahlen **4 2 6 1 3 5 7** nacheinander ein.',
        zh: '依次挂上七个数 **4 2 6 1 3 5 7**。',
        en: 'Hang in the seven numbers **4 2 6 1 3 5 7** one after the other.'
      },
      goal: s => s.seen.includes('b:m:7'),
      done: {
        de: 'Sieben Zahlen auf nur **3 Stockwerken**. Um eine zu finden, vergleichst du oben und gehst dann links oder rechts: höchstens 3 Vergleiche. Keine Zahl musste dafür ihren Platz wechseln.',
        zh: '七个数只有 **3 层**。要找一个数，先在顶上比较，再往左或往右走：最多比较 3 次。没有哪个数需要挪动位置。',
        en: 'Seven numbers on only **3 levels**. To find one you compare at the top and then go left or right: at most 3 comparisons. No number had to change its place for this.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', folge: 's', n: 0, hide: true, locked: ['folge', 'n'] },
      text: {
        de: 'Dieselben Zahlen kommen jetzt **schon sortiert** an: 1 2 3 4 5 6 7. Die Regel bleibt gleich. Wie viele Stockwerke bekommt der Baum?',
        zh: '同样的数，现在**已经排好序**地来：1 2 3 4 5 6 7。规则不变。树会有几层？',
        en: 'The same numbers now arrive **already sorted**: 1 2 3 4 5 6 7. The rule stays the same. How many levels does the tree get?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '7', zh: '7', en: '7' }, { de: '1', zh: '1', en: '1' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bau', folge: 's', n: 0, reset: true, locked: ['folge'] },
      text: { de: 'Hänge die sortierten Zahlen ein.', zh: '把排好序的数挂上去。', en: 'Hang in the sorted numbers.' },
      goal: s => s.seen.includes('b:s:7'),
      done: {
        de: 'Jede neue Zahl ist größer als alle vorigen, also geht es immer nach rechts. Statt eines Baums entsteht eine **Kette** mit 7 Stockwerken. Die Suche dauert so lange wie der Reihe nach. Ausgerechnet Ordnung schadet hier!',
        zh: '每个新数都比前面的大，所以总是往右走。长出来的不是树，而是有 7 层的**链条**。查找就和一个接一个地找一样慢。偏偏是整齐的顺序坏了事！',
        en: 'Every new number is larger than all the previous ones, so it always goes to the right. Instead of a tree a **chain** with 7 levels arises. Searching takes as long as going one by one. Of all things, order does harm here!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lies', p: 0, hide: true, locked: ['p'] },
      text: {
        de: 'Lies den gemischten Baum nach dieser Regel: **erst den ganzen linken Teil, dann die Zahl selbst, dann den ganzen rechten Teil.** An jeder Stelle gilt dieselbe Regel. In welcher Reihenfolge kommen die Zahlen?',
        zh: '按这个规则来读打乱顺序建成的树：**先读整个左边，再读这个数本身，再读整个右边。**每一处都用同样的规则。读出来的顺序是什么？',
        en: 'Read the mixed tree by this rule: **first the whole left part, then the number itself, then the whole right part.** The same rule applies at every place. In which order do the numbers come?'
      },
      options: [
        { de: '1 2 3 4 5 6 7', zh: '1 2 3 4 5 6 7', en: '1 2 3 4 5 6 7' },
        { de: '4 2 6 1 3 5 7', zh: '4 2 6 1 3 5 7', en: '4 2 6 1 3 5 7' },
        { de: '1 3 5 7 2 6 4', zh: '1 3 5 7 2 6 4', en: '1 3 5 7 2 6 4' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'lies', p: 0, reset: true },
      text: { de: 'Lies den ganzen Baum.', zh: '把整棵树读完。', en: 'Read the whole tree.' },
      goal: s => s.seen.includes('l:7'),
      done: {
        de: 'Sortiert! Links stehen überall die kleineren, rechts die größeren. Die Regel ruft sich für jeden Teil selbst wieder auf, das ist **Rekursion** wie bei den Türmen von Hanoi. Ein Suchbaum sortiert also nebenbei.',
        zh: '排好了！每一处左边都更小，右边都更大。规则对每一部分又调用自己，这就是**递归**，和汉诺塔一样。所以搜索树顺便就完成了排序。',
        en: 'Sorted! On the left everywhere are the smaller ones, on the right the larger ones. The rule calls itself again for every part, that is **recursion** as with the Towers of Hanoi. So a search tree sorts along the way.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', folge: 'm', n: 7 },
      text: {
        de: 'In einem gut verzweigten Baum mit 20 Stockwerken ist Platz für über **eine Million** Einträge. Damit er nicht zur Kette wird, drehen kluge Programme beim Einfügen kleine Stücke um. Man nennt das **ausbalancieren**.\n\nIn fast jeder Datenbank stecken solche Bäume. Dort hat jede Stelle sogar Hunderte Äste statt zwei.',
        zh: '一棵枝条均匀的 20 层树能放下 **100 万**多个条目。为了不变成链条，聪明的程序在插入时会把小块转一下，这叫做**平衡**。\n\n几乎每个数据库里都有这样的树，而且每一处不止两根枝，而是几百根。',
        en: 'In a well-branched tree with 20 levels there is room for over **a million** entries. So that it does not become a chain, clever programs turn small pieces round when inserting. This is called **balancing**.\n\nSuch trees are found in almost every database. There every place even has hundreds of branches instead of two.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In einem Suchbaum steht oben die 50. Wo findest du die 30?', zh: '搜索树的顶上是 50。30 在哪里？', en: 'At the top of a search tree is 50. Where do you find 30?' },
          options: [
            { de: 'irgendwo rechts darunter', zh: '右下方某处', en: 'somewhere below on the right' },
            { de: 'irgendwo links darunter', zh: '左下方某处', en: 'somewhere below on the left' },
            { de: 'Das kann überall sein.', zh: '哪里都有可能。', en: 'It can be anywhere.' }
          ],
          answer: 1,
          explain: { de: '30 ist kleiner als 50.', zh: '30 比 50 小。', en: '30 is smaller than 50.' }
        },
        {
          q: {
            de: 'Wie viele Zahlen passen höchstens in einen Baum mit 4 Stockwerken?',
            zh: '4 层的树最多能放几个数？',
            en: 'How many numbers fit at most into a tree with 4 levels?'
          },
          options: [{ de: '15', zh: '15', en: '15' }, { de: '8', zh: '8', en: '8' }, { de: '16', zh: '16', en: '16' }],
          answer: 0,
          explain: { de: '1 + 2 + 4 + 8 = 15', zh: '1 + 2 + 4 + 8 = 15', en: '1 + 2 + 4 + 8 = 15' }
        },
        {
          q: { de: 'Wann wird ein einfacher Suchbaum besonders schlecht?', zh: '简单的搜索树什么时候特别糟？', en: 'When does a simple search tree become particularly bad?' },
          options: [
            { de: 'wenn die Zahlen zufällig ankommen', zh: '数字随机到来时', en: 'when the numbers arrive at random' },
            { de: 'wenn die Zahlen groß sind', zh: '数字很大时', en: 'when the numbers are large' },
            { de: 'wenn die Zahlen schon sortiert ankommen', zh: '数字已经排好序到来时', en: 'when the numbers arrive already sorted' }
          ],
          answer: 2,
          explain: { de: 'Dann wird er zu einer Kette.', zh: '那时它就变成链条。', en: 'Then it turns into a chain.' }
        }
      ]
    }
  ]
});
