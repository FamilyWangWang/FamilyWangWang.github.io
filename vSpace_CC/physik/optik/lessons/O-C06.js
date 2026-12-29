/* O-C06 · Drei Wege zur Brennweite / 测焦距的三种方法 / Three ways to find a focal length */
Lab.lesson({
  id: 'O-C06',
  requires: [{ src: 'sims/brennweite3d.js', module: true }],
  sim: () => Sims.brennweite3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fern', b: 20, reset: true, locked: ['g', 'b', 'e', 'x'] },
      text: {
        de: 'Auf dieser Sammellinse steht nichts drauf. Du sollst ihre **Brennweite** f herausfinden.\n\nWas du weißt: Paralleles Licht wird im Abstand f hinter der Linse in einem Punkt gesammelt, dem Brennpunkt. Und das Licht von etwas sehr Fernem kommt fast parallel an.',
        zh: '这块凸透镜上什么都没写。你要测出它的**焦距** f。\n\n你已经知道：平行光经过透镜后，会在距离 f 处会聚成一点，也就是焦点。而来自很远处的光，几乎是平行的。',
        en: 'Nothing is written on this converging lens. You are to find its **focal length** f.\n\nWhat you know: parallel light is collected at one point at the distance f behind the lens, the focus. And light from something very far away arrives almost parallel.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fern', b: 20, reset: true, locked: ['g', 'e', 'x'] },
      text: {
        de: '**Weg 1:** Richte die Linse auf ein fernes Haus. Verschiebe den Schirm, bis das Bild **scharf** ist.',
        zh: '**方法一：** 把透镜对准远处的房子。移动屏，直到像**清晰**。',
        en: '**Way 1:** point the lens at a distant house. Move the screen until the image is **sharp**.'
      },
      goal: s => s.teil === 'fern' && s.b === 10,
      done: {
        de: 'Bei 10 cm ist das Bild scharf. Also ist **f = 10 cm**. Dieser Weg ist schnell, aber grob: Man sieht nicht genau, wann ein so kleines Bild am schärfsten ist.',
        zh: '10 cm 处像清晰，所以 **f = 10 cm**。这个方法快，但比较粗略：这么小的像，很难看准什么时候最清晰。',
        en: 'At 10 cm the image is sharp. So **f = 10 cm**. This way is quick but rough: with such a small image it is hard to see when it is sharpest.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bank', g: 30, b: 25, reset: true, locked: ['g', 'e', 'x'] },
      text: {
        de: '**Weg 2:** Nimm eine Lampe in **g = 30 cm** Abstand. Suche das scharfe Bild und lies b ab.',
        zh: '**方法二：** 把灯放在 **g = 30 cm** 处。找到清晰的像，读出 b。',
        en: '**Way 2:** take a lamp at a distance of **g = 30 cm**. Find the sharp image and read off b.'
      },
      goal: s => s.seen.includes('bank:30'),
      done: {
        de: 'b = 15 cm. Die Linsengleichung 1 : f = 1 : g + 1 : b liefert 1 : 30 + 1 : 15 = 3 : 30 = 1 : 10. Wieder **f = 10 cm**!',
        zh: 'b = 15 cm。由透镜公式 1/f = 1/g + 1/b 得 1/30 + 1/15 = 3/30 = 1/10。又是 **f = 10 cm**！',
        en: 'b = 15 cm. The lens equation 1 : f = 1 : g + 1 : b gives 1 : 30 + 1 : 15 = 3 : 30 = 1 : 10. Again **f = 10 cm**!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bank', g: 30, b: 15, hide: true, reset: true, locked: ['g', 'b', 'e', 'x'] },
      text: {
        de: 'Mit g = 30 cm und b = 15 cm war das Bild scharf. Nun rückt die Lampe auf **g = 15 cm** heran. Wo entsteht das scharfe Bild?',
        zh: 'g = 30 cm、b = 15 cm 时像是清晰的。现在把灯移近到 **g = 15 cm**。清晰的像在哪里？',
        en: 'With g = 30 cm and b = 15 cm the image was sharp. Now the lamp moves up to **g = 15 cm**. Where does the sharp image form?'
      },
      options: [
        { de: 'bei b = 7,5 cm', zh: '在 b = 7.5 cm 处', en: 'at b = 7.5 cm' },
        { de: 'bei b = 15 cm', zh: '在 b = 15 cm 处', en: 'at b = 15 cm' },
        { de: 'bei b = 30 cm', zh: '在 b = 30 cm 处', en: 'at b = 30 cm' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bank', g: 15, b: 15, reset: true, locked: ['e', 'x'] },
      text: {
        de: 'Prüfe es bei **g = 15 cm**. Suche dann die Stelle, an der das Bild **genauso groß** ist wie die Lampe und g = b ist.',
        zh: '在 **g = 15 cm** 处检验一下。然后找到像和灯**一样大**、并且 g = b 的位置。',
        en: 'Test it at **g = 15 cm**. Then find the place where the image is **just as large** as the lamp and g = b.'
      },
      goal: s => s.seen.includes('bank:15') && s.seen.includes('bank:20'),
      done: {
        de: 'Bei g = 15 cm steht das Bild in 30 cm Abstand. Lichtwege sind umkehrbar, deshalb darf man g und b vertauschen. Gleich groß wird es bei g = b = 20 cm. Das ist immer die **doppelte Brennweite**.',
        zh: 'g = 15 cm 时，像在 30 cm 处。光路是可逆的，所以 g 和 b 可以互换。g = b = 20 cm 时像一样大，这总是**两倍焦距**。',
        en: 'At g = 15 cm the image is 30 cm away. Light paths are reversible, so g and b may be swapped. It becomes equally large at g = b = 20 cm. That is always **twice the focal length**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fest', e: 45, x: 22, reset: true, locked: ['g', 'b', 'e', 'x'] },
      text: {
        de: '**Weg 3** ist der genaueste. Lampe und Schirm bleiben fest stehen, hier **e = 45 cm** auseinander. Nur die Linse wandert.\n\nDer Vorteil: Bei einer dicken Linse weiß niemand genau, von wo aus man g und b messen soll. Hier misst man nur, **wie weit man die Linse verschiebt**.',
        zh: '**方法三**最精确。灯和屏固定不动，这里相距 **e = 45 cm**，只移动透镜。\n\n好处是：对厚透镜来说，g 和 b 该从哪里量起，谁也说不准。而这里只需要量**透镜移动了多远**。',
        en: '**Way 3** is the most exact. Lamp and screen stay fixed, here **e = 45 cm** apart. Only the lens moves.\n\nThe advantage: with a thick lens nobody knows exactly from where to measure g and b. Here one only measures **how far the lens is moved**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fest', e: 45, x: 22, reset: true, locked: ['g', 'b', 'e'] },
      text: {
        de: 'Finde **beide** Stellungen der Linse, bei denen das Bild scharf ist.',
        zh: '找出使像清晰的**两个**透镜位置。',
        en: 'Find **both** positions of the lens in which the image is sharp.'
      },
      goal: s => s.seen.includes('fest:45:15') && s.seen.includes('fest:45:30'),
      done: {
        de: 'Bei 15 cm ist das Bild groß, bei 30 cm klein. Dazwischen liegen d = 15 cm. Mit f = (e² − d²) : (4 · e) folgt (2025 − 225) : 180 = **10 cm**.',
        zh: '15 cm 处像大，30 cm 处像小，相距 d = 15 cm。由 f = (e² − d²) ÷ (4e) 得 (2025 − 225) ÷ 180 = **10 cm**。',
        en: 'At 15 cm the image is large, at 30 cm small. In between are d = 15 cm. With f = (e² − d²) : (4 · e) this gives (2025 − 225) : 180 = **10 cm**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fest', e: 45, x: 15, reset: true, locked: ['g', 'b'] },
      text: {
        de: 'Schiebe Lampe und Schirm näher zusammen. Die beiden Stellungen rücken aufeinander zu. Finde den Abstand e, bei dem nur noch **eine einzige** Stellung ein scharfes Bild gibt.',
        zh: '把灯和屏移近，两个清晰的位置也会互相靠近。找出只剩**一个**清晰位置时的距离 e。',
        en: 'Move lamp and screen closer together. The two positions approach each other. Find the distance e at which only **one single** position gives a sharp image.'
      },
      goal: s => s.seen.includes('fest:40:20'),
      done: {
        de: 'Bei e = 40 cm, also **4 · f**, steht die Linse genau in der Mitte. Sind Lampe und Schirm noch näher beieinander, gibt es gar kein scharfes Bild mehr.',
        zh: 'e = 40 cm，也就是 **4f** 时，透镜正好在正中间。灯和屏再靠近，就完全没有清晰的像了。',
        en: 'At e = 40 cm, that is **4 · f**, the lens stands exactly in the middle. If lamp and screen are even closer together, there is no sharp image at all.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Linse bildet ein fernes Fenster 8 cm hinter sich scharf ab. Wie groß ist f ungefähr?',
            zh: '一块透镜把远处的窗户清晰地成像在身后 8 cm 处。f 大约是多少？',
            en: 'A lens forms a sharp image of a distant window 8 cm behind itself. How large is f, roughly?'
          },
          options: [{ de: '4 cm', zh: '4 cm', en: '4 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }, { de: '16 cm', zh: '16 cm', en: '16 cm' }],
          answer: 1,
          explain: { de: 'Fernes Licht ist fast parallel und trifft sich im Brennpunkt.', zh: '远处来的光几乎平行，会聚在焦点。', en: 'Distant light is almost parallel and meets at the focus.' }
        },
        {
          q: {
            de: 'Bei g = b = 24 cm ist das Bild scharf. Wie groß ist die Brennweite?',
            zh: 'g = b = 24 cm 时像清晰。焦距是多少？',
            en: 'At g = b = 24 cm the image is sharp. How large is the focal length?'
          },
          options: [{ de: '12 cm', zh: '12 cm', en: '12 cm' }, { de: '24 cm', zh: '24 cm', en: '24 cm' }, { de: '48 cm', zh: '48 cm', en: '48 cm' }],
          answer: 0,
          explain: { de: 'g = b bedeutet doppelte Brennweite: 24 : 2 = 12', zh: 'g = b 表示两倍焦距：24 ÷ 2 = 12', en: 'g = b means twice the focal length: 24 : 2 = 12' }
        },
        {
          q: {
            de: 'Die Linse steht zwischen Lampe und Schirm. Der Abstand der beiden ist kleiner als 4 · f. Was siehst du beim Verschieben der Linse?',
            zh: '透镜在灯和屏之间，两者相距小于 4f。移动透镜时会看到什么？',
            en: 'The lens stands between lamp and screen. The distance between the two is less than 4 · f. What do you see when you move the lens?'
          },
          options: [
            { de: 'zwei scharfe Bilder', zh: '两个清晰的像', en: 'two sharp images' },
            { de: 'genau ein scharfes Bild', zh: '正好一个清晰的像', en: 'exactly one sharp image' },
            { de: 'kein scharfes Bild', zh: '没有清晰的像', en: 'no sharp image' }
          ],
          answer: 2,
          explain: { de: 'Unter 4 · f passt kein Paar g und b hinein.', zh: '小于 4f 时，没有合适的 g 和 b。', en: 'Below 4 · f no pair g and b fits in.' }
        }
      ]
    }
  ]
});
