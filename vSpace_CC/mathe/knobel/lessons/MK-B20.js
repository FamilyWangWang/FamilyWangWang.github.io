/* MK-B20 · Der rollende Würfel / 滚动的骰子 / The rolling die */
Lab.lesson({
  id: 'MK-B20',
  requires: [{ src: 'sims/rollwuerfel3d.js', module: true }],
  sim: () => Sims.rollwuerfel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rollen', weg: '', sx: 0 },
      text: {
        de: 'Ein Spielwürfel wird über seine Kanten von Feld zu Feld gekippt. Gegenüberliegende Seiten ergeben zusammen immer **7**.\n\nOben liegt die 1, vorn die 2, rechts die 3. Kippst du ihn nach rechts, kommt die **linke** Seite nach oben. Links ist die 4, denn 3 + 4 = 7. Probiere es aus.',
        zh: '骰子沿着棱从一格翻到另一格。相对的两面之和总是 **7**。\n\n上面是 1，前面是 2，右面是 3。向右翻时，**左**面转到上面。左面是 4，因为 3 + 4 = 7。试一试。',
        en: 'A die is tipped over its edges from field to field. Opposite faces always add to **7**.\n\nThe 1 is on top, the 2 in front, the 3 on the right. If you tip it to the right, the **left** face comes to the top. On the left is the 4, because 3 + 4 = 7. Try it out.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rollen', weg: '', sx: 0, hide: true, locked: ['r', 'l', 'v', 'h', 'zurueck', 'neu'] },
      text: {
        de: 'Der Würfel wird **viermal** nach rechts gekippt. Was liegt danach oben?',
        zh: '把骰子向右翻**四次**。之后哪面朝上？',
        en: 'The die is tipped to the right **four times**. What is on top afterwards?'
      },
      options: [{ de: 'die 6', zh: '6', en: 'the 6' }, { de: 'wieder die 1', zh: '又是 1', en: 'the 1 again' }, { de: 'die 4', zh: '4', en: 'the 4' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rollen', weg: '', sx: 0, reset: true },
      text: { de: 'Kippe viermal nach **rechts** und lies die Spur ab.', zh: '向**右**翻四次，读出轨迹。', en: 'Tip it to the **right** four times and read off the track.' },
      goal: s => s.seen.includes('vr'),
      done: {
        de: '1, 4, 6, 3, 1. Die Vorder- und die Rückseite bleiben dabei immer vorn und hinten. Nur vier Zahlen wechseln sich ab, darum wiederholt sich alles nach **vier** Schritten.',
        zh: '1、4、6、3、1。这时前面和后面始终不变，只有四个数轮流出现，所以每**四**步重复一次。',
        en: '1, 4, 6, 3, 1. The front and back faces always stay in front and behind. Only four numbers take turns, so everything repeats after **four** steps.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rollen', weg: '', sx: 0, hide: true, locked: ['r', 'l', 'v', 'h', 'zurueck', 'neu'] },
      text: {
        de: 'Zum schräg benachbarten Feld gibt es zwei kurze Wege: erst rechts, dann hinten, oder erst hinten, dann rechts. Liegt oben danach **dieselbe** Zahl?',
        zh: '到斜对角的格子有两条短路线：先右后后，或先后后右。最后朝上的数**相同**吗？',
        en: 'There are two short ways to the diagonally neighbouring field: first right, then back, or first back, then right. Is **the same** number on top afterwards?'
      },
      options: [
        { de: 'ja, es ist ja dasselbe Feld', zh: '相同，反正是同一格', en: 'yes, it is the same field after all' },
        { de: 'nein', zh: '不同', en: 'no' },
        { de: 'nur, wenn oben die 1 war', zh: '只有开始时 1 朝上才相同', en: 'only if the 1 was on top' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rollen', weg: '', sx: 0, reset: true },
      text: {
        de: 'Gehe beide Wege (dazwischen „von vorn“). Du bist fertig, wenn auf dem schrägen Feld **zwei verschiedene** Zahlen oben lagen.',
        zh: '两条路线都走一遍（中间点“重新开始”）。当斜对角的格子上出现过**两个不同的**朝上数字，就完成了。',
        en: 'Take both ways (with “start again” in between). You are done when **two different** numbers have been on top on the diagonal field.'
      },
      goal: s => s.seen.filter(x => x.startsWith('o:1,1:')).length >= 2,
      done: {
        de: 'Einmal liegt die 2 oben, einmal die 4. Die **Reihenfolge** der Drehungen ist also wichtig. Das ist anders als beim Addieren, wo 3 + 5 = 5 + 3 gilt.',
        zh: '一次是 2 朝上，一次是 4。可见旋转的**顺序**很重要。这与加法不同，加法中 3 + 5 = 5 + 3。',
        en: 'Once the 2 is on top, once the 4. So the **order** of the rotations matters. That is different from adding, where 3 + 5 = 5 + 3.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rollen', weg: '', sx: 0, paritaet: true, reset: true },
      text: {
        de: 'Jetzt achten wir auf die **Summe** von oben, vorn und rechts. Kippe mindestens **sechsmal**, kreuz und quer.',
        zh: '现在注意上、前、右三面的**和**。随便翻至少**六次**。',
        en: 'Now we watch the **sum** of top, front and right. Tip the die at least **six times**, in any directions.'
      },
      goal: s => s.seen.some(x => x.startsWith('n:') && +x.slice(2) >= 6),
      done: {
        de: 'Gerade, ungerade, gerade, ungerade … Bei jedem Kippen verschwindet eine der drei Zahlen, und ihre **Gegenseite** erscheint. Aus a wird 7 − a. Die beiden anderen bleiben sichtbar. Die Summe ändert sich um 7 − 2a, und das ist immer **ungerade**.\n\nAuf hellen Feldern ist die Summe deshalb immer gerade, auf dunklen ungerade.',
        zh: '偶、奇、偶、奇……每翻一次，三个数中有一个消失，出现的是它的**对面**：a 变成 7 − a，另外两个仍看得见。和改变 7 − 2a，总是**奇数**。\n\n所以在浅色格上，和总是偶数；在深色格上总是奇数。',
        en: 'Even, odd, even, odd … With every tip one of the three numbers disappears and its **opposite face** appears. a becomes 7 − a. The other two stay visible. The sum changes by 7 − 2a, and that is always **odd**.\n\nSo on light fields the sum is always even, on dark ones odd.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rollen', weg: '', sx: 0, hide: true, paritaet: true, locked: ['r', 'l', 'v', 'h', 'zurueck', 'neu'] },
      text: {
        de: 'Am Start ist die Summe 1 + 2 + 3 = 6. Kann der Würfel auf sein Startfeld zurückkehren und dabei **1 oben, 3 vorn und 5 rechts** zeigen?',
        zh: '开始时和是 1 + 2 + 3 = 6。骰子能不能回到出发格，并且 **1 朝上、3 在前、5 在右**？',
        en: 'At the start the sum is 1 + 2 + 3 = 6. Can the die return to its starting field and show **1 on top, 3 in front and 5 on the right**?'
      },
      options: [
        { de: 'ja, mit genug Zügen', zh: '能，步数够多就行', en: 'yes, with enough moves' },
        { de: 'nur auf einem größeren Brett', zh: '只有在更大的棋盘上才行', en: 'only on a larger board' },
        { de: 'nein, nie', zh: '不能，永远不能', en: 'no, never' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rollen', weg: '', sx: 0, paritaet: true, reset: true },
      text: {
        de: 'Finde einen Rundweg zurück zum Start, nach dem **nicht** die 1 oben liegt.',
        zh: '找一条回到出发格的环路，使最后朝上的**不是** 1。',
        en: 'Find a round trip back to the start after which the 1 is **not** on top.'
      },
      goal: s => s.seen.some(x => x.startsWith('zu:') && x !== 'zu:1'),
      done: {
        de: 'Schon ein Rundweg über vier Felder genügt. Die Summe ist danach wieder gerade.\n\n1 + 3 + 5 = 9 ist ungerade, deshalb ist diese Lage auf dem Startfeld **unmöglich**. Von den 24 denkbaren Lagen kommen auf jedem Feld höchstens 12 vor.',
        zh: '绕四格一圈就够了。之后和又是偶数。\n\n1 + 3 + 5 = 9 是奇数，所以这种状态在出发格上**不可能**出现。24 种可能的状态中，每格最多出现 12 种。',
        en: 'A round trip over four fields is already enough. Afterwards the sum is even again.\n\n1 + 3 + 5 = 9 is odd, so this position is **impossible** on the starting field. Of the 24 conceivable positions at most 12 occur on each field.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Oben liegt die 5, rechts die 1. Der Würfel wird nach **rechts** gekippt. Was liegt dann oben?',
            zh: '5 朝上，1 在右。把骰子向**右**翻。哪面朝上？',
            en: 'The 5 is on top, the 1 on the right. The die is tipped to the **right**. What is on top then?'
          },
          options: [{ de: 'die 1', zh: '1', en: 'the 1' }, { de: 'die 2', zh: '2', en: 'the 2' }, { de: 'die 6', zh: '6', en: 'the 6' }],
          answer: 2,
          explain: { de: 'Nach oben kommt die linke Seite: 7 − 1 = 6.', zh: '转到上面的是左面：7 − 1 = 6。', en: 'The left face comes to the top: 7 − 1 = 6.' }
        },
        {
          q: {
            de: 'Ein Würfel rollt 10 Felder geradeaus. Am Anfang liegt die 1 oben. Was liegt am Ende oben?',
            zh: '骰子笔直滚过 10 格。开始时 1 朝上。最后哪面朝上？',
            en: 'A die rolls 10 fields straight ahead. At the beginning the 1 is on top. What is on top in the end?'
          },
          options: [
            { de: 'die 6', zh: '6', en: 'the 6' },
            { de: 'die 1', zh: '1', en: 'the 1' },
            { de: 'Das hängt von der Richtung ab.', zh: '取决于方向。', en: 'That depends on the direction.' }
          ],
          answer: 0,
          explain: {
            de: '10 = 2 · 4 + 2. Nach zwei Schritten liegt immer die Gegenseite oben.',
            zh: '10 = 2 × 4 + 2。两步之后总是对面朝上。',
            en: '10 = 2 · 4 + 2. After two steps the opposite face is always on top.'
          }
        },
        {
          q: {
            de: 'Die Summe aus oben, vorn und rechts war am Start gerade. Nach **15** Zügen ist sie …',
            zh: '开始时上、前、右之和是偶数。**15** 步之后是……',
            en: 'The sum of top, front and right was even at the start. After **15** moves it is …'
          },
          options: [
            { de: 'gerade', zh: '偶数', en: 'even' },
            { de: 'mal so, mal so', zh: '不一定', en: 'sometimes one, sometimes the other' },
            { de: 'ungerade', zh: '奇数', en: 'odd' }
          ],
          answer: 2,
          explain: {
            de: '15-mal wechselt die Parität, das ist eine ungerade Zahl von Wechseln.',
            zh: '奇偶性改变了 15 次，是奇数次。',
            en: 'The parity changes 15 times, an odd number of changes.'
          }
        },
        {
          q: {
            de: 'Wie groß ist die Summe **aller vier** Seitenflächen rundherum, wenn der Würfel auf dem Tisch liegt?',
            zh: '骰子放在桌上，四周**四个**侧面的点数之和是多少？',
            en: 'What is the sum of **all four** side faces around when the die lies on the table?'
          },
          options: [
            { de: 'Das hängt davon ab, was oben liegt.', zh: '取决于哪面朝上。', en: 'That depends on what is on top.' },
            { de: 'immer 14', zh: '总是 14', en: 'always 14' },
            { de: 'immer 21', zh: '总是 21', en: 'always 21' }
          ],
          answer: 1,
          explain: { de: 'Zwei Paare gegenüberliegender Seiten: 7 + 7.', zh: '两对相对的面：7 + 7。', en: 'Two pairs of opposite faces: 7 + 7.' }
        }
      ]
    }
  ]
});
