/* L-D10 · Wissen: Calvin-Zyklus */
Lab.deep({
  id: 'L-D10',
  lead: {
    de: 'Der [[calvinzyklus|Calvin-Zyklus]] baut aus CO₂ Zucker. Das Enzym [[rubisco|Rubisco]] heftet CO₂ an einen Zucker mit fünf C-Atomen. ATP und NADPH aus der Lichtreaktion machen daraus C3-Zucker. Einer von sechs ist Gewinn, die anderen fünf stellen den Ausgangsstoff wieder her.',
    zh: '[[calvinzyklus]]用 CO₂ 制造糖。[[rubisco|Rubisco]] 酶把 CO₂ 接到一个五碳糖上，光反应提供的 ATP 和 NADPH 再把产物变成三碳糖。六个中有一个是净收益，其余五个用来恢复起始物质。',
    en: 'The [[calvinzyklus|Calvin cycle]] builds sugar from CO₂. The enzyme [[rubisco|Rubisco]] attaches CO₂ to a sugar with five C atoms. ATP and NADPH from the light reactions turn the product into C3 sugar. One in six is gain, the other five restore the starting substance.'
  },
  seen: {
    de: 'Die Buchführung einer Runde mit 3 CO₂:\n\n<table><tr><th>Schritt</th><th>Stoff</th><th>C-Atome</th><th>ATP</th><th>NADPH</th></tr><tr><td>Start</td><td>3 × C5 und 3 CO₂</td><td>15 + 3 = 18</td><td>0</td><td>0</td></tr><tr><td>Anheften</td><td>6 × C3-Säure</td><td>18</td><td>0</td><td>0</td></tr><tr><td>Umbau zu Zucker</td><td>6 × C3-Zucker</td><td>18</td><td>6</td><td>6</td></tr><tr><td>Gewinn</td><td>1 × C3-Zucker geht, 5 bleiben</td><td>3 + 15</td><td>0</td><td>0</td></tr><tr><td>Erneuern</td><td>3 × C5</td><td>15</td><td>3</td><td>0</td></tr></table>\n\nZucker bei gleichem Licht (Modell):\n\n<table><tr><th>Temperatur</th><th>15 °C</th><th>20 °C</th><th>30 °C</th><th>40 °C</th></tr><tr><td>Weizen</td><td>70</td><td>64</td><td>52</td><td>40</td></tr><tr><td>Mais</td><td>54</td><td>54</td><td>54</td><td>54</td></tr></table>',
    zh: '固定 3 个 CO₂ 的一轮账目：\n\n<table><tr><th>步骤</th><th>物质</th><th>碳原子</th><th>ATP</th><th>NADPH</th></tr><tr><td>起点</td><td>3 × C5 和 3 CO₂</td><td>15 + 3 = 18</td><td>0</td><td>0</td></tr><tr><td>固定</td><td>6 × C3 酸</td><td>18</td><td>0</td><td>0</td></tr><tr><td>变成糖</td><td>6 × C3 糖</td><td>18</td><td>6</td><td>6</td></tr><tr><td>收益</td><td>1 × C3 糖离开，5 个留下</td><td>3 + 15</td><td>0</td><td>0</td></tr><tr><td>再生</td><td>3 × C5</td><td>15</td><td>3</td><td>0</td></tr></table>\n\n同样光照下的糖（模型）：\n\n<table><tr><th>温度</th><th>15 °C</th><th>20 °C</th><th>30 °C</th><th>40 °C</th></tr><tr><td>小麦</td><td>70</td><td>64</td><td>52</td><td>40</td></tr><tr><td>玉米</td><td>54</td><td>54</td><td>54</td><td>54</td></tr></table>',
    en: 'The accounts of one round with 3 CO₂:\n\n<table><tr><th>step</th><th>substance</th><th>C atoms</th><th>ATP</th><th>NADPH</th></tr><tr><td>start</td><td>3 × C5 and 3 CO₂</td><td>15 + 3 = 18</td><td>0</td><td>0</td></tr><tr><td>attaching</td><td>6 × C3 acid</td><td>18</td><td>0</td><td>0</td></tr><tr><td>conversion to sugar</td><td>6 × C3 sugar</td><td>18</td><td>6</td><td>6</td></tr><tr><td>gain</td><td>1 × C3 sugar leaves, 5 stay</td><td>3 + 15</td><td>0</td><td>0</td></tr><tr><td>renewal</td><td>3 × C5</td><td>15</td><td>3</td><td>0</td></tr></table>\n\nSugar for the same light (model):\n\n<table><tr><th>temperature</th><th>15 °C</th><th>20 °C</th><th>30 °C</th><th>40 °C</th></tr><tr><td>wheat</td><td>70</td><td>64</td><td>52</td><td>40</td></tr><tr><td>maize</td><td>54</td><td>54</td><td>54</td><td>54</td></tr></table>'
  },
  why: {
    de: '**Warum ein Kreis und keine gerade Straße?** CO₂ ist träge. Es braucht einen Partner, der es festhält, und dieser Partner ist der C5-Zucker. Würde er verbraucht, wäre nach einer Runde Schluss. Deshalb wird er immer wieder hergestellt. Der Kreis dient also dazu, das Werkzeug zu erhalten.\n\n**Wozu ATP, wozu NADPH?** Die C3-Säure ist energiearm, fast wie ein ausgebrannter Brennstoff. NADPH liefert Elektronen und macht aus der Säure einen Zucker. ATP liefert die Energie, damit das überhaupt abläuft. Drei weitere ATP kostet es, die fünf C3-Stücke wieder zu drei C5 zusammenzusetzen.\n\n**Läuft das nur nachts?** Nein. Früher hieß der Abschnitt „Dunkelreaktion“, und das führt in die Irre. Er braucht zwar selbst kein Licht, aber ständig Nachschub an ATP und NADPH. Außerdem wird Rubisco erst bei Licht richtig eingeschaltet. In der Nacht steht der Zyklus bei den meisten Pflanzen still.\n\n**Was wird aus dem Gewinn?** Aus zwei C3-Zuckern entsteht ein Traubenzucker. Daraus baut die Pflanze Stärke als Vorrat, Rohrzucker für den Transport, Zellulose für Wände und Holz. Zusammen mit Stickstoff werden auch Aminosäuren daraus. Fast jedes C-Atom in deinem Körper ist irgendwann durch ein Rubisco gegangen.\n\n**Warum ist Rubisco so langsam?** Es schafft nur etwa drei CO₂ pro Sekunde. Viele andere Enzyme schaffen Tausende. Rubisco entstand, als es in der Luft kaum Sauerstoff gab. O₂ und CO₂ sehen für das Enzym ähnlich aus, und bei jedem vierten Griff erwischt es heute den falschen Partner. Dann entsteht ein Abfallstoff, dessen Entsorgung Energie kostet und CO₂ freisetzt. Man nennt das **Photorespiration**. Pflanzen gleichen die Langsamkeit durch Masse aus: Rubisco gilt als das häufigste Protein der Erde.\n\n**Wie umgehen Mais und Kaktus das Problem?** Mais trennt die Arbeit im **Raum**. Äußere Blattzellen fangen CO₂ mit einem anderen Enzym ein, das O₂ nie verwechselt. Sie reichen es an innere Zellen weiter, in denen Rubisco sitzt. Kakteen trennen in der **Zeit**: Sie öffnen ihre Poren nur nachts, speichern CO₂ als Säure und verarbeiten es am Tag bei geschlossenen Poren. So sparen sie Wasser. Deshalb schmecken manche dieser Pflanzen morgens saurer als abends.\n\n**Wie hat Calvin das herausgefunden?** Er gab Algen radioaktives CO₂ und tötete sie nach wenigen Sekunden in heißem Alkohol. Dann trennte er die Stoffe auf Papier und legte einen Film darauf. Schwarze Flecken verrieten, wo das ¹⁴C steckte. Nach fünf Sekunden war es fast nur in der C3-Säure. Sie musste also der erste Stoff sein.\n\n**Wo genau läuft er ab?** In der Flüssigkeit der [[chloroplasten|Chloroplasten]], dem Stroma, rings um die grünen Membranstapel. Das ist praktisch: ATP und NADPH entstehen direkt daneben und haben nur einen kurzen Weg. Sind sie verbraucht, gehen ADP und NADP⁺ zurück an die Membran und werden neu beladen. Beide Teile der Fotosynthese hängen also aneinander wie zwei Zahnräder. Steht das eine, bleibt nach kurzer Zeit auch das andere stehen.\n\n**Und wie kommt das CO₂ hinein?** Durch winzige Poren an der Blattunterseite, die Spaltöffnungen. Bei Trockenheit schließt die Pflanze sie, um Wasser zu sparen. Dann sinkt das CO₂ im Blatt, der Sauerstoff sammelt sich an, und Rubisco greift noch häufiger daneben. Hitze und Dürre treffen die Pflanze deshalb doppelt.',
    zh: '**为什么是个圈，而不是一条直路？** CO₂ 很不活泼，需要一个伙伴把它抓住，这个伙伴就是五碳糖。如果它被用光，一轮之后就结束了。所以必须不断把它造回来。这个循环的意义就在于保住工具。\n\n**ATP 有什么用，NADPH 有什么用？** 三碳酸能量很低，几乎像烧过的燃料。NADPH 提供电子，把酸变成糖。ATP 提供能量，使反应得以进行。把五个三碳片段重新拼成三个五碳糖，还要再花三个 ATP。\n\n**它只在夜里进行吗？** 不是。过去这一阶段叫“暗反应”，很容易误导人。它本身确实不需要光，但一直需要 ATP 和 NADPH 的补给。而且 Rubisco 要有光才会真正启动。大多数植物的这个循环在夜里是停止的。\n\n**收益变成什么？** 两个三碳糖合成一个葡萄糖。植物用它制造储备用的淀粉、运输用的蔗糖、构成细胞壁和木材的纤维素。加上氮，还能造氨基酸。你身体里几乎每个碳原子都曾经过某个 Rubisco。\n\n**Rubisco 为什么这样慢？** 它每秒只能处理大约三个 CO₂，许多别的酶能处理几千个。Rubisco 出现时，空气里几乎没有氧气。对它来说 O₂ 和 CO₂ 很相像，如今每抓四次就有一次抓错。这样会产生废物，处理它既耗能又放出 CO₂，这叫**光呼吸**。植物靠数量弥补速度：Rubisco 被认为是地球上最多的蛋白质。\n\n**玉米和仙人掌怎样绕过这个问题？** 玉米在**空间**上分工：外层叶细胞用另一种从不认错 O₂ 的酶捕捉 CO₂，再交给内层含 Rubisco 的细胞。仙人掌在**时间**上分工：只在夜里打开气孔，把 CO₂ 以酸的形式存起来，白天关着气孔加工。这样能省水。所以其中有些植物早晨尝起来比傍晚更酸。\n\n**卡尔文是怎样发现的？** 他给藻类放射性 CO₂，几秒后用热酒精把它们杀死。然后在纸上把各种物质分开，再压上一张胶片。黑斑显示 ¹⁴C 在哪里。五秒后它几乎只在三碳酸里，所以三碳酸一定是第一种产物。\n\n**它到底在哪里进行？** 在[[chloroplasten|叶绿体]]的液体即基质中，就在绿色膜堆的周围。这很方便：ATP 和 NADPH 就在旁边产生，路程很短。用完之后，ADP 和 NADP⁺ 回到膜上重新充能。所以光合作用的两部分像两个齿轮一样咬合在一起，一个停了，另一个不久也会停。\n\n**CO₂ 又怎样进来？** 通过叶片背面的微小孔洞，即气孔。干旱时植物为了省水会把它们关上。于是叶内 CO₂ 减少，氧气积聚，Rubisco 抓错得更频繁。所以高温和干旱对植物是双重打击。',
    en: '**Why a cycle and not a straight road?** CO₂ is sluggish. It needs a partner that holds it, and this partner is the C5 sugar. If it were used up, everything would be over after one round. That is why it is made again and again. So the cycle serves to preserve the tool.\n\n**What is ATP for, what is NADPH for?** The C3 acid is poor in energy, almost like a burnt-out fuel. NADPH supplies electrons and turns the acid into a sugar. ATP supplies the energy that makes it happen at all. It costs three more ATP to put the five C3 pieces together into three C5 again.\n\n**Does it run only at night?** No. This part used to be called the “dark reaction”, which is misleading. It needs no light itself, but it needs constant supplies of ATP and NADPH. Besides, Rubisco is properly switched on only in light. At night the cycle stands still in most plants.\n\n**What becomes of the gain?** Two C3 sugars make one glucose. From it the plant builds starch as a store, cane sugar for transport, cellulose for walls and wood. Together with nitrogen it also becomes amino acids. Almost every C atom in your body has at some time gone through a Rubisco.\n\n**Why is Rubisco so slow?** It manages only about three CO₂ per second. Many other enzymes manage thousands. Rubisco arose when there was hardly any oxygen in the air. O₂ and CO₂ look similar to the enzyme, and today at every fourth grab it catches the wrong partner. Then a waste substance is formed whose disposal costs energy and releases CO₂. This is called **photorespiration**. Plants make up for the slowness by sheer mass: Rubisco is regarded as the most common protein on Earth.\n\n**How do maize and cactus get round the problem?** Maize separates the work in **space**. Outer leaf cells catch CO₂ with another enzyme that never mistakes O₂ for it. They pass it on to inner cells in which Rubisco sits. Cacti separate it in **time**: they open their pores only at night, store CO₂ as an acid and process it by day with closed pores. In this way they save water. That is why some of these plants taste more sour in the morning than in the evening.\n\n**How did Calvin find this out?** He gave algae radioactive CO₂ and killed them after a few seconds in hot alcohol. Then he separated the substances on paper and laid a film on it. Black spots revealed where the ¹⁴C was. After five seconds it was almost only in the C3 acid. So this had to be the first substance.\n\n**Where exactly does it take place?** In the liquid of the [[chloroplasten|chloroplasts]], the stroma, all around the green stacks of membranes. This is practical: ATP and NADPH are made right next to it and have only a short way to go. Once they are used up, ADP and NADP⁺ go back to the membrane and are charged again. So the two parts of photosynthesis are linked like two gearwheels. If one stops, the other stops too after a short time.\n\n**And how does the CO₂ get in?** Through tiny pores on the underside of the leaf, the stomata. In dry conditions the plant closes them to save water. Then the CO₂ in the leaf falls, oxygen collects, and Rubisco misses even more often. So heat and drought hit the plant twice.'
  },
  formula: {
    intro: { de: 'Was kostet Zucker?', zh: '造糖要花多少？', en: 'What does sugar cost?' },
    eq: { de: 'ATP = 3 · n,  NADPH = 2 · n', zh: 'ATP = 3 · n,  NADPH = 2 · n', en: 'ATP = 3 · n,  NADPH = 2 · n' },
    read: {
      de: 'Für jedes eingebaute CO₂ braucht die Pflanze drei ATP und zwei NADPH.',
      zh: '每固定一个 CO₂，植物需要三个 ATP 和两个 NADPH。',
      en: 'For every CO₂ built in, the plant needs three ATP and two NADPH.'
    },
    symbols: [['n', { de: 'Zahl der eingebauten CO₂-Moleküle', zh: '固定的 CO₂ 分子数', en: 'number of CO₂ molecules built in' }]],
    example: {
      de: 'Ein Molekül Rohrzucker hat 12 C-Atome:\n\n1. ATP: 3 · 12 = 36\n\n2. NADPH: 2 · 12 = 24\n\n3. Bei 3 CO₂ pro Sekunde braucht ein einziges Zentrum im Rubisco dafür 12 / 3 = 4 Sekunden.\n\nIn einem Gramm Rohrzucker stecken rund 1,8 · 10²¹ solcher Moleküle. Eine Pflanze braucht deshalb gewaltige Mengen des Enzyms.',
      zh: '一个蔗糖分子含 12 个碳原子：\n\n1. ATP：3 · 12 = 36\n\n2. NADPH：2 · 12 = 24\n\n3. 每秒固定 3 个 CO₂ 时，Rubisco 的一个活性中心需要 12 / 3 = 4 秒。\n\n一克蔗糖约含 1.8 · 10²¹ 个这样的分子，所以植物需要大量的这种酶。',
      en: 'One molecule of cane sugar has 12 C atoms:\n\n1. ATP: 3 · 12 = 36\n\n2. NADPH: 2 · 12 = 24\n\n3. At 3 CO₂ per second a single centre in Rubisco needs 12 / 3 = 4 seconds for this.\n\nOne gram of cane sugar contains about 1.8 · 10²¹ such molecules. So a plant needs huge amounts of the enzyme.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bäume wachsen aus der Erde.“', zh: '“树是靠土壤长大的。”', en: '"Trees grow out of the soil."' },
      fix: {
        de: 'Der Kohlenstoff im Holz kommt aus der Luft. Aus dem Boden kommen Wasser und Mineralsalze.',
        zh: '木材中的碳来自空气，从土壤中得到的是水和矿物盐。',
        en: 'The carbon in wood comes from the air. From the soil come water and mineral salts.'
      }
    },
    {
      claim: { de: '„Der Calvin-Zyklus ist die Atmung der Pflanze.“', zh: '“卡尔文循环就是植物的呼吸。”', en: '"The Calvin cycle is the respiration of the plant."' },
      fix: {
        de: 'Es ist umgekehrt: Er baut Zucker auf. Die Atmung baut ihn ab, bei Pflanzen Tag und Nacht.',
        zh: '恰恰相反：它合成糖。呼吸作用分解糖，植物日夜都在呼吸。',
        en: 'It is the other way round: it builds up sugar. Respiration breaks it down, in plants day and night.'
      }
    },
    {
      claim: { de: '„Der Sauerstoff der Fotosynthese kommt aus dem CO₂.“', zh: '“光合作用放出的氧气来自 CO₂。”', en: '"The oxygen of photosynthesis comes from CO₂."' },
      fix: {
        de: 'Er stammt aus dem Wasser, das in der Lichtreaktion gespalten wird.',
        zh: '它来自光反应中分解的水。',
        en: 'It comes from the water that is split in the light reactions.'
      }
    },
    {
      claim: { de: '„C4-Pflanzen sind immer besser.“', zh: '“C4 植物总是更好。”', en: '"C4 plants are always better."' },
      fix: {
        de: 'Ihre CO₂-Pumpe kostet ATP. Im Kühlen gewinnen C3-Pflanzen wie Weizen.',
        zh: '它们的 CO₂ 泵要消耗 ATP。凉爽时，小麦这样的 C3 植物占优势。',
        en: 'Their CO₂ pump costs ATP. In cool conditions C3 plants such as wheat win.'
      }
    }
  ],
  life: {
    de: '**Gewächshaus**: Gärtner leiten CO₂ ein, bis zur zwei- bis dreifachen Menge der Außenluft. Rubisco greift dann seltener daneben, und Tomaten wachsen schneller.\n\n**Klima**: Mehr CO₂ in der Luft lässt viele Pflanzen besser wachsen, aber nur, wenn Wasser und Stickstoff reichen. Hitze und Dürre machen den Vorteil oft zunichte.\n\n**Forschung**: Forscherinnen und Forscher versuchen, Reis mit der CO₂-Pumpe von Mais auszustatten. Gelänge das, könnte er deutlich mehr Ertrag bringen.\n\n**Süßes erkennen**: Rohrzucker (C4) und Rübenzucker (C3) enthalten etwas unterschiedlich viel ¹³C. So findet man heraus, ob Honig mit Zuckersirup gestreckt wurde.',
    zh: '**温室**：园艺师通入 CO₂，达到外界空气的两到三倍。Rubisco 抓错的次数减少，番茄长得更快。\n\n**气候**：空气中 CO₂ 增多会让许多植物长得更好，但前提是水和氮充足。高温和干旱常常把这点好处抵消掉。\n\n**研究**：科研人员正尝试给水稻装上玉米的 CO₂ 泵。如果成功，产量可能会明显提高。\n\n**辨别甜味来源**：甘蔗糖（C4）和甜菜糖（C3）所含的 ¹³C 略有不同。用这个办法可以查出蜂蜜里是否掺了糖浆。',
    en: '**Greenhouse**: gardeners pipe in CO₂, up to two or three times the amount in the outside air. Rubisco then misses less often, and tomatoes grow faster.\n\n**Climate**: more CO₂ in the air makes many plants grow better, but only if there is enough water and nitrogen. Heat and drought often undo the advantage.\n\n**Research**: researchers are trying to equip rice with the CO₂ pump of maize. If this succeeded, it could give clearly higher yields.\n\n**Recognising sweetness**: cane sugar (C4) and beet sugar (C3) contain slightly different amounts of ¹³C. In this way it can be found out whether honey has been stretched with sugar syrup.'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele C3-Zucker müssen den Kreis verlassen, damit ein Traubenzucker (6 C) entsteht?',
        zh: '要得到一个葡萄糖（6 个碳），必须有多少个三碳糖离开循环？',
        en: 'How many C3 sugars have to leave the cycle for one glucose (6 C) to form?'
      },
      options: [{ de: 'einer', zh: '一个', en: 'one' }, { de: 'zwei', zh: '两个', en: 'two' }, { de: 'sechs', zh: '六个', en: 'six' }],
      answer: 1,
      explain: { de: '2 · 3 C = 6 C, das sind zwei Runden mit je 3 CO₂.', zh: '2 · 3 个碳 = 6 个碳，即两轮，每轮 3 个 CO₂。', en: '2 · 3 C = 6 C, that is two rounds with 3 CO₂ each.' }
    },
    {
      q: {
        de: 'Algen bekommen für fünf Sekunden radioaktives CO₂. Wo findet man das ¹⁴C hauptsächlich?',
        zh: '给藻类放射性 CO₂ 五秒钟。¹⁴C 主要在哪里？',
        en: 'Algae get radioactive CO₂ for five seconds. Where is the ¹⁴C mainly found?'
      },
      options: [
        { de: 'in der C3-Säure', zh: '在三碳酸里', en: 'in the C3 acid' },
        { de: 'in der Stärke', zh: '在淀粉里', en: 'in the starch' },
        { de: 'im ausgeatmeten Sauerstoff', zh: '在放出的氧气里', en: 'in the oxygen given off' }
      ],
      answer: 0,
      explain: {
        de: 'Sie ist der erste Stoff, in den das CO₂ eingebaut wird. O₂ enthält gar keinen Kohlenstoff.',
        zh: '它是 CO₂ 进入的第一种物质。O₂ 根本不含碳。',
        en: 'It is the first substance into which the CO₂ is built. O₂ contains no carbon at all.'
      }
    },
    {
      q: {
        de: 'Ein Blatt baut 100 CO₂ ein. Wie viele ATP braucht der Calvin-Zyklus dafür?',
        zh: '一片叶子固定 100 个 CO₂。卡尔文循环需要多少 ATP？',
        en: 'A leaf builds in 100 CO₂. How many ATP does the Calvin cycle need for this?'
      },
      options: [{ de: '100', zh: '100', en: '100' }, { de: '200', zh: '200', en: '200' }, { de: '300', zh: '300', en: '300' }],
      answer: 2,
      explain: { de: '3 ATP je CO₂. Dazu kommen 200 NADPH.', zh: '每个 CO₂ 需要 3 个 ATP，另外还要 200 个 NADPH。', en: '3 ATP per CO₂. In addition there are 200 NADPH.' }
    }
  ],
  ledger: [
    { v: 18, calc: () => 3 * 5 + 3, note: undefined },
    { v: 64, calc: () => 70 - 1.2 * 5, note: undefined },
    { v: 52, calc: () => 70 - 1.2 * 15, note: undefined },
    { v: 40, calc: () => 70 - 1.2 * 25, note: undefined },
    { v: 36, calc: () => 3 * 12, note: undefined },
    { v: 24, calc: () => 2 * 12, note: undefined },
    { v: 4, calc: () => 12 / 3, note: undefined },
    { v: 1.8, calc: () => 6.022e23 / 342.3 / 1e21, note: 'rounded' },
    { v: 300, calc: () => 3 * 100, note: undefined },
    { v: 200, calc: () => 2 * 100, note: undefined }
  ]
});
