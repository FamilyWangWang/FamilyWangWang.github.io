/* P-D10 · Umfrage und Konfidenzintervall / 民意调查与置信区间 / Polls and confidence intervals */
Lab.lesson({
  id: 'P-D10',
  requires: [{ src: 'sims/daten3d.js', module: true }],
  sim: () => Sims.daten3d({ mode: 'konf' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 100, z: 95, viele: false, block: 0, offen: false, reset: true, locked: ['n', 'z', 'viele', 'offen'] },
      text: {
        de: 'In einer großen Stadt soll eine Straßenbahn gebaut werden. Welcher Anteil p der Bewohner ist dafür? Man fragt 100 zufällig ausgewählte Personen. 37 sagen Ja, also ist der Anteil in der [[stichprobe]] h = 0,37.\n\nDas wahre p kennen wir nicht. Deshalb geben wir ein Intervall um h an, das [[konfidenzintervall]]. Der blaue Stab zeigt es. Drücke ein paarmal auf „Neu befragen“.',
        zh: '一座大城市打算修电车。有多大比例 p 的居民赞成？随机选 100 人来问，37 人说“是”，所以[[stichprobe]]中的比例 h = 0.37。\n\n真实的 p 我们不知道，因此给出 h 周围的一个区间，叫[[konfidenzintervall]]，用蓝色的杆表示。按几次“重新调查”。',
        en: 'A tram is to be built in a large city. What share p of the residents is in favour? 100 people chosen at random are asked. 37 say yes, so the share in the [[stichprobe]] is h = 0.37.\n\nWe do not know the true p. So we give an interval around h, the [[konfidenzintervall]]. The blue rod shows it. Press "Ask again" a few times.'
      }
    },
    {
      type: 'predict',
      sim: { n: 100, z: 95, viele: false, block: 0, offen: false, hide: true, locked: ['n', 'z', 'viele', 'neu', 'offen'] },
      text: {
        de: 'Statt 100 Personen befragt man 400, also viermal so viele. Wie breit ist das Intervall dann ungefähr, wenn h etwa gleich bleibt?',
        zh: '不是问 100 人，而是问 400 人，即四倍。如果 h 大致不变，区间大约有多宽？',
        en: 'Instead of 100 people, 400 are asked, four times as many. About how wide is the interval then if h stays about the same?'
      },
      options: [
        { de: 'ein Viertel so breit', zh: '原来的四分之一', en: 'a quarter as wide' },
        { de: 'halb so breit', zh: '原来的一半', en: 'half as wide' },
        { de: 'gleich breit', zh: '一样宽', en: 'equally wide' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 100, z: 95, viele: false, block: 0, offen: false, locked: ['z', 'viele', 'offen'] },
      text: {
        de: 'Prüfe es: Stelle n = 400 und dann n = 1600 ein. Achte auf die Kurve unter der Szene.',
        zh: '检验一下：先设 n = 400，再设 n = 1600。注意场景下面的曲线。',
        en: 'Check it: set n = 400 and then n = 1600. Watch the curve below the scene.'
      },
      goal: s => s.seen.includes('k:400:95') && s.seen.includes('k:1600:95'),
      done: {
        de: 'Ungefähr ± 0,096, dann ± 0,048, dann ± 0,024. Vierfacher Aufwand halbiert die Breite. Für ein zehnmal so schmales Intervall bräuchte man hundertmal so viele Befragte.',
        zh: '大约 ± 0.096，然后 ± 0.048，再是 ± 0.024。四倍的工作量使宽度减半。要让区间窄到十分之一，就需要一百倍的人数。',
        en: 'About ± 0.096, then ± 0.048, then ± 0.024. Four times the effort halves the width. For an interval ten times as narrow you would need a hundred times as many people.'
      }
    },
    {
      type: 'explain',
      sim: { n: 100, z: 95, viele: true, block: 0, offen: false, locked: ['n', 'z', 'offen'] },
      text: {
        de: 'Stell dir vor, 40 Institute machen am selben Tag dieselbe Umfrage. Jedes befragt andere 100 Personen und erhält ein anderes Intervall.\n\n„95 %“ beschreibt das **Verfahren**: Auf lange Sicht enthalten ungefähr 95 % aller so berechneten Intervalle das wahre p. Bei einem einzelnen Intervall weiß man nicht, ob es zu den guten gehört.',
        zh: '设想 40 家机构在同一天做同样的调查，每家问不同的 100 人，得到不同的区间。\n\n“95 %”说的是这种**方法**：长期来看，这样算出的区间大约有 95 % 包含真实的 p。对某一个区间，我们不知道它是不是其中之一。',
        en: 'Imagine that 40 institutes run the same poll on the same day. Each asks a different 100 people and gets a different interval.\n\n"95 %" describes the **method**: in the long run about 95 % of all intervals calculated in this way contain the true p. For a single interval you do not know whether it is one of the good ones.'
      }
    },
    {
      type: 'predict',
      sim: { n: 100, z: 95, viele: false, block: 0, offen: false, hide: true, locked: ['n', 'z', 'viele', 'neu', 'offen'] },
      text: {
        de: '1000 Institute berechnen je ein 95-%-Konfidenzintervall. Wie viele davon verfehlen das wahre p ungefähr?',
        zh: '1000 家机构各算一个 95 % 置信区间。大约有多少个没有包含真实的 p？',
        en: '1000 institutes each calculate a 95 % confidence interval. About how many of them miss the true p?'
      },
      options: [{ de: 'keines', zh: '一个也没有', en: 'none' }, { de: 'ungefähr 5', zh: '约 5 个', en: 'about 5' }, { de: 'ungefähr 50', zh: '约 50 个', en: 'about 50' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { n: 100, z: 95, viele: true, block: 0, offen: false, locked: ['n', 'z', 'viele'] },
      text: {
        de: 'Zeige den wahren Anteil p und befrage mindestens fünfmal neu. Rote Intervalle verfehlen p. Beobachte den Prozentsatz.',
        zh: '显示真实比例 p，并至少重新调查五次。红色的区间没有包含 p。观察百分比。',
        en: 'Show the true share p and ask again at least five times. Red intervals miss p. Watch the percentage.'
      },
      goal: s => s.offen && s.block >= 5,
      done: {
        de: 'Das wahre p ist 0,4. Von 40 Intervallen verfehlen es mal keines, mal fünf. Über alle gerechnet nähert sich der Anteil 5 %.',
        zh: '真实的 p 是 0.4。40 个区间中，有时一个也没错过，有时错过五个。合起来看，比例接近 5 %。',
        en: 'The true p is 0.4. Of 40 intervals sometimes none misses it, sometimes five. Taken over all of them the share approaches 5 %.'
      }
    },
    {
      type: 'task',
      sim: { n: 100, z: 95, viele: true, block: 0, offen: true, locked: ['n', 'viele', 'offen'] },
      text: {
        de: 'Vergleiche die Sicherheiten 90 % und 99 %. Was gewinnt man, was verliert man?',
        zh: '比较置信水平 90 % 和 99 %。得到什么，失去什么？',
        en: 'Compare the confidence levels 90 % and 99 %. What do you gain, what do you lose?'
      },
      goal: s => s.seen.includes('k:100:90') && s.seen.includes('k:100:99'),
      done: {
        de: '90 %: etwa ± 0,081, dafür mehr rote. 99 %: etwa ± 0,126, dafür fast keine roten. Mehr Sicherheit kostet Genauigkeit, wenn n gleich bleibt.',
        zh: '90 %：约 ± 0.081，但红色较多。99 %：约 ± 0.126，几乎没有红色。n 不变时，更有把握就意味着更不精确。',
        en: '90 %: about ± 0.081, but more red ones. 99 %: about ± 0.126, but almost no red ones. More certainty costs precision if n stays the same.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Von 100 Befragten sagen 50 Ja. Welches 95-%-Intervall passt?',
            zh: '100 名受访者中有 50 人说“是”。哪个 95 % 区间合适？',
            en: 'Of 100 people asked, 50 say yes. Which 95 % interval fits?'
          },
          options: [
            { de: '0,49 bis 0,51', zh: '0.49 到 0.51', en: '0.49 to 0.51' },
            { de: '0,40 bis 0,60', zh: '0.40 到 0.60', en: '0.40 to 0.60' },
            { de: '0,05 bis 0,95', zh: '0.05 到 0.95', en: '0.05 to 0.95' }
          ],
          answer: 1,
          explain: { de: '1,96 · √(0,5 · 0,5 / 100) ≈ 0,1.', zh: '1.96 · √(0.5 · 0.5 / 100) ≈ 0.1。', en: '1.96 · √(0.5 · 0.5 / 100) ≈ 0.1.' }
        },
        {
          q: {
            de: 'Eine Umfrage ergibt ± 3 Prozentpunkte. Wie viele Personen braucht man für ± 1 Prozentpunkt bei gleicher Sicherheit und etwa gleichem h?',
            zh: '一次调查的误差是 ± 3 个百分点。置信水平相同、h 大致相同，要做到 ± 1 个百分点，需要多少人？',
            en: 'A poll gives ± 3 percentage points. How many people do you need for ± 1 percentage point at the same confidence level and about the same h?'
          },
          options: [
            { de: '9-mal so viele', zh: '9 倍', en: '9 times as many' },
            { de: '3-mal so viele', zh: '3 倍', en: '3 times as many' },
            { de: '2-mal so viele', zh: '2 倍', en: 'twice as many' }
          ],
          answer: 0,
          explain: {
            de: 'Die Breite geht mit 1/√n. Ein Drittel der Breite braucht 3² = 9-mal so viele.',
            zh: '宽度与 1/√n 成正比。要变成三分之一，需要 3² = 9 倍。',
            en: 'The width goes with 1/√n. A third of the width needs 3² = 9 times as many.'
          }
        },
        {
          q: {
            de: 'Was bedeutet die Sicherheit 95 % beim Konfidenzintervall?',
            zh: '置信区间的 95 % 是什么意思？',
            en: 'What does the confidence level 95 % mean for a confidence interval?'
          },
          options: [
            { de: '95 % der Befragten haben ehrlich geantwortet.', zh: '95 % 的受访者如实回答。', en: '95 % of the people asked answered honestly.' },
            { de: '95 % der Bewohner haben Ja gesagt.', zh: '95 % 的居民说“是”。', en: '95 % of the residents said yes.' },
            {
              de: 'Das Verfahren liefert auf lange Sicht in etwa 95 % der Fälle ein Intervall, das p enthält.',
              zh: '长期来看，这种方法约有 95 % 的次数给出包含 p 的区间。',
              en: 'In the long run the method gives an interval containing p in about 95 % of cases.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Die Prozentzahl gehört zum Verfahren, nicht zu den Antworten.',
            zh: '这个百分数属于方法，而不是回答。',
            en: 'The percentage belongs to the method, not to the answers.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 400, z: 95, viele: true, block: 0, offen: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Aus dem Anteil h einer [[stichprobe]] schätzt man den unbekannten Anteil p.</li><li>[[konfidenzintervall]]: h ± c · √(h(1 − h)/n), für 95 % ist c = 1,96.</li><li>Viermal so viele Befragte halbieren die Breite.</li><li>95 % heißt: Ungefähr 95 von 100 so berechneten Intervallen enthalten p.</li></ul>',
        zh: '**小结**\n\n<ul><li>由[[stichprobe]]中的比例 h 估计未知的比例 p。</li><li>[[konfidenzintervall]]：h ± c · √(h(1 − h)/n)，95 % 时 c = 1.96。</li><li>人数变成四倍，宽度减半。</li><li>95 % 的意思是：这样算出的区间，100 个中大约有 95 个包含 p。</li></ul>',
        en: '**Summary**\n\n<ul><li>From the share h of a [[stichprobe]] you estimate the unknown share p.</li><li>[[konfidenzintervall]]: h ± c · √(h(1 − h)/n), for 95 % c = 1.96.</li><li>Four times as many people halve the width.</li><li>95 % means: about 95 of 100 intervals calculated in this way contain p.</li></ul>'
      }
    }
  ]
});
