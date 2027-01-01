/* S-C09 · Auf der Flasche pusten und den Schall messen / 吹瓶子，测声速 / Blowing across a bottle and measuring sound */
Lab.lesson({
  id: 'S-C09',
  requires: [{ src: 'sims/flaschenton3d.js', module: true }],
  sim: () => Sims.flaschenton3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'voll', v: 800, locked: ['v'] },
      text: {
        de: 'Pustest du über die Öffnung einer Flasche, hörst du einen tiefen Ton. Was schwingt da?\n\nDie Luft im **Hals** (orange) ist wie ein Pfropfen. Sie drückt die Luft im **Bauch** zusammen, wird zurückgefedert, schießt hinaus und wird wieder hineingezogen. Also eine Masse an einer Feder, beides aus Luft. Das Modell rechnet ohne Reibung. In Wirklichkeit schwingt der Pfropfen nur ganz wenig und viel schneller als im Bild.',
        zh: '对着瓶口吹气，会听到低沉的声音。是什么在振动？\n\n**瓶颈**里的空气（橙色）像一个塞子。它压缩**瓶身**里的空气，被弹回来，冲出去，又被吸进来。这就是弹簧上的一个重物，只是两者都是空气。模型不考虑摩擦。实际上，空气塞的振幅很小，而且比画面中快得多。',
        en: 'If you blow across the mouth of a bottle, you hear a deep note. What is vibrating there?\n\nThe air in the **neck** (orange) is like a plug. It compresses the air in the **body**, is pushed back, shoots out and is pulled in again. So it is a mass on a spring, both made of air. The model calculates without friction. In reality the plug moves only a tiny bit and much faster than in the picture.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'voll', v: 200, hide: true, locked: ['v'] },
      text: {
        de: 'In der leeren Flasche sind 800 cm³ Luft. Du füllst Wasser ein, bis nur noch **200 cm³** Luft übrig sind, und pustest wieder. Wie ändert sich die Frequenz?',
        zh: '空瓶里有 800 cm³ 空气。你往里加水，直到只剩 **200 cm³** 空气，再吹一次。频率怎样变化？',
        en: 'The empty bottle contains 800 cm³ of air. You fill in water until only **200 cm³** of air are left and blow again. How does the frequency change?'
      },
      options: [
        { de: 'Sie wird halb so groß.', zh: '变成一半。', en: 'It becomes half as large.' },
        { de: 'Sie wird doppelt so groß.', zh: '变成两倍。', en: 'It becomes twice as large.' },
        { de: 'Sie wird viermal so groß.', zh: '变成四倍。', en: 'It becomes four times as large.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'voll', v: 800, reset: true },
      text: {
        de: 'Verringere die Luft auf **400 cm³** und dann auf **200 cm³**.',
        zh: '把空气减少到 **400 cm³**，再到 **200 cm³**。',
        en: 'Reduce the air to **400 cm³** and then to **200 cm³**.'
      },
      goal: s => s.seen.includes('v:400') && s.seen.includes('v:200'),
      done: {
        de: '106 Hz, 150 Hz, 211 Hz. Ein Viertel der Luft gibt die **doppelte** Frequenz, eine Oktave höher. Weniger Luft ist eine härtere Feder: Derselbe kleine Stoß des Pfropfens presst sie stärker zusammen.\n\nDie Feder ist viermal so hart. Die Frequenz wächst aber nur mit der **Wurzel**, genau wie beim Federpendel.',
        zh: '106 Hz、150 Hz、211 Hz。空气剩四分之一，频率变为**两倍**，高一个八度。空气少，弹簧就更硬：空气塞推进同样一点，空气被压得更厉害。\n\n弹簧硬了四倍，频率却只按**平方根**增大，和弹簧振子一样。',
        en: '106 Hz, 150 Hz, 211 Hz. A quarter of the air gives **twice** the frequency, one octave higher. Less air is a stiffer spring: the same small push of the plug compresses it more strongly.\n\nThe spring is four times as stiff. But the frequency grows only with the **square root**, just as for a mass on a spring.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hals', A: 0.75, hide: true, locked: ['A'] },
      text: {
        de: 'Zwei Flaschen haben gleich viel Luft im Bauch und gleich lange Hälse. Der Hals der zweiten hat aber nur **ein Viertel** der Öffnungsfläche. Wie klingt die zweite?',
        zh: '两只瓶子瓶身的空气一样多，瓶颈一样长。但第二只瓶颈的截面积只有**四分之一**。第二只的声音怎样？',
        en: 'Two bottles have the same amount of air in the body and equally long necks. But the neck of the second has only **a quarter** of the opening area. How does the second sound?'
      },
      options: [{ de: 'höher', zh: '更高', en: 'higher' }, { de: 'gleich hoch', zh: '一样高', en: 'equally high' }, { de: 'tiefer', zh: '更低', en: 'lower' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'hals', A: 3, reset: true },
      text: { de: 'Vergleiche die Öffnung von **3 cm²** mit **0,75 cm²**.', zh: '比较截面积 **3 cm²** 和 **0.75 cm²**。', en: 'Compare the opening of **3 cm²** with **0.75 cm²**.' },
      goal: s => s.seen.includes('A:3') && s.seen.includes('A:0.75'),
      done: {
        de: '150 Hz und 75 Hz: eine Oktave **tiefer**. Der dünne Pfropfen ist zwar viermal leichter. Aber er verdrängt bei gleichem Weg auch nur ein Viertel der Luft, und der Druck wirkt nur auf ein Viertel der Fläche. Die Rückstellkraft sinkt auf ein Sechzehntel.\n\nDie Kraft nimmt also stärker ab als die Masse, und das Hin und Her dauert länger.',
        zh: '150 Hz 和 75 Hz：**低**一个八度。细的空气塞确实只有四分之一重。但移动同样距离，它也只推开四分之一的空气，而且压强只作用在四分之一的面积上。回复力减小到十六分之一。\n\n力比质量减小得更多，所以来回一次更慢。',
        en: '150 Hz and 75 Hz: one octave **lower**. The thin plug is indeed four times lighter. But for the same distance it also pushes aside only a quarter of the air, and the pressure acts on only a quarter of the area. The restoring force falls to one sixteenth.\n\nSo the force decreases more than the mass, and going back and forth takes longer.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mess', c: 345, L: 10, hide: true, locked: ['c', 'L'] },
      text: {
        de: 'Aus Tonhöhe und Maßen der Flasche kann man die **Schallgeschwindigkeit** berechnen. Außen schwingt noch etwas Luft mit, deshalb ist der Pfropfen 10 cm lang. Jemand misst nur das Glas und rechnet mit **8,5 cm**. Alles andere stimmt. Was kommt heraus?',
        zh: '由音高和瓶子的尺寸可以算出**声速**。瓶口外还有一点空气跟着振动，所以空气塞长 10 cm。有人只量了玻璃，用 **8.5 cm** 计算，其它都正确。结果怎样？',
        en: 'From the pitch and the dimensions of the bottle you can calculate the **speed of sound**. Some air outside swings along too, so the plug is 10 cm long. Someone measures only the glass and calculates with **8.5 cm**. Everything else is right. What is the result?'
      },
      options: [
        { de: 'eine zu kleine Schallgeschwindigkeit', zh: '声速偏小', en: 'a speed of sound that is too small' },
        { de: 'die richtige Schallgeschwindigkeit', zh: '声速正确', en: 'the right speed of sound' },
        { de: 'eine zu große Schallgeschwindigkeit', zh: '声速偏大', en: 'a speed of sound that is too large' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mess', c: 300, L: 10, reset: true },
      text: {
        de: 'Die roten Punkte sind Messwerte. Verschiebe die Schallgeschwindigkeit, bis die Kurve sie trifft, erst mit **10 cm**, dann mit **8,5 cm**.',
        zh: '红点是测量值。调节声速，使曲线穿过它们：先用 **10 cm**，再用 **8.5 cm**。',
        en: 'The red points are measurements. Shift the speed of sound until the curve meets them, first with **10 cm**, then with **8.5 cm**.'
      },
      goal: s => s.seen.includes('m:10') && s.seen.includes('m:8.5'),
      done: {
        de: 'Mit 10 cm passt die Kurve bei rund **345 m/s**, mit 8,5 cm schon bei 315 m/s. Der wahre Wert ist etwa 343 m/s bei 20 °C.\n\nBeide Kurven gehen gleich gut durch die Punkte! Eine schöne Kurve beweist also noch nicht, dass alle Maße stimmen. Solche Fehler in eine Richtung nennt man **systematisch**. Mehr Messungen helfen nicht dagegen.',
        zh: '用 10 cm 时，曲线在约 **345 m/s** 处吻合；用 8.5 cm 时，315 m/s 就吻合了。20 °C 时真实值约为 343 m/s。\n\n两条曲线都同样好地穿过各点！可见，曲线漂亮并不证明所有尺寸都对。这种总偏向一边的误差叫**系统误差**，多测几次也没有用。',
        en: 'With 10 cm the curve fits at about **345 m/s**, with 8.5 cm already at 315 m/s. The true value is about 343 m/s at 20 °C.\n\nBoth curves pass through the points equally well! So a nice curve does not yet prove that all dimensions are right. Such errors in one direction are called **systematic**. More measurements do not help against them.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'voll', v: 400 },
      text: {
        de: '**So misst du selbst:** 1. Wiege die Flasche bei jedem Füllstand. 1 g Wasser füllt 1 cm³. So kennst du die Luft im Bauch genau. 2. Nimm die Frequenz mit einer App auf, zum Beispiel phyphox. 3. Trage das **Quadrat der Frequenz** gegen **1 geteilt durch Luftvolumen** auf. Du bekommst eine Gerade, und aus ihrer Steigung folgt die Schallgeschwindigkeit.\n\n**Achtung:** Zähle die Luft im Hals nicht zum Bauch. Und puste sanft, sonst springt der Ton auf einen höheren.',
        zh: '**自己动手测：** 1. 每次加水后称瓶子。1 g 水占 1 cm³，这样就能准确知道瓶身里的空气。2. 用手机应用记录频率，例如 phyphox。3. 以**频率的平方**对 **1 除以空气体积**作图，得到一条直线，由斜率求出声速。\n\n**注意：** 瓶颈里的空气不要算进瓶身。吹得要轻，否则会跳到更高的音。',
        en: '**How to measure it yourself:** 1. Weigh the bottle at every filling level. 1 g of water fills 1 cm³. So you know the air in the body exactly. 2. Record the frequency with an app, for example phyphox. 3. Plot the **square of the frequency** against **1 divided by the air volume**. You get a straight line, and the speed of sound follows from its slope.\n\n**Careful:** do not count the air in the neck as part of the body. And blow gently, otherwise the note jumps to a higher one.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Flasche klingt mit 450 cm³ Luft im Bauch bei 140 Hz. Bei wie viel Luft klingt sie mit 280 Hz?',
            zh: '一只瓶子瓶身有 450 cm³ 空气时音高 140 Hz。空气是多少时音高为 280 Hz？',
            en: 'A bottle sounds at 140 Hz with 450 cm³ of air in the body. With how much air does it sound at 280 Hz?'
          },
          options: [{ de: '225 cm³', zh: '225 cm³', en: '225 cm³' }, { de: '112,5 cm³', zh: '112.5 cm³', en: '112.5 cm³' }, { de: '900 cm³', zh: '900 cm³', en: '900 cm³' }],
          answer: 1,
          explain: {
            de: 'Doppelte Frequenz braucht ein Viertel der Luft: 450 : 4 = 112,5.',
            zh: '频率两倍需要四分之一的空气：450 ÷ 4 = 112.5。',
            en: 'Twice the frequency needs a quarter of the air: 450 : 4 = 112.5.'
          }
        },
        {
          q: {
            de: 'Flasche und Umgebung sind mit Helium gefüllt. Dort ist der Schall fast dreimal so schnell wie in Luft. Wie klingt dieselbe Flasche?',
            zh: '瓶内和周围都充满氦气，其中声速几乎是空气中的三倍。同一只瓶子的声音怎样？',
            en: 'The bottle and its surroundings are filled with helium. There sound is almost three times as fast as in air. How does the same bottle sound?'
          },
          options: [
            { de: 'fast dreimal so hoch', zh: '频率几乎是三倍', en: 'almost three times as high' },
            { de: 'genauso hoch', zh: '一样高', en: 'equally high' },
            { de: 'fast dreimal so tief', zh: '频率几乎只有三分之一', en: 'almost three times as low' }
          ],
          answer: 0,
          explain: { de: 'Die Frequenz ist proportional zur Schallgeschwindigkeit.', zh: '频率与声速成正比。', en: 'The frequency is proportional to the speed of sound.' }
        },
        {
          q: {
            de: 'Eine Flasche hat einen langen Hals, eine zweite einen kurzen. Bauch und Öffnung sind gleich. Welche klingt tiefer?',
            zh: '一只瓶子瓶颈长，另一只瓶颈短，瓶身和截面积相同。哪只声音更低？',
            en: 'One bottle has a long neck, a second one a short neck. Body and opening are the same. Which sounds lower?'
          },
          options: [
            { de: 'die mit dem kurzen Hals', zh: '瓶颈短的', en: 'the one with the short neck' },
            { de: 'beide gleich', zh: '一样', en: 'both the same' },
            { de: 'die mit dem langen Hals', zh: '瓶颈长的', en: 'the one with the long neck' }
          ],
          answer: 2,
          explain: { de: 'Ein längerer Pfropfen ist schwerer und schwingt langsamer.', zh: '空气塞越长越重，振动越慢。', en: 'A longer plug is heavier and swings more slowly.' }
        },
        {
          q: {
            de: 'Du willst aus deinen Messwerten eine Gerade durch den Nullpunkt bekommen. Was trägst du gegen 1 : Luftvolumen auf?',
            zh: '你想让测量值连成一条过原点的直线。应该用什么对“1 ÷ 空气体积”作图？',
            en: 'You want to get a straight line through the origin from your measurements. What do you plot against 1 : air volume?'
          },
          options: [
            { de: 'die Frequenz', zh: '频率', en: 'the frequency' },
            { de: 'das Quadrat der Frequenz', zh: '频率的平方', en: 'the square of the frequency' },
            { de: 'die Wurzel der Frequenz', zh: '频率的平方根', en: 'the square root of the frequency' }
          ],
          answer: 1,
          explain: {
            de: 'Viertel Luft, doppelte Frequenz, vierfaches Quadrat.',
            zh: '空气四分之一，频率两倍，平方四倍。',
            en: 'A quarter of the air, twice the frequency, four times the square.'
          }
        }
      ]
    }
  ]
});
