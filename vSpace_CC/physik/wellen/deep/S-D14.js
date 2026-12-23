/* S-D14 · Wissen: Reflexion am festen und am losen Ende / 固定端与自由端反射 / Reflection at a fixed and at a free end */
Lab.deep({
  id: 'S-D14',
  lead: {
    de: 'Am Ende eines Seils wird ein Puls zurückgeworfen. **Wie** er zurückkommt, entscheidet das Ende: Am festen Ende kommt er umgedreht zurück, am losen Ende so, wie er hingelaufen ist.',
    zh: '脉冲传到绳子末端时会被反射回来。它**以什么样子**返回，取决于末端：在固定端倒转返回，在自由端则保持原来的朝向返回。',
    en: 'At the end of a rope a pulse is thrown back. **How** it comes back depends on the end: at a fixed end it returns upside down, at a free end the same way up as it went.'
  },
  seen: {
    de: `Ein einzelner Wellenberg der Höhe 1 startet bei einem Fünftel der Seillänge und läuft nach rechts. Mit dem Regler „Zeit“ hast du den Film selbst weitergedreht. Dabei bedeutet t = 1: Die Welle ist so weit gelaufen, wie das Seil lang ist.

Zuerst war das Ende an der **Wand** fest. Bei t = 0,80 erreicht die Mitte des Pulses das Ende, und in diesem Augenblick ist das ganze Seil gerade. Danach taucht ein **Wellental** auf und läuft nach links. Bei t = 1,60 ist es wieder an der Startstelle.

Dann saß das Ende an einem **Ring auf einer Stange**. Du hattest vorhergesagt, was zurückläuft, und gesehen: ein Wellenberg. Zuletzt hast du den höchsten Stand des Rings gesucht. Unter dem Regler zeigt das Labor die Auslenkung am Seilende:

<table><tr><th>t</th><th>festes Ende</th><th>loses Ende</th></tr><tr><td>0,00</td><td>0,00</td><td>0,00</td></tr><tr><td>0,70</td><td>0,00</td><td>0,50</td></tr><tr><td>0,75</td><td>0,00</td><td>1,41</td></tr><tr><td>0,80</td><td>0,00</td><td>**2,00**</td></tr><tr><td>0,90</td><td>0,00</td><td>0,50</td></tr><tr><td>1,60</td><td>0,00</td><td>0,00</td></tr></table>

Das feste Ende bleibt immer bei 0. Der Ring schnellt kurz auf das Doppelte der Pulshöhe und sinkt wieder zurück.`,
    zh: `一个高度为 1 的单独波峰，从绳长五分之一处出发向右传播。你用“时间”滑块自己一帧一帧地推进。这里 t = 1 表示：波传过的距离正好等于绳长。

起初绳端固定在**墙**上。t = 0.80 时脉冲中心到达绳端，就在这一瞬间整根绳子是直的。之后出现一个**波谷**，向左传播。t = 1.60 时它回到出发的位置。

然后绳端换成了**套在杆上的环**。你先预测返回的是什么，再看到结果：波峰。最后你寻找环升得最高的时刻。滑块下方显示绳端位移：

<table><tr><th>t</th><th>固定端</th><th>自由端</th></tr><tr><td>0.00</td><td>0.00</td><td>0.00</td></tr><tr><td>0.70</td><td>0.00</td><td>0.50</td></tr><tr><td>0.75</td><td>0.00</td><td>1.41</td></tr><tr><td>0.80</td><td>0.00</td><td>**2.00**</td></tr><tr><td>0.90</td><td>0.00</td><td>0.50</td></tr><tr><td>1.60</td><td>0.00</td><td>0.00</td></tr></table>

固定端的位移始终是 0。环则短暂地冲到脉冲高度的两倍，然后又落回去。`,
    en: `A single crest of height 1 starts one fifth of the way along the rope and runs to the right. With the "Time" slider you moved the film on yourself. Here t = 1 means: the wave has travelled as far as the rope is long.

First the end was fixed to the **wall**. At t = 0.80 the centre of the pulse reaches the end, and at this instant the whole rope is straight. Then a **trough** appears and runs to the left. At t = 1.60 it is back at the starting place.

Then the end sat on a **ring on a rod**. You had predicted what would run back, and you saw it: a crest. Finally you looked for the highest position of the ring. Below the slider the lab shows the displacement at the end of the rope:

<table><tr><th>t</th><th>fixed end</th><th>free end</th></tr><tr><td>0.00</td><td>0.00</td><td>0.00</td></tr><tr><td>0.70</td><td>0.00</td><td>0.50</td></tr><tr><td>0.75</td><td>0.00</td><td>1.41</td></tr><tr><td>0.80</td><td>0.00</td><td>**2.00**</td></tr><tr><td>0.90</td><td>0.00</td><td>0.50</td></tr><tr><td>1.60</td><td>0.00</td><td>0.00</td></tr></table>

The fixed end always stays at 0. The ring shoots up to twice the pulse height for a moment and sinks back again.`
  },
  why: {
    de: `Jedes Seilstück wird von seinen Nachbarn mitgezogen. So wandert der Puls. Am Ende fehlt der rechte Nachbar, und was stattdessen dort ist, bestimmt das Ergebnis.

**Festes Ende:** Der ankommende Wellenberg will das Ende nach oben reißen. Die Wand gibt nicht nach. Nach dem Wechselwirkungsgesetz (actio = reactio) zieht sie mit gleich großer Kraft nach unten am Seil. Dieser Ruck nach unten erzeugt einen neuen Puls, und zwar ein Tal.

**Loses Ende:** Der leichte Ring gleitet reibungsfrei. Nichts hält ihn oben oder unten fest. Er wird hochgezogen. Rechts hängt kein weiteres Seilstück, das mitbewegt werden muss und ihn dabei zurückhält. Darum steigt das Ende höher als der Puls, und dieses angehobene Ende schickt wieder einen Berg zurück.

Ein Vergleich: Stell dir eine Reihe von Menschen vor, die sich an den Händen halten. Ist der letzte an ein Geländer geklammert, wird jeder Ruck dort hart gestoppt. Steht er frei, schwingt er weiter aus als die anderen, weil ihn niemand auf der anderen Seite bremst.

**Der Spiegeltrick:** Denk dir das Seil hinter dem Ende verlängert. Von dort läuft ein gedachter Spiegelpuls dem echten entgegen. Beide überlagern sich ([[superposition|Superposition]]): Ihre Auslenkungen werden einfach addiert. Beim festen Ende ist der Spiegelpuls umgedreht, am Ende heben sich beide auf. Beim losen Ende steht er aufrecht, am Ende verdoppelt sich die Auslenkung. Nach der Begegnung läuft der Spiegelpuls auf dem echten Seil weiter: Er ist der reflektierte Puls. Genau so rechnet auch das Labor.`,
    zh: `每一小段绳子都被它的邻居拉着走，脉冲就这样向前传。到了末端，右边的邻居没有了，取而代之的是什么，就决定了结果。

**固定端：** 到来的波峰想把绳端向上扯。墙不让步。根据牛顿第三定律（作用力与反作用力），墙以同样大小的力向下拉绳子。这一下向下的猛拉产生一个新的脉冲，而且是波谷。

**自由端：** 轻环可以无摩擦地滑动，没有什么把它在上下方向固定住。它被拉起来。右边没有下一段绳子需要它带动，也就没有什么把它往回拖住。因此绳端升得比脉冲更高，而这个抬起的末端又向回送出一个波峰。

打个比方：想象一排手拉手的人。如果最后一个人紧紧抓住栏杆，每一下拉扯到那里都被硬生生止住。如果他无所依靠，他会比别人甩得更远，因为另一边没有人拖住他。

**镜像法：** 设想绳子在末端后面继续延伸。一个假想的镜像脉冲从那边迎着真实脉冲传来。两者发生[[superposition|叠加]]：位移直接相加。固定端时镜像脉冲是倒的，在端点处两者抵消。自由端时它是正的，端点处位移加倍。相遇之后，镜像脉冲继续在真实的绳子上传播：它就是反射脉冲。实验室正是这样计算的。`,
    en: `Every piece of rope is pulled along by its neighbours. That is how the pulse travels. At the end the right-hand neighbour is missing, and what is there instead decides the result.

**Fixed end:** the arriving crest tries to yank the end upwards. The wall does not give way. By Newton's third law (action = reaction) it pulls down on the rope with an equally large force. This downward jerk creates a new pulse, namely a trough.

**Free end:** the light ring slides without friction. Nothing holds it up or down. It is pulled up. On the right there is no further piece of rope that it would have to move and that would hold it back. So the end rises higher than the pulse, and this raised end sends a crest back again.

A comparison: imagine a row of people holding hands. If the last one clings to a railing, every jerk is stopped hard there. If they stand free, they swing further out than the others, because nobody on the other side holds them back.

**The mirror trick:** imagine the rope continued beyond the end. From there an imaginary mirror pulse runs towards the real one. The two superpose ([[superposition|superposition]]): their displacements are simply added. For a fixed end the mirror pulse is inverted, and at the end the two cancel. For a free end it is upright, and at the end the displacement doubles. After the meeting the mirror pulse runs on along the real rope: it is the reflected pulse. This is exactly how the lab calculates.`
  },
  formula: {
    intro: {
      de: 'Direkt am Seilende treffen sich der ankommende und der zurücklaufende Puls. Die Auslenkung dort ist ihre Summe:',
      zh: '在绳的末端，到来的脉冲和返回的脉冲相遇。那里的位移是两者之和：',
      en: 'Right at the end of the rope the arriving and the returning pulse meet. The displacement there is their sum:'
    },
    eq: { de: 'y_Ende = y_ein + y_rück    fest: y_rück = −y_ein    lose: y_rück = +y_ein', zh: 'y_端 = y_入 + y_反    固定端：y_反 = −y_入    自由端：y_反 = +y_入', en: 'y_end = y_in + y_back    fixed: y_back = −y_in    free: y_back = +y_in' },
    read: {
      de: 'Auslenkung am Ende gleich ankommende plus zurücklaufende Auslenkung. Am festen Ende ergibt das immer null, am losen Ende das Doppelte.',
      zh: '末端位移等于入射位移加反射位移。固定端的结果总是零，自由端是两倍。',
      en: 'The displacement at the end equals the arriving plus the returning displacement. At a fixed end this always gives zero, at a free end twice the value.'
    },
    symbols: [
      ['y_ein', { de: 'Auslenkung, die der ankommende Puls allein am Ende hätte (hier in Vielfachen der Pulshöhe)', zh: '若只有入射脉冲，末端会有的位移（这里以脉冲高度为单位）', en: 'displacement the arriving pulse alone would have at the end (here in multiples of the pulse height)' }],
      ['y_rück', { de: 'Auslenkung des reflektierten Pulses am Ende', zh: '反射脉冲在末端的位移', en: 'displacement of the reflected pulse at the end' }],
      ['y_Ende', { de: 'tatsächliche Auslenkung des Seilendes', zh: '绳端的实际位移', en: 'actual displacement of the end of the rope' }]
    ],
    example: {
      de: `Die Mitte des Pulses muss 1 − 0,2 = 0,8 Seillängen bis zum Ende laufen. Darum ist der Höhepunkt bei **t = 0,8**.

Dort ist y_ein = 1. Loses Ende: y_Ende = 1 + 1 = **2**. Festes Ende: y_Ende = 1 − 1 = **0**.

Bei t = 0,75 ist die Mitte noch ein kleines Stück entfernt, y_ein ist etwa 0,707. Der Ring steht dann bei 2 · 0,707 ≈ 1,41, wie in der Tabelle.`,
      zh: `脉冲中心到末端要走 1 − 0.2 = 0.8 个绳长，所以最高点出现在 **t = 0.8**。

这时 y_入 = 1。自由端：y_端 = 1 + 1 = **2**。固定端：y_端 = 1 − 1 = **0**。

t = 0.75 时中心还差一小段，y_入 约为 0.707。环的高度就是 2 × 0.707 ≈ 1.41，和表中一致。`,
      en: `The centre of the pulse has to travel 1 − 0.2 = 0.8 rope lengths to the end. That is why the peak is at **t = 0.8**.

There y_in = 1. Free end: y_end = 1 + 1 = **2**. Fixed end: y_end = 1 − 1 = **0**.

At t = 0.75 the centre is still a little way off, y_in is about 0.707. The ring then stands at 2 · 0.707 ≈ 1.41, as in the table.`
    },
    deeper: {
      de: 'Für das ganze Seil (Länge L, Pulsform g, Start bei x₀, Geschwindigkeit v) gilt: y(x, t) = g(x − x₀ − vt) ∓ g(2L − x − x₀ − vt), mit „−“ für das feste und „+“ für das lose Ende. Setzt du x = L ein, sind beide Argumente gleich: Die Summe ist 0 oder 2g. Am losen Ende ist außerdem die Steigung des Seils am Ende immer null, denn die reibungsfreie Stange übt keine Kraft nach oben oder unten aus. Ein schräges Seil würde den fast masselosen Ring deshalb sofort verschieben, bis das Seil dort wieder waagerecht ist.',
      zh: '对整根绳子（长 L，脉冲形状 g，起点 x₀，速度 v）有：y(x, t) = g(x − x₀ − vt) ∓ g(2L − x − x₀ − vt)，固定端取“−”，自由端取“+”。代入 x = L，两个自变量相同：和为 0 或 2g。另外，在自由端处绳子的斜率总是零，因为无摩擦的杆在上下方向不施力。倾斜的绳子会立刻拉动几乎没有质量的环，直到绳子在该处重新水平。',
      en: 'For the whole rope (length L, pulse shape g, start at x₀, speed v): y(x, t) = g(x − x₀ − vt) ∓ g(2L − x − x₀ − vt), with "−" for the fixed and "+" for the free end. Put in x = L and both arguments are equal: the sum is 0 or 2g. At the free end the slope of the rope at the end is also always zero, because the frictionless rod exerts no upward or downward force. A slanted rope would therefore move the almost massless ring at once, until the rope there is level again.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei t = 0,8 ist das Seil am festen Ende ganz gerade, also ist der Puls verschwunden.“', zh: '“固定端情况下 t = 0.8 时绳子完全是直的，所以脉冲消失了。”', en: '"At t = 0.8 the rope with the fixed end is completely straight, so the pulse has vanished."' },
      fix: {
        de: 'Das Seil hat nur für einen Augenblick die gerade Form, aber die Teile nahe dem Ende bewegen sich dabei schnell. Die Energie steckt in dieser Bewegung. Gleich danach entsteht daraus das Wellental.',
        zh: '绳子只是在一瞬间呈直线，但靠近末端的部分正在快速运动。能量就储存在这种运动里。紧接着就由此形成波谷。',
        en: 'The rope has the straight shape only for an instant, while the parts near the end are moving fast. The energy is in that motion. Right afterwards the trough arises from it.'
      }
    },
    {
      claim: { de: '„Der Ring steigt doppelt so hoch, also entsteht dort Energie.“', zh: '“环升到两倍高度，说明那里产生了能量。”', en: '"The ring rises twice as high, so energy is created there."' },
      fix: {
        de: 'Die doppelte Höhe entsteht, weil sich der ankommende und der zurücklaufende Puls addieren; von jedem liegt jetzt nur die Hälfte auf dem Seil. In diesem Moment ist das Seil kurz in Ruhe, die ganze Energie steckt in der gespannten Verformung. Es ist nicht mehr als vorher.',
        zh: '两倍高度来自入射脉冲和反射脉冲的叠加；此刻两者各只有一半在绳子上。这一瞬间绳子短暂静止，全部能量储存在绷紧的形变中。总量并不比原来多。',
        en: 'The double height arises because the arriving and the returning pulse add up; only half of each is on the rope now. At this moment the rope is briefly at rest, and all the energy is in the stretched shape. It is no more than before.'
      }
    },
    {
      claim: { de: '„Am losen Ende gibt es nichts, was zurückwerfen könnte.“', zh: '“自由端没有东西能把波弹回来。”', en: '"At a free end there is nothing that could throw the wave back."' },
      fix: {
        de: 'Auch das Ende des Seils selbst ist eine Grenze: Dahinter gibt es kein Seil, das die Energie weitertragen könnte. Wird sie dort nicht aufgenommen, muss sie zurücklaufen, und weder der leichte Ring noch die reibungsfreie Stange nehmen sie auf.',
        zh: '绳子的末端本身就是一个边界：后面没有绳子能把能量继续带走。既然没有别的东西吸收能量（这里环和杆都不吸收），它只能返回。',
        en: 'The end of the rope is itself a boundary: beyond it there is no rope to carry the energy on. It has to run back if nothing absorbs it, and here neither ring nor rod does.'
      }
    },
    {
      claim: { de: '„Phasensprung heißt: Der Puls wartet an der Wand eine halbe Welle lang.“', zh: '“相位突变是指脉冲在墙边等了半个波。”', en: '"Phase jump means the pulse waits at the wall for half a wave."' },
      fix: {
        de: 'Niemand wartet. Der [[phasensprung|Phasensprung]] beschreibt die Umkehr: Bei einer Sinuswelle sieht „alle Auslenkungen umdrehen“ genauso aus wie „um eine halbe [[wellenlaenge|Wellenlänge]] verschieben“.',
        zh: '没有任何东西在等待。[[phasensprung]]描述的是倒转：对正弦波来说，“所有位移反号”看起来和“错开半个[[wellenlaenge]]”完全一样。',
        en: 'Nothing waits. The [[phasensprung|phase jump]] describes the inversion: for a sine wave, "flip every displacement" looks just like "shift by half a [[wellenlaenge|wavelength]]".'
      }
    }
  ],
  life: {
    de: `**Gitarre:** Die Saite ist an beiden Enden fest. Laufen Wellen hin und her, überlagern sie sich zu [[stehende_welle|stehenden Wellen]] mit [[schwingungsknoten|Knoten]] an beiden Enden. Nur solche Schwingungen passen auf die Saite, deshalb hat sie ihre bestimmten Töne.

**Flöte:** Am offenen Ende wird ein großer Teil des Schalls zurückgeworfen, obwohl dort keine Wand ist. Für die Auslenkung der Luft wirkt das Ende wie ein loses Ende, für den Druck dagegen wie ein festes.

**Kabelprüfung:** Techniker schicken einen Spannungspuls in ein langes Kabel. Bei einem Bruch kommt er mit gleichem Vorzeichen zurück, bei einem Kurzschluss umgedreht. Aus der Laufzeit und der bekannten Signalgeschwindigkeit folgt, wo der Fehler sitzt.

**Seifenblase:** Licht macht bei der Reflexion an der Vorderseite der dünnen Haut (Übergang zum optisch dichteren Stoff) einen Phasensprung, an der Rückseite nicht. Die beiden reflektierten Anteile löschen sich an einer extrem dünnen Stelle fast aus, darum sieht sie im reflektierten Licht dunkel aus.

Was passiert, wenn eine Welle nicht an ein Ende stößt, sondern in ein Gebiet mit anderer Geschwindigkeit läuft, zeigt die nächste Lektion: die **Brechung von Wasserwellen**.`,
    zh: `**吉他：** 弦的两端都是固定的。波来回传播，叠加成[[stehende_welle]]，两端是[[schwingungsknoten]]。只有这样的振动才能“装”在弦上，所以弦有自己确定的音。

**长笛：** 在开口端，大部分声波也会被反射，虽然那里没有墙。对空气的位移来说，开口端像自由端；对压强来说，则像固定端。

**电缆检测：** 技术人员向长电缆发送一个电压脉冲。遇到断线，它以同号返回；遇到短路，则反号返回。根据往返时间和已知的信号速度就能找出故障位置。

**肥皂泡：** 光在薄膜前表面（从空气射向光密介质）反射时发生相位突变，在后表面反射时则没有。在极薄处，这两部分反射光几乎完全抵消，所以那里在反射光下看起来是暗的。

如果波不是撞到末端，而是进入一个波速不同的区域，会发生什么？下一课**水波的折射**会告诉你。`,
    en: `**Guitar:** the string is fixed at both ends. Waves running back and forth superpose to [[stehende_welle|standing waves]] with [[schwingungsknoten|nodes]] at both ends. Only such vibrations fit on the string, which is why it has its particular notes.

**Flute:** at the open end a large part of the sound is reflected, although there is no wall. For the displacement of the air the end acts like a free end, but for the pressure like a fixed end.

**Cable testing:** technicians send a voltage pulse into a long cable. At a break it comes back with the same sign, at a short circuit inverted. The travel time and the known signal speed show where the fault is.

**Soap bubble:** light reflected at the front of the thin skin (going towards the optically denser material) undergoes a phase jump, light reflected at the back does not. At an extremely thin spot the two reflected parts almost cancel, so it looks dark in reflected light.

What happens when a wave does not hit an end but runs into a region with a different speed is shown in the next lesson: **Refraction of water waves**.`
  },
  quiz: [
    {
      q: { de: 'Ein Wellental der Tiefe 1 läuft auf ein loses Ende zu (leichter Ring, reibungsfrei). Was passiert?', zh: '一个深度为 1 的波谷传向自由端（轻环，无摩擦）。会发生什么？', en: 'A trough of depth 1 runs towards a free end (light ring, no friction). What happens?' },
      options: [
        { de: 'Der Ring geht bis 2 nach unten, ein Wellental läuft zurück.', zh: '环向下运动到 2，返回的是波谷。', en: 'The ring goes down to 2, and a trough runs back.' },
        { de: 'Der Ring geht bis 2 nach oben, ein Wellenberg läuft zurück.', zh: '环向上运动到 2，返回的是波峰。', en: 'The ring goes up to 2, and a crest runs back.' },
        { de: 'Der Ring geht bis 1 nach unten, ein Wellenberg läuft zurück.', zh: '环向下运动到 1，返回的是波峰。', en: 'The ring goes down to 1, and a crest runs back.' },
        { de: 'Der Ring bleibt in Ruhe, ein Wellental läuft zurück.', zh: '环保持静止，返回的是波谷。', en: 'The ring stays at rest, and a trough runs back.' }
      ],
      answer: 0,
      explain: { de: 'Am losen Ende bleibt das Vorzeichen erhalten, und die Auslenkungen addieren sich: Beide sind nach unten gerichtet.', zh: '在自由端符号保持不变，位移相加：两者都向下。', en: 'At a free end the sign is kept, and the displacements add: both point downwards.' }
    },
    {
      q: { de: 'Im Labor startet der Puls nun bei 0,4 Seillängen vom linken Ende statt bei 0,2; sonst bleibt alles gleich. Bei welchem t steht der Ring am höchsten?', zh: '假设实验中脉冲改从距左端 0.4 个绳长处出发（而不是 0.2），其他条件不变。t 为多少时环最高？', en: 'Suppose the pulse in the lab starts 0.4 rope lengths from the left end instead of 0.2; all else is the same. At which t is the ring highest?' },
      options: [
        { de: 't = 0,6', zh: 't = 0.6', en: 't = 0.6' },
        { de: 't = 0,4', zh: 't = 0.4', en: 't = 0.4' },
        { de: 't = 0,8', zh: 't = 0.8', en: 't = 0.8' },
        { de: 't = 1,4', zh: 't = 1.4', en: 't = 1.4' }
      ],
      answer: 0,
      explain: { de: 'Die Mitte muss noch 1 − 0,4 = 0,6 Seillängen laufen.', zh: '脉冲中心还要走 1 − 0.4 = 0.6 个绳长。', en: 'The centre still has to travel 1 − 0.4 = 0.6 rope lengths.' }
    },
    {
      q: { de: 'Ein Wellenberg wird zuerst an einem festen Ende reflektiert und läuft zurück zum anderen Seilende, das ebenfalls fest ist. Wie kommt er nach dieser zweiten Reflexion zurück (ohne Verluste)?', zh: '一个波峰先在固定端反射，再传回绳子另一端，那一端也是固定的。第二次反射后它以什么形式返回（无能量损失）？', en: 'A crest is first reflected at a fixed end and runs back to the other end of the rope, which is also fixed. How does it come back after this second reflection (no losses)?' },
      options: [
        { de: 'als Wellenberg', zh: '波峰', en: 'as a crest' },
        { de: 'als Wellental', zh: '波谷', en: 'as a trough' },
        { de: 'gar nicht, er hat sich aufgehoben', zh: '不再返回，它已经抵消了', en: 'not at all, it has cancelled itself' }
      ],
      answer: 0,
      explain: { de: 'Jede Reflexion am festen Ende dreht um: aus Berg wird Tal, aus Tal wieder Berg.', zh: '每次在固定端反射都倒转一次：波峰变波谷，波谷又变回波峰。', en: 'Every reflection at a fixed end inverts: crest becomes trough, trough becomes crest again.' }
    }
  ],
  ledger: [
    { v: 0.5, calc: () => 2 * Math.exp(-0.01 / 0.0072), note: 'ring at t = 0.70 and 0.90' },
    { v: 1.41, calc: () => 2 * Math.exp(-0.0025 / 0.0072), note: 'ring at t = 0.75' },
    { v: 2, calc: () => 2 * Math.exp(0), note: 'ring at t = 0.8' },
    { v: 0.8, calc: () => 1 - 0.2, note: 'time pulse centre reaches end' },
    { v: 0.707, calc: () => Math.exp(-0.0025 / 0.0072), note: 'single pulse at end, t = 0.75' },
    { v: 1.6, calc: () => 2 * 0.8, note: 'back at start' },
    { v: 0.6, calc: () => 1 - 0.4, note: 'quiz 2' },
    { v: 1.4, calc: () => 2 - 0.6, note: 'quiz 2 wrong option' }
  ]
});
