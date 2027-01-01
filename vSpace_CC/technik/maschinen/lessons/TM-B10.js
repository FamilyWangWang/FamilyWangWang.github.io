/* TM-B10 · Der Reißverschluss: kleine Zähne und ein Keil / 拉链：小牙齿和楔子 / The zip: small teeth and a wedge */
Lab.lesson({
  id: 'TM-B10',
  requires: [{ src: 'sims/reiss3d.js', module: true }],
  sim: () => Sims.reiss3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zu', p: 10 },
      text: {
        de: 'Zwei Stoffbänder, zwei Reihen Zähne und ein kleiner **Schieber**: mehr braucht ein Reißverschluss nicht. Zieh am Regler und sieh zu, wie die Zähne ineinandergreifen.\n\nDieser Modellverschluss ist 20 cm lang und sehr grob. Auf jeder Seite sitzt alle 5 mm ein Zahn. An der Spitze hat jeder Zahn einen dicken **Kopf**.',
        zh: '两条布带、两排链牙、一个小**拉头**：拉链只需要这些。拖动滑块，看链牙怎样互相咬合。\n\n这个模型拉链长 20 cm，牙齿很粗，每边每隔 5 mm 一个。每个链牙的尖端都有一个较厚的**牙头**。',
        en: 'Two strips of fabric, two rows of teeth and a small **slider**: a zip needs nothing more. Move the control and watch the teeth interlock.\n\nThis model zip is 20 cm long and very coarse. On each side there is a tooth every 5 mm. At its tip every tooth has a thick **head**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zu', p: 15, hide: true, locked: ['p'] },
      text: {
        de: 'Der Schieber steht bei **15 cm**. Wie viele Zähne halten jetzt zusammen, beide Seiten gezählt?',
        zh: '拉头停在 **15 cm** 处。两边一起算，现在有多少个链牙咬在一起？',
        en: 'The slider is at **15 cm**. How many teeth hold together now, counting both sides?'
      },
      options: [{ de: '30', zh: '30', en: '30' }, { de: '60', zh: '60', en: '60' }, { de: '75', zh: '75', en: '75' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zu', p: 0, reset: true },
      text: {
        de: 'Schließe bis **15 cm** und dann ganz bis **20 cm**.',
        zh: '拉合到 **15 cm**，再完全拉到 **20 cm**。',
        en: 'Close it up to **15 cm** and then completely to **20 cm**.'
      },
      goal: s => s.seen.includes('p:15') && s.seen.includes('p:20'),
      done: {
        de: '60 Zähne, am Ende 80. Auf jeden Zentimeter kommen zwei Zähne je Seite, also vier.\n\nJeder Zahn muss deshalb nur einen kleinen Teil der Kraft halten, die den Stoff auseinanderzieht. Ein echter Reißverschluss an der Jacke hat noch viel mehr und feinere Zähne.',
        zh: '60 个，最后 80 个。每厘米每边两个，共四个。\n\n所以，把布拉开的力分到每个链牙上只有一小部分。真正的夹克拉链，链牙更多、更细。',
        en: '60 teeth, in the end 80. Every centimetre has two teeth per side, so four.\n\nSo each tooth has to hold only a small part of the force that pulls the fabric apart. A real zip on a jacket has many more and finer teeth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'platz', R: 0, hide: true, locked: ['R'] },
      text: {
        de: 'In einer **geraden** Zahnreihe sind die Lücken 1,8 mm breit. Die Köpfe sind 3,2 mm dick. Wie bekommt der Schieber die Köpfe trotzdem hinein?',
        zh: '链牙排成**直线**时，间隙宽 1.8 mm，而牙头厚 3.2 mm。拉头是怎样把牙头放进去的？',
        en: 'In a **straight** row of teeth the gaps are 1.8 mm wide. The heads are 3.2 mm thick. How does the slider get the heads in anyway?'
      },
      options: [
        { de: 'Er drückt die Köpfe kurz flach.', zh: '把牙头暂时压扁。', en: 'It briefly squashes the heads flat.' },
        { de: 'Er biegt die Reihe, dann spreizen sich die Zähne.', zh: '把牙列弄弯，链牙就张开了。', en: 'It bends the row, then the teeth spread apart.' },
        { de: 'Er dreht jeden Zahn um seine Achse.', zh: '让每个链牙绕自己的轴转动。', en: 'It turns every tooth about its axis.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'platz', R: 0, reset: true },
      text: {
        de: 'Biege die blaue Reihe immer stärker. Finde den **größten** Radius, bei dem der Kopf passt, und prüfe den nächstgrößeren.',
        zh: '把蓝色牙列弯得越来越厉害。找出牙头放得进去的**最大**半径，并检查再大一档的半径。',
        en: 'Bend the blue row more and more. Find the **largest** radius at which the head fits, and check the next larger one.'
      },
      goal: s => s.seen.includes('r:14') && s.seen.includes('r:20'),
      done: {
        de: 'Bei 14 mm ist die Lücke 3,2 mm breit, gerade genug. Bei 20 mm sind es erst 2,8 mm.\n\nIn der Kurve fächern die Zähne auf wie Finger. Deshalb hat der Schieber innen **zwei gebogene Kanäle**. Dahinter liegen die Reihen wieder gerade, und die Lücken sind enger als die Köpfe. Nichts rutscht mehr heraus, auch wenn du quer am Stoff ziehst.',
        zh: '半径 14 mm 时间隙宽 3.2 mm，刚好够；20 mm 时只有 2.8 mm。\n\n弯曲时，链牙像手指一样张开。所以拉头里面有**两条弯曲的通道**。过了拉头，牙列又变直，间隙比牙头窄。就算横着拉布，牙头也滑不出来。',
        en: 'At 14 mm the gap is 3.2 mm wide, just enough. At 20 mm it is only 2.8 mm.\n\nIn the bend the teeth fan out like fingers. That is why the slider has **two curved channels** inside. Behind it the rows are straight again, and the gaps are narrower than the heads. Nothing slips out any more, even if you pull the fabric sideways.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'keil', l: 20, hide: true, locked: ['l'] },
      text: {
        de: 'Zum Öffnen sitzt im Schieber ein **Keil**, 10 mm breit. Ist er 10 mm lang, werden 10 N am Griff zu 10 N auf jede Zahnreihe. Reibung zählt im Modell nicht. Und bei **20 mm** Länge?',
        zh: '打开时，靠拉头里一个 10 mm 宽的**楔子**。楔子长 10 mm 时，拉手上的 10 N 变成作用在每排链牙上的 10 N。模型不计摩擦。如果长 **20 mm** 呢？',
        en: 'For opening there is a **wedge** in the slider, 10 mm wide. If it is 10 mm long, 10 N at the tab become 10 N on each row of teeth. Friction does not count in the model. And with a length of **20 mm**?'
      },
      options: [{ de: '5 N', zh: '5 N', en: '5 N' }, { de: '10 N', zh: '10 N', en: '10 N' }, { de: '20 N', zh: '20 N', en: '20 N' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'keil', l: 10, reset: true },
      text: { de: 'Vergleiche Keile von **20 mm** und **30 mm** Länge.', zh: '比较长 **20 mm** 和 **30 mm** 的楔子。', en: 'Compare wedges of **20 mm** and **30 mm** length.' },
      goal: s => s.seen.includes('k:20') && s.seen.includes('k:30'),
      done: {
        de: '20 N und 30 N bei gleichem Zug am Griff. Ein schlanker Keil verstärkt die Kraft zur Seite. Dafür musst du ihn **weiter** ziehen, bis die Reihen gleich weit auseinander sind.\n\nGeschenkt wird nichts: mehr Kraft, aber längerer Weg. Das ist die **goldene Regel der Mechanik**, wie bei Rampe und Schraube.',
        zh: '同样的拉力，得到 20 N 和 30 N。细长的楔子能放大侧向的力。但要把两排牙分开同样的距离，你得拉得**更远**。\n\n没有白得的好处：力大了，路程就长了。这就是**机械的黄金定律**，和斜面、螺旋一样。',
        en: '20 N and 30 N with the same pull at the tab. A slender wedge amplifies the force to the side. In return you have to pull it **further** until the rows are equally far apart.\n\nNothing is free: more force but a longer way. This is the **golden rule of mechanics**, just as with a ramp and a screw.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'platz', R: 14 },
      text: {
        de: '**Sieh dir einen groben Reißverschluss mit der Lupe an**, zum Beispiel an einer Tasche. Biege die offene Zahnreihe zu einem Bogen und beobachte die Lücken.\n\nGeht ein Verschluss hinter dem Schieber wieder auf, sind oft nicht die Zähne schuld. Dann ist der Schieber ausgeleiert: Er drückt die Reihen nicht mehr eng genug zusammen.',
        zh: '**用放大镜看一条粗牙拉链**，比如包上的。把拉开的那排链牙弯成弧形，观察间隙。\n\n如果拉链拉上后又在拉头后面裂开，常常不是链牙的错，而是拉头磨松了，不能再把两排牙压紧。',
        en: '**Look at a coarse zip with a magnifying glass**, for example on a bag. Bend the open row of teeth into an arc and watch the gaps.\n\nIf a zip opens again behind the slider, the teeth are often not to blame. Then the slider is worn out: it no longer presses the rows together tightly enough.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum bleibt ein geschlossener Reißverschluss zu, wenn du quer am Stoff ziehst?',
            zh: '拉上的拉链，横着拉布时为什么不会开？',
            en: 'Why does a closed zip stay shut when you pull the fabric sideways?'
          },
          options: [
            { de: 'Die Zähne sind magnetisch.', zh: '链牙有磁性。', en: 'The teeth are magnetic.' },
            { de: 'Die Köpfe sind dicker als die Lücken in der geraden Reihe.', zh: '牙头比直列时的间隙厚。', en: 'The heads are thicker than the gaps in the straight row.' },
            { de: 'Der Schieber hält alle Zähne fest.', zh: '拉头抓住了所有链牙。', en: 'The slider holds all the teeth.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Schieber berührt nur wenige Zähne. Die anderen halten sich durch ihre Form.',
            zh: '拉头只碰到几个链牙，其余靠形状互相卡住。',
            en: 'The slider touches only a few teeth. The others hold each other by their shape.'
          }
        },
        {
          q: {
            de: 'Ein Reißverschluss hat auf jeder Seite alle 2 mm einen Zahn. Wie viele Zähne sind es auf 10 cm, beide Seiten zusammen?',
            zh: '一条拉链每边每隔 2 mm 一个链牙。10 cm 长、两边一共多少个？',
            en: 'A zip has a tooth every 2 mm on each side. How many teeth are there on 10 cm, both sides together?'
          },
          options: [{ de: '100', zh: '100', en: '100' }, { de: '50', zh: '50', en: '50' }, { de: '200', zh: '200', en: '200' }],
          answer: 0,
          explain: { de: '100 mm : 2 mm = 50 je Seite, also 100.', zh: '100 mm ÷ 2 mm = 每边 50 个，共 100 个。', en: '100 mm : 2 mm = 50 per side, so 100.' }
        },
        {
          q: {
            de: 'Zwei reibungsfreie Keile sind gleich breit, einer ist dreimal so lang. Was gilt für ihn bei gleichem Zug?',
            zh: '两个无摩擦的楔子一样宽，其中一个长三倍。拉力相同时，它怎样？',
            en: 'Two frictionless wedges are equally wide, one is three times as long. What is true of it with the same pull?'
          },
          options: [
            { de: 'dreifache Seitenkraft, dreifacher Weg', zh: '侧向力三倍，路程三倍', en: 'three times the sideways force, three times the distance' },
            { de: 'dreifache Seitenkraft, gleicher Weg', zh: '侧向力三倍，路程相同', en: 'three times the sideways force, the same distance' },
            { de: 'ein Drittel der Seitenkraft, gleicher Weg', zh: '侧向力三分之一，路程相同', en: 'a third of the sideways force, the same distance' }
          ],
          answer: 0,
          explain: { de: 'Was man an Kraft gewinnt, zahlt man mit Weg.', zh: '力上得到的，要用路程来付。', en: 'What you gain in force you pay for in distance.' }
        },
        {
          q: { de: 'Was ist **kein** Keil?', zh: '下面哪个**不是**楔子？', en: 'What is **not** a wedge?' },
          options: [
            { de: 'die Klinge einer Axt', zh: '斧刃', en: 'the blade of an axe' },
            { de: 'ein Türstopper aus Holz, schräg geschnitten', zh: '斜切的木门挡', en: 'a wooden door stop cut at a slant' },
            { de: 'ein Gummiband', zh: '橡皮筋', en: 'a rubber band' }
          ],
          answer: 2,
          explain: {
            de: 'Axt und Türstopper haben schräge Flächen, die zur Seite drücken.',
            zh: '斧刃和门挡都有斜面，会向两侧推。',
            en: 'Axe and door stop have slanted faces that push to the side.'
          }
        }
      ]
    }
  ]
});
