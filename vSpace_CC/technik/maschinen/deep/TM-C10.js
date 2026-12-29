/* TM-C10 · Wissen: Das Schaltgetriebe */
Lab.deep({
  id: 'TM-C10',
  lead: {
    de: 'Fünf Zahnradpaare, die sich ständig drehen, und eine kleine Muffe entscheidet, welches davon zählt. Damit das beim Schalten nicht kracht, sorgt ein Ring aus Messing für Gleichstand.',
    zh: '五对齿轮一直在转，由一个小小的接合套决定哪一对算数。为了换挡时不打齿，一个黄铜环负责让两边转得一样快。',
    en: 'Five pairs of gear wheels that turn all the time, and a small sleeve decides which of them counts. So that this does not crunch in changing, a brass ring sees to a draw.'
  },
  seen: {
    de: 'Der Motor lief immer mit 3000/min und 150 N·m:\n\n<table><tr><th>Gang</th><th>Zähne</th><th>Abtrieb</th><th>Drehmoment</th></tr><tr><td>1.</td><td>14 → 48</td><td>880/min</td><td>514 N·m</td></tr><tr><td>3.</td><td>26 → 36</td><td>2170/min</td><td>208 N·m</td></tr><tr><td>4.</td><td>31 → 31</td><td>3000/min</td><td>150 N·m</td></tr><tr><td>5.</td><td>35 → 27</td><td>3890/min</td><td>116 N·m</td></tr></table>\n\nOhne Synchronring schlugen die Zähne aufeinander, mit Ring rutschte die Muffe leise hinein. Ein drittes Zahnrad drehte die Richtung um.',
    zh: '发动机始终是 3000 转/分、150 N·m：\n\n<table><tr><th>挡位</th><th>齿数</th><th>输出</th><th>扭矩</th></tr><tr><td>1</td><td>14 → 48</td><td>880 转/分</td><td>514 N·m</td></tr><tr><td>3</td><td>26 → 36</td><td>2170 转/分</td><td>208 N·m</td></tr><tr><td>4</td><td>31 → 31</td><td>3000 转/分</td><td>150 N·m</td></tr><tr><td>5</td><td>35 → 27</td><td>3890 转/分</td><td>116 N·m</td></tr></table>\n\n没有同步环，齿就互相撞击；有了它，接合套轻轻滑入。第三个齿轮让转向反过来。',
    en: 'The engine always ran at 3000 rpm and 150 N·m:\n\n<table><tr><th>gear</th><th>teeth</th><th>output</th><th>torque</th></tr><tr><td>1st</td><td>14 → 48</td><td>880 rpm</td><td>514 N·m</td></tr><tr><td>3rd</td><td>26 → 36</td><td>2170 rpm</td><td>208 N·m</td></tr><tr><td>4th</td><td>31 → 31</td><td>3000 rpm</td><td>150 N·m</td></tr><tr><td>5th</td><td>35 → 27</td><td>3890 rpm</td><td>116 N·m</td></tr></table>\n\nWithout the synchroniser ring the teeth hit each other, with it the sleeve slid in quietly. A third gear wheel reversed the direction.'
  },
  why: {
    de: '**Warum braucht ein Auto überhaupt Gänge?** Ein Verbrennungsmotor liefert zwischen etwa 1500 und 5000 Umdrehungen gute Kraft. Beim Anfahren stehen die Räder aber still, auf der Autobahn drehen sie sich schnell. Ohne Gänge müsste man sich entscheiden: Bergziege oder Rennwagen.\n\n**Woher kommt das größere Drehmoment?** An der Stelle, wo zwei Zähne sich berühren, drücken beide gleich stark aufeinander. Am großen Rad wirkt diese Kraft aber weiter von der Achse entfernt, also an einem längeren Hebel. Es dreht sich langsamer und dafür kräftiger. Verschenkt wird nichts.\n\n**Was bedeutet „lose auf der Welle“?** Die unteren Räder laufen auf kleinen Rollen um ihre Welle wie ein Kreisel um einen Stift. Im Leerlauf drehen sich alle, jedes verschieden schnell, und die Welle merkt nichts davon. Erst die Muffe macht aus einem Rad und der Welle ein Stück.\n\n**Warum passen die Drehzahlen beim Schalten nicht?** Die Muffe hängt über die Welle an den Rädern des Autos. Ihre Drehzahl kann sich nicht schnell ändern, dafür ist das Auto zu schwer. Das Zahnrad des neuen Gangs dreht sich aber so, wie es sein Zähneverhältnis bei der alten Motordrehzahl verlangt. Also muss sich das Zahnrad anpassen.\n\n**Wozu die Kupplung?** Am Zahnrad hängt sonst der ganze Motor. Den könnte der kleine Ring niemals abbremsen. Getretene Kupplung heißt: Nur noch ein paar leichte Teile drehen mit, und der Ring schafft es in einem Augenblick.\n\n**Warum lässt sich der 1. Gang bei schneller Fahrt kaum einlegen?** Sein Zahnrad müsste dafür auf eine riesige Drehzahl gebracht werden. Der Ring reibt und reibt, und man spürt einen Widerstand am Hebel. Zum Glück: Der Motor würde sonst weit über seine Grenze gedreht.\n\n**Warum greifen die Räder immer ineinander?** Früher schob man wirklich ganze Zahnräder ineinander. Das krachte, und die Zähne brachen aus. Heute sitzen die Räder fest an ihrem Platz. Ihre Zähne sind schräg geschnitten, so greifen immer mehrere zugleich, und das Getriebe läuft leise. Der Rückwärtsgang hat oft noch gerade Zähne. Darum heult er.\n\n**Warum braucht ein Elektroauto keine Gänge?** Ein Elektromotor zieht schon aus dem Stand mit voller Kraft und dreht bis über 10 000 pro Minute. Eine einzige feste Übersetzung reicht. Ein Verbrennungsmotor dagegen geht unter etwa 800 pro Minute einfach aus.\n\n**Was macht die Automatik anders?** Sie wechselt selbst. Manche haben zwei Kupplungen: Eine gehört zu den geraden, eine zu den ungeraden Gängen. Während der 2. Gang noch zieht, ist der 3. schon eingelegt. Beim Wechsel öffnet die eine Kupplung, die andere schließt, und die Zugkraft reißt kaum ab.\n\n**Warum spart ein hoher Gang Kraftstoff?** Der Motor dreht langsamer und reibt weniger. Außerdem arbeitet er mit offenerer Drosselklappe, muss also beim Ansaugen weniger gegen einen Widerstand ziehen.\n\n**Warum nicht einfach zwei Gänge auf einmal?** Dann wären zwei Räder mit verschiedenen Drehzahlen fest mit derselben Welle verbunden. Das ist unmöglich, das Getriebe würde blockieren oder zerbrechen. Eine Sperre im Schalthebel sorgt deshalb dafür, dass sich immer nur eine Muffe bewegen lässt. Zwei Nachbargänge teilen sich eine Muffe: Sie kann nur nach links oder nach rechts.\n\n**Warum fünf oder sechs Gänge und nicht zwei?** Bei jedem Wechsel springt die Motordrehzahl. Mit wenigen Gängen wären die Sprünge riesig, und der Motor fiele jedes Mal aus seinem guten Bereich. Viele kleine Stufen halten ihn darin.',
    zh: '**汽车为什么需要换挡？** 内燃机在大约 1500 到 5000 转之间有劲。可是起步时车轮不转，高速公路上又转得飞快。没有挡位，就只能二选一：要么会爬山，要么会飞奔。\n\n**更大的扭矩从哪里来？** 两个齿接触的地方，互相压的力一样大。但在大齿轮上，这个力离轴更远，力臂更长。它转得慢，却更有劲。什么也没有白白损失。\n\n**“松松地套在轴上”是什么意思？** 下面的齿轮靠小滚子套在轴上转，就像陀螺绕着一根针。空挡时它们全都在转，各有各的转速，轴却毫无感觉。接合套一合上，才把一个齿轮和轴变成一体。\n\n**换挡时转速为什么对不上？** 接合套通过轴连着车轮。汽车太重，它的转速不可能很快改变。而新挡位的齿轮，却按自己的齿数比，跟着原来的发动机转速转。所以只能是齿轮来适应。\n\n**离合器有什么用？** 不踩离合，齿轮后面就连着整台发动机，小小的同步环根本刹不住。踩下离合，就只剩几个轻的零件跟着转，环一瞬间就能搞定。\n\n**为什么高速行驶时很难挂进 1 挡？** 那需要把它的齿轮带到极高的转速。环一直在摩擦，手上会感到阻力。幸好如此：否则发动机会被带到远超极限的转速。\n\n**齿轮为什么一直啮合？** 从前真的是把整个齿轮推进去，会咔咔响，齿也会崩掉。现在齿轮都固定在自己的位置上。齿是斜着切的，总有好几个齿同时啮合，所以变速箱很安静。倒挡常常还是直齿，所以会呜呜叫。\n\n**电动车为什么不用换挡？** 电动机从静止就能全力拉，转速能超过每分钟 10 000 转，一个固定的传动比就够了。内燃机低于每分钟 800 转左右就会熄火。\n\n**自动挡有什么不同？** 它自己换挡。有的有两个离合器：一个管偶数挡，一个管奇数挡。2 挡还在工作时，3 挡已经挂好了。换挡时一个离合器松开，另一个合上，动力几乎不中断。\n\n**高挡为什么省油？** 发动机转得慢，摩擦少。而且节气门开得更大，吸气时要克服的阻力也更小。\n\n**能不能同时挂两个挡？** 那样，两个转速不同的齿轮就同时和一根轴固定在一起。这不可能，变速箱会卡死或者碎掉。所以换挡杆里有互锁装置，每次只能移动一个接合套。相邻两个挡共用一个接合套：它只能往左或者往右。\n\n**为什么要五六个挡，而不是两个？** 每次换挡，发动机转速都会跳一下。挡位少，跳得就大，发动机每次都会掉出最佳范围。许多小台阶才能让它一直待在里面。',
    en: '**Why does a car need gears at all?** A combustion engine gives good force between about 1500 and 5000 revolutions. But when starting, the wheels stand still, and on the motorway they turn fast. Without gears you would have to decide: mountain goat or racing car.\n\n**Where does the greater torque come from?** At the place where two teeth touch, both press on each other equally strongly. But on the large wheel this force acts further from the axis, so on a longer lever. It turns more slowly and in return more powerfully. Nothing is given away.\n\n**What does "loosely on the shaft" mean?** The lower wheels run on small rollers round their shaft like a spinning top round a pin. In neutral they all turn, each at a different speed, and the shaft notices nothing of it. Only the sleeve makes one piece of a wheel and the shaft.\n\n**Why do the speeds not match when changing gear?** Through the shaft the sleeve is connected to the wheels of the car. Its speed cannot change quickly, the car is too heavy for that. But the gear wheel of the new gear turns as its ratio of teeth demands at the old engine speed. So the gear wheel has to adapt.\n\n**What is the clutch for?** Otherwise the whole engine hangs on the gear wheel. The small ring could never brake that. A pressed clutch means: only a few light parts turn along, and the ring manages it in an instant.\n\n**Why can 1st gear hardly be engaged at high speed?** Its gear wheel would have to be brought to a huge speed. The ring rubs and rubs, and you feel a resistance in the lever. Luckily so: otherwise the engine would be turned far beyond its limit.\n\n**Why are the wheels always in mesh?** In the past whole gear wheels really were pushed into each other. That crunched, and teeth broke off. Today the wheels stay firmly in place. Their teeth are cut at a slant, so several always mesh at once and the gearbox runs quietly. Reverse gear often still has straight teeth. That is why it whines.\n\n**Why does an electric car need no gears?** An electric motor pulls with full force from standstill and turns at up to more than 10,000 a minute. A single fixed ratio is enough. A combustion engine, however, simply stalls below about 800 a minute.\n\n**What does an automatic do differently?** It changes by itself. Some have two clutches: one belongs to the even gears, one to the odd ones. While 2nd gear is still pulling, 3rd is already engaged. In changing, one clutch opens and the other closes, and the pull hardly breaks off.\n\n**Why does a high gear save fuel?** The engine turns more slowly and rubs less. Besides, it works with a more open throttle, so it has to pull against less resistance when drawing in air.\n\n**Why not simply two gears at once?** Then two wheels with different speeds would be firmly connected to the same shaft. That is impossible, the gearbox would jam or break. So a lock in the gear lever makes sure that only one sleeve can ever be moved. Two neighbouring gears share a sleeve: it can only go left or right.\n\n**Why five or six gears and not two?** With every change the engine speed jumps. With few gears the jumps would be huge, and the engine would fall out of its good range every time. Many small steps keep it inside.'
  },
  formula: {
    intro: { de: 'Zwei Zahnräder im Eingriff:', zh: '两个啮合的齿轮：', en: 'Two gear wheels in mesh:' },
    eq: { de: 'Übersetzung i = Zähne des Abtriebs : Zähne des Antriebs', zh: '传动比 i = 从动轮齿数 : 主动轮齿数', en: 'ratio i = teeth of the output : teeth of the input' },
    read: { de: 'Die Drehzahl wird durch i geteilt, das Drehmoment mit i malgenommen.', zh: '转速除以 i，扭矩乘以 i。', en: 'The speed is divided by i, the torque is multiplied by i.' },
    symbols: [
      [{ de: 'i größer als 1', zh: 'i 大于 1', en: 'i greater than 1' }, { de: 'langsamer und kräftiger', zh: '更慢、更有劲', en: 'slower and more powerful' }],
      [{ de: 'i kleiner als 1', zh: 'i 小于 1', en: 'i less than 1' }, { de: 'schneller und schwächer', zh: '更快、更弱', en: 'faster and weaker' }]
    ],
    example: {
      de: 'Ein kleines Rad mit 20 Zähnen treibt eines mit 50 Zähnen. Der Motor macht 2000/min und liefert 160 N·m.\n\n1. Übersetzung: 50 : 20 = 2,5\n\n2. Drehzahl: 2000 : 2,5 = 800/min\n\n3. Drehmoment: 160 · 2,5 = 400 N·m\n\nProbe: 2000 · 160 = 320 000 und 800 · 400 = 320 000. Die Leistung ist dieselbe, wenn man die Reibung weglässt.',
      zh: '20 齿的小齿轮带动 50 齿的大齿轮。发动机 2000 转/分，160 N·m。\n\n1. 传动比：50 : 20 = 2.5\n\n2. 转速：2000 : 2.5 = 800 转/分\n\n3. 扭矩：160 · 2.5 = 400 N·m\n\n验算：2000 · 160 = 320 000，800 · 400 = 320 000。不计摩擦，功率不变。',
      en: 'A small wheel with 20 teeth drives one with 50 teeth. The engine makes 2000 rpm and delivers 160 N·m.\n\n1. Ratio: 50 : 20 = 2.5\n\n2. Speed: 2000 : 2.5 = 800 rpm\n\n3. Torque: 160 · 2.5 = 400 N·m\n\nCheck: 2000 · 160 = 320,000 and 800 · 400 = 320,000. The power is the same if you leave out friction.'
    },
    deeper: {
      de: 'Der Synchronring sperrt, bis die Drehzahlen gleich sind. Wie macht er das ohne Elektronik? Seine Zähne haben schräge Flanken. Solange sich Muffe und Zahnrad verschieden schnell drehen, nimmt die Reibung am Kegel den Ring ein kleines Stück mit. Seine Zähne stehen dann genau vor den Lücken der Muffe und versperren sie. Je stärker man drückt, desto stärker reibt er. Erst wenn der Unterschied null ist, verschwindet die Reibung. Dann lässt sich der Ring zur Seite schieben, und die Muffe rutscht hinein.',
      zh: '同步环在转速相等之前一直锁住，没有电子设备，它怎么做到的？它的齿有斜面。只要接合套和齿轮转速不同，锥面上的摩擦就会把环带偏一点点，环的齿正好挡在接合套的齿槽前面。推得越用力，摩擦就越大。只有当差别为零时，摩擦才消失，环可以被推到一边，接合套就滑进去了。',
      en: 'The synchroniser ring blocks until the speeds are equal. How does it do this without electronics? Its teeth have slanting flanks. As long as sleeve and gear wheel turn at different speeds, the friction at the cone takes the ring along by a small amount. Its teeth then stand exactly in front of the gaps of the sleeve and block them. The harder you push, the more it rubs. Only when the difference is zero does the friction disappear. Then the ring can be pushed aside, and the sleeve slides in.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Schalten werden Zahnräder verschoben.“', zh: '“换挡时移动的是齿轮。”', en: '"In changing gear the gear wheels are moved."' },
      fix: {
        de: 'Bei den Vorwärtsgängen wandert nur die Muffe. Die Räder greifen immer.',
        zh: '前进挡只移动接合套，齿轮始终啮合。',
        en: 'In the forward gears only the sleeve moves. The wheels are always in mesh.'
      }
    },
    {
      claim: { de: '„Im hohen Gang hat das Auto am meisten Kraft.“', zh: '“高挡时汽车最有劲。”', en: '"In a high gear the car has the most force."' },
      fix: { de: 'Dort dreht es schnell, zieht aber am schwächsten.', zh: '高挡转得快，牵引力却最弱。', en: 'There it turns fast but pulls most weakly.' }
    },
    {
      claim: { de: '„Im Leerlauf stehen alle Zahnräder still.“', zh: '“空挡时所有齿轮都不转。”', en: '"In neutral all the gear wheels stand still."' },
      fix: {
        de: 'Sie drehen sich mit dem Motor, nur ist keines mit der Welle verbunden.',
        zh: '它们跟着发动机转，只是没有一个和轴相连。',
        en: 'They turn with the engine, only none is connected to the shaft.'
      }
    }
  ],
  life: {
    de: '**Mitfahren.** Achte auf den Klang: Beim Hochschalten fällt der Ton des Motors plötzlich, denn er dreht langsamer.\n\n**Fahrrad.** Im kleinen Gang trittst du leicht und oft. Dort springt die Kette von Rad zu Rad, beim Auto wäre das viel zu schwach.\n\n**Küche.** Auch Mixer und Bohrmaschinen haben oft zwei Gänge: einen langsamen mit Kraft und einen schnellen.\n\n**Alte Traktoren.** Ohne Synchronring musste der Fahrer mit Zwischengas selbst dafür sorgen, dass die Drehzahlen passten.',
    zh: '**坐车时听一听。** 升挡时，发动机的声音突然变低，因为它转慢了。\n\n**自行车。** 低挡时踩得轻、踩得快。那里是链条在齿轮之间跳，用在汽车上就太弱了。\n\n**厨房和工具。** 有些搅拌机和电钻也有两个挡：慢而有劲的，和快的。\n\n**老式拖拉机。** 没有同步环，司机必须自己补一脚油，让转速对上。',
    en: '**As a passenger.** Listen to the sound: when changing up, the pitch of the engine falls suddenly because it turns more slowly.\n\n**Bicycle.** In a low gear you pedal easily and often. There the chain jumps from wheel to wheel, in a car that would be much too weak.\n\n**Kitchen and tools.** Mixers and drills often have two gears too: a slow one with force and a fast one.\n\n**Old tractors.** Without a synchroniser ring the driver had to match the speeds with a touch of the accelerator in between.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Rad mit 40 Zähnen treibt eines mit 20. Der Motor liefert 100 N·m. Wie groß ist das Drehmoment am Abtrieb?',
        zh: '40 齿的齿轮带动 20 齿的。发动机 100 N·m。输出扭矩多大？',
        en: 'A wheel with 40 teeth drives one with 20. The engine delivers 100 N·m. How large is the torque at the output?'
      },
      options: [{ de: '200 N·m', zh: '200 N·m', en: '200 N·m' }, { de: '50 N·m', zh: '50 N·m', en: '50 N·m' }, { de: '100 N·m', zh: '100 N·m', en: '100 N·m' }],
      answer: 1,
      explain: { de: '20 : 40 = 0,5 und 100 · 0,5 = 50', zh: '20 : 40 = 0.5，100 · 0.5 = 50', en: '20 : 40 = 0.5 and 100 · 0.5 = 50' }
    },
    {
      q: { de: 'Warum tritt man beim Schalten die Kupplung?', zh: '换挡时为什么要踩离合器？', en: 'Why do you press the clutch when changing gear?' },
      options: [
        { de: 'damit das Auto schneller wird', zh: '让汽车更快', en: 'to make the car faster' },
        { de: 'damit die Bremse frei wird', zh: '松开刹车', en: 'to free the brake' },
        { de: 'damit der Synchronring nicht den Motor mitbremsen muss', zh: '让同步环不必连发动机一起刹', en: 'so that the synchroniser ring need not brake the engine too' }
      ],
      answer: 2,
      explain: { de: 'Ohne den Motor hängen nur leichte Teile am Zahnrad.', zh: '断开发动机后，齿轮上只连着很轻的零件。', en: 'Without the engine only light parts hang on the gear wheel.' }
    },
    {
      q: {
        de: 'Du schaltest vom 3. in den 2. Gang, also herunter. Muss der Ring das neue Zahnrad bremsen oder beschleunigen?',
        zh: '你从 3 挡降到 2 挡。同步环要让新齿轮减速还是加速？',
        en: 'You change down from 3rd to 2nd gear. Must the ring brake the new gear wheel or speed it up?'
      },
      options: [{ de: 'beschleunigen', zh: '加速', en: 'speed it up' }, { de: 'bremsen', zh: '减速', en: 'brake it' }, { de: 'weder noch', zh: '都不用', en: 'neither' }],
      answer: 0,
      explain: {
        de: 'Das Rad des 2. Gangs dreht langsamer als das des 3., die Muffe läuft noch so schnell wie dieses.',
        zh: '2 挡齿轮比 3 挡的转得慢，而接合套还和 3 挡一样快。',
        en: 'The wheel of 2nd gear turns more slowly than that of 3rd, and the sleeve still runs as fast as the latter.'
      }
    }
  ],
  ledger: [
    { v: 880, calc: () => Math.round(3000 * 14 / 48 / 10) * 10, note: '' },
    { v: 514, calc: () => 150 * 48 / 14, note: '' },
    { v: 2170, calc: () => Math.round(3000 * 26 / 36 / 10) * 10, note: '' },
    { v: 208, calc: () => 150 * 36 / 26, note: '' },
    { v: 3890, calc: () => Math.round(3000 * 35 / 27 / 10) * 10, note: '' },
    { v: 116, calc: () => 150 * 27 / 35, note: '' },
    { v: 2.5, calc: () => 50 / 20, note: '' },
    { v: 800, calc: () => 2000 / 2.5, note: '' },
    { v: 400, calc: () => 160 * 2.5, note: '' },
    { v: 320000, calc: () => 2000 * 160, note: '' },
    { v: 50, calc: () => 100 * 20 / 40, note: '' }
  ]
});
