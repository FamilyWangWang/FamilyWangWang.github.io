/* J-C05 · Ein Bauplan / 同一张蓝图 / One building plan */
Lab.lesson({
  id: 'J-C05',
  requires: [{ src: 'sims/glied3d.js', module: true }],
  sim: () => Sims.glied3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { tier: 'mensch', kn: 'alle', reset: true, locked: ['tier', 'kn'] },
      text: {
        de: 'Das sind die Knochen deines Arms. Von oben nach unten: **ein** Oberarmknochen (rot), **zwei** Unterarmknochen, Elle und Speiche (blau), mehrere kleine Handwurzelknochen (grün), dann Mittelhand und Finger (gelb).\n\nMerk dir diese Reihenfolge: eins, zwei, viele kleine, fünf Strahlen.',
        zh: '这是你手臂的骨头。从上到下：**一**根肱骨（红色），前臂**两**根骨头，即尺骨和桡骨（蓝色），几块小小的腕骨（绿色），然后是掌骨和指骨（黄色）。\n\n记住这个顺序：一根，两根，许多小块，五条分支。',
        en: 'These are the bones of your arm. From top to bottom: **one** upper arm bone (red), **two** forearm bones, ulna and radius (blue), several small wrist bones (green), then palm and fingers (yellow).\n\nRemember this order: one, two, many small ones, five rays.'
      }
    },
    {
      type: 'predict',
      sim: { tier: 'delfin', kn: 'alle', hide: true, reset: true, locked: ['tier', 'kn'] },
      text: {
        de: 'Von außen sieht die Flosse eines Delfins glatt aus wie ein Paddel. Was steckt darin?',
        zh: '从外面看，海豚的鳍光滑得像一把桨。里面是什么？',
        en: 'From outside a dolphin’s flipper looks as smooth as a paddle. What is inside it?'
      },
      options: [
        { de: 'Strahlen wie in der Flosse eines Fisches', zh: '像鱼鳍那样的鳍条', en: 'rays as in the fin of a fish' },
        { de: 'nur Fett und Muskeln, keine Knochen', zh: '只有脂肪和肌肉，没有骨头', en: 'only fat and muscles, no bones' },
        { de: 'dieselbe Knochenfolge wie im Arm des Menschen', zh: '和人的手臂同样顺序的骨头', en: 'the same sequence of bones as in a human arm' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { tier: 'delfin', kn: 'alle', reset: true },
      text: {
        de: 'Sieh dir den Delfin an und danach die Fledermaus. Hebe bei beiden die Finger hervor.',
        zh: '看看海豚，再看看蝙蝠。把两者的指骨突出显示。',
        en: 'Look at the dolphin and then at the bat. Highlight the fingers in both.'
      },
      goal: s => s.seen.includes('k:delfin:finger') && s.seen.includes('k:fledermaus:finger'),
      done: {
        de: 'Beide haben fünf Finger! Beim Delfin sind sie kurz und haben besonders viele Glieder. Bei der Fledermaus sind vier davon riesig lang und spannen die Flughaut auf. Der Daumen ist die kleine Kralle oben.',
        zh: '两者都有五指！海豚的指很短，但指节特别多。蝙蝠有四根指极长，撑开飞行用的皮膜。拇指就是上面的小爪。',
        en: 'Both have five fingers! In the dolphin they are short and have an especially large number of joints. In the bat four of them are enormously long and stretch the flight skin. The thumb is the small claw at the top.'
      }
    },
    {
      type: 'predict',
      sim: { tier: 'pferd', kn: 'alle', hide: true, reset: true, locked: ['tier', 'kn'] },
      text: { de: 'Und das Pferd? Womit berührt sein Vorderbein den Boden?', zh: '那么马呢？它的前腿用什么部位着地？', en: 'And the horse? What does its front leg touch the ground with?' },
      options: [
        { de: 'mit der Spitze eines einzigen Fingers', zh: '一根指头的尖端', en: 'with the tip of a single finger' },
        { de: 'mit der ganzen Handfläche', zh: '整个手掌', en: 'with the whole palm' },
        { de: 'mit fünf verwachsenen Fingern', zh: '五根长在一起的指头', en: 'with five fingers grown together' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { tier: 'pferd', kn: 'alle', reset: true },
      text: {
        de: 'Suche beim Pferd die Handwurzel und den Finger. Wo sitzt also das „Knie“ des Vorderbeins?',
        zh: '找出马的腕骨和指骨。那么前腿的“膝盖”到底在哪里？',
        en: 'Find the wrist bones and the finger in the horse. So where is the “knee” of the front leg?'
      },
      goal: s => s.seen.includes('k:pferd:wurzel') && s.seen.includes('k:pferd:finger'),
      done: {
        de: 'Was wie ein Knie aussieht, ist die Handwurzel. Darunter kommt nur noch der Mittelfinger, und der Huf ist sein Nagel. Mit langen, schlanken Beinen rennt es sich schnell.',
        zh: '看起来像膝盖的地方其实是手腕。下面只有中指，蹄子就是它的指甲。腿又长又细，跑得就快。',
        en: 'What looks like a knee is the wrist. Below it there is only the middle finger, and the hoof is its nail. Long, slender legs make for fast running.'
      }
    },
    {
      type: 'task',
      sim: { tier: 'fledermaus', kn: 'alle', reset: true },
      text: { de: 'Vergleiche nun zwei Flügel: Fledermaus und Libelle.', zh: '现在比较两种翅膀：蝙蝠和蜻蜓。', en: 'Now compare two wings: bat and dragonfly.' },
      goal: s => s.seen.includes('t:fledermaus') && s.seen.includes('t:libelle'),
      done: {
        de: 'Beide fliegen, aber der Libellenflügel hat keinen einzigen Knochen. Gleiche Aufgabe, anderer Bau: Das nennt man [[analogie|analog]]. Gleicher Bau trotz verschiedener Aufgaben heißt [[homologie|homolog]].',
        zh: '两者都能飞，但蜻蜓翅膀里一根骨头也没有。功能相同，结构不同，这叫[[analogie|同功]]。功能不同，结构却相同，这叫[[homologie|同源]]。',
        en: 'Both fly, but the dragonfly’s wing has not a single bone. Same task, different structure: this is called [[analogie|analogous]]. Same structure despite different tasks is called [[homologie|homologous]].'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum haben Arm, Flosse und Fledermausflügel denselben Grundbauplan?',
            zh: '手臂、鳍和蝙蝠翅膀为什么有相同的基本结构？',
            en: 'Why do arm, flipper and bat wing have the same basic plan?'
          },
          options: [
            { de: 'Weil sie dieselbe Aufgabe haben.', zh: '因为它们的任务相同。', en: 'Because they have the same task.' },
            { de: 'Weil diese Tiere gemeinsame Vorfahren haben.', zh: '因为这些动物有共同的祖先。', en: 'Because these animals have common ancestors.' },
            { de: 'Weil es Zufall ist.', zh: '因为是巧合。', en: 'Because it is chance.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Bauplan wurde vererbt und in jeder Gruppe anders abgewandelt.',
            zh: '这个结构遗传下来，在各个类群中发生了不同的改变。',
            en: 'The plan was inherited and modified differently in each group.'
          }
        },
        {
          q: {
            de: 'Welches Paar ist analog, also ähnlich in der Aufgabe, aber nicht im Bau?',
            zh: '哪一对是同功器官，也就是功能相似而结构不同？',
            en: 'Which pair is analogous, that is, similar in task but not in structure?'
          },
          options: [
            { de: 'Arm des Menschen und Vorderbein der Katze', zh: '人的手臂和猫的前腿', en: 'human arm and front leg of the cat' },
            { de: 'Flosse des Delfins und Flügel der Fledermaus', zh: '海豚的鳍和蝙蝠的翅膀', en: 'flipper of the dolphin and wing of the bat' },
            { de: 'Grabschaufel des Maulwurfs und Grabbein der Maulwurfsgrille', zh: '鼹鼠的前掌和蝼蛄的挖掘足', en: 'digging hand of the mole and digging leg of the mole cricket' }
          ],
          answer: 2,
          explain: {
            de: 'Der Maulwurf hat Knochen, die Maulwurfsgrille ist ein Insekt mit Außenskelett. Beide graben.',
            zh: '鼹鼠有骨头，蝼蛄是有外骨骼的昆虫。两者都会挖土。',
            en: 'The mole has bones, the mole cricket is an insect with an exoskeleton. Both dig.'
          }
        },
        {
          q: {
            de: 'Du findest ein Tierskelett. Im Vorderbein folgen auf einen Knochen zwei, dann viele kleine und vier Zehen. Was schließt du daraus?',
            zh: '你发现一具动物骨骼。前腿里先是一根骨头，接着两根，然后许多小块和四根趾。由此能推断什么？',
            en: 'You find an animal skeleton. In the front leg one bone is followed by two, then many small ones and four toes. What do you conclude?'
          },
          options: [
            {
              de: 'Es gehört zu den Landwirbeltieren, ein Finger ist zurückgebildet.',
              zh: '它属于陆生脊椎动物，有一根指退化了。',
              en: 'It belongs to the land vertebrates; one finger has been reduced.'
            },
            { de: 'Es ist ein Insekt.', zh: '它是昆虫。', en: 'It is an insect.' },
            { de: 'Es ist sicher ein Fisch.', zh: '它肯定是鱼。', en: 'It is certainly a fish.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Zahl der Finger kann abnehmen, die Reihenfolge der Knochen bleibt.',
            zh: '指的数目可以减少，骨头的顺序不变。',
            en: 'The number of fingers can decrease, the order of the bones stays.'
          }
        }
      ]
    }
  ]
});
