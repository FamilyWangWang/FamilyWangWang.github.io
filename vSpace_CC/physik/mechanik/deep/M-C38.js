/* M-C38 · Wissen: Das Entscheidungstempo */
Lab.deep({
  id: 'M-C38',
  lead: {
    de: 'Fällt beim Start ein Triebwerk aus, entscheidet das Tempo: Bis zu einer Grenze kann man noch anhalten, ab einer anderen noch abheben. Die Bahn muss so lang sein, dass dazwischen keine Lücke bleibt.',
    zh: '起飞时如果一台发动机失效，该怎么办取决于速度：低于某个界限还能停下，高于另一个界限还能起飞。跑道必须足够长，使两者之间没有缺口。',
    en: 'If an engine fails during take-off, the speed decides: up to one limit you can still stop, from another one you can still lift off. The runway must be so long that no gap remains in between.'
  },
  seen: {
    de: 'Modell: 2 m/s² mit zwei, 1 m/s² mit einem Triebwerk, Abheben bei 80 m/s, 2 s Reaktion, Bremsen mit 3 m/s².\n\n<table><tr><th>Tempo beim Ausfall</th><th>anhalten</th><th>weiter starten</th></tr><tr><td>50 m/s</td><td>1142 m</td><td>2575 m</td></tr><tr><td>60 m/s</td><td>1620 m</td><td>2300 m</td></tr><tr><td>70 m/s</td><td>2182 m</td><td>1975 m</td></tr><tr><td>80 m/s</td><td>2827 m</td><td>1600 m</td></tr></table>\n\nAuf nasser Bahn mit 1,5 m/s² braucht das Anhalten aus 60 m/s 2220 m.',
    zh: '模型：两台发动机 2 m/s²，一台 1 m/s²，80 m/s 离地，反应 2 s，刹车 3 m/s²。\n\n<table><tr><th>故障时的速度</th><th>停下</th><th>继续起飞</th></tr><tr><td>50 m/s</td><td>1142 m</td><td>2575 m</td></tr><tr><td>60 m/s</td><td>1620 m</td><td>2300 m</td></tr><tr><td>70 m/s</td><td>2182 m</td><td>1975 m</td></tr><tr><td>80 m/s</td><td>2827 m</td><td>1600 m</td></tr></table>\n\n在湿跑道上以 1.5 m/s² 刹车，从 60 m/s 停下需要 2220 m。',
    en: 'Model: 2 m/s² with two engines, 1 m/s² with one, lift-off at 80 m/s, 2 s reaction, braking at 3 m/s².\n\n<table><tr><th>speed at the failure</th><th>stopping</th><th>going on</th></tr><tr><td>50 m/s</td><td>1142 m</td><td>2575 m</td></tr><tr><td>60 m/s</td><td>1620 m</td><td>2300 m</td></tr><tr><td>70 m/s</td><td>2182 m</td><td>1975 m</td></tr><tr><td>80 m/s</td><td>2827 m</td><td>1600 m</td></tr></table>\n\nOn a wet runway with 1.5 m/s² stopping from 60 m/s needs 2220 m.'
  },
  why: {
    de: '**Warum zählt das Tempo und nicht der Ort?** Der Pilot sieht keine Meterzahlen neben der Bahn, aber immer seinen Tempomesser. Bei fester Beschleunigung gehört zu jedem Tempo genau ein Ort. Darum kann man die Entscheidung vorher in ein Tempo übersetzen. Im Flug heißt es V1.\n\n**Warum wird das Anhalten so schnell länger?** Zwei Dinge wachsen gleichzeitig. Bei höherem Tempo ist schon mehr Bahn verbraucht, und der Bremsweg ist länger. Beide wachsen mit dem Quadrat des Tempos. Dazu kommen zwei Sekunden Reaktion, bei 70 m/s sind das 140 m.\n\n**Warum wird das Weiterstarten kürzer?** Ein Ausfall kurz vor dem Abheben schadet kaum noch, denn fast alles Tempo ist schon da. Fällt das Triebwerk früh aus, muss das Flugzeug den größten Teil mit halber Beschleunigung schaffen. Aus dem Stand wären das 3200 m statt 1600 m.\n\n**Warum halbiert sich die Beschleunigung?** Im Modell ist die Schubkraft mit einem Triebwerk halb so groß, und die Masse bleibt gleich. In Wirklichkeit ist es noch schlechter. Der Rollwiderstand und der Luftwiderstand bleiben ja voll da. Außerdem muss das Seitenruder gegensteuern, weil der Schub nur noch auf einer Seite sitzt, und das bremst zusätzlich.\n\n**Was bedeutet die Lücke?** Bei kurzer Bahn gibt es einen Bereich, in dem man zu schnell zum Anhalten und zu langsam zum Abheben ist. Ein Ausfall genau dann endet hinter der Bahn. Niemand darf hoffen, dass es gerade nicht passiert. Also muss man schon vor dem Start etwas ändern: weniger Kraftstoff oder Fracht, eine andere Bahn oder warten, bis sie trocken ist.\n\n**Warum hilft weniger Masse doppelt?** Ein leichteres Flugzeug beschleunigt mit gleichem Schub stärker. Und es hebt schon bei kleinerem Tempo ab, weil die Flügel weniger tragen müssen. Beides verkürzt die Strecke. Auch das Bremsen fällt leichter, weil die Bremsen weniger Bewegungsenergie in Wärme umsetzen müssen.\n\n**Warum ist die Reaktionszeit wichtig?** Zwei Sekunden klingen kurz. In dieser Zeit muss die Besatzung den Ausfall bemerken, entscheiden, den Schub wegnehmen und bremsen. Ohne festes Entscheidungstempo käme noch das Nachdenken dazu. Jede weitere Sekunde kostet bei 70 m/s weitere 70 m. Deshalb wird die Entscheidung vor dem Start getroffen und laut angesagt.\n\n**Warum rechnen wir ohne Umkehrschub?** Viele Flugzeuge können den Schub beim Bremsen nach vorn lenken. Mit nur einem laufenden Triebwerk wirkt er schwächer und einseitig. Wer die Bahn nur mit ihm gerade noch schafft, hat keine Reserve. Eine vorsichtige Rechnung lässt ihn weg und freut sich, wenn er hilft. So geht man auch im Wettbewerb vor: Schreibe auf, was du weglässt und in welche Richtung das Ergebnis dadurch falsch wird.\n\n**Wie prüft man sein Diagramm?** Nimm die Ränder. Fällt das Triebwerk genau beim Abheben aus, muss die Kurve fürs Weiterstarten bei 1600 m enden, denn dann fehlt nichts mehr. Die Kurve fürs Anhalten muss bei kleinem Tempo gegen null gehen. Steigt eine Kurve und fällt die andere, gibt es genau einen Schnittpunkt. Stimmt eines davon nicht, steckt ein Rechenfehler in einem Abschnitt.',
    zh: '**为什么看速度，而不看位置？** 飞行员看不到跑道旁的米数，却一直看得到速度表。加速度不变时，每个速度正好对应一个位置。所以可以事先把决定换算成一个速度。在航空中它叫 V1。\n\n**为什么停下所需的距离增长这么快？** 两样东西同时增大。速度越高，已用去的跑道越多，刹车距离也越长，两者都按速度的平方增长。再加上两秒反应时间，70 m/s 时就是 140 m。\n\n**为什么继续起飞的距离变短？** 快离地时才失效，影响很小，因为需要的速度差不多都有了。如果发动机很早就失效，飞机大部分路程只能以一半的加速度滑跑。从静止开始就是 3200 m，而不是 1600 m。\n\n**为什么加速度减半？** 在模型中，只剩一台发动机时推力减半，而质量不变。实际上更糟：滚动阻力和空气阻力一点也没减少。而且推力只在一侧，方向舵必须反向修正，这又增加了阻力。\n\n**缺口意味着什么？** 跑道短时，有一段速度既太快停不下，又太慢飞不起。恰在这时失效，飞机就会冲出跑道。谁也不能指望它刚好不发生。所以起飞前就得改变条件：少带燃油或货物，换一条跑道，或者等跑道变干。\n\n**为什么减轻重量有双重好处？** 推力相同时，较轻的飞机加速更快。它离地所需的速度也更低，因为机翼要托起的重量较小。两者都缩短距离。刹车也更轻松，因为需要变成热的动能较少。\n\n**反应时间为什么重要？** 两秒听起来很短。在这段时间里，机组要发现故障、作出决定、收回推力并刹车。如果没有事先定好的决断速度，还要加上思考的时间。70 m/s 时，每多一秒就多 70 m。所以决定在起飞前就作好，并大声报出。\n\n**为什么计算时不用反推力？** 许多飞机刹车时能把推力转向前方。只剩一台发动机工作时，它较弱，而且只在一侧。如果靠它才勉强停得下，就没有余量。谨慎的计算不把它算进去，真有帮助就更好。竞赛中也这样做：写明你忽略了什么，以及结果因此会偏向哪一边。\n\n**怎样检验自己画的图？** 看边界。如果发动机正好在离地时失效，“继续”的曲线必须停在 1600 m，因为什么也不缺了。“停下”的曲线在速度很小时必须趋近于零。一条上升，一条下降，就正好有一个交点。只要有一条不符合，就说明某一段算错了。',
    en: '**Why does the speed count and not the place?** The pilot sees no metre marks beside the runway, but always sees the speed indicator. At constant acceleration each speed belongs to exactly one place. So the decision can be translated into a speed beforehand. In aviation it is called V1.\n\n**Why does stopping get longer so quickly?** Two things grow at the same time. At higher speed more runway has already been used, and the braking distance is longer. Both grow with the square of the speed. In addition there are two seconds of reaction, at 70 m/s that is 140 m.\n\n**Why does going on get shorter?** A failure shortly before lift-off hardly matters any more, because almost all the speed is already there. If the engine fails early, the plane has to manage most of the run with half the acceleration. From rest that would be 3200 m instead of 1600 m.\n\n**Why is the acceleration halved?** In the model the thrust with one engine is half as large, and the mass stays the same. In reality it is even worse. Rolling resistance and air resistance are still fully there. Besides, the rudder has to counter-steer because the thrust is on one side only, and that slows the plane down further.\n\n**What does the gap mean?** With a short runway there is a range in which you are too fast to stop and too slow to lift off. A failure just then ends beyond the runway. Nobody may hope that it will not happen right then. So something has to be changed before the start: less fuel or freight, another runway, or waiting until it is dry.\n\n**Why does less mass help twice?** A lighter plane accelerates more strongly with the same thrust. And it lifts off at a lower speed, because the wings have to carry less. Both shorten the distance. Braking is easier too, because the brakes have to turn less kinetic energy into heat.\n\n**Why is the reaction time important?** Two seconds sound short. In this time the crew must notice the failure, decide, take away the thrust and brake. Without a fixed decision speed, thinking time would be added. Every further second costs another 70 m at 70 m/s. That is why the decision is made before the start and called out loud.\n\n**Why do we calculate without reverse thrust?** Many planes can direct the thrust forwards when braking. With only one engine running it is weaker and one-sided. Anyone who only just manages the runway with it has no reserve. A careful calculation leaves it out and is glad if it helps. That is also how to proceed in a competition: write down what you leave out and in which direction this makes the result wrong.\n\n**How do you check your diagram?** Take the edges. If the engine fails exactly at lift-off, the curve for going on must end at 1600 m, because then nothing is missing any more. The curve for stopping must approach zero at low speed. If one curve rises and the other falls, there is exactly one intersection. If one of these is not true, there is a mistake in one of the sections.'
  },
  formula: {
    intro: { de: 'Für jeden Abschnitt mit fester Beschleunigung gilt:', zh: '对每个加速度不变的阶段：', en: 'For every section with constant acceleration:' },
    eq: 's = (v₂² − v₁²) / (2 · a)',
    read: {
      de: 'Die Strecke ist der Unterschied der Tempoquadrate geteilt durch das Doppelte der Beschleunigung.',
      zh: '距离等于速度平方之差除以加速度的两倍。',
      en: 'The distance is the difference of the squared speeds divided by twice the acceleration.'
    },
    symbols: [
      ['v₁', { de: 'Tempo am Anfang des Abschnitts', zh: '该阶段开始时的速度', en: 'speed at the beginning of the section' }],
      ['v₂', { de: 'Tempo am Ende des Abschnitts', zh: '该阶段结束时的速度', en: 'speed at the end of the section' }],
      ['a', { de: 'Beschleunigung in m/s², beim Bremsen negativ', zh: '加速度，单位 m/s²，刹车时为负', en: 'acceleration in m/s², negative when braking' }]
    ],
    example: {
      de: 'Ausfall bei 60 m/s: Anlauf 3600 : 4 = 900 m. Weiter: (6400 − 3600) : 2 = 1400 m. Zusammen 2300 m. Anhalten: 900 m + 120 m + 3600 : 6 = 1620 m.',
      zh: '60 m/s 时失效：滑跑 3600 ÷ 4 = 900 m。继续：(6400 − 3600) ÷ 2 = 1400 m，共 2300 m。停下：900 m + 120 m + 3600 ÷ 6 = 1620 m。',
      en: 'Failure at 60 m/s: run 3600 : 4 = 900 m. Going on: (6400 − 3600) : 2 = 1400 m. Together 2300 m. Stopping: 900 m + 120 m + 3600 : 6 = 1620 m.'
    },
    deeper: {
      de: 'Die kürzeste Bahn ohne Lücke findet man durch Gleichsetzen: v² : 4 + 2v + v² : 6 = 3200 − v² : 4. Das wird zu 2v² : 3 + 2v = 3200 mit der Lösung v ≈ 67,8 m/s. Eingesetzt ergibt das rund 2051 m. Fachleute nennen so eine Bahn ausgeglichen.',
      zh: '令两种距离相等，就得到没有缺口的最短跑道：v² ÷ 4 + 2v + v² ÷ 6 = 3200 − v² ÷ 4。化为 2v² ÷ 3 + 2v = 3200，解得 v ≈ 67.8 m/s。代入后约为 2051 m。专业上称为平衡跑道长度。',
      en: 'You find the shortest runway without a gap by setting both equal: v² : 4 + 2v + v² : 6 = 3200 − v² : 4. This becomes 2v² : 3 + 2v = 3200 with the solution v ≈ 67.8 m/s. Inserted, this gives about 2051 m. Experts call such a runway balanced.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Zweifel immer bremsen, das ist am sichersten.“', zh: '“拿不准就刹车，这最安全。”', en: '“When in doubt always brake, that is safest.”' },
      fix: {
        de: 'Oberhalb des Entscheidungstempos reicht die Bahn zum Anhalten nicht mehr. Dann ist Abheben sicherer.',
        zh: '超过决断速度后，跑道不够停下，这时起飞更安全。',
        en: 'Above the decision speed the runway is no longer enough for stopping. Then taking off is safer.'
      }
    },
    {
      claim: {
        de: '„1600 m genügen zum Abheben, also reichen 1900 m Bahn.“',
        zh: '“离地只要 1600 m，所以 1900 m 跑道够了。”',
        en: '“1600 m are enough for lift-off, so a runway of 1900 m will do.”'
      },
      fix: {
        de: 'Das gilt nur, wenn nichts ausfällt. Eine sichere Bahn muss auch den schlimmsten Augenblick abdecken.',
        zh: '只有什么都不出故障时才对。安全的跑道必须也能应付最糟的那一刻。',
        en: 'That holds only if nothing fails. A safe runway must also cover the worst moment.'
      }
    },
    {
      claim: {
        de: '„Halbe Bremskraft verlängert den ganzen Anhalteweg auf das Doppelte.“',
        zh: '“刹车力减半，停下的总距离就加倍。”',
        en: '“Half the braking force doubles the whole stopping distance.”'
      },
      fix: {
        de: 'Nur der reine Bremsweg verdoppelt sich. Anlauf und Reaktionsweg bleiben gleich: aus 60 m/s sind es 2220 m statt 1620 m.',
        zh: '只有纯刹车距离加倍，滑跑和反应距离不变：从 60 m/s 停下是 2220 m，而不是 1620 m。',
        en: 'Only the pure braking distance doubles. The run and the reaction distance stay the same: from 60 m/s it is 2220 m instead of 1620 m.'
      }
    }
  ],
  life: {
    de: '**Im Cockpit:** Beim Erreichen des Entscheidungstempos sagt eine automatische Stimme oder ein Pilot „V1“. Die Hand geht dann vom Schubhebel weg, damit niemand mehr abbricht.\n\n**Gelbe Ampel:** Auch hier gibt es beides. Zu nah zum Anhalten, zu weit zum Durchfahren: Damit keine Lücke entsteht, muss die Gelbzeit lang genug sein.\n\n**Hitze und Höhe:** In dünner Luft hebt ein Flugzeug erst bei größerem Tempo ab. Hoch gelegene Flughäfen brauchen deshalb besonders lange Bahnen.\n\n**Zum Ausprobieren:** Miss mit dem Fahrrad auf leerem Platz deinen Anhalteweg bei zwei Geschwindigkeiten. Trage dabei einen Helm.',
    zh: '**驾驶舱里：** 达到决断速度时，自动语音或飞行员报出“V1”。这时手离开油门杆，以免有人再中断起飞。\n\n**黄灯：** 这里也有同样的两难。离得太近停不住，离得太远过不去：为了不出现缺口，黄灯时间必须足够长。\n\n**高温和高海拔：** 空气稀薄时，飞机要更快才能离地。所以高原机场需要特别长的跑道。\n\n**动手试试：** 在空旷的场地上骑自行车，以两种速度测出停车距离。记得戴头盔。',
    en: '**In the cockpit:** when the decision speed is reached, an automatic voice or a pilot says “V1”. The hand then leaves the thrust lever so that nobody aborts any more.\n\n**Yellow traffic light:** both cases exist here too. Too close to stop, too far to drive through: so that no gap arises, the yellow phase must be long enough.\n\n**Heat and altitude:** in thin air a plane lifts off only at a higher speed. That is why airports at high altitude need especially long runways.\n\n**Try it out:** measure your stopping distance at two speeds with a bicycle on an empty square. Wear a helmet.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Flugzeug mit 1 m/s² Beschleunigung ist 60 m/s schnell und hebt bei 80 m/s ab. Wie viele Meter braucht es noch?',
        zh: '飞机加速度 1 m/s²，现在 60 m/s，80 m/s 时离地。还需要多少米？',
        en: 'A plane accelerating at 1 m/s² is moving at 60 m/s and lifts off at 80 m/s. How many more metres does it need?'
      },
      options: [{ de: '1400 m', zh: '1400 m', en: '1400 m' }, { de: '200 m', zh: '200 m', en: '200 m' }, { de: '1000 m', zh: '1000 m', en: '1000 m' }],
      answer: 0,
      explain: { de: '(6400 − 3600) : 2 = 1400.', zh: '(6400 − 3600) ÷ 2 = 1400。', en: '(6400 − 3600) : 2 = 1400.' }
    },
    {
      q: {
        de: 'Das Modellflugzeug steht vor einer trockenen Bahn von 2000 m. Anhalten geht bis 66,9 m/s, weiter starten ab 69,3 m/s. Was folgt daraus?',
        zh: '模型飞机面对一条 2000 m 的干跑道。66.9 m/s 以下能停住，69.3 m/s 以上能继续起飞。由此得出什么？',
        en: 'The model plane is at a dry runway of 2000 m. Stopping works up to 66.9 m/s, going on from 69.3 m/s. What follows from this?'
      },
      options: [
        { de: 'Die Bahn ist sicher, denn beides ist irgendwann möglich.', zh: '跑道安全，因为两种办法都有可行的时候。', en: 'The runway is safe, because both are possible at some time.' },
        { de: 'Bei 68 m/s sind beide Möglichkeiten offen.', zh: '68 m/s 时两种办法都行。', en: 'At 68 m/s both options are open.' },
        { de: 'So beladen darf es hier nicht starten.', zh: '这样的载重不允许在这里起飞。', en: 'Loaded like this it must not take off here.' }
      ],
      answer: 2,
      explain: { de: 'Zwischen 66,9 und 69,3 m/s ginge keines von beiden.', zh: '在 66.9 到 69.3 m/s 之间，两种都不行。', en: 'Between 66.9 and 69.3 m/s neither would work.' }
    },
    {
      q: {
        de: 'Das Modellflugzeug bremst auf einer Bahn mit 3 m/s² aus 30 m/s. Wie lang ist der reine Bremsweg?',
        zh: '模型飞机以 3 m/s² 从 30 m/s 刹车。纯刹车距离是多少？',
        en: 'The model plane brakes on a runway at 3 m/s² from 30 m/s. How long is the pure braking distance?'
      },
      options: [{ de: '90 m', zh: '90 m', en: '90 m' }, { de: '150 m', zh: '150 m', en: '150 m' }, { de: '300 m', zh: '300 m', en: '300 m' }],
      answer: 1,
      explain: { de: '900 : 6 = 150 m.', zh: '900 ÷ 6 = 150 m。', en: '900 : 6 = 150 m.' }
    }
  ],
  ledger: [
    {
      v: 1142,
      calc: function anonymous(
) {
return 50 * 50 / 4 + 2 * 50 + 50 * 50 / 2 / 3
},
      note: 'm'
    },
    {
      v: 1620,
      calc: function anonymous(
) {
return 60 * 60 / 4 + 2 * 60 + 60 * 60 / 2 / 3
},
      note: 'm'
    },
    {
      v: 2182,
      calc: function anonymous(
) {
return 70 * 70 / 4 + 2 * 70 + 70 * 70 / 2 / 3
},
      note: 'm'
    },
    {
      v: 2827,
      calc: function anonymous(
) {
return 80 * 80 / 4 + 2 * 80 + 80 * 80 / 2 / 3
},
      note: 'm'
    },
    {
      v: 2220,
      calc: function anonymous(
) {
return 60 * 60 / 4 + 2 * 60 + 60 * 60 / 2 / 1.5
},
      note: 'm'
    },
    {
      v: 2575,
      calc: function anonymous(
) {
return 50 * 50 / 4 + (6400 - 50 * 50) / 2
},
      note: 'm'
    },
    {
      v: 2300,
      calc: function anonymous(
) {
return 60 * 60 / 4 + (6400 - 60 * 60) / 2
},
      note: 'm'
    },
    {
      v: 1975,
      calc: function anonymous(
) {
return 70 * 70 / 4 + (6400 - 70 * 70) / 2
},
      note: 'm'
    },
    {
      v: 1600,
      calc: function anonymous(
) {
return 80 * 80 / 4 + (6400 - 80 * 80) / 2
},
      note: 'm'
    },
    { v: 3200, calc: () => 6400 / 2, note: 'm' },
    { v: 140, calc: () => 2 * 70, note: 'm' },
    { v: 900, calc: () => 3600 / 4, note: 'm' },
    { v: 1400, calc: () => 2800 / 2, note: 'm' },
    { v: 120, calc: () => 2 * 60, note: 'm' },
    { v: 67.8, calc: () => (-2 + Math.sqrt(4 + 4 * 2 / 3 * 3200)) / (4 / 3), note: 'm/s' },
    { v: 2051, calc: () => 3200 - ((-2 + Math.sqrt(4 + 4 * 2 / 3 * 3200)) / (4 / 3)) ** 2 / 4, note: 'm' },
    { v: 66.9, calc: () => (-2 + Math.sqrt(4 + 4 * 5 / 12 * 2000)) / (5 / 6), note: 'm/s' },
    { v: 69.3, calc: () => Math.sqrt(4800), note: 'm/s' },
    { v: 150, calc: () => 900 / 6, note: 'm' }
  ]
});
