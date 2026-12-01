/* E-B03 · Reihen- und Parallelschaltung / 串联与并联 / Series and parallel circuits */
Lab.lesson({
  id: 'E-B03',
  requires: ['sims/circuit.js', { src: 'sims/circuit3d.js', module: true }],
  sim: () => Sims.circuit3d({ mode: 'series', n: 2 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'series', n: 2, closed: false, meters: false, locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Oft sollen mehrere Lampen an **einer** Spannungsquelle leuchten. Dafür gibt es zwei Möglichkeiten: die [[reihe]] und die [[parallel]].\n\nAuf dem Tisch ist eine Reihenschaltung auf einer Steckplatte aufgebaut: Die beiden Lampen liegen **hintereinander** in einem einzigen [[stromkreis]]. Das Netzgerät links liefert 6 V; seine rote Anzeige zeigt die [[stromstaerke]]. Unter dem 3D-Bild siehst du den passenden [[schaltplan]].\n\nDie blauen Punkte zeigen, wie der Strom fließt – vom [[pluspol]] (rot, +) durch die Lampen zum [[minuspol]] (blau, −). Noch ist der [[schalter]] offen, deshalb fließt kein Strom.',
        zh: '我们经常想用**一个**电源同时点亮好几个灯泡。有两种接法：[[reihe]]和[[parallel]]。\n\n桌上的插接板上搭好了一个串联电路：两个灯泡**一个接一个**地连在同一条[[stromkreis]]里。左边的学生电源输出 6 V，红色数字显示[[stromstaerke]]。3D 画面下方是对应的[[schaltplan]]。\n\n蓝色的小点表示电流怎样流动——从[[pluspol]]（红色，+）经过灯泡流到[[minuspol]]（蓝色，−）。现在[[schalter]]还是断开的，所以没有电流。',
        en: 'We often want several bulbs to light up from **one** power source. There are two ways to connect them: a [[reihe]] and a [[parallel]].\n\nOn the table, a series circuit is built on a plug-in board: the two bulbs sit **one after the other** in a single [[stromkreis]]. The power supply on the left gives 6 V; its red display shows the [[stromstaerke]]. Below the 3D view you see the matching [[schaltplan]].\n\nThe blue dots show how the current flows – from the [[pluspol]] (red, +) through the bulbs to the [[minuspol]] (blue, −). The [[schalter]] is still open, so no current flows.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: '**Schließe den Schalter**, indem du auf ihn klickst. Beobachte die Lampen und die Punkte.',
        zh: '点击开关，**把开关合上**。观察灯泡和小点有什么变化。',
        en: '**Close the switch** by clicking it. Watch the bulbs and the dots.'
      },
      goal: s => s.closed,
      done: {
        de: 'Jetzt ist der Stromkreis **geschlossen**: Der Strom hat einen vollständigen Weg von + nach −, und beide Lampen leuchten.',
        zh: '现在电路**闭合**了：电流有了一条从 + 到 − 的完整通路，两个灯泡都亮了。',
        en: 'The circuit is now **closed**: the current has a complete path from + to −, and both bulbs light up.'
      }
    },
    {
      type: 'predict',
      sim: { closed: true, locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Stell dir vor, du drehst in dieser **Reihenschaltung** eine Lampe heraus. Was passiert mit der anderen Lampe?',
        zh: '想一想：在这个**串联电路**里，如果把一个灯泡拧下来，另一个灯泡会怎样？',
        en: 'Imagine you unscrew one bulb in this **series circuit**. What happens to the other bulb?'
      },
      options: [
        { de: 'Sie leuchtet weiter wie vorher.', zh: '它照样亮，和原来一样。', en: 'It keeps shining as before.' },
        { de: 'Sie geht auch aus.', zh: '它也会熄灭。', en: 'It goes out too.' },
        { de: 'Sie leuchtet heller.', zh: '它会变得更亮。', en: 'It gets brighter.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { closed: true, locked: ['mode', 'n', 'meters'] },
      text: {
        de: 'Probiere es aus: **Klicke auf eine Lampe**, um sie herauszudrehen.',
        zh: '试一试：**点击一个灯泡**，把它拧下来。',
        en: 'Try it: **click a bulb** to unscrew it.'
      },
      goal: s => s.mode === 'series' && s.closed && s.present.slice(0, s.n).some(p => !p),
      done: {
        de: 'Beide Lampen sind aus! In der Reihenschaltung gibt es **nur einen Weg** für den Strom. Ist er an einer Stelle unterbrochen, fließt nirgends mehr Strom – auch die Punkte bleiben stehen.',
        zh: '两个灯泡都灭了！串联电路里电流**只有一条路**。只要有一个地方断开，整个电路就都没有电流了——小点也停下来了。',
        en: 'Both bulbs are off! In a series circuit there is **only one path** for the current. If it is broken anywhere, no current flows at all – the dots stop too.'
      }
    },
    {
      type: 'predict',
      sim: { closed: true, present: [true, true, true], locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Jetzt soll eine **dritte Lampe** in die Reihe. Wie hell leuchten die Lampen dann im Vergleich zu vorher mit zwei Lampen?',
        zh: '现在要在这一串里再接上**第三个灯泡**。和刚才两个灯泡时相比，灯泡会有多亮？',
        en: 'Now a **third bulb** goes into the series. How bright will the bulbs be compared with two bulbs before?'
      },
      options: [
        { de: 'Heller', zh: '更亮', en: 'Brighter' },
        { de: 'Gleich hell', zh: '一样亮', en: 'Just as bright' },
        { de: 'Dunkler', zh: '更暗', en: 'Dimmer' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { closed: true, present: [true, true, true], locked: ['mode', 'meters', 'bulbs'] },
      text: {
        de: 'Stelle mit **+** bei „Lampen“ **3 Lampen** ein und vergleiche die Helligkeit.',
        zh: '在“灯泡”旁边点 **+**，调到 **3 个灯泡**，比较一下亮度。',
        en: 'Use **+** next to “Bulbs” to set **3 bulbs** and compare how bright they are.'
      },
      goal: s => s.mode === 'series' && s.n === 3 && s.closed,
      done: {
        de: 'Alle drei leuchten schwächer. Die [[spannung]] des Netzgeräts (6 V) **teilt sich** auf die Lampen auf: Jede bekommt nur noch 2 V. Außerdem wird die [[stromstaerke]] kleiner – die Punkte laufen langsamer.',
        zh: '三个灯泡都变暗了。电源的[[spannung]]（6 V）被**分给**了每个灯泡：每个只分到 2 V。而且[[stromstaerke]]也变小了——小点跑得更慢了。',
        en: 'All three are dimmer. The [[spannung]] of the power supply (6 V) is **shared** between the bulbs: each now gets only 2 V. The [[stromstaerke]] also gets smaller – the dots move more slowly.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'parallel', n: 2, closed: true, meters: false, locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Jetzt die **Parallelschaltung**: Jede Lampe hat ihren **eigenen Weg** – einen eigenen [[zweig]] – zum Netzgerät.\n\nAn den [[knoten]] (die dicken Punkte) teilt sich der Strom auf und fließt danach wieder zusammen. Achte auf die blauen Punkte: In der [[hauptleitung]] zum Netzgerät laufen sie schneller als in den Zweigen.',
        zh: '现在看**并联电路**：每个灯泡都有**自己的一条路**——自己的[[zweig]]——通到电源。\n\n在[[knoten]]（粗黑点）处电流分开，之后又汇合在一起。注意看蓝色小点：在通往电源的[[hauptleitung]]里，它们比在支路里跑得更快。',
        en: 'Now the **parallel circuit**: each bulb has its **own path** – its own [[zweig]] – to the power supply.\n\nAt the [[knoten]] (the big dots) the current splits up and later joins again. Watch the blue dots: in the [[hauptleitung]] to the power supply they move faster than in the branches.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Was passiert in der **Parallelschaltung**, wenn du eine Lampe herausdrehst?',
        zh: '在**并联电路**里，如果把一个灯泡拧下来，会怎样？',
        en: 'What happens in the **parallel circuit** if you unscrew one bulb?'
      },
      options: [
        { de: 'Alle Lampen gehen aus.', zh: '所有灯泡都灭。', en: 'All bulbs go out.' },
        { de: 'Die andere Lampe leuchtet weiter, genauso hell.', zh: '另一个灯泡照样亮，亮度不变。', en: 'The other bulb stays on, just as bright.' },
        { de: 'Die andere Lampe wird dunkler.', zh: '另一个灯泡变暗。', en: 'The other bulb gets dimmer.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { closed: true, locked: ['mode', 'n', 'meters'] },
      text: {
        de: 'Probiere es aus: **Drehe eine Lampe heraus.**',
        zh: '试一试：**拧下一个灯泡。**',
        en: 'Try it: **unscrew a bulb.**'
      },
      goal: s => s.mode === 'parallel' && s.closed && s.present.slice(0, s.n).some(p => !p) && s.present.slice(0, s.n).some(Boolean),
      done: {
        de: 'Die andere Lampe leuchtet weiter! Ihr Zweig ist nicht unterbrochen, dort fließt der Strom weiter. Deshalb sind die Lampen und Steckdosen in einer Wohnung **parallel geschaltet**: Du kannst jedes Gerät einzeln ein- und ausschalten.',
        zh: '另一个灯泡还亮着！它所在的支路没有断开，电流照样流过。所以家里的电灯和插座都是**并联**的：每个电器都可以单独开关。',
        en: 'The other bulb stays on! Its branch is not broken, so current still flows there. That is why the lights and sockets in a home are **wired in parallel**: you can switch each device on and off on its own.'
      }
    },
    {
      type: 'predict',
      sim: { closed: true, present: [true, true, true], locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Jetzt kommt eine **dritte Lampe parallel** dazu. Das Netzgerät hält seine Spannung von 6 V. Wie hell leuchtet dann jede Lampe?',
        zh: '再**并联**上**第三个灯泡**。电源保持 6 V 的电压不变。这时每个灯泡有多亮？',
        en: 'Now a **third bulb** is added **in parallel**. The power supply keeps its voltage of 6 V. How bright is each bulb then?'
      },
      options: [
        { de: 'Heller', zh: '更亮', en: 'Brighter' },
        { de: 'Gleich hell', zh: '一样亮', en: 'Just as bright' },
        { de: 'Dunkler', zh: '更暗', en: 'Dimmer' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { closed: true, present: [true, true, true], locked: ['mode', 'bulbs'] },
      text: {
        de: 'Stelle **3 Lampen** ein und schalte **„Messwerte anzeigen“** ein. Vergleiche die Stromstärke in der Hauptleitung mit der Stromstärke in jeder Lampe.',
        zh: '调到 **3 个灯泡**，再打开**“显示测量值”**。比较干路电流和每个灯泡里的电流。',
        en: 'Set **3 bulbs** and turn on **“Show readings”**. Compare the current in the main line with the current in each bulb.'
      },
      goal: s => s.mode === 'parallel' && s.n === 3 && s.closed && s.meters && s.present.slice(0, 3).every(Boolean),
      done: {
        de: 'Jede Lampe liegt an den vollen **6 V** und leuchtet so hell wie allein. Dafür muss das Netzgerät mehr Strom liefern – schau auf seine rote Anzeige. Die Ströme der Zweige addieren sich:\n\n<span class="formula">I = I₁ + I₂ + I₃ = 0,5 A + 0,5 A + 0,5 A = 1,5 A</span>\n\nEine Batterie wäre mit mehr Lampen also schneller leer.',
        zh: '每个灯泡两端都是完整的 **6 V**，和单独一个灯泡时一样亮。代价是电源要提供更多电流——看看电源上的红色数字。各支路电流加起来等于干路电流：\n\n<span class="formula">I = I₁ + I₂ + I₃ = 0.5 A + 0.5 A + 0.5 A = 1.5 A</span>\n\n如果用的是电池，灯泡越多，电池用完得越快。',
        en: 'Each bulb gets the full **6 V** and shines as brightly as on its own. But the power supply has to deliver more current – look at its red display. The branch currents add up:\n\n<span class="formula">I = I₁ + I₂ + I₃ = 0.5 A + 0.5 A + 0.5 A = 1.5 A</span>\n\nSo with more bulbs, a battery would run down faster.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<table><tr><th></th><th>Reihenschaltung</th><th>Parallelschaltung</th></tr><tr><td>Weg für den Strom</td><td>nur einer</td><td>ein Zweig pro Lampe</td></tr><tr><td>Eine Lampe heraus</td><td>alle aus</td><td>die anderen leuchten weiter</td></tr><tr><td>Mehr Lampen</td><td>alle dunkler</td><td>jede gleich hell</td></tr><tr><td>Spannung</td><td>teilt sich auf</td><td>an jeder Lampe gleich</td></tr><tr><td>Stromstärke</td><td>überall gleich</td><td>addiert sich in der Hauptleitung</td></tr></table>\n\nJetzt sind alle Regler frei – probiere noch ein bisschen herum!',
        zh: '**小结**\n\n<table><tr><th></th><th>串联</th><th>并联</th></tr><tr><td>电流的路径</td><td>只有一条</td><td>每个灯泡一条支路</td></tr><tr><td>拧下一个灯泡</td><td>全部熄灭</td><td>其余照样亮</td></tr><tr><td>灯泡变多</td><td>都变暗</td><td>每个一样亮</td></tr><tr><td>电压</td><td>分给各个灯泡</td><td>每个灯泡两端相同</td></tr><tr><td>电流</td><td>处处相等</td><td>干路电流等于各支路之和</td></tr></table>\n\n现在所有控件都解锁了，再随便玩一玩吧！',
        en: '**Summary**\n\n<table><tr><th></th><th>Series</th><th>Parallel</th></tr><tr><td>Path for the current</td><td>only one</td><td>one branch per bulb</td></tr><tr><td>One bulb removed</td><td>all go out</td><td>the others stay on</td></tr><tr><td>More bulbs</td><td>all dimmer</td><td>each just as bright</td></tr><tr><td>Voltage</td><td>is shared</td><td>the same across each bulb</td></tr><tr><td>Current</td><td>the same everywhere</td><td>adds up in the main line</td></tr></table>\n\nAll controls are unlocked now – have a play!'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Bei einer alten Lichterkette geht **eine** Lampe kaputt – und die ganze Kette bleibt dunkel. Wie sind die Lampen geschaltet?',
               zh: '一串老式彩灯里**一个**灯泡坏了，整串灯都不亮了。这些灯泡是怎么连接的？',
               en: 'On an old string of fairy lights **one** bulb breaks – and the whole string stays dark. How are the bulbs connected?' },
          options: [
            { de: 'In Reihe', zh: '串联', en: 'In series' },
            { de: 'Parallel', zh: '并联', en: 'In parallel' }
          ],
          answer: 0,
          explain: { de: 'In der Reihenschaltung unterbricht eine kaputte Lampe den einzigen Weg des Stroms.',
                     zh: '串联电路里，一个坏灯泡就把电流唯一的通路断开了。',
                     en: 'In a series circuit a broken bulb interrupts the only path for the current.' }
        },
        {
          q: { de: 'Zwei gleiche Lampen sind parallel geschaltet. Durch jede fließen 0,5 A. Wie groß ist die Stromstärke in der Hauptleitung?',
               zh: '两个相同的灯泡并联，每个灯泡的电流是 0.5 A。干路电流是多少？',
               en: 'Two identical bulbs are connected in parallel. 0.5 A flows through each. What is the current in the main line?' },
          options: [
            { de: '0,25 A', zh: '0.25 A', en: '0.25 A' },
            { de: '0,5 A', zh: '0.5 A', en: '0.5 A' },
            { de: '1,0 A', zh: '1.0 A', en: '1.0 A' }
          ],
          answer: 2,
          explain: { de: 'In der Parallelschaltung addieren sich die Ströme: 0,5 A + 0,5 A = 1,0 A.',
                     zh: '并联时各支路电流相加：0.5 A + 0.5 A = 1.0 A。',
                     en: 'In parallel the currents add up: 0.5 A + 0.5 A = 1.0 A.' }
        },
        {
          q: { de: 'Warum sind die Steckdosen in einer Wohnung parallel geschaltet?',
               zh: '为什么家里的插座都是并联的？',
               en: 'Why are the sockets in a home connected in parallel?' },
          options: [
            { de: 'Damit jedes Gerät die volle Spannung bekommt und einzeln ein- und ausgeschaltet werden kann.',
              zh: '这样每个电器都能得到完整的电压，而且可以单独开关。',
              en: 'So every device gets the full voltage and can be switched on and off on its own.' },
            { de: 'Damit insgesamt weniger Strom fließt.', zh: '这样总电流会更小。', en: 'So that less current flows in total.' },
            { de: 'Weil man dafür weniger Kabel braucht.', zh: '因为这样用的电线更少。', en: 'Because it needs less cable.' }
          ],
          answer: 0,
          explain: { de: 'Jedes Gerät hat seinen eigenen Zweig an der vollen Netzspannung.',
                     zh: '每个电器都在自己的支路上，两端都是完整的电网电压。',
                     en: 'Each device has its own branch at the full mains voltage.' }
        }
      ]
    }
  ]
});
