/* Q-D11 · Wissen: Der Laser / 激光 / The laser */
Lab.deep({
  id: 'Q-D11',
  lead: {
    de: 'Ein Laser verstärkt Licht: Ein [[photon|Photon]] bringt ein angeregtes Atom dazu, ein zweites, gleiches Photon auszusenden. Damit das mehr Licht bringt als verschluckt wird, müssen mehr Atome oben als unten sein.',
    zh: '激光器能放大光：一个[[photon]]促使受激原子发出第二个相同的光子。要使放出的光多于被吸收的光，处于高能级的原子必须比低能级的多。',
    en: 'A laser amplifies light: a [[photon]] makes an excited atom send out a second, identical photon. For this to give more light than is absorbed, more atoms must be up than down.'
  },
  seen: {
    de: `Im Labor liegt ein Stab voller Atome zwischen zwei Spiegeln, darüber eine Pumplampe. Graue Punkte sind Atome im [[grundzustand|Grundzustand]] 1, orange Punkte Atome im oberen Laserniveau 2. Am Anfang war die Pumprate W = 0: kein Atom oben, kein Licht.

Zuerst hatte das Atom nur **zwei Niveaus**. Selbst mit der größten Pumprate W = 3 zeigte die Anzeige nur N₂ = 43 %. Sie meldete „keine Inversion“, und es kam kein Laserstrahl.

Dann hast du das **Drei-Niveau-System** eingeschaltet. Bei W = 1 steht es gerade 50 : 50. Ab W = 1,1 meldet die Anzeige [[besetzungsinversion|Besetzungsinversion]], und rechts tritt der rote Strahl aus. N₂ bleibt von da an stehen (die Anzeige rundet auf 50 %), aber die Laserleistung wächst.

Zuletzt hast du den Auskoppelspiegel von 99 % auf 90 % Reflexion umgestellt. Bei W = 1,1 und 1,2 bleibt der Laser nun aus, bei W = 1,3 läuft er, und N₂ steht bei 55 %. Die Leistung ist in relativen Einheiten angegeben:

<table><tr><th>W</th><th>Leistung bei 99 %</th><th>Leistung bei 90 %</th></tr><tr><td>1,1</td><td>4</td><td>kein Laser</td></tr><tr><td>1,3</td><td>14</td><td>4</td></tr><tr><td>2</td><td>49</td><td>35</td></tr><tr><td>3</td><td>98</td><td>80</td></tr></table>`,
    zh: `实验室里，一根装满原子的棒放在两面镜子之间，上方是一盏抽运灯。灰点是处于[[grundzustand]] 1 的原子，橙点是处于激光上能级 2 的原子。开始时抽运速率 W = 0：高能级没有原子，也没有光。

起初原子只有**两个能级**。即使用最大抽运速率 W = 3，读数也只有 N₂ = 43 %。它显示“没有反转”，也没有激光束射出。

接着你打开了**三能级系统**。W = 1 时恰好是 50 : 50。从 W = 1.1 起，读数显示[[besetzungsinversion]]，红色光束从右边射出。此后 N₂ 不再变化（读数舍入为 50 %），激光功率却不断增大。

最后你把输出镜的反射率从 99 % 改为 90 %。这时 W = 1.1 和 1.2 时激光器都不工作，W = 1.3 时工作，N₂ 停在 55 %。功率用相对单位表示：

<table><tr><th>W</th><th>99 % 时的功率</th><th>90 % 时的功率</th></tr><tr><td>1.1</td><td>4</td><td>无激光</td></tr><tr><td>1.3</td><td>14</td><td>4</td></tr><tr><td>2</td><td>49</td><td>35</td></tr><tr><td>3</td><td>98</td><td>80</td></tr></table>`,
    en: `In the lab a rod full of atoms lies between two mirrors, with a pump lamp above it. Grey dots are atoms in the [[grundzustand|ground state]] 1, orange dots are atoms in the upper laser level 2. At the start the pump rate was W = 0: no atom up, no light.

At first the atom had only **two levels**. Even with the largest pump rate W = 3 the readout showed only N₂ = 43 %. It said "no inversion", and no laser beam came out.

Then you switched on the **three-level system**. At W = 1 it is exactly 50 : 50. From W = 1.1 on the readout reports [[besetzungsinversion|population inversion]], and the red beam leaves on the right. From then on N₂ stays put (the readout rounds to 50 %), but the laser power grows.

Finally you changed the output mirror from 99 % to 90 % reflection. Now the laser stays off at W = 1.1 and 1.2, it runs at W = 1.3, and N₂ stands at 55 %. The power is given in relative units:

<table><tr><th>W</th><th>power at 99 %</th><th>power at 90 %</th></tr><tr><td>1.1</td><td>4</td><td>no laser</td></tr><tr><td>1.3</td><td>14</td><td>4</td></tr><tr><td>2</td><td>49</td><td>35</td></tr><tr><td>3</td><td>98</td><td>80</td></tr></table>`
  },
  why: {
    de: `Ein Atom hat feste [[energieniveau|Energieniveaus]]. Passt die Energie eines Photons genau zum Abstand zweier Niveaus, kann dreierlei geschehen:

<ul><li>**Absorption:** Ein unteres Atom schluckt das Photon und steigt auf.</li><li>**Spontane Emission:** Ein angeregtes Atom fällt von selbst zurück. Das Photon fliegt in eine zufällige Richtung.</li><li>**[[stimulierte_emission|Stimulierte Emission]]:** Ein Photon trifft ein angeregtes Atom und löst ein zweites Photon aus, mit gleicher Richtung, Frequenz und Phase.</li></ul>

In unserem einfachen Modell ist ein Photon für ein unteres Atom genauso „wirksam“ wie für ein oberes. Sind mehr Atome unten, wird mehr Licht geschluckt als erzeugt. Erst bei Inversion ist es umgekehrt.

**Warum reichen zwei Niveaus nicht?** Das Pumplicht wirkt in beide Richtungen: Es hebt Atome hoch und holt angeregte wieder herunter. Dazu kommt der spontane Zerfall, der nur nach unten führt. Oben bleiben deshalb immer weniger als die Hälfte.

**Das dritte Niveau** trennt Pumpen und Lasern. Die Lampe hebt Atome von Niveau 1 nach Niveau 3. Von dort fallen sie sofort auf Niveau 2. Das Pumplicht passt nicht zum Übergang 2 → 1 und holt sie von dort nicht zurück. Niveau 2 ist langlebig (metastabil), also sammeln sich die Atome an.

**Die Spiegel** schicken das Licht immer wieder durch den Stab. Photonen, die schräg wegfliegen, gehen verloren. Deshalb wächst vor allem das Licht entlang der Achse, und der Strahl ist stark gebündelt.

**Warum bleibt N₂ stehen?** Vergleiche mit einem Eimer, der bis zum Überlauf gefüllt ist: Gießt du schneller nach, steigt der Stand nicht, es läuft nur mehr über. Stiege N₂ über den Schwellenwert, wäre die Verstärkung größer als der Verlust. Das Licht würde anwachsen und die angeregten Atome schneller abräumen, bis N₂ wieder an der Schwelle liegt.

Der 90-%-Spiegel lässt bei jedem Auftreffen 10 % durch statt 1 %. Dieser größere Verlust verlangt eine größere Verstärkung: Der Vorsprung N₂ − N₁ muss von 1 auf 10 Prozentpunkte steigen.`,
    zh: `原子有确定的[[energieniveau]]。如果光子的能量恰好等于两个能级之差，可能发生三种过程：

<ul><li>**吸收：**低能级原子吞下光子，升到高能级。</li><li>**自发辐射：**受激原子自己落回去，光子朝随机方向飞出。</li><li>**[[stimulierte_emission]]：**光子碰到受激原子，引出第二个光子，方向、频率和相位都相同。</li></ul>

在我们的简单模型中，光子对低能级原子和对高能级原子“起作用”的能力一样大。低能级原子较多时，被吞掉的光多于产生的光。只有出现反转时才反过来。

**为什么两个能级不够？**抽运光在两个方向上起作用：它把原子抬上去，也把受激原子打下来。此外还有只向下的自发跃迁。所以高能级的原子总是不到一半。

**第三个能级**把抽运和发射激光分开。灯把原子从能级 1 抬到能级 3，原子立即从那里落到能级 2。抽运光与跃迁 2 → 1 不匹配，不会把它们从能级 2 打回去。能级 2 寿命长（亚稳态），于是原子在那里积聚。

**镜子**让光一次又一次地穿过棒。斜着飞走的光子就损失掉了。因此主要是沿轴线的光在增强，光束高度集中。

**为什么 N₂ 停住了？**可以比作一个装到溢水口的桶：加水再快，水位也不升高，只是溢出得更多。如果 N₂ 超过阈值，增益就会大于损耗。光会增强，更快地清空受激原子，直到 N₂ 回到阈值。

90 % 的镜子每次被光照到时透过 10 %，而不是 1 %。损耗变大，需要更大的增益：领先量 N₂ − N₁ 必须从 1 个百分点升到 10 个百分点。`,
    en: `An atom has fixed [[energieniveau|energy levels]]. If the energy of a photon fits exactly the gap between two levels, three things can happen:

<ul><li>**Absorption:** a lower atom swallows the photon and moves up.</li><li>**Spontaneous emission:** an excited atom falls back by itself. The photon flies off in a random direction.</li><li>**[[stimulierte_emission|Stimulated emission]]:** a photon hits an excited atom and triggers a second photon with the same direction, frequency and phase.</li></ul>

In our simple model a photon is just as "effective" on a lower atom as on an upper one. With more atoms down, more light is swallowed than produced. Only with inversion is it the other way round.

**Why are two levels not enough?** The pump light acts in both directions: it lifts atoms up and also knocks excited ones down. On top of that comes spontaneous decay, which only leads down. So fewer than half always remain up.

**The third level** separates pumping from lasing. The lamp lifts atoms from level 1 to level 3. From there they drop at once to level 2. The pump light does not fit the transition 2 → 1 and does not bring them back from there. Level 2 is long-lived (metastable), so atoms collect in it.

**The mirrors** send the light through the rod again and again. Photons that fly off at an angle are lost. So it is mainly the light along the axis that grows, and the beam is tightly collimated.

**Why does N₂ stay put?** Compare a bucket filled up to its overflow: pour in faster and the level does not rise, only more spills over. If N₂ rose above the threshold value, the gain would exceed the loss. The light would grow and clear the excited atoms faster, until N₂ is back at the threshold.

The 90 % mirror lets 10 % through at each hit instead of 1 %. This larger loss demands a larger gain: the lead N₂ − N₁ has to rise from 1 to 10 percentage points.`
  },
  formula: {
    intro: {
      de: 'Im Gleichgewicht kommen in Niveau 2 pro Zeit genauso viele Atome an, wie es verlassen. Zeiten werden in der Lebensdauer τ des Niveaus 2 gemessen, N₁ und N₂ sind Anteile mit N₁ + N₂ = 1 (Niveau 3 leert sich sofort). Zwei Niveaus: W · (N₁ − N₂) = N₂. Drei Niveaus ohne Laserlicht: W · N₁ = N₂. Mit N₁ = 1 − N₂ löst du nach N₂ auf. Oberhalb der Schwelle bleibt N₂ = N_S, und alles Überzählige wird zu Laserlicht: W · (1 − N_S) = N_S + P.',
      zh: '在稳定状态下，单位时间内到达能级 2 的原子与离开它的一样多。时间以能级 2 的寿命 τ 为单位，N₁ 和 N₂ 是占比，N₁ + N₂ = 1（能级 3 立即排空）。二能级：W · (N₁ − N₂) = N₂。三能级且无激光时：W · N₁ = N₂。代入 N₁ = 1 − N₂，即可解出 N₂。超过阈值后 N₂ = N_th 保持不变，多出的部分全部变成激光：W · (1 − N_th) = N_th + P。',
      en: 'In the steady state as many atoms arrive in level 2 per unit time as leave it. Times are measured in the lifetime τ of level 2, and N₁ and N₂ are fractions with N₁ + N₂ = 1 (level 3 empties at once). Two levels: W · (N₁ − N₂) = N₂. Three levels without laser light: W · N₁ = N₂. Put in N₁ = 1 − N₂ and solve for N₂. Above the threshold N₂ = N_th stays fixed, and everything extra becomes laser light: W · (1 − N_th) = N_th + P.'
    },
    eq: {
      de: '2 Niveaus: N₂ = W / (2W + 1)    3 Niveaus: N₂ = W / (W + 1)    W_S = N_S / (1 − N_S)    P = W · (1 − N_S) − N_S',
      zh: '两能级：N₂ = W / (2W + 1)    三能级：N₂ = W / (W + 1)    W_th = N_th / (1 − N_th)    P = W · (1 − N_th) − N_th',
      en: '2 levels: N₂ = W / (2W + 1)    3 levels: N₂ = W / (W + 1)    W_th = N_th / (1 − N_th)    P = W · (1 − N_th) − N_th'
    },
    read: {
      de: 'Zwei Niveaus: N zwei gleich W durch 2 W plus 1. Drei Niveaus: W durch W plus 1. Schwellenpumprate gleich N S durch 1 minus N S. Leistung gleich W mal 1 minus N S, minus N S.',
      zh: '二能级：N₂ 等于 W 除以 2W 加 1。三能级：W 除以 W 加 1。阈值抽运速率等于 N_th 除以 1 减 N_th。功率等于 W 乘以 1 减 N_th，再减 N_th。',
      en: 'Two levels: N two equals W over 2 W plus 1. Three levels: W over W plus 1. The threshold pump rate equals N th over 1 minus N th. The power equals W times 1 minus N th, minus N th.'
    },
    symbols: [
      ['W', { de: 'Pumprate, in 1/τ', zh: '抽运速率，单位 1/τ', en: 'pump rate, in 1/τ' }],
      ['N₁, N₂', { de: 'Anteil der Atome in Niveau 1 und 2', zh: '处于能级 1 和 2 的原子占比', en: 'fraction of atoms in levels 1 and 2' }],
      [{ de: 'N_S', zh: 'N_th', en: 'N_th' }, { de: 'N₂ an der Schwelle (im Modell 0,505 bei 99 %, 0,55 bei 90 %)', zh: '阈值处的 N₂（模型中 99 % 时为 0.505，90 % 时为 0.55）', en: 'N₂ at the threshold (in the model 0.505 at 99 %, 0.55 at 90 %)' }],
      ['P', { de: 'Laserlicht: Photonen pro Atom und Zeit τ (Anzeige: 100 · P)', zh: '激光：每个原子在时间 τ 内的光子数（读数为 100 · P）', en: 'laser light: photons per atom in the time τ (readout: 100 · P)' }]
    ],
    example: {
      de: `**Zwei Niveaus, W = 3:** N₂ = 3 / 7 ≈ **43 %**.

**Schwellen:** 0,505 / 0,495 ≈ **1,02** bei 99 %, und 0,55 / 0,45 ≈ **1,22** bei 90 %. Darum läuft der Laser am Regler ab 1,1 beziehungsweise ab 1,3.

**Leistung bei W = 2:** Mit 99 % ist P = 2 · 0,495 − 0,505 = 0,485 (Anzeige **49**). Mit 90 % ist P = 2 · 0,45 − 0,55 = 0,35 (Anzeige **35**).`,
      zh: `**二能级，W = 3：**N₂ = 3 / 7 ≈ **43 %**。

**阈值：**99 % 时 0.505 / 0.495 ≈ **1.02**，90 % 时 0.55 / 0.45 ≈ **1.22**。所以用滑块时，激光器分别从 1.1 和 1.3 起工作。

**W = 2 时的功率：**99 % 时 P = 2 × 0.495 − 0.505 = 0.485（读数 **49**）。90 % 时 P = 2 × 0.45 − 0.55 = 0.35（读数 **35**）。`,
      en: `**Two levels, W = 3:** N₂ = 3 / 7 ≈ **43 %**.

**Thresholds:** 0.505 / 0.495 ≈ **1.02** at 99 %, and 0.55 / 0.45 ≈ **1.22** at 90 %. That is why on the slider the laser runs from 1.1 and from 1.3 respectively.

**Power at W = 2:** with 99 %, P = 2 · 0.495 − 0.505 = 0.485 (readout **49**). With 90 %, P = 2 · 0.45 − 0.55 = 0.35 (readout **35**).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Man muss nur stark genug pumpen, dann sind auch bei zwei Niveaus die meisten Atome oben.“', zh: '“只要抽运够强，二能级系统里大多数原子也会在高能级。”', en: '"Just pump hard enough, and even with two levels most atoms will be up."' },
      fix: { de: 'Stärkeres Pumplicht holt auch mehr Atome herunter. N₂ = W / (2W + 1) kommt der Hälfte immer näher, bleibt aber darunter.', zh: '抽运光越强，打下来的原子也越多。N₂ = W / (2W + 1) 越来越接近一半，但始终不到一半。', en: 'Stronger pump light also knocks more atoms down. N₂ = W / (2W + 1) gets closer and closer to one half but stays below it.' }
    },
    {
      claim: { de: '„Beim laufenden Laser sind umso mehr Atome oben, je stärker man pumpt.“', zh: '“激光器工作时，抽运越强，高能级原子越多。”', en: '"In a running laser, the harder you pump, the more atoms are up."' },
      fix: { de: 'Oberhalb der Schwelle bleibt N₂ praktisch fest. Die zusätzliche Anregung wird als Laserlicht abgerufen.', zh: '超过阈值后 N₂ 实际上保持不变。新增的激发以激光的形式被取走。', en: 'Above the threshold N₂ stays practically fixed. The extra excitation is taken away as laser light.' }
    },
    {
      claim: { de: '„Ein durchlässigerer Spiegel gibt immer mehr Strahlleistung.“', zh: '“镜子透得越多，光束功率一定越大。”', en: '"A more transparent mirror always gives more beam power."' },
      fix: { de: 'Nicht immer: Er hebt auch die Schwelle. Im Modell liefert bei W = 2 der 99-%-Spiegel 49, der 90-%-Spiegel nur 35. Echte Laser haben weitere Verluste, deshalb gibt es bei ihnen eine günstigste Reflexion dazwischen.', zh: '不一定：它同时提高了阈值。模型中 W = 2 时，99 % 的镜子给出 49，90 % 的镜子只给出 35。真实激光器还有其他损耗，所以存在一个居中的最佳反射率。', en: 'Not always: it also raises the threshold. In the model at W = 2 the 99 % mirror gives 49, the 90 % mirror only 35. Real lasers have further losses, so for them there is a best reflectivity in between.' }
    },
    {
      claim: { de: '„Ein Laser erzeugt durch die Verstärkung Energie.“', zh: '“激光器靠放大产生能量。”', en: '"A laser creates energy by amplifying."' },
      fix: { de: 'Jedes zusätzliche Photon nimmt seine Energie aus einem angeregten Atom. Diese stammt aus der Pumpe, und ein Teil geht als Wärme oder ungeordnetes Licht verloren.', zh: '每个新增光子的能量都来自一个受激原子。这能量由抽运提供，其中一部分以热或无序光的形式损失掉。', en: 'Each extra photon takes its energy from an excited atom. That energy comes from the pump, and part of it is lost as heat or random light.' }
    }
  ],
  life: {
    de: `**Daten:** In Glasfaserkabeln tragen Lichtpulse aus Halbleiterlasern Internetdaten über große Strecken. Auch CD- und Blu-ray-Spieler lesen ihre Scheiben mit kleinen Laserdioden. Diese werden nicht mit einer Lampe gepumpt, sondern mit elektrischem Strom.

**Werkzeug:** Starke Laser schneiden und schweißen Metall. In der Augenheilkunde formt man mit Laserpulsen die Hornhaut um.

**Geschichte:** Der erste Laser von 1960 war ein Rubinkristall, gepumpt mit einer Blitzlampe. Er arbeitete mit drei Niveaus, ähnlich wie dein Modell. Viele heutige Laser nutzen vier Niveaus, weil die Inversion dann leichter entsteht.

**Vorsicht:** Schau nie in einen Laserstrahl. Weil er so stark gebündelt ist, kann er die Netzhaut schädigen.`,
    zh: `**数据传输：**在光纤中，半导体激光器发出的光脉冲把互联网数据传到很远的地方。CD 和蓝光播放机也用小型激光二极管读盘。它们不是用灯抽运，而是用电流。

**工具：**强激光可以切割和焊接金属。眼科用激光脉冲改变角膜的形状。

**历史：**1960 年的第一台激光器是一块红宝石晶体，用闪光灯抽运。它使用三个能级，与你的模型类似。如今许多激光器使用四个能级，因为这样更容易形成反转。

**注意：**永远不要直视激光束。它高度集中，会损伤视网膜。`,
    en: `**Data:** in optical fibres, light pulses from semiconductor lasers carry internet data over long distances. CD and Blu-ray players also read their discs with small laser diodes. These are not pumped with a lamp but with electric current.

**Tools:** powerful lasers cut and weld metal. In eye medicine, laser pulses reshape the cornea.

**History:** the first laser, in 1960, was a ruby crystal pumped by a flash lamp. It worked with three levels, similar to your model. Many lasers today use four levels because inversion then builds up more easily.

**Caution:** never look into a laser beam. Because it is so tightly collimated, it can damage the retina.`
  },
  quiz: [
    {
      q: { de: 'Ein Zwei-Niveau-System wie im Modell wird mit W = 9 gepumpt. Wie groß ist N₂?', zh: '模型中那样的二能级系统以 W = 9 抽运。N₂ 是多少？', en: 'A two-level system as in the model is pumped with W = 9. How large is N₂?' },
      options: [{ de: 'etwa 47 %', zh: '约 47 %', en: 'about 47 %' }, { de: '90 %', zh: '90 %', en: '90 %' }, { de: 'etwa 53 %', zh: '约 53 %', en: 'about 53 %' }],
      answer: 0,
      explain: { de: 'N₂ = 9 / 19 ≈ 47 %. 90 % wäre die Formel für drei Niveaus ohne Laserlicht.', zh: 'N₂ = 9 / 19 ≈ 47 %。90 % 是套用了无激光时的三能级公式。', en: 'N₂ = 9 / 19 ≈ 47 %. 90 % would come from the formula for three levels without laser light.' }
    },
    {
      q: { de: 'Drei-Niveau-Modell: Wegen größerer Verluste liegt die Schwelle bei N₂ = 60 %. Welche Pumprate ist an der Schwelle nötig?', zh: '三能级模型：由于损耗更大，阈值处 N₂ = 60 %。达到阈值需要多大的抽运速率？', en: 'Three-level model: because of larger losses the threshold is at N₂ = 60 %. What pump rate is needed at the threshold?' },
      options: [{ de: 'W = 1,5', zh: 'W = 1.5', en: 'W = 1.5' }, { de: 'W = 0,6', zh: 'W = 0.6', en: 'W = 0.6' }, { de: 'W = 2,5', zh: 'W = 2.5', en: 'W = 2.5' }],
      answer: 0,
      explain: { de: 'W = 0,6 / (1 − 0,6) = 1,5.', zh: 'W = 0.6 / (1 − 0.6) = 1.5。', en: 'W = 0.6 / (1 − 0.6) = 1.5.' }
    },
    {
      q: { de: 'Ein Laser läuft oberhalb der Schwelle. Spiegel bleiben gleich, die Pumprate wird erhöht. Was passiert im Modell?', zh: '激光器在阈值以上工作。镜子不变，增大抽运速率。模型中会发生什么？', en: 'A laser runs above the threshold. The mirrors stay the same and the pump rate is raised. What happens in the model?' },
      options: [{ de: 'Die Leistung wächst, N₂ bleibt praktisch gleich.', zh: '功率增大，N₂ 实际上不变。', en: 'The power grows, N₂ stays practically the same.' }, { de: 'N₂ wächst, die Leistung bleibt gleich.', zh: 'N₂ 增大，功率不变。', en: 'N₂ grows, the power stays the same.' }, { de: 'Die Frequenz des Laserlichts steigt.', zh: '激光的频率升高。', en: 'The frequency of the laser light rises.' }],
      answer: 0,
      explain: { de: 'Die Schwelle legt N₂ fest. Die Frequenz wird durch den Abstand der Niveaus bestimmt, nicht durch die Pumpe.', zh: '阈值决定了 N₂。频率由能级差决定，与抽运无关。', en: 'The threshold fixes N₂. The frequency is set by the gap between the levels, not by the pump.' }
    }
  ],
  ledger: [
    { v: 43, calc: () => Math.round(3 / 7 * 100), note: 'N2 two-level W=3' },
    { v: 50, calc: () => Math.round((1 + 0.5 / 50) / 2 * 100 - 0.001), approx: true, note: 'readout N2 at 99 %' },
    { v: 55, calc: () => Math.round((1 + 5 / 50) / 2 * 100), note: 'readout N2 at 90 %' },
    { v: 4, calc: () => Math.round((1.1 * 0.495 - 0.505) * 100), note: 'P W=1.1 99 %' },
    { v: 14, calc: () => Math.round((1.3 * 0.495 - 0.505) * 100), note: 'P W=1.3 99 %' },
    { v: 4, calc: () => Math.round((1.3 * 0.45 - 0.55) * 100), note: 'P W=1.3 90 %' },
    { v: 49, calc: () => Math.round((2 * 0.495 - 0.505) * 100 + 0.001), note: 'P W=2 99 %' },
    { v: 35, calc: () => Math.round((2 * 0.45 - 0.55) * 100), note: 'P W=2 90 %' },
    { v: 98, calc: () => Math.round((3 * 0.495 - 0.505) * 100), note: 'P W=3 99 %' },
    { v: 80, calc: () => Math.round((3 * 0.45 - 0.55) * 100), note: 'P W=3 90 %' },
    { v: 0.505, calc: () => (1 + 0.5 / 50) / 2, note: 'N_th 99 %' },
    { v: 0.55, calc: () => (1 + 5 / 50) / 2, note: 'N_th 90 %' },
    { v: 1.02, calc: () => 0.505 / 0.495, note: 'W_th 99 %' },
    { v: 1.22, calc: () => 0.55 / 0.45, note: 'W_th 90 %' },
    { v: 0.485, calc: () => 2 * 0.495 - 0.505, note: 'P formula 99 %' },
    { v: 0.35, calc: () => 2 * 0.45 - 0.55, note: 'P formula 90 %' },
    { v: 47, calc: () => Math.round(9 / 19 * 100), note: 'quiz W=9' },
    { v: 1.5, calc: () => 0.6 / 0.4, note: 'quiz threshold' }
  ]
});
