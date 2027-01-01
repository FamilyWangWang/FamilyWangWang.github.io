/* X-B05 · Geysir: Warum spuckt er immer wieder? / 间歇泉：为什么一次又一次地喷发？ / Geyser: why does it keep erupting? */
Lab.lesson({
  id: 'X-B05',
  requires: [{ src: 'sims/geysir3d.js', module: true }],
  sim: () => Sims.geysir3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'siede', t: 0, locked: ['t'] },
      text: {
        de: 'Ein **Geysir** ist eine heiße Quelle, die alle paar Minuten oder Stunden eine Fontäne in die Luft schießt. Dazwischen ist es ruhig.\n\nIm Modell siehst du einen Schnitt: ein enges, tiefes Rohr voller Wasser, darunter heißes Gestein. Oben am Rohr siedet Wasser auf Meereshöhe bei rund **100 °C**.',
        zh: '**间歇泉**是一种热泉，每隔几分钟或几小时就向空中喷出水柱，其余时间很平静。\n\n模型是一个剖面：一根又细又深、装满水的管道，下面是灼热的岩石。在管口，水在约 **100 °C** 沸腾（按海平面的气压）。',
        en: 'A **geyser** is a hot spring that shoots a fountain into the air every few minutes or hours. In between it is quiet.\n\nIn the model you see a section: a narrow, deep pipe full of water, below it hot rock. At the top of the pipe water boils at about **100 °C** at sea level.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'siede', t: 20, hide: true, locked: ['t'] },
      text: {
        de: '20 m tiefer lastet das ganze Wasser darüber auf dem Wasser im Rohr. Bei welcher Temperatur siedet es **dort**?',
        zh: '再往下 20 m，管里的水承受着上面所有水的重量。**那里**的水在多少度沸腾？',
        en: '20 m further down, all the water above weighs on the water in the pipe. At which temperature does it boil **there**?'
      },
      options: [
        { de: 'auch bei 100 °C', zh: '也是 100 °C', en: 'also at 100 °C' },
        { de: 'bei etwa 85 °C', zh: '约 85 °C', en: 'at about 85 °C' },
        { de: 'bei etwa 134 °C', zh: '约 134 °C', en: 'at about 134 °C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'siede', t: 0, reset: true },
      text: { de: 'Geh Schritt für Schritt bis in **40 m** Tiefe.', zh: '一步一步下到 **40 m** 深。', en: 'Go down step by step to a depth of **40 m**.' },
      goal: s => s.seen.includes('t:20') && s.seen.includes('t:40'),
      done: {
        de: 'Je 10 m Wasser steigt der **Druck** um etwa 1 bar. Hoher Druck hält die Dampfblasen klein, das Wasser muss heißer werden, bevor es sieden kann: 120 °C in 10 m Tiefe, 152 °C in 40 m.\n\nUnten im Rohr kann das Wasser also viel heißer als 100 °C sein und trotzdem **flüssig** bleiben. Ein Dampfkochtopf nutzt dasselbe.',
        zh: '每 10 m 水，**压强**约增加 1 bar。压强大，气泡就长不大，水必须更热才能沸腾：10 m 深处 120 °C，40 m 深处 152 °C。\n\n所以管底的水可以远高于 100 °C 却仍是**液体**。高压锅用的也是这个道理。',
        en: 'For every 10 m of water the **pressure** rises by about 1 bar. High pressure keeps the bubbles of steam small, the water has to get hotter before it can boil: 120 °C at a depth of 10 m, 152 °C at 40 m.\n\nSo down in the pipe the water can be much hotter than 100 °C and still stay **liquid**. A pressure cooker uses the same thing.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kipp', v: 0, hide: true, locked: ['v'] },
      text: {
        de: 'In 20 m Tiefe hat das Wasser jetzt **131 °C**, knapp unter dem Siedepunkt von 133,5 °C. Aufsteigende Blasen schieben oben **3 m Wasser** aus dem Rohr. Was geschieht unten?',
        zh: '20 m 深处的水现在有 **131 °C**，略低于沸点 133.5 °C。上升的气泡把上面 **3 m 水**挤出了管口。下面会发生什么？',
        en: 'At a depth of 20 m the water now has **131 °C**, just below the boiling point of 133.5 °C. Rising bubbles push **3 m of water** out of the pipe at the top. What happens below?'
      },
      options: [
        { de: 'Das Wasser kühlt sofort ab.', zh: '水马上变凉。', en: 'The water cools down at once.' },
        { de: 'Es siedet plötzlich, ohne heißer zu werden.', zh: '水不用变热就突然沸腾。', en: 'It suddenly boils without getting hotter.' },
        { de: 'Nichts, die Temperatur ist ja gleich geblieben.', zh: '什么也不发生，因为温度没变。', en: 'Nothing, for the temperature has stayed the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kipp', v: 0, reset: true },
      text: {
        de: 'Drücke Meter für Meter Wasser hinaus, bis der Geysir **ausbricht**.',
        zh: '一米一米地把水挤出去，直到间歇泉**喷发**。',
        en: 'Push out water metre by metre until the geyser **erupts**.'
      },
      goal: s => s.seen.some(x => x === 'v:3' || x === 'v:4' || x === 'v:5' || x === 'v:6'),
      done: {
        de: 'Weniger Wasser darüber heißt weniger Druck, und der Siedepunkt sinkt: nach 3 m auf 130 °C. Das Wasser ist plötzlich **zu heiß** für den Druck und wird zu Dampf. Dampf braucht viel mehr Platz und schleudert weiteres Wasser hinaus. Dadurch sinkt der Druck noch mehr: eine **Kettenreaktion**.',
        zh: '上面的水少了，压强就小，沸点随之下降：挤出 3 m 后降到 130 °C。水一下子对这个压强来说**太热**了，变成蒸汽。蒸汽占的地方大得多，把更多的水甩出去，压强又进一步下降：这是一场**连锁反应**。',
        en: 'Less water above means less pressure, and the boiling point sinks: after 3 m to 130 °C. Suddenly the water is **too hot** for the pressure and turns to steam. Steam needs much more room and hurls out more water. This lowers the pressure even more: a **chain reaction**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'takt', l: 'kurz', hide: true, locked: ['l'] },
      text: {
        de: 'Der Geysir Old Faithful in den USA bricht manchmal nur kurz aus, manchmal länger. Nach welchem Ausbruch muss man **länger** auf den nächsten warten?',
        zh: '美国的老忠实间歇泉有时只喷一小会儿，有时喷得久。哪种喷发之后要等**更久**？',
        en: 'The geyser Old Faithful in the USA sometimes erupts only briefly, sometimes for longer. After which eruption do you have to wait **longer** for the next one?'
      },
      options: [
        { de: 'nach einem langen', zh: '长时间的喷发之后', en: 'after a long one' },
        { de: 'nach einem kurzen', zh: '短时间的喷发之后', en: 'after a short one' },
        { de: 'Es macht keinen Unterschied.', zh: '没有区别。', en: 'It makes no difference.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'takt', l: 'kurz', reset: true },
      text: {
        de: 'Vergleiche die Wartezeit nach einem **kurzen** und einem **langen** Ausbruch.',
        zh: '比较**短**喷发和**长**喷发之后的等待时间。',
        en: 'Compare the waiting time after a **short** and a **long** eruption.'
      },
      goal: s => s.seen.includes('l:kurz') && s.seen.includes('l:lang'),
      done: {
        de: 'Typisch waren 2020 rund 68 Minuten nach kurzen und 94 Minuten nach langen Ausbrüchen, auf etwa 10 Minuten genau. Ein langer Ausbruch leert das Rohr stärker und nimmt mehr Wärme mit. Danach muss mehr Wasser nachlaufen und **neu aufgeheizt** werden.\n\nSo können Ranger den nächsten Ausbruch vorhersagen.',
        zh: '2020 年的典型值是：短喷发后约 68 分钟，长喷发后约 94 分钟，误差约 10 分钟。长喷发把管道排得更空，带走的热也更多，之后要流入更多的水并**重新加热**。\n\n公园管理员就这样预报下一次喷发。',
        en: 'In 2020 typical values were about 68 minutes after short and 94 minutes after long eruptions, to within about 10 minutes. A long eruption empties the pipe more and takes more heat with it. Afterwards more water has to flow in and be **heated again**.\n\nIn this way rangers can predict the next eruption.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kipp', v: 4 },
      text: {
        de: 'Geysire sind selten. Nötig sind viel Wärme, viel Wasser **und** ein enges, dichtes Rohr. In einer weiten heißen Quelle steigt das heiße Wasser einfach auf und kühlt oben ab, es kommt nie zum Ausbruch.\n\nIn **Andernach** am Rhein steht ein besonderer Geysir: Sein Wasser ist **kalt**. Dort treibt Kohlendioxid aus der Tiefe die bis zu 60 m hohe Fontäne, ähnlich wie bei einer geschüttelten Sprudelflasche.',
        zh: '间歇泉很少见。它需要大量的热、大量的水，**还有**又细又密实的管道。在宽敞的热泉里，热水直接升上来，在表面冷却，永远不会喷发。\n\n莱茵河畔的**安德纳赫**有一个特别的间歇泉：它的水是**冷的**。来自深处的二氧化碳推动水柱，最高达 60 m，就像摇过的汽水瓶。',
        en: 'Geysers are rare. They need much heat, much water **and** a narrow, tight pipe. In a wide hot spring the hot water simply rises and cools at the top, and an eruption never comes about.\n\nIn **Andernach** on the Rhine there is a special geyser: its water is **cold**. There carbon dioxide from the deep drives the fountain, up to 60 m high, similar to a shaken bottle of fizzy water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In 10 m Tiefe siedet Wasser bei 120 °C. Dort hat es gerade 110 °C. Was ist es?',
            zh: '10 m 深处水的沸点是 120 °C。那里的水现在是 110 °C。它处于什么状态？',
            en: 'At a depth of 10 m water boils at 120 °C. Right now it has 110 °C there. What is it?'
          },
          options: [{ de: 'flüssig', zh: '液体', en: 'liquid' }, { de: 'Dampf', zh: '蒸汽', en: 'steam' }, { de: 'halb Eis, halb Wasser', zh: '一半冰一半水', en: 'half ice, half water' }],
          answer: 0,
          explain: { de: '110 °C liegt unter dem Siedepunkt für diese Tiefe.', zh: '110 °C 低于这个深度的沸点。', en: '110 °C is below the boiling point for this depth.' }
        },
        {
          q: { de: 'Was löst den Ausbruch aus?', zh: '是什么引发了喷发？', en: 'What triggers the eruption?' },
          options: [
            { de: 'Das Wasser unten wird plötzlich kälter.', zh: '下面的水突然变冷。', en: 'The water below suddenly gets colder.' },
            { de: 'Der Mond zieht am Wasser.', zh: '月亮吸引水。', en: 'The moon pulls at the water.' },
            {
              de: 'Der Druck in der Tiefe sinkt, weil oben Wasser fehlt.',
              zh: '上面的水少了，深处的压强下降。',
              en: 'The pressure in the deep falls because water is missing at the top.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Mit dem Druck sinkt der Siedepunkt unter die Temperatur des Wassers.',
            zh: '压强下降，沸点就降到水温以下。',
            en: 'With the pressure the boiling point falls below the temperature of the water.'
          }
        },
        {
          q: {
            de: 'Auf der Zugspitze ist der Luftdruck kleiner als am Meer. Wasser im offenen Topf siedet dort …',
            zh: '楚格峰上的气压比海边低。那里敞口锅里的水……',
            en: 'On the Zugspitze the air pressure is lower than at the sea. Water in an open pot boils there …'
          },
          options: [
            { de: 'bei mehr als 100 °C.', zh: '在 100 °C 以上沸腾。', en: 'at more than 100 °C.' },
            { de: 'bei weniger als 100 °C.', zh: '在 100 °C 以下沸腾。', en: 'at less than 100 °C.' },
            { de: 'nie.', zh: '永远不沸腾。', en: 'never.' }
          ],
          answer: 1,
          explain: { de: 'Weniger Druck, niedrigerer Siedepunkt: dort rund 90 °C.', zh: '压强越小，沸点越低：那里约 90 °C。', en: 'Less pressure, lower boiling point: there about 90 °C.' }
        },
        {
          q: {
            de: 'Jemand wirft Steine und Münzen in das Rohr eines Geysirs, bis es verstopft ist. Was droht?',
            zh: '有人往间歇泉的管道里扔石头和硬币，直到堵住。会怎样？',
            en: 'Someone throws stones and coins into the pipe of a geyser until it is blocked. What threatens?'
          },
          options: [
            { de: 'Er bricht danach jede Minute aus.', zh: '之后每分钟都喷发。', en: 'After that it erupts every minute.' },
            { de: 'Er kann für immer verstummen.', zh: '它可能永远不再喷发。', en: 'It may fall silent for ever.' },
            { de: 'Das Wasser wird giftig.', zh: '水会变得有毒。', en: 'The water becomes poisonous.' }
          ],
          answer: 1,
          explain: {
            de: 'Das enge Rohr ist der empfindlichste Teil. Mehrere heiße Quellen sind so schon zerstört worden.',
            zh: '细管道是最脆弱的部分。已有好几处热泉就这样被毁掉了。',
            en: 'The narrow pipe is the most delicate part. Several hot springs have been destroyed in this way.'
          }
        }
      ]
    }
  ]
});
