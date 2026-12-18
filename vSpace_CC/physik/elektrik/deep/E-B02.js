/* E-B02 · Wissen: UND- und ODER-Schaltung / 与电路和或电路 / AND and OR circuits */
Lab.deep({
  id: 'E-B02',
  lead: {
    de: 'Mit zwei [[schalter|Schaltern]] kann man festlegen, **wann** eine Lampe leuchtet. Liegen die Schalter hintereinander ([[reihe]]), leuchtet die Lampe nur, wenn S1 **und** S2 geschlossen sind (UND). Liegen sie nebeneinander ([[parallel]]), leuchtet sie schon, wenn S1 **oder** S2 geschlossen ist (ODER).',
    zh: '用两个[[schalter|开关]]可以决定灯**什么时候**亮。两个开关一个接一个（[[reihe]]）时，只有 S1 **和** S2 都闭合，灯才亮（与）。两个开关并排（[[parallel]]）时，只要 S1 **或** S2 闭合，灯就亮（或）。',
    en: 'With two [[schalter|switches]] you can decide **when** a lamp lights. If the switches lie one after the other ([[reihe|in series]]), the lamp lights only when S1 **and** S2 are closed (AND). If they lie side by side ([[parallel|in parallel]]), it lights as soon as S1 **or** S2 is closed (OR).'
  },
  seen: {
    de: `Auf dem Brett waren eine Flachbatterie (4,5 V), eine Lampe und zwei Schalter. Zuerst lagen die Schalter in Reihe. Du hast alle vier Möglichkeiten ausprobiert, und die Wertetabelle hat sich gefüllt:

<table><tr><th>S1</th><th>S2</th><th>Lampe (UND)</th><th>Lampe (ODER)</th></tr><tr><td>offen</td><td>offen</td><td>aus</td><td>aus</td></tr><tr><td>offen</td><td>zu</td><td>aus</td><td>an</td></tr><tr><td>zu</td><td>offen</td><td>aus</td><td>an</td></tr><tr><td>zu</td><td>zu</td><td>an</td><td>an</td></tr></table>

Bei der **UND-Schaltung** leuchtete die Lampe in nur einem der vier Fälle: wenn beide Schalter zu waren. Bei der **ODER-Schaltung** (Schalter nebeneinander) leuchtete sie in drei von vier Fällen – dunkel blieb sie nur, wenn beide offen waren.

Zum Schluss hast du zwei Schalter vom Typ [[wechselschalter]] ausprobiert (die [[wechselschaltung]]). Jeder hat zwei Stellungen, der Draht oben oder der Draht unten. Die Lampe leuchtete, wenn beide Schalter auf denselben Draht zeigten – in zwei von vier Fällen. Jedes Umlegen eines Schalters hat die Lampe umgeschaltet.`,
    zh: `板上有一个扁电池（4.5 V）、一个灯和两个开关。一开始两个开关是串联的。你试了全部四种情况，真值表也随之填好：

<table><tr><th>S1</th><th>S2</th><th>灯（与）</th><th>灯（或）</th></tr><tr><td>断开</td><td>断开</td><td>灭</td><td>灭</td></tr><tr><td>断开</td><td>闭合</td><td>灭</td><td>亮</td></tr><tr><td>闭合</td><td>断开</td><td>灭</td><td>亮</td></tr><tr><td>闭合</td><td>闭合</td><td>亮</td><td>亮</td></tr></table>

在**与电路**中，四种情况里只有一种灯亮：两个开关都闭合。在**或电路**（两个开关并排）中，四种情况里有三种灯亮——只有两个都断开时，灯才不亮。

最后你试了两个[[wechselschalter]]（[[wechselschaltung]]）。每个开关有两个位置，接上面的导线或下面的导线。两个开关接到同一根导线时灯亮——四种情况里有两种。每拨动一个开关，灯就改变一次亮灭。`,
    en: `On the board there were a flat battery (4.5 V), a lamp and two switches. First the switches were in series. You tried all four possibilities, and the truth table filled up:

<table><tr><th>S1</th><th>S2</th><th>lamp (AND)</th><th>lamp (OR)</th></tr><tr><td>open</td><td>open</td><td>off</td><td>off</td></tr><tr><td>open</td><td>closed</td><td>off</td><td>on</td></tr><tr><td>closed</td><td>open</td><td>off</td><td>on</td></tr><tr><td>closed</td><td>closed</td><td>on</td><td>on</td></tr></table>

In the **AND circuit** the lamp lit in only one of the four cases: when both switches were closed. In the **OR circuit** (switches side by side) it lit in three of the four cases – it stayed dark only when both were open.

Finally you tried two switches of the type [[wechselschalter|two-way switch]] (the [[wechselschaltung|two-way circuit]]). Each has two positions, the upper wire or the lower wire. The lamp lit when both switches pointed to the same wire – in two of the four cases. Every flip of one switch changed the lamp.`
  },
  why: {
    de: `Ein Strom fließt nur, wenn es einen **geschlossenen Weg** von einem Pol der Batterie zum anderen gibt. Alles Weitere folgt aus dieser einen Regel.

**In Reihe** gibt es nur einen einzigen Weg, und er führt durch beide Schalter. Ist einer offen, ist der Weg an dieser Stelle unterbrochen – und damit der ganze Stromkreis. Erst wenn alle Schalter auf dem Weg zu sind, fließt Strom. Das ist die UND-Bedingung.

**Parallel** gibt es zwei Wege: einen über S1, einen über S2. Schon ein geschlossener Weg genügt. Ob der andere offen ist, spielt keine Rolle. Das ist die ODER-Bedingung. Dunkel bleibt die Lampe nur, wenn **beide** Wege unterbrochen sind.

Ein Vergleich: Reihe ist wie ein Flur mit zwei Türen hintereinander – du kommst nur durch, wenn beide offen sind. Parallel ist wie ein Raum mit zwei Türen nebeneinander – eine offene Tür genügt.

Bei der **Wechselschaltung** hat jeder Schalter zwei Anschlüsse, und zwischen den beiden Schaltern laufen zwei Verbindungsdrähte. Der Weg der Batterie zur Lampe ist genau dann geschlossen, wenn beide Schalter auf denselben Draht zeigen. Ändert man nur einen Schalter, zeigen sie nicht mehr auf denselben Draht – oder wieder auf denselben. Deshalb kippt die Lampe bei jedem Umlegen.`,
    zh: `只有当电池的一极到另一极之间有一条**闭合的通路**时，才有电流。其余的一切都由这一条规则推出。

**串联**时只有唯一一条通路，它经过两个开关。只要有一个断开，通路就在这里中断——整个电路也就断了。只有这条路上所有开关都闭合，才有电流。这就是“与”的条件。

**并联**时有两条通路：一条经过 S1，一条经过 S2。只要有一条通路闭合就够了，另一个是否断开无关紧要。这就是“或”的条件。只有**两条**通路都中断，灯才不亮。

打个比方：串联好比走廊里前后两扇门——两扇都开着你才能通过。并联好比一个房间有并排的两扇门——开一扇就够了。

在**双控电路**中，每个开关有两个接线端，两个开关之间有两根连接导线。电池到灯的通路恰好在两个开关接到同一根导线时才闭合。只改变一个开关，它们就不再接同一根导线——或者又接到同一根。所以每拨动一次，灯的状态就翻转一次。`,
    en: `A current flows only if there is a **closed path** from one pole of the battery to the other. Everything else follows from this one rule.

**In series** there is only a single path, and it leads through both switches. If one is open, the path is broken at that point – and so is the whole circuit. Only when all switches on the path are closed does current flow. That is the AND condition.

**In parallel** there are two paths: one through S1, one through S2. One closed path is enough. It does not matter whether the other is open. That is the OR condition. The lamp stays dark only if **both** paths are broken.

A comparison: series is like a corridor with two doors one behind the other – you get through only if both are open. Parallel is like a room with two doors side by side – one open door is enough.

In the **two-way circuit** each switch has two connections, and two connecting wires run between the two switches. The path from the battery to the lamp is closed exactly when both switches point to the same wire. If you change only one switch, they no longer point to the same wire – or they do again. That is why the lamp flips with every flip of a switch.`
  },
  mistakes: [
    {
      claim: { de: '„Bei der ODER-Schaltung leuchtet die Lampe nicht, wenn beide Schalter zu sind.“', zh: '“或电路中两个开关都闭合时，灯不亮。”', en: '"In the OR circuit the lamp does not light when both switches are closed."' },
      fix: {
        de: 'Doch. „Oder“ heißt hier „mindestens einer“, nicht „genau einer“. Mit beiden Schaltern zu gibt es sogar zwei geschlossene Wege, und die Lampe leuchtet. Das zeigt die letzte Zeile der Tabelle.',
        zh: '会亮。这里的“或”表示“至少一个”，不是“恰好一个”。两个开关都闭合时甚至有两条闭合的通路，灯是亮的。表格的最后一行就是这样。',
        en: 'It does. "Or" here means "at least one", not "exactly one". With both switches closed there are even two closed paths, and the lamp lights. The last row of the table shows it.'
      }
    },
    {
      claim: { de: '„Bei der UND-Schaltung leuchtet die Lampe schwächer, wenn nur ein Schalter zu ist.“', zh: '“与电路中只有一个开关闭合时，灯会暗一点地亮。”', en: '"In the AND circuit the lamp glows weakly when only one switch is closed."' },
      fix: {
        de: 'Ein offener Schalter unterbricht den einzigen Weg ganz. Es fließt dann überhaupt kein Strom – die Lampe ist aus, nicht schwach.',
        zh: '断开的开关把唯一的通路完全切断。这时根本没有电流——灯是灭的，而不是微亮。',
        en: 'An open switch breaks the only path completely. Then no current flows at all – the lamp is off, not dim.'
      }
    },
    {
      claim: { de: '„Zwei Schalter nebeneinander (parallel) bedeuten: Beide müssen zu sein.“', zh: '“两个开关并排（并联）意味着两个都必须闭合。”', en: '"Two switches side by side (in parallel) means both have to be closed."' },
      fix: {
        de: 'Das gilt für die Reihe. Bei Parallelschaltung hat der Strom die Wahl zwischen zwei Wegen, ein geschlossener genügt. Merkhilfe: Reihe = UND, parallel = ODER.',
        zh: '这说的是串联。并联时电流可以在两条通路中选择，一条闭合就够了。记忆口诀：串联 = 与，并联 = 或。',
        en: 'That is true for series. In a parallel circuit the current can choose between two paths, one closed path is enough. Memory aid: series = AND, parallel = OR.'
      }
    },
    {
      claim: { de: '„Bei der Wechselschaltung bedeutet die Stellung ‚oben‘ eines Schalters: Lampe an.“', zh: '“双控电路中，某个开关在‘上’的位置就表示灯亮。”', en: '"In the two-way circuit, the \'up\' position of one switch means: lamp on."' },
      fix: {
        de: 'Die Stellung eines einzelnen Schalters sagt nichts. Es kommt nur darauf an, ob beide Schalter auf denselben Draht zeigen. Darum findet man im Treppenhaus oft „Licht an“ mit einem Schalter oben und dem anderen unten – das hängt von der Verdrahtung ab.',
        zh: '单独一个开关的位置说明不了什么。关键只在于两个开关是否接到同一根导线。所以在楼梯间常常能看到灯亮时一个开关在上、另一个在下——这取决于接线。',
        en: 'The position of a single switch says nothing. All that matters is whether both switches point to the same wire. That is why in a stairwell you often find the light on with one switch up and the other down – it depends on the wiring.'
      }
    }
  ],
  life: {
    de: `**UND:** Eine Zweihandschaltung bei einer Presse verlangt, dass **beide** Hände auf zwei Tasten liegen – so kann keine Hand unter die Presse geraten. Eine Waschmaschine startet nur, wenn die Taste gedrückt **und** die Tür geschlossen ist.

**ODER:** Die Innenbeleuchtung im Auto geht an, wenn die Fahrertür **oder** die Beifahrertür geöffnet wird. Eine Klingel lässt sich von der Haustür **oder** von der Gartentür aus betätigen.

**Wechselschaltung:** Im Treppenhaus und in langen Fluren schaltet man das Licht an beiden Enden. Wie man sie richtig verdrahtet, schaust du dir in der nächsten Lektion genauer an.`,
    zh: `**与：** 冲床的双手控制要求**两只**手同时按住两个按钮——这样任何一只手都不会伸到冲床下面。洗衣机只有在按下按钮**并且**门关好时才会启动。

**或：** 打开驾驶座车门**或**副驾驶座车门时，车内灯都会亮。门铃可以在大门**或**花园门处按响。

**双控电路：** 在楼梯间和长走廊里，人们可以在两端开关灯。怎样正确接线，你会在下一课仔细研究。`,
    en: `**AND:** a two-hand control on a press requires **both** hands on two buttons – so no hand can get under the press. A washing machine starts only when the button is pressed **and** the door is shut.

**OR:** the interior light of a car comes on when the driver door **or** the passenger door is opened. A doorbell can be rung from the front door **or** from the garden gate.

**Two-way circuit:** in stairwells and long corridors you switch the light at both ends. How to wire it correctly you will look at more closely in the next lesson.`
  },
  quiz: [
    {
      q: { de: 'Ein Alarm soll nur ausgelöst werden, wenn Fenster A **oder** Fenster B geöffnet wird. Jedes Fenster hat einen Kontakt, der beim Öffnen schließt. Wie schaltet man die beiden Kontakte?', zh: '只要窗 A **或**窗 B 被打开，警报就应响起。每个窗各有一个触点，窗打开时触点闭合。两个触点应怎样连接？', en: 'An alarm should sound if window A **or** window B is opened. Each window has a contact that closes when the window is opened. How do you connect the two contacts?' },
      options: [
        { de: 'parallel', zh: '并联', en: 'in parallel' },
        { de: 'in Reihe', zh: '串联', en: 'in series' },
        { de: 'Sie müssen gar nicht verbunden werden.', zh: '根本不需要连接。', en: 'They need not be connected at all.' }
      ],
      answer: 0,
      explain: { de: 'Parallel bietet dem Strom zwei Wege; ein geschlossener Kontakt genügt. In Reihe würde der Alarm nur auslösen, wenn **beide** Fenster offen sind.', zh: '并联给电流两条通路；一个触点闭合就够了。串联的话，只有**两个**窗都打开警报才会响。', en: 'In parallel the current has two paths; one closed contact is enough. In series the alarm would sound only if **both** windows are open.' }
    },
    {
      q: { de: 'Zwei Schalter liegen in Reihe mit einer Lampe und einer Batterie. Wie viele der vier Schalterstellungen (offen/zu für S1 und S2) lassen die Lampe leuchten?', zh: '两个开关与一个灯、一个电池串联。四种开关位置（S1、S2 各为断开/闭合）中，有几种能让灯亮？', en: 'Two switches are in series with a lamp and a battery. In how many of the four switch positions (open/closed for S1 and S2) does the lamp light?' },
      options: [
        { de: 'in einer', zh: '一种', en: 'in one' },
        { de: 'in zwei', zh: '两种', en: 'in two' },
        { de: 'in drei', zh: '三种', en: 'in three' },
        { de: 'in allen vier', zh: '四种', en: 'in all four' }
      ],
      answer: 0,
      explain: { de: 'Nur wenn S1 **und** S2 geschlossen sind, ist der einzige Weg geschlossen. Bei der ODER-Schaltung wären es drei.', zh: '只有 S1 **和** S2 都闭合，唯一的通路才闭合。或电路则是三种。', en: 'Only when S1 **and** S2 are closed is the single path closed. In the OR circuit it would be three.' }
    },
    {
      q: { de: 'In einer Wechselschaltung zeigen beide Schalter auf denselben Draht, die Lampe leuchtet. Du legst genau einen Schalter um. Was passiert?', zh: '在双控电路中，两个开关接到同一根导线，灯亮。你只拨动其中一个开关。会怎样？', en: 'In a two-way circuit both switches point to the same wire, and the lamp lights. You flip exactly one switch. What happens?' },
      options: [
        { de: 'Die Lampe geht aus.', zh: '灯灭。', en: 'The lamp goes out.' },
        { de: 'Die Lampe bleibt an.', zh: '灯仍亮。', en: 'The lamp stays on.' },
        { de: 'Das hängt davon ab, welchen Schalter man umlegt.', zh: '这取决于拨动哪一个开关。', en: 'It depends on which switch you flip.' }
      ],
      answer: 0,
      explain: { de: 'Danach zeigen die Schalter auf verschiedene Drähte, der Weg ist unterbrochen. Es ist egal, welchen der beiden Schalter man umlegt.', zh: '拨动后两个开关接到不同的导线，通路中断。拨动哪一个开关都一样。', en: 'Afterwards the switches point to different wires and the path is broken. It makes no difference which of the two switches you flip.' }
    }
  ],
  ledger: [
    { v: 4.5, calc: () => 4.5, note: 'battery voltage in V (as shown in the sim)' },
    { v: 4, calc: () => 2 * 2, note: 'switch combinations' },
    { v: 1, calc: () => [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([a, b]) => a && b).length, note: 'AND: cases with lamp on' },
    { v: 3, calc: () => [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([a, b]) => a || b).length, note: 'OR: cases with lamp on' },
    { v: 2, calc: () => [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([a, b]) => a === b).length, note: 'two-way: cases with both on the same wire' }
  ]
});
