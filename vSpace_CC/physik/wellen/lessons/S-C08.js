/* S-C08 · Wasser schaukelt im U-Rohr: Was bestimmt den Takt? / U 形管里的水来回摆：节奏由什么决定？ / Water swinging in a U-tube: what sets the rhythm? */
Lab.lesson({
  id: 'S-C08',
  requires: [{ src: 'sims/urohr3d.js', module: true }],
  sim: () => Sims.urohr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'hub', A: 3, t: 0, locked: ['A'] },
      text: {
        de: 'In einem durchsichtigen U-Rohr steht Wasser. Die ganze Wassersäule ist **0,5 m** lang, am Rohr entlang gemessen. Du bläst kurz in ein Ende und lässt los. Das Wasser schwappt hin und her.\n\nEine **Periode** ist die Zeit für einmal hin und zurück. Wir rechnen ohne Reibung. In echt wird das Schwappen schnell kleiner. Bewege den Zeitregler!',
        zh: '透明的 U 形管里有水。沿着管子量，整段水柱长 **0.5 m**。你对着一端吹一口气，然后松开，水就来回晃动。\n\n**周期**就是来回一次所用的时间。我们不计摩擦。实际上，晃动很快就会变小。拖动时间滑块看看！',
        en: 'There is water in a transparent U-tube. The whole water column is **0.5 m** long, measured along the tube. You blow briefly into one end and let go. The water sloshes back and forth.\n\nOne **period** is the time for once there and back. We calculate without friction. In reality the sloshing soon gets smaller. Move the time slider!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hub', A: 9, t: 0, hide: true, locked: ['A', 't'] },
      text: {
        de: 'Zuerst war das Wasser um 3 cm ausgelenkt, jetzt um **9 cm**. Wie ändert sich die Periode, wenn es keine Reibung gibt?',
        zh: '开始时水偏离 3 cm，现在偏离 **9 cm**。没有摩擦时，周期怎样变化？',
        en: 'At first the water was displaced by 3 cm, now by **9 cm**. How does the period change if there is no friction?'
      },
      options: [
        { de: 'Sie wird dreimal so lang.', zh: '变成三倍长。', en: 'It becomes three times as long.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie wird kürzer.', zh: '变短。', en: 'It gets shorter.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'hub', A: 3, t: 0, reset: true },
      text: {
        de: 'Vergleiche 3 cm und 9 cm. Achte darauf, wo die Kurven die Nulllinie schneiden.',
        zh: '比较 3 cm 和 9 cm。注意两条曲线在哪里穿过零线。',
        en: 'Compare 3 cm and 9 cm. Watch where the curves cross the zero line.'
      },
      goal: s => s.seen.includes('h:3') && s.seen.includes('h:9'),
      done: {
        de: 'Beide brauchen 1,00 s. Das Wasser hat zwar den dreifachen Weg, aber auch die dreifache Rückstellkraft und wird dreimal so schnell. Beides gleicht sich genau aus.\n\nSo etwas heißt **harmonische Schwingung**. Darum taugt sie als Taktgeber.',
        zh: '两种情况都是 1.00 s。水要走三倍的路程，但回复力也是三倍，速度也快三倍，正好抵消。\n\n这叫做**简谐振动**，所以它可以用来计时。',
        en: 'Both take 1.00 s. The water has three times the distance to go, but also three times the restoring force, and it becomes three times as fast. The two balance exactly.\n\nThis is called a **harmonic oscillation**. That is why it is good for keeping time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoff', stoff: 'salz', t: 0, hide: true, locked: ['stoff', 't'] },
      text: {
        de: 'Jetzt kommt **Salzwasser** mit größerer Dichte ins Rohr, wieder 0,5 m lang und ohne Reibung. Was macht die Periode?',
        zh: '现在管里换成密度更大的**盐水**，仍然长 0.5 m，没有摩擦。周期怎样？',
        en: 'Now **salt water** with a greater density is put into the tube, again 0.5 m long and without friction. What does the period do?'
      },
      options: [
        { de: 'Sie wird länger, weil mehr Masse schwingt.', zh: '变长，因为振荡的质量更大。', en: 'It gets longer because more mass swings.' },
        { de: 'Sie wird kürzer, weil das Gewicht stärker zieht.', zh: '变短，因为重力拉得更强。', en: 'It gets shorter because the weight pulls harder.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stoff', stoff: 'wasser', t: 0, reset: true },
      text: { de: 'Probiere alle drei Flüssigkeiten aus.', zh: '把三种液体都试一遍。', en: 'Try all three liquids.' },
      goal: s => ['oel', 'wasser', 'salz'].every(x => s.seen.includes('s:' + x)),
      done: {
        de: 'Immer 1,00 s. Beide Überlegungen in den falschen Antworten stimmen halb: Dichtere Flüssigkeit ist träger, **und** sie wird stärker zurückgezogen. Beides wächst im selben Maß, und die Dichte fällt heraus. Genau so ist es beim freien Fall.',
        zh: '始终是 1.00 s。两个错误答案各说对了一半：密度大的液体惯性更大，**同时**回复力也更大。两者按相同的比例增大，密度就约去了。自由落体也是这样。',
        en: 'Always 1.00 s. Both ideas in the wrong answers are half right: a denser liquid is more sluggish, **and** it is pulled back more strongly. Both grow in the same proportion, and the density cancels. It is exactly the same in free fall.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'laenge', L: 0.5, t: 0, hide: true, locked: ['L', 't'] },
      text: {
        de: 'Eine Wassersäule von **0,5 m** Länge braucht 1 s. Wie lang muss sie sein, damit die Periode **2 s** beträgt?',
        zh: '**0.5 m** 长的水柱周期是 1 s。要让周期变成 **2 s**，水柱要多长？',
        en: 'A water column **0.5 m** long takes 1 s. How long must it be for the period to be **2 s**?'
      },
      options: [{ de: '1 m', zh: '1 m', en: '1 m' }, { de: '1,5 m', zh: '1.5 m', en: '1.5 m' }, { de: '2 m', zh: '2 m', en: '2 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'laenge', L: 0.5, t: 0, reset: true },
      text: {
        de: 'Verlängere die Wassersäule, bis die Periode etwa **2 s** beträgt.',
        zh: '加长水柱，直到周期约为 **2 s**。',
        en: 'Lengthen the water column until the period is about **2 s**.'
      },
      goal: s => s.seen.includes('L:2'),
      done: {
        de: '2 m, also die **vierfache** Länge für die doppelte Zeit. Die Rückstellkraft hängt nur vom Höhenunterschied ab, nicht von der Länge. Sie muss jetzt aber viermal so viel Wasser bewegen.\n\nVierfache Masse bei gleicher Kraft gibt die doppelte Zeit, denn die Periode wächst mit der **Wurzel** aus der Länge.',
        zh: '2 m，也就是**四倍**长，周期才变成两倍。回复力只取决于高度差，与长度无关。但它现在要推动四倍的水。\n\n力不变，质量变成四倍，时间变成两倍，因为周期与长度的**平方根**成正比。',
        en: '2 m, so **four times** the length for twice the time. The restoring force depends only on the difference in height, not on the length. But now it has to move four times as much water.\n\nFour times the mass at the same force gives twice the time, because the period grows with the **square root** of the length.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'laenge', L: 1, t: 0.75 },
      text: {
        de: '**So gehst du im Wettbewerb vor:** Ändere immer nur **eine** Größe: Ausschlag, Flüssigkeit oder Länge. Stoppe nicht eine, sondern **fünf** Perioden und teile durch 5. Dann verteilt sich dein Reaktionsfehler auf fünf.\n\n**Wo endet das Modell?** Reibung an der Rohrwand bremst. In dünnen Schläuchen und bei zähem Öl schwingt es vielleicht gar nicht, sondern kriecht nur zurück. Nimm für den Versuch deshalb einen Schlauch von mindestens 1 cm Innendurchmesser und Wasser.',
        zh: '**竞赛中可以这样做：** 每次只改变**一个**量：偏离、液体或长度。不要只测一个周期，要测**五个**，再除以 5。这样你的反应误差就分摊到五个周期上。\n\n**模型在哪里失效？** 管壁的摩擦会使它减慢。在细软管里，或者用很黏的油，可能根本不振荡，只是慢慢爬回去。所以做实验时，要用内径至少 1 cm 的软管，里面装水。',
        en: '**How to proceed in a competition:** Always change only **one** quantity: displacement, liquid or length. Do not time one period but **five**, and divide by 5. Then your reaction error is spread over five.\n\n**Where does the model end?** Friction at the tube wall slows it down. In thin hoses and with thick oil it may not oscillate at all but only creep back. For the experiment therefore take a hose with an inner diameter of at least 1 cm, and water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Fünf Perioden dauern zusammen 7,0 s. Wie lang ist eine?', zh: '五个周期一共 7.0 s。一个周期是多少？', en: 'Five periods take 7.0 s together. How long is one?' },
          options: [{ de: '1,4 s', zh: '1.4 s', en: '1.4 s' }, { de: '0,7 s', zh: '0.7 s', en: '0.7 s' }, { de: '35 s', zh: '35 s', en: '35 s' }],
          answer: 0,
          explain: { de: '7,0 : 5 = 1,4.', zh: '7.0 ÷ 5 = 1.4。', en: '7.0 : 5 = 1.4.' }
        },
        {
          q: {
            de: 'Ein U-Rohr mit Wasser schwingt ohne Reibung mit 1 s Periode. Du gießt so viel Wasser nach, dass die Säule neunmal so lang ist. Wie lang ist die Periode jetzt?',
            zh: '一个 U 形管里的水无摩擦地振荡，周期 1 s。你加水，使水柱变成九倍长。现在的周期是多少？',
            en: 'Water in a U-tube oscillates without friction with a period of 1 s. You add so much water that the column is nine times as long. How long is the period now?'
          },
          options: [{ de: '9 s', zh: '9 s', en: '9 s' }, { de: '3 s', zh: '3 s', en: '3 s' }, { de: '1 s', zh: '1 s', en: '1 s' }],
          answer: 1,
          explain: { de: 'Die Wurzel aus 9 ist 3.', zh: '9 的平方根是 3。', en: 'The square root of 9 is 3.' }
        },
        {
          q: { de: 'Wo bewegt sich das Wasser bei der Schwingung am schnellsten?', zh: '振荡时，水在什么位置运动得最快？', en: 'Where does the water move fastest during the oscillation?' },
          options: [
            { de: 'beim höchsten Stand rechts', zh: '右管最高时', en: 'at the highest level on the right' },
            { de: 'beim tiefsten Stand rechts', zh: '右管最低时', en: 'at the lowest level on the right' },
            { de: 'beim Durchgang durch die Ruhelage', zh: '经过平衡位置时', en: 'when passing the rest level' }
          ],
          answer: 2,
          explain: {
            de: 'Dort ist die ganze Lageenergie in Bewegungsenergie umgewandelt.',
            zh: '那里势能全部变成了动能。',
            en: 'There all the potential energy has been converted into kinetic energy.'
          }
        },
        {
          q: {
            de: 'Du willst prüfen, ob die Länge der Wassersäule die Periode beeinflusst. Was lässt du gleich?',
            zh: '你想检验水柱长度是否影响周期。什么要保持不变？',
            en: 'You want to test whether the length of the water column affects the period. What do you keep the same?'
          },
          options: [
            { de: 'nur die Länge', zh: '只有长度', en: 'only the length' },
            { de: 'Schlauch, Flüssigkeit und Ausschlag', zh: '软管、液体和偏离', en: 'hose, liquid and displacement' },
            { de: 'nichts, je mehr Änderungen, desto besser', zh: '什么都不用，变化越多越好', en: 'nothing, the more changes the better' }
          ],
          answer: 1,
          explain: {
            de: 'Nur so weißt du, dass eine Änderung wirklich von der Länge kommt.',
            zh: '只有这样，才能确定变化真的来自长度。',
            en: 'Only then do you know that a change really comes from the length.'
          }
        }
      ]
    }
  ]
});
