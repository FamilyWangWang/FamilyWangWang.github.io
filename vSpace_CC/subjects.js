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
      teaser: { de: 'Stromkreise, Licht, Kräfte, Wärme, Wellen, Atome und Quanten – 112 Versuche in 3D',
                zh: '电路、光、力、热、波、原子和量子——112 个 3D 实验',
                en: 'Circuits, light, forces, heat, waves, atoms and quanta – 112 experiments in 3D' }
    },
    {
      id: 'mathe', dir: 'mathe', status: 'soon',
      name: { de: 'Mathematik', zh: '数学', en: 'Maths' },
      teaser: { de: 'Raumgeometrie und Vektoren in 3D · Zufallsexperimente mit Würfeln und Urnen',
                zh: '3D 空间几何与向量 · 用骰子和抽球做概率实验',
                en: 'Solid geometry and vectors in 3D · chance experiments with dice and urns' }
    },
    {
      id: 'chemie', dir: 'chemie', status: 'soon',
      name: { de: 'Chemie', zh: '化学', en: 'Chemistry' },
      teaser: { de: 'Glasgeräte, Flammen und Indikatoren – mit Blick in die Teilchenwelt',
                zh: '玻璃仪器、火焰和指示剂——再看看粒子世界',
                en: 'Glassware, flames and indicators – with a look into the particle world' }
    }
  ]
};
