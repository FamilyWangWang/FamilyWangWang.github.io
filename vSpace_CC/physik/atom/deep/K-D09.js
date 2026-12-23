/* K-D09 · Wissen: Der Bragg-Peak / 布拉格峰 / The Bragg peak */
Lab.deep({
  id: 'K-D09',
  lead: {
    de: 'Röntgenstrahlung gibt ihre meiste Energie schon kurz unter der Haut ab. Protonen geben sie kurz vor ihrem Stillstand ab, im [[bragg_peak|Bragg-Peak]]. Wie tief dieser Peak liegt, bestimmt man über die Energie der Protonen.',
    zh: 'X 射线在皮肤下不远处就沉积了最多的能量。质子则在即将停下之前沉积最多的能量，形成[[bragg_peak]]。这个峰有多深，由质子的能量决定。',
    en: 'X-rays deposit most of their energy just below the skin. Protons deposit it just before they stop, in the [[bragg_peak|Bragg peak]]. The depth of this peak is set by the energy of the protons.'
  },
  seen: {
    de: `Im Modell trifft ein Strahl von links auf einen Wasserblock mit einem Tumor. Wasser steht hier für Körpergewebe. Das Diagramm zeigt die Dosis entlang des Strahls. **100 % ist immer das Maximum der gerade gezeigten Kurve.**

Zuerst hast du vermutet, wo Röntgenstrahlung die meiste Energie abgibt. Die Kurve steigt steil an, erreicht ihr Maximum schon in 1,9 cm Tiefe und fällt dann nur langsam. Dann hast du auf „Protonen“ umgeschaltet: Die Kurve bleibt lange niedrig, schießt kurz vor dem Ende hoch und fällt sofort fast auf null.

Ein Tumor in 20 cm Tiefe bekam mit 150 MeV nichts ab, denn der Peak lag schon bei 15,7 cm. Mit mehr Energie hast du ihn in den Tumor geschoben. Beim flachen Tumor in 8 cm Tiefe musstest du die Energie dagegen senken. Vier typische Einstellungen:

<table><tr><th>Strahlung, Tumortiefe</th><th>Maximum in</th><th>Haut</th><th>im Tumor bis zu</th><th>3 cm dahinter</th></tr><tr><td>Röntgen, 15 cm</td><td>1,9 cm</td><td>36 %</td><td>61 %</td><td>50 %</td></tr><tr><td>Protonen 150 MeV, 15 cm</td><td>15,7 cm</td><td>29 %</td><td>100 %</td><td>0 %</td></tr><tr><td>Protonen 170 MeV, 20 cm</td><td>19,5 cm</td><td>27 %</td><td>100 %</td><td>0 %</td></tr><tr><td>Protonen 105 MeV, 8 cm</td><td>8,3 cm</td><td>35 %</td><td>100 %</td><td>0 %</td></tr></table>`,
    zh: `模型中，一束射线从左侧射向一个含有肿瘤的水块。这里用水代表人体组织。图中显示沿射束的剂量。**100% 总是指当前所画曲线的最大值。**

你先猜了 X 射线在哪里沉积的能量最多。曲线陡然上升，在 1.9 cm 深处就达到最大值，然后只是缓慢下降。接着你切换到“质子”：曲线在很长一段路上都很低，接近终点时猛然升高，随即几乎降到零。

用 150 MeV 时，20 cm 深处的肿瘤什么也没受到，因为峰在 15.7 cm 处就出现了。提高能量后，你把峰推进了肿瘤。而对 8 cm 深的浅部肿瘤，你必须降低能量。四种典型的设置：

<table><tr><th>射线，肿瘤深度</th><th>最大值位置</th><th>皮肤</th><th>肿瘤处最高</th><th>其后 3 cm</th></tr><tr><td>X 射线，15 cm</td><td>1.9 cm</td><td>36%</td><td>61%</td><td>50%</td></tr><tr><td>质子 150 MeV，15 cm</td><td>15.7 cm</td><td>29%</td><td>100%</td><td>0%</td></tr><tr><td>质子 170 MeV，20 cm</td><td>19.5 cm</td><td>27%</td><td>100%</td><td>0%</td></tr><tr><td>质子 105 MeV，8 cm</td><td>8.3 cm</td><td>35%</td><td>100%</td><td>0%</td></tr></table>`,
    en: `In the model a beam enters a block of water with a tumour from the left. Water stands for body tissue here. The diagram shows the dose along the beam. **100 % is always the maximum of the curve shown at that moment.**

First you guessed where X-rays deposit the most energy. The curve rises steeply, reaches its maximum already at a depth of 1.9 cm and then falls only slowly. Then you switched to "protons": the curve stays low for a long way, shoots up shortly before the end and at once drops almost to zero.

With 150 MeV a tumour at a depth of 20 cm received nothing, because the peak was already at 15.7 cm. With more energy you pushed it into the tumour. For the shallow tumour at 8 cm, on the other hand, you had to lower the energy. Four typical settings:

<table><tr><th>Radiation, tumour depth</th><th>Maximum at</th><th>Skin</th><th>In tumour up to</th><th>3 cm behind</th></tr><tr><td>X-rays, 15 cm</td><td>1.9 cm</td><td>36 %</td><td>61 %</td><td>50 %</td></tr><tr><td>Protons 150 MeV, 15 cm</td><td>15.7 cm</td><td>29 %</td><td>100 %</td><td>0 %</td></tr><tr><td>Protons 170 MeV, 20 cm</td><td>19.5 cm</td><td>27 %</td><td>100 %</td><td>0 %</td></tr><tr><td>Protons 105 MeV, 8 cm</td><td>8.3 cm</td><td>35 %</td><td>100 %</td><td>0 %</td></tr></table>`
  },
  why: {
    de: `**Protonen** sind geladen. Auf ihrem Weg ziehen sie ständig an Elektronen der Atome und geben ihnen dabei etwas Energie. Manche Elektronen werden so aus dem Atom gerissen: [[ionisierende_strahlung|Ionisation]]. Ein einzelner Stoß nimmt dem schweren Proton nur sehr wenig, erst sehr viele bremsen es ab.

Entscheidend ist die Zeit. Der Kraftstoß auf ein Elektron ist Kraft mal Einwirkzeit. Ein halb so schnelles Proton wirkt doppelt so lange und überträgt den doppelten Impuls. Wegen E = p² / (2m) bekommt das Elektron dann etwa viermal so viel Energie. Ein Bild dazu: Wer an Verkostungsständen vorbeischlendert, bekommt mehr zugesteckt als jemand, der vorbeirennt. Je langsamer das Proton wird, desto stärker bremst es also, und so entsteht der Peak am Ende des Weges.

Alle Protonen starten mit fast gleicher Energie und erleiden sehr viele kleine Stöße. Darum bleiben sie in fast derselben Tiefe stehen. Kleine Unterschiede machen den Peak ein wenig breit.

**Röntgenphotonen** sind ungeladen. Jedes fliegt ungestört, bis es zufällig wechselwirkt. Deshalb werden es mit der Tiefe allmählich weniger, aber es gibt keine feste Reichweite. Die Energie geht zuerst an schnelle Elektronen, die sie noch ein Stück weiter tragen. Darum liegt das Maximum nicht direkt an der Oberfläche.

Ein Tumor ist meist dicker als ein einzelner Peak. Dann überlagert man Protonen mehrerer Energien. So entsteht ein **verbreiterter Bragg-Peak**, der die ganze Tumortiefe abdeckt. Dabei steigt allerdings auch die Dosis vor dem Tumor.`,
    zh: `**质子**带电。它一路上不断拉扯原子中的电子，把一小部分能量交给它们。有些电子因此被从原子中扯出来，这就是[[ionisierende_strahlung|电离]]。一次碰撞只让很重的质子损失极少能量，要经过极多次才能使它停下。

关键在于时间。电子受到的冲量等于力乘以作用时间。速度减半的质子作用时间加倍，传给电子的动量也加倍。由于 E = p² / (2m)，电子得到的能量大约是原来的四倍。打个比方：慢慢逛过一排试吃摊位的人，比跑过去的人被塞到手里的东西多。所以质子越慢，受到的阻力越大，路程末端的峰就是这样形成的。

所有质子出发时能量几乎相同，又经历了极多次微小碰撞，因此停在几乎相同的深度。微小的差别使峰稍微有一点宽度。

**X 射线光子**不带电。每个光子不受干扰地飞行，直到偶然发生一次相互作用。所以光子数随深度逐渐减少，却没有确定的射程。能量先交给快速电子，电子再把它带出一小段距离。因此最大值并不正好在表面。

肿瘤通常比单个峰要厚。这时就把几种能量的质子叠加起来，形成覆盖整个肿瘤深度的**展宽布拉格峰**。不过，肿瘤前面的剂量也会随之增大。`,
    en: `**Protons** are charged. Along their way they keep pulling on electrons in the atoms and pass a little energy to them. Some electrons are torn out of their atom in this way: [[ionisierende_strahlung|ionisation]]. A single collision takes only very little from the heavy proton; it needs a great many to stop it.

What matters is time. The impulse on an electron is force times duration. A proton half as fast acts twice as long and transfers twice the momentum. Since E = p² / (2m), the electron then gets about four times as much energy. A picture for this: someone strolling past tasting stands is handed more than someone running past. So the slower the proton gets, the more strongly it is braked, and that creates the peak at the end of its path.

All protons start with almost the same energy and go through a great many small collisions. That is why they stop at almost the same depth. Small differences make the peak slightly broad.

**X-ray photons** carry no charge. Each one flies undisturbed until it interacts by chance. So their number gradually falls with depth, but there is no fixed range. The energy first goes to fast electrons, which carry it a little further. That is why the maximum is not right at the surface.

A tumour is usually thicker than a single peak. Then protons of several energies are superimposed. This gives a **spread-out Bragg peak** that covers the whole depth of the tumour. It does, however, also raise the dose in front of the tumour.`
  },
  formula: {
    intro: {
      de: 'Die Reichweite R ist die Tiefe, in der die Protonen stehen bleiben. Für Wasser gilt näherungsweise eine Potenzfunktion (R in cm, E in MeV):',
      zh: '射程 R 是质子停下来的深度。在水中，它近似满足一个幂函数（R 以 cm 计，E 以 MeV 计）：',
      en: 'The range R is the depth at which the protons stop. In water it follows approximately a power law (R in cm, E in MeV):'
    },
    eq: {
      de: 'R ≈ 0,0022 · E^1,77    E ≈ (R / 0,0022)^(1/1,77)',
      zh: 'R ≈ 0.0022 · E^1.77    E ≈ (R / 0.0022)^(1/1.77)',
      en: 'R ≈ 0.0022 · E^1.77    E ≈ (R / 0.0022)^(1/1.77)'
    },
    read: {
      de: 'R ist ungefähr 0,0022 mal E hoch 1,77. Umgestellt: E ist R durch 0,0022, das Ganze hoch 1 durch 1,77.',
      zh: 'R 约等于 0.0022 乘以 E 的 1.77 次方。反过来：E 等于 R 除以 0.0022 所得结果的 1/1.77 次方。',
      en: 'R is approximately 0.0022 times E to the power 1.77. Rearranged: E is R divided by 0.0022, all to the power 1 over 1.77.'
    },
    symbols: [
      ['R', { de: 'Reichweite der Protonen in Wasser in cm', zh: '质子在水中的射程，单位 cm', en: 'range of the protons in water in cm' }],
      ['E', { de: 'Energie der Protonen beim Eintritt in MeV', zh: '质子射入时的能量，单位 MeV', en: 'energy of the protons on entry in MeV' }]
    ],
    example: {
      de: `Mit 150 MeV: R ≈ 0,0022 · 150^1,77 cm ≈ **15,6 cm**. Die Anzeige nennt als Maximum 15,7 cm, beides liegt also praktisch gleich.

Welche Energie braucht ein Tumor in 20 cm Tiefe? E ≈ (20 / 0,0022)^(1/1,77) MeV ≈ **172 MeV**. Am Regler hast du Schritte von 5 MeV: 170 MeV ergeben 19,5 cm, 175 MeV ergeben 20,6 cm. Beide Peaks liegen im Tumor, der von 18,5 bis 21,5 cm reicht.`,
      zh: `150 MeV 时：R ≈ 0.0022 × 150^1.77 cm ≈ **15.6 cm**。读数给出的最大值位置是 15.7 cm，两者几乎一样。

20 cm 深处的肿瘤需要多大能量？E ≈ (20 / 0.0022)^(1/1.77) MeV ≈ **172 MeV**。滑块的步长是 5 MeV：170 MeV 对应 19.5 cm，175 MeV 对应 20.6 cm。两个峰都落在从 18.5 cm 到 21.5 cm 的肿瘤内。`,
      en: `With 150 MeV: R ≈ 0.0022 · 150^1.77 cm ≈ **15.6 cm**. The readout gives 15.7 cm for the maximum, so the two are practically the same.

What energy does a tumour at a depth of 20 cm need? E ≈ (20 / 0.0022)^(1/1.77) MeV ≈ **172 MeV**. The slider moves in steps of 5 MeV: 170 MeV gives 19.5 cm, 175 MeV gives 20.6 cm. Both peaks lie in the tumour, which extends from 18.5 to 21.5 cm.`
    },
    deeper: {
      de: 'Aus der Reichweite folgt der Energieverlust pro Zentimeter. Leitet man R nach E ab und nimmt den Kehrwert, erhält man den Verlust pro Weg ≈ 1 / (0,0022 · 1,77 · E^0,77). Bei 150 MeV sind das etwa 5,4 MeV pro cm, bei nur noch 10 MeV etwa 44 MeV pro cm, also rund achtmal so viel.',
      zh: '由射程可以推出每厘米的能量损失。把 R 对 E 求导再取倒数，得到单位路程的能量损失 ≈ 1 / (0.0022 × 1.77 × E^0.77)。150 MeV 时约为每厘米 5.4 MeV；当只剩 10 MeV 时约为每厘米 44 MeV，大约是前者的八倍。',
      en: 'The energy loss per centimetre follows from the range. Differentiate R with respect to E and take the reciprocal: loss per path ≈ 1 / (0.0022 · 1.77 · E^0.77). At 150 MeV this is about 5.4 MeV per cm, with only 10 MeV left about 44 MeV per cm, roughly eight times as much.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Protonen geben erst im Tumor Energie ab.“', zh: '“质子到了肿瘤才释放能量。”', en: '"Protons only release energy once they reach the tumour."' },
      fix: {
        de: 'Sie geben auf dem ganzen Weg Energie ab. Bei 150 MeV sind es an der Haut schon 29 % des Maximums. Geschont wird vor allem das Gewebe **hinter** dem Peak, davor bleibt eine Dosis.',
        zh: '质子一路上都在释放能量。150 MeV 时，皮肤处已经有最大值的 29%。受保护的主要是峰**后面**的组织，峰前面仍有剂量。',
        en: 'They release energy all along their way. At 150 MeV the skin already gets 29 % of the maximum. It is mainly the tissue **behind** the peak that is spared; in front of it there is still a dose.'
      }
    },
    {
      claim: { de: '„Mit mehr Protonen dringt der Strahl tiefer ein.“', zh: '“质子越多，射束穿得越深。”', en: '"With more protons the beam goes deeper."' },
      fix: {
        de: 'Jedes Proton bremst für sich. Mehr Protonen erhöhen die Dosis, aber der Peak bleibt, wo er ist. Tiefer kommt man nur mit höherer Energie.',
        zh: '每个质子各自减速。质子更多会使剂量增大，但峰的位置不变。只有提高能量才能到达更深处。',
        en: 'Each proton slows down on its own. More protons raise the dose, but the peak stays where it is. Only higher energy reaches deeper.'
      }
    },
    {
      claim: { de: '„Mit Röntgenstrahlung kann man tiefe Tumoren nicht sinnvoll bestrahlen.“', zh: '“X 射线无法有效治疗深部肿瘤。”', en: '"Deep tumours cannot usefully be treated with X-rays."' },
      fix: {
        de: 'Das Modell zeigt nur **einen** Strahl. In der Praxis strahlt man aus mehreren Richtungen, die sich im Tumor kreuzen. Dort addieren sich die Dosen. Röntgenstrahlung ist die häufigste Art der Strahlentherapie. Was sich besser eignet, entscheiden Ärztinnen und Ärzte im Einzelfall.',
        zh: '模型只画了**一束**射线。实际治疗时会从多个方向照射，让射束在肿瘤处交叉，剂量在那里叠加。X 射线是放射治疗中最常用的射线。哪种方法更合适，由医生根据具体病情决定。',
        en: 'The model shows only **one** beam. In practice beams come from several directions and cross in the tumour, where their doses add up. X-rays are the most common kind of radiotherapy. Which method is better suited is decided by doctors case by case.'
      }
    },
    {
      claim: { de: '„100 % bei Protonen ist mehr Dosis als 61 % bei Röntgen.“', zh: '“质子的 100% 比 X 射线的 61% 剂量更大。”', en: '"100 % with protons is more dose than 61 % with X-rays."' },
      fix: {
        de: 'Jede Kurve ist auf ihr eigenes Maximum bezogen. Verglichen werden darf nur die **Form**. Wie groß die Dosis wirklich ist, hängt davon ab, wie viel Strahlung man schickt.',
        zh: '每条曲线都以自己的最大值为基准，能比较的只是**形状**。实际剂量有多大，取决于照射多少射线。',
        en: 'Each curve is measured against its own maximum. Only the **shape** may be compared. How large the dose really is depends on how much radiation is sent.'
      }
    }
  ],
  life: {
    de: `**Protonentherapie:** In Deutschland gibt es Zentren dafür zum Beispiel in Heidelberg, Essen und Dresden. Große Beschleuniger bringen dort die Protonen auf die nötige Energie. In Heidelberg wird auch mit Kohlenstoff-Ionen bestrahlt, die ebenfalls einen Bragg-Peak haben.

**Genaue Planung:** Knochen bremsen stärker als Wasser, Luft in der Lunge viel schwächer. Vorher nimmt man deshalb eine Computertomografie auf und berechnet daraus die Energie. Auch Bewegungen, etwa beim Atmen, muss man beachten, sonst liegt der scharfe Peak an der falschen Stelle.

Zur Planung einer Bestrahlung nutzt man oft auch Bilder, die ganz ohne ionisierende Strahlung entstehen. Wie das geht, zeigt das nächste Thema, **Kernspin und MRT**.`,
    zh: `**质子治疗：** 在德国，例如海德堡、埃森和德累斯顿都有质子治疗中心。那里的大型加速器把质子加速到所需的能量。海德堡还用碳离子进行治疗，碳离子同样有布拉格峰。

**精确计划：** 骨骼的阻挡作用比水强，肺里的空气则弱得多。因此治疗前要做计算机断层扫描（CT），据此计算所需能量。呼吸等引起的移动也必须考虑，否则尖锐的峰会落在错误的位置。

制订放疗计划时，常常还会用到完全不用电离辐射就能获得的图像。它是怎么做到的，请看下一个主题**核自旋与磁共振成像**。`,
    en: `**Proton therapy:** in Germany there are centres for it in Heidelberg, Essen and Dresden, for example. Large accelerators there give the protons the energy they need. In Heidelberg carbon ions are also used, which have a Bragg peak too.

**Careful planning:** bone brakes more strongly than water, air in the lungs much less. So a computed tomography scan is taken beforehand and the energy is calculated from it. Movements, for example from breathing, must also be taken into account, or the sharp peak ends up in the wrong place.

Planning a radiation treatment often also uses images made entirely without ionising radiation. How that works is shown in the next topic, **Nuclear spin and MRI**.`
  },
  quiz: [
    {
      q: { de: 'Ein Protonenstrahl läuft durch Wasser. Wo gibt ein Proton pro Zentimeter am meisten Energie ab?', zh: '一束质子在水中穿行。质子在哪里每厘米沉积的能量最多？', en: 'A proton beam runs through water. Where does a proton deposit the most energy per centimetre?' },
      options: [
        { de: 'Kurz vor dem Stillstand, wo es langsam ist.', zh: '即将停下之前，速度很慢的地方。', en: 'Just before it stops, where it is slow.' },
        { de: 'Beim Eintritt, wo es am schnellsten ist.', zh: '刚射入时，速度最快的地方。', en: 'At the entrance, where it is fastest.' },
        { de: 'Überall gleich viel.', zh: '处处一样多。', en: 'The same everywhere.' }
      ],
      answer: 0,
      explain: { de: 'Ein langsames Proton wirkt länger auf jedes Elektron ein und überträgt mehr Energie.', zh: '慢的质子对每个电子的作用时间更长，传递的能量更多。', en: 'A slow proton acts longer on each electron and transfers more energy.' }
    },
    {
      q: { de: 'Ein Protonenstrahl trifft mit gleicher Energie statt auf reines Wasser auf Wasser mit einer Knochenschicht vor dem Peak. Knochen bremst pro Zentimeter stärker als Wasser. Wo liegt der Peak jetzt?', zh: '能量相同的质子束射入的不再是纯水，而是在峰之前有一层骨头的水。骨头每厘米的阻挡作用比水强。峰现在在哪里？', en: 'A proton beam of the same energy enters not pure water but water with a layer of bone in front of the peak. Bone brakes more strongly per centimetre than water. Where is the peak now?' },
      options: [
        { de: 'Weniger tief als in reinem Wasser.', zh: '比在纯水中浅。', en: 'Less deep than in pure water.' },
        { de: 'Tiefer als in reinem Wasser.', zh: '比在纯水中深。', en: 'Deeper than in pure water.' },
        { de: 'In genau derselben Tiefe.', zh: '深度完全相同。', en: 'At exactly the same depth.' }
      ],
      answer: 0,
      explain: { de: 'Im Knochen verliert das Proton auf gleicher Strecke mehr Energie. Sein Vorrat ist früher aufgebraucht.', zh: '在骨头中，同样长的路程上质子损失的能量更多，能量更早用完。', en: 'In bone the proton loses more energy over the same distance, so its supply is used up sooner.' }
    },
    {
      q: { de: 'Ein Tumor in Wasser reicht von 8 cm bis 12 cm Tiefe. Protonen nur einer Energie liefern einen schmalen Peak. Wie erhält man im ganzen Tumor eine hohe Dosis?', zh: '水中的一个肿瘤从 8 cm 深延伸到 12 cm 深。单一能量的质子只产生一个窄峰。怎样使整个肿瘤都得到高剂量？', en: 'A tumour in water extends from a depth of 8 cm to 12 cm. Protons of only one energy give a narrow peak. How do you get a high dose in the whole tumour?' },
      options: [
        { de: 'Protonen mehrerer Energien überlagern.', zh: '叠加几种能量的质子。', en: 'Superimpose protons of several energies.' },
        { de: 'Mehr Protonen derselben Energie schicken.', zh: '发射更多同一能量的质子。', en: 'Send more protons of the same energy.' },
        { de: 'Eine einzige, sehr hohe Energie wählen.', zh: '选用一个很高的单一能量。', en: 'Choose a single, very high energy.' }
      ],
      answer: 0,
      explain: { de: 'Jede Energie hat ihre eigene Reichweite. Nebeneinandergelegte Peaks ergeben den verbreiterten Bragg-Peak.', zh: '每种能量有自己的射程。把多个峰并排排列，就得到展宽布拉格峰。', en: 'Each energy has its own range. Peaks placed side by side give the spread-out Bragg peak.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 20, note: 'lab setting: tumour depth' },
    { v: 150, calc: () => 150, note: 'lab setting: proton energy' },
    { v: 15, calc: () => 15, note: 'lab setting: tumour depth' },
    { v: 170, calc: () => 170, note: 'slider value' },
    { v: 105, calc: () => 105, note: 'slider value' },
    { v: 175, calc: () => 175, note: 'slider value' },
    { v: 100, calc: () => 100, note: 'dose relative to maximum' },
    { v: 1.9, calc: () => 1.9, note: 'photon maximum depth (readout)' },
    { v: 36, calc: () => Math.round(100 * (1 - Math.exp(-0.4)) * Math.exp(-0.009) / ((1 - Math.exp(-3.8)) * Math.exp(-0.0855))), note: 'photon skin dose %' },
    { v: 61, calc: () => Math.round(100 * (1 - Math.exp(-27)) * Math.exp(-0.045 * 13.5) / ((1 - Math.exp(-3.8)) * Math.exp(-0.0855))), note: 'photon tumour max %, 15 cm' },
    { v: 50, calc: () => Math.round(100 * Math.exp(-0.045 * 18) / ((1 - Math.exp(-3.8)) * Math.exp(-0.0855))), note: 'photon 3 cm behind %' },
    { v: 29, calc: () => { const R = 0.0022 * 150 ** 1.77, s = 0.012 * R ** 0.935 + 0.25; return Math.round(100 * ((R - 0.2 + 2.5 * s) / (2.5 * s)) ** -0.45); }, note: 'proton 150 skin %' },
    { v: 27, calc: () => { const R = 0.0022 * 170 ** 1.77, s = 0.012 * R ** 0.935 + 0.25; return Math.round(100 * ((R - 0.2 + 2.5 * s) / (2.5 * s)) ** -0.45); }, note: 'proton 170 skin %' },
    { v: 35, calc: () => { const R = 0.0022 * 105 ** 1.77, s = 0.012 * R ** 0.935 + 0.25; return Math.round(100 * ((R - 0.2 + 2.5 * s) / (2.5 * s)) ** -0.45); }, note: 'proton 105 skin %' },
    { v: 0, calc: () => 0, note: 'proton dose 3 cm behind %' },
    { v: 15.7, calc: () => 15.65, approx: true, note: 'proton 150 maximum (0.05 cm scan)' },
    { v: 19.5, calc: () => 0.0022 * 170 ** 1.77, approx: true, note: 'proton 170 maximum' },
    { v: 8.3, calc: () => 0.0022 * 105 ** 1.77, approx: true, note: 'proton 105 maximum' },
    { v: 15.6, calc: () => 0.0022 * 150 ** 1.77, approx: true, note: 'range 150 MeV' },
    { v: 172, calc: () => (20 / 0.0022) ** (1 / 1.77), approx: true, note: 'energy for 20 cm' },
    { v: 20.6, calc: () => 20.55, approx: true, note: 'proton 175 maximum (0.05 cm scan, readout)' },
    { v: 18.5, calc: () => 20 - 1.5, note: 'tumour front' },
    { v: 21.5, calc: () => 20 + 1.5, note: 'tumour back' },
    { v: 0.0022, calc: () => 0.0022, note: 'range law factor' },
    { v: 1.77, calc: () => 1.77, note: 'range law exponent' },
    { v: 0.77, calc: () => 1.77 - 1, note: 'derivative exponent' },
    { v: 5.4, calc: () => 1 / (0.0022 * 1.77 * 150 ** 0.77), approx: true, note: 'loss per cm at 150 MeV' },
    { v: 44, calc: () => 1 / (0.0022 * 1.77 * 10 ** 0.77), approx: true, note: 'loss per cm at 10 MeV' }
  ]
});
