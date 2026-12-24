/* C-D20 · Konjugierte Doppelbindungen und Farbe / 共轭双键与颜色 / Conjugated double bonds and colour */
Lab.lesson({
  id: 'C-D20',
  requires: [{ src: 'sims/conj3d.js', module: true }],
  sim: () => Sims.conj3d({ mol: 'eth' }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'eth', reset: true, locked: ['mol'] },
      text: {
        de: 'Ein Stoff erscheint farbig, wenn er einen Teil des sichtbaren Lichts (400–750 nm) **absorbiert**. Wir sehen dann die **Komplementärfarbe** des absorbierten Lichts.\n\nBei der Absorption hebt ein Lichtquant ein Elektron auf ein höheres Energieniveau. In organischen Molekülen sind das meist die **π-Elektronen** der Doppelbindungen (blaue Wolken). Das Photon muss genau die Energie ΔE zwischen dem höchsten besetzten und dem niedrigsten unbesetzten Niveau liefern:\n\n<span class="formula">ΔE = h · c / λ</span>\n\nEthen absorbiert bei 171 nm – im UV. Es ist farblos.',
        zh: '物质吸收一部分可见光（400–750 nm）时，就会显出颜色。我们看到的是被吸收光的**互补色**。\n\n吸收时，一个光子把一个电子激发到更高的能级。在有机分子中，这通常是双键中的 **π 电子**（蓝色电子云）。光子必须恰好提供最高占据能级与最低空能级之间的能量差 ΔE：\n\n<span class="formula">ΔE = h · c / λ</span>\n\n乙烯在 171 nm 处吸收——位于紫外区。它是无色的。',
        en: 'A substance looks coloured when it **absorbs** part of visible light (400–750 nm). We then see the **complementary colour** of the absorbed light.\n\nIn absorption a light quantum lifts an electron to a higher energy level. In organic molecules these are usually the **π electrons** of the double bonds (blue clouds). The photon must supply exactly the energy ΔE between the highest occupied and the lowest unoccupied level:\n\n<span class="formula">ΔE = h · c / λ</span>\n\nEthene absorbs at 171 nm – in the UV. It is colourless.'
      }
    },
    {
      type: 'task',
      sim: { mol: 'eth', locked: [] },
      text: {
        de: 'Vergleiche Ethen, Butadien und Hexatrien. In Butadien und Hexatrien wechseln sich Doppel- und Einfachbindungen ab: Die Doppelbindungen sind **konjugiert**.',
        zh: '比较乙烯、丁二烯和己三烯。在丁二烯和己三烯中，双键和单键交替排列：双键是**共轭**的。',
        en: 'Compare ethene, butadiene and hexatriene. In butadiene and hexatriene double and single bonds alternate: the double bonds are **conjugated**.'
      },
      goal: s => ['eth', 'but', 'hex'].every(m => s.seen.includes('mol:' + m)),
      done: {
        de: 'Bei konjugierten Doppelbindungen verschmelzen die π-Wolken zu einer gemeinsamen Wolke über das ganze System. Die π-Elektronen sind **delokalisiert**.\n\nJe länger das konjugierte System, desto dichter liegen die Energieniveaus, desto kleiner ist ΔE und desto größer ist die Wellenlänge: 171 nm → 217 nm → 258 nm.',
        zh: '在共轭双键中，各个 π 电子云融合成覆盖整个体系的一团电子云。π 电子是**离域**的。\n\n共轭体系越长，能级越密集，ΔE 越小，吸收波长越长：171 nm → 217 nm → 258 nm。',
        en: 'With conjugated double bonds the π clouds merge into one shared cloud over the whole system. The π electrons are **delocalised**.\n\nThe longer the conjugated system, the closer the energy levels, the smaller ΔE and the longer the wavelength: 171 nm → 217 nm → 258 nm.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'iso', hideL: true, locked: ['mol'] },
      text: {
        de: 'Hexa-1,5-dien (CH₂=CH–CH₂–CH₂–CH=CH₂) hat ebenfalls zwei Doppelbindungen, aber sie sind durch zwei CH₂-Gruppen getrennt. Wo liegt sein Absorptionsmaximum?',
        zh: '1,5-己二烯（CH₂=CH–CH₂–CH₂–CH=CH₂）也有两个双键，但它们被两个 CH₂ 基团隔开。它的最大吸收波长在哪里？',
        en: 'Hexa-1,5-diene (CH₂=CH–CH₂–CH₂–CH=CH₂) also has two double bonds, but they are separated by two CH₂ groups. Where is its absorption maximum?'
      },
      options: [
        { de: 'etwa wie beim Ethen, unter 200 nm', zh: '与乙烯差不多，低于 200 nm', en: 'about the same as ethene, below 200 nm' },
        { de: 'etwa wie beim Butadien, bei 217 nm', zh: '与丁二烯差不多，约 217 nm', en: 'about the same as butadiene, at 217 nm' },
        { de: 'im sichtbaren Bereich', zh: '在可见光区', en: 'in the visible range' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mol: 'but', locked: [] },
      text: {
        de: 'Sieh dir die Messwerte von Hexa-1,5-dien an und vergleiche mit Butadien.',
        zh: '查看 1,5-己二烯的测量值，并与丁二烯比较。',
        en: 'Look at the measured values for hexa-1,5-diene and compare with butadiene.'
      },
      goal: s => s.seen.includes('mol:iso'),
      done: {
        de: 'Hexa-1,5-dien absorbiert bei 178 nm – fast wie Ethen. Die sp³-C-Atome der CH₂-Gruppen unterbrechen die π-Wolke: Es entstehen zwei **isolierte** Doppelbindungen, jede verhält sich wie ein einzelnes Ethen. Entscheidend für die Farbe ist also nicht die Zahl der Doppelbindungen, sondern die **Länge des konjugierten Systems**.',
        zh: '1,5-己二烯在 178 nm 处吸收——几乎与乙烯相同。CH₂ 基团的 sp³ C 原子把 π 电子云隔断了：形成两个**孤立**的双键，每个都像单独的乙烯一样。所以决定颜色的不是双键的数目，而是**共轭体系的长度**。',
        en: 'Hexa-1,5-diene absorbs at 178 nm – almost like ethene. The sp³ C atoms of the CH₂ groups interrupt the π cloud: there are two **isolated** double bonds, each behaving like a single ethene. So what decides the colour is not the number of double bonds but the **length of the conjugated system**.'
      }
    },
    {
      type: 'task',
      sim: { mol: 'hex', locked: [] },
      text: {
        de: 'Betrachte β-Carotin, den Farbstoff der Karotte. Es hat 11 konjugierte Doppelbindungen.',
        zh: '观察 β-胡萝卜素——胡萝卜中的色素。它有 11 个共轭双键。',
        en: 'Look at β-carotene, the pigment of carrots. It has 11 conjugated double bonds.'
      },
      goal: s => s.seen.includes('mol:car'),
      done: {
        de: 'Mit 11 konjugierten Doppelbindungen liegt das Absorptionsmaximum bei etwa 450 nm, im sichtbaren Bereich. β-Carotin absorbiert blaues (bis blaugrünes) Licht und erscheint deshalb **orange**.\n\nAb etwa 7–8 konjugierten Doppelbindungen sind Polyene farbig. Viele Naturfarbstoffe sind so gebaut, zum Beispiel Lycopin (Tomate, rot). Auch das Retinal im Sehpurpur des Auges ist ein Polyen; dort verschiebt zusätzlich das Protein die Absorption ins Sichtbare.',
        zh: '有 11 个共轭双键时，最大吸收波长约为 450 nm，位于可见光区。β-胡萝卜素吸收蓝光（到蓝绿光），因此呈**橙色**。\n\n大约从 7–8 个共轭双键起，多烯就有颜色了。许多天然色素都是这样的结构，例如番茄红素（番茄，红色）。眼睛视紫红质中的视黄醛也是多烯；那里还有蛋白质把吸收进一步移到可见光区。',
        en: 'With 11 conjugated double bonds the absorption maximum lies at about 450 nm, in the visible range. β-carotene absorbs blue (to blue-green) light and therefore looks **orange**.\n\nFrom about 7–8 conjugated double bonds on, polyenes are coloured. Many natural pigments are built like this, for example lycopene (tomato, red). The retinal in the visual purple of the eye is a polyene too; there the protein additionally shifts the absorption into the visible range.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'car', locked: [] },
      text: {
        de: '**Elektronengas-Modell:** Die delokalisierten π-Elektronen bewegen sich frei entlang des konjugierten Systems, wie Teilchen in einem eindimensionalen Kasten der Länge L. Die erlaubten Energien sind\n\n<span class="formula">Eₙ = n² · h² / (8 · m · L²)</span>\n\nJedes Niveau nimmt zwei Elektronen auf. Mit wachsendem L rücken die Niveaus zusammen (∝ 1/L²), und ΔE wird kleiner: Die Absorption verschiebt sich zu größeren Wellenlängen.\n\nFür lange Polyene liefert dieses einfache Modell zu große Wellenlängen, weil sich Doppel- und Einfachbindungen in der Länge unterscheiden. Den Trend gibt es aber richtig wieder.',
        zh: '**电子气模型：**离域的 π 电子沿着共轭体系自由运动，就像长度为 L 的一维势箱中的粒子。允许的能量为\n\n<span class="formula">Eₙ = n² · h² / (8 · m · L²)</span>\n\n每个能级容纳两个电子。L 增大时，能级靠拢（∝ 1/L²），ΔE 变小：吸收移向更长的波长。\n\n对于很长的多烯，这个简单模型给出的波长偏大，因为双键和单键的长度不同。但它正确地反映了变化趋势。',
        en: '**Free-electron model:** the delocalised π electrons move freely along the conjugated system, like particles in a one-dimensional box of length L. The allowed energies are\n\n<span class="formula">Eₙ = n² · h² / (8 · m · L²)</span>\n\nEach level holds two electrons. As L grows, the levels move closer together (∝ 1/L²) and ΔE gets smaller: the absorption shifts to longer wavelengths.\n\nFor long polyenes this simple model gives wavelengths that are too long, because double and single bonds differ in length. But it gets the trend right.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Farbstoff absorbiert grünes Licht (etwa 530 nm). Welche Farbe hat er?', zh: '某染料吸收绿光（约 530 nm）。它呈什么颜色？', en: 'A dye absorbs green light (about 530 nm). What colour is it?' },
          options: [{ de: 'purpur (rotviolett)', zh: '紫红色', en: 'purple (red-violet)' }, { de: 'grün', zh: '绿色', en: 'green' }, { de: 'farblos', zh: '无色', en: 'colourless' }],
          answer: 0,
          explain: { de: 'Wir sehen die Komplementärfarbe des absorbierten Lichts. Die Komplementärfarbe von Grün ist Purpur.', zh: '我们看到的是被吸收光的互补色。绿色的互补色是紫红色。', en: 'We see the complementary colour of the absorbed light. The complement of green is purple.' }
        },
        {
          q: { de: 'Welche Verbindung absorbiert bei der größten Wellenlänge?', zh: '哪种化合物的吸收波长最长？', en: 'Which compound absorbs at the longest wavelength?' },
          options: [{ de: 'Octa-1,3,5,7-tetraen (4 konjugierte C=C)', zh: '1,3,5,7-辛四烯（4 个共轭 C=C）', en: 'octa-1,3,5,7-tetraene (4 conjugated C=C)' }, { de: 'Hexa-1,3,5-trien', zh: '1,3,5-己三烯', en: 'hexa-1,3,5-triene' }, { de: 'Octa-1,7-dien (2 isolierte C=C)', zh: '1,7-辛二烯（2 个孤立 C=C）', en: 'octa-1,7-diene (2 isolated C=C)' }],
          answer: 0,
          explain: { de: 'Entscheidend ist die Länge des konjugierten Systems: 4 konjugierte Doppelbindungen > 3 > isolierte Doppelbindungen.', zh: '起决定作用的是共轭体系的长度：4 个共轭双键 > 3 个 > 孤立双键。', en: 'What matters is the length of the conjugated system: 4 conjugated double bonds > 3 > isolated double bonds.' }
        },
        {
          q: { de: 'Warum ist Butadien farblos, obwohl es konjugierte Doppelbindungen hat?', zh: '丁二烯有共轭双键，为什么仍是无色的？', en: 'Why is butadiene colourless although it has conjugated double bonds?' },
          options: [{ de: 'Sein konjugiertes System ist zu kurz; es absorbiert nur UV-Licht (217 nm).', zh: '它的共轭体系太短；只吸收紫外光（217 nm）。', en: 'Its conjugated system is too short; it absorbs only UV light (217 nm).' }, { de: 'Es absorbiert alle sichtbaren Wellenlängen.', zh: '它吸收所有可见光波长。', en: 'It absorbs all visible wavelengths.' }, { de: 'Es hat keine π-Elektronen.', zh: '它没有 π 电子。', en: 'It has no π electrons.' }],
          answer: 0,
          explain: { de: 'Für sichtbares Licht ist ΔE von Butadien zu groß. Erst längere konjugierte Systeme absorbieren über 400 nm.', zh: '丁二烯的 ΔE 对可见光来说太大了。只有更长的共轭体系才能吸收 400 nm 以上的光。', en: 'Butadiene’s ΔE is too large for visible light. Only longer conjugated systems absorb above 400 nm.' }
        }
      ]
    }
  ]
});
