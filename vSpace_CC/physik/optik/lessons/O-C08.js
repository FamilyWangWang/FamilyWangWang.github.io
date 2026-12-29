/* O-C08 · Spektroskop aus einer CD: Lampen am Licht erkennen / 用光盘做光谱仪：看光识灯 / A spectroscope from a CD: identifying lamps by their light */
Lab.lesson({
  id: 'O-C08',
  requires: [{ src: 'sims/cdspek3d.js', module: true }],
  sim: () => Sims.cdspek3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { qu: 'gluehlampe', sch: 'cd', sp: 0.2, a: 14, reset: true, locked: ['qu', 'sch', 'sp'] },
      text: {
        de: 'Eine CD schillert, weil ihre Datenspur in ganz engen Bahnen läuft: **1,60 µm** Abstand. Zieht man die silberne Schicht ab, wird sie zu einem durchsichtigen **Gitter**.\n\nLicht fällt durch einen schmalen Spalt auf die Scheibe. Jede Farbe wird unter einem anderen Winkel abgelenkt. Schwenke das Beobachtungsrohr.',
        zh: '光盘会闪彩光，因为它的数据轨道排得非常密：间距 **1.60 µm**。揭掉银色的膜，它就成了透明的**光栅**。\n\n光穿过一条窄缝照到盘上，每种颜色偏转的角度都不同。转动观察管看看。',
        en: 'A CD shimmers because its data track runs in very narrow lanes: **1.60 µm** apart. If one peels off the silver layer, it becomes a transparent **grating**.\n\nLight falls through a narrow slit onto the disc. Each colour is deflected at a different angle. Swing the observation tube.'
      }
    },
    {
      type: 'predict',
      sim: { qu: 'gluehlampe', sch: 'cd', sp: 0.2, a: 14, hide: true, reset: true, locked: ['qu', 'sch', 'sp', 'a'] },
      text: {
        de: 'Welche Farbe wird vom Gitter **stärker** abgelenkt, Blau oder Rot?',
        zh: '光栅使哪种颜色偏转得**更大**，蓝还是红？',
        en: 'Which colour is deflected **more** by the grating, blue or red?'
      },
      options: [
        { de: 'Blau, wie beim Prisma', zh: '蓝，和棱镜一样', en: 'blue, as with a prism' },
        { de: 'Rot, es hat die größere Wellenlänge', zh: '红，它的波长更长', en: 'red, it has the longer wavelength' },
        { de: 'beide gleich', zh: '一样', en: 'both the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { qu: 'spar', sch: 'cd', sp: 0.2, a: 14, reset: true, locked: ['qu', 'sch', 'sp'] },
      text: {
        de: 'Eine **Energiesparlampe** zeigt einzelne helle Linien. Suche alle **drei** mit dem Rohr.',
        zh: '**节能灯**显出一条条分开的亮线。用观察管找出全部**三条**。',
        en: 'An **energy-saving lamp** shows single bright lines. Find all **three** with the tube.'
      },
      goal: s => [436, 546, 611].every(n => s.seen.includes('l:spar:cd:' + n)),
      done: {
        de: 'Blau bei 15,8°, Grün bei 20,0°, Rot bei 22,4°. Aus **λ = d · sin α** folgt die Wellenlänge: 1600 nm · sin 20,0° = 547 nm. In Tabellen steht 546 nm für Quecksilber.',
        zh: '蓝在 15.8°，绿在 20.0°，红在 22.4°。由 **λ = d · sin α** 求出波长：1600 nm × sin 20.0° = 547 nm。表中汞的谱线是 546 nm。',
        en: 'Blue at 15.8°, green at 20.0°, red at 22.4°. From **λ = d · sin α** follows the wavelength: 1600 nm · sin 20.0° = 547 nm. Tables give 546 nm for mercury.'
      }
    },
    {
      type: 'task',
      sim: { qu: 'natrium', sch: 'cd', sp: 0.2, a: 14, reset: true, locked: ['qu', 'sch', 'sp'] },
      text: {
        de: 'Eine alte Straßenlampe leuchtet gelborange. Finde ihre Linie und lies die Wellenlänge ab.',
        zh: '一盏旧路灯发橙黄色的光。找到它的谱线，读出波长。',
        en: 'An old street lamp glows yellow-orange. Find its line and read the wavelength.'
      },
      goal: s => s.seen.includes('l:natrium:cd:589'),
      done: {
        de: '21,6°, also 589 nm: **Natrium**. Dieselbe Linie erscheint, wenn man Kochsalz in eine Flamme streut. Jedes Element hat sein eigenes Linienmuster.',
        zh: '21.6°，即 589 nm：**钠**。把食盐撒进火焰，也会出现同一条线。每种元素都有自己的谱线图案。',
        en: '21.6°, that is 589 nm: **sodium**. The same line appears when table salt is sprinkled into a flame. Every element has its own pattern of lines.'
      }
    },
    {
      type: 'task',
      sim: { qu: 'gluehlampe', sch: 'cd', sp: 0.2, a: 14, reset: true, locked: ['sch', 'sp', 'a'] },
      text: { de: 'Vergleiche die Spektren **aller vier** Lampen.', zh: '比较**四种**灯的光谱。', en: 'Compare the spectra of **all four** lamps.' },
      goal: s => ['gluehlampe', 'spar', 'led', 'natrium'].every(q => s.seen.includes('qu:' + q)),
      done: {
        de: 'Glühlampe: ein lückenloses Band, Rot am hellsten. LED: eine blaue Spitze und ein breiter gelber Berg. Sparlampe und Natrium: nur Linien. Für das Auge sehen drei davon fast gleich weiß aus!',
        zh: '白炽灯：连续的光带，红色最亮。LED：一个蓝色尖峰和一个宽宽的黄色“山包”。节能灯和钠灯：只有谱线。其中三种在眼睛看来几乎同样是白光！',
        en: 'Light bulb: a band without gaps, red brightest. LED: a blue peak and a broad yellow hill. Energy-saving lamp and sodium: only lines. To the eye three of them look almost equally white!'
      }
    },
    {
      type: 'predict',
      sim: { qu: 'spar', sch: 'cd', sp: 0.2, a: 14, hide: true, reset: true, locked: ['qu', 'sch', 'sp', 'a'] },
      text: {
        de: 'Du machst den Spalt breiter, von 0,2 mm auf 3 mm. Das Bild wird heller. Was geschieht mit den Linien?',
        zh: '把狭缝从 0.2 mm 加宽到 3 mm，图像变亮了。谱线会怎样？',
        en: 'You make the slit wider, from 0.2 mm to 3 mm. The image gets brighter. What happens to the lines?'
      },
      options: [
        { de: 'Sie werden schärfer.', zh: '变得更清晰。', en: 'They get sharper.' },
        { de: 'Sie rücken weiter auseinander.', zh: '离得更远。', en: 'They move further apart.' },
        { de: 'Sie werden breit und verschwimmen.', zh: '变宽、变模糊。', en: 'They get broad and blur.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { qu: 'spar', sch: 'cd', sp: 0.2, a: 22.4, reset: true, locked: ['qu', 'sch', 'a'] },
      text: { de: 'Prüfe es: Stelle alle **drei** Spaltbreiten ein.', zh: '检验一下：**三种**缝宽都调一遍。', en: 'Check it: set all **three** slit widths.' },
      goal: s => [0.2, 1, 3].every(x => s.seen.includes('sp:' + x)),
      done: {
        de: 'Jede Linie ist ein Bild des Spalts. Schmal heißt scharf, aber dunkel. Man nimmt den schmalsten Spalt, bei dem man noch genug sieht. Zwei Rasierklingen oder zwei Kartonkanten genügen.',
        zh: '每条谱线都是狭缝的像。窄则清晰但暗。选用还看得清的最窄的缝。两片刀片或两条硬纸边就够了。',
        en: 'Every line is an image of the slit. Narrow means sharp but dark. One takes the narrowest slit at which one still sees enough. Two razor blades or two edges of card are enough.'
      }
    },
    {
      type: 'task',
      sim: { qu: 'spar', sch: 'dvd', sp: 0.2, a: 30, reset: true, locked: ['qu', 'sch', 'sp'] },
      text: {
        de: 'Eine **DVD** hat engere Spuren: 0,74 µm. Suche die blaue und die grüne Linie der Sparlampe.',
        zh: '**DVD** 的轨道更密：0.74 µm。找出节能灯的蓝线和绿线。',
        en: 'A **DVD** has narrower tracks: 0.74 µm. Find the blue and the green line of the energy-saving lamp.'
      },
      goal: s => s.seen.includes('l:spar:dvd:436') && s.seen.includes('l:spar:dvd:546'),
      done: {
        de: '36,1° und 47,5° statt 15,8° und 20,0°. Je enger das Gitter, desto weiter fächert es die Farben auf. Zwischen Blau und Grün liegen jetzt 11,4° statt 4,2°.',
        zh: '36.1° 和 47.5°，而不是 15.8° 和 20.0°。光栅越密，颜色分得越开。蓝绿之间现在相差 11.4°，而不是 4.2°。',
        en: '36.1° and 47.5° instead of 15.8° and 20.0°. The narrower the grating, the wider it fans out the colours. Between blue and green there are now 11.4° instead of 4.2°.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Mit der CD (d = 1600 nm) siehst du eine Linie unter 30°. Wie groß ist die Wellenlänge? (sin 30° = 0,5)',
            zh: '用 CD（d = 1600 nm）在 30° 看到一条线。波长是多少？（sin 30° = 0.5）',
            en: 'With the CD (d = 1600 nm) you see a line at 30°. What is the wavelength? (sin 30° = 0.5)'
          },
          options: [{ de: '800 nm', zh: '800 nm', en: '800 nm' }, { de: '1600 nm', zh: '1600 nm', en: '1600 nm' }, { de: '3200 nm', zh: '3200 nm', en: '3200 nm' }],
          answer: 0,
          explain: {
            de: '1600 · 0,5 = 800 nm. Das ist schon Infrarot, eine Kamera sieht es eher als das Auge.',
            zh: '1600 × 0.5 = 800 nm。这已是红外线，相机比眼睛更容易看到。',
            en: '1600 · 0.5 = 800 nm. That is already infrared, a camera sees it rather than the eye.'
          }
        },
        {
          q: {
            de: 'Eine Lampe zeigt ein lückenloses Farbband ohne Linien. Was leuchtet da wohl?',
            zh: '某灯显示没有谱线的连续光带。发光的大概是什么？',
            en: 'A lamp shows a band of colours without gaps or lines. What is probably glowing there?'
          },
          options: [
            { de: 'ein dünnes Gas', zh: '稀薄的气体', en: 'a thin gas' },
            { de: 'Natriumdampf', zh: '钠蒸气', en: 'sodium vapour' },
            { de: 'ein glühender fester Körper', zh: '炽热的固体', en: 'a glowing solid' }
          ],
          answer: 2,
          explain: { de: 'Dünne Gase senden Linien aus, heiße feste Körper alle Farben.', zh: '稀薄气体发出谱线，炽热的固体发出所有颜色。', en: 'Thin gases send out lines, hot solids all colours.' }
        },
        {
          q: { de: 'Wohin darf man das CD-Spektroskop niemals direkt richten?', zh: '光盘光谱仪绝不能直接对准什么？', en: 'Where must one never point the CD spectroscope directly?' },
          options: [
            { de: 'auf eine LED-Lampe an der Decke', zh: '天花板上的 LED 灯', en: 'at an LED lamp on the ceiling' },
            { de: 'in die Sonne', zh: '太阳', en: 'at the sun' },
            { de: 'auf eine Kerze', zh: '蜡烛', en: 'at a candle' }
          ],
          answer: 1,
          explain: {
            de: 'Das Auge nähme Schaden. Himmelslicht oder ein weißes Blatt genügt.',
            zh: '会伤眼睛。对着天空的散射光或一张白纸就够了。',
            en: 'The eye would be damaged. Light from the sky or a white sheet is enough.'
          }
        }
      ]
    }
  ]
});
