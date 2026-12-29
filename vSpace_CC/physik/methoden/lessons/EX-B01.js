/* EX-B01 · Der faire Versuch: nur eines ändern / 公平的实验：只改变一样 / The fair test: change only one thing */
Lab.lesson({
  id: 'EX-B01',
  requires: [{ src: 'sims/fair3d.js', module: true }],
  sim: () => Sims.fair3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 20, mB: 100, fB: 'holz', reset: true, locked: ['hA', 'mA', 'fA', 'hB', 'mB', 'fB'] },
      text: {
        de: 'Zwei gleiche Wagen rollen von zwei gleichen Rampen. Beide kommen gleich weit.\n\nDu willst herausfinden, wovon die **Rollweite** abhängt. Ändern kannst du die Starthöhe, die Masse und den Boden. Im Modell gibt jeder Versuch immer genau dasselbe Ergebnis.',
        zh: '两辆一样的小车从两个一样的坡道滚下来，滚得一样远。\n\n你想弄清楚**滚动距离**取决于什么。可以改变的有起始高度、质量和地面。模型里，同样的实验每次结果都完全一样。',
        en: 'Two equal cars roll down two equal ramps. Both get equally far.\n\nYou want to find out what the **rolling distance** depends on. You can change the starting height, the mass and the floor. In the model every experiment always gives exactly the same result.'
      }
    },
    {
      type: 'predict',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 40, mB: 300, fB: 'holz', locked: ['hA', 'mA', 'fA', 'hB', 'mB', 'fB'] },
      text: {
        de: 'Nun startet Wagen B **höher** und ist **schwerer**. Er rollt doppelt so weit. Was ist damit bewiesen?',
        zh: '现在小车 B 起点**更高**，也**更重**。它滚了两倍远。这证明了什么？',
        en: 'Now car B starts **higher** and is **heavier**. It rolls twice as far. What does this prove?'
      },
      options: [
        { de: 'Schwere Wagen rollen weiter.', zh: '重的小车滚得更远。', en: 'Heavy cars roll further.' },
        { de: 'Man kann nicht sagen, woran es liegt.', zh: '说不出是哪个原因造成的。', en: 'One cannot say what causes it.' },
        { de: 'Höhe und Masse wirken gleich stark.', zh: '高度和质量的影响一样大。', en: 'Height and mass have the same effect.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 40, mB: 300, fB: 'holz', reset: true, locked: ['hA', 'mA', 'fA', 'fB'] },
      text: {
        de: 'Prüfe die **Masse**: Stelle Wagen B so ein, dass er sich **nur** in der Masse von Wagen A unterscheidet.',
        zh: '检验**质量**：把小车 B 调成与小车 A **只有**质量不同。',
        en: 'Test the **mass**: set car B so that it differs from car A **only** in its mass.'
      },
      goal: s => s.seen.includes('20,100,holz|20,300,holz'),
      done: {
        de: 'Beide rollen 200 cm weit. Die dreifache Masse ändert hier nichts! Der schwere Wagen hat zwar mehr Schwung, aber er wird auch im gleichen Maß stärker gebremst.',
        zh: '两辆车都滚了 200 cm。质量变成三倍，这里却毫无影响！重的小车虽然冲劲更大，受到的阻力也按同样的倍数增大。',
        en: 'Both roll 200 cm. Three times the mass changes nothing here! The heavy car does have more momentum, but it is also braked more strongly to the same degree.'
      }
    },
    {
      type: 'task',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 20, mB: 300, fB: 'holz', reset: true, locked: ['hA', 'mA', 'fA', 'fB'] },
      text: {
        de: 'Prüfe jetzt die **Höhe**: Wagen B soll 40 cm hoch starten und sonst genau wie Wagen A sein.',
        zh: '现在检验**高度**：小车 B 从 40 cm 高处出发，其他和小车 A 完全一样。',
        en: 'Now test the **height**: car B should start at 40 cm and otherwise be exactly like car A.'
      },
      goal: s => s.seen.includes('20,100,holz|40,100,holz'),
      done: {
        de: '400 cm gegen 200 cm. Jetzt ist klar: Die Höhe ist es gewesen. Doppelte Höhe gibt doppelte Weite.',
        zh: '400 cm 对 200 cm。现在清楚了：起作用的是高度。高度加倍，距离也加倍。',
        en: '400 cm against 200 cm. Now it is clear: it was the height. Twice the height gives twice the distance.'
      }
    },
    {
      type: 'explain',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 40, mB: 100, fB: 'holz', locked: ['hA', 'mA', 'fA', 'hB', 'mB', 'fB'] },
      text: {
        de: 'Alles, was sich in einem Versuch ändern kann, heißt **Variable**.\n\n- Was **du änderst**: die unabhängige Variable, hier die Starthöhe.\n- Was **du misst**: die abhängige Variable, hier die Rollweite.\n- Was **gleich bleiben muss**: die Kontrollvariablen, hier Masse und Boden.',
        zh: '实验中所有可能变化的量都叫**变量**。\n\n- **你去改变的**：自变量，这里是起始高度。\n- **你去测量的**：因变量，这里是滚动距离。\n- **必须保持不变的**：控制变量，这里是质量和地面。',
        en: 'Everything that can change in an experiment is called a **variable**.\n\n- What **you change**: the independent variable, here the starting height.\n- What **you measure**: the dependent variable, here the rolling distance.\n- What **must stay the same**: the control variables, here mass and floor.'
      }
    },
    {
      type: 'predict',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 40, mB: 100, fB: 'holz', hide: true, locked: ['hA', 'mA', 'fA', 'hB', 'mB', 'fB'] },
      text: {
        de: 'Du willst wissen, ob ein Wagen auf **Teppich** kürzer rollt als auf Holz. Welche zwei Versuche vergleichst du?',
        zh: '你想知道小车在**地毯**上是不是比在木板上滚得近。应该比较哪两次实验？',
        en: 'You want to know whether a car rolls less far on **carpet** than on wood. Which two experiments do you compare?'
      },
      options: [
        { de: 'Holz, 20 cm, 100 g und Teppich, 40 cm, 100 g', zh: '木板、20 cm、100 g 和 地毯、40 cm、100 g', en: 'wood, 20 cm, 100 g and carpet, 40 cm, 100 g' },
        { de: 'Holz, 40 cm, 100 g und Teppich, 40 cm, 300 g', zh: '木板、40 cm、100 g 和 地毯、40 cm、300 g', en: 'wood, 40 cm, 100 g and carpet, 40 cm, 300 g' },
        { de: 'Holz, 40 cm, 100 g und Teppich, 40 cm, 100 g', zh: '木板、40 cm、100 g 和 地毯、40 cm、100 g', en: 'wood, 40 cm, 100 g and carpet, 40 cm, 100 g' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { hA: 40, mA: 100, fA: 'holz', hB: 40, mB: 300, fB: 'holz', reset: true, locked: ['hA', 'mA', 'fA'] },
      text: { de: 'Führe diesen Vergleich aus.', zh: '做一做这个比较。', en: 'Carry out this comparison.' },
      goal: s => s.seen.includes('40,100,holz|40,100,teppich'),
      done: {
        de: '400 cm auf Holz, 160 cm auf Teppich. Der weiche Teppich gibt unter den Rädern nach und bremst stärker.',
        zh: '木板上 400 cm，地毯上 160 cm。软软的地毯在车轮下凹陷，阻力更大。',
        en: '400 cm on wood, 160 cm on carpet. The soft carpet gives way under the wheels and brakes more strongly.'
      }
    },
    {
      type: 'task',
      sim: { hA: 20, mA: 100, fA: 'holz', hB: 20, mB: 100, fB: 'teppich', reset: true, locked: ['mA', 'fA', 'mB', 'fB'] },
      text: {
        de: 'Zum Schluss ein Trick: Wagen A rollt auf Holz, Wagen B auf Teppich. Stelle die Höhen so ein, dass **der Wagen auf dem Teppich weiter** kommt.',
        zh: '最后来个小花招：小车 A 在木板上滚，小车 B 在地毯上滚。调整高度，让**地毯上的小车滚得更远**。',
        en: 'Finally a trick: car A rolls on wood, car B on carpet. Set the heights so that **the car on the carpet** gets further.'
      },
      goal: s => s.hB / 0.25 > s.hA / 0.1,
      done: {
        de: 'Geschafft! Wer nur dieses Ergebnis zeigt, könnte behaupten: „Auf Teppich rollt man weiter.“ Das ist falsch, denn auch die Höhe war verschieden. Frage bei jedem Vergleich: **Was war sonst noch anders?**',
        zh: '成功了！如果只展示这个结果，就可以宣称：“在地毯上滚得更远。”这是错的，因为高度也不一样。看到任何比较，都要问：**还有什么不一样？**',
        en: 'Done! Whoever shows only this result could claim: “On carpet one rolls further.” That is wrong, because the height was different too. With every comparison ask: **what else was different?**'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du willst wissen, ob Pflanzen mit mehr Licht schneller wachsen. Was ist die unabhängige Variable?',
            zh: '你想知道植物在更多光照下是否长得更快。自变量是什么？',
            en: 'You want to know whether plants grow faster with more light. What is the independent variable?'
          },
          options: [
            { de: 'die Menge an Licht', zh: '光照的多少', en: 'the amount of light' },
            { de: 'die Höhe der Pflanzen', zh: '植物的高度', en: 'the height of the plants' },
            { de: 'die Menge an Wasser', zh: '浇水的多少', en: 'the amount of water' }
          ],
          answer: 0,
          explain: { de: 'Das Licht änderst du selbst. Die Höhe misst du.', zh: '光照由你来改变，高度是你测量的。', en: 'You change the light yourself. The height is what you measure.' }
        },
        {
          q: { de: 'Was muss in diesem Versuch gleich bleiben?', zh: '在这个实验里，什么必须保持不变？', en: 'What must stay the same in this experiment?' },
          options: [
            { de: 'die Menge an Licht', zh: '光照的多少', en: 'the amount of light' },
            { de: 'Erde, Wasser und Pflanzenart', zh: '土壤、浇水量和植物种类', en: 'soil, water and kind of plant' },
            { de: 'die Höhe der Pflanzen', zh: '植物的高度', en: 'the height of the plants' }
          ],
          answer: 1,
          explain: { de: 'Sonst weiß man nicht, ob das Licht der Grund war.', zh: '不然就不知道是不是光照的原因。', en: 'Otherwise one does not know whether the light was the reason.' }
        },
        {
          q: {
            de: 'Lena wäscht einen Fleck mit neuem Waschmittel bei 60 °C, einen gleichen mit altem Waschmittel bei 30 °C. Der erste Fleck geht heraus, der zweite nicht. Was stimmt?',
            zh: '莉娜用新洗衣粉在 60 °C 洗一块污渍，用旧洗衣粉在 30 °C 洗另一块同样的污渍。第一块洗掉了，第二块没有。哪种说法正确？',
            en: 'Lena washes a stain with new detergent at 60 °C and an equal stain with old detergent at 30 °C. The first stain comes out, the second does not. What is right?'
          },
          options: [
            { de: 'Das neue Waschmittel ist besser.', zh: '新洗衣粉更好。', en: 'The new detergent is better.' },
            { de: 'Bei 60 °C hilft jedes Waschmittel.', zh: '60 °C 时任何洗衣粉都管用。', en: 'At 60 °C every detergent works.' },
            { de: 'Beides könnte der Grund sein.', zh: '两个都可能是原因。', en: 'Either could be the reason.' }
          ],
          answer: 2,
          explain: { de: 'Zwei Dinge wurden zugleich geändert: Mittel und Temperatur.', zh: '同时改变了两样：洗衣粉和温度。', en: 'Two things were changed at once: detergent and temperature.' }
        }
      ]
    }
  ]
});
