/* MK-B31 · Wissen: Das Extremalprinzip: Schau auf das Kürzeste, Größte oder Erste */
Lab.deep({
  id: 'MK-B31',
  lead: {
    de: 'Manche Beweise werden kurz, wenn man nicht irgendein Ding betrachtet, sondern ein extremes: das kürzeste Netz, das größte Kind, die kleinste Zahl.',
    zh: '有些证明之所以简短，是因为不看随便哪一个，而看极端的那一个：最短的管线、最高的孩子、最小的数。',
    en: 'Some proofs become short if you do not look at just anything but at something extreme: the shortest network, the tallest child, the smallest number.'
  },
  seen: {
    de: '<table><tr><th>erste Wiese, 5 Brunnen, 5 Häuser</th><th>Länge</th><th>Kreuzungen</th></tr><tr><td>längstes Netz</td><td>312 m</td><td>8</td></tr><tr><td>Netz ohne Kreuzung, nicht das kürzeste</td><td>134 m</td><td>0</td></tr><tr><td>kürzestes der 120 Netze</td><td>133 m</td><td>0</td></tr></table>',
    zh: '<table><tr><th>第一片草地，5 口井，5 栋房子</th><th>长度</th><th>交叉</th></tr><tr><td>最长的管线</td><td>312 m</td><td>8</td></tr><tr><td>没有交叉，但不是最短</td><td>134 m</td><td>0</td></tr><tr><td>120 种连法中最短的</td><td>133 m</td><td>0</td></tr></table>',
    en: '<table><tr><th>first meadow, 5 wells, 5 houses</th><th>length</th><th>crossings</th></tr><tr><td>longest network</td><td>312 m</td><td>8</td></tr><tr><td>network without crossings, not the shortest</td><td>134 m</td><td>0</td></tr><tr><td>shortest of the 120 networks</td><td>133 m</td><td>0</td></tr></table>'
  },
  why: {
    de: '**Warum macht das Entkreuzen kürzer?** Die Rohre AB und CD kreuzen sich im Punkt S. Vorher ist die Länge AS + SB + CS + SD. Nachher verbindet man A mit D und C mit B. In jedem Dreieck ist eine Seite kürzer als die beiden anderen zusammen: AD ist kürzer als AS + SD, und CB ist kürzer als CS + SB. Addiert man beides, steht rechts genau die alte Länge.\n\n**Warum gibt es ein kürzestes Netz?** Das erste Haus hat 5 mögliche Brunnen, das zweite noch 4, dann 3, 2 und 1. Das sind 5 · 4 · 3 · 2 · 1 = 120 Netze. Unter endlich vielen Längen gibt es eine kleinste.\n\n**Warum hat das kürzeste keine Kreuzung?** Hätte es eine, könnte man es entkreuzen und bekäme ein noch kürzeres. Das widerspricht der Wahl.\n\n**Warum muss man „endlich viele“ sagen?** Bei unendlich vielen Dingen kann ein kleinstes fehlen. Unter den positiven Brüchen gibt es keinen kleinsten, denn die Hälfte ist immer noch kleiner. Bei natürlichen Zahlen gibt es dagegen in jeder nicht leeren Menge eine kleinste.\n\n**Warum hört auch das schrittweise Tauschen auf?** Jeder Tausch an einer Kreuzung verkürzt das Netz. Kein Netz kommt also zweimal vor, und spätestens nach 119 Tauschen ist man fertig. Es können zwischendurch aber neue Kreuzungen entstehen. Die Zahl der Kreuzungen wäre als Beweisgröße ungeeignet, die Länge ist die richtige.\n\n**Musterlösung: Freunde im Turnier.** „In einem Turnier spielt jeder genau einmal gegen jeden, ohne Unentschieden. Zeige: Es gibt jemanden, der jeden anderen besiegt hat **oder** jemanden besiegt hat, der diesen anderen besiegte. Wähle eine Person A mit den **meisten** Siegen. Angenommen, B hat gegen A gewonnen, und niemand, den A besiegt hat, gewann gegen B. Dann hat B alle besiegt, die A besiegt hat, und dazu A selbst. B hätte also mehr Siege als A. Das ist ein Widerspruch.“',
    zh: '**为什么解开交叉会变短？** 管子 AB 和 CD 交于点 S。原来的长度是 AS + SB + CS + SD。之后把 A 与 D、C 与 B 相连。在三角形中，一边总比另两边之和短：AD 短于 AS + SD，CB 短于 CS + SB。两式相加，右边正好是原来的长度。\n\n**为什么有最短的管线？** 第一栋房子有 5 口井可选，第二栋还有 4 口，然后是 3、2、1。共 5 × 4 × 3 × 2 × 1 = 120 种连法。有限多个长度里总有最小的。\n\n**为什么最短的没有交叉？** 如果有，就可以解开，得到更短的。这与选择矛盾。\n\n**为什么一定要说“有限多”？** 无穷多个东西里可能没有最小的。正分数中就没有最小的，因为它的一半更小。而自然数的任何非空集合中都有最小的数。\n\n**为什么一步步交换也会停下来？** 每次在交叉处交换，管线都变短。所以没有哪种连法出现两次，最多交换 119 次就结束。不过中间可能出现新的交叉。交叉的个数不适合用来证明，长度才是合适的量。\n\n**标准解答：循环赛。** “循环赛中每两人恰好比赛一次，没有平局。证明：有一个人，对其他每个人，他或者赢了那个人，**或者**赢了某个赢过那个人的人。取胜场**最多**的人 A。假设 B 赢了 A，而 A 赢过的人中没有人赢 B。那么 A 赢过的人 B 全都赢了，另外还赢了 A 本人。于是 B 的胜场比 A 多，矛盾。”',
    en: '**Why does uncrossing make it shorter?** The pipes AB and CD cross at the point S. Before, the length is AS + SB + CS + SD. Afterwards A is joined to D and C to B. In every triangle one side is shorter than the other two together: AD is shorter than AS + SD, and CB is shorter than CS + SB. If you add both, the right side is exactly the old length.\n\n**Why is there a shortest network?** The first house has 5 possible wells, the second still 4, then 3, 2 and 1. That makes 5 · 4 · 3 · 2 · 1 = 120 networks. Among finitely many lengths there is a smallest.\n\n**Why does the shortest have no crossing?** If it had one, you could uncross it and get an even shorter one. That contradicts the choice.\n\n**Why must you say “finitely many”?** Among infinitely many things a smallest can be missing. Among the positive fractions there is no smallest, because half of it is smaller still. Among natural numbers, however, every set that is not empty has a smallest.\n\n**Why does exchanging step by step stop too?** Every exchange at a crossing shortens the network. So no network occurs twice, and after 119 exchanges at the latest you are finished. But new crossings can arise in between. The number of crossings would be unsuitable as a quantity for the proof; the length is the right one.\n\n**Model solution: a tournament.** “In a tournament everybody plays everybody exactly once, without draws. Show: there is somebody who has beaten every other person **or** has beaten somebody who beat that other person. Choose a person A with the **most** wins. Suppose B has beaten A, and nobody whom A has beaten has won against B. Then B has beaten all whom A has beaten, and A as well. So B would have more wins than A. That is a contradiction.”'
  },
  formula: {
    intro: { de: 'Zwei Rohre AB und CD kreuzen sich in S. Nach dem Tausch gilt:', zh: '两根管子 AB 与 CD 交于 S。交换之后：', en: 'Two pipes AB and CD cross at S. After the exchange:' },
    eq: 'AD + CB < AB + CD',
    read: { de: 'Die neuen Rohre sind zusammen kürzer als die alten.', zh: '新管子的总长比旧的短。', en: 'The new pipes together are shorter than the old ones.' },
    symbols: [
      ['AB, CD', { de: 'die gekreuzten Rohre', zh: '交叉的管子', en: 'the crossed pipes' }],
      ['AD, CB', { de: 'die Rohre nach dem Tausch', zh: '交换后的管子', en: 'the pipes after the exchange' }]
    ],
    example: {
      de: 'Quadrat mit Seite 10 m: Diagonalen zusammen 28,3 m, zwei Gegenseiten nur 20 m.',
      zh: '边长 10 m 的正方形：两条对角线共 28.3 m，一组对边只有 20 m。',
      en: 'Square with side 10 m: diagonals together 28.3 m, two opposite sides only 20 m.'
    },
    deeper: {
      de: 'Brunnen und Häuser dürfen dabei nicht zu dritt auf einer Geraden liegen. Sonst können sich Rohre überdecken, ohne sich sauber zu kreuzen. Solche Bedingungen gehören in jeden Beweis.',
      zh: '这里任意三个点（井或房子）不能在一条直线上，否则管子可能重叠，而不是正常交叉。这样的条件在每个证明中都要写明。',
      en: 'No three of the wells and houses may lie on one straight line here. Otherwise pipes can overlap without properly crossing. Such conditions belong in every proof.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ohne Kreuzung ist das Netz am kürzesten.“', zh: '“没有交叉就是最短的。”', en: '“Without crossings the network is the shortest.”' },
      fix: {
        de: 'Nur die Umkehrung stimmt. Auf der ersten Wiese haben 18 Netze keine Kreuzung, aber nur eines ist das kürzeste.',
        zh: '只有反过来才对。第一片草地上有 18 种连法没有交叉，但最短的只有一种。',
        en: 'Only the converse is right. On the first meadow 18 networks have no crossing, but only one is the shortest.'
      }
    },
    {
      claim: { de: '„Jeder Tausch macht das Netz kürzer.“', zh: '“每次交换都会变短。”', en: '“Every exchange makes the network shorter.”' },
      fix: {
        de: 'Sicher ist es nur bei Rohren, die sich kreuzen. Sonst kann es auch länger werden.',
        zh: '只有对交叉的管子才能肯定，否则也可能变长。',
        en: 'It is certain only for pipes that cross. Otherwise it can also get longer.'
      }
    },
    {
      claim: { de: '„Es gibt immer ein kleinstes Ding.“', zh: '“总有一个最小的。”', en: '“There is always a smallest thing.”' },
      fix: {
        de: 'Bei endlich vielen oder bei natürlichen Zahlen ja. Unter den positiven Brüchen gibt es keines.',
        zh: '有限多个，或者是自然数时，是的。正分数中却没有最小的。',
        en: 'For finitely many, or for natural numbers, yes. Among the positive fractions there is none.'
      }
    }
  ],
  life: {
    de: '**Platinen und Leitungen:** Auf einer Leiterplatte sind Kreuzungen teuer. Programme tauschen Verbindungen, solange eine Zielgröße sinkt. Damit das Programm sicher endet, braucht man genau so eine Größe wie die Länge hier.\n\n**Zum Ausprobieren:** Zeichne vier rote und vier blaue Punkte, keine drei auf einer Geraden. Verbinde sie zu Paaren mit vielen Kreuzungen. Entkreuze Schritt für Schritt und miss jedes Mal die Gesamtlänge.\n\n**Aufgabe zum Weiterdenken:** Auf einem Platz stehen 9 Kinder mit Wasserpistolen, alle Abstände sind verschieden. Auf ein Signal spritzt jedes Kind auf das nächste. Zeige: Mindestens ein Kind bleibt trocken. Schau zuerst auf das Paar mit dem kleinsten Abstand.',
    zh: '**电路板与线路：** 电路板上的交叉很费成本。程序不断交换连线，只要某个目标量还在减小。为了保证程序一定结束，就需要像这里的长度那样的量。\n\n**动手试试：** 画四个红点和四个蓝点，任意三点不共线。把它们连成有很多交叉的四对。一步步解开交叉，每次量一量总长度。\n\n**思考题：** 广场上站着 9 个拿水枪的孩子，两两之间的距离都不相同。信号一响，每个孩子喷离自己最近的那个。证明：至少有一个孩子是干的。先看距离最小的那一对。',
    en: '**Circuit boards and lines:** on a circuit board crossings are expensive. Programs exchange connections as long as a target quantity goes down. To be certain that the program ends you need exactly such a quantity as the length here.\n\n**Try it yourself:** draw four red and four blue points, no three on one straight line. Join them in pairs with many crossings. Uncross them step by step and measure the total length each time.\n\n**A problem to think about:** 9 children with water pistols stand in a square, all distances are different. At a signal every child squirts at the nearest one. Show: at least one child stays dry. Look first at the pair with the smallest distance.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Netz mit 6 Brunnen und 6 Häusern: Wie viele Möglichkeiten gibt es?',
        zh: '6 口井和 6 栋房子：有多少种连法？',
        en: 'A network with 6 wells and 6 houses: how many possibilities are there?'
      },
      options: [{ de: '36', zh: '36', en: '36' }, { de: '720', zh: '720', en: '720' }, { de: '120', zh: '120', en: '120' }],
      answer: 1,
      explain: { de: '6 · 5 · 4 · 3 · 2 · 1 = 720.', zh: '6 × 5 × 4 × 3 × 2 × 1 = 720。', en: '6 · 5 · 4 · 3 · 2 · 1 = 720.' }
    },
    {
      q: { de: 'In welcher Menge gibt es **kein** kleinstes Element?', zh: '哪个集合里**没有**最小的元素？', en: 'In which set is there **no** smallest element?' },
      options: [
        { de: 'positive Brüche', zh: '正分数', en: 'positive fractions' },
        { de: 'gerade natürliche Zahlen', zh: '偶自然数', en: 'even natural numbers' },
        { de: 'Primzahlen', zh: '质数', en: 'primes' }
      ],
      answer: 0,
      explain: { de: 'Zu jedem positiven Bruch ist die Hälfte ein kleinerer.', zh: '任何正分数的一半都更小。', en: 'For every positive fraction the half is a smaller one.' }
    },
    {
      q: {
        de: 'In einem Beweis wählst du das größte Element und findest dann ein noch größeres. Was bedeutet das?',
        zh: '证明中你取了最大的元素，然后又找到一个更大的。这说明什么？',
        en: 'In a proof you choose the largest element and then find an even larger one. What does that mean?'
      },
      options: [
        { de: 'Der Beweis ist misslungen.', zh: '证明失败了。', en: 'The proof has failed.' },
        { de: 'Man muss das neue Element wählen.', zh: '应该改取新的元素。', en: 'You have to choose the new element.' },
        { de: 'Die Annahme, die dazu führte, ist falsch.', zh: '导致这一点的假设是错的。', en: 'The assumption that led to it is false.' }
      ],
      answer: 2,
      explain: { de: 'Genau so entsteht der Widerspruch.', zh: '矛盾就是这样产生的。', en: 'This is exactly how the contradiction arises.' }
    }
  ],
  ledger: [
    { v: 120, calc: () => 5 * 4 * 3 * 2, note: '' },
    { v: 119, calc: () => 120 - 1, note: '' },
    { v: 28.3, calc: () => 20 * Math.SQRT2, note: '' },
    { v: 20, calc: () => 2 * 10, note: '' },
    { v: 720, calc: () => 120 * 6, note: '' }
  ]
});
