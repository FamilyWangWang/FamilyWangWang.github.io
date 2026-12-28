/* D-B06 · Hochwasser / 洪水 / Floods */
Lab.lesson({
  id: 'D-B06',
  requires: [{ src: 'sims/hochwasser3d.js', module: true }],
  sim: () => Sims.hochwasser3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stadt', fluss: 'gerade', becken: false, zeit: 0, hide: true, reset: true, locked: ['fluss', 'becken', 'zeit'] },
      text: {
        de: 'In den Bergen links hat es stark geregnet. Das Wasser sammelt sich im Fluss und kommt als Welle auf die Stadt zu.\n\nWie viel Wasser in jeder Sekunde vorbeifließt, nennt man [[abfluss|Abfluss]]. Normal sind hier 100 m³/s. Ab **500 m³/s** läuft das Wasser über die Ufer in die Stadt.',
        zh: '左边的山区下了大雨。水汇集到河里，像一股波浪向城市涌来。\n\n每秒流过的水量叫[[abfluss]]。这里平时是 100 m³/s。超过 **500 m³/s**，水就会漫过河岸，流进城市。',
        en: 'It has rained heavily in the mountains on the left. The water collects in the river and comes towards the town as a wave.\n\nThe amount of water that flows past every second is called the [[abfluss]]. Here 100 m³/s is normal. Above **500 m³/s** the water runs over the banks into the town.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stadt', fluss: 'gerade', becken: false, zeit: 0, hide: true, locked: ['fluss', 'becken', 'zeit'] },
      text: {
        de: 'Derselbe Regen fällt in zwei Täler. In einem ist der Fluss begradigt, im anderen hat er Schleifen und [[aue|Auen]]. Wo ist der höchste Abfluss in der Stadt **größer**?',
        zh: '两个山谷下了同样的雨。一个山谷的河被裁直，另一个有河弯和[[aue]]。哪座城市的最大流量**更大**？',
        en: 'The same rain falls in two valleys. In one the river has been straightened, in the other it has bends and [[aue]]s. Where is the highest discharge in the town **greater**?'
      },
      options: [
        { de: 'am natürlichen Fluss', zh: '天然河流旁', en: 'at the natural river' },
        { de: 'gleich groß, es ist ja derselbe Regen', zh: '一样大，因为雨量相同', en: 'the same, because it is the same rain' },
        { de: 'am begradigten Fluss', zh: '裁直的河流旁', en: 'at the straightened river' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stadt', fluss: 'gerade', becken: false, zeit: 0, reset: true, locked: ['becken'] },
      text: {
        de: 'Lass die Welle am **begradigten** und am **natürlichen** Fluss durchlaufen, jeweils mindestens 30 Stunden.',
        zh: '让洪水分别流过**裁直的**和**天然的**河流，每次至少 30 小时。',
        en: 'Let the wave pass along the **straightened** and the **natural** river, at least 30 hours each time.'
      },
      goal: s => s.seen.includes('n:gerade:0') && s.seen.includes('n:natur:0'),
      done: {
        de: 'Am geraden Fluss kommt die Welle nach 14 Stunden mit 700 m³/s an, die Stadt wird überflutet. Am natürlichen Fluss braucht sie 22 Stunden und erreicht nur etwa 480 m³/s. Es ist gleich viel Wasser, aber es verteilt sich auf mehr Zeit. Die Auen halten es eine Weile fest.',
        zh: '在裁直的河上，洪峰 14 小时后到达，流量 700 m³/s，城市被淹。在天然河流上要 22 小时，最高只有约 480 m³/s。水量一样多，但分散在更长的时间里。河滩湿地把水暂时留住了。',
        en: 'On the straight river the wave arrives after 14 hours with 700 m³/s, and the town is flooded. On the natural river it needs 22 hours and reaches only about 480 m³/s. It is the same amount of water, but it is spread over more time. The floodplains hold it back for a while.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stadt', fluss: 'gerade', becken: false, zeit: 0, reset: true, locked: ['fluss'] },
      text: {
        de: 'Der Fluss lässt sich nicht überall zurückbauen. Schalte das **Rückhaltebecken** ein und prüfe, ob die Stadt trocken bleibt.',
        zh: '不是所有地方都能把河流恢复原样。打开**滞洪区**，看看城市能不能不被淹。',
        en: 'The river cannot be restored everywhere. Switch on the **retention basin** and check whether the town stays dry.'
      },
      goal: s => s.seen.includes('n:gerade:1'),
      done: {
        de: 'Das Becken nimmt alles auf, was über 450 m³/s hinausgeht. Wenn die Welle vorbei ist, gibt es das Wasser langsam zurück. Darum sinkt der Abfluss danach langsamer. Ist das Becken aber schon voll, hilft es nicht mehr.',
        zh: '滞洪区接收超过 450 m³/s 的那部分水。洪峰过去后，再慢慢把水放回河里，所以之后流量下降得更慢。不过，如果滞洪区已经满了，就帮不上忙了。',
        en: 'The basin takes in everything above 450 m³/s. When the wave has passed, it slowly gives the water back. That is why the discharge falls more slowly afterwards. But if the basin is already full, it no longer helps.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', verz: 0, hide: true, locked: ['verz'] },
      text: {
        de: 'Zwei Flüsse vereinigen sich vor der Stadt. Beide führen eine gleich große Hochwasserwelle. Wann ist es für die Stadt am schlimmsten?',
        zh: '两条河在城市上游汇合，两条河都带来同样大的洪峰。什么时候对城市最糟糕？',
        en: 'Two rivers join above the town. Both carry a flood wave of the same size. When is it worst for the town?'
      },
      options: [
        { de: 'wenn beide Wellen gleichzeitig ankommen', zh: '两个洪峰同时到达', en: 'when both waves arrive at the same time' },
        { de: 'wenn sie nacheinander ankommen', zh: '一个接一个到达', en: 'when they arrive one after the other' },
        { de: 'Das macht keinen Unterschied.', zh: '没有区别。', en: 'It makes no difference.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zwei', verz: 0, reset: true },
      text: {
        de: 'Hier verträgt der Fluss 700 m³/s. Finde die **kleinste** Verspätung von Fluss B, bei der die Stadt trocken bleibt.',
        zh: '这里的河能承受 700 m³/s。找出河流 B **最少**要晚多久，城市才不会被淹。',
        en: 'Here the river can take 700 m³/s. Find the **smallest** delay of river B at which the town stays dry.'
      },
      goal: s => s.verz === 14 && s.seen.includes('v:12'),
      done: {
        de: 'Bei 12 Stunden sind es noch rund 710 m³/s, bei 14 Stunden nur noch 680. Treffen beide Spitzen zusammen, sind es 800. Am Rhein ist genau das ein Problem: Seit er begradigt und ausgebaut ist, läuft seine Welle schneller und kann mit der des Neckars zusammentreffen.',
        zh: '晚 12 小时还有约 710 m³/s，晚 14 小时就只有 680。两个洪峰碰在一起时是 800。莱茵河正有这个问题：河道裁直、改建以后，它的洪峰跑得更快，可能正好与内卡河的洪峰相遇。',
        en: 'At 12 hours it is still about 710 m³/s, at 14 hours only 680. If both peaks meet, it is 800. This is exactly a problem on the Rhine: since it was straightened and rebuilt, its wave runs faster and can meet the wave of the Neckar.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stadt', fluss: 'natur', becken: true, zeit: 22, locked: ['fluss', 'becken', 'zeit'] },
      text: {
        de: 'Gegen Hochwasser hilft vor allem **Platz für Wasser**: Auen, Wälder, unversiegelte Böden und Becken. Deiche schützen den Ort dahinter. Sie schicken das Wasser aber schneller weiter zu den Nachbarn flussabwärts.\n\nGanz verhindern lässt sich Hochwasser nicht. Bei sehr starkem Regen ist jeder Boden irgendwann voll. Darum gehört auch Vorsorge dazu: Warnungen ernst nehmen und nie in überflutete Keller oder Unterführungen gehen.',
        zh: '对付洪水，最重要的是**给水留出空间**：河滩湿地、森林、没有铺水泥的土地和滞洪区。堤坝能保护它后面的地方，却让水更快地流向下游的邻居。\n\n洪水无法完全避免。雨特别大时，再好的土壤也会饱和。所以还要做好准备：认真对待警报，绝不要进入被淹的地下室或地下通道。',
        en: 'What helps most against floods is **room for water**: floodplains, forests, unsealed ground and basins. Dykes protect the place behind them. But they send the water on faster to the neighbours downstream.\n\nFloods cannot be prevented completely. In very heavy rain every soil is full at some point. That is why being prepared matters too: take warnings seriously and never go into flooded cellars or underpasses.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist die Hochwasserwelle am natürlichen Fluss niedriger?', zh: '为什么天然河流的洪峰比较低？', en: 'Why is the flood wave lower on the natural river?' },
          options: [
            { de: 'Dort regnet es weniger.', zh: '那里雨下得少。', en: 'It rains less there.' },
            { de: 'Das Wasser verteilt sich auf längere Zeit.', zh: '水分散在更长的时间里。', en: 'The water is spread over a longer time.' },
            { de: 'Das Wasser verdunstet unterwegs.', zh: '水在路上蒸发了。', en: 'The water evaporates on the way.' }
          ],
          answer: 1,
          explain: {
            de: 'Schleifen und Auen bremsen und speichern. Die Menge bleibt fast gleich.',
            zh: '河弯和湿地减慢并储存水，总量几乎不变。',
            en: 'Bends and floodplains slow and store the water. The amount stays almost the same.'
          }
        },
        {
          q: {
            de: 'Eine Wiese wird zum Parkplatz mit Asphalt. Was passiert bei Regen?',
            zh: '一片草地被改成了柏油停车场。下雨时会怎样？',
            en: 'A meadow is turned into a car park with asphalt. What happens when it rains?'
          },
          options: [
            { de: 'Mehr Wasser versickert im Boden.', zh: '更多水渗入地下。', en: 'More water seeps into the ground.' },
            { de: 'Es ändert sich nichts.', zh: '没有变化。', en: 'Nothing changes.' },
            { de: 'Mehr Wasser fließt schnell in den Bach.', zh: '更多水很快流进小溪。', en: 'More water runs quickly into the stream.' }
          ],
          answer: 2,
          explain: {
            de: 'Asphalt lässt nichts versickern. Der Bach steigt schneller und höher.',
            zh: '柏油不让水渗下去，小溪涨得更快、更高。',
            en: 'Asphalt lets nothing seep in. The stream rises faster and higher.'
          }
        },
        {
          q: {
            de: 'Ein Dorf erhöht seinen Deich. Was bedeutet das für das nächste Dorf flussabwärts?',
            zh: '一个村庄加高了堤坝。这对下游的下一个村庄意味着什么？',
            en: 'A village raises its dyke. What does that mean for the next village downstream?'
          },
          options: [
            { de: 'Dort kann das Hochwasser höher werden.', zh: '那里的洪水可能更高。', en: 'The flood there can become higher.' },
            { de: 'Dort ist es jetzt auch sicherer.', zh: '那里也更安全了。', en: 'It is safer there now, too.' },
            { de: 'Dort kommt weniger Wasser an.', zh: '到那里的水更少。', en: 'Less water arrives there.' }
          ],
          answer: 0,
          explain: {
            de: 'Wasser, das sich oben nicht ausbreiten darf, fließt weiter nach unten.',
            zh: '在上游不能散开的水，会继续流向下游。',
            en: 'Water that is not allowed to spread upstream flows on downstream.'
          }
        }
      ]
    }
  ]
});
