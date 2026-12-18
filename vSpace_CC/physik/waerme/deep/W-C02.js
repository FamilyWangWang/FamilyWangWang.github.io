/* W-C02 · Wissen: Wärmeleitung / 热传导 / Conduction */
(function () {
  // model of the lab (sims/transfer.js): T(x,t) = 20 + 330 · erfc(x / (2 √(α t))) · e^(−x/λ), x in cm, t in s
  function erfc(x) { const t = 1 / (1 + 0.5 * Math.abs(x)); const y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? y : 2 - y; }
  const R = { cu: [1.1e-4, 0.20], al: [9.7e-5, 0.15], fe: [2.3e-5, 0.07], glass: [3.4e-7, 0.01] };
  const rodT = (k, xcm, t) => 20 + 330 * erfc((xcm / 100) / (2 * Math.sqrt(R[k][0] * t))) * Math.exp(-(xcm / 100) / R[k][1]);
  const BEADS = [2, 4, 6, 8, 10, 12, 14, 16, 18];
  const fallen = (k, t) => BEADS.filter(x => rodT(k, x, t) >= 55).length;

  Lab.deep({
    id: 'W-C02',
    lead: {
      de: 'Bei der [[waermeleitung]] wandert Wärme durch einen Stoff, ohne dass der Stoff selbst wandert: Die heißen, schnell schwingenden Teilchen stoßen ihre Nachbarn an und geben Energie weiter. Wie gut das klappt, hängt vom Stoff ab – Kupfer ist ein sehr guter, Glas ein sehr schlechter Wärmeleiter.',
      zh: '在[[waermeleitung]]中，热量穿过物体向前传递，而物体本身并不移动：热的、振动剧烈的粒子撞击相邻的粒子，把能量传下去。传得好不好取决于物质——铜是很好的热导体，玻璃则很差。',
      en: 'In [[waermeleitung|conduction]] heat travels through a material without the material itself moving: the hot, strongly vibrating particles bump into their neighbours and pass energy on. How well this works depends on the material – copper is a very good conductor of heat, glass a very poor one.'
    },
    seen: {
      de: `Im Versuch lagen vier gleich lange Stäbe (je 20 cm) aus Kupfer, Aluminium, Eisen und Glas in der Mitte zusammen. Dort heizte der Brenner mit 350 °C; alles andere hatte am Anfang Raumtemperatur, 20 °C. Alle 2 cm klebte eine Wachsperle, die bei 55 °C abfällt. Eine abgefallene Perle sagt dir also: „An dieser Stelle ist es jetzt mindestens 55 °C warm.“

Nach **2 Minuten** (Laborzeit – das Experiment lief im Zeitraffer) hast du gezählt:

<table><tr><th></th><th>Kupfer</th><th>Aluminium</th><th>Eisen</th><th>Glas</th></tr><tr><td>nach 2 min</td><td>9</td><td>7</td><td>3</td><td>0</td></tr><tr><td>nach 10 min</td><td>9</td><td>9</td><td>5</td><td>0</td></tr></table>

Auf dem Kupferstab waren nach 2 Minuten schon alle 9 Perlen ab – sogar die letzte bei 18 cm, dort war es gerade 56 °C warm. Beim Aluminium hingen noch zwei Perlen, beim Eisen sechs, und am Glas hing noch jede Perle.

Der Graph im Experiment zeigt, warum: Er trägt die Temperatur entlang der Stäbe auf. Bei 10 cm Abstand vom Brenner war es nach 2 Minuten am Kupfer etwa 128 °C, am Aluminium 107 °C, am Eisen nur 34 °C und am Glas immer noch 20 °C.

Dann hast du bis **10 Minuten** weitergeheizt. Kupfer und Aluminium haben jetzt alle 9 Perlen verloren. Das Eisen aber nur 5: Bei 10 cm war es dort 63 °C (Perle ab), bei 12 cm nur noch 48 °C (Perle bleibt). Und das Glas? Selbst die Stelle 2 cm neben dem Brenner erreichte nach 10 Minuten nur etwa 34 °C – keine einzige Perle fiel.`,
      zh: `实验中，四根一样长（各 20 cm）的铜棒、铝棒、铁棒和玻璃棒在中间连在一起。燃烧器在那里以 350 °C 加热；其余部分一开始是室温 20 °C。棒上每隔 2 cm 粘着一颗蜡珠，达到 55 °C 就会掉下来。所以掉下来的蜡珠告诉你：“这个位置现在至少有 55 °C。”

**2 分钟**后（实验室时间——实验是以快放方式进行的）你数到了：

<table><tr><th></th><th>铜</th><th>铝</th><th>铁</th><th>玻璃</th></tr><tr><td>2 min 后</td><td>9</td><td>7</td><td>3</td><td>0</td></tr><tr><td>10 min 后</td><td>9</td><td>9</td><td>5</td><td>0</td></tr></table>

铜棒上 2 分钟后 9 颗蜡珠就全掉了——连 18 cm 处的最后一颗也掉了，那里刚好 56 °C。铝棒上还差两颗，铁棒上还差六颗，玻璃棒上一颗都没掉。

实验里的图线说明了原因：它画出了沿棒各处的温度。离燃烧器 10 cm 处，2 分钟后铜棒大约是 128 °C，铝棒 107 °C，铁棒只有 34 °C，玻璃棒仍是 20 °C。

然后你继续加热到 **10 分钟**。铜和铝现在 9 颗蜡珠都掉了。铁却只掉了 5 颗：10 cm 处是 63 °C（蜡珠掉），12 cm 处只有 48 °C（蜡珠留着）。玻璃呢？就连离燃烧器 2 cm 的位置，10 分钟后也只有约 34 °C——一颗蜡珠都没掉。`,
      en: `In the experiment four rods of equal length (20 cm each) made of copper, aluminium, iron and glass met in the middle. There the burner heated at 350 °C; everything else started at room temperature, 20 °C. Every 2 cm a wax bead was stuck on, and it drops off at 55 °C. So a dropped bead tells you: "At this spot it is now at least 55 °C."

After **2 minutes** (lab time – the experiment ran in time-lapse) you counted:

<table><tr><th></th><th>copper</th><th>aluminium</th><th>iron</th><th>glass</th></tr><tr><td>after 2 min</td><td>9</td><td>7</td><td>3</td><td>0</td></tr><tr><td>after 10 min</td><td>9</td><td>9</td><td>5</td><td>0</td></tr></table>

On the copper rod all 9 beads were already off after 2 minutes – even the last one at 18 cm, where it had just reached 56 °C. On aluminium two beads were still on, on iron six, and on glass every bead was still hanging.

The graph in the experiment shows why: it plots the temperature along the rods. At 10 cm from the burner, after 2 minutes it was about 128 °C on copper, 107 °C on aluminium, only 34 °C on iron and still 20 °C on glass.

Then you kept heating up to **10 minutes**. Copper and aluminium have now lost all 9 beads. Iron only 5: at 10 cm it was 63 °C (bead off), at 12 cm only 48 °C (bead stays). And glass? Even the spot 2 cm from the burner reached only about 34 °C after 10 minutes – not a single bead dropped.`
    },
    why: {
      de: `Stell dir die Teilchen im Stab als Kugeln vor, die durch Federn verbunden sind. Am heißen Ende schwingen sie stark. Sie ziehen und stoßen ihre Nachbarn und bringen sie dadurch auch zum stärkeren Schwingen, diese wieder ihre Nachbarn, und so läuft die Energie Teilchen für Teilchen am Stab entlang. Kein Teilchen wandert dabei weit: Es zittert nur stärker an seinem Platz. Wärme fließt immer von der **warmen zur kalten** Stelle, nie umgekehrt.

Warum leitet Kupfer so viel besser als Glas? In Metallen gibt es zusätzlich frei bewegliche Elektronen. Sie flitzen durch das Metall und tragen Energie schnell mit. Im Glas gibt es sie nicht; dort muss die Energie allein von Teilchen zu Teilchen weitergereicht werden. Das geht langsam. Gase wie **Luft** leiten am schlechtesten, denn ihre Teilchen sind weit auseinander und stoßen nur selten zusammen.

Das Eisen zeigt noch etwas: Ein Stab gibt auch Wärme an die umgebende Luft ab. Beim Eisen kommt durch die Leitung nur wenig Energie nach vorn, und davon geht unterwegs auch noch ein Teil an die Luft verloren. Darum erreicht die Wärme die äußeren Stellen nur langsam: Nach 10 Minuten waren es bei 12 cm erst 48 °C, und die Perlen ab 12 cm hingen noch am Eisenstab. Beim Kupfer kommt so viel Energie nach, dass der Verlust an die Luft dagegen kaum ins Gewicht fällt.

**Alltagsvergleich:** Eine Menschenkette reicht Eimer weiter. Mit lauter flinken Helfern (Metall) kommt viel Wasser am Ende an, mit lauter lahmen (Glas) kaum etwas.`,
      zh: `把棒里的粒子想象成用弹簧连在一起的小球。在热的一端它们振动得很厉害，拉扯、推动相邻的粒子，使邻居也振动得更剧烈，邻居再带动它的邻居，能量就这样一个粒子接一个粒子地沿棒传下去。没有哪个粒子走远：它们只是在原地抖得更厉害。热量总是从**温度高**的地方流向**温度低**的地方，从不反过来。

为什么铜比玻璃导热好得多？金属里还有可以自由移动的电子，它们在金属里飞快穿行，很快把能量带走。玻璃里没有这种电子，能量只能一个粒子一个粒子地传，这很慢。像**空气**这样的气体导热最差，因为它们的粒子相距很远，很少相撞。

铁还说明了另一件事：棒也会把热量散给周围的空气。铁靠传导向前送的能量很少，而且途中还有一部分散失到空气里。所以热量只能很慢地到达较远的位置：10 分钟后 12 cm 处只有 48 °C，铁棒上 12 cm 及更远处的蜡珠都还挂着。铜传过去的能量多得多，散失到空气里的那一点就不算什么了。

**生活中的比喻：**一条人链在传水桶。如果全是动作麻利的帮手（金属），末端就会收到很多水；如果全是慢吞吞的人（玻璃），几乎什么也传不到。`,
      en: `Picture the particles in the rod as balls joined by springs. At the hot end they vibrate strongly. They pull and push their neighbours and make these vibrate harder too, these in turn their neighbours, and so the energy runs along the rod from particle to particle. No particle travels far: each one just trembles harder in its place. Heat always flows from the **warmer to the colder** place, never the other way round.

Why does copper conduct so much better than glass? Metals also contain freely moving electrons. They dart through the metal and carry energy along quickly. Glass has none; there the energy has to be handed on from particle to particle alone. That is slow. Gases such as **air** conduct worst, because their particles are far apart and collide only rarely.

The iron shows something more: a rod also gives off heat to the surrounding air. In iron only little energy is passed forward by conduction, and on the way some of it is lost to the air as well. So the heat reaches the outer spots only slowly: after 10 minutes it was only 48 °C at 12 cm, and the beads from 12 cm outwards were still on the iron rod. In copper so much energy is passed on that the loss to the air hardly matters.

**Everyday comparison:** a human chain passes buckets along. With nimble helpers all the way (metal) a lot of water arrives at the end, with slow ones (glass) hardly any.`
    },
    mistakes: [
      {
        claim: { de: '„Das Metallgeländer ist kälter als das Holz.“', zh: '“金属栏杆比木头冷。”', en: '"The metal railing is colder than the wood."' },
        fix: {
          de: 'Wenn beide lange draußen standen, haben beide dieselbe Temperatur. Das Metall fühlt sich nur kälter an, weil es die Wärme viel schneller aus deiner Hand ableitet. Deine Haut spürt den Wärmeverlust, nicht die Temperatur.',
          zh: '如果两者在外面放了很久，温度是一样的。金属只是摸起来更冷，因为它把你手上的热更快地导走了。你的皮肤感觉到的是热量的流失，而不是温度本身。',
          en: 'If both have stood outside for a long time, they have the same temperature. The metal only feels colder because it draws heat out of your hand much faster. Your skin feels the loss of heat, not the temperature.'
        }
      },
      {
        claim: { de: '„Ein Isolator hält die Kälte draußen.“', zh: '“隔热材料把冷挡在外面。”', en: '"Insulation keeps the cold out."' },
        fix: {
          de: 'Es gibt keine „Kälte“, die wandert. Im Winter fließt Wärme aus dem warmen Haus nach draußen. Die Dämmung bremst diesen Wärmestrom, deshalb bleibt das Haus länger warm.',
          zh: '并没有会“移动”的冷。冬天是热量从温暖的房子流向外面。保温层减慢这股热流，所以房子能保持更久的温暖。',
          en: 'There is no "cold" that travels. In winter heat flows from the warm house to the outside. Insulation slows this flow of heat, so the house stays warm longer.'
        }
      },
      {
        claim: { de: '„Glas leitet Wärme gar nicht.“', zh: '“玻璃完全不导热。”', en: '"Glass does not conduct heat at all."' },
        fix: {
          de: 'Glas leitet Wärme, nur sehr schlecht. Im Versuch fiel nach 10 Minuten keine Perle, aber 2 cm neben dem Brenner war das Glas trotzdem schon von 20 °C auf etwa 34 °C gewärmt. Es braucht nur sehr viel länger.',
          zh: '玻璃也导热，只是非常差。实验里 10 分钟后没有蜡珠掉下，但离燃烧器 2 cm 处的玻璃还是从 20 °C 升到了约 34 °C。它只是需要长得多的时间。',
          en: 'Glass does conduct heat, just very poorly. In the experiment no bead dropped after 10 minutes, but 2 cm from the burner the glass had still warmed from 20 °C to about 34 °C. It just takes far longer.'
        }
      },
      {
        claim: { de: '„Wenn nach 10 Minuten am Eisen nichts mehr passiert, leitet Eisen nicht weiter.“', zh: '“10 分钟后铁棒上没有变化，说明铁不再往前导热了。”', en: '"If nothing more happens on the iron after 10 minutes, iron stops conducting."' },
        fix: {
          de: 'Eisen leitet immer weiter, nur langsamer als Kupfer. Dazu geht unterwegs Wärme an die Luft verloren. Darum war es nach 10 Minuten bei 12 cm erst 48 °C warm und die Perle blieb hängen. Die Temperatur dort steigt aber weiter, nur eben langsam.',
          zh: '铁一直在继续导热，只是比铜慢，而且途中还有热量散失到空气里。所以 10 分钟后 12 cm 处只有 48 °C，蜡珠没有掉。那里的温度仍在上升，只是很慢。',
          en: 'Iron keeps conducting, just more slowly than copper, and on the way some heat is lost to the air. That is why after 10 minutes it was only 48 °C at 12 cm and the bead stayed on. The temperature there keeps rising, only slowly.'
        }
      }
    ],
    life: {
      de: `**Kochtopf:** Der Boden besteht aus Metall, oft Aluminium oder Kupfer, denn die Wärme soll schnell zum Essen. Die Griffe sind aus Kunststoff oder Holz, damit sie kaum heiß werden.

**Wärmedämmung:** Wolle, Daunen, Styropor und Doppelfenster halten ruhende Luft fest. Weil Luft so schlecht leitet, geht kaum Wärme hindurch. Bei einem Doppelfenster sitzt die dünne Luftschicht zwischen zwei Glasscheiben. Wichtig ist, dass die Luft ruht: Strömt sie, trägt sie Wärme mit sich fort.

**Schutzhandschuh:** Ein dicker Textilhandschuh schützt vor einem heißen Topf, weil seine Fasern viel Luft einschließen.

Wie strömende Luft oder strömendes Wasser die Wärme mitnimmt, untersuchst du in der nächsten Lektion, der [[waermestroemung|Wärmeströmung]].`,
      zh: `**炒锅和汤锅：**锅底用金属，常常是铝或铜，因为热量要很快传到食物里。手柄用塑料或木头，这样它们几乎不会变烫。

**保温：**羊毛、羽绒、泡沫塑料和双层窗都能锁住静止的空气。空气导热很差，所以几乎没有热量通过。双层窗是两块玻璃之间夹着一层薄薄的空气。关键是空气要静止：空气一旦流动，就会把热量带走。

**隔热手套：**厚厚的布手套能保护你不被热锅烫到，因为它的纤维里锁着许多空气。

流动的空气或水怎样把热量带走，你将在下一课[[waermestroemung|热对流]]中研究。`,
      en: `**Saucepan:** The base is metal, often aluminium or copper, because the heat should reach the food quickly. The handles are plastic or wood, so they hardly get hot.

**Thermal insulation:** wool, down, polystyrene and double glazing hold still air. Because air conducts so poorly, hardly any heat passes through. In a double window a thin layer of air sits between two panes of glass. What matters is that the air stays still: if it flows, it carries heat away.

**Oven glove:** a thick fabric glove protects you from a hot pot because its fibres trap a lot of air.

How flowing air or flowing water carries heat along, you will investigate in the next lesson, [[waermestroemung|convection]].`
    },
    quiz: [
      {
        q: { de: 'Ein Metallgeländer und eine Holzbank stehen seit Stunden im Schatten bei 10 °C. Du fasst beide an. Warum fühlt sich das Metall kälter an?', zh: '金属栏杆和木凳已在 10 °C 的阴凉处放了几个小时。你摸了摸它们。为什么金属摸起来更冷？', en: 'A metal railing and a wooden bench have stood in the shade at 10 °C for hours. You touch both. Why does the metal feel colder?' },
        options: [
          { de: 'Das Metall leitet die Wärme schneller aus der Hand ab.', zh: '金属把手上的热导走得更快。', en: 'The metal draws heat out of the hand faster.' },
          { de: 'Das Metall hat eine niedrigere Temperatur als das Holz.', zh: '金属的温度比木头低。', en: 'The metal has a lower temperature than the wood.' },
          { de: 'Das Holz erzeugt selbst Wärme.', zh: '木头自己会产生热量。', en: 'The wood produces heat itself.' },
          { de: 'Kälte wandert aus dem Metall in die Hand.', zh: '冷从金属进入手里。', en: 'Cold travels from the metal into the hand.' }
        ],
        answer: 0,
        explain: { de: 'Nach Stunden haben beide 10 °C. Metall ist der bessere Wärmeleiter, deshalb fließt aus der warmen Hand mehr Wärme ab. Das spürst du als „kälter“. Kälte wandert nicht, Wärme fließt von der Hand ins Metall.', zh: '几个小时后两者都是 10 °C。金属是更好的热导体，所以从温暖的手流出的热更多，你就觉得“更冷”。冷不会移动，是热从手流向金属。', en: 'After hours both are at 10 °C. Metal is the better conductor of heat, so more heat flows out of the warm hand. You feel that as "colder". Cold does not travel; heat flows from the hand into the metal.' }
      },
      {
        q: { de: 'Zwei gleich lange und gleich dicke Stäbe haben dieselbe Anfangstemperatur und werden am Ende gleich stark erhitzt. Nach 2 Minuten sind am Aluminiumstab 7, am Eisenstab 3 Wachsperlen abgefallen (alle 2 cm eine Perle, Schmelztemperatur 55 °C). Was folgt daraus?', zh: '两根一样长、一样粗的棒，初始温度相同，一端以同样的强度加热。2 分钟后铝棒掉了 7 颗蜡珠，铁棒掉了 3 颗（每隔 2 cm 一颗，熔化温度 55 °C）。由此可得出什么？', en: 'Two rods of equal length and thickness start at the same temperature and are heated equally at one end. After 2 minutes 7 wax beads have dropped from the aluminium rod and 3 from the iron rod (one bead every 2 cm, melting temperature 55 °C). What follows?' },
        options: [
          { de: 'Aluminium leitet die Wärme besser als Eisen.', zh: '铝比铁导热好。', en: 'Aluminium conducts heat better than iron.' },
          { de: 'Eisen leitet die Wärme besser als Aluminium.', zh: '铁比铝导热好。', en: 'Iron conducts heat better than aluminium.' },
          { de: 'Beide leiten gleich gut, nur die Perlen sind verschieden.', zh: '两者导热一样好，只是蜡珠不同。', en: 'Both conduct equally well, only the beads differ.' }
        ],
        answer: 0,
        explain: { de: 'Bei gleichen Bedingungen heißt „mehr Perlen ab“: Die 55 °C sind weiter vom Brenner entfernt, die Wärme ist im Aluminium schneller vorangekommen.', zh: '条件相同时，“掉得更多”意味着：55 °C 的位置离燃烧器更远，热在铝里传得更快。', en: 'Under equal conditions "more beads off" means: the 55 °C point is further from the burner, so the heat has advanced faster in aluminium.' }
      },
      {
        q: { de: 'Warum dämmt ein Doppelfenster mit schmaler, ruhender Luftschicht zwischen den Scheiben besser als eine einzelne Scheibe?', zh: '为什么两块玻璃之间夹着一层薄薄静止空气的双层窗，比单层玻璃保温更好？', en: 'Why does a double window with a narrow layer of still air between the panes insulate better than a single pane?' },
        options: [
          { de: 'Ruhende Luft leitet Wärme sehr schlecht.', zh: '静止的空气导热很差。', en: 'Still air conducts heat very poorly.' },
          { de: 'Luft leitet Wärme besser als Glas.', zh: '空气比玻璃导热好。', en: 'Air conducts heat better than glass.' },
          { de: 'Zwei Scheiben erzeugen zusammen Wärme.', zh: '两块玻璃一起会产生热量。', en: 'Two panes together produce heat.' }
        ],
        answer: 0,
        explain: { de: 'Die Luftschicht ist ein schlechter Wärmeleiter und bremst den Wärmestrom von innen nach außen. Wärme wird dabei nicht erzeugt, nur langsamer weitergeleitet.', zh: '这层空气是热的不良导体，减慢了从室内向室外的热流。热量并没有产生，只是传得更慢。', en: 'The air layer is a poor conductor of heat and slows the flow of heat from inside to outside. No heat is produced; it is just passed on more slowly.' }
      }
    ],
    ledger: [
      { v: 350, calc: () => 350, note: 'burner temperature in °C' },
      { v: 56, calc: () => Math.round(rodT('cu', 18, 120)), note: 'copper at 18 cm after 2 min, °C' },
      { v: 128, calc: () => Math.round(rodT('cu', 10, 120)), note: 'copper at 10 cm after 2 min, °C' },
      { v: 107, calc: () => Math.round(rodT('al', 10, 120)), note: 'aluminium at 10 cm after 2 min, °C' },
      { v: 34, calc: () => Math.round(rodT('fe', 10, 120)), note: 'iron at 10 cm after 2 min, °C' },
      { v: 20, calc: () => Math.round(rodT('glass', 10, 120)), note: 'glass at 10 cm after 2 min, °C' },
      { v: 63, calc: () => Math.round(rodT('fe', 10, 600)), note: 'iron at 10 cm after 10 min, °C' },
      { v: 48, calc: () => Math.round(rodT('fe', 12, 600)), note: 'iron at 12 cm after 10 min, °C' },
      { v: 34, calc: () => Math.round(rodT('glass', 2, 600)), note: 'glass at 2 cm after 10 min, °C' },
      { v: 9, calc: () => fallen('cu', 120), note: 'copper beads after 2 min' },
      { v: 7, calc: () => fallen('al', 120), note: 'aluminium beads after 2 min' },
      { v: 3, calc: () => fallen('fe', 120), note: 'iron beads after 2 min' },
      { v: 0, calc: () => fallen('glass', 120), note: 'glass beads after 2 min' },
      { v: 9, calc: () => fallen('al', 600), note: 'aluminium beads after 10 min' },
      { v: 5, calc: () => fallen('fe', 600), note: 'iron beads after 10 min' },
      { v: 2, calc: () => 9 - fallen('al', 120), note: 'aluminium beads still on after 2 min' },
      { v: 6, calc: () => 9 - fallen('fe', 120), note: 'iron beads still on after 2 min' }
    ]
  });
})();
