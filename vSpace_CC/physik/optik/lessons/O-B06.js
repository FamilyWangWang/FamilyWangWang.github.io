/* O-B06 · Sammellinsen und Bilder / 凸透镜成像 / Converging lenses and images */
Lab.lesson({
  id: 'O-B06',
  requires: ['sims/lensbench.js', { src: 'sims/lensbench3d.js', module: true }],
  sim: () => Sims.lensbench3d({ mode: 'bench', f: 10, g: 30, s: 8 }),
  steps: [
    {
      type: 'explain',
      sim: { f: 10, g: 30, s: 8, rays: false, hideImg: true, records: [], locked: ['g', 's', 'f', 'rays', 'record'] },
      text: {
        de: 'Eine [[sammellinse]] ist in der Mitte dicker als am Rand. Auf der [[optische_bank|optischen Bank]] stehen hintereinander: eine brennende **Kerze**, die **Linse** und ein weißer [[schirm]]. Der Raum ist abgedunkelt.\n\nIm Moment siehst du auf dem Schirm nur einen verschwommenen Lichtfleck. Das ändern wir gleich.',
        zh: '[[sammellinse]]中间厚、边缘薄。在[[optische_bank]]上依次放着：一支点燃的**蜡烛**、**透镜**和一块白色的[[schirm]]。房间已经调暗。\n\n现在光屏上只有一块模糊的光斑。我们马上来改变它。',
        en: 'A [[sammellinse]] is thicker in the middle than at the edge. On the [[optische_bank]] there are, one behind the other: a burning **candle**, the **lens** and a white [[schirm]]. The room is darkened.\n\nRight now you only see a blurred patch of light on the screen. We are about to change that.'
      }
    },
    {
      type: 'explain',
      sim: { rays: true, hideImg: true, locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'Fällt paralleles Licht (z. B. Sonnenlicht) auf eine Sammellinse, so wird es hinter der Linse in einem Punkt gesammelt: im [[brennpunkt]] **F\'**. Auf der anderen Seite liegt ein zweiter Brennpunkt **F**.\n\nDer Abstand zwischen Linse und Brennpunkt heißt [[brennweite]] **f**. Unsere Linse hat **f = 10 cm**. Im 3D-Bild sind F und 2F (doppelte Brennweite) auf der Schiene markiert.\n\nDie Linie durch die Mitte der Linse ist die [[optische_achse]].',
        zh: '平行光（例如太阳光）照到凸透镜上，会在透镜后面会聚到一点：[[brennpunkt]] **F\'**。透镜另一侧还有一个焦点 **F**。\n\n透镜到焦点的距离叫做[[brennweite]] **f**。我们这块透镜 **f = 10 cm**。3D 画面里，导轨上标出了 F 和 2F（两倍焦距）。\n\n穿过透镜中心的那条线叫做[[optische_achse]]。',
        en: 'When parallel light (e.g. sunlight) falls on a converging lens, it is collected at one point behind the lens: the [[brennpunkt]] **F\'**. On the other side there is a second focal point **F**.\n\nThe distance between the lens and the focal point is the [[brennweite]] **f**. Our lens has **f = 10 cm**. In the 3D view, F and 2F (twice the focal length) are marked on the rail.\n\nThe line through the middle of the lens is the [[optische_achse]].'
      }
    },
    {
      type: 'predict',
      sim: { rays: false, hideImg: true, locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'Die Kerze steht 30 cm vor der Linse. Wenn du den Schirm an die richtige Stelle schiebst, erscheint ein scharfes Bild der Flamme. Wie sieht es aus?',
        zh: '蜡烛在透镜前 30 cm。把光屏移到合适的位置，就会出现清晰的火焰的像。它是什么样子的？',
        en: 'The candle is 30 cm in front of the lens. If you move the screen to the right place, a sharp image of the flame appears. What does it look like?'
      },
      options: [
        { de: 'Die Flamme steht auf dem Kopf.', zh: '火焰是倒立的。', en: 'The flame is upside down.' },
        { de: 'Die Flamme steht aufrecht, wie in echt.', zh: '火焰是正立的，和实际一样。', en: 'The flame is upright, as in reality.' },
        { de: 'Man sieht nur einen hellen Punkt.', zh: '只能看到一个亮点。', en: 'You only see a bright dot.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['g', 'f', 'record'] },
      text: {
        de: 'Verschiebe den **Schirm** (im 3D-Bild ziehen oder Schieberegler), bis das Bild der Flamme **scharf** ist. Achte auf das kleine Bild „Bild auf dem Schirm“.',
        zh: '移动**光屏**（在 3D 画面里拖动，或用滑块），直到火焰的像变**清晰**。注意看旁边的小图“光屏上的像”。',
        en: 'Move the **screen** (drag it in the 3D view or use the slider) until the image of the flame is **sharp**. Watch the small picture "Image on the screen".'
      },
      goal: s => s.g === 30 && s.res.sharp,
      done: {
        de: 'Bei **b = 15 cm** ist das Bild scharf. Es steht **auf dem Kopf**, ist seitenverkehrt und **kleiner** als die Flamme. Ein Bild, das man auf einem Schirm auffangen kann, heißt [[reelles_bild]].\n\nDen Abstand Kerze–Linse nennt man [[gegenstandsweite]] **g**, den Abstand Linse–Bild [[bildweite]] **b**.',
        zh: '**b = 15 cm** 时像最清晰。它是**倒立**的、左右颠倒的，而且比火焰**小**。能用光屏接收到的像叫做[[reelles_bild]]。\n\n蜡烛到透镜的距离叫做[[gegenstandsweite]] **g**，透镜到像的距离叫做[[bildweite]] **b**。',
        en: 'At **b = 15 cm** the image is sharp. It is **upside down**, reversed left to right and **smaller** than the flame. An image that can be caught on a screen is called a [[reelles_bild]].\n\nThe distance candle–lens is the [[gegenstandsweite]] **g**, the distance lens–image is the [[bildweite]] **b**.'
      }
    },
    {
      type: 'explain',
      sim: { rays: true, locked: ['g', 'f', 'record'] },
      text: {
        de: '**Warum entsteht ein Bild?**\n\nVon der Flammenspitze geht Licht in alle Richtungen. Der Teil, der durch die Linse geht (orange im 3D-Bild), wird so gebrochen, dass er sich **hinter der Linse wieder in einem Punkt trifft**. Dort entsteht das Bild der Flammenspitze.\n\nIn der Skizze siehst du drei besondere Strahlen:\n\n<ul><li>Der **Parallelstrahl** geht nach der Linse durch F\'.</li><li>Der **Mittelpunktstrahl** geht ungebrochen durch die Linsenmitte.</li><li>Der **Brennpunktstrahl** geht durch F und verläuft danach parallel.</li></ul>\n\nVerschiebe den Schirm ein wenig: Steht er nicht genau am Treffpunkt, wird aus dem Punkt ein Fleck – das Bild ist unscharf.',
        zh: '**为什么会成像？**\n\n火焰尖端向四面八方发光。其中穿过透镜的那部分光（3D 画面里的橙色光束）被折射后，**在透镜后面重新会聚到一点**。火焰尖端的像就在那里。\n\n光路图里画了三条特殊光线：\n\n<ul><li>**平行于主光轴的光线**经过透镜后通过 F\'。</li><li>**过光心的光线**穿过透镜中心，方向不变。</li><li>**过焦点的光线**通过 F，经过透镜后平行于主光轴。</li></ul>\n\n稍微移动一下光屏：如果它不正好在会聚点上，点就变成了一块光斑——像就模糊了。',
        en: '**Why does an image form?**\n\nThe tip of the flame sends light in all directions. The part that goes through the lens (orange in the 3D view) is bent so that it **meets again at one point behind the lens**. That is where the image of the flame tip forms.\n\nThe sketch shows three special rays:\n\n<ul><li>The **parallel ray** passes through F\' after the lens.</li><li>The **central ray** goes straight through the middle of the lens.</li><li>The **focal ray** passes through F and runs parallel afterwards.</li></ul>\n\nMove the screen a little: if it is not exactly at the meeting point, the point becomes a patch – the image is blurred.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'Jetzt rückt die Kerze näher an die Linse: **g = 20 cm**. Wohin musst du den Schirm schieben, damit das Bild wieder scharf wird?',
        zh: '现在把蜡烛移近透镜：**g = 20 cm**。要让像重新清晰，光屏应该往哪里移？',
        en: 'Now the candle moves closer to the lens: **g = 20 cm**. Where must you move the screen to make the image sharp again?'
      },
      options: [
        { de: 'Weiter weg von der Linse', zh: '离透镜更远', en: 'Further away from the lens' },
        { de: 'Näher an die Linse', zh: '离透镜更近', en: 'Closer to the lens' },
        { de: 'Er kann bleiben, wo er ist.', zh: '不用动', en: 'It can stay where it is.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { g: 20, rays: true, locked: ['g', 'f', 'record'] },
      text: {
        de: 'Die Kerze steht bei **g = 20 cm** (das ist genau 2F). Stelle das Bild wieder scharf und vergleiche seine Größe mit der Flamme.',
        zh: '蜡烛在 **g = 20 cm** 处（正好是 2F）。重新把像调清晰，并把像和火焰比一比大小。',
        en: 'The candle is at **g = 20 cm** (exactly 2F). Make the image sharp again and compare its size with the flame.'
      },
      goal: s => s.g === 20 && s.res.sharp,
      done: {
        de: 'Jetzt ist **b = 20 cm = g**, und das Bild ist **genau so groß** wie die Flamme (B = 2,5 cm). Bei g = 2f ist auch b = 2f.',
        zh: '现在 **b = 20 cm = g**，像和火焰**一样大**（B = 2.5 cm）。g = 2f 时，b 也等于 2f。',
        en: 'Now **b = 20 cm = g**, and the image is **exactly as large** as the flame (B = 2.5 cm). When g = 2f, b = 2f as well.'
      }
    },
    {
      type: 'task',
      sim: { g: 15, locked: ['g', 'f', 'record'] },
      text: {
        de: 'Noch näher: **g = 15 cm** – die Kerze steht zwischen F und 2F. Stelle das Bild scharf.',
        zh: '再近一些：**g = 15 cm**——蜡烛在 F 和 2F 之间。把像调清晰。',
        en: 'Even closer: **g = 15 cm** – the candle is between F and 2F. Make the image sharp.'
      },
      goal: s => s.g === 15 && s.res.sharp,
      done: {
        de: 'Der Schirm muss jetzt weit weg (**b = 30 cm**), und das Bild ist **größer** als die Flamme (B = 5 cm). So funktioniert ein **Projektor**: Ein kleines Bild nahe an der Linse wird groß an die Wand geworfen.',
        zh: '光屏要放得很远（**b = 30 cm**），像比火焰**大**（B = 5 cm）。**投影仪**就是这样工作的：靠近透镜的小图片被放大投到墙上。',
        en: 'The screen now has to be far away (**b = 30 cm**), and the image is **larger** than the flame (B = 5 cm). This is how a **projector** works: a small picture close to the lens is thrown large onto the wall.'
      }
    },
    {
      type: 'task',
      sim: { rays: true, records: [], locked: ['f'] },
      text: {
        de: 'Jetzt bist du dran: Stelle **mindestens 4 verschiedene** Gegenstandsweiten ein (Kerze verschieben), suche jeweils das scharfe Bild und trage es mit „Messwert eintragen“ in die Tabelle ein. Es soll mindestens ein **kleineres** und ein **größeres** Bild dabei sein.',
        zh: '现在轮到你了：设置**至少 4 个不同的**物距（移动蜡烛），每次都找到清晰的像，然后点“记录这组数据”把它写进表格。其中至少要有一次**缩小**的像和一次**放大**的像。',
        en: 'Your turn: set **at least 4 different** object distances (move the candle), find the sharp image each time and enter it in the table with "Record reading". Include at least one **smaller** and one **larger** image.'
      },
      goal: s => s.records.length >= 4 && s.records.some(r => r.size === 'smaller') && s.records.some(r => r.size === 'larger'),
      done: {
        de: 'Schau dir die Tabelle an: **Je näher die Kerze an der Linse steht, desto weiter weg ist das Bild – und desto größer.**',
        zh: '看看表格：**蜡烛离透镜越近，像就离透镜越远，也越大。**',
        en: 'Look at the table: **the closer the candle is to the lens, the further away the image – and the larger it is.**'
      }
    },
    {
      type: 'predict',
      sim: { g: 8, rays: false, locked: ['g', 's', 'f', 'record'] },
      text: {
        de: 'Und wenn die Kerze **näher als die Brennweite** an der Linse steht, z. B. bei g = 8 cm?',
        zh: '如果蜡烛离透镜比**焦距还近**，例如 g = 8 cm，会怎样？',
        en: 'And if the candle is **closer than the focal length**, e.g. at g = 8 cm?'
      },
      options: [
        { de: 'Dann gibt es nirgends ein scharfes Bild auf dem Schirm.', zh: '光屏放在哪里都得不到清晰的像。', en: 'Then there is no sharp image on the screen anywhere.' },
        { de: 'Dann gibt es ein riesiges Bild ganz weit weg.', zh: '会在很远的地方出现一个巨大的像。', en: 'Then there is a huge image very far away.' },
        { de: 'Dann ist das Bild ganz klein und nah an der Linse.', zh: '像会很小，就在透镜旁边。', en: 'Then the image is tiny and close to the lens.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { g: 8, s: 10, rays: true, locked: ['g', 'f', 'record'] },
      text: {
        de: 'Probiere es aus: Schiebe den Schirm **einmal ganz nach hinten** (über 50 cm) und suche dabei ein scharfes Bild.',
        zh: '试一试：把光屏**一直往后推**（超过 50 cm），一边推一边找清晰的像。',
        en: 'Try it: move the screen **all the way back** (beyond 50 cm) while looking for a sharp image.'
      },
      goal: s => s.g === 8 && s.s >= 50,
      done: {
        de: 'Kein Bild! In der Skizze siehst du, warum: Hinter der Linse **laufen die Strahlen auseinander** und treffen sich nie.\n\nSchaust du aber von der anderen Seite **durch die Linse**, siehst du die Kerze **vergrößert und aufrecht**. So funktioniert eine **Lupe**. Dieses Bild kann man nicht auf einem Schirm auffangen.',
        zh: '没有像！看光路图就明白了：光线经过透镜后**彼此分开**，永远不会相交。\n\n但如果从另一侧**透过透镜**看，你会看到一个**放大、正立**的蜡烛。**放大镜**就是这样工作的。这个像无法用光屏接收。',
        en: 'No image! The sketch shows why: behind the lens the rays **spread apart** and never meet.\n\nBut if you look **through the lens** from the other side, you see the candle **enlarged and upright**. This is how a **magnifying glass** works. This image cannot be caught on a screen.'
      }
    },
    {
      type: 'explain',
      sim: { g: 30, s: 15, locked: [] },
      text: {
        de: '**Zusammenfassung: Bilder an der Sammellinse**\n\n<table class="meter-table"><tr><th>Gegenstand</th><th>Bild</th><th>Beispiel</th></tr><tr><td>g > 2f</td><td>umgekehrt, **kleiner**, f < b < 2f</td><td>Fotoapparat, Auge</td></tr><tr><td>g = 2f</td><td>umgekehrt, **gleich groß**, b = 2f</td><td>Kopiergerät (ältere Bauart)</td></tr><tr><td>f < g < 2f</td><td>umgekehrt, **größer**, b > 2f</td><td>Projektor</td></tr><tr><td>g < f</td><td>kein Bild auf dem Schirm</td><td>Lupe</td></tr></table>\n\nDu kannst jetzt frei experimentieren – probiere auch die Linse mit f = 15 cm aus.',
        zh: '**小结：凸透镜成像**\n\n<table class="meter-table"><tr><th>物体位置</th><th>像</th><th>例子</th></tr><tr><td>g > 2f</td><td>倒立、**缩小**，f < b < 2f</td><td>照相机、眼睛</td></tr><tr><td>g = 2f</td><td>倒立、**等大**，b = 2f</td><td>（老式）复印机</td></tr><tr><td>f < g < 2f</td><td>倒立、**放大**，b > 2f</td><td>投影仪</td></tr><tr><td>g < f</td><td>光屏上得不到像</td><td>放大镜</td></tr></table>\n\n现在可以自由实验了——也试试 f = 15 cm 的透镜。',
        en: '**Summary: images formed by a converging lens**\n\n<table class="meter-table"><tr><th>Object</th><th>Image</th><th>Example</th></tr><tr><td>g > 2f</td><td>inverted, **smaller**, f < b < 2f</td><td>camera, eye</td></tr><tr><td>g = 2f</td><td>inverted, **same size**, b = 2f</td><td>(older) photocopier</td></tr><tr><td>f < g < 2f</td><td>inverted, **larger**, b > 2f</td><td>projector</td></tr><tr><td>g < f</td><td>no image on the screen</td><td>magnifying glass</td></tr></table>\n\nYou can now experiment freely – also try the lens with f = 15 cm.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Sammellinse hat f = 10 cm. Eine Kerze steht 40 cm vor der Linse. Wie ist das Bild?', zh: '凸透镜 f = 10 cm，蜡烛在透镜前 40 cm。像是怎样的？', en: 'A converging lens has f = 10 cm. A candle is 40 cm in front of it. What is the image like?' },
          options: [
            { de: 'umgekehrt und kleiner', zh: '倒立、缩小', en: 'inverted and smaller' },
            { de: 'umgekehrt und größer', zh: '倒立、放大', en: 'inverted and larger' },
            { de: 'aufrecht und größer', zh: '正立、放大', en: 'upright and larger' }
          ],
          answer: 0,
          explain: { de: '40 cm ist mehr als 2f = 20 cm.', zh: '40 cm 大于 2f = 20 cm。', en: '40 cm is more than 2f = 20 cm.' }
        },
        {
          q: { de: 'Ein Projektor soll ein großes Bild an die Wand werfen. Wo steht das Dia (der Gegenstand)?', zh: '投影仪要在墙上投出很大的像。幻灯片（物体）应该放在哪里？', en: 'A projector should throw a large image onto the wall. Where is the slide (the object)?' },
          options: [
            { de: 'zwischen f und 2f', zh: '在 f 和 2f 之间', en: 'between f and 2f' },
            { de: 'weiter als 2f entfernt', zh: '在 2f 以外', en: 'further than 2f' },
            { de: 'näher als f', zh: '在 f 以内', en: 'closer than f' }
          ],
          answer: 0,
          explain: { de: 'Liegt der Gegenstand zwischen f und 2f, entsteht hinter 2f ein umgekehrtes, vergrößertes reelles Bild – genau das braucht ein Projektor. Darum steckt man das Dia auch verkehrt herum hinein. Weiter als 2f gäbe ein verkleinertes Bild, näher als f gar keines auf der Wand.', zh: '物体位于 f 和 2f 之间时，在 2f 以外形成倒立、放大的实像——这正是投影仪需要的。所以幻灯片要倒着插。物距大于 2f 时得到缩小的像，小于 f 时墙上根本没有像。', en: 'If the object is between f and 2f, an inverted, enlarged real image forms beyond 2f – exactly what a projector needs. That is why the slide is put in upside down. Beyond 2f would give a reduced image, closer than f no image on the wall at all.' }
        },
        {
          q: { de: 'Das Bild auf dem Schirm ist unscharf. Was hilft?', zh: '光屏上的像是模糊的。怎么办？', en: 'The image on the screen is blurred. What helps?' },
          options: [
            { de: 'Den Schirm verschieben, bis er dort steht, wo sich die Strahlen treffen', zh: '移动光屏，让它正好在光线会聚的地方', en: 'Move the screen to where the rays meet' },
            { de: 'Eine hellere Kerze nehmen', zh: '换一支更亮的蜡烛', en: 'Use a brighter candle' },
            { de: 'Den Raum heller machen', zh: '把房间弄亮一些', en: 'Make the room brighter' }
          ],
          answer: 0,
          explain: { de: 'Scharf ist das Bild nur dort, wo sich die Strahlen von jedem Gegenstandspunkt wieder in einem Punkt treffen. Steht der Schirm davor oder dahinter, wird jeder Punkt zu einem Fleck. Helligkeit ändert daran nichts.', zh: '只有在物体每一点发出的光线重新会聚于一点的地方，像才清晰。屏放在这个位置之前或之后，每个点都会变成一个光斑。亮度对此没有影响。', en: 'The image is sharp only where the rays from each point of the object meet again in one point. If the screen is in front of or behind that place, each point becomes a blur. Brightness does not change that.' }
        },
        {
          q: { de: 'Beim Betrachten durch die Lupe liegt der Gegenstand näher als f an der Linse. Warum entsteht dann kein Bild auf einem Schirm?', zh: '用放大镜看东西时，物体到透镜的距离小于 f。为什么这时光屏上接收不到像？', en: 'When you look through a magnifier, the object is closer to the lens than f. Why does no image form on a screen then?' },
          options: [
            { de: 'Weil der Gegenstand näher als f ist und die Strahlen hinter der Linse auseinanderlaufen', zh: '因为物体在焦距以内，光线经过透镜后彼此分开', en: 'Because the object is closer than f and the rays spread apart behind the lens' },
            { de: 'Weil die Lupe zu klein ist', zh: '因为放大镜太小了', en: 'Because the magnifier is too small' },
            { de: 'Weil eine Lupe eine Zerstreuungslinse ist', zh: '因为放大镜是凹透镜', en: 'Because a magnifier is a diverging lens' }
          ],
          answer: 0,
          explain: { de: 'Liegt der Gegenstand näher als f, laufen die Strahlen hinter der Linse auseinander und treffen sich nie. Sie scheinen nur von einem vergrößerten Bild vor der Linse zu kommen – einem virtuellen Bild, das man durch die Lupe sieht, aber nicht auffangen kann. Eine Lupe ist eine Sammellinse.', zh: '物体比 f 更靠近透镜时，光线在透镜后面散开，永远不会相交。它们只是看起来像从透镜前面一个放大的像发出的——这是虚像，透过放大镜能看到，但用屏接收不到。放大镜是凸透镜。', en: 'If the object is closer than f, the rays spread apart behind the lens and never meet. They only seem to come from an enlarged image in front of the lens – a virtual image, which you see through the magnifier but cannot catch on a screen. A magnifier is a converging lens.' }
        }
      ]
    }
  ]
});
