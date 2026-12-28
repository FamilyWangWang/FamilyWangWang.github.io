/* TM-B01 · Das Türschloss: Was der Schlüssel verrät / 门锁：钥匙的秘密 / The door lock: what the key gives away */
Lab.lesson({
  id: 'TM-B01',
  requires: [{ src: 'sims/schloss3d.js', module: true }],
  sim: () => Sims.schloss3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'normal', k1: 6, k2: 6, k3: 6, k4: 6, k5: 6, dreh: false, reset: true, locked: ['k1', 'k2', 'k3', 'k4', 'k5', 'dreh'] },
      text: {
        de: 'Ein Türschloss, durchsichtig gemacht. Innen sitzt ein **Zylinder** (golden), der sich drehen soll. Fünf Stifte halten ihn fest. Jeder besteht aus zwei Teilen: unten Messing, oben Stahl. Eine Feder drückt sie nach unten.\n\nDrehen kann sich der Zylinder nur, wenn an der **roten Linie** kein Stift im Weg ist. Der Schlüssel hebt die Stifte an, und jede Kerbe bestimmt, wie hoch.',
        zh: '一把做成透明的门锁。里面是要转动的**锁芯**（金色）。五根弹子把它卡住，每根由两段组成：下面是黄铜，上面是钢，弹簧把它们往下压。\n\n只有**红线**处没有弹子挡着，锁芯才能转动。钥匙把弹子顶起来，每个齿口决定顶多高。',
        en: 'A door lock made transparent. Inside sits a **plug** (golden) that is supposed to turn. Five pins hold it fast. Each consists of two parts: brass below, steel above. A spring pushes them down.\n\nThe plug can turn only if no pin is in the way at the **red line**. The key lifts the pins, and every notch decides how high.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'normal', k1: 6, k2: 6, k3: 6, k4: 6, k5: 6, dreh: false, reset: true },
      text: {
        de: 'Im Schloss steckt ein Schlüssel ohne Kerben. Feile die fünf Höhen so, dass alle Fugen genau auf der roten Linie liegen. **Drehe** dann.',
        zh: '锁里插着一把没有齿口的钥匙。锉出五个高度，让所有接缝都正好落在红线上。然后**转动**。',
        en: 'There is a key without notches in the lock. File the five heights so that all the joints lie exactly on the red line. Then **turn**.'
      },
      goal: s => s.seen.includes('auf'),
      done: {
        de: '3, 5, 2, 4, 1: Das ist das Geheimnis dieses Schlosses. An der roten Linie liegt nun überall eine Fuge, und der Zylinder dreht sich. Die unteren Stifte drehen sich mit, die oberen bleiben im Gehäuse.',
        zh: '3、5、2、4、1：这就是这把锁的秘密。现在红线处全是接缝，锁芯转动了。下面的弹子跟着转，上面的留在锁体里。',
        en: '3, 5, 2, 4, 1: this is the secret of this lock. There is now a joint everywhere at the red line, and the plug turns. The lower pins turn with it, the upper ones stay in the housing.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'normal', k1: 3, k2: 5, k3: 1, k4: 4, k5: 1, dreh: false, hide: true, locked: ['k1', 'k2', 'k3', 'k4', 'k5', 'dreh'] },
      text: {
        de: 'Beim Nachmachen ist **eine einzige Kerbe** etwas zu tief geworden, nur eine Stufe. Die anderen vier stimmen genau. Lässt sich das Schloss drehen?',
        zh: '配钥匙时，**只有一个齿口**锉深了一点，仅仅一级。其他四个完全正确。锁能转动吗？',
        en: 'When the key was copied, **a single notch** came out slightly too deep, by just one step. The other four are exactly right. Can the lock be turned?'
      },
      options: [
        { de: 'Ja, vier von fünf genügen.', zh: '能，五个对四个就够了。', en: 'Yes, four out of five are enough.' },
        { de: 'Nein, ein Stift blockiert alles.', zh: '不能，一根弹子就把整个锁卡住。', en: 'No, one pin blocks everything.' },
        { de: 'Ja, aber nur halb.', zh: '能，但只能转一半。', en: 'Yes, but only halfway.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'normal', k1: 3, k2: 5, k3: 2, k4: 4, k5: 1, dreh: false, reset: true },
      text: {
        de: 'Der Schlüssel passt. Mach **eine Höhe um 1 zu klein** und drehe. Mach dann **eine um 1 zu groß** und drehe wieder.',
        zh: '钥匙现在是对的。把**一个高度减小 1**，转一转。再把**一个高度增大 1**，再转一转。',
        en: 'The key fits. Make **one height too small by 1** and turn. Then make **one too large by 1** and turn again.'
      },
      goal: s => s.seen.includes('tief') && s.seen.includes('hoch'),
      done: {
        de: 'Beides sperrt, aber auf verschiedene Weise. Zu tief: Der **Stahlstift** ragt von oben in den Zylinder. Zu hoch: Der **Messingstift** ragt nach oben ins Gehäuse. Es genügt ein einziger Stift, und nichts geht mehr.',
        zh: '两种情况都卡住，但方式不同。太低：**钢弹子**从上面伸进锁芯。太高：**黄铜弹子**向上伸进锁体。只要一根，就全都动不了。',
        en: 'Both block, but in different ways. Too deep: the **steel pin** reaches from above into the plug. Too high: the **brass pin** reaches up into the housing. A single pin is enough and nothing moves any more.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'haupt', k1: 3, k2: 5, k3: 2, k4: 4, k5: 1, dreh: false, hide: true, locked: ['k1', 'k2', 'k3', 'k4', 'k5', 'dreh'] },
      text: {
        de: 'In einem Hotel öffnet jeder Gast nur sein Zimmer, der **Hauptschlüssel** aber alle. Dafür liegt in Stift 2 und in Stift 4 eine kleine **grüne Scheibe**. So hat jeder dieser beiden Stifte zwei Fugen statt einer. Wie viele verschiedene Schlüssel öffnen dieses Schloss?',
        zh: '酒店里，每位客人只能开自己的房间，**总钥匙**却能开所有的门。为此在第 2 和第 4 根弹子里各放了一片小小的**绿色垫片**，这两根弹子就各有两个接缝，而不是一个。有几种不同的钥匙能打开这把锁？',
        en: 'In a hotel every guest opens only their own room, but the **master key** opens them all. For this there is a small **green disc** in pin 2 and in pin 4. So each of these two pins has two joints instead of one. How many different keys open this lock?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'haupt', k1: 3, k2: 5, k3: 2, k4: 4, k5: 1, dreh: false, reset: true, locked: ['k1', 'k3', 'k5'] },
      text: {
        de: 'Finde alle Schlüssel, die passen. Verändere dafür nur Höhe 2 und Höhe 4, und drehe jedes Mal.',
        zh: '找出所有能开的钥匙。只需改变高度 2 和高度 4，每次都要转动。',
        en: 'Find all the keys that fit. For this change only height 2 and height 4, and turn each time.'
      },
      goal: s => s.seen.filter(x => x.startsWith('h:')).length >= 4,
      done: {
        de: 'Vier: Höhe 2 darf 5 oder 3 sein, Höhe 4 darf 4 oder 2 sein, und alles lässt sich kombinieren. 2 · 2 = 4. Der Gast hat einen davon, die Hausleitung einen anderen. Zwei weitere passen auch, obwohl sie niemand wollte: Jede Bequemlichkeit macht ein Schloss etwas unsicherer.',
        zh: '四种：高度 2 可以是 5 或 3，高度 4 可以是 4 或 2，可以任意组合。2 · 2 = 4。客人拿其中一把，酒店拿另一把。还有两把也能开，虽然没人想要它们：每增加一点方便，锁就少一点安全。',
        en: 'Four: height 2 may be 5 or 3, height 4 may be 4 or 2, and everything can be combined. 2 · 2 = 4. The guest has one of them, the hotel another. Two more fit as well although nobody wanted them: every convenience makes a lock a little less safe.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'normal', k1: 3, k2: 5, k3: 2, k4: 4, k5: 1, dreh: true },
      text: {
        de: 'Der Schlüssel ist eine **Information**: fünf Zahlen, in Metall gefeilt. Bei 6 Höhen und 5 Stiften gibt es 6 · 6 · 6 · 6 · 6 = 7776 verschiedene Schlüssel.\n\nDas erklärt, warum man seinen Schlüssel nicht in Fotos zeigen sollte: Die fünf Zahlen kann man darauf ablesen. Moderne Schlüssel haben deshalb noch Bohrungen an der Seite oder einen Chip im Griff.',
        zh: '钥匙就是一份**信息**：五个数，锉在金属上。有 6 种高度、5 根弹子，就有 6 · 6 · 6 · 6 · 6 = 7776 种不同的钥匙。\n\n所以不要把自己的钥匙拍照发出去：照片上能读出那五个数。现代的钥匙因此在侧面还有凹坑，或者在柄里装了芯片。',
        en: 'The key is a piece of **information**: five numbers filed into metal. With 6 heights and 5 pins there are 6 · 6 · 6 · 6 · 6 = 7776 different keys.\n\nThis explains why you should not show your key in photos: the five numbers can be read from them. That is why modern keys also have dimples on the side or a chip in the handle.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was muss an der Trennlinie liegen, damit sich der Zylinder dreht?',
            zh: '要让锁芯转动，分界线处必须是什么？',
            en: 'What has to lie at the dividing line so that the plug turns?'
          },
          options: [
            { de: 'bei jedem Stift ein Stück Messing', zh: '每根弹子的黄铜部分', en: 'a piece of brass for every pin' },
            { de: 'bei jedem Stift eine Fuge', zh: '每根弹子的接缝', en: 'a joint for every pin' },
            { de: 'bei mindestens drei Stiften eine Fuge', zh: '至少三根弹子的接缝', en: 'a joint for at least three pins' }
          ],
          answer: 1,
          explain: { de: 'Ein einziger Stift quer durch die Linie genügt zum Sperren.', zh: '只要有一根弹子横穿这条线，就会卡住。', en: 'A single pin across the line is enough to block it.' }
        },
        {
          q: {
            de: 'Ein einfaches Schloss hat 3 Stifte mit je 4 Höhen. Wie viele verschiedene Schlüssel gibt es?',
            zh: '一把简单的锁有 3 根弹子，每根 4 种高度。有多少种不同的钥匙？',
            en: 'A simple lock has 3 pins with 4 heights each. How many different keys are there?'
          },
          options: [{ de: '64', zh: '64', en: '64' }, { de: '12', zh: '12', en: '12' }, { de: '7', zh: '7', en: '7' }],
          answer: 0,
          explain: { de: '4 · 4 · 4 = 64', zh: '4 · 4 · 4 = 64', en: '4 · 4 · 4 = 64' }
        },
        {
          q: {
            de: 'Drei Stifte bekommen je eine Zusatzscheibe. Wie viele Schlüssel öffnen das Schloss dann?',
            zh: '给三根弹子各加一片垫片，这样有几种钥匙能打开这把锁？',
            en: 'Three pins each get an extra disc. How many keys open the lock then?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }],
          answer: 2,
          explain: { de: '2 · 2 · 2 = 8', zh: '2 · 2 · 2 = 8', en: '2 · 2 · 2 = 8' }
        }
      ]
    }
  ]
});
