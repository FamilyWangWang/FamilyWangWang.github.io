/* TB-C01 · Der Bogen: Steine, die sich selbst halten / 石拱：自己站住的石块 / The arch: stones that hold themselves up */
Lab.lesson({
  id: 'TB-C01',
  requires: [{ src: 'sims/bogen3d.js', module: true }],
  sim: () => Sims.bogen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { form: 'rund', dicke: 0.8, last: 0, geruest: true, reset: true, locked: ['form', 'dicke', 'last', 'geruest'] },
      text: {
        de: 'Elf Steine, kein Mörtel, 10 Meter Spannweite. Beim Bauen liegen die Steine auf einem **Holzgerüst**. Erst wenn der letzte Stein ganz oben sitzt, nimmt man es weg.\n\nStein ist sehr druckfest, aber lose Steine kann man nicht ziehen: Sie fallen einfach auseinander. Trotzdem stehen solche Bögen seit 2000 Jahren.',
        zh: '十一块石头，不用灰浆，跨度 10 米。施工时石块放在**木架**上，等最顶上那块放好，才把木架拆掉。\n\n石头很耐压，但散石块受不了拉：一拉就分开。尽管如此，这样的拱已经站了 2000 年。',
        en: 'Eleven stones, no mortar, a span of 10 metres. During building the stones lie on a **wooden scaffold**. Only when the last stone sits at the very top is it taken away.\n\nStone withstands a great deal of pressure, but loose stones cannot be pulled: they simply come apart. All the same such arches have been standing for 2000 years.'
      }
    },
    {
      type: 'task',
      sim: { form: 'rund', dicke: 0.8, last: 0, geruest: true, reset: true, locked: ['form', 'last'] },
      text: {
        de: 'Nimm das Gerüst weg. Mach die Steine danach dünner als **0,6 m** und nimm das Gerüst noch einmal weg.',
        zh: '拆掉木架。然后把石块改得比 **0.6 m** 薄，再拆一次木架。',
        en: 'Take the scaffold away. Then make the stones thinner than **0.6 m** and take the scaffold away once more.'
      },
      goal: s => s.seen.includes('a:rund:steht') && s.seen.includes('a:rund:bricht'),
      done: {
        de: 'Der dicke Bogen steht, der dünne bricht ein. Im Bild siehst du warum: Die Kraft läuft auf einer gekrümmten Linie von Stein zu Stein. Solange sie **im Stein** bleibt, werden alle Fugen gedrückt. Verlässt sie ihn, klappt eine Fuge auf.',
        zh: '厚的拱站住了，薄的塌了。从图上能看出原因：力沿着一条弯曲的线，从一块石头传到另一块。只要这条线留**在石块里**，所有接缝都被压紧。一旦跑出去，接缝就会张开。',
        en: 'The thick arch stands, the thin one collapses. In the picture you see why: the force runs along a curved line from stone to stone. As long as it stays **in the stone**, all the joints are pressed together. If it leaves the stone, a joint opens.'
      }
    },
    {
      type: 'predict',
      sim: { form: 'flach', dicke: 0.8, last: 200, geruest: true, hide: true, locked: ['form', 'dicke', 'last', 'geruest'] },
      text: {
        de: 'Ein **flacher Bogen**: gleiche Spannweite, gleich dicke Steine, aber nur 2 m hoch statt 5 m. Er ist sogar leichter. Wie stark schiebt er seine Auflager zur Seite?',
        zh: '一座**扁拱**：跨度相同，石块同样厚，但只有 2 m 高，而不是 5 m。它甚至更轻。它向两侧推的力有多大？',
        en: 'A **flat arch**: the same span, equally thick stones, but only 2 m high instead of 5 m. It is even lighter. How strongly does it push its supports sideways?'
      },
      options: [
        { de: 'schwächer als der Halbkreis', zh: '比半圆拱小', en: 'less strongly than the semicircle' },
        { de: 'etwa gleich stark', zh: '差不多一样', en: 'about equally strongly' },
        { de: 'viel stärker als der Halbkreis', zh: '比半圆拱大得多', en: 'much more strongly than the semicircle' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { form: 'rund', dicke: 0.8, last: 200, geruest: true, reset: true, locked: ['dicke', 'last'] },
      text: {
        de: 'Die Widerlager an den Seiten sind jetzt sehr schwer. Lies den Schub nach außen ab, erst beim **Halbkreis**, dann beim **flachen Bogen**.',
        zh: '两侧的拱座现在很重。读出向外的推力，先看**半圆**，再看**扁拱**。',
        en: 'The abutments at the sides are very heavy now. Read off the outward thrust, first for the **semicircle**, then for the **flat arch**.'
      },
      goal: s => s.seen.includes('a:rund:steht') && s.seen.includes('a:flach:steht'),
      done: {
        de: '62 kN beim Halbkreis, 131 kN beim flachen Bogen: mehr als doppelt so viel! (100 kN entsprechen dem Gewicht von 10 Tonnen.) Du kennst das von einer Wäscheleine: Je flacher sie hängt, desto stärker zieht sie an den Pfosten.',
        zh: '半圆拱 62 kN，扁拱 131 kN：两倍还多！（100 kN 相当于 10 吨重物的重量。）晾衣绳也是这样：绷得越平，对柱子的拉力越大。',
        en: '62 kN for the semicircle, 131 kN for the flat arch: more than twice as much! (100 kN correspond to the weight of 10 tonnes.) You know this from a washing line: the flatter it hangs, the harder it pulls on the posts.'
      }
    },
    {
      type: 'predict',
      sim: { form: 'flach', dicke: 0.8, last: 0, geruest: true, hide: true, locked: ['form', 'dicke', 'last', 'geruest'] },
      text: {
        de: 'Jetzt sind die schweren Widerlager weg. Der flache Bogen steht nur auf dem Boden und wird allein durch Reibung gehalten. Das Gerüst wird entfernt. Was passiert?',
        zh: '现在把沉重的拱座撤掉。扁拱只是放在地面上，全靠摩擦力撑着。拆掉木架会怎样？',
        en: 'Now the heavy abutments are gone. The flat arch just stands on the ground and is held by friction alone. The scaffold is removed. What happens?'
      },
      options: [
        { de: 'Er steht, die Kraftlinie liegt ja im Stein.', zh: '站得住，力线毕竟在石块里。', en: 'It stands, for the line of force lies in the stone.' },
        { de: 'Seine Füße rutschen nach außen, und er stürzt ein.', zh: '两脚向外滑开，拱就塌了。', en: 'Its feet slide outwards and it collapses.' },
        { de: 'Er hebt in der Mitte ab.', zh: '中间会向上抬起。', en: 'It lifts off in the middle.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { form: 'flach', dicke: 0.8, last: 0, geruest: true, reset: true, locked: ['form', 'dicke'] },
      text: {
        de: 'Nimm das Gerüst weg und sieh zu. Mach dann die Widerlager so schwer, dass der flache Bogen stehen bleibt.',
        zh: '拆掉木架看看。然后加重拱座，直到扁拱能站住。',
        en: 'Take the scaffold away and watch. Then make the abutments so heavy that the flat arch stays up.'
      },
      goal: s => s.seen.includes('a:flach:rutscht') && s.seen.includes('a:flach:steht'),
      done: {
        de: 'Ab 120 kN je Seite hält es. Schwere Widerlager drücken fester auf den Boden, dann ist die Reibung größer. Alte Kathedralen haben deshalb außen mächtige Strebepfeiler: Sie halten dem Schub der Gewölbe stand.',
        zh: '每侧 120 kN 起就稳了。拱座越重，对地面压得越紧，摩擦力就越大。所以古老的大教堂外面有巨大的扶壁：它们顶住拱顶的推力。',
        en: 'From 120 kN on each side it holds. Heavy abutments press harder on the ground, then the friction is larger. That is why old cathedrals have mighty buttresses outside: they withstand the thrust of the vaults.'
      }
    },
    {
      type: 'explain',
      sim: { form: 'rund', dicke: 0.6, last: 0, geruest: false },
      text: {
        de: 'Ein Bogen ist ein Trick: Er verwandelt eine Last, die nach unten zieht, in Druck entlang der Steine. Und Druck ist das, was Stein am besten kann.\n\nDer Preis ist der Schub nach außen. Römische Aquädukte lösen das elegant: Ein Bogen lehnt sich an den nächsten. Der Schub des einen hebt den des anderen auf, und nur ganz außen braucht man schwere Widerlager.',
        zh: '拱是个妙招：它把向下的重力变成沿着石块的压力，而承受压力正是石头最擅长的。\n\n代价是向外的推力。罗马输水道解决得很漂亮：一个拱靠着下一个，彼此的推力互相抵消，只有最外边才需要沉重的拱座。',
        en: 'An arch is a trick: it turns a load that pulls downwards into pressure along the stones. And pressure is what stone is best at.\n\nThe price is the outward thrust. Roman aqueducts solve this elegantly: one arch leans against the next. The thrust of one cancels that of the other, and only at the far ends do you need heavy abutments.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum braucht man beim Bauen ein Gerüst?', zh: '施工时为什么需要木架？', en: 'Why is a scaffold needed during building?' },
          options: [
            {
              de: 'Weil der Bogen erst hält, wenn der letzte Stein sitzt.',
              zh: '因为最后一块石头放好后，拱才站得住。',
              en: 'Because the arch holds only when the last stone is in place.'
            },
            { de: 'Weil Stein zu weich ist.', zh: '因为石头太软。', en: 'Because stone is too soft.' },
            { de: 'Damit die Steine trocknen.', zh: '为了让石块晾干。', en: 'So that the stones can dry.' }
          ],
          answer: 0,
          explain: { de: 'Vorher fehlt den beiden Hälften der Gegendruck.', zh: '在那之前，两半边没有互相顶住的力。', en: 'Before that the two halves lack the counter-pressure.' }
        },
        {
          q: {
            de: 'Zwei Bögen sind gleich breit und gleich schwer. Welcher schiebt stärker nach außen?',
            zh: '两座拱一样宽、一样重。哪座向外推得更厉害？',
            en: 'Two arches are equally wide and equally heavy. Which pushes outwards more strongly?'
          },
          options: [
            { de: 'der höhere', zh: '高的', en: 'the higher one' },
            { de: 'der flachere', zh: '扁的', en: 'the flatter one' },
            { de: 'beide gleich', zh: '一样', en: 'both the same' }
          ],
          answer: 1,
          explain: { de: 'Je flacher, desto größer der Schub.', zh: '越扁，推力越大。', en: 'The flatter, the larger the thrust.' }
        },
        {
          q: { de: 'Woran liegt es, dass der dünne Halbkreis einbricht?', zh: '薄的半圆拱为什么会塌？', en: 'What is the reason that the thin semicircle collapses?' },
          options: [
            { de: 'Die Steine werden zerdrückt.', zh: '石块被压碎了。', en: 'The stones are crushed.' },
            { de: 'Die Steine sind zu leicht.', zh: '石块太轻。', en: 'The stones are too light.' },
            { de: 'Die Kraftlinie verlässt die Steine, und Fugen klappen auf.', zh: '力线跑出石块，接缝张开。', en: 'The line of force leaves the stones and joints open.' }
          ],
          answer: 2,
          explain: { de: 'Zerdrückt wird der Stein dabei noch lange nicht.', zh: '石头离被压碎还远着呢。', en: 'The stone is far from being crushed.' }
        }
      ]
    }
  ]
});
