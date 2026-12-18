/* E-B11 · Wissen: Die Wechselschaltung / 双控电路 / Two-way switching */
Lab.deep({
  id: 'E-B11',
  lead: {
    de: 'Eine Lampe soll von zwei Stellen aus ein- und ausgeschaltet werden können. Dazu braucht man zwei **Wechselschalter** und zwei Verbindungsdrähte. Die Lampe leuchtet genau dann, wenn beide Schalter auf denselben Draht zeigen – dann ist der [[stromkreis]] geschlossen.',
    zh: '一盏灯要能在两个地方开和关。为此需要两个**单刀双掷开关**和两根连接线。只有当两个开关指向同一根线时灯才亮——这时[[stromkreis]]才是闭合的。',
    en: 'A lamp is to be switched on and off from two places. For this you need two **two-way switches** and two connecting wires. The lamp lights exactly when both switches point to the same wire – then the [[stromkreis|circuit]] is closed.'
  },
  seen: {
    de: `Im Schaltplan siehst du zwei Schalter: den **unteren** (Schalter unten) und den **oberen** (Schalter oben). Jeder hat zwei Stellungen, „links“ und „rechts“. Der Eingang jedes Schalters ist immer mit genau einem der beiden Drähte verbunden – nie mit keinem.

Zuerst standen beide Schalter links, die Lampe war an. Du solltest vorhersagen, was passiert, wenn oben umgeschaltet wird: Die Lampe geht aus. Dann hast du es selbst gemacht:

• Oben im Dunkeln: unten links, oben rechts, die Lampe ist aus. Du hast den oberen Schalter auf links gelegt – beide zeigen auf den linken Draht, die Lampe leuchtet.
• Unten angekommen: beide links, die Lampe ist an. Du hast den unteren Schalter auf rechts gelegt – unten rechts, oben links, die Lampe ist aus.

Alle Möglichkeiten zusammen:

<table><tr><th>unten</th><th>oben</th><th>Lampe</th></tr><tr><td>links</td><td>links</td><td>an</td></tr><tr><td>rechts</td><td>rechts</td><td>an</td></tr><tr><td>links</td><td>rechts</td><td>aus</td></tr><tr><td>rechts</td><td>links</td><td>aus</td></tr></table>

Jeder Schalter hat 2 Stellungen, zusammen sind es 2 · 2 = 4 Kombinationen. In 2 davon leuchtet die Lampe. Aus jeder Kombination gelangst du mit **einem** Umschalten (an einem der beiden Schalter) zu einer Kombination mit dem anderen Zustand.`,
    zh: `在电路图里你看到两个开关：**下面的**（楼下开关）和**上面的**（楼上开关）。每个开关有两个位置：“左”和“右”。每个开关的输入端总是恰好接到两根线中的一根——不会一根都不接。

一开始两个开关都在左边，灯是亮的。你要预测楼上拨动开关会怎样：灯灭了。然后你自己动手做了：

• 在楼上、周围很黑：楼下在左，楼上在右，灯灭。你把楼上开关拨到左边——两个开关都指向左边的线，灯亮了。
• 到了楼下：两个都在左边，灯亮。你把楼下开关拨到右边——楼下在右，楼上在左，灯灭。

所有可能的情况放在一起：

<table><tr><th>楼下</th><th>楼上</th><th>灯</th></tr><tr><td>左</td><td>左</td><td>亮</td></tr><tr><td>右</td><td>右</td><td>亮</td></tr><tr><td>左</td><td>右</td><td>灭</td></tr><tr><td>右</td><td>左</td><td>灭</td></tr></table>

每个开关有 2 个位置，合起来是 2 · 2 = 4 种组合。其中 2 种灯亮。从任何一种组合出发，在两个开关中的**一个**上拨动一次，就会到达灯的状态相反的组合。`,
    en: `In the circuit diagram you see two switches: the **lower** one (switch downstairs) and the **upper** one (switch upstairs). Each has two positions, "left" and "right". The input of each switch is always connected to exactly one of the two wires – never to none.

At first both switches were on the left and the lamp was on. You were to predict what happens when the upper switch is flipped: the lamp goes off. Then you did it yourself:

• Upstairs in the dark: downstairs left, upstairs right, the lamp is off. You put the upper switch to the left – both point to the left wire and the lamp lights up.
• Arrived downstairs: both left, the lamp is on. You put the lower switch to the right – downstairs right, upstairs left, the lamp is off.

All possibilities together:

<table><tr><th>downstairs</th><th>upstairs</th><th>lamp</th></tr><tr><td>left</td><td>left</td><td>on</td></tr><tr><td>right</td><td>right</td><td>on</td></tr><tr><td>left</td><td>right</td><td>off</td></tr><tr><td>right</td><td>left</td><td>off</td></tr></table>

Each switch has 2 positions, so there are 2 · 2 = 4 combinations. In 2 of them the lamp lights. From any combination, **one** flip at one of the two switches leads to a combination with the opposite state.`
  },
  why: {
    de: `Ein Stromkreis ist nur dann geschlossen, wenn es vom einen Pol der Spannungsquelle durch die Lampe bis zum anderen Pol einen durchgehenden Weg aus leitenden Teilen gibt. Bei der Wechselschaltung führt dieser Weg über **einen** der beiden Verbindungsdrähte: Der erste Schalter legt den Strom auf den linken oder den rechten Draht, der zweite Schalter greift sich einen der beiden Drähte wieder ab.

Greift der zweite Schalter denselben Draht ab, auf den der erste den Strom gelegt hat, ist der Weg durchgehend – die Lampe leuchtet. Greift er den anderen Draht ab, endet der Weg an einem Draht, an dem nichts weiterführt – der Stromkreis ist unterbrochen, die Lampe bleibt aus.

Wechselst du an einem der beiden Schalter den Draht, ändert sich genau eine der beiden Seiten: Aus „gleich“ wird „verschieden“ oder umgekehrt. Deshalb kippt der Zustand der Lampe bei **jedem** Umschalten – egal an welchem Schalter und egal in welcher Stellung der andere gerade steht.

Wichtig: Ein Wechselschalter hat keine „Aus“-Stellung. „Links“ heißt nicht „an“ und „rechts“ nicht „aus“. Ob die Lampe leuchtet, hängt immer von **beiden** Schaltern zusammen ab.`,
    zh: `只有当从电源的一极出发，经过灯，直到另一极，存在一条由导体组成的完整通路时，[[stromkreis]]才是闭合的。在双控电路里，这条通路经过两根连接线中的**一根**：第一个开关把电接到左线或右线，第二个开关再从两根线中取回其中一根。

如果第二个开关取回的正是第一个开关接上的那根线，通路就是完整的——灯亮。如果取的是另一根线，通路就停在一根没有继续连下去的线上——电路断开，灯不亮。

在任一个开关上换一根线，两边中恰有一边改变：“相同”变成“不同”，或者反过来。所以**每次**拨动开关，灯的状态都会翻转——不管拨的是哪一个开关，也不管另一个开关此刻在哪个位置。

注意：单刀双掷开关没有“关”的位置。“左”不等于“开”，“右”也不等于“关”。灯亮不亮，总是由**两个**开关合在一起决定的。`,
    en: `A circuit is closed only if there is a continuous path of conducting parts from one pole of the voltage source through the lamp to the other pole. In two-way switching this path runs over **one** of the two connecting wires: the first switch puts the current on the left or the right wire, the second switch picks up one of the two wires again.

If the second switch picks up the same wire the first one put the current on, the path is continuous – the lamp lights. If it picks up the other wire, the path ends at a wire that leads nowhere – the circuit is broken and the lamp stays off.

If you change the wire at one of the two switches, exactly one of the two sides changes: "same" becomes "different" or the other way round. That is why the state of the lamp flips with **every** flip – at whichever switch, and whatever position the other one is in.

Important: a two-way switch has no "off" position. "Left" does not mean "on" and "right" does not mean "off". Whether the lamp lights always depends on **both** switches together.`
  },
  mistakes: [
    {
      claim: { de: '„Links ist an, rechts ist aus – wie bei einem normalen Schalter.“', zh: '“左是开，右是关——和普通开关一样。”', en: '"Left is on, right is off – like an ordinary switch."' },
      fix: {
        de: 'Ein Wechselschalter schaltet nicht aus, er schaltet **um**: Er wählt einen von zwei Drähten. Die Lampe leuchtet bei links-links und bei rechts-rechts. Ein einzelner Schalter allein sagt nichts darüber, ob die Lampe an ist.',
        zh: '单刀双掷开关不是“关”，而是“切换”：它在两根线中选一根。左-左和右-右时灯亮。只看一个开关，无法知道灯是不是亮着。',
        en: 'A two-way switch does not switch off, it switches **over**: it selects one of two wires. The lamp lights at left-left and at right-right. A single switch alone tells you nothing about whether the lamp is on.'
      }
    },
    {
      claim: { de: '„Zwei normale Ein-Aus-Schalter hintereinander tun es auch.“', zh: '“两个普通的通断开关串联起来也行。”', en: '"Two ordinary on-off switches one after the other would do too."' },
      fix: {
        de: 'In Reihe müssen **beide** geschlossen sein, damit die Lampe leuchtet. Ist einer offen, kann der andere das Licht nicht einschalten. Bei der Wechselschaltung dagegen lässt sich der Zustand von jeder Stelle aus ändern.',
        zh: '串联时必须**两个**都闭合灯才亮。只要一个断开，另一个就无法把灯打开。双控电路则可以在任何一处改变灯的状态。',
        en: 'In series **both** must be closed for the lamp to light. If one is open, the other cannot switch the light on. With two-way switching the state can be changed from either place.'
      }
    },
    {
      claim: { de: '„Einer der beiden Drähte ist der Hinweg, der andere der Rückweg des Stroms.“', zh: '“两根线中一根是电流的去路，另一根是回路。”', en: '"One of the two wires is the way there, the other the way back for the current."' },
      fix: {
        de: 'Die beiden Verbindungsdrähte sind gleichwertig. Bei leuchtender Lampe fließt der Strom nur über den **einen** Draht, auf den beide Schalter zeigen; der andere bleibt stromlos. Hin- und Rückleitung zur Quelle laufen über die Lampe und die Zuleitungen.',
        zh: '两根连接线的地位是一样的。灯亮时电流只走两个开关都指向的**那一根**，另一根没有电流。通往电源的去路和回路是经过灯和引线的。',
        en: 'The two connecting wires are equivalent. While the lamp lights, the current runs only over the **one** wire both switches point to; the other carries no current. The way to and from the source runs through the lamp and the supply leads.'
      }
    },
    {
      claim: { de: '„Der obere Schalter ist der Hauptschalter, der untere nur eine Hilfe.“', zh: '“楼上的开关是总开关，楼下的只是辅助。”', en: '"The upper switch is the main switch, the lower one only a helper."' },
      fix: {
        de: 'Beide Schalter sind völlig gleichberechtigt. Du hast gesehen: Oben schaltest du ein, unten wieder aus – es geht aber genauso umgekehrt.',
        zh: '两个开关的地位完全平等。你已经看到：在楼上开灯、在楼下关灯——反过来也完全一样。',
        en: 'The two switches are completely equal. You saw it: switch on upstairs, off again downstairs – and it works just the same the other way round.'
      }
    }
  ],
  life: {
    de: `**Treppenhaus, Flur, Schlafzimmer:** Überall, wo man einen Raum an zwei Stellen betritt, kann eine Wechselschaltung stehen – zum Beispiel an beiden Enden eines Flurs oder an der Tür und am Bett.

**Mehr als zwei Stellen:** Bei drei oder mehr Schaltstellen schaltet man zwischen die beiden Wechselschalter einen **Kreuzschalter**. Er vertauscht die beiden Verbindungsdrähte, ändert also ebenfalls bei jedem Umschalten den Zustand der Lampe.
Im nächsten Experiment geht es um die Reihen- und die Parallelschaltung.`,
    zh: `**楼梯间、走廊、卧室：** 凡是房间有两个入口的地方，都可能装有双控电路——比如走廊的两端，或者门口和床头。

**多于两个控制点：** 有三个或更多控制点时，就在两个单刀双掷开关之间接入一个**交叉开关**。它把两根连接线互换，因此每拨动一次同样会改变灯的状态。
下一个实验研究串联与并联。`,
    en: `**Stairwell, corridor, bedroom:** Wherever a room is entered at two places, two-way switching may be installed – for example at both ends of a corridor, or at the door and at the bed.

**More than two places:** With three or more switching points, a **cross switch** is placed between the two two-way switches. It swaps the two connecting wires and so also changes the state of the lamp with every flip.
The next experiment is about series and parallel circuits.`
  },
  quiz: [
    {
      q: { de: 'Beide Schalter zeigen auf den rechten Draht. Der untere wird umgelegt, danach auch der obere. Wie ist die Lampe nach den beiden Umschaltungen?', zh: '两个开关都指向右边的线。先拨动楼下开关，再拨动楼上开关。两次拨动之后灯怎样？', en: 'Both switches point to the right wire. The lower one is flipped, then the upper one. What is the lamp like after both flips?' },
      options: [
        { de: 'An – beide zeigen wieder auf denselben Draht (links).', zh: '亮——两个又指向同一根线（左）。', en: 'On – both point to the same wire again (left).' },
        { de: 'Aus – nach zwei Umschaltungen ist sie aus.', zh: '灭——拨动两次后灯灭。', en: 'Off – after two flips it is off.' },
        { de: 'An – aber nur, wenn zuerst der obere umgelegt wurde.', zh: '亮——但只有先拨楼上开关才亮。', en: 'On – but only if the upper one was flipped first.' },
        { de: 'Das lässt sich nicht sagen.', zh: '无法判断。', en: 'It cannot be said.' }
      ],
      answer: 0,
      explain: { de: 'Anfangs leuchtet sie (rechts-rechts). Nach dem ersten Umschalten ist sie aus, nach dem zweiten wieder an: links-links. Die Reihenfolge spielt keine Rolle.', zh: '一开始灯亮（右-右）。第一次拨动后灯灭，第二次拨动后又亮：左-左。先后顺序没有影响。', en: 'At first it lights (right-right). After the first flip it is off, after the second it is on again: left-left. The order does not matter.' }
    },
    {
      q: { de: 'Der untere Schalter zeigt auf den linken Draht, der obere auf den rechten. Welcher Satz stimmt?', zh: '楼下开关指向左线，楼上开关指向右线。哪句话正确？', en: 'The lower switch points to the left wire, the upper one to the right wire. Which statement is true?' },
      options: [
        { de: 'Die Lampe ist aus; ein Umschalten an einem der beiden Schalter schaltet sie ein.', zh: '灯灭；拨动任意一个开关一次就能把灯打开。', en: 'The lamp is off; one flip at either switch turns it on.' },
        { de: 'Die Lampe ist aus; nur der obere Schalter kann sie einschalten.', zh: '灯灭；只有楼上开关能把灯打开。', en: 'The lamp is off; only the upper switch can turn it on.' },
        { de: 'Die Lampe ist an, weil jeder Schalter mit einem Draht verbunden ist.', zh: '灯亮，因为每个开关都接着一根线。', en: 'The lamp is on because each switch is connected to a wire.' },
        { de: 'Die Lampe ist aus; beide Schalter müssen umgelegt werden.', zh: '灯灭；两个开关都必须拨动。', en: 'The lamp is off; both switches must be flipped.' }
      ],
      answer: 0,
      explain: { de: 'Links-rechts bedeutet: verschiedene Drähte, Stromkreis unterbrochen. Ein Umschalten – egal an welchem Schalter – macht die Drähte gleich.', zh: '左-右表示：不同的线，电路断开。拨动一次——不论哪个开关——两根线就相同了。', en: 'Left-right means: different wires, circuit broken. One flip – at either switch – makes the wires the same.' }
    },
    {
      q: { de: 'Zwei Wechselschalter sind wie im Experiment geschaltet. In wie vielen der möglichen Schalterkombinationen leuchtet die Lampe?', zh: '两个单刀双掷开关按实验中的方式连接。在所有可能的开关组合中，有几种灯亮？', en: 'Two two-way switches are wired as in the experiment. In how many of the possible switch combinations does the lamp light?' },
      options: [
        { de: 'In 2 von 4.', zh: '4 种中的 2 种。', en: 'In 2 of 4.' },
        { de: 'In 1 von 4.', zh: '4 种中的 1 种。', en: 'In 1 of 4.' },
        { de: 'In 3 von 4.', zh: '4 种中的 3 种。', en: 'In 3 of 4.' },
        { de: 'In 1 von 2.', zh: '2 种中的 1 种。', en: 'In 1 of 2.' }
      ],
      answer: 0,
      explain: { de: 'Sie leuchtet bei links-links und rechts-rechts, also bei 2 der 4 Kombinationen.', zh: '左-左和右-右时灯亮，即 4 种组合中的 2 种。', en: 'It lights at left-left and right-right, so in 2 of the 4 combinations.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 2 * 2, note: 'switch combinations (2 switches x 2 positions)' },
    { v: 2, calc: () => ['ll', 'rr', 'lr', 'rl'].filter(c => c[0] === c[1]).length, note: 'combinations in which the lamp lights' }
  ]
});
