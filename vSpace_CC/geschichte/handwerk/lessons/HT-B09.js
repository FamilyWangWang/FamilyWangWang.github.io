/* HT-B09 · Die Bockwindmühle: ein Haus, das sich dreht / 木架风车：会转身的房子 / The post mill: a house that turns */
Lab.lesson({
  id: 'HT-B09',
  requires: [{ src: 'sims/bockmuehle3d.js', module: true }],
  sim: () => Sims.bockmuehle3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'drehen', m: 30, locked: ['m'] },
      text: {
        de: 'Im **12. Jahrhundert** taucht in Nordwesteuropa eine neue Maschine auf: die **Bockwindmühle**. Sie mahlt Korn, ohne dass Mensch oder Tier das Rad drehen muss, und sie braucht keinen Bach.\n\nSchau genau hin: Das ganze Haus mit Flügeln, Getriebe und Mahlsteinen sitzt auf **einem einzigen Pfosten**, dem **Hausbaum**. Warum baut man so etwas Wackeliges?',
        zh: '**12 世纪**，欧洲西北部出现了一种新机器：**木架风车**。它磨粮食既不用人推，也不用牲口拉，还不需要溪流。\n\n仔细看：整座房子，连同风叶、齿轮和磨石，都架在**一根柱子**上，这就是**中心柱**。为什么要造得这么悬呢？',
        en: 'In the **12th century** a new machine appears in north-western Europe: the **post mill**. It grinds grain without people or animals turning the wheel, and it needs no stream.\n\nLook closely: the whole house with sails, gears and millstones sits on **one single post**. Why build something so wobbly?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drehen', m: 30, hide: true, locked: ['m'] },
      text: {
        de: 'Der Wind hat gedreht und bläst die Flügel jetzt genau **von der Seite** an. Was muss der Müller an einer Bockwindmühle drehen?',
        zh: '风向变了，现在正好从**侧面**吹向风叶。木架风车的磨坊主要转动什么？',
        en: 'The wind has shifted and now blows at the sails exactly **from the side**. What must the miller of a post mill turn?'
      },
      options: [
        { de: 'nur die Dachkappe mit den Flügeln', zh: '只转带风叶的屋顶', en: 'only the cap of the roof with the sails' },
        { de: 'das ganze Mühlenhaus', zh: '整座磨坊', en: 'the whole mill house' },
        { de: 'nur die Mahlsteine', zh: '只转磨石', en: 'only the millstones' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'drehen', m: 30, reset: true },
      text: { de: 'Drehe die Mühle **genau in den Wind**.', zh: '把风车转到**正对着风**。', en: 'Turn the mill **exactly into the wind**.' },
      goal: s => s.seen.includes('m:120'),
      done: {
        de: 'Jetzt trifft der Wind die Flügel von vorn. Im Modell kostet schon eine Abweichung von 30° etwa ein Drittel der Leistung, bei 60° bleibt nur ein Achtel. Der Wind wechselt oft. Deshalb war es so wichtig, dass sich das Haus drehen lässt.',
        zh: '现在风从正面吹到风叶上。模型里，只偏 30° 就损失约三分之一的功率，偏 60° 只剩八分之一。风向常变，所以房子能转动非常重要。',
        en: 'Now the wind hits the sails from the front. In the model a deviation of only 30° already costs about a third of the power, at 60° only an eighth is left. The wind often changes. That is why it was so important that the house can be turned.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'steert', r: 2, hide: true, locked: ['r'] },
      text: {
        de: 'Hinten ragt ein langer Balken heraus, der **Steert**. Drückt man **2 m** vom Hausbaum entfernt quer dagegen, braucht man im Modell **1200 N**. Wie viel braucht man in **8 m** Abstand?',
        zh: '房子后面伸出一根长木杆，叫**尾杆**。在离中心柱 **2 m** 处横着推，模型里需要 **1200 N**。在 **8 m** 处推，需要多少？',
        en: 'A long beam sticks out at the back, the **tail pole**. If you push sideways against it **2 m** from the post, you need **1200 N** in the model. How much do you need at a distance of **8 m**?'
      },
      options: [{ de: '300 N', zh: '300 N', en: '300 N' }, { de: '1200 N', zh: '1200 N', en: '1200 N' }, { de: '4800 N', zh: '4800 N', en: '4800 N' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'steert', r: 2, reset: true },
      text: {
        de: 'Eine Person soll es allein schaffen. Finde einen Platz, an dem höchstens **400 N** nötig sind.',
        zh: '要让一个人就能推动。找一个最多只需 **400 N** 的位置。',
        en: 'One person should manage it alone. Find a place where at most **400 N** are needed.'
      },
      goal: s => ['r:6', 'r:7', 'r:8'].some(x => s.seen.includes(x)),
      done: {
        de: 'Viermal so weit weg heißt: nur ein Viertel der Kraft, dafür ein viermal so langer Weg. Der Steert ist ein **Hebel**. Oft half zusätzlich ein Flaschenzug, den man an Pfählen rund um die Mühle einhängte.',
        zh: '离得四倍远，力只要四分之一，但要多走四倍的路。尾杆就是一根**杠杆**。风车四周还常打一圈木桩，把滑轮组挂上去帮忙拉。',
        en: 'Four times as far away means: only a quarter of the force, but a path four times as long. The tail pole is a **lever**. Often a block and tackle helped as well, hooked to stakes around the mill.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rad', n: '9', hide: true, locked: ['n'] },
      text: {
        de: 'Die Flügel drehen sich **15-mal** in der Minute. Auf ihrer Welle sitzt ein Rad mit **72 Kämmen** (Holzzähnen). Es greift in ein kleines Rad mit **9 Stäben**, das den Mahlstein dreht. Wie oft dreht sich der Stein in der Minute?',
        zh: '风叶每分钟转 **15 圈**。同一根轴上有一个带 **72 个木齿**的大轮，咬住一个有 **9 根齿棒**的小轮，小轮带动磨石。磨石每分钟转多少圈？',
        en: 'The sails turn **15 times** a minute. On their shaft sits a wheel with **72 cogs** (wooden teeth). It meshes with a small wheel with **9 bars** that turns the millstone. How often does the stone turn in a minute?'
      },
      options: [{ de: 'etwa 2-mal', zh: '约 2 圈', en: 'about 2 times' }, { de: '15-mal', zh: '15 圈', en: '15 times' }, { de: '120-mal', zh: '120 圈', en: '120 times' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rad', n: '24', reset: true },
      text: {
        de: 'Baue das kleine Rad ein, mit dem der Mahlstein **120-mal** in der Minute läuft.',
        zh: '装上合适的小轮，让磨石每分钟转 **120 圈**。',
        en: 'Fit the small wheel that makes the millstone run **120 times** a minute.'
      },
      goal: s => s.seen.includes('n:9'),
      done: {
        de: '72 : 9 = 8. Bei jeder Umdrehung der Flügel dreht sich der Stein achtmal. Aus langsam und stark wird schnell und schwächer. Solche Zahlen sind echt: In der Britzer Mühle in Berlin läuft der Weizenstein mit bis zu etwa **130** Umdrehungen pro Minute, die Flügel mit etwa 17. Sie hat dafür zwei Radpaare hintereinander.',
        zh: '72 ÷ 9 = 8。风叶转一圈，磨石转八圈。慢而有力变成了快而力小。这样的转速是真实的：柏林的布里茨风车，风叶每分钟约 17 圈，小麦磨石最高约 **130** 圈，用的是前后两对齿轮。',
        en: '72 : 9 = 8. For every turn of the sails the stone turns eight times. Slow and strong becomes fast and weaker. Such numbers are real: in the Britz mill in Berlin the wheat stone runs at up to about **130** turns per minute, the sails at about 17. It uses two pairs of wheels one after the other.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'segel', v: 6, tuch: 'voll', hide: true, locked: ['v', 'tuch'] },
      text: {
        de: 'Der Wind wird **doppelt so schnell**, von 6 auf 12 m/s. Tuch und Stellung der Flügel bleiben gleich, und sie nutzen denselben Anteil des Windes. Was geschieht mit der Leistung?',
        zh: '风速变成**两倍**，从 6 m/s 到 12 m/s。帆布和风叶的朝向都不变，利用风能的比例也一样。功率会怎样？',
        en: 'The wind becomes **twice as fast**, from 6 to 12 m/s. Cloth and position of the sails stay the same, and they use the same share of the wind. What happens to the power?'
      },
      options: [
        { de: 'Sie wird 8-mal so groß.', zh: '变成 8 倍。', en: 'It becomes 8 times as large.' },
        { de: 'Sie verdoppelt sich.', zh: '变成 2 倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'segel', v: 4, tuch: 'voll', reset: true },
      text: {
        de: 'Mahle bei **6 m/s** und danach bei **12 m/s**, beide Male im grünen Bereich.',
        zh: '先在 **6 m/s**、再在 **12 m/s** 的风里磨面，两次都要在绿色范围内。',
        en: 'Grind at **6 m/s** and then at **12 m/s**, both times in the green range.'
      },
      goal: s => s.seen.includes('v:6:voll') && s.seen.includes('v:12:leer'),
      done: {
        de: 'Bei schwachem Wind braucht man das ganze Tuch, bei starkem reichen die nackten Latten. Der Müller musste die Mühle anhalten und jeden Flügel einzeln **bespannen** oder abräumen. Kam ein Sturm überraschend, war das gefährlich: Die Bremse konnte heiß laufen und die hölzerne Mühle in Brand setzen.',
        zh: '风弱时要挂满帆布，风强时光靠木格就够了。磨坊主必须先停下风车，再一片一片地**挂布**或收布。暴风突然来临时很危险：刹车会摩擦发热，可能点燃木头风车。',
        en: 'In a light wind you need all the cloth, in a strong one the bare lattice is enough. The miller had to stop the mill and **dress** or clear each sail separately. A sudden storm was dangerous: the brake could run hot and set the wooden mill on fire.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'drehen', m: 120 },
      text: {
        de: 'Wer die Bockwindmühle erfunden hat, weiß niemand. Aus den **1180er-Jahren** gibt es sichere Belege von drei weit auseinanderliegenden Orten in England. 1191 ließ der Abt Samson von Bury St Edmunds sogar eine Mühle abreißen, die ohne seine Erlaubnis gebaut worden war: Mahlen war ein Geschäft, an dem die Herren verdienten.\n\nIn **Persien** gab es schon im 9. Jahrhundert Windmühlen, aber ganz andere: Ihre Achse stand senkrecht. Ob Europa davon wusste, ist ungeklärt.\n\nSpäter drehte man bei **Holländermühlen** nur noch die Kappe. In Deutschland stehen noch heute etwas mehr als 100 Bockwindmühlen.',
        zh: '没有人知道是谁发明了木架风车。**1180 年代**，英格兰三个相距很远的地方都有可靠的记载。1191 年，贝里圣埃德蒙兹的院长萨姆森甚至下令拆掉一座未经他许可建造的风车：磨面是领主们赚钱的生意。\n\n**波斯**在 9 世纪就有风车，但样子完全不同：它的轴是竖直的。欧洲人是否知道它，至今没有定论。\n\n后来的**荷兰式风车**只需转动顶部。德国今天还留有一百多座木架风车。',
        en: 'Nobody knows who invented the post mill. From the **1180s** there is reliable evidence from three places far apart in England. In 1191 Abbot Samson of Bury St Edmunds even had a mill pulled down that had been built without his permission: grinding was a business from which the lords earned money.\n\nIn **Persia** there were windmills as early as the 9th century, but quite different ones: their axis stood upright. Whether Europe knew of them is not settled.\n\nLater, in **smock and tower mills**, only the cap was turned. In Germany a little more than 100 post mills still stand today.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu dient der Hausbaum?', zh: '中心柱有什么用？', en: 'What is the main post for?' },
          options: [
            { de: 'Er trägt die Mühle, und sie dreht sich um ihn.', zh: '它撑起整座风车，风车绕着它转。', en: 'It carries the mill, and the mill turns around it.' },
            { de: 'Er treibt den Mahlstein an.', zh: '它带动磨石。', en: 'It drives the millstone.' },
            { de: 'Er hält die Flügel fest.', zh: '它固定风叶。', en: 'It holds the sails.' }
          ],
          answer: 0,
          explain: { de: 'Das ganze Haus sitzt drehbar auf diesem einen Pfosten.', zh: '整座房子架在这一根柱子上，可以转动。', en: 'The whole house sits on this one post and can turn.' }
        },
        {
          q: { de: 'Warum ist der Steert so lang?', zh: '尾杆为什么这么长？', en: 'Why is the tail pole so long?' },
          options: [
            { de: 'damit die Mühle schwerer wird', zh: '为了让风车更重', en: 'so that the mill becomes heavier' },
            { de: 'damit weniger Kraft zum Drehen reicht', zh: '这样用较小的力就能转动', en: 'so that less force is enough for turning' },
            { de: 'damit er den Wind einfängt', zh: '为了兜住风', en: 'so that it catches the wind' }
          ],
          answer: 1,
          explain: { de: 'Ein langer Hebel spart Kraft und verlängert den Weg.', zh: '杠杆越长越省力，但要走更长的路。', en: 'A long lever saves force and lengthens the path.' }
        },
        {
          q: {
            de: 'Ein Rad mit 60 Kämmen treibt ein Rad mit 12 Stäben. Das große Rad dreht sich 10-mal pro Minute. Wie oft dreht sich das kleine?',
            zh: '60 个木齿的轮子带动 12 根齿棒的轮子。大轮每分钟转 10 圈，小轮转多少圈？',
            en: 'A wheel with 60 cogs drives a wheel with 12 bars. The large wheel turns 10 times a minute. How often does the small one turn?'
          },
          options: [{ de: '2-mal', zh: '2 圈', en: '2 times' }, { de: '22-mal', zh: '22 圈', en: '22 times' }, { de: '50-mal', zh: '50 圈', en: '50 times' }],
          answer: 2,
          explain: { de: '60 : 12 = 5, und 5 · 10 = 50.', zh: '60 ÷ 12 = 5，5 × 10 = 50。', en: '60 : 12 = 5, and 5 · 10 = 50.' }
        },
        {
          q: {
            de: 'Der Wind frischt von 6 auf 12 m/s auf, und die Mühle steht richtig im Wind. Was tut der Müller, damit er weiter sicher mahlen kann?',
            zh: '风从 6 m/s 增强到 12 m/s，风车正对着风。磨坊主怎样做才能继续安全地磨面？',
            en: 'The wind freshens from 6 to 12 m/s, and the mill faces it correctly. What does the miller do to go on grinding safely?'
          },
          options: [
            { de: 'mehr Tuch aufspannen', zh: '多挂帆布', en: 'put on more cloth' },
            { de: 'Tuch von den Flügeln nehmen', zh: '把风叶上的帆布收下来', en: 'take cloth off the sails' },
            { de: 'nichts, mehr Wind ist immer besser', zh: '什么也不做，风越大越好', en: 'nothing, more wind is always better' }
          ],
          answer: 1,
          explain: {
            de: 'Die Leistung wächst mit der dritten Potenz. Weniger Fläche gleicht das aus.',
            zh: '功率随风速的三次方增长，减小面积才能抵消。',
            en: 'The power grows with the third power of the speed. Less area makes up for it.'
          }
        }
      ]
    }
  ]
});
