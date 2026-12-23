/* E-D09 · Wissen: Der Transistor als Schalter / 晶体管作开关 / The transistor as a switch */
Lab.deep({
  id: 'E-D09',
  lead: {
    de: 'Beim npn-[[transistor]] steuert ein kleiner Basisstrom I_B einen großen Kollektorstrom I_C: **I_C = B · I_B**, solange der Kollektorkreis den Strom nicht begrenzt. Wird er begrenzt, ist der Transistor gesättigt – dann arbeitet er als Schalter: aus bei I_B = 0, voll an bei Sättigung.',
    zh: 'npn 型[[transistor]]中，很小的基极电流 I_B 控制着很大的集电极电流 I_C：**I_C = B · I_B**，前提是集电极回路没有限制这个电流。一旦被限制，晶体管就饱和了——这时它当开关用：I_B = 0 时断开，饱和时完全接通。',
    en: 'In an npn [[transistor]] a small base current I_B controls a large collector current I_C: **I_C = B · I_B**, as long as the collector circuit does not limit the current. Once it does, the transistor is saturated – and then it works as a switch: off at I_B = 0, fully on at saturation.'
  },
  seen: {
    de: `Der Aufbau: Basisspannung U_B über R_B = 4,7 kΩ an die Basis, im Kollektorkreis eine 6-V-Batterie und eine Lampe (6 V / 60 Ω). Die Stromverstärkung des Transistors ist B = 200.

Du hast U_B schrittweise erhöht. Das Labor zeigt:

<table><tr><th>U_B</th><th>I_B</th><th>I_C</th><th>Lampe</th></tr><tr><td>0,5 V</td><td>0</td><td>0</td><td>aus</td></tr><tr><td>1 V</td><td>0,064 mA</td><td>13 mA</td><td>schwach</td></tr><tr><td>2 V</td><td>0,28 mA</td><td>55 mA</td><td>heller</td></tr><tr><td>5 V</td><td>0,91 mA</td><td>97 mA</td><td>voll an</td></tr></table>

Bei 0,5 V fließt nichts: Die Strecke Basis–Emitter ist ein pn-Übergang, und der leitet erst ab etwa 0,7 V. Bei 1 V bleiben 0,3 V über R_B, das ergibt I_B = 0,3 V / 4,7 kΩ = 0,064 mA – und schon 200-mal so viel im Kollektorkreis (genau 12,8 mA; das Labor rundet auf 13 mA).

Bei 5 V wäre 200 · I_B = 183 mA. Doch der Lampenkreis erlaubt höchstens (6 V − 0,2 V) / 60 Ω = 97 mA, denn 0,2 V bleiben am durchgeschalteten Transistor. Das Diagramm I_C(I_B) knickt ab und läuft waagerecht weiter: Sättigung. Sie beginnt bei I_B = 97 mA / 200 = 0,48 mA, also bei U_B ≈ 3 V.

Danach der **Dämmerungsschalter**: 10 kΩ zwischen +6 V und Basisknoten, der Fotowiderstand (LDR) zwischen Basisknoten und Minuspol. Hell (1 kΩ) liegt der Knoten bei 0,55 V: kein Basisstrom, Lampe aus. Dämmerung (10 kΩ): I_B = 0,46 mA, I_C = 92 mA. Dunkel (100 kΩ): Sättigung, 97 mA.`,
    zh: `电路：基极电压 U_B 通过 R_B = 4.7 kΩ 加到基极，集电极回路里有一个 6 V 电池和一个灯泡（6 V / 60 Ω）。晶体管的电流放大系数为 B = 200。

你一步一步增大了 U_B。实验室显示：

<table><tr><th>U_B</th><th>I_B</th><th>I_C</th><th>灯泡</th></tr><tr><td>0.5 V</td><td>0</td><td>0</td><td>不亮</td></tr><tr><td>1 V</td><td>0.064 mA</td><td>13 mA</td><td>微亮</td></tr><tr><td>2 V</td><td>0.28 mA</td><td>55 mA</td><td>更亮</td></tr><tr><td>5 V</td><td>0.91 mA</td><td>97 mA</td><td>全亮</td></tr></table>

0.5 V 时没有电流：基极–发射极之间是一个 pn 结，要到大约 0.7 V 才导通。1 V 时 R_B 上还剩 0.3 V，得到 I_B = 0.3 V / 4.7 kΩ = 0.064 mA——而集电极回路里已经是它的 200 倍（精确值 12.8 mA；实验室四舍五入显示为 13 mA）。

5 V 时 200 · I_B 本应是 183 mA。但灯泡回路最多只允许 (6 V − 0.2 V) / 60 Ω = 97 mA，因为完全导通的晶体管上还剩 0.2 V。I_C(I_B) 图在这里转弯，之后水平延伸：这就是饱和。饱和从 I_B = 97 mA / 200 = 0.48 mA 开始，也就是 U_B ≈ 3 V。

然后是**暮光开关**：+6 V 和基极节点之间是 10 kΩ，光敏电阻（LDR）接在基极节点和负极之间。明亮时（1 kΩ）节点电压为 0.55 V：没有基极电流，灯泡不亮。黄昏时（10 kΩ）：I_B = 0.46 mA，I_C = 92 mA。黑暗中（100 kΩ）：饱和，97 mA。`,
    en: `The setup: base voltage U_B through R_B = 4.7 kΩ to the base; in the collector circuit a 6 V battery and a lamp (6 V / 60 Ω). The current gain of the transistor is B = 200.

You raised U_B step by step. The lab shows:

<table><tr><th>U_B</th><th>I_B</th><th>I_C</th><th>lamp</th></tr><tr><td>0.5 V</td><td>0</td><td>0</td><td>off</td></tr><tr><td>1 V</td><td>0.064 mA</td><td>13 mA</td><td>dim</td></tr><tr><td>2 V</td><td>0.28 mA</td><td>55 mA</td><td>brighter</td></tr><tr><td>5 V</td><td>0.91 mA</td><td>97 mA</td><td>fully on</td></tr></table>

At 0.5 V nothing flows: the base–emitter path is a pn junction, and it conducts only from about 0.7 V. At 1 V, 0.3 V remain across R_B, giving I_B = 0.3 V / 4.7 kΩ = 0.064 mA – and already 200 times as much in the collector circuit (exactly 12.8 mA; the lab rounds it to 13 mA).

At 5 V, 200 · I_B would be 183 mA. But the lamp circuit allows at most (6 V − 0.2 V) / 60 Ω = 97 mA, because 0.2 V remain across the fully switched-on transistor. The graph I_C(I_B) bends and then runs horizontally: saturation. It begins at I_B = 97 mA / 200 = 0.48 mA, i.e. at U_B ≈ 3 V.

Then the **twilight switch**: 10 kΩ between +6 V and the base node, the photoresistor (LDR) between the base node and the minus pole. Bright (1 kΩ) the node sits at 0.55 V: no base current, lamp off. Dusk (10 kΩ): I_B = 0.46 mA, I_C = 92 mA. Dark (100 kΩ): saturation, 97 mA.`
  },
  why: {
    de: `Im npn-Transistor liegen zwei pn-Übergänge hintereinander: Emitter (n), Basis (p), Kollektor (n). Zwischen Basis und Emitter legst du die Spannung in Durchlassrichtung an. Ab etwa 0,7 V strömen Elektronen aus dem Emitter in die Basis.

Weil die Basis **sehr dünn** ist, schaffen es fast alle dieser Elektronen durch sie hindurch bis zum Kollektor, der durch die Batterie positiv gegenüber dem Emitter ist. Nur ein kleiner Teil bleibt in der Basis hängen und bildet den Basisstrom. Den Basisstrom begrenzt der **Basiswiderstand** R_B: Die Basis-Emitter-Strecke ist eine Diode, und schon wenige Zehntel Volt über 0,7 V ließen ohne R_B einen sehr großen Strom fließen, der den Transistor zerstören könnte. Im Laborbeispiel kommt auf 1 Elektron im Basisstrom 200 im Kollektorstrom. Dieses Verhältnis ist die [[stromverstaerkung]] B.

Wichtig: Der Transistor **erzeugt** keine Energie. Die Energie für die Lampe liefert die 6-V-Batterie; der Basisstrom stellt nur ein, wie weit der „Durchgang“ geöffnet ist. Ein Vergleich: Ein kleiner Kraftaufwand am Wasserhahn steuert einen starken Wasserstrom.

Die Verstärkung B · I_B gilt nur, solange der Kollektorkreis so viel Strom überhaupt zulässt. Die Lampe lässt höchstens 97 mA zu – das ist das Dach. Steigt I_B darüber hinaus, bleibt I_C bei 97 mA: Sättigung.

Als **Schalter** nutzt man nur die beiden Enden. Ohne Basisstrom sperrt der Transistor (in diesem Modell fließt dann kein Kollektorstrom), mit reichlich Basisstrom ist er gesättigt und fast die ganze Spannung liegt an der Lampe. Beides sind stabile Zustände: Kleine Schwankungen von U_B ändern die Lampe nicht.

Das hat einen praktischen Vorteil: Wenig Verlustwärme. Bei U_B = 2 V (nicht gesättigt) fallen am Transistor 6 V − 55 mA · 60 Ω ≈ 2,7 V ab, das sind rund 148 mW Wärme. Gesättigt sind es nur 0,2 V · 97 mA ≈ 19 mW.

Der **Dämmerungsschalter** nutzt einen Spannungsteiler: Je größer der LDR-Widerstand, desto größer sein Anteil an den 6 V – die Basisspannung steigt im Dunkeln und schaltet die Lampe ein. Sobald der Knoten 0,7 V erreicht, leitet die Basis-Emitter-Strecke und hält ihn dort fest; deshalb bleibt er nie viel höher.`,
    zh: `npn 晶体管里有两个背靠背的 pn 结：发射极（n）、基极（p）、集电极（n）。你在基极和发射极之间加正向电压。从大约 0.7 V 起，电子从发射极流入基区。

因为基区**非常薄**，这些电子几乎全部穿过它到达集电极——集电极通过电池相对发射极为正。只有一小部分留在基区，形成基极电流。基极电流由**基极电阻** R_B 限制：基极–发射极是一个二极管，没有 R_B 时，电压只要比 0.7 V 高出零点几伏就会有非常大的电流，可能损坏晶体管。在实验里，基极电流中每有 1 个电子，集电极电流中就有 200 个。这个比值就是[[stromverstaerkung]] B。

重要的是：晶体管**不产生**能量。灯泡的能量来自 6 V 电池；基极电流只是决定“通道”开多大。可以这样比喻：水龙头上很小的力气就能控制一股很强的水流。

放大关系 B · I_B 只在集电极回路真的允许这么大电流时才成立。灯泡最多允许 97 mA——这是“天花板”。I_B 再增大，I_C 仍停在 97 mA：饱和。

作为**开关**，人们只用两个端点。没有基极电流时晶体管截止（在这个模型里集电极电流为零）；基极电流足够大时它饱和，几乎全部电压都加在灯泡上。两种都是稳定状态：U_B 的小波动不会改变灯泡。

这带来一个实际好处：发热很少。U_B = 2 V（未饱和）时，晶体管上降落 6 V − 55 mA · 60 Ω ≈ 2.7 V，产生约 148 mW 的热。饱和时只有 0.2 V · 97 mA ≈ 19 mW。

**暮光开关**利用分压器：LDR 的电阻越大，它在 6 V 中占的份额越大——黑暗中基极电压升高，把灯点亮。节点电压一达到 0.7 V，基极–发射极导通并把它钳在那里，所以它不会高出太多。`,
    en: `An npn transistor has two pn junctions back to back: emitter (n), base (p), collector (n). Between base and emitter you apply a voltage in the forward direction. From about 0.7 V electrons flow from the emitter into the base.

Because the base is **very thin**, almost all of these electrons get through it to the collector, which is positive relative to the emitter thanks to the battery. Only a small share stays in the base and forms the base current. The base current is limited by the **base resistor** R_B: the base–emitter path is a diode, and without R_B a voltage only a few tenths of a volt above 0.7 V would drive a very large current that could destroy the transistor. In the lab example, for 1 electron in the base current there are 200 in the collector current. This ratio is the [[stromverstaerkung]] B.

Important: the transistor does **not create** energy. The energy for the lamp comes from the 6 V battery; the base current only sets how far the "passage" is open. A comparison: a small effort at the tap controls a strong flow of water.

The amplification B · I_B holds only as long as the collector circuit allows that much current at all. The lamp allows at most 97 mA – that is the ceiling. If I_B rises further, I_C stays at 97 mA: saturation.

As a **switch** one uses only the two ends. Without base current the transistor blocks (in this model no collector current flows then); with plenty of base current it is saturated and almost the whole voltage is across the lamp. Both are stable states: small fluctuations of U_B do not change the lamp.

This has a practical advantage: little waste heat. At U_B = 2 V (not saturated) 6 V − 55 mA · 60 Ω ≈ 2.7 V drop across the transistor, about 148 mW of heat. Saturated it is only 0.2 V · 97 mA ≈ 19 mW.

The **twilight switch** uses a voltage divider: the larger the LDR resistance, the larger its share of the 6 V – the base voltage rises in the dark and switches the lamp on. As soon as the node reaches 0.7 V, the base–emitter path conducts and holds it there; that is why it never rises much higher.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen beschreiben den Transistor im Labor. Erst der Basisstrom über den Widerstand R_B, dann der Kollektorstrom mit der Stromverstärkung – begrenzt durch den Kollektorkreis.',
      zh: '两个公式描述实验中的晶体管。先由电阻 R_B 得到基极电流，再用电流放大系数得到集电极电流——并受集电极回路限制。',
      en: 'Two equations describe the transistor in the lab. First the base current through the resistor R_B, then the collector current with the current gain – limited by the collector circuit.'
    },
    eq: 'I_B = (U_B − U_BE) / R_B ;  I_C = B · I_B  (höchstens I_C,max = (U_Batt − U_CE,sat) / R_Lampe)',
    read: {
      de: 'Der Basisstrom ist die Spannung über R_B geteilt durch R_B. Der Kollektorstrom ist B mal Basisstrom, aber nie größer als der Wert, den Batterie und Lampe zulassen.',
      zh: '基极电流等于 R_B 上的电压除以 R_B。集电极电流等于 B 乘基极电流，但不会超过电池和灯泡所允许的值。',
      en: 'The base current is the voltage across R_B divided by R_B. The collector current is B times the base current, but never more than battery and lamp allow.'
    },
    symbols: [
      ['U_B', { de: 'Basisspannung in V (vor R_B)', zh: '基极电压，单位 V（R_B 之前）', en: 'base voltage in V (before R_B)' }],
      ['U_BE', { de: 'Spannung Basis–Emitter in V: hier 0,7 V', zh: '基极–发射极电压，单位 V：这里 0.7 V', en: 'base–emitter voltage in V: here 0.7 V' }],
      ['R_B', { de: 'Basiswiderstand in Ω: hier 4,7 kΩ', zh: '基极电阻，单位 Ω：这里 4.7 kΩ', en: 'base resistor in Ω: here 4.7 kΩ' }],
      ['B', { de: 'Stromverstärkung (ohne Einheit): hier 200', zh: '电流放大系数（无单位）：这里 200', en: 'current gain (no unit): here 200' }],
      ['U_CE,sat', { de: 'Spannung Kollektor–Emitter bei Sättigung in V: hier 0,2 V', zh: '饱和时集电极–发射极电压，单位 V：这里 0.2 V', en: 'collector–emitter voltage at saturation in V: here 0.2 V' }]
    ],
    example: {
      de: `**U_B = 2 V:** I_B = (2 V − 0,7 V) / 4,7 kΩ = 0,28 mA. I_C = 200 · 0,277 mA ≈ 55 mA. Das liegt unter 97 mA, also gilt die Verstärkung.

**U_B = 5 V:** I_B = 4,3 V / 4,7 kΩ = 0,91 mA, 200 · I_B = 183 mA. Zulässig sind aber nur I_C,max = 5,8 V / 60 Ω = 97 mA. Dann gilt I_C = 97 mA. Das Verhältnis I_C / I_B ist hier nur noch etwa 106, nicht 200.

**Dunkel im Dämmerungsschalter:** Der LDR hat 100 kΩ, der Knoten wäre bei 6 V · 100 / 110 = 5,45 V. Die 10 kΩ und 100 kΩ wirken für die Basis wie eine Quelle von 5,45 V mit dem Innenwiderstand 10 kΩ · 100 kΩ / 110 kΩ = 9,1 kΩ. Daher I_B = (5,45 V − 0,7 V) / 9,1 kΩ = 0,52 mA, 200 · I_B ≈ 105 mA, mehr als 97 mA: gesättigt.`,
      zh: `**U_B = 2 V：** I_B = (2 V − 0.7 V) / 4.7 kΩ = 0.28 mA。I_C = 200 × 0.277 mA ≈ 55 mA。这低于 97 mA，所以放大关系成立。

**U_B = 5 V：** I_B = 4.3 V / 4.7 kΩ = 0.91 mA，200 · I_B = 183 mA。但允许的只有 I_C,max = 5.8 V / 60 Ω = 97 mA。于是 I_C = 97 mA。此时 I_C / I_B 只有约 106，不是 200。

**暮光开关在黑暗中：** LDR 为 100 kΩ，节点（不接基极时）电压为 6 V · 100 / 110 = 5.45 V。对基极来说，10 kΩ 和 100 kΩ 相当于一个 5.45 V 的电源，内阻为 10 kΩ · 100 kΩ / 110 kΩ = 9.1 kΩ。因此 I_B = (5.45 V − 0.7 V) / 9.1 kΩ = 0.52 mA，200 · I_B ≈ 105 mA，大于 97 mA：饱和。`,
      en: `**U_B = 2 V:** I_B = (2 V − 0.7 V) / 4.7 kΩ = 0.28 mA. I_C = 200 × 0.277 mA ≈ 55 mA. That is below 97 mA, so the amplification holds.

**U_B = 5 V:** I_B = 4.3 V / 4.7 kΩ = 0.91 mA, 200 · I_B = 183 mA. But only I_C,max = 5.8 V / 60 Ω = 97 mA is allowed. So I_C = 97 mA. The ratio I_C / I_B is then only about 106, not 200.

**Dark in the twilight switch:** the LDR has 100 kΩ, the node (without the base connected) would be at 6 V · 100 / 110 = 5.45 V. For the base, the 10 kΩ and 100 kΩ act like a source of 5.45 V with an internal resistance of 10 kΩ · 100 kΩ / 110 kΩ = 9.1 kΩ. So I_B = (5.45 V − 0.7 V) / 9.1 kΩ = 0.52 mA, 200 · I_B ≈ 105 mA, more than 97 mA: saturated.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei U_B = 5 V fließen 183 mA, weil B = 200 ist.“', zh: '“U_B = 5 V 时有 183 mA，因为 B = 200。”', en: '"At U_B = 5 V, 183 mA flow, because B = 200."' },
      fix: {
        de: 'I_C = B · I_B gilt nur, solange der Kollektorkreis so viel Strom zulässt. Hier sind es höchstens 97 mA; darüber hinaus ist der Transistor gesättigt und I_C bleibt bei 97 mA.',
        zh: 'I_C = B · I_B 只在集电极回路允许这么大电流时才成立。这里最多 97 mA；超过之后晶体管饱和，I_C 保持 97 mA。',
        en: 'I_C = B · I_B holds only as long as the collector circuit allows that much current. Here it is at most 97 mA; beyond that the transistor is saturated and I_C stays at 97 mA.'
      }
    },
    {
      claim: { de: '„Der Transistor verstärkt, also erzeugt er Energie.“', zh: '“晶体管能放大，所以它产生能量。”', en: '"The transistor amplifies, so it creates energy."' },
      fix: {
        de: 'Die Energie kommt aus der Batterie im Kollektorkreis. Der kleine Basisstrom steuert nur, wie viel Strom dort fließt. Der Transistor wird dabei sogar selbst etwas warm.',
        zh: '能量来自集电极回路中的电池。很小的基极电流只控制那里流过多少电流。晶体管自己还会发一点热。',
        en: 'The energy comes from the battery in the collector circuit. The small base current only controls how much current flows there. The transistor itself even warms up a little.'
      }
    },
    {
      claim: { de: '„Bei Helligkeit leuchtet die Lampe nicht, weil der LDR dann einen hohen Widerstand hat.“', zh: '“明亮时灯泡不亮，是因为 LDR 此时电阻很大。”', en: '"In bright light the lamp is off because the LDR then has a high resistance."' },
      fix: {
        de: 'Es ist umgekehrt: Hell hat der LDR nur etwa 1 kΩ. Dann liegt der Basisknoten bei 0,55 V, unter 0,7 V, und es fließt kein Basisstrom. Erst der hohe LDR-Widerstand im Dunkeln hebt die Basisspannung an.',
        zh: '正好相反：明亮时 LDR 只有约 1 kΩ。基极节点于是只有 0.55 V，低于 0.7 V，没有基极电流。只有黑暗中 LDR 的大电阻才会抬高基极电压。',
        en: 'It is the other way round: in bright light the LDR has only about 1 kΩ. The base node is then at 0.55 V, below 0.7 V, and no base current flows. Only the high LDR resistance in the dark raises the base voltage.'
      }
    },
    {
      claim: { de: '„Der Basisstrom fließt durch die Lampe.“', zh: '“基极电流流过灯泡。”', en: '"The base current flows through the lamp."' },
      fix: {
        de: 'Es sind zwei getrennte Stromkreise. Der Basisstrom geht durch R_B und die Basis zum Emitter, der Kollektorstrom durch Batterie, Lampe und Kollektor zum Emitter. Beide treffen sich erst im Emitter.',
        zh: '这是两个分开的回路。基极电流经过 R_B 和基极流向发射极；集电极电流经过电池、灯泡和集电极流向发射极。两者只在发射极汇合。',
        en: 'There are two separate circuits. The base current goes through R_B and the base to the emitter; the collector current goes through battery, lamp and collector to the emitter. They meet only in the emitter.'
      }
    }
  ],
  life: {
    de: `**Mikrocontroller:** Ein Ausgang eines kleinen Mikrocontrollers liefert nur wenige Milliampere. Ein Transistor als Schalter schaltet damit größere Ströme, etwa für ein Relais, einen kleinen Motor oder einen LED-Streifen. Meist steht dabei ein Widerstand zwischen Ausgang und Basis, genau wie R_B im Labor.

**Dämmerungsschalter:** In Nachtlichtern und automatischen Lampen sitzt ein Fotowiderstand oder ein ähnlicher Lichtsensor in einer solchen Schaltung. Echte Geräte sind meist aufwendiger gebaut als im Labor, damit sie nicht flackern, wenn es gerade dämmert.

**Computer:** Ein Prozessor enthält Milliarden winziger Transistoren, die nichts anderes tun als schalten: an oder aus, 1 oder 0. Meist sind es dort Feldeffekttransistoren, eine verwandte Bauart, doch das Prinzip „ein kleines Signal schaltet einen Strom“ ist dasselbe.

Aus solchen Schaltern baut man auch Logikgatter. In der nächsten Lektion geht es um ein anderes Thema: Spule und Kondensator im Wechselstromkreis.`,
    zh: `**单片机：** 小型单片机的输出口只能提供几毫安。用晶体管作开关，就能用它控制更大的电流，例如继电器、小电动机或 LED 灯带。输出口和基极之间通常串一个电阻，就像实验中的 R_B。

**暮光开关：** 小夜灯和自动灯里，光敏电阻或类似的光传感器就装在这样的电路中。真实的设备通常比实验里复杂，以免在天色刚好变暗时闪烁。

**计算机：** 处理器里有数十亿个微小的晶体管，它们只做一件事：开或关，1 或 0。那里多数是场效应晶体管，是一种相关的类型，但“小信号控制电流通断”的原理相同。

用这样的开关还能搭出逻辑门。下一课讲另一个主题：交流电路中的线圈与电容器。`,
    en: `**Microcontrollers:** An output pin of a small microcontroller delivers only a few milliamperes. A transistor as a switch lets it control larger currents, for example for a relay, a small motor or an LED strip. Usually a resistor sits between pin and base, just like R_B in the lab.

**Twilight switch:** In night lights and automatic lamps a photoresistor or a similar light sensor sits in such a circuit. Real devices are usually built in a more elaborate way than in the lab, so that they do not flicker when it is just getting dark.

**Computers:** A processor contains billions of tiny transistors that do nothing but switch: on or off, 1 or 0. There they are mostly field-effect transistors, a related type, but the principle "a small signal switches a current" is the same.

Logic gates can also be built from such switches. The next lesson turns to another topic: Coil and capacitor in AC circuits.`
  },
  quiz: [
    {
      q: { de: 'Ein Transistor mit B = 100 steuert eine Lampe an 9 V; die Lampe hat 88 Ω, am durchgeschalteten Transistor bleiben 0,2 V. Es fließt I_B = 2 mA. Wie groß ist I_C?', zh: '一个 B = 100 的晶体管控制接在 9 V 上的灯泡；灯泡为 88 Ω，导通的晶体管上剩 0.2 V。I_B = 2 mA。I_C 是多少？', en: 'A transistor with B = 100 controls a lamp on 9 V; the lamp has 88 Ω, and 0.2 V remain across the switched-on transistor. I_B = 2 mA flows. What is I_C?' },
      options: [
        { de: '100 mA', zh: '100 mA', en: '100 mA' },
        { de: '200 mA', zh: '200 mA', en: '200 mA' },
        { de: '2 mA', zh: '2 mA', en: '2 mA' },
        { de: '0,02 mA', zh: '0.02 mA', en: '0.02 mA' }
      ],
      answer: 0,
      explain: { de: 'B · I_B = 200 mA wäre möglich, der Lampenkreis lässt aber nur (9 V − 0,2 V) / 88 Ω = 100 mA zu. Der Transistor ist gesättigt, I_C = 100 mA.', zh: 'B · I_B = 200 mA 本来可能，但灯泡回路只允许 (9 V − 0.2 V) / 88 Ω = 100 mA。晶体管饱和，I_C = 100 mA。', en: 'B · I_B = 200 mA would be possible, but the lamp circuit allows only (9 V − 0.2 V) / 88 Ω = 100 mA. The transistor is saturated, I_C = 100 mA.' }
    },
    {
      q: { de: 'Im Labor (R_B = 4,7 kΩ, B = 200, Lampenkreis erlaubt höchstens 97 mA) wird U_B = 4 V eingestellt. Wie groß ist I_C?', zh: '在实验中（R_B = 4.7 kΩ，B = 200，灯泡回路最多允许 97 mA）调到 U_B = 4 V。I_C 是多少？', en: 'In the lab (R_B = 4.7 kΩ, B = 200, lamp circuit allows at most 97 mA) U_B = 4 V is set. What is I_C?' },
      options: [
        { de: 'Etwa 97 mA', zh: '约 97 mA', en: 'About 97 mA' },
        { de: 'Etwa 140 mA', zh: '约 140 mA', en: 'About 140 mA' },
        { de: 'Etwa 0,7 mA', zh: '约 0.7 mA', en: 'About 0.7 mA' },
        { de: 'Etwa 19 mA', zh: '约 19 mA', en: 'About 19 mA' }
      ],
      answer: 0,
      explain: { de: 'I_B = (4 V − 0,7 V) / 4,7 kΩ = 0,70 mA, also 200 · I_B ≈ 140 mA. Das übersteigt 97 mA, daher ist der Transistor gesättigt (Sättigung beginnt schon bei U_B ≈ 3 V).', zh: 'I_B = (4 V − 0.7 V) / 4.7 kΩ = 0.70 mA，所以 200 · I_B ≈ 140 mA。这超过 97 mA，因此晶体管饱和（饱和从 U_B ≈ 3 V 就开始了）。', en: 'I_B = (4 V − 0.7 V) / 4.7 kΩ = 0.70 mA, so 200 · I_B ≈ 140 mA. That exceeds 97 mA, so the transistor is saturated (saturation already begins at U_B ≈ 3 V).' }
    },
    {
      q: { de: 'Ein Transistor soll mit U_B = 5,7 V angesteuert werden und einen Basisstrom I_B = 1 mA bekommen (U_BE = 0,7 V). Welcher Basiswiderstand R_B passt?', zh: '用 U_B = 5.7 V 驱动晶体管，要得到基极电流 I_B = 1 mA（U_BE = 0.7 V）。应选多大的基极电阻 R_B？', en: 'A transistor is driven with U_B = 5.7 V and is to get a base current I_B = 1 mA (U_BE = 0.7 V). Which base resistor R_B fits?' },
      options: [
        { de: '5 kΩ', zh: '5 kΩ', en: '5 kΩ' },
        { de: '5,7 kΩ', zh: '5.7 kΩ', en: '5.7 kΩ' },
        { de: '0,5 kΩ', zh: '0.5 kΩ', en: '0.5 kΩ' },
        { de: '50 kΩ', zh: '50 kΩ', en: '50 kΩ' }
      ],
      answer: 0,
      explain: { de: 'Über R_B liegen 5,7 V − 0,7 V = 5 V. R_B = 5 V / 1 mA = 5 kΩ. 5,7 kΩ hätte man bei Vergessen der 0,7 V berechnet.', zh: 'R_B 上的电压为 5.7 V − 0.7 V = 5 V。R_B = 5 V / 1 mA = 5 kΩ。5.7 kΩ 是忘了减去 0.7 V 的结果。', en: 'Across R_B there are 5.7 V − 0.7 V = 5 V. R_B = 5 V / 1 mA = 5 kΩ. 5.7 kΩ results from forgetting the 0.7 V.' }
    }
  ],
  ledger: [
    { v: 0.064, calc: () => Math.round((1 - 0.7) / 4700 * 1e6) / 1000, note: 'I_B at U_B = 1 V in mA' },
    { v: 13, calc: () => Math.round(200 * (1 - 0.7) / 4700 * 1e3), note: 'I_C at U_B = 1 V as the lab displays it (mA, 0 decimals)' },
    { v: 12.8, calc: () => Math.round(200 * (1 - 0.7) / 4700 * 1e4) / 10, note: 'I_C at U_B = 1 V in mA' },
    { v: 0.28, calc: () => Math.round((2 - 0.7) / 4700 * 1e5) / 100, note: 'I_B at U_B = 2 V in mA' },
    { v: 0.277, calc: () => Math.round((2 - 0.7) / 4700 * 1e6) / 1000, note: 'I_B at U_B = 2 V in mA (3 decimals)' },
    { v: 55, calc: () => Math.round(200 * (2 - 0.7) / 4700 * 1e3), note: 'I_C at U_B = 2 V in mA' },
    { v: 0.91, calc: () => Math.round((5 - 0.7) / 4700 * 1e5) / 100, note: 'I_B at U_B = 5 V in mA' },
    { v: 183, calc: () => Math.round(200 * (5 - 0.7) / 4700 * 1e3), note: '200 · I_B at U_B = 5 V in mA' },
    { v: 97, calc: () => Math.round((6 - 0.2) / 60 * 1e3), note: 'I_C,max in mA' },
    { v: 0.48, calc: () => Math.round((6 - 0.2) / 60 / 200 * 1e5) / 100, note: 'I_B at saturation onset in mA' },
    { v: 3, calc: () => Math.round(0.7 + (6 - 0.2) / 60 / 200 * 4700), note: 'U_B at saturation onset in V (about)' },
    { v: 0.55, calc: () => Math.round(6 * 1 / 11 * 100) / 100, note: 'base node bright in V' },
    { v: 0.46, calc: () => Math.round((6 * 10 / 20 - 0.7) / 5000 * 1e5) / 100, note: 'I_B dusk in mA' },
    { v: 92, calc: () => Math.round(200 * (6 * 10 / 20 - 0.7) / 5000 * 1e3), note: 'I_C dusk in mA' },
    { v: 148, calc: () => Math.round((6 - 200 * 1.3 / 4700 * 60) * 200 * 1.3 / 4700 * 1e3), note: 'transistor heat at U_B = 2 V in mW' },
    { v: 2.7, calc: () => Math.round((6 - 200 * 1.3 / 4700 * 60) * 10) / 10, note: 'U_CE at U_B = 2 V in V' },
    { v: 19, calc: () => Math.round(0.2 * 5.8 / 60 * 1e3), note: 'transistor heat saturated in mW' },
    { v: 106, calc: () => Math.round((5.8 / 60) / ((5 - 0.7) / 4700)), note: 'I_C / I_B at U_B = 5 V' },
    { v: 5.45, calc: () => Math.round(6 * 100 / 110 * 100) / 100, note: 'open node dark in V' },
    { v: 9.1, calc: () => Math.round(10 * 100 / 110 * 10) / 10, note: 'source resistance dark in kΩ' },
    { v: 0.52, calc: () => Math.round((6 * 100 / 110 - 0.7) / (10000 * 100000 / 110000) * 1e5) / 100, note: 'I_B dark in mA' },
    { v: 105, calc: () => Math.round(200 * (6 * 100 / 110 - 0.7) / (10000 * 100000 / 110000) * 1e3), note: '200 · I_B dark in mA' },
    { v: 100, calc: () => Math.round((9 - 0.2) / 88 * 1e3), note: 'quiz 1 limit in mA' },
    { v: 0.70, calc: () => Math.round((4 - 0.7) / 4700 * 1e5) / 100, note: 'quiz 2 I_B in mA' },
    { v: 140, calc: () => Math.round(200 * (4 - 0.7) / 4700 * 1e3), note: 'quiz 2 200 · I_B in mA' },
    { v: 0.3, calc: () => Math.round((1 - 0.7) * 10) / 10, note: 'voltage across R_B at 1 V' },
    { v: 4.3, calc: () => Math.round((5 - 0.7) * 10) / 10, note: 'voltage across R_B at 5 V' },
    { v: 5.8, calc: () => Math.round((6 - 0.2) * 10) / 10, note: 'voltage across lamp at saturation' },
    { v: 5, calc: () => 5.7 - 0.7, note: 'quiz 3 voltage across R_B in V' }
  ]
});
