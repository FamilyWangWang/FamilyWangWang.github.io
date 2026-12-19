/* M-C17 · Wissen: Die Waage im Fahrstuhl / 电梯里的体重秤 / Scales in a lift */
Lab.deep({
  id: 'M-C17',
  lead: {
    de: 'Eine Personenwaage misst keine Masse, sondern die **Kraft**, mit der du auf sie drückst, und rechnet sie in Kilogramm um. Fährt der Fahrstuhl an oder bremst, ändert sich diese Kraft – obwohl deine [[masse]] gleich bleibt. Es gilt **F = m · (g + a)**.',
    zh: '体重秤测量的不是质量，而是你压在它上面的**力**，再把这个力换算成千克。电梯启动或刹车时，这个力会变——可你的[[masse]]并没有变。公式是 **F = m · (g + a)**。',
    en: 'Bathroom scales do not measure mass but the **force** with which you press on them, and convert it into kilograms. When the lift starts or brakes, this force changes – although your [[masse]] stays the same. The rule is **F = m · (g + a)**.'
  },
  seen: {
    de: `In der Simulation steht eine Person mit **50 kg** auf einer Waage im Fahrstuhl. Du hast die Beschleunigung a des Fahrstuhls verstellt; „aufwärts“ zählt positiv, „abwärts“ negativ. Die Waage rechnet dabei immer mit g = 9,81 m/s².

Bei a = 0 steht der Fahrstuhl oder fährt gleichmäßig: Die Waage zeigt 50 kg. Dann hast du verschiedene Werte eingestellt:

<table><tr><th>a</th><th>Bewegung</th><th>Anzeige</th></tr><tr><td>0 m/s²</td><td>Stillstand oder gleichmäßige Fahrt</td><td>50 kg</td></tr><tr><td>+2 m/s²</td><td>Anfahren aufwärts</td><td>60,2 kg</td></tr><tr><td>−1,5 m/s²</td><td>Anfahren abwärts</td><td>42,4 kg</td></tr><tr><td>−2 m/s²</td><td>Anfahren abwärts</td><td>39,8 kg</td></tr></table>

Zuerst solltest du vorhersagen, was beim Anfahren nach oben geschieht. Die Anzeige steigt über 50 kg. Dann hast du etwa 60 kg eingestellt und a = 2 m/s² gefunden. Danach hast du gesucht, wann die Anzeige zum ersten Mal unter 40 kg fällt: bei a = −2 m/s² (39,8 kg), eine Stufe davor (−1,5 m/s²) sind es noch 42,4 kg.

Die Person hat sich dabei nicht verändert. Nur die Beschleunigung wurde anders – und mit ihr die Anzeige.`,
    zh: `模拟里，一个 **50 kg** 的人站在电梯里的体重秤上。你调节了电梯的加速度 a；向上为正，向下为负。秤换算时始终使用 g = 9.81 m/s²。

a = 0 时，电梯静止或匀速运动：秤显示 50 kg。然后你设置了不同的值：

<table><tr><th>a</th><th>运动情况</th><th>读数</th></tr><tr><td>0 m/s²</td><td>静止或匀速运动</td><td>50 kg</td></tr><tr><td>+2 m/s²</td><td>向上启动</td><td>60.2 kg</td></tr><tr><td>−1.5 m/s²</td><td>向下启动</td><td>42.4 kg</td></tr><tr><td>−2 m/s²</td><td>向下启动</td><td>39.8 kg</td></tr></table>

一开始你要预测电梯向上启动时会怎样：读数会超过 50 kg。接着你把读数调到约 60 kg，找到 a = 2 m/s²。然后你找读数第一次低于 40 kg 的位置：在 a = −2 m/s² 时（39.8 kg），前一档（−1.5 m/s²）还有 42.4 kg。

这个人始终没有变，变的只是加速度——读数也随之改变。`,
    en: `In the simulation a person of **50 kg** stands on scales in a lift. You changed the lift's acceleration a; "upwards" counts as positive, "downwards" as negative. The scales always convert with g = 9.81 m/s².

At a = 0 the lift is at rest or moving steadily: the scales show 50 kg. Then you set different values:

<table><tr><th>a</th><th>Motion</th><th>Reading</th></tr><tr><td>0 m/s²</td><td>at rest or steady motion</td><td>50 kg</td></tr><tr><td>+2 m/s²</td><td>starting upwards</td><td>60.2 kg</td></tr><tr><td>−1.5 m/s²</td><td>starting downwards</td><td>42.4 kg</td></tr><tr><td>−2 m/s²</td><td>starting downwards</td><td>39.8 kg</td></tr></table>

First you predicted what happens when the lift starts upwards: the reading rises above 50 kg. Then you set about 60 kg and found a = 2 m/s². After that you looked for where the reading first drops below 40 kg: at a = −2 m/s² (39.8 kg); one step before (−1.5 m/s²) it is still 42.4 kg.

The person did not change at all. Only the acceleration changed – and with it the reading.`
  },
  why: {
    de: `Denk an die Kräfte auf die Person. Nach unten zieht die [[gewichtskraft]] F_G = m · g. Nach oben drückt die Waage mit der Kraft F_W. Die Person fährt mit dem Fahrstuhl mit, hat also dessen Beschleunigung a.

Nach dem zweiten newtonschen Gesetz ist die Gesamtkraft gleich m · a. Positiv ist hier „aufwärts“, also gilt F_W − m · g = m · a. Umgestellt: **F_W = m · (g + a)**.

Steht der Fahrstuhl oder fährt er gleichmäßig, ist a = 0, die Kräfte gleichen sich aus und die Waage trägt genau das Gewicht der Person. Fährt er nach oben an, muss die Waage mehr tragen: erst die Gewichtskraft, dazu noch die Kraft, die die Person beschleunigt. Fährt er nach unten an, muss sie weniger tragen: Ein Teil der Gewichtskraft „verbraucht“ sich dafür, die Person nach unten zu beschleunigen.

Die Anzeige selbst ist nur eine Umrechnung: Die Waage teilt die gemessene Kraft durch 9,81 N/kg. Sie „glaubt“ also immer, dass keine Beschleunigung da ist. Darum zeigt sie bei jeder Beschleunigung einen anderen Wert als die echte Masse.

Wichtig ist die **Richtung** der Beschleunigung, nicht die Richtung der Fahrt. Bremst ein Fahrstuhl auf der Abwärtsfahrt, wird er langsamer – seine Geschwindigkeit zeigt nach unten, die Beschleunigung nach oben. Also a > 0 und die Anzeige steigt.

Im Grenzfall fällt der Fahrstuhl frei (die Simulation geht nur bis a = ±3 m/s², das ist also eine Rechnung, kein Messwert aus dem Labor): a = −g, und F_W = m · (g − g) = 0. Die Waage drückt nicht mehr, sie zeigt 0 kg. Person, Waage und Fahrstuhl fallen gleich schnell, keiner stützt den anderen: [[freier_fall]]. Die Gewichtskraft ist dabei nicht verschwunden – sie wird nur nicht mehr gemessen.`,
    zh: `想一想作用在这个人身上的力。向下的是[[gewichtskraft]] F_G = m · g。向上，秤以力 F_W 推他。人随电梯一起运动，所以加速度就是电梯的加速度 a。

根据牛顿第二定律，合力等于 m · a。这里以向上为正，所以 F_W − m · g = m · a。整理得：**F_W = m · (g + a)**。

电梯静止或匀速运动时 a = 0，力相互平衡，秤恰好承受这个人的重力。电梯向上启动时，秤要承受更多：先要承受重力，再加上使人加速的力。电梯向下启动时，秤承受的更少：重力的一部分用来使人向下加速。

读数本身只是一种换算：秤把测得的力除以 9.81 N/kg。它始终“以为”没有加速度。所以只要有加速度，它的读数就和真实的质量不同。

关键是加速度的**方向**，而不是运动的方向。电梯向下运行时刹车，会变慢——速度向下，加速度向上。所以 a > 0，读数变大。

极端情况是电梯自由下落（模拟只能调到 a = ±3 m/s²，所以这是计算结果，不是实验室里的测量值）：a = −g，F_W = m · (g − g) = 0。秤不再受压，读数为 0 kg。人、秤和电梯以同样的速度下落，谁也不支撑谁：[[freier_fall]]。重力并没有消失——只是不再被测到。`,
    en: `Think about the forces on the person. Downwards pulls the [[gewichtskraft]] F_G = m · g. Upwards the scales push with the force F_W. The person travels with the lift, so has the lift's acceleration a.

By Newton's second law the net force equals m · a. Here "upwards" is positive, so F_W − m · g = m · a. Rearranged: **F_W = m · (g + a)**.

If the lift is at rest or moves steadily, a = 0, the forces balance and the scales carry exactly the person's weight. When the lift starts upwards, the scales must carry more: first the weight, plus the force that accelerates the person. When it starts downwards, they carry less: part of the weight is "used up" to accelerate the person downwards.

The reading itself is only a conversion: the scales divide the measured force by 9.81 N/kg. They always "assume" there is no acceleration. That is why they show a value different from the true mass whenever there is acceleration.

What matters is the **direction** of the acceleration, not the direction of travel. When a lift on its way down brakes, it slows down – its velocity points down, its acceleration up. So a > 0 and the reading rises.

In the limiting case the lift falls freely (the simulation only goes up to a = ±3 m/s², so this is a calculation, not a value measured in the lab): a = −g, and F_W = m · (g − g) = 0. The scales no longer push; they show 0 kg. Person, scales and lift fall equally fast, nothing supports anything: [[freier_fall]]. The weight has not vanished – it is just no longer measured.`
  },
  formula: {
    intro: {
      de: 'Die Formel verbindet die Kraft auf die Waage mit der Beschleunigung des Fahrstuhls. Teilst du die Kraft durch g, erhältst du die Anzeige in Kilogramm.',
      zh: '这个公式把作用在秤上的力和电梯的加速度联系起来。把力除以 g，就得到以千克为单位的读数。',
      en: 'The formula links the force on the scales to the lift\'s acceleration. Divide the force by g and you get the reading in kilograms.'
    },
    eq: 'F = m · (g + a)    Anzeige = m · (g + a) / g',
    read: {
      de: 'Kraft gleich Masse mal (g plus a). Anzeige gleich Masse mal (g plus a) geteilt durch g.',
      zh: '力等于质量乘以（g 加 a）。读数等于质量乘以（g 加 a）再除以 g。',
      en: 'force equals mass times (g plus a). Reading equals mass times (g plus a) divided by g.'
    },
    symbols: [
      ['F', { de: 'Kraft der Waage auf die Person in Newton (N)', zh: '秤对人的力，单位牛顿（N）', en: 'force of the scales on the person in newtons (N)' }],
      ['m', { de: 'Masse der Person in Kilogramm (kg)', zh: '人的质量，单位千克（kg）', en: 'mass of the person in kilograms (kg)' }],
      ['g', { de: '[[ortsfaktor]]: 9,81 N/kg = 9,81 m/s²', zh: '[[ortsfaktor]]：9.81 N/kg = 9.81 m/s²', en: '[[ortsfaktor]]: 9.81 N/kg = 9.81 m/s²' }],
      ['a', { de: 'Beschleunigung des Fahrstuhls in m/s², aufwärts positiv, abwärts negativ', zh: '电梯的加速度，单位 m/s²，向上为正，向下为负', en: 'acceleration of the lift in m/s², upwards positive, downwards negative' }]
    ],
    example: {
      de: `Person m = 50 kg, Fahrstuhl fährt mit a = +2 m/s² an:

F = 50 kg · (9,81 + 2) m/s² = **590,5 N**. Zum Vergleich: Im Stillstand sind es 50 kg · 9,81 m/s² = 490,5 N. Der Unterschied ist m · a = 50 kg · 2 m/s² = 100 N.

Anzeige: 590,5 N / 9,81 N/kg ≈ **60,2 kg**.

Bei a = −2 m/s²: F = 50 kg · (9,81 − 2) m/s² = 390,5 N, Anzeige ≈ **39,8 kg**.

Beachte: Das Vorzeichen von a gehört in die Klammer. Bei „abwärts“ wird a negativ, die Klammer kleiner.`,
      zh: `人的质量 m = 50 kg，电梯以 a = +2 m/s² 启动：

F = 50 kg · (9.81 + 2) m/s² = **590.5 N**。对比：静止时是 50 kg · 9.81 m/s² = 490.5 N。差值是 m · a = 50 kg · 2 m/s² = 100 N。

读数：590.5 N / 9.81 N/kg ≈ **60.2 kg**。

a = −2 m/s² 时：F = 50 kg · (9.81 − 2) m/s² = 390.5 N，读数 ≈ **39.8 kg**。

注意：a 的正负号要一起放进括号。向下时 a 为负，括号里的数就变小。`,
      en: `Person m = 50 kg, the lift starts with a = +2 m/s²:

F = 50 kg · (9.81 + 2) m/s² = **590.5 N**. For comparison: at rest it is 50 kg · 9.81 m/s² = 490.5 N. The difference is m · a = 50 kg · 2 m/s² = 100 N.

Reading: 590.5 N / 9.81 N/kg ≈ **60.2 kg**.

At a = −2 m/s²: F = 50 kg · (9.81 − 2) m/s² = 390.5 N, reading ≈ **39.8 kg**.

Note: the sign of a goes inside the bracket. For "downwards" a is negative and the bracket gets smaller.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Fährt der Fahrstuhl nach oben, zeigt die Waage mehr.“', zh: '“电梯向上运行时，秤的读数就变大。”', en: '"When the lift goes up, the scales show more."' },
      fix: {
        de: 'Nicht die Fahrtrichtung zählt, sondern die Beschleunigung. Fährt der Fahrstuhl gleichmäßig nach oben, ist a = 0 und die Waage zeigt 50 kg. Mehr zeigt sie nur beim Anfahren aufwärts – und beim Bremsen auf der Abwärtsfahrt.',
        zh: '决定读数的不是运动方向，而是加速度。电梯匀速向上时 a = 0，秤显示 50 kg。只有向上启动时——以及向下运行时刹车——读数才会变大。',
        en: 'Not the direction of travel counts, but the acceleration. A lift moving steadily upwards has a = 0 and the scales show 50 kg. They show more only when starting upwards – and when braking on the way down.'
      }
    },
    {
      claim: { de: '„Beim Anfahren nach oben wird die Person schwerer, ihre Masse nimmt zu.“', zh: '“向上启动时人变重了，质量增加了。”', en: '"When starting upwards the person gets heavier – their mass increases."' },
      fix: {
        de: 'Die Masse bleibt 50 kg. Größer wird die Kraft, mit der die Person auf die Waage drückt. Die Waage rechnet diese Kraft mit g in „Kilogramm“ um und zeigt deshalb mehr als 50 kg an.',
        zh: '质量仍是 50 kg。变大的是人压在秤上的力。秤用 g 把这个力换算成“千克”，所以显示的数大于 50 kg。',
        en: 'The mass stays 50 kg. What grows is the force with which the person presses on the scales. The scales convert this force into "kilograms" using g, and so show more than 50 kg.'
      }
    },
    {
      claim: { de: '„Beim freien Fall gibt es keine Schwerkraft mehr, darum zeigt die Waage 0.“', zh: '“自由下落时重力消失了，所以秤显示 0。”', en: '"In free fall there is no gravity any more, so the scales show 0."' },
      fix: {
        de: 'Die Gewichtskraft m · g wirkt weiter – sie ist ja der Grund für den Fall. Die Waage zeigt 0, weil Person und Waage gleich schnell fallen und die Waage deshalb nicht mehr gegen die Person drückt (a = −g).',
        zh: '重力 m · g 仍然在起作用——它正是下落的原因。秤显示 0，是因为人和秤下落得一样快，秤不再顶着人（a = −g）。',
        en: 'The weight m · g still acts – it is the reason for the fall. The scales show 0 because person and scales fall equally fast, so the scales no longer push against the person (a = −g).'
      }
    },
    {
      claim: { de: '„Wird der Fahrstuhl beim Abwärtsfahren langsamer, zeigt die Waage weniger.“', zh: '“电梯向下运行时变慢，秤的读数就变小。”', en: '"If the lift slows down on the way down, the scales show less."' },
      fix: {
        de: 'Gerade umgekehrt. Beim Abbremsen der Abwärtsfahrt zeigt die Beschleunigung nach oben, also a > 0. Dann ist g + a größer als g und die Anzeige steigt über 50 kg.',
        zh: '恰恰相反。向下运行时刹车，加速度向上，即 a > 0。于是 g + a 大于 g，读数超过 50 kg。',
        en: 'Just the opposite. When a downward ride brakes, the acceleration points upwards, so a > 0. Then g + a is larger than g and the reading rises above 50 kg.'
      }
    }
  ],
  life: {
    de: `**Im Aufzug:** Beim Anfahren aufwärts spürst du, wie du kurz in die Knie gedrückt wirst; beim Anfahren abwärts fühlt sich der Körper für einen Moment leichter an. Das ist dieselbe Kraft, die auch die Waage misst. Bei Personenaufzügen ist a meist nur etwa 1 m/s²: Mit a = 1 m/s² würde deine 50-kg-Waage 55,1 kg zeigen, mit a = −1 m/s² dagegen 44,9 kg. Mehr wäre unangenehm.

**Im Weltraum:** Astronauten in der Raumstation sind schwerelos, weil die Station samt Besatzung frei um die Erde fällt – so wie der frei fallende Fahrstuhl. Die Gewichtskraft wirkt weiter, aber nichts drückt mehr gegen den Körper.

**Beim Training:** Springst du auf einer Waage in die Knie und stehst wieder auf, schwankt die Anzeige. Auch dabei beschleunigt dein Körper, und die Waage misst die Kraft, nicht deine Masse.

Im nächsten Experiment, **Rückstoß**, geht es um eine weitere Folge von Kraft und Gegenkraft: Wer etwas wegstößt, wird selbst in die Gegenrichtung beschleunigt.`,
    zh: `**在电梯里：** 向上启动时，你会感到被短暂地压向地面；向下启动时，身体有一瞬间感觉轻了。这正是秤所测量的同一个力。载人电梯的 a 通常只有大约 1 m/s²：a = 1 m/s² 时，你那台 50 kg 的秤会显示 55.1 kg；a = −1 m/s² 时则显示 44.9 kg。再大就会让人不舒服。

**在太空：** 空间站里的宇航员处于失重状态，因为空间站连同乘员一起绕着地球自由下落——就像自由下落的电梯。重力仍然在起作用，只是没有东西再顶着身体。

**在锻炼时：** 你在秤上下蹲再站起来时，读数会摆动。这时身体同样在加速，秤测量的是力，而不是你的质量。

下一个实验是**反冲**，讲的是作用力与反作用力的另一个结果：把东西推出去的人，自己会向相反的方向加速。`,
    en: `**In a lift:** when starting upwards you feel yourself pressed briefly into your knees; when starting downwards your body feels lighter for a moment. That is the same force that the scales measure. In passenger lifts a is usually only about 1 m/s²: with a = 1 m/s² your 50 kg scales would show 55.1 kg, with a = −1 m/s² they would show 44.9 kg. More would be unpleasant.

**In space:** astronauts on the space station are weightless because the station and its crew fall freely around the Earth – like the freely falling lift. The weight still acts, but nothing pushes against the body any more.

**During exercise:** if you bend your knees on scales and stand up again, the reading swings. Your body accelerates then too, and the scales measure the force, not your mass.

The next experiment, **Recoil**, deals with another consequence of force and counter-force: whoever pushes something away is accelerated in the opposite direction.`
  },
  quiz: [
    {
      q: { de: 'Ein Fahrstuhl fährt aus dem Stillstand nach oben an. Eine Person mit 50 kg steht auf einer Waage. Was zeigt die Waage in diesem Moment?', zh: '电梯从静止开始向上启动。一个 50 kg 的人站在秤上。这一刻秤显示什么？', en: 'A lift starts upwards from rest. A person of 50 kg stands on scales. What do the scales show at that moment?' },
      options: [
        { de: 'mehr als 50 kg', zh: '大于 50 kg', en: 'more than 50 kg' },
        { de: 'genau 50 kg', zh: '正好 50 kg', en: 'exactly 50 kg' },
        { de: 'weniger als 50 kg', zh: '小于 50 kg', en: 'less than 50 kg' }
      ],
      answer: 0,
      explain: { de: 'Beim Anfahren nach oben ist a > 0, also g + a > g: Die Waage muss die Gewichtskraft tragen und die Person zusätzlich nach oben beschleunigen.', zh: '向上启动时 a > 0，即 g + a > g：秤既要承受重力，还要使人向上加速。', en: 'When starting upwards a > 0, so g + a > g: the scales must carry the weight and in addition accelerate the person upwards.' }
    },
    {
      q: { de: 'Ein Fahrstuhl bremst auf der Abwärtsfahrt ab, die Beschleunigung ist 2 m/s² nach oben. Welche Kraft übt die Waage auf eine Person mit 50 kg aus (g = 9,81 m/s²)?', zh: '电梯向下运行时刹车，加速度为 2 m/s²，方向向上。秤对一个 50 kg 的人施加多大的力（g = 9.81 m/s²）？', en: 'A lift brakes on the way down, its acceleration is 2 m/s² upwards. What force do the scales exert on a person of 50 kg (g = 9.81 m/s²)?' },
      options: [
        { de: '590,5 N', zh: '590.5 N', en: '590.5 N' },
        { de: '390,5 N', zh: '390.5 N', en: '390.5 N' },
        { de: '490,5 N', zh: '490.5 N', en: '490.5 N' },
        { de: '100 N', zh: '100 N', en: '100 N' }
      ],
      answer: 0,
      explain: { de: 'a = +2 m/s² (nach oben): F = 50 kg · (9,81 + 2) m/s² = 590,5 N. 390,5 N wäre a = −2 m/s², 490,5 N die Kraft ohne Beschleunigung.', zh: 'a = +2 m/s²（向上）：F = 50 kg · (9.81 + 2) m/s² = 590.5 N。390.5 N 对应 a = −2 m/s²，490.5 N 是没有加速度时的力。', en: 'a = +2 m/s² (upwards): F = 50 kg · (9.81 + 2) m/s² = 590.5 N. 390.5 N would be a = −2 m/s², 490.5 N is the force without acceleration.' }
    },
    {
      q: { de: 'Der Fahrstuhl fällt (gedanklich) frei, a = −g. Was zeigt die Waage unter der Person?', zh: '设想电梯自由下落，a = −g。人脚下的秤显示什么？', en: 'The lift falls freely (in thought), a = −g. What do the scales under the person show?' },
      options: [
        { de: '0 kg', zh: '0 kg', en: '0 kg' },
        { de: '50 kg', zh: '50 kg', en: '50 kg' },
        { de: '100 kg', zh: '100 kg', en: '100 kg' }
      ],
      answer: 0,
      explain: { de: 'F = m · (g − g) = 0: Person und Waage fallen gleich schnell, die Waage drückt nicht gegen die Person.', zh: 'F = m · (g − g) = 0：人和秤下落得一样快，秤不顶着人。', en: 'F = m · (g − g) = 0: person and scales fall equally fast, the scales do not push against the person.' }
    }
  ],
  ledger: [
    { v: 60.2, calc: () => 50 * (9.81 + 2) / 9.81, note: 'reading at a=2 (1 decimal)' },
    { v: 42.4, calc: () => 50 * (9.81 - 1.5) / 9.81, note: 'reading at a=-1.5' },
    { v: 39.8, calc: () => 50 * (9.81 - 2) / 9.81, note: 'reading at a=-2' },
    { v: 590.5, calc: () => 50 * (9.81 + 2), note: 'force at a=2 in N' },
    { v: 490.5, calc: () => 50 * 9.81, note: 'force at rest in N' },
    { v: 390.5, calc: () => 50 * (9.81 - 2), note: 'force at a=-2 in N' },
    { v: 100, calc: () => 50 * 2, note: 'm*a in N' },
    { v: 55.1, calc: () => 50 * (9.81 + 1) / 9.81, note: 'reading at a=1' },
    { v: 44.9, calc: () => 50 * (9.81 - 1) / 9.81, note: 'reading at a=-1' }
  ]
});
