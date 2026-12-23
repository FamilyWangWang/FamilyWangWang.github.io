/* Z-C02 · Die Redoxreihe der Metalle / 金属的氧化还原顺序 / The redox series of metals */
Lab.lesson({
  id: 'Z-C02',
  requires: [{ src: 'sims/redox3d.js', module: true }],
  sim: () => Sims.redox3d({ metal: 'Zn', ion: 'Cu' }),
  steps: [
    {
      type: 'explain',
      sim: { metal: 'Zn', ion: 'Cu', reset: true, done: false, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Gold glänzt nach Jahrhunderten noch, und auch Silber rostet nicht – es läuft höchstens dunkel an. Eisen dagegen rostet in wenigen Wochen. Man nennt Metalle wie Gold und Silber [[edel]], Metalle wie Eisen und Zink [[unedel]].\n\nIn dieser Lektion ordnest du vier Metalle – Zink, Eisen, Kupfer und Silber – mit einer Versuchsreihe: Jedes Metall kommt in die Lösung jedes anderen Metalls. Die Ergebnisse trägst du in die Tabelle ein (Zeile: Metall, Spalte: Ionen in der Lösung).',
        zh: '金几百年后仍然闪闪发光，银也不会生锈，最多只是表面发黑；铁却几周就会生锈。像金和银这样的金属是[[edel]]金属，像铁和锌这样的是[[unedel]]金属。\n\n在这一课中，你要通过一组实验给四种金属——锌、铁、铜和银——排序：把每种金属分别放入其他每种金属的盐溶液中。结果记录在表格里（行：金属，列：溶液中的离子）。',
        en: 'Gold still shines after centuries, and silver does not rust either – at most it tarnishes. Iron, however, rusts within weeks. Metals like gold and silver are called [[edel]], metals like iron and zinc [[unedel]].\n\nIn this lesson you put four metals – zinc, iron, copper and silver – in order with a series of tests: each metal goes into the solution of each other metal. You enter the results in the table (row: metal, column: ions in the solution).'
      }
    },
    {
      type: 'predict',
      sim: { metal: 'Zn', ion: 'Cu', done: false, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Jeder der vier Streifen kommt nacheinander in die drei Lösungen der anderen Metalle. Welcher Streifen reagiert in den **meisten** Lösungen?',
        zh: '把四种金属条分别依次放入其他三种金属的盐溶液中。哪一种金属条在**最多**的溶液中发生反应？',
        en: 'Each of the four strips goes in turn into the three solutions of the other metals. Which strip reacts in the **most** solutions?'
      },
      options: [
        { de: 'Zink', zh: '锌', en: 'zinc' },
        { de: 'Kupfer', zh: '铜', en: 'copper' },
        { de: 'Silber', zh: '银', en: 'silver' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { metal: 'Zn', ion: 'Cu', done: false, locked: [] },
      text: {
        de: 'Fülle die ganze Tabelle aus: Teste jedes Metall in jeder der drei anderen Lösungen (12 Versuche). Nach jedem Versuch: „Neuer Versuch“ oder einfach Metall bzw. Lösung wechseln.',
        zh: '把整个表格填满：把每种金属分别放入其他三种溶液中检验（共 12 个实验）。每做完一个实验：按“重新实验”，或者直接换金属或溶液。',
        en: 'Fill in the whole table: test each metal in each of the three other solutions (12 tests). After each test: “New test”, or simply change the metal or the solution.'
      },
      goal: s => s.seen.filter(x => x.startsWith('dip:')).length >= 12,
      done: {
        de: 'Zählt man die Pluszeichen pro Zeile, ergibt sich eine klare Reihenfolge: Zink reagiert in drei Lösungen, Eisen in zwei, Kupfer in einer, Silber in keiner. Zink gibt seine Elektronen am leichtesten ab, Silber am schwersten.',
        zh: '数一数每一行的加号，就得到一个清楚的顺序：锌在三种溶液中反应，铁在两种中反应，铜在一种中反应，银一种也不反应。锌最容易失去电子，银最难。',
        en: 'Count the plus signs in each row and a clear order appears: zinc reacts in three solutions, iron in two, copper in one, silver in none. Zinc gives up its electrons most easily, silver least easily.'
      }
    },
    {
      type: 'explain',
      sim: { metal: 'Fe', ion: 'Cu', done: true, locked: [] },
      text: {
        de: 'Ordnet man die Metalle danach, ergibt sich die [[redoxreihe]] der Metalle:\n\n**Zn – Fe – Cu – Ag**\n\nLinks stehen die unedlen Metalle: Ihre Atome geben leicht Elektronen ab, sie sind starke Reduktionsmittel. Rechts stehen die edlen Metalle: Ihre Ionen nehmen leicht Elektronen auf, sie sind starke Oxidationsmittel.\n\nDie Regel für die Tabelle: **Ein Metall reagiert mit den Ionen jedes Metalls, das rechts von ihm steht** – nie mit denen links davon. Deshalb stehen in der Tabelle unterhalb der Diagonalen nur Minuszeichen und oberhalb nur Pluszeichen.',
        zh: '按照这个顺序排列金属，就得到金属的[[redoxreihe]]：\n\n**Zn – Fe – Cu – Ag**\n\n左边是活泼金属：它们的原子容易失去电子，是强还原剂。右边是不活泼金属：它们的离子容易得到电子，是强氧化剂。\n\n表格的规律：**一种金属能与排在它右边的每一种金属的离子反应**——但从不与左边的反应。所以表格对角线以下全是减号，对角线以上全是加号。',
        en: 'Ordering the metals this way gives the [[redoxreihe]] of the metals:\n\n**Zn – Fe – Cu – Ag**\n\nOn the left are the base metals: their atoms give up electrons easily, they are strong reducing agents. On the right are the noble metals: their ions take up electrons easily, they are strong oxidising agents.\n\nThe rule for the table: **a metal reacts with the ions of every metal to its right** – never with those to its left. That is why the table has only minus signs below the diagonal and only plus signs above it.'
      }
    },
    {
      type: 'predict',
      sim: { metal: 'Zn', ion: 'Fe', done: false, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Magnesium steht in der Redoxreihe noch **links** von Zink: Mg – Zn – Fe – Cu – Ag. Ein Zinkstreifen wird in Magnesiumsulfatlösung (Mg²⁺) gestellt. Was passiert?',
        zh: '在氧化还原顺序中，镁排在锌的**左边**：Mg – Zn – Fe – Cu – Ag。把一根锌条放入硫酸镁溶液（Mg²⁺）中。会发生什么？',
        en: 'In the redox series magnesium stands even further **left** than zinc: Mg – Zn – Fe – Cu – Ag. A zinc strip is put into magnesium sulfate solution (Mg²⁺). What happens?'
      },
      options: [
        { de: 'Auf dem Zink scheidet sich Magnesium ab.', zh: '锌上析出镁。', en: 'Magnesium is deposited on the zinc.' },
        { de: 'Nichts – Zink reagiert nicht mit Mg²⁺-Ionen.', zh: '什么也不发生——锌不与 Mg²⁺ 离子反应。', en: 'Nothing – zinc does not react with Mg²⁺ ions.' },
        { de: 'Das Zink löst sich auf, und es entsteht Magnesium in der Lösung.', zh: '锌溶解，溶液中生成镁。', en: 'The zinc dissolves, and magnesium forms in the solution.' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { metal: 'Zn', ion: 'Fe', done: false, locked: [] },
      text: {
        de: 'Richtig ist: nichts. Magnesium ist unedler als Zink – Mg²⁺-Ionen können einem Zinkatom keine Elektronen entreißen. Umgekehrt würde ein Magnesiumstreifen in Zinksulfatlösung sich mit Zink überziehen.\n\nWeiter rechts als Silber stehen Gold und Platin. Gold ist so edel, dass es in der Natur meist **gediegen** vorkommt, also als Metall – nicht als Erz.\n\nEine alte Anwendung: Aus kupferhaltigem Grubenwasser gewann man früher Kupfer, indem man Eisenschrott hineinlegte („Zementkupfer“) – genau die Reaktion Fe + Cu²⁺ → Fe²⁺ + Cu.',
        zh: '正确答案是：什么也不发生。镁比锌更活泼——Mg²⁺ 离子无法从锌原子夺取电子。反过来，把镁条放入硫酸锌溶液，镁条表面就会覆盖一层锌。\n\n比银更靠右的是金和铂。金非常不活泼，所以在自然界中大多以**游离态**存在，也就是以金属的形式，而不是以矿石的形式。\n\n一个古老的应用：从前人们把废铁放入含铜的矿井水中来获得铜（“置换铜”）——正是 Fe + Cu²⁺ → Fe²⁺ + Cu 这个反应。',
        en: 'The right answer: nothing. Magnesium is less noble than zinc – Mg²⁺ ions cannot pull electrons away from a zinc atom. The other way round, a magnesium strip in zinc sulfate solution would get coated with zinc.\n\nFurther right than silver stand gold and platinum. Gold is so noble that in nature it is mostly found **native**, i.e. as the metal – not as an ore.\n\nAn old application: copper used to be won from copper-containing mine water by throwing in scrap iron (“cement copper”) – exactly the reaction Fe + Cu²⁺ → Fe²⁺ + Cu.'
      }
    },
    {
      type: 'task',
      sim: { metal: 'Cu', ion: 'Ag', done: false, locked: [] },
      text: {
        de: 'Zeige mit **einem** Versuch, dass Zink unedler ist als Eisen.',
        zh: '用**一个**实验证明锌比铁更活泼。',
        en: 'Show with **one** test that zinc is less noble than iron.'
      },
      goal: s => s.done && ((s.metal === 'Zn' && s.ion === 'Fe') || (s.metal === 'Fe' && s.ion === 'Zn')),
      done: {
        de: 'Beide Versuche zeigen es: Zink in Eisensulfatlösung überzieht sich mit Eisen (Zn + Fe²⁺ → Zn²⁺ + Fe), Eisen in Zinksulfatlösung bleibt blank. Zink gibt seine Elektronen an die Eisen-Ionen ab – nicht umgekehrt.',
        zh: '两个实验都能证明：锌放入硫酸亚铁溶液中，表面覆盖了一层铁（Zn + Fe²⁺ → Zn²⁺ + Fe）；铁放入硫酸锌溶液中依然光亮。锌把电子给了铁离子——而不是反过来。',
        en: 'Both tests show it: zinc in iron sulfate solution gets coated with iron (Zn + Fe²⁺ → Zn²⁺ + Fe), iron in zinc sulfate solution stays bright. Zinc gives its electrons to the iron ions – not the other way round.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Metall in der Reihe Zn – Fe – Cu – Ag ist das stärkste Reduktionsmittel?', zh: '在 Zn – Fe – Cu – Ag 这个顺序中，哪种金属是最强的还原剂？', en: 'Which metal in the series Zn – Fe – Cu – Ag is the strongest reducing agent?' },
          options: [{ de: 'Zink', zh: '锌', en: 'zinc' }, { de: 'Kupfer', zh: '铜', en: 'copper' }, { de: 'Silber', zh: '银', en: 'silver' }],
          answer: 0,
          explain: { de: 'Zink steht ganz links: Seine Atome geben am leichtesten Elektronen ab.', zh: '锌排在最左边：它的原子最容易失去电子。', en: 'Zinc stands furthest left: its atoms give up electrons most easily.' }
        },
        {
          q: { de: 'Welche Ionen sind das stärkste Oxidationsmittel?', zh: '哪种离子是最强的氧化剂？', en: 'Which ions are the strongest oxidising agent?' },
          options: [{ de: 'Zn²⁺', zh: 'Zn²⁺', en: 'Zn²⁺' }, { de: 'Cu²⁺', zh: 'Cu²⁺', en: 'Cu²⁺' }, { de: 'Ag⁺', zh: 'Ag⁺', en: 'Ag⁺' }],
          answer: 2,
          explain: { de: 'Ag⁺-Ionen nehmen von Kupfer, Eisen und Zink Elektronen auf – sie gehören zum edelsten der vier Metalle.', zh: 'Ag⁺ 离子能从铜、铁和锌那里得到电子——它们属于四种金属中最不活泼的那一种。', en: 'Ag⁺ ions take electrons from copper, iron and zinc – they belong to the most noble of the four metals.' }
        },
        {
          q: { de: 'Ein Kupferstreifen liegt in Zinksulfatlösung. Was passiert?', zh: '一根铜条放在硫酸锌溶液中。会发生什么？', en: 'A copper strip lies in zinc sulfate solution. What happens?' },
          options: [{ de: 'Es scheidet sich Zink ab.', zh: '析出锌。', en: 'Zinc is deposited.' }, { de: 'Keine Reaktion.', zh: '不反应。', en: 'No reaction.' }, { de: 'Die Lösung wird blau, weil Kupfer-Ionen entstehen, aber es scheidet sich nichts ab.', zh: '溶液变蓝，因为生成了铜离子，但没有物质析出。', en: 'The solution turns blue because copper ions form, but nothing is deposited.' }],
          answer: 1,
          explain: { de: 'Kupfer steht rechts von Zink. Es kann Zn²⁺-Ionen keine Elektronen geben.', zh: '铜排在锌的右边。它不能把电子给 Zn²⁺ 离子。', en: 'Copper stands to the right of zinc. It cannot give electrons to Zn²⁺ ions.' }
        },
        {
          q: { de: 'In welcher Lösung überzieht sich ein Eisennagel **nicht** mit einem anderen Metall?', zh: '铁钉放入哪种溶液中，表面**不会**覆盖其他金属？', en: 'In which solution does an iron nail **not** get coated with another metal?' },
          options: [{ de: 'Silbernitratlösung', zh: '硝酸银溶液', en: 'silver nitrate solution' }, { de: 'Kupfersulfatlösung', zh: '硫酸铜溶液', en: 'copper sulfate solution' }, { de: 'Zinksulfatlösung', zh: '硫酸锌溶液', en: 'zinc sulfate solution' }],
          answer: 2,
          explain: { de: 'Zink ist unedler als Eisen; Zn²⁺-Ionen nehmen vom Eisen keine Elektronen auf.', zh: '锌比铁更活泼；Zn²⁺ 离子不会从铁那里得到电子。', en: 'Zinc is less noble than iron; Zn²⁺ ions do not take electrons from iron.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { metal: 'Zn', ion: 'Ag', done: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[redoxreihe]] ordnet Metalle danach, wie leicht sie Elektronen abgeben: Mg – Zn – Fe – Cu – Ag – Au.</li><li>Unedle Metalle (links) sind starke Reduktionsmittel; die Ionen edler Metalle (rechts) sind starke Oxidationsmittel.</li><li>Ein Metall reagiert mit den Ionen jedes edleren Metalls – das unedlere Metall geht als Ion in Lösung, das edlere scheidet sich ab.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[redoxreihe]]按照金属失去电子的难易程度给金属排序：Mg – Zn – Fe – Cu – Ag – Au。</li><li>活泼金属（左边）是强还原剂；不活泼金属（右边）的离子是强氧化剂。</li><li>一种金属能与每一种比它更不活泼的金属的离子反应——较活泼的金属变成离子进入溶液，较不活泼的金属析出。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[redoxreihe]] orders metals by how easily they give up electrons: Mg – Zn – Fe – Cu – Ag – Au.</li><li>Base metals (left) are strong reducing agents; the ions of noble metals (right) are strong oxidising agents.</li><li>A metal reacts with the ions of every more noble metal – the less noble metal goes into solution as ions, the more noble one is deposited.</li></ul>'
      }
    }
  ]
});
