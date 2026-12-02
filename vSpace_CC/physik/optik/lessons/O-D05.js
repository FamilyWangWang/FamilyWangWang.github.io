/* O-D05 · Polarisation / 偏振 / Polarisation */
Lab.lesson({
  id: 'O-D05',
  requires: ['sims/polar.js', { src: 'sims/polar3d.js', module: true }],
  sim: () => Sims.polar3d({ mode: 'filters', modes: ['filters'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'filters', modes: ['filters'], a1: 0, a2: 0, a3: 45, p2: false, p3: false, reset: true, records: [], locked: ['a1', 'a2', 'a3', 'p2', 'p3', 'record'] },
      text: {
        de: 'Licht ist eine elektromagnetische Welle, und zwar eine [[transversalwelle]]: Das elektrische Feld schwingt **quer** zur Ausbreitungsrichtung. Bei einer Glühlampe kommen Wellen mit allen möglichen Schwingungsrichtungen durcheinander (Symbol: Stern) – das Licht ist unpolarisiert.\n\nEin [[polarisationsfilter]] lässt nur den Anteil durch, der in Richtung seiner Durchlassachse (gelbe Linie) schwingt. Danach schwingt das Licht nur noch in einer Richtung: Es ist linear polarisiert ([[polarisation]]). Unsere Filter sind ideal: Sie lassen den passenden Anteil vollständig durch.',
        zh: '光是一种电磁波，而且是[[transversalwelle]]：电场在**垂直于**传播方向的方向上振动。白炽灯发出的光中，各种振动方向的波杂乱地混在一起（符号：星形）——这种光是非偏振光。\n\n[[polarisationsfilter]]只让沿其透振方向（黄线）振动的那部分光通过。之后，光只在一个方向上振动：它变成了线偏振光（[[polarisation]]）。我们的偏振片是理想的：它们让相应的分量全部通过。',
        en: 'Light is an electromagnetic wave, and a [[transversalwelle]] at that: the electric field oscillates **across** the direction of travel. In the light of a bulb, waves with all possible directions of oscillation are mixed up (symbol: star) – the light is unpolarised.\n\nA [[polarisationsfilter]] lets through only the part that oscillates along its transmission axis (yellow line). After it, the light oscillates in one direction only: it is linearly polarised ([[polarisation]]). Our filters are ideal: they let the matching part through completely.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['p2', 'p3', 'record'] },
      text: {
        de: 'Drehe den Polarisator P1 (nur er steht im Lichtweg) und beobachte den Lichtmesser.',
        zh: '转动起偏器 P1（光路中只有它），观察光强计的示数。',
        en: 'Turn the polariser P1 (it is the only filter in the light path) and watch the light meter.'
      },
      goal: s => s.seen.includes('single'),
      done: {
        de: 'Immer 50 %, egal wie P1 steht: Im unpolarisierten Licht sind alle Schwingungsrichtungen gleich stark vertreten. Mit dem Auge kann man Polarisation nicht sehen.',
        zh: '不管 P1 转到什么位置，示数总是 50 %：非偏振光中各个振动方向的强度都相同。人眼看不出光是否偏振。',
        en: 'Always 50 %, however P1 is turned: in unpolarised light all directions of oscillation are equally strong. The eye cannot see polarisation.'
      }
    },
    {
      type: 'predict',
      sim: { a1: 0, a2: 90, p2: true, locked: ['a1', 'a2', 'a3', 'p2', 'p3', 'record'] },
      text: {
        de: 'Hinter P1 (0°) kommt ein zweites Filter, der Analysator P2, mit der Durchlassachse **quer** dazu (90°). Was zeigt der Lichtmesser?',
        zh: '在 P1（0°）后面再放第二个偏振片——检偏器 P2，它的透振方向与 P1 **垂直**（90°）。光强计示数是多少？',
        en: 'Behind P1 (0°) comes a second filter, the analyser P2, with its transmission axis **across** it (90°). What does the light meter show?'
      },
      options: [
        { de: '0 % – es ist dunkel', zh: '0 %——一片黑暗', en: '0 % – it is dark' },
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '50 % – wie vorher', zh: '50 %——和之前一样', en: '50 % – as before' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], cols: ['a1', 'a2', 'd', 'I', 'cos'], locked: ['a1', 'p2', 'p3'] },
      text: {
        de: 'Gekreuzte Filter lassen kein Licht durch. Drehe nun P2 und trage die Helligkeit bei **0°, 30°, 60° und 90°** ein (P1 bleibt bei 0°).',
        zh: '正交的偏振片不让光通过。现在转动 P2，分别记录 **0°、30°、60° 和 90°** 时的光强（P1 保持 0°）。',
        en: 'Crossed filters let no light through. Now turn P2 and record the brightness at **0°, 30°, 60° and 90°** (P1 stays at 0°).'
      },
      goal: s => [0, 30, 60, 90].every(a => s.records.some(r => r.mode === 'filters' && r.p2 && !r.p3 && r.a1 === 0 && r.a2 === a)),
      done: {
        de: '50 %, 37,5 %, 12,5 %, 0 %. Der Analysator lässt nur die Komponente der Schwingung entlang seiner Achse durch: Die Amplitude wird mit cos Δ multipliziert, die Intensität mit cos² Δ ([[malus_gesetz]]):\n\n<span class="formula">I = I₀ · cos² Δ</span>',
        zh: '50 %、37.5 %、12.5 %、0 %。检偏器只让振动在其透振方向上的分量通过：振幅乘以 cos Δ，光强乘以 cos² Δ（[[malus_gesetz]]）：\n\n<span class="formula">I = I₀ · cos² Δ</span>',
        en: '50 %, 37.5 %, 12.5 %, 0 %. The analyser lets through only the component of the oscillation along its axis: the amplitude is multiplied by cos Δ, the intensity by cos² Δ ([[malus_gesetz]]):\n\n<span class="formula">I = I₀ · cos² Δ</span>'
      }
    },
    {
      type: 'predict',
      sim: { a1: 0, a2: 90, a3: 45, p2: true, p3: false, locked: ['a1', 'a2', 'a3', 'p2', 'p3', 'record'] },
      text: {
        de: 'P1 bei 0° und P2 bei 90° – es ist dunkel. Jetzt schiebt man **zwischen** die beiden ein drittes Filter P3 mit der Achse bei 45°. Was zeigt der Lichtmesser?',
        zh: 'P1 在 0°，P2 在 90°——没有光。现在在两者**之间**插入第三个偏振片 P3，透振方向为 45°。光强计示数是多少？',
        en: 'P1 at 0° and P2 at 90° – it is dark. Now a third filter P3 with its axis at 45° is slid **between** the two. What does the light meter show?'
      },
      options: [
        { de: '12,5 % – es wird wieder hell', zh: '12.5 %——又有光了', en: '12.5 % – it gets bright again' },
        { de: '0 % – noch ein Filter kann nur noch mehr Licht wegnehmen', zh: '0 %——多一个偏振片只会挡掉更多的光', en: '0 % – another filter can only take away more light' },
        { de: '50 %', zh: '50 %', en: '50 %' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['a1', 'a3', 'a2', 'I'], locked: ['a1', 'a2', 'p2'] },
      text: {
        de: 'Prüfe es: Setze P3 ein (45°) und trage den Wert ein.',
        zh: '检验一下：放入 P3（45°），并记录。',
        en: 'Check it: insert P3 (45°) and record the value.'
      },
      goal: s => s.records.some(r => r.p2 && r.p3 && r.a1 === 0 && r.a2 === 90 && r.a3 === 45),
      done: {
        de: '12,5 % = 50 % · cos²45° · cos²45°. Das mittlere Filter dreht die Schwingungsrichtung auf 45°; davon kann P2 wieder einen Teil durchlassen. Ein schöner Beweis dafür, dass Filter das Licht nicht einfach „durchsieben“, sondern seine Schwingung zerlegen.',
        zh: '12.5 % = 50 % × cos²45° × cos²45°。中间的偏振片把振动方向转到 45°；P2 又能让其中一部分通过。这很好地说明了偏振片并不是简单地“筛”光，而是把光的振动分解了。',
        en: '12.5 % = 50 % × cos²45° × cos²45°. The middle filter turns the direction of oscillation to 45°; P2 can let part of that through again. A nice proof that filters do not simply “sieve” the light but split up its oscillation.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'brewster', modes: ['brewster'], phi: 30, beta: 0, records: [], cols: ['phi', 'beta', 'I'], locked: ['beta'] },
      text: {
        de: 'Polarisiertes Licht entsteht auch bei der Reflexion. Das Lampenlicht fällt unter dem Winkel φ auf eine Glasplatte (n = 1,50); der Analysator vor dem Lichtmesser steht bei β = 0° (Achse in der Einfallsebene). Suche den Einfallswinkel, bei dem das reflektierte Licht fast **vollständig ausgelöscht** wird (unter 0,1 %), und trage ihn ein.',
        zh: '反射也能产生偏振光。灯光以角度 φ 照射到一块玻璃板上（n = 1.50）；光强计前的检偏器位于 β = 0°（透振方向在入射面内）。找出使反射光几乎**完全消失**（低于 0.1 %）的入射角，并记录。',
        en: 'Polarised light is also produced by reflection. The lamp light falls at the angle φ on a glass plate (n = 1.50); the analyser in front of the light meter is at β = 0° (axis in the plane of incidence). Find the angle of incidence at which the reflected light is almost **completely extinguished** (below 0.1 %), and record it.'
      },
      goal: s => s.records.some(r => r.mode === 'brewster' && r.beta === 0 && r.I < 0.1),
      done: {
        de: 'Bei etwa 56° verschwindet das Licht: Dort ist das reflektierte Licht vollständig polarisiert – es schwingt nur senkrecht zur Einfallsebene. Das ist der [[brewster_winkel]]:\n\n<span class="formula">tan φ_B = n   →   φ_B = 56,3° für n = 1,50</span>\n\nAuch das Licht, das von Wasser oder nassen Straßen gespiegelt wird, ist weitgehend waagerecht polarisiert. Polarisierende Sonnenbrillen haben eine senkrechte Durchlassachse und schlucken diese Blendung.',
        zh: '在约 56° 时光消失了：这时反射光是完全偏振的——它只在垂直于入射面的方向上振动。这就是[[brewster_winkel]]：\n\n<span class="formula">tan φ_B = n   →   n = 1.50 时 φ_B = 56.3°</span>\n\n从水面或湿路面反射的光也大部分是水平偏振的。偏振太阳镜的透振方向是竖直的，能吸收这种眩光。',
        en: 'At about 56° the light disappears: there the reflected light is completely polarised – it oscillates only at right angles to the plane of incidence. This is the [[brewster_winkel]]:\n\n<span class="formula">tan φ_B = n   →   φ_B = 56.3° for n = 1.50</span>\n\nLight reflected by water or wet roads is also largely horizontally polarised. Polarising sunglasses have a vertical transmission axis and swallow this glare.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Nur eine [[transversalwelle]] kann man polarisieren – dass Licht polarisierbar ist, zeigt: Licht ist eine Transversalwelle.</li><li>Ein Polarisationsfilter lässt die Hälfte des unpolarisierten Lichts durch.</li><li>[[malus_gesetz]]: I = I₀ · cos² Δ; gekreuzte Filter sperren das Licht.</li><li>Reflexion unter dem [[brewster_winkel]] (tan φ_B = n) liefert vollständig polarisiertes Licht.</li><li>Anwendungen: Sonnenbrillen, Fotofilter, LCD-Bildschirme, 3D-Kino.</li></ul>',
        zh: '**小结**\n\n<ul><li>只有[[transversalwelle]]才能偏振——光能偏振，说明光是横波。</li><li>偏振片让非偏振光的一半通过。</li><li>[[malus_gesetz]]：I = I₀ · cos² Δ；正交的偏振片挡住光。</li><li>以[[brewster_winkel]]（tan φ_B = n）入射时，反射光是完全偏振光。</li><li>应用：太阳镜、摄影滤镜、液晶显示屏、3D 电影。</li></ul>',
        en: '**Summary**\n\n<ul><li>Only a [[transversalwelle]] can be polarised – the fact that light can be polarised shows: light is a transverse wave.</li><li>A polarising filter lets through half of unpolarised light.</li><li>[[malus_gesetz]]: I = I₀ · cos² Δ; crossed filters block the light.</li><li>Reflection at the [[brewster_winkel]] (tan φ_B = n) gives completely polarised light.</li><li>Uses: sunglasses, photo filters, LCD screens, 3D cinema.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Kann man Schallwellen in Luft polarisieren?', zh: '空气中的声波能偏振吗？', en: 'Can sound waves in air be polarised?' },
          options: [{ de: 'Nein – Schall in Luft ist eine Longitudinalwelle.', zh: '不能——空气中的声波是纵波。', en: 'No – sound in air is a longitudinal wave.' }, { de: 'Ja, mit einem dicken Filter.', zh: '能，用很厚的偏振片。', en: 'Yes, with a thick filter.' }, { de: 'Ja, aber nur hohe Töne.', zh: '能，但只有高音可以。', en: 'Yes, but only high notes.' }],
          answer: 0,
          explain: { de: 'Polarisieren kann man nur Transversalwellen, die quer zur Ausbreitungsrichtung schwingen. Schall in Luft ist eine Longitudinalwelle: Die Luft schwingt in Ausbreitungsrichtung hin und her, eine Querrichtung gibt es nicht.', zh: '只有横波（振动方向与传播方向垂直）才能被偏振。空气中的声波是纵波：空气沿传播方向来回振动，不存在横向的振动方向。', en: 'Only transverse waves, which oscillate across the direction of travel, can be polarised. Sound in air is a longitudinal wave: the air oscillates back and forth along the direction of travel, so there is no transverse direction.' }
        },
        {
          q: { de: 'Unpolarisiertes Licht (100 %) geht durch zwei ideale Polarisationsfilter, deren Achsen 60° gegeneinander verdreht sind. Wie viel kommt hinter dem zweiten an?', zh: '非偏振光（100 %）通过两个理想偏振片，两者透振方向的夹角为 60°。通过第二个偏振片后剩下多少？', en: 'Unpolarised light (100 %) passes through two ideal polarising filters whose axes are at 60° to each other. How much arrives behind the second?' },
          options: [{ de: '12,5 %', zh: '12.5 %', en: '12.5 %' }, { de: '25 %', zh: '25 %', en: '25 %' }, { de: '50 %', zh: '50 %', en: '50 %' }],
          answer: 0,
          explain: { de: '100 % · ½ · cos²60° = 50 % · 0,25 = 12,5 %.', zh: '100 % × ½ × cos²60° = 50 % × 0.25 = 12.5 %。', en: '100 % × ½ × cos²60° = 50 % × 0.25 = 12.5 %.' }
        },
        {
          q: { de: 'Warum mindern polarisierende Sonnenbrillen die Blendung durch eine nasse Straße stärker als gewöhnliche, gleich dunkle Sonnenbrillen?', zh: '为什么偏振太阳镜比同样深色的普通太阳镜更能减弱湿路面的眩光？', en: 'Why do polarising sunglasses reduce the glare from a wet road more than ordinary sunglasses of the same darkness?' },
          options: [{ de: 'Das gespiegelte Licht ist weitgehend waagerecht polarisiert; die Brille lässt nur senkrecht schwingendes Licht durch.', zh: '反射光大部分是水平偏振的；眼镜只让竖直方向振动的光通过。', en: 'The reflected light is largely horizontally polarised; the glasses let through only vertically oscillating light.' }, { de: 'Sie lassen weniger Licht aller Richtungen durch.', zh: '它们让各个方向振动的光都少通过一些。', en: 'They let through less light of all directions.' }, { de: 'Die Brille spiegelt das ganze Licht zurück.', zh: '眼镜把所有的光都反射回去。', en: 'The glasses reflect all the light back.' }],
          answer: 0,
          explain: { de: 'Licht, das an Wasser oder einer nassen Straße gespiegelt wird, schwingt weitgehend waagerecht. Die Polarisationsfilter der Brille lassen nur senkrecht schwingendes Licht durch und halten den Großteil des Spiegellichts zurück. Eine gewöhnliche Sonnenbrille dunkelt alles gleich stark ab.', zh: '从水面或潮湿路面反射的光大部分沿水平方向振动。偏光眼镜的偏振片只让竖直方向振动的光通过，挡住了大部分反射光。普通墨镜只是让所有的光同样变暗。', en: 'Light reflected from water or a wet road oscillates largely horizontally. The polarising filters of the glasses only let through light oscillating vertically and hold back most of the reflected light. Ordinary sunglasses darken everything equally.' }
        }
      ]
    }
  ]
});
