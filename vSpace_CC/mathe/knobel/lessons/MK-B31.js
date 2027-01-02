/* MK-B31 · Das kürzeste Rohrnetz: Nimm das Extreme / 最短的管线：抓住极端情形 / The shortest pipes: take the extreme case */
Lab.lesson({
  id: 'MK-B31',
  requires: [{ src: 'sims/extrem3d.js', module: true }],
  sim: () => Sims.extrem3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { feld: 0, anf: [2, 4, 0, 1, 3] },
      text: {
        de: 'Fünf Brunnen und fünf Häuser auf einer Wiese. Jedes Haus bekommt genau einen Brunnen und jeder Brunnen genau ein Haus. Alle Rohre sind gerade.\n\nRote Rohre **kreuzen** ein anderes. Tippst du zwei Rohre an, tauschen sie ihre Häuser.',
        zh: '草地上有五口水井和五栋房子。每栋房子配一口井，每口井配一栋房子，管子都是直的。\n\n红色的管子与别的管子**交叉**。点两根管子，它们就交换房子。',
        en: 'Five wells and five houses on a meadow. Every house gets exactly one well and every well exactly one house. All pipes are straight.\n\nRed pipes **cross** another one. If you tap two pipes, they exchange their houses.'
      }
    },
    {
      type: 'task',
      sim: { feld: 0, anf: [4, 3, 2, 1, 0], reset: true },
      text: {
        de: 'Tausche, bis sich **keine** Rohre mehr kreuzen. Beobachte dabei den Balken: Er zeigt die Gesamtlänge.',
        zh: '不断交换，直到**没有**交叉。同时观察柱子：它表示总长度。',
        en: 'Exchange until **no** pipes cross any more. Watch the bar: it shows the total length.'
      },
      goal: s => s.seen.includes('kr:0'),
      done: {
        de: 'Geschafft! Es gab am Anfang 8 Kreuzungen.\n\nIst das immer möglich, egal wo Brunnen und Häuser stehen? Ausprobieren beweist das nicht. Wir brauchen einen Grund.',
        zh: '成功了！一开始有 8 处交叉。\n\n不管井和房子在哪里，总能做到吗？试一试并不能证明。我们需要理由。',
        en: 'Done! There were 8 crossings at the beginning.\n\nIs this always possible, no matter where wells and houses stand? Trying does not prove it. We need a reason.'
      }
    },
    {
      type: 'predict',
      sim: { feld: 1, anf: [2, 3, 4, 1, 0], hide: true, locked: ['neu', 'tap'] },
      text: {
        de: 'Zwei Rohre **kreuzen** sich, und du tauschst ihre Häuser. Die anderen Rohre bleiben. Was passiert mit der Gesamtlänge?',
        zh: '两根管子**交叉**，你交换它们的房子，其余管子不变。总长度会怎样？',
        en: 'Two pipes **cross**, and you exchange their houses. The other pipes stay. What happens to the total length?'
      },
      options: [
        { de: 'Sie wird manchmal kürzer, manchmal länger.', zh: '有时变短，有时变长。', en: 'It sometimes gets shorter, sometimes longer.' },
        { de: 'Sie wird immer kürzer.', zh: '总是变短。', en: 'It always gets shorter.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { feld: 1, anf: [2, 3, 4, 1, 0], reset: true },
      text: {
        de: 'Prüfe es. Tausche zuerst zwei Rohre, die sich kreuzen. Suche danach einen Tausch, der das Netz **länger** macht. Was ist dort anders?',
        zh: '检验一下。先交换两根交叉的管子。再找一次使总长**变长**的交换。那里有什么不同？',
        en: 'Check it. First exchange two pipes that cross. Then look for an exchange that makes the network **longer**. What is different there?'
      },
      goal: s => s.seen.includes('kurz') && s.seen.includes('lang'),
      done: {
        de: 'Länger wird es nur, wenn sich die beiden Rohre **nicht** kreuzten.\n\nDer Grund: Zwei Rohre kreuzen sich im Punkt S. Die neuen Rohre verbinden dieselben Punkte direkt, statt über den Umweg S. Der direkte Weg ist kürzer.',
        zh: '只有当两根管子**不**交叉时，才可能变长。\n\n原因：两根管子交于点 S。新管子直接连接同样的点，不再绕道 S，直路更短。',
        en: 'It gets longer only if the two pipes did **not** cross.\n\nThe reason: two pipes cross at the point S. The new pipes join the same points directly instead of by the detour through S. The direct way is shorter.'
      }
    },
    {
      type: 'predict',
      sim: { feld: 1, anf: [4, 3, 2, 0, 1], hide: true, locked: ['neu', 'tap'] },
      text: {
        de: 'Nach einem Tausch können **neue** Kreuzungen mit anderen Rohren entstehen. Wir tauschen immer nur Rohre, die sich kreuzen. Hört das sicher irgendwann auf?',
        zh: '交换之后，可能与别的管子产生**新的**交叉。我们每次都只交换交叉的管子。这一定会停下来吗？',
        en: 'After an exchange **new** crossings with other pipes can arise. We always exchange only pipes that cross. Is it certain to stop at some point?'
      },
      options: [
        {
          de: 'Ja, denn die Länge sinkt jedes Mal, und es gibt nur endlich viele Netze.',
          zh: '会，因为每次长度都变小，而管线的连法只有有限多种。',
          en: 'Yes, because the length drops every time and there are only finitely many networks.'
        },
        { de: 'Nein, man kann im Kreis laufen.', zh: '不会，可能绕圈子。', en: 'No, you can go round in circles.' },
        { de: 'Ja, denn es gibt jedes Mal genau eine Kreuzung weniger.', zh: '会，因为每次恰好少一处交叉。', en: 'Yes, because there is exactly one crossing fewer every time.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { feld: 0, anf: [0, 1, 2, 4, 3], reset: true },
      text: {
        de: 'Dieses Netz hat keine Kreuzung. Trotzdem ist es nicht das kürzeste: Der Strich am Balken zeigt, wie kurz es geht.\n\nFinde **einen** Tausch, der das kürzeste Netz ergibt.',
        zh: '这个管线没有交叉，但它并不是最短的：柱子旁的横线表示能做到多短。\n\n找出**一次**交换，得到最短的管线。',
        en: 'This network has no crossing. Still it is not the shortest: the line at the bar shows how short it can be.\n\nFind **one** exchange that gives the shortest network.'
      },
      goal: s => s.seen.includes('min'),
      done: {
        de: 'Kreuzungsfrei heißt also nicht automatisch kürzest. Aber umgekehrt gilt: Das **kürzeste** Netz hat sicher keine Kreuzung. Sonst könnte man es ja durch einen Tausch noch kürzer machen.',
        zh: '可见没有交叉不等于最短。但是反过来成立：**最短的**管线一定没有交叉。否则交换一次还能更短。',
        en: 'So free of crossings does not automatically mean shortest. But the other way round it holds: the **shortest** network certainly has no crossing. Otherwise you could make it even shorter by an exchange.'
      }
    },
    {
      type: 'explain',
      sim: { feld: 0, anf: [1, 0, 2, 4, 3] },
      text: {
        de: '**Das Extremalprinzip** in drei Sätzen:\n\n1. Es gibt nur endlich viele Netze, hier 120. Also gibt es ein kürzestes.\n2. Hätte es eine Kreuzung, gäbe es ein noch kürzeres. Das ist ein Widerspruch.\n3. Also hat das kürzeste keine Kreuzung, und ein kreuzungsfreies Netz **existiert immer**.\n\nMerke dir die Frage: Was weiß ich über das **größte, kleinste, erste oder am weitesten entfernte** Ding?',
        zh: '**极端原理**，三句话：\n\n1. 连法只有有限多种，这里是 120 种，所以有最短的。\n2. 如果它有交叉，就会有更短的，矛盾。\n3. 所以最短的没有交叉，无交叉的管线**总是存在**。\n\n记住这个问题：关于**最大、最小、第一个或最远**的那个，我知道什么？',
        en: '**The extremal principle** in three sentences:\n\n1. There are only finitely many networks, 120 here. So there is a shortest one.\n2. If it had a crossing, there would be an even shorter one. That is a contradiction.\n3. So the shortest has no crossing, and a network without crossings **always exists**.\n\nRemember the question: what do I know about the **largest, smallest, first or farthest** thing?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum gibt es überhaupt ein kürzestes Netz?', zh: '为什么一定有最短的管线？', en: 'Why is there a shortest network at all?' },
          options: [
            { de: 'weil alle Rohre gerade sind', zh: '因为管子都是直的', en: 'because all pipes are straight' },
            { de: 'weil es keine Kreuzung hat', zh: '因为它没有交叉', en: 'because it has no crossing' },
            { de: 'weil es nur endlich viele Netze gibt', zh: '因为连法只有有限多种', en: 'because there are only finitely many networks' }
          ],
          answer: 2,
          explain: { de: 'Unter endlich vielen Zahlen gibt es immer eine kleinste.', zh: '有限多个数中总有最小的。', en: 'Among finitely many numbers there is always a smallest.' }
        },
        {
          q: {
            de: 'Vier Brunnen, vier Häuser. Wie viele verschiedene Netze gibt es?',
            zh: '四口井，四栋房子。有几种不同的连法？',
            en: 'Four wells, four houses. How many different networks are there?'
          },
          options: [{ de: '24', zh: '24', en: '24' }, { de: '16', zh: '16', en: '16' }, { de: '10', zh: '10', en: '10' }],
          answer: 0,
          explain: { de: '4 · 3 · 2 · 1 = 24.', zh: '4 × 3 × 2 × 1 = 24。', en: '4 · 3 · 2 · 1 = 24.' }
        },
        {
          q: {
            de: 'Kinder stehen im Kreis, alle sind verschieden groß. Zeige: Jemand ist größer als **beide** Nachbarn. Welches Kind schaust du an?',
            zh: '孩子们站成一圈，身高各不相同。证明：有人比**两个**邻居都高。你会看哪个孩子？',
            en: 'Children stand in a circle, all of different height. Show: somebody is taller than **both** neighbours. Which child do you look at?'
          },
          options: [{ de: 'irgendeines', zh: '随便一个', en: 'any one' }, { de: 'das größte', zh: '最高的', en: 'the tallest' }, { de: 'das kleinste', zh: '最矮的', en: 'the shortest' }],
          answer: 1,
          explain: {
            de: 'Das größte ist größer als alle anderen, also auch als seine Nachbarn.',
            zh: '最高的比所有人都高，当然也比邻居高。',
            en: 'The tallest is taller than all others, so taller than its neighbours too.'
          }
        },
        {
          q: { de: 'Was ist richtig?', zh: '哪种说法正确？', en: 'What is right?' },
          options: [
            { de: 'Jedes kreuzungsfreie Netz ist das kürzeste.', zh: '每个没有交叉的管线都是最短的。', en: 'Every network without crossings is the shortest.' },
            { de: 'Das kürzeste Netz kann Kreuzungen haben.', zh: '最短的管线可能有交叉。', en: 'The shortest network can have crossings.' },
            { de: 'Das kürzeste Netz hat nie Kreuzungen.', zh: '最短的管线从不交叉。', en: 'The shortest network never has crossings.' }
          ],
          answer: 2,
          explain: {
            de: 'Ein Netz mit Kreuzung lässt sich durch einen Tausch verkürzen, ist also nicht das kürzeste.',
            zh: '有交叉就能通过交换变短，所以不是最短的。',
            en: 'A network with a crossing can be shortened by an exchange, so it is not the shortest.'
          }
        }
      ]
    }
  ]
});
