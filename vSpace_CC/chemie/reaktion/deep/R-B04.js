/* R-B04 · Wissen: Verbrennung und das Branddreieck / 燃烧与燃烧三角形 / Combustion and the fire triangle */
Lab.deep({
  id: 'R-B04',
  lead: {
    de: 'Eine [[verbrennung|Verbrennung]] ist eine Reaktion mit Sauerstoff, die Licht und Wärme liefert. Ein Feuer brennt nur, wenn **Brennstoff, Sauerstoff und Zündtemperatur** gleichzeitig da sind. Fehlt eines davon, geht es aus.',
    zh: '[[verbrennung]]是与氧气发生的、放出光和热的反应。只有当**可燃物、氧气和着火温度**同时具备时，火才能燃烧。缺少其中任何一个，火就熄灭。',
    en: 'A [[verbrennung|combustion]] is a reaction with oxygen that gives off light and heat. A fire burns only when **fuel, oxygen and ignition temperature** are there at the same time. If one of them is missing, it goes out.'
  },
  seen: {
    de: `**Das Feuer.** In der Feuerschale brannte Holz. Dann hast du drei Löschmethoden ausprobiert. Im Diagramm wurde jedes Mal eine Seite des Dreiecks gestrichelt:

<table><tr><th>Methode</th><th>fehlende Seite</th></tr><tr><td>Löschdecke</td><td>Sauerstoff</td></tr><tr><td>Wasser</td><td>Zündtemperatur</td></tr><tr><td>Holz wegnehmen</td><td>Brennstoff</td></tr></table>

**Die Kerze.** Du hast ein Glas über eine brennende Kerze gestülpt. Vorgegeben war: Unter einem Glas mit 0,5 L Luft geht sie nach 12 s aus. Für 1 L hast du zuerst geschätzt und dann nachgeprüft: Nach 23 s brannte die Kerze noch, nach 24 s war sie erloschen.

Diese Werte zeigt das Labor beim 1-L-Glas:

<table><tr><th>Zeit</th><th>Sauerstoffanteil</th><th>Kerze</th></tr><tr><td>0 s</td><td>21,0 %</td><td>brennt</td></tr><tr><td>12 s</td><td>18,5 %</td><td>brennt</td></tr><tr><td>23 s</td><td>16,2 %</td><td>brennt</td></tr><tr><td>24 s</td><td>16,0 %</td><td>erloschen</td></tr></table>`,
    zh: `**营火。** 火盆里的木柴在燃烧。然后你试了三种灭火方法。图中每次都有三角形的一条边变成虚线：

<table><tr><th>方法</th><th>缺少的边</th></tr><tr><td>灭火毯</td><td>氧气</td></tr><tr><td>水</td><td>着火温度</td></tr><tr><td>拿走木柴</td><td>可燃物</td></tr></table>

**蜡烛。** 你把玻璃杯罩在点燃的蜡烛上。题目给出：在装有 0.5 L 空气的玻璃杯下，蜡烛 12 s 后熄灭。对于 1 L 的杯子，你先预测，再验证：23 s 时蜡烛还在燃烧，24 s 时已经熄灭。

实验室里 1 L 玻璃杯显示的数值：

<table><tr><th>时间</th><th>氧气含量</th><th>蜡烛</th></tr><tr><td>0 s</td><td>21.0 %</td><td>燃烧</td></tr><tr><td>12 s</td><td>18.5 %</td><td>燃烧</td></tr><tr><td>23 s</td><td>16.2 %</td><td>燃烧</td></tr><tr><td>24 s</td><td>16.0 %</td><td>熄灭</td></tr></table>`,
    en: `**The fire.** Wood was burning in the fire bowl. Then you tried three ways of extinguishing. Each time one side of the triangle in the diagram turned into a dashed line:

<table><tr><th>Method</th><th>missing side</th></tr><tr><td>Fire blanket</td><td>oxygen</td></tr><tr><td>Water</td><td>ignition temperature</td></tr><tr><td>Remove the wood</td><td>fuel</td></tr></table>

**The candle.** You put a glass upside down over a burning candle. You were told: under a glass with 0.5 L of air it goes out after 12 s. For 1 L you first predicted and then checked: after 23 s the candle was still burning, after 24 s it was out.

The lab shows these values for the 1 L glass:

<table><tr><th>Time</th><th>oxygen share</th><th>candle</th></tr><tr><td>0 s</td><td>21.0 %</td><td>burns</td></tr><tr><td>12 s</td><td>18.5 %</td><td>burns</td></tr><tr><td>23 s</td><td>16.2 %</td><td>burns</td></tr><tr><td>24 s</td><td>16.0 %</td><td>out</td></tr></table>`
  },
  why: {
    de: `**Was passiert beim Verbrennen?** Eine Verbrennung ist eine [[chem_reaktion|chemische Reaktion]]. Der Brennstoff verbindet sich mit Sauerstoff, und es entstehen neue Stoffe. Bei Holz und Kerzenwachs sind das vor allem die Gase Kohlenstoffdioxid und Wasserdampf. Deshalb scheint der Brennstoff zu „verschwinden“.

**Warum braucht man eine Zündtemperatur?** Holz liegt jahrelang an der Luft und brennt nicht. Erst wenn es heiß genug ist, beginnt die Reaktion. Die [[zuendtemperatur|Zündtemperatur]] ist die niedrigste Temperatur, bei der sich ein Stoff an der Luft von selbst entzündet. Ein brennendes Streichholz erhitzt eine kleine Stelle so stark. Danach liefert das Feuer selbst die Wärme, die den nächsten Brennstoff erhitzt. So brennt es weiter.

**Vergleich:** Ein Feuer ist wie ein Hocker mit drei Beinen. Nimmst du irgendein Bein weg, kippt er um.

**Warum erlischt die Kerze?** Frische Luft enthält 21 % Sauerstoff. Die Flamme verbraucht davon, und unter dem Glas kommt nichts nach. Bei etwa 16 % reicht der Sauerstoff nicht mehr für die Flamme. Im größeren Glas ist mehr Sauerstoff, darum dauert es länger. Das Labor rechnet mit einem Modell: Der Anteil sinkt gleichmäßig, bis die Flamme ausgeht. Eine echte Kerze verhält sich nicht ganz so genau.`,
    zh: `**燃烧时发生了什么？** 燃烧是一种[[chem_reaktion]]。可燃物与氧气结合，生成新物质。木头和蜡烛蜡主要生成二氧化碳气体和水蒸气。所以可燃物好像“消失”了。

**为什么需要着火温度？** 木头在空气里放很多年也不会燃烧。只有温度足够高，反应才开始。[[zuendtemperatur]]是物质在空气中能够自行着火的最低温度。燃着的火柴能把一小处加热到这样高的温度。之后火自己放出的热量加热下一部分可燃物，火就继续燃烧。

**比方：** 火像一个三条腿的凳子。随便抽掉一条腿，它就倒了。

**蜡烛为什么熄灭？** 新鲜空气含 21 % 的氧气。火焰消耗氧气，而玻璃杯下没有补充。大约到 16 % 时，氧气不够维持火焰了。大杯子里氧气更多，所以时间更长。实验室用的是一个模型：氧气含量均匀下降，直到火焰熄灭。真实的蜡烛不会这么精确。`,
    en: `**What happens when something burns?** A combustion is a [[chem_reaktion|chemical reaction]]. The fuel combines with oxygen and new substances form. For wood and candle wax these are mainly the gases carbon dioxide and water vapour. That is why the fuel seems to "disappear".

**Why is an ignition temperature needed?** Wood can lie in the air for years without burning. The reaction starts only when it is hot enough. The [[zuendtemperatur|ignition temperature]] is the lowest temperature at which a substance catches fire in air by itself. A burning match heats a small spot that strongly. After that the fire itself supplies the heat that warms the next bit of fuel. So it keeps burning.

**Comparison:** A fire is like a stool with three legs. Take away any one leg and it falls over.

**Why does the candle go out?** Fresh air contains 21 % oxygen. The flame uses some of it, and under the glass nothing new gets in. At about 16 % there is no longer enough oxygen for the flame. A larger glass holds more oxygen, so it takes longer. The lab uses a model: the share falls evenly until the flame goes out. A real candle is not quite that precise.`
  },
  formula: {
    intro: {
      de: 'Im Modell des Labors ist die Brenndauer der Kerze proportional zum Volumen des Glases: doppeltes Volumen, doppelte Zeit.',
      zh: '在实验室的模型中，蜡烛的燃烧时间与玻璃杯的容积成正比：容积加倍，时间加倍。',
      en: 'In the lab\'s model the burning time of the candle is proportional to the volume of the glass: twice the volume, twice the time.'
    },
    eq: { de: 't = 24 s · V : 1 L', zh: 't = 24 s · V ÷ 1 L', en: 't = 24 s · V ÷ 1 L' },
    read: {
      de: '„t ist gleich 24 Sekunden mal V durch 1 Liter.“',
      zh: '“t 等于 24 秒乘以 V 除以 1 升。”',
      en: '"t equals 24 seconds times V divided by 1 litre."'
    },
    symbols: [
      ['t', { de: 'Zeit bis zum Erlöschen, in s', zh: '到熄灭为止的时间，单位 s', en: 'time until the candle goes out, in s' }],
      ['V', { de: 'Volumen des Glases, in L', zh: '玻璃杯的容积，单位 L', en: 'volume of the glass, in L' }]
    ],
    example: {
      de: 'Glas mit V = 0,75 L: t = 24 s · 0,75 = 18 s.',
      zh: '容积 V = 0.75 L 的玻璃杯：t = 24 s × 0.75 = 18 s。',
      en: 'Glass with V = 0.75 L: t = 24 s × 0.75 = 18 s.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Kerze geht aus, weil der ganze Sauerstoff verbraucht ist.“', zh: '“蜡烛熄灭是因为氧气全部用完了。”', en: '"The candle goes out because all the oxygen is used up."' },
      fix: { de: 'Im Modell bleiben 16 % Sauerstoff im Glas. Der Anteil ist nur zu klein, um die Flamme zu unterhalten.', zh: '模型中杯里还剩 16 % 的氧气。只是含量太低，维持不了火焰。', en: 'In the model 16 % oxygen remains in the glass. The share is just too small to keep the flame going.' }
    },
    {
      claim: { de: '„Zum Löschen muss man alle drei Seiten entfernen.“', zh: '“灭火必须把三条边都去掉。”', en: '"To put out a fire you have to remove all three sides."' },
      fix: { de: 'Eine genügt. Beim Zudecken zum Beispiel ist das Holz noch da und zunächst heiß, aber der Sauerstoff fehlt.', zh: '去掉一条就够了。例如盖上灭火毯后，木柴还在，起初也还是热的，但缺少氧气。', en: 'One is enough. When covering, for example, the wood is still there and at first still hot, but the oxygen is missing.' }
    },
    {
      claim: { de: '„Ohne Funken oder Flamme kann nichts anfangen zu brennen.“', zh: '“没有火花或火焰，什么都烧不起来。”', en: '"Without a spark or a flame nothing can start burning."' },
      fix: { de: 'Es genügt, dass ein Stoff seine Zündtemperatur erreicht. Überhitztes Fett in einer Pfanne kann sich von selbst entzünden.', zh: '只要物质达到着火温度就够了。锅里过热的油可能自己着火。', en: 'It is enough for a substance to reach its ignition temperature. Overheated fat in a pan can catch fire by itself.' }
    },
    {
      claim: { de: '„Wasser löscht jedes Feuer.“', zh: '“水能扑灭任何火。”', en: '"Water puts out every fire."' },
      fix: { de: 'Bei brennendem Fett verdampft das Wasser schlagartig und schleudert das Fett heraus. Nimm einen Deckel und schalte den Herd aus.', zh: '遇到燃烧的油，水会瞬间汽化，把油溅出来。应该盖上锅盖，关掉炉火。', en: 'On burning fat the water turns to steam instantly and throws the fat out. Use a lid and switch off the cooker.' }
    }
  ],
  life: {
    de: `**Küche:** Wer den Gasherd zudreht, nimmt der Flamme den Brennstoff weg. Der Deckel auf der brennenden Pfanne nimmt den Sauerstoff. Lass ihn liegen, bis alles abgekühlt ist, sonst kann das Fett wieder brennen. Trage die Pfanne nicht herum.

**Im Ernstfall:** Kinder löschen nicht allein. Rufe sofort Erwachsene. Wird das Feuer größer, geh hinaus, schließe die Tür und wähle den Notruf 112.

**Feuerwehr:** Wasser kühlt ein brennendes Haus. Bei Waldbränden schlägt man manchmal Schneisen: Dort fehlt dem Feuer der Brennstoff.

**Grill:** Wer mit einem Blasebalg Luft in die Glut pumpt, führt frischen Sauerstoff zu. Die Kohle glüht heller.

**Wie geht es weiter?** In der nächsten Lektion „Feuer löschen: Was hilft wann?“ findest du heraus, warum man nicht jedes Feuer mit Wasser löschen darf.`,
    zh: `**厨房：** 关掉煤气灶，就拿走了火焰的可燃物。给着火的锅盖上锅盖，就隔绝了氧气。在锅完全冷却之前不要揭开，否则油可能重新燃烧。不要端着锅走动。

**遇到真正的火情：** 小孩子不要独自灭火。立刻叫大人。如果火势变大，马上出去，关上门，拨打急救电话 112（欧洲通用）。

**消防：** 水能给着火的房子降温。扑救森林火灾时，有时会开辟隔离带：那里火没有可燃物。

**烧烤：** 用风箱向炭火鼓风，就送进了新鲜的氧气，木炭烧得更亮。

**接下来学什么？** 在下一课“灭火：什么时候用什么方法？”中，你会弄清为什么不是所有的火都能用水扑灭。`,
    en: `**Kitchen:** Turning off the gas cooker takes the fuel away from the flame. A lid on a burning pan takes away the oxygen. Leave it on until everything has cooled down, or the fat can catch fire again. Do not carry the pan around.

**In a real fire:** children should not fight a fire alone. Call an adult at once. If the fire grows, get out, close the door and ring the emergency number 112.

**Fire brigade:** Water cools a burning house. In forest fires people sometimes cut firebreaks: there the fire finds no fuel.

**Barbecue:** Pumping air into the embers with bellows supplies fresh oxygen. The charcoal glows brighter.

**What comes next?** In the next lesson, "Putting out fires: what helps when?", you find out why you must not put out every fire with water.`
  },
  quiz: [
    {
      q: { de: 'Ein Gasherd wird zugedreht und die Flamme geht aus. Welche Seite des Branddreiecks fehlt?', zh: '关掉煤气灶，火焰熄灭了。缺少了燃烧三角形的哪一条边？', en: 'A gas cooker is turned off and the flame goes out. Which side of the fire triangle is missing?' },
      options: [
        { de: 'der Brennstoff', zh: '可燃物', en: 'the fuel' },
        { de: 'der Sauerstoff', zh: '氧气', en: 'the oxygen' },
        { de: 'keine, die Flamme ist nur unsichtbar', zh: '一条也没缺，只是火焰看不见了', en: 'none, the flame is just invisible' }
      ],
      answer: 0,
      explain: { de: 'Es strömt kein Gas mehr nach. Sauerstoff ist in der Küche noch da.', zh: '煤气不再流出。厨房里仍然有氧气。', en: 'No more gas flows. There is still oxygen in the kitchen.' }
    },
    {
      q: { de: 'Im Modell brennt die Kerze unter einem Glas mit 0,5 L Luft 12 s. Wie lange brennt dieselbe Kerze unter einem Glas mit 0,25 L Luft?', zh: '在模型中，蜡烛在装有 0.5 L 空气的玻璃杯下燃烧 12 s。同一支蜡烛在装有 0.25 L 空气的玻璃杯下能燃烧多久？', en: 'In the model the candle burns for 12 s under a glass with 0.5 L of air. How long does the same candle burn under a glass with 0.25 L of air?' },
      options: [
        { de: '6 s', zh: '6 s', en: '6 s' },
        { de: '12 s', zh: '12 s', en: '12 s' },
        { de: '24 s', zh: '24 s', en: '24 s' }
      ],
      answer: 0,
      explain: { de: 'Halb so viel Luft enthält halb so viel Sauerstoff, also halbiert sich die Zeit.', zh: '一半的空气含一半的氧气，所以时间也减半。', en: 'Half as much air holds half as much oxygen, so the time is halved.' }
    },
    {
      q: { de: 'Trockenes Holz liegt an der Luft bei Zimmertemperatur. Warum brennt es nicht?', zh: '干木头在室温下放在空气中。它为什么不燃烧？', en: 'Dry wood lies in the air at room temperature. Why does it not burn?' },
      options: [
        { de: 'Die Zündtemperatur ist nicht erreicht.', zh: '没有达到着火温度。', en: 'The ignition temperature has not been reached.' },
        { de: 'Holz ist kein Brennstoff.', zh: '木头不是可燃物。', en: 'Wood is not a fuel.' },
        { de: 'In Zimmerluft ist kein Sauerstoff.', zh: '室内空气里没有氧气。', en: 'Room air contains no oxygen.' }
      ],
      answer: 0,
      explain: { de: 'Brennstoff und Sauerstoff sind da. Es fehlt nur die dritte Seite, die hohe Temperatur.', zh: '可燃物和氧气都有。只缺第三条边：高温。', en: 'Fuel and oxygen are there. Only the third side is missing, the high temperature.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 24 * 0.5, note: 's burn time, 0.5 L glass' },
    { v: 24, calc: () => 24 * 1, note: 's burn time, 1 L glass' },
    { v: 23, calc: () => 24 * 1 - 1, note: 's, last slider step with flame' },
    { v: 21, calc: () => 21, note: '% oxygen in fresh air' },
    { v: 16, calc: () => 21 - 5, note: '% oxygen when the flame goes out' },
    { v: 18.5, calc: () => 21 - 5 * 12 / 24, note: '% oxygen after 12 s, 1 L' },
    { v: 16.2, calc: () => Math.round((21 - 5 * 23 / 24) * 10) / 10, note: '% oxygen after 23 s, 1 L' },
    { v: 18, calc: () => 24 * 0.75, note: 's burn time, 0.75 L glass' },
    { v: 6, calc: () => 24 * 0.25, note: 's burn time, 0.25 L glass' }
  ]
});
