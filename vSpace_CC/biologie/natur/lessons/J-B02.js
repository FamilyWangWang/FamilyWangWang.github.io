/* J-B02 · Das Blatt / 叶子 / The leaf */
Lab.lesson({
  id: 'J-B02',
  requires: [{ src: 'sims/blatt3d.js', module: true }],
  sim: () => Sims.blatt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', was: 'oben', reset: true, locked: ['was'] },
      text: {
        de: 'Ein Blatt ist dünner als eine Postkarte und trotzdem eine kleine Fabrik. Aus Wasser und Kohlenstoffdioxid (CO₂) macht es mit Licht Zucker und Sauerstoff. Das heißt [[fotosynthese]].\n\nHier ist ein winziges Stück Blatt aufgeschnitten. Ganz oben liegt eine durchsichtige Haut. Eine dünne Wachsschicht macht sie fast wasserdicht.',
        zh: '叶子比明信片还薄，却是一座小工厂。它利用光，把水和二氧化碳（CO₂）变成糖和氧气。这叫[[fotosynthese]]。\n\n这里是切开的一小块叶子。最上面是一层透明的表皮，薄薄的蜡质使它几乎不透水。',
        en: 'A leaf is thinner than a postcard and yet it is a small factory. With light it makes sugar and oxygen from water and carbon dioxide (CO₂). This is called [[fotosynthese]].\n\nHere a tiny piece of leaf has been cut open. At the very top lies a transparent skin. A thin wax layer makes it almost watertight.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', was: 'oben', reset: true, locked: [] },
      text: { de: 'Untersuche alle vier Schichten von oben nach unten.', zh: '从上到下研究全部四层。', en: 'Examine all four layers from top to bottom.' },
      goal: s => ['oben', 'pali', 'schwamm', 'unten'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Oben, wo viel Licht ankommt, liegen die meisten grünen Körner. Darunter ist Platz für Luft. Die Tür nach draußen ist in der unteren Haut: die [[spaltoeffnung]].',
        zh: '上面光多，绿色颗粒也最多。下面留有空气流通的空间。通向外面的“门”在下表皮上：[[spaltoeffnung]]。',
        en: 'At the top, where a lot of light arrives, there are most of the green grains. Below there is room for air. The door to the outside is in the lower skin: the [[spaltoeffnung]].'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'spalt', licht: true, wasser: true, reset: true, locked: ['licht', 'wasser'] },
      text: {
        de: 'Das ist eine einzige Spaltöffnung, von der Unterseite des Blattes gesehen und hier nach oben gedreht. Zwei gebogene [[schliesszelle]]n bilden den Spalt.\n\nDurch den offenen Spalt kommt CO₂ (dunkel) hinein. Gleichzeitig entweicht Wasserdampf (blau). Das lässt sich nicht trennen. Lies die Mengen unter dem Bild ab.',
        zh: '这是一个气孔，是从叶子背面看的，这里把背面朝上放。两个弯弯的[[schliesszelle]]围成中间的缝。\n\nCO₂（深色）从张开的缝里进来，同时水蒸气（蓝色）跑出去。两者分不开。请读出图下面的数值。',
        en: 'This is a single stoma, seen from the underside of the leaf and turned upwards here. Two curved [[schliesszelle]]s form the slit.\n\nThrough the open slit CO₂ (dark) comes in. At the same time water vapour (blue) escapes. The two cannot be separated. Read the amounts below the picture.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spalt', licht: true, wasser: false, hide: true, locked: ['licht', 'wasser'] },
      text: {
        de: 'Es ist ein heißer, sonniger Tag, und der Boden ist ausgetrocknet. Was macht die Pflanze am besten mit ihren Spaltöffnungen?',
        zh: '天气炎热，阳光充足，土壤却干透了。植物最好怎样处理气孔？',
        en: 'It is a hot, sunny day, and the soil has dried out. What is the best thing for the plant to do with its stomata?'
      },
      options: [
        { de: 'öffnen, denn es ist genug Licht da', zh: '张开，因为光照充足', en: 'open them, because there is enough light' },
        { de: 'schließen, damit sie nicht vertrocknet', zh: '关闭，免得干死', en: 'close them so that it does not dry out' },
        { de: 'nichts, Spaltöffnungen können sich nicht bewegen', zh: '什么也不做，气孔不会动', en: 'nothing, stomata cannot move' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'spalt', licht: true, wasser: true, reset: true, locked: [] },
      text: { de: 'Probiere alle vier Kombinationen von Licht und Boden aus.', zh: '试一试光照和土壤的全部四种组合。', en: 'Try all four combinations of light and soil.' },
      goal: s => ['11', '10', '01', '00'].every(x => s.seen.includes('s:' + x)),
      done: {
        de: 'Im Modell öffnet sich der Spalt nur bei Licht **und** genug Wasser. Geschlossen verliert das Blatt zwanzigmal weniger Wasser, bekommt aber kein CO₂ von außen und kann kaum Zucker herstellen.',
        zh: '在模型中，只有光照**和**水都充足时，气孔才张开。关闭时，叶子失水只有二十分之一，但得不到外面的 CO₂，几乎不能制造糖。',
        en: 'In the model the slit opens only with light **and** enough water. When closed, the leaf loses twenty times less water but gets no CO₂ from outside and can hardly make any sugar.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spalt', licht: false, wasser: true, hide: true, locked: ['licht', 'wasser'] },
      text: {
        de: 'Nachts schließen die meisten Pflanzen ihre Spalte, obwohl genug Wasser da ist. Warum ist das sinnvoll?',
        zh: '夜里即使水分充足，大多数植物也会关闭气孔。为什么这样做有道理？',
        en: 'At night most plants close their slits although there is enough water. Why does this make sense?'
      },
      options: [
        {
          de: 'Ohne Licht läuft keine Fotosynthese, das Blatt braucht kein CO₂ von außen und spart Wasser.',
          zh: '没有光就没有光合作用，叶子不需要外面的 CO₂，还能省水。',
          en: 'Without light there is no photosynthesis; the leaf needs no CO₂ from outside and saves water.'
        },
        { de: 'Nachts gibt es draußen kein CO₂.', zh: '夜里外面没有 CO₂。', en: 'At night there is no CO₂ outside.' },
        { de: 'Die Pflanze schläft und atmet nicht.', zh: '植物睡着了，不呼吸。', en: 'The plant is asleep and does not breathe.' }
      ],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum liegen bei einem Buchenblatt die Spaltöffnungen auf der Unterseite?',
            zh: '山毛榉叶子的气孔为什么在背面？',
            en: 'Why are the stomata of a beech leaf on the underside?'
          },
          options: [
            { de: 'Weil CO₂ nur von unten kommt.', zh: '因为 CO₂ 只从下面来。', en: 'Because CO₂ comes only from below.' },
            { de: 'Weil es dort heller ist.', zh: '因为那里更亮。', en: 'Because it is brighter there.' },
            {
              de: 'Weil es dort schattiger und kühler ist und weniger Wasser verdunstet.',
              zh: '因为那里较阴凉，蒸发的水较少。',
              en: 'Because it is shadier and cooler there and less water evaporates.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Die Sonne scheint meist auf die Oberseite. CO₂ ist überall in der Luft gleich verteilt.',
            zh: '太阳多照在正面。CO₂ 在空气中到处都一样多。',
            en: 'The sun mostly shines on the upper side. CO₂ is spread evenly in the air.'
          }
        },
        {
          q: { de: 'Welche Schicht macht am meisten Fotosynthese?', zh: '哪一层进行的光合作用最多？', en: 'Which layer does most of the photosynthesis?' },
          options: [
            { de: 'die obere Haut', zh: '上表皮', en: 'the upper skin' },
            { de: 'das Palisadengewebe', zh: '栅栏组织', en: 'the palisade layer' },
            { de: 'die untere Haut', zh: '下表皮', en: 'the lower skin' }
          ],
          answer: 1,
          explain: {
            de: 'Dort sind die meisten Blattgrünkörner, und es kommt viel Licht an.',
            zh: '那里叶绿体最多，光照也多。',
            en: 'It has most of the chloroplasts and gets a lot of light.'
          }
        },
        {
          q: {
            de: 'Eine Seerose hat Blätter, die flach auf dem Wasser schwimmen. Wo braucht sie ihre Spaltöffnungen?',
            zh: '睡莲的叶子平浮在水面上。它的气孔应该长在哪里？',
            en: 'A water lily has leaves that float flat on the water. Where does it need its stomata?'
          },
          options: [
            { de: 'auf der Oberseite', zh: '在正面', en: 'on the upper side' },
            { de: 'auf der Unterseite', zh: '在背面', en: 'on the underside' },
            { de: 'an der Wurzel', zh: '在根上', en: 'on the root' }
          ],
          answer: 0,
          explain: {
            de: 'Unten ist Wasser. Nur oben kommt das Blatt an die Luft.',
            zh: '下面是水，只有上面能接触到空气。',
            en: 'Below there is water. Only at the top does the leaf reach the air.'
          }
        }
      ]
    }
  ]
});
