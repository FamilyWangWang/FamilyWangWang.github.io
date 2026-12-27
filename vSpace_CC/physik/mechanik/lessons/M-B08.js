/* M-B08 · Reibung / 摩擦力 / Friction */
Lab.lesson({
  id: 'M-B08',
  requires: ['sims/friction.js', { src: 'sims/friction3d.js', module: true }],
  sim: () => Sims.friction3d({ surf: 'wood', face: 'large', nW: 0, roll: false, hand: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { surf: 'wood', face: 'large', nW: 0, roll: false, hand: 0, records: [], locked: ['surf', 'face', 'nW', 'roll', 'hand', 'record'] },
      text: {
        de: 'Ein Schrank lässt sich schwer verschieben, auf Glatteis rutscht man aus, und ohne Bremsen hält kein Fahrrad an. Überall spielt die [[reibung]] eine Rolle: Berühren sich zwei Körper, hakt die eine Oberfläche in der anderen ein. Die [[reibungskraft]] wirkt immer **gegen das Rutschen** der beiden Flächen aneinander.\n\nIm Versuch liegt ein Holzklotz (200 g, G = 1,96 N) auf einem Holzbrett. Du ziehst ihn mit einem Kraftmesser waagerecht und **langsam** nach rechts. Unten siehst du, was der Kraftmesser dabei anzeigt.',
        zh: '柜子很难推动，在冰面上容易滑倒，没有刹车的自行车停不下来。到处都有[[reibung]]：两个物体相互接触时，一个表面会和另一个表面“咬”在一起。[[reibungskraft]]总是**阻碍**两个接触面之间的相对滑动（或相对滑动的趋势）。\n\n实验中，一个木块（200 g，G = 1.96 N）放在木板上。你用测力计水平地、**慢慢地**向右拉它。下面的图像显示测力计在这个过程中的读数。',
        en: 'A cupboard is hard to push, you slip on black ice, and no bicycle stops without brakes. [[reibung]] is everywhere: when two bodies touch, one surface catches in the other. The [[reibungskraft]] always acts **against the sliding** of the two surfaces on each other.\n\nIn the experiment a wooden block (200 g, G = 1.96 N) lies on a wooden board. You pull it horizontally and **slowly** to the right with a spring balance. The graph below shows what the spring balance reads.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['surf', 'face', 'nW', 'roll', 'hand', 'record'] },
      text: {
        de: 'Zuerst bleibt der Klotz liegen, und die Anzeige steigt. Irgendwann rutscht er los. Was zeigt der Kraftmesser, **während der Klotz gleichmäßig gleitet**?',
        zh: '一开始木块不动，读数不断增大。到某一时刻它开始滑动。**木块匀速滑动时**，测力计的读数是多少？',
        en: 'At first the block stays put and the reading rises. At some point it starts to slide. What does the spring balance show **while the block slides steadily**?'
      },
      options: [
        { de: 'Weniger als kurz vor dem Losrutschen', zh: '比刚要开始滑动时小', en: 'Less than just before it starts to slide' },
        { de: 'Genauso viel wie kurz vor dem Losrutschen', zh: '和刚要开始滑动时一样', en: 'The same as just before it starts to slide' },
        { de: 'Mehr als kurz vor dem Losrutschen', zh: '比刚要开始滑动时大', en: 'More than just before it starts to slide' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['surf', 'face', 'nW', 'roll', 'record'] },
      text: {
        de: 'Ziehe langsam, bis der Klotz **mindestens 10 cm** gerutscht ist. Nimm den Regler „Hand ziehen“ oder ziehe im 3D-Bild den Kraftmesser nach rechts. Beobachte das Diagramm.',
        zh: '慢慢地拉，直到木块滑动了**至少 10 cm**。可以用“用手拉”滑块，也可以在 3D 画面里把测力计往右拖。观察图像。',
        en: 'Pull slowly until the block has slid **at least 10 cm**. Use the slider "Pull with the hand" or drag the spring balance to the right in the 3D view. Watch the graph.'
      },
      goal: s => s.res && s.res.broke && s.res.block >= 10 && !s.roll && s.surf === 'wood' && s.nW === 0,
      done: {
        de: 'Bis **0,98 N** bleibt der Klotz liegen: Die [[haftreibung]] hält ihn fest. Dann reißt er los, und beim Gleiten zeigt der Kraftmesser nur noch **0,69 N**: die [[gleitreibung]].\n\nDie Haftreibung ist größer als die Gleitreibung. Deshalb ist das **Anschieben** eines Schranks schwerer als das Weiterschieben.',
        zh: '拉力在 **0.98 N** 以下时，木块不动：[[haftreibung]]把它“粘”住了。然后它突然开始滑动，滑动时测力计只显示 **0.69 N**：这是[[gleitreibung]]。\n\n最大静摩擦力比滑动摩擦力大。所以**推动**柜子比让它继续滑动更费力。',
        en: 'Up to **0.98 N** the block stays put: [[haftreibung]] holds it. Then it breaks loose, and while it slides the spring balance shows only **0.69 N**: the [[gleitreibung]].\n\nStatic friction is larger than sliding friction. That is why **starting** to push a cupboard is harder than keeping it moving.'
      }
    },
    {
      type: 'task',
      sim: { hand: 0, locked: ['surf', 'face', 'nW', 'roll'] },
      text: {
        de: 'Ziehe den Klotz noch einmal, bis er gleitet, und trage die Messwerte in die Tabelle ein.',
        zh: '再拉一次木块，直到它滑动起来，然后把数据记录到表格里。',
        en: 'Pull the block again until it slides, and record the values in the table.'
      },
      goal: s => s.records.some(r => r.surf === 'wood' && r.face === 'large' && r.nW === 0 && !r.roll),
      done: {
        de: 'Eingetragen: Haftreibung 0,98 N, Gleitreibung 0,69 N.',
        zh: '已记录：最大静摩擦力 0.98 N，滑动摩擦力 0.69 N。',
        en: 'Recorded: static friction 0.98 N, sliding friction 0.69 N.'
      }
    },
    {
      type: 'predict',
      sim: { face: 'small', hand: 0, locked: ['surf', 'face', 'nW', 'roll', 'hand', 'record'] },
      text: {
        de: 'Jetzt steht der Klotz **hochkant** auf seiner kleineren Fläche (40 cm² statt 60 cm²). Wie ändert sich die Gleitreibung?',
        zh: '现在把木块**侧立**，用较小的面着地（40 cm²，而不是 60 cm²）。滑动摩擦力会怎样变化？',
        en: 'Now the block stands **on its side**, on its smaller face (40 cm² instead of 60 cm²). How does the sliding friction change?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie wird kleiner, weil die Fläche kleiner ist.', zh: '变小，因为接触面积变小了。', en: 'It gets smaller because the area is smaller.' },
        { de: 'Sie wird größer, weil der Klotz höher steht.', zh: '变大，因为木块立得更高了。', en: 'It gets larger because the block stands taller.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['surf', 'face', 'nW', 'roll'] },
      text: {
        de: 'Miss nach und trage die Werte ein.',
        zh: '测量一下，并把数据记录下来。',
        en: 'Measure and record the values.'
      },
      goal: s => s.records.some(r => r.surf === 'wood' && r.face === 'small' && r.nW === 0 && !r.roll),
      done: {
        de: 'Auch hochkant: **0,69 N**. Die Größe der Auflagefläche spielt für die Reibung (fast) keine Rolle. Auf der kleinen Fläche drückt der Klotz zwar stärker auf jeden Quadratzentimeter, dafür berühren sich weniger Quadratzentimeter.',
        zh: '侧立时同样是 **0.69 N**。接触面积的大小对摩擦力（几乎）没有影响。用小面着地时，每平方厘米上压得更紧，但接触的平方厘米数变少了。',
        en: 'On its side, too: **0.69 N**. The size of the contact area (hardly) matters for friction. On the small face the block presses harder on each square centimetre, but fewer square centimetres touch.'
      }
    },
    {
      type: 'predict',
      sim: { face: 'large', nW: 1, hand: 0, locked: ['surf', 'face', 'nW', 'roll', 'hand', 'record'] },
      text: {
        de: 'Auf den Klotz kommt eine Zusatzmasse von 200 g. Er drückt jetzt doppelt so stark auf das Brett (3,92 N statt 1,96 N). Welche Gleitreibung erwartest du?',
        zh: '在木块上加一个 200 g 的砝码。现在它压在木板上的力是原来的两倍（3.92 N，而不是 1.96 N）。你预计滑动摩擦力是多少？',
        en: 'A 200 g weight is put on the block. It now presses on the board twice as hard (3.92 N instead of 1.96 N). What sliding friction do you expect?'
      },
      options: [
        { de: 'etwa 1,37 N – doppelt so viel', zh: '约 1.37 N——两倍', en: 'about 1.37 N – twice as much' },
        { de: '0,69 N – gleich viel', zh: '0.69 N——不变', en: '0.69 N – the same' },
        { de: 'etwa 0,34 N – halb so viel', zh: '约 0.34 N——一半', en: 'about 0.34 N – half as much' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['surf', 'face', 'roll'] },
      text: {
        de: 'Miss mit **einer** und mit **zwei** Zusatzmassen und trage beide Messungen ein. Vergleiche in der Tabelle F<sub>N</sub> und die Gleitreibung.',
        zh: '分别加**一个**和**两个**砝码进行测量，并把两次的数据都记录下来。比较表格中的 F<sub>N</sub> 和滑动摩擦力。',
        en: 'Measure with **one** and with **two** extra weights and record both. Compare F<sub>N</sub> and the sliding friction in the table.'
      },
      goal: s => [1, 2].every(n => s.records.some(r => r.surf === 'wood' && r.face === 'large' && !r.roll && r.nW === n)),
      done: {
        de: 'Doppelte Last – doppelte Reibung, dreifache Last – dreifache Reibung. Die Reibungskraft ist proportional zur [[normalkraft]] F<sub>N</sub>, mit der der Körper auf die Unterlage drückt. Auf einer waagerechten Unterlage ist F<sub>N</sub> gleich der Gewichtskraft.\n\n<span class="formula">F<sub>R</sub> = μ · F<sub>N</sub></span>\n\nDie [[reibungszahl]] μ hängt von den beiden Oberflächen ab. Für die Gleitreibung von Holz auf Holz ist sie hier 0,35 (letzte Tabellenzeile).',
        zh: '物重加倍，摩擦力也加倍；物重变成三倍，摩擦力也变成三倍。摩擦力与物体压在接触面上的[[normalkraft]] F<sub>N</sub> 成正比。在水平面上，F<sub>N</sub> 就等于重力。\n\n<span class="formula">F<sub>R</sub> = μ · F<sub>N</sub></span>\n\n[[reibungszahl]] μ 取决于两个接触面。这里木头在木头上滑动时，μ = 0.35（见表格最后一行）。',
        en: 'Double the load – double the friction; triple the load – triple the friction. The friction force is proportional to the [[normalkraft]] F<sub>N</sub> with which the body presses on the surface. On a level surface F<sub>N</sub> equals the weight.\n\n<span class="formula">F<sub>R</sub> = μ · F<sub>N</sub></span>\n\nThe [[reibungszahl]] μ depends on the two surfaces. For wood sliding on wood it is 0.35 here (last row of the table).'
      }
    },
    {
      type: 'task',
      sim: { nW: 0, hand: 0, locked: ['face', 'nW', 'roll'] },
      text: {
        de: 'Lege andere Unterlagen unter den Klotz: Miss auf **Schmirgelpapier** und auf **glattem Kunststoff** und trage beide Messungen ein.',
        zh: '换别的接触面：分别在**砂纸**和**光滑塑料板**上测量，并把两次的数据都记录下来。',
        en: 'Put other surfaces under the block: measure on **sandpaper** and on **smooth plastic** and record both.'
      },
      goal: s => ['sand', 'plastic'].every(k => s.records.some(r => r.surf === k && r.face === 'large' && r.nW === 0 && !r.roll)),
      done: {
        de: 'Beim Gleiten zeigt der Kraftmesser auf Schmirgelpapier 1,28 N, auf Kunststoff nur 0,39 N. Je rauer die Oberflächen, desto größer die Reibung.',
        zh: '在砂纸上，滑动摩擦力是 1.28 N；在塑料板上只有 0.39 N。接触面越粗糙，摩擦力越大。',
        en: 'On sandpaper the sliding friction is 1.28 N, on plastic only 0.39 N. The rougher the surfaces, the larger the friction.'
      }
    },
    {
      type: 'task',
      sim: { surf: 'wood', hand: 0, locked: ['surf', 'face', 'nW'] },
      text: {
        de: 'Und wenn man den Klotz auf **Rundstäbe** legt? Schalte „Klotz auf Rundstäben“ ein, ziehe und trage die Werte ein.',
        zh: '如果在木块下面垫上**圆棍**呢？打开“木块下垫圆棍”，拉动木块，并记录数据。',
        en: 'And if the block is put on **round rods**? Switch on "Block on round rods", pull and record the values.'
      },
      goal: s => s.records.some(r => r.roll),
      done: {
        de: 'Nur noch etwa **0,04 N** – rund 1/17 der Gleitreibung (0,69 N). Die [[rollreibung]] ist viel kleiner als die Gleitreibung. Darum haben Wagen Räder, und in Achsen stecken Kugellager. Schon die alten Ägypter sollen schwere Steine auf Rundhölzern bewegt haben.',
        zh: '只有大约 **0.04 N**——约为滑动摩擦力（0.69 N）的 1/17。[[rollreibung]]比滑动摩擦小得多。所以车子都装有轮子，轴里装有滚珠轴承。据说古埃及人就用圆木来搬运巨大的石块。',
        en: 'Only about **0.04 N** – roughly 1/17 of the sliding friction (0.69 N). [[rollreibung]] is much smaller than sliding friction. That is why carts have wheels and axles have ball bearings. Even the ancient Egyptians are said to have moved heavy stones on wooden rollers.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Reibung ist nicht nur lästig:\n\n<ul><li>**Erwünscht**: Ohne Haftreibung könnten wir nicht gehen, kein Auto könnte anfahren oder bremsen, kein Knoten würde halten. Profil an Reifen und Schuhsohlen, Streusand im Winter und Kreide beim Turnen vergrößern die Reibung.</li><li>**Unerwünscht**: In Motoren und Lagern erwärmt Reibung die Teile und nutzt sie ab. Öl, Fett, Kugellager und glatte Oberflächen verkleinern die Reibung.</li></ul>',
        zh: '摩擦并不总是坏事：\n\n<ul><li>**有益的摩擦**：没有静摩擦，我们就不能走路，汽车无法起步和刹车，绳结也系不住。轮胎和鞋底上的花纹、冬天撒的沙子、体操运动员手上的镁粉都能增大摩擦。</li><li>**有害的摩擦**：在发动机和轴承里，摩擦会使零件发热、磨损。机油、润滑脂、滚珠轴承和光滑的表面可以减小摩擦。</li></ul>',
        en: 'Friction is not only a nuisance:\n\n<ul><li>**Wanted**: without static friction we could not walk, no car could start or brake, no knot would hold. Tread on tyres and shoe soles, grit on icy roads and chalk in gymnastics increase friction.</li><li>**Unwanted**: in engines and bearings friction heats the parts and wears them out. Oil, grease, ball bearings and smooth surfaces reduce friction.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[reibungskraft]] wirkt dem Rutschen der Flächen aneinander entgegen.</li><li>[[haftreibung]] > [[gleitreibung]] > [[rollreibung]].</li><li>Die Reibung ist proportional zur [[normalkraft]]: **F<sub>R</sub> = μ · F<sub>N</sub>**.</li><li>Sie hängt von den Oberflächen ab, aber (fast) nicht von der Größe der Auflagefläche.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[reibungskraft]]阻碍接触面之间的相对滑动。</li><li>[[haftreibung]] > [[gleitreibung]] > [[rollreibung]]。</li><li>摩擦力与[[normalkraft]]成正比：**F<sub>R</sub> = μ · F<sub>N</sub>**。</li><li>摩擦力与接触面的材料和粗糙程度有关，但（几乎）与接触面积的大小无关。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[reibungskraft]] acts against the sliding of the surfaces on each other.</li><li>[[haftreibung]] > [[gleitreibung]] > [[rollreibung]].</li><li>Friction is proportional to the [[normalkraft]]: **F<sub>R</sub> = μ · F<sub>N</sub>**.</li><li>It depends on the surfaces, but (hardly) on the size of the contact area.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist es schwerer, einen schweren Schrank anzuschieben, als ihn weiterzuschieben?', zh: '为什么推动一个很重的柜子比让它继续移动更费力？', en: 'Why is it harder to start pushing a heavy cupboard than to keep it moving?' },
          options: [{ de: 'Die Haftreibung ist größer als die Gleitreibung.', zh: '最大静摩擦力比滑动摩擦力大。', en: 'Static friction is larger than sliding friction.' }, { de: 'Der Schrank wird beim Schieben leichter.', zh: '柜子推着推着就变轻了。', en: 'The cupboard gets lighter while it moves.' }, { de: 'Die Gleitreibung ist größer als die Haftreibung.', zh: '滑动摩擦力比最大静摩擦力大。', en: 'Sliding friction is larger than static friction.' }],
          answer: 0,
          explain: { de: 'Solange der Schrank ruht, muss man die Haftreibung überwinden. Sie ist größer als die Gleitreibung, die beim Weiterschieben wirkt. Die Masse des Schranks ändert sich nicht.', zh: '柜子静止时，必须克服静摩擦力。静摩擦力比继续推动时的滑动摩擦力大。柜子的质量并没有变。', en: 'While the wardrobe is at rest, you must overcome static friction. It is larger than the sliding friction that acts once it moves. The wardrobe\'s mass does not change.' }
        },
        {
          q: { de: 'Eine Kiste gleitet mit F<sub>R</sub> = 50 N über den Boden. Man stellt eine zweite, gleiche Kiste darauf. Wie groß ist die Gleitreibung jetzt?', zh: '一个箱子在地面上滑动时，滑动摩擦力 F<sub>R</sub> = 50 N。在上面再放一个一样的箱子，现在滑动摩擦力是多少？', en: 'A crate slides across the floor with F<sub>R</sub> = 50 N. A second, identical crate is put on top. How large is the sliding friction now?' },
          options: [{ de: '100 N', zh: '100 N', en: '100 N' }, { de: '50 N', zh: '50 N', en: '50 N' }, { de: '25 N', zh: '25 N', en: '25 N' }],
          answer: 0,
          explain: { de: 'F<sub>R</sub> = μ · F<sub>N</sub>: Mit der zweiten Kiste drückt doppelt so viel Gewicht auf den Boden, F<sub>N</sub> verdoppelt sich – und damit auch die Reibung: 2 · 50 N = 100 N.', zh: 'F<sub>R</sub> = μ · F<sub>N</sub>：放上第二个箱子后，压在地面上的重量加倍，F<sub>N</sub> 加倍——摩擦力也加倍：2 × 50 N = 100 N。', en: 'F<sub>R</sub> = μ · F<sub>N</sub>: with the second box twice the weight presses on the floor, F<sub>N</sub> doubles – and so does the friction: 2 × 50 N = 100 N.' }
        },
        {
          q: { de: 'Wo ist Reibung erwünscht?', zh: '在哪里摩擦是有益的？', en: 'Where is friction wanted?' },
          options: [{ de: 'Bei den Bremsen und dem Reifenprofil eines Fahrrads', zh: '自行车的刹车和轮胎花纹', en: 'In the brakes and tyre tread of a bicycle' }, { de: 'In den Kugellagern einer Radnabe', zh: '车轮轴里的滚珠轴承', en: 'In the ball bearings of a wheel hub' }, { de: 'Zwischen Kolben und Zylinder im Motor', zh: '发动机里活塞和汽缸之间', en: 'Between piston and cylinder in an engine' }],
          answer: 0,
          explain: { de: 'Bremsen funktionieren nur durch Reibung, und das Reifenprofil sorgt für Haftung auf der Straße. In Kugellagern und im Motor dagegen soll die Reibung möglichst klein sein – dort verschwendet sie Energie und nutzt die Teile ab.', zh: '刹车只有靠摩擦才能起作用，轮胎花纹保证轮胎抓住路面。而在滚珠轴承和发动机里，摩擦越小越好——在那里它浪费能量，还会磨损零件。', en: 'Brakes only work through friction, and the tyre tread provides grip on the road. In ball bearings and the engine, by contrast, friction should be as small as possible – there it wastes energy and wears out the parts.' }
        },
        {
          q: { de: 'Ein Ziegelstein wird einmal flach und einmal hochkant über denselben Tisch gezogen. Was gilt für die Gleitreibung?', zh: '一块砖分别平放和侧立着在同一张桌子上拉动。滑动摩擦力怎样？', en: 'A brick is pulled across the same table once lying flat and once on its side. What about the sliding friction?' },
          options: [{ de: 'Sie ist (fast) gleich groß.', zh: '（几乎）一样大。', en: 'It is (almost) the same.' }, { de: 'Flach ist sie viel größer.', zh: '平放时大得多。', en: 'Lying flat it is much larger.' }, { de: 'Hochkant ist sie viel größer.', zh: '侧立时大得多。', en: 'On its side it is much larger.' }],
          answer: 0,
          explain: { de: 'Die Gleitreibung hängt von der Normalkraft und den Oberflächen ab, aber (fast) nicht von der Größe der Auflagefläche. F<sub>N</sub> ist beide Male die Gewichtskraft des Ziegels – also ist auch F<sub>R</sub> gleich.', zh: '滑动摩擦力取决于压力和接触面的材料，但（几乎）与接触面积大小无关。两次的 F<sub>N</sub> 都等于砖的重力——所以 F<sub>R</sub> 也相同。', en: 'Sliding friction depends on the normal force and the surfaces, but (almost) not on the size of the contact area. F<sub>N</sub> is the brick\'s weight both times – so F<sub>R</sub> is the same too.' }
        }
      ]
    }
  ]
});
