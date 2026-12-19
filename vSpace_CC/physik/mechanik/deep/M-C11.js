/* M-C11 · Wissen: Reaktionsweg, Bremsweg, Anhalteweg / 反应距离、制动距离、停车距离 / Reaction, braking and stopping distance */
Lab.deep({
  id: 'M-C11',
  lead: {
    de: 'Ein Auto steht nie sofort. Zuerst vergeht die Reaktionszeit, in der es ungebremst weiterfährt (**Reaktionsweg**), dann bremst es ab (**Bremsweg**). Zusammen ergeben beide den **Anhalteweg**. Der Reaktionsweg wächst mit der Geschwindigkeit, der Bremsweg sogar mit dem Quadrat der Geschwindigkeit.',
    zh: '汽车不可能立刻停下。先是反应时间，汽车在这段时间里不减速地继续行驶（**反应距离**），然后才开始制动（**制动距离**）。两者相加就是**停车距离**。反应距离与速度成正比，制动距离甚至与速度的平方成正比。',
    en: 'A car never stops at once. First the reaction time passes, during which it carries on without braking (**reaction distance**), then it slows down (**braking distance**). Together they make the **stopping distance**. The reaction distance grows in proportion to the speed, the braking distance even with the square of the speed.'
  },
  seen: {
    de: `Am Anfang fuhr das Auto mit 50 km/h, die Reaktionszeit war 1 s, die Straße trocken. Im Labor erscheint ein Balken: Der gelbe Teil ist der Reaktionsweg, der orange Teil der Bremsweg. Das Labor rechnet für trockene Straße mit einer Bremsverzögerung von 8 m/s², für nasse mit 5 m/s², und zeigt die Wege auf ganze Meter gerundet.

Bei der Vorhersage war der Balken durch ein „?“ verdeckt: 100 km/h, doppelt so schnell. Dann hast du es geprüft und weitere Fälle eingestellt:

<table><tr><th>Fall</th><th>Reaktionsweg</th><th>Bremsweg</th><th>Anhalteweg</th></tr><tr><td>50 km/h, 1 s, trocken</td><td>14 m</td><td>12 m</td><td>26 m</td></tr><tr><td>100 km/h, 1 s, trocken</td><td>28 m</td><td>48 m</td><td>76 m</td></tr><tr><td>50 km/h, 2 s, trocken</td><td>28 m</td><td>12 m</td><td>40 m</td></tr><tr><td>50 km/h, 1 s, nass</td><td>14 m</td><td>19 m</td><td>33 m</td></tr></table>

Doppelte Geschwindigkeit: Der Reaktionsweg verdoppelt sich (14 m auf 28 m), der Bremsweg wird **viermal** so lang (12 m auf 48 m). Der Anhalteweg wächst von 26 m auf 76 m, also fast auf das Dreifache. Zwei Sekunden Reaktionszeit verdoppeln nur den Reaktionsweg; der Bremsweg bleibt bei 12 m. Auf nasser Straße ist es umgekehrt: Der Reaktionsweg bleibt 14 m, nur der Bremsweg wächst von 12 m auf 19 m.

Im Quiz stand ein Auto mit 30 km/h vor der Schule: Es steht nach etwa 13 m (Reaktionsweg 8 m, Bremsweg 4 m; das Labor addiert erst die ungerundeten Werte 8,3 m und 4,3 m und rundet dann, deshalb steht dort 13 m und nicht 12 m). Ein Auto mit 50 km/h hat nach 13 m seinen Reaktionsweg von 14 m noch nicht einmal durchfahren, hat also noch gar nicht gebremst.`,
    zh: `一开始汽车以 50 km/h 行驶，反应时间 1 s，路面干燥。实验里出现一根条形图：黄色部分是反应距离，橙色部分是制动距离。实验在干燥路面上按制动减速度 8 m/s² 计算，潮湿路面按 5 m/s² 计算，距离四舍五入到整米显示。

做预测时，条形图被一个“?”遮住了：100 km/h，速度加倍。然后你验证了它，并设置了更多情形：

<table><tr><th>情形</th><th>反应距离</th><th>制动距离</th><th>停车距离</th></tr><tr><td>50 km/h，1 s，干燥</td><td>14 m</td><td>12 m</td><td>26 m</td></tr><tr><td>100 km/h，1 s，干燥</td><td>28 m</td><td>48 m</td><td>76 m</td></tr><tr><td>50 km/h，2 s，干燥</td><td>28 m</td><td>12 m</td><td>40 m</td></tr><tr><td>50 km/h，1 s，潮湿</td><td>14 m</td><td>19 m</td><td>33 m</td></tr></table>

速度加倍：反应距离加倍（14 m 变为 28 m），制动距离变成**四倍**（12 m 变为 48 m）。停车距离从 26 m 增加到 76 m，几乎是三倍。反应时间 2 s 只让反应距离加倍，制动距离仍是 12 m。潮湿路面则相反：反应距离仍是 14 m，只有制动距离从 12 m 增加到 19 m。

测验里有一辆以 30 km/h 行驶的汽车停在学校门口：它大约 13 m 后停下（反应距离 8 m，制动距离 4 m；实验先把未取整的 8.3 m 和 4.3 m 相加再取整，所以显示 13 m，而不是 12 m）。而 50 km/h 的汽车行驶 13 m 时，连 14 m 的反应距离都还没走完，也就是根本还没开始刹车。`,
    en: `At the start the car drove at 50 km/h, the reaction time was 1 s, the road dry. The lab shows a bar: the yellow part is the reaction distance, the orange part the braking distance. The lab uses a braking deceleration of 8 m/s² for a dry road and 5 m/s² for a wet one, and shows the distances rounded to whole metres.

For the prediction the bar was hidden behind a "?": 100 km/h, twice as fast. Then you checked it and set more cases:

<table><tr><th>Case</th><th>Reaction distance</th><th>Braking distance</th><th>Stopping distance</th></tr><tr><td>50 km/h, 1 s, dry</td><td>14 m</td><td>12 m</td><td>26 m</td></tr><tr><td>100 km/h, 1 s, dry</td><td>28 m</td><td>48 m</td><td>76 m</td></tr><tr><td>50 km/h, 2 s, dry</td><td>28 m</td><td>12 m</td><td>40 m</td></tr><tr><td>50 km/h, 1 s, wet</td><td>14 m</td><td>19 m</td><td>33 m</td></tr></table>

Double the speed: the reaction distance doubles (14 m to 28 m), the braking distance becomes **four times** as long (12 m to 48 m). The stopping distance grows from 26 m to 76 m, almost three times. Two seconds of reaction time only double the reaction distance; the braking distance stays at 12 m. On a wet road it is the other way round: the reaction distance stays 14 m, only the braking distance grows from 12 m to 19 m.

In the quiz a car at 30 km/h stood in front of a school: it stops after about 13 m (reaction distance 8 m, braking distance 4 m; the lab adds the unrounded values 8.3 m and 4.3 m first and rounds afterwards, so it shows 13 m, not 12 m). A car at 50 km/h has not even finished its 14 m reaction distance after 13 m, so it has not started braking at all.`
  },
  why: {
    de: `**Reaktionsweg:** Zwischen „Gefahr sehen“ und „Bremse treten“ liegt Zeit: Das Auge meldet, das Gehirn entscheidet, der Fuß bewegt sich. In dieser Zeit bremst nichts. Das Auto fährt mit gleichbleibender Geschwindigkeit, also gilt Weg = Geschwindigkeit mal Zeit. Doppelte Geschwindigkeit heißt doppelter Weg in derselben Zeit.

**Bremsweg:** Beim Bremsen nimmt die Geschwindigkeit gleichmäßig ab. Dabei wirkt eine gleich bleibende Bremskraft über die ganze Strecke. Sie muss die gesamte Bewegungsenergie des Autos aufzehren, und die wächst mit dem Quadrat der Geschwindigkeit. Bei doppelter Geschwindigkeit steckt also viermal so viel Energie im Auto. Bei gleicher Bremskraft braucht es darum die vierfache Strecke.

Man kann es auch so sehen: Bei doppelter Geschwindigkeit dauert das Abbremsen doppelt so lang, und in dieser doppelten Zeit ist das Auto auch noch im Schnitt doppelt so schnell. Zweimal „doppelt“ ergibt „vierfach“.

**Nasse Straße:** Wie stark ein Reifen bremsen kann, hängt von der Haftung zwischen Reifen und Straße ab. Ein Wasserfilm macht sie kleiner. Das Labor rechnet deshalb mit nur 5 statt 8 m/s², und der Bremsweg wird länger. Auf die Reaktionszeit hat das keinen Einfluss.

**Modellwerte:** 8 und 5 m/s² sind Annahmen des Labors für eine volle Bremsung, die sofort mit gleich bleibender Verzögerung einsetzt. Echte Werte hängen von Reifen, Straßenbelag, Gefälle und Bremsen ab; auch die Reaktionszeit ist von Mensch zu Mensch verschieden (im Labor 0,5 bis 2 s).

**Ablenkung:** Wer aufs Handy schaut, braucht länger, bis er die Gefahr bemerkt. Das verlängert nur die Reaktionszeit, und das Auto rollt in dieser Zeit blind weiter.`,
    zh: `**反应距离：** 从“看到危险”到“踩下刹车”之间有一段时间：眼睛报告，大脑决定，脚才会动。这段时间里没有任何东西在制动。汽车以不变的速度行驶，所以路程 = 速度乘以时间。速度加倍，同样时间里的路程也加倍。

**制动距离：** 制动时速度均匀减小。整个过程中作用着大小不变的制动力。它必须把汽车全部的动能消耗掉，而动能与速度的平方成正比。速度加倍时，汽车里的能量是原来的四倍。制动力相同，所以需要四倍的路程。

也可以这样看：速度加倍，刹停所需的时间也加倍，而在这加倍的时间里，汽车的平均速度又是原来的两倍。两个“加倍”相乘，就是四倍。

**潮湿路面：** 轮胎最多能产生多大的制动力，取决于轮胎与路面之间的附着力。水膜会让它变小。所以实验在潮湿路面上只按 5 m/s² 计算，不是 8 m/s²，制动距离就变长了。反应时间不受影响。

**模型数值：** 8 和 5 m/s² 是实验对一次全力制动所作的假设，即制动立刻开始并保持恒定减速度。真实数值取决于轮胎、路面材质、坡度和刹车系统；反应时间也因人而异（实验中为 0.5 至 2 s）。

**分心：** 看手机的人要更久才能注意到危险。这只会延长反应时间，汽车在这段时间里是“盲”开的。`,
    en: `**Reaction distance:** between "seeing the danger" and "pressing the brake" time passes: the eye reports, the brain decides, the foot moves. During this time nothing brakes. The car keeps a constant speed, so distance = speed times time. Double the speed means double the distance in the same time.

**Braking distance:** when braking, the speed falls steadily. A constant braking force acts over the whole stretch. It has to use up all the kinetic energy of the car, and that grows with the square of the speed. At double the speed the car holds four times as much energy. With the same braking force it therefore needs four times the distance.

You can also see it like this: at double the speed, braking takes twice as long, and in that doubled time the car is on average also twice as fast. "Double" twice gives "four times".

**Wet road:** how hard a tyre can brake depends on the grip between tyre and road. A film of water reduces it. So the lab uses only 5 instead of 8 m/s², and the braking distance gets longer. The reaction time is not affected.

**Model values:** 8 and 5 m/s² are assumptions of the lab for a full brake application that starts at once with a constant deceleration. Real values depend on tyres, road surface, slope and brakes; the reaction time also differs from person to person (0.5 to 2 s in the lab).

**Distraction:** someone looking at a phone needs longer to notice the danger. This only lengthens the reaction time, and the car travels on blind in that time.`
  },
  formula: {
    intro: {
      de: 'Die Geschwindigkeit v muss in **m/s** eingesetzt werden. Aus km/h wird m/s, indem du durch 3,6 teilst (1 m/s = 3,6 km/h). Die Bremsverzögerung a ist die Zahl, um die die Geschwindigkeit pro Sekunde abnimmt.',
      zh: '代入公式时速度 v 必须用 **m/s**。把 km/h 换成 m/s，要除以 3.6（1 m/s = 3.6 km/h）。制动减速度 a 表示速度每秒减小多少。',
      en: 'The speed v has to be put in in **m/s**. To turn km/h into m/s, divide by 3.6 (1 m/s = 3.6 km/h). The braking deceleration a is how much the speed drops per second.'
    },
    eq: 's_R = v · t_R;  s_B = v² / (2a);  s_A = s_R + s_B',
    read: {
      de: 'Reaktionsweg gleich Geschwindigkeit mal Reaktionszeit. Bremsweg gleich v zum Quadrat durch 2a. Anhalteweg gleich Reaktionsweg plus Bremsweg. Die Formel für den Bremsweg gilt für gleichmäßiges Bremsen bis zum Stillstand.',
      zh: '反应距离等于速度乘以反应时间。制动距离等于 v 的平方除以 2a。停车距离等于反应距离加制动距离。制动距离公式适用于匀减速直到停止的情形。',
      en: 'Reaction distance equals speed times reaction time. Braking distance equals v squared over 2a. Stopping distance equals reaction distance plus braking distance. The braking formula holds for steady braking down to standstill.'
    },
    symbols: [
      ['s_R', { de: 'Reaktionsweg in Metern (m)', zh: '反应距离，单位米（m）', en: 'reaction distance in metres (m)' }],
      ['s_B', { de: 'Bremsweg in Metern (m)', zh: '制动距离，单位米（m）', en: 'braking distance in metres (m)' }],
      ['s_A', { de: 'Anhalteweg in Metern (m)', zh: '停车距离，单位米（m）', en: 'stopping distance in metres (m)' }],
      ['v', { de: 'Geschwindigkeit beim Beginn der Gefahr in m/s', zh: '危险出现时的速度，单位 m/s', en: 'speed when the danger appears, in m/s' }],
      ['t_R', { de: 'Reaktionszeit in Sekunden (s)', zh: '反应时间，单位秒（s）', en: 'reaction time in seconds (s)' }],
      ['a', { de: 'Bremsverzögerung in m/s² (trocken 8, nass 5 im Labor)', zh: '制动减速度，单位 m/s²（实验中干燥 8，潮湿 5）', en: 'braking deceleration in m/s² (dry 8, wet 5 in the lab)' }]
    ],
    example: {
      de: `100 km/h, 1 s, trocken: v = 100 : 3,6 = 27,8 m/s.

s_R = 27,8 m/s · 1 s = 27,8 m, im Labor **28 m**.

s_B = (27,8 m/s)² : (2 · 8 m/s²) = 771 : 16 m = 48,2 m, im Labor **48 m**.

s_A = 28 m + 48 m = **76 m**.

Gleiche Rechnung für 50 km/h auf nasser Straße: v = 13,9 m/s, s_R = 13,9 m, s_B = 193 : 10 m = 19,3 m. Zusammen etwa **33 m**.`,
      zh: `100 km/h，1 s，干燥：v = 100 ÷ 3.6 = 27.8 m/s。

s_R = 27.8 m/s · 1 s = 27.8 m，实验显示 **28 m**。

s_B = (27.8 m/s)² ÷ (2 · 8 m/s²) = 771 ÷ 16 m = 48.2 m，实验显示 **48 m**。

s_A = 28 m + 48 m = **76 m**。

50 km/h 潮湿路面的同样计算：v = 13.9 m/s，s_R = 13.9 m，s_B = 193 ÷ 10 m = 19.3 m。合起来约 **33 m**。`,
      en: `100 km/h, 1 s, dry: v = 100 / 3.6 = 27.8 m/s.

s_R = 27.8 m/s · 1 s = 27.8 m, in the lab **28 m**.

s_B = (27.8 m/s)² / (2 · 8 m/s²) = 771 / 16 m = 48.2 m, in the lab **48 m**.

s_A = 28 m + 48 m = **76 m**.

The same calculation for 50 km/h on a wet road: v = 13.9 m/s, s_R = 13.9 m, s_B = 193 / 10 m = 19.3 m. Together about **33 m**.`
    },
    deeper: {
      de: 'Die Fahrschul-Faustformeln (v in km/h, Weg in m) lauten: Reaktionsweg (v : 10) · 3, **normaler** Bremsweg (v : 10)². Bei 50 km/h sind das 15 m + 25 m = 40 m, deutlich mehr als die 26 m im Labor. Der Grund ist nicht Vorsicht, sondern ein anderer Fall: Die Formel (v : 10)² beschreibt ein normales Bremsen mit etwa 4 m/s². Das Labor zeigt dagegen eine Vollbremsung mit 8 m/s². Für sie gilt die Faustformel für Gefahrenbremsung (v : 10)² : 2, bei 50 km/h also 12,5 m, passend zu den 12 m im Labor. Der Reaktionsteil stimmt fast überein: (v : 10) · 3 entspricht einer Reaktionszeit von etwa 1 s (15 m gegenüber 14 m). In beiden Formeln steckt das Quadrat der Geschwindigkeit.',
      zh: '驾校经验公式（v 以 km/h 计，距离以 m 计）：反应距离 (v ÷ 10) · 3，**正常**制动距离 (v ÷ 10)²。50 km/h 时是 15 m + 25 m = 40 m，明显大于实验里的 26 m。原因不是“偏保守”，而是两者针对的情形不同：公式 (v ÷ 10)² 对应约 4 m/s² 的正常制动，实验展示的则是 8 m/s² 的全力制动。全力制动（紧急制动）的经验公式是 (v ÷ 10)² ÷ 2，50 km/h 时为 12.5 m，与实验里的 12 m 相符。反应部分几乎一致：(v ÷ 10) · 3 相当于约 1 s 的反应时间（15 m，对比 14 m）。两个公式里都含有速度的平方。',
      en: 'The driving-school rules of thumb (v in km/h, distance in m) are: reaction distance (v / 10) · 3, **normal** braking distance (v / 10)². At 50 km/h that is 15 m + 25 m = 40 m, clearly more than the 26 m in the lab. The reason is not caution but a different case: the formula (v / 10)² describes ordinary braking at about 4 m/s², whereas the lab shows full emergency braking at 8 m/s². For that the rule is (v / 10)² / 2, which gives 12.5 m at 50 km/h, matching the 12 m in the lab. The reaction part nearly agrees: (v / 10) · 3 corresponds to a reaction time of about 1 s (15 m against 14 m). Both formulas contain the square of the speed.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so schnell heißt doppelt so langer Bremsweg.“', zh: '“速度加倍，制动距离就加倍。”', en: '"Twice as fast means twice the braking distance."' },
      fix: {
        de: 'Der Bremsweg wächst mit v². Aus 12 m bei 50 km/h werden bei 100 km/h nicht 24 m, sondern 48 m. Doppelt wächst nur der Reaktionsweg.',
        zh: '制动距离与 v² 成正比。50 km/h 时的 12 m 在 100 km/h 时不是 24 m，而是 48 m。只有反应距离是加倍。',
        en: 'The braking distance grows with v². The 12 m at 50 km/h become not 24 m at 100 km/h but 48 m. Only the reaction distance doubles.'
      }
    },
    {
      claim: { de: '„Bremsweg und Anhalteweg sind dasselbe.“', zh: '“制动距离和停车距离是一回事。”', en: '"Braking distance and stopping distance are the same."' },
      fix: {
        de: 'Der Anhalteweg enthält zusätzlich den Reaktionsweg. Bei 50 km/h (trocken, 1 s) sind das 14 m, mehr als der Bremsweg von 12 m. Wer nur den Bremsweg beachtet, rechnet mit einer viel zu kurzen Strecke.',
        zh: '停车距离还包括反应距离。50 km/h（干燥，1 s）时它是 14 m，比 12 m 的制动距离还大。只看制动距离，算出的路程就太短了。',
        en: 'The stopping distance also contains the reaction distance. At 50 km/h (dry, 1 s) that is 14 m, more than the braking distance of 12 m. Looking only at the braking distance gives a far too short stretch.'
      }
    },
    {
      claim: { de: '„Auf nasser Straße braucht man auch länger, um zu reagieren.“', zh: '“潮湿路面上人的反应也会变慢。”', en: '"On a wet road you also take longer to react."' },
      fix: {
        de: 'Die Reaktionszeit hängt vom Fahrer ab, nicht von der Straße. Im Labor bleibt der Reaktionsweg bei Nässe 14 m. Länger wird nur der Bremsweg (19 m statt 12 m), weil die Haftung kleiner ist.',
        zh: '反应时间取决于司机，不取决于路面。实验里潮湿时反应距离仍是 14 m。变长的只有制动距离（19 m，而不是 12 m），因为附着力变小了。',
        en: 'The reaction time depends on the driver, not on the road. In the lab the reaction distance on a wet road stays 14 m. Only the braking distance gets longer (19 m instead of 12 m), because the grip is smaller.'
      }
    },
    {
      claim: { de: '„Ein Auto bremst erst ab dem Moment der Gefahr.“', zh: '“汽车从危险出现的那一刻起就在减速。”', en: '"A car starts braking the moment the danger appears."' },
      fix: {
        de: 'Während der Reaktionszeit fährt es mit unveränderter Geschwindigkeit weiter. Bei 50 km/h ist es nach 13 m noch genauso schnell wie am Anfang, denn der Reaktionsweg ist 14 m.',
        zh: '在反应时间里汽车以不变的速度继续行驶。50 km/h 时反应距离是 14 m，所以行驶 13 m 后速度仍和开始时一样。',
        en: 'During the reaction time it carries on at an unchanged speed. At 50 km/h it is still just as fast after 13 m as at the start, because the reaction distance is 14 m.'
      }
    }
  ],
  life: {
    de: `**Tempo 30:** Vor vielen Schulen gilt 30 km/h. Das sind 13 m Anhalteweg statt 26 m bei 50 km/h, im Labor unter gleichen Bedingungen (trocken, 1 s). Dieser Unterschied kann entscheiden, ob ein Kind angefahren wird.

**Abstand halten:** Der Abstand zum Vordermann muss mindestens den Reaktionsweg abdecken. Wer bei 100 km/h nur 20 m Abstand hält, hat schon nach einer Sekunde Reaktionszeit (28 m) den Vordermann erreicht, auch wenn dieser sofort steht.

**Handy am Steuer:** 2 s Reaktionszeit statt 1 s bei 50 km/h kosten 14 m zusätzlich, das sind mehr als drei Autolängen.

**Bei Nässe:** Man muss langsamer fahren und mehr Abstand halten, weil die Bremsverzögerung kleiner ist.

Im nächsten Experiment (Knautschzone, Gurt und Airbag) geht es um die Frage, was passiert, wenn der Anhalteweg nicht mehr reicht und das Auto mit Restgeschwindigkeit aufprallt.`,
    zh: `**限速 30：** 许多学校门口限速 30 km/h。在同样条件（干燥，1 s）下，停车距离是 13 m，而 50 km/h 时是 26 m。这个差别可能决定孩子是否被撞到。

**保持车距：** 与前车的距离至少要覆盖反应距离。以 100 km/h 行驶、只保持 20 m 车距的人，仅一秒反应时间（28 m）就追上了前车，哪怕前车立刻停住。

**开车玩手机：** 50 km/h 时反应时间 2 s 而不是 1 s，会多出 14 m，超过三个车身的长度。

**雨天：** 制动减速度变小，所以要开慢一点、多留车距。

下一个实验（溃缩区、安全带和气囊）讨论的是：停车距离不够、汽车带着剩余速度撞上去时会发生什么。`,
    en: `**Zone 30:** in front of many schools the limit is 30 km/h. That gives a stopping distance of 13 m instead of 26 m at 50 km/h, in the lab under the same conditions (dry, 1 s). This difference can decide whether a child is hit.

**Keeping your distance:** the gap to the car ahead must at least cover the reaction distance. Someone at 100 km/h who keeps only 20 m has reached the car ahead after just one second of reaction time (28 m), even if that car stops instantly.

**Phone at the wheel:** 2 s of reaction time instead of 1 s at 50 km/h cost 14 m extra, more than three car lengths.

**In the wet:** you have to drive slower and keep more distance, because the braking deceleration is smaller.

The next experiment (crumple zone, belt and airbag) asks what happens when the stopping distance is not enough and the car hits something with some speed left.`
  },
  quiz: [
    {
      q: { de: 'Ein Auto fährt mit 36 km/h (10 m/s), Reaktionszeit 1 s, trockene Straße (a = 8 m/s²). Wie lang ist der Anhalteweg ungefähr?', zh: '一辆汽车以 36 km/h（10 m/s）行驶，反应时间 1 s，干燥路面（a = 8 m/s²）。停车距离大约多长？', en: 'A car drives at 36 km/h (10 m/s), reaction time 1 s, dry road (a = 8 m/s²). About how long is the stopping distance?' },
      options: [
        { de: '16 m', zh: '16 m', en: '16 m' },
        { de: '10 m', zh: '10 m', en: '10 m' },
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '36 m', zh: '36 m', en: '36 m' }
      ],
      answer: 0,
      explain: { de: 's_R = 10 m/s · 1 s = 10 m, s_B = (10 m/s)² : 16 m/s² = 6,25 m. Zusammen etwa 16 m. 10 m und 6 m sind nur je ein Teil.', zh: 's_R = 10 m/s · 1 s = 10 m，s_B = (10 m/s)² ÷ 16 m/s² = 6.25 m。合起来约 16 m。10 m 和 6 m 各只是其中一部分。', en: 's_R = 10 m/s · 1 s = 10 m, s_B = (10 m/s)² / 16 m/s² = 6.25 m. Together about 16 m. 10 m and 6 m are only one part each.' }
    },
    {
      q: { de: 'Ein Auto wird von 50 km/h auf 100 km/h schneller. Reaktionszeit und Straße bleiben gleich. Was passiert mit dem Bremsweg (ohne Reaktionsweg)?', zh: '一辆汽车的速度从 50 km/h 增加到 100 km/h，反应时间和路面不变。制动距离（不含反应距离）怎样变化？', en: 'A car goes from 50 km/h to 100 km/h. Reaction time and road stay the same. What happens to the braking distance (without the reaction distance)?' },
      options: [
        { de: 'Er wird viermal so lang.', zh: '变成四倍。', en: 'It becomes four times as long.' },
        { de: 'Er wird doppelt so lang.', zh: '变成两倍。', en: 'It becomes twice as long.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird achtmal so lang.', zh: '变成八倍。', en: 'It becomes eight times as long.' }
      ],
      answer: 0,
      explain: { de: 'Der Bremsweg ist proportional zu v². 2² = 4, also 12 m auf 48 m.', zh: '制动距离与 v² 成正比。2² = 4，所以 12 m 变成 48 m。', en: 'The braking distance is proportional to v². 2² = 4, so 12 m becomes 48 m.' }
    },
    {
      q: { de: 'Ein Auto fährt mit 50 km/h, Reaktionszeit 1 s. Verglichen wird eine trockene mit einer nassen Straße. Was ist auf der nassen Straße anders?', zh: '一辆汽车以 50 km/h 行驶，反应时间 1 s。比较干燥路面和潮湿路面。潮湿路面上有什么不同？', en: 'A car drives at 50 km/h, reaction time 1 s. A dry road is compared with a wet one. What is different on the wet road?' },
      options: [
        { de: 'Nur der Bremsweg ist länger.', zh: '只有制动距离变长。', en: 'Only the braking distance is longer.' },
        { de: 'Nur der Reaktionsweg ist länger.', zh: '只有反应距离变长。', en: 'Only the reaction distance is longer.' },
        { de: 'Beide Wege sind länger.', zh: '两段距离都变长。', en: 'Both distances are longer.' },
        { de: 'Beide Wege sind gleich.', zh: '两段距离都一样。', en: 'Both distances are the same.' }
      ],
      answer: 0,
      explain: { de: 'Der Reaktionsweg ist v · t_R und hängt nicht von der Straße ab (14 m). Nur die Bremsverzögerung sinkt, also wird der Bremsweg länger (19 m statt 12 m).', zh: '反应距离是 v · t_R，与路面无关（14 m）。只有制动减速度变小，所以制动距离变长（19 m，而不是 12 m）。', en: 'The reaction distance is v · t_R and does not depend on the road (14 m). Only the braking deceleration drops, so the braking distance gets longer (19 m instead of 12 m).' }
    }
  ],
  ledger: [
    { v: 14, calc: () => Math.round(50 / 3.6 * 1), note: 's_R at 50 km/h, 1 s (rounded)' },
    { v: 12, calc: () => Math.round((50 / 3.6) ** 2 / 16), note: 's_B at 50 km/h dry' },
    { v: 26, calc: () => Math.round(50 / 3.6 + (50 / 3.6) ** 2 / 16), note: 's_A at 50 km/h dry' },
    { v: 28, calc: () => Math.round(100 / 3.6 * 1), note: 's_R at 100 km/h, 1 s; also 50 km/h with 2 s' },
    { v: 48, calc: () => Math.round((100 / 3.6) ** 2 / 16), note: 's_B at 100 km/h dry' },
    { v: 76, calc: () => Math.round(100 / 3.6 + (100 / 3.6) ** 2 / 16), note: 's_A at 100 km/h dry' },
    { v: 40, calc: () => Math.round(50 / 3.6 * 2 + (50 / 3.6) ** 2 / 16), note: 's_A at 50 km/h, 2 s, dry' },
    { v: 19, calc: () => Math.round((50 / 3.6) ** 2 / 10), note: 's_B at 50 km/h wet' },
    { v: 33, calc: () => Math.round(50 / 3.6 + (50 / 3.6) ** 2 / 10), note: 's_A at 50 km/h wet' },
    { v: 8, calc: () => Math.round(30 / 3.6), note: 's_R at 30 km/h' },
    { v: 4, calc: () => Math.round((30 / 3.6) ** 2 / 16), note: 's_B at 30 km/h' },
    { v: 13, calc: () => Math.round(30 / 3.6 + (30 / 3.6) ** 2 / 16), note: 's_A at 30 km/h' },
    { v: 24, calc: () => 2 * 12, note: 'wrong doubling of 12 m' },
    { v: 13.9, calc: () => 50 / 3.6, note: '50 km/h in m/s' },
    { v: 27.8, calc: () => 100 / 3.6, note: '100 km/h in m/s' },
    { v: 771, calc: () => (100 / 3.6) ** 2, approx: true, note: 'v² at 100 km/h' },
    { v: 48.2, calc: () => (100 / 3.6) ** 2 / 16, note: 's_B at 100 km/h unrounded' },
    { v: 193, calc: () => (50 / 3.6) ** 2, approx: true, note: 'v² at 50 km/h' },
    { v: 19.3, calc: () => (50 / 3.6) ** 2 / 10, note: 's_B at 50 km/h wet unrounded' },
    { v: 8.3, calc: () => 30 / 3.6, note: 's_R at 30 km/h unrounded' },
    { v: 4.3, calc: () => (30 / 3.6) ** 2 / 16, note: 's_B at 30 km/h unrounded' },
    { v: 12.5, calc: () => 5 ** 2 / 2, note: 'emergency rule (v/10)^2/2 at 50' },
    { v: 4, calc: () => 100 / (2 * 3.6 ** 2), approx: true, note: 'a implied by (v/10)^2' },
    { v: 15, calc: () => 5 * 3, note: 'rule of thumb reaction part at 50' },
    { v: 25, calc: () => 5 ** 2, note: 'rule of thumb braking part at 50' },
    { v: 6.25, calc: () => 10 ** 2 / 16, note: 'quiz 1 s_B' },
    { v: 16, calc: () => 10 + 10 ** 2 / 16, approx: true, note: 'quiz 1 s_A (≈)' }
  ]
});
