/* vSpace – Fächer / 学科 / subjects.

   Every subject has a folder <dir>/ with its own curriculum.js (fields + lessons, see physik/curriculum.js)
   and its field folders (<dir>/<field>/sims, <dir>/<field>/lessons) plus <dir>/img/ for the home page.
   A subject with status 'soon' only shows up as a teaser card and a greyed-out tab.
   To open a new subject: create <dir>/curriculum.js, add its <script> tag to index.html and lesson.html
   (after subjects.js), set status: 'ready' here and fill in hero / figure. */
window.VSPACE = {
  // Levels are the same for every subject.
  levels: [
    { id: 'A', maxGrade: 6,  grades: '5–6',
      name: { de: 'Einstieg',    zh: '入门', en: 'Starter' },
      gradeLabel: { de: 'Kl. 5–6',   zh: '5–6 年级',   en: 'Years 5–6' } },
    { id: 'B', maxGrade: 8,  grades: '7–8',
      name: { de: 'Grundlagen',  zh: '基础', en: 'Foundations' },
      gradeLabel: { de: 'Kl. 7–8',   zh: '7–8 年级',   en: 'Years 7–8' } },
    { id: 'C', maxGrade: 10, grades: '9–10',
      name: { de: 'Vertiefung',  zh: '进阶', en: 'Intermediate' },
      gradeLabel: { de: 'Kl. 9–10',  zh: '9–10 年级',  en: 'Years 9–10' } },
    { id: 'D', maxGrade: 13, grades: '11–13',
      name: { de: 'Oberstufe',   zh: '高中', en: 'Upper school' },
      gradeLabel: { de: 'Kl. 11–13', zh: '11–13 年级', en: 'Years 11–13' } }
  ],

  subjects: [
    {
      id: 'physik', dir: 'physik', status: 'ready',
      name: { de: 'Physik', zh: '物理', en: 'Physics' },
      lab: { de: 'Physik-Labor', zh: '物理实验室', en: 'Physics Lab' },
      hero: {
        eyebrow: { de: 'Physik · Klasse 5–13', zh: '物理 · 5–13 年级', en: 'Physics · Years 5–13' },
        a: { de: 'Ausprobieren,', zh: '先动手，', en: 'Try it out' },
        b: { de: 'bevor man es glaubt.', zh: '再相信。', en: 'before you believe it.' },
        lede: { de: '{n} Versuche an einem Labortisch in 3D – erst vorhersagen, dann messen, dann verstehen.',
                zh: '{n} 个 3D 实验台上的实验——先预测，再测量，后理解。',
                en: '{n} experiments on a 3D lab bench – predict first, then measure, then understand.' }
      },
      figure: { img: 'physik/img/hero.jpg', lesson: 'O-D05',
                caption: { de: 'Abb. 1 — Drei Polarisationsfilter', zh: '图 1 — 三片偏振片', en: 'Fig. 1 — Three polarising filters' } },
      teaser: { de: 'Stromkreise, Licht, Kräfte, Wärme, Wellen, Atome und Quanten – {n} Versuche in 3D',
                zh: '电路、光、力、热、波、原子和量子——{n} 个 3D 实验',
                en: 'Circuits, light, forces, heat, waves, atoms and quanta – {n} experiments in 3D' }
    },
    {
      id: 'mathe', dir: 'mathe', status: 'ready',
      name: { de: 'Mathematik', zh: '数学', en: 'Maths' },
      lab: { de: 'Mathe-Labor', zh: '数学实验室', en: 'Maths Lab' },
      hero: {
        eyebrow: { de: 'Mathematik · Klasse 5–13', zh: '数学 · 5–13 年级', en: 'Maths · Years 5–13' },
        a: { de: 'Erst anfassen,', zh: '先摸一摸，', en: 'Touch it first,' },
        b: { de: 'dann rechnen.', zh: '再算一算。', en: 'then calculate.' },
        lede: { de: 'Körper falten und füllen, würfeln und zählen – {n} Versuche in 3D, bei denen man die Mathematik sieht, bevor man sie ausrechnet.',
                zh: '折叠和灌满立体，掷骰子和计数——{n} 个 3D 实验，先看见数学，再把它算出来。',
                en: 'Fold and fill solids, roll dice and count – {n} experiments in 3D where you see the maths before you work it out.' }
      },
      figure: { img: 'mathe/img/hero.jpg', lesson: 'G-A02',
                caption: { de: 'Abb. 1 — Ein Würfelnetz faltet sich', zh: '图 1 — 正方体展开图折起来', en: 'Fig. 1 — A cube net folding up' } },
      teaser: { de: 'Formeln zum Anfassen · Raumgeometrie und Vektoren in 3D · Funktionen aus Bewegung · Steigung und Fläche zum Anfassen · Zufallsexperimente mit Würfeln und Urnen',
                zh: '摸得着的公式 · 3D 空间几何与向量 · 从运动中来的函数 · 摸得着的斜率与面积 · 用骰子和抽球做概率实验',
                en: 'Formulas you can touch · solid geometry and vectors in 3D · functions from motion · slope and area you can touch · chance experiments with dice and urns' }
    },
    {
      id: 'chemie', dir: 'chemie', status: 'ready',
      name: { de: 'Chemie', zh: '化学', en: 'Chemistry' },
      lab: { de: 'Chemie-Labor', zh: '化学实验室', en: 'Chemistry Lab' },
      hero: {
        eyebrow: { de: 'Chemie · Klasse 7–13', zh: '化学 · 7–13 年级', en: 'Chemistry · Years 7–13' },
        a: { de: 'Im Kolben sehen,', zh: '在烧瓶里看见，', en: 'See it in the flask,' },
        b: { de: 'im Teilchen verstehen.', zh: '在粒子里看懂。', en: 'understand it in the particles.' },
        lede: { de: 'Titrieren, Moleküle drehen, Atome umgruppieren – {n} Versuche in 3D, vom Glaskolben bis in die Teilchenwelt.',
                zh: '滴定、旋转分子、重新组合原子——{n} 个 3D 实验，从玻璃烧瓶一直看到粒子世界。',
                en: 'Titrate, turn molecules, regroup atoms – {n} experiments in 3D, from the glass flask down to the particle world.' }
      },
      figure: { img: 'chemie/img/hero.jpg', lesson: 'H-C02',
                caption: { de: 'Abb. 1 — Titration mit Bromthymolblau', zh: '图 1 — 用溴百里酚蓝滴定', en: 'Fig. 1 — Titration with bromothymol blue' } },
      teaser: { de: 'Glasgeräte, Flammen und Indikatoren – mit Blick in die Teilchenwelt',
                zh: '玻璃仪器、火焰和指示剂——再看看粒子世界',
                en: 'Glassware, flames and indicators – with a look into the particle world' }
    },
    {
      id: 'biologie', dir: 'biologie', status: 'ready',
      name: { de: 'Biologie', zh: '生物', en: 'Biology' },
      lab: { de: 'Biologie-Labor', zh: '生物实验室', en: 'Biology Lab' },
      hero: {
        eyebrow: { de: 'Biologie · Klasse 7–10', zh: '生物 · 7–10 年级', en: 'Biology · Years 7–10' },
        a: { de: 'Hineinschauen,', zh: '先看进去，', en: 'Look inside' },
        b: { de: 'wo man sonst nicht hinkommt.', zh: '平时看不到的地方。', en: 'where you normally can’t.' },
        lede: { de: 'Zellen aufschneiden, DNA nachbauen, ein schlagendes Herz anhalten – {n} Versuche in 3D.',
                zh: '切开细胞、搭建 DNA、让跳动的心脏停在某一刻——{n} 个 3D 实验。',
                en: 'Cut cells open, build DNA, freeze a beating heart – {n} experiments in 3D.' }
      },
      figure: { img: 'biologie/img/hero.jpg', lesson: 'Y-B02',
                caption: { de: 'Abb. 1 — Das Herz im Schnitt', zh: '图 1 — 心脏剖面', en: 'Fig. 1 — The heart cut open' } },
      teaser: { de: 'Zellen, Körper und Natur an beweglichen Modellen – {n} Versuche',
                zh: '用会动的模型认识细胞、人体和自然——{n} 个实验',
                en: 'Cells, body and nature on moving models – {n} experiments' }
    },
    {
      id: 'geografie', dir: 'geografie', status: 'ready',
      name: { de: 'Geografie', zh: '地理', en: 'Geography' },
      lab: { de: 'Geo-Labor', zh: '地理实验室', en: 'Geography Lab' },
      hero: {
        eyebrow: { de: 'Geografie · Klasse 7–10', zh: '地理 · 7–10 年级', en: 'Geography · Years 7–10' },
        a: { de: 'Die Erde', zh: '把地球', en: 'Cut the Earth' },
        b: { de: 'zum Aufschneiden.', zh: '切开来看。', en: 'open and look.' },
        lede: { de: 'Platten verschieben, Vulkane aufbauen, Regen im Boden verfolgen – {n} Versuche in 3D.',
                zh: '推动板块、堆出火山、跟着雨水钻进土壤——{n} 个 3D 实验。',
                en: 'Move plates, build volcanoes, follow rain into the ground – {n} experiments in 3D.' }
      },
      figure: { img: 'geografie/img/hero.jpg', lesson: 'X-B01',
                caption: { de: 'Abb. 1 — Eine Platte taucht ab', zh: '图 1 — 板块俯冲', en: 'Fig. 1 — A plate diving down' } },
      teaser: { de: 'Platten, Vulkane, Karten, Flüsse, Küsten, Wetter, Klima, Städte und Stauseen – {n} Versuche',
                zh: '板块、火山、地形图、河流、海岸、天气、气候、城市和水库——{n} 个实验',
                en: 'Plates, volcanoes, maps, rivers, coasts, weather, climate, cities and reservoirs – {n} experiments' }
    },
    {
      id: 'informatik', dir: 'informatik', status: 'ready',
      name: { de: 'Informatik', zh: '信息学', en: 'Computing' },
      lab: { de: 'Informatik-Labor', zh: '信息学实验室', en: 'Computing Lab' },
      hero: {
        eyebrow: { de: 'Informatik · Klasse 7–10', zh: '信息学 · 7–10 年级', en: 'Computing · Years 7–10' },
        a: { de: 'Sehen,', zh: '看清楚', en: 'See how' },
        b: { de: 'wie Computer rechnen.', zh: '计算机怎样计算。', en: 'computers compute.' },
        lede: { de: 'Mit Lampen zählen, Nachrichten knacken, ein kleines Netz trainieren – {n} Versuche in 3D, ganz ohne Programmieren.',
                zh: '用灯数数、破解密文、训练一个小网络——{n} 个 3D 实验，完全不用编程。',
                en: 'Count with lamps, crack messages, train a small network – {n} experiments in 3D, without any programming.' }
      },
      figure: { img: 'informatik/img/hero.jpg', lesson: 'IR-C02',
                caption: { de: 'Abb. 1 — Ein Netz hat gelernt', zh: '图 1 — 学会了的网络', en: 'Fig. 1 — A network that has learned' } },
      teaser: { de: 'Binärzahlen, Sortieren, Verschlüsseln, Internet, Logikgatter und KI – {n} Versuche',
                zh: '二进制、排序、加密、互联网、逻辑门和人工智能——{n} 个实验',
                en: 'Binary numbers, sorting, encryption, the internet, logic gates and AI – {n} experiments' }
    },
    {
      id: 'technik', dir: 'technik', status: 'ready',
      name: { de: 'Technik', zh: '技术', en: 'Engineering' },
      lab: { de: 'Technik-Labor', zh: '技术实验室', en: 'Engineering Lab' },
      hero: {
        eyebrow: { de: 'Technik · Klasse 7–10', zh: '技术 · 7–10 年级', en: 'Engineering · Years 7–10' },
        a: { de: 'Hineinschauen,', zh: '往里看，', en: 'Look inside' },
        b: { de: 'wie es funktioniert.', zh: '看它怎样工作。', en: 'and see how it works.' },
        lede: { de: 'Brücken belasten, ein Schloss öffnen, eine Uhr zum Ticken bringen – {n} Versuche in 3D mit Dingen, die Menschen gebaut haben.',
                zh: '给桥加重物，打开一把锁，让钟走起来——{n} 个 3D 实验，全是人类造出来的东西。',
                en: 'Load bridges, open a lock, make a clock tick – {n} experiments in 3D with things that people have built.' }
      },
      figure: { img: 'technik/img/hero.jpg', lesson: 'TM-C01',
                caption: { de: 'Abb. 1 — Ein Differential, offen gelegt', zh: '图 1 — 打开来看的差速器', en: 'Fig. 1 — A differential laid open' } },
      teaser: { de: 'Fachwerk, Bogen, Türschloss, 3D-Druck, Differential, Pendeluhr und Dampfmaschine – {n} Versuche',
                zh: '桁架、石拱、门锁、3D 打印、差速器、摆钟和蒸汽机——{n} 个实验',
                en: 'Truss, arch, door lock, 3D printing, differential, pendulum clock and steam engine – {n} experiments' }
    },
    {
      id: 'geschichte', dir: 'geschichte', status: 'ready',
      name: { de: 'Geschichte', zh: '历史', en: 'History' },
      lab: { de: 'Geschichts-Labor', zh: '历史实验室', en: 'History Lab' },
      hero: {
        eyebrow: { de: 'Geschichte · Klasse 7–10', zh: '历史 · 7–10 年级', en: 'History · Years 7–10' },
        a: { de: 'Nachbauen,', zh: '重建一遍，', en: 'Rebuild it' },
        b: { de: 'wie sie es machten.', zh: '看他们怎样做到。', en: 'and see how they did it.' },
        lede: { de: 'Eine Burg verteidigen, Wasser über ein Tal führen, ein Wort aus Blei setzen – {n} Versuche in 3D mit Fragen, die man nachrechnen kann.',
                zh: '守一座城堡，把水引过山谷，用铅字排一个词——{n} 个 3D 实验，全是可以算出来的历史问题。',
                en: 'Defend a castle, lead water across a valley, set a word in lead – {n} experiments in 3D with questions that can be worked out.' }
      },
      figure: { img: 'geschichte/img/hero.jpg', lesson: 'HA-B02',
                caption: { de: 'Abb. 1 — Ein Aquädukt über dem Tal', zh: '图 1 — 跨过山谷的水道桥', en: 'Fig. 1 — An aqueduct across the valley' } },
      teaser: { de: 'Burg, Aquädukt, Pyramide, Limes, Buchdruck und Triere – {n} Versuche',
                zh: '城堡、罗马水道、金字塔、界墙、活字印刷和三列桨战船——{n} 个实验',
                en: 'Castle, aqueduct, pyramid, Limes, printing and trireme – {n} experiments' }
    }
  ]
};
