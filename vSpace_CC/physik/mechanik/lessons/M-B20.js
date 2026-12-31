/* M-B20 · Wie steil wird ein Haufen? Der Schüttwinkel / 沙堆能有多陡？堆积角 / How steep can a heap get? The angle of repose */
Lab.lesson({
  id: 'M-B20',
  requires: [{ src: 'sims/haufen3d.js', module: true }],
  sim: () => Sims.haufen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kegel', v: 100, locked: ['v'] },
      text: {
        de: 'Trockener Sand rieselt langsam auf eine Stelle. Es entsteht ein **Kegel**. Wird eine Flanke zu steil, rutscht Sand nach unten, bis sie wieder flach genug ist. Der steilste Winkel, bei dem der Haufen noch hält, heißt **Schüttwinkel**.\n\nIm Modell hat unser Sand immer 34°. 100 cm³ geben einen Kegel von 3,5 cm Höhe.',
        zh: '干沙慢慢落在同一个地方，堆成一个**圆锥**。坡面一旦太陡，沙子就往下滑，直到坡度够缓为止。沙堆还能保持住的最陡角度，叫做**堆积角**（休止角）。\n\n模型里，沙子的堆积角始终是 34°。100 cm³ 沙子堆成的圆锥高 3.5 cm。',
        en: 'Dry sand trickles slowly onto one spot. A **cone** forms. If a flank gets too steep, sand slides down until it is flat enough again. The steepest angle at which the heap still holds is called the **angle of repose**.\n\nIn the model our sand always has 34°. 100 cm³ give a cone 3.5 cm high.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kegel', v: 100, hide: true, locked: ['v'] },
      text: {
        de: '100 cm³ Sand geben 3,5 cm Höhe. Der Winkel bleibt immer gleich. Wie viel Sand braucht man insgesamt für die **doppelte Höhe**?',
        zh: '100 cm³ 沙子堆高 3.5 cm。坡角始终不变。要堆到**两倍高**，一共需要多少沙子？',
        en: '100 cm³ of sand give a height of 3.5 cm. The angle always stays the same. How much sand is needed in total for **twice the height**?'
      },
      options: [{ de: '200 cm³', zh: '200 cm³', en: '200 cm³' }, { de: '400 cm³', zh: '400 cm³', en: '400 cm³' }, { de: '800 cm³', zh: '800 cm³', en: '800 cm³' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kegel', v: 100, reset: true },
      text: {
        de: 'Schütte Sand nach, bis der Kegel **7 cm** hoch ist. Vergleiche mit dem gestrichelten ersten Kegel.',
        zh: '继续加沙子，直到圆锥高 **7 cm**。与虚线画出的第一个圆锥比较。',
        en: 'Pour on more sand until the cone is **7 cm** high. Compare with the first cone, drawn dashed.'
      },
      goal: s => s.seen.includes('v:800'),
      done: {
        de: '800 cm³. Bei gleichem Winkel wächst der Kegel wie ein vergrößertes Foto: Doppelte Höhe bedeutet auch doppelte Breite und doppelte Tiefe. Das Volumen wird 2 · 2 · 2 = **8-mal** so groß.\n\nDarum wächst ein Haufen am Anfang schnell und später kaum noch.',
        zh: '800 cm³。坡角不变，圆锥就像照片放大一样：高度加倍，宽度和深度也加倍。体积变成 2 × 2 × 2 = **8 倍**。\n\n所以沙堆一开始长得快，后来几乎看不出变高。',
        en: '800 cm³. At the same angle the cone grows like an enlarged photo: twice the height also means twice the width and twice the depth. The volume becomes 2 · 2 · 2 = **8 times** as large.\n\nThat is why a heap grows fast at first and hardly at all later.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teller', v: 700, hide: true, locked: ['v'] },
      text: {
        de: 'Jetzt fällt der Sand langsam auf die Mitte eines runden Tellers mit **10 cm Radius**. Der Haufen reicht schon bis zum Rand. Du schüttest noch einmal viel Sand nach. Was macht die Höhe?',
        zh: '现在沙子慢慢落在圆盘中央，圆盘**半径 10 cm**。沙堆已经铺到边缘。你又加了很多沙子。高度会怎样？',
        en: 'Now the sand falls slowly on the middle of a round plate with a **radius of 10 cm**. The heap already reaches the rim. You pour on a lot more sand. What does the height do?'
      },
      options: [
        { de: 'Sie wächst weiter.', zh: '继续变高。', en: 'It keeps growing.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie nimmt ab.', zh: '变低。', en: 'It decreases.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'teller', v: 100, reset: true },
      text: {
        de: 'Schütte Sand auf den Teller, bis welcher herunterfällt. Vergleiche die Höhe bei **800** und bei **1200 cm³**.',
        zh: '往盘子上倒沙子，直到有沙子掉下来。比较 **800** 和 **1200 cm³** 时的高度。',
        en: 'Pour sand on the plate until some falls off. Compare the height at **800** and at **1200 cm³**.'
      },
      goal: s => s.seen.includes('t:800') && s.seen.includes('t:1200'),
      done: {
        de: 'Bei 6,7 cm ist Schluss. Der Rand begrenzt den Radius, der Winkel begrenzt die Steilheit, und damit steht die Höhe fest. Auf den Teller passen gut 700 cm³. Alles Weitere rutscht über den Rand.\n\nSo kann man den Schüttwinkel **messen**: Teller füllen, Höhe messen, durch den Radius teilen.',
        zh: '到 6.7 cm 就到头了。边缘限定了半径，堆积角限定了坡度，高度也就定了。盘子上最多放 700 cm³ 多一点，再多就从边上滑下去。\n\n堆积角就可以这样**测量**：把盘子堆满，量出高度，再除以半径。',
        en: 'At 6.7 cm it ends. The rim limits the radius, the angle limits the steepness, and so the height is fixed. A little over 700 cm³ fit on the plate. Everything else slides over the rim.\n\nThis is how you can **measure** the angle of repose: fill the plate, measure the height, divide by the radius.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoff', stoff: 'sand', hide: true, locked: ['stoff'] },
      text: {
        de: 'Je **400 cm³** werden auf einen großen Tisch geschüttet. Im Modell haben Linsen 25°, Sand 34° und Mehl 45°. Welcher Haufen bedeckt die **größte Fläche**?',
        zh: '把三种材料各 **400 cm³** 倒在大桌子上。模型中，扁豆的堆积角是 25°，沙子 34°，面粉 45°。哪一堆盖住的**面积最大**？',
        en: '**400 cm³** of each are poured onto a large table. In the model lentils have 25°, sand 34° and flour 45°. Which heap covers the **largest area**?'
      },
      options: [{ de: 'die Linsen', zh: '扁豆', en: 'the lentils' }, { de: 'der Sand', zh: '沙子', en: 'the sand' }, { de: 'das Mehl', zh: '面粉', en: 'the flour' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stoff', stoff: 'sand', reset: true },
      text: { de: 'Sieh dir alle drei Stoffe an. Vergleiche Höhe und Radius.', zh: '看看三种材料，比较高度和半径。', en: 'Look at all three materials. Compare height and radius.' },
      goal: s => ['linsen', 'sand', 'mehl'].every(x => s.seen.includes('s:' + x)),
      done: {
        de: 'Linsen sind rund und glatt, sie rollen leicht. Ihr Haufen ist flach und breit. Feines Mehl haftet aneinander und bildet einen steilen, schmalen Haufen.\n\nGleiches Volumen, aber sehr verschiedene Form: Beim Mehl sind Höhe und Radius gleich groß, denn bei 45° geht es so weit hinauf wie zur Seite.',
        zh: '扁豆又圆又滑，容易滚动，堆得又矮又宽。细面粉互相粘着，堆得又陡又窄。\n\n体积相同，形状却大不一样：面粉堆的高度和半径相等，因为 45° 时，往上多少，往旁边也多少。',
        en: 'Lentils are round and smooth and roll easily. Their heap is flat and wide. Fine flour sticks together and forms a steep, narrow heap.\n\nThe same volume, but a very different shape: with flour height and radius are equal, because at 45° it goes up as far as sideways.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stoff', stoff: 'mehl' },
      text: {
        de: '**So gehst du im Wettbewerb vor:** 1. Schreibe auf, was gleich bleibt. Hier ist es der Winkel, also das Verhältnis Höhe zu Radius. 2. Messe mehrmals und bilde den Mittelwert. 3. Nenne Fehlerquellen: Schütthöhe, Feuchtigkeit, Rütteln am Tisch.\n\n**Wo endet das Modell?** Ein echter Haufen hat oft eine runde Spitze. Feuchter Sand klebt und kann sogar senkrecht stehen, sonst gäbe es keine Sandburgen. Und fällt der Sand aus großer Höhe, wird der Haufen flacher.',
        zh: '**竞赛中可以这样做：** 1. 写出什么是不变的。这里是角度，也就是高度与半径之比。2. 多测几次，取平均值。3. 说明误差来源：倒沙的高度、湿度、桌子的晃动。\n\n**模型在哪里失效？** 真实的沙堆顶部往往是圆的。湿沙会粘在一起，甚至能直立，否则就没有沙堡了。沙子从很高处落下时，堆会更平缓。',
        en: '**How to proceed in a competition:** 1. Write down what stays the same. Here it is the angle, that is the ratio of height to radius. 2. Measure several times and take the mean. 3. Name sources of error: pouring height, moisture, shaking of the table.\n\n**Where does the model end?** A real heap often has a round tip. Damp sand sticks and can even stand vertically, otherwise there would be no sandcastles. And if the sand falls from a great height, the heap gets flatter.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Sandkegel wird bei gleichem Winkel dreimal so hoch. Wie oft passt das alte Volumen in das neue?',
            zh: '坡角不变，沙锥变成三倍高。新体积是原来的多少倍？',
            en: 'A sand cone becomes three times as high at the same angle. How many times does the old volume fit into the new one?'
          },
          options: [{ de: '3-mal', zh: '3 倍', en: '3 times' }, { de: '9-mal', zh: '9 倍', en: '9 times' }, { de: '27-mal', zh: '27 倍', en: '27 times' }],
          answer: 2,
          explain: { de: '3 · 3 · 3 = 27, weil auch Breite und Tiefe wachsen.', zh: '3 × 3 × 3 = 27，因为宽度和深度也变大。', en: '3 · 3 · 3 = 27, because width and depth grow too.' }
        },
        {
          q: {
            de: 'Ein Haufen trockener Sand ist auf einem runden Teller mit 10 cm Radius höchstens 6,7 cm hoch. Wie hoch wird er höchstens auf einem Teller mit 5 cm Radius?',
            zh: '在半径 10 cm 的圆盘上，干沙堆最高 6.7 cm。在半径 5 cm 的圆盘上，最高多少？',
            en: 'On a round plate with a radius of 10 cm a heap of dry sand is at most 6.7 cm high. How high can it get at most on a plate with a radius of 5 cm?'
          },
          options: [
            { de: 'etwa 0,8 cm', zh: '约 0.8 cm', en: 'about 0.8 cm' },
            { de: 'etwa 3,4 cm', zh: '约 3.4 cm', en: 'about 3.4 cm' },
            { de: 'etwa 6,7 cm', zh: '约 6.7 cm', en: 'about 6.7 cm' }
          ],
          answer: 1,
          explain: {
            de: 'Gleicher Winkel heißt gleiches Verhältnis: halber Radius, halbe Höhe.',
            zh: '角度相同，比例就相同：半径减半，高度减半。',
            en: 'The same angle means the same ratio: half the radius, half the height.'
          }
        },
        {
          q: {
            de: 'Du misst an einem Kegel 4 cm Höhe und 8 cm Radius. Was weißt du über den Schüttwinkel?',
            zh: '你量得一个圆锥高 4 cm，半径 8 cm。关于堆积角，你能知道什么？',
            en: 'You measure a height of 4 cm and a radius of 8 cm on a cone. What do you know about the angle of repose?'
          },
          options: [
            { de: 'Er ist kleiner als 45°.', zh: '小于 45°。', en: 'It is smaller than 45°.' },
            { de: 'Er ist genau 45°.', zh: '正好 45°。', en: 'It is exactly 45°.' },
            { de: 'Er ist größer als 45°.', zh: '大于 45°。', en: 'It is larger than 45°.' }
          ],
          answer: 0,
          explain: {
            de: 'Bei 45° wären Höhe und Radius gleich. Hier ist die Höhe kleiner.',
            zh: '45° 时高度等于半径，这里高度更小。',
            en: 'At 45° height and radius would be equal. Here the height is smaller.'
          }
        },
        {
          q: {
            de: 'Fünf Messungen des Winkels geben 33°, 35°, 34°, 36° und 32°. Welchen Wert gibst du an?',
            zh: '五次测得的角度是 33°、35°、34°、36° 和 32°。你应该给出什么结果？',
            en: 'Five measurements of the angle give 33°, 35°, 34°, 36° and 32°. What value do you state?'
          },
          options: [
            { de: '36°, den größten', zh: '36°，最大的', en: '36°, the largest' },
            { de: '34° und dazu die Streuung von etwa 2°', zh: '34°，并注明约 2° 的离散', en: '34° together with the spread of about 2°' },
            { de: '33°, den ersten', zh: '33°，第一次的', en: '33°, the first' }
          ],
          answer: 1,
          explain: {
            de: 'Der Mittelwert ist 34°, die Werte liegen höchstens 2° daneben.',
            zh: '平均值是 34°，各个值最多偏离 2°。',
            en: 'The mean is 34°, and the values are at most 2° away from it.'
          }
        }
      ]
    }
  ]
});
