/* F-C03 · Federschwingung als Funktion / 弹簧振动的函数 / A spring oscillation as a function */
Lab.lesson({
  id: 'F-C03',
  requires: [{ src: 'sims/spring3d.js', module: true }],
  sim: () => Sims.spring3d({ m: 100, A: 2 }),
  steps: [
    {
      type: 'explain',
      sim: { m: 100, A: 2, t: 0, reset: true, locked: ['m', 'A', 't'] },
      text: {
        de: 'Ein Gewicht hängt an einer Feder. Wir ziehen es um A = 2 cm nach unten und lassen los. Am Gewicht sitzt ein Stift, dahinter läuft ein Papierstreifen gleichmäßig nach links – so schreibt die Bewegung ihren eigenen Graphen: die Auslenkung y (in cm) über der Zeit t.',
        zh: '一个重物挂在弹簧上。我们把它向下拉 A = 2 cm，然后松手。重物上装着一支笔，后面有一条纸带匀速向左移动——这样，运动就自己画出了它的图像：位移 y（单位 cm）随时间 t 的变化。',
        en: 'A weight hangs on a spring. We pull it down by A = 2 cm and let go. A pen sits on the weight, and behind it a paper strip runs steadily to the left – so the motion writes its own graph: the displacement y (in cm) over the time t.'
      }
    },
    {
      type: 'task',
      sim: { m: 100, A: 2, t: 0, locked: ['m', 'A'] },
      text: {
        de: 'Lass das Gewicht los und beobachte den Stift.',
        zh: '松开重物，观察笔的运动。',
        en: 'Let go of the weight and watch the pen.'
      },
      goal: s => s.seen.includes('run'),
      done: {
        de: 'Der Stift schreibt eine Welle – wieder eine [[sinusfunktion]], wie beim Riesenrad. Sie beginnt ganz unten (bei −2 cm), weil wir dort losgelassen haben. Nach **T = 1 s** ist das Gewicht wieder ganz unten: Das ist die [[periode]] (rot markiert). In 6 s schwingt es also sechsmal.',
        zh: '笔画出一条波浪线——又是一个[[sinusfunktion]]，就像摩天轮一样。它从最低点（−2 cm）开始，因为我们是在那里松手的。经过 **T = 1 s** 重物又回到最低点：这就是[[periode]]（红色标出）。所以 6 s 内它振动了六次。',
        en: 'The pen writes a wave – again a [[sinusfunktion]], as with the Ferris wheel. It starts at the very bottom (at −2 cm), because that is where we let go. After **T = 1 s** the weight is at the bottom again: that is the [[periode]] (marked red). So in 6 s it swings six times.'
      }
    },
    {
      type: 'predict',
      sim: { m: 100, A: 2, locked: ['m', 'A', 't'] },
      text: {
        de: 'Jetzt ziehen wir doppelt so weit, A = 4 cm. Der Weg nach oben und unten wird doppelt so lang. Was passiert mit der Periodendauer T?',
        zh: '现在我们拉两倍远，A = 4 cm。上下运动的路程变成两倍长。周期 T 会怎样？',
        en: 'Now we pull twice as far, A = 4 cm. The way up and down becomes twice as long. What happens to the period T?'
      },
      options: [
        { de: 'T wird doppelt so lang.', zh: 'T 变成两倍。', en: 'T becomes twice as long.' },
        { de: 'T bleibt gleich.', zh: 'T 保持不变。', en: 'T stays the same.' },
        { de: 'T wird halb so lang.', zh: 'T 变成一半。', en: 'T becomes half as long.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 100, A: 2, locked: ['m'] },
      text: {
        de: 'Lass das Gewicht mit zwei verschiedenen Auslenkungen A los. Die vorige Kurve bleibt gestrichelt zum Vergleich.',
        zh: '用两种不同的振幅 A 分别松手。上一条曲线会以虚线保留下来供比较。',
        en: 'Let the weight go with two different amplitudes A. The previous curve stays as a dashed line for comparison.'
      },
      goal: s => s.seen.filter(x => x.startsWith('A:')).length >= 2,
      done: {
        de: 'Die Kurve wird höher, aber nicht breiter: Die [[periode]] bleibt **1 s**. Bei größerer Auslenkung muss das Gewicht zwar weiter laufen, aber die Feder zieht auch stärker – es ist entsprechend schneller. Nur die [[amplitude]] A ändert sich.',
        zh: '曲线变高了，但没有变宽：[[periode]]仍然是 **1 s**。振幅变大时，重物虽然要走更远，但弹簧拉得也更用力——它相应地跑得更快。改变的只有[[amplitude]] A。',
        en: 'The curve gets taller but not wider: the [[periode]] stays **1 s**. With a larger amplitude the weight has to travel farther, but the spring also pulls harder – it moves correspondingly faster. Only the [[amplitude]] A changes.'
      }
    },
    {
      type: 'predict',
      sim: { m: 100, A: 2, locked: ['m', 'A', 't'] },
      text: {
        de: 'Jetzt hängen wir die vierfache Masse an: 400 g statt 100 g. Wie lang wird die Periodendauer?',
        zh: '现在挂上四倍的质量：400 g，而不是 100 g。周期会变成多长？',
        en: 'Now we hang four times the mass on the spring: 400 g instead of 100 g. How long does the period become?'
      },
      options: [
        { de: '4 s', zh: '4 s', en: '4 s' },
        { de: '2 s', zh: '2 s', en: '2 s' },
        { de: '1 s', zh: '1 s', en: '1 s' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 100, A: 2, locked: [] },
      text: {
        de: 'Lass nacheinander 100 g und 400 g schwingen. Probiere auch 200 g.',
        zh: '依次让 100 g 和 400 g 振动。也试试 200 g。',
        en: 'Let 100 g and then 400 g swing. Try 200 g as well.'
      },
      goal: s => s.seen.includes('m:100') && s.seen.includes('m:400'),
      done: {
        de: 'Mit 400 g dauert eine Schwingung **2 s** – vierfache Masse, doppelte Periode. Mit 200 g sind es etwa 1,41 s, also √2 s. Die Periodendauer wächst mit der **Wurzel** aus der Masse: T = 2π · √(m / D), wobei D angibt, wie hart die Feder ist.',
        zh: '400 g 时，振动一次需要 **2 s**——质量变成四倍，周期变成两倍。200 g 时约为 1.41 s，也就是 √2 s。周期随质量的**平方根**增长：T = 2π · √(m / D)，其中 D 表示弹簧有多硬。',
        en: 'With 400 g one swing takes **2 s** – four times the mass, twice the period. With 200 g it is about 1.41 s, i.e. √2 s. The period grows with the **square root** of the mass: T = 2π · √(m / D), where D says how stiff the spring is.'
      }
    },
    {
      type: 'explain',
      sim: { m: 100, A: 3, t: 6, locked: [] },
      text: {
        de: 'Als Funktion: **y(t) = −A · cos(360° · t / T)**.\n\nDer Kosinus ist ein Sinus, der eine Viertelperiode früher startet – er beginnt oben statt in der Mitte. Das Minus dreht ihn um, weil wir unten losgelassen haben. Die Bausteine sind dieselben wie beim Riesenrad: Die [[amplitude]] A streckt die Kurve in y-Richtung, die [[periode]] T in t-Richtung.',
        zh: '写成函数：**y(t) = −A · cos(360° · t / T)**。\n\n余弦就是一个提前四分之一周期开始的正弦——它从最高点而不是中间开始。负号把它倒过来，因为我们是在最低点松手的。组成部分和摩天轮一样：[[amplitude]] A 沿 y 方向拉伸曲线，[[periode]] T 沿 t 方向拉伸曲线。',
        en: 'As a function: **y(t) = −A · cos(360° · t / T)**.\n\nThe cosine is a sine that starts a quarter period earlier – it begins at the top instead of in the middle. The minus sign turns it upside down, because we let go at the bottom. The building blocks are the same as for the Ferris wheel: the [[amplitude]] A stretches the curve in the y direction, the [[periode]] T in the t direction.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Federpendel schwingt mit T = 0,5 s. Wie oft schwingt es in 10 s?', zh: '一个弹簧振子的周期 T = 0.5 s。它在 10 s 内振动几次？', en: 'A spring pendulum swings with T = 0.5 s. How many times does it swing in 10 s?' },
          options: [{ de: '5-mal', zh: '5 次', en: '5 times' }, { de: '20-mal', zh: '20 次', en: '20 times' }, { de: '50-mal', zh: '50 次', en: '50 times' }],
          answer: 1,
          explain: { de: '10 s : 0,5 s = 20 Schwingungen.', zh: '10 s ÷ 0.5 s = 20 次振动。', en: '10 s ÷ 0.5 s = 20 swings.' }
        },
        {
          q: { de: 'An derselben Feder: Wie viel Masse braucht man für die dreifache Periodendauer?', zh: '同一根弹簧：要得到三倍的周期，需要多大的质量？', en: 'On the same spring: how much mass do you need for three times the period?' },
          options: [{ de: 'die dreifache', zh: '三倍', en: 'three times' }, { de: 'die sechsfache', zh: '六倍', en: 'six times' }, { de: 'die neunfache', zh: '九倍', en: 'nine times' }],
          answer: 2,
          explain: { de: 'T wächst mit √m. Für 3 · T braucht man 3² = 9-mal so viel Masse.', zh: 'T 随 √m 增长。要得到 3 · T，需要 3² = 9 倍的质量。', en: 'T grows with √m. For 3 · T you need 3² = 9 times the mass.' }
        },
        {
          q: { de: 'y(t) = −3 · cos(360° · t / 2) (y in cm, t in s). Wo ist das Gewicht nach 1 s?', zh: 'y(t) = −3 · cos(360° · t / 2)（y 单位 cm，t 单位 s）。1 s 后重物在哪里？', en: 'y(t) = −3 · cos(360° · t / 2) (y in cm, t in s). Where is the weight after 1 s?' },
          options: [{ de: 'ganz unten, y = −3 cm', zh: '最低点，y = −3 cm', en: 'at the bottom, y = −3 cm' }, { de: 'in der Mitte, y = 0 cm', zh: '中间，y = 0 cm', en: 'in the middle, y = 0 cm' }, { de: 'ganz oben, y = 3 cm', zh: '最高点，y = 3 cm', en: 'at the top, y = 3 cm' }],
          answer: 2,
          explain: { de: '360° · 1 / 2 = 180°, cos 180° = −1, also y = −3 · (−1) = 3 cm. Nach einer halben Periode ist das Gewicht ganz oben.', zh: '360° × 1 / 2 = 180°，cos 180° = −1，所以 y = −3 × (−1) = 3 cm。经过半个周期，重物到达最高点。', en: '360° · 1 / 2 = 180°, cos 180° = −1, so y = −3 · (−1) = 3 cm. After half a period the weight is at the top.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { m: 400, A: 3, t: 6, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die Schwingung einer Feder ist eine [[sinusfunktion]]: y(t) = −A · cos(360° · t / T).</li><li>Die [[amplitude]] A hängt davon ab, wie weit man zieht – sie ändert T nicht.</li><li>Die [[periode]] T wächst mit der Wurzel der Masse: vierfache Masse → doppelte Periode.</li></ul>',
        zh: '**小结**\n\n<ul><li>弹簧的振动是一个[[sinusfunktion]]：y(t) = −A · cos(360° · t / T)。</li><li>[[amplitude]] A 取决于拉多远——它不改变 T。</li><li>[[periode]] T 随质量的平方根增长：质量四倍 → 周期两倍。</li></ul>',
        en: '**Summary**\n\n<ul><li>The oscillation of a spring is a [[sinusfunktion]]: y(t) = −A · cos(360° · t / T).</li><li>The [[amplitude]] A depends on how far you pull – it does not change T.</li><li>The [[periode]] T grows with the square root of the mass: four times the mass → twice the period.</li></ul>'
      }
    }
  ]
});
