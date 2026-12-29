/* J-C10 · Malaria: ein Parasit mit zwei Wirten / 疟疾：有两个宿主的寄生虫 / Malaria: a parasite with two hosts */
Lab.lesson({
  id: 'J-C10',
  requires: [{ src: 'sims/malaria3d.js', module: true }],
  sim: () => Sims.malaria3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kreis', st: 0, reset: true, locked: ['st'] },
      text: {
        de: 'Malaria ist weder Bakterium noch Virus. Der Erreger **Plasmodium** ist ein Einzeller. Jedes Jahr sterben rund 600 000 Menschen daran, die meisten davon Kinder in Afrika.\n\nEr braucht zum Leben zwei Wirte.',
        zh: '疟疾既不是细菌病也不是病毒病。病原体**疟原虫**是单细胞生物。每年约有 60 万人死于疟疾，大多是非洲儿童。\n\n它需要两个宿主才能生存。',
        en: 'Malaria is caused neither by a bacterium nor by a virus. The germ **Plasmodium** is a single-celled organism. Every year about 600,000 people die of it, most of them children in Africa.\n\nIt needs two hosts to live.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', st: 0, hide: true, locked: ['st'] },
      text: {
        de: '„Mala aria“ ist Italienisch für „schlechte Luft“. Wie kommt der Erreger wirklich in den Menschen?',
        zh: '“Mala aria”是意大利语，意思是“坏空气”。病原体到底怎样进入人体？',
        en: '"Mala aria" is Italian for "bad air". How does the germ really get into people?'
      },
      options: [
        { de: 'durch die Luft über Sümpfen', zh: '通过沼泽上空的空气', en: 'through the air above swamps' },
        { de: 'durch den Stich einer infizierten Mücke', zh: '通过带病蚊子的叮咬', en: 'through the bite of an infected mosquito' },
        { de: 'durch schmutziges Trinkwasser', zh: '通过不干净的饮水', en: 'through dirty drinking water' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kreis', st: 0, reset: true },
      text: { de: 'Folge dem Parasiten durch **alle 7 Stationen**.', zh: '跟着寄生虫走完**全部 7 个阶段**。', en: 'Follow the parasite through **all 7 stations**.' },
      goal: s => [0, 1, 2, 3, 4, 5, 6].every(i => s.seen.includes('k:' + i)),
      done: {
        de: 'Mensch → Mücke → Mensch: Fehlt eine Station, ist der Kreis unterbrochen. Von Mensch zu Mensch springt Malaria im Alltag nicht über.',
        zh: '人 → 蚊子 → 人：缺少任何一站，循环就断了。日常接触不会在人与人之间传染疟疾。',
        en: 'Human → mosquito → human: if one station is missing, the cycle is broken. In everyday life malaria does not jump from person to person.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fieber', tag: 0, hide: true, locked: ['tag'] },
      text: {
        de: 'Bei einer häufigen Form kommt das Fieber in Schüben, alle zwei Tage. Warum?',
        zh: '有一种常见类型每两天发一次烧。为什么？',
        en: 'In one common form the fever comes in bouts, every two days. Why?'
      },
      options: [
        { de: 'Weil alle zwei Tage eine Mücke sticht.', zh: '因为每两天有蚊子叮一次。', en: 'Because a mosquito bites every two days.' },
        { de: 'Weil der Körper sich jeden zweiten Tag ausruht.', zh: '因为身体每隔一天休息。', en: 'Because the body rests every second day.' },
        {
          de: 'Weil die befallenen Blutkörperchen fast gleichzeitig platzen.',
          zh: '因为受感染的红细胞几乎同时破裂。',
          en: 'Because the infected blood cells burst almost at the same time.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fieber', tag: 0, reset: true },
      text: {
        de: 'Gehe Tag für Tag bis **Tag 6**. Wie viele Zellen sind dann befallen?',
        zh: '一天一天走到**第 6 天**。这时有多少细胞受感染？',
        en: 'Go day by day up to **day 6**. How many cells are infected then?'
      },
      goal: s => s.seen.includes('f:6') && s.seen.includes('f:2'),
      done: {
        de: 'Aus 1 werden in unserem Modell 10, 100, 1000. Bei jedem Platzen gelangen Abfallstoffe ins Blut, und das löst den Fieberschub aus. Nach zwei Wochen wären es 10 Millionen.',
        zh: '在模型里 1 变成 10、100、1000。每次破裂都有废物进入血液，引起发烧。两周后就是 1000 万。',
        en: 'In our model 1 becomes 10, 100, 1000. At each bursting waste gets into the blood, and this sets off the bout of fever. After two weeks it would be 10 million.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schutz', netz: false, hide: true, locked: ['netz', 'wasser', 'medi'] },
      text: {
        de: 'In einem Dorf steckt ein Kranker über die Mücken im Schnitt 4 weitere Menschen an. Bettnetze senken das auf 1,6. Was geschieht mit der Zahl der Kranken?',
        zh: '在一个村子里，一个病人平均通过蚊子传染 4 个人。蚊帐把它降到 1.6。病人数量会怎样？',
        en: 'In a village one sick person infects 4 others on average by way of the mosquitoes. Bed nets lower this to 1.6. What happens to the number of sick people?'
      },
      options: [
        { de: 'Sie wächst weiter, nur langsamer.', zh: '继续增长，只是更慢。', en: 'It keeps growing, only more slowly.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie sinkt.', zh: '下降。', en: 'It falls.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schutz', netz: false, wasser: false, medi: false, reset: true },
      text: { de: 'Finde eine Kombination, mit der die Krankheit **verschwindet**.', zh: '找出能让疾病**消失**的组合。', en: 'Find a combination that makes the disease **disappear**.' },
      goal: s => s.seen.includes('r:lt1'),
      done: {
        de: 'Entscheidend ist die Grenze 1: Steckt ein Kranker im Schnitt weniger als einen weiteren an, stirbt die Krankheit aus. Keine einzelne Maßnahme reicht hier, erst mehrere zusammen.',
        zh: '关键是界限 1：如果一个病人平均传染不到一个人，疾病就会消失。这里任何单一措施都不够，要几种一起用。',
        en: 'The limit 1 is decisive: if one sick person infects fewer than one other on average, the disease dies out. No single measure is enough here, only several together.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Mücke sticht einen Malariakranken. Zwei Tage später sticht sie einen Gesunden. Wird er dadurch krank?',
            zh: '一只蚊子叮了疟疾病人，两天后又叮了健康人。这会让他得病吗？',
            en: 'A mosquito bites someone with malaria. Two days later it bites a healthy person. Does this make them ill?'
          },
          options: [
            { de: 'Ja, sicher.', zh: '会，一定会。', en: 'Yes, certainly.' },
            { de: 'Nein, die Parasiten sind in der Mücke noch nicht reif.', zh: '不会，寄生虫在蚊子体内还没成熟。', en: 'No, the parasites in the mosquito are not ripe yet.' },
            { de: 'Nein, eine Mücke sticht nur einmal im Leben.', zh: '不会，蚊子一生只叮一次。', en: 'No, a mosquito bites only once in its life.' }
          ],
          answer: 1,
          explain: { de: 'Sie brauchen dort erst 10 bis 14 Tage.', zh: '它们在那里需要 10 到 14 天。', en: 'They need 10 to 14 days there first.' }
        },
        {
          q: {
            de: 'Warum hilft es, Regentonnen abzudecken und Pfützen trockenzulegen?',
            zh: '盖住雨水桶、排干积水为什么有用？',
            en: 'Why does it help to cover rain barrels and drain puddles?'
          },
          options: [
            { de: 'Weil der Parasit im Wasser lebt.', zh: '因为寄生虫生活在水里。', en: 'Because the parasite lives in the water.' },
            { de: 'Weil Menschen das Wasser trinken.', zh: '因为人会喝这些水。', en: 'Because people drink the water.' },
            { de: 'Weil Mücken ihre Eier ins Wasser legen.', zh: '因为蚊子把卵产在水里。', en: 'Because mosquitoes lay their eggs in water.' }
          ],
          answer: 2,
          explain: { de: 'Weniger Brutplätze heißt weniger Mücken.', zh: '繁殖地少，蚊子就少。', en: 'Fewer breeding places mean fewer mosquitoes.' }
        },
        {
          q: {
            de: 'Ein Kranker steckt im Schnitt 0,8 weitere an. Anfangs sind 100 Menschen krank. Wie viele Neue sind es in der nächsten Runde?',
            zh: '一个病人平均传染 0.8 人。开始有 100 个病人，下一轮有多少新病人？',
            en: 'One sick person infects 0.8 others on average. At first 100 people are ill. How many new ones are there in the next round?'
          },
          options: [{ de: '80', zh: '80', en: '80' }, { de: '108', zh: '108', en: '108' }, { de: '180', zh: '180', en: '180' }],
          answer: 0,
          explain: { de: '100 · 0,8 = 80, danach 64, dann 51 …', zh: '100 · 0.8 = 80，然后 64，再是 51……', en: '100 · 0.8 = 80, then 64, then 51 …' }
        }
      ]
    }
  ]
});
