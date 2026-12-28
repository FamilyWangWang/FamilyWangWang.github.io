/* J-B09 · Der Tanz der Honigbiene / 蜜蜂的舞蹈 / The dance of the honeybee */
Lab.lesson({
  id: 'J-B09',
  requires: [{ src: 'sims/biene3d.js', module: true }],
  sim: () => Sims.biene3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tanz', winkel: 0, km: 1, spaeter: false, reset: true, locked: ['winkel', 'km', 'spaeter'] },
      text: {
        de: 'Links hängt eine Wabe senkrecht im dunklen Bienenstock. Eine Biene hat Futter gefunden und **tanzt**: Sie läuft ein Stück geradeaus und wackelt mit dem Hinterleib, dann im Bogen zurück, einmal links herum, einmal rechts herum.\n\nDie anderen tasten den Tanz mit ihren Fühlern ab. Rechts siehst du, wohin sie danach fliegen.',
        zh: '左边是一块竖直挂在黑暗蜂箱里的蜂巢。一只蜜蜂找到了食物，正在**跳舞**：它一边摇摆腹部一边直走一段，然后绕弯回来，一次向左，一次向右。\n\n其他蜜蜂用触角摸索它的舞蹈。右边显示它们随后飞向哪里。',
        en: 'On the left a comb hangs vertically in the dark hive. A bee has found food and **dances**: she runs straight for a bit, waggling her abdomen, then curves back, once to the left, once to the right.\n\nThe others feel the dance with their antennae. On the right you see where they fly afterwards.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'tanz', winkel: 60, km: 1, spaeter: false, reset: true, locked: ['winkel', 'spaeter'] },
      text: {
        de: 'Lass die Biene **länger** schwänzeln. Was ändert sich auf der Karte?',
        zh: '让蜜蜂摇摆得**更久**。地图上有什么变化？',
        en: 'Let the bee waggle for **longer**. What changes on the map?'
      },
      goal: s => s.seen.includes('t:60:1:0') && s.seen.includes('t:60:3:0'),
      done: {
        de: 'Die Dauer sagt die **Entfernung**: Eine Sekunde Schwänzeln bedeutet ungefähr einen Kilometer.',
        zh: '时长表示**距离**：摇摆一秒大约代表一公里。',
        en: 'The duration tells the **distance**: one second of waggling means about one kilometre.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tanz', winkel: 0, km: 2, spaeter: false, hide: true, locked: ['winkel', 'km', 'spaeter'] },
      text: {
        de: 'Im Stock ist es dunkel, und die Wabe hängt senkrecht. Die Biene läuft genau **nach oben**. Welche Richtung meint sie?',
        zh: '蜂箱里一片漆黑，蜂巢竖直挂着。蜜蜂正好**向上**走。它指的是哪个方向？',
        en: 'It is dark in the hive, and the comb hangs vertically. The bee runs straight **up**. Which direction does she mean?'
      },
      options: [
        { de: 'steil hinauf in einen hohen Baum', zh: '向上飞进一棵高树', en: 'steeply up into a tall tree' },
        { de: 'immer nach Norden', zh: '永远是北方', en: 'always north' },
        { de: 'dorthin, wo die Sonne steht', zh: '太阳所在的方向', en: 'towards where the sun is' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tanz', winkel: 0, km: 1, spaeter: false, ziel: true, reset: true, locked: ['spaeter'] },
      text: {
        de: 'Eine blühende **Linde** steht rechts von der Sonne. Stelle den Tanz so ein, dass die Bienen sie finden.',
        zh: '一棵开花的**椴树**在太阳的右侧。调整舞蹈，让蜜蜂找到它。',
        en: 'A flowering **lime tree** stands to the right of the sun. Set the dance so that the bees find it.'
      },
      goal: s => s.seen.includes('t:60:2:0'),
      done: {
        de: '60° rechts von „oben“ bedeutet 60° rechts von der Sonne, zwei Sekunden bedeuten zwei Kilometer. Die Biene übersetzt also: Sie ersetzt die Sonne durch „oben“, denn die Schwerkraft spürt sie auch im Dunkeln.',
        zh: '偏离“上方”右侧 60° 就是太阳右侧 60°，两秒就是两公里。蜜蜂做了翻译：用“上方”代替太阳，因为即使在黑暗中它也能感到重力。',
        en: '60° to the right of "up" means 60° to the right of the sun, two seconds mean two kilometres. So the bee translates: she replaces the sun by "up", because she can feel gravity even in the dark.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tanz', winkel: 60, km: 2, spaeter: true, ziel: true, hide: true, locked: ['winkel', 'km', 'spaeter'] },
      text: {
        de: 'Zwei Stunden später: Die Sonne ist weiter nach **rechts** gewandert, um 30°. Die Linde steht noch am selben Ort. Wie muss die Biene jetzt tanzen?',
        zh: '两小时后，太阳向**右**移动了 30°，椴树还在原地。现在蜜蜂该怎样跳？',
        en: 'Two hours later: the sun has moved farther to the **right**, by 30°. The lime tree is still in the same place. How must the bee dance now?'
      },
      options: [
        { de: '30° nach rechts', zh: '向右 30°', en: '30° to the right' },
        { de: '60° nach rechts wie vorher', zh: '和之前一样向右 60°', en: '60° to the right as before' },
        { de: '90° nach rechts', zh: '向右 90°', en: '90° to the right' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tanz', winkel: 60, km: 2, spaeter: true, ziel: true, reset: true, locked: ['spaeter'] },
      text: { de: 'Schick die Bienen auch **jetzt** zur Linde.', zh: '**现在**也让蜜蜂飞到椴树那里。', en: 'Send the bees to the lime tree **now** as well.' },
      goal: s => s.seen.includes('t:30:2:1'),
      done: {
        de: 'Der Winkel zwischen Sonne und Linde ist kleiner geworden: 60° − 30° = 30°. Bienen haben eine innere Uhr und rechnen die Wanderung der Sonne mit ein, sogar wenn sie stundenlang im dunklen Stock tanzen.',
        zh: '太阳和椴树之间的夹角变小了：60° − 30° = 30°。蜜蜂有生物钟，即使在黑暗的蜂箱里跳上几个小时，也会把太阳的移动算进去。',
        en: 'The angle between sun and lime tree has become smaller: 60° − 30° = 30°. Bees have an inner clock and allow for the movement of the sun, even when they dance in the dark hive for hours.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tanz', winkel: -30, km: 3, spaeter: false, locked: ['winkel', 'km', 'spaeter'] },
      text: {
        de: 'Entschlüsselt hat diesen Tanz der Forscher **Karl von Frisch**. 1973 bekam er dafür den Nobelpreis.\n\nWarum der Aufwand? Für ein Glas Honig müssen Bienen über eine Million Blüten besuchen. Dabei bestäuben sie Obstbäume, Raps und Beeren. Ein guter Tipp spart dem Volk viele Flugstunden.',
        zh: '破解这种舞蹈的是研究者**卡尔·冯·弗里施**，他因此在 1973 年获得诺贝尔奖。\n\n为什么要这么费事？酿一瓶蜂蜜，蜜蜂要拜访一百多万朵花，同时为果树、油菜和浆果授粉。一条好消息能为整个蜂群省下许多飞行时间。',
        en: 'It was the researcher **Karl von Frisch** who deciphered this dance. In 1973 he received the Nobel Prize for it.\n\nWhy all the effort? For one jar of honey bees must visit more than a million flowers. In doing so they pollinate fruit trees, oilseed rape and berries. A good tip saves the colony many hours of flying.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Biene schwänzelt 3 Sekunden lang, 90° nach links von „oben“. Wohin schickt sie die anderen?',
            zh: '一只蜜蜂摇摆 3 秒，方向是“上方”偏左 90°。它让同伴飞向哪里？',
            en: 'A bee waggles for 3 seconds, 90° to the left of "up". Where does she send the others?'
          },
          options: [
            { de: '90° rechts von der Sonne, 3 km', zh: '太阳右侧 90°，3 km', en: '90° to the right of the sun, 3 km' },
            { de: '90° links von der Sonne, etwa 3 km', zh: '太阳左侧 90°，约 3 km', en: '90° to the left of the sun, about 3 km' },
            { de: '90° links von der Sonne, 300 m', zh: '太阳左侧 90°，300 m', en: '90° to the left of the sun, 300 m' }
          ],
          answer: 1,
          explain: {
            de: 'Der Winkel gilt zur Sonne, eine Sekunde steht für etwa 1 km.',
            zh: '角度以太阳为准，一秒约代表 1 km。',
            en: 'The angle is relative to the sun, one second stands for about 1 km.'
          }
        },
        {
          q: { de: 'Warum benutzt die Biene „oben“ statt der Sonne?', zh: '蜜蜂为什么用“上方”代替太阳？', en: 'Why does the bee use "up" instead of the sun?' },
          options: [
            {
              de: 'Im Stock sieht sie die Sonne nicht, spürt aber die Schwerkraft.',
              zh: '在蜂箱里看不到太阳，但能感到重力。',
              en: 'In the hive she cannot see the sun but can feel gravity.'
            },
            { de: 'Die Sonne steht immer senkrecht über dem Stock.', zh: '太阳总在蜂箱正上方。', en: 'The sun is always straight above the hive.' },
            { de: 'Sie mag keine Sonne.', zh: '它不喜欢太阳。', en: 'She does not like the sun.' }
          ],
          answer: 0,
          explain: { de: 'Die Schwerkraft wirkt auch im Dunkeln.', zh: '重力在黑暗中同样存在。', en: 'Gravity acts in the dark as well.' }
        },
        {
          q: { de: 'Wer tanzt in einem Bienenvolk, um Futter zu melden?', zh: '蜂群里由谁跳舞报告食物？', en: 'Who dances in a bee colony to report food?' },
          options: [
            { de: 'die Königin', zh: '蜂王', en: 'the queen' },
            { de: 'die Drohnen, also die Männchen', zh: '雄蜂', en: 'the drones, that is the males' },
            { de: 'ältere Arbeiterinnen, die draußen sammeln', zh: '在外采集的年长工蜂', en: 'older workers that forage outside' }
          ],
          answer: 2,
          explain: { de: 'Junge Arbeiterinnen putzen und füttern erst einmal im Stock.', zh: '年轻的工蜂先在蜂箱里打扫和喂养幼虫。', en: 'Young workers first clean and feed inside the hive.' }
        }
      ]
    }
  ]
});
