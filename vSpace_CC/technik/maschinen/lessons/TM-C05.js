/* TM-C05 · Der Quadrokopter: fliegen mit vier Rotoren / 四旋翼无人机：用四个旋翼飞行 / The quadcopter: flying with four rotors */
Lab.lesson({
  id: 'TM-C05',
  requires: [{ src: 'sims/quad3d.js', module: true }],
  sim: () => Sims.quad3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schub', n: 0, reset: true, locked: ['n'] },
      text: {
        de: 'Eine Drohne mit vier Rotoren hat kein Ruder, keine Klappen und kein Lenkrad. Die Rotorblätter sind starr. Verändern kann sie nur eines: **wie schnell sich jeder einzelne Rotor dreht**.\n\nTrotzdem fliegt sie in jede Richtung. Wie macht sie das? Unsere wiegt 1 kg.',
        zh: '四旋翼无人机没有舵，没有襟翼，也没有方向盘。桨叶是固定的。它只能改变一样东西：**每个旋翼转得多快**。\n\n可它却能朝任何方向飞。怎么做到的？我们这架重 1 kg。',
        en: 'A drone with four rotors has no rudder, no flaps and no steering wheel. The rotor blades are rigid. It can change only one thing: **how fast each single rotor turns**.\n\nStill it flies in every direction. How does it do that? Ours weighs 1 kg.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schub', n: 0, reset: true },
      text: {
        de: 'Erhöhe die Drehzahl aller vier Rotoren. Schau bei **3000**, bei welcher Drehzahl sie **schwebt** und was bei **9000** geschieht.',
        zh: '提高四个旋翼的转速。看看 **3000** 时怎样，多少转时能**悬停**，**9000** 时又怎样。',
        en: 'Raise the speed of all four rotors. Look at **3000**, at which speed it **hovers** and what happens at **9000**.'
      },
      goal: s => ['n:3000', 'n:6000', 'n:9000'].every(x => s.seen.includes(x)),
      done: {
        de: 'Bei 6000 pro Minute sind Auftrieb und Gewicht gleich: 9,8 N. Bei 3000 sind es nur 2,5 N, also **ein Viertel**. Doppelt so schnelle Rotoren schieben doppelt so viel Luft, und das auch noch doppelt so schnell: 2 · 2 = 4.',
        zh: '每分钟 6000 转时，升力和重力相等：9.8 N。3000 转时只有 2.5 N，也就是**四分之一**。旋翼快一倍，推下去的空气多一倍，而且空气的速度也快一倍：2 · 2 = 4。',
        en: 'At 6000 per minute lift and weight are equal: 9.8 N. At 3000 it is only 2.5 N, that is, **a quarter**. Rotors twice as fast push twice as much air, and also twice as fast: 2 · 2 = 4.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drall', sinn: 'alle', hide: true, locked: ['sinn'] },
      text: {
        de: 'Die Drohne schwebt. Angenommen, alle vier Rotoren drehen sich **gegen den Uhrzeigersinn**. Was macht der Körper der Drohne?',
        zh: '无人机悬停着。假设四个旋翼都**逆时针**转。机身会怎样？',
        en: 'The drone hovers. Suppose all four rotors turn **anticlockwise**. What does the body of the drone do?'
      },
      options: [
        { de: 'Er dreht sich im Uhrzeigersinn.', zh: '顺时针转。', en: 'It turns clockwise.' },
        { de: 'Er dreht sich gegen den Uhrzeigersinn.', zh: '逆时针转。', en: 'It turns anticlockwise.' },
        { de: 'Er bleibt ruhig.', zh: '保持不动。', en: 'It stays still.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'drall', sinn: 'alle', reset: true },
      text: {
        de: 'Sieh es dir an. Lass dann **zwei links- und zwei rechtsherum** laufen.',
        zh: '看一看。然后让**两个左转、两个右转**。',
        en: 'Have a look. Then let **two run one way and two the other**.'
      },
      goal: s => s.seen.includes('d:alle') && s.seen.includes('d:paare'),
      done: {
        de: 'Jeder Motor stößt sich am Körper ab: Der Rotor dreht links herum, der Körper wird rechts herum gedrückt. Laufen zwei Paare gegeneinander, heben sich diese Wirkungen auf. Ein Hubschrauber mit nur einem Hauptrotor braucht dafür einen Heckrotor.',
        zh: '每个电机都是靠推机身来转动旋翼的：旋翼向左转，机身就被推向右转。两对旋翼方向相反，作用就互相抵消。只有一个主旋翼的直升机，则要靠尾桨来平衡。',
        en: 'Every motor pushes off from the body: the rotor turns to the left, the body is pushed to the right. If two pairs run against each other, these effects cancel. A helicopter with only one main rotor needs a tail rotor for this.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'steuern', sch: 'keiner', hide: true, locked: ['sch'] },
      text: {
        de: 'Die Drohne soll **vorwärts** fliegen. Welche Rotoren müssen schneller laufen?',
        zh: '要让无人机**向前**飞，哪些旋翼要转得更快？',
        en: 'The drone is to fly **forwards**. Which rotors have to run faster?'
      },
      options: [
        { de: 'die beiden vorderen', zh: '前面两个', en: 'the two at the front' },
        { de: 'die beiden hinteren', zh: '后面两个', en: 'the two at the rear' },
        { de: 'alle vier gleich viel', zh: '四个一样多', en: 'all four by the same amount' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'steuern', sch: 'keiner', reset: true },
      text: {
        de: 'Fliege **vorwärts**. Finde dann heraus, was passiert, wenn die beiden **roten**, einander schräg gegenüberliegenden Rotoren schneller laufen.',
        zh: '让它**向前**飞。然后看看，斜对角的两个**红色**旋翼转得更快时会怎样。',
        en: 'Fly **forwards**. Then find out what happens when the two **red** rotors diagonally opposite each other run faster.'
      },
      goal: s => s.seen.includes('v:hinten') && s.seen.includes('v:rot'),
      done: {
        de: 'Hinten schneller: Das Heck hebt sich, die Drohne neigt sich nach vorn, und der Auftrieb zieht sie schräg nach vorn. Rot schneller, Blau langsamer: Der Auftrieb bleibt gleich und waagerecht verteilt, aber der Körper **dreht sich** nach rechts, gegen die Richtung der roten Rotoren.',
        zh: '后面更快：尾部抬起，机身前倾，升力就把它斜着往前拉。红色更快、蓝色更慢：总升力不变，机身保持水平，却向右**转动**，和红色旋翼的方向相反。',
        en: 'Rear faster: the tail lifts, the drone tilts forwards, and the lift pulls it slantwise ahead. Red faster, blue slower: the lift stays the same and evenly spread, but the body **turns** to the right, against the direction of the red rotors.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'steuern', sch: 'links' },
      text: {
        de: 'Vier Zahlen genügen: hoch und runter, vor und zurück, links und rechts, drehen. Jede Bewegung ist nur eine andere Mischung der vier Drehzahlen.\n\nVon allein bleibt so ein Gerät aber keine Sekunde in der Luft. Ein kleiner **Kreiselsensor** misst hunderte Male pro Sekunde, wie schräg es liegt, und der Computer korrigiert sofort. Genau das hat Drohnen für jeden möglich gemacht.',
        zh: '四个数就够了：上下、前后、左右、旋转。每种动作只是四个转速的不同搭配。\n\n但这样的飞行器自己连一秒钟都稳不住。一个小小的**陀螺仪传感器**每秒几百次测量它倾斜了多少，计算机立即修正。正是这一点，让人人都能玩无人机。',
        en: 'Four numbers are enough: up and down, forwards and back, left and right, turning. Every movement is just a different mixture of the four speeds.\n\nBut left alone such a device does not stay in the air for a second. A small **gyro sensor** measures hundreds of times a second how much it tilts, and the computer corrects it at once. This is exactly what has made drones possible for everyone.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Rotoren drehen sich 1,5-mal so schnell wie beim Schweben. Der Auftrieb ist dann …',
            zh: '旋翼转速是悬停时的 1.5 倍。升力是……',
            en: 'The rotors turn 1.5 times as fast as when hovering. The lift is then …'
          },
          options: [
            { de: '1,5-mal so groß', zh: '1.5 倍', en: '1.5 times as large' },
            { de: '2,25-mal so groß', zh: '2.25 倍', en: '2.25 times as large' },
            { de: '3-mal so groß', zh: '3 倍', en: '3 times as large' }
          ],
          answer: 1,
          explain: { de: '1,5 · 1,5 = 2,25', zh: '1.5 · 1.5 = 2.25', en: '1.5 · 1.5 = 2.25' }
        },
        {
          q: {
            de: 'Wohin fliegt die Drohne, wenn die beiden **linken** Rotoren schneller laufen?',
            zh: '**左边**两个旋翼转得更快时，无人机往哪飞？',
            en: 'Where does the drone fly when the two **left** rotors run faster?'
          },
          options: [{ de: 'nach links', zh: '向左', en: 'to the left' }, { de: 'nach oben', zh: '向上', en: 'upwards' }, { de: 'nach rechts', zh: '向右', en: 'to the right' }],
          answer: 2,
          explain: { de: 'Links hebt sie sich, also neigt sie sich nach rechts.', zh: '左边抬起，所以向右倾。', en: 'It rises on the left, so it tilts to the right.' }
        },
        {
          q: { de: 'Wozu hat ein Hubschrauber einen Heckrotor?', zh: '直升机为什么有尾桨？', en: 'Why does a helicopter have a tail rotor?' },
          options: [
            { de: 'Er verhindert, dass sich der Rumpf mitdreht.', zh: '防止机身跟着转。', en: 'It prevents the body from turning.' },
            { de: 'Er schiebt den Hubschrauber vorwärts.', zh: '把直升机往前推。', en: 'It pushes the helicopter forwards.' },
            { de: 'Er kühlt den Motor.', zh: '给发动机降温。', en: 'It cools the engine.' }
          ],
          answer: 0,
          explain: { de: 'Der Rumpf würde sich sonst entgegen dem Hauptrotor drehen.', zh: '否则机身会朝主旋翼的反方向转。', en: 'Otherwise the body would turn against the main rotor.' }
        }
      ]
    }
  ]
});
