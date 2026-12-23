/* R-C10 · Wissen: Atemluft in der Raumkapsel / 太空舱里的空气 / Breathing air in a space capsule */
Lab.deep({
  id: 'R-C10',
  lead: {
    de: 'In einer dichten Raumkapsel sammelt sich das ausgeatmete Kohlenstoffdioxid an. Festes **Lithiumhydroxid** bindet es chemisch. Die Reaktionsgleichung verrät, wie viel Kilogramm davon die Mission mitnehmen muss.',
    zh: '在密闭的太空舱里，呼出的二氧化碳会越积越多。固体**氢氧化锂**能用化学反应把它固定住。化学方程式告诉我们任务必须带多少千克。',
    en: 'In a sealed space capsule the exhaled carbon dioxide piles up. Solid **lithium hydroxide** binds it chemically. The chemical equation tells us how many kilograms of it the mission has to take along.'
  },
  seen: {
    de: `**Die Kapsel.** Im Labor siehst du eine durchsichtige Kapsel mit den Personen an Bord. Daneben liegen kleine Würfel, einer für jedes Kilogramm Lithiumhydroxid. Am Anfang waren es drei Personen und 12 kg. Die Anzeige meldete: 12 kg LiOH binden 11,00 kg CO₂ und reichen für 3,67 Tage.

**Deine Vorhersage.** Für das CO₂, das eine Person an einem Tag ausatmet (1 kg), braucht man etwa 1,1 kg LiOH. Das ist nur wenig mehr als die Masse des Gases selbst.

**Vorrat für drei Personen.** Die Kapsel sollte für 3 Tage versorgt sein. Du hast den Regler für die Masse in ganzen Kilogramm verstellt.

**Wie viele dürfen mit?** Danach lag der Vorrat bei 12 kg fest, und du hast die Besatzung verändert. Der Vorrat sollte mindestens 2 Tage reichen.

<table><tr><th>Personen</th><th>LiOH</th><th>reicht für</th><th>Ziel erreicht?</th></tr><tr><td>3</td><td>9 kg</td><td>2,75 Tage</td><td>nein (3 Tage)</td></tr><tr><td>3</td><td>10 kg</td><td>3,06 Tage</td><td>ja (3 Tage)</td></tr><tr><td>5</td><td>12 kg</td><td>2,20 Tage</td><td>ja (2 Tage)</td></tr><tr><td>6</td><td>12 kg</td><td>1,83 Tage</td><td>nein (2 Tage)</td></tr></table>

Also braucht man für drei Personen und 3 Tage mindestens 10 kg, und mit 12 kg dürfen höchstens 5 Personen für 2 Tage mitfliegen.`,
    zh: `**太空舱。** 实验室里有一个半透明的舱体，里面是舱内人员。旁边摆着小方块，每块代表一千克氢氧化锂。开始时是三个人和 12 kg。读数显示：12 kg LiOH 可吸收 11.00 kg CO₂，够用 3.67 天。

**你的预测。** 要吸收一个人一天呼出的 CO₂（1 kg），大约需要 1.1 kg LiOH。这只比气体本身的质量多一点。

**三个人的储备。** 舱内要维持 3 天。你按整千克调节了质量滑块。

**最多能带几个人？** 之后储备固定为 12 kg，你改变了乘员人数。储备至少要用 2 天。

<table><tr><th>人数</th><th>LiOH</th><th>够用</th><th>达到目标？</th></tr><tr><td>3</td><td>9 kg</td><td>2.75 天</td><td>否（3 天）</td></tr><tr><td>3</td><td>10 kg</td><td>3.06 天</td><td>是（3 天）</td></tr><tr><td>5</td><td>12 kg</td><td>2.20 天</td><td>是（2 天）</td></tr><tr><td>6</td><td>12 kg</td><td>1.83 天</td><td>否（2 天）</td></tr></table>

所以三个人用 3 天至少需要 10 kg；有 12 kg 时，若要用 2 天，最多 5 个人。`,
    en: `**The capsule.** In the lab you see a see-through capsule with the people on board. Next to it lie small cubes, one for every kilogram of lithium hydroxide. At the start there were three people and 12 kg. The readout said: 12 kg of LiOH bind 11.00 kg of CO₂ and last 3.67 days.

**Your prediction.** For the CO₂ that one person breathes out in a day (1 kg), you need about 1.1 kg of LiOH. That is only a little more than the mass of the gas itself.

**Supply for three people.** The capsule had to be supplied for 3 days. You moved the mass slider in whole kilograms.

**How many may fly?** Then the supply was fixed at 12 kg, and you changed the size of the crew. The supply had to last at least 2 days.

<table><tr><th>People</th><th>LiOH</th><th>lasts</th><th>goal reached?</th></tr><tr><td>3</td><td>9 kg</td><td>2.75 days</td><td>no (3 days)</td></tr><tr><td>3</td><td>10 kg</td><td>3.06 days</td><td>yes (3 days)</td></tr><tr><td>5</td><td>12 kg</td><td>2.20 days</td><td>yes (2 days)</td></tr><tr><td>6</td><td>12 kg</td><td>1.83 days</td><td>no (2 days)</td></tr></table>

So three people need at least 10 kg for 3 days, and with 12 kg at most 5 people may fly for 2 days.`
  },
  why: {
    de: `**Warum muss das CO₂ weg?** Beim Atmen nimmt dein Körper Sauerstoff auf und gibt Kohlenstoffdioxid ab. In einem Zimmer mit offenem Fenster verteilt sich das Gas. In einer dichten Kapsel kann es nicht entweichen. Zu viel CO₂ in der Atemluft macht müde, verursacht Kopfschmerzen und wird schließlich lebensgefährlich. Neuer Sauerstoff allein hilft dagegen nicht.

**Was passiert im Filter?** Lithiumhydroxid ist ein weißer, ätzender Feststoff. Die Kabinenluft wird durch eine Patrone mit diesem Stoff geblasen. Dort reagiert das CO₂ und wird Teil eines festen Salzes, des Lithiumcarbonats. Außerdem entsteht Wasser. Es ist eine [[neutralisation|Art Neutralisation]]: Die Base Lithiumhydroxid reagiert mit Kohlenstoffdioxid, das mit Wasser eine Säure (Kohlensäure) bildet.

**Warum ein Feststoff?** Die Patrone braucht weder Strom für die Reaktion noch Heizung. Die Luft muss nur durch die Körner strömen, dafür sorgt ein Gebläse. Die vielen kleinen Körner haben zusammen eine große Oberfläche. So trifft das Gas schnell auf den Feststoff.

**Vergleich:** Der Filter ist wie ein Parkhaus mit fester Zahl von Plätzen. Jedes CO₂-Teilchen belegt Plätze dauerhaft. Sind alle belegt, fährt kein weiteres mehr hinein, und die Patrone muss gewechselt werden. Mit je 2 Teilchen LiOH wird genau 1 [[molekuel]] CO₂ gebunden.

**Nichts geht verloren.** Nach der [[massenerhaltung]] sind vorher und nachher gleich viele Atome jeder Sorte da. Aus 48 g Lithiumhydroxid und 44 g CO₂ werden 74 g Lithiumcarbonat und 18 g Wasser, zusammen wieder 92 g. Die benutzte Patrone ist also schwerer als die neue. Das gilt sogar, wenn das ganze Wasser als Dampf entweicht, denn 74 g sind mehr als 48 g.

**Modell und Wirklichkeit.** Die Lektion rechnet mit 1 kg CO₂ pro Person und Tag. In Wirklichkeit hängt das davon ab, ob jemand schläft oder hart arbeitet. Außerdem reagiert in einer echten Patrone nicht jedes Körnchen. Deshalb nimmt man Reserven mit.`,
    zh: `**为什么必须除掉 CO₂？** 呼吸时身体吸进氧气，呼出二氧化碳。开着窗的房间里气体会散开。在密闭的舱里它跑不出去。空气中 CO₂ 太多会使人困倦、头痛，最后危及生命。单靠补充新的氧气解决不了这个问题。

**过滤器里发生了什么？** 氢氧化锂是一种白色的腐蚀性固体。舱内空气被吹过装有它的滤罐。CO₂ 在那里发生反应，变成固体盐——碳酸锂——的一部分。同时还生成水。这是一种[[neutralisation|中和反应]]：碱性的氢氧化锂与二氧化碳反应，二氧化碳遇水会形成一种酸（碳酸）。

**为什么用固体？** 滤罐里的反应不需要电，也不需要加热。只要让空气流过颗粒就行，这由风扇完成。许多小颗粒加起来表面积很大，气体很快就能碰到固体。

**比方：** 过滤器就像车位数目固定的停车场。每个 CO₂ 粒子都长期占着位置。车位占满后就再也停不进去，滤罐必须更换。每 2 个 LiOH 单元正好固定 1 个 CO₂ [[molekuel]]。

**什么都没有丢失。** 根据[[massenerhaltung]]，反应前后每种原子的数目相同。48 g 氢氧化锂和 44 g CO₂ 变成 74 g 碳酸锂和 18 g 水，合起来还是 92 g。所以用过的滤罐比新的重。即使水全部变成水蒸气跑掉也是如此，因为 74 g 大于 48 g。

**模型与现实。** 本课按每人每天 1 kg CO₂ 计算。实际数值取决于人是在睡觉还是在干重活。另外，真实滤罐里并不是每一粒都能反应。所以要多带一些作储备。`,
    en: `**Why must the CO₂ go?** When you breathe, your body takes in oxygen and gives off carbon dioxide. In a room with an open window the gas spreads out. In a sealed capsule it cannot escape. Too much CO₂ in the air makes people tired, causes headaches and in the end becomes deadly. Fresh oxygen alone does not solve this.

**What happens in the filter?** Lithium hydroxide is a white, corrosive solid. The cabin air is blown through a canister filled with it. There the CO₂ reacts and becomes part of a solid salt, lithium carbonate. Water is formed too. It is a [[neutralisation|kind of neutralisation]]: the base lithium hydroxide reacts with carbon dioxide, which forms an acid (carbonic acid) with water.

**Why a solid?** The reaction in the canister needs neither electricity nor heating. The air only has to flow through the grains, and a fan takes care of that. Together the many small grains have a large surface area. So the gas quickly meets the solid.

**Comparison:** the filter is like a car park with a fixed number of spaces. Every CO₂ particle takes up spaces for good. Once all are taken, no more can get in, and the canister has to be changed. For every 2 units of LiOH, exactly 1 [[molekuel]] of CO₂ is bound.

**Nothing is lost.** By [[massenerhaltung|conservation of mass]] there are as many atoms of each kind before as after. 48 g of lithium hydroxide and 44 g of CO₂ become 74 g of lithium carbonate and 18 g of water, together 92 g again. So a used canister is heavier than a new one. This is true even if all the water escapes as vapour, because 74 g is more than 48 g.

**Model and reality.** The lesson calculates with 1 kg of CO₂ per person and day. In reality this depends on whether someone is asleep or working hard. Also, not every grain reacts in a real canister. So reserves are taken along.`
  },
  formula: {
    intro: {
      de: 'Die [[koeffizient|Zahlen]] in der Reaktionsgleichung geben das Verhältnis der Stoffmengen an: 2 mol LiOH binden 1 mol CO₂. Mit den molaren Massen wird daraus ein Massenverhältnis: 2 · 24 g = 48 g LiOH für 44 g CO₂.',
      zh: '方程式中的[[koeffizient|系数]]给出物质的量之比：2 mol LiOH 吸收 1 mol CO₂。用摩尔质量换算成质量之比：2 · 24 g = 48 g LiOH 对应 44 g CO₂。',
      en: 'The [[koeffizient|numbers]] in the equation give the ratio of the amounts of substance: 2 mol of LiOH bind 1 mol of CO₂. With the molar masses this becomes a ratio of masses: 2 · 24 g = 48 g of LiOH for 44 g of CO₂.'
    },
    eq: {
      de: '2 LiOH + CO₂ → Li₂CO₃ + H₂O    m(LiOH) = m(CO₂) · 48/44    t = m(LiOH) · 44/48 : (N · 1 kg pro Tag)',
      zh: '2 LiOH + CO₂ → Li₂CO₃ + H₂O    m(LiOH) = m(CO₂) · 48/44    t = m(LiOH) · 44/48 ÷ (N · 每天 1 kg)',
      en: '2 LiOH + CO₂ → Li₂CO₃ + H₂O    m(LiOH) = m(CO₂) · 48/44    t = m(LiOH) · 44/48 ÷ (N · 1 kg per day)'
    },
    read: {
      de: '„Masse Lithiumhydroxid gleich Masse CO₂ mal 48 durch 44. Die Zeit ist die bindbare CO₂-Masse geteilt durch den Verbrauch der ganzen Besatzung pro Tag.“',
      zh: '“氢氧化锂质量等于 CO₂ 质量乘以 48 除以 44。时间等于能吸收的 CO₂ 质量除以全体乘员每天呼出的量。”',
      en: '"Mass of lithium hydroxide equals mass of CO₂ times 48 over 44. The time is the mass of CO₂ that can be bound divided by what the whole crew gives off per day."'
    },
    symbols: [
      ['m', { de: 'Masse, in kg', zh: '质量，单位 kg', en: 'mass, in kg' }],
      ['N', { de: 'Zahl der Personen', zh: '人数', en: 'number of people' }],
      ['t', { de: 'Zeit, die der Vorrat reicht, in Tagen', zh: '储备可用的时间，单位天', en: 'time the supply lasts, in days' }]
    ],
    example: {
      de: `**Wie viel für drei Personen und 3 Tage?** CO₂: 3 · 3 · 1 kg = 9 kg. LiOH: 9 kg · 48/44 ≈ 9,82 kg. In ganzen Kilogramm also 10 kg, denn 9 kg wären zu wenig.

**Wie lange reichen 12 kg für 5 Personen?** Gebunden werden 12 kg · 44/48 = 11 kg CO₂. Die Besatzung gibt 5 kg pro Tag ab, also reicht es 11 : 5 = 2,2 Tage.`,
      zh: `**三个人用 3 天需要多少？** CO₂：3 · 3 · 1 kg = 9 kg。LiOH：9 kg · 48/44 ≈ 9.82 kg。按整千克是 10 kg，因为 9 kg 不够。

**12 kg 够 5 个人用多久？** 能吸收 12 kg · 44/48 = 11 kg CO₂。全体每天呼出 5 kg，所以够用 11 ÷ 5 = 2.2 天。`,
      en: `**How much for three people and 3 days?** CO₂: 3 · 3 · 1 kg = 9 kg. LiOH: 9 kg · 48/44 ≈ 9.82 kg. In whole kilograms that is 10 kg, because 9 kg would be too little.

**How long do 12 kg last for 5 people?** They bind 12 kg · 44/48 = 11 kg of CO₂. The crew gives off 5 kg per day, so it lasts 11 ÷ 5 = 2.2 days.`
    },
    deeper: {
      de: 'Warum gerade Lithium? Auch Natriumhydroxid bindet CO₂: 2 NaOH + CO₂ → Na₂CO₃ + H₂O. NaOH hat aber die molare Masse 40 g/mol, also braucht man 80 g für 44 g CO₂. Für 1 kg CO₂ sind das etwa 1,82 kg NaOH statt 1,09 kg LiOH. Lithium ist das leichteste Metall, und beim Start einer Rakete zählt jedes Kilogramm.',
      zh: '为什么偏偏用锂？氢氧化钠也能吸收 CO₂：2 NaOH + CO₂ → Na₂CO₃ + H₂O。但 NaOH 的摩尔质量是 40 g/mol，所以吸收 44 g CO₂ 需要 80 g。吸收 1 kg CO₂ 约需 1.82 kg NaOH，而 LiOH 只需 1.09 kg。锂是最轻的金属，火箭发射时每一千克都很重要。',
      en: 'Why lithium of all things? Sodium hydroxide also binds CO₂: 2 NaOH + CO₂ → Na₂CO₃ + H₂O. But NaOH has a molar mass of 40 g/mol, so you need 80 g for 44 g of CO₂. For 1 kg of CO₂ that is about 1.82 kg of NaOH instead of 1.09 kg of LiOH. Lithium is the lightest metal, and at a rocket launch every kilogram counts.'
    }
  },
  mistakes: [
    {
      claim: { de: '„48 g LiOH binden 48 g CO₂.“', zh: '“48 g LiOH 吸收 48 g CO₂。”', en: '"48 g of LiOH bind 48 g of CO₂."' },
      fix: { de: 'Die Gleichung vergleicht Teilchenzahlen, nicht Gramm. 2 mol LiOH wiegen 48 g, 1 mol CO₂ wiegt 44 g. Deshalb muss man immer mit 48/44 umrechnen.', zh: '方程式比较的是粒子数目，不是克数。2 mol LiOH 重 48 g，1 mol CO₂ 重 44 g。所以必须用 48/44 来换算。', en: 'The equation compares numbers of particles, not grams. 2 mol of LiOH weigh 48 g, 1 mol of CO₂ weighs 44 g. So you always have to convert with 48/44.' }
    },
    {
      claim: { de: '„Der Filter macht aus CO₂ wieder Sauerstoff.“', zh: '“过滤器把 CO₂ 变回氧气。”', en: '"The filter turns CO₂ back into oxygen."' },
      fix: { de: 'Es entstehen nur Lithiumcarbonat und Wasser. Sauerstoff wird nicht frei. Er muss getrennt mitgeführt oder auf andere Weise erzeugt werden.', zh: '反应只生成碳酸锂和水，不放出氧气。氧气要另外携带或用别的方法制取。', en: 'Only lithium carbonate and water are formed. No oxygen is set free. It has to be carried separately or produced in another way.' }
    },
    {
      claim: { de: '„Die Patrone ist ein Sieb, das man nur ausklopfen muss.“', zh: '“滤罐像筛子，抖一抖就能再用。”', en: '"The canister is a sieve that only needs to be shaken out."' },
      fix: { de: 'Das CO₂ ist nicht bloß hängen geblieben. Es ist chemisch in einem neuen Stoff gebunden. Durch Ausklopfen bekommt man kein Lithiumhydroxid zurück.', zh: 'CO₂ 不是简单地被挡住了，而是化学结合在一种新物质里。抖一抖并不能得到氢氧化锂。', en: 'The CO₂ has not simply got stuck. It is chemically bound in a new substance. Shaking does not give you lithium hydroxide back.' }
    },
    {
      claim: { de: '„Doppelt so viele Personen: Der Vorrat reicht gleich lange.“', zh: '“人数翻倍，储备用的时间一样长。”', en: '"Twice as many people: the supply lasts just as long."' },
      fix: { de: 'Doppelt so viele Personen atmen doppelt so viel CO₂ aus. Derselbe Vorrat reicht dann nur halb so lange.', zh: '人数翻倍，呼出的 CO₂ 也翻倍。同样的储备只能用一半时间。', en: 'Twice as many people breathe out twice as much CO₂. The same supply then lasts only half as long.' }
    }
  ],
  life: {
    de: `**Raumfahrt:** Die Apollo-Kapseln und die Space Shuttles hatten Patronen mit Lithiumhydroxid. Bei Apollo 13 mussten die Astronauten einen Adapter basteln, damit die eckigen Patronen der Kommandokapsel in die Anlage der Mondfähre passten. Die Internationale Raumstation nutzt vor allem Filter, die das CO₂ wieder abgeben und dadurch viele Male arbeiten.

**Auf der Erde:** Bei Narkosegeräten und manchen Tauchgeräten, die Atemluft im Kreis führen, bindet sogenannter Atemkalk das CO₂. Er besteht hauptsächlich aus Calciumhydroxid und ist billiger. Für dieselbe Menge CO₂ braucht man davon aber mehr Masse, deshalb ist er für die Raumfahrt weniger geeignet.

**Wie geht es weiter?** In der nächsten Lektion „Der Handwärmer: Wärme aus rostendem Eisen“ rechnest du wieder mit einer Reaktionsgleichung, diesmal mit der Wärme, die dabei frei wird.`,
    zh: `**航天：** 阿波罗飞船和航天飞机都使用装氢氧化锂的滤罐。阿波罗 13 号上，宇航员不得不自制一个转接器，让指令舱的方形滤罐能装到登月舱的系统上。国际空间站主要使用能把 CO₂ 再放出来、因而可以反复工作的过滤器。

**在地球上：** 麻醉机和一些让呼吸气体循环使用的潜水装置里，用所谓的钠石灰吸收 CO₂。它主要成分是氢氧化钙，价格便宜。但吸收同样多的 CO₂ 需要更大的质量，所以不太适合航天。

**接下来学什么？** 在下一课“暖手包：生锈的铁放出热量”中，你会再次用化学方程式计算，这次还要算反应放出的热量。`,
    en: `**Space flight:** The Apollo capsules and the Space Shuttles had canisters with lithium hydroxide. On Apollo 13 the astronauts had to build an adapter so that the square canisters of the command module fitted the system of the lunar module. The International Space Station mainly uses filters that give the CO₂ off again and can therefore work many times.

**On Earth:** In anaesthesia machines and some diving sets that recycle the breathing gas, so-called soda lime binds the CO₂. It consists mainly of calcium hydroxide and is cheaper. But you need more mass of it for the same amount of CO₂, so it is less suited to space flight.

**What comes next?** In the next lesson, "The hand warmer: heat from rusting iron", you calculate with a chemical equation again, this time including the heat that is released.`
  },
  quiz: [
    {
      q: { de: 'Eine Person atmet 1 kg CO₂ pro Tag aus. Wie viel LiOH ist für 2 Personen und 2 Tage mindestens nötig, wenn alles reagiert?', zh: '每人每天呼出 1 kg CO₂。若 LiOH 全部反应，2 个人用 2 天至少需要多少？', en: 'One person breathes out 1 kg of CO₂ per day. How much LiOH is needed at least for 2 people and 2 days if all of it reacts?' },
      options: [
        { de: 'etwa 4,4 kg', zh: '约 4.4 kg', en: 'about 4.4 kg' },
        { de: 'etwa 2,2 kg', zh: '约 2.2 kg', en: 'about 2.2 kg' },
        { de: 'etwa 3,7 kg', zh: '约 3.7 kg', en: 'about 3.7 kg' }
      ],
      answer: 0,
      explain: { de: 'CO₂: 2 · 2 · 1 kg = 4 kg. LiOH: 4 kg · 48/44 ≈ 4,36 kg.', zh: 'CO₂：2 · 2 · 1 kg = 4 kg。LiOH：4 kg · 48/44 ≈ 4.36 kg。', en: 'CO₂: 2 · 2 · 1 kg = 4 kg. LiOH: 4 kg · 48/44 ≈ 4.36 kg.' }
    },
    {
      q: { de: '6 mol LiOH reagieren vollständig mit genügend CO₂. Wie viel CO₂ wird gebunden?', zh: '6 mol LiOH 与足量 CO₂ 完全反应。吸收多少 CO₂？', en: '6 mol of LiOH react completely with enough CO₂. How much CO₂ is bound?' },
      options: [
        { de: '3 mol', zh: '3 mol', en: '3 mol' },
        { de: '6 mol', zh: '6 mol', en: '6 mol' },
        { de: '12 mol', zh: '12 mol', en: '12 mol' }
      ],
      answer: 0,
      explain: { de: 'Laut Gleichung kommen auf 2 mol LiOH genau 1 mol CO₂.', zh: '按方程式，2 mol LiOH 对应 1 mol CO₂。', en: 'By the equation, 2 mol of LiOH go with exactly 1 mol of CO₂.' }
    },
    {
      q: { de: 'Ein fester LiOH-Vorrat reicht für 3 Personen 4 Tage. Wie lange reicht er für 6 Personen, wenn jede gleich viel CO₂ ausatmet?', zh: '一定量的 LiOH 够 3 个人用 4 天。若每人呼出的 CO₂ 相同，够 6 个人用多久？', en: 'A fixed supply of LiOH lasts 4 days for 3 people. How long does it last for 6 people if each breathes out the same amount of CO₂?' },
      options: [
        { de: '2 Tage', zh: '2 天', en: '2 days' },
        { de: '4 Tage', zh: '4 天', en: '4 days' },
        { de: '8 Tage', zh: '8 天', en: '8 days' }
      ],
      answer: 0,
      explain: { de: 'Doppelt so viele Personen brauchen pro Tag doppelt so viel, also reicht der Vorrat halb so lange.', zh: '人数翻倍，每天的需要量也翻倍，所以时间减半。', en: 'Twice as many people need twice as much per day, so the supply lasts half as long.' }
    }
  ],
  ledger: [
    { v: 11.00, calc: () => 12 * 44 / 48, note: 'kg CO2 bound by 12 kg LiOH' },
    { v: 3.67, calc: () => 12 * 44 / 48 / 3, note: 'days n=3 m=12' },
    { v: 1.1, calc: () => 48 / 44, note: 'kg LiOH per kg CO2' },
    { v: 2.75, calc: () => 9 * 44 / 48 / 3, note: 'days n=3 m=9' },
    { v: 3.06, calc: () => 10 * 44 / 48 / 3, note: 'days n=3 m=10' },
    { v: 2.20, calc: () => 12 * 44 / 48 / 5, note: 'days n=5 m=12' },
    { v: 1.83, calc: () => 12 * 44 / 48 / 6, note: 'days n=6 m=12' },
    { v: 74, calc: () => 2 * 7 + 12 + 3 * 16, note: 'g Li2CO3 per mol' },
    { v: 18, calc: () => 2 + 16, note: 'g H2O per mol' },
    { v: 92, calc: () => 48 + 44, note: 'total mass g' },
    { v: 9.82, calc: () => 9 * 48 / 44, note: 'kg LiOH for 9 kg CO2' },
    { v: 1.82, calc: () => 80 / 44, note: 'kg NaOH per kg CO2' },
    { v: 1.09, calc: () => 48 / 44, note: 'kg LiOH per kg CO2' },
    { v: 4.36, calc: () => 4 * 48 / 44, note: 'quiz LiOH for 4 kg CO2' },
    { v: 4.4, calc: () => 4 * 48 / 44, note: 'quiz option' }
  ]
});
