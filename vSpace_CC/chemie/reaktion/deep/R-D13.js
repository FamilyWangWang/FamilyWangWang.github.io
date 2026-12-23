/* R-D13 · Wissen: Die Ozonschicht und das FCKW-Problem / 臭氧层与氟氯烃问题 / The ozone layer and the CFC problem */
Lab.deep({
  id: 'R-D13',
  lead: {
    de: 'Die [[ozonschicht]] ist ein Sonnenschirm, den das Sonnenlicht selbst ständig neu aufbaut: Ozon O₃ entsteht, verschluckt UV-B, zerfällt und bildet sich wieder. Chloratome aus [[fckw|FCKW]] stören dieses Gleichgewicht, weil ein einziges Atom als [[katalysator|Katalysator]] sehr viele Ozonmoleküle abbauen kann.',
    zh: '[[ozonschicht]]像一把遮阳伞，阳光本身不断地把它重新撑起来：臭氧 O₃ 生成、吸收 UV-B、分解，然后再次形成。来自[[fckw]]的氯原子打破了这一平衡，因为一个氯原子作为[[katalysator]]就能分解非常多的臭氧分子。',
    en: 'The [[ozonschicht|ozone layer]] is a sunshade that sunlight itself keeps rebuilding: ozone O₃ forms, swallows UV-B, breaks up and forms again. Chlorine atoms from [[fckw|CFCs]] disturb this balance, because a single atom acting as a [[katalysator|catalyst]] can break down a great many ozone molecules.'
  },
  seen: {
    de: `Im Versuch **Ozon entsteht** begann alles mit 6 Molekülen Sauerstoff O₂ in 25 km Höhe. Du hast die Schritte nacheinander durchlaufen, das Diagramm hat die Teilchen gezählt:

<table><tr><th>Schritt</th><th>Was passiert</th><th>O₂</th><th>O</th><th>O₃</th></tr><tr><td>0</td><td>Ausgangszustand</td><td>6</td><td>0</td><td>0</td></tr><tr><td>1</td><td>UV-C spaltet O₂</td><td>4</td><td>4</td><td>0</td></tr><tr><td>2</td><td>O + O₂ → O₃</td><td>0</td><td>0</td><td>4</td></tr><tr><td>3</td><td>UV-B spaltet ein O₃</td><td>1</td><td>1</td><td>3</td></tr></table>

In jeder Zeile sind es zusammen 12 Sauerstoffatome: Kein Atom geht verloren, es wird nur umgruppiert. Achte auch auf den Pfeil für UV-B: In Schritt 0 und 1, ohne Ozon, reichte er bis zum Erdboden. Sobald Ozon da war, endete er oben in der Stratosphäre.

Im Versuch **Chlor aus FCKW** standen 8 O₃, 8 O und ein einzelnes Cl-Atom bereit. Nach dem ersten halben Schritt steckte das Chlor in ClO, und es gab 7 O₃, 8 O und 1 O₂. Nach dem zweiten halben Schritt war das Cl-Atom wieder frei: 7 O₃, 7 O, 2 O₂. Nach 8 Zyklen waren alle Ozonmoleküle verschwunden, 16 Moleküle O₂ waren entstanden – und das Cl-Atom war immer noch da.`,
    zh: `在实验**臭氧的生成**中，一开始是 25 km 高空的 6 个氧气分子 O₂。你依次走过各个步骤，图表数出了粒子数：

<table><tr><th>步骤</th><th>发生了什么</th><th>O₂</th><th>O</th><th>O₃</th></tr><tr><td>0</td><td>初始状态</td><td>6</td><td>0</td><td>0</td></tr><tr><td>1</td><td>UV-C 拆开 O₂</td><td>4</td><td>4</td><td>0</td></tr><tr><td>2</td><td>O + O₂ → O₃</td><td>0</td><td>0</td><td>4</td></tr><tr><td>3</td><td>UV-B 拆开一个 O₃</td><td>1</td><td>1</td><td>3</td></tr></table>

每一行里氧原子总数都是 12 个：没有原子丢失，只是重新组合。再注意代表 UV-B 的箭头：在步骤 0 和 1，还没有臭氧时，它一直射到地面。一旦有了臭氧，它就在高空的平流层里终止了。

在实验**来自氟氯烃的氯**中，有 8 个 O₃、8 个 O 和一个单独的 Cl 原子。第一个半步后，氯在 ClO 中，此时有 7 个 O₃、8 个 O 和 1 个 O₂。第二个半步后，Cl 原子又自由了：7 个 O₃、7 个 O、2 个 O₂。经过 8 次循环，臭氧分子全部消失，生成了 16 个 O₂ 分子——而 Cl 原子依然存在。`,
    en: `In the experiment **ozone forms** everything started with 6 molecules of oxygen O₂ at a height of 25 km. You went through the steps one after another, and the diagram counted the particles:

<table><tr><th>Step</th><th>What happens</th><th>O₂</th><th>O</th><th>O₃</th></tr><tr><td>0</td><td>starting state</td><td>6</td><td>0</td><td>0</td></tr><tr><td>1</td><td>UV-C splits O₂</td><td>4</td><td>4</td><td>0</td></tr><tr><td>2</td><td>O + O₂ → O₃</td><td>0</td><td>0</td><td>4</td></tr><tr><td>3</td><td>UV-B splits one O₃</td><td>1</td><td>1</td><td>3</td></tr></table>

In every row there are 12 oxygen atoms altogether: no atom is lost, they are only regrouped. Watch the arrow for UV-B too: in steps 0 and 1, without ozone, it reached the ground. As soon as ozone was there, it ended high up in the stratosphere.

In the experiment **chlorine from CFCs** there were 8 O₃, 8 O and one single Cl atom. After the first half step the chlorine was bound in ClO, and there were 7 O₃, 8 O and 1 O₂. After the second half step the Cl atom was free again: 7 O₃, 7 O, 2 O₂. After 8 cycles all ozone molecules were gone, 16 molecules of O₂ had formed – and the Cl atom was still there.`
  },
  why: {
    de: `Licht überträgt seine Energie in Portionen, den [[photon|Photonen]]. Je kürzer die Wellenlänge, desto mehr Energie hat ein Photon. UV-C (unter 280 nm) ist energiereicher als UV-B (280 bis 315 nm). Ein Molekül wird nur gespalten, wenn ein einzelnes Photon dafür genug Energie mitbringt. Die starke Doppelbindung im O₂ bricht nur bei UV-C mit weniger als etwa 240 nm. Die Bindungen im Ozon sind schwächer; dafür reicht schon UV-B.

Die einzelnen O-Atome sind sehr reaktionsfreudig und finden rasch ein O₂-Molekül. Dabei wird Energie frei. Zusammen mit der Spaltung von O₃ ergibt sich ein Kreislauf: Ozon zerfällt und entsteht wieder, und unterm Strich wird UV-Strahlung in Wärme umgewandelt. Stell dir ein Becken vor, in das Wasser hineinläuft und aus dem gleichzeitig Wasser abfließt: Der Pegel bleibt gleich, obwohl ständig neues Wasser darin ist. Ebenso stellt sich die Ozonmenge auf ein Gleichgewicht zwischen Bildung und Abbau ein.

[[fckw|FCKW]] sind unten in der Atmosphäre so reaktionsträge, dass sie jahrelang erhalten bleiben. Wind und Durchmischung tragen sie in die Stratosphäre. Erst dort trifft sie energiereiches UV-C und trennt ein Chloratom ab. Dieses hat ein ungepaartes Elektron, es ist ein [[radikal|Radikal]].

Das Chloratom wirkt wie ein zusätzlicher Abfluss. Es nimmt dem Ozon ein O-Atom weg und gibt es an ein freies O-Atom weiter. Danach ist es wieder frei und kann von vorn beginnen. In Wirklichkeit kann ein Chloratom insgesamt etwa 100 000 Ozonmoleküle zerstören. Zwischendurch wird es immer wieder eine Zeit lang in stabilen Verbindungen wie HCl gebunden, bis es schließlich aus der Stratosphäre entfernt wird.

Das Modell ist stark vereinfacht: Es zeigt wenige Teilchen, und während des Chlorzyklus wird kein neues Ozon gebildet. In der echten Stratosphäre läuft die Neubildung weiter, sodass das Chlor die Ozonmenge senkt, aber nicht überall auf null bringt. Besonders stark ist der Abbau im Frühling über der Antarktis: Dort setzen Reaktionen an Eiswolken Chlor aus stabilen Verbindungen wieder frei, und es laufen noch weitere Chlorzyklen ab als der gezeigte.`,
    zh: `光把能量一份一份地传递，每一份叫作一个[[photon]]。波长越短，光子的能量越大。UV-C（波长短于 280 nm）的能量高于 UV-B（280 到 315 nm）。只有当单个光子带来的能量足够时，分子才会被拆开。O₂ 中很强的双键只有用波长短于约 240 nm 的 UV-C 才能打断。臭氧中的化学键较弱，UV-B 就足够了。

单个的 O 原子非常活泼，很快就会找到一个 O₂ 分子，同时放出能量。再加上 O₃ 的分解，就形成了一个循环：臭氧分解又重新生成，总的结果是紫外辐射变成了热。想象一个水池，一边进水，一边同时放水：虽然里面的水不断更新，水位却保持不变。臭氧的量也是这样，稳定在生成与分解之间的平衡上。

[[fckw]]在低层大气中极不活泼，因此能存在许多年。风和混合作用把它们带进平流层。到了那里，能量很高的 UV-C 才击中它们，拆下一个氯原子。这个氯原子带有一个未成对电子，是一个[[radikal]]。

氯原子就像多开的一个排水口。它从臭氧上拿走一个 O 原子，再把它交给一个自由的 O 原子。之后它又自由了，可以从头开始。实际上，一个氯原子总共能破坏大约 10 万个臭氧分子。其间它会一再被暂时束缚在 HCl 这样的稳定化合物里，直到最终从平流层中被清除。

这个模型做了很大的简化：它只画出少数几个粒子，而且在氯循环进行时没有新的臭氧生成。在真实的平流层里，臭氧仍在不断生成，所以氯会降低臭氧的量，但并不会让它处处降到零。南极上空春季的破坏尤其严重：那里冰云表面的反应把稳定化合物中的氯重新释放出来，而且除了图中这个循环外，还有其他含氯循环在进行。`,
    en: `Light passes on its energy in portions, the [[photon|photons]]. The shorter the wavelength, the more energy a photon has. UV-C (below 280 nm) is more energetic than UV-B (280 to 315 nm). A molecule is split only if a single photon brings enough energy for it. The strong double bond in O₂ breaks only with UV-C below about 240 nm. The bonds in ozone are weaker; UV-B is enough for them.

The single O atoms are very reactive and quickly find an O₂ molecule. Energy is released in the process. Together with the splitting of O₃ this gives a cycle: ozone breaks up and forms again, and on balance UV radiation is turned into heat. Imagine a basin with water running in while water drains out at the same time: the level stays the same although the water in it is constantly renewed. In the same way the amount of ozone settles at a balance between formation and breakdown.

[[fckw|CFCs]] are so unreactive lower down in the atmosphere that they survive for years. Wind and mixing carry them into the stratosphere. Only there does energetic UV-C hit them and split off a chlorine atom. This atom has an unpaired electron; it is a [[radikal|radical]].

The chlorine atom acts like an extra drain. It takes an O atom away from ozone and hands it on to a free O atom. After that it is free again and can start over. In reality one chlorine atom can destroy about 100,000 ozone molecules altogether. In between it is repeatedly held for a while in stable compounds such as HCl, until it is finally removed from the stratosphere.

The model is strongly simplified: it shows only a few particles, and no new ozone forms while the chlorine cycle runs. In the real stratosphere ozone keeps forming, so chlorine lowers the amount of ozone but does not bring it to zero everywhere. The loss is especially severe in spring over Antarctica: there reactions on ice clouds set chlorine free again from stable compounds, and further chlorine cycles run besides the one shown.`
  },
  formula: {
    intro: {
      de: 'Der katalytische Zyklus besteht aus zwei Teilreaktionen. Addierst du sie, kürzen sich Cl und ClO heraus: Sie stehen auf beiden Seiten.',
      zh: '催化循环由两个分步反应组成。把它们相加，Cl 和 ClO 就会消去：它们在两边都出现。',
      en: 'The catalytic cycle consists of two partial reactions. If you add them, Cl and ClO cancel: they appear on both sides.'
    },
    eq: 'Cl + O₃ → ClO + O₂    ClO + O → Cl + O₂    O₃ + O → 2 O₂',
    read: {
      de: 'Chlor und Ozon ergeben Chlormonoxid und Sauerstoff; Chlormonoxid und ein Sauerstoffatom ergeben wieder Chlor und Sauerstoff. Insgesamt: ein Ozonmolekül und ein O-Atom ergeben zwei Sauerstoffmoleküle.',
      zh: '氯和臭氧生成一氧化氯和氧气；一氧化氯和一个氧原子又生成氯和氧气。总的结果：一个臭氧分子和一个 O 原子生成两个氧气分子。',
      en: 'Chlorine and ozone give chlorine monoxide and oxygen; chlorine monoxide and an oxygen atom give chlorine and oxygen again. Overall: one ozone molecule and one O atom give two oxygen molecules.'
    },
    symbols: [
      ['Cl', { de: 'Chloratom (Radikal), Katalysator', zh: '氯原子（自由基），催化剂', en: 'chlorine atom (radical), catalyst' }],
      ['ClO', { de: 'Chlormonoxid, Zwischenprodukt', zh: '一氧化氯，中间产物', en: 'chlorine monoxide, intermediate' }],
      ['O₃', { de: 'Ozonmolekül', zh: '臭氧分子', en: 'ozone molecule' }],
      ['O', { de: 'einzelnes Sauerstoffatom', zh: '单个氧原子', en: 'single oxygen atom' }]
    ],
    example: {
      de: `Nach n ganzen Zyklen gibt es im Versuch 8 − n Moleküle O₃, 8 − n Atome O und 2n Moleküle O₂.

Für n = 3: 5 O₃, 5 O und 6 O₂. Kontrolle der Sauerstoffatome: 5 · 3 + 5 + 6 · 2 = **32** – genauso viele wie am Anfang (8 · 3 + 8 = 32).

Beim Stand 3,5 Zyklen steckt das Chlor in ClO: 4 O₃, 5 O, 7 O₂.`,
      zh: `经过 n 次完整的循环后，实验中有 8 − n 个 O₃ 分子、8 − n 个 O 原子和 2n 个 O₂ 分子。

n = 3 时：5 个 O₃、5 个 O 和 6 个 O₂。检验氧原子数：5 · 3 + 5 + 6 · 2 = **32**——和开始时一样多（8 · 3 + 8 = 32）。

在 3.5 次循环处，氯在 ClO 中：4 个 O₃、5 个 O、7 个 O₂。`,
      en: `After n whole cycles the experiment has 8 − n molecules of O₃, 8 − n O atoms and 2n molecules of O₂.

For n = 3: 5 O₃, 5 O and 6 O₂. Check of the oxygen atoms: 5 · 3 + 5 + 6 · 2 = **32** – as many as at the start (8 · 3 + 8 = 32).

At 3.5 cycles the chlorine is bound in ClO: 4 O₃, 5 O, 7 O₂.`
    },
    deeper: {
      de: 'Warum reicht UV-B für O₂ nicht? Die Bindungsenergie von O₂ beträgt etwa 498 kJ/mol. Aus E = N_A · h · c / λ folgt für die größte mögliche Wellenlänge λ ≈ 240 nm. Ein Mol Photonen mit 300 nm (UV-B) trägt nur etwa 399 kJ – zu wenig für O₂. Um ein O-Atom vom Ozon zu lösen, genügen dagegen etwa 106 kJ/mol.',
      zh: '为什么 UV-B 拆不开 O₂？O₂ 的键能约为 498 kJ/mol。由 E = N_A · h · c / λ 可得，能拆开它的最长波长 λ ≈ 240 nm。一摩尔波长 300 nm（UV-B）的光子只携带约 399 kJ——对 O₂ 来说不够。而从臭氧上拆下一个 O 原子只需约 106 kJ/mol。',
      en: 'Why is UV-B not enough for O₂? The bond energy of O₂ is about 498 kJ/mol. From E = N_A · h · c / λ the longest possible wavelength is λ ≈ 240 nm. One mole of photons at 300 nm (UV-B) carries only about 399 kJ – too little for O₂. Removing an O atom from ozone, however, takes only about 106 kJ/mol.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Chloratom wird beim Zerstören des Ozons verbraucht.“', zh: '“氯原子在破坏臭氧时被消耗掉了。”', en: '"The chlorine atom is used up while destroying ozone."' },
      fix: {
        de: 'Es wird in der ersten Teilreaktion gebunden, in der zweiten aber wieder freigesetzt. Darum kann ein Atom sehr viele Ozonmoleküle abbauen. Verbraucht werden Ozon und O-Atome.',
        zh: '它在第一步中被结合，但在第二步中又被释放出来。所以一个氯原子能分解非常多的臭氧分子。被消耗的是臭氧和 O 原子。',
        en: 'It is bound in the first partial reaction but set free again in the second. That is why one atom can break down a great many ozone molecules. What gets used up is ozone and O atoms.'
      }
    },
    {
      claim: { de: '„Das Ozonloch ist ein Loch, in dem es gar kein Ozon mehr gibt.“', zh: '“臭氧洞是一个完全没有臭氧的洞。”', en: '"The ozone hole is a hole with no ozone at all."' },
      fix: {
        de: 'Es ist ein Gebiet, in dem die Ozonschicht sehr stark ausgedünnt ist, vor allem über der Antarktis im dortigen Frühling. In manchen Höhen fehlt dann fast alles Ozon, in der gesamten Luftsäule bleibt aber ein Teil erhalten.',
        zh: '它是臭氧层变得非常稀薄的一个区域，主要出现在南极上空的春季。那时某些高度的臭氧几乎全部消失，但整个气柱里仍保留着一部分。',
        en: 'It is a region where the ozone layer is very strongly thinned, mainly over Antarctica in the spring there. At some heights almost all the ozone is then missing, but in the whole column of air part of it remains.'
      }
    },
    {
      claim: { de: '„Das Ozonloch ist die Ursache der Klimaerwärmung.“', zh: '“臭氧洞是全球变暖的原因。”', en: '"The ozone hole is the cause of global warming."' },
      fix: {
        de: 'Das sind zwei verschiedene Probleme. Beim Ozonloch geht es um mehr UV-Strahlung am Boden. Die Erwärmung entsteht vor allem, weil Treibhausgase wie CO₂ Wärmestrahlung der Erde zurückhalten. Eine Verbindung gibt es: FCKW sind selbst auch starke Treibhausgase.',
        zh: '这是两个不同的问题。臭氧洞的问题是到达地面的紫外线增多。变暖主要是因为 CO₂ 等温室气体阻留了地球的热辐射。两者有一点联系：氟氯烃本身也是很强的温室气体。',
        en: 'These are two different problems. The ozone hole means more UV radiation at the ground. Warming arises mainly because greenhouse gases such as CO₂ hold back the thermal radiation of the Earth. There is one link: CFCs are also strong greenhouse gases themselves.'
      }
    },
    {
      claim: { de: '„Ozon aus dem Sommersmog füllt die Ozonschicht wieder auf.“', zh: '“夏季光化学烟雾中的臭氧可以补充臭氧层。”', en: '"Ozone from summer smog refills the ozone layer."' },
      fix: {
        de: 'Ozon am Boden ist sehr reaktionsfreudig und wird größtenteils dort abgebaut, wo es entsteht. Es reizt die Atemwege und hilft der Stratosphäre praktisch nicht.',
        zh: '地面附近的臭氧很活泼，大部分在生成的地方就被分解了。它刺激呼吸道，对平流层几乎没有帮助。',
        en: 'Ozone at ground level is very reactive and is mostly broken down where it forms. It irritates the airways and does practically nothing for the stratosphere.'
      }
    }
  ],
  life: {
    de: `**Sonnenschutz:** UV-B verursacht Sonnenbrand und erhöht das Risiko für Hautkrebs. Der UV-Index in der Wettervorhersage zeigt, wie stark die Sonne brennt; die Ozonmenge über dir ist eine der Größen, von denen er abhängt.

**Alte Kühlschränke:** Ihr Kühlmittel und oft auch der Dämmschaum können FCKW enthalten. Darum werden sie getrennt gesammelt und fachgerecht zerlegt. Spraydosen nutzen heute oft Propan oder Butan als Treibgas.

**Ein Erfolg der Politik:** 1987 wurde das Montreal-Protokoll beschlossen; spätere Verschärfungen haben die Herstellung von FCKW weltweit weitgehend beendet. Die Ozonschicht erholt sich langsam, über der Antarktis voraussichtlich bis etwa 2066, weil FCKW sehr lange in der Luft bleiben.

Im nächsten Thema, **Treibhausgase: Moleküle, die Wärmestrahlung schlucken**, geht es um das andere große Atmosphärenproblem.`,
    zh: `**防晒：** UV-B 会引起晒伤，并增加患皮肤癌的风险。天气预报里的紫外线指数表示阳光有多“晒”；你头顶上空的臭氧量就是影响它的因素之一。

**旧冰箱：** 它们的制冷剂，往往还有隔热泡沫，可能含有氟氯烃。所以旧冰箱要单独回收、专业拆解。如今的喷雾罐常用丙烷或丁烷作喷射剂。

**一次成功的政策行动：** 1987 年通过了《蒙特利尔议定书》；后来的多次加严使全世界基本停止了氟氯烃的生产。臭氧层正在缓慢恢复，南极上空预计到 2066 年左右恢复，因为氟氯烃能在空气中存在很久。

下一个主题**温室气体：吸收热辐射的分子**讲的是大气的另一个大问题。`,
    en: `**Sun protection:** UV-B causes sunburn and raises the risk of skin cancer. The UV index in the weather forecast shows how strong the sun is; the amount of ozone above you is one of the things it depends on.

**Old refrigerators:** their coolant, and often the insulating foam too, may contain CFCs. That is why they are collected separately and taken apart by specialists. Spray cans today often use propane or butane as propellant.

**A political success:** the Montreal Protocol was agreed in 1987; later tightenings have largely ended the production of CFCs worldwide. The ozone layer is slowly recovering, over Antarctica probably by about 2066, because CFCs stay in the air for a very long time.

The next topic, **Greenhouse gases: molecules that swallow thermal radiation**, deals with the other big problem of the atmosphere.`
  },
  quiz: [
    {
      q: { de: 'Warum kann UV-B O₃ spalten, O₂ aber nicht?', zh: '为什么 UV-B 能拆开 O₃，却拆不开 O₂？', en: 'Why can UV-B split O₃ but not O₂?' },
      options: [
        { de: 'Ein UV-B-Photon hat genug Energie für die schwächere Bindung im Ozon, aber zu wenig für die im O₂.', zh: 'UV-B 光子的能量足以打断臭氧中较弱的键，却不足以打断 O₂ 中的键。', en: 'A UV-B photon has enough energy for the weaker bond in ozone but too little for the one in O₂.' },
        { de: 'UV-B trifft in der Stratosphäre nie auf O₂-Moleküle.', zh: '在平流层里 UV-B 从来碰不到 O₂ 分子。', en: 'UV-B never meets O₂ molecules in the stratosphere.' },
        { de: 'O₂ hat überhaupt keine Bindung, die man spalten könnte.', zh: 'O₂ 根本没有可以打断的键。', en: 'O₂ has no bond at all that could be split.' }
      ],
      answer: 0,
      explain: { de: 'Entscheidend ist die Energie eines einzelnen Photons. Die Bindung im O₂ braucht UV-C.', zh: '关键是单个光子的能量。打断 O₂ 中的键需要 UV-C。', en: 'What matters is the energy of a single photon. The bond in O₂ needs UV-C.' }
    },
    {
      q: { de: 'Im Modell startet das Chlor mit 8 O₃ und 8 O. Wie viele Teilchen gibt es nach 5 ganzen Zyklen?', zh: '模型中开始时有 8 个 O₃、8 个 O 和氯。经过 5 次完整循环后各有多少粒子？', en: 'In the model the chlorine starts with 8 O₃ and 8 O. How many particles are there after 5 whole cycles?' },
      options: [
        { de: '3 O₃, 3 O, 10 O₂, ein freies Cl', zh: '3 个 O₃、3 个 O、10 个 O₂，一个自由的 Cl', en: '3 O₃, 3 O, 10 O₂, one free Cl' },
        { de: '3 O₃, 8 O, 5 O₂, ein freies Cl', zh: '3 个 O₃、8 个 O、5 个 O₂，一个自由的 Cl', en: '3 O₃, 8 O, 5 O₂, one free Cl' },
        { de: '3 O₃, 3 O, 10 O₂, kein Cl mehr', zh: '3 个 O₃、3 个 O、10 个 O₂，没有 Cl 了', en: '3 O₃, 3 O, 10 O₂, no Cl left' }
      ],
      answer: 0,
      explain: { de: 'Jeder Zyklus verbraucht ein O₃ und ein O und erzeugt 2 O₂; das Cl-Atom ist danach wieder frei.', zh: '每次循环消耗一个 O₃ 和一个 O，生成 2 个 O₂；之后 Cl 原子又自由了。', en: 'Each cycle uses up one O₃ and one O and makes 2 O₂; afterwards the Cl atom is free again.' }
    },
    {
      q: { de: 'FCKW sind heute weitgehend verboten. Warum erholt sich die Ozonschicht trotzdem nur langsam?', zh: '氟氯烃如今基本上已被禁止。为什么臭氧层仍然只能缓慢恢复？', en: 'CFCs are largely banned today. Why does the ozone layer still recover only slowly?' },
      options: [
        { de: 'Die früher freigesetzten FCKW bleiben jahrzehntelang in der Atmosphäre und liefern weiter Chlor.', zh: '过去排放的氟氯烃能在大气中存在几十年，继续释放氯。', en: 'The CFCs released earlier stay in the atmosphere for decades and keep supplying chlorine.' },
        { de: 'Seit dem Verbot entsteht in der Stratosphäre kein neues Ozon mehr.', zh: '禁用以后，平流层里不再生成新的臭氧。', en: 'Since the ban no new ozone forms in the stratosphere.' },
        { de: 'Das Chlor aus dem Kochsalz der Meere ersetzt die FCKW vollständig.', zh: '海盐中的氯完全取代了氟氯烃。', en: 'Chlorine from sea salt replaces the CFCs completely.' }
      ],
      answer: 0,
      explain: { de: 'FCKW werden unten kaum abgebaut und steigen nur langsam auf. Ozon entsteht durch das Sonnenlicht weiterhin ständig neu.', zh: '氟氯烃在低层几乎不分解，上升又很慢。阳光仍在不断生成新的臭氧。', en: 'CFCs are hardly broken down lower down and rise only slowly. Sunlight still keeps making new ozone.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 6 * 2, note: 'O atoms in the Chapman story' },
    { v: 16, calc: () => 2 * 8, note: 'O2 after 8 cycles' },
    { v: 7, calc: () => 8 - 1, note: 'O3 after first half step' },
    { v: 5, calc: () => 8 - 3, note: 'O3 and O after 3 cycles' },
    { v: 6, calc: () => 2 * 3, note: 'O2 after 3 cycles' },
    { v: 32, calc: () => 8 * 3 + 8, note: 'O atoms in the Cl model' },
    { v: 4, calc: () => 8 - 3 - 1, note: 'O3 at n = 3.5' },
    { v: 7, calc: () => 2 * 3 + 1, note: 'O2 at n = 3.5' },
    { v: 240, calc: () => 6.02214e23 * 6.62607e-34 * 2.99792e8 / 498000 * 1e9, approx: true, note: 'longest wavelength splitting O2 (nm)' },
    { v: 399, calc: () => 6.02214e23 * 6.62607e-34 * 2.99792e8 / 300e-9 / 1000, note: 'kJ per mol photons at 300 nm' },
    { v: 3, calc: () => 8 - 5, note: 'quiz 2: O3 and O' },
    { v: 10, calc: () => 2 * 5, note: 'quiz 2: O2' }
  ]
});
