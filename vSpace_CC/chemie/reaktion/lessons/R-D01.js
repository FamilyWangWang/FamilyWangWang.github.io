/* R-D01 · Das chemische Gleichgewicht / 化学平衡 / Chemical equilibrium */
Lab.lesson({
  id: 'R-D01',
  requires: ['sims/equil.js', { src: 'sims/equil3d.js', module: true }],
  sim: () => Sims.equil3d({ mode: 'model' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'model', resetModel: true, reset: true, locked: ['round', 'refill', 'bath'] },
      text: {
        de: 'Viele Reaktionen laufen nicht vollständig ab: Die Produkte reagieren auch wieder zurück zu den Ausgangsstoffen. Hin- und Rückreaktion laufen gleichzeitig.\n\nEin bekanntes Modell dafür: Zwei Messzylinder, A mit 100 mL Wasser, B leer. In jeder Runde hebt man mit einem **weiten** Glasrohr eine Wassersäule aus A und lässt sie in B laufen – und gleichzeitig mit einem **engen** Rohr eine aus B nach A. Das Rohr nimmt immer so viel mit, wie hoch das Wasser im Zylinder steht. Der Übertrag A → B ist die „Hinreaktion“, B → A die „Rückreaktion“.',
        zh: '很多反应并不能进行到底：生成物也会重新反应，变回反应物。正反应和逆反应同时进行。\n\n有一个著名的模型：两个量筒，A 里有 100 mL 水，B 是空的。每一轮，用一根**粗**玻璃管从 A 里取出一段水柱，放进 B；同时用一根**细**玻璃管从 B 取水放回 A。玻璃管每次带走的水柱，和量筒里的水面一样高。从 A 到 B 就是“正反应”，从 B 到 A 就是“逆反应”。',
        en: 'Many reactions do not run to completion: the products also react back to the starting substances. Forward and back reaction run at the same time.\n\nA well-known model for this: two measuring cylinders, A with 100 mL of water, B empty. Each round a **wide** glass tube lifts a column of water out of A and lets it run into B – and at the same time a **narrow** tube carries one from B to A. A tube always takes as much as the water in its cylinder is high. Transfer A → B is the “forward reaction”, B → A the “back reaction”.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Was passiert, wenn man viele Runden lang so weitermacht?',
        zh: '如果这样一轮一轮地做下去，会怎样？',
        en: 'What happens if you keep going like this for many rounds?'
      },
      options: [
        { de: 'Am Ende ist A leer und alles in B.', zh: '最后 A 空了，水全在 B 里。', en: 'In the end A is empty and everything is in B.' },
        { de: 'Am Ende sind in beiden Zylindern je 50 mL.', zh: '最后两个量筒各有 50 mL。', en: 'In the end both cylinders hold 50 mL each.' },
        { de: 'Die Volumen ändern sich irgendwann nicht mehr, sind aber verschieden.', zh: '体积最终不再变化，但两边不一样多。', en: 'At some point the volumes stop changing, but they are different.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['refill', 'bath'] },
      text: {
        de: 'Führe Runden durch, bis sich die Volumen nicht mehr ändern. Beobachte, wie viel in jeder Runde hinüber und zurück fließt.',
        zh: '一轮一轮地做，直到体积不再变化。观察每一轮从 A 到 B 和从 B 回到 A 各有多少水。',
        en: 'Do rounds until the volumes no longer change. Watch how much flows across and back in each round.'
      },
      goal: s => s.seen.includes('eq'),
      done: {
        de: 'A hat etwa 33 mL, B etwa 67 mL – und das bleibt so, obwohl in jeder Runde weiter Wasser fließt: Von A nach B geht genauso viel wie von B nach A zurück (je etwa 6,7 mL). Das ist ein [[gleichgewicht_chem]]: Hin- und Rückreaktion laufen **gleich schnell**, darum ändert sich nach außen nichts mehr. Es ist ein **dynamisches** Gleichgewicht, kein Stillstand. Wo es liegt, hängt von den Rohren ab (hier 1 : 2), nicht von „gerecht halbe-halbe“.',
        zh: 'A 大约有 33 mL，B 大约有 67 mL——而且一直保持这样，尽管每一轮都还在倒水：从 A 到 B 的水和从 B 回到 A 的一样多（都是约 6.7 mL）。这就是[[gleichgewicht_chem]]：正反应和逆反应**速率相等**，所以从外面看不出任何变化。这是一个**动态**平衡，不是停止。平衡在哪里，取决于玻璃管的粗细（这里是 1 : 2），而不是“各一半”。',
        en: 'A holds about 33 mL, B about 67 mL – and it stays that way although water keeps flowing every round: as much goes from A to B as comes back from B to A (about 6.7 mL each). That is a [[gleichgewicht_chem]]: forward and back reaction run **equally fast**, so nothing changes from the outside any more. It is a **dynamic** equilibrium, not a standstill. Where it lies depends on the tubes (here 1 : 2), not on a “fair half and half”.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['bath'] },
      text: {
        de: 'Jetzt stört man das Gleichgewicht: Gieß 30 mL Wasser in Zylinder A. Mach dann weiter, bis sich wieder nichts mehr ändert.',
        zh: '现在破坏这个平衡：往量筒 A 里加 30 mL 水。然后继续做，直到又不再变化为止。',
        en: 'Now the equilibrium is disturbed: pour 30 mL of water into cylinder A. Then carry on until nothing changes any more.'
      },
      goal: s => s.seen.includes('shift'),
      done: {
        de: 'Ein neues Gleichgewicht: etwa 43 mL in A und 87 mL in B – wieder im Verhältnis 1 : 2. Ein Teil des Zusatzes ist nach B „ausgewichen“. Allgemein ([[le_chatelier]]): Wird ein Gleichgewicht gestört, verschiebt es sich so, dass die Störung kleiner wird.',
        zh: '新的平衡：A 里约 43 mL，B 里约 87 mL——又是 1 : 2。加进去的水有一部分“流向”了 B。一般来说（[[le_chatelier]]）：平衡受到干扰时，会向减小这种干扰的方向移动。',
        en: 'A new equilibrium: about 43 mL in A and 87 mL in B – again in the ratio 1 : 2. Part of what was added has “moved over” to B. In general ([[le_chatelier]]): if an equilibrium is disturbed, it shifts so that the disturbance becomes smaller.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'no2', bath: 'room', reset: true, locked: ['round', 'refill', 'bath'] },
      text: {
        de: 'Jetzt ein echtes Gleichgewicht. In der zugeschmolzenen Glasampulle ist braunes Stickstoffdioxid NO₂. Je zwei NO₂-Moleküle können sich zu farblosem N₂O₄ verbinden – und wieder zerfallen:\n\n<span class="formula">2 NO₂ (braun) ⇌ N₂O₄ (farblos)</span>\n\nDie Hinreaktion ist [[exotherm]], die Rückreaktion also [[endotherm]]. Bei Zimmertemperatur ist das Gas hellbraun: Beide Stoffe sind nebeneinander da.',
        zh: '现在看一个真实的平衡。密封的玻璃安瓿里装着棕色的二氧化氮 NO₂。每两个 NO₂ 分子可以结合成无色的 N₂O₄——也会重新分解：\n\n<span class="formula">2 NO₂（棕色）⇌ N₂O₄（无色）</span>\n\n正反应是[[exotherm]]的，所以逆反应是[[endotherm]]的。室温下气体是浅棕色：两种物质同时存在。',
        en: 'Now a real equilibrium. The sealed glass ampoule contains brown nitrogen dioxide NO₂. Two NO₂ molecules at a time can join to colourless N₂O₄ – and fall apart again:\n\n<span class="formula">2 NO₂ (brown) ⇌ N₂O₄ (colourless)</span>\n\nThe forward reaction is [[exotherm]], so the back reaction is [[endotherm]]. At room temperature the gas is light brown: both substances are there side by side.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man legt die Ampulle in heißes Wasser. Was passiert mit der Farbe?',
        zh: '把安瓿放进热水里。颜色会怎样？',
        en: 'The ampoule is put into hot water. What happens to the colour?'
      },
      options: [
        { de: 'Sie wird dunkler braun.', zh: '变成更深的棕色。', en: 'It gets darker brown.' },
        { de: 'Sie wird heller.', zh: '变浅。', en: 'It gets lighter.' },
        { de: 'Sie bleibt gleich – es ist ja nichts hinzugekommen.', zh: '不变——又没有加进什么东西。', en: 'It stays the same – nothing has been added.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['round', 'refill'] },
      text: {
        de: 'Lege die Ampulle ins heiße Wasser und danach ins Eiswasser.',
        zh: '把安瓿放进热水，然后再放进冰水。',
        en: 'Put the ampoule into the hot water and then into the ice water.'
      },
      goal: s => s.seen.includes('no2|hot') && s.seen.includes('no2|ice'),
      done: {
        de: 'Heiß: dunkelbraun, mehr NO₂. Kalt: fast farblos, mehr N₂O₄. Und es ist umkehrbar – dieselbe Ampulle, immer wieder. Nach Le Chatelier weicht das Gleichgewicht der Störung aus: Zufuhr von Wärme begünstigt die Reaktion, die Wärme verbraucht (die endotherme Rückreaktion zu NO₂); Abkühlen begünstigt die exotherme Hinreaktion zu N₂O₄.',
        zh: '热的时候：深棕色，NO₂ 更多。冷的时候：几乎无色，N₂O₄ 更多。而且这是可逆的——同一个安瓿，可以反复来回。按照勒夏特列原理，平衡会“躲开”干扰：加热有利于吸收热量的反应（吸热的逆反应，生成 NO₂）；冷却有利于放热的正反应，生成 N₂O₄。',
        en: 'Hot: dark brown, more NO₂. Cold: almost colourless, more N₂O₄. And it is reversible – the same ampoule, again and again. By Le Chatelier the equilibrium dodges the disturbance: adding heat favours the reaction that uses up heat (the endothermic back reaction to NO₂); cooling favours the exothermic forward reaction to N₂O₄.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was kennzeichnet ein chemisches Gleichgewicht?', zh: '化学平衡的特征是什么？', en: 'What characterises a chemical equilibrium?' },
          options: [{ de: 'Hin- und Rückreaktion laufen gleich schnell ab.', zh: '正反应和逆反应速率相等。', en: 'Forward and back reaction run equally fast.' }, { de: 'Es sind von allen Stoffen gleich viele Teilchen da.', zh: '各种物质的粒子数都一样多。', en: 'There are equally many particles of every substance.' }, { de: 'Die Reaktion ist stehen geblieben.', zh: '反应停止了。', en: 'The reaction has stopped.' }],
          answer: 0,
          explain: { de: 'Im Modell flossen in jeder Runde 6,7 mL hin und 6,7 mL zurück – die Volumen waren aber 33 und 67 mL, nicht gleich. Gleich sind die Geschwindigkeiten, nicht die Mengen.', zh: '在模型中，每一轮流过去 6.7 mL，也流回来 6.7 mL——但体积是 33 mL 和 67 mL，并不相等。相等的是速率，不是数量。', en: 'In the model 6.7 mL flowed across and 6.7 mL back every round – but the volumes were 33 and 67 mL, not equal. The rates are equal, not the amounts.' }
        },
        {
          q: { de: 'Im Modellversuch gießt man 30 mL Wasser in Zylinder B. Was passiert in den folgenden Runden?', zh: '在模型实验中往量筒 B 里加 30 mL 水。接下来几轮会怎样？', en: 'In the model 30 mL of water are poured into cylinder B. What happens in the following rounds?' },
          options: [{ de: 'Nichts, das Gleichgewicht war ja schon erreicht.', zh: '什么也不发生，因为已经达到平衡了。', en: 'Nothing, equilibrium had already been reached.' }, { de: 'Ein Teil fließt nach A, bis wieder V(A) : V(B) = 1 : 2 gilt.', zh: '有一部分流向 A，直到 V(A) : V(B) 又变成 1 : 2。', en: 'Part flows to A until V(A) : V(B) = 1 : 2 again.' }, { de: 'Alles fließt nach A, bis beide gleich voll sind.', zh: '全部流向 A，直到两边一样多。', en: 'Everything flows to A until both are equally full.' }],
          answer: 1,
          explain: { de: 'Zusammen sind es 130 mL; das neue Gleichgewicht liegt wieder bei 1 : 2, also etwa 43 mL und 87 mL. Das Gleichgewicht verschiebt sich und mildert die Störung.', zh: '一共 130 mL；新的平衡还是 1 : 2，约为 43 mL 和 87 mL。平衡发生移动，减小了干扰。', en: 'Together it is 130 mL; the new equilibrium again lies at 1 : 2, so about 43 mL and 87 mL. The equilibrium shifts and softens the disturbance.' }
        },
        {
          q: { de: '2 NO₂ ⇌ N₂O₄ (Hinreaktion exotherm). Wie wird man möglichst viel N₂O₄ erhalten?', zh: '2 NO₂ ⇌ N₂O₄（正反应放热）。怎样才能得到尽可能多的 N₂O₄？', en: '2 NO₂ ⇌ N₂O₄ (forward reaction exothermic). How do you get as much N₂O₄ as possible?' },
          options: [{ de: 'durch Erhitzen', zh: '加热', en: 'by heating' }, { de: 'durch Abkühlen', zh: '冷却', en: 'by cooling' }, { de: 'Die Temperatur spielt keine Rolle.', zh: '温度没有影响。', en: 'Temperature makes no difference.' }],
          answer: 1,
          explain: { de: 'Abkühlen begünstigt die Reaktion, die Wärme abgibt – hier die Bildung von N₂O₄. Die Ampulle im Eiswasser wurde fast farblos.', zh: '冷却有利于放出热量的反应——这里就是生成 N₂O₄ 的反应。放在冰水里的安瓿几乎变成无色。', en: 'Cooling favours the reaction that releases heat – here the formation of N₂O₄. The ampoule in ice water became almost colourless.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Viele Reaktionen sind umkehrbar: A ⇌ B.</li><li>Im [[gleichgewicht_chem|chemischen Gleichgewicht]] laufen Hin- und Rückreaktion gleich schnell; die Mengen ändern sich nach außen nicht mehr (dynamisches Gleichgewicht). Die Mengen sind dabei im Allgemeinen nicht gleich.</li><li>Prinzip von [[le_chatelier]]: Ein gestörtes Gleichgewicht verschiebt sich so, dass die Störung kleiner wird – zusätzlicher Stoff wird teilweise umgesetzt, Wärme begünstigt die endotherme Richtung, Kälte die exotherme.</li></ul>',
        zh: '**小结**\n\n<ul><li>很多反应是可逆的：A ⇌ B。</li><li>在[[gleichgewicht_chem]]中，正反应和逆反应速率相等；从外面看各物质的量不再变化（动态平衡）。这些量一般并不相等。</li><li>[[le_chatelier]]：平衡受到干扰后，会向减小干扰的方向移动——加入的物质有一部分被转化，加热有利于吸热方向，冷却有利于放热方向。</li></ul>',
        en: '**Summary**\n\n<ul><li>Many reactions are reversible: A ⇌ B.</li><li>In a [[gleichgewicht_chem]] forward and back reaction run equally fast; from the outside the amounts no longer change (dynamic equilibrium). In general the amounts are not equal.</li><li>[[le_chatelier]]: a disturbed equilibrium shifts so that the disturbance becomes smaller – added substance is partly converted, heat favours the endothermic direction, cold the exothermic one.</li></ul>'
      }
    }
  ]
});
