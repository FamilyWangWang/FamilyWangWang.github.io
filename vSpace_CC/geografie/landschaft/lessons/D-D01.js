/* D-D01 · Der Jetstream: Warum Wetter hängen bleibt / 急流：天气为什么会“卡住” / The jet stream: why weather gets stuck */
Lab.lesson({
  id: 'D-D01',
  requires: [{ src: 'sims/jet3d.js', module: true }],
  sim: () => Sims.jet3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wind', K: 20, reset: true, locked: ['K'] },
      text: {
        de: 'In 10 km Höhe rast ein Band aus Wind um die Erde: der **Jetstream**. Er trennt die kalte Luft im Norden von der warmen im Süden und schiebt unser Wetter vor sich her.\n\nDu blickst von schräg oben auf die Nordhalbkugel.',
        zh: '在 10 km 高空，有一条风带绕着地球飞奔：**急流**。它隔开北方的冷空气和南方的暖空气，并推着我们的天气前进。\n\n你正从斜上方看北半球。',
        en: 'At a height of 10 km a band of wind races round the Earth: the **jet stream**. It separates the cold air in the north from the warm air in the south and pushes our weather along.\n\nYou look at the northern hemisphere from above at an angle.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wind', K: 20, hide: true, locked: ['K'] },
      text: { de: 'Wann ist der Jetstream über Europa am stärksten?', zh: '欧洲上空的急流什么时候最强？', en: 'When is the jet stream over Europe strongest?' },
      options: [
        { de: 'im Sommer, weil mehr Energie in der Luft ist', zh: '夏天，因为空气能量更多', en: 'in summer, because there is more energy in the air' },
        { de: 'im Winter, weil der Temperaturgegensatz größer ist', zh: '冬天，因为温差更大', en: 'in winter, because the temperature contrast is greater' },
        { de: 'immer gleich', zh: '一直一样', en: 'always the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wind', K: 20, reset: true },
      text: {
        de: 'Vergleiche einen Unterschied von **25 °C** (Sommer) mit **50 °C** (Winter).',
        zh: '比较温差 **25 °C**（夏天）和 **50 °C**（冬天）。',
        en: 'Compare a difference of **25 °C** (summer) with **50 °C** (winter).'
      },
      goal: s => s.seen.includes('k:25') && s.seen.includes('k:50'),
      done: {
        de: 'Doppelter Gegensatz, doppelter Wind. Warme Luft ist dicker als kalte. Deshalb herrscht in 10 km Höhe über den Tropen höherer Druck als über dem Pol. Die Luft will nach Norden, die Erddrehung lenkt sie nach Osten ab.',
        zh: '温差加倍，风速也加倍。暖空气柱比冷空气柱厚，所以在 10 km 高处，热带上空的气压比极地高。空气想往北流，地球自转使它偏向东。',
        en: 'Double contrast, double wind. Warm air is thicker than cold air. So at a height of 10 km the pressure over the tropics is higher than over the pole. The air wants to go north, the rotation of the Earth turns it to the east.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'welle', n: 6, reset: true, locked: ['n'] },
      text: {
        de: 'Der Jetstream läuft nicht gerade. Er schlägt **Wellen**, meist drei bis acht rund um die Erde. In den roten Bögen dringt warme Luft nach Norden, in den blauen kalte nach Süden.\n\nDie Luft saust durch die Wellen hindurch. Die Wellen selbst wandern viel langsamer.',
        zh: '急流并不是笔直的，它会形成**波**，绕地球一圈通常有三到八个。红色弯处暖空气向北伸，蓝色弯处冷空气向南伸。\n\n空气飞快地穿过这些波，而波本身移动得慢得多。',
        en: 'The jet stream does not run straight. It makes **waves**, mostly three to eight round the Earth. In the red bends warm air pushes north, in the blue ones cold air pushes south.\n\nThe air rushes through the waves. The waves themselves move much more slowly.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'welle', n: 6, reset: true },
      text: { de: 'Finde die Zahl der Wellen, bei der sie fast **stillstehen**.', zh: '找出波几乎**静止**的波数。', en: 'Find the number of waves at which they stand almost **still**.' },
      goal: s => s.seen.includes('n:4'),
      done: {
        de: 'Bei vier langen Wellen heben sich zwei Einflüsse auf: Der Wind schiebt sie nach Osten, die Erddrehung zieht lange Wellen nach Westen. Kurze Wellen treiben dagegen mit dem Wind davon.',
        zh: '有四个长波时，两种影响互相抵消：风把波推向东，地球自转使长波往西退。短波则随风漂走。',
        en: 'With four long waves two influences cancel: the wind pushes them to the east, the rotation of the Earth draws long waves to the west. Short waves, on the other hand, drift away with the wind.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wetter', n: 4, tag: 0, hide: true, locked: ['n', 'tag'] },
      text: {
        de: 'Über Hamburg liegt im Juli ein roter Bogen, und die Wellen stehen still. Was bedeutet das für die nächste Woche?',
        zh: '七月，汉堡上空是一个红色弯，波静止不动。下一周会怎样？',
        en: 'In July a red bend lies over Hamburg, and the waves stand still. What does this mean for the next week?'
      },
      options: [
        { de: 'Regen und Sonne wechseln sich ab.', zh: '晴雨交替。', en: 'Rain and sunshine alternate.' },
        { de: 'Es wird schnell kalt.', zh: '很快变冷。', en: 'It soon gets cold.' },
        { de: 'Tag für Tag Hitze ohne Regen.', zh: '天天炎热无雨。', en: 'Heat without rain day after day.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wetter', n: 6, tag: 0, reset: true },
      text: {
        de: 'Verfolge **8 Tage** Wetter, einmal mit **6** und einmal mit **4 Wellen**.',
        zh: '分别用 **6 个波**和 **4 个波**，跟踪 **8 天**的天气。',
        en: 'Follow **8 days** of weather, once with **6** and once with **4 waves**.'
      },
      goal: s => s.seen.includes('w:6:8') && s.seen.includes('w:4:8'),
      done: {
        de: 'Mit 6 Wellen wechselt das Wetter alle paar Tage. Mit 4 bleibt es hängen. Eine solche **Blockade** bringt im Sommer Hitze und Dürre, unter dem blauen Bogen nebenan dagegen Dauerregen und Hochwasser.',
        zh: '6 个波时，天气几天一变。4 个波时，天气就“卡住”了。这种**阻塞**在夏天带来酷热和干旱，而旁边蓝色弯下面则是连日大雨和洪水。',
        en: 'With 6 waves the weather changes every few days. With 4 it gets stuck. Such a **blocking** brings heat and drought in summer, but under the blue bend next to it lasting rain and floods.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Flug von Frankfurt nach New York dauert länger als der Rückflug. Warum vor allem?',
            zh: '从法兰克福飞纽约比飞回来用时更长。主要原因是什么？',
            en: 'A flight from Frankfurt to New York takes longer than the flight back. What is the main reason?'
          },
          options: [
            { de: 'Auf dem Hinweg bläst der Jetstream entgegen.', zh: '去程逆着急流。', en: 'On the way there the jet stream blows against it.' },
            { de: 'Die Erde dreht sich unter dem Flugzeug weg.', zh: '地球在飞机下面转走了。', en: 'The Earth turns away under the plane.' },
            { de: 'Der Rückflug geht bergab.', zh: '回程是下坡。', en: 'The flight back goes downhill.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Jetstream weht nach Osten. Die Luft dreht sich mit der Erde mit.',
            zh: '急流向东吹。空气是随地球一起转的。',
            en: 'The jet stream blows to the east. The air turns along with the Earth.'
          }
        },
        {
          q: { de: 'Welche Wellen wandern am schnellsten nach Osten?', zh: '哪种波向东移动得最快？', en: 'Which waves move fastest to the east?' },
          options: [
            { de: 'drei sehr lange', zh: '三个很长的波', en: 'three very long ones' },
            { de: 'acht kurze', zh: '八个短波', en: 'eight short ones' },
            { de: 'vier lange', zh: '四个长波', en: 'four long ones' }
          ],
          answer: 1,
          explain: { de: 'Kurze Wellen spüren die Bremse der Erddrehung kaum.', zh: '短波几乎感觉不到地球自转的“刹车”。', en: 'Short waves hardly feel the brake of the rotation of the Earth.' }
        },
        {
          q: {
            de: 'Die Arktis erwärmt sich stärker als die Tropen. Was folgt daraus im Modell für den Wind?',
            zh: '北极升温比热带快。在模型里，风会怎样？',
            en: 'The Arctic warms more than the tropics. What follows from this for the wind in the model?'
          },
          options: [
            { de: 'Er wird stärker.', zh: '变强。', en: 'It gets stronger.' },
            { de: 'Er dreht um.', zh: '反向。', en: 'It turns round.' },
            { de: 'Er wird schwächer.', zh: '变弱。', en: 'It gets weaker.' }
          ],
          answer: 2,
          explain: {
            de: 'Der Gegensatz schrumpft. Wie stark das unser Wetter schon verändert, wird noch erforscht.',
            zh: '温差缩小。这对我们的天气已有多大影响，仍在研究中。',
            en: 'The contrast shrinks. How much this already changes our weather is still being researched.'
          }
        }
      ]
    }
  ]
});
