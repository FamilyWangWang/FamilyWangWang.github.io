/* Y-B06 · Zähne / 牙齿 / Teeth */
Lab.lesson({
  id: 'Y-B06',
  requires: [{ src: 'sims/zahn3d.js', module: true }],
  sim: () => Sims.zahn3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', was: 'schmelz', hide: true, reset: true, locked: ['was'] },
      text: {
        de: 'Das ist ein aufgeschnittener Backenzahn. Oben ragt die **Krone** heraus, unten stecken die **Wurzeln** im Kieferknochen. Rosa ist das Zahnfleisch.\n\nDer Zahn sieht wie ein Stein aus, aber er lebt: In seiner Mitte liegen Nerven und Blutgefäße.',
        zh: '这是一颗剖开的臼齿。上面露出来的是**牙冠**，下面的**牙根**插在颌骨里。粉红色的是牙龈。\n\n牙齿看上去像石头，但它是活的：中间有神经和血管。',
        en: 'This is a molar cut open. At the top the **crown** sticks out, below the **roots** sit in the jaw bone. The gum is pink.\n\nThe tooth looks like a stone, but it is alive: in its middle there are nerves and blood vessels.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', was: 'schmelz', reset: true },
      text: {
        de: 'Sieh dir alle vier Teile an, von außen nach innen und bis zur Wurzel.',
        zh: '从外到里，再到牙根，看看全部四个部分。',
        en: 'Look at all four parts, from outside to inside and down to the root.'
      },
      goal: s => ['schmelz', 'bein', 'mark', 'halt'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Der [[zahnschmelz]] ist hart, aber er lebt nicht. Was von ihm verloren geht, wächst nicht nach. Darunter liegt das Zahnbein, das Heißes und Kaltes spürt. Weh tut es, wenn der Schaden tief im Zahn ankommt.',
        zh: '[[zahnschmelz]]很硬，但它不是活的，损失了就不会再长出来。下面是牙本质，能感觉到冷热。损伤深入牙齿内部时，就会疼。',
        en: 'The [[zahnschmelz]] is hard, but it is not alive. What is lost of it does not grow back. Below it lies the dentine, which feels hot and cold. It hurts when the damage gets deep into the tooth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'saeure', n: 8, art: 'verteilt', hide: true, reset: true, locked: ['n', 'art'] },
      text: {
        de: 'Bakterien im Zahnbelag machen aus Zucker Säure. Sie löst den Zahnschmelz auf, sobald der pH-Wert unter 5,5 sinkt. Jemand isst an einem Tag 8 Bonbons. Was ist für die Zähne besser?',
        zh: '牙菌斑里的细菌把糖变成酸。pH 值低于 5.5 时，酸就会溶解牙釉质。有人一天吃 8 颗糖。怎样吃对牙齿更好？',
        en: 'Bacteria in the plaque turn sugar into acid. It dissolves the enamel as soon as the pH value falls below 5.5. Someone eats 8 sweets in one day. What is better for the teeth?'
      },
      options: [
        { de: 'über den Tag verteilt', zh: '分散在一天里吃', en: 'spread over the day' },
        { de: 'alle auf einmal', zh: '一次吃完', en: 'all at once' },
        { de: 'Es ist egal, denn es sind gleich viele.', zh: '都一样，因为数量相同。', en: 'It does not matter, because the number is the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'saeure', n: 8, art: 'verteilt', reset: true, locked: ['n'] },
      text: {
        de: 'Vergleiche beides bei 8 Bonbons. Achte auf die Zeit unter pH 5,5.',
        zh: '比较 8 颗糖的两种吃法。注意 pH 低于 5.5 的时间。',
        en: 'Compare both with 8 sweets. Watch the time below pH 5.5.'
      },
      goal: s => s.seen.includes('s:8:verteilt') && s.seen.includes('s:8:zusammen'),
      done: {
        de: 'Verteilt gibt es 8 Säureangriffe, zusammen 240 min oder 4 Stunden. Auf einmal gegessen ist es ein einziger Angriff von 30 min. Danach macht der Speichel die Säure wieder unschädlich.',
        zh: '分散吃有 8 次酸侵蚀，一共 240 min，也就是 4 小时。一次吃完只有一次侵蚀，30 min。之后唾液会把酸中和掉。',
        en: 'Spread out there are 8 acid attacks, together 240 min or 4 hours. Eaten at once it is a single attack of 30 min. After that saliva makes the acid harmless again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'saeure', n: 2, art: 'verteilt', hide: true, reset: true, locked: ['n', 'art'] },
      text: {
        de: 'Anna isst morgens und abends je ein Bonbon. Ben isst 8 Bonbons direkt nacheinander. Bei wem liegt der pH-Wert länger unter 5,5?',
        zh: '安娜早晚各吃一颗糖。本一口气连吃 8 颗。谁的 pH 值低于 5.5 的时间更长？',
        en: 'Anna eats one sweet in the morning and one in the evening. Ben eats 8 sweets one right after the other. In whose mouth does the pH value stay below 5.5 for longer?'
      },
      options: [
        { de: 'bei Ben, denn er isst viermal so viel', zh: '本，因为他吃了四倍的糖', en: 'in Ben’s, because he eats four times as much' },
        { de: 'bei beiden gleich lang', zh: '两人一样长', en: 'equally long for both' },
        { de: 'bei Anna', zh: '安娜', en: 'in Anna’s' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'saeure', n: 1, art: 'verteilt', reset: true },
      text: {
        de: 'Stelle zuerst Anna ein (2 Bonbons, verteilt), dann Ben (8 Bonbons, alle auf einmal).',
        zh: '先设置安娜（2 颗，分散），再设置本（8 颗，一次吃完）。',
        en: 'First set Anna (2 sweets, spread), then Ben (8 sweets, all at once).'
      },
      goal: s => s.seen.includes('s:2:verteilt') && s.seen.includes('s:8:zusammen'),
      done: {
        de: 'Anna: 2 · 30 min = 60 min. Ben: 30 min. Für die Zähne zählt vor allem, **wie oft** Zucker kommt. Gesund ist Bens Portion trotzdem nicht.',
        zh: '安娜：2 · 30 min = 60 min。本：30 min。对牙齿来说，最要紧的是吃糖的**次数**。不过本吃那么多糖也不健康。',
        en: 'Anna: 2 · 30 min = 60 min. Ben: 30 min. What counts most for the teeth is **how often** sugar comes. Ben’s portion is still not healthy.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Woraus entsteht die Säure, die den Zahn angreift?', zh: '侵蚀牙齿的酸是从哪里来的？', en: 'What does the acid that attacks the tooth come from?' },
          options: [
            { de: 'Zucker enthält selbst starke Säure.', zh: '糖本身含有强酸。', en: 'Sugar itself contains a strong acid.' },
            { de: 'Bakterien im Zahnbelag bilden sie aus Zucker.', zh: '牙菌斑里的细菌用糖制造的。', en: 'Bacteria in the plaque form it from sugar.' },
            { de: 'Der Speichel ist sauer.', zh: '唾液是酸的。', en: 'Saliva is acidic.' }
          ],
          answer: 1,
          explain: { de: 'Speichel hilft sogar: Er spült und macht Säure unschädlich.', zh: '唾液反而有帮助：它能冲洗并中和酸。', en: 'Saliva even helps: it rinses and makes acid harmless.' }
        },
        {
          q: { de: 'Warum tut ein kleines Loch im Zahnschmelz oft noch nicht weh?', zh: '牙釉质上的小洞为什么往往还不疼？', en: 'Why does a small hole in the enamel often not hurt yet?' },
          options: [
            { de: 'Der Schmelz enthält keine Nerven.', zh: '牙釉质里没有神经。', en: 'The enamel contains no nerves.' },
            { de: 'Der Schmelz wächst schnell wieder zu.', zh: '牙釉质很快就会长好。', en: 'The enamel quickly grows closed again.' },
            { de: 'Bakterien betäuben den Zahn.', zh: '细菌把牙麻醉了。', en: 'Bacteria numb the tooth.' }
          ],
          answer: 0,
          explain: {
            de: 'Deshalb findet die Zahnärztin Löcher oft, bevor du sie spürst.',
            zh: '所以牙医常常在你感觉到之前就发现了蛀牙。',
            en: 'That is why the dentist often finds holes before you feel them.'
          }
        },
        {
          q: {
            de: 'Du hast Durst zwischen den Mahlzeiten. Was ist für die Zähne am besten?',
            zh: '两餐之间你口渴了。喝什么对牙齿最好？',
            en: 'You are thirsty between meals. What is best for your teeth?'
          },
          options: [
            { de: 'Apfelsaft, in vielen kleinen Schlucken', zh: '苹果汁，一小口一小口地喝', en: 'apple juice in many small sips' },
            { de: 'gesüßter Eistee', zh: '加糖的冰茶', en: 'sweetened iced tea' },
            { de: 'Wasser', zh: '水', en: 'water' }
          ],
          answer: 2,
          explain: {
            de: 'Auch Saft enthält viel Zucker. Jeder Schluck verlängert den Säureangriff.',
            zh: '果汁也含很多糖。每喝一口，酸侵蚀的时间就更长。',
            en: 'Juice contains a lot of sugar too. Each sip prolongs the acid attack.'
          }
        }
      ]
    }
  ]
});
