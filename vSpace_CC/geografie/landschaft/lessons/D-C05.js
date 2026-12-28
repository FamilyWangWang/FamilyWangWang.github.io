/* D-C05 · Hurrikan / 飓风 / Hurricane */
Lab.lesson({
  id: 'D-C05',
  requires: [{ src: 'sims/hurrikan3d.js', module: true }],
  sim: () => Sims.hurrikan3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', ort: 'rand', halb: 'nord', hide: true, reset: true, locked: ['ort', 'halb'] },
      text: {
        de: 'Über warmen Meeren entstehen die stärksten Stürme der Erde. Im Atlantik heißen sie Hurrikan, in Ostasien Taifun, im Indischen Ozean Zyklon. Gemeint ist immer dasselbe: ein **[[wirbelsturm|tropischer Wirbelsturm]]**.\n\nEr ist oft 500 km breit, aber nur etwa 15 km hoch, flach wie eine Pizza. Das Modell ist stark überhöht. Forscher fliegen mit Flugzeugen mitten hindurch, um zu messen.',
        zh: '在温暖的海面上会形成地球上最强的风暴。在大西洋叫飓风，在东亚叫台风，在印度洋叫旋风。它们都是同一种东西：**[[wirbelsturm]]**。\n\n它常常宽 500 km，却只有约 15 km 高，扁得像比萨饼。模型在高度上大大夸张了。科学家会驾驶飞机穿过它的中心去测量。',
        en: 'The strongest storms on Earth form over warm seas. In the Atlantic they are called hurricanes, in East Asia typhoons, in the Indian Ocean cyclones. They are all the same thing: a **[[wirbelsturm]]**.\n\nIt is often 500 km wide but only about 15 km high, as flat as a pizza. The model greatly exaggerates the height. Researchers fly right through it in aeroplanes to take measurements.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', ort: 'rand', halb: 'nord', hide: true, locked: ['ort', 'halb'] },
      text: {
        de: 'In der Mitte des Sturms ist ein Loch, das **Auge**. Wie ist das Wetter darin?',
        zh: '风暴中心有一个洞，叫**风眼**。里面的天气怎样？',
        en: 'In the middle of the storm there is a hole, the **eye**. What is the weather like inside it?'
      },
      options: [
        { de: 'fast windstill', zh: '几乎没有风', en: 'almost calm' },
        { de: 'der stärkste Wind von allen', zh: '风最强', en: 'the strongest wind of all' },
        { de: 'so windig wie am Rand', zh: '和外围一样', en: 'as windy as at the edge' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bau', ort: 'rand', halb: 'nord', reset: true },
      text: {
        de: 'Miss an **allen drei Stellen**. Wechsle dann auf die **Südhalbkugel**: Was ändert sich?',
        zh: '在**三个位置**测量，然后换到**南半球**：有什么变化？',
        en: 'Measure at **all three places**. Then switch to the **southern hemisphere**: what changes?'
      },
      goal: s => ['o:rand', 'o:wand', 'o:auge', 'n:sued'].every(x => s.seen.includes(x)),
      done: {
        de: 'Am schlimmsten ist die Augenwand mit rund 220 km/h, im Auge weht fast nichts. Zieht das Auge vorbei, denken viele, der Sturm sei vorüber. Dann trifft sie die andere Seite, mit Wind aus der Gegenrichtung. Auf der Südhalbkugel dreht sich der Sturm andersherum, denn die Erddrehung lenkt die Luft dort nach links ab.',
        zh: '眼墙最可怕，风速约 220 km/h，而风眼里几乎没有风。风眼经过时，许多人以为风暴结束了，结果另一侧又扑过来，风向正好相反。在南半球，风暴反方向旋转，因为地球自转使那里的空气向左偏。',
        en: 'The eye wall is worst with about 220 km/h, while in the eye there is hardly any wind. When the eye passes, many people think the storm is over. Then the other side hits them, with wind from the opposite direction. In the southern hemisphere the storm turns the other way, because there the Earth’s rotation deflects the air to the left.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'motor', grad: 23, hide: true, locked: ['grad'] },
      text: { de: 'Woher nimmt ein Hurrikan seine gewaltige Energie?', zh: '飓风巨大的能量来自哪里？', en: 'Where does a hurricane get its enormous energy from?' },
      options: [
        { de: 'aus Blitzen', zh: '闪电', en: 'from lightning' },
        { de: 'aus dem warmen Meerwasser', zh: '温暖的海水', en: 'from warm sea water' },
        { de: 'aus der Drehung der Erde', zh: '地球的自转', en: 'from the rotation of the Earth' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'motor', grad: 23, reset: true },
      text: {
        de: 'Erwärme das Meer. Finde die **kleinste** Temperatur, bei der ein Wirbelsturm entsteht, und teste dann **30 °C**.',
        zh: '让海水升温。找出能形成风暴的**最低**温度，然后试试 **30 °C**。',
        en: 'Warm up the sea. Find the **lowest** temperature at which a cyclone forms, then test **30 °C**.'
      },
      goal: s => ['t:26', 't:27', 't:30'].every(x => s.seen.includes(x)),
      done: {
        de: 'Unter etwa 27 °C bleibt es bei Gewittern. Darüber verdunstet so viel Wasser, dass der Motor anspringt: Feuchte Luft steigt auf, der Dampf wird zu Tropfen und gibt dabei seine Wärme ab. Das treibt die Luft noch höher, unten strömt neue nach. Im Modell bringt jedes Grad 30 km/h mehr.',
        zh: '低于约 27 °C 时只有雷雨。超过它，蒸发的水就多到足以启动“发动机”：湿空气上升，水汽凝成水滴并放出热量，使空气升得更高，下面又有新的空气流进来。在模型里，每升高一度，风速增加 30 km/h。',
        en: 'Below about 27 °C there are only thunderstorms. Above it so much water evaporates that the engine starts: moist air rises, the vapour turns into drops and gives off its heat. This drives the air even higher, and new air flows in below. In the model every degree adds 30 km/h.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'land', std: 0, hide: true, locked: ['std'] },
      text: {
        de: 'Der Hurrikan zieht mit 200 km/h auf das Festland. Was geschieht mit ihm?',
        zh: '飓风以 200 km/h 的风速登上大陆。它会怎样？',
        en: 'The hurricane moves onto the mainland with winds of 200 km/h. What happens to it?'
      },
      options: [
        { de: 'Er wird durch die Reibung stärker.', zh: '摩擦使它更强。', en: 'Friction makes it stronger.' },
        { de: 'Er zieht unverändert weiter.', zh: '不变，继续前进。', en: 'It moves on unchanged.' },
        { de: 'Er wird schnell schwächer.', zh: '很快减弱。', en: 'It weakens quickly.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'land', std: 0, reset: true },
      text: {
        de: 'Verfolge ihn über Land. Nach wie vielen Stunden ist er nur noch ein **Regengebiet**?',
        zh: '跟踪登陆后的飓风。多少小时后它只剩下**降雨区**？',
        en: 'Follow it over land. After how many hours is it only an **area of rain**?'
      },
      goal: s => s.std === 24 && s.seen.includes('l:12'),
      done: {
        de: 'Nach einem Tag. Ohne warmes Wasser fehlt der Nachschub, und Wälder und Berge bremsen. Im Modell halbiert sich der Wind alle 12 Stunden. Der Regen kann aber noch tagelang fallen und Hunderte Kilometer landeinwärts Fluten auslösen.',
        zh: '一天之后。离开温暖的海水就没有了能量补给，森林和山地也使它减速。在模型里，风速每 12 小时减半。但雨还可能下好几天，在几百公里外的内陆引发洪水。',
        en: 'After one day. Without warm water there is no supply, and forests and mountains slow it down. In the model the wind halves every 12 hours. But the rain can go on for days and cause floods hundreds of kilometres inland.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum gibt es an der Nordsee keine Hurrikane?', zh: '为什么北海没有飓风？', en: 'Why are there no hurricanes on the North Sea?' },
          options: [
            { de: 'Die Nordsee ist zu salzig.', zh: '北海太咸。', en: 'The North Sea is too salty.' },
            { de: 'Dort dreht sich die Erde nicht.', zh: '那里地球不转。', en: 'The Earth does not rotate there.' },
            { de: 'Das Wasser ist zu kühl.', zh: '海水太凉。', en: 'The water is too cool.' }
          ],
          answer: 2,
          explain: {
            de: 'Selbst im Sommer sind es nur etwa 18 °C. Unsere Winterstürme entstehen anders, aus Temperaturgegensätzen.',
            zh: '即使夏天也只有约 18 °C。这里的冬季风暴是另一种，由冷暖差异形成。',
            en: 'Even in summer it is only about 18 °C. Our winter storms form in a different way, from temperature contrasts.'
          }
        },
        {
          q: {
            de: 'Der Sturm war schlimm, plötzlich ist es still und der Himmel blau. Was ist richtig?',
            zh: '风暴很猛，突然安静下来，天空也蓝了。应该怎么做？',
            en: 'The storm was bad, suddenly it is calm and the sky is blue. What is right?'
          },
          options: [
            { de: 'Drinnen bleiben, die zweite Hälfte kommt noch.', zh: '留在屋里，后半场还没来。', en: 'Stay inside, the second half is still to come.' },
            { de: 'Schnell nach draußen und aufräumen.', zh: '赶快出去收拾。', en: 'Go out quickly and tidy up.' },
            { de: 'Ans Meer gehen und schauen.', zh: '去海边看看。', en: 'Go to the sea and have a look.' }
          ],
          answer: 0,
          explain: {
            de: 'Du bist wahrscheinlich im Auge. Gleich kommt die Augenwand zurück.',
            zh: '你很可能在风眼里，眼墙马上又会到来。',
            en: 'You are probably in the eye. The eye wall will be back soon.'
          }
        },
        {
          q: {
            de: 'Ein Sturm hat beim Landfall 160 km/h. Wie stark ist er im Modell nach 24 Stunden?',
            zh: '风暴登陆时风速 160 km/h。按模型，24 小时后还有多大？',
            en: 'A storm has 160 km/h at landfall. How strong is it in the model after 24 hours?'
          },
          options: [{ de: '80 km/h', zh: '80 km/h', en: '80 km/h' }, { de: '40 km/h', zh: '40 km/h', en: '40 km/h' }, { de: '0 km/h', zh: '0 km/h', en: '0 km/h' }],
          answer: 1,
          explain: { de: 'Zweimal halbieren: 160 → 80 → 40.', zh: '减半两次：160 → 80 → 40。', en: 'Halve it twice: 160 → 80 → 40.' }
        }
      ]
    }
  ]
});
