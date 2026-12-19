/* W-C03 · Wissen: Wärmeströmung / 热对流 / Convection */
Lab.deep({
  id: 'W-C03',
  lead: {
    de: 'Bei der [[waermestroemung]] wandert die Wärme nicht von Teilchen zu Teilchen, sondern der erwärmte Stoff **selbst** strömt an eine andere Stelle und nimmt seine Wärme mit. Das gibt es nur in Flüssigkeiten und Gasen. Der Antrieb ist ein Dichteunterschied: Warmes steigt, Kaltes sinkt.',
    zh: '在[[waermestroemung]]中，热量不是从一个粒子传给下一个粒子，而是受热的物质**自己**流到别处，把热量一起带走。这只发生在液体和气体中。推动力是密度差：热的上升，冷的下沉。',
    en: 'In [[waermestroemung]] heat is not handed on from particle to particle: the warmed material **itself** flows to another place and takes its heat along. This happens only in liquids and gases. The drive is a difference in density: warm rises, cold sinks.'
  },
  seen: {
    de: `Im Experiment stand ein geschlossenes, rechteckiges Glasrohr voll Wasser vor dir. Oben links lag ein Körnchen Farbstoff – er macht sichtbar, wohin das Wasser strömt. Rechts unten konnte der Brenner das Rohr erhitzen.

**Brenner unten.** Du hast den Brenner angezündet und mindestens 30 s zugeschaut. Die Anzeige zeigt dabei die Zeit und den Satz „Das Wasser strömt im Kreis.“ Im Bild erscheinen rote Pfeile: **↑** am rechten Rohr, **←** oben, **↓** am linken Rohr, **→** unten. Der Farbstoff wandert also rechts hoch, oben nach links, links hinunter und unten wieder nach rechts. Er umkreist so das ganze Rohr.

**Brenner oben.** Dann hast du den Brenner an die obere rechte Ecke gesetzt und wieder mindestens 30 s beobachtet. Jetzt steht in der Anzeige „Das Wasser bewegt sich kaum.“, es gibt keine Pfeile, und der Farbstoff kommt nur ganz langsam voran.

Das Ergebnis hängt also nicht von der Wärmemenge ab – der Brenner ist beide Male derselbe –, sondern davon, **wo** erwärmt wird.`,
    zh: `实验中，你面前是一根封闭的矩形玻璃管，里面装满了水。左上方放着一小粒染料——它能显示水往哪里流。燃烧器可以加热管子的右下角。

**燃烧器在下面。** 你点燃燃烧器，至少观察了 30 s。显示区里有时间，还有一句“水在管中循环流动。”图上出现红色箭头：右边的管子是 **↑**，上边是 **←**，左边的管子是 **↓**，下边是 **→**。所以染料在右边向上走，在上边向左走，在左边向下走，在下边再向右走。它就这样绕着整根管子转圈。

**燃烧器在上面。** 然后你把燃烧器移到右上角，又观察了至少 30 s。这时显示区里写的是“水几乎不动。”，没有箭头，染料只是非常缓慢地前进。

可见结果和热量多少无关——两次用的是同一个燃烧器——而取决于**在哪里**加热。`,
    en: `In the experiment you had a closed rectangular glass tube full of water in front of you. A grain of dye lay at the top left – it shows where the water goes. At the lower right the burner could heat the tube.

**Burner at the bottom.** You lit the burner and watched for at least 30 s. The display shows the time and the sentence "The water flows round the loop." The picture shows red arrows: **↑** on the right-hand tube, **←** along the top, **↓** on the left-hand tube, **→** along the bottom. So the dye goes up on the right, left along the top, down on the left and right again along the bottom. So it circles the whole tube.

**Burner at the top.** Then you moved the burner to the upper right corner and watched for at least 30 s again. Now the display says "The water hardly moves.", there are no arrows, and the dye makes only very slow progress.

So the result does not depend on the amount of heat – it is the same burner both times – but on **where** the heating happens.`
  },
  why: {
    de: `**Warum steigt das warme Wasser?** Wasser dehnt sich beim Erwärmen aus: Die Teilchen schwingen heftiger und brauchen mehr Platz. Dieselbe Masse füllt dann ein größeres Volumen, die [[dichte]] sinkt. Das gilt für Wasser oberhalb von 4 °C. Nach Tabellenwerten hat es bei 20 °C eine Dichte von etwa 998 kg/m³, bei 80 °C von etwa 972 kg/m³; 1 kg füllt dann etwa 1,002 l bzw. 1,029 l. Das ist wenig, reicht aber aus. Die Simulation zeigt keine Messzahlen.

Im Rohr grenzt das warme, leichtere Wasser an kälteres, dichteres. Eine warme Wasserportion verdrängt kälteres, schwereres Wasser. Weil ihre Dichte kleiner ist als die der Umgebung, ist der [[auftrieb]] größer als ihr Gewicht, und sie steigt – wie ein Korken unter Wasser.

**Warum ein Kreislauf?** Das Wasser kann nicht entweichen. Steigt es rechts auf, muss es oben nach links ausweichen. Dort gibt es Wärme an die Umgebung ab, wird dichter und sinkt links nach unten. Unten strömt es wieder zur Wärmequelle. Solange geheizt wird, dreht sich der Kreis und transportiert Wärme von der Heizstelle weg.

**Warum bleibt es ruhig, wenn man oben heizt?** Dann wird das Wasser genau dort warm, wo es ohnehin schon oben ist. Das leichte Wasser liegt über dem schweren – eine stabile Schichtung. Nichts treibt das Wasser an. Durch [[waermeleitung]] sickert nur wenig Wärme nach unten, denn Wasser leitet schlecht. Der Farbstoff bleibt fast an seinem Platz.

**Was ist der Unterschied zur Wärmeleitung?** Bei der Leitung bleiben die Teilchen an ihrem Platz und geben Schwingungen weiter (Kupferstab). Bei der Strömung wandern die Teilchen samt ihrer Wärme (Wasserkreis). Darum geht Strömung nur in Flüssigkeiten und Gasen, nicht in Festkörpern und nicht im Vakuum.`,
    zh: `**为什么热水会上升？** 水受热会膨胀：粒子振动得更剧烈，需要更多空间。同样质量的水体积变大，[[dichte]]变小。这对高于 4 °C 的水成立。按表中数值，水在 20 °C 时密度约为 998 kg/m³，80 °C 时约为 972 kg/m³；1 kg 水的体积分别约为 1.002 l 和 1.029 l。差别不大，但已经足够。模拟本身不显示测量数字。

在管子里，较热、较轻的水旁边是较冷、较密的水。一团热水排开较冷、较重的水。它的密度比周围小，所以它受到的[[auftrieb]]大于重力，于是上升——就像水下松手的软木塞。

**为什么会形成循环？** 水跑不出去。它在右边上升，就必须在上边向左让开。在那里它把热量传给周围，密度变大，在左边下沉。到了下边，它又流回热源。只要一直加热，循环就转下去，把热量从加热处带走。

**为什么从上面加热就不动了？** 这时水恰好在本来就在上面的地方变热。轻水躺在重水之上——这是稳定的分层。没有东西推动水。通过[[waermeleitung]]只有很少的热量向下渗，因为水的导热很差。染料几乎留在原处。

**和热传导有什么区别？** 热传导时，粒子留在原位，只是把振动传下去（铜棒）。对流时，粒子连同它们的热量一起移动（水的循环）。所以对流只能发生在液体和气体中，固体和真空中不行。`,
    en: `**Why does the warm water rise?** Water expands when heated: the particles vibrate harder and need more room. The same mass then fills a larger volume, so the [[dichte]] falls. This holds for water above 4 °C. According to table values its density is about 998 kg/m³ at 20 °C and about 972 kg/m³ at 80 °C; 1 kg then fills about 1.002 l and 1.029 l. That is little, but enough. The simulation shows no measured numbers.

In the tube the warm, lighter water borders colder, denser water. A warm portion of water displaces colder, heavier water. Because its density is lower than that of its surroundings, the [[auftrieb]] on it is greater than its weight, and it rises – like a cork under water.

**Why a circulation?** The water cannot escape. If it rises on the right it has to make way to the left along the top. There it gives heat to the surroundings, becomes denser and sinks on the left. At the bottom it flows back to the heat source. As long as heating goes on, the loop keeps turning and carries heat away from the heated spot.

**Why does it stay calm when you heat at the top?** Then the water becomes warm exactly where it already is, at the top. Light water lies on heavy water – a stable layering. Nothing drives the water. Only a little heat seeps downward by [[waermeleitung]], because water conducts badly. The dye stays almost where it was.

**What is the difference from conduction?** In conduction the particles stay in place and pass on vibrations (copper rod). In convection the particles travel along with their heat (the water loop). So convection works only in liquids and gases, not in solids and not in a vacuum.`
  },
  mistakes: [
    {
      claim: { de: '„Wärme steigt nach oben.“', zh: '“热量会往上升。”', en: '"Heat rises."' },
      fix: {
        de: 'Nicht die Wärme steigt, sondern der warme **Stoff**: Warmes Wasser oder warme Luft ist leichter als die kalte Umgebung und wird von ihr nach oben gedrückt. Wärme selbst hat keine Richtung „nach oben“. Und sie fließt immer vom Wärmeren zum Kälteren, auch seitwärts oder nach unten.',
        zh: '上升的不是热量，而是热的**物质**：热水或热空气比较冷的周围更轻，被周围的冷物质向上推。热量本身没有“向上”的方向。而且它总是从较热处流向较冷处，侧向或向下也一样。',
        en: 'It is not heat that rises but the warm **material**: warm water or warm air is lighter than its cold surroundings and is pushed up by them. Heat itself has no direction "up". It always flows from the warmer to the colder place, sideways or downward too.'
      }
    },
    {
      claim: { de: '„Wenn man oben heizt, wird das Wasser unten gar nicht warm.“', zh: '“从上面加热，下面的水就完全不会变热。”', en: '"If you heat at the top, the water at the bottom never gets warm."' },
      fix: {
        de: 'Ganz ohne Wärme bleibt es unten nicht: Durch Leitung gelangt Wärme langsam nach unten. Nur die schnelle Strömung bleibt aus, deshalb dauert es sehr lange.',
        zh: '下面也不是完全得不到热量：热量通过热传导慢慢向下传。只是快速的流动没有出现，所以要花很长时间。',
        en: 'It does not stay entirely without heat: conduction slowly carries heat downward. Only the fast flow is missing, so it takes very long.'
      }
    },
    {
      claim: { de: '„Wärmeströmung gibt es auch in einem Eisenstab oder im Vakuum.“', zh: '“铁棒里或真空中也有热对流。”', en: '"Convection also happens in an iron bar or in a vacuum."' },
      fix: {
        de: 'Strömen kann nur, was sich frei verschieben lässt. In einem Festkörper sind die Teilchen an ihre Plätze gebunden, im Vakuum gibt es keine. Im Eisenstab gibt es nur Leitung, im Vakuum nur Strahlung.',
        zh: '只有可以自由移动的东西才能流动。固体里的粒子被固定在各自的位置上，真空里则根本没有粒子。铁棒里只有热传导，真空中只有热辐射。',
        en: 'Only what can shift freely can flow. In a solid the particles are tied to their places, in a vacuum there are none. In an iron bar there is only conduction, in a vacuum only radiation.'
      }
    },
    {
      claim: { de: '„Die Strömung entsteht, weil der Brenner das Wasser anschiebt.“', zh: '“水流动是因为燃烧器把水推动了。”', en: '"The flow starts because the burner pushes the water."' },
      fix: {
        de: 'Der Brenner schiebt nichts, er erwärmt nur. Erst die Dichteunterschiede im Wasser setzen die Strömung in Gang. Das siehst du am Gegenversuch: Heizt du oben, ist derselbe Brenner da – und es strömt kaum.',
        zh: '燃烧器并不推水，它只是加热。是水中的密度差才使水流动起来。对比实验可以证明：在上面加热，燃烧器还是同一个——水却几乎不流动。',
        en: 'The burner does not push anything, it only heats. It is the differences in density within the water that start the flow. The reverse test shows it: heat at the top and the burner is the same – yet hardly anything flows.'
      }
    }
  ],
  life: {
    de: `**Zimmerheizung:** Der Heizkörper erwärmt die Luft an ihm. Sie steigt auf, zieht unter der Decke durch den Raum, kühlt an kalten Wänden und Fenstern ab, sinkt und strömt am Boden zurück. Deshalb steht der Heizkörper möglichst unten, unter dem Fenster.

**Kochtopf:** Die Herdplatte erwärmt den Boden, das Wasser am Boden steigt, kälteres sinkt vom Rand nach. So mischt sich das Wasser von selbst durch.

**Wetter und Flug:** Über sonnenbeheiztem Boden steigt warme Luft auf (Thermik); Segelflieger kreisen in ihr nach oben. Am Meer erwärmt sich tagsüber das Land schneller als das Wasser, die Luft über Land steigt, und vom Meer weht der Seewind nach.

Eine Frage bleibt: Die Sonne ist 150 000 000 km entfernt, dazwischen ist fast leerer Raum – weder Leitung noch Strömung können dort Wärme übertragen. Wie kommt ihre Wärme trotzdem zur Erde? Das klärst du in der nächsten Stunde: [[waermestrahlung]].`,
    zh: `**室内暖气：** 暖气片加热它旁边的空气。空气上升，在天花板下流过房间，在冷的墙壁和窗户边冷却、下沉，再沿地面流回来。所以暖气片尽量装在下面，窗户底下。

**炒锅煮水：** 炉盘加热锅底，底部的水上升，较冷的水从边缘下沉补充。水就这样自己混合起来。

**天气与飞行：** 被太阳晒热的地面上方，热空气上升（热气流）；滑翔机在其中盘旋上升。在海边，白天陆地比海水升温快，陆地上空的空气上升，海风从海上吹来补充。

还剩一个问题：太阳离我们 150 000 000 km，中间几乎是真空——热传导和对流都无法在那里传热。那它的热量怎么还是到了地球？你将在下一课学到：[[waermestrahlung]]。`,
    en: `**Room heating:** The radiator warms the air next to it. It rises, travels along the ceiling through the room, cools at cold walls and windows, sinks and flows back along the floor. The radiator therefore stands as low as possible, under the window.

**Cooking pot:** The hob heats the bottom, the water at the bottom rises, colder water sinks from the edge to replace it. The water mixes by itself.

**Weather and flight:** Over sun-heated ground warm air rises (a thermal); gliders circle upward in it. At the coast by day the land warms faster than the water, the air over land rises and the sea breeze blows in from the sea.

One question remains: the Sun is 150,000,000 km away, and in between is almost empty space – neither conduction nor convection can carry heat there. How does its heat reach the Earth anyway? You will find out in the next lesson: [[waermestrahlung]].`
  },
  quiz: [
    {
      q: {
        de: 'Ein Becherglas mit Wasser steht auf einem Dreibein. Ein Brenner erwärmt das Wasser nur an der Unterseite des Bodens. Wie wird die Wärme im Wasser hauptsächlich nach oben transportiert?',
        zh: '一个装水的烧杯放在三脚架上，燃烧器只加热杯底下方。热量主要是怎样在水中向上传递的？',
        en: 'A beaker of water stands on a tripod. A burner heats it only from under the base. How is heat mainly carried upward in the water?'
      },
      options: [
        { de: 'Durch Wärmeströmung: Das erwärmte Wasser steigt selbst nach oben.', zh: '通过对流：受热的水自己上升。', en: 'By convection: the warmed water itself rises.' },
        { de: 'Durch Wärmeleitung allein, weil Wasser ein guter Wärmeleiter ist.', zh: '只靠热传导，因为水是良导热体。', en: 'By conduction alone, because water is a good conductor of heat.' },
        { de: 'Durch Wärmestrahlung des Brenners durch das Wasser.', zh: '通过燃烧器穿过水的热辐射。', en: 'By thermal radiation from the burner through the water.' }
      ],
      answer: 0,
      explain: { de: 'Das Wasser am Boden wird warm, dehnt sich aus und steigt auf; kälteres sinkt nach. Wasser leitet Wärme schlecht, deshalb spielt die Leitung hier eine kleine Rolle, und der Brenner heizt das Glas, nicht das Wasser durch Strahlung.', zh: '杯底的水变热、膨胀并上升，较冷的水下沉补充。水的导热很差，所以热传导在这里作用很小；燃烧器加热的是杯子，而不是靠辐射穿过水去加热。', en: 'The water at the bottom becomes warm, expands and rises; colder water sinks to replace it. Water conducts heat badly, so conduction plays a small part here, and the burner heats the glass, not the water by radiation.' }
    },
    {
      q: {
        de: 'In einem Zimmer ist die Luft überall gleich warm. Dann wird ein Heizkörper am Boden eingeschaltet. Was geschieht mit der Luft direkt am Heizkörper?',
        zh: '房间里各处空气温度相同。然后打开地面附近的一台暖气片。紧贴暖气片的空气会怎样？',
        en: 'In a room the air is equally warm everywhere. Then a radiator at floor level is switched on. What happens to the air right next to the radiator?'
      },
      options: [
        { de: 'Sie wird wärmer, hat dann eine kleinere Dichte als die Luft ringsum und steigt auf.', zh: '它变热，密度比周围的空气小，于是上升。', en: 'It becomes warmer, then has a lower density than the air around it and rises.' },
        { de: 'Sie wird wärmer, hat dann eine größere Dichte als die Luft ringsum und sinkt ab.', zh: '它变热，密度比周围的空气大，于是下沉。', en: 'It becomes warmer, then has a higher density than the air around it and sinks.' },
        { de: 'Sie bleibt in Ruhe, weil Luft ein Gas ist und nicht strömen kann.', zh: '它保持不动，因为空气是气体，不能流动。', en: 'It stays at rest, because air is a gas and cannot flow.' }
      ],
      answer: 0,
      explain: { de: 'Warme Luft dehnt sich aus, ihre Dichte sinkt unter die der kühleren Umgebung, und sie wird nach oben gedrückt. Gerade Gase können strömen, weil ihre Teilchen frei beweglich sind.', zh: '热空气膨胀，密度降到比较冷的周围空气更小，被向上推。气体恰恰可以流动，因为它们的粒子可以自由移动。', en: 'Warm air expands, its density falls below that of the cooler surroundings, and it is pushed up. Gases can flow precisely because their particles move freely.' }
    },
    {
      q: {
        de: 'Du willst in einem Becken mit Wasser (gleiche Anfangstemperatur überall, Heizer klein) möglichst schnell eine Strömung erzeugen. Wo setzt du den Heizer ein?',
        zh: '一个水槽里各处水的初始温度相同，加热器很小。你想尽快使水流动起来，应把加热器放在哪里？',
        en: 'In a tank of water (the same starting temperature everywhere, a small heater) you want to start a flow as quickly as possible. Where do you put the heater?'
      },
      options: [
        { de: 'Am Boden: Das erwärmte Wasser steigt auf, kälteres strömt nach.', zh: '放在底部：受热的水上升，较冷的水流过来补充。', en: 'At the bottom: the warmed water rises, colder water flows in.' },
        { de: 'An der Wasseroberfläche: Das erwärmte Wasser sinkt dann ab.', zh: '放在水面：受热的水会下沉。', en: 'At the surface: the warmed water then sinks.' },
        { de: 'Es ist egal, die Strömung ist an beiden Stellen gleich stark.', zh: '无所谓，两处的水流一样强。', en: 'It does not matter, the flow is equally strong in both places.' }
      ],
      answer: 0,
      explain: { de: 'Am Boden entsteht leichteres Wasser unter schwererem, das ist instabil und setzt sofort eine Strömung in Gang. Am Oberrand liegt das leichte Wasser schon oben, das Bild ist stabil – wie bei deinem zweiten Versuch mit dem Brenner oben.', zh: '在底部，较轻的水处在较重的水下面，这是不稳定的，马上就会引起流动。在上面，轻水本来就在上边，状态是稳定的——就像你第二次把燃烧器放在上面的实验。', en: 'At the bottom lighter water ends up under heavier water, which is unstable and starts a flow at once. At the top the light water is already on top, a stable arrangement – as in your second test with the burner at the top.' }
    }
  ],
  ledger: [
    { v: 30, calc: () => 30, note: 'watch time in s (lesson goal t >= 30)' },
    { v: 1.002, calc: () => 1 / 0.998, approx: true, note: 'volume of 1 kg water at 20 °C in litres (rho 998 kg/m³)' },
    { v: 1.029, calc: () => 1 / 0.972, approx: true, note: 'volume of 1 kg water at 80 °C in litres (rho 972 kg/m³)' },
    { v: 150000000, calc: () => 150e6, note: 'Sun distance in km' },
    { v: 20, calc: () => 20, note: 'given temperature in °C' },
    { v: 80, calc: () => 80, note: 'given temperature in °C' },
    { v: 998, calc: () => 998, note: 'rho water 20 °C, kg/m3 (given)' },
    { v: 972, calc: () => 972, note: 'rho water 80 °C, kg/m3 (given, rounded)' }
  ]
});
