/* HA-B05 · Die Fußbodenheizung der Römer / 罗马人的地暖 / The underfloor heating of the Romans */
Lab.lesson({
  id: 'HA-B05',
  requires: [{ src: 'sims/hypo3d.js', module: true }],
  sim: () => Sims.hypo3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'feuer', d: '30', h: 0, reset: true, locked: ['d', 'h'] },
      text: {
        de: 'Ein warmer Raum ohne Rauch, und das vor 2000 Jahren: Der Boden steht auf vielen kleinen **Pfeilern**. Draußen brennt ein Feuer. Sein heißes Gas zieht unter dem Boden hindurch und in den Wänden durch Hohlziegel nach oben.\n\nDie Römer nannten das **Hypokaustum**, „von unten geheizt“.',
        zh: '两千年前就有温暖又没有烟的房间：地板架在许多小**砖柱**上。外面烧着火，热烟气从地板下面穿过，再沿墙里的空心砖升上去。\n\n罗马人把它叫做 **hypocaustum**，意思是“从下面加热”。',
        en: 'A warm room without smoke, 2000 years ago: the floor stands on many small **pillars**. Outside burns a fire. Its hot gas passes under the floor and rises inside the walls through hollow tiles.\n\nThe Romans called this a **hypocaust**, "heated from below".'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'feuer', d: '10', h: 0, hide: true, locked: ['d', 'h'] },
      text: {
        de: 'Ein Boden ist 10 cm dick, ein anderer 50 cm, beide aus dem gleichen Material. Unter beiden brennt das gleiche Feuer. Welcher ist nach **10 Stunden** oben wärmer?',
        zh: '一块地板厚 10 cm，另一块厚 50 cm，材料相同，下面烧同样的火。**10 小时**后，哪一块表面更热？',
        en: 'One floor is 10 cm thick, another 50 cm, both of the same material. The same fire burns under both. Which is warmer on top after **10 hours**?'
      },
      options: [{ de: 'der dicke', zh: '厚的', en: 'the thick one' }, { de: 'der dünne', zh: '薄的', en: 'the thin one' }, { de: 'beide gleich', zh: '一样热', en: 'both the same' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'feuer', d: '30', h: 0, reset: true },
      text: {
        de: 'Vergleiche alle drei Böden nach genau **10 Stunden** Feuer.',
        zh: '比较三种地板正好烧火 **10 小时**后的温度。',
        en: 'Compare all three floors after exactly **10 hours** of fire.'
      },
      goal: s => ['f:10:10', 'f:30:10', 'f:50:10'].every(x => s.seen.includes(x)),
      done: {
        de: '32, 23 und 20 °C. Der dicke Boden braucht fünfmal so lange wie der dünne, denn fünfmal so viel Stein muss warm werden. Warum bauten die Römer manche Böden dann 20 cm dick, zum Beispiel auf der Saalburg?',
        zh: '32、23 和 20 °C。厚地板需要的时间是薄地板的五倍，因为要加热的石料是五倍。那罗马人为什么把有些地板做到 20 cm 厚呢，比如在萨尔堡？',
        en: '32, 23 and 20 °C. The thick floor takes five times as long as the thin one, since five times as much stone has to warm up. Why then did the Romans make some floors 20 cm thick, for example at the Saalburg?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'nacht', d: '10', h: 0, hide: true, locked: ['d', 'h'] },
      text: {
        de: 'Alle Böden sind jetzt **35 °C** warm. Am Abend geht das Feuer aus. Welcher Boden ist am Morgen noch am wärmsten?',
        zh: '现在所有地板都是 **35 °C**。晚上火熄了。早上哪块地板最热？',
        en: 'All floors are now at **35 °C**. In the evening the fire goes out. Which floor is still warmest in the morning?'
      },
      options: [{ de: 'der dünne', zh: '薄的', en: 'the thin one' }, { de: 'der mittlere', zh: '中等的', en: 'the medium one' }, { de: 'der dicke', zh: '厚的', en: 'the thick one' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'nacht', d: '30', h: 0, reset: true },
      text: {
        de: 'Lies für alle drei Böden ab, wie warm sie nach **10 Stunden** ohne Feuer sind.',
        zh: '读出三种地板熄火 **10 小时**后的温度。',
        en: 'Read off for all three floors how warm they are after **10 hours** without fire.'
      },
      goal: s => ['n:10:10', 'n:30:10', 'n:50:10'].every(x => s.seen.includes(x)),
      done: {
        de: '15, 24 und 27 °C. Der dicke Boden ist ein **Wärmespeicher**. Eine Therme heizte man an und ließ sie dann wochenlang nicht mehr kalt werden. Für ein Zimmer, das nur ab und zu gebraucht wird, wäre so ein Boden unpraktisch.',
        zh: '15、24 和 27 °C。厚地板是个**蓄热体**。罗马浴场烧热以后，会连续几个星期不让它冷下来。如果房间只是偶尔用用，这种地板就不合适了。',
        en: '15, 24 and 27 °C. The thick floor is a **heat store**. Baths were heated up and then not allowed to get cold for weeks. For a room used only now and then such a floor would be impractical.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'holz', a: 12, hide: true, locked: ['a'] },
      text: {
        de: 'Drinnen sollen es 22 °C sein. Draußen sind es statt **12 °C** nur noch **2 °C**. Wie viel mehr Holz braucht der Raum im Modell?',
        zh: '室内要保持 22 °C。室外从 **12 °C** 降到 **2 °C**。模型里的房间需要多少木柴？',
        en: 'Inside it should be 22 °C. Outside it is only **2 °C** instead of **12 °C**. How much more wood does the room in the model need?'
      },
      options: [
        { de: 'doppelt so viel', zh: '两倍', en: 'twice as much' },
        { de: 'sechsmal so viel', zh: '六倍', en: 'six times as much' },
        { de: 'gleich viel', zh: '一样多', en: 'the same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'holz', a: 12, reset: true },
      text: { de: 'Vergleiche **12 °C** mit **2 °C**.', zh: '比较 **12 °C** 和 **2 °C**。', en: 'Compare **12 °C** with **2 °C**.' },
      goal: s => s.seen.includes('a:12') && s.seen.includes('a:2'),
      done: {
        de: '36 kg und 72 kg am Tag für einen einzigen Raum. Es kommt auf den **Unterschied** zwischen innen und außen an: 10 Grad oder 20 Grad. Diese Mengen sind aus einem Modell gerechnet. Sicher ist: Eine Therme verschlang ganze Wagenladungen Holz.',
        zh: '一个房间每天 36 kg 和 72 kg。关键是室内外的**温差**：10 度还是 20 度。这些数字是用模型算出来的。可以肯定的是：一座浴场要吞掉一车又一车的木柴。',
        en: '36 kg and 72 kg a day for a single room. What counts is the **difference** between inside and outside: 10 degrees or 20 degrees. These amounts are calculated from a model. What is certain: baths swallowed whole cartloads of wood.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'feuer', d: '30', h: 24 },
      text: {
        de: 'Reste solcher Heizungen findet man auch in Deutschland, etwa in Trier, Xanten und auf der **Saalburg** im Taunus. Dort heizte man 1951 einen nachgebauten Raum, um die Technik zu prüfen.\n\nWarme Böden hatten vor allem Bäder, Villen und Kastelle. In einer gewöhnlichen Mietwohnung in Rom stand höchstens ein Becken mit glühender Holzkohle.',
        zh: '德国也能找到这种地暖的遗迹，比如特里尔、克桑滕和陶努斯山的**萨尔堡**。1951 年，人们在那里给一间复原的房间烧火供暖，来检验这项技术。\n\n有暖地板的主要是浴场、别墅和军营。罗马城的普通出租屋里，顶多有一盆烧红的木炭。',
        en: 'Remains of such heating are found in Germany too, for example in Trier, Xanten and at the **Saalburg** in the Taunus hills. There a rebuilt room was heated in 1951 to test the technique.\n\nWarm floors were found above all in baths, villas and forts. In an ordinary rented flat in Rome there was at most a basin of glowing charcoal.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum steht der Boden auf Pfeilern?', zh: '地板为什么架在柱子上？', en: 'Why does the floor stand on pillars?' },
          options: [
            { de: 'Damit heißes Gas darunter hindurchziehen kann.', zh: '让热气能从下面穿过。', en: 'So that hot gas can pass underneath.' },
            { de: 'Damit Hochwasser nicht in den Raum läuft.', zh: '防止洪水进屋。', en: 'So that floods do not run into the room.' },
            { de: 'Damit man darunter schlafen kann.', zh: '为了能在下面睡觉。', en: 'So that people can sleep underneath.' }
          ],
          answer: 0,
          explain: { de: 'Der Rauch kommt gar nicht erst in den Raum.', zh: '烟根本不会进房间。', en: 'The smoke does not even enter the room.' }
        },
        {
          q: { de: 'Welcher Nachteil gehört zu einem dicken Steinboden?', zh: '厚石地板有什么缺点？', en: 'Which disadvantage goes with a thick stone floor?' },
          options: [
            { de: 'Er kühlt sehr schnell aus.', zh: '冷却得很快。', en: 'It cools down very quickly.' },
            { de: 'Er lässt Rauch in den Raum.', zh: '会让烟进屋。', en: 'It lets smoke into the room.' },
            { de: 'Es dauert lange, bis er warm ist.', zh: '要很久才热起来。', en: 'It takes a long time to get warm.' }
          ],
          answer: 2,
          explain: { de: 'Dafür bleibt er lange warm.', zh: '不过它也能长时间保温。', en: 'In return it stays warm for long.' }
        },
        {
          q: {
            de: 'Drinnen 20 °C, draußen 10 °C: 30 kg Holz am Tag. Wie viel bei −10 °C draußen, wenn der Bedarf mit dem Temperaturunterschied wächst?',
            zh: '室内 20 °C、室外 10 °C：每天 30 kg 木柴。用量与温差成正比，室外 −10 °C 时要多少？',
            en: 'Inside 20 °C, outside 10 °C: 30 kg of wood a day. How much at −10 °C outside if the need grows with the temperature difference?'
          },
          options: [{ de: '60 kg', zh: '60 kg', en: '60 kg' }, { de: '90 kg', zh: '90 kg', en: '90 kg' }, { de: '30 kg', zh: '30 kg', en: '30 kg' }],
          answer: 1,
          explain: { de: '30 Grad Unterschied statt 10: dreimal so viel.', zh: '温差从 10 度变成 30 度：三倍。', en: '30 degrees of difference instead of 10: three times as much.' }
        }
      ]
    }
  ]
});
