/* IR-B03 · Wissen: Automaten */
Lab.deep({
  id: 'IR-B03',
  lead: {
    de: 'Viele Maschinen brauchen kein großes Gedächtnis. Es reicht, wenn sie wissen, in welchem Zustand sie gerade sind. Dann ist für jede Eingabe klar, wie es weitergeht.',
    zh: '许多机器不需要很大的记忆。只要知道自己正处于哪个状态，每种输入之后该怎么办就清楚了。',
    en: 'Many machines need no large memory. It is enough for them to know which state they are in at the moment. Then for every input it is clear what comes next.'
  },
  seen: {
    de: 'Der Getränkeautomat (eine Dose kostet 1,50 €) als Tabelle:\n\n<table><tr><th>Zustand</th><th>50 Cent hinein</th><th>1 Euro hinein</th></tr><tr><td>0 ct</td><td>50 ct</td><td>100 ct</td></tr><tr><td>50 ct</td><td>100 ct</td><td>Dose, dann 0 ct</td></tr><tr><td>100 ct</td><td>Dose, dann 0 ct</td><td>Dose und 50 ct zurück, dann 0 ct</td></tr></table>\n\nDie Ampel lief durch 4 Zustände im Kreis.',
    zh: '饮料机（一罐 1.50 欧元）的表格：\n\n<table><tr><th>状态</th><th>投入 50 分</th><th>投入 1 欧元</th></tr><tr><td>0 分</td><td>50 分</td><td>100 分</td></tr><tr><td>50 分</td><td>100 分</td><td>出饮料，回到 0 分</td></tr><tr><td>100 分</td><td>出饮料，回到 0 分</td><td>出饮料，找回 50 分，回到 0 分</td></tr></table>\n\n红绿灯在 4 个状态之间循环。',
    en: 'The drinks machine (a can costs €1.50) as a table:\n\n<table><tr><th>state</th><th>50 cents in</th><th>1 euro in</th></tr><tr><td>0 ct</td><td>50 ct</td><td>100 ct</td></tr><tr><td>50 ct</td><td>100 ct</td><td>can, then 0 ct</td></tr><tr><td>100 ct</td><td>can, then 0 ct</td><td>can and 50 ct back, then 0 ct</td></tr></table>\n\nThe traffic light ran through 4 states in a circle.'
  },
  why: {
    de: '**Warum genügt so wenig Gedächtnis?** Ob du zwei Münzen zu 50 Cent eingeworfen hast oder eine zu einem Euro: Für die Zukunft macht das keinen Unterschied. Der Zustand fasst alles zusammen, was noch wichtig ist. Den Rest darf die Maschine vergessen.\n\n**Wie findet man die Zustände?** Frag dich bei jeder Situation: Müsste die Maschine ab jetzt anders reagieren als sonst? Wenn ja, ist es ein eigener Zustand. Wenn nein, gehört sie zu einem, den du schon hast.\n\n**Warum zeichnet man Kreise und Pfeile?** Weil man so sofort sieht, was fehlt. Aus jedem Kreis muss für jede Eingabe genau ein Pfeil herausführen. Fehlt einer, weiß die Maschine nicht weiter. Viele Fehler in Geräten sind genau solche vergessenen Pfeile.\n\n**Was wäre so ein vergessener Pfeil?** Jemand drückt am Aufzug „Tür auf“, während er fährt. Oder du ziehst bei der Waschmaschine mitten im Waschen den Stecker. Gute Entwickler gehen jeden Zustand durch und fragen: Was, wenn jetzt etwas Dummes passiert?\n\n**Welche Zustände hat dein Handy?** Gesperrt, entsperrt, im Anruf, im Flugmodus. Derselbe Knopf tut in jedem etwas anderes. Genau daran erkennt man Zustände: gleiche Eingabe, andere Wirkung.\n\n**Was kann ein solcher [[automat_info|Automat]] nicht?** Beliebig weit zählen. Soll er prüfen, ob in einer Rechnung gleich viele Klammern auf- wie zugehen, bräuchte er für jede Anzahl einen eigenen Zustand, also unendlich viele. Dafür nimmt man einen Rechner mit richtigem Speicher.\n\n**Sind Computer dann keine Automaten?** Streng genommen doch: Auch ihr Speicher ist endlich. Schon ein Speicher mit 300 Bit hat aber mehr Zustände, als es im sichtbaren Weltall Atome gibt. Die zeichnet niemand mehr auf.',
    zh: '**为什么只要这么一点记忆就够了？** 你投的是两个 50 分还是一个 1 欧元，对以后没有任何区别。状态把所有还重要的东西都概括了，其余的机器可以忘掉。\n\n**怎样找出状态？** 对每种情形都问自己：从现在起，机器的反应会和别的情形不同吗？如果会，它就是一个单独的状态。如果不会，它就属于你已经有的某个状态。\n\n**为什么要画圆圈和箭头？** 因为这样一眼就能看出缺了什么。从每个圆圈出发，每种输入都必须恰好有一个箭头。缺了一个，机器就不知道怎么办。设备里的许多毛病正是这种被忘掉的箭头。\n\n**被忘掉的箭头是什么样的？** 电梯正在运行，有人按了“开门”。或者洗衣机洗到一半，你拔了插头。好的开发者会逐个检查状态，问自己：如果现在有人做了傻事，会怎样？\n\n**你的手机有哪些状态？** 锁定、解锁、通话中、飞行模式。同一个按键在不同状态下作用不同。这正是状态的标志：输入相同，效果不同。\n\n**这样的[[automat_info|自动机]]不能做什么？** 不能无限地数下去。要检查一个算式里左括号和右括号是否一样多，每个数目都需要一个状态，也就是无穷多个。这要用有真正存储器的计算机。\n\n**那么计算机就不是自动机了吗？** 严格说来也是，因为它的存储器也是有限的。不过只要 300 比特的存储器，状态数就超过可见宇宙中的原子数，没有人能把它们画出来。',
    en: '**Why is so little memory enough?** Whether you inserted two 50-cent coins or one euro coin makes no difference for the future. The state sums up everything that still matters. The machine may forget the rest.\n\n**How do you find the states?** Ask yourself in every situation: from now on, would the machine have to react differently than otherwise? If yes, it is a state of its own. If no, it belongs to one that you already have.\n\n**Why do people draw circles and arrows?** Because you see at once what is missing. From every circle exactly one arrow must lead out for every input. If one is missing, the machine does not know what to do. Many faults in devices are precisely such forgotten arrows.\n\n**What would such a forgotten arrow be?** Someone presses "open door" in a lift while it is moving. Or you pull the plug of the washing machine in the middle of the wash. Good developers go through every state and ask: what if something silly happens now?\n\n**Which states does your phone have?** Locked, unlocked, in a call, in flight mode. The same button does something different in each. This is exactly how you recognise states: same input, different effect.\n\n**What can such an [[automat_info|automaton]] not do?** Count without limit. If it is to check whether a sum has as many opening as closing brackets, it would need a state of its own for every number, that is infinitely many. For that you take a computer with a proper memory.\n\n**Are computers not automata then?** Strictly speaking they are: their memory is finite too. But even a memory of 300 bits has more states than there are atoms in the visible universe. Nobody draws those any more.'
  },
  formula: {
    intro: { de: 'Der ganze Automat ist eine einzige Regel:', zh: '整台自动机就是一条规则：', en: 'The whole automaton is a single rule:' },
    eq: { de: 'neuer Zustand = Tabelle(alter Zustand, Eingabe)', zh: '新状态 = 表格(旧状态, 输入)', en: 'new state = table(old state, input)' },
    read: {
      de: 'Such die Zeile mit dem jetzigen Zustand und die Spalte mit der Eingabe. Dort steht, wie es weitergeht.',
      zh: '找到当前状态所在的行、输入所在的列，那里写着接下来怎样。',
      en: 'Look for the row with the present state and the column with the input. There it says what comes next.'
    },
    symbols: [
      [{ de: 'Zustand', zh: '状态', en: 'state' }, { de: 'das Einzige, was sich die Maschine merkt', zh: '机器唯一记住的东西', en: 'the only thing the machine remembers' }],
      [
        { de: 'Eingabe', zh: '输入', en: 'input' },
        { de: 'was von außen kommt: Münze, Taste, Sensor', zh: '来自外面的：硬币、按键、传感器', en: 'what comes from outside: coin, button, sensor' }
      ]
    ],
    example: {
      de: 'Ein Automat verkauft Kaugummi für 80 Cent. Er nimmt nur 20-Cent-Münzen. Wie viele Zustände braucht er?\n\n1. Mögliche Beträge vor dem Verkauf: 0, 20, 40, 60 Cent\n\n2. Bei 80 Cent kommt der Kaugummi, und er steht wieder auf 0\n\n3. Das sind 80 : 20 = 4 Zustände\n\nSoll er auch 10-Cent-Münzen nehmen, sind es 0, 10, 20, 30, 40, 50, 60, 70, also 8.',
      zh: '一台机器卖 80 分的口香糖，只收 20 分硬币。需要几个状态？\n\n1. 售出之前可能的金额：0、20、40、60 分\n\n2. 到 80 分时，口香糖出来，机器回到 0\n\n3. 所以是 80 : 20 = 4 个状态\n\n如果也收 10 分硬币，就有 0、10、20、30、40、50、60、70，共 8 个。',
      en: 'A machine sells chewing gum for 80 cents. It takes only 20-cent coins. How many states does it need?\n\n1. Possible amounts before the sale: 0, 20, 40, 60 cents\n\n2. At 80 cents the gum comes, and it is back at 0\n\n3. That is 80 : 20 = 4 states\n\nIf it is to take 10-cent coins as well, there are 0, 10, 20, 30, 40, 50, 60, 70, that is 8.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Jede Lampe ist ein Zustand.“', zh: '“每盏灯就是一个状态。”', en: '"Every lamp is a state."' },
      fix: {
        de: 'Rot und Gelb zusammen ist ein eigener Zustand. Es zählt die ganze Situation.',
        zh: '红灯和黄灯一起亮是单独的一个状态。要看整个情形。',
        en: 'Red and amber together is a state of its own. What counts is the whole situation.'
      }
    },
    {
      claim: { de: '„Der Automat merkt sich jede Münze.“', zh: '“机器记得每一枚硬币。”', en: '"The machine remembers every coin."' },
      fix: {
        de: 'Er merkt sich nur die Summe. Wie sie zustande kam, ist vergessen.',
        zh: '它只记得总额，怎么凑成的已经忘了。',
        en: 'It remembers only the total. How it came about is forgotten.'
      }
    },
    {
      claim: { de: '„Bei der Ausgabe ist er im Zustand 150.“', zh: '“出货时它处于 150 状态。”', en: '"When it gives out the can it is in state 150."' },
      fix: {
        de: 'Die Ausgabe passiert auf dem Pfeil, auf dem Weg nach 0. Danach wartet er auf den nächsten Kunden.',
        zh: '出货发生在箭头上，也就是回到 0 的途中。之后它等下一位顾客。',
        en: 'The can is given out on the arrow, on the way to 0. After that it waits for the next customer.'
      }
    }
  ],
  life: {
    de: '**Kugelschreiber.** Zwei Zustände, eine Eingabe: Mine drin, Mine draußen, Knopf. Zeichne ihn mit zwei Kreisen und zwei Pfeilen.\n\n**Zahlenschloss.** Es merkt sich, wie viele Ziffern schon richtig waren. Bei einem Fehler geht es zurück auf 0. Für einen Code mit 4 Ziffern reichen 5 Zustände.\n\n**Spielfigur.** Entwirf einen Wächter: „läuft Streife“, „hört etwas“, „verfolgt“. Was muss passieren, damit er wieder Streife läuft?\n\n**Beobachte eine Fußgängerampel.** Welche Zustände hat sie, und welche Eingaben? Vergiss den Knopf und die Uhr nicht.',
    zh: '**圆珠笔。** 两个状态，一种输入：笔芯缩进、笔芯伸出、按钮。用两个圆圈和两个箭头画出来。\n\n**密码锁。** 它记住已经输对了几位，一出错就回到 0。4 位密码只要 5 个状态。\n\n**游戏角色。** 设计一个守卫：“巡逻”“听到动静”“追赶”。要发生什么，他才会重新去巡逻？\n\n**观察人行横道的红绿灯。** 它有哪些状态，哪些输入？别忘了按钮和时钟。',
    en: '**Ballpoint pen.** Two states, one input: tip in, tip out, button. Draw it with two circles and two arrows.\n\n**Combination lock.** It remembers how many digits have been right so far. At a mistake it goes back to 0. For a code with 4 digits 5 states are enough.\n\n**Game character.** Design a guard: "on patrol", "hears something", "chasing". What has to happen for them to go back on patrol?\n\n**Watch a pedestrian light.** Which states does it have, and which inputs? Do not forget the button and the clock.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Automat nimmt nur 50-Cent-Münzen und verkauft etwas für 2 Euro. Wie viele Zustände braucht er?',
        zh: '一台机器只收 50 分硬币，商品 2 欧元。需要几个状态？',
        en: 'A machine takes only 50-cent coins and sells something for 2 euros. How many states does it need?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }, { de: '200', zh: '200', en: '200' }],
      answer: 1,
      explain: { de: '0, 50, 100 und 150 Cent.', zh: '0、50、100 和 150 分。', en: '0, 50, 100 and 150 cents.' }
    },
    {
      q: { de: 'Woran erkennst du, dass ein Gerät verschiedene Zustände hat?', zh: '怎样看出一台设备有不同的状态？', en: 'How can you tell that a device has different states?' },
      options: [
        { de: 'Es ist teuer.', zh: '它很贵。', en: 'It is expensive.' },
        { de: 'Es hat viele Tasten.', zh: '它有很多按键。', en: 'It has many buttons.' },
        { de: 'Dieselbe Taste bewirkt mal dies, mal das.', zh: '同一个按键有时这样，有时那样。', en: 'The same button sometimes does this, sometimes that.' }
      ],
      answer: 2,
      explain: { de: 'Zum Beispiel der Ein-Aus-Knopf.', zh: '比如开关按钮。', en: 'For example the on-off button.' }
    },
    {
      q: {
        de: 'Eine Drehtür am Schwimmbad (Drehkreuz) ist „gesperrt“ oder „frei“. Eine Münze macht frei, Durchgehen sperrt wieder. Es ist gesperrt, und du drückst dagegen. Was passiert?',
        zh: '游泳馆的旋转闸有“锁定”和“放行”两种状态。投币后放行，通过后又锁定。它现在锁定，你去推它。会怎样？',
        en: 'A turnstile at the swimming pool is "locked" or "free". A coin sets it free, walking through locks it again. It is locked, and you push against it. What happens?'
      },
      options: [
        { de: 'Es bleibt gesperrt.', zh: '仍然锁定。', en: 'It stays locked.' },
        { de: 'Es wird frei.', zh: '变成放行。', en: 'It becomes free.' },
        { de: 'Es ist in keinem Zustand mehr.', zh: '它不处于任何状态了。', en: 'It is no longer in any state.' }
      ],
      answer: 0,
      explain: { de: 'Der Pfeil führt vom Zustand zu sich selbst zurück.', zh: '箭头从这个状态指回它自己。', en: 'The arrow leads from the state back to itself.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 80 / 20, note: '' },
    { v: 8, calc: () => 80 / 10, note: '' },
    { v: 4, calc: () => 200 / 50, note: '' },
    { v: 90.3, calc: () => 300 * Math.log10(2), note: 'power of ten of 2^300, atoms: 80, text only' }
  ]
});
