/* Z-C01 · Redoxreaktionen: Elektronen wandern / 氧化还原反应：电子的转移 / Redox reactions: electrons on the move */
Lab.lesson({
  id: 'Z-C01',
  requires: [{ src: 'sims/redox3d.js', module: true }],
  sim: () => Sims.redox3d({ metal: 'Fe', ion: 'Cu' }),
  steps: [
    {
      type: 'explain',
      sim: { metal: 'Fe', ion: 'Cu', reset: true, done: false, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Ein blanker Eisenstreifen hängt über einem Becherglas mit blauer Kupfersulfatlösung CuSO₄. Die blaue Farbe stammt von den Kupfer-[[ion]]en Cu²⁺ – sie sind zweifach positiv geladen.\n\nRechts siehst du stark vergrößert, wie es an der Oberfläche des Metalls aussieht: Eisenatome dicht gepackt, davor im Wasser einzelne Cu²⁺-Ionen.',
        zh: '一根光亮的铁条悬在一个装有蓝色硫酸铜溶液 CuSO₄ 的烧杯上方。蓝色来自铜[[ion]] Cu²⁺——它们带两个单位的正电荷。\n\n右边是放大了很多倍的金属表面：铁原子紧密排列，前面的水中有一些 Cu²⁺ 离子。',
        en: 'A bright iron strip hangs above a beaker of blue copper sulfate solution CuSO₄. The blue colour comes from the copper [[ion]]s Cu²⁺ – they carry a double positive charge.\n\nOn the right you see, highly magnified, what the surface of the metal looks like: iron atoms closely packed, and in the water in front of them a few Cu²⁺ ions.'
      }
    },
    {
      type: 'predict',
      sim: { metal: 'Fe', ion: 'Cu', done: false, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Der Eisenstreifen wird in die Kupfersulfatlösung getaucht und bleibt einige Minuten darin. Was beobachtest du am Streifen?',
        zh: '把铁条浸入硫酸铜溶液中，放置几分钟。你会在铁条上看到什么？',
        en: 'The iron strip is dipped into the copper sulfate solution and left there for a few minutes. What do you see on the strip?'
      },
      options: [
        { de: 'Nichts – der Streifen bleibt blank.', zh: '什么也没有——铁条依然光亮。', en: 'Nothing – the strip stays bright.' },
        { de: 'Er überzieht sich mit einer rotbraunen Schicht.', zh: '铁条表面覆盖了一层红褐色的物质。', en: 'It gets covered with a red-brown layer.' },
        { de: 'Er färbt sich blau.', zh: '铁条变成了蓝色。', en: 'It turns blue.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { metal: 'Fe', ion: 'Cu', done: false, locked: ['metal', 'ion'] },
      text: {
        de: 'Tauche den Eisenstreifen ein. Beobachte das Becherglas und die vergrößerte Oberfläche rechts.',
        zh: '把铁条浸入溶液。观察烧杯和右边放大的金属表面。',
        en: 'Dip the iron strip in. Watch the beaker and the magnified surface on the right.'
      },
      goal: s => s.seen.includes('dip:Fe:Cu:+'),
      done: {
        de: 'Auf dem Eisen scheidet sich rotbraunes **Kupfer** ab, die Lösung wird heller. Rechts siehst du, warum: Ein Eisenatom gibt zwei Elektronen ab und geht als Fe²⁺-Ion in Lösung. Die beiden Elektronen nimmt ein Cu²⁺-Ion auf – es wird zum Kupferatom und bleibt an der Oberfläche sitzen.\n\nFe + Cu²⁺ → Fe²⁺ + Cu',
        zh: '铁上析出了红褐色的**铜**，溶液颜色变浅。右边可以看到原因：一个铁原子失去两个电子，变成 Fe²⁺ 离子进入溶液。这两个电子被一个 Cu²⁺ 离子得到——它变成铜原子，附着在金属表面。\n\nFe + Cu²⁺ → Fe²⁺ + Cu',
        en: 'Red-brown **copper** is deposited on the iron and the solution gets paler. On the right you see why: an iron atom gives up two electrons and goes into solution as an Fe²⁺ ion. A Cu²⁺ ion takes up the two electrons – it becomes a copper atom and stays on the surface.\n\nFe + Cu²⁺ → Fe²⁺ + Cu'
      }
    },
    {
      type: 'explain',
      sim: { metal: 'Fe', ion: 'Cu', done: true, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Die Reaktion besteht aus zwei Teilen, die nur gemeinsam ablaufen:\n\n<ul><li>**[[oxidation]] = Abgabe von Elektronen:** Fe → Fe²⁺ + 2 e⁻</li><li>**[[reduktion]] = Aufnahme von Elektronen:** Cu²⁺ + 2 e⁻ → Cu</li></ul>Zusammen ist das eine [[redoxreaktion]]: eine Elektronenübertragung. Die Elektronen verschwinden nicht und entstehen nicht – genau so viele, wie das Eisen abgibt, nehmen die Kupfer-Ionen auf.\n\nFrüher hieß „Oxidation“ nur „Reaktion mit Sauerstoff“. Der neue Begriff ist allgemeiner: Hier ist gar kein Sauerstoff beteiligt.',
        zh: '这个反应由两部分组成，它们只能同时发生：\n\n<ul><li>**[[oxidation]] = 失去电子：** Fe → Fe²⁺ + 2 e⁻</li><li>**[[reduktion]] = 得到电子：** Cu²⁺ + 2 e⁻ → Cu</li></ul>两者合起来是一个[[redoxreaktion]]：电子的转移。电子既不会消失，也不会凭空产生——铁失去多少电子，铜离子就得到多少电子。\n\n以前“氧化”只指“与氧发生反应”。新的概念更广泛：这里根本没有氧参与。',
        en: 'The reaction consists of two parts that only run together:\n\n<ul><li>**[[oxidation]] = giving up electrons:** Fe → Fe²⁺ + 2 e⁻</li><li>**[[reduktion]] = taking up electrons:** Cu²⁺ + 2 e⁻ → Cu</li></ul>Together this is a [[redoxreaktion]]: a transfer of electrons. Electrons are neither lost nor created – the copper ions take up exactly as many as the iron gives up.\n\n“Oxidation” used to mean only “reaction with oxygen”. The new idea is more general: no oxygen at all is involved here.'
      }
    },
    {
      type: 'explain',
      sim: { metal: 'Fe', ion: 'Cu', done: true, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Zwei Rollen, die man oft verwechselt:\n\n<ul><li>Das Eisen gibt Elektronen ab und **reduziert** damit die Kupfer-Ionen. Eisen ist das [[reduktionsmittel]] – es wird dabei selbst oxidiert.</li><li>Die Cu²⁺-Ionen nehmen Elektronen auf und **oxidieren** damit das Eisen. Sie sind das [[oxidationsmittel]] – sie werden dabei selbst reduziert.</li></ul>Merksatz: Das Reduktionsmittel ist der Elektronen-Spender, das Oxidationsmittel der Elektronen-Empfänger.',
        zh: '两种容易混淆的角色：\n\n<ul><li>铁失去电子，从而**还原**了铜离子。铁是[[reduktionsmittel]]——它自己在反应中被氧化。</li><li>Cu²⁺ 离子得到电子，从而**氧化**了铁。它们是[[oxidationsmittel]]——它们自己在反应中被还原。</li></ul>记忆方法：还原剂是电子的给予者，氧化剂是电子的接受者。',
        en: 'Two roles that are easily mixed up:\n\n<ul><li>The iron gives up electrons and so **reduces** the copper ions. Iron is the [[reduktionsmittel]] – it is itself oxidised in the process.</li><li>The Cu²⁺ ions take up electrons and so **oxidise** the iron. They are the [[oxidationsmittel]] – they are themselves reduced in the process.</li></ul>Rule of thumb: the reducing agent is the electron donor, the oxidising agent the electron acceptor.'
      }
    },
    {
      type: 'predict',
      sim: { metal: 'Cu', ion: 'Ag', done: false, locked: ['metal', 'ion', 'dip'] },
      text: {
        de: 'Jetzt kommt ein Kupferstreifen in Silbernitratlösung AgNO₃. Sie enthält Silber-Ionen Ag⁺ mit nur **einer** positiven Ladung. Angenommen, das Kupfer reagiert: Wie viele Ag⁺-Ionen werden für **ein** Kupferatom zu Silberatomen?',
        zh: '现在把一根铜条放入硝酸银溶液 AgNO₃ 中。溶液中的银离子 Ag⁺ 只带**一个**单位的正电荷。假设铜会发生反应：**一个**铜原子能使几个 Ag⁺ 离子变成银原子？',
        en: 'Now a copper strip goes into silver nitrate solution AgNO₃. It contains silver ions Ag⁺ with only **one** positive charge. Suppose the copper reacts: how many Ag⁺ ions become silver atoms for **one** copper atom?'
      },
      options: [
        { de: 'eines', zh: '一个', en: 'one' },
        { de: 'zwei', zh: '两个', en: 'two' },
        { de: 'vier', zh: '四个', en: 'four' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { metal: 'Cu', ion: 'Ag', done: false, locked: [] },
      text: {
        de: 'Tauche den Kupferstreifen in die Silbernitratlösung. Probiere danach auch das Umgekehrte: einen Silberstreifen in Kupfersulfatlösung (Metall „Silber“, Lösung CuSO₄).',
        zh: '把铜条浸入硝酸银溶液。然后再试一试反过来：把银条放入硫酸铜溶液（金属选“银”，溶液选 CuSO₄）。',
        en: 'Dip the copper strip into the silver nitrate solution. Then also try it the other way round: a silver strip in copper sulfate solution (metal “silver”, solution CuSO₄).'
      },
      goal: s => s.seen.includes('dip:Cu:Ag:+') && s.seen.includes('dip:Ag:Cu:-'),
      done: {
        de: 'Auf dem Kupfer wachsen glitzernde Silberkristalle – ein „Silberbaum“. Ein Kupferatom gibt zwei Elektronen ab; jedes Ag⁺-Ion braucht nur eines. Also werden **zwei** Silber-Ionen reduziert:\n\nCu + 2 Ag⁺ → Cu²⁺ + 2 Ag\n\nUmgekehrt passiert nichts: Silber gibt an Cu²⁺-Ionen keine Elektronen ab. Ob eine Redoxreaktion abläuft, hängt also davon ab, **welches** Metall die Elektronen abgeben soll.',
        zh: '铜上长出了闪亮的银晶体——“银树”。一个铜原子失去两个电子；每个 Ag⁺ 离子只需要一个。所以有**两个**银离子被还原：\n\nCu + 2 Ag⁺ → Cu²⁺ + 2 Ag\n\n反过来却什么也不发生：银不会把电子给 Cu²⁺ 离子。所以氧化还原反应能否发生，取决于由**哪种**金属来失去电子。',
        en: 'Glittering silver crystals grow on the copper – a “silver tree”. A copper atom gives up two electrons; each Ag⁺ ion needs only one. So **two** silver ions are reduced:\n\nCu + 2 Ag⁺ → Cu²⁺ + 2 Ag\n\nThe other way round nothing happens: silver does not give electrons to Cu²⁺ ions. So whether a redox reaction runs depends on **which** metal is to give up the electrons.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist eine Oxidation?', zh: '什么是氧化？', en: 'What is an oxidation?' },
          options: [{ de: 'Abgabe von Elektronen', zh: '失去电子', en: 'giving up electrons' }, { de: 'Aufnahme von Elektronen', zh: '得到电子', en: 'taking up electrons' }, { de: 'Abgabe von Protonen', zh: '失去质子', en: 'giving up protons' }],
          answer: 0,
          explain: { de: 'Oxidation = Elektronenabgabe, Reduktion = Elektronenaufnahme. Beides läuft immer gemeinsam ab.', zh: '氧化 = 失去电子，还原 = 得到电子。两者总是同时发生。', en: 'Oxidation = giving up electrons, reduction = taking up electrons. The two always run together.' }
        },
        {
          q: { de: 'Ein Zinkstreifen in Kupfersulfatlösung überzieht sich mit Kupfer: Zn + Cu²⁺ → Zn²⁺ + Cu. Welche Teilchensorte ist das Reduktionsmittel?', zh: '锌条放入硫酸铜溶液中，表面覆盖了一层铜：Zn + Cu²⁺ → Zn²⁺ + Cu。还原剂是哪种粒子？', en: 'A zinc strip in copper sulfate solution gets coated with copper: Zn + Cu²⁺ → Zn²⁺ + Cu. Which kind of particle is the reducing agent?' },
          options: [{ de: 'die Zinkatome Zn', zh: '锌原子 Zn', en: 'the zinc atoms Zn' }, { de: 'die Kupfer-Ionen Cu²⁺', zh: '铜离子 Cu²⁺', en: 'the copper ions Cu²⁺' }, { de: 'die Sulfat-Ionen SO₄²⁻', zh: '硫酸根离子 SO₄²⁻', en: 'the sulfate ions SO₄²⁻' }],
          answer: 0,
          explain: { de: 'Die Zinkatome geben Elektronen ab und reduzieren damit die Cu²⁺-Ionen; sie selbst werden oxidiert. Die Sulfat-Ionen sind nicht beteiligt.', zh: '锌原子失去电子，从而还原了 Cu²⁺ 离子；它们自己被氧化。硫酸根离子没有参与反应。', en: 'The zinc atoms give up electrons and so reduce the Cu²⁺ ions; they themselves are oxidised. The sulfate ions take no part.' }
        },
        {
          q: { de: 'Wie viele Elektronen werden bei Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag insgesamt übertragen?', zh: '在 Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag 中，一共转移了几个电子？', en: 'How many electrons are transferred in total in Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag?' },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: 'Das Kupferatom gibt 2 Elektronen ab, jedes der beiden Ag⁺-Ionen nimmt 1 auf.', zh: '铜原子失去 2 个电子，两个 Ag⁺ 离子各得到 1 个。', en: 'The copper atom gives up 2 electrons, each of the two Ag⁺ ions takes up 1.' }
        },
        {
          q: { de: 'Warum wird die Kupfersulfatlösung heller, wenn Eisen darin liegt?', zh: '为什么放入铁以后，硫酸铜溶液的颜色会变浅？', en: 'Why does the copper sulfate solution get paler when iron lies in it?' },
          options: [{ de: 'Die blauen Cu²⁺-Ionen werden zu Kupferatomen und verlassen die Lösung.', zh: '蓝色的 Cu²⁺ 离子变成铜原子，离开了溶液。', en: 'The blue Cu²⁺ ions become copper atoms and leave the solution.' }, { de: 'Das Eisen löst die Farbe auf.', zh: '铁把颜色溶解掉了。', en: 'The iron dissolves the colour.' }, { de: 'Das Wasser verdunstet.', zh: '水蒸发了。', en: 'The water evaporates.' }],
          answer: 0,
          explain: { de: 'Die Farbe kommt von den Cu²⁺-Ionen. Je mehr davon reduziert werden, desto heller wird die Lösung.', zh: '颜色来自 Cu²⁺ 离子。被还原的越多，溶液颜色就越浅。', en: 'The colour comes from the Cu²⁺ ions. The more of them are reduced, the paler the solution.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { metal: 'Cu', ion: 'Ag', done: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[oxidation]] = Elektronenabgabe, [[reduktion]] = Elektronenaufnahme. Beides zusammen ist eine [[redoxreaktion]].</li><li>Das [[reduktionsmittel]] gibt Elektronen ab (und wird oxidiert), das [[oxidationsmittel]] nimmt sie auf (und wird reduziert).</li><li>Abgegebene und aufgenommene Elektronen sind gleich viele – daraus folgen die Zahlen in der Gleichung, z. B. Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[oxidation]] = 失去电子，[[reduktion]] = 得到电子。两者合起来是[[redoxreaktion]]。</li><li>[[reduktionsmittel]]失去电子（自身被氧化），[[oxidationsmittel]]得到电子（自身被还原）。</li><li>失去和得到的电子数相等——由此得出方程式中的系数，例如 Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[oxidation]] = giving up electrons, [[reduktion]] = taking up electrons. Together they form a [[redoxreaktion]].</li><li>The [[reduktionsmittel]] gives up electrons (and is oxidised), the [[oxidationsmittel]] takes them up (and is reduced).</li><li>As many electrons are taken up as are given up – this fixes the numbers in the equation, e.g. Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag.</li></ul>'
      }
    }
  ]
});
