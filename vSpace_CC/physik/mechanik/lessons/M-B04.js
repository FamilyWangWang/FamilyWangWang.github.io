/* M-B04 · Die Dichte / 密度 / Density */
Lab.lesson({
  id: 'M-B04',
  requires: ['sims/density.js', { src: 'sims/density3d.js', module: true }],
  sim: () => Sims.density3d({ sel: 'alu1' }),
  steps: [
    {
      type: 'explain',
      sim: { sel: 'alu1', onScale: null, inCyl: null, pin: false, meas: {}, records: [], locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: '„Eisen ist schwerer als Aluminium.“ Stimmt das? Ein großer Aluminiumtopf ist doch schwerer als ein kleiner Eisennagel!\n\nDer Satz ergibt nur Sinn, wenn man **gleich große** Körper vergleicht. Auf dem Tisch liegen Körper aus verschiedenen [[stoff]]en: Aluminium, Eisen, Holz, ein Stein und ein geheimnisvoller **Körper X**. Dazu gibt es eine Waage und einen [[messzylinder]] mit 50 ml Wasser.',
        zh: '“铁比铝重。”这句话对吗？一个大铝锅明明比一根小铁钉重！\n\n只有比较**同样大小**的物体，这句话才有意义。桌上放着用不同[[stoff]]做成的物体：铝、铁、木头、一块石头，还有一个神秘的**物体 X**。另外还有一台电子秤和一个装着 50 ml 水的[[messzylinder]]。',
        en: '"Iron is heavier than aluminium." Is that true? A big aluminium pot is surely heavier than a small iron nail!\n\nThe sentence only makes sense if you compare bodies **of the same size**. On the table there are bodies made of different [[stoff]]s: aluminium, iron, wood, a stone and a mysterious **body X**. There is also a balance and a [[messzylinder]] with 50 ml of water.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: 'Der kleine Aluminium- und der kleine Eisenkörper sind **genau gleich groß** (je 10 cm³). Welcher hat die größere Masse?',
        zh: '小铝块和小铁块的**大小完全一样**（都是 10 cm³）。哪一个的质量更大？',
        en: 'The small aluminium body and the small iron body are **exactly the same size** (10 cm³ each). Which has the larger mass?'
      },
      options: [
        { de: 'Der Eisenkörper', zh: '铁块', en: 'The iron body' },
        { de: 'Der Aluminiumkörper', zh: '铝块', en: 'The aluminium body' },
        { de: 'Beide gleich – sie sind ja gleich groß.', zh: '一样——它们一样大嘛。', en: 'Both the same – they are the same size.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['cyl', 'pin', 'record'] },
      text: {
        de: 'Stelle den **kleinen Aluminiumkörper** auf die Waage: Klicke im 3D-Bild auf ihn (oder wähle ihn aus und drücke „Auf die Waage“).',
        zh: '把**小铝块**放到电子秤上：在 3D 画面里点击它（或者选中它，再点“放到秤上”）。',
        en: 'Put the **small aluminium body** on the balance: click it in the 3D view (or select it and press "On the balance").'
      },
      goal: s => s.onScale === 'alu1',
      done: {
        de: 'Die Waage zeigt **27,0 g**.',
        zh: '电子秤显示 **27.0 g**。',
        en: 'The balance shows **27.0 g**.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['cyl', 'pin', 'record'] },
      text: {
        de: 'Stelle jetzt den **kleinen Eisenkörper** auf die Waage.',
        zh: '现在把**小铁块**放到电子秤上。',
        en: 'Now put the **small iron body** on the balance.'
      },
      goal: s => s.onScale === 'iron1',
      done: {
        de: '**79,0 g** – fast dreimal so viel wie Aluminium, obwohl beide gleich groß sind. Wie viel Masse in einem Körper steckt, hängt also nicht nur von seiner Größe ab, sondern auch vom **Stoff**.',
        zh: '**79.0 g**——几乎是铝块的三倍，虽然两个一样大。可见物体的质量不仅和它的大小有关，还和它是什么**物质**做的有关。',
        en: '**79.0 g** – almost three times as much as aluminium, although both are the same size. So how much mass a body has depends not only on its size but also on the **substance**.'
      }
    },
    {
      type: 'explain',
      sim: { onScale: null, inCyl: null, locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: 'Die Größe eines Körpers ist sein [[volumen]] **V**. Bei einem Würfel kann man es ausrechnen. Für jede Form klappt aber die [[differenzmethode]]:\n\n<ol><li>Im Messzylinder steht Wasser: V<sub>1</sub> = 50 ml.</li><li>Den Körper ganz eintauchen. Er verdrängt Wasser, der Wasserspiegel steigt auf V<sub>2</sub>.</li><li>Volumen des Körpers: <b>V = V<sub>2</sub> − V<sub>1</sub></b>.</li></ol>\n\nDabei gilt: **1 ml = 1 cm³**. Lies auf Augenhöhe mit dem Wasserspiegel ab.',
        zh: '物体的大小就是它的[[volumen]] **V**。正方体的体积可以算出来，但不管什么形状都可以用[[differenzmethode]]：\n\n<ol><li>量筒里有水：V<sub>1</sub> = 50 ml。</li><li>把物体完全浸入水中。它会排开水，水面升到 V<sub>2</sub>。</li><li>物体的体积：<b>V = V<sub>2</sub> − V<sub>1</sub></b>。</li></ol>\n\n其中 **1 ml = 1 cm³**。读数时眼睛要和水面相平。',
        en: 'The size of a body is its [[volumen]] **V**. For a cube you can calculate it. But for any shape the [[differenzmethode]] works:\n\n<ol><li>The cylinder holds water: V<sub>1</sub> = 50 ml.</li><li>Fully immerse the body. It pushes water aside and the level rises to V<sub>2</sub>.</li><li>Volume of the body: <b>V = V<sub>2</sub> − V<sub>1</sub></b>.</li></ol>\n\nHere **1 ml = 1 cm³**. Read the scale with your eyes level with the water.'
      }
    },
    {
      type: 'task',
      sim: { sel: 'alu1', onScale: 'alu1', locked: ['pin', 'record'] },
      text: {
        de: 'Der kleine Aluminiumkörper steht auf der Waage. Klicke ihn noch einmal an – dann kommt er in den Messzylinder. Lies den Wasserstand ab.',
        zh: '小铝块在电子秤上。再点击它一次，它就会被放进量筒。读出水面的刻度。',
        en: 'The small aluminium body is on the balance. Click it once more – it goes into the measuring cylinder. Read the water level.'
      },
      goal: s => s.inCyl === 'alu1',
      done: {
        de: 'Das Wasser steigt von 50 ml auf **60 ml**. Also ist V = 60 ml − 50 ml = **10 cm³**.',
        zh: '水面从 50 ml 升到 **60 ml**。所以 V = 60 ml − 50 ml = **10 cm³**。',
        en: 'The water rises from 50 ml to **60 ml**. So V = 60 ml − 50 ml = **10 cm³**.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['pin'] },
      text: {
        de: 'Jetzt hast du Masse und Volumen des kleinen Aluminiumkörpers: Drücke **„Messwerte eintragen“**. Miss dann auch den **großen Aluminiumkörper** (Waage, dann Messzylinder) und trage ihn ein.',
        zh: '现在你已经有了小铝块的质量和体积：点**“记录这组数据”**。然后同样测出**大铝块**（先秤，再放进量筒）并记录。',
        en: 'Now you have the mass and volume of the small aluminium body: press **"Record values"**. Then measure the **large aluminium body** as well (balance, then cylinder) and record it.'
      },
      goal: s => ['alu1', 'alu2'].every(k => s.records.some(r => r.key === k)),
      done: {
        de: 'Der große Körper hat das **doppelte Volumen** (20 cm³) und die **doppelte Masse** (54 g). Der Quotient m / V ist bei beiden gleich: 27 g : 10 cm³ = 54 g : 20 cm³ = **2,7 g/cm³**.',
        zh: '大铝块的**体积是两倍**（20 cm³），**质量也是两倍**（54 g）。两者的 m / V 相同：27 g ÷ 10 cm³ = 54 g ÷ 20 cm³ = **2.7 g/cm³**。',
        en: 'The large body has **double the volume** (20 cm³) and **double the mass** (54 g). The quotient m / V is the same for both: 27 g ÷ 10 cm³ = 54 g ÷ 20 cm³ = **2.7 g/cm³**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: 'Der Quotient aus Masse und Volumen heißt [[dichte]] **ρ** (griechisch „rho“):\n\n<span class="formula">ρ = m / V</span>\n\nEinheit: g/cm³ (oder kg/m³; 1 g/cm³ = 1000 kg/m³). Die Dichte gehört zum **Stoff**, nicht zum Körper: Jeder Aluminiumkörper hat 2,7 g/cm³ – egal wie groß.\n\n<table class="meter-table"><tr><th>Stoff</th><th>ρ in g/cm³</th></tr><tr><td>Holz</td><td>0,4 … 0,8</td></tr><tr><td>Wasser</td><td>1,0</td></tr><tr><td>Aluminium</td><td>2,7</td></tr><tr><td>Eisen</td><td>7,9</td></tr><tr><td>Kupfer</td><td>8,9</td></tr><tr><td>Blei</td><td>11,3</td></tr><tr><td>Gold</td><td>19,3</td></tr></table>',
        zh: '质量和体积的比值叫做[[dichte]] **ρ**（希腊字母，读作“rho”）：\n\n<span class="formula">ρ = m / V</span>\n\n单位：g/cm³（或 kg/m³；1 g/cm³ = 1000 kg/m³）。密度属于**物质**，而不属于某一个物体：任何铝块的密度都是 2.7 g/cm³，不管它多大。\n\n<table class="meter-table"><tr><th>物质</th><th>ρ（g/cm³）</th></tr><tr><td>木头</td><td>0.4 … 0.8</td></tr><tr><td>水</td><td>1.0</td></tr><tr><td>铝</td><td>2.7</td></tr><tr><td>铁</td><td>7.9</td></tr><tr><td>铜</td><td>8.9</td></tr><tr><td>铅</td><td>11.3</td></tr><tr><td>金</td><td>19.3</td></tr></table>',
        en: 'The quotient of mass and volume is called [[dichte]] **ρ** (Greek "rho"):\n\n<span class="formula">ρ = m / V</span>\n\nUnit: g/cm³ (or kg/m³; 1 g/cm³ = 1000 kg/m³). Density belongs to the **substance**, not to the body: every aluminium body has 2.7 g/cm³ – no matter how big.\n\n<table class="meter-table"><tr><th>Substance</th><th>ρ in g/cm³</th></tr><tr><td>wood</td><td>0.4 … 0.8</td></tr><tr><td>water</td><td>1.0</td></tr><tr><td>aluminium</td><td>2.7</td></tr><tr><td>iron</td><td>7.9</td></tr><tr><td>copper</td><td>8.9</td></tr><tr><td>lead</td><td>11.3</td></tr><tr><td>gold</td><td>19.3</td></tr></table>'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: 'Der große Eisenkörper hat 20 cm³. Welche Masse erwartest du?',
        zh: '大铁块的体积是 20 cm³。你预计它的质量是多少？',
        en: 'The large iron body has 20 cm³. What mass do you expect?'
      },
      options: [
        { de: 'etwa 158 g', zh: '大约 158 g', en: 'about 158 g' },
        { de: 'etwa 79 g', zh: '大约 79 g', en: 'about 79 g' },
        { de: 'etwa 54 g', zh: '大约 54 g', en: 'about 54 g' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['pin'] },
      text: {
        de: 'Miss und trage **beide Eisenkörper** ein. Vergleiche im Diagramm die Linien von Aluminium und Eisen.',
        zh: '测量并记录**两个铁块**。在图像中比较铝和铁的两条直线。',
        en: 'Measure and record **both iron bodies**. Compare the lines for aluminium and iron in the graph.'
      },
      goal: s => ['iron1', 'iron2'].every(k => s.records.some(r => r.key === k)),
      done: {
        de: 'Eisen: 79 g : 10 cm³ = 158 g : 20 cm³ = **7,9 g/cm³**. Im m-V-Diagramm liegen die Punkte eines Stoffs auf einer **Geraden durch den Ursprung** (m ist proportional zu V). Je **steiler** die Gerade, desto **größer die Dichte**.',
        zh: '铁：79 g ÷ 10 cm³ = 158 g ÷ 20 cm³ = **7.9 g/cm³**。在 m-V 图像中，同一种物质的点都落在一条**过原点的直线**上（m 与 V 成正比）。直线越**陡**，**密度越大**。',
        en: 'Iron: 79 g ÷ 10 cm³ = 158 g ÷ 20 cm³ = **7.9 g/cm³**. In the m–V graph the points of one substance lie on a **straight line through the origin** (m is proportional to V). The **steeper** the line, the **greater the density**.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['pin', 'record'] },
      text: {
        de: 'Jetzt der **Holzkörper** (20 cm³). Lege ihn in den Messzylinder. Was beobachtest du?',
        zh: '现在轮到**木块**（20 cm³）。把它放进量筒。你观察到了什么？',
        en: 'Now the **wooden body** (20 cm³). Put it into the measuring cylinder. What do you observe?'
      },
      goal: s => s.inCyl === 'wood',
      done: {
        de: 'Das Holz **schwimmt**. Das Wasser steigt nur auf 62 ml – das wären bloß 12 cm³, obwohl der Körper 20 cm³ groß ist. Ein Teil ragt aus dem Wasser und verdrängt nichts.',
        zh: '木块**浮**在水面上。水面只升到 62 ml——算出来只有 12 cm³，而木块实际有 20 cm³。露出水面的那部分没有排开水。',
        en: 'The wood **floats**. The water only rises to 62 ml – that would be just 12 cm³, although the body is 20 cm³. Part of it sticks out of the water and displaces nothing.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Drücke das Holz mit der **Nadel** ganz unter Wasser (Schalter, oder klicke im 3D-Bild auf die Nadel). Wiege es auch und trage den Holzkörper ein.',
        zh: '用**细针**把木块完全压入水中（用开关，或者在 3D 画面里点击细针）。再称出它的质量，然后记录木块的数据。',
        en: 'Push the wood fully under water with the **needle** (switch, or click the needle in the 3D view). Weigh it as well and record the wooden body.'
      },
      goal: s => s.records.some(r => r.key === 'wood' && Math.abs(r.V - 20) < 0.5),
      done: {
        de: 'Mit der Nadel: 70 ml − 50 ml = **20 cm³**. Holz: 12 g : 20 cm³ = **0,6 g/cm³** – weniger als Wasser (1,0 g/cm³). Deshalb schwimmt es. Stoffe mit größerer Dichte als Wasser gehen unter.',
        zh: '用细针压下去后：70 ml − 50 ml = **20 cm³**。木头：12 g ÷ 20 cm³ = **0.6 g/cm³**——比水（1.0 g/cm³）小，所以它会浮起来。密度比水大的物质会下沉。',
        en: 'With the needle: 70 ml − 50 ml = **20 cm³**. Wood: 12 g ÷ 20 cm³ = **0.6 g/cm³** – less than water (1.0 g/cm³). That is why it floats. Substances denser than water sink.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Detektiv-Aufgabe: Bestimme die Dichte von **Körper X** (er ist lackiert, man sieht den Stoff nicht). Trage ihn ein.',
        zh: '侦探任务：测出**物体 X** 的密度（它被涂了漆，看不出是什么材料）。把它记进表格。',
        en: 'Detective task: find the density of **body X** (it is painted, so you cannot see the substance). Record it.'
      },
      goal: s => s.records.some(r => r.key === 'x'),
      done: {
        de: 'Körper X: m = 134 g, V = 65 ml − 50 ml = 15 cm³, also ρ = 134 g : 15 cm³ ≈ **8,9 g/cm³**. Merk dir die Zahl – aus welchem Stoff X besteht, fragt dich das Quiz am Ende.',
        zh: '物体 X：m = 134 g，V = 65 ml − 50 ml = 15 cm³，所以 ρ = 134 g ÷ 15 cm³ ≈ **8.9 g/cm³**。记住这个数——X 是什么物质做的，最后的小测验会问你。',
        en: 'Body X: m = 134 g, V = 65 ml − 50 ml = 15 cm³, so ρ = 134 g ÷ 15 cm³ ≈ **8.9 g/cm³**. Remember this number – the quiz at the end asks what X is made of.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[dichte]] gibt an, wie viel Masse in 1 cm³ eines Stoffes steckt: **ρ = m / V**.</li><li>Sie ist eine Eigenschaft des **Stoffes** – daran kann man Stoffe erkennen.</li><li>Volumen beliebiger Körper: [[differenzmethode]] im Messzylinder (1 ml = 1 cm³). Schwimmende Körper ganz untertauchen!</li><li>ρ kleiner als 1 g/cm³ → schwimmt in Wasser, ρ größer → geht unter.</li></ul>\n\nProbiere frei aus: Welche Dichte hat der **Stein**?',
        zh: '**小结**\n\n<ul><li>[[dichte]]表示 1 cm³ 的某种物质有多少质量：**ρ = m / V**。</li><li>密度是**物质**的特性——可以用它来鉴别物质。</li><li>任意形状物体的体积：用量筒和[[differenzmethode]]测（1 ml = 1 cm³）。浮在水面的物体要完全压入水中！</li><li>ρ 小于 1 g/cm³ → 在水中浮起；ρ 更大 → 下沉。</li></ul>\n\n自由尝试一下：那块**石头**的密度是多少？',
        en: '**Summary**\n\n<ul><li>The [[dichte]] tells how much mass there is in 1 cm³ of a substance: **ρ = m / V**.</li><li>It is a property of the **substance** – you can use it to identify substances.</li><li>Volume of any body: [[differenzmethode]] in the measuring cylinder (1 ml = 1 cm³). Push floating bodies fully under!</li><li>ρ less than 1 g/cm³ → floats in water, ρ greater → sinks.</li></ul>\n\nTry freely: what is the density of the **stone**?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Körper X hatte ρ ≈ 8,9 g/cm³. Aus welchem Stoff besteht er?', zh: '物体 X 的密度 ρ ≈ 8.9 g/cm³。它是什么物质做的？', en: 'Body X had ρ ≈ 8.9 g/cm³. What substance is it made of?' },
          options: [{ de: 'Kupfer', zh: '铜', en: 'copper' }, { de: 'Eisen', zh: '铁', en: 'iron' }, { de: 'Gold', zh: '金', en: 'gold' }, { de: 'Blei', zh: '铅', en: 'lead' }],
          answer: 0,
          explain: { de: 'Kupfer hat 8,9 g/cm³. Die Dichte verrät den Stoff, auch wenn er lackiert ist.', zh: '铜的密度是 8.9 g/cm³。即使表面涂了漆，密度也能暴露它是什么物质。', en: 'Copper has 8.9 g/cm³. The density gives the substance away even when it is painted.' }
        },
        {
          q: { de: 'Ein Aluminiumklotz hat 100 cm³ (ρ = 2,7 g/cm³). Welche Masse hat er?', zh: '一个铝块的体积是 100 cm³（ρ = 2.7 g/cm³）。它的质量是多少？', en: 'An aluminium block has 100 cm³ (ρ = 2.7 g/cm³). What is its mass?' },
          options: [{ de: '270 g', zh: '270 g', en: '270 g' }, { de: '27 g', zh: '27 g', en: '27 g' }, { de: '37 g', zh: '37 g', en: '37 g' }],
          answer: 0,
          explain: { de: 'm = ρ · V = 2,7 g/cm³ · 100 cm³ = 270 g', zh: 'm = ρ · V = 2.7 g/cm³ × 100 cm³ = 270 g', en: 'm = ρ · V = 2.7 g/cm³ · 100 cm³ = 270 g' }
        },
        {
          q: { de: 'Was ist schwerer: 1 kg Federn oder 1 kg Eisen?', zh: '哪个更重：1 kg 羽毛还是 1 kg 铁？', en: 'Which is heavier: 1 kg of feathers or 1 kg of iron?' },
          options: [{ de: 'Beide gleich – aber die Federn brauchen viel mehr Platz.', zh: '一样重——但羽毛占的体积大得多。', en: 'Both the same – but the feathers take up much more space.' }, { de: 'Das Eisen', zh: '铁', en: 'The iron' }, { de: 'Die Federn', zh: '羽毛', en: 'The feathers' }],
          answer: 0,
          explain: { de: '1 kg ist 1 kg. Federn haben aber eine viel kleinere Dichte als Eisen, deshalb nimmt 1 kg Federn ein viel größeres Volumen ein.', zh: '1 kg 就是 1 kg。但羽毛的密度比铁小得多，所以 1 kg 羽毛的体积要大得多。', en: '1 kg is 1 kg. But feathers have a much smaller density than iron, so 1 kg of feathers takes up a much larger volume.' }
        },
        {
          q: { de: 'Ein „Goldring“ hat 2 cm³ und 21 g. Ist er aus reinem Gold?', zh: '一枚“金戒指”的体积是 2 cm³，质量是 21 g。它是纯金的吗？', en: 'A "gold ring" has 2 cm³ and 21 g. Is it pure gold?' },
          options: [{ de: 'Nein: ρ = 10,5 g/cm³, Gold hätte 19,3 g/cm³.', zh: '不是：ρ = 10.5 g/cm³，金应该是 19.3 g/cm³。', en: 'No: ρ = 10.5 g/cm³, gold would have 19.3 g/cm³.' }, { de: 'Ja, denn er glänzt golden.', zh: '是的，因为它闪着金光。', en: 'Yes, because it shines like gold.' }, { de: 'Das kann man nicht herausfinden.', zh: '这没办法知道。', en: 'There is no way to find out.' }],
          answer: 0,
          explain: { de: 'ρ = m / V = 21 g : 2 cm³ = 10,5 g/cm³. Reines Gold hätte 19,3 g/cm³ – der Ring müsste dann fast 39 g wiegen. Am Glanz erkennt man das nicht.', zh: 'ρ = m / V = 21 g ÷ 2 cm³ = 10.5 g/cm³。纯金的密度是 19.3 g/cm³——那样戒指应重将近 39 g。光看光泽是判断不出来的。', en: 'ρ = m / V = 21 g ÷ 2 cm³ = 10.5 g/cm³. Pure gold would have 19.3 g/cm³ – the ring would then have to weigh almost 39 g. You cannot tell from the shine.' }
        },
        {
          q: { de: 'Welcher Körper schwimmt in Wasser?', zh: '哪个物体会浮在水面上？', en: 'Which body floats in water?' },
          options: [{ de: 'Eine Kerze aus Wachs (ρ = 0,9 g/cm³)', zh: '一根蜡烛（ρ = 0.9 g/cm³）', en: 'A wax candle (ρ = 0.9 g/cm³)' }, { de: 'Ein Glasstopfen (ρ = 2,5 g/cm³)', zh: '一个玻璃瓶塞（ρ = 2.5 g/cm³）', en: 'A glass stopper (ρ = 2.5 g/cm³)' }, { de: 'Eine Eisenschraube (ρ = 7,9 g/cm³)', zh: '一颗铁螺丝（ρ = 7.9 g/cm³）', en: 'An iron screw (ρ = 7.9 g/cm³)' }],
          answer: 0,
          explain: { de: 'Ein massiver Körper schwimmt, wenn seine Dichte kleiner ist als die von Wasser (1,0 g/cm³). Das trifft nur auf Wachs (0,9 g/cm³) zu.', zh: '实心物体的密度小于水的密度（1.0 g/cm³）时会浮起来。只有蜡（0.9 g/cm³）满足这个条件。', en: 'A solid body floats if its density is smaller than that of water (1.0 g/cm³). That is only true for wax (0.9 g/cm³).' }
        }
      ]
    }
  ]
});
