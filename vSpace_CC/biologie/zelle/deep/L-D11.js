/* L-D11 · Wissen: Zellzyklus und Krebs */
Lab.deep({
  id: 'L-D11',
  lead: {
    de: 'Der [[zellzyklus|Zellzyklus]] ist die Folge aus Wachsen, Kopieren der [[dna|DNA]], Prüfen und Teilen. Kontrollpunkte halten ihn an, wenn etwas nicht stimmt. Krebs entsteht, wenn sich in einer Zelle mehrere Schäden an diesen Kontrollen ansammeln und sie sich ungebremst teilt.',
    zh: '[[zellzyklus]]由生长、复制 [[dna|DNA]]、检查和分裂依次组成。一旦出问题，检查点会让它停下。当一个细胞里积累了多处控制系统的损伤，开始不受约束地分裂时，癌症就产生了。',
    en: 'The [[zellzyklus|cell cycle]] is the sequence of growing, copying the [[dna|DNA]], checking and dividing. Checkpoints stop it if something is wrong. Cancer arises when several kinds of damage to these controls collect in one cell and it divides without brakes.'
  },
  seen: {
    de: 'Die Phasen einer Zelle mit 24-Stunden-Zyklus:\n\n<table><tr><th>Phase</th><th>Dauer</th><th>DNA-Menge</th><th>Aufgabe</th></tr><tr><td>G1</td><td>11 h</td><td>1</td><td>wachsen</td></tr><tr><td>S</td><td>8 h</td><td>1 → 2</td><td>DNA kopieren</td></tr><tr><td>G2</td><td>4 h</td><td>2</td><td>prüfen</td></tr><tr><td>M</td><td>1 h</td><td>2 → 1</td><td>teilen</td></tr></table>\n\nZellen in der Schale (Start mit 10, eine Teilung am Tag):\n\n<table><tr><th>Tag</th><th>0</th><th>3</th><th>6</th><th>9</th><th>12</th></tr><tr><td>gesund</td><td>10</td><td>80</td><td>640</td><td>640</td><td>640</td></tr><tr><td>Krebszellen</td><td>10</td><td>80</td><td>640</td><td>5120</td><td>40 960</td></tr></table>',
    zh: '周期为 24 小时的细胞各时期：\n\n<table><tr><th>时期</th><th>时长</th><th>DNA 量</th><th>任务</th></tr><tr><td>G1</td><td>11 小时</td><td>1</td><td>生长</td></tr><tr><td>S</td><td>8 小时</td><td>1 → 2</td><td>复制 DNA</td></tr><tr><td>G2</td><td>4 小时</td><td>2</td><td>检查</td></tr><tr><td>M</td><td>1 小时</td><td>2 → 1</td><td>分裂</td></tr></table>\n\n培养皿中的细胞（起初 10 个，每天分裂一次）：\n\n<table><tr><th>天</th><th>0</th><th>3</th><th>6</th><th>9</th><th>12</th></tr><tr><td>正常</td><td>10</td><td>80</td><td>640</td><td>640</td><td>640</td></tr><tr><td>癌细胞</td><td>10</td><td>80</td><td>640</td><td>5120</td><td>40 960</td></tr></table>',
    en: 'The phases of a cell with a 24-hour cycle:\n\n<table><tr><th>phase</th><th>duration</th><th>amount of DNA</th><th>task</th></tr><tr><td>G1</td><td>11 h</td><td>1</td><td>grow</td></tr><tr><td>S</td><td>8 h</td><td>1 → 2</td><td>copy DNA</td></tr><tr><td>G2</td><td>4 h</td><td>2</td><td>check</td></tr><tr><td>M</td><td>1 h</td><td>2 → 1</td><td>divide</td></tr></table>\n\nCells in the dish (starting with 10, one division a day):\n\n<table><tr><th>day</th><th>0</th><th>3</th><th>6</th><th>9</th><th>12</th></tr><tr><td>healthy</td><td>10</td><td>80</td><td>640</td><td>640</td><td>640</td></tr><tr><td>cancer cells</td><td>10</td><td>80</td><td>640</td><td>5120</td><td>40,960</td></tr></table>'
  },
  why: {
    de: '**Wer treibt den Zyklus an?** Proteine namens **Cycline**. Ihre Menge steigt und fällt im Takt des Zyklus. Ist genug davon da, schalten sie Enzyme ein, die den nächsten Abschnitt starten. Danach werden sie zerstört, und die Uhr kann nicht rückwärts laufen. Entdeckt wurden sie an Seeigel-Eiern. 2001 gab es dafür den Nobelpreis.\n\n**Wann darf eine Zelle überhaupt loslegen?** Nur wenn von außen ein Signal kommt, ein **Wachstumsfaktor**. Schneidest du dich, geben Blutplättchen solche Stoffe ab, und die Zellen am Wundrand teilen sich. Berühren sie sich wieder, hören sie auf. Ohne Signal gehen Zellen in den Ruhezustand.\n\n**Welche Gene sind bei Krebs betroffen?** Zwei Gruppen. Die einen sind das **Gaspedal**: Klemmt es, teilt sich die Zelle auch ohne Signal. Dafür genügt schon eine defekte Kopie des Gens. Die anderen sind die **Bremsen**, zum Beispiel p53. Von ihnen besitzt jede Zelle zwei Kopien, und meist müssen beide ausfallen. Darum braucht es so viele Treffer.\n\n**Warum gerade p53?** Es prüft, ob die DNA heil ist. Bei Schäden hält es den Zyklus an und ruft Reparaturenzyme. Lässt sich der Schaden nicht beheben, löst es den geplanten Zelltod aus. Fehlt p53, werden Fehler mitkopiert, und die nächsten Treffer kommen schneller. Elefanten besitzen 20 Kopien dieses Gens. Vielleicht bekommen sie deshalb trotz ihrer vielen Zellen selten Krebs.\n\n**Wann wird aus einem Knoten Krebs?** Ein Muttermal ist auch eine Wucherung, aber es bleibt an seinem Platz. Man nennt das gutartig. Bösartige Zellen dringen in die Nachbarschaft ein, locken Blutgefäße an und wandern mit dem Blut in andere Organe. Diese Absiedlungen heißen **Metastasen** und machen die Krankheit gefährlich.\n\n**Wie bekämpft man Krebs?** Durch Operation, Bestrahlung und Medikamente. Klassische Chemotherapie trifft alle Zellen, die sich gerade teilen, daher die Nebenwirkungen. Neuere Mittel blockieren gezielt ein klemmendes Gaspedal. Andere lösen die Handbremse der eigenen Abwehrzellen, sodass diese den Tumor angreifen. Viele Krebsarten sind heute heilbar, vor allem, wenn man sie früh entdeckt. Bei Kindern in Deutschland gelingt das in mehr als acht von zehn Fällen.\n\n**Bin ich schuld, wenn ich Krebs bekomme?** Nein. Viele Treffer sind reiner Zufall beim Kopieren. Rund 40 Prozent der Fälle ließen sich aber vermeiden, vor allem durch Nichtrauchen, Sonnenschutz und Impfungen.\n\n**Warum sind Krebszellen fast unsterblich?** An den Enden der [[chromosom|Chromosomen]] sitzen Schutzkappen, die **Telomere**. Bei jeder Teilung werden sie etwas kürzer. Nach rund 50 Teilungen sind sie so kurz, dass eine normale Zelle für immer anhält. Das ist eine weitere Bremse, eine Art Zählwerk. Die meisten Krebszellen schalten ein Enzym namens Telomerase ein, das die Kappen immer wieder verlängert. Damit ist auch dieses Zählwerk überlistet. Medikamente, die gezielt die Telomerase hemmen, werden erprobt. Einfach ist das nicht, denn auch gesunde Stammzellen brauchen das Enzym.',
    zh: '**谁在推动周期？** 是叫作**细胞周期蛋白**的蛋白质，它们的量随周期起伏。积累到足够时，就启动相应的酶，开始下一阶段。随后它们被销毁，所以这只钟不能倒转。它们是在海胆卵中发现的，2001 年因此颁发了诺贝尔奖。\n\n**细胞什么时候才可以开始？** 只有外界发来信号，也就是**生长因子**时才行。你割破了手，血小板释放这类物质，伤口边缘的细胞便开始分裂。重新碰到一起后，它们就停下。没有信号，细胞进入休眠。\n\n**癌症涉及哪些基因？** 两类。一类是**油门**：一旦卡住，没有信号细胞也会分裂，只要一份基因拷贝出错就够了。另一类是**刹车**，例如 p53。每个细胞都有两份，通常两份都坏了才失灵。所以需要这么多次突变。\n\n**为什么偏偏是 p53？** 它检查 DNA 是否完好。有损伤时，它让周期停下并召来修复酶。如果修不好，就启动细胞的程序性死亡。没有 p53，错误会被一起复制，后面的突变来得更快。大象有 20 份这个基因，也许正因如此，它们细胞虽多却很少得癌症。\n\n**肿块什么时候才算癌？** 痣也是一种增生，但它待在原处，这叫良性。恶性细胞会侵入邻近组织，引来血管，并随血液迁移到别的器官。这些转移灶叫**转移瘤**，正是它们使疾病变得危险。\n\n**怎样对付癌症？** 手术、放疗和药物。传统化疗打击所有正在分裂的细胞，所以有副作用。较新的药物专门堵住卡住的油门。还有的药松开自身免疫细胞的手刹，让它们去攻击肿瘤。如今许多癌症可以治愈，尤其是发现得早。在德国，十个患癌的孩子中有八个以上能治好。\n\n**得了癌症是我的错吗？** 不是。许多突变纯属复制时的偶然。不过约 40 % 的病例可以避免，主要靠不吸烟、防晒和接种疫苗。\n\n**癌细胞为什么几乎不会死？** [[chromosom|染色体]]两端有保护帽，叫**端粒**。每分裂一次，它就短一点。大约分裂 50 次后，它短到让正常细胞永远停下。这是又一道刹车，相当于计数器。大多数癌细胞会启动一种叫端粒酶的酶，不断把保护帽接长，这个计数器也就被骗过了。专门抑制端粒酶的药物正在试验。这并不容易，因为健康的干细胞也需要这种酶。',
    en: '**What drives the cycle?** Proteins called **cyclins**. Their amount rises and falls in time with the cycle. When there is enough of them, they switch on enzymes that start the next section. Then they are destroyed, and the clock cannot run backwards. They were discovered in sea urchin eggs. In 2001 there was a Nobel Prize for this.\n\n**When may a cell start at all?** Only if a signal comes from outside, a **growth factor**. If you cut yourself, blood platelets release such substances, and the cells at the edge of the wound divide. When they touch each other again, they stop. Without a signal cells go into a resting state.\n\n**Which genes are affected in cancer?** Two groups. The first are the **accelerator**: if it sticks, the cell divides even without a signal. One defective copy of the gene is enough for this. The others are the **brakes**, for example p53. Every cell has two copies of them, and usually both have to fail. That is why so many hits are needed.\n\n**Why p53 in particular?** It checks whether the DNA is intact. If there is damage it stops the cycle and calls repair enzymes. If the damage cannot be mended, it triggers planned cell death. If p53 is missing, mistakes are copied along, and the next hits come faster. Elephants have 20 copies of this gene. Perhaps that is why they seldom get cancer in spite of their many cells.\n\n**When does a lump become cancer?** A mole is a growth too, but it stays in its place. This is called benign. Malignant cells push into the neighbourhood, attract blood vessels and travel with the blood to other organs. These settlements are called **metastases** and make the disease dangerous.\n\n**How is cancer fought?** By surgery, radiation and medicines. Classic chemotherapy hits all cells that are just dividing, hence the side effects. Newer drugs block a sticking accelerator precisely. Others release the handbrake of the body\'s own defence cells so that these attack the tumour. Many types of cancer can be cured today, above all if they are found early. In children in Germany this succeeds in more than eight out of ten cases.\n\n**Is it my fault if I get cancer?** No. Many hits are pure chance during copying. But about 40 per cent of cases could be avoided, above all by not smoking, protection from the sun and vaccinations.\n\n**Why are cancer cells almost immortal?** At the ends of the [[chromosom|chromosomes]] sit protective caps, the **telomeres**. With every division they get a little shorter. After about 50 divisions they are so short that a normal cell stops for ever. This is another brake, a kind of counter. Most cancer cells switch on an enzyme called telomerase, which lengthens the caps again and again. So this counter is outwitted too. Drugs that specifically inhibit telomerase are being tested. This is not easy, because healthy stem cells need the enzyme as well.'
  },
  formula: {
    intro: { de: 'Warum nimmt Krebs mit dem Alter so stark zu?', zh: '为什么癌症随年龄增加得这么快？', en: 'Why does cancer increase so strongly with age?' },
    eq: { de: 'H ~ Alterᵏ⁻¹', zh: 'H ~ 年龄ᵏ⁻¹', en: 'H ~ ageᵏ⁻¹' },
    read: {
      de: 'Braucht eine Zelle k Treffer, so wächst die Häufigkeit neuer Fälle mit dem Alter hoch k minus eins.',
      zh: '如果一个细胞需要 k 次突变，新病例的发病率就按年龄的 k 减 1 次方增长。',
      en: 'If a cell needs k hits, the frequency of new cases grows with age to the power of k minus one.'
    },
    symbols: [
      ['H', { de: 'neue Fälle pro Jahr, bezogen auf Menschen gleichen Alters', zh: '每年新病例数，相对于同龄人', en: 'new cases per year among people of the same age' }],
      ['k', { de: 'Zahl der nötigen Treffer', zh: '所需突变次数', en: 'number of hits needed' }]
    ],
    example: {
      de: 'Darmkrebs mit k = 6, Vergleich von 40 und 80 Jahren:\n\n1. Altersverhältnis: 80 / 40 = 2\n\n2. Exponent: 6 − 1 = 5\n\n3. Häufigkeit: 2⁵ = 32-mal so groß\n\nWarum k − 1? Für die ersten fünf Treffer stand das ganze Leben zur Verfügung, jeder bringt einen Faktor Alter. Der letzte muss genau in diesem Jahr fallen.',
      zh: '肠癌 k = 6，比较 40 岁和 80 岁：\n\n1. 年龄之比：80 / 40 = 2\n\n2. 指数：6 − 1 = 5\n\n3. 发病率：2⁵ = 32 倍\n\n为什么是 k − 1？前五次突变可以发生在一生中的任何时候，每次带来一个“年龄”因子。最后一次则必须恰好发生在这一年。',
      en: 'Bowel cancer with k = 6, comparing 40 and 80 years:\n\n1. Ratio of ages: 80 / 40 = 2\n\n2. Exponent: 6 − 1 = 5\n\n3. Frequency: 2⁵ = 32 times as large\n\nWhy k − 1? For the first five hits the whole life was available, each brings a factor of age. The last one has to fall exactly in this year.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Krebszellen teilen sich rasend schnell.“', zh: '“癌细胞分裂得飞快。”', en: '"Cancer cells divide at breakneck speed."' },
      fix: {
        de: 'Viele brauchen länger als gesunde Darmzellen. Entscheidend ist, dass sie nicht aufhören.',
        zh: '许多癌细胞比正常肠细胞还慢。关键在于它们停不下来。',
        en: 'Many need longer than healthy gut cells. What matters is that they do not stop.'
      }
    },
    {
      claim: { de: '„Krebs ist ansteckend.“', zh: '“癌症会传染。”', en: '"Cancer is contagious."' },
      fix: {
        de: 'Nein. Ansteckend sind nur einige Viren, die das Risiko erhöhen, etwa HPV. Dagegen gibt es eine Impfung.',
        zh: '不会。会传染的只是某些提高患癌风险的病毒，例如 HPV，可以接种疫苗预防。',
        en: 'No. Only some viruses that raise the risk are contagious, such as HPV. There is a vaccination against it.'
      }
    },
    {
      claim: { de: '„Eine Mutation macht sofort Krebs.“', zh: '“一次突变马上就得癌症。”', en: '"One mutation makes cancer at once."' },
      fix: {
        de: 'Meist sind mehrere nötig, und fast alle Schäden werden repariert.',
        zh: '通常需要好几次，而且几乎所有损伤都会被修复。',
        en: 'Usually several are needed, and almost all damage is repaired.'
      }
    },
    {
      claim: { de: '„Krebs wird einfach vererbt.“', zh: '“癌症就是遗传的。”', en: '"Cancer is simply inherited."' },
      fix: {
        de: 'Nur etwa 5 bis 10 Prozent gehen auf ererbte Treffer zurück. Wer einen erbt, startet mit einem Schritt Vorsprung.',
        zh: '只有约 5 到 10 % 与遗传来的突变有关。带着一次突变出生的人，等于少了一步。',
        en: 'Only about 5 to 10 per cent go back to inherited hits. Someone who inherits one starts one step ahead.'
      }
    }
  ],
  life: {
    de: '**Sonnencreme**: UV-Licht verklebt benachbarte Bausteine der DNA. Sonnenbrände in der Kindheit erhöhen das Hautkrebsrisiko besonders.\n\n**HPV-Impfung**: Sie wird in Deutschland für alle von 9 bis 14 Jahren empfohlen. Sie schützt vor den Viren, die fast alle Fälle von Gebärmutterhalskrebs auslösen.\n\n**Früherkennung**: Bei einer Darmspiegelung werden kleine Wucherungen entfernt, bevor sie alle nötigen Treffer gesammelt haben.\n\n**HeLa-Zellen**: 1951 entnahm man der Patientin Henrietta Lacks Krebszellen, ohne sie zu fragen. Sie teilen sich in Laboren bis heute. Der Fall führte zu strengeren Regeln für die Einwilligung.',
    zh: '**防晒霜**：紫外线会使 DNA 相邻的构件粘在一起。童年时晒伤尤其会提高患皮肤癌的风险。\n\n**HPV 疫苗**：德国建议所有 9 到 14 岁的孩子接种。它能预防几乎所有宫颈癌的致病病毒。\n\n**早期筛查**：做肠镜时，会把小的增生切除，不等它们凑齐所需的突变。\n\n**HeLa 细胞**：1951 年，医生未经同意就从患者海瑞塔·拉克斯身上取走了癌细胞。它们至今仍在实验室里分裂。这件事促使知情同意的规定变得更严格。',
    en: '**Sun cream**: UV light sticks neighbouring building blocks of the DNA together. Sunburns in childhood raise the risk of skin cancer especially.\n\n**HPV vaccination**: in Germany it is recommended for everybody from 9 to 14 years. It protects against the viruses that cause almost all cases of cervical cancer.\n\n**Early detection**: during a colonoscopy small growths are removed before they have collected all the hits needed.\n\n**HeLa cells**: in 1951 cancer cells were taken from the patient Henrietta Lacks without asking her. They go on dividing in laboratories to this day. The case led to stricter rules for consent.'
  },
  quiz: [
    {
      q: {
        de: 'Unter dem Mikroskop sind 5 von 120 Zellen gerade in der M-Phase. Der Zyklus dauert 24 Stunden. Wie lange dauert die M-Phase ungefähr, wenn sich alle Zellen unabhängig voneinander teilen?',
        zh: '显微镜下 120 个细胞中有 5 个处于 M 期，周期为 24 小时。如果各细胞独立分裂，M 期大约多长？',
        en: 'Under the microscope 5 of 120 cells are just in the M phase. The cycle takes 24 hours. About how long does the M phase take if all cells divide independently of each other?'
      },
      options: [{ de: '1 Stunde', zh: '1 小时', en: '1 hour' }, { de: '5 Stunden', zh: '5 小时', en: '5 hours' }, { de: '12 Stunden', zh: '12 小时', en: '12 hours' }],
      answer: 0,
      explain: {
        de: 'Der Anteil der Zellen entspricht etwa dem Anteil der Zeit: 5 / 120 · 24 h = 1 h.',
        zh: '细胞所占的比例约等于时间所占的比例：5 / 120 · 24 小时 = 1 小时。',
        en: 'The share of cells is about the share of time: 5 / 120 · 24 h = 1 h.'
      }
    },
    {
      q: {
        de: 'Warum genügt beim „Gaspedal“ oft eine defekte Genkopie, bei der „Bremse“ nicht?',
        zh: '为什么“油门”常常只要一份基因拷贝出错就够，而“刹车”不行？',
        en: 'Why is one defective gene copy often enough for the “accelerator” but not for the “brake”?'
      },
      options: [
        { de: 'Bremsgene sind kürzer.', zh: '刹车基因更短。', en: 'Brake genes are shorter.' },
        { de: 'Von Gaspedal-Genen gibt es nur eine Kopie.', zh: '油门基因只有一份。', en: 'There is only one copy of accelerator genes.' },
        {
          de: 'Eine zweite, heile Bremse wirkt weiter, ein klemmendes Pedal gibt trotzdem Gas.',
          zh: '另一个完好的刹车仍起作用，而卡住的油门照样加速。',
          en: 'A second, intact brake still works, but a sticking pedal accelerates anyway.'
        }
      ],
      answer: 2,
      explain: {
        de: 'Zwei Bremsen sichern einander ab. Beim Gaspedal hilft die gesunde Kopie nicht.',
        zh: '两个刹车互为备份。对油门来说，完好的那一份帮不上忙。',
        en: 'Two brakes back each other up. With the accelerator the healthy copy does not help.'
      }
    },
    {
      q: {
        de: 'Eine einzelne Krebszelle verdoppelt sich alle 100 Tage. Nach wie vielen Jahren sind es etwa eine Milliarde (2³⁰)?',
        zh: '一个癌细胞每 100 天加倍一次。大约多少年后达到十亿个（2³⁰）？',
        en: 'A single cancer cell doubles every 100 days. After about how many years are there a billion (2³⁰)?'
      },
      options: [
        { de: 'nach 3 Jahren', zh: '3 年后', en: 'after 3 years' },
        { de: 'nach 8 Jahren', zh: '8 年后', en: 'after 8 years' },
        { de: 'nach 30 Jahren', zh: '30 年后', en: 'after 30 years' }
      ],
      answer: 1,
      explain: {
        de: '30 · 100 Tage = 3000 Tage, also gut 8 Jahre. Dann ist der Knoten etwa einen Zentimeter groß.',
        zh: '30 · 100 天 = 3000 天，即 8 年多。这时肿块大约一厘米大。',
        en: '30 · 100 days = 3000 days, so a good 8 years. By then the lump is about one centimetre in size.'
      }
    }
  ],
  ledger: [
    { v: 80, calc: () => 10 * 2 ** 3, note: undefined },
    { v: 640, calc: () => 10 * 2 ** 6, note: undefined },
    { v: 5120, calc: () => 10 * 2 ** 9, note: undefined },
    { v: 40960, calc: () => 10 * 2 ** 12, note: undefined },
    { v: 32, calc: () => (80 / 40) ** 5, note: undefined },
    { v: 1, calc: () => 5 / 120 * 24, note: undefined },
    { v: 3000, calc: () => 30 * 100, note: undefined },
    { v: 8, calc: () => 3000 / 365.25, note: 'rounded' },
    { v: 24, calc: () => 11 + 8 + 4 + 1, note: undefined }
  ]
});
