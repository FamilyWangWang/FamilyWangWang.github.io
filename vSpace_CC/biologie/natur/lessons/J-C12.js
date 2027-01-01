/* J-C12 · Die Krähe und die Schnecke: Rechnet ein Vogel? / 乌鸦与海螺：鸟会算账吗？ / The crow and the whelk: does a bird calculate? */
Lab.lesson({
  id: 'J-C12',
  requires: [{ src: 'sims/kraehe3d.js', module: true }],
  sim: () => Sims.kraehe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'hoehe', H: 5, locked: ['H'] },
      text: {
        de: 'An der Westküste Kanadas leben Krähen, die **Wellhornschnecken** fressen. Die Schale ist zu hart für den Schnabel. Also trägt die Krähe die Schnecke hoch und lässt sie auf einen Felsen fallen, immer wieder, bis sie zerbricht.\n\nJeder Aufstieg kostet Kraft. Der Biologe Reto Zach hat in den 1970er-Jahren genau hingeschaut: Wie hoch fliegen sie?',
        zh: '加拿大西海岸的乌鸦吃**海螺**。螺壳太硬，喙啄不开。于是乌鸦叼着螺飞上去，让它摔在岩石上，一次又一次，直到摔碎。\n\n每次上升都要花力气。20 世纪 70 年代，生物学家雷托·扎克仔细观察过：它们飞多高？',
        en: 'On the west coast of Canada there live crows that eat **whelks**. The shell is too hard for the beak. So the crow carries the whelk up and drops it onto a rock, again and again, until it breaks.\n\nEvery climb costs energy. In the 1970s the biologist Reto Zach watched closely: how high do they fly?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hoehe', H: 5, hide: true, locked: ['H'] },
      text: {
        de: 'Aus größerer Höhe zerbricht die Schale schneller, aber jeder Aufstieg ist länger. Bei welcher Fallhöhe muss die Krähe **insgesamt** am wenigsten steigen?',
        zh: '从更高处摔，壳碎得更快，但每次要飞得更高。从多高摔，乌鸦**总共**爬升得最少？',
        en: 'From a greater height the shell breaks sooner, but every climb is longer. At which dropping height does the crow have to climb least **in total**?'
      },
      options: [
        { de: 'so niedrig wie möglich', zh: '越低越好', en: 'as low as possible' },
        { de: 'so hoch wie möglich', zh: '越高越好', en: 'as high as possible' },
        { de: 'bei einer mittleren Höhe', zh: '中等高度', en: 'at a medium height' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'hoehe', H: 2, reset: true },
      text: {
        de: 'Probiere die Höhen durch. Finde die **kleinste** gesamte Steighöhe.',
        zh: '逐个试高度，找出总爬升**最小**的那个。',
        en: 'Try out the heights. Find the **smallest** total climb.'
      },
      goal: s => s.seen.includes('h:5') && s.seen.some(x => +x.slice(2) >= 8 && x.startsWith('h:')) && s.seen.some(x => ['h:2', 'h:3', 'h:4'].includes(x)),
      done: {
        de: 'Aus 2 m sind im Mittel fast 19 Würfe nötig, aus 5 m knapp 6, aus 12 m knapp 3. Anzahl mal Höhe ist bei **5 m** am kleinsten: 29,5 m.\n\nZach maß bei den Krähen im Mittel **5,2 m**. Zwischen 4 und 7 m ist der Unterschied allerdings klein. (Die Kurve ist eine bekannte Näherung an seine Messwerte.)',
        zh: '从 2 m 摔平均要将近 19 次，5 m 不到 6 次，12 m 不到 3 次。次数乘高度在 **5 m** 时最小：29.5 m。\n\n扎克测得乌鸦平均飞 **5.2 m**。不过 4 到 7 m 之间差别很小。（曲线是对他测量值的常用近似。）',
        en: 'From 2 m almost 19 drops are needed on average, from 5 m just under 6, from 12 m just under 3. Number times height is smallest at **5 m**: 29.5 m.\n\nZach measured **5.2 m** on average for the crows. Between 4 and 7 m, however, the difference is small. (The curve is a well-known approximation to his measurements.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'oft', n: 4, hide: true, locked: ['n'] },
      text: {
        de: 'Eine Schnecke ist schon **viermal** gefallen und immer noch heil. Nehmen wir an: Bei jedem Wurf zerbricht jede vierte der noch heilen Schnecken. Sollte die Krähe sie aufgeben und eine neue, gleich große suchen?',
        zh: '一只螺已经摔了**四次**还完好。假设每摔一次，还完好的螺里有四分之一会碎。乌鸦应该放弃它，另找一只同样大的吗？',
        en: 'A whelk has already fallen **four times** and is still whole. Let us assume: on every drop one in four of the whelks still whole breaks. Should the crow give it up and look for a new one of the same size?'
      },
      options: [
        {
          de: 'Nein, die neue hat dieselbe Chance, und das Suchen kostet zusätzlich.',
          zh: '不该，新的机会一样，寻找还要多费力气。',
          en: 'No, the new one has the same chance, and searching costs extra.'
        },
        { de: 'Ja, diese hier ist sicher besonders hart.', zh: '应该，这只肯定特别硬。', en: 'Yes, this one is surely especially hard.' },
        { de: 'Ja, eine neue zerbricht beim ersten Wurf.', zh: '应该，新的第一次就会碎。', en: 'Yes, a new one breaks on the first drop.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'oft', n: 0, reset: true },
      text: {
        de: 'Lass 100 gleich große Schnecken fallen, mindestens **fünf** Würfe lang.',
        zh: '让 100 只一样大的螺摔下去，至少摔**五次**。',
        en: 'Let 100 whelks of the same size fall, for at least **five** drops.'
      },
      goal: s => s.seen.some(x => x.startsWith('n:') && +x.slice(2) >= 5),
      done: {
        de: '100, 75, 56, 42, 32, 24 … Von den übrigen zerbricht jedes Mal **dieselbe Quote**, ein Viertel. Wie oft eine Schnecke schon gefallen ist, ändert in diesem Modell nichts.\n\nAuch Zach fand etwa gleiche Chancen von Wurf zu Wurf. Und die Krähen? Sie blieben meist bei ihrer Schnecke, bis sie zerbrach.',
        zh: '100、75、56、42、32、24……每次剩下的里面碎掉的**比例都一样**，四分之一。在这个模型里，以前摔过几次不起作用。\n\n扎克也发现每次摔碎的机会大致相同。乌鸦呢？它们多半坚持摔同一只，直到摔碎。',
        en: '100, 75, 56, 42, 32, 24 … Of the remaining ones **the same share** breaks every time, a quarter. How often a whelk has already fallen changes nothing in this model.\n\nZach too found roughly equal chances from drop to drop. And the crows? They mostly stayed with their whelk until it broke.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gross', gr: 'mittel', hide: true, locked: ['gr'] },
      text: {
        de: 'Kleine Schnecken liegen überall herum. Trotzdem lassen die Krähen fast nur **große** fallen. Warum wohl?',
        zh: '小螺到处都是，乌鸦却几乎只摔**大**的。为什么？',
        en: 'Small whelks lie around everywhere. Still, the crows drop almost only **large** ones. Why, probably?'
      },
      options: [
        { de: 'Große schmecken süßer.', zh: '大的更甜。', en: 'Large ones taste sweeter.' },
        { de: 'Große zerbrechen leichter und enthalten mehr.', zh: '大的更容易碎，里面的肉也更多。', en: 'Large ones break more easily and contain more.' },
        { de: 'Kleine können sie nicht tragen.', zh: '小的它们叼不动。', en: 'They cannot carry small ones.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gross', gr: 'klein', reset: true },
      text: { de: 'Vergleiche alle **drei** Größen. Wo bleibt etwas übrig?', zh: '比较全部**三种**大小。哪一种有剩余？', en: 'Compare all **three** sizes. Where is something left over?' },
      goal: s => ['g:klein', 'g:mittel', 'g:gross'].every(x => s.seen.includes(x)),
      done: {
        de: 'Nur bei großen Schnecken ist das Futter mehr wert als die Arbeit: 8,5 kJ gegen 2,3 kJ. Kleine sind leicht, fallen sanfter und müssen sehr oft hinauf (gerundete Modellwerte).\n\nRechnet die Krähe also? Nicht mit Zahlen. Tiere, die weniger Kraft verschwenden, ziehen mehr Junge groß, und jedes lernt aus Versuchen. So **passt** das Verhalten zur Rechnung.',
        zh: '只有大螺，食物才比消耗更值：8.5 kJ 对 2.3 kJ。小螺轻，摔得也轻，要上去很多次（取整的模型值）。\n\n那么乌鸦会算账吗？不是用数字算。少浪费力气的动物能养大更多后代，每只也会从尝试中学习。于是行为与计算**相符**。',
        en: 'Only with large whelks is the food worth more than the work: 8.5 kJ against 2.3 kJ. Small ones are light, land more softly and have to go up very often (rounded model values).\n\nSo does the crow calculate? Not with numbers. Animals that waste less energy raise more young, and each one learns from trying. So the behaviour **fits** the calculation.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'hoehe', H: 5 },
      text: {
        de: 'Solche Abwägungen trifft jedes Tier: Wie lange bleibt eine Biene auf einer Blüte? Wann lohnt sich der Weg zum nächsten Busch? Biologen nennen das **optimale Nahrungssuche**.\n\n**Zum Ausprobieren:** In Städten lassen Krähen Walnüsse auf die Straße fallen. Beobachte im Herbst eine Krähe: Wie hoch steigt sie ungefähr? Wirft sie auf Asphalt oder auf Gras?',
        zh: '每种动物都要这样权衡：蜜蜂在一朵花上停多久？什么时候值得去下一丛灌木？生物学家称之为**最优觅食**。\n\n**动手试试：** 城市里的乌鸦会把核桃摔在马路上。秋天观察一只乌鸦：它大约飞多高？摔在柏油路上还是草地上？',
        en: 'Every animal weighs things up like this: how long does a bee stay on a flower? When is the way to the next bush worth it? Biologists call this **optimal foraging**.\n\n**Try it out:** in towns crows drop walnuts onto the road. Watch a crow in autumn: about how high does it climb? Does it drop onto asphalt or onto grass?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Aus 6 m braucht ein Vogel im Mittel 5 Würfe, aus 10 m nur 3,5. Wo steigt er insgesamt weniger?',
            zh: '从 6 m 平均要摔 5 次，从 10 m 只要 3.5 次。哪种总爬升更少？',
            en: 'From 6 m a bird needs 5 drops on average, from 10 m only 3.5. Where does it climb less in total?'
          },
          options: [{ de: 'aus 10 m', zh: '从 10 m', en: 'from 10 m' }, { de: 'aus 6 m', zh: '从 6 m', en: 'from 6 m' }, { de: 'beides gleich', zh: '两者一样', en: 'both the same' }],
          answer: 1,
          explain: { de: '30 m gegen 35 m.', zh: '30 m 对 35 m。', en: '30 m against 35 m.' }
        },
        {
          q: {
            de: 'Bei jedem Wurf zerbricht die Hälfte der noch heilen Nüsse. Wie viele von 80 sind nach drei Würfen noch heil (Mittelwert)?',
            zh: '每次有一半还完好的坚果会碎。80 个摔三次后平均还剩几个完好？',
            en: 'On every drop half of the nuts still whole break. How many out of 80 are still whole after three drops (mean value)?'
          },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '0', zh: '0', en: '0' }, { de: '40', zh: '40', en: '40' }],
          answer: 0,
          explain: { de: '80 → 40 → 20 → 10.', zh: '80 → 40 → 20 → 10。', en: '80 → 40 → 20 → 10.' }
        },
        {
          q: {
            de: 'Auf weichem Sand zerbricht eine Schnecke viel seltener als auf Fels. Was ist für die Krähe vernünftig?',
            zh: '在软沙上，螺比在岩石上难碎得多。乌鸦怎样做才合理？',
            en: 'On soft sand a whelk breaks much more rarely than on rock. What is sensible for the crow?'
          },
          options: [
            { de: 'über Sand nur halb so hoch steigen', zh: '在沙地上只飞一半高', en: 'climb only half as high over sand' },
            { de: 'ganz auf Schnecken verzichten', zh: '完全不吃螺', en: 'give up whelks altogether' },
            { de: 'zum Felsen fliegen', zh: '飞到岩石那里去', en: 'fly to the rock' }
          ],
          answer: 2,
          explain: { de: 'Ein kurzer Umweg spart viele Aufstiege.', zh: '绕一点路，可以省去许多次上升。', en: 'A short detour saves many climbs.' }
        },
        {
          q: { de: 'Was zeigt der Vergleich von Rechnung und Beobachtung?', zh: '计算与观察的比较说明了什么？', en: 'What does the comparison of calculation and observation show?' },
          options: [
            { de: 'Krähen können Kurven zeichnen.', zh: '乌鸦会画曲线。', en: 'Crows can draw curves.' },
            { de: 'Die beobachtete Höhe liegt nahe der sparsamsten.', zh: '观察到的高度接近最省力的高度。', en: 'The observed height is close to the most economical one.' },
            { de: 'Krähen machen nie Fehler.', zh: '乌鸦从不出错。', en: 'Crows never make mistakes.' }
          ],
          answer: 1,
          explain: { de: '5,2 m beobachtet, rund 5 m berechnet.', zh: '观察 5.2 m，计算约 5 m。', en: '5.2 m observed, about 5 m calculated.' }
        }
      ]
    }
  ]
});
