/* I-C09 · Seifenhäute rechnen mit / 肥皂膜会算数 / Soap films do the maths */
Lab.lesson({
  id: 'I-C09',
  requires: [{ src: 'sims/soap3d.js', module: true }],
  sim: () => Sims.soap3d({ mode: 'pins' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'pins', net: 'x', w: 1, h: 0.5, reset: true, locked: ['mode', 'net', 'w', 'h'] },
      text: {
        de: 'Eine Seifenhaut ist gespannt wie ein Gummituch: Sie zieht sich zusammen, so weit es geht. Deshalb nimmt sie eine Form mit **möglichst kleiner Fläche** an – eine [[minimalflaeche]]. Die Seifenhaut löst damit Aufgaben, für die man sonst rechnen müsste.\n\nVersuch 1: Zwischen zwei durchsichtigen Platten stecken vier Stifte an den Ecken eines Quadrats mit 10 cm Seitenlänge. Taucht man das Ganze in Seifenlauge, bilden sich senkrechte Seifenwände, die alle Stifte verbinden. Weil die Wände überall gleich hoch sind, ist die kleinste Fläche dasselbe wie die **kürzeste Gesamtlänge**.',
        zh: '肥皂膜像绷紧的橡皮布：它会尽量收缩。所以它会取一个**面积尽可能小**的形状——[[minimalflaeche]]。肥皂膜就这样解决了本来要靠计算才能解决的问题。\n\n实验 1：两块透明板之间，在边长 10 cm 的正方形四个角上插着四根小棍。把整个装置浸到肥皂水里，就会形成竖直的肥皂膜墙，把所有小棍连起来。因为墙到处一样高，面积最小就等于**总长度最短**。',
        en: 'A soap film is stretched like a rubber sheet: it pulls together as far as it can. So it takes a shape with an area **as small as possible** – a [[minimalflaeche]]. In this way the soap film solves problems you would otherwise have to calculate.\n\nExperiment 1: between two clear plates there are four pins at the corners of a square with side 10 cm. Dip it all into soap solution and upright film walls form that connect all the pins. Since the walls are equally high everywhere, the smallest area is the same as the **shortest total length**.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'pins', net: 'x', w: 1, locked: ['mode', 'net', 'w', 'h'] },
      text: {
        de: 'Welches Netz bildet die Seifenhaut zwischen den vier Stiften?',
        zh: '肥皂膜会在四根小棍之间形成哪种连线？',
        en: 'Which network does the soap film form between the four pins?'
      },
      options: [
        { de: 'Die beiden Diagonalen, die sich in der Mitte kreuzen.', zh: '两条在中心交叉的对角线。', en: 'The two diagonals crossing in the middle.' },
        { de: 'Drei der vier Seiten des Quadrats.', zh: '正方形四条边中的三条。', en: 'Three of the four sides of the square.' },
        { de: 'Zwei Verzweigungspunkte mit einem kurzen Steg dazwischen.', zh: '两个分叉点，中间连着一小段。', en: 'Two branch points with a short bridge between them.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mode: 'pins', net: 'x', w: 1, locked: ['mode', 'w', 'h'] },
      text: {
        de: 'Vergleiche zuerst die Netze „Diagonalen“ und „Drei Seiten“. Wähle dann „Seifenhaut“ und schau zu, was die Haut aus der Kreuzung in der Mitte macht.',
        zh: '先比较"对角线"和"三条边"两种连法。再选"肥皂膜"，看看肥皂膜把中间的交叉点变成了什么。',
        en: 'First compare the networks “Diagonals” and “Three sides”. Then choose “Soap film” and watch what the film makes of the crossing in the middle.'
      },
      goal: s => s.mode === 'pins' && s.seen.includes('soap'),
      done: {
        de: 'Die Kreuzung teilt sich in zwei Verzweigungspunkte. Gesamtlänge: Diagonalen 28,3 cm, drei Seiten 30 cm, Seifenhaut nur **27,3 cm**. An jedem Verzweigungspunkt treffen sich genau drei Wände unter **120°** – das gilt bei Seifenhäuten immer.',
        zh: '交叉点分成了两个分叉点。总长：对角线 28.3 cm，三条边 30 cm，肥皂膜只有 **27.3 cm**。每个分叉点恰好有三面墙相交，夹角都是 **120°**——肥皂膜总是这样。',
        en: 'The crossing splits into two branch points. Total length: diagonals 28.3 cm, three sides 30 cm, soap film only **27.3 cm**. At each branch point exactly three walls meet at **120°** – this always holds for soap films.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'pins', net: 'soap', w: 1, locked: ['mode', 'net', 'h'] },
      text: {
        de: 'Mache das Rechteck breit (15 cm oder mehr) und schmal (7 cm oder weniger). Wie liegt der Steg?',
        zh: '把长方形拉宽（15 cm 或以上），再压窄（7 cm 或以下）。中间那一段是怎么放的？',
        en: 'Make the rectangle wide (15 cm or more) and narrow (7 cm or less). How does the bridge lie?'
      },
      goal: s => s.seen.includes('wide') && s.seen.includes('narrow'),
      done: {
        de: 'Beim kürzesten Netz liegt der Steg immer in Richtung der **längeren** Seite, und die Winkel bleiben 120°. Die Länge ist dann: längere Seite + √3 · kürzere Seite. Das Netz heißt Steiner-Baum; Planer suchen solche kürzesten Netze z. B. für Leitungen und Straßen.',
        zh: '在最短的网里，中间那段总是沿着**较长**的边方向，夹角仍然是 120°。总长等于：长边 + √3 × 短边。这种网叫斯坦纳树；规划管线和道路时，人们就会寻找这种最短的网。',
        en: 'In the shortest network the bridge always lies along the **longer** side, and the angles stay 120°. The length is then: longer side + √3 · shorter side. Such a network is called a Steiner tree; planners look for such shortest networks, e.g. for pipes and roads.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'rings', h: 0.5, locked: ['mode', 'h'] },
      text: {
        de: 'Versuch 2: Zwischen zwei gleich großen Drahtringen (Radius R) spannt sich eine Seifenhaut. Sie ist kein gerades Rohr, sondern in der Mitte eingeschnürt – so hat sie eine kleinere Fläche als ein gerades Rohr. Diese Form heißt Katenoid.',
        zh: '实验 2：两个一样大的铁丝环（半径 R）之间绷着一层肥皂膜。它不是直直的圆筒，而是中间收细——这样面积比直圆筒更小。这种形状叫悬链面。',
        en: 'Experiment 2: a soap film is stretched between two equal wire rings (radius R). It is not a straight tube but pinched in the middle – that way its area is smaller than that of a straight tube. This shape is called a catenoid.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'rings', h: 0.5, locked: ['mode', 'h'] },
      text: {
        de: 'Die Ringe werden langsam weiter auseinandergezogen. Was passiert mit der Einschnürung in der Mitte?',
        zh: '把两个环慢慢拉开。中间收细的地方会怎样？',
        en: 'The rings are slowly pulled further apart. What happens to the waist in the middle?'
      },
      options: [
        { de: 'Sie wird dünner, bis die Haut schließlich reißt.', zh: '越来越细，最后肥皂膜破掉。', en: 'It gets thinner until the film finally tears.' },
        { de: 'Sie bleibt gleich, die Haut wird nur länger.', zh: '保持不变，只是膜变长。', en: 'It stays the same; the film just gets longer.' },
        { de: 'Sie wird dicker, bis die Haut ein gerades Rohr ist.', zh: '越来越粗，直到变成直圆筒。', en: 'It gets thicker until the film is a straight tube.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'rings', h: 0.5, locked: ['mode'] },
      text: {
        de: 'Ziehe die Ringe auseinander, bis die Haut reißt.',
        zh: '把两个环拉开，直到肥皂膜破掉。',
        en: 'Pull the rings apart until the film tears.'
      },
      goal: s => s.seen.includes('pop'),
      done: {
        de: 'Die Taille wird immer dünner. Bei h ≈ 1,33 R (Taille ≈ 0,55 R) gibt es keine eingeschnürte Haut mehr, die beide Ringe verbindet: Sie reißt, und in jedem Ring bleibt eine flache Scheibe. Mit „Neu eintauchen“ kannst du es noch einmal versuchen.',
        zh: '腰越来越细。到 h ≈ 1.33 R（腰 ≈ 0.55 R）时，再也没有能连接两个环的收细膜了：膜破掉，每个环里各留下一张平的圆膜。按"重新蘸一次"可以再试一遍。',
        en: 'The waist gets thinner and thinner. At h ≈ 1.33 R (waist ≈ 0.55 R) there is no longer a pinched film joining both rings: it tears, and a flat disc remains in each ring. With “Dip again” you can try once more.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Unter welchem Winkel treffen sich drei Seifenwände in einer Kante?', zh: '三面肥皂膜墙相交于一条棱时，夹角是多少？', en: 'At what angle do three soap walls meet along an edge?' },
          options: [{ de: '90°', zh: '90°', en: '90°' }, { de: '120°', zh: '120°', en: '120°' }, { de: '180°', zh: '180°', en: '180°' }],
          answer: 1,
          explain: { de: 'Drei gleich stark ziehende Wände sind nur im Gleichgewicht, wenn sie den Vollwinkel gleichmäßig teilen: 360° / 3 = 120°.', zh: '三面拉力一样大的墙，只有平分周角时才平衡：360° / 3 = 120°。', en: 'Three walls pulling equally hard are only in balance if they share the full angle evenly: 360° / 3 = 120°.' }
        },
        {
          q: { de: 'Vier Stifte stehen an den Ecken eines Rechtecks 20 cm × 10 cm. Wie lang ist das Netz der Seifenhaut?', zh: '四根小棍立在 20 cm × 10 cm 长方形的四个角上。肥皂膜网有多长？', en: 'Four pins stand at the corners of a 20 cm × 10 cm rectangle. How long is the soap-film network?' },
          options: [{ de: 'etwa 37,3 cm', zh: '约 37.3 cm', en: 'about 37.3 cm' }, { de: 'etwa 40 cm', zh: '约 40 cm', en: 'about 40 cm' }, { de: 'etwa 44,7 cm', zh: '约 44.7 cm', en: 'about 44.7 cm' }],
          answer: 0,
          explain: { de: 'Längere Seite + √3 · kürzere Seite = 20 + 17,3 = 37,3 cm. Drei Seiten wären 40 cm, die Diagonalen 44,7 cm.', zh: '长边 + √3 × 短边 = 20 + 17.3 = 37.3 cm。三条边是 40 cm，对角线是 44.7 cm。', en: 'Longer side + √3 · shorter side = 20 + 17.3 = 37.3 cm. Three sides would be 40 cm, the diagonals 44.7 cm.' }
        },
        {
          q: { de: 'Warum ist die Haut zwischen den Ringen in der Mitte eingeschnürt?', zh: '为什么两环之间的肥皂膜中间会收细？', en: 'Why is the film between the rings pinched in the middle?' },
          options: [{ de: 'Weil die Schwerkraft sie nach innen zieht.', zh: '因为重力把它往里拉。', en: 'Because gravity pulls it inwards.' }, { de: 'Weil sie so eine kleinere Fläche hat als ein gerades Rohr.', zh: '因为这样它的面积比直圆筒小。', en: 'Because that way it has a smaller area than a straight tube.' }, { de: 'Weil innen ein geringerer Luftdruck herrscht.', zh: '因为里面的气压更低。', en: 'Because the air pressure inside is lower.' }],
          answer: 1,
          explain: { de: 'Die Haut ist an beiden Enden offen, innen und außen ist derselbe Luftdruck. Sie zieht sich einfach so weit zusammen, wie die Ringe es zulassen: Jede kleine Verformung würde ihre Fläche vergrößern.', zh: '肥皂膜两端开口，里外气压相同。它只是在两个环允许的范围内尽量收缩：任何微小的变形都会使面积变大。', en: 'The film is open at both ends, so the air pressure is the same inside and outside. It simply pulls together as far as the rings allow: any small change of shape would make its area larger.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'pins', net: 'soap', w: 1.5, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Seifenhäute ziehen sich auf die kleinste Fläche zusammen ([[minimalflaeche]]).</li><li>Zwischen Platten: kürzestes Netz (Steiner-Baum), drei Wände treffen sich unter 120°.</li><li>Rechteck: Länge = längere Seite + √3 · kürzere Seite.</li><li>Zwischen zwei Ringen: eingeschnürte Haut (Katenoid); zieht man zu weit (h ≈ 1,33 R), reißt sie.</li></ul>',
        zh: '**小结**\n\n<ul><li>肥皂膜会收缩到面积最小（[[minimalflaeche]]）。</li><li>两板之间：最短的网（斯坦纳树），三面墙以 120° 相交。</li><li>长方形：总长 = 长边 + √3 × 短边。</li><li>两环之间：中间收细的膜（悬链面）；拉得太开（h ≈ 1.33 R）就会破。</li></ul>',
        en: '**Summary**\n\n<ul><li>Soap films pull together to the smallest area ([[minimalflaeche]]).</li><li>Between plates: the shortest network (Steiner tree); three walls meet at 120°.</li><li>Rectangle: length = longer side + √3 · shorter side.</li><li>Between two rings: a pinched film (catenoid); pulled too far (h ≈ 1.33 R), it tears.</li></ul>'
      }
    }
  ]
});
