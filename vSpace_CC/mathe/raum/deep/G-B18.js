/* G-B18 · Wissen: Winkel zwischen den Uhrzeigern / 时针与分针的夹角 / Angle between the clock hands */
Lab.deep({
  id: 'G-B18',
  lead: {
    de: 'Beide Uhrzeiger drehen sich gleichmäßig, aber verschieden schnell. Wenn du für jeden Zeiger ausrechnest, **wie weit er sich von der 12 aus gedreht hat**, ist der Winkel zwischen ihnen einfach der Unterschied – und das klappt für jede Uhrzeit.',
    zh: '两根指针都匀速转动，但快慢不同。只要分别算出每根指针**从 12 起转过了多少度**，它们的夹角就是两者之差——任何时刻都行得通。',
    en: 'Both clock hands turn steadily, but at different speeds. If you work out for each hand **how far it has turned from the 12**, the angle between them is simply the difference – and that works for any time.'
  },
  seen: {
    de: `Im Labor siehst du eine Uhr mit einem kurzen, breiten **blauen Stundenzeiger** und einem langen, schmalen **orangen Minutenzeiger**. Zuerst stand sie auf 2:00 Uhr: Zwischen den Zeigern lagen zwei Stundenschritte, also 60°.

Dann hast du geschätzt, wie groß der Winkel um 3:30 Uhr ist. Es sind nicht 90° wie um 3:00 Uhr, sondern nur 75°.

In der ersten Aufgabe hast du mit dem Regler **Stunde** die zweite volle Stunde mit rechtem Winkel gesucht: 9:00 Uhr. In der zweiten hast du mit dem Regler **Minute** beobachtet, wie zwischen 3 und 4 Uhr der Minutenzeiger den Stundenzeiger einholt:

<table><tr><th>Uhrzeit</th><th>Winkel</th></tr><tr><td>3:00</td><td>90°</td></tr><tr><td>3:10</td><td>35°</td></tr><tr><td>3:15</td><td>7,5°</td></tr><tr><td>3:20</td><td>20°</td></tr><tr><td>3:30</td><td>75°</td></tr></table>

Der Winkel wird erst kleiner und dann wieder größer: Zwischen 3:15 und 3:20 Uhr hat der schnelle Zeiger den langsamen überholt.`,
    zh: `实验室里有一座钟：一根又短又宽的**蓝色时针**和一根又长又细的**橙色分针**。开始时是 2:00：两针相隔两个小时格，也就是 60°。

接着你猜了 3:30 时的夹角。它不像 3:00 时那样是 90°，而只有 75°。

第一个任务里，你用**小时**滑块找到了另一个成直角的整点：9:00。第二个任务里，你用**分钟**滑块观察了 3 点到 4 点之间分针怎样追上时针：

<table><tr><th>时刻</th><th>夹角</th></tr><tr><td>3:00</td><td>90°</td></tr><tr><td>3:10</td><td>35°</td></tr><tr><td>3:15</td><td>7.5°</td></tr><tr><td>3:20</td><td>20°</td></tr><tr><td>3:30</td><td>75°</td></tr></table>

夹角先变小，再变大：在 3:15 和 3:20 之间，快的指针超过了慢的指针。`,
    en: `In the lab you see a clock with a short, wide **blue hour hand** and a long, narrow **orange minute hand**. At first it showed 2:00: the hands were two hour steps apart, that is 60°.

Then you guessed the angle at 3:30. It is not 90° as at 3:00, but only 75°.

In the first task you used the **Hour** slider to find the other full hour with a right angle: 9:00. In the second you used the **Minute** slider to watch the minute hand catch up with the hour hand between 3 and 4 o'clock:

<table><tr><th>Time</th><th>Angle</th></tr><tr><td>3:00</td><td>90°</td></tr><tr><td>3:10</td><td>35°</td></tr><tr><td>3:15</td><td>7.5°</td></tr><tr><td>3:20</td><td>20°</td></tr><tr><td>3:30</td><td>75°</td></tr></table>

The angle first gets smaller and then larger again: between 3:15 and 3:20 the fast hand has overtaken the slow one.`
  },
  why: {
    de: `**Woher kommen die Zahlen?** Eine ganze Umdrehung ist ein Vollwinkel von 360°. Die 12 Zahlen teilen ihn in 12 gleiche Teile, also liegen zwischen zwei benachbarten Zahlen 360° : 12 = **30°**.

Der Minutenzeiger braucht für die 360° genau 60 Minuten. Weil er sich gleichmäßig dreht, schafft er in jeder Minute 360° : 60 = **6°**. Der Stundenzeiger kommt in 60 Minuten nur eine Zahl weiter: 30° : 60 = **0,5°** pro Minute.

**Warum nur 75° um 3:30 Uhr?** Miss beide Zeiger von der 12 aus, im Uhrzeigersinn. Der Minutenzeiger steht bei 30 · 6° = 180°. Der Stundenzeiger hat die 3 (90°) schon verlassen und ist 30 · 0,5° = 15° weitergerückt, also bei 105°. Der Unterschied ist 180° − 105° = **75°**.

**Wie zwei Läufer auf einer Rundbahn:** Um 3:00 Uhr hat der langsame Läufer (Stundenzeiger) 90° Vorsprung. Jede Minute holt der schnelle 6° − 0,5° = **5,5°** auf. Der Vorsprung ist also weg nach 90 : 5,5 ≈ 16,4 Minuten. Deshalb liegen die Zeiger etwa um 3:16 Uhr genau übereinander. In 5-Minuten-Schritten kannst du diesen Moment nicht einstellen, 3:15 Uhr liegt ihm am nächsten.`,
    zh: `**这些数从哪里来？** 转一整圈是 360° 的周角。12 个数字把它分成 12 等份，所以相邻两个数字之间是 360° ÷ 12 = **30°**。

分针转完 360° 正好用 60 分钟。它匀速转动，所以每分钟走 360° ÷ 60 = **6°**。时针 60 分钟才前进一个数字：30° ÷ 60 = 每分钟 **0.5°**。

**为什么 3:30 时只有 75°？** 从 12 起按顺时针方向量两根指针。分针在 30 · 6° = 180° 处。时针已经离开了 3（90°），又前进了 30 · 0.5° = 15°，所以在 105° 处。两者之差是 180° − 105° = **75°**。

**就像环形跑道上的两个跑步者：** 3:00 时，慢的那位（时针）领先 90°。快的那位每分钟追回 6° − 0.5° = **5.5°**。所以经过 90 ÷ 5.5 ≈ 16.4 分钟，领先就没有了。因此大约在 3:16，两针正好重合。按 5 分钟一档调不出这个时刻，最接近它的是 3:15。`,
    en: `**Where do the numbers come from?** One whole turn is a full angle of 360°. The 12 numbers split it into 12 equal parts, so two neighbouring numbers are 360° : 12 = **30°** apart.

The minute hand needs exactly 60 minutes for the 360°. It turns steadily, so every minute it covers 360° : 60 = **6°**. In 60 minutes the hour hand only moves on by one number: 30° : 60 = **0.5°** per minute.

**Why only 75° at 3:30?** Measure both hands clockwise from the 12. The minute hand is at 30 · 6° = 180°. The hour hand has already left the 3 (90°) and moved on by 30 · 0.5° = 15°, so it is at 105°. The difference is 180° − 105° = **75°**.

**Like two runners on a round track:** at 3:00 the slow runner (hour hand) is 90° ahead. Every minute the fast one gains 6° − 0.5° = **5.5°**. So the lead is gone after 90 : 5.5 ≈ 16.4 minutes. That is why the hands lie exactly on top of each other at about 3:16. In 5-minute steps you cannot set this moment; 3:15 is the closest.`
  },
  formula: {
    intro: {
      de: 'Für die Uhrzeit h:m steht der Stundenzeiger bei 30° · h + 0,5° · m und der Minutenzeiger bei 6° · m. Ziehst du das eine vom anderen ab, bleibt 30° · h − 5,5° · m. Die Betragsstriche sorgen dafür, dass nichts Negatives herauskommt.',
      zh: '在 h:m 这一时刻，时针位于 30° · h + 0.5° · m 处，分针位于 6° · m 处。两者相减得 30° · h − 5.5° · m。绝对值符号保证结果不是负数。',
      en: 'At the time h:m the hour hand is at 30° · h + 0.5° · m and the minute hand at 6° · m. Subtracting one from the other leaves 30° · h − 5.5° · m. The absolute value bars make sure nothing negative comes out.'
    },
    eq: { de: 'α = |30° · h − 5,5° · m|', zh: 'α = |30° · h − 5.5° · m|', en: 'α = |30° · h − 5.5° · m|' },
    read: {
      de: 'Alpha gleich Betrag von 30 Grad mal h minus 5,5 Grad mal m. Ist das Ergebnis größer als 180°, nimmst du 360° minus dieses Ergebnis.',
      zh: 'α 等于 30 度乘 h 减 5.5 度乘 m 的绝对值。如果结果大于 180°，就用 360° 减去它。',
      en: 'Alpha equals the absolute value of 30 degrees times h minus 5.5 degrees times m. If the result is larger than 180°, take 360° minus that result.'
    },
    symbols: [
      ['α', { de: 'Winkel zwischen den Zeigern in Grad (°), von 0° bis 180°', zh: '两针夹角，单位度（°），从 0° 到 180°', en: 'angle between the hands in degrees (°), from 0° to 180°' }],
      ['h', { de: 'Stunde auf dem Zifferblatt (1 bis 12)', zh: '钟面上的小时（1 到 12）', en: 'hour on the clock face (1 to 12)' }],
      ['m', { de: 'Minuten nach der vollen Stunde (0 bis 59)', zh: '整点过后的分钟数（0 到 59）', en: 'minutes past the full hour (0 to 59)' }]
    ],
    example: {
      de: `**3:20 Uhr:** |30° · 3 − 5,5° · 20| = |90° − 110°| = **20°**.

**9:00 Uhr:** |30° · 9 − 0°| = 270°. Das ist größer als 180°, also 360° − 270° = **90°**.`,
      zh: `**3:20：** |30° · 3 − 5.5° · 20| = |90° − 110°| = **20°**。

**9:00：** |30° · 9 − 0°| = 270°。它大于 180°，所以 360° − 270° = **90°**。`,
      en: `**3:20:** |30° · 3 − 5.5° · 20| = |90° − 110°| = **20°**.

**9:00:** |30° · 9 − 0°| = 270°. That is larger than 180°, so 360° − 270° = **90°**.`
    },
    deeper: {
      de: 'Wie oft liegen die Zeiger übereinander? Nach einem Treffen muss der Minutenzeiger eine ganze Runde Vorsprung herausholen: 360° : 5,5° pro Minute ≈ 65,5 Minuten. In 12 Stunden (720 Minuten) passt das genau 11-mal hinein, nicht 12-mal.',
      zh: '两针多久重合一次？重合之后，分针要再多走整整一圈：360° ÷（每分钟 5.5°）≈ 65.5 分钟。12 小时（720 分钟）里正好有 11 个这样的时间段，所以重合 11 次，而不是 12 次。',
      en: 'How often do the hands lie on top of each other? After one meeting the minute hand has to gain a whole lap: 360° : 5.5° per minute ≈ 65.5 minutes. This fits exactly 11 times into 12 hours (720 minutes), not 12 times.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Um 3:30 Uhr sind es 90°, denn der Stundenzeiger steht auf der 3 und der Minutenzeiger auf der 6.“', zh: '“3:30 时是 90°，因为时针指着 3，分针指着 6。”', en: '"At 3:30 it is 90°, because the hour hand is on the 3 and the minute hand on the 6."' },
      fix: {
        de: 'Der Stundenzeiger springt nicht, er wandert ständig weiter. Um 3:30 Uhr steht er genau zwischen 3 und 4. Darum sind es nur 75°.',
        zh: '时针不是一跳一跳的，它一直在慢慢移动。3:30 时它正好在 3 和 4 中间，所以只有 75°。',
        en: 'The hour hand does not jump, it keeps moving all the time. At 3:30 it is exactly between 3 and 4. So the angle is only 75°.'
      }
    },
    {
      claim: { de: '„Um 3:15 Uhr liegen die Zeiger genau übereinander.“', zh: '“3:15 时两针正好重合。”', en: '"At 3:15 the hands are exactly on top of each other."' },
      fix: {
        de: 'Der Minutenzeiger steht auf der 3, der Stundenzeiger ist aber schon 7,5° weiter. Er wird erst etwa um 3:16 Uhr eingeholt.',
        zh: '分针指着 3，可时针已经超过 3 有 7.5° 了。大约到 3:16 分针才追上它。',
        en: 'The minute hand is on the 3, but the hour hand is already 7.5° further. It is only caught at about 3:16.'
      }
    },
    {
      claim: { de: '„Um 9:00 Uhr beträgt der Winkel zwischen den Zeigern 270°.“', zh: '“9:00 时两针的夹角是 270°。”', en: '"At 9:00 the angle between the hands is 270°."' },
      fix: {
        de: 'Zwei Zeiger bilden immer zwei Winkel, die zusammen 360° ergeben. Mit „dem Winkel zwischen den Zeigern“ meint man hier den kleineren: 360° − 270° = 90°.',
        zh: '两根指针总是分出两个角，加起来是 360°。这里说的“两针的夹角”指较小的那个：360° − 270° = 90°。',
        en: 'Two hands always form two angles that add up to 360°. Here "the angle between the hands" means the smaller one: 360° − 270° = 90°.'
      }
    },
    {
      claim: { de: '„Eine Minute sind 1°.“', zh: '“一分钟就是 1°。”', en: '"One minute is 1°."' },
      fix: {
        de: 'Das Zifferblatt hat 60 Minutenstriche, aber 360°. Jeder Minutenstrich entspricht also 6°. Der Stundenzeiger dreht sich in derselben Minute nur um 0,5°.',
        zh: '钟面有 60 个分钟格，而周角是 360°。所以每个分钟格是 6°。同样的一分钟里，时针只转 0.5°。',
        en: 'The face has 60 minute marks but 360°. So each minute mark stands for 6°. In the same minute the hour hand turns only 0.5°.'
      }
    }
  ],
  life: {
    de: `**Richtungen ansagen:** „Vogel auf 3 Uhr!“ heißt: 90° rechts von deiner Blickrichtung, denn die 12 steht für „geradeaus“. So lassen sich Richtungen schnell beschreiben.

**Im Uhrwerk:** In einer üblichen Zeigeruhr sind beide Zeiger durch Zahnräder verbunden. Während sich der Stundenzeiger einmal herumdreht, macht der Minutenzeiger 12 Runden. Deshalb wandert der Stundenzeiger auch zwischen den Zahlen weiter.

Als Nächstes geht es um Winkel in Figuren: in der Lektion **Die Winkelsumme im Vieleck**.`,
    zh: `**报方向：** “3 点钟方向有只鸟！”意思是：在你视线方向右边 90°，因为 12 点代表“正前方”。这样描述方向又快又清楚。

**钟表内部：** 普通指针式钟表的两根指针由齿轮连在一起。时针转一圈，分针转 12 圈。所以时针在两个数字之间也在不停移动。

下一课讨论图形中的角：**多边形的内角和**。`,
    en: `**Calling out directions:** "Bird at 3 o'clock!" means 90° to the right of where you are looking, because 12 stands for "straight ahead". It is a quick way to describe directions.

**Inside the clock:** in an ordinary analogue clock the two hands are linked by gear wheels. While the hour hand goes round once, the minute hand goes round 12 times. That is why the hour hand also moves between the numbers.

Next we look at angles in shapes: in the lesson **The angle sum in a polygon**.`
  },
  quiz: [
    {
      q: { de: 'Um wie viel Grad dreht sich der Stundenzeiger in 40 Minuten?', zh: '时针 40 分钟转多少度？', en: 'By how many degrees does the hour hand turn in 40 minutes?' },
      options: [
        { de: '20°', zh: '20°', en: '20°' },
        { de: '40°', zh: '40°', en: '40°' },
        { de: '240°', zh: '240°', en: '240°' }
      ],
      answer: 0,
      explain: { de: '0,5° pro Minute: 40 · 0,5° = 20°. 240° schafft in dieser Zeit der Minutenzeiger.', zh: '每分钟 0.5°：40 · 0.5° = 20°。240° 是分针在这段时间里转过的角度。', en: '0.5° per minute: 40 · 0.5° = 20°. 240° is what the minute hand turns in this time.' }
    },
    {
      q: { de: 'Wie groß ist der kleinere Winkel zwischen den Zeigern um 1:20 Uhr?', zh: '1:20 时两针之间较小的夹角是多少？', en: 'How large is the smaller angle between the hands at 1:20?' },
      options: [
        { de: '80°', zh: '80°', en: '80°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '120°', zh: '120°', en: '120°' }
      ],
      answer: 0,
      explain: { de: 'Stundenzeiger: 30° + 20 · 0,5° = 40°. Minutenzeiger: 20 · 6° = 120°. Unterschied: 80°. Bei 90° hat man vergessen, dass der Stundenzeiger weiterwandert.', zh: '时针：30° + 20 · 0.5° = 40°。分针：20 · 6° = 120°。相差 80°。答 90° 是忘了时针也在移动。', en: 'Hour hand: 30° + 20 · 0.5° = 40°. Minute hand: 20 · 6° = 120°. Difference: 80°. Getting 90° means forgetting that the hour hand moves on.' }
    },
    {
      q: { de: 'Um wie viel Grad ändert sich der Winkel zwischen den Zeigern in jeder Minute, solange sie sich nicht treffen und der Winkel unter 180° bleibt?', zh: '只要两针没有相遇、夹角也保持小于 180°，它们的夹角每分钟变化多少度？', en: 'As long as the hands do not meet and the angle stays below 180°, by how many degrees does it change each minute?' },
      options: [
        { de: '5,5°', zh: '5.5°', en: '5.5°' },
        { de: '6°', zh: '6°', en: '6°' },
        { de: '6,5°', zh: '6.5°', en: '6.5°' }
      ],
      answer: 0,
      explain: { de: 'Beide Zeiger drehen in dieselbe Richtung. Es zählt der Unterschied: 6° − 0,5° = 5,5°.', zh: '两针朝同一方向转，起作用的是两者之差：6° − 0.5° = 5.5°。', en: 'Both hands turn the same way, so what counts is the difference: 6° − 0.5° = 5.5°.' }
    }
  ],
  ledger: [
    { v: 60, calc: () => 2 * 30, note: 'angle at 2:00' },
    { v: 75, calc: () => Math.abs(90 - 5.5 * 30), note: 'angle at 3:30' },
    { v: 90, calc: () => 360 - 30 * 9, note: 'angle at 9:00 (also 3:00)' },
    { v: 35, calc: () => Math.abs(90 - 5.5 * 10), note: 'angle at 3:10' },
    { v: 7.5, calc: () => Math.abs(90 - 5.5 * 15), note: 'angle at 3:15' },
    { v: 20, calc: () => Math.abs(90 - 5.5 * 20), note: 'angle at 3:20' },
    { v: 30, calc: () => 360 / 12, note: 'degrees per hour step' },
    { v: 6, calc: () => 360 / 60, note: 'minute hand per minute' },
    { v: 0.5, calc: () => 30 / 60, note: 'hour hand per minute' },
    { v: 180, calc: () => 30 * 6, note: 'minute hand at :30' },
    { v: 15, calc: () => 30 * 0.5, note: 'hour hand advance in 30 min' },
    { v: 105, calc: () => 90 + 15, note: 'hour hand at 3:30' },
    { v: 5.5, calc: () => 6 - 0.5, note: 'relative speed per minute' },
    { v: 16.4, calc: () => 90 / 5.5, note: 'minutes after 3:00 to overlap' },
    { v: 270, calc: () => 30 * 9, note: 'raw value at 9:00' },
    { v: 65.5, calc: () => 360 / 5.5, note: 'time between overlaps in min' },
    { v: 11, calc: () => 720 / (360 / 5.5), note: 'overlaps in 12 h' },
    { v: 720, calc: () => 12 * 60, note: 'minutes in 12 h' },
    { v: 20, calc: () => 40 * 0.5, note: 'quiz 1' },
    { v: 240, calc: () => 40 * 6, note: 'quiz 1 wrong option' },
    { v: 40, calc: () => 30 + 20 * 0.5, note: 'quiz 2 hour hand' },
    { v: 120, calc: () => 20 * 6, note: 'quiz 2 minute hand' },
    { v: 80, calc: () => 120 - 40, note: 'quiz 2 result' },
    { v: 110, calc: () => 5.5 * 20, note: '5.5 · 20 in example' },
    { v: 16, calc: () => Math.round(90 / 5.5), note: 'overlap at about 3:16' }
  ]
});
