/* J-C13 · Ratte im Labyrinth: Lernt sie auch ohne Belohnung? / 迷宫里的老鼠：没有奖励也会学习吗？ / Rat in the maze: does it learn without a reward? */
Lab.lesson({
  id: 'J-C13',
  requires: [{ src: 'sims/ratte3d.js', module: true }],
  sim: () => Sims.ratte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tage', g: 'immer', d: 1, locked: ['g', 'd'] },
      text: {
        de: 'Um 1930 ließ der Psychologe Edward Tolman Ratten durch ein Labyrinth laufen, einmal am Tag. Gezählt wurde, wie oft sie in eine **Sackgasse** liefen.\n\nGruppe 1 fand am Ende **immer** Futter. Gruppe 2 fand **nie** etwas. (Gefressen haben alle später im Käfig.) Unsere Kurven sind geglättete Modellwerte nach diesen Versuchen.',
        zh: '1930 年前后，心理学家爱德华·托尔曼让老鼠每天走一次迷宫，数它们走进**死路**的次数。\n\n第一组在终点**总能**找到食物，第二组**从来**找不到。（它们后来都在笼子里吃了东西。）我们的曲线是根据这些实验平滑得到的模型值。',
        en: 'Around 1930 the psychologist Edward Tolman let rats run through a maze, once a day. He counted how often they ran into a **dead end**.\n\nGroup 1 **always** found food at the end. Group 2 **never** found anything. (All of them ate later in their cage.) Our curves are smoothed model values based on these experiments.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tage', g: 'ab11', d: 12, hide: true, locked: ['g', 'd'] },
      text: {
        de: 'Gruppe 3 findet zehn Tage lang nichts und macht viele Irrwege. Am **11. Tag** liegt zum ersten Mal Futter im Ziel. Was geschieht am **12. Tag**?',
        zh: '第三组十天里什么也没找到，走错很多次。**第 11 天**终点第一次有了食物。**第 12 天**会怎样？',
        en: 'Group 3 finds nothing for ten days and takes many wrong turns. On **day 11** there is food at the goal for the first time. What happens on **day 12**?'
      },
      options: [
        { de: 'Sie beginnt jetzt erst langsam zu lernen.', zh: '它们这才慢慢开始学。', en: 'It only now slowly starts to learn.' },
        { de: 'Sie macht fast so wenige Irrwege wie Gruppe 1.', zh: '走错的次数几乎和第一组一样少。', en: 'It takes almost as few wrong turns as group 1.' },
        { de: 'Nichts ändert sich.', zh: '没有变化。', en: 'Nothing changes.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tage', g: 'immer', d: 1, reset: true },
      text: { de: 'Stelle **Tag 12** ein und vergleiche alle **drei** Gruppen.', zh: '调到**第 12 天**，比较全部**三组**。', en: 'Set **day 12** and compare all **three** groups.' },
      goal: s => ['t:immer:12', 't:nie:12', 't:ab11:12'].every(x => s.seen.includes(x)),
      done: {
        de: 'Gruppe 1: etwa 2,5 Irrwege. Gruppe 2: rund 7. Gruppe 3 springt von 7 auf **2,7**, über Nacht.\n\nSo schnell lernt niemand ein ganzes Labyrinth. Sie hatte den Weg also schon **vorher** gelernt und es nur nicht gezeigt. Tolman nannte das **latentes**, also verborgenes Lernen. Wissen und Zeigen sind zweierlei.',
        zh: '第一组：约走错 2.5 次。第二组：约 7 次。第三组一夜之间从 7 次跳到 **2.7** 次。\n\n没有谁能这么快学会整个迷宫。所以它们**早就**学会了路，只是没有表现出来。托尔曼称之为**潜伏学习**。会和表现出来是两回事。',
        en: 'Group 1: about 2.5 wrong turns. Group 2: about 7. Group 3 jumps from 7 to **2.7**, overnight.\n\nNobody learns a whole maze that fast. So it had already learned the way **before** and just not shown it. Tolman called this **latent**, that is hidden, learning. Knowing and showing are two different things.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'umweg', b: 'b', hide: true, locked: ['b'] },
      text: {
        de: 'Ein anderes Labyrinth: Weg 1 ist kurz, Weg 2 mittel, Weg 3 lang. Die Ratte kennt alle drei. Heute ist Weg 1 bei **B** versperrt, **hinter** der Stelle, an der Weg 2 wieder auf Weg 1 trifft. Sie läuft gegen die Sperre und kehrt um. Was wählt eine Ratte, die einen **Plan** des Labyrinths im Kopf hat?',
        zh: '另一个迷宫：路 1 短，路 2 中等，路 3 长，老鼠都走过。今天路 1 在 **B** 处被堵住，位置在路 2 重新汇入路 1 **之后**。它碰到障碍后折回。如果老鼠脑中有迷宫的**地图**，它会选哪条？',
        en: 'Another maze: way 1 is short, way 2 medium, way 3 long. The rat knows all three. Today way 1 is blocked at **B**, **behind** the place where way 2 joins way 1 again. It runs into the barrier and turns back. What does a rat choose that has a **plan** of the maze in its head?'
      },
      options: [
        { de: 'Weg 2, den nächstkürzeren', zh: '路 2，次短的那条', en: 'way 2, the next shortest' },
        { de: 'noch einmal Weg 1', zh: '再走一次路 1', en: 'way 1 once again' },
        { de: 'gleich Weg 3', zh: '直接走路 3', en: 'way 3 at once' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'umweg', b: 'frei', reset: true },
      text: { de: 'Setze die Sperre an **A** und an **B**.', zh: '把障碍分别放在 **A** 和 **B**。', en: 'Put the barrier at **A** and at **B**.' },
      goal: s => s.seen.includes('u:a') && s.seen.includes('u:b'),
      done: {
        de: 'Sperre bei A: Weg 2 führt daran vorbei, also Weg 2. Sperre bei B: Auch Weg 2 mündet davor. Wer nur gelernt hat „zuerst 1, dann 2“, läuft noch einmal gegen die Wand.\n\nDie meisten Ratten in Tolmans Versuch nahmen gleich Weg 3. Das passt zu einer **Karte im Kopf**.',
        zh: '障碍在 A：路 2 绕得过去，所以走路 2。障碍在 B：路 2 也汇入它的前面。只学会“先走 1，再走 2”的，会再次撞墙。\n\n在托尔曼的实验里，多数老鼠直接走了路 3。这与**脑中的地图**相符。',
        en: 'Barrier at A: way 2 leads past it, so way 2. Barrier at B: way 2 also joins in front of it. Whoever has only learned “first 1, then 2” runs into the wall again.\n\nMost rats in Tolman\'s experiment took way 3 at once. That fits a **map in the head**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stern', lampe: 'ziel', idee: 'karte', hide: true, locked: ['lampe', 'idee'] },
      text: {
        de: 'In einem dritten Versuch gingen zwölf Arme von einem Tisch aus. Viele Ratten wählten Arm 6, der genau zum Futterplatz zeigte. Über dem Futterplatz hing aber eine **Lampe**. Beweist der Versuch die Karte im Kopf?',
        zh: '第三个实验：桌子向外伸出十二条通道。许多老鼠选了正对食物的 6 号。但是食物上方挂着一盏**灯**。这个实验证明了脑中的地图吗？',
        en: 'In a third experiment twelve arms led away from a table. Many rats chose arm 6, which pointed exactly to the food place. But a **lamp** hung above the food place. Does the experiment prove the map in the head?'
      },
      options: [
        { de: 'Nein, sie könnten auch einfach zum Licht gelaufen sein.', zh: '没有，它们也可能只是朝灯光走。', en: 'No, they could also simply have run towards the light.' },
        { de: 'Ja, Arm 6 ist der richtige.', zh: '证明了，6 号是对的。', en: 'Yes, arm 6 is the right one.' },
        { de: 'Nein, Ratten sind blind.', zh: '没有，老鼠是瞎的。', en: 'No, rats are blind.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stern', lampe: 'ziel', idee: 'karte', reset: true },
      text: {
        de: 'Baue den Versuch so um, dass die beiden Vermutungen **verschiedene** Arme vorhersagen. Sieh dir dann **beide** Vorhersagen an.',
        zh: '改动实验，使两种假设预言**不同**的通道，然后看看**两种**预言。',
        en: 'Change the experiment so that the two ideas predict **different** arms. Then look at **both** predictions.'
      },
      goal: s => s.seen.includes('s:weg:karte') && s.seen.includes('s:weg:licht'),
      done: {
        de: 'Hängt die Lampe über dem Futter, sagen beide Ideen Arm 6 voraus. Der Versuch kann dann **nicht entscheiden**. Hängt sie woanders, steht 6 gegen 10.\n\nSo plant man einen guten Versuch: Es darf nur eine Erklärung übrig bleiben. Spätere Versuche mit verschobenen Merkmalen zeigten, dass Ratten beides nutzen: Zeichen in der Umgebung und ein Gefühl für den Ort.',
        zh: '灯在食物上方时，两种想法都预言 6 号，实验**无法判定**。灯在别处时，就是 6 对 10。\n\n好的实验就这样设计：只能剩下一种解释。后来移动标志物的实验表明，老鼠两样都用：周围的标志和对位置的感觉。',
        en: 'If the lamp hangs above the food, both ideas predict arm 6. Then the experiment **cannot decide**. If it hangs somewhere else, it is 6 against 10.\n\nThis is how a good experiment is planned: only one explanation may be left over. Later experiments with moved landmarks showed that rats use both: signs in the surroundings and a feeling for the place.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'umweg', b: 'frei' },
      text: {
        de: 'Im Gehirn von Ratten fand John O\'Keefe 1971 tatsächlich **Ortszellen**: Jede wird nur an einer bestimmten Stelle im Raum aktiv. Dafür gab es 2014 den Nobelpreis, zusammen mit May-Britt und Edvard Moser. Auch wir haben solche Zellen.\n\n**Zum Ausprobieren:** Zeichne deinen Schulweg aus dem Kopf als Karte. Dann überlege: Welchen Weg nimmst du, wenn die wichtigste Straße gesperrt ist?',
        zh: '1971 年，约翰·奥基夫真的在老鼠脑中发现了**位置细胞**：每个细胞只在空间里某个特定的地方活跃。2014 年，他与迈-布里特·莫泽和爱德华·莫泽一起因此获得诺贝尔奖。我们也有这样的细胞。\n\n**动手试试：** 凭记忆把上学的路画成地图。然后想一想：最主要的那条街封了，你走哪条？',
        en: 'In the brain of rats John O\'Keefe in 1971 actually found **place cells**: each becomes active only at a certain place in space. For this there was the Nobel Prize in 2014, together with May-Britt and Edvard Moser. We have such cells too.\n\n**Try it out:** draw your way to school as a map from memory. Then think: which way do you take if the main street is closed?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Woran erkennt man, dass Gruppe 3 schon vor Tag 11 gelernt hatte?',
            zh: '从哪里看出第三组在第 11 天之前就已经学会了？',
            en: 'How can you tell that group 3 had already learned before day 11?'
          },
          options: [
            { de: 'Sie lief von Anfang an fehlerfrei.', zh: '它们一开始就没有走错。', en: 'It ran without mistakes from the start.' },
            { de: 'Ihre Fehler fielen sofort, nicht nach und nach.', zh: '错误一下子减少，而不是慢慢减少。', en: 'Its mistakes dropped at once, not little by little.' },
            { de: 'Sie fraß mehr als Gruppe 1.', zh: '它们比第一组吃得多。', en: 'It ate more than group 1.' }
          ],
          answer: 1,
          explain: { de: 'Ein einziger Lauf mit Futter genügte.', zh: '只有一次带食物的奔跑就够了。', en: 'A single run with food was enough.' }
        },
        {
          q: {
            de: 'Wozu brauchte Tolman die Gruppe, die **nie** Futter bekam?',
            zh: '托尔曼为什么需要**从来没有**食物的那一组？',
            en: 'What did Tolman need the group for that **never** got food?'
          },
          options: [
            { de: 'Um Futter zu sparen.', zh: '为了节省食物。', en: 'To save food.' },
            { de: 'Weil er zu viele Ratten hatte.', zh: '因为老鼠太多。', en: 'Because he had too many rats.' },
            { de: 'Um zu sehen, was ohne Futter am 12. Tag passiert wäre.', zh: '为了知道没有食物时第 12 天会怎样。', en: 'To see what would have happened on day 12 without food.' }
          ],
          answer: 2,
          explain: { de: 'Das ist eine Kontrollgruppe.', zh: '这就是对照组。', en: 'This is a control group.' }
        },
        {
          q: {
            de: 'Ein Kind fährt jeden Tag im Bus mit und achtet nicht auf den Weg. Als es einmal laufen muss, findet es hin. Was ist das am ehesten?',
            zh: '孩子每天坐公交，并没有留意路线。有一次必须走路，却找到了。这最像什么？',
            en: 'A child rides the bus every day without paying attention to the way. When it has to walk one day, it finds the way. What is this most likely?'
          },
          options: [
            { de: 'latentes Lernen', zh: '潜伏学习', en: 'latent learning' },
            { de: 'ein Reflex', zh: '反射', en: 'a reflex' },
            { de: 'angeborenes Wissen', zh: '天生的知识', en: 'inborn knowledge' }
          ],
          answer: 0,
          explain: { de: 'Gelernt, ohne es zu zeigen.', zh: '学会了，却没有表现出来。', en: 'Learned without showing it.' }
        },
        {
          q: {
            de: 'Ein Hund findet ein verstecktes Leckerli. Hat er gesehen oder gerochen, wo es liegt? Welcher Versuch entscheidet das?',
            zh: '狗找到了藏起来的零食。它是看到的还是闻到的？哪个实验能判定？',
            en: 'A dog finds a hidden treat. Did it see or smell where it lies? Which experiment decides this?'
          },
          options: [
            { de: 'das Leckerli heimlich an eine andere Stelle legen', zh: '偷偷把零食换到别处', en: 'secretly putting the treat in another place' },
            { de: 'denselben Versuch zehnmal wiederholen', zh: '同样的实验重复十次', en: 'repeating the same experiment ten times' },
            { de: 'ein größeres Leckerli nehmen', zh: '换一块更大的零食', en: 'taking a larger treat' }
          ],
          answer: 0,
          explain: { de: 'Jetzt führen Auge und Nase zu verschiedenen Orten.', zh: '这时眼睛和鼻子指向不同的地方。', en: 'Now eye and nose lead to different places.' }
        }
      ]
    }
  ]
});
