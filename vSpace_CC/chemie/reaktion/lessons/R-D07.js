/* R-D07 · Entropie / 熵 / Entropy */
Lab.lesson({
  id: 'R-D07',
  requires: [{ src: 'sims/entropy3d.js', module: true }],
  sim: () => Sims.entropy3d({ N: 4, wall: true }),
  steps: [
    {
      type: 'explain',
      sim: { N: 4, wall: true, reset: true, locked: ['N', 'wall'] },
      text: {
        de: 'Manche Vorgänge laufen nur in eine Richtung ab: Ein Gas verteilt sich im ganzen Raum, ein Tropfen Tinte im Wasser, Wärme fließt vom heißen zum kalten Körper. Rückwärts geschieht das nie von selbst – obwohl dabei kein Energiesatz verletzt würde.\n\nDer Grund ist eine Frage des Zählens. Im Kasten sind vier Gasteilchen in der linken Hälfte eingesperrt. Was passiert, wenn die Trennwand fällt?',
        zh: '有些过程只朝一个方向进行：气体扩散到整个空间，一滴墨水在水中散开，热量从热的物体流向冷的物体。反过来的过程从不会自发发生——尽管这并不违反能量守恒。\n\n原因在于计数。箱子里有四个气体粒子被关在左半边。隔板撤掉后会发生什么？',
        en: 'Some processes only run one way: a gas spreads through the whole room, a drop of ink through water, heat flows from the hot body to the cold one. The reverse never happens by itself – although it would not break energy conservation.\n\nThe reason is a matter of counting. In the box four gas particles are shut in the left half. What happens when the partition is removed?'
      }
    },
    {
      type: 'predict',
      sim: { N: 4, wall: true, locked: ['N', 'wall'] },
      text: {
        de: 'Die Trennwand wird entfernt, die vier Teilchen fliegen frei umher. Werden irgendwann wieder alle vier gleichzeitig in der linken Hälfte sein?',
        zh: '撤掉隔板，四个粒子自由运动。会不会在某个时刻四个粒子又同时都在左半边？',
        en: 'The partition is removed and the four particles fly about freely. Will all four be in the left half at the same time again at some point?'
      },
      options: [
        { de: 'Ja, ab und zu – im Mittel etwa jedes 16. Mal, wenn man hinschaut.', zh: '会，偶尔——平均大约每看 16 次有一次。', en: 'Yes, now and then – on average about one look in 16.' },
        { de: 'Nein, nie mehr.', zh: '不会，再也不会。', en: 'No, never again.' },
        { de: 'Ja, nach einer Weile kehren alle zurück und bleiben links.', zh: '会，过一会儿全部回来并留在左边。', en: 'Yes, after a while they all return and stay on the left.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { N: 4, wall: true, locked: ['N'] },
      text: {
        de: 'Entferne die Trennwand und beobachte, bis alle vier Teilchen wieder gleichzeitig links sind.',
        zh: '撤掉隔板，观察直到四个粒子再次同时都在左边。',
        en: 'Remove the partition and watch until all four particles are on the left at the same time again.'
      },
      goal: s => s.seen.includes('back:4'),
      done: {
        de: 'Jedes Teilchen ist entweder links oder rechts: Das ergibt 2⁴ = 16 gleich wahrscheinliche Anordnungen, die **Mikrozustände**. Nur einer davon hat alle Teilchen links – Wahrscheinlichkeit 1/16.\n\nDen Zustand „2 links, 2 rechts“ (einen **Makrozustand**) kann man dagegen auf W = 6 verschiedene Arten verwirklichen. Darum sieht man ihn am häufigsten.',
        zh: '每个粒子要么在左边，要么在右边：共有 2⁴ = 16 种等可能的排列，即**微观状态**。其中只有一种是所有粒子都在左边——概率为 1/16。\n\n而“左 2 右 2”这个状态（一个**宏观状态**）可以用 W = 6 种不同方式实现。所以最常见到它。',
        en: 'Each particle is either on the left or on the right: that gives 2⁴ = 16 equally likely arrangements, the **microstates**. Only one of them has all particles on the left – probability 1/16.\n\nThe state “2 left, 2 right” (a **macrostate**), on the other hand, can be realised in W = 6 different ways. That is why you see it most often.'
      }
    },
    {
      type: 'task',
      sim: { N: 40, wall: true, locked: [] },
      text: {
        de: 'Jetzt mit 40 Teilchen: Entferne die Trennwand und beobachte die Verteilung mindestens acht Sekunden lang.',
        zh: '现在用 40 个粒子：撤掉隔板，观察分布至少八秒钟。',
        en: 'Now with 40 particles: remove the partition and watch the distribution for at least eight seconds.'
      },
      goal: s => s.seen.includes('long:40'),
      done: {
        de: 'Alle 40 links: Das ist nur 1 von 2⁴⁰ ≈ 10¹² Mikrozuständen – man müsste Jahrtausende warten. Die Zustände nahe „20 links, 20 rechts“ haben dagegen riesig viele Mikrozustände (W = 1,4 · 10¹¹ für genau 20). In einem Mol Gas mit 6 · 10²³ Teilchen ist eine Rückkehr praktisch ausgeschlossen.\n\nEin System geht von selbst in den Makrozustand mit den meisten Mikrozuständen über. Ein Maß dafür ist die **[[entropie_chem]]** S = k · ln W (Boltzmann).',
        zh: '40 个粒子全在左边：这只是 2⁴⁰ ≈ 10¹² 个微观状态中的一个——得等上几千年。而接近“左 20 右 20”的状态有极多的微观状态（恰好 20 个时 W = 1.4 · 10¹¹）。在含 6 · 10²³ 个粒子的一摩尔气体中，回到原状实际上是不可能的。\n\n一个体系会自发地变到微观状态最多的宏观状态。衡量它的量就是**[[entropie_chem]]** S = k · ln W（玻尔兹曼）。',
        en: 'All 40 on the left: that is only 1 of 2⁴⁰ ≈ 10¹² microstates – you would have to wait for thousands of years. The states near “20 left, 20 right”, on the other hand, have huge numbers of microstates (W = 1.4 · 10¹¹ for exactly 20). In a mole of gas with 6 · 10²³ particles a return is practically impossible.\n\nA system moves by itself into the macrostate with the most microstates. A measure of this is the **[[entropie_chem]]** S = k · ln W (Boltzmann).'
      }
    },
    {
      type: 'explain',
      sim: { N: 40, wall: false, locked: [] },
      text: {
        de: '**Entropie in der Chemie** (Einheit J/(mol·K)):\n\n• Gase haben eine viel größere Entropie als Flüssigkeiten, diese mehr als Feststoffe – die Teilchen haben mehr Möglichkeiten, sich anzuordnen und zu bewegen.\n• Entstehen bei einer Reaktion mehr Gasteilchen, als verbraucht werden, nimmt die Entropie zu (ΔS > 0): CaCO₃(s) → CaO(s) + CO₂(g), ΔS = +161 J/(mol·K).\n• Werden es weniger, nimmt sie ab: N₂ + 3 H₂ → 2 NH₃, ΔS = −199 J/(mol·K).\n\n**Zweiter Hauptsatz:** Bei jedem freiwilligen Vorgang nimmt die Entropie von System und Umgebung zusammen zu.',
        zh: '**化学中的熵**（单位 J/(mol·K)）：\n\n• 气体的熵比液体大得多，液体又比固体大——粒子有更多排列和运动的可能。\n• 如果反应中生成的气体粒子比消耗的多，熵增加（ΔS > 0）：CaCO₃(s) → CaO(s) + CO₂(g)，ΔS = +161 J/(mol·K)。\n• 如果气体粒子变少，熵减少：N₂ + 3 H₂ → 2 NH₃，ΔS = −199 J/(mol·K)。\n\n**热力学第二定律：**在每个自发过程中，体系和环境的熵之和都增加。',
        en: '**Entropy in chemistry** (unit J/(mol·K)):\n\n• Gases have a much larger entropy than liquids, and liquids more than solids – the particles have more ways to arrange themselves and move.\n• If a reaction makes more gas particles than it uses up, entropy increases (ΔS > 0): CaCO₃(s) → CaO(s) + CO₂(g), ΔS = +161 J/(mol·K).\n• If there are fewer, it decreases: N₂ + 3 H₂ → 2 NH₃, ΔS = −199 J/(mol·K).\n\n**Second law:** in every spontaneous process the entropy of system and surroundings together increases.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Bei welchem Vorgang nimmt die Entropie des Systems zu?', zh: '哪个过程中体系的熵增加？', en: 'In which process does the entropy of the system increase?' },
          options: [{ de: 'CaCO₃(s) → CaO(s) + CO₂(g)', zh: 'CaCO₃(s) → CaO(s) + CO₂(g)', en: 'CaCO₃(s) → CaO(s) + CO₂(g)' }, { de: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)', zh: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)', en: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)' }, { de: 'H₂O(g) → H₂O(l)', zh: 'H₂O(g) → H₂O(l)', en: 'H₂O(g) → H₂O(l)' }],
          answer: 0,
          explain: { de: 'Aus einem Feststoff entsteht ein Gas – die Zahl der möglichen Anordnungen wächst stark. Bei der Ammoniaksynthese werden aus 4 Gasteilchen 2, beim Kondensieren wird aus Gas eine Flüssigkeit: Dort nimmt S ab.', zh: '固体中产生了气体——可能的排列数大大增加。合成氨中 4 个气体粒子变成 2 个，冷凝时气体变成液体：这两种情况 S 都减小。', en: 'A gas forms from a solid – the number of possible arrangements grows a lot. In ammonia synthesis 4 gas particles become 2, and condensing turns a gas into a liquid: there S decreases.' }
        },
        {
          q: { de: 'Vier Teilchen, jedes links oder rechts. Auf wie viele Arten können genau zwei links sein?', zh: '四个粒子，每个在左或右。恰好两个在左边有多少种方式？', en: 'Four particles, each left or right. In how many ways can exactly two be on the left?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }, { de: '16', zh: '16', en: '16' }],
          answer: 0,
          explain: { de: 'Man wählt 2 der 4 Teilchen für links aus: AB, AC, AD, BC, BD, CD – also 6 Möglichkeiten (der Binomialkoeffizient „4 über 2“).', zh: '从 4 个粒子中选 2 个放在左边：AB、AC、AD、BC、BD、CD——共 6 种（二项式系数 C(4,2)）。', en: 'You choose 2 of the 4 particles for the left: AB, AC, AD, BC, BD, CD – that is 6 ways (the binomial coefficient “4 choose 2”).' }
        },
        {
          q: { de: 'Wie wahrscheinlich ist es, dass von 10 Teilchen alle gleichzeitig links sind?', zh: '10 个粒子同时都在左边的概率是多少？', en: 'How likely is it that all of 10 particles are on the left at the same time?' },
          options: [{ de: '1/1024', zh: '1/1024', en: '1/1024' }, { de: '1/10', zh: '1/10', en: '1/10' }, { de: '1/20', zh: '1/20', en: '1/20' }],
          answer: 0,
          explain: { de: 'Jedes Teilchen ist mit Wahrscheinlichkeit ½ links, unabhängig von den anderen: (½)¹⁰ = 1/1024.', zh: '每个粒子在左边的概率是 ½，彼此独立：(½)¹⁰ = 1/1024。', en: 'Each particle is on the left with probability ½, independently of the others: (½)¹⁰ = 1/1024.' }
        }
      ]
    }
  ]
});
