/* HT-B01 · Der Buchdruck: Schreiben mit Bleibuchstaben / 活字印刷：用铅字写书 / Printing: writing with letters of lead */
Lab.lesson({
  id: 'HT-B01',
  requires: [{ src: 'sims/druck3d.js', module: true }],
  sim: () => Sims.druck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'satz', spiegel: false, rueck: false, reset: true, locked: ['spiegel', 'rueck'] },
      text: {
        de: 'Um 1450 druckte **Johannes Gutenberg** in Mainz Bücher mit einzelnen Buchstaben aus Metall, den **Lettern**. Man stellt sie zu Wörtern zusammen, streicht Farbe darauf und presst Papier dagegen.\n\nHier steht das Wort BERG. Links liegt der Satz, rechts das Papier, wenn man es nach dem Druck umdreht.',
        zh: '1450 年前后，**约翰内斯·古腾堡**在美因茨用一个个金属字母（**铅字**）印书。把铅字排成词，涂上墨，再把纸压上去。\n\n这里的词是 BERG（德语“山”）。左边是排好的铅字，右边是印完翻过来的纸。',
        en: 'Around 1450 **Johannes Gutenberg** in Mainz printed books with single letters of metal, called **types**. They are put together into words, covered with ink, and paper is pressed against them.\n\nHere is the word BERG (German for mountain). On the left lies the set type, on the right the paper when it is turned over after printing.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'satz', spiegel: false, rueck: false, hide: true, locked: ['spiegel', 'rueck'] },
      text: {
        de: 'Auf den Lettern stehen die Buchstaben ganz **normal**, wie in einem Buch, von links nach rechts BERG. Was sieht man auf dem Papier?',
        zh: '铅字上的字母是**正常**的，像书上一样，从左到右排成 BERG。纸上会看到什么？',
        en: 'On the types the letters stand quite **normally**, as in a book, from left to right BERG. What do you see on the paper?'
      },
      options: [
        { de: 'BERG, richtig lesbar', zh: '正常可读的 BERG', en: 'BERG, perfectly readable' },
        { de: 'das Spiegelbild von BERG', zh: 'BERG 的镜像', en: 'the mirror image of BERG' },
        { de: 'BERG auf dem Kopf', zh: '上下颠倒的 BERG', en: 'BERG upside down' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'satz', spiegel: false, rueck: false, reset: true },
      text: {
        de: 'Stelle Lettern und Reihenfolge so ein, dass man auf dem Papier **BERG** lesen kann.',
        zh: '调整字母和顺序，让纸上能读出 **BERG**。',
        en: 'Set letters and order so that you can read **BERG** on the paper.'
      },
      goal: s => s.seen.includes('a:11'),
      done: {
        de: 'Beides muss gespiegelt sein: jeder Buchstabe **und** die Reihenfolge. Setzer lernten, spiegelverkehrt zu lesen. Ein Stempel funktioniert genauso.',
        zh: '两样都要反过来：每个字母**和**排列顺序。排字工人得学会读反字。印章也是同样的道理。',
        en: 'Both must be mirrored: every letter **and** the order. Typesetters learned to read mirror writing. A rubber stamp works in the same way.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kasten', n: 2500, hide: true, locked: ['n'] },
      text: {
        de: 'Eine deutsche Seite hat 2500 Buchstaben. **Wie viele Lettern „e“** braucht man dafür ungefähr?',
        zh: '一页德语文章有 2500 个字母。大约需要**多少个铅字“e”**？',
        en: 'A German page has 2500 letters. About **how many types “e”** are needed for it?'
      },
      options: [
        { de: 'knapp 100, denn es gibt 26 Buchstaben', zh: '不到 100 个，因为有 26 个字母', en: 'just under 100, since there are 26 letters' },
        { de: 'über 400', zh: '400 多个', en: 'more than 400' },
        { de: 'über 1200, also jede zweite Letter', zh: '1200 多个，即每两个就有一个', en: 'more than 1200, so every second type' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kasten', n: 500, reset: true },
      text: {
        de: 'Fülle den Setzkasten für **2500** Buchstaben und vergleiche **e** mit **x**.',
        zh: '为 **2500** 个字母装满字盘，比较 **e** 和 **x**。',
        en: 'Fill the type case for **2500** letters and compare **e** with **x**.'
      },
      goal: s => s.seen.includes('k:2500'),
      done: {
        de: '435-mal e, aber nur ein einziges x. Gutenberg brauchte also von manchen Lettern riesige Mengen. Berühmt wurde er für das schnelle **Gießen** von Tausenden gleich hoher Lettern. Meist nimmt man an, dass er dafür eine verstellbare Gießform baute. Erhalten ist sie nicht.',
        zh: '435 个 e，却只有一个 x。所以有些铅字古腾堡需要极多。让他出名的，是能很快**铸出**成千上万个高度一样的铅字。一般认为，他为此造了一种可调的铸字模，但实物没有保存下来。',
        en: '435 times e but just a single x. So Gutenberg needed huge numbers of some types. He became famous for quickly **casting** thousands of types of equal height. It is mostly assumed that he built an adjustable mould for this. It has not survived.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'menge', ex: 1, hide: true, locked: ['ex'] },
      text: {
        de: 'Ein Heft hat 16 Seiten. Ein Schreiber schafft **4 Seiten am Tag**. Beim Drucken muss man erst alle Seiten setzen, das sind **2 am Tag**. Gebraucht wird **ein einziges** Heft. Was geht schneller?',
        zh: '一本小册子 16 页。抄写员**一天写 4 页**。印刷要先把所有页排好，**一天排 2 页**。只需要**一本**。哪种更快？',
        en: 'A booklet has 16 pages. A scribe manages **4 pages a day**. For printing all pages must first be set, **2 a day**. Only **one single** booklet is needed. What is faster?'
      },
      options: [
        { de: 'Schreiben', zh: '手抄', en: 'writing' },
        { de: 'Drucken', zh: '印刷', en: 'printing' },
        { de: 'beides dauert gleich lang', zh: '一样长', en: 'both take equally long' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'menge', ex: 1, reset: true },
      text: { de: 'Ab wie vielen Heften ist das Drucken **deutlich** schneller?', zh: '从几本开始，印刷**明显**更快？', en: 'From how many booklets on is printing **clearly** faster?' },
      goal: s => s.seen.includes('m:3'),
      done: {
        de: 'Bei zwei Heften ist es fast gleich, ab **drei** gewinnt der Druck. Bei zehn Heften sind es 40 gegen 8 Tage. Das Setzen kostet einmal viel Zeit, danach ist jedes weitere Exemplar fast umsonst.',
        zh: '两本时几乎一样，从**三本**起印刷胜出。十本就是 40 天对 8 天。排版要一次花很多时间，之后每多印一本几乎不费工夫。',
        en: 'With two booklets it is almost equal, from **three** on printing wins. With ten booklets it is 40 against 8 days. Setting costs a lot of time once, after that every further copy is almost free.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'satz', spiegel: true, rueck: true },
      text: {
        de: 'Gutenberg war nicht der Erste. In China druckte **Bi Sheng** schon um 1040 mit beweglichen Zeichen aus gebranntem Ton. Aus Korea stammt das älteste erhaltene Buch, das mit Metalllettern gedruckt wurde, von 1377.\n\nDas lateinische Alphabet hat aber nur wenige Zeichen, während man für Chinesisch Tausende braucht. Das machte den Satz in Europa besonders lohnend. Plötzlich konnten sich Ideen schnell verbreiten, zum Beispiel die Schriften von Martin Luther.',
        zh: '古腾堡并不是第一人。在中国，**毕昇**早在 1040 年前后就用烧硬的胶泥活字印刷。现存最早的金属活字印本来自朝鲜半岛，印于 1377 年。\n\n不过拉丁字母只有几十个，中文却要几千个字，所以活字在欧洲特别划算。突然之间，思想能很快传开，例如马丁·路德的文章。',
        en: 'Gutenberg was not the first. In China **Bi Sheng** already printed around 1040 with movable characters of baked clay. The oldest surviving book printed with metal types comes from Korea, from 1377.\n\nBut the Latin alphabet has only a few characters, whereas Chinese needs thousands. That made typesetting especially worthwhile in Europe. Suddenly ideas could spread quickly, for example the writings of Martin Luther.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf einem Stempel soll „NEU“ stehen. Wie muss es in das Gummi geschnitten sein?',
            zh: '印章要印出“NEU”。橡皮上应该怎么刻？',
            en: 'A stamp is to print “NEU”. How must it be cut into the rubber?'
          },
          options: [
            { de: 'normal lesbar', zh: '正着刻', en: 'normally readable' },
            { de: 'als Spiegelbild', zh: '刻成镜像', en: 'as a mirror image' },
            { de: 'auf dem Kopf, sonst normal', zh: '上下颠倒，其他正常', en: 'upside down, otherwise normal' }
          ],
          answer: 1,
          explain: { de: 'Der Abdruck spiegelt noch einmal.', zh: '盖印时又反了一次。', en: 'The imprint mirrors once more.' }
        },
        {
          q: { de: 'Warum lohnt sich Drucken erst bei mehreren Exemplaren?', zh: '为什么印刷要印好几份才划算？', en: 'Why is printing only worthwhile with several copies?' },
          options: [
            { de: 'Weil Papier sonst zu dünn ist.', zh: '因为不然纸太薄。', en: 'Because otherwise paper is too thin.' },
            { de: 'Weil das Setzen nur einmal nötig ist, aber lange dauert.', zh: '因为排版只需一次，但很费时间。', en: 'Because setting is needed only once but takes long.' },
            { de: 'Weil die Farbe erst nach drei Seiten haftet.', zh: '因为印三页后墨才粘得住。', en: 'Because the ink sticks only after three pages.' }
          ],
          answer: 1,
          explain: { de: 'Die Arbeit verteilt sich auf alle Exemplare.', zh: '这些工夫分摊到所有份数上。', en: 'The work is shared out over all copies.' }
        },
        {
          q: { de: 'Was war bei Gutenberg wirklich neu?', zh: '古腾堡真正的新发明是什么？', en: 'What was really new with Gutenberg?' },
          options: [
            { de: 'das Papier', zh: '纸', en: 'paper' },
            { de: 'der Gedanke, Zeichen abzudrucken', zh: '把字印下来的想法', en: 'the idea of printing characters' },
            { de: 'eine Form, um schnell viele gleiche Metalllettern zu gießen', zh: '能快速铸出大量相同金属字母的模具', en: 'a mould for quickly casting many equal metal types' }
          ],
          answer: 2,
          explain: { de: 'Papier und Druck gab es in China viel früher.', zh: '纸和印刷在中国早得多就有了。', en: 'Paper and printing existed in China much earlier.' }
        }
      ]
    }
  ]
});
