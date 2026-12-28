/* IR-C08 · Der Cache: Warum die Reihenfolge zählt / 缓存：为什么顺序很重要 / The cache: why the order matters */
Lab.lesson({
  id: 'IR-C08',
  requires: [{ src: 'sims/cache3d.js', module: true }],
  sim: () => Sims.cache3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lauf', art: 'z', platz: 4, n: 0, reset: true, locked: ['art', 'platz', 'n'] },
      text: {
        de: 'Ein Prozessor rechnet viel schneller, als der große Arbeitsspeicher liefern kann. Darum sitzt direkt neben ihm ein kleiner, sehr schneller Zwischenspeicher: der **Cache**.\n\nHolt er eine Zahl aus dem Speicher, bringt er gleich die Nachbarn mit: immer einen **Block** aus 4 Zahlen. Ein Weg zum Speicher dauert hier 100 ns, ein Griff in den Cache 1 ns. Eine Nanosekunde (ns) ist eine milliardstel Sekunde.',
        zh: '处理器算得比大内存供给数据快得多。所以紧挨着它有一个又小又快的中转站：**缓存**。\n\n从内存取一个数时，会把邻居一起带来：总是 4 个数组成的一**块**。跑一趟内存要 100 ns，从缓存里拿只要 1 ns。1 纳秒（ns）是十亿分之一秒。',
        en: 'A processor calculates much faster than the large main memory can deliver. That is why a small, very fast intermediate store sits right next to it: the **cache**.\n\nWhen it fetches a number from memory, it brings the neighbours along straight away: always a **block** of 4 numbers. A trip to memory takes 100 ns here, a reach into the cache 1 ns. A nanosecond (ns) is a billionth of a second.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lauf', art: 'z', platz: 4, n: 0, reset: true, locked: ['art', 'platz'] },
      text: {
        de: 'Eine Tabelle mit 8 mal 8 Zahlen. Lies sie **Zeile für Zeile** ganz durch.',
        zh: '一张 8 乘 8 的数字表。**一行一行**地全部读完。',
        en: 'A table of 8 by 8 numbers. Read it right through **row by row**.'
      },
      goal: s => s.seen.includes('l:z:4'),
      done: {
        de: 'Nur **16** Wege zum Speicher für 64 Zahlen. Jeder Weg bringt drei Nachbarn mit, die gleich danach gebraucht werden. Zusammen 16 · 100 + 48 · 1 = 1648 ns.',
        zh: '64 个数只跑了 **16** 趟内存。每趟带来的三个邻居，马上就用得上。一共 16 · 100 + 48 · 1 = 1648 ns。',
        en: 'Only **16** trips to memory for 64 numbers. Every trip brings along three neighbours that are needed straight afterwards. Altogether 16 · 100 + 48 · 1 = 1648 ns.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lauf', art: 's', platz: 4, n: 0, hide: true, locked: ['art', 'platz', 'n'] },
      text: {
        de: 'Dieselben 64 Zahlen, nun **Spalte für Spalte**. Im Cache ist Platz für 4 Blöcke. Ist er voll, fliegt der Block hinaus, der am längsten nicht benutzt wurde. Wie viele Wege zum Speicher sind es?',
        zh: '同样的 64 个数，现在**一列一列**地读。缓存能放 4 块。满了以后，最久没用过的那块会被扔掉。要跑几趟内存？',
        en: 'The same 64 numbers, now **column by column**. There is room for 4 blocks in the cache. When it is full, the block that has not been used for the longest time is thrown out. How many trips to memory are there?'
      },
      options: [{ de: 'auch 16', zh: '也是 16', en: 'also 16' }, { de: '32', zh: '32', en: '32' }, { de: '64', zh: '64', en: '64' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lauf', art: 's', platz: 4, n: 0, reset: true, locked: ['art'] },
      text: {
        de: 'Lies Spalte für Spalte bis zum Ende. Gib dem Cache danach Platz für **8 Blöcke** und wiederhole es.',
        zh: '一列一列读到最后。然后给缓存 **8 块**的容量，再来一遍。',
        en: 'Read column by column to the end. Then give the cache room for **8 blocks** and repeat it.'
      },
      goal: s => s.seen.includes('l:s:4') && s.seen.includes('l:s:8'),
      done: {
        de: 'Mit 4 Blöcken trifft **keine** Zahl: Bis der Nachbar dran ist, wurde sein Block schon hinausgeworfen. 6400 statt 1648 ns, fast viermal so lang! Mit 8 Blöcken passt eine ganze Spalte hinein, und es sind wieder nur 16 Wege.',
        zh: '只有 4 块时，**没有**一个数能命中：等轮到邻居时，它那一块早就被扔掉了。6400 ns 对 1648 ns，几乎是四倍！有 8 块时，一整列都放得下，又只要 16 趟。',
        en: 'With 4 blocks **no** number is a hit: by the time the neighbour has its turn, its block has already been thrown out. 6400 instead of 1648 ns, almost four times as long! With 8 blocks a whole column fits in, and it is only 16 trips again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', ort: 0, hide: true, locked: ['ort'] },
      text: {
        de: 'Stell dir vor, 1 ns wäre **eine Sekunde**. Dann dauert der Griff in den Cache 1 Sekunde und der Weg zum Arbeitsspeicher 1 Minute 40. Eine SSD braucht in Wirklichkeit 100 µs, also 100 000 ns. Wie lange wäre das?',
        zh: '设想 1 ns 是**一秒**。那么从缓存里拿要 1 秒，跑一趟内存要 1 分 40 秒。固态硬盘实际需要 100 µs，也就是 100 000 ns。那会是多久？',
        en: 'Imagine 1 ns were **one second**. Then the reach into the cache takes 1 second and the trip to main memory 1 minute 40. An SSD in reality needs 100 µs, that is 100,000 ns. How long would that be?'
      },
      options: [
        { de: 'ungefähr eine Stunde', zh: '大约一小时', en: 'about an hour' },
        { de: 'gut ein Tag', zh: '一天多', en: 'a little more than a day' },
        { de: 'ungefähr ein Jahr', zh: '大约一年', en: 'about a year' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeit', ort: 0, reset: true },
      text: { de: 'Hole die Zahl von allen vier Orten.', zh: '从四个地方各取一次这个数。', en: 'Fetch the number from all four places.' },
      goal: s => [0, 1, 2, 3].every(i => s.seen.includes('o:' + i)),
      done: {
        de: 'Aus dem Cache in einer Sekunde, von der Festplatte in **116 Tagen**. Dort muss sich ja wirklich ein Arm bewegen. Deshalb hält der Computer alles, was er bald brauchen könnte, so nah wie möglich.',
        zh: '从缓存取要一秒，从机械硬盘取要 **116 天**，因为那里真的有一根臂要移动。所以计算机把可能马上要用的东西都放得尽量近。',
        en: 'From the cache in one second, from the hard disk in **116 days**. There an arm really has to move, after all. That is why the computer keeps everything it might soon need as close as possible.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lauf', art: 'z', platz: 4, n: 20 },
      text: {
        de: 'Klein und schnell nah am Prozessor, groß und langsam weiter weg: Das ist die **Speicherhierarchie**. Schneller Speicher ist teuer und braucht viel Platz auf dem Chip, darum gibt es davon nur wenig.\n\nDas Prinzip kennst du: Das Heft liegt auf dem Tisch, das Buch steht im Regal, der Rest ist in der Bücherei. Auch dein Browser hat einen Cache. Darum lädt eine Webseite beim zweiten Mal schneller.',
        zh: '小而快的靠近处理器，大而慢的放远处：这就是**存储层次**。快的存储器很贵，在芯片上占地方又大，所以只有一点点。\n\n这个道理你很熟悉：本子在桌上，书在书架上，其余的在图书馆。浏览器也有缓存，所以第二次打开网页更快。',
        en: 'Small and fast near the processor, large and slow further away: this is the **memory hierarchy**. Fast memory is expensive and takes up much room on the chip, so there is only little of it.\n\nYou know the principle: the exercise book is on the desk, the book is on the shelf, the rest is in the library. Your browser has a cache too. That is why a web page loads faster the second time.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Block hat 4 Zahlen. Du liest 40 Zahlen, die hintereinander im Speicher liegen und beim Anfang eines Blocks beginnen. Wie viele Wege zum Speicher sind es, wenn der Cache leer war?',
            zh: '一块有 4 个数。你依次读内存里连续的 40 个数，从一块的开头开始。缓存原本是空的，要跑几趟内存？',
            en: 'A block has 4 numbers. You read 40 numbers that lie one after the other in memory and start at the beginning of a block. How many trips to memory are there if the cache was empty?'
          },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '40', zh: '40', en: '40' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: '40 : 4 = 10', zh: '40 : 4 = 10', en: '40 : 4 = 10' }
        },
        {
          q: {
            de: 'Warum macht man nicht einfach den ganzen Speicher so schnell wie den Cache?',
            zh: '为什么不干脆把整个内存都做得和缓存一样快？',
            en: 'Why not simply make the whole memory as fast as the cache?'
          },
          options: [
            { de: 'Weil der Prozessor dann zu schnell wäre.', zh: '因为那样处理器就太快了。', en: 'Because the processor would then be too fast.' },
            { de: 'Weil schneller Speicher seine Daten verliert.', zh: '因为快的存储器会丢数据。', en: 'Because fast memory loses its data.' },
            { de: 'Weil es viel zu teuer und zu groß würde.', zh: '因为会太贵、太大。', en: 'Because it would be far too expensive and too large.' }
          ],
          answer: 2,
          explain: { de: 'Jedes Cache-Bit braucht mehrere Transistoren.', zh: '缓存里每个比特要用好几个晶体管。', en: 'Every cache bit needs several transistors.' }
        },
        {
          q: {
            de: 'Zwei Programme lesen dieselben Zahlen, eines ist viel langsamer. Was könnte der Grund sein?',
            zh: '两个程序读同样的数，其中一个慢得多。可能是什么原因？',
            en: 'Two programs read the same numbers, one is much slower. What could be the reason?'
          },
          options: [
            { de: 'Es liest größere Zahlen.', zh: '它读的数更大。', en: 'It reads larger numbers.' },
            { de: 'Es springt im Speicher weit hin und her.', zh: '它在内存里来回跳得很远。', en: 'It jumps far to and fro in memory.' },
            { de: 'Es hat einen längeren Namen.', zh: '它的名字更长。', en: 'It has a longer name.' }
          ],
          answer: 1,
          explain: { de: 'Dann nützen die mitgebrachten Nachbarn nichts.', zh: '那么一起带来的邻居就没用了。', en: 'Then the neighbours brought along are of no use.' }
        }
      ]
    }
  ]
});
