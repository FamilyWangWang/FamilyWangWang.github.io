/* O-A01 · Lichtquellen und Lichtausbreitung / 光源与光的传播 / Light sources and how light travels */
Lab.lesson({
  id: 'O-A01',
  requires: ['sims/shadow.js', { src: 'sims/shadow3d.js', module: true }],
  sim: () => Sims.shadow3d({ mode: 'slit', d: 50, w: 4 }),
  steps: [
    {
      type: 'explain',
      sim: { d: 50, w: 4, on: true, locked: ['d', 'w', 'on'] },
      text: {
        de: 'Ohne Licht sehen wir nichts. Aber woher kommt das Licht?\n\nManche Dinge **leuchten selbst**: die Sonne, eine Lampe, eine Kerzenflamme, ein Handybildschirm. Sie heißen [[lichtquelle|Lichtquellen]].\n\nAndere Dinge leuchten nicht selbst – wir sehen sie nur, weil Licht auf sie fällt: ein Buch, ein Ball, dein Freund. Sie heißen [[beleuchtet|beleuchtete Körper]].',
        zh: '没有光，我们什么也看不见。可是光是从哪里来的呢？\n\n有些物体**自己会发光**：太阳、电灯、烛焰、手机屏幕。它们叫做[[lichtquelle]]。\n\n另一些物体自己不发光——我们能看见它们，只是因为有光照在它们上面：书、球、你的朋友。它们叫做[[beleuchtet]]。',
        en: 'Without light we see nothing. But where does light come from?\n\nSome things **glow by themselves**: the Sun, a lamp, a candle flame, a phone screen. They are called [[lichtquelle|light sources]].\n\nOther things do not glow – we only see them because light falls on them: a book, a ball, your friend. Each is an [[beleuchtet]].'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der Mond leuchtet nachts ganz hell. Ist er eine Lichtquelle?',
        zh: '月亮晚上很亮。它是光源吗？',
        en: 'The Moon shines brightly at night. Is it a light source?'
      },
      options: [
        { de: 'Nein – er wird von der Sonne beleuchtet.', zh: '不是——它是被太阳照亮的。', en: 'No – it is lit by the Sun.' },
        { de: 'Ja – er leuchtet selbst, nur schwächer als die Sonne.', zh: '是——它自己发光，只是比太阳暗。', en: 'Yes – it glows by itself, just weaker than the Sun.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['d', 'w', 'on'] },
      text: {
        de: 'Im abgedunkelten Raum steht eine kleine Lampe. Davor steht eine schwarze Platte mit einem schmalen Spalt: eine [[blende]]. Nur durch den Spalt kommt Licht. Auf dem Schirm entsteht ein heller Streifen.\n\nIm 3D-Bild ist der Weg des Lichts sichtbar gemacht – so, als wäre etwas Staub oder Rauch in der Luft. So ein begrenztes Licht heißt [[lichtbuendel]].\n\nSchau dir die Ränder des Bündels an: Sie sind **gerade Linien**.',
        zh: '在暗室里放着一盏小灯，灯前面有一块带窄缝的黑板：[[blende]]。光只能从缝里穿过去，在光屏上形成一条亮条。\n\n3D 画面里，光走过的路径被显示出来了——就像空气里有些灰尘或烟雾一样。这样一束有边界的光叫做[[lichtbuendel]]。\n\n看看光束的边缘：它们都是**直线**。',
        en: 'In a darkened room there is a small lamp. In front of it stands a black plate with a narrow slit: an [[blende]]. Light only gets through the slit. A bright stripe appears on the screen.\n\nIn the 3D view the path of the light is made visible – as if there were some dust or smoke in the air. Such a limited bit of light is called a [[lichtbuendel]].\n\nLook at the edges of the beam: they are **straight lines**.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['d', 'w', 'on'] },
      text: {
        de: 'Was passiert mit dem hellen Streifen auf dem Schirm, wenn du die Blende **näher an die Lampe** schiebst?',
        zh: '如果把狭缝板**移近灯**，光屏上的亮条会怎样？',
        en: 'What happens to the bright stripe on the screen if you move the slit plate **closer to the lamp**?'
      },
      options: [
        { de: 'Er wird breiter.', zh: '变宽。', en: 'It gets wider.' },
        { de: 'Er wird schmaler.', zh: '变窄。', en: 'It gets narrower.' },
        { de: 'Er bleibt gleich breit.', zh: '宽度不变。', en: 'It stays the same width.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['w', 'on'] },
      text: {
        de: 'Schiebe die Blende bis auf **30 cm oder näher** an die Lampe heran (im 3D-Bild ziehen oder Schieberegler). Beobachte den Streifen.',
        zh: '把狭缝板移到离灯 **30 cm 或更近**的地方（在 3D 画面里拖动或用滑块）。观察亮条。',
        en: 'Move the slit plate to **30 cm or closer** to the lamp (drag it in the 3D view or use the slider). Watch the stripe.'
      },
      goal: s => s.d <= 30,
      done: {
        de: 'Der Streifen wird breiter! Das Licht läuft vom Lampenpunkt aus **geradeaus** durch den Spalt und weiter bis zum Schirm. Steht der Spalt näher an der Lampe, laufen die beiden Ränder weiter auseinander.',
        zh: '亮条变宽了！光从灯这个点出发，**沿直线**穿过缝隙，一直射到光屏上。缝离灯越近，两条边缘光线就张得越开。',
        en: 'The stripe gets wider! The light travels **straight** from the lamp through the slit and on to the screen. If the slit is closer to the lamp, the two edges spread further apart.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['on'] },
      text: {
        de: 'Mach den Spalt jetzt so **schmal** wie möglich (Spaltbreite 1 cm oder weniger).',
        zh: '现在把缝调得尽量**窄**（缝宽 1 cm 或更小）。',
        en: 'Now make the slit as **narrow** as possible (slit width 1 cm or less).'
      },
      goal: s => s.w <= 1,
      done: {
        de: 'Jetzt ist das Lichtbündel fast nur noch eine Linie. Ein unendlich dünnes Bündel nennt man [[lichtstrahl]]. In Wirklichkeit gibt es keinen unendlich dünnen Strahl – der Lichtstrahl ist ein **Modell**, mit dem wir den Weg des Lichts zeichnen.',
        zh: '现在光束几乎只是一条线了。无限细的光束叫做[[lichtstrahl]]。现实中并没有无限细的光束——光线是一个**模型**，我们用它来画出光走的路。',
        en: 'Now the light beam is almost just a line. An infinitely thin beam is called a [[lichtstrahl]]. In reality there is no infinitely thin ray – the light ray is a **model** we use to draw the path of light.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[lichtquelle|Lichtquellen]] leuchten selbst, beleuchtete Körper werfen nur Licht zurück.</li><li>Licht breitet sich **geradlinig** nach allen Seiten aus ([[geradlinig]]).</li><li>Wir zeichnen den Weg des Lichts als **Lichtstrahl**: eine gerade Linie mit Pfeil.</li><li>Licht ist unglaublich schnell: rund **300 000 km in jeder Sekunde**. Vom Mond zur Erde braucht es nur gut eine Sekunde, von der Sonne gut 8 Minuten.</li></ul>\n\nProbiere jetzt alles frei aus – auch die Lampe aus- und einschalten.',
        zh: '**小结**\n\n<ul><li>[[lichtquelle]]自己发光，被照亮的物体只是把光反射回来。</li><li>光向四面八方**沿直线**传播（[[geradlinig]]）。</li><li>我们用**光线**来表示光的路径：一条带箭头的直线。</li><li>光快得难以想象：**每秒大约 30 万千米**。从月球到地球只要一秒多，从太阳到地球大约 8 分钟。</li></ul>\n\n现在可以自由尝试——也可以开关灯试试。',
        en: '**Summary**\n\n<ul><li>A [[lichtquelle]] glows by itself; illuminated objects only send light back.</li><li>Light spreads out in **straight lines** in all directions ([[geradlinig]]).</li><li>We draw the path of light as a **light ray**: a straight line with an arrow.</li><li>Light is incredibly fast: about **300,000 km every second**. From the Moon to the Earth it takes just over a second, from the Sun about 8 minutes.</li></ul>\n\nNow try everything freely – including switching the lamp off and on.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches davon ist eine Lichtquelle?', zh: '下面哪个是光源？', en: 'Which of these is a light source?' },
          options: [{ de: 'eine brennende Kerze', zh: '点燃的蜡烛', en: 'a burning candle' }, { de: 'ein Spiegel', zh: '镜子', en: 'a mirror' }, { de: 'der Mond', zh: '月亮', en: 'the Moon' }],
          answer: 0,
          explain: { de: 'Eine Kerzenflamme erzeugt ihr Licht selbst. Spiegel und Mond leuchten nicht selbst – sie werfen nur Licht zurück, das auf sie fällt (der Mond das Sonnenlicht).', zh: '烛焰自己发光。镜子和月亮自己不发光——它们只是把照到它们上面的光反射回来（月亮反射的是太阳光）。', en: 'A candle flame produces its own light. Mirrors and the Moon do not shine by themselves – they only send back light that falls on them (the Moon reflects sunlight).' }
        },
        {
          q: { de: 'Wie breitet sich Licht aus?', zh: '光是怎样传播的？', en: 'How does light travel?' },
          options: [{ de: 'geradlinig, nach allen Seiten', zh: '沿直线，向四面八方', en: 'in straight lines, in all directions' }, { de: 'in Wellenlinien um Hindernisse herum', zh: '绕着障碍物弯弯曲曲地走', en: 'in curvy lines around obstacles' }, { de: 'nur nach oben', zh: '只向上', en: 'only upwards' }],
          answer: 0,
          explain: { de: 'Von einer Lichtquelle geht Licht geradlinig in alle Richtungen aus. Darum gibt es scharfe Schatten, und man kann nicht um die Ecke sehen.', zh: '光从光源出发，沿直线向各个方向传播。所以才会有清晰的影子，人也不能看到拐角后面。', en: 'Light travels from a light source in straight lines in all directions. That is why there are sharp shadows and why you cannot see round corners.' }
        },
        {
          q: { de: 'Was ist ein Lichtstrahl?', zh: '什么是光线？', en: 'What is a light ray?' },
          options: [{ de: 'ein Modell: ein unendlich dünnes Lichtbündel, gezeichnet als Linie mit Pfeil', zh: '一个模型：无限细的光束，画成带箭头的直线', en: 'a model: an infinitely thin beam, drawn as a line with an arrow' }, { de: 'ein Stab aus Licht, den man anfassen kann', zh: '一根能摸得到的光棒', en: 'a rod of light you can touch' }, { de: 'das Licht, das aus den Augen kommt', zh: '从眼睛里发出的光', en: 'the light that comes out of the eyes' }],
          answer: 0,
          explain: { de: 'Ein Lichtstrahl ist ein Modell: Man zeichnet ein sehr schmales Lichtbündel als Linie, der Pfeil zeigt die Richtung. Anfassen kann man Licht nicht, und es kommt nicht aus den Augen, sondern fällt in sie hinein.', zh: '光线是一种模型：把很细的光束画成一条线，箭头表示方向。光是摸不到的，它也不是从眼睛里发出的，而是射进眼睛里的。', en: 'A light ray is a model: a very narrow beam of light is drawn as a line, and the arrow shows the direction. Light cannot be touched, and it does not come out of the eyes but falls into them.' }
        }
      ]
    }
  ]
});
