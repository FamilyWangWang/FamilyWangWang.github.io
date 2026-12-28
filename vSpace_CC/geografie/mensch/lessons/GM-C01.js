/* GM-C01 · Stausee: Strom aus dem Tal / 水库：来自山谷的电 / Reservoir: electricity from the valley */
Lab.lesson({
  id: 'GM-C01',
  requires: [{ src: 'sims/stausee3d.js', module: true }],
  sim: () => Sims.stausee3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'strom', hoehe: 0, fluss: 100, reset: true, hide: true, locked: ['hoehe', 'fluss'] },
      text: {
        de: 'Ein Tal, ein Fluss, vier Dörfer. An der engsten Stelle steht eine neue **Staumauer**, über 100 m hoch. Noch ist das Tal trocken.\n\nDahinter soll ein [[stausee]] entstehen. Er kann Strom liefern, Hochwasser abfangen und Wasser für trockene Monate speichern.',
        zh: '一条山谷，一条河，四个村庄。最窄的地方新建了一座**大坝**，高 100 多米。山谷现在还是干的。\n\n大坝后面将形成[[stausee]]。它能发电、拦住洪水，还能为干旱的月份储水。',
        en: 'A valley, a river, four villages. At the narrowest point stands a new **dam**, more than 100 m high. The valley is still dry.\n\nBehind it a [[stausee]] is to form. It can supply electricity, hold back floods and store water for dry months.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strom', hoehe: 50, fluss: 100, hide: true, locked: ['hoehe', 'fluss'] },
      text: {
        de: 'Durch die Turbine fließen 100 m³ Wasser pro Sekunde. Jetzt staut man doppelt so hoch, 100 m statt 50 m. Was wird aus der Leistung?',
        zh: '每秒有 100 m³ 水流过水轮机。现在蓄水高度增加一倍，从 50 m 到 100 m。功率怎么变？',
        en: '100 m³ of water flow through the turbine per second. Now the water is dammed twice as high, 100 m instead of 50 m. What happens to the power?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie verdoppelt sich.', zh: '变成两倍。', en: 'It doubles.' },
        { de: 'Sie vervierfacht sich.', zh: '变成四倍。', en: 'It becomes four times as great.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'strom', hoehe: 0, fluss: 100, reset: true },
      text: {
        de: 'Staue zuerst auf **50 m**, dann auf **100 m** und schicke 100 m³/s durch die Turbine. Danach versuche bei 100 m **200 m³/s**.',
        zh: '先蓄到 **50 m**，再到 **100 m**，让 100 m³/s 流过水轮机。然后在 100 m 时试试 **200 m³/s**。',
        en: 'First dam to **50 m**, then to **100 m** and send 100 m³/s through the turbine. Then try **200 m³/s** at 100 m.'
      },
      goal: s => ['50:100', '100:100', '100:200'].every(x => s.seen.includes('p:' + x)),
      done: {
        de: '40, 80 und 160 Megawatt. Doppelte Höhe oder doppelt so viel Wasser: beides verdoppelt die Leistung. 160 MW versorgen ungefähr 350 000 Haushalte, solange das Wasser läuft.',
        zh: '40、80 和 160 兆瓦。高度加倍或水量加倍，功率都会加倍。只要水在流，160 MW 大约能供 35 万户家庭用电。',
        en: '40, 80 and 160 megawatts. Twice the height or twice as much water: both double the power. 160 MW supply roughly 350,000 households as long as the water is flowing.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'strom', hoehe: 0, fluss: 200, reset: true, locked: ['fluss'] },
      text: {
        de: 'Jetzt achte auf die Dörfer. Finde die **größte** Stauhöhe, bei der **höchstens ein** Dorf überflutet wird.',
        zh: '现在注意村庄。找出**最多淹没一个**村庄时的**最大**蓄水高度。',
        en: 'Now watch the villages. Find the **greatest** height at which **at most one** village is flooded.'
      },
      goal: s => s.hoehe === 25 && s.seen.includes('p:50:200'),
      done: {
        de: 'Bei 25 m ist es ein Dorf, bei 50 m sind es schon zwei, bei 100 m alle vier. Mit 25 m bekommt man aber nur 40 MW statt 160. Die beste Lösung kann niemand einfach ausrechnen: Es ist eine Abwägung zwischen Strom und Heimat.',
        zh: '25 m 时淹一个村，50 m 时已经两个，100 m 时四个全淹。可是 25 m 只有 40 MW，而不是 160。没有人能简单算出最好的方案：要在电力和家园之间权衡。',
        en: 'At 25 m it is one village, at 50 m already two, at 100 m all four. But with 25 m you get only 40 MW instead of 160. Nobody can simply calculate the best solution: it is a matter of weighing electricity against people’s homes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schlamm', jahre: 0, hide: true, locked: ['jahre'] },
      text: {
        de: 'Der Fluss bringt ständig Sand und Schlamm mit. Im stillen See sinken sie ab. Was bedeutet das für den Stausee?',
        zh: '河水不断带来沙子和泥。在平静的湖里，它们会沉下来。这对水库意味着什么？',
        en: 'The river constantly brings sand and mud. In the still lake they sink. What does that mean for the reservoir?'
      },
      options: [
        { de: 'Er wird langsam kleiner.', zh: '它的容量慢慢变小。', en: 'It slowly gets smaller.' },
        { de: 'Er wird immer tiefer.', zh: '它越来越深。', en: 'It gets deeper and deeper.' },
        { de: 'Nichts, die Turbine saugt alles ab.', zh: '没有影响，水轮机会把泥沙全部吸走。', en: 'Nothing, the turbine sucks it all out.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schlamm', jahre: 0, reset: true },
      text: {
        de: 'Verfolge den Stausee über **200 Jahre**. Wann ist er zur **Hälfte** gefüllt?',
        zh: '跟踪水库 **200 年**。什么时候有**一半**被填满？',
        en: 'Follow the reservoir over **200 years**. When is it **half** full of mud?'
      },
      goal: s => s.seen.includes('t:200') && s.seen.includes('t:100'),
      done: {
        de: 'Nach 100 Jahren, und nach 200 Jahren ist er voller Schlamm. Unterhalb der Mauer fehlt dieser Schlamm dann: Der Fluss gräbt sich tiefer ein, Strände und Felder an der Mündung bekommen keinen Nachschub. Am Nil war das nach dem Bau des Assuan-Staudamms gut zu sehen.',
        zh: '100 年时填满一半，200 年时全是泥沙。而大坝下游却缺少这些泥沙：河床越冲越深，河口的沙滩和农田得不到补充。尼罗河建成阿斯旺大坝后，这种现象很明显。',
        en: 'After 100 years, and after 200 years it is full of mud. Below the dam this mud is then missing: the river cuts deeper, and beaches and fields at the mouth get no new supply. On the Nile this was plain to see after the Aswan dam was built.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'strom', hoehe: 100, fluss: 100, locked: ['hoehe', 'fluss'] },
      text: {
        de: 'Wasserkraft braucht keinen Brennstoff und lässt sich in Minuten hochfahren. Dafür verändert sie ein ganzes Tal: Dörfer, Wälder und Felder verschwinden, und Fische können nicht mehr wandern.\n\nFür den Drei-Schluchten-Damm in China, das größte Wasserkraftwerk der Welt, mussten über eine Million Menschen umziehen. Fischtreppen, Schlammspülungen und gerechte Entschädigung können manche Folgen mildern, aber nicht alle.',
        zh: '水电不需要燃料，几分钟就能启动。可是它会改变整条山谷：村庄、森林和农田消失，鱼也无法洄游。\n\n为了建中国的三峡大坝（世界最大的水电站），一百多万人搬了家。鱼道、排沙和公平的补偿可以减轻一部分影响，但不是全部。',
        en: 'Hydropower needs no fuel and can be started up within minutes. In return it changes a whole valley: villages, forests and fields disappear, and fish can no longer migrate.\n\nFor the Three Gorges Dam in China, the largest hydroelectric power station in the world, more than one million people had to move. Fish ladders, flushing out mud and fair compensation can soften some of the consequences, but not all.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Kraftwerk hat 60 m Stauhöhe und 80 MW. Der Wasserstand sinkt auf 30 m, die Wassermenge bleibt. Wie groß ist die Leistung?',
            zh: '一座水电站蓄水高 60 m，功率 80 MW。水位降到 30 m，流量不变。功率是多少？',
            en: 'A power station has 60 m of water and 80 MW. The water level drops to 30 m, the flow stays the same. What is the power?'
          },
          options: [{ de: '20 MW', zh: '20 MW', en: '20 MW' }, { de: '80 MW', zh: '80 MW', en: '80 MW' }, { de: '40 MW', zh: '40 MW', en: '40 MW' }],
          answer: 2,
          explain: { de: 'Halbe Höhe, halbe Leistung.', zh: '高度减半，功率减半。', en: 'Half the height, half the power.' }
        },
        {
          q: { de: 'Warum setzt sich Schlamm gerade im Stausee ab?', zh: '为什么泥沙偏偏在水库里沉积？', en: 'Why does mud settle in a reservoir of all places?' },
          options: [
            { de: 'Das Wasser ist dort wärmer.', zh: '那里的水更暖。', en: 'The water is warmer there.' },
            { de: 'Das Wasser fließt dort kaum noch.', zh: '那里的水几乎不流动。', en: 'The water hardly flows there.' },
            { de: 'Die Mauer zieht ihn an.', zh: '大坝吸引泥沙。', en: 'The dam attracts it.' }
          ],
          answer: 1,
          explain: { de: 'Nur schnelles Wasser kann Sand und Schlamm tragen.', zh: '只有流得快的水才能带动泥沙。', en: 'Only fast water can carry sand and mud.' }
        },
        {
          q: { de: 'Was ist ein Vorteil von Stauseen bei Hochwasser?', zh: '发洪水时，水库有什么好处？', en: 'What is an advantage of reservoirs during floods?' },
          options: [
            { de: 'Sie können einen Teil des Wassers zurückhalten.', zh: '能拦住一部分水。', en: 'They can hold back part of the water.' },
            { de: 'Sie machen den Regen schwächer.', zh: '能让雨变小。', en: 'They make the rain weaker.' },
            { de: 'Sie leiten das Wasser schneller weiter.', zh: '让水更快流走。', en: 'They pass the water on faster.' }
          ],
          answer: 0,
          explain: { de: 'Dafür muss vorher Platz im See sein.', zh: '前提是事先留出空间。', en: 'For this there must be room in the lake beforehand.' }
        }
      ]
    }
  ]
});
