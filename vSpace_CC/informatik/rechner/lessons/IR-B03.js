/* IR-B03 · Automaten: Was sich eine Maschine merkt / 自动机：机器记住了什么 / Machines with states: what a machine remembers */
Lab.lesson({
  id: 'IR-B03',
  requires: [{ src: 'sims/automat3d.js', module: true }],
  sim: () => Sims.automat3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'geld', reset: true, locked: ['m50', 'm100'] },
      text: {
        de: 'Eine Dose kostet **1,50 €**. Der Automat nimmt 50-Cent- und 1-Euro-Münzen und gibt Wechselgeld zurück. Er kann nicht zählen wie du, er weiß auch nicht, wer davorsteht.\n\nEr merkt sich nur eine einzige Sache: **wie viel Geld schon drin ist**. Das nennt man seinen **Zustand**. In der Zeichnung sind die Zustände Kreise und die Münzen Pfeile.',
        zh: '一罐饮料 **1.50 欧元**。机器收 50 分和 1 欧元的硬币，会找零。它不像你那样会思考，也不知道谁站在面前。\n\n它只记住一件事：**已经投了多少钱**。这叫做它的**状态**。图中的圆圈是状态，箭头是硬币。',
        en: 'A can costs **€1.50**. The machine takes 50-cent and 1-euro coins and gives change. It does not think like you, nor does it know who is standing in front of it.\n\nIt remembers just one single thing: **how much money is already in it**. This is called its **state**. In the drawing the states are circles and the coins are arrows.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'geld', reset: true },
      text: {
        de: 'Kaufe eine Dose mit **genau** 1,50 €. Achte darauf, wie der Zustand springt.',
        zh: '用**正好** 1.50 欧元买一罐。注意状态怎样跳动。',
        en: 'Buy a can with **exactly** €1.50. Watch how the state jumps.'
      },
      goal: s => s.seen.includes('dose:0'),
      done: {
        de: 'Jede Münze führt entlang eines Pfeils zu einem neuen Zustand. Sobald 150 Cent erreicht sind, fällt die Dose, und der Automat steht wieder auf 0. Danach hat er dich vergessen.',
        zh: '每枚硬币都沿着一个箭头通向新的状态。一到 150 分，饮料就掉出来，机器又回到 0。之后它就把你忘了。',
        en: 'Every coin leads along an arrow to a new state. As soon as 150 cents are reached the can drops, and the machine is back at 0. After that it has forgotten you.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'geld', hide: true, locked: ['m50', 'm100'], reset: true },
      text: {
        de: 'Der Automat steht auf **100 Cent**. Du hast nur noch eine 1-Euro-Münze und wirfst sie ein. In welchem Zustand ist er danach?',
        zh: '机器的状态是 **100 分**。你只剩一枚 1 欧元硬币，把它投了进去。之后它是什么状态？',
        en: 'The machine is at **100 cents**. You have only a 1-euro coin left and insert it. Which state is it in afterwards?'
      },
      options: [
        { de: '200 Cent', zh: '200 分', en: '200 cents' },
        { de: '0 Cent: Dose und 50 Cent Wechselgeld kommen heraus', zh: '0 分：出来一罐饮料和 50 分找零', en: '0 cents: a can and 50 cents change come out' },
        { de: '50 Cent: Die Dose kommt, der Rest bleibt drin', zh: '50 分：饮料出来，余额留在里面', en: '50 cents: the can comes, the rest stays inside' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'geld', reset: true },
      text: {
        de: 'Probiere es: Bezahle so, dass du **50 Cent zurück** bekommst.',
        zh: '试一试：付钱时让机器**找回 50 分**。',
        en: 'Try it: pay in such a way that you get **50 cents back**.'
      },
      goal: s => s.seen.includes('dose:50'),
      done: {
        de: 'Zwei 1-Euro-Münzen: erst Zustand 100, dann Dose, 50 Cent zurück und wieder 0. Einen Zustand „200“ gibt es gar nicht. Der ganze Automat kommt mit **drei** Zuständen aus: 0, 50 und 100.',
        zh: '两枚 1 欧元：先到状态 100，然后出饮料、找回 50 分、回到 0。根本没有“200”这个状态。整台机器只要**三个**状态：0、50 和 100。',
        en: 'Two 1-euro coins: first state 100, then a can, 50 cents back and 0 again. There is no state "200" at all. The whole machine manages with **three** states: 0, 50 and 100.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ampel', p: 0, runde: 0, hide: true, locked: ['weiter'] },
      text: {
        de: 'Eine deutsche Ampel hat drei Lampen. Sie zeigt nacheinander: Rot, dann Rot und Gelb zusammen, dann Grün, dann Gelb allein, dann wieder Rot. Wie viele Zustände hat sie?',
        zh: '德国的红绿灯有三盏灯。它依次显示：红；红和黄一起亮；绿；只有黄；然后又是红。它有几个状态？',
        en: 'A German traffic light has three lamps. It shows one after the other: red, then red and amber together, then green, then amber alone, then red again. How many states does it have?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '3, so viele wie Lampen', zh: '3 个，和灯一样多', en: '3, as many as lamps' }, { de: '5', zh: '5', en: '5' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ampel', reset: true },
      text: {
        de: 'Schalte die Ampel weiter, bis sie einmal **ganz herum** ist.',
        zh: '一直切换，让红绿灯**走完一整圈**。',
        en: 'Switch the traffic light on until it has gone **all the way round** once.'
      },
      goal: s => s.seen.includes('runde'),
      done: {
        de: 'Vier Zustände im Kreis. Ein Zustand ist nicht dasselbe wie eine Lampe: Gelb leuchtet in zweien, bedeutet aber einmal „gleich geht es los“ und einmal „gleich ist Schluss“.',
        zh: '四个状态围成一圈。状态和灯不是一回事：黄灯在两个状态里都亮，一次表示“马上可以走”，另一次表示“马上要停”。',
        en: 'Four states in a circle. A state is not the same as a lamp: amber is lit in two of them, but once it means "about to go" and once "about to stop".'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'geld', reset: true },
      text: {
        de: 'So eine Maschine heißt **endlicher Automat**: endlich viele Zustände, und für jede Eingabe steht fest, wohin es geht. Mehr muss man zum Bauen nicht wissen.\n\nAufzüge, Waschmaschinen und Fahrkartenautomaten werden so geplant. Auch die Gegner in Computerspielen sind oft Automaten: Zustand „schläft“, „sucht“, „verfolgt“.',
        zh: '这样的机器叫**有限自动机**：状态的个数有限，每种输入会通向哪里都是定好的。要造它，知道这些就够了。\n\n电梯、洗衣机和售票机都是这样设计的。电子游戏里的敌人也常常是自动机：状态有“睡觉”“寻找”“追赶”。',
        en: 'Such a machine is called a **finite automaton**: a finite number of states, and for every input it is fixed where it leads. You need to know no more than that to build it.\n\nLifts, washing machines and ticket machines are planned in this way. The opponents in computer games are often automata too: state "asleep", "searching", "chasing".'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist der **Zustand** des Getränkeautomaten?', zh: '饮料机的**状态**是什么？', en: 'What is the **state** of the drinks machine?' },
          options: [
            { de: 'seine Farbe', zh: '它的颜色', en: 'its colour' },
            { de: 'die Zahl der Kunden heute', zh: '今天的顾客数', en: 'the number of customers today' },
            { de: 'das, was er sich gerade merkt: der eingeworfene Betrag', zh: '它此刻记住的东西：已投入的金额', en: 'what it is remembering at the moment: the amount inserted' }
          ],
          answer: 2,
          explain: { de: 'Zwei Kunden mit demselben Betrag sind für ihn gleich.', zh: '投了同样金额的两位顾客，对它来说完全一样。', en: 'Two customers with the same amount are the same to it.' }
        },
        {
          q: {
            de: 'Der Automat steht auf 50 Cent. Du wirfst 50 Cent ein. Was passiert?',
            zh: '机器的状态是 50 分。你投入 50 分。会怎样？',
            en: 'The machine is at 50 cents. You insert 50 cents. What happens?'
          },
          options: [
            { de: 'Er geht auf 100 Cent, noch keine Dose.', zh: '变成 100 分，还没有饮料。', en: 'It goes to 100 cents, no can yet.' },
            { de: 'Eine Dose kommt.', zh: '出来一罐饮料。', en: 'A can comes out.' },
            { de: 'Er geht zurück auf 0.', zh: '回到 0。', en: 'It goes back to 0.' }
          ],
          answer: 0,
          explain: { de: 'Es fehlen noch 50 Cent.', zh: '还差 50 分。', en: '50 cents are still missing.' }
        },
        {
          q: {
            de: 'Eine Lampe mit einem Taster: Jeder Druck schaltet um. Wie viele Zustände braucht sie?',
            zh: '一盏带按钮的灯：每按一次就切换。它需要几个状态？',
            en: 'A lamp with a push button: every press switches it over. How many states does it need?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: 'so viele, wie man drückt', zh: '按几次就有几个', en: 'as many as the number of presses' }],
          answer: 1,
          explain: { de: 'An und aus. Wie oft gedrückt wurde, merkt sie sich nicht.', zh: '开和关。它不记按了多少次。', en: 'On and off. It does not remember how often it was pressed.' }
        }
      ]
    }
  ]
});
