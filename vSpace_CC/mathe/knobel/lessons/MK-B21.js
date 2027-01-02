/* MK-B21 · Sechs auf einer Party / 聚会上的六个人 / Six people at a party */
Lab.lesson({
  id: 'MK-B21',
  requires: [{ src: 'sims/party3d.js', module: true }],
  sim: () => Sims.party3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'party', n: 5, f: 'rrbbrbbbrb' },
      text: {
        de: 'Fünf Leute auf einer Party. Zwischen je zwei Leuten liegt eine Linie:\n\n– **orange**: Sie kennen sich.\n– **blau**: Sie kennen sich nicht.\n\nTippe eine Linie an, um die Farbe zu wechseln. Uns interessieren **einfarbige Dreiecke**: drei Leute, die sich alle kennen, oder drei, von denen keiner den anderen kennt.',
        zh: '聚会上有五个人，每两人之间有一条线：\n\n– **橙色**：互相认识。\n– **蓝色**：互相不认识。\n\n点一条线就换颜色。我们关心的是**同色三角形**：三个人两两认识，或者三个人两两不认识。',
        en: 'Five people at a party. Between every two people there is a line:\n\n– **orange**: they know each other.\n– **blue**: they do not know each other.\n\nTap a line to change its colour. We are interested in **triangles of one colour**: three people who all know each other, or three of whom nobody knows another.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'party', n: 5, f: 'bbbbbbbbbb', reset: true, locked: ['n'] },
      text: {
        de: 'Färbe die zehn Linien so, dass es **kein** einfarbiges Dreieck gibt.\n\nTipp: Lass jede Person genau zwei andere kennen.',
        zh: '给十条线涂色，使得**没有**同色三角形。\n\n提示：让每个人恰好认识另外两个人。',
        en: 'Colour the ten lines so that there is **no** triangle of one colour.\n\nHint: let every person know exactly two others.'
      },
      goal: s => s.seen.includes('z:5:0'),
      done: {
        de: 'Jeder kennt genau zwei andere. Die orangen Linien bilden einen geschlossenen Ring durch alle fünf, die blauen auch.\n\nBei fünf Leuten lässt es sich also **vermeiden**.',
        zh: '每人恰好认识两个人。橙线连成一个经过五人的环，蓝线也是。\n\n所以五个人时，同色三角形是**可以避免**的。',
        en: 'Everybody knows exactly two others. The orange lines form a closed ring through all five, and so do the blue ones.\n\nSo with five people it can be **avoided**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'party', n: 6, f: 'rbbbrrbbbrbbrbr', hide: true, locked: ['n', 'neu', 'tap'] },
      text: {
        de: 'Jetzt kommt eine **sechste** Person dazu. Kann man die 15 Linien wieder so färben, dass kein einfarbiges Dreieck entsteht?',
        zh: '现在来了**第六个人**。15 条线还能不能涂得没有同色三角形？',
        en: 'Now a **sixth** person arrives. Can the 15 lines again be coloured so that no triangle of one colour arises?'
      },
      options: [
        { de: 'ja, auch mit einem Ring', zh: '能，也连成一个环就行', en: 'yes, with a ring again' },
        { de: 'nein, es gibt immer mindestens eines', zh: '不能，总会至少有一个', en: 'no, there is always at least one' },
        { de: 'ja, aber nur, wenn sich niemand kennt', zh: '能，但必须谁也不认识谁', en: 'yes, but only if nobody knows anybody' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'party', n: 6, f: 'bbbbbbbbbbbbbbb', reset: true, locked: ['n'] },
      text: {
        de: 'Probiere es selbst: Finde eine Färbung mit **so wenigen** einfarbigen Dreiecken wie möglich. Du bist fertig, wenn es nur noch **zwei** sind.\n\nTipp: Bilde zwei Gruppen aus je drei Leuten.',
        zh: '自己试一试：找一种同色三角形**尽量少**的涂法。剩下**两个**就完成了。\n\n提示：分成两组，每组三人。',
        en: 'Try it yourself: find a colouring with **as few** triangles of one colour as possible. You are done when only **two** are left.\n\nHint: form two groups of three people.'
      },
      goal: s => s.seen.includes('z:6:2'),
      done: {
        de: 'Weniger als zwei geht nie. Eine Lösung: Jeder kennt genau die drei aus der **anderen** Gruppe.\n\nAber woher wissen wir, dass wirklich **keine** der 32 768 Färbungen ohne Dreieck auskommt? Dafür brauchen wir einen Beweis.',
        zh: '永远不会少于两个。一种解法：每个人恰好认识**另一组**的三个人。\n\n但怎么知道 32 768 种涂法中真的**没有**一种能避免同色三角形？这就需要证明。',
        en: 'Fewer than two is never possible. One solution: everybody knows exactly the three from the **other** group.\n\nBut how do we know that really **none** of the 32,768 colourings manages without a triangle? For this we need a proof.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'beweis', r: 3, q: 0, hide: true, locked: ['r', 'q'] },
      text: {
        de: 'Schau nur auf eine Person, **A**. Von A gehen fünf Linien aus, jede ist orange oder blau. Wie viele davon haben **sicher** dieselbe Farbe?',
        zh: '只看一个人 **A**。从 A 出发有五条线，每条是橙色或蓝色。其中**一定**有几条同色？',
        en: 'Look at just one person, **A**. Five lines start at A, each is orange or blue. How many of them have the same colour **for certain**?'
      },
      options: [
        { de: 'mindestens zwei', zh: '至少两条', en: 'at least two' },
        { de: 'mindestens vier', zh: '至少四条', en: 'at least four' },
        { de: 'mindestens drei', zh: '至少三条', en: 'at least three' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'beweis', r: 3, q: 0, reset: true },
      text: {
        de: 'Verfolge den Beweis: Wähle, wie viele Leute A kennt, und wie viele Linien **unter den dreien** dieselbe Farbe haben.\n\nProbiere mindestens vier Fälle: A kennt viele (3 oder mehr) und wenige, jeweils mit 0 und mit mehr gleichfarbigen Linien.',
        zh: '跟着证明走：选择 A 认识几个人，以及**那三个人之间**有几条线与之同色。\n\n至少试四种情形：A 认识得多（3 人或更多）和认识得少，各配 0 条和更多同色线。',
        en: 'Follow the proof: choose how many people A knows, and how many lines **among the three** have the same colour.\n\nTry at least four cases: A knows many (3 or more) and few, each with 0 and with more lines of the same colour.'
      },
      goal: s => { const B = s.seen.filter(x => x.startsWith('b:')).map(x => x.split(':').map(Number)); return [[1, 0], [1, 1], [0, 0], [0, 1]].every(([v, q]) => B.some(x => (x[1] >= 3) === !!v && (x[2] > 0) === !!q)); },
      done: {
        de: 'In **jedem** Fall entsteht ein einfarbiges Dreieck:\n\n– Hat eine Linie unter den dreien dieselbe Farbe, bildet sie mit A ein Dreieck.\n– Hat keine dieselbe Farbe, dann sind alle drei in der **anderen** Farbe, und die drei Leute bilden selbst eines.',
        zh: '**每种**情形都会出现同色三角形：\n\n– 如果那三人之间有一条线同色，它就和 A 组成三角形。\n– 如果一条都不同色，那三条线全是**另一种**颜色，三个人自己就组成三角形。',
        en: 'In **every** case a triangle of one colour arises:\n\n– If one line among the three has the same colour, it forms a triangle with A.\n– If none has the same colour, all three are in the **other** colour, and the three people form one themselves.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'beweis', r: 4, q: 1 },
      text: {
        de: '**Zwei Ideen für Wettbewerbe:**\n\n1. Übersetze eine Geschichte in **Punkte und Linien**. So ein Netz heißt in der Mathematik *Graph*.\n2. Greif **eine** Person heraus und zähle ihre Linien. Das Schubfachprinzip liefert dir drei gleiche, und der Rest ist eine kurze Fallunterscheidung.\n\nBei fünf Leuten hat A nur vier Linien. Das können zwei orange und zwei blaue sein. Darum klappt der Beweis dort nicht.',
        zh: '**竞赛中的两个思想：**\n\n1. 把故事翻译成**点和线**。这样的网络在数学里叫做*图*。\n2. 抓住**一个**人，数他或她的线。抽屉原理给出三条同色的，剩下只需简短地分情形。\n\n五个人时，A 只有四条线，可以是两橙两蓝，所以这个证明在那里行不通。',
        en: '**Two ideas for competitions:**\n\n1. Translate a story into **points and lines**. Such a network is called a *graph* in mathematics.\n2. Pick out **one** person and count their lines. The pigeonhole principle gives you three equal ones, and the rest is a short distinction of cases.\n\nWith five people A has only four lines. They can be two orange and two blue. That is why the proof does not work there.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie viele Linien braucht man, um **sechs** Leute paarweise zu verbinden?',
            zh: '把**六个人**两两相连，需要几条线？',
            en: 'How many lines are needed to join **six** people in pairs?'
          },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '15', zh: '15', en: '15' }, { de: '30', zh: '30', en: '30' }],
          answer: 1,
          explain: {
            de: 'Jeder hat 5 Linien. 6 · 5 zählt jede doppelt: 30 : 2 = 15.',
            zh: '每人 5 条。6 × 5 把每条数了两次：30 ÷ 2 = 15。',
            en: 'Everybody has 5 lines. 6 · 5 counts each one twice: 30 : 2 = 15.'
          }
        },
        {
          q: {
            de: 'Auf einer Party sind **zehn** Leute. Gibt es sicher drei, die sich alle kennen oder alle nicht kennen?',
            zh: '聚会上有**十个人**。一定有三个人两两认识或两两不认识吗？',
            en: 'There are **ten** people at a party. Are there certainly three who all know each other or all do not?'
          },
          options: [
            { de: 'ja, denn man kann sechs von ihnen herausgreifen', zh: '一定，因为可以从中挑出六个人', en: 'yes, because you can pick out six of them' },
            { de: 'nein, das gilt nur für genau sechs', zh: '不一定，只对正好六人成立', en: 'no, this holds only for exactly six' },
            { de: 'nur, wenn sich viele kennen', zh: '只有很多人互相认识时才有', en: 'only if many know each other' }
          ],
          answer: 0,
          explain: { de: 'Unter den sechs ausgewählten gibt es schon ein solches Trio.', zh: '挑出的六个人里就已经有这样的三人组。', en: 'Among the six chosen ones there is already such a trio.' }
        },
        {
          q: {
            de: 'A hat fünf Linien, **zwei** davon sind orange. Mit welchen Leuten geht der Beweis weiter?',
            zh: 'A 有五条线，其中**两条**是橙色。证明接下来看哪些人？',
            en: 'A has five lines, **two** of them are orange. With which people does the proof go on?'
          },
          options: [
            { de: 'mit den beiden, die A kennt', zh: 'A 认识的那两个人', en: 'with the two whom A knows' },
            { de: 'mit allen fünf', zh: '所有五个人', en: 'with all five' },
            { de: 'mit den dreien, die A nicht kennt', zh: 'A 不认识的那三个人', en: 'with the three whom A does not know' }
          ],
          answer: 2,
          explain: {
            de: 'Es sind drei blaue Linien. Man braucht drei gleichfarbige.',
            zh: '蓝线有三条。需要的是三条同色线。',
            en: 'There are three blue lines. You need three of the same colour.'
          }
        },
        {
          q: { de: 'Was zeigt das Beispiel mit dem Ring aus fünf Leuten?', zh: '五个人连成环的例子说明了什么？', en: 'What does the example with the ring of five people show?' },
          options: [
            { de: 'dass fünf Leute noch **nicht** immer genügen', zh: '五个人还**不能**保证一定有', en: 'that five people are **not** always enough yet' },
            { de: 'dass es auch bei sechs Leuten klappt', zh: '六个人时也能避免', en: 'that it also works with six people' },
            { de: 'dass sich fünf Leute nie alle kennen', zh: '五个人永远不会都互相认识', en: 'that five people never all know each other' }
          ],
          answer: 0,
          explain: {
            de: 'Ein Beispiel zeigt, dass etwas vermeidbar ist. Sechs ist also wirklich die kleinste Zahl.',
            zh: '一个例子说明它可以避免，所以六确实是最小的人数。',
            en: 'An example shows that something can be avoided. So six really is the smallest number.'
          }
        }
      ]
    }
  ]
});
