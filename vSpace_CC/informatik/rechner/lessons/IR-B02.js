/* IR-B02 · Einen Roboter programmieren / 给机器人编程 / Programming a robot */
Lab.lesson({
  id: 'IR-B02',
  requires: [{ src: 'sims/robot3d.js', module: true }],
  sim: () => Sims.robot3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'folge', prog: 'vrv', locked: ['v', 'l', 'r', 'weg', 'neu'] },
      text: {
        de: 'Dieser Roboter kennt nur drei Befehle: **vor** (ein Feld), **links drehen**, **rechts drehen**. Beim Drehen bleibt er auf seinem Feld stehen.\n\nEin **Programm** ist eine Liste solcher Befehle, die er genau der Reihe nach ausführt. Er denkt nicht mit. Was hier steht, war: vor, rechts drehen, vor.',
        zh: '这个机器人只懂三条命令：**前进**（一格）、**左转**、**右转**。转身时它留在原来的格子里。\n\n**程序**就是这样一串命令，它严格按顺序执行，自己不会思考。这里执行的是：前进、右转、前进。',
        en: 'This robot knows only three commands: **forward** (one square), **turn left**, **turn right**. When turning it stays on its square.\n\nA **program** is a list of such commands, which it carries out exactly in order. It does not think for itself. What you see here was: forward, turn right, forward.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'folge', reset: true },
      text: {
        de: 'Bringe den Roboter zur **roten Fahne**. Kisten sind im Weg. Mit dem gelben Zeiger zeigt er nach vorn.',
        zh: '让机器人走到**红旗**处。路上有箱子。黄色的指针指向它的前方。',
        en: 'Bring the robot to the **red flag**. Crates are in the way. Its yellow pointer shows which way is forward.'
      },
      goal: s => s.seen.includes('ziel'),
      done: {
        de: 'Dein erstes Programm! Es heißt **Sequenz**: eins nach dem anderen. „Rechts“ meint immer rechts **vom Roboter aus**, nicht von dir aus. Das ist der häufigste Fehler.',
        zh: '你的第一个程序！这叫**顺序结构**：一条接一条。“右”永远是**从机器人看**的右边，不是从你看的。这是最常见的错误。',
        en: 'Your first program! It is called a **sequence**: one after the other. "Right" always means right **from the robot’s point of view**, not from yours. That is the most common mistake.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schleife', block: 'b', mal: 0, hide: true, locked: ['block', 'mal'] },
      text: {
        de: 'Jetzt mit **Schleife**: „Wiederhole 4 Mal: vor, vor, rechts drehen.“ Wo steht der Roboter danach?',
        zh: '现在用**循环**：“重复 4 次：前进、前进、右转。”之后机器人在哪里？',
        en: 'Now with a **loop**: "Repeat 4 times: forward, forward, turn right." Where is the robot afterwards?'
      },
      options: [
        { de: 'acht Felder weiter vorn', zh: '往前八格', en: 'eight squares further on' },
        { de: 'in der gegenüberliegenden Ecke', zh: '在对面的角上', en: 'in the opposite corner' },
        { de: 'wieder am Start', zh: '回到起点', en: 'back at the start' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'schleife', block: 'b', mal: 0, reset: true },
      text: {
        de: 'Prüfe die **4 Wiederholungen**. Nimm dann den anderen Block und wiederhole ihn so oft, dass der Roboter bei der **Fahne** steht.',
        zh: '验证**重复 4 次**的结果。然后换成另一组命令，选好重复次数，让机器人正好停在**红旗**处。',
        en: 'Check the **4 repeats**. Then take the other block and repeat it so often that the robot stands at the **flag**.'
      },
      goal: s => s.seen.includes('s:b:4') && s.seen.includes('s:t:4'),
      done: {
        de: 'Vier Vierteldrehungen sind eine ganze Drehung, also läuft er ein Quadrat. Der andere Block ist eine **Treppe**. Vier geschriebene Zeilen steuern 16 Befehle. Schleifen machen Programme kurz.',
        zh: '四次四分之一转就是一整圈，所以它走了一个正方形。另一组命令走出一个**楼梯**。只写四行，就执行了 16 条命令。循环让程序变短。',
        en: 'Four quarter turns are a full turn, so it walks a square. The other block is a **staircase**. Four written lines control 16 commands. Loops make programs short.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wenn', n: 0, hide: true, locked: ['n'] },
      text: {
        de: 'Nun bekommt er Augen und eine **Bedingung**: „Wiederhole für immer: Ist vorn der Rand, dreh dich nach rechts, sonst geh einen Schritt vor.“ Das Feld ist leer. Was tut er?',
        zh: '现在它有了眼睛和一个**条件**：“一直重复：如果前面是边缘，就右转，否则前进一步。”场地是空的。它会怎么做？',
        en: 'Now it gets eyes and a **condition**: "Repeat for ever: if the edge is ahead, turn right, otherwise go one step forward." The field is empty. What does it do?'
      },
      options: [
        { de: 'Er läuft immer am Rand entlang im Kreis.', zh: '沿着边缘一圈圈地走。', en: 'It keeps going round along the edge.' },
        { de: 'Er bleibt in der ersten Ecke stehen.', zh: '停在第一个角上。', en: 'It stops in the first corner.' },
        { de: 'Er besucht nach und nach jedes Feld.', zh: '慢慢走遍每一格。', en: 'It gradually visits every square.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'wenn', n: 0, reset: true },
      text: {
        de: 'Führe die Regel Schritt für Schritt aus, bis der Roboter wieder steht wie am **Anfang** (24 Schritte).',
        zh: '一步步执行这条规则，直到机器人回到**最初**的样子（24 步）。',
        en: 'Carry out the rule step by step until the robot stands as at the **beginning** again (24 steps).'
      },
      goal: s => s.seen.includes('w:24'),
      done: {
        de: '20 Schritte vor und 4 Drehungen, dann geht alles von vorn los. Die Regel kennt kein Ende: eine **Endlosschleife**. Dafür passt sie auf jedes leere rechteckige Feld, egal wie groß. Das kann eine feste Befehlsliste nicht.',
        zh: '前进 20 步、转弯 4 次，然后一切重新开始。这条规则没有尽头：这是**无限循环**。但它适用于任何大小的空矩形场地，固定的命令清单做不到这一点。',
        en: '20 steps forward and 4 turns, then everything starts again. The rule knows no end: an **infinite loop**. In return it suits any empty rectangular field, however large. A fixed list of commands cannot do that.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wenn', n: 24, locked: ['n'] },
      text: {
        de: 'Du kennst jetzt die drei Bausteine, aus denen **jedes** Programm besteht:\n\n**Sequenz**: eins nach dem anderen.\n**Schleife**: wiederholen.\n**Bedingung**: wenn, dann, sonst.\n\nSpiele, Apps und Betriebssysteme sind nichts anderes, nur mit Millionen Zeilen. Ein Mähroboter folgt ähnlichen Regeln wie dieser hier: fahren, bis etwas im Weg ist, dann drehen.',
        zh: '现在你认识了**所有**程序都由其组成的三块积木：\n\n**顺序**：一条接一条。\n**循环**：重复。\n**条件**：如果……就……否则……\n\n游戏、应用和操作系统也不过如此，只是有几百万行。割草机器人遵循的规则和它很像：往前开，遇到障碍就转弯。',
        en: 'You now know the three building blocks that **every** program consists of:\n\n**Sequence**: one after the other.\n**Loop**: repeating.\n**Condition**: if, then, otherwise.\n\nGames, apps and operating systems are nothing else, only with millions of lines. A robot mower follows rules similar to this one: drive until something is in the way, then turn.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Roboter schaut nach Norden. Er führt aus: rechts drehen, rechts drehen, vor. Wohin geht er?',
            zh: '机器人面朝北。执行：右转、右转、前进。它往哪边走？',
            en: 'The robot faces north. It carries out: turn right, turn right, forward. Where does it go?'
          },
          options: [{ de: 'nach Osten', zh: '往东', en: 'east' }, { de: 'nach Süden', zh: '往南', en: 'south' }, { de: 'nach Norden', zh: '往北', en: 'north' }],
          answer: 1,
          explain: { de: 'Zwei Vierteldrehungen sind eine halbe Drehung.', zh: '两次四分之一转就是半圈。', en: 'Two quarter turns are a half turn.' }
        },
        {
          q: {
            de: '„Wiederhole 5 Mal: vor, vor, links drehen.“ Wie viele Felder geht der Roboter insgesamt vor, wenn nichts im Weg ist?',
            zh: '“重复 5 次：前进、前进、左转。”如果没有障碍，机器人一共前进几格？',
            en: '"Repeat 5 times: forward, forward, turn left." How many squares does the robot go forward in total if nothing is in the way?'
          },
          options: [{ de: '7', zh: '7', en: '7' }, { de: '15', zh: '15', en: '15' }, { de: '10', zh: '10', en: '10' }],
          answer: 2,
          explain: { de: '5 · 2 = 10. Das Drehen zählt nicht als Feld.', zh: '5 · 2 = 10。转弯不算格子。', en: '5 · 2 = 10. Turning does not count as a square.' }
        },
        {
          q: { de: 'Welcher Satz enthält eine **Bedingung**?', zh: '哪句话包含**条件**？', en: 'Which sentence contains a **condition**?' },
          options: [
            { de: 'Wenn es regnet, nimm den Schirm.', zh: '如果下雨，就带伞。', en: 'If it rains, take the umbrella.' },
            { de: 'Klatsche dreimal.', zh: '拍三下手。', en: 'Clap three times.' },
            { de: 'Zieh erst die Socken an, dann die Schuhe.', zh: '先穿袜子，再穿鞋。', en: 'Put on your socks first, then your shoes.' }
          ],
          answer: 0,
          explain: { de: 'Klatschen ist eine Schleife, das Anziehen eine Sequenz.', zh: '拍手是循环，穿衣是顺序。', en: 'Clapping is a loop, dressing is a sequence.' }
        }
      ]
    }
  ]
});
