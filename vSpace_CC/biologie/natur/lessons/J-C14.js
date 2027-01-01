/* J-C14 · Vom Acker zum Wald: Wer wächst nach wem? / 从农田到森林：谁在谁之后生长？ / From field to forest: who grows after whom? */
Lab.lesson({
  id: 'J-C14',
  requires: [{ src: 'sims/brache3d.js', module: true }],
  sim: () => Sims.brache3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'jahre', j: 0, locked: ['j'] },
      text: {
        de: 'Ein Bauer in Mitteleuropa pflügt sein Feld ein letztes Mal. Danach lässt er es **einfach liegen**. Niemand sät, niemand gießt, niemand mäht.\n\nWas steht hier in 5, in 20, in 200 Jahren? Die Zahlen in dieser Lektion sind gerundete Modellwerte.',
        zh: '中欧的一位农民最后一次犁地，此后就让它**空着**。没有人播种、浇水、割草。\n\n5 年、20 年、200 年后这里会有什么？本课的数字是取整的模型值。',
        en: 'A farmer in central Europe ploughs the field one last time. After that it is **simply left alone**. Nobody sows, nobody waters, nobody mows.\n\nWhat will be here in 5, in 20, in 200 years? The numbers in this lesson are rounded model values.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahre', j: 5, hide: true, locked: ['j'] },
      text: {
        de: 'Was wächst nach rund **200 Jahren** am ehesten auf diesem Feld, wenn nichts dazwischenkommt?',
        zh: '如果没有意外，大约 **200 年**后这块地上最可能长着什么？',
        en: 'What most likely grows on this field after about **200 years** if nothing interferes?'
      },
      options: [
        { de: 'eine bunte Blumenwiese', zh: '五彩的花草地', en: 'a colourful flower meadow' },
        { de: 'dieselben Kräuter wie im ersten Jahr', zh: '和第一年一样的草本', en: 'the same herbs as in the first year' },
        { de: 'ein Wald, meist aus Buchen', zh: '森林，多半是山毛榉', en: 'a forest, mostly of beeches' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'jahre', j: 0, reset: true },
      text: {
        de: 'Lauf durch **alle sechs** Zeitpunkte. Achte auf die Höhe und auf das Licht am Boden.',
        zh: '走过**全部六个**时间点，注意植物高度和地面的光照。',
        en: 'Go through **all six** points in time. Watch the height and the light at the ground.'
      },
      goal: s => [0, 1, 2, 3, 4, 5].every(i => s.seen.includes('j:' + i)),
      done: {
        de: 'Zuerst kommen Kräuter, deren Samen schon im Boden lagen oder mit dem Wind flogen. Dann Stauden, dann **Birken**: Auch ihre Samen sind winzig und fliegen weit. Unter ihnen wachsen langsam Buchen hoch und überragen sie schließlich.\n\nDiese Abfolge heißt **Sukzession**. Die ersten Arten nennt man **Pioniere**.',
        zh: '最先来的是草本，它们的种子早就在土里，或者随风飘来。接着是多年生草本，然后是**桦树**：它们的种子也很小，飞得很远。山毛榉在它们下面慢慢长高，最后超过它们。\n\n这种先后更替叫**演替**，最早的物种叫**先锋物种**。',
        en: 'First come herbs whose seeds were already in the ground or flew in with the wind. Then tall herbs, then **birches**: their seeds too are tiny and fly far. Below them beeches slowly grow up and finally overtop them.\n\nThis sequence is called **succession**. The first species are called **pioneers**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'licht', l: 'birke', hide: true, locked: ['l'] },
      text: {
        de: 'Im Birkenwald fallen jedes Jahr Millionen Birkensamen auf den Boden. Trotzdem wachsen dort kaum junge **Birken** nach. Warum?',
        zh: '桦树林里每年有几百万粒桦树种子落到地上，却几乎没有**小桦树**长起来。为什么？',
        en: 'In the birch wood millions of birch seeds fall to the ground every year. Still, hardly any young **birches** grow up there. Why?'
      },
      options: [
        { de: 'Die Samen sind alle taub.', zh: '种子全是空的。', en: 'The seeds are all empty.' },
        { de: 'Für Birkenkeimlinge ist es dort zu dunkel.', zh: '那里对桦树幼苗来说太暗了。', en: 'It is too dark there for birch seedlings.' },
        { de: 'Alte Birken fressen die jungen.', zh: '老桦树吃掉小桦树。', en: 'Old birches eat the young ones.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'licht', l: 'wiese', reset: true },
      text: {
        de: 'Setze je 20 Keimlinge beider Arten an **alle drei** Stellen.',
        zh: '在**全部三处**各种下 20 株两种幼苗。',
        en: 'Put 20 seedlings of each species in **all three** places.'
      },
      goal: s => ['l:wiese', 'l:birke', 'l:buche'].every(x => s.seen.includes(x)),
      done: {
        de: 'Auf offener Fläche gewinnt die Birke: Sie wächst schnell und verträgt Sonne und Frost. Unter Birken kommt nur ein Viertel des Lichts an. Das reicht der **Buche**, der Birke nicht. Unter Buchen sind es 3 %, und selbst dort halten sich noch ein paar Buchen.\n\nDie Birke macht also Schatten und verdrängt damit ihre eigenen Nachkommen.',
        zh: '空地上桦树占优势：长得快，耐晒又耐霜。桦树下只有四分之一的光，对**山毛榉**够了，对桦树不够。山毛榉下只有 3%，仍有几株山毛榉能活。\n\n桦树投下阴影，就这样挤掉了自己的后代。',
        en: 'On open ground the birch wins: it grows fast and stands sun and frost. Below birches only a quarter of the light arrives. That is enough for the **beech**, not for the birch. Below beeches it is 3%, and even there a few beeches hold on.\n\nSo the birch makes shade and with it pushes out its own offspring.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoer', e: 'maehen', hide: true, locked: ['e'] },
      text: {
        de: 'Eine Blumenwiese wird 60 Jahre lang **jedes Jahr gemäht**. Was wird aus ihr?',
        zh: '一片花草地 60 年里**每年都割**。它会变成什么？',
        en: 'A flower meadow is **mown every year** for 60 years. What becomes of it?'
      },
      options: [
        { de: 'Sie bleibt eine Wiese.', zh: '一直是草地。', en: 'It stays a meadow.' },
        { de: 'trotzdem ein Wald', zh: '还是变成森林', en: 'a forest all the same' },
        { de: 'nackter Boden', zh: '光秃的土地', en: 'bare ground' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stoer', e: 'nichts', reset: true },
      text: { de: 'Vergleiche alle **drei** Geschichten.', zh: '比较全部**三种**情形。', en: 'Compare all **three** stories.' },
      goal: s => ['e:nichts', 'e:maehen', 'e:sturm'].every(x => s.seen.includes(x)),
      done: {
        de: 'Mähen schneidet jeden jungen Baum ab. Gräser treiben von unten nach und ertragen das. Deshalb gibt es Wiesen in Mitteleuropa fast nur, weil Menschen mähen oder Tiere weiden.\n\nEin **Sturm** dreht die Uhr zurück: Licht fällt auf den Boden, und die Pioniere sind wieder dran. In einem großen Wald stehen darum meist alle Stufen nebeneinander.',
        zh: '割草会切断每一棵小树，而草从底部重新长出来，受得了。所以中欧的草地几乎都是靠人割草或牲畜放牧才存在的。\n\n**风暴**让时钟倒转：光照到地面，又轮到先锋植物。因此，大森林里往往各个阶段同时并存。',
        en: 'Mowing cuts off every young tree. Grasses sprout again from below and put up with it. That is why meadows in central Europe exist almost only because people mow or animals graze.\n\nA **storm** turns back the clock: light falls on the ground, and it is the pioneers\' turn again. So in a large forest all stages mostly stand side by side.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahre', j: 3 },
      text: {
        de: 'Im Versuchsgarten der Universität Göttingen liegen Felder seit 1968 brach. Dort kann man die Stufen wirklich sehen: Birken, Salweiden und Eschen zuerst, darunter junge Buchen.\n\n**Zum Ausprobieren:** Lass einen Blumentopf mit Erde ein Jahr lang draußen stehen, ohne etwas zu säen. Fotografiere ihn jeden Monat. Wer kommt zuerst? Oder suche an einem Bahndamm oder auf einer Baustelle nach jungen Birken.',
        zh: '哥廷根大学的实验园里，有些田地从 1968 年起就没有耕种。在那里真能看到各个阶段：先是桦树、黄花柳和白蜡树，下面是小山毛榉。\n\n**动手试试：** 把一盆土放在室外一年，什么也不种，每月拍一张照片。谁最先来？或者在铁路边、工地上找找小桦树。',
        en: 'In the experimental garden of the University of Göttingen fields have been lying fallow since 1968. There you can really see the stages: birches, goat willows and ashes first, young beeches below them.\n\n**Try it out:** leave a flowerpot with soil outside for a year without sowing anything. Photograph it every month. Who comes first? Or look for young birches on a railway embankment or a building site.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Eigenschaft passt zu einer Pionierpflanze?', zh: '哪一项是先锋植物的特点？', en: 'Which property fits a pioneer plant?' },
          options: [
            { de: 'wenige, schwere Samen', zh: '种子少而重', en: 'few, heavy seeds' },
            { de: 'wächst am besten im tiefen Schatten', zh: '在浓荫里长得最好', en: 'grows best in deep shade' },
            { de: 'viele leichte Samen, schnelles Wachstum', zh: '种子多而轻，长得快', en: 'many light seeds, fast growth' }
          ],
          answer: 2,
          explain: { de: 'So ist sie als Erste da.', zh: '这样它就最先到达。', en: 'So it is the first to arrive.' }
        },
        {
          q: {
            de: 'In einem Buchenwald fällt ein alter Baum um. Was wächst in der Lücke zuerst kräftig?',
            zh: '山毛榉林里倒了一棵老树。空隙里什么最先旺盛生长？',
            en: 'In a beech forest an old tree falls over. What grows strongly in the gap first?'
          },
          options: [
            { de: 'Arten, die viel Licht brauchen', zh: '需要很多光的物种', en: 'species that need much light' },
            { de: 'gar nichts mehr', zh: '什么也不长', en: 'nothing at all any more' },
            { de: 'nur Pilze', zh: '只有蘑菇', en: 'only mushrooms' }
          ],
          answer: 0,
          explain: { de: 'Plötzlich ist es am Boden hell.', zh: '地面突然亮了。', en: 'Suddenly it is bright at the ground.' }
        },
        {
          q: {
            de: 'Eine Heide mit Schafen soll erhalten bleiben. Die Schafe werden abgeschafft, sonst ändert sich nichts. Was passiert auf Dauer wahrscheinlich?',
            zh: '一片有羊的石楠荒原要保留下来。羊被撤走，别的不变。长期来看最可能发生什么？',
            en: 'A heath with sheep is to be preserved. The sheep are removed, nothing else changes. What probably happens in the long run?'
          },
          options: [
            { de: 'Die Heide wird noch schöner.', zh: '荒原更美了。', en: 'The heath gets even more beautiful.' },
            { de: 'Bäume wachsen auf und verdrängen die Heide.', zh: '树木长起来，挤掉石楠。', en: 'Trees grow up and push out the heath.' },
            { de: 'Sie wird zur Wüste.', zh: '变成沙漠。', en: 'It becomes a desert.' }
          ],
          answer: 1,
          explain: { de: 'Die Schafe fraßen bisher die jungen Bäume.', zh: '以前羊吃掉了小树。', en: 'Until now the sheep ate the young trees.' }
        },
        {
          q: {
            de: 'Warum folgt auf den Buchenwald im Modell nichts Neues mehr?',
            zh: '模型里山毛榉林之后为什么不再有新的更替？',
            en: 'Why does nothing new follow after the beech forest in the model?'
          },
          options: [
            { de: 'Buchen werden nie alt.', zh: '山毛榉永远不老。', en: 'Beeches never grow old.' },
            { de: 'Der Boden ist leer.', zh: '土壤空了。', en: 'The soil is empty.' },
            { de: 'Junge Buchen kommen auch im Schatten alter Buchen auf.', zh: '小山毛榉在老山毛榉的树荫下也能长起来。', en: 'Young beeches also come up in the shade of old beeches.' }
          ],
          answer: 2,
          explain: { de: 'Die Art kann sich selbst ersetzen.', zh: '这个物种能自己接替自己。', en: 'The species can replace itself.' }
        }
      ]
    }
  ]
});
