/* K-C02 · Radioaktive Strahlung / 放射性射线 / Radioactive radiation */
Lab.lesson({
  id: 'K-C02',
  requires: ['sims/nuclear.js', { src: 'sims/nuclear3d.js', module: true }],
  sim: () => Sims.nuclear3d({ mode: 'gm', modes: ['gm'], src: 'none' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gm', modes: ['gm'], src: 'none', srcs: ['none'], abs: 'none', abss: ['none'], r: 4, records: [], locked: ['src', 'abs', 'r', 'measure', 'record'] },
      text: {
        de: 'Manche Atomkerne sind nicht stabil: Sie wandeln sich irgendwann von selbst um und senden dabei Strahlung aus ([[radioaktiver_zerfall]]). Es gibt drei Arten:\n\n<ul><li>[[alphastrahlung]]: Heliumkerne (2 Protonen, 2 Neutronen), positiv geladen</li><li>[[betastrahlung]]: schnelle Elektronen aus dem Kern, negativ geladen</li><li>[[gammastrahlung]]: sehr energiereiche elektromagnetische Strahlung (Photonen), ungeladen</li></ul>Alle drei sind [[ionisierende_strahlung]]: Sie können Elektronen aus Atomen herausschlagen. Darauf beruht das [[zaehlrohr]]: Jedes Teilchen, das im Zählrohr Gasatome ionisiert, löst einen Zählimpuls aus.',
        zh: '有些原子核是不稳定的：它们迟早会自发地发生转变，同时放出射线（[[radioaktiver_zerfall]]）。射线有三种：\n\n<ul><li>[[alphastrahlung]]：氦原子核（2 个质子、2 个中子），带正电</li><li>[[betastrahlung]]：从原子核中放出的高速电子，带负电</li><li>[[gammastrahlung]]：能量很高的电磁辐射（光子），不带电</li></ul>这三种都是[[ionisierende_strahlung]]：它们能把电子从原子中打出来。[[zaehlrohr]]就是根据这一点工作的：每一个在计数管中使气体原子电离的粒子都会引发一个计数脉冲。',
        en: 'Some atomic nuclei are not stable: at some point they change by themselves and send out radiation ([[radioaktiver_zerfall]]). There are three kinds:\n\n<ul><li>[[alphastrahlung]]: helium nuclei (2 protons, 2 neutrons), positively charged</li><li>[[betastrahlung]]: fast electrons from the nucleus, negatively charged</li><li>[[gammastrahlung]]: very energetic electromagnetic radiation (photons), uncharged</li></ul>All three are [[ionisierende_strahlung]]: they can knock electrons out of atoms. The [[zaehlrohr]] is based on this: every particle that ionises gas atoms inside the tube triggers a count.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['src', 'abs', 'r', 'N'], locked: ['src', 'abs', 'r'] },
      text: {
        de: 'Noch liegt **kein** Präparat in der Nähe. Miss trotzdem 60 s lang und trage die Zählung ein.',
        zh: '附近还**没有**放射源。仍然测量 60 s，并记录计数。',
        en: 'There is **no** source nearby yet. Measure for 60 s anyway and record the count.'
      },
      goal: s => s.records.some(r => r.mode === 'gm' && r.src === 'none'),
      done: {
        de: 'Etwa 20 Impulse pro Minute – ganz ohne Präparat. Das ist der [[nulleffekt]]: Strahlung aus dem Weltraum, aus Gesteinen und Baustoffen und aus dem Edelgas Radon in der Luft. Ihn muss man bei jeder Messung berücksichtigen.',
        zh: '每分钟大约 20 个脉冲——完全没有放射源。这就是[[nulleffekt]]：来自宇宙、岩石和建筑材料以及空气中惰性气体氡的辐射。每次测量都必须考虑它。',
        en: 'About 20 counts per minute – without any source. This is the [[nulleffekt]]: radiation from space, from rocks and building materials and from the noble gas radon in the air. It has to be taken into account in every measurement.'
      }
    },
    {
      type: 'task',
      sim: { src: 'sr', srcs: ['sr'], abss: ['none', 'paper', 'al5'], r: 4, cols: ['src', 'abs', 'N'], locked: ['src', 'r'] },
      text: {
        de: 'Ein Sr-90-Präparat (β-Strahler) liegt 4 cm vor dem Zählrohr. Miss je 60 s **ohne Absorber**, mit einem **Blatt Papier** und mit **5 mm Aluminium** dazwischen.',
        zh: '一个 Sr-90 放射源（β 放射源）放在计数管前 4 cm 处。分别在**无吸收体**、中间放**一张纸**和放 **5 mm 铝板**时各测量 60 s。',
        en: 'A Sr-90 source (β emitter) lies 4 cm in front of the tube. Measure for 60 s each **without absorber**, with a **sheet of paper** and with **5 mm of aluminium** in between.'
      },
      goal: s => ['none', 'paper', 'al5'].every(a => s.records.some(r => r.mode === 'gm' && r.src === 'sr' && r.abs === a && r.r === 4)),
      done: {
        de: 'Ohne Absorber etwa 770 Impulse, mit Papier kaum weniger, mit 5 mm Aluminium nur noch der Nulleffekt. **β-Strahlung durchdringt Papier, wird aber von wenigen Millimetern Aluminium abgeschirmt.**',
        zh: '无吸收体时约 770 个脉冲，放纸后几乎不变，放 5 mm 铝板后只剩本底计数。**β 射线能穿透纸，但几毫米厚的铝板就能把它挡住。**',
        en: 'Without absorber about 770 counts, with paper hardly fewer, with 5 mm of aluminium only the background. **β radiation passes through paper but is stopped by a few millimetres of aluminium.**'
      }
    },
    {
      type: 'predict',
      sim: { src: 'am', srcs: ['am'], abs: 'none', r: 3, locked: ['src', 'abs', 'r', 'measure', 'record'] },
      text: {
        de: 'Jetzt ein Am-241-Präparat (α-Strahler; seine schwache γ-Strahlung lassen wir hier außer Acht) in 3 cm Abstand. Zwischen Präparat und Zählrohr kommt **ein Blatt Papier**. Was misst man?',
        zh: '现在换成 Am-241 放射源（α 放射源；这里不考虑它发出的微弱 γ 射线），距离 3 cm。在放射源和计数管之间放**一张纸**。会测到什么？',
        en: 'Now an Am-241 source (α emitter; we ignore its weak γ radiation here) at 3 cm. A **sheet of paper** goes between source and tube. What do you measure?'
      },
      options: [
        { de: 'nur noch den Nulleffekt', zh: '只剩本底计数', en: 'only the background' },
        { de: 'fast so viel wie ohne Papier', zh: '几乎和没有纸时一样多', en: 'almost as much as without paper' },
        { de: 'mehr als ohne Papier', zh: '比没有纸时还多', en: 'more than without paper' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { abss: ['none', 'paper'], cols: ['src', 'abs', 'r', 'N'], locked: ['src'] },
      text: {
        de: 'Miss mit dem Am-241-Präparat: in 3 cm Abstand **ohne** und **mit Papier**, und dann **ohne Absorber in 6 cm Abstand**.',
        zh: '用 Am-241 放射源测量：距离 3 cm 时**无吸收体**和**放纸**各一次，然后在 **6 cm 处不放吸收体**再测一次。',
        en: 'Measure with the Am-241 source: at 3 cm **without** and **with paper**, and then **without absorber at 6 cm**.'
      },
      goal: s => s.records.some(r => r.src === 'am' && r.r === 3 && r.abs === 'none') && s.records.some(r => r.src === 'am' && r.r === 3 && r.abs === 'paper') && s.records.some(r => r.src === 'am' && r.r === 6 && r.abs === 'none'),
      done: {
        de: 'Ohne Papier über 1000 Impulse, mit Papier nur noch der Nulleffekt – und in 6 cm Abstand ebenfalls. **α-Strahlung wird schon von einem Blatt Papier oder wenigen Zentimetern Luft gestoppt.** Die schweren, doppelt geladenen Teilchen ionisieren sehr stark und verlieren ihre Energie deshalb schnell.',
        zh: '没有纸时超过 1000 个脉冲，放纸后只剩本底计数——在 6 cm 处也是如此。**α 射线一张纸或几厘米空气就能挡住。**这种又重又带两个电荷的粒子电离能力很强，因此能量损失得很快。',
        en: 'Without paper over 1000 counts, with paper only the background – and at 6 cm as well. **α radiation is stopped by a sheet of paper or a few centimetres of air.** These heavy, doubly charged particles ionise very strongly and therefore lose their energy quickly.'
      }
    },
    {
      type: 'task',
      sim: { src: 'co', srcs: ['co'], abss: ['none', 'al5', 'pb10'], abs: 'none', r: 4, cols: ['src', 'abs', 'r', 'N'], locked: ['src', 'r'] },
      text: {
        de: 'Zum Schluss Co-60 (γ-Strahler) in 4 cm Abstand: Miss **ohne Absorber**, mit **5 mm Aluminium** und mit **10 mm Blei**.',
        zh: '最后是 Co-60（γ 放射源），距离 4 cm：分别在**无吸收体**、放 **5 mm 铝板**和放 **10 mm 铅板**时测量。',
        en: 'Finally Co-60 (γ emitter) at 4 cm: measure **without absorber**, with **5 mm of aluminium** and with **10 mm of lead**.'
      },
      goal: s => ['none', 'al5', 'pb10'].every(a => s.records.some(r => r.mode === 'gm' && r.src === 'co' && r.abs === a && r.r === 4)),
      done: {
        de: 'Aluminium ändert fast nichts, 10 mm Blei schwächen die Strahlung nur auf etwa die Hälfte. **γ-Strahlung durchdringt Materie sehr gut; dicke Schichten aus Blei oder Beton schwächen sie, ganz abschirmen kann man sie nicht.**',
        zh: '铝板几乎没有影响，10 mm 铅板也只使射线减弱到约一半。**γ 射线的穿透能力很强；厚的铅层或混凝土层可以减弱它，但不能把它完全挡住。**',
        en: 'Aluminium changes almost nothing; 10 mm of lead weakens the radiation only to about half. **γ radiation passes through matter very well; thick layers of lead or concrete weaken it, but it cannot be stopped completely.**'
      }
    },
    {
      type: 'explain',
      sim: { srcs: ['am', 'sr', 'co', 'none'], abss: ['none', 'paper', 'al5', 'pb5', 'pb10', 'pb20'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li><b>α</b>: Heliumkerne, Ladung +2e – gestoppt von Papier oder einigen cm Luft</li><li><b>β</b>: Elektronen, Ladung −e – gestoppt von einigen mm Aluminium</li><li><b>γ</b>: Photonen, ungeladen – nur geschwächt (Blei, Beton)</li></ul>\n\nWeil α- und β-Teilchen geladen sind, werden sie im Magnetfeld in entgegengesetzte Richtungen abgelenkt; γ-Strahlung nicht. Probiere ruhig weitere Kombinationen aus.',
        zh: '**小结**\n\n<ul><li><b>α</b>：氦原子核，电荷 +2e——纸或几厘米空气就能挡住</li><li><b>β</b>：电子，电荷 −e——几毫米铝板能挡住</li><li><b>γ</b>：光子，不带电——只能减弱（铅、混凝土）</li></ul>\n\n因为 α 粒子和 β 粒子带电，它们在磁场中会向相反的方向偏转；γ 射线则不偏转。可以再试试其他组合。',
        en: '**Summary**\n\n<ul><li><b>α</b>: helium nuclei, charge +2e – stopped by paper or a few cm of air</li><li><b>β</b>: electrons, charge −e – stopped by a few mm of aluminium</li><li><b>γ</b>: photons, uncharged – only weakened (lead, concrete)</li></ul>\n\nBecause α and β particles are charged, they are deflected in opposite directions in a magnetic field; γ radiation is not. Feel free to try other combinations.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Zählrohr misst ohne Präparat etwa 20 Impulse pro Minute. Woher kommen sie?', zh: '计数管在没有放射源时每分钟测到约 20 个脉冲。它们来自哪里？', en: 'Without a source a counter tube registers about 20 counts per minute. Where do they come from?' },
          options: [{ de: 'aus natürlicher Strahlung der Umgebung (Weltraum, Gestein, Radon)', zh: '来自周围环境的天然辐射（宇宙、岩石、氡）', en: 'from natural radiation in the surroundings (space, rocks, radon)' }, { de: 'Das Zählrohr ist kaputt.', zh: '计数管坏了。', en: 'The tube is broken.' }, { de: 'aus dem Stromnetz', zh: '来自电网', en: 'from the mains supply' }],
          answer: 0,
          explain: { de: 'Das ist der Nulleffekt: Strahlung aus dem Weltraum, aus Gesteinen und Baustoffen und vom Edelgas Radon in der Luft. Man zieht ihn von jeder Messung ab.', zh: '这就是本底计数：来自宇宙、岩石和建筑材料以及空气中稀有气体氡的辐射。每次测量都要把它减掉。', en: 'That is the background count: radiation from space, from rocks and building materials, and from the noble gas radon in the air. It is subtracted from every measurement.' }
        },
        {
          q: { de: 'Bei einem der drei Präparate aus dem Versuch misst man hinter 5 mm Aluminium deutlich mehr als den Nulleffekt. Welche Strahlung kommt durch?', zh: '用实验中三个放射源中的某一个时，在 5 mm 铝板后面测得的计数明显高于本底计数。哪种射线穿过了铝板？', en: 'With one of the three sources from the experiment you measure clearly more than the background behind 5 mm of aluminium. Which radiation gets through?' },
          options: [{ de: 'γ-Strahlung', zh: 'γ 射线', en: 'γ radiation' }, { de: 'α-Strahlung', zh: 'α 射线', en: 'α radiation' }, { de: 'β-Strahlung (Sr-90)', zh: 'β 射线（Sr-90）', en: 'β radiation (Sr-90)' }],
          answer: 0,
          explain: { de: 'α-Strahlung wird schon von Papier gestoppt, β-Strahlung (Sr-90) von 5 mm Aluminium – im Versuch blieb dahinter nur der Nulleffekt. γ-Strahlung (Co-60) durchdringt das Aluminium fast ungeschwächt.', zh: 'α 射线一张纸就能挡住，β 射线（Sr-90）会被 5 mm 铝挡住——实验中铝板后面只剩下本底计数。γ 射线（Co-60）几乎不减弱地穿过铝板。', en: 'α radiation is stopped by paper already, β radiation (Sr-90) by 5 mm of aluminium – in the experiment only the background count was left behind it. γ radiation (Co-60) passes through the aluminium almost unweakened.' }
        },
        {
          q: { de: 'Welche Strahlung wird im Magnetfeld **nicht** abgelenkt?', zh: '哪种射线在磁场中**不**偏转？', en: 'Which radiation is **not** deflected in a magnetic field?' },
          options: [{ de: 'γ-Strahlung', zh: 'γ 射线', en: 'γ radiation' }, { de: 'α-Strahlung', zh: 'α 射线', en: 'α radiation' }, { de: 'β-Strahlung', zh: 'β 射线', en: 'β radiation' }],
          answer: 0,
          explain: { de: 'Ein Magnetfeld lenkt nur geladene Teilchen ab. α-Teilchen (+2e) und β-Teilchen (−e) sind geladen und werden in entgegengesetzte Richtungen abgelenkt; γ-Strahlung besteht aus ungeladenen Photonen.', zh: '磁场只能使带电粒子偏转。α 粒子（+2e）和 β 粒子（−e）带电，会向相反方向偏转；γ 射线由不带电的光子组成。', en: 'A magnetic field only deflects charged particles. α particles (+2e) and β particles (−e) are charged and are deflected in opposite directions; γ radiation consists of uncharged photons.' }
        }
      ]
    }
  ]
});
