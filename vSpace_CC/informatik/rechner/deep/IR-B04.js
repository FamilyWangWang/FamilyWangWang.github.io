/* IR-B04 · Wissen: Regelkreise */
Lab.deep({
  id: 'IR-B04',
  lead: {
    de: 'Kein Plan ist perfekt, und keine Maschine ist es auch. Wer aber ständig nachsieht und nachbessert, kommt trotzdem an.',
    zh: '没有完美的计划，也没有完美的机器。但只要不断查看、不断修正，照样能到达目的地。',
    en: 'No plan is perfect, and no machine is either. But whoever keeps looking and correcting gets there all the same.'
  },
  seen: {
    de: 'Der Roboter mit dem etwas zu kleinen Rad, jeweils nach etwa 8 Sekunden:\n\n<table><tr><th>Regel</th><th>reagiert nach</th><th>größter Abstand von der Linie</th></tr><tr><td>nach Plan</td><td>gar nicht</td><td>63 cm</td></tr><tr><td>ganz links / ganz rechts</td><td>0,1 s</td><td>19 cm</td></tr><tr><td>je weiter weg, desto stärker</td><td>0,1 s</td><td>9 cm</td></tr><tr><td>je weiter weg, desto stärker</td><td>0,3 s</td><td>56 cm</td></tr></table>',
    zh: '那只轮子略小的机器人，每次行驶约 8 秒：\n\n<table><tr><th>规则</th><th>反应时间</th><th>离线最远</th></tr><tr><td>按计划</td><td>没有反应</td><td>63 cm</td></tr><tr><td>全左 / 全右</td><td>0.1 s</td><td>19 cm</td></tr><tr><td>偏得越远转得越多</td><td>0.1 s</td><td>9 cm</td></tr><tr><td>偏得越远转得越多</td><td>0.3 s</td><td>56 cm</td></tr></table>',
    en: 'The robot with the wheel that is slightly too small, after about 8 seconds each time:\n\n<table><tr><th>rule</th><th>reacts after</th><th>largest distance from the line</th></tr><tr><td>by plan</td><td>not at all</td><td>63 cm</td></tr><tr><td>hard left / hard right</td><td>0.1 s</td><td>19 cm</td></tr><tr><td>the further off, the harder</td><td>0.1 s</td><td>9 cm</td></tr><tr><td>the further off, the harder</td><td>0.3 s</td><td>56 cm</td></tr></table>'
  },
  why: {
    de: '**Warum wird der kleine Fehler beim Plan so groß?** Das kleinere Rad dreht den Roboter jede Sekunde ein Stückchen zur Seite. Das ist fast nichts. Aber er fährt dann schräg weiter, und auf der schrägen Strecke kommt die nächste Abweichung dazu. Fehler, die niemand bemerkt, sammeln sich an.\n\n**Warum braucht der Sensor den Grund nicht zu kennen?** Er misst nur das Ergebnis: Wie weit bin ich neben der Linie? Ob ein Rad zu klein ist, der Boden rutscht oder jemand geschubst hat, ist gleich. Die Antwort ist immer dieselbe: zurück zur Linie. Das macht so einen [[regelkreis|Regelkreis]] unempfindlich gegen Überraschungen.\n\n**Wie sieht der Roboter die Linie?** Unter ihm sitzt eine Lampe und daneben ein Lichtsensor. Weißer Boden wirft viel Licht zurück, schwarzer wenig. Mit mehreren Sensoren nebeneinander weiß er auch, auf welcher Seite die Linie liegt und wie weit weg.\n\n**Warum schlängelt er sich bei der groben Regel?** Sie kennt nur „voll nach links“ und „voll nach rechts“. Auch wenn er nur einen Millimeter daneben ist, reißt er das Lenkrad herum und schießt über das Ziel hinaus. „Geradeaus“ kommt in seiner Regel gar nicht vor.\n\n**Warum hilft „je weiter weg, desto stärker“?** Nahe an der Linie lenkt er nur noch sanft und gleitet auf sie zu. So machst du es auch, wenn du ein Glas unter dem Wasserhahn füllst: Kurz vor dem Rand drehst du langsam zu.\n\n**Warum ist Warten so gefährlich?** Wer nach alten Nachrichten lenkt, lenkt falsch. In 0,3 Sekunden ist der Roboter 21 cm weit gefahren. Meldet der Sensor „du bist links“, ist er vielleicht schon rechts und dreht trotzdem weiter nach rechts. Der Fehler wird verstärkt statt verkleinert.\n\n**Was kann man dagegen tun?** Schneller messen, langsamer fahren oder sanfter lenken. Gute Regler schauen auch darauf, wie schnell sich der Abstand gerade ändert. Nähert er sich der Linie schon flott, nehmen sie vorsorglich Druck weg.',
    zh: '**按计划走时，小误差为什么变得这么大？** 较小的轮子让机器人每秒偏转一点点，几乎可以忽略。但它随后就斜着走，在斜的路上又加进下一次偏差。没人发现的误差会越积越多。\n\n**传感器为什么不需要知道原因？** 它只测结果：我离线有多远？是轮子太小、地面打滑，还是有人推了一下，都无所谓。对策总是一样：回到线上。所以[[regelkreis|控制回路]]不怕意外。\n\n**机器人怎样看见线？** 它下面有一盏灯，旁边有一个光传感器。白色地面反射的光多，黑色的少。并排装几个传感器，它还能知道线在哪一边、离得多远。\n\n**用粗糙的规则，它为什么扭来扭去？** 这条规则只认识“向左打满”和“向右打满”。哪怕只偏一毫米，它也猛打方向盘，结果冲过了头。它的规则里根本没有“直走”。\n\n**“偏得越远转得越多”为什么有用？** 靠近线时，它只轻轻转向，慢慢滑过去。你在水龙头下接水时也是这样：快满时就慢慢关小。\n\n**为什么延迟这么危险？** 按旧消息来转向，就会转错。0.3 秒里机器人已经开出 21 cm。传感器报告“你在左边”时，它可能已经在右边了，却还继续往右转。误差不是变小，而是被放大。\n\n**有什么办法？** 测得更快，开得更慢，或转得更轻。好的控制器还会看距离变化得有多快。如果已经在快速靠近线，就提前松一点。',
    en: '**Why does the small error become so large with the plan?** The smaller wheel turns the robot a tiny bit to the side every second. That is almost nothing. But then it drives on at an angle, and on the slanting stretch the next deviation is added. Errors that nobody notices pile up.\n\n**Why does the sensor not need to know the reason?** It measures only the result: how far am I from the line? Whether a wheel is too small, the floor is slippery or someone gave a push makes no difference. The answer is always the same: back to the line. This makes such a [[regelkreis|control loop]] insensitive to surprises.\n\n**How does the robot see the line?** Under it there is a lamp and next to it a light sensor. White floor throws back much light, black floor little. With several sensors side by side it also knows on which side the line is and how far away.\n\n**Why does it snake with the rough rule?** This rule knows only "fully left" and "fully right". Even if it is only a millimetre off, it wrenches the steering wheel round and overshoots the target. "Straight ahead" does not occur in its rule at all.\n\n**Why does "the further off, the harder" help?** Close to the line it steers only gently and glides towards it. You do the same when you fill a glass under the tap: just before the rim you turn it off slowly.\n\n**Why is waiting so dangerous?** Whoever steers by old news steers wrongly. In 0.3 seconds the robot has driven 21 cm. When the sensor reports "you are on the left", it may already be on the right and still goes on turning right. The error is made larger instead of smaller.\n\n**What can be done about it?** Measure faster, drive more slowly or steer more gently. Good controllers also look at how fast the distance is changing at the moment. If the robot is already approaching the line quickly, they ease off as a precaution.'
  },
  formula: {
    intro: { de: 'Die feine Regel in einer Zeile:', zh: '细的规则写成一行：', en: 'The fine rule in one line:' },
    eq: { de: 'Lenkung = Stärke · Abstand', zh: '转向 = 力度 · 距离', en: 'steering = strength · distance' },
    read: { de: 'Doppelt so weit daneben heißt: doppelt so stark zurücklenken.', zh: '偏离两倍远，就用两倍的力度转回去。', en: 'Twice as far off means: steer back twice as hard.' },
    symbols: [
      [{ de: 'Abstand', zh: '距离', en: 'distance' }, { de: 'wie weit der Sensor neben der Linie ist', zh: '传感器离线有多远', en: 'how far the sensor is from the line' }],
      [
        { de: 'Stärke', zh: '力度', en: 'strength' },
        { de: 'eine feste Zahl, die man durch Probieren findet', zh: '通过试验找到的固定数', en: 'a fixed number that is found by trying' }
      ]
    ],
    example: {
      de: 'Eine Heizung soll 20 °C halten. Sie heizt mit 500 Watt für jedes Grad, das fehlt, höchstens mit 2000 Watt.\n\n1. Morgens sind es 14 °C. Es fehlen 6 Grad: 6 · 500 = 3000, also Höchstleistung 2000 Watt\n\n2. Bei 17 °C fehlen 3 Grad: 3 · 500 = 1500 Watt\n\n3. Bei 19 °C: 1 · 500 = 500 Watt\n\n4. Bei 20 °C: 0 Watt\n\nJe näher das Ziel, desto sanfter.',
      zh: '暖气要保持 20 °C。每差一度，就用 500 瓦加热，最多 2000 瓦。\n\n1. 早上是 14 °C，差 6 度：6 · 500 = 3000，所以用最大功率 2000 瓦\n\n2. 17 °C 时差 3 度：3 · 500 = 1500 瓦\n\n3. 19 °C 时：1 · 500 = 500 瓦\n\n4. 20 °C 时：0 瓦\n\n离目标越近，动作越轻。',
      en: 'A heater is to keep 20 °C. It heats with 500 watts for every degree that is missing, with 2000 watts at most.\n\n1. In the morning it is 14 °C. 6 degrees are missing: 6 · 500 = 3000, so full power 2000 watts\n\n2. At 17 °C 3 degrees are missing: 3 · 500 = 1500 watts\n\n3. At 19 °C: 1 · 500 = 500 watts\n\n4. At 20 °C: 0 watts\n\nThe closer the target, the more gently.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je stärker man gegenlenkt, desto besser.“', zh: '“修正得越猛越好。”', en: '"The harder you steer against it, the better."' },
      fix: {
        de: 'Zu stark heißt: über das Ziel hinaus, dann wieder zurück. Der Roboter schaukelt sich auf.',
        zh: '太猛就会冲过头，再猛地拉回来，机器人越摆越大。',
        en: 'Too hard means: past the target, then back again. The robot swings more and more.'
      }
    },
    {
      claim: { de: '„Mit einem genauen Plan braucht man keinen Sensor.“', zh: '“计划够精确就不需要传感器。”', en: '"With an exact plan you need no sensor."' },
      fix: { de: 'Der Plan war hier genau. Falsch war nur ein Rad.', zh: '这里的计划就很精确，出问题的只是一只轮子。', en: 'The plan was exact here. Only a wheel was wrong.' }
    },
    {
      claim: { de: '„Der Sensor macht den Roboter fehlerfrei.“', zh: '“有了传感器，机器人就没有误差了。”', en: '"The sensor makes the robot free of errors."' },
      fix: {
        de: 'Er weicht weiter ab, aber jede Abweichung wird gleich wieder verkleinert.',
        zh: '它仍会偏离，只是每次偏离都马上被缩小。',
        en: 'It still deviates, but every deviation is made smaller again straight away.'
      }
    }
  ],
  life: {
    de: '**Selbst versuchen.** Geh mit geschlossenen Augen 20 Schritte geradeaus, auf einer freien Wiese und mit Begleitung. Schau dann, wo du gelandet bist. Wiederhole es mit offenen Augen.\n\n**Dusche.** Achte darauf, wie lange es dauert, bis das Wasser auf den Hahn reagiert. Drehe nur ein kleines Stück und warte.\n\n**In dir.** Wird dir zu warm, schwitzt du. Wird dir kalt, zitterst du. Dein Körper misst und regelt ständig.\n\n**Besenstiel.** Balanciere einen Besen auf der Hand. Ein langer Stiel ist leichter als ein kurzer Bleistift: Er kippt langsamer, und du hast mehr Zeit zu reagieren.',
    zh: '**自己试试。** 在空旷的草地上，有人陪着，闭上眼睛直走 20 步，看看你到了哪里。再睁着眼睛走一次。\n\n**洗澡。** 留意水温要多久才对水龙头作出反应。只拧一点点，然后等一等。\n\n**你的身体。** 热了就出汗，冷了就发抖。你的身体一直在测量和调节。\n\n**扫帚杆。** 用手掌顶着一把扫帚保持平衡。长杆比短铅笔容易：它倒得慢，你有更多时间反应。',
    en: '**Try it yourself.** Walk 20 steps straight ahead with your eyes closed, on an open meadow and with someone beside you. Then look where you have ended up. Repeat it with your eyes open.\n\n**Shower.** Notice how long it takes until the water reacts to the tap. Turn it only a little and wait.\n\n**Inside you.** If you get too warm, you sweat. If you get cold, you shiver. Your body measures and controls all the time.\n\n**Broomstick.** Balance a broom on your hand. A long stick is easier than a short pencil: it tips more slowly, and you have more time to react.'
  },
  quiz: [
    {
      q: { de: 'Was misst der Sensor beim Linienroboter?', zh: '沿线机器人的传感器测的是什么？', en: 'What does the sensor of the line robot measure?' },
      options: [
        { de: 'wie groß die Räder sind', zh: '轮子有多大', en: 'how large the wheels are' },
        { de: 'wie lang die Strecke noch ist', zh: '路还有多长', en: 'how long the route still is' },
        { de: 'wie weit er neben der Linie ist', zh: '它离线有多远', en: 'how far it is from the line' }
      ],
      answer: 2,
      explain: { de: 'Den Grund für die Abweichung kennt er nicht.', zh: '它不知道偏离的原因。', en: 'It does not know the reason for the deviation.' }
    },
    {
      q: {
        de: 'Die Heizung im Beispiel misst 18 °C. Mit wie viel Watt heizt sie?',
        zh: '例子里的暖气测到 18 °C。它用多少瓦加热？',
        en: 'The heater in the example measures 18 °C. With how many watts does it heat?'
      },
      options: [{ de: '1000 Watt', zh: '1000 瓦', en: '1000 watts' }, { de: '2000 Watt', zh: '2000 瓦', en: '2000 watts' }, { de: '500 Watt', zh: '500 瓦', en: '500 watts' }],
      answer: 0,
      explain: { de: '2 · 500 = 1000', zh: '2 · 500 = 1000', en: '2 · 500 = 1000' }
    },
    {
      q: {
        de: 'Ein Roboter auf dem Mars wird von der Erde gelenkt. Funksignale brauchen mehrere Minuten. Warum lenkt man ihn nicht wie ein Spielzeugauto?',
        zh: '火星上的机器人由地球控制，无线电信号要走好几分钟。为什么不能像遥控玩具车那样开它？',
        en: 'A robot on Mars is controlled from Earth. Radio signals take several minutes. Why is it not steered like a toy car?'
      },
      options: [
        { de: 'Weil Funk im Weltall nicht funktioniert.', zh: '因为太空中无线电不起作用。', en: 'Because radio does not work in space.' },
        { de: 'Weil jede Korrektur viel zu spät käme.', zh: '因为每次修正都会来得太晚。', en: 'Because every correction would come far too late.' },
        { de: 'Weil er zu schwer ist.', zh: '因为它太重。', en: 'Because it is too heavy.' }
      ],
      answer: 1,
      explain: { de: 'Er muss Hindernisse selbst erkennen und ausweichen.', zh: '它必须自己发现障碍并避开。', en: 'It has to recognise obstacles itself and avoid them.' }
    }
  ],
  ledger: [
    { v: 21, calc: () => 0.3 * 0.7 * 100, note: 'cm at 0.7 m/s' },
    { v: 3000, calc: () => 6 * 500, note: '' },
    { v: 1500, calc: () => 3 * 500, note: '' },
    { v: 500, calc: () => 1 * 500, note: '' },
    { v: 1000, calc: () => 2 * 500, note: '' },
    { v: 6, calc: () => 20 - 14, note: '' },
    { v: 3, calc: () => 20 - 17, note: '' }
  ]
});
