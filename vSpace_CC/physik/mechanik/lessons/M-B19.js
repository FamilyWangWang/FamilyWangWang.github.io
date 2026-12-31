/* M-B19 · Ein Mobile bauen: jede Stange im Gleichgewicht / 做一个挂饰：每根杆都平衡 / Building a mobile: every rod in balance */
Lab.lesson({
  id: 'M-B19',
  requires: [{ src: 'sims/mobile3d.js', module: true }],
  sim: () => Sims.mobile3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'eins', a: 20, locked: ['a'] },
      text: {
        de: 'Ein Mobile besteht aus Stäben, Fäden und Figuren. Hier hängen ein Stern mit **20 g** und ein Ball mit **60 g** an einem Stab von **40 cm** Länge. Der Faden sitzt in der Mitte, und der Stab kippt.\n\nFür jeden Stab gilt das Hebelgesetz: Links und rechts muss **Masse mal Arm** gleich groß sein. Der Arm ist der Abstand vom Faden. Wir rechnen so, als wären Stäbe und Fäden **masselos**.',
        zh: '挂饰由杆、线和挂件组成。这里，**20 g** 的星星和 **60 g** 的球挂在一根 **40 cm** 长的杆上。吊线在正中间，杆就倾倒了。\n\n每根杆都服从杠杆原理：左右两边的**质量乘力臂**必须相等。力臂就是到吊线的距离。我们假设杆和线都**没有质量**。',
        en: 'A mobile consists of rods, threads and figures. Here a star of **20 g** and a ball of **60 g** hang on a rod **40 cm** long. The thread is in the middle, and the rod tips.\n\nThe law of the lever holds for every rod: **mass times arm** must be equal on the left and on the right. The arm is the distance from the thread. We calculate as if rods and threads had **no mass**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eins', a: 20, hide: true, locked: ['a'] },
      text: {
        de: 'Wie weit muss der Faden vom **Ball** (60 g) entfernt sein, damit der 40 cm lange Stab waagerecht hängt?',
        zh: '要让这根 40 cm 长的杆保持水平，吊线应该离**球**（60 g）多远？',
        en: 'How far from the **ball** (60 g) must the thread be so that the 40 cm rod hangs level?'
      },
      options: [{ de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '30 cm', zh: '30 cm', en: '30 cm' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'eins', a: 20, reset: true },
      text: { de: 'Verschiebe den Faden, bis der Stab waagerecht hängt.', zh: '移动吊线，直到杆水平。', en: 'Move the thread until the rod hangs level.' },
      goal: s => s.seen.includes('a:30'),
      done: {
        de: 'Der Ball hat die dreifache Masse, also braucht der Stern den dreifachen Arm. 40 cm im Verhältnis 3 : 1 geteilt sind 30 cm und 10 cm.\n\nProbe: 20 · 30 = 600 und 60 · 10 = 600.',
        zh: '球的质量是三倍，所以星星需要三倍的力臂。把 40 cm 按 3 : 1 分，就是 30 cm 和 10 cm。\n\n检验：20 × 30 = 600，60 × 10 = 600。',
        en: 'The ball has three times the mass, so the star needs three times the arm. 40 cm split in the ratio 3 : 1 are 30 cm and 10 cm.\n\nCheck: 20 · 30 = 600 and 60 · 10 = 600.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', m: 40, tausch: 0, hide: true, locked: ['m', 'tausch'] },
      text: {
        de: 'Das fertige kleine Mobile hängt jetzt am linken Ende eines **60 cm** langen Stabs. Dessen Faden sitzt genau in der Mitte. Welche Masse muss die Figur am rechten Ende haben?',
        zh: '做好的小挂饰现在挂在一根 **60 cm** 长的杆的左端。这根杆的吊线在正中间。右端的挂件应该是多少克？',
        en: 'The finished small mobile now hangs on the left end of a rod **60 cm** long. The thread of this rod is exactly in the middle. What mass must the figure on the right end have?'
      },
      options: [{ de: '40 g', zh: '40 g', en: '40 g' }, { de: '60 g', zh: '60 g', en: '60 g' }, { de: '80 g', zh: '80 g', en: '80 g' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zwei', m: 40, tausch: 0, reset: true, locked: ['tausch'] },
      text: { de: 'Suche die Masse, bei der **beide** Stäbe waagerecht hängen.', zh: '找出让**两根**杆都水平的质量。', en: 'Find the mass at which **both** rods hang level.' },
      goal: s => s.seen.includes('m:80'),
      done: {
        de: '80 g. Am linken Ende zieht ein einziger Faden, und er trägt alles, was unten hängt: 20 g + 60 g. Für den oberen Stab ist das kleine Mobile einfach **eine Figur mit 80 g**.',
        zh: '80 g。左端只有一根线在拉，而它承担着下面的全部：20 g + 60 g。对上杆来说，小挂饰就等于**一个 80 g 的挂件**。',
        en: '80 g. A single thread pulls at the left end, and it carries everything that hangs below: 20 g + 60 g. For the upper rod the small mobile is simply **one figure of 80 g**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', m: 80, tausch: 1, hide: true, locked: ['m', 'tausch'] },
      text: {
        de: 'Alles hängt im Gleichgewicht. Nun vertauschst du am **unteren** Stab Stern und Ball, aber sein Faden bleibt an derselben Stelle. Du wartest, bis alles ruhig hängt. Was macht der **obere** Stab?',
        zh: '全部都平衡了。现在你把**下杆**上的星星和球对调，但下杆的吊线位置不变。等一切静止下来，**上杆**会怎样？',
        en: 'Everything hangs in balance. Now you swap star and ball on the **lower** rod, but its thread stays in the same place. You wait until everything is at rest. What does the **upper** rod do?'
      },
      options: [
        { de: 'Er kippt nach links.', zh: '向左倾倒。', en: 'It tips to the left.' },
        { de: 'Er bleibt waagerecht.', zh: '保持水平。', en: 'It stays level.' },
        { de: 'Er kippt nach rechts.', zh: '向右倾倒。', en: 'It tips to the right.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', m: 80, tausch: 0, reset: true, locked: ['m'] },
      text: { de: 'Vertausche die beiden unteren Figuren und beobachte beide Stäbe.', zh: '对调下杆的两个挂件，观察两根杆。', en: 'Swap the two lower figures and watch both rods.' },
      goal: s => s.seen.includes('v:80'),
      done: {
        de: 'Der untere Stab kippt, der obere **bleibt waagerecht**. Der Verbindungsfaden trägt weiterhin 80 g, und er zieht an derselben Stelle. Wie es darunter aussieht, merkt der obere Stab nicht.\n\nJede Stange hat also ihre **eigene** Gleichung.',
        zh: '下杆倾倒了，上杆却**保持水平**。连接线承担的仍然是 80 g，拉的位置也没变。下面是什么样子，上杆感觉不到。\n\n所以每根杆都有**自己的**方程。',
        en: 'The lower rod tips, the upper one **stays level**. The connecting thread still carries 80 g, and it pulls at the same place. The upper rod does not notice what it looks like below.\n\nSo every rod has its **own** equation.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', a1: 20, a2: 30, a3: 30, reset: true },
      text: {
        de: 'Jetzt drei Ebenen. Unten hängen 30 g und 10 g an 40 cm. In der Mitte kommen rechts 20 g dazu, oben rechts noch einmal 20 g, beide Stäbe sind 60 cm lang. Bringe **alle drei** Stäbe ins Gleichgewicht. Rechne zuerst!',
        zh: '现在有三层。最下面，30 g 和 10 g 挂在 40 cm 的杆上。中间那层右端加 20 g，最上层右端再加 20 g，这两根杆都长 60 cm。让**三根杆**全部平衡。先计算！',
        en: 'Now three levels. At the bottom 30 g and 10 g hang on 40 cm. In the middle 20 g are added on the right, at the top another 20 g on the right; both rods are 60 cm long. Bring **all three** rods into balance. Calculate first!'
      },
      goal: s => s.seen.includes('b:10:20:15'),
      done: {
        de: 'Unten 30 : 10, also teilt der Faden 40 cm in **10 cm** und 30 cm. In der Mitte 40 g gegen 20 g: **20 cm** und 40 cm. Oben 60 g gegen 20 g: **15 cm** und 45 cm.\n\nDer Faden sitzt immer näher an der schweren Seite.',
        zh: '下层 30 : 10，吊线把 40 cm 分成 **10 cm** 和 30 cm。中层 40 g 对 20 g：**20 cm** 和 40 cm。上层 60 g 对 20 g：**15 cm** 和 45 cm。\n\n吊线总是更靠近重的一边。',
        en: 'Bottom 30 : 10, so the thread splits 40 cm into **10 cm** and 30 cm. Middle 40 g against 20 g: **20 cm** and 40 cm. Top 60 g against 20 g: **15 cm** and 45 cm.\n\nThe thread is always nearer to the heavy side.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', a1: 10, a2: 20, a3: 15 },
      text: {
        de: '**So gehst du im Wettbewerb vor:** 1. Zeichne jeden Stab einzeln. 2. Schreibe an jedes Ende die ganze Masse, die dort hängt. 3. Stelle für jeden Stab die Gleichung Masse mal Arm auf. 4. Mach die Probe.\n\n**Wo endet das Modell?** Echte Stäbe wiegen etwas. Ihr Gewicht greift in der Stabmitte an, dann rückt der Faden ein Stück zur Mitte. Außerdem hängt ein echtes Mobile nur ruhig, wenn der Knoten etwas **über** der Verbindungslinie der Stabenden sitzt. Darum biegt man Mobile-Drähte oft zu Bögen.',
        zh: '**竞赛中可以这样做：** 1. 把每根杆单独画出来。2. 在每一端写上那里挂着的全部质量。3. 为每根杆列出“质量乘力臂”的方程。4. 检验。\n\n**模型在哪里失效？** 真实的杆有重量，作用在杆的中点，所以吊线要向中间挪一点。另外，真实的挂饰只有在吊线的结略**高于**两端连线时，才能稳稳地挂着。所以挂饰的铁丝常常弯成弧形。',
        en: '**How to proceed in a competition:** 1. Draw every rod on its own. 2. Write at each end the whole mass that hangs there. 3. Set up the equation mass times arm for every rod. 4. Check.\n\n**Where does the model end?** Real rods weigh something. Their weight acts at the middle of the rod, so the thread moves a little towards the middle. Besides, a real mobile only hangs steadily if the knot sits slightly **above** the line joining the ends of the rod. That is why mobile wires are often bent into arches.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'An einem masselosen Stab von 50 cm hängen links 40 g und rechts 10 g. Wie weit ist der Faden vom linken Ende entfernt, wenn der Stab waagerecht hängt?',
            zh: '一根 50 cm 长、没有质量的杆，左端挂 40 g，右端挂 10 g。杆水平时，吊线离左端多远？',
            en: '40 g hang on the left and 10 g on the right of a massless rod of 50 cm. How far is the thread from the left end when the rod hangs level?'
          },
          options: [{ de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '12,5 cm', zh: '12.5 cm', en: '12.5 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }],
          answer: 2,
          explain: { de: '40 · 10 = 400 und 10 · 40 = 400.', zh: '40 × 10 = 400，10 × 40 = 400。', en: '40 · 10 = 400 and 10 · 40 = 400.' }
        },
        {
          q: {
            de: 'Ein Stab hängt waagerecht. Du verdoppelst beide Massen an seinen Enden. Was geschieht?',
            zh: '一根杆水平挂着。你把两端的质量都加倍。会怎样？',
            en: 'A rod hangs level. You double both masses at its ends. What happens?'
          },
          options: [
            { de: 'Er bleibt waagerecht.', zh: '保持水平。', en: 'It stays level.' },
            { de: 'Er kippt zur schweren Seite.', zh: '向重的一边倾倒。', en: 'It tips to the heavy side.' },
            { de: 'Er kippt zur leichten Seite.', zh: '向轻的一边倾倒。', en: 'It tips to the light side.' }
          ],
          answer: 0,
          explain: {
            de: 'Beide Seiten der Gleichung verdoppeln sich. Es zählt nur das Verhältnis.',
            zh: '方程两边都加倍。只有比例才重要。',
            en: 'Both sides of the equation double. Only the ratio counts.'
          }
        },
        {
          q: {
            de: 'Ein kleines Mobile aus Figuren von 15 g, 25 g und 40 g hängt an einem Fadenende. Mit welcher Masse rechnest du dort für den Stab darüber, wenn Stäbe und Fäden masselos sind?',
            zh: '一个小挂饰由 15 g、25 g 和 40 g 的挂件组成，挂在一根线上。杆和线都没有质量时，对上面那根杆来说，这里按多少克计算？',
            en: 'A small mobile made of figures of 15 g, 25 g and 40 g hangs on one thread. What mass do you use there for the rod above it if rods and threads have no mass?'
          },
          options: [
            { de: '40 g', zh: '40 g', en: '40 g' },
            { de: '80 g', zh: '80 g', en: '80 g' },
            { de: 'Das hängt von den Armen unten ab.', zh: '取决于下面的力臂。', en: 'That depends on the arms below.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Faden trägt alles zusammen: 15 + 25 + 40 = 80.',
            zh: '这根线承担全部：15 + 25 + 40 = 80。',
            en: 'The thread carries everything together: 15 + 25 + 40 = 80.'
          }
        },
        {
          q: {
            de: 'Ein gleichmäßiger echter Stab trägt links eine leichte und rechts eine schwere Figur. Du berechnest den Faden ohne Stabgewicht. Wohin musst du ihn danach noch schieben?',
            zh: '一根均匀的真实杆，左端挂轻的，右端挂重的。你先不计杆重算出吊线位置。之后还要往哪边挪？',
            en: 'A uniform real rod carries a light figure on the left and a heavy one on the right. You calculate the thread without the weight of the rod. Which way do you still have to move it?'
          },
          options: [
            { de: 'zur schweren Figur', zh: '向重的挂件', en: 'towards the heavy figure' },
            { de: 'gar nicht', zh: '不用挪', en: 'not at all' },
            { de: 'zur Stabmitte', zh: '向杆的中点', en: 'towards the middle of the rod' }
          ],
          answer: 2,
          explain: {
            de: 'Das Gewicht des Stabs wirkt in seiner Mitte und zieht auf der leichten Seite mit.',
            zh: '杆的重量作用在中点，帮着轻的一边往下拉。',
            en: 'The weight of the rod acts at its middle and helps to pull on the light side.'
          }
        }
      ]
    }
  ]
});
