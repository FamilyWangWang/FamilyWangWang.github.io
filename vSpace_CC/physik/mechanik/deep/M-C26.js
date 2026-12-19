/* M-C26 · Wissen: Der Wasserturm – Wasserdruck in jedem Stockwerk / 水塔：每层楼的水压 / The water tower */
Lab.deep({
  id: 'M-C26',
  lead: {
    de: 'Der [[druck|Druck]] am Wasserhahn hängt nur davon ab, **wie tief der Hahn unter dem Wasserspiegel im Turm liegt**. Pro Meter Höhenunterschied sind es etwa 0,1 bar – egal, wie dick die Rohre sind oder wie viel Wasser im Turm steckt. Die Formel dafür ist **p = ρ · g · Δh**.',
    zh: '水龙头处的[[druck|压强]]只取决于**龙头比水塔水面低多少**。每米高度差大约产生 0.1 bar——与管子粗细、水塔里有多少水都无关。对应的公式是 **p = ρ · g · Δh**。',
    en: 'The [[druck|pressure]] at a tap depends only on **how far the tap lies below the water level in the tower**. Every metre of height difference gives about 0.1 bar – no matter how thick the pipes are or how much water the tower holds. The formula is **p = ρ · g · Δh**.'
  },
  seen: {
    de: `Im Labor stehen ein Wasserturm und ein Haus, dessen Stockwerke je 3 m hoch sind. Turm und Leitungen sind verbunden: Das sind **kommunizierende Gefäße**. Wenn kein Wasser fließt, steht das Wasser in jedem Rohr genauso hoch wie im Turm.

Du hast zuerst vorhergesagt, ob ein dickes oder ein dünnes Rohr zum 4. Stock mehr Druck am Hahn liefert. Beide Rohre beginnen am selben Turm und enden auf derselben Höhe – deshalb ist der Druck gleich. Nur der Höhenunterschied zählt.

Dann hast du Aufgaben gelöst. Gesucht war ein Druck von mindestens 1,5 bar:

<table><tr><th>Turm</th><th>Stockwerk</th><th>Höhe des Hahns</th><th>Δh</th><th>Druck</th></tr><tr><td>31 m</td><td>5.</td><td>15 m</td><td>16 m</td><td>1,57 bar</td></tr><tr><td>30 m</td><td>5.</td><td>15 m</td><td>15 m</td><td>1,47 bar</td></tr><tr><td>35 m</td><td>6.</td><td>18 m</td><td>17 m</td><td>1,67 bar</td></tr><tr><td>35 m</td><td>7.</td><td>21 m</td><td>14 m</td><td>1,37 bar</td></tr></table>

Im 5. Stock reicht der Wasserspiegel bei 31 m gerade aus, bei 30 m nicht mehr. Bei einem Turm von 35 m klappt es bis zum 6. Stock, im 7. Stock reicht der Druck nicht mehr. Die Zahl der Stockwerke bestimmt also, wie viel Druck übrig bleibt: Je höher du kommst, desto kleiner wird Δh und damit der Druck.`,
    zh: `实验室里有一座水塔和一栋每层 3 m 高的楼房。水塔和管道相连，构成**连通器**。水不流动时，每根管子里的水位都和水塔里一样高。

你先预测了：通到 4 楼的粗管和细管，哪个龙头处的压强更大。两根管子从同一座水塔出发，终点高度相同——所以压强相同。只有高度差起作用。

接着你完成了几个任务，要求压强至少 1.5 bar：

<table><tr><th>水塔</th><th>楼层</th><th>龙头高度</th><th>Δh</th><th>压强</th></tr><tr><td>31 m</td><td>5 楼</td><td>15 m</td><td>16 m</td><td>1.57 bar</td></tr><tr><td>30 m</td><td>5 楼</td><td>15 m</td><td>15 m</td><td>1.47 bar</td></tr><tr><td>35 m</td><td>6 楼</td><td>18 m</td><td>17 m</td><td>1.67 bar</td></tr><tr><td>35 m</td><td>7 楼</td><td>21 m</td><td>14 m</td><td>1.37 bar</td></tr></table>

在 5 楼，水位 31 m 刚好够用，30 m 就不够了。水塔 35 m 时，到 6 楼没问题，7 楼的压强就不够了。楼层越高，Δh 越小，压强也就越小。`,
    en: `In the lab there is a water tower and a house whose floors are 3 m high each. Tower and pipes are connected: these are **communicating vessels**. When no water flows, the water in every pipe stands as high as in the tower.

First you predicted whether a thick or a thin pipe to the 4th floor gives more pressure at the tap. Both pipes start at the same tower and end at the same height – so the pressure is the same. Only the height difference counts.

Then you solved tasks. You needed at least 1.5 bar:

<table><tr><th>Tower</th><th>Floor</th><th>Tap height</th><th>Δh</th><th>Pressure</th></tr><tr><td>31 m</td><td>5th</td><td>15 m</td><td>16 m</td><td>1.57 bar</td></tr><tr><td>30 m</td><td>5th</td><td>15 m</td><td>15 m</td><td>1.47 bar</td></tr><tr><td>35 m</td><td>6th</td><td>18 m</td><td>17 m</td><td>1.67 bar</td></tr><tr><td>35 m</td><td>7th</td><td>21 m</td><td>14 m</td><td>1.37 bar</td></tr></table>

On the 5th floor a water level of 31 m is just enough, 30 m is not. With a 35 m tower it works up to the 6th floor, and on the 7th the pressure is too low. The higher you go, the smaller Δh gets, and so does the pressure.`
  },
  why: {
    de: `Stell dir im Rohr eine senkrechte Wassersäule vom Hahn bis hinauf zum Wasserspiegel vor. Auf dem Hahn lastet das Gewicht dieser Säule. Je höher die Säule, desto mehr Wasser drückt von oben – der Druck wächst mit der Höhe Δh. Auch die [[dichte|Dichte]] spielt mit: Dichteres Wasser wiegt mehr.

Warum ist die Rohrdicke egal? Ein dickes Rohr enthält zwar mehr Wasser, aber dieses Gewicht verteilt sich auch auf eine größere Fläche. Druck ist Kraft **pro Fläche** – beides wächst gleich schnell, der Quotient bleibt gleich. Das gilt auch für schräge oder gebogene Rohre: Es zählt nur die senkrechte Höhe, nicht die Länge des Rohrs.

Daraus folgt das Prinzip der kommunizierenden Gefäße. Läge das Wasser in einem Rohr tiefer als im Turm, wäre dort der Druck am Boden kleiner als im anderen Rohr, und das Wasser würde so lange hineinströmen, bis beide Spiegel gleich hoch sind. Darum kann das Wasser ohne Pumpe nie höher steigen als der Wasserspiegel im Turm.

Alles gilt für **ruhendes** Wasser. Fließt Wasser durch lange, enge Leitungen, geht durch Reibung ein Teil des Drucks verloren – ein voll aufgedrehter Hahn zeigt weniger Druck als ein geschlossener.`,
    zh: `想象管子里有一根从龙头垂直向上、一直到水面的水柱。龙头上承受着这根水柱的重量。水柱越高，从上面压下来的水越多——压强随高度差 Δh 增大。[[dichte]]也有影响：密度更大的水更重。

为什么管子粗细无关？粗管里的水固然更多，但这份重量也分摊在更大的面积上。压强是**单位面积**上的力——两者增长得一样快，比值不变。斜管或弯管也一样：只有垂直高度起作用，管子的长度不起作用。

由此得到连通器原理。如果某根管子里的水位比水塔低，那么它底部的压强就比另一根管子小，水就会不断流进来，直到两处水面一样高。所以不用水泵，水绝不会升到比水塔水面更高的地方。

以上都针对**静止**的水。水流过又长又细的管道时，摩擦会损失一部分压强——全开的水龙头显示的压强比关着的小。`,
    en: `Picture a vertical column of water in the pipe from the tap up to the water level. The weight of this column presses on the tap. The taller the column, the more water pushes from above – the pressure grows with the height Δh. The [[dichte]] matters too: denser water weighs more.

Why does the pipe thickness not matter? A thick pipe holds more water, but this weight is also spread over a larger area. Pressure is force **per area** – both grow equally fast, so the quotient stays the same. This also holds for slanted or bent pipes: only the vertical height counts, not the length of the pipe.

This gives the principle of communicating vessels. If the water in one pipe stood lower than in the tower, the pressure at its bottom would be smaller than in the other pipe, and water would flow in until both levels are equal. That is why water cannot rise higher than the water level in the tower without a pump.

All this holds for **resting** water. When water flows through long, narrow pipes, friction takes away part of the pressure – a fully opened tap shows less pressure than a closed one.`
  },
  formula: {
    intro: {
      de: 'Der Druck in einer ruhenden Flüssigkeit wächst mit der Tiefe. Gemeint ist hier immer der **Überdruck** gegenüber der Luft, den ein Manometer anzeigt; der absolute Druck ist um den Luftdruck (etwa 1 bar) größer. Für Wasser gilt:',
      zh: '静止液体中的压强随深度增大。这里指的始终是比大气压多出的**表压**（压力表显示的值）；绝对压强还要再加上大气压（约 1 bar）。对水而言：',
      en: 'The pressure in a resting liquid grows with depth. Here we always mean the **gauge pressure** above the air pressure, as a pressure gauge shows it; the absolute pressure is larger by the air pressure (about 1 bar). For water:'
    },
    eq: 'p = ρ · g · Δh',
    read: {
      de: 'Druck gleich Dichte mal Fallbeschleunigung mal Höhenunterschied.',
      zh: '压强等于密度乘以重力加速度再乘以高度差。',
      en: 'pressure equals density times gravitational acceleration times height difference.'
    },
    symbols: [
      ['p', { de: 'Druck in Pascal (Pa); 1 bar = 100 000 Pa', zh: '压强，单位帕（Pa）；1 bar = 100 000 Pa', en: 'pressure in pascal (Pa); 1 bar = 100,000 Pa' }],
      ['ρ', { de: 'Dichte des Wassers: 1000 kg/m³', zh: '水的密度：1000 kg/m³', en: 'density of water: 1000 kg/m³' }],
      ['g', { de: 'Fallbeschleunigung: 9,81 m/s²', zh: '重力加速度：9.81 m/s²', en: 'gravitational acceleration: 9.81 m/s²' }],
      ['Δh', { de: 'Höhenunterschied zwischen Wasserspiegel und Hahn in Metern (m)', zh: '水面与龙头之间的高度差，单位米（m）', en: 'height difference between water level and tap in metres (m)' }]
    ],
    example: {
      de: `Turm 31 m, Hahn im 5. Stock (15 m): Δh = 31 m − 15 m = 16 m.

p = 1000 kg/m³ · 9,81 m/s² · 16 m = 156 960 Pa ≈ **1,57 bar**.

Pro Meter: 1000 · 9,81 · 1 = 9810 Pa = 0,0981 bar. Das ist die Zahl aus dem Experiment. Damit kannst du rückwärts rechnen: Für 1,5 bar brauchst du Δh = 1,5 bar : 0,0981 bar/m ≈ 15,3 m. Weil du die Zahl nach oben aufrunden musst, sind es 16 m.`,
      zh: `水塔 31 m，龙头在 5 楼（15 m）：Δh = 31 m − 15 m = 16 m。

p = 1000 kg/m³ · 9.81 m/s² · 16 m = 156 960 Pa ≈ **1.57 bar**。

每米：1000 · 9.81 · 1 = 9810 Pa = 0.0981 bar。这就是实验里的数。你也可以倒着算：要 1.5 bar，需要 Δh = 1.5 bar ÷ 0.0981 bar/m ≈ 15.3 m。因为必须向上取整，所以是 16 m。`,
      en: `Tower 31 m, tap on the 5th floor (15 m): Δh = 31 m − 15 m = 16 m.

p = 1000 kg/m³ · 9.81 m/s² · 16 m = 156,960 Pa ≈ **1.57 bar**.

Per metre: 1000 · 9.81 · 1 = 9810 Pa = 0.0981 bar. That is the number from the experiment. You can also work backwards: for 1.5 bar you need Δh = 1.5 bar ÷ 0.0981 bar/m ≈ 15.3 m. Because you must round up, that makes 16 m.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein dickes Rohr hat mehr Wasser, also mehr Druck am Hahn.“', zh: '“粗管里水更多，所以龙头处压强更大。”', en: '"A thick pipe has more water, so more pressure at the tap."' },
      fix: {
        de: 'Mehr Wasser heißt mehr Gewicht, aber auch mehr Fläche. Der Druck ist Kraft pro Fläche und hängt nur von Δh (und der Dichte) ab. Dickes und dünnes Rohr zum selben Stockwerk liefern im ruhenden Wasser denselben Druck.',
        zh: '水多意味着更重，但面积也更大。压强是单位面积上的力，只取决于 Δh（和密度）。通到同一层楼的粗管和细管，在静止的水中压强相同。',
        en: 'More water means more weight, but also more area. Pressure is force per area and depends only on Δh (and the density). A thick and a thin pipe to the same floor give the same pressure in resting water.'
      }
    },
    {
      claim: { de: '„Im 5. Stock liegt der Hahn 15 m hoch, also ist der Druck dort 15 · 0,1 bar.“', zh: '“5 楼的龙头高 15 m，所以那里的压强是 15 · 0.1 bar。”', en: '"On the 5th floor the tap is 15 m up, so the pressure there is 15 · 0.1 bar."' },
      fix: {
        de: 'Die Höhe über dem Boden ist nicht Δh. Δh ist der Abstand vom Wasserspiegel **hinunter** zum Hahn. Bei einem 31-m-Turm sind das im 5. Stock 31 m − 15 m = 16 m. Je höher der Hahn liegt, desto kleiner ist Δh.',
        zh: '离地高度不是 Δh。Δh 是从水面**向下**到龙头的距离。水塔 31 m 时，5 楼的 Δh = 31 m − 15 m = 16 m。龙头越高，Δh 越小。',
        en: 'The height above the ground is not Δh. Δh is the distance from the water level **down** to the tap. With a 31 m tower, on the 5th floor it is 31 m − 15 m = 16 m. The higher the tap, the smaller Δh.'
      }
    },
    {
      claim: { de: '„Ein größerer Wasserturm mit mehr Wasser gibt mehr Druck.“', zh: '“水塔更大、水更多，压强就更大。”', en: '"A bigger tower with more water gives more pressure."' },
      fix: {
        de: 'Nur der **Wasserspiegel** zählt, also wie hoch das Wasser steht. Ein breiter Behälter mit 30 m Wasserhöhe liefert denselben Druck wie ein schmaler, ebenso hoher. Wenn der Spiegel sinkt, sinkt auch der Druck.',
        zh: '只有**水面高度**起作用，也就是水位有多高。水位 30 m 的宽水箱和同样水位的窄水箱产生同样的压强。水位下降，压强也下降。',
        en: 'Only the **water level** counts, that is, how high the water stands. A wide tank with 30 m of water gives the same pressure as a narrow one of the same level. When the level falls, the pressure falls too.'
      }
    },
    {
      claim: { de: '„Das Wasser steigt im Haus höher als im Turm, wenn man das Rohr nur eng genug macht.“', zh: '“只要管子够细，水在楼里就能升得比水塔里更高。”', en: '"Water rises higher in the house than in the tower if the pipe is narrow enough."' },
      fix: {
        de: 'Ohne Pumpe steigt das Wasser höchstens bis zur Höhe des Wasserspiegels im Turm, egal wie dick oder gebogen das Rohr ist. Darum sagt die Aufgabe: Ab einem bestimmten Stockwerk kommt oben kein Wasser mit genügend Druck mehr an.',
        zh: '没有水泵时，水最多升到水塔水面的高度，不管管子粗细、是否弯曲。所以任务中说：到了某一层以上，就没有足够压强的水了。',
        en: 'Without a pump the water rises at most to the height of the water level in the tower, however thick or bent the pipe is. That is why the task shows: above a certain floor no water arrives with enough pressure.'
      }
    }
  ],
  life: {
    de: `**Wasserturm:** Früher baute man Wassertürme oft auf Hügeln, damit der Wasserspiegel möglichst hoch liegt. Ein Turm gleicht außerdem Schwankungen aus: Wird morgens viel Wasser verbraucht, sinkt der Spiegel nur langsam.

**Hochhäuser:** In sehr hohen Gebäuden reicht der Druck aus dem Netz für die obersten Stockwerke nicht. Dort pumpen Druckerhöhungsanlagen das Wasser nach oben – dazu passt dein Ergebnis für den 7. Stock.

**Im Keller:** Weil Δh dort am größten ist, ist der Druck in den untersten Stockwerken am höchsten. Rohre und Armaturen müssen ihn aushalten.

**Dasselbe Prinzip:** Eine Schlauchwaage auf der Baustelle zeigt mit Wasser in einem durchsichtigen Schlauch gleiche Höhen an: An beiden Enden steht das Wasser gleich hoch. Auch bei der Gießkanne steht das Wasser im Ausguss genauso hoch wie in der Kanne, solange sie ruhig steht.

**Weiter geht es** in der nächsten Lektion „Hydraulik: kleine Kraft, große Wirkung“: Dort nutzt du den Druck in einer Flüssigkeit, um mit einer kleinen Kraft eine große zu erzeugen.`,
    zh: `**水塔：** 过去常把水塔建在山丘上，让水面尽可能高。水塔还能缓冲用水波动：早晨用水很多时，水位只会慢慢下降。

**高楼：** 很高的建筑里，管网的压强不够供到最高几层。那里用增压泵把水送上去——这与你在实验里得到的 7 楼的结果相符。

**地下室：** 那里的 Δh 最大，所以最底层的压强最高。管道和龙头必须能承受它。

**同样的原理：** 工地上的水管水平仪用透明软管里的水指示等高：两端的水位一样高。浇水壶也是这样：壶放稳时，壶嘴里的水位和壶身里一样高。

**接下来**的一课是“液压：小力大作用”：在那里你要利用液体中的压强，用一个小力产生一个大力。`,
    en: `**Water tower:** in the past, water towers were often built on hills so that the water level lies as high as possible. A tower also evens out swings in use: when a lot of water is used in the morning, the level falls only slowly.

**High-rise buildings:** in very tall buildings the pressure from the network is not enough for the top floors. There, booster pumps push the water up – this fits your result for the 7th floor in the experiment.

**In the basement:** Δh is greatest there, so the pressure on the lowest floors is highest. Pipes and fittings have to withstand it.

**The same principle:** a hose level on a building site shows equal heights with water in a transparent hose: the water stands equally high at both ends. In a watering can, too, the water in the spout stands as high as in the can while it rests.

**Next up** is the lesson "Hydraulics: small force, big effect": there you use the pressure in a liquid to produce a large force from a small one.`
  },
  quiz: [
    {
      q: { de: 'Ein Hahn liegt 30 m unter dem Wasserspiegel des Turms. Das Wasser ruht. Wie groß ist der Druck ungefähr (0,0981 bar pro Meter)?', zh: '一个龙头在水塔水面以下 30 m，水是静止的。压强大约多大（每米 0.0981 bar）？', en: 'A tap lies 30 m below the water level of the tower. The water is at rest. About how large is the pressure (0.0981 bar per metre)?' },
      options: [
        { de: 'etwa 2,9 bar', zh: '约 2.9 bar', en: 'about 2.9 bar' },
        { de: 'etwa 29 bar', zh: '约 29 bar', en: 'about 29 bar' },
        { de: 'etwa 0,29 bar', zh: '约 0.29 bar', en: 'about 0.29 bar' }
      ],
      answer: 0,
      explain: { de: '30 m · 0,0981 bar/m = 2,943 bar ≈ 2,9 bar. Die anderen Werte sind um den Faktor 10 verschoben.', zh: '30 m · 0.0981 bar/m = 2.943 bar ≈ 2.9 bar。其他数值差了 10 倍。', en: '30 m · 0.0981 bar/m = 2.943 bar ≈ 2.9 bar. The other values are off by a factor of 10.' }
    },
    {
      q: { de: 'Ein Turm hat 40 m Wasserstand, das Wasser ruht. Ein Hahn im 4. Stock (12 m hoch) und einer im 8. Stock (24 m hoch) hängen am selben Netz. Wo ist der Druck größer?', zh: '水塔水位 40 m，水是静止的。4 楼（高 12 m）和 8 楼（高 24 m）各有一个龙头，接在同一管网上。哪里的压强更大？', en: 'A tower has a water level of 40 m and the water is at rest. A tap on the 4th floor (12 m up) and one on the 8th floor (24 m up) are on the same network. Where is the pressure greater?' },
      options: [
        { de: 'im 4. Stock: Δh = 28 m, Druck ≈ 2,75 bar', zh: '4 楼：Δh = 28 m，压强约 2.75 bar', en: 'on the 4th floor: Δh = 28 m, pressure ≈ 2.75 bar' },
        { de: 'im 8. Stock: Δh = 16 m, Druck ≈ 1,57 bar', zh: '8 楼：Δh = 16 m，压强约 1.57 bar', en: 'on the 8th floor: Δh = 16 m, pressure ≈ 1.57 bar' },
        { de: 'Beide gleich, weil sie am selben Netz hängen.', zh: '两者相同，因为接在同一管网上。', en: 'Both equal, because they are on the same network.' }
      ],
      answer: 0,
      explain: { de: 'Der tiefer liegende Hahn hat den größeren Höhenunterschied zum Wasserspiegel: 40 m − 12 m = 28 m gegenüber 40 m − 24 m = 16 m.', zh: '位置较低的龙头与水面的高度差更大：40 m − 12 m = 28 m，而 40 m − 24 m = 16 m。', en: 'The lower tap has the larger height difference to the water level: 40 m − 12 m = 28 m versus 40 m − 24 m = 16 m.' }
    },
    {
      q: { de: 'Im 2. Stock (6 m hoch) soll bei ruhendem Wasser mindestens 1,5 bar herrschen. Auf welche Höhe (ganze Meter) muss der Wasserspiegel im Turm mindestens steigen?', zh: '在 2 楼（高 6 m），水静止时压强至少要有 1.5 bar。水塔水位（整米）至少要升到多高？', en: 'On the 2nd floor (6 m up) there should be at least 1.5 bar with the water at rest. To what height (whole metres) must the water level in the tower rise at least?' },
      options: [
        { de: '22 m', zh: '22 m', en: '22 m' },
        { de: '15 m', zh: '15 m', en: '15 m' },
        { de: '9 m', zh: '9 m', en: '9 m' },
        { de: '16 m', zh: '16 m', en: '16 m' }
      ],
      answer: 0,
      explain: { de: 'Nötig sind Δh ≥ 15,3 m. Der Hahn liegt 6 m hoch, also muss der Spiegel mindestens 6 m + 15,3 m = 21,3 m hoch stehen – in ganzen Metern 22 m. Bei 16 m ergäbe sich nur Δh = 10 m, also 0,98 bar.', zh: '需要 Δh ≥ 15.3 m。龙头高 6 m，所以水位至少 6 m + 15.3 m = 21.3 m——取整为 22 m。水位 16 m 时只有 Δh = 10 m，即 0.98 bar。', en: 'You need Δh ≥ 15.3 m. The tap is 6 m up, so the level must be at least 6 m + 15.3 m = 21.3 m – in whole metres 22 m. At 16 m you would only get Δh = 10 m, that is 0.98 bar.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => 3, note: 'floor height in m (given)' },
    { v: 15, calc: () => 5 * 3, note: '5th floor height in m' },
    { v: 16, calc: () => 31 - 15, note: 'Δh tower 31 m, 5th floor' },
    { v: 1.57, calc: () => 0.0981 * 16, note: 'pressure at Δh = 16 m in bar' },
    { v: 15, calc: () => 30 - 15, note: 'Δh tower 30 m, 5th floor' },
    { v: 1.47, calc: () => 0.0981 * 15, note: 'pressure at Δh = 15 m in bar' },
    { v: 18, calc: () => 6 * 3, note: '6th floor height in m' },
    { v: 17, calc: () => 35 - 18, note: 'Δh tower 35 m, 6th floor' },
    { v: 1.67, calc: () => 0.0981 * 17, note: 'pressure at Δh = 17 m' },
    { v: 21, calc: () => 7 * 3, note: '7th floor height in m' },
    { v: 14, calc: () => 35 - 21, note: 'Δh tower 35 m, 7th floor' },
    { v: 1.37, calc: () => 0.0981 * 14, note: 'pressure at Δh = 14 m' },
    { v: 156960, calc: () => 1000 * 9.81 * 16, note: 'pressure at Δh = 16 m in Pa' },
    { v: 9810, calc: () => 1000 * 9.81 * 1, note: 'pressure per metre in Pa' },
    { v: 0.0981, calc: () => 9810 / 100000, note: 'bar per metre' },
    { v: 15.3, calc: () => 1.5 / 0.0981, note: 'Δh needed for 1.5 bar in m (rounded)' },
    { v: 2.943, calc: () => 30 * 0.0981, note: 'quiz 1' },
    { v: 2.9, calc: () => 30 * 0.0981, note: 'quiz 1 rounded' },
    { v: 28, calc: () => 40 - 12, note: 'quiz 2 Δh 4th floor' },
    { v: 2.75, calc: () => 28 * 0.0981, note: 'quiz 2 pressure 4th floor' },
    { v: 16, calc: () => 40 - 24, note: 'quiz 2 Δh 8th floor' },
    { v: 21.3, calc: () => 6 + 1.5 / 0.0981, note: 'quiz 3 minimum level in m' },
    { v: 10, calc: () => 16 - 6, note: 'quiz 3 Δh at level 16 m' },
    { v: 0.98, calc: () => 10 * 0.0981, note: 'quiz 3 pressure at Δh = 10 m' }
  ]
});
