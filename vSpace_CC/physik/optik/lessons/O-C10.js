/* O-C10 · Das Spiegelteleskop: groß ist besser als stark / 反射望远镜：口径比倍数更重要 / The reflecting telescope: wide beats strong */
Lab.lesson({
  id: 'O-C10',
  requires: [{ src: 'sims/spiegelteleskop3d.js', module: true }],
  sim: () => Sims.spiegelteleskop3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gross', D: 70, locked: ['D'] },
      text: {
        de: 'Fast alle großen Fernrohre der Welt haben keine Linse vorn, sondern hinten einen **Hohlspiegel**. Er sammelt das Licht. Ein kleiner **Fangspiegel** lenkt es seitlich heraus, und dort schaut man durch ein Okular. So baute es schon Isaac Newton.\n\nWorauf kommt es beim Kauf an? Auf der Schachtel steht oft groß „300-fach!“. Wir prüfen, ob das wirklich zählt. Das Modell rechnet mit perfekten Spiegeln und einer Augenpupille von 7 mm im Dunkeln.',
        zh: '世界上几乎所有的大望远镜，前面都没有透镜，而是在后端有一面**凹面镜**。它收集光线。一面小**副镜**把光引到侧面，人就在那里通过目镜观看。牛顿就是这样造的。\n\n买望远镜要看什么？包装盒上常常大大地写着“300 倍！”。我们来检验这是不是真的重要。模型假设镜面完美，眼睛瞳孔在黑暗中为 7 mm。',
        en: 'Almost all large telescopes in the world have no lens at the front but a **concave mirror** at the back. It gathers the light. A small **secondary mirror** sends it out sideways, and there you look through an eyepiece. Isaac Newton already built it like this.\n\nWhat matters when you buy one? The box often says “300 times!” in large print. We check whether that really counts. The model uses perfect mirrors and an eye pupil of 7 mm in the dark.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gross', D: 70, hide: true, locked: ['D'] },
      text: {
        de: 'Ein Spiegel mit 70 mm Durchmesser sammelt 100-mal so viel Licht wie das Auge. Wie viel sammelt einer mit **210 mm**?',
        zh: '直径 70 mm 的镜子收集的光是眼睛的 100 倍。直径 **210 mm** 的呢？',
        en: 'A mirror 70 mm across gathers 100 times as much light as the eye. How much does one of **210 mm** gather?'
      },
      options: [
        { de: '300-mal so viel', zh: '300 倍', en: '300 times as much' },
        { de: '210-mal so viel', zh: '210 倍', en: '210 times as much' },
        { de: '900-mal so viel', zh: '900 倍', en: '900 times as much' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gross', D: 70, reset: true },
      text: {
        de: 'Vergleiche **70 mm** und **210 mm**. Achte auf die Zahl der Sterne.',
        zh: '比较 **70 mm** 和 **210 mm**，注意星星的数目。',
        en: 'Compare **70 mm** and **210 mm**. Watch the number of stars.'
      },
      goal: s => s.seen.includes('D:70') && s.seen.includes('D:210'),
      done: {
        de: '900-mal. Dreifacher Durchmesser heißt **neunfache Fläche**, und auf die Fläche fällt das Licht.\n\nSterne sind so weit weg, dass sie auch im Fernrohr Punkte bleiben. Sie werden nicht größer, aber heller. Mit mehr Fläche tauchen deshalb viele schwache Sterne auf, die man vorher gar nicht sah.',
        zh: '900 倍。直径三倍就是**面积九倍**，而光是落在面积上的。\n\n恒星太远，在望远镜里仍然是点，不会变大，只会变亮。所以面积更大时，许多原来看不见的暗星就出现了。',
        en: '900 times. Three times the diameter means **nine times the area**, and the light falls on the area.\n\nStars are so far away that they remain points even in the telescope. They do not get larger, but brighter. With more area many faint stars therefore appear that you could not see before.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fang', d: 45, hide: true, locked: ['d'] },
      text: {
        de: 'Der Fangspiegel sitzt mitten im Lichtweg vor dem 150-mm-Hauptspiegel. Du schaust scharf eingestellt auf den Mond. Was siehst du vom Fangspiegel?',
        zh: '副镜正好挡在 150 mm 主镜前的光路中央。你对准月球并调好焦。副镜会造成什么现象？',
        en: 'The secondary mirror sits in the middle of the light path in front of the 150 mm main mirror. You look at the Moon in sharp focus. What do you see of the secondary mirror?'
      },
      options: [
        { de: 'Das ganze Bild wird nur etwas dunkler.', zh: '整个像只是稍微变暗。', en: 'The whole image just gets a little darker.' },
        { de: 'In der Mitte des Mondes ist ein schwarzer Fleck.', zh: '月球中央有一个黑斑。', en: 'There is a black spot in the middle of the Moon.' },
        { de: 'Der Rand des Mondes fehlt.', zh: '月球的边缘不见了。', en: 'The edge of the Moon is missing.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'fang', d: 45, reset: true },
      text: {
        de: 'Mache den Fangspiegel **75 mm** groß, also halb so breit wie den Hauptspiegel.',
        zh: '把副镜调到 **75 mm**，也就是主镜宽度的一半。',
        en: 'Make the secondary mirror **75 mm** large, so half as wide as the main mirror.'
      },
      goal: s => s.seen.includes('d:75'),
      done: {
        de: 'Kein Loch im Mond, das Bild ist nur dunkler: 75 % des Lichts bleiben. Von **jedem** Punkt des Mondes trifft Licht auf den **ganzen** Hauptspiegel. Fehlt ein Teil des Spiegels, trägt der Rest immer noch das vollständige Bild bei.\n\nHalbe Breite ist nur ein Viertel der Fläche, deshalb gehen auch nur 25 % verloren.',
        zh: '月球上没有洞，像只是变暗：还剩 75% 的光。月球上**每一点**发出的光都落在**整个**主镜上。缺了一部分镜面，其余部分仍能形成完整的像。\n\n宽度的一半只是面积的四分之一，所以只损失 25%。',
        en: 'No hole in the Moon, the image is only darker: 75% of the light is left. From **every** point of the Moon light falls on the **whole** main mirror. If part of the mirror is missing, the rest still forms the complete image.\n\nHalf the width is only a quarter of the area, so only 25% is lost.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mal', m: 50, hide: true, locked: ['m'] },
      text: {
        de: '150-mm-Spiegel, Mond bei 50-facher Vergrößerung. Du wechselst das Okular und nimmst **100-fach**. Der Spiegel bleibt derselbe. Wie hell wirkt die Mondfläche jetzt?',
        zh: '主镜 150 mm，用 50 倍看月球。你换目镜，改成 **100 倍**，主镜不变。现在月面看起来有多亮？',
        en: '150 mm mirror, the Moon at 50 times magnification. You change the eyepiece and take **100 times**. The mirror stays the same. How bright does the surface of the Moon look now?'
      },
      options: [
        { de: 'genauso hell', zh: '一样亮', en: 'just as bright' },
        { de: 'ein Viertel so hell', zh: '四分之一', en: 'a quarter as bright' },
        { de: 'doppelt so hell', zh: '两倍', en: 'twice as bright' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'mal', m: 50, reset: true },
      text: {
        de: 'Vergleiche **50-fach**, **100-fach** und **300-fach**.',
        zh: '比较 **50 倍**、**100 倍**和 **300 倍**。',
        en: 'Compare **50 times**, **100 times** and **300 times**.'
      },
      goal: s => ['m:50', 'm:100', 'm:300'].every(x => s.seen.includes(x)),
      done: {
        de: '18,4 %, 4,6 %, 0,5 %. Doppelte Vergrößerung verteilt dasselbe Licht auf die **vierfache Fläche**. Bei 300-fach ist das Bild groß, aber dunkel und verschwommen, denn neue Einzelheiten kommen keine mehr dazu.\n\nDie Vergrößerung ist billig zu haben, man braucht nur ein anderes Okular. Entscheidend ist der **Durchmesser**.',
        zh: '18.4%、4.6%、0.5%。放大倍数加倍，同样的光就分散到**四倍的面积**上。300 倍时像很大，却又暗又模糊，因为不会再出现新的细节。\n\n提高倍数很便宜，换个目镜就行。真正起决定作用的是**口径**。',
        en: '18.4%, 4.6%, 0.5%. Twice the magnification spreads the same light over **four times the area**. At 300 times the image is large but dark and blurred, because no new details are added any more.\n\nMagnification is cheap to get, you only need another eyepiece. What matters is the **diameter**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gross', D: 210 },
      text: {
        de: '**Warum Spiegel statt Linsen?** Eine Linse bricht Violett stärker als Rot, helle Sterne bekommen Farbsäume. Ein Spiegel wirft alle Farben unter demselben Winkel zurück. Außerdem darf man ihn von hinten stützen, eine Linse nur am Rand. Darum sind die größten Fernrohre Spiegel.\n\n**Zum Nachbauen:** Ein Rasierspiegel als Hauptspiegel, ein kleiner flacher Spiegel und eine Lupe zeigen das Prinzip.\n\n**Lebenswichtig:** Richte ein Fernrohr oder einen Hohlspiegel **niemals auf die Sonne**. Du würdest sofort erblinden.',
        zh: '**为什么用镜子而不用透镜？** 透镜对紫光的折射比红光强，亮星会带彩色边。镜子以相同的角度反射所有颜色。另外，镜子可以从背面支撑，透镜只能支撑边缘。所以最大的望远镜都是反射式的。\n\n**动手做：** 用剃须镜当主镜，加一面小平面镜和一个放大镜，就能展示原理。\n\n**性命攸关：** **绝对不要**把望远镜或凹面镜对准太阳，否则眼睛会立刻失明。',
        en: '**Why mirrors instead of lenses?** A lens refracts violet more strongly than red, bright stars get coloured fringes. A mirror reflects all colours at the same angle. Besides, you can support it from behind, a lens only at the edge. That is why the largest telescopes are mirrors.\n\n**To build it yourself:** a shaving mirror as the main mirror, a small flat mirror and a magnifying glass show the principle.\n\n**Vital:** **never** point a telescope or a concave mirror at the Sun. You would go blind at once.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Fernrohr A: 80 mm Durchmesser, 200-fach. Fernrohr B: 160 mm, 50-fach. Welches zeigt schwache Sterne besser?',
            zh: '望远镜 A：口径 80 mm，200 倍。望远镜 B：160 mm，50 倍。哪个更能看清暗星？',
            en: 'Telescope A: 80 mm across, 200 times. Telescope B: 160 mm, 50 times. Which shows faint stars better?'
          },
          options: [
            { de: 'B, es sammelt viermal so viel Licht', zh: 'B，它收集的光是四倍', en: 'B, it gathers four times as much light' },
            { de: 'A, es vergrößert stärker', zh: 'A，它的倍数更高', en: 'A, it magnifies more' },
            { de: 'beide gleich', zh: '一样', en: 'both the same' }
          ],
          answer: 0,
          explain: { de: 'Für Lichtpunkte zählt die Fläche des Spiegels.', zh: '对点状的光，起作用的是镜子的面积。', en: 'For points of light the area of the mirror counts.' }
        },
        {
          q: {
            de: 'Ein Klebeband verdeckt die linke Hälfte des Hauptspiegels. Wie sieht der Mond aus?',
            zh: '胶带遮住了主镜的左半边。月球看起来怎样？',
            en: 'A piece of tape covers the left half of the main mirror. What does the Moon look like?'
          },
          options: [
            { de: 'Es fehlt die linke Hälfte.', zh: '缺左半边。', en: 'The left half is missing.' },
            { de: 'Es fehlt die rechte Hälfte.', zh: '缺右半边。', en: 'The right half is missing.' },
            { de: 'Er ist vollständig, aber dunkler.', zh: '完整，但更暗。', en: 'It is complete but darker.' }
          ],
          answer: 2,
          explain: { de: 'Jede Stelle des Spiegels trägt zum ganzen Bild bei.', zh: '镜面的每一处都对整个像有贡献。', en: 'Every spot of the mirror contributes to the whole image.' }
        },
        {
          q: {
            de: 'Ein Hauptspiegel hat 1200 mm Brennweite. Mit welchem Okular vergrößert das Teleskop 60-fach?',
            zh: '主镜焦距 1200 mm。用哪个目镜能放大 60 倍？',
            en: 'A main mirror has a focal length of 1200 mm. With which eyepiece does the telescope magnify 60 times?'
          },
          options: [
            { de: '60 mm Brennweite', zh: '焦距 60 mm', en: 'focal length 60 mm' },
            { de: '20 mm Brennweite', zh: '焦距 20 mm', en: 'focal length 20 mm' },
            { de: '72 mm Brennweite', zh: '焦距 72 mm', en: 'focal length 72 mm' }
          ],
          answer: 1,
          explain: { de: '1200 : 60 = 20.', zh: '1200 ÷ 60 = 20。', en: '1200 : 60 = 20.' }
        },
        {
          q: { de: 'Warum hat ein Spiegel keine Farbsäume?', zh: '为什么镜子没有彩色边？', en: 'Why does a mirror have no coloured fringes?' },
          options: [
            { de: 'Weil Spiegel nur weißes Licht zurückwerfen.', zh: '因为镜子只反射白光。', en: 'Because mirrors reflect only white light.' },
            { de: 'Weil alle Farben unter demselben Winkel zurückgeworfen werden.', zh: '因为所有颜色都以相同的角度反射。', en: 'Because all colours are reflected at the same angle.' },
            { de: 'Weil das Glas des Spiegels sehr dünn ist.', zh: '因为镜子的玻璃很薄。', en: 'Because the glass of the mirror is very thin.' }
          ],
          answer: 1,
          explain: { de: 'Das Reflexionsgesetz enthält keine Brechzahl.', zh: '反射定律里没有折射率。', en: 'The law of reflection contains no refractive index.' }
        }
      ]
    }
  ]
});
