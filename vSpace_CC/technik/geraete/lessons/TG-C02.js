/* TG-C02 · Satellitennavigation: Wo bin ich? / 卫星导航：我在哪里？ / Satellite navigation: where am I? */
Lab.lesson({
  id: 'TG-C02',
  requires: [{ src: 'sims/gps3d.js', module: true }],
  sim: () => Sims.gps3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kugeln', n: 1, reset: true, locked: ['n'] },
      text: {
        de: 'Navigationssatelliten rufen ständig: „Ich bin Nummer 1, ich bin hier, und es ist genau 12 Uhr.“ Dein Handy **hört nur zu** und misst, wie lange das Signal unterwegs war.\n\nDas Signal ist so schnell wie Licht. Laufzeit mal Lichtgeschwindigkeit ergibt den **Abstand**. Kennst du nur einen Abstand, kannst du irgendwo auf einer **Kugel** um den Satelliten sein.',
        zh: '导航卫星不停地喊：“我是 1 号，我在这里，现在正好 12 点。”手机**只是听**，并测出信号走了多久。\n\n信号和光一样快。时间乘光速就是**距离**。只知道一个距离时，你可能在以卫星为中心的一个**球面**上的任何地方。',
        en: 'Navigation satellites call out all the time: "I am number 1, I am here, and it is exactly 12 o\'clock." Your phone **only listens** and measures how long the signal was on its way.\n\nThe signal is as fast as light. Travel time times the speed of light gives the **distance**. If you know only one distance, you can be anywhere on a **sphere** round the satellite.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kugeln', n: 2, hide: true, locked: ['n'] },
      text: {
        de: 'Nun kennst du auch den Abstand zu einem **zweiten** Satelliten. Du bist also auf beiden Kugeln zugleich. Wo kannst du sein?',
        zh: '现在你还知道到**第二颗**卫星的距离，也就是同时在两个球面上。你可能在哪里？',
        en: 'Now you also know the distance to a **second** satellite. So you are on both spheres at once. Where can you be?'
      },
      options: [
        { de: 'an genau einem Punkt', zh: '唯一的一个点', en: 'at exactly one point' },
        { de: 'an einem von zwei Punkten', zh: '两个点中的一个', en: 'at one of two points' },
        { de: 'irgendwo auf einem Kreis', zh: '一个圆上的某处', en: 'somewhere on a circle' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kugeln', n: 1, reset: true },
      text: { de: 'Nimm nacheinander **2**, **3** und **4** Satelliten.', zh: '依次用 **2**、**3**、**4** 颗卫星。', en: 'Take **2**, **3** and **4** satellites one after the other.' },
      goal: s => [2, 3, 4].every(n => s.seen.includes('n:' + n)),
      done: {
        de: 'Zwei Kugeln schneiden sich in einem **Kreis**, drei in **zwei Punkten**. Einer davon liegt draußen im Weltraum und scheidet aus. Drei Abstände würden also reichen, wenn sie genau stimmen.',
        zh: '两个球面相交成一个**圆**，三个相交于**两个点**。其中一个在太空里，可以排除。所以只要距离准确，三个就够了。',
        en: 'Two spheres cut each other in a **circle**, three in **two points**. One of them lies out in space and is ruled out. So three distances would be enough if they are exactly right.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'uhr', korr: 0, hide: true, locked: ['korr'] },
      text: {
        de: 'Licht legt in einer Sekunde rund **300 000 km** zurück. Die Uhr im Handy geht nur **eine Millionstelsekunde** falsch. Wie groß wird der Fehler beim Abstand?',
        zh: '光一秒钟走约 **30 万千米**。手机的钟只差**百万分之一秒**。距离的误差有多大？',
        en: 'Light travels about **300,000 km** in one second. The clock in the phone is wrong by only **a millionth of a second**. How large is the error in the distance?'
      },
      options: [
        { de: 'etwa 0,3 mm', zh: '大约 0.3 mm', en: 'about 0.3 mm' },
        { de: 'etwa 300 m', zh: '大约 300 m', en: 'about 300 m' },
        { de: 'etwa 300 km', zh: '大约 300 km', en: 'about 300 km' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'uhr', korr: 0, reset: true },
      text: {
        de: 'Hier geht die Handyuhr vor. Alle drei Abstände sind deshalb um **gleich viel** zu groß. Stelle die Uhr zurück, bis sich die Kreise in **einem Punkt** treffen.',
        zh: '这里手机的钟走快了，所以三个距离都多出**同样多**。把钟往回调，直到三个圆交于**一点**。',
        en: 'Here the phone clock is fast. That is why all three distances are too long by the **same amount**. Set the clock back until the circles meet in **one point**.'
      },
      goal: s => s.seen.includes('k:7'),
      done: {
        de: 'Bei **7 µs** passt es. Das Handy findet also nicht nur seinen Ort, sondern auch die genaue Zeit! Auf der flachen Karte reichen dafür drei Satelliten, im Raum braucht es einen **vierten**.',
        zh: '**7 µs** 时正好。手机不仅找到了位置，还得到了准确的时间！在平面地图上，三颗卫星就够；在空间里，还需要**第四颗**。',
        en: 'At **7 µs** it fits. So the phone finds not only its place but also the exact time! On the flat map three satellites are enough for this, in space it takes a **fourth**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kugeln', n: 4 },
      text: {
        de: 'Unbekannt sind vier Zahlen: drei für den Ort und eine für den Uhrfehler. Darum braucht das Handy mindestens **vier** Satelliten. Meist hört es über zwanzig zugleich, aus mehreren Systemen: GPS (USA), Galileo (Europa), BeiDou (China) und GLONASS (Russland).\n\nIn den Satelliten selbst ticken **Atomuhren**.',
        zh: '未知的有四个数：三个表示位置，一个表示钟的误差。所以手机至少需要**四颗**卫星。它往往同时收到二十多颗，来自好几个系统：GPS（美国）、伽利略（欧洲）、北斗（中国）和格洛纳斯（俄罗斯）。\n\n卫星上用的是**原子钟**。',
        en: 'Four numbers are unknown: three for the place and one for the clock error. That is why the phone needs at least **four** satellites. Usually it hears more than twenty at once, from several systems: GPS (USA), Galileo (Europe), BeiDou (China) and GLONASS (Russia).\n\nIn the satellites themselves **atomic clocks** tick.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Signal war 0,07 s unterwegs. Wie weit ist der Satellit ungefähr weg?',
            zh: '信号走了 0.07 s。卫星大约有多远？',
            en: 'A signal was on its way for 0.07 s. About how far away is the satellite?'
          },
          options: [{ de: '210 km', zh: '210 km', en: '210 km' }, { de: '2100 km', zh: '2100 km', en: '2100 km' }, { de: '21 000 km', zh: '21 000 km', en: '21,000 km' }],
          answer: 2,
          explain: { de: '300 000 km/s · 0,07 s = 21 000 km', zh: '300 000 km/s · 0.07 s = 21 000 km', en: '300,000 km/s · 0.07 s = 21,000 km' }
        },
        {
          q: { de: 'Kann ein Navigationssatellit wissen, wo dein Handy ist?', zh: '导航卫星能知道你的手机在哪里吗？', en: 'Can a navigation satellite know where your phone is?' },
          options: [
            { de: 'Nein, das Handy empfängt nur und rechnet selbst.', zh: '不能，手机只接收信号，自己计算。', en: 'No, the phone only receives and calculates itself.' },
            { de: 'Ja, das Handy funkt zurück.', zh: '能，手机会发回信号。', en: 'Yes, the phone sends a signal back.' },
            { de: 'Ja, er sieht es mit einer Kamera.', zh: '能，它用摄像头看。', en: 'Yes, it sees it with a camera.' }
          ],
          answer: 0,
          explain: { de: 'Erst Apps können den Ort über das Internet weitergeben.', zh: '只有应用程序才会通过网络把位置传出去。', en: 'Only apps can pass the place on over the internet.' }
        },
        {
          q: {
            de: 'Warum springt der Ort zwischen Hochhäusern manchmal hin und her?',
            zh: '为什么在高楼之间，定位有时会跳来跳去？',
            en: 'Why does the position sometimes jump about between tall buildings?'
          },
          options: [
            { de: 'Weil die Häuser magnetisch sind.', zh: '因为楼房有磁性。', en: 'Because the buildings are magnetic.' },
            {
              de: 'Weil Signale an Wänden zurückgeworfen werden und länger unterwegs sind.',
              zh: '因为信号被墙反射，走的路更长。',
              en: 'Because signals are reflected from walls and take longer.'
            },
            { de: 'Weil die Satelliten dort langsamer fliegen.', zh: '因为卫星在那里飞得慢。', en: 'Because the satellites fly more slowly there.' }
          ],
          answer: 1,
          explain: { de: 'Ein Umweg von 30 m macht den Abstand 30 m zu groß.', zh: '绕路 30 m，距离就多算 30 m。', en: 'A detour of 30 m makes the distance 30 m too long.' }
        }
      ]
    }
  ]
});
