/* Z-C01 · Wissen: Redoxreaktionen: Elektronen wandern / 氧化还原反应：电子的转移 / Redox reactions: electrons on the move */
Lab.deep({
  id: 'Z-C01',
  lead: {
    de: 'Bei einer [[redoxreaktion]] wandern Elektronen von einem Teilchen zum anderen. Wer Elektronen abgibt, wird oxidiert; wer sie aufnimmt, wird reduziert. Beides geschieht immer zugleich, und die Zahl der abgegebenen Elektronen ist genau so groß wie die Zahl der aufgenommenen.',
    zh: '在[[redoxreaktion]]中，电子从一个粒子转移到另一个粒子。失去电子的被氧化，得到电子的被还原。两个过程总是同时发生，并且失去的电子数和得到的电子数正好相等。',
    en: 'In a [[redoxreaktion]] electrons move from one particle to another. Whatever gives up electrons is oxidised; whatever takes them up is reduced. Both always happen together, and exactly as many electrons are taken up as are given up.'
  },
  seen: {
    de: `Du hast zuerst einen blanken Eisenstreifen über blauer Kupfersulfatlösung CuSO₄ gesehen. Links steht das Becherglas, rechts eine stark vergrößerte Metalloberfläche: dicht gepackte Atome und davor einzelne [[ion]]en im Wasser.

Nach **Eintauchen** überzog sich das Eisen mit **rotbraunem Kupfer**, und die blaue Farbe der Lösung wurde schwächer. Rechts sprangen **2 Elektronen** (gelb) von einem Eisenatom zu einem Cu²⁺-Ion. Das Eisenatom verließ als Fe²⁺-Ion die Oberfläche, das Kupfer-Ion setzte sich als Kupferatom fest.

Dann hast du Kupfer in Silbernitratlösung AgNO₃ getaucht. Auf dem Streifen wuchsen **glitzernde Silberkristalle**, und die Lösung färbte sich leicht bläulich. Rechts gab **ein** Kupferatom 2 Elektronen ab, und **zwei** Ag⁺-Ionen nahmen je eines auf.

Zuletzt kam der umgekehrte Versuch: Silber in Kupfersulfatlösung. Der Streifen blieb blank. In der Versuchstabelle steht dafür ein Minus, für die beiden anderen Versuche ein Plus.

<table><tr><th>Metall</th><th>Lösung</th><th>Ergebnis</th></tr><tr><td>Eisen</td><td>CuSO₄</td><td>+ (Fe + Cu²⁺ → Fe²⁺ + Cu)</td></tr><tr><td>Kupfer</td><td>AgNO₃</td><td>+ (Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag)</td></tr><tr><td>Silber</td><td>CuSO₄</td><td>– (keine Reaktion)</td></tr></table>`,
    zh: `一开始你看到一根光亮的铁条悬在蓝色的硫酸铜溶液 CuSO₄ 上方。左边是烧杯，右边是放大很多倍的金属表面：紧密排列的原子，以及前面水中的一些[[ion]]。

点击**浸入**之后，铁条表面覆盖了一层**红褐色的铜**，溶液的蓝色变浅了。右边有 **2 个电子**（黄色）从一个铁原子跳到一个 Cu²⁺ 离子上。铁原子变成 Fe²⁺ 离子离开表面，铜离子变成铜原子留在表面上。

接着你把铜条浸入硝酸银溶液 AgNO₃。铜条上长出了**闪亮的银晶体**，溶液带上了淡淡的蓝色。右边**一个**铜原子失去 2 个电子，**两个** Ag⁺ 离子各得到一个。

最后是反过来的实验：银放进硫酸铜溶液。银条依然光亮。实验记录表里这一格是减号，另外两个实验是加号。

<table><tr><th>金属</th><th>溶液</th><th>结果</th></tr><tr><td>铁</td><td>CuSO₄</td><td>+ (Fe + Cu²⁺ → Fe²⁺ + Cu)</td></tr><tr><td>铜</td><td>AgNO₃</td><td>+ (Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag)</td></tr><tr><td>银</td><td>CuSO₄</td><td>–（不反应）</td></tr></table>`,
    en: `First you saw a bright iron strip above blue copper sulfate solution CuSO₄. The beaker is on the left, a highly magnified metal surface on the right: closely packed atoms and, in front of them, single [[ion]]s in the water.

After **Dip in**, the iron got coated with **red-brown copper**, and the blue colour of the solution faded. On the right **2 electrons** (yellow) jumped from an iron atom to a Cu²⁺ ion. The iron atom left the surface as an Fe²⁺ ion, and the copper ion settled there as a copper atom.

Then you dipped copper into silver nitrate solution AgNO₃. **Glittering silver crystals** grew on the strip, and the solution turned slightly bluish. On the right **one** copper atom gave up 2 electrons, and **two** Ag⁺ ions took one each.

Last came the reverse test: silver in copper sulfate solution. The strip stayed bright. In the results table this test has a minus, the other two have a plus.

<table><tr><th>Metal</th><th>Solution</th><th>Result</th></tr><tr><td>Iron</td><td>CuSO₄</td><td>+ (Fe + Cu²⁺ → Fe²⁺ + Cu)</td></tr><tr><td>Copper</td><td>AgNO₃</td><td>+ (Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag)</td></tr><tr><td>Silver</td><td>CuSO₄</td><td>– (no reaction)</td></tr></table>`
  },
  why: {
    de: `Ein Atom ist neutral: Es hat gleich viele positive Protonen und negative Elektronen. Gibt ein Eisenatom zwei Elektronen ab, hat es zwei positive Ladungen zu viel und ist ein Fe²⁺-Ion. Nimmt ein Cu²⁺-Ion zwei Elektronen auf, ist die Ladung wieder ausgeglichen: Es ist ein neutrales Kupferatom. Die Atomkerne ändern sich dabei nicht. Aus Eisen wird also **nicht** Kupfer. Das Kupfer war schon vorher da, nur als Ion in der Lösung.

Die Übergabe passiert **an der Oberfläche** des Metalls: Ein Ion muss dicht an das Metall herankommen, dann kann es dort Elektronen aufnehmen. Allein schwimmen Elektronen nicht durch die Lösung. Deshalb siehst du das neue Kupfer und das neue Silber direkt auf dem Streifen.

Früher verstand man unter Oxidation nur eine Reaktion mit Sauerstoff. Verbrennt Magnesium an der Luft, gibt es Elektronen an den Sauerstoff ab. Der neue Begriff passt auf diesen Fall genauso wie auf deine Versuche, in denen gar kein Sauerstoff mitwirkt.

Ein Vergleich: Wenn du einen Ball abgibst, muss ihn jemand fangen. Ein Elektron bleibt bei dieser Reaktion nicht einfach „übrig“. Deshalb gibt es keine [[oxidation]] ohne [[reduktion]]. Man schreibt die beiden trotzdem oft als getrennte **Teilgleichungen**, um die Elektronen zu zählen:

<ul><li>Oxidation: Fe → Fe²⁺ + 2 e⁻</li><li>Reduktion: Cu²⁺ + 2 e⁻ → Cu</li></ul>Addiert man sie, stehen links und rechts 2 e⁻. Sie fallen weg, und es bleibt die Gesamtgleichung.

Auch die Ladung muss stimmen. Beim Eisen-Versuch verschwindet ein Cu²⁺ aus der Lösung, dafür kommt ein Fe²⁺ hinzu: Die Lösung bleibt insgesamt neutral. Die Sulfat-Ionen SO₄²⁻ schwimmen die ganze Zeit mit, ohne sich zu verändern. Deshalb stehen sie nicht in der Gleichung.

Die Namen der Rollen beschreiben, was ein Teilchen **mit dem anderen** tut. Das [[reduktionsmittel]] gibt Elektronen ab und reduziert so seinen Partner; es wird selbst oxidiert. Das [[oxidationsmittel]] nimmt Elektronen auf und oxidiert so seinen Partner; es wird selbst reduziert. Beim Eisen-Versuch ist Fe das Reduktionsmittel und Cu²⁺ das Oxidationsmittel.

Und warum blieb das Silber blank? Metalle halten ihre Elektronen unterschiedlich leicht oder schwer fest. Kupfer gibt Elektronen an Ag⁺-Ionen ab, Silber aber nicht an Cu²⁺-Ionen. Eine Gleichung aufschreiben kann man für beide Richtungen; ob die Reaktion wirklich abläuft, zeigt erst der Versuch.`,
    zh: `原子是电中性的：带正电的质子和带负电的电子一样多。铁原子失去两个电子后，多出两个单位的正电荷，成为 Fe²⁺ 离子。Cu²⁺ 离子得到两个电子后，电荷重新抵消：它成了中性的铜原子。原子核在这个过程中没有改变。所以铁**并没有**变成铜。铜早就存在，只是以离子的形式待在溶液里。

电子的交接发生在金属**表面**：离子必须靠近金属，才能在那里得到电子。电子不会单独在溶液里游动。所以新生成的铜和银就直接出现在金属条上。

以前人们说的氧化只指与氧发生反应。镁在空气中燃烧时，把电子交给了氧。新的概念既适用于这种情况，也适用于你做的这些根本没有氧参与的实验。

打个比方：你把球抛出去，就得有人接住。在这个反应里，电子不会白白“剩下”。所以没有[[oxidation]]就没有[[reduktion]]。不过为了数清电子，人们常把两者分开写成**半反应式**：

<ul><li>氧化：Fe → Fe²⁺ + 2 e⁻</li><li>还原：Cu²⁺ + 2 e⁻ → Cu</li></ul>把它们相加，左右两边各有 2 e⁻，可以消去，剩下的就是总反应式。

电荷也要对得上。在铁的实验中，溶液里少了一个 Cu²⁺，同时多了一个 Fe²⁺：整个溶液仍然是电中性的。硫酸根离子 SO₄²⁻ 一直在溶液里，没有任何变化，所以不写进方程式。

两种角色的名称说的是一个粒子**对另一方**做了什么。[[reduktionsmittel]]失去电子，从而还原了对方；它自己被氧化。[[oxidationsmittel]]得到电子，从而氧化了对方；它自己被还原。在铁的实验中，Fe 是还原剂，Cu²⁺ 是氧化剂。

那么银为什么保持光亮？不同金属抓住自己电子的牢固程度不一样。铜会把电子交给 Ag⁺ 离子，银却不会把电子交给 Cu²⁺ 离子。两个方向的方程式都写得出来；反应到底能不能发生，要靠实验才知道。`,
    en: `An atom is neutral: it has as many positive protons as negative electrons. When an iron atom gives up two electrons, it has two positive charges too many and is an Fe²⁺ ion. When a Cu²⁺ ion takes up two electrons, the charge balances again: it is a neutral copper atom. The atomic nuclei do not change. So iron does **not** turn into copper. The copper was there before, only as ions in the solution.

The handover happens **at the surface** of the metal: an ion has to come close to the metal, then it can take up electrons there. Electrons do not swim through the solution on their own. That is why you see the new copper and the new silver right on the strip.

Oxidation used to mean only a reaction with oxygen. When magnesium burns in air, it gives electrons to the oxygen. The new idea fits this case just as well as your experiments, in which no oxygen takes part at all.

A comparison: if you throw a ball away, someone has to catch it. In this reaction no electron is simply “left over”. That is why there is no [[oxidation]] without [[reduktion]]. Still, the two are often written as separate **half-equations** in order to count the electrons:

<ul><li>Oxidation: Fe → Fe²⁺ + 2 e⁻</li><li>Reduction: Cu²⁺ + 2 e⁻ → Cu</li></ul>Add them and there are 2 e⁻ on both sides. They cancel, and the overall equation remains.

The charge has to work out too. In the iron test one Cu²⁺ leaves the solution and one Fe²⁺ joins it: the solution as a whole stays neutral. The sulfate ions SO₄²⁻ are there all the time without changing. That is why they are not in the equation.

The names of the roles say what a particle does **to the other one**. The [[reduktionsmittel]] gives up electrons and so reduces its partner; it is itself oxidised. The [[oxidationsmittel]] takes up electrons and so oxidises its partner; it is itself reduced. In the iron test Fe is the reducing agent and Cu²⁺ the oxidising agent.

And why did the silver stay bright? Metals hold on to their electrons more or less tightly. Copper gives electrons to Ag⁺ ions, but silver does not give them to Cu²⁺ ions. You can write down an equation for either direction; only the experiment shows whether the reaction really runs.`
  },
  formula: {
    intro: {
      de: 'Die Zahlen vor den Formeln findest du durch Elektronenzählen: Es werden genau so viele Elektronen aufgenommen wie abgegeben.',
      zh: '方程式中的系数可以靠数电子得出：得到的电子数和失去的电子数完全相等。',
      en: 'You find the numbers in front of the formulas by counting electrons: exactly as many are taken up as are given up.'
    },
    eq: { de: 'a · z(Metall) = b · z(Ion)', zh: 'a · z(金属) = b · z(离子)', en: 'a · z(metal) = b · z(ion)' },
    read: {
      de: 'Zahl der Metallatome mal Elektronen je Atom gleich Zahl der Ionen mal Elektronen je Ion.',
      zh: '金属原子数乘以每个原子失去的电子数，等于离子数乘以每个离子得到的电子数。',
      en: 'number of metal atoms times electrons per atom equals number of ions times electrons per ion.'
    },
    symbols: [
      ['a', { de: 'Zahl der Metallatome, die oxidiert werden', zh: '被氧化的金属原子数', en: 'number of metal atoms that are oxidised' }],
      ['b', { de: 'Zahl der Ionen, die reduziert werden', zh: '被还原的离子数', en: 'number of ions that are reduced' }],
      [{ de: 'z(Metall)', zh: 'z(金属)', en: 'z(metal)' }, { de: 'Elektronen, die ein Metallatom abgibt', zh: '一个金属原子失去的电子数', en: 'electrons one metal atom gives up' }],
      [{ de: 'z(Ion)', zh: 'z(离子)', en: 'z(ion)' }, { de: 'Elektronen, die ein Ion bis zum Atom aufnimmt', zh: '一个离子变成原子要得到的电子数', en: 'electrons one ion takes up to become an atom' }]
    ],
    example: {
      de: `Kupfer in Silbernitratlösung: Ein Kupferatom gibt 2 Elektronen ab, ein Ag⁺-Ion nimmt 1 auf. Mit a = 1 ist 1 · 2 = 2 = b · 1, also **b = 2**:

Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag

Probe mit der Ladung: links 2 · (+1) = +2, rechts +2. Es stimmt.

Eisen in Kupfersulfatlösung: Beide Male sind es 2 Elektronen, also a = b = 1.`,
      zh: `铜放入硝酸银溶液：一个铜原子失去 2 个电子，一个 Ag⁺ 离子得到 1 个。取 a = 1，则 1 · 2 = 2 = b · 1，所以 **b = 2**：

Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag

用电荷检验：左边 2 · (+1) = +2，右边 +2。正确。

铁放入硫酸铜溶液：两边都是 2 个电子，所以 a = b = 1。`,
      en: `Copper in silver nitrate solution: one copper atom gives up 2 electrons, one Ag⁺ ion takes up 1. With a = 1 we get 1 · 2 = 2 = b · 1, so **b = 2**:

Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag

Check with the charge: left 2 · (+1) = +2, right +2. It works.

Iron in copper sulfate solution: it is 2 electrons on both sides, so a = b = 1.`
    },
    deeper: {
      de: 'Bei Ionen mit verschiedenen Ladungen nimmt man das kleinste gemeinsame Vielfache. Gäben Aluminiumatome (je 3 Elektronen) ihre Elektronen an Cu²⁺-Ionen (je 2 Elektronen) ab, wären es pro Formelumsatz 6 Elektronen: 2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu. (In Wirklichkeit bremst die dünne Oxidschicht auf dem Aluminium diese Reaktion anfangs.)',
      zh: '当电荷数不同时，取最小公倍数。假如铝原子（每个失去 3 个电子）把电子交给 Cu²⁺ 离子（每个得到 2 个电子），按方程式一共转移 6 个电子：2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu。（实际上铝表面薄薄的氧化层一开始会阻碍这个反应。）',
      en: 'With different charges you take the lowest common multiple. If aluminium atoms (3 electrons each) gave electrons to Cu²⁺ ions (2 electrons each), 6 electrons would be transferred in the equation: 2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu. (In reality the thin oxide layer on aluminium slows this reaction at first.)'
    }
  },
  mistakes: [
    {
      claim: { de: '„Oxidation gibt es nur mit Sauerstoff.“', zh: '“只有有氧参加才算氧化。”', en: '"Oxidation only happens with oxygen."' },
      fix: {
        de: 'Entscheidend ist die Abgabe von Elektronen. Eisen wird in der Kupfersulfatlösung oxidiert, obwohl kein Sauerstoff mit ihm reagiert. Reaktionen mit Sauerstoff sind nur ein Sonderfall.',
        zh: '关键在于失去电子。铁在硫酸铜溶液中被氧化，却并没有氧气与它反应。与氧的反应只是其中一种特殊情况。',
        en: 'What counts is giving up electrons. Iron is oxidised in copper sulfate solution although no oxygen reacts with it. Reactions with oxygen are only a special case.'
      }
    },
    {
      claim: { de: '„Das Reduktionsmittel wird reduziert.“', zh: '“还原剂被还原。”', en: '"The reducing agent gets reduced."' },
      fix: {
        de: 'Umgekehrt: Das Reduktionsmittel reduziert den **anderen** und wird dabei selbst oxidiert. Denk an ein Putzmittel: Es putzt, es wird nicht geputzt.',
        zh: '正好相反：还原剂是让**对方**还原，自己在过程中被氧化。想想清洁剂：它用来清洁别的东西，而不是被清洁。',
        en: 'The other way round: the reducing agent reduces the **other** particle and is itself oxidised. Think of a cleaning agent: it does the cleaning, it is not what gets cleaned.'
      }
    },
    {
      claim: { de: '„Das Eisen verwandelt sich in Kupfer.“', zh: '“铁变成了铜。”', en: '"The iron turns into copper."' },
      fix: {
        de: 'Kein Element wird in ein anderes verwandelt. Eisenatome gehen als Fe²⁺-Ionen in die Lösung, Kupfer-Ionen aus der Lösung setzen sich als Atome ab. Der Streifen sieht nur rotbraun aus, weil Kupfer ihn bedeckt.',
        zh: '没有任何元素变成另一种元素。铁原子变成 Fe²⁺ 离子进入溶液，溶液中的铜离子变成原子沉积下来。铁条看上去是红褐色，只是因为铜盖住了它。',
        en: 'No element is turned into another. Iron atoms go into solution as Fe²⁺ ions, and copper ions from the solution settle as atoms. The strip only looks red-brown because copper covers it.'
      }
    },
    {
      claim: { de: '„Ein Metall in einer Salzlösung reagiert immer.“', zh: '“金属放进盐溶液总会发生反应。”', en: '"A metal in a salt solution always reacts."' },
      fix: {
        de: 'Silber in Kupfersulfatlösung bleibt blank. Es kommt darauf an, welches Metall Elektronen abgeben soll und an welche Ionen.',
        zh: '银放在硫酸铜溶液中仍然光亮。要看是由哪种金属失去电子，交给哪种离子。',
        en: 'Silver in copper sulfate solution stays bright. It depends on which metal is to give up electrons, and to which ions.'
      }
    }
  ],
  life: {
    de: `**Rosten:** Wenn Eisen an feuchter Luft rostet, gibt es Elektronen ab, und Sauerstoff nimmt sie auf. Das ist eine Redoxreaktion.

**Schienen schweißen:** Beim Thermitschweißen reduziert Aluminium Eisenoxid zu flüssigem Eisen. Die Reaktion wird dabei so heiß, dass das Eisen die Schienenenden verbindet.

**Batterien:** In jeder Batterie läuft eine Redoxreaktion ab. Dort sind Abgabe und Aufnahme räumlich getrennt, und die Elektronen fließen durch einen Draht.

**Wie geht es weiter?** In der nächsten Lektion „Oxidationszahlen“ lernst du, Redoxreaktionen auch bei Molekülen zu erkennen, in denen Elektronen nur geteilt werden.`,
    zh: `**生锈：** 铁在潮湿的空气中生锈时，铁失去电子，氧气得到电子。这是一个氧化还原反应。

**焊接铁轨：** 铝热焊中，铝把氧化铁还原成液态铁。反应温度非常高，生成的铁水把两段铁轨连接起来。

**电池：** 每一节电池里都在进行氧化还原反应。那里失电子和得电子在不同的地方进行，电子要经过导线流过去。

**接下来：** 下一课“氧化数”中，你会学到怎样在只是共用电子的分子中识别氧化还原反应。`,
    en: `**Rusting:** when iron rusts in damp air, it gives up electrons and oxygen takes them up. That is a redox reaction.

**Welding rails:** in thermite welding, aluminium reduces iron oxide to liquid iron. The reaction gets so hot that the iron joins the ends of the rails.

**Batteries:** a redox reaction runs in every battery. There, giving up and taking up happen in different places, and the electrons flow through a wire.

**What next?** In the next lesson, “Oxidation numbers”, you learn to recognise redox reactions even in molecules in which electrons are only shared.`
  },
  quiz: [
    {
      q: { de: 'Magnesium reagiert mit Kupfer-Ionen: Mg + Cu²⁺ → Mg²⁺ + Cu. Welches Teilchen ist das Oxidationsmittel?', zh: '镁与铜离子反应：Mg + Cu²⁺ → Mg²⁺ + Cu。哪种粒子是氧化剂？', en: 'Magnesium reacts with copper ions: Mg + Cu²⁺ → Mg²⁺ + Cu. Which particle is the oxidising agent?' },
      options: [
        { de: 'Cu²⁺', zh: 'Cu²⁺', en: 'Cu²⁺' },
        { de: 'Mg', zh: 'Mg', en: 'Mg' },
        { de: 'Cu', zh: 'Cu', en: 'Cu' },
        { de: 'Mg²⁺', zh: 'Mg²⁺', en: 'Mg²⁺' }
      ],
      answer: 0,
      explain: { de: 'Das Oxidationsmittel nimmt Elektronen auf. Das tut das Cu²⁺-Ion; es wird dabei zum Kupferatom reduziert.', zh: '氧化剂得到电子。得到电子的是 Cu²⁺ 离子，它被还原成铜原子。', en: 'The oxidising agent takes up electrons. The Cu²⁺ ion does that and is reduced to a copper atom.' }
    },
    {
      q: { de: 'Bei Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag reagieren 3 Zinkatome vollständig. Wie viele Silberatome entstehen?', zh: '按照 Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag，3 个锌原子完全反应。生成几个银原子？', en: 'In Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag, 3 zinc atoms react completely. How many silver atoms form?' },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '3', zh: '3', en: '3' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: { de: '3 Zinkatome geben 3 · 2 = 6 Elektronen ab. Jedes Ag⁺-Ion nimmt 1 auf, also entstehen 6 Silberatome.', zh: '3 个锌原子失去 3 · 2 = 6 个电子。每个 Ag⁺ 离子得到 1 个，所以生成 6 个银原子。', en: '3 zinc atoms give up 3 · 2 = 6 electrons. Each Ag⁺ ion takes 1, so 6 silver atoms form.' }
    },
    {
      q: { de: 'Warum färbt sich die Silbernitratlösung bläulich, wenn Kupfer darin liegt?', zh: '铜放在硝酸银溶液中，为什么溶液会变得发蓝？', en: 'Why does silver nitrate solution turn bluish when copper lies in it?' },
      options: [
        { de: 'Kupferatome gehen als Cu²⁺-Ionen in die Lösung.', zh: '铜原子变成 Cu²⁺ 离子进入溶液。', en: 'Copper atoms go into solution as Cu²⁺ ions.' },
        { de: 'Die Silberatome lösen sich blau im Wasser.', zh: '银原子溶在水里呈蓝色。', en: 'The silver atoms dissolve in the water and look blue.' },
        { de: 'Die Ag⁺-Ionen werden selbst blau.', zh: 'Ag⁺ 离子本身变成了蓝色。', en: 'The Ag⁺ ions themselves turn blue.' }
      ],
      answer: 0,
      explain: { de: 'Das Kupfer wird oxidiert: Cu → Cu²⁺ + 2 e⁻. Die Cu²⁺-Ionen färben die Lösung blau. Das Silber scheidet sich fest ab.', zh: '铜被氧化：Cu → Cu²⁺ + 2 e⁻。Cu²⁺ 离子使溶液呈蓝色。银则以固体形式析出。', en: 'The copper is oxidised: Cu → Cu²⁺ + 2 e⁻. The Cu²⁺ ions make the solution blue. The silver is deposited as a solid.' }
    }
  ],
  ledger: [
    { v: 2, calc: () => 2, note: 'electrons given by one Fe (or Cu) atom' },
    { v: 2, calc: () => 2 / 1, note: 'b: Ag+ ions per Cu atom' },
    { v: 6, calc: () => 3 * 2, note: 'electrons from 3 Zn = silver atoms; also Al/Cu lcm' }
  ]
});
