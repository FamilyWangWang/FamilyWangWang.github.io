/* MK-B10 · Zahlen aus Primsteinen bauen / 用质数积木搭出数 / Building numbers from prime bricks */
Lab.lesson({
  id: 'MK-B10',
  requires: [{ src: 'sims/primbau3d.js', module: true }],
  sim: () => Sims.primbau3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bauen', f: '2,3' },
      text: {
        de: 'Auf jedem Stein steht eine **Primzahl**: 2, 3, 5 oder 7. Ein Turm bedeutet: Alle Steine werden **malgenommen**.\n\nDer Turm hier ist 2 · 3 = 6. Tippe auf die vorderen Steine oder auf die Knöpfe, um weitere zu setzen. Tippst du auf einen Stein im Turm, verschwindet er.',
        zh: '每块积木上有一个**质数**：2、3、5 或 7。一座塔表示：把所有积木**相乘**。\n\n这座塔是 2 × 3 = 6。点前排的积木或按钮可以往上加。点塔里的积木，它就消失。',
        en: 'There is a **prime number** on every brick: 2, 3, 5 or 7. A tower means: all bricks are **multiplied**.\n\nThe tower here is 2 · 3 = 6. Tap the bricks in front or the buttons to add more. If you tap a brick in the tower, it disappears.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bauen', f: '', reset: true },
      text: { de: 'Baue die Zahlen **12**, **45** und **70**.', zh: '搭出 **12**、**45** 和 **70**。', en: 'Build the numbers **12**, **45** and **70**.' },
      goal: s => ['z:12', 'z:45', 'z:70'].every(z => s.seen.includes(z)),
      done: {
        de: '12 = 2 · 2 · 3, 45 = 3 · 3 · 5, 70 = 2 · 5 · 7.\n\nFür jede Zahl gibt es **nur einen** Satz Steine. Die Reihenfolge ist egal. Das ist ein wichtiger Satz der Mathematik: die **eindeutige Primfaktorzerlegung**.',
        zh: '12 = 2 × 2 × 3，45 = 3 × 3 × 5，70 = 2 × 5 × 7。\n\n每个数**只有一组**积木，顺序无所谓。这是数学中的重要定理：**质因数分解的唯一性**。',
        en: '12 = 2 · 2 · 3, 45 = 3 · 3 · 5, 70 = 2 · 5 · 7.\n\nFor every number there is **only one** set of bricks. The order does not matter. This is an important theorem of mathematics: **unique prime factorisation**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bauen', f: '2,2,2,3,3,5', hide: true, locked: ['m2', 'm3', 'm5', 'm7', 'leer'] },
      text: {
        de: 'Ein Turm hat die Steine 2, 2, 2, 3, 3, 5. Ist seine Zahl durch **24** teilbar? Entscheide ohne auszurechnen.',
        zh: '一座塔的积木是 2、2、2、3、3、5。它的数能被 **24** 整除吗？不要算出来，直接判断。',
        en: 'A tower has the bricks 2, 2, 2, 3, 3, 5. Is its number divisible by **24**? Decide without working it out.'
      },
      options: [
        { de: 'nein, denn 24 steht auf keinem Stein', zh: '不能，因为没有一块积木写着 24', en: 'no, because 24 is not on any brick' },
        { de: 'ja, denn die Steine von 24 sind alle dabei', zh: '能，因为 24 的积木全都在里面', en: 'yes, because the bricks of 24 are all there' },
        { de: 'Das kann man so nicht sagen.', zh: '这样无法判断。', en: 'You cannot tell that way.' }
      ],
      answer: 1
    },
    {
      type: 'predict',
      sim: { teil: 'paar', i: 0, z: 'ggt', hide: true, locked: ['i', 'z'] },
      text: {
        de: '24 = 2 · 2 · 2 · 3 und 36 = 2 · 2 · 3 · 3. Was ist die **größte** Zahl, die beide teilt?',
        zh: '24 = 2 × 2 × 2 × 3，36 = 2 × 2 × 3 × 3。能同时整除两者的**最大**的数是多少？',
        en: '24 = 2 · 2 · 2 · 3 and 36 = 2 · 2 · 3 · 3. What is the **largest** number that divides both?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '12', zh: '12', en: '12' }, { de: '72', zh: '72', en: '72' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'paar', i: 0, z: 'ggt', reset: true, locked: ['i'] },
      text: {
        de: 'Sieh dir bei 24 und 36 die **gemeinsamen** Steine an, danach **alle nötigen**.',
        zh: '看看 24 和 36 **共有**的积木，再看**需要的全部**积木。',
        en: 'Look at the bricks 24 and 36 have **in common**, then at **all bricks needed**.'
      },
      goal: s => s.seen.includes('g:0') && s.seen.includes('k:0'),
      done: {
        de: 'Gemeinsam sind 2, 2, 3: Der **größte gemeinsame Teiler** (ggT) ist 12.\n\nEin gemeinsames **Vielfaches** muss die Steine beider Zahlen enthalten, aber keinen doppelt zählen: 2 · 2 · 2 · 3 · 3 = 72. Das ist das **kleinste gemeinsame Vielfache** (kgV).',
        zh: '共有的是 2、2、3：**最大公因数**是 12。\n\n公**倍数**必须包含两个数的积木，但共有的不重复算：2 × 2 × 2 × 3 × 3 = 72。这就是**最小公倍数**。',
        en: 'In common are 2, 2, 3: the **greatest common divisor** (gcd) is 12.\n\nA common **multiple** has to contain the bricks of both numbers, but without counting any twice: 2 · 2 · 2 · 3 · 3 = 72. That is the **least common multiple** (lcm).'
      }
    },
    {
      type: 'task',
      sim: { teil: 'paar', i: 1, z: 'ggt', reset: true },
      text: {
        de: 'Vergleiche ggT und kgV auch bei den **anderen beiden** Zahlenpaaren.',
        zh: '再看看**另外两个**数对的最大公因数和最小公倍数。',
        en: 'Compare gcd and lcm for the **other two** pairs as well.'
      },
      goal: s => ['g:1', 'k:1', 'g:2', 'k:2'].every(x => s.seen.includes(x)),
      done: {
        de: '16 und 45 haben keinen einzigen Stein gemeinsam. Dann ist der ggT **1**, und die Zahlen heißen **teilerfremd**.\n\nIn allen Fällen gilt: ggT · kgV = Produkt der beiden Zahlen. Bei 24 und 36: 12 · 72 = 864 = 24 · 36. Denn jeder Stein kommt auf beiden Seiten gleich oft vor.',
        zh: '16 和 45 没有一块共同的积木，这时最大公因数是 **1**，这两个数叫作**互质**。\n\n任何情况下都有：最大公因数 × 最小公倍数 = 两数的乘积。对 24 和 36：12 × 72 = 864 = 24 × 36。因为每块积木在两边出现的次数相同。',
        en: '16 and 45 have not a single brick in common. Then the gcd is **1**, and the numbers are called **coprime**.\n\nIn all cases: gcd · lcm = product of the two numbers. For 24 and 36: 12 · 72 = 864 = 24 · 36. For every brick occurs equally often on both sides.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teiler', a: 3, b: 2, hide: true, locked: ['a', 'b'] },
      text: { de: '72 = 2 · 2 · 2 · 3 · 3. Wie viele Teiler hat 72?', zh: '72 = 2 × 2 × 2 × 3 × 3。72 有几个因数？', en: '72 = 2 · 2 · 2 · 3 · 3. How many divisors does 72 have?' },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }, { de: '12', zh: '12', en: '12' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'teiler', a: 1, b: 1, reset: true },
      text: {
        de: 'Jeder Teiler nimmt einige Steine der Zahl. Stelle eine Zahl mit **12 Teilern** ein und eine mit **genau 5**.',
        zh: '每个因数都取走这个数的若干块积木。调出一个有 **12 个因数**的数，再调出一个**正好 5 个**的。',
        en: 'Every divisor takes some of the bricks of the number. Set a number with **12 divisors** and one with **exactly 5**.'
      },
      goal: s => s.seen.includes('d:12') && s.seen.includes('d:5'),
      done: {
        de: 'Bei drei Zweiern kann ein Teiler 0, 1, 2 oder 3 davon nehmen: **4 Möglichkeiten**. Bei zwei Dreiern sind es **3**. Zusammen 4 · 3 = 12.\n\nAllgemein: Erhöhe jede Steinzahl um 1 und multipliziere. Für genau 5 Teiler braucht man vier gleiche Steine, hier 2 · 2 · 2 · 2 = 16.',
        zh: '有三个 2 时，因数可以取 0、1、2 或 3 个：**4 种**可能。有两个 3 时有 **3 种**。合起来 4 × 3 = 12。\n\n一般规律：每种积木的块数加 1，再相乘。要正好 5 个因数，就需要四块相同的积木，这里是 2 × 2 × 2 × 2 = 16。',
        en: 'With three twos a divisor can take 0, 1, 2 or 3 of them: **4 possibilities**. With two threes there are **3**. Together 4 · 3 = 12.\n\nIn general: increase the number of each kind of brick by 1 and multiply. For exactly 5 divisors you need four equal bricks, here 2 · 2 · 2 · 2 = 16.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Zahl ist durch 4 und durch 6 teilbar. Was ist dann **sicher** auch ein Teiler?',
            zh: '某个数能被 4 整除，也能被 6 整除。**一定**还能被哪个数整除？',
            en: 'A number is divisible by 4 and by 6. What is then **certainly** a divisor too?'
          },
          options: [{ de: '24', zh: '24', en: '24' }, { de: '12', zh: '12', en: '12' }, { de: '10', zh: '10', en: '10' }],
          answer: 1,
          explain: {
            de: 'Nötig sind die Steine 2, 2, 3. Die Zahl 12 selbst zeigt, dass 24 nicht folgt.',
            zh: '需要的积木是 2、2、3。12 本身就说明推不出 24。',
            en: 'The bricks 2, 2, 3 are needed. The number 12 itself shows that 24 does not follow.'
          }
        },
        {
          q: {
            de: 'Zwei Lampen blinken jetzt gleichzeitig. Die eine blinkt alle 8 Sekunden, die andere alle 12. Wann blinken sie **wieder** zusammen?',
            zh: '两盏灯此刻同时闪烁。一盏每 8 秒闪一次，另一盏每 12 秒。多久后**再次**同时闪？',
            en: 'Two lamps flash at the same moment now. One flashes every 8 seconds, the other every 12. When do they flash together **again**?'
          },
          options: [{ de: 'nach 24 s', zh: '24 秒后', en: 'after 24 s' }, { de: 'nach 96 s', zh: '96 秒后', en: 'after 96 s' }, { de: 'nach 20 s', zh: '20 秒后', en: 'after 20 s' }],
          answer: 0,
          explain: { de: 'Das kgV von 8 und 12 ist 2 · 2 · 2 · 3 = 24.', zh: '8 和 12 的最小公倍数是 2 × 2 × 2 × 3 = 24。', en: 'The lcm of 8 and 12 is 2 · 2 · 2 · 3 = 24.' }
        },
        {
          q: { de: 'Wann ist ein Turm aus Primsteinen eine **Quadratzahl**?', zh: '什么时候质数积木塔是一个**平方数**？', en: 'When is a tower of prime bricks a **square number**?' },
          options: [
            { de: 'wenn die Zahl der Steine gerade ist', zh: '积木总数是偶数时', en: 'when the number of bricks is even' },
            { de: 'wenn nur eine Sorte Steine vorkommt', zh: '只有一种积木时', en: 'when only one kind of brick occurs' },
            { de: 'wenn jede Sorte in gerader Anzahl vorkommt', zh: '每一种积木的块数都是偶数时', en: 'when every kind occurs an even number of times' }
          ],
          answer: 2,
          explain: {
            de: 'Nur dann lassen sich die Steine auf zwei gleiche Türme verteilen. 2 · 3 hat zwei Steine, ist aber kein Quadrat.',
            zh: '只有这样，积木才能分成两座相同的塔。2 × 3 有两块积木，却不是平方数。',
            en: 'Only then can the bricks be shared between two equal towers. 2 · 3 has two bricks but is not a square.'
          }
        },
        {
          q: { de: 'Wie viele Teiler hat 2 · 2 · 5 · 5 = 100?', zh: '2 × 2 × 5 × 5 = 100 有几个因数？', en: 'How many divisors does 2 · 2 · 5 · 5 = 100 have?' },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: {
            de: '(2 + 1) · (2 + 1) = 9. Ungerade, denn 100 ist eine Quadratzahl.',
            zh: '(2 + 1) × (2 + 1) = 9。是奇数，因为 100 是平方数。',
            en: '(2 + 1) · (2 + 1) = 9. Odd, because 100 is a square number.'
          }
        }
      ]
    }
  ]
});
