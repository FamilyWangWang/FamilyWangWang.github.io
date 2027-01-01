/* J-C16 · Wie viele Fische sind im Teich? / 池塘里有多少条鱼？ / How many fish are in the pond? */
Lab.lesson({
  id: 'J-C16',
  requires: [{ src: 'sims/fang3d.js', module: true }],
  sim: () => Sims.fang3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'teich', p: 0, locked: ['p'] },
      text: {
        de: 'Eine Biologin soll herausfinden, wie viele Fische in einem trüben Teich leben. Sie kann ihn weder leer pumpen noch hineinsehen.\n\nSie hat nur ein Netz, ein paar rote Marken und eine gute Idee: Sie fängt **zweimal**.',
        zh: '一位生物学家要弄清浑浊的池塘里有多少条鱼。不能把水抽干，也看不见里面。\n\n她只有一张网、一些红色标记和一个好主意：捕**两次**。',
        en: 'A biologist is to find out how many fish live in a murky pond. It can neither be pumped empty nor looked into.\n\nAll there is: a net, a few red tags and a good idea: catching **twice**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teich', p: 3, hide: true, locked: ['p'] },
      text: {
        de: 'Sie fängt 40 Fische, markiert sie und setzt sie zurück. Eine Woche später fängt sie 50 Fische, **10** davon tragen eine Marke. Wie viele Fische leben etwa im Teich?',
        zh: '她捕到 40 条鱼，做上标记放回。一周后捕到 50 条，其中 **10** 条有标记。池塘里大约有多少条鱼？',
        en: 'She catches 40 fish, tags them and puts them back. A week later she catches 50 fish, **10** of them carry a tag. About how many fish live in the pond?'
      },
      options: [{ de: 'etwa 80', zh: '约 80', en: 'about 80' }, { de: 'etwa 90', zh: '约 90', en: 'about 90' }, { de: 'etwa 200', zh: '约 200', en: 'about 200' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'teich', p: 0, reset: true },
      text: {
        de: 'Geh alle **fünf** Schritte durch. Am Ende wird zur Kontrolle das Wasser abgelassen.',
        zh: '走完全部**五个**步骤。最后放干水来核对。',
        en: 'Go through all **five** steps. At the end the water is drained as a check.'
      },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('p:' + i)),
      done: {
        de: 'Im zweiten Netz ist **jeder fünfte** Fisch markiert (10 von 50). Haben sich die Fische gut gemischt, gilt das auch für den ganzen Teich. Ein Fünftel sind also die 40 markierten, und 5 · 40 = **200**.\n\nIn Wirklichkeit trifft man nicht immer genau 10. Es ist eine Schätzung.',
        zh: '第二网里**每五条**有一条带标记（50 条中 10 条）。如果鱼混合得好，整个池塘也是这样。40 条有标记的就是五分之一，5 × 40 = **200**。\n\n实际上不会每次正好是 10 条，这是估计。',
        en: 'In the second net **one fish in five** is tagged (10 out of 50). If the fish have mixed well, this also holds for the whole pond. So the 40 tagged ones are a fifth, and 5 · 40 = **200**.\n\nIn reality it is not always exactly 10. It is an estimate.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rechnen', m: 4, hide: true, locked: ['m'] },
      text: {
        de: 'In einem anderen Teich sind ebenfalls 40 Fische markiert, und wieder werden 50 gefangen. Diesmal tragen nur **4** eine Marke. Leben dort mehr oder weniger Fische?',
        zh: '另一个池塘同样标记了 40 条，也捕了 50 条，这次只有 **4** 条有标记。那里的鱼更多还是更少？',
        en: 'In another pond 40 fish are tagged too, and again 50 are caught. This time only **4** carry a tag. Do more or fewer fish live there?'
      },
      options: [{ de: 'mehr', zh: '更多', en: 'more' }, { de: 'weniger', zh: '更少', en: 'fewer' }, { de: 'gleich viele', zh: '一样多', en: 'the same number' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'rechnen', m: 10, reset: true },
      text: {
        de: 'Finde, wie viele Markierte man für **100**, und wie viele man für **500** Fische im Netz hätte.',
        zh: '找出：如果池里有 **100** 条和 **500** 条鱼，网里各应有几条带标记。',
        en: 'Find how many tagged ones there would be in the net for **100** and for **500** fish.'
      },
      goal: s => s.seen.includes('m:20') && s.seen.includes('m:4'),
      done: {
        de: '20 markierte bedeuten 100 Fische, 4 markierte 500. Die Marken **verdünnen** sich: Je mehr Fische, desto seltener trifft man eine.\n\nDie Formel: markierte mal zweiter Fang, geteilt durch die wiedergefangenen. Bei kleinen Zahlen wird es unsicher. Ob man 4 oder 5 Marken findet, macht schon 100 Fische Unterschied.',
        zh: '20 条有标记说明有 100 条鱼，4 条说明有 500 条。标记被**稀释**了：鱼越多，碰到的机会越小。\n\n公式：标记数乘以第二次捕获数，除以再次捕到的标记数。数目小时就不可靠：找到 4 条还是 5 条标记，就相差 100 条鱼。',
        en: '20 tagged ones mean 100 fish, 4 tagged ones 500. The tags get **diluted**: the more fish, the more rarely you hit one.\n\nThe formula: tagged times second catch, divided by the recaptured ones. With small numbers it gets uncertain. Whether you find 4 or 5 tags already makes a difference of 100 fish.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fehler', f: 'ab', hide: true, locked: ['f'] },
      text: {
        de: 'Im Teich leben 200 Fische. Bei der Hälfte der markierten ist die Marke bis zum zweiten Fang **abgefallen**, und niemand merkt es. Wie fällt die Schätzung aus?',
        zh: '池里有 200 条鱼。到第二次捕捞时，一半的标记已经**脱落**，却没人发现。估计会怎样？',
        en: '200 fish live in the pond. Half of the tagged ones have **lost** their tag by the second catch, and nobody notices. How does the estimate turn out?'
      },
      options: [{ de: 'zu klein', zh: '偏小', en: 'too small' }, { de: 'zu groß', zh: '偏大', en: 'too large' }, { de: 'richtig', zh: '正确', en: 'correct' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fehler', f: 'gut', reset: true },
      text: { de: 'Vergleiche alle **drei** Fälle mit der Wahrheit.', zh: '把全部**三种**情形与真实值比较。', en: 'Compare all **three** cases with the truth.' },
      goal: s => ['f:gut', 'f:ort', 'f:ab'].every(x => s.seen.includes(x)),
      done: {
        de: 'Fängt man sofort am selben Ort, sind dort noch zu viele markierte: 80 statt 200. Fallen Marken ab, findet man zu wenige: 400 statt 200.\n\nDie Methode braucht also Bedingungen: gut **gemischt**, Marken **halten**, markierte lassen sich gleich leicht fangen, und dazwischen kommt niemand dazu und niemand verschwindet.',
        zh: '如果马上在原处捕，那里带标记的还太多：得 80，而不是 200。标记脱落，找到的就太少：得 400，而不是 200。\n\n所以这个方法有前提：充分**混合**，标记**不脱落**，有标记的同样容易捕到，期间没有鱼进来或消失。',
        en: 'If you catch at once in the same place, there are still too many tagged ones there: 80 instead of 200. If tags fall off, you find too few: 400 instead of 200.\n\nSo the method needs conditions: well **mixed**, tags that **stay on**, tagged ones just as easy to catch, and in between nobody joins and nobody disappears.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'rechnen', m: 10 },
      text: {
        de: 'Der Däne Johannes Petersen markierte in den 1890er-Jahren Schollen, der Amerikaner Frederick Lincoln schätzte um 1930 mit Ringen die Zahl der Enten. Heute erkennt man Wale am Muster der Schwanzflosse und Tiger an ihren Streifen, ganz ohne Marke.\n\n**Zum Ausprobieren:** Schütte Reis oder Bohnen in eine Schüssel. Nimm 40 heraus, male sie an, mische sie gut unter und greife 50. Schätze, dann zähle nach.',
        zh: '丹麦人约翰内斯·彼得森在 19 世纪 90 年代给鲽鱼做标记，美国人弗雷德里克·林肯 1930 年前后用脚环估计野鸭的数量。今天人们凭尾鳍花纹认鲸，凭条纹认老虎，根本不用标记。\n\n**动手试试：** 把豆子倒进碗里，取出 40 粒涂上颜色，充分混合，再抓 50 粒。先估计，再数一遍。',
        en: 'The Dane Johannes Petersen tagged plaice in the 1890s, the American Frederick Lincoln estimated the number of ducks with rings around 1930. Today whales are recognised by the pattern of their tail fin and tigers by their stripes, without any tag.\n\n**Try it out:** pour rice or beans into a bowl. Take out 40, paint them, mix them in well and take 50. Estimate, then count.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '30 Käfer werden markiert. Später fängt man 60, davon 6 markierte. Wie viele leben dort etwa?',
            zh: '标记 30 只甲虫。后来捕到 60 只，其中 6 只有标记。那里约有多少只？',
            en: '30 beetles are tagged. Later 60 are caught, 6 of them tagged. About how many live there?'
          },
          options: [{ de: '84', zh: '84', en: '84' }, { de: '300', zh: '300', en: '300' }, { de: '180', zh: '180', en: '180' }],
          answer: 1,
          explain: { de: '30 · 60 : 6 = 300.', zh: '30 × 60 ÷ 6 = 300。', en: '30 · 60 : 6 = 300.' }
        },
        {
          q: {
            de: 'Markierte Mäuse gehen gern wieder in die Falle, weil es dort Futter gab. Wie wirkt das auf die Schätzung?',
            zh: '有标记的老鼠喜欢再进笼子，因为里面有过食物。这对估计有什么影响？',
            en: 'Tagged mice like to go into the trap again because there was food in it. How does this affect the estimate?'
          },
          options: [
            { de: 'Sie wird zu klein.', zh: '偏小。', en: 'It gets too small.' },
            { de: 'Sie wird zu groß.', zh: '偏大。', en: 'It gets too large.' },
            { de: 'gar nicht', zh: '没有影响', en: 'not at all' }
          ],
          answer: 0,
          explain: { de: 'Man findet zu viele markierte.', zh: '找到的标记太多。', en: 'Too many tagged ones are found.' }
        },
        {
          q: { de: 'Warum wartet die Biologin eine Woche bis zum zweiten Fang?', zh: '为什么要等一周才第二次捕捞？', en: 'Why does the biologist wait a week until the second catch?' },
          options: [
            { de: 'Damit die Fische wachsen.', zh: '让鱼长大。', en: 'So that the fish grow.' },
            { de: 'Damit neue Fische zuwandern.', zh: '让新的鱼游进来。', en: 'So that new fish join.' },
            { de: 'Damit sich die markierten verteilen.', zh: '让有标记的鱼散开。', en: 'So that the tagged ones spread out.' }
          ],
          answer: 2,
          explain: { de: 'Nur dann ist das Netz ein Abbild des Teichs.', zh: '只有这样，网里的情况才代表整个池塘。', en: 'Only then is the net a picture of the pond.' }
        },
        {
          q: {
            de: 'Beim zweiten Fang trägt kein einziger Fisch eine Marke. Was folgt daraus?',
            zh: '第二次捕捞时没有一条带标记。这说明什么？',
            en: 'In the second catch not a single fish carries a tag. What follows from this?'
          },
          options: [
            { de: 'Im Teich leben keine Fische.', zh: '池里没有鱼。', en: 'No fish live in the pond.' },
            { de: 'Man kann so nicht rechnen und muss mehr fangen.', zh: '没法计算，必须多捕一些。', en: 'You cannot calculate this way and must catch more.' },
            { de: 'Es sind genau 90 Fische.', zh: '正好 90 条。', en: 'There are exactly 90 fish.' }
          ],
          answer: 1,
          explain: {
            de: 'Durch null kann man nicht teilen. Sicher ist nur: Es sind wohl viele.',
            zh: '不能除以零。只能说：鱼大概很多。',
            en: 'You cannot divide by zero. All you can say is: there are probably many.'
          }
        }
      ]
    }
  ]
});
