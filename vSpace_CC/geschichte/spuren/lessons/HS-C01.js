/* HS-C01 · Eratosthenes misst die Erde mit einem Schatten / 埃拉托色尼：用影子测量地球 / Eratosthenes measures the Earth with a shadow */
Lab.lesson({
  id: 'HS-C01',
  requires: [{ src: 'sims/eratosthenes3d.js', module: true }],
  sim: () => Sims.eratosthenes3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'form', erde: 'flach', hide: true, locked: ['erde'] },
      text: {
        de: 'Ägypten, etwa 240 v. Chr. **Eratosthenes** leitet die berühmte Bibliothek von Alexandria. Er weiß: In **Syene** (heute Assuan) steht die Sonne am Mittag der Sommersonnenwende genau senkrecht. Ein Stab wirft dort keinen Schatten.\n\nUnd in Alexandria, weit im Norden, am selben Tag zur selben Stunde?',
        zh: '埃及，大约公元前 240 年。**埃拉托色尼**主管著名的亚历山大图书馆。他知道：在**赛伊尼**（今天的阿斯旺），夏至正午太阳正好在头顶，竿子没有影子。\n\n那么同一天、同一时刻，在北边很远的亚历山大呢？',
        en: 'Egypt, about 240 BC. **Eratosthenes** heads the famous library of Alexandria. He knows: in **Syene** (today Aswan) the Sun stands exactly overhead at noon on the summer solstice. A stick casts no shadow there.\n\nAnd in Alexandria, far to the north, on the same day at the same hour?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'form', erde: 'flach', hide: true, locked: ['erde'] },
      text: {
        de: 'Die Sonne ist sehr weit weg, ihre Strahlen kommen überall **parallel** an. Angenommen, die Erde wäre **flach**: Welchen Schatten hätte der Stab in Alexandria, wenn er in Syene keinen hat?',
        zh: '太阳非常远，到处的阳光都是**平行**的。假如大地是**平的**：赛伊尼的竿子没有影子时，亚历山大的竿子影子怎样？',
        en: 'The Sun is very far away, its rays arrive **parallel** everywhere. Suppose the Earth were **flat**: what shadow would the stick in Alexandria have if the one in Syene has none?'
      },
      options: [{ de: 'einen langen', zh: '很长', en: 'a long one' }, { de: 'einen kurzen', zh: '较短', en: 'a short one' }, { de: 'gar keinen', zh: '完全没有', en: 'none at all' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'form', erde: 'flach', reset: true },
      text: { de: 'Vergleiche die flache mit der **runden** Erde.', zh: '比较平的大地和**圆的**地球。', en: 'Compare the flat with the **round** Earth.' },
      goal: s => s.seen.includes('f:flach') && s.seen.includes('f:rund'),
      done: {
        de: 'In Alexandria gab es einen Schatten. Auf einer runden Erde zeigt „oben“ überall woandershin. Stab und Sonnenstrahl bilden dort **7,2°**, bei einem Stab von 1 m macht das 12,6 cm Schatten. Derselbe Winkel liegt am **Erdmittelpunkt** zwischen beiden Städten.',
        zh: '亚历山大是有影子的。在圆的地球上，各地的“上”指向不同方向。那里竿子与阳光成 **7.2°**，1 m 高的竿子影长 12.6 cm。两座城市在**地心**所夹的，也是这个角。',
        en: 'In Alexandria there was a shadow. On a round Earth "up" points somewhere else at every place. Stick and sunray form **7.2°** there, for a stick of 1 m this gives a shadow of 12.6 cm. The same angle lies at the **centre of the Earth** between the two cities.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weit', km: 800, hide: true, locked: ['km'] },
      text: {
        de: '800 km nördlich von Syene misst man 7,2°. Welcher Winkel ergibt sich **1600 km** nördlich?',
        zh: '赛伊尼以北 800 km 处测得 7.2°。以北 **1600 km** 处是多少度？',
        en: '800 km north of Syene 7.2° are measured. Which angle results **1600 km** to the north?'
      },
      options: [{ de: '3,6°', zh: '3.6°', en: '3.6°' }, { de: '7,2°', zh: '7.2°', en: '7.2°' }, { de: '14,4°', zh: '14.4°', en: '14.4°' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'weit', km: 0, reset: true },
      text: { de: 'Gehe nach **800 km** und dann nach **1600 km**.', zh: '先到 **800 km**，再到 **1600 km**。', en: 'Go to **800 km** and then to **1600 km**.' },
      goal: s => s.seen.includes('w:800') && s.seen.includes('w:1600'),
      done: {
        de: 'Winkel und Weg wachsen gemeinsam. 7,2° sind genau **ein Fünfzigstel** von 360°. Also ist der Weg von Syene nach Alexandria auch ein Fünfzigstel des ganzen Erdumfangs. Eratosthenes rechnete mit 5000 Stadien: 50 · 5000 = **250 000 Stadien**.',
        zh: '角度和路程一起增长。7.2° 正好是 360° 的**五十分之一**，所以赛伊尼到亚历山大的路程，也是地球周长的五十分之一。埃拉托色尼按 5000 斯塔德计算：50 × 5000 = **250 000 斯塔德**。',
        en: 'Angle and distance grow together. 7.2° are exactly **one fiftieth** of 360°. So the way from Syene to Alexandria is one fiftieth of the whole circumference too. Eratosthenes used 5000 stadia: 50 · 5000 = **250,000 stadia**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fehler', grad: 7.2, st: '157.5', hide: true, locked: ['grad', 'st'] },
      text: {
        de: 'Eratosthenes verschätzt sich beim Winkel um nur **1°** und misst 8,2° statt 7,2°. Um wie viel wird sein Erdumfang zu klein?',
        zh: '假如角度只错了 **1°**，测成 8.2° 而不是 7.2°，地球周长会小多少？',
        en: 'Suppose the angle is off by only **1°**: 8.2° instead of 7.2°. By how much does the circumference come out too small?'
      },
      options: [{ de: 'etwa 0,3 %', zh: '约 0.3 %', en: 'about 0.3%' }, { de: 'etwa 12 %', zh: '约 12 %', en: 'about 12%' }, { de: 'etwa 50 %', zh: '约 50 %', en: 'about 50%' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fehler', grad: 7.2, st: '157.5', reset: true },
      text: {
        de: 'Stelle **8,2°** ein. Gehe dann zurück auf **7,2°** und vergleiche beide **Stadien**.',
        zh: '调到 **8.2°**。再回到 **7.2°**，比较两种**斯塔德**。',
        en: 'Set **8.2°**. Then go back to **7.2°** and compare both **stadia**.'
      },
      goal: s => s.seen.includes('e:8.2:157.5') && s.seen.includes('e:7.2:185'),
      done: {
        de: 'Aus 250 000 werden 219 500 Stadien, 12 % weniger. Und wie lang war sein **Stadion**? Mit 157,5 m kommt man auf 39 400 km, mit 185 m auf 46 300 km. Der wahre Wert ist 40 000 km. Niemand weiß sicher, welches Stadion er meinte. Sicher ist: Die Größenordnung stimmte.',
        zh: '250 000 变成 219 500 斯塔德，少了 12 %。那么他用的**斯塔德**有多长？按 157.5 m 算是 39 400 km，按 185 m 算是 46 300 km。真实值是 40 000 km。他用的是哪一种，没有人能肯定。能肯定的是：大小估得很对。',
        en: '250,000 become 219,500 stadia, 12% less. And how long was his **stadion**? With 157.5 m the result is 39,400 km, with 185 m it is 46,300 km. The true value is 40,000 km. Nobody knows for certain which stadion he meant. What is certain: the order of magnitude was right.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'form', erde: 'rund' },
      text: {
        de: 'Dass die Erde rund ist, wussten Gelehrte schon vorher: Bei jeder Mondfinsternis ist ihr Schatten kreisförmig. Neu war die **Zahl**.\n\nEin wenig Glück war dabei. Syene liegt nicht genau südlich von Alexandria, und die 5000 Stadien waren stark gerundet. Die Fehler hoben sich zum Teil auf.\n\nDie Idee aber ist großartig: mit einem Stab, einem Schatten und einem Weg die ganze Erde messen, ohne sie zu umrunden.',
        zh: '学者们早就知道地球是圆的：每次月食，地球的影子都是圆形。新的是那个**数字**。\n\n其中也有一点运气。赛伊尼并不在亚历山大的正南方，5000 斯塔德也是个粗略的整数，几个误差有一部分互相抵消了。\n\n但这个想法非常了不起：只用一根竿子、一段影子和一段路程，不用绕地球一圈，就量出了整个地球。',
        en: 'Scholars had already known that the Earth is round: in every eclipse of the Moon its shadow is circular. What was new was the **number**.\n\nA little luck was involved. Syene does not lie exactly south of Alexandria, and the 5000 stadia were strongly rounded. The errors partly cancelled each other.\n\nBut the idea is magnificent: measuring the whole Earth with a stick, a shadow and a distance, without going around it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf einem fremden Planeten steht die Sonne am Ort A senkrecht. 300 km nördlich misst man zur selben Zeit 10°. Wie groß ist der Umfang?',
            zh: '在另一颗行星上，A 地太阳正在头顶；同一时刻，以北 300 km 处测得 10°。周长是多少？',
            en: 'On a foreign planet the Sun stands overhead at place A. 300 km to the north 10° are measured at the same time. How large is the circumference?'
          },
          options: [
            { de: '3000 km', zh: '3000 km', en: '3000 km' },
            { de: '10 800 km', zh: '10 800 km', en: '10,800 km' },
            { de: '108 000 km', zh: '108 000 km', en: '108,000 km' }
          ],
          answer: 1,
          explain: { de: '360 : 10 = 36, und 36 · 300 = 10 800', zh: '360 ÷ 10 = 36，36 × 300 = 10 800', en: '360 : 10 = 36, and 36 · 300 = 10,800' }
        },
        {
          q: {
            de: 'Warum müssen beide Winkel zur selben Tageszeit gemessen werden, nämlich am örtlichen Mittag?',
            zh: '为什么两地都要在当地正午测量？',
            en: 'Why must both angles be measured at the same time of day, at local noon?'
          },
          options: [
            { de: 'Weil sich der Schatten im Lauf des Tages ändert.', zh: '因为影子一天里会不断变化。', en: 'Because the shadow changes in the course of the day.' },
            { de: 'Weil die Erde nur mittags rund ist.', zh: '因为地球只有中午才是圆的。', en: 'Because the Earth is round only at noon.' },
            { de: 'Weil es sonst zu heiß ist.', zh: '因为别的时间太热。', en: 'Because otherwise it is too hot.' }
          ],
          answer: 0,
          explain: { de: 'Am Mittag zählt nur noch die Lage nach Norden oder Süden.', zh: '正午时，影子只取决于南北位置。', en: 'At noon only the position to the north or south counts.' }
        },
        {
          q: { de: 'Welche Annahme brauchte Eratosthenes?', zh: '埃拉托色尼需要哪个假设？', en: 'Which assumption did Eratosthenes need?' },
          options: [
            { de: 'Die Sonne ist kleiner als die Erde.', zh: '太阳比地球小。', en: 'The Sun is smaller than the Earth.' },
            { de: 'Alexandria liegt am Äquator.', zh: '亚历山大在赤道上。', en: 'Alexandria lies on the equator.' },
            { de: 'Die Sonnenstrahlen treffen überall parallel ein.', zh: '各地的阳光都是平行的。', en: 'The rays of the Sun arrive parallel everywhere.' }
          ],
          answer: 2,
          explain: {
            de: 'Sonst käme der Winkel zum Teil von der Nähe der Sonne.',
            zh: '否则，这个角会有一部分来自太阳离得近。',
            en: 'Otherwise part of the angle would come from the Sun being near.'
          }
        }
      ]
    }
  ]
});
