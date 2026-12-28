/* GM-B03 · Schleuse: ein Aufzug für Schiffe / 船闸：船的电梯 / Canal lock: a lift for ships */
Lab.lesson({
  id: 'GM-B03',
  requires: [{ src: 'sims/schleuse3d.js', module: true }],
  sim: () => Sims.schleuse3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fahrt', pegel: 0, tu: false, to: false, schiff: 0, msg: 'start', reset: true, locked: ['bu', 'bo', 'fu', 'le', 'fa'] },
      text: {
        de: 'Ein Frachtschiff will einen Fluss hinauf. Vor ihm liegt eine Stufe: Oben steht das Wasser 10 m höher, so hoch wie ein dreistöckiges Haus.\n\nWasser fließt nicht bergauf, und ein Schiff mit 2000 Tonnen hebt kein Kran. Die Lösung ist über 600 Jahre alt: eine **[[schleuse|Schleuse]]** mit zwei Toren.',
        zh: '一艘货船要往河的上游走。前面有一级“台阶”：上游水面高出 10 m，相当于三层楼。\n\n水不会往高处流，2000 吨的船也没有吊车吊得动。解决办法已有 600 多年历史：有两道闸门的**[[schleuse]]**。',
        en: 'A cargo ship wants to go up a river. In front of it is a step: above, the water stands 10 m higher, as high as a three-storey house.\n\nWater does not flow uphill, and no crane lifts a ship of 2000 tonnes. The solution is more than 600 years old: a **[[schleuse|lock]]** with two gates.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fahrt', pegel: 0, tu: false, to: false, schiff: 0, msg: 'start', reset: true },
      text: { de: 'Du bist der Schleusenwärter. Bring das Schiff nach **oben**.', zh: '你是船闸管理员。把船送到**上游**。', en: 'You are the lock keeper. Bring the ship to the **top**.' },
      goal: s => s.seen.includes('x:2'),
      done: {
        de: 'Unteres Tor auf, Schiff hinein, Tor zu, Kammer füllen, oberes Tor auf, Schiff hinaus. Das Füllen braucht **keine Pumpe**: Man öffnet nur Rohre, und das Wasser läuft von selbst von oben in die Kammer. Das Schiff schwimmt einfach mit.',
        zh: '打开下闸门，船进去，关门，闸室注水，打开上闸门，船出去。注水**不需要水泵**：只要打开管道，上游的水就会自己流进闸室，船跟着浮起来。',
        en: 'Lower gate open, ship in, gate shut, fill the chamber, upper gate open, ship out. Filling needs **no pump**: you only open pipes, and the water runs from above into the chamber by itself. The ship simply floats up with it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fahrt', pegel: 0, tu: false, to: false, schiff: 0, msg: 'start', hide: true, locked: ['bu', 'bo', 'fu', 'le', 'fa'] },
      text: {
        de: 'Die Kammer ist leer, oben stehen 10 m mehr Wasser. Kann man das **obere** Tor jetzt einfach öffnen?',
        zh: '闸室里水位低，上游高出 10 m。这时能直接打开**上闸门**吗？',
        en: 'The chamber is at the low level, above there are 10 m more water. Can the **upper** gate simply be opened now?'
      },
      options: [
        { de: 'Ja, dann läuft die Kammer schneller voll.', zh: '能，这样闸室满得更快。', en: 'Yes, then the chamber fills faster.' },
        { de: 'Ja, wenn das Schiff noch unten ist.', zh: '能，只要船还在下游。', en: 'Yes, if the ship is still below.' },
        { de: 'Nein, das Wasser presst es mit riesiger Kraft zu.', zh: '不能，水以巨大的力把门压紧。', en: 'No, the water presses it shut with enormous force.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fahrt', pegel: 1, tu: false, to: false, schiff: 0, msg: 'voll0', reset: true },
      text: {
        de: 'Jetzt ist die Kammer voll, und das Schiff wartet unten. Versuche zuerst, das untere Tor zu öffnen. Schleuse das Schiff dann nach oben.',
        zh: '现在闸室是满的，船在下游等候。先试着打开下闸门，然后把船送上去。',
        en: 'Now the chamber is full and the ship is waiting below. First try to open the lower gate. Then take the ship to the top.'
      },
      goal: s => s.seen.includes('v:tor') && s.seen.includes('x:2'),
      done: {
        de: 'Du musstest die Kammer erst leeren: Ein Tor lässt sich nur bewegen, wenn das Wasser auf beiden Seiten **gleich hoch** steht. Viele Tore bilden ein stumpfes V gegen das höhere Wasser. So drückt das Wasser sie selbst dicht zusammen. Diese Form wird oft Leonardo da Vinci zugeschrieben.',
        zh: '你得先把闸室放空：只有两边水位**一样高**时，闸门才动得了。许多闸门关上时呈钝角的 V 形，尖端朝向高水位，水自己就把门压得严严实实。人们常把这种设计归功于达·芬奇。',
        en: 'You had to empty the chamber first: a gate can only be moved when the water stands **equally high** on both sides. Many gates form a blunt V against the higher water. So the water itself presses them tightly together. This shape is often credited to Leonardo da Vinci.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wasser', hub: 10, becken: 0, hide: true, locked: ['hub', 'becken'] },
      text: {
        de: 'Ein leeres und ein voll beladenes Schiff werden nacheinander gehoben. Beide Male sind die Tore zu, und der Wasserstand in der Kammer steigt um 10 m. Für welches Schiff muss beim **Füllen** mehr Wasser von oben einlaufen?',
        zh: '一艘空船和一艘满载的船先后被抬高。两次闸门都关着，闸室水位都上升 10 m。**注水**时，哪艘船需要从上游流进更多的水？',
        en: 'An empty and a fully loaded ship are lifted one after the other. Both times the gates are shut and the water level in the chamber rises by 10 m. For which ship must more water run in from above during the **filling**?'
      },
      options: [
        { de: 'für das leere Schiff', zh: '空船', en: 'for the empty ship' },
        { de: 'für das beladene Schiff', zh: '满载的船', en: 'for the loaded ship' },
        { de: 'für beide gleich viel', zh: '两艘一样多', en: 'the same amount for both' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wasser', hub: 10, becken: 0, reset: true },
      text: {
        de: 'Zum Füllen zählt nur der Raum **zwischen** den beiden Wasserständen. Stell **25 m** Hub ein. Wie viel Wasser sparen **drei** Sparbecken?',
        zh: '注水只需要填满两个水位**之间**的空间。把提升高度调到 **25 m**。**三个**省水池能省多少水？',
        en: 'For filling, only the space **between** the two water levels counts. Set **25 m** of lift. How much water do **three** saving basins save?'
      },
      goal: s => s.seen.includes('w:25:0') && s.seen.includes('w:25:3'),
      done: {
        de: '60 000 m³ ohne, 24 000 m³ mit drei Becken: 60 % gespart! Beim Leeren läuft das Wasser zuerst in die Becken daneben und beim nächsten Füllen wieder zurück. Nur den Rest muss der Kanal liefern. So arbeiten die Schleusen am Main-Donau-Kanal.',
        zh: '没有水池时 60 000 m³，有三个时 24 000 m³：节省 60 %！放水时，水先流进旁边的水池，下次注水时再流回来，只有剩下的部分由运河补充。美因-多瑙运河的船闸就是这样工作的。',
        en: '60,000 m³ without, 24,000 m³ with three basins: 60 % saved! When the chamber is emptied, the water first runs into the basins beside it and back again at the next filling. Only the rest has to come from the canal. The locks on the Main-Danube Canal work like this.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wasser', hub: 25, becken: 3, locked: ['hub', 'becken'] },
      text: {
        de: 'Der Main-Donau-Kanal verbindet seit 1992 die Nordsee mit dem Schwarzen Meer. Schiffe klettern dort über 16 Schleusen bis auf 406 m Höhe und wieder hinunter. Weil oben kein Fluss Wasser bringt, pumpt man es aus der Donau hinauf.\n\nAuch der Panamakanal hat Schleusen. In Dürrejahren fehlt dort das Wasser, und weniger Schiffe dürfen fahren.',
        zh: '1992 年起，美因-多瑙运河把北海和黑海连接起来。船通过 16 座船闸爬到海拔 406 m，再下来。因为最高处没有河流供水，人们就从多瑙河把水抽上去。\n\n巴拿马运河也有船闸。遇到干旱年份，那里缺水，能通过的船就少了。',
        en: 'Since 1992 the Main-Danube Canal has connected the North Sea with the Black Sea. Ships climb over 16 locks up to a height of 406 m and down again. Because no river brings water at the top, it is pumped up from the Danube.\n\nThe Panama Canal has locks too. In years of drought water is short there, and fewer ships are allowed through.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Schiff will von oben nach unten, die Kammer ist gerade unten auf Niedrigwasser, beide Tore sind zu. Was tut der Wärter zuerst?',
            zh: '一艘船要从上游到下游，闸室现在是低水位，两道门都关着。管理员首先做什么？',
            en: 'A ship wants to go from the top to the bottom, the chamber is at the low level, both gates are shut. What does the keeper do first?'
          },
          options: [
            { de: 'Kammer füllen', zh: '给闸室注水', en: 'fill the chamber' },
            { de: 'oberes Tor öffnen', zh: '打开上闸门', en: 'open the upper gate' },
            { de: 'unteres Tor öffnen', zh: '打开下闸门', en: 'open the lower gate' }
          ],
          answer: 0,
          explain: {
            de: 'Erst wenn die Kammer oben gleich hoch steht, geht das obere Tor auf.',
            zh: '闸室水位和上游一样高时，上闸门才打得开。',
            en: 'Only when the chamber is level with the upper water does the upper gate open.'
          }
        },
        {
          q: { de: 'Was hebt das Schiff in der Schleuse?', zh: '在船闸里，是什么把船抬高的？', en: 'What lifts the ship in the lock?' },
          options: [
            { de: 'ein Motor im Tor', zh: '闸门里的马达', en: 'a motor in the gate' },
            { de: 'das einströmende Wasser, auf dem es schwimmt', zh: '流进来的水，船浮在上面', en: 'the inflowing water on which it floats' },
            { de: 'die Schiffsschraube', zh: '船的螺旋桨', en: 'the ship’s propeller' }
          ],
          answer: 1,
          explain: { de: 'Steigt das Wasser, steigt das Schiff mit.', zh: '水涨，船就跟着高。', en: 'When the water rises, the ship rises with it.' }
        },
        {
          q: {
            de: 'Eine Kammer hat 2000 m² Grundfläche und 8 m Hub. Wie viel Wasser braucht eine Füllung ohne Sparbecken?',
            zh: '闸室底面积 2000 m²，提升 8 m。没有省水池，一次注水要多少？',
            en: 'A chamber has a base of 2000 m² and a lift of 8 m. How much water does one filling need without saving basins?'
          },
          options: [{ de: '250 m³', zh: '250 m³', en: '250 m³' }, { de: '2008 m³', zh: '2008 m³', en: '2008 m³' }, { de: '16 000 m³', zh: '16 000 m³', en: '16,000 m³' }],
          answer: 2,
          explain: { de: 'Grundfläche mal Höhe: 2000 · 8 = 16 000.', zh: '底面积乘高：2000 · 8 = 16 000。', en: 'Base times height: 2000 · 8 = 16,000.' }
        }
      ]
    }
  ]
});
