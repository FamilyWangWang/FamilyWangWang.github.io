/* E-A04 · Magnetfeld und Kompass / 磁场与指南针 / Magnetic field and compass */
Lab.lesson({
  id: 'E-A04',
  requires: ['sims/magnet.js', { src: 'sims/magnet3d.js', module: true }],
  sim: () => Sims.magnet3d({ mode: 'field', arr: 'one' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'field', arr: 'one', arrs: ['one'], cx: 0, cy: -1.6, visits: [], seen: [], locked: ['mode', 'arr', 'compass'] },
      text: {
        de: 'Ein Magnet wirkt auch durch Luft, Glas oder Papier hindurch. Der Raum um ihn, in dem er Kräfte ausübt, heißt [[magnetfeld]].\n\nSichtbar wird es mit **Eisenfeilspänen**: Auf einer Glasplatte über dem Magneten ordnen sie sich zu Linien – den [[feldlinien]]. Ein kleiner [[kompass]] (eine drehbare Magnetnadel, Nordpol rot) zeigt an jeder Stelle die Richtung des Feldes.',
        zh: '磁铁隔着空气、玻璃或纸也能起作用。磁铁周围能产生磁力的空间叫做[[magnetfeld]]。\n\n用**铁屑**可以把它显示出来：在磁铁上方的玻璃板上，铁屑排列成一条条线——这就是[[feldlinien]]。一个小[[kompass]]（可以转动的磁针，红色是北极）能指出每个位置磁场的方向。',
        en: 'A magnet also acts through air, glass or paper. The space around it in which it exerts forces is called its [[magnetfeld]].\n\nIron filings make it visible: on a glass plate above the magnet they line up into lines – the [[feldlinien]]. A small [[kompass]] (a needle magnet that can turn, north end red) shows the direction of the field at each place.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'arr'] },
      text: {
        de: 'Ziehe den Kompass über die Glasplatte – einmal dicht an den **Nordpol** (rechts) und einmal dicht an den **Südpol** (links) des Magneten. Beobachte die rote Nadelspitze.',
        zh: '在玻璃板上拖动指南针——一次靠近磁铁的**北极**（右边），一次靠近**南极**（左边）。观察红色的针尖。',
        en: 'Drag the compass over the glass plate – once close to the magnet\'s **north pole** (right) and once close to its **south pole** (left). Watch the red tip of the needle.'
      },
      goal: s => s.visits.includes('N@fieldone') && s.visits.includes('S@fieldone'),
      done: {
        de: 'Am Nordpol zeigt die rote Spitze **vom Magneten weg**, am Südpol **zum Magneten hin**. Dazwischen folgt die Nadel immer den Feldlinien. Man legt fest: Außerhalb des Magneten verlaufen die Feldlinien **vom Nordpol zum Südpol** – in die Richtung, in die die rote Nadelspitze zeigt.',
        zh: '在北极附近，红色针尖**指离磁铁**；在南极附近，红色针尖**指向磁铁**。在它们之间，磁针总是沿着磁感线的方向。规定：在磁铁外部，磁感线**从北极出发，回到南极**——也就是红色针尖所指的方向。',
        en: 'At the north pole the red tip points **away from the magnet**, at the south pole **towards it**. In between the needle always follows the field lines. By definition, outside the magnet the field lines run **from the north pole to the south pole** – in the direction the red tip points.'
      }
    },
    {
      type: 'task',
      sim: { arrs: ['one', 'ns', 'nn', 'horse'], locked: ['mode'] },
      text: {
        de: 'Probiere die anderen Anordnungen aus: **zwei Magnete N gegenüber S**, **N gegenüber N** und den **Hufeisenmagneten**. Vergleiche die Bilder der Eisenfeilspäne.',
        zh: '试试其他摆放方式：**两根磁铁 N 对 S**、**N 对 N** 以及**蹄形磁铁**。比较铁屑的图样。',
        en: 'Try the other arrangements: **two magnets N facing S**, **N facing N** and the **horseshoe magnet**. Compare the patterns of the iron filings.'
      },
      goal: s => ['ns', 'nn', 'horse'].every(a => s.seen.some(k => k.startsWith('field|' + a + '|'))),
      done: {
        de: 'N gegenüber S: Viele Feldlinien laufen **von einem Magneten zum anderen** – sie ziehen sich an. N gegenüber N: Die Linien **weichen einander aus**; in der Mitte gibt es eine Stelle fast ohne Feld – die Magnete stoßen sich ab. Hufeisenmagnet: Zwischen den Schenkeln verlaufen die Linien fast **parallel**, das Feld ist dort fast überall gleich stark.',
        zh: 'N 对 S：很多磁感线**从一根磁铁通向另一根**——它们相互吸引。N 对 N：磁感线**互相避开**；中间有一处几乎没有磁场——两根磁铁相互排斥。蹄形磁铁：两极之间的磁感线几乎**平行**，那里各处磁场差不多一样强。',
        en: 'N facing S: many field lines run **from one magnet to the other** – they attract. N facing N: the lines **avoid each other**; in the middle there is a spot with almost no field – the magnets repel. Horseshoe magnet: between the legs the lines run almost **parallel**; the field there is almost equally strong everywhere.'
      }
    },
    {
      type: 'predict',
      sim: { arr: 'none', arrs: ['none'], cx: 0, cy: 0, locked: ['mode', 'arr', 'compass'] },
      text: {
        de: 'Jetzt liegt **kein Magnet** unter der Platte. Wohin zeigt die Kompassnadel?',
        zh: '现在板下**没有磁铁**了。指南针指向哪里？',
        en: 'Now there is **no magnet** under the plate. Where does the compass needle point?'
      },
      options: [
        { de: 'Nach Norden', zh: '指向北方', en: 'North' },
        { de: 'In eine zufällige Richtung', zh: '随便哪个方向', en: 'In a random direction' },
        { de: 'Nach unten zum Tisch', zh: '指向桌面', en: 'Down to the table' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'arr'] },
      text: {
        de: 'Die rote Nadelspitze zeigt nach **Norden** – auch ohne Magnet in der Nähe. Die Erde ist selbst ein großer Magnet; ihr [[erdmagnetfeld]] richtet jede Kompassnadel aus. So finden Wanderer, Seeleute und Zugvögel die Richtung.\n\nAber Achtung: Weil sich ungleichnamige Pole anziehen, liegt in der Nähe des geografischen **Nordpols** ein magnetischer **Südpol**.',
        zh: '即使附近没有磁铁，红色针尖也指向**北方**。地球本身就是一块大磁铁；[[erdmagnetfeld]]使每一根磁针都按一定方向排列。徒步者、海员和候鸟就是这样辨别方向的。\n\n但要注意：因为异名磁极相互吸引，所以在地理**北极**附近的其实是地磁的**南极**。',
        en: 'The red tip points **north** – even with no magnet nearby. The Earth itself is a big magnet; its [[erdmagnetfeld]] lines up every compass needle. That is how hikers, sailors and migrating birds find their way.\n\nBut note: because unlike poles attract, near the geographic **North Pole** there is a magnetic **south pole**.'
      }
    },
    {
      type: 'explain',
      sim: { arrs: ['one', 'ns', 'nn', 'horse', 'none'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Um einen Magneten herum ist ein [[magnetfeld]]; Eisenfeilspäne machen die [[feldlinien]] sichtbar.</li><li>Feldlinien verlaufen außen vom Nordpol zum Südpol; die Kompassnadel zeigt mit ihrem Nordpol in Feldrichtung.</li><li>Je dichter die Feldlinien, desto stärker das Feld (an den Polen am stärksten).</li><li>Das [[erdmagnetfeld]] richtet den [[kompass]] nach Norden aus.</li></ul>',
        zh: '**小结**\n\n<ul><li>磁铁周围存在[[magnetfeld]]；铁屑可以显示出[[feldlinien]]。</li><li>在磁铁外部，磁感线从北极出发回到南极；磁针的北极指向磁场方向。</li><li>磁感线越密，磁场越强（磁极处最强）。</li><li>[[erdmagnetfeld]]使[[kompass]]指向北方。</li></ul>',
        en: '**Summary**\n\n<ul><li>Around a magnet there is a [[magnetfeld]]; iron filings make the [[feldlinien]] visible.</li><li>Outside the magnet the field lines run from north to south; the compass needle\'s north end points along the field.</li><li>The closer the field lines, the stronger the field (strongest at the poles).</li><li>The [[erdmagnetfeld]] lines up the [[kompass]] towards north.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In welche Richtung verlaufen die Feldlinien außerhalb eines Stabmagneten?', zh: '在条形磁铁外部，磁感线是什么方向？', en: 'Which way do the field lines run outside a bar magnet?' },
          options: [{ de: 'Vom Nordpol zum Südpol', zh: '从北极到南极', en: 'From the north pole to the south pole' }, { de: 'Vom Südpol zum Nordpol', zh: '从南极到北极', en: 'From the south pole to the north pole' }, { de: 'Im Kreis um die Mitte', zh: '绕着中间转圈', en: 'In circles round the middle' }],
          answer: 0,
          explain: { de: 'Man hat festgelegt: Außerhalb des Magneten laufen die Feldlinien vom Nordpol zum Südpol – in die Richtung, in die der Nordpol einer Kompassnadel zeigt.', zh: '规定：在磁铁外部，磁感线从北极出发指向南极——也就是小磁针北极所指的方向。', en: 'By convention, outside the magnet the field lines run from the north pole to the south pole – in the direction the north pole of a compass needle points.' }
        },
        {
          q: { de: 'Wo ist das Feld eines Stabmagneten am stärksten?', zh: '条形磁铁的磁场在哪里最强？', en: 'Where is a bar magnet\'s field strongest?' },
          options: [{ de: 'An den Polen', zh: '在两极', en: 'At the poles' }, { de: 'In der Mitte', zh: '在中间', en: 'In the middle' }, { de: 'Überall gleich', zh: '各处一样', en: 'The same everywhere' }],
          answer: 0,
          explain: { de: 'An den Polen liegen die Feldlinien am dichtesten – dort ist das Feld am stärksten, und dort bleiben auch die meisten Eisenfeilspäne hängen. In der Mitte zieht ein Stabmagnet kaum.', zh: '磁极处的磁感线最密——那里磁场最强，铁屑也大多吸附在那里。条形磁铁的中间几乎没有吸引力。', en: 'At the poles the field lines are densest – the field is strongest there, and that is where most iron filings stick. In the middle a bar magnet hardly attracts at all.' }
        },
        {
          q: { de: 'Was für ein magnetischer Pol liegt in der Nähe des geografischen Nordpols?', zh: '地理北极附近是哪种磁极？', en: 'What kind of magnetic pole lies near the geographic North Pole?' },
          options: [{ de: 'Ein magnetischer Südpol', zh: '地磁南极', en: 'A magnetic south pole' }, { de: 'Ein magnetischer Nordpol', zh: '地磁北极', en: 'A magnetic north pole' }],
          answer: 0,
          explain: { de: 'Der Nordpol der Kompassnadel zeigt nach Norden. Weil sich ungleichnamige Pole anziehen, muss dort ein magnetischer Südpol liegen.', zh: '指南针的北极指向北方。由于异名磁极相互吸引，地理北极附近必定是一个磁南极。', en: 'The north pole of the compass needle points north. Because unlike poles attract, there must be a magnetic south pole there.' }
        }
      ]
    }
  ]
});
