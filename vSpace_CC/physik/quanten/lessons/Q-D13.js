/* Q-D13 · Die Röntgenröhre: Bremsspektrum und Linien / X 射线管：轫致谱与特征谱线 / The X-ray tube: continuous spectrum and lines */
Lab.lesson({
  id: 'Q-D13',
  requires: [{ src: 'sims/modern3d.js', module: true }],
  sim: () => Sims.modern3d({ mode: 'roehre' }),
  steps: [
    {
      type: 'explain',
      sim: { m: 'mo', U: 15, i: 10, reset: true, locked: ['m', 'U', 'i'] },
      text: {
        de: 'In der Glasröhre ist fast keine Luft. Links glüht ein Draht und gibt Elektronen ab. Eine Spannung von vielen Tausend Volt beschleunigt sie zur Anode aus Metall. Dort werden sie abrupt gebremst, und dabei entsteht Röntgenstrahlung, die [[bremsstrahlung]].\n\nDas Spektrum zeigt: Es kommen viele Wellenlängen vor. Aber unterhalb einer Grenze λmin ist gar nichts.',
        zh: '玻璃管里几乎没有空气。左边的灯丝炽热，放出电子。几千甚至几万伏的电压使电子加速，飞向金属阳极。电子在那里突然被减速，产生 X 射线，叫做[[bremsstrahlung]]。\n\n从谱上可以看到：有许多波长，但低于某个界限 λmin 时什么也没有。',
        en: 'There is almost no air in the glass tube. On the left a wire glows and gives off electrons. A voltage of many thousand volts accelerates them towards the metal anode. There they are stopped abruptly, and this produces X-rays, the [[bremsstrahlung]].\n\nThe spectrum shows that many wavelengths occur. But below a limit λmin there is nothing at all.'
      }
    },
    {
      type: 'predict',
      sim: { m: 'mo', U: 15, i: 10, hide: true, locked: ['m', 'U', 'i'] },
      text: {
        de: 'Bei 15 kV ist λmin = 82,7 pm. Was geschieht mit λmin, wenn man die Spannung verdoppelt?',
        zh: '15 kV 时 λmin = 82.7 pm。电压加倍时，λmin 怎样变化？',
        en: 'At 15 kV λmin = 82.7 pm. What happens to λmin if you double the voltage?'
      },
      options: [
        { de: 'Es wird halb so groß.', zh: '变成一半。', en: 'It becomes half as large.' },
        { de: 'Es bleibt gleich, es kommt nur mehr Strahlung.', zh: '不变，只是射线更多。', en: 'It stays the same, there is only more radiation.' },
        { de: 'Es wird doppelt so groß.', zh: '变成两倍。', en: 'It becomes twice as large.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { m: 'mo', U: 19, i: 10, locked: ['m', 'i'] },
      text: {
        de: 'Bei 30 kV liegt die Grenze bei 41,3 pm. Ein Elektron bringt die Energie e·U mit. Mehr kann ein einzelnes [[photon]] nicht bekommen. Im Grenzfall wird die ganze Energie zu einem einzigen Photon: h·c/λmin = e·U.\n\nDie meisten Elektronen bremsen in mehreren Schritten. Dann verteilt sich die Energie auf mehrere Photonen, und der größte Teil wird zu Wärme. Verändere U und beobachte den grünen Punkt.',
        zh: '30 kV 时界限在 41.3 pm。一个电子带来的能量是 e·U，单个[[photon]]得到的能量不可能更多。极限情况是全部能量变成一个光子：h·c/λmin = e·U。\n\n大多数电子分几步减速，能量分给几个光子，而绝大部分变成热。改变 U，观察绿点。',
        en: 'At 30 kV the limit is at 41.3 pm. An electron brings the energy e·U with it. A single [[photon]] cannot get more than that. In the limiting case the whole energy becomes a single photon: h·c/λmin = e·U.\n\nMost electrons slow down in several steps. Then the energy is shared among several photons, and by far the largest part becomes heat. Change U and watch the green dot.'
      }
    },
    {
      type: 'task',
      sim: { m: 'mo', U: 12, i: 10, locked: ['m', 'i'] },
      text: {
        de: 'Erhöhe die Spannung langsam. Ab welcher einstellbaren Spannung erscheinen bei Molybdän scharfe Linien?',
        zh: '慢慢升高电压。对钼来说，从哪个可选的电压开始出现尖锐的谱线？',
        en: 'Raise the voltage slowly. From which voltage you can set do sharp lines appear with molybdenum?'
      },
      goal: s => s.m === 'mo' && s.U === 21,
      done: {
        de: 'Ab 21 kV. Um ein Elektron aus der innersten Schale eines Molybdänatoms zu schlagen, braucht man 20,0 keV. Erst wenn dort ein Platz frei ist, kann ein anderes Elektron hineinfallen und ein Photon mit fester Energie aussenden.',
        zh: '从 21 kV 开始。要把钼原子最内层的一个电子打出来，需要 20.0 keV。只有那里空出位置，别的电子才能落进去，放出能量固定的光子。',
        en: 'From 21 kV. To knock an electron out of the innermost shell of a molybdenum atom you need 20.0 keV. Only when a place is free there can another electron fall in and send out a photon of fixed energy.'
      }
    },
    {
      type: 'predict',
      sim: { m: 'mo', U: 35, i: 10, hide: true, locked: ['m', 'U', 'i'] },
      text: {
        de: 'Bei 35 kV wird die Anode aus Molybdän gegen eine aus Kupfer getauscht. Was ändert sich?',
        zh: '在 35 kV 下，把钼阳极换成铜阳极。什么会改变？',
        en: 'At 35 kV the molybdenum anode is replaced by one made of copper. What changes?'
      },
      options: [
        { de: 'Nur λmin verschiebt sich.', zh: '只有 λmin 移动。', en: 'Only λmin shifts.' },
        { de: 'Die Linien verschieben sich, λmin bleibt.', zh: '谱线移动，λmin 不变。', en: 'The lines shift, λmin stays.' },
        { de: 'Linien und λmin verschieben sich.', zh: '谱线和 λmin 都移动。', en: 'Both the lines and λmin shift.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 'mo', U: 35, i: 10, locked: ['U'] },
      text: {
        de: 'Prüfe es. Vergleiche beide Anoden bei 35 kV. Stelle auch einmal 20 mA ein.',
        zh: '检验一下。在 35 kV 下比较两种阳极，也试一次 20 mA。',
        en: 'Check it. Compare both anodes at 35 kV. Also set 20 mA once.'
      },
      goal: s => s.seen.includes('r:mo:35:10') && s.seen.includes('r:cu:35:10') && s.seen.some(x => /^r:..:35:20$/.test(x)),
      done: {
        de: 'λmin bleibt bei 35,4 pm. Die Linien gehören zum Material: Molybdän 71,1 und 63,2 pm, Kupfer 154,2 und 139,2 pm. Mehr Strom macht alles stärker, verschiebt aber nichts.',
        zh: 'λmin 一直是 35.4 pm。谱线属于材料：钼 71.1 和 63.2 pm，铜 154.2 和 139.2 pm。电流更大，整体更强，但位置不变。',
        en: 'λmin stays at 35.4 pm. The lines belong to the material: molybdenum 71.1 and 63.2 pm, copper 154.2 and 139.2 pm. More current makes everything stronger but shifts nothing.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wodurch wird die kürzeste Wellenlänge einer Röntgenröhre festgelegt?',
            zh: 'X 射线管的最短波长由什么决定？',
            en: 'What determines the shortest wavelength of an X-ray tube?'
          },
          options: [
            { de: 'durch die Beschleunigungsspannung', zh: '加速电压', en: 'the accelerating voltage' },
            { de: 'durch das Material der Anode', zh: '阳极的材料', en: 'the material of the anode' },
            { de: 'durch den Elektronenstrom', zh: '电子流的大小', en: 'the electron current' }
          ],
          answer: 0,
          explain: {
            de: 'Mehr als e·U kann ein Photon nicht erhalten: λmin = h·c/(e·U).',
            zh: '光子得到的能量不可能超过 e·U：λmin = h·c/(e·U)。',
            en: 'A photon cannot receive more than e·U: λmin = h·c/(e·U).'
          }
        },
        {
          q: {
            de: 'Bei 25 kV ist λmin = 49,6 pm. Wie groß ist es bei 50 kV?',
            zh: '25 kV 时 λmin = 49.6 pm。50 kV 时是多少？',
            en: 'At 25 kV λmin = 49.6 pm. How large is it at 50 kV?'
          },
          options: [{ de: '99,2 pm', zh: '99.2 pm', en: '99.2 pm' }, { de: '49,6 pm', zh: '49.6 pm', en: '49.6 pm' }, { de: '24,8 pm', zh: '24.8 pm', en: '24.8 pm' }],
          answer: 2,
          explain: { de: 'Doppelte Energie, halbe Wellenlänge.', zh: '能量加倍，波长减半。', en: 'Twice the energy, half the wavelength.' }
        },
        {
          q: {
            de: 'Woran erkennt man im Röntgenspektrum, aus welchem Metall die Anode ist?',
            zh: '从 X 射线谱的什么地方可以看出阳极是哪种金属？',
            en: 'By what feature of the X-ray spectrum can you tell which metal the anode is made of?'
          },
          options: [
            { de: 'an der Gesamthelligkeit', zh: '总的强度', en: 'by the total brightness' },
            { de: 'an der Lage der scharfen Linien', zh: '尖锐谱线的位置', en: 'by the position of the sharp lines' },
            { de: 'an λmin', zh: 'λmin', en: 'by λmin' }
          ],
          answer: 1,
          explain: {
            de: 'Die Linien entstehen durch Übergänge zwischen inneren Schalen, und deren Energien sind für jedes Element anders.',
            zh: '谱线来自内层之间的跃迁，每种元素的能量都不同。',
            en: 'The lines come from transitions between inner shells, and their energies differ for every element.'
          }
        }
      ]
    }
  ]
});
