/* W-C14 · Wissen: Der Kühlschrank / 冰箱 / The fridge */
Lab.deep({
  id: 'W-C14',
  lead: {
    de: 'Ein Kühlschrank erzeugt keine Kälte, er **pumpt Wärme** vom Innenraum nach hinten in die Küche. Dafür braucht er elektrische Energie W. Die [[leistungszahl|Leistungszahl]] ε sagt, wie viel Wärme er pro Joule Strom befördert – und hinten kommt immer die entzogene Wärme **plus** der Strom heraus.',
    zh: '冰箱并不制造冷，它把**热量泵**从内部送到背面的厨房里。为此它需要电能 W。[[leistungszahl|性能系数]] ε 表示每焦耳电能能搬走多少热量——而背面放出的总是吸收的热量**加上**电能。',
    en: 'A fridge does not produce cold, it **pumps heat** from the inside to the back, into the kitchen. For this it needs electrical energy W. The [[leistungszahl|coefficient of performance]] ε says how much heat it carries per joule of electricity – and at the back always comes out the heat removed **plus** the electricity.'
  },
  seen: {
    de: `Zuerst hast du die Anlage mit 2 kg Getränken und ε = 3 gesehen. Die Getränke werden von 25 °C auf 5 °C gekühlt, also um 20 K. Der Kühlschrank muss ihnen dabei Wärme entziehen: Q = m · 4,19 kJ/(kg·K) · 20 K. Jedes Kilogramm bedeutet also 83,8 kJ. Für 2 kg sind das 167,6 kJ. Bei ε = 3 braucht er dafür W = 167,6 kJ : 3 = 55,9 kJ Strom, und hinten werden 223,5 kJ abgegeben.

Dann kam die Vorhersage mit der offenen Tür (dazu gleich mehr). In der ersten Aufgabe stand ε fest auf 3, und du solltest mit 0,03 kWh möglichst viele Kilogramm kühlen. 0,03 kWh sind 0,03 · 3600 kJ = 108 kJ. Das Labor zeigt für **3,5 kg**: Wärme 293,3 kJ, Strom 97,8 kJ = 0,027 kWh – das passt. Bei **4 kg** sind es 111,7 kJ = 0,031 kWh – zu viel.

In der zweiten Aufgabe blieben 4 kg fest und du hast ε verändert. 0,025 kWh sind 90 kJ:

<table><tr><th>ε</th><th>Wärme Q</th><th>Strom W</th><th>in kWh</th><th>hinten</th></tr><tr><td>2</td><td>335,2 kJ</td><td>167,6 kJ</td><td>0,047</td><td>502,8 kJ</td></tr><tr><td>3</td><td>335,2 kJ</td><td>111,7 kJ</td><td>0,031</td><td>446,9 kJ</td></tr><tr><td>4</td><td>335,2 kJ</td><td>83,8 kJ</td><td>0,023</td><td>419,0 kJ</td></tr></table>

Die Wärme Q bleibt gleich, nur der Strom sinkt. Erst ε = 4 schafft es unter die 90 kJ. Der Kühlschrank wird also besser, wenn er mit weniger Strom dieselbe Wärme befördert.`,
    zh: `一开始你看到的是 2 kg 饮料、ε = 3 的装置。饮料从 25 °C 冷却到 5 °C，即降低 20 K。冰箱要从中吸走热量：Q = m · 4.19 kJ/(kg·K) · 20 K。也就是说每千克需要 83.8 kJ。2 kg 就是 167.6 kJ。ε = 3 时，它需要 W = 167.6 kJ ÷ 3 = 55.9 kJ 的电能，背面放出 223.5 kJ。

接着是关于开着冰箱门的预测（后面细说）。第一个任务里 ε 固定为 3，你要用 0.03 kWh 冷却尽可能多的饮料。0.03 kWh 等于 0.03 · 3600 kJ = 108 kJ。实验室对 **3.5 kg** 显示：热量 293.3 kJ，用电 97.8 kJ = 0.027 kWh——够用。**4 kg** 则需要 111.7 kJ = 0.031 kWh——太多了。

第二个任务里 4 kg 固定不变，你改变 ε。0.025 kWh 等于 90 kJ：

<table><tr><th>ε</th><th>热量 Q</th><th>电能 W</th><th>kWh</th><th>背面</th></tr><tr><td>2</td><td>335.2 kJ</td><td>167.6 kJ</td><td>0.047</td><td>502.8 kJ</td></tr><tr><td>3</td><td>335.2 kJ</td><td>111.7 kJ</td><td>0.031</td><td>446.9 kJ</td></tr><tr><td>4</td><td>335.2 kJ</td><td>83.8 kJ</td><td>0.023</td><td>419.0 kJ</td></tr></table>

热量 Q 不变，只有电能在减少。只有 ε = 4 才低于 90 kJ。也就是说，同样的热量用更少的电搬走，冰箱就更好。`,
    en: `First you saw the set-up with 2 kg of drinks and ε = 3. The drinks are cooled from 25 °C to 5 °C, that is by 20 K. The fridge has to remove heat from them: Q = m · 4.19 kJ/(kg·K) · 20 K. So every kilogram means 83.8 kJ. For 2 kg that is 167.6 kJ. At ε = 3 it needs W = 167.6 kJ : 3 = 55.9 kJ of electricity, and 223.5 kJ are released at the back.

Then came the prediction about the open door (more on this below). In the first task ε was fixed at 3, and you were to cool as many kilograms as possible with 0.03 kWh. 0.03 kWh is 0.03 · 3600 kJ = 108 kJ. For **3.5 kg** the lab shows: heat 293.3 kJ, electricity 97.8 kJ = 0.027 kWh – that fits. For **4 kg** it is 111.7 kJ = 0.031 kWh – too much.

In the second task 4 kg stayed fixed and you changed ε. 0.025 kWh is 90 kJ:

<table><tr><th>ε</th><th>heat Q</th><th>electricity W</th><th>in kWh</th><th>at the back</th></tr><tr><td>2</td><td>335.2 kJ</td><td>167.6 kJ</td><td>0.047</td><td>502.8 kJ</td></tr><tr><td>3</td><td>335.2 kJ</td><td>111.7 kJ</td><td>0.031</td><td>446.9 kJ</td></tr><tr><td>4</td><td>335.2 kJ</td><td>83.8 kJ</td><td>0.023</td><td>419.0 kJ</td></tr></table>

The heat Q stays the same, only the electricity falls. Only ε = 4 gets below the 90 kJ. So a fridge is better when it carries the same heat with less electricity.`
  },
  why: {
    de: `Von selbst fließt Wärme immer vom Warmen zum Kalten. Ein Kühlschrank erzwingt das Gegenteil: Er holt Wärme aus dem kalten Innenraum und gibt sie an die wärmere Küche ab. Das kostet Energie, und die liefert der Kompressor.

Im Kreislauf steckt ein Kältemittel. In den Rohren im Inneren [[verdampfen|verdampft]] es und nimmt dabei Wärme auf – wie Wasser auf deiner Haut, das beim Verdunsten kühlt. Der Kompressor verdichtet den Dampf. Im Gitter an der Rückseite [[kondensieren|kondensiert]] er wieder und gibt die Wärme ab. Das Gitter fühlt sich deshalb warm an. Danach strömt das flüssige Kältemittel durch ein enges Ventil zurück ins Innere, wo es durch den Druckabfall kalt wird und wieder Wärme aufnehmen kann. So dreht sich der Kreislauf, solange der Kompressor läuft.

Weil Energie nie verloren geht ([[energieerhaltung|Energieerhaltung]]), muss hinten genau so viel herauskommen, wie hineingegangen ist: die Wärme Q aus dem Innenraum und die elektrische Energie W. Beide Mengen enden als Wärme in der Küche.

Jetzt die Vorhersage: Bei offener Tür kühlt der Kühlschrank die Küche nicht, sondern erwärmt sie. Der Kühlschrank holt Wärme aus der Küche und gibt sie wieder an die Küche ab. Das hebt sich auf. Übrig bleibt der Strom W, und der wird in der Küche zu Wärme. (Voraussetzung: Die Küche ist geschlossen und gut isoliert, und der Kühlschrank läuft.) Die Temperatur steigt also langsam.

Dass ε größer als 1 sein kann, ist kein Widerspruch zur Energieerhaltung: Der Strom erzeugt die Wärme nicht, er **befördert** sie nur. Zum Vergleich: Ein Lieferwagen erzeugt die Pakete nicht, er bringt sie nur an einen anderen Ort. Auch hier ist die Wärme schon da; der Strom schafft sie bloß von innen nach hinten.

Im Labor ist ε fest eingestellt (2, 3 oder 4). Bei einem echten Kühlschrank hängt ε davon ab, wie groß der Temperaturunterschied zwischen innen und hinten ist: Je kleiner er ist, desto größer ist ε.`,
    zh: `热量自发地总是从热处流向冷处。冰箱强迫它反过来：从冷的内部取出热量，交给更暖的厨房。这要消耗能量，由压缩机提供。

回路中有一种制冷剂。在内部的管道里它[[verdampfen|蒸发]]，同时吸收热量——就像你皮肤上的水分蒸发时会变凉。压缩机把蒸气压缩。在背面的格栅中它重新[[kondensieren|冷凝]]并放出热量。所以这个格栅摸起来是热的。之后液态的制冷剂通过一个狭窄的阀门流回内部，压强下降使它变冷，又能重新吸收热量。只要压缩机运转，这个循环就不断进行。

由于能量不会丢失（[[energieerhaltung|能量守恒]]），背面放出的必须恰好等于输入的：来自内部的热量 Q 加上电能 W。这两部分最终都变成厨房里的热量。

现在回到预测：门开着时，冰箱不会给厨房降温，反而会使它变暖。冰箱从厨房取走热量，又把它放回厨房，这部分互相抵消。剩下的是电能 W，它在厨房里变成热量。（前提：厨房关着门、隔热良好，冰箱在运行。）所以温度会缓慢升高。

ε 可以大于 1，并不违背能量守恒：电能不是产生热量，只是把热量**搬运**走。打个比方：货车并不制造包裹，只是把它们运到另一个地方。这里也一样，热量本来就在那里，电能只是把它从内部送到背面。

在实验室里 ε 是固定设置的（2、3 或 4）。真实冰箱的 ε 取决于内部与背面的温度差：温差越小，ε 越大。`,
    en: `Left to itself, heat always flows from warm to cold. A fridge forces the opposite: it takes heat out of the cold inside and gives it to the warmer kitchen. That costs energy, and the compressor supplies it.

A refrigerant circulates in the system. In the pipes inside it [[verdampfen|evaporates]] and takes up heat – like water on your skin, which cools you as it evaporates. The compressor compresses the vapour. In the grille at the back it [[kondensieren|condenses]] again and gives off the heat. That is why the grille feels warm. Then the liquid refrigerant flows through a narrow valve back inside, where the drop in pressure makes it cold, and it can take up heat again. The cycle keeps turning as long as the compressor runs.

Because energy is never lost ([[energieerhaltung|conservation of energy]]), exactly as much must come out at the back as went in: the heat Q from the inside and the electrical energy W. Both end up as heat in the kitchen.

Now the prediction: with the door open, the fridge does not cool the kitchen, it warms it. The fridge takes heat from the kitchen and gives it back to the kitchen. That cancels out. What is left is the electricity W, and it turns into heat in the kitchen. (Condition: the kitchen is closed and well insulated, and the fridge is running.) So the temperature rises slowly.

That ε can be larger than 1 does not contradict conservation of energy: the electricity does not create the heat, it only **carries** it. Compare a delivery van: it does not create the parcels, it only takes them to another place. Here too the heat is already there; the electricity merely moves it from the inside to the back.

In the lab ε is set to a fixed value (2, 3 or 4). In a real fridge ε depends on the temperature difference between inside and back: the smaller it is, the larger ε is.`
  },
  formula: {
    intro: {
      de: 'Zuerst die Wärme, die den Getränken entzogen wird. Dann die Leistungszahl: Sie vergleicht diese Wärme mit dem Strom, den der Kompressor dafür braucht.',
      zh: '先算要从饮料中取走的热量。然后是性能系数：它把这份热量与压缩机为此消耗的电能相比较。',
      en: 'First the heat that is removed from the drinks. Then the coefficient of performance: it compares this heat with the electricity the compressor needs for it.'
    },
    eq: 'Q = m · c · ΔT   ε = Q / W   Q_hinten = Q + W',
    read: {
      de: 'Q gleich m mal c mal Delta T. Epsilon gleich Q durch W. Die hinten abgegebene Wärme ist Q plus W. Umgestellt: W = Q / ε.',
      zh: 'Q 等于 m 乘 c 乘 ΔT。ε 等于 Q 除以 W。背面放出的热量等于 Q 加 W。变形：W = Q / ε。',
      en: 'Q equals m times c times delta T. Epsilon equals Q over W. The heat released at the back is Q plus W. Rearranged: W = Q / ε.'
    },
    symbols: [
      ['Q', { de: 'dem Innenraum entzogene Wärme in Kilojoule (kJ)', zh: '从内部吸收的热量，单位千焦（kJ）', en: 'heat removed from the inside in kilojoules (kJ)' }],
      ['m', { de: 'Masse der Getränke in Kilogramm (kg)', zh: '饮料的质量，单位千克（kg）', en: 'mass of the drinks in kilograms (kg)' }],
      ['c', { de: '[[waermekapazitaet|spezifische Wärmekapazität]] des Wassers, 4,19 kJ/(kg·K)', zh: '水的[[waermekapazitaet|比热容]]，4.19 kJ/(kg·K)', en: '[[waermekapazitaet|specific heat capacity]] of water, 4.19 kJ/(kg·K)' }],
      ['ΔT', { de: 'Temperaturänderung in Kelvin (K); hier 25 °C − 5 °C = 20 K', zh: '温度变化，单位开尔文（K）；这里 25 °C − 5 °C = 20 K', en: 'temperature change in kelvin (K); here 25 °C − 5 °C = 20 K' }],
      ['W', { de: 'elektrische Energie in kJ; 1 kWh = 3600 kJ', zh: '电能，单位 kJ；1 kWh = 3600 kJ', en: 'electrical energy in kJ; 1 kWh = 3600 kJ' }],
      ['ε', { de: 'Leistungszahl (ohne Einheit)', zh: '性能系数（无单位）', en: 'coefficient of performance (no unit)' }]
    ],
    example: {
      de: `4 kg Getränke mit ε = 4:

Q = 4 kg · 4,19 kJ/(kg·K) · 20 K = **335,2 kJ**.

W = Q / ε = 335,2 kJ : 4 = **83,8 kJ**. In kWh: 83,8 kJ : 3600 kJ/kWh ≈ **0,023 kWh**.

Hinten: Q + W = 335,2 kJ + 83,8 kJ = **419,0 kJ**.

Das sind genau die Werte, die das Labor anzeigt.`,
      zh: `4 kg 饮料，ε = 4：

Q = 4 kg · 4.19 kJ/(kg·K) · 20 K = **335.2 kJ**。

W = Q / ε = 335.2 kJ ÷ 4 = **83.8 kJ**。换成 kWh：83.8 kJ ÷ 3600 kJ/kWh ≈ **0.023 kWh**。

背面：Q + W = 335.2 kJ + 83.8 kJ = **419.0 kJ**。

这正是实验室显示的数值。`,
      en: `4 kg of drinks with ε = 4:

Q = 4 kg · 4.19 kJ/(kg·K) · 20 K = **335.2 kJ**.

W = Q / ε = 335.2 kJ : 4 = **83.8 kJ**. In kWh: 83.8 kJ : 3600 kJ/kWh ≈ **0.023 kWh**.

At the back: Q + W = 335.2 kJ + 83.8 kJ = **419.0 kJ**.

These are exactly the values the lab shows.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kühlschrank erzeugt Kälte.“', zh: '“冰箱制造冷。”', en: '"The fridge produces cold."' },
      fix: {
        de: 'Kälte ist nur ein Mangel an Wärme. Der Kühlschrank holt Wärme aus dem Innenraum und bringt sie nach hinten. Darum wird die Rückseite warm.',
        zh: '“冷”只是缺少热量。冰箱把热量从内部取出，送到背面。所以背面会变热。',
        en: 'Cold is only a lack of heat. The fridge takes heat from the inside and brings it to the back. That is why the back gets warm.'
      }
    },
    {
      claim: { de: '„Mit offener Tür kühlt der Kühlschrank die ganze Küche.“', zh: '“开着门，冰箱能给整个厨房降温。”', en: '"With the door open the fridge cools the whole kitchen."' },
      fix: {
        de: 'In einer geschlossenen, isolierten Küche wird es wärmer: Die Wärme aus der Küche kommt hinten wieder in die Küche, dazu die elektrische Energie W.',
        zh: '在关着门、隔热的厨房里，温度反而会升高：从厨房取走的热量又从背面回到厨房，再加上电能 W。',
        en: 'In a closed, insulated kitchen it gets warmer: the heat taken from the kitchen returns to the kitchen at the back, plus the electrical energy W.'
      }
    },
    {
      claim: { de: '„Hinten kommt nur so viel Wärme heraus, wie der Kühlschrank vorne entzogen hat.“', zh: '“背面放出的热量只等于冰箱从内部吸走的热量。”', en: '"At the back only as much heat comes out as the fridge removed inside."' },
      fix: {
        de: 'Es kommt mehr heraus: Q + W. Beim Beispiel mit 4 kg und ε = 4 sind es 419,0 kJ statt 335,2 kJ.',
        zh: '放出的更多：Q + W。以 4 kg、ε = 4 为例，是 419.0 kJ，而不是 335.2 kJ。',
        en: 'More comes out: Q + W. In the example with 4 kg and ε = 4 it is 419.0 kJ instead of 335.2 kJ.'
      }
    },
    {
      claim: { de: '„ε = 3 heißt, der Kühlschrank erzeugt aus 1 J Strom 3 J Wärme.“', zh: '“ε = 3 表示冰箱用 1 J 电能制造出 3 J 热量。”', en: '"ε = 3 means the fridge makes 3 J of heat from 1 J of electricity."' },
      fix: {
        de: 'Er erzeugt keine Wärme, er **befördert** 3 J aus dem Innenraum. Hinten werden dabei 3 J + 1 J = 4 J abgegeben.',
        zh: '冰箱并不产生热量，而是从内部**搬运**走 3 J。背面放出的是 3 J + 1 J = 4 J。',
        en: 'It does not create heat, it **carries** 3 J out of the inside. At the back 3 J + 1 J = 4 J are released.'
      }
    }
  ],
  life: {
    de: `**Gefrierschrank und Klimaanlage:** Beim Kühlen arbeiten sie nach demselben Prinzip wie dein Kühlschrank: Kältemittel verdampft auf der kalten Seite, kondensiert auf der warmen Seite, ein Kompressor treibt den Kreislauf an.

**Wärmepumpe:** Sie arbeitet im Prinzip wie ein Kühlschrank, nur ist hier der Sinn umgekehrt: Sie kühlt die Außenumgebung und nutzt die Wärme, die **hinten** herauskommt, zum Heizen. Dort gilt ebenfalls: abgegebene Wärme = aufgenommene Wärme + Strom. Wer beim Heizen die hinten abgegebene Wärme auf den Strom bezieht, erhält (Q + W) / W = ε + 1; das ist also eine andere Zahl als das ε des Kühlschranks. Mehr dazu unter [[waermepumpe]].

**Praktisch:** Warme Speisen vor dem Kühlschrank erst abkühlen lassen, sonst muss der Kompressor mehr Wärme abpumpen. Der Platz hinter dem Gitter sollte frei sein, damit die Wärme abfließen kann. Auch das Öffnen der Tür kostet Strom: Warme Luft strömt hinein, und ihre Wärme muss wieder hinausgepumpt werden.

Im nächsten Experiment (**Die Mischtemperatur**) geht es um die Frage, welche Temperatur entsteht, wenn du warmes und kaltes Wasser mischst.`,
    zh: `**冷冻柜和空调：** 制冷时它们与你的冰箱原理相同：制冷剂在冷的一侧蒸发，在热的一侧冷凝，由压缩机驱动循环。

**热泵：** 原理上热泵就像冰箱，只是目的相反：它冷却外部环境，把**背面**放出的热量用来取暖。这里同样成立：放出的热量 = 吸收的热量 + 电能。如果在取暖时把背面放出的热量与电能相比，得到 (Q + W) / W = ε + 1，这与冰箱的 ε 不是同一个数。更多内容见[[waermepumpe]]。

**实用建议：** 热的食物先放凉再放进冰箱，否则压缩机要抽走更多热量。格栅后面要留出空间，让热量能散出去。开门也会耗电：暖空气涌进来，它的热量还得再被泵出去。

下一个实验（**混合温度**）要研究：把热水和冷水混合，会得到多少度的水。`,
    en: `**Freezer and air conditioning:** when cooling they work on the same principle as your fridge: refrigerant evaporates on the cold side, condenses on the warm side, and a compressor drives the circuit.

**Heat pump:** in principle it works like a fridge, but the purpose is reversed: it cools the outside surroundings and uses the heat that comes out at the **back** for heating. Here too: heat released = heat taken up + electricity. If, when heating, you compare the heat released at the back with the electricity, you get (Q + W) / W = ε + 1, which is a different number from the fridge's ε. More under [[waermepumpe]].

**In practice:** let warm food cool down before it goes into the fridge, otherwise the compressor has to pump away more heat. Keep the space behind the grille free so the heat can flow away. Opening the door also costs electricity: warm air flows in, and its heat has to be pumped out again.

The next experiment (**The mixing temperature**) asks which temperature you get when you mix warm and cold water.`
  },
  quiz: [
    {
      q: { de: 'Ein Kühlschrank entzieht dem Innenraum 400 kJ und braucht dafür 100 kJ Strom. Wie groß ist ε?', zh: '冰箱从内部吸收 400 kJ 热量，用电 100 kJ。ε 是多少？', en: 'A fridge removes 400 kJ from the inside and needs 100 kJ of electricity for it. What is ε?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '5', zh: '5', en: '5' },
        { de: '0,25', zh: '0.25', en: '0.25' },
        { de: '300', zh: '300', en: '300' }
      ],
      answer: 0,
      explain: { de: 'ε = Q / W = 400 kJ : 100 kJ = 4. Die 5 entstünde, wenn man die hinten abgegebenen 500 kJ durch W teilt.', zh: 'ε = Q / W = 400 kJ ÷ 100 kJ = 4。如果用背面放出的 500 kJ 除以 W，才会得到 5。', en: 'ε = Q / W = 400 kJ : 100 kJ = 4. The 5 would come from dividing the 500 kJ released at the back by W.' }
    },
    {
      q: { de: 'Ein Kühlschrank läuft mit offener Tür in einer geschlossenen, wärmeisolierten Küche. Der Strom kommt von außen. Wie ändert sich die Energie, die in der Küche insgesamt steckt?', zh: '冰箱开着门，在关着门、隔热的厨房里运行。电能来自外部。厨房里总共含有的能量如何变化？', en: 'A fridge runs with its door open in a closed, thermally insulated kitchen. The electricity comes from outside. How does the total energy in the kitchen change?' },
      options: [
        { de: 'Sie nimmt um die elektrische Energie W zu.', zh: '增加电能 W。', en: 'It increases by the electrical energy W.' },
        { de: 'Sie nimmt um die Wärme Q ab.', zh: '减少热量 Q。', en: 'It decreases by the heat Q.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Die Wärme Q wandert nur im Kreis innerhalb der Küche. Neu kommt der Strom W hinzu.', zh: '热量 Q 只是在厨房内部循环。新增的是电能 W。', en: 'The heat Q only goes round in a circle inside the kitchen. What is new is the electricity W.' }
    },
    {
      q: { de: '2 kg Getränke werden von 25 °C auf 5 °C gekühlt, der Kühlschrank hat ε = 4. Wie viel Strom braucht er? (c = 4,19 kJ/(kg·K))', zh: '把 2 kg 饮料从 25 °C 冷却到 5 °C，冰箱 ε = 4。它需要多少电能？（c = 4.19 kJ/(kg·K)）', en: '2 kg of drinks are cooled from 25 °C to 5 °C, the fridge has ε = 4. How much electricity does it need? (c = 4.19 kJ/(kg·K))' },
      options: [
        { de: '41,9 kJ', zh: '41.9 kJ', en: '41.9 kJ' },
        { de: '167,6 kJ', zh: '167.6 kJ', en: '167.6 kJ' },
        { de: '209,5 kJ', zh: '209.5 kJ', en: '209.5 kJ' },
        { de: '670,4 kJ', zh: '670.4 kJ', en: '670.4 kJ' }
      ],
      answer: 0,
      explain: { de: 'Q = 2 · 4,19 · 20 kJ = 167,6 kJ, W = 167,6 kJ : 4 = 41,9 kJ. Die 167,6 kJ sind die Wärme Q, die 209,5 kJ die Wärme hinten.', zh: 'Q = 2 · 4.19 · 20 kJ = 167.6 kJ，W = 167.6 kJ ÷ 4 = 41.9 kJ。167.6 kJ 是热量 Q，209.5 kJ 是背面放出的热量。', en: 'Q = 2 · 4.19 · 20 kJ = 167.6 kJ, W = 167.6 kJ : 4 = 41.9 kJ. The 167.6 kJ is the heat Q, the 209.5 kJ the heat at the back.' }
    }
  ],
  ledger: [
    { v: 83.8, calc: () => 4.19 * 20, note: 'kJ per kg for 20 K' },
    { v: 167.6, calc: () => 2 * 4.19 * 20, note: 'Q for 2 kg' },
    { v: 55.9, calc: () => 167.6 / 3, note: 'W for 2 kg, eps 3' },
    { v: 223.5, calc: () => 167.6 + 167.6 / 3, note: 'back for 2 kg, eps 3' },
    { v: 108, calc: () => 0.03 * 3600, note: '0.03 kWh in kJ' },
    { v: 293.3, calc: () => 3.5 * 4.19 * 20, note: 'Q for 3.5 kg' },
    { v: 97.8, calc: () => 293.3 / 3, note: 'W for 3.5 kg, eps 3' },
    { v: 0.027, calc: () => 293.3 / 3 / 3600, note: 'kWh for 3.5 kg, eps 3' },
    { v: 111.7, calc: () => 335.2 / 3, note: 'W for 4 kg, eps 3' },
    { v: 0.031, calc: () => 335.2 / 3 / 3600, note: 'kWh for 4 kg, eps 3' },
    { v: 90, calc: () => 0.025 * 3600, note: '0.025 kWh in kJ' },
    { v: 335.2, calc: () => 4 * 4.19 * 20, note: 'Q for 4 kg' },
    { v: 167.6, calc: () => 335.2 / 2, note: 'W for 4 kg, eps 2' },
    { v: 0.047, calc: () => 335.2 / 2 / 3600, note: 'kWh 4 kg eps 2' },
    { v: 502.8, calc: () => 335.2 + 167.6, note: 'back 4 kg eps 2' },
    { v: 446.9, calc: () => 335.2 + 335.2 / 3, note: 'back 4 kg eps 3' },
    { v: 83.8, calc: () => 335.2 / 4, note: 'W for 4 kg, eps 4' },
    { v: 0.023, calc: () => 335.2 / 4 / 3600, note: 'kWh 4 kg eps 4' },
    { v: 419.0, calc: () => 335.2 + 335.2 / 4, note: 'back 4 kg eps 4' },
    { v: 41.9, calc: () => 167.6 / 4, note: 'quiz 3 W' },
    { v: 209.5, calc: () => 167.6 + 167.6 / 4, note: 'quiz 3 back' },
    { v: 670.4, calc: () => 167.6 * 4, note: 'quiz 3 wrong option' },
    { v: 4, calc: () => 400 / 100, note: 'quiz 1 eps' },
    { v: 5, calc: () => 500 / 100, note: 'quiz 1 wrong eps' },
    { v: 500, calc: () => 400 + 100, note: 'quiz 1 back' },
    { v: 0.25, calc: () => 100 / 400, note: 'quiz 1 wrong option' },
    { v: 300, calc: () => 400 - 100, note: 'quiz 1 wrong option' },
    { v: 4, calc: () => 3 + 1, note: 'mistake 4: back J' }
  ]
});
