/* IR-C12 · Wissen: Zwei Fehler, seltene Dinge, falsche Hinweise */
Lab.deep({
  id: 'IR-C12',
  lead: {
    de: 'Eine KI kann auf drei Arten in die Irre führen: Die Schwelle verschiebt nur, welche Fehler sie macht. Bei seltenen Dingen sind die meisten Treffer falsch. Und manchmal hat sie etwas ganz anderes gelernt, als wir dachten.',
    zh: '人工智能可能从三个方面误导人：阈值只是改变它犯哪种错；对罕见的东西，大多数“命中”都是错的；有时它学到的，和我们以为的完全不同。',
    en: 'An AI can mislead in three ways: the threshold only shifts which mistakes it makes. With rare things most hits are wrong. And sometimes it has learned something quite different from what we thought.'
  },
  seen: {
    de: '20 erfundene Pilzbilder, je 10 giftig und essbar:\n\n<table><tr><th>Warnung ab</th><th>giftige übersehen</th><th>Fehlalarm</th></tr><tr><td>30</td><td>0</td><td>4</td></tr><tr><td>50</td><td>3</td><td>2</td></tr><tr><td>70</td><td>5</td><td>0</td></tr></table>\n\nUnter 1000 Bildern mit 500, 100 und 20 Eisvögeln stimmten 95 %, 67 % und 27 % der Meldungen. Der Hund-Wolf-Erkenner achtete nur auf Schnee und lag bei 2 von 4 Bildern falsch.',
    zh: '20 张虚构的蘑菇照片，有毒和可食各 10 张：\n\n<table><tr><th>警告线</th><th>漏掉的毒蘑菇</th><th>误报</th></tr><tr><td>30</td><td>0</td><td>4</td></tr><tr><td>50</td><td>3</td><td>2</td></tr><tr><td>70</td><td>5</td><td>0</td></tr></table>\n\n1000 张照片中有 500、100、20 只翠鸟时，报告正确的比例是 95%、67%、27%。分辨狗和狼的程序只看有没有雪，4 张里错了 2 张。',
    en: '20 made-up mushroom pictures, 10 each poisonous and edible:\n\n<table><tr><th>warning from</th><th>poisonous ones missed</th><th>false alarm</th></tr><tr><td>30</td><td>0</td><td>4</td></tr><tr><td>50</td><td>3</td><td>2</td></tr><tr><td>70</td><td>5</td><td>0</td></tr></table>\n\nAmong 1000 pictures with 500, 100 and 20 kingfishers, 95%, 67% and 27% of the reports were right. The dog-and-wolf recogniser only paid attention to snow and was wrong for 2 of 4 pictures.'
  },
  why: {
    de: '**Warum gibt die KI eine Punktzahl und keine klare Antwort?** Sie vergleicht ein Bild mit allem, was sie gelernt hat. Meist ähnelt es ein bisschen dem einen und ein bisschen dem anderen. Die Punktzahl drückt das aus. Erst der Mensch, der die Schwelle setzt, macht daraus ein Ja oder Nein.\n\n**Warum wird man nicht beide Fehler zugleich los?** Die Punktzahlen der giftigen und der essbaren Pilze überlappen. Zwischen 33 und 63 liegen beide Sorten durcheinander. Jede Schwelle in diesem Bereich lässt auf einer Seite etwas durch. Besser wird es nur, wenn die KI selbst besser trennt, etwa durch mehr Bilder oder zusätzliche Fotos von unten und im Schnitt.\n\n**Wie wählt man die Schwelle?** Man fragt: Was kostet welcher Fehler? Ein übersehener Giftpilz kann tödlich sein, ein Fehlalarm kostet nur ein Abendessen. Bei einem Gesichtsvergleich der Polizei ist es anders: Ein falscher Treffer kann einen Unschuldigen in Schwierigkeiten bringen. Dieselbe Technik braucht also verschiedene Schwellen.\n\n**Warum stimmen seltene Meldungen so selten?** Denke in Anzahlen statt in Prozent. Von 20 Eisvögeln findet die KI 18. Die übrigen 980 Bilder liefern 5 % falsche, das sind 49. Zusammen 67 Meldungen, davon 18 richtig. Nicht die KI ist schlechter geworden. Es gibt nur viel mehr Gelegenheiten für Fehlalarm als für echte Treffer.\n\n**Was hilft dagegen?** Ein zweiter, **unabhängiger** Test. Prüft ein Mensch die 67 gemeldeten Bilder, hat er wenig Arbeit und findet die 18 schnell. Die KI sortiert vor, der Mensch entscheidet. Bei ärztlichen Untersuchungen macht man es genauso: Nach einem auffälligen Ergebnis folgt ein genauerer Test.\n\n**Warum lernt eine KI den Schnee?** Beim Üben wird sie nur danach belohnt, wie oft sie richtig liegt. Der Hintergrund füllt den größten Teil des Bildes und passte immer. Der feine Unterschied in der Schnauze ist viel schwerer zu finden. Die KI nimmt die Abkürzung. Sie täuscht uns nicht mit Absicht, sie kennt unsere Frage einfach nicht.\n\n**Wie kommt man ihr auf die Schliche?** Man verdeckt Teile des Bildes und schaut, wann sich das Urteil ändert. Verschwindet der „Wolf“, sobald man den Schnee abdeckt, ist alles klar. Außerdem testet man mit Bildern, bei denen die Abkürzung versagt, also Hunde im Schnee.\n\n**Was ist mit ungerechten Fehlern?** Kommen manche Gruppen in den Übungsbildern kaum vor, kennt die KI sie schlecht. Eine gute Gesamtquote kann das verbergen: 95 % richtig klingt toll, auch wenn sich fast alle Fehler auf eine kleine Gruppe verteilen. Darum muss man die Quote für jede Gruppe **einzeln** ausrechnen.\n\n**Heißt eine hohe Punktzahl, dass die KI sich sicher ist?** Nicht unbedingt. Zeigt man ihr etwas, das in den Übungsbildern nie vorkam, sagt sie selten „kenne ich nicht“. Sie wählt die Antwort, die am wenigsten schlecht passt, und gibt dafür manchmal sogar 99 Punkte. Ein Pilzerkenner, der nur zehn Arten kennt, ordnet auch eine Kastanie einer dieser zehn Arten zu. Gute Programme prüfen deshalb zuerst, ob das Bild überhaupt zu den Übungsbildern passt.\n\n**Wie testet man ehrlich?** Mit Bildern, die beim Üben **nicht** dabei waren. Sonst prüft man nur das Gedächtnis, so wie bei einer Klassenarbeit mit genau den Aufgaben vom Vortag. Die Testbilder sollten außerdem aus dem echten Einsatz stammen: andere Kameras, schlechtes Licht, ungewohnte Orte.\n\n**Wer trägt die Verantwortung?** Nicht das Programm, sondern die Menschen, die es bauen und einsetzen. In der EU gelten für KI in heiklen Bereichen wie Medizin oder Bewerbungen besonders strenge Regeln. Dort muss zum Beispiel ein Mensch eingreifen können.',
    zh: '**为什么人工智能给出分数，而不是明确的答案？** 它把图片和学过的一切作比较。多数情况下，既有点像这个，又有点像那个，分数表达的就是这一点。由设定阈值的人，才把它变成“是”或“否”。\n\n**为什么不能同时消除两种错误？** 有毒和可食蘑菇的分数有重叠，在 33 到 63 之间两类混在一起。这个范围内的任何阈值，总会在一边放过一些。只有人工智能本身分得更清楚才会改善，例如用更多图片，或补拍底面和剖面。\n\n**怎样选阈值？** 要问：每种错误的代价是什么？漏掉一个毒蘑菇可能致命，误报只损失一顿晚饭。警方的人脸比对就不同：错误的匹配可能使无辜的人陷入麻烦。所以同样的技术需要不同的阈值。\n\n**为什么罕见事物的报告很少是对的？** 用个数来想，别用百分比。20 只翠鸟，人工智能找到 18 只。其余 980 张有 5% 出错，就是 49 张。一共 67 次报告，其中 18 次正确。并不是人工智能变差了，只是误报的机会远比真正命中的机会多。\n\n**怎么办？** 做第二次**独立的**检查。由人来看这 67 张被报告的图，工作量不大，很快就能找出那 18 张。人工智能先筛选，人来决定。医学检查也是这样：结果异常时，再做更精确的检查。\n\n**人工智能为什么学的是雪？** 训练时，只按答对多少来奖励它。背景占了图片的大部分，而且每次都对得上。嘴部的细微差别却难找得多。人工智能就走了捷径。它不是故意骗我们，它只是不知道我们问的是什么。\n\n**怎样识破它？** 遮住图片的一部分，看判断何时改变。如果一盖住雪，“狼”就没了，那就清楚了。另外，还要用捷径失灵的图片来测试，也就是雪地里的狗。\n\n**不公平的错误又是怎么回事？** 如果某些人群在训练图片里很少出现，人工智能就不熟悉他们。总体正确率可能掩盖这一点：95% 正确听起来很棒，但几乎所有错误可能都集中在一小群人身上。所以必须对每个群体**分别**计算正确率。\n\n**分数高就表示人工智能很有把握吗？** 不一定。给它看训练图片里从没出现过的东西，它很少会说“不认识”，而是选一个最不离谱的答案，有时甚至给出 99 分。只认识十种蘑菇的程序，也会把一颗栗子归到这十种之一。所以好的程序会先检查，图片与训练图片究竟像不像。\n\n**怎样诚实地测试？** 用训练时**没有**出现过的图片。否则考的只是记忆，就像考试用的正是前一天做过的题。测试图片还应当来自真实的使用场合：别的相机、昏暗的光线、不常见的地点。\n\n**谁来负责？** 不是程序，而是制造和使用它的人。在欧盟，用于医疗、招聘等敏感领域的人工智能，要遵守特别严格的规定，例如必须有人能够介入。',
    en: '**Why does the AI give a score and no clear answer?** It compares a picture with everything that it has learned. Mostly it resembles one thing a little and the other a little. The score expresses this. Only the person who sets the threshold turns it into a yes or no.\n\n**Why can you not get rid of both mistakes at once?** The scores of the poisonous and the edible mushrooms overlap. Between 33 and 63 both kinds are mixed up. Every threshold in this range lets something through on one side. It only gets better if the AI itself separates better, for example through more pictures or additional photos from below and in section.\n\n**How do you choose the threshold?** You ask: what does which mistake cost? A poisonous mushroom missed can be fatal, a false alarm costs only a dinner. With a face comparison by the police it is different: a wrong hit can get an innocent person into trouble. So the same technology needs different thresholds.\n\n**Why are rare reports so rarely right?** Think in numbers instead of per cent. Of 20 kingfishers the AI finds 18. The remaining 980 pictures give 5% wrong ones, that is 49. Together 67 reports, 18 of them right. The AI has not become worse. There are just many more opportunities for a false alarm than for a real hit.\n\n**What helps against this?** A second, **independent** test. If a person checks the 67 reported pictures, they have little work and quickly find the 18. The AI sorts in advance, the person decides. With medical examinations it is the same: after a conspicuous result a more precise test follows.\n\n**Why does an AI learn the snow?** In training it is only rewarded for how often it is right. The background fills most of the picture and always fitted. The fine difference in the muzzle is much harder to find. The AI takes the short cut. It does not deceive us on purpose, it simply does not know our question.\n\n**How do you find it out?** You cover parts of the picture and see when the verdict changes. If the “wolf” vanishes as soon as you cover the snow, all is clear. Besides, you test with pictures for which the short cut fails, so dogs in snow.\n\n**What about unfair mistakes?** If some groups hardly occur in the training pictures, the AI knows them badly. A good overall rate can hide this: 95% right sounds great even if almost all mistakes fall on a small group. So the rate must be calculated for every group **separately**.\n\n**Does a high score mean that the AI is sure?** Not necessarily. If you show it something that never occurred in the training pictures, it rarely says “I do not know this”. It chooses the answer that fits least badly and sometimes even gives 99 points for it. A mushroom recogniser that knows only ten species will assign a chestnut to one of these ten as well. So good programs first check whether the picture fits the training pictures at all.\n\n**How do you test honestly?** With pictures that were **not** there in training. Otherwise you only test memory, as in a class test with exactly the exercises from the day before. The test pictures should also come from real use: other cameras, bad light, unusual places.\n\n**Who is responsible?** Not the program but the people who build and use it. In the EU especially strict rules apply to AI in sensitive areas such as medicine or job applications. There, for example, a person must be able to step in.'
  },
  formula: {
    intro: { de: 'Welcher Anteil der Meldungen stimmt?', zh: '报告中有多大比例是对的？', en: 'Which share of the reports is right?' },
    eq: { de: 'A = R : (R + F)', zh: 'A = R ÷ (R + F)', en: 'A = R : (R + F)' },
    read: { de: 'Richtige Meldungen geteilt durch alle Meldungen.', zh: '正确的报告数除以全部报告数。', en: 'Right reports divided by all reports.' },
    symbols: [['R', { de: 'richtige Meldungen', zh: '正确的报告', en: 'right reports' }], ['F', { de: 'falsche Meldungen', zh: '错误的报告', en: 'wrong reports' }]],
    example: {
      de: '20 Eisvögel: R = 0,9 · 20 = 18, F = 0,05 · 980 = 49, A = 18 : 67, rund 27 %.',
      zh: '20 只翠鸟：R = 0.9 × 20 = 18，F = 0.05 × 980 = 49，A = 18 ÷ 67，约 27%。',
      en: '20 kingfishers: R = 0.9 · 20 = 18, F = 0.05 · 980 = 49, A = 18 : 67, about 27%.'
    },
    deeper: {
      de: 'Zwei Namen helfen beim Lesen von Berichten. Die **Trefferquote** ist der Anteil der echten Fälle, die gefunden werden, hier 90 %. Die **Genauigkeit** einer Meldung ist A. Beide können weit auseinanderliegen, und die Genauigkeit hängt zusätzlich davon ab, wie häufig das Gesuchte ist.',
      zh: '读报告时，有两个名称很有用。**召回率**是真实情况中被找到的比例，这里是 90%。报告的**精确率**就是 A。两者可以相差很远，而且精确率还取决于所找的东西有多常见。',
      en: 'Two names help when reading reports. The **recall** is the share of real cases that are found, here 90%. The **precision** of a report is A. The two can be far apart, and the precision also depends on how common the thing looked for is.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Die KI erkennt 90 %, also stimmen 90 % ihrer Meldungen.“',
        zh: '“人工智能能识别 90%，所以它的报告 90% 是对的。”',
        en: '“The AI recognises 90%, so 90% of its reports are right.”'
      },
      fix: {
        de: 'Das sind zwei verschiedene Fragen. Wie viele Meldungen stimmen, hängt auch von der Häufigkeit ab.',
        zh: '这是两个不同的问题。报告有多少正确，还取决于出现的频率。',
        en: 'These are two different questions. How many reports are right also depends on how common the thing is.'
      }
    },
    {
      claim: { de: '„Mehr Übungsbilder lösen jedes Problem.“', zh: '“训练图片越多，什么问题都能解决。”', en: '“More training pictures solve every problem.”' },
      fix: {
        de: 'Tausend weitere Wölfe im Schnee ändern nichts. Es müssen andere Bilder sein.',
        zh: '再来一千张雪地里的狼也没用，必须是不一样的图片。',
        en: 'A thousand more wolves in snow change nothing. They have to be different pictures.'
      }
    },
    {
      claim: { de: '„Ein Computer kann nicht ungerecht sein.“', zh: '“计算机不可能不公平。”', en: '“A computer cannot be unfair.”' },
      fix: {
        de: 'Er will niemandem schaden, übernimmt aber Lücken und Vorurteile aus seinen Übungsdaten.',
        zh: '它不想伤害谁，却会沿袭训练数据里的空白和偏见。',
        en: 'It does not want to harm anyone but takes over gaps and prejudices from its training data.'
      }
    }
  ],
  life: {
    de: '**Spamfilter:** Ab und zu in den Spamordner zu schauen, lohnt sich. Dort landen die Fehlalarme.\n\n**Rauchmelder:** Auch er hat eine Schwelle. Man nimmt ein paar Fehlalarme beim Kochen in Kauf, damit kein Brand übersehen wird.\n\n**Selbstfahrende Autos:** Eine Plastiktüte für ein Hindernis zu halten, ist lästig. Ein Kind für eine Tüte zu halten, wäre schlimm.\n\n**Zum Ausprobieren:** Zeige einer Bilderkennung eine gezeichnete Katze, eine Katze von hinten und eine Katze unter einer Decke. Notiere jedes Mal das Urteil.',
    zh: '**垃圾邮件过滤器：** 偶尔看看垃圾箱是值得的，误报都在那里。\n\n**烟雾报警器：** 它也有阈值。宁可做饭时误响几次，也不能漏掉一场火灾。\n\n**自动驾驶汽车：** 把塑料袋当成障碍物，只是烦人。把孩子当成塑料袋，就很可怕。\n\n**动手试试：** 给图像识别程序看一只画出来的猫、一只猫的背影和一只盖着毯子的猫，每次记下它的判断。',
    en: '**Spam filter:** it is worth looking into the spam folder now and then. That is where the false alarms land.\n\n**Smoke alarm:** it too has a threshold. You put up with a few false alarms while cooking so that no fire is missed.\n\n**Self-driving cars:** taking a plastic bag for an obstacle is annoying. Taking a child for a bag would be terrible.\n\n**Try it out:** show an image recognition program a drawn cat, a cat from behind and a cat under a blanket. Note the verdict each time.'
  },
  quiz: [
    {
      q: {
        de: '1000 Pakete, in 10 steckt etwas Verbotenes. Ein Scanner meldet alle 10 und dazu 9 % der 990 anderen (rund 89). Wie viel Prozent der Meldungen stimmen ungefähr?',
        zh: '1000 个包裹，10 个里有违禁品。扫描仪报出全部 10 个，另外误报其余 990 个中的 9%（约 89 个）。报告大约有百分之几是对的？',
        en: '1000 parcels, 10 contain something forbidden. A scanner reports all 10 and in addition 9% of the 990 others (about 89). Roughly what percentage of the reports is right?'
      },
      options: [{ de: '91 %', zh: '91%', en: '91%' }, { de: '50 %', zh: '50%', en: '50%' }, { de: '10 %', zh: '10%', en: '10%' }],
      answer: 2,
      explain: { de: '10 von 99 Meldungen.', zh: '99 次报告中有 10 次。', en: '10 of 99 reports.' }
    },
    {
      q: {
        de: 'Ein Filter soll auf keinen Fall eine wichtige Mail aussortieren. Wie stellt man die Schwelle für „Spam“ ein (hohe Punktzahl = sieht nach Spam aus)?',
        zh: '过滤器绝不能误删重要邮件。“垃圾邮件”的阈值应怎样设（分数越高越像垃圾邮件）？',
        en: 'A filter must on no account sort out an important mail. How do you set the threshold for “spam” (high score = looks like spam)?'
      },
      options: [{ de: 'hoch', zh: '高', en: 'high' }, { de: 'niedrig', zh: '低', en: 'low' }, { de: 'genau auf die Mitte', zh: '正好中间', en: 'exactly in the middle' }],
      answer: 0,
      explain: {
        de: 'Dann wird nur aussortiert, was sehr deutlich nach Spam aussieht.',
        zh: '这样只有非常像垃圾邮件的才会被过滤掉。',
        en: 'Then only what looks very clearly like spam is sorted out.'
      }
    },
    {
      q: {
        de: 'Eine KI erkennt Kühe auf Wiesen fast immer, Kühe am Strand fast nie. Welcher Verdacht liegt nahe?',
        zh: '人工智能几乎总能认出草地上的牛，却几乎认不出沙滩上的牛。最可能的原因是什么？',
        en: 'An AI almost always recognises cows on meadows, cows on a beach almost never. Which suspicion is obvious?'
      },
      options: [
        { de: 'Kühe am Strand sind zu klein.', zh: '沙滩上的牛太小。', en: 'Cows on a beach are too small.' },
        { de: 'Sie hat sich die grüne Wiese als Hinweis gemerkt.', zh: '它把绿草地当成了线索。', en: 'It has learned the green meadow as a clue.' },
        { de: 'Die Kamera am Strand ist schlechter.', zh: '沙滩上的相机更差。', en: 'The camera on the beach is worse.' }
      ],
      answer: 1,
      explain: {
        de: 'Auf den Übungsbildern standen Kühe wohl fast immer im Gras.',
        zh: '训练图片里的牛大概几乎都在草地上。',
        en: 'In the training pictures cows probably almost always stood in grass.'
      }
    }
  ],
  ledger: [
    { v: 18, calc: () => 0.9 * 20, note: '' },
    { v: 980, calc: () => 1000 - 20, note: '' },
    { v: 49, calc: () => 0.05 * 980, note: '' },
    { v: 67, calc: () => 18 + 49, note: '' },
    { v: 27, calc: () => 1800 / 67, note: '%' },
    { v: 95, calc: () => 45000 / (450 + 25), note: '%' },
    { v: 99, calc: () => 10 + 89, note: '' },
    { v: 89, calc: () => 0.09 * 990, note: '' },
    { v: 10, calc: () => 1000 / 99, note: '%' }
  ]
});
