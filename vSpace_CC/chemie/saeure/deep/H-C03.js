/* H-C03 · Wissen: Säuren und Basen nach Brønsted / 布朗斯特酸碱理论 / Brønsted acids and bases */
Lab.deep({
  id: 'H-C03',
  lead: {
    de: 'Nach Brønsted ist eine Säure-Base-Reaktion eine **Übergabe**: Die Säure gibt ein [[proton]] H⁺ ab, die Base nimmt es mit einem [[freies_ep|freien Elektronenpaar]] auf. Ob ein Teilchen Säure oder Base ist, zeigt sich also erst im Zusammenspiel mit einem Partner.',
    zh: '按照布朗斯特的观点，酸碱反应就是一次**交接**：酸给出一个[[proton]] H⁺，碱用一对[[freies_ep]]接住它。所以一个粒子是酸还是碱，要看它和哪个伙伴反应才知道。',
    en: 'For Brønsted, an acid–base reaction is a **handover**: the acid gives away a [[proton]] H⁺, and the base takes it with a [[freies_ep|lone pair]]. So whether a particle is an acid or a base only shows when it meets a partner.'
  },
  seen: {
    de: `Im Labor liefen nacheinander vier Reaktionen ab. Das Schema „Protonenübergang“ zeigte die Reaktionsgleichung, zuerst mit zwei Fragezeichen auf der rechten Seite. Im 3D-Bild leuchtete ein Wasserstoffkern rot: das Proton, das gleich wandern sollte. Ein blaues Gebilde zeigte das freie Elektronenpaar, das an der Übergabe beteiligt ist; andere freie Elektronenpaare zeichnet das Bild nicht. Nach dem Knopf **Proton übertragen** wanderte das H⁺ zum Partner, dann rückten die beiden neuen Teilchen auseinander. Das blaue Elektronenpaar saß jetzt bei dem Teilchen, das das Proton abgegeben hatte.

<table><tr><th>Säure</th><th>Base</th><th>Produkte</th></tr><tr><td>HCl</td><td>H₂O</td><td>Cl⁻ und H₃O⁺</td></tr><tr><td>H₂O</td><td>NH₃</td><td>OH⁻ und NH₄⁺</td></tr><tr><td>HCl (Gas)</td><td>NH₃ (Gas)</td><td>Cl⁻ und NH₄⁺</td></tr><tr><td>H₃O⁺</td><td>OH⁻</td><td>H₂O und H₂O</td></tr></table>

Bei der Reaktion von HCl mit NH₃ meldete die Anzeige zusätzlich weißen Rauch aus Ammoniumchlorid. Bei H₃O⁺ und OH⁻ hast du den Schalter **Säure-Base-Paare zeigen** eingeschaltet. Zwei Klammern verbanden dann je eine Säure mit ihrer Base: Paar 1 war H₃O⁺ / H₂O, Paar 2 war H₂O / OH⁻.`,
    zh: `实验室里先后进行了四个反应。“质子转移”示意图给出反应式，起初右边是两个问号。3D 画面中有一个氢核发红光：它就是即将转移的质子。蓝色的形状表示参与交接的那对孤电子对，其他孤电子对图中没有画出。按下**转移质子**按钮后，H⁺ 移向对方，接着两个新粒子彼此分开。这时蓝色的电子对出现在给出质子的那个粒子上。

<table><tr><th>酸</th><th>碱</th><th>产物</th></tr><tr><td>HCl</td><td>H₂O</td><td>Cl⁻ 和 H₃O⁺</td></tr><tr><td>H₂O</td><td>NH₃</td><td>OH⁻ 和 NH₄⁺</td></tr><tr><td>HCl（气体）</td><td>NH₃（气体）</td><td>Cl⁻ 和 NH₄⁺</td></tr><tr><td>H₃O⁺</td><td>OH⁻</td><td>H₂O 和 H₂O</td></tr></table>

HCl 与 NH₃ 反应时，读数栏还提示生成了氯化铵白烟。在 H₃O⁺ 与 OH⁻ 的反应中，你打开了**显示共轭酸碱对**开关。两条连线各把一个酸和它的碱连起来：酸碱对 1 是 H₃O⁺ / H₂O，酸碱对 2 是 H₂O / OH⁻。`,
    en: `Four reactions ran in the lab one after another. The scheme "Proton transfer" showed the reaction equation, at first with two question marks on the right. In the 3D picture one hydrogen nucleus glowed red: the proton that was about to move. A blue shape showed the lone pair involved in the handover; the picture does not draw other lone pairs. After the button **Transfer the proton**, the H⁺ moved to the partner, then the two new particles drew apart. The blue electron pair now sat on the particle that had given away the proton.

<table><tr><th>Acid</th><th>Base</th><th>Products</th></tr><tr><td>HCl</td><td>H₂O</td><td>Cl⁻ and H₃O⁺</td></tr><tr><td>H₂O</td><td>NH₃</td><td>OH⁻ and NH₄⁺</td></tr><tr><td>HCl (gas)</td><td>NH₃ (gas)</td><td>Cl⁻ and NH₄⁺</td></tr><tr><td>H₃O⁺</td><td>OH⁻</td><td>H₂O and H₂O</td></tr></table>

For HCl with NH₃ the readout also reported white smoke of ammonium chloride. For H₃O⁺ and OH⁻ you switched on **Show acid–base pairs**. Two brackets then joined each acid with its base: pair 1 was H₃O⁺ / H₂O, pair 2 was H₂O / OH⁻.`
  },
  why: {
    de: `**Was genau wandert?** Ein Wasserstoffatom besteht im häufigsten Fall nur aus einem Proton im Kern und einem Elektron. Nimmt man das Elektron weg, bleibt das nackte Proton H⁺. In der Säure steckt der Wasserstoff in einer [[elektronenpaarbindung]]. Beim Übergang bleiben **beide** Bindungselektronen bei der Säure, dort wird aus ihnen ein freies Elektronenpaar. Nur der Kern H⁺ zieht um.

**Warum braucht die Base ein freies Elektronenpaar?** Das ankommende Proton bringt kein Elektron mit. Für die neue Bindung muss die Base deshalb beide Elektronen stellen. Das kann sie nur mit einem Elektronenpaar, das noch nicht in einer Bindung steckt.

Stell dir vor, jemand reicht dir einen Ball: Fangen kannst du ihn nur, wenn du eine Hand frei hast. Das freie Elektronenpaar ist diese freie Hand. Auch ein freies Proton schwebt nicht lange allein in der Lösung: Es geht direkt von einem Teilchen zum nächsten.

**Was passiert mit den Ladungen?** Die Säure verliert eine positive Ladung und wird um eins negativer. Die Base bekommt sie und wird um eins positiver. So wird aus HCl das Chlorid-Ion Cl⁻ und aus H₂O das [[oxonium]] H₃O⁺. Die Summe der Ladungen bleibt auf beiden Seiten gleich. Daran kannst du jede Reaktionsgleichung prüfen.

**Ein Teilchen, zwei Rollen:** Wasser hat am O-Atom zwei freie Elektronenpaare und zugleich zwei H-Atome. Es kann deshalb ein Proton aufnehmen (gegenüber HCl) oder eines abgeben (gegenüber NH₃). Solch ein Teilchen heißt [[ampholyt]].

**Säure und Base gehören zusammen:** Was nach der Abgabe von der Säure übrig ist, könnte das Proton wieder aufnehmen, ist also selbst eine Base. Die beiden bilden ein [[saeure_base_paar]]. Da ein abgegebenes Proton immer einen Abnehmer braucht, sind an jeder Reaktion zwei Paare beteiligt.

**Sauer und basisch:** Gibt eine Säure ihr Proton an Wasser ab, entstehen H₃O⁺-Ionen, und die Lösung ist sauer. Nimmt eine Base dem Wasser ein Proton weg, entstehen [[hydroxid|Hydroxid-Ionen]] OH⁻, und die Lösung ist basisch. Treffen beide Ionen aufeinander, bildet sich wieder Wasser: Das ist die [[neutralisation]].`,
    zh: `**到底是什么在移动？** 最常见的氢原子只由核里的一个质子和一个电子组成。拿走电子，就剩下光秃秃的质子 H⁺。在酸分子里，氢是通过[[elektronenpaarbindung]]连着的。转移时，**两个**成键电子都留在酸上，在那里成为一对孤电子对。搬家的只有原子核 H⁺。

**为什么碱需要孤电子对？** 到来的质子没有带电子。所以新键的两个电子必须都由碱提供。只有还没有参与成键的电子对才能做到。

想象有人递给你一个球：只有手空着，你才接得住。孤电子对就是这只空手。质子在溶液里也不会长时间独自漂着：它是从一个粒子直接交给另一个粒子的。

**电荷怎么变？** 酸失去一个正电荷，电荷数减少一个单位。碱得到它，电荷数增加一个单位。于是 HCl 变为氯离子 Cl⁻，H₂O 变为[[oxonium]] H₃O⁺。反应式两边的电荷总和相同。可以用这一点来检查每个反应式。

**一个粒子，两种角色：** 水的氧原子上有两对孤电子对，同时还连着两个氢原子。所以它可以接受质子（对 HCl），也可以给出质子（对 NH₃）。这样的粒子叫做[[ampholyt]]。

**酸和碱是成对的：** 酸给出质子后剩下的部分可以把质子再接回来，因此它本身就是碱。两者构成一个[[saeure_base_paar]]。给出的质子总要有接收者，所以每个反应都涉及两个酸碱对。

**酸性和碱性：** 酸把质子交给水，就生成 H₃O⁺ 离子，溶液呈酸性。碱从水那里夺走质子，就生成[[hydroxid]] OH⁻，溶液呈碱性。这两种离子相遇，又生成水：这就是[[neutralisation]]。`,
    en: `**What exactly moves?** The most common hydrogen atom is just one proton in the nucleus and one electron. Take the electron away and the bare proton H⁺ is left. In the acid, the hydrogen is held by a [[elektronenpaarbindung|covalent bond]]. During the transfer **both** bonding electrons stay with the acid, where they become a lone pair. Only the nucleus H⁺ moves house.

**Why does the base need a lone pair?** The arriving proton brings no electron. So the base has to supply both electrons for the new bond. It can do that only with an electron pair that is not yet used in a bond.

Imagine someone handing you a ball: you can only catch it if you have a hand free. The lone pair is that free hand. Nor does a proton drift alone in the solution for long: it passes directly from one particle to the next.

**What happens to the charges?** The acid loses a positive charge and becomes one unit more negative. The base receives it and becomes one unit more positive. So HCl turns into the chloride ion Cl⁻ and H₂O into the [[oxonium|hydronium ion]] H₃O⁺. The total charge is the same on both sides. You can use this to check every reaction equation.

**One particle, two roles:** water has two lone pairs on its O atom and also two H atoms. So it can take up a proton (from HCl) or give one away (to NH₃). Such a particle is called an [[ampholyt]].

**Acid and base belong together:** what is left of the acid after the handover could take the proton back, so it is a base itself. The two form a [[saeure_base_paar]]. Since a proton that is given away always needs a taker, two pairs are involved in every reaction.

**Acidic and basic:** when an acid gives its proton to water, H₃O⁺ ions form and the solution is acidic. When a base takes a proton from water, [[hydroxid|hydroxide ions]] OH⁻ form and the solution is basic. When these two ions meet, water forms again: that is [[neutralisation]].`
  },
  formula: {
    intro: {
      de: 'Alle vier Reaktionen folgen demselben Muster. Die Ziffern 1 und 2 nummerieren die beiden Säure-Base-Paare.',
      zh: '四个反应都符合同一个模式。数字 1 和 2 是两个共轭酸碱对的编号。',
      en: 'All four reactions follow the same pattern. The digits 1 and 2 number the two acid–base pairs.'
    },
    eq: { de: 'Säure 1 + Base 2 → Base 1 + Säure 2', zh: '酸 1 + 碱 2 → 碱 1 + 酸 2', en: 'acid 1 + base 2 → base 1 + acid 2' },
    read: {
      de: 'Säure eins und Base zwei reagieren zu Base eins und Säure zwei.',
      zh: '酸一和碱二反应，生成碱一和酸二。',
      en: 'Acid one and base two react to give base one and acid two.'
    },
    symbols: [
      [{ de: 'Säure 1', zh: '酸 1', en: 'acid 1' }, { de: 'Protonendonator, z. B. HCl', zh: '质子给予体，如 HCl', en: 'proton donor, e.g. HCl' }],
      [{ de: 'Base 1', zh: '碱 1', en: 'base 1' }, { de: 'Säure 1 ohne das Proton, z. B. Cl⁻', zh: '酸 1 失去质子后的部分，如 Cl⁻', en: 'acid 1 without the proton, e.g. Cl⁻' }],
      [{ de: 'Base 2', zh: '碱 2', en: 'base 2' }, { de: 'Protonenakzeptor, z. B. H₂O', zh: '质子接受体，如 H₂O', en: 'proton acceptor, e.g. H₂O' }],
      [{ de: 'Säure 2', zh: '酸 2', en: 'acid 2' }, { de: 'Base 2 mit dem Proton, z. B. H₃O⁺', zh: '碱 2 得到质子后的粒子，如 H₃O⁺', en: 'base 2 with the proton, e.g. H₃O⁺' }]
    ],
    example: {
      de: `HCl + H₂O → Cl⁻ + H₃O⁺

Paar 1 ist HCl / Cl⁻, Paar 2 ist H₃O⁺ / H₂O. Ladungsprobe: links 0 + 0 = 0, rechts (−1) + (+1) = 0.

H₃O⁺ + OH⁻ → H₂O + H₂O

Hier ist links (+1) + (−1) = 0 und rechts 0 + 0 = 0. Wasser kommt in beiden Paaren vor: einmal als Base (zu H₃O⁺), einmal als Säure (zu OH⁻).`,
      zh: `HCl + H₂O → Cl⁻ + H₃O⁺

酸碱对 1 是 HCl / Cl⁻，酸碱对 2 是 H₃O⁺ / H₂O。检查电荷：左边 0 + 0 = 0，右边 (−1) + (+1) = 0。

H₃O⁺ + OH⁻ → H₂O + H₂O

这里左边是 (+1) + (−1) = 0，右边是 0 + 0 = 0。水在两个酸碱对里都出现：一次作为碱（对应 H₃O⁺），一次作为酸（对应 OH⁻）。`,
      en: `HCl + H₂O → Cl⁻ + H₃O⁺

Pair 1 is HCl / Cl⁻, pair 2 is H₃O⁺ / H₂O. Charge check: left 0 + 0 = 0, right (−1) + (+1) = 0.

H₃O⁺ + OH⁻ → H₂O + H₂O

Here the left side is (+1) + (−1) = 0 and the right side 0 + 0 = 0. Water appears in both pairs: once as a base (of H₃O⁺), once as an acid (of OH⁻).`
    },
    deeper: {
      de: 'Protonen können auch wieder zurückwandern. Die Lektion schreibt einfache Pfeile, das Modell zeigt nur die Hinreaktion. In Wirklichkeit reagiert in einer Ammoniaklösung nur ein kleiner Teil der NH₃-Moleküle mit Wasser; die meisten bleiben unverändert. Man schreibt dafür den Doppelpfeil: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. HCl gibt dagegen in verdünnter Lösung praktisch vollständig Protonen ab.',
      zh: '质子也可以再转移回来。课程里写的是单向箭头，模型只演示了正向反应。实际上，在氨水中只有一小部分 NH₃ 分子与水反应，大多数保持原样。这种情况要写可逆符号：NH₃ + H₂O ⇌ NH₄⁺ + OH⁻。而 HCl 在稀溶液中几乎完全给出质子。',
      en: 'Protons can also move back again. The lesson writes simple arrows, and the model shows only the forward reaction. In reality, only a small part of the NH₃ molecules in an ammonia solution reacts with water; most stay unchanged. This is written with a double arrow: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. HCl in dilute solution, by contrast, gives away its protons practically completely.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei der Reaktion wandert ein ganzes Wasserstoffatom.“', zh: '“反应中转移的是一个完整的氢原子。”', en: '"A whole hydrogen atom moves in the reaction."' },
      fix: {
        de: 'Es wandert nur der Kern H⁺. Das Elektron bleibt zusammen mit dem zweiten Bindungselektron bei der Säure. Deshalb entstehen aus HCl und H₂O Ionen. Würde ein ganzes H-Atom umziehen, hätten sich die Ladungen nicht so verändert.',
        zh: '转移的只是原子核 H⁺。电子和另一个成键电子一起留在酸上。因此 HCl 和 H₂O 反应才生成离子。如果搬走的是整个 H 原子，电荷就不会这样变化。',
        en: 'Only the nucleus H⁺ moves. Its electron stays with the acid, together with the other bonding electron. That is why HCl and H₂O give ions. If a whole H atom moved, the charges would not change in this way.'
      }
    },
    {
      claim: { de: '„Eine Base muss eine OH-Gruppe enthalten.“', zh: '“碱一定含有 OH 基团。”', en: '"A base must contain an OH group."' },
      fix: {
        de: 'Nach Brønsted zählt nur, ob ein Teilchen ein Proton aufnehmen kann. NH₃ hat keine OH-Gruppe und ist trotzdem eine Base. Die OH⁻-Ionen der Ammoniaklösung stammen aus dem Wasser.',
        zh: '按布朗斯特理论，只看一个粒子能不能接受质子。NH₃ 没有 OH 基团，照样是碱。氨水里的 OH⁻ 离子来自水。',
        en: 'For Brønsted all that counts is whether a particle can take up a proton. NH₃ has no OH group and is still a base. The OH⁻ ions in ammonia solution come from the water.'
      }
    },
    {
      claim: { de: '„Ein Stoff ist entweder immer Säure oder immer Base.“', zh: '“一种物质要么永远是酸，要么永远是碱。”', en: '"A substance is either always an acid or always a base."' },
      fix: {
        de: 'Säure und Base sind Rollen in einer Reaktion. Wasser ist gegenüber HCl eine Base und gegenüber NH₃ eine Säure.',
        zh: '酸和碱是在反应中扮演的角色。水对 HCl 来说是碱，对 NH₃ 来说是酸。',
        en: 'Acid and base are roles in a reaction. Water is a base towards HCl and an acid towards NH₃.'
      }
    },
    {
      claim: { de: '„Säure-Base-Reaktionen gibt es nur in Wasser.“', zh: '“酸碱反应只能在水里发生。”', en: '"Acid–base reactions happen only in water."' },
      fix: {
        de: 'HCl-Gas und NH₃-Gas reagieren direkt miteinander. Das Proton geht vom HCl zum NH₃, und die Ionen bilden festes Ammoniumchlorid, das als weißer Rauch zu sehen ist.',
        zh: 'HCl 气体和 NH₃ 气体可以直接反应。质子从 HCl 转给 NH₃，离子结合成固态氯化铵，看上去就是白烟。',
        en: 'HCl gas and NH₃ gas react with each other directly. The proton goes from HCl to NH₃, and the ions form solid ammonium chloride, seen as white smoke.'
      }
    }
  ],
  life: {
    de: `**Putzschrank:** Salmiakgeist ist eine Ammoniaklösung. Er ist basisch, weil NH₃ dem Wasser Protonen wegnimmt. Man benutzt ihn nur bei guter Lüftung.

**Chemiesaal:** Stehen offene Flaschen mit konzentrierter Salzsäure und konzentrierter Ammoniaklösung nebeneinander, entsteht der weiße Rauch aus dem Versuch. Das macht man nur im Abzug.

**Brausepulver:** Es enthält eine feste Säure und oft Natron. Erst im Wasser sprudelt es richtig: Die Säure gibt Protonen ab, die Hydrogencarbonat-Ionen des Natrons nehmen sie auf, und dabei entsteht Kohlenstoffdioxid.

In der nächsten Lektion geht es um „Titrationskurven schwacher Säuren“.`,
    zh: `**清洁柜：** 家用氨水是氨的水溶液。它呈碱性，因为 NH₃ 从水那里夺走质子。使用时必须保持通风。

**化学实验室：** 把打开的浓盐酸瓶和浓氨水瓶放在一起，就会出现实验里的那种白烟。这种操作只能在通风橱里做。

**泡腾粉：** 里面含有一种固体酸，常常还有小苏打。放进水里它才剧烈冒泡：酸给出质子，小苏打的碳酸氢根离子接受质子，同时生成二氧化碳。

下一课是“弱酸的滴定曲线”。`,
    en: `**Cleaning cupboard:** household ammonia is a solution of ammonia in water. It is basic because NH₃ takes protons from the water. It should only be used with good ventilation.

**Chemistry room:** if open bottles of concentrated hydrochloric acid and concentrated ammonia solution stand side by side, the white smoke from the experiment appears. This is done only in a fume cupboard.

**Sherbet powder:** it contains a solid acid and often baking soda. Only in water does it really fizz: the acid gives away protons, the hydrogencarbonate ions of the baking soda take them up, and carbon dioxide forms.

The next lesson is "Titration curves of weak acids".`
  },
  quiz: [
    {
      q: { de: 'In der Reaktion NH₄⁺ + OH⁻ → NH₃ + H₂O: Welches Teilchen ist die Säure?', zh: '在反应 NH₄⁺ + OH⁻ → NH₃ + H₂O 中，哪个粒子是酸？', en: 'In the reaction NH₄⁺ + OH⁻ → NH₃ + H₂O, which particle is the acid?' },
      options: [
        { de: 'NH₄⁺', zh: 'NH₄⁺', en: 'NH₄⁺' },
        { de: 'OH⁻', zh: 'OH⁻', en: 'OH⁻' },
        { de: 'NH₃', zh: 'NH₃', en: 'NH₃' }
      ],
      answer: 0,
      explain: { de: 'Von links nach rechts gelesen gibt NH₄⁺ ein Proton an OH⁻ ab. Es ist also der Protonendonator.', zh: '从左向右看，NH₄⁺ 把一个质子交给 OH⁻，所以它是质子给予体。', en: 'Read from left to right, NH₄⁺ gives a proton to OH⁻. So it is the proton donor.' }
    },
    {
      q: { de: 'Welche beiden Teilchen bilden ein korrespondierendes Säure-Base-Paar?', zh: '下列哪两个粒子构成一个共轭酸碱对？', en: 'Which two particles form a conjugate acid–base pair?' },
      options: [
        { de: 'NH₄⁺ und NH₃', zh: 'NH₄⁺ 和 NH₃', en: 'NH₄⁺ and NH₃' },
        { de: 'H₃O⁺ und OH⁻', zh: 'H₃O⁺ 和 OH⁻', en: 'H₃O⁺ and OH⁻' },
        { de: 'HCl und NH₃', zh: 'HCl 和 NH₃', en: 'HCl and NH₃' }
      ],
      answer: 0,
      explain: { de: 'Ein Paar unterscheidet sich genau um ein Proton. H₃O⁺ und OH⁻ unterscheiden sich um zwei Protonen.', zh: '一个共轭酸碱对只相差一个质子。H₃O⁺ 和 OH⁻ 相差两个质子。', en: 'A pair differs by exactly one proton. H₃O⁺ and OH⁻ differ by two protons.' }
    },
    {
      q: { de: 'Das Ion HSO₄⁻ gibt ein Proton ab. Was bleibt übrig?', zh: 'HSO₄⁻ 离子给出一个质子后，剩下什么？', en: 'The ion HSO₄⁻ gives away a proton. What is left?' },
      options: [
        { de: 'SO₄²⁻', zh: 'SO₄²⁻', en: 'SO₄²⁻' },
        { de: 'SO₄', zh: 'SO₄', en: 'SO₄' },
        { de: 'H₂SO₄', zh: 'H₂SO₄', en: 'H₂SO₄' }
      ],
      answer: 0,
      explain: { de: 'Ein H weniger und die Ladung um eins negativer: aus −1 wird −2. H₂SO₄ entstünde, wenn das Ion ein Proton aufnähme.', zh: '少一个 H，电荷数再减 1：从 −1 变为 −2。如果这个离子接受一个质子，才会生成 H₂SO₄。', en: 'One H fewer and the charge one unit more negative: −1 becomes −2. H₂SO₄ would form if the ion took up a proton.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => -1 + 1, note: 'charge sum of Cl- and H3O+' }
  ]
});
