/* HA-B12 · Mohenjo-Daro: eine Stadt mit Abwasser / 摩亨佐达罗：有下水道的古城 / Mohenjo-Daro: a city with drains */
Lab.lesson({
  id: 'HA-B12',
  requires: [{ src: 'sims/indus3d.js', module: true }],
  sim: () => Sims.indus3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'haus', p: 0, locked: ['p'] },
      text: {
        de: 'Vor rund **4500 Jahren** stand am Indus im heutigen Pakistan eine Großstadt: **Mohenjo-Daro**. Vermutlich lebten dort 30 000 bis 60 000 Menschen.\n\nIhre Schrift kann bis heute niemand lesen. Aber ihre Mauern, Brunnen und Kanäle aus gebrannten Ziegeln erzählen viel.',
        zh: '大约 **4500 年前**，在今天巴基斯坦的印度河边有一座大城市：**摩亨佐达罗**，可能住着 3 万到 6 万人。\n\n他们的文字至今没有人能读懂，但用烧砖砌成的墙、水井和水沟讲述了很多事。',
        en: 'About **4500 years ago** a large city stood on the Indus in today’s Pakistan: **Mohenjo-Daro**. Probably 30,000 to 60,000 people lived there.\n\nTo this day nobody can read their script. But their walls, wells and drains of baked bricks tell a lot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'haus', p: 0, hide: true, locked: ['p'] },
      text: {
        de: 'Viele Häuser hatten einen Waschplatz. Wohin floss dort das gebrauchte Wasser meistens?',
        zh: '许多房子里有洗浴处。用过的水大多流到哪里？',
        en: 'Many houses had a bathing place. Where did the used water mostly flow?'
      },
      options: [
        { de: 'zurück in den Brunnen', zh: '流回水井', en: 'back into the well' },
        { de: 'durch eine Rinne in einen Kanal auf der Straße', zh: '经水槽流进街上的水沟', en: 'through a channel into a drain in the street' },
        { de: 'es blieb im Zimmer stehen', zh: '留在屋里', en: 'it stayed in the room' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'haus', p: 0, reset: true },
      text: { de: 'Folge dem Wasser durch **alle** Stationen.', zh: '跟着水走过**所有**位置。', en: 'Follow the water through **all** stations.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('p:' + i)),
      done: {
        de: 'Die meisten Häuser hatten einen eigenen Brunnen. Nach Funden im ausgegrabenen Teil schätzt man über **700 Brunnen** für die ganze Stadt.\n\nDie Straßenkanäle lagen unter Ziegeln, die man zum Reinigen abheben konnte. So etwas bekamen viele europäische Städte erst im 19. Jahrhundert.',
        zh: '多数房子有自己的水井。根据已发掘部分推算，全城有 **700 多口井**。\n\n街上的水沟盖着砖，清理时可以拿开。许多欧洲城市直到 19 世纪才有这样的设施。',
        en: 'Most houses had their own well. From finds in the excavated part over **700 wells** are estimated for the whole city.\n\nThe street drains lay under bricks that could be lifted off for cleaning. Many European cities only got something like this in the 19th century.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gefaelle', g: 5, hide: true, locked: ['g'] },
      text: {
        de: 'Ein Kanal soll 200 m weit Schmutzwasser führen. Warum macht man ihn nicht einfach **so steil wie möglich**?',
        zh: '一条水沟要把污水引出 200 m。为什么不干脆修得**越陡越好**？',
        en: 'A drain is to carry dirty water for 200 m. Why not simply make it **as steep as possible**?'
      },
      options: [
        { de: 'Steiles Wasser fließt langsamer.', zh: '坡陡的水流得更慢。', en: 'Steep water flows more slowly.' },
        { de: 'Das Wasser fließt dann rückwärts.', zh: '水就会倒流。', en: 'The water then flows backwards.' },
        { de: 'Am Ende läge er sehr tief in der Erde.', zh: '末端会深埋在地下。', en: 'At the end it would lie very deep in the ground.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gefaelle', g: 0, reset: true },
      text: {
        de: 'Finde ein Gefälle, bei dem der Schlamm mitkommt **und** der Kanal am Ende höchstens 2 m tief liegt.',
        zh: '找一个坡度：泥沙能被冲走，**而且**末端深度不超过 2 m。',
        en: 'Find a slope at which the mud is carried along **and** the drain is at most 2 m deep at the end.'
      },
      goal: s => s.seen.some(x => x.startsWith('g:') && +x.slice(2) >= 3 && +x.slice(2) <= 10),
      done: {
        de: 'Im Modell klappt es zwischen **3 und 10 mm je Meter**. Bei weniger fließt das Wasser langsamer als 0,6 m/s und lässt Schlamm liegen. Bei mehr muss man sehr tief graben.\n\nMan braucht also gleichmäßiges, kleines Gefälle über viele Häuser hinweg. Das geht nur, wenn jemand **plant** und misst.',
        zh: '模型里，**每米下降 3 到 10 mm** 就行。再小，水流慢于 0.6 m/s，泥沙会沉积；再大，就要挖得很深。\n\n所以需要在许多房屋之间保持均匀的小坡度。只有有人**规划**和测量，才能做到。',
        en: 'In the model it works between **3 and 10 mm per metre**. With less the water flows more slowly than 0.6 m/s and leaves mud behind. With more you have to dig very deep.\n\nSo you need an even, small slope past many houses. That only works if someone **plans** and measures.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ziegel', q: '321', hide: true, locked: ['q'] },
      text: {
        de: 'Fast alle gebrannten Ziegel hier sind doppelt so lang wie breit und doppelt so breit wie hoch: **4 : 2 : 1**. Was wäre bei 3 : 2 : 1 schwieriger?',
        zh: '这里的烧砖几乎都是长为宽的两倍、宽为高的两倍：**4 : 2 : 1**。如果是 3 : 2 : 1，什么会更麻烦？',
        en: 'Almost all baked bricks here are twice as long as wide and twice as wide as high: **4 : 2 : 1**. What would be more difficult with 3 : 2 : 1?'
      },
      options: [
        {
          de: 'längs und quer gelegte Schichten zu einer glatten Mauer verbinden',
          zh: '把顺放和横放的砖层砌成平整的墙',
          en: 'joining courses laid lengthwise and crosswise into a smooth wall'
        },
        { de: 'die Ziegel zu brennen', zh: '烧砖', en: 'baking the bricks' },
        { de: 'die Ziegel zu zählen', zh: '数砖', en: 'counting the bricks' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ziegel', q: '421', reset: true },
      text: { de: 'Vergleiche **beide** Ziegelformen.', zh: '比较**两种**砖。', en: 'Compare **both** brick shapes.' },
      goal: s => s.seen.includes('q:421') && s.seen.includes('q:321'),
      done: {
        de: 'Bei 4 : 2 : 1 ergeben zwei Ziegel nebeneinander genau einen Ziegel quer. So kann man die Schichten abwechseln, und die Fugen liegen versetzt. Das hält besser.\n\nDass die Form in vielen Städten der Indus-Kultur **gleich** war, spricht für gemeinsame Regeln über Hunderte Kilometer.',
        zh: '4 : 2 : 1 时，并排的两块砖正好等于一块横放的砖。各层可以顺横交替，砖缝错开，更牢固。\n\n印度河文明的许多城市都用**同样**的比例，说明在几百公里范围内有共同的规则。',
        en: 'With 4 : 2 : 1 two bricks side by side are exactly one brick crosswise. So the courses can alternate and the joints are staggered. This holds better.\n\nThat the shape was **the same** in many cities of the Indus culture speaks for common rules over hundreds of kilometres.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'haus', p: 4 },
      text: {
        de: 'In der Mitte der Stadt lag das **Große Bad**: ein Becken von 12 m mal 7 m, 2,4 m tief, mit Naturteer abgedichtet. Sein Boden fällt leicht zu einer Ecke ab, in der das Wasser ablief.\n\nPaläste oder Königsgräber hat man bisher nicht sicher gefunden. Wer die Stadt regierte, weiß niemand.\n\n**Zum Ausprobieren:** Suche im Bad den Ablauf der Dusche. Lege eine Murmel an verschiedene Stellen des Bodens. Wohin rollt sie?',
        zh: '城中有一座**大浴池**：长 12 m、宽 7 m、深 2.4 m，用天然沥青防水。池底微微向一个角倾斜，水从那里排出。\n\n至今没有确切发现宫殿或王陵，谁统治这座城，没有人知道。\n\n**动手试试：** 找到浴室的地漏，把一颗弹珠放在地面不同的位置。它滚向哪里？',
        en: 'In the middle of the city lay the **Great Bath**: a pool of 12 m by 7 m, 2.4 m deep, sealed with natural tar. Its floor slopes slightly to one corner, where the water ran off.\n\nPalaces or royal tombs have not been found with certainty so far. Nobody knows who ruled the city.\n\n**Try it out:** look for the drain of the shower in the bathroom. Put a marble on different places of the floor. Where does it roll?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Kanal fällt je Meter um 5 mm. Um wie viel fällt er auf 100 m?',
            zh: '水沟每米下降 5 mm，100 m 下降多少？',
            en: 'A drain falls by 5 mm per metre. By how much does it fall over 100 m?'
          },
          options: [{ de: '5 m', zh: '5 m', en: '5 m' }, { de: '5 cm', zh: '5 cm', en: '5 cm' }, { de: '50 cm', zh: '50 cm', en: '50 cm' }],
          answer: 2,
          explain: { de: '100 · 5 mm = 500 mm.', zh: '100 × 5 mm = 500 mm。', en: '100 · 5 mm = 500 mm.' }
        },
        {
          q: { de: 'Was spricht dafür, dass die Stadt geplant wurde?', zh: '什么说明这座城市经过规划？', en: 'What speaks for the city having been planned?' },
          options: [
            { de: 'gleiche Ziegel und zusammenhängende Kanäle', zh: '统一的砖和相连的水沟', en: 'equal bricks and connected drains' },
            { de: 'dass sie an einem Fluss lag', zh: '它在河边', en: 'that it lay on a river' },
            { de: 'dass sie alt ist', zh: '它很古老', en: 'that it is old' }
          ],
          answer: 0,
          explain: { de: 'Beides gelingt nur mit Absprachen zwischen vielen Menschen.', zh: '两者都需要许多人之间的约定。', en: 'Both only work with agreements between many people.' }
        },
        {
          q: {
            de: 'Warum deckte man die Kanäle ab und ließ die Deckel lose liegen?',
            zh: '为什么给水沟加盖，又让盖砖可以活动？',
            en: 'Why were the drains covered and the covers left loose?'
          },
          options: [
            { de: 'damit es hineinregnet', zh: '让雨水流进去', en: 'so that it rains in' },
            { de: 'weniger Gestank, und man kann sie trotzdem reinigen', zh: '减少臭味，又能清理', en: 'less smell, and they can still be cleaned' },
            { de: 'weil Mörtel unbekannt war', zh: '因为不知道灰浆', en: 'because mortar was unknown' }
          ],
          answer: 1,
          explain: { de: 'Auch heutige Kanäle haben Deckel zum Öffnen.', zh: '今天的下水道也有能打开的井盖。', en: 'Today’s sewers too have covers that open.' }
        },
        {
          q: {
            de: 'Ein Ziegel der Form 4 : 2 : 1 ist 7 cm hoch. Wie lang ist er?',
            zh: '一块 4 : 2 : 1 的砖高 7 cm，长多少？',
            en: 'A brick of the shape 4 : 2 : 1 is 7 cm high. How long is it?'
          },
          options: [{ de: '14 cm', zh: '14 cm', en: '14 cm' }, { de: '28 cm', zh: '28 cm', en: '28 cm' }, { de: '11 cm', zh: '11 cm', en: '11 cm' }],
          answer: 1,
          explain: { de: '4 · 7 cm.', zh: '4 × 7 cm。', en: '4 · 7 cm.' }
        }
      ]
    }
  ]
});
