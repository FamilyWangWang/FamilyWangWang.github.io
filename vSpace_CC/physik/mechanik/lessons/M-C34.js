/* M-C34 · Langer Strohhalm, kurzer Strahl / 吸管越长，水射得越近 / Long straw, short jet */
Lab.lesson({
  id: 'M-C34',
  requires: [{ src: 'sims/rohr3d.js', module: true }],
  sim: () => Sims.rohr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lang', L: 5, locked: ['L'] },
      text: {
        de: 'Unten an einem Wassergefäß steckt waagerecht ein dünner Strohhalm. Das Wasser läuft hindurch und fällt in einem Bogen auf den Tisch. Der Wasserspiegel steht immer 20 cm über dem Halm, der Halm 20 cm über dem Tisch.\n\nWas passiert, wenn man den Halm **länger** oder **dünner** macht? Das Modell rechnet mit Wasser bei 20 °C, das ruhig und ohne Wirbel strömt. Die Dicke des Halms ist im 3D-Bild vergrößert.',
        zh: '水箱下部水平插着一根细吸管。水从中流过，划一道弧线落到桌上。水面始终比吸管高 20 cm，吸管比桌面高 20 cm。\n\n如果吸管**更长**或**更细**，会怎样？模型用的是 20 °C 的水，水流平稳，没有漩涡。3D 图中吸管的粗细是放大画的。',
        en: 'A thin straw is stuck horizontally into the bottom of a water container. The water runs through it and falls in an arc onto the table. The water level is always 20 cm above the straw, the straw 20 cm above the table.\n\nWhat happens if you make the straw **longer** or **thinner**? The model uses water at 20 °C that flows calmly and without eddies. The thickness of the straw is enlarged in the 3D picture.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lang', L: 5, hide: true, locked: ['L'] },
      text: {
        de: 'Du ersetzt den 5 cm langen Halm durch einen **50 cm** langen, sonst bleibt alles gleich. Wie weit fliegt der Strahl, gemessen ab dem Ende des Halms?',
        zh: '你把 5 cm 长的吸管换成 **50 cm** 长的，其他都不变。从吸管末端量起，水射得多远？',
        en: 'You replace the 5 cm straw by one **50 cm** long, everything else stays the same. How far does the jet fly, measured from the end of the straw?'
      },
      options: [
        { de: 'genauso weit, der Druck am Anfang ist ja gleich', zh: '一样远，因为起点的压强相同', en: 'just as far, because the pressure at the start is the same' },
        { de: 'weiter, das Wasser wird länger beschleunigt', zh: '更远，因为水加速的时间更长', en: 'farther, because the water is accelerated for longer' },
        { de: 'weniger weit', zh: '更近', en: 'less far' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lang', L: 5, reset: true },
      text: {
        de: 'Miss die Weite bei **5 cm**, **50 cm** und **100 cm**.',
        zh: '测量 **5 cm**、**50 cm** 和 **100 cm** 时的射程。',
        en: 'Measure the range at **5 cm**, **50 cm** and **100 cm**.'
      },
      goal: s => ['L:5', 'L:50', 'L:100'].every(x => s.seen.includes(x)),
      done: {
        de: '24,5 cm, 8,9 cm, 4,8 cm. Im Halm reibt das Wasser an der Wand und an sich selbst. Ein Teil des Drucks wird gebraucht, um diese **Reibung** zu überwinden. Nur der Rest macht das Wasser schnell.\n\nJe länger der Halm, desto mehr Druck geht unterwegs verloren.',
        zh: '24.5 cm、8.9 cm、4.8 cm。在吸管里，水与管壁摩擦，水层之间也有摩擦。一部分压强用来克服这种**摩擦**，只有剩下的部分让水变快。\n\n吸管越长，路上损失的压强就越多。',
        en: '24.5 cm, 8.9 cm, 4.8 cm. In the straw the water rubs against the wall and against itself. Part of the pressure is needed to overcome this **friction**. Only the rest makes the water fast.\n\nThe longer the straw, the more pressure is lost on the way.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dick', d: 1, hide: true, locked: ['d'] },
      text: {
        de: 'Zwei Halme von je 50 cm Länge: einer innen 1 mm weit, einer **2 mm**. Wie viel mehr Wasser pro Sekunde liefert der weitere?',
        zh: '两根 50 cm 长的吸管：一根内径 1 mm，一根 **2 mm**。较粗的每秒多流出多少水？',
        en: 'Two straws, each 50 cm long: one 1 mm wide inside, one **2 mm**. How much more water per second does the wider one deliver?'
      },
      options: [
        { de: 'etwa doppelt so viel', zh: '约两倍', en: 'about twice as much' },
        { de: 'mehr als zehnmal so viel', zh: '十倍以上', en: 'more than ten times as much' },
        { de: 'etwa viermal so viel', zh: '约四倍', en: 'about four times as much' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'dick', d: 1, reset: true },
      text: { de: 'Vergleiche **1 mm** und **2 mm**.', zh: '比较 **1 mm** 和 **2 mm**。', en: 'Compare **1 mm** and **2 mm**.' },
      goal: s => s.seen.includes('d:1') && s.seen.includes('d:2'),
      done: {
        de: '0,1 cm³ gegen 1,39 cm³, gut **14-mal** so viel. Der doppelte Durchmesser hat die vierfache Öffnung. Dazu fließt das Wasser viel schneller, denn in der Mitte ist es weiter von der bremsenden Wand entfernt.\n\nBeides multipliziert sich. Darum wirkt die Weite viel stärker als die Länge.',
        zh: '0.1 cm³ 对 1.39 cm³，是 **14 倍**多。直径加倍，开口面积是四倍。而且水流得快得多，因为中间的水离起阻碍作用的管壁更远。\n\n两者相乘，所以粗细的影响比长度大得多。',
        en: '0.1 cm³ against 1.39 cm³, a good **14 times** as much. Twice the diameter has four times the opening. In addition the water flows much faster, because in the middle it is farther away from the wall that slows it down.\n\nThe two multiply. That is why the width has a much stronger effect than the length.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'viele', b: 1, hide: true, locked: ['b'] },
      text: {
        de: 'Ein Halm mit 2 mm hat dieselbe Öffnungsfläche wie **vier** Halme mit 1 mm zusammen. Alle sind 50 cm lang. Was liefern die vier dünnen zusammen?',
        zh: '一根 2 mm 的吸管，开口面积等于**四根** 1 mm 吸管的总和。长度都是 50 cm。四根细的一共流出多少？',
        en: 'One straw of 2 mm has the same area of opening as **four** straws of 1 mm together. All are 50 cm long. What do the four thin ones deliver together?'
      },
      options: [
        { de: 'weniger als die Hälfte des dicken', zh: '不到粗的一半', en: 'less than half of the thick one' },
        { de: 'genauso viel wie der dicke', zh: '和粗的一样多', en: 'just as much as the thick one' },
        { de: 'mehr als der dicke', zh: '比粗的多', en: 'more than the thick one' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'viele', b: 1, reset: true },
      text: { de: 'Vergleiche beide Möglichkeiten.', zh: '比较两种情况。', en: 'Compare both possibilities.' },
      goal: s => s.seen.includes('b:1') && s.seen.includes('b:2'),
      done: {
        de: '1,39 cm³ gegen 0,38 cm³. Die Fläche ist gleich, aber vier dünne Halme haben zusammen **doppelt so viel Wand**, und kein Wasser ist weit von ihr entfernt.\n\nGleiche Fläche bedeutet also nicht gleiche Menge.',
        zh: '1.39 cm³ 对 0.38 cm³。面积相同，但四根细吸管的**管壁总共多一倍**，而且所有的水都离管壁很近。\n\n所以面积相同，并不意味着流量相同。',
        en: '1.39 cm³ against 0.38 cm³. The area is the same, but four thin straws together have **twice as much wall**, and no water is far away from it.\n\nSo the same area does not mean the same amount.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lang', L: 50 },
      text: {
        de: '**So untersuchst du es:** Bohre ein Loch unten in eine Flasche und dichte einen Halm mit Knete ab. Stelle die Flasche erhöht auf. Miss die Weite, während jemand den Wasserstand durch Nachgießen gleich hält. Schneide den Halm immer weiter ab, dann bleibt alles andere gleich.\n\n**Achte darauf:** Der Halm muss **waagerecht** liegen. Hängt er durch oder zeigt er nach oben, misst du etwas anderes.\n\n**Im Wettbewerb** ist die Begründung gefragt: Welche Größe wurde geändert, welche blieben gleich, und wohin geht die Energie? Sie wird durch Reibung zu ein wenig Wärme.',
        zh: '**这样来研究：** 在瓶子下部钻一个孔，插进吸管，用橡皮泥封好。把瓶子垫高。测量射程时，请另一个人不断加水，保持水位不变。把吸管一段一段剪短，其他条件就都不变。\n\n**注意：** 吸管必须**水平**。如果下垂或朝上，测的就是别的东西了。\n\n**竞赛中**要说明理由：改变了哪个量，哪些保持不变，能量到哪里去了？它通过摩擦变成了一点点热。',
        en: '**How to investigate it:** drill a hole at the bottom of a bottle and seal in a straw with modelling clay. Put the bottle on something high. Measure the range while someone keeps the water level constant by topping it up. Cut the straw shorter and shorter, then everything else stays the same.\n\n**Watch out:** the straw must lie **horizontally**. If it sags or points upwards, you are measuring something else.\n\n**In a competition** the reasoning is asked for: which quantity was changed, which stayed the same, and where does the energy go? Through friction it becomes a little heat.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Halm ist überall gleich weit und ganz mit Wasser gefüllt. Wo fließt das Wasser am schnellsten durch einen Querschnitt, am Anfang oder am Ende?',
            zh: '一根吸管处处一样粗，充满水。水通过横截面的平均速度，在起点快还是在末端快？',
            en: 'A straw has the same width everywhere and is completely filled with water. Where is the mean speed of the water through a cross-section greatest, at the start or at the end?'
          },
          options: [
            { de: 'am Anfang', zh: '起点', en: 'at the start' },
            { de: 'am Ende', zh: '末端', en: 'at the end' },
            { de: 'Sie ist überall gleich.', zh: '处处相同。', en: 'It is the same everywhere.' }
          ],
          answer: 2,
          explain: {
            de: 'Was vorne hineinfließt, muss hinten heraus. Nur der Druck nimmt ab.',
            zh: '前面流进多少，后面就流出多少。减小的只是压强。',
            en: 'What flows in at the front must come out at the back. Only the pressure falls.'
          }
        },
        {
          q: {
            de: 'Du füllst statt Wasser zähen Sirup ein. Gleicher Halm, gleiche Höhe. Was ändert sich?',
            zh: '你把水换成黏稠的糖浆。吸管和高度都不变。会怎样？',
            en: 'You fill in thick syrup instead of water. Same straw, same height. What changes?'
          },
          options: [
            { de: 'Der Strahl fliegt weiter.', zh: '射得更远。', en: 'The jet flies farther.' },
            { de: 'Der Strahl kommt weniger weit.', zh: '射得更近。', en: 'The jet reaches less far.' },
            { de: 'Nichts, die Höhe ist ja gleich.', zh: '没有变化，因为高度相同。', en: 'Nothing, because the height is the same.' }
          ],
          answer: 1,
          explain: {
            de: 'Zähe Flüssigkeiten reiben stärker, mehr Druck geht verloren.',
            zh: '黏稠的液体摩擦更大，损失的压强更多。',
            en: 'Thick liquids have more friction, more pressure is lost.'
          }
        },
        {
          q: {
            de: 'Ein Garten liegt 50 m vom Hahn entfernt. Bei welchem Schlauch kommt am meisten Wasser an?',
            zh: '花园离水龙头 50 m。用哪种水管送到的水最多？',
            en: 'A garden is 50 m from the tap. With which hose does most water arrive?'
          },
          options: [
            { de: 'ein weiter Schlauch', zh: '一根粗水管', en: 'one wide hose' },
            { de: 'ein enger Schlauch, der drückt stärker', zh: '一根细水管，它压得更紧', en: 'one narrow hose, it presses harder' },
            { de: 'Alle liefern gleich viel, der Hahn bestimmt es allein.', zh: '都一样多，只由水龙头决定。', en: 'All deliver the same, the tap alone decides.' }
          ],
          answer: 0,
          explain: { de: 'Bei langen Leitungen zählt die Reibung an der Wand am meisten.', zh: '管路很长时，管壁摩擦最重要。', en: 'With long pipes the friction at the wall counts most.' }
        },
        {
          q: {
            de: 'Warum liegt auf der Weite-Länge-Kurve bei sehr kurzen Halmen der Punkt nicht unendlich hoch?',
            zh: '吸管非常短时，射程曲线为什么不会无限升高？',
            en: 'Why does the range-length curve not rise without limit for very short straws?'
          },
          options: [
            { de: 'Weil dann die Reibung am größten ist.', zh: '因为那时摩擦最大。', en: 'Because then the friction is greatest.' },
            {
              de: 'Weil das Wasser nie schneller wird als beim freien Fall aus dieser Höhe.',
              zh: '因为水的速度不会超过从这个高度自由落下的速度。',
              en: 'Because the water never gets faster than in free fall from this height.'
            },
            { de: 'Weil kurze Halme verstopfen.', zh: '因为短吸管会堵。', en: 'Because short straws get blocked.' }
          ],
          answer: 1,
          explain: {
            de: 'Ganz ohne Reibung bleibt das Gesetz vom Loch in der Flasche.',
            zh: '完全没有摩擦时，就是瓶子小孔的规律。',
            en: 'Entirely without friction the law of the hole in the bottle remains.'
          }
        }
      ]
    }
  ]
});
