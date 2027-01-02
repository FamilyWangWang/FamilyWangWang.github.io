/* M-C46 · Wissen: Selbsthemmung: Wenn nur der Winkel zählt */
Lab.deep({
  id: 'M-C46',
  lead: {
    de: 'Eine nasse Kugel schießt zwischen den Fingern davon, und fester Drücken macht es nur schlimmer. Trotzdem halten Keile, Klemmen und Leitern genau durch solches Drücken. Den Unterschied macht ein einziger Winkel.',
    zh: '湿的球会从指间飞走，越用力越糟。可是楔子、夹具和梯子正是靠这样的挤压固定住的。区别只在于一个角度。',
    en: 'A wet ball shoots out from between the fingers, and pushing harder only makes it worse. Still wedges, clamps and ladders are held by exactly such pushing. A single angle makes the difference.'
  },
  seen: {
    de: '<table><tr><th>Oberfläche</th><th>Reibungszahl</th><th>Grenzwinkel</th><th>nötige Kraft zum Heben (2,4 N)</th></tr><tr><td>nass</td><td>0,2</td><td>11,3°</td><td>6 N</td></tr><tr><td>trocken</td><td>0,6</td><td>31,0°</td><td>2 N</td></tr><tr><td>Gummi</td><td>0,9</td><td>42,0°</td><td>1,3 N</td></tr></table>',
    zh: '<table><tr><th>表面</th><th>摩擦系数</th><th>临界角</th><th>提起 2.4 N 所需的力</th></tr><tr><td>湿</td><td>0.2</td><td>11.3°</td><td>6 N</td></tr><tr><td>干</td><td>0.6</td><td>31.0°</td><td>2 N</td></tr><tr><td>橡胶</td><td>0.9</td><td>42.0°</td><td>1.3 N</td></tr></table>',
    en: '<table><tr><th>surface</th><th>friction coefficient</th><th>limiting angle</th><th>push needed for lifting (2.4 N)</th></tr><tr><td>wet</td><td>0.2</td><td>11.3°</td><td>6 N</td></tr><tr><td>dry</td><td>0.6</td><td>31.0°</td><td>2 N</td></tr><tr><td>rubber</td><td>0.9</td><td>42.0°</td><td>1.3 N</td></tr></table>'
  },
  why: {
    de: '**Warum zerlegt man die Kraft?** An der Berührstelle kann der Finger zwei Dinge tun: auf die Oberfläche **drücken** und an ihr **entlangziehen**. Das Drücken ist ohne Grenze möglich. Das Entlangziehen übernimmt die Haftreibung, und die hat eine Obergrenze: Reibungszahl mal Druckkraft. Darum braucht man beide Anteile einzeln.\n\n**Warum ergibt sich der Tangens?** Drückt der Finger mit der Kraft F schräg unter dem Winkel b, ist der Anteil zur Mitte F · cos b und der Anteil entlang der Oberfläche F · sin b. Gehalten wird, solange F · sin b ≤ µ · F · cos b gilt. Teilt man durch F · cos b, bleibt tan b ≤ µ. Die Kraft F ist verschwunden.\n\n**Warum hilft fester Drücken also nicht?** Weil beide Seiten im selben Maß wachsen. Bei 35° und trockener Haut stehen bei 1 N Druck 0,57 N gegen 0,49 N, bei 10 N Druck 5,7 N gegen 4,9 N. Die fehlende Kraft wächst sogar mit: von 0,08 N auf 0,8 N je Finger. Die Kugel wird also umso schneller weggeschossen.\n\n**Was bedeutet der Reibungskegel?** Trage an der Berührstelle alle Richtungen an, die höchstens um den Grenzwinkel von der Senkrechten abweichen. Im Raum ist das ein Kegel. Liegt die Kraft darin, kann die Oberfläche sie vollständig aufnehmen. Mit diesem Bild löst man viele Aufgaben, ohne eine einzige Kraft auszurechnen.\n\n**Warum reicht es, eine Linie zu zeichnen?** Auf die Kugel auf dem glatten Tisch wirken waagerecht nur die beiden Finger. Zwei Kräfte sind nur dann im Gleichgewicht, wenn sie auf **derselben Geraden** liegen und gleich groß sind. Diese Gerade ist die Verbindung der beiden Berührstellen. Man muss also nur prüfen, ob sie in beiden Kegeln verläuft.\n\n**Warum ist es beim Heben anders?** Jetzt stört das Gewicht, und das wächst nicht, wenn man fester drückt. Die Reibung dagegen wächst. Irgendwann reicht sie: Aus 2 · µ · N ≥ 2,4 N folgt nass N ≥ 6 N. Hier hilft Kraft.\n\n**Gilt das für jede Kraft?** In der Wirklichkeit gibt es Grenzen. Fingerhaut verformt sich und umschließt die Kugel ein wenig, und sehr große Kräfte zerquetschen den Stoff. Außerdem ist die Reibungszahl nur ungefähr konstant. Für harte Körper passt das Modell gut.\n\n**Und wenn nur ein Finger schräg ansetzt?** Dann liegt die Verbindungslinie an beiden Stellen gleich schräg, denn eine Sehne trifft den Kreis an beiden Enden unter demselben Winkel. Es rutscht also an beiden Seiten zugleich oder gar nicht, wenn beide Finger gleich rau sind.\n\n**Wie misst man den Grenzwinkel?** Lege den Körper auf ein Brett und hebe ein Ende langsam an. Im Moment des Losrutschens ist der Neigungswinkel genau der Grenzwinkel. Auch dort kürzt sich das Gewicht heraus. So bekommt man µ nur mit einem Winkelmesser.\n\n**Musterlösung: der Keil im Holz.** „Ein Keil mit 20° Öffnungswinkel steckt in einem Spalt, dessen Seiten ihn von beiden Seiten gleich stark zusammendrücken. Das Gewicht ist vernachlässigbar. Die Reibungszahl ist 0,3. Springt der Keil heraus? Jede Keilfläche ist um 10° gegen die Mittelebene geneigt. Jede Seite drückt mit der Kraft N senkrecht auf ihre Fläche. Nach außen zeigt davon N · sin 10°, die Reibung entlang der Fläche kann höchstens 0,3 · N · cos 10° entgegensetzen. Es ist tan 10° = 0,18 < 0,3. Der Keil bleibt stecken, gleich wie groß N ist. Bei einer vereisten Fläche mit Reibungszahl 0,1 springt er heraus.“\n\nDer größte Öffnungswinkel, der bei µ = 0,3 noch hält, ist 2 · 16,7° = 33,4°.',
    zh: '**为什么要把力分解？** 在接触点，手指能做两件事：**压**表面，以及**沿**表面拉。压是没有上限的。沿表面的部分由静摩擦承担，它有上限：摩擦系数乘以压力。所以两个分量要分开看。\n\n**为什么会出现正切？** 手指以斜角 b、大小为 F 的力推压，指向球心的分力是 F × cos b，沿表面的分力是 F × sin b。只要 F × sin b ≤ µ × F × cos b 就夹得住。两边除以 F × cos b，剩下 tan b ≤ µ。力 F 消失了。\n\n**为什么更用力没有用？** 因为两边按同样的比例增大。35°、皮肤干燥时，压力 1 N 是 0.57 N 对 0.49 N，10 N 是 5.7 N 对 4.9 N。缺少的力也跟着增大：每根手指从 0.08 N 增到 0.8 N。所以球反而飞得更快。\n\n**摩擦锥是什么意思？** 在接触点画出所有与垂线的夹角不超过临界角的方向，在空间中就是一个圆锥。力在锥内，表面就能完全承受。用这幅图，许多题不必算出任何一个力就能解决。\n\n**为什么只画一条线就够了？** 光滑桌面上的球，在水平方向只受两根手指的力。两个力要平衡，必须在**同一条直线**上，而且一样大。这条直线就是两个接触点的连线。所以只要检查它是否在两个锥里。\n\n**为什么提起时不一样？** 现在捣乱的是重力，它不会因为压得更紧而变大，摩擦力却会。总有够的时候：由 2 × µ × N ≥ 2.4 N，湿的时候 N ≥ 6 N。这时用力是有效的。\n\n**对任意大的力都成立吗？** 现实中有限度。手指的皮肤会变形，稍微包住球；力太大会把材料压坏。摩擦系数也只是近似不变。对坚硬的物体，这个模型很合适。\n\n**只有一根手指放偏了呢？** 连线在两端偏的角度相同，因为弦与圆在两端的夹角相等。所以两根手指一样粗糙时，要么两边同时滑，要么都不滑。\n\n**怎样测临界角？** 把物体放在木板上，慢慢抬起一端。刚开始下滑时的倾角就是临界角。这里重量也约掉了。所以只用量角器就能得到 µ。\n\n**标准解答：木头里的楔子。** “一个张角 20° 的楔子卡在缝里，两边以同样大的力挤压它，重量可以忽略，摩擦系数 0.3。楔子会弹出来吗？每个楔面与中间平面成 10°。每一边以力 N 垂直压在楔面上，其中向外的分量是 N × sin 10°，沿楔面的摩擦最多能提供 0.3 × N × cos 10°。tan 10° = 0.18 < 0.3，所以不论 N 多大，楔子都卡得住。如果表面结冰，摩擦系数 0.1，它就会弹出来。”\n\nµ = 0.3 时，还能卡住的最大张角是 2 × 16.7° = 33.4°。',
    en: '**Why do you split the force?** At the contact point the finger can do two things: **press** on the surface and pull **along** it. Pressing has no limit. The pull along the surface is taken by static friction, and that has an upper limit: friction coefficient times pressing force. That is why you need both parts separately.\n\n**Why does the tangent appear?** If the finger pushes with the force F at the angle b, the part towards the centre is F · cos b and the part along the surface F · sin b. It holds as long as F · sin b ≤ µ · F · cos b. Dividing by F · cos b leaves tan b ≤ µ. The force F has disappeared.\n\n**So why does pushing harder not help?** Because both sides grow in the same proportion. At 35° and with dry skin it is 0.57 N against 0.49 N for a push of 1 N, and 5.7 N against 4.9 N for a push of 10 N. The missing force even grows too: from 0.08 N to 0.8 N for each finger. So the ball is shot away all the faster.\n\n**What does the friction cone mean?** At the contact point draw all directions that differ from the perpendicular by at most the limiting angle. In space this is a cone. If the force lies inside it, the surface can take it completely. With this picture you solve many problems without calculating a single force.\n\n**Why is it enough to draw one line?** On the ball on the smooth table only the two fingers act horizontally. Two forces are in equilibrium only if they lie on **the same straight line** and are equally large. This line is the connection of the two contact points. So you only have to check whether it runs inside both cones.\n\n**Why is it different when lifting?** Now the weight disturbs, and it does not grow when you push harder. The friction, however, does. At some point it is enough: from 2 · µ · N ≥ 2.4 N follows N ≥ 6 N when wet. Here force helps.\n\n**Does this hold for every force?** In reality there are limits. Finger skin deforms and encloses the ball a little, and very large forces crush the material. Besides, the friction coefficient is only roughly constant. For hard bodies the model fits well.\n\n**And if only one finger is off centre?** Then the connecting line is equally slanted at both places, because a chord meets the circle at the same angle at both ends. So it slips on both sides at once or not at all if both fingers are equally rough.\n\n**How do you measure the limiting angle?** Put the body on a board and slowly lift one end. At the moment when it starts to slide, the tilt angle is exactly the limiting angle. There too the weight cancels. So you get µ with nothing but a protractor.\n\n**Model solution: the wedge in the wood.** “A wedge with an opening angle of 20° is stuck in a gap whose sides press it equally hard from both sides. Its weight is negligible. The friction coefficient is 0.3. Does the wedge jump out? Each face of the wedge is tilted by 10° from the middle plane. Each side presses with the force N perpendicular to its face. Of this N · sin 10° points outwards, and the friction along the face can oppose at most 0.3 · N · cos 10°. We have tan 10° = 0.18 < 0.3. The wedge stays in, however large N is. With an icy surface and the friction coefficient 0.1 it jumps out.”\n\nThe largest opening angle that still holds with µ = 0.3 is 2 · 16.7° = 33.4°.'
  },
  formula: {
    intro: {
      de: 'Eine Kraft trifft unter dem Winkel b zur Senkrechten auf eine Oberfläche mit der Reibungszahl µ:',
      zh: '力与表面垂线成角 b，表面的摩擦系数为 µ：',
      en: 'A force meets a surface with the friction coefficient µ at the angle b to the perpendicular:'
    },
    eq: 'tan b ≤ µ',
    read: {
      de: 'Nichts rutscht, solange der Tangens des Winkels höchstens so groß wie die Reibungszahl ist.',
      zh: '只要角的正切不超过摩擦系数，就不会滑。',
      en: 'Nothing slips as long as the tangent of the angle is at most the friction coefficient.'
    },
    symbols: [
      ['b', { de: 'Winkel zwischen Kraft und Senkrechter zur Oberfläche', zh: '力与表面垂线之间的角', en: 'angle between the force and the perpendicular to the surface' }],
      ['µ', { de: 'Reibungszahl (Haftreibung), ohne Einheit', zh: '（静）摩擦系数，无单位', en: 'coefficient of static friction, no unit' }]
    ],
    example: {
      de: 'µ = 0,6: Der Grenzwinkel ist 31,0°, denn tan 31° = 0,6.',
      zh: 'µ = 0.6：临界角为 31.0°，因为 tan 31° = 0.6。',
      en: 'µ = 0.6: the limiting angle is 31.0°, because tan 31° = 0.6.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Druck heißt mehr Reibung, also hält es irgendwann.“', zh: '“压得越紧摩擦越大，总会夹住。”', en: '“More pressure means more friction, so it holds at some point.”' },
      fix: {
        de: 'Das stimmt nur, wenn die störende Kraft nicht mitwächst, wie das Gewicht beim Heben.',
        zh: '只有捣乱的力不随之增大时才对，例如提起时的重力。',
        en: 'That is only true if the disturbing force does not grow too, like the weight when lifting.'
      }
    },
    {
      claim: { de: '„Die Reibung ist immer µ mal Druckkraft.“', zh: '“摩擦力总等于 µ 乘压力。”', en: '“Friction is always µ times the pressing force.”' },
      fix: {
        de: 'Das ist nur die Obergrenze der Haftreibung. Solange nichts rutscht, ist sie gerade so groß wie nötig.',
        zh: '那只是静摩擦的上限。没有滑动时，它刚好等于所需的大小。',
        en: 'That is only the upper limit of static friction. As long as nothing slips, it is just as large as needed.'
      }
    },
    {
      claim: { de: '„Mit Reibungszahl 1 hält alles.“', zh: '“摩擦系数为 1 就什么都夹得住。”', en: '“With a friction coefficient of 1 everything holds.”' },
      fix: { de: 'Auch dann gibt es einen Grenzwinkel, nämlich 45°.', zh: '那时也有临界角，是 45°。', en: 'Then too there is a limiting angle, namely 45°.' }
    }
  ],
  life: {
    de: '**Schrauben:** Ein Gewinde ist ein aufgewickelter Keil mit sehr kleinem Winkel. Er liegt unter dem Grenzwinkel, darum dreht sich eine Schraube nicht durch den Zug von selbst heraus. Bei Erschütterungen kann sie sich trotzdem lösen.\n\n**Türkeil:** Er hält, weil er flach ist. Je stärker die Tür drückt, desto stärker klemmt er.\n\n**Klettern:** Klemmkeile und Klemmgeräte sind so geformt, dass ein Sturz sie fester in den Riss zieht.\n\n**Aufgabe zum Weiterdenken:** Ein Buch wird mit der flachen Hand gegen eine senkrechte Wand gedrückt. Die Hand drückt nicht genau waagerecht, sondern 50° schräg nach oben. Die Reibungszahl an der Wand ist 0,5. Kann man das Buch so beliebig fest drücken, ohne dass es nach oben rutscht? Ab welchem Winkel ändert sich die Antwort?',
    zh: '**螺丝：** 螺纹就是卷起来的、角度很小的楔子。它小于临界角，所以螺丝不会被拉力自己拧出来。不过震动仍可能使它松开。\n\n**门塞：** 它很扁，所以塞得住。门推得越用力，它卡得越紧。\n\n**攀岩：** 岩塞的形状使坠落时的拉力把它更紧地拉进裂缝。\n\n**思考题：** 用手掌把一本书压在竖直的墙上。手不是水平地压，而是斜向上 50°。书和墙的摩擦系数是 0.5。能不能压得任意紧，书都不会向上滑？从哪个角度起答案会改变？',
    en: '**Screws:** a thread is a rolled-up wedge with a very small angle. It is below the limiting angle, so a screw does not turn itself out when pulled. Vibrations can still loosen it.\n\n**Doorstop:** it holds because it is flat. The harder the door pushes, the harder it jams.\n\n**Climbing:** chocks are shaped so that a fall pulls them more firmly into the crack.\n\n**A problem to think about:** a book is pressed against a vertical wall with the flat hand. The hand does not push exactly horizontally but 50° upwards at a slant. The friction coefficient at the wall is 0.5. Can you press the book as hard as you like without it sliding up? From which angle does the answer change?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Klotz rutscht auf einem Brett ab einer Neigung von 45° los. Wie groß ist die Reibungszahl?',
        zh: '木块在木板倾斜到 45° 时开始滑。摩擦系数是多少？',
        en: 'A block starts to slide on a board at a tilt of 45°. What is the friction coefficient?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '0,45', zh: '0.45', en: '0.45' }, { de: '0,5', zh: '0.5', en: '0.5' }],
      answer: 0,
      explain: { de: 'tan 45° = 1.', zh: 'tan 45° = 1。', en: 'tan 45° = 1.' }
    },
    {
      q: {
        de: 'Zwei Finger schießen eine nasse Kugel weg. Was ändert sich, wenn beide doppelt so stark drücken und der Winkel gleich bleibt?',
        zh: '两根手指把湿球挤飞了。角度不变，用两倍的力会怎样？',
        en: 'Two fingers shoot a wet ball away. What changes if both push twice as hard at the same angle?'
      },
      options: [
        { de: 'Die Kugel bleibt jetzt stecken.', zh: '这次球被夹住。', en: 'The ball now stays put.' },
        { de: 'Die Kugel wird stärker beschleunigt.', zh: '球加速得更厉害。', en: 'The ball is accelerated more strongly.' },
        { de: 'Nichts ändert sich.', zh: '没有变化。', en: 'Nothing changes.' }
      ],
      answer: 1,
      explain: { de: 'Die überschüssige Kraft verdoppelt sich mit.', zh: '多出来的力也加倍。', en: 'The excess force doubles too.' }
    },
    {
      q: { de: 'Warum stellt man eine Leiter steil an die Wand?', zh: '梯子为什么要靠得陡一些？', en: 'Why do you place a ladder steeply against the wall?' },
      options: [
        { de: 'Damit sie weniger wiegt.', zh: '好让它轻一些。', en: 'So that it weighs less.' },
        { de: 'Damit die Wand mehr trägt.', zh: '好让墙多承担一些。', en: 'So that the wall carries more.' },
        {
          de: 'Damit die Kraft auf den Boden möglichst senkrecht trifft, also im Reibungskegel bleibt.',
          zh: '让作用在地面上的力尽量竖直，落在摩擦锥里。',
          en: 'So that the force meets the ground as vertically as possible and stays inside the friction cone.'
        }
      ],
      answer: 2,
      explain: {
        de: 'Steht sie flach, zeigt die Kraft auf den Boden zu schräg, und der Fuß rutscht weg.',
        zh: '放得太平，对地面的力太斜，梯脚就会滑开。',
        en: 'If it stands flat, the force on the ground is too slanted and the foot slips away.'
      }
    }
  ],
  ledger: [
    { v: 11.3, calc: () => Math.atan(0.2) * 180 / Math.PI, note: '' },
    { v: 31, calc: () => Math.atan(0.6) * 180 / Math.PI, note: '' },
    { v: 42, calc: () => Math.atan(0.9) * 180 / Math.PI, note: '' },
    { v: 6, calc: () => 2.4 / 0.4, note: '' },
    { v: 2, calc: () => 2.4 / 1.2, note: '' },
    { v: 1.3, calc: () => 2.4 / 1.8, note: '' },
    { v: 0.57, calc: () => Math.sin(35 * Math.PI / 180), note: '' },
    { v: 0.49, calc: () => 0.6 * Math.cos(35 * Math.PI / 180), note: '' },
    { v: 5.7, calc: () => 10 * Math.sin(35 * Math.PI / 180), note: '' },
    { v: 4.9, calc: () => 6 * Math.cos(35 * Math.PI / 180), note: '' },
    { v: 0.08, calc: () => Math.sin(35 * Math.PI / 180) - 0.6 * Math.cos(35 * Math.PI / 180), note: '' },
    { v: 0.8, calc: () => 10 * (Math.sin(35 * Math.PI / 180) - 0.6 * Math.cos(35 * Math.PI / 180)), note: '' },
    { v: 0.18, calc: () => Math.tan(Math.PI / 18), note: '' },
    { v: 16.7, calc: () => Math.atan(0.3) * 180 / Math.PI, note: '' },
    { v: 33.4, calc: () => 2 * Math.atan(0.3) * 180 / Math.PI, note: '' },
    { v: 1, calc: () => Math.tan(Math.PI / 4), note: '' }
  ]
});
