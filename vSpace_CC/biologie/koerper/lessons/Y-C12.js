/* Y-C12 · Blutgefäße: Arterien, Kapillaren, Venen / 血管：动脉、毛细血管、静脉 / Blood vessels: arteries, capillaries, veins */
Lab.lesson({
  id: 'Y-C12',
  requires: [{ src: 'sims/ader3d.js', module: true }],
  sim: () => Sims.ader3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'druck', ort: 1, reset: true, locked: ['ort'] },
      text: {
        de: 'Das Herz drückt das Blut in die daumendicke **Aorta**. Sie verzweigt sich in **Arterien**, immer feiner, bis zu den **Kapillaren**. Die sind so eng, dass sich die roten Blutzellen einzeln hindurchzwängen.\n\nDanach sammeln **Venen** das Blut wieder ein, und die **Hohlvene** bringt es zum Herzen zurück.',
        zh: '心脏把血液压进拇指粗的**主动脉**。它分成一条条**动脉**，越分越细，直到**毛细血管**。毛细血管细得只能让红细胞一个一个挤过去。\n\n之后**静脉**再把血液收集起来，由**腔静脉**送回心脏。',
        en: 'The heart pushes the blood into the **aorta**, as thick as a thumb. It branches into **arteries**, finer and finer, down to the **capillaries**. These are so narrow that the red blood cells squeeze through one by one.\n\nAfter that **veins** collect the blood again, and the **vena cava** brings it back to the heart.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'druck', ort: 1, reset: true },
      text: {
        de: 'Miss den Druck an **allen fünf Stellen**. Zwischen welchen beiden fällt er am stärksten?',
        zh: '在**全部五个位置**测量压力。哪两处之间下降最多？',
        en: 'Measure the pressure at **all five places**. Between which two does it fall most?'
      },
      goal: s => [1, 2, 3, 4, 5].every(i => s.seen.includes('d:' + i)),
      done: {
        de: 'Von den Arterien zu den Kapillaren: von 90 auf 25 mmHg. Dort liegen die feinsten Arterien, die **Arteriolen**, mit viel Reibung. In den Venen ist vom Druck des Herzens fast nichts mehr übrig.',
        zh: '从动脉到毛细血管：由 90 降到 25 mmHg。中间是最细的动脉，叫**微动脉**，摩擦很大。到了静脉，心脏给的压力几乎不剩了。',
        en: 'From the arteries to the capillaries: from 90 to 25 mmHg. There lie the finest arteries, the **arterioles**, with a lot of friction. In the veins almost nothing is left of the pressure from the heart.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tempo', ort: 1, hide: true, locked: ['ort'] },
      text: {
        de: 'In der Aorta fließt das Blut mit 20 cm pro Sekunde. Eine Kapillare ist dünner als ein Haar, aber **Milliarden** von ihnen liegen nebeneinander. Wie schnell fließt das Blut in ihnen?',
        zh: '主动脉里的血液每秒流 20 cm。一根毛细血管比头发还细，但有**几十亿**根并排着。血液在里面流得多快？',
        en: 'In the aorta the blood flows at 20 cm per second. A capillary is thinner than a hair, but **billions** of them lie side by side. How fast does the blood flow in them?'
      },
      options: [
        { de: 'viel schneller, weil es so eng ist', zh: '快得多，因为很窄', en: 'much faster because it is so narrow' },
        { de: 'gleich schnell', zh: '一样快', en: 'equally fast' },
        { de: 'viel langsamer', zh: '慢得多', en: 'much more slowly' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tempo', ort: 1, reset: true },
      text: {
        de: 'Vergleiche **Aorta, Kapillaren und Hohlvene**. Achte auf den Querschnitt aller Gefäße zusammen.',
        zh: '比较**主动脉、毛细血管和腔静脉**。注意所有血管加起来的横截面积。',
        en: 'Compare **aorta, capillaries and vena cava**. Pay attention to the cross-section of all the vessels together.'
      },
      goal: s => [1, 3, 5].every(i => s.seen.includes('v:' + i)),
      done: {
        de: 'In den Kapillaren sind es nur **0,03 cm/s**. Zusammen haben sie 2500 cm² Querschnitt, die Aorta nur 4. Das Blut verteilt sich wie ein Fluss, der in einen breiten See mündet. Das ist nützlich: So bleibt Zeit, Sauerstoff und Nährstoffe abzugeben.',
        zh: '毛细血管里只有 **0.03 cm/s**。它们合起来的横截面积有 2500 cm²，主动脉只有 4。血液像河水流进宽阔的湖里一样分散开来。这很有好处：有时间把氧气和养分交出去。',
        en: 'In the capillaries it is only **0.03 cm/s**. Together they have a cross-section of 2500 cm², the aorta only 4. The blood spreads out like a river flowing into a broad lake. This is useful: there is time to hand over oxygen and nutrients.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bein', haltung: 'steh', klappe: 'heil', hide: true, locked: ['haltung', 'klappe'] },
      text: {
        de: 'Ein Mensch steht lange still. In den Venen seiner Füße lastet das ganze Blut darüber: 90 mmHg. Nun **geht er los**. Was macht der Druck in den Fußvenen?',
        zh: '一个人站着很久不动。上方所有血液都压在脚部静脉上：90 mmHg。现在他**开始走路**。脚部静脉的压力会怎样？',
        en: 'A person stands still for a long time. All the blood above weighs on the veins of the feet: 90 mmHg. Now the person **starts walking**. What does the pressure in the veins of the feet do?'
      },
      options: [
        { de: 'Er sinkt deutlich.', zh: '明显下降。', en: 'It falls clearly.' },
        { de: 'Er steigt, weil das Herz stärker pumpt.', zh: '上升，因为心脏泵得更用力。', en: 'It rises because the heart pumps more strongly.' },
        { de: 'Er bleibt bei 90.', zh: '保持 90。', en: 'It stays at 90.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bein', haltung: 'steh', klappe: 'heil', reset: true },
      text: {
        de: 'Lass den Menschen gehen: erst mit **dichten**, dann mit **undichten** Venenklappen.',
        zh: '让这个人走路：先用**关得严**的静脉瓣，再用**关不严**的。',
        en: 'Let the person walk: first with **tight**, then with **leaky** valves in the vein.'
      },
      goal: s => s.seen.includes('b:geh:heil') && s.seen.includes('b:geh:kaputt'),
      done: {
        de: 'Beim Gehen drückt der Wadenmuskel die Vene zusammen und presst das Blut nach oben. Die **Venenklappen** lassen es nicht zurück: Der Druck sinkt auf 25 mmHg. Sind sie undicht, sackt ein Teil wieder ab, und es bleiben 60.',
        zh: '走路时，小腿肌肉挤压静脉，把血液往上推。**静脉瓣**不让它流回来：压力降到 25 mmHg。如果瓣膜关不严，一部分血液又落下去，压力停在 60。',
        en: 'When walking, the calf muscle squeezes the vein and presses the blood upwards. The **valves** do not let it back: the pressure falls to 25 mmHg. If they are leaky, part of it sinks down again, and 60 are left.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bein', haltung: 'geh', klappe: 'heil', locked: ['haltung', 'klappe'] },
      text: {
        de: 'Der Wadenmuskel heißt deshalb auch das **„zweite Herz“**. Wer stundenlang stillsteht, dem versackt Blut in den Beinen: Soldaten beim Appell fallen manchmal in Ohnmacht.\n\nSind die Klappen dauerhaft undicht, dehnen sich die Venen und werden als **Krampfadern** sichtbar. Bewegung hilft vorzubeugen.',
        zh: '所以小腿肌肉也被称为**“第二颗心脏”**。几小时站着不动，血液就会淤在腿里：列队的士兵有时会晕倒。\n\n如果瓣膜长期关不严，静脉会被撑大，变成看得见的**静脉曲张**。多活动有助于预防。',
        en: 'That is why the calf muscle is also called the **"second heart"**. If you stand still for hours, blood collects in your legs: soldiers on parade sometimes faint.\n\nIf the valves stay leaky, the veins stretch and become visible as **varicose veins**. Movement helps to prevent this.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Durch welche Gefäße fließt das Blut am langsamsten?', zh: '血液在哪种血管里流得最慢？', en: 'Through which vessels does the blood flow most slowly?' },
          options: [
            { de: 'durch die Venen', zh: '静脉', en: 'through the veins' },
            { de: 'durch die Kapillaren', zh: '毛细血管', en: 'through the capillaries' },
            { de: 'durch die Arterien', zh: '动脉', en: 'through the arteries' }
          ],
          answer: 1,
          explain: { de: 'Sie haben zusammen den größten Querschnitt.', zh: '它们合起来的横截面积最大。', en: 'Together they have the largest cross-section.' }
        },
        {
          q: { de: 'Warum haben Arterien dickere Wände als Venen?', zh: '动脉壁为什么比静脉壁厚？', en: 'Why do arteries have thicker walls than veins?' },
          options: [
            { de: 'Weil in ihnen mehr Druck herrscht.', zh: '因为里面的压力更大。', en: 'Because there is more pressure in them.' },
            { de: 'Weil sie weiter vom Herzen entfernt sind.', zh: '因为它们离心脏更远。', en: 'Because they are farther from the heart.' },
            { de: 'Weil sie die Venenklappen tragen.', zh: '因为它们带有静脉瓣。', en: 'Because they carry the valves.' }
          ],
          answer: 0,
          explain: { de: 'Rund 90 gegen 8 mmHg', zh: '约 90 对 8 mmHg', en: 'About 90 against 8 mmHg' }
        },
        {
          q: {
            de: 'Was hilft auf einem langen Flug am besten gegen geschwollene Füße?',
            zh: '长途飞行时，怎样最能防止脚肿？',
            en: 'What helps best against swollen feet on a long flight?'
          },
          options: [
            { de: 'die Luft anhalten', zh: '屏住呼吸', en: 'holding your breath' },
            { de: 'ganz still sitzen', zh: '坐着一动不动', en: 'sitting quite still' },
            { de: 'immer wieder die Füße wippen', zh: '不时地上下活动脚', en: 'moving your feet up and down again and again' }
          ],
          answer: 2,
          explain: { de: 'So arbeitet die Muskelpumpe auch im Sitzen.', zh: '这样坐着时肌肉泵也在工作。', en: 'In this way the muscle pump works even when you are sitting.' }
        }
      ]
    }
  ]
});
