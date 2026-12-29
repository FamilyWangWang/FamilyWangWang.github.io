/* H-C07 · Wissen: Wasserhärte mit EDTA bestimmen */
Lab.deep({
  id: 'H-C07',
  lead: {
    de: 'Ein Molekül mit sechs Greifarmen fängt Calcium-Ionen einzeln ein. Ein Farbstoff meldet, wann das letzte vergeben ist. Aus den Millilitern wird die Härte des Wassers.',
    zh: '一种有六只手臂的分子把钙离子一个个抓住，一种染料报告最后一个何时被抓走。由毫升数就能算出水的硬度。',
    en: 'A molecule with six grabbing arms catches calcium ions one by one. A dye reports when the last one has been taken. The millilitres then give the hardness of the water.'
  },
  seen: {
    de: 'Je 50 mL Wasser, titriert mit EDTA-Lösung, c = 0,010 mol/L:\n\n<table><tr><th>Probe</th><th>Verbrauch</th><th>Calcium und Magnesium</th><th>Härte</th></tr><tr><td>Regenwasser</td><td>0,5 mL</td><td>0,1 mmol/L</td><td>0,56 °dH</td></tr><tr><td>Leitungswasser</td><td>15,0 mL</td><td>3,0 mmol/L</td><td>16,8 °dH</td></tr><tr><td>dasselbe, abgekocht</td><td>5,0 mL</td><td>1,0 mmol/L</td><td>5,6 °dH</td></tr><tr><td>Probe X</td><td>10,0 mL</td><td>2,0 mmol/L</td><td>11,2 °dH</td></tr></table>\n\nFarbe: weinrot, kurz vor dem Ende violett, dann blau.',
    zh: '每次取 50 mL 水，用 EDTA 溶液滴定，c = 0.010 mol/L：\n\n<table><tr><th>样品</th><th>用量</th><th>钙和镁</th><th>硬度</th></tr><tr><td>雨水</td><td>0.5 mL</td><td>0.1 mmol/L</td><td>0.56 °dH</td></tr><tr><td>自来水</td><td>15.0 mL</td><td>3.0 mmol/L</td><td>16.8 °dH</td></tr><tr><td>同一种水，煮沸后</td><td>5.0 mL</td><td>1.0 mmol/L</td><td>5.6 °dH</td></tr><tr><td>样品 X</td><td>10.0 mL</td><td>2.0 mmol/L</td><td>11.2 °dH</td></tr></table>\n\n颜色：酒红，快到终点时变紫，然后变蓝。',
    en: '50 mL of water each, titrated with EDTA solution, c = 0.010 mol/L:\n\n<table><tr><th>sample</th><th>used</th><th>calcium and magnesium</th><th>hardness</th></tr><tr><td>rainwater</td><td>0.5 mL</td><td>0.1 mmol/L</td><td>0.56 °dH</td></tr><tr><td>tap water</td><td>15.0 mL</td><td>3.0 mmol/L</td><td>16.8 °dH</td></tr><tr><td>the same, boiled</td><td>5.0 mL</td><td>1.0 mmol/L</td><td>5.6 °dH</td></tr><tr><td>sample X</td><td>10.0 mL</td><td>2.0 mmol/L</td><td>11.2 °dH</td></tr></table>\n\nColour: wine red, violet shortly before the end, then blue.'
  },
  why: {
    de: '**Woher kommt der Kalk im Wasser?** Regenwasser enthält fast nur gelöstes Kohlendioxid und ist deshalb leicht sauer. Sickert es durch Kalkstein, löst es ihn langsam auf: Es entstehen Calcium-Ionen und Hydrogencarbonat-Ionen. In Gegenden mit Granit bleibt das Wasser weich, auf Kalkboden wird es hart.\n\n**Was macht EDTA so besonders?** Viele Stoffe halten ein Metall-Ion nur an einer Stelle fest. EDTA hat **sechs** Stellen und legt sich ganz um das Ion herum. Ein solches Molekül nennt man Chelator, nach dem griechischen Wort für Krebsschere. Will sich ein Arm lösen, halten die fünf anderen fest. Deshalb wird praktisch jedes Calcium-[[ion|Ion]] gefangen, und zwar immer eines pro EDTA-Teilchen, ganz gleich ob es zwei oder drei Ladungen trägt.\n\n**Woher weiß man, wann Schluss ist?** Calcium-Ionen und EDTA sind farblos. Darum gibt man am Anfang ein paar Körnchen eines Farbstoffs dazu, Eriochromschwarz T. Er ist blau, wenn er frei ist, und weinrot, wenn er ein Magnesium- oder Calcium-Ion festhält. Zuerst greift sich das EDTA alle freien Ionen. Erst ganz zuletzt nimmt es auch dem Farbstoff sein Ion weg, denn es bindet stärker. In diesem Moment schlägt die Farbe um.\n\n**Warum wird es vorher violett?** Kurz vor dem Ende ist ein Teil des Farbstoffs schon frei, also blau, der andere noch gebunden, also rot. Gemischt sieht das violett aus. Jetzt gibt man nur noch einzelne Tropfen zu und schwenkt jedes Mal um. Ein Tropfen sind etwa 0,05 mL. Das reicht für eine Genauigkeit unter einem Prozent.\n\n**Wozu der Puffer mit pH 10?** Die Greifarme des EDTA tragen in saurer Lösung Wasserstoff-Ionen und sind damit besetzt. Bei pH 10 sind genug Arme frei. Der Puffer sorgt dafür, dass das so bleibt, obwohl beim Fangen der Metall-Ionen Wasserstoff-Ionen frei werden. Viel höher darf der pH-Wert auch nicht sein, sonst fällt Magnesium als Hydroxid aus und fehlt in der Rechnung.\n\n**Was geschieht beim Kochen?** Kohlendioxid entweicht, und die Lösung kann den Kalk nicht mehr halten: Ca²⁺ + 2 HCO₃⁻ → CaCO₃ + CO₂ + H₂O. Der feste Kalk setzt sich als Kesselstein ab. Dieser Anteil heißt **vorübergehende Härte**. In unserem Wasser waren es 2 von 3 mmol/L. Der Rest gehört zu Ionen wie Sulfat oder Chlorid. Beim Kochen fällt er nicht aus und heißt **bleibende Härte**. Wer das Wasser dabei stark einkocht, muss den Verlust mit destilliertem Wasser ergänzen, sonst misst er zu viel.\n\n**Ist hartes Wasser ungesund?** Nein. Calcium und Magnesium sind lebenswichtig, und hartes Wasser trägt etwas zur Versorgung bei. Es ärgert nur Maschinen und braucht mehr Waschmittel.\n\n**Wie titriert man sauber?** Bürette mit der EDTA-Lösung vorspülen, Trichter wieder abnehmen, in Augenhöhe am unteren Rand der Wölbung ablesen. Die erste Titration macht man zügig, um den ungefähren Wert zu finden. Danach folgen zwei bis drei genaue. Liegen sie höchstens 0,1 mL auseinander, bildet man den Mittelwert.\n\n**Warum genau 50 mL Probe?** Mit weniger Wasser wäre der Verbrauch klein, und ein einzelner Tropfen würde das Ergebnis stark verändern. Beim Regenwasser siehst du das Problem: 0,5 mL sind nur zehn Tropfen. Dort nimmt man besser 200 mL Probe oder eine verdünnte EDTA-Lösung.',
    zh: '**水里的钙从哪里来？** 雨水几乎只含溶解的二氧化碳，所以略带酸性。它渗过石灰岩时，会慢慢把岩石溶解，生成钙离子和碳酸氢根离子。在花岗岩地区水很软，在石灰岩地区水就硬。\n\n**EDTA 有什么特别？** 许多物质只在一个位置抓住金属离子。EDTA 有**六个**位置，能把离子整个包起来。这种分子叫螯合剂，“螯”就是蟹钳。一只手臂想松开，另外五只还抓着。所以几乎每个钙[[ion|离子]]都会被抓住，而且总是一个 EDTA 抓一个离子，不管它带两个还是三个电荷。\n\n**怎样知道该停了？** 钙离子和 EDTA 都是无色的。所以开始时加几粒染料：铬黑 T。它游离时是蓝色，抓着镁离子或钙离子时是酒红色。EDTA 先抓走所有游离的离子。到最后，它连染料手里的离子也夺走，因为它结合得更牢。就在这一刻，颜色变了。\n\n**为什么之前会变紫？** 快到终点时，一部分染料已经游离，是蓝色，另一部分还结合着，是红色。混在一起看上去就是紫色。这时只能一滴一滴地加，每次都要摇匀。一滴约 0.05 mL，误差可以小于百分之一。\n\n**为什么要 pH 10 的缓冲液？** 在酸性溶液里，EDTA 的手臂抓着氢离子，腾不出来。pH 10 时有足够的手臂空着。抓住金属离子时会放出氢离子，缓冲液使 pH 保持不变。pH 也不能太高，否则镁会变成氢氧化物沉淀，计算时就漏掉了。\n\n**煮沸时发生了什么？** 二氧化碳逸出，溶液再也留不住钙：Ca²⁺ + 2 HCO₃⁻ → CaCO₃ + CO₂ + H₂O。固体碳酸钙沉积下来，就是水垢。这一部分叫**暂时硬度**。我们的水里是 3 mmol/L 中的 2。其余的钙与硫酸根或氯离子等相配，煮沸时不会析出，叫**永久硬度**。如果煮得水少了很多，要用蒸馏水补足，否则测得偏大。\n\n**硬水有害健康吗？** 不会。钙和镁是人体必需的，喝硬水还能补充一点。它只是给机器添麻烦，也多费洗涤剂。\n\n**怎样滴定才规范？** 先用 EDTA 溶液润洗滴定管，取下漏斗，平视凹液面最低处读数。第一次滴得快些，找出大致数值。然后再精确滴定两三次。如果相差不超过 0.1 mL，就取平均值。\n\n**为什么正好取 50 mL？** 水样太少，用量就小，一滴之差会使结果改变很多。雨水就有这个问题：0.5 mL 只有十滴。这时最好取 200 mL 水样，或者用稀一些的 EDTA 溶液。',
    en: '**Where does the lime in water come from?** Rainwater contains almost only dissolved carbon dioxide and is therefore slightly acidic. If it seeps through limestone, it slowly dissolves it: calcium ions and hydrogencarbonate ions form. In regions with granite the water stays soft, on limestone it becomes hard.\n\n**What makes EDTA so special?** Many substances hold a metal ion at only one place. EDTA has **six** places and wraps itself right round the ion. Such a molecule is called a chelator, after the Greek word for a crab\'s claw. If one arm wants to let go, the other five hold on. So practically every calcium [[ion|ion]] is caught, and always one per EDTA particle, whether it carries two or three charges.\n\n**How does one know when to stop?** Calcium ions and EDTA are colourless. So at the start one adds a few grains of a dye, eriochrome black T. It is blue when free and wine red when it holds a magnesium or calcium ion. First the EDTA grabs all free ions. Only at the very end does it take the ion away from the dye too, because it binds more strongly. At this moment the colour changes.\n\n**Why does it turn violet before that?** Shortly before the end part of the dye is already free, that is blue, the other part still bound, that is red. Mixed, this looks violet. Now one adds only single drops and swirls each time. One drop is about 0.05 mL. That is enough for an accuracy better than one per cent.\n\n**What is the buffer of pH 10 for?** In acidic solution the arms of EDTA carry hydrogen ions and are thus occupied. At pH 10 enough arms are free. The buffer makes sure that this stays so, although hydrogen ions are released when metal ions are caught. The pH must not be much higher either, otherwise magnesium settles out as hydroxide and is missing in the calculation.\n\n**What happens on boiling?** Carbon dioxide escapes, and the solution can no longer hold the lime: Ca²⁺ + 2 HCO₃⁻ → CaCO₃ + CO₂ + H₂O. The solid lime settles as scale. This part is called **temporary hardness**. In our water it was 2 of 3 mmol/L. The rest belongs to ions such as sulfate or chloride. It does not settle on boiling and is called **permanent hardness**. Whoever boils away much of the water has to make up the loss with distilled water, otherwise the reading is too large.\n\n**Is hard water unhealthy?** No. Calcium and magnesium are vital, and hard water contributes a little to the supply. It only annoys machines and needs more detergent.\n\n**How does one titrate cleanly?** Rinse the burette with the EDTA solution, take the funnel off again, read at eye level at the lower edge of the curve. The first titration is done quickly to find the rough value. Two or three careful ones follow. If they differ by at most 0.1 mL, one takes the mean.\n\n**Why exactly 50 mL of sample?** With less water the amount used would be small, and a single drop would change the result a lot. With rainwater you see the problem: 0.5 mL is only ten drops. There one had better take 200 mL of sample or a diluted EDTA solution.'
  },
  formula: {
    intro: {
      de: 'Weil ein EDTA genau ein Ion fängt, gilt am Umschlagpunkt:',
      zh: '因为一个 EDTA 正好抓一个离子，所以在变色点有：',
      en: 'Because one EDTA catches exactly one ion, at the colour change:'
    },
    eq: 'c(Ca²⁺) = c(EDTA) · V(EDTA) : V(Probe)',
    read: {
      de: 'Konzentration der Ionen gleich Konzentration mal Volumen der EDTA-Lösung, geteilt durch das Volumen der Wasserprobe.',
      zh: '离子浓度等于 EDTA 溶液的浓度乘以体积，再除以水样的体积。',
      en: 'Concentration of the ions equals concentration times volume of the EDTA solution, divided by the volume of the water sample.'
    },
    symbols: [
      ['c(Ca²⁺)', { de: 'Calcium- und Magnesium-Ionen zusammen', zh: '钙离子和镁离子的总浓度', en: 'calcium and magnesium ions together' }],
      ['c(EDTA)', { de: 'Konzentration der EDTA-Lösung', zh: 'EDTA 溶液的浓度', en: 'concentration of the EDTA solution' }],
      ['V', { de: 'Volumen, beide in derselben Einheit', zh: '体积，两者单位相同', en: 'volume, both in the same unit' }]
    ],
    example: {
      de: 'Leitungswasser: 0,010 mol/L · 15,0 mL : 50 mL = 0,0030 mol/L = 3,0 mmol/L. Mal 5,6 ergibt 16,8 °dH.',
      zh: '自来水：0.010 mol/L · 15.0 mL ÷ 50 mL = 0.0030 mol/L = 3.0 mmol/L。乘以 5.6 得 16.8 °dH。',
      en: 'Tap water: 0.010 mol/L · 15.0 mL : 50 mL = 0.0030 mol/L = 3.0 mmol/L. Times 5.6 gives 16.8 °dH.'
    },
    deeper: {
      de: 'Woher kommt die Zahl 5,6? Ein Grad deutscher Härte war einmal festgelegt als 10 mg Calciumoxid pro Liter. Calciumoxid hat 56,1 g/mol, also sind 10 mg gerade 0,178 mmol. Und 1 mmol/L sind 1 : 0,178 = 5,6 Grad. Man kann Calcium und Magnesium auch getrennt bestimmen. Bei pH 12 fällt Magnesium als Hydroxid aus, und mit einem anderen Farbstoff titriert man das Calcium allein. Verbraucht dieselbe Probe dann nur 11,0 mL statt 15,0 mL, so stecken 2,2 mmol/L Calcium und 0,8 mmol/L Magnesium darin. In Prüfungen rechnet man oft in Milligramm um: 2,2 mmol/L · 40,1 g/mol = 88 mg Calcium pro Liter.',
      zh: '5.6 这个数从哪里来？德国硬度一度原来规定为每升 10 mg 氧化钙。氧化钙的摩尔质量是 56.1 g/mol，所以 10 mg 正是 0.178 mmol。1 mmol/L 就是 1 ÷ 0.178 = 5.6 度。钙和镁还可以分别测定。pH 12 时，镁以氢氧化物沉淀，再用另一种染料单独滴定钙。如果同一水样这时只用 11.0 mL，而不是 15.0 mL，就说明含钙 2.2 mmol/L、镁 0.8 mmol/L。考试中常要换算成毫克：2.2 mmol/L · 40.1 g/mol = 每升 88 mg 钙。',
      en: 'Where does the number 5.6 come from? One degree of German hardness was once defined as 10 mg of calcium oxide per litre. Calcium oxide has 56.1 g/mol, so 10 mg are just 0.178 mmol. And 1 mmol/L is 1 : 0.178 = 5.6 degrees. Calcium and magnesium can also be determined separately. At pH 12 magnesium settles out as hydroxide, and with another dye one titrates the calcium alone. If the same sample then needs only 11.0 mL instead of 15.0 mL, it contains 2.2 mmol/L of calcium and 0.8 mmol/L of magnesium. In exams one often converts to milligrams: 2.2 mmol/L · 40.1 g/mol = 88 mg of calcium per litre.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Härte hat etwas mit dem pH-Wert zu tun.“', zh: '“硬度和 pH 是一回事。”', en: '"Hardness has to do with pH."' },
      fix: {
        de: 'Härte zählt Calcium- und Magnesium-Ionen, der pH-Wert Wasserstoff-Ionen. Das sind verschiedene Größen.',
        zh: '硬度数的是钙、镁离子，pH 看的是氢离子。这是不同的量。',
        en: 'Hardness counts calcium and magnesium ions, pH hydrogen ions. These are different quantities.'
      }
    },
    {
      claim: { de: '„Ca²⁺ hat zwei Ladungen, also braucht es zwei EDTA.“', zh: '“Ca²⁺ 有两个电荷，所以需要两个 EDTA。”', en: '"Ca²⁺ has two charges, so it needs two EDTA."' },
      fix: { de: 'EDTA umschließt das ganze Ion. Es ist immer eins zu eins.', zh: 'EDTA 把整个离子包住，总是一对一。', en: 'EDTA encloses the whole ion. It is always one to one.' }
    },
    {
      claim: {
        de: '„Ich rechne mit 15 mL statt mit 0,015 L, das ist ja egal.“',
        zh: '“用 15 mL 代替 0.015 L 计算，反正一样。”',
        en: '"I calculate with 15 mL instead of 0.015 L, it does not matter."'
      },
      fix: {
        de: 'Beim Verhältnis zweier Volumen ist es egal. Für die Stoffmenge n = c · V muss das Volumen in Litern stehen.',
        zh: '求两个体积之比时无所谓。但求物质的量 n = c · V 时，体积必须用升。',
        en: 'For the ratio of two volumes it does not matter. For the amount of substance n = c · V the volume has to be in litres.'
      }
    }
  ],
  life: {
    de: '**Spülmaschine.** Sie enthält einen Ionenaustauscher, der Calcium gegen Natrium tauscht. Zum Auffrischen füllt man Salz ein und stellt die örtliche Wasserhärte am Gerät ein.\n\n**Entkalken.** Zitronensäure löst Kalk. Man nimmt sie kalt, denn in der Hitze bildet sich schwer lösliches Calciumcitrat.\n\n**Tee.** In hartem Wasser schwimmt auf schwarzem Tee ein dünner Film. Daran ist Calcium beteiligt.\n\n**EDTA in der Medizin.** Bei einer Bleivergiftung bekommen Patienten eine Calcium-Verbindung des EDTA. Sie fängt Blei-Ionen im Blut ein, und der Körper scheidet sie aus.',
    zh: '**洗碗机。** 里面有离子交换器，用钠换走钙。加盐是为了让它恢复能力，机器上还要设定当地的水硬度。\n\n**除垢。** 柠檬酸能溶解水垢。要用冷的，因为加热时会生成难溶的柠檬酸钙。\n\n**茶。** 用硬水泡红茶，表面会浮一层薄膜，其中就有钙的作用。\n\n**医学上的 EDTA。** 铅中毒的病人会用 EDTA 的钙化合物。它抓住血液中的铅离子，再由身体排出。',
    en: '**Dishwasher.** It contains an ion exchanger that swaps calcium for sodium. To refresh it one fills in salt and sets the local water hardness on the machine.\n\n**Descaling.** Citric acid dissolves lime. One uses it cold, because in the heat calcium citrate forms, which dissolves poorly.\n\n**Tea.** In hard water a thin film floats on black tea. Calcium plays a part in it.\n\n**EDTA in medicine.** In lead poisoning patients get a calcium compound of EDTA. It catches lead ions in the blood, and the body gets rid of them.'
  },
  quiz: [
    {
      q: {
        de: '100 mL Mineralwasser verbrauchen 40,0 mL EDTA mit c = 0,010 mol/L. Wie groß ist die Konzentration der Ionen?',
        zh: '100 mL 矿泉水用去 40.0 mL EDTA，c = 0.010 mol/L。离子浓度是多少？',
        en: '100 mL of mineral water use 40.0 mL of EDTA with c = 0.010 mol/L. What is the concentration of the ions?'
      },
      options: [
        { de: '0,40 mmol/L', zh: '0.40 mmol/L', en: '0.40 mmol/L' },
        { de: '4,0 mmol/L', zh: '4.0 mmol/L', en: '4.0 mmol/L' },
        { de: '40 mmol/L', zh: '40 mmol/L', en: '40 mmol/L' }
      ],
      answer: 1,
      explain: { de: '0,010 · 40 : 100 = 0,0040 mol/L.', zh: '0.010 · 40 ÷ 100 = 0.0040 mol/L。', en: '0.010 · 40 : 100 = 0.0040 mol/L.' }
    },
    {
      q: {
        de: 'Die Bürette war noch nass von destilliertem Wasser, als du die EDTA-Lösung einfülltest. Wie wirkt sich das aus?',
        zh: '装 EDTA 溶液时，滴定管里还沾着蒸馏水。这有什么影响？',
        en: 'The burette was still wet with distilled water when you filled in the EDTA solution. What is the effect?'
      },
      options: [
        { de: 'Der Verbrauch wird zu groß.', zh: '用量偏大。', en: 'Too much is used.' },
        { de: 'Der Verbrauch wird zu klein.', zh: '用量偏小。', en: 'Too little is used.' },
        { de: 'Es ändert sich nichts.', zh: '没有影响。', en: 'Nothing changes.' }
      ],
      answer: 0,
      explain: {
        de: 'Die Lösung ist etwas verdünnt. Man braucht mehr davon für dieselben Ionen.',
        zh: '溶液被冲稀了一点，抓同样多的离子需要更多溶液。',
        en: 'The solution is slightly diluted. One needs more of it for the same ions.'
      }
    },
    {
      q: {
        de: 'Ein Wasser braucht vor dem Kochen 12 mL EDTA, danach 9 mL, bei gleicher Probenmenge. Welcher Teil der Härte ist vorübergehend?',
        zh: '同样多的某种水，煮沸前用 12 mL EDTA，煮沸后用 9 mL。暂时硬度占几分之几？',
        en: 'A water needs 12 mL of EDTA before boiling and 9 mL after, for equal samples. What part of the hardness is temporary?'
      },
      options: [
        { de: 'drei Viertel', zh: '四分之三', en: 'three quarters' },
        { de: 'ein Drittel', zh: '三分之一', en: 'one third' },
        { de: 'ein Viertel', zh: '四分之一', en: 'one quarter' }
      ],
      answer: 2,
      explain: { de: '3 mL von 12 mL sind ausgefallen.', zh: '12 mL 中有 3 mL 对应的部分析出了。', en: '3 mL out of 12 mL have settled out.' }
    },
    {
      q: { de: 'Warum schlägt der Farbstoff erst ganz am Ende um?', zh: '染料为什么到最后才变色？', en: 'Why does the dye change only at the very end?' },
      options: [
        {
          de: 'EDTA nimmt zuerst die freien Ionen, dann erst die des Farbstoffs.',
          zh: 'EDTA 先抓游离的离子，最后才夺走染料上的。',
          en: 'EDTA takes the free ions first and only then those of the dye.'
        },
        { de: 'Der Farbstoff löst sich sehr langsam.', zh: '染料溶解得很慢。', en: 'The dye dissolves very slowly.' },
        { de: 'Der Puffer ist erst dann verbraucht.', zh: '缓冲液到那时才用完。', en: 'The buffer is used up only then.' }
      ],
      answer: 0,
      explain: {
        de: 'Solange noch freie Ionen da sind, bleibt der Farbstoff besetzt und rot.',
        zh: '只要还有游离的离子，染料就一直结合着，呈红色。',
        en: 'As long as free ions are present, the dye stays occupied and red.'
      }
    }
  ],
  ledger: [
    { v: 3, calc: () => 10 * 15 / 50, note: 'mmol/L' },
    { v: 16.8, calc: () => 3 * 5.6, note: '°dH' },
    { v: 11.2, calc: () => 2 * 5.6, note: '°dH' },
    { v: 0.56, calc: () => 0.1 * 5.6, note: '°dH' },
    { v: 0.178, calc: () => 10 / 56.1, note: 'mmol' },
    { v: 5.6, calc: () => 56.1 / 10, note: '°dH' },
    { v: 2.2, calc: () => 10 * 11 / 50, note: 'mmol/L' },
    { v: 0.8, calc: () => 3 - 2.2, note: 'mmol/L' },
    { v: 88, calc: () => 2.2 * 40.1, note: 'mg/L' },
    { v: 4, calc: () => 10 * 40 / 100, note: 'mmol/L' }
  ]
});
