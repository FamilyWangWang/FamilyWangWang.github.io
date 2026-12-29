/* HA-C01 · Eupalinos: ein Tunnel von zwei Seiten / 欧帕利诺斯：从两头挖通的隧道 / Eupalinos: a tunnel from two sides */
Lab.lesson({
  id: 'HA-C01',
  requires: [{ src: 'sims/samos3d.js', module: true }],
  sim: () => Sims.samos3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'dreieck', al: 22, locked: ['al'] },
      text: {
        de: 'Auf der griechischen Insel **Samos** ließ man vor etwa **2550 Jahren** einen Tunnel durch einen Berg graben: **1036 m** lang, für eine Wasserleitung. Der Baumeister hieß **Eupalinos**.\n\nZwei Gruppen gruben gleichzeitig, eine von jeder Seite. Sie hatten Hammer, Meißel und Öllampen, aber keinen Kompass und keine Karte. Trotzdem trafen sie sich im Berg.',
        zh: '大约 **2550 年前**，在希腊的**萨摩斯岛**上，人们为了引水，挖了一条穿山隧道，长 **1036 m**。工程师名叫**欧帕利诺斯**。\n\n两队人同时开挖，一边一队。他们有锤子、凿子和油灯，却没有指南针，也没有地图。可他们竟在山里会合了。',
        en: 'On the Greek island of **Samos** a tunnel was dug through a mountain about **2550 years ago**: **1036 m** long, for a water supply. The engineer was called **Eupalinos**.\n\nTwo teams dug at the same time, one from each side. They had hammers, chisels and oil lamps, but no compass and no map. All the same they met inside the mountain.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dreieck', al: 14, hide: true, locked: ['al'] },
      text: {
        de: 'Der Berg versperrt die Sicht. Man geht außen herum, immer nur genau nach Osten oder nach Norden, und misst: Der andere Eingang liegt **960 m** weiter östlich und **390 m** weiter nördlich. In welche Richtung muss man graben?',
        zh: '山挡住了视线。人们绕着山走，每一段都只朝正东或正北，边走边量，结果是：另一个洞口在东边 **960 m**、北边 **390 m** 处。应该朝哪个方向挖？',
        en: 'The mountain blocks the view. People walk around it, always exactly east or north, and measure: the other entrance lies **960 m** further east and **390 m** further north. In which direction must they dig?'
      },
      options: [
        { de: 'etwa 22° von Osten nach Norden', zh: '由正东向北偏约 22°', en: 'about 22° from east towards north' },
        { de: 'etwa 45° von Osten nach Norden', zh: '由正东向北偏约 45°', en: 'about 45° from east towards north' },
        { de: 'etwa 68° von Osten nach Norden', zh: '由正东向北偏约 68°', en: 'about 68° from east towards north' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'dreieck', al: 14, reset: true },
      text: { de: 'Drehe den Tunnel, bis er den anderen Eingang **trifft**.', zh: '转动隧道的方向，直到**对准**另一个洞口。', en: 'Turn the tunnel until it **hits** the other entrance.' },
      goal: s => s.seen.includes('d:22'),
      done: {
        de: 'Die beiden Strecken sind die Seiten eines **rechtwinkligen Dreiecks**, der Tunnel ist die lange Seite. Es genügt, vor dem Eingang ein kleines Dreieck mit demselben Verhältnis abzustecken, zum Beispiel 9,6 m und 3,9 m. Es zeigt in dieselbe Richtung. Der Grieche **Heron** beschrieb dieses Verfahren etwa 600 Jahre später. Ob Eupalinos genau so vorging, weiß man nicht.',
        zh: '这两段距离是一个**直角三角形**的两条直角边，隧道就是斜边。只要在洞口前按同样的比例摆一个小三角形，比如 9.6 m 和 3.9 m，它就指着同一个方向。大约 600 年后，希腊人**海伦**记下了这种方法。欧帕利诺斯是不是这样做的，没有人知道。',
        en: 'The two distances are sides of a **right-angled triangle**, the tunnel is the long side. It is enough to mark out a small triangle with the same ratio in front of the entrance, for example 9.6 m and 3.9 m. It points in the same direction. The Greek **Hero** described this method about 600 years later. Whether Eupalinos did exactly this is not known.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fehler', tr: 'gerade', e: 0.5, hide: true, locked: ['tr', 'e'] },
      text: {
        de: 'Beide Gruppen graben geradeaus, liegen aber jeweils um nur **0,5°** falsch, und zwar nach verschiedenen Seiten. Jede gräbt die halbe Länge, 518 m. Der Stollen ist 1,8 m breit. Wie weit liegen sie in der Mitte auseinander?',
        zh: '两队都直着挖，但方向各偏了 **0.5°**，而且偏向不同的两边。每队挖一半，518 m。坑道宽 1.8 m。到中间时，两条坑道相距多远？',
        en: 'Both teams dig straight on, but each is wrong by only **0.5°**, and to different sides. Each digs half the length, 518 m. The heading is 1.8 m wide. How far apart are they in the middle?'
      },
      options: [{ de: 'etwa 9 cm', zh: '约 9 cm', en: 'about 9 cm' }, { de: 'etwa 90 cm', zh: '约 90 cm', en: 'about 90 cm' }, { de: 'etwa 9 m', zh: '约 9 m', en: 'about 9 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fehler', tr: 'gerade', e: 0, reset: true },
      text: {
        de: 'Stelle **1°** Fehler ein und sorge dafür, dass sich die Gruppen **trotzdem** treffen.',
        zh: '把误差设成 **1°**，想办法让两队**仍然**会合。',
        en: 'Set an error of **1°** and make sure that the teams meet **all the same**.'
      },
      goal: s => s.seen.includes('f:haken:1'),
      done: {
        de: 'Der Trick: Kurz vor der Mitte biegt eine Gruppe ab und gräbt **quer** zur alten Richtung. Zwei Linien in einer Ebene, die nicht parallel sind, schneiden sich irgendwann. Im echten Tunnel sieht man nahe der Mitte tatsächlich solche Knicke. Außerdem konnte man sich in der Nähe an den Schlägen hören.',
        zh: '窍门是：快到中间时，一队拐弯，**横着**挖过去。同一平面内的两条线，只要不平行，总会相交。真正的隧道里，在靠近中间的地方确实能看到这样的拐弯。而且离得近了，还能听见对方的敲击声。',
        en: 'The trick: shortly before the middle one team turns off and digs **across** the old direction. Two lines in one plane that are not parallel meet somewhere. In the real tunnel such bends can indeed be seen near the middle. Besides, close by the teams could hear each other’s blows.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hoehe', art: 'zufall', mm: 5, hide: true, locked: ['art', 'mm'] },
      text: {
        de: 'Auch die **Höhe** muss stimmen. Man misst sie in **64** kleinen Schritten um den Berg. Jeder Blick ist um 5 mm falsch. Wann ist der Fehler am Ende am kleinsten?',
        zh: '**高度**也得对。人们分 **64** 小步，绕着山把高度传过去。每次瞄准都差 5 mm。什么情况下，最后的误差最小？',
        en: 'The **height** must be right as well. It is measured in **64** small steps around the mountain. Every sighting is wrong by 5 mm. When is the error at the end smallest?'
      },
      options: [
        { de: 'wenn jeder Blick zu hoch ist', zh: '每次都偏高', en: 'if every sighting is too high' },
        { de: 'wenn die Fehler zufällig mal hoch, mal tief sind', zh: '误差随机地时高时低', en: 'if the errors are randomly now high, now low' },
        { de: 'Beides ergibt denselben Fehler.', zh: '两种情况误差一样', en: 'Both give the same error.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'hoehe', art: 'immer', mm: 5, reset: true },
      text: { de: 'Vergleiche beide Arten von Fehlern bei **10 mm**.', zh: '在 **10 mm** 时，比较两种误差。', en: 'Compare both kinds of error at **10 mm**.' },
      goal: s => s.seen.includes('h:immer:10') && s.seen.includes('h:zufall:10'),
      done: {
        de: 'Immer zu hoch: 64 cm. Mal so, mal so: typisch nur etwa 8 cm. Zufällige Fehler heben sich zum Teil auf. Sie wachsen nur mit der **Wurzel** aus der Zahl der Schritte, und √64 = 8. Ein Fehler, der immer in dieselbe Richtung geht, ist viel gefährlicher. Beim echten Tunnel lagen die Gruppen in der Höhe nur wenige Dezimeter auseinander.',
        zh: '总是偏高：64 cm。时高时低：通常只有 8 cm 左右。随机误差会互相抵消一部分，只按步数的**平方根**增长，√64 = 8。总朝一个方向偏的误差危险得多。真正的隧道会合时，两队的高度只差几十厘米以内。',
        en: 'Always too high: 64 cm. Now this, now that: typically only about 8 cm. Random errors partly cancel out. They grow only with the **square root** of the number of steps, and √64 = 8. An error that always goes in the same direction is much more dangerous. In the real tunnel the teams were only a few decimetres apart in height.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fehler', tr: 'haken', e: 1 },
      text: {
        de: 'Der Tunnelboden ist fast waagerecht. Das Wasser floss in Tonrohren in einem **Graben** daneben, der nach und nach tiefer wird. So stimmte das Gefälle.\n\nWarum zwei Gruppen? In einem engen Stollen können nur ein oder zwei Leute gleichzeitig schlagen. Zwei Enden halbieren die Zeit.\n\nHeute misst man Tunnel mit Kreiselgeräten und Lasern. Der Gedanke ist derselbe geblieben: außen herum messen, innen geradeaus graben. Vor etwa 2450 Jahren nannte **Herodot** den Tunnel eines der größten Bauwerke der Griechen.',
        zh: '隧道的地面几乎是平的。水在旁边一条**沟**里的陶管中流动，沟越往前越深，坡度就有了。\n\n为什么要两队？狭窄的坑道里，同时只容得下一两个人敲凿。从两头挖，时间减半。\n\n今天，人们用陀螺仪和激光测量隧道，思路却没有变：在外面绕着量，在里面直着挖。大约 2450 年前，**希罗多德**把它列为希腊人最伟大的工程之一。',
        en: 'The floor of the tunnel is almost level. The water ran in clay pipes in a **trench** beside it that gets deeper bit by bit. In this way the gradient was right.\n\nWhy two teams? In a narrow heading only one or two people can strike at the same time. Two ends halve the time.\n\nToday tunnels are measured with gyroscopes and lasers. The idea has stayed the same: measure around the outside, dig straight on inside. About 2450 years ago **Herodotus** called the tunnel one of the greatest works of the Greeks.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Ziel liegt 80 m östlich und 60 m nördlich. Wie lang ist der gerade Weg dorthin?',
            zh: '目标在东边 80 m、北边 60 m 处。直线距离是多少？',
            en: 'A target lies 80 m to the east and 60 m to the north. How long is the straight way there?'
          },
          options: [{ de: '20 m', zh: '20 m', en: '20 m' }, { de: '100 m', zh: '100 m', en: '100 m' }, { de: '140 m', zh: '140 m', en: '140 m' }],
          answer: 1,
          explain: { de: '80² + 60² = 10 000 = 100².', zh: '80² + 60² = 10 000 = 100²。', en: '80² + 60² = 10,000 = 100².' }
        },
        {
          q: {
            de: 'Zwei Gruppen graben 1000 m aufeinander zu. Ihr Richtungsfehler wird doppelt so groß (und bleibt klein). Wie ändert sich ihr Abstand in der Mitte?',
            zh: '两队相向挖一条 1000 m 的隧道。方向误差变成两倍（仍然很小）。到中间时的间距怎么变？',
            en: 'Two teams dig 1000 m towards each other. Their error in direction doubles (and stays small). How does the distance between them in the middle change?'
          },
          options: [
            { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
            { de: 'Er vervierfacht sich.', zh: '变成四倍。', en: 'It becomes four times as large.' },
            { de: 'Er verdoppelt sich etwa.', zh: '大约变成两倍。', en: 'It roughly doubles.' }
          ],
          answer: 2,
          explain: {
            de: 'Bei kleinen Winkeln wächst der seitliche Abstand im gleichen Verhältnis.',
            zh: '角度很小时，侧向偏离按同样的比例增大。',
            en: 'For small angles the sideways distance grows in the same ratio.'
          }
        },
        {
          q: {
            de: '100 Messungen haben jeweils einen zufälligen Fehler von 2 mm. Wie groß ist der Fehler der Summe typischerweise?',
            zh: '测量 100 次，每次随机误差 2 mm。总和的误差通常有多大？',
            en: '100 measurements each have a random error of 2 mm. How large is the error of the sum typically?'
          },
          options: [{ de: '20 mm', zh: '20 mm', en: '20 mm' }, { de: '2 mm', zh: '2 mm', en: '2 mm' }, { de: '200 mm', zh: '200 mm', en: '200 mm' }],
          answer: 0,
          explain: { de: '√100 = 10, und 10 · 2 mm = 20 mm.', zh: '√100 = 10，10 × 2 mm = 20 mm。', en: '√100 = 10, and 10 · 2 mm = 20 mm.' }
        },
        {
          q: { de: 'Warum bog man kurz vor der Mitte ab?', zh: '为什么快到中间时要拐弯？', en: 'Why did they turn off shortly before the middle?' },
          options: [
            { de: 'Damit sich die beiden Stollen sicher kreuzen.', zh: '让两条坑道一定能相交。', en: 'So that the two headings are sure to cross.' },
            { de: 'Damit das Wasser schneller fließt.', zh: '让水流得更快。', en: 'So that the water flows faster.' },
            { de: 'Damit mehr Licht hereinkommt.', zh: '让更多光线照进来。', en: 'So that more light comes in.' }
          ],
          answer: 0,
          explain: { de: 'Zwei fast parallele Stollen könnten aneinander vorbeilaufen.', zh: '两条几乎平行的坑道可能擦肩而过。', en: 'Two almost parallel headings could pass each other by.' }
        }
      ]
    }
  ]
});
