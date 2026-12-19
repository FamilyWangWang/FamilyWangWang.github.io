/* E-C14 · Wissen: Standby und Energiekosten / 待机与电费 / Standby and energy costs */
Lab.deep({
  id: 'E-C14',
  lead: {
    de: 'Auch ein Gerät, das „nichts tut“, nimmt im Standby eine kleine [[leistung|Leistung]] P auf. Weil es rund um die Uhr wartet, summiert sich daraus über ein Jahr eine große [[energie|Energie]] **E = P · t** – und die kostet Geld.',
    zh: '即使一个电器“什么也不做”，待机时也在消耗一点[[leistung]] P。它全天候等待，所以一年下来累积成可观的[[energie]] **E = P · t**——而这是要花钱的。',
    en: 'Even a device that “does nothing” draws a small [[leistung|power]] P in standby. Because it waits around the clock, this adds up over a year to a large [[energie|energy]] **E = P · t** – and that costs money.'
  },
  seen: {
    de: `Im Labor steht ein Gerät mit einer roten Standby-Leuchte. Du hast zwei Dinge eingestellt: die **Standby-Leistung** (Regler von 1 W bis 20 W) und die **Steckdosenleiste** – „immer an (24 h)“ heißt: das Gerät steckt immer an und wartet 24 Stunden am Tag; „nachts aus (8 h an)“ heißt: nachts wird abgeschaltet, das Gerät ist nur 8 Stunden am Tag im Standby. Unter dem Bild steht „Standby-Energie pro Jahr: … kWh · Kosten: … € (0,35 €/kWh)“. Der Preis von 0,35 € pro [[kilowattstunde]] ist eine Annahme des Labors; echte Strompreise sind je nach Tarif und Jahr anders. Die Anzeige rundet die Energie auf eine, die Kosten auf zwei Nachkommastellen.

Am Anfang stand 3 W ohne Leiste: ein Jahr hat 365 · 24 h = 8760 h, also 3 W · 8760 h = 26 280 Wh. Die Anzeige zeigt dafür 26,3 kWh und 9,20 €, also etwa 9 € im Jahr. Danach solltest du schätzen, was 5 W kosten: 5 W · 8760 h = 43,8 kWh, das sind **15,33 €**, also etwa 15 €.

Dann kamen die Suchaufgaben. Ohne Leiste („immer an“) hast du 9 W und 10 W verglichen:

<table><tr><th>Standby-Leistung</th><th>Energie pro Jahr</th><th>Kosten pro Jahr</th></tr><tr><td>9 W</td><td>78,8 kWh</td><td>27,59 €</td></tr><tr><td>10 W</td><td>87,6 kWh</td><td>30,66 €</td></tr></table>

Erst ab 10 W werden die 30 € erreicht. Mit Leiste („nachts aus“, 8 Stunden am Tag) sieht es ganz anders aus:

<table><tr><th>Standby-Leistung</th><th>Energie pro Jahr</th><th>Kosten pro Jahr</th></tr><tr><td>9 W</td><td>26,3 kWh</td><td>9,20 €</td></tr><tr><td>10 W</td><td>29,2 kWh</td><td>10,22 €</td></tr></table>

Bis 9 W bleibst du unter 10 €, mit 10 W sind es schon 10,22 €. Auch die Gerade im Diagramm hast du gesehen: Kosten und Leistung sind proportional, die Gerade für „nachts aus“ ist deutlich flacher als die für „immer an“.`,
    zh: `实验室里有一台亮着红色待机灯的电器。你调了两样东西：**待机功率**（滑块 1 W 到 20 W）和**插线板**——“一直开着（24 h）”表示电器一直插着电，一天 24 小时都在待机；“夜里关掉（开 8 h）”表示夜里断电，每天只待机 8 小时。图下方显示“每年待机耗电：… kWh · 费用：… €（0.35 €/kWh）”。每[[kilowattstunde]] 0.35 € 是实验室的假设，真实电价因电价方案和年份而不同。显示时电能保留一位小数，费用保留两位小数。

一开始是 3 W、不用插线板：一年有 365 · 24 h = 8760 h，所以 3 W · 8760 h = 26 280 Wh。显示屏上是 26.3 kWh 和 9.20 €，也就是一年约 9 €。接着要你估计 5 W 的费用：5 W · 8760 h = 43.8 kWh，即 **15.33 €**，也就是约 15 €。

然后是查找任务。“一直开着”时你比较了 9 W 和 10 W：

<table><tr><th>待机功率</th><th>每年电能</th><th>每年费用</th></tr><tr><td>9 W</td><td>78.8 kWh</td><td>27.59 €</td></tr><tr><td>10 W</td><td>87.6 kWh</td><td>30.66 €</td></tr></table>

要到 10 W 才达到 30 €。“夜里关掉”（每天 8 小时）时则是另一番景象：

<table><tr><th>待机功率</th><th>每年电能</th><th>每年费用</th></tr><tr><td>9 W</td><td>26.3 kWh</td><td>9.20 €</td></tr><tr><td>10 W</td><td>29.2 kWh</td><td>10.22 €</td></tr></table>

到 9 W 都还在 10 € 以内，10 W 就已是 10.22 €。你还在图上看到了那条直线：费用与功率成正比，“夜里关掉”的直线比“一直开着”的平缓得多。`,
    en: `In the lab stands a device with a red standby light. You set two things: the **standby power** (slider from 1 W to 20 W) and the **power strip** – “always on (24 h)” means the device is always plugged in and waits 24 hours a day; “off at night (8 h on)” means it is switched off at night and is in standby only 8 hours a day. Below the picture it says “standby energy per year: … kWh · cost: €… (€0.35/kWh)”. The price of €0.35 per [[kilowattstunde|kilowatt-hour]] is an assumption of the lab; real electricity prices differ by tariff and year. The display rounds the energy to one decimal place and the cost to two.

At the start it was 3 W without a strip: a year has 365 · 24 h = 8760 h, so 3 W · 8760 h = 26,280 Wh. The display shows 26.3 kWh and €9.20 for it, so about €9 a year. Then you were to estimate what 5 W costs: 5 W · 8760 h = 43.8 kWh, that is **€15.33**, so about €15.

Then came the search tasks. With “always on” you compared 9 W and 10 W:

<table><tr><th>Standby power</th><th>Energy per year</th><th>Cost per year</th></tr><tr><td>9 W</td><td>78.8 kWh</td><td>€27.59</td></tr><tr><td>10 W</td><td>87.6 kWh</td><td>€30.66</td></tr></table>

Only from 10 W on do you reach €30. With “off at night” (8 hours a day) it looks very different:

<table><tr><th>Standby power</th><th>Energy per year</th><th>Cost per year</th></tr><tr><td>9 W</td><td>26.3 kWh</td><td>€9.20</td></tr><tr><td>10 W</td><td>29.2 kWh</td><td>€10.22</td></tr></table>

Up to 9 W you stay below €10; with 10 W it is already €10.22. You also saw the straight lines in the graph: cost and power are proportional, and the line for “off at night” is much flatter than the one for “always on”.`
  },
  why: {
    de: `Leistung sagt, **wie schnell** Energie umgesetzt wird: 3 W bedeuten 3 Joule in jeder Sekunde. Das ist wenig – so wenig, dass man es kaum merkt. Aber die Zeit macht den Unterschied: Energie ist Leistung mal Zeit, und ein Jahr ist sehr lang. Ein Gerät mit 3 W, das nur eine Stunde läuft, braucht 3 Wh. Dasselbe Gerät braucht in 8760 Stunden genau 8760-mal so viel.

Der Vergleich mit einem tropfenden Wasserhahn passt gut: Ein einzelner Tropfen ist nichts, aber ein Hahn, der ein Jahr lang tropft, verschwendet viele Eimer Wasser. Genauso ist es mit dem Standby-Strom.

Die Energie rechnet man in der Alltagseinheit [[kilowattstunde]] (kWh) ab. 1 kWh ist die Energie, die ein Gerät mit 1 kW = 1000 W in einer Stunde umsetzt. Die Umrechnung ist einfach: Wh durch 1000 teilen. Der Preis wird dann mit der Energie in kWh multipliziert – das ergibt den Verlauf der Geraden im Diagramm: doppelte Leistung, doppelte Kosten. Der Preis von 0,35 € ist dabei nur die Annahme des Labors: Bei einem anderen Tarif ändern sich die Kosten, die Energie in kWh aber nicht.

Die Steckdosenleiste ändert nur die **Zeit**, nicht die Leistung. Bei 8 statt 24 Stunden am Tag ist die Zeit ein Drittel, also auch Energie und Kosten – die Leiste spart zwei Drittel. Dabei hilft sie nur, wenn man sie wirklich ausschaltet. Ein Gerät, das nachts ohnehin nichts tun muss, verliert dadurch nichts; eines, das nachts etwas erledigen soll (etwa eine Aufnahme oder ein Update), darf man nicht einfach vom Netz trennen.`,
    zh: `功率表示能量转化得**有多快**：3 W 就是每秒 3 焦耳。这很少——少到几乎察觉不到。但时间起了决定作用：能量等于功率乘以时间，而一年很长。一个 3 W 的电器只开一小时，用 3 Wh；同一个电器在 8760 小时里用的电，正好是它的 8760 倍。

可以拿滴水的水龙头来比：一滴水不算什么，但一个滴了一年的水龙头会浪费许多桶水。待机电也是这样。

电能用日常单位[[kilowattstunde]]（kWh）结算。1 kWh 是功率 1 kW = 1000 W 的电器一小时转化的能量。换算很简单：把 Wh 除以 1000。再把电能（kWh）乘以电价，就是费用——这就是图上直线的由来：功率加倍，费用加倍。0.35 € 只是实验室的假设：电价不同，费用就不同，但以 kWh 计的电能不变。

插线板改变的只是**时间**，不是功率。每天由 24 小时变成 8 小时，时间是原来的三分之一，电能和费用也是——插线板省下了三分之二。不过，只有真的把它关掉才有用。夜里本来就什么也不用做的电器，断电不会有损失；夜里还要完成任务的（比如录制或更新），就不能直接断电。`,
    en: `Power says **how fast** energy is converted: 3 W means 3 joules every second. That is little – so little you hardly notice it. But time makes the difference: energy is power times time, and a year is very long. A 3 W device that runs for one hour needs 3 Wh. The same device needs exactly 8760 times as much in 8760 hours.

A dripping tap is a good comparison: a single drop is nothing, but a tap that drips for a year wastes many buckets of water. Standby power is the same.

Energy is billed in the everyday unit [[kilowattstunde|kilowatt-hour]] (kWh). 1 kWh is the energy a device with 1 kW = 1000 W converts in one hour. The conversion is easy: divide Wh by 1000. Multiplying the energy in kWh by the price gives the cost – that is why the graph shows straight lines: double the power, double the cost. The €0.35 is only the lab’s assumption: with another tariff the cost changes, the energy in kWh does not.

The power strip changes only the **time**, not the power. With 8 instead of 24 hours a day the time is one third, and so are energy and cost – the strip saves two thirds. It only helps, of course, if you really switch it off. A device that has nothing to do at night loses nothing; one that has a job at night (such as a recording or an update) must not simply be cut off.`
  },
  formula: {
    intro: {
      de: 'Die elektrische Energie ist Leistung mal Zeit. Für die Jahreskosten kommen die Stunden pro Jahr und der Preis dazu.',
      zh: '电能等于功率乘以时间。算全年费用时，还要用到一年的小时数和电价。',
      en: 'Electrical energy is power times time. For the yearly cost you add the hours per year and the price.'
    },
    eq: 'E = P · t     Kosten = E · Preis',
    read: {
      de: 'Energie gleich Leistung mal Zeit; Kosten gleich Energie in kWh mal Preis pro kWh.',
      zh: '能量等于功率乘以时间；费用等于以 kWh 计的电能乘以每 kWh 的价格。',
      en: 'energy equals power times time; cost equals energy in kWh times price per kWh.'
    },
    symbols: [
      ['E', { de: 'Energie in Wattstunden (Wh) oder Kilowattstunden (kWh); 1 kWh = 1000 Wh', zh: '能量，单位瓦时（Wh）或千瓦时（kWh）；1 kWh = 1000 Wh', en: 'energy in watt-hours (Wh) or kilowatt-hours (kWh); 1 kWh = 1000 Wh' }],
      ['P', { de: 'Leistung in Watt (W)', zh: '功率，单位瓦（W）', en: 'power in watts (W)' }],
      ['t', { de: 'Zeit in Stunden (h); ein Jahr: 365 · 24 h = 8760 h', zh: '时间，单位小时（h）；一年：365 · 24 h = 8760 h', en: 'time in hours (h); one year: 365 · 24 h = 8760 h' }]
    ],
    example: {
      de: `Ein Gerät hat 10 W Standby und ist immer angesteckt (Preis wie im Labor: 0,35 € pro kWh):

E = 10 W · 8760 h = 87 600 Wh = **87,6 kWh**

Kosten = 87,6 kWh · 0,35 €/kWh = **30,66 €**

Mit Leiste (8 h am Tag) ist die Zeit 8 h · 365 = 2920 h: E = 10 W · 2920 h = 29 200 Wh = **29,2 kWh**, Kosten **10,22 €**.

Merkregel: 1 W Dauer-Standby = 8,76 kWh im Jahr ≈ **3 €** (genau 3,07 € bei 0,35 €/kWh; bei anderem Preis entsprechend anders).`,
      zh: `一个电器待机 10 W，一直插着电（每 kWh 0.35 €）：

E = 10 W · 8760 h = 87 600 Wh = **87.6 kWh**

费用 = 87.6 kWh · 0.35 €/kWh = **30.66 €**

用插线板（每天 8 h）时，时间为 8 h · 365 = 2920 h：E = 10 W · 2920 h = 29 200 Wh = **29.2 kWh**，费用 **10.22 €**。

口诀：1 W 持续待机，一年 8.76 kWh ≈ **3 €**（按 0.35 €/kWh 准确说是 3.07 €；电价不同则不同）。`,
      en: `A device has 10 W standby and is always plugged in (€0.35 per kWh):

E = 10 W · 8760 h = 87,600 Wh = **87.6 kWh**

Cost = 87.6 kWh · €0.35/kWh = **€30.66**

With the strip (8 h a day) the time is 8 h · 365 = 2920 h: E = 10 W · 2920 h = 29,200 Wh = **29.2 kWh**, cost **€10.22**.

Rule of thumb: 1 W of permanent standby = 8.76 kWh a year ≈ **€3** (exactly €3.07 at €0.35/kWh; with another price it differs accordingly).`
    },
    deeper: {
      de: 'Warum ist 1 kWh eine Energie, obwohl „kW“ eine Leistung ist? Weil Leistung · Zeit eine Energie ergibt: 1 kWh = 1000 W · 3600 s = 3 600 000 J = 3,6 MJ. Die Wattstunde ist also nur eine andere Einheit für Joule – bequemer, weil man Zähler und Rechnung in kWh angibt.',
      zh: '“kW”是功率，为什么 1 kWh 是能量？因为功率乘以时间就是能量：1 kWh = 1000 W · 3600 s = 3 600 000 J = 3.6 MJ。瓦时只是焦耳的另一种单位——更方便，因为电表和电费单都用 kWh。',
      en: 'Why is 1 kWh an energy although “kW” is a power? Because power · time gives energy: 1 kWh = 1000 W · 3600 s = 3,600,000 J = 3.6 MJ. The watt-hour is just another unit for joules – more convenient, because meters and bills use kWh.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Gerät mit 3 W ist praktisch aus – das kostet nichts.“', zh: '“3 W 的电器基本等于关着，不花钱。”', en: '“A 3 W device is practically off – it costs nothing.”' },
      fix: {
        de: 'Die Leistung ist klein, aber die Zeit ist riesig: 3 W · 8760 h ≈ 26 kWh, das sind rund 9 € im Jahr – für ein einziges Gerät. Wer mehrere Geräte hat, zahlt entsprechend mehr.',
        zh: '功率是小，但时间极长：3 W · 8760 h ≈ 26 kWh，一年约 9 €——这还只是一个电器。电器多了，费用就跟着增加。',
        en: 'The power is small, but the time is huge: 3 W · 8760 h ≈ 26 kWh, about €9 a year – for a single device. With several devices you pay correspondingly more.'
      }
    },
    {
      claim: { de: '„Die kWh ist eine Einheit der Leistung, weil kW drinsteckt.“', zh: '“kWh 是功率的单位，因为里面有 kW。”', en: '“The kWh is a unit of power because kW is in it.”' },
      fix: {
        de: 'kWh ist **Leistung mal Zeit**, also eine Energie: 1 kWh = 1 kW · 1 h. Die Leistung (W oder kW) sagt, wie schnell Energie umgesetzt wird; die Energie (kWh) sagt, wie viel insgesamt umgesetzt wurde. Auf der Stromrechnung steht die Energie.',
        zh: 'kWh 是**功率乘以时间**，也就是能量：1 kWh = 1 kW · 1 h。功率（W 或 kW）表示能量转化得多快；能量（kWh）表示一共转化了多少。电费单上算的是能量。',
        en: 'kWh is **power times time**, so an energy: 1 kWh = 1 kW · 1 h. Power (W or kW) says how fast energy is converted; energy (kWh) says how much was converted in total. The electricity bill charges for energy.'
      }
    },
    {
      claim: { de: '„Mit der Steckdosenleiste sinkt die Standby-Leistung auf null.“', zh: '“用了插线板，待机功率就降到零了。”', en: '“With the power strip the standby power drops to zero.”' },
      fix: {
        de: 'In der Rechnung ändert die Leiste nur die **Zeit**: Das Gerät hat in den 8 Stunden, in denen es angesteckt bleibt, weiter dieselbe Leistung. Es spart, weil es die übrigen 16 Stunden gar nicht mehr zählt – und nur, wenn die Leiste wirklich ausgeschaltet wird.',
        zh: '在计算中，插线板改变的只是**时间**：在仍然插电的 8 小时里，电器的功率并没有变。它省电，是因为其余 16 小时不再计入——而且前提是真的把插线板关掉。',
        en: 'In the calculation the strip changes only the **time**: during the 8 hours it stays connected the device still has the same power. It saves because the other 16 hours no longer count – and only if the strip is really switched off.'
      }
    },
    {
      claim: { de: '„Ein Jahr hat 365 Stunden.“', zh: '“一年有 365 小时。”', en: '“A year has 365 hours.”' },
      fix: {
        de: 'Ein Jahr hat 365 **Tage**, und jeder Tag hat 24 Stunden: 365 · 24 h = 8760 h. Wer 365 h einsetzt, rechnet zu klein – um den Faktor 24.',
        zh: '一年有 365 **天**，每天 24 小时：365 · 24 h = 8760 h。代入 365 h 就算小了——差了 24 倍。',
        en: 'A year has 365 **days**, and each day has 24 hours: 365 · 24 h = 8760 h. Putting in 365 h gives a result too small – by a factor of 24.'
      }
    }
  ],
  life: {
    de: `**Im Haushalt:** Fernseher, Spielekonsole, Ladegeräte und Router warten oft dauerhaft auf ein Signal. Eine abschaltbare Steckdosenleiste, die man abends wirklich ausschaltet, ist die einfachste Gegenmaßnahme – für Geräte, die nachts nichts tun müssen. Beim Router, der Netz und Telefon bereitstellt, überlegt man besser vorher, ob man ihn nachts abschalten kann.

**Beim Einkauf:** Im Datenblatt oder in den Herstellerangaben steht oft die Leistung im Standby. Gibt man sie in die Formel ein, sieht man, wie viel das Gerät im Jahr nur durch Warten kostet.

**Rechnen im Alltag:** Wer mit Energie in kWh und Preis pro kWh rechnet, kann jedes Gerät bewerten. Im nächsten Experiment (Das Elektroauto laden: Leistung und Ladezeit) benutzt du dieselbe Beziehung noch einmal: Dort wird mit der Leistung der Ladesäule und der Energie der Batterie die Ladezeit berechnet.`,
    zh: `**家里：** 电视、游戏机、充电器和路由器常常一直在等待信号。一个夜里真的会关掉的可关断插线板，是最简单的对策——适合夜里什么也不用做的电器。路由器负责网络和电话，最好先想清楚夜里能不能关。

**买东西时：** 数据表或厂商说明里常写着待机功率。把它代入公式，就能看出这个电器光是“等待”一年要花多少钱。

**日常计算：** 会用以 kWh 计的电能和每 kWh 的价格，就能评估任何电器。下一个实验“给电动车充电：功率与充电时间”里，你会再用到同样的关系：用充电桩的功率和电池的能量来算充电时间。`,
    en: `**At home:** TVs, games consoles, chargers and routers often wait for a signal permanently. A switchable power strip that you really switch off in the evening is the simplest remedy – for devices that need to do nothing at night. For a router that provides internet and phone, think first whether you can switch it off at night.

**When shopping:** the data sheet or the manufacturer’s information often gives the standby power. Put it into the formula and you see what the device costs per year just for waiting.

**Everyday calculation:** if you work with energy in kWh and the price per kWh you can judge any device. In the next experiment (Charging an electric car: power and charging time) you use the same relation again: there the charging time is calculated from the power of the charger and the energy of the battery.`
  },
  quiz: [
    {
      q: { de: 'Ein Gerät hat dauerhaft 4 W Standby und ist das ganze Jahr angesteckt (8760 h). Wie viel Energie ist das ungefähr?', zh: '一个电器持续待机 4 W，全年（8760 h）一直插着电。耗电大约是多少？', en: 'A device has 4 W standby permanently and is plugged in all year (8760 h). About how much energy is that?' },
      options: [
        { de: 'etwa 35 kWh', zh: '约 35 kWh', en: 'about 35 kWh' },
        { de: 'etwa 3,5 kWh', zh: '约 3.5 kWh', en: 'about 3.5 kWh' },
        { de: 'etwa 350 kWh', zh: '约 350 kWh', en: 'about 350 kWh' },
        { de: 'etwa 4 kWh', zh: '约 4 kWh', en: 'about 4 kWh' }
      ],
      answer: 0,
      explain: { de: '4 W · 8760 h = 35 040 Wh ≈ 35 kWh. Bei 0,35 €/kWh sind das etwa 12 €.', zh: '4 W · 8760 h = 35 040 Wh ≈ 35 kWh。按 0.35 €/kWh 约为 12 €。', en: '4 W · 8760 h = 35,040 Wh ≈ 35 kWh. At €0.35/kWh that is about €12.' }
    },
    {
      q: { de: 'Ein Gerät mit 6 W Standby hängt an einer Leiste und ist nur 8 Stunden am Tag angesteckt. Wie viel Energie braucht es im Jahr (365 Tage)?', zh: '一个待机 6 W 的电器接在插线板上，每天只插电 8 小时。一年（365 天）耗电多少？', en: 'A device with 6 W standby is on a strip and is connected only 8 hours a day. How much energy does it need in a year (365 days)?' },
      options: [
        { de: 'etwa 17,5 kWh', zh: '约 17.5 kWh', en: 'about 17.5 kWh' },
        { de: 'etwa 52,6 kWh', zh: '约 52.6 kWh', en: 'about 52.6 kWh' },
        { de: 'etwa 6 kWh', zh: '约 6 kWh', en: 'about 6 kWh' },
        { de: 'etwa 175 kWh', zh: '约 175 kWh', en: 'about 175 kWh' }
      ],
      answer: 0,
      explain: { de: '6 W · 2920 h = 17 520 Wh ≈ 17,5 kWh. 52,6 kWh wäre der Wert ohne Leiste (6 W · 8760 h).', zh: '6 W · 2920 h = 17 520 Wh ≈ 17.5 kWh。52.6 kWh 是不用插线板的值（6 W · 8760 h）。', en: '6 W · 2920 h = 17,520 Wh ≈ 17.5 kWh. 52.6 kWh would be the value without the strip (6 W · 8760 h).' }
    },
    {
      q: { de: 'Wie viel Energie setzt ein Gerät mit 2000 W in einer halben Stunde um?', zh: '功率 2000 W 的电器半小时转化多少能量？', en: 'How much energy does a 2000 W device convert in half an hour?' },
      options: [
        { de: '1 kWh', zh: '1 kWh', en: '1 kWh' },
        { de: '2 kWh', zh: '2 kWh', en: '2 kWh' },
        { de: '1000 kW', zh: '1000 kW', en: '1000 kW' },
        { de: '4 kWh', zh: '4 kWh', en: '4 kWh' }
      ],
      answer: 0,
      explain: { de: '2000 W = 2 kW; 2 kW · 0,5 h = 1 kWh. kW ist eine Leistung, keine Energie.', zh: '2000 W = 2 kW；2 kW · 0.5 h = 1 kWh。kW 是功率，不是能量。', en: '2000 W = 2 kW; 2 kW · 0.5 h = 1 kWh. kW is a power, not an energy.' }
    }
  ],
  ledger: [
    { v: 8760, calc: () => 365 * 24, note: 'hours per year' },
    { v: 26280, calc: () => 3 * 8760, note: '3 W in Wh per year' },
    { v: 26.3, calc: () => 3 * 8760 / 1000, approx: true, note: '3 W kWh shown' },
    { v: 9.2, calc: () => 3 * 8760 / 1000 * 0.35, approx: true, note: '3 W cost shown' },
    { v: 26, calc: () => 3 * 8760 / 1000, approx: true, note: '3 W kWh per year (≈)' },
    { v: 9, calc: () => 3 * 8760 / 1000 * 0.35, approx: true, note: '3 W cost per year (≈)' },
    { v: 43.8, calc: () => 5 * 8760 / 1000, note: '5 W kWh per year' },
    { v: 15.33, calc: () => 5 * 8760 / 1000 * 0.35, note: '5 W cost per year' },
    { v: 15, calc: () => 5 * 8760 / 1000 * 0.35, approx: true, note: '5 W cost (≈)' },
    { v: 78.8, calc: () => 9 * 8760 / 1000, note: '9 W ohne kWh' },
    { v: 27.59, calc: () => 9 * 8760 / 1000 * 0.35, note: '9 W ohne cost' },
    { v: 87.6, calc: () => 10 * 8760 / 1000, note: '10 W ohne kWh' },
    { v: 30.66, calc: () => 10 * 8760 / 1000 * 0.35, note: '10 W ohne cost' },
    { v: 30, calc: () => 30, note: 'threshold' },
    { v: 26.3, calc: () => 9 * 8 * 365 / 1000, note: '9 W mit kWh' },
    { v: 9.2, calc: () => 9 * 8 * 365 / 1000 * 0.35, note: '9 W mit cost' },
    { v: 29.2, calc: () => 10 * 8 * 365 / 1000, note: '10 W mit kWh' },
    { v: 10.22, calc: () => 10 * 8 * 365 / 1000 * 0.35, note: '10 W mit cost' },
    { v: 87600, calc: () => 10 * 8760, note: '10 W in Wh' },
    { v: 2920, calc: () => 8 * 365, note: 'hours per year with strip' },
    { v: 29200, calc: () => 10 * 2920, note: '10 W with strip in Wh' },
    { v: 8.76, calc: () => 1 * 8760 / 1000, note: '1 W kWh per year' },
    { v: 3.07, calc: () => 8.76 * 0.35, note: '1 W cost per year' },
    { v: 3, calc: () => 8.76 * 0.35, approx: true, note: '1 W cost (≈)' },
    { v: 16, calc: () => 24 - 8, note: 'hours per day off' },
    { v: 3600000, calc: () => 1000 * 3600, note: '1 kWh in J' },
    { v: 3.6, calc: () => 1000 * 3600 / 1e6, note: '1 kWh in MJ' },
    { v: 35, calc: () => 4 * 8760 / 1000, approx: true, note: 'quiz 1 kWh (≈)' },
    { v: 35040, calc: () => 4 * 8760, note: 'quiz 1 Wh' },
    { v: 12, calc: () => 4 * 8760 / 1000 * 0.35, approx: true, note: 'quiz 1 cost (≈)' },
    { v: 17520, calc: () => 6 * 2920, note: 'quiz 2 Wh' },
    { v: 17.5, calc: () => 6 * 2920 / 1000, approx: true, note: 'quiz 2 kWh (≈)' },
    { v: 52.6, calc: () => 6 * 8760 / 1000, approx: true, note: 'quiz 2 wrong option (≈)' }
  ]
});
