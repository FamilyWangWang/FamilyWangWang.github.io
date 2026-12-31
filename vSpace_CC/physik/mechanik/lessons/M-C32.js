/* M-C32 · Ein paar Büroklammern halten einen Becher / 几枚回形针拉住一只杯子 / A few paper clips hold a cup */
Lab.lesson({
  id: 'M-C32',
  requires: [{ src: 'sims/seilreibung3d.js', module: true }],
  sim: () => Sims.seilreibung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wind', n: 0.5, locked: ['n'] },
      text: {
        de: 'Ein Becher mit 200 g hängt an einem Faden. Der Faden läuft um einen waagerechten, fest eingespannten Stift. Am anderen Ende hängen nur **Büroklammern** zu je 1 g, zusammen viel leichter als der Becher. Trotzdem fällt er nicht!\n\nHier hilft die **Reibung** zwischen Faden und Stift. Wir fragen immer: Wie viel Masse muss am anderen Ende **mindestens** hängen, damit der Becher nicht rutscht? Im Modell ist die Reibungszahl 0,3 und der Faden selbst wiegt nichts.',
        zh: '一只 200 g 的杯子挂在细绳上。细绳绕过一支水平固定的铅笔。另一端只挂着各 1 g 的**回形针**，加起来比杯子轻得多。可是杯子并没有掉下来！\n\n帮忙的是细绳与铅笔之间的**摩擦**。我们总是问：另一端**至少**要挂多少质量，杯子才不会滑下去？模型中摩擦因数为 0.3，细绳本身没有质量。',
        en: 'A cup of 200 g hangs on a string. The string runs round a horizontal pencil that is firmly clamped. At the other end there are only **paper clips** of 1 g each, together much lighter than the cup. Still it does not fall!\n\nWhat helps is the **friction** between string and pencil. We always ask: how much mass must hang at the other end **at least** so that the cup does not slip? In the model the coefficient of friction is 0.3 and the string itself weighs nothing.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wind', n: 0.5, hide: true, locked: ['n'] },
      text: {
        de: 'Liegt der Faden nur oben über dem Stift, das ist eine halbe Windung, braucht man 78 g. Nun wickelst du ihn **einmal mehr** herum, also anderthalb Windungen. Wie viel braucht man jetzt?',
        zh: '细绳只是搭在铅笔上，也就是半圈时，需要 78 g。现在你**多绕一圈**，变成一圈半。现在需要多少？',
        en: 'If the string only lies over the pencil, which is half a turn, you need 78 g. Now you wind it round **once more**, so one and a half turns. How much do you need now?'
      },
      options: [{ de: 'etwa 60 g', zh: '约 60 g', en: 'about 60 g' }, { de: 'etwa 40 g', zh: '约 40 g', en: 'about 40 g' }, { de: 'etwa 12 g', zh: '约 12 g', en: 'about 12 g' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wind', n: 0.5, reset: true },
      text: { de: 'Wickle weiter, bis **eine einzige** Büroklammer genügt.', zh: '继续绕，直到**一枚**回形针就够了。', en: 'Keep winding until **a single** paper clip is enough.' },
      goal: s => s.seen.includes('n:3.5'),
      done: {
        de: '78 g → 12 g → 1,8 g → 0,27 g. Jede ganze Windung **teilt** die nötige Masse durch denselben Faktor, hier etwa 6,6. Es wird nicht jedes Mal gleich viel abgezogen.\n\nDarum genügt nach dreieinhalb Windungen eine einzige Klammer für einen 200-mal so schweren Becher.',
        zh: '78 g → 12 g → 1.8 g → 0.27 g。每多绕一整圈，所需质量就**除以**同一个倍数，这里约为 6.6，而不是每次减去同样多。\n\n所以绕三圈半以后，一枚回形针就能拉住重 200 倍的杯子。',
        en: '78 g → 12 g → 1.8 g → 0.27 g. Each full turn **divides** the mass needed by the same factor, here about 6.6. It is not the same amount that is taken away each time.\n\nThat is why after three and a half turns a single clip is enough for a cup 200 times as heavy.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dick', d: 8, hide: true, locked: ['d'] },
      text: {
        de: 'Anderthalb Windungen um einen Stift von 8 mm. Nun nimmst du einen glatten Stab aus demselben Material, der **viermal so dick** ist. Gleiche Reibungszahl, gleich viele Windungen. Wie viel Masse braucht man?',
        zh: '在 8 mm 的铅笔上绕一圈半。现在换一根同样材料、**四倍粗**的光滑圆棒。摩擦因数相同，圈数相同。需要多少质量？',
        en: 'One and a half turns round a pencil of 8 mm. Now you take a smooth rod of the same material that is **four times as thick**. Same coefficient of friction, same number of turns. How much mass do you need?'
      },
      options: [
        { de: 'viel weniger, denn der Faden liegt länger an', zh: '少得多，因为细绳接触得更长', en: 'much less, because the string touches over a longer distance' },
        { de: 'genauso viel', zh: '一样多', en: 'just as much' },
        { de: 'viel mehr, denn der Faden drückt schwächer', zh: '多得多，因为细绳压得更轻', en: 'much more, because the string presses less' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'dick', d: 8, reset: true },
      text: { de: 'Vergleiche **8 mm** und **32 mm**.', zh: '比较 **8 mm** 和 **32 mm**。', en: 'Compare **8 mm** and **32 mm**.' },
      goal: s => s.seen.includes('d:8') && s.seen.includes('d:32'),
      done: {
        de: 'Beide Male 11,8 g. Am dicken Stab berührt der Faden viermal so viel Strecke. Dafür drückt er auf jeden Zentimeter nur ein Viertel so stark. Beides hebt sich **genau auf**.\n\nEs zählt nur der **Winkel**, um den der Faden herumgeführt ist, und die Reibungszahl.',
        zh: '两次都是 11.8 g。在粗棒上，细绳接触的长度是四倍，但每厘米上的压力只有四分之一。两者**正好抵消**。\n\n起作用的只有细绳绕过的**角度**和摩擦因数。',
        en: 'Both times 11.8 g. On the thick rod the string touches over four times the distance. But it presses on each centimetre only a quarter as strongly. The two **exactly cancel**.\n\nOnly the **angle** through which the string is led round counts, and the coefficient of friction.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'faden', mu: 0.4, hide: true, locked: ['mu'] },
      text: {
        de: 'Ein rauer Faden mit Reibungszahl 0,4 braucht bei anderthalb Windungen 4,6 g. Wie viel braucht ein glatter Faden mit **halber** Reibungszahl 0,2?',
        zh: '粗糙的细绳，摩擦因数 0.4，绕一圈半需要 4.6 g。光滑的细绳，摩擦因数**减半**为 0.2，需要多少？',
        en: 'A rough string with coefficient of friction 0.4 needs 4.6 g at one and a half turns. How much does a smooth string with **half** the coefficient, 0.2, need?'
      },
      options: [
        { de: 'viel mehr als das Doppelte', zh: '远远超过两倍', en: 'much more than twice as much' },
        { de: 'genau das Doppelte', zh: '正好两倍', en: 'exactly twice as much' },
        { de: 'genauso viel', zh: '一样多', en: 'just as much' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'faden', mu: 0.4, reset: true },
      text: { de: 'Vergleiche die Reibungszahlen **0,4** und **0,2**.', zh: '比较摩擦因数 **0.4** 和 **0.2**。', en: 'Compare the coefficients of friction **0.4** and **0.2**.' },
      goal: s => s.seen.includes('m:0.4') && s.seen.includes('m:0.2'),
      done: {
        de: '30,4 g statt 4,6 g, gut **sechsmal** so viel. Halbe Reibungszahl wirkt wie halb so viele Windungen.\n\nIm Versuch sind deshalb die Ergebnisse empfindlich: Fettige Finger, ein feuchter Faden oder ein lackierter Stift ändern viel.',
        zh: '30.4 g，而不是 4.6 g，是**六倍**多。摩擦因数减半，相当于圈数减半。\n\n所以实验结果很敏感：手上的油、潮湿的细绳或涂漆的铅笔都会带来很大变化。',
        en: '30.4 g instead of 4.6 g, a good **six times** as much. Half the coefficient acts like half as many turns.\n\nIn an experiment the results are therefore sensitive: greasy fingers, a damp string or a varnished pencil change a lot.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wind', n: 3.5 },
      text: {
        de: '**So untersuchst du es selbst:** Klemme einen runden Stift waagerecht fest. Hänge einen Plastikbecher mit etwas Sand über weichem Untergrund auf. Hänge an die andere Seite so lange Büroklammern, bis der Becher gerade nicht mehr rutscht. Miss bei ½, 1½ und 2½ Windungen und wiederhole jede Messung fünfmal.\n\n**Prüfe das Gesetz:** Teile benachbarte Ergebnisse durcheinander. Kommt immer ungefähr **dieselbe Zahl** heraus, dann teilt jede Windung durch den gleichen Faktor.\n\nMit einem runden Stift geht es. Bei einem **sechseckigen** knickt der Faden an den Kanten, dort passt unser Modell nur ungefähr.',
        zh: '**自己来研究：** 把一支圆铅笔水平夹紧。在柔软的垫子上方，挂一个装了些沙子的塑料杯。在另一端不断加回形针，直到杯子刚好不再滑动。分别测 ½、1½ 和 2½ 圈，每次重复五遍。\n\n**检验规律：** 把相邻的结果相除。如果总是得到大致**相同的数**，就说明每一圈都除以同样的倍数。\n\n要用圆铅笔。**六角**铅笔上，细绳在棱边处弯折，我们的模型只是大致适用。',
        en: '**How to investigate it yourself:** clamp a round pencil horizontally. Hang a plastic cup with some sand above a soft surface. Add paper clips on the other side until the cup just no longer slips. Measure at ½, 1½ and 2½ turns and repeat each measurement five times.\n\n**Test the law:** divide neighbouring results by each other. If roughly **the same number** always comes out, each turn divides by the same factor.\n\nIt works with a round pencil. On a **hexagonal** one the string bends at the edges, and there our model fits only roughly.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine ganze Windung teilt die nötige Kraft durch 5. Du brauchst mit einer Windung 100 N. Wie viel brauchst du mit **drei** Windungen?',
            zh: '每一整圈使所需的力除以 5。绕一圈时需要 100 N。绕**三**圈需要多少？',
            en: 'One full turn divides the force needed by 5. With one turn you need 100 N. How much do you need with **three** turns?'
          },
          options: [{ de: '4 N', zh: '4 N', en: '4 N' }, { de: '20 N', zh: '20 N', en: '20 N' }, { de: '33 N', zh: '33 N', en: '33 N' }],
          answer: 0,
          explain: { de: 'Zwei weitere Windungen: 100 : 5 : 5 = 4.', zh: '再多两圈：100 ÷ 5 ÷ 5 = 4。', en: 'Two more turns: 100 : 5 : 5 = 4.' }
        },
        {
          q: {
            de: 'Was trägt den größten Teil des Bechergewichts, wenn er an anderthalb Windungen hängt und drüben nur 12 g ziehen?',
            zh: '绕一圈半、另一端只有 12 g 时，杯子的大部分重力由什么承担？',
            en: 'What bears most of the weight of the cup when it hangs on one and a half turns and only 12 g pull on the other side?'
          },
          options: [
            { de: 'die Büroklammern', zh: '回形针', en: 'the paper clips' },
            { de: 'der Luftwiderstand', zh: '空气阻力', en: 'air resistance' },
            { de: 'die Reibung am Stift, also letztlich die Halterung', zh: '铅笔上的摩擦，最终是支架', en: 'the friction at the pencil, so in the end the stand' }
          ],
          answer: 2,
          explain: {
            de: 'Der Stift hält den Faden fest, und die Halterung hält den Stift.',
            zh: '铅笔拉住细绳，支架又撑住铅笔。',
            en: 'The pencil holds the string, and the stand holds the pencil.'
          }
        },
        {
          q: {
            de: 'Der Becher wird doppelt so schwer, alles andere bleibt gleich. Was gilt für die nötige Masse am anderen Ende?',
            zh: '杯子的质量加倍，其他都不变。另一端所需的质量怎样变化？',
            en: 'The cup becomes twice as heavy, everything else stays the same. What holds for the mass needed at the other end?'
          },
          options: [
            { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
            { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
            { de: 'Sie vervierfacht sich.', zh: '变成四倍。', en: 'It becomes four times as great.' }
          ],
          answer: 1,
          explain: { de: 'Die Windungen legen nur das Verhältnis der beiden Seiten fest.', zh: '圈数只决定两端的比值。', en: 'The turns only fix the ratio of the two sides.' }
        },
        {
          q: {
            de: 'Der Stift ist nicht fest, sondern dreht sich reibungsfrei in Lagern, der Faden rutscht nicht auf ihm. Wie viel Masse hält jetzt den 200-g-Becher in Ruhe?',
            zh: '铅笔不是固定的，而是在轴承中无摩擦地转动，细绳在它上面不打滑。现在要多少质量才能让 200 g 的杯子静止？',
            en: 'The pencil is not fixed but turns without friction in bearings, and the string does not slip on it. How much mass now keeps the 200 g cup at rest?'
          },
          options: [{ de: '12 g', zh: '12 g', en: '12 g' }, { de: '78 g', zh: '78 g', en: '78 g' }, { de: '200 g', zh: '200 g', en: '200 g' }],
          answer: 2,
          explain: {
            de: 'Dann ist der Stift eine Rolle. Er kann keine Kraft in Drehrichtung aufnehmen.',
            zh: '这时铅笔就是一个滑轮，承受不了转动方向上的力。',
            en: 'Then the pencil is a pulley. It cannot take up any force in the direction of turning.'
          }
        }
      ]
    }
  ]
});
