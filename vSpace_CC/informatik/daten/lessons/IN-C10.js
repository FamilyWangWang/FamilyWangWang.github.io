/* IN-C10 · Die kürzeste Rundreise: zu viele Möglichkeiten / 最短环游：可能性太多 / The shortest round trip: too many possibilities */
Lab.lesson({
  id: 'IN-C10',
  requires: [{ src: 'sims/reise3d.js', module: true }],
  sim: () => Sims.reise3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weg', art: 'n', hide: true, reset: true, locked: ['art'] },
      text: {
        de: 'Eine Paketbotin startet bei **A**, muss zu sechs anderen Orten und am Ende wieder zurück. In welcher Reihenfolge fährt sie, damit die Strecke möglichst kurz wird?\n\nDas klingt wie die Aufgabe vom Navi. Aber hier sind nicht Start und Ziel gegeben, sondern **alle** Orte müssen drankommen.',
        zh: '一位快递员从 **A** 出发，要去另外六个地方，最后回到起点。按什么顺序走，路程才最短？\n\n听起来像导航的问题。但这里不是给定起点和终点，而是**所有**地方都必须去到。',
        en: 'A parcel courier starts at **A**, has to visit six other towns and return in the end. In which order should they drive to make the distance as short as possible?\n\nThis sounds like the satnav problem. But here it is not start and destination that are given; **all** the towns have to be visited.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'weg', art: 'n', reset: true },
      text: {
        de: 'Eine naheliegende Idee: **immer zum nächsten Ort**, der noch fehlt. Vergleiche sie mit der **kürzesten** Rundreise.',
        zh: '一个容易想到的办法：**总去最近的**、还没去过的地方。和**最短的**环游比较一下。',
        en: 'An obvious idea: **always to the nearest town** that is still missing. Compare it with the **shortest** round trip.'
      },
      goal: s => s.seen.includes('w:n') && s.seen.includes('w:b'),
      done: {
        de: '267 km gegen **224 km**. Am Anfang spart die bequeme Idee, am Ende muss sie weit fahren, um einen vergessenen Ort und den Start zu erreichen. Das kennst du vom gierigen Rucksack.',
        zh: '267 km 对 **224 km**。省事的办法开头很划算，最后却要跑很远，去漏掉的地方再回到起点。这和贪心装背包是一样的。',
        en: '267 km against **224 km**. The convenient idea saves at the beginning, but in the end it has to go far to reach a forgotten town and the start. You know this from the greedy rucksack.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'knoten', schritt: 0, hide: true, locked: ['schritt'] },
      text: {
        de: 'Diese Rundreise **überkreuzt** sich mehrmals. Alle Straßen sind gerade Linien. Kann eine Rundreise, die sich irgendwo kreuzt, trotzdem die kürzeste sein?',
        zh: '这条环游路线有好几处**交叉**。所有的路都是直线。有交叉的环游还可能是最短的吗？',
        en: 'This round trip **crosses** itself several times. All roads are straight lines. Can a round trip that crosses itself somewhere still be the shortest?'
      },
      options: [
        { de: 'Ja, das ist Zufall.', zh: '可能，全凭运气。', en: 'Yes, it is chance.' },
        { de: 'Ja, aber nur bei vielen Orten.', zh: '可能，但只在地点很多时。', en: 'Yes, but only with many towns.' },
        { de: 'Nein, ohne die Kreuzung geht es immer kürzer.', zh: '不可能，去掉交叉总会更短。', en: 'No, without the crossing it is always shorter.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'knoten', schritt: 0, reset: true },
      text: {
        de: '**Entwirre** die Reise Schritt für Schritt, bis sich nichts mehr kreuzt.',
        zh: '一步一步把路线**解开**，直到不再有交叉。',
        en: '**Untangle** the trip step by step until nothing crosses any more.'
      },
      goal: s => s.seen.includes('k:3'),
      done: {
        de: 'Von 354 auf 267 km. Zwei Wege, die sich kreuzen, sind die Diagonalen eines Vierecks. Zwei gegenüberliegende Seiten sind zusammen immer kürzer. Aber Achtung: Die 224 km haben wir so **nicht** erreicht. Ohne Kreuzung heißt noch nicht am kürzesten.',
        zh: '从 354 km 减到 267 km。交叉的两段路是一个四边形的对角线，而一组对边加起来总是更短。但要注意：这样**没有**达到 224 km。没有交叉并不等于最短。',
        en: 'From 354 down to 267 km. Two roads that cross are the diagonals of a quadrilateral. Two opposite sides together are always shorter. But beware: we have **not** reached the 224 km in this way. Without crossings does not yet mean shortest.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zahl', n: 5, hide: true, locked: ['n'] },
      text: {
        de: 'Kann der Computer nicht einfach alle Rundreisen ausprobieren? Bei 5 Orten gibt es 12, bei 6 Orten 60. Wie viele sind es bei **10** Orten?',
        zh: '计算机不能把所有环游都试一遍吗？5 个地方有 12 种，6 个地方有 60 种。**10** 个地方有多少种？',
        en: 'Can the computer not simply try all the round trips? With 5 towns there are 12, with 6 towns 60. How many are there with **10** towns?'
      },
      options: [{ de: '181 440', zh: '181 440', en: '181,440' }, { de: '120', zh: '120', en: '120' }, { de: '300', zh: '300', en: '300' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zahl', n: 4, reset: true },
      text: { de: 'Erhöhe die Zahl der Orte bis **20**.', zh: '把地点数一直增加到 **20**。', en: 'Raise the number of towns to **20**.' },
      goal: s => s.seen.includes('n:10') && s.seen.includes('n:20'),
      done: {
        de: 'Von 5 zu 6 Orten wird es 5-mal so viel, von 6 zu 7 schon 6-mal so viel. Der Faktor selbst wächst mit. Bei 20 Orten sind es über **60 Billiarden**. Mit einer Milliarde pro Sekunde bräuchte ein Computer fast 2 Jahre.',
        zh: '从 5 个到 6 个，数量变成 5 倍；从 6 个到 7 个，变成 6 倍。连倍数自己也在增长。20 个地方就有 **6 亿亿**多种。计算机每秒查十亿种，也要将近 2 年。',
        en: 'From 5 to 6 towns it becomes 5 times as many, from 6 to 7 already 6 times. The factor itself grows too. With 20 towns there are over **60 million billion**. At a billion per second a computer would need almost 2 years.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'weg', art: 'b' },
      text: {
        de: 'Das ist das **Problem des Handlungsreisenden**. Niemand kennt ein Verfahren, das immer die beste Lösung findet **und** bei vielen Orten schnell bleibt. Vielleicht gibt es keins.\n\nIn der Praxis nimmt man eine gute Reise und verbessert sie: entwirren, Orte verschieben, vergleichen. So kommt man bei tausend Orten meist bis auf wenige Prozent heran. Das reicht der Paketbotin.',
        zh: '这就是**旅行商问题**。没有人知道一种方法，既总能找到最优解，**又**在地点很多时仍然很快。也许根本就不存在。\n\n实际中，人们先取一条不错的路线，再不断改进：解开交叉、挪动地点、比较。一千个地方时，通常也能做到只差百分之几。对快递员来说足够了。',
        en: 'This is the **travelling salesman problem**. Nobody knows a method that always finds the best solution **and** stays fast with many towns. Perhaps there is none.\n\nIn practice you take a good trip and improve it: untangle, move towns, compare. With a thousand towns this usually gets you within a few per cent. That is enough for the courier.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist „immer zum nächsten Ort“ nicht immer gut?', zh: '“总去最近的地方”为什么不总是好办法？', en: 'Why is "always to the nearest town" not always good?' },
          options: [
            { de: 'Weil man dann Orte zweimal besucht.', zh: '因为会去同一个地方两次。', en: 'Because you then visit towns twice.' },
            { de: 'Weil am Ende oft lange Wege übrig bleiben.', zh: '因为最后往往剩下很长的路。', en: 'Because long stretches are often left at the end.' },
            { de: 'Weil es zu lange dauert, das auszurechnen.', zh: '因为计算太费时间。', en: 'Because it takes too long to work out.' }
          ],
          answer: 1,
          explain: { de: 'Die Rechnung selbst ist sehr schnell.', zh: '计算本身非常快。', en: 'The calculation itself is very fast.' }
        },
        {
          q: {
            de: 'Eine Rundreise durch 4 Orte: Wie viele verschiedene gibt es, wenn die Richtung egal ist?',
            zh: '经过 4 个地方的环游，不计方向，有多少种？',
            en: 'A round trip through 4 towns: how many different ones are there if the direction does not matter?'
          },
          options: [{ de: '24', zh: '24', en: '24' }, { de: '4', zh: '4', en: '4' }, { de: '3', zh: '3', en: '3' }],
          answer: 2,
          explain: {
            de: '3 · 2 · 1 = 6 Reihenfolgen, je zwei sind dieselbe Reise rückwärts.',
            zh: '3 · 2 · 1 = 6 种顺序，每两种是同一条路线的正反方向。',
            en: '3 · 2 · 1 = 6 orders, two each are the same trip backwards.'
          }
        },
        {
          q: { de: 'Eine Reise hat keine Kreuzung. Was weiß man über sie?', zh: '一条环游没有交叉。关于它能知道什么？', en: 'A trip has no crossing. What do you know about it?' },
          options: [
            { de: 'Sie könnte die kürzeste sein, muss es aber nicht.', zh: '它可能是最短的，但不一定。', en: 'It could be the shortest but need not be.' },
            { de: 'Sie ist sicher die kürzeste.', zh: '它一定是最短的。', en: 'It is certainly the shortest.' },
            { de: 'Sie ist sicher nicht die kürzeste.', zh: '它一定不是最短的。', en: 'It is certainly not the shortest.' }
          ],
          answer: 0,
          explain: { de: 'Die Reise mit 267 km hatte auch keine.', zh: '267 km 的那条也没有交叉。', en: 'The trip of 267 km had none either.' }
        }
      ]
    }
  ]
});
