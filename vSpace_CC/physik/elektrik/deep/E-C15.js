/* E-C15 · Wissen: Das Elektroauto laden / 给电动车充电 / Charging an electric car */
Lab.deep({
  id: 'E-C15',
  lead: {
    de: 'Wie lange das Laden dauert, hängt davon ab, wie viel Energie fehlt und wie schnell sie fließt. Die [[leistung]] P sagt, wie viel Energie pro Stunde ins Auto strömt. Es gilt **t = E : P**: Bei gleicher Energie braucht zehnfache Leistung nur ein Zehntel der Zeit.',
    zh: '充电要多久，取决于缺多少电能，以及电能流进去有多快。[[leistung]] P 表示每小时有多少电能流进汽车。关系是 **t = E ÷ P**：电能相同时，功率十倍，时间就是十分之一。',
    en: 'How long charging takes depends on how much energy is missing and how fast it flows. The [[leistung|power]] P tells you how much energy flows into the car per hour. **t = E ÷ P** holds: for the same energy, ten times the power takes a tenth of the time.'
  },
  seen: {
    de: `Im Labor hängt ein Auto mit einem 60-kWh-Akku an einer Ladestation. Du stellst mit den Reglern **Ladestation** und **Laden bis** ein, welche Leistung du hast und bis wohin geladen wird (30 bis 100 % in 10-%-Schritten). Gestartet wird immer bei 20 %. Das Labor zeigt dir die nachgeladene Energie, die dadurch gewonnene Reichweite und die Ladezeit.

Zuerst stand die Wallbox (11 kW) auf 80 %: 60 % von 60 kWh = 36 kWh fehlen, das sind etwa 240 km Reichweite. Ladezeit: 3 h 16 min. Beim Schnelllader (150 kW) waren es für dieselben 36 kWh nur 14 min.

Dann kamen die zwei Aufgaben. Hier alle Werte, die das Labor anzeigt:

<table><tr><th>Ladestation</th><th>bis</th><th>Energie</th><th>Reichweite</th><th>Ladezeit</th></tr><tr><td>Steckdose, 2,3 kW</td><td>50 %</td><td>18 kWh</td><td>120 km</td><td>7 h 50 min</td></tr><tr><td>Steckdose, 2,3 kW</td><td>60 %</td><td>24 kWh</td><td>160 km</td><td>10 h 26 min</td></tr><tr><td>Wallbox, 11 kW</td><td>70 %</td><td>30 kWh</td><td>200 km</td><td>2 h 44 min</td></tr><tr><td>Wallbox, 11 kW</td><td>80 %</td><td>36 kWh</td><td>240 km</td><td>3 h 16 min</td></tr></table>

Über Nacht (8 h) liefert die Steckdose nur 2,3 kW · 8 h = 18,4 kWh. Das reicht für 50 %, aber nicht für 60 %. An der Wallbox liefern 3 h genau 11 kW · 3 h = 33 kWh. Das sind 55 Prozentpunkte, der Ladestand steigt also von 20 % auf 75 %. Im 10-%-Raster schaffst du 70 %, 80 % nicht mehr.`,
    zh: `实验室里，一辆装有 60 kWh 电池的汽车接在充电设备上。你用 **充电设备** 和 **充到** 两个控件选择功率以及充到哪里（30 % 到 100 %，每档 10 %）。起点始终是 20 %。实验室会显示充入的电能、由此增加的续航和充电时间。

一开始壁挂充电桩（11 kW）设在 80 %：缺 60 % 的 60 kWh = 36 kWh，约合 240 km 续航。充电时间：3 h 16 min。快充桩（150 kW）充同样的 36 kWh 只要 14 min。

接着是两道任务。下面是实验室显示的全部数值：

<table><tr><th>充电设备</th><th>充到</th><th>电能</th><th>续航</th><th>充电时间</th></tr><tr><td>插座，2.3 kW</td><td>50 %</td><td>18 kWh</td><td>120 km</td><td>7 h 50 min</td></tr><tr><td>插座，2.3 kW</td><td>60 %</td><td>24 kWh</td><td>160 km</td><td>10 h 26 min</td></tr><tr><td>壁挂充电桩，11 kW</td><td>70 %</td><td>30 kWh</td><td>200 km</td><td>2 h 44 min</td></tr><tr><td>壁挂充电桩，11 kW</td><td>80 %</td><td>36 kWh</td><td>240 km</td><td>3 h 16 min</td></tr></table>

整个晚上（8 h）插座只能提供 2.3 kW · 8 h = 18.4 kWh。这够充到 50 %，但到不了 60 %。在壁挂充电桩上 3 h 正好提供 11 kW · 3 h = 33 kWh，相当于 55 个百分点，电量从 20 % 升到 75 %。在每档 10 % 的刻度中能充到 70 %，充不到 80 %。`,
    en: `In the lab a car with a 60 kWh battery hangs on a charger. With the controls **Charger** and **Charge up to** you choose the power and how far to charge (30 to 100 % in steps of 10 %). It always starts at 20 %. The lab shows the energy charged, the range gained from it and the charging time.

First the wallbox (11 kW) was set to 80 %: 60 % of 60 kWh = 36 kWh are missing, about 240 km of range. Charging time: 3 h 16 min. At the fast charger (150 kW) the same 36 kWh took only 14 min.

Then came the two tasks. Here are all values the lab shows:

<table><tr><th>Charger</th><th>up to</th><th>Energy</th><th>Range</th><th>Charging time</th></tr><tr><td>socket, 2.3 kW</td><td>50 %</td><td>18 kWh</td><td>120 km</td><td>7 h 50 min</td></tr><tr><td>socket, 2.3 kW</td><td>60 %</td><td>24 kWh</td><td>160 km</td><td>10 h 26 min</td></tr><tr><td>wallbox, 11 kW</td><td>70 %</td><td>30 kWh</td><td>200 km</td><td>2 h 44 min</td></tr><tr><td>wallbox, 11 kW</td><td>80 %</td><td>36 kWh</td><td>240 km</td><td>3 h 16 min</td></tr></table>

Overnight (8 h) the socket delivers only 2.3 kW · 8 h = 18.4 kWh. That is enough for 50 %, but not for 60 %. At the wallbox 3 h deliver exactly 11 kW · 3 h = 33 kWh. That is 55 percentage points, so the charge rises from 20 % to 75 %. In the lab's steps of 10 % you reach 70 %, but not 80 %.`
  },
  why: {
    de: `Energie ist der „Inhalt“ des Akkus, Leistung ist der „Durchfluss“. Stell dir eine Badewanne vor: Wie lange sie sich füllt, hängt vom Wasserhahn ab. Mit einem Tropfhahn dauert es Stunden, mit dem Duschschlauch Minuten, obwohl es dieselbe Wanne ist. Der Akku ist die Wanne (60 kWh), die Ladestation der Hahn (2,3 kW, 11 kW oder 150 kW).

Die Einheit **Kilowattstunde** passt genau dazu: 1 kW über 1 h gibt 1 kWh. Wer mit 11 kW eine Stunde lädt, bekommt 11 kWh. Deshalb ist E = P · t, und umgestellt t = E : P.

Wichtig: Es zählt nur die Energie, die **fehlt**. Der Akku startet bei 20 %, also sind höchstens 80 % von 60 kWh = 48 kWh frei (so viel wäre es bis 100 %). Der Regler **Laden bis** gibt das Ziel z an, und die nachgeladene Energie ist 0,6 kWh für jeden Prozentpunkt über 20 % (60 kWh : 100): E = 0,6 kWh · (z − 20).

Die Reichweite ist eine zweite, einfache Rechnung: Das Auto braucht 15 kWh pro 100 km. Aus 36 kWh werden 36 : 15 = 2,4 Mal 100 km = 240 km.

Und noch etwas steht in der Tabelle: Zwischen 2,3 kW und 11 kW liegt etwa der Faktor 5, und die Ladezeit für dieselben 36 kWh (20 % auf 80 %) schrumpft von 15 h 39 min an der Steckdose auf 3 h 16 min. Du kannst dein Ergebnis jederzeit prüfen: Mehr Leistung muss immer weniger Zeit ergeben. Auch die Einheiten helfen: kWh : kW ergibt h, denn das „kW“ kürzt sich mit dem „kW“ in kWh bis auf die Stunde.

Es ist ein „je mehr, desto weniger“: Zeit und Leistung sind umgekehrt proportional. Verzehnfachst du die Leistung, bleibt ein Zehntel der Zeit. Dagegen sind Energie und Zeit direkt proportional: Doppelt so viel Energie braucht bei gleicher Leistung doppelt so lange. Wer das im Kopf hat, erkennt Rechenfehler sofort.`,
    zh: `电能是电池的“容量”，功率是“流量”。想象一个浴缸：灌满要多久，取决于水龙头。滴水的龙头要几个小时，花洒软管只要几分钟，浴缸却是同一个。电池就是浴缸（60 kWh），充电设备就是水龙头（2.3 kW、11 kW 或 150 kW）。

**千瓦时**这个单位正好与此对应：1 kW 持续 1 h 就是 1 kWh。用 11 kW 充一小时，就得到 11 kWh。所以 E = P · t，变形后 t = E ÷ P。

重要的是：只有**缺的**那部分电能才算。电池从 20 % 开始，所以最多空出 60 kWh 的 80 % = 48 kWh（充到 100 % 时就是这么多）。滑块 **充到** 给出目标 z，充入的电能是 20 % 以上每个百分点 0.6 kWh（60 kWh ÷ 100）：E = 0.6 kWh · (z − 20)。

续航是第二个简单的计算：汽车每 100 km 耗电 15 kWh。36 kWh 就是 36 ÷ 15 = 2.4 个 100 km = 240 km。

表格里还有一点：2.3 kW 与 11 kW 之间大约差 5 倍，充同样的 36 kWh（20 % 到 80 %）的时间从插座上的 15 h 39 min 缩短到 3 h 16 min。你随时可以检验自己的结果：功率越大，时间一定越短。单位也能帮忙：kWh ÷ kW 得到 h，因为 kWh 里的“kW”与除数 kW 约掉，只剩下小时。

这是“越多，越少”的关系：时间与功率成反比。功率变成十倍，时间就只剩十分之一。而电能与时间成正比：功率不变时，电能多一倍，所需时间也多一倍。记住这一点，计算错误一眼就能看出来。`,
    en: `Energy is the "content" of the battery, power is the "flow". Think of a bathtub: how long it takes to fill depends on the tap. A dripping tap takes hours, a shower hose minutes, though the tub is the same. The battery is the tub (60 kWh), the charger the tap (2.3 kW, 11 kW or 150 kW).

The unit **kilowatt-hour** fits exactly: 1 kW for 1 h gives 1 kWh. Charge at 11 kW for an hour and you get 11 kWh. So E = P · t, and rearranged t = E ÷ P.

Important: only the energy that is **missing** counts. The battery starts at 20 %, so at most 80 % of 60 kWh = 48 kWh is free (that is what charging to 100 % would take). The control **Charge up to** sets the target z, and the energy charged is 0.6 kWh for every percentage point above 20 % (60 kWh ÷ 100): E = 0.6 kWh · (z − 20).

The range is a second, simple calculation: the car needs 15 kWh per 100 km. 36 kWh gives 36 ÷ 15 = 2.4 times 100 km = 240 km.

One more thing in the table: between 2.3 kW and 11 kW there is about a factor of 5, and the charging time for the same 36 kWh (20 % to 80 %) shrinks from 15 h 39 min at the socket to 3 h 16 min. You can always check your result: more power must always give less time. The units help too: kWh ÷ kW gives h, because the kW in kWh cancels against the kW and only the hour is left.

It is a "the more, the less" relation: time and power are inversely proportional. Multiply the power by ten and a tenth of the time remains. Energy and time, by contrast, are directly proportional: twice the energy at the same power takes twice as long. Keep this in mind and you spot calculation errors at once.`
  },
  formula: {
    intro: {
      de: 'Energie ist Leistung mal Zeit. Wenn du wissen willst, wie lange etwas dauert, drehst du die Formel um.',
      zh: '电能等于功率乘时间。想知道需要多久，就把公式反过来用。',
      en: 'Energy is power times time. To find how long something takes, turn the formula around.'
    },
    eq: 't = E / P',
    read: {
      de: 'Zeit gleich Energie durch Leistung. Umgekehrt: E = P · t.',
      zh: '时间等于电能除以功率。反过来：E = P · t。',
      en: 'time equals energy divided by power. The other way round: E = P · t.'
    },
    symbols: [
      ['t', { de: 'Ladezeit in Stunden (h)', zh: '充电时间，单位小时（h）', en: 'charging time in hours (h)' }],
      ['E', { de: 'nachgeladene Energie in Kilowattstunden (kWh)', zh: '充入的电能，单位千瓦时（kWh）', en: 'energy charged in kilowatt-hours (kWh)' }],
      ['P', { de: 'Ladeleistung in Kilowatt (kW)', zh: '充电功率，单位千瓦（kW）', en: 'charging power in kilowatts (kW)' }]
    ],
    example: {
      de: `Wallbox, 20 % auf 80 %: E = 36 kWh, P = 11 kW. Dann ist t = 36 kWh : 11 kW = 3,27 h. Die 0,27 h sind 0,27 · 60 min ≈ 16 min, also **3 h 16 min** – wie im Labor.

Schnelllader: t = 36 kWh : 150 kW = 0,24 h = 0,24 · 60 min ≈ **14 min**.

Steckdose, 8 h: E = P · t = 2,3 kW · 8 h = 18,4 kWh. Das sind 18,4 : 0,6 ≈ 30,7 Prozentpunkte, der Ladestand steigt von 20 % auf etwa 50 %. Im 10-%-Raster des Labors bleibt es bei 50 %.

Eine ähnliche Rechnung gilt für den Strom: P = U · I, also I = P : U. Bei 150 kW und 400 V Akkuspannung ergibt das I = 150 000 W : 400 V = 375 A (bei 400 V Akkuspannung angenommen; echte Spannungen liegen je nach Auto im Bereich mehrerer hundert Volt).`,
      zh: `壁挂充电桩，从 20 % 到 80 %：E = 36 kWh，P = 11 kW。于是 t = 36 kWh ÷ 11 kW = 3.27 h。0.27 h 就是 0.27 · 60 min ≈ 16 min，所以是 **3 h 16 min**——与实验室一致。

快充桩：t = 36 kWh ÷ 150 kW = 0.24 h = 0.24 · 60 min ≈ **14 min**。

插座，8 h：E = P · t = 2.3 kW · 8 h = 18.4 kWh。相当于 18.4 ÷ 0.6 ≈ 30.7 个百分点，电量从 20 % 升到约 50 %。在实验室每档 10 % 的刻度中就是 50 %。

电流的计算类似：P = U · I，所以 I = P ÷ U。150 kW、电池电压 400 V 时，I = 150 000 W ÷ 400 V = 375 A（这里假设电池电压为 400 V；真实电压因车型而异，在几百伏的范围）。`,
      en: `Wallbox, 20 % to 80 %: E = 36 kWh, P = 11 kW. Then t = 36 kWh ÷ 11 kW = 3.27 h. The 0.27 h is 0.27 · 60 min ≈ 16 min, so **3 h 16 min** – as in the lab.

Fast charger: t = 36 kWh ÷ 150 kW = 0.24 h = 0.24 · 60 min ≈ **14 min**.

Socket, 8 h: E = P · t = 2.3 kW · 8 h = 18.4 kWh. That is 18.4 ÷ 0.6 ≈ 30.7 percentage points, so the charge rises from 20 % to about 50 %. In the lab's steps of 10 % this stays at 50 %.

The same kind of calculation for the current: P = U · I, so I = P ÷ U. At 150 kW and 400 V battery voltage, I = 150,000 W ÷ 400 V = 375 A (assuming 400 V; real voltages differ by car, in the range of a few hundred volts).`
    },
    deeper: {
      de: 'Das Labor rechnet vereinfacht: konstante Leistung und keine Verluste. In Wirklichkeit geht beim Laden etwas Energie als Wärme verloren, sodass aus dem Netz etwas mehr kommt, als im Akku ankommt. Schnelllader regeln die Leistung zudem herunter, wenn der Akku fast voll ist. Darum gelten Angaben wie „80 % in 14 min“ nur grob und nur für einen Teil des Ladevorgangs.',
      zh: '实验室做了简化：功率恒定，没有损耗。实际充电时有一部分电能变成热量，所以从电网取的电会比进入电池的多一点。快充桩在电池快满时还会降低功率。因此“14 min 充到 80 %”这样的说法只是粗略的，而且只适用于充电过程的一部分。',
      en: 'The lab simplifies: constant power and no losses. In reality some energy is lost as heat during charging, so slightly more is drawn from the grid than arrives in the battery. Fast chargers also reduce the power when the battery is nearly full. So statements like "80 % in 14 min" are only rough and apply to part of the charging process.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Wallbox hat 11 kW, also lädt sie 11 kWh pro Minute.“', zh: '“壁挂充电桩是 11 kW，所以每分钟充 11 kWh。”', en: '"The wallbox has 11 kW, so it charges 11 kWh per minute."' },
      fix: {
        de: 'kW und kWh sind verschiedene Größen. 11 kW ist die Leistung: In **einer Stunde** kommen 11 kWh an. In einer Minute sind es nur 11 : 60 ≈ 0,18 kWh.',
        zh: 'kW 和 kWh 是不同的量。11 kW 是功率：**一小时**内充入 11 kWh。一分钟只有 11 ÷ 60 ≈ 0.18 kWh。',
        en: 'kW and kWh are different quantities. 11 kW is the power: in **one hour** 11 kWh arrive. In one minute it is only 11 ÷ 60 ≈ 0.18 kWh.'
      }
    },
    {
      claim: { de: '„Der Akku hat 60 kWh, also dauert das Laden an der Wallbox 60 : 11 ≈ 5,5 h.“', zh: '“电池 60 kWh，所以在壁挂充电桩上要充 60 ÷ 11 ≈ 5.5 h。”', en: '"The battery has 60 kWh, so charging at the wallbox takes 60 ÷ 11 ≈ 5.5 h."' },
      fix: {
        de: 'Man setzt nicht die ganze Akkugröße ein, sondern nur die Energie, die du nachlädst. Von 20 % auf 80 % sind das 36 kWh, also 36 : 11 ≈ 3,3 h.',
        zh: '代入公式的不是电池的整个容量，而是你实际充入的电能。从 20 % 到 80 % 是 36 kWh，所以是 36 ÷ 11 ≈ 3.3 h。',
        en: 'You do not put in the whole battery size, only the energy you actually add. From 20 % to 80 % that is 36 kWh, so 36 ÷ 11 ≈ 3.3 h.'
      }
    },
    {
      claim: { de: '„Der Schnelllader hat 150 kW, die Wallbox 11 kW. Also ist er nur etwa 3-mal so schnell.“', zh: '“快充桩 150 kW，壁挂充电桩 11 kW，所以快充只快大约 3 倍。”', en: '"The fast charger has 150 kW, the wallbox 11 kW. So it is only about 3 times as fast."' },
      fix: {
        de: 'Man muss die Zahlen teilen, nicht nur ansehen: 150 : 11 ≈ 13,6. Die Ladezeit ist umgekehrt dazu: 3 h 16 min gegenüber 14 min, etwa ein Vierzehntel.',
        zh: '要用除法比较，而不是只看数字：150 ÷ 11 ≈ 13.6。充电时间正好相反：3 h 16 min 对 14 min，大约是十四分之一。',
        en: 'You have to divide the numbers, not just look at them: 150 ÷ 11 ≈ 13.6. The charging time goes the other way: 3 h 16 min versus 14 min, about a fourteenth.'
      }
    },
    {
      claim: { de: '„Im echten Alltag lädt jeder Schnelllader von 20 % auf 80 % immer genau in 14 Minuten.“', zh: '“现实中，每个快充桩从 20 % 充到 80 % 都正好是 14 分钟。”', en: '"In real life every fast charger always charges from 20 % to 80 % in exactly 14 minutes."' },
      fix: {
        de: 'Das ist der Wert des Labors mit konstanter Leistung und ohne Verluste. Echte Ladungen dauern meist länger: Verluste, Temperatur und eine sinkende Leistung bei vollem Akku spielen mit.',
        zh: '这是实验室在功率恒定、没有损耗时得到的数值。实际充电通常更久：损耗、温度，以及电池快满时功率下降，都会有影响。',
        en: 'That is the lab\'s value with constant power and no losses. Real charging usually takes longer: losses, temperature and falling power when the battery is nearly full all play a part.'
      }
    }
  ],
  life: {
    de: `**Zuhause:** Eine Haushaltssteckdose mit 230 V liefert bei 10 A etwa 2,3 kW, genau der Wert der Steckdose im Labor (P = U · I = 230 V · 10 A). Eine Wallbox ist eine fest verlegte Ladestation mit mehr Leistung; sie lädt in einer Nacht das ganze Auto, die Steckdose oft nicht.

**Unterwegs:** An einer Autobahn lohnt sich ein Schnelllader, weil man nicht stundenlang warten will. Dafür sind die Ströme riesig: bei 150 kW und 400 V etwa 375 A. Deshalb sind die Kabel dick und manchmal gekühlt.

**Reichweite planen:** Wer weiß, wie viel Energie er braucht (Strecke : 100 km · Verbrauch), kann mit t = E : P die Ladepause ausrechnen.

Im nächsten Thema, **Akkus: Kapazität und Energie**, schaust du in den Akku hinein: Wie hängen Ladung in Amperestunden und gespeicherte Energie zusammen?`,
    zh: `**在家里：** 230 V 的家用插座在 10 A 时提供约 2.3 kW，正是实验室里插座的数值（P = U · I = 230 V · 10 A）。壁挂充电桩是固定安装、功率更大的充电设备；一晚上能把整辆车充满，插座往往做不到。

**在路上：** 高速路旁适合用快充桩，因为没人愿意等几个小时。代价是电流巨大：150 kW、400 V 时约 375 A。所以线缆很粗，有时还带冷却。

**规划续航：** 如果知道需要多少电能（路程 ÷ 100 km · 耗电量），就能用 t = E ÷ P 算出需要停多久。

下一个主题是**电池：容量与能量**，你会看进电池内部：以安时为单位的电荷量与储存的电能有什么关系？`,
    en: `**At home:** a household socket with 230 V gives about 2.3 kW at 10 A, exactly the lab's socket value (P = U · I = 230 V · 10 A). A wallbox is a permanently installed charger with more power; it charges the whole car in one night, the socket often does not.

**On the road:** on a motorway a fast charger pays off, because nobody wants to wait for hours. The price is huge currents: about 375 A at 150 kW and 400 V. That is why the cables are thick and sometimes cooled.

**Planning range:** if you know how much energy you need (distance ÷ 100 km · consumption), you can work out the charging stop with t = E ÷ P.

The next topic, **Batteries: capacity and energy**, looks inside the battery: how are charge in ampere-hours and stored energy related?`
  },
  quiz: [
    {
      q: { de: 'Ein Schnelllader liefert konstant 150 kW, ohne Verluste. Wie lange dauert es, 45 kWh zu laden?', zh: '快充桩以恒定 150 kW 供电，没有损耗。充入 45 kWh 需要多久？', en: 'A fast charger delivers a constant 150 kW, without losses. How long does it take to charge 45 kWh?' },
      options: [
        { de: '18 min', zh: '18 min', en: '18 min' },
        { de: '3 h 20 min', zh: '3 h 20 min', en: '3 h 20 min' },
        { de: '30 min', zh: '30 min', en: '30 min' },
        { de: '1 h 30 min', zh: '1 h 30 min', en: '1 h 30 min' }
      ],
      answer: 0,
      explain: { de: 't = 45 kWh : 150 kW = 0,3 h = 0,3 · 60 min = 18 min.', zh: 't = 45 kWh ÷ 150 kW = 0.3 h = 0.3 · 60 min = 18 min。', en: 't = 45 kWh ÷ 150 kW = 0.3 h = 0.3 · 60 min = 18 min.' }
    },
    {
      q: { de: 'Das Auto braucht 15 kWh pro 100 km. Wie weit kommt es mit 45 kWh?', zh: '汽车每 100 km 耗电 15 kWh。45 kWh 能开多远？', en: 'The car needs 15 kWh per 100 km. How far does it get with 45 kWh?' },
      options: [
        { de: '300 km', zh: '300 km', en: '300 km' },
        { de: '675 km', zh: '675 km', en: '675 km' },
        { de: '30 km', zh: '30 km', en: '30 km' }
      ],
      answer: 0,
      explain: { de: '45 kWh : 15 kWh = 3, also 3 · 100 km = 300 km.', zh: '45 kWh ÷ 15 kWh = 3，所以 3 · 100 km = 300 km。', en: '45 kWh ÷ 15 kWh = 3, so 3 · 100 km = 300 km.' }
    },
    {
      q: { de: 'Eine Wallbox lädt 4 Stunden lang mit konstant 11 kW. Wie viel Energie kommt im Akku an, wenn man Verluste vernachlässigt?', zh: '壁挂充电桩以恒定 11 kW 充电 4 小时。忽略损耗，电池里增加了多少电能？', en: 'A wallbox charges for 4 hours at a constant 11 kW. How much energy arrives in the battery if you ignore losses?' },
      options: [
        { de: '44 kWh', zh: '44 kWh', en: '44 kWh' },
        { de: '2,75 kWh', zh: '2.75 kWh', en: '2.75 kWh' },
        { de: '15 kWh', zh: '15 kWh', en: '15 kWh' },
        { de: '44 kW', zh: '44 kW', en: '44 kW' }
      ],
      answer: 0,
      explain: { de: 'E = P · t = 11 kW · 4 h = 44 kWh. 2,75 entsteht, wenn man 11 durch 4 teilt. 44 kW hat die falsche Einheit: Energie misst man in kWh.', zh: 'E = P · t = 11 kW · 4 h = 44 kWh。2.75 是把 11 除以 4 得到的。44 kW 的单位不对：电能用 kWh 表示。', en: 'E = P · t = 11 kW · 4 h = 44 kWh. 2.75 comes from dividing 11 by 4. 44 kW has the wrong unit: energy is measured in kWh.' }
    }
  ],
  ledger: [
    { v: 36, calc: () => 0.6 * (80 - 20), note: 'kWh from 20 % to 80 %' },
    { v: 240, calc: () => 36 / 0.15, note: 'range at 36 kWh in km' },
    { v: 18, calc: () => 0.6 * (50 - 20), note: 'kWh to 50 %' },
    { v: 24, calc: () => 0.6 * (60 - 20), note: 'kWh to 60 %' },
    { v: 30, calc: () => 0.6 * (70 - 20), note: 'kWh to 70 %' },
    { v: 120, calc: () => 18 / 0.15, note: 'range at 18 kWh' },
    { v: 160, calc: () => 24 / 0.15, note: 'range at 24 kWh' },
    { v: 200, calc: () => 30 / 0.15, note: 'range at 30 kWh' },
    { v: 18.4, calc: () => 2.3 * 8, note: 'socket 8 h in kWh' },
    { v: 33, calc: () => 11 * 3, note: 'wallbox 3 h in kWh' },
    { v: 55, calc: () => 33 / 0.6, note: 'percentage points from 33 kWh' },
    { v: 14, calc: () => Math.round(36 / 150 * 60), note: 'fast charger 36 kWh in min' },
    { v: 3.27, calc: () => 36 / 11, note: 'wallbox t in h', approx: true },
    { v: 16, calc: () => Math.round((36 / 11 - 3) * 60), note: 'minutes of 0.27 h' },
    { v: 0.24, calc: () => 36 / 150, note: 'fast charger t in h' },
    { v: 0.27, calc: () => 36 / 11 - 3, note: 'fraction of an hour', approx: true },
    { v: 3.3, calc: () => 36 / 11, note: 'wallbox t in h', approx: true },
    { v: 48, calc: () => 0.8 * 60, note: 'free energy at start' },
    { v: 2.4, calc: () => 36 / 15, note: 'ranges of 100 km' },
    { v: 0.18, calc: () => 11 / 60, note: 'kWh per minute', approx: true },
    { v: 5.5, calc: () => 60 / 11, note: 'wrong calc', approx: true },
    { v: 13.6, calc: () => 150 / 11, note: 'power ratio', approx: true },
    { v: 15, calc: () => Math.floor(36 / 2.3), note: 'socket 36 kWh hours' },
    { v: 39, calc: () => Math.round((36 / 2.3 - 15) * 60), note: 'socket 36 kWh minutes' },
    { v: 75, calc: () => 20 + 33 / 0.6, note: 'level after 33 kWh' },
    { v: 30.7, calc: () => 18.4 / 0.6, note: 'percentage points from 18.4 kWh', approx: true },
    { v: 375, calc: () => 150000 / 400, note: 'current at 150 kW' },
    { v: 10, calc: () => 2300 / 230, note: 'socket current in A' },
    { v: 0.3, calc: () => 45 / 150, note: 'quiz 1 in h' },
    { v: 18, calc: () => 45 / 150 * 60, note: 'quiz 1 in min' },
    { v: 300, calc: () => 45 / 15 * 100, note: 'quiz 2' },
    { v: 44, calc: () => 11 * 4, note: 'quiz 3' },
    { v: 2.75, calc: () => 11 / 4, note: 'quiz 3 wrong option' }
  ]
});
