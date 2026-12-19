/* O-C03 · Wissen: Lupe und Mikroskop / 放大镜与显微镜 / Magnifier and microscope */
Lab.deep({
  id: 'O-C03',
  lead: {
    de: 'Wie groß ein Gegenstand erscheint, hängt vom [[sehwinkel]] ab. Eine [[lupe]] macht diesen Winkel größer: V = 25 cm / f. Ein Mikroskop schaltet zwei Sammellinsen hintereinander – das [[objektiv]] erzeugt ein vergrößertes [[zwischenbild]], das [[okular]] betrachtet es wie eine Lupe –, und die Vergrößerungen **multiplizieren** sich.',
    zh: '一个物体看起来有多大，取决于[[sehwinkel]]。[[lupe]]使这个角变大：V = 25 cm / f。显微镜把两块凸透镜前后排列——[[objektiv]]先成一个放大的[[zwischenbild]]，[[okular]]再像放大镜一样去看它——两次放大倍数**相乘**。',
    en: 'How large an object appears depends on the [[sehwinkel]]. A [[lupe|magnifier]] makes this angle larger: V = 25 cm / f. A microscope puts two converging lenses in a row – the [[objektiv|objective]] makes an enlarged [[zwischenbild|intermediate image]], the [[okular|eyepiece]] looks at it like a magnifier – and the magnifications **multiply**.'
  },
  seen: {
    de: `Auf der Schiene stand ein Leuchtpfeil, 1 cm hoch. Zum Vergleich zeigte das Bild links, wie er ohne Hilfe aus 25 cm Entfernung aussieht ([[deutliche_sehweite]]). Rechts sahst du ihn durch eine Sammellinse mit f = 5 cm, das Auge 2 cm hinter der Linse.

Bei g = 8 cm war die Anzeige „unscharf“: Der Pfeil stand außerhalb der Brennweite, die Linse macht dann ein umgekehrtes, reelles Bild, und das Auge kann darauf nicht scharf stellen. Erst als du den Pfeil näher an die Linse geschoben hast, wurde es scharf – ab g ≈ 4,1 cm bis g = 5 cm. Die Anzeige nennt nur „scharf“ und die Vergrößerung V; der Bildabstand in der Tabelle ist aus der Linsengleichung **berechnet**, nicht abgelesen:

<table><tr><th>Abstand g</th><th>Bildabstand (berechnet)</th><th>Vergrößerung V</th></tr><tr><td>4,1 cm</td><td>22,8 cm vor der Linse</td><td>5,6</td></tr><tr><td>4,5 cm</td><td>45 cm vor der Linse</td><td>5,3</td></tr><tr><td>5,0 cm</td><td>unendlich weit (parallele Strahlen)</td><td>5,0</td></tr></table>

Die Anzeige sagte immer „aufrecht“; das Bild ist ein virtuelles Bild (bei g = 5 cm im Unendlichen). Bei g = 5 cm, also im Brennpunkt, steht V = 5,0 auf der Anzeige: 25 cm / 5 cm.

Dann kam das Mikroskop: Das Objektiv (f₁ = 5 cm) stand bei g = 6 cm vor dem Pfeil und erzeugte (nach der Linsengleichung berechnet) 30 cm hinter sich ein umgekehrtes, reelles Zwischenbild, 5-mal so groß wie der Pfeil; im 3D-Bild siehst du es als gestrichelten Pfeil, aber ohne Zahl. Das Okular (f₂ = 8 cm) musste so stehen, dass es dieses Bild wie eine Lupe betrachtet:

<table><tr><th>Okular bei d</th><th>Abstand zum Zwischenbild (berechnet: d − 30 cm)</th><th>Anzeige</th></tr><tr><td>35 cm</td><td>5 cm</td><td>unscharf</td></tr><tr><td>36 cm</td><td>6 cm</td><td>scharf, V = 19,2</td></tr><tr><td>37 cm</td><td>7 cm</td><td>scharf, V = 17,2</td></tr><tr><td>38 cm</td><td>8 cm</td><td>scharf, V = 15,6</td></tr><tr><td>39 cm</td><td>9 cm</td><td>unscharf</td></tr></table>

Das Bild stand immer auf dem Kopf; die Anzeige schreibt „umgekehrt“. Mit Schrittweite 0,5 cm auf dem Regler war scharf von etwa d = 36 cm bis d = 38 cm.`,
    zh: `导轨上有一个 1 cm 高的发光箭头。作为对比，左边的小图显示不用任何工具、从 25 cm 处（[[deutliche_sehweite]]）看到的样子。右边是你透过 f = 5 cm 的凸透镜看到的，眼睛在透镜后 2 cm。

g = 8 cm 时显示“模糊”：箭头在焦距之外，透镜成的是倒立的实像，眼睛无法对它调焦。把箭头移近透镜后才变清楚——从 g ≈ 4.1 cm 到 g = 5 cm。显示屏只写“清晰”和放大倍数 V；表中的像距是用透镜公式**算出来的**，不是读出来的：

<table><tr><th>距离 g</th><th>像距（计算值）</th><th>放大倍数 V</th></tr><tr><td>4.1 cm</td><td>在透镜前 22.8 cm</td><td>5.6</td></tr><tr><td>4.5 cm</td><td>在透镜前 45 cm</td><td>5.3</td></tr><tr><td>5.0 cm</td><td>无穷远（光线平行）</td><td>5.0</td></tr></table>

显示一直写“正立”；这个像是虚像（g = 5 cm 时在无穷远）。g = 5 cm 时，即箭头在焦点上，显示 V = 5.0：25 cm / 5 cm。

然后是显微镜：物镜（f₁ = 5 cm）放在箭头前 g = 6 cm 处，在它后面 30 cm（按透镜公式算出）成一个倒立的实像（中间像），是箭头的 5 倍大；在 3D 画面里它是一个虚线箭头，但没有标数字。目镜（f₂ = 8 cm）必须放得让它像放大镜一样去看这个像：

<table><tr><th>目镜位置 d</th><th>到中间像的距离（计算：d − 30 cm）</th><th>显示</th></tr><tr><td>35 cm</td><td>5 cm</td><td>模糊</td></tr><tr><td>36 cm</td><td>6 cm</td><td>清晰，V = 19.2</td></tr><tr><td>37 cm</td><td>7 cm</td><td>清晰，V = 17.2</td></tr><tr><td>38 cm</td><td>8 cm</td><td>清晰，V = 15.6</td></tr><tr><td>39 cm</td><td>9 cm</td><td>模糊</td></tr></table>

像始终是倒立的，显示写“倒立”。滑块步长为 0.5 cm 时，从大约 d = 36 cm 到 d = 38 cm 是清晰的。`,
    en: `On the rail there was a luminous arrow, 1 cm high. For comparison the left picture showed how it looks without help from 25 cm away ([[deutliche_sehweite]]). On the right you saw it through a converging lens with f = 5 cm, the eye 2 cm behind the lens.

At g = 8 cm the display said "blurred": the arrow was outside the focal length, so the lens makes an upside-down real image, and the eye cannot focus on it. Only when you moved the arrow closer to the lens did it become sharp – from g ≈ 4.1 cm up to g = 5 cm. The display gives only "sharp" and the magnification V; the image distance in the table is **calculated** from the lens equation, not read off:

<table><tr><th>Distance g</th><th>Image distance (calculated)</th><th>Magnification V</th></tr><tr><td>4.1 cm</td><td>22.8 cm in front of the lens</td><td>5.6</td></tr><tr><td>4.5 cm</td><td>45 cm in front of the lens</td><td>5.3</td></tr><tr><td>5.0 cm</td><td>infinitely far (parallel rays)</td><td>5.0</td></tr></table>

The display always said "upright"; the image is a virtual image (at infinity for g = 5 cm). At g = 5 cm, i.e. at the focal point, the display shows V = 5.0: 25 cm / 5 cm.

Then came the microscope: the objective (f₁ = 5 cm) stood at g = 6 cm in front of the arrow and produced (calculated with the lens equation) an upside-down real intermediate image 30 cm behind it, 5 times as large as the arrow; in the 3D view you see it as a dashed arrow, but without a number. The eyepiece (f₂ = 8 cm) had to be placed so that it looks at this image like a magnifier:

<table><tr><th>Eyepiece at d</th><th>Distance to intermediate image (calculated: d − 30 cm)</th><th>Display</th></tr><tr><td>35 cm</td><td>5 cm</td><td>blurred</td></tr><tr><td>36 cm</td><td>6 cm</td><td>sharp, V = 19.2</td></tr><tr><td>37 cm</td><td>7 cm</td><td>sharp, V = 17.2</td></tr><tr><td>38 cm</td><td>8 cm</td><td>sharp, V = 15.6</td></tr><tr><td>39 cm</td><td>9 cm</td><td>blurred</td></tr></table>

The image was always upside down; the display says "upside down". With the slider step of 0.5 cm, it was sharp from about d = 36 cm to d = 38 cm.`
  },
  why: {
    de: `**Warum eine Lupe größer erscheinen lässt.** Der Eindruck von Größe entsteht durch den Sehwinkel. Ohne Hilfe kannst du einen Gegenstand nicht viel näher als etwa 25 cm ans Auge bringen, ohne dass er unscharf wird – 25 cm ist als bequeme [[deutliche_sehweite]] festgelegt. Ein 1 cm hoher Pfeil erscheint dort unter dem Winkel 1 cm / 25 cm.

Mit einer Lupe kannst du das Auge viel näher an den Gegenstand bringen. Steht er im Brennpunkt, verlassen die Strahlen die Linse parallel – das Auge schaut wie in die Ferne und ist entspannt. Der Winkel ist dann 1 cm / f. Die Vergrößerung ist das Verhältnis beider Winkel, und das ist 25 cm / f. Steht der Gegenstand etwas innerhalb des Brennpunkts, entsteht ein virtuelles Bild in endlicher Entfernung. Das Auge muss etwas mehr arbeiten, aber das Bild wird noch ein bisschen größer. Deshalb war V bei g = 4,1 cm größer als 5. Kommt der Pfeil dem Auge aber zu nah (g unter 4,1 cm), liegt das Bild näher als etwa 23 cm vor dem Auge, und das Auge sieht in der Simulation nicht mehr scharf.

**Warum ein Mikroskop zwei Linsen braucht.** Eine Lupe mit sehr kleinem f wäre winzig und müsste direkt am Auge sitzen. Das Mikroskop teilt die Arbeit: Das Objektiv erzeugt aus dem Gegenstand ein reelles, umgekehrtes, vergrößertes Zwischenbild. Das Okular wirkt dann als Lupe für dieses Zwischenbild. Das Zwischenbild ist größer als der Gegenstand, und das Okular vergrößert noch einmal – deshalb multiplizieren sich die Faktoren (5 · 3,125 ≈ 15,6, nicht 5 + 3,1).

Das Okular dreht das Bild nicht zurück: Eine Lupe erzeugt aus einem Gegenstand innerhalb der Brennweite ein aufrechtes Bild. „Aufrecht“ bezieht sich hier auf das Zwischenbild, und das steht schon auf dem Kopf. Das Endbild bleibt also umgekehrt.`,
    zh: `**放大镜为什么让东西看起来更大。** 大小的印象来自视角。不用工具时，物体离眼睛比大约 25 cm 近得多就会变模糊——25 cm 被定为舒适的[[deutliche_sehweite]]。1 cm 高的箭头在那里的视角是 1 cm / 25 cm。

用放大镜时，眼睛可以离物体近得多。物体在焦点上时，光线平行离开透镜——眼睛像看远处一样，是放松的。这时视角是 1 cm / f。放大倍数是两个角之比，即 25 cm / f。物体稍微在焦点以内时，成的是有限距离处的虚像。眼睛要稍微费点力，但像还会再大一点。所以 g = 4.1 cm 时 V 大于 5。可是箭头离眼睛太近（g 小于 4.1 cm）时，像离眼睛近于约 23 cm，眼睛在模拟里就看不清了。

**显微镜为什么需要两块透镜。** 焦距很小的放大镜会非常小，还得紧贴眼睛。显微镜把工作分成两步：物镜先把物体成一个放大、倒立的实像（中间像）；目镜再作为放大镜去看这个中间像。中间像比物体大，目镜又放大一次——所以倍数相乘（5 · 3.125 ≈ 15.6，而不是 5 + 3.1）。

目镜不会把像倒回来：放大镜对焦点以内的物体成正立的像。这里的“正立”是相对于中间像而言的，而中间像本身已经是倒立的。所以最终的像仍然是倒立的。`,
    en: `**Why a magnifier makes things look larger.** The impression of size comes from the viewing angle. Without help you cannot bring an object much closer to the eye than about 25 cm without it getting blurred – 25 cm is fixed as the comfortable [[deutliche_sehweite]]. A 1 cm arrow there appears under the angle 1 cm / 25 cm.

With a magnifier you can bring the eye much closer to the object. If it is at the focal point, the rays leave the lens parallel – the eye looks as if into the distance and is relaxed. The angle is then 1 cm / f. The magnification is the ratio of the two angles, and that is 25 cm / f. If the object is a little inside the focal point, a virtual image forms at a finite distance. The eye has to work a little more, but the image gets a bit larger still. That is why V was larger than 5 at g = 4.1 cm. But if the arrow gets too close (g below 4.1 cm), the image lies closer than about 23 cm in front of the eye, and in the simulation the eye can no longer see sharply.

**Why a microscope needs two lenses.** A magnifier with a very small f would be tiny and would have to sit right at the eye. The microscope shares the work: the objective makes a real, upside-down, enlarged intermediate image of the object. The eyepiece then acts as a magnifier for this intermediate image. The intermediate image is larger than the object, and the eyepiece enlarges once more – that is why the factors multiply (5 · 3.125 ≈ 15.6, not 5 + 3.1).

The eyepiece does not turn the image back: a magnifier makes an upright image of an object inside its focal length. "Upright" here refers to the intermediate image, and that is already upside down. So the final image stays inverted.`
  },
  formula: {
    intro: {
      de: 'Die Formel vergleicht zwei Winkel: den Sehwinkel mit Lupe und den Sehwinkel ohne Lupe aus 25 cm. Für kleine Winkel ist der Winkel (im Bogenmaß) ungefähr Höhe geteilt durch Abstand.',
      zh: '这个公式比较两个角：用放大镜时的视角，和不用放大镜、在 25 cm 处的视角。角度小时，角（弧度）大约等于高度除以距离。',
      en: 'The formula compares two angles: the viewing angle with the magnifier and the viewing angle without it from 25 cm. For small angles the angle (in radians) is roughly height divided by distance.'
    },
    eq: 'V = 25 cm / f      V = V_Obj · V_Ok',
    read: {
      de: 'Lupe: Vergrößerung gleich 25 Zentimeter durch Brennweite. Mikroskop: Gesamtvergrößerung gleich Objektivvergrößerung mal Okularvergrößerung.',
      zh: '放大镜：放大倍数等于 25 厘米除以焦距。显微镜：总放大倍数等于物镜放大倍数乘以目镜放大倍数。',
      en: 'Magnifier: magnification equals 25 centimetres divided by focal length. Microscope: total magnification equals objective magnification times eyepiece magnification.'
    },
    symbols: [
      ['V', { de: 'Vergrößerung (ohne Einheit): Sehwinkel mit Gerät geteilt durch Sehwinkel ohne Gerät aus 25 cm', zh: '放大倍数（无单位）：用仪器时的视角除以不用仪器、在 25 cm 处的视角', en: 'magnification (no unit): viewing angle with the device divided by viewing angle without it from 25 cm' }],
      ['f', { de: 'Brennweite der Lupe in cm (bei Gegenstand im Brennpunkt, entspanntes Auge)', zh: '放大镜的焦距，单位 cm（物体在焦点上，眼睛放松）', en: 'focal length of the magnifier in cm (object at the focal point, relaxed eye)' }],
      ['V_Obj', { de: 'Vergrößerung des Objektivs = Größe des Zwischenbilds / Größe des Gegenstands (hier 30 cm / 6 cm = 5)', zh: '物镜的放大倍数 = 中间像的大小 / 物体大小（这里 30 cm / 6 cm = 5）', en: 'magnification of the objective = size of the intermediate image / size of the object (here 30 cm / 6 cm = 5)' }],
      ['V_Ok', { de: 'Vergrößerung des Okulars als Lupe: 25 cm / f₂', zh: '目镜作为放大镜的放大倍数：25 cm / f₂', en: 'magnification of the eyepiece as a magnifier: 25 cm / f₂' }]
    ],
    example: {
      de: `**Lupe:** f = 5 cm, Gegenstand im Brennpunkt: V = 25 cm / 5 cm = **5**. Das zeigte die Anzeige bei g = 5 cm. Mit f = 2,5 cm wäre es V = 25 cm / 2,5 cm = **10**.

**Mikroskop:** Das Objektiv macht aus g = 6 cm und f₁ = 5 cm ein Zwischenbild im Abstand 30 cm, also V_Obj = 30 cm / 6 cm = 5. Das Okular mit f₂ = 8 cm hat V_Ok = 25 cm / 8 cm ≈ 3,1 (genauer 3,125). Zusammen: V = 5 · 3,125 ≈ **15,6** (die Lektion rundet auf 16). Genau passt das bei Okular d = 38 cm, wenn das Zwischenbild im Brennpunkt des Okulars liegt (Anzeige 15,6). Steht das Okular etwas näher (d = 36 cm), liegt das Zwischenbild innerhalb seiner Brennweite, und die Anzeige steigt auf 19,2.`,
      zh: `**放大镜：** f = 5 cm，物体在焦点上：V = 25 cm / 5 cm = **5**。这就是 g = 5 cm 时的显示。若 f = 2.5 cm，则 V = 25 cm / 2.5 cm = **10**。

**显微镜：** 物镜在 g = 6 cm、f₁ = 5 cm 时，在 30 cm 处成中间像，所以 V_Obj = 30 cm / 6 cm = 5。f₂ = 8 cm 的目镜 V_Ok = 25 cm / 8 cm ≈ 3.1（更精确是 3.125）。合起来：V = 5 · 3.125 ≈ **15.6**（课文取整为 16）。目镜在 d = 38 cm、中间像正好在目镜焦点上时，这个值很准确（显示 15.6）。目镜稍近一点（d = 36 cm）时，中间像在目镜焦距以内，显示升到 19.2。`,
      en: `**Magnifier:** f = 5 cm, object at the focal point: V = 25 cm / 5 cm = **5**. That is what the display showed at g = 5 cm. With f = 2.5 cm it would be V = 25 cm / 2.5 cm = **10**.

**Microscope:** from g = 6 cm and f₁ = 5 cm the objective makes an intermediate image at a distance of 30 cm, so V_Obj = 30 cm / 6 cm = 5. The eyepiece with f₂ = 8 cm has V_Ok = 25 cm / 8 cm ≈ 3.1 (more precisely 3.125). Together: V = 5 · 3.125 ≈ **15.6** (the lesson rounds to 16). This fits exactly at eyepiece d = 38 cm, when the intermediate image lies at the focal point of the eyepiece (display 15.6). If the eyepiece is a little closer (d = 36 cm), the intermediate image lies inside its focal length and the display rises to 19.2.`
    },
    deeper: {
      de: 'Warum ist V bei g < f größer als 25 cm / f? Liegt das virtuelle Bild im Abstand b vor der Linse und das Auge 2 cm hinter ihr, dann gilt (Pfeilhöhe 1 cm) V = 25 cm · (b / g) / (b + 2 cm). Bei g = 4,1 cm ist b = 22,8 cm und V ≈ 5,6. Je weiter das Bild weg liegt, desto näher kommt V dem Wert 25 cm / f. Man wählt trotzdem meist g = f, weil das Auge dann entspannt ist.',
      zh: '为什么 g < f 时 V 比 25 cm / f 大？虚像在透镜前距离 b 处、眼睛在透镜后 2 cm 时（箭头高 1 cm），V = 25 cm · (b / g) / (b + 2 cm)。g = 4.1 cm 时 b = 22.8 cm，V ≈ 5.6。像越远，V 越接近 25 cm / f。人们通常仍选 g = f，因为这样眼睛是放松的。',
      en: 'Why is V larger than 25 cm / f for g < f? If the virtual image lies a distance b in front of the lens and the eye is 2 cm behind it (arrow height 1 cm), then V = 25 cm · (b / g) / (b + 2 cm). At g = 4.1 cm, b = 22.8 cm and V ≈ 5.6. The further away the image, the closer V gets to 25 cm / f. One usually chooses g = f anyway, because the eye is then relaxed.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Lupe mit größerer Brennweite vergrößert stärker.“', zh: '“焦距越大的放大镜，放大倍数越大。”', en: '"A magnifier with a longer focal length magnifies more."' },
      fix: {
        de: 'Es ist umgekehrt: V = 25 cm / f. Je **kleiner** f, desto stärker die Vergrößerung. Mit f = 5 cm ist V = 5, mit f = 2,5 cm ist V = 10.',
        zh: '恰好相反：V = 25 cm / f。f 越**小**，放大倍数越大。f = 5 cm 时 V = 5，f = 2.5 cm 时 V = 10。',
        en: 'It is the other way round: V = 25 cm / f. The **smaller** f, the stronger the magnification. With f = 5 cm V = 5, with f = 2.5 cm V = 10.'
      }
    },
    {
      claim: { de: '„Beim Mikroskop addieren sich die Vergrößerungen: 5 + 3,1 ≈ 8.“', zh: '“显微镜的放大倍数是相加的：5 + 3.1 ≈ 8。”', en: '"In a microscope the magnifications add: 5 + 3.1 ≈ 8."' },
      fix: {
        de: 'Sie werden **multipliziert**: 5 · 3,125 ≈ 15,6. Das Okular vergrößert das schon vergrößerte Zwischenbild noch einmal, nicht den Gegenstand selbst. Bei einem Schulmikroskop mit Objektiv 40× und Okular 10× sind es 400×, nicht 50×.',
        zh: '它们是**相乘**的：5 · 3.125 ≈ 15.6。目镜放大的是已经放大过的中间像，而不是物体本身。学校显微镜物镜 40×、目镜 10× 时是 400×，不是 50×。',
        en: 'They are **multiplied**: 5 · 3.125 ≈ 15.6. The eyepiece enlarges the already enlarged intermediate image, not the object itself. For a school microscope with objective 40× and eyepiece 10× it is 400×, not 50×.'
      }
    },
    {
      claim: { de: '„Das Okular dreht das Bild wieder richtig herum.“', zh: '“目镜会把像再倒回来。”', en: '"The eyepiece turns the image the right way up again."' },
      fix: {
        de: 'Das Okular arbeitet wie eine Lupe: Es vergrößert, dreht aber nicht um. Das Zwischenbild des Objektivs steht schon auf dem Kopf, also bleibt auch das Endbild umgekehrt. Im Experiment zeigte die Anzeige immer „umgekehrt“.',
        zh: '目镜像放大镜一样工作：它放大，但不倒转。物镜的中间像已经是倒立的，所以最终的像仍然倒立。实验里显示一直是“倒立”。',
        en: 'The eyepiece works like a magnifier: it enlarges but does not turn the image round. The objective\'s intermediate image is already upside down, so the final image stays inverted. In the experiment the display always said "upside down".'
      }
    },
    {
      claim: { de: '„Die Lupe braucht den Gegenstand weit außerhalb der Brennweite.“', zh: '“用放大镜时，物体要放在焦距以外很远的地方。”', en: '"A magnifier needs the object far outside the focal length."' },
      fix: {
        de: 'Dann entsteht ein reelles, umgekehrtes Bild, und das Auge dicht hinter der Linse sieht unscharf – wie bei g = 8 cm im Experiment. Der Gegenstand gehört in den Brennpunkt oder knapp davor.',
        zh: '那样成的是倒立的实像，紧贴透镜后面的眼睛看到的是模糊的——就像实验里 g = 8 cm 时那样。物体应放在焦点上或焦点稍内。',
        en: 'Then a real, upside-down image forms and an eye close behind the lens sees blurred – as at g = 8 cm in the experiment. The object belongs at the focal point or just inside it.'
      }
    }
  ],
  life: {
    de: `**Lupe:** Mit einer Lupe liest man kleine Schrift oder betrachtet Briefmarken. Hält man sie so, dass der Gegenstand knapp innerhalb der Brennweite liegt, sieht man ein aufrechtes, vergrößertes Bild.

**Mikroskop:** Das Schulmikroskop hat mehrere Objektive (zum Beispiel 4×, 10×, 40×) und ein Okular (zum Beispiel 10×). Wer das Objektiv wechselt, ändert die Gesamtvergrößerung: 10× · 10× = 100×, 40× · 10× = 400×. Weil das Bild auf dem Kopf steht, scheint sich ein Präparat beim Verschieben in die falsche Richtung zu bewegen.

**Fernrohr:** Auch ein Fernrohr besteht aus Objektiv und Okular, aber es betrachtet weit entfernte Gegenstände. Das ist das Thema der nächsten Lektion: **Das Fernrohr**.`,
    zh: `**放大镜：** 用放大镜读小字或看邮票。让物体处在焦距稍内，就能看到正立、放大的像。

**显微镜：** 学校显微镜有几个物镜（例如 4×、10×、40×）和一个目镜（例如 10×）。换物镜就改变总放大倍数：10× · 10× = 100×，40× · 10× = 400×。因为像是倒立的，移动标本时，它在视野里好像朝反方向移动。

**望远镜：** 望远镜也由物镜和目镜组成，但它观察的是很远的物体。这就是下一课的主题：**望远镜**。`,
    en: `**Magnifier:** with a magnifier you read small print or look at stamps. If you hold it so that the object lies just inside the focal length, you see an upright, enlarged image.

**Microscope:** a school microscope has several objectives (for example 4×, 10×, 40×) and one eyepiece (for example 10×). Changing the objective changes the total magnification: 10× · 10× = 100×, 40× · 10× = 400×. Because the image is upside down, a specimen seems to move in the wrong direction when you slide it.

**Telescope:** a telescope also consists of an objective and an eyepiece, but it looks at objects far away. That is the topic of the next lesson: **The telescope**.`
  },
  quiz: [
    {
      q: { de: 'Eine Lupe hat f = 2 cm. Der Gegenstand steht im Brennpunkt (entspanntes Auge). Wie groß ist die Vergrößerung?', zh: '一个放大镜 f = 2 cm。物体在焦点上（眼睛放松）。放大倍数是多少？', en: 'A magnifier has f = 2 cm. The object is at the focal point (relaxed eye). What is the magnification?' },
      options: [
        { de: '12,5-fach', zh: '12.5 倍', en: '12.5 times' },
        { de: '2-fach', zh: '2 倍', en: '2 times' },
        { de: '50-fach', zh: '50 倍', en: '50 times' },
        { de: '0,08-fach', zh: '0.08 倍', en: '0.08 times' }
      ],
      answer: 0,
      explain: { de: 'V = 25 cm / 2 cm = 12,5. 50 wäre 25 cm · 2 (falsch herum gerechnet), 0,08 wäre 2 / 25.', zh: 'V = 25 cm / 2 cm = 12.5。50 是 25 cm · 2（算反了），0.08 是 2 / 25。', en: 'V = 25 cm / 2 cm = 12.5. 50 would be 25 cm · 2 (calculated the wrong way round), 0.08 would be 2 / 25.' }
    },
    {
      q: { de: 'Ein Mikroskop: Das Objektiv vergrößert 8-fach. Das Okular hat f = 5 cm und betrachtet das Zwischenbild wie eine Lupe im Brennpunkt (entspanntes Auge). Gesamtvergrößerung?', zh: '一台显微镜：物镜放大 8 倍。目镜 f = 5 cm，像放大镜一样看中间像，中间像在焦点上（眼睛放松）。总放大倍数是多少？', en: 'A microscope: the objective magnifies 8 times. The eyepiece has f = 5 cm and looks at the intermediate image like a magnifier at its focal point (relaxed eye). Total magnification?' },
      options: [
        { de: '40-fach', zh: '40 倍', en: '40 times' },
        { de: '13-fach', zh: '13 倍', en: '13 times' },
        { de: '8-fach', zh: '8 倍', en: '8 times' },
        { de: '5-fach', zh: '5 倍', en: '5 times' }
      ],
      answer: 0,
      explain: { de: 'Okular: V = 25 cm / 5 cm = 5. Gesamt: 8 · 5 = 40. 13 ergäbe sich durch falsches Addieren.', zh: '目镜：V = 25 cm / 5 cm = 5。总共：8 · 5 = 40。13 是错误地相加得到的。', en: 'Eyepiece: V = 25 cm / 5 cm = 5. Total: 8 · 5 = 40. 13 would come from wrongly adding.' }
    },
    {
      q: { de: 'Eine Lupe soll bei entspanntem Auge 10-fach vergrößern. Welche Brennweite braucht sie?', zh: '一个放大镜在眼睛放松时要放大 10 倍。它需要多大的焦距？', en: 'A magnifier is to magnify 10 times with a relaxed eye. What focal length does it need?' },
      options: [
        { de: '2,5 cm', zh: '2.5 cm', en: '2.5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '35 cm', zh: '35 cm', en: '35 cm' },
        { de: '250 cm', zh: '250 cm', en: '250 cm' }
      ],
      answer: 0,
      explain: { de: 'V = 25 cm / f, also f = 25 cm / V = 25 cm / 10 = 2,5 cm. Je stärker die Lupe, desto kürzer die Brennweite.', zh: 'V = 25 cm / f，所以 f = 25 cm / V = 25 cm / 10 = 2.5 cm。放大镜越强，焦距越短。', en: 'V = 25 cm / f, so f = 25 cm / V = 25 cm / 10 = 2.5 cm. The stronger the magnifier, the shorter the focal length.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 1, note: 'arrow height 1 cm' },
    { v: 8, calc: () => 8, note: 'start g in cm' },
    { v: 4.1, calc: () => 4.1, note: 'lower limit of sharp range' },
    { v: 22.8, calc: () => 1 / (1 / 4.1 - 1 / 5), note: 'virtual image distance b at g=4.1, f=5 (1/b = 1/g - 1/f, |b|)' },
    { v: 45, calc: () => 1 / (1 / 4.5 - 1 / 5), note: 'image distance at g=4.5' },
    { v: 5.6, calc: () => { const g=4.1, b=1 / (1 / g - 1 / 5); return 25 * (b / g) / (b + 2); }, note: 'V at g=4.1 = theta/theta0, eye 2 cm behind lens (sim)' },
    { v: 5.3, calc: () => { const g=4.5, b=1 / (1 / g - 1 / 5); return 25 * (b / g) / (b + 2); }, note: 'V at g=4.5 (sim)' },
    { v: 0.5, calc: () => 0.5, note: 'slider step of d' },
    { v: 23, calc: () => 1 / 0.044, approx: true, note: 'sim: sharp only if image farther than 1/0.044 cm from eye' },
    { v: 3.125, calc: () => 25 / 8, note: 'V_Ok exact' },
    { v: 15.6, calc: () => 5 * 25 / 8, note: 'V total at d=38' },
    { v: 5, calc: () => 25 / 5, note: 'V at focal point f=5' },
    { v: 30, calc: () => 1 / (1 / 5 - 1 / 6), note: 'intermediate image distance' },
    { v: 5, calc: () => 30 / 6, note: 'V_Obj' },
    { v: 6, calc: () => 36 - 30, note: 'eyepiece to intermediate image d=36' },
    { v: 7, calc: () => 37 - 30, note: 'd=37' },
    { v: 8, calc: () => 38 - 30, note: 'd=38' },
    { v: 9, calc: () => 39 - 30, note: 'd=39' },
    { v: 19.2, calc: () => { const u=36-30, b=1/(1/u-1/8); return 25*5*(b/u)/(b+2); }, note: 'V at d=36: eyepiece magnifies by b/u, eye 2 cm behind (sim)' },
    { v: 17.2, calc: () => { const u=37-30, b=1/(1/u-1/8); return 25*5*(b/u)/(b+2); }, note: 'V at d=37 (sim)' },
    { v: 3.1, calc: () => 25 / 8, approx: true, note: 'V_Ok' },
    { v: 16, calc: () => 5 * 25 / 8, approx: true, note: 'V total' },
    { v: 10, calc: () => 25 / 2.5, note: 'f=2.5' },
    { v: 12.5, calc: () => 25 / 2, note: 'quiz 1' },
    { v: 40, calc: () => 8 * 25 / 5, note: 'quiz 2' },
    { v: 35, calc: () => 35, note: 'd=35 blurred' },
    { v: 4.5, calc: () => 4.5, note: 'g' },
    { v: 25, calc: () => 25, note: 'near point' },
    { v: 2.5, calc: () => 2.5, note: 'f' },
    { v: 36, calc: () => 36, note: 'd' },{ v: 37, calc: () => 37, note: 'd' },{ v: 38, calc: () => 38, note: 'd' },{ v: 39, calc: () => 39, note: 'd' },
    { v: 50, calc: () => 25 * 2, note: 'wrong' },{ v: 0.08, calc: () => 2 / 25, note: 'wrong' },{ v: 13, calc: () => 8 + 5, note: 'wrong' },{ v: 250, calc: () => 25 * 10, note: 'wrong' },
    { v: 100, calc: () => 10 * 10, note: '10x*10x' },
    { v: 400, calc: () => 40 * 10, note: '40x*10x' }
  ]
});
