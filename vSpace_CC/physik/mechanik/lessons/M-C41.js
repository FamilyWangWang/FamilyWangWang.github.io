/* M-C41 · Über den Fluss: Wohin muss der Bug zeigen? / 渡河：船头该朝哪里？ / Crossing a river: where must the bow point? */
Lab.lesson({
  id: 'M-C41',
  requires: [{ src: 'sims/fluss3d.js', module: true }],
  sim: () => Sims.fluss3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'boot', a: 0 },
      text: {
        de: 'Ein Fluss ist **60 m** breit und strömt überall mit **2,5 m/s**. Dein Boot fährt mit **5 m/s** durch das Wasser.\n\nDas Wasser trägt das Boot mit. Seine Geschwindigkeit über Grund ist deshalb die **Summe** zweier Pfeile: grün das Boot im Wasser, blau die Strömung, rot das Ergebnis. Der Winkel sagt, wie weit der Bug stromaufwärts gedreht ist.',
        zh: '一条河宽 **60 m**，各处水流都是 **2.5 m/s**。你的船相对于水以 **5 m/s** 行驶。\n\n水带着船一起走，所以船相对河岸的速度是两个箭头之**和**：绿色是船在水中的速度，蓝色是水流，红色是结果。角度表示船头向上游偏转了多少。',
        en: 'A river is **60 m** wide and flows at **2.5 m/s** everywhere. Your boat moves at **5 m/s** through the water.\n\nThe water carries the boat along. So its velocity over ground is the **sum** of two arrows: green the boat in the water, blue the current, red the result. The angle says how far the bow is turned upstream.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'boot', a: 0, hide: true, locked: ['a'] },
      text: {
        de: 'Der Bug zeigt genau quer zum Fluss. Ohne Strömung dauert die Überfahrt 12 s. Wie lange dauert sie **mit** Strömung?',
        zh: '船头正对河对岸。没有水流时过河要 12 s。**有**水流时要多久？',
        en: 'The bow points straight across the river. Without a current the crossing takes 12 s. How long does it take **with** the current?'
      },
      options: [
        { de: 'länger, denn der Weg ist schräg und länger', zh: '更久，因为路线是斜的，更长', en: 'longer, because the path is slanted and longer' },
        { de: 'kürzer, denn das Boot ist über Grund schneller', zh: '更短，因为船相对河岸更快', en: 'shorter, because the boat is faster over ground' },
        { de: 'genauso lange', zh: '一样久', en: 'just as long' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'boot', a: 0, reset: true },
      text: {
        de: 'Die Strömung zieht nur zur Seite, nicht zum anderen Ufer. Darum bleiben es 12 s, aber das Boot landet **30 m** zu weit unten.\n\nDrehe den Bug, bis das Boot **genau gegenüber** ankommt.',
        zh: '水流只向旁边带，不向对岸带。所以仍是 12 s，但船会漂到下游 **30 m** 处。\n\n转动船头，直到船**正好到达正对岸**。',
        en: 'The current only pulls sideways, not towards the other bank. So it stays 12 s, but the boat lands **30 m** too far down.\n\nTurn the bow until the boat arrives **exactly opposite**.'
      },
      goal: s => s.seen.includes('b:30'),
      done: {
        de: 'Bei **30°** hebt der Anteil stromaufwärts, 5 · sin 30° = 2,5 m/s, die Strömung genau auf.\n\nDer Preis: Quer bleiben nur 4,3 m/s, die Fahrt dauert 13,9 s. **Schnellster Weg** und **kürzester Weg** sind zwei verschiedene Ziele.',
        zh: '**30°** 时，逆流方向的分量 5 × sin 30° = 2.5 m/s 恰好抵消水流。\n\n代价是：横向只剩 4.3 m/s，要 13.9 s。**最快**和**路最短**是两个不同的目标。',
        en: 'At **30°** the part upstream, 5 · sin 30° = 2.5 m/s, exactly cancels the current.\n\nThe price: only 4.3 m/s remain across, and the trip takes 13.9 s. The **fastest way** and the **shortest way** are two different goals.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schnell', a: 0, hide: true, locked: ['a'] },
      text: {
        de: 'Jetzt ist der Fluss schneller als das Boot: Strömung **5 m/s**, Boot **2,5 m/s**. Kann das Boot genau gegenüber landen?',
        zh: '现在河水比船快：水流 **5 m/s**，船 **2.5 m/s**。船能在正对岸靠岸吗？',
        en: 'Now the river is faster than the boat: current **5 m/s**, boat **2.5 m/s**. Can the boat land exactly opposite?'
      },
      options: [
        { de: 'nein, es treibt bei jedem Winkel ab', zh: '不能，无论什么角度都会向下游漂', en: 'no, it drifts down at every angle' },
        { de: 'ja, mit einem größeren Winkel', zh: '能，把角度调大', en: 'yes, with a larger angle' },
        { de: 'ja, aber nur quer zum Ufer', zh: '能，但船头要正对岸', en: 'yes, but only straight across' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schnell', a: 0, reset: true },
      text: {
        de: 'Selbst mit dem Bug genau stromaufwärts würde das Boot zurückgetragen. Ganz vermeiden lässt sich die Abdrift nicht.\n\nFinde den Winkel mit der **kleinsten** Abdrift.',
        zh: '即使船头正对上游，船也会被冲向下游。漂移不可能完全避免。\n\n找出漂移**最小**的角度。',
        en: 'Even with the bow straight upstream the boat would be carried back. The drift cannot be avoided completely.\n\nFind the angle with the **smallest** drift.'
      },
      goal: s => s.seen.includes('s:30') && s.seen.includes('s:35'),
      done: {
        de: 'Bei **30°** sind es 103,9 m, bei 0° wären es 120 m. Dreht man weiter, wird die Fahrt so langsam, dass die Strömung länger zieht.\n\nIm Pfeilbild: Der rote Pfeil ist dann so steil wie möglich und steht **senkrecht** auf dem grünen.',
        zh: '**30°** 时漂移 103.9 m，0° 时是 120 m。再转，过河太慢，水流带得更久。\n\n从箭头图看：这时红箭头最陡，并且与绿箭头**垂直**。',
        en: 'At **30°** it is 103.9 m, at 0° it would be 120 m. If you turn further, the crossing becomes so slow that the current pulls for longer.\n\nIn the arrow picture: the red arrow is then as steep as possible and **perpendicular** to the green one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'runde', c: 2.5, hide: true, locked: ['c'] },
      text: {
        de: 'Wieder das schnelle Boot (5 m/s), Strömung 2,5 m/s. Eines fährt genau quer hin und zurück, eines 60 m flussabwärts und zurück. Welches ist zuerst wieder da?',
        zh: '又是快船（5 m/s），水流 2.5 m/s。一艘正对岸往返，一艘顺流 60 m 再逆流返回。哪艘先回来？',
        en: 'The fast boat again (5 m/s), current 2.5 m/s. One goes straight across and back, one goes 60 m downstream and back. Which is back first?'
      },
      options: [
        { de: 'das längs fahrende, denn es hat einmal Rückenwind vom Fluss', zh: '沿河的那艘，因为有一程借了水力', en: 'the one going along, because the river helps it one way' },
        { de: 'das quer fahrende', zh: '横渡的那艘', en: 'the one going across' },
        { de: 'beide gleichzeitig, hin und zurück gleicht sich aus', zh: '同时，一去一回正好抵消', en: 'both at once, there and back cancels out' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'runde', c: 0, reset: true },
      text: {
        de: 'Vergleiche ohne Strömung, mit **2 m/s** und mit **4 m/s**.',
        zh: '比较没有水流、**2 m/s** 和 **4 m/s** 的情况。',
        en: 'Compare without current, with **2 m/s** and with **4 m/s**.'
      },
      goal: s => s.seen.includes('r:0') && s.seen.includes('r:2') && s.seen.includes('r:4'),
      done: {
        de: 'Ohne Strömung brauchen beide 24 s. Jede Strömung **kostet** Zeit, auch längs: Bei 4 m/s sind es quer 40 s und längs 66,7 s.\n\nStromaufwärts bleibt nur 1 m/s. Auf dem langsamen Stück verbringt das Boot die meiste Zeit, und das Tempo flussabwärts holt das nicht auf.',
        zh: '没有水流时都是 24 s。任何水流都会**多花**时间，沿河也一样：4 m/s 时横渡 40 s，沿河 66.7 s。\n\n逆流时只剩 1 m/s。船在慢的那段耗掉大部分时间，顺流时的快补不回来。',
        en: 'Without current both need 24 s. Every current **costs** time, along the river too: at 4 m/s it is 40 s across and 66.7 s along.\n\nUpstream only 1 m/s is left. The boat spends most of the time on the slow part, and the speed downstream does not make up for it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Boot 4 m/s, Fluss 80 m breit, Strömung 3 m/s, Bug genau quer. Wie lange dauert die Überfahrt?',
            zh: '船速 4 m/s，河宽 80 m，水流 3 m/s，船头正对岸。过河要多久？',
            en: 'Boat 4 m/s, river 80 m wide, current 3 m/s, bow straight across. How long does the crossing take?'
          },
          options: [{ de: '16 s', zh: '16 s', en: '16 s' }, { de: '20 s', zh: '20 s', en: '20 s' }, { de: '27 s', zh: '27 s', en: '27 s' }],
          answer: 1,
          explain: {
            de: 'Quer zählt nur das Boot: 80 m : 4 m/s = 20 s. Die Abdrift ist 60 m.',
            zh: '横向只看船速：80 m ÷ 4 m/s = 20 s。漂移是 60 m。',
            en: 'Across only the boat counts: 80 m : 4 m/s = 20 s. The drift is 60 m.'
          }
        },
        {
          q: { de: 'Wann kann ein Boot genau gegenüber landen?', zh: '什么时候船能在正对岸靠岸？', en: 'When can a boat land exactly opposite?' },
          options: [
            { de: 'wenn es im Wasser schneller ist als die Strömung', zh: '当它在水中的速度大于水流时', en: 'when it is faster in the water than the current' },
            { de: 'immer, man muss nur den Winkel finden', zh: '总能，只要找到角度', en: 'always, you only have to find the angle' },
            { de: 'nur ohne Strömung', zh: '只有没有水流时', en: 'only without a current' }
          ],
          answer: 0,
          explain: {
            de: 'Der Anteil stromaufwärts muss die Strömung aufheben und trotzdem muss quer etwas übrig bleiben.',
            zh: '逆流的分量要抵消水流，同时横向还得有剩余。',
            en: 'The part upstream must cancel the current, and something must still be left across.'
          }
        },
        {
          q: {
            de: 'Ein Boot fährt über Grund mit 5 m/s. Im Wasser fährt es mit 4 m/s genau quer. Wie schnell ist die Strömung?',
            zh: '船相对河岸的速度是 5 m/s，相对水以 4 m/s 正对岸行驶。水流多快？',
            en: 'A boat moves over ground at 5 m/s. In the water it moves at 4 m/s straight across. How fast is the current?'
          },
          options: [{ de: '1 m/s', zh: '1 m/s', en: '1 m/s' }, { de: '9 m/s', zh: '9 m/s', en: '9 m/s' }, { de: '3 m/s', zh: '3 m/s', en: '3 m/s' }],
          answer: 2,
          explain: {
            de: 'Die Pfeile bilden ein rechtwinkliges Dreieck: 3² + 4² = 5².',
            zh: '三个箭头构成直角三角形：3² + 4² = 5²。',
            en: 'The arrows form a right-angled triangle: 3² + 4² = 5².'
          }
        },
        {
          q: {
            de: 'Warum kostet Hin- und Rückweg auf einem Fluss mehr Zeit als auf einem See?',
            zh: '为什么在河上往返比在湖上更费时间？',
            en: 'Why does the way there and back take longer on a river than on a lake?'
          },
          options: [
            { de: 'Weil das Wasser das Boot bremst.', zh: '因为水让船变慢。', en: 'Because the water slows the boat down.' },
            { de: 'Weil der Weg über Grund länger ist.', zh: '因为相对河岸的路更长。', en: 'Because the way over ground is longer.' },
            {
              de: 'Weil man auf dem langsamen Stück länger unterwegs ist als auf dem schnellen.',
              zh: '因为在慢的那段所花的时间比快的那段长。',
              en: 'Because you are on the slow part for longer than on the fast one.'
            }
          ],
          answer: 2,
          explain: {
            de: '60 m mit 2,5 m/s dauern 24 s, mit 7,5 m/s nur 8 s. Auf dem See wären es zusammen 24 s.',
            zh: '60 m 以 2.5 m/s 走要 24 s，以 7.5 m/s 只要 8 s。在湖上总共 24 s。',
            en: '60 m at 2.5 m/s take 24 s, at 7.5 m/s only 8 s. On the lake it would be 24 s together.'
          }
        }
      ]
    }
  ]
});
