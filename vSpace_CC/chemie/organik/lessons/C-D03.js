/* C-D03 · Kunststoffe: vom Monomer zum Polymer / 塑料：从单体到聚合物 / Plastics: from monomer to polymer */
Lab.lesson({
  id: 'C-D03',
  requires: [{ src: 'sims/polymer3d.js', module: true }],
  sim: () => Sims.polymer3d({ view: 'poly', n: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { view: 'poly', n: 1, reset: true, locked: ['view', 'add', 'type', 'T'] },
      text: {
        de: 'Kunststoffe bestehen aus riesigen Kettenmolekülen, den [[polymer]]en (griech. poly = viele). Sie werden aus vielen kleinen Bausteinen aufgebaut, den [[monomer]]en.\n\nDer einfachste Kunststoff ist Polyethen (PE, Folien und Tüten). Sein Monomer ist Ethen CH₂=CH₂. Die Kette beginnt an einem Startradikal R• – einem Teilchen mit einem ungepaarten Elektron (gelb). Im Bild hängt an R• schon ein Ethen-Baustein, das ungepaarte Elektron sitzt jetzt am Kettenende. Rechts daneben wartet das nächste Ethen-Molekül.',
        zh: '塑料由巨大的链状分子——[[polymer]]（希腊语 poly = 多）构成。它们由许多小的结构单元——[[monomer]]连接而成。\n\n最简单的塑料是聚乙烯（PE，用来做薄膜和塑料袋）。它的单体是乙烯 CH₂=CH₂。链从一个引发自由基 R• 开始——这是一个带有未成对电子（黄色）的粒子。图中 R• 上已经连着一个乙烯单元，未成对电子现在位于链端。右边是下一个等待加入的乙烯分子。',
        en: 'Plastics consist of huge chain molecules, the [[polymer]]s (Greek poly = many). They are built from many small building blocks, the [[monomer]]s.\n\nThe simplest plastic is polyethene (PE, films and bags). Its monomer is ethene CH₂=CH₂. The chain starts at a starting radical R• – a particle with an unpaired electron (yellow). In the picture one ethene unit is already attached to R•, and the unpaired electron now sits at the chain end. On the right the next ethene molecule is waiting.'
      }
    },
    {
      type: 'predict',
      sim: { view: 'poly', n: 1, locked: ['view', 'add', 'type', 'T'] },
      text: {
        de: 'Was geschieht mit der Doppelbindung des Ethens, wenn es an die Kette angelagert wird?',
        zh: '乙烯加到链上时，它的双键会怎样？',
        en: 'What happens to the double bond of ethene when it is added to the chain?'
      },
      options: [
        { de: 'Sie bleibt erhalten; das Ethen hängt sich mit einem H-Atom an.', zh: '双键保留；乙烯通过一个 H 原子连上去。', en: 'It stays; the ethene attaches through an H atom.' },
        { de: 'Sie wird zur Einfachbindung; ein Elektron daraus bildet die neue Bindung zur Kette.', zh: '它变成单键；其中一个电子用来与链形成新的键。', en: 'It becomes a single bond; one electron from it forms the new bond to the chain.' },
        { de: 'Das Ethen gibt ein H₂-Molekül ab.', zh: '乙烯释放出一个 H₂ 分子。', en: 'The ethene gives off an H₂ molecule.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { view: 'poly', n: 1, locked: ['view', 'type', 'T'] },
      text: {
        de: 'Lagere Monomere an, bis die Kette aus fünf Ethen-Bausteinen besteht. Beobachte, wohin das Radikal wandert.',
        zh: '不断加上单体，直到链由五个乙烯单元组成。观察自由基移动到哪里。',
        en: 'Add monomers until the chain consists of five ethene units. Watch where the radical goes.'
      },
      goal: s => s.n >= 5,
      done: {
        de: 'Bei jedem Schritt klappt die C=C-Doppelbindung des Ethens auf: Ein Elektron bildet mit dem Radikal die neue C–C-Bindung, das andere bleibt ungepaart am neuen Kettenende. Das Radikal wandert so immer weiter – eine Kettenreaktion, die [[polymerisation]]. In echtem Polyethen hängen meist Tausende Ethen-Bausteine aneinander.\n\nn CH₂=CH₂ → –(CH₂–CH₂)ₙ–',
        zh: '每一步，乙烯的 C=C 双键都会打开：一个电子与自由基形成新的 C–C 键，另一个电子未成对，留在新的链端。自由基就这样不断前移——这是一种链式反应，即[[polymerisation]]。真实的聚乙烯中有成千上万个乙烯单元连在一起。\n\nn CH₂=CH₂ → –(CH₂–CH₂)ₙ–',
        en: 'At every step the C=C double bond of the ethene opens: one electron forms the new C–C bond with the radical, the other stays unpaired at the new chain end. The radical thus moves on and on – a chain reaction, the [[polymerisation]]. In real polyethene usually thousands of ethene units are joined together.\n\nn CH₂=CH₂ → –(CH₂–CH₂)ₙ–'
      }
    },
    {
      type: 'explain',
      sim: { view: 'struct', type: 'thermo', T: 20, locked: ['view', 'type', 'T'] },
      text: {
        de: 'Ein Stück Kunststoff enthält unzählige solche Ketten, ineinander verknäuelt wie gekochte Spaghetti. Wie sich der Kunststoff verhält, hängt davon ab, ob die Ketten untereinander verbunden – **vernetzt** – sind:\n\n<ul><li>[[thermoplast]]: Ketten nicht vernetzt (PE, PET-Flaschen)</li><li>[[elastomer]]: Ketten weitmaschig vernetzt (Gummi)</li><li>[[duroplast]]: Ketten engmaschig vernetzt (Steckdosen, Pfannengriffe)</li></ul>',
        zh: '一块塑料中有无数这样的链，像煮熟的意大利面一样缠绕在一起。塑料的性质取决于链与链之间是否相互连接——是否**交联**：\n\n<ul><li>[[thermoplast]]：链之间没有交联（PE、PET 饮料瓶）</li><li>[[elastomer]]：链之间稀疏交联（橡胶）</li><li>[[duroplast]]：链之间紧密交联（插座、锅柄）</li></ul>',
        en: 'A piece of plastic contains countless such chains, tangled like cooked spaghetti. How the plastic behaves depends on whether the chains are joined to each other – **cross-linked**:\n\n<ul><li>[[thermoplast]]: chains not cross-linked (PE, PET bottles)</li><li>[[elastomer]]: chains wide-meshed cross-linked (rubber)</li><li>[[duroplast]]: chains close-meshed cross-linked (sockets, pan handles)</li></ul>'
      }
    },
    {
      type: 'predict',
      sim: { view: 'struct', type: 'thermo', T: 20, locked: ['view', 'type', 'T'] },
      text: {
        de: 'Was passiert beim Erhitzen mit einem Thermoplast, dessen Ketten nicht vernetzt sind?',
        zh: '加热时，链之间没有交联的热塑性塑料会怎样？',
        en: 'What happens when you heat a thermoplastic whose chains are not cross-linked?'
      },
      options: [
        { de: 'Er wird weich und schließlich flüssig.', zh: '它会变软，最后变成液态。', en: 'It becomes soft and eventually liquid.' },
        { de: 'Er bleibt hart, bis er sich zersetzt.', zh: '它一直保持坚硬，直到分解。', en: 'It stays hard until it decomposes.' },
        { de: 'Er wird immer härter.', zh: '它变得越来越硬。', en: 'It becomes harder and harder.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { view: 'struct', type: 'thermo', T: 20, reset: true, locked: ['view'] },
      text: {
        de: 'Erhitze alle drei Kunststoffarten auf mindestens 280 °C und vergleiche.',
        zh: '把三种塑料都加热到至少 280 °C，并比较它们。',
        en: 'Heat all three kinds of plastic to at least 280 °C and compare.'
      },
      goal: s => ['thermo', 'elast', 'duro'].every(t => s.seen.includes('hot:' + t)),
      done: {
        de: 'Der Thermoplast wird weich und fließt: Die Ketten halten nur durch schwache Kräfte zusammen und gleiten beim Erwärmen aneinander vorbei. Elastomer und Duroplast schmelzen nicht – ihre Ketten sind fest miteinander verbunden. Beim starken Erhitzen brechen schließlich Bindungen in den Ketten: Der Kunststoff zersetzt sich.',
        zh: '热塑性塑料变软并流动：链之间只靠较弱的作用力结合，受热时会彼此滑开。弹性体和热固性塑料不会熔化——它们的链彼此牢固相连。强烈加热时，链中的化学键最终断裂：塑料发生分解。',
        en: 'The thermoplastic softens and flows: its chains are held together only by weak forces and slide past each other when warmed. Elastomer and thermoset do not melt – their chains are firmly joined to each other. On strong heating, bonds in the chains finally break: the plastic decomposes.'
      }
    },
    {
      type: 'explain',
      sim: { view: 'struct', type: 'elast', T: 20, locked: ['view'] },
      text: {
        de: 'Warum ist Gummi elastisch? Zieht man daran, werden die verknäuelten Ketten gestreckt. Die wenigen Vernetzungsstellen verhindern, dass sie aneinander vorbeigleiten – lässt man los, knäueln sie sich wieder zusammen. Bei engmaschig vernetzten Duroplasten können sich die Ketten kaum bewegen: Sie sind hart und spröde.\n\nWichtig fürs Recycling: Nur Thermoplaste kann man einschmelzen und neu formen. Elastomere und Duroplaste lassen sich nicht wieder schmelzen.',
        zh: '为什么橡胶有弹性？拉伸时，缠绕的链被拉直。少量的交联点使链不能彼此滑开——松手后，它们又会重新卷曲起来。紧密交联的热固性塑料中，链几乎不能移动：它们坚硬而脆。\n\n对回收利用很重要的一点：只有热塑性塑料能熔化后重新成型。弹性体和热固性塑料不能再熔化。',
        en: 'Why is rubber elastic? When you pull it, the tangled chains are stretched. The few cross-links stop them sliding past each other – let go, and they coil up again. In close-meshed thermosets the chains can hardly move: they are hard and brittle.\n\nImportant for recycling: only thermoplastics can be melted down and reshaped. Elastomers and thermosets cannot be melted again.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Monomer braucht man für Polyethen?', zh: '制聚乙烯需要什么单体？', en: 'Which monomer do you need for polyethene?' },
          options: [{ de: 'Ethan C₂H₆', zh: '乙烷 C₂H₆', en: 'ethane C₂H₆' }, { de: 'Ethen C₂H₄', zh: '乙烯 C₂H₄', en: 'ethene C₂H₄' }, { de: 'Ethanol C₂H₅OH', zh: '乙醇 C₂H₅OH', en: 'ethanol C₂H₅OH' }],
          answer: 1,
          explain: { de: 'Für diese Polymerisation braucht das Monomer eine C=C-Doppelbindung, die sich öffnen kann – das hat nur Ethen.', zh: '这种聚合反应要求单体含有能打开的 C=C 双键——只有乙烯有。', en: 'For this polymerisation the monomer needs a C=C double bond that can open – only ethene has one.' }
        },
        {
          q: { de: 'Ein Kunststoff schmilzt beim Erhitzen nicht und ist hart. Wie sind seine Ketten gebaut?', zh: '一种塑料加热时不熔化，而且很硬。它的链是怎样的？', en: 'A plastic does not melt on heating and is hard. How are its chains built?' },
          options: [{ de: 'nicht vernetzt', zh: '没有交联', en: 'not cross-linked' }, { de: 'weitmaschig vernetzt', zh: '稀疏交联', en: 'wide-meshed cross-linked' }, { de: 'engmaschig vernetzt', zh: '紧密交联', en: 'close-meshed cross-linked' }],
          answer: 2,
          explain: { de: 'Hart und nicht schmelzbar: ein Duroplast mit engmaschig vernetzten Ketten.', zh: '坚硬且不能熔化：这是链紧密交联的热固性塑料。', en: 'Hard and not meltable: a thermoset with close-meshed cross-linked chains.' }
        },
        {
          q: { de: 'Welche Kunststoffe lassen sich einschmelzen und neu formen?', zh: '哪类塑料可以熔化后重新成型？', en: 'Which plastics can be melted down and reshaped?' },
          options: [{ de: 'Thermoplaste', zh: '热塑性塑料', en: 'thermoplastics' }, { de: 'Elastomere', zh: '弹性体', en: 'elastomers' }, { de: 'Duroplaste', zh: '热固性塑料', en: 'thermosets' }],
          answer: 0,
          explain: { de: 'Nur bei Thermoplasten können die Ketten beim Erwärmen aneinander vorbeigleiten.', zh: '只有热塑性塑料的链在受热时能彼此滑开。', en: 'Only in thermoplastics can the chains slide past each other when warmed.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { view: 'poly', n: 5, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[polymer]]e sind Riesenmoleküle aus vielen [[monomer]]en.</li><li>Bei der radikalischen [[polymerisation]] öffnet sich die C=C-Doppelbindung des Monomers; das Radikal wandert ans Kettenende.</li><li>[[thermoplast]]e (nicht vernetzt) werden beim Erwärmen weich; [[elastomer]]e (weitmaschig vernetzt) sind elastisch; [[duroplast]]e (engmaschig vernetzt) sind hart. Elastomere und Duroplaste schmelzen nicht, sondern zersetzen sich.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[polymer]]是由许多[[monomer]]构成的巨大分子。</li><li>自由基[[polymerisation]]时，单体的 C=C 双键打开；自由基移到链端。</li><li>[[thermoplast]]（无交联）受热变软；[[elastomer]]（稀疏交联）有弹性；[[duroplast]]（紧密交联）坚硬。弹性体和热固性塑料不熔化，而是分解。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[polymer]]s are giant molecules made of many [[monomer]]s.</li><li>In radical [[polymerisation]] the C=C double bond of the monomer opens; the radical moves to the chain end.</li><li>[[thermoplast]]s (not cross-linked) soften when warmed; [[elastomer]]s (wide-meshed cross-linked) are elastic; [[duroplast]]s (close-meshed cross-linked) are hard. Elastomers and thermosets do not melt but decompose.</li></ul>'
      }
    }
  ]
});
