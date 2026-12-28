/* D-B04 · Tropfsteinhöhlen / 溶洞 / Dripstone caves */
Lab.lesson({
  id: 'D-B04',
  requires: [{ src: 'sims/hoehle3d.js', module: true }],
  sim: () => Sims.hoehle3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'werden', gestein: 'kalk', zeit: 0, hide: true, reset: true, locked: ['zeit', 'gestein'] },
      text: {
        de: 'Regen fällt auf einen Hügel. Im Boden nimmt das Wasser [[co2]] auf, das Wurzeln und kleine Lebewesen abgeben. Es wird dadurch ganz schwach sauer, viel schwächer als Sprudel.\n\nDas klingt harmlos. Aber dieses Wasser hat Zeit, sehr viel Zeit. Der Hügel im Modell besteht aus [[kalkstein]] mit feinen Rissen. Rechts fließt ein Fluss.',
        zh: '雨落在一座小山上。水在土壤里吸收根和小生物放出的[[co2]]，变得略带酸性，比汽水弱得多。\n\n听起来没什么。但是这种水有时间，非常多的时间。模型里的小山由[[kalkstein]]构成，里面有细小的裂缝。右边有一条河。',
        en: 'Rain falls on a hill. In the soil the water takes up [[co2]] given off by roots and tiny living things. This makes it very slightly acidic, much weaker than sparkling water.\n\nThat sounds harmless. But this water has time, a great deal of time. The hill in the model is made of [[kalkstein]] with fine cracks. On the right there is a river.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'werden', gestein: 'kalk', zeit: 0, hide: true, locked: ['zeit', 'gestein'] },
      text: {
        de: 'Zwei gleiche Hügel, einer aus Kalkstein und einer aus Granit. Es regnet eine Million Jahre lang. Wo entstehen große Höhlen?',
        zh: '两座一样的小山，一座是石灰岩，一座是花岗岩。下一百万年的雨，哪里会形成大洞穴？',
        en: 'Two identical hills, one of limestone and one of granite. It rains for a million years. Where do large caves form?'
      },
      options: [
        { de: 'nur im Granit', zh: '只在花岗岩里', en: 'only in the granite' },
        { de: 'in beiden gleich', zh: '两者一样', en: 'in both alike' },
        { de: 'nur im Kalkstein', zh: '只在石灰岩里', en: 'only in the limestone' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'werden', gestein: 'kalk', zeit: 0, reset: true },
      text: {
        de: 'Lass in **beiden** Hügeln 1 Million Jahre vergehen. Beobachte im Kalkstein auch die Zwischenstufen.',
        zh: '让**两座**小山都经过 100 万年。也看一看石灰岩中间的几个阶段。',
        en: 'Let 1 million years pass in **both** hills. In the limestone, watch the stages in between as well.'
      },
      goal: s => s.seen.includes('w:kalk:1000') && s.seen.includes('w:granit:1000'),
      done: {
        de: 'Kalkstein löst sich in schwach saurem Wasser langsam auf, Granit praktisch nicht. Die Risse werden zu Spalten, die Spalten zu Gängen. Gräbt sich der Fluss tiefer, läuft das Wasser ab, und die Höhle fällt trocken. Stürzt die Decke ein, entsteht an der Oberfläche ein Trichter: eine **[[doline]]**.',
        zh: '石灰岩会在弱酸性的水里慢慢溶解，花岗岩几乎不会。裂缝变成缝隙，缝隙变成通道。河流越切越深，水就流走，洞穴变干。洞顶塌下来，地面上就出现一个漏斗形的坑，叫**[[doline]]**。',
        en: 'Limestone slowly dissolves in slightly acidic water, granite practically does not. The cracks become gaps and the gaps become passages. When the river cuts deeper, the water drains away and the cave falls dry. If the roof falls in, a funnel appears at the surface: a **[[doline]]**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'werden', gestein: 'kalk', zeit: 800, locked: ['zeit', 'gestein'] },
      text: {
        de: 'Eine Landschaft aus löslichem Gestein heißt **[[karst]]**. An der Oberfläche ist sie oft überraschend trocken: Bäche verschwinden plötzlich in Löchern und kommen Kilometer weiter als starke Quelle wieder heraus. Der Blautopf auf der Schwäbischen Alb ist so eine Quelle.\n\nDas Wasser fließt hier durch Röhren statt durch Sand. Es wird kaum gefiltert. Was oben auf den Acker kommt, ist oft schon nach Tagen im Trinkwasser.',
        zh: '由可溶岩石构成的地貌叫**[[karst]]**。它的地面往往出奇地干：小溪突然消失在洞里，几公里外又成为一股大泉水涌出来。施瓦本山的“蓝锅泉”就是这样的泉。\n\n这里的水在管道里流，而不是在沙里渗，几乎没有过滤。上面田里撒的东西，常常几天后就进了饮用水。',
        en: 'A landscape of soluble rock is called **[[karst]]**. Its surface is often surprisingly dry: streams suddenly vanish into holes and come out again kilometres away as a strong spring. The Blautopf in the Swabian Jura is such a spring.\n\nHere the water flows through pipes instead of sand. It is hardly filtered. What is put on the field above is often in the drinking water within days.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tropf', jahre: 0, hide: true, locked: ['jahre'] },
      text: {
        de: 'Jetzt stehst du in der trockenen Höhle. Von der Decke tropft es. Ein Tropfstein wächst hier etwa 0,1 mm im Jahr. Wie alt ist ein Zapfen von **1 m** Länge?',
        zh: '现在你站在干燥的洞穴里，洞顶在滴水。这里的钟乳石每年约长 0.1 mm。一根 **1 m** 长的有多老？',
        en: 'Now you are standing in the dry cave. Water drips from the ceiling. A dripstone here grows about 0.1 mm a year. How old is a stone icicle **1 m** long?'
      },
      options: [
        { de: 'etwa 10 000 Jahre', zh: '约 1 万年', en: 'about 10,000 years' },
        { de: 'etwa 1000 Jahre', zh: '约 1000 年', en: 'about 1000 years' },
        { de: 'etwa 100 Jahre', zh: '约 100 年', en: 'about 100 years' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tropf', jahre: 0, reset: true },
      text: {
        de: 'Lass es tropfen, bis oben und unten zu einer **Säule** zusammenwachsen.',
        zh: '让水一直滴，直到上下连成一根**石柱**。',
        en: 'Let it drip until top and bottom grow together into a **column**.'
      },
      goal: s => s.seen.includes('saeule'),
      done: {
        de: 'Das dauert 12 500 Jahre, länger als die Zeit seit der letzten Eiszeit. Von der Decke hängt der **[[stalaktit|Stalaktit]]**, vom Boden wächst der **[[stalagmit|Stalagmit]]**. Merkhilfe: Stala**kt**iten hängen an der De**ck**e, Stalag**m**iten müssen sich **m**ühen, nach oben zu kommen.',
        zh: '要 12 500 年，比末次冰期结束到现在还长。从洞顶垂下来的是**[[stalaktit]]**，从地面长上去的是**[[stalagmit]]**。记法：钟乳石像钟一样挂着，石笋像竹笋一样往上长。',
        en: 'This takes 12,500 years, longer than the time since the last ice age. From the ceiling hangs the **[[stalaktit]]**, from the floor grows the **[[stalagmit]]**. A memory aid: stala**c**tites hang from the **c**eiling, stala**g**mites grow from the **g**round.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tropf', jahre: 9000, locked: ['jahre'] },
      text: {
        de: 'Warum setzt dasselbe Wasser hier Kalk ab, das ihn oben aufgelöst hat? In der Höhlenluft ist viel weniger [[co2]] als im Boden. Der Tropfen gibt sein Kohlenstoffdioxid an die Luft ab, so wie Sprudel in einem offenen Glas. Ohne das Gas kann das Wasser den Kalk nicht mehr festhalten. Eine hauchdünne Kruste bleibt zurück.\n\nDas Tempo ist sehr verschieden: mal 0,01 mm, mal mehr als 1 mm im Jahr. Fasse Tropfsteine nie an: Fett von der Haut stoppt das Wachstum.',
        zh: '为什么同样的水，在上面溶解石灰，在这里却把石灰留下来？洞穴空气里的[[co2]]比土壤里少得多。水滴把二氧化碳放到空气中，就像敞口杯子里的汽水。没有了这种气体，水就留不住石灰，于是留下一层极薄的硬壳。\n\n生长速度差别很大：有的每年 0.01 mm，有的超过 1 mm。千万别摸钟乳石：皮肤上的油脂会让它停止生长。',
        en: 'Why does the same water that dissolved the lime above leave it behind here? Cave air contains much less [[co2]] than the soil. The drop gives its carbon dioxide off to the air, just like sparkling water in an open glass. Without the gas the water can no longer hold the lime. A wafer-thin crust remains.\n\nThe speed varies a lot: sometimes 0.01 mm, sometimes more than 1 mm a year. Never touch dripstones: grease from your skin stops their growth.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Bach verschwindet mitten auf einer Hochfläche im Boden. Woraus besteht der Untergrund wahrscheinlich?',
            zh: '一条小溪在高原中间突然消失在地里。地下很可能是什么？',
            en: 'A stream disappears into the ground in the middle of a plateau. What is the ground probably made of?'
          },
          options: [{ de: 'Granit', zh: '花岗岩', en: 'granite' }, { de: 'Kalkstein', zh: '石灰岩', en: 'limestone' }, { de: 'dichter Ton', zh: '致密的黏土', en: 'dense clay' }],
          answer: 1,
          explain: { de: 'Nur in löslichem Gestein gibt es solche Schlucklöcher.', zh: '只有可溶的岩石里才有这样的落水洞。', en: 'Only soluble rock has such swallow holes.' }
        },
        {
          q: {
            de: 'Warum entstehen Tropfsteine erst, wenn die Höhle trockengefallen ist?',
            zh: '为什么洞穴变干以后才会形成钟乳石？',
            en: 'Why do dripstones form only after the cave has fallen dry?'
          },
          options: [
            { de: 'Nur dann kann Wasser an der Luft tropfen und Gas abgeben.', zh: '只有这时水才能在空气中滴落并放出气体。', en: 'Only then can water drip in the air and give off gas.' },
            { de: 'Vorher ist das Gestein zu weich.', zh: '之前岩石太软。', en: 'Before that the rock is too soft.' },
            { de: 'Vorher ist es in der Höhle zu dunkel.', zh: '之前洞里太暗。', en: 'Before that it is too dark in the cave.' }
          ],
          answer: 0,
          explain: {
            de: 'In einem Gang voller Wasser gibt es keine Tropfen und keine Luft, die das Gas aufnimmt.',
            zh: '充满水的通道里没有水滴，也没有空气来吸收气体。',
            en: 'In a passage full of water there are no drops and no air to take up the gas.'
          }
        },
        {
          q: {
            de: 'Oben und unten wächst je 0,1 mm im Jahr. Wie viel schließt sich eine Lücke in 1000 Jahren?',
            zh: '上下各自每年长 0.1 mm。1000 年里间隙缩小多少？',
            en: 'Top and bottom each grow 0.1 mm a year. By how much does a gap close in 1000 years?'
          },
          options: [{ de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '2 cm', zh: '2 cm', en: '2 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }],
          answer: 2,
          explain: {
            de: 'Zusammen 0,2 mm im Jahr: 1000 · 0,2 mm = 200 mm = 20 cm.',
            zh: '合起来每年 0.2 mm：1000 · 0.2 mm = 200 mm = 20 cm。',
            en: 'Together 0.2 mm a year: 1000 · 0.2 mm = 200 mm = 20 cm.'
          }
        }
      ]
    }
  ]
});
