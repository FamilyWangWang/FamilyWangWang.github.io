/* S-A01 · Wie entsteht Schall? / 声音是怎样产生的 / How is sound made? */
Lab.lesson({
  id: 'S-A01',
  requires: ['sims/sources.js', { src: 'sims/sources3d.js', module: true }],
  sim: () => Sims.sources3d({ mode: 'ruler', l: 25 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ruler', modes: ['ruler'], l: 25, reset: true, records: [], locked: ['mode', 'l', 'pluck', 'record'] },
      text: {
        de: 'Überall um uns herum entsteht [[schall]]: Stimmen, Musik, Vogelgezwitscher, Straßenlärm. Alles, was Schall aussendet, heißt [[schallquelle]] – eine Gitarre, ein Lautsprecher, dein Kehlkopf.\n\nHaben alle Schallquellen etwas gemeinsam? Das untersuchen wir mit drei einfachen Versuchen.\n\nZuerst: Ein Stahllineal liegt auf einem Holzklotz und wird mit einer Klemme festgehalten. 25 cm ragen über die Kante hinaus.',
        zh: '我们周围到处都有[[schall]]：说话声、音乐、鸟叫声、街道上的噪声。凡是能发出声音的物体都叫做[[schallquelle]]——吉他、扬声器、你的喉咙。\n\n所有的声源有没有共同点？我们用三个简单的实验来研究。\n\n第一个实验：一把钢尺放在木块上，用夹子夹紧，伸出木块边缘 25 cm。',
        en: 'Sound – [[schall]] – is all around us: voices, music, birdsong, traffic noise. Anything that gives out sound is a [[schallquelle]] – a guitar, a loudspeaker, your voice box.\n\nDo all sound sources have something in common? We find out with three simple experiments.\n\nFirst: a steel ruler lies on a wooden block, held by a clamp. 25 cm stick out over the edge.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Zupfe das Lineal bei **25 cm** Überstand an (Knopf oder Klick auf das Lineal). Schiebe es dann auf **5 cm** und zupfe noch einmal. Was siehst du? Und würde man einen Ton hören? (Das steht in der Anzeige.)',
        zh: '钢尺伸出 **25 cm** 时拨动它（按按钮或点击钢尺）。然后把它推到只伸出 **5 cm**，再拨动一次。你看到了什么？能听到声音吗？（看显示的数据。）',
        en: 'Pluck the ruler with **25 cm** sticking out (button or click the ruler). Then push it in to **5 cm** and pluck again. What do you see? And would you hear a tone? (The display tells you.)'
      },
      goal: s => s.seen.includes('ruler|25') && s.seen.includes('ruler|5'),
      done: {
        de: 'Bei 25 cm schwingt das Lineal sichtbar hin und her – etwa **10-mal pro Sekunde** –, aber man hört keinen Ton. Bei 5 cm schwingt es so schnell (**262-mal pro Sekunde**), dass man die Bewegung kaum sieht – dafür hört man einen deutlichen Ton. Das Hin- und Herbewegen heißt [[schwingung]].',
        zh: '伸出 25 cm 时，钢尺明显地来回摆动——大约**每秒 10 次**——但是听不到声音。伸出 5 cm 时，它振动得非常快（**每秒 262 次**），几乎看不清它的运动——却能听到清楚的声音。这种来回的运动叫做[[schwingung]]。',
        en: 'At 25 cm the ruler visibly swings to and fro – about **10 times per second** – but you hear no tone. At 5 cm it vibrates so fast (**262 times per second**) that you can hardly see the motion – but you hear a clear tone. Moving to and fro like this is called a [[schwingung]].'
      }
    },
    {
      type: 'task',
      sim: { records: [], locked: ['mode'] },
      text: {
        de: 'Zupfe das Lineal bei **5, 10, 15 und 20 cm** Überstand an und trage jedes Mal die Werte ein.',
        zh: '钢尺分别伸出 **5、10、15 和 20 cm** 时拨动它，每次都记录数据。',
        en: 'Pluck the ruler with **5, 10, 15 and 20 cm** sticking out and record the values each time.'
      },
      goal: s => [5, 10, 15, 20].every(l => s.records.some(r => r.l === l)),
      done: {
        de: '5 cm: 262 · 10 cm: 65 · 15 cm: 29 · 20 cm: 16 Schwingungen pro Sekunde. Je kürzer das Lineal, desto **schneller** schwingt es und desto **höher** klingt der Ton. Bei 20 cm hört man nichts mehr: Unser Ohr hört erst ab etwa **20 Schwingungen pro Sekunde**.',
        zh: '5 cm：每秒 262 次 · 10 cm：65 次 · 15 cm：29 次 · 20 cm：16 次。钢尺越短，振动得越**快**，声音就越**高**。伸出 20 cm 时就听不到声音了：我们的耳朵要每秒振动大约 **20 次**以上才能听到。',
        en: '5 cm: 262 · 10 cm: 65 · 15 cm: 29 · 20 cm: 16 vibrations per second. The shorter the ruler, the **faster** it vibrates and the **higher** the tone. At 20 cm you hear nothing any more: our ears only hear from about **20 vibrations per second** upwards.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'drum', modes: ['drum'], s: 1, hand: false, locked: ['mode', 'hand', 'record'] },
      text: {
        de: 'Auf einer Trommel liegen Reiskörner. Schlage einmal **leicht** und einmal **kräftig** auf die Trommel und beobachte die Reiskörner.',
        zh: '鼓面上放着一些米粒。先**轻轻地**敲一次鼓，再**用力**敲一次，观察米粒。',
        en: 'Some grains of rice lie on a drum. Hit the drum once **lightly** and once **hard** and watch the rice.'
      },
      goal: s => s.seen.includes('drum|1') && s.seen.includes('drum|3'),
      done: {
        de: 'Die Reiskörner hüpfen – das Trommelfell schwingt also, auch wenn man es kaum sieht. Leichter Schlag: Die Körner springen etwa 3 mm hoch, der Schallpegelmesser zeigt **62 dB**. Kräftiger Schlag: rund 23 mm, **72 dB**. Je stärker die Schwingung, desto **lauter** der Schall.',
        zh: '米粒跳了起来——说明鼓面在振动，尽管几乎看不出来。轻敲：米粒跳起大约 3 mm 高，声级计显示 **62 dB**。重敲：大约 23 mm，**72 dB**。振动越强，声音越**响**。',
        en: 'The rice hops – so the drum skin is vibrating, even if you can hardly see it. Light hit: the grains jump about 3 mm high, the sound level meter shows **62 dB**. Hard hit: about 23 mm, **72 dB**. The stronger the vibration, the **louder** the sound.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Schlage kräftig auf die Trommel und lege **gleich danach** die Hand auf das Trommelfell. Was passiert?',
        zh: '用力敲鼓，然后**马上**把手按在鼓面上。会发生什么？',
        en: 'Hit the drum hard and **straight away** put your hand on the drum skin. What happens?'
      },
      goal: s => s.seen.includes('drum|stop'),
      done: {
        de: 'Die Hand stoppt die Schwingung – und im selben Augenblick ist der Ton weg, die Reiskörner bleiben liegen. **Ohne Schwingung kein Schall.** So bringt man auch eine klingende Glocke oder eine Gitarrensaite zum Schweigen.',
        zh: '手使振动停止了——声音同时也消失了，米粒也不再跳动。**没有振动就没有声音。**用同样的方法也可以让正在响的钟或吉他弦停下来。',
        en: 'The hand stops the vibration – and at the same moment the sound is gone and the rice lies still. **No vibration, no sound.** That is also how you silence a ringing bell or a guitar string.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'jar', modes: ['jar'], ring: false, pump: false, p: 1000, locked: ['mode', 'ring', 'pump', 'vent', 'record'] },
      text: {
        de: 'Eine elektrische Klingel steht unter einer Glasglocke. Eine Pumpe saugt die Luft aus der Glocke ab. Was hört man von der Klingel, wenn fast keine Luft mehr in der Glocke ist?',
        zh: '一个电铃放在玻璃罩里。抽气机把罩里的空气抽出来。当罩里几乎没有空气时，还能听到电铃的声音吗？',
        en: 'An electric bell stands under a glass jar. A pump sucks the air out of the jar. What do you hear from the bell when there is hardly any air left in the jar?'
      },
      options: [
        { de: 'Fast nichts mehr', zh: '几乎听不到了', en: 'Almost nothing' },
        { de: 'Genauso viel wie vorher', zh: '和原来一样响', en: 'Just as much as before' },
        { de: 'Lauter als vorher', zh: '比原来更响', en: 'Louder than before' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Schalte die Klingel ein und pumpe die Luft ab, bis der Druck **unter 2 mbar** liegt. Lass danach die Luft wieder hinein, während die Klingel weiterläutet.',
        zh: '接通电铃，然后抽气，直到罩内气压**低于 2 mbar**。然后在电铃继续响的同时放入空气。',
        en: 'Switch the bell on and pump the air out until the pressure is **below 2 mbar**. Then let the air back in while the bell keeps ringing.'
      },
      goal: s => s.seen.includes('jar|vac') && s.ring && s.p > 999,
      done: {
        de: 'Der Klöppel schlägt die ganze Zeit sichtbar auf die Glocke. Trotzdem sinkt der Schallpegel beim Abpumpen von **70 dB** auf etwa **25 dB** – so leise wie das Zimmer selbst; ein wenig Schall gelangt nur noch über die Bodenplatte nach außen. Mit der Luft kommt auch der Ton zurück. Schall braucht einen Stoff, der ihn weiterträgt – einen [[schallmedium]] wie Luft, Wasser oder Holz. Im [[vakuum]], zum Beispiel im Weltall, gibt es keinen Schall.',
        zh: '小锤一直在明显地敲打铃碗。但是抽气时，声级从 **70 dB** 降到大约 **25 dB**——和房间本身一样安静；只有一点点声音通过底板传出来。空气进来后，声音又回来了。声音需要物质来传播——即[[schallmedium]]，例如空气、水或木头。在[[vakuum]]中（例如太空中）没有声音。',
        en: 'The clapper keeps visibly striking the bell. Even so, the sound level drops from **70 dB** to about **25 dB** as the air is pumped out – as quiet as the room itself; only a little sound still gets out through the base plate. When the air comes back, so does the sound. Sound needs a material to carry it – a [[schallmedium]] such as air, water or wood. In a [[vakuum]], for example in space, there is no sound.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[schall]] entsteht, wenn eine [[schallquelle]] **schwingt** (sich schnell hin und her bewegt). Hört die [[schwingung]] auf, hört auch der Schall auf.</li><li>Schnellere Schwingung → **höherer** Ton. Erst ab etwa 20 Schwingungen pro Sekunde hören wir etwas.</li><li>Stärkere Schwingung → **lauterer** Ton.</li><li>Schall braucht einen [[schallmedium]] (Luft, Wasser, feste Stoffe). Im [[vakuum]] gibt es keinen Schall.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[schallquelle]]**振动**（快速地来回运动）时就产生了[[schall]]。[[schwingung]]停止，声音也就停止。</li><li>振动越快 → 声音越**高**。每秒振动大约 20 次以上我们才能听到。</li><li>振动越强 → 声音越**响**。</li><li>声音的传播需要[[schallmedium]]（空气、水、固体）。[[vakuum]]中没有声音。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[schall]] is made when a [[schallquelle]] **vibrates** (moves quickly to and fro). When the [[schwingung]] stops, the sound stops too.</li><li>Faster vibration → **higher** tone. We only hear something from about 20 vibrations per second.</li><li>Stronger vibration → **louder** tone.</li><li>Sound needs a [[schallmedium]] (air, water, solids). In a [[vakuum]] there is no sound.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was haben alle Schallquellen gemeinsam?', zh: '所有声源的共同点是什么？', en: 'What do all sound sources have in common?' },
          options: [{ de: 'Sie schwingen.', zh: '它们都在振动。', en: 'They vibrate.' }, { de: 'Sie sind aus Metall.', zh: '它们都是金属做的。', en: 'They are made of metal.' }, { de: 'Sie brauchen Strom.', zh: '它们都需要电。', en: 'They need electricity.' }],
          answer: 0,
          explain: { de: 'Jede Schallquelle schwingt hin und her – Saite, Stimmgabel, Lautsprechermembran, Stimmbänder. Die Schwingung stößt die Luftteilchen an. Material und Strom spielen keine Rolle: Auch eine Holztrommel oder eine Stimme erzeugt Schall.', zh: '每个声源都在来回振动——琴弦、音叉、扬声器的膜片、声带都是这样。振动推动空气粒子。材料和电都不重要：木鼓和人声也能发出声音。', en: 'Every sound source vibrates back and forth – string, tuning fork, loudspeaker cone, vocal cords. The vibration pushes the air particles. Material and electricity do not matter: a wooden drum or a voice makes sound too.' }
        },
        {
          q: { de: 'Warum können sich Astronauten im Weltall nicht einfach zurufen?', zh: '为什么宇航员在太空中不能直接互相喊话？', en: 'Why can astronauts in space not simply shout to each other?' },
          options: [{ de: 'Dort gibt es keine Luft, die den Schall weiterträgt.', zh: '那里没有传播声音的空气。', en: 'There is no air there to carry the sound.' }, { de: 'Es ist dort zu kalt.', zh: '那里太冷了。', en: 'It is too cold there.' }, { de: 'Die Helme sind zu dick.', zh: '头盔太厚了。', en: 'The helmets are too thick.' }],
          answer: 0,
          explain: { de: 'Schall braucht einen Stoff, dessen Teilchen die Schwingung weitergeben – Luft, Wasser oder einen festen Körper. Im Weltall ist fast leerer Raum, da kommt kein Schall an. Astronauten sprechen deshalb über Funk.', zh: '声音需要一种物质，由它的粒子把振动传递下去——空气、水或固体。太空几乎是真空，声音传不过去。所以宇航员要用无线电通话。', en: 'Sound needs a material whose particles pass the vibration on – air, water or a solid. Space is almost empty, so no sound arrives. That is why astronauts talk by radio.' }
        },
        {
          q: { de: 'Ein Gitarrenspieler drückt eine Saite kürzer. Wie ändert sich der Ton?', zh: '吉他手把一根弦按短了。声音会怎样变化？', en: 'A guitarist presses a string to make it shorter. How does the tone change?' },
          options: [{ de: 'Er wird höher, weil die Saite schneller schwingt.', zh: '变高，因为弦振动得更快。', en: 'It gets higher because the string vibrates faster.' }, { de: 'Er wird tiefer.', zh: '变低。', en: 'It gets lower.' }, { de: 'Er wird nur lauter.', zh: '只是变响。', en: 'It only gets louder.' }],
          answer: 0,
          explain: { de: 'Ein kürzeres Stück Saite schwingt schneller hin und her. Mehr Schwingungen pro Sekunde bedeuten einen höheren Ton. Die Lautstärke hängt dagegen davon ab, wie weit die Saite ausschlägt.', zh: '弦变短后振动得更快。每秒振动次数越多，音调越高。响度则取决于弦振动的幅度有多大。', en: 'A shorter piece of string vibrates faster. More vibrations per second mean a higher note. The loudness, on the other hand, depends on how far the string swings.' }
        }
      ]
    }
  ]
});
