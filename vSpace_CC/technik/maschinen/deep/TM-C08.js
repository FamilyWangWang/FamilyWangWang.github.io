/* TM-C08 · Wissen: Der Hubschrauber */
Lab.deep({
  id: 'TM-C08',
  lead: {
    de: 'Ein Flügel, der sich dreht, und jedes Blatt ändert seinen Winkel bei jeder Umdrehung. So steht ein Hubschrauber in der Luft und fliegt in jede Richtung.',
    zh: '一副会旋转的机翼，每片桨叶每转一圈都在改变角度。直升机就这样停在空中，又能飞向任何方向。',
    en: 'A wing that turns, and every blade changes its angle on every revolution. In this way a helicopter stands in the air and flies in every direction.'
  },
  seen: {
    de: 'Der Rotor drehte immer gleich schnell. Verstellt wurden nur die Blätter:\n\n<table><tr><th>Was?</th><th>Ergebnis</th></tr><tr><td>alle Blätter 5°</td><td>30 kN Auftrieb, er schwebt</td></tr><tr><td>alle Blätter 8°</td><td>48 kN, er steigt</td></tr><tr><td>hinten 7°, vorn 3°</td><td>er fliegt vorwärts</td></tr></table>\n\nBei 250 km/h traf die Luft die Blattspitzen rechts mit 289 m/s, links nur mit 151 m/s. Ohne Ausgleich trüge die rechte Seite 3,7-mal so viel.',
    zh: '旋翼转速一直不变，改变的只有桨叶：\n\n<table><tr><th>怎么调？</th><th>结果</th></tr><tr><td>所有桨叶 5°</td><td>升力 30 kN，悬停</td></tr><tr><td>所有桨叶 8°</td><td>48 kN，上升</td></tr><tr><td>后面 7°，前面 3°</td><td>向前飞</td></tr></table>\n\n250 km/h 时，右侧桨尖迎面的气流是 289 m/s，左侧只有 151 m/s。不调整的话，右侧升力是左侧的 3.7 倍。',
    en: 'The rotor always turned at the same speed. Only the blades were adjusted:\n\n<table><tr><th>what?</th><th>result</th></tr><tr><td>all blades 5°</td><td>30 kN of lift, it hovers</td></tr><tr><td>all blades 8°</td><td>48 kN, it rises</td></tr><tr><td>back 7°, front 3°</td><td>it flies forwards</td></tr></table>\n\nAt 250 km/h the air met the blade tips at 289 m/s on the right, at only 151 m/s on the left. Without balancing, the right side would carry 3.7 times as much.'
  },
  why: {
    de: '**Warum ändert man nicht die Drehzahl wie bei einer Drohne?** Die Rotoren einer Drohne sind klein und leicht, sie werden in Sekundenbruchteilen schneller. Ein Hubschrauberrotor wiegt mehrere Hundert Kilogramm und hat 10 m Durchmesser und mehr. Ihn zu beschleunigen dauert viel zu lange. Ein Blatt um ein paar Grad zu drehen geht dagegen sofort.\n\n**Wie kommt der Befehl vom Rumpf in den drehenden Rotor?** Das ist die Aufgabe der **Taumelscheibe**. Sie besteht aus zwei Scheiben mit einem Kugellager dazwischen. Die untere steht still und wird vom Piloten gehoben oder gekippt. Die obere liegt genauso schräg, dreht sich aber mit. Von ihr führt eine Stange zu jedem Blatt.\n\n**Was passiert beim Kippen?** Fährt eine Stange auf der schrägen Scheibe im Kreis, geht sie bei jeder Runde einmal hoch und einmal herunter. Ihr Blatt wird dadurch abwechselnd steil und flach, immer an derselben Stelle über dem Rumpf.\n\n**Warum fliegt er dann vorwärts?** Hebt sich der Rotor hinten, neigt er sich nach vorn. Seine Kraft zeigt jetzt schräg: Der größte Teil trägt das Gewicht, ein kleiner Teil zieht nach vorn. Weil der tragende Teil dabei etwas kleiner wird, muss der Pilot zugleich alle Blätter steiler stellen.\n\n**Woher kommt der Unterschied zwischen rechts und links?** Rechts kommt zur Drehung die Fluggeschwindigkeit hinzu, links geht sie ab. Der Auftrieb wächst mit dem **Quadrat** der Geschwindigkeit. Aus einem Verhältnis von knapp 2 zu 1 wird deshalb fast 4 zu 1.\n\n**Warum gibt es eine Höchstgeschwindigkeit?** Links muss das Blatt immer steiler stehen, bis die Strömung abreißt. Rechts nähert sich die Spitze zugleich der Schallgeschwindigkeit von etwa 340 m/s. Der Hubschrauber wird also von beiden Seiten eingeklemmt.\n\n**Warum haben die Blätter Gelenke?** Auf der schnellen Seite wird ein Blatt stärker nach oben gezogen. Säße es starr fest, würde diese Kraft den ganzen Hubschrauber zur Seite drehen, wie im Versuch. Darum dürfen die Blätter ein wenig **schlagen**, also auf und ab schwingen. Beim Steigen trifft die Luft sie flacher, und ihr Auftrieb sinkt von selbst. Gelenke und Taumelscheibe arbeiten zusammen.\n\n**Was hebt der Pilot mit welcher Hand?** Links liegt der Hebel für alle Blätter gemeinsam, rechts der Knüppel für die Taumelscheibe. Die Füße steuern den Heckrotor. Jede Bewegung stört die beiden anderen, deshalb ist Schweben die schwerste Übung.\n\n**Und wenn der Motor ausfällt?** Dann sinkt der Hubschrauber, und die Luft strömt von unten durch den Rotor. Stellt der Pilot die Blätter sofort flach, hält dieser Wind den Rotor in Schwung wie ein Windrad. Kurz über dem Boden stellt er sie steil und fängt damit den Sturz ab. Das heißt **Autorotation** und wird geübt.\n\n**Geht es auch ohne Heckrotor?** Ja, mit zwei großen Rotoren, die gegeneinander drehen. Dann heben sich ihre Drehmomente auf. Manche Hubschrauber tragen sie übereinander, andere vorn und hinten.\n\n**Warum fliegt man Hubschrauber, wenn sie so kompliziert sind?** Ein Flugzeug muss immer vorwärts rasen, damit seine Flügel tragen. Beim Hubschrauber bewegen sich nur die Flügel, der Rumpf darf stehen bleiben. Dafür bezahlt man: Zum Schweben braucht er viel mehr Leistung als ein gleich schweres Flugzeug im Reiseflug, und er ist langsamer und lauter.',
    zh: '**为什么不像无人机那样改变转速？** 无人机的旋翼又小又轻，零点几秒就能加速。直升机的旋翼有几百公斤，直径 10 m 以上，要让它加速太慢了。把桨叶转几度，却能立刻做到。\n\n**指令怎样从机身传到旋转的旋翼上？** 这是**倾斜盘**的任务。它由两个盘子组成，中间有滚珠轴承。下面的不转，由驾驶员抬高或倾斜。上面的和它一样斜，但跟着旋翼转，并有拉杆连到每片桨叶。\n\n**倾斜时发生了什么？** 拉杆沿着斜盘转圈，每转一圈就升一次、降一次。它带动的桨叶也就一会儿陡、一会儿平，而且总是在机身上方的同一个位置。\n\n**为什么就会向前飞？** 旋翼后面抬高，就向前倾，它的力也变成斜的：大部分托住重量，一小部分向前拉。因为托举的部分略微变小，驾驶员要同时把所有桨叶调陡一些。\n\n**左右的差别从哪里来？** 右侧，飞行速度加在旋转速度上；左侧要减去。升力随速度的**平方**增长，所以不到 2 比 1 的速度，变成了将近 4 比 1 的升力。\n\n**为什么有最高速度？** 左侧桨叶必须越来越陡，直到气流分离。右侧桨尖同时在接近约 340 m/s 的声速。直升机就这样被两边夹住了。\n\n**桨叶为什么有铰链？** 在快的一侧，桨叶被往上拉得更厉害。如果固定死，这个力会把整架直升机往一边翻，就像实验里那样。所以桨叶可以稍微**挥舞**，也就是上下摆动。往上摆时，空气迎向它的角度变小，升力自动下降。铰链和倾斜盘是一起工作的。\n\n**驾驶员的手脚各管什么？** 左手的杆同时改变所有桨叶，右手的杆控制倾斜盘，双脚控制尾桨。动任何一个都会影响另外两个，所以悬停是最难的练习。\n\n**发动机停了怎么办？** 直升机开始下降，空气从下面穿过旋翼。如果驾驶员马上把桨叶放平，这股风就会像吹风车一样让旋翼保持转动。快到地面时，他把桨叶变陡，减缓下落。这叫**自转下滑**，是要专门练习的。\n\n**没有尾桨行不行？** 行，用两个反向旋转的大旋翼，它们的扭矩互相抵消。有的上下叠放，有的一前一后。\n\n**这么复杂，为什么还要用直升机？** 飞机必须一直向前飞，机翼才有升力。直升机只有“机翼”在动，机身可以停着不动。代价是：悬停需要的功率，比同样重的飞机巡航时大得多，而且更慢、更吵。',
    en: '**Why is the speed not changed as in a drone?** The rotors of a drone are small and light, they speed up in fractions of a second. The rotor of a helicopter weighs several hundred kilograms and has a diameter of 10 m and more. Speeding it up takes much too long. Turning a blade by a few degrees, however, works at once.\n\n**How does the command get from the body into the turning rotor?** That is the task of the **swash plate**. It consists of two plates with a ball bearing between them. The lower one stands still and is lifted or tilted by the pilot. The upper one lies just as slanted but turns with the rotor. From it a rod leads to every blade.\n\n**What happens in tilting?** If a rod travels round on the slanting plate, it goes up once and down once on every round. Its blade thus becomes steep and flat in turn, always at the same place above the body.\n\n**Why does it then fly forwards?** If the rotor lifts at the back, it tilts forwards. Its force now points at a slant: the largest part carries the weight, a small part pulls forwards. Because the carrying part gets a little smaller, the pilot must set all the blades steeper at the same time.\n\n**Where does the difference between right and left come from?** On the right the flying speed is added to the turning, on the left it is taken away. Lift grows with the **square** of the speed. So a ratio of just under 2 to 1 becomes almost 4 to 1.\n\n**Why is there a top speed?** On the left the blade has to stand steeper and steeper until the flow breaks away. On the right the tip at the same time approaches the speed of sound of about 340 m/s. So the helicopter is squeezed from both sides.\n\n**Why do the blades have hinges?** On the fast side a blade is pulled up more strongly. If it were fixed rigidly, this force would roll the whole helicopter to one side, as in the experiment. So the blades may **flap** a little, that is swing up and down. As a blade rises, the air meets it at a flatter angle, and its lift falls by itself. Hinges and swash plate work together.\n\n**What does the pilot control with which hand?** On the left lies the lever for all the blades together, on the right the stick for the swash plate. The feet steer the tail rotor. Every movement disturbs the other two, so hovering is the hardest exercise.\n\n**And if the engine fails?** Then the helicopter sinks, and the air flows through the rotor from below. If the pilot sets the blades flat at once, this wind keeps the rotor turning like a wind wheel. Shortly above the ground the pilot sets them steep and so softens the fall. This is called **autorotation** and is practised.\n\n**Does it work without a tail rotor?** Yes, with two large rotors that turn against each other. Then their torques cancel. Some helicopters carry them one above the other, others at the front and back.\n\n**Why fly helicopters if they are so complicated?** An aeroplane must always race forwards for its wings to carry. In a helicopter only the wings move, the body may stand still. There is a price: to hover it needs much more power than an equally heavy aeroplane in cruising flight, and it is slower and louder.'
  },
  formula: {
    intro: {
      de: 'Wie sich der Auftrieb eines Blattes mit der Luftgeschwindigkeit ändert:',
      zh: '桨叶升力怎样随气流速度变化：',
      en: 'How the lift of a blade changes with the speed of the air:'
    },
    eq: { de: 'Auftrieb ~ Blattwinkel · Geschwindigkeit²', zh: '升力 ~ 桨叶角度 · 速度²', en: 'lift ~ blade angle · speed²' },
    read: {
      de: 'Doppelt so steil trägt doppelt so viel. Doppelt so schnell trägt viermal so viel.',
      zh: '角度加倍，升力加倍；速度加倍，升力变四倍。',
      en: 'Twice as steep carries twice as much. Twice as fast carries four times as much.'
    },
    symbols: [
      [{ de: '~', zh: '~', en: '~' }, { de: '„wächst im gleichen Verhältnis wie“', zh: '“按同样的比例增长”', en: '"grows in the same ratio as"' }],
      [
        { de: 'Blattwinkel', zh: '桨叶角度', en: 'blade angle' },
        { de: 'gilt nur für kleine Winkel, bis etwa 12°', zh: '只适用于小角度，到约 12° 为止', en: 'holds only for small angles, up to about 12°' }
      ]
    ],
    example: {
      de: 'Die Blattspitzen laufen mit 200 m/s. Der Hubschrauber fliegt mit 40 m/s, das sind 144 km/h.\n\n1. Rechts: 200 + 40 = 240 m/s\n\n2. Links: 200 − 40 = 160 m/s\n\n3. Verhältnis der Geschwindigkeiten: 240 : 160 = 1,5\n\n4. Verhältnis des Auftriebs: 1,5² = 2,25\n\nDamit beide Seiten gleich viel tragen, muss das Blatt links 2,25-mal so steil stehen, zum Beispiel 9° statt 4°.',
      zh: '桨尖转动速度 200 m/s，直升机以 40 m/s 飞行，也就是 144 km/h。\n\n1. 右侧：200 + 40 = 240 m/s\n\n2. 左侧：200 − 40 = 160 m/s\n\n3. 速度之比：240 : 160 = 1.5\n\n4. 升力之比：1.5² = 2.25\n\n要让两侧升力相等，左侧桨叶的角度必须是右侧的 2.25 倍，比如 9° 对 4°。',
      en: 'The blade tips run at 200 m/s. The helicopter flies at 40 m/s, that is 144 km/h.\n\n1. Right: 200 + 40 = 240 m/s\n\n2. Left: 200 − 40 = 160 m/s\n\n3. Ratio of the speeds: 240 : 160 = 1.5\n\n4. Ratio of the lift: 1.5² = 2.25\n\nFor both sides to carry the same, the blade on the left must stand 2.25 times as steep, for example 9° instead of 4°.'
    },
    deeper: {
      de: 'In der Lektion hieß es, die Verstellung werde etwas früher ausgelöst. Der Grund: Der Rotor ist ein Kreisel. Drückt man einen Kreisel an einer Stelle hoch, kippt er nicht dort, sondern etwa eine Vierteldrehung **später**. Damit sich das Heck hebt, muss ein Blatt seinen größten Winkel also schon rund 90° vorher bekommen, auf der Seite. Die Stangen sind deshalb versetzt angebracht, sodass der Pilot davon nichts merkt: Knüppel nach vorn heißt Flug nach vorn. Unser Modell zeigt vereinfacht, wo mehr Auftrieb **wirkt**.',
      zh: '课文里说，调整要提前一点开始。原因是：旋翼是个陀螺。在某处把陀螺往上推，它不会在那里抬起，而是大约**再转四分之一圈后**才抬起。所以要让机尾抬起，桨叶必须提前约 90° 就达到最大角度，也就是在侧面。拉杆因此错开安装，驾驶员完全感觉不到：杆往前推，就往前飞。我们的模型作了简化，画的是升力在哪里**起作用**。',
      en: 'The lesson said that the adjustment is triggered a little earlier. The reason: the rotor is a gyroscope. If you push a gyroscope up at one place, it does not tilt there but about a quarter turn **later**. For the tail to lift, a blade must therefore get its largest angle about 90° earlier, at the side. That is why the rods are attached with an offset, so that the pilot notices nothing of it: stick forwards means flight forwards. Our model shows in a simplified way where more lift takes **effect**.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zum Steigen dreht der Rotor schneller.“', zh: '“上升时旋翼转得更快。”', en: '"To rise, the rotor turns faster."' },
      fix: {
        de: 'Er dreht fast immer gleich schnell. Steiler gestellte Blätter tragen mehr.',
        zh: '它的转速几乎不变，是桨叶变陡了。',
        en: 'It almost always turns at the same speed. Blades set steeper carry more.'
      }
    },
    {
      claim: { de: '„Der Heckrotor schiebt den Hubschrauber vorwärts.“', zh: '“尾桨把直升机往前推。”', en: '"The tail rotor pushes the helicopter forwards."' },
      fix: { de: 'Er bläst zur Seite und verhindert, dass sich der Rumpf dreht.', zh: '它往侧面吹，防止机身打转。', en: 'It blows sideways and prevents the body from spinning.' }
    },
    {
      claim: { de: '„Ohne Motor fällt er wie ein Stein.“', zh: '“发动机一停，它就像石头一样掉下来。”', en: '"Without an engine it falls like a stone."' },
      fix: {
        de: 'Der Wind von unten hält den Rotor in Schwung, und eine Landung bleibt möglich.',
        zh: '从下面来的风让旋翼继续转，仍然可以着陆。',
        en: 'The wind from below keeps the rotor turning, and a landing remains possible.'
      }
    }
  ],
  life: {
    de: '**Ahornsamen.** Lass einen fallen. Er dreht sich von selbst und sinkt langsam. Das ist Autorotation ohne Pilot.\n\n**Hand im Fahrtwind.** Halte bei langsamer Fahrt die flache Hand aus dem Fenster, wenn es erlaubt und sicher ist. Kippe sie ein wenig, und sie steigt.\n\n**Knattern.** Das laute Klopfen entsteht, wenn ein Blatt in den Luftwirbel des vorigen Blattes schlägt.\n\n**Rettung.** Rettungshubschrauber landen auf Wiesen und Dächern. In Deutschland ist oft einer in rund einer Viertelstunde da.',
    zh: '**枫树种子。** 让一颗落下来，它会自己旋转，慢慢下降。这就是没有驾驶员的自转下滑。\n\n**伸手迎风。** 在允许而且安全的情况下，车开得很慢时把手掌平伸出窗外，稍微翘起一点，手就会上升。\n\n**突突声。** 响亮的拍打声，是桨叶撞上前一片桨叶留下的空气涡旋时产生的。\n\n**救援。** 救援直升机能降落在草地和屋顶上。在德国，常常一刻钟左右就能赶到。',
    en: '**Maple seed.** Let one fall. It turns by itself and sinks slowly. That is autorotation without a pilot.\n\n**Hand in the wind.** At slow speed hold your flat hand out of the window, if it is allowed and safe. Tilt it a little and it rises.\n\n**Chopping sound.** The loud beat arises when a blade hits the air vortex of the blade before it.\n\n**Rescue.** Rescue helicopters land on meadows and roofs. In Germany one is often there in about a quarter of an hour.'
  },
  quiz: [
    {
      q: {
        de: 'Bei 5° Blattwinkel trägt der Rotor 30 kN. Der Hubschrauber lädt Fracht und wiegt nun 42 kN. Welcher Winkel lässt ihn schweben?',
        zh: '桨叶 5° 时旋翼升力 30 kN。直升机装货后重 42 kN。多大角度能悬停？',
        en: 'At a blade angle of 5° the rotor carries 30 kN. The helicopter loads freight and now weighs 42 kN. Which angle lets it hover?'
      },
      options: [{ de: '6°', zh: '6°', en: '6°' }, { de: '7°', zh: '7°', en: '7°' }, { de: '8,4°', zh: '8.4°', en: '8.4°' }],
      answer: 1,
      explain: { de: '6 kN je Grad, 42 : 6 = 7', zh: '每度 6 kN，42 : 6 = 7', en: '6 kN per degree, 42 : 6 = 7' }
    },
    {
      q: {
        de: 'Die Luft trifft ein Blatt rechts dreimal so schnell wie links. Alle Winkel sind gleich. Wie verhält sich der Auftrieb?',
        zh: '气流迎向右侧桨叶的速度是左侧的三倍，角度相同。升力之比是多少？',
        en: 'The air meets a blade on the right three times as fast as on the left. All angles are the same. What is the ratio of the lift?'
      },
      options: [{ de: '3 zu 1', zh: '3 比 1', en: '3 to 1' }, { de: '6 zu 1', zh: '6 比 1', en: '6 to 1' }, { de: '9 zu 1', zh: '9 比 1', en: '9 to 1' }],
      answer: 2,
      explain: { de: '3² = 9', zh: '3² = 9', en: '3² = 9' }
    },
    {
      q: {
        de: 'Ein Hubschrauber hat zwei gleich große Hauptrotoren, die gegeneinander drehen. Was kann er weglassen?',
        zh: '一架直升机有两个同样大、反向旋转的主旋翼。它可以省掉什么？',
        en: 'A helicopter has two equally large main rotors that turn against each other. What can it leave out?'
      },
      options: [
        { de: 'den Heckrotor', zh: '尾桨', en: 'the tail rotor' },
        { de: 'die Taumelscheiben', zh: '倾斜盘', en: 'the swash plates' },
        { de: 'den Motor', zh: '发动机', en: 'the engine' }
      ],
      answer: 0,
      explain: { de: 'Die beiden Drehmomente heben sich auf.', zh: '两个扭矩互相抵消。', en: 'The two torques cancel.' }
    }
  ],
  ledger: [
    { v: 289, calc: () => 220 + 250 / 3.6, note: '' },
    { v: 151, calc: () => 220 - 250 / 3.6, note: '' },
    { v: 3.7, calc: () => ((220 + 250 / 3.6) / (220 - 250 / 3.6)) ** 2, note: '' },
    { v: 48, calc: () => 30 / 5 * 8, note: '' },
    { v: 144, calc: () => 40 * 3.6, note: '' },
    { v: 1.5, calc: () => 240 / 160, note: '' },
    { v: 2.25, calc: () => 1.5 ** 2, note: '' },
    { v: 7, calc: () => 42 / 6, note: '' }
  ]
});
