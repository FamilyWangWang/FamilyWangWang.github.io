/* M-C01 · Geschwindigkeit / 速度 / Speed and velocity */
Lab.lesson({
  id: 'M-C01',
  requires: ['sims/track.js', { src: 'sims/track3d.js', module: true }],
  sim: () => Sims.track3d({ mode: 'const', level: 1, s: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'const', level: 1, s: 20, records: [], locked: ['mode', 'level', 's', 'start', 'record'] },
      text: {
        de: 'Wie schnell ist etwas? Um das zu messen, braucht man einen **Weg** und eine **Zeit**.\n\nAuf der Fahrbahn steht ein Wagen mit einem kleinen Motor. Er fährt immer gleich schnell. Über der Bahn stehen zwei [[lichtschranke]]n. Auf dem Wagen sitzt eine schwarze Fahne: Wenn sie Lichtschranke 1 unterbricht, startet der Zeitmesser; an Lichtschranke 2 stoppt er. Die Lichtschranken stehen im Abstand **s** voneinander.',
        zh: '一个物体运动得有多快？要测量它，需要知道**路程**和**时间**。\n\n轨道上有一辆装有小电机的小车，它始终以相同的快慢运动。轨道上方有两个[[lichtschranke]]。小车上装着一块黑色挡光片：挡光片挡住光电门 1 时，计时器开始计时；到光电门 2 时停止计时。两个光电门之间的距离是 **s**。',
        en: 'How fast is something moving? To measure it you need a **distance** and a **time**.\n\nA cart with a small motor stands on the track. It always moves equally fast. Two [[lichtschranke]]s stand over the track. A black flag sits on the cart: when it interrupts gate 1, the timer starts; at gate 2 it stops. The gates are a distance **s** apart.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'level', 's'] },
      text: {
        de: 'Starte den Wagen (Knopf „Start“ oder Klick auf den Wagen im 3D-Bild). Lies am Zeitmesser die Zeit t für s = 20 cm ab und trage sie ein.',
        zh: '让小车开动（按“开始”按钮，或者在 3D 画面里点击小车）。从计时器上读出 s = 20 cm 所用的时间 t，并记录下来。',
        en: 'Start the cart ("Start" button or click the cart in the 3D view). Read the time t for s = 20 cm on the timer and record it.'
      },
      goal: s => s.records.some(r => r.mode === 'const' && r.level === 1 && r.s === 20),
      done: {
        de: 'Für 20 cm braucht der Wagen **1,000 s**.',
        zh: '小车走 20 cm 用了 **1.000 s**。',
        en: 'The cart needs **1.000 s** for 20 cm.'
      }
    },
    {
      type: 'predict',
      sim: { s: 40, locked: ['mode', 'level', 's', 'start', 'record'] },
      text: {
        de: 'Jetzt steht Lichtschranke 2 doppelt so weit weg: s = 40 cm. Welche Zeit erwartest du?',
        zh: '现在光电门 2 放到两倍远的地方：s = 40 cm。你预计时间是多少？',
        en: 'Now gate 2 stands twice as far away: s = 40 cm. What time do you expect?'
      },
      options: [
        { de: '2,000 s – doppelt so lang', zh: '2.000 s——两倍长', en: '2.000 s – twice as long' },
        { de: '1,000 s – genauso lang', zh: '1.000 s——一样长', en: '1.000 s – just as long' },
        { de: '4,000 s – viermal so lang', zh: '4.000 s——四倍长', en: '4.000 s – four times as long' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'level'] },
      text: {
        de: 'Miss für **s = 40 cm, 60 cm und 80 cm** und trage alle Werte ein. Lichtschranke 2 kannst du mit dem Regler oder im 3D-Bild verschieben. Schau dir die Zeile **v = s / t** und das Diagramm an.',
        zh: '分别测量 **s = 40 cm、60 cm 和 80 cm**，把数据都记录下来。光电门 2 可以用滑块移动，也可以在 3D 画面里拖动。看看表格中 **v = s / t** 这一行和图像。',
        en: 'Measure for **s = 40 cm, 60 cm and 80 cm** and record all values. You can move gate 2 with the slider or in the 3D view. Look at the row **v = s / t** and at the graph.'
      },
      goal: s => [40, 60, 80].every(d => s.records.some(r => r.mode === 'const' && r.level === 1 && r.s === d)),
      done: {
        de: 'Doppelter Weg – doppelte Zeit, dreifacher Weg – dreifache Zeit. Weg und Zeit sind **proportional**, und der Quotient s / t ist immer **20 cm/s**. Im Diagramm liegen die Punkte auf einer Geraden durch den Ursprung.\n\nEine Bewegung, bei der in gleichen Zeiten gleiche Wege zurückgelegt werden, heißt [[gleichfoermige_bewegung]].',
        zh: '路程加倍，时间也加倍；路程变成三倍，时间也变成三倍。路程和时间**成正比**，商 s / t 始终是 **20 cm/s**。图像中的点在一条过原点的直线上。\n\n在相等的时间内通过相等的路程，这样的运动叫做[[gleichfoermige_bewegung]]。',
        en: 'Double the distance – double the time; triple the distance – triple the time. Distance and time are **proportional**, and the quotient s / t is always **20 cm/s**. In the graph the points lie on a straight line through the origin.\n\nA motion that covers equal distances in equal times is called [[gleichfoermige_bewegung]].'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'level'] },
      text: {
        de: 'Der Quotient aus Weg und Zeit ist die [[geschwindigkeit]]:\n\n<span class="formula">v = s / t</span>\n\nEinheiten: m/s (Meter pro Sekunde), cm/s oder km/h. Der Wagen fährt mit v = 20 cm/s = 0,2 m/s.\n\nIm **Weg-Zeit-Diagramm** (s-t-Diagramm) ist eine gleichförmige Bewegung eine Gerade durch den Ursprung. Je **steiler** die Gerade, desto größer die Geschwindigkeit.',
        zh: '路程与时间之比就是[[geschwindigkeit]]：\n\n<span class="formula">v = s / t</span>\n\n单位：m/s（米每秒）、cm/s 或 km/h。这辆小车的速度是 v = 20 cm/s = 0.2 m/s。\n\n在**路程–时间图像**（s–t 图像）中，匀速直线运动是一条过原点的直线。直线越**陡**，速度越大。',
        en: 'The quotient of distance and time is the [[geschwindigkeit]]:\n\n<span class="formula">v = s / t</span>\n\nUnits: m/s (metres per second), cm/s or km/h. The cart moves at v = 20 cm/s = 0.2 m/s.\n\nIn the **distance–time graph** (s–t graph) a uniform motion is a straight line through the origin. The **steeper** the line, the higher the speed.'
      }
    },
    {
      type: 'predict',
      sim: { level: 2, s: 40, locked: ['mode', 'level', 's', 'start', 'record'] },
      text: {
        de: 'Der Motor wird auf **Stufe 2** gestellt, der Wagen fährt schneller. Wie sieht seine Gerade im s-t-Diagramm aus?',
        zh: '把电机调到**第 2 挡**，小车跑得更快了。它在 s–t 图像中的直线会是什么样？',
        en: 'The motor is set to **level 2**, the cart moves faster. What does its line in the s–t graph look like?'
      },
      options: [
        { de: 'Steiler als bei Stufe 1', zh: '比第 1 挡的直线更陡', en: 'Steeper than for level 1' },
        { de: 'Flacher als bei Stufe 1', zh: '比第 1 挡的直线更平', en: 'Flatter than for level 1' },
        { de: 'Genauso steil, nur länger', zh: '一样陡，只是更长', en: 'Just as steep, only longer' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'level'] },
      text: {
        de: 'Miss mit Stufe 2 bei **zwei verschiedenen Abständen** und trage beide ein. Berechne die Geschwindigkeit.',
        zh: '用第 2 挡在**两个不同的距离**上测量，把两次的数据都记录下来，并算出速度。',
        en: 'Measure with level 2 at **two different distances** and record both. Work out the speed.'
      },
      goal: s => new Set(s.records.filter(r => r.mode === 'const' && r.level === 2).map(r => r.s)).size >= 2,
      done: {
        de: 'Bei Stufe 2 ist v = s / t ≈ **35 cm/s**, zum Beispiel 40 cm / 1,143 s. Die Gerade ist steiler: In der gleichen Zeit legt der Wagen einen längeren Weg zurück.',
        zh: '第 2 挡时 v = s / t ≈ **35 cm/s**，例如 40 cm ÷ 1.143 s。直线更陡：在相同的时间内，小车通过的路程更长。',
        en: 'At level 2, v = s / t ≈ **35 cm/s**, for example 40 cm / 1.143 s. The line is steeper: in the same time the cart covers a longer distance.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Umrechnen**: 1 m/s bedeutet 3600 m in einer Stunde, also 3,6 km/h.\n\n<span class="formula">1 m/s = 3,6 km/h</span>\n\n<table><tr><th>Beispiel</th><th>km/h</th><th>m/s</th></tr><tr><td>Fußgänger</td><td>5</td><td>1,4</td></tr><tr><td>Radfahrer</td><td>18</td><td>5</td></tr><tr><td>Auto in der Stadt</td><td>50</td><td>14</td></tr><tr><td>Schall in Luft</td><td>1224</td><td>340</td></tr></table>\n\nDer Motorwagen mit 20 cm/s = 0,2 m/s fährt also nur 0,72 km/h.',
        zh: '**单位换算**：1 m/s 表示一小时走 3600 m，也就是 3.6 km/h。\n\n<span class="formula">1 m/s = 3.6 km/h</span>\n\n<table><tr><th>例子</th><th>km/h</th><th>m/s</th></tr><tr><td>步行的人</td><td>5</td><td>1.4</td></tr><tr><td>骑自行车的人</td><td>18</td><td>5</td></tr><tr><td>市区里的汽车</td><td>50</td><td>14</td></tr><tr><td>空气中的声音</td><td>1224</td><td>340</td></tr></table>\n\n所以速度为 20 cm/s = 0.2 m/s 的电动小车只有 0.72 km/h。',
        en: '**Converting**: 1 m/s means 3600 m in one hour, i.e. 3.6 km/h.\n\n<span class="formula">1 m/s = 3.6 km/h</span>\n\n<table><tr><th>Example</th><th>km/h</th><th>m/s</th></tr><tr><td>Pedestrian</td><td>5</td><td>1.4</td></tr><tr><td>Cyclist</td><td>18</td><td>5</td></tr><tr><td>Car in town</td><td>50</td><td>14</td></tr><tr><td>Sound in air</td><td>1224</td><td>340</td></tr></table>\n\nSo the motor cart at 20 cm/s = 0.2 m/s moves at only 0.72 km/h.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[geschwindigkeit]] = Weg durch Zeit: **v = s / t**.</li><li>Bei einer [[gleichfoermige_bewegung|gleichförmigen Bewegung]] sind s und t proportional; v bleibt gleich.</li><li>Im s-t-Diagramm ergibt sich eine Gerade durch den Ursprung; steiler heißt schneller.</li><li>1 m/s = 3,6 km/h.</li></ul>\n\nMeist ist eine Bewegung nicht gleichförmig – ein Auto fährt an, bremst, fährt wieder. Dann ist s / t nur die **Durchschnittsgeschwindigkeit**. Mehr dazu in der nächsten Lektion.',
        zh: '**小结**\n\n<ul><li>[[geschwindigkeit]]等于路程除以时间：**v = s / t**。</li><li>做[[gleichfoermige_bewegung]]时，s 与 t 成正比，v 保持不变。</li><li>在 s–t 图像中，它是一条过原点的直线；越陡表示越快。</li><li>1 m/s = 3.6 km/h。</li></ul>\n\n大多数运动并不是匀速的——汽车会起步、刹车、再开动。这时 s / t 只是**平均速度**。下一课再详细讲。',
        en: '**Summary**\n\n<ul><li>[[geschwindigkeit]] = distance divided by time: **v = s / t**.</li><li>In a [[gleichfoermige_bewegung]], s and t are proportional; v stays the same.</li><li>In the s–t graph it is a straight line through the origin; steeper means faster.</li><li>1 m/s = 3.6 km/h.</li></ul>\n\nMost motions are not uniform – a car starts, brakes, moves off again. Then s / t is only the **average speed**. More about this in the next lesson.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Radfahrer fährt 6 km in 20 Minuten. Wie groß ist seine Durchschnittsgeschwindigkeit?', zh: '一个骑自行车的人 20 分钟骑了 6 km。他的平均速度是多少？', en: 'A cyclist rides 6 km in 20 minutes. What is the average speed?' },
          options: [{ de: '18 km/h', zh: '18 km/h', en: '18 km/h' }, { de: '3 km/h', zh: '3 km/h', en: '3 km/h' }, { de: '120 km/h', zh: '120 km/h', en: '120 km/h' }],
          answer: 0,
          explain: { de: '20 min = ⅓ h. v = s / t = 6 km : ⅓ h = 18 km/h.', zh: '20 min = ⅓ h。v = s / t = 6 km ÷ ⅓ h = 18 km/h。', en: '20 min = ⅓ h. v = s / t = 6 km ÷ ⅓ h = 18 km/h.' }
        },
        {
          q: { de: 'Ein Zug fährt mit 30 m/s. Wie viel ist das in km/h?', zh: '一列火车的速度是 30 m/s，合多少 km/h？', en: 'A train travels at 30 m/s. How much is that in km/h?' },
          options: [{ de: '108 km/h', zh: '108 km/h', en: '108 km/h' }, { de: '8,3 km/h', zh: '8.3 km/h', en: '8.3 km/h' }, { de: '30 km/h', zh: '30 km/h', en: '30 km/h' }],
          answer: 0,
          explain: { de: '1 m/s = 3,6 km/h (3600 s pro Stunde, 1000 m pro km). 30 · 3,6 km/h = 108 km/h.', zh: '1 m/s = 3.6 km/h（每小时 3600 s，每千米 1000 m）。30 × 3.6 km/h = 108 km/h。', en: '1 m/s = 3.6 km/h (3600 s per hour, 1000 m per km). 30 × 3.6 km/h = 108 km/h.' }
        },
        {
          q: { de: 'Zwei Geraden im s-t-Diagramm: A ist steiler als B. Was bedeutet das?', zh: 's–t 图像中有两条直线：A 比 B 陡。这说明什么？', en: 'Two lines in an s–t graph: A is steeper than B. What does that mean?' },
          options: [{ de: 'A ist schneller als B.', zh: 'A 比 B 快。', en: 'A is faster than B.' }, { de: 'A ist langsamer als B.', zh: 'A 比 B 慢。', en: 'A is slower than B.' }, { de: 'A ist weiter weg als B.', zh: 'A 比 B 离得远。', en: 'A is further away than B.' }],
          answer: 0,
          explain: { de: 'Die Steigung im s-t-Diagramm ist die Geschwindigkeit: Eine steilere Gerade bedeutet mehr Weg in derselben Zeit.', zh: 's-t 图中直线的斜率就是速度：直线越陡，表示相同时间内走过的路程越多。', en: 'The slope in an s-t diagram is the speed: a steeper line means more distance in the same time.' }
        },
        {
          q: { de: 'Nach einem Blitz hört man den Donner 3 s später. Schall legt 340 m in einer Sekunde zurück. Wie weit ist das Gewitter entfernt?', zh: '看到闪电 3 s 后听到雷声。声音每秒传播 340 m。雷雨离这里有多远？', en: 'You hear the thunder 3 s after the lightning. Sound travels 340 m in one second. How far away is the storm?' },
          options: [{ de: 'etwa 1 km', zh: '约 1 km', en: 'about 1 km' }, { de: 'etwa 113 m', zh: '约 113 m', en: 'about 113 m' }, { de: 'etwa 340 m', zh: '约 340 m', en: 'about 340 m' }],
          answer: 0,
          explain: { de: 'Das Licht kommt praktisch sofort an. Der Schall braucht 3 s: s = v · t = 340 m/s · 3 s = 1020 m ≈ 1 km.', zh: '光几乎是瞬间到达的。声音用了 3 s：s = v · t = 340 m/s × 3 s = 1020 m ≈ 1 km。', en: 'The light arrives practically at once. The sound takes 3 s: s = v · t = 340 m/s × 3 s = 1020 m ≈ 1 km.' }
        }
      ]
    }
  ]
});
