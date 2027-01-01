/* M-C39 · Wie viele Autos schafft eine Spur? / 一条车道能过多少辆车？ / How many cars fit through one lane? */
Lab.lesson({
  id: 'M-C39',
  requires: [{ src: 'sims/kolonne3d.js', module: true }],
  sim: () => Sims.kolonne3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zwei', v: 50, locked: ['v'] },
      text: {
        de: 'Auf einer Fahrspur fahren alle Autos **gleich schnell** hintereinander. Jedes ist 5 m lang. Wie viele kommen in einer Stunde an dir vorbei?\n\nDas hängt von der **Lücke** ab. In der Fahrschule lernt man: Halte so viel Abstand, wie du in **zwei Sekunden** fährst. Genau das tun hier alle. Die rote Linie zeigt die Lücke.',
        zh: '在一条车道上，所有汽车以**同样的速度**前后行驶，每辆长 5 m。一小时有多少辆从你面前经过？\n\n这取决于**车距**。驾校教的规则是：保持**两秒钟**所行驶的距离。这里所有人都照做。红线表示车距。',
        en: 'On one lane all cars drive behind each other at the **same speed**. Each is 5 m long. How many pass you in one hour?\n\nThat depends on the **gap**. In driving school you learn: keep as much distance as you drive in **two seconds**. That is exactly what everyone does here. The red line shows the gap.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', v: 100, hide: true, locked: ['v'] },
      text: {
        de: 'Bei 50 km/h kommen etwa 1530 Autos je Stunde vorbei. Nun fahren alle **100 km/h** und halten wieder zwei Sekunden Abstand. Wie viele sind es dann?',
        zh: '50 km/h 时，每小时约有 1530 辆车经过。现在大家都开 **100 km/h**，仍保持两秒车距。这时有多少辆？',
        en: 'At 50 km/h about 1530 cars pass per hour. Now all drive **100 km/h** and again keep a gap of two seconds. How many are there then?'
      },
      options: [
        { de: 'etwa doppelt so viele', zh: '大约两倍', en: 'about twice as many' },
        { de: 'nur wenig mehr, unter 10 %', zh: '只多一点，不到 10%', en: 'only a few more, less than 10%' },
        { de: 'deutlich weniger', zh: '明显更少', en: 'clearly fewer' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', v: 50, reset: true },
      text: {
        de: 'Stelle **100 km/h** und dann **150 km/h** ein. Kommst du über die gelbe Linie?',
        zh: '调到 **100 km/h**，再到 **150 km/h**。你能超过黄线吗？',
        en: 'Set **100 km/h** and then **150 km/h**. Do you get above the yellow line?'
      },
      goal: s => s.seen.includes('z:100') && s.seen.includes('z:150'),
      done: {
        de: '1650 und 1700, kaum mehr als 1530. Mit dem Tempo wächst nämlich auch die Lücke: von 28 m auf 56 m und 83 m.\n\nDie gelbe Grenze ist **1800**: Eine Stunde hat 3600 s, und zwischen zwei Autos vergehen mindestens 2 s. Dazu kommt noch die Zeit, in der das Auto selbst vorbeifährt. Erreichen kann man die Grenze also nie.',
        zh: '1650 和 1700，比 1530 多不了多少。因为速度增大时，车距也在增大：从 28 m 到 56 m，再到 83 m。\n\n黄色的界限是 **1800**：一小时有 3600 s，两辆车之间至少隔 2 s，再加上车身本身经过所需的时间。所以这个界限永远达不到。',
        en: '1650 and 1700, hardly more than 1530. The gap grows with the speed: from 28 m to 56 m and 83 m.\n\nThe yellow limit is **1800**: an hour has 3600 s, and at least 2 s pass between two cars. In addition there is the time in which the car itself passes. So the limit can never be reached.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'anhalt', v: 100, hide: true, locked: ['v'] },
      text: {
        de: 'Jetzt sind alle **übervorsichtig**: Die Lücke ist der ganze Anhalteweg, 1 s Reaktion und Bremsen mit 8 m/s². Bei 30 km/h kommen so etwa 1700 Autos je Stunde durch. Und bei **100 km/h**?',
        zh: '现在大家都**特别小心**：车距等于整个停车距离，即 1 s 反应再以 8 m/s² 刹车。30 km/h 时每小时约通过 1700 辆。那么 **100 km/h** 时呢？',
        en: 'Now everyone is **overcautious**: the gap is the whole stopping distance, 1 s of reaction and braking at 8 m/s². At 30 km/h about 1700 cars per hour get through this way. And at **100 km/h**?'
      },
      options: [{ de: 'mehr', zh: '更多', en: 'more' }, { de: 'genauso viele', zh: '一样多', en: 'just as many' }, { de: 'weniger', zh: '更少', en: 'fewer' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'anhalt', v: 100, reset: true },
      text: { de: 'Suche das Tempo, bei dem die **meisten** Autos durchkommen.', zh: '找出通过车辆**最多**的速度。', en: 'Find the speed at which **most** cars get through.' },
      goal: s => s.seen.includes('a:30'),
      done: {
        de: '**30 km/h**, mit etwa 1700 Autos. Bei 100 km/h sind es nur noch 1230.\n\nDer Bremsweg wächst mit dem Quadrat des Tempos: doppelt so schnell, viermal so lang. Irgendwann frisst die Lücke mehr, als das Tempo bringt. Bei sehr langsamer Fahrt dauert es dagegen ewig, bis ein 5 m langes Auto vorbei ist. Dazwischen liegt das **Maximum**.',
        zh: '**30 km/h**，约 1700 辆。100 km/h 时只剩 1230 辆。\n\n刹车距离随速度的平方增长：速度两倍，距离四倍。到了某个程度，车距占去的比速度带来的还多。而开得很慢时，5 m 长的车要很久才能过去。**最大值**就在两者之间。',
        en: '**30 km/h**, with about 1700 cars. At 100 km/h it is only 1230.\n\nThe braking distance grows with the square of the speed: twice as fast, four times as long. At some point the gap eats up more than the speed brings. When driving very slowly, on the other hand, it takes ages until a car 5 m long has passed. The **maximum** lies in between.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stau', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Ein Stau: Alle Autos stehen dicht hintereinander. Ganz vorn wird die Straße frei. Das erste Auto fährt los, jedes weitere **1,5 s** nach seinem Vordermann. Wohin wandert das **vordere Ende** der stehenden Schlange?',
        zh: '堵车：所有汽车紧挨着停成一列。最前面的路通了。第一辆车起步，后面每辆都比前车晚 **1.5 s** 起步。停着的车队的**前端**往哪里移动？',
        en: 'A jam: all cars stand close behind each other. At the very front the road becomes free. The first car starts, each further one **1.5 s** after the car in front. Which way does the **front end** of the standing queue move?'
      },
      options: [
        { de: 'nach hinten, gegen die Fahrtrichtung', zh: '向后，与行驶方向相反', en: 'backwards, against the direction of travel' },
        { de: 'nach vorn, in Fahrtrichtung', zh: '向前，沿行驶方向', en: 'forwards, in the direction of travel' },
        { de: 'Es bleibt am selben Ort.', zh: '停在原处', en: 'It stays in the same place.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stau', t: 0, reset: true },
      text: {
        de: 'Lass **15 s** und dann **30 s** vergehen. Wie weit ist die rote Linie gewandert?',
        zh: '让时间走到 **15 s**，再到 **30 s**。红线移动了多远？',
        en: 'Let **15 s** and then **30 s** pass. How far has the red line moved?'
      },
      goal: s => s.seen.includes('t:15') && s.seen.includes('t:30'),
      done: {
        de: '75 m und 150 m nach hinten, obwohl **kein einziges Auto** rückwärts fährt. Jedes Auto braucht 7,5 m Platz, und alle 1,5 s löst sich eines: 7,5 m : 1,5 s = 5 m/s, also 18 km/h.\n\nSo eine Störung, die durch die Reihe läuft, ist eine **Welle**. Gemessen hat man auf Autobahnen rund 15 km/h. Darum steckst du manchmal in einem Stau, dessen Ursache schon lange verschwunden ist.',
        zh: '向后移动了 75 m 和 150 m，尽管**没有一辆车**倒着开。每辆车占 7.5 m，每 1.5 s 有一辆开走：7.5 m ÷ 1.5 s = 5 m/s，也就是 18 km/h。\n\n这种沿队伍传播的扰动就是**波**。在高速公路上实测约为 15 km/h。所以有时你堵在路上，而起因早就不在了。',
        en: '75 m and 150 m backwards, although **not a single car** drives in reverse. Each car needs 7.5 m of space, and every 1.5 s one leaves: 7.5 m : 1.5 s = 5 m/s, that is 18 km/h.\n\nSuch a disturbance running through the row is a **wave**. On motorways about 15 km/h has been measured. That is why you are sometimes stuck in a jam whose cause disappeared long ago.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'anhalt', v: 30 },
      text: {
        de: '**So löst man solche Schätzaufgaben im Wettbewerb:** 1. Schreibe deine Annahmen auf: Autolänge, Abstandsregel, alle gleich schnell. 2. Rechne den Platz aus, den **ein** Auto samt Lücke braucht. 3. Strecke in einer Stunde geteilt durch diesen Platz ergibt die Zahl der Autos. 4. Prüfe Grenzfälle: ganz langsam und ganz schnell.\n\n**Gut zu wissen:** Schilder mit wechselndem Tempolimit sollen vor allem Bremswellen verhindern. Mehr Autos je Stunde bringt das Rasen jedenfalls kaum.',
        zh: '**竞赛中这样解估算题：** 1. 写下你的假设：车长、车距规则、速度都相同。2. 算出**一辆**车连同车距占多少长度。3. 一小时行驶的路程除以这个长度，就是车辆数。4. 检验极端情形：非常慢和非常快。\n\n**值得知道：** 可变限速标志主要是为了防止刹车波。总之，开快车几乎不能让每小时通过的车更多。',
        en: '**How to solve such estimation tasks in a competition:** 1. Write down your assumptions: car length, distance rule, all equally fast. 2. Work out the space that **one** car needs including its gap. 3. The distance driven in one hour divided by this space gives the number of cars. 4. Check limiting cases: very slow and very fast.\n\n**Good to know:** signs with variable speed limits are mainly meant to prevent braking waves. In any case, speeding hardly brings more cars per hour.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Alle fahren 20 m/s (72 km/h) und halten zwei Sekunden Abstand, jedes Auto ist 5 m lang. Wie viele kommen in einer Stunde vorbei?',
            zh: '所有车以 20 m/s（72 km/h）行驶，车距两秒，车长 5 m。一小时经过多少辆？',
            en: 'All drive at 20 m/s (72 km/h) and keep a two-second gap, each car is 5 m long. How many pass in one hour?'
          },
          options: [{ de: '1800', zh: '1800', en: '1800' }, { de: '1600', zh: '1600', en: '1600' }, { de: '900', zh: '900', en: '900' }],
          answer: 1,
          explain: {
            de: 'Ein Auto braucht 40 m + 5 m = 45 m. 72 000 m : 45 m = 1600.',
            zh: '一辆车占 40 m + 5 m = 45 m。72 000 m ÷ 45 m = 1600。',
            en: 'One car needs 40 m + 5 m = 45 m. 72,000 m : 45 m = 1600.'
          }
        },
        {
          q: {
            de: 'Statt Autos fahren nur 15 m lange Lastwagen, mit gleichem Tempo und zwei Sekunden Abstand. Wie viele kommen je Stunde vorbei?',
            zh: '不是轿车，而全是 15 m 长的卡车，速度相同，车距仍为两秒。每小时经过的数量怎样？',
            en: 'Instead of cars there are only lorries 15 m long, at the same speed and with two seconds of gap. How many pass per hour?'
          },
          options: [
            { de: 'mehr als bei den Autos', zh: '比轿车多', en: 'more than with the cars' },
            { de: 'gleich viele', zh: '一样多', en: 'the same number' },
            { de: 'weniger als bei den Autos', zh: '比轿车少', en: 'fewer than with the cars' }
          ],
          answer: 2,
          explain: { de: 'Jedes Fahrzeug braucht samt Lücke mehr Platz.', zh: '每辆车连同车距占的长度更大。', en: 'Each vehicle needs more space including its gap.' }
        },
        {
          q: {
            de: 'In einem Stau braucht jedes Auto 8 m, und jedes fährt 2 s nach seinem Vordermann los. Wie schnell wandert das vordere Ende nach hinten?',
            zh: '堵车时每辆车占 8 m，每辆都比前车晚 2 s 起步。前端向后移动多快？',
            en: 'In a jam each car needs 8 m, and each starts 2 s after the one in front. How fast does the front end move backwards?'
          },
          options: [{ de: '4 m/s', zh: '4 m/s', en: '4 m/s' }, { de: '16 m/s', zh: '16 m/s', en: '16 m/s' }, { de: '6 m/s', zh: '6 m/s', en: '6 m/s' }],
          answer: 0,
          explain: { de: '8 m : 2 s = 4 m/s.', zh: '8 m ÷ 2 s = 4 m/s。', en: '8 m : 2 s = 4 m/s.' }
        },
        {
          q: {
            de: 'Alle halten den ganzen Anhalteweg als Lücke. Warum sinkt die Zahl der Autos je Stunde bei hohem Tempo?',
            zh: '大家都以整个停车距离作为车距。为什么速度高时，每小时的车辆数反而减少？',
            en: 'Everyone keeps the whole stopping distance as a gap. Why does the number of cars per hour fall at high speed?'
          },
          options: [
            { de: 'weil die Autos länger werden', zh: '因为汽车变长了', en: 'because the cars get longer' },
            { de: 'weil die Lücke schneller wächst als das Tempo', zh: '因为车距比速度增长得快', en: 'because the gap grows faster than the speed' },
            { de: 'weil die Reaktionszeit länger wird', zh: '因为反应时间变长了', en: 'because the reaction time gets longer' }
          ],
          answer: 1,
          explain: { de: 'Der Bremsweg wächst mit dem Quadrat des Tempos.', zh: '刹车距离随速度的平方增长。', en: 'The braking distance grows with the square of the speed.' }
        }
      ]
    }
  ]
});
