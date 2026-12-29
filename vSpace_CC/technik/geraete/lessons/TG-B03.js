/* TG-B03 · Der Spülkasten: ein Regler ganz ohne Strom / 抽水马桶水箱：不用电的调节器 / The toilet cistern: a controller without any electricity */
Lab.lesson({
  id: 'TG-B03',
  requires: [{ src: 'sims/kasten3d.js', module: true }],
  sim: () => Sims.kasten3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fuell', t: 0, soll: 6, leck: false, reset: true, locked: ['t', 'soll', 'leck'] },
      text: {
        de: 'Gerade hat jemand gespült, der Kasten ist leer. Nun läuft Wasser nach und hört von selbst auf.\n\nDahinter steckt ein **Schwimmer** an einem Hebel. Steigt das Wasser, hebt es den Schwimmer, und der Hebel drückt das Ventil zu.',
        zh: '刚刚冲过水，水箱空了。现在水自动补进来，又会自动停止。\n\n秘密是杠杆上的一个**浮球**。水面上升，浮球被抬起，杠杆就把进水阀压上。',
        en: 'Someone has just flushed, the cistern is empty. Now water runs in and stops by itself.\n\nBehind this is a **float** on a lever. When the water rises, it lifts the float, and the lever presses the valve shut.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fuell', t: 0, soll: 6, leck: false, reset: true, locked: ['soll', 'leck'] },
      text: {
        de: 'Lass **zwei Minuten** vergehen. Bei wie viel Litern hört es auf?',
        zh: '让**两分钟**过去。到多少升时停下？',
        en: 'Let **two minutes** pass. At how many litres does it stop?'
      },
      goal: s => s.seen.includes('v:6'),
      done: {
        de: 'Bei **6 Litern**, genau dort, wo der Schwimmer eingestellt ist. Niemand muss aufpassen, kein Strom ist nötig. Das Wasser meldet selbst, wie hoch es steht.',
        zh: '到 **6 升**，正是浮球设定的位置。没有人看着，也不用电，水自己报告它有多高。',
        en: 'At **6 litres**, exactly where the float is set. Nobody has to watch, no electricity is needed. The water itself reports how high it stands.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fuell', t: 30, soll: 6, leck: false, hide: true, locked: ['t', 'soll', 'leck'] },
      text: { de: 'Wann beginnt das Ventil, sich zu schließen?', zh: '阀门什么时候开始关？', en: 'When does the valve begin to close?' },
      options: [
        { de: 'sofort, wenn das Wasser zu laufen beginnt', zh: '水一开始流就关', en: 'at once, when the water starts to run' },
        { de: 'kurz bevor der Kasten voll ist', zh: '水箱快满的时候', en: 'shortly before the cistern is full' },
        { de: 'erst wenn der Kasten überläuft', zh: '水箱溢出来才关', en: 'only when the cistern overflows' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fuell', t: 0, soll: 6, leck: false, reset: true, locked: ['leck'] },
      text: {
        de: 'Schau bei etwa **30 s** auf das Ventil. Stelle dann den Schwimmer auf **8 L** und warte wieder zwei Minuten.',
        zh: '在 **30 s** 左右看看阀门。然后把浮球调到 **8 L**，再等两分钟。',
        en: 'Look at the valve at about **30 s**. Then set the float to **8 L** and wait two minutes again.'
      },
      goal: s => s.seen.includes('h') && s.seen.includes('v:8'),
      done: {
        de: 'Bei 30 s ist das Ventil noch ganz offen. Erst auf dem letzten Liter wird der Schwimmer gehoben, und das Ventil geht **nach und nach** zu. Stellst du den Schwimmer höher, bekommst du mehr Wasser: Er gibt den **Sollwert** vor.',
        zh: '30 s 时阀门还全开着。到最后一升，浮球才被抬起，阀门**逐渐**关上。把浮球调高，水就更多：它规定了**设定值**。',
        en: 'At 30 s the valve is still fully open. Only on the last litre is the float lifted, and the valve closes **little by little**. If you set the float higher, you get more water: it fixes the **set point**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fuell', t: 120, soll: 6, leck: true, hide: true, locked: ['t', 'soll', 'leck'] },
      text: {
        de: 'Die Dichtung unten ist alt. Ständig rinnt etwas Wasser ins Becken, viel weniger, als das Ventil liefern kann. Was macht der Kasten auf Dauer?',
        zh: '底部的密封圈老化了，一直有一点水流进马桶，比阀门能供应的少得多。时间长了，水箱会怎样？',
        en: 'The seal at the bottom is old. A little water keeps running into the bowl, much less than the valve can deliver. What does the cistern do in the long run?'
      },
      options: [
        { de: 'Er läuft langsam leer.', zh: '慢慢流空。', en: 'It slowly runs empty.' },
        { de: 'Er ist voll, und das Ventil ist zu.', zh: '满着，阀门关着。', en: 'It is full and the valve is closed.' },
        { de: 'Er bleibt fast voll, und ständig läuft Wasser nach.', zh: '几乎一直是满的，水不停地补进来。', en: 'It stays nearly full, and water keeps running in.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fuell', t: 120, soll: 6, leck: false, reset: true, locked: ['soll'] },
      text: {
        de: 'Schalte die undichte Dichtung ein und lies nach zwei Minuten Wasser und Ventil ab.',
        zh: '打开“密封圈漏水”，读出两分钟后的水量和阀门开度。',
        en: 'Switch on the leaking seal and read off the water and the valve after two minutes.'
      },
      goal: s => s.seen.includes('l'),
      done: {
        de: '5,8 L, und das Ventil steht 20 % offen: Es läuft genau so viel nach, wie unten verloren geht. Von außen sieht alles gut aus. Hier sind es aber 72 Liter pro Stunde, über **1700 Liter am Tag**!',
        zh: '5.8 L，阀门开着 20 %：漏掉多少就补进多少。从外面看一切正常，但这里每小时漏 72 升，一天超过 **1700 升**！',
        en: '5.8 L, and the valve is 20 % open: exactly as much runs in as is lost at the bottom. From outside everything looks fine. But here it is 72 litres an hour, over **1700 litres a day**!'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bogen', rohr: 'gerade', reset: true },
      text: {
        de: 'Noch ein stiller Helfer: Vergleiche ein **gerades** Abflussrohr mit einem **mit Bogen**.',
        zh: '还有一个默默帮忙的部件：比较**直的**排水管和**带弯头**的。',
        en: 'One more silent helper: compare a **straight** drain pipe with one **with a bend**.'
      },
      goal: s => s.seen.includes('r:gerade') && s.seen.includes('r:bogen'),
      done: {
        de: 'Nach dem Spülen bleibt im Bogen immer etwas Wasser stehen. Es verschließt das Rohr wie ein Korken: Kein Geruch aus dem Kanal kommt hindurch. Beim nächsten Spülen wird es einfach ausgetauscht.',
        zh: '冲水之后，弯头里总会留下一些水，像塞子一样封住管子：下水道的臭气过不来。下次冲水时，这些水就换成新的。',
        en: 'After flushing, some water always stays in the bend. It closes the pipe like a cork: no smell from the sewer gets through. With the next flush it is simply replaced.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Schwimmer hat ein Loch, läuft voll Wasser und sinkt auf den Boden. Was geschieht?',
            zh: '浮球破了，灌满水沉到底。会发生什么？',
            en: 'The float has a hole, fills with water and sinks to the bottom. What happens?'
          },
          options: [
            { de: 'Das Ventil bleibt offen, das Wasser läuft in den Überlauf.', zh: '阀门一直开着，水从溢流管流走。', en: 'The valve stays open, the water runs into the overflow.' },
            { de: 'Das Ventil schließt sofort.', zh: '阀门立刻关上。', en: 'The valve closes at once.' },
            { de: 'Der Kasten bleibt leer.', zh: '水箱一直是空的。', en: 'The cistern stays empty.' }
          ],
          answer: 0,
          explain: { de: 'Ein gesunkener Schwimmer meldet: noch leer.', zh: '沉下去的浮球在报告：还是空的。', en: 'A sunken float reports: still empty.' }
        },
        {
          q: { de: 'Welche Reihenfolge beschreibt den Regler?', zh: '哪个顺序描述了这个调节器？', en: 'Which order describes the controller?' },
          options: [
            { de: 'Ventil öffnet, Schwimmer sinkt, Wasser steigt', zh: '阀门打开，浮球下沉，水面上升', en: 'valve opens, float sinks, water rises' },
            { de: 'Wasser steigt, Schwimmer steigt, Ventil schließt', zh: '水面上升，浮球上升，阀门关闭', en: 'water rises, float rises, valve closes' },
            { de: 'Schwimmer steigt, Ventil öffnet, Wasser sinkt', zh: '浮球上升，阀门打开，水面下降', en: 'float rises, valve opens, water falls' }
          ],
          answer: 1,
          explain: {
            de: 'Steigt das Wasser zu hoch, wird der Zulauf kleiner. So bremst es sich selbst.',
            zh: '水越高，进水越少，它自己给自己刹车。',
            en: 'The higher the water, the smaller the inflow. So it brakes itself.'
          }
        },
        {
          q: {
            de: 'Ein Gully im Keller wurde monatelang nicht benutzt und riecht plötzlich. Warum?',
            zh: '地下室的地漏几个月没用，突然有臭味。为什么？',
            en: 'A floor drain in the cellar has not been used for months and suddenly smells. Why?'
          },
          options: [
            { de: 'Das Rohr ist verstopft.', zh: '管子堵了。', en: 'The pipe is blocked.' },
            { de: 'Der Kanal ist leer.', zh: '下水道是空的。', en: 'The sewer is empty.' },
            { de: 'Das Wasser im Bogen ist verdunstet.', zh: '弯头里的水蒸发了。', en: 'The water in the bend has evaporated.' }
          ],
          answer: 2,
          explain: { de: 'Ein Eimer Wasser hilft sofort.', zh: '倒一桶水马上就好。', en: 'A bucket of water helps at once.' }
        }
      ]
    }
  ]
});
