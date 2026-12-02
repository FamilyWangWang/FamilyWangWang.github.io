/* M-B05 · Der Hebel / 杠杆 / The lever */
Lab.lesson({
  id: 'M-B05',
  requires: ['sims/lever.js', { src: 'sims/lever3d.js', module: true }],
  sim: () => Sims.lever3d({ mode: 'two', nL: 2, pL: 20, nR: 0, pR: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'two', nL: 2, pL: 20, nR: 0, pR: 20, mp: 40, records: [], locked: ['mode', 'nL', 'pL', 'nR', 'pR', 'mp', 'record'] },
      text: {
        de: 'Eine Wippe, eine Schere, ein Schraubenschlüssel – das alles sind [[hebel]]. Ein Hebel ist ein fester Körper, der sich um einen [[drehpunkt]] drehen kann.\n\nAuf dem Stativ liegt eine Hebelstange mit Löchern im Abstand von 5 cm. Der Abstand vom Drehpunkt bis zu der Stelle, an der eine Kraft angreift, heißt [[hebelarm]] **a**.\n\nLinks hängen 2 Massestücke 20 cm vom Drehpunkt entfernt. Rechts hängt nichts – der Hebel kippt nach links.',
        zh: '跷跷板、剪刀、扳手——这些都是[[hebel]]。杠杆是一个能绕着[[drehpunkt]]转动的硬棒。\n\n支架上放着一根杠杆尺，上面每隔 5 cm 有一个孔。从支点到力的作用点的距离叫做[[hebelarm]] **a**。\n\n左边距离支点 20 cm 处挂着 2 个钩码，右边什么也没挂——杠杆向左倾斜。',
        en: 'A seesaw, scissors, a spanner – all of these are [[hebel]]s. A lever is a rigid body that can turn about a [[drehpunkt]].\n\nOn the stand there is a lever bar with holes every 5 cm. The distance from the pivot to the point where a force acts is the [[hebelarm]] **a**.\n\nOn the left, 2 weights hang 20 cm from the pivot. Nothing hangs on the right – the lever tips to the left.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'nL', 'pL', 'mp', 'record'] },
      text: {
        de: 'Hänge rechts **2 Massestücke** so an, dass der Hebel waagerecht steht – im [[gleichgewicht]]. (Im 3D-Bild kannst du die Massestücke an ein anderes Loch ziehen.)',
        zh: '在右边挂 **2 个钩码**，让杠杆保持水平——也就是[[gleichgewicht]]。（在 3D 画面里可以把钩码拖到别的孔上。）',
        en: 'Hang **2 weights** on the right so that the lever is level – in [[gleichgewicht]]. (In the 3D view you can drag the weights to another hole.)'
      },
      goal: s => s.nR === 2 && s.res.balanced,
      done: {
        de: 'Klar: gleich viele Massestücke im **gleichen Abstand** – wie zwei gleich schwere Kinder auf einer Wippe.',
        zh: '很明显：同样多的钩码挂在**同样的距离**上——就像两个一样重的孩子坐在跷跷板两端。',
        en: 'Of course: the same number of weights at the **same distance** – like two children of equal weight on a seesaw.'
      }
    },
    {
      type: 'predict',
      sim: { nR: 1, pR: 20, locked: ['mode', 'nL', 'pL', 'nR', 'pR', 'mp', 'record'] },
      text: {
        de: 'Jetzt hängt rechts nur **ein** Massestück. Wo muss es hängen, damit der Hebel wieder waagerecht steht?',
        zh: '现在右边只挂**一个**钩码。它要挂在哪里，杠杆才能重新水平？',
        en: 'Now only **one** weight hangs on the right. Where must it hang for the lever to be level again?'
      },
      options: [
        { de: 'Bei 40 cm – doppelt so weit außen', zh: '在 40 cm 处——远一倍', en: 'At 40 cm – twice as far out' },
        { de: 'Bei 20 cm – wie links', zh: '在 20 cm 处——和左边一样', en: 'At 20 cm – like on the left' },
        { de: 'Bei 10 cm – näher am Drehpunkt', zh: '在 10 cm 处——离支点更近', en: 'At 10 cm – closer to the pivot' },
        { de: 'Das geht mit einem Massestück gar nicht.', zh: '只用一个钩码根本做不到。', en: 'It cannot be done with one weight.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'nL', 'pL', 'nR', 'mp', 'record'] },
      text: {
        de: 'Probiere es aus: Verschiebe das eine Massestück rechts, bis der Hebel waagerecht steht.',
        zh: '试一试：移动右边的那个钩码，直到杠杆水平。',
        en: 'Try it: move the single weight on the right until the lever is level.'
      },
      goal: s => s.nR === 1 && s.res.balanced,
      done: {
        de: 'Bei **40 cm**. Die halbe Kraft braucht den **doppelten Hebelarm**.',
        zh: '在 **40 cm** 处。力减小一半，力臂就要**加倍**。',
        en: 'At **40 cm**. Half the force needs **twice the lever arm**.'
      }
    },
    {
      type: 'task',
      sim: { records: [], locked: ['mode', 'mp'] },
      text: {
        de: 'Jetzt bist du dran: Ändere Anzahl und Abstand links und rechts. Finde **3 verschiedene Gleichgewichte** und trage sie jeweils ein. Vergleiche die Zeilen **F₁ · a₁** und **F₂ · a₂**.',
        zh: '现在轮到你了：改变左右两边钩码的个数和距离。找出 **3 种不同的平衡**，每次都记录下来。比较 **F₁ · a₁** 和 **F₂ · a₂** 这两行。',
        en: 'Your turn: change the number and distance on the left and right. Find **3 different equilibria** and record each one. Compare the rows **F₁ · a₁** and **F₂ · a₂**.'
      },
      goal: s => s.records.filter(r => r.mode === 'two').length >= 3,
      done: {
        de: 'In jeder Spalte gilt: **F₁ · a₁ = F₂ · a₂**. Die Kräfte allein müssen nicht gleich sein – und die Abstände auch nicht. Nur die Produkte stimmen überein.',
        zh: '每一列都满足：**F₁ · a₁ = F₂ · a₂**。两边的力不一定相等，距离也不一定相等，相等的只是它们的乘积。',
        en: 'In every column: **F₁ · a₁ = F₂ · a₂**. The forces alone need not be equal – nor the distances. Only the products agree.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'nL', 'pL', 'nR', 'pR', 'mp', 'record'] },
      text: {
        de: 'Das ist das [[hebelgesetz]]:\n\n<span class="formula">F₁ · a₁ = F₂ · a₂</span>\n\nIn Worten: **Kraft mal Kraftarm = Last mal Lastarm.** Das Produkt F · a nennt man auch [[drehmoment]] – es gibt an, wie stark eine Kraft den Hebel dreht. Im Gleichgewicht sind die Drehmomente links und rechts gleich groß.\n\nDeshalb kann man mit einem **langen Hebelarm** eine große Last mit einer **kleinen Kraft** heben.',
        zh: '这就是[[hebelgesetz]]：\n\n<span class="formula">F₁ · a₁ = F₂ · a₂</span>\n\n用文字说：**动力 × 动力臂 = 阻力 × 阻力臂**。乘积 F · a 也叫[[drehmoment]]，它表示一个力使杠杆转动的效果有多强。平衡时，左右两边的力矩相等。\n\n所以，用一根**长的力臂**，就能用**很小的力**撬起很重的东西。',
        en: 'This is the [[hebelgesetz]]:\n\n<span class="formula">F₁ · a₁ = F₂ · a₂</span>\n\nIn words: **effort × effort arm = load × load arm.** The product F · a is also called the [[drehmoment]] – it tells how strongly a force turns the lever. In equilibrium the torques on the left and right are equal.\n\nThat is why a **long lever arm** lets you lift a heavy load with a **small force**.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'two', nL: 3, pL: 20, nR: 2, pR: 20, locked: ['mode', 'nL', 'pL', 'nR', 'pR', 'mp', 'record'] },
      text: {
        de: 'Links hängen 3 Massestücke bei 20 cm. Rechts hängen 2 Massestücke. Bei welchem Abstand ist der Hebel im Gleichgewicht? Rechne mit dem Hebelgesetz.',
        zh: '左边 20 cm 处挂着 3 个钩码，右边挂 2 个钩码。右边的钩码挂在多远处杠杆才平衡？用杠杆原理算一算。',
        en: 'On the left, 3 weights hang at 20 cm. On the right there are 2 weights. At what distance is the lever in equilibrium? Use the law of the lever.'
      },
      options: [
        { de: '30 cm', zh: '30 cm', en: '30 cm' },
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '40 cm', zh: '40 cm', en: '40 cm' },
        { de: '15 cm', zh: '15 cm', en: '15 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'nL', 'pL', 'nR', 'mp', 'record'] },
      text: {
        de: 'Überprüfe deine Rechnung: Verschiebe die 2 Massestücke rechts an die richtige Stelle.',
        zh: '验证你的计算：把右边的 2 个钩码移到正确的位置。',
        en: 'Check your calculation: move the 2 weights on the right to the right place.'
      },
      goal: s => s.nL === 3 && s.pL === 20 && s.nR === 2 && s.res.balanced,
      done: {
        de: '3 · 0,49 N · 20 cm = 2 · 0,49 N · **30 cm** = 29,4 N·cm. Gleichgewicht!',
        zh: '3 × 0.49 N × 20 cm = 2 × 0.49 N × **30 cm** = 29.4 N·cm。平衡了！',
        en: '3 · 0.49 N · 20 cm = 2 · 0.49 N · **30 cm** = 29.4 N·cm. Equilibrium!'
      }
    },
    {
      type: 'task',
      sim: { mode: 'meter', nL: 4, pL: 10, mp: 10, records: [], locked: ['mode', 'nL', 'pL'] },
      text: {
        de: 'Jetzt hält ein **Kraftmesser** den Hebel. Links hängen 4 Massestücke (1,96 N) bei 10 cm. Hänge den Kraftmesser rechts bei **10 cm, 20 cm und 40 cm** an und trage jedes Mal die Kraft ein.',
        zh: '现在用一个**弹簧测力计**拉住杠杆。左边 10 cm 处挂着 4 个钩码（1.96 N）。把测力计分别挂在右边 **10 cm、20 cm 和 40 cm** 处，每次都记录拉力。',
        en: 'Now a **spring balance** holds the lever. On the left, 4 weights (1.96 N) hang at 10 cm. Attach the balance on the right at **10 cm, 20 cm and 40 cm** and record the force each time.'
      },
      goal: s => [10, 20, 40].every(a => s.records.some(r => r.mode === 'meter' && r.dir === 'down' && r.a2 === a)),
      done: {
        de: '10 cm → **1,96 N**, 20 cm → **0,98 N**, 40 cm → **0,49 N**. Doppelter Hebelarm – halbe Kraft. Mit dem vierfachen Hebelarm braucht man nur ein Viertel der Kraft.',
        zh: '10 cm → **1.96 N**，20 cm → **0.98 N**，40 cm → **0.49 N**。力臂加倍，力就减半。力臂变成四倍，只需要四分之一的力。',
        en: '10 cm → **1.96 N**, 20 cm → **0.98 N**, 40 cm → **0.49 N**. Twice the lever arm – half the force. With four times the arm you need only a quarter of the force.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'nL', 'pL'] },
      text: {
        de: 'Bisher lagen Kraft und Last auf **verschiedenen Seiten** des Drehpunkts: ein [[zweiseitiger_hebel]]. Hänge den Kraftmesser jetzt auf die **linke** Seite bei **40 cm** – er muss dann nach **oben** ziehen.',
        zh: '到现在为止，动力和阻力都在支点的**两侧**：这是[[zweiseitiger_hebel]]。现在把测力计挂到**左边 40 cm** 处——这时它必须**向上**拉。',
        en: 'So far effort and load were on **different sides** of the pivot: a [[zweiseitiger_hebel]]. Now attach the spring balance on the **left** side at **40 cm** – it then has to pull **up**.'
      },
      goal: s => s.mode === 'meter' && s.mp === -40,
      done: {
        de: 'Wieder **0,49 N** – das Hebelgesetz gilt genauso. Liegen Kraft und Last auf **derselben Seite**, ist es ein [[einseitiger_hebel]]: z. B. eine Schubkarre, ein Nussknacker oder ein Flaschenöffner. Zweiseitige Hebel sind z. B. Wippe, Schere und Zange.',
        zh: '又是 **0.49 N**——杠杆原理同样成立。动力和阻力在支点**同一侧**的杠杆叫做[[einseitiger_hebel]]，比如独轮车、核桃夹和开瓶器。跷跷板、剪刀和钳子则是两侧杠杆。',
        en: 'Again **0.49 N** – the law of the lever applies just the same. If effort and load are on the **same side**, it is a [[einseitiger_hebel]]: e.g. a wheelbarrow, a nutcracker or a bottle opener. Two-sided levers are e.g. a seesaw, scissors and pliers.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[hebel]] dreht sich um einen [[drehpunkt]]. Der [[hebelarm]] ist der Abstand vom Drehpunkt zum Angriffspunkt der Kraft.</li><li>[[hebelgesetz]]: Im Gleichgewicht gilt **F₁ · a₁ = F₂ · a₂**.</li><li>Langer Hebelarm → kleine Kraft. Was man an Kraft spart, muss man an Weg zusetzen: Das lange Ende bewegt sich weiter.</li><li>Zweiseitiger Hebel: Kraft und Last auf verschiedenen Seiten. Einseitiger Hebel: auf derselben Seite.</li></ul>\n\nProbiere frei aus – zum Beispiel: Links hängen 6 Massestücke bei 40 cm. Wie nah am Drehpunkt darf der Kraftmesser (er misst höchstens 10 N) gerade noch hängen?',
        zh: '**小结**\n\n<ul><li>[[hebel]]绕着[[drehpunkt]]转动。[[hebelarm]]是从支点到力的作用点的距离。</li><li>[[hebelgesetz]]：平衡时 **F₁ · a₁ = F₂ · a₂**。</li><li>力臂长 → 用力小。省了力，就要多走距离：长的一端移动得更远。</li><li>两侧杠杆：动力和阻力在支点两侧；单侧杠杆：在同一侧。</li></ul>\n\n自由尝试一下，比如：左边 40 cm 处挂着 6 个钩码。测力计（最多能测 10 N）最近能挂在离支点多近的地方？',
        en: '**Summary**\n\n<ul><li>A [[hebel]] turns about a [[drehpunkt]]. The [[hebelarm]] is the distance from the pivot to the point where the force acts.</li><li>[[hebelgesetz]]: in equilibrium **F₁ · a₁ = F₂ · a₂**.</li><li>Long lever arm → small force. What you save in force you pay in distance: the long end moves further.</li><li>Two-sided lever: effort and load on different sides. One-sided lever: on the same side.</li></ul>\n\nTry freely – for example: 6 weights hang on the left at 40 cm. How close to the pivot can the spring balance (it measures at most 10 N) still hang?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Links hängen 2 Massestücke bei 30 cm. Wo müssen rechts 3 Massestücke hängen?', zh: '左边 30 cm 处挂着 2 个钩码。右边的 3 个钩码要挂在哪里？', en: 'On the left, 2 weights hang at 30 cm. Where must 3 weights hang on the right?' },
          options: [{ de: 'bei 20 cm', zh: '20 cm 处', en: 'at 20 cm' }, { de: 'bei 30 cm', zh: '30 cm 处', en: 'at 30 cm' }, { de: 'bei 45 cm', zh: '45 cm 处', en: 'at 45 cm' }],
          answer: 0,
          explain: { de: '2 · 30 = 3 · 20', zh: '2 × 30 = 3 × 20', en: '2 · 30 = 3 · 20' }
        },
        {
          q: { de: 'Auf einer Wippe sitzt Tim (300 N) 2 m vom Drehpunkt. Wo muss sein Vater (750 N) sitzen?', zh: '跷跷板上，蒂姆（300 N）坐在离支点 2 m 处。他爸爸（750 N）要坐在哪里？', en: 'On a seesaw Tim (300 N) sits 2 m from the pivot. Where must his father (750 N) sit?' },
          options: [{ de: '0,8 m vom Drehpunkt', zh: '离支点 0.8 m', en: '0.8 m from the pivot' }, { de: '2 m vom Drehpunkt', zh: '离支点 2 m', en: '2 m from the pivot' }, { de: '5 m vom Drehpunkt', zh: '离支点 5 m', en: '5 m from the pivot' }],
          answer: 0,
          explain: { de: '300 N · 2 m = 750 N · 0,8 m = 600 N·m', zh: '300 N × 2 m = 750 N × 0.8 m = 600 N·m', en: '300 N · 2 m = 750 N · 0.8 m = 600 N·m' }
        },
        {
          q: { de: 'Warum lässt sich eine feste Schraube mit einem langen Schraubenschlüssel leichter lösen?', zh: '为什么用长扳手更容易拧松一颗很紧的螺丝？', en: 'Why is a tight screw easier to loosen with a long spanner?' },
          options: [{ de: 'Der Hebelarm ist länger, also reicht eine kleinere Kraft.', zh: '力臂更长，所以用更小的力就够了。', en: 'The lever arm is longer, so a smaller force is enough.' }, { de: 'Ein langer Schlüssel ist schwerer.', zh: '长扳手更重。', en: 'A long spanner is heavier.' }, { de: 'Der lange Schlüssel macht die Schraube lockerer.', zh: '长扳手会让螺丝自己变松。', en: 'The long spanner makes the screw looser.' }],
          answer: 0,
          explain: { de: 'Hebelgesetz: F₁ · a₁ = F₂ · a₂. Für dieselbe Drehwirkung an der Schraube reicht bei doppeltem Hebelarm die halbe Kraft.', zh: '杠杆原理：F₁ · a₁ = F₂ · a₂。对螺丝施加同样的转动效果，力臂加倍时只需要一半的力。', en: 'Law of the lever: F₁ · a₁ = F₂ · a₂. For the same turning effect on the screw, double the lever arm needs only half the force.' }
        },
        {
          q: { de: 'Wo legt man eine harte Nuss in den Nussknacker?', zh: '用核桃夹夹一个很硬的核桃时，应该把它放在哪里？', en: 'Where do you put a hard nut in a nutcracker?' },
          options: [{ de: 'Möglichst nah ans Gelenk', zh: '尽量靠近转轴', en: 'As close to the hinge as possible' }, { de: 'Möglichst weit vom Gelenk weg', zh: '尽量远离转轴', en: 'As far from the hinge as possible' }, { de: 'Das ist egal.', zh: '无所谓。', en: 'It does not matter.' }],
          answer: 0,
          explain: { de: 'Kleiner Lastarm → bei gleicher Handkraft wirkt eine größere Kraft auf die Nuss.', zh: '阻力臂小 → 手用同样的力，作用在核桃上的力更大。', en: 'Short load arm → with the same hand force, a larger force acts on the nut.' }
        }
      ]
    }
  ]
});
