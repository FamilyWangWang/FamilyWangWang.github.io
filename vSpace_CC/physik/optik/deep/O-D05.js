/* O-D05 · Wissen: Polarisation / 偏振 / Polarisation */
Lab.deep({
  id: 'O-D05',
  lead: {
    de: 'Licht ist eine [[transversalwelle]]: Das elektrische Feld schwingt quer zur Ausbreitungsrichtung. Ein [[polarisationsfilter]] lässt nur eine Schwingungsrichtung durch, und ein zweites Filter dahinter schwächt das Licht nach dem [[malus_gesetz]] **I = I₀ · cos² Δ** ab. Auch bei der Reflexion an Glas entsteht polarisiertes Licht, am stärksten unter dem [[brewster_winkel]].',
    zh: '光是[[transversalwelle]]：电场在垂直于传播方向的方向上振动。[[polarisationsfilter]]只让一个振动方向通过，其后的第二块偏振片按[[malus_gesetz]] **I = I₀ · cos² Δ** 使光变弱。光在玻璃上反射时也会产生偏振光，入射角为[[brewster_winkel]]时最明显。',
    en: 'Light is a [[transversalwelle]]: its electric field oscillates across the direction of travel. A [[polarisationsfilter]] lets through only one direction of oscillation, and a second filter behind it weakens the light according to [[malus_gesetz]], **I = I₀ · cos² Δ**. Reflection from glass also produces polarised light, most strongly at [[brewster_winkel]].'
  },
  seen: {
    de: `Zuerst stand nur der Polarisator P1 im Lichtweg. Die Lampe sendet unpolarisiertes Licht: Alle Schwingungsrichtungen sind gleich stark vertreten. P1 lässt davon genau die Hälfte durch, deshalb zeigte der Lichtmesser **50 %** der Lampenhelligkeit – egal, wie du P1 gedreht hast. Hinter P1 schwingt das Licht nur noch in einer Richtung, aber das Auge merkt davon nichts.

Dann kam der Analysator P2 dazu, mit P1 bei 0°. Gekreuzt (90°) war es dunkel. Beim Drehen von P2 hast du gemessen:

<table><tr><th>Winkel Δ zwischen P1 und P2</th><th>Lichtmesser</th></tr><tr><td>0°</td><td>50 %</td></tr><tr><td>30°</td><td>37,5 %</td></tr><tr><td>60°</td><td>12,5 %</td></tr><tr><td>90°</td><td>0 %</td></tr></table>

Der größte Überraschungsmoment folgte danach: P1 bei 0° und P2 bei 90° – dunkel. Setzt du **zwischen** beide das Filter P3 mit 45°, zeigt der Lichtmesser wieder **12,5 %**. Ein zusätzliches Filter hat also Licht „zurückgebracht“.

Im zweiten Versuch fiel das Lampenlicht unter dem Winkel φ auf eine Glasplatte mit n = 1,50. Der Analysator vor dem Lichtmesser stand bei β = 0°, seine Achse lag also in der Einfallsebene. Der Lichtmesser zeigt hier, welcher Anteil des reflektierten Lichts den Analysator passiert. Bei etwa **56°** sank die Anzeige unter 0,1 %: Der Analysator ließ vom reflektierten Licht fast nichts mehr durch.`,
    zh: `一开始光路中只有起偏器 P1。灯发出的是非偏振光：各个振动方向的强度都相同。P1 恰好让其中一半通过，所以不论怎样转动 P1，光强计都显示灯光强度的 **50 %**。P1 之后光只沿一个方向振动，但人眼察觉不到。

然后加入检偏器 P2，P1 保持在 0°。两者正交（90°）时一片黑暗。转动 P2，你测得：

<table><tr><th>P1 与 P2 的夹角 Δ</th><th>光强计</th></tr><tr><td>0°</td><td>50 %</td></tr><tr><td>30°</td><td>37.5 %</td></tr><tr><td>60°</td><td>12.5 %</td></tr><tr><td>90°</td><td>0 %</td></tr></table>

接下来最出人意料：P1 在 0°、P2 在 90°，一片黑暗。如果在两者**之间**放入 45° 的偏振片 P3，光强计又显示 **12.5 %**。多加一块偏振片，反而让光“回来”了。

第二个实验中，灯光以角度 φ 照到 n = 1.50 的玻璃板上。光强计前的检偏器在 β = 0°，透振方向位于入射面内。这里光强计显示的是反射光中通过检偏器的那一部分。在约 **56°** 时示数降到 0.1 % 以下：检偏器几乎不让反射光通过。`,
    en: `At first only the polariser P1 stood in the light path. The lamp emits unpolarised light: all directions of oscillation are equally strong. P1 lets through exactly half of it, so the light meter showed **50 %** of the lamp brightness – however you turned P1. Behind P1 the light oscillates in one direction only, but the eye cannot tell.

Then the analyser P2 was added, with P1 at 0°. Crossed (90°) it was dark. Turning P2, you measured:

<table><tr><th>angle Δ between P1 and P2</th><th>light meter</th></tr><tr><td>0°</td><td>50 %</td></tr><tr><td>30°</td><td>37.5 %</td></tr><tr><td>60°</td><td>12.5 %</td></tr><tr><td>90°</td><td>0 %</td></tr></table>

The big surprise came next: P1 at 0° and P2 at 90° – dark. If you slide the filter P3 at 45° **between** them, the light meter shows **12.5 %** again. An extra filter has brought light "back".

In the second experiment the lamp light fell at the angle φ on a glass plate with n = 1.50. The analyser in front of the light meter was at β = 0°, its axis in the plane of incidence. Here the light meter shows what share of the reflected light passes the analyser. At about **56°** the reading dropped below 0.1 %: the analyser let almost none of the reflected light through.`
  },
  why: {
    de: `Stell dir ein Seil vor, das du durch einen senkrechten Lattenzaun ziehst. Schwingst du das Seil auf und ab, läuft die Welle durch die Lücken. Schwingst du es seitwärts, bleibt sie am Zaun hängen. Ein Polarisationsfilter ist so ein „Zaun“ für die elektrische Feldstärke des Lichts. Der Vergleich zeigt zugleich, warum nur Transversalwellen polarisierbar sind: Eine Longitudinalwelle wie Schall in Luft schwingt in Ausbreitungsrichtung, eine Querrichtung gibt es nicht.

**Warum cos²?** Schwingt das Licht unter dem Winkel Δ zur Durchlassachse, zerlegst du die Feldstärke E in zwei Anteile: E · cos Δ liegt entlang der Achse und kommt durch, E · sin Δ steht quer dazu und wird gesperrt. Hinter dem Filter schwingt das Licht entlang der Achse, nur mit der Amplitude E · cos Δ. Die Intensität ist proportional zum Quadrat der Amplitude, also wird sie mit cos² Δ multipliziert.

**Warum 50 % bei unpolarisiertem Licht?** Im Mittel ist jede Schwingungsrichtung gleich vertreten. Der Mittelwert von cos² über alle Richtungen ist ½, und genau das lässt P1 durch.

**Das dritte Filter:** Ein Filter sperrt nicht nur, es **dreht die Schwingungsrichtung** auf seine eigene Achse. Hinter P1 schwingt das Licht bei 0°, hinter P3 bei 45°. Von der 45°-Schwingung hat P2 (90°) wieder eine Komponente, die er durchlässt. Die Rechnung: 50 % · cos² 45° · cos² 45° = 50 % · ½ · ½ = 12,5 %. Gekreuzte Filter sperren nur, solange P1 allein bestimmt, in welche Richtung das Licht schwingt.

**Reflexion:** An der Glasfläche regen die einfallenden Wellen die Elektronen im Glas zum Mitschwingen an, und diese strahlen das reflektierte Licht ab. Ein Elektron strahlt nicht in Richtung seiner eigenen Schwingung. Unter dem Brewster-Winkel steht der gebrochene Strahl senkrecht zum reflektierten, und die Schwingung in der Einfallsebene würde genau in Richtung des reflektierten Strahls zeigen. Dieser Anteil kann also nicht reflektiert werden. Übrig bleibt nur die Schwingung senkrecht zur Einfallsebene: Das reflektierte Licht ist vollständig polarisiert.`,
    zh: `想象一根绳子穿过竖直的栅栏。上下抖动绳子，波能穿过缝隙；左右抖动，波就被栅栏挡住。偏振片对光的电场强度来说就像这样的“栅栏”。这个比喻也说明了为什么只有横波才能偏振：纵波（如空气中的声波）沿传播方向振动，没有横向的方向可言。

**为什么是 cos²？** 光的振动方向与透振方向成角度 Δ 时，把电场强度 E 分成两部分：E · cos Δ 沿透振方向，能通过；E · sin Δ 与之垂直，被挡住。通过之后，光沿透振方向振动，振幅为 E · cos Δ。光强与振幅的平方成正比，所以光强乘以 cos² Δ。

**为什么非偏振光是 50 %？** 平均来说各个方向的振动同样多。cos² 对所有方向的平均值是 ½，P1 让通过的恰好就是这么多。

**第三块偏振片：** 偏振片不只是挡光，它还会把**振动方向转到**它自己的透振方向。P1 之后光在 0° 方向振动，P3 之后在 45° 方向振动。对 45° 的振动，P2（90°）又有一个分量能通过。计算：50 % · cos² 45° · cos² 45° = 50 % · ½ · ½ = 12.5 %。正交的偏振片只有在光的振动方向完全由 P1 决定时才会挡光。

**反射：** 入射波使玻璃中的电子跟着振动，反射光是这些电子辐射出来的。电子不会沿着自己的振动方向辐射。在布儒斯特角下，折射光线与反射光线互相垂直，而入射面内的振动恰好会指向反射光线的方向，因此这一部分无法被反射。剩下的只有垂直于入射面的振动：反射光是完全偏振的。`,
    en: `Picture a rope passed through a vertical picket fence. Swing the rope up and down and the wave passes through the gaps; swing it sideways and it is stopped by the fence. A polarising filter is such a "fence" for the electric field of light. The picture also shows why only transverse waves can be polarised: a longitudinal wave such as sound in air oscillates along the direction of travel, so there is no transverse direction.

**Why cos²?** If the light oscillates at the angle Δ to the transmission axis, split the field strength E into two parts: E · cos Δ lies along the axis and passes, E · sin Δ is across it and is blocked. Behind the filter the light oscillates along the axis with the amplitude E · cos Δ. The intensity is proportional to the square of the amplitude, so it is multiplied by cos² Δ.

**Why 50 % for unpolarised light?** On average every direction of oscillation is equally present. The mean of cos² over all directions is ½, and that is exactly what P1 lets through.

**The third filter:** a filter does not only block, it **turns the direction of oscillation** to its own axis. Behind P1 the light oscillates at 0°, behind P3 at 45°. Of the 45° oscillation, P2 (90°) has a component again that it lets through. The calculation: 50 % · cos² 45° · cos² 45° = 50 % · ½ · ½ = 12.5 %. Crossed filters block only as long as P1 alone decides the direction of oscillation.

**Reflection:** at the glass surface the incoming wave makes the electrons in the glass oscillate, and they radiate the reflected light. An electron does not radiate along its own direction of oscillation. At Brewster's angle the refracted ray is at right angles to the reflected one, and the oscillation in the plane of incidence would point exactly along the reflected ray. That part cannot be reflected. Only the oscillation at right angles to the plane of incidence is left: the reflected light is completely polarised.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen beschreiben alles, was du gemessen hast: die Abschwächung hinter einem Analysator und den Einfallswinkel, bei dem die Reflexion vollständig polarisiert.',
      zh: '两个公式就描述了你测得的一切：检偏器后的光强减弱，以及反射光完全偏振时的入射角。',
      en: 'Two equations describe everything you measured: the weakening behind an analyser, and the angle of incidence at which the reflection is completely polarised.'
    },
    eq: 'I = I₀ · cos² Δ      tan φ_B = n',
    read: {
      de: 'Intensität gleich Anfangsintensität mal Kosinus-Quadrat des Winkels Δ; der Tangens des Brewster-Winkels ist gleich der Brechzahl.',
      zh: '光强等于入射光强乘以夹角 Δ 的余弦平方；布儒斯特角的正切等于折射率。',
      en: 'intensity equals initial intensity times cosine squared of the angle Δ; the tangent of Brewster\'s angle equals the refractive index.'
    },
    symbols: [
      ['I₀', { de: 'Intensität des bereits polarisierten Lichts vor dem Filter (in % oder W/m²)', zh: '进入偏振片之前已偏振光的光强（% 或 W/m²）', en: 'intensity of the already polarised light before the filter (in % or W/m²)' }],
      ['I', { de: 'Intensität hinter dem Filter, gleiche Einheit wie I₀', zh: '偏振片之后的光强，单位与 I₀ 相同', en: 'intensity behind the filter, same unit as I₀' }],
      ['Δ', { de: 'Winkel zwischen der Schwingungsrichtung des Lichts und der Durchlassachse des Filters, in °', zh: '光的振动方向与偏振片透振方向的夹角，单位 °', en: 'angle between the direction of oscillation of the light and the transmission axis of the filter, in °' }],
      ['φ_B', { de: 'Brewster-Winkel (Einfallswinkel zum Lot), in °', zh: '布儒斯特角（入射角，相对于法线），单位 °', en: 'Brewster\'s angle (angle of incidence from the normal), in °' }],
      ['n', { de: 'Brechzahl des Materials (ohne Einheit), Luft davor mit n ≈ 1', zh: '材料的折射率（无单位），前面的空气 n ≈ 1', en: 'refractive index of the material (no unit), air in front with n ≈ 1' }]
    ],
    example: {
      de: `**Zwei Filter bei 60°:** Unpolarisiertes Licht, 100 %. Hinter P1: 50 %. Hinter P2 mit Δ = 60°: cos 60° = 0,5, also cos² 60° = 0,25 und I = 50 % · 0,25 = **12,5 %** – der Wert aus deiner Tabelle.

**Drei Filter:** P1 bei 0°, P3 bei 45°, P2 bei 90°. Hinter P1 50 %. P3: Δ = 45°, cos² 45° = 0,5, also 25 %. P2: von 45° nach 90° wieder Δ = 45°, also 25 % · 0,5 = **12,5 %**.

**Glas:** tan φ_B = 1,50, also φ_B = arctan 1,50 = **56,3°** – im Experiment lag das dunkle Fenster bei etwa 56°. Dort ist die reflektierte Intensität in der Einfallsebene null. Von der Komponente des einfallenden Lichts, die senkrecht zur Einfallsebene schwingt, werden dort noch etwa 14,8 % reflektiert – das reflektierte Licht ist ganz senkrecht zur Einfallsebene polarisiert.`,
      zh: `**两块偏振片成 60°：** 非偏振光 100 %。P1 之后 50 %。经过 Δ = 60° 的 P2：cos 60° = 0.5，所以 cos² 60° = 0.25，I = 50 % · 0.25 = **12.5 %**——正是你表格里的值。

**三块偏振片：** P1 在 0°，P3 在 45°，P2 在 90°。P1 之后 50 %。P3：Δ = 45°，cos² 45° = 0.5，得 25 %。P2：从 45° 到 90° 仍是 Δ = 45°，所以 25 % · 0.5 = **12.5 %**。

**玻璃：** tan φ_B = 1.50，所以 φ_B = arctan 1.50 = **56.3°**——实验中的暗窗口就在约 56°。此时反射光在入射面内的分量为零。入射光中垂直于入射面振动的分量仍有约 14.8 % 被反射——反射光全部沿垂直于入射面的方向偏振。`,
      en: `**Two filters at 60°:** unpolarised light, 100 %. Behind P1: 50 %. Behind P2 with Δ = 60°: cos 60° = 0.5, so cos² 60° = 0.25 and I = 50 % · 0.25 = **12.5 %** – the value from your table.

**Three filters:** P1 at 0°, P3 at 45°, P2 at 90°. Behind P1: 50 %. P3: Δ = 45°, cos² 45° = 0.5, so 25 %. P2: from 45° to 90° is again Δ = 45°, so 25 % · 0.5 = **12.5 %**.

**Glass:** tan φ_B = 1.50, so φ_B = arctan 1.50 = **56.3°** – in the experiment the dark window was at about 56°. There the reflected component in the plane of incidence is zero. Of the component of the incident light that oscillates at right angles to the plane of incidence, about 14.8 % is still reflected there – the reflected light is polarised entirely at right angles to the plane of incidence.`
    },
    deeper: {
      de: 'Viele Filter hintereinander: Dreht man die Achsen in N gleichen Schritten von 0° auf 90°, kommt hinter dem letzten Filter I = 50 % · (cos²(90°/N))^N durch. Für N = 2 (ein Zwischenfilter bei 45°) sind das 12,5 %, für N = 3 mit Δ = 30° schon 50 % · 0,75³ ≈ 21 %, und mit wachsendem N nähert sich der Wert 50 %. Mit immer mehr Zwischenfiltern wird also die Schwingung fast verlustfrei um 90° gedreht – eine verwandte Idee steckt in vielen Flüssigkristall-Anzeigen (LCD), deren Schicht die Schwingungsrichtung stetig dreht.',
      zh: '多块偏振片依次排列：把透振方向分 N 个相等的步长从 0° 转到 90°，最后一块之后通过的光强为 I = 50 % · (cos²(90°/N))^N。N = 2（中间一块 45° 的偏振片）时为 12.5 %，N = 3 时每步 Δ = 30°，I = 50 % · 0.75³ ≈ 21 %，N 越大越趋近 50 %。中间的偏振片越多，振动方向几乎无损失地转过 90°——许多液晶显示屏（LCD）中的液晶层会连续地转动振动方向，用的是相近的想法。',
      en: 'Many filters in a row: if the axes are turned in N equal steps from 0° to 90°, the intensity behind the last filter is I = 50 % · (cos²(90°/N))^N. For N = 2 (one middle filter at 45°) that is 12.5 %, for N = 3 with Δ = 30° already 50 % · 0.75³ ≈ 21 %, and with growing N the value approaches 50 %. With more and more intermediate filters the oscillation is turned by 90° almost without loss – a related idea is used in many liquid-crystal displays (LCD), whose layer turns the direction of oscillation steadily.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein weiteres Filter kann nur noch mehr Licht wegnehmen.“', zh: '“多一块偏振片只会挡掉更多的光。”', en: '"Another filter can only take away more light."' },
      fix: {
        de: 'Das stimmt nur für Filter, die einfach „sieben“. Ein Polarisationsfilter zerlegt die Schwingung und lässt die Komponente entlang seiner Achse durch; das Licht schwingt danach in diese neue Richtung. Darum macht P3 bei 45° zwischen gekreuzten Filtern aus 0 % wieder 12,5 %.',
        zh: '这只适用于简单“筛”光的滤光片。偏振片会把振动分解，让沿透振方向的分量通过；之后光就沿这个新方向振动。所以在正交的偏振片之间放入 45° 的 P3，示数从 0 % 变成 12.5 %。',
        en: 'That holds only for filters that simply "sieve". A polarising filter splits up the oscillation and lets through the component along its axis; afterwards the light oscillates in that new direction. That is why P3 at 45° between crossed filters turns 0 % into 12.5 %.'
      }
    },
    {
      claim: { de: '„Bei 60° zwischen den Achsen kommt cos 60° = 50 % durch.“', zh: '“两个透振方向成 60° 时，通过 cos 60° = 50 %。”', en: '"At 60° between the axes cos 60° = 50 % gets through."' },
      fix: {
        de: 'cos Δ ist das Verhältnis der **Amplituden**. Die Intensität ist proportional zum Quadrat der Amplitude, also gilt cos² 60° = 0,25. Dazu kommt noch der Faktor ½ für das erste Filter bei unpolarisiertem Licht: 50 % · 0,25 = 12,5 %.',
        zh: 'cos Δ 是**振幅**之比。光强与振幅的平方成正比，所以要用 cos² 60° = 0.25。对非偏振光，第一块偏振片还要再乘 ½：50 % · 0.25 = 12.5 %。',
        en: 'cos Δ is the ratio of the **amplitudes**. The intensity is proportional to the square of the amplitude, so cos² 60° = 0.25 applies. For unpolarised light there is also the factor ½ for the first filter: 50 % · 0.25 = 12.5 %.'
      }
    },
    {
      claim: { de: '„Beim Brewster-Winkel wird gar kein Licht mehr reflektiert.“', zh: '“在布儒斯特角下根本没有光被反射。”', en: '"At Brewster\'s angle no light is reflected at all."' },
      fix: {
        de: 'Es verschwindet nur die Schwingung **in** der Einfallsebene. Die Schwingung senkrecht dazu wird weiter reflektiert (bei Glas mit n = 1,50 etwa 14,8 % dieser Komponente). Dunkel wurde es im Experiment nur, weil der Analysator bei β = 0° genau die übrig gebliebene Schwingung sperrt.',
        zh: '消失的只是**位于**入射面内的振动。垂直于入射面的振动仍然被反射（n = 1.50 的玻璃约反射这一分量的 14.8 %）。实验中变暗，只是因为 β = 0° 的检偏器恰好挡住了剩下的这个振动。',
        en: 'Only the oscillation **in** the plane of incidence disappears. The oscillation at right angles to it is still reflected (for glass with n = 1.50 about 14.8 % of this component). It only went dark in the experiment because the analyser at β = 0° blocks exactly the remaining oscillation.'
      }
    },
    {
      claim: { de: '„Polarisiertes Licht sieht man an einer anderen Farbe oder Helligkeit.“', zh: '“偏振光在颜色或亮度上看起来不一样。”', en: '"You can see polarised light by a different colour or brightness."' },
      fix: {
        de: 'Das Auge unterscheidet polarisiertes und unpolarisiertes Licht nicht. Erst ein Analysator macht es sichtbar. Darum zeigte P1 allein immer 50 %, egal wie du ihn gedreht hast.',
        zh: '人眼分辨不出偏振光和非偏振光。只有借助检偏器才能看出来。所以 P1 单独存在时，不论怎么转，示数始终是 50 %。',
        en: 'The eye cannot tell polarised from unpolarised light. Only an analyser makes it visible. That is why P1 alone always showed 50 %, however you turned it.'
      }
    }
  ],
  life: {
    de: `**Sonnenbrillen:** Licht, das von Wasser oder einer nassen Straße reflektiert wird, ist überwiegend waagerecht polarisiert. Polarisierende Gläser haben eine senkrechte Durchlassachse und halten viel von dieser Blendung zurück. Eine gleich dunkle Brille ohne Polarisation dunkelt alles gleich ab.

**Fotografie:** Ein Polarisationsfilter vor dem Objektiv dämpft Spiegelungen auf Wasser oder Glas. Es kann auch den Himmel dunkler machen, weil das Himmelslicht teilweise polarisiert ist.

**Bildschirme:** In einem LCD liegt eine Flüssigkristallschicht zwischen zwei gekreuzten Polarisationsfiltern. Die Schicht dreht die Schwingungsrichtung, und eine elektrische Spannung steuert, wie viel Licht den zweiten Filter passiert.

**3D-Kino:** Manche Systeme zeigen jedem Auge ein Bild mit anderer Polarisation; die Brille filtert das passende heraus.

**Der Blick nach vorn:** Die Polarisation zeigt Licht als Welle. Die nächste Lektion, „Der Photoeffekt“, zeigt, dass Licht beim Herauslösen von Elektronen aus Metall trotzdem in Portionen wirkt – ein Widerspruch, den erst die Photonen auflösen.`,
    zh: `**太阳镜：** 从水面或湿路面反射的光大部分是水平偏振的。偏光镜片的透振方向是竖直的，能挡掉其中大部分眩光。没有偏振功能、同样深色的眼镜只是把所有光同样变暗。

**摄影：** 镜头前的偏振滤镜能减弱水面或玻璃上的反光。它还能使天空变暗，因为天空光有一部分是偏振的。

**显示屏：** 液晶显示屏中，液晶层位于两块正交的偏振片之间。液晶层转动光的振动方向，电压控制有多少光能通过第二块偏振片。

**3D 电影：** 有些系统让两只眼睛看到偏振方式不同的图像，眼镜滤出相应的那一幅。

**展望：** 偏振显示光是波。下一课“光电效应”表明，光从金属中打出电子时，又表现得像一份一份的——这个矛盾要靠光子才能化解。`,
    en: `**Sunglasses:** light reflected by water or a wet road is mostly horizontally polarised. Polarising lenses have a vertical transmission axis and hold back much of this glare. A pair of equal darkness without polarisation darkens everything equally.

**Photography:** a polarising filter in front of the lens dampens reflections on water or glass. It can also darken the sky, because skylight is partly polarised.

**Screens:** in an LCD a liquid-crystal layer sits between two crossed polarising filters. The layer turns the direction of oscillation, and a voltage controls how much light passes the second filter.

**3D cinema:** some systems show each eye an image with a different polarisation; the glasses filter out the matching one.

**Looking ahead:** polarisation shows light as a wave. The next lesson, "The photoelectric effect", shows that when light knocks electrons out of a metal it nevertheless acts in portions – a puzzle that only photons resolve.`
  },
  quiz: [
    {
      q: { de: 'Unpolarisiertes Licht trifft auf einen idealen Polarisationsfilter. Wie viel der Intensität kommt dahinter an?', zh: '非偏振光射到一块理想偏振片上。其后剩下多少光强？', en: 'Unpolarised light hits an ideal polarising filter. How much of the intensity arrives behind it?' },
      options: [
        { de: '50 %', zh: '50 %', en: '50 %' },
        { de: '100 %', zh: '100 %', en: '100 %' },
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '0 %', zh: '0 %', en: '0 %' }
      ],
      answer: 0,
      explain: { de: 'Im Mittel entfällt die Hälfte der Intensität auf die Schwingung entlang der Achse, die Gesamtintensität halbiert sich also, unabhängig vom Drehwinkel des idealen Filters. Erst ein zweites Filter führt zu cos² Δ.', zh: '平均来说，一半的光强属于沿透振方向的振动，所以总光强减半，与理想偏振片的转角无关。只有第二块偏振片才会带来 cos² Δ。', en: 'On average half of the intensity belongs to the oscillation along the axis, so the total intensity halves, whatever the angle of the ideal filter. Only a second filter brings in cos² Δ.' }
    },
    {
      q: { de: 'Linear polarisiertes Licht der Intensität 80 W/m² trifft auf einen idealen Analysator, dessen Achse um 30° gegen die Schwingungsrichtung gedreht ist. Welche Intensität kommt hindurch?', zh: '强度为 80 W/m² 的线偏振光射到一块理想检偏器上，其透振方向与光的振动方向成 30° 角。通过的光强是多少？', en: 'Linearly polarised light of intensity 80 W/m² hits an ideal analyser whose axis is turned by 30° from the direction of oscillation. What intensity gets through?' },
      options: [
        { de: '60 W/m²', zh: '60 W/m²', en: '60 W/m²' },
        { de: '69,3 W/m²', zh: '69.3 W/m²', en: '69.3 W/m²' },
        { de: '40 W/m²', zh: '40 W/m²', en: '40 W/m²' },
        { de: '20 W/m²', zh: '20 W/m²', en: '20 W/m²' }
      ],
      answer: 0,
      explain: { de: 'Das Licht ist schon polarisiert, daher entfällt der Faktor ½: I = 80 W/m² · cos² 30° = 80 · 0,75 = 60 W/m². 69,3 W/m² wäre die Rechnung mit cos 30° statt cos² 30°.', zh: '光已经是偏振光，因此没有 ½ 这个因子：I = 80 W/m² · cos² 30° = 80 · 0.75 = 60 W/m²。69.3 W/m² 是把 cos² 30° 误用成 cos 30° 的结果。', en: 'The light is already polarised, so there is no factor ½: I = 80 W/m² · cos² 30° = 80 · 0.75 = 60 W/m². 69.3 W/m² comes from using cos 30° instead of cos² 30°.' }
    },
    {
      q: { de: 'Licht fällt aus Luft (n ≈ 1) auf ruhiges Wasser mit n = 1,33. Unter welchem Einfallswinkel ist das reflektierte Licht vollständig polarisiert?', zh: '光从空气（n ≈ 1）射到平静的水面上，水的 n = 1.33。入射角为多大时反射光是完全偏振光？', en: 'Light falls from air (n ≈ 1) on calm water with n = 1.33. At which angle of incidence is the reflected light completely polarised?' },
      options: [
        { de: 'etwa 53°', zh: '约 53°', en: 'about 53°' },
        { de: 'etwa 37°', zh: '约 37°', en: 'about 37°' },
        { de: 'etwa 45°', zh: '约 45°', en: 'about 45°' },
        { de: 'etwa 75°', zh: '约 75°', en: 'about 75°' }
      ],
      answer: 0,
      explain: { de: 'tan φ_B = n = 1,33, also φ_B = arctan 1,33 ≈ 53°. 37° ist der Winkel zur Wasseroberfläche (90° − 53°) – der Einfallswinkel wird aber zum Lot gemessen.', zh: 'tan φ_B = n = 1.33，所以 φ_B = arctan 1.33 ≈ 53°。37° 是与水面的夹角（90° − 53°），而入射角是相对于法线量的。', en: 'tan φ_B = n = 1.33, so φ_B = arctan 1.33 ≈ 53°. 37° is the angle to the water surface (90° − 53°) – but the angle of incidence is measured from the normal.' }
    }
  ],
  ledger: [
    { v: 50, calc: () => 100 / 2, note: 'P1 passes half of unpolarised light (%)' },
    { v: 37.5, calc: () => 50 * Math.cos(30 * Math.PI / 180) ** 2, note: 'P1 0°, P2 30° (%)' },
    { v: 12.5, calc: () => 50 * Math.cos(60 * Math.PI / 180) ** 2, note: 'P1 0°, P2 60° (%)' },
    { v: 0.25, calc: () => Math.cos(60 * Math.PI / 180) ** 2, note: 'cos² 60°' },
    { v: 0.5, calc: () => Math.cos(60 * Math.PI / 180), note: 'cos 60°' },
    { v: 25, calc: () => 50 * Math.cos(45 * Math.PI / 180) ** 2, note: 'after P3 (%)' },
    { v: 56.3, calc: () => Math.atan(1.5) / Math.PI * 180, note: 'Brewster angle n=1.50' },
    { v: 14.8, calc: () => { const t = Math.atan(1.5), tt = Math.asin(Math.sin(t) / 1.5); const rs = Math.sin(t - tt) / Math.sin(t + tt); return rs * rs * 100; }, note: 'Rs at Brewster angle (%)' },
    { v: 12.5, calc: () => 50 * Math.cos(45 * Math.PI / 180) ** 4, note: 'three filters 0°/45°/90° (also deeper N=2)' },
    { v: 21, calc: () => 50 * Math.cos(30 * Math.PI / 180) ** 6, approx: true, note: 'three equal 30° steps' },
    { v: 0.75, calc: () => Math.cos(30 * Math.PI / 180) ** 2, note: 'cos² 30°' },
    { v: 60, calc: () => 80 * Math.cos(30 * Math.PI / 180) ** 2, note: 'quiz 2' },
    { v: 69.3, calc: () => 80 * Math.cos(30 * Math.PI / 180), note: 'quiz 2 wrong option' },
    { v: 53, calc: () => Math.atan(1.33) / Math.PI * 180, approx: true, note: 'quiz 3 Brewster water' },
    { v: 37, calc: () => 90 - Math.atan(1.33) / Math.PI * 180, approx: true, note: 'quiz 3 complement' }
  ]
});
