/* E-D11 · Der Hertzsche Dipol / 赫兹偶极子 / The Hertzian dipole */
Lab.lesson({
  id: 'E-D11',
  requires: [{ src: 'sims/acem3d.js', module: true }],
  sim: () => Sims.acem3d({ mode: 'dipole', th: 90, rr: 1, rot: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, pat: false, hideLobe: true, locked: ['th', 'rr', 'rot', 'pat'] },
      text: {
        de: 'Im [[schwingkreis]] pendelt Energie zwischen Kondensator und Spule hin und her. Biegt man die Kondensatorplatten auseinander und streckt die Spule zu einem geraden Draht, erhält man einen [[hertzdipol]]: einen Stab, in dem die Elektronen hin und her schwingen. Die beiden Enden sind abwechselnd positiv (rot) und negativ (blau) geladen.\n\nDas elektrische Feld (braune Feldlinien) bleibt dabei nicht am Stab: Die Feldlinien schnüren sich ab und laufen mit Lichtgeschwindigkeit nach außen. Das ist eine [[em_welle]]. Am stärksten schwingt der Dipol, wenn seine Länge eine halbe Wellenlänge beträgt (λ/2-Dipol).',
        zh: '在[[schwingkreis]]中，能量在电容器和线圈之间来回转换。如果把电容器的两块极板拉开，再把线圈拉直成一根直导线，就得到一个[[hertzdipol]]：一根电子在其中来回振荡的金属棒。两端交替地带正电（红）和负电（蓝）。\n\n电场（棕色电场线）并不停留在棒上：电场线会脱离开来，以光速向外传播。这就是[[em_welle]]。当偶极子的长度为半个波长时（λ/2 偶极子），它的振荡最强。',
        en: 'In an [[schwingkreis]] energy swings back and forth between capacitor and coil. If the capacitor plates are bent apart and the coil is stretched into a straight wire, you get a [[hertzdipol]]: a rod in which the electrons oscillate back and forth. The two ends are alternately positively (red) and negatively (blue) charged.\n\nThe electric field (brown field lines) does not stay at the rod: the field lines pinch off and travel outwards at the speed of light. This is an [[em_welle]]. The dipole oscillates most strongly when its length is half a wavelength (λ/2 dipole).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, hide: true, hideLobe: true, locked: ['th', 'rr', 'rot', 'pat'] },
      text: {
        de: 'Rechts steht ein Empfangsdipol mit einem Lämpchen in der Mitte, parallel zum Sender. Nun dreht man ihn um die Verbindungslinie zum Sender um 90°, sodass er quer zum Sender steht. Was passiert mit dem Lämpchen?',
        zh: '右边是一个中间装有小灯泡的接收偶极子，它与发射天线平行。现在让它绕着与发射天线的连线转过 90°，使它与发射天线垂直。小灯泡会怎样？',
        en: 'On the right there is a receiving dipole with a small lamp in the middle, parallel to the transmitter. Now it is turned by 90° about the line to the transmitter, so that it is crosswise to the transmitter. What happens to the lamp?'
      },
      options: [
        { de: 'Es geht aus.', zh: '熄灭。', en: 'It goes out.' },
        { de: 'Es leuchtet unverändert.', zh: '亮度不变。', en: 'It stays equally bright.' },
        { de: 'Es leuchtet heller.', zh: '变得更亮。', en: 'It gets brighter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, reset: true, hideLobe: true, locked: ['th', 'rr', 'pat'] },
      text: {
        de: 'Drehe den Empfänger auf 45° und auf 90°.',
        zh: '把接收器转到 45° 和 90°。',
        en: 'Turn the receiver to 45° and to 90°.'
      },
      goal: s => s.seen.includes('rx:90:1:45') && s.seen.includes('rx:90:1:90'),
      done: {
        de: 'Das elektrische Feld der Welle schwingt in der Ebene parallel zum Senderstab: Die Welle ist **linear polarisiert**. Der Empfänger nimmt nur den Anteil des Feldes entlang seines Stabes auf: Die Amplitude ist ∝ cos α, die Leistung ∝ cos² α. Bei 45° sind es 50 %, bei 90° nichts. Deshalb müssen Sende- und Empfangsantenne gleich ausgerichtet sein.',
        zh: '波的电场在与发射棒平行的方向上振动：这种波是**线偏振**的。接收器只能接收电场沿其棒方向的分量：振幅 ∝ cos α，功率 ∝ cos² α。45° 时为 50 %，90° 时为零。所以发射天线和接收天线必须朝同一方向放置。',
        en: 'The electric field of the wave oscillates parallel to the transmitter rod: the wave is **linearly polarised**. The receiver picks up only the part of the field along its rod: the amplitude is ∝ cos α, the power ∝ cos² α. At 45° that is 50 %, at 90° nothing. That is why transmitting and receiving antennas must be aligned the same way.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, hide: true, hideLobe: true, locked: ['th', 'rr', 'rot', 'pat'] },
      text: {
        de: 'Jetzt bleibt der Empfänger immer parallel zum Feld ausgerichtet (Drehung 0°), wird aber im gleichen Abstand um den Sender herum nach oben bewegt, bis er genau über dem Senderstab steht (0° zur Dipolachse). Wie hell ist das Lämpchen dort?',
        zh: '现在接收器始终与电场方向平行（转角 0°），但在相同距离上绕着发射天线向上移动，直到正好位于发射棒的正上方（与偶极子轴成 0°）。这时小灯泡有多亮？',
        en: 'Now the receiver always stays aligned with the field (turned 0°) but is moved upwards around the transmitter at the same distance, until it is exactly above the transmitter rod (0° to the dipole axis). How bright is the lamp there?'
      },
      options: [
        { de: 'Dunkel', zh: '不亮', en: 'Dark' },
        { de: 'Am hellsten', zh: '最亮', en: 'Brightest' },
        { de: 'Halb so hell wie seitlich', zh: '是侧面时的一半', en: 'Half as bright as at the side' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, reset: true, locked: ['rr', 'rot', 'pat'] },
      text: {
        de: 'Bewege den Empfänger über 60° und 30° bis 0°.',
        zh: '把接收器经过 60° 和 30° 移到 0°。',
        en: 'Move the receiver via 60° and 30° to 0°.'
      },
      goal: s => s.seen.includes('rx:30:1:0') && s.seen.includes('rx:0:1:0'),
      done: {
        de: 'Die abgestrahlte Leistung ist ∝ sin²θ: bei 60° 75 %, bei 30° 25 %, in Richtung der Dipolachse null. Ein Dipol strahlt am stärksten **senkrecht** zu seinem Stab ab und gar nicht in Richtung des Stabes.',
        zh: '辐射功率 ∝ sin²θ：60° 时为 75 %，30° 时为 25 %，沿偶极子轴方向为零。偶极子在**垂直于**棒的方向辐射最强，沿棒的方向完全不辐射。',
        en: 'The radiated power is ∝ sin²θ: at 60° 75 %, at 30° 25 %, along the dipole axis zero. A dipole radiates most strongly **perpendicular** to its rod and not at all along the rod.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'dipole', th: 0, rr: 1, rot: 0, pat: false, reset: true, locked: ['th', 'rr', 'rot'] },
      text: {
        de: 'Schalte die Abstrahlcharakteristik ein und betrachte sie von verschiedenen Seiten.',
        zh: '打开辐射方向图，从不同的角度观察它。',
        en: 'Switch on the radiation pattern and look at it from different sides.'
      },
      goal: s => s.seen.includes('pat'),
      done: {
        de: 'Die Abstrahlung hat die Form eines Donuts (Torus ohne Loch) um den Stab. Ein senkrechter Sendemast strahlt deshalb rundherum waagerecht ab, aber nicht nach oben.',
        zh: '辐射的形状像一个绕着棒的甜甜圈（中间没有孔的圆环）。所以竖直的发射塔向四周水平方向辐射，但不向正上方辐射。',
        en: 'The radiation has the shape of a doughnut (a torus without a hole) around the rod. A vertical transmitter mast therefore radiates horizontally all round, but not straight up.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, hide: true, locked: ['th', 'rr', 'rot', 'pat'] },
      text: {
        de: 'Der Empfänger steht wieder seitlich (90°) und parallel zum Feld, im Abstand 1 λ. Nun wird der Abstand verdoppelt (weit weg vom Sender, im Fernfeld). Welcher Anteil der Leistung kommt noch an?',
        zh: '接收器又位于侧面（90°）并与电场平行，距离为 1 λ。现在把距离加倍（远离发射天线，处于远场）。还能接收到多大比例的功率？',
        en: 'The receiver is again at the side (90°) and parallel to the field, at a distance of 1 λ. Now the distance is doubled (far from the transmitter, in the far field). What fraction of the power still arrives?'
      },
      options: [
        { de: 'Ein Viertel', zh: '四分之一', en: 'A quarter' },
        { de: 'Die Hälfte', zh: '一半', en: 'Half' },
        { de: 'Gleich viel', zh: '一样多', en: 'The same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, reset: true, locked: ['th', 'rot', 'pat'] },
      text: {
        de: 'Stelle die Abstände 2 λ und 3 λ ein.',
        zh: '调到距离 2 λ 和 3 λ。',
        en: 'Set the distances 2 λ and 3 λ.'
      },
      goal: s => s.seen.includes('rx:90:2:0') && s.seen.includes('rx:90:3:0'),
      done: {
        de: 'Die Feldstärke nimmt mit 1 / r ab, die Leistung mit 1 / r²: bei 2 λ 25 %, bei 3 λ 11 %. Die abgestrahlte Leistung verteilt sich auf eine Kugelfläche, die mit r² wächst.',
        zh: '电场强度随 1 / r 减小，功率随 1 / r² 减小：2 λ 时为 25 %，3 λ 时为 11 %。辐射功率分布在一个面积随 r² 增大的球面上。',
        en: 'The field strength falls with 1 / r, the power with 1 / r²: at 2 λ 25 %, at 3 λ 11 %. The radiated power spreads over a spherical surface that grows with r².'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'dipole', th: 90, rr: 1, rot: 0, pat: true, locked: ['th', 'rr', 'rot', 'pat'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[hertzdipol]] ist ein „offener Schwingkreis“. Schwingende Ladungen strahlen eine [[em_welle]] ab, die sich mit c = 3,0 · 10⁸ m/s ausbreitet. Es gilt c = λ · f.</li><li>Ein λ/2-Dipol schwingt in Resonanz: Für f = 100 MHz ist λ = 3 m, der Dipol also 1,5 m lang.</li><li>Die Welle ist linear polarisiert, das E-Feld schwingt parallel zum Senderstab.</li><li>Leistung ∝ sin²θ / r²: keine Abstrahlung in Richtung der Achse.</li></ul>\n\nHeinrich Hertz wies 1886 in Karlsruhe solche Wellen nach. Rundfunk, Handy, WLAN und Radar beruhen darauf.',
        zh: '**小结**\n\n<ul><li>[[hertzdipol]]是一个“开放的振荡电路”。振荡的电荷辐射出[[em_welle]]，它以 c = 3.0 × 10⁸ m/s 的速度传播。c = λ · f。</li><li>λ/2 偶极子处于共振状态：f = 100 MHz 时 λ = 3 m，偶极子长 1.5 m。</li><li>这种波是线偏振的，电场平行于发射棒振动。</li><li>功率 ∝ sin²θ / r²：沿轴的方向没有辐射。</li></ul>\n\n海因里希·赫兹于 1886 年在卡尔斯鲁厄证实了这种波的存在。广播、手机、无线网络和雷达都以此为基础。',
        en: '**Summary**\n\n<ul><li>A [[hertzdipol]] is an "open oscillating circuit". Oscillating charges radiate an [[em_welle]] that travels at c = 3.0 × 10⁸ m/s. c = λ · f.</li><li>A λ/2 dipole oscillates in resonance: for f = 100 MHz, λ = 3 m, so the dipole is 1.5 m long.</li><li>The wave is linearly polarised; the E-field oscillates parallel to the transmitter rod.</li><li>Power ∝ sin²θ / r²: no radiation along the axis.</li></ul>\n\nHeinrich Hertz detected such waves in Karlsruhe in 1886. Radio, mobile phones, Wi-Fi and radar are based on them.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein UKW-Sender sendet mit f = 100 MHz. Wie lang ist ein passender λ/2-Dipol?', zh: '一个调频广播电台的频率 f = 100 MHz。合适的 λ/2 偶极子有多长？', en: 'An FM transmitter broadcasts at f = 100 MHz. How long is a matching λ/2 dipole?' },
          options: [{ de: '1,5 m', zh: '1.5 m', en: '1.5 m' }, { de: '3 m', zh: '3 m', en: '3 m' }, { de: '0,75 m', zh: '0.75 m', en: '0.75 m' }],
          answer: 0,
          explain: { de: 'λ = c / f = 3 · 10⁸ m/s / 10⁸ Hz = 3 m, die Hälfte davon ist 1,5 m.', zh: 'λ = c / f = 3 × 10⁸ m/s ÷ 10⁸ Hz = 3 m，一半是 1.5 m。', en: 'λ = c / f = 3 × 10⁸ m/s ÷ 10⁸ Hz = 3 m, half of it is 1.5 m.' }
        },
        {
          q: { de: 'Ein Sender steht senkrecht. Wie muss eine Empfangsantenne seitlich davon stehen, um möglichst viel zu empfangen?', zh: '发射天线竖直放置。侧面的接收天线应怎样放置才能接收到最多的能量？', en: 'A transmitter stands vertically. How should a receiving antenna beside it be oriented to receive as much as possible?' },
          options: [{ de: 'Senkrecht', zh: '竖直', en: 'Vertical' }, { de: 'Waagerecht, zum Sender zeigend', zh: '水平，指向发射天线', en: 'Horizontal, pointing at the transmitter' }, { de: 'Waagerecht, quer zum Sender', zh: '水平，与发射天线方向垂直', en: 'Horizontal, crosswise to the transmitter' }],
          answer: 0,
          explain: { de: 'Seitlich schwingt das E-Feld parallel zum Senderstab, also senkrecht. Eine waagerechte Antenne empfängt dort nichts.', zh: '在侧面，电场平行于发射棒振动，即竖直方向。水平放置的天线在那里什么也收不到。', en: 'At the side the E-field oscillates parallel to the transmitter rod, i.e. vertically. A horizontal antenna receives nothing there.' }
        },
        {
          q: { de: 'In welche Richtung strahlt ein senkrechter Dipol keine Energie ab?', zh: '竖直的偶极子在哪个方向上不辐射能量？', en: 'In which direction does a vertical dipole radiate no energy?' },
          options: [{ de: 'Senkrecht nach oben und unten', zh: '竖直向上和向下', en: 'Straight up and down' }, { de: 'Waagerecht nach Norden', zh: '水平向北', en: 'Horizontally to the north' }, { de: 'In alle Richtungen gleich viel', zh: '各个方向一样多', en: 'Equally in all directions' }],
          answer: 0,
          explain: { de: 'In Richtung der Dipolachse ist sin θ = 0, die Leistung also null.', zh: '沿偶极子轴的方向 sin θ = 0，所以功率为零。', en: 'Along the dipole axis sin θ = 0, so the power is zero.' }
        },
        {
          q: { de: 'Im Fernfeld misst man in 1 km Abstand eine bestimmte Leistung. Wie viel ist es in derselben Richtung in 3 km Abstand?', zh: '在远场中，距离 1 km 处测得某一功率。在同一方向上距离 3 km 处是多少？', en: 'In the far field a certain power is measured at a distance of 1 km. How much is it at 3 km in the same direction?' },
          options: [{ de: 'Ein Neuntel', zh: '九分之一', en: 'One ninth' }, { de: 'Ein Drittel', zh: '三分之一', en: 'One third' }, { de: 'Gleich viel', zh: '一样多', en: 'The same' }],
          answer: 0,
          explain: { de: 'Leistung ∝ 1 / r²: (1 / 3)² = 1 / 9.', zh: '功率 ∝ 1 / r²：(1 / 3)² = 1 / 9。', en: 'Power ∝ 1 / r²: (1 / 3)² = 1 / 9.' }
        }
      ]
    }
  ]
});
