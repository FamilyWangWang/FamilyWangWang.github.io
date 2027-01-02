/* MK-B21 · Wissen: Sechs auf einer Party: Ordnung lässt sich nicht vermeiden */
Lab.deep({
  id: 'MK-B21',
  lead: {
    de: 'Fünf Leute können einem einfarbigen Dreieck noch ausweichen, sechs nicht mehr. Der Beweis braucht nur eine Person, fünf Linien und drei kurze Sätze.',
    zh: '五个人还能避开同色三角形，六个人就避不开了。证明只需要一个人、五条线和三句短话。',
    en: 'Five people can still avoid a triangle of one colour, six no longer can. The proof needs only one person, five lines and three short sentences.'
  },
  seen: {
    de: '<table><tr><th>Personen</th><th>Linien</th><th>mögliche Dreiecke</th><th>kleinste Zahl einfarbiger Dreiecke</th></tr><tr><td>3</td><td>3</td><td>1</td><td>0</td></tr><tr><td>4</td><td>6</td><td>4</td><td>0</td></tr><tr><td>5</td><td>10</td><td>10</td><td>0</td></tr><tr><td>6</td><td>15</td><td>20</td><td>2</td></tr></table>',
    zh: '<table><tr><th>人数</th><th>线</th><th>可能的三角形</th><th>同色三角形的最少个数</th></tr><tr><td>3</td><td>3</td><td>1</td><td>0</td></tr><tr><td>4</td><td>6</td><td>4</td><td>0</td></tr><tr><td>5</td><td>10</td><td>10</td><td>0</td></tr><tr><td>6</td><td>15</td><td>20</td><td>2</td></tr></table>',
    en: '<table><tr><th>people</th><th>lines</th><th>possible triangles</th><th>smallest number of one-coloured triangles</th></tr><tr><td>3</td><td>3</td><td>1</td><td>0</td></tr><tr><td>4</td><td>6</td><td>4</td><td>0</td></tr><tr><td>5</td><td>10</td><td>10</td><td>0</td></tr><tr><td>6</td><td>15</td><td>20</td><td>2</td></tr></table>'
  },
  why: {
    de: '**Warum darf man Menschen durch Punkte ersetzen?** Wichtig ist nur, wer wen kennt. Namen, Alter und Sitzplatz spielen keine Rolle. Ein Punkt für jede Person und eine farbige Linie für jedes Paar enthalten alles, was die Aufgabe braucht. Dabei gilt „kennen“ immer gegenseitig.\n\n**Warum genügt der Blick auf eine einzige Person?** Von A gehen fünf Linien aus, und es gibt nur zwei Farben. Wären von jeder Farbe höchstens zwei da, kämen nur vier Linien zusammen. Also haben mindestens **drei** dieselbe Farbe. Nennen wir diese Farbe Orange und die drei Leute B, C und D.\n\n**Warum sind wir dann schon fast fertig?** Unter B, C und D gibt es drei weitere Linien. Entweder ist eine davon orange. Dann bilden ihre beiden Enden zusammen mit A ein oranges Dreieck. Oder keine ist orange. Dann sind alle drei blau, und B, C, D bilden selbst ein blaues Dreieck. Mehr Fälle gibt es nicht.\n\n**Warum darf man einfach „Orange“ sagen?** Der Beweis benutzt nirgends, was die Farben bedeuten. Hat A stattdessen drei blaue Linien, tauscht man im ganzen Text die beiden Farben. Man sagt dafür: *ohne Beschränkung der Allgemeinheit*.\n\n**Warum klappt es bei fünf Leuten nicht?** A hat dort nur vier Linien, und zwei orange plus zwei blaue sind möglich. Der Ring aus fünf Leuten, in dem jeder seine beiden Nachbarn kennt, ist ein Gegenbeispiel. Sechs ist also genau die Grenze.\n\n**Musterlösung: mindestens zwei Dreiecke.** „Zeige, dass es bei sechs Leuten sogar mindestens **zwei** einfarbige Dreiecke gibt. Wir zählen *gemischte Ecken*: Bei einer Person treffen sich eine orange und eine blaue Linie. Hat sie r orange und 5 − r blaue Linien, sind das r · (5 − r) gemischte Ecken, also höchstens 2 · 3 = 6. Bei sechs Personen gibt es höchstens 36. Jedes Dreieck, das **nicht** einfarbig ist, hat genau zwei gemischte Ecken. Davon gibt es also höchstens 36 : 2 = 18. Insgesamt sind 20 Dreiecke möglich. Mindestens 20 − 18 = 2 sind einfarbig.“\n\nDieser Beweis benutzt doppeltes Zählen: dieselben Ecken, einmal nach Personen und einmal nach Dreiecken sortiert.',
    zh: '**为什么可以把人换成点？** 重要的只是谁认识谁。名字、年龄、座位都无关。每人一个点，每对人一条有颜色的线，就包含了题目需要的一切。这里的“认识”总是相互的。\n\n**为什么只看一个人就够了？** 从 A 出发有五条线，而颜色只有两种。如果每种颜色最多两条，总共只有四条。所以至少有**三条**同色。设这种颜色是橙色，那三个人是 B、C、D。\n\n**为什么这时几乎已经完成了？** B、C、D 之间还有三条线。要么其中有一条是橙色，那么它的两端和 A 组成橙色三角形；要么一条橙色也没有，那么三条都是蓝色，B、C、D 自己就组成蓝色三角形。没有别的情形了。\n\n**为什么可以直接说“橙色”？** 证明里没有用到颜色的含义。如果 A 有的是三条蓝线，只要把整段文字里的两种颜色对调。这叫做*不失一般性*。\n\n**为什么五个人不行？** 那时 A 只有四条线，可能是两橙两蓝。五人连成环、每人只认识左右两个邻居，就是反例。所以六正好是分界。\n\n**标准解答：至少两个三角形。** “证明六个人时其实至少有**两个**同色三角形。我们数*混色角*：在某个人那里，一条橙线与一条蓝线相遇。如果此人有 r 条橙线、5 − r 条蓝线，就有 r × (5 − r) 个混色角，最多 2 × 3 = 6 个。六个人最多 36 个。每个**不**同色的三角形恰好有两个混色角，所以这样的三角形最多 36 ÷ 2 = 18 个。三角形一共有 20 个，所以至少有 20 − 18 = 2 个同色。”\n\n这个证明用了算两次：同样的角，一次按人数，一次按三角形数。',
    en: '**Why may people be replaced by points?** The only thing that matters is who knows whom. Names, age and seat play no role. A point for every person and a coloured line for every pair contain everything the problem needs. Here “knowing” is always mutual.\n\n**Why is it enough to look at a single person?** Five lines start at A, and there are only two colours. If there were at most two of each colour, only four lines would come together. So at least **three** have the same colour. Let us call this colour orange and the three people B, C and D.\n\n**Why are we almost done then?** Among B, C and D there are three more lines. Either one of them is orange. Then its two ends together with A form an orange triangle. Or none is orange. Then all three are blue, and B, C, D form a blue triangle themselves. There are no more cases.\n\n**Why may we simply say “orange”?** The proof nowhere uses what the colours mean. If A has three blue lines instead, you swap the two colours in the whole text. This is expressed by *without loss of generality*.\n\n**Why does it not work with five people?** There A has only four lines, and two orange plus two blue ones are possible. The ring of five people in which everybody knows their two neighbours is a counterexample. So six is exactly the limit.\n\n**Model solution: at least two triangles.** “Show that with six people there are even at least **two** triangles of one colour. We count *mixed corners*: at one person an orange and a blue line meet. If this person has r orange and 5 − r blue lines, these are r · (5 − r) mixed corners, so at most 2 · 3 = 6. With six people there are at most 36. Every triangle that is **not** of one colour has exactly two mixed corners. So there are at most 36 : 2 = 18 of these. Altogether 20 triangles are possible. At least 20 − 18 = 2 are of one colour.”\n\nThis proof uses double counting: the same corners, sorted once by people and once by triangles.'
  },
  formula: {
    intro: { de: 'Die Zahl der Linien zwischen n Personen:', zh: 'n 个人之间的线数：', en: 'The number of lines between n people:' },
    eq: { de: 'L = n · (n − 1) : 2', zh: 'L = n × (n − 1) ÷ 2', en: 'L = n · (n − 1) : 2' },
    read: {
      de: 'Jede der n Personen hat n − 1 Linien, und jede Linie wird dabei zweimal gezählt.',
      zh: 'n 个人每人有 n − 1 条线，每条线这样数了两次。',
      en: 'Each of the n people has n − 1 lines, and every line is counted twice in this way.'
    },
    symbols: [['L', { de: 'Zahl der Linien', zh: '线的条数', en: 'number of lines' }], ['n', { de: 'Zahl der Personen', zh: '人数', en: 'number of people' }]],
    example: { de: '6 Personen: 6 · 5 : 2 = 15 Linien.', zh: '6 个人：6 × 5 ÷ 2 = 15 条线。', en: '6 people: 6 · 5 : 2 = 15 lines.' },
    deeper: {
      de: 'Der englische Mathematiker Frank Ramsey bewies 1930 einen viel allgemeineren Satz: In jeder **genügend großen** Menge findet man eine beliebig große geordnete Teilgruppe. Wie groß „genügend“ ist, weiß man oft nicht. Für vier Leute, die sich alle kennen oder alle nicht kennen, braucht man 18 Personen. Für fünf kennt man nur Grenzen: Die Zahl liegt zwischen 43 und 46.',
      zh: '英国数学家弗兰克·拉姆齐在 1930 年证明了一个一般得多的定理：在任何**足够大**的集合里，都能找到任意大的有序的一群。“足够大”是多大，往往不知道。要有四个人两两认识或两两不认识，需要 18 个人。换成五个人，人们只知道范围：这个数在 43 到 46 之间。',
      en: 'The English mathematician Frank Ramsey proved a much more general theorem in 1930: in every **sufficiently large** set you find an ordered subgroup as large as you like. How large “sufficiently” is, is often unknown. For four people who all know each other or all do not, 18 people are needed. For five only limits are known: the number lies between 43 and 46.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ich habe 50 Färbungen probiert, also stimmt es.“', zh: '“我试了 50 种涂法，所以成立。”', en: '“I have tried 50 colourings, so it is true.”' },
      fix: {
        de: 'Es gibt 32 768 Färbungen. Erst das Argument mit A erfasst alle.',
        zh: '涂法有 32 768 种。只有关于 A 的论证才涵盖全部。',
        en: 'There are 32,768 colourings. Only the argument with A covers all of them.'
      }
    },
    {
      claim: {
        de: '„A hat drei orange Linien, also gibt es ein oranges Dreieck.“',
        zh: '“A 有三条橙线，所以有橙色三角形。”',
        en: '“A has three orange lines, so there is an orange triangle.”'
      },
      fix: {
        de: 'Nicht unbedingt. Es kann auch ein blaues unter den drei anderen sein.',
        zh: '不一定。也可能是另外三人组成的蓝色三角形。',
        en: 'Not necessarily. It can also be a blue one among the three others.'
      }
    },
    {
      claim: { de: '„Es müssen sich immer drei Leute kennen.“', zh: '“总会有三个人互相认识。”', en: '“There are always three people who know each other.”' },
      fix: {
        de: 'Nein. Vielleicht kennt niemand jemanden. Sicher ist nur: drei kennen sich **oder** drei kennen sich nicht.',
        zh: '不。也许谁也不认识谁。能肯定的只是：三人互相认识**或者**三人互不认识。',
        en: 'No. Perhaps nobody knows anybody. The only certain thing is: three know each other **or** three do not.'
      }
    }
  ],
  life: {
    de: '**Soziale Netze:** Programme suchen in Freundschaftsnetzen nach Gruppen, in denen jeder jeden kennt. In großen Netzen gibt es sie zwangsläufig. Nicht jede solche Gruppe hat also eine Bedeutung.\n\n**Sternbilder:** Unter sehr vielen Sternen findet man immer Dreiecke, Reihen und Vierecke. Manche Ordnung entsteht schon durch die bloße Menge.\n\n**Zum Ausprobieren:** Zeichne sechs Punkte. Zwei Spieler ziehen abwechselnd Linien, jeder in seiner Farbe. Wer zuerst ein Dreieck in der eigenen Farbe vollendet, verliert. Dieses Spiel kann nie unentschieden enden.\n\n**Aufgabe zum Weiterdenken:** Je zwei von 17 Leuten schreiben sich auf genau **eine** von drei Arten: Brief, Mail oder Kurznachricht. Zeige, dass es drei Leute gibt, die sich alle auf dieselbe Art schreiben. Tipp: Beginne wieder mit einer Person, und benutze danach den Satz über sechs Leute.',
    zh: '**社交网络：** 程序会在好友网络里寻找人人互相认识的小群体。网络足够大时，这样的群体必然存在，所以并不是每个小群体都有特别的含义。\n\n**星座：** 在很多很多星星中，总能找到三角形、直线和四边形。有些秩序仅仅因为数量多就会出现。\n\n**动手试试：** 画六个点。两个人轮流连线，各用一种颜色。谁先连成自己颜色的三角形，谁就输。这个游戏不可能平局。\n\n**思考题：** 17 个人中每两人只用三种方式中的**一种**通信：信件、邮件或短信。证明有三个人两两之间用同一种方式。提示：还是从一个人开始，然后用六个人的结论。',
    en: '**Social networks:** programs search friendship networks for groups in which everybody knows everybody. In large networks they exist necessarily. So not every such group has a meaning.\n\n**Constellations:** among very many stars you always find triangles, rows and quadrilaterals. Some order arises simply from the large number.\n\n**Try it out:** draw six points. Two players take turns drawing lines, each in their own colour. Whoever first completes a triangle in their own colour loses. This game can never end in a draw.\n\n**A problem to think about:** every two of 17 people write to each other in exactly **one** of three ways: letter, mail or text message. Show that there are three people who all write to each other in the same way. Hint: begin with one person again and then use the theorem about six people.'
  },
  quiz: [
    {
      q: {
        de: 'Warum haben von fünf Linien in zwei Farben mindestens drei dieselbe Farbe?',
        zh: '五条线涂两种颜色，为什么至少三条同色？',
        en: 'Why do at least three of five lines in two colours have the same colour?'
      },
      options: [
        { de: 'weil sonst höchstens 2 + 2 = 4 Linien da wären', zh: '因为否则最多只有 2 + 2 = 4 条线', en: 'because otherwise there would be at most 2 + 2 = 4 lines' },
        { de: 'weil fünf eine ungerade Zahl ist', zh: '因为五是奇数', en: 'because five is an odd number' },
        { de: 'weil A drei Leute kennt', zh: '因为 A 认识三个人', en: 'because A knows three people' }
      ],
      answer: 0,
      explain: { de: 'Das ist das Schubfachprinzip mit zwei Fächern.', zh: '这是有两个抽屉的抽屉原理。', en: 'This is the pigeonhole principle with two holes.' }
    },
    {
      q: {
        de: 'Eine Person kennt von den fünf anderen genau **eine**. Wie viele gemischte Ecken hat sie?',
        zh: '某人在另外五人中恰好认识**一个**。此人有几个混色角？',
        en: 'A person knows exactly **one** of the five others. How many mixed corners does this person have?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }],
      answer: 1,
      explain: { de: 'r · (5 − r) = 1 · 4 = 4.', zh: 'r × (5 − r) = 1 × 4 = 4。', en: 'r · (5 − r) = 1 · 4 = 4.' }
    },
    {
      q: {
        de: 'Was müsste man tun, um zu zeigen, dass **fünf** Leute nicht genügen?',
        zh: '要说明**五个人**不够，应当怎么做？',
        en: 'What would you have to do to show that **five** people are not enough?'
      },
      options: [
        { de: 'alle 1024 Färbungen prüfen', zh: '检查全部 1024 种涂法', en: 'check all 1024 colourings' },
        { de: 'den Beweis mit A wiederholen', zh: '重复关于 A 的证明', en: 'repeat the proof with A' },
        { de: 'eine einzige Färbung ohne einfarbiges Dreieck angeben', zh: '给出一种没有同色三角形的涂法', en: 'give a single colouring without a triangle of one colour' }
      ],
      answer: 2,
      explain: { de: 'Gegen eine Behauptung mit „immer“ reicht ein Gegenbeispiel.', zh: '要反驳“总是”，一个反例就够。', en: 'Against a claim with “always” one counterexample is enough.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 6 * 5 / 2, note: '' },
    { v: 20, calc: () => 6 * 5 * 4 / 6, note: '' },
    { v: 32768, calc: () => 2 ** 15, note: '' },
    { v: 36, calc: () => 6 * 6, note: '' },
    { v: 18, calc: () => 36 / 2, note: '' },
    { v: 2, calc: () => 20 - 18, note: '' },
    { v: 10, calc: () => 5 * 4 / 2, note: '' },
    { v: 1024, calc: () => 2 ** 10, note: '' },
    { v: 6, calc: () => 4 * 3 / 2, note: '' }
  ]
});
