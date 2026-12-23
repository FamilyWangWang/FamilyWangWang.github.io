/* T-B05 · Wissen: Die Kläranlage / 污水处理厂 / The sewage treatment plant */
Lab.deep({
  id: 'T-B05',
  lead: {
    de: 'Abwasser ist ein [[stoffgemisch|Stoffgemisch]]. Eine [[klaeranlage]] reinigt es Schritt für Schritt: erst **mechanisch**, dann **biologisch** mit Bakterien und dann **chemisch**. Jede Stufe entfernt etwas anderes.',
    zh: '污水是一种[[stoffgemisch]]。[[klaeranlage]]一步一步地净化它：先用**机械**方法，再用细菌做**生物**处理，最后做**化学**处理。每一级去掉的东西不一样。',
    en: 'Sewage is a [[stoffgemisch|mixture]]. A [[klaeranlage]] cleans it step by step: first **mechanically**, then **biologically** with bacteria, and then **chemically**. Each stage removes something different.'
  },
  seen: {
    de: `Im Labor steht eine Modell-Kläranlage mit vier Stufen. Du kannst jede Stufe ein- und ausschalten. Der Zulauf hat 100 % Verschmutzung. Die Anzeige sagt, wie viel davon am Ablauf noch übrig ist.

Zuerst hast du nur **Rechen** und **Vorklärbecken** eingeschaltet. Es blieben 63 %. Die mechanischen Stufen allein reichen also nicht.

Dann hast du überlegt, was das **Belebungsbecken** bewirkt. Am Ende hast du alle Stufen eingeschaltet. Schaltet man sie der Reihe nach ein, zeigt die Anzeige:

<table><tr><th>eingeschaltete Stufen</th><th>übrig am Ablauf</th></tr><tr><td>keine</td><td>100 %</td></tr><tr><td>Rechen</td><td>90 %</td></tr><tr><td>+ Vorklärbecken</td><td>63 %</td></tr><tr><td>+ Belebungsbecken</td><td>9,5 %</td></tr><tr><td>+ Fällung (Phosphat)</td><td>4,7 %</td></tr></table>

Das Diagramm rundet auf ganze Prozent. Darum steht dort 9 % und 5 %.

Den größten Sprung macht das Belebungsbecken: von 63 % auf 9,5 %.`,
    zh: `实验室里有一个污水处理厂模型，分四级。每一级都可以打开或关闭。进水的污染是 100 %。读数告诉你，出水里还剩多少。

你先只打开了**格栅**和**初沉池**。结果还剩 63 %。可见只靠机械处理是不够的。

接着你猜了**曝气池**有什么作用。最后你打开了所有处理级。如果按顺序一级一级打开，读数是：

<table><tr><th>打开的处理级</th><th>出水中剩下</th></tr><tr><td>无</td><td>100 %</td></tr><tr><td>格栅</td><td>90 %</td></tr><tr><td>+ 初沉池</td><td>63 %</td></tr><tr><td>+ 曝气池</td><td>9.5 %</td></tr><tr><td>+ 沉淀（磷酸盐）</td><td>4.7 %</td></tr></table>

图表里的数取整为整数百分比，所以那里显示 9 % 和 5 %。

下降最多的一步是曝气池：从 63 % 降到 9.5 %。`,
    en: `The lab has a model sewage plant with four stages. You can switch each stage on and off. The inflow has 100 % pollution. The readout tells you how much of it is left at the outlet.

First you switched on only the **screen** and the **primary settling tank**. 63 % remained. So the mechanical stages alone are not enough.

Then you thought about what the **aeration tank** does. In the end you switched on all stages. If they are switched on one after another, the readout shows:

<table><tr><th>stages switched on</th><th>left at the outlet</th></tr><tr><td>none</td><td>100 %</td></tr><tr><td>screen</td><td>90 %</td></tr><tr><td>+ primary settling tank</td><td>63 %</td></tr><tr><td>+ aeration tank</td><td>9.5 %</td></tr><tr><td>+ precipitation (phosphate)</td><td>4.7 %</td></tr></table>

The diagram rounds to whole percent. That is why it shows 9 % and 5 %.

The aeration tank makes the biggest step: from 63 % to 9.5 %.`
  },
  why: {
    de: `Im Abwasser sind ganz verschiedene Dinge. Darum braucht man verschiedene Methoden.

**Rechen:** Er ist wie ein grobes Sieb. Große Teile wie Lappen oder Holz bleiben hängen. Das Wasser fließt durch die Lücken.

**Vorklärbecken:** Hier fließt das Wasser sehr langsam. Teilchen mit größerer Dichte als Wasser, zum Beispiel Sand, sinken zu Boden. Das heißt [[sedimentieren|Sedimentieren]]. Unten sammelt sich Schlamm. Du kennst das: In einem Glas mit trübem Flusswasser setzt sich nach einer Weile Sand ab.

**Belebungsbecken:** Viele Schmutzstoffe sind im Wasser [[loesung|gelöst]], zum Beispiel Stoffe aus Urin oder Zucker aus Essensresten. Sie gehen durch jedes Sieb und sinken nicht ab. Hier helfen Bakterien. Man bläst Luft in das Becken, damit sie Sauerstoff haben. Die Bakterien nehmen gelöste Stoffe als Nahrung auf. Daraus entstehen vor allem Kohlenstoffdioxid, Wasser und neue Bakterien.

**Fällung:** Phosphat ist auch gelöst. Man gibt Eisen- oder Aluminiumsalze zu. Sie bilden mit Phosphat einen Stoff, der sich nicht in Wasser löst. Diesen festen Stoff kann man als Schlamm abtrennen.

Das Modell ist stark vereinfacht. Jede Stufe nimmt einen festen Anteil von dem weg, was noch da ist: 10 %, 30 %, 85 % und 50 %. In einer echten Anlage schwanken die Werte. Dort gibt es auch weitere Becken, zum Beispiel einen Sandfang und ein Nachklärbecken, in dem sich die Bakterien wieder absetzen.`,
    zh: `污水里的东西各种各样，所以需要不同的方法。

**格栅：** 它像一个很粗的筛子。抹布、木块这类大东西被挡住，水从缝隙里流过去。

**初沉池：** 水在这里流得很慢。密度比水大的颗粒（例如沙子）沉到底部，这叫[[sedimentieren]]。池底积起污泥。你见过类似的现象：一杯浑浊的河水放一会儿，沙子会沉到杯底。

**曝气池：** 很多污染物是[[loesung|溶解]]在水里的，例如尿液里的物质，或食物残渣里的糖。它们能穿过任何筛子，也不会沉下去。这时要靠细菌帮忙。人们向池里鼓入空气，让细菌得到氧气。细菌把溶解的物质当作食物，主要变成二氧化碳、水和新的细菌。

**沉淀：** 磷酸盐也是溶解着的。人们加入铁盐或铝盐，它们和磷酸盐生成一种不溶于水的物质。这种固体可以作为污泥分离出去。

这个模型是大大简化了的。每一级都从还剩下的污染里去掉固定的比例：10 %、30 %、85 % 和 50 %。真实的处理厂里数值会变化。那里还有别的池子，例如沉砂池和让细菌重新沉下来的二沉池。`,
    en: `Sewage contains very different things. That is why different methods are needed.

**Screen:** it is like a coarse sieve. Large items such as rags or wood get caught. The water flows through the gaps.

**Primary settling tank:** here the water flows very slowly. Particles with a higher density than water, for example sand, sink to the bottom. This is called [[sedimentieren|sedimentation]]. Sludge collects at the bottom. You know this: in a glass of muddy river water, sand settles after a while.

**Aeration tank:** many pollutants are [[loesung|dissolved]] in the water, for example substances from urine or sugar from food scraps. They pass through every sieve and do not sink. Here bacteria help. Air is blown into the tank so that they have oxygen. The bacteria take in dissolved substances as food. This mainly produces carbon dioxide, water and new bacteria.

**Precipitation:** phosphate is dissolved too. Iron or aluminium salts are added. With phosphate they form a substance that does not dissolve in water. This solid can be separated as sludge.

The model is strongly simplified. Each stage removes a fixed share of what is still there: 10 %, 30 %, 85 % and 50 %. In a real plant the values vary. There are also further tanks there, for example a grit chamber and a secondary settling tank where the bacteria settle again.`
  },
  mistakes: [
    {
      claim: { de: '„Am Ablauf der Kläranlage kommt Trinkwasser heraus.“', zh: '“污水处理厂流出来的是饮用水。”', en: '"Drinking water comes out of the sewage plant."' },
      fix: {
        de: 'Nein. Das gereinigte Wasser ist viel sauberer und kommt in einen Fluss. Es kann aber noch Krankheitserreger und Reste gelöster Stoffe enthalten. Im Modell bleiben 4,7 % übrig.',
        zh: '不是。净化后的水干净多了，会排进河里。但里面仍可能有病原体和残留的溶解物质。模型里还剩 4.7 %。',
        en: 'No. The treated water is much cleaner and goes into a river. But it can still contain germs and remains of dissolved substances. In the model 4.7 % is left.'
      }
    },
    {
      claim: { de: '„Mit einem sehr feinen Sieb bekommt man alles aus dem Wasser.“', zh: '“用很细的筛子就能把水里的东西全滤掉。”', en: '"A very fine sieve gets everything out of the water."' },
      fix: {
        de: 'Ein Sieb hält nur feste Teile zurück, die größer als seine Löcher sind. Gelöste Stoffe wie Zucker oder Salz gehen mit dem Wasser durch.',
        zh: '筛子只能挡住比筛孔大的固体颗粒。糖、盐这样溶解的物质会跟着水一起通过。',
        en: 'A sieve only holds back solid pieces that are larger than its holes. Dissolved substances such as sugar or salt pass through with the water.'
      }
    },
    {
      claim: { de: '„Bakterien sind immer schädlich. In einer Kläranlage will man sie nicht.“', zh: '“细菌总是有害的，污水处理厂里不需要它们。”', en: '"Bacteria are always harmful. A sewage plant does not want them."' },
      fix: {
        de: 'Im Belebungsbecken sind Bakterien die wichtigsten Helfer. Im Modell sinkt die Verschmutzung durch sie von 63 % auf 9,5 %.',
        zh: '在曝气池里，细菌是最重要的帮手。模型里靠它们，污染从 63 % 降到 9.5 %。',
        en: 'In the aeration tank, bacteria are the most important helpers. In the model they bring the pollution down from 63 % to 9.5 %.'
      }
    }
  ],
  life: {
    de: `**Zu Hause:** Alles, was du in den Abfluss schüttest, muss die Kläranlage wieder herausholen. Feuchttücher gehören nicht in die Toilette, sie können Pumpen verstopfen. Speisefett und alte Medikamente gehören auch nicht in den Abfluss. Manche Wirkstoffe schafft eine normale Kläranlage nicht.

**In Seen und Flüssen:** Phosphat ist Dünger. Mit zu viel davon wachsen die Algen stark. Wenn sie absterben, bauen Bakterien sie ab und verbrauchen dabei Sauerstoff. Dann können Fische ersticken.

**Wie geht es weiter?** Ob etwas sinkt oder schwimmt, hilft auch beim Recycling: „Kunststoffe trennen: Schwimmen oder Sinken“.`,
    zh: `**在家里：** 你倒进下水道的东西，污水处理厂都得再取出来。湿巾不能扔进马桶，它会堵塞水泵。食用油脂和过期药品也不能倒进下水道。有些药物成分，普通的污水处理厂去不掉。

**在湖泊和河流里：** 磷酸盐是肥料。太多了，藻类就疯长。藻类死后被细菌分解，这个过程消耗氧气，鱼可能因此缺氧而死。

**接下来：** 下沉还是漂浮，对回收利用也有帮助：“分离塑料：漂浮还是下沉”。`,
    en: `**At home:** everything you pour down the drain has to be taken out again by the sewage plant. Wet wipes do not belong in the toilet, they can block pumps. Cooking fat and old medicines do not belong in the drain either. A normal sewage plant cannot remove some drug substances.

**In lakes and rivers:** phosphate is a fertiliser. With too much of it, algae grow strongly. When they die, bacteria break them down and use up oxygen. Then fish can suffocate.

**What next?** Whether something sinks or floats also helps with recycling: "Separating plastics: float or sink".`
  },
  quiz: [
    {
      q: { de: 'In einem Glas Wasser ist Zucker vollständig gelöst. Du gießt es durch ein feines Küchensieb. Was passiert?', zh: '一杯水里的糖已经完全溶解。你把它倒过一个细的厨房筛子。会怎样？', en: 'Sugar is completely dissolved in a glass of water. You pour it through a fine kitchen sieve. What happens?' },
      options: [
        { de: 'Der Zucker läuft mit dem Wasser durch das Sieb.', zh: '糖随水一起流过筛子。', en: 'The sugar runs through the sieve with the water.' },
        { de: 'Der Zucker bleibt im Sieb liegen.', zh: '糖留在筛子上。', en: 'The sugar stays in the sieve.' },
        { de: 'Nur das Wasser läuft durch, der Zucker bleibt im Glas.', zh: '只有水流过去，糖留在杯子里。', en: 'Only the water runs through, the sugar stays in the glass.' }
      ],
      answer: 0,
      explain: { de: 'Gelöste Teilchen sind viel kleiner als die Löcher. Darum braucht eine Kläranlage mehr als den Rechen.', zh: '溶解的粒子比筛孔小得多。所以污水处理厂不能只靠格栅。', en: 'Dissolved particles are far smaller than the holes. That is why a sewage plant needs more than the screen.' }
    },
    {
      q: { de: 'Warum bläst man Luft in das Belebungsbecken?', zh: '为什么要向曝气池里鼓入空气？', en: 'Why is air blown into the aeration tank?' },
      options: [
        { de: 'Die Bakterien brauchen Sauerstoff.', zh: '细菌需要氧气。', en: 'The bacteria need oxygen.' },
        { de: 'Die Luft soll große Teile zurückhalten.', zh: '空气用来挡住大块杂物。', en: 'The air is meant to hold back large items.' },
        { de: 'Damit sich alle Teilchen ruhig am Boden absetzen.', zh: '为了让所有颗粒平静地沉到池底。', en: 'So that all particles settle calmly on the bottom.' }
      ],
      answer: 0,
      explain: { de: 'Mit Sauerstoff bauen die Bakterien gelöste Schmutzstoffe ab. Die Luftblasen wirbeln das Wasser sogar auf.', zh: '细菌借助氧气分解溶解的污染物。气泡反而会把水搅动起来。', en: 'With oxygen the bacteria break down dissolved pollutants. The air bubbles even stir up the water.' }
    },
    {
      q: { de: 'Im Modell sind nur Rechen und Vorklärbecken eingeschaltet. Wie viel Verschmutzung bleibt am Ablauf?', zh: '模型中只打开格栅和初沉池。出水中还剩多少污染？', en: 'In the model only the screen and the primary settling tank are on. How much pollution is left at the outlet?' },
      options: [
        { de: '63 %', zh: '63 %', en: '63 %' },
        { de: '60 %', zh: '60 %', en: '60 %' },
        { de: '4,7 %', zh: '4.7 %', en: '4.7 %' }
      ],
      answer: 0,
      explain: { de: 'Der Rechen lässt 90 % übrig. Das Vorklärbecken nimmt 30 % von diesem Rest weg, also 27 Prozentpunkte: 90 − 27 = 63.', zh: '格栅之后剩 90 %。初沉池去掉这剩余部分的 30 %，也就是 27 个百分点：90 − 27 = 63。', en: 'The screen leaves 90 %. The primary settling tank removes 30 % of this rest, which is 27 percentage points: 90 − 27 = 63.' }
    }
  ],
  ledger: [
    { v: 90, calc: () => 100 * 0.9, note: '% left after screen' },
    { v: 63, calc: () => 100 * 0.9 * 0.7, note: '% left after primary settling' },
    { v: 9.5, calc: () => 100 * 0.9 * 0.7 * 0.15, note: '% left after aeration tank' },
    { v: 4.7, calc: () => 100 * 0.9 * 0.7 * 0.15 * 0.5, note: '% left after precipitation' },
    { v: 9, calc: () => Math.round(100 * 0.9 * 0.7 * 0.15), note: 'diagram, rounded' },
    { v: 5, calc: () => Math.round(100 * 0.9 * 0.7 * 0.15 * 0.5), note: 'diagram, rounded' },
    { v: 27, calc: () => 90 * 0.3, note: 'percentage points removed by settling' }
  ]
});
