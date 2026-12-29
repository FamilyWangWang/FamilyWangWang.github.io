/* D-C14 · Grundwasser: Trichter, Springbrunnen, Salz / 地下水：漏斗、自流井与咸水 / Groundwater: cones, fountains, salt */
Lab.lesson({
  id: 'D-C14',
  requires: [{ src: 'sims/grund3d.js', module: true }],
  sim: () => Sims.grund3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'brunnen', q: 0, reset: true, locked: ['q'] },
      text: {
        de: 'Etwa zwei Drittel unseres Trinkwassers kommen aus dem Untergrund. Dort gibt es keinen See, sondern nassen Sand: Das Wasser füllt die Lücken zwischen den Körnern.\n\nZwei Häuser haben je einen Brunnen, 60 m voneinander entfernt.',
        zh: '德国约三分之二的饮用水来自地下。那里不是地下湖，而是湿沙：水充满沙粒之间的空隙。\n\n两户人家各有一口井，相距 60 m。',
        en: 'About two thirds of our drinking water comes from below the ground. There is no lake there but wet sand: the water fills the gaps between the grains.\n\nTwo houses have one well each, 60 m apart.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'brunnen', q: 40, hide: true, locked: ['q'] },
      text: {
        de: 'Links wird kräftig gepumpt. Welche Form bekommt die Oberfläche des Grundwassers?',
        zh: '左边的井大量抽水。地下水面会成什么形状？',
        en: 'On the left there is heavy pumping. Which shape does the surface of the groundwater get?'
      },
      options: [
        { de: 'Sie sinkt überall gleich viel.', zh: '处处下降得一样多。', en: 'It sinks by the same amount everywhere.' },
        { de: 'Sie sinkt nur genau im Brunnenrohr.', zh: '只在井管里下降。', en: 'It sinks only exactly in the pipe of the well.' },
        { de: 'Sie bildet einen Trichter um den Brunnen.', zh: '在井周围形成漏斗。', en: 'It forms a cone round the well.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'brunnen', q: 0, reset: true },
      text: {
        de: 'Pumpe immer mehr, bis **der Nachbar kein Wasser** mehr hat.',
        zh: '不断加大抽水，直到**邻居的井没水**。',
        en: 'Pump more and more until **the neighbour has no water** left.'
      },
      goal: s => s.seen.some(x => x.startsWith('q:') && +x.slice(2) >= 25),
      done: {
        de: 'Ab 25 m³ in der Stunde sitzt der Nachbar auf dem Trockenen. Nah am Brunnen muss das Wasser durch einen immer engeren Ring strömen, dafür braucht es ein steileres Gefälle. Deshalb darf man in Deutschland nicht beliebig viel fördern.',
        zh: '每小时 25 m³ 起，邻居的井就干了。离井越近，水要挤过越来越小的一圈，所以需要更陡的坡度。因此在德国不能随意抽水。',
        en: 'From 25 m³ per hour on the neighbour is left dry. Close to the well the water must stream through an ever narrower ring, and for this it needs a steeper slope. That is why one may not pump any amount in Germany.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'artes', ort: 0, hide: true, locked: ['ort'] },
      text: {
        de: 'Eine Sandschicht voll Wasser liegt wie eine Schüssel unter dichtem Ton. An den Rändern sickert Regen hinein. Du bohrst in der **Talmitte**. Was geschieht?',
        zh: '一层充满水的沙像碗一样埋在不透水的黏土下面，雨水从边缘渗入。你在**谷中央**钻井，会怎样？',
        en: 'A layer of sand full of water lies like a bowl under tight clay. At the edges rain seeps in. You drill in the **middle of the valley**. What happens?'
      },
      options: [
        { de: 'Das Wasser schießt von selbst heraus.', zh: '水自己喷出来。', en: 'The water shoots out by itself.' },
        { de: 'Das Wasser bleibt unten in der Schicht.', zh: '水留在下面的沙层里。', en: 'The water stays down in the layer.' },
        { de: 'Das Loch ist trocken.', zh: '井是干的。', en: 'The hole is dry.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'artes', ort: 0, reset: true },
      text: {
        de: 'Bohre an **allen drei Orten** und vergleiche mit der roten Linie.',
        zh: '在**三个地方**都钻井，并与红线比较。',
        en: 'Drill at **all three places** and compare with the red line.'
      },
      goal: s => ['a:0', 'a:1', 'a:2'].every(x => s.seen.includes(x)),
      done: {
        de: 'Das Wasser steht unter Druck, weil es an den Rändern höher liegt. In jedem Bohrloch steigt es bis zur roten Linie. Liegt der Boden tiefer als die Linie, entsteht ein **artesischer Brunnen**.',
        zh: '边缘处的水位更高，所以沙层里的水有压力。在每个钻孔里，水都升到红线。地面低于红线的地方，就成了**自流井**。',
        en: 'The water is under pressure because it stands higher at the edges. In every borehole it rises to the red line. If the ground is lower than the line, there is an **artesian well**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'salz', h: 2, hide: true, locked: ['h'] },
      text: {
        de: 'Unter einer Insel schwimmt Süßwasser auf Salzwasser, denn es ist leichter. Man pumpt so viel, dass der Spiegel des Süßwassers um **1 m** sinkt. Wie stark steigt das Salzwasser darunter?',
        zh: '岛下的淡水较轻，浮在咸水上。人们抽水，使淡水面下降 **1 m**。下面的咸水会上升多少？',
        en: 'Under an island fresh water floats on salt water, because it is lighter. So much is pumped that the level of the fresh water sinks by **1 m**. How much does the salt water below rise?'
      },
      options: [{ de: 'um 1 m', zh: '1 m', en: 'by 1 m' }, { de: 'um rund 40 m', zh: '约 40 m', en: 'by about 40 m' }, { de: 'gar nicht', zh: '完全不升', en: 'not at all' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'salz', h: 2, reset: true },
      text: {
        de: 'Senke den Grundwasserspiegel, bis der 30 m tiefe Brunnen **Salzwasser** liefert.',
        zh: '降低地下水位，直到 30 m 深的井抽出**咸水**。',
        en: 'Lower the groundwater until the well, 30 m deep, delivers **salt water**.'
      },
      goal: s => s.seen.some(x => x.startsWith('h:') && +x.slice(2) < 0.75),
      done: {
        de: 'Bei 0,5 m ist es so weit: Die **Süßwasserlinse** reicht nur noch 20 m tief. Es ist wie beim Eisberg: Der größte Teil liegt unter der Wasserlinie. Einmal versalzen, dauert es Jahrzehnte, bis Regen die Linse wieder füllt.',
        zh: '到 0.5 m 时就发生了：**淡水透镜**只剩 20 m 深。就像冰山，大部分在水面以下。一旦变咸，要几十年雨水才能重新补满。',
        en: 'At 0.5 m it has happened: the **freshwater lens** reaches only 20 m deep. It is as with an iceberg: the largest part lies below the waterline. Once it is salty, it takes decades until rain fills the lens again.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Neben einem Tagebau wird viel Grundwasser abgepumpt. Welche Bäume leiden zuerst?',
            zh: '露天矿旁大量抽取地下水。哪里的树最先受害？',
            en: 'Next to an open-cast mine a lot of groundwater is pumped out. Which trees suffer first?'
          },
          options: [
            { de: 'die nah an den Pumpen', zh: '离水泵近的', en: 'those near the pumps' },
            { de: 'alle gleich', zh: '都一样', en: 'all alike' },
            { de: 'die am Rand des Trichters', zh: '漏斗边缘的', en: 'those at the edge of the cone' }
          ],
          answer: 0,
          explain: { de: 'In der Nähe sinkt das Wasser am stärksten.', zh: '越近水位降得越多。', en: 'Close by the water sinks most.' }
        },
        {
          q: {
            de: 'Das Süßwasser steht 1,5 m über dem Meer. Wie tief reicht die Linse unter den Meeresspiegel?',
            zh: '淡水面高出海面 1.5 m。透镜在海平面以下有多深？',
            en: 'The fresh water stands 1.5 m above the sea. How deep does the lens reach below sea level?'
          },
          options: [{ de: '1,5 m', zh: '1.5 m', en: '1.5 m' }, { de: '15 m', zh: '15 m', en: '15 m' }, { de: '60 m', zh: '60 m', en: '60 m' }],
          answer: 2,
          explain: { de: '40 · 1,5 = 60', zh: '40 · 1.5 = 60', en: '40 · 1.5 = 60' }
        },
        {
          q: {
            de: 'Ein artesischer Brunnen sprudelt nach vielen neuen Bohrungen nicht mehr. Was ist die beste Erklärung?',
            zh: '附近新钻了许多井后，一口自流井不再喷水。最好的解释是什么？',
            en: 'An artesian well no longer gushes after many new boreholes. What is the best explanation?'
          },
          options: [
            { de: 'Das Wasser ist schwerer geworden.', zh: '水变重了。', en: 'The water has got heavier.' },
            { de: 'Der Druck in der Schicht ist gesunken.', zh: '含水层里的压力下降了。', en: 'The pressure in the layer has fallen.' },
            { de: 'Der Ton ist undicht geworden.', zh: '黏土开始漏水了。', en: 'The clay has started to leak.' }
          ],
          answer: 1,
          explain: { de: 'Wird mehr entnommen, als nachsickert, sinkt die Druckhöhe.', zh: '抽得比补得多，压力水位就下降。', en: 'If more is taken than seeps in, the pressure level falls.' }
        }
      ]
    }
  ]
});
