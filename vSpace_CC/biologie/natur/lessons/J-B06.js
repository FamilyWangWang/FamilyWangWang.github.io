/* J-B06 · Dinosaurier: Größe und Spuren / 恐龙：体形与足迹 / Dinosaurs: size and tracks */
Lab.lesson({
  id: 'J-B06',
  requires: [{ src: 'sims/dino3d.js', module: true }],
  sim: () => Sims.dino3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'groesse', art: 't', reset: true, locked: ['art'] },
      text: {
        de: 'Niemand hat je einen lebenden Tyrannosaurus gesehen. Trotzdem wissen Forscher ziemlich genau, wie groß er war: aus versteinerten **Knochen**. Das Gewicht wird geschätzt, zum Beispiel aus der Dicke der Beinknochen.\n\nNeben dem Tier stehen ein Mensch und ein Elefant. Der rote Balken ist 1 m lang.',
        zh: '没有人见过活的霸王龙，但研究者相当清楚它有多大：靠的是变成化石的**骨头**。体重是估算出来的，比如根据腿骨的粗细。\n\n恐龙旁边站着一个人和一头大象，红色的横条长 1 m。',
        en: 'Nobody has ever seen a living Tyrannosaurus. Even so, researchers know fairly exactly how big it was: from fossil **bones**. The weight is estimated, for example from the thickness of the leg bones.\n\nA human and an elephant stand beside the animal. The red bar is 1 m long.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'groesse', art: 't', reset: true },
      text: {
        de: 'Nicht alle waren Riesen. Sieh dir **Compsognathus** und **Velociraptor** neben dem Menschen an.',
        zh: '恐龙并不都是巨兽。看看站在人旁边的**美颌龙**和**伶盗龙**。',
        en: 'Not all of them were giants. Look at **Compsognathus** and **Velociraptor** beside the human.'
      },
      goal: s => s.seen.includes('g:c') && s.seen.includes('g:v'),
      done: {
        de: 'Compsognathus war kaum schwerer als ein Huhn, und Velociraptor reichte dir nur bis zur Hüfte. In Filmen wird er meist viel zu groß gezeigt. Er hatte außerdem **Federn**.',
        zh: '美颌龙比一只鸡重不了多少，伶盗龙只到你的胯部。电影里常把它画得太大。而且它身上有**羽毛**。',
        en: 'Compsognathus was hardly heavier than a chicken, and Velociraptor reached only up to your hip. Films usually show it far too big. It also had **feathers**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'groesse', art: 'b', hide: true, locked: ['art'] },
      text: {
        de: '**Brachiosaurus** war 22 m lang, Velociraptor 2 m: also 11-mal so lang. Wie viel schwerer war er ungefähr?',
        zh: '**腕龙**长 22 m，伶盗龙长 2 m：是 11 倍。它大约重多少倍？',
        en: '**Brachiosaurus** was 22 m long, Velociraptor 2 m: so 11 times as long. Roughly how much heavier was it?'
      },
      options: [
        { de: 'etwa 11-mal', zh: '大约 11 倍', en: 'about 11 times' },
        { de: 'etwa 120-mal', zh: '大约 120 倍', en: 'about 120 times' },
        { de: 'über 1000-mal', zh: '超过 1000 倍', en: 'more than 1000 times' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'groesse', art: 'v', reset: true },
      text: {
        de: 'Vergleiche die drei Großen. Wer ist länger als Tyrannosaurus? Wer wiegt weniger?',
        zh: '比较三种大型恐龙。谁比霸王龙长？谁比它轻？',
        en: 'Compare the three big ones. Which is longer than Tyrannosaurus? Which weighs less?'
      },
      goal: s => ['r', 't', 'b'].every(a => s.seen.includes('g:' + a)),
      done: {
        de: 'Brachiosaurus wog mit 35 t so viel wie etwa sechs Elefanten. Ein Tier, das 11-mal so lang ist, ist auch 11-mal so breit und 11-mal so hoch: 11 · 11 · 11 = 1331. Darum wächst das Gewicht so gewaltig. Um es zu tragen, brauchte er Beine wie Säulen.',
        zh: '腕龙重 35 t，相当于大约六头大象。长是 11 倍，宽和高也各是 11 倍：11 · 11 · 11 = 1331，所以体重涨得这么厉害。为了撑住身体，它的腿像柱子一样粗。',
        en: 'At 35 t Brachiosaurus weighed as much as about six elephants. An animal 11 times as long is also 11 times as wide and 11 times as high: 11 · 11 · 11 = 1331. That is why the weight grows so enormously. To carry it, the animal needed legs like pillars.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spur', fuss: 50, schritt: 4, hide: true, locked: ['fuss', 'schritt'] },
      text: {
        de: 'Zwei Raubsaurier hinterlassen Spuren im Schlamm. Beide machen **gleich lange** Schritte von 4 m. Der eine hat kleine Füße (30 cm), der andere große (50 cm). Wer war schneller?',
        zh: '两只食肉恐龙在泥里留下足迹，步幅**一样长**，都是 4 m。一只脚小（30 cm），一只脚大（50 cm）。谁跑得更快？',
        en: 'Two predatory dinosaurs leave tracks in the mud. Both have **equally long** strides of 4 m. One has small feet (30 cm), the other large ones (50 cm). Which was faster?'
      },
      options: [
        { de: 'das kleine Tier', zh: '小的那只', en: 'the small animal' },
        { de: 'das große Tier', zh: '大的那只', en: 'the large animal' },
        { de: 'beide gleich schnell', zh: '一样快', en: 'both equally fast' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spur', fuss: 50, schritt: 2, reset: true },
      text: {
        de: 'Prüfe beide Füße bei **4 m**. Finde dann die Spur, bei der das Tier mit den großen Füßen **25 km/h** lief.',
        zh: '在 **4 m** 步幅下比较两种脚。然后找出大脚恐龙以 **25 km/h** 奔跑时的足迹。',
        en: 'Test both feet at **4 m**. Then find the track where the animal with the large feet ran at **25 km/h**.'
      },
      goal: s => s.seen.includes('s:30:4') && s.seen.includes('s:50:4') && s.seen.includes('s:50:6'),
      done: {
        de: 'Für kurze Beine sind 4 m ein Sprint, für lange Beine ein flotter Gang. Aus der Fußlänge schätzt man die Beinlänge: Das Bein war etwa viermal so lang wie der Fuß. So verrät eine Spur das Tempo, auch nach 100 Millionen Jahren.',
        zh: '对短腿来说，4 m 是冲刺；对长腿来说，只是轻快地走。从脚的长度可以估算腿长：腿大约是脚的四倍长。这样，过了一亿年，足迹仍能告诉我们速度。',
        en: 'For short legs 4 m is a sprint, for long legs a brisk walk. The leg length is estimated from the foot: the leg was about four times as long as the foot. That is how a track reveals the speed, even after 100 million years.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'groesse', art: 'v', locked: ['art'] },
      text: {
        de: 'Vor 66 Millionen Jahren schlug ein etwa 10 km großer Asteroid in Mexiko ein. Staub und Ruß verdunkelten den Himmel, Pflanzen gingen ein, dann verhungerten die großen Tiere.\n\nEine Gruppe überlebte: kleine, gefiederte Dinosaurier. Ihre Nachkommen sind die **Vögel**. Wenn du eine Amsel siehst, siehst du einen Dinosaurier.',
        zh: '6600 万年前，一颗直径约 10 km 的小行星撞在墨西哥。尘土和烟灰遮住天空，植物枯死，大型动物随后饿死。\n\n有一类活了下来：带羽毛的小型恐龙。它们的后代就是**鸟类**。你看到一只乌鸫，就是看到了一只恐龙。',
        en: '66 million years ago an asteroid about 10 km across struck Mexico. Dust and soot darkened the sky, plants died, then the large animals starved.\n\nOne group survived: small, feathered dinosaurs. Their descendants are the **birds**. When you see a blackbird, you see a dinosaur.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Modell-Dino wird in allen Richtungen doppelt so groß gebaut, aus demselben Material. Wie schwer ist es?',
            zh: '把恐龙模型在各个方向都放大到 2 倍，材料相同。它有多重？',
            en: 'A model dinosaur is built twice as large in every direction, of the same material. How heavy is it?'
          },
          options: [
            { de: '2-mal so schwer', zh: '2 倍', en: '2 times as heavy' },
            { de: '8-mal so schwer', zh: '8 倍', en: '8 times as heavy' },
            { de: '4-mal so schwer', zh: '4 倍', en: '4 times as heavy' }
          ],
          answer: 1,
          explain: { de: '2 · 2 · 2 = 8: doppelt so lang, breit und hoch.', zh: '2 · 2 · 2 = 8：长、宽、高都是 2 倍。', en: '2 · 2 · 2 = 8: twice as long, wide and high.' }
        },
        {
          q: { de: 'Was kann man aus einer Fährte ablesen?', zh: '从一串足迹能读出什么？', en: 'What can be read from a trackway?' },
          options: [
            { de: 'die Farbe des Tieres', zh: '动物的颜色', en: 'the colour of the animal' },
            { de: 'seine Stimme', zh: '它的叫声', en: 'its voice' },
            { de: 'sein ungefähres Tempo', zh: '它的大致速度', en: 'its approximate speed' }
          ],
          answer: 2,
          explain: { de: 'Fußlänge und Schrittlänge reichen für eine Schätzung.', zh: '有脚长和步幅就可以估算。', en: 'Foot length and stride length are enough for an estimate.' }
        },
        {
          q: { de: 'Welche heute lebenden Tiere stammen von Dinosauriern ab?', zh: '今天哪类动物是恐龙的后代？', en: 'Which animals alive today descend from dinosaurs?' },
          options: [{ de: 'Vögel', zh: '鸟类', en: 'birds' }, { de: 'Krokodile', zh: '鳄鱼', en: 'crocodiles' }, { de: 'Elefanten', zh: '大象', en: 'elephants' }],
          answer: 0,
          explain: {
            de: 'Krokodile sind nur entfernte Verwandte: Sie hatten gemeinsame Vorfahren mit den Dinosauriern.',
            zh: '鳄鱼只是远亲，它们和恐龙有共同的祖先。',
            en: 'Crocodiles are only distant relatives: they shared ancestors with the dinosaurs.'
          }
        }
      ]
    }
  ]
});
