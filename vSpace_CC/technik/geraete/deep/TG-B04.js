/* TG-B04 · Wissen: Eine Kugel als Farbrolle */
Lab.deep({
  id: 'TG-B04',
  lead: {
    de: 'Beim Kugelschreiber rollt eine winzige Kugel zwischen Tinte und Papier. Ihre Größe bestimmt, wie oft sie sich dreht. Und erst das Gewicht der Tinte oder Gasdruck sorgt dafür, dass immer etwas nachkommt.',
    zh: '圆珠笔里，一颗小球在油墨和纸之间滚动。它的大小决定转多少圈；而油墨的重力或气压，才能保证油墨不断补上来。',
    en: 'In a ballpoint pen a tiny ball rolls between ink and paper. Its size decides how often it turns. And only the weight of the ink or gas pressure makes sure that more always follows.'
  },
  seen: {
    de: 'Umdrehungen auf einem Meter Strich, wenn die Kugel nicht rutscht:\n\n<table><tr><th>Kugel</th><th>Umdrehungen</th></tr><tr><td>0,5 mm</td><td>637</td></tr><tr><td>0,7 mm</td><td>455</td></tr><tr><td>1,0 mm</td><td>318</td></tr><tr><td>1,4 mm</td><td>227</td></tr></table>\n\nIm Modell sank die Tinte auf 100 m Strich um 10 mm, nach 1000 m war die Mine leer. Mit der Spitze nach oben schrieb die offene Mine nicht weiter, die Mine mit Gasdruck schon.',
    zh: '小球不打滑时，写一米线要转的圈数：\n\n<table><tr><th>小球</th><th>圈数</th></tr><tr><td>0.5 mm</td><td>637</td></tr><tr><td>0.7 mm</td><td>455</td></tr><tr><td>1.0 mm</td><td>318</td></tr><tr><td>1.4 mm</td><td>227</td></tr></table>\n\n模型中，写 100 m 油墨下降 10 mm，写 1000 m 笔芯用完。笔尖朝上时，开口的笔芯写不下去，带气压的笔芯可以。',
    en: 'Turns on one metre of line if the ball does not slip:\n\n<table><tr><th>ball</th><th>turns</th></tr><tr><td>0.5 mm</td><td>637</td></tr><tr><td>0.7 mm</td><td>455</td></tr><tr><td>1.0 mm</td><td>318</td></tr><tr><td>1.4 mm</td><td>227</td></tr></table>\n\nIn the model the ink sank by 10 mm on 100 m of line, after 1000 m the refill was empty. With the tip up the open refill stopped writing, the one with gas pressure went on.'
  },
  why: {
    de: '**Was macht die Kugel?** Sie steckt in einer Fassung, die sie etwas mehr als zur Hälfte umschließt. Herausfallen kann sie nicht, drehen schon. Drückst du sie aufs Papier und bewegst den Stift, nimmt die Reibung ihre Unterseite mit: Sie rollt. Dabei wandert die Stelle, die eben noch in der Tinte war, nach unten und gibt ihren Film ab.\n\n**Warum läuft die Tinte nicht einfach aus?** Zwischen Kugel und Fassung ist nur ein hauchdünner Spalt. Die Tinte ist zäh, viel zäher als Wasser. Durch so einen Spalt käme sie von allein nur unmerklich langsam. Erst die drehende Kugel schleppt sie mit hinaus. Im Ruhezustand wirkt die Kugel deshalb wie ein Stöpsel.\n\n**Warum dreht sich eine kleine Kugel öfter?** Eine Umdrehung bringt sie genau um ihren Umfang weiter. Bei 1,0 mm Durchmesser sind das 3,14 mm, bei 0,5 mm nur 1,57 mm. Für denselben Meter braucht die kleine also doppelt so viele Umdrehungen. Das kennst du vom Kinderrad neben dem großen Fahrrad.\n\n**Ist die Strichbreite gleich dem Durchmesser?** Nein. Nur ein schmaler Streifen der Kugel berührt das Papier, das sich unter ihr ein wenig eindrückt. Eine Kugel von 1 mm zieht darum oft einen Strich, der nur etwa halb so breit ist. Drückst du stärker, wird er etwas breiter.\n\n**Wie weit reicht eine Mine?** Man vergleicht zwei Volumen: das der Tinte in der Mine und das des Farbstreifens auf dem Papier. Der Streifen ist Länge mal Breite mal Dicke. Weil die Schicht so dünn ist, wird aus einem winzigen Tropfen ein langer Strich. Die Dicke von 0,0005 mm ist hier ein Modellwert. In der Norm für Kugelschreiberminen stehen Mindestlängen von einigen Hundert Metern.\n\n**Warum geht es über Kopf nicht?** Beim Schreiben entsteht an der Kugel ein kleiner Mangel, weil Tinte fortgetragen wird. Normalerweise rutscht die Säule durch ihr Gewicht nach. Zeigt die Spitze nach oben, zieht das Gewicht von der Kugel weg. Nun wird Luft durch den Spalt hineingedreht, und der Film reißt ab.\n\n**Wie löst die Druckmine das?** Sie ist hinten verschlossen. Zwischen Gas und Tinte sitzt ein Gleitpfropfen. Das Gas drückt ihn nach vorn, egal wie der Stift gehalten wird. Damit die Tinte nicht hinausgepresst wird, ist sie besonders zäh. Erst wenn die Kugel sie bewegt, wird sie flüssiger.\n\n**Warum streikt ein Stift auf fettigem Papier?** Dort findet die Kugel keinen Halt. Sie gleitet, ohne sich zu drehen, und bringt keine neue Tinte mit. Kritzeln auf rauem Papier setzt sie meist wieder in Gang.',
    zh: '**小球做什么？** 它嵌在球座里，球座包住它一半多一点。它掉不出来，却能转动。把它压在纸上移动笔，摩擦就带动它的下侧：它滚起来了。刚才还浸在油墨里的那一面转到下面，把墨膜留在纸上。\n\n**油墨为什么不会自己流光？** 小球和球座之间只有极窄的缝隙。油墨很黏，比水黏得多，单靠自己从这样的缝隙流出来，慢得察觉不到。只有转动的小球才把它带出来。不写字时，小球就像一个塞子。\n\n**小一点的球为什么转得更多？** 转一圈，它正好前进一个周长。直径 1.0 mm 时是 3.14 mm，0.5 mm 时只有 1.57 mm。所以同样一米，小球要转两倍的圈数。儿童自行车和大自行车并排走时也是这样。\n\n**线条宽度等于直径吗？** 不等于。只有小球的一窄条接触到纸，纸在它下面稍微凹下去。所以 1 mm 的球画出的线常常只有大约一半宽。用力一些，线会宽一点。\n\n**一支笔芯能写多远？** 比较两个体积：笔芯里的油墨，和纸上的墨条。墨条的体积是长乘宽乘厚。因为墨层极薄，一小滴就能变成很长的线。0.0005 mm 的厚度在这里是模型值。圆珠笔芯的标准中，规定的最短书写长度是几百米。\n\n**为什么倒着写不行？** 写字时油墨被带走，小球处就少了一点。平时油墨柱靠重力补下来。笔尖朝上时，重力把油墨往远离小球的方向拉。这时空气随着转动被带进缝隙，墨膜就断了。\n\n**压力笔芯怎样解决？** 它的后端是封闭的，气体和油墨之间有一个滑动的塞子。不管笔怎么拿，气体都把它往前推。为了不让油墨被挤出来，它特别黏，只有被小球搅动时才变稀。\n\n**笔在油腻的纸上为什么不出墨？** 小球在那里抓不住，只滑动而不转动，带不出新的油墨。在粗糙的纸上划几下，多半就能恢复。',
    en: '**What does the ball do?** It sits in a socket that encloses a little more than half of it. It cannot fall out, but it can turn. If you press it on the paper and move the pen, friction takes its underside along: it rolls. The part that was in the ink a moment ago moves down and leaves its film there.\n\n**Why does the ink not simply run out?** Between ball and socket there is only a wafer-thin gap. The ink is thick, much thicker than water. Through such a gap it would come by itself only imperceptibly slowly. Only the turning ball drags it out. At rest the ball therefore acts like a plug.\n\n**Why does a small ball turn more often?** One turn takes it forward by exactly its circumference. With a diameter of 1.0 mm this is 3.14 mm, with 0.5 mm only 1.57 mm. So for the same metre the small one needs twice as many turns. You know this from a child\'s bike next to a big bicycle.\n\n**Is the width of the line equal to the diameter?** No. Only a narrow strip of the ball touches the paper, which is pressed in a little beneath it. So a ball of 1 mm often draws a line only about half as wide. If you press harder, it gets a little wider.\n\n**How far does a refill reach?** You compare two volumes: that of the ink in the refill and that of the strip of colour on the paper. The strip is length times width times thickness. Because the layer is so thin, a tiny drop becomes a long line. The thickness of 0.0005 mm is a model value here. The standard for ballpoint refills gives minimum lengths of some hundred metres.\n\n**Why does it not work overhead?** While writing, a small shortage arises at the ball because ink is carried away. Normally the column slides down by its weight. If the tip points up, the weight pulls away from the ball. Now air is turned in through the gap, and the film breaks.\n\n**How does the pressurised refill solve this?** It is closed at the back. Between gas and ink sits a sliding plug. The gas pushes it forwards, however the pen is held. So that the ink is not squeezed out, it is especially thick. Only when the ball moves it does it become more fluid.\n\n**Why does a pen go on strike on greasy paper?** There the ball finds no grip. It slides without turning and brings no new ink. Scribbling on rough paper usually gets it going again.'
  },
  formula: {
    intro: { de: 'Umdrehungen beim Rollen ohne Rutschen:', zh: '不打滑滚动时的圈数：', en: 'Turns when rolling without slipping:' },
    eq: 'n = s : (π · d)',
    read: { de: 'Strecke geteilt durch Umfang.', zh: '路程除以周长。', en: 'Distance divided by circumference.' },
    symbols: [
      ['n', { de: 'Anzahl der Umdrehungen', zh: '圈数', en: 'number of turns' }],
      ['s', { de: 'Länge des Strichs in mm', zh: '线条长度，单位 mm', en: 'length of the line in mm' }],
      ['d', { de: 'Durchmesser der Kugel in mm', zh: '小球直径，单位 mm', en: 'diameter of the ball in mm' }]
    ],
    example: {
      de: '1 m = 1000 mm, d = 0,7 mm: Der Umfang ist 2,2 mm, also rund 455 Umdrehungen.',
      zh: '1 m = 1000 mm，d = 0.7 mm：周长 2.2 mm，约 455 圈。',
      en: '1 m = 1000 mm, d = 0.7 mm: the circumference is 2.2 mm, so about 455 turns.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die 0,7 auf der Mine ist die Strichbreite.“', zh: '“笔芯上的 0.7 是线条宽度。”', en: '“The 0.7 on the refill is the width of the line.”' },
      fix: { de: 'Es ist der Durchmesser der Kugel. Der Strich ist schmaler.', zh: '那是小球的直径。线条更窄。', en: 'It is the diameter of the ball. The line is narrower.' }
    },
    {
      claim: { de: '„Die Tinte fließt durch ein Loch in der Mitte der Kugel.“', zh: '“油墨从小球中间的孔流出来。”', en: '“The ink flows through a hole in the middle of the ball.”' },
      fix: { de: 'Die Kugel ist massiv. Die Tinte haftet außen an ihr.', zh: '小球是实心的，油墨附着在表面。', en: 'The ball is solid. The ink sticks to its outside.' }
    },
    {
      claim: { de: '„In der Schwerelosigkeit schreibt kein normaler Kugelschreiber.“', zh: '“普通圆珠笔在失重时都写不了。”', en: '“No normal ballpoint pen writes in weightlessness.”' },
      fix: {
        de: 'Dort zieht nichts die Tinte von der Kugel weg. Astronauten haben auch mit normalen Stiften geschrieben. Die Druckmine ist nur zuverlässiger.',
        zh: '那里没有力把油墨从小球拉开。宇航员也用过普通笔写字，只是压力笔芯更可靠。',
        en: 'There nothing pulls the ink away from the ball. Astronauts have written with normal pens too. The pressurised refill is just more reliable.'
      }
    }
  ],
  life: {
    de: '**Deoroller:** Derselbe Trick in groß. Die Kugel trägt Flüssigkeit aus dem Fläschchen auf die Haut.\n\n**Farbrolle und Druckmaschine:** Auch sie nehmen Farbe auf der einen Seite auf und geben sie auf der anderen ab.\n\n**Kilometerzähler:** Ein Fahrradcomputer zählt Umdrehungen und rechnet mit dem Radumfang. Das ist unsere Formel, nur rückwärts benutzt.\n\n**Zum Ausprobieren:** Klebe an eine Murmel einen kleinen Punkt und rolle sie an einem Lineal entlang. Miss, wie weit sie für eine Umdrehung kommt, und teile durch ihren Durchmesser. Du landest bei etwa 3,1.',
    zh: '**走珠香体液：** 同样的原理，只是大一些。滚珠把瓶里的液体带到皮肤上。\n\n**油漆滚筒和印刷机：** 也是一面沾墨，另一面印出去。\n\n**里程表：** 自行车码表数圈数，再乘上车轮周长。这就是我们的公式，只是反过来用。\n\n**动手试试：** 在弹珠上贴一个小点，让它沿着直尺滚。量出转一圈走多远，再除以直径，大约得到 3.1。',
    en: '**Roll-on deodorant:** the same trick on a larger scale. The ball carries liquid from the bottle to the skin.\n\n**Paint roller and printing press:** they too pick up colour on one side and release it on the other.\n\n**Odometer:** a bicycle computer counts turns and calculates with the circumference of the wheel. This is our formula, only used backwards.\n\n**Try it out:** stick a small dot on a marble and roll it along a ruler. Measure how far it gets in one turn and divide by its diameter. You end up at about 3.1.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Rad mit 2 m Umfang rollt ohne zu rutschen 1 km weit. Wie oft dreht es sich?',
        zh: '周长 2 m 的车轮不打滑滚动 1 km。转了几圈？',
        en: 'A wheel with a circumference of 2 m rolls 1 km without slipping. How often does it turn?'
      },
      options: [{ de: '200-mal', zh: '200 圈', en: '200 times' }, { de: '2000-mal', zh: '2000 圈', en: '2000 times' }, { de: '500-mal', zh: '500 圈', en: '500 times' }],
      answer: 2,
      explain: { de: '1000 m : 2 m = 500.', zh: '1000 m ÷ 2 m = 500。', en: '1000 m : 2 m = 500.' }
    },
    {
      q: {
        de: 'Ein Farbstreifen ist 50 m lang, 0,4 mm breit und 0,0005 mm dick. Wie viel Tinte steckt darin?',
        zh: '一条墨线长 50 m，宽 0.4 mm，厚 0.0005 mm。含多少油墨？',
        en: 'A strip of colour is 50 m long, 0.4 mm wide and 0.0005 mm thick. How much ink is in it?'
      },
      options: [{ de: '10 mm³', zh: '10 mm³', en: '10 mm³' }, { de: '100 mm³', zh: '100 mm³', en: '100 mm³' }, { de: '1 mm³', zh: '1 mm³', en: '1 mm³' }],
      answer: 0,
      explain: { de: '50 000 mm · 0,4 mm · 0,0005 mm = 10 mm³.', zh: '50 000 mm × 0.4 mm × 0.0005 mm = 10 mm³。', en: '50,000 mm · 0.4 mm · 0.0005 mm = 10 mm³.' }
    },
    {
      q: {
        de: 'Ein Stift schreibt auf einer Stelle mit Handcreme nicht, daneben schon. Was ist die beste Erklärung?',
        zh: '一支笔在沾了护手霜的地方写不出来，旁边却可以。最好的解释是什么？',
        en: 'A pen does not write on a spot with hand cream, but next to it it does. What is the best explanation?'
      },
      options: [
        { de: 'Die Mine ist leer.', zh: '笔芯用完了。', en: 'The refill is empty.' },
        { de: 'Die Kugel rutscht dort, statt zu rollen.', zh: '小球在那里打滑，没有滚动。', en: 'The ball slips there instead of rolling.' },
        { de: 'Die Creme löst die Kugel auf.', zh: '护手霜把小球溶解了。', en: 'The cream dissolves the ball.' }
      ],
      answer: 1,
      explain: { de: 'Ohne Drehung kommt keine frische Tinte nach unten.', zh: '不转动，新油墨就到不了下面。', en: 'Without turning no fresh ink gets to the bottom.' }
    }
  ],
  ledger: [
    { v: 637, calc: () => 1000 / (Math.PI * 0.5), note: '' },
    { v: 455, calc: () => 1000 / (Math.PI * 0.7), note: '' },
    { v: 318, calc: () => 1000 / Math.PI, note: '' },
    { v: 227, calc: () => 1000 / (Math.PI * 1.4), note: '' },
    { v: 10, calc: () => 100000 * 0.4 * 0.0005 / 2, note: 'mm' },
    { v: 1000, calc: () => 100 * 2 / (0.4 * 0.0005) / 1000, note: 'm' },
    { v: 3.14, calc: () => Math.PI * 1, note: 'mm' },
    { v: 1.57, calc: () => Math.PI * 0.5, note: 'mm' },
    { v: 2.2, calc: () => Math.PI * 0.7, note: 'mm' },
    { v: 3.1, calc: () => Math.PI, note: '' },
    { v: 500, calc: () => 1000 / 2, note: '' },
    { v: 50000, calc: () => 50 * 1000, note: 'mm' }
  ]
});
