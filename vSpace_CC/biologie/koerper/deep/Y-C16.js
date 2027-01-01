/* Y-C16 · Wissen: Soll und Ist: der Regelkreis der Körperwärme */
Lab.deep({
  id: 'Y-C16',
  lead: {
    de: 'Fieber ist keine kaputte Heizung, sondern eine höher gestellte. Das erklärt, warum man mit 38 °C frieren kann, warum man beim Abklingen schwitzt und warum ein Hitzschlag etwas ganz anderes ist.',
    zh: '发烧不是暖气坏了，而是暖气被调高了。这就解释了为什么 38 °C 还会觉得冷，为什么退烧时出汗，以及为什么中暑完全是另一回事。',
    en: 'Fever is not a broken heating but one that has been turned up. This explains why you can feel cold at 38 °C, why you sweat when it subsides and why heat stroke is something quite different.'
  },
  seen: {
    de: '<table><tr><th>Sollwert</th><th>Körper</th><th>Reaktion</th></tr><tr><td>39,5 °C</td><td>38 °C</td><td>frieren, zittern, blasse Haut</td></tr><tr><td>38 °C</td><td>38 °C</td><td>weder noch</td></tr><tr><td>37 °C</td><td>38 °C</td><td>schwitzen, rote Haut</td></tr></table>\n\nIm Modell sprang der Sollwert nach 4 Stunden auf 39,5 °C. Der Körper brauchte 5 Stunden, um nachzukommen, und nach 28 Stunden wieder 5, um abzukühlen. Ein fiebersenkendes Mittel half bei Fieber, beim Hitzschlag nicht.',
    zh: '<table><tr><th>设定值</th><th>体温</th><th>反应</th></tr><tr><td>39.5 °C</td><td>38 °C</td><td>发冷、发抖、皮肤苍白</td></tr><tr><td>38 °C</td><td>38 °C</td><td>都没有</td></tr><tr><td>37 °C</td><td>38 °C</td><td>出汗、皮肤发红</td></tr></table>\n\n模型里，设定值在第 4 小时跳到 39.5 °C，身体用了 5 小时才追上；第 28 小时后，又用 5 小时降温。退烧药对发烧有效，对中暑无效。',
    en: '<table><tr><th>set value</th><th>body</th><th>reaction</th></tr><tr><td>39.5 °C</td><td>38 °C</td><td>feeling cold, shivering, pale skin</td></tr><tr><td>38 °C</td><td>38 °C</td><td>neither</td></tr><tr><td>37 °C</td><td>38 °C</td><td>sweating, red skin</td></tr></table>\n\nIn the model the set value jumped to 39.5 °C after 4 hours. The body took 5 hours to catch up and, after 28 hours, 5 again to cool down. A fever medicine helped with fever, not with heat stroke.'
  },
  why: {
    de: '**Warum überhaupt 37 °C?** Die Werkzeuge in unseren Zellen, die Enzyme, arbeiten bei Wärme schneller. Wird es aber zu heiß, verlieren sie ihre Form. Mit gut 37 °C liegt der Körper nahe am günstigen Bereich und hat noch Abstand zur Gefahr, die ungefähr ab 41 bis 42 °C beginnt.\n\n**Wer misst die Temperatur?** Fühler sitzen in der Haut und tief im Körper, auch im Gehirn selbst. Im Hypothalamus laufen die Meldungen zusammen. Er vergleicht sie mit dem Sollwert und gibt Befehle an Adern, Schweißdrüsen und Muskeln. Ein solcher Kreis aus Messen, Vergleichen und Eingreifen heißt **Regelkreis**. Auch der Blutzucker wird so geregelt.\n\n**Wer stellt den Sollwert hoch?** Fresszellen, die auf Bakterien oder Viren treffen, schicken Botenstoffe ins Blut. Diese bewirken, dass im Gehirn ein weiterer Stoff entsteht, **Prostaglandin E2**. Er verstellt den Regler. Der Erreger heizt also nicht selbst. Der Körper tut es.\n\n**Warum zittert man?** Muskeln wandeln nur etwa ein Viertel der Energie in Bewegung um, der Rest wird Wärme. Beim Zittern arbeiten sie gegeneinander, es bewegt sich kaum etwas, fast alles wird Wärme. Zugleich ziehen sich die Adern der Haut zusammen, und man möchte unter die Decke.\n\n**Warum friert man, obwohl man heiß ist?** Das Gefühl „kalt“ meldet nicht die Temperatur, sondern den **Unterschied** zum Sollwert. Darum fühlt sich dieselbe Wärme zweimal ganz verschieden an. Beim Duschen kennst du das auch: Nach dem kalten See ist lauwarmes Wasser heiß.\n\n**Was nützt das Fieber?** Viele Abwehrzellen wandern und teilen sich bei 39 °C schneller. Manche Viren und Bakterien vermehren sich dagegen schlechter. Sogar Eidechsen, die keine eigene Heizung haben, legen sich bei einer Infektion länger in die Sonne. Im Versuch überlebten mehr Tiere, wenn sie sich aufwärmen durften.\n\n**Was kostet es?** Mit jedem Grad steigt der Energieverbrauch um ungefähr ein Zehntel. Das Herz schlägt schneller, und mit dem Schweiß gehen Wasser und Salz verloren. Für gesunde Kinder und Erwachsene ist das meist zu schaffen. Gefährlicher wird es für Säuglinge, alte Menschen und Herzkranke.\n\n**Was macht ein fiebersenkendes Mittel?** Wirkstoffe wie Ibuprofen und Paracetamol bremsen die Herstellung von Prostaglandin. Der Sollwert sinkt, und der Körper kühlt sich **selbst**, indem er schwitzt. Die Krankheit ist damit nicht geheilt, man fühlt sich nur besser. Ob und wie viel, entscheiden Eltern mit Arzt oder Apotheke.\n\n**Warum wirkt es beim Hitzschlag nicht?** Da steht der Regler auf normal. Der Körper kühlt schon mit aller Kraft, verliert aber den Wettlauf, weil zu viel Wärme entsteht oder die Luft zu heiß und feucht ist. Es gibt nichts zu verstellen. Jetzt hilft nur, Wärme von außen wegzunehmen, und zwar schnell.\n\n**Und Wadenwickel?** Kühle, feuchte Tücher nehmen Wärme weg, ändern den Sollwert aber nicht. Solange das Fieber steigt und jemand friert, arbeiten sie **gegen** den Körper, und er zittert noch mehr. Sinnvoll sind sie höchstens, wenn Hände und Füße schon warm sind.\n\n**Ist die normale Temperatur immer gleich?** Nein. Auch beim Gesunden wandert der Sollwert im Lauf des Tages um etwa ein halbes bis ein Grad: frühmorgens am niedrigsten, am späten Nachmittag am höchsten. Deshalb steigt Fieber oft gegen Abend. Auch wo man misst, macht etwas aus. Unter dem Arm zeigt das Thermometer weniger an als im Körperinneren. Wer Werte vergleichen will, misst immer an derselben Stelle und schreibt die Uhrzeit dazu.',
    zh: '**为什么偏偏是 37 °C？** 细胞里的工具——酶——在温暖时工作更快，但太热就会变形失效。37 °C 左右接近最合适的范围，又离危险有一段距离；危险大约从 41 到 42 °C 开始。\n\n**谁来测温度？** 感受器分布在皮肤里和身体深处，大脑里也有。信号在下丘脑汇合。它与设定值比较，再向血管、汗腺和肌肉发出命令。这种测量、比较、干预的循环叫**调节回路**，血糖也是这样调节的。\n\n**谁把设定值调高？** 吞噬细胞碰到细菌或病毒时，会向血液释放信使物质，使大脑里产生另一种物质——**前列腺素 E2**，它拨动了调节器。所以加热的不是病原体，而是身体自己。\n\n**为什么会发抖？** 肌肉只把约四分之一的能量变成运动，其余变成热。发抖时肌肉互相对抗，几乎没有动作，能量差不多都变成热。同时皮肤血管收缩，人想钻进被窝。\n\n**为什么身上发烫还觉得冷？** “冷”的感觉报告的不是温度，而是与设定值的**差**。所以同样的温度，两次感觉完全不同。洗澡时你也有这种体会：从冰凉的湖里出来，温水都是烫的。\n\n**发烧有什么好处？** 许多免疫细胞在 39 °C 时移动和分裂得更快，有些病毒和细菌则繁殖得更差。连没有自身加热能力的蜥蜴，感染后也会晒更久的太阳。实验里，允许取暖的蜥蜴存活得更多。\n\n**代价是什么？** 每升高一度，能量消耗大约增加十分之一。心跳加快，水和盐随汗流失。健康的孩子和成年人一般承受得了，对婴儿、老人和心脏病人则更危险。\n\n**退烧药做了什么？** 布洛芬、对乙酰氨基酚（扑热息痛）等成分抑制前列腺素的产生。设定值下降，身体靠出汗**自己**降温。病并没有因此治好，只是人舒服些。用不用、用多少，由父母和医生或药房决定。\n\n**为什么对中暑没用？** 那时调节器本来就在正常位置。身体已经在全力降温，却输掉了赛跑，因为产生的热太多，或者空气太热太湿。没有什么可调的，只能从外面把热带走，而且要快。\n\n**那么用湿布裹小腿呢？** 凉的湿布能带走热量，却不改变设定值。在体温还在上升、人觉得冷的时候，它和身体**对着干**，人会抖得更厉害。最多在手脚已经发热时才有意义。\n\n**正常体温总是一样吗？** 不是。健康人的设定值在一天里也会变化约半度到一度：清晨最低，傍晚前最高。所以发烧常在晚上升高。测量部位也有影响：腋下的读数比身体内部低。要比较数值，就总在同一部位测量，并记下时间。',
    en: '**Why 37 °C at all?** The tools in our cells, the enzymes, work faster when it is warm. But if it gets too hot, they lose their shape. At a good 37 °C the body is close to the favourable range and still has some distance to the danger, which begins at roughly 41 to 42 °C.\n\n**Who measures the temperature?** Sensors sit in the skin and deep in the body, also in the brain itself. The messages come together in the hypothalamus. It compares them with the set value and gives orders to blood vessels, sweat glands and muscles. Such a loop of measuring, comparing and acting is called a **control loop**. Blood sugar is regulated this way too.\n\n**Who turns up the set value?** Scavenger cells that meet bacteria or viruses send messengers into the blood. These cause another substance to form in the brain, **prostaglandin E2**. It shifts the regulator. So the germ does not do the heating. The body does.\n\n**Why does one shiver?** Muscles turn only about a quarter of the energy into movement, the rest becomes heat. When shivering they work against each other, hardly anything moves, almost everything becomes heat. At the same time the blood vessels of the skin contract, and one wants to get under the blanket.\n\n**Why does one feel cold although one is hot?** The feeling “cold” does not report the temperature but the **difference** from the set value. That is why the same warmth feels quite different on two occasions. You know this from showering too: after the cold lake lukewarm water is hot.\n\n**What is fever good for?** Many defence cells move and divide faster at 39 °C. Some viruses and bacteria, in contrast, multiply less well. Even lizards, which have no heating of their own, lie in the sun longer when they have an infection. In experiments more animals survived if they were allowed to warm up.\n\n**What does it cost?** With every degree the use of energy rises by roughly a tenth. The heart beats faster, and water and salt are lost with the sweat. For healthy children and adults this is mostly manageable. It is more dangerous for babies, old people and people with heart disease.\n\n**What does a fever medicine do?** Substances such as ibuprofen and paracetamol slow down the making of prostaglandin. The set value falls, and the body cools **itself** by sweating. The illness is not cured by this, one only feels better. Whether and how much is decided by parents with a doctor or pharmacy.\n\n**Why does it not work with heat stroke?** There the regulator is set to normal. The body is already cooling with all its might but loses the race because too much heat is made or the air is too hot and humid. There is nothing to shift. Now the only help is to take heat away from outside, and fast.\n\n**And cool leg wraps?** Cool, damp cloths take heat away but do not change the set value. As long as the fever is rising and someone feels cold, they work **against** the body, and it shivers even more. They make sense at most when hands and feet are already warm.\n\n**Is the normal temperature always the same?** No. In healthy people too the set value shifts by about half a degree to one degree over the day: lowest early in the morning, highest in the late afternoon. That is why fever often rises towards evening. Where you measure makes a difference too. Under the arm the thermometer shows less than inside the body. Whoever wants to compare values always measures in the same place and writes down the time.'
  },
  formula: {
    intro: { de: 'Die Regel des Reglers:', zh: '调节器的规则：', en: 'The rule of the regulator:' },
    eq: { de: 'Abweichung = Sollwert − Istwert', zh: '偏差 = 设定值 − 实际值', en: 'deviation = set value − actual value' },
    read: {
      de: 'Positiv heißt heizen, negativ heißt kühlen, null heißt so lassen.',
      zh: '为正就加热，为负就降温，为零就保持。',
      en: 'Positive means heating, negative means cooling, zero means leaving it.'
    },
    symbols: [
      [{ de: 'Sollwert', zh: '设定值', en: 'set value' }, { de: 'gewünschte Temperatur', zh: '想要的温度', en: 'wanted temperature' }],
      [{ de: 'Istwert', zh: '实际值', en: 'actual value' }, { de: 'gemessene Temperatur', zh: '测得的温度', en: 'measured temperature' }]
    ],
    example: { de: '39,5 − 38 = +1,5: heizen. 37 − 38 = −1: kühlen.', zh: '39.5 − 38 = +1.5：加热。37 − 38 = −1：降温。', en: '39.5 − 38 = +1.5: heating. 37 − 38 = −1: cooling.' },
    deeper: {
      de: 'Wie viel Wärme braucht ein Grad mehr? Ein Kilogramm Körper braucht dafür etwa 3,5 kJ. Bei 50 kg und 2,5 °C sind das rund 440 kJ. In Ruhe gibt ein Jugendlicher ungefähr 80 W ab. Das reicht, wenn die Wärme nicht entweicht, für 440 kJ in anderthalb Stunden. Mit Zittern geht es noch schneller, mit Verlusten langsamer.',
      zh: '升高一度需要多少热量？每千克身体约需 3.5 kJ。50 kg、2.5 °C，约 440 kJ。青少年安静时约放热 80 W。如果热量不散失，一个半小时就够 440 kJ。发抖会更快，有散失则更慢。',
      en: 'How much heat does one degree more need? One kilogram of body needs about 3.5 kJ for it. With 50 kg and 2.5 °C that is about 440 kJ. At rest a teenager gives off roughly 80 W. If the heat does not escape, this is enough for 440 kJ in an hour and a half. With shivering it goes even faster, with losses more slowly.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Bakterien machen den Körper heiß.“', zh: '“是细菌把身体弄热的。”', en: '“The bacteria make the body hot.”' },
      fix: {
        de: 'Der Körper heizt selbst, weil sein Regler verstellt wurde.',
        zh: '是身体自己在加热，因为调节器被调高了。',
        en: 'The body heats itself because its regulator has been shifted.'
      }
    },
    {
      claim: { de: '„Fieber muss man immer sofort senken.“', zh: '“发烧一定要马上退。”', en: '“Fever must always be lowered at once.”' },
      fix: {
        de: 'Es gehört zur Abwehr. Wichtiger ist, wie es dem Kranken geht und ob er trinkt. Bei Säuglingen und Warnzeichen sofort zum Arzt.',
        zh: '它是防御的一部分。更重要的是病人的状态、是否喝水。婴儿或出现警示症状时，马上就医。',
        en: 'It is part of the defence. What matters more is how the patient is doing and whether they drink. With babies and warning signs, see a doctor at once.'
      }
    },
    {
      claim: { de: '„Hitzschlag ist eine Art Fieber.“', zh: '“中暑是一种发烧。”', en: '“Heat stroke is a kind of fever.”' },
      fix: {
        de: 'Beim Hitzschlag ist der Sollwert normal, nur die Kühlung versagt.',
        zh: '中暑时设定值正常，只是降温失败了。',
        en: 'With heat stroke the set value is normal, only the cooling fails.'
      }
    }
  ],
  life: {
    de: '**Heizung:** Ein Thermostat vergleicht ebenso Soll und Ist. Dreht man ihn auf die höchste Stufe, wird es nicht schneller warm, nur am Ende wärmer.\n\n**Tempomat:** Er misst die Geschwindigkeit, vergleicht und gibt mehr oder weniger Gas.\n\n**Sport im Sommer:** Trink genug, mach Pausen im Schatten. Schwindel, Verwirrung und heiße Haut sind Alarmzeichen.\n\n**Zum Ausprobieren:** Halte eine Hand in kaltes und eine in warmes Wasser, dann beide in lauwarmes. Jede meldet etwas anderes.',
    zh: '**暖气：** 恒温器同样比较设定值和实际值。拧到最大并不会热得更快，只是最后更热。\n\n**定速巡航：** 它测量车速，进行比较，再多给或少给油门。\n\n**夏天运动：** 多喝水，在阴凉处休息。头晕、神志不清、皮肤发烫都是警报。\n\n**动手试试：** 一只手放进冷水，一只手放进热水，再一起放进温水。两只手报告的感觉不同。',
    en: '**Heating:** a thermostat compares set and actual value in the same way. Turning it to the highest level does not make it warm faster, only warmer in the end.\n\n**Cruise control:** it measures the speed, compares and gives more or less throttle.\n\n**Sport in summer:** drink enough, take breaks in the shade. Dizziness, confusion and hot skin are alarm signs.\n\n**Try it out:** hold one hand in cold and one in warm water, then both in lukewarm water. Each reports something different.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Kranker hat 39 °C, wirft plötzlich die Decke weg und schwitzt. Was ist wohl mit dem Sollwert geschehen?',
        zh: '病人 39 °C，突然掀开被子，开始出汗。设定值大概发生了什么？',
        en: 'A patient has 39 °C, suddenly throws off the blanket and sweats. What has probably happened to the set value?'
      },
      options: [
        { de: 'Er ist gestiegen.', zh: '升高了。', en: 'It has risen.' },
        { de: 'Er ist gesunken.', zh: '下降了。', en: 'It has fallen.' },
        { de: 'Er ist gleich geblieben.', zh: '没有变。', en: 'It has stayed the same.' }
      ],
      answer: 1,
      explain: { de: 'Jetzt ist der Körper wärmer als gewünscht.', zh: '现在身体比想要的更热。', en: 'Now the body is warmer than wanted.' }
    },
    {
      q: {
        de: 'Sollwert 38,5 °C, Körper 37,5 °C. Was ist die Abweichung, und was tut der Körper?',
        zh: '设定值 38.5 °C，体温 37.5 °C。偏差是多少，身体会怎样？',
        en: 'Set value 38.5 °C, body 37.5 °C. What is the deviation, and what does the body do?'
      },
      options: [
        { de: '+1 °C, er heizt', zh: '+1 °C，加热', en: '+1 °C, it heats' },
        { de: '−1 °C, er kühlt', zh: '−1 °C，降温', en: '−1 °C, it cools' },
        { de: '0 °C, nichts', zh: '0 °C，什么都不做', en: '0 °C, nothing' }
      ],
      answer: 0,
      explain: { de: '38,5 − 37,5 = +1.', zh: '38.5 − 37.5 = +1。', en: '38.5 − 37.5 = +1.' }
    },
    {
      q: {
        de: 'Warum fühlt man sich auf dem Höhepunkt des Fiebers oft nicht mehr kalt, obwohl der Sollwert noch hoch ist?',
        zh: '设定值仍然很高，为什么到了高烧的顶点往往不再觉得冷？',
        en: 'Why does one often no longer feel cold at the peak of the fever although the set value is still high?'
      },
      options: [
        { de: 'Die Fühler sind ausgefallen.', zh: '感受器失灵了。', en: 'The sensors have failed.' },
        { de: 'Die Krankheit ist vorbei.', zh: '病已经好了。', en: 'The illness is over.' },
        { de: 'Der Körper hat den Sollwert erreicht.', zh: '身体已经达到设定值。', en: 'The body has reached the set value.' }
      ],
      answer: 2,
      explain: { de: 'Ohne Abweichung gibt es keinen Grund zu frieren.', zh: '没有偏差，就没有理由觉得冷。', en: 'Without a deviation there is no reason to feel cold.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => (39.5 - 37) / 0.5, note: 'h' },
    { v: 1.5, calc: () => 39.5 - 38, note: '°C' },
    { v: 440, calc: () => Math.round(3.5 * 50 * 2.5 / 10) * 10, note: 'kJ' },
    { v: 1, calc: () => 38.5 - 37.5, note: '°C' }
  ]
});
