/* P-C04 · Buffons Nadel: π durch Zufall / 蒲丰投针：用随机求 π / Buffon's needle: π by chance */
Lab.lesson({
  id: 'P-C04',
  requires: [{ src: 'sims/buffon3d.js', module: true }],
  sim: () => Sims.buffon3d({}),
  steps: [
    {
      type: 'explain',
      sim: { reset: true, locked: ['throw'] },
      text: {
        de: 'Ein Holzboden aus gleich breiten Dielen. Wir lassen Nadeln darauf fallen, die **genau so lang sind, wie eine Diele breit ist**. Jede Nadel landet an einer zufälligen Stelle und in einer zufälligen Richtung.\n\nManche Nadeln liegen über einer Fuge zwischen zwei Dielen (sie werden rot), andere liegen ganz auf einer Diele. Graf Buffon hat 1777 gefragt: Wie wahrscheinlich ist es, dass eine Nadel eine Fuge kreuzt?',
        zh: '一块由同样宽的木条铺成的地板。我们把针扔到地板上，针的长度**正好等于一根木条的宽度**。每根针都落在随机的位置，朝着随机的方向。\n\n有的针压在两根木条之间的缝上（会变红），有的针完全落在一根木条上。蒲丰伯爵在 1777 年问：一根针压到缝的概率是多少？',
        en: 'A wooden floor made of boards of equal width. We drop needles onto it that are **exactly as long as a board is wide**. Every needle lands at a random place and points in a random direction.\n\nSome needles lie across a joint between two boards (they turn red), others lie completely on one board. In 1777 Count Buffon asked: how likely is it that a needle crosses a joint?'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['throw'] },
      text: {
        de: 'Welcher Anteil der Nadeln liegt auf lange Sicht über einer Fuge?',
        zh: '从长远看，压在缝上的针大约占多少？',
        en: 'In the long run, which fraction of the needles lies across a joint?'
      },
      options: [
        { de: 'etwa ein Drittel', zh: '大约三分之一', en: 'about one third' },
        { de: 'genau die Hälfte', zh: '正好一半', en: 'exactly half' },
        { de: 'knapp zwei Drittel', zh: '略少于三分之二', en: 'just under two thirds' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { fresh: true, locked: [] },
      text: {
        de: 'Wirf mindestens 500 Nadeln – erst ein paar einzeln, dann in größeren Mengen.',
        zh: '至少投 500 根针——先一根一根地投几次，再成批地投。',
        en: 'Throw at least 500 needles – first a few one by one, then in larger batches.'
      },
      goal: s => s.seen.includes('n:500'),
      done: {
        de: 'Ungefähr **64 %** der Nadeln kreuzen eine Fuge – knapp zwei Drittel. Der genaue Wert ist eine Überraschung: **2/π ≈ 0,637**. Die Kreiszahl steckt in einem Versuch, in dem gar kein Kreis vorkommt!',
        zh: '大约 **64%** 的针压在缝上——略少于三分之二。准确的值令人惊讶：**2/π ≈ 0.637**。圆周率出现在一个根本没有圆的实验里！',
        en: 'About **64 %** of the needles cross a joint – just under two thirds. The exact value is a surprise: **2/π ≈ 0.637**. The circle number hides in an experiment without any circle!'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Woher kommt das π? Es kommt von der **Richtung** der Nadel. Liegt sie quer zu den Fugen, ist sie genau eine Dielenbreite breit und kreuzt sicher eine Fuge (außer sie berührt nur). Liegt sie längs, kreuzt sie fast nie. Für den Winkel θ zur Querrichtung ist die Chance |cos θ|. Der Mittelwert von |cos θ| über alle Richtungen ist 2/π – dabei kommt der Halbkreis der möglichen Richtungen ins Spiel.\n\nAlso gilt k/n ≈ 2/π, und umgestellt:\n\n**π ≈ 2 · n / k**\n\nDer Graph zeigt diese Schätzung – ein neuer Punkt nach jedem Knopfdruck.',
        zh: 'π 是从哪里来的？它来自针的**方向**。针横着放（与缝垂直）时，它正好跨过一根木条的宽度，一定压到缝（除非只是刚好碰到）。针顺着木条放时，几乎压不到缝。针与横向夹角为 θ 时，压缝的概率是 |cos θ|。所有方向上 |cos θ| 的平均值是 2/π——这里用到了所有可能方向构成的半圆。\n\n所以 k/n ≈ 2/π，变形后得到：\n\n**π ≈ 2 · n / k**\n\n图像显示这个估计值——每按一次按钮多一个点。',
        en: 'Where does π come from? It comes from the **direction** of the needle. Lying across the joints, it is exactly one board wide and surely crosses a joint (unless it only touches). Lying along the boards, it almost never does. For the angle θ to the cross direction the chance is |cos θ|. The mean of |cos θ| over all directions is 2/π – this is where the half circle of possible directions comes in.\n\nSo k/n ≈ 2/π, and rearranged:\n\n**π ≈ 2 · n / k**\n\nThe graph shows this estimate – one new point after every click.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Wirf weiter, bis 5000 Nadeln auf dem Boden liegen. Beobachte, wie die rote Kurve um π wackelt.',
        zh: '继续投，直到地板上有 5000 根针。观察红色曲线怎样在 π 附近摆动。',
        en: 'Keep throwing until 5000 needles lie on the floor. Watch how the red curve wobbles around π.'
      },
      goal: s => s.seen.includes('n:5000'),
      done: {
        de: 'Die Schätzung nähert sich π – aber langsam. Mit 500 Nadeln liegt sie typischerweise etwa 0,1 daneben, mit 5000 Nadeln noch etwa 0,03. Die Abweichung schrumpft wie **1/√n**: Für eine 10-mal genauere Schätzung braucht man 100-mal so viele Nadeln. Zufall ist ein ehrlicher, aber langsamer Rechner.',
        zh: '估计值逐渐接近 π——但很慢。500 根针时通常还差约 0.1，5000 根针时仍差约 0.03。误差按 **1/√n** 缩小：要想精确 10 倍，就需要 100 倍的针。随机是一个诚实但很慢的计算器。',
        en: 'The estimate approaches π – but slowly. With 500 needles it is typically off by about 0.1, with 5000 needles still by about 0.03. The error shrinks like **1/√n**: for an estimate 10 times as precise you need 100 times as many needles. Chance is an honest but slow calculator.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Von 1000 Nadeln kreuzen 640 eine Fuge. Welchen Schätzwert für π liefert das?', zh: '1000 根针中有 640 根压在缝上。由此得到 π 的估计值是多少？', en: '640 of 1000 needles cross a joint. Which estimate of π does that give?' },
          options: [{ de: 'etwa 3,13', zh: '约 3.13', en: 'about 3.13' }, { de: 'etwa 1,56', zh: '约 1.56', en: 'about 1.56' }, { de: 'etwa 3,20', zh: '约 3.20', en: 'about 3.20' }],
          answer: 0,
          explain: { de: 'π ≈ 2 · n / k = 2 · 1000 / 640 = 3,125.', zh: '估计值 π ≈ 2 · n / k = 2 × 1000 / 640 = 3.125。', en: 'π ≈ 2 · n / k = 2 · 1000 / 640 = 3.125.' }
        },
        {
          q: { de: 'Die Abweichung der Schätzung schrumpft wie 1/√n. Wie viele Nadeln braucht man ungefähr für eine 10-mal genauere Schätzung?', zh: '估计值的误差按 1/√n 缩小。要想精确 10 倍，大约需要多少倍的针？', en: 'The error of the estimate shrinks like 1/√n. About how many needles do you need for an estimate 10 times as precise?' },
          options: [{ de: '10-mal so viele', zh: '10 倍', en: '10 times as many' }, { de: '100-mal so viele', zh: '100 倍', en: '100 times as many' }, { de: '20-mal so viele', zh: '20 倍', en: '20 times as many' }],
          answer: 1,
          explain: { de: 'Damit 1/√n zehnmal kleiner wird, muss √n zehnmal größer werden – also n hundertmal.', zh: '要让 1/√n 变成十分之一，√n 就要变成 10 倍——也就是 n 变成 100 倍。', en: 'For 1/√n to become ten times smaller, √n must become ten times larger – so n a hundred times.' }
        },
        {
          q: { de: 'Die Dielen sind jetzt doppelt so breit wie die Nadeln lang sind. Wie groß ist die Chance, dass eine Nadel eine Fuge kreuzt?', zh: '现在木条的宽度是针长的两倍。一根针压到缝的概率是多少？', en: 'Now the boards are twice as wide as the needles are long. What is the chance that a needle crosses a joint?' },
          options: [{ de: '2/π ≈ 64 % wie vorher', zh: '和原来一样，2/π ≈ 64%', en: '2/π ≈ 64 % as before' }, { de: '1/π ≈ 32 %', zh: '1/π ≈ 32%', en: '1/π ≈ 32 %' }, { de: '4/π ≈ 127 %', zh: '4/π ≈ 127%', en: '4/π ≈ 127 %' }],
          answer: 1,
          explain: { de: 'In jeder Richtung reicht die Nadel jetzt nur halb so weit über die Diele – die Chance halbiert sich: 2/π : 2 = 1/π. (Eine Wahrscheinlichkeit über 100 % gibt es nicht.)', zh: '在每个方向上，针跨过的宽度相对木条都只有原来的一半——概率减半：2/π ÷ 2 = 1/π。（不存在超过 100% 的概率。）', en: 'In every direction the needle now spans only half as much of a board – the chance halves: 2/π : 2 = 1/π. (A probability above 100 % does not exist.)' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Nadellänge = Dielenbreite: Eine Nadel kreuzt eine Fuge mit der Wahrscheinlichkeit 2/π ≈ 0,637.</li><li>Das π kommt aus der zufälligen Richtung: Mittelwert von |cos θ| ist 2/π.</li><li>Aus n Würfen und k Treffern: π ≈ 2n/k.</li><li>Die relative Häufigkeit nähert sich der Wahrscheinlichkeit – mit einer Abweichung, die wie 1/√n schrumpft.</li></ul>',
        zh: '**小结**\n\n<ul><li>针长 = 木条宽：一根针压到缝的概率是 2/π ≈ 0.637。</li><li>π 来自随机的方向：|cos θ| 的平均值是 2/π。</li><li>投 n 根针、k 根压缝：π ≈ 2n/k。</li><li>频率趋近于概率——误差按 1/√n 缩小。</li></ul>',
        en: '**Summary**\n\n<ul><li>Needle length = board width: a needle crosses a joint with the probability 2/π ≈ 0.637.</li><li>The π comes from the random direction: the mean of |cos θ| is 2/π.</li><li>From n throws and k hits: π ≈ 2n/k.</li><li>The relative frequency approaches the probability – with an error that shrinks like 1/√n.</li></ul>'
      }
    }
  ]
});
