/* TB-B04 · Wissen: Die Tunnelbohrmaschine */
Lab.deep({
  id: 'TB-B04',
  lead: {
    de: 'Sie gräbt, stützt und mauert zugleich. Und wenn alles gut geht, ahnt auf der Straße darüber niemand, dass sie da war.',
    zh: '它一边挖，一边撑，一边砌。如果一切顺利，上面马路上的人根本不知道它来过。',
    en: 'It digs, supports and builds at the same time. And if all goes well, nobody on the road above suspects that it was ever there.'
  },
  seen: {
    de: 'Wie viel Druck die Kammer braucht:\n\n<table><tr><th>Tiefe</th><th>richtiger Druck</th></tr><tr><td>10 m</td><td>1,5 bar</td></tr><tr><td>20 m</td><td>3 bar</td></tr><tr><td>30 m</td><td>4,5 bar</td></tr></table>\n\nMit weniger Druck sackte die Straße ab, mit mehr hob sie sich. Nach jedem Meterstück setzte die Maschine einen Ring aus sieben Teilen und stieß sich dann daran ab.',
    zh: '土仓需要多大压力：\n\n<table><tr><th>深度</th><th>合适的压力</th></tr><tr><td>10 m</td><td>1.5 bar</td></tr><tr><td>20 m</td><td>3 bar</td></tr><tr><td>30 m</td><td>4.5 bar</td></tr></table>\n\n压力小了，路面下沉；大了，路面隆起。每前进一段，机器就用七块管片拼成一环，再顶着它往前推。',
    en: 'How much pressure the chamber needs:\n\n<table><tr><th>depth</th><th>right pressure</th></tr><tr><td>10 m</td><td>1.5 bar</td></tr><tr><td>20 m</td><td>3 bar</td></tr><tr><td>30 m</td><td>4.5 bar</td></tr></table>\n\nWith less pressure the road sank, with more it rose. After every stretch the machine set a ring of seven parts and then pushed off from it.'
  },
  why: {
    de: '**Warum fällt das Loch nicht zu?** Weiche, nasse Erde verhält sich fast wie ein zäher Brei. Ein offenes Loch würde sofort volllaufen. Rundherum schützt deshalb der stählerne **Schild**, vorn der Druck in der Kammer.\n\n**Woher kommt der Druck?** Die abgegrabene Erde bleibt zunächst in der Kammer und wird dort zu Brei geknetet. Hinaus kommt sie nur über eine **Förderschnecke**. Dreht die Schnecke langsam und die Maschine schiebt weiter, staut sich der Brei, und der Druck steigt.\n\n**Warum wächst der nötige Druck mit der Tiefe?** Über dem Tunnel liegt mehr Erde und mehr Grundwasser. Beides drückt mit seinem Gewicht. Hier sind es 1,5 bar je 10 m, etwas mehr als beim Tauchen im Wasser.\n\n**Wie hält der Ring?** Die sieben Teile liegen im Kreis. Je stärker die Erde von allen Seiten drückt, desto fester pressen sie sich aneinander. Der Ring ist ein Gewölbe ohne Anfang und Ende. Der schmale Schlussstein wird wie ein Keil zuletzt hineingeschoben.\n\n**Was geschieht mit dem Spalt?** Der Ring wird im Schild gebaut und ist darum etwas kleiner als das Loch. Fährt der Schild weiter, bliebe außen ein Hohlraum. Er wird sofort mit Mörtel gefüllt.\n\n**Und durch Fels?** Harter Fels steht von selbst. Dort drücken Stahlscheiben so fest gegen die Wand, dass Platten abspringen. Eine Druckkammer braucht man meist nicht.',
    zh: '**洞为什么不塌？** 又软又湿的土几乎像浓粥，敞开的洞马上就会被填满。所以四周用钢制的**盾壳**保护，前面靠土仓里的压力。\n\n**压力从哪里来？** 挖下来的土先留在土仓里，被搅成泥浆，只能通过**螺旋输送机**出去。螺旋转得慢，机器又继续推进，泥浆就堆积起来，压力上升。\n\n**为什么越深需要的压力越大？** 隧道上面的土和地下水更多，都靠自重往下压。这里每 10 m 增加 1.5 bar，比潜水时稍大。\n\n**管环怎样承力？** 七块管片围成一圈。四周的土压得越紧，它们互相挤得越牢。这个环就是一个没头没尾的拱。窄窄的封顶块像楔子一样最后推进去。\n\n**缝隙怎么办？** 管环是在盾壳里面拼的，所以比洞稍小。盾壳往前走，外面就会留下空隙，要立刻用砂浆填满。\n\n**穿过岩石呢？** 坚硬的岩石自己站得住。那里用钢制滚刀使劲压岩壁，让石片崩下来，一般不需要加压的土仓。',
    en: '**Why does the hole not fall in?** Soft, wet earth behaves almost like thick porridge. An open hole would fill up at once. So the steel **shield** protects all round, and at the front the pressure in the chamber.\n\n**Where does the pressure come from?** The earth dug out first stays in the chamber and is kneaded into a paste. It gets out only through a **screw conveyor**. If the screw turns slowly and the machine keeps pushing, the paste piles up and the pressure rises.\n\n**Why does the pressure needed grow with depth?** Above the tunnel lies more earth and more groundwater. Both press with their weight. Here it is 1.5 bar for every 10 m, somewhat more than when diving in water.\n\n**How does the ring hold?** The seven parts lie in a circle. The more strongly the earth presses from all sides, the more tightly they press against each other. The ring is a vault without beginning or end. The narrow keystone is pushed in last like a wedge.\n\n**What happens to the gap?** The ring is built inside the shield and is therefore a little smaller than the hole. When the shield moves on, a hollow would remain outside. It is filled with mortar at once.\n\n**And through rock?** Hard rock stands by itself. There steel discs press against the wall so hard that slabs chip off. A pressure chamber is usually not needed.'
  },
  formula: {
    intro: { de: 'Wie stark die Erde auf die ganze Vorderseite drückt:', zh: '土对整个开挖面的压力有多大：', en: 'How strongly the earth presses on the whole front:' },
    eq: { de: 'Kraft = Druck · Fläche', zh: '力 = 压强 · 面积', en: 'force = pressure · area' },
    read: {
      de: 'Schon ein kleiner Druck ergibt auf einer großen Fläche eine riesige Kraft.',
      zh: '面积很大时，不大的压强也会产生巨大的力。',
      en: 'On a large area even a small pressure makes a huge force.'
    },
    symbols: [
      [
        { de: 'Druck', zh: '压强', en: 'pressure' },
        { de: '1 bar sind 100 kN auf jeden Quadratmeter', zh: '1 bar 就是每平方米 100 kN', en: '1 bar is 100 kN on every square metre' }
      ]
    ],
    example: {
      de: 'Das Schneidrad hat 10 m Durchmesser, die Erde drückt mit 3 bar.\n\n1. Fläche: 3,14 · 5 · 5 = 78,5 m²\n\n2. Druck: 3 bar = 300 kN pro m²\n\n3. Kraft: 300 · 78,5 = 23 550 kN\n\nSo viel wiegen rund 2400 Tonnen, etwa 1600 Autos. Dagegen müssen sich die Pressen stemmen, dazu kommt die Reibung am Schild.',
      zh: '刀盘直径 10 m，土压 3 bar。\n\n1. 面积：3.14 · 5 · 5 = 78.5 m²\n\n2. 压强：3 bar = 每平方米 300 kN\n\n3. 力：300 · 78.5 = 23 550 kN\n\n相当于约 2400 吨的重量，大约 1600 辆汽车。千斤顶要顶住这么大的力，还要加上盾壳的摩擦。',
      en: 'The cutting wheel has a diameter of 10 m, the earth presses with 3 bar.\n\n1. Area: 3.14 · 5 · 5 = 78.5 m²\n\n2. Pressure: 3 bar = 300 kN per m²\n\n3. Force: 300 · 78.5 = 23,550 kN\n\nAbout 2400 tonnes weigh as much, some 1600 cars. The jacks have to brace against this, and the friction at the shield is added.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Die Maschine bohrt wie ein Bohrer ein Loch, die Wand kommt später.“',
        zh: '“机器像钻头一样先钻洞，墙以后再做。”',
        en: '"The machine drills a hole like a drill, the wall comes later."'
      },
      fix: {
        de: 'Der Ring wird sofort hinter dem Schneidrad gebaut. Sonst könnte sie nicht weiterfahren.',
        zh: '管环在刀盘后面立刻拼好，否则机器无法前进。',
        en: 'The ring is built at once behind the cutting wheel. Otherwise it could not move on.'
      }
    },
    {
      claim: { de: '„Je mehr Druck in der Kammer, desto sicherer.“', zh: '“土仓压力越大越安全。”', en: '"The more pressure in the chamber, the safer."' },
      fix: {
        de: 'Zu viel Druck hebt die Straße oder presst Brei bis an die Oberfläche.',
        zh: '压力太大会顶起路面，甚至把泥浆挤到地面。',
        en: 'Too much pressure lifts the road or presses paste up to the surface.'
      }
    },
    {
      claim: { de: '„Das Schneidrad rast wie eine Säge.“', zh: '“刀盘像锯子一样飞转。”', en: '"The cutting wheel races like a saw."' },
      fix: { de: 'Es dreht sich nur etwa ein- bis dreimal in der Minute.', zh: '它每分钟只转一到三圈左右。', en: 'It turns only about one to three times a minute.' }
    }
  ],
  life: {
    de: '**U-Bahn.** Schau in einer Röhre auf die Wand: Oft sieht man die Fugen zwischen den Betonteilen und die Löcher für die Schrauben.\n\n**Sandkasten.** Grabe einen Tunnel in trockenen, in feuchten und in sehr nassen Sand. Nur einer hält.\n\n**Vorbild Muschel.** Der Schiffsbohrwurm frisst sich durch Holz und kleidet den Gang hinter sich mit Kalk aus. Ihm schaute der Ingenieur Marc Brunel den ersten Schild für einen Tunnel unter der Themse ab.\n\n**Tradition.** Viele Maschinen bekommen einen Frauennamen, bevor sie starten.',
    zh: '**地铁。** 在圆形隧道里看看墙壁，常常能看到混凝土管片之间的接缝和螺栓孔。\n\n**沙坑。** 在干沙、湿沙和很湿的沙里各挖一条隧道，只有一条撑得住。\n\n**向贝类学习。** 船蛆一边啃木头，一边在身后的通道上涂一层石灰。工程师马克·布鲁内尔由此得到启发，造出第一台盾构，用来修泰晤士河下的隧道。\n\n**传统。** 许多盾构机开工前会得到一个女性的名字。',
    en: '**Underground railway.** Look at the wall of a tube: often you can see the joints between the concrete segments and the holes for the bolts.\n\n**Sandpit.** Dig a tunnel in dry, in moist and in very wet sand. Only one holds.\n\n**Model from nature.** The shipworm, a kind of clam, eats its way through wood and lines the passage behind it with lime. From it the engineer Marc Brunel took the idea of the first shield, for a tunnel under the Thames.\n\n**Tradition.** Many machines are given a woman\'s name before they start.'
  },
  quiz: [
    {
      q: {
        de: 'Im selben Boden liegt der Tunnel nun 16 m tief. Der Druck wächst um 1,5 bar je 10 m. Welcher Druck passt?',
        zh: '同样的土质，隧道深 16 m。每 10 m 压力增加 1.5 bar。需要多大压力？',
        en: 'In the same ground the tunnel now lies 16 m deep. The pressure grows by 1.5 bar for every 10 m. Which pressure is right?'
      },
      options: [{ de: '1,6 bar', zh: '1.6 bar', en: '1.6 bar' }, { de: '2,4 bar', zh: '2.4 bar', en: '2.4 bar' }, { de: '4,5 bar', zh: '4.5 bar', en: '4.5 bar' }],
      answer: 1,
      explain: { de: '16 · 0,15 = 2,4', zh: '16 · 0.15 = 2.4', en: '16 · 0.15 = 2.4' }
    },
    {
      q: {
        de: 'Die Förderschnecke dreht plötzlich viel schneller, die Maschine schiebt gleich weiter. Was droht?',
        zh: '螺旋输送机突然转得很快，机器推进速度不变。会有什么危险？',
        en: 'The screw conveyor suddenly turns much faster, the machine keeps pushing as before. What is the danger?'
      },
      options: [
        { de: 'Der Druck sinkt, die Straße kann absacken.', zh: '压力下降，路面可能下沉。', en: 'The pressure falls, the road can sink.' },
        { de: 'Der Druck steigt, die Straße hebt sich.', zh: '压力上升，路面隆起。', en: 'The pressure rises, the road lifts.' },
        { de: 'Der Betonring zerbricht.', zh: '混凝土环会碎。', en: 'The concrete ring breaks.' }
      ],
      answer: 0,
      explain: { de: 'Es verlässt mehr Erde die Kammer, als nachkommt.', zh: '离开土仓的土比进来的多。', en: 'More earth leaves the chamber than comes in.' }
    },
    {
      q: {
        de: 'Eine Maschine baut Ringe von 2 m und schafft 6 Ringe am Tag. Wie lange braucht sie für 1200 m?',
        zh: '一台机器拼 2 m 长的管环，每天 6 环。1200 m 需要多久？',
        en: 'A machine builds rings of 2 m and manages 6 rings a day. How long does it need for 1200 m?'
      },
      options: [{ de: '200 Tage', zh: '200 天', en: '200 days' }, { de: '600 Tage', zh: '600 天', en: '600 days' }, { de: '100 Tage', zh: '100 天', en: '100 days' }],
      answer: 2,
      explain: { de: '12 m am Tag, 1200 : 12 = 100', zh: '每天 12 m，1200 : 12 = 100', en: '12 m a day, 1200 : 12 = 100' }
    }
  ],
  ledger: [
    { v: 78.5, calc: () => 3.14 * 25, note: '' },
    { v: 23550, calc: () => 300 * 78.5, note: '' },
    { v: 2.4, calc: () => 16 * 0.15, note: '' },
    { v: 100, calc: () => 1200 / 12, note: '' },
    { v: 2400, calc: () => Math.round(23550 / 9.81 / 100) * 100, note: '' }
  ]
});
