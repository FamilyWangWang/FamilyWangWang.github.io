/* R-C03 · Aktivierungsenergie und Katalyse / 活化能与催化 / Activation energy and catalysis */
Lab.lesson({
  id: 'R-C03',
  requires: [{ src: 'sims/ea3d.js', module: true }],
  sim: () => Sims.ea3d({ T: 20, cat: false, chart: 'profile' }),
  steps: [
    {
      type: 'explain',
      sim: { T: 20, cat: false, chart: 'profile', reset: true, locked: ['T', 'cat', 'chart'] },
      text: {
        de: 'Im Modell bewegen sich Teilchen und stoßen ständig zusammen. Trotzdem reagieren nur wenige: Bei einem Zusammenstoß müssen erst Bindungen gelockert werden, bevor neue entstehen können. Dafür braucht man eine Mindestenergie – die [[aktivierungsenergie]] Eₐ.\n\nDas Diagramm zeigt den Energieverlauf: Die Edukte müssen über einen „Berg“ (den **Übergangszustand**), bevor sie zu den Produkten „hinabrollen“. Hier ist die Reaktion exotherm: Die Produkte haben weniger Energie, ΔH ist negativ.\n\nOrange blitzen die Teilchen auf, deren Zusammenstoß energiereich genug war.',
        zh: '模型中的粒子在运动并不断碰撞。尽管如此，只有少数粒子发生反应：碰撞时必须先削弱原有的化学键，才能形成新的键。为此需要一个最低能量——[[aktivierungsenergie]] Eₐ。\n\n图表显示了能量变化：反应物必须先越过一座"山"（**过渡态**），然后才能"滚下"变成生成物。这里的反应是放热的：生成物的能量较低，ΔH 为负。\n\n碰撞能量足够大的粒子会闪烁并变成橙色。',
        en: 'In the model particles move and collide all the time. Even so, only a few react: in a collision bonds must first be loosened before new ones can form. That needs a minimum energy – the [[aktivierungsenergie]] Eₐ.\n\nThe chart shows the energy profile: the reactants have to get over a "hill" (the **transition state**) before they "roll down" to the products. Here the reaction is exothermic: the products have less energy, ΔH is negative.\n\nParticles whose collision had enough energy flash orange.'
      }
    },
    {
      type: 'explain',
      sim: { T: 20, cat: false, chart: 'dist', locked: ['T', 'cat', 'chart'] },
      text: {
        de: 'Nicht alle Teilchen sind gleich schnell. Die Kurve zeigt, wie viele Teilchen welche Energie haben (Maxwell-Boltzmann-Verteilung): Die meisten haben eine mittlere Energie, wenige sehr viel.\n\nNur die Teilchen rechts von Eₐ (farbige Fläche) haben genug Energie zum Reagieren.\n\n**Modell:** Damit man im Bild Reaktionen sieht, ist Eₐ hier stark verkleinert. Bei echten Reaktionen ist der Anteil oft winzig – etwa ein Teilchen von einer Milliarde.',
        zh: '并非所有粒子都一样快。曲线显示有多少粒子具有怎样的能量（麦克斯韦-玻尔兹曼分布）：大多数粒子的能量居中，只有少数能量很高。\n\n只有位于 Eₐ 右侧（彩色区域）的粒子才有足够的能量发生反应。\n\n**模型：**为了能在画面中看到反应，这里的 Eₐ 被大大缩小了。在真实的反应中，这个比例往往极小——大约十亿个粒子中只有一个。',
        en: 'Not all particles are equally fast. The curve shows how many particles have which energy (Maxwell–Boltzmann distribution): most have a medium energy, a few have a lot.\n\nOnly the particles to the right of Eₐ (coloured area) have enough energy to react.\n\n**Model:** so that reactions can be seen in the picture, Eₐ is made much smaller here. In real reactions the share is often tiny – about one particle in a billion.'
      }
    },
    {
      type: 'task',
      sim: { T: 20, cat: false, chart: 'dist', locked: ['cat'] },
      text: {
        de: 'Erhöhe die Temperatur auf mindestens 80 °C. Beobachte die Kurve und die farbige Fläche.',
        zh: '把温度升高到至少 80 °C。观察曲线和彩色区域。',
        en: 'Raise the temperature to at least 80 °C. Watch the curve and the coloured area.'
      },
      goal: s => s.T >= 80,
      done: {
        de: 'Die Kurve wird flacher und breiter und verschiebt sich zu höheren Energien. Die Aktivierungsenergie bleibt gleich – aber die Fläche rechts von Eₐ wächst deutlich. Darum reagieren bei höherer Temperatur viel mehr Zusammenstöße.\n\nDie Teilchen stoßen auch etwas häufiger zusammen, doch das macht nur wenig aus. Der Hauptgrund für die [[rgt_regel]] ist der größere Anteil energiereicher Teilchen.',
        zh: '曲线变得更平、更宽，并向更高能量的方向移动。活化能保持不变——但 Eₐ 右侧的面积明显增大。所以温度更高时，有多得多的碰撞能够发生反应。\n\n粒子碰撞得也稍微频繁一些，但这只起很小的作用。[[rgt_regel]]的主要原因是高能粒子的比例增大了。',
        en: 'The curve becomes flatter and wider and shifts to higher energies. The activation energy stays the same – but the area to the right of Eₐ grows clearly. That is why far more collisions react at a higher temperature.\n\nThe particles also collide a little more often, but that makes only a small difference. The main reason for the [[rgt_regel]] is the larger share of high-energy particles.'
      }
    },
    {
      type: 'predict',
      sim: { T: 20, cat: false, chart: 'profile', locked: ['T', 'cat', 'chart'] },
      text: {
        de: 'Ein [[katalysator]] beschleunigt eine Reaktion, ohne dass man erwärmt, und liegt nach der Reaktion unverändert vor. Wie wirkt er?',
        zh: '[[katalysator]]能在不加热的情况下加快反应，并且在反应结束后保持不变。它是怎样起作用的？',
        en: 'A [[katalysator]] speeds up a reaction without heating, and is unchanged after the reaction. How does it work?'
      },
      options: [
        { de: 'Er gibt den Teilchen zusätzliche Bewegungsenergie.', zh: '它给粒子提供额外的动能。', en: 'It gives the particles extra kinetic energy.' },
        { de: 'Er ermöglicht einen anderen Reaktionsweg mit niedrigerer Aktivierungsenergie.', zh: '它提供另一条活化能更低的反应途径。', en: 'It makes another reaction path possible with a lower activation energy.' },
        { de: 'Er senkt die Energie der Produkte, sodass die Reaktion stärker exotherm wird.', zh: '它降低生成物的能量，使反应放出更多的热。', en: 'It lowers the energy of the products, so that the reaction becomes more exothermic.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { T: 20, cat: false, chart: 'profile', reset: true, locked: ['T'] },
      text: {
        de: 'Schalte den Katalysator ein. Vergleiche beide Diagramme.',
        zh: '打开催化剂。比较两个图表。',
        en: 'Switch on the catalyst. Compare both charts.'
      },
      goal: s => s.seen.includes('cat') && s.seen.includes('chart:dist') && s.seen.includes('chart:profile') && s.cat,
      done: {
        de: 'Mit Katalysator läuft die Reaktion über einen anderen Weg mit **niedrigerem Berg** (gestrichelt). Bei derselben Temperatur liegen jetzt viel mehr Teilchen rechts von Eₐ – die Reaktion wird schneller.\n\nEdukte und Produkte bleiben dieselben, deshalb ändert sich die Reaktionsenergie ΔH nicht. Der Katalysator geht zwar Zwischenschritte ein, wird am Ende aber zurückgebildet.',
        zh: '有催化剂时，反应经过另一条途径，**山更低**（虚线）。在相同温度下，现在有多得多的粒子位于 Eₐ 右侧——反应变快了。\n\n反应物和生成物不变，所以反应热 ΔH 不变。催化剂虽然参与了中间步骤，但最后又重新生成。',
        en: 'With the catalyst the reaction takes another path with a **lower hill** (dashed). At the same temperature many more particles now lie to the right of Eₐ – the reaction becomes faster.\n\nReactants and products stay the same, so the reaction energy ΔH does not change. The catalyst does take part in intermediate steps, but it is re-formed at the end.'
      }
    },
    {
      type: 'explain',
      sim: { T: 20, cat: true, chart: 'profile', locked: [] },
      text: {
        de: 'Katalysatoren sind überall:\n\n• Der **Abgaskatalysator** im Auto (Platin, Rhodium, Palladium) wandelt CO, Stickoxide und unverbrannte Kohlenwasserstoffe in CO₂, N₂ und H₂O um.\n• Bei der **Ammoniaksynthese** (Haber-Bosch-Verfahren) beschleunigt ein Eisenkatalysator die Reaktion von N₂ und H₂.\n• **Enzyme** sind die Katalysatoren der Lebewesen. Das Enzym Katalase zersetzt z. B. giftiges Wasserstoffperoxid in Wasser und Sauerstoff – millionenfach schneller als ohne Enzym.\n\nProbiere Temperatur und Katalysator noch einmal frei aus.',
        zh: '催化剂无处不在：\n\n• 汽车的**尾气催化转化器**（铂、铑、钯）把 CO、氮氧化物和未燃烧的烃转化为 CO₂、N₂ 和 H₂O。\n• 在**合成氨**（哈伯-博施法）中，铁催化剂加快了 N₂ 和 H₂ 的反应。\n• **酶**是生物体内的催化剂。例如，过氧化氢酶把有毒的过氧化氢分解为水和氧气——比没有酶时快数百万倍。\n\n再自由地试一试温度和催化剂吧。',
        en: 'Catalysts are everywhere:\n\n• The **catalytic converter** in a car (platinum, rhodium, palladium) turns CO, nitrogen oxides and unburnt hydrocarbons into CO₂, N₂ and H₂O.\n• In **ammonia synthesis** (Haber–Bosch process) an iron catalyst speeds up the reaction of N₂ and H₂.\n• **Enzymes** are the catalysts of living things. The enzyme catalase, for example, breaks down poisonous hydrogen peroxide into water and oxygen – millions of times faster than without the enzyme.\n\nTry temperature and catalyst freely once more.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum reagiert nicht jeder Zusammenstoß zweier Edukt-Teilchen?', zh: '为什么并不是两个反应物粒子的每次碰撞都能发生反应？', en: 'Why does not every collision of two reactant particles lead to a reaction?' },
          options: [{ de: 'Die Energie des Zusammenstoßes ist oft kleiner als die Aktivierungsenergie.', zh: '碰撞的能量常常小于活化能。', en: 'The energy of the collision is often smaller than the activation energy.' }, { de: 'Die Teilchen sind zu klein.', zh: '粒子太小了。', en: 'The particles are too small.' }, { de: 'Bei einem Zusammenstoß geht immer Masse verloren.', zh: '每次碰撞都会损失质量。', en: 'Mass is always lost in a collision.' }],
          answer: 0,
          explain: { de: 'Nur Zusammenstöße mit mindestens Eₐ (und passender Ausrichtung der Teilchen) führen zur Reaktion.', zh: '只有能量至少达到 Eₐ（并且粒子取向合适）的碰撞才能引起反应。', en: 'Only collisions with at least Eₐ (and a suitable orientation of the particles) lead to a reaction.' }
        },
        {
          q: { de: 'Was ändert ein Katalysator NICHT?', zh: '催化剂不会改变什么？', en: 'What does a catalyst NOT change?' },
          options: [{ de: 'die Aktivierungsenergie', zh: '活化能', en: 'the activation energy' }, { de: 'die Reaktionsgeschwindigkeit', zh: '反应速率', en: 'the rate of reaction' }, { de: 'die Reaktionsenergie ΔH', zh: '反应热 ΔH', en: 'the reaction energy ΔH' }],
          answer: 2,
          explain: { de: 'Anfang (Edukte) und Ende (Produkte) bleiben gleich – also auch ΔH. Der Katalysator senkt nur den Berg dazwischen.', zh: '起点（反应物）和终点（生成物）不变——所以 ΔH 也不变。催化剂只是降低了中间的那座山。', en: 'Start (reactants) and end (products) stay the same – and so does ΔH. The catalyst only lowers the hill in between.' }
        },
        {
          q: { de: 'Lebensmittel halten sich im Kühlschrank länger. Welche Erklärung passt?', zh: '食物在冰箱里能保存得更久。哪种解释是正确的？', en: 'Food keeps longer in the fridge. Which explanation fits?' },
          options: [{ de: 'In der Kälte ist die Aktivierungsenergie der Zersetzungsreaktionen größer.', zh: '低温下分解反应的活化能更大。', en: 'In the cold the activation energy of the decay reactions is larger.' }, { de: 'In der Kälte haben weniger Teilchen genug Energie, um die Aktivierungsenergie zu überwinden.', zh: '低温下能量足以越过活化能的粒子更少。', en: 'In the cold fewer particles have enough energy to overcome the activation energy.' }, { de: 'In der Kälte stoßen die Teilchen überhaupt nicht mehr zusammen.', zh: '低温下粒子完全不再碰撞。', en: 'In the cold the particles no longer collide at all.' }],
          answer: 1,
          explain: { de: 'Eₐ hängt nicht von der Temperatur ab. Bei niedriger Temperatur ist aber der Anteil energiereicher Teilchen kleiner – die Zersetzung (auch die Arbeit der Enzyme in Bakterien) läuft langsamer.', zh: 'Eₐ 与温度无关。但温度低时高能粒子的比例更小——分解反应（包括细菌中酶的作用）进行得更慢。', en: 'Eₐ does not depend on temperature. But at low temperature the share of high-energy particles is smaller – decay (including the work of enzymes in bacteria) runs more slowly.' }
        }
      ]
    }
  ]
});
