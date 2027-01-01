/* GM-C07 · Die Erde von oben: Was Satelliten sehen / 从天上看地球：卫星能看到什么 / The Earth from above: what satellites see */
Lab.lesson({
  id: 'GM-C07',
  requires: [{ src: 'sims/satellit3d.js', module: true }],
  sim: () => Sims.satellit3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'farbe', c: 'echt', locked: ['c'] },
      text: {
        de: 'In 786 km Höhe fliegen die europäischen **Sentinel-2**-Satelliten und fotografieren die Erde. Ihre Bilder darf jeder kostenlos benutzen.\n\nUnten liegen vier Flächen. A, B und C sind grün. Eine davon ist eine gesunde Wiese, auf einer sind die Pflanzen krank, und eine ist **Kunstrasen**.',
        zh: '欧洲的 **Sentinel-2** 卫星在 786 km 高空飞行，给地球拍照。谁都可以免费使用这些图像。\n\n下面有四块地。A、B、C 都是绿色：一块是健康的草地，一块上的植物生病了，还有一块是**人造草坪**。',
        en: 'At a height of 786 km the European **Sentinel-2** satellites fly and photograph the Earth. Anyone may use their pictures free of charge.\n\nBelow there are four areas. A, B and C are green. One of them is a healthy meadow, on one the plants are sick, and one is **artificial turf**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'farbe', c: 'nir', hide: true, locked: ['c'] },
      text: {
        de: 'Für das Auge sehen sie fast gleich aus. Wie kann der Satellit sie trotzdem unterscheiden?',
        zh: '用眼睛看几乎一样。卫星怎样还能把它们分开？',
        en: 'To the eye they look almost the same. How can the satellite tell them apart all the same?'
      },
      options: [
        { de: 'Er riecht das Gras.', zh: '它能闻到草的气味。', en: 'It smells the grass.' },
        { de: 'Er misst auch Licht, das wir nicht sehen können.', zh: '它还测量我们看不见的光。', en: 'It also measures light that we cannot see.' },
        { de: 'Er fliegt zum Nachsehen tiefer.', zh: '它飞低一些去查看。', en: 'It flies lower to have a look.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'farbe', c: 'echt', reset: true },
      text: {
        de: 'Schalte auf die Kamera **mit Infrarot**. Welche Fläche leuchtet am stärksten?',
        zh: '切换到**含红外线**的相机。哪块地最亮？',
        en: 'Switch to the camera **with infrared**. Which area shines brightest?'
      },
      goal: s => s.seen.includes('c:nir'),
      done: {
        de: 'Gesunde Blätter verschlucken rotes Licht für die Fotosynthese, werfen aber **nahes Infrarot** stark zurück, hier 45 %. Kranke Blätter tun das weniger, Kunststoff kaum, Wasser fast gar nicht.\n\nIm Bild zeigt man Infrarot als Rot, sogenannte **Falschfarben**. Aus beiden Werten berechnet man einen Index: je näher an 1, desto mehr gesundes Grün.',
        zh: '健康的叶子吸收红光进行光合作用，却强烈反射**近红外线**，这里是 45%。生病的叶子反射得少，塑料很少，水几乎没有。\n\n图像里把红外线显示成红色，叫**假彩色**。由两个数值可以算出一个指数：越接近 1，健康的绿色植物越多。',
        en: 'Healthy leaves swallow red light for photosynthesis but throw back **near infrared** strongly, here 45%. Sick leaves do this less, plastic hardly, water almost not at all.\n\nIn the picture infrared is shown as red, so-called **false colours**. From both values an index is calculated: the closer to 1, the more healthy green.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bahn', t: '14', hide: true, locked: ['t'] },
      text: {
        de: 'Der Satellit umrundet die Erde über die Pole, gut **14-mal** am Tag. Bei jedem Umlauf fotografiert er auf der Tagseite einen **290 km** breiten Streifen. Der Äquator ist rund 40 000 km lang. Hat er nach **einem Tag** die ganze Erde gesehen?',
        zh: '卫星经过两极绕地球飞行，每天 **14 圈**多。每圈在白天那一面拍下一条 **290 km** 宽的条带。赤道长约 40 000 km。**一天**后它看完整个地球了吗？',
        en: 'The satellite goes round the Earth over the poles, a good **14 times** a day. On each orbit it photographs a strip **290 km** wide on the day side. The equator is about 40,000 km long. Has it seen the whole Earth after **one day**?'
      },
      options: [
        { de: 'Ja, schon nach wenigen Stunden.', zh: '看完了，几个小时就够。', en: 'Yes, after only a few hours.' },
        { de: 'Ja, ganz knapp.', zh: '刚好看完。', en: 'Yes, only just.' },
        { de: 'Nein, am Äquator erst ungefähr ein Zehntel.', zh: '没有，在赤道上只看了大约十分之一。', en: 'No, at the equator only about a tenth.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bahn', t: '1', reset: true },
      text: {
        de: 'Lass ihn **1 Tag**, **5 Tage** und **10 Tage** fliegen.',
        zh: '让它飞 **1 天**、**5 天**和 **10 天**。',
        en: 'Let it fly for **1 day**, **5 days** and **10 days**.'
      },
      goal: s => ['t:14', 't:72', 't:143'].every(x => s.seen.includes(x)),
      done: {
        de: 'Während der Satellit einmal herumfliegt, dreht sich die Erde unter ihm weiter. So entsteht jedes Mal ein neuer Streifen. 14 · 290 km sind nur rund 4000 km, ein Zehntel des Äquators.\n\nNach **143 Umläufen** in 10 Tagen ist jeder Fleck einmal dran gewesen, und die Bahn beginnt von vorn. Mit zwei Satelliten geht es in fünf Tagen. Liegt eine Wolke darüber, heißt es warten.',
        zh: '卫星绕一圈的时候，下面的地球也在转动，所以每次都是新的条带。14 × 290 km 只有约 4000 km，是赤道的十分之一。\n\n10 天里飞 **143 圈**，每个地方都轮到一次，轨道又从头开始。用两颗卫星，五天就行。如果有云挡着，就只好等。',
        en: 'While the satellite flies round once, the Earth goes on turning below it. So every time there is a new strip. 14 · 290 km are only about 4000 km, a tenth of the equator.\n\nAfter **143 orbits** in 10 days every spot has had its turn once, and the path starts again. With two satellites it takes five days. If a cloud lies over it, you have to wait.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pixel', p: 10, hide: false, locked: ['p'] },
      text: {
        de: 'Ein Bildpunkt von Sentinel-2 ist **10 m** breit. Auf der Straße im Bild stehen sechs Autos, jedes 4,5 m lang und 2 m breit. Kann man sie erkennen?',
        zh: 'Sentinel-2 的一个像素宽 **10 m**。画面里的路上停着六辆车，每辆长 4.5 m、宽 2 m。能认出来吗？',
        en: 'One pixel of Sentinel-2 is **10 m** wide. On the road in the picture there are six cars, each 4.5 m long and 2 m wide. Can they be recognised?'
      },
      options: [
        { de: 'Nein, ein Auto füllt nur einen kleinen Teil eines Bildpunkts.', zh: '不能，一辆车只占一个像素的一小部分。', en: 'No, a car fills only a small part of a pixel.' },
        { de: 'Ja, man kann sogar das Nummernschild lesen.', zh: '能，连车牌都能看清。', en: 'Yes, you can even read the number plate.' },
        { de: 'Ja, als scharfe Rechtecke.', zh: '能，是清晰的长方形。', en: 'Yes, as sharp rectangles.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'pixel', p: 60, reset: true },
      text: {
        de: 'Sieh dir die Szene mit **60 m**, **10 m** und **1 m** großen Bildpunkten an. Ab wann erkennst du den Fußballplatz, ab wann die Autos?',
        zh: '分别用 **60 m**、**10 m** 和 **1 m** 的像素看这个场景。什么时候能认出足球场？什么时候能认出汽车？',
        en: 'Look at the scene with pixels of **60 m**, **10 m** and **1 m**. From when do you recognise the football pitch, from when the cars?'
      },
      goal: s => ['p:60', 'p:10', 'p:1'].every(x => s.seen.includes(x)),
      done: {
        de: 'Ein Bildpunkt zeigt immer nur **eine** Farbe: die Mischung aus allem, was darin liegt. Ein Auto hat 9 m², der Bildpunkt 100 m². Es verschwindet in der Mischung.\n\nBei 1 m sind die Autos zu sehen. Dafür müsste man 100-mal so viele Bildpunkte übertragen wie bei 10 m. Solche Satelliten sehen jeweils nur ein kleines Gebiet und fliegen seltener über denselben Ort.',
        zh: '一个像素只显示**一种**颜色：里面所有东西的混合。一辆车 9 m²，一个像素 100 m²，车就淹没在混合色里了。\n\n1 m 时能看到汽车，但要传输的像素是 10 m 时的 100 倍。这样的卫星每次只能看一小块地方，也更少经过同一地点。',
        en: 'A pixel always shows only **one** colour: the mixture of everything that lies in it. A car has 9 m², the pixel 100 m². It vanishes in the mixture.\n\nAt 1 m the cars can be seen. But for this 100 times as many pixels would have to be transmitted as at 10 m. Such satellites only see a small area at a time and pass over the same place less often.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'farbe', c: 'nir' },
      text: {
        de: 'Mit solchen Bildern findet man Waldbrände, misst Gletscher, sieht gerodeten Regenwald und warnt Bauern vor Trockenheit. Durch den Vergleich über Jahre werden langsame Veränderungen sichtbar.\n\n**Zum Ausprobieren:** Suche im Netz den „Copernicus Browser“ und öffne das Bild deiner Stadt. Wechsle von „True Color“ zu „False Color“. Findest du einen Kunstrasenplatz?',
        zh: '用这样的图像可以发现森林火灾、测量冰川、看到被砍伐的雨林，还能提醒农民注意干旱。比较多年的图像，缓慢的变化就显现出来。\n\n**动手试试：** 在网上找到“Copernicus Browser”，打开你所在城市的图像，从“True Color”切换到“False Color”。你能找到一块人造草坪球场吗？',
        en: 'With such pictures people find forest fires, measure glaciers, see cleared rainforest and warn farmers of drought. Comparison over years makes slow changes visible.\n\n**Try it out:** look for the “Copernicus Browser” on the net and open the picture of your town. Switch from “True Color” to “False Color”. Can you find a pitch with artificial turf?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Index = (Infrarot − Rot) : (Infrarot + Rot). Eine Fläche wirft 30 % Infrarot und 10 % Rot zurück. Wie groß ist der Index?',
            zh: '指数 =（红外 − 红）÷（红外 + 红）。某块地反射 30% 红外线和 10% 红光。指数是多少？',
            en: 'Index = (infrared − red) : (infrared + red). An area throws back 30% infrared and 10% red. What is the index?'
          },
          options: [{ de: '0,5', zh: '0.5', en: '0.5' }, { de: '3', zh: '3', en: '3' }, { de: '0,2', zh: '0.2', en: '0.2' }],
          answer: 0,
          explain: { de: '20 : 40 = 0,5.', zh: '20 ÷ 40 = 0.5。', en: '20 : 40 = 0.5.' }
        },
        {
          q: {
            de: 'Eine Wiese erscheint im normalen Bild grün, im Falschfarbenbild aber kaum rot. Was liegt nahe?',
            zh: '一块草地在普通图像里是绿的，在假彩色图里却几乎不红。最可能是什么？',
            en: 'A meadow appears green in the normal picture but hardly red in the false-colour picture. What is likely?'
          },
          options: [
            { de: 'Es ist Nacht.', zh: '现在是夜里。', en: 'It is night.' },
            { de: 'Die Wiese ist besonders gesund.', zh: '草地特别健康。', en: 'The meadow is especially healthy.' },
            { de: 'Es ist Kunstrasen.', zh: '是人造草坪。', en: 'It is artificial turf.' }
          ],
          answer: 2,
          explain: { de: 'Grüner Kunststoff wirft kaum Infrarot zurück.', zh: '绿色塑料几乎不反射红外线。', en: 'Green plastic hardly throws back any infrared.' }
        },
        {
          q: {
            de: 'Wie viele Bildpunkte von 10 m × 10 m bedecken ein Quadrat von 1 km × 1 km?',
            zh: '1 km × 1 km 的正方形需要多少个 10 m × 10 m 的像素？',
            en: 'How many pixels of 10 m × 10 m cover a square of 1 km × 1 km?'
          },
          options: [{ de: '100', zh: '100', en: '100' }, { de: '10 000', zh: '10 000', en: '10,000' }, { de: '1000', zh: '1000', en: '1000' }],
          answer: 1,
          explain: { de: '100 · 100 = 10 000.', zh: '100 × 100 = 10 000。', en: '100 · 100 = 10,000.' }
        },
        {
          q: {
            de: 'Warum sieht der Satellit bei jedem Umlauf einen anderen Streifen, obwohl seine Bahn im Raum fast gleich bleibt?',
            zh: '卫星的轨道在空间里几乎不变，为什么每圈看到的条带却不同？',
            en: 'Why does the satellite see a different strip on every orbit although its path in space stays almost the same?'
          },
          options: [
            { de: 'Er wird jedes Mal zur Seite gelenkt.', zh: '它每次都被推向一边。', en: 'It is steered sideways every time.' },
            { de: 'Die Erde dreht sich unter ihm weiter.', zh: '地球在它下面继续转动。', en: 'The Earth goes on turning below it.' },
            { de: 'Die Kontinente wandern.', zh: '大陆在漂移。', en: 'The continents drift.' }
          ],
          answer: 1,
          explain: { de: 'In 100 Minuten dreht sie sich um rund 25 Grad.', zh: '100 分钟里地球转动约 25 度。', en: 'In 100 minutes it turns by about 25 degrees.' }
        }
      ]
    }
  ]
});
