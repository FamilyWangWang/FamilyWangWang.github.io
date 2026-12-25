/* E-A02 · Wissen: Leiter und Isolatoren / 导体与绝缘体 / Conductors and insulators */
(function () {
  // current in mA as in sims/network.js: supply 6 V with 0.5 Ω, bulb 6 V / 3 W in series with the object (resistance R)
  const mA = R => {
    let lo = 0, hi = 12;
    for (let i = 0; i < 80; i++) {
      const m = (lo + hi) / 2;
      if (0.5 * m + 6 * Math.pow(m / 0.5, 1 / 0.55) + R * m > 6) hi = m; else lo = m;
    }
    return Math.round(lo * 10000) / 10;
  };

  Lab.deep({
    id: 'E-A02',
    lead: {
      de: 'Manche Stoffe lassen den elektrischen Strom durch, andere nicht. Stoffe, die ihn gut durchlassen, heißen [[leiter]]. Stoffe, die ihn (fast) nicht durchlassen, heißen [[isolator|Isolatoren]].',
      zh: '有些物质能让电流通过，有些不能。很容易让电流通过的物质叫做[[leiter]]。（几乎）不让电流通过的物质叫做[[isolator]]。',
      en: 'Some substances let electric current through, others do not. Substances that let it through well are called [[leiter|conductors]]. Substances that (almost) do not let it through are called [[isolator|insulators]].'
    },
    seen: {
      de: `Du hast eine **Prüfstrecke** benutzt. Das ist ein [[stromkreis]] mit einem Netzgerät (6 V), einer Lampe in Halter 1 und einer freien Stelle in Halter 2. Dort kommt der Gegenstand hinein, den du prüfen willst. Ein [[amperemeter]] misst, wie viel Strom fließt.

Zuerst steckte ein Kupferdraht in Halter 2. Dann hast du acht Gegenstände nacheinander geprüft, auch den Kupferdraht. Du hast jedes Mal auf **Messwerte eintragen** geklickt. Das kommt dabei heraus:

<table><tr><th>Gegenstand</th><th>Lampe</th><th>Strom</th></tr><tr><td>Kupferdraht</td><td>leuchtet hell</td><td>487,6 mA</td></tr><tr><td>Eisennagel</td><td>leuchtet hell</td><td>486,5 mA</td></tr><tr><td>Bleistiftmine</td><td>glimmt nur</td><td>224,5 mA</td></tr><tr><td>Salzwasser</td><td>bleibt dunkel</td><td>29,7 mA</td></tr><tr><td>Kunststoff, Holz, Glas, Gummi</td><td>bleibt dunkel</td><td>0 mA</td></tr></table>

mA heißt Milliampere. 1000 mA sind 1 A (Ampere).

Schau dir das Salzwasser an: Die Lampe ist dunkel, aber das Amperemeter zeigt knapp 30 mA. Es fließt also doch ein kleiner Strom!`,
      zh: `你用了一个**检测电路**。它是一个[[stromkreis]]：有一台电源（6 V），支架 1 上是一个灯泡，支架 2 空着。要检测的物体就放在支架 2 上。一个[[amperemeter]]测量电流有多大。

开始时支架 2 上是一根铜丝。然后你依次检测了八种物体（也包括铜丝），每次都点击**记录这组数据**。结果是这样的：

<table><tr><th>物体</th><th>灯泡</th><th>电流</th></tr><tr><td>铜丝</td><td>很亮</td><td>487.6 mA</td></tr><tr><td>铁钉</td><td>很亮</td><td>486.5 mA</td></tr><tr><td>铅笔芯</td><td>只发出微光</td><td>224.5 mA</td></tr><tr><td>盐水</td><td>不亮</td><td>29.7 mA</td></tr><tr><td>塑料、木头、玻璃、橡胶</td><td>不亮</td><td>0 mA</td></tr></table>

mA 读作毫安。1000 mA 就是 1 A（安培）。

看一看盐水：灯泡是暗的，可是电流表显示将近 30 mA。原来还是有一点电流！`,
      en: `You used a **test circuit**. It is a [[stromkreis|circuit]] with a power supply (6 V), a bulb in holder 1 and a free place in holder 2. The object you want to test goes there. An [[amperemeter|ammeter]] measures how much current flows.

At first a copper wire sat in holder 2. Then you tested eight objects one after the other, the copper wire too, and clicked **Record values** each time. This is the result:

<table><tr><th>Object</th><th>Bulb</th><th>Current</th></tr><tr><td>copper wire</td><td>shines brightly</td><td>487.6 mA</td></tr><tr><td>iron nail</td><td>shines brightly</td><td>486.5 mA</td></tr><tr><td>pencil lead</td><td>only glows</td><td>224.5 mA</td></tr><tr><td>salt water</td><td>stays dark</td><td>29.7 mA</td></tr><tr><td>plastic, wood, glass, rubber</td><td>stays dark</td><td>0 mA</td></tr></table>

mA means milliampere. 1000 mA are 1 A (ampere).

Look at the salt water: the bulb is dark, but the ammeter shows almost 30 mA. So a small current does flow!`
    },
    why: {
      de: `Elektrischer Strom bedeutet: Winzige Teilchen mit elektrischer Ladung bewegen sich in eine Richtung. Ein Stoff leitet nur, wenn er solche Teilchen hat, die sich **frei bewegen** können.

**Metalle** wie Kupfer und Eisen sind voll von winzigen geladenen Teilchen, den **Elektronen**. Viele davon können durch das ganze Metall wandern. Das Netzgerät schiebt sie an.

In **Isolatoren** wie Kunststoff oder Glas sitzen die Elektronen fest an ihrem Platz. Sie können nicht wandern. Deshalb ist der Stromkreis an dieser Stelle unterbrochen.

Stell dir ein Rohr voller Murmeln vor. Liegen sie locker, schiebst du vorne eine hinein, und hinten rollt eine heraus. Sind alle festgeklebt, bewegt sich nichts.

Die **Bleistiftmine** besteht vor allem aus Graphit und Ton. Graphit ist kein Metall, hat aber auch bewegliche Elektronen. Die Mine bremst den Strom stärker als der Draht. Darum glimmt die Lampe nur.

Im **Salzwasser** wandern andere Teilchen: Das Salz zerfällt im Wasser in geladene Teilchen, die [[ion|Ionen]]. Sie kommen nicht so gut voran. Deshalb ist der Strom klein.

Warum sind Kupfer und Eisen fast gleich? In dieser Schaltung bremst die Lampe den Strom viel stärker als der Draht oder der Nagel.`,
      zh: `电流是指：带电的微小粒子朝一个方向移动。一种物质只有含有能**自由移动**的这种粒子，才能导电。

铜、铁等**金属**里充满了微小的带电粒子——**电子**。其中很多电子可以在整块金属里到处走。电源推着它们前进。

在塑料、玻璃等**绝缘体**里，电子牢牢地待在自己的位置上，不能到处走。所以电路在这里就断开了。

想象一根装满弹珠的管子。如果弹珠是松的，你从一头塞进一颗，另一头就滚出一颗。如果弹珠全都粘住了，就什么也动不了。

**铅笔芯**主要由石墨和黏土做成。石墨不是金属，但也有能移动的电子。铅笔芯对电流的阻碍比铜丝大，所以灯泡只发出微光。

**盐水**里移动的是另一种粒子：盐在水里分散成带电的粒子——[[ion]]。它们走得不那么顺畅，所以电流很小。

为什么铜和铁的结果几乎一样？因为在这个电路里，灯泡对电流的阻碍比铜丝或铁钉大得多。`,
      en: `Electric current means: tiny particles with electric charge move in one direction. A substance only conducts if it has such particles that can **move freely**.

**Metals** such as copper and iron are full of tiny charged particles, the **electrons**. Many of them can wander through the whole metal. The power supply pushes them along.

In **insulators** such as plastic or glass the electrons stay firmly in their places. They cannot wander. So the circuit is broken at this point.

Picture a tube full of marbles. If they are loose, you push one in at the front and one rolls out at the back. If they are all glued down, nothing moves.

The **pencil lead** is made mainly of graphite and clay. Graphite is not a metal, but it has movable electrons too. The lead holds the current back more than the wire does. That is why the bulb only glows.

In **salt water** other particles move: in water the salt splits into charged particles, the [[ion|ions]]. They do not get along so well. So the current is small.

Why are copper and iron almost the same? In this circuit the bulb holds the current back much more than the wire or the nail.`
    },
    mistakes: [
      {
        claim: { de: '„Wenn die Lampe dunkel ist, fließt gar kein Strom.“', zh: '“灯泡不亮，就说明完全没有电流。”', en: '"If the bulb is dark, no current flows at all."' },
        fix: {
          de: 'Die Lampe braucht genug Strom, um zu leuchten. Beim Salzwasser fließen 29,7 mA. Das ist zu wenig für die Lampe, aber das Amperemeter zeigt es an.',
          zh: '灯泡要有足够大的电流才能发光。接盐水时电流是 29.7 mA。这对灯泡来说太小了，但电流表能测出来。',
          en: 'The bulb needs enough current to light up. With salt water 29.7 mA flow. That is too little for the bulb, but the ammeter shows it.'
        }
      },
      {
        claim: { de: '„Nur Metalle leiten den Strom.“', zh: '“只有金属能导电。”', en: '"Only metals conduct electricity."' },
        fix: {
          de: 'Metalle leiten sehr gut. Aber auch Graphit und Salzwasser leiten. Sogar dein Körper leitet den Strom.',
          zh: '金属的导电能力很强。但是石墨和盐水也能导电。连你的身体也能导电。',
          en: 'Metals conduct very well. But graphite and salt water conduct too. Even your body conducts electricity.'
        }
      },
      {
        claim: { de: '„Holz ist immer ein Isolator. Mit einem Stock kann mir nichts passieren.“', zh: '“木头永远是绝缘体，拿一根木棍就绝对安全。”', en: '"Wood is always an insulator. With a stick nothing can happen to me."' },
        fix: {
          de: 'Nur **trockenes** Holz isoliert gut. Feuchtes Holz kann den Strom leiten. Berühre nie eine Stromleitung, auch nicht mit einem Stock.',
          zh: '只有**干燥的**木头绝缘性能好。潮湿的木头可能导电。绝对不要碰电线，用木棍碰也不行。',
          en: 'Only **dry** wood insulates well. Damp wood can conduct electricity. Never touch a power line, not even with a stick.'
        }
      }
    ],
    life: {
      de: `**Kabel:** Innen ist meist Kupfer, denn es leitet sehr gut. Außen ist Kunststoff, denn er schützt deine Hand. Ist die Hülle beschädigt, fass das Kabel nicht an und sag einem Erwachsenen Bescheid.

**Werkzeug:** Elektriker benutzen Schraubenzieher mit besonders geprüften Griffen aus Kunststoff.

**Überlandleitungen:** Die Drähte hängen an den Masten an langen Isolatoren, zum Beispiel aus Glas oder Porzellan. So fließt der Strom nicht in den Mast.

**Wasser:** Leitungswasser leitet den Strom, weil Stoffe darin gelöst sind. Es leitet viel schlechter als Metall, aber das reicht für einen gefährlichen Stromschlag. Deshalb gehören elektrische Geräte nie in die Nähe der Badewanne. Die Steckdose ist lebensgefährlich. Experimentiere nie an ihr!

Im nächsten Experiment geht es um „Magnete und ihre Pole“. Dort spielt wieder eine Rolle, aus welchem Stoff ein Gegenstand besteht.`,
      zh: `**电线：** 里面通常是铜，因为铜的导电能力很强。外面是塑料，因为塑料能保护你的手。如果塑料皮破了，不要去碰它，要告诉大人。

**工具：** 电工使用的螺丝刀，手柄是经过专门检验的塑料做的。

**高压输电线：** 电线通过长长的绝缘子（例如玻璃或陶瓷做的）挂在铁塔上。这样电流就不会流进铁塔。

**水：** 自来水能导电，因为里面溶解了一些物质。它的导电能力比金属差得多，但已经足以造成危险的触电。所以电器绝对不能放在浴缸附近。插座有致命的危险，千万不要拿它做实验！

下一个实验是“磁铁与磁极”。在那里，物体是用什么材料做的又会起作用。`,
      en: `**Cables:** inside there is usually copper, because it conducts very well. Outside is plastic, because it protects your hand. If the sheath is damaged, do not touch the cable and tell an adult.

**Tools:** electricians use screwdrivers with specially tested plastic handles.

**Overhead power lines:** the wires hang from the pylons on long insulators, made for example of glass or porcelain. This way the current does not flow into the pylon.

**Water:** tap water conducts electricity because substances are dissolved in it. It conducts much worse than metal, but that is enough for a dangerous electric shock. That is why electrical devices must never be near the bathtub. The mains socket can kill. Never experiment with it!

The next experiment is about "Magnets and their poles". There it matters again what material an object is made of.`
    },
    quiz: [
      {
        q: { de: 'Welches Paar besteht aus zwei Isolatoren?', zh: '哪一组的两种物质都是绝缘体？', en: 'Which pair consists of two insulators?' },
        options: [
          { de: 'Glas und Gummi', zh: '玻璃和橡胶', en: 'glass and rubber' },
          { de: 'Eisen und Glas', zh: '铁和玻璃', en: 'iron and glass' },
          { de: 'Graphit und Kunststoff', zh: '石墨和塑料', en: 'graphite and plastic' },
          { de: 'Kupfer und Gummi', zh: '铜和橡胶', en: 'copper and rubber' }
        ],
        answer: 0,
        explain: { de: 'Glas und Gummi leiten den Strom (fast) nicht. Eisen, Graphit und Kupfer sind Leiter.', zh: '玻璃和橡胶（几乎）不导电。铁、石墨和铜都是导体。', en: 'Glass and rubber (almost) do not conduct. Iron, graphite and copper are conductors.' }
      },
      {
        q: { de: 'In der Prüfstrecke steckt ein unbekannter Gegenstand. Die heile Lampe bleibt dunkel, das Amperemeter zeigt 20 mA. Was stimmt?', zh: '检测电路里放着一个不知道是什么的物体。完好的灯泡不亮，电流表显示 20 mA。哪个说法对？', en: 'An unknown object is in the test circuit. The undamaged bulb stays dark, the ammeter shows 20 mA. What is right?' },
        options: [
          { de: 'Der Gegenstand leitet, aber schlecht.', zh: '这个物体能导电，但导得不好。', en: 'The object conducts, but poorly.' },
          { de: 'Es fließt gar kein Strom.', zh: '完全没有电流。', en: 'No current flows at all.' },
          { de: 'Der Gegenstand leitet so gut wie Kupfer.', zh: '这个物体的导电能力和铜一样强。', en: 'The object conducts as well as copper.' }
        ],
        answer: 0,
        explain: { de: 'Das Amperemeter zeigt 20 mA, also fließt ein Strom. Mit Kupfer wären es 487,6 mA.', zh: '电流表显示 20 mA，说明有电流。如果是铜丝，电流会是 487.6 mA。', en: 'The ammeter shows 20 mA, so a current flows. With copper it would be 487.6 mA.' }
      },
      {
        q: { de: 'Warum zeigt das Amperemeter 0 mA, wenn ein Kunststoffstab in Halter 2 steckt?', zh: '为什么在支架 2 上放一根塑料棒时，电流表显示 0 mA？', en: 'Why does the ammeter show 0 mA when a plastic rod is in holder 2?' },
        options: [
          { de: 'Im Kunststoff können die Elektronen nicht wandern, der Kreis ist unterbrochen.', zh: '塑料里的电子不能自由移动，电路在这里断开了。', en: 'In plastic the electrons cannot wander, so the circuit is broken.' },
          { de: 'Die Lampe verbraucht den ganzen Strom.', zh: '灯泡把电流全部用光了。', en: 'The bulb uses up all the current.' },
          { de: 'Der Kunststoff sammelt den Strom und behält ihn.', zh: '塑料把电流收集起来存住了。', en: 'The plastic collects the current and keeps it.' }
        ],
        answer: 0,
        explain: { de: 'Ein Isolator unterbricht den Stromkreis wie ein offener Schalter. Dann fließt nirgends im Kreis Strom, auch nicht durch die Lampe.', zh: '绝缘体就像一个断开的开关，使电路不通。这时整个电路里任何地方都没有电流，灯泡里也没有。', en: 'An insulator breaks the circuit like an open switch. Then no current flows anywhere in the circuit, not through the bulb either.' }
      }
    ],
    ledger: [
      { v: 487.6, calc: () => mA(0.05), note: 'current with copper wire (0.05 Ω)' },
      { v: 486.5, calc: () => mA(0.1), note: 'current with iron nail (0.1 Ω)' },
      { v: 224.5, calc: () => mA(20), note: 'current with pencil lead (20 Ω)' },
      { v: 29.7, calc: () => mA(200), note: 'current with salt water (200 Ω)' },
      { v: 30, calc: () => Math.round(mA(200)), note: 'salt water, rounded' },
      { v: 0, calc: () => 0, note: 'open circuit with insulators' },
      { v: 1000, calc: () => 1000, note: 'mA in 1 A' },
      { v: 6, calc: () => 6, note: 'supply voltage in V' },
      { v: 20, calc: () => 20, note: 'quiz given: 20 mA' }
    ]
  });
})();
