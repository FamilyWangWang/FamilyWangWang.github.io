/* MK-C11 · Sehnen durch einen Punkt / 过一点的弦 / Chords through a point */
Lab.lesson({
  id: 'MK-C11',
  requires: [{ src: 'sims/sehnen3d.js', module: true }],
  sim: () => Sims.sehnen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { p: 3, w: 30, zwei: false },
      text: {
        de: 'Ein Kreis mit dem Radius 5. Der Punkt P liegt 3 Einheiten von der Mitte entfernt. Durch P läuft eine **Sehne** AB, also eine Strecke zwischen zwei Kreispunkten.\n\nP teilt sie in zwei Stücke: PA (blau) und PB (rot). Rechts liegt ein Rechteck mit genau diesen beiden Seiten. Drehe die Sehne.',
        zh: '半径为 5 的圆。点 P 距圆心 3 个单位。过 P 有一条**弦** AB，也就是连接圆上两点的线段。\n\nP 把它分成两段：PA（蓝）和 PB（红）。右边是以这两段为边的长方形。转动这条弦。',
        en: 'A circle with the radius 5. The point P is 3 units away from the centre. Through P runs a **chord** AB, that is a line between two points of the circle.\n\nP divides it into two pieces: PA (blue) and PB (red). On the right there is a rectangle with exactly these two sides. Turn the chord.'
      }
    },
    {
      type: 'predict',
      sim: { p: 3, w: 30, hide: true, locked: ['p', 'w', 'zwei'] },
      text: {
        de: 'Die Sehne dreht sich um P. PA wird länger, PB wird kürzer. Was geschieht mit der **Fläche** des Rechtecks PA · PB?',
        zh: '弦绕 P 转动。PA 变长，PB 变短。长方形的**面积** PA × PB 会怎样？',
        en: 'The chord turns around P. PA gets longer, PB gets shorter. What happens to the **area** of the rectangle PA · PB?'
      },
      options: [
        { de: 'Sie bleibt immer gleich.', zh: '始终不变。', en: 'It always stays the same.' },
        { de: 'Sie ist am größten, wenn beide gleich lang sind.', zh: '两段一样长时最大。', en: 'It is largest when both are equally long.' },
        { de: 'Sie ist am größten beim Durchmesser.', zh: '弦是直径时最大。', en: 'It is largest for the diameter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { p: 3, w: 30, reset: true, locked: ['p', 'zwei'] },
      text: {
        de: 'Drehe die Sehne ganz durch: einmal auf **0°** (Durchmesser) und einmal auf **90°**. Lies beide Male PA und PB ab.',
        zh: '把弦转一遍：一次到 **0°**（直径），一次到 **90°**。两次都读出 PA 和 PB。',
        en: 'Turn the chord all the way: once to **0°** (diameter) and once to **90°**. Read off PA and PB both times.'
      },
      goal: s => s.seen.includes('p:3:0') && s.seen.includes('p:3:90'),
      done: {
        de: '2 · 8 = 16 und 4 · 4 = 16. Dazwischen sind die Zahlen krumm, aber das Produkt bleibt **16**.\n\nAm Durchmesser sieht man, woher die 16 kommt: (5 − 3) · (5 + 3).',
        zh: '2 × 8 = 16，4 × 4 = 16。中间的数不整齐，但乘积始终是 **16**。\n\n从直径就能看出 16 的来历：(5 − 3) × (5 + 3)。',
        en: '2 · 8 = 16 and 4 · 4 = 16. In between the numbers are not whole, but the product stays **16**.\n\nThe diameter shows where the 16 comes from: (5 − 3) · (5 + 3).'
      }
    },
    {
      type: 'task',
      sim: { p: 3, w: 50, zwei: false, reset: true, locked: ['p'] },
      text: {
        de: 'Warum? Schalte die **zweite Sehne** CD mit den beiden Dreiecken ein und drehe AB. Vergleiche die Formen.',
        zh: '为什么？打开**第二条弦** CD 和两个三角形，再转动 AB。比较它们的形状。',
        en: 'Why? Switch on the **second chord** CD with the two triangles and turn AB. Compare the shapes.'
      },
      goal: s => s.seen.includes('zwei:3'),
      done: {
        de: 'Die Dreiecke PAC und PDB haben immer **gleiche Winkel**:\n\n– bei P sind es Scheitelwinkel,\n– bei A und D sehen beide auf denselben Bogen von C nach B.\n\nAlso sind sie ähnlich: PA : PD = PC : PB. Über Kreuz multipliziert: **PA · PB = PC · PD**.',
        zh: '三角形 PAC 与 PDB 的角始终**相等**：\n\n– P 处是对顶角；\n– A 和 D 处的角对着同一段弧 CB。\n\n所以它们相似：PA : PD = PC : PB。交叉相乘：**PA × PB = PC × PD**。',
        en: 'The triangles PAC and PDB always have **equal angles**:\n\n– at P they are vertically opposite angles,\n– at A and D both look at the same arc from C to B.\n\nSo they are similar: PA : PD = PC : PB. Multiplied crosswise: **PA · PB = PC · PD**.'
      }
    },
    {
      type: 'predict',
      sim: { p: 7, w: 20, hide: true, locked: ['p', 'w', 'zwei'] },
      text: {
        de: 'Jetzt liegt P **außerhalb**, 7 von der Mitte entfernt. Eine Gerade durch P schneidet den Kreis in A und B. Ist PA · PB wieder immer gleich?',
        zh: '现在 P 在圆**外**，距圆心 7。过 P 的直线交圆于 A 和 B。PA × PB 还是始终不变吗？',
        en: 'Now P lies **outside**, 7 away from the centre. A line through P cuts the circle at A and B. Is PA · PB always the same again?'
      },
      options: [
        { de: 'Nein, das gilt nur innen.', zh: '不是，只在圆内成立。', en: 'No, that holds only inside.' },
        { de: 'Nur, wenn die Gerade durch die Mitte geht.', zh: '只有直线过圆心时才是。', en: 'Only if the line goes through the centre.' },
        { de: 'Ja, es ist immer 24.', zh: '是，始终是 24。', en: 'Yes, it is always 24.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { p: 7, w: 0, zwei: false, reset: true },
      text: {
        de: 'Prüfe es: P bleibt bei 7, drehe die Gerade in mindestens **vier** Lagen, auch bis zum Anschlag.',
        zh: '检验一下：P 保持在 7，把直线转到至少**四个**位置，也转到极限。',
        en: 'Check it: P stays at 7, turn the line to at least **four** positions, also to the limit.'
      },
      goal: s => s.seen.filter(x => x.startsWith('p:7:')).length >= 4 && s.seen.includes('p:7:45'),
      done: {
        de: '(7 − 5) · (7 + 5) = **24**, in jeder Lage.\n\nBeim Weiterdrehen rücken A und B zusammen. Im Grenzfall berührt die Gerade den Kreis nur noch: Das ist eine **Tangente**. Dann gilt PT · PT = 24.',
        zh: '(7 − 5) × (7 + 5) = **24**，在每个位置都一样。\n\n继续转动，A 和 B 就靠拢。极限情形下直线只与圆相切：这是**切线**，这时 PT × PT = 24。',
        en: '(7 − 5) · (7 + 5) = **24**, in every position.\n\nAs you go on turning, A and B move together. In the limiting case the line only touches the circle: this is a **tangent**. Then PT · PT = 24.'
      }
    },
    {
      type: 'explain',
      sim: { p: 4, w: 90, zwei: true },
      text: {
        de: '**Der Satz in einer Zeile:** Für jede Gerade durch P ist PA · PB gleich groß, nämlich der Unterschied zwischen MP · MP und Radius · Radius.\n\nDas ist sehr praktisch: Kennst du **eine** Sehne durch P, kennst du das Produkt für **alle**. Meist nimmt man den Durchmesser oder die Sehne senkrecht dazu, weil sie leicht auszurechnen sind.\n\nHier ist P 4 von der Mitte entfernt: 1 · 9 = 3 · 3 = 9.',
        zh: '**一行说清定理：**过 P 的每条直线，PA × PB 都相等，等于 MP × MP 与半径 × 半径之差（取正值）。\n\n这很实用：知道过 P 的**一条**弦，就知道**所有**弦的乘积。通常取直径或与它垂直的弦，因为容易计算。\n\n这里 P 距圆心 4：1 × 9 = 3 × 3 = 9。',
        en: '**The theorem in one line:** for every line through P, PA · PB is equally large, namely the difference between MP · MP and radius · radius.\n\nThis is very practical: if you know **one** chord through P, you know the product for **all**. Usually you take the diameter or the chord at right angles to it, because they are easy to calculate.\n\nHere P is 4 away from the centre: 1 · 9 = 3 · 3 = 9.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Sehnen schneiden sich in P. Die eine wird in 4 cm und 6 cm geteilt, von der anderen ist ein Stück 3 cm lang. Wie lang ist das andere Stück?',
            zh: '两条弦相交于 P。一条被分成 4 cm 和 6 cm，另一条的一段长 3 cm。另一段有多长？',
            en: 'Two chords cross at P. One is divided into 4 cm and 6 cm, one piece of the other is 3 cm long. How long is its other piece?'
          },
          options: [{ de: '7 cm', zh: '7 cm', en: '7 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }, { de: '5 cm', zh: '5 cm', en: '5 cm' }],
          answer: 1,
          explain: { de: '4 · 6 = 24 = 3 · 8.', zh: '4 × 6 = 24 = 3 × 8。', en: '4 · 6 = 24 = 3 · 8.' }
        },
        {
          q: {
            de: 'Ein Kreis hat den Radius 10 cm, P liegt 6 cm von der Mitte entfernt. Wie lang ist die **kürzeste** Sehne durch P?',
            zh: '圆的半径 10 cm，P 距圆心 6 cm。过 P 的**最短**弦有多长？',
            en: 'A circle has the radius 10 cm, P is 6 cm away from the centre. How long is the **shortest** chord through P?'
          },
          options: [{ de: '16 cm', zh: '16 cm', en: '16 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }],
          answer: 0,
          explain: {
            de: 'Sie steht senkrecht auf MP und wird von P halbiert: 4 · 16 = 64 = 8 · 8, also 16 cm.',
            zh: '它垂直于 MP 并被 P 平分：4 × 16 = 64 = 8 × 8，所以是 16 cm。',
            en: 'It is at right angles to MP and is halved by P: 4 · 16 = 64 = 8 · 8, so 16 cm.'
          }
        },
        {
          q: {
            de: 'Von P außerhalb geht eine Gerade durch den Kreis mit PA = 4 cm und PB = 9 cm. Wie lang ist die Tangentenstrecke PT?',
            zh: '从圆外的 P 引一条直线穿过圆，PA = 4 cm，PB = 9 cm。切线段 PT 有多长？',
            en: 'From P outside a line goes through the circle with PA = 4 cm and PB = 9 cm. How long is the tangent line PT?'
          },
          options: [{ de: '6,5 cm', zh: '6.5 cm', en: '6.5 cm' }, { de: '5 cm', zh: '5 cm', en: '5 cm' }, { de: '6 cm', zh: '6 cm', en: '6 cm' }],
          answer: 2,
          explain: { de: 'PT · PT = 4 · 9 = 36.', zh: 'PT × PT = 4 × 9 = 36。', en: 'PT · PT = 4 · 9 = 36.' }
        },
        {
          q: { de: 'Wo muss P liegen, damit PA · PB = 0 ist?', zh: 'P 在哪里时 PA × PB = 0？', en: 'Where does P have to lie so that PA · PB = 0?' },
          options: [
            { de: 'auf dem Kreis', zh: '在圆上', en: 'on the circle' },
            { de: 'in der Mitte', zh: '在圆心', en: 'at the centre' },
            { de: 'Das geht nie.', zh: '不可能。', en: 'That is never possible.' }
          ],
          answer: 0,
          explain: { de: 'Dann fällt einer der beiden Punkte mit P zusammen.', zh: '这时其中一个交点与 P 重合。', en: 'Then one of the two points coincides with P.' }
        }
      ]
    }
  ]
});
