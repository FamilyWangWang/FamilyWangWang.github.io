/* O-B07 · Auge und Brille / 眼睛与眼镜 / The eye and glasses */
Lab.lesson({
  id: 'O-B07',
  requires: ['sims/lensbench.js', { src: 'sims/lensbench3d.js', module: true }],
  sim: () => Sims.lensbench3d({ mode: 'eye', eye: 'normal', g: 38, f: 11 }),
  steps: [
    {
      type: 'explain',
      sim: { eye: 'normal', g: 38, f: 11, glasses: 0, rays: false, locked: ['g', 'f', 'eye', 'glasses', 'rays'] },
      text: {
        de: 'Unser Auge funktioniert ähnlich wie die optische Bank: Hornhaut und [[augenlinse]] wirken zusammen wie eine **Sammellinse**. Die [[netzhaut]] hinten im Auge ist der **Schirm**. Dort entsteht ein umgekehrtes, verkleinertes Bild – das Gehirn dreht es für uns wieder richtig herum.\n\nIm 3D-Bild siehst du ein aufgeschnittenes **Augenmodell** auf der Schiene. Im Modell ist die Netzhaut 20 cm hinter der Linse (im echten Auge sind es nur knapp 2 cm).',
        zh: '我们的眼睛和光具座很像：角膜和[[augenlinse]]合起来就像一块**凸透镜**，眼睛后部的[[netzhaut]]就是**光屏**。视网膜上形成一个倒立、缩小的像——大脑再帮我们把它“正”过来。\n\n3D 画面里，导轨上放着一个剖开的**眼睛模型**。模型里视网膜在透镜后 20 cm（真实的眼睛里还不到 2 cm）。',
        en: 'Our eye works much like the optical bench: the cornea and the [[augenlinse]] together act as a **converging lens**. The [[netzhaut]] at the back of the eye is the **screen**. An inverted, smaller image forms there – the brain turns it the right way up for us.\n\nThe 3D view shows a cut-open **eye model** on the rail. In the model, the retina is 20 cm behind the lens (in a real eye it is just under 2 cm).'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['g', 'f', 'eye', 'glasses', 'rays'] },
      text: {
        de: 'Beim Auge gibt es ein Problem: Die Netzhaut kann man **nicht verschieben**. Wie stellt das Auge trotzdem scharf?\n\nDie Augenlinse ist weich und elastisch. Sie hängt an feinen Fasern in einem Ringmuskel (Ziliarmuskel). Ist der Muskel **entspannt**, ziehen die Fasern die Linse **flach** (längere Brennweite). **Spannt** er sich an, lassen die Fasern locker, und die Linse **wölbt sich stärker** (kürzere Brennweite).',
        zh: '眼睛有个难题：视网膜是**不能移动的**。那眼睛怎样把像调清楚呢？\n\n晶状体是软的、有弹性的，它由细小的纤维悬挂在一圈睫状肌上。睫状肌**放松**时，纤维把晶状体拉**扁**（焦距变长）；睫状肌**收缩**时，纤维松弛，晶状体**变凸**（焦距变短）。',
        en: 'The eye has a problem: the retina **cannot be moved**. So how does the eye still focus?\n\nThe eye lens is soft and elastic. It hangs on fine fibres inside a ring muscle (ciliary muscle). When the muscle is **relaxed**, the fibres pull the lens **flat** (longer focal length). When it **tightens**, the fibres go slack and the lens **bulges more** (shorter focal length).'
      }
    },
    {
      type: 'task',
      sim: { g: 38, rays: true, locked: ['g', 'eye', 'glasses'] },
      text: {
        de: 'Die Kerze ist weit weg (g = 38 cm). Verändere die **Brennweite der Augenlinse**, bis das Bild auf der Netzhaut scharf ist.',
        zh: '蜡烛离得很远（g = 38 cm）。调节**晶状体的焦距**，直到视网膜上的像变清晰。',
        en: 'The candle is far away (g = 38 cm). Change the **focal length of the eye lens** until the image on the retina is sharp.'
      },
      goal: s => s.g === 38 && s.res.sharp,
      done: {
        de: 'Bei f ≈ 13 cm ist das Bild scharf. Für ferne Dinge ist die Augenlinse **flach**, der Muskel entspannt.',
        zh: 'f ≈ 13 cm 时像最清晰。看远处时，晶状体比较**扁**，肌肉是放松的。',
        en: 'At f ≈ 13 cm the image is sharp. For distant things the eye lens is **flat** and the muscle is relaxed.'
      }
    },
    {
      type: 'predict',
      sim: { g: 20, locked: ['g', 'f', 'eye', 'glasses'] },
      text: {
        de: 'Jetzt kommt die Kerze nah ans Auge (g = 20 cm). Das Bild ist unscharf. Was muss die Augenlinse tun?',
        zh: '现在蜡烛靠近眼睛（g = 20 cm），像模糊了。晶状体应该怎样变化？',
        en: 'Now the candle comes close to the eye (g = 20 cm). The image is blurred. What must the eye lens do?'
      },
      options: [
        { de: 'Sich stärker wölben (kürzere Brennweite)', zh: '变得更凸（焦距变短）', en: 'Become more curved (shorter focal length)' },
        { de: 'Flacher werden (längere Brennweite)', zh: '变得更扁（焦距变长）', en: 'Become flatter (longer focal length)' },
        { de: 'Nichts – das Auge kann nahe Dinge nie scharf sehen.', zh: '不用变——眼睛本来就看不清近处的东西。', en: 'Nothing – the eye can never see close things sharply.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { g: 20, locked: ['g', 'eye', 'glasses'] },
      text: {
        de: 'Stelle das Bild der nahen Kerze scharf. Beobachte dabei die Form der Augenlinse im 3D-Bild.',
        zh: '把近处蜡烛的像调清晰。注意观察 3D 画面里晶状体形状的变化。',
        en: 'Focus the image of the nearby candle. Watch the shape of the eye lens in the 3D view.'
      },
      goal: s => s.g === 20 && s.res.sharp,
      done: {
        de: 'Bei f ≈ 10 cm ist es scharf: Die Linse ist jetzt **dicker**. Dieses Scharfstellen nennt man [[akkommodation]]. Dein Auge macht das ständig, ohne dass du es merkst.\n\nIm Alter wird die Linse härter und kann sich nicht mehr gut wölben – dann braucht man eine **Lesebrille**.',
        zh: 'f ≈ 10 cm 时清晰了：晶状体现在**更厚**。这种调焦叫做眼睛的[[akkommodation]]。你的眼睛一直在这样做，只是你察觉不到。\n\n年纪大了，晶状体变硬，不能很好地变凸——这时就需要**老花镜**。',
        en: 'At f ≈ 10 cm it is sharp: the lens is now **thicker**. This focusing is called [[akkommodation]]. Your eye does it all the time without you noticing.\n\nWith age the lens gets harder and can no longer curve well – then you need **reading glasses**.'
      }
    },
    {
      type: 'task',
      sim: { eye: 'myop', g: 38, f: 12, glasses: 0, locked: ['g', 'eye', 'glasses'] },
      text: {
        de: 'Dieses Auge ist **[[kurzsichtig]]**: Der Augapfel ist etwas **zu lang** – die Netzhaut liegt weiter hinten (24 cm).\n\nVersuche, die ferne Kerze scharf zu sehen. Mach die Augenlinse dazu **so flach wie möglich** (größte Brennweite).',
        zh: '这只眼睛是**[[kurzsichtig]]**的：眼球**太长**了一点——视网膜更靠后（24 cm）。\n\n试着看清远处的蜡烛。为此把晶状体调到**最扁**（焦距最大）。',
        en: 'This eye is **[[kurzsichtig]]**: the eyeball is a bit **too long** – the retina is further back (24 cm).\n\nTry to see the distant candle sharply. To do so, make the eye lens **as flat as possible** (largest focal length).'
      },
      goal: s => s.eye === 'myop' && s.f >= 13.5 - 1e-9,
      done: {
        de: 'Es klappt nicht! Selbst die flachste Linse bricht das Licht noch zu stark: Die Strahlen treffen sich **vor** der Netzhaut. Nahe Dinge kann ein kurzsichtiges Auge aber gut scharf sehen.',
        zh: '不行！即使晶状体最扁，对光的折射仍然太强：光线在视网膜**前面**就会聚了。不过，近视眼看近处的东西是清楚的。',
        en: 'It does not work! Even the flattest lens still bends the light too much: the rays meet **in front of** the retina. A short-sighted eye can, however, see close things sharply.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['g', 'f', 'eye', 'glasses'] },
      text: {
        de: 'Welche Brille hilft dem kurzsichtigen Auge?',
        zh: '哪种眼镜能帮助近视眼？',
        en: 'Which glasses help the short-sighted eye?'
      },
      options: [
        { de: 'Eine [[zerstreuungslinse]] – sie schwächt die Brechung ab.', zh: '[[zerstreuungslinse]]——它能减弱折射。', en: 'A [[zerstreuungslinse]] – it weakens the bending.' },
        { de: 'Eine Sammellinse – sie bricht noch stärker.', zh: '凸透镜——它让折射更强。', en: 'A converging lens – it bends even more.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['g', 'eye'] },
      text: {
        de: 'Setze dem Auge eine **Brille** auf (Auswahl „Brille“) und stelle die ferne Kerze scharf.',
        zh: '给眼睛戴上**眼镜**（在“眼镜”里选择），然后把远处的蜡烛调清晰。',
        en: 'Put **glasses** on the eye (choose under "Glasses") and focus on the distant candle.'
      },
      goal: s => s.eye === 'myop' && s.glasses === -1 && s.g === 38 && s.res.sharp,
      done: {
        de: 'Die Zerstreuungslinse lässt die Strahlen etwas auseinanderlaufen, bevor sie ins Auge kommen. Dadurch treffen sie sich erst **auf der Netzhaut**. Brillengläser für Kurzsichtige sind in der Mitte dünner als am Rand.',
        zh: '凹透镜先让光线稍微发散，再进入眼睛，这样光线就正好会聚在**视网膜上**。近视眼镜的镜片中间比边缘薄。',
        en: 'The diverging lens makes the rays spread a little before they enter the eye. That way they meet exactly **on the retina**. Lenses for short-sighted people are thinner in the middle than at the edge.'
      }
    },
    {
      type: 'task',
      sim: { eye: 'hyper', g: 20, f: 11, glasses: 0, locked: ['g', 'eye'] },
      text: {
        de: 'Dieses Auge ist **[[weitsichtig]]**: Der Augapfel ist **zu kurz** (Netzhaut bei 17 cm). Ferne Dinge sieht es scharf, nahe nicht.\n\nDie Kerze steht nah (g = 20 cm). Finde die passende Brille und stelle scharf.',
        zh: '这只眼睛是**[[weitsichtig]]**的：眼球**太短**（视网膜在 17 cm 处）。它能看清远处，却看不清近处。\n\n蜡烛离得很近（g = 20 cm）。找到合适的眼镜，然后调清晰。',
        en: 'This eye is **[[weitsichtig]]**: the eyeball is **too short** (retina at 17 cm). It sees distant things sharply, but not close ones.\n\nThe candle is close (g = 20 cm). Find the right glasses and focus.'
      },
      goal: s => s.eye === 'hyper' && s.g === 20 && s.res.sharp,
      done: {
        de: 'Richtig: Das weitsichtige Auge braucht eine **Sammellinse**. Sie hilft beim Brechen, sodass sich die Strahlen schon auf der (zu nahen) Netzhaut treffen.',
        zh: '对：远视眼需要**凸透镜**。它帮助眼睛折射光线，让光线在（太近的）视网膜上就会聚。',
        en: 'Right: the long-sighted eye needs a **converging lens**. It helps with the bending so that the rays already meet on the (too close) retina.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<table class="meter-table"><tr><th></th><th>Problem</th><th>Brille</th></tr><tr><td>kurzsichtig</td><td>Augapfel zu lang, Bild **vor** der Netzhaut; Ferne unscharf</td><td>Zerstreuungslinse (−)</td></tr><tr><td>weitsichtig</td><td>Augapfel zu kurz, Bild **hinter** der Netzhaut; Nähe unscharf</td><td>Sammellinse (+)</td></tr><tr><td>altersweitsichtig</td><td>Linse wird hart, Akkommodation schwach</td><td>Lesebrille (+)</td></tr></table>\n\nAuf dem Brillenpass steht die Stärke in **Dioptrien** (dpt): Minus für Zerstreuungs-, Plus für Sammellinsen. Du kannst jetzt alle Einstellungen frei ausprobieren.',
        zh: '**小结**\n\n<table class="meter-table"><tr><th></th><th>问题</th><th>眼镜</th></tr><tr><td>近视</td><td>眼球太长，像成在视网膜**前**；看不清远处</td><td>凹透镜（−）</td></tr><tr><td>远视</td><td>眼球太短，像成在视网膜**后**；看不清近处</td><td>凸透镜（+）</td></tr><tr><td>老花眼</td><td>晶状体变硬，调节能力变弱</td><td>老花镜（+）</td></tr></table>\n\n验光单上镜片的度数用**屈光度**（dpt）表示：负号是凹透镜，正号是凸透镜。（中国常说的“300 度”就是 3 dpt。）现在可以自由尝试所有设置。',
        en: '**Summary**\n\n<table class="meter-table"><tr><th></th><th>Problem</th><th>Glasses</th></tr><tr><td>short-sighted</td><td>eyeball too long, image **in front of** the retina; distance blurred</td><td>diverging lens (−)</td></tr><tr><td>long-sighted</td><td>eyeball too short, image **behind** the retina; close-up blurred</td><td>converging lens (+)</td></tr><tr><td>age-related</td><td>lens gets hard, weak accommodation</td><td>reading glasses (+)</td></tr></table>\n\nA glasses prescription gives the strength in **dioptres** (dpt): minus for diverging, plus for converging lenses. You can now try out all settings freely.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Teil des Auges entspricht dem Schirm auf der optischen Bank?', zh: '眼睛的哪个部分相当于光具座上的光屏？', en: 'Which part of the eye corresponds to the screen on the optical bench?' },
          options: [{ de: 'die Netzhaut', zh: '视网膜', en: 'the retina' }, { de: 'die Pupille', zh: '瞳孔', en: 'the pupil' }, { de: 'die Hornhaut', zh: '角膜', en: 'the cornea' }],
          answer: 0,
          explain: { de: 'Auf der Netzhaut entsteht das scharfe, umgekehrte Bild, wie auf dem Schirm. Die Hornhaut und die Augenlinse wirken zusammen wie die Sammellinse, die Pupille wie eine Blende.', zh: '视网膜上形成清晰、倒立的像，就像光屏上一样。角膜和晶状体合起来相当于凸透镜，瞳孔相当于光阑。', en: 'The sharp, inverted image forms on the retina, as on the screen. The cornea and the eye lens together act like the converging lens, the pupil like an aperture.' }
        },
        {
          q: { de: 'Du schaust vom Fernseher auf dein Handy in der Hand. Was macht deine Augenlinse?', zh: '你的视线从电视转到手里的手机上。你的晶状体会怎样？', en: 'You look from the TV to the phone in your hand. What does your eye lens do?' },
          options: [{ de: 'Sie wölbt sich stärker.', zh: '变得更凸。', en: 'It becomes more curved.' }, { de: 'Sie wird flacher.', zh: '变得更扁。', en: 'It becomes flatter.' }, { de: 'Sie bewegt sich nach hinten.', zh: '向后移动。', en: 'It moves backwards.' }],
          answer: 0,
          explain: { de: 'Für nahe Gegenstände braucht man eine kürzere Brennweite.', zh: '看近处的物体需要更短的焦距。', en: 'Close objects need a shorter focal length.' }
        },
        {
          q: { de: 'Auf einem Brillenpass steht −2,5 dpt. Was bedeutet das?', zh: '验光单上写着 −2.5 dpt。这说明什么？', en: 'A prescription says −2.5 dpt. What does that mean?' },
          options: [{ de: 'Zerstreuungslinse, die Person ist kurzsichtig', zh: '凹透镜，这个人近视', en: 'Diverging lens, the person is short-sighted' }, { de: 'Sammellinse, die Person ist weitsichtig', zh: '凸透镜，这个人远视', en: 'Converging lens, the person is long-sighted' }, { de: 'Die Person sieht 2,5-mal schlechter.', zh: '这个人的视力差 2.5 倍。', en: 'The person sees 2.5 times worse.' }],
          answer: 0,
          explain: { de: 'Das Minuszeichen bedeutet eine Zerstreuungslinse (f = 1 / (−2,5 dpt) = −0,4 m). Sie hilft Kurzsichtigen, bei denen das Bild ferner Gegenstände vor der Netzhaut entsteht. Weitsichtige brauchen Sammellinsen mit + dpt.', zh: '负号表示凹透镜（f = 1 ÷ (−2.5 dpt) = −0.4 m）。它帮助近视的人——他们看远处物体时，像成在视网膜前面。远视的人需要正度数（+ dpt）的凸透镜。', en: 'The minus sign means a diverging lens (f = 1 ÷ (−2.5 dpt) = −0.4 m). It helps short-sighted people, in whom the image of distant objects forms in front of the retina. Long-sighted people need converging lenses with + dpt.' }
        },
        {
          q: { de: 'Bei einem kurzsichtigen Auge entsteht das Bild eines fernen Baums …', zh: '近视眼看远处的树，像成在……', en: 'In a short-sighted eye, the image of a distant tree forms …' },
          options: [{ de: 'vor der Netzhaut', zh: '视网膜前', en: 'in front of the retina' }, { de: 'hinter der Netzhaut', zh: '视网膜后', en: 'behind the retina' }, { de: 'genau auf der Netzhaut', zh: '正好在视网膜上', en: 'exactly on the retina' }],
          answer: 0,
          explain: { de: 'Beim kurzsichtigen Auge ist der Augapfel etwas zu lang (oder die Linse bricht zu stark): Die Strahlen eines fernen Gegenstands treffen sich schon vor der Netzhaut. Eine Zerstreuungslinse verschiebt das Bild nach hinten.', zh: '近视眼的眼球稍微长了一些（或晶状体折光太强）：远处物体发出的光线在到达视网膜之前就已经会聚了。凹透镜能把像向后移。', en: 'In a short-sighted eye the eyeball is a little too long (or the lens refracts too strongly): the rays from a distant object meet in front of the retina. A diverging lens moves the image back.' }
        }
      ]
    }
  ]
});
