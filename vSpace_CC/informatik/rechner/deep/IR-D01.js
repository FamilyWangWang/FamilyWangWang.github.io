/* IR-D01 · Wissen: Gradientenabstieg */
Lab.deep({
  id: 'IR-D01',
  lead: {
    de: 'Beim Lernen verstellt eine Maschine ihre Zahlen so, dass der Fehler kleiner wird. Man stellt sich den Fehler als Landschaft vor, die [[fehlerflaeche|Fehlerfläche]]. Der [[gradient|Gradient]] sagt, wo es am steilsten bergauf geht, und man macht einen Schritt in die Gegenrichtung. Wie groß er ist, bestimmt die [[lernrate|Lernrate]].',
    zh: '学习时，机器调整自己的数字，使误差变小。可以把误差想象成一片地形，即[[fehlerflaeche]]。[[gradient]]指出哪里上坡最陡，于是朝相反方向走一步。步子多大由[[lernrate]]决定。',
    en: 'In learning a machine adjusts its numbers so that the error becomes smaller. One pictures the error as a landscape, the [[fehlerflaeche|error surface]]. The [[gradient|gradient]] says where it is steepest uphill, and one takes a step in the opposite direction. How large it is, is determined by the [[lernrate|learning rate]].'
  },
  seen: {
    de: 'Eine Gerade lernt, zu fünf Punkten zu passen:\n\n<table><tr><th>Schritt</th><th>0</th><th>1</th><th>2</th><th>5</th><th>20</th><th>60</th></tr><tr><td>m</td><td>0</td><td>0,94</td><td>1,11</td><td>1,13</td><td>1,03</td><td>0,93</td></tr><tr><td>b</td><td>0</td><td>0,36</td><td>0,45</td><td>0,54</td><td>0,82</td><td>1,11</td></tr><tr><td>Fehler</td><td>10,80</td><td>0,77</td><td>0,38</td><td>0,32</td><td>0,23</td><td>0,18</td></tr></table>\n\nHöhe nach 20 Schritten im schmalen Tal (Start: 4,48):\n\n<table><tr><th>Lernrate</th><th>0,10</th><th>0,12</th><th>0,15</th><th>0,18</th><th>0,19</th><th>0,20</th></tr><tr><td>Höhe</td><td>0,019</td><td>0,008</td><td>0,002</td><td>0,001</td><td>0,048</td><td>3,2</td></tr></table>',
    zh: '一条直线学着贴合五个点：\n\n<table><tr><th>步</th><th>0</th><th>1</th><th>2</th><th>5</th><th>20</th><th>60</th></tr><tr><td>m</td><td>0</td><td>0.94</td><td>1.11</td><td>1.13</td><td>1.03</td><td>0.93</td></tr><tr><td>b</td><td>0</td><td>0.36</td><td>0.45</td><td>0.54</td><td>0.82</td><td>1.11</td></tr><tr><td>误差</td><td>10.80</td><td>0.77</td><td>0.38</td><td>0.32</td><td>0.23</td><td>0.18</td></tr></table>\n\n狭窄山谷中 20 步后的高度（起点 4.48）：\n\n<table><tr><th>学习率</th><th>0.10</th><th>0.12</th><th>0.15</th><th>0.18</th><th>0.19</th><th>0.20</th></tr><tr><td>高度</td><td>0.019</td><td>0.008</td><td>0.002</td><td>0.001</td><td>0.048</td><td>3.2</td></tr></table>',
    en: 'A line learns to fit five points:\n\n<table><tr><th>step</th><th>0</th><th>1</th><th>2</th><th>5</th><th>20</th><th>60</th></tr><tr><td>m</td><td>0</td><td>0.94</td><td>1.11</td><td>1.13</td><td>1.03</td><td>0.93</td></tr><tr><td>b</td><td>0</td><td>0.36</td><td>0.45</td><td>0.54</td><td>0.82</td><td>1.11</td></tr><tr><td>error</td><td>10.80</td><td>0.77</td><td>0.38</td><td>0.32</td><td>0.23</td><td>0.18</td></tr></table>\n\nHeight after 20 steps in the narrow valley (start: 4.48):\n\n<table><tr><th>learning rate</th><th>0.10</th><th>0.12</th><th>0.15</th><th>0.18</th><th>0.19</th><th>0.20</th></tr><tr><td>height</td><td>0.019</td><td>0.008</td><td>0.002</td><td>0.001</td><td>0.048</td><td>3.2</td></tr></table>'
  },
  why: {
    de: '**Warum rechnet man den tiefsten Punkt nicht einfach aus?** Bei einer Geraden geht das, dafür gibt es eine fertige Formel. Bei einem [[neuron_ki|neuronalen Netz]] mit Millionen Zahlen gibt es keine. Alle Möglichkeiten durchzuprobieren scheidet auch aus: Schon bei 20 Zahlen mit je 10 Einstellungen wären es 10²⁰ Versuche. Der Gradient sagt dagegen auf einen Schlag, in welche Richtung sich **alle** Zahlen bewegen sollen.\n\n**Woher kommt der Gradient?** Aus der Ableitung. Für jede Stellschraube fragt man: Wie ändert sich der Fehler, wenn ich nur an ihr ein wenig drehe? Alle Antworten zusammen bilden einen Pfeil. In einem Netz mit vielen Schichten rechnet man ihn mit der Kettenregel von hinten nach vorn aus. Dieses Verfahren heißt **Backpropagation**. Es kostet nur etwa so viel wie zweimal vorwärts rechnen, egal wie viele Stellschrauben es gibt.\n\n**Warum sind schmale Täler so lästig?** Quer zum Tal ist es steil, längs dazu flach. Eine Schrittweite, die quer gerade noch gut geht, ist längs viel zu klein. Also wandert die Kugel im Zickzack und kommt kaum voran. **Schwung** hilft: Das Hin und Her hebt sich auf, die gemeinsame Richtung verstärkt sich.\n\n**Warum fliegt die Kugel bei zu großen Schritten davon?** Sie landet auf der anderen Talseite, und zwar höher als vorher. Dort ist es steiler, also wird der nächste Schritt noch länger. Das schaukelt sich auf. In der Praxis erscheinen dann plötzlich riesige Zahlen, und das Training ist verdorben.\n\n**Bleibt man nicht ständig in schlechten Tälern hängen?** Bei zwei Zahlen ja. Bei Millionen überraschend selten. Ein echtes Tal muss in **jeder** Richtung bergauf führen. Bei so vielen Richtungen geht es fast immer irgendwo noch hinunter. Solche Stellen heißen Sattelpunkte. Dort ist es flach, und man braucht Geduld oder Schwung.\n\n**Warum nimmt man nur einen Teil der Daten?** Den Fehler über Millionen Bilder zu berechnen dauert lange. Darum schätzt man ihn aus einer kleinen Zufallsauswahl, etwa 64 Bildern, und macht sofort einen Schritt. Der Weg wird zittrig, aber man kommt viel schneller voran. Das Zittern hilft sogar, aus flachen Mulden herauszukommen.\n\n**Ist der kleinste Fehler immer das Ziel?** Nein. Ein Modell kann die Übungsdaten auswendig lernen und bei neuen versagen, wie jemand, der nur die Lösungen des letzten Tests kennt. Darum prüft man ständig an Daten, die es nie gesehen hat. Wird es dort schlechter, hört man auf, auch wenn der Übungsfehler weiter sinkt.\n\n**Bleibt die Lernrate immer gleich?** Meist nicht. Am Anfang ist man weit weg vom Ziel und darf große Schritte machen. Später zittert die Kugel um den Talboden herum, dann verkleinert man die Schritte. Moderne Verfahren gehen noch weiter: Sie führen für jede einzelne Stellschraube Buch, wie steil es dort zuletzt war, und passen die Schrittweite an. Das bekannteste heißt Adam. In einem schmalen Tal macht es quer kleine und längs große Schritte, also genau das, was der einfachen Regel fehlt.',
    zh: '**为什么不直接算出最低点？** 对直线可以，有现成的公式。对含有几百万个数的[[neuron_ki|神经网络]]就没有公式了。逐一试遍也不行：仅 20 个数，每个 10 种取值，就要试 10²⁰ 次。梯度却能一下子告诉你，**所有**的数该往哪个方向动。\n\n**梯度从哪里来？** 来自导数。对每个可调参数都问一句：只把它拧动一点点，误差会怎样变？所有答案合成一支箭头。在多层网络里，用链式法则从后往前计算，这叫**反向传播**。无论有多少参数，代价大约只相当于正着算两遍。\n\n**狭窄的山谷为什么这么麻烦？** 横着很陡，顺着很平。横向刚好合适的步长，对纵向来说太小了。于是小球走之字形，几乎不前进。**惯性**能帮忙：来回的摆动互相抵消，共同的方向得到加强。\n\n**步子太大时小球为什么会飞走？** 它落到山谷另一侧，而且比原来更高。那里更陡，下一步就更长，于是越来越剧烈。实际训练中，会突然冒出巨大的数字，训练就毁了。\n\n**不会老是困在不好的谷里吗？** 只有两个数时会。有几百万个数时却出奇地少见。真正的谷必须在**每个**方向上都是上坡。方向那么多，几乎总有一个还能往下走。这种地方叫鞍点，那里很平，需要耐心或惯性。\n\n**为什么只用一部分数据？** 对几百万张图计算误差太费时间。所以随机抽一小批，例如 64 张，估计一下就马上走一步。路线会抖动，但前进快得多。抖动甚至有助于走出浅坑。\n\n**误差最小总是目标吗？** 不是。模型可能把练习数据背下来，遇到新数据就失灵，就像只记得上次考试答案的人。所以要不断用它从未见过的数据检验。一旦那里变差，就停止训练，即使练习误差还在下降。\n\n**学习率一直不变吗？** 通常不是。开始时离目标还远，可以迈大步。后来小球在谷底附近抖动，就把步子缩小。现代方法更进一步：为每个参数分别记录那里最近有多陡，并据此调整步长。最有名的叫 Adam。在狭窄的山谷里，它横向走小步，纵向走大步，这正是简单规则所欠缺的。',
    en: '**Why not simply calculate the lowest point?** For a line that works, there is a ready formula. For a [[neuron_ki|neural network]] with millions of numbers there is none. Trying out all possibilities is no option either: with only 20 numbers with 10 settings each it would be 10²⁰ attempts. The gradient, however, says at one stroke in which direction **all** the numbers should move.\n\n**Where does the gradient come from?** From the derivative. For every adjusting screw one asks: how does the error change if I turn only this one a little? All the answers together form an arrow. In a network with many layers it is worked out with the chain rule from back to front. This method is called **backpropagation**. It costs only about as much as calculating forwards twice, no matter how many adjusting screws there are.\n\n**Why are narrow valleys such a nuisance?** Across the valley it is steep, along it flat. A step size that is just all right across is far too small along. So the ball wanders in a zigzag and hardly gets ahead. **Momentum** helps: the to and fro cancels, the common direction is strengthened.\n\n**Why does the ball fly off with steps that are too large?** It lands on the other side of the valley, and higher than before. There it is steeper, so the next step becomes even longer. This builds up. In practice huge numbers suddenly appear, and the training is ruined.\n\n**Does one not constantly get stuck in bad valleys?** With two numbers, yes. With millions surprisingly rarely. A true valley has to lead uphill in **every** direction. With so many directions there is almost always one that still goes down. Such places are called saddle points. It is flat there, and one needs patience or momentum.\n\n**Why is only a part of the data used?** Calculating the error over millions of pictures takes long. So it is estimated from a small random selection, say 64 pictures, and a step is taken at once. The path becomes shaky, but one gets ahead much faster. The shaking even helps to get out of shallow hollows.\n\n**Is the smallest error always the goal?** No. A model can learn the practice data by heart and fail with new ones, like somebody who only knows the answers to the last test. So it is constantly checked with data it has never seen. If it gets worse there, one stops, even if the practice error goes on falling.\n\n**Does the learning rate always stay the same?** Mostly not. At the beginning one is far from the goal and may take large steps. Later the ball trembles around the valley floor, then the steps are made smaller. Modern methods go further still: for every single adjusting screw they keep a record of how steep it was there lately and adapt the step size. The best known is called Adam. In a narrow valley it takes small steps across and large ones along, which is exactly what the simple rule lacks.'
  },
  formula: {
    intro: { de: 'Die Regel für einen Schritt', zh: '走一步的规则', en: 'The rule for one step' },
    eq: { de: 'w_neu = w − η · dL/dw', zh: 'w_新 = w − η · dL/dw', en: 'w_new = w − η · dL/dw' },
    read: {
      de: 'Der neue Wert ist der alte minus Lernrate mal Ableitung des Fehlers nach diesem Wert.',
      zh: '新值等于旧值减去学习率乘以误差对该值的导数。',
      en: 'The new value is the old one minus the learning rate times the derivative of the error with respect to this value.'
    },
    symbols: [
      ['w', { de: 'eine verstellbare Zahl, ein Gewicht', zh: '一个可调的数，即权重', en: 'an adjustable number, a weight' }],
      ['η', { de: 'Lernrate (sprich: eta)', zh: '学习率（读作 eta）', en: 'learning rate (say: eta)' }],
      ['L', { de: 'Fehler', zh: '误差', en: 'error' }]
    ],
    example: {
      de: 'L(w) = (w − 5)², Start bei w = 1, Lernrate 0,25. Die Ableitung ist 2 · (w − 5).\n\n1. Ableitung bei 1: 2 · (1 − 5) = −8, also w = 1 + 0,25 · 8 = 3\n\n2. Ableitung bei 3: −4, also w = 3 + 1 = 4\n\n3. Ableitung bei 4: −2, also w = 4,5\n\nDer Abstand zum Ziel halbiert sich jedes Mal: 4, 2, 1, 0,5. Mit Lernrate 1 spränge w dagegen ewig zwischen 1 und 9 hin und her.',
      zh: 'L(w) = (w − 5)²，起点 w = 1，学习率 0.25。导数是 2 · (w − 5)。\n\n1. 在 1 处的导数：2 · (1 − 5) = −8，所以 w = 1 + 0.25 · 8 = 3\n\n2. 在 3 处的导数：−4，所以 w = 3 + 1 = 4\n\n3. 在 4 处的导数：−2，所以 w = 4.5\n\n到目标的距离每次减半：4、2、1、0.5。如果学习率是 1，w 就会永远在 1 和 9 之间来回跳。',
      en: 'L(w) = (w − 5)², start at w = 1, learning rate 0.25. The derivative is 2 · (w − 5).\n\n1. Derivative at 1: 2 · (1 − 5) = −8, so w = 1 + 0.25 · 8 = 3\n\n2. Derivative at 3: −4, so w = 3 + 1 = 4\n\n3. Derivative at 4: −2, so w = 4.5\n\nThe distance to the goal halves every time: 4, 2, 1, 0.5. With learning rate 1, however, w would jump back and forth between 1 and 9 for ever.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Maschine sieht die ganze Landschaft.“', zh: '“机器能看见整个地形。”', en: '"The machine sees the whole landscape."' },
      fix: {
        de: 'Sie kennt nur Höhe und Steigung an ihrem Standort, wie ein Wanderer im Nebel.',
        zh: '它只知道所在位置的高度和坡度，就像雾中的行人。',
        en: 'It knows only the height and slope where it stands, like a hiker in fog.'
      }
    },
    {
      claim: { de: '„Der Gradient zeigt nach unten.“', zh: '“梯度指向下坡。”', en: '"The gradient points downhill."' },
      fix: {
        de: 'Er zeigt nach oben, zum steilsten Anstieg. Deshalb steht in der Regel ein Minus.',
        zh: '它指向上坡最陡的方向，所以公式里有个减号。',
        en: 'It points uphill, to the steepest ascent. That is why there is a minus in the rule.'
      }
    },
    {
      claim: { de: '„Eine größere Lernrate lernt immer schneller.“', zh: '“学习率越大，学得越快。”', en: '"A larger learning rate always learns faster."' },
      fix: {
        de: 'Nur bis zu einer Grenze. Danach zittert der Fehler oder wächst.',
        zh: '只在一定限度内。超过之后误差会抖动甚至增大。',
        en: 'Only up to a limit. Beyond it the error shakes or grows.'
      }
    },
    {
      claim: { de: '„Die KI probiert zufällig herum, bis es passt.“', zh: '“人工智能是随便乱试，直到凑对。”', en: '"The AI tries things at random until it fits."' },
      fix: {
        de: 'Zufällig ist nur der Start. Jeder Schritt danach folgt einer Rechnung.',
        zh: '只有起点是随机的，之后每一步都是算出来的。',
        en: 'Only the start is random. Every step after that follows a calculation.'
      }
    }
  ],
  life: {
    de: '**Sprachmodelle**: Beim Training eines großen Modells werden Milliarden Zahlen gleichzeitig verstellt, hunderttausende Schritte lang. Das dauert Wochen und braucht so viel Strom wie eine kleine Stadt.\n\n**Handykamera**: Beim Scharfstellen misst sie den Kontrast, verschiebt die Linse ein Stück und prüft, ob es besser wurde. Auch das ist Bergsteigen im Nebel.\n\n**Wasser**: Ein Bach folgt überall dem steilsten Gefälle. Bleibt er in einer Mulde stecken, entsteht ein See, ein lokales Minimum.\n\n**Medizin**: Bei einer Bestrahlung sucht ein Programm so nach Winkeln und Stärken, dass der Tumor viel und das gesunde Gewebe wenig abbekommt.',
    zh: '**语言模型**：训练大型模型时，几十亿个数同时被调整，要走几十万步，历时数周，用电量堪比一座小城市。\n\n**手机相机**：对焦时测量对比度，把镜头移动一点，看看是否变好。这也是雾中爬山。\n\n**流水**：小溪处处沿最陡的坡往下流。困在洼地里就形成湖，也就是一个局部最小值。\n\n**医学**：放射治疗时，程序就这样寻找角度和强度，使肿瘤受到的剂量大，健康组织受到的剂量小。',
    en: '**Language models**: when a large model is trained, billions of numbers are adjusted at the same time, for hundreds of thousands of steps. This takes weeks and needs as much electricity as a small town.\n\n**Phone camera**: when focusing it measures the contrast, moves the lens a bit and checks whether it got better. This too is climbing in fog.\n\n**Water**: a brook follows the steepest slope everywhere. If it gets stuck in a hollow, a lake forms, a local minimum.\n\n**Medicine**: in radiation treatment a program searches in this way for angles and strengths so that the tumour gets a lot and the healthy tissue little.'
  },
  quiz: [
    {
      q: {
        de: 'L(w) = w², Start bei w = 4, Lernrate 0,5. Wo steht w nach einem Schritt?',
        zh: 'L(w) = w²，起点 w = 4，学习率 0.5。一步之后 w 在哪里？',
        en: 'L(w) = w², start at w = 4, learning rate 0.5. Where is w after one step?'
      },
      options: [{ de: 'bei 2', zh: '2', en: 'at 2' }, { de: 'bei 0', zh: '0', en: 'at 0' }, { de: 'bei −4', zh: '−4', en: 'at −4' }],
      answer: 1,
      explain: { de: '4 − 0,5 · 2 · 4 = 0, genau im Tal.', zh: '4 − 0.5 · 2 · 4 = 0，正好在谷底。', en: '4 − 0.5 · 2 · 4 = 0, exactly in the valley.' }
    },
    {
      q: {
        de: 'Ein Modell macht bei den Übungsdaten 1 % Fehler, bei neuen Daten 30 %. Was ist passiert?',
        zh: '一个模型在练习数据上错 1 %，在新数据上错 30 %。这是怎么回事？',
        en: 'A model makes 1 % errors on the practice data and 30 % on new data. What has happened?'
      },
      options: [
        { de: 'Es hat die Übungsdaten auswendig gelernt.', zh: '它把练习数据背下来了。', en: 'It has learned the practice data by heart.' },
        { de: 'Die Lernrate war null.', zh: '学习率是零。', en: 'The learning rate was zero.' },
        { de: 'Es ist in keinem Tal angekommen.', zh: '它没有到达任何谷底。', en: 'It has not arrived in any valley.' }
      ],
      answer: 0,
      explain: {
        de: 'Bei den Übungsdaten ist der Fehler ja klein. Es fehlt die Übertragung auf Neues.',
        zh: '练习数据上的误差确实很小，缺的是举一反三。',
        en: 'On the practice data the error is small. What is missing is the transfer to new things.'
      }
    },
    {
      q: { de: 'Warum hilft Schwung in einem langen, schmalen Tal?', zh: '为什么惯性在狭长的山谷里有帮助？', en: 'Why does momentum help in a long, narrow valley?' },
      options: [
        { de: 'Er macht das Tal breiter.', zh: '它让山谷变宽。', en: 'It makes the valley wider.' },
        { de: 'Er verkleinert die Zahl der Stellschrauben.', zh: '它减少可调参数的数量。', en: 'It reduces the number of adjusting screws.' },
        { de: 'Das Hin und Her hebt sich auf, die Bewegung längs summiert sich.', zh: '来回摆动互相抵消，沿山谷的运动不断累加。', en: 'The to and fro cancels, the movement along adds up.' }
      ],
      answer: 2,
      explain: {
        de: 'Quer wechselt die Richtung bei jedem Schritt, längs bleibt sie gleich.',
        zh: '横向每步都换方向，纵向始终不变。',
        en: 'Across, the direction changes at every step, along, it stays the same.'
      }
    }
  ],
  ledger: [
    { v: 10.8, calc: () => (1 + 6.25 + 6.25 + 20.25 + 20.25) / 5, note: undefined },
    { v: 0.94, calc: () => 0.06 * 2 * (2.5 + 5 + 13.5 + 18) / 5, note: 'rounded' },
    { v: 0.36, calc: () => 0.06 * 2 * 15 / 5, note: undefined },
    { v: 4.48, calc: () => (1.6 ** 2 + 10 * 0.8 ** 2) / 2, note: undefined },
    { v: 0.019, calc: () => (1.6 * 0.9 ** 20) ** 2 / 2, note: 'rounded' },
    { v: 0.048, calc: () => ((1.6 * 0.81 ** 20) ** 2 + 10 * (0.8 * 0.9 ** 20) ** 2) / 2, note: 'rounded' },
    { v: 3.2, calc: () => ((1.6 * 0.8 ** 20) ** 2 + 10 * 0.64) / 2, note: 'rounded' },
    { v: 3, calc: () => 1 + 0.25 * 8, note: undefined },
    { v: 4.5, calc: () => 4 + 0.25 * 2, note: undefined },
    { v: 9, calc: () => 1 + 8, note: undefined }
  ]
});
