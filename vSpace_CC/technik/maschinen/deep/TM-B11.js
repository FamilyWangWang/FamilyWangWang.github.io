/* TM-B11 · Wissen: Stufen, Menschen, Motor */
Lab.deep({
  id: 'TM-B11',
  lead: {
    de: 'Zwei gleich geformte Schienen halten jede Stufe waagerecht. Wie viele Menschen nach oben kommen, entscheidet der Platz je Person, nicht das Tempo Einzelner. Und abwärts kann eine volle Treppe ihren Motor sogar antreiben.',
    zh: '两条形状相同的轨道让每级台阶保持水平。能运多少人，取决于每个人占的空间，而不是个别人走得多快。向下运行时，满载的扶梯甚至能带动电动机。',
    en: 'Two rails of the same shape keep each step level. How many people get up is decided by the space per person, not by the speed of individuals. And downwards a full escalator can even drive its motor.'
  },
  seen: {
    de: 'Modell: 0,5 m/s, Stufen 0,4 m tief, Neigung 30°, 10 Stufen auf der Schräge.\n\n<table><tr><th>linke Seite</th><th>Menschen je Minute</th></tr><tr><td>alle stehen</td><td>150</td></tr><tr><td>gehen, alle 2 Stufen</td><td>150</td></tr><tr><td>gehen, alle 3 Stufen</td><td>125</td></tr><tr><td>gehen, alle 4 Stufen</td><td>112,5</td></tr></table>\n\nDer Motor brauchte leer 1,4 kW, mit 20 Menschen aufwärts 4,9 kW. Abwärts mit 8 Menschen brauchte er nichts, mit 20 lieferte er 2,1 kW.',
    zh: '模型：0.5 m/s，台阶深 0.4 m，倾角 30°，斜坡上 10 级。\n\n<table><tr><th>左侧</th><th>每分钟人数</th></tr><tr><td>都站着</td><td>150</td></tr><tr><td>走动，每隔 2 级</td><td>150</td></tr><tr><td>走动，每隔 3 级</td><td>125</td></tr><tr><td>走动，每隔 4 级</td><td>112.5</td></tr></table>\n\n电动机空载需要 1.4 kW，20 人向上需要 4.9 kW。向下有 8 人时不需要功率，20 人时反而送出 2.1 kW。',
    en: 'Model: 0.5 m/s, steps 0.4 m deep, slope 30°, 10 steps on the slope.\n\n<table><tr><th>left side</th><th>people per minute</th></tr><tr><td>all stand</td><td>150</td></tr><tr><td>walk, every 2 steps</td><td>150</td></tr><tr><td>walk, every 3 steps</td><td>125</td></tr><tr><td>walk, every 4 steps</td><td>112.5</td></tr></table>\n\nThe motor needed 1.4 kW when empty, 4.9 kW with 20 people upwards. Downwards with 8 people it needed nothing, with 20 it delivered 2.1 kW.'
  },
  why: {
    de: '**Warum braucht eine Stufe zwei Schienen?** Hältst du ein Buch nur an einem Punkt, kann es sich drehen. Hältst du es an zwei Punkten, liegt es fest. Die Stufe wird an zwei Stellen geführt: an der Kette und an den Laufrollen. Ist die zweite Bahn genau die verschobene Kopie der ersten, bleibt die Linie zwischen beiden Punkten immer gleich gerichtet. Die Stufe wird nur geschoben, nie gedreht.\n\n**Wie wird aus dem Fußboden eine Treppe?** Jede Stufe folgt der Kurve für sich. Auf dem flachen Stück haben Nachbarn dieselbe Höhe. In der Biegung ist die vordere schon weiter oben als die hintere. So wächst zwischen ihnen eine Kante, bis auf der Schräge die volle Stufenhöhe erreicht ist. Oben läuft alles rückwärts ab, und die Kanten verschwinden wieder.\n\n**Wohin gehen die Stufen danach?** Am Ende klappen sie um eine große Rolle nach unten und fahren mit dem Kopf nach unten zurück. Du siehst immer nur etwa die Hälfte aller Stufen.\n\n**Warum sind Gehende nicht immer ein Gewinn?** Je Minute kommen 30 m Treppe vorbei, das sind 75 Stufen. Steht auf jeder links ein Mensch, sind das 75 Menschen. Wer geht, ist doppelt so schnell, braucht aber Platz für seine Schritte. Bei 4 Stufen Abstand passen nur 37,5 je Minute durch. Tempo verdoppelt, Dichte geviertelt, macht zusammen die Hälfte.\n\n**Gilt das für jede Treppe?** Nein. Der Vergleich passt nur, wenn vor der Treppe eine Schlange wartet und wirklich jede Stufe besetzt wird. In ruhigen Zeiten gewinnt der Gehende Zeit, ohne jemandem zu schaden. In London half das Stehen auf beiden Seiten vor allem an einer sehr langen Treppe, auf der nur wenige gehen wollten.\n\n**Woher kommen die 350 N?** Auf der Schräge von 30° zieht genau die halbe Gewichtskraft am Hang entlang. Ein Mensch mit 70 kg wiegt 700 N, davon 350 N in Richtung Treppe. Leistung ist Kraft mal Tempo: 350 N · 0,5 m/s = 175 W.\n\n**Warum hilft der Mensch abwärts?** Beim Hinunterfahren verliert er Höhenenergie. Sie verschwindet nicht, sie zieht an der Kette. Ab 9 Menschen ist das im Modell mehr, als Reibung und Lager verbrauchen. Ohne bremsenden Motor würde die Treppe immer schneller. Ein Elektromotor, der von außen angetrieben wird, liefert dabei Strom.\n\n**Was passiert beim Nothalt?** Fällt der Strom aus, schließt eine Bremse von selbst. Sie wird im Betrieb von einem Magneten offen gehalten. Fehlt der Strom, lässt er los. So ist der sichere Zustand immer der, der keine Energie braucht.',
    zh: '**台阶为什么需要两条轨道？** 只捏住书的一个点，书会转动；捏住两个点，它就固定了。台阶在两处受到引导：链条处和跟随滚轮处。如果第二条轨道正好是第一条平移后的复制品，两点连线的方向就始终不变。台阶只被推着走，从不转动。\n\n**地板怎样变成楼梯？** 每级台阶各自沿曲线走。在平的一段，相邻台阶一样高。到了弯处，前面的已经比后面的高了，两者之间就长出一个台阶边，到斜坡上达到完整的高度。在顶部，一切反过来，台阶边又消失了。\n\n**然后台阶到哪里去了？** 在尽头，它们绕过一个大轮翻到下面，倒着头返回。你看到的永远只是大约一半的台阶。\n\n**为什么走动不一定更好？** 每分钟有 30 m 的扶梯经过，也就是 75 级。如果左侧每级站一人，就是 75 人。走的人速度是两倍，但需要空间迈步。相隔 4 级时，每分钟只能通过 37.5 人。速度加倍，密度变成四分之一，合起来就是一半。\n\n**这对所有扶梯都成立吗？** 不是。只有扶梯前排着长队，并且真的每一级都站满，才适用。人少时，走动的人节省时间，也不影响别人。在伦敦，两侧都站主要在一部很长的扶梯上有效，因为那里本来就很少有人愿意走。\n\n**350 N 是怎么来的？** 在 30° 的斜坡上，重力正好有一半沿着斜坡。70 kg 的人重 700 N，其中 350 N 沿扶梯方向。功率等于力乘速度：350 N × 0.5 m/s = 175 W。\n\n**为什么向下时人能帮忙？** 人往下走时失去重力势能。它没有消失，而是拉着链条。模型中从 9 个人开始，这就超过了摩擦和轴承的消耗。如果没有电动机制动，扶梯会越来越快。被外力带动的电动机就会发电。\n\n**紧急停止时怎么办？** 停电时，制动器会自动抱住。运行时，是电磁铁使它保持松开；没有电，它就放手。这样，不需要能量的状态总是安全的状态。',
    en: '**Why does a step need two rails?** If you hold a book at only one point, it can turn. If you hold it at two points, it is fixed. The step is guided at two places: at the chain and at the trailing rollers. If the second track is exactly the shifted copy of the first, the line between the two points always keeps its direction. The step is only pushed, never turned.\n\n**How does a floor become stairs?** Each step follows the curve on its own. On the flat part neighbours have the same height. In the bend the front one is already higher than the one behind. So an edge grows between them until on the slope the full step height is reached. At the top everything happens in reverse, and the edges disappear again.\n\n**Where do the steps go afterwards?** At the end they fold down around a large wheel and travel back upside down. You only ever see about half of all the steps.\n\n**Why are walkers not always a gain?** Each minute 30 m of escalator pass by, which is 75 steps. If one person stands on each on the left, that makes 75 people. Those who walk are twice as fast but need room for their strides. At a distance of 4 steps only 37.5 per minute get through. Speed doubled, density quartered, together makes half.\n\n**Is this true of every escalator?** No. The comparison only fits if a queue is waiting in front of the escalator and really every step gets filled. In quiet times the walker gains time without harming anyone. In London standing on both sides helped mainly on a very long escalator on which few wanted to walk.\n\n**Where do the 350 N come from?** On the slope of 30° exactly half of the weight pulls along the slope. A person of 70 kg weighs 700 N, 350 N of this in the direction of the escalator. Power is force times speed: 350 N · 0.5 m/s = 175 W.\n\n**Why does the person help downwards?** While travelling down they lose potential energy. It does not vanish, it pulls on the chain. From 9 people on, in the model this is more than friction and bearings use up. Without a braking motor the escalator would get faster and faster. An electric motor that is driven from outside then delivers electricity.\n\n**What happens in an emergency stop?** If the power fails, a brake closes by itself. In operation it is held open by a magnet. If there is no current, it lets go. So the safe state is always the one that needs no energy.'
  },
  formula: {
    intro: { de: 'Menschen je Minute auf einer Seite:', zh: '一侧每分钟通过的人数：', en: 'People per minute on one side:' },
    eq: 'N = v · 60 s : d',
    read: {
      de: 'Tempo mal 60 Sekunden, geteilt durch den Abstand von Mensch zu Mensch.',
      zh: '速度乘 60 秒，再除以人与人之间的距离。',
      en: 'Speed times 60 seconds, divided by the distance from person to person.'
    },
    symbols: [
      ['v', { de: 'Tempo gegenüber dem Gebäude in m/s', zh: '相对于建筑物的速度，单位 m/s', en: 'speed relative to the building in m/s' }],
      ['d', { de: 'Abstand in m', zh: '间距，单位 m', en: 'distance in m' }]
    ],
    example: {
      de: 'Stehen: 0,5 m/s · 60 s : 0,4 m = 75. Gehen mit 4 Stufen Abstand: 1 m/s · 60 s : 1,6 m = 37,5.',
      zh: '站着：0.5 m/s × 60 s ÷ 0.4 m = 75。走动、相隔 4 级：1 m/s × 60 s ÷ 1.6 m = 37.5。',
      en: 'Standing: 0.5 m/s · 60 s : 0.4 m = 75. Walking 4 steps apart: 1 m/s · 60 s : 1.6 m = 37.5.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Wer schneller geht, sorgt immer dafür, dass mehr Menschen nach oben kommen.“',
        zh: '“走得快，总能让更多人上去。”',
        en: '“Walking faster always means that more people get up.”'
      },
      fix: {
        de: 'Er selbst kommt schneller an. Für die Menge zählt aber auch, wie viel Platz er braucht.',
        zh: '他自己到得更快。但总人数还取决于他占多少空间。',
        en: 'They arrive faster themselves. For the number, however, the space they need counts too.'
      }
    },
    {
      claim: { de: '„Die Stufen klappen sich erst oben flach.“', zh: '“台阶到了上面才翻平。”', en: '“The steps only fold flat at the top.”' },
      fix: {
        de: 'Jede Trittfläche ist die ganze Zeit waagerecht. Nur die Höhe zum Nachbarn ändert sich.',
        zh: '每个踏面始终是水平的，变化的只是与相邻台阶的高度差。',
        en: 'Every tread is level all the time. Only the height relative to its neighbour changes.'
      }
    },
    {
      claim: { de: '„Abwärts braucht die Treppe gar keinen Motor.“', zh: '“向下的扶梯根本不需要电动机。”', en: '“Downwards the escalator needs no motor at all.”' },
      fix: { de: 'Leer braucht sie ihn zum Antreiben, voll zum Bremsen.', zh: '空载时要靠它驱动，满载时要靠它制动。', en: 'When empty it needs it for driving, when full for braking.' }
    }
  ],
  life: {
    de: '**Riesenrad:** Auch Gondeln sollen waagerecht bleiben. Dort hängen sie frei unter ihrer Achse, und das Gewicht richtet sie aus.\n\n**Straßenverkehr:** Schnellere Autos brauchen mehr Abstand. Darum fließt auf einer Autobahn bei höchstem Tempo nicht der meiste Verkehr.\n\n**Elektroautos und Züge:** Beim Bremsen wird ihr Motor zum Generator und lädt den Akku oder speist ins Netz.\n\n**Zum Ausprobieren:** Zähle an einer vollen Rolltreppe eine Minute lang, wie viele Menschen oben ankommen. Vergleiche mit 150.',
    zh: '**摩天轮：** 座舱也要保持水平。它们自由地悬挂在轴下，由重力摆正。\n\n**道路交通：** 车开得越快，需要的车距越大。所以高速公路上车速最高时，通过的车并不最多。\n\n**电动车和火车：** 制动时，电动机变成发电机，给电池充电或把电送回电网。\n\n**动手试试：** 在一部站满人的扶梯旁数一分钟，看有多少人到达顶部。与 150 比一比。',
    en: '**Ferris wheel:** the cabins are also meant to stay level. There they hang freely below their axle, and their weight aligns them.\n\n**Road traffic:** faster cars need more distance. That is why at top speed a motorway does not carry the most traffic.\n\n**Electric cars and trains:** when braking, their motor becomes a generator and charges the battery or feeds the grid.\n\n**Try it out:** at a full escalator count for one minute how many people arrive at the top. Compare with 150.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Förderband läuft mit 0,6 m/s. Alle 0,3 m liegt ein Paket. Wie viele Pakete kommen je Minute an?',
        zh: '传送带速度 0.6 m/s，每隔 0.3 m 放一个包裹。每分钟到达多少个？',
        en: 'A conveyor belt runs at 0.6 m/s. There is a parcel every 0.3 m. How many parcels arrive per minute?'
      },
      options: [{ de: '120', zh: '120', en: '120' }, { de: '18', zh: '18', en: '18' }, { de: '60', zh: '60', en: '60' }],
      answer: 0,
      explain: { de: '0,6 m/s · 60 s = 36 m, geteilt durch 0,3 m.', zh: '0.6 m/s × 60 s = 36 m，除以 0.3 m。', en: '0.6 m/s · 60 s = 36 m, divided by 0.3 m.' }
    },
    {
      q: {
        de: 'Ein Mensch wird mit 400 N Kraft entlang einer Rampe mit 0,5 m/s hinaufgezogen. Welche Leistung ist dafür nötig?',
        zh: '用 400 N 的力以 0.5 m/s 沿坡道把一个人拉上去。需要多大功率？',
        en: 'A person is pulled up a ramp with a force of 400 N along it at 0.5 m/s. What power is needed for this?'
      },
      options: [{ de: '800 W', zh: '800 W', en: '800 W' }, { de: '200 W', zh: '200 W', en: '200 W' }, { de: '400 W', zh: '400 W', en: '400 W' }],
      answer: 1,
      explain: { de: '400 N · 0,5 m/s = 200 W.', zh: '400 N × 0.5 m/s = 200 W。', en: '400 N · 0.5 m/s = 200 W.' }
    },
    {
      q: {
        de: 'Die zweite Schiene wird an einer Stelle aus Versehen 2 cm zu tief eingebaut. Was merken die Fahrgäste dort?',
        zh: '第二条轨道有一处不小心装低了 2 cm。乘客在那里会感觉到什么？',
        en: 'At one place the second rail is accidentally fitted 2 cm too low. What do the passengers notice there?'
      },
      options: [
        { de: 'Die Treppe wird schneller.', zh: '扶梯变快。', en: 'The escalator gets faster.' },
        { de: 'Gar nichts.', zh: '什么也感觉不到。', en: 'Nothing at all.' },
        { de: 'Jede Stufe neigt sich dort kurz.', zh: '每级台阶在那里短暂倾斜。', en: 'Each step tilts briefly there.' }
      ],
      answer: 2,
      explain: {
        de: 'Der Abstand der beiden Führungspunkte ändert seine Richtung, also dreht sich die Stufe.',
        zh: '两个引导点的相对方位变了，台阶就会转动。',
        en: 'The line between the two guiding points changes its direction, so the step turns.'
      }
    }
  ],
  ledger: [
    { v: 150, calc: () => 2 * 0.5 / 0.4 * 60, note: '/min' },
    { v: 125, calc: () => 75 + 150 / 3, note: '/min' },
    { v: 112.5, calc: () => 75 + 150 / 4, note: '/min' },
    { v: 75, calc: () => 30 / 0.4, note: '/min' },
    { v: 37.5, calc: () => 60 / 1.6, note: '/min' },
    { v: 30, calc: () => 0.5 * 60, note: 'm' },
    { v: 4.9, calc: () => 1.4 + 20 * 0.175, note: 'kW' },
    { v: 2.1, calc: () => 20 * 0.175 - 1.4, note: 'kW' },
    { v: 8, calc: () => 1.4 / 0.175, note: 'people' },
    { v: 700, calc: () => 70 * 10, note: 'N' },
    { v: 350, calc: () => 700 * 0.5, note: 'N' },
    { v: 175, calc: () => 350 * 0.5, note: 'W' },
    { v: 1.6, calc: () => 4 * 0.4, note: 'm' },
    { v: 120, calc: () => 36 / 0.3, note: '' },
    { v: 36, calc: () => 0.6 * 60, note: 'm' },
    { v: 200, calc: () => 400 * 0.5, note: 'W' }
  ]
});
