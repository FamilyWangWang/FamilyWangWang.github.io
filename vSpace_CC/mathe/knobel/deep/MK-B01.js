/* MK-B01 · Wissen: Fächer finden und sauber beweisen */
Lab.deep({
  id: 'MK-B01',
  lead: {
    de: 'Mehr Gegenstände als Fächer: Dann landen zwei im selben Fach. Der Satz klingt banal. Schwer ist nur, in einer Aufgabe die richtigen Fächer zu entdecken.',
    zh: '物品比格子多，就必有两件在同一格。这句话听起来平平无奇，难的只是在题目里发现合适的格子。',
    en: 'More objects than boxes: then two land in the same box. The sentence sounds trivial. The only hard part is discovering the right boxes in a problem.'
  },
  seen: {
    de: '<table><tr><th>Gegenstände</th><th>Fächer</th><th>sicher</th></tr><tr><td>5 Socken</td><td>4 Farben</td><td>zwei gleiche Socken</td></tr><tr><td>13 Bälle</td><td>4 Kästen</td><td>ein Kasten mit mindestens 4</td></tr><tr><td>5 Karten aus 1 bis 8</td><td>4 Paare mit Summe 9</td><td>zwei Karten ergeben 9</td></tr></table>\n\nMit einem Gegenstand weniger klappt es jeweils nicht mehr: 4 Socken können verschieden sein, 12 Bälle passen zu je dreien, und 1, 2, 3, 4 enthält kein Paar mit Summe 9.',
    zh: '<table><tr><th>物品</th><th>格子</th><th>必然结果</th></tr><tr><td>5 只袜子</td><td>4 种颜色</td><td>有两只同色</td></tr><tr><td>13 个球</td><td>4 个盒子</td><td>某个盒子至少有 4 个</td></tr><tr><td>从 1 到 8 中选 5 张卡</td><td>4 个和为 9 的数对</td><td>有两张之和为 9</td></tr></table>\n\n每种情况少一件就不行了：4 只袜子可以各不相同，12 个球可以每盒三个，而 1、2、3、4 中没有和为 9 的数对。',
    en: '<table><tr><th>objects</th><th>boxes</th><th>certain</th></tr><tr><td>5 socks</td><td>4 colours</td><td>two equal socks</td></tr><tr><td>13 balls</td><td>4 boxes</td><td>one box with at least 4</td></tr><tr><td>5 cards from 1 to 8</td><td>4 pairs with sum 9</td><td>two cards make 9</td></tr></table>\n\nWith one object fewer it no longer works in each case: 4 socks can be different, 12 balls fit in threes, and 1, 2, 3, 4 contains no pair with sum 9.'
  },
  why: {
    de: '**Warum stimmt das Prinzip?** Nimm das Gegenteil an: In jedem Fach liegt höchstens ein Gegenstand. Dann gibt es höchstens so viele Gegenstände wie Fächer. Es sind aber mehr. Dieser Widerspruch zeigt, dass die Annahme falsch war.\n\n**Warum gilt es auch mit größeren Zahlen?** Liegen in jedem von 4 Fächern höchstens 3 Bälle, sind es zusammen höchstens 12. Beim 13. Ball muss also ein Fach den vierten bekommen. Man teilt und **rundet auf**: 13 : 4 = 3,25, aufgerundet 4.\n\n**Was sagt das Prinzip nicht?** Es verrät nicht, **welches** Fach doppelt belegt ist. Es sagt auch nicht, dass irgendwo **genau** zwei liegen. Es könnten alle in einem Fach sein. Diese Bescheidenheit ist seine Stärke: Es gilt für jede noch so wilde Verteilung.\n\n**Wie findet man die Fächer?** Frage dich: Was soll bei zwei Gegenständen **zusammenpassen**? Gleiche Farbe, gleicher Monat, gleicher Rest, Summe 9. Genau das wird zum Fach. Zwei Dinge im selben Fach müssen automatisch die gesuchte Eigenschaft haben.\n\n**Ein Beispiel mit Resten.** Unter 4 beliebigen ganzen Zahlen gibt es immer zwei, deren Differenz durch 3 teilbar ist. Die Fächer sind die möglichen Reste beim Teilen durch 3, also 0, 1 und 2. Vier Zahlen, drei Fächer: Zwei haben denselben Rest. Zieht man sie voneinander ab, verschwindet der Rest.\n\n**Ein Beispiel mit Flächen.** Auf ein quadratisches Blatt mit 2 dm Seitenlänge werden 5 Punkte gesetzt. Dann liegen zwei davon höchstens so weit auseinander wie die Diagonale eines Quadrats mit 1 dm Seite, also rund 1,41 dm. Die Fächer sind die vier kleinen Quadrate, in die man das Blatt zerlegt. In einem liegen zwei Punkte, und weiter als seine Diagonale können sie nicht entfernt sein.\n\n**Musterlösung zur Kartenaufgabe.** „Ich bilde die vier Paare (1, 8), (2, 7), (3, 6), (4, 5). Jede Karte gehört zu genau einem Paar. Bei fünf gewählten Karten stammen nach dem Schubfachprinzip zwei aus demselben Paar, sie ergeben zusammen 9. Die Auswahl 1, 2, 3, 4 zeigt, dass vier Karten möglich sind. Also sind höchstens vier Karten möglich.“ Beachte die zwei Teile: eine **obere Grenze** und ein **Beispiel**, das sie erreicht.',
    zh: '**原理为什么成立？** 假设相反的情况：每个格子最多一件物品。那么物品总数不超过格子数。可是物品更多。这个矛盾说明假设错了。\n\n**数目更大时为什么也成立？** 如果 4 个格子里每格最多 3 个球，总共最多 12 个。所以第 13 个球必定使某一格有第四个。做法是相除再**进一**：13 ÷ 4 = 3.25，进一得 4。\n\n**这个原理没有说什么？** 它没说**哪一格**有两件，也没说哪里**恰好**有两件，也可能全在同一格。这种“谦虚”正是它的长处：不管怎么乱放，它都成立。\n\n**怎样找到格子？** 问自己：两件物品**相配**是指什么？颜色相同、月份相同、余数相同、和为 9。这就是格子。同一格里的两件物品，必须自动具有所要的性质。\n\n**用余数的例子。** 任意 4 个整数中，总有两个之差能被 3 整除。格子就是除以 3 的可能余数：0、1、2。四个数、三个格子：必有两个余数相同。两数相减，余数就消失了。\n\n**用面积的例子。** 在边长 2 dm 的正方形纸上点 5 个点。那么必有两点的距离不超过边长 1 dm 的正方形的对角线，约 1.41 dm。格子就是把纸分成的四个小正方形。某个小正方形里有两个点，它们的距离不可能超过对角线。\n\n**卡片题的标准解答。** “我组成四个数对 (1, 8)、(2, 7)、(3, 6)、(4, 5)。每张卡正好属于一对。选五张时，由抽屉原理，必有两张属于同一对，其和为 9。选 1、2、3、4 说明四张是可行的。所以最多能选四张。”注意这里有两部分：一个**上界**，和一个达到上界的**例子**。',
    en: '**Why is the principle true?** Assume the opposite: every box holds at most one object. Then there are at most as many objects as boxes. But there are more. This contradiction shows that the assumption was wrong.\n\n**Why does it hold with larger numbers too?** If each of 4 boxes holds at most 3 balls, there are at most 12 together. So with the 13th ball one box must get its fourth. You divide and **round up**: 13 : 4 = 3.25, rounded up 4.\n\n**What does the principle not say?** It does not reveal **which** box is used twice. Nor does it say that there are **exactly** two anywhere. They could all be in one box. This modesty is its strength: it holds for any distribution, however wild.\n\n**How do you find the boxes?** Ask yourself: what should **match** in two objects? Same colour, same month, same remainder, sum 9. Exactly that becomes the box. Two things in the same box must automatically have the property you are looking for.\n\n**An example with remainders.** Among any 4 whole numbers there are always two whose difference is divisible by 3. The boxes are the possible remainders on division by 3, so 0, 1 and 2. Four numbers, three boxes: two have the same remainder. If you subtract them, the remainder disappears.\n\n**An example with areas.** On a square sheet with sides of 2 dm, 5 points are marked. Then two of them are at most as far apart as the diagonal of a square with sides of 1 dm, about 1.41 dm. The boxes are the four small squares into which you divide the sheet. One of them holds two points, and they cannot be further apart than its diagonal.\n\n**Model solution to the card problem.** “I form the four pairs (1, 8), (2, 7), (3, 6), (4, 5). Every card belongs to exactly one pair. With five chosen cards, by the pigeonhole principle two come from the same pair and make 9 together. The choice 1, 2, 3, 4 shows that four cards are possible. So at most four cards are possible.” Notice the two parts: an **upper limit** and an **example** that reaches it.'
  },
  formula: {
    intro: { de: 'Gegenstände auf Fächer verteilt:', zh: '把物品放进格子：', en: 'Objects shared among boxes:' },
    eq: { de: 'vollstes Fach ≥ n : k, aufgerundet', zh: '最满的格子 ≥ n ÷ k（进一）', en: 'fullest box ≥ n : k, rounded up' },
    read: { de: 'Im vollsten Fach liegt mindestens der aufgerundete Durchschnitt.', zh: '最满的格子里，至少有平均数进一那么多。', en: 'The fullest box holds at least the average, rounded up.' },
    symbols: [['n', { de: 'Anzahl der Gegenstände', zh: '物品数', en: 'number of objects' }], ['k', { de: 'Anzahl der Fächer', zh: '格子数', en: 'number of boxes' }]],
    example: {
      de: '30 Kinder, 7 Wochentage: 30 : 7 ist etwa 4,3, aufgerundet 5. Mindestens fünf sind am selben Wochentag geboren.',
      zh: '30 个孩子，7 个星期几：30 ÷ 7 约为 4.3，进一得 5。至少有五人在同一个星期几出生。',
      en: '30 children, 7 days of the week: 30 : 7 is about 4.3, rounded up 5. At least five were born on the same day of the week.'
    },
    deeper: {
      de: 'Im Deutschen heißt das Prinzip auch nach dem Mathematiker Dirichlet. Es hilft sogar bei unendlich vielen Gegenständen: Verteilt man sie auf endlich viele Fächer, enthält mindestens ein Fach unendlich viele.',
      zh: '这个原理也以数学家狄利克雷命名。物品有无穷多时它也有用：放进有限个格子，至少有一格含有无穷多件。',
      en: 'In German the principle is also named after the mathematician Dirichlet. It even helps with infinitely many objects: if they are shared among finitely many boxes, at least one box contains infinitely many.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Um zwei rote Socken zu bekommen, reichen auch 5.“', zh: '“想要两只红袜子，摸 5 只也够。”', en: '“To get two red socks, 5 are enough as well.”' },
      fix: {
        de: 'Das Prinzip sichert nur irgendeine Farbe. Für Rot müsste man wissen, wie viele andere Socken in der Schublade sind.',
        zh: '原理只保证某一种颜色。要红色，就得知道抽屉里其他颜色有多少只。',
        en: 'The principle only guarantees some colour. For red you would have to know how many other socks are in the drawer.'
      }
    },
    {
      claim: { de: '„Bei 13 Bällen in 4 Fächern hat jedes Fach mindestens 3.“', zh: '“13 个球放 4 格，每格至少 3 个。”', en: '“With 13 balls in 4 boxes every box has at least 3.”' },
      fix: {
        de: 'Ein Fach kann leer bleiben. Sicher ist nur etwas über das vollste Fach.',
        zh: '可能有空格。能肯定的只是最满的那一格。',
        en: 'A box may stay empty. Only something about the fullest box is certain.'
      }
    },
    {
      claim: { de: '„Ein Beispiel mit 5 Karten beweist die Aussage.“', zh: '“举一个 5 张卡的例子就证明了。”', en: '“One example with 5 cards proves the statement.”' },
      fix: {
        de: 'Ein Beispiel zeigt nur, dass etwas möglich ist. „Immer“ braucht eine Begründung für alle Fälle.',
        zh: '例子只能说明某事可能。“总是”需要对所有情况说明理由。',
        en: 'An example only shows that something is possible. “Always” needs a reason for all cases.'
      }
    }
  ],
  life: {
    de: '**Haare zählen:** Menschen haben höchstens einige Hunderttausend Haare auf dem Kopf. In einer Millionenstadt gibt es also zwei mit genau gleich vielen.\n\n**Dateien packen:** Kein Programm kann jede Datei kürzer machen. Es gibt weniger kurze Dateien als lange, also müssten zwei verschiedene dieselbe Kurzform bekommen.\n\n**Zum Ausprobieren:** Lass 6 Personen heimlich je eine Zahl von 1 bis 5 aufschreiben. Wette, dass zwei dieselbe haben. Du kannst nicht verlieren.\n\n**Aufgabe zum Weiterdenken:** In einer Gruppe geben sich manche die Hand. Zeige, dass zwei Personen gleich vielen die Hand gegeben haben. (Tipp: Kann es gleichzeitig jemanden mit 0 und jemanden mit allen Händen geben?)',
    zh: '**数头发：** 人的头发最多几十万根。所以在百万人口的城市里，必有两人的头发根数完全相同。\n\n**压缩文件：** 没有程序能把每个文件都变短。短文件比长文件少，所以必有两个不同的文件得到同样的短形式。\n\n**动手试试：** 让 6 个人各自悄悄写一个 1 到 5 的数。打赌有两人写得一样。你不可能输。\n\n**思考题：** 一群人里有些人互相握手。证明：有两个人握手的次数相同。（提示：能不能同时有人握了 0 次，又有人和所有人都握了？）',
    en: '**Counting hairs:** people have at most a few hundred thousand hairs on their heads. So in a city of millions there are two with exactly the same number.\n\n**Compressing files:** no program can make every file shorter. There are fewer short files than long ones, so two different files would have to get the same short form.\n\n**Try it out:** let 6 people each secretly write down a number from 1 to 5. Bet that two have the same. You cannot lose.\n\n**A problem to think about:** in a group some people shake hands. Show that two people have shaken hands with equally many others. (Hint: can there be somebody with 0 and somebody with all hands at the same time?)'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Personen braucht man mindestens, damit sicher **drei** im selben Monat Geburtstag haben?',
        zh: '至少要多少人，才能保证有**三人**在同一个月过生日？',
        en: 'How many people are needed at least so that **three** certainly have their birthday in the same month?'
      },
      options: [{ de: '36', zh: '36', en: '36' }, { de: '25', zh: '25', en: '25' }, { de: '13', zh: '13', en: '13' }],
      answer: 1,
      explain: { de: 'Bei 24 Personen könnten es je zwei pro Monat sein.', zh: '24 人时，可能每个月正好两人。', en: 'With 24 people there could be two in each month.' }
    },
    {
      q: {
        de: 'Unter 6 beliebigen ganzen Zahlen gibt es immer zwei, deren Differenz teilbar ist durch …',
        zh: '任意 6 个整数中，总有两个之差能被哪个数整除？',
        en: 'Among any 6 whole numbers there are always two whose difference is divisible by …'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }, { de: '7', zh: '7', en: '7' }],
      answer: 0,
      explain: {
        de: 'Beim Teilen durch 5 gibt es nur 5 Reste. Bei 6 reichen 6 Zahlen nicht, zum Beispiel 1 bis 6.',
        zh: '除以 5 只有 5 种余数。对于 6，6 个数不够，例如 1 到 6。',
        en: 'On division by 5 there are only 5 remainders. For 6, 6 numbers are not enough, for example 1 to 6.'
      }
    },
    {
      q: {
        de: 'Was fehlt dieser Lösung? „Ich habe vier Karten ohne 9er-Paar gefunden, also ist die Antwort vier.“',
        zh: '这个解答缺了什么？“我找到了四张没有和为 9 的卡，所以答案是四。”',
        en: 'What is missing in this solution? “I have found four cards without a pair making 9, so the answer is four.”'
      },
      options: [
        { de: 'ein zweites Beispiel', zh: '第二个例子', en: 'a second example' },
        { de: 'nichts', zh: '什么都不缺', en: 'nothing' },
        { de: 'der Grund, warum fünf nicht gehen', zh: '为什么五张不行的理由', en: 'the reason why five do not work' }
      ],
      answer: 2,
      explain: {
        de: 'Das Beispiel zeigt „mindestens vier“, nicht „höchstens vier“.',
        zh: '例子说明“至少能四张”，没有说明“最多四张”。',
        en: 'The example shows “at least four”, not “at most four”.'
      }
    }
  ],
  ledger: [
    { v: 3.25, calc: () => 13 / 4, note: '' },
    { v: 12, calc: () => 4 * 3, note: '' },
    { v: 1.41, calc: () => Math.SQRT2, note: '' },
    { v: 4.3, calc: () => 30 / 7, note: '' },
    { v: 24, calc: () => 12 * 2, note: '' }
  ]
});
