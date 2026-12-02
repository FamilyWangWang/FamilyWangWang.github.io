/* E-D02 · Der Kondensator / 电容器 / The capacitor */
Lab.lesson({
  id: 'E-D02',
  requires: ['sims/efield.js', { src: 'sims/efield3d.js', module: true }],
  sim: () => Sims.efield3d({ mode: 'cap', modes: ['cap'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'cap', modes: ['cap'], A: 200, d: 2, U: 200, diel: 'air', records: [], locked: ['A', 'd', 'U', 'diel', 'record'] },
      text: {
        de: 'Ein [[kondensator]] besteht aus zwei Metallplatten, die sich im Abstand d gegenüberstehen, ohne sich zu berühren. Verbindet man sie mit einer Spannungsquelle, fließt kurz ein Strom: Die eine Platte wird positiv, die andere gleich stark negativ geladen. Zwischen den Platten entsteht ein [[homogenes_feld]] mit E = U / d.\n\nDas Messgerät rechts (ein Ladungsmesser) zeigt die Ladung Q auf einer Platte. In diesem Versuch **bleibt die Spannungsquelle immer angeschlossen**. Die Platten sind groß gegen ihren Abstand, sodass das Feld am Rand keine Rolle spielt.',
        zh: '[[kondensator]]由两块相对放置、互不接触、间距为 d 的金属板组成。把它们接到电源上，会短暂地有电流流过：一块板带正电，另一块带等量的负电。两板之间形成 E = U / d 的[[homogenes_feld]]。\n\n右边的仪器（电荷计）显示一块极板上的电荷量 Q。在这个实验中，**电源始终保持连接**。极板的尺寸远大于它们的间距，所以边缘处的电场可以不考虑。',
        en: 'A [[kondensator]] consists of two metal plates facing each other at a distance d without touching. If you connect them to a voltage source, a current flows briefly: one plate becomes positively charged, the other equally strongly negatively charged. Between the plates there is a [[homogenes_feld]] with E = U / d.\n\nThe instrument on the right (a charge meter) shows the charge Q on one plate. In this experiment **the voltage source always stays connected**. The plates are large compared with their distance, so the field at the edge plays no part.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['U', 'Q', 'C'], locked: ['A', 'd', 'diel'] },
      text: {
        de: 'A = 200 cm², d = 2 mm. Stelle nacheinander **U = 100 V, 200 V und 300 V** ein und trage jedes Mal die Ladung ein.',
        zh: 'A = 200 cm²，d = 2 mm。依次调到 **U = 100 V、200 V 和 300 V**，每次都记录电荷量。',
        en: 'A = 200 cm², d = 2 mm. Set **U = 100 V, 200 V and 300 V** in turn and record the charge each time.'
      },
      goal: s => [100, 200, 300].every(u => s.records.some(r => r.A === 200 && r.d === 2 && r.er === 1 && r.U === u)),
      done: {
        de: 'Q = 8,9 nC, 17,7 nC, 26,6 nC: Die Ladung ist proportional zur Spannung. Der Quotient ist immer gleich – er heißt [[kapazitaet]] des Kondensators:\n\n<span class="formula">C = Q / U = 88,5 pF</span>\n\nDie Einheit ist 1 [[farad]] = 1 C/V. 1 pF = 10⁻¹² F – ein Farad ist riesig.',
        zh: 'Q = 8.9 nC、17.7 nC、26.6 nC：电荷量与电压成正比。两者之比总是相同——它叫做电容器的[[kapazitaet]]：\n\n<span class="formula">C = Q / U = 88.5 pF</span>\n\n单位是 1 [[farad]] = 1 C/V。1 pF = 10⁻¹² F——一法拉是非常大的。',
        en: 'Q = 8.9 nC, 17.7 nC, 26.6 nC: the charge is proportional to the voltage. The ratio is always the same – it is the [[kapazitaet]] of the capacitor:\n\n<span class="formula">C = Q / U = 88.5 pF</span>\n\nThe unit is 1 [[farad]] = 1 C/V. 1 pF = 10⁻¹² F – one farad is huge.'
      }
    },
    {
      type: 'predict',
      sim: { U: 200, locked: ['A', 'd', 'U', 'diel', 'record'] },
      text: {
        de: 'U = 200 V, die Quelle bleibt angeschlossen. Der Plattenabstand wird von 2 mm auf 4 mm verdoppelt (Luft zwischen den Platten). Was geschieht mit der Ladung Q?',
        zh: 'U = 200 V，电源保持连接。极板间距从 2 mm 增大到 4 mm，即加倍（极板之间是空气）。电荷量 Q 会怎样？',
        en: 'U = 200 V, the source stays connected. The plate distance is doubled from 2 mm to 4 mm (air between the plates). What happens to the charge Q?'
      },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich, weil U gleich bleibt.', zh: '不变，因为 U 不变。', en: 'It stays the same, because U stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['d', 'U', 'Q', 'C'], locked: ['A', 'U', 'diel'] },
      text: {
        de: 'Miss die Ladung bei **d = 4 mm** und bei **d = 8 mm** (U = 200 V). Du kannst auch die rechte Platte im 3D-Bild ziehen.',
        zh: '在 U = 200 V 时分别测量 **d = 4 mm** 和 **d = 8 mm** 时的电荷量。也可以在 3D 画面中拖动右侧极板。',
        en: 'Measure the charge at **d = 4 mm** and at **d = 8 mm** (U = 200 V). You can also drag the right plate in the 3D view.'
      },
      goal: s => [4, 8].every(d => s.records.some(r => r.A === 200 && r.U === 200 && r.er === 1 && r.d === d)),
      done: {
        de: 'd = 2 mm: 17,7 nC; 4 mm: 8,9 nC; 8 mm: 4,4 nC. Doppelter Abstand – halbe Kapazität: **C ∝ 1/d**. Bei gleicher Spannung ist das Feld E = U / d schwächer, und die Platten tragen weniger Ladung.',
        zh: 'd = 2 mm：17.7 nC；4 mm：8.9 nC；8 mm：4.4 nC。间距加倍——电容减半：**C ∝ 1/d**。电压相同时，电场 E = U / d 变弱，极板上的电荷也变少。',
        en: 'd = 2 mm: 17.7 nC; 4 mm: 8.9 nC; 8 mm: 4.4 nC. Twice the distance – half the capacitance: **C ∝ 1/d**. At the same voltage the field E = U / d is weaker, and the plates carry less charge.'
      }
    },
    {
      type: 'task',
      sim: { d: 2, U: 200, cols: ['A', 'd', 'Q', 'C', 'eps'], locked: ['d', 'U', 'diel'] },
      text: {
        de: 'd = 2 mm, U = 200 V. Miss die Ladung bei den Plattenflächen **A = 100 cm²** und **A = 400 cm²**.',
        zh: 'd = 2 mm，U = 200 V。分别测量极板面积 **A = 100 cm²** 和 **A = 400 cm²** 时的电荷量。',
        en: 'd = 2 mm, U = 200 V. Measure the charge for the plate areas **A = 100 cm²** and **A = 400 cm²**.'
      },
      goal: s => [100, 400].every(a => s.records.some(r => r.A === a && r.d === 2 && r.U === 200 && r.er === 1)),
      done: {
        de: 'A = 100 cm²: 8,9 nC; 400 cm²: 35,4 nC. Vierfache Fläche – vierfache Kapazität: **C ∝ A**. Zusammen: C ∝ A / d. Der Faktor C · d / A ist immer gleich, die [[feldkonstante]]:\n\n<span class="formula">C = ε₀ · A / d     ε₀ = 8,85 · 10⁻¹² F/m</span>',
        zh: 'A = 100 cm²：8.9 nC；400 cm²：35.4 nC。面积变为四倍——电容变为四倍：**C ∝ A**。合起来：C ∝ A / d。系数 C · d / A 总是相同，它就是[[feldkonstante]]：\n\n<span class="formula">C = ε₀ · A / d     ε₀ = 8.85 × 10⁻¹² F/m</span>',
        en: 'A = 100 cm²: 8.9 nC; 400 cm²: 35.4 nC. Four times the area – four times the capacitance: **C ∝ A**. Together: C ∝ A / d. The factor C · d / A is always the same, the [[feldkonstante]]:\n\n<span class="formula">C = ε₀ · A / d     ε₀ = 8.85 × 10⁻¹² F/m</span>'
      }
    },
    {
      type: 'predict',
      sim: { A: 200, d: 4, U: 200, diel: 'air', locked: ['A', 'd', 'U', 'diel', 'record'] },
      text: {
        de: 'A = 200 cm², d = 4 mm, U = 200 V, die Quelle bleibt angeschlossen. Nun wird eine 4 mm dicke Glasplatte (εr = 6) zwischen die Platten geschoben, die den Zwischenraum ganz ausfüllt. Wie ändert sich die Ladung Q?',
        zh: 'A = 200 cm²，d = 4 mm，U = 200 V，电源保持连接。现在把一块 4 mm 厚的玻璃板（εr = 6）插入两板之间，正好填满空隙。电荷量 Q 怎样变化？',
        en: 'A = 200 cm², d = 4 mm, U = 200 V, the source stays connected. Now a 4 mm thick glass plate (εr = 6) is pushed between the plates, filling the gap completely. How does the charge Q change?'
      },
      options: [
        { de: 'Sie wird 6-mal so groß.', zh: '变为原来的 6 倍。', en: 'It becomes 6 times as large.' },
        { de: 'Sie sinkt auf ein Sechstel.', zh: '减小到六分之一。', en: 'It falls to one sixth.' },
        { de: 'Sie bleibt gleich, weil Glas ein Isolator ist.', zh: '不变，因为玻璃是绝缘体。', en: 'It stays the same, because glass is an insulator.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], cols: ['A', 'd', 'er', 'Q', 'C'], locked: ['A', 'U'] },
      text: {
        de: 'Miss die Ladung bei d = 4 mm **mit Luft** und **mit der Glasplatte**.',
        zh: '在 d = 4 mm 时，分别测量**空气**和**玻璃板**两种情况下的电荷量。',
        en: 'At d = 4 mm, measure the charge **with air** and **with the glass plate**.'
      },
      goal: s => [1, 6].every(e => s.records.some(r => r.er === e && r.d === 4 && r.U === 200 && r.A === 200)),
      done: {
        de: 'Luft: 8,9 nC; Glas: 53,1 nC – sechsmal so viel. Die Glasplatte heißt Dielektrikum. Im Feld verschieben sich in ihren Molekülen die Ladungen ein wenig (Polarisation); das schwächt das Feld, und die Quelle muss mehr Ladung nachliefern, bis wieder E = U / d herrscht. Die [[permittivitaet]] εr gibt an, um welchen Faktor C wächst:\n\n<span class="formula">C = ε₀ · εr · A / d</span>',
        zh: '空气：8.9 nC；玻璃：53.1 nC——是原来的六倍。玻璃板叫做电介质。在电场中，它分子里的电荷会稍微移动（极化）；这会削弱电场，电源必须再补充电荷，直到重新达到 E = U / d。[[permittivitaet]] εr 表示电容增大的倍数：\n\n<span class="formula">C = ε₀ · εr · A / d</span>',
        en: 'Air: 8.9 nC; glass: 53.1 nC – six times as much. The glass plate is called a dielectric. In the field the charges in its molecules shift a little (polarisation); this weakens the field, and the source has to supply more charge until E = U / d holds again. The [[permittivitaet]] εr tells you by which factor C grows:\n\n<span class="formula">C = ε₀ · εr · A / d</span>'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'rc', modes: ['rc'], R: 10, tc: 0, t: 0, records: [], locked: ['R', 'run', 'tc', 'record'] },
      text: {
        de: 'Kondensatoren speichern Ladung und geben sie wieder ab. Auf der Platine ist ein Kondensator mit C = 100 µF (rund eine Million Mal mehr als vorhin), aufgeladen auf U₀ = 10 V. Legt man den Schalter um, entlädt er sich über den Widerstand R. Ein Messwerterfassungssystem zeichnet die Spannung am Kondensator auf.',
        zh: '电容器可以储存电荷，也可以把电荷释放出来。电路板上有一个 C = 100 µF 的电容器（大约是刚才的一百万倍），已充电到 U₀ = 10 V。拨动开关后，它通过电阻 R 放电。数据采集系统记录电容器两端的电压。',
        en: 'Capacitors store charge and release it again. On the board there is a capacitor with C = 100 µF (roughly a million times more than before), charged to U₀ = 10 V. When you flip the switch, it discharges through the resistor R. A data logger records the voltage across the capacitor.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['R', 't', 'Ut'], locked: ['R'] },
      text: {
        de: 'R = 10 kΩ. Lege den Schalter um und warte, bis die Kurve aufgezeichnet ist. Suche dann mit der Messmarke die Zeit, zu der die Spannung auf **die Hälfte (5,0 V)** gesunken ist, und trage sie ein.',
        zh: 'R = 10 kΩ。拨动开关，等曲线记录完。然后用测量标记找出电压降到**一半（5.0 V）**的时刻，并记录下来。',
        en: 'R = 10 kΩ. Flip the switch and wait until the curve has been recorded. Then use the mark to find the time at which the voltage has dropped to **half (5.0 V)**, and record it.'
      },
      goal: s => s.records.some(r => r.R === 10 && Math.abs(r.Ut - 5) <= 0.1),
      done: {
        de: 'Nach t = 0,69 s ist nur noch die Hälfte übrig. Die Kurve ist keine Gerade: Je weniger Ladung noch auf dem Kondensator ist, desto kleiner ist U und damit der Strom I = U / R – die Entladung wird immer langsamer.',
        zh: '经过 t = 0.69 s，只剩下一半。这条曲线不是直线：电容器上剩下的电荷越少，U 就越小，电流 I = U / R 也越小——放电越来越慢。',
        en: 'After t = 0.69 s only half is left. The curve is not a straight line: the less charge is left on the capacitor, the smaller U and therefore the current I = U / R – the discharge keeps slowing down.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['R', 'run', 'tc', 'record'] },
      text: {
        de: 'Jetzt wird ein doppelt so großer Widerstand eingebaut (R = 20 kΩ). C = 100 µF und U₀ = 10 V bleiben gleich. Nach welcher Zeit ist die Spannung auf 5 V gesunken?',
        zh: '现在换上一个大一倍的电阻（R = 20 kΩ）。C = 100 µF 和 U₀ = 10 V 不变。经过多长时间电压降到 5 V？',
        en: 'Now a resistor twice as large is fitted (R = 20 kΩ). C = 100 µF and U₀ = 10 V stay the same. After what time has the voltage dropped to 5 V?'
      },
      options: [
        { de: 'nach etwa 1,4 s (doppelt so lange)', zh: '大约 1.4 s 后（时间加倍）', en: 'after about 1.4 s (twice as long)' },
        { de: 'nach etwa 0,35 s (halb so lange)', zh: '大约 0.35 s 后（时间减半）', en: 'after about 0.35 s (half as long)' },
        { de: 'wieder nach 0,69 s', zh: '仍然是 0.69 s 后', en: 'after 0.69 s again' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { R: 20, cols: ['R', 't', 'Ut', 'UU0'], locked: ['R'] },
      text: {
        de: 'Prüfe es mit **R = 20 kΩ**: Entlade, suche die Stelle U = 5,0 V und trage sie ein.',
        zh: '用 **R = 20 kΩ** 检验：放电，找出 U = 5.0 V 的位置并记录下来。',
        en: 'Check it with **R = 20 kΩ**: discharge, find the point U = 5.0 V and record it.'
      },
      goal: s => s.records.some(r => r.R === 20 && Math.abs(r.Ut - 5) <= 0.1),
      done: {
        de: 't = 1,39 s – doppelt so lange. Größerer Widerstand → kleinerer Strom → langsamere Entladung. Die Kurve ist eine Exponentialfunktion mit der [[zeitkonstante]] τ = R · C:\n\n<span class="formula">U(t) = U₀ · e^(−t / (R·C))     t½ = R · C · ln 2 ≈ 0,69 · R · C</span>\n\nR = 10 kΩ, C = 100 µF: τ = 1 s, [[halbwertszeit]] 0,69 s. In jeder weiteren Halbwertszeit halbiert sich der Rest wieder.',
        zh: 't = 1.39 s——时间加倍。电阻越大 → 电流越小 → 放电越慢。这条曲线是指数函数，[[zeitkonstante]]为 τ = R · C：\n\n<span class="formula">U(t) = U₀ · e^(−t / (R·C))     t½ = R · C · ln 2 ≈ 0.69 · R · C</span>\n\nR = 10 kΩ，C = 100 µF：τ = 1 s，[[halbwertszeit]]为 0.69 s。每再经过一个半衰期，剩下的部分又减半。',
        en: 't = 1.39 s – twice as long. Larger resistance → smaller current → slower discharge. The curve is an exponential function with the [[zeitkonstante]] τ = R · C:\n\n<span class="formula">U(t) = U₀ · e^(−t / (R·C))     t½ = R · C · ln 2 ≈ 0.69 · R · C</span>\n\nR = 10 kΩ, C = 100 µF: τ = 1 s, [[halbwertszeit]] 0.69 s. In every further half-life the rest halves again.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[kondensator]] speichert Ladung: Q = C · U.</li><li>[[kapazitaet]] eines Plattenkondensators: C = ε₀ · εr · A / d (ε₀ = 8,85 · 10⁻¹² F/m).</li><li>Größere Fläche, kleinerer Abstand oder ein Dielektrikum → größere Kapazität.</li><li>Entladung über R: U(t) = U₀ · e^(−t/(RC)), [[zeitkonstante]] τ = R · C, [[halbwertszeit]] t½ ≈ 0,69 · R · C.</li><li>Anwendungen: Blitzgerät, Glättung in Netzteilen, Speicher in Computerchips, Touchscreens.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[kondensator]]储存电荷：Q = C · U。</li><li>平行板电容器的[[kapazitaet]]：C = ε₀ · εr · A / d（ε₀ = 8.85 × 10⁻¹² F/m）。</li><li>面积越大、间距越小或加入电介质 → 电容越大。</li><li>通过 R 放电：U(t) = U₀ · e^(−t/(RC))，[[zeitkonstante]] τ = R · C，[[halbwertszeit]] t½ ≈ 0.69 · R · C。</li><li>应用：闪光灯、电源中的滤波、计算机芯片中的存储器、触摸屏。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[kondensator]] stores charge: Q = C · U.</li><li>[[kapazitaet]] of a plate capacitor: C = ε₀ · εr · A / d (ε₀ = 8.85 × 10⁻¹² F/m).</li><li>Larger area, smaller distance or a dielectric → larger capacitance.</li><li>Discharge through R: U(t) = U₀ · e^(−t/(RC)), [[zeitkonstante]] τ = R · C, [[halbwertszeit]] t½ ≈ 0.69 · R · C.</li><li>Uses: camera flash, smoothing in power supplies, memory in computer chips, touch screens.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Plattenkondensator mit Luft hat A = 100 cm² und d = 1 mm. Wie groß ist seine Kapazität?', zh: '一个空气平行板电容器，A = 100 cm²，d = 1 mm。它的电容是多少？', en: 'An air-filled plate capacitor has A = 100 cm² and d = 1 mm. What is its capacitance?' },
          options: [{ de: '88,5 pF', zh: '88.5 pF', en: '88.5 pF' }, { de: '8,85 pF', zh: '8.85 pF', en: '8.85 pF' }, { de: '885 pF', zh: '885 pF', en: '885 pF' }],
          answer: 0,
          explain: { de: 'C = ε₀ · A / d = 8,85 · 10⁻¹² F/m · 0,01 m² / 0,001 m = 8,85 · 10⁻¹¹ F = 88,5 pF.', zh: 'C = ε₀ · A / d = 8.85 × 10⁻¹² F/m × 0.01 m² / 0.001 m = 8.85 × 10⁻¹¹ F = 88.5 pF。', en: 'C = ε₀ · A / d = 8.85 × 10⁻¹² F/m × 0.01 m² / 0.001 m = 8.85 × 10⁻¹¹ F = 88.5 pF.' }
        },
        {
          q: { de: 'Ein geladener Luftkondensator wird von der Quelle **getrennt** (die Ladung kann nicht abfließen). Dann zieht man die Platten auf den doppelten Abstand auseinander. Was geschieht mit der Spannung zwischen den Platten?', zh: '一个充了电的空气电容器与电源**断开**（电荷无法流走）。然后把两板拉开到原来间距的两倍。两板之间的电压会怎样？', en: 'A charged air capacitor is **disconnected** from the source (the charge cannot flow away). Then the plates are pulled apart to twice the distance. What happens to the voltage between the plates?' },
          options: [{ de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }, { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Q bleibt gleich, C halbiert sich, also verdoppelt sich U = Q / C. (Das Feld E = U / d bleibt dabei gleich.)', zh: 'Q 不变，C 减半，所以 U = Q / C 加倍。（这时电场 E = U / d 保持不变。）', en: 'Q stays the same and C halves, so U = Q / C doubles. (The field E = U / d stays the same.)' }
        },
        {
          q: { de: 'Ein Kondensator mit C = 1 mF entlädt sich über R = 1 kΩ. Wie groß ist die Zeitkonstante τ?', zh: '一个 C = 1 mF 的电容器通过 R = 1 kΩ 放电。时间常数 τ 是多少？', en: 'A capacitor with C = 1 mF discharges through R = 1 kΩ. What is the time constant τ?' },
          options: [{ de: '1 s', zh: '1 s', en: '1 s' }, { de: '1 ms', zh: '1 ms', en: '1 ms' }, { de: '1000 s', zh: '1000 s', en: '1000 s' }],
          answer: 0,
          explain: { de: 'τ = R · C = 1000 Ω · 0,001 F = 1 s.', zh: 'τ = R · C = 1000 Ω × 0.001 F = 1 s。', en: 'τ = R · C = 1000 Ω × 0.001 F = 1 s.' }
        }
      ]
    }
  ]
});
