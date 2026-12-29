/* IR-D03 · Aufmerksamkeit: worauf achtet eine Sprach-KI? / 注意力：语言人工智能在注意什么？ / Attention: what does a language AI look at? */
Lab.lesson({
  id: 'IR-D03',
  requires: [{ src: 'sims/acht3d.js', module: true }],
  sim: () => Sims.acht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'satz', ende: 'hunger', hide: true, reset: true, locked: ['ende'] },
      text: {
        de: '„Die Katze jagt die Maus, weil **sie** hungrig ist.“ Wer ist „sie“? Du weißt es sofort. Ein Computer sieht aber nur einzelne Wörter.\n\nModerne Sprach-KIs lösen das mit **Aufmerksamkeit**: Jedes Wort darf alle Wörter des Satzes ansehen und entscheiden, welche ihm helfen. Die Entscheidung ist kein Ja oder Nein. Es werden **100 % verteilt**.',
        zh: '“猫追老鼠，因为**它**饿了。”“它”是谁？你一看就知道。计算机看到的却只是一个个单独的词。\n\n现代语言人工智能用**注意力**来解决：每个词都可以看句子里的所有词，决定哪些对自己有帮助。这不是简单的是或否，而是把 **100 % 分配出去**。',
        en: '“The cat chases the mouse because **it** is hungry.” What is “it”? You know at once. But a computer sees only single words.\n\nModern language AIs solve this with **attention**: every word may look at all the words of the sentence and decide which ones help it. The decision is not a yes or no. **100 % are shared out**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'satz', ende: 'lecker', hide: true, reset: true, locked: ['ende'] },
      text: {
        de: 'Jetzt endet der Satz anders: „… weil sie **lecker** ist.“ Worauf sollte „sie“ nun am stärksten achten?',
        zh: '现在句子换了结尾：“……因为它**好吃**。”“它”现在最该注意谁？',
        en: 'Now the sentence ends differently: “… because it is **tasty**.” What should “it” attend to most now?'
      },
      options: [{ de: 'auf „Katze“', zh: '“猫”', en: '“cat”' }, { de: 'auf „Maus“', zh: '“老鼠”', en: '“mouse”' }, { de: 'auf „weil“', zh: '“因为”', en: '“because”' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'satz', ende: 'hunger', reset: true },
      text: {
        de: 'Vergleiche beide Sätze. Je dicker der Bogen, desto mehr Aufmerksamkeit.',
        zh: '比较两个句子。弧线越粗，注意力越多。',
        en: 'Compare both sentences. The thicker the arc, the more attention.'
      },
      goal: s => s.seen.includes('e:hunger') && s.seen.includes('e:lecker'),
      done: {
        de: 'Ein einziges Wort am Ende verschiebt 72 % von „Katze“ zu „Maus“. Aus der Mischung entsteht eine neue, passendere Bedeutung für „sie“. Die Zahlen hier sind ausgedacht. In einer echten KI hat sie niemand eingetippt, sie sind beim [[gradient|Lernen]] entstanden.',
        zh: '仅仅句末一个词，就把 72 % 的注意力从“猫”移到了“老鼠”。混合之后，“它”获得了新的、更合适的含义。这里的数字是编出来的。在真正的人工智能里，没有人输入这些数，它们是在[[gradient|学习]]中产生的。',
        en: 'A single word at the end shifts 72 % from “cat” to “mouse”. From the mixture arises a new, more fitting meaning for “it”. The numbers here are made up. In a real AI nobody typed them in, they arose in [[gradient|learning]].'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'pfeil', f: 60, reset: true, locked: ['f'] },
      text: {
        de: 'Wie rechnet man das aus? Jedes Wort bekommt **Pfeile**, also Listen von Zahlen. Mit dem **Frage-Pfeil** (weiß) sucht „sie“ etwas. Jedes Wort zeigt seinen eigenen farbigen **Schlüssel-Pfeil**.\n\nJe besser zwei Pfeile in dieselbe Richtung zeigen, desto größer ist ihr [[skalarprodukt|Skalarprodukt]], und desto mehr Prozent bekommt das Wort. Die Säulen zeigen die Verteilung.',
        zh: '这是怎样算出来的？每个词都有**箭头**，也就是一串数字。“它”用白色的**提问箭头**去寻找，每个词都亮出自己彩色的**钥匙箭头**。\n\n两支箭头方向越一致，它们的[[skalarprodukt|数量积]]越大，这个词得到的百分比就越多。柱子显示分配结果。',
        en: 'How is this worked out? Every word gets **arrows**, that is lists of numbers. With the white **question arrow** “it” is looking for something. Every word shows its own coloured **key arrow**.\n\nThe better two arrows point in the same direction, the larger their [[skalarprodukt|dot product]], and the more per cent the word gets. The columns show the distribution.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pfeil', f: 0, reset: true },
      text: {
        de: 'Drehe die Frage so, dass „Maus“ mindestens 90 % bekommt. Finde dann eine Richtung, bei der sich **kein** Wort klar durchsetzt.',
        zh: '转动提问箭头，让“老鼠”得到至少 90 %。再找一个方向，使**没有**一个词明显胜出。',
        en: 'Turn the question so that “mouse” gets at least 90 %. Then find a direction in which **no** word clearly wins.'
      },
      goal: s => s.seen.includes('f:1') && s.seen.includes('mix'),
      done: {
        de: 'Bei 100° zeigt die Frage genau auf „Maus“. Genau zwischen zwei Schlüsseln, etwa bei 60°, teilt sich die Aufmerksamkeit halb und halb. Echte Modelle rechnen nicht in der Ebene, sondern mit Pfeilen aus vielen Dutzend oder Hunderten Zahlen. Die Regel ist dieselbe.',
        zh: '100° 时，提问箭头正对着“老鼠”。在两把钥匙的正中间，例如 60°，注意力一半对一半。真正的模型不是在平面上计算，而是用由几十到几百个数组成的箭头，规则却一样。',
        en: 'At 100° the question points exactly at “mouse”. Exactly between two keys, for example at 60°, attention is split half and half. Real models do not calculate in a plane but with arrows made of many dozens or hundreds of numbers. The rule is the same.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mauer', n: 1000, hide: true, reset: true, locked: ['n'] },
      text: {
        de: 'Jedes Wort vergleicht sich mit jedem. Ein Text mit 1000 Wörtern braucht also 1 Million Vergleiche. Wie viele sind es bei **2000** Wörtern?',
        zh: '每个词都要和每个词比较。所以 1000 个词的文本需要 100 万次比较。**2000** 个词需要多少次？',
        en: 'Every word compares itself with every word. So a text of 1000 words needs 1 million comparisons. How many are there with **2000** words?'
      },
      options: [{ de: '2 Millionen', zh: '200 万', en: '2 million' }, { de: '3 Millionen', zh: '300 万', en: '3 million' }, { de: '4 Millionen', zh: '400 万', en: '4 million' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'mauer', n: 100, reset: true },
      text: { de: 'Prüfe es: 1000 und 2000 Wörter.', zh: '验证一下：1000 个词和 2000 个词。', en: 'Check it: 1000 and 2000 words.' },
      goal: s => s.seen.includes('n:1000') && s.seen.includes('n:2000'),
      done: {
        de: 'Doppelt so langer Text, **viermal** so viel Arbeit. Deshalb kann eine Sprach-KI nur eine begrenzte Textlänge auf einmal überblicken. Dafür lassen sich alle Vergleiche **gleichzeitig** rechnen. Genau das können Grafikkarten besonders gut.',
        zh: '文本长度加倍，工作量变成**四倍**。所以语言人工智能一次只能看有限长度的文本。好在所有比较可以**同时**进行，这正是显卡最擅长的。',
        en: 'A text twice as long, **four times** as much work. That is why a language AI can take in only a limited length of text at once. In return all the comparisons can be done **at the same time**. This is exactly what graphics cards are especially good at.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was müssen alle Aufmerksamkeitswerte eines Wortes zusammen ergeben?',
            zh: '一个词的所有注意力值加起来必须是多少？',
            en: 'What must all the attention values of one word add up to?'
          },
          options: [{ de: '100 %', zh: '100 %', en: '100 %' }, { de: 'so viel wie es Wörter gibt', zh: '与词数相等', en: 'as much as there are words' }, { de: '0', zh: '0', en: '0' }],
          answer: 0,
          explain: {
            de: 'Es wird verteilt: Was ein Wort mehr bekommt, fehlt den anderen.',
            zh: '这是一种分配：一个词多得，其他词就少得。',
            en: 'It is shared out: what one word gets more is missing for the others.'
          }
        },
        {
          q: {
            de: 'Frage-Pfeil (2 | 1), Schlüssel A (1 | 3), Schlüssel B (3 | 0). Welcher Schlüssel bekommt mehr Aufmerksamkeit?',
            zh: '提问箭头 (2 | 1)，钥匙 A (1 | 3)，钥匙 B (3 | 0)。哪把钥匙得到更多注意力？',
            en: 'Question arrow (2 | 1), key A (1 | 3), key B (3 | 0). Which key gets more attention?'
          },
          options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'beide gleich viel', zh: '一样多', en: 'both the same' }],
          answer: 1,
          explain: { de: 'A: 2 · 1 + 1 · 3 = 5. B: 2 · 3 + 1 · 0 = 6.', zh: 'A：2 · 1 + 1 · 3 = 5。B：2 · 3 + 1 · 0 = 6。', en: 'A: 2 · 1 + 1 · 3 = 5. B: 2 · 3 + 1 · 0 = 6.' }
        },
        {
          q: {
            de: 'Eine Sprach-KI antwortet flüssig, aber falsch. Wie passt das zu dem, was du gesehen hast?',
            zh: '语言人工智能回答得很流畅，却是错的。这和你看到的有什么关系？',
            en: 'A language AI answers fluently but wrongly. How does this fit what you have seen?'
          },
          options: [
            { de: 'Sie hat absichtlich gelogen.', zh: '它故意撒谎。', en: 'It lied on purpose.' },
            { de: 'Das kann nicht vorkommen.', zh: '这不可能发生。', en: 'This cannot happen.' },
            {
              de: 'Sie berechnet, welche Wörter gut zusammenpassen, nicht, was wahr ist.',
              zh: '它计算的是哪些词搭配得好，而不是什么是真的。',
              en: 'It calculates which words go well together, not what is true.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Wahres passt oft gut, aber nicht immer. Wichtige Angaben musst du nachprüfen.',
            zh: '真话往往也搭配得好，但并非总是如此。重要的内容要自己核实。',
            en: 'True things often fit well, but not always. You have to check important facts.'
          }
        }
      ]
    }
  ]
});
