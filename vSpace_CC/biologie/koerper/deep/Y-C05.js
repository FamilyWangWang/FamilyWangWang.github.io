/* Y-C05 · Wissen: Blutzucker */
Lab.deep({
  id: 'Y-C05',
  lead: {
    de: 'Nach dem Essen steigt dein Blutzucker, und das Hormon [[insulin]] senkt ihn wieder. Bei [[diabetes]] Typ 1 fehlt dieses Hormon. Wer die Krankheit hat, muss die Regelung selbst übernehmen.',
    zh: '吃完饭后血糖上升，激素[[insulin]]又把它降下来。1 型[[diabetes]]患者缺少这种激素，必须自己来调节。',
    en: 'After a meal your blood sugar rises, and the hormone [[insulin]] lowers it again. In type 1 [[diabetes]] this hormone is missing. People who have the disease must do the regulating themselves.'
  },
  seen: {
    de: 'Alle Kurven beginnen bei 90 mg Zucker in 100 ml Blut. Gegessen und gespritzt wird nach 30 min.\n\n<table><tr><th></th><th>höchster oder tiefster Wert</th><th>nach 240 min</th></tr><tr><td>gesund, Brot</td><td>höchstens 125</td><td>95</td></tr><tr><td>gesund, Saft</td><td>höchstens 160</td><td>89</td></tr><tr><td>Typ 1, Brot, kein Insulin</td><td>höchstens 231</td><td>229</td></tr><tr><td>Typ 1, Brot, mit Spritze</td><td>höchstens 148</td><td>138</td></tr><tr><td>Typ 1, nichts gegessen, mit Spritze</td><td>tiefster Wert 48</td><td>48</td></tr></table>\n\nDas sind Modellwerte. In Wirklichkeit hängen sie von Körper, Portion und Bewegung ab.',
    zh: '所有曲线都从每 100 ml 血液 90 mg 糖开始。进食和注射都在 30 min 时。\n\n<table><tr><th></th><th>最高值或最低值</th><th>240 min 时</th></tr><tr><td>健康，面包</td><td>最高 125</td><td>95</td></tr><tr><td>健康，果汁</td><td>最高 160</td><td>89</td></tr><tr><td>1 型，面包，无胰岛素</td><td>最高 231</td><td>229</td></tr><tr><td>1 型，面包，已注射</td><td>最高 148</td><td>138</td></tr><tr><td>1 型，没吃东西，已注射</td><td>最低 48</td><td>48</td></tr></table>\n\n这些是模型数值。实际数值取决于身体、食量和运动。',
    en: 'All curves begin at 90 mg of sugar in 100 ml of blood. Eating and injecting happen after 30 min.\n\n<table><tr><th></th><th>highest or lowest value</th><th>after 240 min</th></tr><tr><td>healthy, bread</td><td>at most 125</td><td>95</td></tr><tr><td>healthy, juice</td><td>at most 160</td><td>89</td></tr><tr><td>type 1, bread, no insulin</td><td>at most 231</td><td>229</td></tr><tr><td>type 1, bread, with injection</td><td>at most 148</td><td>138</td></tr><tr><td>type 1, nothing eaten, with injection</td><td>lowest value 48</td><td>48</td></tr></table>\n\nThese are model values. In reality they depend on the body, the portion and exercise.'
  },
  why: {
    de: '**Warum muss der Blutzucker im Rahmen bleiben?** Dein Gehirn lebt vor allem von Traubenzucker und hat kaum Vorräte. Ist zu wenig da, wirst du zittrig und verwirrt, im schlimmsten Fall bewusstlos. Zu viel Zucker schadet dagegen langsam. Über Jahre leiden Blutgefäße, Augen, Nieren und Nerven.\n\n**Wie merkt der Körper, dass etwas zu tun ist?** In der Bauchspeicheldrüse sitzen kleine Zellgruppen, die ständig den Zucker messen. Ist er hoch, geben sie Insulin ab. Ist er niedrig, kommt von Nachbarzellen das Hormon Glukagon. Es wirkt entgegengesetzt und holt Zucker aus der Leber. Zwei Hormone ziehen also in verschiedene Richtungen, ähnlich wie Heizung und Kühlung.\n\n**Wohin geht der Zucker?** Muskeln verbrauchen ihn oder speichern ihn als Glykogen. Das ist eine lange Kette aus Zuckerbausteinen. Auch die Leber legt einen Vorrat an. Aus ihm versorgt sie dich nachts, wenn du nichts isst. Ist alles voll, wird aus Zucker Fett.\n\n**Braucht jede Zelle Insulin?** Nein. Gehirnzellen und rote Blutkörperchen nehmen Zucker auch ohne Insulin auf. Vor allem Muskel- und Fettzellen haben die Tore aus unserem Modell.\n\n**Was läuft bei Typ 1 schief?** Das Immunsystem zerstört irrtümlich die Zellen, die Insulin herstellen. Das beginnt oft im Kindes- oder Jugendalter. Schuld ist niemand, auch nicht zu viel Süßes. Typische Zeichen sind starker Durst, häufiges Wasserlassen, Müdigkeit und Abnehmen. Dann sollte man schnell zum Arzt.\n\n**Und Typ 2?** Er ist viel häufiger. Insulin ist noch da, aber die Zellen reagieren schlecht darauf. Übergewicht und wenig Bewegung erhöhen das Risiko, die Vererbung spielt auch mit. Bewegung hilft, weil arbeitende Muskeln ihre Tore sogar ohne Insulin öffnen.\n\n**Warum sinkt die Kurve bei Gesunden erst nach einer Weile?** Insulin muss ausgeschüttet werden, mit dem Blut wandern und an den Zellen andocken. Erst danach öffnen sich die Tore. Diese Verzögerung siehst du als Hügel. Bei Saft kommt der Zucker so schnell, dass der Hügel höher ausfällt.\n\n**Warum ist gespritztes Insulin schwieriger zu dosieren?** Es wird unter die Haut gegeben und gelangt von dort langsam ins Blut. Die Person muss also vorausdenken: Wie viel esse ich? Mache ich gleich Sport? Bin ich krank? Dieselbe Dosis kann an zwei Tagen verschieden wirken. Deshalb wird mehrmals am Tag gemessen, und kleine Fehler gehören dazu.\n\n**Was passiert, wenn Insulin ganz fehlt?** Die Zellen verbrennen dann Fett statt Zucker. Dabei entstehen saure Stoffe, die das Blut gefährlich verändern. Der Atem kann nach Nagellackentferner riechen. Das ist ein Notfall.\n\n**Was hat der Durst damit zu tun?** Zucker im Urin zieht durch Osmose Wasser mit. Die Betroffenen müssen oft auf die Toilette und trinken viel.',
    zh: '**血糖为什么必须保持在一定范围？** 你的大脑主要靠葡萄糖工作，而且几乎没有储备。糖太少时，你会发抖、迷糊，最严重时昏迷。糖太多则慢慢造成伤害，多年以后血管、眼睛、肾脏和神经都会受损。\n\n**身体怎么知道该做什么？** 胰腺里有一小群一小群的细胞，不断测量血糖。血糖高时，它们放出胰岛素。血糖低时，旁边的细胞放出胰高血糖素，作用相反，把糖从肝脏里调出来。两种激素朝不同方向拉，就像暖气和冷气。\n\n**糖去了哪里？** 肌肉把它用掉，或者以糖原的形式储存起来。糖原是由许多糖单元连成的长链。肝脏也有储备，夜里你不吃东西时就靠它供应。如果都装满了，糖就会变成脂肪。\n\n**每个细胞都需要胰岛素吗？** 不是。脑细胞和红细胞没有胰岛素也能吸收糖。模型里的这种门主要在肌肉细胞和脂肪细胞上。\n\n**1 型出了什么问题？** 免疫系统误把制造胰岛素的细胞破坏了。这常常从儿童或青少年时期开始。这不是谁的错，也不是因为甜食吃多了。典型的迹象是非常口渴、小便频繁、疲倦和消瘦，这时应该尽快看医生。\n\n**那么 2 型呢？** 它常见得多。胰岛素还有，但细胞对它反应不灵敏。超重和缺少运动会增加风险，遗传也有影响。运动有帮助，因为工作中的肌肉不靠胰岛素也能打开门。\n\n**健康人的曲线为什么要过一会儿才下降？** 胰岛素要先分泌出来，随血液流动，再结合到细胞上，然后门才打开。这种延迟就表现为一个小山包。喝果汁时糖来得很快，山包就更高。\n\n**注射的胰岛素为什么更难掌握剂量？** 它打在皮下，再慢慢进入血液。所以必须提前想好：我要吃多少？马上要运动吗？我生病了吗？同样的剂量，两天的效果可能不同。所以每天要测好几次，有些小偏差也是正常的。\n\n**完全没有胰岛素会怎样？** 细胞就不烧糖，而是烧脂肪。这时会产生酸性物质，使血液发生危险的变化。呼出的气可能有洗甲水的味道。这是急症。\n\n**口渴和它有什么关系？** 尿里的糖会通过渗透作用带走水。所以患者常常要上厕所，也喝很多水。',
    en: '**Why does the blood sugar have to stay within limits?** Your brain lives mainly on glucose and has hardly any stores. If there is too little, you become shaky and confused, in the worst case unconscious. Too much sugar, on the other hand, does harm slowly. Over years blood vessels, eyes, kidneys and nerves suffer.\n\n**How does the body notice that something has to be done?** In the pancreas there are small groups of cells that constantly measure the sugar. If it is high, they release insulin. If it is low, neighbouring cells release the hormone glucagon. It acts the opposite way and fetches sugar from the liver. So two hormones pull in different directions, much like heating and cooling.\n\n**Where does the sugar go?** Muscles use it up or store it as glycogen. This is a long chain of sugar units. The liver also builds up a store. From it the liver supplies you at night when you eat nothing. If everything is full, sugar is turned into fat.\n\n**Does every cell need insulin?** No. Brain cells and red blood cells take up sugar without insulin too. It is mainly muscle and fat cells that have the gates of our model.\n\n**What goes wrong in type 1?** The immune system destroys by mistake the cells that make insulin. This often begins in childhood or in the teenage years. Nobody is to blame, and it does not come from too many sweets. Typical signs are great thirst, passing water often, tiredness and losing weight. Then one should see a doctor quickly.\n\n**And type 2?** It is much more common. Insulin is still there, but the cells respond badly to it. Being overweight and exercising little raise the risk, and heredity plays a part too. Exercise helps because working muscles open their gates even without insulin.\n\n**Why does the curve in healthy people fall only after a while?** Insulin has to be released, travel with the blood and dock onto the cells. Only then do the gates open. You see this delay as a hill. With juice the sugar comes so fast that the hill is higher.\n\n**Why is injected insulin harder to dose?** It is given under the skin and gets into the blood slowly from there. So the person has to think ahead: How much will I eat? Will I do sport soon? Am I ill? The same dose can act differently on two days. That is why people measure several times a day, and small errors are part of it.\n\n**What happens if insulin is missing completely?** The cells then burn fat instead of sugar. This produces acidic substances that change the blood dangerously. The breath may smell of nail polish remover. That is an emergency.\n\n**What does thirst have to do with it?** Sugar in the urine draws water along by osmosis. Those affected have to go to the toilet often and drink a lot.'
  },
  formula: {
    intro: { de: 'Wie viel Traubenzucker schwimmt in deinem Blut?', zh: '你的血液里有多少葡萄糖？', en: 'How much glucose is there in your blood?' },
    eq: { de: 'm = c · V', zh: 'm = c · V', en: 'm = c · V' },
    read: { de: 'Masse ist Konzentration mal Volumen.', zh: '质量等于浓度乘体积。', en: 'Mass is concentration times volume.' },
    symbols: [
      [
        'c',
        {
          de: 'Blutzucker, zum Beispiel 90 mg in 100 ml, also 0,9 g in 1 l',
          zh: '血糖，例如每 100 ml 含 90 mg，也就是每 1 l 含 0.9 g',
          en: 'blood sugar, for example 90 mg in 100 ml, that is 0.9 g in 1 l'
        }
      ],
      ['V', { de: 'Blutmenge', zh: '血量', en: 'volume of blood' }],
      ['m', { de: 'Masse des Zuckers', zh: '糖的质量', en: 'mass of the sugar' }]
    ],
    example: {
      de: 'Ein Jugendlicher hat etwa 4 l Blut.\n\n1. m = 0,9 g/l · 4 l = 3,6 g\n\n2. Ein Stück Würfelzucker wiegt etwa 3 g\n\nIm ganzen Blut schwimmt also nur wenig mehr als ein Würfelzucker. Ein Glas Apfelsaft (200 ml) enthält etwa 20 g Zucker, mehr als fünfmal so viel. Ohne Regelung ginge das nicht gut.',
      zh: '一个青少年约有 4 l 血液。\n\n1. m = 0.9 g/l · 4 l = 3.6 g\n\n2. 一块方糖约重 3 g\n\n所以全身血液里的糖只比一块方糖多一点。一杯苹果汁（200 ml）约含 20 g 糖，是它的五倍多。没有调节是不行的。',
      en: 'A teenager has about 4 l of blood.\n\n1. m = 0.9 g/l · 4 l = 3.6 g\n\n2. A sugar cube weighs about 3 g\n\nSo all the blood contains only a little more than one sugar cube. A glass of apple juice (200 ml) contains about 20 g of sugar, more than five times as much. Without regulation this would not go well.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wer Diabetes Typ 1 hat, hat zu viel Süßes gegessen.“', zh: '“得 1 型糖尿病是因为吃了太多甜食。”', en: '"People with type 1 diabetes have eaten too many sweets."' },
      fix: {
        de: 'Das stimmt nicht. Bei Typ 1 greift das Immunsystem die eigenen Zellen an.',
        zh: '不对。1 型是免疫系统攻击了自己的细胞。',
        en: 'That is not true. In type 1 the immune system attacks the body’s own cells.'
      }
    },
    {
      claim: { de: '„Mit Diabetes darf man nie Zucker essen.“', zh: '“得了糖尿病就绝不能吃糖。”', en: '"With diabetes you must never eat sugar."' },
      fix: {
        de: 'Doch, wenn das Insulin dazu passt. Bei Unterzucker ist Zucker sogar lebenswichtig.',
        zh: '可以吃，只要胰岛素配合得当。低血糖时，糖甚至能救命。',
        en: 'You may, if the insulin matches. When the blood sugar is too low, sugar is even vital.'
      }
    },
    {
      claim: { de: '„Insulin ist ein Verdauungssaft.“', zh: '“胰岛素是一种消化液。”', en: '"Insulin is a digestive juice."' },
      fix: {
        de: 'Es ist ein Hormon und wirkt über das Blut. Als Tablette würde es im Magen verdaut, deshalb wird es gespritzt.',
        zh: '它是激素，通过血液起作用。做成药片会在胃里被消化掉，所以要注射。',
        en: 'It is a hormone and works through the blood. As a tablet it would be digested in the stomach; that is why it is injected.'
      }
    }
  ],
  life: {
    de: '**Der erste Patient war 14.** Im Januar 1922 bekam Leonard Thompson in Toronto als erster Mensch Insulin. Vorher starben Kinder mit Typ 1 meist innerhalb von ein bis zwei Jahren. Heute können sie Sport treiben, reisen und jeden Beruf lernen, der sie reizt, von wenigen Ausnahmen abgesehen.\n\n**Sensor und Pumpe.** Ein kleiner Sensor am Arm misst alle paar Minuten den Zucker und schickt ihn ans Handy. Eine Pumpe gibt Insulin ab. Zusammen bilden sie einen künstlichen Regelkreis.\n\n**Wenn jemand in deiner Klasse Diabetes hat:** Er oder sie darf im Unterricht messen, essen und trinken. Das ist kein Vorrecht, sondern nötig.\n\n**Insulin aus Bakterien.** Früher gewann man Insulin aus Schweinen und Rindern. Seit den 1980er-Jahren stellen Bakterien und Hefen mit einem eingebauten menschlichen Gen es her.',
    zh: '**第一位病人才 14 岁。** 1922 年 1 月，伦纳德·汤普森在多伦多成为第一个接受胰岛素治疗的人。在此之前，1 型患儿大多在一两年内死去。今天他们可以运动、旅行，除少数例外，想学什么职业都可以。\n\n**传感器和泵。** 手臂上的小传感器每隔几分钟测一次血糖，并发送到手机上。泵负责输入胰岛素。两者合起来就是一个人工的反馈系统。\n\n**如果你班上有同学得了糖尿病：** 他们可以在上课时测血糖、吃东西和喝水。这不是特权，而是必需。\n\n**来自细菌的胰岛素。** 从前，胰岛素取自猪和牛。1980 年代以来，人们把人的基因放进细菌和酵母，由它们来生产。',
    en: '**The first patient was 14.** In January 1922 Leonard Thompson in Toronto became the first person to receive insulin. Before that, children with type 1 usually died within one or two years. Today they can do sport, travel and learn any profession they like, apart from a few exceptions.\n\n**Sensor and pump.** A small sensor on the arm measures the sugar every few minutes and sends it to the phone. A pump delivers insulin. Together they form an artificial control loop.\n\n**If someone in your class has diabetes:** they may measure, eat and drink during lessons. This is not a privilege but a necessity.\n\n**Insulin from bacteria.** In the past insulin was obtained from pigs and cattle. Since the 1980s bacteria and yeasts with a built-in human gene have been making it.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Erwachsene hat 5 l Blut und einen Blutzucker von 0,9 g/l. Wie viel Traubenzucker ist im Blut?',
        zh: '一位成年人有 5 l 血液，血糖为 0.9 g/l。血液里有多少葡萄糖？',
        en: 'An adult has 5 l of blood and a blood sugar of 0.9 g/l. How much glucose is in the blood?'
      },
      options: [{ de: '45 g', zh: '45 g', en: '45 g' }, { de: '5,6 g', zh: '5.6 g', en: '5.6 g' }, { de: '4,5 g', zh: '4.5 g', en: '4.5 g' }],
      answer: 2,
      explain: { de: '0,9 g/l · 5 l = 4,5 g.', zh: '0.9 g/l · 5 l = 4.5 g。', en: '0.9 g/l · 5 l = 4.5 g.' }
    },
    {
      q: {
        de: 'Du hast acht Stunden geschlafen und nichts gegessen. Warum ist dein Blutzucker trotzdem nicht auf null gefallen?',
        zh: '你睡了八小时，什么都没吃。血糖为什么没有降到零？',
        en: 'You have slept for eight hours and eaten nothing. Why has your blood sugar still not fallen to zero?'
      },
      options: [
        { de: 'Im Schlaf verbraucht der Körper keinen Zucker.', zh: '睡觉时身体不消耗糖。', en: 'During sleep the body uses no sugar.' },
        { de: 'Die Leber gibt Zucker aus ihrem Vorrat ab.', zh: '肝脏把储备的糖放出来。', en: 'The liver releases sugar from its store.' },
        { de: 'Insulin wird nachts zu Zucker.', zh: '胰岛素夜里会变成糖。', en: 'Insulin turns into sugar at night.' }
      ],
      answer: 1,
      explain: { de: 'Das steuert vor allem das Hormon Glukagon.', zh: '这主要由胰高血糖素控制。', en: 'This is controlled mainly by the hormone glucagon.' }
    },
    {
      q: {
        de: 'Warum ist die Regelung bei Gesunden sicherer als eine feste Insulinspritze?',
        zh: '健康人的调节为什么比固定剂量的注射更安全？',
        en: 'Why is the regulation in healthy people safer than a fixed insulin injection?'
      },
      options: [
        { de: 'Sie passt die Insulinmenge ständig an den Blutzucker an.', zh: '它会不断根据血糖调整胰岛素的量。', en: 'It constantly adapts the amount of insulin to the blood sugar.' },
        { de: 'Eigenes Insulin wirkt gar nicht auf den Blutzucker.', zh: '自己的胰岛素对血糖没有作用。', en: 'The body’s own insulin does not act on the blood sugar at all.' },
        { de: 'Gesunde geben immer gleich viel Insulin ab.', zh: '健康人分泌的胰岛素总是一样多。', en: 'Healthy people always release the same amount of insulin.' }
      ],
      answer: 0,
      explain: {
        de: 'Sinkt der Zucker, hört die Bauchspeicheldrüse auf. Eine Spritze lässt sich nicht zurückholen.',
        zh: '血糖下降时，胰腺就停止分泌。而打进去的针收不回来。',
        en: 'When the sugar falls, the pancreas stops. An injection cannot be taken back.'
      }
    }
  ],
  ledger: [{ v: 3.6, calc: () => 0.9 * 4, note: 'g' }, { v: 4.5, calc: () => 0.9 * 5, note: 'g' }, { v: 5.6, calc: () => 20 / 3.6, note: 'times' }]
});
