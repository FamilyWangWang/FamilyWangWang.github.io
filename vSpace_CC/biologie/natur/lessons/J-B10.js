/* J-B10 · Pilze: Das Wichtigste ist unter der Erde / 蘑菇：最重要的部分在地下 / Mushrooms: the main part is underground */
Lab.lesson({
  id: 'J-B10',
  requires: [{ src: 'sims/pilz3d.js', module: true }],
  sim: () => Sims.pilz3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'boden', tag: 8, runde: 0, reset: true, locked: ['tag', 'pfl'] },
      text: {
        de: 'Pilze sind **weder Pflanzen noch Tiere**, sondern ein eigenes Reich. Was wir „Pilz“ nennen, ist nur der **Fruchtkörper** mit Stiel und Hut.\n\nDer eigentliche Pilz lebt im Boden: ein Geflecht aus feinen weißen Fäden, das **Myzel**. In einer Handvoll Waldboden können viele Hundert Meter davon stecken.',
        zh: '真菌**既不是植物，也不是动物**，而是自成一界。我们叫作“蘑菇”的，只是带柄和盖的**子实体**。\n\n真正的真菌住在土里：由细细的白丝织成的网，叫**菌丝体**。一把林地的土里，菌丝可能有好几百米长。',
        en: 'Fungi are **neither plants nor animals** but a kingdom of their own. What we call a "mushroom" is only the **fruiting body** with stem and cap.\n\nThe actual fungus lives in the ground: a web of fine white threads, the **mycelium**. A handful of forest soil can contain many hundreds of metres of it.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'boden', tag: 0, runde: 0, reset: true, locked: ['pfl'] },
      text: {
        de: 'Es hat gerade geregnet (Tag 0). Wann sind die ersten Knöpfe zu sehen, und an welchem Tag sind die Hüte zum **ersten Mal ganz offen**?',
        zh: '刚下过雨（第 0 天）。什么时候能看到第一批小蘑菇头？菌盖在哪一天**第一次完全张开**？',
        en: 'It has just rained (day 0). When can the first buttons be seen, and on which day are the caps **fully open for the first time**?'
      },
      goal: s => s.seen.includes('b:0:3') && s.seen.includes('b:0:7'),
      done: {
        de: 'Am 3. Tag kommen die Knöpfe, am **7. Tag** sind die Hüte offen. So schnell geht es, weil das Myzel die Pilze im Boden vorbereitet hat: Es pumpt sie fast nur noch mit Wasser auf. An der Unterseite fallen aus den **Lamellen** Milliarden **Sporen**.',
        zh: '第 3 天冒出小头，**第 7 天**菌盖张开。之所以这么快，是因为菌丝体早在土里把蘑菇准备好了，几乎只需往里充水。菌盖下面的**菌褶**会落下几十亿个**孢子**。',
        en: 'On day 3 the buttons come, on **day 7** the caps are open. It goes so fast because the mycelium has prepared the mushrooms in the ground: it almost only pumps them up with water. On the underside billions of **spores** fall out of the **gills**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'boden', tag: 0, runde: 1, hide: true, locked: ['tag', 'pfl'] },
      text: {
        de: 'Jemand pflückt **alle** Pilze auf der Wiese. Was ist mit dem Pilz im Boden?',
        zh: '有人把草地上的蘑菇**全**摘走了。土里的真菌会怎样？',
        en: 'Somebody picks **all** the mushrooms in the meadow. What about the fungus in the ground?'
      },
      options: [
        { de: 'Er stirbt, denn ihm fehlt der Hut.', zh: '它会死，因为没有了菌盖。', en: 'It dies because it lacks its cap.' },
        { de: 'Er lebt weiter, bildet aber nie wieder Pilze.', zh: '它还活着，但再也不会长蘑菇。', en: 'It lives on but never forms mushrooms again.' },
        { de: 'Er lebt weiter und bildet später neue Pilze.', zh: '它还活着，以后还会长出新蘑菇。', en: 'It lives on and forms new mushrooms later.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'boden', tag: 8, runde: 0, reset: true },
      text: {
        de: '**Pflücke** alle Pilze. Warte dann, bis neue Hüte offen sind.',
        zh: '把蘑菇全**摘掉**。然后等到新的菌盖张开。',
        en: '**Pick** all the mushrooms. Then wait until new caps are open.'
      },
      goal: s => s.seen.includes('b:1:7'),
      done: {
        de: 'Eine Woche später stehen neue Pilze da. Pflücken schadet dem Myzel so wenig wie Äpfelpflücken dem Baum. Zertrampelter, festgetretener Boden schadet ihm dagegen sehr.',
        zh: '一周后又长出了新蘑菇。采蘑菇对菌丝体的伤害，就像摘苹果对苹果树一样小。把土踩实了，对它的伤害反而很大。',
        en: 'A week later new mushrooms stand there. Picking harms the mycelium as little as picking apples harms the tree. Soil that is trampled hard, however, harms it a lot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kiste', hide: true, locked: ['futter', 'nass', 'licht'] },
      text: {
        de: 'In beide Kisten kommt Champignon-Myzel. **A**: feuchter Sand im hellen Licht. **B**: feuchtes, verrottendes Stroh im Dunkeln. Wo wachsen Pilze?',
        zh: '两个箱子都放入蘑菇菌丝。**A**：明亮处的湿沙子。**B**：黑暗中潮湿腐烂的稻草。哪里会长蘑菇？',
        en: 'Mushroom mycelium is put into both boxes. **A**: moist sand in bright light. **B**: moist, rotting straw in the dark. Where do mushrooms grow?'
      },
      options: [{ de: 'nur in A', zh: '只在 A', en: 'only in A' }, { de: 'nur in B', zh: '只在 B', en: 'only in B' }, { de: 'in beiden', zh: '两个都长', en: 'in both' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kiste', futter: 'sand', nass: true, licht: true, reset: true },
      text: {
        de: 'Züchte Champignons **ohne Licht**. Zeige dann, dass es auch mit gutem Futter nicht klappt, wenn es **trocken** ist.',
        zh: '在**没有光**的条件下种出蘑菇。然后证明：食物再好，**干燥**时也不行。',
        en: 'Grow mushrooms **without light**. Then show that even with good food it does not work if it is **dry**.'
      },
      goal: s => s.seen.includes('k:stroh:1:0') && (s.seen.includes('k:stroh:0:0') || s.seen.includes('k:stroh:0:1')),
      done: {
        de: 'Champignons brauchen **Futter und Feuchtigkeit**, aber kein Licht. Pflanzen stellen mit Licht selbst Zucker her. Ein Pilz kann das nicht. Er gibt Verdauungssäfte nach außen ab und saugt die gelösten Stoffe auf.',
        zh: '蘑菇需要**食物和水分**，但不需要光。植物靠光自己制造糖，真菌做不到。它把消化液分泌到体外，再把溶解的物质吸进去。',
        en: 'Mushrooms need **food and moisture** but no light. Plants make sugar themselves with light. A fungus cannot do this. It gives off digestive juices to the outside and soaks up the dissolved substances.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'partner' },
      text: {
        de: 'Viele Waldpilze zerlegen kein totes Holz, sondern **tauschen**: Ihre Fäden umhüllen die feinen Wurzeln der Bäume. Der Baum gibt Zucker, der Pilz liefert Wasser und Mineralstoffe. Diese Partnerschaft heißt **Mykorrhiza**.\n\nSteinpilz und Pfifferling leben so. Deshalb kann man sie, anders als Champignons, kaum züchten.',
        zh: '许多森林真菌并不分解枯木，而是做**交换**：菌丝包住树木的细根。树给糖，真菌提供水和矿物质。这种伙伴关系叫**菌根**。\n\n牛肝菌和鸡油菌就是这样生活的。所以它们不像普通蘑菇，几乎没法人工种植。',
        en: 'Many forest fungi do not break down dead wood but **trade**: their threads wrap round the fine roots of the trees. The tree gives sugar, the fungus supplies water and minerals. This partnership is called **mycorrhiza**.\n\nPorcini and chanterelles live like this. That is why, unlike button mushrooms, they can hardly be farmed.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Teil des Pilzes lebt das ganze Jahr über?', zh: '真菌的哪个部分全年都活着？', en: 'Which part of the fungus lives all year round?' },
          options: [
            { de: 'das Myzel im Boden', zh: '土里的菌丝体', en: 'the mycelium in the ground' },
            { de: 'der Hut', zh: '菌盖', en: 'the cap' },
            { de: 'der Stiel', zh: '菌柄', en: 'the stem' }
          ],
          answer: 0,
          explain: { de: 'Der Fruchtkörper hält nur einige Tage.', zh: '子实体只能存在几天。', en: 'The fruiting body lasts only a few days.' }
        },
        {
          q: {
            de: 'Warum kann man Champignons im Keller züchten, Tomaten aber nicht?',
            zh: '蘑菇能在地下室里种，番茄却不行，为什么？',
            en: 'Why can you grow mushrooms in a cellar but not tomatoes?'
          },
          options: [
            { de: 'Weil Tomaten mehr Wasser brauchen.', zh: '因为番茄需要更多水。', en: 'Because tomatoes need more water.' },
            { de: 'Weil Champignons kleiner sind.', zh: '因为蘑菇更小。', en: 'Because mushrooms are smaller.' },
            { de: 'Weil Champignons ihre Nahrung nicht mit Licht herstellen.', zh: '因为蘑菇不靠光制造养分。', en: 'Because mushrooms do not make their food with light.' }
          ],
          answer: 2,
          explain: { de: 'Tomaten brauchen Licht für die Fotosynthese.', zh: '番茄要靠光进行光合作用。', en: 'Tomatoes need light for photosynthesis.' }
        },
        {
          q: { de: 'Wozu dient der Hut mit seinen Lamellen?', zh: '菌盖和菌褶有什么用？', en: 'What is the cap with its gills for?' },
          options: [
            { de: 'Er fängt Sonnenlicht ein.', zh: '捕捉阳光。', en: 'It catches sunlight.' },
            { de: 'Er verbreitet die Sporen.', zh: '散播孢子。', en: 'It spreads the spores.' },
            { de: 'Er saugt Regen auf.', zh: '吸收雨水。', en: 'It soaks up rain.' }
          ],
          answer: 1,
          explain: { de: 'Aus Sporen entsteht an neuen Orten ein neues Myzel.', zh: '孢子在新的地方长成新的菌丝体。', en: 'From spores a new mycelium arises in new places.' }
        }
      ]
    }
  ]
});
