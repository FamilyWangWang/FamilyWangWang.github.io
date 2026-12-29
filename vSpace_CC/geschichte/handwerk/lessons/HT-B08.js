/* HT-B08 · Der Drachenofen: 1280 Grad am Berghang / 龙窑：山坡上的 1280 度 / The dragon kiln: 1280 degrees on a hillside */
Lab.lesson({
  id: 'HT-B08',
  requires: [{ src: 'sims/drachenofen3d.js', module: true }],
  sim: () => Sims.drachenofen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zug', a: 15, locked: ['a'] },
      text: {
        de: 'Für Porzellan und **Seladon** braucht man über 1200 °C. In China brannte man sie in **Drachenöfen**: langen Tunneln aus Ziegeln, die einen Hang hinaufkriechen. Von weitem sieht so ein Ofen aus wie ein Drache, unten das Feuermaul, oben der Rauch.\n\nIn Yixing wird in dem alten Ofen von **Qianshu** bis heute gebrannt. Er ist 43 m lang. Warum baut man einen Ofen schräg?',
        zh: '烧瓷器和**青瓷**需要 1200 °C 以上的高温。在中国，人们用**龙窑**来烧：用砖砌成的长长的隧道，顺着山坡往上爬。远远看去就像一条龙，下面是喷火的龙口，上面冒着烟。\n\n宜兴的**前墅**古龙窑至今还在烧，长 43 m。为什么要把窑建成斜的？',
        en: 'Porcelain and **celadon** need more than 1200 °C. In China they were fired in **dragon kilns**: long tunnels of brick that creep up a hillside. From afar such a kiln looks like a dragon, the fiery mouth below, the smoke above.\n\nIn Yixing the old kiln of **Qianshu** is still fired today. It is 43 m long. Why is a kiln built on a slope?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zug', a: 0, hide: true, locked: ['a'] },
      text: {
        de: 'Ein 40 m langer Ofen liegt einmal **flach** am Boden, einmal steigt er mit **15°** an. Einen Schornstein gibt es nicht. In welchem brennt das Holz besser?',
        zh: '一座 40 m 长的窑，一种**平放**在地上，一种以 **15°** 的坡度往上。都没有烟囱。哪一种里柴烧得更旺？',
        en: 'A kiln 40 m long lies **flat** on the ground in one case, in the other it climbs at **15°**. There is no chimney. In which one does the wood burn better?'
      },
      options: [
        { de: 'im flachen', zh: '平放的', en: 'in the flat one' },
        { de: 'in beiden gleich gut', zh: '两种一样', en: 'equally well in both' },
        { de: 'im schrägen', zh: '斜着的', en: 'in the sloping one' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zug', a: 0, reset: true },
      text: {
        de: 'Finde eine Neigung mit **gutem** Zug und eine, bei der er **zu stark** ist.',
        zh: '找出一个抽力**合适**的坡度，再找一个抽力**太大**的坡度。',
        en: 'Find a slope with **good** draught and one where it is **too strong**.'
      },
      goal: s => (s.seen.includes('z:10') || s.seen.includes('z:15')) && ['z:20', 'z:25', 'z:30'].some(x => s.seen.includes(x)),
      done: {
        de: 'Heißes Gas ist leichter als kalte Luft und steigt auf. Unten strömt frische Luft nach. Je höher der Ofen steigt, desto stärker zieht er: Der **ganze Ofen ist sein eigener Schornstein**. Ist er zu steil, jagt die Hitze ungenutzt hinaus. Erhaltene Drachenöfen steigen meist mit etwa 10 bis 16° an.',
        zh: '热气比冷空气轻，会往上升，新鲜空气就从下面补进来。窑升得越高，抽力越大：**整座窑就是它自己的烟囱**。太陡了，热量没派上用场就冲出去了。留存下来的龙窑，坡度大多在 10～16° 左右。',
        en: 'Hot gas is lighter than cold air and rises. Fresh air flows in at the bottom. The higher the kiln climbs, the more strongly it draws: the **whole kiln is its own chimney**. If it is too steep, the heat rushes out unused. Surviving dragon kilns mostly climb at about 10 to 16°.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'feuer', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Das Feuer unten allein heizt nicht den ganzen Tunnel. Deshalb wirft man **seitlich** durch kleine Löcher Holz nach, Abschnitt für Abschnitt. In welcher Reihenfolge braucht das am wenigsten Holz?',
        zh: '光靠下面的火，烧不热整条隧道。所以人们从**侧面**的小孔里一段一段地投柴。按什么顺序最省柴？',
        en: 'The fire at the bottom alone does not heat the whole tunnel. So wood is thrown in **from the side** through small holes, section by section. Which order needs the least wood?'
      },
      options: [
        { de: 'von unten nach oben', zh: '从下往上', en: 'from the bottom to the top' },
        { de: 'von oben nach unten', zh: '从上往下', en: 'from the top to the bottom' },
        { de: 'Die Reihenfolge ist egal.', zh: '顺序无所谓', en: 'The order does not matter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'feuer', n: 1, reset: true },
      text: {
        de: 'Wandere mit dem Feuer bis zum **letzten** Abschnitt und beachte den Abschnitt davor.',
        zh: '让火一段段往上移到**最后一段**，留意火前面的那一段。',
        en: 'Move the fire up to the **last** section and watch the section ahead of it.'
      },
      goal: s => s.seen.includes('f:10'),
      done: {
        de: 'Der nächste Abschnitt ist im Modell schon 920 °C heiß, bevor dort ein Scheit brennt. Die heißen Abgase haben ihn **vorgewärmt**. Umgekehrt strömt die frische Luft durch die fertigen Abschnitte und nimmt deren Wärme mit. So wird Wärme zweimal genutzt. Moderne Tunnelöfen arbeiten nach demselben Gedanken.',
        zh: '模型里，下一段还没有投柴，就已经有 920 °C 了，是热烟气把它**预热**的。反过来，新鲜空气穿过已经烧好的窑段，把那里的热量带上来。热量就这样用了两次。现代隧道窑也是同样的思路。',
        en: 'In the model the next section is already at 920 °C before a single log burns there. The hot fumes have **preheated** it. The other way round, the fresh air flows through the finished sections and takes their heat along. So heat is used twice. Modern tunnel kilns work on the same idea.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'farbe', luft: 'wenig', te: '1250', hide: true, locked: ['luft', 'te'] },
      text: {
        de: 'Die Glasur enthält ein wenig **Eisen**. Man brennt zwei gleiche Schalen bei 1250 °C, eine mit viel Luft, eine mit wenig. Sehen sie danach gleich aus?',
        zh: '釉里含有少量的**铁**。两只相同的碗都在 1250 °C 下烧，一只空气充足，一只空气很少。烧出来一样吗？',
        en: 'The glaze contains a little **iron**. Two identical bowls are fired at 1250 °C, one with plenty of air, one with little. Do they look the same afterwards?'
      },
      options: [
        { de: 'Ja, die Temperatur war gleich.', zh: '一样，因为温度相同。', en: 'Yes, the temperature was the same.' },
        { de: 'Nein, sie haben verschiedene Farben.', zh: '不一样，颜色不同。', en: 'No, they have different colours.' },
        { de: 'Ja, Glasur ist immer weiß.', zh: '一样，釉总是白色的。', en: 'Yes, glaze is always white.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'farbe', luft: 'viel', te: '1150', reset: true },
      text: { de: 'Brenne eine blaugrüne **Seladonschale**.', zh: '烧出一只青绿色的**青瓷碗**。', en: 'Fire a blue-green **celadon bowl**.' },
      goal: s => s.seen.includes('c:wenig:1250'),
      done: {
        de: 'Fehlt Sauerstoff, holt ihn sich das Feuer aus dem **Eisenoxid** in der Glasur. Chemiker nennen das **Reduktion**. Das Eisen färbt dann blaugrün statt gelbbraun. Der Ofenmeister steuerte das mit der Menge Holz und mit Lehm, mit dem er Löcher verschloss. Ein Thermometer hatte er nicht: Er las die Hitze an der Farbe der Flammen und an kleinen Probestücken ab.',
        zh: '氧气不够时，火就从釉里的**氧化铁**中夺取氧，化学上叫**还原**。这时铁呈现青绿色，而不是黄褐色。窑工靠投柴的多少和用泥封孔来控制。他们没有温度计，看火焰的颜色，再钩出小块试片，就知道火候。',
        en: 'If oxygen is lacking, the fire takes it from the **iron oxide** in the glaze. Chemists call this **reduction**. The iron then colours blue-green instead of yellowish brown. The kiln master controlled this with the amount of wood and with clay to close holes. There was no thermometer: the heat was read from the colour of the flames and from small test pieces.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'feuer', n: 6 },
      text: {
        de: 'Ein großer Ofen fasste Tausende Gefäße. Sie standen in Kapseln aus grobem Ton, damit keine Asche auf die Glasur fiel.\n\nEin Brand dauerte einen oder mehrere Tage und Nächte. Ging etwas schief, war alles verloren.\n\nSeladon aus **Longquan** wurde vor 700 bis 800 Jahren nach Südostasien, in den Nahen Osten und bis Afrika verschifft. In Europa konnte man Hartporzellan erst ab etwa **1708** herstellen, in Sachsen.',
        zh: '一座大窑能装成千上万件器物。它们放在粗陶做的匣钵里，免得灰落到釉上。\n\n烧一窑要一天或几天几夜。只要出一点差错，就全毁了。\n\n七八百年前，**龙泉**青瓷用船运往东南亚、中东，直到非洲。而欧洲直到 **1708 年**左右，才在萨克森烧出硬质瓷。',
        en: 'A large kiln held thousands of vessels. They stood in boxes of coarse clay so that no ash fell on the glaze.\n\nA firing took one or several days and nights. If something went wrong, everything was lost.\n\nCeladon from **Longquan** was shipped to South-East Asia, the Middle East and as far as Africa 700 to 800 years ago. In Europe hard porcelain could be made only from about **1708**, in Saxony.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum zieht ein schräger Ofen ohne Schornstein?', zh: '斜着的窑没有烟囱，为什么也有抽力？', en: 'Why does a sloping kiln draw without a chimney?' },
          options: [
            { de: 'Heißes Gas ist leichter und steigt im Ofen nach oben.', zh: '热气较轻，在窑里往上升。', en: 'Hot gas is lighter and rises in the kiln.' },
            { de: 'Der Wind bläst immer bergauf.', zh: '风总是往山上吹。', en: 'The wind always blows uphill.' },
            { de: 'Das Holz rutscht nach unten.', zh: '木柴会往下滑。', en: 'The wood slides down.' }
          ],
          answer: 0,
          explain: { de: 'Der Höhenunterschied wirkt wie ein Schornstein.', zh: '高度差的作用就像烟囱。', en: 'The difference in height acts like a chimney.' }
        },
        {
          q: { de: 'Was wärmt einen Abschnitt, bevor dort nachgelegt wird?', zh: '还没有投柴的窑段，是被什么加热的？', en: 'What warms a section before wood is added there?' },
          options: [
            { de: 'die Sonne', zh: '太阳', en: 'the Sun' },
            { de: 'der Boden des Hangs', zh: '山坡的土', en: 'the ground of the hillside' },
            { de: 'die heißen Abgase von weiter unten', zh: '下面来的热烟气', en: 'the hot fumes from further down' }
          ],
          answer: 2,
          explain: {
            de: 'Sie ziehen auf dem Weg nach oben durch alle höheren Abschnitte.',
            zh: '它们往上走时，要穿过上面所有的窑段。',
            en: 'On their way up they pass through all higher sections.'
          }
        },
        {
          q: {
            de: 'Die Glasur einer Schale mit Eisen ist gelbbraun statt blaugrün geworden, sonst ist sie gut geschmolzen. Was war anders als geplant?',
            zh: '含铁的釉烧成了黄褐色，而不是青绿色，但熔得很好。哪里和计划不同？',
            en: 'The glaze with iron of a bowl has turned yellowish brown instead of blue-green, but it has melted well. What was different from the plan?'
          },
          options: [
            { de: 'Es war viel zu kalt.', zh: '温度太低。', en: 'It was far too cold.' },
            { de: 'Es kam zu viel Luft in den Ofen.', zh: '进窑的空气太多。', en: 'Too much air got into the kiln.' },
            { de: 'Der Ton war zu dick.', zh: '胎太厚。', en: 'The clay was too thick.' }
          ],
          answer: 1,
          explain: { de: 'Mit viel Sauerstoff färbt Eisen gelbbraun.', zh: '氧气充足时，铁呈黄褐色。', en: 'With plenty of oxygen iron colours yellowish brown.' }
        },
        {
          q: { de: 'Warum standen die Gefäße in Kapseln?', zh: '为什么要把器物放进匣钵里？', en: 'Why did the vessels stand in boxes?' },
          options: [
            { de: 'damit sie schneller abkühlen', zh: '让它们冷得更快', en: 'so that they cool faster' },
            { de: 'zum Schutz vor Asche', zh: '防止灰落上去', en: 'to protect them from ash' },
            { de: 'damit sie leichter werden', zh: '让它们变轻', en: 'so that they become lighter' }
          ],
          answer: 1,
          explain: { de: 'Holzasche auf der Glasur gibt Flecken.', zh: '木灰落在釉上会留下斑点。', en: 'Wood ash on the glaze leaves spots.' }
        }
      ]
    }
  ]
});
