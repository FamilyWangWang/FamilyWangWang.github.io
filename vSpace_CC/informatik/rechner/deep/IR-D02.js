/* IR-D02 · Wissen: Qubits und Quantencomputer */
Lab.deep({
  id: 'IR-D02',
  lead: {
    de: 'Ein [[qubit|Qubit]] kann nicht nur 0 oder 1 sein, sondern eine Überlagerung aus beidem. Man zeichnet es als Pfeil auf einer Kugel. Eine Messung liefert trotzdem nur 0 oder 1, mit Wahrscheinlichkeiten, die der Pfeil festlegt. Quantencomputer drehen viele solcher Pfeile gemeinsam, sodass sich falsche Antworten auslöschen und richtige verstärken.',
    zh: '[[qubit]]不仅可以是 0 或 1，还可以是两者的叠加。人们把它画成球面上的一支箭头。测量时仍只得到 0 或 1，概率由箭头决定。量子计算机让许多这样的箭头一起转动，使错误答案相互抵消，正确答案得到加强。',
    en: 'A [[qubit|qubit]] can be not only 0 or 1 but a superposition of both. It is drawn as an arrow on a sphere. A measurement still gives only 0 or 1, with probabilities fixed by the arrow. Quantum computers turn many such arrows together so that wrong answers cancel and right ones are strengthened.'
  },
  seen: {
    de: 'Winkel des Pfeils und Wahrscheinlichkeit für 1:\n\n<table><tr><th>Winkel</th><th>0°</th><th>60°</th><th>90°</th><th>120°</th><th>180°</th></tr><tr><td>P(1)</td><td>0 %</td><td>25 %</td><td>50 %</td><td>75 %</td><td>100 %</td></tr></table>\n\nSuche nach einer von acht Kisten mit Grovers Verfahren:\n\n<table><tr><th>Runden</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>Trefferchance</td><td>12,5 %</td><td>78,1 %</td><td>94,5 %</td><td>33,0 %</td><td>1,2 %</td><td>54,8 %</td></tr></table>\n\nH, H ergibt sicher 0. H, Messen, H ergibt 0 oder 1 mit je 50 %.',
    zh: '箭头的角度与得到 1 的概率：\n\n<table><tr><th>角度</th><th>0°</th><th>60°</th><th>90°</th><th>120°</th><th>180°</th></tr><tr><td>P(1)</td><td>0 %</td><td>25 %</td><td>50 %</td><td>75 %</td><td>100 %</td></tr></table>\n\n用格罗弗算法在八个箱子中找一个：\n\n<table><tr><th>轮数</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>命中概率</td><td>12.5 %</td><td>78.1 %</td><td>94.5 %</td><td>33.0 %</td><td>1.2 %</td><td>54.8 %</td></tr></table>\n\nH、H 必定得到 0。H、测量、H 得到 0 或 1，各 50 %。',
    en: 'Angle of the arrow and probability of 1:\n\n<table><tr><th>angle</th><th>0°</th><th>60°</th><th>90°</th><th>120°</th><th>180°</th></tr><tr><td>P(1)</td><td>0 %</td><td>25 %</td><td>50 %</td><td>75 %</td><td>100 %</td></tr></table>\n\nSearch for one of eight boxes with Grover’s method:\n\n<table><tr><th>rounds</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>chance of a hit</td><td>12.5 %</td><td>78.1 %</td><td>94.5 %</td><td>33.0 %</td><td>1.2 %</td><td>54.8 %</td></tr></table>\n\nH, H certainly gives 0. H, measure, H gives 0 or 1 with 50 % each.'
  },
  why: {
    de: '**Ist das Qubit nicht einfach unbekannt?** Das wäre die naheliegende Idee: Es ist schon 0 oder 1, wir wissen es nur nicht. Der Versuch mit zwei H-Toren widerlegt das. Eine unbekannte Münze bliebe nach dem zweiten Wurf zufällig. Das Qubit dagegen kehrt sicher zu 0 zurück. Beide Möglichkeiten müssen also wirklich zusammengewirkt haben.\n\n**Was wirkt da zusammen?** Zu jeder Möglichkeit gehört eine **Amplitude**. Das ist eine Zahl, die auch negativ sein kann. Erst ihr Quadrat ist die Wahrscheinlichkeit. Beim zweiten H-Tor treffen sich zwei Wege zur 1, einer mit Plus, einer mit Minus. Sie löschen sich aus, genau wie Wellenberg und Wellental. Die Wege zur 0 haben dasselbe Vorzeichen und verstärken sich. Man nennt das **Interferenz**.\n\n**Warum halbiert sich der Winkel in der Formel?** Oben und unten sind auf der Kugel 180° auseinander, für das Qubit aber völlig verschieden, so wie zwei Richtungen im rechten Winkel. Darum rechnet man mit dem halben Winkel.\n\n**Warum zerstört Messen den Zustand?** Um 0 und 1 zu unterscheiden, muss das Messgerät sich je nach Ergebnis verschieden verhalten. Damit steckt die Information nun auch im Gerät, und die beiden Wege können sich nicht mehr treffen. Dasselbe passiert, wenn ein einzelnes Luftteilchen gegen das Qubit stößt. Deshalb kühlt man viele Quantencomputer auf fast −273 °C und schirmt sie ab.\n\n**Was bringen mehrere Qubits?** Drei Qubits haben acht Amplituden, 300 haben 2³⁰⁰. Das sind mehr, als es Atome im sichtbaren Weltall gibt. Kein gewöhnlicher Computer kann sie alle speichern. Aber Vorsicht: Beim Messen kommt nur **eine** Antwort heraus. Man braucht für jede Aufgabe einen Trick, der die richtige Amplitude groß macht. Solche Tricks kennt man bisher nur für wenige Aufgaben.\n\n**Wie funktioniert Grovers Trick?** Zuerst haben alle Kisten gleich hohe Balken. Eine Runde hat zwei Schritte: Der Balken der gesuchten Kiste wird umgeklappt, dann werden alle Balken am Durchschnitt gespiegelt. Dadurch wächst der gesuchte, die anderen schrumpfen. Man weiß vorher, wie viele Runden nötig sind, und misst genau dann. Eine Runde zu viel, und alles schrumpft wieder.\n\n**Wozu wird man sie einsetzen?** Am aussichtsreichsten sind Moleküle und Werkstoffe, denn die gehorchen selbst den Quantenregeln. So könnte man neue Batterien oder Dünger am Rechner entwerfen. Heutige Geräte haben bis zu rund tausend Qubits, machen aber bei etwa jedem hundertsten bis tausendsten Schritt einen Fehler. Deshalb arbeitet man an Fehlerkorrektur: Viele echte Qubits bilden zusammen ein zuverlässiges.\n\n**Woraus baut man ein Qubit?** Es gibt mehrere Wege. Man kann einzelne geladene Atome im elektrischen Feld schweben lassen und mit Lasern drehen. Man kann winzige Stromkreise aus supraleitendem Metall bauen, in denen der Strom ohne Widerstand schwingt. Auch einzelne Lichtteilchen oder Elektronen eignen sich. Schwebende Atome sind genau, aber langsam. Die Stromkreise sind schnell, verlieren ihren Zustand aber oft schon nach weniger als einer tausendstel Sekunde. Welcher Weg gewinnt, ist offen.\n\n**Und was ist Verschränkung?** Zwei Qubits können einen gemeinsamen Zustand haben, bei dem keines für sich einen eigenen Pfeil besitzt. Misst man beide, ist jedes Ergebnis zufällig, aber beide passen immer zusammen, auch über große Entfernung. Nachrichten lassen sich so nicht verschicken. Für Quantenrechnungen ist die Verschränkung aber unverzichtbar, auch für Grovers Suche mit drei Qubits.',
    zh: '**量子比特不就是“还不知道”吗？** 这是最容易想到的：它早已是 0 或 1，只是我们不知道。用两个 H 门的实验否定了这一点。一枚未知的硬币，再抛一次仍是随机的。量子比特却必定回到 0。所以两种可能性一定真的共同起了作用。\n\n**是什么在共同起作用？** 每种可能性都对应一个**振幅**，它是一个可以为负的数，平方之后才是概率。经过第二个 H 门时，通往 1 的两条路相遇，一正一负，像波峰遇到波谷那样抵消。通往 0 的两条路符号相同，互相加强。这叫**干涉**。\n\n**公式里为什么是角度的一半？** 在球面上，上和下相差 180°；但对量子比特来说，它们完全不同，就像两个互相垂直的方向。所以要用一半的角度计算。\n\n**测量为什么会破坏状态？** 要区分 0 和 1，测量仪器必须根据结果做出不同的反应。于是信息也进入了仪器，两条路就再也无法相遇。哪怕一个空气分子撞上量子比特，也会发生同样的事。所以许多量子计算机要冷却到接近 −273 °C 并加以屏蔽。\n\n**多个量子比特有什么用？** 三个量子比特有八个振幅，300 个有 2³⁰⁰ 个，比可见宇宙中的原子还多，任何普通计算机都存不下。但要当心：测量时只得到**一个**答案。每种任务都需要一个窍门，让正确的振幅变大。目前只有少数任务找到了这样的窍门。\n\n**格罗弗的窍门是怎样的？** 起初所有箱子的柱子一样高。每一轮分两步：先把目标箱子的柱子翻到下面，再让所有柱子以平均值为镜面翻转。结果目标的柱子变高，其他的变矮。需要几轮事先就能算出，到时正好测量。多做一轮，一切又缩回去。\n\n**将来会用来做什么？** 最有希望的是分子和材料，因为它们本身就遵守量子规则。这样也许能在计算机上设计新电池或新肥料。如今的设备最多约有一千个量子比特，但大约每一百到一千步就出一次错。所以人们在研究纠错：用许多真实的量子比特合成一个可靠的。\n\n**量子比特是用什么做的？** 有好几条路。可以让单个带电原子悬浮在电场中，用激光转动它。可以用超导金属做成微小电路，电流在其中无阻力地振荡。单个光子或电子也行。悬浮的原子精确但慢。电路很快，但往往不到千分之一秒就失去状态。哪条路会胜出，还不知道。\n\n**什么是纠缠？** 两个量子比特可以处于一个共同的状态，其中任何一个都没有自己的箭头。测量两者，每个结果都是随机的，但两者总是相互吻合，相隔再远也一样。这并不能用来传送消息。但对量子计算来说，纠缠必不可少，用三个量子比特做的格罗弗搜索也是如此。',
    en: '**Is the qubit not simply unknown?** This would be the obvious idea: it is already 0 or 1, we just do not know it. The experiment with two H gates disproves this. An unknown coin would stay random after the second toss. The qubit, however, certainly returns to 0. So both possibilities must really have acted together.\n\n**What is acting together?** To every possibility belongs an **amplitude**. This is a number that can also be negative. Only its square is the probability. At the second H gate two paths to 1 meet, one with plus, one with minus. They cancel, just like the crest and the trough of a wave. The paths to 0 have the same sign and strengthen each other. This is called **interference**.\n\n**Why is the angle halved in the formula?** Up and down are 180° apart on the sphere, but for the qubit they are completely different, like two directions at right angles. That is why one calculates with half the angle.\n\n**Why does measuring destroy the state?** To distinguish 0 and 1, the measuring device has to behave differently depending on the result. So the information is now in the device too, and the two paths can no longer meet. The same happens if a single air particle hits the qubit. That is why many quantum computers are cooled to almost −273 °C and shielded.\n\n**What is the use of several qubits?** Three qubits have eight amplitudes, 300 have 2³⁰⁰. That is more than there are atoms in the visible universe. No ordinary computer can store them all. But be careful: a measurement gives only **one** answer. For every task a trick is needed that makes the right amplitude large. So far such tricks are known only for a few tasks.\n\n**How does Grover’s trick work?** At first all boxes have bars of the same height. One round has two steps: the bar of the box searched for is flipped over, then all bars are reflected at the average. This makes the wanted one grow and the others shrink. One knows beforehand how many rounds are needed and measures exactly then. One round too many, and everything shrinks again.\n\n**What will they be used for?** Most promising are molecules and materials, because these obey the quantum rules themselves. So new batteries or fertilisers could be designed on the computer. Today’s devices have up to about a thousand qubits but make an error at about every hundredth to thousandth step. That is why people are working on error correction: many real qubits together form one reliable one.\n\n**What is a qubit made of?** There are several ways. One can let single charged atoms float in an electric field and turn them with lasers. One can build tiny circuits of superconducting metal in which the current oscillates without resistance. Single particles of light or electrons are suitable too. Floating atoms are precise but slow. The circuits are fast but often lose their state after less than a thousandth of a second. Which way will win is open.\n\n**And what is entanglement?** Two qubits can have a common state in which neither has an arrow of its own. If both are measured, each result is random, but the two always fit together, even over a large distance. Messages cannot be sent in this way. But for quantum calculations entanglement is indispensable, also for Grover’s search with three qubits.'
  },
  formula: {
    intro: { de: 'Wie viele Runden braucht Grovers Suche?', zh: '格罗弗搜索需要几轮？', en: 'How many rounds does Grover’s search need?' },
    eq: { de: 'k ≈ (π / 4) · √N', zh: 'k ≈ (π / 4) · √N', en: 'k ≈ (π / 4) · √N' },
    read: {
      de: 'Die beste Rundenzahl ist ungefähr pi Viertel mal die Wurzel aus der Zahl der Kisten.',
      zh: '最佳轮数约等于 π/4 乘以箱子数的平方根。',
      en: 'The best number of rounds is about pi over four times the square root of the number of boxes.'
    },
    symbols: [
      ['k', { de: 'Zahl der Runden', zh: '轮数', en: 'number of rounds' }],
      ['N', { de: 'Zahl der Kisten, eine davon ist richtig', zh: '箱子数，其中一个是对的', en: 'number of boxes, one of them is right' }]
    ],
    example: {
      de: 'Eine Million Kisten:\n\n1. √1 000 000 = 1000\n\n2. k ≈ 0,785 · 1000 = 785 Runden\n\n3. Ohne Quantencomputer öffnet man im Mittel 500 000 Kisten.\n\nBei acht Kisten: 0,785 · √8 ≈ 2,2, also zwei Runden, wie im Modell. Der Vorteil ist hier noch klein und wächst mit der Zahl der Kisten.',
      zh: '一百万个箱子：\n\n1. √1 000 000 = 1000\n\n2. k ≈ 0.785 · 1000 = 785 轮\n\n3. 没有量子计算机时，平均要打开 500 000 个箱子。\n\n八个箱子：0.785 · √8 ≈ 2.2，即两轮，和模型一致。这时优势还很小，箱子越多优势越大。',
      en: 'A million boxes:\n\n1. √1,000,000 = 1000\n\n2. k ≈ 0.785 · 1000 = 785 rounds\n\n3. Without a quantum computer one opens 500,000 boxes on average.\n\nWith eight boxes: 0.785 · √8 ≈ 2.2, so two rounds, as in the model. The advantage is still small here and grows with the number of boxes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Quantencomputer probiert alle Lösungen gleichzeitig.“', zh: '“量子计算机同时试遍所有答案。”', en: '"A quantum computer tries all solutions at once."' },
      fix: {
        de: 'Messen liefert nur eine Antwort. Ohne geschickte Interferenz ist sie rein zufällig.',
        zh: '测量只给出一个答案。没有巧妙的干涉，它就纯属随机。',
        en: 'Measuring gives only one answer. Without skilful interference it is purely random.'
      }
    },
    {
      claim: { de: '„Quantencomputer ersetzen bald den Laptop.“', zh: '“量子计算机很快会取代笔记本电脑。”', en: '"Quantum computers will soon replace the laptop."' },
      fix: {
        de: 'Für Texte, Spiele und Videos bringen sie nichts. Sie sind Spezialgeräte für wenige Aufgaben.',
        zh: '写文章、玩游戏、看视频，它们毫无优势。它们是用于少数任务的专用设备。',
        en: 'They are no use for texts, games and videos. They are special devices for a few tasks.'
      }
    },
    {
      claim: { de: '„Ein Qubit speichert unendlich viel.“', zh: '“一个量子比特能存无穷多信息。”', en: '"One qubit stores an infinite amount."' },
      fix: {
        de: 'Der Pfeil hat zwar unendlich viele Richtungen, auslesen kann man aber höchstens ein Bit.',
        zh: '箭头的方向虽有无穷多，但最多只能读出一个比特。',
        en: 'The arrow has infinitely many directions, but at most one bit can be read out.'
      }
    },
    {
      claim: { de: '„50 % heißt: Der Computer weiß es nicht genau.“', zh: '“50 % 就是说计算机不太确定。”', en: '"50 % means the computer is not quite sure."' },
      fix: {
        de: 'Der Zustand ist genau festgelegt, nämlich der Pfeil. Nur das einzelne Messergebnis ist zufällig.',
        zh: '状态是完全确定的，就是那支箭头。随机的只是单次测量结果。',
        en: 'The state is exactly fixed, namely the arrow. Only the single result of a measurement is random.'
      }
    }
  ],
  life: {
    de: '**Kernspintomograf**: Er dreht die Pfeile von Wasserstoffkernen in deinem Körper mit Radiowellen. Das ist dieselbe Physik wie ein Quantentor.\n\n**Atomuhr**: Sie nutzt genau die Folge H, Warten, H. Schon ein winziger Gangfehler verschiebt das Ergebnis. Danach gehen GPS und Handynetze.\n\n**Ausprobieren**: Einige Firmen stellen kleine Quantencomputer ins Internet. Man kann dort kostenlos eigene Schaltungen laufen lassen.\n\n**Abhörsicher**: Wer ein Qubit unterwegs misst, verändert es. Darauf beruhen Leitungen, bei denen man Lauscher bemerkt.',
    zh: '**核磁共振成像**：它用无线电波转动你体内氢原子核的箭头，这和量子门是同一种物理。\n\n**原子钟**：用的正是 H、等待、H 这一顺序。极小的误差也会改变结果。GPS 和手机网络都以它为准。\n\n**亲手试试**：有几家公司把小型量子计算机放到网上，可以免费运行自己的线路。\n\n**防窃听**：谁在途中测量量子比特，就会改变它。利用这一点可以建造能发现偷听者的线路。',
    en: '**MRI scanner**: it turns the arrows of hydrogen nuclei in your body with radio waves. This is the same physics as a quantum gate.\n\n**Atomic clock**: it uses exactly the sequence H, wait, H. Even a tiny error in its running shifts the result. GPS and mobile networks go by it.\n\n**Trying it out**: some companies put small quantum computers on the internet. You can run your own circuits there for free.\n\n**Safe from listening**: whoever measures a qubit on the way changes it. On this rest lines in which eavesdroppers are noticed.'
  },
  quiz: [
    {
      q: { de: 'Wie viele Amplituden braucht man, um 10 Qubits zu beschreiben?', zh: '描述 10 个量子比特需要多少个振幅？', en: 'How many amplitudes are needed to describe 10 qubits?' },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '20', zh: '20', en: '20' }, { de: '1024', zh: '1024', en: '1024' }],
      answer: 2,
      explain: { de: '2¹⁰ = 1024. Jedes weitere Qubit verdoppelt die Zahl.', zh: '2¹⁰ = 1024。每多一个量子比特就翻一倍。', en: '2¹⁰ = 1024. Every further qubit doubles the number.' }
    },
    {
      q: {
        de: 'Eine Möglichkeit hat die Amplitude −0,6. Wie wahrscheinlich ist sie?',
        zh: '某种可能性的振幅是 −0.6。它的概率是多少？',
        en: 'A possibility has the amplitude −0.6. How probable is it?'
      },
      options: [
        { de: '36 %', zh: '36 %', en: '36 %' },
        { de: '60 %', zh: '60 %', en: '60 %' },
        { de: 'gar nicht, sie ist negativ', zh: '不可能，因为是负数', en: 'not at all, it is negative' }
      ],
      answer: 0,
      explain: {
        de: '(−0,6)² = 0,36. Das Vorzeichen zählt erst, wenn sich Wege treffen.',
        zh: '(−0.6)² = 0.36。只有当几条路相遇时，符号才起作用。',
        en: '(−0.6)² = 0.36. The sign counts only when paths meet.'
      }
    },
    {
      q: {
        de: 'Ein Qubit startet bei 0 und durchläuft X, dann H, dann H. Was ergibt die Messung?',
        zh: '量子比特从 0 出发，依次通过 X、H、H。测量结果是什么？',
        en: 'A qubit starts at 0 and passes X, then H, then H. What does the measurement give?'
      },
      options: [
        { de: 'sicher 0', zh: '一定是 0', en: 'certainly 0' },
        { de: 'sicher 1', zh: '一定是 1', en: 'certainly 1' },
        { de: '0 oder 1 mit je 50 %', zh: '0 和 1 各 50 %', en: '0 or 1 with 50 % each' }
      ],
      answer: 1,
      explain: { de: 'X macht aus 0 eine 1, und zwei H heben sich auf.', zh: 'X 把 0 变成 1，两个 H 相互抵消。', en: 'X turns 0 into 1, and two H cancel.' }
    }
  ],
  ledger: [
    { v: 25, calc: () => 100 * Math.sin(Math.PI / 6) ** 2, note: 'rounded' },
    { v: 75, calc: () => 100 * Math.sin(Math.PI / 3) ** 2, note: 'rounded' },
    { v: 12.5, calc: () => 100 / 8, note: undefined },
    { v: 78.1, calc: () => 100 * Math.sin(3 * Math.asin(1 / Math.sqrt(8))) ** 2, note: 'rounded' },
    { v: 94.5, calc: () => 100 * Math.sin(5 * Math.asin(1 / Math.sqrt(8))) ** 2, note: 'rounded' },
    { v: 33, calc: () => 100 * Math.sin(7 * Math.asin(1 / Math.sqrt(8))) ** 2, note: 'rounded' },
    { v: 1.2, calc: () => 100 * Math.sin(9 * Math.asin(1 / Math.sqrt(8))) ** 2, note: 'rounded' },
    { v: 54.8, calc: () => 100 * Math.sin(11 * Math.asin(1 / Math.sqrt(8))) ** 2, note: 'rounded' },
    { v: 785, calc: () => Math.PI / 4 * 1000, note: 'rounded' },
    { v: 2.2, calc: () => Math.PI / 4 * Math.sqrt(8), note: 'rounded' },
    { v: 1024, calc: () => 2 ** 10, note: undefined },
    { v: 36, calc: () => 100 * 0.6 ** 2, note: undefined }
  ]
});
