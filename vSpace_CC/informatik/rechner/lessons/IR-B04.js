/* IR-B04 · Der Roboter auf der Linie: messen und nachsteuern / 沿线行驶的机器人：测量与修正 / The robot on the line: measuring and correcting */
Lab.lesson({
  id: 'IR-B04',
  requires: [{ src: 'sims/linie3d.js', module: true }],
  sim: () => Sims.linie3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { regel: 'blind', traege: 'kurz', weg: 0, reset: true, locked: ['regel', 'traege', 'weg'] },
      text: {
        de: 'Ein Roboter soll einer schwarzen Linie folgen. Man könnte ihm vorher genau sagen, wann er wie stark lenken muss: **nach Plan**.\n\nAber kein Roboter ist perfekt. Bei unserem ist ein Rad ein klein wenig kleiner als das andere.',
        zh: '机器人要沿着一条黑线走。可以事先准确告诉它，什么时候转多少：**按计划**行驶。\n\n但没有完美的机器人。我们这个有一只轮子比另一只稍微小一点。',
        en: 'A robot is to follow a black line. You could tell it exactly beforehand when to steer how strongly: **by plan**.\n\nBut no robot is perfect. In ours one wheel is a tiny bit smaller than the other.'
      }
    },
    {
      type: 'task',
      sim: { regel: 'blind', traege: 'kurz', weg: 0, reset: true, locked: ['regel', 'traege'] },
      text: { de: 'Lass ihn mit dem genauen Plan bis zum Ende fahren.', zh: '让它按精确的计划一直开到终点。', en: 'Let it drive to the end with the exact plan.' },
      goal: s => s.seen.includes('w:blind:kurz'),
      done: {
        de: 'Am Ende ist er über einen **halben Meter** daneben. Der Plan war richtig, aber der kleine Fehler am Rad hat sich aufgeschaukelt. Und der Roboter merkt nichts davon: Er schaut ja nicht hin.',
        zh: '到最后偏了**半米多**。计划没有错，但轮子的小误差越积越多。而机器人毫无察觉，因为它根本没有看。',
        en: 'In the end it is more than **half a metre** off. The plan was right, but the small error of the wheel added up. And the robot notices nothing: it does not look, after all.'
      }
    },
    {
      type: 'predict',
      sim: { regel: 'hart', traege: 'kurz', weg: 0, hide: true, locked: ['regel', 'traege', 'weg'] },
      text: {
        de: 'Jetzt bekommt er einen Sensor. Die Regel ist grob: **Links von der Linie: voll nach rechts. Rechts von der Linie: voll nach links.** Er reagiert nach 0,1 Sekunden. Wie sieht seine Spur aus?',
        zh: '现在给它装上传感器。规则很粗糙：**在线的左边：向右打满。在线的右边：向左打满。**它 0.1 秒后作出反应。它的轨迹会是什么样？',
        en: 'Now it gets a sensor. The rule is rough: **Left of the line: steer fully right. Right of the line: steer fully left.** It reacts after 0.1 seconds. What does its track look like?'
      },
      options: [
        { de: 'Sie liegt genau auf der Linie.', zh: '正好落在线上。', en: 'It lies exactly on the line.' },
        { de: 'Sie schlängelt sich um die Linie.', zh: '在线的两侧扭来扭去。', en: 'It snakes around the line.' },
        { de: 'Sie entfernt sich immer weiter von der Linie.', zh: '离线越来越远。', en: 'It moves further and further away from the line.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { regel: 'hart', traege: 'kurz', weg: 0, reset: true, locked: ['traege'] },
      text: {
        de: 'Fahre mit der groben Regel bis zum Ende. Nimm dann die feinere Regel: **je weiter weg, desto stärker**.',
        zh: '用粗糙的规则开到终点。然后换成更细的规则：**偏得越远，转得越多**。',
        en: 'Drive to the end with the rough rule. Then take the finer rule: **the further off, the harder**.'
      },
      goal: s => s.seen.includes('w:hart:kurz') && s.seen.includes('w:weich:kurz'),
      done: {
        de: 'Mit der groben Regel schlängelt er sich, bis zu 19 cm weit. Aber er findet immer zurück, trotz des falschen Rads! Mit der feinen Regel fährt er ruhig und bleibt unter 10 cm. Kleine Fehler brauchen nur kleine Korrekturen.',
        zh: '用粗糙的规则，它扭来扭去，最多偏 19 cm。但尽管轮子有毛病，它总能找回来！用细的规则，它开得平稳，偏离不到 10 cm。小的偏差只需要小的修正。',
        en: 'With the rough rule it snakes, up to 19 cm wide. But it always finds its way back, in spite of the faulty wheel! With the fine rule it drives calmly and stays below 10 cm. Small errors need only small corrections.'
      }
    },
    {
      type: 'predict',
      sim: { regel: 'weich', traege: 'lang', weg: 0, hide: true, locked: ['regel', 'traege', 'weg'] },
      text: {
        de: 'Die feine Regel bleibt. Aber der Roboter reagiert jetzt **langsamer**: erst nach 0,3 Sekunden. Tempo und Lenkstärke sind gleich. Was passiert?',
        zh: '细的规则不变，但机器人反应**变慢**了：0.3 秒后才动作。速度和转向力度都不变。会怎样？',
        en: 'The fine rule stays. But the robot now reacts **more slowly**: only after 0.3 seconds. Speed and steering strength are the same. What happens?'
      },
      options: [
        { de: 'Nichts Besonderes, er fährt nur etwas später los.', zh: '没什么，只是晚一点出发。', en: 'Nothing special, it only sets off a little later.' },
        { de: 'Er fährt noch ruhiger.', zh: '开得更平稳。', en: 'It drives even more calmly.' },
        { de: 'Er schwingt weit hin und her und kommt kaum voran.', zh: '左右大幅摆动，几乎不前进。', en: 'It swings far to and fro and hardly gets ahead.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { regel: 'weich', traege: 'kurz', weg: 0, reset: true, locked: ['regel'] },
      text: { de: 'Stelle die Reaktion auf **0,3 s** und fahre bis zum Ende.', zh: '把反应时间调到 **0.3 s**，开到终点。', en: 'Set the reaction to **0.3 s** and drive to the end.' },
      goal: s => s.seen.includes('w:weich:lang'),
      done: {
        de: 'Er lenkt immer nach dem, was vor 0,3 Sekunden war. Ist er längst über die Linie, lenkt er noch weiter in dieselbe Richtung. So wird jeder Schwung größer. Du kennst das von der Dusche: Das Wasser reagiert spät, und du drehst abwechselnd zu heiß und zu kalt.',
        zh: '它总是按 0.3 秒前的情况来转向。明明早就越过了线，还在往同一个方向转，于是摆动越来越大。洗澡时你也见过：水温反应慢，你就一会儿拧得太烫，一会儿拧得太凉。',
        en: 'It always steers by what was 0.3 seconds ago. When it has long crossed the line, it still steers further in the same direction. So every swing gets larger. You know this from the shower: the water reacts late, and you turn it too hot and too cold in turn.'
      }
    },
    {
      type: 'explain',
      sim: { regel: 'weich', traege: 'kurz', weg: 100 },
      text: {
        de: 'Messen, vergleichen, nachsteuern und wieder messen: Das ist ein **Regelkreis**. Der Fehler muss gar nicht bekannt sein. Es genügt, seine Wirkung zu sehen.\n\nSo hält der Backofen seine Temperatur, das Auto seinen Abstand und dein Körper seine 37 Grad. Auch du fährst so Rad: Mit geschlossenen Augen kämst du nicht weit.',
        zh: '测量、比较、修正，再测量：这就是**控制回路**。误差的原因根本不用知道，看到它的结果就够了。\n\n烤箱这样保持温度，汽车这样保持车距，你的身体这样保持 37 度。你骑车也是这样：闭上眼睛可骑不远。',
        en: 'Measure, compare, correct and measure again: this is a **control loop**. The error itself need not be known at all. It is enough to see its effect.\n\nThis is how the oven keeps its temperature, the car its distance and your body its 37 degrees. You ride a bicycle like this too: with your eyes closed you would not get far.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was hat ein Regelkreis, das der Plan nicht hat?', zh: '控制回路有而计划没有的是什么？', en: 'What does a control loop have that the plan does not have?' },
          options: [
            { de: 'Er misst ständig, ob das Ziel getroffen wird.', zh: '它不断测量是否达到目标。', en: 'It constantly measures whether the target is met.' },
            { de: 'Er kennt die Strecke schon vorher.', zh: '它事先就知道路线。', en: 'It knows the route beforehand.' },
            { de: 'Er fährt schneller.', zh: '它开得更快。', en: 'It drives faster.' }
          ],
          answer: 0,
          explain: { de: 'Das Ergebnis wirkt auf die Steuerung zurück.', zh: '结果会反过来影响操控。', en: 'The result acts back on the steering.' }
        },
        {
          q: {
            de: 'Ein Roboter mit langsamem Sensor schwingt hin und her. Was hilft am ehesten?',
            zh: '传感器反应慢的机器人左右摆动。什么最可能有用？',
            en: 'A robot with a slow sensor swings to and fro. What is most likely to help?'
          },
          options: [
            { de: 'schneller fahren', zh: '开得更快', en: 'driving faster' },
            { de: 'langsamer fahren', zh: '开得更慢', en: 'driving more slowly' },
            { de: 'stärker lenken', zh: '转向更猛', en: 'steering harder' }
          ],
          answer: 1,
          explain: { de: 'Dann kommt er in der Wartezeit nicht so weit.', zh: '这样在等待的时间里就不会跑太远。', en: 'Then it does not get so far in the waiting time.' }
        },
        {
          q: { de: 'Welches Gerät arbeitet **ohne** Regelkreis?', zh: '哪种设备**没有**控制回路？', en: 'Which device works **without** a control loop?' },
          options: [
            { de: 'ein Kühlschrank, der bei 7 Grad anspringt', zh: '到 7 度就启动的冰箱', en: 'a fridge that switches on at 7 degrees' },
            { de: 'ein Auto mit Abstandsautomatik', zh: '带自动跟车的汽车', en: 'a car that keeps its distance automatically' },
            { de: 'ein Toaster, der nach 2 Minuten ausgeht', zh: '2 分钟后就关掉的烤面包机', en: 'a toaster that switches off after 2 minutes' }
          ],
          answer: 2,
          explain: {
            de: 'Er zählt nur die Zeit. Ob das Brot braun ist, prüft er nicht.',
            zh: '它只计时，不检查面包有没有烤黄。',
            en: 'It only counts the time. It does not check whether the bread is brown.'
          }
        }
      ]
    }
  ]
});
