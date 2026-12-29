/* TG-C01 · Der LCD-Bildschirm: Licht an- und ausdrehen / 液晶屏：把光“拧”开和“拧”关 / The LCD screen: twisting light on and off */
Lab.lesson({
  id: 'TG-C01',
  requires: [{ src: 'sims/lcd3d.js', module: true }],
  sim: () => Sims.lcd3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'pixel', kristall: false, U: 0, reset: true, locked: ['kristall', 'U'] },
      text: {
        de: 'Licht ist eine Welle und schwingt quer zu seiner Richtung. Ein **Polarisationsfilter** lässt nur eine Schwingungsrichtung durch.\n\nHier stehen zwei Filter hintereinander, um 90° verdreht. Hinten leuchtet immer eine Lampe. Nichts kommt an: Filter 2 sperrt genau das, was Filter 1 übrig lässt.',
        zh: '光是一种波，振动方向与传播方向垂直。**偏振片**只让一个振动方向通过。\n\n这里前后放着两片，互相转了 90°。后面的灯一直亮着，却什么也透不过来：滤光片 2 挡住的，正是滤光片 1 留下的那部分。',
        en: 'Light is a wave and vibrates across its direction of travel. A **polarising filter** lets only one direction of vibration through.\n\nHere two filters stand one behind the other, turned by 90°. At the back a lamp is always on. Nothing arrives: filter 2 blocks exactly what filter 1 leaves over.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pixel', kristall: false, U: 0, reset: true, locked: ['U'] },
      text: {
        de: 'Fülle **Flüssigkristalle** zwischen die Filter, noch ohne Spannung. Was ändert sich?',
        zh: '在两片之间装入**液晶**，先不加电压。有什么变化？',
        en: 'Fill **liquid crystals** between the filters, still without a voltage. What changes?'
      },
      goal: s => s.seen.includes('p:0:0') && s.seen.includes('p:1:0'),
      done: {
        de: 'Der Bildpunkt leuchtet! Die länglichen Moleküle bilden eine **Wendeltreppe** mit einer Vierteldrehung. Das Licht folgt ihr, seine Schwingungsrichtung wird um 90° gedreht, und es passt genau durch Filter 2.',
        zh: '像素亮了！细长的分子排成一座转了四分之一圈的**旋转楼梯**。光跟着它走，振动方向转过 90°，正好能穿过滤光片 2。',
        en: 'The pixel lights up! The long molecules form a **spiral staircase** with a quarter turn. The light follows it, its direction of vibration is turned by 90°, and it fits exactly through filter 2.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pixel', kristall: true, U: 5, hide: true, locked: ['kristall', 'U'] },
      text: {
        de: 'Mit **5 V** Spannung richten sich die Moleküle auf: Sie zeigen nun alle in Richtung des Lichtstrahls und drehen das Licht nicht mehr. Wie sieht der Bildpunkt aus?',
        zh: '加上 **5 V** 电压，分子都竖起来：全部指向光线的方向，不再转动光的振动。像素看起来怎样？',
        en: 'With a voltage of **5 V** the molecules stand up: now they all point along the ray of light and no longer turn the light. What does the pixel look like?'
      },
      options: [
        { de: 'dunkel', zh: '暗的', en: 'dark' },
        { de: 'noch heller', zh: '更亮', en: 'even brighter' },
        { de: 'unverändert hell', zh: '一样亮', en: 'just as bright as before' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'pixel', kristall: true, U: 0, reset: true, locked: ['kristall'] },
      text: {
        de: 'Prüfe **5 V**. Suche dann die Spannung für **halbe Helligkeit**.',
        zh: '检查 **5 V**。然后找出亮度为**一半**的电压。',
        en: 'Check **5 V**. Then find the voltage for **half brightness**.'
      },
      goal: s => s.seen.includes('p:1:5') && s.seen.includes('p:1:2.5'),
      done: {
        de: 'Bei 5 V dunkel, bei **2,5 V** halb hell. Mit der Spannung lässt sich also jede Graustufe einstellen. Vor drei solchen Punkten sitzen Farbfilter in Rot, Grün und Blau: Daraus entsteht jede Farbe.',
        zh: '5 V 时暗，**2.5 V** 时半亮。所以用电压可以调出任何灰度。三个这样的点前面分别放红、绿、蓝滤色片，就能组成各种颜色。',
        en: 'Dark at 5 V, half bright at **2.5 V**. So with the voltage every shade of grey can be set. In front of three such dots sit colour filters in red, green and blue: these make up every colour.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'brille', w: 90, hide: true, locked: ['w'] },
      text: {
        de: 'Aus einem LCD-Bildschirm kommt nur Licht mit **einer** Schwingungsrichtung. Eine Polarisations-Sonnenbrille lässt es gut durch. Nun drehst du die Brille um **90°**. Was siehst du?',
        zh: '液晶屏发出的光只有**一个**振动方向。偏光太阳镜正好让它通过。现在把眼镜转 **90°**，你看到什么？',
        en: 'From an LCD screen comes light with only **one** direction of vibration. A pair of polarising sunglasses lets it through well. Now you turn the glasses by **90°**. What do you see?'
      },
      options: [
        { de: 'dasselbe Bild', zh: '同样的画面', en: 'the same picture' },
        { de: 'einen schwarzen Bildschirm', zh: '黑色的屏幕', en: 'a black screen' },
        { de: 'ein Bild, das auf dem Kopf steht', zh: '上下颠倒的画面', en: 'an upside-down picture' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'brille', w: 0, reset: true },
      text: { de: 'Drehe die Brille auf **45°** und auf **90°**.', zh: '把眼镜转到 **45°** 和 **90°**。', en: 'Turn the glasses to **45°** and to **90°**.' },
      goal: s => s.seen.includes('w:45') && s.seen.includes('w:90'),
      done: {
        de: 'Bei 45° kommt noch die Hälfte an, bei 90° nichts. Die Brille wirkt wie ein dritter Filter. Bei Fahrkartenautomaten und Tankanzeigen kann das richtig stören.',
        zh: '45° 时还剩一半，90° 时什么都没有。眼镜就像第三片滤光片。看售票机或加油机的显示屏时，这真的会碍事。',
        en: 'At 45° half still arrives, at 90° nothing. The glasses act like a third filter. With ticket machines and petrol pump displays this can be a real nuisance.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strom', art: 'lcd', bild: 'schwarz', hide: true, locked: ['art', 'bild'] },
      text: {
        de: 'Ein LCD hat hinten eine Lampe, die immer gleich hell leuchtet. Beim **OLED** leuchtet jeder Punkt selbst und kann ausgehen. Beide zeigen nun ein **ganz schwarzes** Bild. Wer spart dabei viel Strom?',
        zh: '液晶屏后面有一盏亮度不变的灯。**OLED** 的每个点自己发光，也可以熄灭。现在两者都显示**全黑**画面。谁能省很多电？',
        en: 'An LCD has a lamp at the back that always shines equally brightly. In an **OLED** every dot shines by itself and can go out. Both now show an **all black** picture. Which saves a lot of power?'
      },
      options: [{ de: 'das LCD', zh: '液晶屏', en: 'the LCD' }, { de: 'beide gleich', zh: '两者一样', en: 'both equally' }, { de: 'das OLED', zh: 'OLED', en: 'the OLED' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'strom', art: 'lcd', bild: 'weiss', reset: true },
      text: { de: 'Miss alle **vier** Fälle.', zh: '测量全部**四种**情况。', en: 'Measure all **four** cases.' },
      goal: s => ['lcd:weiss', 'lcd:schwarz', 'oled:weiss', 'oled:schwarz'].every(x => s.seen.includes('s:' + x)),
      done: {
        de: 'Das LCD braucht immer 2 W: Schwarz heißt hier nur, dass das Licht versperrt wird. Das OLED fällt auf 0,3 W, braucht bei ganz Weiß aber mehr. Darum spart der dunkle Modus nur auf OLED-Handys deutlich Akku.',
        zh: '液晶屏总是 2 W：黑色只是把光挡住了。OLED 降到 0.3 W，但全白时用电更多。所以深色模式只在 OLED 手机上才明显省电。',
        en: 'The LCD always needs 2 W: black only means that the light is blocked. The OLED drops to 0.3 W, but needs more when all white. That is why dark mode saves noticeable battery only on OLED phones.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum wirkt Schwarz auf einem LCD im dunklen Zimmer oft dunkelgrau?',
            zh: '为什么在黑暗的房间里，液晶屏上的黑色常常像深灰？',
            en: 'Why does black on an LCD often look dark grey in a dark room?'
          },
          options: [
            {
              de: 'Weil die Lampe an ist und etwas Licht durch die Filter kommt.',
              zh: '因为灯亮着，有一点光漏过滤光片。',
              en: 'Because the lamp is on and a little light gets through the filters.'
            },
            { de: 'Weil das Auge Schwarz nicht sehen kann.', zh: '因为眼睛看不见黑色。', en: 'Because the eye cannot see black.' },
            { de: 'Weil die Kristalle grau sind.', zh: '因为液晶是灰色的。', en: 'Because the crystals are grey.' }
          ],
          answer: 0,
          explain: { de: 'Kein Filter sperrt vollkommen.', zh: '没有滤光片能完全挡住光。', en: 'No filter blocks perfectly.' }
        },
        {
          q: {
            de: 'Ein Bildpunkt soll dunkler werden. Was tut der Bildschirm in unserem Modell?',
            zh: '要让一个像素变暗，我们模型里的屏幕怎么做？',
            en: 'A pixel is to become darker. What does the screen do in our model?'
          },
          options: [
            { de: 'Er dreht Filter 2 weiter.', zh: '把滤光片 2 再转一点。', en: 'It turns filter 2 further.' },
            { de: 'Er macht die Lampe aus.', zh: '关掉灯。', en: 'It switches off the lamp.' },
            { de: 'Er erhöht die Spannung an diesem Punkt.', zh: '提高这个点的电压。', en: 'It raises the voltage at this pixel.' }
          ],
          answer: 2,
          explain: { de: 'Mehr Spannung, weniger Drehung, weniger Licht.', zh: '电压越高，转得越少，光越少。', en: 'More voltage, less turning, less light.' }
        },
        {
          q: {
            de: 'Zwei Filter stehen gleich ausgerichtet hintereinander, dazwischen ist nichts. Was passiert mit dem Licht aus Filter 1?',
            zh: '两片滤光片方向相同，中间什么都没有。滤光片 1 出来的光会怎样？',
            en: 'Two filters stand one behind the other, aligned the same way, with nothing in between. What happens to the light from filter 1?'
          },
          options: [
            { de: 'Es wird ganz gesperrt.', zh: '全被挡住。', en: 'It is blocked completely.' },
            { de: 'Es kommt durch Filter 2.', zh: '能通过滤光片 2。', en: 'It gets through filter 2.' },
            { de: 'Es wird um 90° gedreht.', zh: '转过 90°。', en: 'It is turned by 90°.' }
          ],
          answer: 1,
          explain: { de: 'Es schwingt schon in der richtigen Richtung.', zh: '它的振动方向本来就对。', en: 'It already vibrates in the right direction.' }
        }
      ]
    }
  ]
});
