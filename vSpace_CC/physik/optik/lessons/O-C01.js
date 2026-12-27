/* O-C01 · Die Linsengleichung / 透镜成像公式 / The lens equation */
Lab.lesson({
  id: 'O-C01',
  requires: ['sims/lensbench.js', { src: 'sims/lensbench3d.js', module: true }],
  sim: () => Sims.lensbench3d({ mode: 'bench', f: 10, g: 30, s: 8, inv: true }),
  steps: [
    {
      type: 'explain',
      sim: { f: 10, g: 30, s: 8, rays: true, inv: true, records: [], locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'In der Lektion „Sammellinsen und Bilder“ hast du gesehen: Je näher die Kerze an der Linse steht, desto weiter weg und desto größer ist das Bild. Jetzt wollen wir das **genau berechnen** können.\n\nDie Größen heißen:\n\n<ul><li>**f** – [[brennweite]] der Linse (hier 10 cm)</li><li>**g** – [[gegenstandsweite]] (Kerze → Linse)</li><li>**b** – [[bildweite]] (Linse → scharfes Bild)</li><li>**G** – Gegenstandsgröße (die Flamme: 2,5 cm)</li><li>**B** – Bildgröße</li></ul>',
        zh: '在“凸透镜成像”一课里你看到了：蜡烛离透镜越近，像就越远、越大。现在我们要学会**准确地计算**它。\n\n用到的量是：\n\n<ul><li>**f**——透镜的[[brennweite]]（这里是 10 cm）</li><li>**g**——[[gegenstandsweite]]（蜡烛 → 透镜）</li><li>**b**——[[bildweite]]（透镜 → 清晰的像）</li><li>**G**——物体的大小（火焰：2.5 cm）</li><li>**B**——像的大小</li></ul>',
        en: 'In the lesson "Converging lenses and images" you saw: the closer the candle is to the lens, the further away and the larger the image. Now we want to be able to **calculate** this exactly.\n\nThe quantities are:\n\n<ul><li>**f** – [[brennweite]] of the lens (here 10 cm)</li><li>**g** – [[gegenstandsweite]] (candle → lens)</li><li>**b** – [[bildweite]] (lens → sharp image)</li><li>**G** – object size (the flame: 2.5 cm)</li><li>**B** – image size</li></ul>'
      }
    },
    {
      type: 'task',
      sim: { records: [], locked: ['f'] },
      text: {
        de: 'Miss nach: Stelle **mindestens 5 verschiedene** Gegenstandsweiten ein, suche jeweils das scharfe Bild und trage es mit „Messwert eintragen“ ein. Achte auf die unteren Zeilen der Tabelle.',
        zh: '测一测：设置**至少 5 个不同的**物距，每次都找到清晰的像，点“记录这组数据”。注意看表格最下面几行。',
        en: 'Measure: set **at least 5 different** object distances, find the sharp image each time and enter it with "Record reading". Look at the bottom rows of the table.'
      },
      goal: s => s.records.length >= 5,
      done: {
        de: 'Schau auf die Zeile **1/g + 1/b**: Dort steht jedes Mal ungefähr **0,100 1/cm** – und das ist genau **1/f** = 1/(10 cm)! (Kleine Abweichungen kommen daher, dass man den Schirm nur ungefähr an die schärfste Stelle stellen kann.)',
        zh: '看 **1/g + 1/b** 那一行：每次都约等于 **0.100 1/cm**——正好是 **1/f** = 1/(10 cm)！（有一点小偏差，是因为光屏只能大致放在最清晰的位置。）',
        en: 'Look at the row **1/g + 1/b**: each time it is about **0.100 1/cm** – and that is exactly **1/f** = 1/(10 cm)! (Small deviations come from the screen only being placed roughly at the sharpest point.)'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['f', 'record'] },
      text: {
        de: 'Das ist die [[linsengleichung]]:\n\n<span class="formula">1/f = 1/g + 1/b</span>\n\nVergleiche auch die letzten beiden Zeilen: **b/g** und **B/G** sind gleich. Das ist der [[abbildungsmassstab]]:\n\n<span class="formula">B/G = b/g</span>\n\nIst b größer als g, ist das Bild größer als der Gegenstand – und umgekehrt.',
        zh: '这就是[[linsengleichung]]：\n\n<span class="formula">1/f = 1/g + 1/b</span>\n\n再比较最后两行：**b/g** 和 **B/G** 相等。这叫做[[abbildungsmassstab]]：\n\n<span class="formula">B/G = b/g</span>\n\nb 比 g 大时，像就比物体大；反之像比物体小。',
        en: 'This is the [[linsengleichung]]:\n\n<span class="formula">1/f = 1/g + 1/b</span>\n\nAlso compare the last two rows: **b/g** and **B/G** are equal. This is the [[abbildungsmassstab]]:\n\n<span class="formula">B/G = b/g</span>\n\nIf b is larger than g, the image is larger than the object – and the other way round.'
      }
    },
    {
      type: 'predict',
      sim: { g: 25, s: 8, hideImg: true, locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'Rechne zuerst: Die Kerze steht bei **g = 25 cm**, die Linse hat f = 10 cm. Wo entsteht das scharfe Bild?\n\n<span class="formula">1/b = 1/f − 1/g = 1/10 − 1/25</span>',
        zh: '先算一算：蜡烛在 **g = 25 cm** 处，透镜 f = 10 cm。清晰的像在哪里？\n\n<span class="formula">1/b = 1/f − 1/g = 1/10 − 1/25</span>',
        en: 'Calculate first: the candle is at **g = 25 cm**, the lens has f = 10 cm. Where does the sharp image form?\n\n<span class="formula">1/b = 1/f − 1/g = 1/10 − 1/25</span>'
      },
      options: [
        { de: 'b ≈ 16,7 cm', zh: 'b ≈ 16.7 cm', en: 'b ≈ 16.7 cm' },
        { de: 'b = 15 cm', zh: 'b = 15 cm', en: 'b = 15 cm' },
        { de: 'b = 25 cm', zh: 'b = 25 cm', en: 'b = 25 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { hideB: true, locked: ['g', 'f', 'record'] },
      text: {
        de: 'Prüfe deine Rechnung: Schiebe den Schirm dorthin, wo das Bild scharf ist.',
        zh: '检验你的计算：把光屏移到像最清晰的地方。',
        en: 'Check your calculation: move the screen to where the image is sharp.'
      },
      goal: s => s.g === 25 && s.res.sharp,
      done: {
        de: '1/b = 0,10 − 0,04 = 0,06 1/cm, also **b = 1/0,06 cm ≈ 16,7 cm**. Der Schirm steht jetzt zwischen 16 und 17 cm – passt!',
        zh: '1/b = 0.10 − 0.04 = 0.06 1/cm，所以 **b = 1/0.06 cm ≈ 16.7 cm**。光屏现在在 16 到 17 cm 之间——正好对上！',
        en: '1/b = 0.10 − 0.04 = 0.06 1/cm, so **b = 1/0.06 cm ≈ 16.7 cm**. The screen is now between 16 and 17 cm – it fits!'
      }
    },
    {
      type: 'predict',
      sim: { s: 8, hideImg: true, locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'Wie groß ist das Bild der 2,5 cm hohen Flamme? Nutze den Abbildungsmaßstab B = G · b/g.',
        zh: '2.5 cm 高的火焰，成的像有多大？用放大率公式 B = G · b/g 算一算。',
        en: 'How large is the image of the 2.5 cm flame? Use the image scale B = G · b/g.'
      },
      options: [
        { de: 'B ≈ 1,7 cm', zh: 'B ≈ 1.7 cm', en: 'B ≈ 1.7 cm' },
        { de: 'B = 2,5 cm', zh: 'B = 2.5 cm', en: 'B = 2.5 cm' },
        { de: 'B ≈ 3,8 cm', zh: 'B ≈ 3.8 cm', en: 'B ≈ 3.8 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { g: 30, s: 8, f: 15, records: [], locked: ['g', 'f', 'record'] },
      text: {
        de: 'Jetzt eine andere Linse: **f = 15 cm**, die Kerze steht bei g = 30 cm. Berechne b und stelle dann den Schirm scharf.',
        zh: '换一块透镜：**f = 15 cm**，蜡烛在 g = 30 cm 处。先算出 b，再把光屏调到像清晰的位置。',
        en: 'Now another lens: **f = 15 cm**, the candle is at g = 30 cm. Calculate b, then focus the screen.'
      },
      goal: s => s.f === 15 && s.g === 30 && s.res.sharp,
      done: {
        de: '1/b = 1/15 − 1/30 = 1/30, also **b = 30 cm**. Die Kerze steht hier genau bei 2f – darum ist auch b = 2f, und das Bild ist gleich groß.',
        zh: '1/b = 1/15 − 1/30 = 1/30，所以 **b = 30 cm**。这时蜡烛正好在 2f 处——所以 b 也等于 2f，像和物体一样大。',
        en: '1/b = 1/15 − 1/30 = 1/30, so **b = 30 cm**. The candle is exactly at 2f here – so b = 2f too, and the image is the same size.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[linsengleichung]]: **1/f = 1/g + 1/b**</li><li>[[abbildungsmassstab]]: **B/G = b/g**</li><li>Umgestellt nach f: f = g·b / (g + b). So bestimmt man im Labor die Brennweite einer Linse.</li><li>Die [[brechkraft]] einer Linse ist D = 1/f, mit f in Metern. Ihre Einheit ist die Dioptrie (dpt). Eine Linse mit f = 10 cm = 0,1 m hat D = 10 dpt – das ist die Zahl auf dem Brillenpass.</li></ul>\n\nAlle Regler sind jetzt frei: Prüfe die Gleichung auch mit f = 15 cm.',
        zh: '**小结**\n\n<ul><li>[[linsengleichung]]：**1/f = 1/g + 1/b**</li><li>[[abbildungsmassstab]]：**B/G = b/g**</li><li>改写成求 f 的形式：f = g·b / (g + b)。实验室里就是这样测透镜焦距的。</li><li>透镜的[[brechkraft]] D = 1/f，f 以米为单位，单位是屈光度（dpt）。f = 10 cm = 0.1 m 的透镜，D = 10 dpt——验光单上写的就是这个数。</li></ul>\n\n现在所有控件都解锁了：也用 f = 15 cm 的透镜验证一下这个公式。',
        en: '**Summary**\n\n<ul><li>[[linsengleichung]]: **1/f = 1/g + 1/b**</li><li>[[abbildungsmassstab]]: **B/G = b/g**</li><li>Solved for f: f = g·b / (g + b). This is how you measure the focal length of a lens in the lab.</li><li>The [[brechkraft]] of a lens is D = 1/f, with f in metres. Its unit is the dioptre (dpt). A lens with f = 10 cm = 0.1 m has D = 10 dpt – the number on a glasses prescription.</li></ul>\n\nAll controls are free now: check the equation with f = 15 cm as well.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Linse hat f = 20 cm. Der Gegenstand steht bei g = 60 cm. Wie groß ist b?', zh: '透镜 f = 20 cm，物体在 g = 60 cm 处。b 是多少？', en: 'A lens has f = 20 cm. The object is at g = 60 cm. What is b?' },
          options: [{ de: '30 cm', zh: '30 cm', en: '30 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '15 cm', zh: '15 cm', en: '15 cm' }],
          answer: 0,
          explain: { de: '1/b = 1/20 − 1/60 = 2/60 = 1/30.', zh: '1/b = 1/20 − 1/60 = 2/60 = 1/30。', en: '1/b = 1/20 − 1/60 = 2/60 = 1/30.' }
        },
        {
          q: { de: 'Bei g = 40 cm entsteht das scharfe Bild bei b = 40 cm. Wie groß ist f?', zh: 'g = 40 cm 时，清晰的像在 b = 40 cm 处。f 是多少？', en: 'With g = 40 cm the sharp image is at b = 40 cm. What is f?' },
          options: [{ de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '80 cm', zh: '80 cm', en: '80 cm' }],
          answer: 0,
          explain: { de: 'f = g·b/(g + b) = 1600/80 cm = 20 cm.', zh: 'f = g·b/(g + b) = 1600/80 cm = 20 cm。', en: 'f = g·b/(g + b) = 1600/80 cm = 20 cm.' }
        },
        {
          q: { de: 'G = 2 cm, g = 30 cm, b = 60 cm. Wie groß ist das Bild?', zh: 'G = 2 cm，g = 30 cm，b = 60 cm。像有多大？', en: 'G = 2 cm, g = 30 cm, b = 60 cm. How large is the image?' },
          options: [{ de: '4 cm', zh: '4 cm', en: '4 cm' }, { de: '1 cm', zh: '1 cm', en: '1 cm' }, { de: '2 cm', zh: '2 cm', en: '2 cm' }],
          answer: 0,
          explain: { de: 'B = G · b/g = 2 cm · 60/30 = 4 cm.', zh: 'B = G · b/g = 2 cm · 60/30 = 4 cm。', en: 'B = G · b/g = 2 cm · 60/30 = 4 cm.' }
        },
        {
          q: { de: 'Welche Brechkraft hat eine Sammellinse mit f = 25 cm?', zh: 'f = 25 cm 的凸透镜，光焦度是多少？', en: 'What is the refractive power of a converging lens with f = 25 cm?' },
          options: [{ de: '4 dpt', zh: '4 dpt', en: '4 dpt' }, { de: '25 dpt', zh: '25 dpt', en: '25 dpt' }, { de: '0,25 dpt', zh: '0.25 dpt', en: '0.25 dpt' }],
          answer: 0,
          explain: { de: 'D = 1/f = 1/(0,25 m) = 4 dpt.', zh: 'D = 1/f = 1/(0.25 m) = 4 dpt。', en: 'D = 1/f = 1/(0.25 m) = 4 dpt.' }
        }
      ]
    }
  ]
});
