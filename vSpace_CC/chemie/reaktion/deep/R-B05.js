/* R-B05 · Wissen: Konstante Massenverhältnisse / 定比定律 / Constant proportions */
Lab.deep({
  id: 'R-B05',
  lead: {
    de: 'In einer [[verbindung|Verbindung]] stehen die Massen der Elemente immer im gleichen Verhältnis. Bei Eisensulfid ist das Verhältnis Eisen : Schwefel gleich 7 : 4.',
    zh: '在一种[[verbindung]]中，各元素的质量总是成固定比例。在硫化亚铁中，铁与硫的质量比是 7 : 4。',
    en: 'In a [[verbindung|compound]] the masses of the elements are always in the same ratio. In iron sulfide the ratio iron : sulfur is 7 : 4.'
  },
  seen: {
    de: `Im Labor lagen links Eisenpulver und Schwefel, rechts nach dem Erhitzen das schwarze Eisensulfid und daneben, was übrig blieb. Das Diagramm zeigte die Massen vorher und nachher.

**Zuerst** hattest du 7 g Eisen und 2 g Schwefel. Es entstanden 5,5 g Eisensulfid, 3,5 g Eisen blieben übrig.

**Dann** hast du die Schwefelmenge verändert. Mit 4 g blieb nichts übrig. Mit 5 g blieb 1 g Schwefel übrig, aber es entstand nicht mehr Eisensulfid.

**Danach** lag die doppelte Eisenmenge da, 14 g. Nun brauchte man auch doppelt so viel Schwefel, nämlich 8 g.

<table><tr><th>Eisen</th><th>Schwefel</th><th>Eisensulfid</th><th>Rest</th></tr><tr><td>7 g</td><td>2 g</td><td>5,5 g</td><td>3,5 g Eisen</td></tr><tr><td>7 g</td><td>4 g</td><td>11 g</td><td>nichts</td></tr><tr><td>7 g</td><td>5 g</td><td>11 g</td><td>1 g Schwefel</td></tr><tr><td>14 g</td><td>7 g</td><td>19,25 g</td><td>1,75 g Eisen</td></tr><tr><td>14 g</td><td>8 g</td><td>22 g</td><td>nichts</td></tr></table>`,
    zh: `实验室里左边是铁粉和硫，右边是加热后生成的黑色硫化亚铁，旁边是剩下的物质。图表显示反应前后的质量。

**开始时**是 7 g 铁和 2 g 硫。生成了 5.5 g 硫化亚铁，剩下 3.5 g 铁。

**然后**你改变了硫的质量。用 4 g 时没有剩余。用 5 g 时剩下 1 g 硫，但硫化亚铁并没有变多。

**接着**铁的质量加倍，变为 14 g。这时硫也需要两倍，即 8 g。

<table><tr><th>铁</th><th>硫</th><th>硫化亚铁</th><th>剩余</th></tr><tr><td>7 g</td><td>2 g</td><td>5.5 g</td><td>3.5 g 铁</td></tr><tr><td>7 g</td><td>4 g</td><td>11 g</td><td>无</td></tr><tr><td>7 g</td><td>5 g</td><td>11 g</td><td>1 g 硫</td></tr><tr><td>14 g</td><td>7 g</td><td>19.25 g</td><td>1.75 g 铁</td></tr><tr><td>14 g</td><td>8 g</td><td>22 g</td><td>无</td></tr></table>`,
    en: `In the lab you saw iron powder and sulfur on the left, and on the right the black iron sulfide that forms on heating, with whatever was left over beside it. The diagram showed the masses before and after.

**First** you had 7 g of iron and 2 g of sulfur. 5.5 g of iron sulfide formed, and 3.5 g of iron was left over.

**Then** you changed the amount of sulfur. With 4 g nothing was left over. With 5 g, 1 g of sulfur was left over, but no more iron sulfide formed.

**After that** there was twice as much iron, 14 g. Now twice as much sulfur was needed too, namely 8 g.

<table><tr><th>Iron</th><th>Sulfur</th><th>Iron sulfide</th><th>Left over</th></tr><tr><td>7 g</td><td>2 g</td><td>5.5 g</td><td>3.5 g iron</td></tr><tr><td>7 g</td><td>4 g</td><td>11 g</td><td>nothing</td></tr><tr><td>7 g</td><td>5 g</td><td>11 g</td><td>1 g sulfur</td></tr><tr><td>14 g</td><td>7 g</td><td>19.25 g</td><td>1.75 g iron</td></tr><tr><td>14 g</td><td>8 g</td><td>22 g</td><td>nothing</td></tr></table>`
  },
  why: {
    de: `**Die Atome sind der Grund.** Im Eisensulfid kommt auf jedes Eisen[[atom]] genau ein Schwefelatom. Ein Eisenatom hat die Masse von rund 56 u, ein Schwefelatom von rund 32 u. Dabei ist u die [[atomare_masseneinheit|atomare Masseneinheit]]. Du kannst dir die Atome deshalb als Paare denken. Jedes Paar hat das Massenverhältnis 56 : 32 = 7 : 4. Ob du ein Paar betrachtest oder sehr viele Paare: Das Verhältnis bleibt gleich.

**Vergleich:** Auf jede Schraube gehört genau eine Mutter. Jede Schraube wiegt 7 g, jede Mutter 4 g. Die fertigen Paare enthalten Schrauben und Muttern immer im Massenverhältnis 7 : 4. Hast du zu viele Muttern, bleiben Muttern übrig. Mehr Paare bekommst du dadurch nicht.

**Der Rest reagiert nicht.** Wenn einer der beiden Stoffe verbraucht ist, hört die Reaktion auf. Der Überschuss bleibt im Modell der Simulation unverändert übrig. Es geht dabei keine Masse verloren: Eisensulfid und Rest sind zusammen so schwer wie die Stoffe vorher. Das ist die [[massenerhaltung]].

**So findest du den Rest.** Frage zuerst: Wie viel Schwefel braucht das Eisen? Ist mehr Schwefel da, bleibt Schwefel übrig. Ist weniger da, reicht der Schwefel nicht für alles Eisen, und Eisen bleibt übrig. Bei 14 g Eisen und 7 g Schwefel braucht man eigentlich 8 g Schwefel. Also ist der Schwefel zuerst verbraucht.`,
    zh: `**原因在于原子。** 在硫化亚铁中，每个铁[[atom]]恰好对应一个硫原子。一个铁原子的质量约为 56 u，一个硫原子约为 32 u。其中 u 是[[atomare_masseneinheit]]。因此可以把原子想象成一对一对的。每一对的质量比都是 56 : 32 = 7 : 4。无论看一对还是很多很多对，比例都一样。

**比方：** 每个螺栓正好配一个螺母。每个螺栓重 7 g，每个螺母重 4 g。配好的各对里，螺栓和螺母的质量比总是 7 : 4。螺母太多，就会剩下螺母，配出的对数并不会变多。

**多余部分不反应。** 两种物质中有一种用完了，反应就停止。在本模拟的模型里，过量部分保持不变地剩下。质量并没有丢失：硫化亚铁和剩余物加起来，与反应前的物质一样重。这就是[[massenerhaltung]]。

**怎样求剩余物。** 先问：这些铁需要多少硫？如果硫比需要的多，就剩下硫。如果硫比需要的少，硫不够和全部铁反应，就剩下铁。14 g 铁和 7 g 硫：本来需要 8 g 硫。所以硫先用完。`,
    en: `**The atoms are the reason.** In iron sulfide there is exactly one sulfur [[atom]] for every iron atom. An iron atom has a mass of about 56 u, a sulfur atom about 32 u. Here u is the [[atomare_masseneinheit|atomic mass unit]]. So you can think of the atoms as pairs. Every pair has the mass ratio 56 : 32 = 7 : 4. Whether you look at one pair or very many pairs, the ratio stays the same.

**Comparison:** every bolt takes exactly one nut. Each bolt weighs 7 g, each nut 4 g. The finished pairs always contain bolts and nuts in the mass ratio 7 : 4. If you have too many nuts, nuts are left over. That does not give you more pairs.

**The rest does not react.** When one of the two substances is used up, the reaction stops. In the model of the simulation the excess is left over unchanged. No mass gets lost: iron sulfide and leftover together weigh as much as the substances before. This is [[massenerhaltung|conservation of mass]].

**How to find the leftover.** First ask: how much sulfur does the iron need? If there is more sulfur, sulfur is left over. If there is less, the sulfur is not enough for all the iron, and iron is left over. With 14 g of iron and 7 g of sulfur you would actually need 8 g of sulfur. So the sulfur is used up first.`
  },
  formula: {
    intro: {
      de: 'Das [[gesetz_konstante_massenverhaeltnisse|Gesetz der konstanten Massenverhältnisse]] für Eisensulfid lautet:',
      zh: '硫化亚铁的[[gesetz_konstante_massenverhaeltnisse]]写作：',
      en: 'The [[gesetz_konstante_massenverhaeltnisse|law of constant proportions]] for iron sulfide reads:'
    },
    eq: {
      de: 'm(Fe) : m(S) = 7 : 4    Fe + S → FeS',
      zh: 'm(Fe) : m(S) = 7 : 4    Fe + S → FeS',
      en: 'm(Fe) : m(S) = 7 : 4    Fe + S → FeS'
    },
    read: {
      de: '„Die Masse des Eisens verhält sich zur Masse des Schwefels wie 7 zu 4.“',
      zh: '“铁的质量与硫的质量之比是 7 比 4。”',
      en: '"The mass of the iron is to the mass of the sulfur as 7 is to 4."'
    },
    symbols: [
      ['m(Fe)', { de: 'Masse des Eisens, das reagiert, in g', zh: '参加反应的铁的质量，单位 g', en: 'mass of the iron that reacts, in g' }],
      ['m(S)', { de: 'Masse des Schwefels, der reagiert, in g', zh: '参加反应的硫的质量，单位 g', en: 'mass of the sulfur that reacts, in g' }]
    ],
    example: {
      de: 'Für 14 g Eisen: 14 g sind 7 · 2 g. Also braucht man 4 · 2 g = 8 g Schwefel. Es entstehen 14 g + 8 g = 22 g Eisensulfid.',
      zh: '对 14 g 铁：14 g = 7 · 2 g。所以需要 4 · 2 g = 8 g 硫。生成 14 g + 8 g = 22 g 硫化亚铁。',
      en: 'For 14 g of iron: 14 g is 7 · 2 g. So 4 · 2 g = 8 g of sulfur is needed. 14 g + 8 g = 22 g of iron sulfide forms.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Schwefel ergibt immer mehr Eisensulfid.“', zh: '“硫越多，硫化亚铁总是越多。”', en: '"More sulfur always gives more iron sulfide."' },
      fix: { de: 'Nur solange noch Eisen ohne Partner da ist. Bei 7 g Eisen ist nach 4 g Schwefel Schluss.', zh: '只有当还有铁没有配对时才是这样。7 g 铁最多配 4 g 硫。', en: 'Only as long as there is still iron without a partner. With 7 g of iron it ends at 4 g of sulfur.' }
    },
    {
      claim: { de: '„Weil auf ein Eisenatom ein Schwefelatom kommt, reagieren gleiche Massen.“', zh: '“一个铁原子配一个硫原子，所以等质量相互反应。”', en: '"Since there is one sulfur atom per iron atom, equal masses react."' },
      fix: { de: 'Gleich ist die Anzahl der Atome, nicht die Masse. Ein Eisenatom ist schwerer als ein Schwefelatom, daher 7 : 4.', zh: '相等的是原子个数，不是质量。铁原子比硫原子重，所以是 7 : 4。', en: 'The number of atoms is equal, not the mass. An iron atom is heavier than a sulfur atom, hence 7 : 4.' }
    },
    {
      claim: { de: '„Das feste Verhältnis gilt auch für jedes Gemisch aus Eisen und Schwefel.“', zh: '“铁和硫的任何混合物也有固定的质量比。”', en: '"The fixed ratio also holds for any mixture of iron and sulfur."' },
      fix: { de: 'Ein [[stoffgemisch|Gemisch]] kannst du beliebig zusammenstellen. Fest ist das Verhältnis nur in der Verbindung.', zh: '[[stoffgemisch]]可以按任意比例配制。只有化合物中的比例是固定的。', en: 'You can make up a [[stoffgemisch|mixture]] in any ratio. The ratio is fixed only in the compound.' }
    }
  ],
  life: {
    de: `**Wasser:** Reines Wasser besteht immer aus Wasserstoff und Sauerstoff im Massenverhältnis von rund 1 : 8, egal ob es aus Regen oder aus einem Gletscher stammt.

**Chemische Industrie:** Wer einen Stoff herstellt, berechnet vorher, welche Massen zusammenpassen. So kann man teure Ausgangsstoffe gut ausnutzen und verschwendet weniger davon.

**Wie geht es weiter?** In der nächsten Lektion „Wasser zerlegen und bilden“ untersuchst du, woraus Wasser besteht.`,
    zh: `**水：** 纯水中氢和氧的质量比总是约为 1 : 8，不管它来自雨水还是冰川。

**化学工业：** 生产某种物质时，要先算出哪些质量正好匹配。这样可以充分利用昂贵的原料，减少浪费。

**接下来学什么？** 在下一课“水的分解与合成”中，你会研究水由什么组成。`,
    en: `**Water:** Pure water always consists of hydrogen and oxygen in a mass ratio of about 1 : 8, whether it comes from rain or from a glacier.

**Chemical industry:** Anyone who makes a substance first works out which masses match. That way expensive starting materials can be used well, and less of them is wasted.

**What comes next?** In the next lesson, "Splitting and forming water", you find out what water is made of.`
  },
  quiz: [
    {
      q: { de: 'Wie viel Schwefel braucht man, damit 3,5 g Eisen ohne Rest reagieren?', zh: '要使 3.5 g 铁反应后没有任何剩余，需要多少硫？', en: 'How much sulfur is needed so that 3.5 g of iron reacts with nothing left over?' },
      options: [
        { de: '2 g', zh: '2 g', en: '2 g' },
        { de: '3,5 g', zh: '3.5 g', en: '3.5 g' },
        { de: '4 g', zh: '4 g', en: '4 g' }
      ],
      answer: 0,
      explain: { de: '3,5 g sind die Hälfte von 7 g. Also braucht man die Hälfte von 4 g.', zh: '3.5 g 是 7 g 的一半，所以需要 4 g 的一半。', en: '3.5 g is half of 7 g. So half of 4 g is needed.' }
    },
    {
      q: { de: '10,5 g Eisen und 7 g Schwefel reagieren vollständig, soweit Partner da sind. Was bleibt übrig?', zh: '10.5 g 铁和 7 g 硫在能配对的范围内完全反应。剩下什么？', en: '10.5 g of iron and 7 g of sulfur react completely as far as partners are available. What is left over?' },
      options: [
        { de: '1 g Schwefel', zh: '1 g 硫', en: '1 g of sulfur' },
        { de: '3,5 g Eisen', zh: '3.5 g 铁', en: '3.5 g of iron' },
        { de: 'nichts', zh: '什么也不剩', en: 'nothing' }
      ],
      answer: 0,
      explain: { de: '10,5 g Eisen binden 6 g Schwefel. Von 7 g Schwefel bleibt 1 g übrig.', zh: '10.5 g 铁结合 6 g 硫。7 g 硫中剩下 1 g。', en: '10.5 g of iron binds 6 g of sulfur. Of 7 g of sulfur, 1 g is left over.' }
    },
    {
      q: { de: 'Zwei Proben aus reinem Eisensulfid sind verschieden groß. Was ist bei beiden gleich?', zh: '两份纯硫化亚铁样品大小不同。两者什么相同？', en: 'Two samples of pure iron sulfide have different sizes. What is the same for both?' },
      options: [
        { de: 'das Massenverhältnis Eisen : Schwefel', zh: '铁与硫的质量比', en: 'the mass ratio iron : sulfur' },
        { de: 'die Masse des enthaltenen Eisens', zh: '所含铁的质量', en: 'the mass of the iron in it' },
        { de: 'die Zahl der Schwefelatome', zh: '硫原子的个数', en: 'the number of sulfur atoms' }
      ],
      answer: 0,
      explain: { de: 'Die größere Probe enthält mehr Eisen und mehr Schwefelatome, aber im gleichen Verhältnis 7 : 4.', zh: '较大的样品含有更多的铁和更多的硫原子，但比例同样是 7 : 4。', en: 'The larger sample contains more iron and more sulfur atoms, but in the same ratio 7 : 4.' }
    }
  ],
  ledger: [
    { v: 7, calc: () => 7, note: 'g iron (lesson), ratio part' },
    { v: 4, calc: () => 7 * 4 / 7, note: 'g sulfur that 7 g iron binds' },
    { v: 56, calc: () => 56, note: 'atomic mass Fe in u' },
    { v: 32, calc: () => 32, note: 'atomic mass S in u' },
    { v: 2, calc: () => 2, note: 'g sulfur in first run' },
    { v: 5.5, calc: () => 2 * 7 / 4 + 2, note: 'g FeS from 7 g Fe + 2 g S' },
    { v: 3.5, calc: () => 7 - 2 * 7 / 4, note: 'g iron left from 7 g Fe + 2 g S' },
    { v: 5, calc: () => 5, note: 'g sulfur, excess run' },
    { v: 1, calc: () => 5 - 7 * 4 / 7, note: 'g sulfur left from 7 g Fe + 5 g S' },
    { v: 11, calc: () => 7 + 4, note: 'g FeS from 7 g Fe' },
    { v: 14, calc: () => 2 * 7, note: 'g iron doubled' },
    { v: 8, calc: () => 14 * 4 / 7, note: 'g sulfur for 14 g iron' },
    { v: 19.25, calc: () => 7 * 7 / 4 + 7, note: 'g FeS from 14 g Fe + 7 g S' },
    { v: 1.75, calc: () => 14 - 7 * 7 / 4, note: 'g iron left' },
    { v: 22, calc: () => 14 + 8, note: 'g FeS from 14 g Fe' },
    { v: 10.5, calc: () => 3 * 3.5, note: 'g iron, quiz' },
    { v: 6, calc: () => 10.5 * 4 / 7, note: 'g sulfur bound by 10.5 g iron' }
  ]
});
