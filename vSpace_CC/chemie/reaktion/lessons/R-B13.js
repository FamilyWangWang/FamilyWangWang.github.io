/* R-B13 · Feuer löschen: Was hilft wann? / 灭火：什么时候用什么方法？ / Putting out fires: what helps when? */
Lab.lesson({
  id: 'R-B13',
  requires: [{ src: 'sims/versuch8_3d.js', module: true }],
  sim: () => Sims.versuch8_3d({ mode: 'feuer' }),
  steps: [
    {
      type: 'explain',
      sim: { brand: 'holz', mittel: 'wasser', los: false, reset: true, locked: ['brand', 'mittel', 'los'] },
      text: {
        de: 'Ein Feuer braucht drei Dinge: Brennstoff, Sauerstoff und genug Wärme. Das ist das [[branddreieck]]. Fehlt eines davon, geht das Feuer aus.\n\nAber Vorsicht: Was bei Holz hilft, kann bei brennendem Fett lebensgefährlich sein. Hier darfst du gefahrlos ausprobieren, was du in Wirklichkeit **niemals** testen darfst.',
        zh: '火需要三样东西：可燃物、氧气和足够的热量。这就是[[branddreieck]]。缺少一样，火就会熄灭。\n\n但要小心：对木头有效的方法，对燃烧的油可能会致命。在这里你可以安全地尝试，现实中**绝对不能**试。',
        en: 'A fire needs three things: fuel, oxygen and enough heat. This is the [[branddreieck]]. If one of them is missing, the fire goes out.\n\nBut be careful: what helps with wood can be deadly with burning fat. Here you can safely try out what you must **never** test in real life.'
      }
    },
    {
      type: 'predict',
      sim: { brand: 'fett', mittel: 'wasser', los: false, hide: true, locked: ['brand', 'mittel', 'los'] },
      text: {
        de: 'Im Topf brennt Fett. Es ist über 300 °C heiß. Jemand gießt ein Glas Wasser hinein. Was geschieht?',
        zh: '锅里的油着火了，温度超过 300 °C。有人倒进一杯水。会发生什么？',
        en: 'Fat is burning in a pot. It is hotter than 300 °C. Someone pours a glass of water into it. What happens?'
      },
      options: [
        { de: 'Das Wasser kühlt das Fett, und das Feuer geht aus.', zh: '水使油冷却，火熄灭。', en: 'The water cools the fat and the fire goes out.' },
        { de: 'Das Wasser schwimmt oben und deckt das Feuer zu.', zh: '水浮在上面，把火盖住。', en: 'The water floats on top and covers the fire.' },
        {
          de: 'Das Wasser wird schlagartig zu Dampf und schleudert brennendes Fett heraus.',
          zh: '水瞬间变成蒸汽，把燃烧的油喷出来。',
          en: 'The water turns to steam at once and hurls burning fat out.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { brand: 'fett', mittel: 'wasser', los: false, reset: true, locked: ['brand'] },
      text: { de: 'Teste beim Fettbrand alle drei Mittel.', zh: '对着火的油，试一试全部三种方法。', en: 'Test all three means on the fat fire.' },
      goal: s => ['wasser', 'deckel', 'co2'].every(x => s.seen.includes('f:fett:' + x)),
      done: {
        de: 'Nur der Deckel hilft sicher. Er sperrt den Sauerstoff aus. Wasser führt zur [[fettexplosion]].',
        zh: '只有锅盖可靠，它隔绝了氧气。水会引起[[fettexplosion]]。',
        en: 'Only the lid helps safely. It keeps the oxygen out. Water leads to a [[fettexplosion]].'
      }
    },
    {
      type: 'predict',
      sim: { brand: 'strom', mittel: 'wasser', los: false, hide: true, locked: ['brand', 'mittel', 'los'] },
      text: {
        de: 'Ein Gerät am Stromnetz brennt. Warum ist Wasser hier das falsche Mittel?',
        zh: '一台插着电的电器着火了。为什么这时不能用水？',
        en: 'A device plugged into the mains is burning. Why is water the wrong choice here?'
      },
      options: [
        { de: 'Man kann einen Stromschlag bekommen.', zh: '可能会触电。', en: 'You can get an electric shock.' },
        { de: 'Wasser brennt bei Strom.', zh: '水遇到电会燃烧。', en: 'Water burns when there is electricity.' },
        { de: 'Wasser ist zu kalt für das Gerät.', zh: '水对电器来说太冷了。', en: 'Water is too cold for the device.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { brand: 'holz', mittel: 'wasser', los: false, reset: true, locked: [] },
      text: {
        de: 'Lösche das Holzfeuer mit Wasser. Lösche danach das Elektrogerät mit dem passenden Löscher.',
        zh: '用水扑灭木头的火。然后用合适的灭火器扑灭电器的火。',
        en: 'Put out the wood fire with water. Then put out the electrical device with the right extinguisher.'
      },
      goal: s => s.seen.includes('f:holz:wasser') && s.seen.includes('f:strom:co2'),
      done: {
        de: 'Beim Holz nimmt Wasser die Wärme weg. Beim Gerät verdrängt das Gas CO₂ den Sauerstoff. Es leitet keinen Strom.',
        zh: '对木头，水带走热量。对电器，CO₂ 气体赶走氧气，而且它不导电。',
        en: 'With wood, water takes the heat away. With the device, the gas CO₂ displaces the oxygen. It does not conduct electricity.'
      }
    },
    {
      type: 'task',
      sim: { brand: 'holz', mittel: 'co2', los: false, reset: true, locked: ['brand', 'mittel'] },
      text: {
        de: 'Und CO₂ bei brennendem Holz? Schau genau hin, was übrig bleibt.',
        zh: '如果用 CO₂ 来灭木头的火呢？仔细看看还剩下什么。',
        en: 'And CO₂ on burning wood? Look closely at what is left.'
      },
      goal: s => s.seen.includes('f:holz:co2'),
      done: {
        de: 'Die Flammen sind weg, aber die Glut leuchtet noch. Sobald wieder Luft kommt, kann es erneut brennen. Wasser ist hier besser, denn es kühlt.',
        zh: '火焰没了，但余烬还在发光。空气一回来，就可能再次燃烧。这里用水更好，因为水能降温。',
        en: 'The flames are gone, but the embers still glow. As soon as air returns, it can burn again. Water is better here because it cools.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In der Pfanne brennt Öl. Was machst du, wenn du sicher herankommst?',
            zh: '锅里的油着火了。如果能安全靠近，你该怎么做？',
            en: 'Oil is burning in the pan. What do you do if you can reach it safely?'
          },
          options: [
            { de: 'Deckel drauf, Herd aus, stehen lassen', zh: '盖上锅盖，关掉炉子，放着别动', en: 'lid on, cooker off, leave it standing' },
            { de: 'die Pfanne schnell unter den Wasserhahn halten', zh: '赶快把锅拿到水龙头下', en: 'quickly hold the pan under the tap' },
            { de: 'die brennende Pfanne nach draußen tragen', zh: '把着火的锅端到外面', en: 'carry the burning pan outside' }
          ],
          answer: 0,
          explain: {
            de: 'Der Deckel nimmt den Sauerstoff weg. Beim Tragen könntest du brennendes Öl verschütten.',
            zh: '锅盖隔绝氧气。端着走可能会把燃烧的油洒出来。',
            en: 'The lid takes the oxygen away. While carrying it you could spill burning oil.'
          }
        },
        {
          q: {
            de: 'Welche Seite des Branddreiecks nimmt Wasser bei einem Holzfeuer vor allem weg?',
            zh: '对木头的火，水主要去掉燃烧三角形的哪一项？',
            en: 'Which side of the fire triangle does water mainly take away in a wood fire?'
          },
          options: [{ de: 'den Brennstoff', zh: '可燃物', en: 'the fuel' }, { de: 'die Wärme', zh: '热量', en: 'the heat' }, { de: 'keine', zh: '哪一项都没有', en: 'none' }],
          answer: 1,
          explain: {
            de: 'Beim Erwärmen und Verdampfen nimmt Wasser sehr viel Wärme auf.',
            zh: '水在升温和汽化时吸收很多热量。',
            en: 'When it warms up and evaporates, water takes in a lot of heat.'
          }
        },
        {
          q: {
            de: 'Ein Zimmer ist schon voller Rauch, und es brennt an mehreren Stellen. Was ist richtig?',
            zh: '房间里已经满是烟，几处都在燃烧。怎么做才对？',
            en: 'A room is already full of smoke and it is burning in several places. What is right?'
          },
          options: [
            { de: 'mit dem Feuerlöscher hineingehen', zh: '拿着灭火器进去', en: 'go in with the fire extinguisher' },
            { de: 'das Fenster öffnen, damit der Rauch abzieht', zh: '打开窗户让烟散掉', en: 'open the window to let the smoke out' },
            { de: 'Tür zu, alle hinaus, 112 anrufen', zh: '关上门，所有人出去，拨打 112', en: 'door shut, everyone out, call 112' }
          ],
          answer: 2,
          explain: {
            de: 'Rauch ist giftig, und frische Luft facht das Feuer an. Menschen sind wichtiger als Dinge.',
            zh: '烟有毒，新鲜空气会使火更旺。人比东西重要。',
            en: 'Smoke is poisonous, and fresh air fans the fire. People matter more than things.'
          }
        }
      ]
    }
  ]
});
