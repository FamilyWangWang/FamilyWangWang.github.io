/* HA-B04 · Der Limes: eine Nachricht aus Feuer / 罗马界墙：用火光传消息 / The Limes: a message made of fire */
Lab.lesson({
  id: 'HA-B04',
  requires: [{ src: 'sims/limes3d.js', module: true }],
  sim: () => Sims.limes3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'sicht', huegel: 0, oben: false, reset: true, locked: ['huegel', 'oben'] },
      text: {
        de: 'Der **Limes** war die Grenze des Römischen Reichs. In Deutschland zog er sich 550 km weit vom Rhein bis zur Donau: ein Zaun aus Baumstämmen, später streckenweise eine Mauer, und dahinter rund **900 Wachtürme**.\n\nWas konnten ein paar Soldaten auf einem Turm ausrichten? Sie konnten Alarm geben.',
        zh: '**界墙**（Limes）是罗马帝国的边界。在德国，它从莱茵河延伸到多瑙河，长 550 km：先是木桩围栏，后来有些地段是石墙，后面约有 **900 座瞭望塔**。\n\n塔上的几个士兵能做什么？他们能报警。',
        en: 'The **Limes** was the border of the Roman Empire. In Germany it ran for 550 km from the Rhine to the Danube: a fence of tree trunks, later in places a wall, and behind it about **900 watchtowers**.\n\nWhat could a few soldiers on a tower do? They could raise the alarm.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'sicht', huegel: 12, oben: false, hide: true, locked: ['huegel', 'oben'] },
      text: {
        de: 'Zwei Türme stehen gleich hoch im Tal. Die Wächter schauen aus **8 m** Höhe. Genau dazwischen liegt ein **12 m** hoher Hügel. Kann der eine die Fackel des anderen sehen?',
        zh: '两座塔立在同一高度的平地上，哨兵的眼睛在 **8 m** 高处。正中间有一座 **12 m** 高的小山。一边能看见另一边的火把吗？',
        en: 'Two towers stand on equally low ground. The guards look out from a height of **8 m**. Exactly between them lies a hill **12 m** high. Can one see the torch of the other?'
      },
      options: [
        { de: 'ja, Licht biegt sich um den Hügel', zh: '能，光会绕过小山', en: 'yes, light bends around the hill' },
        { de: 'nein, der Hügel ist im Weg', zh: '不能，小山挡住了', en: 'no, the hill is in the way' },
        { de: 'ja, aber nur nachts', zh: '能，但只有夜里', en: 'yes, but only at night' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'sicht', huegel: 0, oben: false, reset: true },
      text: {
        de: 'Lass den Hügel wachsen, bis das Zeichen **nicht mehr** ankommt. Stelle dann einen dritten Turm auf den Hügel.',
        zh: '让小山长高，直到信号**传不到**。然后在山上再建一座塔。',
        en: 'Let the hill grow until the signal **no longer** arrives. Then put a third tower on the hill.'
      },
      goal: s => s.seen.some(x => /^s:(8|12|16|20):0$/.test(x)) && s.seen.some(x => /^s:(8|12|16|20):1$/.test(x)),
      done: {
        de: 'Ab 8 m Hügel ist Schluss: Licht läuft geradeaus. Mit einem Turm oben geht es wieder. Darum stehen die Türme nicht in gleichen Abständen, sondern dort, wo man den nächsten sieht.',
        zh: '小山一到 8 m 就不行了：光沿直线传播。山上加一座塔，又通了。所以瞭望塔的间距并不相等，而是建在看得见下一座塔的地方。',
        en: 'From a hill of 8 m it is over: light travels in a straight line. With a tower on top it works again. That is why the towers do not stand at equal distances but where the next one can be seen.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kette', km: 20, sek: '30', hide: true, locked: ['km', 'sek'] },
      text: {
        de: 'Das Kastell liegt 20 km weit weg. Alle 500 m steht ein Turm, und jeder braucht **30 Sekunden**, um das Zeichen weiterzugeben. Wann kommt es an?',
        zh: '兵营在 20 km 外。每 500 m 一座塔，每座塔要 **30 秒**才能把信号传下去。信号多久到达？',
        en: 'The fort is 20 km away. Every 500 m there is a tower, and each needs **30 seconds** to pass on the signal. When does it arrive?'
      },
      options: [
        { de: 'nach 2 Minuten', zh: '2 分钟后', en: 'after 2 minutes' },
        { de: 'nach 20 Minuten', zh: '20 分钟后', en: 'after 20 minutes' },
        { de: 'nach 2 Stunden', zh: '2 小时后', en: 'after 2 hours' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kette', km: 20, sek: '15', reset: true },
      text: {
        de: 'Bleibe bei 20 km. Vergleiche **30** und **120** Sekunden pro Turm mit dem Reiter.',
        zh: '保持 20 km。比较每座塔 **30** 秒和 **120** 秒，再看看骑手。',
        en: 'Stay at 20 km. Compare **30** and **120** seconds per tower with the rider.'
      },
      goal: s => s.seen.includes('k:20:30') && s.seen.includes('k:20:120'),
      done: {
        de: 'Mit 30 Sekunden siegt das Feuer klar: 20 gegen 60 Minuten. Schläft aber jeder Wächter ein wenig und braucht 120 Sekunden, ist der Reiter schneller. Das Licht selbst ist fast sofort da. **Langsam sind die Menschen.**',
        zh: '每座塔 30 秒时，火光轻松获胜：20 分钟对 60 分钟。可如果每个哨兵都有点打瞌睡，要 120 秒，骑手就更快。光本身几乎瞬间就到，**慢的是人**。',
        en: 'With 30 seconds the fire wins clearly: 20 against 60 minutes. But if every guard dozes a little and needs 120 seconds, the rider is faster. The light itself is there almost at once. **It is the people who are slow.**'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dicht', abst: 400, hide: true, locked: ['abst'] },
      text: {
        de: 'Die Grenze ist 550 km lang. Der Abstand der Türme wird von 400 m auf **800 m** verdoppelt. Wie viele Türme braucht man dann?',
        zh: '边界长 550 km。塔的间距从 400 m 加倍到 **800 m**。需要多少塔？',
        en: 'The border is 550 km long. The distance between the towers is doubled from 400 m to **800 m**. How many towers are needed then?'
      },
      options: [
        { de: 'halb so viele', zh: '一半', en: 'half as many' },
        { de: 'genauso viele', zh: '一样多', en: 'just as many' },
        { de: 'doppelt so viele', zh: '两倍', en: 'twice as many' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'dicht', abst: 1200, reset: true },
      text: {
        de: 'Finde den Abstand, bei dem ungefähr die **900 Türme** herauskommen, die es wirklich gab.',
        zh: '找出间距，使塔的数量接近真实的 **900 座**。',
        en: 'Find the distance that gives about the **900 towers** that really existed.'
      },
      goal: s => s.seen.includes('d:600'),
      done: {
        de: 'Rund 600 m, das ergibt 917 Türme. Bei fünf Soldaten pro Turm sind das über 4500 Mann nur zum Ausschauen. Die eigentlichen Truppen warteten in den Kastellen dahinter.',
        zh: '约 600 m，得到 917 座塔。每塔五名士兵，光是瞭望就要 4500 多人。真正的部队在后面的兵营里待命。',
        en: 'About 600 m, which gives 917 towers. With five soldiers per tower that is more than 4500 men just for looking out. The actual troops waited in the forts behind.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kette', km: 20, sek: '30' },
      text: {
        de: 'Wie genau die Zeichen aussahen, hat niemand aufgeschrieben. Die **Trajanssäule** in Rom zeigt Wachtürme mit langen Fackeln. Dazu kamen wohl Hornsignale, denn bei Nebel sieht man kein Feuer.\n\nDer Limes war auch keine dichte Sperre. Es gab Tore. Händler und Bauern gingen hindurch, wurden kontrolliert und zahlten Zoll.',
        zh: '信号具体是什么样，没人写下来。罗马的**图拉真纪功柱**上刻着伸出长火把的瞭望塔。大概还会吹号，因为有雾时看不见火光。\n\n界墙也不是密不透风的屏障。它有门，商人和农民从这里进出，接受检查，缴纳关税。',
        en: 'Nobody wrote down what exactly the signals looked like. **Trajan’s Column** in Rome shows watchtowers with long torches. Horn signals were probably used too, for in fog no fire can be seen.\n\nThe Limes was not a tight barrier either. There were gates. Traders and farmers went through, were checked and paid customs.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Zeichen läuft über 60 Türme. Jeder braucht 20 Sekunden. Wie lange dauert es?',
            zh: '信号经过 60 座塔，每座用 20 秒。一共多久？',
            en: 'A signal runs over 60 towers. Each needs 20 seconds. How long does it take?'
          },
          options: [{ de: '3 Minuten', zh: '3 分钟', en: '3 minutes' }, { de: '20 Minuten', zh: '20 分钟', en: '20 minutes' }, { de: '80 Minuten', zh: '80 分钟', en: '80 minutes' }],
          answer: 1,
          explain: { de: '60 · 20 s = 1200 s = 20 min', zh: '60 × 20 s = 1200 s = 20 min', en: '60 · 20 s = 1200 s = 20 min' }
        },
        {
          q: { de: 'Was begrenzt das Tempo der Nachricht am meisten?', zh: '什么最限制消息的速度？', en: 'What limits the speed of the message most?' },
          options: [
            { de: 'die Geschwindigkeit des Lichts', zh: '光的速度', en: 'the speed of light' },
            { de: 'die Zeit, die jeder Wächter braucht', zh: '每个哨兵所花的时间', en: 'the time that every guard needs' },
            { de: 'die Höhe der Türme', zh: '塔的高度', en: 'the height of the towers' }
          ],
          answer: 1,
          explain: {
            de: 'Licht schafft 20 km in weniger als einer Tausendstelsekunde.',
            zh: '光走 20 km 用不到千分之一秒。',
            en: 'Light covers 20 km in less than a thousandth of a second.'
          }
        },
        {
          q: { de: 'Warum steht auf einem Hügel oft ein zusätzlicher Turm?', zh: '小山上为什么常常多建一座塔？', en: 'Why is there often an additional tower on a hill?' },
          options: [
            { de: 'Weil Feuer oben heller brennt.', zh: '因为火在高处烧得更亮。', en: 'Because fire burns more brightly high up.' },
            { de: 'Weil er zu den Türmen auf beiden Seiten freie Sicht hat.', zh: '因为从那里能看见两边的塔。', en: 'Because it has a clear view of the towers on both sides.' },
            { de: 'Weil es dort wärmer ist.', zh: '因为那里更暖和。', en: 'Because it is warmer there.' }
          ],
          answer: 1,
          explain: { de: 'Das Zeichen macht dort einen Zwischenhalt.', zh: '信号在那里中转。', en: 'The signal makes a stop there.' }
        }
      ]
    }
  ]
});
