/* W-D10 · Wissen: Der Föhn / 焚风 / The foehn */
Lab.deep({
  id: 'W-D10',
  lead: {
    de: 'Feuchte Luft steigt über ein Gebirge und kommt auf der anderen Seite wärmer und trockener unten an: als [[foehn|Föhn]]. Der Trick liegt im Wasser. Beim Aufsteigen kondensiert es und gibt Wärme an die Luft ab, dann regnet es aus – und diese Wärme behält die Luft.',
    zh: '潮湿的空气翻过一座山，到达另一侧山脚时变得更暖、更干：这就是[[foehn]]。奥秘在水里。上升途中水汽凝结，把热量交给空气，随后水以雨的形式落下——而这些热量留在了空气中。',
    en: 'Moist air climbs over a mountain range and arrives at the bottom on the other side warmer and drier: as [[foehn|foehn]]. The trick lies in the water. On the way up it condenses and hands heat to the air, then it rains out – and the air keeps that heat.'
  },
  seen: {
    de: `Dein Luftpaket startete auf der **Luvseite** mit 20 °C und 70 % [[rel_feuchte|relativer Luftfeuchte]] vor einem 3000 m hohen Gebirge. Du hast es den Hang hinaufgeschoben. Die Temperatur sank, die Luftfeuchte stieg. Bei etwa 690 m waren 100 % erreicht: Eine Wolke entstand, und es regnete am Hang ab. Vom Gipfel ging es auf der **Leeseite** wieder hinab. So zeigt es die Anzeige (die Höhe auf 10 m gerundet):

<table><tr><th>Ort</th><th>Höhe</th><th>Temperatur</th><th>rel. Feuchte</th></tr><tr><td>Start (Luv)</td><td>0 m</td><td>20,0 °C</td><td>70 %</td></tr><tr><td>Hang, noch ohne Wolke</td><td>620 m</td><td>13,8 °C</td><td>96 %</td></tr><tr><td>in der Wolke</td><td>1040 m</td><td>11,0 °C</td><td>100 %</td></tr><tr><td>Gipfel</td><td>3000 m</td><td>−0,8 °C</td><td>100 %</td></tr><tr><td>Hang im Lee</td><td>1500 m</td><td>14,2 °C</td><td>43 %</td></tr><tr><td>Tal im Lee</td><td>0 m</td><td>29,2 °C</td><td>20 %</td></tr></table>

Dann hast du das Gebirge verändert. Bei nur **1000 m** kam die Luft mit 21,2 °C im Lee an, also kaum wärmer als vorher. Zuletzt hast du **50 %** Luftfeuchte bei 3000 m eingestellt: Die Wolke begann erst bei 1300 m, und im Tal waren es 26,8 °C.`,
    zh: `你的气团从**迎风坡**出发，温度 20 °C，[[rel_feuchte]] 70%，前方是一座 3000 m 高的山。你把它沿山坡向上推。温度下降，湿度上升。大约在 690 m 处达到 100%：形成了云，山坡上下起雨来。过了山顶，它又沿**背风坡**下沉。读数如下（高度四舍五入到 10 m）：

<table><tr><th>位置</th><th>高度</th><th>温度</th><th>相对湿度</th></tr><tr><td>起点（迎风坡）</td><td>0 m</td><td>20.0 °C</td><td>70%</td></tr><tr><td>山坡，还没有云</td><td>620 m</td><td>13.8 °C</td><td>96%</td></tr><tr><td>云中</td><td>1040 m</td><td>11.0 °C</td><td>100%</td></tr><tr><td>山顶</td><td>3000 m</td><td>−0.8 °C</td><td>100%</td></tr><tr><td>背风坡上</td><td>1500 m</td><td>14.2 °C</td><td>43%</td></tr><tr><td>背风坡山谷</td><td>0 m</td><td>29.2 °C</td><td>20%</td></tr></table>

接着你改变了山。山高只有 **1000 m** 时，气团到背风坡时为 21.2 °C，几乎没比原来暖多少。最后你在 3000 m 的山前把湿度设为 **50%**：云到 1300 m 才开始出现，山谷里是 26.8 °C。`,
    en: `Your air parcel started on the **windward side** at 20 °C and 70 % [[rel_feuchte|relative humidity]], in front of mountains 3000 m high. You pushed it up the slope. The temperature fell, the humidity rose. At about 690 m it reached 100 %: a cloud formed, and it rained on the slope. Beyond the summit it went down again on the **lee side**. This is what the readout shows (height rounded to 10 m):

<table><tr><th>place</th><th>height</th><th>temperature</th><th>rel. humidity</th></tr><tr><td>start (windward)</td><td>0 m</td><td>20.0 °C</td><td>70 %</td></tr><tr><td>slope, no cloud yet</td><td>620 m</td><td>13.8 °C</td><td>96 %</td></tr><tr><td>inside the cloud</td><td>1040 m</td><td>11.0 °C</td><td>100 %</td></tr><tr><td>summit</td><td>3000 m</td><td>−0.8 °C</td><td>100 %</td></tr><tr><td>lee slope</td><td>1500 m</td><td>14.2 °C</td><td>43 %</td></tr><tr><td>lee valley</td><td>0 m</td><td>29.2 °C</td><td>20 %</td></tr></table>

Then you changed the mountains. With only **1000 m** the air arrived in the lee at 21.2 °C, hardly warmer than before. Finally you set **50 %** humidity at 3000 m: the cloud only began at 1300 m, and the valley reached 26.8 °C.`
  },
  why: {
    de: `**Aufsteigen kühlt.** Weiter oben ist der Luftdruck geringer, also dehnt sich das Luftpaket aus. Dabei schiebt es die umgebende Luft weg und verrichtet Arbeit. Wärme bekommt es dabei praktisch keine von außen: Der Vorgang ist [[adiabatisch]]. Die Energie für die Arbeit stammt deshalb aus der [[innere_energie|inneren Energie]] der Luft, und die Temperatur sinkt – ohne Wolke um 1 °C pro 100 m.

**Absinken wärmt.** Beim Weg nach unten läuft alles rückwärts: Der höhere Druck presst das Paket zusammen, an ihm wird Arbeit verrichtet, es wird wärmer. Ähnlich erwärmt sich die Luft in einer Fahrradpumpe, wenn du sie kräftig zusammendrückst.

**Warum die Feuchte steigt.** Die relative Luftfeuchte vergleicht den vorhandenen Wasserdampf mit dem, der bei dieser Temperatur höchstens möglich ist. Diese Höchstmenge wird beim Abkühlen rasch kleiner. Der Wasserdampf im Paket bleibt zunächst gleich, also rückt er immer näher an die Grenze. Am [[taupunkt|Taupunkt]] sind 100 % erreicht.

**Kondensation bremst.** Kühlt die Luft weiter ab, wird der überschüssige Dampf zu Tröpfchen. Zum Verdunsten hatte dieses Wasser einmal Energie gebraucht; beim Kondensieren wird sie als Wärme wieder frei. Sie ersetzt einen Teil dessen, was das Paket beim Ausdehnen verliert. In der Wolke sinkt die Temperatur deshalb nur um etwa 0,6 °C pro 100 m.

**Der Regen macht den Unterschied.** Das ausgeregnete Wasser bleibt auf der Luvseite zurück. Im Lee ist also nichts da, was wieder verdunsten und dabei kühlen könnte. Das Paket erwärmt sich auf der ganzen Strecke um 1 °C pro 100 m. Hinauf ging es teilweise mit der kleinen Stufe, hinunter durchweg mit der großen.

So funktioniert das Modell im Experiment. In der Natur gibt es Föhn auch ohne Regen im Luv: Dann sinkt im Lee Luft ab, die schon vorher hoch oben war.`,
    zh: `**上升使空气降温。** 越往高处气压越低，气团因此膨胀。膨胀时它把周围的空气推开，对外做功。这个过程中它几乎得不到外界的热量：过程是[[adiabatisch]]。所以做功的能量来自空气的[[innere_energie]]，温度随之下降——没有云时每 100 m 降 1 °C。

**下沉使空气升温。** 下山时一切反过来：较高的气压把气团压缩，外界对它做功，它就变暖。类似地，用力压打气筒时，里面的空气也会变热。

**湿度为什么升高。** 相对湿度是把现有的水汽量和该温度下最多能有的水汽量相比。温度降低时，这个最大量迅速变小。气团里的水汽起初没有变化，于是越来越接近上限。到[[taupunkt]]时就达到了 100%。

**凝结减缓降温。** 空气继续冷却时，多出来的水汽变成小水滴。这些水当初蒸发时吸收过能量；凝结时，这份能量又以热的形式放出。它补回了气团因膨胀而失去的一部分能量。所以在云中，每 100 m 只降温约 0.6 °C。

**下雨造成差别。** 落下的雨水留在了迎风坡。到了背风坡，就没有水可以重新蒸发、让空气降温了。气团全程每 100 m 升温 1 °C。上山时有一段是“小台阶”，下山时全是“大台阶”。

这是实验中的模型。在自然界，迎风坡不下雨也会出现焚风：这时在背风坡下沉的，是原本就处在高处的空气。`,
    en: `**Rising cools.** Higher up the air pressure is lower, so the parcel expands. In doing so it pushes the surrounding air away and does work. It gets practically no heat from outside: the process is [[adiabatisch|adiabatic]]. The energy for the work therefore comes from the [[innere_energie|internal energy]] of the air, and the temperature falls – without cloud by 1 °C per 100 m.

**Sinking warms.** On the way down everything runs backwards: the higher pressure squeezes the parcel, work is done on it, and it gets warmer. In a similar way the air in a bicycle pump heats up when you compress it hard.

**Why the humidity rises.** Relative humidity compares the water vapour present with the most that is possible at this temperature. This maximum shrinks quickly on cooling. The vapour in the parcel stays the same at first, so it gets closer and closer to the limit. At the [[taupunkt|dew point]] it reaches 100 %.

**Condensation slows the cooling.** If the air cools further, the surplus vapour turns into droplets. This water once needed energy to evaporate; on condensing, the energy is released again as heat. It replaces part of what the parcel loses by expanding. Inside the cloud the temperature therefore falls by only about 0.6 °C per 100 m.

**The rain makes the difference.** The rain that has fallen stays on the windward side. So in the lee there is nothing that could evaporate again and cool the air. The parcel warms by 1 °C per 100 m all the way down. Going up, part of the way used the small step; going down, it is the big step throughout.

That is how the model in the experiment works. In nature there is also foehn without rain on the windward side: then the air sinking in the lee is air that was already high up beforehand.`
  },
  formula: {
    intro: {
      de: 'Zähle den Weg in Stücken zusammen. Ohne Wolke heben sich Abkühlung beim Aufstieg und Erwärmung beim Abstieg genau auf. Nur auf dem Wolkenstück nicht: Dort kühlt die Luft um 0,6 °C pro 100 m, beim Abstieg gewinnt sie auf gleicher Höhe 1 °C. Es bleiben 0,4 °C pro 100 m übrig. Voraussetzungen: Start und Ziel liegen gleich hoch, das kondensierte Wasser regnet vollständig aus, und der Gipfel reicht über die Wolkenuntergrenze.',
      zh: '把路程分段相加。没有云的部分，上升时的降温和下降时的升温正好抵消。只有云中那一段不能抵消：上山时每 100 m 降 0.6 °C，下山时同样的高度却升 1 °C，每 100 m 净赚 0.4 °C。前提条件：起点和终点高度相同，凝结出的水全部降落，山顶高于云底。',
      en: 'Add up the path piece by piece. Without cloud, the cooling on the way up and the warming on the way down cancel exactly. Only the cloudy stretch does not cancel: there the air cools by 0.6 °C per 100 m, while on the way down it gains 1 °C over the same height. That leaves 0.4 °C per 100 m. Conditions: start and end are at the same height, all the condensed water rains out, and the summit is above the cloud base.'
    },
    eq: { de: 'T_Lee = T₀ + 0,4 °C · (H − h_W) / (100 m)', zh: 'T_Lee = T₀ + 0.4 °C · (H − h_W) / (100 m)', en: 'T_Lee = T₀ + 0.4 °C · (H − h_W) / (100 m)' },
    read: {
      de: 'Temperatur im Lee gleich Starttemperatur plus 0,4 Grad für je 100 Meter zwischen Wolkenuntergrenze und Gipfel.',
      zh: '背风坡温度等于起始温度加上：云底到山顶之间每 100 米加 0.4 度。',
      en: 'lee temperature equals starting temperature plus 0.4 degrees for every 100 metres between cloud base and summit.'
    },
    symbols: [
      ['T_Lee', { de: 'Temperatur im Tal auf der Leeseite (°C)', zh: '背风坡山谷的温度（°C）', en: 'temperature in the lee valley (°C)' }],
      ['T₀', { de: 'Temperatur beim Start auf der Luvseite (°C)', zh: '迎风坡起点的温度（°C）', en: 'starting temperature on the windward side (°C)' }],
      ['H', { de: 'Höhe des Gebirges (m)', zh: '山的高度（m）', en: 'height of the mountains (m)' }],
      ['h_W', { de: 'Höhe der Wolkenuntergrenze (m)', zh: '云底高度（m）', en: 'height of the cloud base (m)' }]
    ],
    example: {
      de: `3000 m, 70 %: H − h_W = 3000 m − 690 m = 2310 m. Das sind 23,1 Stücke zu 100 m, also 23,1 · 0,4 °C ≈ 9,2 °C. T_Lee = 20 °C + 9,2 °C = **29,2 °C**.

1000 m, 70 %: 1000 m − 690 m = 310 m, also 3,1 · 0,4 °C ≈ 1,2 °C. T_Lee = **21,2 °C**.

3000 m, 50 %: h_W = 1300 m, also 17 · 0,4 °C = 6,8 °C. T_Lee = **26,8 °C**. Alle drei Werte stimmen mit dem Experiment überein.`,
      zh: `3000 m、70%：H − h_W = 3000 m − 690 m = 2310 m。也就是 23.1 个 100 m，23.1 × 0.4 °C ≈ 9.2 °C。T_Lee = 20 °C + 9.2 °C = **29.2 °C**。

1000 m、70%：1000 m − 690 m = 310 m，3.1 × 0.4 °C ≈ 1.2 °C。T_Lee = **21.2 °C**。

3000 m、50%：h_W = 1300 m，17 × 0.4 °C = 6.8 °C。T_Lee = **26.8 °C**。三个结果都和实验一致。`,
      en: `3000 m, 70 %: H − h_W = 3000 m − 690 m = 2310 m. That is 23.1 pieces of 100 m, so 23.1 · 0.4 °C ≈ 9.2 °C. T_Lee = 20 °C + 9.2 °C = **29.2 °C**.

1000 m, 70 %: 1000 m − 690 m = 310 m, so 3.1 · 0.4 °C ≈ 1.2 °C. T_Lee = **21.2 °C**.

3000 m, 50 %: h_W = 1300 m, so 17 · 0.4 °C = 6.8 °C. T_Lee = **26.8 °C**. All three values agree with the experiment.`
    },
    deeper: {
      de: 'Das Experiment rechnet mit einem Modell: In der Wolke gelten fest 0,6 °C pro 100 m. In Wirklichkeit hängt dieser Wert von Temperatur und Druck ab; in sehr kalter Luft nähert er sich 1 °C pro 100 m, weil dort kaum noch Wasser kondensieren kann. Außerdem gibt es Föhn auch ohne Regen: Dann ist die Luft im Luv am Gebirge gestaut, und im Lee sinkt Luft aus größerer Höhe herab, die sich beim Absinken um 1 °C pro 100 m erwärmt. Weil die Luft in der Atmosphäre nach oben meist um weniger als 1 °C pro 100 m kälter wird, kommt sie unten wärmer an als die Luft, die dort vorher lag.',
      zh: '实验使用的是一个模型：云中固定按每 100 m 降 0.6 °C 计算。实际上这个数值取决于温度和气压；在很冷的空气里，它接近每 100 m 1 °C，因为那里几乎没有多少水可以凝结了。另外，不下雨也可能出现焚风：这时迎风坡低层的空气被山挡住，背风坡下沉的是来自较高处的空气，它下沉时每 100 m 升温 1 °C。由于大气中的气温通常每升高 100 m 下降不到 1 °C，这部分空气到达山下时比原来在那里的空气更暖。',
      en: 'The experiment uses a model: inside the cloud it always takes 0.6 °C per 100 m. In reality this value depends on temperature and pressure; in very cold air it approaches 1 °C per 100 m, because hardly any water is left to condense there. There is also foehn without rain: then the low air is blocked on the windward side, and in the lee it is air from higher up that descends, warming by 1 °C per 100 m as it sinks. Because the atmosphere usually gets colder upwards by less than 1 °C per 100 m, this air arrives warmer than the air that was down there before.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Luft kommt wärmer an, weil sie sich beim Herunterfallen am Berg reibt.“', zh: '“空气变暖，是因为下山时和山坡摩擦生热。”', en: '"The air arrives warmer because it rubs against the mountain on the way down."' },
      fix: {
        de: 'Reibung spielt hier keine nennenswerte Rolle. Die Luft erwärmt sich, weil der wachsende Druck sie zusammenpresst. Dass sie im Experiment wärmer ankommt als beim Start, liegt an der Kondensationswärme aus der Wolke im Luv.',
        zh: '摩擦在这里几乎不起作用。空气升温是因为不断增大的气压把它压缩。在实验中它到达时比出发时暖，是因为迎风坡云中放出的凝结热。',
        en: 'Friction plays no noticeable part here. The air warms because the growing pressure squeezes it. That in the experiment it arrives warmer than it started is due to the heat of condensation from the cloud on the windward side.'
      }
    },
    {
      claim: { de: '„Beim Kondensieren wird es kälter, schließlich ist Regen kalt.“', zh: '“凝结会让空气变冷，毕竟雨是凉的。”', en: '"Condensing makes it colder, after all rain is cold."' },
      fix: {
        de: 'Umgekehrt: Verdunsten kühlt, Kondensieren gibt Wärme ab. Die Wolkenluft wird zwar weiter kälter, weil sie sich ausdehnt, aber langsamer als trockene Luft.',
        zh: '正好相反：蒸发吸热降温，凝结放出热量。云中的空气虽然因为膨胀仍在变冷，但比干燥空气冷得慢。',
        en: 'The other way round: evaporation cools, condensation releases heat. The cloudy air does keep getting colder because it expands, but more slowly than dry air.'
      }
    },
    {
      claim: { de: '„20 % Luftfeuchte im Tal heißt: Nur 20 % des ursprünglichen Wassers sind noch da.“', zh: '“山谷里湿度 20%，说明原来的水只剩下 20%。”', en: '"20 % humidity in the valley means only 20 % of the original water is left."' },
      fix: {
        de: 'Die relative Feuchte vergleicht mit dem, was bei dieser Temperatur möglich wäre. Im Modell hat das Paket noch etwa die Hälfte seines Wassers. Weil es jetzt 29,2 °C warm ist, liegt die Höchstmenge aber viel höher als beim Start.',
        zh: '相对湿度是和该温度下可能的最大量相比。按模型计算，气团还保留着大约一半的水。但它现在有 29.2 °C，能容纳的最大量比出发时高得多。',
        en: 'Relative humidity compares with what would be possible at this temperature. In the model the parcel still has about half of its water. But at 29.2 °C the maximum is much higher than at the start.'
      }
    },
    {
      claim: { de: '„Jeder Wind, der von einem Berg kommt, ist Föhn und damit warm.“', zh: '“凡是从山上吹下来的风都是焚风，都是暖的。”', en: '"Any wind coming off a mountain is foehn and therefore warm."' },
      fix: {
        de: 'Es gibt auch kalte Fallwinde, zum Beispiel die Bora an der Adria. Ihre Luft ist am Anfang so kalt, dass sie trotz der Erwärmung beim Absinken unten noch kälter ankommt als die Luft, die sie verdrängt.',
        zh: '也有寒冷的下沉风，例如亚得里亚海沿岸的布拉风。它原本非常冷，即使下沉时升温，到达下面时仍比被它赶走的空气冷。',
        en: 'There are cold downslope winds too, for example the bora on the Adriatic. Its air is so cold to begin with that, despite warming on the way down, it still arrives colder than the air it pushes out.'
      }
    }
  ],
  life: {
    de: `**Am Alpenrand:** Weht Südwind über die Alpen, kann es in Oberbayern mitten im Winter frühlingshaft mild werden. Oft sieht man dabei über dem Alpenkamm eine Wolkenwand, die **Föhnmauer**. Die trockene Luft sorgt für eine erstaunlich klare Fernsicht: Die Berge wirken zum Greifen nah. Trockener, warmer und böiger Wind erhöht aber auch die Brandgefahr.

**Anderswo:** Östlich der Rocky Mountains heißt ein solcher Wind **Chinook**. Er kann eine Schneedecke in kurzer Zeit verschwinden lassen.

**Im Namen:** Der Haartrockner heißt umgangssprachlich „Föhn“, benannt nach dem warmen, trockenen Wind.

Im nächsten Experiment geht es darum, warum der Wind um Druckgebiete herum weht: **Hoch und Tief: die Corioliskraft im Wetter**.`,
    zh: `**阿尔卑斯山边缘：** 当南风越过阿尔卑斯山时，上巴伐利亚即使在隆冬也可能温暖如春。这时常能看到山脊上方有一道云墙，叫作**焚风墙**。干燥的空气使能见度格外好：远山仿佛近在眼前。不过，干燥、温暖又阵阵猛烈的风也会增加火灾危险。

**其他地方：** 在落基山脉东侧，这样的风叫**钦诺克风**。它能在很短的时间里让积雪消失。

**名字里的焚风：** 德语口语里把电吹风叫作“Föhn”，就是用这种温暖干燥的风命名的。

下一个实验研究风为什么绕着气压系统打转：**高压与低压：天气中的科里奥利力**。`,
    en: `**At the edge of the Alps:** when a south wind blows over the Alps, it can turn spring-like mild in Upper Bavaria in the middle of winter. Often you then see a wall of cloud above the Alpine ridge, the **foehn wall**. The dry air gives an amazingly clear view: the mountains seem close enough to touch. But dry, warm, gusty wind also raises the risk of fire.

**Elsewhere:** east of the Rocky Mountains such a wind is called the **Chinook**. It can make a snow cover disappear in a short time.

**In a name:** in everyday German a hair dryer is called a "Föhn", named after the warm, dry wind.

The next experiment is about why the wind goes around pressure systems: **Highs and lows: the Coriolis force in the weather**.`
  },
  quiz: [
    {
      q: { de: 'Luft von 20 °C strömt über ein 2000 m hohes Gebirge. Die Wolke beginnt bei 1000 m, alles kondensierte Wasser regnet im Luv aus. Start und Ziel liegen gleich hoch; rechne mit 1 °C bzw. 0,6 °C pro 100 m. Wie warm ist die Luft im Lee unten?', zh: '20 °C 的空气越过一座 2000 m 高的山。云从 1000 m 开始，凝结的水全部降在迎风坡。起点和终点高度相同；按每 100 m 1 °C 和 0.6 °C 计算。背风坡山脚的空气是多少度？', en: 'Air at 20 °C flows over mountains 2000 m high. The cloud begins at 1000 m, and all the condensed water rains out on the windward side. Start and end are at the same height; use 1 °C and 0.6 °C per 100 m. How warm is the air at the bottom in the lee?' },
      options: [
        { de: '24 °C', zh: '24 °C', en: '24 °C' },
        { de: '20 °C', zh: '20 °C', en: '20 °C' },
        { de: '28 °C', zh: '28 °C', en: '28 °C' },
        { de: '4 °C', zh: '4 °C', en: '4 °C' }
      ],
      answer: 0,
      explain: { de: 'Hinauf: 20 °C − 10 °C − 6 °C = 4 °C am Gipfel. Hinab: 4 °C + 20 °C = 24 °C.', zh: '上山：20 °C − 10 °C − 6 °C = 4 °C（山顶）。下山：4 °C + 20 °C = 24 °C。', en: 'Up: 20 °C − 10 °C − 6 °C = 4 °C at the summit. Down: 4 °C + 20 °C = 24 °C.' }
    },
    {
      q: { de: 'Angenommen, die Wolkentröpfchen regnen nicht aus, sondern bleiben alle im Luftpaket und verdunsten beim Absinken wieder. Es wird weder Wärme zu- noch abgeführt, Start und Ziel liegen gleich hoch. Wie kommt die Luft an?', zh: '假设云中的水滴没有降落，全部留在气团里，下沉时又重新蒸发。没有热量进出，起点和终点高度相同。气团到达时会怎样？', en: 'Suppose the cloud droplets do not rain out but all stay in the parcel and evaporate again as it sinks. No heat is added or removed, and start and end are at the same height. How does the air arrive?' },
      options: [
        { de: 'mit derselben Temperatur wie beim Start', zh: '温度和出发时相同', en: 'at the same temperature as at the start' },
        { de: 'wärmer als beim Start', zh: '比出发时暖', en: 'warmer than at the start' },
        { de: 'kälter als beim Start', zh: '比出发时冷', en: 'colder than at the start' }
      ],
      answer: 0,
      explain: { de: 'Das Verdunsten braucht genau die Wärme, die beim Kondensieren frei wurde. Alles läuft rückwärts ab, also gibt es keinen Temperaturgewinn.', zh: '蒸发需要的热量正好等于凝结时放出的热量。整个过程原路返回，所以没有升温。', en: 'Evaporation needs exactly the heat that was released on condensing. Everything runs backwards, so there is no temperature gain.' }
    },
    {
      q: { de: 'Ein Luftpaket sinkt ohne Wolke ab und tauscht keine Wärme mit der Umgebung aus. Warum wird es wärmer?', zh: '一个气团在无云的情况下下沉，与周围没有热交换。它为什么会变暖？', en: 'A parcel of air sinks without cloud and exchanges no heat with its surroundings. Why does it get warmer?' },
      options: [
        { de: 'Es wird zusammengepresst; die an ihm verrichtete Arbeit erhöht seine innere Energie.', zh: '它被压缩；外界对它做的功使它的内能增加。', en: 'It is compressed; the work done on it raises its internal energy.' },
        { de: 'Unten gibt der warme Boden seine Wärme an das Paket ab.', zh: '下面温暖的地面把热量传给了气团。', en: 'Down below, the warm ground passes its heat to the parcel.' },
        { de: 'Kondensierendes Wasser gibt Wärme ab.', zh: '水汽凝结放出热量。', en: 'Condensing water releases heat.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Wärmeaustausch ändert nur die Arbeit die innere Energie (ΔU = W, hier W größer als null). Ohne Wolke kondensiert auch nichts.', zh: '没有热交换时，只有做功能改变内能（ΔU = W，这里 W 大于零）。没有云，也就没有水汽在凝结。', en: 'Without heat exchange only work changes the internal energy (ΔU = W, here W greater than zero). Without cloud nothing condenses either.' }
    }
  ],
  ledger: [
    { v: 690, calc: () => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), e0 = 0.7 * es(20), w = 0.622 * e0 / (p(0) - e0); let a = 0, b = 6000; for (let k = 0; k < 60; k++) { const m = (a + b) / 2, l = Math.log(w * p(m) / (0.622 + w) / 6.112); if (20 - 0.01 * m > 243.12 * l / (17.62 - l)) a = m; else b = m; } return 10 * Math.round(a / 10); }, note: 'cloud base 70 % (m, to 10 m)' },
    { v: 620, calc: () => 10 * Math.round(3000 * Math.cos(Math.PI * (2 * 0.15 - 1) / 2) ** 2 / 10), note: 'height at s = 0.15' },
    { v: 13.8, calc: () => 20 - 0.01 * 3000 * Math.cos(Math.PI * -0.7 / 2) ** 2, note: 'T at s = 0.15' },
    { v: 96, calc: () => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), z = 3000 * Math.cos(Math.PI * -0.7 / 2) ** 2, e0 = 0.7 * es(20), w = 0.622 * e0 / (p(0) - e0); return 100 * (w * p(z) / (0.622 + w)) / es(20 - 0.01 * z); }, note: 'rh at s = 0.15 (%)' },
    { v: 1040, calc: () => 10 * Math.round(3000 * Math.cos(Math.PI * -0.6 / 2) ** 2 / 10), note: 'height at s = 0.2' },
    { v: 11.0, calc: () => 20 - 0.01 * 690.7 - 0.006 * (3000 * Math.cos(Math.PI * -0.6 / 2) ** 2 - 690.7), note: 'T at s = 0.2' },
    { v: -0.8, calc: () => 20 - 0.01 * 690.7 - 0.006 * (3000 - 690.7), note: 'summit T' },
    { v: 1500, calc: () => 3000 * Math.cos(Math.PI * 0.5 / 2) ** 2, note: 'height at s = 0.75' },
    { v: 14.2, calc: () => 20 - 0.01 * 690.7 - 0.006 * (3000 - 690.7) + 0.01 * 1500, note: 'T at s = 0.75' },
    { v: 43, calc: () => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), T = 20 - 6.907 - 0.006 * (3000 - 690.7), w = 0.622 * es(T) / (p(3000) - es(T)); return 100 * (w * p(1500) / (0.622 + w)) / es(T + 15); }, note: 'rh at s = 0.75 (%)' },
    { v: 29.2, calc: () => 20 - 0.01 * 690.7 - 0.006 * (3000 - 690.7) + 30, note: 'lee valley 3000 m, 70 %' },
    { v: 20, calc: () => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), T = 20 - 6.907 - 0.006 * (3000 - 690.7), w = 0.622 * es(T) / (p(3000) - es(T)); return 100 * (w * p(0) / (0.622 + w)) / es(T + 30); }, note: 'rh in lee valley (%)' },
    { v: 21.2, calc: () => 20 + 0.004 * (1000 - 690.7), note: 'lee valley 1000 m' },
    { v: 1300, calc: () => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), e0 = 0.5 * es(20), w = 0.622 * e0 / (p(0) - e0); let a = 0, b = 6000; for (let k = 0; k < 60; k++) { const m = (a + b) / 2, l = Math.log(w * p(m) / (0.622 + w) / 6.112); if (20 - 0.01 * m > 243.12 * l / (17.62 - l)) a = m; else b = m; } return 10 * Math.round(a / 10); }, note: 'cloud base 50 % (m)' },
    { v: 26.8, calc: () => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), e0 = 0.5 * es(20), w = 0.622 * e0 / (p(0) - e0); let a = 0, b = 6000; for (let k = 0; k < 60; k++) { const m = (a + b) / 2, l = Math.log(w * p(m) / (0.622 + w) / 6.112); if (20 - 0.01 * m > 243.12 * l / (17.62 - l)) a = m; else b = m; } return 20 + 0.004 * (3000 - a); }, note: 'lee valley 50 %' },
    { v: 2310, calc: () => 3000 - 690, note: 'cloudy height 3000 m' },
    { v: 23.1, calc: () => 2310 / 100, note: 'number of 100 m steps' },
    { v: 9.2, calc: () => 23.1 * 0.4, note: 'gain 3000 m' },
    { v: 310, calc: () => 1000 - 690, note: 'cloudy height 1000 m' },
    { v: 3.1, calc: () => 310 / 100, note: 'number of 100 m steps' },
    { v: 1.2, calc: () => 3.1 * 0.4, note: 'gain 1000 m' },
    { v: 17, calc: () => (3000 - 1300) / 100, note: 'number of 100 m steps 50 %' },
    { v: 6.8, calc: () => 17 * 0.4, note: 'gain 50 %' },
    { v: 0.4, calc: () => 1 - 0.6, note: 'net gain per 100 m' },
    { v: 24, calc: () => 20 - 10 - 6 + 20, note: 'quiz 1' },
    { v: 4, calc: () => 20 - 10 - 6, note: 'quiz 1 summit' }
  ]
});
