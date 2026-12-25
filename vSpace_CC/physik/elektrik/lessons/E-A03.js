/* E-A03 · Magnete und ihre Pole / 磁铁与磁极 / Magnets and their poles */
Lab.lesson({
  id: 'E-A03',
  requires: ['sims/magnet.js', { src: 'sims/magnet3d.js', module: true }],
  sim: () => Sims.magnet3d({ mode: 'poles' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'poles', flip: false, obj: null, tested: [], showObjs: true, locked: ['mode', 'flip', 'run', 'obj'] },
      text: {
        de: 'Ein [[magnet]] zieht manche Gegenstände an. Ein Stabmagnet hat zwei Enden, an denen er besonders stark ist: den [[nordpol]] (meist **rot**, N) und den [[suedpol]] (meist **grün**, S).\n\nAuf dem Tisch liegt links ein fester Stabmagnet. Davor liegen zehn Gegenstände. Welche davon werden angezogen?',
        zh: '[[magnet]]能吸引某些物体。条形磁铁有两端磁性最强：[[nordpol]]（通常是**红色**，N）和[[suedpol]]（通常是**绿色**，S）。\n\n桌上左边固定着一根条形磁铁。前面摆着十样东西。哪些会被吸引？',
        en: 'A [[magnet]] attracts some objects. A bar magnet has two ends where it is especially strong: the [[nordpol]] (usually **red**, N) and the [[suedpol]] (usually **green**, S).\n\nOn the left of the table lies a fixed bar magnet. In front of it are ten objects. Which of them are attracted?'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'flip', 'run'] },
      text: {
        de: 'Halte **alle zehn Gegenstände** nacheinander an den Magneten (Klick auf den Gegenstand oder die Knöpfe unten).',
        zh: '把**全部十样东西**依次拿到磁铁旁边（点击物体或下面的按钮）。',
        en: 'Hold **all ten objects** to the magnet one after the other (click the object or the buttons below).'
      },
      goal: s => s.tested.length >= 10,
      done: {
        de: 'Angezogen werden: **Eisennagel, Büroklammer (Stahl), Nickelblech und die 5-Cent-Münze** (sie hat einen Stahlkern unter dem Kupferüberzug). Nicht angezogen werden: Kupfer, Aluminium, Messing, Holz, Kunststoff und Glas. Also: **Nicht alle Metalle** sind magnetisch!',
        zh: '被吸引的有：**铁钉、回形针（钢）、镍片和 5 欧分硬币**（它的铜外层下面是钢芯）。不被吸引的有：铜、铝、黄铜、木头、塑料和玻璃。所以：**并不是所有金属**都能被磁铁吸引！',
        en: 'Attracted: **iron nail, paper clip (steel), nickel sheet and the 5-cent coin** (it has a steel core under its copper coating). Not attracted: copper, aluminium, brass, wood, plastic and glass. So **not all metals** are magnetic!'
      }
    },
    {
      type: 'explain',
      sim: { obj: null, locked: ['mode', 'flip', 'run', 'obj'] },
      text: {
        de: 'Nur wenige Stoffe werden von Magneten angezogen: **Eisen** (und die meisten Stahlsorten), **Nickel** und **Cobalt**. Man nennt sie [[ferromagnetisch|ferromagnetisch]].\n\nJetzt zu zwei Magneten: Auf dem Wagen liegt ein zweiter Stabmagnet. Sein Nordpol zeigt gerade zum Nordpol des festen Magneten.',
        zh: '只有少数物质能被磁铁吸引：**铁**（和大多数钢）、**镍**和**钴**。它们叫做[[ferromagnetisch]]。\n\n现在来看两块磁铁：小车上放着第二根条形磁铁。它的北极正对着固定磁铁的北极。',
        en: 'Only a few substances are attracted by magnets: **iron** (and most kinds of steel), **nickel** and **cobalt**. They are called [[ferromagnetisch|ferromagnetic]].\n\nNow for two magnets: a second bar magnet lies on the car. Its north pole is facing the north pole of the fixed magnet.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Was passiert, wenn du den Wagen loslässt?',
        zh: '松开小车会发生什么？',
        en: 'What happens when you let go of the car?'
      },
      options: [
        { de: 'Er rollt vom festen Magneten weg.', zh: '它会离开固定的磁铁滚走。', en: 'It rolls away from the fixed magnet.' },
        { de: 'Er rollt zum festen Magneten hin.', zh: '它会向固定的磁铁滚去。', en: 'It rolls towards the fixed magnet.' },
        { de: 'Nichts – Magnete wirken nur auf Eisen.', zh: '不动——磁铁只对铁起作用。', en: 'Nothing – magnets only act on iron.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'obj'] },
      text: {
        de: 'Lass den Wagen los. Stelle ihn dann zurück, **drehe den Wagenmagneten um** (Klick auf den Magneten) und lass ihn noch einmal los.',
        zh: '松开小车。然后把小车放回原处，**把小车上的磁铁调转方向**（点击磁铁），再松开一次。',
        en: 'Release the car. Then put it back, **turn the car magnet round** (click the magnet) and release it again.'
      },
      goal: s => s.seen.includes('car:repel') && s.seen.includes('car:attract'),
      done: {
        de: 'N gegenüber N: Der Wagen rollt weg. S gegenüber N: Er rollt heran. **Gleichnamige Pole stoßen sich ab, ungleichnamige Pole ziehen sich an.**',
        zh: 'N 对 N：小车滚开了。S 对 N：小车滚过来了。**同名磁极相互排斥，异名磁极相互吸引。**',
        en: 'N facing N: the car rolls away. S facing N: it rolls closer. **Like poles repel, unlike poles attract.**'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: 'Bricht man einen Stabmagneten in der Mitte durch, erhält man nicht einen Nordpol und einen Südpol einzeln – **jedes Stück hat wieder einen Nord- und einen Südpol**. Einen einzelnen Pol gibt es nicht.\n\nAuch die Erde ist ein riesiger Magnet. Eine drehbar gelagerte Magnetnadel – ein [[kompass]] – richtet sich deshalb nach Norden aus. Mehr dazu in der nächsten Stunde.',
        zh: '把一根条形磁铁从中间折断，得到的并不是单独的北极和南极——**每一段又都有一个北极和一个南极**。不存在单独的磁极。\n\n地球也是一块巨大的磁铁。所以可以自由转动的磁针——[[kompass]]——会指向北方。下一课详细讲。',
        en: 'If you break a bar magnet in the middle, you do not get a north pole and a south pole on their own – **each piece again has a north and a south pole**. A single pole does not exist.\n\nThe Earth is a huge magnet too. That is why a magnetic needle that can turn freely – a [[kompass]] – lines up north. More on this next lesson.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Magnete ziehen Eisen, die meisten Stahlsorten, Nickel und Cobalt an (sie sind [[ferromagnetisch|ferromagnetisch]]); andere Metalle wie Kupfer, Aluminium und Messing nicht.</li><li>Jeder Magnet hat einen [[nordpol]] und einen [[suedpol]].</li><li>Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an.</li><li>Teilt man einen Magneten, hat jedes Teil wieder zwei Pole.</li></ul>',
        zh: '**小结**\n\n<ul><li>磁铁能吸引铁、大多数钢、镍和钴（[[ferromagnetisch]]）；铜、铝、黄铜等其他金属不能被吸引。</li><li>每块磁铁都有一个[[nordpol]]和一个[[suedpol]]。</li><li>同名磁极相互排斥，异名磁极相互吸引。</li><li>把磁铁分开，每一段都又有两个磁极。</li></ul>',
        en: '**Summary**\n\n<ul><li>Magnets attract iron, most kinds of steel, nickel and cobalt (they are [[ferromagnetisch|ferromagnetic]]); other metals such as copper, aluminium and brass are not attracted.</li><li>Every magnet has a [[nordpol]] and a [[suedpol]].</li><li>Like poles repel, unlike poles attract.</li><li>If you divide a magnet, each part again has two poles.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Gegenstand wird von einem Magneten angezogen?', zh: '哪样东西会被磁铁吸引？', en: 'Which object is attracted by a magnet?' },
          options: [{ de: 'Ein Stahlnagel', zh: '钢钉', en: 'A steel nail' }, { de: 'Eine Aluminiumdose', zh: '铝罐', en: 'An aluminium can' }, { de: 'Ein Kupferkabel', zh: '铜线', en: 'A copper cable' }],
          answer: 0,
          explain: { de: 'Magnete ziehen nur Eisen (und die meisten Stahlsorten), Nickel und Cobalt an. Ein Stahlnagel besteht vor allem aus Eisen. Aluminium und Kupfer werden nicht angezogen.', zh: '磁铁只吸引铁（和大多数钢）、镍和钴。钢钉的主要成分是铁。铝和铜不会被吸引。', en: 'Magnets only attract iron (and most kinds of steel), nickel and cobalt. A steel nail is mostly iron. Aluminium and copper are not attracted.' }
        },
        {
          q: { de: 'Zwei Südpole werden einander genähert. Was passiert?', zh: '把两个南极靠近。会发生什么？', en: 'Two south poles are brought close together. What happens?' },
          options: [{ de: 'Sie stoßen sich ab.', zh: '相互排斥。', en: 'They repel.' }, { de: 'Sie ziehen sich an.', zh: '相互吸引。', en: 'They attract.' }, { de: 'Nichts.', zh: '没有反应。', en: 'Nothing.' }],
          answer: 0,
          explain: { de: 'Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an. Zwei Südpole sind gleichnamig.', zh: '同名磁极相互排斥，异名磁极相互吸引。两个南极是同名磁极。', en: 'Like poles repel, unlike poles attract. Two south poles are like poles.' }
        },
        {
          q: { de: 'Ein Stabmagnet zerbricht in zwei Stücke. Was stimmt?', zh: '一根条形磁铁断成两截。哪种说法正确？', en: 'A bar magnet breaks into two pieces. Which is true?' },
          options: [{ de: 'Jedes Stück hat einen Nord- und einen Südpol.', zh: '每一截都有一个北极和一个南极。', en: 'Each piece has a north and a south pole.' }, { de: 'Ein Stück ist nur Nordpol, das andere nur Südpol.', zh: '一截只有北极，另一截只有南极。', en: 'One piece is only north, the other only south.' }, { de: 'Die Stücke sind nicht mehr magnetisch.', zh: '两截都不再有磁性了。', en: 'The pieces are no longer magnetic.' }],
          answer: 0,
          explain: { de: 'Einzelne Pole gibt es nicht: Jedes Bruchstück wird wieder ein vollständiger Magnet mit Nord- und Südpol. Man kann sich einen Magneten aus vielen kleinen Elementarmagneten vorstellen, die alle in dieselbe Richtung zeigen.', zh: '不存在单独的磁极：每一段碎片都会成为一个完整的磁铁，有北极也有南极。可以把磁铁想象成由许多指向同一方向的小“元磁铁”组成。', en: 'Single poles do not exist: each piece becomes a complete magnet again with a north and a south pole. You can picture a magnet as many tiny elementary magnets all pointing the same way.' }
        }
      ]
    }
  ]
});
