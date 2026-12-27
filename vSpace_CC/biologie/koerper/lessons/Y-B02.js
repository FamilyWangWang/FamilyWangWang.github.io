/* Y-B02 · Das Herz: zwei Pumpen in einer / 心脏：合二为一的两个泵 / The heart: two pumps in one */
Lab.lesson({
  id: 'Y-B02',
  requires: [{ src: 'sims/herz3d.js', module: true }],
  sim: () => Sims.herz3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { ph: 60, lauf: true, f: 70, sv: 70, pumpe: false, reset: true, locked: ['f', 'sv', 'lauf'] },
      text: {
        de: 'Dein Herz ist ein Muskel, ungefähr so groß wie deine Faust. Hier ist es aufgeschnitten.\n\nEine Wand teilt es in zwei Hälften. Jede hat oben einen [[vorhof]] und unten eine [[herzkammer]]. Die rechte Hälfte pumpt Blut in die Lunge, die linke in den ganzen übrigen Körper. „Rechts“ und „links“ meint die Seiten des Menschen, dem das Herz gehört. Darum liegt rechts im Bild links.',
        zh: '你的心脏是一块肌肉，大约和你的拳头一样大。这里把它切开了。\n\n中间有一道壁把它分成两半。每一半上面是[[vorhof]]，下面是[[herzkammer]]。右半边把血液泵到肺，左半边泵到全身其他部位。“左”“右”指的是心脏主人的左右，所以右边在图中是左侧。',
        en: 'Your heart is a muscle, about as large as your fist. Here it is cut open.\n\nA wall divides it into two halves. Each has an [[vorhof]] at the top and a [[herzkammer]] at the bottom. The right half pumps blood into the lungs, the left half into all the rest of the body. "Right" and "left" mean the sides of the person the heart belongs to. That is why right is on the left in the picture.'
      }
    },
    {
      type: 'predict',
      sim: { ph: 60, lauf: false, f: 70, sv: 70, pumpe: false, hide: true, locked: ['f', 'sv', 'lauf', 'ph'] },
      text: {
        de: 'Zwischen Vorhof und Kammer sitzt eine [[segelklappe]], am Ausgang der Kammer eine [[taschenklappe]]. Gleich zieht sich die Kammer zusammen und presst das Blut in die Ader hinaus. Welche Klappe muss dabei zu sein?',
        zh: '心房和心室之间有[[segelklappe]]，心室出口处有[[taschenklappe]]。心室马上要收缩，把血液压进血管。这时哪个瓣膜必须关闭？',
        en: 'Between atrium and ventricle there is an [[segelklappe]], at the exit of the ventricle a [[taschenklappe]]. The ventricle is about to contract and push the blood out into the artery. Which valve must be closed then?'
      },
      options: [
        { de: 'die Taschenklappe am Ausgang', zh: '出口处的半月瓣', en: 'the semilunar valve at the exit' },
        { de: 'die Segelklappe zum Vorhof', zh: '通向心房的房室瓣', en: 'the atrioventricular valve to the atrium' },
        { de: 'keine von beiden', zh: '两个都不用关', en: 'neither of them' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { ph: 60, lauf: false, f: 70, sv: 70, pumpe: false, reset: true, locked: ['f', 'sv'] },
      text: {
        de: 'Das Herz ist angehalten. Gehe mit dem Regler durch einen ganzen Herzschlag und finde alle drei Abschnitte. Achte auf die Klappen.',
        zh: '心脏停住了。用滑块走完一次完整的心跳，找出全部三个阶段，注意瓣膜。',
        en: 'The heart is stopped. Use the slider to go through one whole heartbeat and find all three parts. Watch the valves.'
      },
      goal: s => ['vorhof', 'kammer', 'ruhe'].every(x => s.seen.includes('p:' + x)),
      done: {
        de: 'Erst ziehen sich die Vorhöfe zusammen, dann die Kammern, danach erschlafft alles und füllt sich neu. Die Klappen öffnen nur in eine Richtung, wie Türen ohne Klinke auf der anderen Seite. So kann das Blut nicht zurück.',
        zh: '先是心房收缩，然后心室收缩，之后全部放松并重新充满。瓣膜只朝一个方向打开，像另一面没有把手的门。所以血液不能倒流。',
        en: 'First the atria contract, then the ventricles, after that everything relaxes and fills again. The valves open in one direction only, like doors without a handle on the other side. So the blood cannot go back.'
      }
    },
    {
      type: 'predict',
      sim: { ph: 70, lauf: false, f: 70, sv: 70, pumpe: false, locked: ['f', 'sv', 'lauf', 'ph'] },
      text: {
        de: 'Beide Kammern pumpen pro Schlag gleich viel Blut. Trotzdem ist die Muskelwand der linken Kammer viel dicker. Warum?',
        zh: '两个心室每次跳动泵出的血一样多。可是左心室的肌肉壁厚得多。为什么？',
        en: 'Both ventricles pump the same amount of blood per beat. Even so, the muscle wall of the left ventricle is much thicker. Why?'
      },
      options: [
        {
          de: 'Sie muss das Blut mit viel höherem Druck durch den ganzen Körper pumpen.',
          zh: '它必须用高得多的压力把血泵到全身。',
          en: 'It has to pump the blood through the whole body at a much higher pressure.'
        },
        { de: 'Ihr Blut enthält mehr Sauerstoff und ist deshalb schwerer.', zh: '它的血含氧更多，所以更重。', en: 'Its blood contains more oxygen and is therefore heavier.' },
        { de: 'Sie schlägt häufiger als die rechte.', zh: '它跳得比右边更频繁。', en: 'It beats more often than the right one.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { ph: 60, lauf: true, f: 70, sv: 70, pumpe: true, reset: true, locked: ['lauf', 'f', 'sv'] },
      text: {
        de: 'Wie viel pumpt das Herz? In Ruhe schlägt es bei Erwachsenen etwa 70-mal pro Minute. Mit jedem Schlag wirft jede Kammer rund 70 mL Blut aus, das ist das [[schlagvolumen]].\n\n70 · 70 mL = 4900 mL = **4,9 L pro Minute**\n\nSo viel Blut hat ein Erwachsener ungefähr insgesamt. In einer Minute ist also im Mittel alles einmal herum.',
        zh: '心脏泵多少血？成年人安静时每分钟约跳 70 次。每跳一次，每个心室约射出 70 mL 血，这就是[[schlagvolumen]]。\n\n70 · 70 mL = 4900 mL = **每分钟 4.9 L**\n\n成年人全身的血大约就这么多。所以平均一分钟，血液就循环一遍。',
        en: 'How much does the heart pump? At rest it beats about 70 times a minute in adults. With each beat each ventricle throws out about 70 mL of blood, that is the [[schlagvolumen]].\n\n70 · 70 mL = 4900 mL = **4.9 L per minute**\n\nThat is roughly all the blood an adult has. So on average all of it goes round once in a minute.'
      }
    },
    {
      type: 'predict',
      sim: { ph: 60, lauf: true, f: 70, sv: 70, pumpe: true, locked: ['lauf', 'f', 'sv'] },
      text: {
        de: 'Ein Herz schlägt 70-mal pro Minute. Wie oft ist das ungefähr an einem ganzen Tag?',
        zh: '心脏每分钟跳 70 次。一整天大约跳多少次？',
        en: 'A heart beats 70 times a minute. Roughly how often is that in a whole day?'
      },
      options: [
        { de: '10 000-mal', zh: '1 万次', en: '10,000 times' },
        { de: '100 000-mal', zh: '10 万次', en: '100,000 times' },
        { de: '1 Million Mal', zh: '100 万次', en: '1 million times' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { ph: 60, lauf: true, f: 70, sv: 70, pumpe: true, reset: true, locked: [] },
      text: {
        de: 'Beim schnellen Laufen brauchen die Muskeln viel mehr Blut. Stelle mindestens 15 L pro Minute ein, aber mit höchstens 150 Schlägen pro Minute.',
        zh: '快跑时，肌肉需要多得多的血液。请调到每分钟至少 15 L，但心跳每分钟不超过 150 次。',
        en: 'When you run fast, the muscles need much more blood. Set at least 15 L per minute, but with no more than 150 beats per minute.'
      },
      goal: s => s.f <= 150 && s.f * s.sv >= 15000,
      done: {
        de: 'Zum Beispiel 150 · 100 mL = 15 L. Das Herz schlägt beim Sport also schneller **und** pumpt mehr pro Schlag. Wer regelmäßig trainiert, bekommt ein größeres [[schlagvolumen]] und braucht dafür weniger Schläge.',
        zh: '例如 150 · 100 mL = 15 L。可见运动时，心脏不仅跳得更快，**而且**每次泵得更多。经常锻炼的人[[schlagvolumen]]更大，需要的跳动次数更少。',
        en: 'For example 150 · 100 mL = 15 L. So during sport the heart beats faster **and** pumps more per beat. If you train regularly, your [[schlagvolumen]] grows and you need fewer beats.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welchen Weg nimmt das Blut, das aus dem Körper zum Herzen zurückkommt?',
            zh: '从身体流回心脏的血液走哪条路？',
            en: 'Which way does the blood take that comes back to the heart from the body?'
          },
          options: [
            { de: 'linke Herzhälfte, Lunge, rechte Herzhälfte, Körper', zh: '左半心、肺、右半心、身体', en: 'left half of the heart, lungs, right half of the heart, body' },
            { de: 'rechte Herzhälfte, linke Herzhälfte, Lunge, Körper', zh: '右半心、左半心、肺、身体', en: 'right half of the heart, left half of the heart, lungs, body' },
            { de: 'rechte Herzhälfte, Lunge, linke Herzhälfte, Körper', zh: '右半心、肺、左半心、身体', en: 'right half of the heart, lungs, left half of the heart, body' }
          ],
          answer: 2,
          explain: {
            de: 'Rechts kommt das sauerstoffarme Blut an, holt in der Lunge Sauerstoff und wird von links in den Körper gepumpt.',
            zh: '含氧少的血到达右边，在肺里得到氧气，再由左边泵到全身。',
            en: 'The blood low in oxygen arrives on the right, picks up oxygen in the lungs and is pumped into the body from the left.'
          }
        },
        {
          q: {
            de: 'Ein Herz schlägt 60-mal pro Minute und pumpt 80 mL pro Schlag. Wie viel ist das pro Minute?',
            zh: '某人的心脏每分钟跳 60 次，每次泵出 80 mL。每分钟是多少？',
            en: 'A heart beats 60 times a minute and pumps 80 mL per beat. How much is that per minute?'
          },
          options: [{ de: '4,8 L', zh: '4.8 L', en: '4.8 L' }, { de: '48 L', zh: '48 L', en: '48 L' }, { de: '1,4 L', zh: '1.4 L', en: '1.4 L' }],
          answer: 0,
          explain: { de: '60 · 80 mL = 4800 mL = 4,8 L.', zh: '60 · 80 mL = 4800 mL = 4.8 L。', en: '60 · 80 mL = 4800 mL = 4.8 L.' }
        },
        {
          q: {
            de: 'Eine Taschenklappe schließt nicht mehr dicht. Was ist die Folge?',
            zh: '一个半月瓣关不严了。后果是什么？',
            en: 'A semilunar valve no longer closes tightly. What is the result?'
          },
          options: [
            { de: 'Das Blut kann die Kammer nicht mehr verlassen.', zh: '血液无法离开心室。', en: 'The blood can no longer leave the ventricle.' },
            {
              de: 'Ein Teil des Blutes fließt aus der Ader in die Kammer zurück.',
              zh: '一部分血从血管倒流回心室。',
              en: 'Part of the blood flows back from the artery into the ventricle.'
            },
            { de: 'Blut fließt von der rechten in die linke Kammer.', zh: '血从右心室流到左心室。', en: 'Blood flows from the right into the left ventricle.' }
          ],
          answer: 1,
          explain: {
            de: 'Die Klappe soll genau das verhindern, wenn die Kammer erschlafft. Das Herz muss dann mehr arbeiten.',
            zh: '心室放松时，瓣膜正是要防止这种倒流。关不严，心脏就得更费力。',
            en: 'That is exactly what the valve should prevent when the ventricle relaxes. The heart then has to work harder.'
          }
        }
      ]
    }
  ]
});
