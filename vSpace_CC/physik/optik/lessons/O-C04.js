/* O-C04 · Das Fernrohr / 望远镜 / The telescope */
Lab.lesson({
  id: 'O-C04',
  requires: ['sims/lens2.js', { src: 'sims/lens2_3d.js', module: true }],
  sim: () => Sims.lens2_3d({ obj: 'far', x1: 10, f1: 40, view: 'screen', s: 20,
    opts: { f1: [40], f2: [8, 4, -8], view: false, dMin: 20, dMax: 55 } }),
  steps: [
    {
      type: 'explain',
      sim: { obj: 'far', x1: 10, f1: 40, two: false, view: 'screen', s: 20, rays: true, locked: ['f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Ein Turm, der sehr weit weg ist, erscheint unter einem kleinen [[sehwinkel]]. Näher herangehen kann man nicht – aber man kann den Sehwinkel mit einem **Fernrohr** vergrößern.\n\nVon einem weit entfernten Punkt kommt das Licht fast **parallel** an. Zuerst fängt eine große Sammellinse – das [[objektiv]] mit f₁ = 40 cm – dieses Licht auf.',
        zh: '一座很远的塔，看上去[[sehwinkel]]很小。我们没法走近它——但可以用**望远镜**把视角放大。\n\n从很远的点射来的光几乎是**平行**的。先用一块大的凸透镜——f₁ = 40 cm 的[[objektiv]]——来接收这些光。',
        en: 'A tower that is very far away appears under a small [[sehwinkel]]. You cannot walk closer – but you can enlarge the visual angle with a **telescope**.\n\nLight from a very distant point arrives almost **parallel**. First a large converging lens – the [[objektiv]] with f₁ = 40 cm – collects this light.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['f1', 'two', 'd', 'f2', 'view'] },
      text: {
        de: 'Suche mit dem Schirm das scharfe Bild des Turms hinter dem Objektiv.',
        zh: '移动光屏，在物镜后面找到塔的清晰的像。',
        en: 'Find the sharp image of the tower behind the objective with the screen.'
      },
      goal: s => !s.two && s.res.sharp,
      done: {
        de: 'Bei etwa **40 cm** – also in der Brennebene (b = f₁), denn der Gegenstand ist praktisch unendlich weit weg. Das Bild ist **reell, umgekehrt und klein**.',
        zh: '大约在 **40 cm** 处——也就是焦平面上（b = f₁），因为物体几乎在无穷远处。这个像是**倒立、缩小的实像**。',
        en: 'At about **40 cm** – in the focal plane (b = f₁), because the object is practically infinitely far away. The image is **real, upside down and small**.'
      }
    },
    {
      type: 'explain',
      sim: { two: true, d: 30, f2: 8, view: 'eye', locked: ['f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: '**Das Keplersche Fernrohr**\n\nJetzt nehmen wir den Schirm weg und betrachten dieses Bild mit einer zweiten Sammellinse – dem [[okular]] (f₂ = 8 cm) – wie mit einer **Lupe**. Das Auge sitzt direkt hinter dem Okular.\n\nIm Bild links siehst du den Turm mit bloßem Auge, rechts durch das Fernrohr. Noch steht das Okular falsch.',
        zh: '**开普勒望远镜**\n\n现在拿走光屏，用第二块凸透镜——[[okular]]（f₂ = 8 cm）——像用**放大镜**一样去看这个像。眼睛紧贴在目镜后面。\n\n左边的小图是用肉眼看到的塔，右边是透过望远镜看到的。目镜的位置还不对。',
        en: '**The Keplerian telescope**\n\nNow we remove the screen and look at this image with a second converging lens – the [[okular]] (f₂ = 8 cm) – as with a **magnifier**. The eye is right behind the eyepiece.\n\nThe left picture shows the tower with the naked eye, the right one through the telescope. The eyepiece is still in the wrong place.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['f1', 'two', 'f2', 's', 'view'] },
      text: {
        de: 'Verschiebe das Okular (Linse 2), bis du den Turm **scharf** siehst.',
        zh: '移动目镜（透镜 2），直到能**清楚**地看到塔。',
        en: 'Move the eyepiece (lens 2) until you see the tower **sharply**.'
      },
      goal: s => s.two && s.f2 === 8 && s.res.sharp,
      done: {
        de: 'Scharf, wenn das Okular etwa 46 bis 48 cm hinter dem Objektiv steht. Beim entspannten Auge ist der Abstand genau **f₁ + f₂ = 48 cm**, und die Vergrößerung beträgt\n\n<span class="formula">V = f₁ / f₂ = 40 cm / 8 cm = 5</span>\n\nDer Turm steht aber **auf dem Kopf** (die Fahne zeigt zur anderen Seite). Für Sterne ist das egal – darum heißt es auch astronomisches Fernrohr.',
        zh: '目镜在物镜后大约 46 到 48 cm 时最清晰。眼睛放松时，两镜间距正好是 **f₁ + f₂ = 48 cm**，放大倍数为\n\n<span class="formula">V = f₁ / f₂ = 40 cm / 8 cm = 5</span>\n\n不过塔是**倒立**的（旗子也朝向了另一边）。看星星时这没关系——所以它也叫天文望远镜。',
        en: 'Sharp when the eyepiece is about 46 to 48 cm behind the objective. For a relaxed eye the distance is exactly **f₁ + f₂ = 48 cm**, and the magnification is\n\n<span class="formula">V = f₁ / f₂ = 40 cm / 8 cm = 5</span>\n\nBut the tower is **upside down** (the flag points the other way). For stars this does not matter – that is why it is also called an astronomical telescope.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Du tauschst das Okular gegen eines mit f₂ = 4 cm. Wie groß wird die Vergrößerung?',
        zh: '把目镜换成 f₂ = 4 cm 的。放大倍数变成多少？',
        en: 'You swap the eyepiece for one with f₂ = 4 cm. What will the magnification be?'
      },
      options: [
        { de: '10', zh: '10', en: '10' },
        { de: '2,5', zh: '2.5', en: '2.5' },
        { de: '44', zh: '44', en: '44' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['f1', 'two', 's', 'view'] },
      text: {
        de: 'Wähle das Okular mit **f = 4 cm** und stelle wieder scharf.',
        zh: '选择 **f = 4 cm** 的目镜，再调清晰。',
        en: 'Choose the eyepiece with **f = 4 cm** and focus again.'
      },
      goal: s => s.two && s.f2 === 4 && s.res.sharp,
      done: {
        de: 'Jetzt ist der Abstand etwa f₁ + f₂ = 44 cm, und die Vergrößerung ist **10**: 40 cm / 4 cm. Kurze Okularbrennweite = starke Vergrößerung.',
        zh: '现在两镜间距约为 f₁ + f₂ = 44 cm，放大倍数是 **10**：40 cm / 4 cm。目镜焦距越短，放大倍数越大。',
        en: 'Now the distance is about f₁ + f₂ = 44 cm, and the magnification is **10**: 40 cm / 4 cm. Short eyepiece focal length = strong magnification.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['f1', 'two', 's', 'view'] },
      text: {
        de: '**Das Galileische Fernrohr**: Wähle als Okular die **Zerstreuungslinse** (f = −8 cm) und stelle scharf. Achte auf die Richtung des Turms.',
        zh: '**伽利略望远镜**：选择**凹透镜**（f = −8 cm）作目镜，然后调清晰。注意塔的方向。',
        en: '**The Galilean telescope**: choose the **diverging lens** (f = −8 cm) as eyepiece and focus. Watch which way up the tower is.'
      },
      goal: s => s.two && s.f2 === -8 && s.res.sharp,
      done: {
        de: 'Der Turm steht jetzt **aufrecht**! Die Zerstreuungslinse steht **vor** dem Zwischenbild, bevor es entsteht. Beim entspannten Auge ist der Abstand f₁ − |f₂| = 32 cm – das Fernrohr ist also **kürzer**. Die Vergrößerung ist wieder bis zu f₁ / |f₂| = 5. So sind Operngläser gebaut.',
        zh: '塔现在是**正立**的！凹透镜放在中间像形成**之前**的位置。眼睛放松时，两镜间距为 f₁ − |f₂| = 32 cm——所以望远镜**更短**。放大倍数最高也是 f₁ / |f₂| = 5。观剧镜就是这样做的。',
        en: 'The tower is now **upright**! The diverging lens stands **before** the point where the intermediate image would form. For a relaxed eye the distance is f₁ − |f₂| = 32 cm – so the telescope is **shorter**. The magnification is again up to f₁ / |f₂| = 5. Opera glasses are built like this.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<table class="meter-table"><tr><th></th><th>Kepler</th><th>Galilei</th></tr><tr><td>Okular</td><td>Sammellinse</td><td>Zerstreuungslinse</td></tr><tr><td>Linsenabstand</td><td>f₁ + f₂</td><td>f₁ − |f₂|</td></tr><tr><td>Bild</td><td>umgekehrt</td><td>aufrecht</td></tr><tr><td>Vergrößerung</td><td colspan="2">V = f₁ / |f₂|</td></tr></table>\n\nEin **Fernglas** ist ein Keplersches Fernrohr, in dem zwei Prismen das Bild durch [[totalreflexion]] wieder richtig herum drehen – und nebenbei den langen Lichtweg zusammenfalten.',
        zh: '**小结**\n\n<table class="meter-table"><tr><th></th><th>开普勒式</th><th>伽利略式</th></tr><tr><td>目镜</td><td>凸透镜</td><td>凹透镜</td></tr><tr><td>两镜间距</td><td>f₁ + f₂</td><td>f₁ − |f₂|</td></tr><tr><td>像</td><td>倒立</td><td>正立</td></tr><tr><td>放大倍数</td><td colspan="2">V = f₁ / |f₂|</td></tr></table>\n\n**双筒望远镜**其实是开普勒望远镜，里面的两块棱镜通过[[totalreflexion]]把像重新正过来——同时还把很长的光路折叠了起来。',
        en: '**Summary**\n\n<table class="meter-table"><tr><th></th><th>Kepler</th><th>Galileo</th></tr><tr><td>Eyepiece</td><td>converging lens</td><td>diverging lens</td></tr><tr><td>Lens distance</td><td>f₁ + f₂</td><td>f₁ − |f₂|</td></tr><tr><td>Image</td><td>upside down</td><td>upright</td></tr><tr><td>Magnification</td><td colspan="2">V = f₁ / |f₂|</td></tr></table>\n\n**Binoculars** are Keplerian telescopes in which two prisms turn the image the right way up again by [[totalreflexion]] – and fold up the long light path at the same time.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Objektiv f₁ = 100 cm, Okular f₂ = 2 cm. Wie groß ist die Vergrößerung?', zh: '物镜 f₁ = 100 cm，目镜 f₂ = 2 cm。放大倍数是多少？', en: 'Objective f₁ = 100 cm, eyepiece f₂ = 2 cm. What is the magnification?' },
          options: [{ de: '50', zh: '50', en: '50' }, { de: '200', zh: '200', en: '200' }, { de: '98', zh: '98', en: '98' }],
          answer: 0,
          explain: { de: 'Beim Fernrohr ist die Vergrößerung V = f₁ / f₂ = 100 cm / 2 cm = 50.', zh: '望远镜的放大倍数 V = f₁ / f₂ = 100 cm ÷ 2 cm = 50。', en: 'For a telescope the magnification is V = f₁ / f₂ = 100 cm ÷ 2 cm = 50.' }
        },
        {
          q: { de: 'Wie lang ist ein Keplersches Fernrohr mit f₁ = 60 cm und f₂ = 3 cm (Linsenabstand)?', zh: 'f₁ = 60 cm、f₂ = 3 cm 的开普勒望远镜，两镜间距是多少？', en: 'How long is a Keplerian telescope with f₁ = 60 cm and f₂ = 3 cm (lens distance)?' },
          options: [{ de: '63 cm', zh: '63 cm', en: '63 cm' }, { de: '57 cm', zh: '57 cm', en: '57 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }],
          answer: 0,
          explain: { de: 'Das Zwischenbild liegt in der gemeinsamen Brennebene beider Linsen. Der Linsenabstand ist darum f₁ + f₂ = 60 cm + 3 cm = 63 cm.', zh: '中间像位于两个透镜共同的焦平面上。所以两透镜间距为 f₁ + f₂ = 60 cm + 3 cm = 63 cm。', en: 'The intermediate image lies in the common focal plane of both lenses. The distance between the lenses is therefore f₁ + f₂ = 60 cm + 3 cm = 63 cm.' }
        },
        {
          q: { de: 'Welches Fernrohr zeigt ein aufrechtes Bild, ohne dass man Prismen braucht?', zh: '哪种望远镜不用棱镜就能看到正立的像？', en: 'Which telescope shows an upright image without needing prisms?' },
          options: [{ de: 'Das Galileische (mit Zerstreuungslinse als Okular)', zh: '伽利略望远镜（目镜是凹透镜）', en: 'The Galilean one (diverging lens as eyepiece)' }, { de: 'Das Keplersche', zh: '开普勒望远镜', en: 'The Keplerian one' }, { de: 'Keines', zh: '都不能', en: 'Neither' }],
          answer: 0,
          explain: { de: 'Beim Galileischen Fernrohr fängt die Zerstreuungslinse die Strahlen ab, bevor das umgekehrte Zwischenbild entsteht – das Bild bleibt aufrecht. Das Keplersche Fernrohr mit zwei Sammellinsen zeigt es umgekehrt; dafür braucht man Prismen (wie im Fernglas).', zh: '伽利略望远镜中，凹透镜在倒立的中间像形成之前就截住了光线——所以像保持正立。用两个凸透镜的开普勒望远镜成倒立的像；要把它正过来需要棱镜（就像双筒望远镜里那样）。', en: 'In the Galilean telescope the diverging lens intercepts the rays before the inverted intermediate image forms – the image stays upright. The Keplerian telescope with two converging lenses shows it upside down; correcting that needs prisms (as in binoculars).' }
        },
        {
          q: { de: 'Wo entsteht das Bild eines sehr weit entfernten Gegenstands hinter einer Sammellinse?', zh: '很远的物体经过凸透镜后，像成在哪里？', en: 'Where does the image of a very distant object form behind a converging lens?' },
          options: [{ de: 'In der Brennebene (b = f)', zh: '在焦平面上（b = f）', en: 'In the focal plane (b = f)' }, { de: 'Bei 2f', zh: '在 2f 处', en: 'At 2f' }, { de: 'Direkt an der Linse', zh: '就在透镜上', en: 'Right at the lens' }],
          answer: 0,
          explain: { de: 'Von einem sehr fernen Gegenstand kommen die Strahlen praktisch parallel an. Parallele Strahlen treffen sich in der Brennebene: b = f. Das folgt auch aus 1/f = 1/g + 1/b mit 1/g ≈ 0.', zh: '从极远的物体射来的光线几乎是平行的。平行光会聚在焦平面上：b = f。由 1/f = 1/g + 1/b 且 1/g ≈ 0 也能得出这个结论。', en: 'From a very distant object the rays arrive practically parallel. Parallel rays meet in the focal plane: b = f. This also follows from 1/f = 1/g + 1/b with 1/g ≈ 0.' }
        }
      ]
    }
  ]
});
