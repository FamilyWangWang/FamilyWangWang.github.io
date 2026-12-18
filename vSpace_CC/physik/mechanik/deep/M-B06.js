/* M-B06 · Wissen: Rollen und Flaschenzug / 滑轮与滑轮组 / Pulleys */
Lab.deep({
  id: 'M-B06',
  lead: {
    de: 'Rollen und Seile sind [[kraftwandler]]: Eine [[feste_rolle]] ändert nur die Richtung der Kraft, eine [[lose_rolle]] halbiert sie. Im [[flaschenzug]] teilen sich **n** [[tragende_seile]] die Last, es gilt **F = G / n** – dafür musst du **n-mal** so weit ziehen.',
    zh: '滑轮和绳子是[[kraftwandler]]：[[feste_rolle]]只改变力的方向，[[lose_rolle]]把力减半。在[[flaschenzug]]里，**n** 段[[tragende_seile]]分担物重，**F = G / n**——但你要多拉 **n 倍**的距离。',
    en: 'Pulleys and ropes are force converters ([[kraftwandler]]): a [[feste_rolle]] only changes the direction of the force, a [[lose_rolle]] halves it. In a [[flaschenzug]] **n** [[tragende_seile]] share the load, so **F = G / n** – but you must pull **n times** as far.'
  },
  seen: {
    de: `Am Anfang hingen 2 Massestücke zu je 50 g an einer festen Rolle, zusammen G = 0,98 N. Du hast 20 cm am Seil gezogen: Der Kraftmesser zeigte weiter 0,98 N, die Last stieg 20 cm.

Dann kam die lose Rolle, das Seil hast du nach oben gezogen. Die Last hängt an zwei Seilstücken, der Kraftmesser zeigte nur 0,49 N – aber bei 20 cm Zugweg stieg die Last nur um 10 cm.

Zuletzt der Flaschenzug mit 4 tragenden Seilstücken und 4 Massestücken (G = 1,96 N). Deine Messtabelle sah ungefähr so aus (jeweils 20 cm gezogen; beim Flaschenzug ist G = 1,96 N, sonst 0,98 N):

<table><tr><th></th><th>feste Rolle</th><th>lose Rolle</th><th>Flaschenzug</th></tr><tr><td>n</td><td>1</td><td>2</td><td>4</td></tr><tr><td>F</td><td>0,98 N</td><td>0,49 N</td><td>0,49 N</td></tr><tr><td>h</td><td>20 cm</td><td>10 cm</td><td>5 cm</td></tr><tr><td>F · s</td><td>19,6 N·cm</td><td>9,8 N·cm</td><td>9,8 N·cm</td></tr><tr><td>G · h</td><td>19,6 N·cm</td><td>9,8 N·cm</td><td>9,8 N·cm</td></tr></table>

In jeder Spalte sind die beiden letzten Zeilen gleich.`,
    zh: `一开始，2 个各 50 g 的钩码挂在定滑轮上，合计 G = 0.98 N。你把绳子拉了 20 cm：测力计仍显示 0.98 N，物体升高 20 cm。

然后换成动滑轮，绳子向上拉。物体由两段绳子吊着，测力计只显示 0.49 N——但拉了 20 cm，物体只升高 10 cm。

最后是有 4 段承重绳子的滑轮组，挂 4 个钩码（G = 1.96 N）。你的测量表大概是这样的（每次拉 20 cm；滑轮组的 G = 1.96 N，其余 G = 0.98 N）：

<table><tr><th></th><th>定滑轮</th><th>动滑轮</th><th>滑轮组</th></tr><tr><td>n</td><td>1</td><td>2</td><td>4</td></tr><tr><td>F</td><td>0.98 N</td><td>0.49 N</td><td>0.49 N</td></tr><tr><td>h</td><td>20 cm</td><td>10 cm</td><td>5 cm</td></tr><tr><td>F · s</td><td>19.6 N·cm</td><td>9.8 N·cm</td><td>9.8 N·cm</td></tr><tr><td>G · h</td><td>19.6 N·cm</td><td>9.8 N·cm</td><td>9.8 N·cm</td></tr></table>

每一列里，最后两行都相等。`,
    en: `At the start, 2 weights of 50 g each hung on a fixed pulley, together G = 0.98 N. You pulled the rope 20 cm: the spring balance still showed 0.98 N, and the load rose 20 cm.

Then came the movable pulley, with the rope pulled upwards. The load hangs on two rope sections, the spring balance showed only 0.49 N – but for 20 cm of pull the load rose only 10 cm.

Finally the block and tackle with 4 supporting rope sections and 4 weights (G = 1.96 N). Your table looked roughly like this (20 cm pulled each time; G = 1.96 N for the block and tackle, otherwise 0.98 N):

<table><tr><th></th><th>fixed pulley</th><th>movable pulley</th><th>block and tackle</th></tr><tr><td>n</td><td>1</td><td>2</td><td>4</td></tr><tr><td>F</td><td>0.98 N</td><td>0.49 N</td><td>0.49 N</td></tr><tr><td>h</td><td>20 cm</td><td>10 cm</td><td>5 cm</td></tr><tr><td>F · s</td><td>19.6 N·cm</td><td>9.8 N·cm</td><td>9.8 N·cm</td></tr><tr><td>G · h</td><td>19.6 N·cm</td><td>9.8 N·cm</td><td>9.8 N·cm</td></tr></table>

In every column the last two rows are equal.`
  },
  why: {
    de: `Ein Seil zieht überall mit derselben Kraft, solange es ideal ist (ohne Gewicht und Reibung). Das ist der Schlüssel. Läuft es über eine **feste Rolle**, wirkt am Ende dieselbe Kraft wie an der Last – nur die Richtung dreht sich um.

Hängt die Last an **zwei** Seilstücken, zieht jedes Stück mit derselben Kraft F nach oben. Zusammen tragen sie G, also 2 · F = G und F = G / 2. Bei 4 tragenden Seilstücken trägt jedes ein Viertel.

Und warum der längere Weg? Steigt die Last um h, muss **jedes** tragende Seilstück um h kürzer werden. Das Seil, das dort verschwindet, musst du herausziehen: s = n · h. Darum musst du bei 4 Seilstücken 20 cm ziehen, damit die Last 5 cm steigt.

Das ist die [[goldene_regel]] der Mechanik: Was du an Kraft sparst, zahlst du an Weg. F · s ist gleich G · h – die Rolle schenkt dir nichts, sie tauscht nur Kraft gegen Weg. Stell dir eine Treppe vor: Eine steile Treppe ist kurz, aber anstrengend, eine flache ist lang, aber leicht.`,
    zh: `只要绳子是理想的（没有重量、没有摩擦），它各处的拉力都相同。这是关键。绳子绕过**定滑轮**时，末端的力和物体处的力一样大——只是方向转了过来。

如果物体由**两段**绳子吊着，每段都以同样的力 F 向上拉。它们合起来托住 G，所以 2 · F = G，F = G / 2。有 4 段承重绳子时，每段只承担四分之一。

那为什么要拉更长的距离？物体升高 h，**每一段**承重绳子都要缩短 h。那里消失的绳子，要由你拉出来：s = n · h。所以 4 段绳子时，你要拉 20 cm，物体才升高 5 cm。

这就是力学的[[goldene_regel]]：省的力，要用距离来偿还。F · s 等于 G · h——滑轮不会白送你什么，它只是用力换距离。想想楼梯：陡楼梯短但费劲，缓楼梯长但轻松。`,
    en: `An ideal rope (no weight, no friction) pulls with the same force everywhere. That is the key. If it runs over a **fixed pulley**, the same force acts at the end as at the load – only the direction is turned around.

If the load hangs on **two** rope sections, each one pulls up with the same force F. Together they carry G, so 2 · F = G and F = G / 2. With 4 supporting sections each carries a quarter.

And why the longer distance? If the load rises by h, **every** supporting section must become h shorter. The rope that disappears there has to be pulled out by you: s = n · h. That is why with 4 sections you pull 20 cm for the load to rise 5 cm.

This is the [[goldene_regel]] of mechanics: what you save in force you pay in distance. F · s equals G · h – the pulley gives you nothing for free, it only trades force for distance. Think of stairs: a steep staircase is short but strenuous, a gentle one is long but easy.`
  },
  formula: {
    intro: {
      de: 'Für einen Flaschenzug mit **n** tragenden Seilstücken (ohne Reibung, Seil und Rollen ohne Gewicht, Last gleichmäßig gehoben):',
      zh: '对于有 **n** 段承重绳子的滑轮组（不计摩擦，绳子和滑轮没有重量，物体匀速上升）：',
      en: 'For a block and tackle with **n** supporting rope sections (no friction, rope and pulleys weightless, load lifted steadily):'
    },
    eq: 'F = G / n    s = n · h',
    read: {
      de: 'Zugkraft gleich Gewichtskraft durch Anzahl der tragenden Seilstücke; Zugweg gleich n mal Hubhöhe.',
      zh: '拉力等于物重除以承重绳子的段数；拉动距离等于 n 乘以升高的高度。',
      en: 'pulling force equals weight divided by the number of supporting sections; pulling distance equals n times the lift.'
    },
    symbols: [
      ['F', { de: 'Zugkraft am Seilende in Newton (N)', zh: '绳端的拉力，单位牛顿（N）', en: 'pulling force at the rope end in newtons (N)' }],
      ['G', { de: 'Gewichtskraft der Last in Newton (N)', zh: '物体的重力，单位牛顿（N）', en: 'weight of the load in newtons (N)' }],
      ['n', { de: 'Anzahl der tragenden Seilstücke (nur die, an denen die lose Rolle hängt)', zh: '承重绳子的段数（只数吊着动滑轮的那几段）', en: 'number of supporting rope sections (only those the movable pulley hangs on)' }],
      ['s', { de: 'Zugweg am Seilende in Zentimeter (cm)', zh: '绳端被拉动的距离，单位厘米（cm）', en: 'pulling distance at the rope end in centimetres (cm)' }],
      ['h', { de: 'Hubhöhe der Last in Zentimeter (cm)', zh: '物体升高的高度，单位厘米（cm）', en: 'lift of the load in centimetres (cm)' }]
    ],
    example: {
      de: `Flaschenzug mit n = 4, 4 Massestücke zu je 50 g, G = 1,96 N, Zugweg s = 20 cm:

F = 1,96 N : 4 = **0,49 N**

h = 20 cm : 4 = **5 cm**

Probe mit der Goldenen Regel: F · s = 0,49 N · 20 cm = **9,8 N·cm**, G · h = 1,96 N · 5 cm = **9,8 N·cm**. Beide Seiten sind gleich.`,
      zh: `n = 4 的滑轮组，4 个各 50 g 的钩码，G = 1.96 N，拉动距离 s = 20 cm：

F = 1.96 N ÷ 4 = **0.49 N**

h = 20 cm ÷ 4 = **5 cm**

用黄金法则检验：F · s = 0.49 N · 20 cm = **9.8 N·cm**，G · h = 1.96 N · 5 cm = **9.8 N·cm**。两边相等。`,
      en: `Block and tackle with n = 4, 4 weights of 50 g each, G = 1.96 N, pulling distance s = 20 cm:

F = 1.96 N ÷ 4 = **0.49 N**

h = 20 cm ÷ 4 = **5 cm**

Check with the golden rule: F · s = 0.49 N · 20 cm = **9.8 N·cm**, G · h = 1.96 N · 5 cm = **9.8 N·cm**. Both sides are equal.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine feste Rolle macht die Last leichter.“', zh: '“定滑轮能让物体变轻。”', en: '"A fixed pulley makes the load lighter."' },
      fix: {
        de: 'Im Versuch zeigte der Kraftmesser bei der festen Rolle 0,98 N – genau G. Die Last bleibt gleich schwer, die Rolle lenkt die Kraft nur um.',
        zh: '实验中定滑轮时测力计显示 0.98 N——正好是 G。物体的重量没有变，滑轮只是改变了力的方向。',
        en: 'In the experiment the spring balance showed 0.98 N with the fixed pulley – exactly G. The load stays just as heavy, the pulley only turns the force around.'
      }
    },
    {
      claim: { de: '„Ich zähle alle Seilstücke, auch das, an dem ich ziehe.“', zh: '“所有的绳子段我都数，包括我手里拉的那段。”', en: '"I count all rope sections, including the one I pull."' },
      fix: {
        de: 'Gezählt werden nur die Seilstücke, an denen die lose Rolle mit der Last hängt (im Bild orange). Beim Flaschenzug mit n = 4 geht noch ein Stück zum Kraftmesser – es zieht nach unten und trägt nichts.',
        zh: '只数吊着动滑轮和物体的那几段绳子（图中橙色）。n = 4 的滑轮组里，还有一段通向测力计——它向下拉，并不承担物重。',
        en: 'Only the sections on which the movable pulley with the load hangs are counted (orange in the picture). In the block and tackle with n = 4 one more section goes to the spring balance – it pulls down and carries nothing.'
      }
    },
    {
      claim: { de: '„Mit einem Flaschenzug spare ich Arbeit.“', zh: '“用滑轮组可以省功。”', en: '"With a block and tackle I save work."' },
      fix: {
        de: 'Du sparst nur Kraft, nicht Arbeit. F · s bleibt gleich G · h: Bei n = 4 ist die Kraft ein Viertel, der Weg aber das Vierfache.',
        zh: '省的只是力，不是功。F · s 始终等于 G · h：n = 4 时力是四分之一，距离却是四倍。',
        en: 'You only save force, not work. F · s stays equal to G · h: with n = 4 the force is a quarter, but the distance is four times as long.'
      }
    },
    {
      claim: { de: '„Mehr Rollen heißt immer mehr Kraftersparnis.“', zh: '“滑轮越多，就一定越省力。”', en: '"More pulleys always means more force saved."' },
      fix: {
        de: 'Entscheidend ist die Zahl der tragenden Seilstücke, nicht die der Rollen. Eine feste Rolle mehr ändert nur die Zugrichtung. Im Aufbau „lose + feste Rolle“ (n = 2) halbiert sich die Kraft genauso wie bei der losen Rolle allein.',
        zh: '关键是承重绳子的段数，而不是滑轮的个数。多一个定滑轮只改变拉的方向。在“动滑轮 + 定滑轮”装置（n = 2）里，力和单个动滑轮一样减半。',
        en: 'What counts is the number of supporting sections, not the number of pulleys. One more fixed pulley only changes the pulling direction. In the "movable + fixed" set-up (n = 2) the force is halved just as with the movable pulley alone.'
      }
    }
  ],
  life: {
    de: `**Fahnenmast und Segelboot:** Die feste Rolle oben am Mast lenkt die Zugrichtung um – du ziehst unten nach unten, die Fahne steigt nach oben. Auf Segelbooten laufen die Seile für die Segel über Rollen und Flaschenzüge.

**Baustelle:** Ein Flaschenzug mit mehreren tragenden Seilstücken lässt Arbeiter schwere Lasten mit weniger Kraft heben. Dafür müssen sie viel Seil durch die Hände ziehen. Echte Flaschenzüge brauchen etwas mehr Kraft als F = G / n, weil die losen Rollen selbst Gewicht haben und Reibung auftritt.

**Wie weiter?** Auch Zahnräder tauschen Kraft gegen Weg. Im nächsten Experiment, „Zahnräder und Gangschaltung“, erfährst du, wie das beim Fahrrad funktioniert.`,
    zh: `**旗杆和帆船：** 旗杆顶上的定滑轮改变拉的方向——你在下面向下拉，旗子就向上升。帆船上，拉帆的绳子要经过滑轮和滑轮组。

**工地：** 有多段承重绳子的滑轮组，让工人用较小的力提起重物。代价是要从手中拉过很长的绳子。真实的滑轮组需要的力比 F = G / n 略大，因为动滑轮本身有重量，而且有摩擦。

**接下来：** 齿轮同样是用力来换距离。下一个实验“齿轮与变速”会告诉你自行车是怎么做到的。`,
    en: `**Flagpole and sailing boat:** the fixed pulley at the top of the mast turns the pulling direction around – you pull down at the bottom and the flag rises. On sailing boats the ropes for the sails run over pulleys and block and tackles.

**Building site:** a block and tackle with several supporting sections lets workers lift heavy loads with less force. In return they have to pull a lot of rope through their hands. Real block and tackles need a little more force than F = G / n, because the movable pulleys have weight of their own and there is friction.

**What next?** Gears also trade force for distance. In the next experiment, "Gears and gear shifting", you find out how this works on a bicycle.`
  },
  quiz: [
    {
      q: { de: 'Ein Flaschenzug hat 5 tragende Seilstücke, die Last wiegt 200 N. Wie groß ist die Zugkraft (ideal, ohne Reibung und ohne Gewicht von Seil und Rollen)?', zh: '一个滑轮组有 5 段承重绳子，物重 200 N。拉力是多大（理想情况，不计摩擦，绳子和滑轮没有重量）？', en: 'A block and tackle has 5 supporting rope sections, the load weighs 200 N. How big is the pulling force (ideal, no friction, rope and pulleys weightless)?' },
      options: [
        { de: '40 N', zh: '40 N', en: '40 N' },
        { de: '200 N', zh: '200 N', en: '200 N' },
        { de: '1000 N', zh: '1000 N', en: '1,000 N' },
        { de: '100 N', zh: '100 N', en: '100 N' }
      ],
      answer: 0,
      explain: { de: 'F = G / n = 200 N : 5 = 40 N. 1000 N käme heraus, wenn man mit 5 multipliziert statt zu teilen.', zh: 'F = G / n = 200 N ÷ 5 = 40 N。如果乘以 5 而不是除以 5，就会得到 1000 N。', en: 'F = G / n = 200 N ÷ 5 = 40 N. 1,000 N would come from multiplying by 5 instead of dividing.' }
    },
    {
      q: { de: 'Mit einer losen Rolle (n = 2, ideal) soll die Last 30 cm hochgehoben werden. Wie lang ist der Zugweg am Seilende?', zh: '用一个动滑轮（n = 2，理想情况）把物体提高 30 cm。绳端要拉多远？', en: 'With a movable pulley (n = 2, ideal) a load is to be lifted 30 cm. How long is the pulling distance at the rope end?' },
      options: [
        { de: '60 cm', zh: '60 cm', en: '60 cm' },
        { de: '30 cm', zh: '30 cm', en: '30 cm' },
        { de: '15 cm', zh: '15 cm', en: '15 cm' }
      ],
      answer: 0,
      explain: { de: 's = n · h = 2 · 30 cm = 60 cm. Jedes der beiden tragenden Seilstücke wird um 30 cm kürzer.', zh: 's = n · h = 2 · 30 cm = 60 cm。两段承重绳子各缩短 30 cm。', en: 's = n · h = 2 · 30 cm = 60 cm. Each of the two supporting sections becomes 30 cm shorter.' }
    },
    {
      q: { de: 'Bei einem idealen Flaschenzug ist die Zugkraft 25 N, die Last 100 N. Wie viele tragende Seilstücke hat er?', zh: '一个理想滑轮组的拉力为 25 N，物重 100 N。它有几段承重绳子？', en: 'For an ideal block and tackle the pulling force is 25 N and the load 100 N. How many supporting rope sections does it have?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '2', zh: '2', en: '2' },
        { de: '25', zh: '25', en: '25' },
        { de: '1', zh: '1', en: '1' }
      ],
      answer: 0,
      explain: { de: 'n = G : F = 100 N : 25 N = 4. Dann muss man auch 4-mal so weit ziehen, wie die Last steigt.', zh: 'n = G ÷ F = 100 N ÷ 25 N = 4。这时拉动的距离也是物体升高高度的 4 倍。', en: 'n = G ÷ F = 100 N ÷ 25 N = 4. Then you must also pull 4 times as far as the load rises.' }
    }
  ],
  ledger: [
    { v: 0.98, calc: () => Math.round(2 * 0.05 * 9.81 * 100) / 100, note: 'G of 2 weights of 50 g, g = 9.81, in N (2 dp)' },
    { v: 0.49, calc: () => Math.round(2 * 0.05 * 9.81 / 2 * 100) / 100, note: 'F loose pulley = G/2 in N' },
    { v: 1.96, calc: () => Math.round(4 * 0.05 * 9.81 * 100) / 100, note: 'G of 4 weights in N' },
    { v: 0.49, calc: () => Math.round(4 * 0.05 * 9.81 / 4 * 100) / 100, note: 'F block4 = G/4 in N' },
    { v: 20, calc: () => 20 / 1, note: 'h fixed pulley = s/n in cm' },
    { v: 10, calc: () => 20 / 2, note: 'h loose pulley in cm' },
    { v: 5, calc: () => 20 / 4, note: 'h block4 in cm' },
    { v: 19.6, calc: () => Math.round(2 * 0.05 * 9.81 * 20 * 10) / 10, note: 'F·s = G·h fixed, N·cm (1 dp, as the table shows)' },
    { v: 9.8, calc: () => Math.round(2 * 0.05 * 9.81 / 2 * 20 * 10) / 10, note: 'F·s loose, N·cm (1 dp)' },
    { v: 9.8, calc: () => Math.round(2 * 0.05 * 9.81 * 10 * 10) / 10, note: 'G·h loose, N·cm' },
    { v: 9.8, calc: () => Math.round(4 * 0.05 * 9.81 / 4 * 20 * 10) / 10, note: 'F·s block4, N·cm' },
    { v: 9.8, calc: () => Math.round(4 * 0.05 * 9.81 * 5 * 10) / 10, note: 'G·h block4, N·cm' },
    { v: 40, calc: () => 200 / 5, note: 'quiz 1' },
    { v: 1000, calc: () => 200 * 5, note: 'quiz 1 wrong option' },
    { v: 60, calc: () => 2 * 30, note: 'quiz 2' },
    { v: 4, calc: () => 100 / 25, note: 'quiz 3' }
  ]
});
