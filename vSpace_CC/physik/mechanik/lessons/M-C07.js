/* M-C07 · Auftrieb und Schwimmen / 浮力与沉浮 / Buoyancy and floating */
Lab.lesson({
  id: 'M-C07',
  requires: ['sims/buoy.js', { src: 'sims/buoy3d.js', module: true }],
  sim: () => Sims.buoy3d({ body: 'alu', liq: 'water', d: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { body: 'alu', liq: 'water', d: 0, records: [], locked: ['body', 'liq', 'd', 'record'] },
      text: {
        de: 'Im Schwimmbad fühlst du dich leichter, und einen schweren Stein kann man unter Wasser leichter anheben als an Land. Wasser drückt Körper nach oben – diese Kraft heißt [[auftrieb]].\n\nAm Kraftmesser hängt ein Aluminiumzylinder: **V = 100 cm³**, 8 cm hoch. Darunter steht ein Becherglas mit Wasser auf einer Hebebühne. Hebst du das Becherglas an, taucht der Zylinder ein. Die **Eintauchtiefe d** ist, wie tief seine Unterseite unter der Wasseroberfläche liegt.',
        zh: '在游泳池里你会觉得身体变轻了；在水下搬起一块重石头也比在岸上容易。水会把物体向上托——这个力叫做[[auftrieb]]。\n\n弹簧测力计下挂着一个铝圆柱：**V = 100 cm³**，高 8 cm。下面的升降台上放着一个盛水的烧杯。把烧杯升高，圆柱就浸入水中。**浸入深度 d** 是圆柱底面在水面以下的深度。',
        en: 'In the swimming pool you feel lighter, and a heavy stone is easier to lift under water than on land. Water pushes bodies upwards – this force is called [[auftrieb]].\n\nAn aluminium cylinder hangs on the spring balance: **V = 100 cm³**, 8 cm high. Below it, a beaker of water stands on a lab jack. If you raise the beaker, the cylinder dips in. The **depth d** is how far its underside lies below the water surface.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['body', 'liq'] },
      text: {
        de: 'Trage die Anzeige des Kraftmessers für **d = 0, 4 cm und 8 cm** ein (Becherglas im 3D-Bild ziehen oder den Schieberegler benutzen).',
        zh: '分别在 **d = 0、4 cm 和 8 cm** 时记录弹簧测力计的读数（在 3D 画面中拖动烧杯，或使用滑块）。',
        en: 'Record the reading of the spring balance for **d = 0, 4 cm and 8 cm** (drag the beaker in the 3D view or use the slider).'
      },
      goal: s => [0, 4, 8].every(d => s.records.some(r => r.body === 'alu' && r.liq === 'water' && r.d === d)),
      done: {
        de: 'In Luft zeigt der Kraftmesser die Gewichtskraft **G = 2,65 N**. Halb eingetaucht nur noch 2,16 N, ganz eingetaucht 1,67 N. Die Differenz ist die Auftriebskraft: **F<sub>A</sub> = G − F**, hier 0,49 N und 0,98 N. Je mehr vom Körper eintaucht, desto größer der Auftrieb.',
        zh: '在空气中，测力计显示的是重力 **G = 2.65 N**。浸入一半时只有 2.16 N，完全浸没时是 1.67 N。两者之差就是浮力：**F<sub>A</sub> = G − F**，这里分别是 0.49 N 和 0.98 N。物体浸入得越多，浮力越大。',
        en: 'In air the balance shows the weight **G = 2.65 N**. Half under water it shows only 2.16 N, fully under 1.67 N. The difference is the buoyant force: **F<sub>A</sub> = G − F**, here 0.49 N and 0.98 N. The more of the body is under water, the larger the buoyancy.'
      }
    },
    {
      type: 'predict',
      sim: { d: 8, locked: ['body', 'liq', 'd', 'record'] },
      text: {
        de: 'Gleich wird der Zylinder noch tiefer getaucht (d = 10 cm): Er ist dann ganz unter Wasser, seine Oberseite 2 cm unter der Oberfläche. Was passiert mit dem Auftrieb?',
        zh: '接下来要把圆柱浸得更深（d = 10 cm）：那时它完全在水下，顶面在水面以下 2 cm。浮力会怎样？',
        en: 'Next the cylinder will go even deeper (d = 10 cm): it will be completely under water, its top 2 cm below the surface. What happens to the buoyancy?'
      },
      options: [
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['body', 'liq'] },
      text: {
        de: 'Trage auch die Messung für d = 10 cm ein und sieh dir das Diagramm an.',
        zh: '把 d = 10 cm 时的读数也记录下来，看看图像。',
        en: 'Also record the reading for d = 10 cm and look at the graph.'
      },
      goal: s => s.records.some(r => r.body === 'alu' && r.liq === 'water' && r.d === 10),
      done: {
        de: 'Wieder 1,67 N, also F<sub>A</sub> = 0,98 N. Sobald der Körper ganz untergetaucht ist, hängt der Auftrieb **nicht mehr von der Tiefe** ab – im Diagramm wird die Linie waagerecht.',
        zh: '读数仍然是 1.67 N，所以 F<sub>A</sub> = 0.98 N。物体一旦完全浸没，浮力就**与深度无关**了——图像中的线变成水平的。',
        en: 'Again 1.67 N, so F<sub>A</sub> = 0.98 N. As soon as the body is completely under water, the buoyancy **no longer depends on the depth** – the line in the graph becomes horizontal.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['body', 'liq', 'record'] },
      text: {
        de: 'Sieh dir die ml-Skala am Becherglas an: Taucht der Zylinder ganz ein, steigt das Wasser um **100 ml** – der Körper verdrängt sein eigenes Volumen. 100 cm³ Wasser haben die Masse 100 g und die Gewichtskraft **0,98 N**. Das ist genau der Auftrieb!\n\nDas ist das **Gesetz des Archimedes**:\n\n*Die Auftriebskraft ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit.*\n\n<span class="formula">F<sub>A</sub> = ρ<sub>Fl</sub> · V<sub>verdrängt</sub> · g</span>\n\nWoher kommt der Auftrieb? Der Druck im Wasser wächst mit der Tiefe. Auf die Unterseite des Körpers drückt das Wasser stärker nach oben als auf die Oberseite nach unten. Das schauen wir uns in der nächsten Lektion genauer an.',
        zh: '看看烧杯上的毫升刻度：圆柱完全浸没时，水面升高了 **100 ml**——物体排开了与自身体积相同的水。100 cm³ 水的质量是 100 g，重力是 **0.98 N**。这正好就是浮力！\n\n这就是**阿基米德原理**：\n\n*浮力的大小等于物体排开的液体所受的重力。*\n\n<span class="formula">F<sub>A</sub> = ρ<sub>液</sub> · V<sub>排</sub> · g</span>\n\n浮力是从哪里来的？水中的压强随深度增大。水向上压物体底面的力，比向下压顶面的力更大。下一课我们会仔细研究这一点。',
        en: 'Look at the ml scale on the beaker: when the cylinder is fully under, the water rises by **100 ml** – the body displaces its own volume. 100 cm³ of water has a mass of 100 g and a weight of **0.98 N**. That is exactly the buoyancy!\n\nThis is **Archimedes\' principle**:\n\n*The buoyant force equals the weight of the displaced liquid.*\n\n<span class="formula">F<sub>A</sub> = ρ<sub>liquid</sub> · V<sub>displaced</sub> · g</span>\n\nWhere does the buoyancy come from? The pressure in water grows with depth. The water pushes up on the underside of the body more strongly than it pushes down on the top. We will look at this more closely in the next lesson.'
      }
    },
    {
      type: 'predict',
      sim: { body: 'iron', d: 0, locked: ['body', 'liq', 'd', 'record'] },
      text: {
        de: 'Jetzt hängt ein Eisenzylinder mit dem **gleichen Volumen** (100 cm³) am Kraftmesser. Er ist fast dreimal so schwer wie der aus Aluminium. Wie groß ist sein Auftrieb im Wasser?',
        zh: '现在测力计下挂的是一个**体积相同**（100 cm³）的铁圆柱，它几乎是铝圆柱的三倍重。它在水中受到的浮力有多大？',
        en: 'Now an iron cylinder with the **same volume** (100 cm³) hangs on the balance. It is almost three times as heavy as the aluminium one. How large is its buoyancy in water?'
      },
      options: [
        { de: 'Genauso groß wie beim Aluminium', zh: '和铝圆柱一样大', en: 'Just as large as for the aluminium' },
        { de: 'Fast dreimal so groß', zh: '几乎是三倍', en: 'Almost three times as large' },
        { de: 'Kleiner, weil Eisen schwerer ist', zh: '更小，因为铁更重', en: 'Smaller, because iron is heavier' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['body', 'liq'] },
      text: {
        de: 'Miss den Eisenzylinder in Luft (d = 0) und ganz eingetaucht und trage beide Werte ein.',
        zh: '测量铁圆柱在空气中（d = 0）和完全浸没时的读数，并记录这两个值。',
        en: 'Measure the iron cylinder in air (d = 0) and fully under water and record both values.'
      },
      goal: s => s.records.some(r => r.body === 'iron' && r.liq === 'water' && r.d === 0) && s.records.some(r => r.body === 'iron' && r.liq === 'water' && r.d >= 8),
      done: {
        de: 'G = 7,75 N, eingetaucht 6,77 N: F<sub>A</sub> = 0,98 N – genau wie beim Aluminium. Der Auftrieb hängt **nicht vom Material** des Körpers ab, sondern nur von seinem verdrängten Volumen. (Ein Aluminiumzylinder mit 200 cm³ hätte doppelt so viel Auftrieb: 1,96 N.)',
        zh: 'G = 7.75 N，浸没后 6.77 N：F<sub>A</sub> = 0.98 N——和铝圆柱完全一样。浮力**与物体的材料无关**，只取决于它排开的体积。（一个 200 cm³ 的铝圆柱受到的浮力是两倍：1.96 N。）',
        en: 'G = 7.75 N, under water 6.77 N: F<sub>A</sub> = 0.98 N – exactly as for the aluminium. The buoyancy does **not depend on the material** of the body, only on the volume it displaces. (An aluminium cylinder of 200 cm³ would have twice the buoyancy: 1.96 N.)'
      }
    },
    {
      type: 'predict',
      sim: { body: 'alu', liq: 'salt', d: 0, locked: ['body', 'liq', 'd', 'record'] },
      text: {
        de: 'Der Aluminiumzylinder wird gleich in **Salzwasser** (ρ = 1,2 g/cm³) getaucht. Wie ändert sich der Auftrieb gegenüber Wasser?',
        zh: '接下来要把铝圆柱浸入**盐水**中（ρ = 1.2 g/cm³）。和在水中相比，浮力怎样变化？',
        en: 'The aluminium cylinder is about to be dipped into **salt water** (ρ = 1.2 g/cm³). How does the buoyancy change compared with water?'
      },
      options: [
        { de: 'Er wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { body: 'alu', locked: ['body'] },
      text: {
        de: 'Tauche den Aluminiumzylinder ganz in **Salzwasser** und in **Spiritus** (ρ = 0,8 g/cm³) und trage beide Messungen ein.',
        zh: '把铝圆柱分别完全浸入**盐水**和**酒精**（ρ = 0.8 g/cm³）中，记录两次的读数。',
        en: 'Dip the aluminium cylinder fully into **salt water** and into **spirit** (ρ = 0.8 g/cm³) and record both readings.'
      },
      goal: s => ['salt', 'spirit'].every(l => s.records.some(r => r.body === 'alu' && r.liq === l && r.d >= 8)),
      done: {
        de: 'Im Salzwasser ist F<sub>A</sub> = 1,18 N, im Spiritus nur 0,79 N. Je größer die **Dichte der Flüssigkeit**, desto größer der Auftrieb. Deshalb kann man im Toten Meer so leicht auf dem Wasser liegen.',
        zh: '在盐水中 F<sub>A</sub> = 1.18 N，在酒精中只有 0.79 N。**液体的密度**越大，浮力越大。所以人在死海里可以轻松地躺在水面上。',
        en: 'In salt water F<sub>A</sub> = 1.18 N, in spirit only 0.79 N. The greater the **density of the liquid**, the greater the buoyancy. That is why you can lie on the water so easily in the Dead Sea.'
      }
    },
    {
      type: 'predict',
      sim: { body: 'wood', liq: 'water', d: 0, locked: ['body', 'liq', 'd', 'record'] },
      text: {
        de: 'Jetzt hängt ein Holzzylinder (100 cm³, nur 60 g, G = 0,59 N) am Kraftmesser. Was passiert, wenn man das Becherglas immer weiter anhebt?',
        zh: '现在测力计下挂的是一个木圆柱（100 cm³，只有 60 g，G = 0.59 N）。如果把烧杯不断升高，会发生什么？',
        en: 'Now a wooden cylinder (100 cm³, only 60 g, G = 0.59 N) hangs on the balance. What happens if the beaker is raised further and further?'
      },
      options: [
        { de: 'Irgendwann zeigt der Kraftmesser 0 – das Holz schwimmt.', zh: '到某一时刻测力计读数变为 0——木块漂浮起来。', en: 'At some point the balance shows 0 – the wood floats.' },
        { de: 'Das Holz geht ganz unter, wie das Aluminium.', zh: '木块会完全沉入水中，和铝块一样。', en: 'The wood goes completely under, like the aluminium.' },
        { de: 'Der Kraftmesser zeigt immer 0,59 N.', zh: '测力计的读数始终是 0.59 N。', en: 'The balance always shows 0.59 N.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['body', 'liq'] },
      text: {
        de: 'Hebe das Becherglas langsam an, bis der Kraftmesser **0 N** zeigt, und trage diesen Wert ein. Hebe es dann noch weiter an und beobachte den Faden.',
        zh: '慢慢升高烧杯，直到测力计读数为 **0 N**，记录这个值。然后继续升高烧杯，观察细线。',
        en: 'Raise the beaker slowly until the balance shows **0 N**, and record this value. Then raise it further and watch the thread.'
      },
      goal: s => s.records.some(r => r.body === 'wood' && r.liq === 'water' && r.F === 0),
      done: {
        de: 'Ab d = 4,8 cm ist der Auftrieb so groß wie die Gewichtskraft (0,59 N): Das Holz **schwimmt**. Hebt man das Glas weiter an, steigt es einfach mit, und der Faden wird locker. Das Holz verdrängt dabei 60 cm³ Wasser – genau 60 g, so viel wie es selbst wiegt.',
        zh: '从 d = 4.8 cm 开始，浮力等于重力（0.59 N）：木块**漂浮**了。再升高烧杯，它就随着水面一起上升，细线也松了。这时木块排开 60 cm³ 的水——正好 60 g，等于它自身的质量。',
        en: 'From d = 4.8 cm on, the buoyancy is as large as the weight (0.59 N): the wood **floats**. If you raise the beaker further, it simply rises with it and the thread goes slack. The wood then displaces 60 cm³ of water – exactly 60 g, as much as it weighs itself.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Sinken, Schweben, Steigen, Schwimmen** – entscheidend ist, wie die Dichte des Körpers zur Dichte der Flüssigkeit steht:\n\n<table><tr><th>Dichte</th><th>ganz eingetaucht</th><th>der Körper …</th></tr><tr><td>ρ<sub>K</sub> > ρ<sub>Fl</sub></td><td>F<sub>A</sub> < G</td><td>sinkt (Aluminium, Eisen)</td></tr><tr><td>ρ<sub>K</sub> = ρ<sub>Fl</sub></td><td>F<sub>A</sub> = G</td><td>schwebt (U-Boot, Fisch)</td></tr><tr><td>ρ<sub>K</sub> &lt; ρ<sub>Fl</sub></td><td>F<sub>A</sub> > G</td><td>steigt auf und schwimmt (Holz)</td></tr></table>\n\nEin Schiff aus Stahl schwimmt, weil es hohl ist: Seine mittlere Dichte (Stahl und Luft zusammen) ist kleiner als die von Wasser. Ein U-Boot flutet Tanks mit Wasser, um zu sinken, und drückt sie mit Pressluft leer, um aufzusteigen.',
        zh: '**下沉、悬浮、上浮、漂浮**——关键在于物体的密度和液体的密度哪个大：\n\n<table><tr><th>密度</th><th>完全浸没时</th><th>物体……</th></tr><tr><td>ρ<sub>物</sub> > ρ<sub>液</sub></td><td>F<sub>A</sub> < G</td><td>下沉（铝、铁）</td></tr><tr><td>ρ<sub>物</sub> = ρ<sub>液</sub></td><td>F<sub>A</sub> = G</td><td>悬浮（潜水艇、鱼）</td></tr><tr><td>ρ<sub>物</sub> &lt; ρ<sub>液</sub></td><td>F<sub>A</sub> > G</td><td>上浮，最后漂浮（木头）</td></tr></table>\n\n钢铁做的轮船能浮在水面上，是因为它是空心的：它的平均密度（钢和空气合在一起）比水小。潜水艇向水舱里注水就会下沉，用压缩空气把水排出就会上浮。',
        en: '**Sinking, hovering, rising, floating** – what matters is how the density of the body compares with the density of the liquid:\n\n<table><tr><th>Density</th><th>fully under</th><th>the body …</th></tr><tr><td>ρ<sub>body</sub> > ρ<sub>liquid</sub></td><td>F<sub>A</sub> < G</td><td>sinks (aluminium, iron)</td></tr><tr><td>ρ<sub>body</sub> = ρ<sub>liquid</sub></td><td>F<sub>A</sub> = G</td><td>hovers (submarine, fish)</td></tr><tr><td>ρ<sub>body</sub> &lt; ρ<sub>liquid</sub></td><td>F<sub>A</sub> > G</td><td>rises and floats (wood)</td></tr></table>\n\nA steel ship floats because it is hollow: its average density (steel and air together) is smaller than that of water. A submarine floods tanks with water to sink and blows them empty with compressed air to rise.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein Körper in einer Flüssigkeit erfährt eine nach oben gerichtete [[auftrieb]]skraft F<sub>A</sub> = G − F (Gewichtskraft minus Anzeige).</li><li>**Archimedes:** F<sub>A</sub> = ρ<sub>Fl</sub> · V<sub>verdrängt</sub> · g – so groß wie die Gewichtskraft der verdrängten Flüssigkeit.</li><li>Der Auftrieb hängt vom eingetauchten Volumen und von der [[dichte]] der Flüssigkeit ab, nicht vom Material und (ganz eingetaucht) nicht von der Tiefe.</li><li>Ist die Dichte des Körpers kleiner als die der Flüssigkeit, schwimmt er.</li></ul>',
        zh: '**小结**\n\n<ul><li>液体中的物体受到竖直向上的[[auftrieb]] F<sub>A</sub> = G − F（重力减去测力计读数）。</li><li>**阿基米德原理：** F<sub>A</sub> = ρ<sub>液</sub> · V<sub>排</sub> · g——等于排开液体所受的重力。</li><li>浮力取决于浸入的体积和液体的[[dichte]]，与物体的材料无关，（完全浸没后）也与深度无关。</li><li>物体的密度比液体小，它就会漂浮。</li></ul>',
        en: '**Summary**\n\n<ul><li>A body in a liquid experiences an upward [[auftrieb]] F<sub>A</sub> = G − F (weight minus reading).</li><li>**Archimedes:** F<sub>A</sub> = ρ<sub>liquid</sub> · V<sub>displaced</sub> · g – as large as the weight of the displaced liquid.</li><li>The buoyancy depends on the volume under the surface and on the [[dichte]] of the liquid, not on the material and (when fully under) not on the depth.</li><li>If the body is less dense than the liquid, it floats.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Stein wiegt in Luft 5,0 N, ganz in Wasser getaucht 3,0 N. Wie groß ist der Auftrieb?', zh: '一块石头在空气中重 5.0 N，完全浸入水中时测力计读数为 3.0 N。浮力是多少？', en: 'A stone weighs 5.0 N in air and 3.0 N fully under water. How large is the buoyancy?' },
          options: [{ de: '2,0 N', zh: '2.0 N', en: '2.0 N' }, { de: '8,0 N', zh: '8.0 N', en: '8.0 N' }, { de: '3,0 N', zh: '3.0 N', en: '3.0 N' }],
          answer: 0,
          explain: { de: 'Der Auftrieb ist die Differenz: F<sub>A</sub> = G − F = 5,0 N − 3,0 N = 2,0 N.', zh: '浮力就是两次示数之差：F<sub>A</sub> = G − F = 5.0 N − 3.0 N = 2.0 N。', en: 'The buoyant force is the difference: F<sub>A</sub> = G − F = 5.0 N − 3.0 N = 2.0 N.' }
        },
        {
          q: { de: 'Wie groß ist der Auftrieb auf einen Körper mit 500 cm³, der ganz in Wasser taucht (g ≈ 10 N/kg)?', zh: '一个 500 cm³ 的物体完全浸没在水中，它受到的浮力是多少（g ≈ 10 N/kg）？', en: 'How large is the buoyancy on a 500 cm³ body completely under water (g ≈ 10 N/kg)?' },
          options: [{ de: 'etwa 5 N', zh: '约 5 N', en: 'about 5 N' }, { de: 'etwa 50 N', zh: '约 50 N', en: 'about 50 N' }, { de: 'etwa 0,5 N', zh: '约 0.5 N', en: 'about 0.5 N' }],
          answer: 0,
          explain: { de: 'Archimedes: F<sub>A</sub> ist die Gewichtskraft des verdrängten Wassers. 500 cm³ Wasser haben 500 g = 0,5 kg, also F<sub>A</sub> ≈ 0,5 kg · 10 N/kg = 5 N.', zh: '阿基米德原理：F<sub>A</sub> 等于排开的水的重力。500 cm³ 水的质量是 500 g = 0.5 kg，所以 F<sub>A</sub> ≈ 0.5 kg × 10 N/kg = 5 N。', en: 'Archimedes: F<sub>A</sub> is the weight of the displaced water. 500 cm³ of water has 500 g = 0.5 kg, so F<sub>A</sub> ≈ 0.5 kg × 10 N/kg = 5 N.' }
        },
        {
          q: { de: 'Eine Kerze (ρ = 0,9 g/cm³) wird in Wasser gelegt. Was passiert?', zh: '把一支蜡烛（ρ = 0.9 g/cm³）放进水里。会发生什么？', en: 'A candle (ρ = 0.9 g/cm³) is put into water. What happens?' },
          options: [{ de: 'Sie schwimmt, fast ganz eingetaucht.', zh: '漂浮，几乎整个浸在水里。', en: 'It floats, almost completely under water.' }, { de: 'Sie sinkt auf den Boden.', zh: '沉到底部。', en: 'It sinks to the bottom.' }, { de: 'Sie schwimmt fast ganz über dem Wasser.', zh: '漂浮，几乎整个露出水面。', en: 'It floats almost completely above the water.' }],
          answer: 0,
          explain: { de: 'Wachs ist etwas weniger dicht als Wasser, also schwimmt die Kerze. Sie taucht so tief ein, bis das verdrängte Wasser so schwer ist wie sie selbst – bei 0,9 g/cm³ sind das 90 % ihres Volumens.', zh: '蜡的密度比水略小，所以蜡烛会浮起来。它会浸入到排开的水和它自身一样重为止——密度 0.9 g/cm³ 时，浸入体积是 90%。', en: 'Wax is a little less dense than water, so the candle floats. It sinks in until the displaced water weighs as much as the candle – at 0.9 g/cm³ that is 90 % of its volume.' }
        },
        {
          q: { de: 'Warum schwimmt ein Schiff aus Stahl?', zh: '钢铁做的轮船为什么能浮在水面上？', en: 'Why does a steel ship float?' },
          options: [{ de: 'Es ist hohl; seine mittlere Dichte ist kleiner als die von Wasser.', zh: '它是空心的，平均密度比水小。', en: 'It is hollow; its average density is smaller than that of water.' }, { de: 'Stahl ist leichter als Wasser.', zh: '钢比水轻。', en: 'Steel is lighter than water.' }, { de: 'Der Motor hält es oben.', zh: '发动机把它托在水面上。', en: 'The engine keeps it up.' }],
          answer: 0,
          explain: { de: 'Stahl allein (7,9 g/cm³) würde sinken. Ein Schiff ist aber hohl und enthält viel Luft. Seine mittlere Dichte – Gesamtmasse durch Gesamtvolumen – ist kleiner als die von Wasser, deshalb verdrängt es genug Wasser, um zu schwimmen.', zh: '钢本身（7.9 g/cm³）会下沉。但船是空心的，里面有很多空气。它的平均密度——总质量除以总体积——小于水的密度，所以它能排开足够多的水而浮起来。', en: 'Steel alone (7.9 g/cm³) would sink. But a ship is hollow and contains a lot of air. Its average density – total mass divided by total volume – is smaller than that of water, so it displaces enough water to float.' }
        }
      ]
    }
  ]
});
