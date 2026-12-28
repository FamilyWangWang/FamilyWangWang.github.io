/* TB-C03 · Wissen: Bauen für Erdbeben */
Lab.deep({
  id: 'TB-C03',
  lead: {
    de: 'Nicht das stärkste Haus übersteht ein Erdbeben am besten, sondern eines, das im richtigen Takt schwingt, oder besser: im falschen.',
    zh: '最能扛住地震的，不一定是最坚固的楼，而是节拍合适的楼，更准确地说，是和地震合不上拍的楼。',
    en: 'It is not the strongest house that survives an earthquake best but one that swings in the right rhythm, or rather: in the wrong one.'
  },
  seen: {
    de: '<table><tr><th>Haus</th><th>gefährlicher Takt</th><th>Dach bei diesem Takt</th></tr><tr><td>3 Stockwerke</td><td>0,3 s</td><td>10-mal so weit wie der Boden</td></tr><tr><td>15 Stockwerke</td><td>1,5 s</td><td>10-mal</td></tr><tr><td>40 Stockwerke</td><td>4,0 s</td><td>10-mal</td></tr></table>\n\nZehn Stockwerke, der Boden schwingt mit 1 s: ohne Schutz 10-mal, mit Pendel im Dach 3,7-mal, auf Gummilagern nur 0,17-mal so weit wie der Boden.',
    zh: '<table><tr><th>楼房</th><th>危险的节拍</th><th>这时楼顶的摆幅</th></tr><tr><td>3 层</td><td>0.3 s</td><td>地面的 10 倍</td></tr><tr><td>15 层</td><td>1.5 s</td><td>10 倍</td></tr><tr><td>40 层</td><td>4.0 s</td><td>10 倍</td></tr></table>\n\n十层楼，地面周期 1 s：没有保护是地面的 10 倍，楼顶装摆是 3.7 倍，放在橡胶支座上只有 0.17 倍。',
    en: '<table><tr><th>house</th><th>dangerous rhythm</th><th>roof in this rhythm</th></tr><tr><td>3 storeys</td><td>0.3 s</td><td>10 times as far as the ground</td></tr><tr><td>15 storeys</td><td>1.5 s</td><td>10 times</td></tr><tr><td>40 storeys</td><td>4.0 s</td><td>10 times</td></tr></table>\n\nTen storeys, the ground swings with 1 s: without protection 10 times, with a pendulum at the top 3.7 times, on rubber bearings only 0.17 times as far as the ground.'
  },
  why: {
    de: '**Warum schwingt ein Haus überhaupt?** Stahl und Beton sind elastisch. Verschiebt man das Dach ein Stück, federt es zurück, schießt über die Ruhelage hinaus und kommt wieder. Das ist eine ganz normale [[schwingung|Schwingung]].\n\n**Warum haben hohe Häuser einen langsameren Takt?** Sie sind schwerer, und als lange, schlanke Stäbe sind sie auch weicher. Viel Masse an einer weichen Feder schwingt langsam. Die Faustregel „Stockwerke geteilt durch 10“ passt für viele Rahmenbauten ganz gut. Sehr steife Häuser schwingen schneller.\n\n**Was ist bei Resonanz so schlimm?** Jeder Stoß des Bodens kommt genau dann, wenn das Haus gerade in dieselbe Richtung schwingt. Bei jedem Hin und Her kommt etwas Energie dazu. Der Ausschlag wächst, bis die Reibung im Bauwerk so viel verbraucht, wie der Boden nachliefert.\n\n**Warum genau das Zehnfache?** Das hängt von der Dämpfung ab, also davon, wie schnell eine Schwingung von allein ausklingt. Wir haben 5 Prozent angenommen, einen üblichen Wert. Bei doppelter Dämpfung wäre es nur etwa das Fünffache.\n\n**Warum bleibt der Turm bei schnellem Ruckeln ruhig?** Seine [[traegheit|Trägheit]] ist groß. Bevor er sich in Bewegung setzt, zieht der Boden schon wieder in die andere Richtung. Probiere es mit einem Gewicht an einer langen Schnur: Zitterst du schnell mit der Hand, bleibt es fast stehen.\n\n**Und bei sehr langsamer Bewegung?** Dann fährt das ganze Haus einfach mit, wie ein Glas auf einem Tablett. Dach und Boden bewegen sich gleich weit. Gefährlich ist nur der Bereich um die [[eigenperiode|Eigenperiode]].\n\n**Was tun die Gummilager?** Sie machen aus dem Haus ein sehr weiches System mit einer Eigenperiode von etwa 3 s. Die meisten Beben ruckeln viel schneller. Das Haus bleibt also fast stehen, und die Verformung findet im Gummi statt. Dafür braucht es ringsum einen Graben, denn der Boden bewegt sich gegen das Haus.\n\n**Hilft das immer?** Nein! Auf weichem Boden, der selbst langsam schwingt, können Gummilager es sogar schlimmer machen. Schwingt der Boden mit 3 s, verstärkt unser gelagertes Haus auf mehr als das Dreifache. Ohne Lager wäre es dort fast ungefährdet.\n\n**Wie bremst das Pendel?** Es ist auf den Takt des Hauses abgestimmt und hinkt ihm eine Viertelschwingung hinterher. So zieht es immer gegen die Bewegung. Die Energie landet im [[schwingungstilger|Schwingungstilger]] und wird dort von Stoßdämpfern in Wärme verwandelt.\n\n**Warum setzt man es trotzdem selten gegen Beben ein?** Ein Beben dauert oft nur eine halbe Minute, und das Pendel muss erst selbst in Schwung kommen. Es hilft vor allem gegen Wind, der stundenlang rüttelt. Es wirkt außerdem nur in der Nähe des einen Takts, auf den es eingestellt ist.\n\n**Welche Rolle spielt der Untergrund?** Mexiko-Stadt steht auf dem Schlamm eines alten Sees. Beim Beben von 1985 schwang dieser Boden wie ein Pudding, mit rund 2 s. Am schlimmsten traf es Häuser mit etwa 6 bis 15 Stockwerken. Beschädigte Häuser werden weicher, ihr Takt wird langsamer, und so gerieten sie in den gefährlichen Bereich hinein.\n\n**Was macht ein Haus noch sicher?** Zähigkeit. Es darf sich verbiegen, aber nicht zerbrechen. Stahl in Beton, Schrägen im Rahmen und Wände, die nicht einfach herausfallen, retten die meisten Leben.',
    zh: '**楼房为什么会摆动？** 钢和混凝土都有弹性。把楼顶推开一点，它会弹回来，冲过平衡位置，再摆回去。这就是普通的[[schwingung|振动]]。\n\n**为什么高楼的节拍慢？** 它更重，而且像细长的杆子一样更软。大质量挂在软弹簧上，摆得就慢。“层数除以 10”的经验法则对许多框架楼都挺准。非常刚硬的楼会快一些。\n\n**共振为什么这么糟？** 地面的每一推，都正好赶上楼朝同一方向摆的时候。每来回一次，能量就增加一点。摆幅越来越大，直到楼内的摩擦消耗掉地面补充的能量。\n\n**为什么正好 10 倍？** 这取决于阻尼，也就是振动自己停下来有多快。我们取了 5 %，这是常见的数值。阻尼加倍的话，大约只有 5 倍。\n\n**快速抖动时高楼为什么不动？** 它的[[traegheit|惯性]]很大。还没等它动起来，地面又往另一边拉了。用长绳吊个重物试试：手快速抖动，重物几乎不动。\n\n**非常缓慢的运动呢？** 那整栋楼就跟着一起走，像托盘上的杯子。楼顶和地面移动得一样远。危险的只是[[eigenperiode|固有周期]]附近的那一段。\n\n**橡胶支座起什么作用？** 它让楼变成很软的系统，固有周期约 3 s。多数地震抖得快得多，所以楼几乎不动，变形都发生在橡胶里。为此楼的四周要留一圈沟，因为地面会相对于楼移动。\n\n**总是有用吗？** 不是！如果软土本身摆得就慢，橡胶支座反而更糟。地面周期是 3 s 时，我们这栋装了支座的楼会放大到三倍以上。没有支座，它在那里几乎没有危险。\n\n**摆是怎样刹车的？** 它的节拍和楼调得一致，但总落后四分之一个周期，所以总是朝反方向拉。能量跑进[[schwingungstilger|调谐质量阻尼器]]，再由减震器变成热。\n\n**为什么很少用它来对付地震？** 地震常常只持续半分钟，摆自己还得先动起来。它主要对付一吹几个小时的风。而且它只对调好的那个节拍附近有效。\n\n**地基起什么作用？** 墨西哥城建在古湖的淤泥上。1985 年地震时，这片地像布丁一样晃，周期约 2 s。受损最重的是大约 6 到 15 层的楼。受损的楼变软，节拍变慢，就这样滑进了危险区。\n\n**还有什么能让楼更安全？** 韧性。可以弯，但不能碎。混凝土里的钢筋、框架里的斜撑、不会掉出来的墙，救下的人最多。',
    en: '**Why does a house swing at all?** Steel and concrete are elastic. If you shift the roof a little, it springs back, shoots past the rest position and returns. This is a quite normal [[schwingung|oscillation]].\n\n**Why do tall houses have a slower rhythm?** They are heavier, and as long, slender rods they are also softer. A lot of mass on a soft spring swings slowly. The rule of thumb "storeys divided by 10" fits many framed buildings quite well. Very stiff houses swing faster.\n\n**What is so bad about resonance?** Every push of the ground comes exactly when the house is swinging in the same direction. With every to and fro a little energy is added. The swing grows until friction in the building uses up as much as the ground supplies.\n\n**Why exactly ten times?** That depends on the damping, that is, on how fast an oscillation dies away by itself. We have assumed 5 per cent, a usual value. With twice the damping it would be only about five times.\n\n**Why does the tower stay calm when the jolting is fast?** Its [[traegheit|inertia]] is large. Before it starts moving, the ground is already pulling the other way again. Try it with a weight on a long string: if your hand trembles fast, it almost stands still.\n\n**And with very slow movement?** Then the whole house simply rides along, like a glass on a tray. Roof and ground move equally far. Only the region around the [[eigenperiode|natural period]] is dangerous.\n\n**What do the rubber bearings do?** They turn the house into a very soft system with a natural period of about 3 s. Most earthquakes jolt much faster. So the house almost stands still, and the deformation takes place in the rubber. For this it needs a trench all round, because the ground moves against the house.\n\n**Does this always help?** No! On soft ground that itself swings slowly, rubber bearings can even make it worse. If the ground swings with 3 s, our house on bearings amplifies to more than three times. Without bearings it would be almost out of danger there.\n\n**How does the pendulum brake?** It is tuned to the rhythm of the house and lags a quarter of an oscillation behind it. So it always pulls against the movement. The energy ends up in the [[schwingungstilger|tuned mass damper]] and is turned into heat there by shock absorbers.\n\n**Why is it still rarely used against earthquakes?** An earthquake often lasts only half a minute, and the pendulum first has to get going itself. It helps above all against wind that shakes for hours. Besides, it works only near the one rhythm to which it is set.\n\n**What role does the ground play?** Mexico City stands on the mud of an old lake. In the earthquake of 1985 this ground swung like a pudding, with about 2 s. Houses with roughly 6 to 15 storeys were hit worst. Damaged houses become softer, their rhythm becomes slower, and so they drifted into the dangerous region.\n\n**What else makes a house safe?** Toughness. It may bend but must not break. Steel in concrete, diagonals in the frame and walls that do not simply fall out save the most lives.'
  },
  formula: {
    intro: { de: 'In welchem Takt schwingt ein Haus ungefähr?', zh: '一栋楼大约按什么节拍摆动？', en: 'In roughly which rhythm does a house swing?' },
    eq: { de: 'T ≈ n : 10', zh: 'T ≈ n : 10', en: 'T ≈ n : 10' },
    read: {
      de: 'Teile die Zahl der Stockwerke durch 10. Das Ergebnis ist ungefähr die Eigenperiode in Sekunden.',
      zh: '层数除以 10，结果大约就是以秒为单位的固有周期。',
      en: 'Divide the number of storeys by 10. The result is roughly the natural period in seconds.'
    },
    symbols: [['T', { de: 'Eigenperiode, in s', zh: '固有周期，单位 s', en: 'natural period, in s' }], ['n', { de: 'Zahl der Stockwerke', zh: '层数', en: 'number of storeys' }]],
    example: {
      de: 'Der weiche Boden eines Tals schwingt mit 1,2 s. Geplant sind Häuser mit 4, 12 und 30 Stockwerken.\n\n1. Eigenperioden: 0,4 s, 1,2 s und 3,0 s\n\n2. Das mittlere Haus trifft genau den Takt des Bodens: Resonanz\n\n3. Gummilager mit 3 s: 3 : 1,2 = 2,5. Je weiter dieses Verhältnis über 1 liegt, desto besser. Ab etwa 1,4 schwingt das Haus weniger als der Boden\n\n4. Oder man baut niedriger: 6 Stockwerke haben 0,6 s, die Hälfte des Bodentakts',
      zh: '山谷里的软土按 1.2 s 摆动。计划建 4 层、12 层和 30 层的楼。\n\n1. 固有周期：0.4 s、1.2 s 和 3.0 s\n\n2. 中间那栋正好合上地面的节拍：共振\n\n3. 用 3 s 的橡胶支座：3 : 1.2 = 2.5。这个比值比 1 大得越多越好。大约从 1.4 起，楼就比地面摆得小\n\n4. 或者建矮一些：6 层是 0.6 s，只有地面周期的一半',
      en: 'The soft ground of a valley swings with 1.2 s. Houses with 4, 12 and 30 storeys are planned.\n\n1. Natural periods: 0.4 s, 1.2 s and 3.0 s\n\n2. The middle house exactly meets the rhythm of the ground: resonance\n\n3. Rubber bearings with 3 s: 3 : 1.2 = 2.5. The farther this ratio lies above 1, the better. From about 1.4 the house swings less than the ground\n\n4. Or you build lower: 6 storeys have 0.6 s, half the period of the ground'
    }
  },
  mistakes: [
    {
      claim: { de: '„Hohe Häuser sind bei Erdbeben immer am gefährlichsten.“', zh: '“地震时高楼总是最危险。”', en: '"Tall houses are always the most dangerous in an earthquake."' },
      fix: {
        de: 'Bei schnellem Ruckeln sind niedrige, steife Häuser stärker betroffen. Es kommt auf den Takt an.',
        zh: '快速抖动时，低矮刚硬的楼受影响更大。关键在节拍。',
        en: 'When the jolting is fast, low, stiff houses are more affected. The rhythm is what counts.'
      }
    },
    {
      claim: { de: '„Weich gelagert heißt wackelig und unsicher.“', zh: '“垫得软就摇摇晃晃、不安全。”', en: '"Softly supported means wobbly and unsafe."' },
      fix: {
        de: 'Gerade weil das Lager weich ist, erreicht das schnelle Ruckeln das Haus kaum.',
        zh: '正因为支座软，快速抖动才几乎传不到楼里。',
        en: 'Precisely because the bearing is soft, the fast jolting hardly reaches the house.'
      }
    },
    {
      claim: { de: '„Das Pendel hält das Haus durch sein Gewicht fest.“', zh: '“摆靠自身重量把楼压住。”', en: '"The pendulum holds the house in place by its weight."' },
      fix: {
        de: 'Es schwingt gegen das Haus und nimmt ihm dabei Energie ab.',
        zh: '它朝相反方向摆动，把楼的能量带走。',
        en: 'It swings against the house and takes energy from it in doing so.'
      }
    },
    {
      claim: { de: '„Resonanz braucht starke Stöße.“', zh: '“共振需要很猛的推力。”', en: '"Resonance needs strong pushes."' },
      fix: {
        de: 'Schwache Stöße im richtigen Takt genügen. Sie summieren sich.',
        zh: '只要合拍，弱小的推力就够了，它们会累积起来。',
        en: 'Weak pushes in the right rhythm are enough. They add up.'
      }
    }
  ],
  life: {
    de: '**Lineale am Tisch.** Klemme drei Lineale verschieden lang über die Tischkante, mit etwas Knete am Ende. Rüttle am Tisch, mal schnell, mal langsam. Jedes Mal antwortet ein anderes.\n\n**Schaukel.** Stoße im Takt, dann gegen den Takt. Mit wenigen falschen Stößen bringst du sie zum Stehen: So wirkt ein Schwingungstilger.\n\n**Wackelturm.** Baue einen Turm aus Spaghetti und Marshmallows auf einem Tablett. Lege Murmeln unter das Tablett und rüttle am Tisch. Was ändert sich?\n\n**Bei einem Beben.** Im Haus: unter einen stabilen Tisch, festhalten, weg von Fenstern. Erst hinausgehen, wenn es vorbei ist.',
    zh: '**桌边的尺子。** 把三把尺子压在桌边，伸出不同的长度，末端粘点橡皮泥。摇晃桌子，时快时慢。每次有反应的都是不同的一把。\n\n**秋千。** 先合拍地推，再逆着节拍推。几下“错误”的推就能让它停下：调谐质量阻尼器就是这样工作的。\n\n**摇晃的塔。** 在托盘上用意大利面和棉花糖搭一座塔。在托盘下面放些弹珠，再摇桌子。有什么变化？\n\n**遇到地震时。** 在屋里：躲到结实的桌子下面，抓牢，远离窗户。等震动结束再出去。',
    en: '**Rulers on the table.** Clamp three rulers over the edge of a table, sticking out by different lengths, with a little modelling clay at the end. Shake the table, now fast, now slowly. Each time a different one responds.\n\n**Swing.** Push in rhythm, then against the rhythm. With a few wrong pushes you bring it to a stop: this is how a tuned mass damper works.\n\n**Wobbly tower.** Build a tower of spaghetti and marshmallows on a tray. Put marbles under the tray and shake the table. What changes?\n\n**In an earthquake.** Indoors: under a sturdy table, hold on, away from windows. Go outside only when it is over.'
  },
  quiz: [
    {
      q: {
        de: 'Der Boden schwingt mit 2 s. Welches Haus ist nach der Faustregel am meisten gefährdet?',
        zh: '地面按 2 s 摆动。按经验法则，哪栋楼最危险？',
        en: 'The ground swings with 2 s. Which house is most at risk according to the rule of thumb?'
      },
      options: [
        { de: 'das mit 2 Stockwerken', zh: '2 层的', en: 'the one with 2 storeys' },
        { de: 'das mit 8 Stockwerken', zh: '8 层的', en: 'the one with 8 storeys' },
        { de: 'das mit 20 Stockwerken', zh: '20 层的', en: 'the one with 20 storeys' }
      ],
      answer: 2,
      explain: { de: '20 : 10 = 2', zh: '20 : 10 = 2', en: '20 : 10 = 2' }
    },
    {
      q: {
        de: 'Ein Haus auf Gummilagern steht auf sehr weichem Boden, der mit 3 s schwingt. Die Lager haben ebenfalls 3 s. Was ist zu erwarten?',
        zh: '一栋装了橡胶支座的楼，建在按 3 s 摆动的软土上，支座的周期也是 3 s。会怎样？',
        en: 'A house on rubber bearings stands on very soft ground that swings with 3 s. The bearings also have 3 s. What is to be expected?'
      },
      options: [
        { de: 'Das Haus schwingt stärker als der Boden.', zh: '楼比地面摆得更厉害。', en: 'The house swings more than the ground.' },
        { de: 'Das Haus bleibt in Ruhe.', zh: '楼保持不动。', en: 'The house stays at rest.' },
        { de: 'Das Haus schwingt schneller als der Boden.', zh: '楼比地面摆得更快。', en: 'The house swings faster than the ground.' }
      ],
      answer: 0,
      explain: { de: 'Hier führt der Schutz genau in die Resonanz.', zh: '这里，保护措施反而正好造成共振。', en: 'Here the protection leads straight into resonance.' }
    },
    {
      q: { de: 'Wie muss ein Pendel im Dach eingestellt sein, damit es bremst?', zh: '楼顶的摆要怎样调，才能起到刹车作用？', en: 'How must a pendulum at the top be set so that it brakes?' },
      options: [
        { de: 'Es muss viel schneller schwingen als das Haus.', zh: '比楼摆得快得多', en: 'It has to swing much faster than the house.' },
        { de: 'Es muss etwa im Takt des Hauses schwingen.', zh: '和楼的节拍大致相同', en: 'It has to swing roughly in the rhythm of the house.' },
        { de: 'Es muss festgeschraubt sein.', zh: '用螺丝固定住', en: 'It has to be screwed down.' }
      ],
      answer: 1,
      explain: { de: 'Nur dann schwingt es stark mit und nimmt Energie auf.', zh: '只有这样，它才会大幅摆动，吸收能量。', en: 'Only then does it swing strongly and take up energy.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => Math.sqrt(1.01) / 0.1, note: 'rounded' },
    { v: 5, calc: () => Math.sqrt(1.04) / 0.2, note: 'rounded' },
    { v: 0.17, calc: () => { const r = 3, q = 0.9; return Math.sqrt((1 + q * q) / ((1 - r * r) ** 2 + q * q)); }, note: '' },
    { v: 3.5, calc: () => Math.sqrt(1.09) / 0.3, note: 'text: more than three times' },
    { v: 1.2, calc: () => 12 / 10, note: '' },
    { v: 0.4, calc: () => 4 / 10, note: '' },
    { v: 2.5, calc: () => 3 / 1.2, note: '' },
    { v: 1.4, calc: () => Math.SQRT2, note: 'rounded' },
    { v: 0.6, calc: () => 1.2 / 2, note: '' },
    { v: 2, calc: () => 20 / 10, note: '' }
  ]
});
