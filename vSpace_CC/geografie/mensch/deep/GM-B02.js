/* GM-B02 · Wissen: Bodenerosion und Terrassen */
Lab.deep({
  id: 'GM-B02',
  lead: {
    de: 'Regen spült fruchtbaren Boden vom Hang, vor allem von nackten, steilen Äckern. Das heißt [[bodenerosion]]. Pflanzen, Furchen quer zum Hang, Hecken und [[terrasse|Terrassen]] bremsen das Wasser. Neuer Boden entsteht nur sehr langsam.',
    zh: '雨水把肥沃的土从坡上冲走，裸露、陡峭的耕地最严重，这叫[[bodenerosion]]。植物、横坡的犁沟、树篱和[[terrasse]]都能让水慢下来。新的土壤形成得非常慢。',
    en: 'Rain washes fertile soil off the slope, above all from bare, steep fields. This is called [[bodenerosion]]. Plants, furrows across the slope, hedges and [[terrasse]]s slow the water down. New soil forms only very slowly.'
  },
  seen: {
    de: 'Bodenverlust in Tonnen pro Hektar und Jahr (Modellwerte):\n\n<table><tr><th>Gefälle</th><th>Wald</th><th>Wiese</th><th>nackter Acker</th></tr><tr><td>5 %</td><td>0,05</td><td>0,25</td><td>10</td></tr><tr><td>10 %</td><td>0,1</td><td>0,5</td><td>20</td></tr><tr><td>20 %</td><td>0,3</td><td>1,5</td><td>60</td></tr></table>\n\nSchutz am steilen Hang mit 20 %: quer pflügen 30 t, mit Hecken 15 t, Terrassen 5 t. Dann reichen 30 cm Boden 150, 300 oder 900 Jahre statt nur 75.',
    zh: '每公顷每年流失的土壤（吨，模型值）：\n\n<table><tr><th>坡度</th><th>森林</th><th>草地</th><th>裸露的耕地</th></tr><tr><td>5 %</td><td>0.05</td><td>0.25</td><td>10</td></tr><tr><td>10 %</td><td>0.1</td><td>0.5</td><td>20</td></tr><tr><td>20 %</td><td>0.3</td><td>1.5</td><td>60</td></tr></table>\n\n在 20 % 的陡坡上采取保护：横坡耕作 30 t，加树篱 15 t，梯田 5 t。30 cm 的土就能维持 150、300 或 900 年，而不是只有 75 年。',
    en: 'Soil loss in tonnes per hectare and year (model values):\n\n<table><tr><th>gradient</th><th>forest</th><th>meadow</th><th>bare field</th></tr><tr><td>5 %</td><td>0.05</td><td>0.25</td><td>10</td></tr><tr><td>10 %</td><td>0.1</td><td>0.5</td><td>20</td></tr><tr><td>20 %</td><td>0.3</td><td>1.5</td><td>60</td></tr></table>\n\nProtection on the steep slope of 20 %: ploughing across 30 t, with hedges 15 t, terraces 5 t. Then 30 cm of soil last 150, 300 or 900 years instead of only 75.'
  },
  why: {
    de: '**Wie löst ein Regentropfen Erde?** Ein großer Tropfen trifft mit etwa 30 km/h auf. Auf nacktem Boden sprengt er Krümel in feine Teilchen. Diese verstopfen die Poren, und eine dichte Kruste entsteht. Danach versickert kaum noch Wasser, fast alles fließt oben ab.\n\n**Warum schneiden sich Rinnen ein?** Wo sich Wasser sammelt, fließt es tiefer und schneller. Schnelles Wasser reißt mehr Körner mit und vertieft die Rinne. Darin sammelt sich noch mehr Wasser. So wird aus einer fingerbreiten Spur in einem Gewitter ein Graben.\n\n**Warum ist steiler mehr als nur ein bisschen schlimmer?** Auf steilem Hang wird Wasser schneller. Die Kraft, mit der es Körner fortträgt, wächst viel stärker als die Geschwindigkeit. Darum verdreifacht sich im Modell der Verlust, wenn das Gefälle sich verdoppelt.\n\n**Was macht guten Boden aus?** Er ist nicht einfach Dreck. In einer Handvoll leben mehr Lebewesen, als es Menschen auf der Erde gibt, vor allem Bakterien und Pilze. Sie zersetzen Laub zu **Humus**, der Wasser und Nährstoffe festhält. Die oberste Schicht ist die beste, und genau sie geht zuerst verloren.\n\n**Wohin geht die Erde?** Ein Teil bleibt am Hangfuß liegen, der Rest trübt Bäche und füllt Stauseen. Dünger reist mit und lässt in Seen Algen wuchern.',
    zh: '**雨滴怎样把土打散？** 大雨滴以约 30 km/h 的速度落下。在裸露的地上，它把土粒打成细末，堵住孔隙，形成一层硬壳。之后水几乎渗不进去，差不多都从表面流走。\n\n**为什么会冲出沟来？** 水汇集的地方更深、流得更快。快水带走更多土粒，使沟更深，又汇集更多水。一场雷雨就能把手指宽的痕迹变成一条沟。\n\n**坡度大一点，为什么严重得多？** 陡坡上的水流得更快，而水带走土粒的力量比速度增长得快得多。所以在模型里，坡度加倍，流失变成三倍。\n\n**好土是什么样的？** 它不只是泥巴。一把土里的生物比地球上的人还多，主要是细菌和真菌。它们把落叶分解成**腐殖质**，能保住水和养分。最上面一层最好，而最先流失的正是它。\n\n**土去了哪里？** 一部分留在坡脚，其余的把溪水弄浑，填满水库。肥料也跟着走，使湖里的藻类疯长。',
    en: '**How does a raindrop loosen soil?** A large drop lands at about 30 km/h. On bare soil it blasts crumbs into fine particles. These clog the pores, and a dense crust forms. After that hardly any water soaks in, and almost all of it runs off on top.\n\n**Why do channels cut in?** Where water collects it flows deeper and faster. Fast water tears more grains away and deepens the channel. Even more water collects in it. So in one thunderstorm a trace the width of a finger becomes a ditch.\n\n**Why is steeper more than just a little worse?** On a steep slope water gets faster. The force with which it carries grains away grows much more strongly than the speed. That is why in the model the loss triples when the gradient doubles.\n\n**What makes good soil?** It is not just dirt. In a handful there are more living things than there are people on Earth, above all bacteria and fungi. They decompose leaves into **humus**, which holds water and nutrients. The top layer is the best, and it is exactly this one that is lost first.\n\n**Where does the soil go?** Part of it stays at the foot of the slope, the rest clouds streams and fills reservoirs. Fertiliser travels with it and makes algae run wild in lakes.'
  },
  formula: {
    intro: {
      de: 'Aus dem Verlust in Tonnen kann man die Dicke der verlorenen Schicht berechnen:',
      zh: '根据流失的吨数，可以算出失去的土层有多厚：',
      en: 'From the loss in tonnes you can calculate the thickness of the lost layer:'
    },
    eq: { de: 'Schicht in mm = Verlust in t pro Hektar : 15', zh: '土层厚度（mm）= 每公顷流失量（t）: 15', en: 'layer in mm = loss in t per hectare : 15' },
    read: {
      de: '1 mm Boden auf einem Hektar sind 10 m³. Ein Kubikmeter wiegt etwa 1,5 t, zusammen also 15 t.',
      zh: '一公顷上 1 mm 厚的土是 10 m³。一立方米约重 1.5 t，合计 15 t。',
      en: '1 mm of soil on one hectare is 10 m³. A cubic metre weighs about 1.5 t, so together 15 t.'
    },
    symbols: [[{ de: 'Hektar', zh: '公顷', en: 'hectare' }, { de: '100 m · 100 m = 10 000 m²', zh: '100 m · 100 m = 10 000 m²', en: '100 m · 100 m = 10,000 m²' }]],
    example: {
      de: 'Ein Acker verliert 60 t pro Hektar und Jahr. Der Boden ist 30 cm dick.\n\n1. Schicht: 60 : 15 = 4 mm im Jahr\n\n2. Vorrat: 30 cm = 300 mm\n\n3. Zeit: 300 : 4 = 75 Jahre\n\n(Die etwa 0,1 mm, die jedes Jahr neu entstehen, ändern daran fast nichts.)',
      zh: '一块耕地每公顷每年流失 60 t，土层厚 30 cm。\n\n1. 厚度：60 : 15 = 每年 4 mm\n\n2. 总量：30 cm = 300 mm\n\n3. 时间：300 : 4 = 75 年\n\n（每年新形成的约 0.1 mm 几乎不影响结果。）',
      en: 'A field loses 60 t per hectare and year. The soil is 30 cm thick.\n\n1. Layer: 60 : 15 = 4 mm a year\n\n2. Supply: 30 cm = 300 mm\n\n3. Time: 300 : 4 = 75 years\n\n(The 0.1 mm or so that forms anew each year makes hardly any difference.)'
    }
  },
  mistakes: [
    {
      claim: { de: '„Boden wächst schnell nach.“', zh: '“土壤很快就会长回来。”', en: '"Soil grows back quickly."' },
      fix: { de: 'Für 1 cm braucht die Natur ungefähr hundert Jahre.', zh: '形成 1 cm 的土，大自然大约需要一百年。', en: 'Nature needs roughly a hundred years for 1 cm.' }
    },
    {
      claim: {
        de: '„Man sollte Furchen den Hang hinunter ziehen, damit das Wasser gut abläuft.“',
        zh: '“犁沟应该顺着坡，好让水流走。”',
        en: '"Furrows should run down the slope so that the water drains well."'
      },
      fix: {
        de: 'Genau das macht aus jeder Furche einen Bach. Quer zum Hang ist jede Furche ein kleiner Damm.',
        zh: '这正好把每条沟变成小溪。横着坡，每条沟就是一道小坝。',
        en: 'This turns every furrow into a stream. Across the slope every furrow is a small dam.'
      }
    },
    {
      claim: { de: '„Erosion gibt es nur in den Tropen.“', zh: '“只有热带才有水土流失。”', en: '"There is erosion only in the tropics."' },
      fix: {
        de: 'Auch in Deutschland reißen Gewitter Rinnen in Mais- und Rübenfelder. In den Tropen ist der Regen aber oft heftiger.',
        zh: '在德国，雷雨也会在玉米地和甜菜地里冲出沟来。只是热带的雨往往更猛。',
        en: 'In Germany too thunderstorms tear channels into maize and beet fields. But in the tropics the rain is often heavier.'
      }
    }
  ],
  life: {
    de: '**Schau unter die Hecke.** An alten Feldhecken am Hang liegt der Boden oben oft einen halben Meter höher als unten. Sie hat jahrzehntelang Erde aufgefangen.\n\n**Staubsturm.** Auch Wind trägt Boden fort. In den USA zogen in den 1930er-Jahren riesige Staubwolken über das Land, nachdem man die Prärie umgepflügt hatte. Viele Familien mussten wegziehen.\n\n**Reisterrassen von Banaue.** Auf den Philippinen ziehen sich Terrassen über ganze Berghänge. Das Wasser läuft von Stufe zu Stufe und wird dabei mehrfach genutzt.\n\n**Das Lössplateau in China.** Dort war der Gelbe Fluss gelb vom weggespülten Boden. Mit Terrassen und Millionen neuer Bäume sind viele Hänge heute wieder grün.\n\n**Versuch zu Hause.** Fülle zwei Schalen mit Erde, bedecke eine mit Laub, stelle beide schräg und gieße. Vergleiche das Wasser, das unten ankommt.',
    zh: '**看看树篱下面。** 坡地上的老树篱，上侧的土常常比下侧高半米：几十年来它一直在拦截泥土。\n\n**沙尘暴。** 风也会带走土壤。20 世纪 30 年代，美国开垦草原之后，巨大的尘云席卷大地，许多家庭不得不离开。\n\n**巴纳韦水稻梯田。** 在菲律宾，梯田铺满整座山坡。水一级一级往下流，被反复利用。\n\n**中国的黄土高原。** 黄河的黄色就来自那里冲走的泥土。修了梯田、种了无数的树以后，许多山坡如今又绿了。\n\n**在家做实验。** 两个盘子装满土，其中一个盖上落叶，都斜着放，再浇水。比较流下来的水。',
    en: '**Look under the hedge.** At old field hedges on slopes the soil above is often half a metre higher than below. The hedge has been catching soil for decades.\n\n**A dust storm.** Wind carries soil away too. In the 1930s huge clouds of dust swept across the USA after the prairie had been ploughed up. Many families had to move away.\n\n**The rice terraces of Banaue.** In the Philippines terraces cover whole mountainsides. The water runs from step to step and is used several times on the way.\n\n**The Loess Plateau in China.** The Yellow River was yellow from the soil washed away there. With terraces and millions of new trees many slopes are green again today.\n\n**An experiment at home.** Fill two trays with soil, cover one with leaves, tilt both and water them. Compare the water that arrives at the bottom.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Feld verliert 45 t pro Hektar im Jahr. Wie dick ist die Schicht?',
        zh: '一块地每公顷每年流失 45 t。土层减少多厚？',
        en: 'A field loses 45 t per hectare a year. How thick is the layer?'
      },
      options: [{ de: '0,3 mm', zh: '0.3 mm', en: '0.3 mm' }, { de: '45 mm', zh: '45 mm', en: '45 mm' }, { de: '3 mm', zh: '3 mm', en: '3 mm' }],
      answer: 2,
      explain: { de: '45 : 15 = 3.', zh: '45 : 15 = 3。', en: '45 : 15 = 3.' }
    },
    {
      q: { de: 'In welcher Zeit ist ein Maisfeld am stärksten gefährdet?', zh: '玉米地在什么时候最容易水土流失？', en: 'When is a maize field most at risk?' },
      options: [
        { de: 'im Mai, wenn die Pflanzen klein sind und es gewittert', zh: '五月，植株还小，又有雷雨', en: 'in May, when the plants are small and there are thunderstorms' },
        { de: 'im August, wenn der Mais hoch steht', zh: '八月，玉米长得很高', en: 'in August, when the maize is tall' },
        { de: 'im Winter bei gefrorenem Boden', zh: '冬天，土地冻住了', en: 'in winter when the ground is frozen' }
      ],
      answer: 0,
      explain: { de: 'Dann liegt der Boden zwischen den Reihen fast nackt.', zh: '那时行与行之间的土几乎是裸露的。', en: 'The soil between the rows is then almost bare.' }
    },
    {
      q: { de: 'Warum ist gerade der Verlust der obersten Schicht so schlimm?', zh: '为什么失去最上面一层特别严重？', en: 'Why is the loss of the top layer so bad?' },
      options: [
        { de: 'Sie ist die schwerste.', zh: '它最重。', en: 'It is the heaviest.' },
        { de: 'Sie enthält den meisten Humus.', zh: '它含的腐殖质最多。', en: 'It contains the most humus.' },
        { de: 'Unter ihr ist nur Wasser.', zh: '它下面只有水。', en: 'There is only water beneath it.' }
      ],
      answer: 1,
      explain: { de: 'Humus hält Wasser und Nährstoffe für die Pflanzen fest.', zh: '腐殖质为植物保住水和养分。', en: 'Humus holds water and nutrients for the plants.' }
    }
  ],
  ledger: [
    { v: 0.3, calc: () => 0.1 * 3, note: 't' },
    { v: 1.5, calc: () => 0.5 * 3, note: 't' },
    { v: 60, calc: () => 20 * 3, note: 't' },
    { v: 15, calc: () => 10000 * 0.001 * 1.5, note: 't per mm' },
    { v: 75, calc: () => 4500 / 60, note: 'years' },
    { v: 150, calc: () => 4500 / 30, note: 'years' },
    { v: 300, calc: () => 4500 / 15, note: 'years' },
    { v: 900, calc: () => 4500 / 5, note: 'years' },
    { v: 3, calc: () => 45 / 15, note: 'mm' }
  ]
});
