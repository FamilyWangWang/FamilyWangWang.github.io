/* M-C32 · Wissen: Reibung am umschlungenen Stift */
Lab.deep({
  id: 'M-C32',
  lead: {
    de: 'Jede Windung teilt die nötige Kraft durch denselben Faktor. Die Dicke des Stifts spielt keine Rolle.',
    zh: '每一圈都让所需的力除以同一个倍数。铅笔的粗细不起作用。',
    en: 'Each turn divides the force needed by the same factor. The thickness of the pencil plays no part.'
  },
  seen: {
    de: 'Becher 200 g, Reibungszahl 0,3, fester runder Stift.\n\n<table><tr><th>Windungen</th><th>Winkel</th><th>nötige Masse</th></tr><tr><td>0,5</td><td>180°</td><td>77,9 g</td></tr><tr><td>1,5</td><td>540°</td><td>11,8 g</td></tr><tr><td>2,5</td><td>900°</td><td>1,8 g</td></tr><tr><td>3,5</td><td>1260°</td><td>0,27 g</td></tr></table>\n\nBei 1,5 Windungen braucht man mit Reibungszahl 0,2 schon 30,4 g, mit 0,4 nur 4,6 g. Ob der Stift 8 mm oder 32 mm dick ist, ändert nichts.',
    zh: '杯子 200 g，摩擦因数 0.3，固定的圆铅笔。\n\n<table><tr><th>圈数</th><th>角度</th><th>所需质量</th></tr><tr><td>0.5</td><td>180°</td><td>77.9 g</td></tr><tr><td>1.5</td><td>540°</td><td>11.8 g</td></tr><tr><td>2.5</td><td>900°</td><td>1.8 g</td></tr><tr><td>3.5</td><td>1260°</td><td>0.27 g</td></tr></table>\n\n绕 1.5 圈时，摩擦因数 0.2 需要 30.4 g，0.4 只需 4.6 g。铅笔直径是 8 mm 还是 32 mm 都没有影响。',
    en: 'Cup 200 g, coefficient of friction 0.3, fixed round pencil.\n\n<table><tr><th>turns</th><th>angle</th><th>mass needed</th></tr><tr><td>0.5</td><td>180°</td><td>77.9 g</td></tr><tr><td>1.5</td><td>540°</td><td>11.8 g</td></tr><tr><td>2.5</td><td>900°</td><td>1.8 g</td></tr><tr><td>3.5</td><td>1260°</td><td>0.27 g</td></tr></table>\n\nAt 1.5 turns you need 30.4 g with a coefficient of 0.2, but only 4.6 g with 0.4. Whether the pencil is 8 mm or 32 mm thick changes nothing.'
  },
  why: {
    de: '**Woher kommt die Reibung?** Ein gespannter Faden, der um eine Kurve läuft, drückt nach innen auf den Stift. Je stärker er gespannt ist, desto stärker drückt er. Und je stärker er drückt, desto größer kann die Reibung werden. Die Reibungszahl sagt, welcher Bruchteil der Druckkraft höchstens als Reibung zur Verfügung steht.\n\n**Warum wird geteilt und nicht abgezogen?** Verfolge den Faden vom Becher aus. Am ersten Stückchen des Stifts ist er voll gespannt, drückt kräftig und wird kräftig gehalten. Dahinter ist seine Spannung schon ein bisschen kleiner. Am nächsten Stückchen drückt er deshalb etwas schwächer und verliert etwas weniger. Jedes Stück nimmt **denselben Bruchteil** der noch vorhandenen Spannung weg. So etwas heißt exponentielle Abnahme. Du kennst sie vielleicht vom Bierschaum oder vom Abkühlen einer Tasse.\n\n**Was heißt das in Zahlen?** Bei Reibungszahl 0,3 bleiben nach einer ganzen Windung nur 15 % der Kraft übrig. Man teilt also durch rund 6,6. Nach zwei Windungen sind es 15 % von 15 %, das sind gut 2 %. Nach drei Windungen liegt man bei 0,35 %.\n\n**Warum ist die Dicke egal?** Stell dir eine doppelt so dicke Stange vor. Der Faden biegt dort sanfter ab und drückt auf jeden Zentimeter nur halb so stark. Dafür liegt er doppelt so viele Zentimeter an. Halb mal doppelt ist eins. Übrig bleibt nur der **Winkel**, um den der Faden seine Richtung ändert. Das ist überraschend, aber gut messbar. Bei sehr dünnen Stäben oder steifen Seilen stimmt es nicht mehr, weil man Kraft zum Biegen braucht.\n\n**Wer hält den Becher wirklich?** Die Büroklammern jedenfalls nicht. Der Faden zieht am Stift, und die Halterung hält den Stift. Der muss fast das ganze Gewicht von Becher und Klammern tragen und außerdem eine **Drehkraft** aushalten: Der Becher versucht, den Stift zu drehen. Hältst du ihn nur locker in der Hand, dreht er sich, und der Becher fällt.\n\n**Braucht man die Klammern überhaupt?** Ja. Wäre am anderen Ende gar kein Zug, dann läge der Faden dort lose auf und würde nicht drücken. Ohne Druck gibt es keine Reibung, und null geteilt oder malgenommen bleibt null. Eine winzige Kraft genügt, aber ganz ohne geht es nicht. In echt reicht nach vielen Windungen oft schon das Gewicht des herabhängenden Fadens.\n\n**Und in der anderen Richtung?** Die gleiche Reibung arbeitet auch gegen dich. Willst du den Becher **hochziehen**, musst du bei einer halben Windung nicht 200 g überwinden, sondern 200 g mal 2,57, also rund 513 g. Zwischen 78 g und 513 g bewegt sich nichts. In diesem ganzen Bereich passt sich die Haftreibung an.\n\n**Wie prüft man das Gesetz?** Trage die gemessene Masse über der Zahl der Windungen auf. Eine gerade Linie kommt nicht heraus, sondern eine Kurve, die immer flacher wird. Teile dann jeden Wert durch den nächsten. Sind die Quotienten ungefähr gleich, passt das Modell. Aus dem Faktor 6,6 kann man die Reibungszahl zurückrechnen. Das ist ein beliebtes Verfahren, um sie zu messen.',
    zh: '**摩擦从哪里来？** 拉紧的细绳绕过弯处时，会向里压在铅笔上。拉得越紧，压得越重；压得越重，摩擦力就能越大。摩擦因数告诉我们，最多有多大一部分压力可以变成摩擦力。\n\n**为什么是除而不是减？** 从杯子这一端沿着细绳看过去。在铅笔的第一小段上，绳子绷得最紧，压得很重，被牢牢拉住。再往后，拉力已经小了一点，所以在下一小段上压得轻一些，减少的也少一些。每一小段都拿走剩余拉力的**同样比例**。这叫做指数衰减。你也许在啤酒泡沫或一杯茶变凉时见过它。\n\n**用数字来说？** 摩擦因数 0.3 时，绕一整圈后只剩下 15% 的力，也就是除以约 6.6。两圈后是 15% 的 15%，约 2% 多一点。三圈后只有 0.35%。\n\n**为什么粗细没有影响？** 想象一根两倍粗的棒。细绳在上面弯得更平缓，每厘米上的压力只有一半，但接触的长度是两倍。一半乘两倍等于一。剩下的只有细绳改变方向的**角度**。这很出人意料，却很容易测出来。对特别细的棒或很硬的绳子就不准了，因为弯折本身也需要力。\n\n**到底是谁拉住了杯子？** 反正不是回形针。细绳拉着铅笔，支架撑住铅笔。它要承担杯子和回形针的几乎全部重力，还要承受一个**转动的作用**：杯子想让铅笔转起来。如果你只是松松地拿着铅笔，它就会转动，杯子掉下来。\n\n**到底需不需要回形针？** 需要。如果另一端完全没有拉力，那里的细绳就松松地搭着，不会压紧。没有压力就没有摩擦，零无论乘还是除都是零。很小的力就够，但完全没有不行。实际上绕很多圈以后，下垂的一段细绳自身的重量往往就够了。\n\n**反过来呢？** 同样的摩擦也会阻碍你。如果想把杯子**拉上去**，绕半圈时要克服的不是 200 g，而是 200 g 乘 2.57，约 513 g。在 78 g 和 513 g 之间，什么都不动。在整个范围里，静摩擦力会自动调整。\n\n**怎样检验这个规律？** 把测得的质量对圈数作图。得到的不是直线，而是一条越来越平的曲线。再把每个值除以下一个值。如果商大致相同，模型就符合。由 6.6 这个倍数还可以反算出摩擦因数，这是测量它的常用方法。',
    en: '**Where does the friction come from?** A taut string that runs round a curve presses inwards on the pencil. The tighter it is, the harder it presses. And the harder it presses, the greater the friction can become. The coefficient of friction tells you what fraction of the pressing force is available as friction at most.\n\n**Why is it divided and not subtracted?** Follow the string from the cup. At the first little piece of the pencil it is fully taut, presses hard and is held firmly. Behind that its tension is already a little smaller. So at the next little piece it presses a bit less and loses a bit less. Each piece takes away **the same fraction** of the tension still present. This is called exponential decrease. You may know it from beer foam or from a cooling cup.\n\n**What does that mean in numbers?** With a coefficient of 0.3 only 15% of the force is left after one full turn. So you divide by about 6.6. After two turns it is 15% of 15%, that is a good 2%. After three turns you are at 0.35%.\n\n**Why does the thickness not matter?** Imagine a rod twice as thick. The string bends more gently there and presses on each centimetre only half as strongly. But it touches over twice as many centimetres. Half times twice is one. All that remains is the **angle** by which the string changes its direction. That is surprising but easy to measure. For very thin rods or stiff ropes it no longer holds, because force is needed for the bending.\n\n**Who really holds the cup?** Not the paper clips anyway. The string pulls on the pencil, and the stand holds the pencil. It has to bear almost the whole weight of cup and clips and also withstand a **turning effect**: the cup tries to turn the pencil. If you hold it only loosely in your hand, it turns, and the cup falls.\n\n**Do you need the clips at all?** Yes. If there were no pull at all at the other end, the string would lie loosely there and would not press. Without pressure there is no friction, and zero divided or multiplied stays zero. A tiny force is enough, but it does not work entirely without one. In reality, after many turns the weight of the string hanging down is often enough.\n\n**And in the other direction?** The same friction also works against you. If you want to **pull up** the cup, at half a turn you have to overcome not 200 g but 200 g times 2.57, so about 513 g. Between 78 g and 513 g nothing moves. In this whole range the static friction adapts.\n\n**How do you test the law?** Plot the measured mass against the number of turns. What comes out is not a straight line but a curve that gets flatter and flatter. Then divide each value by the next one. If the quotients are roughly equal, the model fits. From the factor 6.6 you can work back to the coefficient of friction. This is a popular method for measuring it.'
  },
  formula: {
    intro: { de: 'Kleinste Haltekraft am anderen Ende:', zh: '另一端所需的最小拉力：', en: 'Smallest holding force at the other end:' },
    eq: 'F₂ = F₁ / e^(μ · φ)',
    read: {
      de: 'Die Haltekraft ist die Last geteilt durch e hoch Reibungszahl mal Winkel.',
      zh: '拉力等于负载除以 e 的（摩擦因数乘角度）次方。',
      en: 'The holding force is the load divided by e to the power of coefficient of friction times angle.'
    },
    symbols: [
      ['F₁', { de: 'Last, hier das Gewicht des Bechers', zh: '负载，这里是杯子的重力', en: 'load, here the weight of the cup' }],
      ['F₂', { de: 'Haltekraft', zh: '拉住所需的力', en: 'holding force' }],
      ['μ', { de: 'Reibungszahl', zh: '摩擦因数', en: 'coefficient of friction' }],
      ['φ', { de: 'Winkel im Bogenmaß: eine Windung = 6,28', zh: '以弧度表示的角：一圈 = 6.28', en: 'angle in radians: one turn = 6.28' }],
      ['e', { de: 'feste Zahl 2,718…', zh: '固定的数 2.718…', en: 'fixed number 2.718…' }]
    ],
    example: {
      de: 'Eine Windung, μ = 0,3: 0,3 · 6,28 = 1,88, und e hoch 1,88 ist rund 6,6. Aus 77,9 g werden 77,9 : 6,6 ≈ 11,8 g.',
      zh: '一圈，μ = 0.3：0.3 × 6.28 = 1.88，e 的 1.88 次方约为 6.6。77.9 g 变成 77.9 ÷ 6.6 ≈ 11.8 g。',
      en: 'One turn, μ = 0.3: 0.3 · 6.28 = 1.88, and e to the power 1.88 is about 6.6. 77.9 g become 77.9 : 6.6 ≈ 11.8 g.'
    },
    deeper: {
      de: 'Ohne die Zahl e geht es auch. Miss den Faktor für **eine halbe** Windung, hier 200 : 77,9 = 2,57. Jede weitere halbe Windung teilt noch einmal durch 2,57. Für eine ganze sind es 2,57 · 2,57 ≈ 6,6, für anderthalb 2,57 · 2,57 · 2,57 ≈ 17. Und 200 : 17 ergibt wieder rund 11,8 g.',
      zh: '不用 e 也行。先测**半圈**的倍数，这里 200 ÷ 77.9 = 2.57。每再绕半圈，就再除以 2.57。一整圈是 2.57 × 2.57 ≈ 6.6，一圈半是 2.57 × 2.57 × 2.57 ≈ 17。200 ÷ 17 又得到约 11.8 g。',
      en: 'It also works without the number e. Measure the factor for **half** a turn, here 200 : 77.9 = 2.57. Every further half turn divides by 2.57 again. For a full one it is 2.57 · 2.57 ≈ 6.6, for one and a half 2.57 · 2.57 · 2.57 ≈ 17. And 200 : 17 gives about 11.8 g again.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so viele Windungen, halbe Kraft.“', zh: '“圈数加倍，力减半。”', en: '“Twice as many turns, half the force.”' },
      fix: {
        de: 'Jede Windung teilt durch den vollen Faktor. Von einer auf zwei Windungen sinkt die Kraft hier auf 15 %.',
        zh: '每一圈都除以整个倍数。这里从一圈到两圈，力降到 15%。',
        en: 'Each turn divides by the full factor. From one to two turns the force here falls to 15%.'
      }
    },
    {
      claim: { de: '„Ein dicker Poller hält besser als ein dünner.“', zh: '“粗的系缆桩比细的拉得更牢。”', en: '“A thick bollard holds better than a thin one.”' },
      fix: {
        de: 'Bei gleichem Material und gleichem Winkel halten beide gleich gut. Dick ist er, damit er nicht bricht und das Seil nicht knickt.',
        zh: '材料和角度相同时，两者一样牢。做得粗，是为了不折断，也不让缆绳弯折。',
        en: 'With the same material and angle both hold equally well. It is thick so that it does not break and the rope does not kink.'
      }
    },
    {
      claim: { de: '„Die Büroklammern sind so stark wie der Becher schwer ist.“', zh: '“回形针的拉力和杯子的重力一样大。”', en: '“The paper clips pull as strongly as the cup is heavy.”' },
      fix: {
        de: 'Sie ziehen nur mit ihrem eigenen kleinen Gewicht. Den Rest übernimmt die Reibung.',
        zh: '它们只以自己很小的重力在拉，其余的由摩擦承担。',
        en: 'They pull only with their own small weight. The friction takes over the rest.'
      }
    }
  ],
  life: {
    de: '**Schiffe im Hafen:** Ein Matrose legt das Tau mehrmals um den Poller. Bei drei Windungen und Reibungszahl 0,3 hält man mit 35 N ein Schiff, das mit 10 000 N zieht.\n\n**Klettern:** Im Sicherungsgerät läuft das Seil um enge Bögen und wird geklemmt. So kann eine leichte Person eine schwere halten.\n\n**Schuhe und Knoten:** In jedem Knoten liegt Schnur um Schnur. Zieht man fester, drückt sie stärker und hält besser. Glatte Schnürsenkel rutschen leichter auf.\n\n**Der Trick mit dem Pendel:** Halte das leichte Ende des Fadens schräg zur Seite und lass los. Der Becher fällt ein Stück, das leichte Ende schwingt herum und wickelt sich **von selbst** um den Stift. Probiere es mit einem Plastikbecher über einem Kissen.',
    zh: '**港口里的船：** 水手把缆绳在系缆桩上绕几圈。绕三圈、摩擦因数 0.3 时，用 35 N 就能拉住以 10 000 N 拉扯的船。\n\n**攀岩：** 在保护器里，绳子绕过很小的弯并被夹住。这样，体重轻的人也能拉住体重重的人。\n\n**鞋带和绳结：** 每个绳结里都是绳绕着绳。拉得越紧，压得越重，也就越牢。光滑的鞋带更容易松开。\n\n**摆的把戏：** 把细绳较轻的一端斜着拉到旁边，然后松手。杯子先下落一段，轻的一端荡过来，**自己**绕在铅笔上。用塑料杯在枕头上方试一试。',
    en: '**Ships in harbour:** a sailor puts the rope round the bollard several times. With three turns and a coefficient of 0.3 you hold with 35 N a ship that pulls with 10,000 N.\n\n**Climbing:** in the belay device the rope runs round tight bends and is clamped. So a light person can hold a heavy one.\n\n**Shoes and knots:** in every knot cord lies round cord. If you pull harder, it presses more and holds better. Smooth laces come undone more easily.\n\n**The trick with the pendulum:** hold the light end of the string out to the side at a slant and let go. The cup falls a little, the light end swings round and winds itself round the pencil **on its own**. Try it with a plastic cup above a cushion.'
  },
  quiz: [
    {
      q: {
        de: 'Eine halbe Windung teilt die Kraft durch 3. Durch welche Zahl teilen **zwei ganze** Windungen?',
        zh: '半圈使力除以 3。**两整圈**除以多少？',
        en: 'Half a turn divides the force by 3. By what number do **two full** turns divide?'
      },
      options: [{ de: '81', zh: '81', en: '81' }, { de: '12', zh: '12', en: '12' }, { de: '9', zh: '9', en: '9' }],
      answer: 0,
      explain: { de: 'Zwei Windungen sind vier halbe: 3 · 3 · 3 · 3 = 81.', zh: '两圈就是四个半圈：3 × 3 × 3 × 3 = 81。', en: 'Two turns are four half turns: 3 · 3 · 3 · 3 = 81.' }
    },
    {
      q: {
        de: 'Du misst 60 g, 20 g und 7 g bei einer halben, anderthalb und zweieinhalb Windungen. Passt das zu „jede Windung teilt durch denselben Faktor“?',
        zh: '绕半圈、一圈半、两圈半时，你测得 60 g、20 g 和 7 g。这符合“每圈除以同样的倍数”吗？',
        en: 'You measure 60 g, 20 g and 7 g at half a turn, one and a half and two and a half turns. Does that fit “each turn divides by the same factor”?'
      },
      options: [
        { de: 'Nein, die Unterschiede sind 40 g und 13 g.', zh: '不符合，差值是 40 g 和 13 g。', en: 'No, the differences are 40 g and 13 g.' },
        { de: 'Nein, es müsste jedes Mal die Hälfte sein.', zh: '不符合，每次都应该是一半。', en: 'No, it would have to be half each time.' },
        { de: 'Ja, der Faktor ist beide Male ungefähr 3.', zh: '符合，两次的倍数都约为 3。', en: 'Yes, the factor is roughly 3 both times.' }
      ],
      answer: 2,
      explain: {
        de: '60 : 20 = 3 und 20 : 7 ≈ 2,9. Das liegt im Rahmen der Messfehler.',
        zh: '60 ÷ 20 = 3，20 ÷ 7 ≈ 2.9，在测量误差范围内。',
        en: '60 : 20 = 3 and 20 : 7 ≈ 2.9. That is within the measuring error.'
      }
    },
    {
      q: {
        de: 'Du nimmst dasselbe Seil und dieselbe Zahl von Windungen, aber eine Stange aus einem Material mit **größerer** Reibungszahl. Was passiert mit der nötigen Haltekraft?',
        zh: '绳子和圈数都不变，但换成摩擦因数**更大**的材料做的棒。所需的拉力怎样变化？',
        en: 'You take the same rope and the same number of turns but a rod of a material with a **greater** coefficient of friction. What happens to the holding force needed?'
      },
      options: [
        { de: 'Sie wird größer.', zh: '变大。', en: 'It gets greater.' },
        { de: 'Sie wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 1,
      explain: { de: 'Jedes Stück der Stange nimmt nun einen größeren Bruchteil weg.', zh: '棒上每一小段现在都拿走更大的比例。', en: 'Each piece of the rod now takes away a greater fraction.' }
    }
  ],
  ledger: [
    { v: 77.9, calc: () => 200 * Math.exp(-0.3 * Math.PI), note: 'g' },
    { v: 11.8, calc: () => 200 * Math.exp(-0.9 * Math.PI), note: 'g' },
    { v: 1.8, calc: () => 200 * Math.exp(-1.5 * Math.PI), note: 'g' },
    { v: 0.27, calc: () => 200 * Math.exp(-2.1 * Math.PI), note: 'g' },
    { v: 30.4, calc: () => 200 * Math.exp(-0.6 * Math.PI), note: 'g' },
    { v: 4.6, calc: () => 200 * Math.exp(-1.2 * Math.PI), note: 'g' },
    { v: 15, calc: () => 100 * Math.exp(-0.6 * Math.PI), note: '%' },
    { v: 6.6, calc: () => Math.exp(0.6 * Math.PI), note: '' },
    { v: 0.35, calc: () => 100 * Math.exp(-1.8 * Math.PI), note: '%' },
    { v: 2.57, calc: () => Math.exp(0.3 * Math.PI), note: '' },
    { v: 513, calc: () => 200 * Math.exp(0.3 * Math.PI), note: 'g' },
    { v: 6.28, calc: () => 2 * Math.PI, note: '' },
    { v: 1.88, calc: () => 0.6 * Math.PI, note: '' },
    { v: 17, calc: () => Math.exp(0.9 * Math.PI), note: '' },
    { v: 35, calc: () => 10000 * Math.exp(-1.8 * Math.PI), note: 'N' },
    { v: 81, calc: () => 3 ** 4, note: '' },
    { v: 2.9, calc: () => 20 / 7, note: '' }
  ]
});
