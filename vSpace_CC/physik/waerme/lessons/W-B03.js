/* W-B03 · Aggregatzustände / 物态变化 / States of matter */
Lab.lesson({
  id: 'W-B03',
  requires: ['sims/heater.js', { src: 'sims/heater3d.js', module: true }],
  sim: () => Sims.heater3d({ sub: 'ice', m: 200, speed: 50 }),
  steps: [
    {
      type: 'explain',
      sim: { sub: 'ice', m: 200, speed: 50, reset: true, records: [], locked: ['sub', 'm', 'on', 'record', 'reset'] },
      text: {
        de: 'Wasser gibt es als Eis ([[fest]]), als Wasser ([[fluessig]]) und als Wasserdampf ([[gasfoermig]]). Jede dieser drei Formen ist ein [[aggregatzustand]].\n\nRechts neben dem Diagramm siehst du das [[teilchenmodell]]: Im Eis sitzen die Teilchen auf festen Plätzen und zittern nur. Je wärmer der Stoff, desto heftiger bewegen sie sich.\n\nIm Becher liegen 200 g zerstoßenes Eis von −20 °C. Ein Tauchsieder mit 200 W soll es erwärmen. Der Zeitraffer läuft 50-mal schneller als die Wirklichkeit.',
        zh: '水可以是冰（[[fest]]）、水（[[fluessig]]）和水蒸气（[[gasfoermig]]）。每一种形态都是一种[[aggregatzustand]]。\n\n图像右边是[[teilchenmodell]]：在冰中，粒子在固定的位置上，只是在振动。物质越热，粒子运动得越剧烈。\n\n杯中有 200 g −20 °C 的碎冰。用一个 200 W 的电热器给它加热。快进的速度是实际的 50 倍。',
        en: 'Water exists as ice ([[fest]]), as water ([[fluessig]]) and as steam ([[gasfoermig]]). Each of these three forms is a [[aggregatzustand]].\n\nTo the right of the graph you see the [[teilchenmodell]]: in ice the particles sit in fixed places and only jiggle. The warmer the substance, the more violently they move.\n\nThe beaker holds 200 g of crushed ice at −20 °C. A 200 W immersion heater is going to warm it. The time-lapse runs 50 times faster than reality.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der Tauchsieder heizt die ganze Zeit gleich stark. Was zeigt das Thermometer, **während das Eis schmilzt**?',
        zh: '电热器一直以相同的功率加热。**在冰熔化的过程中**，温度计的示数会怎样？',
        en: 'The heater heats equally hard all the time. What does the thermometer show **while the ice is melting**?'
      },
      options: [
        { de: 'Es bleibt bei 0 °C stehen, bis alles Eis geschmolzen ist.', zh: '一直停在 0 °C，直到冰全部熔化。', en: 'It stays at 0 °C until all the ice has melted.' },
        { de: 'Es steigt gleichmäßig weiter.', zh: '持续均匀地上升。', en: 'It keeps rising steadily.' },
        { de: 'Es sinkt, weil das Eis kühlt.', zh: '下降，因为冰在吸热降温。', en: 'It falls, because the ice cools.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { stopAt: 20, locked: ['sub', 'm', 'record'] },
      text: {
        de: 'Schalte den Tauchsieder ein und beobachte Thermometer, Diagramm und Teilchenmodell, bis alles Eis geschmolzen ist und das Wasser **20 °C** erreicht hat.',
        zh: '接通电热器，观察温度计、图像和粒子模型，直到冰全部熔化、水温达到 **20 °C**。',
        en: 'Switch the heater on and watch the thermometer, the graph and the particle model until all the ice has melted and the water has reached **20 °C**.'
      },
      goal: s => s.sub === 'ice' && s.res.phase === 'liquid' && s.res.T >= 20,
      done: {
        de: 'Das Eis erwärmt sich in 42 s von −20 °C auf 0 °C. Dann bleibt die Temperatur **über 5 Minuten lang bei 0 °C**, obwohl der Tauchsieder weiter heizt – so lange, bis das letzte Stück Eis geschmolzen ist. Erst danach steigt sie wieder.',
        zh: '冰在 42 s 内从 −20 °C 升到 0 °C。然后，虽然电热器一直在加热，温度却**在 0 °C 保持了 5 分多钟**——直到最后一块冰熔化。之后温度才又开始上升。',
        en: 'The ice warms from −20 °C to 0 °C in 42 s. Then the temperature **stays at 0 °C for over 5 minutes**, although the heater keeps heating – until the last piece of ice has melted. Only then does it rise again.'
      }
    },
    {
      type: 'explain',
      sim: { on: false, stopAt: 0, stopped: '', locked: ['sub', 'm', 'on', 'record', 'reset'] },
      text: {
        de: 'Der Übergang von fest zu flüssig heißt [[schmelzen]]. Eis schmilzt bei der [[schmelztemperatur]] 0 °C.\n\nWährend des Schmelzens wird die zugeführte Energie nicht zum Erwärmen gebraucht, sondern um die Teilchen aus ihren festen Plätzen zu lösen. Diese Energie heißt [[schmelzwaerme]]: Für 1 kg Eis sind es 334 kJ – so viel, wie man braucht, um 1 kg Wasser um 80 K zu erwärmen!\n\nUmgekehrt gibt Wasser beim [[erstarren]] (Gefrieren) bei 0 °C genau diese Energie wieder ab.',
        zh: '由固态变为液态叫做[[schmelzen]]。冰的[[schmelztemperatur]]是 0 °C。\n\n在熔化过程中，吸收的能量不是用来升温，而是用来使粒子脱离固定的位置。这部分能量叫做[[schmelzwaerme]]：1 kg 冰需要 334 kJ——相当于把 1 kg 水加热 80 K 所需的能量！\n\n反过来，水在 0 °C [[erstarren]]（结冰）时，又会放出同样多的能量。',
        en: 'The change from solid to liquid is called [[schmelzen]]. Ice melts at its [[schmelztemperatur]] of 0 °C.\n\nWhile melting, the energy supplied is not used for warming but for freeing the particles from their fixed places. This energy is called the [[schmelzwaerme]]: for 1 kg of ice it is 334 kJ – as much as it takes to warm 1 kg of water by 80 K!\n\nThe other way round, water gives off exactly this energy again when [[erstarren]] at 0 °C.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['sub', 'm', 'on', 'record', 'reset'] },
      text: {
        de: 'Das Wasser wird weiter geheizt. Was passiert, wenn es **100 °C** erreicht hat und der Tauchsieder eingeschaltet bleibt?',
        zh: '继续给水加热。当水温达到 **100 °C** 而电热器仍然开着时，会发生什么？',
        en: 'The water keeps being heated. What happens when it has reached **100 °C** and the heater stays on?'
      },
      options: [
        { de: 'Es siedet; die Temperatur bleibt bei 100 °C.', zh: '水沸腾，温度保持在 100 °C。', en: 'It boils; the temperature stays at 100 °C.' },
        { de: 'Es wird immer heißer, z. B. 120 °C.', zh: '越来越热，例如达到 120 °C。', en: 'It keeps getting hotter, e.g. 120 °C.' },
        { de: 'Es kühlt ab.', zh: '开始降温。', en: 'It cools down.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['sub', 'm', 'record'] },
      text: {
        de: 'Heize weiter, bis das Wasser eine Weile **kocht**. Achte auf Blasen, Dampf, Wasserstand, Thermometer und Teilchenmodell.',
        zh: '继续加热，直到水**沸腾**一段时间。注意观察气泡、水蒸气、水位、温度计和粒子模型。',
        en: 'Keep heating until the water has been **boiling** for a while. Watch the bubbles, the steam, the water level, the thermometer and the particle model.'
      },
      goal: s => s.sub === 'ice' && s.res.phase === 'boiling' && s.res.frac >= 0.05,
      done: {
        de: 'Bei 100 °C **siedet** das Wasser: Im ganzen Wasser bilden sich Dampfblasen, und die Temperatur bleibt bei 100 °C, obwohl weiter geheizt wird. Die Energie löst die Teilchen ganz voneinander – sie fliegen als Gas davon, der Wasserstand sinkt. Für 1 kg Wasser braucht man dafür 2257 kJ, fast siebenmal so viel wie zum Schmelzen.',
        zh: '水在 100 °C **沸腾**：整杯水中都产生气泡，虽然一直在加热，温度却保持在 100 °C。能量使粒子彼此完全分开——它们变成气体飞走了，水位随之下降。1 kg 水汽化需要 2257 kJ，几乎是熔化所需的七倍。',
        en: 'At 100 °C the water **boils**: bubbles of steam form throughout the water, and the temperature stays at 100 °C although heating continues. The energy pulls the particles completely apart – they fly off as a gas and the water level drops. For 1 kg of water this takes 2257 kJ, almost seven times as much as melting.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['sub', 'm', 'record'] },
      text: {
        de: 'Der Übergang von flüssig zu gasförmig heißt [[verdampfen]]. Geschieht er im ganzen Wasser bei der [[siedetemperatur]] (100 °C bei normalem Luftdruck), spricht man vom [[sieden]]. Die nötige Energie heißt [[verdampfungswaerme]].\n\nWasser kann auch unterhalb von 100 °C an der Oberfläche in Dampf übergehen – Wäsche trocknet, Pfützen verschwinden. Das ist [[verdunsten]].\n\nWird Dampf abgekühlt, wird er wieder flüssig: [[kondensieren]] – z. B. beschlagene Brillen oder Tau. Dabei wird die Verdampfungswärme wieder frei.',
        zh: '由液态变为气态叫做[[verdampfen]]。如果在[[siedetemperatur]]（标准气压下为 100 °C）时整杯水中都在汽化，就叫做[[sieden]]。所需的能量叫做[[verdampfungswaerme]]。\n\n水在低于 100 °C 时也会在表面变成水蒸气——衣服变干、水坑消失。这叫做[[verdunsten]]。\n\n水蒸气冷却后又会变成液体：[[kondensieren]]——例如眼镜起雾或者露水。这时汽化热又被放出。',
        en: 'The change from liquid to gas is called [[verdampfen]]. If it happens throughout the water at the [[siedetemperatur]] (100 °C at normal air pressure), it is called [[sieden]]. The energy needed is the [[verdampfungswaerme]].\n\nWater can also turn into vapour at its surface below 100 °C – washing dries, puddles disappear. This is [[verdunsten]].\n\nWhen steam is cooled it turns back into liquid: [[kondensieren]] – e.g. misted-up glasses or dew. The heat of vaporisation is released again.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['sub', 'record'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Drei Aggregatzustände: [[fest]] – [[fluessig]] – [[gasfoermig]].</li><li>fest → flüssig: [[schmelzen]] (zurück: [[erstarren]]), bei Wasser bei 0 °C.</li><li>flüssig → gasförmig: [[verdampfen]] bzw. [[sieden]] (zurück: [[kondensieren]]), bei Wasser bei 100 °C.</li><li>Während ein Stoff schmilzt oder siedet, bleibt seine Temperatur gleich, obwohl Energie zugeführt wird: Sie wird gebraucht, um die Teilchen voneinander zu lösen.</li><li>Im [[teilchenmodell]]: fest – feste Plätze; flüssig – Teilchen gegeneinander verschiebbar; gasförmig – Teilchen fliegen frei und weit voneinander entfernt.</li></ul>',
        zh: '**小结**\n\n<ul><li>三种物态：[[fest]]——[[fluessig]]——[[gasfoermig]]。</li><li>固态 → 液态：[[schmelzen]]（反过来：[[erstarren]]），水在 0 °C。</li><li>液态 → 气态：[[verdampfen]]或[[sieden]]（反过来：[[kondensieren]]），水在 100 °C 沸腾。</li><li>物质在熔化或沸腾时，虽然一直吸收能量，温度却保持不变：能量用来使粒子彼此分开。</li><li>[[teilchenmodell]]：固态——位置固定；液态——粒子可以相互移动；气态——粒子自由飞行，彼此相距很远。</li></ul>',
        en: '**Summary**\n\n<ul><li>Three states of matter: [[fest]] – [[fluessig]] – [[gasfoermig]].</li><li>solid → liquid: [[schmelzen]] (back: [[erstarren]]), for water at 0 °C.</li><li>liquid → gas: [[verdampfen]] or [[sieden]] (back: [[kondensieren]]), for water at 100 °C.</li><li>While a substance melts or boils, its temperature stays the same although energy is supplied: the energy is needed to pull the particles apart.</li><li>In the [[teilchenmodell]]: solid – fixed places; liquid – particles can slide past each other; gas – particles fly freely, far apart.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie heißt der Übergang von gasförmig zu flüssig?', zh: '由气态变为液态叫做什么？', en: 'What is the change from gas to liquid called?' },
          options: [{ de: 'Kondensieren', zh: '液化', en: 'Condensation' }, { de: 'Erstarren', zh: '凝固', en: 'Freezing' }, { de: 'Verdunsten', zh: '蒸发', en: 'Evaporation' }],
          answer: 0,
          explain: { de: 'Gasförmig → flüssig heißt Kondensieren (z. B. Tropfen am kalten Spiegel). Erstarren ist flüssig → fest, Verdunsten ist flüssig → gasförmig unterhalb der Siedetemperatur.', zh: '气态 → 液态叫凝结（液化），例如冷镜子上的水珠。凝固是液态 → 固态，蒸发是低于沸点时的液态 → 气态。', en: 'Gas → liquid is called condensing (e.g. droplets on a cold mirror). Freezing is liquid → solid; evaporating is liquid → gas below the boiling point.' }
        },
        {
          q: { de: 'Eiswürfel schmelzen in einem Glas Wasser. Welche Temperatur hat das Wasser, solange noch Eis darin ist (gut umgerührt)?', zh: '冰块在一杯水中熔化。只要杯中还有冰（搅拌均匀），水的温度是多少？', en: 'Ice cubes are melting in a glass of water. What is the water temperature as long as there is still ice in it (well stirred)?' },
          options: [{ de: 'etwa 0 °C', zh: '大约 0 °C', en: 'about 0 °C' }, { de: 'etwa 10 °C', zh: '大约 10 °C', en: 'about 10 °C' }, { de: 'unter −10 °C', zh: '低于 −10 °C', en: 'below −10 °C' }],
          answer: 0,
          explain: { de: 'Solange Eis schmilzt, bleibt die Temperatur bei 0 °C: Die Wärme wird zum Schmelzen gebraucht, nicht zum Erwärmen. Erst wenn das ganze Eis geschmolzen ist, wird das Wasser wärmer.', zh: '只要冰还在熔化，温度就保持在 0 °C：吸收的热量用来熔化冰，而不是用来升温。冰全部熔化后，水温才会升高。', en: 'As long as ice is melting, the temperature stays at 0 °C: the heat is used for melting, not for warming. Only when all the ice has melted does the water get warmer.' }
        },
        {
          q: { de: 'Nudelwasser kocht. Was bewirkt es, die Herdplatte höher zu stellen?', zh: '煮面条的水已经沸腾。把炉子开大会怎样？', en: 'Pasta water is boiling. What does turning the hob up do?' },
          options: [{ de: 'Es verdampft schneller, wird aber nicht heißer als etwa 100 °C.', zh: '水汽化得更快，但温度不会超过大约 100 °C。', en: 'It boils away faster but gets no hotter than about 100 °C.' }, { de: 'Das Wasser wird deutlich heißer als 100 °C.', zh: '水温明显超过 100 °C。', en: 'The water gets well above 100 °C.' }, { de: 'Gar nichts.', zh: '没有任何变化。', en: 'Nothing at all.' }],
          answer: 0,
          explain: { de: 'Beim Sieden bleibt die Temperatur bei etwa 100 °C (bei normalem Luftdruck). Mehr Heizleistung lässt nur mehr Wasser pro Minute verdampfen. Für die Nudeln reicht also eine kleinere Stufe – das spart Energie.', zh: '沸腾时温度保持在约 100 °C（标准大气压下）。加大火力只会让每分钟蒸发的水更多。所以煮面用小一点的火就够了——还能节约能源。', en: 'While boiling, the temperature stays at about 100 °C (at normal air pressure). More heating power only makes more water evaporate per minute. A lower setting is enough for the pasta – and saves energy.' }
        },
        {
          q: { de: 'Wie bewegen sich die Teilchen in einer Flüssigkeit?', zh: '液体中的粒子是怎样运动的？', en: 'How do the particles in a liquid move?' },
          options: [{ de: 'Sie sind dicht beieinander, können sich aber gegeneinander verschieben.', zh: '它们彼此靠得很近，但可以相互移动。', en: 'They are close together but can slide past each other.' }, { de: 'Sie sitzen auf festen Plätzen.', zh: '它们在固定的位置上。', en: 'They sit in fixed places.' }, { de: 'Sie fliegen weit voneinander entfernt frei herum.', zh: '它们相距很远，自由地飞来飞去。', en: 'They fly around freely, far apart.' }],
          answer: 0,
          explain: { de: 'In einer Flüssigkeit liegen die Teilchen dicht beieinander, sind aber nicht an feste Plätze gebunden – darum fließt sie und passt sich jedem Gefäß an. Feste Plätze gibt es im Festkörper, frei fliegende Teilchen im Gas.', zh: '液体中的粒子挨得很近，但不固定在某个位置——所以液体能流动，能适应任何容器的形状。固体中的粒子位置固定，气体中的粒子自由飞行。', en: 'In a liquid the particles are close together but not tied to fixed places – that is why it flows and takes the shape of any container. Fixed places are found in solids, freely flying particles in gases.' }
        }
      ]
    }
  ]
});
