/* A-D15 · Wissen: Gekoppelte Pendel: Eigenschwingungen und Schwebung / 耦合摆 / Coupled pendulums */
Lab.deep({
  id: 'A-D15',
  lead: {
    de: 'Zwei gleiche Pendel, verbunden durch eine Feder, führen scheinbar komplizierte Bewegungen aus. Doch jede davon ist nur die Summe von zwei einfachen [[eigenschwingung|Eigenschwingungen]]: **im Gleichtakt** und **im Gegentakt**.',
    zh: '两个相同的摆用一根弹簧连在一起，运动看起来很复杂。其实每一种运动都只是两个简单的[[eigenschwingung|本征振动]]之和：**同相**振动和**反相**振动。',
    en: 'Two equal pendulums joined by a spring move in a seemingly complicated way. Yet every such motion is just the sum of two simple [[eigenschwingung|normal modes]]: **in step** and **against each other**.'
  },
  seen: {
    de: `Jedes Pendel allein hat die [[periode|Periode]] 2 s, also die [[kreisfrequenz|Kreisfrequenz]] ω₀ = π s⁻¹. Wie stark die Feder verbindet, sagt die Kopplung c. Im Diagramm siehst du oben θ₁ und unten θ₂ über der Zeit (0 s bis 40 s).

**Erste Aufgabe:** Gibst du beiden Pendeln dieselbe Startauslenkung, zum Beispiel 10° und 10°, so schwingen sie dauerhaft gleich. Die Feder wird weder gedehnt noch gestaucht.

**Zweite Aufgabe:** Mit entgegengesetzten Werten, zum Beispiel 10° und −10°, schwingen sie genau gegeneinander, und zwar etwas schneller. Die Anzeige nennt bei c = 0,1: ω₁ = 3,142 s⁻¹ (T₁ = 2,00 s) und ω₂ = 3,441 s⁻¹ (T₂ = 1,83 s).

**Vorhersage:** Nur Pendel 1 wurde um 10° ausgelenkt. Seine Ausschläge wurden kleiner, Pendel 2 begann zu schwingen und übernahm schließlich die ganze Schwingung. Danach lief alles wieder zurück. Das ist eine [[schwebung|Schwebung]].

Die Bewegung im Labor ist ein **Modell**: kleine Winkel, keine Reibung, eine ideale Feder. Deshalb klingt nichts ab, und du kannst in Ruhe mehrere Schwebungen verfolgen.

**Dritte Aufgabe:** Du hast die Kopplung verändert, bis die Schwebungsperiode etwa 11 s betrug:

<table><tr><th>c</th><th>ω₂</th><th>T₂</th><th>Schwebungsperiode</th></tr><tr><td>0,1</td><td>3,441 s⁻¹</td><td>1,83 s</td><td>21,0 s</td></tr><tr><td>0,2</td><td>3,717 s⁻¹</td><td>1,69 s</td><td>10,9 s</td></tr></table>`,
    zh: `每个摆单独摆动时[[periode|周期]]为 2 s，即[[kreisfrequenz|角频率]] ω₀ = π s⁻¹。弹簧联系的强弱用耦合 c 表示。图上方是 θ₁、下方是 θ₂ 随时间的变化（0 s 到 40 s）。

**任务一：** 给两个摆相同的初始偏角，例如 10° 和 10°，它们就一直同步摆动。弹簧既不被拉长，也不被压缩。

**任务二：** 给相反的数值，例如 10° 和 −10°，它们就正好反向摆动，而且稍快一些。c = 0.1 时读数为：ω₁ = 3.142 s⁻¹（T₁ = 2.00 s），ω₂ = 3.441 s⁻¹（T₂ = 1.83 s）。

**预测：** 只把摆 1 拉开 10°。它的摆幅逐渐变小，摆 2 开始摆动，最后接过了全部振动。之后一切又倒转回来。这就是[[schwebung|拍]]。

实验室里的运动是一个**模型**：小角度、无摩擦、理想弹簧。所以振动不会衰减，你可以从容地观察好几个拍。

**任务三：** 你改变耦合，直到拍周期约为 11 s：

<table><tr><th>c</th><th>ω₂</th><th>T₂</th><th>拍周期</th></tr><tr><td>0.1</td><td>3.441 s⁻¹</td><td>1.83 s</td><td>21.0 s</td></tr><tr><td>0.2</td><td>3.717 s⁻¹</td><td>1.69 s</td><td>10.9 s</td></tr></table>`,
    en: `Each pendulum on its own has the [[periode|period]] 2 s, that is the [[kreisfrequenz|angular frequency]] ω₀ = π s⁻¹. The coupling c says how strongly the spring links them. The diagram shows θ₁ at the top and θ₂ at the bottom against time (0 s to 40 s).

**First task:** if both pendulums get the same start angle, for example 10° and 10°, they swing alike for ever. The spring is neither stretched nor compressed.

**Second task:** with opposite values, for example 10° and −10°, they swing exactly against each other, and a little faster. At c = 0.1 the display gives: ω₁ = 3.142 s⁻¹ (T₁ = 2.00 s) and ω₂ = 3.441 s⁻¹ (T₂ = 1.83 s).

**Prediction:** only pendulum 1 was pulled aside by 10°. Its swings grew smaller, pendulum 2 began to swing and finally took over the whole oscillation. Then everything ran back again. This is a [[schwebung|beat]].

The motion in the lab is a **model**: small angles, no friction, an ideal spring. So nothing dies away, and you can follow several beats at leisure.

**Third task:** you changed the coupling until the beat period was about 11 s:

<table><tr><th>c</th><th>ω₂</th><th>T₂</th><th>beat period</th></tr><tr><td>0.1</td><td>3.441 s⁻¹</td><td>1.83 s</td><td>21.0 s</td></tr><tr><td>0.2</td><td>3.717 s⁻¹</td><td>1.69 s</td><td>10.9 s</td></tr></table>`
  },
  why: {
    de: `Für kleine Auslenkungen gilt das System von [[differentialgleichung|Differentialgleichungen]] mit κ = c·ω₀²:

θ₁'' = −ω₀²·θ₁ − κ·(θ₁ − θ₂)
θ₂'' = −ω₀²·θ₂ − κ·(θ₂ − θ₁)

Schwierig daran ist: In jeder Gleichung stecken beide Unbekannten. Der Trick ist, neue Größen zu wählen, nämlich den Mittelwert q₁ = (θ₁ + θ₂)/2 und die halbe Differenz q₂ = (θ₁ − θ₂)/2.

**Gleichungen addieren** und durch 2 teilen: Die Federterme sind entgegengesetzt gleich und heben sich auf. Es bleibt q₁'' = −ω₀²·q₁.

**Gleichungen subtrahieren** und durch 2 teilen: Die Federterme verdoppeln sich. Es folgt q₂'' = −(ω₀² + 2κ)·q₂ = −ω₀²·(1 + 2c)·q₂.

Jetzt enthält jede Gleichung nur noch eine Unbekannte, und beide haben die Form q'' = −ω²·q. Werden die Pendel aus der Ruhe losgelassen, ist die Lösung q(t) = q(0)·cos(ωt), mit ω₁ = ω₀ und ω₂ = ω₀·√(1 + 2c). Zurück kommst du über θ₁ = q₁ + q₂ und θ₂ = q₁ − q₂.

**Die reinen Eigenschwingungen** erkennst du jetzt sofort. Bei gleichen Startwerten ist q₂(0) = 0, also bleibt q₂ für alle Zeiten null: Beide Pendel tun dasselbe. Bei entgegengesetzten Startwerten ist q₁(0) = 0, und es bleibt nur die schnellere Schwingung mit ω₂. Jeder andere Start ist eine Mischung. Weil die Gleichungen linear sind, darf man die beiden Lösungen einfach addieren, ohne dass sie sich gegenseitig stören.

**Warum entsteht die Schwebung?** Beim Start mit 10° und 0° ist q₁(0) = q₂(0) = 5°. Also θ₁ = 5°·(cos ω₁t + cos ω₂t) und θ₂ = 5°·(cos ω₁t − cos ω₂t). Mit den Additionstheoremen wird daraus

θ₁ = 10°·cos(Δω·t/2)·cos(ω_m·t)
θ₂ = 10°·sin(Δω·t/2)·sin(ω_m·t)

mit Δω = ω₂ − ω₁ und ω_m = (ω₁ + ω₂)/2. Der schnelle Faktor mit ω_m ist das Hin- und Herschwingen. Der langsame Faktor mit Δω/2 ist die Hüllkurve, also die momentane Schwingungsweite. Wo der Kosinus null wird, hat der Sinus den Betrag 1: Pendel 1 ruht kurz, Pendel 2 schwingt mit 10°.

Anschaulich: Zwei Läufer mit fast gleichem Tempo laufen langsam auseinander und später wieder zusammen. Genauso geraten die beiden cos-Anteile aus dem Takt und wieder in den Takt.`,
    zh: `小偏角时，[[differentialgleichung|微分方程]]组（κ = c·ω₀²）为：

θ₁'' = −ω₀²·θ₁ − κ·(θ₁ − θ₂)
θ₂'' = −ω₀²·θ₂ − κ·(θ₂ − θ₁)

难点在于：每个方程里都含有两个未知函数。办法是换用新的量：平均值 q₁ = (θ₁ + θ₂)/2 和差的一半 q₂ = (θ₁ − θ₂)/2。

**两式相加**再除以 2：弹簧项大小相等、符号相反，正好抵消。得到 q₁'' = −ω₀²·q₁。

**两式相减**再除以 2：弹簧项变成两倍。得到 q₂'' = −(ω₀² + 2κ)·q₂ = −ω₀²·(1 + 2c)·q₂。

现在每个方程只含一个未知函数，并且都是 q'' = −ω²·q 的形式。如果两个摆从静止释放，解就是 q(t) = q(0)·cos(ωt)，其中 ω₁ = ω₀，ω₂ = ω₀·√(1 + 2c)。再用 θ₁ = q₁ + q₂、θ₂ = q₁ − q₂ 就回到原来的偏角。

**纯本征振动**现在一眼就能看出。初始值相同时，q₂(0) = 0，所以 q₂ 始终为零：两个摆做同样的运动。初始值相反时，q₁(0) = 0，只剩下以 ω₂ 进行的较快振动。其他任何初始状态都是两者的混合。因为方程是线性的，两个解可以直接相加，互不干扰。

**拍是怎么来的？** 从 10° 和 0° 出发时，q₁(0) = q₂(0) = 5°。于是 θ₁ = 5°·(cos ω₁t + cos ω₂t)，θ₂ = 5°·(cos ω₁t − cos ω₂t)。用和差化积公式得到

θ₁ = 10°·cos(Δω·t/2)·cos(ω_m·t)
θ₂ = 10°·sin(Δω·t/2)·sin(ω_m·t)

其中 Δω = ω₂ − ω₁，ω_m = (ω₁ + ω₂)/2。含 ω_m 的快因子是来回摆动；含 Δω/2 的慢因子是包络，即当时的摆幅。余弦为零的地方，正弦的绝对值是 1：摆 1 短暂静止，摆 2 以 10° 摆动。

打个比方：两个速度几乎相同的跑步者慢慢拉开距离，后来又会合。两个余弦部分也这样逐渐错开，再重新合拍。`,
    en: `For small angles the system of [[differentialgleichung|differential equations]] reads, with κ = c·ω₀²:

θ₁'' = −ω₀²·θ₁ − κ·(θ₁ − θ₂)
θ₂'' = −ω₀²·θ₂ − κ·(θ₂ − θ₁)

The difficulty: each equation contains both unknowns. The trick is to choose new quantities, namely the mean q₁ = (θ₁ + θ₂)/2 and half the difference q₂ = (θ₁ − θ₂)/2.

**Add the equations** and divide by 2: the spring terms are equal and opposite and cancel. What remains is q₁'' = −ω₀²·q₁.

**Subtract the equations** and divide by 2: the spring terms double. It follows that q₂'' = −(ω₀² + 2κ)·q₂ = −ω₀²·(1 + 2c)·q₂.

Now each equation contains only one unknown, and both have the form q'' = −ω²·q. If the pendulums are released from rest, the solution is q(t) = q(0)·cos(ωt), with ω₁ = ω₀ and ω₂ = ω₀·√(1 + 2c). You get back via θ₁ = q₁ + q₂ and θ₂ = q₁ − q₂.

**The pure normal modes** are now obvious. With equal start values q₂(0) = 0, so q₂ stays zero for all time: both pendulums do the same. With opposite start values q₁(0) = 0, and only the faster oscillation with ω₂ remains. Every other start is a mixture. Because the equations are linear, the two solutions may simply be added without disturbing each other.

**Why does the beat arise?** Starting at 10° and 0° gives q₁(0) = q₂(0) = 5°. So θ₁ = 5°·(cos ω₁t + cos ω₂t) and θ₂ = 5°·(cos ω₁t − cos ω₂t). The sum-to-product formulas turn this into

θ₁ = 10°·cos(Δω·t/2)·cos(ω_m·t)
θ₂ = 10°·sin(Δω·t/2)·sin(ω_m·t)

with Δω = ω₂ − ω₁ and ω_m = (ω₁ + ω₂)/2. The fast factor with ω_m is the swinging to and fro. The slow factor with Δω/2 is the envelope, that is, the current swing width. Where the cosine is zero, the sine has absolute value 1: pendulum 1 rests briefly, pendulum 2 swings with 10°.

Picture it like this: two runners with almost equal speed slowly drift apart and later come together again. In the same way the two cosine parts fall out of step and back into step.`
  },
  formula: {
    intro: {
      de: 'Drei Formeln genügen: die beiden Eigenfrequenzen und die Periode der Schwebung. Alle drei gelten im Modell mit kleinen Auslenkungen und ohne Reibung.',
      zh: '三个公式就够了：两个本征频率和拍周期。它们都适用于小偏角、无摩擦的模型。',
      en: 'Three formulas are enough: the two natural frequencies and the beat period. All three hold in the model with small angles and no friction.'
    },
    eq: 'ω₁ = ω₀    ω₂ = ω₀·√(1 + 2c)    T_b = 2π / (ω₂ − ω₁)',
    read: {
      de: 'Omega eins gleich omega null. Omega zwei gleich omega null mal Wurzel aus eins plus zwei c. T b gleich zwei pi durch die Differenz der Kreisfrequenzen.',
      zh: 'ω₁ 等于 ω₀。ω₂ 等于 ω₀ 乘以根号下一加二 c。拍周期等于二 π 除以两个角频率之差。',
      en: 'Omega one equals omega zero. Omega two equals omega zero times the square root of one plus two c. T b equals two pi divided by the difference of the angular frequencies.'
    },
    symbols: [
      ['ω₀', { de: 'Kreisfrequenz eines Pendels allein, hier π s⁻¹', zh: '单个摆的角频率，这里是 π s⁻¹', en: 'angular frequency of a single pendulum, here π s⁻¹' }],
      ['ω₁, ω₂', { de: 'Kreisfrequenzen im Gleichtakt und im Gegentakt in s⁻¹', zh: '同相和反相振动的角频率，单位 s⁻¹', en: 'angular frequencies in step and against each other, in s⁻¹' }],
      ['c', { de: 'Kopplung c = κ/ω₀², ohne Einheit', zh: '耦合 c = κ/ω₀²，无单位', en: 'coupling c = κ/ω₀², no unit' }],
      ['T_b', { de: 'Schwebungsperiode in s: von „Pendel 1 schwingt voll“ bis zum nächsten Mal', zh: '拍周期，单位 s：从“摆 1 摆幅最大”到下一次', en: 'beat period in s: from "pendulum 1 swings fully" to the next time' }]
    ],
    example: {
      de: `Bei c = 0,1: ω₂ = π·√1,2 s⁻¹ ≈ 3,441 s⁻¹. Damit ist T_b = 2π/(3,441 − 3,142) s ≈ **21,0 s**. Die ganze Schwingung sitzt also nach etwa 10,5 s bei Pendel 2.

Bei c = 0,2: ω₂ = π·√1,4 s⁻¹ ≈ 3,717 s⁻¹ und T_b ≈ **10,9 s**. Die doppelte Kopplung halbiert die Schwebungsperiode hier nur ungefähr, denn die Wurzel ist nicht linear.`,
      zh: `c = 0.1 时：ω₂ = π·√1.2 s⁻¹ ≈ 3.441 s⁻¹。于是 T_b = 2π/(3.441 − 3.142) s ≈ **21.0 s**。所以大约 10.5 s 后全部振动都到了摆 2 上。

c = 0.2 时：ω₂ = π·√1.4 s⁻¹ ≈ 3.717 s⁻¹，T_b ≈ **10.9 s**。耦合加倍，拍周期只是大约减半，因为平方根不是线性的。`,
      en: `At c = 0.1: ω₂ = π·√1.2 s⁻¹ ≈ 3.441 s⁻¹. So T_b = 2π/(3.441 − 3.142) s ≈ **21.0 s**. The whole oscillation therefore sits with pendulum 2 after about 10.5 s.

At c = 0.2: ω₂ = π·√1.4 s⁻¹ ≈ 3.717 s⁻¹ and T_b ≈ **10.9 s**. Doubling the coupling only roughly halves the beat period here, because the square root is not linear.`
    },
    deeper: {
      de: 'Als [[matrix|Matrix]]-Gleichung: θ\'\' = −A·θ, wobei A in der Diagonale ω₀²·(1 + c) und sonst −ω₀²·c enthält. A·(1; 1) = ω₀²·(1; 1) und A·(1; −1) = ω₀²·(1 + 2c)·(1; −1). (1; 1) und (1; −1) sind also [[eigenvektor|Eigenvektoren]], die [[eigenwert|Eigenwerte]] sind ω₁² und ω₂². Die Zerlegung in q₁ und q₂ ist genau die Darstellung des Startvektors in dieser Basis.',
      zh: '写成[[matrix|矩阵]]方程：θ\'\' = −A·θ，其中 A 的对角元为 ω₀²·(1 + c)，其余为 −ω₀²·c。A·(1; 1) = ω₀²·(1; 1)，A·(1; −1) = ω₀²·(1 + 2c)·(1; −1)。所以 (1; 1) 和 (1; −1) 是[[eigenvektor|特征向量]]，[[eigenwert|特征值]]就是 ω₁² 和 ω₂²。分解为 q₁、q₂，正是把初始向量用这组基表示出来。',
      en: 'As a [[matrix|matrix]] equation: θ\'\' = −A·θ, where A has ω₀²·(1 + c) on the diagonal and −ω₀²·c elsewhere. A·(1; 1) = ω₀²·(1; 1) and A·(1; −1) = ω₀²·(1 + 2c)·(1; −1). So (1; 1) and (1; −1) are [[eigenvektor|eigenvectors]], and the [[eigenwert|eigenvalues]] are ω₁² and ω₂². Splitting into q₁ and q₂ is exactly writing the start vector in this basis.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach einer Weile schwingen beide Pendel mit je 5°.“', zh: '“过一会儿两个摆各以 5° 摆动。”', en: '"After a while both pendulums swing with 5° each."' },
      fix: {
        de: 'Ohne Reibung stellt sich kein Endzustand ein. Die 5° sind die Anteile der beiden Eigenschwingungen, die sich ständig neu überlagern. Die Schwingungsweite von Pendel 1 schwankt immer wieder zwischen 10° und 0°.',
        zh: '没有摩擦就不会趋于某个最终状态。5° 是两个本征振动各自的份额，它们不断以新的方式叠加。摆 1 的摆幅一直在 10° 和 0° 之间来回变化。',
        en: 'Without friction there is no final state. The 5° are the shares of the two normal modes, which keep superposing anew. The swing width of pendulum 1 goes back and forth between 10° and 0° again and again.'
      }
    },
    {
      claim: { de: '„Stärkere Kopplung macht die Schwebung langsamer.“', zh: '“耦合越强，拍越慢。”', en: '"Stronger coupling makes the beat slower."' },
      fix: {
        de: 'Umgekehrt: Größeres c erhöht ω₂, während ω₁ gleich bleibt. Die Differenz wächst, und T_b = 2π/(ω₂ − ω₁) wird kleiner.',
        zh: '正好相反：c 越大，ω₂ 越大，而 ω₁ 不变。差值变大，T_b = 2π/(ω₂ − ω₁) 就变小。',
        en: 'The other way round: a larger c raises ω₂ while ω₁ stays. The difference grows, and T_b = 2π/(ω₂ − ω₁) gets smaller.'
      }
    },
    {
      claim: { de: '„Die Feder ändert immer die Frequenz.“', zh: '“弹簧总会改变频率。”', en: '"The spring always changes the frequency."' },
      fix: {
        de: 'Im Gleichtakt bleibt die Feder ungespannt und wirkt gar nicht: ω₁ = ω₀ für jedes c. Nur wenn sich θ₁ und θ₂ unterscheiden, zieht oder drückt sie.',
        zh: '同相振动时弹簧始终不受拉伸，完全不起作用：无论 c 多大，ω₁ = ω₀。只有 θ₁ 和 θ₂ 不相等时，它才拉或推。',
        en: 'In step the spring stays unstretched and does nothing: ω₁ = ω₀ for every c. Only when θ₁ and θ₂ differ does it pull or push.'
      }
    },
    {
      claim: { de: '„In der Schwebung schwingt Pendel 1 mit ω₁ und Pendel 2 mit ω₂.“', zh: '“拍振动中，摆 1 以 ω₁ 振动，摆 2 以 ω₂ 振动。”', en: '"In the beat, pendulum 1 swings with ω₁ and pendulum 2 with ω₂."' },
      fix: {
        de: 'Die Zahlen 1 und 2 bei ω zählen die Eigenschwingungen, nicht die Pendel. Beim Start mit 10° und 0° enthält jedes Pendel beide Frequenzen zu gleichen Teilen.',
        zh: 'ω 的下标 1、2 编号的是本征振动，不是摆。从 10° 和 0° 出发时，每个摆都含有两种频率，而且份额相等。',
        en: 'The numbers 1 and 2 on ω count the normal modes, not the pendulums. Starting at 10° and 0°, each pendulum contains both frequencies in equal parts.'
      }
    }
  ],
  life: {
    de: `**Moleküle:** Die Atome eines Moleküls wie CO₂ schwingen gegeneinander wie Massen an Federn und haben Eigenschwingungen. Deren Frequenzen bestimmen mit, welche Infrarotstrahlung das Molekül aufnimmt.

**Hochhäuser:** Im Wolkenkratzer Taipei 101 hängt ein riesiges Pendel. Es ist mit dem Gebäude gekoppelt, übernimmt einen Teil der Schwingungsenergie und gibt sie an Dämpfer ab.

**Instrumente stimmen:** Klingen zwei fast gleich hohe Töne zusammen, hört man die Lautstärke an- und abschwellen. Auch hier überlagern sich zwei nahe Frequenzen.

In unserem linearen System ist die Zukunft gut berechenbar. Dass das bei nichtlinearen Systemen ganz anders sein kann, zeigt die nächste Lektion „Chaos: der Lorenz-Attraktor“.`,
    zh: `**分子：** CO₂ 这类分子中的原子像用弹簧连着的小球一样相对振动，也有本征振动。这些频率参与决定分子吸收哪些红外辐射。

**高楼：** 台北 101 大楼里悬挂着一个巨大的摆。它与大楼耦合，接过一部分振动能量，再交给阻尼器。

**调音：** 两个音高几乎相同的声音同时响起，可以听到响度忽强忽弱。这里也是两个相近频率的叠加。

我们这个线性系统的未来很容易算出。非线性系统可能完全不同，下一课“混沌：洛伦兹吸引子”会让你看到这一点。`,
    en: `**Molecules:** the atoms of a molecule such as CO₂ vibrate against each other like masses on springs and have normal modes. Their frequencies help determine which infrared radiation the molecule absorbs.

**Tall buildings:** a huge pendulum hangs inside the Taipei 101 skyscraper. It is coupled to the building, takes over part of the vibration energy and passes it on to dampers.

**Tuning:** when two tones of almost equal pitch sound together, you hear the loudness swell and fade. Here too two close frequencies superpose.

In our linear system the future is easy to calculate. That nonlinear systems can be quite different is shown in the next lesson, "Chaos: the Lorenz attractor".`
  },
  quiz: [
    {
      q: { de: 'Die Pendel werden mit θ₁ = 8° und θ₂ = 2° aus der Ruhe losgelassen. Wie groß sind q₁(0) und q₂(0)?', zh: '两个摆以 θ₁ = 8°、θ₂ = 2° 从静止释放。q₁(0) 和 q₂(0) 是多少？', en: 'The pendulums are released from rest at θ₁ = 8° and θ₂ = 2°. How large are q₁(0) and q₂(0)?' },
      options: [
        { de: 'q₁ = 5°, q₂ = 3°', zh: 'q₁ = 5°，q₂ = 3°', en: 'q₁ = 5°, q₂ = 3°' },
        { de: 'q₁ = 3°, q₂ = 5°', zh: 'q₁ = 3°，q₂ = 5°', en: 'q₁ = 3°, q₂ = 5°' },
        { de: 'q₁ = 8°, q₂ = 2°', zh: 'q₁ = 8°，q₂ = 2°', en: 'q₁ = 8°, q₂ = 2°' },
        { de: 'q₁ = 10°, q₂ = 6°', zh: 'q₁ = 10°，q₂ = 6°', en: 'q₁ = 10°, q₂ = 6°' }
      ],
      answer: 0,
      explain: { de: 'q₁ = (8° + 2°)/2 = 5° und q₂ = (8° − 2°)/2 = 3°. Probe: 5° + 3° = 8° und 5° − 3° = 2°.', zh: 'q₁ = (8° + 2°)/2 = 5°，q₂ = (8° − 2°)/2 = 3°。检验：5° + 3° = 8°，5° − 3° = 2°。', en: 'q₁ = (8° + 2°)/2 = 5° and q₂ = (8° − 2°)/2 = 3°. Check: 5° + 3° = 8° and 5° − 3° = 2°.' }
    },
    {
      q: { de: 'Warum fällt die Feder heraus, wenn man die beiden Bewegungsgleichungen addiert?', zh: '两个运动方程相加时，为什么弹簧项消失了？', en: 'Why does the spring drop out when the two equations of motion are added?' },
      options: [
        { de: 'Die Federterme sind entgegengesetzt gleich und heben sich auf.', zh: '两个弹簧项大小相等、符号相反，互相抵消。', en: 'The spring terms are equal and opposite and cancel.' },
        { de: 'Die Feder ist dabei immer ungespannt.', zh: '弹簧此时总是不受拉伸。', en: 'The spring is always unstretched.' },
        { de: 'Weil c sehr klein ist, darf man die Terme weglassen.', zh: '因为 c 很小，可以忽略这些项。', en: 'Because c is very small, the terms may be neglected.' }
      ],
      answer: 0,
      explain: { de: '−κ(θ₁ − θ₂) − κ(θ₂ − θ₁) = 0. Das gilt exakt und für jede Bewegung, auch wenn die Feder gespannt ist.', zh: '−κ(θ₁ − θ₂) − κ(θ₂ − θ₁) = 0。这是精确成立的，对任何运动都成立，即使弹簧被拉伸。', en: '−κ(θ₁ − θ₂) − κ(θ₂ − θ₁) = 0. This holds exactly and for every motion, even when the spring is stretched.' }
    },
    {
      q: { de: 'Ein anderes gekoppeltes System hat ω₁ = 3,0 s⁻¹ und ω₂ = 3,5 s⁻¹. Wie groß ist die Schwebungsperiode?', zh: '另一个耦合系统的 ω₁ = 3.0 s⁻¹，ω₂ = 3.5 s⁻¹。拍周期是多少？', en: 'Another coupled system has ω₁ = 3.0 s⁻¹ and ω₂ = 3.5 s⁻¹. What is the beat period?' },
      options: [
        { de: 'etwa 12,6 s', zh: '约 12.6 s', en: 'about 12.6 s' },
        { de: 'etwa 1,8 s', zh: '约 1.8 s', en: 'about 1.8 s' },
        { de: 'etwa 2,1 s', zh: '约 2.1 s', en: 'about 2.1 s' },
        { de: 'etwa 6,3 s', zh: '约 6.3 s', en: 'about 6.3 s' }
      ],
      answer: 0,
      explain: { de: 'T_b = 2π/(3,5 − 3,0) s = 4π s ≈ 12,6 s. Entscheidend ist die Differenz, nicht eine der Frequenzen.', zh: 'T_b = 2π/(3.5 − 3.0) s = 4π s ≈ 12.6 s。决定拍周期的是频率差，而不是某一个频率。', en: 'T_b = 2π/(3.5 − 3.0) s = 4π s ≈ 12.6 s. What counts is the difference, not one of the frequencies.' }
    }
  ],
  ledger: [
    { v: 1.2, calc: () => 1 + 2 * 0.1, note: '1+2c at c=0.1' },
    { v: 1.4, calc: () => 1 + 2 * 0.2, note: '1+2c at c=0.2' },
    { v: 3.142, calc: () => Math.PI, note: 'ω1' },
    { v: 3.441, calc: () => Math.PI * Math.sqrt(1.2), note: 'ω2 at c=0.1' },
    { v: 3.717, calc: () => Math.PI * Math.sqrt(1.4), note: 'ω2 at c=0.2' },
    { v: 2.00, calc: () => 2, note: 'T1' },
    { v: 1.83, calc: () => 2 / Math.sqrt(1.2), note: 'T2 at c=0.1' },
    { v: 1.69, calc: () => 2 / Math.sqrt(1.4), note: 'T2 at c=0.2' },
    { v: 21.0, calc: () => 2 / (Math.sqrt(1.2) - 1), note: 'beat period c=0.1' },
    { v: 10.9, calc: () => 2 / (Math.sqrt(1.4) - 1), note: 'beat period c=0.2' },
    { v: 10.5, calc: () => 1 / (Math.sqrt(1.2) - 1), note: 'half beat period c=0.1' },
    { v: 5, calc: () => (10 + 0) / 2, note: 'q1(0)=q2(0) for 10°, 0°' },
    { v: 5, calc: () => (8 + 2) / 2, note: 'quiz q1' },
    { v: 3, calc: () => (8 - 2) / 2, note: 'quiz q2' },
    { v: 12.6, calc: () => 2 * Math.PI / 0.5, note: 'quiz beat period' }
  ]
});
