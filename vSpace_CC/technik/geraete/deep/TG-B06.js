/* TG-B06 · Wissen: Licht, das nicht ankommen soll */
Lab.deep({
  id: 'TG-B06',
  lead: {
    de: 'Der optische Rauchmelder wartet auf Licht, das eigentlich nie bei ihm ankommen dürfte. Erst Rauchteilchen lenken es um. Wo der Melder hängt, entscheidet darüber, ob er rechtzeitig weckt.',
    zh: '光学烟雾报警器在等待本不该到达的光。只有烟粒才会把光偏转过来。报警器装在哪里，决定它能不能及时把人叫醒。',
    en: 'The optical smoke alarm waits for light that should never actually reach it. Only smoke particles redirect it. Where the alarm hangs decides whether it wakes people in time.'
  },
  seen: {
    de: 'In der Modellkammer stieg das Licht am Empfänger um 8 % je Rauchstufe. Ab 40 % gab es Alarm, also ab Stufe 5.\n\n<table><tr><th>in der Kammer</th><th>Licht</th><th>Alarm</th></tr><tr><td>saubere Luft</td><td>0 %</td><td>nein</td></tr><tr><td>Rauch</td><td>64 %</td><td>ja</td></tr><tr><td>Duschnebel</td><td>72 %</td><td>ja, falsch</td></tr><tr><td>Kohlenmonoxid</td><td>0 %</td><td>nein!</td></tr></table>\n\nNach einem Brandbeginn dauerte es bis zum Alarm an der 2,5 m hohen Decke 10 s, in 2,0 m Höhe 35 s, in 1,5 m 60 s und in 1,0 m 85 s.',
    zh: '模型暗室中，烟每增加一级，接收器的光增加 8%。到 40%，也就是第 5 级时报警。\n\n<table><tr><th>暗室里</th><th>光</th><th>报警</th></tr><tr><td>干净空气</td><td>0%</td><td>否</td></tr><tr><td>烟</td><td>64%</td><td>是</td></tr><tr><td>淋浴水雾</td><td>72%</td><td>是，误报</td></tr><tr><td>一氧化碳</td><td>0%</td><td>不响！</td></tr></table>\n\n起火后到报警的时间：2.5 m 高的天花板 10 秒，2.0 m 处 35 秒，1.5 m 处 60 秒，1.0 m 处 85 秒。',
    en: 'In the model chamber the light at the sensor rose by 8% per smoke level. From 40% on, so from level 5, there was an alarm.\n\n<table><tr><th>in the chamber</th><th>light</th><th>alarm</th></tr><tr><td>clean air</td><td>0%</td><td>no</td></tr><tr><td>smoke</td><td>64%</td><td>yes</td></tr><tr><td>shower mist</td><td>72%</td><td>yes, false</td></tr><tr><td>carbon monoxide</td><td>0%</td><td>no!</td></tr></table>\n\nAfter a fire had started, it took 10 s until the alarm at the ceiling, 2.5 m high, 35 s at a height of 2.0 m, 60 s at 1.5 m and 85 s at 1.0 m.'
  },
  why: {
    de: '**Warum misst man nicht einfach, ob das Licht schwächer wird?** Das ginge auch. Ein wenig Rauch macht einen Strahl aber nur kaum merklich dunkler. Der Melder müsste etwa 99 von 100 unterscheiden, und schon Staub oder eine alternde Leuchtdiode würden ihn täuschen. Im Dunkeln etwas Licht zu bemerken, ist viel leichter als im Hellen ein bisschen weniger. Auch du siehst nachts eine Kerze von Weitem, am Tag nicht.\n\n**Was ist Streuung?** Trifft Licht auf ein winziges Teilchen, geht es danach nicht geradeaus weiter, sondern in viele Richtungen. Deshalb siehst du einen Sonnenstrahl im Zimmer nur, wenn Staub darin tanzt. Der Strahl selbst ist unsichtbar, solange er an deinem Auge vorbeigeht.\n\n**Warum sehen die Lamellen so merkwürdig aus?** Rauch muss hinein, Tageslicht nicht. Die schwarzen Lamellen am Rand sind geknickt. Luft strömt um die Ecke, Licht läuft geradeaus und bleibt am schwarzen Kunststoff hängen.\n\n**Warum stört Wasserdampf?** Genau genommen ist Dampf ein unsichtbares Gas. Was du über der Dusche siehst, sind feine Tröpfchen. Die streuen Licht so gut wie Rauch. Auch Staub oder ein kleines Insekt in der Kammer können einen Fehlalarm auslösen. Darum soll man Melder ab und zu außen absaugen.\n\n**Warum merkt er Kohlenmonoxid nicht?** Ein Gasmolekül ist mehr als tausendmal kleiner als eine Lichtwelle. Es lenkt praktisch kein Licht ab. CO-Melder arbeiten ganz anders: In ihnen reagiert das Gas chemisch, dabei fließt ein kleiner Strom. Wer eine Gastherme oder einen Kamin hat, braucht so ein zweites Gerät.\n\n**Warum ist Rauch gefährlicher als die Flammen?** Die meisten Opfer verbrennen nicht, sondern vergiften sich am Rauch. Er enthält Kohlenmonoxid, das im Blut den Platz des Sauerstoffs besetzt. Im Schlaf wacht man davon nicht auf. Der Ton des Melders ersetzt den Geruchssinn, der nachts kaum arbeitet.\n\n**Warum an die Decke, und warum in die Mitte?** Heiße Gase sind leichter als die Luft ringsum und steigen auf. An der Decke laufen sie zu den Seiten und stauen sich. In der Ecke zwischen Wand und Decke kann ein Rest sauberer Luft hängen bleiben. Deshalb hält man einen halben Meter Abstand zur Wand.\n\n**Was heißt das beim Hinausgehen?** Unten ist die Luft am längsten sauber. In der Modellrechnung liegt die Grenze nach 60 Sekunden schon bei 1,5 m, also in Gesichtshöhe. Darum bewegt man sich bei Rauch gebückt oder auf allen Vieren. Eine geschlossene Tür hält den Rauch noch eine Weile zurück.',
    zh: '**为什么不直接测光有没有变弱？** 这样也行。但一点点烟只会让光束暗得几乎察觉不到。报警器得分辨出 100 份里的 99 份，而灰尘或老化的发光二极管就会骗过它。在黑暗里发现一点光，比在亮处发现光少了一点容易得多。你在夜里能从很远看到一支蜡烛，白天却看不到。\n\n**什么是散射？** 光碰到微小颗粒后，不再直走，而是射向许多方向。所以只有灰尘在阳光里飞舞时，你才看得见屋里的光束。光束从你眼睛旁边经过时，本身是看不见的。\n\n**那些叶片为什么形状这么怪？** 烟要能进来，日光却不能。边缘的黑色叶片是折弯的。空气会拐弯流过去，光只走直线，就被黑色塑料挡住了。\n\n**水蒸气为什么会干扰？** 严格地说，水蒸气是看不见的气体。你在淋浴时看到的是细小的水滴，它们和烟一样能散射光。暗室里的灰尘或小虫也会引起误报。所以要不时用吸尘器从外面清理报警器。\n\n**它为什么察觉不到一氧化碳？** 气体分子比光的波长小一千倍以上，几乎不偏转光。一氧化碳报警器完全是另一种原理：气体在里面发生化学反应，产生微小的电流。家里有燃气热水炉或壁炉，就需要这样的第二个设备。\n\n**烟为什么比火焰更危险？** 大多数遇难者不是被烧死，而是被烟毒死的。烟里有一氧化碳，它会占据血液中氧气的位置。睡着时人不会因此醒来。报警声代替了嗅觉，而嗅觉在夜里几乎不工作。\n\n**为什么装在天花板上，而且在中央？** 热气体比周围空气轻，会上升，到天花板后向四周散开并积聚。墙与天花板的夹角处可能留有一小团干净空气。所以要离墙半米。\n\n**这对逃离意味着什么？** 下面的空气保持干净的时间最长。在模型中，60 秒后烟层的边界已降到 1.5 m，正是脸的高度。所以有烟时要弯腰或爬行。关上的门还能把烟挡住一会儿。',
    en: '**Why not simply measure whether the light gets weaker?** That would work too. But a little smoke makes a beam only barely darker. The alarm would have to tell about 99 from 100, and even dust or an ageing LED would fool it. Noticing some light in the dark is much easier than noticing a little less in bright light. You too see a candle from afar at night but not by day.\n\n**What is scattering?** When light hits a tiny particle, it does not go straight on afterwards but in many directions. That is why you see a sunbeam in a room only if dust is dancing in it. The beam itself is invisible as long as it passes by your eye.\n\n**Why do the fins look so odd?** Smoke must get in, daylight must not. The black fins at the edge are bent. Air flows round the corner, light travels straight and gets stuck at the black plastic.\n\n**Why does steam disturb?** Strictly speaking, steam is an invisible gas. What you see above the shower are fine droplets. They scatter light as well as smoke does. Dust or a small insect in the chamber can also set off a false alarm. That is why alarms should be vacuumed from outside now and then.\n\n**Why does it not notice carbon monoxide?** A gas molecule is more than a thousand times smaller than a light wave. It deflects practically no light. CO alarms work quite differently: in them the gas reacts chemically, and a small current flows. Anyone with a gas boiler or a fireplace needs such a second device.\n\n**Why is smoke more dangerous than the flames?** Most victims do not burn but are poisoned by the smoke. It contains carbon monoxide, which takes the place of oxygen in the blood. This does not wake you when you are asleep. The sound of the alarm replaces the sense of smell, which hardly works at night.\n\n**Why on the ceiling, and why in the middle?** Hot gases are lighter than the air around them and rise. At the ceiling they run to the sides and build up. In the corner between wall and ceiling a remainder of clean air can stay. So you keep half a metre away from the wall.\n\n**What does this mean for getting out?** The air stays clean longest at the bottom. In the model calculation the boundary is already at 1.5 m after 60 seconds, so at the height of your face. That is why you move bent over or on all fours in smoke. A closed door holds back the smoke for a while longer.'
  },
  formula: {
    intro: { de: 'Zeit bis zum Alarm im Modellraum mit 2,5 m Höhe:', zh: '高 2.5 m 的模型房间里，到报警的时间：', en: 'Time until the alarm in the model room, 2.5 m high:' },
    eq: 't = 10 s + (2,5 m − h) : 0,02 m/s',
    read: {
      de: 'Zehn Sekunden bis zur Decke, dann wächst die Schicht 2 cm je Sekunde nach unten.',
      zh: '十秒到达天花板，然后烟层每秒向下增厚 2 cm。',
      en: 'Ten seconds to the ceiling, then the layer grows downwards by 2 cm per second.'
    },
    symbols: [['t', { de: 'Zeit in s', zh: '时间，单位 s', en: 'time in s' }], ['h', { de: 'Höhe des Melders in m', zh: '报警器高度，单位 m', en: 'height of the alarm in m' }]],
    example: { de: 'h = 2,0 m: 10 s + 0,5 m : 0,02 m/s = 35 s.', zh: 'h = 2.0 m：10 s + 0.5 m ÷ 0.02 m/s = 35 s。', en: 'h = 2.0 m: 10 s + 0.5 m : 0.02 m/s = 35 s.' }
  },
  mistakes: [
    {
      claim: { de: '„Der Melder misst die Hitze.“', zh: '“报警器测的是热。”', en: '“The alarm measures heat.”' },
      fix: {
        de: 'Der optische Melder reagiert nur auf Teilchen in der Luft. Es gibt auch Hitzemelder, zum Beispiel für Küchen.',
        zh: '光学报警器只对空气中的颗粒有反应。另外也有感温报警器，比如用在厨房。',
        en: 'The optical alarm reacts only to particles in the air. There are also heat alarms, for example for kitchens.'
      }
    },
    {
      claim: { de: '„Ein Rauchmelder schützt auch vor Kohlenmonoxid.“', zh: '“烟雾报警器也能防一氧化碳。”', en: '“A smoke alarm also protects against carbon monoxide.”' },
      fix: { de: 'Nein. Dafür braucht es einen CO-Melder.', zh: '不能，需要专门的一氧化碳报警器。', en: 'No. For that you need a CO alarm.' }
    },
    {
      claim: {
        de: '„Die Testtaste prüft nur den Lautsprecher, also teste ich mit einer Kerze.“',
        zh: '“测试键只检查喇叭，所以我用蜡烛试。”',
        en: '“The test button only checks the speaker, so I test with a candle.”'
      },
      fix: {
        de: 'Bitte nicht, Feuer unter dem Melder ist gefährlich und verrußt ihn. Die Taste prüft bei den meisten Geräten auch die Elektronik.',
        zh: '千万不要，在报警器下点火很危险，还会熏黑它。大多数设备的测试键也会检查电路。',
        en: 'Please do not, fire below the alarm is dangerous and covers it in soot. In most devices the button also checks the electronics.'
      }
    }
  ],
  life: {
    de: '**Autoscheinwerfer im Nebel:** Fernlicht blendet dort dich selbst, weil die Tröpfchen es zurückstreuen. Nebelscheinwerfer sitzen deshalb tief und leuchten flach.\n\n**Blauer Himmel:** Auch Luft streut ein wenig Licht, blaues stärker als rotes. Auf vielen Kilometern macht das etwas aus.\n\n**Feinstaubmessung:** Geräte in Städten zählen Teilchen mit demselben Trick.\n\n**Zum Ausprobieren:** Leuchte mit einer Taschenlampe im dunklen Zimmer durch ein Glas Wasser. Gib einen Tropfen Milch dazu und schaue von der Seite. Jetzt wird der Strahl sichtbar.',
    zh: '**雾中的车灯：** 远光灯在雾里反而晃自己的眼，因为小水滴把光散射回来。所以雾灯装得低，光照得平。\n\n**蓝天：** 空气也会散射一点光，蓝光比红光强。走过许多公里，效果就明显了。\n\n**细颗粒物测量：** 城市里的仪器用同样的办法数颗粒。\n\n**动手试试：** 在暗房间里用手电筒照一杯水。加一滴牛奶，从侧面看，光束就现出来了。',
    en: '**Headlights in fog:** full beam dazzles you yourself there because the droplets scatter it back. So fog lights sit low and shine flat.\n\n**Blue sky:** air also scatters a little light, blue more than red. Over many kilometres this adds up.\n\n**Measuring fine dust:** devices in cities count particles with the same trick.\n\n**Try it out:** in a dark room shine a torch through a glass of water. Add a drop of milk and look from the side. Now the beam becomes visible.'
  },
  quiz: [
    {
      q: {
        de: 'Ein anderes Modell: Jede Rauchstufe bringt 6 % Licht, Alarm gibt es ab 30 %. Welche Stufe löst als erste Alarm aus?',
        zh: '另一个模型：每级烟带来 6% 的光，30% 起报警。最先触发警报的是第几级？',
        en: 'Another model: every smoke level brings 6% of light, the alarm sounds from 30% on. Which level sets off the alarm first?'
      },
      options: [{ de: 'Stufe 4', zh: '第 4 级', en: 'level 4' }, { de: 'Stufe 5', zh: '第 5 级', en: 'level 5' }, { de: 'Stufe 6', zh: '第 6 级', en: 'level 6' }],
      answer: 1,
      explain: { de: '5 · 6 % = 30 %.', zh: '5 × 6% = 30%。', en: '5 · 6% = 30%.' }
    },
    {
      q: {
        de: 'Ein Lichtstrahl geht im dunklen, völlig staubfreien Raum quer vor dir vorbei. Was siehst du?',
        zh: '在黑暗、完全无尘的房间里，一束光从你面前横着经过。你看到什么？',
        en: 'In a dark, completely dust-free room a beam of light passes across in front of you. What do you see?'
      },
      options: [
        { de: 'einen hellen Strahl', zh: '一道明亮的光束', en: 'a bright beam' },
        { de: 'einen schwarzen Strahl', zh: '一道黑色的光束', en: 'a black beam' },
        { de: 'den Strahl praktisch nicht', zh: '几乎看不见光束', en: 'practically nothing of the beam' }
      ],
      answer: 2,
      explain: {
        de: 'Ohne Streuung gelangt kein Licht aus dem Strahl in dein Auge.',
        zh: '没有散射，光束中的光就进不了你的眼睛。',
        en: 'Without scattering no light from the beam gets into your eye.'
      }
    },
    {
      q: {
        de: 'Im Flur ist Rauch, die Schicht reicht bis 1,2 m über den Boden. Wie kommst du am besten zum Ausgang, der nah und frei ist?',
        zh: '走廊里有烟，烟层下沿离地 1.2 m。出口很近且畅通，怎样过去最好？',
        en: 'There is smoke in the hall, the layer reaches down to 1.2 m above the floor. How do you best get to the exit, which is near and clear?'
      },
      options: [
        { de: 'tief gebückt oder kriechend', zh: '低低弯腰或爬行', en: 'bent low or crawling' },
        { de: 'aufrecht und schnell', zh: '直立快跑', en: 'upright and fast' },
        { de: 'auf einem Stuhl wartend', zh: '站在椅子上等', en: 'waiting on a chair' }
      ],
      answer: 0,
      explain: { de: 'Unter 1,2 m ist die Luft noch sauber.', zh: '1.2 m 以下的空气还是干净的。', en: 'Below 1.2 m the air is still clean.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 40 / 8, note: '' },
    { v: 64, calc: () => 8 * 8, note: '%' },
    { v: 35, calc: () => 10 + 0.5 / 0.02, note: 's' },
    { v: 60, calc: () => 10 + 1 / 0.02, note: 's' },
    { v: 85, calc: () => 10 + 1.5 / 0.02, note: 's' },
    { v: 30, calc: () => 5 * 6, note: '%' }
  ]
});
