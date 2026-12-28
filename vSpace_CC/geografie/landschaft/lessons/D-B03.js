/* D-B03 · Fluss oder Gletscher / 河流还是冰川 / River or glacier */
Lab.lesson({
  id: 'D-B03',
  requires: [{ src: 'sims/tal3d.js', module: true }],
  sim: () => Sims.tal3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fluss', fluss: 0, reset: true, locked: ['fluss'] },
      text: {
        de: 'Ein Fluss fließt über ein hohes, flaches Land. Er trägt Sand und Kies mit sich. Damit schleift er sein Bett ab wie mit Schmirgelpapier. Dieses Abtragen heißt [[erosion]].\n\nIn unserem Modell schneidet er sich 1 mm pro Jahr ein. Das klingt nach nichts. Aber die Erde hat viel Zeit.',
        zh: '一条河流过又高又平的土地。它带着沙和砾石，像砂纸一样磨着河床。这种磨蚀和搬运叫[[erosion]]。\n\n在我们的模型中，它每年切深 1 mm。听起来微不足道，但地球有的是时间。',
        en: 'A river flows across high, flat land. It carries sand and gravel along. With these it grinds down its bed as if with sandpaper. This wearing away is called [[erosion]].\n\nIn our model it cuts down by 1 mm per year. That sounds like nothing. But the Earth has plenty of time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fluss', fluss: 0, hide: true, locked: ['fluss'] },
      text: {
        de: 'Der Fluss schneidet sich jedes Jahr 1 mm tiefer ein. Wie tief ist das Tal nach 500 000 Jahren?',
        zh: '这条河每年切深 1 mm。500 000 年后山谷有多深？',
        en: 'The river cuts 1 mm deeper every year. How deep is the valley after 500,000 years?'
      },
      options: [{ de: '5 m', zh: '5 m', en: '5 m' }, { de: '500 m', zh: '500 m', en: '500 m' }, { de: '50 m', zh: '50 m', en: '50 m' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fluss', fluss: 0, reset: true, locked: [] },
      text: {
        de: 'Lass den Fluss 500 000 Jahre arbeiten. Achte auf die Form des Querschnitts.',
        zh: '让河流工作 500 000 年。注意横剖面的形状。',
        en: 'Let the river work for 500,000 years. Watch the shape of the cross-section.'
      },
      goal: s => s.seen.includes('f:500'),
      done: {
        de: '500 m tief, und der Querschnitt sieht aus wie ein **V**. Der Fluss gräbt nur unten in der Mitte. Die Seiten werden zu steil und rutschen nach, der Fluss trägt den Schutt fort. So ein Tal heißt [[kerbtal]].',
        zh: '深 500 m，横剖面像字母 **V**。河流只在底部中间向下挖。两边变得太陡就会滑塌，碎石被河水带走。这样的山谷叫[[kerbtal]]。',
        en: '500 m deep, and the cross-section looks like a **V**. The river digs only at the bottom in the middle. The sides become too steep and slide down, and the river carries the debris away. Such a valley is called a [[kerbtal]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eis', eis: 0, weg: false, hide: true, locked: ['eis', 'weg'] },
      text: {
        de: 'Eine Eiszeit beginnt. Ein mächtiger Gletscher füllt das Tal fast bis oben und schiebt sich 100 000 Jahre lang hindurch. Welche Form hat das Tal danach?',
        zh: '冰期开始了。一条巨大的冰川几乎填满山谷，在里面推进了 100 000 年。之后山谷是什么形状？',
        en: 'An ice age begins. A mighty glacier fills the valley almost to the top and pushes through it for 100,000 years. What shape does the valley have afterwards?'
      },
      options: [
        { de: 'ein U: breiter Boden, steile Wände', zh: 'U 形：谷底宽，两壁陡', en: 'a U: wide floor, steep walls' },
        { de: 'ein noch spitzeres V', zh: '更尖的 V 形', en: 'an even more pointed V' },
        { de: 'gar kein Tal, das Eis füllt es mit Sand auf', zh: '没有山谷了，冰用沙把它填平', en: 'no valley at all, the ice fills it with sand' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'eis', eis: 0, weg: false, reset: true, locked: [] },
      text: {
        de: 'Lass den Gletscher 100 000 Jahre arbeiten. Schmilz dann das Eis und sieh dir das Tal an.',
        zh: '让冰川工作 100 000 年，然后把冰融化，看看山谷。',
        en: 'Let the glacier work for 100,000 years. Then melt the ice and look at the valley.'
      },
      goal: s => s.seen.includes('w'),
      done: {
        de: 'Das Tal ist nur 100 m tiefer geworden, aber sein Boden ist jetzt etwa 700 m breit statt 60 m. Das Eis schleift nicht nur unten, sondern auch an den Seiten. Aus dem V wurde ein U, ein [[trogtal]].',
        zh: '山谷只深了 100 m，谷底却从约 60 m 变成约 700 m 宽。冰不仅磨底部，也磨两边。V 变成了 U，也就是[[trogtal]]。',
        en: 'The valley has become only 100 m deeper, but its floor is now about 700 m wide instead of 60 m. The ice grinds not only at the bottom but at the sides too. The V became a U, a [[trogtal]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eis', eis: 100, weg: true, reset: true, locked: ['eis', 'weg'] },
      text: {
        de: 'In Hamburg liegt am Elbufer ein Granitblock von 217 Tonnen. Dieser Granit kommt nur in Schweden vor. Wie kam der Block vor Hunderttausenden von Jahren dorthin?',
        zh: '在汉堡的易北河边，有一块重 217 吨的花岗岩。这种花岗岩只产于瑞典。几十万年前，它是怎样到那里的？',
        en: 'In Hamburg a granite block of 217 tonnes lies on the bank of the Elbe. This granite is found only in Sweden. How did the block get there hundreds of thousands of years ago?'
      },
      options: [
        { de: 'Die Elbe hat ihn angeschwemmt.', zh: '易北河把它冲来的。', en: 'The Elbe washed it there.' },
        { de: 'Der Wind hat ihn herübergerollt.', zh: '风把它滚过来的。', en: 'The wind rolled it over.' },
        { de: 'Ein Gletscher hat ihn mitgenommen.', zh: '冰川把它带来的。', en: 'A glacier carried it along.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'eis', eis: 100, weg: true, locked: ['eis', 'weg'] },
      text: {
        de: 'Eis trägt Steine jeder Größe, auf seinem Rücken, in seinem Inneren und am Grund. Schmilzt es, bleiben sie einfach liegen, wie der Granitblock hier im Modell. So ein Block heißt [[findling]].\n\nDer Stein in Hamburg hat sogar einen Namen: „Alter Schwede“. Kein Fluss im flachen Norddeutschland könnte 217 Tonnen bewegen. In den Eiszeiten reichte das Eis aber von Skandinavien bis hierher.',
        zh: '冰能搬运各种大小的石头：在表面、在内部，也在底部。冰一融化，它们就留在原地，就像模型里的这块花岗岩。这样的石块叫[[findling]]。\n\n汉堡的这块石头还有名字：“老瑞典人”。在平坦的德国北部，没有哪条河能搬动 217 吨。但在冰期，冰从斯堪的纳维亚一直延伸到这里。',
        en: 'Ice carries stones of every size, on its back, inside it and at its base. When it melts, they simply stay where they are, like the granite block here in the model. Such a block is called an [[findling]].\n\nThe stone in Hamburg even has a name: "Alter Schwede", the Old Swede. No river in flat northern Germany could move 217 tonnes. But in the ice ages the ice reached from Scandinavia as far as here.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum ist ein Flusstal unten schmal, ein Gletschertal unten breit?',
            zh: '河谷底部窄，冰川谷底部宽，为什么？',
            en: 'Why is a river valley narrow at the bottom and a glacier valley wide?'
          },
          options: [
            { de: 'Der Fluss ist älter als der Gletscher.', zh: '河流比冰川更老。', en: 'The river is older than the glacier.' },
            { de: 'Das Eis füllt das Tal und schleift auf ganzer Breite.', zh: '冰填满山谷，在整个宽度上磨蚀。', en: 'The ice fills the valley and grinds over its whole width.' },
            { de: 'Eis ist wärmer als Wasser.', zh: '冰比水热。', en: 'Ice is warmer than water.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Fluss berührt nur einen schmalen Streifen, das Eis den ganzen Talboden und die Wände.',
            zh: '河水只接触窄窄的一条，冰接触整个谷底和谷壁。',
            en: 'The river touches only a narrow strip, the ice the whole valley floor and the walls.'
          }
        },
        {
          q: {
            de: 'Du findest einen Kieselstein, der ganz rund und glatt ist. Wodurch wurde er am ehesten so?',
            zh: '你捡到一块又圆又光滑的鹅卵石。它最可能是怎样变成这样的？',
            en: 'You find a pebble that is quite round and smooth. What most likely made it so?'
          },
          options: [
            { de: 'Er ist lange in einem Fluss gerollt.', zh: '它在河里滚了很久。', en: 'It has rolled in a river for a long time.' },
            { de: 'Er ist aus einem Vulkan geflogen.', zh: '它从火山里飞出来。', en: 'It flew out of a volcano.' },
            { de: 'Er ist gewachsen.', zh: '它自己长成这样。', en: 'It grew like that.' }
          ],
          answer: 0,
          explain: {
            de: 'Beim Rollen stoßen die Steine aneinander, und die Ecken brechen ab. Steine im Eis bleiben eher kantig.',
            zh: '滚动时石头互相碰撞，棱角被磨掉。冰里的石头则多保留棱角。',
            en: 'While rolling, stones knock together and the corners break off. Stones in ice rather stay angular.'
          }
        },
        {
          q: {
            de: 'Die norwegischen Fjorde sind lange, tiefe Meeresarme mit steilen Wänden. Was sind sie?',
            zh: '挪威的峡湾是又长又深、两壁陡峭的海湾。它们是什么？',
            en: 'The Norwegian fjords are long, deep arms of the sea with steep walls. What are they?'
          },
          options: [
            { de: 'Risse durch Erdbeben', zh: '地震造成的裂缝', en: 'cracks made by earthquakes' },
            { de: 'Kanäle, von Menschen gegraben', zh: '人挖的运河', en: 'canals dug by people' },
            { de: 'Trogtäler, in die das Meer eindrang', zh: '被海水淹没的 U 形谷', en: 'U-shaped valleys flooded by the sea' }
          ],
          answer: 2,
          explain: {
            de: 'Gletscher schliffen sie bis weit unter den Meeresspiegel aus. Als das Eis schmolz, drang das Meer ein.',
            zh: '冰川把它们磨到远低于海平面。冰融化后，海水涌了进来。',
            en: 'Glaciers ground them out far below sea level. When the ice melted, the sea came in.'
          }
        }
      ]
    }
  ]
});
