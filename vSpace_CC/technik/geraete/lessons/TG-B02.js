/* TG-B02 · Der Staubsauger ohne Beutel: Staub aus der Kurve werfen / 无袋吸尘器：把灰尘甩出去 / The bagless vacuum cleaner: throwing dust out of the bend */
Lab.lesson({
  id: 'TG-B02',
  requires: [{ src: 'sims/zyklon3d.js', module: true }],
  sim: () => Sims.zyklon3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'korn', d: 100, v: 'langsam', reset: true, locked: ['d', 'v'] },
      text: {
        de: 'In einem Staubsauger ohne Beutel wird die Luft in einen runden Behälter geblasen und saust darin im Kreis: ein **Zyklon**. In der Mitte geht sie nach oben wieder hinaus.\n\nEin Staubkorn will geradeaus weiter. Es landet an der Wand, rutscht hinunter und fällt in den Behälter.',
        zh: '无袋吸尘器把空气吹进一个圆筒，让它在里面飞快打转：这就是**旋风分离器**。空气最后从中间向上离开。\n\n灰尘颗粒却想直着往前走。它撞到壁上，滑下去，掉进集尘桶。',
        en: 'In a bagless vacuum cleaner the air is blown into a round container and races round in it: a **cyclone**. In the middle it leaves again upwards.\n\nA grain of dust wants to go straight on. It ends up at the wall, slides down and falls into the bin.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'korn', d: 100, v: 'langsam', reset: true, locked: ['v'] },
      text: {
        de: 'Probiere bei 10 m/s Körner mit **100 µm**, **10 µm** und **1 µm**. (1000 µm = 1 mm)',
        zh: '在 10 m/s 下试试 **100 µm**、**10 µm** 和 **1 µm** 的颗粒。（1000 µm = 1 mm）',
        en: 'At 10 m/s try grains of **100 µm**, **10 µm** and **1 µm**. (1000 µm = 1 mm)'
      },
      goal: s => ['100', '10', '1'].every(d => s.seen.includes('k:langsam:' + d)),
      done: {
        de: 'Sandkörner von 100 µm werden fast alle gefangen, 10 µm nur zur Hälfte, 1 µm fast gar nicht. Ein winziges Korn hat wenig Masse, aber viel Luftwiderstand. Die Luft nimmt es einfach mit.',
        zh: '100 µm 的沙粒几乎全被抓住，10 µm 的只有一半，1 µm 的几乎抓不到。微小的颗粒质量很小，空气阻力相对很大，空气直接就把它带走了。',
        en: 'Grains of sand of 100 µm are nearly all caught, those of 10 µm only half, those of 1 µm hardly at all. A tiny grain has little mass but a lot of air resistance. The air simply takes it along.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'korn', d: 10, v: 'schnell', hide: true, locked: ['d', 'v'] },
      text: {
        de: 'Nun strömt die Luft **doppelt so schnell** im Kreis, der Behälter bleibt gleich. Was passiert mit den Körnern von 10 µm?',
        zh: '现在空气转得**快一倍**，圆筒不变。10 µm 的颗粒会怎样？',
        en: 'Now the air goes round **twice as fast**, the container stays the same. What happens to the grains of 10 µm?'
      },
      options: [
        { de: 'Es werden mehr gefangen.', zh: '抓住的更多。', en: 'More are caught.' },
        { de: 'Es werden weniger gefangen, weil sie schneller hinausfliegen.', zh: '抓住的更少，因为它们飞出去得更快。', en: 'Fewer are caught because they fly out faster.' },
        { de: 'Es bleibt bei der Hälfte.', zh: '还是一半。', en: 'It stays at half.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'korn', d: 10, v: 'langsam', reset: true },
      text: {
        de: 'Stelle **20 m/s** ein und prüfe **10 µm** und **3 µm**. Achte auch auf die Fliehkraft.',
        zh: '调到 **20 m/s**，检查 **10 µm** 和 **3 µm**。也看看离心力。',
        en: 'Set **20 m/s** and check **10 µm** and **3 µm**. Watch the centrifugal force too.'
      },
      goal: s => s.seen.includes('k:schnell:10') && s.seen.includes('k:schnell:3'),
      done: {
        de: '67 % statt 50 %. Doppelt so schnell heißt **viermal** so viel Fliehkraft: vom 146-Fachen auf das 582-Fache des Gewichts. Aber 3 µm feiner Staub kommt immer noch meistens durch.',
        zh: '从 50 % 升到 67 %。速度加倍，离心力变成**四倍**：从重力的 146 倍升到 582 倍。但 3 µm 的细尘大多还是跑掉了。',
        en: '67 % instead of 50 %. Twice as fast means **four times** the centrifugal force: from 146 to 582 times the weight. But most fine dust of 3 µm still gets through.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', bau: 'viele', hide: true, locked: ['bau'] },
      text: {
        de: 'Dieselbe Luft, dieselben 20 m/s: Statt durch **einen großen** Wirbel strömt sie jetzt verteilt durch **viele kleine**. Wer fängt mehr vom 3-µm-Staub?',
        zh: '同样的空气，同样 20 m/s：不走**一个大**旋风，而是分开走**许多小**旋风。谁抓住的 3 µm 灰尘更多？',
        en: 'The same air, the same 20 m/s: instead of through **one large** cyclone it now flows divided through **many small** ones. Which catches more of the 3 µm dust?'
      },
      options: [
        { de: 'der große, weil mehr hineinpasst', zh: '大的，因为装得多', en: 'the large one because more fits in' },
        { de: 'beide gleich viel', zh: '一样多', en: 'both the same' },
        { de: 'die vielen kleinen', zh: '许多小的', en: 'the many small ones' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bau', bau: 'einer', reset: true },
      text: { de: 'Vergleiche beide Bauarten.', zh: '比较两种结构。', en: 'Compare the two designs.' },
      goal: s => s.seen.includes('b:einer') && s.seen.includes('b:viele'),
      done: {
        de: '56 % statt 15 %. Je **enger** die Kurve bei gleicher Geschwindigkeit, desto größer die Fliehkraft, hier rund das 4100-Fache des Gewichts. Gute Geräte haben beides hintereinander: erst einen großen Wirbel für Fusseln und Sand, dann einen Kranz von kleinen.',
        zh: '从 15 % 升到 56 %。速度相同时，弯越**急**，离心力越大，这里约为重力的 4100 倍。好的吸尘器两者串联：先用一个大旋风去掉毛絮和沙子，再用一圈小旋风。',
        en: '56 % instead of 15 %. The **tighter** the bend at the same speed, the greater the centrifugal force, here about 4100 times the weight. Good machines have both one after the other: first a large cyclone for fluff and sand, then a ring of small ones.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', bau: 'viele' },
      text: {
        de: 'Den feinsten Rest fängt am Ende ein Papierfilter. Er muss nur noch wenig aufnehmen und verstopft deshalb langsam.\n\nGenau darum lohnt sich der Trick: Ein voller Beutel bremst die Luft, ein Zyklon nicht. Auch Sägewerke und Zementfabriken reinigen ihre Luft mit haushohen Zyklonen.',
        zh: '最细的那部分最后由滤纸拦住。它要拦的已经不多，所以堵得很慢。\n\n这正是旋风的好处：装满的尘袋会挡住气流，旋风不会。锯木厂和水泥厂也用房子那么高的旋风分离器净化空气。',
        en: 'The finest rest is caught by a paper filter at the end. It only has to take a little and so clogs slowly.\n\nThis is exactly why the trick pays: a full bag slows the air, a cyclone does not. Sawmills and cement works also clean their air with cyclones as tall as a house.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum landet ein schweres Korn an der Wand, die Luft aber nicht?',
            zh: '为什么重颗粒会到壁上，空气却不会？',
            en: 'Why does a heavy grain end up at the wall but the air does not?'
          },
          options: [
            { de: 'Es wird vom Kunststoff magnetisch angezogen.', zh: '塑料用磁力吸它。', en: 'It is attracted magnetically by the plastic.' },
            { de: 'Es ist träge und kommt in der Kurve nicht mit.', zh: '它有惯性，转弯时跟不上。', en: 'It has inertia and cannot follow the bend.' },
            { de: 'Es ist schneller als die Luft.', zh: '它比空气快。', en: 'It is faster than the air.' }
          ],
          answer: 1,
          explain: {
            de: 'Um in die Kurve zu lenken, müsste die Luft es kräftig nach innen drücken.',
            zh: '要让它拐弯，空气必须用力把它往里推。',
            en: 'To steer it round the bend, the air would have to push it strongly inwards.'
          }
        },
        {
          q: {
            de: 'Ein Zyklon läuft dreimal so schnell. Wie ändert sich die Fliehkraft an der Wand?',
            zh: '旋风的转速变为原来的三倍。壁上的离心力怎么变？',
            en: 'A cyclone runs three times as fast. How does the centrifugal force at the wall change?'
          },
          options: [
            { de: 'dreimal so groß', zh: '三倍', en: 'three times as large' },
            { de: 'sechsmal so groß', zh: '六倍', en: 'six times as large' },
            { de: 'neunmal so groß', zh: '九倍', en: 'nine times as large' }
          ],
          answer: 2,
          explain: { de: 'Sie wächst mit dem Quadrat der Geschwindigkeit: 3 · 3 = 9', zh: '它随速度的平方增大：3 · 3 = 9', en: 'It grows with the square of the speed: 3 · 3 = 9' }
        },
        {
          q: { de: 'Warum braucht auch ein Gerät mit Zyklon noch einen Filter?', zh: '有旋风分离器的吸尘器为什么还要滤网？', en: 'Why does a machine with a cyclone still need a filter?' },
          options: [
            {
              de: 'Wegen der feinsten Teilchen, die mit der Luft mitfliegen.',
              zh: '因为最细的颗粒会跟着空气飞走。',
              en: 'Because of the finest particles, which fly along with the air.'
            },
            { de: 'Damit die Luft schneller wird.', zh: '为了让空气更快。', en: 'To make the air faster.' },
            { de: 'Damit große Fusseln hängen bleiben.', zh: '为了挂住大毛絮。', en: 'So that large fluff gets caught.' }
          ],
          answer: 0,
          explain: { de: 'Unter etwa 1 µm hilft die Fliehkraft kaum noch.', zh: '小于约 1 µm 时，离心力几乎帮不上忙。', en: 'Below about 1 µm the centrifugal force hardly helps any more.' }
        }
      ]
    }
  ]
});
