/* EX-B02 · Der Kontrollversuch: Woran liegt es wirklich? / 对照实验：到底是什么在起作用？ / The control experiment: what is really the cause? */
Lab.lesson({
  id: 'EX-B02',
  requires: [{ src: 'sims/hefe3d.js', module: true }],
  sim: () => Sims.hefe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'flasche', h: true, z: true, w: true, reset: true, locked: ['h', 'z', 'w'] },
      text: {
        de: 'In einer Flasche sind Wasser, **Hefe** und **Zucker**. Sie steht in einem warmen Bad. Nach 30 Minuten sind 340 mL Gas im Ballon.\n\nDie Vermutung: Die Hefe macht aus dem Zucker Gas. Aber braucht es wirklich alle drei Dinge? Die zweite Flasche ist zum Vergleichen da.',
        zh: '瓶里有水、**酵母**和**糖**，放在温水浴里。30 分钟后，气球里有 340 mL 气体。\n\n猜想：酵母把糖变成了气体。可是，这三样真的缺一不可吗？第二个瓶子就是用来比较的。',
        en: 'In a bottle there are water, **yeast** and **sugar**. It stands in a warm bath. After 30 minutes there are 340 mL of gas in the balloon.\n\nThe guess: the yeast makes gas from the sugar. But are all three things really needed? The second bottle is there for comparison.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'flasche', h: false, z: true, w: true, hide: true, locked: ['h', 'z', 'w'] },
      text: {
        de: 'In die zweite Flasche kommt **keine Hefe**, sonst ist alles gleich. Was passiert mit dem Ballon?',
        zh: '第二个瓶子里**不放酵母**，其他都一样。气球会怎样？',
        en: 'The second bottle gets **no yeast**, everything else is the same. What happens to the balloon?'
      },
      options: [
        { de: 'Er bleibt ganz leer.', zh: '一点气也没有。', en: 'It stays quite empty.' },
        { de: 'Er bekommt ein wenig Gas.', zh: '会有一点点气。', en: 'It gets a little gas.' },
        { de: 'Er wird genauso groß.', zh: '会变得一样大。', en: 'It gets just as big.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'flasche', h: true, z: true, w: true, reset: true, locked: ['z', 'w'] },
      text: { de: 'Sieh nach: Lass die **Hefe** weg.', zh: '看一看：把**酵母**去掉。', en: 'Have a look: leave out the **yeast**.' },
      goal: s => s.seen.includes('f:011'),
      done: {
        de: '40 mL, ganz ohne Hefe! In der Flasche war Luft. Im warmen Bad dehnt sie sich aus und nimmt mehr Wasserdampf auf. Von den 340 mL kommen also nur **300 mL** von der Hefe.',
        zh: '没有酵母也有 40 mL！瓶里原来就有空气，在温水浴中它会膨胀，还会多带一些水蒸气。所以 340 mL 里只有 **300 mL** 来自酵母。',
        en: '40 mL, without any yeast! There was air in the bottle. In the warm bath it expands and takes up more water vapour. So of the 340 mL only **300 mL** come from the yeast.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'flasche', h: false, z: true, w: true, locked: ['h', 'z', 'w'] },
      text: {
        de: 'Das war ein **Kontrollversuch**: Man wiederholt alles, lässt aber genau das weg, was man für die Ursache hält.\n\nOhne ihn hätten wir die warme Luft für Gas der Hefe gehalten. Was die Kontrolle zeigt, zieht man vom Ergebnis ab: 340 mL − 40 mL = 300 mL.',
        zh: '这就是**对照实验**：一切照旧，只去掉你认为是原因的那一样。\n\n没有对照，我们就会把受热的空气也算成酵母产生的气体。对照瓶里的量要从结果中减掉：340 mL − 40 mL = 300 mL。',
        en: 'That was a **control experiment**: everything is repeated, but exactly the thing believed to be the cause is left out.\n\nWithout it we would have taken the warm air for gas from the yeast. What the control shows is subtracted from the result: 340 mL − 40 mL = 300 mL.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'flasche', h: true, z: true, w: true, reset: true },
      text: {
        de: 'Prüfe auch die beiden anderen: einmal **nur den Zucker** weglassen, einmal **nur die Wärme**.',
        zh: '另外两样也检验一下：一次**只去掉糖**，一次**只去掉温水**。',
        en: 'Test the other two as well: once leave out **only the sugar**, once **only the warmth**.'
      },
      goal: s => s.seen.includes('f:101') && s.seen.includes('f:110'),
      done: {
        de: 'Ohne Zucker 50 mL, davon 40 mL warme Luft: Die Hefe allein macht fast nichts. Bei 20 °C sind es 60 mL: Die Hefe arbeitet, aber langsam. Für viel Gas braucht es also alle drei.',
        zh: '没有糖时 50 mL，其中 40 mL 是受热的空气：只有酵母，几乎不产气。20 °C 时是 60 mL：酵母在工作，但很慢。所以要产生很多气体，三样缺一不可。',
        en: 'Without sugar 50 mL, of which 40 mL are warm air: the yeast alone makes almost nothing. At 20 °C it is 60 mL: the yeast works, but slowly. So for a lot of gas all three are needed.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pflanzen', n: 1, q: 1, locked: ['n', 'neu'] },
      text: {
        de: 'Ein Händler verkauft Dünger. Er zeigt zwei Pflanzen: ohne Dünger 14,3 cm, mit Dünger 18,7 cm. Was folgt daraus?',
        zh: '一个商人卖肥料。他展示两株植物：不施肥的 14.3 cm，施肥的 18.7 cm。能得出什么结论？',
        en: 'A dealer sells fertiliser. He shows two plants: without fertiliser 14.3 cm, with fertiliser 18.7 cm. What follows from this?'
      },
      options: [
        { de: 'Der Dünger wirkt.', zh: '肥料有效。', en: 'The fertiliser works.' },
        { de: 'Der Dünger wirkt nicht.', zh: '肥料无效。', en: 'The fertiliser does not work.' },
        { de: 'Zwei Pflanzen reichen nicht, um das zu entscheiden.', zh: '只有两株植物，无法判断。', en: 'Two plants are not enough to decide.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'pflanzen', n: 1, q: 1, reset: true, locked: ['n'] },
      text: {
        de: 'Wiederhole den Versuch mit je einer Pflanze. Pflanze mindestens **dreimal** neu.',
        zh: '每组一株，重复这个实验。至少重新种**三次**。',
        en: 'Repeat the experiment with one plant each. Plant again at least **three** times.'
      },
      goal: s => ['p:1:2', 'p:1:3', 'p:1:4'].every(x => s.seen.includes(x)),
      done: {
        de: 'Einmal ist die gedüngte Pflanze 4,6 cm kleiner, dann wieder 7 cm größer. Pflanzen sind eben verschieden, auch wenn man sie gleich behandelt.',
        zh: '有一次施肥的反而矮 4.6 cm，有一次又高 7 cm。植物本来就各不相同，哪怕照料得完全一样。',
        en: 'Once the fertilised plant is 4.6 cm shorter, then 7 cm taller again. Plants simply differ, even if they are treated alike.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pflanzen', n: 1, q: 1, reset: true },
      text: {
        de: 'Nimm jetzt **25 Pflanzen** in jeder Gruppe und pflanze mindestens zweimal neu.',
        zh: '现在每组种 **25 株**，至少重新种两次。',
        en: 'Now take **25 plants** in each group and plant again at least twice.'
      },
      goal: s => ['p:25:1', 'p:25:2', 'p:25:3'].every(x => s.seen.includes(x)),
      done: {
        de: 'Der Unterschied ist jetzt immer kleiner als 1 cm. In großen Gruppen gleichen sich große und kleine Pflanzen aus. Die Wahrheit über den Dünger: Es war nur gefärbtes Wasser.',
        zh: '现在差别总是不到 1 cm。组大了，高的和矮的互相抵消。关于这种肥料的真相：它只是染了色的水。',
        en: 'The difference is now always less than 1 cm. In large groups tall and short plants balance out. The truth about the fertiliser: it was only coloured water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist ein Kontrollversuch?', zh: '什么是对照实验？', en: 'What is a control experiment?' },
          options: [
            { de: 'Man lässt nur die vermutete Ursache weg.', zh: '只去掉猜测的那个原因。', en: 'Only the suspected cause is left out.' },
            { de: 'Eine Lehrkraft schaut beim Versuch zu.', zh: '老师在旁边看着做实验。', en: 'A teacher watches the experiment.' },
            { de: 'Man rechnet das Ergebnis noch einmal nach.', zh: '把结果再算一遍。', en: 'The result is worked out once more.' }
          ],
          answer: 0,
          explain: { de: 'Nur so sieht man, was auch ohne sie geschieht.', zh: '这样才能看出，没有它时会发生什么。', en: 'Only in this way can one see what happens without it.' }
        },
        {
          q: {
            de: 'Mit Hefe entstehen 220 mL, in der Kontrolle ohne Hefe 30 mL. Wie viel Gas kommt von der Hefe?',
            zh: '有酵母时产生 220 mL，没有酵母的对照瓶是 30 mL。多少气体来自酵母？',
            en: 'With yeast 220 mL form, in the control without yeast 30 mL. How much gas comes from the yeast?'
          },
          options: [{ de: '250 mL', zh: '250 mL', en: '250 mL' }, { de: '220 mL', zh: '220 mL', en: '220 mL' }, { de: '190 mL', zh: '190 mL', en: '190 mL' }],
          answer: 2,
          explain: { de: '220 − 30 = 190', zh: '220 − 30 = 190', en: '220 − 30 = 190' }
        },
        {
          q: { de: 'Warum nimmt man viele Pflanzen in jede Gruppe?', zh: '为什么每组要种很多株？', en: 'Why does one take many plants in each group?' },
          options: [
            { de: 'Damit sie besser wachsen.', zh: '为了让它们长得更好。', en: 'So that they grow better.' },
            { de: 'Damit sich zufällige Unterschiede ausgleichen.', zh: '为了让偶然的差别互相抵消。', en: 'So that chance differences balance out.' },
            { de: 'Damit man die Kontrollgruppe weglassen kann.', zh: '为了可以省掉对照组。', en: 'So that the control group can be left out.' }
          ],
          answer: 1,
          explain: { de: 'Die Kontrollgruppe braucht man trotzdem.', zh: '对照组仍然不能少。', en: 'The control group is still needed.' }
        }
      ]
    }
  ]
});
