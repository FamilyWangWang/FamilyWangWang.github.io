/* GM-B05 · Wissen: Speicher, Druckzonen und Ringe */
Lab.deep({
  id: 'GM-B05',
  lead: {
    de: 'Dass immer Wasser kommt, ist kein Zufall. Ein Speicher gleicht Morgen und Nacht aus, Druckzonen halten die Kraft am Hahn in Grenzen, und Ringe sorgen dafür, dass ein kaputtes Rohr kaum jemandem auffällt.',
    zh: '水龙头里总有水，并不是偶然。水池平衡早晨和夜晚的用水，压力分区把龙头处的压强控制在合适范围，环形管网使一根坏管道几乎没人察觉。',
    en: 'That water always comes is no accident. A tank evens out morning and night, pressure zones keep the force at the tap within limits, and rings make sure that hardly anyone notices a broken pipe.'
  },
  seen: {
    de: 'Die Pumpe lieferte 50 m³ in jeder Stunde, zusammen 1200 m³ am Tag.\n\n<table><tr><th>Uhrzeit</th><th>im Speicher</th></tr><tr><td>0 Uhr</td><td>100 m³</td></tr><tr><td>6 Uhr</td><td>305 m³ (am vollsten)</td></tr><tr><td>21 und 22 Uhr</td><td>45 m³ (am leersten)</td></tr><tr><td>24 Uhr</td><td>wieder 100 m³</td></tr></table>\n\nEin Speicher in 120 m Höhe ergab 12, 8 und 4 bar, drei Zonen dagegen 5, 5 und 4 bar. Brach Rohr 2, waren im Ast 4 Häuser trocken, im Ring keines.',
    zh: '水泵每小时送 50 m³，一天共 1200 m³。\n\n<table><tr><th>时刻</th><th>水池存水</th></tr><tr><td>0 点</td><td>100 m³</td></tr><tr><td>6 点</td><td>305 m³（最满）</td></tr><tr><td>21 和 22 点</td><td>45 m³（最空）</td></tr><tr><td>24 点</td><td>又是 100 m³</td></tr></table>\n\n一个 120 m 高的水池产生 12、8、4 bar；分成三个区则是 5、5、4 bar。2 号管破裂时，树枝形管网有 4 栋房子断水，环形管网一栋也没有。',
    en: 'The pump delivered 50 m³ in every hour, together 1200 m³ a day.\n\n<table><tr><th>time</th><th>in the tank</th></tr><tr><td>midnight</td><td>100 m³</td></tr><tr><td>6 o\'clock</td><td>305 m³ (fullest)</td></tr><tr><td>21 and 22 o\'clock</td><td>45 m³ (emptiest)</td></tr><tr><td>24 o\'clock</td><td>100 m³ again</td></tr></table>\n\nOne tank at a height of 120 m gave 12, 8 and 4 bar, three zones 5, 5 and 4 bar instead. If pipe 2 broke, 4 houses were dry in the branch, none in the ring.'
  },
  why: {
    de: '**Woher kommt das Wasser eigentlich?** In Deutschland zum größten Teil aus dem Grundwasser und aus Quellen, der Rest aus Seen, Talsperren und Flüssen. Im Wasserwerk entfernt man Eisen, Sand und Keime. Oft genügt dafür ein Filter aus Sand. Dann drücken Pumpen das Wasser in das Netz und hinauf in den Speicher.\n\n**Warum pumpt man nicht einfach nach Bedarf?** Das geht, braucht aber große Pumpen, die selten ausgelastet sind. Auch der Brunnen liefert lieber gleichmäßig. Der Speicher ist wie ein Sparschwein: Nachts wird eingezahlt, morgens und abends abgehoben. Nebenbei ist er eine **Reserve** für Feuerwehr und Stromausfall.\n\n**Wie findet man den vollsten Zeitpunkt?** Nicht dort, wo am wenigsten verbraucht wird, sondern dort, wo der Verbrauch die Pumpe **überholt**. Solange weniger abfließt als zufließt, steigt der Stand. Gleich viel hinein wie hinaus heißt: Gipfel oder Tal. Diese Überlegung gilt für jede Badewanne und jedes Bankkonto.\n\n**Warum bringen 10 m Höhe 1 bar?** Auf jedem Quadratzentimeter lastet eine Wassersäule. Ist sie 10 m hoch, wiegt sie 1 kg, und das entspricht etwa 1 bar. Wie dick das Rohr ist, spielt für ruhendes Wasser keine Rolle.\n\n**Warum wird der Strahl trotzdem manchmal schwächer?** Sobald Wasser fließt, reibt es an der Rohrwand und verliert Druck. Je schneller es fließt und je enger das Rohr ist, desto mehr. Duschen viele gleichzeitig, kommt oben im Haus weniger an. Unsere Druckwerte gelten nur, wenn niemand Wasser entnimmt. In Hochhäusern helfen eigene Pumpen nach.\n\n**Warum ist zu viel Druck schlecht?** Hähne tropfen, Dichtungen altern schneller, und bei jedem Leck geht mehr verloren. Mancherorts senkt man den Druck deshalb nachts.\n\n**Was macht ein Ring so sicher?** Zwischen Werk und Haus gibt es zwei getrennte Wege. Fällt einer aus, bleibt der andere. In der Stadt sind viele Ringe zu einem Netz verbunden. An jeder Kreuzung sitzen **Schieber**, mit denen man ein Stück abtrennen kann. So repariert man ein Rohr, und nur wenige Häuser sind kurz ohne Wasser.\n\n**Gibt es auch einen Nachteil?** Ja, die zusätzlichen Rohre kosten Geld. Und wo Wasser lange steht, verliert es an Qualität. Deshalb dürfen Rohre und Speicher auch nicht zu groß sein.',
    zh: '**水究竟从哪里来？** 在德国大部分来自地下水和泉水，其余来自湖泊、水库和河流。水厂除去铁、沙和病菌，往往一层沙滤就够了。然后水泵把水压进管网，送上高处的水池。\n\n**为什么不按需要来抽水？** 可以，但需要很大的水泵，平时却很少满负荷。水井也更适合均匀出水。水池就像存钱罐：夜里存，早晚取。它还是消防和停电时的**储备**。\n\n**怎样找到最满的时刻？** 不是用水最少的时刻，而是用水量**超过**水泵供水的那一刻。只要流出少于流入，水位就上升。流入等于流出时，就是最高点或最低点。这个道理适用于每个浴缸和每个银行账户。\n\n**为什么 10 m 高产生 1 bar？** 每平方厘米上都压着一根水柱。10 m 高的水柱重 1 kg，大约相当于 1 bar。对静止的水来说，管子粗细没有影响。\n\n**为什么水流有时还是会变小？** 水一流动，就与管壁摩擦而损失压强。流得越快、管子越细，损失越多。很多人同时洗澡时，楼上的水就小了。我们算出的压强只在没有人用水时成立。高楼里要靠自己的水泵加压。\n\n**压强太大为什么不好？** 龙头滴水，密封圈老化更快，每处泄漏都流失更多。所以有些地方夜里会降低压强。\n\n**环形为什么那么可靠？** 水厂和房子之间有两条独立的路。一条断了，还有另一条。城市里许多环连成一张网，每个交叉点都有**阀门**，可以把一小段隔开。修理一根管道时，只有少数房子短时间停水。\n\n**有没有缺点？** 有，多出来的管道要花钱。而且水停留太久，水质会变差，所以管道和水池也不能太大。',
    en: '**Where does the water actually come from?** In Germany for the most part from groundwater and springs, the rest from lakes, reservoirs and rivers. In the waterworks iron, sand and germs are removed. Often a filter of sand is enough for this. Then pumps press the water into the network and up into the tank.\n\n**Why not simply pump as needed?** This is possible but needs large pumps that are rarely used to capacity. The well too prefers to deliver evenly. The tank is like a piggy bank: at night you pay in, in the morning and evening you take out. Besides, it is a **reserve** for the fire brigade and power cuts.\n\n**How do you find the fullest time?** Not where least is used, but where the demand **overtakes** the pump. As long as less flows out than in, the level rises. As much in as out means: peak or valley. This thought holds for every bathtub and every bank account.\n\n**Why do 10 m of height give 1 bar?** A column of water rests on every square centimetre. If it is 10 m high, it weighs 1 kg, and that corresponds to about 1 bar. How thick the pipe is plays no role for water at rest.\n\n**Why does the jet sometimes get weaker all the same?** As soon as water flows, it rubs against the wall of the pipe and loses pressure. The faster it flows and the narrower the pipe, the more. If many shower at the same time, less arrives at the top of the house. Our pressure values only hold if nobody takes any water. In high-rise buildings their own pumps help.\n\n**Why is too much pressure bad?** Taps drip, seals age faster, and every leak loses more. In some places the pressure is therefore lowered at night.\n\n**What makes a ring so safe?** Between plant and house there are two separate ways. If one fails, the other remains. In a town many rings are connected to a network. At every crossing there are **valves** with which a piece can be cut off. So a pipe is repaired, and only a few houses are briefly without water.\n\n**Is there a drawback too?** Yes, the additional pipes cost money. And where water stands for a long time, it loses quality. That is why pipes and tanks must not be too large either.'
  },
  formula: {
    intro: { de: 'Was sich im Speicher ändert:', zh: '水池存水的变化：', en: 'What changes in the tank:' },
    eq: { de: 'neuer Stand = alter Stand + Zufluss − Abfluss', zh: '新存量 = 旧存量 + 流入 − 流出', en: 'new level = old level + inflow − outflow' },
    read: { de: 'Stunde für Stunde wird dazugezählt und abgezogen.', zh: '一小时一小时地加和减。', en: 'Hour by hour it is added and subtracted.' },
    symbols: [
      [{ de: 'Zufluss', zh: '流入', en: 'inflow' }, { de: 'was die Pumpe liefert', zh: '水泵送来的水', en: 'what the pump delivers' }],
      [{ de: 'Abfluss', zh: '流出', en: 'outflow' }, { de: 'was die Stadt verbraucht', zh: '城市用掉的水', en: 'what the town uses' }]
    ],
    example: { de: '7 bis 8 Uhr: 275 + 50 − 95 = 230 m³.', zh: '7 点到 8 点：275 + 50 − 95 = 230 m³。', en: '7 to 8 o\'clock: 275 + 50 − 95 = 230 m³.' }
  },
  mistakes: [
    {
      claim: { de: '„Der Speicher ist am vollsten, wenn am wenigsten verbraucht wird.“', zh: '“用水最少时水池最满。”', en: '“The tank is fullest when least is used.”' },
      fix: {
        de: 'Dann füllt er sich am schnellsten. Voll ist er erst, wenn der Verbrauch die Pumpe einholt.',
        zh: '那时只是上升得最快。等用水量赶上水泵，才是最满的时候。',
        en: 'Then it fills fastest. It is only full when the demand catches up with the pump.'
      }
    },
    {
      claim: { de: '„Ein dickeres Rohr bringt mehr Druck.“', zh: '“管子越粗，压强越大。”', en: '“A thicker pipe brings more pressure.”' },
      fix: {
        de: 'Bei ruhendem Wasser zählt nur der Höhenunterschied. Das dicke Rohr verliert beim Fließen weniger.',
        zh: '水静止时只看高度差。粗管只是在流动时损失较小。',
        en: 'With water at rest only the difference in height counts. The thick pipe loses less when water flows.'
      }
    },
    {
      claim: { de: '„Wasser aus der Flasche ist immer gesünder.“', zh: '“瓶装水总是更健康。”', en: '“Water from a bottle is always healthier.”' },
      fix: {
        de: 'Trinkwasser wird in Deutschland sehr genau geprüft und kostet weniger als einen Cent je Liter.',
        zh: '德国的自来水检查非常严格，每升不到一欧分。',
        en: 'Drinking water is checked very precisely in Germany and costs less than a cent per litre.'
      }
    }
  ],
  life: {
    de: '**Spülkasten:** Auch er ist ein Speicher. Er füllt sich langsam und gibt in Sekunden alles ab.\n\n**Akku und Stausee:** Das Stromnetz hat dasselbe Problem wie das Wasserwerk und braucht ebenfalls Speicher.\n\n**Umleitung:** Ist eine Straße gesperrt, hilft eine zweite. Eine Sackgasse hat keine.\n\n**Zum Ausprobieren:** Zähle an einem Tag eure Toilettenspülungen (etwa 6 bis 9 Liter), Duschen (rund 10 Liter je Minute) und Waschgänge. Kommst du in die Nähe von 120 Litern je Person?',
    zh: '**马桶水箱：** 它也是水池，慢慢蓄水，几秒钟放光。\n\n**电池和水库：** 电网和水厂有同样的问题，也需要储存。\n\n**绕行：** 一条路封了，还有第二条。死胡同就没有。\n\n**动手试试：** 数一数你家一天冲厕所（每次约 6 到 9 升）、淋浴（每分钟约 10 升）和洗衣的次数。每人接近 120 升吗？',
    en: '**Cistern:** it is a tank too. It fills slowly and gives out everything in seconds.\n\n**Battery and reservoir:** the power grid has the same problem as the waterworks and needs storage as well.\n\n**Detour:** if one road is closed, a second helps. A dead end has none.\n\n**Try it out:** count on one day your toilet flushes (about 6 to 9 litres), showers (about 10 litres per minute) and loads of washing. Do you get close to 120 litres per person?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Speicher hat um 8 Uhr 200 m³. Bis 10 Uhr fließen je Stunde 40 m³ zu und 70 m³ ab. Wie viel ist um 10 Uhr da?',
        zh: '水池 8 点有 200 m³。到 10 点，每小时流入 40 m³、流出 70 m³。10 点有多少？',
        en: 'A tank has 200 m³ at 8 o\'clock. Until 10 o\'clock 40 m³ flow in and 70 m³ out per hour. How much is there at 10 o\'clock?'
      },
      options: [{ de: '170 m³', zh: '170 m³', en: '170 m³' }, { de: '140 m³', zh: '140 m³', en: '140 m³' }, { de: '260 m³', zh: '260 m³', en: '260 m³' }],
      answer: 1,
      explain: { de: 'Je Stunde 30 m³ weniger, in zwei Stunden 60.', zh: '每小时少 30 m³，两小时少 60。', en: '30 m³ less per hour, 60 in two hours.' }
    },
    {
      q: {
        de: 'Ein Hochhaus ist 60 m hoch. Im Erdgeschoss herrschen 7 bar. Wie viel etwa im obersten Stock (ruhendes Wasser, 60 m höher)?',
        zh: '一栋楼高 60 m，底层压强 7 bar。最高层（高 60 m，水静止）约是多少？',
        en: 'A high-rise is 60 m high. On the ground floor there are 7 bar. About how much on the top floor (water at rest, 60 m higher)?'
      },
      options: [{ de: '1 bar', zh: '1 bar', en: '1 bar' }, { de: '7 bar', zh: '7 bar', en: '7 bar' }, { de: '13 bar', zh: '13 bar', en: '13 bar' }],
      answer: 0,
      explain: { de: '60 m kosten 6 bar.', zh: '60 m 减少 6 bar。', en: '60 m cost 6 bar.' }
    },
    {
      q: {
        de: 'In einem Ring mit Werk und fünf Häusern brechen Rohr 2 und Rohr 4 gleichzeitig. Welche Häuser sind trocken? (Rohr 2 führt zu Haus 2, Rohr 4 zu Haus 4.)',
        zh: '环形管网有水厂和五栋房子，2 号和 4 号管同时破裂。哪些房子断水？（2 号管通向 2 号房，4 号管通向 4 号房。）',
        en: 'In a ring with a plant and five houses pipe 2 and pipe 4 break at the same time. Which houses are dry? (Pipe 2 leads to house 2, pipe 4 to house 4.)'
      },
      options: [
        { de: 'alle fünf', zh: '全部五栋', en: 'all five' },
        { de: 'nur Haus 1', zh: '只有 1 号房', en: 'only house 1' },
        { de: 'Haus 2 und 3', zh: '2 号和 3 号房', en: 'houses 2 and 3' }
      ],
      answer: 2,
      explain: { de: 'Haus 1 wird von vorn versorgt, 4 und 5 von hinten.', zh: '1 号房从前面供水，4、5 号房从后面供水。', en: 'House 1 is supplied from the front, 4 and 5 from behind.' }
    }
  ],
  ledger: [
    { v: 1200, calc: () => 24 * 50, note: 'm³' },
    { v: 305, calc: () => 100 + 6 * 50 - (15 + 10 + 10 + 10 + 15 + 35), note: 'm³' },
    { v: 275, calc: () => 305 + 50 - 80, note: 'm³' },
    { v: 230, calc: () => 275 + 50 - 95, note: 'm³' },
    { v: 12, calc: () => 120 / 10, note: 'bar' },
    { v: 8, calc: () => 80 / 10, note: 'bar' },
    { v: 140, calc: () => 200 + 2 * (40 - 70), note: 'm³' },
    { v: 1, calc: () => 7 - 6, note: 'bar' }
  ]
});
