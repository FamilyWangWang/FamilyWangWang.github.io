/* E-B09 · Wissen: Schutzleiter und FI-Schalter / 保护地线与漏电保护器 / Protective earth and RCD */
Lab.deep({
  id: 'E-B09',
  lead: {
    de: 'Wenn ein Außenleiter das Metallgehäuse berührt, steht das Gehäuse unter 230 V – lebensgefährlich für jeden, der es anfasst. Der [[schutzleiter|Schutzleiter]] sorgt dafür, dass dann sofort die [[sicherung|Sicherung]] auslöst; der [[fi_schalter|FI-Schalter]] schaltet ab, sobald Strom einen falschen Weg nimmt, zum Beispiel durch einen Menschen.',
    zh: '如果火线碰到金属外壳，外壳就带上 230 V 电压——谁摸到都有生命危险。[[schutzleiter]]使[[sicherung]]在这时立刻断开；[[fi_schalter]]则在电流走错路径（例如流过人体）时马上断电。',
    en: 'If a live wire touches a metal housing, the housing is at 230 V – life-threatening for anyone who touches it. The [[schutzleiter|protective earth]] makes the [[sicherung|fuse]] trip at once; the [[fi_schalter|RCD]] switches off as soon as current takes a wrong path, for example through a person.'
  },
  seen: {
    de: `Im ersten Bild war alles in Ordnung: Der Strom floss über L ins Gerät und über N zurück, das Gehäuse hatte 0 V, durch den Schutzleiter floss nichts.

Dann hast du den Defekt ausgelöst, bei einem alten Gerät **ohne** Schutzleiter, das eine Person festhielt. Der Außenleiter berührte das Gehäuse, es hatte 230 V gegen Erde. Das Labor zeigt den Strom durch den Körper: etwa 230 mA. Schon ab etwa 50 mA kann das Herz aus dem Takt geraten. Die Sicherung (z. B. 16 A) reagierte nicht.

Danach hast du den Schutzleiter angeschlossen: Sofort floss ein großer Strom zur Erde, die Sicherung löste aus, das Gehäuse hatte 0 V.

Zuletzt hast du den FI-Schalter **statt** des Schutzleiters eingebaut:

<table><tr><th>Aufbau</th><th>Was das Labor zeigt</th></tr><tr><td>Defekt, ohne Schutzleiter, mit FI, niemand fasst an</td><td>Gehäuse 230 V, nichts schaltet ab</td></tr><tr><td>derselbe Aufbau, Person fasst an</td><td>FI schaltet in weniger als 0,03 s ab, ein kurzer Schlag</td></tr></table>

Solange niemand das Gehäuse berührte, floss kein Fehlerstrom, und der FI-Schalter konnte nichts bemerken.`,
    zh: `第一幅图里一切正常：电流经火线 L 流入电器，再经零线 N 流回。外壳是 0 V，保护地线里没有电流。

然后你让故障发生，对象是一台**没有**保护地线、有人握着的旧电器。火线碰到了外壳，外壳对地有 230 V。实验室显示了流过人体的电流：约 230 mA。大约 50 mA 起，心脏就可能失常。保险丝（例如 16 A）毫无反应。

接着你接上了保护地线。这时很大的电流立刻经它流入大地，保险丝断开，电器断电，外壳为 0 V。

最后你装上了漏电保护器，**代替**保护地线：

<table><tr><th>设置</th><th>实验室显示</th></tr><tr><td>有故障，无保护地线，有漏电保护器，没人摸</td><td>外壳 230 V，没有任何装置断电</td></tr><tr><td>同样的设置，有人摸外壳</td><td>漏电保护器在 0.03 s 内断电，被电一下</td></tr></table>

只要没人碰外壳，就没有故障电流，漏电保护器也就发现不了任何异常。`,
    en: `In the first picture everything was fine: the current flowed into the appliance through the live wire L and back through the neutral wire N. The housing was at 0 V, and nothing flowed through the protective earth.

Then you triggered the fault, on an old appliance **without** protective earth that a person was holding. The live wire touched the housing, and the housing was at 230 V to earth. The lab shows the current through the body: about 230 mA. From about 50 mA the heart can lose its rhythm. The fuse (e.g. 16 A) did not react.

Next you connected the protective earth. Now a large current flowed through it to earth at once, the fuse tripped, the appliance was dead and the housing was at 0 V.

Finally you installed the RCD **instead of** the protective earth:

<table><tr><th>Set-up</th><th>What the lab shows</th></tr><tr><td>fault, no protective earth, with RCD, nobody touches</td><td>housing 230 V, nothing switches off</td></tr><tr><td>same set-up, person touches</td><td>RCD switches off in less than 0.03 s, a brief shock</td></tr></table>

As long as nobody touched the housing, no fault current flowed, so the RCD had nothing to notice.`
  },
  why: {
    de: `Strom fließt dort, wo er einen geschlossenen Weg findet. Wer das Gehäuse unter Spannung anfasst und auf dem Boden steht, ist Teil dieses Weges. Das Labor zeigt nur den Strom: etwa 230 mA. Daraus kannst du den Widerstand des Körpers **berechnen**: R = U : I = 230 V : 0,23 A = 1000 Ω. Das ist ein runder Modellwert; wirklich hängt er stark davon ab, ob die Haut trocken oder nass ist. 230 mA sind viel zu wenig für eine 16-A-Sicherung. Sie schützt die **Leitungen** vor Überhitzung, nicht den Menschen.

**Der Schutzleiter** gibt dem Strom einen besseren Weg. Er ist ein sehr kleiner Widerstand zwischen Gehäuse und Erde. Berührt der Außenleiter das Gehäuse, fließt über ihn sofort ein sehr großer Strom, wie bei einem [[kurzschluss|Kurzschluss]]. Das ist gewollt: Die Sicherung löst aus und trennt das Gerät vom Netz, sofern der Schutzleiter richtig angeschlossen ist. Im Normalbetrieb fließt durch ihn nichts, deshalb merkst du ihn nicht.

**Der FI-Schalter** arbeitet anders. Er vergleicht den Strom in L mit dem Strom in N. Beide müssen gleich groß sein, denn was hineinfließt, muss zurückkommen. Fehlen spätestens bei 30 mA, fließen sie irgendwo anders ab, etwa durch einen Menschen, und er schaltet ab. Im Labor dauert das weniger als 0,03 s. Ein echter FI-Schalter darf bei 30 mA bis zu 0,3 s brauchen; je größer der Fehlerstrom, desto schneller.

Beide ergänzen sich. Der FI-Schalter braucht einen Fehlerstrom, also einen Weg zur Erde. Ohne Schutzleiter entsteht dieser Weg erst, wenn jemand das Gehäuse anfasst. Der Schutzleiter verhindert, dass das Gehäuse überhaupt gefährlich wird.`,
    zh: `电流总是流经能形成闭合回路的地方。如果有人站在地上、摸到带电的外壳，他就成了这条回路的一部分。实验室只显示电流：约 230 mA。由此可以**算出**人体电阻：R = U : I = 230 V : 0.23 A = 1000 Ω。这是一个取整的模型值；实际上它变化很大，例如皮肤干燥还是潮湿。230 mA 对 16 A 的保险丝来说太小了。保险丝保护的是**导线**，防止过热，不是保护人。

**保护地线**给电流提供了一条更好的路。它是外壳与大地之间一个很小的电阻。火线碰到外壳时，很大的电流立刻经它流走，就像[[kurzschluss]]一样。这里正是我们想要的，因为保险丝因此断开，使电器与电网断开。这只有在保护地线接好时才行。正常工作时保护地线里什么电流也没有，所以你察觉不到它。

**漏电保护器**的工作方式不同。它比较 L 中的电流和 N 中的电流。两者必须相等，因为流进去的必须流回来。如果最迟少了 30 mA，说明这部分电流从别处流走了，比如流过人体，它就断电。在实验室里这不到 0.03 s；真实的漏电保护器在 30 mA 时最多可用 0.3 s，故障电流越大，动作越快。

两种保护措施互为补充。漏电保护器需要故障电流，也就是需要一条通向大地的路。没有保护地线时，这条路要等到有人摸外壳才出现。保护地线则从一开始就防止外壳变得危险。`,
    en: `Current always flows where it finds a closed path. If a person touches the live housing while standing on the ground, they become part of that path. The lab only shows the current: about 230 mA. From it you can **calculate** the body's resistance: R = U : I = 230 V : 0.23 A = 1000 Ω. That is a rounded model value; in reality it varies a lot, for example with dry or wet skin. 230 mA is far too little for a 16 A fuse. It protects the **wires** from overheating, not people.

**The protective earth** gives the current a better path. It is a very small resistance between housing and earth. If the live wire touches the housing, a very large current flows through it at once, like a [[kurzschluss|short circuit]]. Here that is wanted, because the fuse trips and disconnects the appliance from the mains. This only works if the protective earth is properly connected. In normal operation nothing flows through the protective earth, which is why you never notice it.

**The RCD** works differently. It compares the current in L with the current in N. They must be equal, because what flows in must come back. If 30 mA at the latest is missing, it is flowing away somewhere else, for example through a person, and the RCD switches off. In the lab that takes less than 0.03 s; a real RCD may take up to 0.3 s at 30 mA, and the larger the fault current, the faster it trips.

The two protections complement each other. The RCD needs a fault current, that is, a path to earth. Without protective earth that path only appears when someone touches the housing. The protective earth prevents the housing from becoming dangerous in the first place.`
  },
  mistakes: [
    {
      claim: { de: '„Die Sicherung schützt mich vor einem Stromschlag.“', zh: '“保险丝能保护我不被电击。”', en: '"The fuse protects me from an electric shock."' },
      fix: {
        de: 'Eine 16-A-Sicherung löst erst bei einem viel größeren Strom aus. Durch den Körper fließen nur etwa 230 mA, und schon ab etwa 50 mA wird es gefährlich. Die Sicherung schützt die Leitungen, Menschen schützen Schutzleiter und FI-Schalter.',
        zh: '16 A 的保险丝要在大得多的电流下才会断开。流过人体的只有约 230 mA，而大约 50 mA 起就可能有危险。保险丝保护的是导线，保护人的是保护地线和漏电保护器。',
        en: 'A 16 A fuse only trips at a much larger current. Only about 230 mA flow through the body, and from about 50 mA it can already be dangerous. The fuse protects the wires. People are protected by the protective earth and the RCD.'
      }
    },
    {
      claim: { de: '„Der Schutzleiter ist überflüssig, solange das Gerät läuft.“', zh: '“只要电器能正常工作，保护地线就是多余的。”', en: '"The protective earth is unnecessary as long as the appliance works."' },
      fix: {
        de: 'Im Normalbetrieb fließt durch ihn tatsächlich nichts, und das Gerät läuft auch ohne ihn. Sein Nutzen zeigt sich erst beim Defekt: Ohne Schutzleiter hat das Gehäuse dann 230 V, und nichts schaltet ab.',
        zh: '正常工作时，保护地线里确实没有电流，没有它电器也能运行。它的作用只在故障时才显现：没有保护地线，外壳就带 230 V，而且没有任何装置断电。',
        en: 'In normal operation nothing does flow through it, and the appliance runs without it. Its use only shows in a fault: without protective earth the housing is then at 230 V and nothing switches off.'
      }
    },
    {
      claim: { de: '„Mit FI-Schalter ist das Gehäuse sofort spannungsfrei.“', zh: '“有漏电保护器，外壳马上就不带电了。”', en: '"With an RCD the housing is dead at once."' },
      fix: {
        de: 'Der FI-Schalter reagiert nur auf einen Fehlerstrom. Ohne Schutzleiter und ohne Berührung fließt keiner, und das Gehäuse bleibt unter 230 V, bis jemand es anfasst. Dann schaltet er ab (im Labor in weniger als 0,03 s), aber ein kurzer Schlag bleibt.',
        zh: '漏电保护器只对故障电流起反应。没有保护地线、也没人触摸时，不会有故障电流，外壳会一直带 230 V，直到有人去摸。这时它才会断电（实验室中不到 0.03 s），但还是会被电一下。',
        en: 'The RCD only reacts to a fault current. Without protective earth and without anyone touching, none flows, and the housing stays at 230 V until someone touches it. Then it does switch off (in the lab in less than 0.03 s), but a brief shock remains.'
      }
    }
  ],
  life: {
    de: `**Steckdose:** Bei der Schutzkontakt-Steckdose berühren die Metallbügel am Rand die Seitenkontakte des Steckers und sind mit dem grün-gelben Schutzleiter verbunden. So wird das Metallgehäuse zum Beispiel einer Waschmaschine geerdet. Flache Stecker gehören zu doppelt isolierten Geräten, die keinen Schutzleiter brauchen.

**Sicherungskasten:** Dort sitzt der FI-Schalter, meist mit einer Prüftaste. Die Taste erzeugt künstlich einen kleinen Fehlerstrom, und der Schalter muss auslösen.

**Merksatz:** Die Sicherung schützt die Leitungen, Schutzleiter und FI-Schalter schützen Menschen. Wie Spannung und Stromstärke zur Leistung eines Geräts zusammenhängen, klärt die nächste Lektion: „Elektrische Leistung und Energie“.`,
    zh: `**插座：** 带保护接点的插座边缘的金属夹片接触插头侧面的触点，并与黄绿色的保护地线相连。这样，例如洗衣机的金属外壳就接了地。扁平的无接地插头属于双重绝缘的电器，不需要保护地线。

**配电箱：** 漏电保护器就装在那里，通常带一个测试按钮。按下它会人为制造一个很小的故障电流，保护器必须随之动作。

**记住：** 保险丝保护导线，保护地线和漏电保护器保护人。电压和电流如何决定电器的功率，下一课“电功率与电能”会讲。`,
    en: `**Socket:** in an earthing-contact socket the metal clips at the edge touch the side contacts of the plug and are connected to the green-yellow protective earth. This earths the metal housing of, for example, a washing machine. Flat plugs without earthing contact belong to double-insulated appliances; they need no protective earth.

**Fuse box:** that is where the RCD sits, usually with a test button. Pressing it creates a small fault current on purpose, and the switch must trip.

**Rule of thumb:** the fuse protects the wires; the protective earth and the RCD protect people. How voltage and current give an appliance its power is the topic of the next lesson: "Electric power and energy".`
  },
  quiz: [
    {
      q: { de: 'Ein Gerät mit Metallgehäuse hat einen richtig angeschlossenen Schutzleiter. Der Außenleiter berührt das Gehäuse, die Sicherung ist intakt. Was geschieht?', zh: '一台金属外壳的电器正确接有保护地线。火线碰到了外壳，保险丝完好。会发生什么？', en: 'An appliance with a metal housing has a properly connected protective earth. The live wire touches the housing; the fuse is intact. What happens?' },
      options: [
        { de: 'Ein großer Strom fließt über den Schutzleiter, die Sicherung löst aus.', zh: '很大的电流经保护地线流走，保险丝断开。', en: 'A large current flows through the protective earth and the fuse trips.' },
        { de: 'Das Gehäuse bleibt unter 230 V, nichts passiert.', zh: '外壳一直带 230 V，什么也不发生。', en: 'The housing stays at 230 V and nothing happens.' },
        { de: 'Es fließt kein Strom, weil der Schutzleiter ein Isolator ist.', zh: '没有电流，因为保护地线是绝缘体。', en: 'No current flows, because the protective earth is an insulator.' }
      ],
      answer: 0,
      explain: { de: 'Der Schutzleiter ist ein sehr kleiner Widerstand zur Erde. Es fließt ein großer Strom wie bei einem Kurzschluss, und die Sicherung trennt das Gerät vom Netz.', zh: '保护地线是通向大地的很小的电阻。很大的电流像短路一样流过，保险丝使电器与电网断开。', en: 'The protective earth is a very small resistance to earth. A large current flows as in a short circuit, and the fuse disconnects the appliance from the mains.' }
    },
    {
      q: { de: 'Ein Gerät hat einen Defekt, keinen Schutzleiter, aber einen FI-Schalter. Niemand berührt das Gehäuse, einen anderen Weg zur Erde gibt es nicht. Wie ist der Zustand?', zh: '一台电器有故障，没有保护地线，但装有漏电保护器。没人碰外壳，也没有别的通向大地的路。现在是什么状态？', en: 'An appliance has a fault, no protective earth, but an RCD. Nobody touches the housing and there is no other path to earth. What is the state?' },
      options: [
        { de: 'Das Gehäuse hat 230 V, und nichts schaltet ab.', zh: '外壳有 230 V，没有任何装置断电。', en: 'The housing is at 230 V and nothing switches off.' },
        { de: 'Der FI-Schalter hat abgeschaltet, das Gehäuse hat 0 V.', zh: '漏电保护器已断电，外壳为 0 V。', en: 'The RCD has switched off; the housing is at 0 V.' },
        { de: 'Die Sicherung hat ausgelöst.', zh: '保险丝已断开。', en: 'The fuse has tripped.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Berührung und ohne Schutzleiter gibt es keinen Weg zur Erde, also keinen Fehlerstrom. Der FI-Schalter hat nichts zu vergleichen. Erst wenn jemand das Gehäuse anfasst, schaltet er ab.', zh: '没人碰、又没有保护地线，就没有通向大地的路，也就没有故障电流。漏电保护器无从比较。直到有人摸外壳，它才会断电。', en: 'With no touch and no protective earth there is no path to earth, so no fault current. The RCD has nothing to compare. Only when someone touches the housing does it switch off.' }
    },
    {
      q: { de: 'Warum löst eine 16-A-Sicherung nicht aus, wenn durch einen Menschen etwa 230 mA fließen?', zh: '人体里流过约 230 mA 时，为什么 16 A 的保险丝不会断开？', en: 'Why does a 16 A fuse not trip when about 230 mA flow through a person?' },
      options: [
        { de: '230 mA ist viel weniger als 16 A, aber für Menschen gefährlich.', zh: '230 mA 远小于 16 A，但对人有危险。', en: '230 mA is far less than 16 A, but dangerous for humans.' },
        { de: '230 mA ist mehr als 16 A.', zh: '230 mA 大于 16 A。', en: '230 mA is more than 16 A.' },
        { de: 'Die Sicherung erkennt nur Strom durch den Neutralleiter.', zh: '保险丝只能检测零线中的电流。', en: 'The fuse only detects current in the neutral wire.' }
      ],
      answer: 0,
      explain: { de: '230 mA = 0,23 A, das ist nur etwa der siebzigste Teil von 16 A. Die Sicherung bleibt also ruhig, obwohl das Herz schon in Gefahr ist.', zh: '230 mA = 0.23 A，只有 16 A 的大约七十分之一。保险丝因此毫无动静，而心脏已经有危险了。', en: '230 mA = 0.23 A, only about a seventieth of 16 A. So the fuse stays quiet although the heart is already in danger.' }
    }
  ],
  ledger: [
    { v: 230, calc: () => 230, note: 'mains voltage in V (given by the lab)' },
    { v: 230, calc: () => 230 / 1000 * 1000, note: 'body current in mA at 230 V, about 1000 Ω (sim: 230 mA)' },
    { v: 1000, calc: () => 230 / 0.23, note: 'body resistance in Ω implied by 230 V and 230 mA' },
    { v: 0.23, calc: () => 230 / 1000, note: '230 mA in A' },
    { v: 70, calc: () => Math.round(16 / 0.23), approx: true, note: '16 A / 0.23 A ≈ 70' }
  ]
});
