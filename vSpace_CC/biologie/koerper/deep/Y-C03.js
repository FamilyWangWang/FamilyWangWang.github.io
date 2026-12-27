/* Y-C03 · Wissen: Impfen */
Lab.deep({
  id: 'Y-C03',
  lead: {
    de: 'Bei einer [[impfung]] lernt dein [[immunsystem]] einen Erreger kennen, ohne dass du die Krankheit durchmachst. Zurück bleiben [[gedaechtniszelle]]n. Kommt der echte Erreger, sind sie schneller als er.',
    zh: '[[impfung]]时，你的[[immunsystem]]在不得病的情况下认识了病原体，并留下[[gedaechtniszelle]]。真正的病原体来了，它们比病原体更快。',
    en: 'In a [[impfung]] your [[immunsystem]] gets to know a germ without your going through the disease. What remains are [[gedaechtniszelle]]s. When the real germ comes, they are faster than it is.'
  },
  seen: {
    de: 'Alle Zahlen sind Modelleinheiten. Der Verlauf ist typisch, die genauen Tage sind je nach Krankheit verschieden.\n\n<table><tr><th></th><th>Antikörper steigen ab</th><th>höchster Wert</th><th>krank?</th></tr><tr><td>nicht geimpft</td><td>7 Tage nach der Ansteckung</td><td>rund 100</td><td>ja</td></tr><tr><td>geimpft, dasselbe Virus</td><td>2 Tage nach der Ansteckung</td><td>rund 1000</td><td>nein, kaum Beschwerden</td></tr><tr><td>geimpft, anderes Virus</td><td>7 Tage nach der Ansteckung</td><td>rund 100</td><td>ja</td></tr></table>\n\nDie Achse geht in Zehnerschritten: 1, 10, 100, 1000. Ein Kästchen höher bedeutet also zehnmal so viel.',
    zh: '所有数字都是模型单位。过程是典型的，具体天数因疾病而异。\n\n<table><tr><th></th><th>抗体开始上升</th><th>最高值</th><th>患病？</th></tr><tr><td>未接种</td><td>感染后 7 天</td><td>约 100</td><td>是</td></tr><tr><td>已接种，同一种病毒</td><td>感染后 2 天</td><td>约 1000</td><td>否，几乎没有症状</td></tr><tr><td>已接种，另一种病毒</td><td>感染后 7 天</td><td>约 100</td><td>是</td></tr></table>\n\n坐标轴每格是 10 倍：1、10、100、1000。所以高一格就表示多到 10 倍。',
    en: 'All numbers are model units. The course is typical; the exact days differ from disease to disease.\n\n<table><tr><th></th><th>antibodies rise from</th><th>highest value</th><th>ill?</th></tr><tr><td>not vaccinated</td><td>7 days after infection</td><td>about 100</td><td>yes</td></tr><tr><td>vaccinated, same virus</td><td>2 days after infection</td><td>about 1000</td><td>no, hardly any symptoms</td></tr><tr><td>vaccinated, other virus</td><td>7 days after infection</td><td>about 100</td><td>yes</td></tr></table>\n\nThe axis goes in steps of ten: 1, 10, 100, 1000. So one box higher means ten times as much.'
  },
  why: {
    de: '**Warum dauert es beim ersten Mal so lange?** Dein Körper hat Milliarden verschiedener B-Zellen, eine Sorte weißer Blutkörperchen. Jede kann nur eine einzige Form von Antikörper bauen. Zu einem neuen Virus passen zufällig ein paar wenige davon. Diese müssen das Virus erst treffen und sich dann viele Male teilen. Aus einer Zelle werden in etwa einer Woche Tausende, und die geben die passenden Antikörper ab.\n\n**Was tun Antikörper?** Sie haben die Form eines Y. Mit den beiden Armen heften sie sich an die Oberfläche des Virus, wie ein Schlüssel ins Schloss. Ein so beklebtes Virus kommt nicht mehr in eine Zelle hinein, und Fresszellen räumen es weg.\n\n**Und Viren, die schon in Zellen sitzen?** Dort kommen Antikörper nicht hin. Darum kümmern sich T-Zellen, eine andere Sorte weißer Blutkörperchen. Sie erkennen befallene Körperzellen und töten sie ab, bevor neue Viren fertig sind. Auch T-Zellen bilden ein Gedächtnis. Im Modell sind sie weggelassen.\n\n**Wie erinnert sich der Körper?** Nach dem Kampf sterben die meisten beteiligten Zellen. Einige bleiben als Gedächtniszellen übrig, manche für Jahrzehnte. Beim nächsten Kontakt sind es viel mehr passende Zellen als am Anfang, und sie sind schon vorbereitet. Deshalb beginnt die Antwort früher und fällt stärker aus.\n\n**Warum braucht man manchmal mehrere Impfungen?** Jeder weitere Kontakt vermehrt die Gedächtniszellen und verbessert die Antikörper. Bei Tetanus frischt man den Schutz alle zehn Jahre auf, bei Masern reichen zwei Impfungen meist fürs ganze Leben.\n\n**Warum fühlt man sich nach einer Impfung manchmal schlapp?** Ein schmerzender Arm oder leichtes Fieber zeigt, dass das Immunsystem arbeitet. Das vergeht nach ein bis zwei Tagen. Schwere Nebenwirkungen gibt es, sie sind aber sehr selten. Deshalb wird vor der Zulassung geprüft, ob der Nutzen deutlich größer ist als das Risiko.\n\n**Schützt meine Impfung auch andere?** Oft ja. Wer sich nicht ansteckt, gibt nichts weiter. Sind genug Menschen immun, findet das Virus kaum neue Opfer. Das schützt auch Babys und Kranke, die nicht geimpft werden können.\n\n**Warum greift das Immunsystem nicht den eigenen Körper an?** Beim Heranreifen werden die Abwehrzellen geprüft. Wer auf eigene Bausteine anspringt, wird aussortiert. Ganz perfekt ist diese Prüfung nicht. Bei manchen Krankheiten, etwa Diabetes Typ 1, zerstört das Immunsystem trotzdem eigene Zellen.\n\n**Welche Impfstoffe gibt es?** Bei Masern verwendet man lebende, aber abgeschwächte Viren. Bei Tetanus reicht ein unschädlich gemachtes Gift des Bakteriums. Andere enthalten nur ein einzelnes Eiweiß von der Oberfläche des Erregers. mRNA-Impfstoffe bringen den Bauplan für ein solches Eiweiß mit, und einige Körperzellen stellen es für kurze Zeit selbst her. In jedem Fall sieht das Immunsystem ein Merkmal des Erregers und merkt es sich.',
    zh: '**第一次为什么要这么久？** 你的身体里有几十亿个不同的 B 细胞，它们是一种白细胞。每个只能制造一种形状的抗体。遇到新病毒时，碰巧匹配的只有寥寥几个。它们要先遇到病毒，再分裂许多次。大约一周后，一个细胞变成几千个，放出匹配的抗体。\n\n**抗体做什么？** 它们是 Y 形的，用两条“手臂”贴在病毒表面，就像钥匙插进锁里。被贴住的病毒进不了细胞，会被吞噬细胞清除。\n\n**已经进入细胞的病毒呢？** 抗体到不了那里。这由 T 细胞负责，它们是另一种白细胞。它们能认出被感染的身体细胞，在新病毒造好之前把这些细胞杀死。T 细胞也会形成记忆。模型中省略了它们。\n\n**身体怎样记住？** 战斗结束后，参与的细胞大多会死去，但有一些作为记忆细胞留下来，有的能活几十年。下次再遇到时，匹配的细胞比最初多得多，而且早有准备。所以反应来得更早、更强。\n\n**为什么有时要接种几次？** 每多接触一次，记忆细胞就更多，抗体也更好。破伤风的保护每十年要加强一次，麻疹接种两次通常就能管一辈子。\n\n**接种后为什么有时会没力气？** 手臂疼或轻微发烧，说明免疫系统在工作，一两天就会过去。严重的副作用是有的，但非常少见。所以疫苗批准之前，要检验好处是否明显大于风险。\n\n**我接种疫苗也能保护别人吗？** 往往可以。没有感染的人就不会传给别人。如果有足够多的人免疫，病毒就很难找到新的对象。这也保护了不能接种的婴儿和病人。\n\n**免疫系统为什么不攻击自己的身体？** 免疫细胞在成熟过程中要接受检查，对自身物质有反应的会被淘汰。这种检查并不完美。在有些疾病中，例如 1 型糖尿病，免疫系统还是会破坏自己的细胞。\n\n**有哪些疫苗？** 麻疹疫苗用的是活的、但已减弱的病毒。破伤风疫苗只需要已去除毒性的细菌毒素。还有的只含病原体表面的一种蛋白质。mRNA 疫苗带来的是制造这种蛋白质的蓝图，由一些身体细胞在短时间内自己制造。不论哪种，免疫系统都看到了病原体的一个特征，并把它记住。',
    en: '**Why does it take so long the first time?** Your body has billions of different B cells, a kind of white blood cell. Each can build only one single shape of antibody. By chance just a few of them match a new virus. These first have to meet the virus and then divide many times. In about a week one cell becomes thousands, and they release the matching antibodies.\n\n**What do antibodies do?** They have the shape of a Y. With their two arms they attach to the surface of the virus, like a key in a lock. A virus covered in this way can no longer get into a cell, and scavenger cells clear it away.\n\n**And viruses that are already in cells?** Antibodies do not get there. T cells, another kind of white blood cell, take care of that. They recognise infected body cells and kill them before new viruses are finished. T cells form a memory too. They are left out in the model.\n\n**How does the body remember?** After the fight most of the cells involved die. Some remain as memory cells, a few of them for decades. At the next contact there are many more matching cells than at the beginning, and they are already prepared. That is why the response starts earlier and is stronger.\n\n**Why are several vaccinations sometimes needed?** Each further contact increases the number of memory cells and improves the antibodies. With tetanus the protection is refreshed every ten years; with measles two vaccinations are usually enough for life.\n\n**Why do you sometimes feel weak after a vaccination?** A sore arm or a slight fever shows that the immune system is working. It passes after one or two days. Serious side effects exist but are very rare. That is why it is checked before approval whether the benefit is clearly greater than the risk.\n\n**Does my vaccination protect others too?** Often yes. Those who do not get infected pass nothing on. If enough people are immune, the virus hardly finds new victims. This also protects babies and sick people who cannot be vaccinated.\n\n**Why does the immune system not attack its own body?** While they mature, the defence cells are tested. Those that react to the body’s own substances are sorted out. This test is not quite perfect. In some diseases, such as type 1 diabetes, the immune system still destroys the body’s own cells.\n\n**Which kinds of vaccine are there?** For measles live but weakened viruses are used. For tetanus a detoxified poison of the bacterium is enough. Others contain only a single protein from the surface of the germ. mRNA vaccines bring the blueprint for such a protein, and some body cells make it themselves for a short time. In each case the immune system sees a feature of the germ and remembers it.'
  },
  formula: {
    intro: {
      de: 'Anteil der Menschen, die immun sein müssen, damit sich eine Krankheit nicht weiter ausbreitet:',
      zh: '要使疾病不再扩散，必须免疫的人所占的比例：',
      en: 'Share of people who must be immune so that a disease does not spread any further:'
    },
    eq: { de: 'p = 1 − 1 / R', zh: 'p = 1 − 1 / R', en: 'p = 1 − 1 / R' },
    read: {
      de: 'Je mehr Menschen ein Kranker anstecken würde, desto größer muss der immune Anteil sein.',
      zh: '一个病人能传染的人越多，需要免疫的比例就越大。',
      en: 'The more people a sick person would infect, the larger the immune share has to be.'
    },
    symbols: [
      ['p', { de: 'nötiger Anteil immuner Menschen', zh: '需要免疫的人的比例', en: 'share of immune people needed' }],
      [
        'R',
        {
          de: 'so viele steckt ein Kranker im Mittel an, wenn niemand immun ist',
          zh: '没有人免疫时，一个病人平均传染的人数',
          en: 'number of people a sick person infects on average if nobody is immune'
        }
      ]
    ],
    example: {
      de: 'Masern sind sehr ansteckend, R ist etwa 15.\n\n1. 1 : 15 ≈ 0,07\n\n2. p = 1 − 0,07 = 0,93, also etwa 93 %\n\nDeshalb strebt man bei Masern 95 % Geimpfte an. Bei R = 2 würden schon 50 % genügen.',
      zh: '麻疹传染性很强，R 约为 15。\n\n1. 1 ÷ 15 ≈ 0.07\n\n2. p = 1 − 0.07 = 0.93，也就是约 93 %\n\n所以麻疹的目标是 95 % 的人接种。如果 R = 2，只要 50 % 就够了。',
      en: 'Measles is very infectious; R is about 15.\n\n1. 1 ÷ 15 ≈ 0.07\n\n2. p = 1 − 0.07 = 0.93, so about 93 %\n\nThat is why the aim for measles is 95 % vaccinated. With R = 2, 50 % would be enough.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Impfung selbst tötet die Viren.“', zh: '“疫苗本身能杀死病毒。”', en: '"The vaccination itself kills the viruses."' },
      fix: {
        de: 'Sie enthält kein Mittel gegen Viren. Sie trainiert dein Immunsystem, und das erledigt die Arbeit.',
        zh: '疫苗里没有杀病毒的药。它训练你的免疫系统，由免疫系统来完成工作。',
        en: 'It contains no agent against viruses. It trains your immune system, and that does the work.'
      }
    },
    {
      claim: { de: '„Gleich nach der Spritze bin ich geschützt.“', zh: '“打完针马上就有保护。”', en: '"I am protected right after the jab."' },
      fix: { de: 'Der Körper braucht dafür etwa zwei Wochen.', zh: '身体需要大约两周。', en: 'The body needs about two weeks for that.' }
    },
    {
      claim: { de: '„Antibiotika helfen auch gegen Grippe.“', zh: '“抗生素也能治流感。”', en: '"Antibiotics also help against flu."' },
      fix: {
        de: 'Antibiotika wirken nur gegen Bakterien. Grippe und Masern werden von Viren ausgelöst.',
        zh: '抗生素只对细菌有效。流感和麻疹是病毒引起的。',
        en: 'Antibiotics work only against bacteria. Flu and measles are caused by viruses.'
      }
    }
  ],
  life: {
    de: '**Die erste Impfung.** 1796 impfte der englische Arzt Edward Jenner einen Jungen mit harmlosen Kuhpocken. Danach war er gegen die tödlichen Pocken geschützt. So ein Versuch an einem Kind wäre heute verboten. Seit 1980 gelten die Pocken als ausgerottet.\n\n**Passive Impfung.** Beißt eine Giftschlange zu, ist keine Zeit zum Lernen. Dann spritzt man fertige Antikörper. Sie helfen sofort, sind aber nach einigen Wochen abgebaut, und ein Gedächtnis entsteht nicht.\n\n**Der Impfpass** zeigt, welche Impfungen du hast. Schau mit deinen Eltern nach, wann die nächste Auffrischung gegen Tetanus fällig ist.\n\n**Nestschutz.** Babys bekommen vor der Geburt Antikörper von der Mutter. Sie schützen in den ersten Monaten, bis das eigene Immunsystem genug gelernt hat.',
    zh: '**最早的疫苗接种。** 1796 年，英国医生詹纳给一个男孩接种了较温和的牛痘。之后他就不怕致命的天花了。今天这样在孩子身上做实验是不允许的。1980 年起，天花被认定已经消灭。\n\n**被动免疫。** 被毒蛇咬了，来不及慢慢学习，这时就注射现成的抗体。它们马上起作用，但几周后就被分解，也不会留下记忆。\n\n**接种证**上记着你打过哪些疫苗。和父母一起看看，下次什么时候该加强破伤风。\n\n**母体保护。** 婴儿出生前从母亲那里得到抗体。在自己的免疫系统学到足够本领之前，它们在头几个月提供保护。',
    en: '**The first vaccination.** In 1796 the English doctor Edward Jenner vaccinated a boy with mild cowpox. After that he was protected against deadly smallpox. Such an experiment on a child would be forbidden today. Since 1980 smallpox has been considered eradicated.\n\n**Passive immunisation.** If a poisonous snake bites, there is no time to learn. Then ready-made antibodies are injected. They help at once but are broken down after some weeks, and no memory is formed.\n\n**The vaccination record** shows which vaccinations you have had. Look up with your parents when the next tetanus booster is due.\n\n**Protection from the mother.** Before birth babies get antibodies from their mother. They protect in the first months until the baby’s own immune system has learned enough.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Kranker steckt im Mittel 5 Menschen an, wenn niemand immun ist. Welcher Anteil muss immun sein, damit sich die Krankheit nicht weiter ausbreitet?',
        zh: '没有人免疫时，一个病人平均传染 5 人。要使疾病不再扩散，免疫的比例必须是多少？',
        en: 'A sick person infects 5 people on average if nobody is immune. What share must be immune so that the disease does not spread any further?'
      },
      options: [
        { de: 'mindestens 80 %', zh: '至少 80 %', en: 'at least 80 %' },
        { de: 'mindestens 20 %', zh: '至少 20 %', en: 'at least 20 %' },
        { de: 'mindestens 50 %', zh: '至少 50 %', en: 'at least 50 %' }
      ],
      answer: 0,
      explain: {
        de: 'p = 1 − 1 : 5 = 0,8. Dann trifft ein Kranker im Mittel nur noch einen, den er anstecken kann.',
        zh: 'p = 1 − 1 ÷ 5 = 0.8。这时一个病人平均只能再传染一人。',
        en: 'p = 1 − 1 ÷ 5 = 0.8. Then a sick person on average meets only one more whom they can infect.'
      }
    },
    {
      q: {
        de: 'Jemand wird von einer Giftschlange gebissen. Warum spritzt man Antikörper und keinen Impfstoff?',
        zh: '有人被毒蛇咬了。为什么注射抗体而不是疫苗？',
        en: 'Someone is bitten by a poisonous snake. Why are antibodies injected and not a vaccine?'
      },
      options: [
        {
          de: 'Weil fertige Antikörper sofort wirken, während der Körper sonst Tage bis Wochen bräuchte.',
          zh: '因为现成的抗体马上起作用，而身体自己制造需要几天到几周。',
          en: 'Because ready-made antibodies work at once, while the body would otherwise need days to weeks.'
        },
        { de: 'Weil Antikörper länger schützen.', zh: '因为抗体的保护时间更长。', en: 'Because antibodies protect for longer.' },
        { de: 'Weil Impfstoffe nur Kindern helfen.', zh: '因为疫苗只对儿童有用。', en: 'Because vaccines help only children.' }
      ],
      answer: 0,
      explain: {
        de: 'Dafür hält dieser Schutz nur einige Wochen und hinterlässt kein Gedächtnis.',
        zh: '但这种保护只持续几周，也不留下记忆。',
        en: 'In return this protection lasts only some weeks and leaves no memory.'
      }
    },
    {
      q: {
        de: 'Warum ist die zweite Antwort des Immunsystems schneller als die erste?',
        zh: '免疫系统的第二次反应为什么比第一次快？',
        en: 'Why is the second response of the immune system faster than the first?'
      },
      options: [
        { de: 'Es gibt schon viele passende Gedächtniszellen.', zh: '已经有许多匹配的记忆细胞。', en: 'There are already many matching memory cells.' },
        { de: 'Das Virus ist beim zweiten Mal schwächer.', zh: '病毒第二次比较弱。', en: 'The virus is weaker the second time.' },
        { de: 'Das Blut fließt dann schneller.', zh: '那时血液流得更快。', en: 'The blood then flows faster.' }
      ],
      answer: 0,
      explain: {
        de: 'Das Suchen und lange Vermehren der wenigen passenden Zellen fällt weg.',
        zh: '省去了寻找少数匹配细胞并让它们长时间增殖的过程。',
        en: 'The search for the few matching cells and their long multiplication are saved.'
      }
    }
  ],
  ledger: [
    { v: 0.07, calc: () => 1 / 15, note: 'share' },
    { v: 93, calc: () => (1 - 1 / 15) * 100, note: '%' },
    { v: 50, calc: () => 50, note: '% for R = 2' },
    { v: 80, calc: () => (1 - 1 / 5) * 100, note: 'quiz' },
    { v: 10, calc: () => 1000 / 100, note: 'times' }
  ]
});
