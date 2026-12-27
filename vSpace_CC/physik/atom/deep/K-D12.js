/* K-D12 · Wissen: Der Teilchendetektor */
Lab.deep({
  id: 'K-D12',
  lead: {
    de: 'Teilchen kann man nicht sehen, nur ihre Spuren. Ein großer Detektor besteht deshalb aus Schichten wie eine Zwiebel. Jede Teilchensorte hinterlässt darin ein eigenes Muster, an dem man sie erkennt.',
    zh: '粒子是看不见的，只能看到它们留下的痕迹。所以大型探测器像洋葱一样分成许多层。每种粒子在里面留下自己的图样，人们就靠它来识别粒子。',
    en: 'You cannot see particles, only their traces. That is why a large detector consists of layers like an onion. Each kind of particle leaves its own pattern in it, by which it is recognised.'
  },
  seen: {
    de: 'Du hast sechs Teilchen von der Mitte nach außen fliegen lassen:\n\n<table><tr><th>Teilchen</th><th>Spur</th><th>EM-Kalorimeter</th><th>Hadron&shy;kalorimeter</th><th>Myon&shy;kammern</th></tr><tr><td>Elektron</td><td>ja</td><td>ja</td><td>–</td><td>–</td></tr><tr><td>Photon</td><td>–</td><td>ja</td><td>–</td><td>–</td></tr><tr><td>Proton</td><td>ja</td><td>wenig</td><td>ja</td><td>–</td></tr><tr><td>Neutron</td><td>–</td><td>–</td><td>ja</td><td>–</td></tr><tr><td>Myon</td><td>ja</td><td>wenig</td><td>wenig</td><td>ja</td></tr><tr><td>Neutrino</td><td>–</td><td>–</td><td>–</td><td>–</td></tr></table>\n\nJede Zeile sieht anders aus. Im Magnetfeld bogen Protonen zur einen und Elektronen zur anderen Seite ab. Je größer der Impuls war, desto gerader wurde die Bahn.',
    zh: '你让六种粒子从中心向外飞：\n\n<table><tr><th>粒子</th><th>径迹</th><th>电磁量能器</th><th>强子量能器</th><th>μ 子室</th></tr><tr><td>电子</td><td>有</td><td>有</td><td>–</td><td>–</td></tr><tr><td>光子</td><td>–</td><td>有</td><td>–</td><td>–</td></tr><tr><td>质子</td><td>有</td><td>很少</td><td>有</td><td>–</td></tr><tr><td>中子</td><td>–</td><td>–</td><td>有</td><td>–</td></tr><tr><td>μ 子</td><td>有</td><td>很少</td><td>很少</td><td>有</td></tr><tr><td>中微子</td><td>–</td><td>–</td><td>–</td><td>–</td></tr></table>\n\n每一行都不同。在磁场中，质子向一边弯，电子向另一边弯。动量越大，轨迹越直。',
    en: 'You let six particles fly from the centre outwards:\n\n<table><tr><th>particle</th><th>track</th><th>EM calorimeter</th><th>hadron calorimeter</th><th>muon chambers</th></tr><tr><td>electron</td><td>yes</td><td>yes</td><td>–</td><td>–</td></tr><tr><td>photon</td><td>–</td><td>yes</td><td>–</td><td>–</td></tr><tr><td>proton</td><td>yes</td><td>little</td><td>yes</td><td>–</td></tr><tr><td>neutron</td><td>–</td><td>–</td><td>yes</td><td>–</td></tr><tr><td>muon</td><td>yes</td><td>little</td><td>little</td><td>yes</td></tr><tr><td>neutrino</td><td>–</td><td>–</td><td>–</td><td>–</td></tr></table>\n\nEvery row looks different. In the magnetic field protons turned to one side and electrons to the other. The larger the momentum, the straighter the path became.'
  },
  why: {
    de: '**Wie macht ein Teilchen eine Spur?** Ein geladenes Teilchen reißt auf seinem Weg Elektronen aus Atomen. In dünnen Siliziumplättchen entsteht dabei ein kleiner Stromstoß. Viele Plättchen hintereinander liefern Punkte, und ein Computer verbindet sie zu einer Bahn. Ungeladene Teilchen lösen dort meist nichts aus.\n\n**Warum steht der Spurdetektor innen?** Er soll die Teilchen möglichst wenig stören. Darum ist er dünn und leicht. Die Kalorimeter machen das Gegenteil: Sie halten die Teilchen auf. Stünden sie innen, käme außen nichts mehr an. Erst leise zuschauen, dann stoppen, lautet die Reihenfolge.\n\n**Was ist ein Schauer?** Trifft ein energiereiches Elektron auf dichtes Material, sendet es beim Abbremsen Photonen aus. Diese verwandeln sich in Elektron-Positron-Paare, die wieder Photonen aussenden. Aus einem Teilchen werden so Tausende, wie bei einer Lawine. Irgendwann ist die Energie aufgebraucht. Je größer die Lawine, desto mehr Energie hatte das erste Teilchen.\n\n**Warum kommt das Proton weiter als das Elektron?** Es ist 1836-mal so schwer und wird von den Atomen kaum abgebremst. Gestoppt wird es erst, wenn es einen Atomkern richtig trifft. Kerne sind winzig, deshalb braucht man dafür viel dichtes Material, etwa einen Meter Messing oder Eisen.\n\n**Warum kommt das Myon durch?** Es ist etwa 207-mal so schwer wie ein Elektron und wird deshalb kaum abgebremst. Von der starken Kraft spürt es nichts, also stößt es auch nicht heftig mit Kernen zusammen. Es fliegt durch alle Schichten und verliert nur wenig Energie. Ein bisschen verhält es sich wie ein schwerer LKW im hohen Gras.\n\n**Wie misst man etwas, das keine Spur macht?** Vor dem Stoß bewegen sich die Protonen genau aufeinander zu, quer dazu ist der Impuls null. Das muss auch danach so sein. Addiert man alle gemessenen Impulse und es fehlt ein Stück, ist etwas Unsichtbares entkommen. Es ist wie beim Billard, wenn nach dem Stoß eine Kugel fehlt: Aus den anderen erschließt man, wohin sie gerollt ist.\n\n**Wozu mehrere Schichten für dasselbe Teilchen?** Ein einzelnes Signal ist mehrdeutig. Energie im EM-Kalorimeter kann von einem Elektron oder von einem Photon stammen. Erst zusammen mit der Spur ist die Sache klar. Es ist wie bei Tieren im Schnee: Ein Abdruck allein sagt wenig. Abdruck, Schrittweite und angeknabberte Zweige verraten den Hasen.\n\n**Was geschieht mit den Daten?** Im LHC treffen sich die Protonenpakete bis zu 40 Millionen Mal in der Sekunde. So viel kann niemand speichern. Schnelle Elektronik entscheidet deshalb in millionstel Sekunden, ob ein Ereignis interessant aussieht. Fast alles wird verworfen. Etwa tausend Ereignisse pro Sekunde bleiben übrig und werden später genau ausgewertet.',
    zh: '**粒子怎样留下径迹？** 带电粒子在路上会把电子从原子中打出来。在薄硅片中，这会产生一个小小的电脉冲。许多硅片前后排列，给出一个个点，计算机把它们连成轨迹。不带电的粒子在那里通常不引起任何信号。\n\n**为什么径迹探测器在里面？** 它应当尽量少干扰粒子，所以又薄又轻。量能器正相反：它要把粒子拦住。如果把它放在里面，外面就什么也收不到了。顺序是先静静地看，再拦下来。\n\n**什么是簇射？** 高能电子进入致密材料，减速时放出光子。光子变成正负电子对，它们又放出光子。一个粒子就这样变成几千个，像雪崩一样，直到能量用完。雪崩越大，最初的粒子能量就越高。\n\n**为什么质子比电子走得远？** 它的质量是电子的 1836 倍，原子几乎不能使它减速。只有真正撞上原子核，它才会停下。原子核极小，所以需要很多致密材料，大约一米厚的黄铜或铁。\n\n**为什么 μ 子能穿过去？** 它的质量约是电子的 207 倍，所以几乎不被减速。它不受强力作用，因此也不会与原子核猛烈碰撞。它飞过所有各层，只损失很少的能量，有点像一辆重卡车开过高高的草丛。\n\n**不留径迹的东西怎么测？** 碰撞前，两个质子正对着飞来，垂直于这个方向的动量是零。碰撞后也必须是零。把所有测到的动量加起来，如果缺了一块，就说明有看不见的东西跑掉了。就像打台球，撞击后少了一个球：从其他球可以推断它滚向了哪里。\n\n**为什么同一个粒子要用好几层来测？** 单个信号有多种可能。电磁量能器中的能量可能来自电子，也可能来自光子。加上径迹，才能确定。就像雪地里的动物：只看一个脚印说明不了什么，脚印、步距和被啃过的树枝合起来，才知道是野兔。\n\n**数据怎么处理？** 在 LHC 中，质子束团每秒最多相遇 4000 万次，没有办法全部保存。所以高速电子线路要在百万分之几秒内判断一次事件是否值得注意。几乎全部都被舍弃，每秒大约留下一千个事件，以后再仔细分析。',
    en: '**How does a particle make a track?** A charged particle tears electrons out of atoms on its way. In thin silicon plates this produces a small pulse of current. Many plates one behind the other supply points, and a computer joins them into a path. Uncharged particles usually trigger nothing there.\n\n**Why is the tracker on the inside?** It should disturb the particles as little as possible. So it is thin and light. The calorimeters do the opposite: they stop the particles. If they were inside, nothing would arrive further out. First watch quietly, then stop, is the order.\n\n**What is a shower?** When a high-energy electron hits dense material, it sends out photons as it slows down. These turn into electron–positron pairs, which send out photons again. In this way one particle becomes thousands, as in an avalanche. At some point the energy is used up. The larger the avalanche, the more energy the first particle had.\n\n**Why does the proton get further than the electron?** It is 1836 times as heavy and is hardly slowed down by the atoms. It is stopped only when it really hits an atomic nucleus. Nuclei are tiny, so you need a lot of dense material for this, about one metre of brass or iron.\n\n**Why does the muon get through?** It is about 207 times as heavy as an electron and is therefore hardly slowed down. It does not feel the strong force, so it does not collide violently with nuclei either. It flies through all the layers and loses only little energy. It behaves a bit like a heavy lorry in tall grass.\n\n**How do you measure something that leaves no trace?** Before the collision the protons move exactly towards each other, and across this direction the momentum is zero. It must be the same afterwards. If you add up all the measured momenta and a piece is missing, something invisible has escaped. It is like billiards when a ball is missing after the shot: from the others you work out where it has rolled.\n\n**Why several layers for the same particle?** A single signal is ambiguous. Energy in the EM calorimeter can come from an electron or from a photon. Only together with the track is the matter clear. It is like animals in the snow: one print alone says little. Print, length of stride and nibbled twigs reveal the hare.\n\n**What happens to the data?** In the LHC the bunches of protons meet up to 40 million times per second. Nobody can store that much. So fast electronics decides within millionths of a second whether an event looks interesting. Almost everything is thrown away. About a thousand events per second remain and are analysed carefully later.'
  },
  formula: {
    intro: {
      de: 'Radius der Bahn im Magnetfeld, für ein Teilchen mit einer Elementarladung:',
      zh: '带一个元电荷的粒子在磁场中的轨道半径：',
      en: 'Radius of the path in the magnetic field for a particle with one elementary charge:'
    },
    eq: 'r = p / (e · B)   ⇒   r in m ≈ p in GeV/c / (0,3 · B in T)',
    read: {
      de: 'Radius gleich Impuls durch Ladung mal Magnetfeld. Mit GeV/c und Tesla teilt man einfach durch 0,3 mal B.',
      zh: '半径等于动量除以电荷与磁场的乘积。用 GeV/c 和特斯拉时，只要除以 0.3 乘 B。',
      en: 'Radius equals momentum divided by charge times magnetic field. With GeV/c and tesla you simply divide by 0.3 times B.'
    },
    symbols: [
      ['r', { de: 'Radius der Kreisbahn', zh: '圆轨道的半径', en: 'radius of the circular path' }],
      ['p', { de: 'Impuls quer zum Magnetfeld', zh: '垂直于磁场的动量', en: 'momentum across the magnetic field' }],
      ['B', { de: 'Stärke des Magnetfelds', zh: '磁场的大小', en: 'strength of the magnetic field' }]
    ],
    example: {
      de: 'Eine Spur hat im Feld B = 2 T den Radius 25 m und endet im EM-Kalorimeter. Das Teilchen biegt zur selben Seite ab wie Elektronen.\n\n1. p = 0,3 · B · r = 0,3 · 2 · 25 = 15. Der Impuls ist also 15 GeV/c.\n\n2. Spur und Signal im EM-Kalorimeter: Es ist ein Elektron oder ein Positron.\n\n3. Die Richtung der Krümmung zeigt negative Ladung. Es war ein **Elektron mit 15 GeV/c**.',
      zh: '在 B = 2 T 的磁场中，一条径迹的半径是 25 m，终止在电磁量能器中。粒子弯向与电子相同的一边。\n\n1. p = 0.3 · B · r = 0.3 · 2 · 25 = 15，所以动量是 15 GeV/c。\n\n2. 有径迹，在电磁量能器中有信号：是电子或正电子。\n\n3. 弯曲的方向表明带负电。它是一个**动量为 15 GeV/c 的电子**。',
      en: 'In a field B = 2 T a track has the radius 25 m and ends in the EM calorimeter. The particle turns to the same side as electrons.\n\n1. p = 0.3 · B · r = 0.3 · 2 · 25 = 15. So the momentum is 15 GeV/c.\n\n2. A track and a signal in the EM calorimeter: it is an electron or a positron.\n\n3. The direction of the curve shows negative charge. It was an **electron with 15 GeV/c**.'
    },
    deeper: {
      de: 'Bei großem Impuls wird die Messung schwierig. Man sieht nur ein kurzes Stück des Kreises. Für einen Spurdetektor mit der Länge L weicht die Mitte der Bahn um s ≈ L² / (8·r) von einer Geraden ab. Mit L = 1,2 m und r = 16,7 m sind das 1,2² / (8 · 16,7) ≈ 0,011 m, also gut 1 cm. Bei 1000 GeV/c wären es nur noch etwa 0,2 mm. Darum müssen die Messpunkte auf wenige hundertstel Millimeter genau sein, und darum baut man so starke Magnete.\n\nBeim Kalorimeter ist es umgekehrt: Größere Schauer lassen sich im Verhältnis genauer messen. Beide Methoden ergänzen sich.',
      zh: '动量很大时，测量就困难了，因为只能看到圆的一小段。径迹探测器长度为 L 时，轨迹中点偏离直线 s ≈ L² / (8·r)。L = 1.2 m、r = 16.7 m 时，1.2² / (8 · 16.7) ≈ 0.011 m，即 1 cm 多一点。1000 GeV/c 时只剩约 0.2 mm。所以测量点必须精确到百分之几毫米，也因此要造这么强的磁铁。\n\n量能器则相反：簇射越大，相对来说测得越准。两种方法互相补充。',
      en: 'With large momentum the measurement becomes difficult. You see only a short piece of the circle. For a tracker of length L the middle of the path deviates from a straight line by s ≈ L² / (8·r). With L = 1.2 m and r = 16.7 m this is 1.2² / (8 · 16.7) ≈ 0.011 m, a good 1 cm. At 1000 GeV/c it would be only about 0.2 mm. So the measured points must be accurate to a few hundredths of a millimetre, and that is why such strong magnets are built.\n\nWith the calorimeter it is the other way round: larger showers can be measured relatively more accurately. The two methods complement each other.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Detektor macht Fotos von den Teilchen.“', zh: '“探测器给粒子拍照片。”', en: '"The detector takes photos of the particles."' },
      fix: {
        de: 'Er misst elektrische Signale an vielen Stellen. Das Bild der Bahnen berechnet erst ein Computer.',
        zh: '它在许多位置测量电信号，轨迹的图像是计算机算出来的。',
        en: 'It measures electrical signals at many places. The picture of the paths is calculated by a computer.'
      }
    },
    {
      claim: { de: '„Kein Signal bedeutet: Da war nichts.“', zh: '“没有信号就说明什么也没有。”', en: '"No signal means there was nothing."' },
      fix: {
        de: 'Neutrinos hinterlassen fast nie ein Signal. Man erschließt sie aus dem fehlenden Impuls.',
        zh: '中微子几乎从不留下信号。人们从缺少的动量推断它们的存在。',
        en: 'Neutrinos almost never leave a signal. They are inferred from the missing momentum.'
      }
    },
    {
      claim: { de: '„Schnellere Teilchen werden stärker abgelenkt.“', zh: '“越快的粒子偏转越厉害。”', en: '"Faster particles are deflected more."' },
      fix: {
        de: 'Die Kraft ist zwar größer, der Impuls aber auch. Der Radius wächst mit dem Impuls, die Bahn wird also gerader.',
        zh: '力确实更大，但动量也更大。半径随动量增大，所以轨迹更直。',
        en: 'The force is larger, but so is the momentum. The radius grows with the momentum, so the path becomes straighter.'
      }
    }
  ],
  life: {
    de: 'Der Detektor im Labor ist dem CMS-Detektor am CERN nachempfunden. Das Original ist 15 m hoch, 21 m lang und wiegt 14 000 Tonnen. Seine Magnetspule erzeugt fast 4 Tesla.\n\nDieselbe Technik steckt in Krankenhäusern. Bei der PET misst ein Ring aus Kristallen Photonen, die aus dem Körper kommen, ganz ähnlich wie ein EM-Kalorimeter. Siliziumplättchen aus Spurdetektoren findet man in Röntgengeräten.\n\nMyonen kommen auch von oben. Durch deine Hand fliegt etwa jede Sekunde eines, das hoch in der Luft entstanden ist. Mit solchen Myonen haben Forscher die Cheopspyramide durchleuchtet und 2017 einen unbekannten Hohlraum gemeldet.\n\nNeutrinos fängt man mit riesigen Anlagen. IceCube am Südpol beobachtet einen Kubikkilometer Eis. Von den Billionen Neutrinos, die jede Sekunde durch dich hindurchfliegen, bemerkst du keines.',
    zh: '实验室里的探测器是仿照 CERN 的 CMS 探测器做的。原物高 15 m，长 21 m，重 14 000 吨，磁体线圈产生近 4 特斯拉的磁场。\n\n同样的技术也用在医院里。做 PET 时，一圈晶体测量从身体里发出的光子，很像电磁量能器。径迹探测器所用的硅片，也用在 X 光设备中。\n\nμ 子也从天上来。大约每秒有一个在高空产生的 μ 子穿过你的手。研究人员曾用这种 μ 子透视胡夫金字塔，并在 2017 年报告发现了一个未知的空洞。\n\n捕捉中微子要用巨大的装置。南极的 IceCube 监测着一立方千米的冰。每秒有上万亿个中微子穿过你的身体，你却一个也觉察不到。',
    en: 'The detector in the lab is modelled on the CMS detector at CERN. The original is 15 m high, 21 m long and weighs 14,000 tonnes. Its magnet coil produces almost 4 tesla.\n\nThe same technology is found in hospitals. In PET a ring of crystals measures photons that come out of the body, much like an EM calorimeter. Silicon plates from trackers are used in X-ray machines.\n\nMuons also come from above. About one per second that was created high up in the air flies through your hand. With such muons researchers have looked through the Pyramid of Cheops, and in 2017 they reported an unknown cavity.\n\nNeutrinos are caught with huge installations. IceCube at the South Pole watches a cubic kilometre of ice. Of the trillions of neutrinos that fly through you every second you notice none.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Teilchen hat eine gekrümmte Spur, wenig Signal in beiden Kalorimetern und Treffer in den Myonkammern. Welches Teilchen ist es am ehesten?',
        zh: '一个粒子有弯曲的径迹，在两层量能器中信号都很小，在 μ 子室中有信号。最可能是什么？',
        en: 'A particle has a curved track, little signal in both calorimeters and hits in the muon chambers. What is it most likely?'
      },
      options: [{ de: 'ein Myon', zh: 'μ 子', en: 'a muon' }, { de: 'ein Neutrino', zh: '中微子', en: 'a neutrino' }, { de: 'ein Elektron', zh: '电子', en: 'an electron' }],
      answer: 0,
      explain: {
        de: 'Geladen und trotzdem bis ganz nach außen: Das schafft nur das Myon.',
        zh: '带电，却能一直到最外层：只有 μ 子做得到。',
        en: 'Charged and yet right to the outside: only the muon manages that.'
      }
    },
    {
      q: {
        de: 'Ein Teilchen mit einer Elementarladung hat p = 6 GeV/c im Feld B = 4 T. Wie groß ist r? (r in m = p / (0,3 · B))',
        zh: '带一个元电荷的粒子，动量 p = 6 GeV/c，磁场 B = 4 T。r 是多少？（r 以 m 为单位 = p / (0.3 · B)）',
        en: 'A particle with one elementary charge has p = 6 GeV/c in a field B = 4 T. How large is r? (r in m = p / (0.3 · B))'
      },
      options: [{ de: '0,5 m', zh: '0.5 m', en: '0.5 m' }, { de: '7,2 m', zh: '7.2 m', en: '7.2 m' }, { de: '5 m', zh: '5 m', en: '5 m' }],
      answer: 2,
      explain: { de: '6 / (0,3 · 4) = 6 / 1,2 = 5.', zh: '6 / (0.3 · 4) = 6 / 1.2 = 5。', en: '6 / (0.3 · 4) = 6 / 1.2 = 5.' }
    },
    {
      q: {
        de: 'Warum darf das Hadronkalorimeter nicht vor dem Spurdetektor stehen?',
        zh: '为什么强子量能器不能放在径迹探测器前面？',
        en: 'Why must the hadron calorimeter not stand in front of the tracker?'
      },
      options: [
        { de: 'Es ist zu teuer.', zh: '太贵了。', en: 'It is too expensive.' },
        {
          de: 'Es würde die meisten Teilchen aufhalten, bevor ihre Spur gemessen ist.',
          zh: '它会在测到径迹之前就拦住大多数粒子。',
          en: 'It would stop most particles before their track is measured.'
        },
        { de: 'Es würde das Magnetfeld abschalten.', zh: '它会关掉磁场。', en: 'It would switch off the magnetic field.' }
      ],
      answer: 1,
      explain: { de: 'Erst die Bahn messen, dann stoppen.', zh: '先测轨迹，再拦下来。', en: 'First measure the path, then stop the particle.' }
    }
  ],
  ledger: [
    { v: 4.2, calc: () => 5 / (0.3 * 4), note: '' },
    { v: 16.7, calc: () => 20 / (0.3 * 4), note: '' },
    { v: 15, calc: () => 0.3 * 2 * 25, note: '' },
    { v: 0.011, calc: () => 1.44 / (8 * 16.7), note: '' },
    { v: 0.2, calc: () => 1.44 / (8 * 1000 / 1.2) * 1000, note: 'mm at 1000 GeV/c' },
    { v: 1836, calc: () => 1836, note: 'm_p/m_e' },
    { v: 207, calc: () => 206.8, note: 'm_mu/m_e' },
    { v: 5, calc: () => 6 / 1.2, note: '' },
    { v: 1.2, calc: () => 0.3 * 4, note: '' },
    { v: 25, calc: () => 25, note: '' },
    { v: 14000, calc: () => 14000, note: 't, CMS' },
    { v: 21, calc: () => 21, note: 'm, CMS' },
    { v: 2017, calc: () => 2017, note: '' },
    { v: 0.3, calc: () => 0.2998, note: '' },
    { v: 1000, calc: () => 1000, note: '' },
    { v: 8, calc: () => 8, note: '' }
  ]
});
