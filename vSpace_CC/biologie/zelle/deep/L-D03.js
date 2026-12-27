/* L-D03 · Wissen: CRISPR */
Lab.deep({
  id: 'L-D03',
  lead: {
    de: 'Mit [[crispr]] lässt sich DNA an einer frei gewählten Stelle schneiden. Die [[leitrna]] findet das Ziel, das Eiweiß Cas9 schneidet. Was danach geschieht, entscheidet die Reparatur der Zelle: Ein Gen wird ausgeschaltet oder gezielt geändert.',
    zh: '用[[crispr]]可以在自由选定的位置切开 DNA。[[leitrna]]找到目标，蛋白质 Cas9 负责切开。之后怎样，取决于细胞的修复：基因被关闭，或者被定向修改。',
    en: 'With [[crispr]] DNA can be cut at a freely chosen place. The [[leitrna]] finds the target, the protein Cas9 cuts. What happens then is decided by the cell’s repair: a gene is switched off or changed on purpose.'
  },
  seen: {
    de: '**Suchen.** Die Leit-RNA GACCUGAUCA passt an zwei Stellen vollständig. Geschnitten wird nur dort, wo dahinter TGG steht.\n\n**Reparieren.** Das Gen beginnt mit ATG GCT GAC CTG ATC ATG …\n\n<table><tr><th>Reparatur</th><th>Protein</th><th>Folge</th></tr><tr><td>vorher</td><td>Met-Ala-Asp-Leu-Ile-Met-Ala-Leu-Arg-Ser</td><td>arbeitet</td></tr><tr><td>1 Paar verloren</td><td>Met-Ala-Asp-Leu-Thr-Trp-His-Stopp</td><td>zu kurz, ausgeschaltet</td></tr><tr><td>3 Paare verloren</td><td>Met-Ala-Asp-Leu-Met-Ala-Leu-Arg-Ser</td><td>eine Aminosäure fehlt</td></tr><tr><td>mit Vorlage</td><td>Met-Ala-Asp-Leu-Thr-Met-Ala-Leu-Arg-Ser</td><td>genau eine getauscht</td></tr></table>\n\nDas Gen im Modell ist erfunden und sehr kurz. Echte Gene haben meist über 1000 Buchstaben, oft sogar viel mehr.',
    zh: '**寻找。** 向导 RNA GACCUGAUCA 在两个位置完全匹配。只有后面是 TGG 的那处才被切开。\n\n**修复。** 基因的开头是 ATG GCT GAC CTG ATC ATG …\n\n<table><tr><th>修复方式</th><th>蛋白质</th><th>结果</th></tr><tr><td>之前</td><td>Met-Ala-Asp-Leu-Ile-Met-Ala-Leu-Arg-Ser</td><td>正常工作</td></tr><tr><td>丢失 1 对</td><td>Met-Ala-Asp-Leu-Thr-Trp-His-终止</td><td>太短，被关闭</td></tr><tr><td>丢失 3 对</td><td>Met-Ala-Asp-Leu-Met-Ala-Leu-Arg-Ser</td><td>少一个氨基酸</td></tr><tr><td>用模板</td><td>Met-Ala-Asp-Leu-Thr-Met-Ala-Leu-Arg-Ser</td><td>正好换一个</td></tr></table>\n\n模型中的基因是编出来的，而且很短。真正的基因大多超过 1000 个字母，常常还多得多。',
    en: '**Searching.** The guide RNA GACCUGAUCA matches completely at two places. The cut is made only where TGG stands behind it.\n\n**Repairing.** The gene begins with ATG GCT GAC CTG ATC ATG …\n\n<table><tr><th>repair</th><th>protein</th><th>result</th></tr><tr><td>before</td><td>Met-Ala-Asp-Leu-Ile-Met-Ala-Leu-Arg-Ser</td><td>works</td></tr><tr><td>1 pair lost</td><td>Met-Ala-Asp-Leu-Thr-Trp-His-stop</td><td>too short, switched off</td></tr><tr><td>3 pairs lost</td><td>Met-Ala-Asp-Leu-Met-Ala-Leu-Arg-Ser</td><td>one amino acid missing</td></tr><tr><td>with a template</td><td>Met-Ala-Asp-Leu-Thr-Met-Ala-Leu-Arg-Ser</td><td>exactly one exchanged</td></tr></table>\n\nThe gene in the model is invented and very short. Real genes usually have more than 1000 letters, often many more.'
  },
  why: {
    de: '**Wozu haben Bakterien so etwas?** Viele werden ständig von Viren befallen. Überlebt ein Bakterium, schneidet es ein Stück der Virus-DNA heraus und legt es im eigenen Erbgut ab, wie ein Fahndungsfoto. Diese Sammlung heißt CRISPR. Kommt das Virus wieder, wird das Stück in RNA abgeschrieben und Cas9 mitgegeben. Weil die Kopien vererbt werden, sind auch die Nachkommen geschützt.\n\n**Wozu dient das PAM?** Das Fahndungsfoto im eigenen Erbgut passt ja ebenfalls perfekt zur Leit-RNA. Ohne Zusatzregel würde Cas9 die eigene DNA zerschneiden. Hinter den gespeicherten Stücken steht aber kein PAM. So unterscheidet das Bakterium zwischen eigen und fremd.\n\n**Wie findet Cas9 die Stelle so schnell?** Es prüft nicht jeden Buchstaben. Es sucht zuerst nach GG. Nur dort öffnet es die Doppelhelix ein kleines Stück und vergleicht, beginnend direkt neben dem PAM. Passt schon der Anfang nicht, lässt es sofort wieder los. In zufälliger DNA steht ein GG an einer bestimmten Stelle mit der Wahrscheinlichkeit 1 : 16.\n\n**Warum braucht man in echten Zellen 20 Buchstaben?** Je länger der Text, desto seltener kommt er zufällig vor. Bei 10 Buchstaben gibt es etwa eine Million Möglichkeiten. In einem Erbgut mit 3 Milliarden Paaren gäbe es Tausende Treffer. Bei 20 Buchstaben ist meist nur einer zu erwarten.\n\n**Wie repariert die Zelle?** Der schnelle Weg verbindet die Enden einfach wieder. Oft gelingt das fehlerfrei, doch dann schneidet Cas9 erneut. Früher oder später geht etwas verloren oder kommt hinzu. Erst dann passt die Leit-RNA nicht mehr, und Ruhe kehrt ein. Der genaue Weg benutzt eine Vorlage mit gleichen Rändern. Er läuft fast nur in Zellen ab, die sich gerade teilen, und gelingt deutlich seltener.\n\n**Geht es auch ohne Schnitt durch beide Stränge?** Ja. Bei neueren Verfahren ist die Schere stumpf gemacht und mit einem Enzym verbunden, das einen einzelnen Buchstaben chemisch umwandelt, zum Beispiel C in T. Das ist schonender, weil die DNA nicht ganz durchtrennt wird.\n\n**Wie kommt Cas9 in die Zelle?** Bei Zellen im Labor genügt ein kurzer elektrischer Stoß, der die Membran für Augenblicke durchlässig macht. Im Körper ist es schwieriger. Man verpackt die Bauanleitung in harmlose Viren oder in winzige Fetttröpfchen, wie bei mRNA-Impfstoffen. Diese landen vor allem in der Leber. Andere Organe zu erreichen, ist zurzeit eine der größten Hürden.\n\n**Was war früher anders?** Auch vor 2012 konnte man DNA gezielt schneiden. Man musste aber für jedes Ziel ein neues Eiweiß entwerfen, und das dauerte Monate. Eine Leit-RNA bestellt man dagegen im Internet und hat sie in wenigen Tagen. Nicht das Schneiden war also die große Neuerung, sondern die einfache Adresse.',
    zh: '**细菌为什么会有这种东西？** 许多细菌不断受到病毒攻击。细菌如果活下来，就切下一段病毒 DNA，存进自己的基因组，像一张通缉照片。这些收藏就叫 CRISPR。病毒再来时，这段序列被转录成 RNA，交给 Cas9。因为会遗传，后代也受到保护。\n\n**PAM 有什么用？** 自己基因组里的“通缉照片”和向导 RNA 也完全匹配。如果没有附加规则，Cas9 就会切碎自己的 DNA。但在存储的片段后面没有 PAM。细菌就这样区分自己和外来者。\n\n**Cas9 怎样这么快找到位置？** 它不会逐个字母检查，而是先找 GG。只有在那里，它才把双螺旋打开一小段，从紧靠 PAM 的地方开始比较。如果开头就不匹配，它马上放开。在随机的 DNA 中，某个位置是 GG 的概率为 1 : 16。\n\n**真正的细胞里为什么需要 20 个字母？** 文字越长，碰巧出现的机会越小。10 个字母约有一百万种可能。在 30 亿对的基因组中就会有几千处匹配。20 个字母时，通常只会有一处。\n\n**细胞怎样修复？** 快的方法是直接把断口重新连上。常常能做到毫无差错，但 Cas9 又会再切。迟早会丢失或多出一些字母。这时向导 RNA 不再匹配，才安静下来。精确的方法使用两端相同的模板，几乎只在正在分裂的细胞里进行，成功率低得多。\n\n**能不能不切断两条链？** 能。在较新的方法中，剪刀被改造得不能完全切断，并连上一种酶，用化学方法把单个字母变成另一个，例如把 C 变成 T。这样更温和，因为 DNA 没有完全断开。\n\n**Cas9 怎样进入细胞？** 对实验室里的细胞，短暂的电击就够了，它使膜在瞬间能透过物质。在体内就难得多。人们把制造说明装进无害的病毒或极小的脂肪颗粒里，就像 mRNA 疫苗那样。它们主要到达肝脏。怎样到达其他器官，是目前最大的难题之一。\n\n**以前有什么不同？** 2012 年以前也能定点切割 DNA，但每个目标都要设计一种新的蛋白质，需要几个月。而向导 RNA 可以在网上订购，几天就到。所以真正的突破不在于切割，而在于“地址”很容易写。',
    en: '**Why do bacteria have such a thing?** Many are constantly attacked by viruses. If a bacterium survives, it cuts out a piece of the virus DNA and stores it in its own genome, like a wanted poster. This collection is called CRISPR. If the virus comes back, the piece is copied into RNA and given to Cas9. Because the copies are inherited, the offspring are protected too.\n\n**What is the PAM for?** The wanted poster in its own genome also matches the guide RNA perfectly. Without an extra rule Cas9 would cut up its own DNA. But there is no PAM behind the stored pieces. This is how the bacterium distinguishes between its own and foreign DNA.\n\n**How does Cas9 find the place so fast?** It does not check every letter. It first looks for GG. Only there does it open the double helix a little and compare, starting right next to the PAM. If the beginning does not match, it lets go at once. In random DNA there is a GG at a given place with a probability of 1 : 16.\n\n**Why are 20 letters needed in real cells?** The longer the text, the more rarely it occurs by chance. With 10 letters there are about a million possibilities. In a genome of 3 billion pairs there would be thousands of hits. With 20 letters usually only one is to be expected.\n\n**How does the cell repair?** The fast way simply joins the ends again. This often works without error, but then Cas9 cuts once more. Sooner or later something is lost or added. Only then does the guide RNA no longer match, and peace returns. The exact way uses a template with the same edges. It takes place almost only in cells that are dividing and succeeds much more rarely.\n\n**Is it possible without cutting both strands?** Yes. In newer methods the scissors have been blunted and linked to an enzyme that chemically converts a single letter, for example C into T. This is gentler, because the DNA is not cut right through.\n\n**How does Cas9 get into the cell?** For cells in the laboratory a short electric pulse is enough, which makes the membrane leaky for a moment. In the body it is harder. The instructions are packed into harmless viruses or into tiny droplets of fat, as with mRNA vaccines. These end up mainly in the liver. Reaching other organs is one of the greatest hurdles at present.\n\n**What was different before?** Before 2012 too, DNA could be cut at a chosen place. But a new protein had to be designed for every target, and that took months. A guide RNA, in contrast, can be ordered on the internet and arrives in a few days. So the great novelty was not the cutting but the simple address.'
  },
  formula: {
    intro: { de: 'Wie oft kommt ein Text mit n Buchstaben zufällig vor?', zh: '一段 n 个字母的文字会碰巧出现多少次？', en: 'How often does a text with n letters occur by chance?' },
    eq: { de: 'E = G / 4ⁿ', zh: 'E = G / 4ⁿ', en: 'E = G / 4ⁿ' },
    read: { de: 'Länge des Erbguts geteilt durch die Zahl der möglichen Texte.', zh: '基因组的长度除以可能的文字种数。', en: 'Length of the genome divided by the number of possible texts.' },
    symbols: [
      ['E', { de: 'erwartete Treffer', zh: '预期的匹配次数', en: 'expected hits' }],
      ['G', { de: 'Buchstabenpaare im Erbgut', zh: '基因组中的碱基对数', en: 'pairs of letters in the genome' }],
      ['n', { de: 'Länge des Textes', zh: '文字的长度', en: 'length of the text' }]
    ],
    example: {
      de: 'Mensch: G = 3 · 10⁹. Gerechnet wird mit einem Strang und zufälliger Verteilung.\n\n1. n = 10: 4¹⁰ ≈ 1,05 · 10⁶, also E ≈ 2900\n\n2. n = 20: 4²⁰ ≈ 1,1 · 10¹², also E ≈ 0,003\n\n20 Buchstaben reichen, um fast immer eine einzige Stelle zu treffen.',
      zh: '人：G = 3 · 10⁹。这里只算一条链，并假设随机分布。\n\n1. n = 10：4¹⁰ ≈ 1.05 · 10⁶，所以 E ≈ 2900\n\n2. n = 20：4²⁰ ≈ 1.1 · 10¹²，所以 E ≈ 0.003\n\n20 个字母几乎总能只对准唯一的位置。',
      en: 'Human: G = 3 · 10⁹. The calculation uses one strand and a random distribution.\n\n1. n = 10: 4¹⁰ ≈ 1.05 · 10⁶, so E ≈ 2900\n\n2. n = 20: 4²⁰ ≈ 1.1 · 10¹², so E ≈ 0.003\n\n20 letters are enough to hit a single place almost always.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Cas9 baut das neue Gen ein.“', zh: '“新基因是 Cas9 装进去的。”', en: '"Cas9 inserts the new gene."' },
      fix: {
        de: 'Cas9 schneidet nur. Alles Weitere erledigt die Reparatur der Zelle.',
        zh: 'Cas9 只负责切，其余都由细胞的修复系统完成。',
        en: 'Cas9 only cuts. Everything else is done by the cell’s repair.'
      }
    },
    {
      claim: { de: '„Ein fehlender Buchstabe ist weniger schlimm als drei.“', zh: '“少一个字母没有少三个严重。”', en: '"One missing letter is less bad than three."' },
      fix: {
        de: 'Oft ist es umgekehrt. Ein fehlender verschiebt das ganze Leseraster, drei lassen es heil.',
        zh: '常常相反。少一个会使整个阅读框移位，少三个则不会。',
        en: 'Often it is the other way round. One missing letter shifts the whole reading frame, three leave it intact.'
      }
    },
    {
      claim: { de: '„Jede Genänderung wird vererbt.“', zh: '“任何基因改变都会遗传。”', en: '"Every change of a gene is inherited."' },
      fix: {
        de: 'Nur wenn Eizellen, Spermien oder ein früher Embryo betroffen sind. Bei Körperzellen, etwa im Blut, endet die Änderung mit dem Menschen.',
        zh: '只有卵细胞、精子或早期胚胎发生改变才会。体细胞（如血细胞）的改变只限于本人。',
        en: 'Only if egg cells, sperm or an early embryo are affected. With body cells, for example in the blood, the change ends with the person.'
      }
    }
  ],
  life: {
    de: '**Sichelzellkrankheit.** Seit Ende 2023 ist die erste Behandlung mit CRISPR zugelassen. Ärzte entnehmen Blutstammzellen, schalten darin einen Bremser für das Blut-Eiweiß ungeborener Kinder aus und geben die Zellen zurück. Das alte, gesunde Hämoglobin wird wieder gebildet.\n\n**Landwirtschaft.** Es gibt Weizen, der gegen Mehltau widerstandsfähig ist, und Tomaten mit mehr Vitaminen. Über die Regeln dafür wird in Europa noch gestritten.\n\n**Wo ist die Grenze?** 2018 kamen in China Kinder zur Welt, deren Erbgut ein Forscher als Embryo verändert hatte. Fast alle Fachleute verurteilten das. Die Folgen waren nicht absehbar, und niemand kann die Kinder fragen. Er kam ins Gefängnis.\n\n**Nobelpreis 2020** für Emmanuelle Charpentier und Jennifer Doudna, nur acht Jahre nach ihrer entscheidenden Veröffentlichung.',
    zh: '**镰状细胞病。** 2023 年底，第一种使用 CRISPR 的疗法获得批准。医生取出造血干细胞，关闭其中一个抑制胎儿型血红蛋白的基因，再把细胞输回去。早先那种健康的血红蛋白又开始生成。\n\n**农业。** 已经有抗白粉病的小麦和维生素更多的番茄。欧洲对相关规定还有争论。\n\n**界限在哪里？** 2018 年，中国有孩子出生，他们的基因组在胚胎时就被一位研究者改动过。几乎所有专家都谴责这种做法。后果无法预料，也没有人能事先征求孩子的意见。他因此入狱。\n\n**2020 年诺贝尔奖**授予埃玛纽埃尔·沙彭蒂耶和珍妮弗·道德纳，距她们的关键论文只有八年。',
    en: '**Sickle cell disease.** Since the end of 2023 the first treatment with CRISPR has been approved. Doctors take blood stem cells, switch off a brake in them on the blood protein of unborn children and give the cells back. The old, healthy haemoglobin is made again.\n\n**Farming.** There is wheat that resists mildew, and there are tomatoes with more vitamins. The rules for this are still disputed in Europe.\n\n**Where is the limit?** In 2018 children were born in China whose genome a researcher had changed when they were embryos. Almost all experts condemned this. The consequences could not be foreseen, and nobody can ask the children. The researcher went to prison.\n\n**Nobel Prize 2020** for Emmanuelle Charpentier and Jennifer Doudna, only eight years after their decisive publication.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Leit-RNA passt vollständig, dahinter steht AGG. Schneidet Cas9?',
        zh: '向导 RNA 完全匹配，后面是 AGG。Cas9 会切吗？',
        en: 'A guide RNA matches completely, and behind it is AGG. Does Cas9 cut?'
      },
      options: [
        { de: 'Nein, dort muss TGG stehen.', zh: '不会，必须是 TGG。', en: 'No, there must be TGG.' },
        { de: 'Ja, der erste Buchstabe des PAM ist beliebig.', zh: '会，PAM 的第一个字母可以是任意的。', en: 'Yes, the first letter of the PAM can be any.' },
        { de: 'Nein, dort darf gar nichts stehen.', zh: '不会，那里什么都不能有。', en: 'No, nothing at all may stand there.' }
      ],
      answer: 1,
      explain: { de: 'Verlangt wird nur: ein beliebiger Buchstabe, dann GG.', zh: '只要求：任意一个字母，然后是 GG。', en: 'All that is required: any letter, then GG.' }
    },
    {
      q: {
        de: 'Nach der Reparatur fehlen 4 Paare mitten im Gen. Was ist zu erwarten?',
        zh: '修复后，基因中间少了 4 对。会有什么结果？',
        en: 'After the repair 4 pairs are missing in the middle of the gene. What is to be expected?'
      },
      options: [
        { de: 'Das Leseraster ist verschoben, das Protein meist unbrauchbar.', zh: '阅读框移位，蛋白质多半不能用了。', en: 'The reading frame is shifted, the protein usually useless.' },
        { de: 'Es fehlt genau eine Aminosäure.', zh: '正好少一个氨基酸。', en: 'Exactly one amino acid is missing.' },
        { de: 'Es ändert sich nichts.', zh: '没有变化。', en: 'Nothing changes.' }
      ],
      answer: 0,
      explain: { de: '4 ist kein Vielfaches von 3.', zh: '4 不是 3 的倍数。', en: '4 is not a multiple of 3.' }
    },
    {
      q: {
        de: 'Warum zerschneidet Cas9 im Bakterium nicht die eigene CRISPR-Sammlung?',
        zh: '细菌的 Cas9 为什么不会切碎自己的 CRISPR 收藏？',
        en: 'Why does Cas9 in the bacterium not cut up its own CRISPR collection?'
      },
      options: [
        { de: 'Weil dort die Leit-RNA nicht passt.', zh: '因为那里与向导 RNA 不匹配。', en: 'Because the guide RNA does not match there.' },
        { de: 'Weil Cas9 nur Viren sehen kann.', zh: '因为 Cas9 只能看见病毒。', en: 'Because Cas9 can see only viruses.' },
        { de: 'Weil hinter den gespeicherten Stücken kein PAM steht.', zh: '因为存储的片段后面没有 PAM。', en: 'Because there is no PAM behind the stored pieces.' }
      ],
      answer: 2,
      explain: { de: 'Die Texte stimmen überein, aber das zweite Kennzeichen fehlt.', zh: '文字相同，但缺少第二个标记。', en: 'The texts agree, but the second mark is missing.' }
    }
  ],
  ledger: [
    { v: 1.05, calc: () => 4 ** 10 / 1e6, note: 'e6' },
    { v: 2900, calc: () => Math.round(3e9 / 4 ** 10 / 100) * 100, note: '' },
    { v: 1.1, calc: () => 4 ** 20 / 1e12, note: 'e12' },
    { v: 0.003, calc: () => 3e9 / 4 ** 20, note: '' },
    { v: 16, calc: () => 4 ** 2, note: '' }
  ]
});
