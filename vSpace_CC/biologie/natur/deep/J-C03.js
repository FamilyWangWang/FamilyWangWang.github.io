/* J-C03 · Wissen: Epidemie */
Lab.deep({
  id: 'J-C03',
  lead: {
    de: 'Eine Epidemie wächst, solange jeder Kranke im Mittel mehr als einen anderen ansteckt. Entscheidend ist also die [[reproduktionszahl]]. Weniger Kontakte und [[herdenschutz]] durch Impfungen drücken sie, und die Welle wird flach oder bleibt aus.',
    zh: '只要每个病人平均传染超过一个人，疫情就会扩大。关键就是[[reproduktionszahl]]。减少接触，以及通过接种疫苗形成[[herdenschutz]]，都能把它压低，疫情就变得平缓，甚至不会发生。',
    en: 'An epidemic grows as long as each sick person infects more than one other on average. So the [[reproduktionszahl]] is decisive. Fewer contacts and [[herdenschutz]] through vaccination push it down, and the wave becomes flat or does not happen.'
  },
  seen: {
    de: '400 Menschen, 4 davon am Anfang ansteckend:\n\n<table><tr><th>Kontakte</th><th>vorher immun</th><th>höchstens gleichzeitig ansteckend</th><th>insgesamt angesteckt</th></tr><tr><td>normal</td><td>0 %</td><td>122</td><td>377</td></tr><tr><td>halbiert</td><td>0 %</td><td>28</td><td>238</td></tr><tr><td>normal</td><td>50 %</td><td>15</td><td>121</td></tr><tr><td>normal</td><td>70 %</td><td>4</td><td>21</td></tr></table>\n\nDas Modell ist stark vereinfacht: Alle treffen gleich oft aufeinander, und wer krank war, bleibt geschützt. Echte Epidemien verlaufen unregelmäßiger.',
    zh: '400 人，开始时有 4 人有传染性：\n\n<table><tr><th>接触</th><th>事先免疫</th><th>同时有传染性的最多人数</th><th>累计感染</th></tr><tr><td>正常</td><td>0 %</td><td>122</td><td>377</td></tr><tr><td>减半</td><td>0 %</td><td>28</td><td>238</td></tr><tr><td>正常</td><td>50 %</td><td>15</td><td>121</td></tr><tr><td>正常</td><td>70 %</td><td>4</td><td>21</td></tr></table>\n\n模型作了很大简化：所有人相遇的机会相同，得过病的人一直受保护。真实的疫情更不规则。',
    en: '400 people, 4 of them infectious at the start:\n\n<table><tr><th>contacts</th><th>immune beforehand</th><th>most infectious at once</th><th>infected in total</th></tr><tr><td>normal</td><td>0 %</td><td>122</td><td>377</td></tr><tr><td>halved</td><td>0 %</td><td>28</td><td>238</td></tr><tr><td>normal</td><td>50 %</td><td>15</td><td>121</td></tr><tr><td>normal</td><td>70 %</td><td>4</td><td>21</td></tr></table>\n\nThe model is strongly simplified: everyone meets everyone else equally often, and those who have been ill stay protected. Real epidemics run less regularly.'
  },
  why: {
    de: '**Warum geht es am Anfang so schnell?** 3 Kranke stecken 9 an, diese 27, dann 81. Jede Runde multipliziert die Zahl mit 3. Das ist exponentielles Wachstum. Am Anfang sieht es harmlos aus, und wenige Runden später sind es Hunderte. Darum kommt es bei Ausbrüchen auf die ersten Tage an.\n\n**Warum hört es wieder auf?** Mit der Zeit sind immer mehr Menschen geschützt. Trifft ein Kranker auf 3 Menschen und 2 davon sind schon geschützt, steckt er nur noch einen an. Ab diesem Punkt wächst die Welle nicht mehr. Sie fällt ab, sobald es im Mittel weniger als einer ist.\n\n**Warum wirkt eine Halbierung so stark?** Rechne vier Runden nach. Bei 3 sind es 3 · 3 · 3 · 3 = 81, bei 1,5 nur etwa 5. Eine kleine Änderung bei jeder Weitergabe macht am Ende einen riesigen Unterschied.\n\n**Ist es dann nicht egal, wenn sich am Ende doch viele anstecken?** Nein. Kommen alle auf einmal, fehlen Betten, Pflegekräfte und Medikamente. Eine flache Welle verschafft Zeit, auch um einen Impfstoff zu entwickeln.\n\n**Warum reichen manchmal 70 % und manchmal nicht?** Das hängt von der Reproduktionszahl ab. Bei 3 genügt es, wenn gut zwei Drittel geschützt sind. Masern stecken im Mittel etwa 15 Menschen an, dort braucht man rund 95 %. Bei Grippe liegt die Zahl meist unter 2.\n\n**Was lässt das Modell weg?** In Wirklichkeit gibt es Familien, Schulklassen und Einzelgänger. Manche Menschen stecken niemanden an, andere bei einer Feier zwanzig. Außerdem vergehen nach der Ansteckung oft ein paar Tage, bis jemand ansteckend wird. Und bei vielen Viren lässt der Schutz mit der Zeit nach. Fachleute bauen solche Dinge in ihre Modelle ein. Trotzdem bleiben Vorhersagen über viele Wochen unsicher, denn Menschen ändern ihr Verhalten.\n\n**Was senkt die Ansteckung im Alltag?** Hände waschen, lüften, zu Hause bleiben, wenn man krank ist. Masken fangen Tröpfchen auf. Jede Maßnahme allein ist unvollkommen, zusammen drücken sie die Zahl unter 1.\n\n**Woher kennt man die Reproduktionszahl?** Direkt zählen lässt sie sich selten. Man beobachtet, wie schnell die Fallzahlen steigen und wie viele Tage zwischen zwei Ansteckungen liegen. Daraus rechnet man zurück. Die Zahl gehört also nicht dem Erreger allein. In einer Großstadt mit vollen Bussen ist sie höher als in einem Dorf.\n\n**Warum ist auch die Dauer wichtig?** Ein Kranker steckt umso mehr Menschen an, je länger er ansteckend unter Leuten ist. Wer nach zwei statt nach sieben Tagen zu Hause bleibt, gibt die Krankheit viel seltener weiter. Deshalb helfen schnelle Tests und Krankschreibungen.\n\n**Was ist besser, eine durchgemachte Krankheit oder eine Impfung?** Beide trainieren das Immunsystem. Die Krankheit birgt aber die Gefahr schwerer Verläufe und steckt andere an. Bei der Impfung lernt der Körper den Erreger kennen, ohne krank zu werden. Kein Impfstoff schützt zu 100 %. Deshalb müssen in Wirklichkeit etwas mehr Menschen geimpft sein, als die einfache Rechnung verlangt.\n\n**Können Krankheiten ganz verschwinden?** Bei den Pocken ist es gelungen. Seit 1980 gelten sie weltweit als ausgerottet. Der letzte natürliche Fall trat 1977 auf. Es klappte, weil das Virus nur Menschen befällt und die Impfung lange schützt.',
    zh: '**为什么一开始就这么快？** 3 个病人传染 9 个，9 个传染 27 个，再到 81 个。每一轮都乘以 3，这就是指数增长。起初看似无害，几轮之后就成百上千。所以疫情爆发时，头几天非常关键。\n\n**为什么又会停下来？** 随着时间推移，受保护的人越来越多。如果病人接触 3 个人，其中 2 个已受保护，就只能传染一个。从这时起，疫情不再扩大。平均不到一个时，就开始下降。\n\n**减半的作用为什么这么大？** 算算四轮。每次 3 个：3 · 3 · 3 · 3 = 81，每次 1.5 个：只有约 5。每次传播中的小小改变，最后会造成巨大的差别。\n\n**反正最后还是有很多人感染，不是一样吗？** 不一样。如果大家同时生病，床位、护理人员和药品都会不够。平缓的疫情能争取时间，也能用来研制疫苗。\n\n**为什么有时 70 % 就够，有时不够？** 这取决于再生数。等于 3 时，三分之二多一点的人受保护就够了。麻疹平均传染约 15 人，所以需要约 95 %。流感通常低于 2。\n\n**模型省略了什么？** 现实中有家庭、班级，也有独来独往的人。有些人谁也没传染，有些人在一次聚会上传染二十个。此外，感染后往往要过几天才有传染性。许多病毒的保护力还会随时间减弱。专业人员会把这些加进模型。即便如此，预测很多周之后的情况仍不可靠，因为人们会改变行为。\n\n**日常怎样减少传染？** 洗手、通风、生病时待在家里。口罩能挡住飞沫。单独一项都不完美，合起来就能把这个数压到 1 以下。\n\n**再生数是怎么知道的？** 很少能直接数出来。人们观察病例增长得多快，以及两次感染之间隔几天，再倒推出来。所以这个数不只取决于病原体。在公交车拥挤的大城市里，它比在村庄里高。\n\n**为什么持续时间也很重要？** 病人有传染性时在人群中待得越久，传染的人就越多。两天后而不是七天后就待在家里的人，传给别人的机会少得多。所以快速检测和病假很有用。\n\n**得一次病好，还是接种疫苗好？** 两者都能训练免疫系统。但得病有变成重症的危险，还会传染别人。接种疫苗时，身体不用生病就能认识病原体。没有疫苗能提供 100 % 的保护，所以实际上接种的人要比简单计算出的多一些。\n\n**疾病能彻底消失吗？** 天花就做到了。1980 年起，它被认为已在全世界消灭。最后一个自然病例出现在 1977 年。能成功是因为这种病毒只感染人，而且疫苗的保护时间很长。',
    en: '**Why is it so fast at the beginning?** 3 sick people infect 9, these 27, then 81. Every round multiplies the number by 3. This is exponential growth. At first it looks harmless, and a few rounds later there are hundreds. That is why the first days matter in an outbreak.\n\n**Why does it stop again?** As time goes on, more and more people are protected. If a sick person meets 3 people and 2 of them are already protected, only one more is infected. From this point on the wave no longer grows. It falls as soon as it is less than one on average.\n\n**Why does halving have such a strong effect?** Work out four rounds. With 3 it is 3 · 3 · 3 · 3 = 81, with 1.5 only about 5. A small change at every transmission makes a huge difference in the end.\n\n**Does it matter at all if many are infected in the end anyway?** Yes. If everyone comes at once, there are not enough beds, nurses and medicines. A flat wave gains time, also for developing a vaccine.\n\n**Why is 70 % sometimes enough and sometimes not?** That depends on the reproduction number. With 3 it is enough if a little more than two thirds are protected. Measles infects about 15 people on average; there you need about 95 %. For flu the number is usually below 2.\n\n**What does the model leave out?** In reality there are families, school classes and loners. Some people infect nobody, others twenty at a party. Besides, it often takes a few days after infection until someone becomes infectious. And with many viruses the protection wears off over time. Experts build such things into their models. Even so, predictions over many weeks remain uncertain, because people change their behaviour.\n\n**What lowers infection in everyday life?** Washing your hands, airing rooms, staying at home when you are ill. Masks catch droplets. Each measure alone is imperfect; together they push the number below 1.\n\n**How is the reproduction number known?** It can rarely be counted directly. People observe how fast the number of cases rises and how many days lie between two infections. From this they calculate back. So the number does not belong to the germ alone. In a big city with full buses it is higher than in a village.\n\n**Why does the duration matter too?** A sick person infects more people the longer they are among others while infectious. Those who stay at home after two days instead of seven pass the disease on much more rarely. That is why quick tests and sick leave help.\n\n**Which is better, having had the disease or a vaccination?** Both train the immune system. But the disease carries the danger of becoming severe and infects others. With vaccination the body gets to know the germ without falling ill. No vaccine protects 100 %. So in reality somewhat more people have to be vaccinated than the simple calculation demands.\n\n**Can diseases disappear completely?** With smallpox it worked. Since 1980 it has been regarded as wiped out worldwide. The last natural case occurred in 1977. It succeeded because the virus infects only humans and the vaccine protects for a long time.'
  },
  formula: {
    intro: {
      de: 'Wie viele steckt ein Kranker noch an, wenn ein Teil der Menschen geschützt ist?',
      zh: '如果一部分人已受保护，一个病人还会传染多少人？',
      en: 'How many does a sick person still infect if some of the people are protected?'
    },
    eq: { de: 'Rₑ = R₀ · (1 − p)', zh: 'Rₑ = R₀ · (1 − p)', en: 'Rₑ = R₀ · (1 − p)' },
    read: { de: 'Reproduktionszahl mal Anteil der Ungeschützten.', zh: '基本再生数乘以没有保护的人所占的比例。', en: 'Reproduction number times the share of unprotected people.' },
    symbols: [
      [
        'R₀',
        { de: 'so viele steckt ein Kranker an, wenn niemand geschützt ist', zh: '没有人受保护时，一个病人传染的人数', en: 'number infected by a sick person if nobody is protected' }
      ],
      ['p', { de: 'geschützter Anteil', zh: '受保护的比例', en: 'protected share' }],
      ['Rₑ', { de: 'so viele steckt er tatsächlich an', zh: '实际传染的人数', en: 'number actually infected' }]
    ],
    example: {
      de: 'R₀ = 3 und 70 % Geschützte.\n\n1. Rₑ = 3 · (1 − 0,7) = 3 · 0,3\n\n2. Rₑ = 0,9\n\nWeniger als 1, die Welle fällt in sich zusammen. Bei 50 % wäre Rₑ = 1,5, und sie würde noch wachsen.',
      zh: 'R₀ = 3，70 % 的人受保护。\n\n1. Rₑ = 3 · (1 − 0.7) = 3 · 0.3\n\n2. Rₑ = 0.9\n\n小于 1，疫情自行消退。如果是 50 %，Rₑ = 1.5，疫情还会扩大。',
      en: 'R₀ = 3 and 70 % protected.\n\n1. Rₑ = 3 · (1 − 0.7) = 3 · 0.3\n\n2. Rₑ = 0.9\n\nLess than 1, the wave collapses. At 50 % Rₑ would be 1.5, and it would still grow.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Halb so viele Kontakte bedeuten halb so viele Kranke.“', zh: '“接触减半，病人就减半。”', en: '"Half as many contacts mean half as many sick people."' },
      fix: {
        de: 'Die Wirkung wiederholt sich bei jeder Weitergabe. Auf dem Höhepunkt sind es deshalb viel weniger als die Hälfte.',
        zh: '每传播一次，效果就重复一次。所以高峰时的人数远远不到一半。',
        en: 'The effect is repeated at every transmission. That is why at the peak it is much less than half.'
      }
    },
    {
      claim: { de: '„Wenige Fälle sind kein Grund zur Sorge.“', zh: '“病例少就不用担心。”', en: '"A few cases are no reason to worry."' },
      fix: {
        de: 'Es kommt darauf an, wie schnell die Zahl wächst. Verdoppelt sie sich alle drei Tage, sind aus 10 Fällen nach einem Monat rund 10 000 geworden.',
        zh: '要看数字增长得多快。如果每三天翻一倍，10 个病例一个月后就变成约 10 000 个。',
        en: 'What matters is how fast the number grows. If it doubles every three days, 10 cases have become about 10 000 after a month.'
      }
    },
    {
      claim: { de: '„Epidemie und Pandemie sind dasselbe.“', zh: '“流行病和大流行是一回事。”', en: '"Epidemic and pandemic are the same."' },
      fix: {
        de: 'Eine Epidemie betrifft eine Region. Bei einer Pandemie breitet sich die Krankheit über viele Länder und Kontinente aus.',
        zh: '流行病发生在一个地区。大流行则蔓延到许多国家和大洲。',
        en: 'An epidemic affects one region. In a pandemic the disease spreads over many countries and continents.'
      }
    }
  ],
  life: {
    de: '**London 1854.** Der Arzt John Snow zeichnete Cholerafälle in einen Stadtplan ein. Sie häuften sich um eine Wasserpumpe. Er ließ den Griff abmontieren. Seine Karte gilt als ein Anfang der Seuchenforschung.\n\n**Abwasser verrät viel.** Viele Städte untersuchen Abwasser auf Viren. So erkennt man eine Welle oft einige Tage früher als an den Arztbesuchen.\n\n**Auch Gerüchte breiten sich so aus.** Erzählt jeder eine Nachricht drei anderen weiter, wächst sie wie eine Epidemie. Wer erst prüft und dann teilt, senkt die Reproduktionszahl.',
    zh: '**1854 年的伦敦。** 医生约翰·斯诺把霍乱病例画在城市地图上，发现它们集中在一个水泵周围。他让人拆掉了水泵的把手。这张地图被看作流行病学的一个开端。\n\n**污水会说话。** 许多城市检测污水中的病毒，往往能比看病人数早几天发现疫情。\n\n**谣言也这样传播。** 如果每个人都把一条消息告诉三个人，它就像疫情一样增长。先核实再分享的人，就降低了再生数。',
    en: '**London 1854.** The doctor John Snow marked cases of cholera on a map of the city. They clustered around a water pump. He had the handle removed. His map is regarded as one beginning of the study of epidemics.\n\n**Waste water tells a lot.** Many cities test waste water for viruses. In this way a wave is often recognised some days earlier than from visits to the doctor.\n\n**Rumours spread like this too.** If everyone passes a message on to three others, it grows like an epidemic. Those who check first and then share lower the reproduction number.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Kranker würde ohne Schutz 5 andere anstecken. 60 % sind geschützt. Wie viele steckt er im Mittel an?',
        zh: '没有保护时，一个病人会传染 5 个人。现在 60 % 的人受保护。他平均传染多少人？',
        en: 'Without protection a sick person would infect 5 others. 60 % are protected. How many do they infect on average?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }, { de: '0,6', zh: '0.6', en: '0.6' }],
      answer: 1,
      explain: { de: '5 · (1 − 0,6) = 2. Die Krankheit breitet sich also noch aus.', zh: '5 · (1 − 0.6) = 2。所以疾病还会继续扩散。', en: '5 · (1 − 0.6) = 2. So the disease still spreads.' }
    },
    {
      q: {
        de: 'Am Anfang gibt es 2 Fälle, und jeder steckt 3 andere an. Wie viele neue Fälle entstehen in der vierten Runde?',
        zh: '开始时有 2 个病例，每人传染 3 个人。第四轮出现多少新病例？',
        en: 'At the start there are 2 cases, and each infects 3 others. How many new cases arise in the fourth round?'
      },
      options: [{ de: '24', zh: '24', en: '24' }, { de: '14', zh: '14', en: '14' }, { de: '162', zh: '162', en: '162' }],
      answer: 2,
      explain: { de: '2 · 3 · 3 · 3 · 3 = 162.', zh: '2 · 3 · 3 · 3 · 3 = 162。', en: '2 · 3 · 3 · 3 · 3 = 162.' }
    },
    {
      q: {
        de: 'Woran erkennst du an der Kurve, dass jeder Kranke im Mittel genau einen anderen ansteckt?',
        zh: '从曲线上怎么看出，每个病人平均正好传染一个人？',
        en: 'How can you tell from the curve that each sick person infects exactly one other on average?'
      },
      options: [
        {
          de: 'Dort ist der höchste Punkt, die Zahl steigt und fällt gerade nicht.',
          zh: '在最高点，这时人数既不升也不降。',
          en: 'It is the highest point; the number is neither rising nor falling.'
        },
        { de: 'Dort steigt die Kurve am steilsten.', zh: '在曲线上升最陡的地方。', en: 'The curve rises most steeply there.' },
        { de: 'Dort erreicht die Kurve null.', zh: '在曲线降到零的地方。', en: 'The curve reaches zero there.' }
      ],
      answer: 0,
      explain: { de: 'Es kommen genauso viele neue Fälle hinzu, wie Menschen gesund werden.', zh: '新增病例和康复的人一样多。', en: 'Just as many new cases are added as people get well.' }
    }
  ],
  ledger: [
    { v: 81, calc: () => 3 ** 4, note: 'cases' },
    { v: 5, calc: () => 1.5 ** 4, note: 'cases' },
    { v: 0.9, calc: () => 3 * 0.3, note: 'Re' },
    { v: 1.5, calc: () => 3 * 0.5, note: 'Re' },
    { v: 2, calc: () => 5 * 0.4, note: 'Re' },
    { v: 162, calc: () => 2 * 3 ** 4, note: 'cases' }
  ]
});
