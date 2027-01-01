/* J-C15 · Der Kuckuck: ein Ei im fremden Nest / 杜鹃：别人巢里的一枚蛋 / The cuckoo: an egg in someone else's nest */
Lab.lesson({
  id: 'J-C15',
  requires: [{ src: 'sims/kuckuck3d.js', module: true }],
  sim: () => Sims.kuckuck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'nest', p: 0, locked: ['p'] },
      text: {
        de: 'Der **Kuckuck** baut kein Nest und füttert kein Junges. Das überlässt er anderen, zum Beispiel dem **Teichrohrsänger**, einem Vogel, kleiner als ein Spatz, der im Schilf brütet.\n\nWer von einem anderen lebt und ihm schadet, heißt **Parasit**. Der Kuckuck ist ein Brutparasit: Er stiehlt keine Nahrung, sondern Pflege.',
        zh: '**杜鹃**（布谷鸟）不筑巢，也不喂雏鸟，这些都留给别的鸟，例如**芦苇莺**，一种比麻雀还小、在芦苇丛里孵蛋的鸟。\n\n靠别的生物生活并损害它的，叫**寄生者**。杜鹃是巢寄生：它偷的不是食物，而是照料。',
        en: 'The **cuckoo** builds no nest and feeds no young. It leaves that to others, for example to the **reed warbler**, a bird smaller than a sparrow that breeds in the reeds.\n\nWhoever lives off another and harms it is called a **parasite**. The cuckoo is a brood parasite: it does not steal food but care.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'nest', p: 4, hide: true, locked: ['p'] },
      text: {
        de: 'Im Nest liegen drei Eier des Rohrsängers und eines vom Kuckuck. Der junge Kuckuck schlüpft meist zuerst. Was geschieht mit den anderen Eiern?',
        zh: '巢里有三枚芦苇莺的蛋和一枚杜鹃的蛋。小杜鹃通常先孵出来。其他的蛋会怎样？',
        en: 'In the nest there are three eggs of the warbler and one of the cuckoo. The young cuckoo mostly hatches first. What happens to the other eggs?'
      },
      options: [
        { de: 'Der frisch geschlüpfte Kuckuck schiebt sie hinaus.', zh: '刚孵出的杜鹃把它们推出去。', en: 'The newly hatched cuckoo pushes them out.' },
        { de: 'Der alte Kuckuck holt sie ab.', zh: '老杜鹃来取走。', en: 'The old cuckoo collects them.' },
        { de: 'Alle wachsen friedlich zusammen auf.', zh: '大家和睦地一起长大。', en: 'All grow up together peacefully.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'nest', p: 0, reset: true },
      text: { de: 'Sieh dir den **ganzen** Ablauf an.', zh: '看完**整个**过程。', en: 'Look at the **whole** course of events.' },
      goal: s => [0, 1, 2, 3, 4, 5].every(i => s.seen.includes('p:' + i)),
      done: {
        de: 'Das Weibchen ist in rund **10 Sekunden** fertig. Der junge Kuckuck ist beim Hinausschieben noch nackt und **blind**. Niemand hat es ihm gezeigt, das Verhalten ist **angeboren**.\n\nDanach füttern die Wirte ein Kind, das am Ende viermal so groß ist wie sie selbst.',
        zh: '雌杜鹃大约 **10 秒**就完事。小杜鹃推蛋时还光着身子，**看不见**。没有谁教过它，这种行为是**天生的**。\n\n之后，养父母一直喂养这个孩子，它最后有它们的四倍大。',
        en: 'The female is done in about **10 seconds**. When it pushes the eggs out, the young cuckoo is still naked and **blind**. Nobody has shown it how, the behaviour is **inborn**.\n\nAfter that the hosts feed a child that in the end is four times as big as they are.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ei', a: 'fremd', hide: true, locked: ['a'] },
      text: {
        de: 'Forscher legten Drosselrohrsängern in Ungarn Eier ins Nest: einmal echte Kuckuckseier, einmal bemalte Modelle, die **nicht** zu den eigenen passten. Welche wurden häufiger hinausgeworfen?',
        zh: '研究者在匈牙利观察大苇莺的巢：有的是真杜鹃蛋，有的是**不像**自家蛋的彩绘模型。哪种更常被扔出去？',
        en: 'Researchers looked at nests of great reed warblers in Hungary: some had real cuckoo eggs, some painted models that did **not** match the birds\' own. Which were thrown out more often?'
      },
      options: [
        { de: 'die echten Kuckuckseier', zh: '真的杜鹃蛋', en: 'the real cuckoo eggs' },
        { de: 'beide gleich oft', zh: '一样多', en: 'both equally often' },
        { de: 'die unpassenden Modelle', zh: '不像的模型', en: 'the badly matching models' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ei', a: 'echt', reset: true },
      text: { de: 'Vergleiche **beide** Eier mit dem eigenen.', zh: '把**两种**蛋与自家的蛋比较。', en: 'Compare **both** eggs with the own one.' },
      goal: s => s.seen.includes('a:echt') && s.seen.includes('a:fremd'),
      done: {
        de: 'Echte Kuckuckseier: **34 von 100** hinausgeworfen. Unpassende Modelle: **71 von 100**.\n\nKuckucke, deren Eier auffallen, haben weniger Nachkommen. So werden die Eier über viele Generationen den Wirtseiern immer ähnlicher. Umgekehrt ziehen Wirte, die genauer hinschauen, mehr eigene Junge groß. Dieses gegenseitige Hochschaukeln heißt **Wettrüsten** oder Koevolution.',
        zh: '真杜鹃蛋：每 **100 枚扔掉 34 枚**。不像的模型：**71 枚**。\n\n蛋太显眼的杜鹃后代就少。于是经过许多代，杜鹃蛋越来越像宿主的蛋。反过来，看得更仔细的宿主能养大更多自己的雏鸟。这样互相推动，叫**军备竞赛**，也叫协同进化。',
        en: 'Real cuckoo eggs: **34 out of 100** thrown out. Badly matching models: **71 out of 100**.\n\nCuckoos whose eggs stand out have fewer offspring. So over many generations the eggs become more and more like the host eggs. Conversely, hosts that look more closely raise more young of their own. This mutual driving is called an **arms race** or coevolution.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'streng', f: 2, x: 8, hide: true, locked: ['f', 'x'] },
      text: {
        de: 'Warum werfen die Wirte nicht einfach **jedes** Ei hinaus, das ein wenig anders aussieht?',
        zh: '宿主为什么不干脆把**每一枚**稍有不同的蛋都扔掉？',
        en: 'Why do the hosts not simply throw out **every** egg that looks a little different?'
      },
      options: [
        { de: 'Sie haben keine Kraft dazu.', zh: '它们没有力气。', en: 'They do not have the strength.' },
        { de: 'Sie würden dann oft eigene Eier verlieren.', zh: '那样会常常丢掉自己的蛋。', en: 'They would then often lose their own eggs.' },
        { de: 'Sie mögen den Kuckuck.', zh: '它们喜欢杜鹃。', en: 'They like the cuckoo.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'streng', f: 2, x: 0, reset: true },
      text: {
        de: 'Suche die **beste Strenge**, bei der am wenigsten Junge verloren gehen: erst bei 2 % Kuckuckseiern, dann bei 30 %.',
        zh: '找出损失幼鸟最少的**最佳挑剔程度**：先是 2% 的巢有杜鹃蛋，再是 30%。',
        en: 'Look for the **best strictness** at which the fewest young are lost: first with 2% cuckoo eggs, then with 30%.'
      },
      goal: s => s.seen.includes('x:2:2') && s.seen.includes('x:30:7'),
      done: {
        de: 'Im Modell ist bei 2 % die Strenge **2** am besten, bei 30 % die Strenge **7**. Rot sind die Verluste durch Kuckucke, blau die durch eigene Irrtümer.\n\nEs gibt also nicht die eine richtige Vorsicht. Wird der Kuckuck seltener, lohnt sich Misstrauen weniger. In einem englischen Moor beobachtete man genau das: weniger Kuckucke, und die Rohrsänger warfen seltener Eier hinaus.',
        zh: '模型里，2% 时挑剔程度 **2** 最好，30% 时 **7** 最好。红色是杜鹃造成的损失，蓝色是自己认错造成的损失。\n\n所以没有唯一正确的谨慎程度。杜鹃变少，疑心就不那么划算。在英国的一片湿地，人们观察到的正是这样：杜鹃少了，芦苇莺扔蛋也少了。',
        en: 'In the model strictness **2** is best at 2%, strictness **7** at 30%. Red are the losses through cuckoos, blue those through own mistakes.\n\nSo there is no single right level of caution. If the cuckoo gets rarer, distrust pays less. In an English fen exactly this was observed: fewer cuckoos, and the warblers threw out eggs less often.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'nest', p: 5 },
      text: {
        de: 'Der Kuckuck ist selbst in Not geraten: Er fliegt bis ins tropische Afrika und zurück, und im Frühling ist er oft nicht mehr rechtzeitig da, weil seine Wirte früher brüten.\n\n**Zum Ausprobieren:** Lege zehn ähnliche Kieselsteine hin. Jemand tauscht heimlich einen aus. Erkennst du ihn? Und wie oft verdächtigst du einen falschen? Ändere, wie ähnlich der fremde Stein ist.',
        zh: '杜鹃自己也遇到了困难：它要飞到热带非洲再飞回来，而宿主如今孵蛋更早，春天它常常来不及赶到。\n\n**动手试试：** 摆十块相似的小石子，让别人偷偷换掉一块。你认得出来吗？又有几次怀疑错了？改变外来石子的相似程度再试。',
        en: 'The cuckoo has got into trouble itself: it flies to tropical Africa and back, and in spring it is often no longer there in time because its hosts breed earlier.\n\n**Try it out:** lay out ten similar pebbles. Someone secretly swaps one. Do you recognise it? And how often do you suspect a wrong one? Change how similar the foreign stone is.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist der Kuckuck ein Parasit und kein Räuber?', zh: '杜鹃为什么是寄生者，而不是捕食者？', en: 'Why is the cuckoo a parasite and not a predator?' },
          options: [
            {
              de: 'Er frisst den Wirt nicht, sondern nutzt ihn längere Zeit aus.',
              zh: '它不吃宿主，而是长时间利用它。',
              en: 'It does not eat the host but exploits it for a longer time.'
            },
            { de: 'Er ist zu klein zum Jagen.', zh: '它太小，不能捕猎。', en: 'It is too small to hunt.' },
            { de: 'Er hilft dem Wirt.', zh: '它帮助宿主。', en: 'It helps the host.' }
          ],
          answer: 0,
          explain: { de: 'Der Wirt lebt weiter und füttert.', zh: '宿主活着，还在喂食。', en: 'The host lives on and feeds.' }
        },
        {
          q: { de: 'Woran erkennt man, dass das Hinausschieben angeboren ist?', zh: '从哪里看出推蛋是天生的？', en: 'How can you tell that the pushing out is inborn?' },
          options: [
            { de: 'Der alte Kuckuck macht es vor.', zh: '老杜鹃示范过。', en: 'The old cuckoo shows how.' },
            { de: 'Es klappt erst nach langem Üben.', zh: '练习很久才会。', en: 'It only works after long practice.' },
            { de: 'Er kann es blind und ohne Vorbild.', zh: '看不见、没有榜样也会。', en: 'It can do it blind and without a model.' }
          ],
          answer: 2,
          explain: { de: 'Er hat nie jemanden dabei gesehen.', zh: '它从没见过别人这样做。', en: 'It has never seen anyone do it.' }
        },
        {
          q: {
            de: 'Auf einer Insel gibt es keine Kuckucke. Wie werden sich die Wirte dort über viele Generationen wohl verhalten?',
            zh: '某岛上没有杜鹃。许多代以后，那里的宿主会怎样？',
            en: 'On an island there are no cuckoos. How will the hosts there probably behave over many generations?'
          },
          options: [
            { de: 'Sie werfen immer mehr Eier hinaus.', zh: '扔掉的蛋越来越多。', en: 'They throw out more and more eggs.' },
            { de: 'Sie werfen kaum noch Eier hinaus.', zh: '几乎不再扔蛋。', en: 'They hardly throw out eggs any more.' },
            { de: 'Sie werden selbst Kuckucke.', zh: '它们自己变成杜鹃。', en: 'They become cuckoos themselves.' }
          ],
          answer: 1,
          explain: { de: 'Strenge bringt nur noch Irrtümer.', zh: '挑剔只会带来认错。', en: 'Strictness then only brings mistakes.' }
        },
        {
          q: {
            de: '100 Nester, in 10 davon ein Kuckucksei. Jedes unerkannte kostet 4 Junge, erkannt wird die Hälfte. Wie viele Junge gehen dadurch verloren?',
            zh: '100 个巢，其中 10 个有杜鹃蛋。没认出的每枚损失 4 只幼鸟，能认出一半。共损失多少只？',
            en: '100 nests, a cuckoo egg in 10 of them. Every unrecognised one costs 4 young, half are recognised. How many young are lost through this?'
          },
          options: [{ de: '40', zh: '40', en: '40' }, { de: '20', zh: '20', en: '20' }, { de: '5', zh: '5', en: '5' }],
          answer: 1,
          explain: { de: '5 unerkannte mal 4.', zh: '5 枚没认出，乘以 4。', en: '5 unrecognised ones times 4.' }
        }
      ]
    }
  ]
});
