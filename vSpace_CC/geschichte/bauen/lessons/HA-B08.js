/* HA-B08 · Das Fachwerkhaus: Halt durch Dreiecke / 木构架房屋：靠三角形站稳 / The timber-frame house: held up by triangles */
Lab.lesson({
  id: 'HA-B08',
  requires: [{ src: 'sims/fachwerk3d.js', module: true }],
  sim: () => Sims.fachwerk3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stock', a: true, b: true, c: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Viele Altstädte in Deutschland bestehen aus **Fachwerkhäusern**. Ein Gerüst aus Holzbalken trägt das Haus. Die Felder dazwischen sind mit Zweigen und Lehm gefüllt und tragen fast nichts.\n\nEines der ältesten steht in Esslingen. Sein Holz wurde 1261/62 gefällt. Warum fällt so ein Gerüst nicht um?',
        zh: '德国许多老城都由**木构架房屋**组成。木梁搭成骨架承重，中间的格子用树枝和泥填满，几乎不受力。\n\n现存最古老的之一在埃斯林根，木料是 1261/62 年砍伐的。这样的骨架为什么不会倒？',
        en: 'Many old towns in Germany consist of **timber-frame houses**. A skeleton of wooden beams carries the house. The panels in between are filled with twigs and clay and carry almost nothing.\n\nOne of the oldest stands in Esslingen. Its wood was felled in 1261/62. Why does such a skeleton not fall over?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wind', form: 'ohne', hide: true, locked: ['form'] },
      text: {
        de: 'Vier Balken bilden ein Rechteck. In jeder Ecke steckt nur **ein** Holznagel, die Ecken können sich drehen. Der Wind drückt von links. Welcher zusätzliche Balken hält den Rahmen gerade?',
        zh: '四根木梁组成一个长方形。每个角只有**一颗**木钉，所以角可以转动。风从左边吹来。再加哪根木梁，框架才不会歪？',
        en: 'Four beams form a rectangle. In every corner there is only **one** wooden peg, so the corners can turn. The wind pushes from the left. Which extra beam keeps the frame straight?'
      },
      options: [
        { de: 'einer waagerecht in der Mitte', zh: '中间加一根横的', en: 'a horizontal one in the middle' },
        { de: 'einer schräg von Ecke zu Ecke', zh: '从一角到另一角斜着加一根', en: 'a diagonal one from corner to corner' },
        { de: 'Keiner, der Rahmen steht von allein.', zh: '都不用，框架自己就站得住。', en: 'None, the frame stands by itself.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wind', form: 'ohne', reset: true },
      text: { de: 'Probiere **beide** zusätzlichen Balken aus.', zh: '**两种**加法都试一试。', en: 'Try **both** extra beams.' },
      goal: s => s.seen.includes('w:riegel') && s.seen.includes('w:strebe'),
      done: {
        de: 'Der Querbalken neigt sich einfach mit. Der schräge Balken teilt das Rechteck in zwei **Dreiecke**. Ein Rechteck lässt sich verschieben, ohne dass ein Balken länger wird. Beim Dreieck geht das nicht: Drei Längen legen seine Form fest.',
        zh: '横梁只会跟着一起歪。斜梁把长方形分成两个**三角形**。长方形可以被推歪，而每根梁的长度都不变；三角形不行：三条边长一定，形状就定了。',
        en: 'The horizontal beam simply leans too. The diagonal divides the rectangle into two **triangles**. A rectangle can be pushed askew without any beam getting longer. With a triangle this is impossible: three lengths fix its shape.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stock', a: true, b: false, c: false, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Ein Haus hat **drei** Stockwerke. Schräge Streben gibt es nur im Erdgeschoss. Der Wind weht. Was geschieht?',
        zh: '一座房子有**三**层，只有底层加了斜撑。起风了，会怎样？',
        en: 'A house has **three** storeys. There are diagonal braces only on the ground floor. The wind blows. What happens?'
      },
      options: [
        { de: 'Das ganze Haus steht gerade.', zh: '整座房子都是直的。', en: 'The whole house stands straight.' },
        { de: 'Das Erdgeschoss kippt, oben bleibt es gerade.', zh: '底层歪了，上面是直的。', en: 'The ground floor tips, the top stays straight.' },
        { de: 'Die beiden oberen Stockwerke geben nach.', zh: '上面两层会歪。', en: 'The two upper storeys give way.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stock', a: false, b: false, c: false, reset: true },
      text: { de: 'Setze Streben, bis **alle** Stockwerke gerade stehen.', zh: '加斜撑，直到**每一层**都站直。', en: 'Add braces until **all** storeys stand straight.' },
      goal: s => s.seen.includes('s:111'),
      done: {
        de: 'Jedes Stockwerk braucht seine eigenen Dreiecke. Zimmerleute machten daraus Schmuck: Die Figur aus Pfosten und Streben, die wie ein Mensch mit gespreizten Beinen aussieht, heißt heute **Wilder Mann**.',
        zh: '每一层都要有自己的三角形。木匠把它们做成了装饰：立柱和斜撑组成的图案，像一个叉开腿站着的人，今天叫“**野人**”。',
        en: 'Every storey needs triangles of its own. Carpenters turned them into decoration: the figure of post and braces that looks like a person with legs apart is called **Wild Man** today.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'masse', f: 100, hide: true, locked: ['f'] },
      text: {
        de: 'Eine Steinwand ist im Modell **60 cm** dick, eine Fachwerkwand nur **16 cm**, und Holz und Lehm sind leichter als Stein. Wie viel leichter ist die Fachwerkwand bei gleicher Fläche?',
        zh: '模型里，石墙厚 **60 cm**，木构墙只有 **16 cm**，而且木头和泥比石头轻。面积相同，木构墙轻多少？',
        en: 'In the model a stone wall is **60 cm** thick, a timber-frame wall only **16 cm**, and wood and clay are lighter than stone. How much lighter is the timber-frame wall for the same area?'
      },
      options: [
        { de: 'etwa 2-mal', zh: '约为 1/2', en: 'about 2 times' },
        { de: 'etwa 7-mal', zh: '约为 1/7', en: 'about 7 times' },
        { de: 'etwa 50-mal', zh: '约为 1/50', en: 'about 50 times' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'masse', f: 50, reset: true },
      text: { de: 'Baue ein Haus mit **200 m²** Wandfläche.', zh: '盖一座墙面 **200 m²** 的房子。', en: 'Build a house with **200 m²** of wall.' },
      goal: s => s.seen.includes('m:200'),
      done: {
        de: '288 t gegen 39 t. Ein leichtes Haus braucht weniger Fundament und weniger Fuhren. Das Gerüst wurde auf dem Zimmerplatz zugeschnitten und dann in wenigen Tagen aufgestellt. Man konnte es sogar wieder abbauen und woanders aufstellen.',
        zh: '288 t 对 39 t。房子轻，地基就可以小，运料也少。骨架先在木工场上加工好，几天就能立起来，甚至可以拆掉，搬到别处重新搭。',
        en: '288 t against 39 t. A light house needs less foundation and fewer cartloads. The skeleton was cut to size in the carpenter’s yard and then put up in a few days. It could even be taken down and set up elsewhere.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stock', a: true, b: true, c: true },
      text: {
        de: 'Der große Feind war das **Feuer**. Haus stand an Haus, und oft brannten ganze Viertel. Viele Städte verlangten deshalb Steinwände zwischen den Nachbarn und verboten Strohdächer.\n\nDer zweite Feind ist Feuchtigkeit. Trocken gehalten, hält Eichenholz viele Jahrhunderte. Das genaue Alter verraten die **Jahresringe**.\n\nAuch in **China** trägt seit alters ein Gerüst aus Holz das Haus. Dort sorgen vor allem ineinandergesteckte Hölzer für Halt.',
        zh: '最大的敌人是**火**。房子一座挨一座，常常整片街区烧光。所以许多城市规定，邻居之间要砌石墙，还禁止用茅草屋顶。\n\n第二个敌人是潮湿。保持干燥，橡木能用好几百年。准确的年代，由**年轮**告诉我们。\n\n在**中国**，自古也是木骨架承重，主要靠相互咬合的榫卯来固定。',
        en: 'The great enemy was **fire**. House stood next to house, and often whole quarters burned. Many towns therefore demanded stone walls between neighbours and forbade thatched roofs.\n\nThe second enemy is damp. Kept dry, oak lasts for many centuries. The exact age is told by the **tree rings**.\n\nIn **China** too a skeleton of wood has carried the house since ancient times. There it is above all interlocking timbers that give support.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Figur aus Balken mit drehbaren Ecken behält ihre Form, wenn man dagegen drückt?',
            zh: '角可以转动时，哪种木梁图形受推后形状不变？',
            en: 'Which figure of beams with turning corners keeps its shape when pushed?'
          },
          options: [
            { de: 'das Dreieck', zh: '三角形', en: 'the triangle' },
            { de: 'das Quadrat', zh: '正方形', en: 'the square' },
            { de: 'das Fünfeck', zh: '五边形', en: 'the pentagon' }
          ],
          answer: 0,
          explain: { de: 'Drei Seitenlängen legen ein Dreieck fest.', zh: '三条边长确定一个三角形。', en: 'Three side lengths fix a triangle.' }
        },
        {
          q: { de: 'Was trägt in einem Fachwerkhaus das Dach?', zh: '木构架房屋里，屋顶由什么支撑？', en: 'What carries the roof in a timber-frame house?' },
          options: [
            { de: 'der Lehm in den Feldern', zh: '格子里的泥', en: 'the clay in the panels' },
            { de: 'die Fensterrahmen', zh: '窗框', en: 'the window frames' },
            { de: 'das Gerüst aus Balken', zh: '木梁骨架', en: 'the skeleton of beams' }
          ],
          answer: 2,
          explain: { de: 'Den Lehm könnte man herausnehmen, das Haus bliebe stehen.', zh: '把泥去掉，房子照样站着。', en: 'The clay could be taken out, the house would stay up.' }
        },
        {
          q: {
            de: 'Ein Regal ohne Rückwand wackelt nach links und rechts. Was hilft am besten?',
            zh: '一个没有背板的架子左右摇晃。最好的办法是什么？',
            en: 'A shelf without a back panel wobbles to the left and right. What helps best?'
          },
          options: [
            { de: 'ein weiteres waagerechtes Brett', zh: '再加一块横板', en: 'another horizontal board' },
            { de: 'eine schräge Leiste hinten', zh: '背后斜钉一根木条', en: 'a diagonal strip at the back' },
            { de: 'schwerere Bücher', zh: '放更重的书', en: 'heavier books' }
          ],
          answer: 1,
          explain: { de: 'Sie macht aus Rechtecken Dreiecke.', zh: '它把长方形变成了三角形。', en: 'It turns rectangles into triangles.' }
        }
      ]
    }
  ]
});
