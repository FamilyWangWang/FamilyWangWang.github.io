/* TM-B06 · Der Aufzug: Gegengewicht und Fangvorrichtung / 电梯：对重与安全钳 / The lift: counterweight and safety gear */
Lab.lesson({
  id: 'TM-B06',
  requires: [{ src: 'sims/aufzug3d.js', module: true }],
  sim: () => Sims.aufzug3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gewicht', gegen: 'mit', n: 5, reset: true, locked: ['gegen', 'n'] },
      text: {
        de: 'Eine Aufzugskabine wiegt leer etwa 1000 kg, dazu kommen bis zu 10 Personen mit je 80 kg.\n\nSchau dir den Schacht an: Die Seile laufen über ein Rad nach oben und auf der anderen Seite wieder hinunter. Dort hängt etwas, das die Fahrgäste nie sehen: ein **Gegengewicht**.',
        zh: '电梯轿厢空着大约重 1000 kg，再加上最多 10 个人，每人 80 kg。\n\n看看井道：钢缆绕过上面的轮子，又从另一边垂下来。那里挂着乘客从来看不见的东西：**对重**。',
        en: 'An empty lift cabin weighs about 1000 kg, plus up to 10 persons of 80 kg each.\n\nLook at the shaft: the ropes run up over a wheel and down again on the other side. There hangs something the passengers never see: a **counterweight**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'gewicht', gegen: 'ohne', n: 10, reset: true, locked: ['n'] },
      text: {
        de: 'Die Kabine fährt mit **10 Personen** nach oben. Vergleiche die Kraft des Motors **ohne** und **mit** Gegengewicht.',
        zh: '轿厢载着 **10 个人**上行。比较**没有**和**有**对重时电机的力。',
        en: 'The cabin goes up with **10 persons**. Compare the force of the motor **without** and **with** a counterweight.'
      },
      goal: s => s.seen.includes('m:ohne:10') && s.seen.includes('m:mit:10'),
      done: {
        de: '18 000 N gegen 4000 N. Mit Gegengewicht muss der Motor nur noch den **Unterschied** zwischen beiden Seiten heben. Er kann viel kleiner sein.',
        zh: '18 000 N 对 4000 N。有了对重，电机只需提起两边的**差**，可以小得多。',
        en: '18,000 N against 4000 N. With a counterweight the motor only has to lift the **difference** between the two sides. It can be much smaller.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gewicht', gegen: 'mit', n: 0, hide: true, locked: ['gegen', 'n'] },
      text: {
        de: 'Das Gegengewicht wiegt 1400 kg. Nun fährt die **leere** Kabine (1000 kg) nach oben. Was hat der Motor zu tun?',
        zh: '对重 1400 kg。现在**空**轿厢（1000 kg）上行。电机要做什么？',
        en: 'The counterweight weighs 1400 kg. Now the **empty** cabin (1000 kg) goes up. What does the motor have to do?'
      },
      options: [
        { de: 'kräftig ziehen', zh: '用力拉', en: 'pull strongly' },
        { de: 'nichts, alles ist im Gleichgewicht', zh: '什么也不用做，两边平衡', en: 'nothing, everything is balanced' },
        { de: 'bremsen', zh: '刹车', en: 'brake' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gewicht', gegen: 'mit', n: 10, reset: true, locked: ['gegen'] },
      text: { de: 'Prüfe es mit **0**, **5** und **10** Personen.', zh: '用 **0**、**5** 和 **10** 个人验证。', en: 'Check it with **0**, **5** and **10** persons.' },
      goal: s => ['m:mit:0', 'm:mit:5', 'm:mit:10'].every(x => s.seen.includes(x)),
      done: {
        de: 'Leer: Das schwere Gegengewicht sinkt und zieht die Kabine hoch, der Motor **bremst** mit 4000 N. Moderne Aufzüge machen dabei sogar Strom. Mit 5 Personen sind beide Seiten gleich schwer. So ist es gewollt: Gegengewicht = Kabine + halbe Last. Der Motor hat dann nie mehr als 4000 N zu halten.',
        zh: '空载时，较重的对重下沉，把轿厢拉上去，电机用 4000 N **刹车**。现代电梯这时甚至能发电。5 个人时两边一样重。这是有意设计的：对重 = 轿厢 + 一半载重。这样电机承受的力永远不超过 4000 N。',
        en: 'Empty: the heavy counterweight sinks and pulls the cabin up, the motor **brakes** with 4000 N. Modern lifts even generate electricity in doing so. With 5 persons both sides are equally heavy. This is intended: counterweight = cabin + half the load. The motor then never has to hold more than 4000 N.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fang', schutz: 'mit', ab: false, hide: true, locked: ['schutz', 'ab'] },
      text: {
        de: 'Eine Filmszene: **Alle** Seile reißen. In echten Aufzügen sitzen unten an der Kabine aber **Keile** neben den Führungsschienen. Ein dünnes Extraseil merkt, wenn die Kabine zu schnell wird, und zieht die Keile hoch. Je stärker die Kabine nach unten drückt, desto fester klemmen sie. Was geschieht?',
        zh: '电影里的一幕：**所有**钢缆都断了。但真正的电梯，轿厢底部在导轨旁装有**楔块**。一根细的附加绳能察觉轿厢太快，把楔块往上拉。轿厢往下压得越重，楔块就夹得越紧。会发生什么？',
        en: 'A film scene: **all** the ropes tear. In real lifts, however, **wedges** sit at the bottom of the cabin next to the guide rails. A thin extra rope notices when the cabin gets too fast and pulls the wedges up. The harder the cabin presses down, the tighter they jam. What happens?'
      },
      options: [
        { de: 'Die Kabine stürzt ab, nur etwas langsamer.', zh: '轿厢照样坠落，只是慢一点。', en: 'The cabin crashes, only somewhat more slowly.' },
        { de: 'Sie steht nach weniger als einem halben Meter.', zh: '不到半米就停住。', en: 'It stops after less than half a metre.' },
        { de: 'Das Gegengewicht zieht sie nach oben.', zh: '对重把它拉上去。', en: 'The counterweight pulls it up.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fang', schutz: 'ohne', ab: false, reset: true },
      text: {
        de: 'Ein Test mit einer leeren Kabine: **Durchschneide** alle Seile, einmal mit **ausgebauter** und einmal mit **eingebauter** Fangvorrichtung.',
        zh: '用空轿厢做试验：**剪断**所有钢缆，一次**拆掉**安全钳，一次**装上**。',
        en: 'A test with an empty cabin: **cut** all the ropes, once with the safety gear **removed** and once with it **fitted**.'
      },
      goal: s => s.seen.includes('r:ohne') && s.seen.includes('r:mit'),
      done: {
        de: 'Ohne: 20 m Fall und 71 km/h. Mit: Nach 6 cm freiem Fall ist die Kabine zu schnell, die Keile greifen, und nach insgesamt **25 cm** steht sie. Diese Erfindung zeigte Elisha Otis 1854 in New York, indem er sein eigenes Seil durchschneiden ließ. Erst danach baute man hohe Häuser.',
        zh: '没有时：坠落 20 m，速度 71 km/h。有时：自由下落 6 cm 后速度超限，楔块咬住，总共 **25 cm** 就停住了。1854 年，伊莱沙·奥的斯在纽约当众让人砍断自己平台的缆绳，展示了这项发明。此后人们才敢盖高楼。',
        en: 'Without: 20 m of fall and 71 km/h. With: after 6 cm of free fall the cabin is too fast, the wedges grip, and after **25 cm** in all it stands still. Elisha Otis showed this invention in New York in 1854 by having his own rope cut. Only after that were tall houses built.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gewicht', gegen: 'mit', n: 5 },
      text: {
        de: 'Die Seile sind am großen Rad oben gar nicht befestigt! Sie liegen nur in Rillen, und die **Haftreibung** nimmt sie mit. Setzt das Gegengewicht unten auf, wird das Seil locker und rutscht durch: Der Motor kann die Kabine dann nicht gegen die Decke ziehen.\n\nSicher wird ein Aufzug also durch drei einfache Dinge: mehrere Seile, von denen jedes allein halten würde, Keile, die sich selbst festziehen, und ein Rad, das rechtzeitig durchrutscht.',
        zh: '钢缆其实根本没有固定在上面的大轮子上！它们只是嵌在槽里，靠**静摩擦**被带动。对重落到底时，钢缆松了，就会打滑：电机不可能把轿厢拉得撞上顶板。\n\n所以，电梯的安全靠三件简单的事：多根钢缆，每一根单独都承受得住；会自己越夹越紧的楔块；还有及时打滑的轮子。',
        en: 'The ropes are not fastened to the big wheel at the top at all! They only lie in grooves, and **static friction** takes them along. If the counterweight touches down at the bottom, the rope goes slack and slips: the motor then cannot pull the cabin against the ceiling.\n\nSo a lift becomes safe through three simple things: several ropes, each of which would hold alone, wedges that tighten themselves, and a wheel that slips in time.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Kabine wiegt leer 800 kg und darf 600 kg tragen. Wie schwer sollte das Gegengewicht sein?',
            zh: '一个轿厢空重 800 kg，载重 600 kg。对重应该多重？',
            en: 'A cabin weighs 800 kg empty and may carry 600 kg. How heavy should the counterweight be?'
          },
          options: [{ de: '800 kg', zh: '800 kg', en: '800 kg' }, { de: '1400 kg', zh: '1400 kg', en: '1400 kg' }, { de: '1100 kg', zh: '1100 kg', en: '1100 kg' }],
          answer: 2,
          explain: { de: '800 + 600 : 2 = 1100', zh: '800 + 600 : 2 = 1100', en: '800 + 600 : 2 = 1100' }
        },
        {
          q: {
            de: 'Wann muss der Motor unseres Aufzugs auf der Fahrt **nach unten** am stärksten bremsen?',
            zh: '我们的电梯**下行**时，什么情况下电机要刹得最用力？',
            en: 'When does the motor of our lift have to brake most strongly on the way **down**?'
          },
          options: [
            { de: 'wenn die Kabine voll ist', zh: '轿厢满载时', en: 'when the cabin is full' },
            { de: 'wenn die Kabine leer ist', zh: '轿厢空着时', en: 'when the cabin is empty' },
            { de: 'wenn fünf Personen darin sind', zh: '里面有五个人时', en: 'when five persons are in it' }
          ],
          answer: 0,
          explain: {
            de: 'Dann ist die Kabinenseite um 400 kg schwerer und zieht nach unten.',
            zh: '这时轿厢一侧重 400 kg，会往下拉。',
            en: 'Then the cabin side is 400 kg heavier and pulls down.'
          }
        },
        {
          q: { de: 'Warum halten die Keile auch eine sehr schwere Kabine?', zh: '很重的轿厢，楔块为什么也夹得住？', en: 'Why do the wedges hold even a very heavy cabin?' },
          options: [
            { de: 'Weil sie aus Magneten bestehen.', zh: '因为它们是磁铁做的。', en: 'Because they are made of magnets.' },
            {
              de: 'Weil sie umso fester klemmen, je stärker die Kabine drückt.',
              zh: '因为轿厢压得越重，它们夹得越紧。',
              en: 'Because they jam the tighter, the harder the cabin presses.'
            },
            { de: 'Weil der Motor sie andrückt.', zh: '因为电机压着它们。', en: 'Because the motor presses them on.' }
          ],
          answer: 1,
          explain: { de: 'Sie brauchen keinen Strom und keinen Motor.', zh: '它们不需要电，也不需要电机。', en: 'They need no electricity and no motor.' }
        }
      ]
    }
  ]
});
