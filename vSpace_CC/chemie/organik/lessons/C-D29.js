/* C-D29 · Azofarbstoffe: Farbe nach Plan / 偶氮染料：按计划设计颜色 / Azo dyes: colour by design */
Lab.lesson({
  id: 'C-D29',
  requires: [{ src: 'sims/kunststoff3d.js', module: true }],
  sim: () => Sims.kunststoff3d({ mode: 'azo' }),
  steps: [
    {
      type: 'explain',
      sim: { kuppl: false, don: 'nme2', akz: 'h', reset: true, locked: ['kuppl', 'don', 'akz'] },
      text: {
        de: 'Im Becher sind zwei farblose Stoffe. Links im Bild ein Benzolring mit der Gruppe –N₂⁺, ein **Diazonium-Ion**. Man stellt es bei 0 bis 5 °C aus Anilin her ([[diazotierung]]). Rechts ein zweiter Benzolring mit einer Gruppe, die Elektronen in den Ring schiebt.\n\nBeide absorbieren nur ultraviolettes Licht.',
        zh: '烧杯里有两种无色的物质。图左边是一个带 –N₂⁺ 基团的苯环，叫**重氮离子**，是在 0 到 5 °C 下由苯胺制得的（[[diazotierung]]）。右边是第二个苯环，带有一个把电子推向苯环的基团。\n\n两者都只吸收紫外光。',
        en: 'The beaker holds two colourless substances. On the left in the picture is a benzene ring with the group –N₂⁺, a **diazonium ion**. It is made from aniline at 0 to 5 °C ([[diazotierung]]). On the right is a second benzene ring with a group that pushes electrons into the ring.\n\nBoth absorb only ultraviolet light.'
      }
    },
    {
      type: 'predict',
      sim: { kuppl: false, don: 'nme2', akz: 'h', hide: true, locked: ['kuppl', 'don', 'akz'] },
      text: {
        de: 'Beide Teile verbinden sich über –N=N– zu einem Molekül. Warum entsteht dabei Farbe?',
        zh: '两部分通过 –N=N– 连成一个分子。为什么会产生颜色？',
        en: 'The two parts join through –N=N– to form one molecule. Why does colour arise?'
      },
      options: [
        { de: 'Stickstoff ist selbst gelb.', zh: '氮本身是黄色的。', en: 'Nitrogen itself is yellow.' },
        { de: 'Das Molekül leuchtet von selbst.', zh: '分子自己发光。', en: 'The molecule glows by itself.' },
        {
          de: 'Die Doppelbindungen beider Ringe bilden jetzt ein durchgehendes System.',
          zh: '两个环的双键现在构成一个连续的体系。',
          en: 'The double bonds of both rings now form one continuous system.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { kuppl: false, don: 'nme2', akz: 'h', reset: true, locked: ['don', 'akz'] },
      text: { de: 'Kupple die beiden Teile und beobachte Becher und Spektrum.', zh: '把两部分偶联起来，观察烧杯和光谱。', en: 'Couple the two parts and watch the beaker and the spectrum.' },
      goal: s => s.seen.includes('d:nme2:h'),
      done: {
        de: 'Das Maximum springt auf 408 nm, also ins Violette. Verschluckt wird Violett, zu sehen ist die Komplementärfarbe Gelb.',
        zh: '最大吸收跳到 408 nm，即紫光区。紫光被吸收，看到的是互补色黄色。',
        en: 'The maximum jumps to 408 nm, into the violet. Violet is swallowed, and you see the complementary colour yellow.'
      }
    },
    {
      type: 'explain',
      sim: { kuppl: true, don: 'h', akz: 'h', locked: ['kuppl', 'don', 'akz'] },
      text: {
        de: 'Das Grundgerüst heißt Azobenzol. Ohne weitere Gruppen liegt seine starke Absorption bei 318 nm im UV, die Lösung ist nur blass gefärbt.\n\nDie Gruppen an den Enden verschieben die Absorption. Rechts sitzt ein **Donor**, der Elektronen hineinschiebt, links ein **Akzeptor**, der sie herauszieht.',
        zh: '这个骨架叫偶氮苯。没有其他基团时，它的强吸收在紫外区的 318 nm，溶液只有很淡的颜色。\n\n两端的基团会移动吸收位置。右边是**给体**，把电子推进来；左边是**受体**，把电子拉出去。',
        en: 'The basic framework is called azobenzene. Without further groups its strong absorption lies at 318 nm in the UV, and the solution is only pale.\n\nThe groups at the ends shift the absorption. On the right sits a **donor**, which pushes electrons in, on the left an **acceptor**, which pulls them out.'
      }
    },
    {
      type: 'predict',
      sim: { kuppl: true, don: 'nme2', akz: 'no2', hide: true, locked: ['kuppl', 'don', 'akz'] },
      text: {
        de: 'Mit –N(CH₃)₂ allein liegt das Maximum bei 408 nm. Nun kommt auf der anderen Seite –NO₂ dazu, ein starker Akzeptor. Was passiert?',
        zh: '只有 –N(CH₃)₂ 时，最大吸收在 408 nm。现在另一侧再加上强受体 –NO₂。会怎样？',
        en: 'With –N(CH₃)₂ alone the maximum is at 408 nm. Now –NO₂, a strong acceptor, is added on the other side. What happens?'
      },
      options: [
        {
          de: 'Die Absorption rückt zu größeren Wellenlängen, die Farbe wird rot.',
          zh: '吸收向更长的波长移动，颜色变成红色。',
          en: 'The absorption shifts to longer wavelengths, the colour becomes red.'
        },
        { de: 'Die Wirkungen heben sich auf, der Stoff wird farblos.', zh: '两种作用互相抵消，物质变无色。', en: 'The effects cancel, the substance becomes colourless.' },
        { de: 'Nichts ändert sich.', zh: '没有变化。', en: 'Nothing changes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { kuppl: true, don: 'h', akz: 'h', reset: true, locked: ['kuppl'] },
      text: {
        de: 'Entwirf einen gelben Farbstoff mit –OH und –NO₂ und danach den roten. Lies jeweils die Wellenlänge ab.',
        zh: '先用 –OH 和 –NO₂ 设计一种黄色染料，再设计红色的。分别读出波长。',
        en: 'Design a yellow dye with –OH and –NO₂ and then the red one. Read off the wavelength each time.'
      },
      goal: s => s.seen.includes('d:oh:no2') && s.seen.includes('d:nme2:no2'),
      done: {
        de: '–OH mit –NO₂: 386 nm, gelb. –N(CH₃)₂ mit –NO₂: 478 nm, rot. Je stärker Donor und Akzeptor, desto weiter wandert die Absorption.',
        zh: '–OH 加 –NO₂：386 nm，黄色。–N(CH₃)₂ 加 –NO₂：478 nm，红色。给体和受体越强，吸收移动得越远。',
        en: '–OH with –NO₂: 386 nm, yellow. –N(CH₃)₂ with –NO₂: 478 nm, red. The stronger donor and acceptor are, the further the absorption moves.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum kühlt man bei der Diazotierung auf 0 bis 5 °C?', zh: '重氮化时为什么要冷却到 0 到 5 °C？', en: 'Why is the mixture cooled to 0 to 5 °C in diazotisation?' },
          options: [
            { de: 'damit der Farbstoff gefriert', zh: '使染料冻结', en: 'so that the dye freezes' },
            {
              de: 'weil das Diazonium-Ion in der Wärme zerfällt und Stickstoff abgibt',
              zh: '因为重氮离子受热会分解，放出氮气',
              en: 'because the diazonium ion decomposes in the warm and gives off nitrogen'
            },
            { de: 'weil die Reaktion sonst gar nicht beginnt', zh: '否则反应根本不开始', en: 'because the reaction would not start otherwise' }
          ],
          answer: 1,
          explain: {
            de: 'Aus dem Ion entstehen dann Stickstoff und Phenol, und die Kupplung fällt aus.',
            zh: '离子会变成氮气和苯酚，就不能偶联了。',
            en: 'The ion then turns into nitrogen and phenol, and the coupling fails.'
          }
        },
        {
          q: {
            de: 'Welche Art Reaktion ist die Kupplung für den zweiten Benzolring?',
            zh: '对第二个苯环来说，偶联是哪一类反应？',
            en: 'What kind of reaction is the coupling for the second benzene ring?'
          },
          options: [
            { de: 'eine elektrophile Substitution', zh: '亲电取代', en: 'an electrophilic substitution' },
            { de: 'eine Addition', zh: '加成', en: 'an addition' },
            { de: 'eine Polykondensation', zh: '缩聚', en: 'a polycondensation' }
          ],
          answer: 0,
          explain: {
            de: 'Das positive Diazonium-Ion ist das Elektrophil und ersetzt ein H⁺ am Ring.',
            zh: '带正电的重氮离子是亲电试剂，取代环上的一个 H⁺。',
            en: 'The positive diazonium ion is the electrophile and replaces an H⁺ on the ring.'
          }
        },
        {
          q: {
            de: 'Ein Farbstoff absorbiert vor allem bei 600 nm (orange). Welche Farbe hat er ungefähr?',
            zh: '一种染料主要吸收 600 nm（橙光）。它大致是什么颜色？',
            en: 'A dye absorbs mainly at 600 nm (orange). What colour is it roughly?'
          },
          options: [{ de: 'orange', zh: '橙色', en: 'orange' }, { de: 'farblos', zh: '无色', en: 'colourless' }, { de: 'blau', zh: '蓝色', en: 'blue' }],
          answer: 2,
          explain: {
            de: 'Man sieht das, was übrig bleibt: die Komplementärfarbe von Orange.',
            zh: '看到的是剩下的光：橙色的互补色。',
            en: 'You see what is left: the complementary colour of orange.'
          }
        }
      ]
    }
  ]
});
