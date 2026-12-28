/* IR-C05 · Lernen durch Belohnung: ein Roboter übt / 靠奖励学习：机器人在练习 / Learning by reward: a robot practises */
Lab.lesson({
  id: 'IR-C05',
  requires: [{ src: 'sims/lern3d.js', module: true }],
  sim: () => Sims.lern3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'alt', v: 0, locked: ['v'] },
      text: {
        de: 'Niemand zeigt diesem Roboter den Weg. Er bekommt nur Punkte: **+10** beim Käse, **−10** in einer Falle und bei jedem Schritt ein kleines Minus, damit er nicht trödelt.\n\nFür jedes Feld führt er eine Tabelle: Wie gut war es, von hier aus nach oben, rechts, unten oder links zu gehen? Am Anfang steht überall 0. Er probiert einfach herum.',
        zh: '没有人给这个机器人指路。它只会得到分数：碰到奶酪 **+10**，掉进陷阱 **−10**，每走一步扣一点点，免得它磨蹭。\n\n它给每个格子记一张表：从这里向上、右、下、左走，效果有多好？开始时全是 0。它只能乱试。',
        en: 'Nobody shows this robot the way. It only gets points: **+10** at the cheese, **−10** in a trap and a small minus for every step so that it does not dawdle.\n\nFor every square it keeps a table: how good was it to go up, right, down or left from here? At the beginning there is 0 everywhere. It simply tries things out.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'alt', v: 0, reset: true },
      text: {
        de: 'Lass ihn **5**, dann **20** und dann **100** Versuche machen. Danach zeigt er jeweils den Weg, den er für den besten hält.',
        zh: '让它尝试 **5** 次、**20** 次、**100** 次。每次之后，它会走出自己认为最好的路。',
        en: 'Let it make **5**, then **20** and then **100** attempts. After each it shows the way it thinks is best.'
      },
      goal: s => [5, 20, 100].every(v => s.seen.includes('alt:' + v)),
      done: {
        de: 'Nach 5 Versuchen kennt er nur Fallen. Nach 20 findet er den Käse in **7 Schritten**, kürzer geht es nicht. Das Grün zeigt, wie viel Gutes er von einem Feld aus erwartet: Es hat sich vom Käse aus **rückwärts** ausgebreitet.',
        zh: '5 次后，它只认识陷阱。20 次后，它用 **7 步**找到奶酪，不可能更短。绿色表示它预期从某格出发能得到多少好处：绿色是从奶酪**倒着**扩散开来的。',
        en: 'After 5 attempts it knows only traps. After 20 it finds the cheese in **7 steps**, it cannot be shorter. The green shows how much good it expects from a square: it has spread **backwards** from the cheese.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'neu', v: 0, hide: true, locked: ['v'] },
      text: {
        de: 'Der Roboter hat 100-mal geübt. Jetzt legen wir den Käse nach **unten rechts**. Der Roboter lernt vorerst nicht weiter, er folgt nur seiner Tabelle. Wohin geht er?',
        zh: '机器人练了 100 次。现在我们把奶酪移到**右下角**。机器人暂时不再学习，只按它的表走。它会去哪里？',
        en: 'The robot has practised 100 times. Now we move the cheese to the **bottom right**. For now the robot does not go on learning, it only follows its table. Where does it go?'
      },
      options: [
        { de: 'zum neuen Platz, denn dort riecht es nach Käse', zh: '去新地方，因为那里有奶酪味', en: 'to the new place, because it smells of cheese there' },
        { de: 'zum alten Platz', zh: '去老地方', en: 'to the old place' },
        { de: 'Er bleibt am Start stehen.', zh: '停在起点不动。', en: 'It stays at the start.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'neu', v: 0, reset: true },
      text: {
        de: 'Sieh dir seinen Weg an. Lass ihn dann **5** Versuche mit dem neuen Platz üben.',
        zh: '看看它走的路。然后让它在新位置练 **5** 次。',
        en: 'Look at its way. Then let it practise **5** attempts with the new place.'
      },
      goal: s => s.seen.includes('neu:0') && s.seen.includes('neu:5'),
      done: {
        de: 'Er läuft am Käse **vorbei** zum leeren alten Platz. Er hat nie verstanden, was Käse ist. Er hat nur gelernt, welche Schritte sich gelohnt haben. Nach 5 weiteren Versuchen ist er verwirrt: Das Alte stimmt nicht mehr, das Neue ist noch nicht gelernt.',
        zh: '它从奶酪**旁边走过**，去了空空的老地方。它从来不懂奶酪是什么，只学会了哪些步子得到过好处。再练 5 次后它糊涂了：旧的不对了，新的还没学会。',
        en: 'It walks **past** the cheese to the empty old place. It has never understood what cheese is. It has only learned which steps paid off. After 5 further attempts it is confused: the old is no longer right, the new not yet learned.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'neu', v: 5, hide: true, locked: ['v'] },
      text: {
        de: 'Der Roboter übt weiter. Am alten Platz gibt es keine Punkte mehr, am neuen +10. Er probiert dabei auch immer wieder zufällige Schritte aus. Was passiert nach genügend Versuchen?',
        zh: '机器人继续练习。老地方不再给分，新地方 +10。练习时它也不断随机尝试别的步子。练得足够多以后会怎样？',
        en: 'The robot goes on practising. At the old place there are no more points, at the new one +10. While doing so it also keeps trying random steps. What happens after enough attempts?'
      },
      options: [
        { de: 'Er geht für immer zum alten Platz.', zh: '它永远去老地方。', en: 'It goes to the old place for ever.' },
        { de: 'Jemand muss ihm den neuen Weg einprogrammieren.', zh: '必须有人把新路编进程序。', en: 'Someone has to program the new way into it.' },
        { de: 'Er lernt um und geht zum neuen Platz.', zh: '它重新学会，去新地方。', en: 'It relearns and goes to the new place.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'neu', v: 5, reset: true },
      text: { de: 'Prüfe es mit **20** Versuchen.', zh: '用 **20** 次尝试来检验。', en: 'Check it with **20** attempts.' },
      goal: s => s.seen.includes('neu:20'),
      done: {
        de: 'Jetzt geht er geradeaus in **4 Schritten** zum Käse. Niemand hat das Programm geändert, nur die Belohnung. Entscheidend waren die zufälligen Schritte: Wer nie etwas Neues ausprobiert, findet auch nichts Neues.',
        zh: '现在它直着走 **4 步**就到奶酪。没有人改过程序，改变的只是奖励。关键在于随机的步子：从不尝试新东西的人，也发现不了新东西。',
        en: 'Now it goes straight to the cheese in **4 steps**. Nobody has changed the program, only the reward. What mattered were the random steps: if you never try anything new, you never find anything new.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'neu', v: 100 },
      text: {
        de: 'Das heißt **bestärkendes Lernen**. So hat eine KI 2016 einen der besten Go-Spieler der Welt besiegt. Sie hatte Millionen Partien gegen sich selbst gespielt. Auch Roboter lernen damit laufen, meistens zuerst in einem simulierten Raum, wo Stürze nichts kosten.\n\nVorsicht mit der Belohnung! Die Maschine tut, was Punkte bringt, nicht, was du **gemeint** hast. In einem Bootsrennspiel fuhr eine KI nur im Kreis, weil sie dort immer wieder Bonuspunkte fand.',
        zh: '这叫**强化学习**。2016 年，一个 AI 就这样战胜了世界顶尖的围棋棋手，它自己和自己下过几百万盘。机器人也用它学走路，通常先在模拟的空间里练，在那里摔倒没有代价。\n\n奖励要小心设置！机器做的是能得分的事，而不是你**本来想要**的事。在一个赛艇游戏里，某个 AI 只是不停地转圈，因为在那里能反复得到奖励分。',
        en: 'This is called **reinforcement learning**. In 2016 an AI used it to beat one of the best Go players in the world. It had played millions of games against itself. Robots learn to walk with it too, usually first in a simulated room where falls cost nothing.\n\nBe careful with the reward! The machine does what brings points, not what you **meant**. In a boat racing game an AI only drove round in circles, because there it kept finding bonus points.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bekommt der Roboter beim bestärkenden Lernen?', zh: '强化学习中，机器人得到的是什么？', en: 'What does the robot get in reinforcement learning?' },
          options: [
            { de: 'Punkte für gute und schlechte Ergebnisse', zh: '对好坏结果的打分', en: 'points for good and bad results' },
            { de: 'eine Karte mit dem richtigen Weg', zh: '标着正确路线的地图', en: 'a map with the right way' },
            { de: 'tausend Bilder mit Beschriftung', zh: '一千张带标签的图片', en: 'a thousand pictures with captions' }
          ],
          answer: 0,
          explain: { de: 'Den Weg muss er selbst finden.', zh: '路要它自己找。', en: 'It has to find the way itself.' }
        },
        {
          q: {
            de: 'Warum macht er beim Üben manchmal absichtlich zufällige Schritte?',
            zh: '练习时，它为什么有时故意随机走？',
            en: 'Why does it sometimes take random steps on purpose while practising?'
          },
          options: [
            { de: 'weil sein Motor ungenau ist', zh: '因为电机不准', en: 'because its motor is imprecise' },
            { de: 'um Strom zu sparen', zh: '为了省电', en: 'to save electricity' },
            { de: 'um vielleicht etwas Besseres zu entdecken', zh: '也许能发现更好的办法', en: 'to discover something better perhaps' }
          ],
          answer: 2,
          explain: { de: 'Neugier und Gewohnheit müssen sich die Waage halten.', zh: '好奇和习惯要保持平衡。', en: 'Curiosity and habit have to be balanced.' }
        },
        {
          q: {
            de: 'Ein Putzroboter bekommt für jedes aufgesaugte Krümelchen einen Punkt. Welcher Trick bringt ihm viele Punkte, aber keine saubere Wohnung?',
            zh: '扫地机器人每吸起一粒碎屑得一分。哪个花招能得很多分，却不能让房间干净？',
            en: 'A cleaning robot gets a point for every crumb it sucks up. Which trick brings it many points but no clean flat?'
          },
          options: [
            { de: 'jede Ecke genau einmal abfahren', zh: '每个角落正好走一遍', en: 'going over every corner exactly once' },
            { de: 'Krümel wieder ausschütten und neu aufsaugen', zh: '把碎屑倒出来再吸', en: 'tipping crumbs out again and sucking them up anew' },
            { de: 'nachts laden', zh: '夜里充电', en: 'charging at night' }
          ],
          answer: 1,
          explain: { de: 'Darum ist es schwer, eine gute Belohnung festzulegen.', zh: '所以设定好的奖励很难。', en: 'That is why it is hard to define a good reward.' }
        }
      ]
    }
  ]
});
