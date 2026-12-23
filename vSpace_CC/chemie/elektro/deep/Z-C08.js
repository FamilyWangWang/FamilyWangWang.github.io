/* Z-C08 · Wissen: Die Zitronenbatterie / 柠檬电池 / The lemon battery */
Lab.deep({
  id: 'Z-C08',
  lead: {
    de: 'Zwei **verschiedene** Metalle in einer Zitrone liefern eine elektrische [[spannung]]. Das [[unedel|unedlere]] Metall gibt [[elektron_chem|Elektronen]] ab, sie wandern durch den Draht zum anderen Metall. Die Energie stammt nicht aus der Frucht, sondern aus der Reaktion des Metalls mit dem sauren Saft. Im Saft tragen [[ion|Ionen]] den Strom.',
    zh: '把两种**不同的**金属插进柠檬，就能得到[[spannung]]。较[[unedel|活泼]]的金属失去[[elektron_chem]]，电子经导线流向另一种金属。能量并不是来自水果本身，而是来自金属与酸性果汁的反应。在果汁里，由[[ion]]搬运电荷。',
    en: 'Two **different** metals in a lemon supply a [[spannung]]. The [[unedel|less noble]] metal gives off [[elektron_chem|electrons]], which travel through the wire to the other metal. The energy does not come from the fruit but from the reaction of the metal with the acidic juice. In the juice, [[ion|ions]] carry the current.'
  },
  seen: {
    de: `Am Anfang steckten ein Zinkstreifen und ein Kupferstreifen in **einer** Zitrone (Zn | Cu). Das Labor zeigt dafür **0,9 V**. Darunter steht: „zu wenig für die LED (2 V)“. Die rote Leuchtdiode bleibt also dunkel.

Dann kamen zwei Kupferstreifen in die Zitrone (Cu | Cu). Obwohl Saft und Metall vorhanden sind, misst man **keine** Spannung: Das Labor zeigt 0,0 V.

Als Nächstes hast du mit dem Regler „Zitronen in Reihe“ mehrere Zitronen mit Zink und Kupfer [[reihe|in Reihe]] geschaltet. Zwei Zitronen ergeben 1,8 V, das reicht noch nicht. Drei Zitronen ergeben 2,7 V, und die LED leuchtet schwach.

Danach gab es nur zwei Zitronen, aber du durftest das Elektrodenpaar wählen:

<table><tr><th>Paar</th><th>1 Zitrone</th><th>2 Zitronen</th><th>LED bei 2 Zitronen</th></tr><tr><td>Mg | Cu</td><td>1,6 V</td><td>3,2 V</td><td>leuchtet schwach</td></tr><tr><td>Zn | Cu</td><td>0,9 V</td><td>1,8 V</td><td>dunkel</td></tr><tr><td>Fe | Cu</td><td>0,6 V</td><td>1,2 V</td><td>dunkel</td></tr><tr><td>Cu | Cu</td><td>0 V</td><td>0 V</td><td>dunkel</td></tr></table>

Nur Magnesium und Kupfer schaffen es. Im Diagramm liegt für jedes Paar eine gerade Linie vom Nullpunkt aus: Je mehr Zitronen, desto höher die Spannung. Die gestrichelte Linie markiert die 2 V, die die LED braucht. Alle Werte sind gerundete Messwerte.`,
    zh: `一开始，一片锌片和一片铜片插在**一个**柠檬里（Zn | Cu）。实验室显示 **0.9 V**，下面写着“不足以点亮 LED（2 V）”，所以红色发光二极管不亮。

接着，柠檬里换成了两片铜片（Cu | Cu）。虽然果汁和金属都有，却测**不到**电压，实验室显示 0.0 V。

然后你用“串联的柠檬数”滑块，把几个插着锌和铜的柠檬[[reihe]]起来。两个柠檬是 1.8 V，还不够；三个柠檬是 2.7 V，LED 微微发光。

之后只有两个柠檬，但可以挑选电极组合：

<table><tr><th>组合</th><th>1 个柠檬</th><th>2 个柠檬</th><th>2 个柠檬时的 LED</th></tr><tr><td>Mg | Cu</td><td>1.6 V</td><td>3.2 V</td><td>微微发光</td></tr><tr><td>Zn | Cu</td><td>0.9 V</td><td>1.8 V</td><td>不亮</td></tr><tr><td>Fe | Cu</td><td>0.6 V</td><td>1.2 V</td><td>不亮</td></tr><tr><td>Cu | Cu</td><td>0 V</td><td>0 V</td><td>不亮</td></tr></table>

只有镁和铜能做到。在图表里，每种组合都是一条从原点出发的直线：柠檬越多，电压越高。虚线标出了 LED 需要的 2 V。所有数值都是四舍五入的测量值。`,
    en: `At the start, a zinc strip and a copper strip were stuck into **one** lemon (Zn | Cu). The lab shows **0.9 V**, with the note "not enough for the LED (2 V)". So the red light-emitting diode stays dark.

Then two copper strips went into the lemon (Cu | Cu). Although juice and metal are there, you measure **no** voltage: the lab shows 0.0 V.

Next, with the slider "Lemons in series", you connected several lemons with zinc and copper in a [[reihe]]. Two lemons give 1.8 V, which is still not enough. Three lemons give 2.7 V, and the LED glows faintly.

After that there were only two lemons, but you could choose the pair of electrodes:

<table><tr><th>pair</th><th>1 lemon</th><th>2 lemons</th><th>LED with 2 lemons</th></tr><tr><td>Mg | Cu</td><td>1.6 V</td><td>3.2 V</td><td>glows faintly</td></tr><tr><td>Zn | Cu</td><td>0.9 V</td><td>1.8 V</td><td>dark</td></tr><tr><td>Fe | Cu</td><td>0.6 V</td><td>1.2 V</td><td>dark</td></tr><tr><td>Cu | Cu</td><td>0 V</td><td>0 V</td><td>dark</td></tr></table>

Only magnesium and copper manage it. In the diagram each pair gives a straight line starting at zero: the more lemons, the higher the voltage. The dashed line marks the 2 V that the LED needs. All values are rounded measured values.`
  },
  why: {
    de: `Metalle geben ihre Elektronen unterschiedlich leicht ab. Ein **unedles** Metall wie Magnesium oder Zink gibt sie bereitwillig her, ein **edles** wie Kupfer hält sie fest. Die Reihenfolge danach heißt [[redoxreihe]].

Stecken Zink und Kupfer im Saft und sind außen durch einen Draht verbunden, passiert Folgendes:

<ul><li>**Am Zink:** Zinkatome geben je zwei Elektronen ab und gehen als Zink-Ionen in den Saft: Zn → Zn²⁺ + 2 e⁻. Das ist eine [[oxidation]]. Das Zink ist der Minuspol und wird langsam verbraucht.</li><li>**Im Draht:** Die Elektronen fließen vom Zink zum Kupfer. Dieser Strom kann eine LED betreiben.</li><li>**Am Kupfer:** Säure-Teilchen des Saftes (H⁺-Ionen) nehmen die Elektronen auf, und es entsteht Wasserstoff: 2 H⁺ + 2 e⁻ → H₂. Das ist eine [[reduktion]]. Das Kupfer selbst wird dabei nicht verbraucht. Es ist der Pluspol.</li><li>**Im Saft:** Hier wandern keine freien Elektronen, sondern Ionen. So ist der Stromkreis geschlossen.</li></ul>

Eine solche Anordnung aus zwei Metallen und einer ionenleitenden Flüssigkeit, dem Elektrolyten, heißt [[galvanische_zelle]].

Ein Vergleich: Die Spannung ist wie der **Höhenunterschied** zwischen zwei Seen. Wasser fließt nur, wenn ein See höher liegt als der andere. Bei Zink und Kupfer gibt es einen Unterschied, bei Kupfer und Kupfer nicht: Beide Streifen „wollen“ ihre Elektronen gleich stark behalten. Deshalb 0 V.

Magnesium ist noch unedler als Zink, der Unterschied zu Kupfer ist also größer: 1,6 V statt 0,9 V. Eisen ist weniger unedel als Zink, deshalb nur 0,6 V.

Und woher kommt die Energie? Aus der Reaktion: Das Metall wird zu Ionen, und dabei wird chemische Energie in elektrische Energie umgewandelt. Ist das Zink aufgebraucht oder der Saft erschöpft, ist auch die Batterie am Ende.`,
    zh: `不同金属失去电子的难易程度不同。像镁、锌这样**活泼的**金属很容易交出电子；像铜这样**不活泼的**金属则牢牢抓住电子。按这个难易程度排出的顺序，叫作[[redoxreihe|金属活动性顺序]]。

当锌和铜插在果汁里、外面用导线连起来时，会发生下面这些事：

<ul><li>**在锌片上：**每个锌原子失去两个电子，以锌离子的形式进入果汁：Zn → Zn²⁺ + 2 e⁻。这是[[oxidation]]。锌是负极，会被慢慢消耗。</li><li>**在导线里：**电子从锌流向铜。这股电流可以让 LED 工作。</li><li>**在铜片上：**果汁里的酸性粒子（H⁺ 离子）接收电子，生成氢气：2 H⁺ + 2 e⁻ → H₂。这是[[reduktion]]。铜本身并不消耗，它是正极。</li><li>**在果汁里：**移动的不是自由电子，而是离子。这样电路就闭合了。</li></ul>

像这样由两种金属和一种能传导离子的液体（电解质）组成的装置，叫作[[galvanische_zelle]]。

打个比方：电压就像两个湖之间的**高度差**。只有一个湖比另一个高，水才会流动。锌和铜之间有差别，铜和铜之间没有：两片铜“抓住”电子的本领一样强，所以是 0 V。

镁比锌更活泼，和铜的差别更大：是 1.6 V，而不是 0.9 V。铁不如锌活泼，所以只有 0.6 V。

能量从哪里来？来自反应：金属变成离子，化学能在这个过程中转化为电能。锌用完了，或者果汁的能力耗尽了，电池也就没电了。`,
    en: `Metals give up their electrons more or less easily. A **base** metal such as magnesium or zinc hands them over readily, a **noble** one such as copper holds on to them. The order according to this is called the [[redoxreihe|reactivity series]].

When zinc and copper sit in the juice and are joined outside by a wire, this happens:

<ul><li>**At the zinc:** each zinc atom gives off two electrons and goes into the juice as a zinc ion: Zn → Zn²⁺ + 2 e⁻. This is an [[oxidation]]. The zinc is the negative pole and is slowly used up.</li><li>**In the wire:** the electrons flow from zinc to copper. This current can run an LED.</li><li>**At the copper:** acid particles of the juice (H⁺ ions) take up the electrons, and hydrogen forms: 2 H⁺ + 2 e⁻ → H₂. This is a [[reduktion]]. The copper itself is not used up. It is the positive pole.</li><li>**In the juice:** no free electrons travel here, but ions do. That closes the circuit.</li></ul>

Such an arrangement of two metals and a liquid that conducts ions, the electrolyte, is called a [[galvanische_zelle]].

A comparison: voltage is like the **difference in height** between two lakes. Water only flows if one lake is higher than the other. Between zinc and copper there is a difference, between copper and copper there is none: both strips "want" to keep their electrons equally strongly. Hence 0 V.

Magnesium is even less noble than zinc, so the difference from copper is bigger: 1.6 V instead of 0.9 V. Iron is less base than zinc, hence only 0.6 V.

And where does the energy come from? From the reaction: the metal turns into ions, and in doing so chemical energy is converted into electrical energy. Once the zinc is used up or the juice is exhausted, the battery is finished.`
  },
  formula: {
    intro: {
      de: 'Schaltet man gleiche Zellen [[reihe|in Reihe]], verbindet man immer den Pluspol der einen mit dem Minuspol der nächsten. Dann addieren sich die Spannungen. Bei lauter gleichen Zitronen wird aus der Summe eine Multiplikation.',
      zh: '把相同的电池[[reihe]]时，总是把一个电池的正极接到下一个的负极。这样电压就会相加。如果每个柠檬都一样，加法就可以写成乘法。',
      en: 'When identical cells are connected in [[reihe|series]], the positive pole of one is always joined to the negative pole of the next. Then the voltages add up. With identical lemons the sum becomes a multiplication.'
    },
    eq: { de: 'U_ges = n · U_Zelle', zh: 'U_总 = n · U_单个', en: 'U_total = n · U_cell' },
    read: {
      de: 'Gesamtspannung gleich Anzahl der Zellen mal Spannung einer Zelle.',
      zh: '总电压等于电池个数乘以单个电池的电压。',
      en: 'total voltage equals the number of cells times the voltage of one cell.'
    },
    symbols: [
      ['U_ges', { de: 'gesamte Spannung in Volt (V)', zh: '总电压，单位伏特（V）', en: 'total voltage in volts (V)' }],
      ['n', { de: 'Anzahl der Zellen (Zitronen) in Reihe, ohne Einheit', zh: '串联的电池（柠檬）个数，没有单位', en: 'number of cells (lemons) in series, no unit' }],
      ['U_Zelle', { de: 'Spannung einer Zelle in Volt (V)', zh: '单个电池的电压，单位伏特（V）', en: 'voltage of one cell in volts (V)' }]
    ],
    example: {
      de: `Zink und Kupfer, drei Zitronen: U_ges = 3 · 0,9 V = **2,7 V**. Das sind mehr als 2 V, die LED leuchtet.

Wie viele Zitronen braucht man mindestens? 2 V : 0,9 V ≈ 2,2. Halbe Zitronen gibt es nicht, also muss man **aufrunden**: 3 Zitronen.

Mit Eisen und Kupfer: 2 V : 0,6 V ≈ 3,3, also 4 Zitronen. Denn 4 · 0,6 V = 2,4 V.`,
      zh: `锌和铜，三个柠檬：U_总 = 3 · 0.9 V = **2.7 V**。超过了 2 V，所以 LED 发光。

至少需要几个柠檬？2 V : 0.9 V ≈ 2.2。柠檬不能只用零点几个，所以要**向上取整**：3 个柠檬。

用铁和铜：2 V : 0.6 V ≈ 3.3，所以要 4 个柠檬，因为 4 · 0.6 V = 2.4 V。`,
      en: `Zinc and copper, three lemons: U_total = 3 · 0.9 V = **2.7 V**. That is more than 2 V, so the LED glows.

How many lemons do you need at least? 2 V ÷ 0.9 V ≈ 2.2. There are no fractions of a lemon, so you must **round up**: 3 lemons.

With iron and copper: 2 V ÷ 0.6 V ≈ 3.3, so 4 lemons, because 4 · 0.6 V = 2.4 V.`
    },
    deeper: {
      de: 'Spannungen verhalten sich wie Höhenunterschiede: Man kann sie voneinander abziehen. Magnesium liegt 1,6 V „über“ Kupfer, Zink 0,9 V. Zwischen Magnesium und Zink erwartet man deshalb etwa 1,6 V − 0,9 V = 0,7 V, mit Magnesium als Minuspol. Dieses Paar kommt im Labor nicht vor, und ein echter Messwert kann davon abweichen.',
      zh: '电压就像高度差，可以相减。镁比铜“高”1.6 V，锌比铜高 0.9 V。因此镁和锌之间预计约为 1.6 V − 0.9 V = 0.7 V，镁是负极。实验室里没有这一组合，实际测量值也可能有偏差。',
      en: 'Voltages behave like differences in height: you can subtract them. Magnesium sits 1.6 V "above" copper, zinc 0.9 V. So between magnesium and zinc you expect about 1.6 V − 0.9 V = 0.7 V, with magnesium as the negative pole. The lab does not offer this pair, and a real measurement may differ.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Strom steckt in der Zitrone.“', zh: '“电是藏在柠檬里的。”', en: '"The electricity is stored in the lemon."' },
      fix: {
        de: 'Die Energie stammt aus der Reaktion des unedleren Metalls. Der saure Saft ist der Elektrolyt und liefert die H⁺-Ionen. Auch Salzwasser oder eine Kartoffel funktionieren, denn sie leiten ebenfalls Ionen.',
        zh: '能量来自较活泼金属发生的反应，酸性果汁是电解质，并提供 H⁺ 离子。用盐水或土豆也行，因为它们同样能传导离子。',
        en: 'The energy comes from the reaction of the less noble metal. The acidic juice is the electrolyte and supplies the H⁺ ions. Salt water or a potato work too, because they also conduct ions.'
      }
    },
    {
      claim: { de: '„Die Elektronen fließen durch den Saft von einem Metall zum anderen.“', zh: '“电子穿过果汁，从一种金属流到另一种金属。”', en: '"The electrons flow through the juice from one metal to the other."' },
      fix: {
        de: 'Elektronen fließen durch den **Draht**. Im Saft tragen Ionen die Ladung.',
        zh: '电子是经**导线**流动的。在果汁里，搬运电荷的是离子。',
        en: 'Electrons flow through the **wire**. In the juice, ions carry the charge.'
      }
    },
    {
      claim: { de: '„Zwei Metallstreifen und eine Zitrone ergeben immer Spannung.“', zh: '“只要两片金属加一个柠檬，就一定有电压。”', en: '"Two metal strips and a lemon always give a voltage."' },
      fix: {
        de: 'Die Metalle müssen **verschieden** sein. Zwei Kupferstreifen im selben Saft ergeben 0 V, weil keiner seine Elektronen leichter abgibt als der andere.',
        zh: '两种金属必须**不同**。同一种果汁里插两片铜，电压是 0 V，因为谁也不比谁更容易失去电子。',
        en: 'The metals must be **different**. Two copper strips in the same juice give 0 V, because neither gives up its electrons more easily than the other.'
      }
    },
    {
      claim: { de: '„Eine größere Zitrone liefert eine viel höhere Spannung.“', zh: '“柠檬越大，电压就高很多。”', en: '"A bigger lemon gives a much higher voltage."' },
      fix: {
        de: 'Die Spannung bestimmt vor allem das Metallpaar. Größe und Eintauchtiefe der Streifen wirken sich darauf aus, wie viel Strom fließen kann. Mehr Spannung bekommt man durch Zellen in Reihe oder ein anderes Metallpaar.',
        zh: '电压主要由金属组合决定。金属片的大小和插入深度影响的是能通过多大的电流。要提高电压，可以串联电池，或换一对金属。',
        en: 'The voltage is set mainly by the pair of metals. The size and depth of the strips affect how much current can flow. You get more voltage with cells in series or a different pair of metals.'
      }
    }
  ],
  life: {
    de: `**Batterien:** In einer Alkaline-Batterie ist Zink das Metall am Minuspol, genau wie in deiner Zitrone. Als Partner dient dort Braunstein (Mangandioxid), und eine Zelle liefert etwa 1,5 V. In einem 9-V-Block stecken sechs solcher Zellen in Reihe.

**Auto:** Die Starterbatterie besteht aus sechs Zellen mit je etwa 2 V, zusammen rund 12 V. Sie verwendet Blei statt Zink und lässt sich wieder aufladen.

**Korrosionsschutz:** An Schiffsrümpfen aus Stahl befestigt man Klötze aus Zink. Das unedlere Zink gibt bevorzugt Elektronen ab und „opfert“ sich, sodass der Stahl geschont wird.

Welches Metall sich opfern kann, verrät die Reihenfolge der Metalle. Darum geht es in der nächsten Lektion: „Die Redoxreihe der Metalle“.`,
    zh: `**电池：**碱性电池的负极金属是锌，和你的柠檬电池一样。它的搭档是二氧化锰，一节电池约 1.5 V。9 V 方形电池里串联着六节这样的小电池。

**汽车：**启动用的蓄电池由六个单格组成，每格约 2 V，合起来大约 12 V。它用的是铅而不是锌，而且可以反复充电。

**防腐蚀：**人们在钢制船体上装锌块。更活泼的锌优先失去电子，“牺牲”自己，从而保护钢铁。

哪种金属可以作出牺牲，要看金属的排列顺序。这正是下一课的内容：“金属的氧化还原顺序”。`,
    en: `**Batteries:** in an alkaline battery zinc is the metal at the negative pole, just as in your lemon. Its partner there is manganese dioxide, and one cell gives about 1.5 V. A 9 V block holds six such cells in series.

**Cars:** the starter battery consists of six cells of about 2 V each, roughly 12 V together. It uses lead instead of zinc and can be recharged.

**Corrosion protection:** blocks of zinc are fixed to steel ship hulls. The less noble zinc gives off electrons first and "sacrifices" itself, so the steel is spared.

Which metal can make this sacrifice is shown by the order of the metals. That is the topic of the next lesson: "The redox series of metals".`
  },
  quiz: [
    {
      q: { de: 'Eine Zelle mit Eisen und Kupfer liefert im Labor 0,6 V. Wie viele gleiche Zitronen muss man mindestens in Reihe schalten, um 2 V zu erreichen?', zh: '实验室里，一个铁铜柠檬电池的电压是 0.6 V。要达到 2 V，至少要串联多少个相同的柠檬？', en: 'In the lab one iron–copper cell gives 0.6 V. How many identical lemons must at least be connected in series to reach 2 V?' },
      options: [
        { de: '4', zh: '4 个', en: '4' },
        { de: '3', zh: '3 个', en: '3' },
        { de: '2', zh: '2 个', en: '2' },
        { de: '6', zh: '6 个', en: '6' }
      ],
      answer: 0,
      explain: { de: '3 · 0,6 V = 1,8 V reicht nicht. 4 · 0,6 V = 2,4 V reicht. Mehr als 4 sind nicht nötig.', zh: '3 · 0.6 V = 1.8 V，不够。4 · 0.6 V = 2.4 V，够了。不需要超过 4 个。', en: '3 · 0.6 V = 1.8 V is not enough. 4 · 0.6 V = 2.4 V is. More than 4 are not needed.' }
    },
    {
      q: { de: 'In einer Zitrone stecken Magnesium und Kupfer, außen sind sie durch einen Draht mit einem Verbraucher verbunden. Wie bewegen sich die Elektronen?', zh: '柠檬里插着镁和铜，外面用导线接着一个用电器。电子怎样移动？', en: 'A lemon holds magnesium and copper, joined outside by a wire through a device. How do the electrons move?' },
      options: [
        { de: 'vom Magnesium durch den Draht zum Kupfer', zh: '从镁经导线到铜', en: 'from magnesium through the wire to copper' },
        { de: 'vom Kupfer durch den Draht zum Magnesium', zh: '从铜经导线到镁', en: 'from copper through the wire to magnesium' },
        { de: 'vom Magnesium durch den Saft zum Kupfer', zh: '从镁穿过果汁到铜', en: 'from magnesium through the juice to copper' },
        { de: 'von beiden Metallen gleichzeitig in den Saft', zh: '从两种金属同时进入果汁', en: 'from both metals into the juice at once' }
      ],
      answer: 0,
      explain: { de: 'Magnesium ist unedler, gibt also die Elektronen ab. Sie fließen durch den Draht zum Kupfer; durch den Saft wandern nur Ionen.', zh: '镁更活泼，所以由它失去电子。电子经导线流向铜；果汁里移动的只有离子。', en: 'Magnesium is less noble, so it gives off the electrons. They flow through the wire to the copper; only ions move through the juice.' }
    },
    {
      q: { de: 'Zwei gleiche Zinkstreifen stecken in derselben Zitrone. Was zeigt das Voltmeter (im Modell)?', zh: '同一个柠檬里插着两片相同的锌片。（按模型）电压表显示多少？', en: 'Two identical zinc strips are stuck into the same lemon. What does the voltmeter show (in the model)?' },
      options: [
        { de: '0 V', zh: '0 V', en: '0 V' },
        { de: '0,9 V', zh: '0.9 V', en: '0.9 V' },
        { de: '1,8 V', zh: '1.8 V', en: '1.8 V' }
      ],
      answer: 0,
      explain: { de: 'Beide Streifen geben ihre Elektronen gleich leicht ab. Ohne Unterschied gibt es keine Spannung, genau wie bei Cu | Cu.', zh: '两片锌失去电子的难易程度相同。没有差别就没有电压，和 Cu | Cu 一样。', en: 'Both strips give up their electrons equally easily. Without a difference there is no voltage, just as with Cu | Cu.' }
    }
  ],
  ledger: [
    { v: 0.9, calc: () => 0.9, note: 'PAAR.zncu' },
    { v: 1.6, calc: () => 1.6, note: 'PAAR.mgcu' },
    { v: 0.6, calc: () => 0.6, note: 'PAAR.fecu' },
    { v: 0, calc: () => 0, note: 'PAAR.cucu' },
    { v: 1.8, calc: () => 2 * 0.9, note: '2 lemons Zn|Cu (also 3 Fe|Cu)' },
    { v: 2.7, calc: () => 3 * 0.9, note: '3 lemons Zn|Cu' },
    { v: 3.2, calc: () => 2 * 1.6, note: '2 lemons Mg|Cu' },
    { v: 1.2, calc: () => 2 * 0.6, note: '2 lemons Fe|Cu' },
    { v: 2.4, calc: () => 4 * 0.6, note: '4 lemons Fe|Cu' },
    { v: 2.2, calc: () => 2 / 0.9, approx: true, note: '2 V / 0.9 V' },
    { v: 3.3, calc: () => 2 / 0.6, approx: true, note: '2 V / 0.6 V' },
    { v: 0.7, calc: () => 1.6 - 0.9, note: 'Mg|Zn predicted from differences' },
    { v: 1.5, calc: () => 1.5, note: 'alkaline cell nominal voltage' },
    { v: 9, calc: () => 6 * 1.5, note: '9 V block' },
    { v: 12, calc: () => 6 * 2, note: 'car battery' }
  ]
});
