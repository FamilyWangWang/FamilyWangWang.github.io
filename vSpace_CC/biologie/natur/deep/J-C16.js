/* J-C16 · Wissen: Vom Netz auf den ganzen Teich schließen */
Lab.deep({
  id: 'J-C16',
  lead: {
    de: 'Man muss nicht alle Tiere zählen, um ihre Zahl zu schätzen. Es genügt, einige zu markieren und später nachzusehen, wie stark sie sich verdünnt haben. Entscheidend ist, ob die Bedingungen stimmen.',
    zh: '估计动物的数量，不必全部数一遍。只要给一部分做标记，以后看看它们被稀释了多少。关键是条件是否满足。',
    en: 'You do not have to count all animals to estimate their number. It is enough to mark some and look later how strongly they have been diluted. What matters is whether the conditions hold.'
  },
  seen: {
    de: '40 Fische markiert, später 50 gefangen, davon 10 mit Marke: geschätzt 200, nachgezählt 200.\n\n<table><tr><th>Marken im zweiten Fang</th><th>Schätzung</th></tr><tr><td>25 (sofort am selben Ort)</td><td>80</td></tr><tr><td>20</td><td>100</td></tr><tr><td>10</td><td>200</td></tr><tr><td>5 (Hälfte der Marken abgefallen)</td><td>400</td></tr><tr><td>4</td><td>500</td></tr></table>',
    zh: '标记 40 条，后来捕到 50 条，其中 10 条有标记：估计 200，实数 200。\n\n<table><tr><th>第二次捕到的标记数</th><th>估计</th></tr><tr><td>25（马上在原处捕）</td><td>80</td></tr><tr><td>20</td><td>100</td></tr><tr><td>10</td><td>200</td></tr><tr><td>5（一半标记脱落）</td><td>400</td></tr><tr><td>4</td><td>500</td></tr></table>',
    en: '40 fish tagged, 50 caught later, 10 of them with a tag: estimated 200, counted 200.\n\n<table><tr><th>tags in the second catch</th><th>estimate</th></tr><tr><td>25 (at once in the same place)</td><td>80</td></tr><tr><td>20</td><td>100</td></tr><tr><td>10</td><td>200</td></tr><tr><td>5 (half the tags fallen off)</td><td>400</td></tr><tr><td>4</td><td>500</td></tr></table>'
  },
  why: {
    de: '**Warum funktioniert das überhaupt?** Der zweite Fang ist eine **Stichprobe**. Wenn jeder Fisch die gleiche Chance hat, ins Netz zu gehen, sieht das Netz im Kleinen aus wie der Teich im Großen. Ist im Netz ein Fünftel rot markiert, dann auch ungefähr im Teich. Und ein Fünftel des Teichs kennen wir genau, denn wir haben die 40 selbst markiert.\n\n**Wo steckt die Verdünnung?** Denk an einen Löffel Sirup in einer Kanne Wasser. Aus der Süße eines Glases kann man ausrechnen, wie viel Wasser in der Kanne war. Ärzte messen auf diese Weise die Blutmenge eines Menschen: Man spritzt eine bekannte Menge eines harmlosen Farbstoffs und misst nach kurzer Zeit, wie stark er verdünnt ist.\n\n**Warum trifft man nicht immer genau 10?** Zufall. Bei 200 Fischen und 40 Marken findet man im zweiten Netz mal 8, mal 13. Das ergibt Schätzungen zwischen etwa 154 und 250. Eine ehrliche Antwort lautet deshalb nicht „200“, sondern „ungefähr 150 bis 300“. Mit mehr Marken und einem größeren zweiten Fang wird der Bereich enger.\n\n**Warum muss man warten?** Direkt nach dem Freilassen sind die markierten noch am selben Ufer. Sie müssen sich mischen können. Wartet man aber zu lange, werden Fische geboren, sterben oder wandern ab. Eine Woche ist ein Kompromiss, bei Elefanten wären es Monate.\n\n**Was, wenn neue Fische dazukommen?** Dann sinkt der Anteil der Marken, und man schätzt die Zahl zum Zeitpunkt des zweiten Fangs. Sterben markierte und unmarkierte gleich häufig, bleibt der Anteil dagegen gleich. Es kommt also genau darauf an, **wer** dazukommt oder verschwindet.\n\n**Dürfen sich Tiere verschieden verhalten?** Das ist das größte Problem. Manche Mäuse lieben die Falle wegen des Futters, andere meiden sie nach dem ersten Schreck. Im ersten Fall findet man zu viele Marken und schätzt zu wenig. Im zweiten ist es umgekehrt. Deshalb fangen Forscher oft mehrmals hintereinander. Aus der ganzen Geschichte der einzelnen Tiere kann ein Computer solche Unterschiede herausrechnen.\n\n**Schadet die Marke dem Tier?** Sie darf es nicht. Ein knallrot bemalter Käfer würde eher gefressen. Dann fehlen Marken, die Schätzung wird zu hoch, und dem Käfer ist auch nicht geholfen. Gute Marken sind klein, leicht und haltbar. Noch besser sind natürliche: die Streifen eines Tigers, die Kerben in einer Delfinflosse, das Erbgut aus einem Haar.\n\n**Wofür braucht man die Zahlen?** Ohne sie weiß niemand, ob eine Art bedroht ist oder ob ein Schutzgebiet hilft. Auch Fischer dürfen nur so viel fangen, wie nachwächst. Dafür muss man erst wissen, wie viel da ist.\n\n**Geht es auch ohne zweimal zu fangen?** Ja, bei allem, was stillsteht. Pflanzen zählt man in zufällig gelegten **Quadraten** von zum Beispiel 1 m² und rechnet hoch. Auch hier ist der häufigste Fehler, dass man die Quadrate dorthin legt, wo es besonders schön aussieht.\n\n**Warum reicht ein einziger Versuch nicht?** Wiederholt man den zweiten Fang an mehreren Tagen, sieht man, wie stark das Ergebnis schwankt. Liegen die Schätzungen bei 190, 210 und 205, darf man ihnen eher trauen als bei 90, 200 und 480. Im zweiten Fall ist vermutlich eine Bedingung verletzt. Eine Zahl ohne Angabe, wie unsicher sie ist, sagt nur die halbe Wahrheit.\n\n**Kann man die Annahmen prüfen?** Teilweise. Ob Marken halten, sieht man, wenn man einigen Tieren zwei Marken gibt: Findet man später viele mit nur noch einer, fallen Marken ab. Ob sich die Tiere gemischt haben, erkennt man, wenn man an mehreren Stellen fängt und den Anteil vergleicht. Ist er am Nordufer doppelt so groß wie am Südufer, war die Wartezeit zu kurz.\n\n**Seit wann macht man das?** Petersen markierte Schollen im Limfjord in Dänemark, um ihre Wanderung zu verfolgen. Dabei fiel ihm auf, dass sich auch die Menge abschätzen ließ. Später nutzte man dieselbe Idee für Enten, Schmetterlinge und sogar für Menschen: Aus zwei unvollständigen Listen kann man abschätzen, wie viele auf keiner von beiden stehen.',
    zh: '**这究竟为什么行得通？** 第二次捕捞是一个**样本**。如果每条鱼进网的机会相同，网里就是池塘的缩影。网里五分之一有红标记，池里大概也是。而池里的五分之一我们知道得很准，因为那 40 条是我们自己标记的。\n\n**稀释体现在哪里？** 想一想把一勺糖浆倒进一壶水。从一杯水的甜度，可以算出壶里有多少水。医生用同样的方法测人的血量：注射已知量的无害染料，过一会儿测它被稀释了多少。\n\n**为什么不会每次正好 10 条？** 因为偶然。200 条鱼、40 个标记，第二网里有时 8 条，有时 13 条，估计值就在约 154 到 250 之间。所以诚实的回答不是“200”，而是“大约 150 到 300”。标记越多、第二次捕得越多，范围就越窄。\n\n**为什么要等？** 刚放回时，带标记的还都在同一岸边，必须给它们时间混合。但等得太久，又会有鱼出生、死亡或游走。一个星期是折中，如果是大象，就要几个月。\n\n**如果有新的鱼加入呢？** 标记的比例就会下降，估计出的是第二次捕捞时的数量。如果有标记和没标记的死得一样多，比例则不变。所以关键在于**谁**加入、谁消失。\n\n**动物的行为可以不一样吗？** 这是最大的问题。有的老鼠因为食物喜欢笼子，有的受了一次惊就躲开。前一种情况找到的标记太多，估计偏小；后一种相反。所以研究者常常连续捕好几次，计算机可以根据每只动物的全部记录把这些差别算进去。\n\n**标记会伤害动物吗？** 不可以。涂得鲜红的甲虫更容易被吃掉，标记就少了，估计偏高，甲虫也倒霉。好的标记小、轻、耐久。更好的是天然标记：老虎的条纹、海豚鳍上的缺口、一根毛发里的遗传物质。\n\n**要这些数字做什么？** 没有它们，谁也不知道一个物种是否受到威胁，保护区有没有用。渔民能捕的也只是能再长出来的量，为此首先要知道有多少。\n\n**不捕两次行吗？** 对不动的东西可以。植物就用随机放置的**样方**来数，例如每个 1 m²，再推算总数。这里最常见的错误，是把样方放在看起来特别漂亮的地方。\n\n**为什么只做一次不够？** 在几天里重复第二次捕捞，就能看出结果波动多大。如果估计是 190、210 和 205，就比 90、200 和 480 更可信。后一种情况，很可能某个条件没有满足。一个数字不说明有多不确定，只讲了一半真相。\n\n**能检验这些假设吗？** 部分可以。想知道标记是否牢固，就给一些动物做两个标记：如果后来许多只剩一个，说明标记会脱落。想知道是否混合，就在几个地方捕，比较比例。如果北岸是南岸的两倍，说明等待时间太短。\n\n**这种方法从什么时候开始用？** 彼得森在丹麦的利姆海峡给鲽鱼做标记，本来是为了追踪它们的迁移。这时他发现，数量也能估计出来。后来人们把同样的想法用在野鸭、蝴蝶身上，甚至用在人身上：从两份不完整的名单，可以估计有多少人两份名单上都没有。',
    en: '**Why does this work at all?** The second catch is a **sample**. If every fish has the same chance of going into the net, the net looks on a small scale like the pond on a large scale. If a fifth in the net is tagged red, so is about a fifth in the pond. And a fifth of the pond we know exactly, for we tagged the 40 ourselves.\n\n**Where is the dilution?** Think of a spoonful of syrup in a jug of water. From the sweetness of a glass you can work out how much water was in the jug. Doctors measure the amount of blood of a person in this way: a known amount of a harmless dye is injected, and after a short time it is measured how strongly it has been diluted.\n\n**Why do you not always hit exactly 10?** Chance. With 200 fish and 40 tags you find sometimes 8, sometimes 13 in the second net. That gives estimates between about 154 and 250. So an honest answer is not “200” but “roughly 150 to 300”. With more tags and a larger second catch the range gets narrower.\n\n**Why do you have to wait?** Right after release the tagged ones are still at the same bank. They must be able to mix. But if you wait too long, fish are born, die or move away. A week is a compromise, with elephants it would be months.\n\n**What if new fish join?** Then the share of tags falls, and you estimate the number at the time of the second catch. If tagged and untagged ones die equally often, however, the share stays the same. So what matters is exactly **who** joins or disappears.\n\n**May animals behave differently?** This is the greatest problem. Some mice love the trap because of the food, others avoid it after the first fright. In the first case you find too many tags and estimate too few. In the second it is the other way round. That is why researchers often catch several times in a row. From the whole history of the single animals a computer can work out such differences.\n\n**Does the tag harm the animal?** It must not. A beetle painted bright red would be eaten more easily. Then tags are missing, the estimate gets too high, and it is no help to the beetle either. Good tags are small, light and durable. Natural ones are even better: the stripes of a tiger, the notches in a dolphin\'s fin, the genetic material from a hair.\n\n**What are the numbers needed for?** Without them nobody knows whether a species is threatened or whether a protected area helps. Fishermen too may only catch as much as grows back. For this one first has to know how much is there.\n\n**Is it possible without catching twice?** Yes, with everything that stands still. Plants are counted in **quadrats** placed at random, for example of 1 m², and scaled up. Here too the most frequent mistake is to put the quadrats where it looks especially nice.\n\n**Why is a single attempt not enough?** If you repeat the second catch on several days, you see how much the result varies. If the estimates are 190, 210 and 205, you may trust them more than with 90, 200 and 480. In the second case a condition is probably violated. A number without saying how uncertain it is tells only half the truth.\n\n**Can the assumptions be tested?** Partly. Whether tags stay on can be seen by giving some animals two tags: if you later find many with only one, tags fall off. Whether the animals have mixed can be seen by catching in several places and comparing the share. If it is twice as large at the north bank as at the south bank, the waiting time was too short.\n\n**Since when has this been done?** Petersen tagged plaice in the Limfjord in Denmark to follow their migration. He noticed that the amount could be estimated too. Later the same idea was used for ducks, butterflies and even for people: from two incomplete lists one can estimate how many are on neither of them.'
  },
  formula: {
    intro: { de: 'Schätzung nach Lincoln und Petersen:', zh: '林肯—彼得森估计：', en: 'Estimate after Lincoln and Petersen:' },
    eq: 'N = M · C : R',
    read: {
      de: 'Markierte mal zweiter Fang, geteilt durch die Wiedergefangenen.',
      zh: '标记数乘以第二次捕获数，除以再次捕到的标记数。',
      en: 'Tagged times second catch, divided by the recaptured ones.'
    },
    symbols: [
      ['N', { de: 'geschätzte Zahl aller Tiere', zh: '估计的总数', en: 'estimated number of all animals' }],
      ['M', { de: 'beim ersten Mal markiert', zh: '第一次标记的', en: 'tagged the first time' }],
      ['C', { de: 'beim zweiten Mal gefangen', zh: '第二次捕到的', en: 'caught the second time' }],
      ['R', { de: 'davon mit Marke', zh: '其中带标记的', en: 'of these with a tag' }]
    ],
    example: { de: '40 · 50 : 10 = 200.', zh: '40 × 50 ÷ 10 = 200。', en: '40 · 50 : 10 = 200.' },
    deeper: {
      de: 'Herleitung: Im Netz ist der Anteil R : C markiert, im Teich M : N. Setzt man beide gleich und löst nach N auf, kommt die Formel heraus. Bei kleinen Zahlen schätzt sie im Mittel etwas zu hoch. Dann nimmt man lieber (M + 1) · (C + 1) : (R + 1) − 1. Hier ergibt das 189. Diese Form versagt auch dann nicht, wenn R null ist.',
      zh: '推导：网里的标记比例是 R ÷ C，池里是 M ÷ N。令两者相等，解出 N，就得到公式。数目小时，它平均会偏高一点，这时最好用 (M + 1) × (C + 1) ÷ (R + 1) − 1，这里得 189。即使 R 为零，这个式子也能用。',
      en: 'Derivation: in the net the share R : C is tagged, in the pond M : N. Setting both equal and solving for N gives the formula. With small numbers it estimates slightly too high on average. Then one prefers (M + 1) · (C + 1) : (R + 1) − 1. Here this gives 189. This form does not fail even if R is zero.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Teich sind 40 + 50 = 90 Fische.“', zh: '“池里有 40 + 50 = 90 条鱼。”', en: '“There are 40 + 50 = 90 fish in the pond.”' },
      fix: {
        de: 'Das zählt nur, was man in der Hand hatte, und zehn davon sogar doppelt.',
        zh: '这只数了拿到手的，其中 10 条还数了两遍。',
        en: 'This only counts what you held in your hand, and ten of them even twice.'
      }
    },
    {
      claim: { de: '„Viele Marken im Netz heißt viele Fische im Teich.“', zh: '“网里标记多，说明池里鱼多。”', en: '“Many tags in the net means many fish in the pond.”' },
      fix: {
        de: 'Umgekehrt: Viele Marken heißt wenig Verdünnung, also wenige Fische.',
        zh: '相反：标记多说明稀释少，也就是鱼少。',
        en: 'The other way round: many tags mean little dilution, so few fish.'
      }
    },
    {
      claim: { de: '„Die Schätzung ist genau, weil es eine Formel gibt.“', zh: '“有公式，所以估计是准确的。”', en: '“The estimate is exact because there is a formula.”' },
      fix: {
        de: 'Die Formel rechnet genau mit Zahlen, in denen Zufall steckt.',
        zh: '公式本身算得准，但代入的数字里带有偶然性。',
        en: 'The formula calculates exactly with numbers that contain chance.'
      }
    }
  ],
  life: {
    de: '**Umfragen:** Auch hier schließt man von 1000 Befragten auf ein ganzes Land. Wer nur in der Fußgängerzone fragt, hat nicht gut gemischt.\n\n**Druckfehler suchen:** Zwei Personen lesen unabhängig. Die erste findet 20, die zweite 15, davon 10 gemeinsame. Dann sind es ungefähr 20 · 15 : 10 = 30.\n\n**Vogelberingung:** Die Ringe verraten auch, wohin Störche ziehen und wie alt sie werden.\n\n**Zum Ausprobieren:** Schätze mit Büroklammern in einer Dose und einem Filzstift. Wiederhole den zweiten Zug fünfmal. Wie stark schwankt das Ergebnis?',
    zh: '**民意调查：** 也是从 1000 个受访者推断整个国家。只在步行街上问，就没有充分混合。\n\n**找错别字：** 两个人各自独立校对。第一个找到 20 处，第二个 15 处，其中 10 处相同。那么大约共有 20 × 15 ÷ 10 = 30 处。\n\n**给鸟戴脚环：** 脚环还能告诉我们鹳飞到哪里、能活多久。\n\n**动手试试：** 用一罐回形针和一支记号笔来估计。第二次抽取重复五遍。结果波动有多大？',
    en: '**Surveys:** here too one concludes from 1000 people asked to a whole country. Whoever only asks in the pedestrian zone has not mixed well.\n\n**Looking for misprints:** two people read independently. The first finds 20, the second 15, 10 of them in common. Then there are roughly 20 · 15 : 10 = 30.\n\n**Bird ringing:** the rings also reveal where storks migrate and how old they get.\n\n**Try it out:** estimate with paper clips in a tin and a felt pen. Repeat the second draw five times. How much does the result vary?'
  },
  quiz: [
    {
      q: {
        de: '60 Frösche markiert, später 45 gefangen, davon 9 markiert. Wie viele etwa?',
        zh: '标记 60 只青蛙，后来捕到 45 只，其中 9 只有标记。大约多少只？',
        en: '60 frogs tagged, later 45 caught, 9 of them tagged. About how many?'
      },
      options: [{ de: '300', zh: '300', en: '300' }, { de: '105', zh: '105', en: '105' }, { de: '96', zh: '96', en: '96' }],
      answer: 0,
      explain: { de: '60 · 45 : 9 = 300.', zh: '60 × 45 ÷ 9 = 300。', en: '60 · 45 : 9 = 300.' }
    },
    {
      q: {
        de: 'Zwischen den beiden Fängen stirbt ein Viertel aller Fische, markierte und unmarkierte gleich häufig. Im Teich waren 200 mit 40 Marken. Welcher Anteil trägt danach eine Marke?',
        zh: '两次捕捞之间，四分之一的鱼死去，有标记和没标记的一样多见。原先 200 条，40 条有标记。之后带标记的比例是多少？',
        en: 'Between the two catches a quarter of all fish die, tagged and untagged ones equally often. There were 200 in the pond with 40 tags. What share carries a tag afterwards?'
      },
      options: [
        { de: 'ein Viertel', zh: '四分之一', en: 'a quarter' },
        { de: 'ein Fünftel, wie vorher', zh: '五分之一，和以前一样', en: 'a fifth, as before' },
        { de: 'ein Zehntel', zh: '十分之一', en: 'a tenth' }
      ],
      answer: 1,
      explain: { de: '30 von 150 sind wieder ein Fünftel.', zh: '150 条中 30 条，仍是五分之一。', en: '30 out of 150 is a fifth again.' }
    },
    {
      q: { de: 'Wie macht man die Schätzung am besten zuverlässiger?', zh: '怎样使估计更可靠？', en: 'What is the best way to make the estimate more reliable?' },
      options: [
        { de: 'nur große Fische markieren', zh: '只标记大鱼', en: 'tag only large fish' },
        { de: 'sofort wieder am selben Ort fangen', zh: '马上在原处再捕', en: 'catch again at once in the same place' },
        { de: 'mehr Tiere markieren und im zweiten Fang mehr fangen', zh: '标记更多，第二次也捕得更多', en: 'tag more animals and catch more in the second catch' }
      ],
      answer: 2,
      explain: { de: 'Dann schwankt die Zahl der Wiedergefangenen weniger stark.', zh: '这样，再次捕到的标记数的相对波动就更小。', en: 'Then the number of recaptured ones varies less strongly.' }
    }
  ],
  ledger: [
    { v: 200, calc: () => 40 * 50 / 10, note: '' },
    { v: 80, calc: () => 40 * 50 / 25, note: '' },
    { v: 100, calc: () => 40 * 50 / 20, note: '' },
    { v: 400, calc: () => 40 * 50 / 5, note: '' },
    { v: 500, calc: () => 40 * 50 / 4, note: '' },
    { v: 154, calc: () => 2000 / 13, note: '' },
    { v: 250, calc: () => 2000 / 8, note: '' },
    { v: 189, calc: () => 41 * 51 / 11 - 1, note: '' },
    { v: 30, calc: () => 20 * 15 / 10, note: '' },
    { v: 300, calc: () => 60 * 45 / 9, note: '' },
    { v: 150, calc: () => 200 * 0.75, note: '' }
  ]
});
