/* TG-B03 · Wissen: Der Spülkasten */
Lab.deep({
  id: 'TG-B03',
  lead: {
    de: 'Ein Schwimmer, ein Hebel, ein Ventil: Mehr braucht es nicht für eine Maschine, die misst, vergleicht und handelt. Der Spülkasten ist der einfachste Regler im Haus.',
    zh: '一个浮球、一根杠杆、一个阀门：只要这些，就能做成一台会测量、会比较、会行动的机器。马桶水箱是家里最简单的调节器。',
    en: 'A float, a lever, a valve: no more is needed for a machine that measures, compares and acts. The cistern is the simplest controller in the house.'
  },
  seen: {
    de: 'Wasser im Kasten, Schwimmer auf 6 L:\n\n<table><tr><th>Zeit</th><th>Dichtung gut</th><th>Dichtung undicht</th></tr><tr><td>20 s</td><td>2,0 L</td><td>1,6 L</td></tr><tr><td>40 s</td><td>4,0 L</td><td>3,2 L</td></tr><tr><td>60 s</td><td>5,6 L</td><td>4,8 L</td></tr><tr><td>120 s</td><td>6,0 L</td><td>5,8 L</td></tr></table>\n\nDie erste Hälfte der Zeit war das Ventil ganz offen, dann ging es nach und nach zu. Mit undichter Dichtung schloss es nie ganz. Im Abflussrohr mit Bogen blieb Wasser stehen, und der Geruch blieb draußen.',
    zh: '水箱里的水，浮球设在 6 L：\n\n<table><tr><th>时间</th><th>密封良好</th><th>密封漏水</th></tr><tr><td>20 s</td><td>2.0 L</td><td>1.6 L</td></tr><tr><td>40 s</td><td>4.0 L</td><td>3.2 L</td></tr><tr><td>60 s</td><td>5.6 L</td><td>4.8 L</td></tr><tr><td>120 s</td><td>6.0 L</td><td>5.8 L</td></tr></table>\n\n前一半时间阀门全开，然后逐渐关上。漏水时它永远关不严。带弯头的排水管里留着水，臭气进不来。',
    en: 'Water in the cistern, float at 6 L:\n\n<table><tr><th>time</th><th>good seal</th><th>leaking seal</th></tr><tr><td>20 s</td><td>2.0 L</td><td>1.6 L</td></tr><tr><td>40 s</td><td>4.0 L</td><td>3.2 L</td></tr><tr><td>60 s</td><td>5.6 L</td><td>4.8 L</td></tr><tr><td>120 s</td><td>6.0 L</td><td>5.8 L</td></tr></table>\n\nFor the first half of the time the valve was fully open, then it closed little by little. With a leaking seal it never closed completely. In the drain pipe with a bend water stayed behind, and the smell stayed outside.'
  },
  why: {
    de: '**Warum steigt der Schwimmer?** Er ist hohl und viel leichter als das Wasser, das er verdrängt. Deshalb trägt ihn das Wasser und nimmt ihn mit nach oben. Der Auftrieb genügt, um über den langen Hebel ein Ventil gegen den Wasserdruck der Leitung zuzudrücken.\n\n**Was macht daraus einen Regler?** Vier Dinge greifen ineinander: Es gibt einen **Sollwert** (die eingestellte Höhe), eine **Messung** (der Schwimmer), einen **Eingriff** (das Ventil) und eine Wirkung, die zurückkommt (mehr Wasser hebt den Schwimmer). Weil steigendes Wasser den eigenen Zufluss bremst, heißt das **negative Rückkopplung**. So bleibt der Wasserstand von selbst richtig.\n\n**Warum schließt das Ventil langsam?** Der Hebel dreht sich mit dem Wasser. Kurz vor dem Ziel ist das Ventil schon halb zu, deshalb schießt der Kasten nicht über das Ziel hinaus. In der Leitung gibt es auch keinen Schlag.\n\n**Warum bleibt bei einem Leck eine Lücke?** Das Ventil muss etwas offen sein, damit nachläuft, was verloren geht. Etwas offen ist es aber nur, wenn das Wasser etwas zu niedrig steht. Je größer das Leck, desto größer die Lücke.\n\n**Wie wird gespült?** Ein Knopf hebt unten die Dichtung an. In wenigen Sekunden stürzt das ganze Wasser hinaus. Aus der dünnen Leitung allein käme es viel zu langsam. Der Kasten **sammelt** also eine Minute lang für einen kurzen Schwall.\n\n**Was tut der Bogen?** Er heißt **Geruchsverschluss** oder Siphon. Das Wasser läuft nur ab, bis es im Bogen auf Höhe der Überlaufkante steht. Der Rest bleibt und sperrt die Gase ab.',
    zh: '**浮球为什么上升？** 它是空心的，比排开的水轻得多，所以水托着它往上走。这个浮力通过长长的杠杆，足以顶住水管的压力，把阀门压上。\n\n**为什么说它是调节器？** 四样东西环环相扣：**设定值**（设好的高度）、**测量**（浮球）、**动作**（阀门），以及会返回来的效果（水多了，浮球就升高）。水位上升会减少自己的进水，这叫**负反馈**。水位就这样自动保持正确。\n\n**阀门为什么慢慢关？** 杠杆随着水面转动。快到目标时，阀门已经关了一半，所以水箱不会冲过头，水管里也不会“砰”地一震。\n\n**漏水时为什么会差一点？** 阀门必须开一点，才能补上漏掉的水。而只有水位略低时，阀门才会开一点。漏得越多，差得越多。\n\n**怎么冲水？** 按钮把底部的密封圈提起，几秒钟内所有的水一涌而下。只靠细水管，水来得太慢。所以水箱是用一分钟**攒**水，换来短短的一冲。\n\n**弯头有什么用？** 它叫**存水弯**。水只会流到弯头溢流口的高度为止，剩下的留在里面，把臭气挡住。',
    en: '**Why does the float rise?** It is hollow and much lighter than the water it displaces. So the water carries it and takes it upwards. The buoyancy is enough to press a valve shut against the water pressure of the pipe by means of the long lever.\n\n**What makes this a controller?** Four things interlock: there is a **set point** (the height chosen), a **measurement** (the float), an **action** (the valve) and an effect that comes back (more water lifts the float). Because rising water slows its own inflow, this is called **negative feedback**. In this way the water level stays right by itself.\n\n**Why does the valve close slowly?** The lever turns with the water. Shortly before the goal the valve is already half closed, so the cistern does not overshoot. There is no bang in the pipe either.\n\n**Why does a gap remain with a leak?** The valve has to be a little open so that what is lost runs in again. But it is a little open only if the water stands a little too low. The larger the leak, the larger the gap.\n\n**How is it flushed?** A button lifts the seal at the bottom. Within a few seconds all the water rushes out. From the thin pipe alone it would come much too slowly. So the cistern **collects** for a minute for one short gush.\n\n**What does the bend do?** It is called a **trap** or U-bend. The water runs off only until it stands at the height of the overflow edge in the bend. The rest stays and shuts off the gases.'
  },
  formula: {
    intro: { de: 'Was kostet ein kleines Leck?', zh: '一个小漏洞要花多少钱？', en: 'What does a small leak cost?' },
    eq: { de: 'Wassermenge = Leck pro Sekunde · Zeit', zh: '水量 = 每秒漏水量 · 时间', en: 'amount of water = leak per second · time' },
    read: { de: 'Auch wenig wird viel, wenn es Tag und Nacht läuft.', zh: '再少的水，日夜不停地流，也会变得很多。', en: 'Even a little becomes a lot if it runs day and night.' },
    symbols: [
      [
        { de: 'Leck', zh: '漏水', en: 'leak' },
        { de: 'hier 0,02 Liter pro Sekunde, ein dünner Faden', zh: '这里每秒 0.02 升，细细一缕', en: 'here 0.02 litres per second, a thin thread' }
      ]
    ],
    example: {
      de: '1. In einer Stunde: 0,02 · 3600 = 72 Liter\n\n2. An einem Tag: 72 · 24 = 1728 Liter\n\n3. In einem Monat mit 30 Tagen: 1728 · 30 = 51 840 Liter, also rund 52 Kubikmeter\n\n4. Kostet ein Kubikmeter Wasser mit Abwasser 5 €, sind das 52 · 5 = 260 € im Monat, für nichts',
      zh: '1. 一小时：0.02 · 3600 = 72 升\n\n2. 一天：72 · 24 = 1728 升\n\n3. 一个月 30 天：1728 · 30 = 51 840 升，约 52 立方米\n\n4. 如果一立方米水连同污水费是 5 €，每月就是 52 · 5 = 260 €，全白花了',
      en: '1. In an hour: 0.02 · 3600 = 72 litres\n\n2. In a day: 72 · 24 = 1728 litres\n\n3. In a month of 30 days: 1728 · 30 = 51,840 litres, about 52 cubic metres\n\n4. If a cubic metre of water including waste water costs €5, that is 52 · 5 = €260 a month, for nothing'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Zeitschaltuhr dreht das Wasser ab.“', zh: '“是定时器把水关掉的。”', en: '"A timer turns the water off."' },
      fix: {
        de: 'Es gibt keine Uhr. Bei schwachem Wasserdruck dauert es länger, und der Kasten wird trotzdem voll.',
        zh: '没有定时器。水压小时，时间更长，但水箱照样会满。',
        en: 'There is no clock. With low water pressure it takes longer, and the cistern still gets full.'
      }
    },
    {
      claim: { de: '„Der Kasten ist voll, also ist alles dicht.“', zh: '“水箱是满的，说明不漏。”', en: '"The cistern is full, so everything is tight."' },
      fix: { de: 'Der Regler versteckt das Leck, indem er nachfüllt.', zh: '调节器不停补水，把漏水掩盖了。', en: 'The controller hides the leak by refilling.' }
    },
    {
      claim: { de: '„Das Wasser im Bogen ist ein Baufehler.“', zh: '“弯头里积水是设计失误。”', en: '"The water in the bend is a mistake in the construction."' },
      fix: { de: 'Es ist Absicht: Ohne dieses Wasser würde es stinken.', zh: '那是故意的：没有这些水就会发臭。', en: 'It is intended: without this water it would smell.' }
    }
  ],
  life: {
    de: '**Lecktest.** Gib etwas Lebensmittelfarbe in den Kasten und spüle eine halbe Stunde nicht. Färbt sich das Wasser im Becken, ist die Dichtung undicht.\n\n**Deckel auf.** Bitte deine Eltern, den Deckel abzunehmen, und schau beim Spülen zu. In modernen Kästen ist der Schwimmer ein kleiner Becher statt einer Kugel.\n\n**Andere Regler.** Thermostat am Heizkörper, Tempomat im Auto und dein Körper beim Schwitzen arbeiten nach demselben Muster: messen, vergleichen, eingreifen.\n\n**Tränke.** Auf der Weide füllt ein Schwimmer den Trog für die Kühe nach, ganz ohne Strom.',
    zh: '**测漏。** 往水箱里滴几滴食用色素，半小时不冲水。如果马桶里的水变色了，就是密封圈漏水。\n\n**打开盖子。** 请父母拿下水箱盖，看看冲水的过程。新式水箱的浮子是一个小杯子，不是球。\n\n**别的调节器。** 暖气的恒温阀、汽车的定速巡航、你出汗的身体，都是同一套办法：测量、比较、行动。\n\n**饮水槽。** 牧场上，浮球自动给牛的水槽补水，完全不用电。',
    en: '**Leak test.** Put a little food colouring into the cistern and do not flush for half an hour. If the water in the bowl changes colour, the seal is leaking.\n\n**Lid off.** Ask your parents to take off the lid and watch it being flushed. In modern cisterns the float is a small cup instead of a ball.\n\n**Other controllers.** The thermostat on the radiator, cruise control in a car and your body when it sweats work to the same pattern: measure, compare, act.\n\n**Drinking trough.** In the pasture a float refills the trough for the cows, without any electricity.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Wasserhahn tropft und verliert 0,5 L pro Stunde. Wie viel ist das in 10 Tagen?',
        zh: '水龙头滴水，每小时漏 0.5 L。10 天漏多少？',
        en: 'A tap drips and loses 0.5 L an hour. How much is that in 10 days?'
      },
      options: [{ de: '5 L', zh: '5 L', en: '5 L' }, { de: '120 L', zh: '120 L', en: '120 L' }, { de: '12 L', zh: '12 L', en: '12 L' }],
      answer: 1,
      explain: { de: '0,5 · 24 · 10 = 120', zh: '0.5 · 24 · 10 = 120', en: '0.5 · 24 · 10 = 120' }
    },
    {
      q: { de: 'Welches Beispiel ist negative Rückkopplung?', zh: '哪个例子是负反馈？', en: 'Which example is negative feedback?' },
      options: [
        {
          de: 'Ein Mikrofon steht vor dem Lautsprecher und pfeift immer lauter.',
          zh: '麦克风对着音箱，啸叫声越来越响。',
          en: 'A microphone stands in front of the speaker and whistles louder and louder.'
        },
        { de: 'Ein Schneeball rollt und wird immer größer.', zh: '雪球越滚越大。', en: 'A snowball rolls and gets larger and larger.' },
        {
          de: 'Es wird warm im Zimmer, und der Thermostat drosselt die Heizung.',
          zh: '房间变热，恒温器就把暖气调小。',
          en: 'The room gets warm, and the thermostat turns the heating down.'
        }
      ],
      answer: 2,
      explain: { de: 'Die Wirkung bremst ihre eigene Ursache.', zh: '结果反过来抑制了原因。', en: 'The effect slows its own cause.' }
    },
    {
      q: {
        de: 'Der Wasserdruck im Haus ist heute schwächer. Was ändert sich am Spülkasten?',
        zh: '今天家里水压较低。水箱有什么变化？',
        en: 'The water pressure in the house is lower today. What changes about the cistern?'
      },
      options: [
        { de: 'Er braucht länger, wird aber fast gleich voll.', zh: '时间更长，但满的程度几乎一样。', en: 'It takes longer but gets almost equally full.' },
        { de: 'Er wird nur halb voll.', zh: '只会半满。', en: 'It gets only half full.' },
        { de: 'Er läuft über.', zh: '会溢出来。', en: 'It overflows.' }
      ],
      answer: 0,
      explain: { de: 'Die Höhe bestimmt der Schwimmer, nicht die Leitung.', zh: '高度由浮球决定，不由水管决定。', en: 'The float decides the height, not the pipe.' }
    }
  ],
  ledger: [
    { v: 72, calc: () => 0.02 * 3600, note: '' },
    { v: 1728, calc: () => 72 * 24, note: '' },
    { v: 51840, calc: () => 1728 * 30, note: '' },
    { v: 52, calc: () => 51840 / 1000, note: '' },
    { v: 260, calc: () => 52 * 5, note: '' },
    { v: 120, calc: () => 0.5 * 24 * 10, note: '' }
  ]
});
