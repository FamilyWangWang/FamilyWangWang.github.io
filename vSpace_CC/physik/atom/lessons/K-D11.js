/* K-D11 · Quarks: Woraus bestehen Proton und Neutron? / 夸克：质子和中子由什么组成？ / Quarks: what are protons and neutrons made of? */
Lab.lesson({
  id: 'K-D11',
  requires: [{ src: '../quanten/sims/modern3d.js', module: true }],
  sim: () => Sims.modern3d({ mode: 'quark' }),
  steps: [
    {
      type: 'explain',
      sim: { typ: 'baryon', q1: 'u', q2: 'u', q3: 'u', r: 0.8, reset: true, locked: ['typ', 'q1', 'q2', 'q3', 'r'] },
      text: {
        de: 'Schießt man sehr schnelle Elektronen auf Protonen, prallen manche an kleinen harten Punkten darin ab. Diese Bausteine heißen [[quark|Quarks]].\n\nIn gewöhnlicher Materie gibt es zwei Sorten: das **u-Quark** mit der Ladung +2/3 e und das **d-Quark** mit −1/3 e. Drei davon bilden ein Teilchen. Hier sind es drei u-Quarks. Das ergibt +2 e, ein sehr kurzlebiges Teilchen namens Δ⁺⁺.',
        zh: '用极快的电子轰击质子，有些会被质子内部很小很硬的点弹开。这些组成部分叫[[quark]]。\n\n普通物质中有两种：**u 夸克**，电荷 +2/3 e；**d 夸克**，电荷 −1/3 e。三个夸克组成一个粒子。这里是三个 u 夸克，总电荷 +2 e，是一种寿命极短的粒子，叫 Δ⁺⁺。',
        en: 'If you fire very fast electrons at protons, some bounce off small hard points inside. These building blocks are called [[quark|quarks]].\n\nOrdinary matter contains two kinds: the **u quark** with the charge +2/3 e and the **d quark** with −1/3 e. Three of them form one particle. Here there are three u quarks. That gives +2 e, a very short-lived particle called Δ⁺⁺.'
      }
    },
    {
      type: 'predict',
      sim: { typ: 'baryon', q1: 'u', q2: 'u', q3: 'u', r: 0.8, hide: true, locked: ['typ', 'q1', 'q2', 'q3', 'r'] },
      text: {
        de: 'Ein Proton besteht aus drei Quarks der Sorten u und d und hat die Ladung +1 e. Welche Mischung passt?',
        zh: '质子由三个夸克组成（u 和 d 两种），电荷是 +1 e。哪种组合合适？',
        en: 'A proton consists of three quarks of the kinds u and d and has the charge +1 e. Which mixture fits?'
      },
      options: [
        { de: 'ein u und zwei d', zh: '一个 u 和两个 d', en: 'one u and two d' },
        { de: 'zwei u und ein d', zh: '两个 u 和一个 d', en: 'two u and one d' },
        { de: 'drei d', zh: '三个 d', en: 'three d' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { typ: 'baryon', q1: 'u', q2: 'u', q3: 'u', r: 0.8, locked: ['typ', 'r'] },
      text: {
        de: 'Baue ein Proton und danach ein Neutron. Rechts im Diagramm werden die Ladungen aneinandergehängt.',
        zh: '搭出一个质子，再搭出一个中子。图中把各个电荷首尾相接地加起来。',
        en: 'Build a proton and then a neutron. In the diagram the charges are joined end to end.'
      },
      goal: s => s.seen.includes('h:uud') && s.seen.includes('h:udd'),
      done: {
        de: 'Proton uud: 2/3 + 2/3 − 1/3 = +1. Neutron udd: 2/3 − 1/3 − 1/3 = 0. Das Neutron ist also nicht „ungeladen gefüllt“, seine Ladungen heben sich nur auf.',
        zh: '质子 uud：2/3 + 2/3 − 1/3 = +1。中子 udd：2/3 − 1/3 − 1/3 = 0。所以中子内部并不是没有电荷，只是互相抵消了。',
        en: 'Proton uud: 2/3 + 2/3 − 1/3 = +1. Neutron udd: 2/3 − 1/3 − 1/3 = 0. So the neutron does contain charges, they only cancel out.'
      }
    },
    {
      type: 'task',
      sim: { typ: 'baryon', q1: 'u', q2: 'd', q3: 'd', r: 0.8, locked: ['typ', 'q1', 'r'] },
      text: {
        de: 'Beim β⁻-Zerfall wird aus einem Neutron ein Proton. Ändere dafür genau ein Quark.',
        zh: '在 β⁻ 衰变中，中子变成质子。为此只改变一个夸克。',
        en: 'In β⁻ decay a neutron turns into a proton. Change exactly one quark to do this.'
      },
      goal: s => [s.q1, s.q2, s.q3].filter(q => q === 'u').length === 2,
      done: {
        de: 'Aus einem d wird ein u. Die Ladung steigt um 1 e. Damit die Gesamtladung erhalten bleibt, entsteht zugleich ein Elektron mit −1 e, dazu ein Antineutrino.',
        zh: '一个 d 变成了 u，电荷增加 1 e。为了保持总电荷不变，同时产生一个 −1 e 的电子，还有一个反中微子。',
        en: 'A d becomes a u. The charge rises by 1 e. So that the total charge is conserved, an electron with −1 e arises at the same time, together with an antineutrino.'
      }
    },
    {
      type: 'explain',
      sim: { typ: 'meson', q1: 'u', q2: 'd', r: 0.6, locked: ['typ', 'q1', 'q2', 'r'] },
      text: {
        de: 'Es gibt auch Teilchen aus einem Quark und einem [[antiquark]], zum Beispiel das Pion. Ein Antiquark hat die entgegengesetzte Ladung: Anti-d hat +1/3 e.\n\nDie goldene Feder steht für das Kraftfeld der [[gluon|Gluonen]], das die Quarks bindet. Es verhält sich anders als elektrische Felder: Zieht man die Quarks auseinander, wird die Anziehung nicht schwächer.',
        zh: '也有由一个夸克和一个[[antiquark]]组成的粒子，例如 π 介子。反夸克的电荷相反：反 d 是 +1/3 e。\n\n金色的弹簧表示把夸克束缚在一起的[[gluon]]场。它与电场不同：把夸克拉开时，吸引力并不减弱。',
        en: 'There are also particles made of a quark and an [[antiquark]], for example the pion. An antiquark has the opposite charge: anti-d has +1/3 e.\n\nThe golden spring stands for the force field of the [[gluon|gluons]] that binds the quarks. It behaves differently from electric fields: when you pull the quarks apart, the attraction does not get weaker.'
      }
    },
    {
      type: 'predict',
      sim: { typ: 'meson', q1: 'u', q2: 'd', r: 0.6, hide: true, locked: ['typ', 'q1', 'q2', 'r'] },
      text: {
        de: 'Du ziehst Quark und Antiquark immer weiter auseinander. Was geschieht am Ende?',
        zh: '你把夸克和反夸克越拉越远。最后会怎样？',
        en: 'You pull the quark and the antiquark further and further apart. What happens in the end?'
      },
      options: [
        { de: 'Man erhält zwei einzelne, freie Quarks.', zh: '得到两个单独的自由夸克。', en: 'You get two single, free quarks.' },
        { de: 'Der Abstand lässt sich nicht vergrößern.', zh: '距离根本无法增大。', en: 'The distance cannot be increased.' },
        {
          de: 'Es entstehen neue Quarks, und man hat zwei vollständige Teilchen.',
          zh: '产生新的夸克，得到两个完整的粒子。',
          en: 'New quarks arise, and you have two complete particles.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { typ: 'meson', q1: 'u', q2: 'd', r: 0.6, locked: ['typ', 'q1', 'q2'] },
      text: { de: 'Ziehe die beiden auseinander. Beobachte die Energie im Feld.', zh: '把它们拉开，观察场中的能量。', en: 'Pull the two apart. Watch the energy in the field.' },
      goal: s => s.seen.includes('riss'),
      done: {
        de: 'Mit jedem Stück Abstand steckt mehr Energie im Feld. Irgendwann reicht sie nach E = m·c² für ein neues Quark-Antiquark-Paar. Einzelne freie Quarks hat noch niemand gefunden.',
        zh: '距离每增加一点，场中的能量就更多。到了一定程度，按 E = m·c²，这些能量足够产生一对新的夸克和反夸克。至今没有人发现过单独的自由夸克。',
        en: 'With every bit of distance more energy is stored in the field. At some point it is enough, by E = m·c², for a new quark–antiquark pair. Nobody has ever found single free quarks.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Ladung hat ein Teilchen aus den Quarks u, d und d?',
            zh: '由 u、d、d 三个夸克组成的粒子带多少电荷？',
            en: 'What is the charge of a particle made of the quarks u, d and d?'
          },
          options: [{ de: '0', zh: '0', en: '0' }, { de: '+1 e', zh: '+1 e', en: '+1 e' }, { de: '−1 e', zh: '−1 e', en: '−1 e' }],
          answer: 0,
          explain: { de: '2/3 − 1/3 − 1/3 = 0. Es ist das Neutron.', zh: '2/3 − 1/3 − 1/3 = 0。这就是中子。', en: '2/3 − 1/3 − 1/3 = 0. It is the neutron.' }
        },
        {
          q: {
            de: 'Was ändert sich im Kern beim β⁻-Zerfall auf der Ebene der Quarks?',
            zh: '在夸克层次上，β⁻ 衰变时原子核中发生了什么变化？',
            en: 'What changes in the nucleus during β⁻ decay at the level of quarks?'
          },
          options: [
            { de: 'Ein u-Quark wird zu einem d-Quark.', zh: '一个 u 夸克变成 d 夸克。', en: 'A u quark becomes a d quark.' },
            { de: 'Ein Quark verlässt den Kern.', zh: '一个夸克离开原子核。', en: 'A quark leaves the nucleus.' },
            { de: 'Ein d-Quark wird zu einem u-Quark.', zh: '一个 d 夸克变成 u 夸克。', en: 'A d quark becomes a u quark.' }
          ],
          answer: 2,
          explain: { de: 'Aus udd wird uud, also aus einem Neutron ein Proton.', zh: 'udd 变成 uud，也就是中子变成质子。', en: 'udd becomes uud, so a neutron becomes a proton.' }
        },
        {
          q: {
            de: 'Ein positives Pion besteht aus u und Anti-d. Wie setzt sich seine Ladung zusammen?',
            zh: '正 π 介子由 u 和反 d 组成。它的电荷是怎样得来的？',
            en: 'A positive pion consists of u and anti-d. How is its charge made up?'
          },
          options: [
            { de: '+2/3 − 1/3', zh: '+2/3 − 1/3', en: '+2/3 − 1/3' },
            { de: '+2/3 + 1/3', zh: '+2/3 + 1/3', en: '+2/3 + 1/3' },
            { de: '−2/3 + 1/3', zh: '−2/3 + 1/3', en: '−2/3 + 1/3' }
          ],
          answer: 1,
          explain: {
            de: 'Das Antiquark trägt das umgekehrte Vorzeichen: Anti-d hat +1/3.',
            zh: '反夸克的符号相反：反 d 是 +1/3。',
            en: 'The antiquark carries the opposite sign: anti-d has +1/3.'
          }
        }
      ]
    }
  ]
});
