/* Q-D06 · Wissen: Der Franck-Hertz-Versuch / 弗兰克-赫兹实验 / The Franck–Hertz experiment */
Lab.deep({
  id: 'Q-D06',
  lead: {
    de: 'Elektronen, die durch Quecksilberdampf fliegen, können an ein Atom nur ganz bestimmte Energiebeträge abgeben. Im Versuch mit Quecksilber zeigt sich vor allem der Betrag 4,9 eV. Das belegt, dass ein Atom nur diskrete [[energieniveau|Energieniveaus]] hat.',
    zh: '电子穿过汞蒸气时，只能把特定数值的能量交给原子，在汞的实验中主要出现的是 4.9 eV。这说明原子只有分立的[[energieniveau]]。',
    en: 'Electrons flying through mercury vapour can give an atom only very particular amounts of energy. In the experiment with mercury it is mainly the amount 4.9 eV that appears. This shows that an atom has only discrete [[energieniveau|energy levels]].'
  },
  seen: {
    de: `Die Röhre enthielt im Modell Quecksilberdampf bei etwa 180 °C. Die [[kathode|Kathode]] sendet Elektronen aus, die Spannung U beschleunigt sie zum Gitter, und zwischen Gitter und [[anode|Anode]] liegt eine Gegenspannung von 1,5 V.

Mit „Kennlinie aufnehmen“ wurde U von 0 bis 30 V erhöht und der Anodenstrom I aufgezeichnet. Die Kurve steigt insgesamt an, hat aber regelmäßig tiefe Einbrüche. Mit dem Schieberegler findest du zum Beispiel diese Werte:

<table><tr><th>U</th><th>I</th><th>Stelle</th></tr><tr><td>4,3 V</td><td>5,0 nA</td><td>erstes Maximum</td></tr><tr><td>5,5 V</td><td>1,6 nA</td><td>erstes Minimum</td></tr><tr><td>9,1 V</td><td>12,5 nA</td><td>zweites Maximum</td></tr><tr><td>10,4 V</td><td>3,5 nA</td><td>zweites Minimum</td></tr><tr><td>13,9 V</td><td>21,0 nA</td><td>drittes Maximum</td></tr><tr><td>15,3 V</td><td>5,5 nA</td><td>drittes Minimum</td></tr></table>

Die weiteren Minima liegen bei etwa 20,2 V und 25,1 V. Benachbarte Minima haben also immer den Abstand **4,9 V**.

Beim langsamen Erhöhen von 3 V auf 6 V erschien ab 4,9 V kurz vor dem Gitter eine violette Leuchtzone. Bei U = 15 V waren es drei Zonen, bei 33 %, 65 % und 98 % des Weges von der Kathode zum Gitter. Die violette Farbe ist nur eine Darstellung: Das Licht ist ultraviolett und unsichtbar.`,
    zh: `模型中的管子里是约 180 °C 的汞蒸气。[[kathode]]发射电子，电压 U 使它们向栅极加速，栅极和[[anode]]之间加有 1.5 V 的反向电压。

按“测量 I–U 曲线”后，U 从 0 增大到 30 V，阳极电流 I 被记录下来。曲线总体上升，但有规律地出现很深的低谷。用滑块可以找到例如下面这些值：

<table><tr><th>U</th><th>I</th><th>位置</th></tr><tr><td>4.3 V</td><td>5.0 nA</td><td>第一个极大值</td></tr><tr><td>5.5 V</td><td>1.6 nA</td><td>第一个极小值</td></tr><tr><td>9.1 V</td><td>12.5 nA</td><td>第二个极大值</td></tr><tr><td>10.4 V</td><td>3.5 nA</td><td>第二个极小值</td></tr><tr><td>13.9 V</td><td>21.0 nA</td><td>第三个极大值</td></tr><tr><td>15.3 V</td><td>5.5 nA</td><td>第三个极小值</td></tr></table>

其余极小值约在 20.2 V 和 25.1 V。所以相邻极小值的间距总是 **4.9 V**。

把电压从 3 V 慢慢增大到 6 V 时，从 4.9 V 起，栅极前出现一个紫色的发光区。U = 15 V 时有三个区，位于从阴极到栅极路程的 33 %、65 % 和 98 % 处。紫色只是一种画法：这种光是紫外光，人眼看不见。`,
    en: `In the model the tube held mercury vapour at about 180 °C. The [[kathode|cathode]] emits electrons, the voltage U accelerates them towards the grid, and between grid and [[anode|anode]] there is a counter-voltage of 1.5 V.

With "Record the characteristic" U was raised from 0 to 30 V and the anode current I was plotted. The curve rises overall but has deep dips at regular intervals. With the slider you find, for example, these values:

<table><tr><th>U</th><th>I</th><th>point</th></tr><tr><td>4.3 V</td><td>5.0 nA</td><td>first maximum</td></tr><tr><td>5.5 V</td><td>1.6 nA</td><td>first minimum</td></tr><tr><td>9.1 V</td><td>12.5 nA</td><td>second maximum</td></tr><tr><td>10.4 V</td><td>3.5 nA</td><td>second minimum</td></tr><tr><td>13.9 V</td><td>21.0 nA</td><td>third maximum</td></tr><tr><td>15.3 V</td><td>5.5 nA</td><td>third minimum</td></tr></table>

The further minima lie at about 20.2 V and 25.1 V. So neighbouring minima are always **4.9 V** apart.

While you slowly raised the voltage from 3 V to 6 V, a violet glowing zone appeared just in front of the grid from 4.9 V on. At U = 15 V there were three zones, at 33 %, 65 % and 98 % of the way from the cathode to the grid. The violet colour is only a way of drawing it: the light is ultraviolet and invisible.`
  },
  why: {
    de: `**Energie aus dem Feld.** Ein Elektron, das eine Spannung von 1 V durchläuft, gewinnt 1 [[elektronenvolt|eV]] Bewegungsenergie. Zwischen Kathode und Gitter wird es also immer schneller. Ohne Stöße käme es mit der Energie e · U am Gitter an.

**Elastische Stöße.** Im Modell gilt: Solange seine Energie unter 4,9 eV liegt, kann das Elektron das Atom nicht anregen. Es stößt dann nur [[elastischer_stoss|elastisch]]. Weil das Quecksilberatom rund 370 000-mal so schwer ist, prallt das Elektron ab wie eine kleine Kugel von einer schweren Kanonenkugel: Die Richtung ändert sich, die Energie bleibt fast gleich.

**Anregende Stöße.** Ab 4,9 eV kann das Atom die [[anregungsenergie]] aufnehmen. Es geht vom [[grundzustand]] in einen angeregten Zustand (im Modell den ersten). Das Elektron verliert genau 4,9 eV und behält nur den Rest.

**Warum sinkt der Strom?** Am Gitter zählt nur die übrige Energie. Die Anode erreicht nur, wer noch mindestens 1,5 eV hat. Bei U = 5,5 V erreicht ein Elektron die 4,9 eV kurz vor dem Gitter. Nach dem Stoß gewinnt es nur noch etwa 0,6 eV. Das reicht nicht: Die Gegenspannung schickt es zurück, es wird vom Gitter aufgenommen und fehlt im Anodenstrom.

**Warum steigt er wieder?** Bei größerem U findet der Stoß früher statt. Danach bleibt eine längere Strecke, um neue Energie zu gewinnen. Ab etwa U = 6,4 V reicht sie wieder, um die Gegenspannung zu überwinden. Gegen 9,8 V kann dasselbe Elektron ein zweites Mal anregen, und der Strom bricht erneut ein.

**Warum sind die Einbrüche weich?** Die Elektronen haben nicht alle genau dieselbe Energie. Das Modell verteilt sie ein wenig und lässt einen kleinen Teil des Stroms glatt ansteigen. Deshalb fällt der Strom schon kurz vor 4,9 V und wird nie ganz null, und die Minima liegen etwas oberhalb der Vielfachen von 4,9 V. Entscheidend ist ihr Abstand.

**Modell und Wirklichkeit.** Die Röhre ist idealisiert: Kontaktspannungen zwischen den Metallen werden vernachlässigt. In einer echten Röhre verschieben sie die ganze Kurve, sodass schon das erste Maximum an einer anderen Stelle liegen kann. Der Abstand der Minima bleibt davon fast unberührt, und deshalb misst man ihn und nicht die Lage eines einzelnen Minimums. Außerdem hat ein echtes Quecksilberatom weitere Niveaus, das niedrigste bei etwa 4,7 eV. In der Kennlinie setzt sich aber vor allem der Betrag 4,9 eV durch.`,
    zh: `**从电场得到能量。** 电子经过 1 V 的电压，动能增加 1 [[elektronenvolt|eV]]。所以从阴极到栅极，它越来越快。如果没有任何碰撞，它到达栅极时的能量是 e · U。

**弹性碰撞。** 在模型中，只要能量低于 4.9 eV，电子就无法激发原子，只能发生[[elastischer_stoss]]。由于汞原子大约比电子重 37 万倍，电子就像一颗小球撞在沉重的炮弹上一样弹开：方向改变，能量几乎不变。

**激发碰撞。** 能量达到 4.9 eV 后，原子可以吸收这份[[anregungsenergie]]，从[[grundzustand]]跃迁到一个激发态（模型中是第一激发态）。电子正好失去 4.9 eV，只保留剩下的部分。

**电流为什么下降？** 到了栅极，只看剩下的能量。只有还至少有 1.5 eV 的电子才能到达阳极。U = 5.5 V 时，电子在快到栅极处才达到 4.9 eV。碰撞之后它只能再获得约 0.6 eV。这不够：反向电压把它推回去，它被栅极收走，不再贡献阳极电流。

**为什么又上升？** U 更大时，碰撞发生得更早，之后有更长的路程重新获得能量。大约从 U = 6.4 V 起，能量又足以克服反向电压。接近 9.8 V 时，同一个电子可以第二次激发原子，电流再次下降。

**低谷为什么是圆滑的？** 电子的能量并不完全相同。模型让能量略有分散，并让一小部分电流平滑增长。因此电流在略低于 4.9 V 时就开始下降，而且从不降到零；极小值的位置也比 4.9 V 的整数倍略高。关键是它们之间的间距。

**模型与现实。** 模型中的管子是理想化的：忽略了金属之间的接触电压。在真实的管子里，接触电压会使整条曲线平移，因此第一个极大值就可能出现在别的位置。极小值的间距几乎不受影响，所以人们测量的是间距，而不是某一个极小值的位置。另外，真实的汞原子还有其他能级，最低的约在 4.7 eV；但在 I–U 曲线中起主要作用的是 4.9 eV。`,
    en: `**Energy from the field.** An electron that passes through a voltage of 1 V gains 1 [[elektronenvolt|eV]] of kinetic energy. So between cathode and grid it gets faster and faster. Without any collisions it would reach the grid with the energy e · U.

**Elastic collisions.** In the model, as long as its energy is below 4.9 eV, the electron cannot excite the atom. It only collides [[elastischer_stoss|elastically]]. Because the mercury atom is about 370,000 times as heavy, the electron bounces off like a small ball off a heavy cannonball: its direction changes, its energy stays almost the same.

**Exciting collisions.** From 4.9 eV on the atom can take up the [[anregungsenergie|excitation energy]]. It goes from the [[grundzustand|ground state]] to an excited state (in the model the first one). The electron loses exactly 4.9 eV and keeps only the rest.

**Why does the current drop?** At the grid only the remaining energy counts. Only an electron with at least 1.5 eV reaches the anode. At U = 5.5 V an electron reaches the 4.9 eV just before the grid. After the collision it gains only about 0.6 eV more. That is not enough: the counter-voltage sends it back, the grid collects it, and it is missing from the anode current.

**Why does it rise again?** With a larger U the collision happens earlier. Then a longer distance is left to gain new energy. From about U = 6.4 V it is enough again to overcome the counter-voltage. Towards 9.8 V the same electron can excite a second time, and the current collapses again.

**Why are the dips soft?** The electrons do not all have exactly the same energy. The model spreads it a little and lets a small part of the current rise smoothly. So the current already falls just below 4.9 V and never becomes zero, and the minima lie somewhat above the multiples of 4.9 V. What matters is their spacing.

**Model and reality.** The tube is idealised: contact voltages between the metals are neglected. In a real tube they shift the whole curve, so that even the first maximum can lie at a different place. The spacing of the minima is hardly affected, and that is why one measures the spacing and not the position of a single minimum. A real mercury atom also has further levels, the lowest at about 4.7 eV. In the characteristic, however, it is mainly the amount 4.9 eV that shows.`
  },
  formula: {
    intro: {
      de: 'Der Abstand ΔU der Minima liefert die Anregungsenergie. Das angeregte Atom gibt sie nach kurzer Zeit als ein [[photon|Photon]] wieder ab, wenn es direkt in den Grundzustand zurückkehrt. Daraus folgt die Wellenlänge.',
      zh: '极小值的间距 ΔU 给出激发能。受激原子很快直接回到基态时，把这份能量作为一个[[photon]]放出。由此得到波长。',
      en: 'The spacing ΔU of the minima gives the excitation energy. When the excited atom returns directly to the ground state after a short time, it releases this energy as one [[photon|photon]]. This gives the wavelength.'
    },
    eq: 'Eₐ = e · ΔU    λ = h · c / Eₐ',
    read: {
      de: 'E a gleich e mal Delta U. Lambda gleich h mal c durch E a.',
      zh: 'Eₐ 等于 e 乘 ΔU。λ 等于 h 乘 c 除以 Eₐ。',
      en: 'E a equals e times delta U. Lambda equals h times c divided by E a.'
    },
    symbols: [
      ['Eₐ', { de: 'Anregungsenergie, in eV', zh: '激发能，单位 eV', en: 'excitation energy, in eV' }],
      ['e', { de: 'Elementarladung', zh: '元电荷', en: 'elementary charge' }],
      ['ΔU', { de: 'Abstand benachbarter Minima, in V', zh: '相邻极小值的间距，单位 V', en: 'spacing of neighbouring minima, in V' }],
      ['h', { de: 'Plancksches Wirkungsquantum', zh: '普朗克常量', en: 'Planck constant' }],
      ['c', { de: 'Lichtgeschwindigkeit; h · c ≈ 1240 eV · nm', zh: '光速；h · c ≈ 1240 eV · nm', en: 'speed of light; h · c ≈ 1240 eV · nm' }],
      ['λ', { de: 'Wellenlänge des ausgesendeten Lichts, in nm', zh: '发出光的波长，单位 nm', en: 'wavelength of the emitted light, in nm' }]
    ],
    example: {
      de: `Die Minima bei 5,5 V und 10,4 V:

ΔU = 10,4 V − 5,5 V = 4,9 V, also Eₐ = **4,9 eV**

λ = 1240 eV · nm / 4,9 eV ≈ **253 nm**

Das liegt im Ultravioletten. Gemessen wird die Quecksilberlinie bei 253,7 nm.`,
      zh: `取 5.5 V 和 10.4 V 处的极小值：

ΔU = 10.4 V − 5.5 V = 4.9 V，所以 Eₐ = **4.9 eV**

λ = 1240 eV · nm / 4.9 eV ≈ **253 nm**

这在紫外区。实测的汞谱线在 253.7 nm。`,
      en: `The minima at 5.5 V and 10.4 V:

ΔU = 10.4 V − 5.5 V = 4.9 V, so Eₐ = **4.9 eV**

λ = 1240 eV · nm / 4.9 eV ≈ **253 nm**

This is in the ultraviolet. The mercury line is measured at 253.7 nm.`
    },
    deeper: {
      de: 'Wo liegen die Leuchtzonen? Im Modell ist das Feld zwischen Kathode und Gitter gleichmäßig. Die n-te Anregung geschieht dort, wo die durchlaufene Spannung n · 4,9 V beträgt, also beim Bruchteil s = n · 4,9 V / U des Weges. Für U = 15 V ergibt das etwa 0,33, 0,65 und 0,98. Die Zahl der Zonen ist die größte ganze Zahl n mit n · 4,9 V ≤ U.',
      zh: '发光区在哪里？模型中阴极和栅极之间的电场是均匀的。第 n 次激发发生在经过的电压为 n · 4.9 V 处，即路程的 s = n · 4.9 V / U 处。U = 15 V 时约为 0.33、0.65 和 0.98。发光区的个数是满足 n · 4.9 V ≤ U 的最大整数 n。',
      en: 'Where are the glowing zones? In the model the field between cathode and grid is uniform. The n-th excitation happens where the voltage passed through is n · 4.9 V, that is at the fraction s = n · 4.9 V / U of the way. For U = 15 V this gives about 0.33, 0.65 and 0.98. The number of zones is the largest whole number n with n · 4.9 V ≤ U.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Atom nimmt von jedem Elektron ein bisschen Energie auf.“', zh: '“原子从每个电子那里都吸收一点能量。”', en: '"An atom takes a little energy from every electron."' },
      fix: {
        de: 'Anregen lässt sich das Atom erst ab 4,9 eV, und dann nimmt es genau diesen Betrag auf. Beim elastischen Stoß darunter verliert das Elektron wegen des großen Massenunterschieds nur einen winzigen Bruchteil seiner Energie.',
        zh: '能量达到 4.9 eV 才能激发原子，而且原子吸收的正好是这个数值。低于它时发生弹性碰撞，由于质量相差悬殊，电子只损失极微小的一部分能量。',
        en: 'The atom can only be excited from 4.9 eV on, and then it takes up exactly this amount. In an elastic collision below that, the electron loses only a tiny fraction of its energy because the masses differ so much.'
      }
    },
    {
      claim: { de: '„Bei 4,9 V wird das Atom ionisiert.“', zh: '“4.9 V 时原子被电离了。”', en: '"At 4.9 V the atom is ionised."' },
      fix: {
        de: 'Bei 4,9 eV wird nur ein Elektron der Hülle auf ein höheres Niveau gehoben; es bleibt im Atom. Zum Ionisieren von Quecksilber braucht man etwa 10,4 eV.',
        zh: '4.9 eV 只是把原子中的一个电子提升到更高的能级，它仍留在原子里。电离汞原子大约需要 10.4 eV。',
        en: 'At 4.9 eV an electron of the atom is only lifted to a higher level; it stays in the atom. Ionising mercury needs about 10.4 eV.'
      }
    },
    {
      claim: { de: '„Das zweite Minimum zeigt, dass das Atom auch 9,8 eV aufnimmt.“', zh: '“第二个极小值说明原子也能吸收 9.8 eV。”', en: '"The second minimum shows that the atom also takes up 9.8 eV."' },
      fix: {
        de: 'Das Elektron stößt zweimal nacheinander, mit zwei verschiedenen Atomen, und gibt jedes Mal 4,9 eV ab. Deshalb gibt es ab 9,8 V auch zwei Leuchtzonen.',
        zh: '这是电子先后碰撞两次，先后撞上两个不同的原子，每次交出 4.9 eV。所以从 9.8 V 起也有两个发光区。',
        en: 'The electron collides twice, one after the other, with two different atoms, and gives off 4.9 eV each time. That is why there are also two glowing zones from 9.8 V on.'
      }
    }
  ],
  life: {
    de: `**Leuchtstofflampen** enthalten etwas Quecksilberdampf. Elektronen regen die Atome durch Stöße an, diese senden vor allem UV-Licht bei etwa 254 nm aus. Der Leuchtstoff an der Glaswand wandelt es in sichtbares Licht um.

**Entkeimungslampen** nutzen dieses UV-Licht direkt: Sie haben keinen Leuchtstoff und ein Glas, das die 254 nm durchlässt. In die Augen oder auf die Haut darf es nicht kommen.

**Leuchtreklame mit Neon** und **Natriumdampflampen** funktionieren nach demselben Prinzip. Weil jede Atomsorte eigene Energieniveaus hat, leuchtet Neon rot-orange und Natrium gelb.

In der nächsten Lektion, **Die Röntgenröhre: Bremsspektrum und Linien**, haben die Elektronen tausendmal mehr Energie und schlagen sogar Elektronen aus den innersten Schalen.`,
    zh: `**荧光灯**里有少量汞蒸气。电子通过碰撞激发原子，原子主要发出约 254 nm 的紫外光。玻璃内壁上的荧光粉把它转化为可见光。

**杀菌灯**直接利用这种紫外光：它没有荧光粉，玻璃能让 254 nm 的光透过。这种光不能照到眼睛或皮肤上。

**霓虹灯**（氖）和**钠蒸气灯**的工作原理相同。由于每种原子都有自己的能级，氖发红橙色光，钠发黄光。

下一课**X 射线管：轫致谱与特征谱线**里，电子的能量要大上千倍，甚至能把最内层的电子打出来。`,
    en: `**Fluorescent lamps** contain a little mercury vapour. Electrons excite the atoms by collisions, and these mainly emit UV light at about 254 nm. The phosphor coating on the glass turns it into visible light.

**Germicidal lamps** use this UV light directly: they have no phosphor and a glass that lets the 254 nm through. It must not reach the eyes or the skin.

**Neon signs** and **sodium-vapour lamps** work on the same principle. Because every kind of atom has its own energy levels, neon glows red-orange and sodium yellow.

In the next lesson, **The X-ray tube: continuous spectrum and lines**, the electrons have a thousand times more energy and even knock electrons out of the innermost shells.`
  },
  quiz: [
    {
      q: { de: 'Im Modell (Anregungsenergie 4,9 eV, ideale Röhre): Wie viele Leuchtzonen gibt es zwischen Kathode und Gitter bei U = 22 V?', zh: '在模型中（激发能 4.9 eV，理想管子）：U = 22 V 时，阴极和栅极之间有几个发光区？', en: 'In the model (excitation energy 4.9 eV, ideal tube): how many glowing zones are there between cathode and grid at U = 22 V?' },
      options: [{ de: '4', zh: '4 个', en: '4' }, { de: '5', zh: '5 个', en: '5' }, { de: '2', zh: '2 个', en: '2' }],
      answer: 0,
      explain: { de: '4 · 4,9 V = 19,6 V liegt unter 22 V, aber 5 · 4,9 V = 24,5 V nicht. Also vier Zonen.', zh: '4 × 4.9 V = 19.6 V 小于 22 V，但 5 × 4.9 V = 24.5 V 大于它。所以是四个区。', en: '4 · 4.9 V = 19.6 V is below 22 V, but 5 · 4.9 V = 24.5 V is not. So there are four zones.' }
    },
    {
      q: { de: 'Ein Elektron mit 7 eV regt ein Quecksilberatom auf das Niveau bei 4,9 eV an. Wie viel Bewegungsenergie hat es danach ungefähr?', zh: '一个 7 eV 的电子把一个汞原子激发到 4.9 eV 的能级。之后它大约还有多少动能？', en: 'An electron with 7 eV excites a mercury atom to the level at 4.9 eV. About how much kinetic energy does it have afterwards?' },
      options: [{ de: '2,1 eV', zh: '2.1 eV', en: '2.1 eV' }, { de: '0 eV', zh: '0 eV', en: '0 eV' }, { de: '7 eV', zh: '7 eV', en: '7 eV' }],
      answer: 0,
      explain: { de: 'Das Atom nimmt genau 4,9 eV auf, der Rest bleibt beim Elektron: 7 eV − 4,9 eV = 2,1 eV.', zh: '原子正好吸收 4.9 eV，剩下的留给电子：7 eV − 4.9 eV = 2.1 eV。', en: 'The atom takes up exactly 4.9 eV, the rest stays with the electron: 7 eV − 4.9 eV = 2.1 eV.' }
    },
    {
      q: { de: 'In einer Röhre mit einem anderen Gas sind die Atome erst ab 2,5 eV anregbar. Wie groß ist der Abstand benachbarter Stromminima ungefähr?', zh: '在另一种气体的管子里，原子要 2.5 eV 才能被激发。相邻电流极小值的间距大约是多少？', en: 'In a tube with another gas the atoms can only be excited from 2.5 eV on. About how far apart are neighbouring current minima?' },
      options: [{ de: '2,5 V', zh: '2.5 V', en: '2.5 V' }, { de: '4,9 V', zh: '4.9 V', en: '4.9 V' }, { de: '1,5 V', zh: '1.5 V', en: '1.5 V' }],
      answer: 0,
      explain: { de: 'Für jeden weiteren anregenden Stoß braucht ein Elektron zusätzlich 2,5 eV, also 2,5 V mehr. Die Gegenspannung verschiebt die Kurve, bestimmt aber nicht den Abstand.', zh: '电子每多做一次激发碰撞就要多 2.5 eV，即电压多 2.5 V。反向电压影响曲线的位置，但不决定间距。', en: 'For each further exciting collision an electron needs another 2.5 eV, i.e. 2.5 V more. The counter-voltage shifts the curve but does not set the spacing.' }
    }
  ],
  ledger: (() => {
    const I = U => { const sg = x => 1 / (1 + Math.exp(-x)); let S = 0, w = 0; for (let k = 0; k <= 240; k++) { const x = -3 + k * 0.025, g = Math.exp(-x * x / 2), u = U + x * 0.35, r = u <= 0 ? 0 : u - 4.9 * Math.floor(u / 4.9); S += g * sg((r - 1.5) / 0.25); w += g; } return 0.9 * U ** 1.2 * (0.85 * S / w + 0.15 * sg((U - 1.5) / 0.3)); };
    const ext = (a, b, s) => { let best = a, v = -Infinity; for (let k = Math.round(a * 10); k <= Math.round(b * 10); k++) if (s * I(k / 10) > v) { v = s * I(k / 10); best = k / 10; } return best; };
    return [
      { v: 4.9, calc: () => 10.4 - 5.5, note: 'spacing' }, { v: 254, calc: () => Math.round(253.7), note: 'UV line' },
      { v: 4.3, calc: () => ext(3, 5.5, 1), note: 'first max' }, { v: 5.0, calc: () => I(4.3), note: 'I at 4.3' },
      { v: 5.5, calc: () => ext(4.5, 7, -1), note: 'first min' }, { v: 1.6, calc: () => I(5.5), note: 'I at 5.5' },
      { v: 9.1, calc: () => ext(7, 10.4, 1), note: 'second max' }, { v: 12.5, calc: () => I(9.1), note: 'I at 9.1' },
      { v: 10.4, calc: () => ext(9.5, 12, -1), note: 'second min' }, { v: 3.5, calc: () => I(10.4), note: 'I at 10.4' },
      { v: 13.9, calc: () => ext(12, 15, 1), note: 'third max' }, { v: 21.0, calc: () => I(13.9), note: 'I at 13.9' },
      { v: 15.3, calc: () => ext(14, 17, -1), note: 'third min' }, { v: 5.5, calc: () => I(15.3), note: 'I at 15.3' },
      { v: 20.2, calc: () => ext(19, 22, -1), note: 'fourth min' }, { v: 25.1, calc: () => ext(24, 27, -1), note: 'fifth min' },
      { v: 33, calc: () => 4.9 / 15 * 100, note: 'zone 1 %' }, { v: 65, calc: () => 9.8 / 15 * 100, note: 'zone 2 %' }, { v: 98, calc: () => 14.7 / 15 * 100, note: 'zone 3 %' },
      { v: 370000, calc: () => Math.round(200.59 * 1.66054e-27 / 9.109e-31 / 10000) * 10000, note: 'Hg / electron mass' },
      { v: 0.6, calc: () => 5.5 - 4.9, note: 'rest at 5.5 V' }, { v: 6.4, calc: () => 4.9 + 1.5, note: 'collector reached again' },
      { v: 9.8, calc: () => 2 * 4.9, note: 'two excitations' },
      { v: 4.7, calc: () => Math.round(4.667 * 10) / 10, note: 'lowest real Hg level (6 3P0)' },
      { v: 253, calc: () => 1240 / 4.9, note: 'wavelength' },
      { v: 0.33, calc: () => 4.9 / 15, note: 's1' }, { v: 0.65, calc: () => 9.8 / 15, note: 's2' }, { v: 0.98, calc: () => 14.7 / 15, note: 's3' },
      { v: 19.6, calc: () => 4 * 4.9, note: 'quiz' }, { v: 24.5, calc: () => 5 * 4.9, note: 'quiz' }, { v: 2.1, calc: () => 7 - 4.9, note: 'quiz' }
    ];
  })()
});
