/* TM-C02 · Die Pendeluhr: Zeit in kleinen Portionen / 摆钟：把时间分成小份 / The pendulum clock: time in small portions */
Lab.lesson({
  id: 'TM-C02',
  requires: [{ src: 'sims/uhr3d.js', module: true }],
  sim: () => Sims.uhr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'hemmung', anker: 'ohne', laenge: 50, kg: 1, reset: true, locked: ['anker', 'laenge', 'kg'] },
      text: {
        de: 'Ein Gewicht zieht an einer Schnur und dreht ein Zahnrad. Das ist der Antrieb einer alten Standuhr.\n\nNur leider: Das Gewicht saust hinunter, und das Rad wird immer schneller. So lässt sich keine Zeit messen. Es fehlt etwas, das dem Rad immer nur **ein kleines Stück** erlaubt.',
        zh: '一个重锤拉着绳子，带动齿轮。这就是老式落地钟的动力。\n\n可惜重锤会直往下掉，轮子越转越快，这样没法计时。缺少一个东西，让轮子每次只能走**一小步**。',
        en: 'A weight pulls on a cord and turns a toothed wheel. This is the drive of an old grandfather clock.\n\nUnfortunately the weight rushes down and the wheel gets faster and faster. Time cannot be measured like this. Something is missing that allows the wheel only **one small step** at a time.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'hemmung', anker: 'ohne', laenge: 50, kg: 1, reset: true, locked: ['kg', 'laenge'] },
      text: {
        de: 'Baue **Anker und Pendel** ein und sieh genau hin: Was tut der Anker, wenn das Pendel hin und her schwingt?',
        zh: '装上**擒纵叉和摆**，仔细看：摆来回摆动时，擒纵叉在做什么？',
        en: 'Fit the **anchor and pendulum** and look closely: what does the anchor do when the pendulum swings to and fro?'
      },
      goal: s => s.seen.includes('l:50:1'),
      done: {
        de: 'Tick, tack: Bei jedem Schwung lässt der Anker einen halben Zahn durch und fängt das Rad gleich wieder. Einmal hin und her ist genau **ein Zahn**. Das Rad hat 30 Zähne, also braucht es 30 ganze Schwingungen für eine Runde. Diesen Mechanismus nennt man **Hemmung**.',
        zh: '滴，答：每摆一下，擒纵叉就放过半个齿，又马上把轮子卡住。一个来回正好**一个齿**。轮子有 30 个齿，所以转一圈要 30 次完整的摆动。这个机构叫做**擒纵机构**。',
        en: 'Tick, tock: with every swing the anchor lets half a tooth through and catches the wheel again at once. Once to and fro is exactly **one tooth**. The wheel has 30 teeth, so it needs 30 complete swings for one round. This mechanism is called an **escapement**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hemmung', anker: 'mit', laenge: 50, kg: 2, hide: true, locked: ['anker', 'laenge', 'kg'] },
      text: {
        de: 'Die Uhr geht zu langsam. Jemand schlägt vor, das **Antriebsgewicht zu verdoppeln**: 2 kg statt 1 kg. Was bringt das?',
        zh: '钟走慢了。有人建议把**驱动重锤加倍**：用 2 kg 代替 1 kg。这样会怎样？',
        en: 'The clock is running slow. Someone suggests **doubling the driving weight**: 2 kg instead of 1 kg. What does this do?'
      },
      options: [
        { de: 'Sie geht doppelt so schnell.', zh: '走得快一倍。', en: 'It runs twice as fast.' },
        { de: 'Sie geht praktisch gleich schnell.', zh: '快慢几乎不变。', en: 'It runs at practically the same speed.' },
        { de: 'Sie bleibt stehen.', zh: '停下来。', en: 'It stops.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'hemmung', anker: 'mit', laenge: 50, kg: 1, reset: true, locked: ['anker'] },
      text: {
        de: 'Probiere das Gewicht mit **2 kg** aus. Verändere dann die **Länge des Pendels**, bis das Rad für eine Runde möglichst genau **60 Sekunden** braucht.',
        zh: '试试 **2 kg** 的重锤。然后改变**摆长**，让轮子转一圈尽可能准确地用 **60 秒**。',
        en: 'Try the weight with **2 kg**. Then change the **length of the pendulum** until the wheel needs as exactly as possible **60 seconds** for one round.'
      },
      goal: s => s.seen.some(x => /^l:\d+:2$/.test(x)) && s.seen.some(x => /^l:99:/.test(x)),
      done: {
        de: 'Das Gewicht liefert nur die Kraft. Den Takt gibt allein das Pendel. Bei **99 cm** dauert einmal hin und her 2 Sekunden, und 30 · 2 = 60 Sekunden. Setzt man einen Zeiger auf dieses Rad, hat man einen Sekundenzeiger. Deshalb sind Standuhren so hoch!',
        zh: '重锤只提供动力，节拍完全由摆决定。摆长 **99 cm** 时，一个来回是 2 秒，30 · 2 = 60 秒。在这个轮子上装一根针，就是秒针。所以落地钟才那么高！',
        en: 'The weight only supplies the force. The pendulum alone sets the beat. At **99 cm** once to and fro takes 2 seconds, and 30 · 2 = 60 seconds. If you put a hand on this wheel, you have a second hand. That is why grandfather clocks are so tall!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'raeder', z: 56, hide: true, locked: ['z'] },
      text: {
        de: 'Das Sekundenrad dreht sich einmal pro Minute. Der **Minutenzeiger** soll 60-mal langsamer sein. Ein kleines Rad mit 8 Zähnen treibt ein großes mit 56 Zähnen an. Um wie viel wird es dadurch langsamer?',
        zh: '秒轮每分钟转一圈，**分针**要慢 60 倍。一个 8 齿的小齿轮带动一个 56 齿的大齿轮。这样会慢多少倍？',
        en: 'The second wheel turns once a minute. The **minute hand** is to be 60 times slower. A small wheel with 8 teeth drives a large one with 56 teeth. By how much does this make it slower?'
      },
      options: [{ de: '7-mal', zh: '7 倍', en: '7 times' }, { de: '48-mal', zh: '48 倍', en: '48 times' }, { de: '56-mal', zh: '56 倍', en: '56 times' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'raeder', z: 48, reset: true },
      text: {
        de: 'Zwei Stufen hintereinander: Das grüne Rad kannst du wählen, das blaue hat 60 Zähne. Die kleinen Räder haben je 8 Zähne. Finde das grüne Rad, mit dem der Minutenzeiger genau **60 Minuten** braucht.',
        zh: '两级串联：绿色齿轮由你选择，蓝色齿轮有 60 个齿，两个小齿轮都是 8 个齿。找出让分针正好走 **60 分钟**的绿色齿轮。',
        en: 'Two stages one after the other: you can choose the green wheel, the blue one has 60 teeth. The small wheels have 8 teeth each. Find the green wheel with which the minute hand needs exactly **60 minutes**.'
      },
      goal: s => s.seen.includes('z:64'),
      done: {
        de: '64 Zähne: Die erste Stufe macht 64 : 8 = 8-mal langsamer, die zweite 60 : 8 = 7,5-mal. Zusammen 8 · 7,5 = 60. Hintereinander geschaltete Stufen werden **multipliziert**. Für den Stundenzeiger kommt noch einmal 12 dazu.',
        zh: '64 齿：第一级慢 64 : 8 = 8 倍，第二级慢 60 : 8 = 7.5 倍。合起来 8 · 7.5 = 60。串联的各级要**相乘**。时针还要再慢 12 倍。',
        en: '64 teeth: the first stage makes it 64 : 8 = 8 times slower, the second 60 : 8 = 7.5 times. Together 8 · 7.5 = 60. Stages one after the other are **multiplied**. For the hour hand another 12 is added as a factor.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'hemmung', anker: 'mit', laenge: 99, kg: 1 },
      text: {
        de: 'Jede Uhr hat drei Teile: einen **Antrieb**, der Energie liefert, einen **Taktgeber**, der gleichmäßig schwingt, und ein **Zählwerk**, das die Schwingungen in Zeiger umrechnet.\n\nIn der Armbanduhr mit Batterie schwingt ein winziger Quarzkristall, 32 768-mal pro Sekunde. In Atomuhren sind es Atome. Das Prinzip ist seit über 300 Jahren dasselbe.',
        zh: '每一只钟表都有三部分：提供能量的**动力**，均匀振动的**节拍器**，还有把振动次数换算成指针的**计数装置**。\n\n电池手表里振动的是一小片石英晶体，每秒 32 768 次。原子钟里用的是原子。原理三百多年来都一样。',
        en: 'Every clock has three parts: a **drive** that supplies energy, a **timekeeper** that swings evenly, and a **counting mechanism** that converts the swings into hands.\n\nIn a battery wristwatch a tiny quartz crystal vibrates 32,768 times a second. In atomic clocks it is atoms. The principle has been the same for more than 300 years.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Pendeluhr geht nach, sie ist also zu langsam. Was tust du?',
            zh: '一座摆钟走慢了。你该怎么办？',
            en: 'A pendulum clock is losing time, so it is too slow. What do you do?'
          },
          options: [
            { de: 'das Pendel etwas kürzer machen', zh: '把摆调短一点', en: 'make the pendulum a little shorter' },
            { de: 'das Pendel etwas länger machen', zh: '把摆调长一点', en: 'make the pendulum a little longer' },
            { de: 'das Pendel schwerer machen', zh: '把摆加重', en: 'make the pendulum heavier' }
          ],
          answer: 0,
          explain: { de: 'Ein kürzeres Pendel schwingt schneller.', zh: '短的摆摆得更快。', en: 'A shorter pendulum swings faster.' }
        },
        {
          q: {
            de: 'Ein Rad mit 10 Zähnen treibt eines mit 50 an. Auf dessen Achse sitzt wieder eines mit 10, das eines mit 40 antreibt. Um wie viel wird es insgesamt langsamer?',
            zh: '一个 10 齿的齿轮带动 50 齿的，后者轴上又有一个 10 齿的，带动 40 齿的。总共慢多少倍？',
            en: 'A wheel with 10 teeth drives one with 50. On its axle sits another with 10, which drives one with 40. By how much does it become slower altogether?'
          },
          options: [{ de: '9-mal', zh: '9 倍', en: '9 times' }, { de: '20-mal', zh: '20 倍', en: '20 times' }, { de: '90-mal', zh: '90 倍', en: '90 times' }],
          answer: 1,
          explain: { de: '5 · 4 = 20', zh: '5 · 4 = 20', en: '5 · 4 = 20' }
        },
        {
          q: { de: 'Was tut die Hemmung?', zh: '擒纵机构起什么作用？', en: 'What does the escapement do?' },
          options: [
            { de: 'Sie treibt die Zeiger mit Strom an.', zh: '用电带动指针。', en: 'It drives the hands with electricity.' },
            { de: 'Sie bremst das Pendel, bis es steht.', zh: '把摆刹停。', en: 'It brakes the pendulum until it stops.' },
            {
              de: 'Sie lässt das Rad bei jedem Schwung nur ein kleines Stück weiter.',
              zh: '每摆一下，只让轮子前进一小步。',
              en: 'It lets the wheel move on only a small step with every swing.'
            }
          ],
          answer: 2,
          explain: { de: 'Nebenbei gibt sie dem Pendel jedes Mal einen kleinen Schubs.', zh: '顺便每次还轻轻推摆一下。', en: 'Along the way it gives the pendulum a small nudge each time.' }
        }
      ]
    }
  ]
});
