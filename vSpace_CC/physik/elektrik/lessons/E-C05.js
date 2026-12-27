/* E-C05 · Elektromagnetische Induktion / 电磁感应 / Electromagnetic induction */
Lab.lesson({
  id: 'E-C05',
  requires: ['sims/induction.js', { src: 'sims/induction3d.js', module: true }],
  sim: () => Sims.induction3d({ mode: 'magnet', modes: ['magnet'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'magnet', modes: ['magnet'], N: 600, v: 'fast', pol: 1, reset: true, records: [], locked: ['mode', 'N', 'v', 'flip', 'move', 'record'] },
      text: {
        de: 'Beim Elektromagneten erzeugt ein Strom ein Magnetfeld. Michael Faraday fragte sich 1831: Geht es auch umgekehrt – kann ein Magnet einen Strom erzeugen?\n\nAuf dem Tisch liegt eine [[spule]] mit 600 Windungen, **ohne Batterie**. Ihre Enden sind mit einem empfindlichen Spannungsmesser verbunden, dessen Nullpunkt in der Mitte liegt (Ausschlag nach links oder rechts). Davor liegt ein Stabmagnet, der Nordpol zeigt zur Spule.',
        zh: '在电磁铁中，电流产生磁场。1831 年，迈克尔·法拉第想：反过来行不行——磁铁能不能产生电流？\n\n桌上放着一个 600 匝的[[spule]]，**没有电池**。线圈两端接在一个灵敏的电压表上，电压表的零点在中间（指针可以向左或向右偏）。线圈前面放着一根条形磁铁，N 极朝向线圈。',
        en: 'In an electromagnet a current produces a magnetic field. In 1831 Michael Faraday wondered: does it work the other way round – can a magnet produce a current?\n\nOn the bench lies a [[spule]] with 600 turns, **with no battery**. Its ends are connected to a sensitive voltmeter with the zero in the middle (it can swing left or right). In front of it lies a bar magnet, north pole towards the coil.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'N', 'v', 'flip', 'record'] },
      text: {
        de: 'Schiebe den Magneten in die Spule (Knopf oder im 3D-Bild ziehen), lass ihn **mindestens 1 Sekunde ruhig** darin liegen und ziehe ihn dann wieder heraus. Beobachte den Zeiger.',
        zh: '把磁铁插进线圈（按按钮或在 3D 画面中拖动），让它在线圈里**静止至少 1 秒**，然后再拔出来。观察指针。',
        en: 'Push the magnet into the coil (button or drag in the 3D view), leave it **still inside for at least 1 second**, then pull it out again. Watch the needle.'
      },
      goal: s => s.seen.some(k => k.startsWith('in|1|')) && s.seen.includes('rest') && s.seen.includes('out|1'),
      done: {
        de: 'Beim Hineinschieben schlägt der Zeiger aus, solange der Magnet sich bewegt. Liegt der Magnet still in der Spule, zeigt er **0**. Beim Herausziehen schlägt er in die **andere Richtung** aus. Eine Spannung entsteht nur, wenn sich das Magnetfeld in der Spule **ändert**. Das nennt man [[induktion]], die Spannung heißt [[induktionsspannung]].',
        zh: '插入磁铁时，只要磁铁在运动，指针就会偏转。磁铁静止在线圈里时，指针指 **0**。拔出时，指针向**相反方向**偏转。只有当线圈中的磁场**变化**时才会产生电压。这叫做[[induktion]]，产生的电压叫做[[induktionsspannung]]。',
        en: 'While the magnet is being pushed in, the needle swings. When the magnet lies still in the coil, it shows **0**. When it is pulled out, the needle swings the **other way**. A voltage appears only while the magnetic field in the coil is **changing**. This is called [[induktion]], and the voltage is the [[induktionsspannung]].'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'N', 'v', 'flip', 'move', 'record'] },
      text: {
        de: 'Was passiert, wenn man den Magneten doppelt so schnell hineinschiebt?',
        zh: '如果把磁铁以两倍的速度插进去，会怎样？',
        en: 'What happens if you push the magnet in twice as fast?'
      },
      options: [
        { de: 'Der Ausschlag wird etwa doppelt so groß, dauert aber nur halb so lange.', zh: '偏转大约变为两倍，但持续时间只有一半。', en: 'The reading is about twice as large but lasts only half as long.' },
        { de: 'Der Ausschlag bleibt gleich.', zh: '偏转不变。', en: 'The reading stays the same.' },
        { de: 'Der Ausschlag wird kleiner.', zh: '偏转变小。', en: 'The reading gets smaller.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], cols: ['N', 'v', 'dir', 'peak'], locked: ['mode', 'N', 'flip'] },
      text: {
        de: 'Schiebe den Magneten einmal **langsam** und einmal **schnell** hinein (dazwischen wieder herausziehen) und trage jedes Mal den größten Ausschlag ein.',
        zh: '分别**慢慢地**和**快速地**把磁铁插进去（中间再拔出来），每次记录最大偏转。',
        en: 'Push the magnet in once **slowly** and once **fast** (pull it out in between) and record the largest reading each time.'
      },
      goal: s => ['slow', 'fast'].every(v => s.records.some(r => r.dir === 'in' && r.v === v && r.N === 600 && r.pol === 1)),
      done: {
        de: 'Langsam: etwa **−3,2 mV**, schnell: etwa **−6,4 mV** – doppelte Geschwindigkeit, doppelte Spannung. Dafür dauert der Spannungsstoß beim schnellen Hineinschieben nur halb so lange. (Das Minuszeichen gibt nur die Richtung des Ausschlags an.)',
        zh: '慢：大约 **−3.2 mV**，快：大约 **−6.4 mV**——速度加倍，电压也加倍。但快速插入时，电压脉冲只持续一半的时间。（负号只表示偏转的方向。）',
        en: 'Slow: about **−3.2 mV**, fast: about **−6.4 mV** – twice the speed, twice the voltage. On the other hand, the voltage pulse lasts only half as long when you push fast. (The minus sign only shows the direction of the swing.)'
      }
    },
    {
      type: 'task',
      sim: { records: [], v: 'fast', cols: ['N', 'v', 'dir', 'peak'], locked: ['mode', 'v', 'flip'] },
      text: {
        de: 'Jetzt immer schnell: Wähle Spulen mit **300, 600 und 1200 Windungen**, schiebe den Magneten jeweils hinein und trage den größten Ausschlag ein.',
        zh: '现在都用快速插入：依次选用 **300、600 和 1200 匝**的线圈，每次把磁铁插进去并记录最大偏转。',
        en: 'Now always fast: choose coils with **300, 600 and 1200 turns**, push the magnet in each time and record the largest reading.'
      },
      goal: s => [300, 600, 1200].every(n => s.records.some(r => r.dir === 'in' && r.v === 'fast' && r.N === n)),
      done: {
        de: '300 Windungen: 3,2 mV · 600: 6,4 mV · 1200: 12,9 mV. Die [[induktionsspannung]] ist proportional zur [[windungszahl]]: Jede Windung liefert ihren Teil, die Teile addieren sich wie bei hintereinandergeschalteten Batterien.',
        zh: '300 匝：3.2 mV · 600 匝：6.4 mV · 1200 匝：12.9 mV。[[induktionsspannung]]与[[windungszahl]]成正比：每一匝线圈都提供一部分电压，就像串联的电池一样相加。',
        en: '300 turns: 3.2 mV · 600: 6.4 mV · 1200: 12.9 mV. The [[induktionsspannung]] is proportional to the [[windungszahl]]: each turn contributes its share, and the shares add up like batteries in series.'
      }
    },
    {
      type: 'task',
      sim: { N: 600, records: [], cols: ['pol', 'dir', 'peak'], locked: ['mode', 'v', 'N'] },
      text: {
        de: 'Schiebe den Magneten zuerst mit dem Nordpol voran hinein und trage den Ausschlag ein. Ziehe ihn ganz heraus, drehe ihn um (Südpol zur Spule), schiebe ihn wieder hinein, trage ein und vergleiche.',
        zh: '先让 N 极朝前把磁铁插进去，记录偏转。然后把磁铁完全拔出来，调头（S 极朝向线圈），再插进去，记录并比较。',
        en: 'First push the magnet in with the north pole leading and record the reading. Pull it fully out, turn it round (south pole towards the coil), push it in again, record and compare.'
      },
      goal: s => [1, -1].every(p => s.records.some(r => r.dir === 'in' && r.pol === p)),
      done: {
        de: 'Mit dem Südpol schlägt der Zeiger beim Hineinschieben nach der **anderen** Seite aus (+6,4 mV statt −6,4 mV bei gleicher Geschwindigkeit). Die Richtung der Induktionsspannung hängt davon ab, **wie** sich das Magnetfeld ändert: stärker oder schwächer werdend, Nord- oder Südpol.',
        zh: '用 S 极插入时，指针偏向**另一边**（速度相同时是 +6.4 mV，而不是 −6.4 mV）。感应电压的方向取决于磁场**怎样**变化：变强还是变弱，是 N 极还是 S 极。',
        en: 'With the south pole the needle swings to the **other** side when pushing in (+6.4 mV instead of −6.4 mV at the same speed). The direction of the induced voltage depends on **how** the magnetic field changes: getting stronger or weaker, north or south pole.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Ist der Stromkreis geschlossen, fließt ein Induktionsstrom. Er macht die Spule selbst zu einem Elektromagneten – und zwar immer so, dass er seiner Ursache **entgegenwirkt**: Schiebt man einen Nordpol hinein, entsteht an diesem Spulenende ebenfalls ein Nordpol, der den Magneten abstößt. Zieht man ihn heraus, entsteht ein Südpol, der ihn festhalten will. Das ist die [[lenzsche_regel]].\n\nDeshalb muss man beim Bewegen des Magneten Arbeit verrichten – die elektrische Energie kommt nicht aus dem Nichts.\n\nGenauer: Die Induktionsspannung ist U = −N · ΔΦ/Δt. Dabei ist Φ der [[magnetischer_fluss|magnetische Fluss]] durch eine Windung. Die Fläche unter der U-t-Kurve (N · ΔΦ) ist deshalb unabhängig von der Geschwindigkeit immer gleich.',
        zh: '如果电路是闭合的，就会有感应电流。它使线圈本身变成一个电磁铁——而且总是**阻碍**引起它的原因：插入 N 极时，线圈这一端也出现 N 极，排斥磁铁；拔出时，出现 S 极，想要吸住磁铁。这就是[[lenzsche_regel]]。\n\n所以移动磁铁时必须做功——电能不是凭空产生的。\n\n更准确地说：感应电压 U = −N · ΔΦ/Δt，其中 Φ 是穿过一匝线圈的[[magnetischer_fluss]]。因此，U-t 图线下的面积（N · ΔΦ）与速度无关，总是相同的。',
        en: 'If the circuit is closed, an induced current flows. It turns the coil itself into an electromagnet – always in such a way that it **opposes** its cause: if you push a north pole in, a north pole appears at that end of the coil and repels the magnet. If you pull it out, a south pole appears and tries to hold it back. This is [[lenzsche_regel]].\n\nThat is why moving the magnet takes work – the electrical energy does not come from nothing.\n\nMore precisely: the induced voltage is U = −N · ΔΦ/Δt, where Φ is the [[magnetischer_fluss]] through one turn. So the area under the U–t curve (N · ΔΦ) is always the same, whatever the speed.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[induktion]]: Ändert sich das Magnetfeld in einer Spule, entsteht eine [[induktionsspannung]].</li><li>Kein Bewegen – keine Spannung.</li><li>Die Spannung ist umso größer, je schneller sich das Feld ändert und je größer die [[windungszahl]] ist.</li><li>Umgekehrte Bewegung oder umgekehrter Pol → umgekehrte Richtung.</li><li>[[lenzsche_regel]]: Der Induktionsstrom wirkt seiner Ursache entgegen.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[induktion]]：线圈中的磁场发生变化时，就会产生[[induktionsspannung]]。</li><li>不动——就没有电压。</li><li>磁场变化越快、[[windungszahl]]越多，电压越大。</li><li>运动方向相反或磁极相反 → 电压方向相反。</li><li>[[lenzsche_regel]]：感应电流总是阻碍引起它的原因。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[induktion]]: when the magnetic field in a coil changes, an [[induktionsspannung]] appears.</li><li>No motion – no voltage.</li><li>The voltage is larger the faster the field changes and the larger the [[windungszahl]].</li><li>Opposite motion or opposite pole → opposite direction.</li><li>[[lenzsche_regel]]: the induced current opposes its cause.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Magnet liegt ruhig in einer Spule. Was zeigt der Spannungsmesser?', zh: '磁铁静止在线圈中。电压表的读数是多少？', en: 'A magnet lies still in a coil. What does the voltmeter show?' },
          options: [{ de: '0 V', zh: '0 V', en: '0 V' }, { de: 'Eine konstante Spannung', zh: '一个恒定的电压', en: 'A constant voltage' }, { de: 'Die größte Spannung', zh: '最大的电压', en: 'The largest voltage' }],
          answer: 0,
          explain: { de: 'Induziert wird nur, wenn sich das Magnetfeld in der Spule ändert. Ein ruhender Magnet erzeugt ein konstantes Feld – die Spannung ist null, egal wie stark der Magnet ist.', zh: '只有当线圈中的磁场发生变化时才会产生感应电压。静止的磁铁产生的磁场不变——无论磁铁多强，电压都是零。', en: 'A voltage is only induced when the magnetic field in the coil changes. A magnet at rest produces a constant field – the voltage is zero, however strong the magnet.' }
        },
        {
          q: { de: 'Wie kann man die Induktionsspannung vergrößern?', zh: '怎样增大感应电压？', en: 'How can you increase the induced voltage?' },
          options: [{ de: 'Magnet schneller bewegen und mehr Windungen verwenden', zh: '磁铁移动得更快，并使用更多匝数', en: 'Move the magnet faster and use more turns' }, { de: 'Magnet langsamer bewegen', zh: '磁铁移动得更慢', en: 'Move the magnet more slowly' }, { de: 'Eine Spule mit weniger Windungen nehmen', zh: '用匝数更少的线圈', en: 'Use a coil with fewer turns' }],
          answer: 0,
          explain: { de: 'Je schneller sich das Magnetfeld ändert, desto größer die Spannung – also den Magneten schneller bewegen. Jede Windung liefert ihren Anteil, darum steigt die Spannung auch mit der Windungszahl.', zh: '磁场变化得越快，电压越大——所以要更快地移动磁铁。每一匝都贡献一部分电压，所以匝数越多电压也越大。', en: 'The faster the magnetic field changes, the larger the voltage – so move the magnet faster. Every turn contributes its share, so the voltage also rises with the number of turns.' }
        },
        {
          q: { de: 'Ein Nordpol wird auf eine geschlossene Spule zubewegt. Welcher Pol entsteht am nahen Spulenende?', zh: '把 N 极移向一个闭合线圈。线圈靠近的一端出现什么磁极？', en: 'A north pole moves towards a closed coil. Which pole appears at the near end of the coil?' },
          options: [{ de: 'Ein Nordpol – er bremst den Magneten.', zh: 'N 极——它阻碍磁铁靠近。', en: 'A north pole – it slows the magnet down.' }, { de: 'Ein Südpol – er zieht den Magneten an.', zh: 'S 极——它吸引磁铁。', en: 'A south pole – it attracts the magnet.' }, { de: 'Gar keiner', zh: '没有磁极', en: 'None at all' }],
          answer: 0,
          explain: { de: 'Lenzsche Regel: Der Induktionsstrom ist so gerichtet, dass er seiner Ursache entgegenwirkt. Am nahen Ende entsteht ein Nordpol, der den heranrückenden Nordpol abstößt und bremst. Würde er ihn anziehen, bekäme man Energie aus dem Nichts.', zh: '楞次定律：感应电流的方向总是要阻碍引起它的原因。靠近磁铁的一端形成北极，排斥并阻碍正在靠近的北极。如果它吸引磁铁，就会凭空得到能量。', en: 'Lenz\'s law: the induced current flows so as to oppose its cause. At the near end a north pole forms, which repels and brakes the approaching north pole. If it attracted it, energy would come from nothing.' }
        }
      ]
    }
  ]
});
