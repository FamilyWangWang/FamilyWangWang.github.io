/* X-C03 · Falten, Brüche, Gebirge / 褶皱、断层与山脉 / Folds, faults, mountains */
Lab.lesson({
  id: 'X-C03',
  requires: [{ src: 'sims/falte3d.js', module: true }],
  sim: () => Sims.falte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'probe', weg: 0, hide: true, reset: true, locked: ['weg', 'kraft', 'warm'] },
      text: {
        de: 'Gestein ist hart und spröde. Wer mit dem Hammer darauf schlägt, bekommt Splitter. Trotzdem siehst du in den Alpen Felsschichten, die gebogen sind wie eine zusammengeschobene Tischdecke. Anderswo ist dieselbe Art von Schichten glatt durchgebrochen.\n\nHier hast du einen Gesteinsblock aus fünf Schichten zwischen zwei Platten. Du kannst ihn drücken oder ziehen, kalt oder warm.',
        zh: '岩石又硬又脆，用锤子敲就会碎。可是在阿尔卑斯山，你能看到岩层弯得像被推皱的桌布。在别的地方，同样的岩层却整齐地断开。\n\n这里有一块由五层岩石组成的样品，夹在两块板之间。你可以挤压它或拉伸它，让它冷或者热。',
        en: 'Rock is hard and brittle. If you hit it with a hammer, you get splinters. Still, in the Alps you can see layers of rock that are bent like a tablecloth pushed together. Elsewhere the same kind of layers has snapped cleanly.\n\nHere you have a block of rock made of five layers between two plates. You can push or pull it, cold or warm.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'probe', weg: 0, warm: 'kalt', kraft: 'druck', hide: true, locked: ['weg', 'kraft', 'warm'] },
      text: {
        de: 'Harter, **kalter** Fels nahe der Oberfläche wird kräftig zusammengedrückt. Was passiert, wenn der Druck zu groß wird?',
        zh: '靠近地表的坚硬**冷**岩石受到强烈挤压。压力太大时会发生什么？',
        en: 'Hard, **cold** rock near the surface is pushed together strongly. What happens when the pressure becomes too great?'
      },
      options: [
        { de: 'Er biegt sich in weiche Wellen.', zh: '它弯成柔和的波浪。', en: 'It bends into soft waves.' },
        { de: 'Er bricht, und ein Block schiebt sich auf den anderen.', zh: '它断裂，一块推到另一块上面。', en: 'It breaks, and one block slides up onto the other.' },
        { de: 'Er schmilzt.', zh: '它熔化了。', en: 'It melts.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'probe', weg: 0, warm: 'kalt', kraft: 'druck', reset: true },
      text: {
        de: 'Mach alle **vier Versuche**: drücken und ziehen, jeweils kalt und warm. Verforme die Probe jedes Mal um mindestens 20 %.',
        zh: '做完**四个实验**：挤压和拉伸，各做冷、热两种。每次至少变形 20 %。',
        en: 'Do all **four experiments**: push and pull, each cold and warm. Deform the sample by at least 20 % every time.'
      },
      goal: s => ['druck:kalt', 'druck:warm', 'zug:kalt', 'zug:warm'].every(x => s.seen.includes('f:' + x)),
      done: {
        de: 'Kaltes Gestein bricht: Eine Bruchfläche mit Versatz heißt [[verwerfung]]. Warmes Gestein verformt sich langsam wie sehr zäher Teig, ohne flüssig zu sein. So entstehen Falten. Es braucht dafür Hitze, Druck von allen Seiten und viel Zeit.',
        zh: '冷的岩石会断裂：发生错动的断裂面叫[[verwerfung]]。热的岩石会像很硬的面团一样慢慢变形，但并不是液体，于是形成褶皱。这需要高温、来自四面八方的压力和漫长的时间。',
        en: 'Cold rock breaks: a fracture along which the blocks have shifted is called a [[verwerfung]]. Warm rock deforms slowly like very stiff dough without being liquid. This is how folds form. It takes heat, pressure from all sides and a lot of time.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'probe', kraft: 'zug', warm: 'kalt', weg: 25, locked: ['weg', 'kraft', 'warm'] },
      text: {
        de: 'Der Bruch verrät, welche Kraft am Werk war. Wird die Kruste **auseinandergezogen**, sackt ein Streifen in der Mitte ab: ein **[[grabenbruch|Graben]]**. So ist der Oberrheingraben zwischen Schwarzwald und Vogesen entstanden. Er ist etwa 300 km lang und im Mittel 35 km breit.\n\nWird sie **zusammengedrückt**, schiebt sich ein Block auf den anderen. In den Alpen wanderten auf diese Weise ganze Gesteinsdecken viele Kilometer weit.',
        zh: '断裂的样子能说明是哪种力在起作用。地壳被**拉开**时，中间一条会下沉，形成**[[grabenbruch]]**。黑森林和孚日山脉之间的上莱茵地堑就是这样来的，长约 300 km，平均宽 35 km。\n\n地壳被**挤压**时，一块会推到另一块上面。在阿尔卑斯山，整片的岩层就这样移动了许多公里。',
        en: 'The break reveals which force was at work. If the crust is **pulled apart**, a strip in the middle sinks: a **[[grabenbruch]]**. This is how the Upper Rhine Graben between the Black Forest and the Vosges formed. It is about 300 km long and on average 35 km wide.\n\nIf it is **pushed together**, one block slides up onto the other. In the Alps whole sheets of rock moved many kilometres in this way.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wurzel', kurz: 0, hide: true, locked: ['kurz'] },
      text: {
        de: 'Die Kruste ist normalerweise etwa 30 km dick. Beim Zusammenschieben wird sie dicker, und ein Gebirge von im Mittel 3 km Höhe entsteht. Wie viel dicker ist die Kruste dort?',
        zh: '地壳一般约 30 km 厚。受到挤压时它会变厚，形成平均 3 km 高的山地。那里的地壳大约厚了多少？',
        en: 'The crust is normally about 30 km thick. When it is pushed together, it gets thicker, and mountains with an average height of 3 km form. How much thicker is the crust there?'
      },
      options: [
        { de: 'genau 3 km, nämlich die Berge', zh: '正好 3 km，就是山的高度', en: 'exactly 3 km, namely the mountains' },
        { de: 'gar nicht, das Gestein wird nur gehoben', zh: '没有变厚，岩石只是被抬高了', en: 'not at all, the rock is only lifted' },
        { de: 'etwa 20 km, das meiste davon nach unten', zh: '约 20 km，大部分向下', en: 'about 20 km, most of it downwards' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wurzel', kurz: 0, reset: true },
      text: {
        de: 'Unter den Alpen ist die Kruste an vielen Stellen rund **50 km** dick. Schiebe die Kruste so weit zusammen, bis sie diese Dicke hat.',
        zh: '阿尔卑斯山下面，许多地方的地壳厚约 **50 km**。把地壳推挤到这个厚度。',
        en: 'Below the Alps the crust is about **50 km** thick in many places. Push the crust together until it has this thickness.'
      },
      goal: s => s.seen.includes('w:40'),
      done: {
        de: 'Bei 40 % ist es so weit. Aus 100 km Breite werden 60 km. Von den 20 km zusätzlicher Dicke ragen nur etwa 3 km nach oben. 17 km stecken als **Gebirgswurzel** im Mantel.',
        zh: '缩短 40 % 时就到了。100 km 宽变成 60 km。多出来的 20 km 厚度，只有约 3 km 向上突出，17 km 成为插入地幔的**山根**。',
        en: 'At 40 % it is reached. A width of 100 km becomes 60 km. Of the 20 km of extra thickness only about 3 km rise upwards. 17 km sit in the mantle as the **root** of the mountains.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wurzel', kurz: 40, locked: ['kurz'] },
      text: {
        de: 'Das Gebirge schwimmt wie ein Eisberg! Krustengestein ist leichter als Mantelgestein. Je dicker die Kruste, desto tiefer taucht sie ein und desto höher ragt sie heraus. Dieses Gleichgewicht heißt **[[isostasie]]**.\n\nDer Mantel ist dabei fest, gibt aber über Jahrtausende nach. Trägt [[erosion]] oben Gestein ab, wird das Gebirge leichter und steigt langsam nach. Darum sind hohe Berge viel langlebiger, als man denkt. (Die Berge im Modell sind vierfach überhöht gezeichnet.)',
        zh: '山像冰山一样“浮”着！地壳岩石比地幔岩石轻。地壳越厚，插得越深，露出来的也越高。这种平衡叫**[[isostasie]]**。\n\n地幔是固体，但在几千年的时间里会慢慢让位。[[erosion]]把上面的岩石带走后，山变轻，又会慢慢升起来。所以高山的寿命比人们想的长得多。（模型中山的高度放大了四倍。）',
        en: 'The mountains float like an iceberg! Crustal rock is lighter than mantle rock. The thicker the crust, the deeper it sinks in and the higher it rises out. This balance is called **[[isostasie]]**.\n\nThe mantle is solid, but it gives way over thousands of years. When [[erosion]] removes rock at the top, the mountains become lighter and slowly rise again. That is why high mountains last much longer than you might think. (The mountains in the model are drawn four times too high.)'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einer Felswand siehst du enge Falten ohne Brüche. Was sagt das über das Gestein?',
            zh: '在一面岩壁上，你看到紧密的褶皱而没有断裂。这说明岩石经历过什么？',
            en: 'In a rock face you see tight folds without breaks. What does this tell you about the rock?'
          },
          options: [
            { de: 'Es war geschmolzen, als es gefaltet wurde.', zh: '褶皱时它是熔化的。', en: 'It was molten when it was folded.' },
            { de: 'Es wurde langsam verformt, warm und unter hohem Druck.', zh: '它在高温高压下慢慢变形。', en: 'It was deformed slowly, warm and under high pressure.' },
            { de: 'Es wurde plötzlich zusammengeschlagen.', zh: '它被突然砸在一起。', en: 'It was suddenly struck together.' }
          ],
          answer: 1,
          explain: {
            de: 'Wäre es flüssig gewesen, gäbe es keine Schichten mehr zu sehen.',
            zh: '如果它曾是液体，就看不到岩层了。',
            en: 'If it had been liquid, there would be no layers left to see.'
          }
        },
        {
          q: {
            de: 'Auf Skandinavien lag in der Eiszeit eine kilometerdicke Eisschicht. Sie ist seit rund 10 000 Jahren geschmolzen. Was macht das Land heute?',
            zh: '冰期时，斯堪的纳维亚上面压着几公里厚的冰，大约一万年前融化了。今天那里的陆地怎样？',
            en: 'In the ice age a layer of ice kilometres thick lay on Scandinavia. It melted about 10,000 years ago. What is the land doing today?'
          },
          options: [
            { de: 'Es hebt sich langsam.', zh: '在慢慢上升。', en: 'It is slowly rising.' },
            { de: 'Es sinkt immer schneller.', zh: '下沉得越来越快。', en: 'It is sinking faster and faster.' },
            { de: 'Es wandert nach Süden.', zh: '在向南移动。', en: 'It is moving south.' }
          ],
          answer: 0,
          explain: {
            de: 'Ohne die Last taucht die Kruste wieder auf, an manchen Orten fast 1 cm pro Jahr.',
            zh: '没有了重压，地壳重新浮起，有些地方每年将近 1 cm。',
            en: 'Without the load the crust rises again, in some places by almost 1 cm per year.'
          }
        },
        {
          q: {
            de: 'Zwischen zwei hohen Schollen ist ein langer Streifen Land abgesunken. Welche Kraft hat hier gewirkt?',
            zh: '两块高地之间，一条长长的地带下沉了。这里是什么力在作用？',
            en: 'Between two high blocks a long strip of land has sunk. Which force was at work here?'
          },
          options: [
            { de: 'Druck von beiden Seiten', zh: '来自两边的挤压', en: 'pressure from both sides' },
            { de: 'keine, das macht nur der Regen', zh: '没有力，只是雨水造成的', en: 'none, only the rain does that' },
            { de: 'Zug nach beiden Seiten', zh: '向两边的拉伸', en: 'a pull towards both sides' }
          ],
          answer: 2,
          explain: {
            de: 'Die Kruste wird gedehnt, bricht, und der Keil dazwischen rutscht nach unten.',
            zh: '地壳被拉长、断裂，中间的楔形块滑下去。',
            en: 'The crust is stretched and breaks, and the wedge in between slides down.'
          }
        }
      ]
    }
  ]
});
