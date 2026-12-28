/* X-B03 · Gesteine / 岩石 / Rocks */
Lab.lesson({
  id: 'X-B03',
  requires: [{ src: 'sims/gestein3d.js', module: true }],
  sim: () => Sims.gestein3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kristall', stufe: 0, hide: true, reset: true, locked: ['stufe'] },
      text: {
        de: 'Steine sehen aus, als wären sie schon immer da gewesen. Doch jeder Stein ist irgendwann entstanden, und jeder wird sich wieder verwandeln.\n\nHier beginnt alles mit heißer Schmelze. Unter der Erde heißt sie [[magma]], an der Oberfläche [[lava]]. Links siehst du sie in der Erdkruste, rechts einen Würfel davon mit 5 cm Kantenlänge.',
        zh: '石头看起来好像一直都在那里。其实每块石头都是在某个时候形成的，以后也还会再变。\n\n这里的一切从滚烫的熔融岩石开始。在地下它叫[[magma]]，到了地表叫[[lava]]。左边是它在地壳中的位置，右边是边长 5 cm 的一块。',
        en: 'Stones look as if they had always been there. But every stone formed at some time, and every stone will change again.\n\nHere everything begins with hot melt. Below the ground it is called [[magma]], at the surface [[lava]]. On the left you see it in the Earth’s crust, on the right a cube of it with 5 cm edges.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kristall', stufe: 0, hide: true, locked: ['stufe'] },
      text: {
        de: 'Beim Abkühlen wachsen in der Schmelze [[kristall]]e. Dieselbe Schmelze kühlt einmal schnell und einmal sehr langsam ab. Wann werden die Kristalle größer?',
        zh: '岩浆冷却时会长出[[kristall]]。同样的岩浆，一次冷却得很快，一次冷却得很慢。哪一次晶体更大？',
        en: 'While the melt cools, [[kristall]]s grow in it. The same melt cools once quickly and once very slowly. When do the crystals get bigger?'
      },
      options: [
        { de: 'wenn sie schnell abkühlt', zh: '冷却得快的时候', en: 'when it cools quickly' },
        { de: 'wenn sie sehr langsam abkühlt', zh: '冷却得很慢的时候', en: 'when it cools very slowly' },
        { de: 'Es macht keinen Unterschied.', zh: '没有区别。', en: 'It makes no difference.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kristall', stufe: 1, reset: true },
      text: {
        de: 'Lass die Schmelze einmal an **einem Tag** und einmal in **einer Million Jahren** abkühlen. Vergleiche die Würfel.',
        zh: '让岩浆分别在**一天**和**一百万年**里冷却，比较两个方块。',
        en: 'Let the melt cool once in **one day** and once in **one million years**. Compare the cubes.'
      },
      goal: s => s.seen.includes('k:0') && s.seen.includes('k:4'),
      done: {
        de: 'Kristalle brauchen Zeit zum Wachsen. An einem Tag entsteht keiner: Die Schmelze erstarrt zu schwarzem Glas, dem Obsidian. Tief in der Kruste hält das Gestein ringsum warm. Dort wird aus derselben Schmelze Granit mit Körnern, die du mit bloßem Auge siehst.',
        zh: '晶体生长需要时间。只有一天，什么晶体也长不出来：岩浆凝固成黑色的玻璃，叫黑曜岩。在地壳深处，周围的岩石像被子一样保温，同样的岩浆就变成花岗岩，肉眼就能看到颗粒。',
        en: 'Crystals need time to grow. In one day none forms: the melt turns into black glass, called obsidian. Deep in the crust the surrounding rock keeps it warm. There the same melt becomes granite, with grains you can see with the naked eye.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kristall', stufe: 3, locked: ['stufe'] },
      text: {
        de: 'Gestein aus erstarrter Schmelze heißt **[[magmatit|magmatisch]]**. Granit gehört dazu, ebenso der dunkle Basalt. Basalt stammt aus einer anderen, dunkleren Lava und kühlt meist schnell ab, darum ist er feinkörnig.\n\nAuch der härteste Granit bleibt nicht ewig. Frost, Regen und Pflanzenwurzeln zerlegen ihn: Das ist die [[verwitterung]]. Flüsse tragen Sand und Ton fort. Wo sie liegen bleiben, wird daraus unter dem Gewicht neuer Schichten ein **[[sedimentgestein]]**, zum Beispiel Sandstein.',
        zh: '由熔融岩石凝固成的岩石叫**[[magmatit]]**。花岗岩是，深色的玄武岩也是。玄武岩来自另一种颜色更深的熔岩，通常冷却得快，所以颗粒很细。\n\n再硬的花岗岩也不会永远存在。霜冻、雨水和植物的根会把它拆散，这叫[[verwitterung]]。河流把沙和泥带走。它们停下来的地方，新的沉积层压在上面，慢慢变成**[[sedimentgestein]]**，比如砂岩。',
        en: 'Rock made of solidified melt is called **[[magmatit]]**. Granite belongs to it, and so does dark basalt. Basalt comes from a different, darker lava and mostly cools quickly, so its grains are fine.\n\nEven the hardest granite does not last forever. Frost, rain and plant roots take it apart: this is [[verwitterung]]. Rivers carry sand and clay away. Where they settle, the weight of new layers turns them into **[[sedimentgestein]]**, for example sandstone.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tiefe', tiefe: 0, hide: true, locked: ['tiefe'] },
      text: {
        de: 'Eine Schicht aus weichem Ton gerät im Lauf von Jahrmillionen immer tiefer in die Kruste, bis in 20 km Tiefe. Dort ist es etwa 500 °C heiß. Was wird aus dem Ton?',
        zh: '一层软黏土在几百万年里越埋越深，一直到地下 20 km，那里约 500 °C。黏土会变成什么？',
        en: 'Over millions of years a layer of soft clay gets deeper and deeper into the crust, down to 20 km. There it is about 500 °C hot. What becomes of the clay?'
      },
      options: [
        { de: 'Er bleibt Ton, nur heißer.', zh: '还是黏土，只是更热。', en: 'It stays clay, only hotter.' },
        { de: 'Er schmilzt ganz.', zh: '完全熔化。', en: 'It melts completely.' },
        { de: 'Er bleibt fest, wird aber zu einem neuen Gestein.', zh: '仍是固体，但变成一种新的岩石。', en: 'It stays solid but becomes a new rock.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tiefe', tiefe: 0, reset: true },
      text: {
        de: 'Schiebe die Probe in die Tiefe. Finde heraus, in welcher Tiefe sie zu **Gneis** wird und wann sie **zu schmelzen beginnt**.',
        zh: '把样品往深处推。找出它在多深处变成**片麻岩**，又在多深处**开始熔化**。',
        en: 'Push the sample into the depths. Find out at what depth it becomes **gneiss** and when it **begins to melt**.'
      },
      goal: s => s.seen.includes('t:gneis') && s.seen.includes('t:schmelz'),
      done: {
        de: 'Ab etwa 22 km wird die Probe im Modell zu Gneis, ab 28 km beginnt sie zu schmelzen. Druck und Hitze haben das Gestein umgeformt, ohne es zu verflüssigen. Solche Gesteine heißen **[[metamorphit|metamorph]]**. Die Streifen entstehen, weil sich die Minerale unter dem Druck ordnen.',
        zh: '在模型里，样品从约 22 km 起变成片麻岩，从 28 km 起开始熔化。高压和高温改变了岩石，却没有把它变成液体。这样的岩石叫**[[metamorphit]]**。条纹是矿物在压力下重新排列形成的。',
        en: 'In the model the sample becomes gneiss from about 22 km and begins to melt from 28 km. Pressure and heat have changed the rock without making it liquid. Such rock is called **[[metamorphit]]**. The stripes form because the minerals line up under the pressure.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kreis', ort: 'magma', reset: true },
      text: {
        de: 'Aus Schmelze wird Gestein, aus Gestein Sand, aus Sand wieder Gestein: ein Kreislauf. Besuche alle **fünf Stationen**.',
        zh: '岩浆变成岩石，岩石变成沙，沙又变成岩石：这是一个循环。走访全部**五个站点**。',
        en: 'Melt becomes rock, rock becomes sand, sand becomes rock again: a cycle. Visit all **five stations**.'
      },
      goal: s => ['magma', 'vulkan', 'fluss', 'meer', 'tief'].every(o => s.seen.includes('o:' + o)),
      done: {
        de: 'Der [[gesteinskreislauf]] hat keinen Anfang und kein Ende. Eine Runde dauert viele Millionen Jahre. Kein Atom geht dabei verloren, es wird nur immer wieder neu zusammengebaut.',
        zh: '[[gesteinskreislauf]]没有起点，也没有终点。转一圈要好多个百万年。原子一个也没有丢，只是不断重新组合。',
        en: 'The [[gesteinskreislauf]] has no beginning and no end. One round takes many millions of years. No atom is lost on the way, it is only put together in new ways again and again.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kreis', ort: 'tief' },
      text: {
        de: 'Die Pfeile zeigen nur den großen Rundweg. Es gibt viele **Abkürzungen**: Granit kann in die Tiefe geraten und direkt zu Gneis werden. Sandstein kann gehoben werden und gleich wieder zu Sand zerfallen.\n\nZwei Motoren halten das Ganze in Gang. Von innen treibt die Wärme der Erde Platten und Vulkane an. Von außen treibt die Sonne den Wasserkreislauf an, und Wasser trägt die Berge ab.',
        zh: '箭头只表示大循环的路线，其实还有许多**近路**：花岗岩可以被带到深处，直接变成片麻岩；砂岩也可以被抬升，马上又碎成沙。\n\n有两台“发动机”让这一切转动。在内部，地球的热量推动板块和火山；在外部，太阳推动水循环，水再把高山慢慢削低。',
        en: 'The arrows only show the big round trip. There are many **short cuts**: granite can get into the depths and turn straight into gneiss. Sandstone can be lifted up and crumble into sand again at once.\n\nTwo engines keep everything going. From inside, the heat of the Earth drives plates and volcanoes. From outside, the sun drives the water cycle, and water wears the mountains down.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einem Stein siehst du mit bloßem Auge große, ineinander verwachsene Kristalle ohne Streifen. Wie ist er wahrscheinlich entstanden?',
            zh: '一块石头里用肉眼就能看到大颗的、互相嵌在一起的晶体，没有条纹。它很可能是怎样形成的？',
            en: 'In a stone you can see large crystals grown into one another with the naked eye, without stripes. How did it probably form?'
          },
          options: [
            { de: 'Magma ist tief unten langsam abgekühlt.', zh: '岩浆在深处慢慢冷却。', en: 'Magma cooled slowly deep down.' },
            { de: 'Lava ist an der Luft schnell erstarrt.', zh: '熔岩在空气中很快凝固。', en: 'Lava solidified quickly in the air.' },
            { de: 'Sand wurde am Meeresgrund zusammengepresst.', zh: '沙子在海底被压紧。', en: 'Sand was pressed together on the sea floor.' }
          ],
          answer: 0,
          explain: {
            de: 'Große Kristalle brauchen viel Zeit, also langsame Abkühlung in der Tiefe. So entsteht Granit.',
            zh: '大晶体需要很长时间，也就是在深处慢慢冷却。花岗岩就是这样形成的。',
            en: 'Large crystals need a lot of time, so slow cooling at depth. This is how granite forms.'
          }
        },
        {
          q: {
            de: 'Welches Gestein ist am ehesten der Fundort für versteinerte Muscheln?',
            zh: '在哪种岩石里最有可能找到贝壳化石？',
            en: 'In which rock are you most likely to find fossil shells?'
          },
          options: [
            { de: 'Granit', zh: '花岗岩', en: 'granite' },
            { de: 'Obsidian', zh: '黑曜岩', en: 'obsidian' },
            { de: 'Kalkstein aus dem Meer', zh: '海里形成的石灰岩', en: 'limestone from the sea' }
          ],
          answer: 2,
          explain: {
            de: 'Tiere werden in Schlamm und Sand eingebettet. Schmelze würde sie zerstören.',
            zh: '动物被埋在泥和沙里才能保存。熔融的岩石会把它们毁掉。',
            en: 'Animals get buried in mud and sand. Melt would destroy them.'
          }
        },
        {
          q: { de: 'Was bedeutet „metamorph“?', zh: '“变质”是什么意思？', en: 'What does "metamorphic" mean?' },
          options: [
            { de: 'aus Lava erstarrt', zh: '由熔岩凝固而成', en: 'solidified from lava' },
            { de: 'durch Druck und Hitze umgewandelt, ohne ganz zu schmelzen', zh: '在高压和高温下改变，但没有完全熔化', en: 'changed by pressure and heat without melting completely' },
            { de: 'vom Wind zusammengeweht', zh: '被风吹到一起', en: 'blown together by the wind' }
          ],
          answer: 1,
          explain: { de: 'Das Wort kommt aus dem Griechischen und bedeutet „umgestaltet“.', zh: '这个词来自希腊语，意思是“改变了形状”。', en: 'The word comes from Greek and means "transformed".' }
        }
      ]
    }
  ]
});
