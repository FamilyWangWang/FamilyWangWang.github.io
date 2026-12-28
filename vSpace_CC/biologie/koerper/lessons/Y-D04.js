/* Y-D04 · Myelin: Wie Nerven schnell werden / 髓鞘：神经怎样变快 / Myelin: how nerves become fast */
Lab.lesson({
  id: 'Y-D04',
  requires: [{ src: 'sims/myelin3d.js', module: true }],
  sim: () => Sims.myelin3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'renn', my: false, d: '1', reset: true, locked: ['my', 'd'] },
      text: {
        de: 'Ein [[aktionspotenzial|Aktionspotenzial]] läuft eine Nervenfaser entlang. In einer dünnen, nackten Faser muss es an **jeder Stelle** der Membran neu entstehen. Das dauert.\n\nMit rund 1 m/s kommt das Signal hier voran. Vom Fuß bis zum Rückenmark wäre es eine Sekunde unterwegs. Zum Laufen wäre das viel zu langsam.',
        zh: '[[aktionspotenzial|动作电位]]沿着神经纤维前进。在细而裸露的纤维里，它必须在膜的**每一处**重新产生，这很费时间。\n\n这里信号的速度约为 1 m/s，从脚到脊髓要走一秒。这样的速度根本没法跑步。',
        en: 'An [[aktionspotenzial|action potential]] runs along a nerve fibre. In a thin, naked fibre it has to arise anew at **every point** of the membrane. That takes time.\n\nHere the signal advances at about 1 m/s. From the foot to the spinal cord it would take a second. That would be far too slow for running.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'renn', my: false, d: '1', hide: true, reset: true, locked: ['my', 'd'] },
      text: {
        de: 'Der Tintenfisch macht seine Fasern dick: 500 µm, ohne Hülle. Bei uns sind Fasern nur 5 µm dick, aber mit einer fettigen **Myelinhülle** umwickelt. Welche ist schneller?',
        zh: '枪乌贼把神经纤维做得很粗：500 µm，没有髓鞘。我们的纤维只有 5 µm，但裹着一层脂肪性的**髓鞘**。哪一种更快？',
        en: 'The squid makes its fibres thick: 500 µm, without a sheath. Our fibres are only 5 µm thick but wrapped in a fatty **myelin sheath**. Which is faster?'
      },
      options: [
        { de: 'die des Tintenfischs, etwa zehnmal so schnell', zh: '枪乌贼的，快约十倍', en: 'that of the squid, about ten times as fast' },
        { de: 'die mit Hülle, ein wenig schneller', zh: '有髓鞘的，略快一些', en: 'the one with the sheath, a little faster' },
        { de: 'die des Tintenfischs, ein wenig schneller', zh: '枪乌贼的，略快一些', en: 'that of the squid, a little faster' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'renn', my: false, d: '1', reset: true },
      text: {
        de: 'Miss die nackte Faser mit 500 µm und dann die umhüllten mit 5 µm und 20 µm.',
        zh: '测量 500 µm 的裸纤维，再测 5 µm 和 20 µm 的有髓鞘纤维。',
        en: 'Measure the naked fibre with 500 µm and then the sheathed ones with 5 µm and 20 µm.'
      },
      goal: s => ['v:n500', 'v:m5', 'v:m20'].every(x => s.seen.includes(x)),
      done: {
        de: '25 m/s ohne Hülle, 30 m/s mit Hülle bei einem Hundertstel der Dicke! Und 120 m/s bei 20 µm. Unter der Hülle ist die Faser isoliert. Nur an den **Schnürringen** (blau) entsteht das Signal neu. Dazwischen eilt es als elektrisches Feld fast ohne Zeitverlust voraus. Es scheint zu springen: **saltatorische Leitung**.',
        zh: '无髓鞘 25 m/s；有髓鞘 30 m/s，而粗细只有百分之一！20 µm 时达到 120 m/s。髓鞘下面的纤维是绝缘的，信号只在**郎飞结**（蓝色）处重新产生，中间以电场形式几乎不耽误地向前传。看起来像在跳：**跳跃式传导**。',
        en: '25 m/s without a sheath, 30 m/s with one at a hundredth of the thickness! And 120 m/s at 20 µm. Under the sheath the fibre is insulated. Only at the **nodes** (blue) does the signal arise anew. In between it rushes ahead as an electric field almost without delay. It seems to jump: **saltatory conduction**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'loch', n: 1, warm: false, reset: true, locked: ['n', 'warm'] },
      text: {
        de: 'Bei der Krankheit **Multiple Sklerose** greift die eigene Abwehr die Myelinhüllen im Gehirn und Rückenmark an.\n\nWo eine Hülle fehlt, fließt Strom durch die Membran ab. Am nächsten gesunden Schnürring kommt weniger Spannung an. Im Modell sind es 100 mV bei voller Hülle, und jede zerstörte Hülle halbiert den Wert. Damit das Signal weiterläuft, braucht der Ring mindestens **20 mV**.',
        zh: '患有**多发性硬化**时，自身的免疫系统会攻击脑和脊髓中的髓鞘。\n\n缺了髓鞘的地方，电流会从膜漏走，到达下一个正常郎飞结的电压就变小。模型中，髓鞘完整时为 100 mV，每损坏一段就减半。要让信号继续前进，郎飞结至少需要 **20 mV**。',
        en: 'In the disease **multiple sclerosis** the body’s own defence attacks the myelin sheaths in the brain and spinal cord.\n\nWhere a sheath is missing, current leaks away through the membrane. Less voltage arrives at the next healthy node. In the model it is 100 mV with a full sheath, and every destroyed sheath halves the value. For the signal to go on, the node needs at least **20 mV**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'loch', n: 0, warm: false, reset: true },
      text: {
        de: 'Wie viele zerstörte Hüllen hintereinander verkraftet das Signal? Finde die erste Zahl, bei der es stecken bleibt. Prüfe dann **2 zerstörte Hüllen** bei zu warmem Körper.',
        zh: '信号能承受连续几段髓鞘受损？找出第一个让信号停住的数目。然后在体温过高时试一试 **2 段受损**。',
        en: 'How many destroyed sheaths in a row can the signal cope with? Find the first number at which it gets stuck. Then check **2 destroyed sheaths** with the body too warm.'
      },
      goal: s => s.seen.includes('l:20') && s.seen.includes('l:30') && s.seen.includes('l:21'),
      done: {
        de: 'Zwei gehen gerade noch (25 mV), drei nicht mehr (12,5 mV). Bei Wärme schließen sich die Kanäle schneller, und das Signal wird schwächer: Schon zwei zerstörte Hüllen blockieren es. Viele Betroffene sehen deshalb nach einem heißen Bad kurz schlechter. Kühlt der Körper ab, wird es wieder besser.',
        zh: '两段勉强还行（25 mV），三段就不行了（12.5 mV）。体温升高时通道关得更快，信号变弱：两段受损就会堵住。所以许多患者洗热水澡后视力会暂时变差，凉下来又会好转。',
        en: 'Two just about work (25 mV), three no longer do (12.5 mV). In warmth the channels close faster and the signal becomes weaker: even two destroyed sheaths block it. That is why many people with the disease see less well for a while after a hot bath. When the body cools down, it gets better again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mess', x: 10, krank: false, hide: true, reset: true, locked: ['x', 'krank'] },
      text: {
        de: 'So misst man die Geschwindigkeit in der Praxis: ein kleiner Stromreiz am Arm, und ein Fühler am Daumen misst die Zeit bis zum Zucken. In dieser Zeit steckt auch die Übertragung auf den Muskel. Wie erhält man trotzdem die Geschwindigkeit im Nerv?',
        zh: '诊所里这样测速度：在手臂上给一个小电刺激，拇指上的传感器记录到抽动的时间。这段时间还包括信号传给肌肉所需的时间。怎样才能得到神经中的速度？',
        en: 'This is how the speed is measured at the doctor’s: a small electric stimulus on the arm, and a sensor on the thumb measures the time until the twitch. This time also includes the transfer to the muscle. How do you still get the speed in the nerve?'
      },
      options: [
        {
          de: 'Man reizt an zwei Stellen und rechnet mit den Unterschieden von Weg und Zeit.',
          zh: '在两处刺激，用距离差和时间差来计算。',
          en: 'Stimulate at two places and calculate with the differences in distance and time.'
        },
        { de: 'Man teilt den ganzen Weg durch die ganze Zeit.', zh: '用总距离除以总时间。', en: 'Divide the whole distance by the whole time.' },
        { de: 'Man reizt stärker, dann fällt die Übertragung weg.', zh: '加大刺激，传递时间就没有了。', en: 'Stimulate more strongly, then the transfer time disappears.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mess', x: 10, krank: false, reset: true },
      text: {
        de: 'Miss beim gesunden Nerv bei **10 cm** und **30 cm**, dann ebenso beim kranken. Berechne jeweils Wegunterschied durch Zeitunterschied.',
        zh: '在正常神经上测 **10 cm** 和 **30 cm**，再对受损的神经同样测量。分别用距离差除以时间差。',
        en: 'Measure the healthy nerve at **10 cm** and **30 cm**, then do the same with the ill one. In each case divide the difference in distance by the difference in time.'
      },
      goal: s => ['x:100', 'x:300', 'x:101', 'x:301'].every(x => s.seen.includes(x)),
      done: {
        de: 'Gesund: 0,20 m / 4,0 ms = **50 m/s**. Krank: 0,20 m / 8,0 ms = **25 m/s**. Die feste Verzögerung am Muskel (2,1 ms) fällt beim Abziehen heraus. Mit dieser Messung finden Ärztinnen und Ärzte Schäden an den Hüllen, ohne den Nerv freizulegen.',
        zh: '正常：0.20 m / 4.0 ms = **50 m/s**。受损：0.20 m / 8.0 ms = **25 m/s**。肌肉处固定的延迟（2.1 ms）在相减时抵消了。医生用这种测量就能发现髓鞘损伤，不必切开。',
        en: 'Healthy: 0.20 m / 4.0 ms = **50 m/s**. Ill: 0.20 m / 8.0 ms = **25 m/s**. The fixed delay at the muscle (2.1 ms) cancels when you subtract. With this measurement doctors find damage to the sheaths without laying the nerve bare.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist eine Faser mit Myelinhülle schneller?', zh: '有髓鞘的纤维为什么更快？', en: 'Why is a fibre with a myelin sheath faster?' },
          options: [
            { de: 'Fett leitet Strom besser als Wasser.', zh: '脂肪比水更导电。', en: 'Fat conducts electricity better than water.' },
            { de: 'Sie enthält mehr Kanäle auf ganzer Länge.', zh: '全长都有更多通道。', en: 'It contains more channels along its whole length.' },
            {
              de: 'Das Aktionspotenzial muss nur an den Schnürringen neu entstehen.',
              zh: '动作电位只需在郎飞结处重新产生。',
              en: 'The action potential has to arise anew only at the nodes.'
            }
          ],
          answer: 2,
          explain: { de: 'Myelin isoliert. Dazwischen fällt der langsame Teil weg.', zh: '髓鞘起绝缘作用，中间省去了慢的环节。', en: 'Myelin insulates. In between the slow part is left out.' }
        },
        {
          q: {
            de: 'Reiz bei 8 cm: 3,6 ms. Reiz bei 28 cm: 8,6 ms. Wie schnell leitet der Nerv?',
            zh: '在 8 cm 处刺激：3.6 ms；在 28 cm 处：8.6 ms。神经的传导速度是多少？',
            en: 'Stimulus at 8 cm: 3.6 ms. Stimulus at 28 cm: 8.6 ms. How fast does the nerve conduct?'
          },
          options: [
            { de: 'etwa 33 m/s', zh: '约 33 m/s', en: 'about 33 m/s' },
            { de: '40 m/s', zh: '40 m/s', en: '40 m/s' },
            { de: 'etwa 22 m/s', zh: '约 22 m/s', en: 'about 22 m/s' }
          ],
          answer: 1,
          explain: { de: '0,20 m / 5,0 ms = 40 m/s', zh: '0.20 m / 5.0 ms = 40 m/s', en: '0.20 m / 5.0 ms = 40 m/s' }
        },
        {
          q: {
            de: 'Warum haben Wirbeltiere Myelin und nicht einfach dicke Fasern?',
            zh: '脊椎动物为什么用髓鞘，而不是干脆用粗纤维？',
            en: 'Why do vertebrates have myelin and not simply thick fibres?'
          },
          options: [
            {
              de: 'Weil tausend dicke Fasern viel zu viel Platz und Energie bräuchten',
              zh: '因为上千根粗纤维会占用太多空间和能量',
              en: 'because a thousand thick fibres would need far too much space and energy'
            },
            { de: 'Weil dicke Fasern gar keine Signale leiten', zh: '因为粗纤维根本不能传导信号', en: 'because thick fibres do not conduct signals at all' },
            { de: 'Weil Myelin auch die Muskeln bewegt', zh: '因为髓鞘还能带动肌肉', en: 'because myelin also moves the muscles' }
          ],
          answer: 0,
          explain: {
            de: 'Unser Sehnerv hat rund eine Million Fasern auf wenigen Millimetern.',
            zh: '我们的视神经在几毫米内就有约一百万根纤维。',
            en: 'Our optic nerve has about a million fibres within a few millimetres.'
          }
        }
      ]
    }
  ]
});
