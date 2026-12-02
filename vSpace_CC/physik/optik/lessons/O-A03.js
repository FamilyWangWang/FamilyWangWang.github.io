/* O-A03 · Wie wir sehen / 我们怎样看见物体 / How we see */
Lab.lesson({
  id: 'O-A03',
  requires: ['sims/shadow.js', { src: 'sims/shadow3d.js', module: true }],
  sim: () => Sims.shadow3d({ mode: 'see', d: 60 }),
  steps: [
    {
      type: 'explain',
      sim: { d: 60, on: true, card: 'none', locked: ['on', 'card'] },
      text: {
        de: 'Wie sehen wir eigentlich etwas? Viele Menschen dachten früher, aus den Augen kämen „Sehstrahlen“. Das stimmt nicht!\n\nWir sehen etwas nur, wenn **Licht in unser Auge** fällt.\n\nIm 3D-Bild beleuchtet eine Lampe einen roten Ball. Daneben steht ein Auge. Die gelben Pfeile zeigen den Weg des Lichts.',
        zh: '我们到底是怎样看见东西的？以前很多人以为，眼睛会发出“视线”。这是错的！\n\n只有当**光进入我们的眼睛**时，我们才能看见东西。\n\n3D 画面里，一盏灯照着一个红球，旁边有一只眼睛。黄色箭头表示光走的路。',
        en: 'How do we actually see something? People used to think that "vision rays" came out of the eyes. That is wrong!\n\nWe only see something when **light enters our eye**.\n\nIn the 3D view a lamp lights up a red ball. Next to it is an eye. The yellow arrows show the path of the light.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['on', 'card'] },
      text: {
        de: 'Der Ball ist keine Lichtquelle. Aber er wirft das Licht, das auf ihn fällt, **nach allen Seiten** zurück. Das nennt man [[streuung]].\n\nEin kleiner Teil dieses Lichts gelangt ins Auge – darum sieht das Auge den Ball. Der Lichtweg ist also:\n\n**Lichtquelle → Gegenstand → Auge**',
        zh: '球不是光源。但它会把照到它上面的光**向四面八方**反射出去，这叫做[[streuung]]。\n\n其中一小部分光进入了眼睛——所以眼睛能看见球。光的路径是：\n\n**光源 → 物体 → 眼睛**',
        en: 'The ball is not a light source. But it sends the light that falls on it back **in all directions**. This is called [[streuung]].\n\nA small part of this light reaches the eye – that is why the eye sees the ball. So the light path is:\n\n**light source → object → eye**'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['on', 'card'] },
      text: {
        de: 'Der Raum ist völlig dunkel, und du schaltest die Lampe aus. Kann das Auge den Ball noch sehen, wenn es sich lange genug an die Dunkelheit gewöhnt?',
        zh: '房间完全黑了，你把灯也关掉。如果眼睛在黑暗中适应足够长的时间，还能看见球吗？',
        en: 'The room is completely dark and you switch off the lamp. Can the eye still see the ball if it gets used to the dark for long enough?'
      },
      options: [
        { de: 'Nein, niemals – es kommt kein Licht ins Auge.', zh: '不能，永远看不见——没有光进入眼睛。', en: 'No, never – no light enters the eye.' },
        { de: 'Ja, ganz schwach nach einer Weile.', zh: '能，过一会儿就能隐约看见。', en: 'Yes, faintly after a while.' },
        { de: 'Ja, wenn man sich sehr anstrengt.', zh: '能，只要使劲看。', en: 'Yes, if you try very hard.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['card'] },
      text: {
        de: 'Schalte die Lampe **aus** und schau auf das Bild „Das sieht das Auge“.',
        zh: '把灯**关掉**，看看“眼睛看到的”那张小图。',
        en: 'Switch the lamp **off** and look at the picture "What the eye sees".'
      },
      goal: s => !s.on,
      done: {
        de: 'Alles schwarz. Ohne Licht kann vom Ball nichts ins Auge kommen. Auch Katzen und Eulen sehen in **völliger** Dunkelheit nichts – sie brauchen nur viel weniger Licht als wir.',
        zh: '一片漆黑。没有光，球就没有光能进入眼睛。即使猫和猫头鹰，在**完全**黑暗中也看不见——它们只是比我们需要的光少得多。',
        en: 'All black. Without light nothing can travel from the ball into the eye. Even cats and owls see nothing in **complete** darkness – they just need much less light than we do.'
      }
    },
    {
      type: 'task',
      sim: { on: true, card: 'none', locked: ['on'] },
      text: {
        de: 'Die Lampe ist wieder an. Stelle eine **Pappe zwischen Lampe und Ball**.',
        zh: '灯又开了。在**灯和球之间**放一块硬纸板。',
        en: 'The lamp is on again. Put a piece of **cardboard between the lamp and the ball**.'
      },
      goal: s => s.on && s.card === 'lamp',
      done: {
        de: 'Der Ball liegt jetzt im Schatten der Pappe. Es fällt kein Licht auf ihn, also kann er auch keines zum Auge streuen – er ist (fast) unsichtbar.',
        zh: '球现在处在纸板的影子里。没有光照到它，它也就没有光可以散射到眼睛里——几乎看不见了。',
        en: 'The ball is now in the shadow of the cardboard. No light falls on it, so it cannot scatter any to the eye – it is (almost) invisible.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['on'] },
      text: {
        de: 'Und jetzt: Stelle die Pappe **zwischen Ball und Auge**.',
        zh: '再试试：把纸板放在**球和眼睛之间**。',
        en: 'And now: put the cardboard **between the ball and the eye**.'
      },
      goal: s => s.on && s.card === 'eye',
      done: {
        de: 'Der Ball ist hell beleuchtet – aber sein Licht kommt nicht am Karton vorbei. Das Auge sieht nur die Pappe. Damit wir etwas sehen, muss der **ganze Lichtweg** frei sein.',
        zh: '球被照得很亮——但它的光过不了纸板。眼睛只看到纸板。要看见一个物体，**整条光路**都必须畅通。',
        en: 'The ball is brightly lit – but its light cannot get past the cardboard. The eye only sees the cardboard. For us to see something, the **whole light path** must be clear.'
      }
    },
    {
      type: 'explain',
      sim: { card: 'none', locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Wir sehen etwas, wenn **Licht von ihm in unser Auge** gelangt.</li><li>Lichtquellen senden ihr Licht direkt ins Auge.</li><li>Beleuchtete Körper **streuen** das Licht, das auf sie fällt, in alle Richtungen.</li><li>Lichtweg: **Lichtquelle → Gegenstand → Auge**. Ist er unterbrochen, sehen wir den Gegenstand nicht.</li></ul>\n\nÜbrigens: Einen Lichtstrahl, der quer durch den Raum geht, sieht man normalerweise **nicht** – nur, wenn Staub, Nebel oder Rauch einen Teil des Lichts zu deinem Auge streut.',
        zh: '**小结**\n\n<ul><li>只有**物体的光进入我们的眼睛**，我们才能看见它。</li><li>光源直接把光射进眼睛。</li><li>被照亮的物体把照在它上面的光向各个方向**散射**出去。</li><li>光路：**光源 → 物体 → 眼睛**。光路被挡住，就看不见物体。</li></ul>\n\n顺便说一句：一束横穿房间的光，平时是**看不见**的——只有空气里有灰尘、雾或烟，把一部分光散射到你眼睛里时，才能看见它。',
        en: '**Summary**\n\n<ul><li>We see something when **light from it reaches our eye**.</li><li>Light sources send their light directly into the eye.</li><li>Illuminated objects **scatter** the light falling on them in all directions.</li><li>Light path: **light source → object → eye**. If it is interrupted, we do not see the object.</li></ul>\n\nBy the way: a light beam crossing the room is normally **invisible** – you only see it when dust, fog or smoke scatters some of the light towards your eye.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum kannst du dieses Buch sehen?', zh: '你为什么能看见这本书？', en: 'Why can you see this book?' },
          options: [{ de: 'Licht fällt auf das Buch und wird von dort in mein Auge gestreut.', zh: '光照到书上，又从书散射进我的眼睛。', en: 'Light falls on the book and is scattered from it into my eye.' }, { de: 'Meine Augen senden Sehstrahlen zum Buch.', zh: '我的眼睛向书发出视线。', en: 'My eyes send vision rays to the book.' }, { de: 'Das Buch leuchtet selbst.', zh: '书自己会发光。', en: 'The book glows by itself.' }],
          answer: 0,
          explain: { de: 'Das Buch ist keine Lichtquelle. Licht von einer Lampe oder der Sonne fällt darauf und wird in alle Richtungen gestreut – ein Teil davon gelangt in dein Auge. Augen senden keine Strahlen aus.', zh: '书不是光源。灯或太阳的光照到书上，向各个方向散射——其中一部分进入你的眼睛。眼睛并不发出光线。', en: 'The book is not a light source. Light from a lamp or the Sun falls on it and is scattered in all directions – part of it reaches your eye. Eyes do not send out rays.' }
        },
        {
          q: { de: 'Welcher Lichtweg ist richtig?', zh: '哪条光路是正确的？', en: 'Which light path is correct?' },
          options: [{ de: 'Sonne → Baum → Auge', zh: '太阳 → 树 → 眼睛', en: 'Sun → tree → eye' }, { de: 'Auge → Baum → Sonne', zh: '眼睛 → 树 → 太阳', en: 'eye → tree → Sun' }, { de: 'Baum → Sonne → Auge', zh: '树 → 太阳 → 眼睛', en: 'tree → Sun → eye' }],
          answer: 0,
          explain: { de: 'Das Licht kommt immer von der Lichtquelle: Lichtquelle → Gegenstand → Auge. Die Sonne beleuchtet den Baum, der Baum streut das Licht in dein Auge.', zh: '光总是从光源出发：光源 → 物体 → 眼睛。太阳照亮树，树把光散射进你的眼睛。', en: 'Light always starts at the light source: light source → object → eye. The Sun lights up the tree, and the tree scatters the light into your eye.' }
        },
        {
          q: { de: 'Warum siehst du im Kino den Lichtkegel des Projektors manchmal in der Luft?', zh: '为什么在电影院里有时能看到放映机射出的光柱？', en: 'Why can you sometimes see the projector beam in the air at the cinema?' },
          options: [{ de: 'Staub in der Luft streut Licht in die Augen.', zh: '空气中的灰尘把光散射进眼睛。', en: 'Dust in the air scatters light into the eyes.' }, { de: 'Licht ist immer von der Seite sichtbar.', zh: '光从侧面看总是看得见的。', en: 'Light is always visible from the side.' }, { de: 'Der Projektor sendet gelbe Strahlen.', zh: '放映机发出黄色的光线。', en: 'The projector sends out yellow rays.' }],
          answer: 0,
          explain: { de: 'Ein Lichtbündel selbst sieht man von der Seite nicht – nur, wenn etwas Licht in die Augen lenkt. Staubteilchen in der Luft streuen ein wenig Licht zur Seite; in sauberer Luft wäre der Kegel unsichtbar.', zh: '从侧面是看不见光束本身的——只有当某种东西把光送进眼睛时才能看见。空气中的灰尘颗粒把一点光散射到侧面；在干净的空气里，这个光锥是看不见的。', en: 'A beam of light itself cannot be seen from the side – only when something sends light into the eyes. Dust particles in the air scatter a little light sideways; in clean air the cone would be invisible.' }
        }
      ]
    }
  ]
});
