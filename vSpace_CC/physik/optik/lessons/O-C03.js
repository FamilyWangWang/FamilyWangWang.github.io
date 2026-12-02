/* O-C03 · Lupe und Mikroskop / 放大镜与显微镜 / Magnifier and microscope */
Lab.lesson({
  id: 'O-C03',
  requires: ['sims/lens2.js', { src: 'sims/lens2_3d.js', module: true }],
  sim: () => Sims.lens2_3d({ obj: 'arrow', x1: 40, g: 8, f1: 5, view: 'eye',
    opts: { f1: [5], f2: [8], gStep: 0.1, gMin: 2, gMax: 12, dMin: 20, dMax: 45 } }),
  steps: [
    {
      type: 'explain',
      sim: { x1: 40, g: 8, f1: 5, two: false, view: 'eye', rays: true, locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Wie groß uns etwas **erscheint**, hängt vom [[sehwinkel]] ab: Je näher ein Gegenstand am Auge ist, desto größer der Winkel. Aber zu nah geht nicht – auf etwa **25 cm** kann man noch bequem scharf sehen. Das heißt [[deutliche_sehweite]].\n\nAuf der Schiene steht ein kleiner Leuchtpfeil, nur **1 cm** hoch. Im Bild links siehst du ihn so, wie er ohne Hilfe aus 25 cm aussieht. Rechts siehst du, was das Auge **durch eine Sammellinse** mit f = 5 cm sieht – im Moment ist es unscharf.',
        zh: '一个物体**看起来**有多大，取决于[[sehwinkel]]：物体离眼睛越近，视角越大。但不能太近——大约 **25 cm** 处还能轻松看清。这叫做[[deutliche_sehweite]]。\n\n导轨上放着一个小小的发光箭头，只有 **1 cm** 高。左边的小图是不用任何工具、从 25 cm 处看到的样子；右边是眼睛**透过一块 f = 5 cm 的凸透镜**看到的——现在还是模糊的。',
        en: 'How large something **appears** depends on the [[sehwinkel]]: the closer an object is to the eye, the larger the angle. But not too close – at about **25 cm** you can still see sharply in comfort. This is the [[deutliche_sehweite]].\n\nOn the rail there is a small luminous arrow, only **1 cm** high. The left picture shows it as it looks without help from 25 cm. On the right you see what the eye sees **through a converging lens** with f = 5 cm – blurred at the moment.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Wo muss der Pfeil stehen, damit du ihn durch die Linse **groß und scharf** siehst? (f = 5 cm)',
        zh: '箭头要放在哪里，才能透过透镜看到它**又大又清晰**？（f = 5 cm）',
        en: 'Where must the arrow be so that you see it **large and sharp** through the lens? (f = 5 cm)'
      },
      options: [
        { de: 'Im Brennpunkt oder knapp davor (g ≤ f)', zh: '在焦点上或者稍微靠里一点（g ≤ f）', en: 'At the focal point or just inside it (g ≤ f)' },
        { de: 'Weiter als 2f entfernt', zh: '比 2f 还远', en: 'Further away than 2f' },
        { de: 'Genau bei 2f', zh: '正好在 2f 处', en: 'Exactly at 2f' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Verschiebe den Pfeil, bis du ihn durch die [[lupe]] **scharf** siehst. Beobachte die Anzeige „Vergrößerung“.',
        zh: '移动箭头，直到透过[[lupe]]看得**清楚**。注意看“放大倍数”。',
        en: 'Move the arrow until you see it **sharply** through the [[lupe]]. Watch the "Magnification" display.'
      },
      goal: s => s.res.sharp && s.res.V >= 4.5,
      done: {
        de: 'Zwischen g ≈ 4,1 cm und g = 5 cm ist das Bild scharf, [[virtuelles_bild]], aufrecht und etwa **5-mal** so groß. Steht der Pfeil genau im Brennpunkt, ist das Auge ganz entspannt, und es gilt:\n\n<span class="formula">V = 25 cm / f = 25 cm / 5 cm = 5</span>',
        zh: '在 g ≈ 4.1 cm 到 g = 5 cm 之间，看到的是清晰、正立的[[virtuelles_bild]]，大约放大了 **5 倍**。箭头正好在焦点上时，眼睛完全放松，这时：\n\n<span class="formula">V = 25 cm / f = 25 cm / 5 cm = 5</span>',
        en: 'Between g ≈ 4.1 cm and g = 5 cm the image is sharp, an upright [[virtuelles_bild]] about **5 times** as large. With the arrow exactly at the focal point the eye is completely relaxed, and:\n\n<span class="formula">V = 25 cm / f = 25 cm / 5 cm = 5</span>'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Welche [[vergroesserung]] hätte eine Lupe mit f = 2,5 cm?',
        zh: 'f = 2.5 cm 的放大镜，[[vergroesserung]]是多少？',
        en: 'What [[vergroesserung]] would a magnifier with f = 2.5 cm have?'
      },
      options: [
        { de: '10', zh: '10', en: '10' },
        { de: '2,5', zh: '2.5', en: '2.5' },
        { de: '5', zh: '5', en: '5' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { g: 6, two: true, d: 25, f2: 8, locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Eine Lupe mit noch viel kleinerer Brennweite wäre winzig, und man müsste sie direkt ans Auge halten. Darum benutzt man für starke Vergrößerung **zwei** Sammellinsen: das **Mikroskop**.\n\n<ul><li>Das [[objektiv]] (f₁ = 5 cm) steht knapp außerhalb seiner Brennweite vor dem Pfeil (g = 6 cm). Es erzeugt ein **vergrößertes, umgekehrtes, reelles** [[zwischenbild]] – hier 30 cm dahinter, 5-mal so groß.</li><li>Das [[okular]] (f₂ = 8 cm) betrachtet dieses Zwischenbild wie eine **Lupe**.</li></ul>\n\nIm Moment steht das Okular noch falsch.',
        zh: '焦距再短得多的放大镜会非常小，而且得把它贴在眼睛上。所以要得到很大的放大倍数，就用**两块**凸透镜：这就是**显微镜**。\n\n<ul><li>[[objektiv]]（f₁ = 5 cm）放在箭头前方、略大于一倍焦距的地方（g = 6 cm）。它成一个**放大、倒立的实像**——[[zwischenbild]]，在物镜后 30 cm，放大 5 倍。</li><li>[[okular]]（f₂ = 8 cm）像**放大镜**一样去看这个中间像。</li></ul>\n\n现在目镜的位置还不对。',
        en: 'A magnifier with a much shorter focal length would be tiny, and you would have to hold it right at the eye. So for strong magnification **two** converging lenses are used: the **microscope**.\n\n<ul><li>The [[objektiv]] (f₁ = 5 cm) stands just beyond its focal length in front of the arrow (g = 6 cm). It produces an **enlarged, upside-down, real** [[zwischenbild]] – here 30 cm behind it, 5 times as large.</li><li>The [[okular]] (f₂ = 8 cm) looks at this intermediate image like a **magnifier**.</li></ul>\n\nAt the moment the eyepiece is in the wrong place.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['g', 'f1', 'two', 'f2', 's', 'view'] },
      text: {
        de: 'Verschiebe das Okular (Linse 2), bis du den Pfeil **scharf** siehst.',
        zh: '移动目镜（透镜 2），直到能**清楚**地看到箭头。',
        en: 'Move the eyepiece (lens 2) until you see the arrow **sharply**.'
      },
      goal: s => s.two && s.res.sharp,
      done: {
        de: 'Scharf, wenn das Okular 36 bis 38 cm hinter dem Objektiv steht – das Zwischenbild liegt dann knapp innerhalb seiner Brennweite, genau wie bei der Lupe. Die Vergrößerung ist etwa **16** (bis 19), und der Pfeil steht **auf dem Kopf**:\n\n<span class="formula">V = V<sub>Obj</sub> · V<sub>Ok</sub> = 5 · (25 cm / 8 cm) ≈ 5 · 3,1 ≈ 16</span>',
        zh: '目镜在物镜后 36 到 38 cm 时最清晰——这时中间像正好在目镜焦点以内一点，和用放大镜时一样。放大倍数约为 **16**（最多到 19），箭头是**倒立**的：\n\n<span class="formula">V = V<sub>物</sub> · V<sub>目</sub> = 5 · (25 cm / 8 cm) ≈ 5 · 3.1 ≈ 16</span>',
        en: 'Sharp when the eyepiece is 36 to 38 cm behind the objective – the intermediate image then lies just inside its focal length, exactly as with the magnifier. The magnification is about **16** (up to 19), and the arrow is **upside down**:\n\n<span class="formula">V = V<sub>obj</sub> · V<sub>ep</sub> = 5 · (25 cm / 8 cm) ≈ 5 · 3.1 ≈ 16</span>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>**Lupe**: Gegenstand im oder knapp innerhalb des Brennpunkts; virtuelles, aufrechtes Bild; V = 25 cm / f.</li><li>**Mikroskop**: Das Objektiv erzeugt ein vergrößertes reelles Zwischenbild, das Okular vergrößert es noch einmal wie eine Lupe.</li><li>Gesamtvergrößerung = Objektivvergrößerung × Okularvergrößerung. Das Bild steht auf dem Kopf.</li></ul>\n\nBeim Schulmikroskop steht auf dem Objektiv z. B. „40×“ und auf dem Okular „10×“ – zusammen also 400-fach. Echte Mikroskope haben sehr kurze Brennweiten (wenige Millimeter) und schaffen bis etwa 1000-fach.',
        zh: '**小结**\n\n<ul><li>**放大镜**：物体放在焦点上或焦点以内一点；成正立的虚像；V = 25 cm / f。</li><li>**显微镜**：物镜先成一个放大的实像（中间像），目镜再像放大镜一样把它放大一次。</li><li>总放大倍数 = 物镜放大倍数 × 目镜放大倍数。看到的像是倒立的。</li></ul>\n\n学校显微镜的物镜上写着例如“40×”，目镜上写着“10×”——合起来就是 400 倍。真正的显微镜焦距很短（只有几毫米），最多能放大约 1000 倍。',
        en: '**Summary**\n\n<ul><li>**Magnifier**: object at or just inside the focal point; virtual, upright image; V = 25 cm / f.</li><li>**Microscope**: the objective makes an enlarged real intermediate image, and the eyepiece enlarges it again like a magnifier.</li><li>Total magnification = objective magnification × eyepiece magnification. The image is upside down.</li></ul>\n\nOn a school microscope the objective says e.g. "40×" and the eyepiece "10×" – together 400 times. Real microscopes have very short focal lengths (a few millimetres) and reach up to about 1000 times.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie stark vergrößert eine Lupe mit f = 10 cm (entspanntes Auge)?', zh: 'f = 10 cm 的放大镜（眼睛放松时）放大多少倍？', en: 'How strongly does a magnifier with f = 10 cm magnify (relaxed eye)?' },
          options: [{ de: '2,5-fach', zh: '2.5 倍', en: '2.5 times' }, { de: '10-fach', zh: '10 倍', en: '10 times' }, { de: '25-fach', zh: '25 倍', en: '25 times' }],
          answer: 0,
          explain: { de: 'V = 25 cm / 10 cm = 2,5.', zh: 'V = 25 cm / 10 cm = 2.5。', en: 'V = 25 cm / 10 cm = 2.5.' }
        },
        {
          q: { de: 'Objektiv 40×, Okular 10×. Wie groß ist die Gesamtvergrößerung?', zh: '物镜 40×，目镜 10×。总放大倍数是多少？', en: 'Objective 40×, eyepiece 10×. What is the total magnification?' },
          options: [{ de: '400×', zh: '400×', en: '400×' }, { de: '50×', zh: '50×', en: '50×' }, { de: '4×', zh: '4×', en: '4×' }],
          answer: 0,
          explain: { de: 'Das Okular vergrößert das Zwischenbild des Objektivs noch einmal. Die Vergrößerungen multiplizieren sich: 40 · 10 = 400.', zh: '目镜把物镜所成的中间像再放大一次。放大倍数相乘：40 × 10 = 400。', en: 'The eyepiece magnifies the objective\'s intermediate image once more. The magnifications multiply: 40 × 10 = 400.' }
        },
        {
          q: { de: 'Warum steht das Bild im Mikroskop auf dem Kopf?', zh: '为什么显微镜里的像是倒立的？', en: 'Why is the image in a microscope upside down?' },
          options: [{ de: 'Das Objektiv erzeugt ein umgekehrtes reelles Zwischenbild; das Okular dreht es nicht zurück.', zh: '物镜成的是倒立的实像，目镜不会把它再倒回来。', en: 'The objective makes an upside-down real intermediate image; the eyepiece does not turn it back.' }, { de: 'Weil das Okular eine Zerstreuungslinse ist.', zh: '因为目镜是凹透镜。', en: 'Because the eyepiece is a diverging lens.' }, { de: 'Weil das Licht im Tubus gespiegelt wird.', zh: '因为光在镜筒里被反射了。', en: 'Because the light is mirrored inside the tube.' }],
          answer: 0,
          explain: { de: 'Der Gegenstand liegt knapp außerhalb der Brennweite des Objektivs, daher erzeugt es ein umgekehrtes, vergrößertes reelles Zwischenbild. Das Okular wirkt wie eine Lupe: Es vergrößert dieses Bild, ohne es umzudrehen.', zh: '物体位于物镜焦距稍外一点的地方，所以物镜形成一个倒立、放大的实像（中间像）。目镜的作用像放大镜：它把这个像放大，但不把它倒过来。', en: 'The object is just outside the focal length of the objective, so it forms an inverted, enlarged real intermediate image. The eyepiece works like a magnifier: it enlarges this image without turning it round.' }
        },
        {
          q: { de: 'Wo muss der Gegenstand bei einer Lupe stehen?', zh: '用放大镜时，物体应放在哪里？', en: 'Where must the object be for a magnifier?' },
          options: [{ de: 'Im Brennpunkt oder knapp innerhalb', zh: '在焦点上或焦点以内一点', en: 'At or just inside the focal point' }, { de: 'Zwischen f und 2f', zh: '在 f 和 2f 之间', en: 'Between f and 2f' }, { de: 'Weiter als 2f', zh: '在 2f 以外', en: 'Beyond 2f' }],
          answer: 0,
          explain: { de: 'Nur wenn der Gegenstand im Brennpunkt oder knapp innerhalb liegt, sieht man ein aufrechtes, vergrößertes virtuelles Bild. Im Brennpunkt kommen die Strahlen parallel ins Auge, das entspannt bleiben kann. Zwischen f und 2f oder weiter weg entsteht ein umgekehrtes reelles Bild.', zh: '只有物体位于焦点上或焦点稍内时，才能看到正立、放大的虚像。物体在焦点上时，光线平行射入眼睛，眼睛可以保持放松。物体在 f 和 2f 之间或更远时，形成的是倒立的实像。', en: 'Only if the object is at the focal point or just inside it do you see an upright, enlarged virtual image. At the focal point the rays reach the eye parallel, so the eye can stay relaxed. Between f and 2f or further away an inverted real image forms.' }
        }
      ]
    }
  ]
});
