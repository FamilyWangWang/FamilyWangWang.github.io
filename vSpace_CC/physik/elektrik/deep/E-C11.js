/* E-C11 · Wissen: Akkus – Kapazität und Energie / 电池：容量与能量 / Batteries: capacity and energy */
Lab.deep({
  id: 'E-C11',
  lead: {
    de: 'Die [[akkukapazitaet|Kapazität]] Q in Amperestunden sagt nur, wie viel [[ladung|Ladung]] ein Akku abgeben kann. Wie viel [[energie|Energie]] er speichert, erfährst du erst mit der Spannung: **W = U · Q**. Und wie lange ein Gerät damit läuft, folgt aus **t = W / P**.',
    zh: '以安时为单位的[[akkukapazitaet|容量]] Q 只说明电池能放出多少[[ladung|电荷]]。要知道它储存了多少[[energie|能量]]，还得知道电压：**W = U · Q**。用电器能用多久，则由 **t = W / P** 得出。',
    en: 'The [[akkukapazitaet|capacity]] Q in ampere-hours only tells you how much [[ladung|charge]] a battery can deliver. How much [[energie|energy]] it stores you learn only with the voltage: **W = U · Q**. And how long a device runs on it follows from **t = W / P**.'
  },
  seen: {
    de: `Im Labor siehst du einen Akku als 3D-Modell. Darüber steht seine Beschriftung, etwa „3,7 V · 4 Ah“. Ein grüner Balken wird umso länger, je mehr Energie gespeichert ist; die Skala reicht von 0 bis 720 Wh. Darunter zeigt die Anzeige die Laufzeit beim eingestellten Verbraucher.

Zuerst hast du einen Handyakku eingestellt: 3,7 V, 4 Ah, Verbraucher 2 W. Das Labor zeigt W = 3,7 V · 4 Ah = 14,8 Wh und eine Laufzeit von 7,4 h.

Dann kam die Vorhersage: Derselbe Akku mit **doppelter Kapazität**, also 8 Ah, bei gleicher Spannung und gleichem Verbraucher (2 W). Das Labor zeigt hier statt der Energie nur ein Fragezeichen; die Antwort rechnest du selbst: Die Energie verdoppelt sich auf W = 3,7 V · 8 Ah = 29,6 Wh, die Laufzeit auf 14,8 h. Die Spannung hat sich ja nicht geändert.

Zuletzt hast du einen E-Bike-Akku eingestellt: 36 V, 14 Ah, Motor 250 W. Zum Vergleich:

<table><tr><th></th><th>U</th><th>Q</th><th>W = U · Q</th><th>P</th></tr><tr><td>Handy</td><td>3,7 V</td><td>4 Ah</td><td>14,8 Wh</td><td>2 W</td></tr><tr><td>Handy, doppelte Kapazität</td><td>3,7 V</td><td>8 Ah</td><td>29,6 Wh</td><td>2 W</td></tr><tr><td>E-Bike</td><td>36 V</td><td>14 Ah</td><td>504 Wh</td><td>250 W</td></tr></table>

Der E-Bike-Akku hat nur das 3,5-Fache der Amperestunden des Handyakkus, speichert aber etwa das 34-Fache der Energie. Der Grund ist die fast zehnmal höhere Spannung. Bei 250 W zeigt das Labor eine Laufzeit von etwa 2 h.`,
    zh: `在实验室里你看到一个电池的 3D 模型。上方标着它的参数，例如“3.7 V · 4 Ah”。储存的能量越多，绿色的条就越长；刻度从 0 到 720 Wh。下方的显示给出在所设用电器下的使用时间。

首先你设置了一个手机电池：3.7 V、4 Ah，用电器 2 W。实验室显示 W = 3.7 V · 4 Ah = 14.8 Wh，使用时间 7.4 h。

接着是预测：同一个电池，**容量加倍**，即 8 Ah，电压和用电器（2 W）不变。实验室这里只显示一个问号，不给出能量；答案要自己算：能量加倍到 W = 3.7 V · 8 Ah = 29.6 Wh，使用时间加倍到 14.8 h。电压并没有变。

最后你设置了一个电动自行车电池：36 V、14 Ah，电机 250 W。对比如下：

<table><tr><th></th><th>U</th><th>Q</th><th>W = U · Q</th><th>P</th></tr><tr><td>手机</td><td>3.7 V</td><td>4 Ah</td><td>14.8 Wh</td><td>2 W</td></tr><tr><td>手机，容量加倍</td><td>3.7 V</td><td>8 Ah</td><td>29.6 Wh</td><td>2 W</td></tr><tr><td>电动自行车</td><td>36 V</td><td>14 Ah</td><td>504 Wh</td><td>250 W</td></tr></table>

电动自行车电池的安时数只有手机电池的 3.5 倍，储存的能量却约是 34 倍。原因是它的电压差不多高出近十倍。用 250 W 时，实验室显示的使用时间约为 2 h。`,
    en: `In the lab you see a battery as a 3D model. Its label sits above it, for example "3.7 V · 4 Ah". A green bar gets longer the more energy is stored; the scale runs from 0 to 720 Wh. Below it, the display shows the running time for the consumer you have set.

First you set up a phone battery: 3.7 V, 4 Ah, consumer 2 W. The lab shows W = 3.7 V · 4 Ah = 14.8 Wh and a running time of 7.4 h.

Then came the prediction: the same battery with **double the capacity**, so 8 Ah, with the same voltage and the same consumer (2 W). Here the lab shows only a question mark instead of the energy; you work out the answer yourself: the energy doubles to W = 3.7 V · 8 Ah = 29.6 Wh, the running time to 14.8 h. The voltage has not changed, after all.

Finally you set up an e-bike battery: 36 V, 14 Ah, motor 250 W. For comparison:

<table><tr><th></th><th>U</th><th>Q</th><th>W = U · Q</th><th>P</th></tr><tr><td>phone</td><td>3.7 V</td><td>4 Ah</td><td>14.8 Wh</td><td>2 W</td></tr><tr><td>phone, double capacity</td><td>3.7 V</td><td>8 Ah</td><td>29.6 Wh</td><td>2 W</td></tr><tr><td>e-bike</td><td>36 V</td><td>14 Ah</td><td>504 Wh</td><td>250 W</td></tr></table>

The e-bike battery has only 3.5 times the ampere-hours of the phone battery, yet it stores about 34 times the energy. The reason is the voltage, almost ten times higher. At 250 W the lab shows a running time of about 2 h.`
  },
  why: {
    de: `Strom ist Ladung pro Zeit. Fließt ein Strom I eine Zeit t lang, ist die Ladung Q = I · t. Eine Amperestunde ist also die Ladung, die bei 1 A in einer Stunde durch den Stromkreis fließt: 1 Ah = 1 A · 3600 s = 3600 C. Die Angabe „4000 mAh“ auf einem Handyakku nennt daher eine **Ladung** – genauer: wie viel Ladung der Akku bis zum Leerwerden abgeben kann. Das sind 4 Ah.

Aber wie viel Arbeit diese Ladung verrichten kann, hängt von der Spannung ab. Die Spannung gibt an, wie viel Energie jede Einheit Ladung mitbringt. Ein Vergleich: Zwei Wassertanks haben dieselbe Wassermenge. Fließt das Wasser aus 30 m Höhe herab, kann es viel mehr Arbeit leisten als aus 3 m Höhe. Die Wassermenge entspricht der Ladung, die Fallhöhe der Spannung. Darum multiplizierst du beide: Energie = Spannung · Ladung.

Hier ist ein zweiter Schritt wichtig. Die Energie erhältst du in Wattstunden, wenn du Volt mit Amperestunden multiplizierst, weil 1 V · 1 A = 1 W und 1 W über eine Stunde gerade 1 Wh ist. In Joule: 1 Wh = 3600 J. Wattstunden sind also nur eine bequeme Einheit, ähnlich der [[kilowattstunde]] auf der Stromrechnung; 1000 Wh sind 1 kWh.

Die Laufzeit folgt aus der [[leistung|Leistung]]: Ein Gerät mit 2 W verbraucht in jeder Stunde 2 Wh. Ist der Vorrat 14,8 Wh groß, reicht er für 14,8 : 2 = 7,4 Stunden. Je größer der Verbraucher, desto schneller ist der Vorrat weg.

Darum taugen Amperestunden nur zum Vergleich von Akkus **mit gleicher Spannung**. Wer Akkus mit verschiedenen Spannungen vergleicht, rechnet erst in Wattstunden um.`,
    zh: `电流是单位时间内的电荷。电流 I 流动时间 t，电荷为 Q = I · t。一安时就是 1 A 的电流流过电路一小时的电荷：1 Ah = 1 A · 3600 s = 3600 C。因此手机电池上的“4000 mAh”给出的是一个**电荷量**——准确地说，是电池在用完之前能放出的电荷量。也就是 4 Ah。

但这些电荷能做多少功，取决于电压。电压说明每单位电荷带有多少能量。打个比方：两个水箱的水量相同。水从 30 m 高处落下，比从 3 m 高处落下能做的功多得多。水量相当于电荷，落差相当于电压。所以要把两者相乘：能量 = 电压 · 电荷。

这里还有一个要点。把伏特乘以安时，得到的能量单位就是瓦时，因为 1 V · 1 A = 1 W，而 1 W 持续一小时恰好是 1 Wh。换成焦耳：1 Wh = 3600 J。瓦时只是一个方便的单位，和电费单上的[[kilowattstunde]]类似；1000 Wh 就是 1 kWh。

使用时间由[[leistung]]得出：2 W 的用电器每小时消耗 2 Wh。储备有 14.8 Wh，就够用 14.8 ÷ 2 = 7.4 小时。用电器功率越大，储备消耗得越快。

所以安时数只适合比较**电压相同**的电池。要比较电压不同的电池，先换算成瓦时。`,
    en: `Current is charge per time. If a current I flows for a time t, the charge is Q = I · t. One ampere-hour is the charge that flows through the circuit at 1 A in one hour: 1 Ah = 1 A · 3600 s = 3600 C. The label "4000 mAh" on a phone battery therefore names a **charge** – more precisely, how much charge the battery can deliver until it is empty. That is 4 Ah.

But how much work this charge can do depends on the voltage. The voltage says how much energy each unit of charge carries. A comparison: two water tanks hold the same amount of water. Water falling from 30 m can do far more work than from 3 m. The amount of water corresponds to the charge, the height of the fall to the voltage. That is why you multiply the two: energy = voltage · charge.

One more point matters here. You get the energy in watt-hours when you multiply volts by ampere-hours, because 1 V · 1 A = 1 W, and 1 W over one hour is exactly 1 Wh. In joules: 1 Wh = 3600 J. Watt-hours are just a convenient unit, similar to the [[kilowattstunde]] on your electricity bill; 1000 Wh are 1 kWh.

The running time follows from the [[leistung|power]]: a device of 2 W uses 2 Wh in every hour. If the store is 14.8 Wh, it lasts 14.8 / 2 = 7.4 hours. The bigger the consumer, the faster the store is gone.

So ampere-hours are only good for comparing batteries **of the same voltage**. To compare batteries of different voltages, convert to watt-hours first.`
  },
  formula: {
    intro: {
      de: 'Zwei Schritte: erst die gespeicherte Energie, dann die Laufzeit. Beide Formeln gelten, wenn die Spannung und die Leistung des Verbrauchers während der ganzen Zeit gleich bleiben und die gesamte gespeicherte Energie nutzbar ist – so wie im Labor. Q ist hier die Kapazität (Ladung in Ah), W die Energie (in Wh): Das sind verschiedene Größen.',
      zh: '分两步：先算储存的能量，再算使用时间。两个公式都要求电压和用电器的功率在整段时间里保持不变，并且储存的能量可以全部用上——实验室里就是这样。这里 Q 是容量（电荷，单位 Ah），W 是能量（单位 Wh），两者是不同的量。',
      en: 'Two steps: first the stored energy, then the running time. Both formulas hold when the voltage and the consumer\'s power stay the same throughout and all the stored energy can be used – as in the lab. Here Q is the capacity (charge, in Ah) and W the energy (in Wh): these are different quantities.'
    },
    eq: 'W = U · Q   und   t = W / P',
    read: {
      de: 'Energie gleich Spannung mal Kapazität; Laufzeit gleich Energie durch Leistung.',
      zh: '能量等于电压乘以容量；使用时间等于能量除以功率。',
      en: 'energy equals voltage times capacity; running time equals energy divided by power.'
    },
    symbols: [
      ['W', { de: 'gespeicherte Energie in Wattstunden (Wh); 1 Wh = 3600 J', zh: '储存的能量，单位瓦时（Wh）；1 Wh = 3600 J', en: 'stored energy in watt-hours (Wh); 1 Wh = 3600 J' }],
      ['U', { de: 'Spannung des Akkus in Volt (V)', zh: '电池电压，单位伏特（V）', en: 'voltage of the battery in volts (V)' }],
      ['Q', { de: 'Kapazität in Amperestunden (Ah); 1000 mAh = 1 Ah', zh: '容量，单位安时（Ah）；1000 mAh = 1 Ah', en: 'capacity in ampere-hours (Ah); 1000 mAh = 1 Ah' }],
      ['P', { de: 'Leistung des Verbrauchers in Watt (W)', zh: '用电器功率，单位瓦特（W）', en: 'power of the consumer in watts (W)' }],
      ['t', { de: 'Laufzeit in Stunden (h)', zh: '使用时间，单位小时（h）', en: 'running time in hours (h)' }]
    ],
    example: {
      de: `Handyakku: W = 3,7 V · 4 Ah = **14,8 Wh**. Bei P = 2 W ist t = 14,8 Wh : 2 W = **7,4 h**.

E-Bike-Akku: W = 36 V · 14 Ah = **504 Wh**. Bei 250 W ist t = 504 Wh : 250 W ≈ 2 h (genau 2,016 h, das Labor zeigt „2 h“).

Umgekehrt: Wie viel Leistung darf ein Gerät höchstens haben, damit der Handyakku 14,8 h reicht? P = W : t = 14,8 Wh : 14,8 h = 1 W.

Der Einheitencheck: Wh : W = h. Die Wattstunden kürzen sich mit den Watt zu Stunden.`,
      zh: `手机电池：W = 3.7 V · 4 Ah = **14.8 Wh**。P = 2 W 时 t = 14.8 Wh ÷ 2 W = **7.4 h**。

电动自行车电池：W = 36 V · 14 Ah = **504 Wh**。250 W 时 t = 504 Wh ÷ 250 W ≈ 2 h（准确为 2.016 h，实验室显示“2 h”）。

反过来：要让手机电池用 14.8 h，用电器功率最多多大？P = W ÷ t = 14.8 Wh ÷ 14.8 h = 1 W。

单位检查：Wh ÷ W = h。瓦时与瓦约去后剩下小时。`,
      en: `Phone battery: W = 3.7 V · 4 Ah = **14.8 Wh**. At P = 2 W, t = 14.8 Wh / 2 W = **7.4 h**.

E-bike battery: W = 36 V · 14 Ah = **504 Wh**. At 250 W, t = 504 Wh / 250 W ≈ 2 h (exactly 2.016 h, the lab shows "2 h").

The other way round: what is the most power a device may have so that the phone battery lasts 14.8 h? P = W / t = 14.8 Wh / 14.8 h = 1 W.

Unit check: Wh / W = h. The watt-hours and watts cancel to leave hours.`
    },
    deeper: {
      de: 'Warum multipliziert man eine Ladung mit einer Spannung und bekommt Energie? Die Spannung ist definiert als Energie pro Ladung: U = W / Q. Mit Q = 14 400 C (das sind 4 Ah) und U = 3,7 V erhältst du W = 3,7 V · 14 400 C = 53 280 J. Geteilt durch 3600 J pro Wh ergibt das wieder 14,8 Wh. Beachte: Im echten Akku sinkt die Spannung beim Entladen etwas, die Angaben auf dem Etikett sind Nennwerte. Das Labor rechnet mit einem festen Wert.',
      zh: '为什么电荷乘以电压会得到能量？因为电压的定义就是单位电荷的能量：U = W / Q。取 Q = 14 400 C（即 4 Ah）、U = 3.7 V，得 W = 3.7 V · 14 400 C = 53 280 J。再除以每瓦时 3600 J，又得到 14.8 Wh。注意：真实的电池在放电时电压会略有下降，标签上的数值是标称值。实验室用的是固定值。',
      en: 'Why does multiplying a charge by a voltage give energy? The voltage is defined as energy per charge: U = W / Q. With Q = 14,400 C (that is 4 Ah) and U = 3.7 V you get W = 3.7 V · 14,400 C = 53,280 J. Divided by 3600 J per Wh this again gives 14.8 Wh. Note: in a real battery the voltage drops a little during discharge, and the figures on the label are nominal values. The lab uses a fixed value.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Amperestunden heißt immer mehr Energie.“', zh: '“安时数越大，能量就一定越多。”', en: '"More ampere-hours always means more energy."' },
      fix: {
        de: 'Nur bei gleicher Spannung. Ein 3,7-V-Akku mit 14 Ah speichert 51,8 Wh, ein 36-V-Akku mit 14 Ah dagegen 504 Wh. Die Energie hängt von Spannung **und** Kapazität ab.',
        zh: '只有电压相同时才成立。3.7 V、14 Ah 的电池储存 51.8 Wh，而 36 V、14 Ah 的电池储存 504 Wh。能量取决于电压**和**容量。',
        en: 'Only at the same voltage. A 3.7 V battery with 14 Ah stores 51.8 Wh, a 36 V battery with 14 Ah stores 504 Wh. The energy depends on voltage **and** capacity.'
      }
    },
    {
      claim: { de: '„mAh ist eine Einheit für die Energie.“', zh: '“mAh 是能量的单位。”', en: '"mAh is a unit of energy."' },
      fix: {
        de: 'mAh und Ah messen die Ladung (1 Ah = 3600 C). Erst mit der Spannung wird daraus eine Energie in Wh. Darum kann ein Akku mit 4000 mAh bei 3,7 V und einer bei 4000 mAh bei 12 V nicht dieselbe Energie speichern.',
        zh: 'mAh 和 Ah 衡量的是电荷（1 Ah = 3600 C）。乘上电压才得到以 Wh 计的能量。所以 3.7 V、4000 mAh 的电池和 12 V、4000 mAh 的电池储存的能量并不相同。',
        en: 'mAh and Ah measure charge (1 Ah = 3600 C). Only with the voltage does it become an energy in Wh. That is why a 4000 mAh battery at 3.7 V and one at 12 V cannot store the same energy.'
      }
    },
    {
      claim: { de: '„Ein größerer Akku läuft bei jedem Gerät gleich lange.“', zh: '“电池越大，不管接什么用电器，用的时间都一样长。”', en: '"A bigger battery runs just as long on every device."' },
      fix: {
        de: 'Die Laufzeit ist t = W : P. Dieselben 14,8 Wh reichen bei 2 W für 7,4 h, bei 4 W aber nur für 3,7 h. Das Labor zeigt die Laufzeit immer für den eingestellten Verbraucher.',
        zh: '使用时间是 t = W ÷ P。同样的 14.8 Wh，2 W 时够用 7.4 h，4 W 时只够用 3.7 h。实验室显示的总是所设用电器下的使用时间。',
        en: 'The running time is t = W / P. The same 14.8 Wh last 7.4 h at 2 W, but only 3.7 h at 4 W. The lab always shows the running time for the consumer set.'
      }
    },
    {
      claim: { de: '„Bei 4 Ah und 2 W laufen 4 : 2 = 2 Stunden.“', zh: '“4 Ah、2 W，就是 4 ÷ 2 = 2 小时。”', en: '"With 4 Ah and 2 W it runs 4 / 2 = 2 hours."' },
      fix: {
        de: 'Hier werden Ah und W geteilt – das ergibt keine Stunden. Erst die Energie ausrechnen (W = U · Q = 14,8 Wh), dann durch die Leistung teilen: 7,4 h.',
        zh: '这里把 Ah 除以 W，得不到小时。要先算出能量（W = U · Q = 14.8 Wh），再除以功率：7.4 h。',
        en: 'This divides Ah by W – that does not give hours. First work out the energy (W = U · Q = 14.8 Wh), then divide by the power: 7.4 h.'
      }
    }
  ],
  life: {
    de: `**Handy und Laptop:** Der Akku eines Handys hat etwa 15 Wh, der eines Laptops oft 50 bis 60 Wh. Zieht ein Laptop dauernd 60 W, ist ein 60-Wh-Akku also nach einer Stunde leer (im Alltag schwankt die Leistung, und ein Teil der Energie bleibt ungenutzt).

**Flugzeug:** Die Wattstunden stehen oft auf dem Akku, weil für Akkus im Flugzeug Grenzen für die Energie gelten, nicht für die Amperestunden.

**E-Bike und Auto:** Ein E-Bike-Akku mit 500 Wh bringt dich je nach Strecke, Fahrer und Unterstützung viele Kilometer weit. Ein Elektroauto hat Akkus mit Energien von mehreren Dutzend Kilowattstunden – etwa hundertmal so viel wie ein E-Bike-Akku.

**Merkregel:** Beim Kauf eines Akkus lohnt der Blick auf die Wattstunden. In der nächsten Lektion geht es um **Widerstände kombinieren** (Reihen- und Parallelschaltung).`,
    zh: `**手机和笔记本：** 手机电池大约 15 Wh，笔记本电池常为 50 到 60 Wh。若笔记本一直耗电 60 W，60 Wh 的电池一小时后就没电了（实际使用中功率会变化，也有一部分能量用不上）。

**飞机：** 电池上常标着瓦时，因为飞机上对电池的限制针对的是能量，而不是安时。

**电动自行车和汽车：** 一块 500 Wh 的电动自行车电池，根据路线、骑行者和助力情况，能跑很多公里。电动汽车的电池能量有几十千瓦时——大约是电动自行车电池的一百倍。

**小建议：** 买电池时，看一看瓦时。下一课是**电阻的串联与并联**。`,
    en: `**Phone and laptop:** a phone battery holds about 15 Wh, a laptop battery often 50 to 60 Wh. If a laptop draws a constant 60 W, a 60 Wh battery is therefore empty after one hour (in daily use the power varies, and some of the energy stays unused).

**Aeroplane:** the watt-hours are often printed on the battery because the limits for batteries on aeroplanes apply to the energy, not to the ampere-hours.

**E-bike and car:** an e-bike battery of 500 Wh takes you many kilometres, depending on route, rider and assistance. An electric car has batteries with energies of several dozen kilowatt-hours – roughly a hundred times as much as an e-bike battery.

**Rule of thumb:** when buying a battery, look at the watt-hours. The next lesson is **combining resistors** (series and parallel circuits).`
  },
  quiz: [
    {
      q: { de: 'Zwei Akkus tragen die Aufschrift „2000 mAh“. Der eine hat 3,7 V, der andere 7,4 V. Welche Aussage stimmt?', zh: '两块电池都标着“2000 mAh”，一块 3.7 V，另一块 7.4 V。哪句话正确？', en: 'Two batteries are both labelled "2000 mAh". One has 3.7 V, the other 7.4 V. Which statement is right?' },
      options: [
        { de: 'Der 7,4-V-Akku speichert doppelt so viel Energie.', zh: '7.4 V 的电池储存的能量是另一块的两倍。', en: 'The 7.4 V battery stores twice as much energy.' },
        { de: 'Beide speichern gleich viel Energie.', zh: '两块储存的能量相同。', en: 'Both store the same energy.' },
        { de: 'Der 3,7-V-Akku speichert doppelt so viel Energie.', zh: '3.7 V 的电池储存的能量是另一块的两倍。', en: 'The 3.7 V battery stores twice as much energy.' },
        { de: 'Das lässt sich nicht sagen.', zh: '无法判断。', en: 'You cannot tell.' }
      ],
      answer: 0,
      explain: { de: 'W = U · Q: 3,7 V · 2 Ah = 7,4 Wh, aber 7,4 V · 2 Ah = 14,8 Wh. Bei gleicher Kapazität verdoppelt die doppelte Spannung die Energie.', zh: 'W = U · Q：3.7 V · 2 Ah = 7.4 Wh，而 7.4 V · 2 Ah = 14.8 Wh。容量相同时，电压加倍，能量就加倍。', en: 'W = U · Q: 3.7 V · 2 Ah = 7.4 Wh, but 7.4 V · 2 Ah = 14.8 Wh. At the same capacity, double the voltage doubles the energy.' }
    },
    {
      q: { de: 'Ein Akku speichert 14,8 Wh. Er versorgt ein Gerät, das die ganze Zeit konstant 4 W zieht; die gesamte Energie ist nutzbar. Wie lange läuft es?', zh: '一块电池储存 14.8 Wh，给一个始终保持 4 W 的用电器供电，储存的能量可以全部用上。它能用多久？', en: 'A battery stores 14.8 Wh. It supplies a device that draws a constant 4 W the whole time; all the energy is usable. How long does it run?' },
      options: [
        { de: '3,7 h', zh: '3.7 h', en: '3.7 h' },
        { de: '59,2 h', zh: '59.2 h', en: '59.2 h' },
        { de: '7,4 h', zh: '7.4 h', en: '7.4 h' },
        { de: '0,27 h', zh: '0.27 h', en: '0.27 h' }
      ],
      answer: 0,
      explain: { de: 't = W : P = 14,8 Wh : 4 W = 3,7 h. Bei 2 W wären es 7,4 h gewesen – doppelte Leistung, halbe Laufzeit.', zh: 't = W ÷ P = 14.8 Wh ÷ 4 W = 3.7 h。2 W 时是 7.4 h——功率加倍，使用时间减半。', en: 't = W / P = 14.8 Wh / 4 W = 3.7 h. At 2 W it would have been 7.4 h – double the power, half the running time.' }
    },
    {
      q: { de: 'Welche Einheit passt zur Energie, die ein Akku speichert?', zh: '哪个单位适合表示电池储存的能量？', en: 'Which unit fits the energy a battery stores?' },
      options: [
        { de: 'Wattstunde (Wh)', zh: '瓦时（Wh）', en: 'watt-hour (Wh)' },
        { de: 'Amperestunde (Ah)', zh: '安时（Ah）', en: 'ampere-hour (Ah)' },
        { de: 'Watt (W)', zh: '瓦特（W）', en: 'watt (W)' },
        { de: 'Volt (V)', zh: '伏特（V）', en: 'volt (V)' }
      ],
      answer: 0,
      explain: { de: 'Wh ist eine Energieeinheit (1 Wh = 3600 J). Ah ist eine Einheit der Ladung, W der Leistung, V der Spannung.', zh: 'Wh 是能量单位（1 Wh = 3600 J）。Ah 是电荷单位，W 是功率单位，V 是电压单位。', en: 'Wh is a unit of energy (1 Wh = 3600 J). Ah is a unit of charge, W of power, V of voltage.' }
    }
  ],
  ledger: [
    { v: 59.2, calc: () => 14.8 * 4, note: 'quiz 2 wrong option' },
    { v: 0.27, calc: () => 4 / 14.8, approx: true, note: 'quiz 2 wrong option' },
    { v: 14.8, calc: () => 3.7 * 4, note: 'phone battery energy in Wh' },
    { v: 7.4, calc: () => 3.7 * 4 / 2, note: 'phone running time at 2 W in h' },
    { v: 29.6, calc: () => 3.7 * 8, note: 'energy at 8 Ah in Wh' },
    { v: 14.8, calc: () => 3.7 * 8 / 2, note: 'running time at 8 Ah, 2 W in h' },
    { v: 504, calc: () => 36 * 14, note: 'e-bike energy in Wh' },
    { v: 3.5, calc: () => 14 / 4, note: 'ratio of Ah e-bike / phone' },
    { v: 34, calc: () => 504 / 14.8, approx: true, note: 'ratio of energies e-bike / phone (≈34.05)' },
    { v: 10, calc: () => 36 / 3.7, approx: true, note: 'voltage ratio (≈9.7, "almost ten times")' },
    { v: 3600, calc: () => 1 * 3600, note: '1 Ah in C' },
    { v: 2.016, calc: () => 504 / 250, note: 'e-bike running time at 250 W in h' },
    { v: 2, calc: () => 504 / 250, approx: true, note: 'running time as the lab shows it (≈)' },
    { v: 1, calc: () => 14.8 / 14.8, note: 'max power for 14.8 h' },
    { v: 14400, calc: () => 4 * 3600, note: '4 Ah in C' },
    { v: 53280, calc: () => 3.7 * 14400, note: 'energy in J' },
    { v: 51.8, calc: () => 3.7 * 14, note: '3.7 V, 14 Ah energy in Wh' },
    { v: 3.7, calc: () => 14.8 / 4, note: '14.8 Wh at 4 W in h' },
    { v: 7.4, calc: () => 3.7 * 2, note: 'quiz 1: 3.7 V · 2 Ah' },
    { v: 14.8, calc: () => 7.4 * 2, note: 'quiz 1: 7.4 V · 2 Ah' },
    { v: 14.8, calc: () => 3.7 * 4, note: 'quiz 2 energy' },
    { v: 3.7, calc: () => 14.8 / 4, note: 'quiz 2 answer' }
  ]
});
