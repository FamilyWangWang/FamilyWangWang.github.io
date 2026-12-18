/* S-B03 · Wissen: Schallausbreitung und Schallgeschwindigkeit / 声的传播与声速 / How sound travels and its speed */
Lab.deep({
  id: 'S-B03',
  lead: {
    de: '[[schall]] wandert nur durch einen Stoff, zum Beispiel Luft, Wasser oder Stahl – im Vakuum kommt er nicht voran. Er ist dabei nicht unendlich schnell: In Luft von 20 °C legt er etwa 343 m in jeder Sekunde zurück, in warmer Luft etwas mehr, in Wasser und Festkörpern viel mehr.',
    zh: '[[schall]]只能在物质中传播，例如空气、水或钢——在真空中它走不出去。它的速度也不是无限大：在 20 °C 的空气中，声音每秒大约传播 343 m；空气越热，稍快一点；在水和固体中则快得多。',
    en: '[[schall]] only travels through a substance, for example air, water or steel – in a vacuum it gets nowhere. And it is not infinitely fast: in air at 20 °C it covers about 343 m every second, a little more in warm air, and much more in water and solids.'
  },
  seen: {
    de: `Ein kurzer Knall startete an Mikrofon 1 eine elektronische Uhr und stoppte sie an Mikrofon 2. Die Uhr zeigte die [[laufzeit]] Δt auf 0,01 ms genau. Bei 20 °C hast du diese Werte gemessen:

<table><tr><th>Abstand d</th><th>Δt</th><th>v = d / Δt</th></tr><tr><td>1 m</td><td>2,91 ms</td><td>344 m/s</td></tr><tr><td>2 m</td><td>5,82 ms</td><td>344 m/s</td></tr><tr><td>3 m</td><td>8,73 ms</td><td>344 m/s</td></tr></table>

Doppelter Weg – doppelte Zeit, dreifacher Weg – dreifache Zeit. Der Schall bewegt sich also **gleichförmig**, mit gleichbleibender Geschwindigkeit. Der genaue Wert bei 20 °C ist 343,5 m/s. Die Tabelle rechnet aber v = d / Δt mit der gerundeten Zeit, zum Beispiel 2 m / 5,82 ms ≈ 343,6 m/s, und zeigt nur ganze m/s an. Daraus werden 344 m/s. (Schon 343,5 würde auf 344 aufgerundet.)

Dann hast du bei d = 2 m die Temperatur verändert:

<table><tr><th>Temperatur</th><th>Δt</th><th>v</th></tr><tr><td>0 °C</td><td>6,03 ms</td><td>332 m/s</td></tr><tr><td>20 °C</td><td>5,82 ms</td><td>344 m/s</td></tr><tr><td>40 °C</td><td>5,63 ms</td><td>355 m/s</td></tr></table>

Je wärmer die Luft, desto kürzer die Laufzeit. Von 0 °C bis 40 °C wächst die angezeigte Geschwindigkeit von 332 auf 355 m/s, also um 23 m/s. Die genauen Werte (331,5 und 355,5 m/s) unterscheiden sich um 24 m/s, das sind 0,6 m/s pro Grad Celsius; die 23 entstehen durch die Rundung.`,
    zh: `一声短促的声响使话筒 1 处的电子计时器开始计时，到达话筒 2 时计时器停止。计时器给出[[laufzeit]] Δt，精确到 0.01 ms。在 20 °C 时你测到了下面的数据：

<table><tr><th>距离 d</th><th>Δt</th><th>v = d / Δt</th></tr><tr><td>1 m</td><td>2.91 ms</td><td>344 m/s</td></tr><tr><td>2 m</td><td>5.82 ms</td><td>344 m/s</td></tr><tr><td>3 m</td><td>8.73 ms</td><td>344 m/s</td></tr></table>

路程加倍，时间加倍；路程变成三倍，时间也变成三倍。所以声音做的是**匀速**运动，速度保持不变。20 °C 时的准确值是 343.5 m/s。但表中是用四舍五入后的时间计算 v = d / Δt，例如 2 m / 5.82 ms ≈ 343.6 m/s，并且只显示整数 m/s，所以显示为 344 m/s。（343.5 本身也会进位成 344。）

然后你在 d = 2 m 时改变了温度：

<table><tr><th>温度</th><th>Δt</th><th>v</th></tr><tr><td>0 °C</td><td>6.03 ms</td><td>332 m/s</td></tr><tr><td>20 °C</td><td>5.82 ms</td><td>344 m/s</td></tr><tr><td>40 °C</td><td>5.63 ms</td><td>355 m/s</td></tr></table>

空气越热，传播时间越短。从 0 °C 到 40 °C，显示的声速从 332 增加到 355 m/s，即增加 23 m/s。准确值（331.5 和 355.5 m/s）相差 24 m/s，也就是每升高 1 °C 增加 0.6 m/s；23 是四舍五入造成的。`,
    en: `A short bang started an electronic timer at microphone 1 and stopped it at microphone 2. The timer showed the [[laufzeit]] Δt to 0.01 ms. At 20 °C you measured these values:

<table><tr><th>distance d</th><th>Δt</th><th>v = d / Δt</th></tr><tr><td>1 m</td><td>2.91 ms</td><td>344 m/s</td></tr><tr><td>2 m</td><td>5.82 ms</td><td>344 m/s</td></tr><tr><td>3 m</td><td>8.73 ms</td><td>344 m/s</td></tr></table>

Twice the path – twice the time, three times the path – three times the time. So sound moves at a **constant speed**. The exact value at 20 °C is 343.5 m/s. But the table calculates v = d / Δt with the rounded time, for example 2 m / 5.82 ms ≈ 343.6 m/s, and shows only whole m/s. That gives 344 m/s. (Even 343.5 would be rounded up to 344.)

Then you changed the temperature at d = 2 m:

<table><tr><th>temperature</th><th>Δt</th><th>v</th></tr><tr><td>0 °C</td><td>6.03 ms</td><td>332 m/s</td></tr><tr><td>20 °C</td><td>5.82 ms</td><td>344 m/s</td></tr><tr><td>40 °C</td><td>5.63 ms</td><td>355 m/s</td></tr></table>

The warmer the air, the shorter the travel time. From 0 °C to 40 °C the displayed speed grows from 332 to 355 m/s, that is by 23 m/s. The exact values (331.5 and 355.5 m/s) differ by 24 m/s, which is 0.6 m/s per degree Celsius; the 23 comes from rounding.`
  },
  why: {
    de: `Schall ist eine Störung, die von Teilchen zu Teilchen weitergegeben wird. Die Quelle stößt die nächsten Luftteilchen an, die stoßen ihre Nachbarn an, und so läuft der Stoß durch die Luft. Die Teilchen selbst wandern dabei nicht mit, sie wackeln nur kurz hin und her. Wie bei Dominosteinen reist die Störung, nicht das Material.

Ohne Teilchen gibt es nichts zum Anstoßen. Darum ist eine Glocke unter einer Glasglocke nicht mehr zu hören, wenn man die Luft abpumpt, und darum gibt es im luftleeren Weltraum keinen Schall.

Warum ist warme Luft schneller? Die Teilchen bewegen sich dort schneller. Sie geben den Stoß früher an die Nachbarn weiter, und die Störung kommt schneller voran.

In Wasser und Festkörpern sitzen die Teilchen viel dichter und sind fester miteinander verbunden. Ein Stoß wird dort sehr schnell weitergereicht. Deshalb ist Schall in Wasser etwa 4-mal so schnell wie in Luft und in Stahl etwa 15-mal so schnell.`,
    zh: `声音是一种由粒子传给粒子的扰动。声源推动离它最近的空气粒子，这些粒子再推动相邻的粒子，这个推力就这样穿过空气。粒子本身并不跟着跑，只是在原位置附近来回抖动一下。就像一排竖起的多米诺骨牌：传出去的是扰动，而不是材料。

没有粒子，就没有东西可以推。所以抽走空气后，玻璃罩里的电铃就听不到了；也所以在没有空气的太空中没有声音。

为什么热空气里声音更快？因为那里的粒子运动得更快，它们更早把推力传给邻居，扰动也就走得更快。

在水和固体中，粒子排得紧密得多，彼此联系也更牢固，推力传递得非常快。所以声音在水中的速度大约是空气中的 4 倍，在钢中大约是 15 倍。`,
    en: `Sound is a disturbance passed on from particle to particle. The source pushes the nearest air particles, they push their neighbours, and so the push runs through the air. The particles themselves do not travel along, they only jiggle back and forth a little. As with a row of standing dominoes, the disturbance travels, not the material.

Without particles there is nothing to push. That is why a bell under a glass dome can no longer be heard once the air is pumped out, and why there is no sound in the airless vacuum of space.

Why is warm air faster? The particles there move faster. They pass the push on to their neighbours sooner, and the disturbance gets along faster.

In water and solids the particles sit much closer together and are more firmly linked. A push is passed on very quickly there. So sound in water is about 4 times as fast as in air, and in steel about 15 times.`
  },
  formula: {
    intro: {
      de: 'Bei gleichförmiger Bewegung ist die Geschwindigkeit der Weg geteilt durch die Zeit. Das haben deine Messungen bestätigt: Für jeden Abstand kam dasselbe v heraus.',
      zh: '匀速运动的速度等于路程除以时间。你的测量证实了这一点：每个距离算出的 v 都一样。',
      en: 'For a constant speed, the speed is the path divided by the time. Your measurements confirmed this: every distance gave the same v.'
    },
    eq: 'v = s / t',
    read: {
      de: 'Geschwindigkeit gleich Weg durch Zeit. Umgestellt: s = v · t und t = s / v.',
      zh: '速度等于路程除以时间。变形后：s = v · t，t = s / v。',
      en: 'speed equals path over time. Rearranged: s = v · t and t = s / v.'
    },
    symbols: [
      ['v', { de: 'Schallgeschwindigkeit in m/s', zh: '声速，单位 m/s', en: 'speed of sound in m/s' }],
      ['s', { de: 'Weg des Schalls in m (im Versuch der Abstand d der Mikrofone)', zh: '声音传播的路程，单位 m（实验中是两个话筒的距离 d）', en: 'path of the sound in m (in the experiment the distance d between the microphones)' }],
      ['t', { de: 'Zeit in s (im Versuch die Laufzeit Δt)', zh: '时间，单位 s（实验中是传播时间 Δt）', en: 'time in s (in the experiment the travel time Δt)' }]
    ],
    example: {
      de: `**Aus deiner Messung:** d = 2 m, Δt = 5,82 ms = 0,00582 s. Dann ist v = 2 m / 0,00582 s ≈ **344 m/s**.

**Gewitter:** 9 s zwischen Blitz und Donner. s = v · t = 343 m/s · 9 s ≈ 3087 m, also etwa **3 km**. Als Faustregel: Sekunden durch 3 ergibt Kilometer. Der Blitz selbst zählt nicht mit, denn sein Licht ist praktisch sofort da.

**Laufzeit berechnen:** Für 68,7 m bei 20 °C gilt t = s / v = 68,7 m / 343,5 m/s = **0,2 s**.

Wichtig: Am Zeitmesser steht Δt in Millisekunden. Vor dem Einsetzen in Sekunden umrechnen (1 ms = 0,001 s).`,
      zh: `**用你的测量数据：** d = 2 m，Δt = 5.82 ms = 0.00582 s。于是 v = 2 m / 0.00582 s ≈ **344 m/s**。

**雷雨：** 闪电和雷声之间隔了 9 s。s = v · t = 343 m/s · 9 s ≈ 3087 m，也就是大约 **3 km**。经验法则：秒数除以 3 就是千米数。闪电本身不用算时间，因为它的光几乎立刻就到。

**计算传播时间：** 20 °C 时传播 68.7 m：t = s / v = 68.7 m / 343.5 m/s = **0.2 s**。

注意：计时器上的 Δt 以毫秒为单位。代入公式之前要先换算成秒（1 ms = 0.001 s）。`,
      en: `**From your measurement:** d = 2 m, Δt = 5.82 ms = 0.00582 s. Then v = 2 m / 0.00582 s ≈ **344 m/s**.

**Thunderstorm:** 9 s between lightning and thunder. s = v · t = 343 m/s · 9 s ≈ 3087 m, so about **3 km**. Rule of thumb: seconds divided by 3 gives kilometres. The lightning itself does not count, because its light is there practically at once.

**Calculating a travel time:** for 68.7 m at 20 °C, t = s / v = 68.7 m / 343.5 m/s = **0.2 s**.

Important: the timer shows Δt in milliseconds. Convert to seconds before you put it in (1 ms = 0.001 s).`
    },
    deeper: {
      de: 'Für Luft gilt als gute Näherung bei üblichen Temperaturen: v ≈ 331,5 m/s + 0,6 m/s pro °C · ϑ (ϑ = Lufttemperatur in °C). Bei 20 °C: 331,5 + 0,6 · 20 = 343,5 m/s; bei 40 °C: 331,5 + 24 = 355,5 m/s. Das Modell des Versuchs rechnet genau so.',
      zh: '对空气，在通常的温度范围内，一个很好的近似是：v ≈ 331.5 m/s + 0.6 m/s 每 °C · ϑ（ϑ 为空气温度，单位 °C）。20 °C 时：331.5 + 0.6 · 20 = 343.5 m/s；40 °C 时：331.5 + 24 = 355.5 m/s。实验的模型正是这样计算的。',
      en: 'For air a good approximation at ordinary temperatures is: v ≈ 331.5 m/s + 0.6 m/s per °C · ϑ (ϑ = air temperature in °C). At 20 °C: 331.5 + 0.6 · 20 = 343.5 m/s; at 40 °C: 331.5 + 24 = 355.5 m/s. The model of the experiment calculates exactly like this.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Schall wandern die Luftteilchen von der Quelle bis zu meinem Ohr.“', zh: '“声音传播时，空气粒子从声源一路跑到我的耳朵里。”', en: '"With sound, the air particles travel from the source to my ear."' },
      fix: {
        de: 'Die Teilchen schwingen nur kurz hin und her und stoßen ihre Nachbarn an. Weitergegeben wird die Störung, nicht die Luft. Sonst würde ein Knall im Zimmer auch einen Wind erzeugen.',
        zh: '粒子只是在原位置附近来回抖动，并推动邻居。传出去的是扰动，而不是空气本身。否则房间里一声响就会同时刮起一阵风了。',
        en: 'The particles only jiggle back and forth and push their neighbours. What is passed on is the disturbance, not the air. Otherwise a bang in a room would also make a wind.'
      }
    },
    {
      claim: { de: '„Schall braucht keinen Stoff, er geht durch alles hindurch, auch durch den Weltraum.“', zh: '“声音不需要物质，什么都挡不住它，太空也能传。”', en: '"Sound needs no substance, it goes through everything, even outer space."' },
      fix: {
        de: 'Ohne Teilchen kann sich Schall nicht ausbreiten. Im luftleeren Raum, etwa auf dem Mond oder im Weltraum, gibt es ihn nicht. Das zeigt auch die Glocke unter der Glasglocke.',
        zh: '没有粒子，声音就无法传播。在没有空气的地方，例如月球或太空，就没有声音。玻璃罩里的电铃也说明了这一点。',
        en: 'Without particles sound cannot travel. In airless places such as the Moon or outer space there is none. The bell under the glass dome shows this too.'
      }
    },
    {
      claim: { de: '„In Wasser und Stahl ist der Schall langsamer, weil sie dichter und schwerer sind.“', zh: '“水和钢更密更重，所以声音在里面更慢。”', en: '"Sound is slower in water and steel because they are denser and heavier."' },
      fix: {
        de: 'Es ist umgekehrt: In Wasser (1480 m/s) und Stahl (≈ 5000 m/s) ist der Schall viel schneller als in Luft (343 m/s). Die dicht gepackten, fest verbundenen Teilchen geben den Stoß schneller weiter.',
        zh: '恰恰相反：声音在水（1480 m/s）和钢（约 5000 m/s）中比在空气（343 m/s）中快得多。紧密排列、联系牢固的粒子传递推力更快。',
        en: 'It is the other way round: in water (1480 m/s) and steel (≈ 5000 m/s) sound is much faster than in air (343 m/s). The closely packed, firmly linked particles pass the push on faster.'
      }
    },
    {
      claim: { de: '„Bei Gewitter schlägt der Blitz zuerst ein, der Donner entsteht erst später.“', zh: '“打雷时先有闪电，雷声是后来才产生的。”', en: '"In a thunderstorm the lightning strikes first, the thunder arises only later."' },
      fix: {
        de: 'Blitz und Donner entstehen im selben Moment. Das Licht ist praktisch sofort bei dir, der Schall braucht für 1 km etwa 3 s. Der Abstand zwischen beiden wächst mit der Entfernung.',
        zh: '闪电和雷声在同一时刻产生。光几乎立刻到达你这里，而声音传播 1 km 大约要 3 s。距离越远，两者间隔越长。',
        en: 'Lightning and thunder arise at the same moment. The light is at your place practically at once, while sound needs about 3 s for 1 km. The gap between them grows with the distance.'
      }
    }
  ],
  life: {
    de: `**Gewitter:** Zähle nach dem Blitz die Sekunden bis zum Donner und teile durch 3: So weit in Kilometern ist das Gewitter entfernt. Je kürzer die Zeit, desto näher der Blitz.

**Schiene:** Ein Hammerschlag auf eine lange Stahlschiene ist am anderen Ende zuerst durch die Schiene zu hören, denn Stahl leitet Schall etwa 15-mal so schnell wie Luft. Der Schall durch die Luft kommt erst danach an.

**Wasser:** Unter Wasser ist der Schall rund 4-mal so schnell wie in Luft. Wie man aus einem Echo einen Abstand bestimmt, lernst du in der nächsten Stunde.`,
    zh: `**雷雨：** 看到闪电后数一数到雷声的秒数，再除以 3，就是雷雨离你有几千米。时间越短，闪电离你越近。

**铁轨：** 用锤子敲击一根长钢轨，在另一端先听到的是经钢轨传来的声音，因为声音在钢中的速度约是空气中的 15 倍。经空气传来的声音要晚一些才到。

**水：** 声音在水下的速度大约是空气中的 4 倍。怎样根据回声来求距离，你将在下一课中学到。`,
    en: `**Thunderstorms:** after the lightning, count the seconds until the thunder and divide by 3: that is how far away the storm is in kilometres. The shorter the time, the closer the lightning.

**Rail:** a hammer blow on a long steel rail is heard at the far end first through the rail, because steel carries sound about 15 times as fast as air. The sound through the air arrives only afterwards.

**Water:** under water sound is about 4 times as fast as in air. How to get a distance from an echo you learn in the next lesson.`
  },
  quiz: [
    {
      q: { de: 'Zwischen Blitz und Donner vergehen 6 s. Die Schallgeschwindigkeit beträgt etwa 343 m/s, das Licht ist praktisch sofort da. Wie weit ist der Blitz entfernt?', zh: '闪电和雷声之间相隔 6 s。声速约为 343 m/s，光几乎立刻到达。闪电离这里有多远？', en: '6 s pass between lightning and thunder. The speed of sound is about 343 m/s, the light is there practically at once. How far away is the lightning?' },
      options: [
        { de: 'etwa 2 km', zh: '大约 2 km', en: 'about 2 km' },
        { de: 'etwa 6 km', zh: '大约 6 km', en: 'about 6 km' },
        { de: 'etwa 200 m', zh: '大约 200 m', en: 'about 200 m' },
        { de: 'etwa 20 km', zh: '大约 20 km', en: 'about 20 km' }
      ],
      answer: 0,
      explain: { de: 's = v · t = 343 m/s · 6 s ≈ 2060 m, also etwa 2 km (Faustregel: 6 s / 3 = 2 km).', zh: 's = v · t = 343 m/s · 6 s ≈ 2060 m，也就是大约 2 km（经验法则：6 s ÷ 3 = 2 km）。', en: 's = v · t = 343 m/s · 6 s ≈ 2060 m, so about 2 km (rule of thumb: 6 s / 3 = 2 km).' }
    },
    {
      q: { de: 'Ein Schallsignal läuft bei 20 °C in Luft 343,5 m weit. Wie lange braucht es?', zh: '20 °C 时，声音信号在空气中传播 343.5 m。需要多长时间？', en: 'A sound signal travels 343.5 m in air at 20 °C. How long does it take?' },
      options: [
        { de: '1 s', zh: '1 s', en: '1 s' },
        { de: '0,1 s', zh: '0.1 s', en: '0.1 s' },
        { de: '10 s', zh: '10 s', en: '10 s' },
        { de: '343,5 s', zh: '343.5 s', en: '343.5 s' }
      ],
      answer: 0,
      explain: { de: 't = s / v = 343,5 m / 343,5 m/s = 1 s. Bei 0,1 s oder 10 s wäre die Geschwindigkeit zehnmal zu groß oder zu klein.', zh: 't = s / v = 343.5 m ÷ 343.5 m/s = 1 s。0.1 s 或 10 s 都意味着速度大了或小了 10 倍。', en: 't = s / v = 343.5 m / 343.5 m/s = 1 s. 0.1 s or 10 s would mean a speed ten times too big or too small.' }
    },
    {
      q: { de: 'Bei gleichem Abstand der Mikrofone wird die Luft von 20 °C auf 40 °C erwärmt. Was passiert mit der gemessenen Laufzeit?', zh: '两个话筒的距离不变，空气从 20 °C 升温到 40 °C。测得的传播时间会怎样？', en: 'With the same distance between the microphones, the air is warmed from 20 °C to 40 °C. What happens to the measured travel time?' },
      options: [
        { de: 'Sie wird kürzer, weil der Schall schneller ist.', zh: '变短，因为声音更快了。', en: 'It gets shorter, because sound is faster.' },
        { de: 'Sie wird länger, weil der Schall langsamer ist.', zh: '变长，因为声音更慢了。', en: 'It gets longer, because sound is slower.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'In wärmerer Luft ist die Schallgeschwindigkeit größer (355 m/s statt 344 m/s). Bei gleichem Weg verkürzt sich die Laufzeit: bei 2 m von 5,82 ms auf 5,63 ms.', zh: '空气越热，声速越大（355 m/s，而不是 344 m/s）。路程相同，传播时间就缩短：2 m 时从 5.82 ms 减到 5.63 ms。', en: 'In warmer air the speed of sound is bigger (355 m/s instead of 344 m/s). For the same path the travel time shrinks: at 2 m from 5.82 ms to 5.63 ms.' }
    }
  ],
  ledger: [
    { v: 2.91, calc: () => Math.round(1 / 343.5 * 1000 * 100) / 100, note: 'dt at d=1 m, 20 °C (ms)' },
    { v: 5.82, calc: () => Math.round(2 / 343.5 * 1000 * 100) / 100, note: 'dt at d=2 m, 20 °C (ms)' },
    { v: 8.73, calc: () => Math.round(3 / 343.5 * 1000 * 100) / 100, note: 'dt at d=3 m, 20 °C (ms)' },
    { v: 344, calc: () => 2 / 5.82 * 1000, approx: true, note: 'v = d/dt at 20 °C (lab shows 0 decimals)' },
    { v: 343.5, calc: () => 331.5 + 0.6 * 20, note: 'v at 20 °C' },
    { v: 343.6, calc: () => 2 / 5.82 * 1000, approx: true, note: 'v from rounded dt, before display rounding' },
    { v: 6.03, calc: () => Math.round(2 / 331.5 * 1000 * 100) / 100, note: 'dt at 0 °C, d=2 m (ms)' },
    { v: 332, calc: () => 2 / 6.03 * 1000, approx: true, note: 'v at 0 °C from dt' },
    { v: 5.63, calc: () => Math.round(2 / 355.5 * 1000 * 100) / 100, note: 'dt at 40 °C, d=2 m (ms)' },
    { v: 355, calc: () => 2 / 5.63 * 1000, approx: true, note: 'v at 40 °C from dt' },
    { v: 355.5, calc: () => 331.5 + 0.6 * 40, note: 'v at 40 °C' },
    { v: 24, calc: () => 0.6 * 40, note: '0.6 * 40' },
    { v: 331.5, calc: () => 331.5, note: 'v at 0 °C' },
    { v: 23, calc: () => 355 - 332, note: 'increase 0 to 40 °C (from shown v values)' },
    { v: 0.00582, calc: () => 5.82 / 1000, note: '5.82 ms in s' },
    { v: 3087, calc: () => 343 * 9, note: 's = v*t, 9 s' },
    { v: 0.2, calc: () => 68.7 / 343.5, note: 't for 68.7 m' },
    { v: 2060, calc: () => 343 * 6, approx: true, note: 'quiz 1, 6 s' },
    { v: 2, calc: () => 6 / 3, note: 'quiz 1 rule of thumb' },
    { v: 1, calc: () => 343.5 / 343.5, note: 'quiz 2' },
    { v: 4, calc: () => 1480 / 343, approx: true, note: 'water/air ratio ≈ 4' },
    { v: 15, calc: () => 5000 / 343, approx: true, note: 'steel/air ratio ≈ 15' },
    { v: 3, calc: () => 1000 / 343, approx: true, note: 's per km' }
  ]
});
