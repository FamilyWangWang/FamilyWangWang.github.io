/* TB-C03 · Hochhaus im Erdbeben / 地震中的高楼 / High-rise in an earthquake */
Lab.lesson({
  id: 'TB-C03',
  requires: [{ src: 'sims/beben3d.js', module: true }],
  sim: () => Sims.beben3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'drei', tb: 2.5, reset: true, locked: ['tb'] },
      text: {
        de: 'Drei Häuser auf wackelndem Boden: 3, 15 und 40 Stockwerke. Der Boden schwingt gleichmäßig hin und her.\n\nJedes Haus ist wie eine Stimmgabel: Stößt man es an, schwingt es in seinem eigenen Takt. Diese Zeit für einmal hin und her heißt **Eigenperiode**. Die Bewegung ist hier stark vergrößert gezeichnet.',
        zh: '晃动的地面上有三栋楼：3 层、15 层和 40 层。地面均匀地来回摆动。\n\n每栋楼都像一把音叉：推一下，就按自己的节拍摆动。来回一次的时间叫做**固有周期**。这里的摆动画得大了很多。',
        en: 'Three houses on shaking ground: 3, 15 and 40 storeys. The ground swings evenly to and fro.\n\nEvery house is like a tuning fork: if you knock it, it swings in its own rhythm. This time for once to and fro is called its **natural period**. The movement is drawn greatly enlarged here.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'drei', tb: 2.5, reset: true },
      text: {
        de: 'Verändere, wie schnell der Boden schwingt. Finde den Takt, bei dem sich das **niedrige blaue Haus** am stärksten aufschaukelt.',
        zh: '改变地面摆动的快慢。找出让**矮的蓝色楼房**晃得最厉害的节拍。',
        en: 'Change how fast the ground swings. Find the rhythm in which the **low blue house** builds up the strongest swing.'
      },
      goal: s => s.seen.includes('h3'),
      done: {
        de: 'Bei **0,3 s** trifft das Beben genau den Takt des Hauses. Jeder Stoß kommt im richtigen Moment, wie beim Anschubsen einer Schaukel. Das Dach schwingt dann 10-mal so weit wie der Boden. Das ist **Resonanz**.',
        zh: '在 **0.3 s** 时，地震正好合上了这栋楼的节拍。每一下都推在恰当的时刻，就像推秋千。楼顶的摆幅达到地面的 10 倍。这就是**共振**。',
        en: 'At **0.3 s** the earthquake exactly meets the rhythm of the house. Every push comes at the right moment, as when pushing a swing. The roof then swings 10 times as far as the ground. This is **resonance**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drei', tb: 0.3, hide: true, locked: ['tb'] },
      text: {
        de: 'Der Boden ruckelt weiter so schnell, einmal hin und her in 0,3 s. Was macht das Dach des **40-stöckigen Turms**?',
        zh: '地面继续这样快速抖动，0.3 s 来回一次。**40 层高楼**的楼顶会怎样？',
        en: 'The ground goes on jolting this fast, once to and fro in 0.3 s. What does the roof of the **40-storey tower** do?'
      },
      options: [
        { de: 'Es schwingt am weitesten von allen.', zh: '晃得最厉害。', en: 'It swings the farthest of all.' },
        { de: 'Es bleibt fast in Ruhe.', zh: '几乎不动。', en: 'It stays almost at rest.' },
        { de: 'Es bewegt sich genau wie der Boden.', zh: '和地面一模一样地动。', en: 'It moves exactly like the ground.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'drei', tb: 0.3, reset: true },
      text: {
        de: 'Sieh dir den Turm an. Finde dann den gefährlichen Takt für das **mittlere** und für das **höchste** Haus.',
        zh: '看看那座高楼。然后找出对**中间**那栋和**最高**那栋最危险的节拍。',
        en: 'Look at the tower. Then find the dangerous rhythm for the **middle** and for the **tallest** house.'
      },
      goal: s => s.seen.includes('h15') && s.seen.includes('h40'),
      done: {
        de: '1,5 s und 4,0 s. Faustregel: **Stockwerke geteilt durch 10** ergibt ungefähr die Eigenperiode in Sekunden. Schnelles Ruckeln gefährdet niedrige Häuser, langsames Wiegen hohe. Das Dach des Turms ist so träge, dass es schnellem Ruckeln gar nicht folgen kann.',
        zh: '1.5 s 和 4.0 s。经验法则：**层数除以 10**，大约就是固有周期的秒数。快速抖动对矮楼危险，缓慢摇摆对高楼危险。高楼的楼顶惯性太大，根本跟不上快速的抖动。',
        en: '1.5 s and 4.0 s. Rule of thumb: **storeys divided by 10** give roughly the natural period in seconds. Fast jolting endangers low houses, slow swaying tall ones. The roof of the tower is so inert that it cannot follow fast jolting at all.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schutz', tb: 1, schutz: 'ohne', hide: true, locked: ['tb', 'schutz'] },
      text: {
        de: 'Ein Haus mit zehn Stockwerken hat die Eigenperiode 1 s, und der Boden schwingt genau in diesem Takt. Nun stellt man es auf **weiche Gummilager**. Allein auf dem Gummi würde es nur einmal in 3 s hin und her schwingen. Wie weit schwingt sein Dach?',
        zh: '一栋十层楼的固有周期是 1 s，地面正好按这个节拍摆动。现在把它放在**柔软的橡胶支座**上。只靠橡胶的话，它 3 s 才来回一次。楼顶会摆多远？',
        en: 'A house with ten storeys has the natural period 1 s, and the ground swings exactly in this rhythm. Now it is put on **soft rubber bearings**. On the rubber alone it would swing to and fro only once in 3 s. How far does its roof swing?'
      },
      options: [
        { de: 'noch weiter als vorher, denn Gummi ist weich', zh: '比原来更远，因为橡胶是软的', en: 'even farther than before, for rubber is soft' },
        { de: 'genauso weit wie vorher', zh: '和原来一样', en: 'just as far as before' },
        { de: 'weniger als der Boden selbst', zh: '比地面本身还小', en: 'less than the ground itself' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'schutz', tb: 1, schutz: 'ohne', reset: true, locked: ['tb'] },
      text: {
        de: 'Vergleiche das Haus **ohne Schutz**, auf **Gummilagern** und mit einem schweren **Pendel im Dach**.',
        zh: '比较这栋楼**没有保护**、放在**橡胶支座**上和**楼顶装一个重摆**的情况。',
        en: 'Compare the house with **no protection**, on **rubber bearings** and with a heavy **pendulum at the top**.'
      },
      goal: s => ['s:ohne', 's:lager', 's:pendel'].every(x => s.seen.includes(x)),
      done: {
        de: '10-mal, 0,17-mal, 3,7-mal so weit wie der Boden. Auf Gummi schwingt das Haus viel zu langsam, um dem Boden zu folgen: Der Boden rutscht unter ihm hin und her. Das Pendel ist auf den Takt des Hauses abgestimmt und schwingt ihm entgegen. Es bremst, statt zu entkoppeln.',
        zh: '分别是地面的 10 倍、0.17 倍和 3.7 倍。放在橡胶上，楼的节拍太慢，跟不上地面：地面在它下面来回滑动。摆的节拍和楼调得一致，并朝相反方向摆动。它不是隔开震动，而是起刹车作用。',
        en: '10 times, 0.17 times, 3.7 times as far as the ground. On rubber the house swings much too slowly to follow the ground: the ground slides to and fro beneath it. The pendulum is tuned to the rhythm of the house and swings against it. It brakes instead of decoupling.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schutz', tb: 1, schutz: 'lager' },
      text: {
        de: 'Ingenieure fragen also nicht nur: „Wie stark ist das Haus?“, sondern auch: „In welchem Takt schwingt es, und in welchem der Boden?“\n\nEin echtes Beben enthält viele Takte zugleich. Weicher Boden verstärkt die langsamen, Fels eher die schnellen. Krankenhäuser in Japan stehen oft auf Gummilagern. Im Wolkenkratzer Taipei 101 hängt eine Kugel von 660 Tonnen, die vor allem das Schwanken im Sturm dämpft.',
        zh: '所以工程师不只问：“这栋楼有多结实？”还要问：“它按什么节拍摆动，地面又按什么节拍？”\n\n真正的地震同时包含许多节拍。软土会放大慢的，岩石上则多是快的。日本的医院常常建在橡胶支座上。台北 101 大楼里挂着一个 660 吨的大球，主要用来减轻大风中的摇晃。',
        en: 'So engineers do not only ask: "How strong is the house?" but also: "In which rhythm does it swing, and in which the ground?"\n\nA real earthquake contains many rhythms at the same time. Soft ground amplifies the slow ones, rock rather has fast ones. Hospitals in Japan often stand on rubber bearings. In the skyscraper Taipei 101 hangs a ball of 660 tonnes, which mainly damps the swaying in storms.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Beben schwingt vor allem mit 0,5 s. Welches Haus ist nach der Faustregel am meisten gefährdet?',
            zh: '一次地震的主要周期是 0.5 s。按经验法则，哪栋楼最危险？',
            en: 'An earthquake swings mainly with 0.5 s. Which house is most at risk according to the rule of thumb?'
          },
          options: [
            { de: 'das mit 5 Stockwerken', zh: '5 层的', en: 'the one with 5 storeys' },
            { de: 'das mit 20 Stockwerken', zh: '20 层的', en: 'the one with 20 storeys' },
            { de: 'das mit 50 Stockwerken', zh: '50 层的', en: 'the one with 50 storeys' }
          ],
          answer: 0,
          explain: { de: '5 : 10 = 0,5', zh: '5 : 10 = 0.5', en: '5 : 10 = 0.5' }
        },
        {
          q: { de: 'Warum schützt ein Gummilager bei schnellem Ruckeln?', zh: '快速抖动时，橡胶支座为什么能保护楼房？', en: 'Why does a rubber bearing protect against fast jolting?' },
          options: [
            { de: 'Weil es das Haus am Boden festklebt.', zh: '因为它把楼粘在地上。', en: 'Because it glues the house to the ground.' },
            { de: 'Weil es das Haus schwerer macht.', zh: '因为它让楼更重。', en: 'Because it makes the house heavier.' },
            {
              de: 'Weil das Haus darauf zu langsam schwingt, um dem Boden zu folgen.',
              zh: '因为楼在上面摆得太慢，跟不上地面。',
              en: 'Because the house swings too slowly on it to follow the ground.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Es verschiebt die Eigenperiode weit weg vom Takt des Bebens.',
            zh: '它把固有周期移到远离地震节拍的地方。',
            en: 'It shifts the natural period far away from the rhythm of the earthquake.'
          }
        },
        {
          q: { de: 'Du schiebst eine Schaukel an. Wann schwingt sie am höchsten?', zh: '你推秋千。什么时候荡得最高？', en: 'You push a swing. When does it go highest?' },
          options: [
            { de: 'wenn du möglichst schnell stößt', zh: '推得尽量快', en: 'when you push as fast as possible' },
            { de: 'wenn du im Takt der Schaukel stößt', zh: '按秋千自己的节拍推', en: 'when you push in the rhythm of the swing' },
            { de: 'wenn du sehr langsam schiebst', zh: '推得很慢', en: 'when you push very slowly' }
          ],
          answer: 1,
          explain: { de: 'Dann kommt jeder Stoß im passenden Moment.', zh: '这样每一下都推在合适的时刻。', en: 'Then every push comes at the right moment.' }
        }
      ]
    }
  ]
});
