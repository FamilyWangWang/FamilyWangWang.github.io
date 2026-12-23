/* Q-D05 · Atomspektren und Energieniveaus / 原子光谱与能级 / Atomic spectra and energy levels */
Lab.lesson({
  id: 'Q-D05',
  requires: ['sims/quantum.js', { src: 'sims/quantum3d.js', module: true }],
  sim: () => Sims.quantum3d({ mode: 'spectra', modes: ['spectra'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'spectra', modes: ['spectra'], lamp: 'white', lamps: ['white'], lam: 550, records: [], locked: ['lamp', 'lam', 'record'] },
      text: {
        de: 'Ein Spektroskop zerlegt Licht mit einem Gitter in seine Farben und zeigt sie auf einer Wellenlängenskala. Das Licht einer Glühlampe – ein heißer fester Körper – ergibt ein [[kontinuierliches_spektrum]]: alle Farben ohne Lücke.',
        zh: '分光镜用光栅把光分解成各种颜色，并在波长刻度上显示出来。白炽灯（一个炽热的固体）发出的光形成[[kontinuierliches_spektrum]]：所有颜色连成一片，没有间隙。',
        en: 'A spectroscope uses a grating to split light into its colours and shows them on a wavelength scale. The light of a light bulb – a hot solid – gives a [[kontinuierliches_spektrum]]: all colours without a gap.'
      }
    },
    {
      type: 'explain',
      sim: { lamps: ['white', 'na', 'hg', 'h'], locked: ['lam', 'record'] },
      text: {
        de: 'Sieh dir jetzt die Spektren von leuchtenden **Gasen** an (Knöpfe „Lampe“): Natrium, Quecksilber und Wasserstoff.\n\nLeuchtende Gase senden nur ganz bestimmte Wellenlängen aus: ein [[linienspektrum]]. Jedes Element hat seine eigenen Linien – wie einen Fingerabdruck. So weiß man, aus welchen Elementen Sterne bestehen.',
        zh: '现在来看发光**气体**的光谱（“灯”按钮）：钠、汞和氢。\n\n发光的气体只发出某些特定波长的光：[[linienspektrum]]。每种元素都有自己特有的谱线——就像指纹一样。人们就是这样知道恒星由哪些元素组成的。',
        en: 'Now look at the spectra of glowing **gases** (“Lamp” buttons): sodium, mercury and hydrogen.\n\nGlowing gases send out only very particular wavelengths: a [[linienspektrum]]. Every element has its own lines – like a fingerprint. This is how we know which elements stars are made of.'
      }
    },
    {
      type: 'task',
      sim: { lamp: 'h', lamps: ['h'], lam: 550, cols: ['lam', 'E'], locked: ['lamp'] },
      text: {
        de: 'Wasserstoff hat im sichtbaren Bereich vier Linien. Schiebe die Messmarke nacheinander auf **alle vier** und trage jede ein. Die Tabelle rechnet die Energie E = h · c / λ der Photonen aus.',
        zh: '氢在可见光区有四条谱线。依次把测量标记移到**全部四条**谱线上，每条都记录下来。表格会算出光子的能量 E = h · c / λ。',
        en: 'Hydrogen has four lines in the visible range. Move the mark onto **all four** in turn and record each one. The table works out the photon energy E = h · c / λ.'
      },
      goal: s => [656.3, 486.1, 434.0, 410.2].every(l => s.records.some(r => r.mode === 'spectra' && r.lamp === 'h' && r.line === l)),
      done: {
        de: '656,3 nm: 1,89 eV · 486,1 nm: 2,55 eV · 434,0 nm: 2,86 eV · 410,2 nm: 3,02 eV. Wasserstoffatome senden also nur Photonen mit ganz bestimmten Energien aus.',
        zh: '656.3 nm：1.89 eV · 486.1 nm：2.55 eV · 434.0 nm：2.86 eV · 410.2 nm：3.02 eV。所以氢原子只发出具有某些确定能量的光子。',
        en: '656.3 nm: 1.89 eV · 486.1 nm: 2.55 eV · 434.0 nm: 2.86 eV · 410.2 nm: 3.02 eV. So hydrogen atoms send out only photons with very particular energies.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['lamp'] },
      text: {
        de: 'Niels Bohr erklärte das 1913: Das Elektron im Atom kann nur bestimmte Energien haben, die Energieniveaus ([[energieniveau]]). Beim Wasserstoff gilt\n\n<span class="formula">E_n = −13,6 eV / n²     (n = 1, 2, 3, …)</span>\n\nn = 1 ist der [[grundzustand]] (−13,6 eV). Springt das Elektron von einem höheren Niveau E_m auf ein tieferes E_n, gibt das Atom genau die Differenz als ein Photon ab:\n\n<span class="formula">h · f = E_m − E_n</span>\n\nDie vier sichtbaren Linien entstehen bei Sprüngen von n = 3, 4, 5, 6 auf n = 2 ([[balmer_serie]]): z. B. E₃ − E₂ = −1,51 eV − (−3,40 eV) = 1,89 eV → 656 nm. Im Diagramm erscheinen die Übergänge zu den Linien, die du gemessen hast. Sprünge auf n = 1 liefern UV-Licht, das man mit dem Auge nicht sieht.',
        zh: '尼尔斯·玻尔在 1913 年解释了这一点：原子中的电子只能具有某些确定的能量，即[[energieniveau]]。对于氢原子：\n\n<span class="formula">E_n = −13.6 eV / n²     （n = 1, 2, 3, …）</span>\n\nn = 1 是[[grundzustand]]（−13.6 eV）。当电子从较高的能级 E_m 跃迁到较低的能级 E_n 时，原子正好以一个光子的形式放出两者的差：\n\n<span class="formula">h · f = E_m − E_n</span>\n\n四条可见光谱线是电子从 n = 3、4、5、6 跃迁到 n = 2 时产生的（[[balmer_serie]]）：例如 E₃ − E₂ = −1.51 eV − (−3.40 eV) = 1.89 eV → 656 nm。图中显示了与你测出的谱线对应的跃迁。跃迁到 n = 1 时发出的是紫外线，人眼看不见。',
        en: 'Niels Bohr explained this in 1913: the electron in the atom can only have certain energies, the energy levels ([[energieniveau]]). For hydrogen\n\n<span class="formula">E_n = −13.6 eV / n²     (n = 1, 2, 3, …)</span>\n\nn = 1 is the [[grundzustand]] (−13.6 eV). When the electron jumps from a higher level E_m to a lower one E_n, the atom gives off exactly the difference as one photon:\n\n<span class="formula">h · f = E_m − E_n</span>\n\nThe four visible lines come from jumps from n = 3, 4, 5, 6 down to n = 2 (the [[balmer_serie]]): e.g. E₃ − E₂ = −1.51 eV − (−3.40 eV) = 1.89 eV → 656 nm. The diagram shows the transitions for the lines you have measured. Jumps down to n = 1 give UV light, which the eye cannot see.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['lamp', 'lam', 'record'] },
      text: {
        de: 'Licht einer Glühlampe (kontinuierliches Spektrum) wird durch Natriumdampf geschickt, der viel kühler ist als der Glühdraht. Was sieht man im Spektroskop?',
        zh: '让白炽灯的光（连续光谱）穿过比灯丝冷得多的钠蒸气。在分光镜中会看到什么？',
        en: 'The light of a light bulb (continuous spectrum) is sent through sodium vapour that is much cooler than the filament. What do you see in the spectroscope?'
      },
      options: [
        { de: 'das bunte Spektrum mit einer dunklen Linie bei 589 nm', zh: '彩色光谱，在 589 nm 处有一条暗线', en: 'the colourful spectrum with a dark line at 589 nm' },
        { de: 'nur die gelbe Natriumlinie', zh: '只有黄色的钠谱线', en: 'only the yellow sodium line' },
        { de: 'das unveränderte bunte Spektrum', zh: '没有变化的彩色光谱', en: 'the unchanged colourful spectrum' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Natriumatome im Grundzustand können genau die Photonen **aufnehmen**, deren Energie zu einem Sprung nach oben passt – zum Beispiel die der gelben Linie, die sie selbst aussenden. Diese Photonen fehlen dann im durchgehenden Licht, und es entsteht eine dunkle Linie (Absorptionslinie). Die dunklen Linien im Sonnenspektrum (Fraunhofer-Linien) entstehen so in den kühleren äußeren Schichten der Sonne.\n\n**Zusammenfassung**\n\n<ul><li>Heiße feste Körper: kontinuierliches Spektrum. Leuchtende Gase: Linienspektrum, typisch für jedes Element.</li><li>Atome haben diskrete Energieniveaus; Wasserstoff: E_n = −13,6 eV / n².</li><li>Beim Übergang wird ein Photon mit h · f = E_m − E_n ausgesandt oder absorbiert.</li></ul>',
        zh: '处于基态的钠原子正好能**吸收**能量对应一次向上跃迁的光子——例如它们自己也会发出的黄色谱线的光子。于是透过的光中缺少了这些光子，形成一条暗线（吸收谱线）。太阳光谱中的暗线（夫琅禾费谱线）就是这样在太阳较冷的外层中产生的。\n\n**小结**\n\n<ul><li>炽热的固体：连续光谱。发光的气体：线状光谱，每种元素各不相同。</li><li>原子具有分立的能级；氢：E_n = −13.6 eV / n²。</li><li>跃迁时发射或吸收一个光子，h · f = E_m − E_n。</li></ul>',
        en: 'Sodium atoms in the ground state can **absorb** exactly those photons whose energy fits a jump upwards – for example those of the yellow line that they send out themselves. These photons are then missing from the light passing through, and a dark line appears (absorption line). The dark lines in the solar spectrum (Fraunhofer lines) arise like this in the cooler outer layers of the Sun.\n\n**Summary**\n\n<ul><li>Hot solids: continuous spectrum. Glowing gases: line spectrum, typical of each element.</li><li>Atoms have discrete energy levels; hydrogen: E_n = −13.6 eV / n².</li><li>In a transition, a photon with h · f = E_m − E_n is emitted or absorbed.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Wasserstoffatom springt von n = 4 auf n = 2. Welche Energie hat das ausgesandte Photon?', zh: '一个氢原子从 n = 4 跃迁到 n = 2。发出的光子能量是多少？', en: 'A hydrogen atom jumps from n = 4 to n = 2. What energy does the emitted photon have?' },
          options: [{ de: 'etwa 2,55 eV', zh: '约 2.55 eV', en: 'about 2.55 eV' }, { de: 'etwa 0,85 eV', zh: '约 0.85 eV', en: 'about 0.85 eV' }, { de: 'etwa 3,40 eV', zh: '约 3.40 eV', en: 'about 3.40 eV' }],
          answer: 0,
          explain: { de: 'E₄ − E₂ = −0,85 eV − (−3,40 eV) = 2,55 eV (blaugrüne Linie, 486 nm).', zh: 'E₄ − E₂ = −0.85 eV − (−3.40 eV) = 2.55 eV（蓝绿色谱线，486 nm）。', en: 'E₄ − E₂ = −0.85 eV − (−3.40 eV) = 2.55 eV (blue-green line, 486 nm).' }
        },
        {
          q: { de: 'Warum sendet Wasserstoffgas nur Licht bestimmter Wellenlängen aus?', zh: '为什么氢气只发出某些特定波长的光？', en: 'Why does hydrogen gas send out light of only particular wavelengths?' },
          options: [{ de: 'Das Elektron kann nur bestimmte Energien haben; Photonen tragen genau die Differenz zweier Niveaus.', zh: '电子只能具有某些特定的能量；光子携带的正好是两个能级之差。', en: 'The electron can have only particular energies; photons carry exactly the difference between two levels.' }, { de: 'Das Gas filtert alle anderen Farben heraus.', zh: '气体把其他颜色都滤掉了。', en: 'The gas filters out all the other colours.' }, { de: 'Das Spektroskop ist zu ungenau.', zh: '分光镜不够精确。', en: 'The spectroscope is not accurate enough.' }],
          answer: 0,
          explain: { de: 'Nach Bohr hat das Elektron nur bestimmte Energien E_n = −13,6 eV / n². Ein Photon trägt genau die Differenz zweier Niveaus, h · f = E_m − E_n – deshalb nur bestimmte Wellenlängen, zum Beispiel 656 nm beim Sprung von n = 3 auf n = 2.', zh: '根据玻尔理论，电子只能具有特定的能量 E_n = −13.6 eV / n²。光子恰好带走两个能级之差 h · f = E_m − E_n——所以只有特定的波长，例如从 n = 3 跃迁到 n = 2 时的 656 nm。', en: 'According to Bohr, the electron can only have certain energies E_n = −13.6 eV / n². A photon carries exactly the difference between two levels, h · f = E_m − E_n – hence only certain wavelengths, for example 656 nm for the jump from n = 3 to n = 2.' }
        },
        {
          q: { de: 'Welches Spektrum liefert der glühende Draht einer Glühlampe?', zh: '白炽灯中炽热的灯丝发出什么样的光谱？', en: 'What spectrum does the glowing filament of a light bulb give?' },
          options: [{ de: 'ein kontinuierliches Spektrum', zh: '连续光谱', en: 'a continuous spectrum' }, { de: 'ein Linienspektrum', zh: '线状光谱', en: 'a line spectrum' }, { de: 'gar kein sichtbares Licht', zh: '根本没有可见光', en: 'no visible light at all' }],
          answer: 0,
          explain: { de: 'Der Glühdraht ist ein heißer fester Körper: Er sendet alle Farben ohne Lücke aus. Linienspektren kommen von leuchtenden Gasen.', zh: '灯丝是炽热的固体：它发出所有颜色的光，中间没有间断。线状光谱来自发光的气体。', en: 'The filament is a hot solid: it emits all colours without gaps. Line spectra come from glowing gases.' }
        }
      ]
    }
  ]
});
