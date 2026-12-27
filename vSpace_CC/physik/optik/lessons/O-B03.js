/* O-B03 · Bilder am ebenen Spiegel / 平面镜成像 / Images in a plane mirror */
Lab.lesson({
  id: 'O-B03',
  requires: ['sims/mirror.js', { src: 'sims/mirror3d.js', module: true }],
  sim: () => Sims.mirror3d({ g: 20, b2: 32, z2: 6, ez: 14 }),
  steps: [
    {
      type: 'explain',
      sim: { g: 20, b2: 32, z2: 6, ez: 14, rays: false, hideImg: true, records: [], locked: ['g', 'b2', 'z2', 'ez', 'rays', 'record'] },
      text: {
        de: 'Wenn du in einen Spiegel schaust, scheint dein Spiegelbild **hinter** dem Spiegel zu stehen. Aber wo genau?\n\nHinter einen echten Spiegel kann man nicht greifen. Darum nehmen wir eine **Glasscheibe**: Sie spiegelt ein wenig – und man kann trotzdem hindurchsehen.\n\nVor der Scheibe brennt **Kerze 1**. Hinter der Scheibe steht eine gleich große, **nicht brennende Kerze 2**. In der Scheibe siehst du das Spiegelbild der brennenden Kerze.',
        zh: '照镜子时，镜子里的像好像站在镜子**后面**。可它到底在哪里呢？\n\n真正的镜子后面是摸不到的。所以我们用一块**玻璃板**：它能反射一点光，同时又能看穿它。\n\n玻璃板前面点着**蜡烛 1**，玻璃板后面放着一支一样大、**没点燃的蜡烛 2**。在玻璃板里，你能看到点燃的那支蜡烛的像。',
        en: 'When you look into a mirror, your mirror image seems to stand **behind** the mirror. But where exactly?\n\nYou cannot reach behind a real mirror. So we use a **glass plate**: it reflects a little – and you can still see through it.\n\n**Candle 1** burns in front of the plate. Behind the plate stands an equally large, **unlit candle 2**. In the plate you see the mirror image of the burning candle.'
      }
    },
    {
      type: 'predict',
      sim: { hideImg: true, locked: ['g', 'b2', 'z2', 'ez', 'rays', 'record'] },
      text: {
        de: 'Kerze 1 steht 20 cm vor der Scheibe. Wo erscheint ihr Spiegelbild?',
        zh: '蜡烛 1 在玻璃板前 20 cm。它的像出现在哪里？',
        en: 'Candle 1 is 20 cm in front of the plate. Where does its mirror image appear?'
      },
      options: [
        { de: '20 cm hinter der Scheibe', zh: '玻璃板后 20 cm', en: '20 cm behind the plate' },
        { de: 'Direkt auf der Scheibe', zh: '就在玻璃板上', en: 'Right on the plate' },
        { de: '40 cm hinter der Scheibe', zh: '玻璃板后 40 cm', en: '40 cm behind the plate' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { hideImg: true, locked: ['g', 'ez', 'rays', 'record'] },
      text: {
        de: 'Schiebe **Kerze 2** (im 3D-Bild ziehen oder Schieberegler) so lange, bis sie zu brennen **scheint** – bis also das Spiegelbild der Flamme genau auf ihrem Docht sitzt.',
        zh: '移动**蜡烛 2**（在 3D 画面里拖动或用滑块），直到它**看起来**被点燃了——也就是火焰的像正好落在它的烛芯上。',
        en: 'Move **candle 2** (drag it in the 3D view or use the sliders) until it **seems** to burn – until the mirror image of the flame sits exactly on its wick.'
      },
      goal: s => s.res.match,
      done: {
        de: 'Kerze 2 steht jetzt **20 cm** hinter der Scheibe – genau so weit wie Kerze 1 davor. Und sie steht **genau gegenüber**: Die Verbindungslinie der beiden Kerzen steht senkrecht auf der Scheibe.',
        zh: '蜡烛 2 现在在玻璃板后 **20 cm**——和蜡烛 1 在板前的距离一样远。而且两支蜡烛**正好相对**：它们的连线和玻璃板垂直。',
        en: 'Candle 2 is now **20 cm** behind the plate – exactly as far as candle 1 is in front. And it stands **directly opposite**: the line joining the two candles is perpendicular to the plate.'
      }
    },
    {
      type: 'task',
      sim: { hideImg: true, records: [], locked: ['ez', 'rays'] },
      text: {
        de: 'Prüfe das mit anderen Abständen: Stelle Kerze 1 auf **mindestens 3 verschiedene** Abstände, suche jeweils den Ort des Bildes mit Kerze 2 und trage das Ergebnis mit „Messwert eintragen“ ein.',
        zh: '换几个距离验证一下：把蜡烛 1 放在**至少 3 个不同的**距离上，每次都用蜡烛 2 找到像的位置，然后点“记录这组数据”。',
        en: 'Check this with other distances: put candle 1 at **at least 3 different** distances, find the position of the image with candle 2 each time and enter the result with "Record reading".'
      },
      goal: s => s.records.length >= 3,
      done: {
        de: 'Immer gilt: **Bildweite = Gegenstandsweite** (b = g). Das Spiegelbild ist so weit hinter dem Spiegel, wie der Gegenstand davor ist.',
        zh: '每次都一样：**像距 = 物距**（b = g）。像在镜子后面的距离，等于物体在镜子前面的距离。',
        en: 'Always: **image distance = object distance** (b = g). The mirror image is as far behind the mirror as the object is in front of it.'
      }
    },
    {
      type: 'explain',
      sim: { rays: true, locked: ['g', 'b2', 'z2', 'ez', 'record'] },
      text: {
        de: '**Wie entsteht das Bild?**\n\nLicht von der Flamme trifft auf die Scheibe und wird nach dem [[reflexionsgesetz]] zurückgeworfen – ins Auge (rote Linien).\n\nUnser Gehirn „weiß“ nichts von der Spiegelung. Es nimmt an, dass das Licht **geradlinig** kam, und verlängert die Strahlen nach hinten (gestrichelt). Dort, wo sich die Verlängerungen treffen, sehen wir die Flamme.\n\nIn Wirklichkeit kommt von dort aber **kein Licht**. So ein Bild heißt **virtuelles Bild** (Scheinbild). Man kann es nicht auf einem Schirm auffangen.',
        zh: '**像是怎样形成的？**\n\n火焰发出的光射到玻璃板上，按照[[reflexionsgesetz]]被反射回来，进入眼睛（红线）。\n\n大脑并不“知道”光被反射过。它以为光是**沿直线**射来的，于是把光线向后延长（虚线）。延长线相交的地方，就是我们看到火焰的地方。\n\n但实际上，并没有光从那里发出。这样的像叫做**虚像**，它不能用光屏接收。',
        en: '**How does the image form?**\n\nLight from the flame hits the plate and is reflected according to the [[reflexionsgesetz]] – into the eye (red lines).\n\nOur brain does not "know" about the reflection. It assumes the light came in a **straight line** and extends the rays backwards (dashed). Where the extensions meet, we see the flame.\n\nIn reality **no light** comes from there. Such an image is called a **virtual image**. It cannot be caught on a screen.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['g', 'b2', 'z2', 'record'] },
      text: {
        de: 'Bewege den **Beobachter** (das Auge) zur Seite. Wandert das Spiegelbild mit?',
        zh: '把**观察者**（眼睛）向旁边移动。像会跟着移动吗？',
        en: 'Move the **observer** (the eye) sideways. Does the mirror image move along?'
      },
      goal: s => Math.abs(s.ez - 14) >= 11,
      done: {
        de: 'Nein! Die Reflexionsstellen auf der Scheibe verschieben sich, aber alle gestrichelten Verlängerungen treffen sich **immer am selben Punkt**. Darum sehen alle Personen im Raum das Spiegelbild am gleichen Ort.',
        zh: '不会！玻璃板上的反射点移动了，但所有虚线延长线**始终相交于同一点**。所以房间里的每个人看到的像都在同一个位置。',
        en: 'No! The points of reflection on the plate move, but all the dashed extensions **always meet at the same point**. That is why everyone in the room sees the mirror image in the same place.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung: Bild am ebenen Spiegel**\n\n<ul><li>Das Bild liegt **genauso weit hinter** dem Spiegel wie der Gegenstand davor (b = g).</li><li>Gegenstand und Bild liegen auf einer Linie, die **senkrecht** zum Spiegel steht.</li><li>Das Bild ist **gleich groß** und **aufrecht**.</li><li>Es ist ein **virtuelles Bild**: Man kann es nicht auf einem Schirm auffangen.</li><li>Vorne und hinten sind vertauscht: Hebst du die rechte Hand, hebt dein Spiegelbild scheinbar die linke.</li></ul>\n\nDarum steht vorne auf Rettungswagen die Aufschrift (z. B. „RETTUNGSDIENST“) oft in Spiegelschrift: Im Rückspiegel des Autos davor ist sie richtig herum zu lesen.',
        zh: '**小结：平面镜成像**\n\n<ul><li>像在镜子后面的距离，**等于**物体在镜子前面的距离（b = g）。</li><li>物体和像的连线与镜面**垂直**。</li><li>像和物体**大小相等**，而且是**正立**的。</li><li>它是**虚像**：不能用光屏接收。</li><li>前后颠倒了：你举起右手，镜子里的你好像举起了左手。</li></ul>\n\n所以救护车车头上的字（德国常见的是“RETTUNGSDIENST”）往往是反着写的：前面车辆的司机从后视镜里看，就是正的。',
        en: '**Summary: image in a plane mirror**\n\n<ul><li>The image is **as far behind** the mirror as the object is in front (b = g).</li><li>Object and image lie on a line **perpendicular** to the mirror.</li><li>The image is the **same size** and **upright**.</li><li>It is a **virtual image**: it cannot be caught on a screen.</li><li>Front and back are swapped: if you raise your right hand, your mirror image seems to raise its left.</li></ul>\n\nThat is why the lettering on the front of ambulances (e.g. "AMBULANCE") is often in mirror writing: in the rear-view mirror of the car ahead it reads the right way round.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Du stehst 1,5 m vor einem Spiegel. Wie weit ist dein Spiegelbild von dir entfernt?', zh: '你站在镜子前 1.5 m。你和镜子里的像相距多远？', en: 'You stand 1.5 m in front of a mirror. How far away from you is your mirror image?' },
          options: [{ de: '3 m', zh: '3 m', en: '3 m' }, { de: '1,5 m', zh: '1.5 m', en: '1.5 m' }, { de: '0,75 m', zh: '0.75 m', en: '0.75 m' }],
          answer: 0,
          explain: { de: '1,5 m bis zum Spiegel und noch einmal 1,5 m dahinter.', zh: '到镜子 1.5 m，镜子后面再 1.5 m。', en: '1.5 m to the mirror and another 1.5 m behind it.' }
        },
        {
          q: { de: 'Warum kann man das Bild in einem ebenen Spiegel nicht auf einem Schirm auffangen?', zh: '为什么平面镜成的像不能用光屏接收？', en: 'Why can the image in a plane mirror not be caught on a screen?' },
          options: [{ de: 'Hinter dem Spiegel kommt gar kein Licht an – das Bild ist virtuell.', zh: '镜子后面根本没有光——这是虚像。', en: 'No light at all arrives behind the mirror – the image is virtual.' }, { de: 'Weil das Bild zu klein ist', zh: '因为像太小了', en: 'Because the image is too small' }, { de: 'Weil das Bild zu schwach leuchtet', zh: '因为像太暗了', en: 'Because the image is too faint' }],
          answer: 0,
          explain: { de: 'Die Lichtstrahlen werden am Spiegel zurückgeworfen; hinter dem Spiegel kommt kein Licht an. Sie scheinen nur von einem Punkt hinter dem Spiegel zu kommen. So ein Bild heißt virtuell, und ein Schirm dort bliebe dunkel.', zh: '光线在镜面上被反射回来，镜子后面根本没有光到达。光线只是看起来像从镜子后面的某一点发出的。这样的像叫虚像，在那里放一块屏，屏上是暗的。', en: 'The light rays are reflected at the mirror; no light arrives behind it. They only seem to come from a point behind the mirror. Such an image is called virtual, and a screen there would stay dark.' }
        },
        {
          q: { de: 'Du gehst 1 m auf den Spiegel zu. Was macht dein Spiegelbild?', zh: '你朝镜子走近 1 m。镜子里的像会怎样？', en: 'You walk 1 m towards the mirror. What does your mirror image do?' },
          options: [{ de: 'Es kommt auch 1 m näher an den Spiegel.', zh: '它也向镜子靠近 1 m。', en: 'It also comes 1 m closer to the mirror.' }, { de: 'Es bleibt stehen.', zh: '它不动。', en: 'It stays where it is.' }, { de: 'Es entfernt sich 1 m.', zh: '它后退 1 m。', en: 'It moves 1 m away.' }],
          answer: 0,
          explain: { de: 'Das Spiegelbild ist immer genauso weit hinter dem Spiegel wie du davor. Gehst du 1 m näher heran, ist auch dein Bild 1 m näher am Spiegel – der Abstand zwischen dir und dem Bild schrumpft um 2 m.', zh: '镜中的像总是和你在镜前一样，离镜子同样远。你向前走 1 m，像也离镜子近 1 m——你和像之间的距离缩短 2 m。', en: 'The mirror image is always as far behind the mirror as you are in front of it. If you move 1 m closer, your image is also 1 m closer to the mirror – the distance between you and the image shrinks by 2 m.' }
        }
      ]
    }
  ]
});
