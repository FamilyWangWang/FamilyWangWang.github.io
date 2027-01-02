/* MK-B39 · Die Mitte der Hypotenuse: gleich weit zu allen Ecken / 斜边的中点：到三个顶点一样远 / The midpoint of the hypotenuse: equally far from all corners */
Lab.lesson({
  id: 'MK-B39',
  requires: [{ src: 'sims/hypo3d.js', module: true }],
  sim: () => Sims.hypo3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'leiter', w: 60, hide: true },
      text: {
        de: 'Eine **10 m** lange Leiter lehnt an der Wand. Auf der mittleren Sprosse **M** sitzt eine Katze.\n\nDie Leiter rutscht langsam ab: Der Fuß gleitet nach außen, die Spitze nach unten. Auf welcher Linie bewegt sich die Katze?',
        zh: '一架 **10 m** 长的梯子靠在墙上。正中间的横档 **M** 上坐着一只猫。\n\n梯子慢慢滑下：梯脚向外滑，顶端向下滑。猫沿什么线运动？',
        en: 'A ladder **10 m** long leans against the wall. On the middle rung **M** sits a cat.\n\nThe ladder slowly slips down: the foot slides outwards, the top downwards. Along which line does the cat move?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'leiter', w: 60, hide: true, locked: ['w'] },
      text: { de: 'Welche Form hat die Bahn der Katze?', zh: '猫的路线是什么形状？', en: 'What shape is the path of the cat?' },
      options: [
        { de: 'eine gerade Strecke', zh: '一条直线段', en: 'a straight segment' },
        { de: 'ein Bogen, der zur Ecke hin durchhängt', zh: '向墙角凹进去的弧', en: 'an arc that sags towards the corner' },
        { de: 'ein Viertelkreis um die Ecke C', zh: '以墙角 C 为圆心的四分之一圆', en: 'a quarter circle about the corner C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'leiter', w: 60, reset: true },
      text: {
        de: 'Lass die Leiter rutschen: Stelle **80°** und **20°** ein. Achte auf die grüne Strecke CM.',
        zh: '让梯子滑下：调到 **80°** 和 **20°**。注意绿线 CM。',
        en: 'Let the ladder slip: set **80°** and **20°**. Watch the green segment CM.'
      },
      goal: s => s.seen.includes('l:80') && s.seen.includes('l:20'),
      done: {
        de: 'CM ist immer **5 m**, die Hälfte der Leiter. Also bleibt M auf einem Kreis um C.\n\nGrund: Ergänze das Dreieck zu einem **Rechteck**. Seine Diagonalen sind gleich lang und halbieren einander. CM ist eine halbe Diagonale, genau wie AM und BM.',
        zh: 'CM 总是 **5 m**，即梯子的一半。所以 M 在以 C 为圆心的圆上。\n\n理由：把三角形补成**长方形**。它的对角线一样长，而且互相平分。CM 是半条对角线，AM 和 BM 也是。',
        en: 'CM is always **5 m**, half of the ladder. So M stays on a circle about C.\n\nReason: complete the triangle to a **rectangle**. Its diagonals are equally long and bisect each other. CM is half a diagonal, just like AM and BM.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spitze', g: 120, hide: true, locked: ['g'] },
      text: {
        de: 'Nun ist der Winkel bei C **120°**, AB ist weiter 10 lang. Ist CM jetzt kürzer oder länger als 5?',
        zh: '现在 C 处的角是 **120°**，AB 仍长 10。CM 比 5 短还是长？',
        en: 'Now the angle at C is **120°**, and AB is still 10 long. Is CM now shorter or longer than 5?'
      },
      options: [{ de: 'kürzer', zh: '短', en: 'shorter' }, { de: 'länger', zh: '长', en: 'longer' }, { de: 'genau 5', zh: '正好 5', en: 'exactly 5' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spitze', g: 90, reset: true },
      text: { de: 'Vergleiche **120°**, **90°** und **60°**.', zh: '比较 **120°**、**90°** 和 **60°**。', en: 'Compare **120°**, **90°** and **60°**.' },
      goal: s => s.seen.includes('w:120') && s.seen.includes('w:90') && s.seen.includes('w:60'),
      done: {
        de: 'Stumpfer Winkel: kürzer als 5. Spitzer Winkel: länger. Nur beim **rechten** Winkel genau 5.\n\nDarum gilt auch die Umkehrung: Ist die Seitenhalbierende halb so lang wie ihre Seite, dann ist der Winkel bei C ein rechter.',
        zh: '钝角：比 5 短。锐角：比 5 长。只有**直角**时正好是 5。\n\n所以反过来也成立：如果中线是所对边的一半，那么 C 处就是直角。',
        en: 'Obtuse angle: shorter than 5. Acute angle: longer. Exactly 5 only for the **right** angle.\n\nThat is why the converse holds too: if the median is half as long as its side, the angle at C is a right angle.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zwei', a: 20, b: 50 },
      text: {
        de: 'In Wettbewerben liegen oft **zwei** rechtwinklige Dreiecke über derselben Strecke AB. Verbinde dann die Mitte M mit **allen** Ecken.\n\nPlötzlich gibt es vier gleich lange Strecken, MA = MB = MC = MD, und lauter gleichschenklige Dreiecke.',
        zh: '竞赛里常有**两个**直角三角形共用一条斜边 AB。这时把中点 M 与**所有**顶点连起来。\n\n一下子就有四条等长的线段 MA = MB = MC = MD，到处都是等腰三角形。',
        en: 'In competitions **two** right-angled triangles often lie over the same segment AB. Then connect the midpoint M with **all** corners.\n\nSuddenly there are four equal segments, MA = MB = MC = MD, and isosceles triangles everywhere.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', a: 20, b: 50, hide: true, locked: ['a', 'b'] },
      text: {
        de: 'Winkel BAC = 20° und Winkel BAD = 50°, also Winkel CAD = 30°. Wie groß ist der Winkel **CMD**?',
        zh: '角 BAC = 20°，角 BAD = 50°，所以角 CAD = 30°。角 **CMD** 多大？',
        en: 'Angle BAC = 20° and angle BAD = 50°, so angle CAD = 30°. How large is the angle **CMD**?'
      },
      options: [{ de: '30°', zh: '30°', en: '30°' }, { de: '60°', zh: '60°', en: '60°' }, { de: '90°', zh: '90°', en: '90°' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', a: 20, b: 50, reset: true },
      text: {
        de: 'Stelle die Figur so ein, dass das Dreieck CMD **rechtwinklig** ist.',
        zh: '调整图形，使三角形 CMD 是**直角三角形**。',
        en: 'Set the figure so that the triangle CMD is **right-angled**.'
      },
      goal: s => s.seen.some(x => { const [p, a, b] = x.split(':'); return p === 'z' && b - a === 45; }),
      done: {
        de: 'Dafür muss der Winkel CAD **45°** groß sein.\n\nDas Dreieck AMC ist gleichschenklig, darum hat sein Außenwinkel BMC die doppelte Größe von BAC. Ebenso ist BMD das Doppelte von BAD. Die Differenz ist das Doppelte von CAD.',
        zh: '这时角 CAD 必须是 **45°**。\n\n三角形 AMC 是等腰的，所以它的外角 BMC 是 BAC 的两倍。同样，BMD 是 BAD 的两倍。相减就是 CAD 的两倍。',
        en: 'For this the angle CAD must be **45°**.\n\nThe triangle AMC is isosceles, so its exterior angle BMC is twice BAC. In the same way BMD is twice BAD. The difference is twice CAD.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein rechtwinkliges Dreieck hat die Katheten 6 und 8. Wie lang ist die Strecke vom rechten Winkel zur Mitte der Hypotenuse?',
            zh: '直角三角形的直角边是 6 和 8。从直角顶点到斜边中点有多长？',
            en: 'A right-angled triangle has legs 6 and 8. How long is the segment from the right angle to the midpoint of the hypotenuse?'
          },
          options: [{ de: '7', zh: '7', en: '7' }, { de: '4,8', zh: '4.8', en: '4.8' }, { de: '5', zh: '5', en: '5' }],
          answer: 2,
          explain: {
            de: 'Die Hypotenuse ist 10 lang, die Hälfte davon 5. 4,8 ist die Höhe.',
            zh: '斜边长 10，一半是 5。4.8 是高。',
            en: 'The hypotenuse is 10 long, half of it is 5. 4.8 is the altitude.'
          }
        },
        {
          q: {
            de: 'Im Dreieck ABC ist M die Mitte von AB, und CM = AM. Was folgt?',
            zh: '三角形 ABC 中，M 是 AB 的中点，CM = AM。可以推出什么？',
            en: 'In the triangle ABC, M is the midpoint of AB, and CM = AM. What follows?'
          },
          options: [
            { de: 'Das Dreieck ist gleichseitig.', zh: '三角形是等边的。', en: 'The triangle is equilateral.' },
            { de: 'Bei C ist ein rechter Winkel.', zh: 'C 处是直角。', en: 'There is a right angle at C.' },
            { de: 'CA = CB', zh: 'CA = CB', en: 'CA = CB' }
          ],
          answer: 1,
          explain: {
            de: 'Die Dreiecke AMC und BMC sind gleichschenklig. Die Winkel bei C ergeben zusammen die Hälfte von 180°.',
            zh: '三角形 AMC 和 BMC 都是等腰的，C 处两个角之和是 180° 的一半。',
            en: 'The triangles AMC and BMC are isosceles. The angles at C together make half of 180°.'
          }
        },
        {
          q: {
            de: 'Ein rechtwinkliges Dreieck hat einen Winkel von 30°. Was gilt für die kürzeste Seite?',
            zh: '直角三角形有一个 30° 的角。最短边有什么性质？',
            en: 'A right-angled triangle has an angle of 30°. What holds for the shortest side?'
          },
          options: [
            { de: 'Sie ist halb so lang wie die Hypotenuse.', zh: '它是斜边的一半。', en: 'It is half as long as the hypotenuse.' },
            { de: 'Sie ist ein Drittel der Hypotenuse.', zh: '它是斜边的三分之一。', en: 'It is one third of the hypotenuse.' },
            { de: 'Sie ist halb so lang wie die andere Kathete.', zh: '它是另一条直角边的一半。', en: 'It is half as long as the other leg.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Mitte der Hypotenuse bildet mit der kürzesten Seite ein gleichseitiges Dreieck.',
            zh: '斜边中点与最短边组成一个等边三角形。',
            en: 'The midpoint of the hypotenuse forms an equilateral triangle with the shortest side.'
          }
        },
        {
          q: {
            de: 'In einem spitzwinkligen Dreieck ABC sind E und F die Fußpunkte der Höhen von A und B. M ist die Mitte von AB. Was gilt sicher?',
            zh: '锐角三角形 ABC 中，E、F 是从 A、B 所作高的垂足，M 是 AB 的中点。什么一定成立？',
            en: 'In an acute triangle ABC, E and F are the feet of the altitudes from A and B. M is the midpoint of AB. What certainly holds?'
          },
          options: [{ de: 'EF = AB', zh: 'EF = AB', en: 'EF = AB' }, { de: 'ME = EF', zh: 'ME = EF', en: 'ME = EF' }, { de: 'ME = MF', zh: 'ME = MF', en: 'ME = MF' }],
          answer: 2,
          explain: {
            de: 'Die Dreiecke ABE und ABF haben rechte Winkel bei E und F, also ist beides die Hälfte von AB.',
            zh: '三角形 ABE 和 ABF 在 E、F 处是直角，所以两者都是 AB 的一半。',
            en: 'The triangles ABE and ABF have right angles at E and F, so both are half of AB.'
          }
        }
      ]
    }
  ]
});
