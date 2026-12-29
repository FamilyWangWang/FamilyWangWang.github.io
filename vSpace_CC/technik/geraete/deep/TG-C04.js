/* TG-C04 · Wissen: Das Induktionsfeld */
Lab.deep({
  id: 'TG-C04',
  lead: {
    de: 'Der Herd bleibt kühl, der Topf wird heiß, und dazwischen ist nur ein unsichtbares, zitterndes Magnetfeld. Der Topf ist hier selbst die Herdplatte.',
    zh: '炉子不热，锅却热了，中间只有一个看不见的、颤动的磁场。锅自己就是电炉盘。',
    en: 'The hob stays cool, the pot gets hot, and between them there is only an invisible, trembling magnetic field. Here the pot itself is the hotplate.'
  },
  seen: {
    de: 'Drei Töpfe auf dem eingeschalteten Feld:\n\n<table><tr><th>Topf</th><th>Strom im Boden?</th><th>Widerstand der Stromschicht</th><th>Heiß?</th></tr><tr><td>magnetischer Stahl</td><td>ja</td><td>3,44 mΩ</td><td>ja</td></tr><tr><td>Aluminium</td><td>ja</td><td>0,05 mΩ</td><td>kaum</td></tr><tr><td>Glas</td><td>nein</td><td>–</td><td>nein</td></tr></table>\n\nEin Liter Wasser kochte mit Induktion nach 197 s, mit der Heizspirale nach 239 s und mit Gas nach 372 s, alles bei 2000 W.',
    zh: '三种锅放在开着的电磁炉上：\n\n<table><tr><th>锅</th><th>锅底有电流吗？</th><th>电流层的电阻</th><th>热吗？</th></tr><tr><td>磁性钢</td><td>有</td><td>3.44 mΩ</td><td>热</td></tr><tr><td>铝</td><td>有</td><td>0.05 mΩ</td><td>几乎不热</td></tr><tr><td>玻璃</td><td>没有</td><td>–</td><td>不热</td></tr></table>\n\n一升水用电磁炉 197 s 烧开，电陶炉 239 s，燃气灶 372 s，功率都是 2000 W。',
    en: 'Three pots on the switched-on hob:\n\n<table><tr><th>pot</th><th>current in the base?</th><th>resistance of the current layer</th><th>hot?</th></tr><tr><td>magnetic steel</td><td>yes</td><td>3.44 mΩ</td><td>yes</td></tr><tr><td>aluminium</td><td>yes</td><td>0.05 mΩ</td><td>hardly</td></tr><tr><td>glass</td><td>no</td><td>–</td><td>no</td></tr></table>\n\nOne litre of water boiled after 197 s with induction, after 239 s with the heating coil and after 372 s with gas, all at 2000 W.'
  },
  why: {
    de: '**Wie kommt Strom ohne Kabel in den Topf?** Ändert sich ein Magnetfeld, entsteht ringsherum eine elektrische Spannung. Das ist die **Induktion**, und sie treibt jeden Generator an. Im Topfboden gibt es keinen Draht, dem der Strom folgen müsste. Er läuft deshalb in geschlossenen Kreisen im Metall: Das sind **Wirbelströme**.\n\n**Warum so schnell hin und her?** Je schneller sich das Feld ändert, desto größer ist die Spannung. Aus der Steckdose kommen nur 50 Schwingungen pro Sekunde. Eine Elektronik macht daraus rund 25 000. Das hat noch einen Vorteil: So hohe Töne hören wir nicht, sonst würde der Herd laut pfeifen.\n\n**Warum wird Stahl heiß und Aluminium nicht?** Bei schnellem Wechsel fließt Strom nur in einer dünnen Haut an der Oberfläche. In magnetischem Stahl ist diese Haut besonders dünn, weniger als 0,2 mm, und Stahl leitet obendrein schlechter. Der Strom muss sich also durch eine enge, holprige Gasse zwängen. In Aluminium ist die Haut etwa dreimal so dick, und es leitet rund zwanzigmal so gut. Dort fließt der Strom fast mühelos und gibt kaum Wärme ab.\n\n**Warum schaltet das Feld bei Aluminium ab?** Ein starker Strom im Aluminium erzeugt ein Gegenfeld, das die Spule stört. Die Elektronik merkt, dass kaum Leistung abgenommen wird, und meldet: kein passender Topf. Aus demselben Grund geschieht nichts, wenn nur ein Löffel daraufliegt.\n\n**Warum ist Induktion so sparsam?** Beim Gas strömen heiße Abgase seitlich am Topf hoch. Bei der Heizspirale muss erst das Glas heiß werden, und es bleibt nach dem Kochen lange heiß. Bei der Induktion entsteht die Wärme dort, wo sie gebraucht wird.\n\n**Warum reagiert es so schnell?** Schaltet man ab, ist das Feld sofort weg. Es gibt keine glühende Platte, die weiterheizt. Milch, die gerade hochsteigt, sinkt sofort wieder zusammen.\n\n**Ist das gefährlich?** Für den Körper sind die Felder in normalem Abstand schwach. Wer einen Herzschrittmacher trägt, soll etwa eine Unterarmlänge Abstand halten und seine Ärztin fragen.\n\n**Warum bremst sich der Strom selbst in die Haut?** Der Wirbelstrom erzeugt ein eigenes Magnetfeld, das dem Feld der Spule entgegenwirkt. Schon nach einer dünnen Schicht ist vom Feld kaum noch etwas übrig, weiter innen fließt also nichts mehr. Bei magnetischem Stahl geht das besonders schnell, weil er das Feld stark bündelt.\n\n**Wie stellt man die Hitze ein?** Die Elektronik verändert die Frequenz des Spulenstroms und damit, wie viel Leistung in den Topf fließt. Bei kleinen Stufen schaltet sie oft kurz an und aus. Dann blubbert das Wasser in Schüben.\n\n**Warum passt nicht jeder Topf auf jedes Feld?** Ist der Boden viel kleiner als die Spule, geht das meiste Feld vorbei, und der Herd erkennt ihn nicht. Ein gewölbter Boden steht zu weit weg. Am besten ist er flach und so groß wie der aufgemalte Kreis.',
    zh: '**没有电线，电流怎么进到锅里？** 磁场变化时，周围就会产生电压。这就是**电磁感应**，所有发电机都靠它。锅底没有导线让电流沿着走，电流就在金属里绕成一个个闭合的圈：这就是**涡流**。\n\n**为什么要变化得这么快？** 磁场变化越快，电压越大。插座里的电每秒只振动 50 次，电路把它变成约 25 000 次。还有一个好处：这么高的声音我们听不到，否则炉子会尖声啸叫。\n\n**为什么钢会热，铝不会？** 变化很快时，电流只在表面一层薄薄的“皮”里流动。在磁性钢里，这层皮特别薄，不到 0.2 mm，而且钢导电也差。电流只好挤过一条又窄又颠簸的小巷。铝里的皮大约厚三倍，导电又好约二十倍，电流几乎不费力，也就几乎不发热。\n\n**为什么放铝锅会自动关？** 铝里的强电流会产生反向磁场，干扰线圈。电路发现几乎没有功率被取走，就提示：锅不合适。只放一把勺子时没有反应，也是同样的道理。\n\n**电磁炉为什么省电？** 燃气灶的热气从锅边溜走。电陶炉要先把玻璃烧热，煮完后玻璃还要热很久。电磁炉的热量就产生在需要它的地方。\n\n**为什么反应这么快？** 一关掉，磁场马上消失，没有发红的炉盘继续加热。正要溢出来的牛奶会立刻落回去。\n\n**有危险吗？** 在正常距离，磁场对人体很弱。装有心脏起搏器的人，应保持大约一条小臂的距离，并咨询医生。\n\n**电流为什么被挤到表皮里？** 涡流自己也产生磁场，方向和线圈的磁场相反。穿过薄薄一层之后，磁场就所剩无几，再往里就没有电流了。磁性钢会把磁场聚得很紧，所以这个过程特别快。\n\n**怎样调节火力？** 电路改变线圈电流的频率，从而改变进入锅里的功率。小火时，它常常一会儿开一会儿关，水就一阵一阵地冒泡。\n\n**为什么不是每口锅都合适？** 锅底比线圈小很多时，大部分磁场从旁边过去了，电磁炉就认不出它。锅底拱起来，离得又太远。最好是平底，大小和画出来的圆圈一样。',
    en: '**How does current get into the pot without a cable?** When a magnetic field changes, an electric voltage arises all round it. This is **induction**, and it drives every generator. In the base of the pot there is no wire for the current to follow. So it runs in closed circles in the metal: these are **eddy currents**.\n\n**Why to and fro so fast?** The faster the field changes, the greater the voltage. From the socket come only 50 vibrations a second. Electronics turn them into about 25,000. This has another advantage: we cannot hear such high tones, otherwise the hob would whistle loudly.\n\n**Why does steel get hot and aluminium not?** With fast changes current flows only in a thin skin at the surface. In magnetic steel this skin is especially thin, less than 0.2 mm, and steel is a poorer conductor on top of that. So the current has to squeeze through a narrow, bumpy lane. In aluminium the skin is about three times as thick, and it conducts about twenty times as well. There the current flows almost without effort and gives off hardly any heat.\n\n**Why does the hob switch off with aluminium?** A strong current in the aluminium creates an opposing field that disturbs the coil. The electronics notice that hardly any power is being taken and report: no suitable pot. For the same reason nothing happens when only a spoon lies on it.\n\n**Why is induction so economical?** With gas, hot fumes stream up past the sides of the pot. With the heating coil the glass has to get hot first, and it stays hot for a long time after cooking. With induction the heat arises where it is needed.\n\n**Why does it react so fast?** If you switch off, the field is gone at once. There is no glowing plate that goes on heating. Milk that is just rising sinks back at once.\n\n**Is it dangerous?** At a normal distance the fields are weak for the body. Anyone with a heart pacemaker should keep about the length of a forearm away and ask their doctor.\n\n**Why does the current squeeze itself into the skin?** The eddy current creates a magnetic field of its own that works against the field of the coil. After just a thin layer hardly anything is left of the field, so nothing flows further inside. With magnetic steel this happens especially quickly, because it bundles the field strongly.\n\n**How is the heat set?** The electronics change the frequency of the coil current and with it how much power flows into the pot. At low settings they often switch on and off briefly. Then the water bubbles in bursts.\n\n**Why does not every pot suit every hob?** If the base is much smaller than the coil, most of the field goes past it, and the hob does not recognise it. A curved base stands too far away. It is best flat and as large as the circle painted on the glass.'
  },
  formula: {
    intro: { de: 'Wie lange dauert es, bis Wasser kocht?', zh: '水要多久才能烧开？', en: 'How long does it take until water boils?' },
    eq: { de: 'Zeit = 4190 · m · ΔT : (P · η)', zh: '时间 = 4190 · m · ΔT : (P · η)', en: 'time = 4190 · m · ΔT : (P · η)' },
    read: {
      de: 'Oben steht die Wärme, die das Wasser braucht, unten die Wärme, die pro Sekunde bei ihm ankommt.',
      zh: '上面是水需要的热量，下面是每秒真正到达水里的热量。',
      en: 'At the top is the heat the water needs, at the bottom the heat that arrives in it per second.'
    },
    symbols: [
      ['m', { de: 'Masse des Wassers in kg', zh: '水的质量，单位 kg', en: 'mass of the water in kg' }],
      ['ΔT', { de: 'Erwärmung in Grad', zh: '升高的温度', en: 'rise in temperature in degrees' }],
      ['P', { de: 'Leistung des Herds in Watt', zh: '炉灶功率，单位瓦', en: 'power of the hob in watts' }],
      [
        'η',
        {
          de: 'Anteil, der im Wasser landet: 0,85 bei Induktion, 0,45 bei Gas',
          zh: '进入水中的比例：电磁炉 0.85，燃气 0.45',
          en: 'share that ends up in the water: 0.85 with induction, 0.45 with gas'
        }
      ]
    ],
    example: {
      de: 'Ein Liter Wasser (1 kg) von 20 °C auf 100 °C, 2000 W:\n\n1. Nötige Wärme: 4190 · 1 · 80 = 335 200 J\n\n2. Induktion: 2000 · 0,85 = 1700 J pro Sekunde kommen an. 335 200 : 1700 ≈ 197 s\n\n3. Gas: 2000 · 0,45 = 900 J pro Sekunde. 335 200 : 900 ≈ 372 s\n\nDie restlichen 1100 J pro Sekunde heizen beim Gas die Küche.',
      zh: '一升水（1 kg）从 20 °C 到 100 °C，2000 W：\n\n1. 需要的热量：4190 · 1 · 80 = 335 200 J\n\n2. 电磁炉：每秒到达 2000 · 0.85 = 1700 J，335 200 : 1700 ≈ 197 s\n\n3. 燃气：每秒 2000 · 0.45 = 900 J，335 200 : 900 ≈ 372 s\n\n燃气灶剩下的每秒 1100 J 都在加热厨房。',
      en: 'One litre of water (1 kg) from 20 °C to 100 °C, 2000 W:\n\n1. Heat needed: 4190 · 1 · 80 = 335,200 J\n\n2. Induction: 2000 · 0.85 = 1700 J arrive per second. 335,200 : 1700 ≈ 197 s\n\n3. Gas: 2000 · 0.45 = 900 J per second. 335,200 : 900 ≈ 372 s\n\nWith gas the remaining 1100 J per second heat the kitchen.'
    },
    deeper: {
      de: 'Die Dicke der Haut lässt sich berechnen: Sie wird kleiner, wenn der Strom schneller wechselt, wenn das Metall besser leitet und wenn es stärker magnetisch ist. Bei 25 000 Schwingungen sind es im magnetischen Stahl etwa 0,17 mm, in Aluminium 0,53 mm. Der Widerstand der Haut ist der spezifische Widerstand des Metalls geteilt durch diese Dicke. So kommen die 3,44 mΩ und 0,05 mΩ aus dem Versuch zustande, ein Verhältnis von rund 65 zu 1.',
      zh: '表皮的厚度可以算出来：电流变化越快、金属导电越好、磁性越强，表皮就越薄。每秒 25 000 次时，磁性钢里约 0.17 mm，铝里约 0.53 mm。表皮的电阻等于金属的电阻率除以这个厚度。实验里的 3.44 mΩ 和 0.05 mΩ 就是这样来的，大约是 65 比 1。',
      en: 'The thickness of the skin can be calculated: it gets smaller if the current changes faster, if the metal conducts better and if it is more strongly magnetic. At 25,000 vibrations it is about 0.17 mm in magnetic steel and 0.53 mm in aluminium. The resistance of the skin is the resistivity of the metal divided by this thickness. This is where the 3.44 mΩ and 0.05 mΩ of the experiment come from, a ratio of about 65 to 1.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Unter dem Glas glüht eine Heizung.“', zh: '“玻璃下面有电热丝在发红。”', en: '"A heater glows under the glass."' },
      fix: {
        de: 'Dort liegt nur eine Spule. Sie wird höchstens warm und wird mit einem Lüfter gekühlt.',
        zh: '那里只有线圈，最多发温，还有风扇冷却。',
        en: 'There is only a coil. It gets warm at most and is cooled by a fan.'
      }
    },
    {
      claim: { de: '„Alles aus Metall wird heiß.“', zh: '“只要是金属就会热。”', en: '"Everything made of metal gets hot."' },
      fix: {
        de: 'Kupfer und Aluminium leiten zu gut. Es braucht magnetischen Stahl oder Gusseisen.',
        zh: '铜和铝导电太好。需要磁性钢或铸铁。',
        en: 'Copper and aluminium conduct too well. It takes magnetic steel or cast iron.'
      }
    },
    {
      claim: { de: '„Die Platte ist nach dem Kochen kalt.“', zh: '“煮完后板面是凉的。”', en: '"The glass is cold after cooking."' },
      fix: {
        de: 'Der heiße Topf hat sie gewärmt. Auf die Restwärmeanzeige achten!',
        zh: '热锅把它焐热了。要注意余热指示灯！',
        en: 'The hot pot has warmed it. Watch the residual heat indicator!'
      }
    }
  ],
  life: {
    de: '**Magnettest.** Gehe mit einem Kühlschrankmagneten durch die Küche: Welche Töpfe und Pfannen haften? Manche sind außen aus Stahl und innen aus Aluminium.\n\n**Brummen.** Bei hoher Stufe summt ein Topf manchmal. Das Feld rüttelt am Boden, und lose Schichten schwingen mit.\n\n**Deckel drauf.** Der beste Herd nützt wenig, wenn der Dampf entweicht. Ohne Deckel braucht man zum Weiterkochen ein Mehrfaches an Energie.\n\n**Ohne Kabel laden.** Das Handy auf der Ladeschale und die elektrische Zahnbürste holen sich ihren Strom auf dieselbe Weise, nur mit einer zweiten Spule statt eines Topfs.\n\n**Schmiede.** In Fabriken bringt man Stahlteile mit Induktion in Sekunden zum Glühen, ohne Flamme und ohne Rauch.',
    zh: '**磁铁测试。** 拿一块冰箱贴在厨房里走一圈：哪些锅吸得住？有的锅外面是钢，里面是铝。\n\n**嗡嗡声。** 火力大时，锅有时会嗡嗡响。磁场在抖动锅底，松动的夹层就跟着振动。\n\n**盖上盖子。** 蒸汽都跑了，再好的炉子也没用。不盖锅盖，保持沸腾要多用好几倍的能量。\n\n**无线充电。** 放在充电板上的手机和电动牙刷，用同样的办法取电，只是锅换成了第二个线圈。\n\n**锻造。** 工厂用电磁感应几秒钟就把钢件加热到发红，没有火焰，也没有烟。',
    en: '**Magnet test.** Walk through the kitchen with a fridge magnet: which pots and pans does it stick to? Some are steel outside and aluminium inside.\n\n**Humming.** At a high setting a pot sometimes hums. The field shakes the base, and loose layers vibrate along.\n\n**Lid on.** The best hob is of little use if the steam escapes. Without a lid it takes several times the energy to keep things boiling.\n\n**Charging without a cable.** The phone on the charging pad and the electric toothbrush fetch their current in the same way, only with a second coil instead of a pot.\n\n**Forge.** In factories steel parts are made to glow by induction within seconds, without flame and without smoke.'
  },
  quiz: [
    {
      q: {
        de: 'Ein halber Liter Wasser soll auf der Induktion kochen, sonst ist alles wie im Beispiel. Wie lange dauert es ungefähr?',
        zh: '用电磁炉烧开半升水，其他条件和例子一样。大约要多久？',
        en: 'Half a litre of water is to boil on the induction hob, everything else as in the example. About how long does it take?'
      },
      options: [{ de: '200 s', zh: '200 s', en: '200 s' }, { de: '50 s', zh: '50 s', en: '50 s' }, { de: '100 s', zh: '100 s', en: '100 s' }],
      answer: 2,
      explain: { de: 'Halbe Masse, halbe Zeit: 197 : 2 ≈ 99', zh: '质量减半，时间减半：197 : 2 ≈ 99', en: 'Half the mass, half the time: 197 : 2 ≈ 99' }
    },
    {
      q: {
        de: 'Was geschähe, wenn durch die Spule ein gleichmäßiger Gleichstrom flösse?',
        zh: '如果线圈里流的是稳定的直流电，会怎样？',
        en: 'What would happen if a steady direct current flowed through the coil?'
      },
      options: [
        { de: 'Der Topf würde schneller heiß.', zh: '锅热得更快。', en: 'The pot would get hot faster.' },
        { de: 'Der Topf bliebe kalt.', zh: '锅一直是凉的。', en: 'The pot would stay cold.' },
        { de: 'Nur Aluminiumtöpfe würden heiß.', zh: '只有铝锅会热。', en: 'Only aluminium pots would get hot.' }
      ],
      answer: 1,
      explain: { de: 'Ein gleichbleibendes Feld erzeugt keine Spannung.', zh: '不变的磁场不产生电压。', en: 'A constant field creates no voltage.' }
    },
    {
      q: {
        de: 'Du legst ein Blatt Papier zwischen Glas und Stahltopf. Funktioniert der Herd noch?',
        zh: '在玻璃和钢锅之间垫一张纸。电磁炉还能用吗？',
        en: 'You put a sheet of paper between the glass and the steel pot. Does the hob still work?'
      },
      options: [
        { de: 'Ja, das Magnetfeld geht hindurch.', zh: '能，磁场会穿过去。', en: 'Yes, the magnetic field goes through.' },
        { de: 'Nein, Papier leitet keinen Strom.', zh: '不能，纸不导电。', en: 'No, paper does not conduct.' },
        { de: 'Nein, Papier hält die Wärme ab.', zh: '不能，纸挡住了热。', en: 'No, paper keeps the heat away.' }
      ],
      answer: 0,
      explain: {
        de: 'Es kommt keine Wärme von unten, sie entsteht oben im Topf. Papier kann dabei aber ansengen, also nicht nachmachen!',
        zh: '热量不是从下面来，而是在上面的锅里产生。不过纸可能被烤焦，不要模仿！',
        en: 'No heat comes from below, it arises above in the pot. But paper can scorch, so do not try it!'
      }
    }
  ],
  ledger: [
    { v: 335200, calc: () => 4190 * 80, note: '' },
    { v: 1700, calc: () => 2000 * 0.85, note: '' },
    { v: 197, calc: () => 335200 / 1700, note: '' },
    { v: 900, calc: () => 2000 * 0.45, note: '' },
    { v: 372, calc: () => 335200 / 900, note: '' },
    { v: 1100, calc: () => 2000 - 900, note: '' },
    { v: 99, calc: () => 197 / 2, note: '' },
    { v: 239, calc: () => 335200 / (2000 * 0.7), note: '' },
    { v: 3.44, calc: () => 6e-7 / Math.sqrt(6e-7 / (Math.PI * 25000 * 4e-7 * Math.PI * 200)) * 1000, note: '' }
  ]
});
