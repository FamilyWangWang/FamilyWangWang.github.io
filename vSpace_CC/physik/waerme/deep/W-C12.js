/* W-C12 · Wissen: Der Sonnenkollektor / 太阳能集热器 / The solar collector */
Lab.deep({
  id: 'W-C12',
  lead: {
    de: 'Ein Sonnenkollektor sammelt [[waerme]] aus dem Sonnenlicht und gibt sie ans Wasser im Speicher weiter. Wie warm das Wasser wird, hängt von drei Dingen ab: wie groß der Kollektor ist, wie lange die Sonne scheint und wie viel Wärme das Wasser aufnehmen kann, bevor es sich merklich erwärmt. Alles zusammen steckt in **ΔT = Q : (c · m)** mit **Q = 0,5 · 800 W/m² · A · t**.',
    zh: '太阳能集热器从阳光中收集[[waerme]]，再把它交给水箱里的水。水能热到多少度，取决于三件事：集热器有多大、太阳照多久，以及水吸收多少热量才会明显升温。这一切都包含在 **ΔT = Q ÷ (c · m)** 与 **Q = 0.5 · 800 W/m² · A · t** 中。',
    en: 'A solar collector gathers [[waerme|heat]] from sunlight and passes it on to the water in the tank. How warm the water gets depends on three things: how big the collector is, how long the Sun shines, and how much heat the water must take in before it warms noticeably. It is all in **ΔT = Q ÷ (c · m)** with **Q = 0.5 · 800 W/m² · A · t**.'
  },
  seen: {
    de: `Im Labor stand ein Kollektor auf dem Dach, darunter ein Speicher mit 200 Litern (= 200 kg) Wasser, das mit 15 °C startete. Das Modell ist bewusst einfach: Die Sonne liefert immer 800 W auf jeden Quadratmeter ([[bestrahlungsstaerke]]), und nur die Hälfte davon kommt im Wasser an – der [[wirkungsgrad]] ist 50 %. Der Speicher verliert keine Wärme. Mit zwei Reglern hast du **Kollektorfläche** (1 bis 6 m²) und **Sonnenstunden** (0 bis 8 h) eingestellt; die Anzeige nennt Wassertemperatur und aufgenommene Wärme.

Gemessen: Bei 4 m² und 5 Sonnenstunden zeigt das Labor 49,4 °C, bei 4 Stunden 42,5 °C. Die Reihe für 4 m²:

<table><tr><th>Sonnenstunden t</th><th>Wärme Q</th><th>Wassertemperatur</th></tr><tr><td>1 h</td><td>5,8 MJ</td><td>21,9 °C</td></tr><tr><td>2 h</td><td>11,5 MJ</td><td>28,7 °C</td></tr><tr><td>3 h</td><td>17,3 MJ</td><td>35,6 °C</td></tr><tr><td>4 h</td><td>23,0 MJ</td><td>42,5 °C</td></tr><tr><td>5 h</td><td>28,8 MJ</td><td>49,4 °C</td></tr></table>

Jede Stunde kommen 5,76 MJ im Wasser an, und jedes Mal steigt die Temperatur um etwa 6,9 K: eine Gerade im Diagramm. 45 °C erreicht das Wasser also erst nach der 5. Stunde.

Beim zweiten Auftrag sollte das Wasser nach 4 Stunden mindestens 50 °C haben. 5 m² schaffen nur 49,4 °C, 6 m² dagegen 56,2 °C. Gebraucht werden 35 K · 838 kJ/K ≈ 29 MJ; 5 m² liefern in 4 Stunden nur 28,8 MJ – knapp zu wenig.`,
    zh: `实验室里屋顶上有一块集热器，下面是装有 200 升（= 200 kg）水的水箱，水的初温为 15 °C。这个模型刻意做得很简单：太阳给每平方米始终提供 800 W（[[bestrahlungsstaerke]]），其中只有一半到达水中——[[wirkungsgrad]]为 50 %。水箱不散热。你用两个滑块设定了**集热器面积**（1 到 6 m²）和**日照时间**（0 到 8 h）；读数显示水温和吸收的热量。

测量结果：4 m²、日照 5 小时时，实验室显示 49.4 °C；4 小时时是 42.5 °C。4 m² 的数据：

<table><tr><th>日照时间 t</th><th>热量 Q</th><th>水温</th></tr><tr><td>1 h</td><td>5.8 MJ</td><td>21.9 °C</td></tr><tr><td>2 h</td><td>11.5 MJ</td><td>28.7 °C</td></tr><tr><td>3 h</td><td>17.3 MJ</td><td>35.6 °C</td></tr><tr><td>4 h</td><td>23.0 MJ</td><td>42.5 °C</td></tr><tr><td>5 h</td><td>28.8 MJ</td><td>49.4 °C</td></tr></table>

每小时有 5.76 MJ 到达水中，每次温度升高约 6.9 K：图像是一条直线。所以水温要到第 5 小时才达到 45 °C。

第二个任务要求 4 小时后水温至少 50 °C。5 m² 只能达到 49.4 °C，6 m² 则有 56.2 °C。需要 35 K · 838 kJ/K ≈ 29 MJ；5 m² 在 4 小时内只提供 28.8 MJ——差一点点。`,
    en: `In the lab there was a collector on the roof and below it a tank with 200 litres (= 200 kg) of water that started at 15 °C. The model is deliberately simple: the Sun always delivers 800 W to every square metre ([[bestrahlungsstaerke|irradiance]]), and only half of it reaches the water – the [[wirkungsgrad|efficiency]] is 50 %. The tank loses no heat. With two controls you set the **collector area** (1 to 6 m²) and the **hours of sunshine** (0 to 8 h); the readout gives the water temperature and the heat absorbed.

Measured: at 4 m² and 5 hours of sunshine the lab shows 49.4 °C, after 4 hours 42.5 °C. The series for 4 m²:

<table><tr><th>hours of sunshine t</th><th>heat Q</th><th>water temperature</th></tr><tr><td>1 h</td><td>5.8 MJ</td><td>21.9 °C</td></tr><tr><td>2 h</td><td>11.5 MJ</td><td>28.7 °C</td></tr><tr><td>3 h</td><td>17.3 MJ</td><td>35.6 °C</td></tr><tr><td>4 h</td><td>23.0 MJ</td><td>42.5 °C</td></tr><tr><td>5 h</td><td>28.8 MJ</td><td>49.4 °C</td></tr></table>

Every hour 5.76 MJ reach the water, and each time the temperature rises by about 6.9 K: a straight line in the graph. So the water only reaches 45 °C after the 5th hour.

In the second task the water should be at least 50 °C after 4 hours. 5 m² only reach 49.4 °C, 6 m² give 56.2 °C. You need 35 K · 838 kJ/K ≈ 29 MJ; 5 m² deliver only 28.8 MJ in 4 hours – just too little.`
  },
  why: {
    de: `Drei Schritte führen vom Sonnenlicht zur Wassertemperatur.

**1. Leistung.** 800 W pro Quadratmeter ist die Strahlungsleistung, die auf die Fläche trifft. Der Kollektor nutzt davon 50 %, also 400 W pro Quadratmeter. Bei 4 m² sind das 1600 W.

**2. Wärme.** [[leistung|Leistung]] mal Zeit ist [[energie|Energie]]. Eine Stunde sind 3600 s, also kommen bei 4 m² in einer Stunde 1600 W · 3600 s = 5 760 000 J = 5,76 MJ im Wasser an. Doppelte Fläche oder doppelte Zeit bedeuten doppelte Wärme.

**3. Temperatur.** Wie stark sich Wasser dabei erwärmt, sagt die [[waermekapazitaet|spezifische Wärmekapazität]]: 4190 J braucht ein Kilogramm Wasser für 1 K. Der Speicher mit 200 kg braucht 200 · 4190 J = 838 000 J für jedes Kelvin. Je größer die Masse, desto langsamer wird das Wasser warm – ein Eimer wäre in Minuten heiß, ein Speicher braucht Stunden.

Weil Q mit Fläche und Zeit wächst, aber c und m feststehen, gilt: **ΔT ist proportional zu A und zu t.** Verdoppelst du die Fläche, verdoppelt sich der Temperaturanstieg ΔT, nicht die Temperatur selbst. Bei 2 m² und 2 Stunden sind es 21,9 °C (ΔT = 6,9 K), bei 4 m² und 2 Stunden 28,7 °C (ΔT = 13,7 K).

**Die andere Hälfte** der Sonnenenergie geht nicht verloren, sondern wird reflektiert oder als Wärme an Luft und Dach abgegeben.

**Grenzen des Modells:** Die Anzeige rechnet mit konstant 800 W/m², einem festen Wirkungsgrad und einem Speicher ohne Wärmeverlust. Echte Anlagen liefern an trüben Tagen viel weniger, verlieren Wärme an die Umgebung, und je heißer der Kollektor wird, desto mehr Wärme gibt er ab.`,
    zh: `从阳光到水温有三步。

**1. 功率。** 每平方米 800 W 是照到表面上的辐射功率。集热器利用其中的 50 %，即每平方米 400 W。4 m² 就是 1600 W。

**2. 热量。**[[leistung|功率]]乘时间就是[[energie|能量]]。一小时有 3600 s，所以 4 m² 一小时内到达水中的是 1600 W · 3600 s = 5 760 000 J = 5.76 MJ。面积加倍或时间加倍，热量就加倍。

**3. 温度。** 水升温多少，由[[waermekapazitaet|比热容]]决定：1 千克水升高 1 K 需要 4190 J。200 kg 的水箱每升高 1 K 要 200 · 4190 J = 838 000 J。质量越大，水热得越慢——一桶水几分钟就烫了，而水箱要几个小时。

Q 随面积和时间增长，而 c 和 m 固定，所以：**ΔT 与 A 和 t 成正比。** 面积加倍，加倍的是升高的温度 ΔT，而不是温度本身。2 m²、2 小时时是 21.9 °C（ΔT = 6.9 K），4 m²、2 小时时是 28.7 °C（ΔT = 13.7 K）。

**另一半**太阳能并没有消失，而是被反射，或以热的形式散失给空气和屋顶。

**模型的局限：** 读数按恒定的 800 W/m²、固定的效率和没有热损失的水箱来计算。真实的设备在阴天提供的少得多，会向周围散热，而且集热器越热，散失得越多。实验室展示的是原理。`,
    en: `Three steps lead from sunlight to water temperature.

**1. Power.** 800 W per square metre is the radiant power that hits the surface. The collector uses 50 % of it, so 400 W per square metre. For 4 m² that is 1600 W.

**2. Heat.** [[leistung|Power]] times time is [[energie|energy]]. One hour is 3600 s, so with 4 m² 1600 W · 3600 s = 5,760,000 J = 5.76 MJ reach the water in an hour. Double the area or double the time means double the heat.

**3. Temperature.** How much the water warms is set by the [[waermekapazitaet|specific heat capacity]]: one kilogram of water needs 4190 J for 1 K. The 200 kg tank needs 200 · 4190 J = 838,000 J for every kelvin. The larger the mass, the slower the water warms – a bucket would be hot in minutes, a tank takes hours.

Since Q grows with area and time while c and m are fixed: **ΔT is proportional to A and to t.** If you double the area, the temperature rise ΔT doubles, not the temperature itself. With 2 m² and 2 hours it is 21.9 °C (ΔT = 6.9 K), with 4 m² and 2 hours 28.7 °C (ΔT = 13.7 K).

**The other half** of the solar energy is not lost; it is reflected or given off as heat to the air and the roof.

**Limits of the model:** the readout assumes a constant 800 W/m², a fixed efficiency and a tank without heat loss. Real systems deliver much less on cloudy days, lose heat to the surroundings, and the hotter the collector gets, the more heat it gives off.`
  },
  formula: {
    intro: {
      de: 'Zuerst die Wärme, die der Kollektor ans Wasser abgibt, dann die Erwärmung, die diese Wärme bewirkt.',
      zh: '先算集热器交给水的热量，再算这些热量使水升温多少。',
      en: 'First the heat the collector gives the water, then the warming this heat causes.'
    },
    eq: 'Q = η · E · A · t     ΔT = Q / (c · m)',
    read: {
      de: 'Wärme gleich Wirkungsgrad mal Bestrahlungsstärke mal Fläche mal Zeit. Temperaturanstieg gleich Wärme durch (spezifische Wärmekapazität mal Masse).',
      zh: '热量等于效率乘辐照度乘面积乘时间。温度升高量等于热量除以（比热容乘质量）。',
      en: 'heat equals efficiency times irradiance times area times time. Temperature rise equals heat divided by (specific heat capacity times mass).'
    },
    symbols: [
      ['Q', { de: 'Wärme in Joule (J)', zh: '热量，单位焦耳（J）', en: 'heat in joules (J)' }],
      ['η', { de: 'Wirkungsgrad (hier 0,5 = 50 %)', zh: '效率（这里 0.5 = 50 %）', en: 'efficiency (here 0.5 = 50 %)' }],
      ['E', { de: 'Bestrahlungsstärke in W/m² (hier 800 W/m²)', zh: '辐照度，单位 W/m²（这里 800 W/m²）', en: 'irradiance in W/m² (here 800 W/m²)' }],
      ['A', { de: 'Kollektorfläche in m²', zh: '集热器面积，单位 m²', en: 'collector area in m²' }],
      ['t', { de: 'Zeit in Sekunden (s); 1 h = 3600 s', zh: '时间，单位秒（s）；1 h = 3600 s', en: 'time in seconds (s); 1 h = 3600 s' }],
      ['c', { de: 'spezifische Wärmekapazität in J/(kg · K); Wasser 4190', zh: '比热容，单位 J/(kg · K)；水为 4190', en: 'specific heat capacity in J/(kg · K); water 4190' }],
      ['m', { de: 'Masse des Wassers in kg (hier 200 kg)', zh: '水的质量，单位 kg（这里 200 kg）', en: 'mass of the water in kg (here 200 kg)' }],
      ['ΔT', { de: 'Temperaturanstieg in Kelvin (K)', zh: '温度升高量，单位开尔文（K）', en: 'temperature rise in kelvin (K)' }]
    ],
    example: {
      de: `Kollektor mit 4 m², 5 Sonnenstunden:

Q = 0,5 · 800 W/m² · 4 m² · 18 000 s = 28 800 000 J = **28,8 MJ** (5 h = 5 · 3600 s = 18 000 s).

ΔT = 28 800 000 J : (4190 J/(kg · K) · 200 kg) = 28 800 000 : 838 000 K ≈ **34,4 K**.

Endtemperatur: 15 °C + 34,4 K = **49,4 °C** – genau die Anzeige im Labor.

Umgekehrt (zweiter Auftrag): Für 50 °C braucht man ΔT = 35 K, also Q = 35 K · 838 000 J/K ≈ 29,3 MJ. Ein Quadratmeter liefert in 4 Stunden 0,5 · 800 W · 14 400 s = 5,76 MJ. Dann ist A = 29,3 : 5,76 ≈ 5,1 m² – also mindestens **6 m²**, denn der Regler springt in ganzen Quadratmetern.`,
      zh: `集热器 4 m²，日照 5 小时：

Q = 0.5 · 800 W/m² · 4 m² · 18 000 s = 28 800 000 J = **28.8 MJ**（5 h = 5 · 3600 s = 18 000 s）。

ΔT = 28 800 000 J ÷ (4190 J/(kg · K) · 200 kg) = 28 800 000 ÷ 838 000 K ≈ **34.4 K**。

末温：15 °C + 34.4 K = **49.4 °C**——正是实验室的读数。

反过来（第二个任务）：要达到 50 °C，需要 ΔT = 35 K，即 Q = 35 K · 838 000 J/K ≈ 29.3 MJ。每平方米 4 小时提供 0.5 · 800 W · 14 400 s = 5.76 MJ。于是 A = 29.3 ÷ 5.76 ≈ 5.1 m²——所以至少要 **6 m²**，因为滑块只能按整平方米调。`,
      en: `Collector with 4 m², 5 hours of sunshine:

Q = 0.5 · 800 W/m² · 4 m² · 18,000 s = 28,800,000 J = **28.8 MJ** (5 h = 5 · 3600 s = 18,000 s).

ΔT = 28,800,000 J ÷ (4190 J/(kg · K) · 200 kg) = 28,800,000 ÷ 838,000 K ≈ **34.4 K**.

Final temperature: 15 °C + 34.4 K = **49.4 °C** – exactly the lab readout.

The other way round (second task): for 50 °C you need ΔT = 35 K, so Q = 35 K · 838,000 J/K ≈ 29.3 MJ. One square metre delivers 0.5 · 800 W · 14,400 s = 5.76 MJ in 4 hours. Then A = 29.3 ÷ 5.76 ≈ 5.1 m² – so at least **6 m²**, because the control moves in whole square metres.`
    },
    deeper: {
      de: 'Warum ist Wasser ein so guter Wärmespeicher? Mit 4190 J/(kg · K) hat Wasser eine ungewöhnlich hohe spezifische Wärmekapazität. Dieselben 838 000 J würden 200 kg Eisen (c ≈ 450 J/(kg · K)) um rund 9,3 K erwärmen, 200 kg Wasser nur um 1 K. Wasser kann also bei gleicher Masse und gleichem Temperaturanstieg viel mehr Wärme speichern – und es ist billig, ungiftig und lässt sich leicht durch Rohre pumpen.',
      zh: '水为什么是这么好的储热介质？水的比热容 4190 J/(kg · K) 异常地高。同样的 838 000 J 能让 200 kg 铁（c ≈ 450 J/(kg · K)）升温约 9.3 K，而 200 kg 水只升高 1 K。质量相同、升温相同时，水能储存多得多的热量——而且水便宜、无毒，容易用管子输送。',
      en: 'Why is water such a good heat store? With 4190 J/(kg · K) water has an unusually high specific heat capacity. The same 838,000 J would warm 200 kg of iron (c ≈ 450 J/(kg · K)) by about 9.3 K, but 200 kg of water by only 1 K. For the same mass and the same temperature rise, water stores far more heat – and it is cheap, non-toxic and easy to pump through pipes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Fläche – doppelt so heiß: 15 °C werden zu 30 °C.“', zh: '“面积加倍，温度就加倍：15 °C 变成 30 °C。”', en: '"Double the area – twice as hot: 15 °C becomes 30 °C."' },
      fix: {
        de: 'Verdoppelt wird der Temperatur**anstieg** ΔT, nicht die Temperatur. Das Wasser startet bei 15 °C; nur das, was darüber liegt, wächst mit Fläche und Zeit.',
        zh: '加倍的是温度**升高量** ΔT，而不是温度。水从 15 °C 开始，只有高出的那部分随面积和时间增长。',
        en: 'It is the temperature **rise** ΔT that doubles, not the temperature. The water starts at 15 °C; only the part above that grows with area and time.'
      }
    },
    {
      claim: { de: '„Die Sonne liefert 800 W pro m², also kommt das alles im Wasser an.“', zh: '“太阳每平方米提供 800 W，所以这些全都到了水里。”', en: '"The Sun delivers 800 W per m², so all of that reaches the water."' },
      fix: {
        de: 'Im Modell kommt nur die Hälfte an (Wirkungsgrad 50 %), also 400 W pro Quadratmeter. Der Rest wird reflektiert oder als Wärme an die Umgebung abgegeben. Wer mit 800 W rechnet, erhält doppelt so viel Wärme und eine viel zu hohe Temperatur.',
        zh: '模型中只有一半到达水中（效率 50 %），即每平方米 400 W。其余的被反射或以热的形式散失到周围。按 800 W 计算，得到的热量会多一倍，水温也会高得多。',
        en: 'In the model only half arrives (efficiency 50 %), so 400 W per square metre. The rest is reflected or lost as heat to the surroundings. If you calculate with 800 W you get twice the heat and a far too high temperature.'
      }
    },
    {
      claim: { de: '„Viel Wärme heißt hohe Temperatur.“', zh: '“热量多，温度就高。”', en: '"A lot of heat means a high temperature."' },
      fix: {
        de: 'Wärme und Temperatur sind verschiedene Größen. 28,8 MJ erwärmen 200 kg Wasser um 34,4 K; dieselbe Wärme würde 2 kg Wasser um 3440 K erwärmen – rechnerisch, denn das Wasser würde längst verdampfen. Wie stark sich ein Körper erwärmt, hängt von seiner Masse und seinem Stoff ab.',
        zh: '热量和温度是不同的量。28.8 MJ 使 200 kg 水升温 34.4 K；同样的热量对 2 kg 水按公式会算出 3440 K 的升温——这只是计算结果，实际上水早就汽化了。物体升温多少，取决于它的质量和物质种类。',
        en: 'Heat and temperature are different quantities. 28.8 MJ warm 200 kg of water by 34.4 K; the same heat would give 2 kg of water a rise of 3440 K on paper – only on paper, because the water would long since have evaporated. How much a body warms depends on its mass and its material.'
      }
    },
    {
      claim: { de: '„Nach 4 Stunden ist die Temperatur 4-mal so hoch wie nach 1 Stunde.“', zh: '“4 小时后的温度是 1 小时后的 4 倍。”', en: '"After 4 hours the temperature is 4 times as high as after 1 hour."' },
      fix: {
        de: 'Auch hier wächst nur ΔT proportional zur Zeit: nach 1 h sind es 6,9 K mehr, nach 4 h 27,5 K mehr. Die Temperaturen sind 21,9 °C und 42,5 °C – nicht das Vierfache.',
        zh: '这里同样只有 ΔT 与时间成正比：1 小时后多 6.9 K，4 小时后多 27.5 K。温度分别是 21.9 °C 和 42.5 °C——不是 4 倍。',
        en: 'Here too only ΔT is proportional to time: after 1 h it is 6.9 K more, after 4 h 27.5 K more. The temperatures are 21.9 °C and 42.5 °C – not four times as much.'
      }
    }
  ],
  life: {
    de: `**Warmwasser vom Dach:** Auf Häusern liegen Kollektoren, durch deren Rohre eine Flüssigkeit zum Speicher im Keller gepumpt wird. Für einen Haushalt reichen oft einige Quadratmeter – genau der Bereich, den du im Labor eingestellt hast.

**Wetter und Jahreszeit:** Die Bestrahlungsstärke ist nicht immer 800 W/m². Bei Bewölkung oder im Winter kommt viel weniger an. Fällt sie auf 200 W/m², braucht derselbe Kollektor die vierfache Zeit für dieselbe Erwärmung. Deshalb haben die Anlagen meist noch einen zweiten Wärmeerzeuger als Reserve.

**Der Speicher:** Weil Wasser so viel Wärme aufnimmt, kann der Speicher die Wärme vom sonnigen Nachmittag bis zum Abend aufbewahren. Dafür muss er gut gedämmt sein.

Im nächsten Experiment, „Duschen oder Baden: Energie für warmes Wasser“, rechnest du mit derselben Formel Q = c · m · ΔT, wie viel Energie ein warmes Bad oder eine Dusche wirklich braucht.`,
    zh: `**屋顶上的热水：** 房子的屋顶上装着集热器，一种液体在管子里被泵送到地下室的水箱。一户人家往往只需要几平方米——正是你在实验室里设定的范围。

**天气与季节：** 辐照度并不总是 800 W/m²。阴天或冬天到达的少得多。如果降到 200 W/m²，同一集热器要达到同样的升温需要四倍的时间。所以这类设备通常还有第二个热源作后备。

**水箱：** 水能吸收这么多热，所以水箱可以把晴朗下午的热量保存到晚上。前提是保温要好。

在下一个实验“淋浴还是泡澡：热水的能量”中，你要用同一个公式 Q = c · m · ΔT 算出一次泡澡或淋浴到底需要多少能量。`,
    en: `**Hot water from the roof:** houses have collectors on the roof; a liquid is pumped through their pipes to the tank in the cellar. For one household a few square metres are often enough – exactly the range you set in the lab.

**Weather and season:** the irradiance is not always 800 W/m². With clouds or in winter much less arrives. If it falls to 200 W/m², the same collector needs four times as long for the same warming. That is why such systems usually have a second heat source as a backup.

**The tank:** because water takes in so much heat, the tank can keep the heat of a sunny afternoon until the evening. For that it must be well insulated.

In the next experiment, "Shower or bath: energy for hot water", you use the same formula Q = c · m · ΔT to work out how much energy a warm bath or a shower really needs.`
  },
  quiz: [
    {
      q: { de: 'Ein Kollektor von 3 m² nimmt bei 400 W pro m² Nutzleistung 2 Stunden lang Wärme auf (Wasser im Speicher, keine Verluste). Wie viel Wärme ist das?', zh: '一个 3 m² 的集热器，每平方米有效功率 400 W，吸热 2 小时（水箱中的水，无热损失）。这是多少热量？', en: 'A 3 m² collector absorbs heat for 2 hours at a useful power of 400 W per m² (water in a tank, no losses). How much heat is that?' },
      options: [
        { de: 'etwa 8,6 MJ', zh: '约 8.6 MJ', en: 'about 8.6 MJ' },
        { de: 'etwa 2,4 kJ', zh: '约 2.4 kJ', en: 'about 2.4 kJ' },
        { de: 'etwa 1,2 MJ', zh: '约 1.2 MJ', en: 'about 1.2 MJ' },
        { de: 'etwa 4,3 MJ', zh: '约 4.3 MJ', en: 'about 4.3 MJ' }
      ],
      answer: 0,
      explain: { de: 'Leistung: 400 W · 3 = 1200 W. Zeit: 2 h = 7200 s. Q = 1200 W · 7200 s = 8 640 000 J ≈ 8,6 MJ. Wer die Stunden nicht in Sekunden umrechnet, landet bei 2,4 kJ.', zh: '功率：400 W · 3 = 1200 W。时间：2 h = 7200 s。Q = 1200 W · 7200 s = 8 640 000 J ≈ 8.6 MJ。没有把小时换成秒，就会得到 2.4 kJ。', en: 'Power: 400 W · 3 = 1200 W. Time: 2 h = 7200 s. Q = 1200 W · 7200 s = 8,640,000 J ≈ 8.6 MJ. If you do not convert the hours to seconds you end up at 2.4 kJ.' }
    },
    {
      q: { de: 'Im Labor: 200 L Wasser starten bei 15 °C. Der Kollektor liefert eine Stunde lang 5,76 MJ ans Wasser. Wie warm ist das Wasser danach (ohne Verluste)?', zh: '在实验室中：200 L 水从 15 °C 开始。集热器一小时内向水提供 5.76 MJ。之后水温是多少（无损失）？', en: 'In the lab: 200 L of water start at 15 °C. The collector gives 5.76 MJ to the water in one hour. How warm is the water afterwards (no losses)?' },
      options: [
        { de: 'etwa 21,9 °C', zh: '约 21.9 °C', en: 'about 21.9 °C' },
        { de: 'etwa 6,9 °C', zh: '约 6.9 °C', en: 'about 6.9 °C' },
        { de: 'etwa 35,6 °C', zh: '约 35.6 °C', en: 'about 35.6 °C' },
        { de: 'etwa 15,0 °C', zh: '约 15.0 °C', en: 'about 15.0 °C' }
      ],
      answer: 0,
      explain: { de: 'ΔT = 5 760 000 J : 838 000 J/K ≈ 6,9 K. Die Endtemperatur ist 15 °C + 6,9 K = 21,9 °C. Die 6,9 sind nur der Anstieg, nicht die Temperatur.', zh: 'ΔT = 5 760 000 J ÷ 838 000 J/K ≈ 6.9 K。末温是 15 °C + 6.9 K = 21.9 °C。6.9 只是升高量，不是温度。', en: 'ΔT = 5,760,000 J ÷ 838,000 J/K ≈ 6.9 K. The final temperature is 15 °C + 6.9 K = 21.9 °C. The 6.9 is only the rise, not the temperature.' }
    },
    {
      q: { de: 'Der Kollektor im Labor hat 2 m² und liefert in 3 Stunden einen Temperaturanstieg von etwa 10,3 K. Er wird bei gleicher Sonne durch einen mit 6 m² ersetzt. Wie groß ist der Anstieg nach 3 Stunden?', zh: '实验室里的集热器为 2 m²，3 小时内水温升高约 10.3 K。在同样日照下换成 6 m² 的集热器。3 小时后升高多少？', en: 'The lab collector has 2 m² and gives a temperature rise of about 10.3 K in 3 hours. With the same sunshine it is replaced by one of 6 m². How big is the rise after 3 hours?' },
      options: [
        { de: 'etwa 31 K', zh: '约 31 K', en: 'about 31 K' },
        { de: 'etwa 10 K', zh: '约 10 K', en: 'about 10 K' },
        { de: 'etwa 20 K', zh: '约 20 K', en: 'about 20 K' },
        { de: 'etwa 93 K', zh: '约 93 K', en: 'about 93 K' }
      ],
      answer: 0,
      explain: { de: 'ΔT ist proportional zur Fläche: dreifache Fläche, dreifacher Anstieg, also 3 · 10,3 K ≈ 31 K. Die Endtemperatur wäre dann 15 °C + 31 K = 46 °C.', zh: 'ΔT 与面积成正比：面积三倍，升高量也是三倍，即 3 · 10.3 K ≈ 31 K。末温为 15 °C + 31 K = 46 °C。', en: 'ΔT is proportional to the area: three times the area, three times the rise, so 3 · 10.3 K ≈ 31 K. The final temperature would be 15 °C + 31 K = 46 °C.' }
    }
  ],
  ledger: [
    { v: 400, calc: () => 0.5 * 800, note: 'useful power per m² in W' },
    { v: 1600, calc: () => 0.5 * 800 * 4, note: 'useful power at 4 m² in W' },
    { v: 5.76, calc: () => 0.5 * 800 * 4 * 3600 / 1e6, note: 'heat per hour at 4 m² in MJ' },
    { v: 5760000, calc: () => 0.5 * 800 * 4 * 3600, note: 'heat per hour at 4 m² in J' },
    { v: 838000, calc: () => 200 * 4190, note: 'c·m in J/K' },
    { v: 838, calc: () => 200 * 4190 / 1000, note: 'c·m in kJ/K' },
    { v: 6.9, calc: () => 0.5 * 800 * 4 * 3600 / (200 * 4190), note: 'ΔT per hour at 4 m² in K' },
    { v: 13.7, calc: () => 0.5 * 800 * 4 * 3600 * 2 / (200 * 4190), note: 'ΔT at 4 m², 2 h' },
    { v: 21.9, calc: () => 15 + 0.5 * 800 * 4 * 3600 / (200 * 4190), note: 'T at 4 m², 1 h' },
    { v: 28.7, calc: () => 15 + 0.5 * 800 * 4 * 3600 * 2 / (200 * 4190), note: 'T at 4 m², 2 h' },
    { v: 35.6, calc: () => 15 + 0.5 * 800 * 4 * 3600 * 3 / (200 * 4190), note: 'T at 4 m², 3 h' },
    { v: 42.5, calc: () => 15 + 0.5 * 800 * 4 * 3600 * 4 / (200 * 4190), note: 'T at 4 m², 4 h' },
    { v: 49.4, calc: () => 15 + 0.5 * 800 * 4 * 3600 * 5 / (200 * 4190), note: 'T at 4 m², 5 h' },
    { v: 5.8, calc: () => 0.5 * 800 * 4 * 3600 / 1e6, note: 'Q at 1 h (1 decimal)' },
    { v: 11.5, calc: () => 0.5 * 800 * 4 * 3600 * 2 / 1e6, note: 'Q at 2 h' },
    { v: 17.3, calc: () => 0.5 * 800 * 4 * 3600 * 3 / 1e6, note: 'Q at 3 h' },
    { v: 23.0, calc: () => 0.5 * 800 * 4 * 3600 * 4 / 1e6, note: 'Q at 4 h' },
    { v: 28.8, calc: () => 0.5 * 800 * 4 * 3600 * 5 / 1e6, note: 'Q at 4 m², 5 h in MJ' },
    { v: 28800000, calc: () => 0.5 * 800 * 4 * 18000, note: 'Q at 4 m², 5 h in J' },
    { v: 18000, calc: () => 5 * 3600, note: '5 h in s' },
    { v: 34.4, calc: () => 0.5 * 800 * 4 * 18000 / (200 * 4190), note: 'ΔT at 4 m², 5 h in K' },
    { v: 27.5, calc: () => 0.5 * 800 * 4 * 3600 * 4 / (200 * 4190), note: 'ΔT at 4 m², 4 h in K' },
    { v: 56.2, calc: () => 15 + 0.5 * 800 * 6 * 3600 * 4 / (200 * 4190), note: 'T at 6 m², 4 h' },
    { v: 35, calc: () => 50 - 15, note: 'needed ΔT in K' },
    { v: 29.3, calc: () => 35 * 838000 / 1e6, note: 'needed Q in MJ' },
    { v: 14400, calc: () => 4 * 3600, note: '4 h in s' },
    { v: 5.1, calc: () => 35 * 838000 / 1e6 / 5.76, note: 'needed area in m²' },
    { v: 21.9, calc: () => 15 + 0.5 * 800 * 2 * 3600 * 2 / (200 * 4190), note: 'T at 2 m², 2 h' },
    { v: 6.9, calc: () => 0.5 * 800 * 2 * 3600 * 2 / (200 * 4190), note: 'ΔT at 2 m², 2 h in K' },
    { v: 9.3, calc: () => 838000 / (200 * 450), approx: true, note: 'iron: 838 kJ warm 200 kg by (K)' },
    { v: 3440, calc: () => 28800000 / (4190 * 2), approx: true, note: '28.8 MJ on 2 kg water in K' },
    { v: 1200, calc: () => 400 * 3, note: 'quiz 1 power in W' },
    { v: 7200, calc: () => 2 * 3600, note: 'quiz 1 time in s' },
    { v: 8640000, calc: () => 1200 * 7200, note: 'quiz 1 Q in J' },
    { v: 8.6, calc: () => 1200 * 7200 / 1e6, note: 'quiz 1 Q in MJ' },
    { v: 10.3, calc: () => 0.5 * 800 * 2 * 3600 * 3 / (200 * 4190), note: 'ΔT at 2 m², 3 h in K' },
    { v: 31, calc: () => 3 * 10.3, approx: true, note: 'quiz 3 ΔT at 6 m²' },
    { v: 46, calc: () => 15 + 31, note: "quiz 3 final T" }
  ]
});
