/* P-A01 · Zufallsexperimente und Häufigkeiten / 随机试验与频数 / Chance experiments and frequencies */
const LOCK_ALL = ['throw', 'many', 'mark', 'theory', 'reset'];
Lab.lesson({
  id: 'P-A01',
  requires: ['sims/dice.js', { src: 'sims/dice3d.js', module: true }],
  sim: () => Sims.dice3d({ n: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { reset: true, theory: false, mark: null, locked: LOCK_ALL },
      text: {
        de: 'Im Würfelbrett liegt ein fairer Spielwürfel. Wirft man ihn, kann man vorher nicht sagen, welche Zahl oben liegen wird – man weiß nur, dass es eine der Zahlen 1, 2, 3, 4, 5 oder 6 ist.\n\nEin Versuch, dessen [[ergebnis]] vom Zufall abhängt, heißt [[zufallsexperiment]]. Beim Würfeln gibt es 6 mögliche Ergebnisse.',
        zh: '骰子盘里有一个均匀的骰子。掷骰子之前，没人能说出哪个数会朝上——只知道一定是 1、2、3、4、5、6 中的一个。\n\n[[ergebnis]]由偶然决定的试验叫做[[zufallsexperiment]]。掷骰子有 6 种可能的结果。',
        en: 'A fair die lies in the dice tray. When you throw it, you cannot say beforehand which number will land on top – you only know it will be one of 1, 2, 3, 4, 5 or 6.\n\nAn experiment whose [[ergebnis]] depends on chance is called a [[zufallsexperiment]]. Throwing a die has 6 possible outcomes.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Du wirfst den Würfel 60-mal. Wie oft kommt dabei die 6?',
        zh: '把骰子掷 60 次。6 会出现几次？',
        en: 'You throw the die 60 times. How often does a 6 come up?'
      },
      options: [
        { de: 'Genau 10-mal – ein Sechstel von 60.', zh: '正好 10 次——60 的六分之一。', en: 'Exactly 10 times – one sixth of 60.' },
        { de: 'Ungefähr 10-mal – aber meistens nicht genau 10-mal.', zh: '大约 10 次——但多数情况下不是正好 10 次。', en: 'About 10 times – but usually not exactly 10 times.' },
        { de: 'Dazu kann man gar nichts sagen.', zh: '这个完全说不出来。', en: 'You cannot say anything about it.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mark', 'theory'] },
      text: {
        de: 'Wirf mindestens **60-mal** – einzeln oder in Zehnerschritten (× 10).',
        zh: '至少掷 **60 次**——可以一次一次掷，也可以十次十次地掷（× 10）。',
        en: 'Throw at least **60 times** – one at a time or in tens (× 10).'
      },
      goal: s => s.total >= 60,
      done: {
        de: 'Die Zahl über einer Säule sagt, wie oft diese Augenzahl kam: Das ist ihre [[abs_haeufigkeit]]. Sie ist meistens nicht genau 10 – mal mehr, mal weniger. (Genau 10 Sechsen bei 60 Würfen gibt es nur in etwa jedem siebten Versuch.)',
        zh: '柱子上方的数表示这个点数出现了几次：这就是它的[[abs_haeufigkeit]]。它通常不是正好 10——有时多一点，有时少一点。（掷 60 次正好得到 10 个 6，大约每七轮才有一次。）',
        en: 'The number above a bar says how often that number came up: that is its [[abs_haeufigkeit]]. It is usually not exactly 10 – sometimes more, sometimes less. (Exactly 10 sixes in 60 throws only happens in about one run in seven.)'
      }
    },
    {
      type: 'task',
      sim: { locked: ['theory'] },
      text: {
        de: 'Die Höhe einer Säule ist die [[rel_haeufigkeit]]: absolute Häufigkeit geteilt durch die Zahl aller Würfe. Klicke auf die Säule der **6** und lies sie ab.',
        zh: '柱子的高度是[[rel_haeufigkeit]]：频数除以投掷的总次数。点击 **6** 的柱子，读出它的频率。',
        en: 'The height of a bar is the [[rel_haeufigkeit]]: the absolute frequency divided by the number of all throws. Click the bar of the **6** and read it off.'
      },
      goal: s => s.seen.includes('mark|6'),
      done: {
        de: 'Beispiel: 12 Sechsen bei 60 Würfen ergeben die relative Häufigkeit 12/60 = 0,2 (also 20 %). Eine relative Häufigkeit liegt immer zwischen 0 und 1 – so kann man auch Versuchsreihen mit verschieden vielen Würfen vergleichen.',
        zh: '例如：掷 60 次得到 12 个 6，频率就是 12/60 = 0.2（也就是 20 %）。频率总是在 0 和 1 之间——所以投掷次数不同的几组试验也能互相比较。',
        en: 'Example: 12 sixes in 60 throws give the relative frequency 12/60 = 0.2 (that is 20 %). A relative frequency always lies between 0 and 1 – which lets you compare series with different numbers of throws.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Und bei sehr vielen Würfen? Wirf weiter, bis es mindestens **3000 Würfe** sind. Schalte dann „Wahrscheinlichkeiten zeigen“ ein.',
        zh: '掷很多很多次又会怎样？继续掷，直到至少 **3000 次**。然后打开“显示概率”。',
        en: 'And with very many throws? Keep throwing until there are at least **3000 throws**. Then switch on “Show probabilities”.'
      },
      goal: s => s.total >= 3000 && s.theory,
      done: {
        de: 'Alle sechs Säulen sind jetzt fast gleich hoch – ungefähr bei 1/6 ≈ 0,167, der Wahrscheinlichkeit für jede Augenzahl (gelbe Striche). Bei wenigen Würfen springen die relativen Häufigkeiten stark, bei vielen Würfen pendeln sie sich ein.',
        zh: '现在六根柱子几乎一样高——都在 1/6 ≈ 0.167 左右，也就是每个点数的概率（黄色短线）。掷的次数少时，频率跳得很厉害；掷得多了，频率就稳定下来。',
        en: 'All six bars are now almost the same height – about 1/6 ≈ 0.167, the probability of each number (yellow lines). With few throws the relative frequencies jump about a lot; with many throws they settle down.'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Mia hat gerade viermal hintereinander eine 6 gewürfelt. Was gilt für ihren nächsten Wurf?',
        zh: '米娅刚刚连续掷出了四个 6。她下一次掷骰子会怎样？',
        en: 'Mia has just thrown a 6 four times in a row. What is true for her next throw?'
      },
      options: [
        { de: 'Eine 6 ist jetzt unwahrscheinlicher – die Sechsen sind „verbraucht“.', zh: '现在掷出 6 的可能性变小了——6 已经“用完了”。', en: 'A 6 is now less likely – the sixes are “used up”.' },
        { de: 'Eine 6 ist wieder genauso wahrscheinlich wie vorher: 1/6.', zh: '掷出 6 的可能性和以前完全一样：1/6。', en: 'A 6 is exactly as likely as before: 1/6.' },
        { de: 'Eine 6 ist jetzt wahrscheinlicher – der Würfel ist gerade „in Form“.', zh: '现在掷出 6 的可能性变大了——骰子正“手气好”。', en: 'A 6 is now more likely – the die is “on a roll”.' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      text: {
        de: 'Der Würfel hat kein Gedächtnis: Jeder Wurf beginnt von vorn, und bei einem fairen Würfel ist die 6 immer gleich wahrscheinlich, 1/6. Dass sich die relativen Häufigkeiten auf lange Sicht ausgleichen, liegt nicht daran, dass „fehlende“ Zahlen nachgeholt werden – die frühen Würfe fallen bei sehr vielen Würfen einfach kaum noch ins Gewicht.',
        zh: '骰子没有记忆：每一次投掷都是重新开始，对于均匀的骰子，6 的概率永远是 1/6。频率在长期中趋于平均，并不是因为“缺少”的数会被补回来——而是掷了非常多次之后，前面那几次几乎已经不起作用了。',
        en: 'The die has no memory: every throw starts afresh, and with a fair die a 6 is always equally likely, 1/6. The relative frequencies even out in the long run not because “missing” numbers are made up for – with very many throws the early throws simply hardly count any more.'
      }
    },
    {
      type: 'quiz',
      sim: { locked: [] },
      questions: [
        {
          q: { de: 'Bei 50 Würfen kam 9-mal die 6. Wie groß ist die relative Häufigkeit der 6?', zh: '掷 50 次，6 出现了 9 次。6 的频率是多少？', en: 'In 50 throws a 6 came up 9 times. What is the relative frequency of the 6?' },
          options: [{ de: '0,18', zh: '0.18', en: '0.18' }, { de: '9', zh: '9', en: '9' }, { de: '0,09', zh: '0.09', en: '0.09' }],
          answer: 0,
          explain: { de: '9 : 50 = 0,18. Die 9 ist die absolute Häufigkeit.', zh: '9 ÷ 50 = 0.18。9 是频数。', en: '9 ÷ 50 = 0.18. The 9 is the absolute frequency.' }
        },
        {
          q: { de: 'Welche Größe kann nie größer als 1 sein?', zh: '哪个量永远不会大于 1？', en: 'Which quantity can never be greater than 1?' },
          options: [{ de: 'die absolute Häufigkeit', zh: '频数', en: 'the absolute frequency' }, { de: 'die Zahl der Würfe', zh: '投掷次数', en: 'the number of throws' }, { de: 'die relative Häufigkeit', zh: '频率', en: 'the relative frequency' }],
          answer: 2,
          explain: { de: 'Die absolute Häufigkeit ist höchstens so groß wie die Zahl der Würfe – geteilt durch diese Zahl ergibt sich höchstens 1.', zh: '频数最多和投掷次数一样大——除以投掷次数，结果最多是 1。', en: 'The absolute frequency is at most the number of throws – divided by that number the result is at most 1.' }
        },
        {
          q: { de: 'Eine Münze zeigt bei 10 Würfen 7-mal Kopf. Was folgt daraus?', zh: '一枚硬币掷了 10 次，有 7 次正面朝上。由此能得出什么？', en: 'A coin shows heads 7 times in 10 throws. What follows from this?' },
          options: [{ de: 'Die Münze ist sicher unfair.', zh: '这枚硬币肯定不均匀。', en: 'The coin is certainly unfair.' }, { de: 'Nach nur 10 Würfen kann man das noch nicht sagen.', zh: '只掷了 10 次，还不能下结论。', en: 'After only 10 throws you cannot tell yet.' }, { de: 'Die Münze ist sicher fair.', zh: '这枚硬币肯定是均匀的。', en: 'The coin is certainly fair.' }],
          answer: 1,
          explain: { de: 'Auch eine faire Münze zeigt in 10 Würfen ziemlich oft 7-mal oder öfter Kopf (in etwa jeder sechsten Zehnerserie). Erst sehr viele Würfe geben Klarheit.', zh: '即使是均匀的硬币，掷 10 次出现 7 次或更多次正面也相当常见（大约每六组十次中就有一组）。只有掷非常多次才能看清楚。', en: 'Even a fair coin quite often shows heads 7 or more times in 10 throws (in about one series of ten in six). Only very many throws make it clear.' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[zufallsexperiment]] hat mehrere mögliche Ergebnisse; welches eintritt, kann man nicht vorhersagen.</li><li>[[abs_haeufigkeit]]: wie oft ein Ergebnis eingetreten ist.</li><li>[[rel_haeufigkeit]] = absolute Häufigkeit : Zahl der Versuche; sie liegt zwischen 0 und 1.</li><li>Bei vielen Versuchen pendeln sich die relativen Häufigkeiten bei der Wahrscheinlichkeit ein – beim fairen Würfel bei 1/6.</li><li>Der Würfel hat kein Gedächtnis.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[zufallsexperiment]]有多个可能的结果；出现哪一个无法预言。</li><li>[[abs_haeufigkeit]]：某个结果出现了多少次。</li><li>[[rel_haeufigkeit]] = 频数 ÷ 试验次数，它在 0 和 1 之间。</li><li>试验次数多时，频率会稳定在概率附近——均匀骰子是 1/6。</li><li>骰子没有记忆。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[zufallsexperiment]] has several possible outcomes; which one happens cannot be predicted.</li><li>[[abs_haeufigkeit]]: how often an outcome has happened.</li><li>[[rel_haeufigkeit]] = absolute frequency ÷ number of trials; it lies between 0 and 1.</li><li>Over many trials the relative frequencies settle near the probability – 1/6 for a fair die.</li><li>The die has no memory.</li></ul>'
      }
    }
  ]
});
