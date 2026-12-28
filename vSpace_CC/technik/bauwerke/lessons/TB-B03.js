/* TB-B03 · Der Turmkran: Warum kippt er nicht um? / 塔吊：为什么不会倒？ / The tower crane: why does it not tip over? */
Lab.lesson({
  id: 'TB-B03',
  requires: [{ src: 'sims/kran3d.js', module: true }],
  sim: () => Sims.kran3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'grenze', last: 4, r: 15, reset: true, locked: ['last', 'r'] },
      text: {
        de: 'Ein Turmkran steht auf einem kleinen Fuß und hebt trotzdem Tonnen, weit draußen am langen **Ausleger**.\n\nWie viel er heben darf, hängt nicht nur vom Gewicht ab. Unser Kran hat einen Ausleger von 50 m und einen Computer, der aufpasst: den **Lastmomentbegrenzer**.',
        zh: '塔吊的底座很小，却能在长长的**吊臂**远端吊起好几吨重物。\n\n它能吊多重，不只看重量。我们的塔吊吊臂长 50 m，还有一台负责监视的计算机：**力矩限制器**。',
        en: 'A tower crane stands on a small foot and still lifts tonnes, far out on its long **jib**.\n\nHow much it may lift does not depend on the weight alone. Our crane has a jib of 50 m and a computer that keeps watch: the **load moment limiter**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'grenze', last: 8, r: 5, reset: true, locked: ['last'] },
      text: {
        de: 'Am Haken hängen **8 t**. Fahre die Last nach außen, bis der Begrenzer stoppt. Was ist der weiteste **erlaubte** Abstand?',
        zh: '吊钩上挂着 **8 t**。把重物往外移，直到限制器叫停。**允许**的最远距离是多少？',
        en: '**8 t** hang on the hook. Move the load outwards until the limiter stops it. What is the farthest distance **allowed**?'
      },
      goal: s => s.seen.includes('m:8:12.5') && s.seen.includes('x:8'),
      done: {
        de: '**12,5 m**. Der Kran rechnet Last mal Abstand: 8 t · 12,5 m = 100 t·m. Mehr hält er nicht aus. Es ist das Hebelgesetz: Je weiter draußen, desto stärker dreht dieselbe Last am Turm.',
        zh: '**12.5 m**。塔吊计算重量乘距离：8 t · 12.5 m = 100 t·m，再多就受不了。这就是杠杆定律：同样的重物，离得越远，对塔身的转动作用越大。',
        en: '**12.5 m**. The crane calculates load times distance: 8 t · 12.5 m = 100 t·m. It cannot take more. This is the law of the lever: the farther out, the more strongly the same load turns the mast.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'grenze', last: 2, r: 5, hide: true, locked: ['last', 'r'] },
      text: {
        de: 'Nun hängen nur **2 t** am Haken. Wie weit nach außen darf die Last fahren?',
        zh: '现在吊钩上只有 **2 t**。重物最远可以移到多远？',
        en: 'Now only **2 t** hang on the hook. How far out may the load travel?'
      },
      options: [
        { de: 'auch nur 12,5 m', zh: '也只有 12.5 m', en: 'also only 12.5 m' },
        { de: 'bis 25 m', zh: '到 25 m', en: 'up to 25 m' },
        { de: 'bis ganz ans Ende, 50 m', zh: '一直到末端，50 m', en: 'right to the end, 50 m' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'grenze', last: 2, r: 5, reset: true },
      text: {
        de: 'Prüfe es mit **2 t**. Suche dann die Grenze für **4 t**.',
        zh: '用 **2 t** 验证。然后找出 **4 t** 的极限。',
        en: 'Check it with **2 t**. Then find the limit for **4 t**.'
      },
      goal: s => s.seen.includes('m:2:50') && s.seen.includes('m:4:25') && s.seen.includes('x:4'),
      done: {
        de: '2 · 50 = 100 und 4 · 25 = 100. Immer dasselbe Produkt. An echten Kränen hängen deshalb Tafeln am Ausleger, auf denen steht, wie viel an welcher Stelle erlaubt ist.',
        zh: '2 · 50 = 100，4 · 25 = 100，乘积总是一样。所以真正的塔吊在吊臂上挂着牌子，写明每个位置允许吊多重。',
        en: '2 · 50 = 100 and 4 · 25 = 100. Always the same product. That is why real cranes have signs on the jib saying how much is allowed at which place.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gegen', G: 10, voll: false, hide: true, locked: ['G', 'voll'] },
      text: {
        de: 'Hinten am Kran hängen Betonklötze als **Gegengewicht**. Bei voller Last wird der Turm nach **vorn** gezogen, ein wenig stärker, als das Gegengewicht hinten zieht. Dann wird die Last abgehängt. Wohin wird der leere Kran gezogen?',
        zh: '塔吊后面挂着混凝土块，当作**平衡重**。满载时，塔身被往**前**拉，比平衡重往后拉的作用稍大一些。然后重物卸下了。空的塔吊被往哪边拉？',
        en: 'Concrete blocks hang at the back of the crane as a **counterweight**. With a full load the mast is pulled **forwards**, a little more strongly than the counterweight pulls backwards. Then the load is taken off. Which way is the empty crane pulled?'
      },
      options: [
        { de: 'immer noch nach vorn', zh: '仍然往前', en: 'still forwards' },
        { de: 'nach hinten', zh: '往后', en: 'backwards' },
        { de: 'gar nicht, er ist jetzt im Gleichgewicht', zh: '哪边都不，现在平衡了', en: 'neither way, it is balanced now' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gegen', G: 0, voll: false, reset: true },
      text: {
        de: 'Finde ein Gegengewicht, mit dem der Kran **leer und mit Last** stehen bleibt. Probiere beides aus.',
        zh: '找出一个平衡重，让塔吊**空载和满载**时都站得住。两种情况都试试。',
        en: 'Find a counterweight with which the crane stays up **both empty and loaded**. Try both.'
      },
      goal: s => s.seen.includes('g:10:leer') && s.seen.includes('g:10:voll'),
      done: {
        de: 'Nur **10 t** passen. Leer zieht das Gegengewicht mit 50 t·m nach hinten, voll beladen zieht die Last mit 50 t·m nach vorn. Mit 5 t kippt der volle Kran nach vorn, mit 15 t der leere nach hinten. Das beste Gegengewicht gleicht den Ausleger und die **halbe** Last aus.',
        zh: '只有 **10 t** 合适。空载时，平衡重以 50 t·m 往后拉；满载时，重物以 50 t·m 往前拉。5 t 时满载会向前倒，15 t 时空载会向后倒。最好的平衡重正好抵消吊臂加上**一半**的重物。',
        en: 'Only **10 t** fit. Empty, the counterweight pulls backwards with 50 t·m, fully loaded the load pulls forwards with 50 t·m. With 5 t the loaded crane tips forwards, with 15 t the empty one backwards. The best counterweight balances the jib and **half** the load.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gegen', G: 10, voll: true },
      text: {
        de: 'Ein Turmkran ist also fast nie im Gleichgewicht. Sein Turm wird ständig gebogen, mal nach vorn, mal nach hinten. Man baut ihn so, dass beides gleich stark ist.\n\nNach Feierabend wird die Bremse des Drehkranzes gelöst: Der leere Kran darf sich im Wind drehen wie eine **Wetterfahne**. So bietet er dem Sturm am wenigsten Fläche.',
        zh: '所以塔吊几乎从来不平衡。塔身总在受弯，时而向前，时而向后。设计时让两边一样大。\n\n下班后，回转机构的刹车会松开：空的塔吊可以像**风向标**一样随风转动，这样受风面积最小。',
        en: 'So a tower crane is almost never balanced. Its mast is constantly bent, now forwards, now backwards. It is built so that both are equally strong.\n\nAfter work the brake of the slewing ring is released: the empty crane may turn in the wind like a **weather vane**. In this way it offers the storm the least surface.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein anderer Kran darf 3 t bei 40 m heben. Wie viel darf er bei 20 m heben, wenn nur das Lastmoment zählt?',
            zh: '另一台塔吊在 40 m 处可吊 3 t。只看力矩，在 20 m 处可以吊多重？',
            en: 'Another crane may lift 3 t at 40 m. How much may it lift at 20 m if only the load moment counts?'
          },
          options: [{ de: '6 t', zh: '6 t', en: '6 t' }, { de: '3 t', zh: '3 t', en: '3 t' }, { de: '1,5 t', zh: '1.5 t', en: '1.5 t' }],
          answer: 0,
          explain: { de: '3 · 40 = 120 und 6 · 20 = 120', zh: '3 · 40 = 120，6 · 20 = 120', en: '3 · 40 = 120 and 6 · 20 = 120' }
        },
        {
          q: { de: 'Warum nimmt man nicht einfach ein riesiges Gegengewicht?', zh: '为什么不干脆用巨大的平衡重？', en: 'Why not simply take a huge counterweight?' },
          options: [
            { de: 'Weil Beton zu teuer ist.', zh: '因为混凝土太贵。', en: 'Because concrete is too expensive.' },
            { de: 'Weil die Last dann zu leicht wäre.', zh: '因为那样重物就太轻了。', en: 'Because then the load would be too light.' },
            { de: 'Weil der leere Kran nach hinten kippen würde.', zh: '因为空载时塔吊会向后倒。', en: 'Because the empty crane would tip over backwards.' }
          ],
          answer: 2,
          explain: { de: 'Er muss mit und ohne Last stehen.', zh: '有没有重物，它都得站得住。', en: 'It has to stand with and without a load.' }
        },
        {
          q: {
            de: 'Eine Last soll weiter nach außen gefahren werden, aber der Begrenzer stoppt. Was hilft?',
            zh: '想把重物再往外移，限制器却叫停。怎么办？',
            en: 'A load is to be moved farther out, but the limiter stops. What helps?'
          },
          options: [
            { de: 'schneller fahren', zh: '移得快一点', en: 'moving faster' },
            { de: 'die Last in zwei Teilen heben', zh: '把重物分两次吊', en: 'lifting the load in two parts' },
            { de: 'die Last höher ziehen', zh: '把重物提高一点', en: 'pulling the load higher' }
          ],
          answer: 1,
          explain: { de: 'Halbe Last, doppelter erlaubter Abstand.', zh: '重量减半，允许的距离加倍。', en: 'Half the load, twice the distance allowed.' }
        }
      ]
    }
  ]
});
