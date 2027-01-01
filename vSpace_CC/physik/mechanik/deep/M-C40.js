/* M-C40 · Wissen: Fliegen in dünner Luft */
Lab.deep({
  id: 'M-C40',
  lead: {
    de: 'Ein Rotor trägt, weil er Luft nach unten drückt. Ist die Luft dünn, muss er sich schneller drehen oder größer sein.',
    zh: '旋翼能托起重量，是因为它把空气往下推。空气稀薄时，它必须转得更快，或者做得更大。',
    en: 'A rotor carries weight because it pushes air down. If the air is thin, it must spin faster or be larger.'
  },
  seen: {
    de: 'Modell: 1,8 kg, Blätter 60 cm, auf der Erde 500 Umdrehungen je Minute.\n\n<table><tr><th>Ort</th><th>Dichte der Luft</th><th>Gewicht</th><th>Drehzahl zum Schweben</th></tr><tr><td>Erde</td><td>1,2 kg/m³</td><td>18 N</td><td>500</td></tr><tr><td>Mars</td><td>0,02 kg/m³</td><td>6,7 N</td><td>etwa 2360</td></tr><tr><td>Titan</td><td>5,4 kg/m³</td><td>2,4 N</td><td>etwa 90</td></tr><tr><td>Mond</td><td>keine Luft</td><td>2,9 N</td><td>unmöglich</td></tr></table>\n\nMit halb so großen Blättern wären auf dem Mars 9420 Umdrehungen nötig, und die Spitzen wären 296 m/s schnell.',
    zh: '模型：1.8 kg，桨叶 60 cm，在地球上每分钟 500 转。\n\n<table><tr><th>地点</th><th>空气密度</th><th>重力</th><th>悬停转速</th></tr><tr><td>地球</td><td>1.2 kg/m³</td><td>18 N</td><td>500</td></tr><tr><td>火星</td><td>0.02 kg/m³</td><td>6.7 N</td><td>约 2360</td></tr><tr><td>土卫六</td><td>5.4 kg/m³</td><td>2.4 N</td><td>约 90</td></tr><tr><td>月球</td><td>没有空气</td><td>2.9 N</td><td>不可能</td></tr></table>\n\n桨叶小一半时，在火星上需要 9420 转，桨尖速度将达 296 m/s。',
    en: 'Model: 1.8 kg, blades 60 cm, on Earth 500 revolutions per minute.\n\n<table><tr><th>place</th><th>density of the air</th><th>weight</th><th>rotation rate to hover</th></tr><tr><td>Earth</td><td>1.2 kg/m³</td><td>18 N</td><td>500</td></tr><tr><td>Mars</td><td>0.02 kg/m³</td><td>6.7 N</td><td>about 2360</td></tr><tr><td>Titan</td><td>5.4 kg/m³</td><td>2.4 N</td><td>about 90</td></tr><tr><td>Moon</td><td>no air</td><td>2.9 N</td><td>impossible</td></tr></table>\n\nWith blades half as large, 9420 revolutions would be needed on Mars, and the tips would move at 296 m/s.'
  },
  why: {
    de: '**Woher kommt der Auftrieb?** Die schräg gestellten Blätter schieben Luft nach unten. Nach dem Gesetz von Kraft und Gegenkraft schiebt die Luft die Blätter nach oben. Je mehr Luft in jeder Sekunde nach unten geht und je schneller sie wird, desto größer ist die Kraft.\n\n**Warum zählt die Drehzahl im Quadrat?** Dreht sich der Rotor doppelt so schnell, trifft er in jeder Sekunde auf doppelt so viel Luft. Und jede Portion bekommt auch noch doppelt so viel Tempo mit. Zweimal zwei ist vier. Dieselbe Überlegung kennst du vom Luftwiderstand, der ebenfalls mit dem Quadrat des Tempos wächst.\n\n**Warum zählt die Dichte nur einfach?** In dünner Luft stecken in jedem Kubikmeter weniger Teilchen. Die Menge, die der Rotor erfasst, sinkt auf 1/60, aber das Tempo der Luft bleibt dasselbe. Darum sinkt der Auftrieb auf ein Sechzigstel und nicht stärker.\n\n**Warum hilft die kleinere Anziehungskraft?** Der Hubschrauber muss nur sein eigenes Gewicht tragen. Auf dem Mars wiegt er 6,7 N statt 18 N. Ohne diesen Vorteil wäre das 7,7-Fache der Drehzahl nötig gewesen, mit ihm nur das 4,7-Fache.\n\n**Warum ist die Größe so mächtig?** Werden alle Maße des Rotors verdoppelt, ist die Blattfläche viermal so groß. Bei gleicher Drehzahl laufen außerdem die Spitzen doppelt so schnell, das bringt noch einmal einen Faktor vier. Zusammen ist der Auftrieb 16-mal so groß. Große Rotoren dürfen sich deshalb gemütlich drehen, kleine Drohnen müssen surren.\n\n**Warum darf die Spitze nicht schneller als der Schall werden?** Kurz vor der Schallgeschwindigkeit staut sich die Luft vor dem Blatt. Es entstehen Stoßwellen, der Widerstand schießt hoch, und die Strömung reißt ab. Auf dem Mars ist der Schall mit etwa 240 m/s langsamer als bei uns, weil es kalt ist und die Luft fast nur aus schwerem Kohlenstoffdioxid besteht. Die Spitzen von Ingenuity blieben deutlich darunter.\n\n**Warum hat er zwei Rotoren übereinander?** Ein einzelner Rotor würde den Rumpf in die Gegenrichtung drehen. Zwei Rotoren mit entgegengesetztem Drehsinn heben diese Wirkung auf. Ein Heckrotor wie bei großen Hubschraubern wäre schwerer und bräuchte zusätzlich Strom.\n\n**Warum flog er nur kurz?** Schnelles Drehen in dünner Luft kostet viel Leistung, und der Akku durfte nicht schwer sein. Die Solarzelle darüber lud ihn für den nächsten Flug wieder auf. Ein großer Teil der Energie ging nachts in die Heizung, damit die Elektronik die Kälte überstand.\n\n**Wie gut ist unser Modell?** Es verschweigt, dass die Strömung in dünner Luft zäher wirkt und die Blätter dadurch etwas schlechter tragen. Deshalb hatten die echten Blätter eine besondere, breite Form. Die Größenordnung stimmt trotzdem: geflogen wurde mit rund 2400 bis 2700 Umdrehungen je Minute.\n\n**Wie testet man so etwas auf der Erde?** In einer großen Kammer pumpt man die Luft ab, bis sie so dünn ist wie auf dem Mars. Die Anziehungskraft lässt sich aber nicht abpumpen. Deshalb zog bei den Tests ein dünnes Seil von oben und nahm einen Teil des Gewichts ab. Erst beides zusammen ergab Bedingungen wie auf dem Mars. Den ersten echten Flug am 19. April 2021 konnte trotzdem niemand proben.',
    zh: '**升力从哪里来？** 倾斜的桨叶把空气往下推。根据作用力与反作用力，空气把桨叶往上推。每秒往下送的空气越多、速度越大，力就越大。\n\n**转速为什么以平方起作用？** 旋翼转得快一倍，每秒碰到的空气多一倍，而且每份空气获得的速度也多一倍。二乘二等于四。空气阻力也是同样的道理，它同样随速度的平方增长。\n\n**密度为什么只按一次方起作用？** 稀薄的空气中，每立方米里的粒子更少。旋翼抓住的空气量少到 1/60，但空气获得的速度不变。所以升力降到六十分之一，不会降得更多。\n\n**较小的引力有什么帮助？** 直升机只需托起自己的重量。在火星上它重 6.7 N，而不是 18 N。如果没有这个好处，转速就要 7.7 倍；有了它，只要 4.7 倍。\n\n**为什么尺寸的作用这么大？** 旋翼所有尺寸加倍，桨叶面积就是四倍。转速相同时，桨尖也快一倍，又带来四倍。合起来升力是 16 倍。所以大旋翼可以慢悠悠地转，小无人机却必须嗡嗡地飞转。\n\n**桨尖为什么不能超过声速？** 接近声速时，空气在桨叶前面堆积，产生激波，阻力猛增，气流分离。火星上的声速约 240 m/s，比地球上慢，因为那里寒冷，空气几乎全是较重的二氧化碳。“机智号”的桨尖速度明显低于它。\n\n**为什么有上下两副旋翼？** 只有一副旋翼时，机身会朝相反方向转。两副旋翼反向旋转，就互相抵消。像大型直升机那样装尾桨会更重，还要多耗电。\n\n**为什么每次只飞一会儿？** 在稀薄空气中高速旋转很耗功率，而电池又不能太重。顶上的太阳能电池为下一次飞行充电。很大一部分能量夜里用于加热，使电子设备熬过严寒。\n\n**我们的模型有多好？** 它没有提到，稀薄空气中的气流显得更“黏”，桨叶的升力会差一些。所以真正的桨叶形状特别，也特别宽。不过数量级是对的：实际飞行时每分钟约 2400 到 2700 转。\n\n**这样的飞行怎样在地球上测试？** 在一个大舱室里把空气抽走，直到和火星上一样稀薄。但引力是抽不掉的。所以测试时，用一根细绳从上方拉着，承担一部分重量。两者合起来，才相当于火星上的条件。尽管如此，2021 年 4 月 19 日的第一次真正飞行，谁也没有办法预先演练。',
    en: '**Where does the lift come from?** The tilted blades push air down. By the law of force and counterforce the air pushes the blades up. The more air goes down every second and the faster it becomes, the larger the force.\n\n**Why does the rotation rate count as a square?** If the rotor spins twice as fast, it meets twice as much air every second. And each portion is also given twice as much speed. Two times two is four. You know the same reasoning from air resistance, which also grows with the square of the speed.\n\n**Why does the density count only once?** In thin air there are fewer particles in every cubic metre. The amount the rotor catches falls to 1/60, but the speed given to the air stays the same. So the lift falls to a sixtieth and not further.\n\n**Why does the weaker gravity help?** The helicopter only has to carry its own weight. On Mars it weighs 6.7 N instead of 18 N. Without this advantage 7.7 times the rotation rate would have been needed, with it only 4.7 times.\n\n**Why is size so powerful?** If all dimensions of the rotor are doubled, the blade area is four times as large. At the same rotation rate the tips also move twice as fast, which brings another factor of four. Together the lift is 16 times as large. That is why large rotors may turn leisurely, while small drones have to buzz.\n\n**Why must the tip not become faster than sound?** Just below the speed of sound the air piles up in front of the blade. Shock waves form, the drag shoots up, and the flow separates. On Mars sound is slower than here, about 240 m/s, because it is cold and the air consists almost entirely of heavy carbon dioxide. The tips of Ingenuity stayed clearly below that.\n\n**Why does it have two rotors one above the other?** A single rotor would turn the body in the opposite direction. Two rotors turning in opposite directions cancel this effect. A tail rotor as on large helicopters would be heavier and would need extra power.\n\n**Why did it fly only briefly?** Spinning fast in thin air takes a lot of power, and the battery was not allowed to be heavy. The solar cell on top recharged it for the next flight. A large part of the energy went into heating at night so that the electronics survived the cold.\n\n**How good is our model?** It does not mention that the flow in thin air acts more sluggishly and the blades therefore carry a little less well. That is why the real blades had a special, broad shape. The order of magnitude is right all the same: the flights were made at about 2400 to 2700 revolutions per minute.\n\n**How do you test something like this on Earth?** In a large chamber the air is pumped out until it is as thin as on Mars. But gravity cannot be pumped out. So in the tests a thin line pulled from above and took part of the weight. Only both together gave conditions like those on Mars. Still, nobody could rehearse the first real flight on 19 April 2021.'
  },
  formula: {
    intro: { de: 'Auftrieb eines Rotors bei gleicher Form und gleichem Blattwinkel:', zh: '形状和桨叶角度相同时，旋翼的升力：', en: 'Lift of a rotor of the same shape and blade angle:' },
    eq: 'F = k · ρ · n² · r⁴',
    read: {
      de: 'Der Auftrieb wächst mit der Dichte, mit dem Quadrat der Drehzahl und mit der vierten Potenz der Blattlänge.',
      zh: '升力与密度成正比，与转速的平方成正比，与桨叶长度的四次方成正比。',
      en: 'The lift grows with the density, with the square of the rotation rate and with the fourth power of the blade length.'
    },
    symbols: [
      ['F', { de: 'Auftrieb in N', zh: '升力，单位 N', en: 'lift in N' }],
      ['k', { de: 'Zahl für Form und Blattwinkel', zh: '由形状和桨叶角度决定的常数', en: 'number for shape and blade angle' }],
      ['ρ', { de: 'Dichte der Luft in kg/m³', zh: '空气密度，单位 kg/m³', en: 'density of the air in kg/m³' }],
      ['n', { de: 'Drehzahl', zh: '转速', en: 'rotation rate' }],
      ['r', { de: 'Länge eines Blattes', zh: '桨叶长度', en: 'length of a blade' }]
    ],
    example: {
      de: 'Mars: Gewicht 0,37-fach, Dichte ein Sechzigstel. n² muss 0,37 · 60 = 22,2-mal so groß sein, n also 4,71-mal: 500 · 4,71 ≈ 2360.',
      zh: '火星：重力 0.37 倍，密度六十分之一。n² 必须是 0.37 × 60 = 22.2 倍，n 就是 4.71 倍：500 × 4.71 ≈ 2360。',
      en: 'Mars: weight 0.37 times, density one sixtieth. n² must be 0.37 · 60 = 22.2 times as large, so n 4.71 times: 500 · 4.71 ≈ 2360.'
    },
    deeper: {
      de: 'Auch die Leistung lässt sich mit Verhältnissen abschätzen. Kraft mal Tempo der nach unten gedrückten Luft ergibt Leistung, und dieses Tempo wächst wie das Tempo der Blattspitzen. Auf dem Mars ist die Kraft 0,37-mal so groß, das Tempo 4,71-mal. Zusammen sind das etwa 1,74-mal so viel Leistung wie auf der Erde, obwohl der Hubschrauber dort leichter ist.',
      zh: '功率也可以用比例估算。力乘以向下推的空气的速度就是功率，而这个速度与桨尖速度成正比。在火星上，力是 0.37 倍，速度是 4.71 倍。合起来约为地球上的 1.74 倍功率，尽管直升机在那里更轻。',
      en: 'The power can be estimated with ratios too. Force times the speed of the air pushed down gives power, and this speed grows like the speed of the blade tips. On Mars the force is 0.37 times as large, the speed 4.71 times. Together that is about 1.74 times as much power as on Earth, although the helicopter is lighter there.'
    }
  },
  mistakes: [
    {
      claim: { de: '„60-mal dünnere Luft, also 60-mal schneller drehen.“', zh: '“空气稀薄 60 倍，就要转快 60 倍。”', en: '“Air 60 times thinner, so spin 60 times faster.”' },
      fix: {
        de: 'Die Drehzahl wirkt im Quadrat, und das Gewicht ist auf dem Mars kleiner. Es genügt knapp das Fünffache.',
        zh: '转速以平方起作用，而且火星上重力较小。将近五倍就够了。',
        en: 'The rotation rate acts as a square, and the weight is smaller on Mars. Almost five times is enough.'
      }
    },
    {
      claim: { de: '„Der Rotor stößt sich vom Boden ab.“', zh: '“旋翼是靠推地面升起来的。”', en: '“The rotor pushes off from the ground.”' },
      fix: {
        de: 'Er stößt sich von der Luft ab. Nahe am Boden trägt sie zwar etwas besser, aber er fliegt auch hoch oben.',
        zh: '它推的是空气。靠近地面时升力会稍大一些，但在高处它同样能飞。',
        en: 'It pushes off from the air. Near the ground the air carries slightly better, but it also flies high up.'
      }
    },
    {
      claim: {
        de: '„Auf dem Mond ist Fliegen am leichtesten, weil alles leicht ist.“',
        zh: '“月球上飞行最容易，因为一切都很轻。”',
        en: '“Flying is easiest on the Moon because everything is light.”'
      },
      fix: {
        de: 'Ohne Luft gibt es gar keinen Auftrieb, egal wie klein das Gewicht ist.',
        zh: '没有空气就根本没有升力，重力再小也没用。',
        en: 'Without air there is no lift at all, however small the weight is.'
      }
    }
  ],
  life: {
    de: '**Rettung im Gebirge:** In 4000 m Höhe ist die Luft etwa ein Drittel dünner. Rettungshubschrauber können dort weniger Menschen auf einmal tragen.\n\n**Heiße Tage:** Warme Luft ist dünner. Hubschrauber und Flugzeuge dürfen dann manchmal weniger laden.\n\n**Ventilator:** Ein großer Deckenventilator bewegt langsam und leise so viel Luft wie ein kleiner, der laut surrt.\n\n**Zum Ausprobieren:** Falte Papierhubschrauber mit 5 cm und mit 10 cm langen Flügeln und gleicher Masse. Miss, welcher langsamer sinkt.',
    zh: '**山区救援：** 在 4000 m 高处，空气约稀薄三分之一。救援直升机在那里一次能载的人更少。\n\n**炎热天气：** 热空气更稀薄。直升机和飞机有时必须减少载重。\n\n**电风扇：** 大吊扇转得慢而安静，送的风和嗡嗡响的小风扇一样多。\n\n**动手试试：** 折两个质量相同的纸直升机，翼长分别为 5 cm 和 10 cm。测一测哪个落得更慢。',
    en: '**Mountain rescue:** at an altitude of 4000 m the air is about a third thinner. Rescue helicopters can carry fewer people at once there.\n\n**Hot days:** warm air is thinner. Helicopters and planes are then sometimes allowed to load less.\n\n**Fan:** a large ceiling fan moves as much air slowly and quietly as a small one that buzzes loudly.\n\n**Try it out:** fold paper helicopters with wings 5 cm and 10 cm long and the same mass. Measure which one sinks more slowly.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Rotoren haben dieselbe Form, einer ist in allen Maßen dreimal so groß. Beide drehen sich gleich schnell (gleiche Drehzahl, gleiche Luft). Wie viel größer ist der Auftrieb des großen?',
        zh: '两副旋翼形状相同，其中一副所有尺寸都是三倍。转速和空气都相同。大旋翼的升力是多少倍？',
        en: 'Two rotors have the same shape, one is three times as large in all dimensions. Both have the same rotation rate in the same air. How many times larger is the lift of the big one?'
      },
      options: [{ de: '9-mal', zh: '9 倍', en: '9 times' }, { de: '27-mal', zh: '27 倍', en: '27 times' }, { de: '81-mal', zh: '81 倍', en: '81 times' }],
      answer: 2,
      explain: { de: 'Vierte Potenz: 3 · 3 · 3 · 3 = 81.', zh: '四次方：3 × 3 × 3 × 3 = 81。', en: 'Fourth power: 3 · 3 · 3 · 3 = 81.' }
    },
    {
      q: {
        de: 'Die Blattspitzen laufen auf einem Kreis mit 0,5 m Radius, 20 Umdrehungen je Sekunde. Wie schnell sind sie ungefähr?',
        zh: '桨尖在半径 0.5 m 的圆上运动，每秒 20 转。速度大约是多少？',
        en: 'The blade tips move on a circle of radius 0.5 m, 20 revolutions per second. About how fast are they?'
      },
      options: [{ de: '63 m/s', zh: '63 m/s', en: '63 m/s' }, { de: '10 m/s', zh: '10 m/s', en: '10 m/s' }, { de: '31 m/s', zh: '31 m/s', en: '31 m/s' }],
      answer: 0,
      explain: {
        de: 'Umfang 2π · 0,5 m ≈ 3,14 m, mal 20 je Sekunde ≈ 63 m/s.',
        zh: '周长 2π × 0.5 m ≈ 3.14 m，乘每秒 20 转 ≈ 63 m/s。',
        en: 'Circumference 2π · 0.5 m ≈ 3.14 m, times 20 per second ≈ 63 m/s.'
      }
    },
    {
      q: {
        de: 'Der Modellhubschrauber soll auf der Erde zusätzlich 1,8 kg tragen, also doppelt so viel wie bisher. Welche Drehzahl braucht er etwa (bisher 500)?',
        zh: '模型直升机在地球上要再多带 1.8 kg，即总重加倍。大约需要多大转速（原来 500）？',
        en: 'On Earth the model helicopter is to carry another 1.8 kg, twice as much as before. Which rotation rate does it need approximately (so far 500)?'
      },
      options: [{ de: '1000', zh: '1000', en: '1000' }, { de: '710', zh: '710', en: '710' }, { de: '2000', zh: '2000', en: '2000' }],
      answer: 1,
      explain: {
        de: 'Doppelter Auftrieb braucht die Wurzel aus 2: 500 · 1,41 ≈ 710.',
        zh: '升力两倍需要 2 的平方根：500 × 1.41 ≈ 710。',
        en: 'Twice the lift needs the square root of 2: 500 · 1.41 ≈ 710.'
      }
    }
  ],
  ledger: [
    { v: 18, calc: () => 1.8 * 10, note: 'N' },
    { v: 6.7, calc: () => 1.8 * 3.7, note: 'N' },
    { v: 2.4, calc: () => 1.8 * 1.35, note: 'N' },
    { v: 2.9, calc: () => 1.8 * 1.6, note: 'N' },
    { v: 2360, calc: () => Math.round(50 * Math.sqrt(22.2)) * 10, note: '1/min' },
    { v: 90, calc: () => Math.round(50 * Math.sqrt(0.135 * 1.2 / 5.4)) * 10, note: '1/min' },
    { v: 9420, calc: () => Math.round(200 * Math.sqrt(22.2)) * 10, note: '1/min' },
    { v: 296, calc: () => 2 * Math.PI * 0.3 * 2000 * Math.sqrt(22.2) / 60, note: 'm/s' },
    { v: 7.7, calc: () => Math.sqrt(60), note: '' },
    { v: 4.7, calc: () => Math.sqrt(22.2), note: '' },
    { v: 22.2, calc: () => 0.37 * 60, note: '' },
    { v: 4.71, calc: () => Math.sqrt(22.2), note: '' },
    { v: 1.74, calc: () => 0.37 * Math.sqrt(22.2), note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' },
    { v: 81, calc: () => 3 ** 4, note: '' },
    { v: 63, calc: () => 2 * Math.PI * 0.5 * 20, note: 'm/s' },
    { v: 710, calc: () => Math.round(50 * Math.SQRT2) * 10, note: '1/min' }
  ]
});
