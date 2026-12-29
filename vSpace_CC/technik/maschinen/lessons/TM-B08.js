/* TM-B08 · Segeln: im Zickzack gegen den Wind / 帆船：走之字形逆风前进 / Sailing: zigzagging against the wind */
Lab.lesson({
  id: 'TM-B08',
  requires: [{ src: 'sims/segel3d.js', module: true }],
  sim: () => Sims.segel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kurs', w: 120, reset: true, locked: ['w'] },
      text: {
        de: 'Ein Segel ist kein Sack, in den der Wind bläst. Es wirkt meist wie ein **Flügel**: Der Wind strömt an beiden Seiten vorbei, wird umgelenkt und zieht das Segel quer zu sich.\n\nDer **Kurs** ist hier der Winkel zwischen dem Bug und der Richtung, aus der der Wind kommt.',
        zh: '帆不是一个让风吹鼓的口袋。大多数时候它像**机翼**：风从两侧流过，被偏转，于是横向拉动帆。\n\n这里的**航向**，是船头和风吹来的方向之间的夹角。',
        en: 'A sail is not a bag into which the wind blows. Mostly it works like a **wing**: the wind flows past on both sides, is turned aside and pulls the sail across.\n\nHere the **course** is the angle between the bow and the direction from which the wind comes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kurs', w: 90, hide: true, locked: ['w'] },
      text: {
        de: 'Unser Boot mit einem großen Segel fährt bei 10 Knoten Wind. Wann ist es am schnellsten?',
        zh: '我们的船只有一面大帆，风速 10 节。什么时候最快？',
        en: 'Our boat with one large sail sails in 10 knots of wind. When is it fastest?'
      },
      options: [
        { de: 'wenn der Wind genau von hinten kommt', zh: '风正好从后面来', en: 'when the wind comes straight from behind' },
        { de: 'wenn der Wind von der Seite kommt', zh: '风从侧面来', en: 'when the wind comes from the side' },
        { de: 'Die Richtung ist egal.', zh: '方向无所谓。', en: 'The direction does not matter.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kurs', w: 120, reset: true },
      text: {
        de: 'Miss die Fahrt bei Wind von der **Seite (90°)** und von **hinten (180°)**.',
        zh: '测量风从**侧面（90°）**和从**后面（180°）**来时的航速。',
        en: 'Measure the speed with the wind from the **side (90°)** and from **behind (180°)**.'
      },
      goal: s => s.seen.includes('w:90') && s.seen.includes('w:180'),
      done: {
        de: '6,5 Knoten gegen 4,2 Knoten. Von hinten schiebt der Wind nur, und je schneller das Boot fährt, desto weniger Wind spürt es noch. Von der Seite bleibt der Wind im Segel immer kräftig.',
        zh: '6.5 节对 4.2 节。风从后面来只是推，船越快，感到的风就越弱。风从侧面来，帆上的风始终很强。',
        en: '6.5 knots against 4.2 knots. From behind the wind only pushes, and the faster the boat goes, the less wind it still feels. From the side the wind in the sail always stays strong.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kurs', w: 90, reset: true },
      text: {
        de: 'Drehe den Bug nach und nach **in den Wind**. Ab wann geht nichts mehr? Vergleiche **45°** und **30°**.',
        zh: '把船头慢慢转**向风**。到什么角度就走不动了？比较 **45°** 和 **30°**。',
        en: 'Turn the bow little by little **into the wind**. From when on does nothing work any more? Compare **45°** and **30°**.'
      },
      goal: s => s.seen.includes('w:45') && s.seen.includes('w:30'),
      done: {
        de: 'Bei 45° fährt das Boot noch mit 4,8 Knoten, und zwar **schräg gegen** den Wind! Bei 30° flattert das Segel nur. Diesen Bereich nennen Segler die **No-go-Zone**.',
        zh: '45° 时船还有 4.8 节，而且是**斜着迎风**走！30° 时帆只会飘。水手把这个范围叫**禁航区**。',
        en: 'At 45° the boat still makes 4.8 knots, and that at a slant **against** the wind! At 30° the sail only flaps. Sailors call this range the **no-go zone**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kiel', kiel: true, reset: true },
      text: {
        de: 'Der Wind zieht das Segel vor allem **zur Seite**. Warum fährt das Boot trotzdem voran? Ziehe das **Schwert** hoch.',
        zh: '风主要把帆往**侧面**拉。船为什么还会向前走？把**稳向板**提起来看看。',
        en: 'The wind pulls the sail mostly **sideways**. Why does the boat still move ahead? Pull up the **centreboard**.'
      },
      goal: s => s.seen.includes('f:0') && s.seen.includes('f:1'),
      done: {
        de: 'Das Schwert ist eine Platte unter dem Rumpf. Längs gleitet sie leicht durchs Wasser, quer fast gar nicht. So bleibt von der schrägen Kraft nur der Teil **nach vorn** wirksam. Ohne Schwert treibt das Boot einfach weg.',
        zh: '稳向板是船底的一块板。顺着走很容易划过水，横着几乎推不动。于是斜着的力里，只有**向前**的那部分起作用。没有它，船就漂走了。',
        en: 'The centreboard is a plate under the hull. Lengthwise it glides easily through the water, sideways hardly at all. So of the slanting force only the part **forwards** takes effect. Without a centreboard the boat simply drifts away.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreuz', w2: 60, n: 1, hide: true, locked: ['w2', 'n'] },
      text: {
        de: 'Das Ziel liegt genau dort, wo der Wind herkommt. Das Boot fährt im Zickzack, immer 60° zum Wind. Einmal wendet es nur **einmal**, einmal **fünfmal**. Welcher Weg ist länger?',
        zh: '目的地正好在风吹来的方向。船走之字形，始终与风成 60°。一次只转向**一次**，另一次转向**五次**。哪条路更长？',
        en: 'The destination lies exactly where the wind comes from. The boat zigzags, always at 60° to the wind. In one case it turns only **once**, in the other **five times**. Which way is longer?'
      },
      options: [
        { de: 'der mit einer Wendung', zh: '转一次的', en: 'the one with one turn' },
        { de: 'der mit fünf Wendungen', zh: '转五次的', en: 'the one with five turns' },
        { de: 'Beide sind gleich lang.', zh: '两条一样长。', en: 'Both are equally long.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kreuz', w2: 60, n: 1, reset: true },
      text: {
        de: 'Prüfe **1** und **5** Wendungen. Suche dann den Winkel, mit dem das Boot am **schnellsten** ankommt. (Zeitverlust beim Wenden zählen wir nicht.)',
        zh: '检查转向 **1** 次和 **5** 次。然后找出**最快**到达的角度。（转向损失的时间不算。）',
        en: 'Check **1** and **5** turns. Then find the angle with which the boat arrives **fastest**. (We do not count time lost in turning.)'
      },
      goal: s => s.seen.includes('n:1') && s.seen.includes('n:5') && s.seen.includes('k:45') && s.seen.includes('k:50') && s.seen.includes('k:40'),
      done: {
        de: 'Die Zahl der Wendungen ändert den Weg nicht: Jedes Stück kommt gleich gut voran. Der beste Winkel ist **45°**: 17,7 Minuten. Bei 40° wäre der Weg kürzer, aber das Boot viel langsamer. Bei 60° ist es schnell, fährt aber den doppelten Weg.',
        zh: '转向次数不改变路程：每一段前进的效率都一样。最好的角度是 **45°**：17.7 分钟。40° 时路更短，船却慢得多；60° 时船快，路程却是两倍。',
        en: 'The number of turns does not change the way: every piece makes equally good progress. The best angle is **45°**: 17.7 minutes. At 40° the way would be shorter but the boat much slower. At 60° it is fast but sails twice the distance.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Wind kommt aus Norden. Welchen Kurs kann unser Boot **nicht** direkt segeln?',
            zh: '风从北方吹来。我们的船**不能**直接驶向哪个方向？',
            en: 'The wind comes from the north. Which course can our boat **not** sail directly?'
          },
          options: [{ de: 'nach Süden', zh: '向南', en: 'to the south' }, { de: 'nach Norden', zh: '向北', en: 'to the north' }, { de: 'nach Osten', zh: '向东', en: 'to the east' }],
          answer: 1,
          explain: { de: 'Genau gegen den Wind steht das Segel ohne Kraft.', zh: '正对着风，帆没有力。', en: 'Straight against the wind the sail has no force.' }
        },
        {
          q: { de: 'Wozu dient das Schwert?', zh: '稳向板有什么用？', en: 'What is the centreboard for?' },
          options: [
            { de: 'Es verhindert das Wegtreiben zur Seite.', zh: '防止船横着漂走。', en: 'It prevents drifting sideways.' },
            { de: 'Es bremst das Boot im Hafen.', zh: '在港口给船刹车。', en: 'It brakes the boat in the harbour.' },
            { de: 'Es lenkt das Boot.', zh: '给船转向。', en: 'It steers the boat.' }
          ],
          answer: 0,
          explain: { de: 'Zum Lenken gibt es das Ruder am Heck.', zh: '转向靠船尾的舵。', en: 'For steering there is the rudder at the stern.' }
        },
        {
          q: {
            de: 'Zwei gleich schnelle Boote kreuzen mit demselben Winkel. Eines macht viele kurze, eines wenige lange Schläge. Warum gewinnt in Wirklichkeit oft das mit wenigen?',
            zh: '两条一样快的船以同样的角度逆风航行。一条走许多短段，一条走几条长段。为什么实际上往往是转向少的赢？',
            en: 'Two equally fast boats beat at the same angle. One makes many short legs, one few long ones. Why does the one with few often win in reality?'
          },
          options: [
            { de: 'Sein Weg ist kürzer.', zh: '它的路程更短。', en: 'Its way is shorter.' },
            { de: 'Der Wind ist dort stärker.', zh: '那里风更大。', en: 'The wind is stronger there.' },
            { de: 'Jede Wendung kostet Fahrt.', zh: '每次转向都会损失航速。', en: 'Every turn costs speed.' }
          ],
          answer: 2,
          explain: { de: 'Beim Wenden geht der Bug kurz durch die No-go-Zone.', zh: '转向时，船头会短暂穿过禁航区。', en: 'In turning, the bow briefly passes through the no-go zone.' }
        }
      ]
    }
  ]
});
