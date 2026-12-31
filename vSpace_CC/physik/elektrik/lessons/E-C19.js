/* E-C19 · Drei Heizdrähte, eine Sicherung: Wie wird es am wärmsten? / 三根电热丝，一根保险丝：怎样接最热？ / Three heating coils, one fuse: how does it get warmest? */
Lab.lesson({
  id: 'E-C19',
  requires: [{ src: 'sims/heizer3d.js', module: true }],
  sim: () => Sims.heizer3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'frei', k: 5 },
      text: {
        de: 'Du hast **drei gleiche Heizdrähte** mit je 12 Ω und ein Netzgerät mit 12 V. Daraus soll ein kleiner Handwärmer werden. Du darfst die Drähte beliebig verschalten und musst nicht alle benutzen.\n\nDie Aufgabe ist typisch für Wettbewerbe: Es gibt nur wenige Bauteile, aber viele Möglichkeiten. **Welche ist die beste?** Unser Modell rechnet mit festem Widerstand, auch wenn der Draht heiß wird.',
        zh: '你有**三根相同的电热丝**，每根 12 Ω，还有一个 12 V 的电源。要用它们做一个小暖手器。电热丝可以任意连接，也不必全部用上。\n\n这是典型的竞赛题：元件很少，接法却很多。**哪一种最好？** 我们的模型假设电阻固定不变，即使电热丝变热也一样。',
        en: 'You have **three equal heating coils** of 12 Ω each and a 12 V power supply. They are to become a small hand warmer. You may connect the coils in any way and need not use all of them.\n\nThe task is typical of competitions: there are only a few parts but many possibilities. **Which one is best?** Our model uses a fixed resistance, even when the coil gets hot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'frei', k: 5, hide: true, locked: ['k'] },
      text: {
        de: 'Zuerst ohne Grenze: Das Netzgerät hält 12 V, egal wie viel Strom fließt. Welche Schaltung gibt die größte Heizleistung?',
        zh: '先不设限制：不管电流多大，电源都保持 12 V。哪种接法发热功率最大？',
        en: 'First without a limit: the supply keeps 12 V no matter how much current flows. Which circuit gives the greatest heating power?'
      },
      options: [
        { de: 'alle drei in Reihe', zh: '三个串联', en: 'all three in series' },
        { de: 'alle drei parallel', zh: '三个并联', en: 'all three in parallel' },
        { de: 'Es ist immer gleich viel, es sind ja dieselben Drähte.', zh: '都一样，因为是同样的电热丝。', en: 'It is always the same, because they are the same coils.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'frei', k: 5, reset: true },
      text: {
        de: 'Probiere mindestens **alle drei in Reihe** und **alle drei parallel** aus.',
        zh: '至少试一试**三个串联**和**三个并联**。',
        en: 'Try at least **all three in series** and **all three in parallel**.'
      },
      goal: s => s.seen.includes('frei:1') && s.seen.includes('frei:2'),
      done: {
        de: 'In Reihe 4 W, parallel 36 W, also **neunmal so viel**. In Reihe hat der Kreis 36 Ω, parallel nur 4 Ω.\n\nBei fester Spannung gilt: Je **kleiner** der Gesamtwiderstand, desto größer der Strom und desto größer die Leistung.',
        zh: '串联 4 W，并联 36 W，是**九倍**。串联时电路为 36 Ω，并联时只有 4 Ω。\n\n电压固定时：总电阻越**小**，电流越大，功率也越大。',
        en: 'In series 4 W, in parallel 36 W, so **nine times as much**. In series the circuit has 36 Ω, in parallel only 4 Ω.\n\nAt a fixed voltage: the **smaller** the total resistance, the greater the current and the greater the power.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'sich', k: 5, hide: true, locked: ['k'] },
      text: {
        de: 'Jetzt kommt eine **Sicherung** in den Kreis. Sie brennt durch, sobald mehr als 2,5 A fließen. Welche Schaltung heizt am stärksten, ohne dass die Sicherung durchbrennt?',
        zh: '现在电路中接入一根**保险丝**。电流超过 2.5 A，它就烧断。哪种接法既不烧断保险丝，发热又最强？',
        en: 'Now a **fuse** is added to the circuit. It blows as soon as more than 2.5 A flow. Which circuit heats most without blowing the fuse?'
      },
      options: [
        { de: 'alle drei parallel', zh: '三个并联', en: 'all three in parallel' },
        { de: 'zwei in Reihe und der dritte parallel dazu', zh: '两个串联，第三个与它们并联', en: 'two in series and the third in parallel with them' },
        { de: 'zwei parallel, der dritte bleibt liegen', zh: '两个并联，第三个不接', en: 'two in parallel, the third unused' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'sich', k: 5, reset: true },
      text: {
        de: 'Finde die stärkste erlaubte Schaltung. Probiere auch die, bei der die Sicherung **durchbrennt**.',
        zh: '找出允许范围内功率最大的接法。也试一试会**烧断**保险丝的接法。',
        en: 'Find the strongest permitted circuit. Also try the one that **blows** the fuse.'
      },
      goal: s => s.seen.includes('sich:2') && s.seen.includes('sich:4'),
      done: {
        de: 'Drei parallel würden 3 A ziehen, zu viel. Zwei parallel ziehen 2 A und liefern **24 W**. Die Schaltung mit allen drei Drähten, zwei in Reihe und einer parallel, schafft nur 18 W.\n\nDie beste Lösung lässt also ein Bauteil **weg**. „Benutze alles“ steht nicht in der Aufgabe.',
        zh: '三个并联会有 3 A，太大了。两个并联是 2 A，功率 **24 W**。用上全部三根、两串一并的接法只有 18 W。\n\n所以最好的方案**少用**一个元件。题目并没有说“必须全部用上”。',
        en: 'Three in parallel would draw 3 A, too much. Two in parallel draw 2 A and give **24 W**. The circuit with all three coils, two in series and one in parallel, manages only 18 W.\n\nSo the best solution leaves one part **out**. The task does not say “use everything”.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'volt', U: 12, hide: true, locked: ['U'] },
      text: {
        de: 'Du nimmst eine stärkere Sicherung, die 3 A aushält, und schaltest alle drei parallel: 36 W bei 12 V. Wie groß ist die Leistung bei **6 V**?',
        zh: '你换上能承受 3 A 的保险丝，把三根都并联：12 V 时 36 W。**6 V** 时功率是多少？',
        en: 'You take a stronger fuse that withstands 3 A and connect all three in parallel: 36 W at 12 V. How great is the power at **6 V**?'
      },
      options: [{ de: '9 W', zh: '9 W', en: '9 W' }, { de: '18 W', zh: '18 W', en: '18 W' }, { de: '36 W', zh: '36 W', en: '36 W' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'volt', U: 12, reset: true },
      text: { de: 'Stelle **6 V** ein und lies Strom und Leistung ab.', zh: '把电压调到 **6 V**，读出电流和功率。', en: 'Set **6 V** and read off current and power.' },
      goal: s => s.seen.includes('U:6'),
      done: {
        de: 'Nur 9 W, ein Viertel. Bei halber Spannung ist auch der **Strom halb so groß**. Die Leistung ist Spannung mal Strom, also ½ · ½ = ¼.\n\nEine kleine Änderung der Spannung wirkt sich deshalb stark aus.',
        zh: '只有 9 W，是四分之一。电压减半，**电流也减半**。功率等于电压乘电流，所以 ½ × ½ = ¼。\n\n因此电压稍有变化，影响就很大。',
        en: 'Only 9 W, a quarter. At half the voltage the **current is halved too**. Power is voltage times current, so ½ · ½ = ¼.\n\nThat is why a small change in voltage has a strong effect.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'sich', k: 4 },
      text: {
        de: '**So findest du im Wettbewerb die beste Schaltung:** 1. Schreibe **alle** Möglichkeiten auf, auch die mit weniger Bauteilen. 2. Rechne zu jeder den Gesamtwiderstand aus. 3. Berechne aus der Grenze den kleinsten erlaubten Widerstand, hier 12 V : 2,5 A = 4,8 Ω. 4. Nimm die Schaltung, die knapp darüber liegt.\n\nHier sind es 4, 6, 8, 12, 18, 24 und 36 Ω. Die erste erlaubte Zahl ist 6 Ω.\n\n**Sicherheit:** Baue so etwas nur mit Batterien oder einem Schulnetzgerät, **niemals mit der Steckdose**. Drähte können sehr heiß werden.',
        zh: '**竞赛中这样找最好的接法：** 1. 写出**所有**可能，包括少用元件的。2. 算出每一种的总电阻。3. 由限制算出允许的最小电阻，这里是 12 V ÷ 2.5 A = 4.8 Ω。4. 选刚好比它大一点的那种。\n\n这里有 4、6、8、12、18、24 和 36 Ω。第一个允许的是 6 Ω。\n\n**安全：** 只能用电池或学校的低压电源来做，**绝对不能接插座**。电热丝可能非常烫。',
        en: '**How to find the best circuit in a competition:** 1. Write down **all** possibilities, also those with fewer parts. 2. Work out the total resistance of each. 3. From the limit calculate the smallest permitted resistance, here 12 V : 2.5 A = 4.8 Ω. 4. Take the circuit that lies just above it.\n\nHere they are 4, 6, 8, 12, 18, 24 and 36 Ω. The first permitted number is 6 Ω.\n\n**Safety:** build something like this only with batteries or a school power supply, **never with the mains socket**. Coils can get very hot.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei gleiche Heizdrähte hängen an derselben festen Spannung, einmal in Reihe, einmal parallel. Wie verhalten sich die Leistungen?',
            zh: '两根相同的电热丝接在同样的固定电压上，一次串联，一次并联。功率之比怎样？',
            en: 'Two equal heating coils are connected to the same fixed voltage, once in series, once in parallel. How do the powers compare?'
          },
          options: [
            { de: 'Parallel ist es viermal so viel.', zh: '并联是四倍。', en: 'In parallel it is four times as much.' },
            { de: 'Parallel ist es doppelt so viel.', zh: '并联是两倍。', en: 'In parallel it is twice as much.' },
            { de: 'Beide sind gleich.', zh: '两者相同。', en: 'Both are equal.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Widerstand ist einmal 2R, einmal R/2, das ist ein Faktor 4.',
            zh: '电阻一次是 2R，一次是 R/2，相差 4 倍。',
            en: 'The resistance is once 2R, once R/2, that is a factor of 4.'
          }
        },
        {
          q: {
            de: 'Zwei gleiche Drähte liegen in Reihe, ein dritter gleicher liegt parallel zu beiden. Welcher wird am heißesten?',
            zh: '两根相同的电热丝串联，第三根相同的与它们并联。哪根最热？',
            en: 'Two equal coils are in series, a third equal one is in parallel with both. Which gets hottest?'
          },
          options: [
            { de: 'die beiden in Reihe', zh: '串联的那两根', en: 'the two in series' },
            { de: 'alle gleich', zh: '都一样', en: 'all the same' },
            { de: 'der dritte', zh: '第三根', en: 'the third one' }
          ],
          answer: 2,
          explain: {
            de: 'Er bekommt die volle Spannung, die anderen beiden nur je die Hälfte.',
            zh: '它得到全部电压，另外两根各只有一半。',
            en: 'It gets the full voltage, the other two only half each.'
          }
        },
        {
          q: {
            de: 'Ein Netzgerät liefert 24 V und höchstens 3 A. Wie klein darf der Gesamtwiderstand höchstens werden?',
            zh: '一个电源输出 24 V，最多 3 A。总电阻最小可以是多少？',
            en: 'A power supply gives 24 V and at most 3 A. How small may the total resistance be at the least?'
          },
          options: [{ de: '72 Ω', zh: '72 Ω', en: '72 Ω' }, { de: '8 Ω', zh: '8 Ω', en: '8 Ω' }, { de: '3 Ω', zh: '3 Ω', en: '3 Ω' }],
          answer: 1,
          explain: { de: '24 V : 3 A = 8 Ω. Darunter fließt zu viel Strom.', zh: '24 V ÷ 3 A = 8 Ω。再小，电流就太大了。', en: '24 V : 3 A = 8 Ω. Below that too much current flows.' }
        },
        {
          q: {
            de: 'Du schneidest einen Heizdraht in der Mitte durch und schließt nur eine Hälfte an dieselbe feste Spannung an. Der Widerstand pro Zentimeter bleibt gleich. Was macht die Leistung?',
            zh: '你把电热丝从中间剪断，只把一半接到同样的固定电压上。每厘米的电阻不变。功率怎样变化？',
            en: 'You cut a heating wire in the middle and connect only one half to the same fixed voltage. The resistance per centimetre stays the same. What does the power do?'
          },
          options: [
            { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
            { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
            { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }
          ],
          answer: 2,
          explain: {
            de: 'Halber Widerstand, doppelter Strom, bei gleicher Spannung doppelte Leistung.',
            zh: '电阻减半，电流加倍，电压不变，所以功率加倍。',
            en: 'Half the resistance, twice the current, at the same voltage twice the power.'
          }
        }
      ]
    }
  ]
});
