/* M-B19 · Wissen: Mobile */
Lab.deep({
  id: 'M-B19',
  lead: {
    de: 'Ein Mobile sieht verwickelt aus. Zerlegt man es, bleibt an jeder Stange nur eine einfache Hebelaufgabe übrig.',
    zh: '挂饰看起来很复杂。拆开来看，每根杆上只剩一道简单的杠杆题。',
    en: 'A mobile looks complicated. If you take it apart, only a simple lever task is left at every rod.'
  },
  seen: {
    de: 'Alle Stäbe und Fäden sind im Modell masselos.\n\n<table><tr><th>Stab</th><th>links</th><th>rechts</th><th>Faden von links</th></tr><tr><td>40 cm</td><td>30 g</td><td>10 g</td><td>10 cm</td></tr><tr><td>60 cm</td><td>40 g</td><td>20 g</td><td>20 cm</td></tr><tr><td>60 cm</td><td>60 g</td><td>20 g</td><td>15 cm</td></tr></table>\n\nDas linke Ende trägt immer alles, was darunter hängt: 30 + 10 = 40, dann 40 + 20 = 60.',
    zh: '模型中，所有的杆和线都没有质量。\n\n<table><tr><th>杆</th><th>左</th><th>右</th><th>吊线离左端</th></tr><tr><td>40 cm</td><td>30 g</td><td>10 g</td><td>10 cm</td></tr><tr><td>60 cm</td><td>40 g</td><td>20 g</td><td>20 cm</td></tr><tr><td>60 cm</td><td>60 g</td><td>20 g</td><td>15 cm</td></tr></table>\n\n左端总是承担下面挂着的全部：30 + 10 = 40，然后 40 + 20 = 60。',
    en: 'In the model all rods and threads have no mass.\n\n<table><tr><th>rod</th><th>left</th><th>right</th><th>thread from the left</th></tr><tr><td>40 cm</td><td>30 g</td><td>10 g</td><td>10 cm</td></tr><tr><td>60 cm</td><td>40 g</td><td>20 g</td><td>20 cm</td></tr><tr><td>60 cm</td><td>60 g</td><td>20 g</td><td>15 cm</td></tr></table>\n\nThe left end always carries everything that hangs below it: 30 + 10 = 40, then 40 + 20 = 60.'
  },
  why: {
    de: '**Warum zählt Masse mal Arm?** Eine Kraft dreht umso stärker, je größer sie ist und je weiter weg vom Drehpunkt sie zieht. Das Produkt aus Kraft und Arm heißt **Drehmoment**. Der Ortsfaktor steht auf beiden Seiten und fällt heraus. Deshalb darf man beim Mobile gleich mit Massen rechnen.\n\n**Warum darf man alles darunter zusammenfassen?** Am Stabende zieht nur ein Faden. In Ruhe zieht er genau so stark, wie alles Angehängte zusammen wiegt. Der Stab spürt nur diesen Zug. Ob unten drei Figuren oder eine einzige hängen, macht keinen Unterschied.\n\n**Bleibt der obere Stab auch waagerecht, während der untere kippt?** Nur wenn alles wieder ruht. Während des Kippens werden die Figuren schneller und langsamer, und der Zug im Faden schwankt kurz. Der obere Stab wackelt dann mit. Danach kehrt er in seine Lage zurück.\n\n**Wo fängt man an?** Rechnen kannst du in jeder Reihenfolge, denn jede Gleichung enthält nur Massen, die du schon kennst. Beim Bauen beginnt man unten. Einen Stab kann man erst dann austarieren, wenn alles, was er trägt, schon daran hängt.\n\n**Wohin rückt der Faden?** Immer zur schweren Seite. Die Arme verhalten sich umgekehrt wie die Massen: dreifache Masse, ein Drittel des Arms. Mit dieser Regel prüfst du ein Ergebnis in zwei Sekunden.\n\n**Und das Gewicht der Stäbe?** Ein gleichmäßiger Stab wirkt so, als säße seine ganze Masse in der Mitte. Dort zieht eine dritte Kraft. Wie stark das stört, zeigt die Rechnung unten: Bei einem Stab von 20 g rückt der Faden um 2 cm.\n\n**Warum hängen echte Mobiles so ruhig?** Bei einem geraden Stab, dessen Knoten genau auf der Linie der beiden Enden sitzt, ist das Gleichgewicht heikel. Schon ein winziger Fehler lässt ihn kippen. Biegt man den Draht nach oben, liegt der Aufhängepunkt höher als die Enden. Neigt sich der Bogen nun, wird der Arm auf der gehobenen Seite länger und auf der gesenkten kürzer. Das treibt ihn zurück. Der **Schwerpunkt** liegt unter dem Knoten, wie bei einer Schaukel.',
    zh: '**为什么是质量乘力臂？** 力越大，离支点越远，转动作用就越强。力乘力臂叫做**力矩**。重力常数在两边都有，可以约去。所以算挂饰时，直接用质量就行。\n\n**为什么可以把下面的合在一起？** 杆端只有一根线在拉。静止时，它的拉力正好等于下面所有东西的总重量。杆感觉到的只有这个拉力。下面挂三个还是一个，没有区别。\n\n**下杆倾倒的过程中，上杆也保持水平吗？** 只有全部重新静止之后才是。倾倒时，挂件时快时慢，线的拉力会短暂变化，上杆也跟着晃。之后它会回到原来的位置。\n\n**从哪里开始？** 计算可以按任何顺序，因为每个方程里的质量都是已知的。动手制作则要从下面开始。一根杆要承担的东西全部挂好以后，才能把它调平。\n\n**吊线往哪边移？** 总是往重的一边。力臂与质量成反比：质量是三倍，力臂就是三分之一。用这条规律，两秒钟就能检验结果。\n\n**杆本身的重量呢？** 一根均匀的杆，就好像全部质量都集中在中点。那里多了第三个力。影响有多大，看下面的计算：杆重 20 g 时，吊线要移动 2 cm。\n\n**真实的挂饰为什么挂得那么稳？** 如果杆是直的，线结正好在两端的连线上，这种平衡很难保持，一点点误差就会让它倾倒。把铁丝向上弯，悬挂点就高于两端。这时弧形杆一歪，抬起那边的力臂变长，下沉那边的变短，于是它又被拉回来。**重心**在线结的下方，就像秋千一样。',
    en: '**Why does mass times arm count?** A force turns more strongly the larger it is and the further from the pivot it pulls. The product of force and arm is called **torque**. The gravitational field strength appears on both sides and cancels. That is why you may calculate with masses directly for a mobile.\n\n**Why may everything below be combined?** Only one thread pulls at the end of the rod. At rest it pulls exactly as strongly as everything attached weighs together. The rod only feels this pull. Whether three figures hang below or a single one makes no difference.\n\n**Does the upper rod stay level while the lower one is tipping?** Only once everything is at rest again. During the tipping the figures speed up and slow down, and the pull in the thread varies briefly. The upper rod then wobbles too. Afterwards it returns to its position.\n\n**Where do you start?** You can calculate in any order, because every equation only contains masses you already know. When building, you start at the bottom. A rod can only be balanced once everything it carries is already hanging on it.\n\n**Which way does the thread move?** Always towards the heavy side. The arms are in the inverse ratio of the masses: three times the mass, a third of the arm. With this rule you can check a result in two seconds.\n\n**And the weight of the rods?** A uniform rod acts as if its whole mass sat in the middle. A third force pulls there. The calculation below shows how much this matters: with a rod of 20 g the thread moves by 2 cm.\n\n**Why do real mobiles hang so steadily?** With a straight rod whose knot sits exactly on the line between the two ends, the balance is delicate. Even a tiny error makes it tip. If you bend the wire upwards, the suspension point is higher than the ends. When the arch now tilts, the arm on the raised side gets longer and the one on the lowered side shorter. This drives it back. The **centre of gravity** lies below the knot, as with a swing.'
  },
  formula: {
    intro: { de: 'Für jeden Stab einzeln:', zh: '对每根杆单独列出：', en: 'For each rod on its own:' },
    eq: 'm₁ · a₁ = m₂ · a₂',
    read: {
      de: 'Masse links mal Arm links ist gleich Masse rechts mal Arm rechts.',
      zh: '左边质量乘左边力臂，等于右边质量乘右边力臂。',
      en: 'Mass on the left times arm on the left equals mass on the right times arm on the right.'
    },
    symbols: [
      ['m₁, m₂', { de: 'gesamte Masse am linken und rechten Ende', zh: '左端和右端的总质量', en: 'total mass at the left and right end' }],
      ['a₁, a₂', { de: 'Abstände vom Faden', zh: '到吊线的距离', en: 'distances from the thread' }]
    ],
    example: {
      de: 'Stab 40 cm, links 20 g, rechts 60 g: 20 · 30 = 600 und 60 · 10 = 600. Kurzform für den linken Arm: a₁ = 40 · 60 : (20 + 60) = 30 cm.',
      zh: '杆长 40 cm，左 20 g，右 60 g：20 × 30 = 600，60 × 10 = 600。左力臂的简便算法：a₁ = 40 × 60 ÷ (20 + 60) = 30 cm。',
      en: 'Rod 40 cm, left 20 g, right 60 g: 20 · 30 = 600 and 60 · 10 = 600. Short form for the left arm: a₁ = 40 · 60 : (20 + 60) = 30 cm.'
    },
    deeper: {
      de: 'Nun wiegt derselbe Stab selbst 20 g. Seine Mitte liegt bei 20 cm. Der Faden sitzt a cm vom linken Ende. Links vom Faden ziehen Stern und Stabmitte, rechts der Ball: 20 · a + 20 · (a − 20) = 60 · (40 − a). Daraus wird 100 · a = 2800, also a = 28 cm. Ohne Stabgewicht waren es 30 cm.',
      zh: '现在让同一根杆自己也重 20 g。它的中点在 20 cm 处。吊线离左端 a cm。吊线左边有星星和杆的中点在拉，右边是球：20 × a + 20 × (a − 20) = 60 × (40 − a)。整理得 100 × a = 2800，所以 a = 28 cm。不计杆重时是 30 cm。',
      en: 'Now the same rod itself weighs 20 g. Its middle is at 20 cm. The thread sits a cm from the left end. Star and rod middle pull on the left of the thread, the ball on the right: 20 · a + 20 · (a − 20) = 60 · (40 − a). This becomes 100 · a = 2800, so a = 28 cm. Without the weight of the rod it was 30 cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Faden muss immer in die Mitte.“', zh: '“吊线总要放在正中间。”', en: '“The thread must always be in the middle.”' },
      fix: {
        de: 'Nur bei gleichen Massen an beiden Enden. Sonst rückt er zur schweren Seite.',
        zh: '只有两端质量相同时才是。否则要靠近重的一边。',
        en: 'Only with equal masses at both ends. Otherwise it moves towards the heavy side.'
      }
    },
    {
      claim: {
        de: '„Am oberen Stab zählt nur die Figur, die direkt daran hängt.“',
        zh: '“对上杆来说，只算直接挂在它上面的挂件。”',
        en: '“For the upper rod only the figure hanging directly on it counts.”'
      },
      fix: {
        de: 'Der Faden trägt alles, was darunter kommt. Man muss sämtliche Massen addieren.',
        zh: '那根线承担下面的全部，必须把所有质量加起来。',
        en: 'The thread carries everything below it. You have to add up all the masses.'
      }
    },
    {
      claim: { de: '„Hängt etwas tiefer, zieht es stärker.“', zh: '“挂得越低，拉得越重。”', en: '“If something hangs lower, it pulls harder.”' },
      fix: {
        de: 'Die Länge des Fadens ändert nichts. Entscheidend ist nur der waagerechte Abstand vom Drehpunkt.',
        zh: '线的长短没有影响。重要的只是到支点的水平距离。',
        en: 'The length of the thread changes nothing. Only the horizontal distance from the pivot matters.'
      }
    }
  ],
  life: {
    de: '**Kunst:** Der Amerikaner Alexander Calder machte das Mobile ab den 1930er Jahren berühmt. Seine Bleche schweben an gebogenen Drähten, und ein Lufthauch genügt, um sie zu drehen.\n\n**Waagen:** Die Balkenwaage ist ein Mobile mit gleich langen Armen. Auf einer Laufgewichtswaage bleibt das Gewicht gleich, und man verschiebt den Arm.\n\n**Krane:** Hinten am Turmdrehkran hängt ein schweres Gegengewicht an einem kurzen Arm. Vorn hängt die Last an einem langen.\n\n**Zum Ausprobieren:** Nimm zwei Holzspieße, Faden und Büroklammern als Gewichte. Hänge links eine Klammer an, rechts drei. Schiebe den Faden, bis der Spieß waagerecht hängt, und miss die Arme. Hänge das Ganze danach an den zweiten Spieß. Wie viele Klammern braucht die andere Seite? Bedenke, dass auch der Spieß etwas wiegt.',
    zh: '**艺术：** 美国人亚历山大·考尔德从 20 世纪 30 年代起让动态挂饰出了名。他的金属片悬在弯曲的铁丝上，一丝微风就能让它们转动。\n\n**秤：** 天平就是两臂等长的挂饰。杆秤的秤砣质量不变，改变的是它的力臂。\n\n**塔吊：** 塔吊后面的短臂上装着沉重的配重，前面的长臂上吊着货物。\n\n**动手试试：** 准备两根竹签、线，用回形针当重物。左边挂一个，右边挂三个。移动吊线，直到竹签水平，量出两边的力臂。再把整个挂到第二根竹签上。另一边需要几个回形针？别忘了竹签也有一点重量。',
    en: '**Art:** the American Alexander Calder made the mobile famous from the 1930s on. His metal sheets float on bent wires, and a breath of air is enough to turn them.\n\n**Balances:** a beam balance is a mobile with arms of equal length. On a steelyard the weight stays the same and you move the arm.\n\n**Cranes:** at the back of a tower crane a heavy counterweight hangs on a short arm. At the front the load hangs on a long one.\n\n**Try it out:** take two wooden skewers, thread and paper clips as weights. Hang one clip on the left, three on the right. Move the thread until the skewer hangs level and measure the arms. Then hang the whole thing on the second skewer. How many clips does the other side need? Remember that the skewer weighs something too.'
  },
  quiz: [
    {
      q: {
        de: 'Links hängen 50 g mit 12 cm Arm. Rechts beträgt der Arm 20 cm. Welche Masse hält den masselosen Stab waagerecht?',
        zh: '左边挂 50 g，力臂 12 cm。右边力臂是 20 cm。多大的质量能让这根没有质量的杆保持水平？',
        en: '50 g hang on the left with an arm of 12 cm. On the right the arm is 20 cm. Which mass keeps the massless rod level?'
      },
      options: [{ de: '30 g', zh: '30 g', en: '30 g' }, { de: '50 g', zh: '50 g', en: '50 g' }, { de: '83 g', zh: '83 g', en: '83 g' }],
      answer: 0,
      explain: { de: '50 · 12 = 600, und 600 : 20 = 30.', zh: '50 × 12 = 600，600 ÷ 20 = 30。', en: '50 · 12 = 600, and 600 : 20 = 30.' }
    },
    {
      q: {
        de: 'Du verlängerst nur den Faden, an dem eine Figur hängt. Der Faden ist masselos. Was macht der Stab?',
        zh: '你只把挂着某个挂件的线加长。线没有质量。杆会怎样？',
        en: 'You only lengthen the thread on which a figure hangs. The thread has no mass. What does the rod do?'
      },
      options: [
        { de: 'Er kippt zu dieser Figur.', zh: '向这个挂件倾倒。', en: 'It tips towards this figure.' },
        { de: 'Er kippt von ihr weg.', zh: '向另一边倾倒。', en: 'It tips away from it.' },
        { de: 'Er bleibt, wie er ist.', zh: '保持原样。', en: 'It stays as it is.' }
      ],
      answer: 2,
      explain: { de: 'Masse und waagerechter Arm sind unverändert.', zh: '质量和水平力臂都没有变。', en: 'Mass and horizontal arm are unchanged.' }
    },
    {
      q: {
        de: 'Du willst ein Mobile mit drei Ebenen aus Draht bauen. Welche Stange tarierst du zuerst aus?',
        zh: '你要用铁丝做一个三层挂饰。先调平哪一根杆？',
        en: 'You want to build a mobile with three levels from wire. Which rod do you balance first?'
      },
      options: [
        { de: 'die oberste', zh: '最上面的', en: 'the top one' },
        { de: 'die unterste', zh: '最下面的', en: 'the bottom one' },
        { de: 'die mittlere', zh: '中间的', en: 'the middle one' }
      ],
      answer: 1,
      explain: {
        de: 'Jede Stange kann man erst austarieren, wenn alles unter ihr fertig ist.',
        zh: '只有下面的部分都做好了，才能调平一根杆。',
        en: 'Each rod can only be balanced when everything below it is finished.'
      }
    }
  ],
  ledger: [
    { v: 600, calc: () => 20 * 30, note: '' },
    { v: 30, calc: () => 40 * 60 / 80, note: 'cm' },
    { v: 10, calc: () => 40 * 10 / 40, note: 'cm' },
    { v: 20, calc: () => 60 * 20 / 60, note: 'cm' },
    { v: 15, calc: () => 60 * 20 / 80, note: 'cm' },
    { v: 40, calc: () => 30 + 10, note: 'g' },
    { v: 60, calc: () => 40 + 20, note: 'g' },
    { v: 2800, calc: () => 60 * 40 + 20 * 20, note: '' },
    { v: 100, calc: () => 20 + 20 + 60, note: '' },
    { v: 28, calc: () => 2800 / 100, note: 'cm' },
    { v: 2, calc: () => 30 - 28, note: 'cm' },
    { v: 83, calc: () => 50 * 20 / 12, note: 'g wrong option' }
  ]
});
