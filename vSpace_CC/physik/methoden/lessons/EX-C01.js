/* EX-C01 · Wie sicher ist mein Ergebnis? Mit Unsicherheiten rechnen / 我的结果有多可靠？带着不确定度计算 / How certain is my result? Calculating with uncertainties */
Lab.lesson({
  id: 'EX-C01',
  requires: [{ src: 'sims/quader3d.js', module: true }],
  sim: () => Sims.quader3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'dichte', a: false, b: false, c: false, m: false, hide: true, reset: true, locked: ['a', 'b', 'c', 'm'] },
      text: {
        de: 'Auf dem Tisch liegt eine kleine Metallplatte: 80 mm lang, 40 mm breit, 5 mm dick und 43,2 g schwer. Du willst ihre [[dichte]] bestimmen: Masse geteilt durch Volumen.\n\nMit dem **Lineal** kannst du dich um bis zu 1 mm vertun, mit der einfachen Waage um bis zu 1 g. Wie sicher ist dann die Dichte?',
        zh: '桌上有一小块金属板：长 80 mm，宽 40 mm，厚 5 mm，重 43.2 g。你想求它的[[dichte]]：质量除以体积。\n\n用**直尺**量，误差最多 1 mm；用普通的秤，误差最多 1 g。那么算出的密度有多可靠？',
        en: 'On the table lies a small metal plate: 80 mm long, 40 mm wide, 5 mm thick and with a mass of 43.2 g. You want to find its [[dichte]]: mass divided by volume.\n\nWith the **ruler** you can be wrong by up to 1 mm, with the simple scale by up to 1 g. How certain is the density then?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dichte', a: false, b: false, c: false, m: false, hide: true, locked: ['a', 'b', 'c', 'm'] },
      text: {
        de: 'Jede Länge ist um bis zu 1 mm unsicher. Bei welcher Seite schadet das der Dichte am meisten?',
        zh: '每条边的误差都最多 1 mm。哪条边的误差对密度影响最大？',
        en: 'Every length is uncertain by up to 1 mm. For which side does this harm the density most?'
      },
      options: [
        { de: 'bei der Länge, denn sie ist am größten', zh: '长，因为它最大', en: 'the length, because it is the largest' },
        { de: 'bei der Dicke, denn sie ist am kleinsten', zh: '厚，因为它最小', en: 'the thickness, because it is the smallest' },
        { de: 'bei allen gleich, denn es ist überall 1 mm', zh: '都一样，因为都是 1 mm', en: 'all the same, because it is 1 mm everywhere' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { teil: 'dichte', a: false, b: false, c: false, m: false, locked: ['a', 'b', 'c', 'm'] },
      text: {
        de: '1 mm von 80 mm sind nur 1,3 %. 1 mm von 5 mm sind **20 %**! Die rote Hülle zeigt, wie groß die Platte höchstens sein könnte.\n\nAuf den Anteil kommt es an, die **relative Unsicherheit**. Beim Malnehmen und Teilen zählt man diese Prozente zusammen: 1,3 + 2,5 + 20 + 2,3, das sind rund 26 %. Damit liegt die Dichte irgendwo zwischen 2,0 und 3,4 g/cm³.',
        zh: '80 mm 中的 1 mm 只占 1.3 %，5 mm 中的 1 mm 却占 **20 %**！红色外壳表示这块板最大可能有多大。\n\n关键在于所占的比例，也就是**相对不确定度**。做乘除法时，把这些百分数加起来：1.3 + 2.5 + 20 + 2.3，约 26 %。所以密度在 2.0 到 3.4 g/cm³ 之间的某处。',
        en: '1 mm out of 80 mm is only 1.3 %. 1 mm out of 5 mm is **20 %**! The red shell shows how large the plate could be at most.\n\nWhat counts is the share, the **relative uncertainty**. When multiplying and dividing, these percentages are added: 1.3 + 2.5 + 20 + 2.3, that is about 26 %. So the density lies somewhere between 2.0 and 3.4 g/cm³.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'dichte', a: false, b: false, c: false, m: false, reset: true },
      text: {
        de: 'Der **Messschieber** misst auf 0,1 mm genau. Du darfst zuerst nur **eine** Seite damit messen. Wähle die, die am meisten bringt.',
        zh: '**游标卡尺**能精确到 0.1 mm。先只准用它量**一条**边。选出效果最大的那条。',
        en: 'The **caliper** measures to 0.1 mm. At first you may measure only **one** side with it. Choose the one that brings the most.'
      },
      goal: s => s.seen.includes('d:0010'),
      done: {
        de: 'Eine einzige bessere Messung drückt die Unsicherheit von 26 % auf 8 %. Die Länge genauer zu messen hätte fast nichts gebracht. Regel: **Verbessere immer zuerst die schlechteste Messung.**',
        zh: '只改进一个测量，不确定度就从 26 % 降到 8 %。把长度量得更准几乎没用。规则：**总是先改进最差的那个测量。**',
        en: 'A single better measurement brings the uncertainty from 26 % down to 8 %. Measuring the length more exactly would have brought almost nothing. Rule: **always improve the worst measurement first.**'
      }
    },
    {
      type: 'task',
      sim: { teil: 'dichte', a: false, b: false, c: true, m: false, reset: true },
      text: {
        de: 'Ist die Platte aus Aluminium (2,7 g/cm³) oder aus Glas (2,5 g/cm³)? Dafür brauchst du weniger als **5 %** Unsicherheit. Schaffe es, ohne alle vier Messungen zu verbessern.',
        zh: '这块板是铝（2.7 g/cm³）还是玻璃（2.5 g/cm³）？要分清，不确定度必须小于 **5 %**。请在不改进全部四个测量的情况下做到。',
        en: 'Is the plate made of aluminium (2.7 g/cm³) or of glass (2.5 g/cm³)? For that you need less than **5 %** uncertainty. Manage it without improving all four measurements.'
      },
      goal: s => ['d:1110', 'd:1011', 'd:0111'].some(x => s.seen.includes(x)),
      done: {
        de: 'Am besten ist es, Dicke, Breite und Masse zu verbessern: 3,7 %, also 2,7 ± 0,1 g/cm³. Glas mit 2,5 g/cm³ scheidet damit aus. Die Länge darf ruhig mit dem Lineal gemessen bleiben.',
        zh: '最好是改进厚、宽和质量：3.7 %，即 2.7 ± 0.1 g/cm³。这样就排除了 2.5 g/cm³ 的玻璃。长度用直尺量就够了。',
        en: 'It is best to improve thickness, width and mass: 3.7 %, so 2.7 ± 0.1 g/cm³. Glass with 2.5 g/cm³ is thus ruled out. The length may well stay measured with the ruler.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'differenz', tier: 'hamster', hide: true, reset: true, locked: ['tier'] },
      text: {
        de: 'Jemand wiegt sich mit und ohne Tier auf dem Arm. Die Personenwaage ist auf 0,1 kg genau. Der Hamster wiegt 0,1 kg. Kann man ihn so wiegen?',
        zh: '一个人抱着动物称一次，不抱再称一次。体重秤精确到 0.1 kg。仓鼠重 0.1 kg。能这样称它吗？',
        en: 'Someone weighs themselves with and without an animal in their arms. The bathroom scale is accurate to 0.1 kg. The hamster has a mass of 0.1 kg. Can it be weighed like this?'
      },
      options: [
        { de: 'Ja, auf 0,1 kg genau.', zh: '能，精确到 0.1 kg。', en: 'Yes, to within 0.1 kg.' },
        { de: 'Ja, bei der Differenz heben sich die Fehler sicher auf.', zh: '能，相减时误差一定会抵消。', en: 'Yes, in the difference the errors are sure to cancel.' },
        { de: 'Nein, die Unsicherheit ist größer als der Hamster.', zh: '不能，不确定度比仓鼠本身还大。', en: 'No, the uncertainty is larger than the hamster.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'differenz', tier: 'hund', reset: true },
      text: { de: 'Vergleiche **Hund**, **Katze** und **Hamster**.', zh: '比较**狗**、**猫**和**仓鼠**。', en: 'Compare **dog**, **cat** and **hamster**.' },
      goal: s => ['t:hund', 't:katze', 't:hamster'].every(x => s.seen.includes(x)),
      done: {
        de: 'Bei Summe und Differenz zählt man die Unsicherheiten selbst zusammen: 0,1 + 0,1 = 0,2 kg. Beim Hund (12 kg) sind das knapp 2 %, bei der Katze 5 %, beim Hamster 200 %. Zwei große, fast gleiche Werte abzuziehen ist immer gefährlich.',
        zh: '做加减法时，把不确定度本身相加：0.1 + 0.1 = 0.2 kg。对狗（12 kg）来说不到 2 %，对猫是 5 %，对仓鼠是 200 %。用两个很大又几乎相等的数相减，总是很危险。',
        en: 'For sums and differences the uncertainties themselves are added: 0.1 + 0.1 = 0.2 kg. For the dog (12 kg) this is just under 2 %, for the cat 5 %, for the hamster 200 %. Subtracting two large, almost equal values is always dangerous.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'dichte', a: false, b: true, c: true, m: true, locked: ['a', 'b', 'c', 'm'] },
      text: {
        de: 'Der Taschenrechner zeigt vielleicht 2,7183746 g/cm³. Fast alle diese Ziffern sind wertlos.\n\nBei einer Unsicherheit von 0,1 schreibt man **2,7 ± 0,1 g/cm³**. Das Ergebnis hört dort auf, wo die Unsicherheit beginnt.\n\nZusammenzählen gibt den **ungünstigsten** Fall. Oft gleichen sich Abweichungen teilweise aus. Dafür gibt es in der Oberstufe eine feinere Rechnung.',
        zh: '计算器也许显示 2.7183746 g/cm³，这些数字几乎都没有意义。\n\n不确定度是 0.1，就写成 **2.7 ± 0.1 g/cm³**。结果写到不确定度开始的那一位为止。\n\n直接相加得到的是**最坏**的情况。误差往往会抵消一部分，高年级会学到更精细的算法。',
        en: 'The calculator may show 2.7183746 g/cm³. Almost all these digits are worthless.\n\nWith an uncertainty of 0.1 one writes **2.7 ± 0.1 g/cm³**. The result stops where the uncertainty begins.\n\nAdding up gives the **worst** case. Deviations often cancel out in part. For this there is a finer calculation in the upper years.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Strecke ist 200 cm ± 1 cm lang, eine Zeit 2,0 s ± 0,1 s. Welche Messung verbesserst du zuerst, um die Geschwindigkeit genauer zu kennen?',
            zh: '一段路程是 200 cm ± 1 cm，时间是 2.0 s ± 0.1 s。想让速度更准，先改进哪个测量？',
            en: 'A distance is 200 cm ± 1 cm, a time 2.0 s ± 0.1 s. Which measurement do you improve first to know the speed more exactly?'
          },
          options: [
            { de: 'die Strecke', zh: '路程', en: 'the distance' },
            { de: 'die Zeit', zh: '时间', en: 'the time' },
            { de: 'beide sind gleich gut', zh: '两个一样好', en: 'both are equally good' }
          ],
          answer: 1,
          explain: { de: 'Die Strecke ist auf 0,5 % genau, die Zeit nur auf 5 %.', zh: '路程的不确定度是 0.5 %，时间是 5 %。', en: 'The distance is accurate to 0.5 %, the time only to 5 %.' }
        },
        {
          q: {
            de: 'Länge und Breite eines Rechtecks sind auf je 2 % genau. Wie unsicher ist die Fläche höchstens?',
            zh: '长方形的长和宽各有 2 % 的不确定度。面积的不确定度最多约多少？',
            en: 'Length and width of a rectangle are accurate to 2 % each. How uncertain is the area at most?'
          },
          options: [{ de: 'etwa 2 %', zh: '约 2 %', en: 'about 2 %' }, { de: 'etwa 4 %', zh: '约 4 %', en: 'about 4 %' }, { de: 'etwa 20 %', zh: '约 20 %', en: 'about 20 %' }],
          answer: 1,
          explain: { de: 'Beim Malnehmen zählt man die Prozente zusammen.', zh: '做乘法时把百分数相加。', en: 'When multiplying, the percentages are added.' }
        },
        {
          q: { de: 'Welche Angabe passt zusammen?', zh: '哪种写法是合理的？', en: 'Which statement fits together?' },
          options: [
            { de: '9,8143 ± 0,2 m/s²', zh: '9.8143 ± 0.2 m/s²', en: '9.8143 ± 0.2 m/s²' },
            { de: '9,8 ± 0,2 m/s²', zh: '9.8 ± 0.2 m/s²', en: '9.8 ± 0.2 m/s²' },
            { de: '10 ± 0,2314 m/s²', zh: '10 ± 0.2314 m/s²', en: '10 ± 0.2314 m/s²' }
          ],
          answer: 1,
          explain: { de: 'Ergebnis und Unsicherheit enden an derselben Stelle.', zh: '结果和不确定度写到同一位。', en: 'Result and uncertainty end at the same place.' }
        }
      ]
    }
  ]
});
