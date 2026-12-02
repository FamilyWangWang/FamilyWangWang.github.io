/* E-C03 · Der Elektromagnet / 电磁铁 / The electromagnet */
Lab.lesson({
  id: 'E-C03',
  requires: ['sims/magnet.js', { src: 'sims/magnet3d.js', module: true }],
  sim: () => Sims.magnet3d({ mode: 'coil', N: 200, I: 0, core: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'coil', N: 200, I: 0, core: true, cx: 2.6, cy: 0, seen: [], locked: ['mode', 'N', 'I', 'core', 'compass'] },
      text: {
        de: '1820 entdeckte Hans Christian Ørsted, dass eine Kompassnadel neben einem stromdurchflossenen Draht ausschlägt: **Elektrischer Strom erzeugt ein Magnetfeld.** Wickelt man den Draht zu einer [[spule]], addieren sich die Felder der vielen Windungen.\n\nHier: eine Spule mit 200 Windungen und einem [[eisenkern]], daneben ein Kompass. Noch fließt kein Strom – der Kompass zeigt nach Norden.',
        zh: '1820 年，奥斯特发现：通电导线旁边的磁针会偏转——**电流能产生磁场。**把导线绕成[[spule]]，许多圈导线的磁场就叠加起来。\n\n这里是一个 200 匝的线圈，里面插着[[eisenkern]]，旁边放着一个指南针。现在还没有电流——指南针指向北方。',
        en: 'In 1820 Hans Christian Ørsted discovered that a compass needle next to a wire carrying a current is deflected: **an electric current produces a magnetic field.** If the wire is wound into a [[spule]], the fields of the many turns add up.\n\nHere: a coil with 200 turns and an [[eisenkern]], with a compass beside it. No current flows yet – the compass points north.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'N', 'core', 'compass'] },
      text: {
        de: 'Schalte einen Strom von **+1 A** ein. Stelle danach **−1 A** ein (Strom in die andere Richtung). Beobachte Kompass, Büroklammern und Pole.',
        zh: '接通 **+1 A** 的电流。然后调到 **−1 A**（电流方向相反）。观察指南针、回形针和磁极。',
        en: 'Switch on a current of **+1 A**. Then set **−1 A** (current the other way). Watch the compass, the paper clips and the poles.'
      },
      goal: s => s.seen.includes('coil|one|200|1|true') && s.seen.includes('coil|one|200|-1|true'),
      done: {
        de: 'Mit Strom wird die Spule zum [[elektromagnet]]: Sie hält 4 Büroklammern, und der Kompass schlägt aus. Bei umgekehrtem Strom **tauschen Nord- und Südpol die Plätze** – der Kompass dreht sich um, die Klammern bleiben (Eisen wird von beiden Polen angezogen).',
        zh: '通电后线圈成了[[elektromagnet]]：它能吸住 4 个回形针，指南针也偏转了。电流反向时，**北极和南极互换位置**——指南针掉转方向，回形针仍被吸住（铁被两个磁极都吸引）。',
        en: 'With a current the coil becomes an [[elektromagnet]]: it holds 4 paper clips and the compass swings. With the current reversed, **north and south poles swap places** – the compass turns round, the clips stay (iron is attracted by both poles).'
      }
    },
    {
      type: 'predict',
      sim: { I: 1, locked: ['mode', 'N', 'I', 'core', 'compass'] },
      text: {
        de: 'Was geschieht, wenn man den **Eisenkern herauszieht**?',
        zh: '如果把**铁芯抽出来**，会怎样？',
        en: 'What happens if you **pull out the iron core**?'
      },
      options: [
        { de: 'Der Magnet wird viel schwächer.', zh: '磁性会弱得多。', en: 'The magnet becomes much weaker.' },
        { de: 'Er wird stärker, weil das Eisen stört.', zh: '磁性变强，因为铁有干扰。', en: 'It gets stronger because the iron was in the way.' },
        { de: 'Nichts ändert sich.', zh: '没有变化。', en: 'Nothing changes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'N', 'compass'] },
      text: {
        de: 'Nimm den Eisenkern heraus (Strom eingeschaltet lassen) und beobachte die Büroklammern.',
        zh: '把铁芯取出来（保持通电），观察回形针。',
        en: 'Take out the iron core (leave the current on) and watch the paper clips.'
      },
      goal: s => s.seen.some(k => /^coil\|one\|200\|-?[0-9.]+\|false$/.test(k) && !k.endsWith('|0|false')),
      done: {
        de: 'Ohne Kern fallen alle Klammern ab. Der Eisenkern wird selbst magnetisiert und verstärkt das Feld der Spule etwa um das Vierzigfache (bei echten Kernen oft noch mehr).',
        zh: '没有铁芯，回形针全部掉下来了。铁芯自身被磁化，把线圈的磁场增强了大约四十倍（真实的铁芯往往更多）。',
        en: 'Without the core all the clips fall off. The iron core becomes magnetised itself and strengthens the coil\'s field about forty times (real cores often even more).'
      }
    },
    {
      type: 'task',
      sim: { core: true, I: 1, locked: ['mode', 'core', 'compass'] },
      text: {
        de: 'Setze den Kern wieder ein. Vergleiche bei 1 A die Spulen mit **100, 200 und 400 Windungen**. Probiere auch 2 A.',
        zh: '重新插入铁芯。在 1 A 时比较 **100、200 和 400 匝**的线圈。也试试 2 A。',
        en: 'Put the core back. At 1 A compare coils with **100, 200 and 400 turns**. Try 2 A as well.'
      },
      goal: s => [100, 200, 400].every(n => s.seen.includes(`coil|one|${n}|1|true`)),
      done: {
        de: '100 Windungen: 2 Klammern, 200: 4, 400: 8. Doppelte Windungszahl – doppelt so stark; dasselbe gilt für die Stromstärke (200 Windungen, 2 A: 8 Klammern). Die Stärke hängt also vom Produkt **Windungszahl × Stromstärke** ab.',
        zh: '100 匝：2 个回形针，200 匝：4 个，400 匝：8 个。匝数加倍，磁性也加倍；电流也是如此（200 匝、2 A：8 个回形针）。所以电磁铁的强弱取决于**匝数 × 电流**。',
        en: '100 turns: 2 clips, 200: 4, 400: 8. Twice the turns – twice as strong; the same goes for the current (200 turns, 2 A: 8 clips). So the strength depends on the product **number of turns × current**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: 'Ein [[elektromagnet]] hat drei große Vorteile gegenüber einem Dauermagneten: Man kann ihn **ein- und ausschalten**, seine **Stärke einstellen** und seine **Pole umpolen**.\n\nAnwendungen: Lasthebemagnet für Schrott, Türöffner, elektrische Klingel, Relais, Lautsprecher, Elektromotor, MRT im Krankenhaus.\n\n**Rechte-Faust-Regel**: Umfasst man die Spule mit der rechten Hand so, dass die Finger in Richtung des Stroms (von + nach −) zeigen, zeigt der Daumen zum Nordpol.',
        zh: '和永磁铁相比，[[elektromagnet]]有三大优点：可以**通断**，可以**调节强弱**，还可以**改变磁极**。\n\n应用：吊运废铁的起重电磁铁、电动门锁、电铃、继电器、扬声器、电动机、医院里的核磁共振。\n\n**右手螺旋定则**：用右手握住线圈，让四指指向电流方向（从 + 到 −），大拇指所指的那一端就是北极。',
        en: 'An [[elektromagnet]] has three big advantages over a permanent magnet: you can **switch it on and off**, **adjust its strength** and **reverse its poles**.\n\nUses: scrap-lifting magnets, door openers, electric bells, relays, loudspeakers, electric motors, MRI scanners in hospital.\n\n**Right-hand grip rule**: if you grip the coil with your right hand so that the fingers point along the current (from + to −), the thumb points to the north pole.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Elektrischer Strom erzeugt ein Magnetfeld.</li><li>Eine stromdurchflossene [[spule]] wirkt wie ein Stabmagnet; ein [[eisenkern]] verstärkt sie stark.</li><li>Stärker wird der [[elektromagnet]] mit größerer [[windungszahl]] und größerer Stromstärke.</li><li>Umkehr der Stromrichtung vertauscht Nord- und Südpol.</li></ul>',
        zh: '**小结**\n\n<ul><li>电流能产生磁场。</li><li>通电[[spule]]就像一根条形磁铁；[[eisenkern]]能大大增强它的磁性。</li><li>[[windungszahl]]越多、电流越大，[[elektromagnet]]就越强。</li><li>改变电流方向，北极和南极互换。</li></ul>',
        en: '**Summary**\n\n<ul><li>An electric current produces a magnetic field.</li><li>A [[spule]] carrying a current acts like a bar magnet; an [[eisenkern]] strengthens it a lot.</li><li>The [[elektromagnet]] gets stronger with a larger [[windungszahl]] and a larger current.</li><li>Reversing the current swaps north and south poles.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie kann man einen Elektromagneten stärker machen?', zh: '怎样使电磁铁更强？', en: 'How can you make an electromagnet stronger?' },
          options: [{ de: 'Mehr Windungen oder mehr Strom', zh: '增加匝数或增大电流', en: 'More turns or more current' }, { de: 'Den Eisenkern entfernen', zh: '取出铁芯', en: 'Remove the iron core' }, { de: 'Die Stromrichtung umkehren', zh: '改变电流方向', en: 'Reverse the current' }],
          answer: 0,
          explain: { de: 'Das Magnetfeld einer Spule wächst mit der Stromstärke und mit der Windungszahl; ein Eisenkern verstärkt es zusätzlich stark. Ohne Kern wird der Magnet schwächer, und Umpolen tauscht nur die Pole.', zh: '线圈的磁场随电流和匝数增大而增强；铁芯能使磁场大大增强。去掉铁芯磁性会变弱，改变电流方向只会使磁极互换。', en: 'The magnetic field of a coil grows with the current and with the number of turns; an iron core strengthens it a lot more. Without a core the magnet becomes weaker, and reversing the current only swaps the poles.' }
        },
        {
          q: { de: 'Was passiert, wenn man die Stromrichtung in der Spule umkehrt?', zh: '改变线圈中的电流方向会怎样？', en: 'What happens when the current in the coil is reversed?' },
          options: [{ de: 'Nord- und Südpol tauschen.', zh: '北极和南极互换。', en: 'North and south poles swap.' }, { de: 'Der Magnet wird ausgeschaltet.', zh: '磁性消失。', en: 'The magnet switches off.' }, { de: 'Er zieht kein Eisen mehr an.', zh: '不再吸引铁了。', en: 'It no longer attracts iron.' }],
          answer: 0,
          explain: { de: 'Die Lage der Pole hängt von der Stromrichtung ab. Umgekehrter Strom – vertauschte Pole. Eisen wird trotzdem angezogen, denn Eisen wird von jedem Pol angezogen.', zh: '磁极的位置取决于电流方向。电流反向——磁极互换。铁仍然会被吸引，因为铁被任何一个磁极都吸引。', en: 'Where the poles are depends on the direction of the current. Reversed current – swapped poles. Iron is still attracted, because iron is attracted by either pole.' }
        },
        {
          q: { de: 'Warum benutzt man auf dem Schrottplatz einen Elektromagneten und keinen Dauermagneten?', zh: '为什么废料场用电磁铁而不用永磁铁？', en: 'Why does a scrapyard use an electromagnet rather than a permanent magnet?' },
          options: [{ de: 'Man kann ihn abschalten, um das Eisen wieder loszulassen.', zh: '可以断电，把铁放下来。', en: 'It can be switched off to drop the iron again.' }, { de: 'Er zieht auch Aluminium an.', zh: '它也能吸引铝。', en: 'It attracts aluminium too.' }, { de: 'Er braucht keinen Strom.', zh: '它不需要电。', en: 'It needs no electricity.' }],
          answer: 0,
          explain: { de: 'Ein Elektromagnet ist nur magnetisch, solange Strom fließt. Schaltet man ab, fällt der Schrott herunter. Einen Dauermagneten kann man nicht abschalten. Aluminium zieht übrigens keiner der beiden an.', zh: '电磁铁只有在通电时才有磁性。断电后废铁就会掉下来。永磁铁是关不掉的。另外，两者都不吸引铝。', en: 'An electromagnet is only magnetic while current flows. Switch off, and the scrap drops. A permanent magnet cannot be switched off. Neither of them attracts aluminium, by the way.' }
        }
      ]
    }
  ]
});
