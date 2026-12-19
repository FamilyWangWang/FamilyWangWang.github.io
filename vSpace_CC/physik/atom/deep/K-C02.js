/* K-C02 · Wissen: Radioaktive Strahlung / 放射性射线 / Radioactive radiation */
Lab.deep({
  id: 'K-C02',
  lead: {
    de: 'Instabile Atomkerne wandeln sich von selbst um und senden dabei [[ionisierende_strahlung]] aus: [[alphastrahlung|α-Strahlung]], [[betastrahlung|β-Strahlung]] oder [[gammastrahlung|γ-Strahlung]]. Die drei Arten unterscheiden sich in Ladung und Teilchen – und vor allem darin, **wie leicht ein Stoff sie aufhält**. Genau das hast du mit dem Zählrohr gemessen.',
    zh: '不稳定的原子核会自发转变，同时放出[[ionisierende_strahlung]]：[[alphastrahlung|α 射线]]、[[betastrahlung|β 射线]]或[[gammastrahlung|γ 射线]]。这三种射线的电荷和粒子不同，更重要的是：**物质挡住它们的难易程度不同**。你用计数管测量的正是这一点。',
    en: 'Unstable atomic nuclei change by themselves and send out [[ionisierende_strahlung|ionising radiation]]: [[alphastrahlung|α radiation]], [[betastrahlung|β radiation]] or [[gammastrahlung|γ radiation]]. The three kinds differ in charge and particle – and above all in **how easily matter stops them**. That is exactly what you measured with the counter tube.'
  },
  seen: {
    de: `Zuerst lag **kein** Präparat in der Nähe, und das [[zaehlrohr]] zählte trotzdem etwa 20 Impulse in 60 s. Das ist der [[nulleffekt]]. Er gehört zu jeder Messung dazu; die Zahl schwankt von Minute zu Minute ein wenig, weil die Zerfälle zufällig geschehen.

Dann kam das **Sr-90-Präparat** (β-Strahler) in 4 cm Abstand. Im Mittel zählst du hier etwa 770 Impulse pro Minute, die Einzelwerte streuen um diesen Wert. Mit einem Blatt Papier sind es nur etwas weniger (im Mittel etwa 730), mit 5 mm Aluminium bleibt nur der Nulleffekt übrig.

Beim **Am-241-Präparat** (α-Strahler, seine schwache γ-Strahlung lassen wir außer Acht) zählst du in 3 cm Abstand über 1000 Impulse. Legst du ein Blatt Papier dazwischen, bleibt nur der Nulleffekt. Und auch ohne Papier misst du in 6 cm Abstand nur den Nulleffekt: Die α-Teilchen kommen in Luft nur wenige Zentimeter weit.

Zuletzt das **Co-60-Präparat** (γ-Strahler) in 4 cm Abstand:

<table><tr><th>Absorber</th><th>Impulse in 60 s (im Mittel)</th></tr><tr><td>keiner</td><td>etwa 320</td></tr><tr><td>5 mm Aluminium</td><td>kaum weniger</td></tr><tr><td>10 mm Blei</td><td>etwa 190</td></tr></table>

Zieht man jedes Mal den Nulleffekt ab, bleiben ohne Absorber etwa 300 Impulse und hinter 10 mm Blei etwa 170 – also etwa die Hälfte. Ganz verschwunden ist die γ-Strahlung nicht.`,
    zh: `一开始附近**没有**放射源，[[zaehlrohr]]在 60 s 内仍然数到大约 20 个脉冲。这就是[[nulleffekt]]。每次测量都要考虑它；这个数每分钟会略有起伏，因为衰变是随机发生的。

然后把 **Sr-90 放射源**（β 放射源）放在 4 cm 处。这里平均每分钟大约数到 770 个脉冲，单次的数值在这个值附近波动。中间放一张纸，只是略微减少（平均约 730 个）；放 5 mm 铝板后，只剩下本底计数。

**Am-241 放射源**（α 放射源，它微弱的 γ 射线我们不考虑）在 3 cm 处你数到超过 1000 个脉冲。中间放一张纸，只剩下本底计数。不放纸，在 6 cm 处也只测到本底计数：α 粒子在空气中只能飞几厘米。

最后是 **Co-60 放射源**（γ 放射源），距离 4 cm：

<table><tr><th>吸收体</th><th>60 s 内的脉冲数（平均）</th></tr><tr><td>无</td><td>约 320</td></tr><tr><td>5 mm 铝</td><td>几乎不变</td></tr><tr><td>10 mm 铅</td><td>约 190</td></tr></table>

每次都减去本底计数，则无吸收体时约剩 300 个脉冲，10 mm 铅板后约剩 170 个——大约一半。γ 射线并没有完全消失。`,
    en: `First there was **no** source nearby, and the [[zaehlrohr|counter tube]] still counted about 20 counts in 60 s. That is the [[nulleffekt|background]]. It belongs to every measurement; the number varies a little from minute to minute, because the decays happen at random.

Then the **Sr-90 source** (β emitter) at 4 cm. On average you count about 770 counts per minute here; single values scatter around it. With a sheet of paper it is only slightly less (about 730 on average); with 5 mm of aluminium only the background is left.

With the **Am-241 source** (α emitter; we ignore its weak γ radiation) you count over 1000 counts at 3 cm. Put a sheet of paper in between and only the background is left. And even without paper you measure only the background at 6 cm: α particles travel only a few centimetres in air.

Finally the **Co-60 source** (γ emitter) at 4 cm:

<table><tr><th>Absorber</th><th>Counts in 60 s (average)</th></tr><tr><td>none</td><td>about 320</td></tr><tr><td>5 mm aluminium</td><td>hardly fewer</td></tr><tr><td>10 mm lead</td><td>about 190</td></tr></table>

If you subtract the background each time, about 300 counts are left without absorber and about 170 behind 10 mm of lead – about half. The γ radiation has not disappeared completely.`
  },
  why: {
    de: `Alle drei Strahlungsarten haben eines gemeinsam: Sie schlagen auf ihrem Weg Elektronen aus Atomen heraus ([[ionisierende_strahlung|Ionisation]]). Bei jedem solchen Schlag verliert das Teilchen etwas Energie. Wenn die Energie aufgebraucht ist, ist die Strahlung gestoppt. Im Zählrohr entsteht aus der Ionisation der Zählimpuls.

**α-Teilchen** sind Heliumkerne: schwer, mit zwei positiven Ladungen. Sie ionisieren auf kurzer Strecke sehr viele Atome und sind darum nach wenigen Zentimetern Luft oder schon in einem Blatt Papier am Ende ihrer Energie.

**β⁻-Teilchen** sind Elektronen, die aus dem Kern kommen: Im Kern wandelt sich dabei ein Neutron in ein Proton um. Sie sind viel leichter als α-Teilchen und nur einfach geladen. Sie ionisieren weniger dicht, kommen also weiter: durch Papier hindurch, aber nicht durch einige Millimeter Aluminium.

**γ-Strahlung** besteht aus Photonen ohne Ladung. Ein Photon kann ein Atom auf seinem Weg ganz ohne Wechselwirkung durchqueren, und mit jeder Schicht Material wird nur ein bestimmter **Bruchteil** der Photonen aufgehalten. Deshalb wird γ-Strahlung durch Blei oder Beton nur immer weiter geschwächt, aber nie vollständig gestoppt. Im Versuch halbierten 10 mm Blei die Strahlung ungefähr.

Ein Vergleich: Ein α-Teilchen gleicht einer schweren Kugel, die in einem dichten Wald ständig gegen Bäume stößt und schnell stehen bleibt. Ein γ-Photon ist eher wie ein Lichtstrahl durch einen lichten Wald: Manche Strahlen werden aufgehalten, viele kommen durch.

Die Ionisationsfähigkeit nimmt also von α über β zu γ ab. Merke den Unterschied: Je stärker die Ionisation, desto **geringer** die Reichweite. Das ist keine Aussage über Gefahr: α-Strahlung ist außerhalb des Körpers harmlos, aber gefährlich, wenn ein α-Strahler eingeatmet oder verschluckt wird. Dann sitzt er direkt am Gewebe, und das Gewebe nimmt die ganze Energie auf.

Die Ladung erklärt noch etwas: Ein Magnetfeld lenkt nur geladene Teilchen ab. α- und β-Strahlen werden deshalb in entgegengesetzte Richtungen abgelenkt, γ-Strahlen laufen geradeaus.`,
    zh: `三种射线有一点是共同的：它们在途中会把原子中的电子打出来（[[ionisierende_strahlung|电离]]）。每打一次，粒子就损失一些能量。能量用完，射线就被挡住了。计数管里的计数脉冲就来自电离。

**α 粒子**是氦原子核：很重，带两个正电荷。它在很短的路程上使很多原子电离，所以在空气中走几厘米、或者在一张纸里就用完了能量。

**β⁻ 粒子**是从原子核中放出的电子：此时核内的一个中子转变为一个质子。它比 α 粒子轻得多，只带一个电荷。它的电离没有那么密集，因此走得更远：能穿过纸，但穿不过几毫米厚的铝。

**γ 射线**由不带电的光子组成。光子可以在原子之间穿行而不发生任何作用，每经过一层材料，只有一定的**比例**的光子被挡住。所以铅或混凝土只能让 γ 射线越来越弱，却无法把它完全挡住。实验中 10 mm 铅大约使射线减半。

打个比方：α 粒子像一颗重球，在密林里不断撞上树干，很快就停下；γ 光子则像穿过稀疏树林的光线——有的被拦住，很多穿了过去。

所以电离能力从 α 到 β 再到 γ 依次减弱。记住这个区别：电离越强，射程越**短**。这并不是在说危险程度：α 射线在体外是无害的，但如果吸入或吞下 α 放射性物质，它就直接贴着组织，组织会吸收它的全部能量。

电荷还解释了另一件事：磁场只能使带电粒子偏转。所以 α 射线和 β 射线向相反的方向偏转，γ 射线则径直前进。`,
    en: `All three kinds of radiation have one thing in common: on their way they knock electrons out of atoms ([[ionisierende_strahlung|ionisation]]). With every such knock the particle loses some energy. When the energy is used up, the radiation is stopped. In the counter tube the ionisation produces the count.

**α particles** are helium nuclei: heavy, with two positive charges. They ionise very many atoms along a short path, so they have used up their energy after a few centimetres of air or already in a sheet of paper.

**β⁻ particles** are electrons that come out of the nucleus: a neutron in the nucleus turns into a proton. They are much lighter than α particles and only singly charged. They ionise less densely and therefore get further: through paper, but not through a few millimetres of aluminium.

**γ radiation** consists of photons without charge. A photon can pass through atoms without any interaction at all, and each layer of material stops only a certain **fraction** of the photons. That is why lead or concrete only weaken γ radiation more and more but never stop it completely. In the experiment 10 mm of lead roughly halved the radiation.

A comparison: an α particle is like a heavy ball in a dense forest that keeps hitting trees and soon stops. A γ photon is more like a ray of light through a sparse wood: some rays are stopped, many get through.

So the ionising ability decreases from α through β to γ. Remember the difference: the stronger the ionisation, the **shorter** the range. That says nothing about danger: α radiation is harmless outside the body, but dangerous if an α emitter is breathed in or swallowed. Then it sits right next to tissue, and the tissue absorbs all the energy.

The charge explains one more thing: a magnetic field only deflects charged particles. So α and β rays are deflected in opposite directions, while γ rays go straight on.`
  },
  mistakes: [
    {
      claim: { de: '„α-Strahlung ist die gefährlichste, weil sie am stärksten ist.“', zh: '“α 射线最危险，因为它最强。”', en: '"α radiation is the most dangerous because it is the strongest."' },
      fix: {
        de: '„Stark“ heißt hier nur: stark ionisierend. Gerade deshalb hält ein Blatt Papier α-Strahlung auf. Außerhalb des Körpers ist sie daher kaum ein Problem; gefährlich wird sie, wenn der α-Strahler in den Körper gelangt. Welche Strahlung „am gefährlichsten“ ist, hängt vom Einzelfall ab.',
        zh: '这里的“强”只是指电离能力强。正因如此，一张纸就能挡住 α 射线。在体外它几乎不成问题；当 α 放射性物质进入体内时才变得危险。哪种射线“最危险”要看具体情况。',
        en: '"Strong" here only means strongly ionising. For that very reason a sheet of paper stops α radiation. Outside the body it is hardly a problem; it becomes dangerous when the α emitter gets inside the body. Which radiation is "most dangerous" depends on the case.'
      }
    },
    {
      claim: { de: '„10 mm Blei halten γ-Strahlung vollständig auf.“', zh: '“10 mm 铅能把 γ 射线完全挡住。”', en: '"10 mm of lead stop γ radiation completely."' },
      fix: {
        de: 'Im Versuch schwächten 10 mm Blei die Strahlung nur auf etwa die Hälfte. Jede Schicht lässt einen Bruchteil durch. Mit dickerem Blei wird es weniger, aber nie genau null.',
        zh: '实验中 10 mm 铅只使射线减弱到约一半。每一层都会让一定比例的射线通过。铅越厚，剩下的越少，但永远不会恰好为零。',
        en: 'In the experiment 10 mm of lead weakened the radiation only to about half. Each layer lets a fraction through. Thicker lead gives less, but never exactly zero.'
      }
    },
    {
      claim: { de: '„Ohne Präparat zeigt das Zählrohr 0 – sonst ist es kaputt.“', zh: '“没有放射源时计数管应显示 0，否则就是坏了。”', en: '"Without a source the counter tube shows 0 – otherwise it is broken."' },
      fix: {
        de: 'Strahlung aus Weltraum, Gestein, Baustoffen und Radon gibt es überall. Etwa 20 Impulse in 60 s sind der normale Nulleffekt; man zieht ihn von der Messung ab.',
        zh: '来自宇宙、岩石、建筑材料和氡的辐射到处都有。60 s 内约 20 个脉冲是正常的本底计数，要把它从测量值中减去。',
        en: 'Radiation from space, rocks, building materials and radon is everywhere. About 20 counts in 60 s is the normal background; it is subtracted from the measurement.'
      }
    },
    {
      claim: { de: '„Wer von α-, β- oder γ-Strahlung getroffen wird, ist danach selbst radioaktiv.“', zh: '“被 α、β 或 γ 射线照射过，自己就会带有放射性。”', en: '"Anyone hit by α, β or γ radiation becomes radioactive afterwards."' },
      fix: {
        de: 'Bestrahlung mit α-, β- oder γ-Strahlung macht einen Körper nicht radioaktiv. Etwas anderes ist die Verunreinigung (Kontamination): Wenn radioaktive Stoffe an der Haut haften oder in den Körper gelangen, strahlt der Körper „von innen“ oder „von außen“ mit diesen Stoffen.',
        zh: '受到 α、β 或 γ 射线照射，并不会使物体本身带上放射性。这和污染不同：如果放射性物质粘在皮肤上或进入体内，那是这些物质在从体表或体内放出射线。',
        en: 'Being irradiated with α, β or γ radiation does not make a body radioactive. Contamination is something else: if radioactive substances stick to the skin or get inside the body, it is these substances that radiate from outside or from inside.'
      }
    }
  ],
  life: {
    de: `**Rauchmelder:** Manche Rauchmelder enthalten eine winzige Menge Am-241. Seine α-Teilchen ionisieren die Luft in einer kleinen Kammer, sodass ein schwacher Strom fließt. Dringt Rauch hinein, ändert sich dieser Strom, und der Melder schlägt Alarm. Das Gehäuse hält die α-Strahlung zurück.

**Sterilisation:** Mit der durchdringenden γ-Strahlung von Co-60 werden manche Spritzen und Verbandstoffe in ihrer fertigen Verpackung keimfrei gemacht.

**Radon:** Das radioaktive Edelgas steigt aus dem Boden in Keller auf. Wer es einatmet, nimmt α-Strahler in die Lunge auf. Deshalb lüftet man Räume mit hoher Radonbelastung gut.

**Dosimeter:** Wer beruflich mit Strahlung arbeitet, trägt ein Dosimeter, das die aufgenommene Strahlung festhält.

Eine Frage bleibt offen: Wie lange strahlt ein Präparat eigentlich? Sein Zählwert sinkt mit der Zeit. Darauf kommst du in der nächsten Lektion, **Die Halbwertszeit**, zurück.`,
    zh: `**烟雾报警器：** 有些烟雾报警器含有极少量的 Am-241。它的 α 粒子使一个小腔室里的空气电离，因此有微弱的电流流过。烟进入后，这个电流会改变，报警器就发出警报。外壳会挡住 α 射线。

**灭菌：** 用 Co-60 穿透力很强的 γ 射线，可以让有些注射器和敷料在包装好之后就达到无菌。

**氡：** 放射性稀有气体氡从地下升入地下室。吸入它的人，就把 α 放射性物质带进了肺里。所以氡含量高的房间要多通风。

**剂量计：** 职业上接触辐射的人佩戴剂量计，它会记录所受的辐射。

还有一个问题没有回答：放射源到底会辐射多久？它的计数值会随时间下降。在下一课**半衰期**中，你会回到这个问题。`,
    en: `**Smoke detector:** some smoke detectors contain a tiny amount of Am-241. Its α particles ionise the air in a small chamber, so a weak current flows. When smoke gets in, this current changes and the detector sounds the alarm. The casing holds back the α radiation.

**Sterilisation:** the penetrating γ radiation of Co-60 is used to make some syringes and dressings germ-free in their finished packaging.

**Radon:** the radioactive noble gas rises from the ground into cellars. Whoever breathes it in takes α emitters into the lungs. That is why rooms with a high radon level are ventilated well.

**Dosimeter:** people who work with radiation wear a dosimeter that records the radiation they absorb.

One question stays open: how long does a source actually keep radiating? Its count falls over time. You come back to this in the next lesson, **Half-life**.`
  },
  quiz: [
    {
      q: { de: 'Ein Präparat liegt 4 cm vor dem Zählrohr. Ein Blatt Papier ändert die Zählung kaum, 5 mm Aluminium senken sie auf den Nulleffekt. Um welche Strahlung handelt es sich?', zh: '放射源放在计数管前 4 cm 处。放一张纸，计数几乎不变；放 5 mm 铝板，计数降到本底计数。这是哪种射线？', en: 'A source lies 4 cm in front of the counter tube. A sheet of paper hardly changes the count, 5 mm of aluminium lowers it to the background. Which radiation is it?' },
      options: [
        { de: 'β-Strahlung', zh: 'β 射线', en: 'β radiation' },
        { de: 'α-Strahlung', zh: 'α 射线', en: 'α radiation' },
        { de: 'γ-Strahlung', zh: 'γ 射线', en: 'γ radiation' }
      ],
      answer: 0,
      explain: { de: 'α-Strahlung würde schon vom Papier gestoppt, γ-Strahlung käme auch durch Aluminium fast ungeschwächt. Nur β-Strahlung durchdringt Papier, wird aber von einigen Millimetern Aluminium aufgehalten.', zh: 'α 射线一张纸就会被挡住，γ 射线几乎不减弱地穿过铝板。只有 β 射线能穿过纸，却被几毫米铝板挡住。', en: 'α radiation would already be stopped by the paper, γ radiation would pass through aluminium almost unweakened. Only β radiation passes through paper but is stopped by a few millimetres of aluminium.' }
    },
    {
      q: { de: 'Warum wird γ-Strahlung durch Blei nur geschwächt und nicht vollständig gestoppt?', zh: '为什么铅只能减弱 γ 射线，而不能把它完全挡住？', en: 'Why does lead only weaken γ radiation instead of stopping it completely?' },
      options: [
        { de: 'Jede Schicht hält nur einen Bruchteil der Photonen auf; der Rest läuft weiter.', zh: '每一层只挡住一定比例的光子，其余的继续前进。', en: 'Each layer stops only a fraction of the photons; the rest go on.' },
        { de: 'Blei ist für Strahlung grundsätzlich durchlässig.', zh: '铅对所有射线本来就是透明的。', en: 'Lead is fundamentally transparent to radiation.' },
        { de: 'γ-Strahlung besteht aus geladenen Teilchen, die das Blei elektrisch aufladen.', zh: 'γ 射线由带电粒子组成，会使铅带电。', en: 'γ radiation consists of charged particles that charge the lead electrically.' }
      ],
      answer: 0,
      explain: { de: 'γ-Strahlung besteht aus ungeladenen Photonen. Mit jeder Bleischicht wird nur ein Bruchteil von ihnen aufgehalten. Blei hält sie also schon zurück (im Versuch halbierten 10 mm die Zählung), aber nie vollständig.', zh: 'γ 射线由不带电的光子组成。每一层铅只挡住其中一部分。所以铅确实能挡住一部分（实验中 10 mm 使计数减半），但永远无法完全挡住。', en: 'γ radiation consists of uncharged photons. Each layer of lead stops only a fraction of them. So lead does hold some back (in the experiment 10 mm halved the count), but never all.' }
    },
    {
      q: { de: 'Ein Zählrohr zählt ohne Präparat etwa 20 Impulse in 60 s. Mit einem Präparat in einem festen Abstand zählt es 320 Impulse in 60 s. Wie viele Impulse stammen vom Präparat?', zh: '没有放射源时，计数管在 60 s 内数到约 20 个脉冲。放射源在固定距离处时，60 s 内数到 320 个脉冲。其中有多少个脉冲来自放射源？', en: 'Without a source a counter tube counts about 20 counts in 60 s. With a source at a fixed distance it counts 320 counts in 60 s. How many of them come from the source?' },
      options: [
        { de: '300', zh: '300', en: '300' },
        { de: '320', zh: '320', en: '320' },
        { de: '340', zh: '340', en: '340' }
      ],
      answer: 0,
      explain: { de: 'Der Nulleffekt ist in jeder Messung enthalten. Man zieht ihn ab: 320 − 20 = 300 Impulse stammen vom Präparat.', zh: '本底计数包含在每次测量里，要把它减掉：320 − 20 = 300 个脉冲来自放射源。', en: 'The background is contained in every measurement. You subtract it: 320 − 20 = 300 counts come from the source.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 20, note: 'background counts per 60 s (sim BG)' },
    { v: 770, calc: () => 20 + 3000 * (2 / 4) ** 2, note: 'Sr-90 mean at 4 cm, no absorber' },
    { v: 730, calc: () => 20 + 3000 * (2 / 4) ** 2 * 0.95, approx: true, note: 'Sr-90 mean at 4 cm with paper (732.5)' },
    { v: 320, calc: () => 20 + 1200 * (2 / 4) ** 2, note: 'Co-60 mean at 4 cm, no absorber' },
    { v: 190, calc: () => Math.round((20 + 1200 * (2 / 4) ** 2 * 0.56) / 10) * 10, note: 'Co-60 mean at 4 cm behind 10 mm lead (188)' },
    { v: 300, calc: () => 1200 * (2 / 4) ** 2, note: 'Co-60 net count at 4 cm' },
    { v: 170, calc: () => Math.round(1200 * (2 / 4) ** 2 * 0.56 / 10) * 10, note: 'Co-60 net count behind 10 mm lead (168, rounded)' }
  ]
});
