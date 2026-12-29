/* Y-C14 · Das Lymphsystem: Abfluss und Wachposten / 淋巴系统：排水管与哨所 / The lymph system: drain and guard post */
Lab.lesson({
  id: 'Y-C14',
  requires: [{ src: 'sims/lymphe3d.js', module: true }],
  sim: () => Sims.lymphe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bilanz', ab: 2, tage: 0, reset: true, locked: ['ab', 'tage'] },
      text: {
        de: 'Neben den Blutgefäßen hast du ein zweites Netz von Röhren: die **Lymphgefäße** (hier grün). Kaum jemand kennt sie, dabei könntest du ohne sie nicht leben.\n\nIm Kasten siehst du ein Stück Gewebe mit einem feinen Blutgefäß.',
        zh: '除了血管，你身体里还有第二套管道网：**淋巴管**（这里是绿色）。很少有人知道它，可没有它你活不了。\n\n方块里是一小块组织，里面有一根细血管。',
        en: 'Besides the blood vessels you have a second net of tubes: the **lymph vessels** (green here). Hardly anybody knows them, yet you could not live without them.\n\nIn the box you see a piece of tissue with a fine blood vessel.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bilanz', ab: 2, tage: 0, hide: true, locked: ['ab', 'tage'] },
      text: {
        de: 'Jeden Tag sickern rund 20 Liter Wasser aus den feinen Blutgefäßen ins Gewebe. 18 Liter kehren direkt ins Blut zurück. Wohin gehen die übrigen 2 Liter?',
        zh: '每天约有 20 升水从毛细血管渗进组织，其中 18 升直接回到血液。剩下的 2 升去哪里了？',
        en: 'Every day about 20 litres of water seep from the fine blood vessels into the tissue. 18 litres return straight into the blood. Where do the other 2 litres go?'
      },
      options: [
        { de: 'Sie werden ausgeschwitzt.', zh: '变成汗。', en: 'They are sweated out.' },
        { de: 'Sie bleiben für immer im Gewebe.', zh: '永远留在组织里。', en: 'They stay in the tissue for ever.' },
        { de: 'Sie fließen durch Lymphgefäße zurück ins Blut.', zh: '经淋巴管流回血液。', en: 'They flow back into the blood through lymph vessels.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bilanz', ab: 2, tage: 1, reset: true },
      text: {
        de: 'Was wäre ohne Lymphgefäße? Stelle den Abfluss auf **0 l** und warte **3 Tage**.',
        zh: '没有淋巴管会怎样？把流走的量调到 **0 l**，等 **3 天**。',
        en: 'What would happen without lymph vessels? Set the drain to **0 l** and wait **3 days**.'
      },
      goal: s => s.seen.includes('b:0:3'),
      done: {
        de: '6 Liter Wasser zu viel im Gewebe! So entsteht eine Schwellung, ein **Lymphödem**. Es kommt vor, wenn Lymphgefäße verletzt oder verstopft sind.',
        zh: '组织里多出 6 升水！这样就会肿起来，叫**淋巴水肿**。淋巴管受伤或堵塞时会出现。',
        en: '6 litres too much water in the tissue! This makes a swelling, a **lymphoedema**. It happens when lymph vessels are injured or blocked.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pumpe', mode: 'steh', klappe: true, hide: true, locked: ['mode', 'klappe'] },
      text: {
        de: 'Das Blut wird vom Herzen gepumpt. Was bringt die Lymphe vor allem aus den Beinen nach oben?',
        zh: '血液由心脏推动。腿里的淋巴液主要靠什么向上流？',
        en: 'The blood is pumped by the heart. What mainly brings the lymph up from the legs?'
      },
      options: [
        { de: 'auch der Herzschlag', zh: '也是心跳', en: 'the heartbeat as well' },
        { de: 'Muskeln drücken, Klappen sperren den Rückweg', zh: '肌肉挤压，瓣膜挡住退路', en: 'muscles squeeze, valves block the way back' },
        { de: 'die Schwerkraft', zh: '重力', en: 'gravity' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pumpe', mode: 'steh', klappe: true, reset: true },
      text: {
        de: 'Lass die Beine **gehen**, erst **mit** und dann **ohne** Klappen.',
        zh: '让腿**走起来**，先**有**瓣膜，再**没有**瓣膜。',
        en: 'Let the legs **walk**, first **with** and then **without** valves.'
      },
      goal: s => s.seen.includes('p:geh:1') && s.seen.includes('p:geh:0'),
      done: {
        de: 'Beides ist nötig: Der Muskel liefert den Druck, die Klappen geben die Richtung vor. Deshalb werden die Füße nach langem Sitzen im Flugzeug dick, und Gehen hilft.',
        zh: '两者缺一不可：肌肉提供压力，瓣膜决定方向。所以坐飞机久了脚会肿，走动就有帮助。',
        en: 'Both are needed: the muscle supplies the pressure, the valves give the direction. That is why feet swell after long sitting in a plane, and walking helps.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'knoten', st: 1, hide: true, locked: ['st'] },
      text: {
        de: 'Auf dem Weg zum Blut fließt die Lymphe durch **Lymphknoten**. Bei Halsweh sind die am Hals dick und tun weh. Warum?',
        zh: '淋巴液流回血液途中要经过**淋巴结**。喉咙痛时，脖子上的淋巴结又肿又痛。为什么？',
        en: 'On its way to the blood the lymph flows through **lymph nodes**. With a sore throat the ones in the neck are thick and hurt. Why?'
      },
      options: [
        { de: 'Dort vermehren sich gerade Abwehrzellen.', zh: '那里的免疫细胞正在大量繁殖。', en: 'Defence cells are multiplying there.' },
        { de: 'Dort sammelt sich Schleim aus dem Hals.', zh: '那里积了喉咙里的痰。', en: 'Mucus from the throat collects there.' },
        { de: 'Dort ist ein Muskel verkrampft.', zh: '那里的肌肉抽筋了。', en: 'A muscle is cramped there.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'knoten', st: 0, reset: true },
      text: { de: 'Verfolge eine Infektion, bis die **Bakterien weg** sind.', zh: '跟踪一次感染，直到**细菌消失**。', en: 'Follow an infection until the **bacteria are gone**.' },
      goal: s => [1, 2, 3].every(i => s.seen.includes('k:' + i)),
      done: {
        de: 'Der Knoten ist Filter und Treffpunkt zugleich. Von etwa zehntausend Abwehrzellen passt vielleicht eine zum Erreger. Im Knoten findet sie ihn schnell und teilt sich tausendfach.',
        zh: '淋巴结既是过滤器，又是会合点。大约上万个免疫细胞里，可能只有一个适合这种病原体。在淋巴结里它很快就能遇到，并分裂成千上万个。',
        en: 'The node is a filter and a meeting place at the same time. Of about ten thousand defence cells perhaps one matches the germ. In the node it finds it quickly and divides a thousandfold.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du hast einen entzündeten Splitter im Finger. Welche Lymphknoten könnten dick werden?',
            zh: '你手指里的刺发炎了。哪里的淋巴结可能肿大？',
            en: 'You have an inflamed splinter in your finger. Which lymph nodes might swell?'
          },
          options: [
            { de: 'die in der Leiste', zh: '腹股沟的', en: 'those in the groin' },
            { de: 'die in der Achsel', zh: '腋窝的', en: 'those in the armpit' },
            { de: 'alle im Körper gleich', zh: '全身都一样', en: 'all in the body alike' }
          ],
          answer: 1,
          explain: { de: 'Die Lymphe der Hand fließt durch den Arm zur Achsel.', zh: '手上的淋巴液经手臂流向腋窝。', en: 'The lymph of the hand flows through the arm to the armpit.' }
        },
        {
          q: { de: 'In welcher Richtung fließt Lymphe?', zh: '淋巴液朝哪个方向流？', en: 'In which direction does lymph flow?' },
          options: [
            { de: 'im Kreis wie das Blut', zh: '像血液一样循环', en: 'in a circle like the blood' },
            { de: 'vom Herzen ins Gewebe', zh: '从心脏流向组织', en: 'from the heart into the tissue' },
            { de: 'nur vom Gewebe zurück zum Blut', zh: '只从组织流回血液', en: 'only from the tissue back to the blood' }
          ],
          answer: 2,
          explain: {
            de: 'Sie beginnt blind im Gewebe und mündet nahe dem Herzen in eine Vene.',
            zh: '它在组织里从盲端开始，在心脏附近汇入静脉。',
            en: 'It begins with closed ends in the tissue and joins a vein near the heart.'
          }
        },
        {
          q: {
            de: 'Ein Patient muss wochenlang still liegen, seine Beine schwellen an. Was hilft gegen die Schwellung?',
            zh: '病人要静卧几周，腿肿了。什么能消肿？',
            en: 'A patient has to lie still for weeks and their legs swell. What helps against the swelling?'
          },
          options: [
            { de: 'Beine bewegen oder von außen sanft ausstreichen', zh: '活动双腿，或从外面轻轻按压推动', en: 'moving the legs or stroking them gently from outside' },
            { de: 'viel weniger trinken', zh: '大大减少喝水', en: 'drinking much less' },
            { de: 'die Beine nach unten hängen lassen', zh: '让腿垂下去', en: 'letting the legs hang down' }
          ],
          answer: 0,
          explain: { de: 'Druck von außen ersetzt die Muskelpumpe.', zh: '外部压力代替了肌肉泵。', en: 'Pressure from outside replaces the muscle pump.' }
        }
      ]
    }
  ]
});
