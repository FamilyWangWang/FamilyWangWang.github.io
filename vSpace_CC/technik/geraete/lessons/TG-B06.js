/* TG-B06 · Der Rauchmelder: Alarm, wenn Licht um die Ecke kommt / 烟雾报警器：光拐弯了就报警 / The smoke alarm: it sounds when light comes round the corner */
Lab.lesson({
  id: 'TG-B06',
  requires: [{ src: 'sims/rauch3d.js', module: true }],
  sim: () => Sims.rauch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kammer', r: 0, locked: ['r'] },
      text: {
        de: 'Ein Rauchmelder hat eine dunkle Kammer. Luft kommt durch schmale Spalte hinein, Licht von außen nicht. Drinnen leuchtet alle paar Sekunden kurz eine **Leuchtdiode**. Viele nutzen unsichtbares Infrarot, hier ist der Strahl rot gezeichnet.\n\nDaneben sitzt ein **Empfänger** für Licht. Eine schwarze Wand steht dazwischen. Der Strahl geht am Empfänger vorbei.',
        zh: '烟雾报警器里有一个暗室。空气能从窄缝进来，外面的光却进不来。里面有一个**发光二极管**，每隔几秒闪一下。很多报警器用看不见的红外线，这里把光束画成红色。\n\n旁边有一个光**接收器**，中间隔着黑色的挡板。光束从接收器旁边经过，照不到它。',
        en: 'A smoke alarm has a dark chamber. Air gets in through narrow slits, light from outside does not. Inside, a **light-emitting diode** flashes briefly every few seconds. Many use invisible infrared, here the beam is drawn red.\n\nNext to it sits a **sensor** for light. A black wall stands in between. The beam passes by the sensor.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kammer', r: 8, hide: true, locked: ['r'] },
      text: {
        de: 'In sauberer Luft kommt am Empfänger **kein** Licht an. Jetzt zieht dichter **Rauch** in die Kammer. Was misst der Empfänger?',
        zh: '空气干净时，接收器**收不到**光。现在浓**烟**进入暗室。接收器测到什么？',
        en: 'In clean air **no** light arrives at the sensor. Now dense **smoke** drifts into the chamber. What does the sensor measure?'
      },
      options: [
        { de: 'weiterhin kein Licht', zh: '仍然没有光', en: 'still no light' },
        { de: 'Es wird heller.', zh: '变亮了。', en: 'It gets brighter.' },
        { de: 'Es wird noch dunkler.', zh: '变得更暗。', en: 'It gets even darker.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kammer', r: 0, reset: true },
      text: {
        de: 'Erhöhe den Rauch langsam. Finde die **kleinste** Stufe mit Alarm und auch die Stufe davor.',
        zh: '慢慢增加烟。找出能报警的**最低**一级，以及它前面的一级。',
        en: 'Increase the smoke slowly. Find the **lowest** level with an alarm and also the level before it.'
      },
      goal: s => s.seen.includes('r:4') && s.seen.includes('r:5'),
      done: {
        de: 'Stufe 4 bringt 32 %, noch kein Alarm. Stufe 5 erreicht 40 %, und es schrillt.\n\nJedes Rauchteilchen lenkt ein wenig Licht in alle Richtungen ab. Das heißt **Streuung**. Ein kleiner Teil davon trifft den Empfänger. Mehr Teilchen, mehr Licht. Die Schwelle sorgt dafür, dass nicht schon ein einzelnes Staubkorn Alarm auslöst.',
        zh: '第 4 级是 32%，还不报警。第 5 级达到 40%，就响了。\n\n每个烟粒都会把一点光偏转到各个方向，这叫**散射**。其中一小部分射到接收器。烟粒越多，光越多。设定阈值，是为了不让一粒灰尘就触发警报。',
        en: 'Level 4 gives 32%, no alarm yet. Level 5 reaches 40%, and it shrieks.\n\nEvery smoke particle deflects a little light in all directions. This is called **scattering**. A small part of it hits the sensor. More particles, more light. The threshold makes sure that a single speck of dust does not set off the alarm.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoff', q: 'co', hide: true, locked: ['q'] },
      text: {
        de: 'Eine defekte Gasheizung gibt **Kohlenmonoxid** ab, ein giftiges, unsichtbares Gas ohne Rauch. Schlägt dieser optische Rauchmelder an?',
        zh: '一台坏了的燃气取暖器放出**一氧化碳**，这是一种有毒、看不见的气体，没有烟。这种光学烟雾报警器会响吗？',
        en: 'A faulty gas heater gives off **carbon monoxide**, a poisonous, invisible gas without smoke. Does this optical smoke alarm go off?'
      },
      options: [
        { de: 'Ja, er meldet jedes giftige Gas.', zh: '会，它能报告任何有毒气体。', en: 'Yes, it reports every poisonous gas.' },
        { de: 'Ja, aber erst nach einigen Minuten.', zh: '会，但要过几分钟。', en: 'Yes, but only after a few minutes.' },
        { de: 'Nein, er merkt davon nichts.', zh: '不会，它察觉不到。', en: 'No, it does not notice it.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stoff', q: 'rauch', reset: true },
      text: { de: 'Vergleiche **Nebel vom Duschen** und **Kohlenmonoxid**.', zh: '比较**淋浴的水雾**和**一氧化碳**。', en: 'Compare **mist from a shower** and **carbon monoxide**.' },
      goal: s => s.seen.includes('q:nebel') && s.seen.includes('q:co'),
      done: {
        de: 'Der Nebel löst Alarm aus, obwohl nichts brennt. Die Tröpfchen streuen Licht wie Rauchteilchen. Der Melder kann beides nicht unterscheiden. Deshalb hängt man ihn nicht ins Badezimmer.\n\nGasteilchen sind dagegen winzig, viel kleiner als die Wellenlänge des Lichts. Sie streuen so gut wie nichts. Gegen Kohlenmonoxid braucht man einen **eigenen CO-Melder**.',
        zh: '水雾会触发警报，虽然没有着火。小水滴和烟粒一样会散射光，报警器分不出来。所以不要把它装在浴室里。\n\n气体分子则非常小，远小于光的波长，几乎不散射光。要防一氧化碳，需要**专门的一氧化碳报警器**。',
        en: 'The mist sets off the alarm although nothing is burning. The droplets scatter light like smoke particles. The alarm cannot tell the two apart. That is why you do not hang it in the bathroom.\n\nGas particles, in contrast, are tiny, much smaller than the wavelength of light. They scatter practically nothing. Against carbon monoxide you need a **separate CO alarm**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ort', h: 10, hide: true, locked: ['h'] },
      text: {
        de: 'Ein Papierkorb brennt. An der Decke schlägt der Melder nach **10 Sekunden** an. Jemand hat seinen Melder in **1 m** Höhe an die Wand geschraubt. Wann schlägt dieser an?',
        zh: '废纸篓着火了。装在天花板上的报警器 **10 秒**后就响。有人把报警器装在墙上 **1 m** 高处。它什么时候响？',
        en: 'A waste-paper basket is burning. On the ceiling the alarm goes off after **10 seconds**. Someone has screwed the alarm to the wall at a height of **1 m**. When does this one go off?'
      },
      options: [
        { de: 'viel später', zh: '晚得多', en: 'much later' },
        { de: 'früher, denn er ist näher am Feuer', zh: '更早，因为离火更近', en: 'earlier, because it is closer to the fire' },
        { de: 'gleichzeitig', zh: '同时', en: 'at the same time' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ort', h: 25, reset: true },
      text: {
        de: 'Miss die Zeiten für **1,0 m**, **2,0 m** und die **Decke**.',
        zh: '测出 **1.0 m**、**2.0 m** 和**天花板**处的时间。',
        en: 'Measure the times for **1.0 m**, **2.0 m** and the **ceiling**.'
      },
      goal: s => ['h:10', 'h:20', 'h:25'].every(x => s.seen.includes(x)),
      done: {
        de: '85 s, 35 s, 10 s. Heißer Rauch ist leichter als kalte Luft und steigt sofort zur Decke. Dort breitet er sich aus, und die Schicht wächst nach **unten**, im Modell um 2 cm je Sekunde.\n\nWer schläft, riecht Rauch meist nicht. Deshalb zählt jede Sekunde. Der Melder gehört an die **Decke**, möglichst in die Mitte des Raums. Die Zeiten hier sind Modellwerte, echte Brände verlaufen verschieden.',
        zh: '85 秒、35 秒、10 秒。热烟比冷空气轻，立刻升到天花板，在那里散开，烟层再向**下**变厚，模型中每秒 2 cm。\n\n睡着的人通常闻不到烟，所以每一秒都很重要。报警器应装在**天花板**上，尽量在房间中央。这里的时间是模型值，真实火灾各不相同。',
        en: '85 s, 35 s, 10 s. Hot smoke is lighter than cold air and rises to the ceiling at once. There it spreads out, and the layer grows **downwards**, in the model by 2 cm per second.\n\nPeople who are asleep usually do not smell smoke. So every second counts. The alarm belongs on the **ceiling**, if possible in the middle of the room. The times here are model values, real fires differ.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ort', h: 25 },
      text: {
        de: '**Für zu Hause:** Geht durch die Wohnung und zählt die Rauchmelder. Ins Schlafzimmer, ins Kinderzimmer und in den Flur gehört je einer. Drückt einmal im Monat gemeinsam die Testtaste.\n\nBei echtem Alarm gilt: hinausgehen, Türen schließen, **112** anrufen. Nimm nie einen Melder ab, weil er beim Kochen nervt. Häng ihn lieber an eine bessere Stelle.',
        zh: '**在家里：** 走一遍，数一数烟雾报警器。卧室、孩子的房间和走廊里都应各有一个。每月一起按一次测试键。\n\n真的报警时：到外面去，随手关门，拨打 **112**（德国的火警电话）。不要因为做饭时它老响就拆掉，应该换个更合适的位置。',
        en: '**For at home:** go through your flat and count the smoke alarms. There should be one each in the bedroom, in the children\'s room and in the hall. Press the test button together once a month.\n\nIn a real alarm: go outside, close the doors, call **112**, the emergency number in Germany. Never take an alarm down because it annoys you when cooking. Move it to a better place instead.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann löst der optische Melder Alarm aus?', zh: '光学报警器什么时候响？', en: 'When does the optical alarm go off?' },
          options: [
            { de: 'wenn es in der Kammer warm wird', zh: '暗室变热时', en: 'when it gets warm in the chamber' },
            { de: 'wenn genug gestreutes Licht den Empfänger trifft', zh: '足够多的散射光射到接收器时', en: 'when enough scattered light hits the sensor' },
            { de: 'wenn die Leuchtdiode ausgeht', zh: '发光二极管熄灭时', en: 'when the LED goes out' }
          ],
          answer: 1,
          explain: { de: 'Ohne Teilchen geht der Strahl am Empfänger vorbei.', zh: '没有颗粒时，光束从接收器旁边经过。', en: 'Without particles the beam passes by the sensor.' }
        },
        {
          q: { de: 'Wo siehst du Streuung im Alltag?', zh: '生活中哪里能看到散射？', en: 'Where do you see scattering in everyday life?' },
          options: [
            { de: 'Das Spiegelbild im ruhigen See', zh: '平静湖面上的倒影', en: 'the mirror image in a calm lake' },
            { de: 'Ein Löffel, der im Wasserglas geknickt aussieht', zh: '水杯里看起来折断的勺子', en: 'a spoon that looks bent in a glass of water' },
            { de: 'Der Lichtkegel eines Scheinwerfers im Nebel', zh: '雾中车灯的光柱', en: 'the cone of a headlight in fog' }
          ],
          answer: 2,
          explain: { de: 'Die Tröpfchen lenken Licht zur Seite ab, auch in dein Auge.', zh: '小水滴把光偏向旁边，也射进你的眼睛。', en: 'The droplets deflect light sideways, also into your eye.' }
        },
        {
          q: { de: 'Warum gehört der Melder an die Decke?', zh: '报警器为什么要装在天花板上？', en: 'Why does the alarm belong on the ceiling?' },
          options: [
            { de: 'Heißer Rauch sammelt sich dort zuerst.', zh: '热烟最先聚集在那里。', en: 'Hot smoke collects there first.' },
            { de: 'Dort ist die Luft am kältesten.', zh: '那里的空气最冷。', en: 'The air is coldest there.' },
            { de: 'Dort stört das Licht der Lampen nicht.', zh: '那里不受灯光干扰。', en: 'The light of the lamps does not disturb there.' }
          ],
          answer: 0,
          explain: { de: 'Heiße Luft ist leichter und steigt.', zh: '热空气较轻，会上升。', en: 'Hot air is lighter and rises.' }
        },
        {
          q: {
            de: 'Modell: Der Rauch erreicht die 2,5 m hohe Decke nach 10 s, dann wächst die Schicht um 2 cm je Sekunde nach unten. Wann erreicht sie 1,5 m Höhe?',
            zh: '模型：烟 10 秒后到达 2.5 m 高的天花板，然后烟层每秒向下增厚 2 cm。什么时候到 1.5 m 高？',
            en: 'Model: smoke reaches the ceiling at 2.5 m after 10 s, then the layer grows downwards by 2 cm per second. When does it reach a height of 1.5 m?'
          },
          options: [{ de: 'nach 50 s', zh: '50 秒后', en: 'after 50 s' }, { de: 'nach 60 s', zh: '60 秒后', en: 'after 60 s' }, { de: 'nach 30 s', zh: '30 秒后', en: 'after 30 s' }],
          answer: 1,
          explain: {
            de: '100 cm : 2 cm je Sekunde = 50 s, dazu die ersten 10 s.',
            zh: '100 cm ÷ 每秒 2 cm = 50 秒，再加开头的 10 秒。',
            en: '100 cm : 2 cm per second = 50 s, plus the first 10 s.'
          }
        }
      ]
    }
  ]
});
