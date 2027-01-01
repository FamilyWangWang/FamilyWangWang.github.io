/* HA-B11 · Die Moai: Statuen, die gehen? / 摩艾石像：会走路的雕像？ / The moai: statues that walk? */
Lab.lesson({
  id: 'HA-B11',
  requires: [{ src: 'sims/moai3d.js', module: true }],
  sim: () => Sims.moai3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gehen', i: 0, locked: ['i'] },
      text: {
        de: 'Mitten im Pazifik liegt **Rapa Nui**, die Osterinsel. Ihre Bewohner meißelten vor rund 500 bis 800 Jahren fast tausend Steinfiguren, die **Moai**. Viele stehen kilometerweit vom Steinbruch entfernt.\n\nEs gab dort keine Räder, keine Zugtiere und keinen Kran. In den Erzählungen der Insel heißt es: **Die Moai sind gegangen.**',
        zh: '太平洋中央有一座岛，叫**拉帕努伊**，也就是复活节岛。大约 500 到 800 年前，岛上的居民凿出了近千座石像——**摩艾**。许多石像离采石场有好几公里。\n\n那里没有车轮，没有拉车的牲畜，也没有起重机。岛上的传说却说：**摩艾是自己走过来的。**',
        en: 'In the middle of the Pacific lies **Rapa Nui**, Easter Island. Some 500 to 800 years ago its people carved almost a thousand stone figures, the **moai**. Many stand kilometres away from the quarry.\n\nThere were no wheels, no draught animals and no crane. In the stories of the island it is said: **the moai walked.**'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gehen', i: 4, hide: true, locked: ['i'] },
      text: {
        de: '2012 stellten Forscher einen 4,35 Tonnen schweren Nachbau auf und banden **drei Seile** daran: zwei seitlich, eines nach hinten. Wie bringt man ihn damit am ehesten vorwärts?',
        zh: '2012 年，研究者立起一座 4.35 吨的复制品，绑上**三根绳子**：两边各一根，后面一根。怎样最可能让它前进？',
        en: 'In 2012 researchers set up a replica weighing 4.35 tonnes and tied **three ropes** to it: two at the sides, one to the back. What is the most likely way to move it forward with them?'
      },
      options: [
        { de: 'abwechselnd links und rechts ziehen, sodass sie wackelt', zh: '左右轮流拉，让它摇摆', en: 'pulling left and right in turn so that it rocks' },
        { de: 'alle ziehen gleichzeitig nach hinten', zh: '所有人同时向后拉', en: 'all pull backwards at the same time' },
        { de: 'die Seile um den Kopf wickeln und heben', zh: '把绳子绕在头上提起来', en: 'winding the ropes round the head and lifting' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gehen', i: 0, reset: true },
      text: {
        de: 'Lass die Figur **8 Schritte** gehen. Beobachte die Spur von oben.',
        zh: '让石像走 **8 步**，观察上方视角的足迹。',
        en: 'Let the statue walk **8 steps**. Watch the track from above.'
      },
      goal: s => s.seen.includes('i:8'),
      done: {
        de: 'Zieht eine Seite, steht die Figur kurz nur auf einer Kante und dreht sich darum. Dann kommt die andere Seite dran. So läuft sie im **Zickzack**, wie wenn du einen schweren Schrank über Eck schiebst.\n\nIm Modell bringt jeder Schritt 28 cm. Im Versuch schafften 18 Menschen **100 m in 40 Minuten**.',
        zh: '一边拉时，石像暂时只靠一侧的边站着，并绕着它转动；接着轮到另一边。于是它走出**之字形**，就像你左右交替地挪动一个沉重的柜子。\n\n模型里每步前进 28 cm。实验中，18 个人用 **40 分钟走了 100 m**。',
        en: 'When one side pulls, the statue briefly stands on one edge only and turns about it. Then it is the other side’s turn. So it walks in a **zigzag**, as when you move a heavy cupboard corner by corner.\n\nIn the model every step brings 28 cm. In the experiment 18 people managed **100 m in 40 minutes**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'neigung', n: 8, hide: true, locked: ['n'] },
      text: {
        de: 'Die Figuren, die an den alten Wegen liegen blieben, sind etwas **nach vorn geneigt**. Wann kippt eine stehende Figur von selbst aufs Gesicht?',
        zh: '留在古道旁的石像都稍稍**前倾**。一座站立的石像什么时候会自己脸朝下倒下？',
        en: 'The statues left lying along the old roads lean slightly **forward**. When does a standing statue fall onto its face by itself?'
      },
      options: [
        { de: 'sobald sie sich überhaupt neigt', zh: '只要一倾斜', en: 'as soon as it leans at all' },
        {
          de: 'wenn ihr Schwerpunkt vor die vordere Kante der Standfläche kommt',
          zh: '当重心越过底面前缘时',
          en: 'when its centre of mass gets in front of the front edge of the base'
        },
        { de: 'wenn sie schwerer als 4 Tonnen ist', zh: '当它重于 4 吨时', en: 'when it is heavier than 4 tonnes' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'neigung', n: 0, reset: true },
      text: {
        de: 'Finde eine Neigung zwischen **5° und 15°**, und dann eine, bei der die Figur **kippt**.',
        zh: '先调到 **5° 到 15°** 之间，再找一个会让石像**倒下**的角度。',
        en: 'Find a lean between **5° and 15°**, and then one at which the statue **falls**.'
      },
      goal: s => s.seen.some(x => +x.slice(2) >= 5 && +x.slice(2) <= 15) && s.seen.some(x => x.startsWith('n:') && +x.slice(2) >= 22),
      done: {
        de: 'Bei etwa 20° läge der Schwerpunkt im Modell genau über der Kante. Bei 5 bis 15° steht die Figur noch sicher, aber schon nahe an der Kante: Beim Wackeln **fällt** sie jedes Mal ein Stück nach vorn und macht den Schritt fast selbst.\n\nDas dritte Seil hinten verhindert, dass sie zu weit kippt. Am Ziel meißelte man den Sockel gerade.',
        zh: '模型里，约 20° 时重心正好在前缘上方。5 到 15° 时石像仍站得稳，但已经靠近前缘：每次摇摆，它都会向前**落**一点，几乎自己迈出这一步。\n\n后面的第三根绳子防止它倾过头。到了目的地，人们再把底座凿平。',
        en: 'At about 20° the centre of mass in the model would be exactly above the edge. At 5 to 15° the statue still stands safely but already close to the edge: when rocking it **falls** forward a little each time and almost takes the step by itself.\n\nThe third rope at the back prevents it from tipping too far. At the destination the base was carved straight.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', m: 'fett', hide: true, locked: ['m'] },
      text: {
        de: 'Andere Forscher meinen, man habe die Figuren **liegend** auf Holz gezogen. Welcher Nachteil hätte das auf einer Insel mit immer weniger Bäumen?',
        zh: '另一些研究者认为，石像是**平放**在木头上拖走的。在一座树木越来越少的岛上，这有什么缺点？',
        en: 'Other researchers think the statues were dragged **lying down** on wood. What disadvantage would this have on an island with fewer and fewer trees?'
      },
      options: [
        { de: 'Steine rutschen auf Holz gar nicht.', zh: '石头在木头上根本不会滑。', en: 'Stones do not slide on wood at all.' },
        { de: 'Liegend wird der Stein schwerer.', zh: '平放时石头更重。', en: 'Lying down the stone gets heavier.' },
        { de: 'Man braucht dafür viele Baumstämme.', zh: '需要许多树干。', en: 'You need many tree trunks for it.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'weg', m: 'trocken', reset: true },
      text: { de: 'Vergleiche die **drei** Arten.', zh: '比较**三种**方法。', en: 'Compare the **three** ways.' },
      goal: s => ['trocken', 'fett', 'gehen'].every(x => s.seen.includes('m:' + x)),
      done: {
        de: 'Auf trockenem Holz rund 54 Menschen, auf geschmiertem 22, beim Gehen 18. Die ersten beiden Zahlen sind Modellrechnungen, die dritte stammt aus dem Versuch.\n\nBeweist das, dass die Moai gingen? **Nein.** Es zeigt, dass es möglich war. Dafür sprechen auch die runde Vorderkante und die Neigung der Wegfiguren. Manche Fachleute bezweifeln es trotzdem, besonders für die größten Figuren.',
        zh: '在干木头上约要 54 人，抹油后 22 人，行走 18 人。前两个是模型计算，第三个来自实验。\n\n这证明摩艾真的走过吗？**没有。**它说明这是可能的。路边石像圆弧形的前缘和前倾也支持这种说法。但仍有专家怀疑，尤其是对最大的那些石像。',
        en: 'On dry wood about 54 people, on greased wood 22, when walking 18. The first two numbers are model calculations, the third comes from the experiment.\n\nDoes this prove that the moai walked? **No.** It shows that it was possible. The rounded front edge and the lean of the road statues speak for it too. Some experts still doubt it, especially for the largest statues.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gehen', i: 8 },
      text: {
        de: 'So arbeitet **experimentelle Archäologie**: Man baut nach, probiert mit alten Mitteln und vergleicht mit den Spuren. Ein geglückter Versuch zeigt, was möglich war, nicht, was geschah.\n\n**Zum Ausprobieren:** Stell eine volle Wasserflasche auf den Tisch. Bewege sie vorwärts, ohne sie hochzuheben oder zu schieben, nur durch Kippeln auf der Kante. Wie viele Schritte brauchst du für 30 cm?',
        zh: '**实验考古学**就是这样工作的：复制出来，用古代的手段去试，再与遗迹比较。成功的实验说明什么是可能的，而不说明当时真的发生了什么。\n\n**动手试试：** 在桌上放一瓶满的水。不提起来，也不推，只靠瓶底边缘左右摇摆让它前进。走 30 cm 要多少步？',
        en: 'This is how **experimental archaeology** works: you rebuild, try with old means and compare with the traces. A successful experiment shows what was possible, not what happened.\n\n**Try it out:** put a full water bottle on the table. Move it forward without lifting or pushing it, only by rocking it on its edge. How many steps do you need for 30 cm?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu diente im Versuch das hintere Seil?', zh: '实验中后面那根绳子有什么用？', en: 'What was the rear rope for in the experiment?' },
          options: [
            { de: 'Es zog die Figur vorwärts.', zh: '把石像往前拉。', en: 'It pulled the statue forward.' },
            { de: 'Es hinderte sie daran, nach vorn umzufallen.', zh: '防止石像向前倒下。', en: 'It kept it from falling over forwards.' },
            { de: 'Es drehte den Kopf.', zh: '转动石像的头。', en: 'It turned the head.' }
          ],
          answer: 1,
          explain: { de: 'Die Figur ist ja schon nach vorn geneigt.', zh: '石像本来就前倾。', en: 'The statue already leans forward.' }
        },
        {
          q: {
            de: 'Eine Figur geht 30 cm je Schritt. Wie viele Schritte sind es für 300 m?',
            zh: '石像每步走 30 cm。走 300 m 要多少步？',
            en: 'A statue walks 30 cm per step. How many steps are there in 300 m?'
          },
          options: [{ de: '1000', zh: '1000', en: '1000' }, { de: '100', zh: '100', en: '100' }, { de: '9000', zh: '9000', en: '9000' }],
          answer: 0,
          explain: { de: '300 : 0,3 = 1000.', zh: '300 ÷ 0.3 = 1000。', en: '300 : 0.3 = 1000.' }
        },
        {
          q: {
            de: 'Ein Nachbau lässt sich mit alten Mitteln bewegen. Was weiß man danach sicher?',
            zh: '用古代手段能移动复制品。由此可以确定什么？',
            en: 'A replica can be moved with old means. What do you know for certain afterwards?'
          },
          options: [
            { de: 'So wurde es damals gemacht.', zh: '当时就是这样做的。', en: 'That is how it was done then.' },
            { de: 'Alle anderen Ideen sind falsch.', zh: '其他想法全都错了。', en: 'All other ideas are wrong.' },
            { de: 'Diese Art ist grundsätzlich möglich.', zh: '这种方法原则上可行。', en: 'This way is possible in principle.' }
          ],
          answer: 2,
          explain: { de: 'Für „so war es“ braucht man zusätzlich Spuren.', zh: '要说“当时就是这样”，还需要遗迹作证据。', en: 'For “that is how it was” you need traces as well.' }
        },
        {
          q: {
            de: 'Zwei Figuren sind gleich breit und gleich geneigt. Bei der einen liegt der Schwerpunkt tiefer. Welche steht sicherer?',
            zh: '两座石像底面一样宽，倾角一样，其中一座重心更低。哪座站得更稳？',
            en: 'Two statues are equally wide and lean equally. In one of them the centre of mass is lower. Which one stands more safely?'
          },
          options: [
            { de: 'die mit dem tieferen Schwerpunkt', zh: '重心较低的', en: 'the one with the lower centre of mass' },
            { de: 'die mit dem höheren Schwerpunkt', zh: '重心较高的', en: 'the one with the higher centre of mass' },
            { de: 'beide gleich', zh: '一样稳', en: 'both the same' }
          ],
          answer: 0,
          explain: { de: 'Beim Neigen wandert ihr Schwerpunkt weniger weit nach vorn.', zh: '倾斜时，它的重心前移得较少。', en: 'When leaning, its centre of mass moves less far forward.' }
        }
      ]
    }
  ]
});
