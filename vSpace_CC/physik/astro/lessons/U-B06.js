/* U-B06 · Schwerelos in der Raumstation: immer im Fall / 空间站里的失重：一直在下落 / Weightless in the space station: always falling */
Lab.lesson({
  id: 'U-B06',
  requires: [{ src: 'sims/iss3d.js', module: true }],
  sim: () => Sims.iss3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'turm', h: 0, reset: true, locked: ['h'] },
      text: {
        de: 'In der Raumstation ISS schweben Menschen, Stifte und Wassertropfen. Die Station fliegt in **400 km** Höhe.\n\nWir bauen in Gedanken einen Turm, der genau so hoch ist. Er steht am Nordpol. Oben stellt sich jemand auf eine Waage.',
        zh: '在国际空间站里，人、笔和水滴都会飘。空间站在 **400 km** 高处飞行。\n\n我们想象造一座同样高的塔，立在北极。塔顶有人站上体重秤。',
        en: 'In the space station ISS people, pens and drops of water float. The station flies at a height of **400 km**.\n\nIn our minds we build a tower that is exactly as high. It stands at the North Pole. At the top somebody steps on scales.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'turm', h: 400, hide: true, locked: ['h'] },
      text: {
        de: 'Am Boden zeigt die Waage 50 kg. Was zeigt sie oben auf dem 400 km hohen Turm?',
        zh: '在地面上秤显示 50 kg。在 400 km 高的塔顶显示多少？',
        en: 'On the ground the scales show 50 kg. What do they show at the top of the tower, 400 km high?'
      },
      options: [{ de: '0 kg', zh: '0 kg', en: '0 kg' }, { de: 'rund 5 kg', zh: '约 5 kg', en: 'about 5 kg' }, { de: 'rund 44 kg', zh: '约 44 kg', en: 'about 44 kg' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'turm', h: 0, reset: true },
      text: { de: 'Fahre den Turm bis auf **400 km** aus.', zh: '把塔升到 **400 km**。', en: 'Extend the tower up to **400 km**.' },
      goal: s => s.seen.includes('h:400'),
      done: {
        de: '44,3 kg! Die Schwerkraft ist dort oben noch fast 90 % so stark. Auf dem Turm würde niemand schweben. An der Höhe allein kann es also nicht liegen.',
        zh: '44.3 kg！那里的引力仍有地面的近 90 %。站在塔上谁也不会飘。所以原因不只是高度。',
        en: '44.3 kg! Up there gravity is still almost 90 % as strong. On the tower nobody would float. So height alone cannot be the reason.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schuss', v: 7.7, hide: true, locked: ['v'] },
      text: {
        de: 'Von der Turmspitze wird eine Kapsel zur Seite abgeschossen, ohne Luft. Was passiert, wenn man sie immer schneller abschießt?',
        zh: '从塔顶把一个舱水平射出，没有空气。射得越来越快，会怎样？',
        en: 'From the top of the tower a capsule is shot sideways, without air. What happens if it is shot faster and faster?'
      },
      options: [
        { de: 'Sie fällt immer an derselben Stelle herunter.', zh: '总是落在同一个地方。', en: 'It always falls down at the same place.' },
        { de: 'Sie fällt weiter weg und irgendwann um die Erde herum.', zh: '落得越来越远，最后绕着地球落。', en: 'It falls further away and in the end round the Earth.' },
        { de: 'Sie verliert ihr Gewicht und bleibt stehen.', zh: '失去重量，停在原处。', en: 'It loses its weight and stays where it is.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schuss', v: 5, reset: true },
      text: { de: 'Finde die Geschwindigkeit für eine **Kreisbahn**.', zh: '找出**圆轨道**所需的速度。', en: 'Find the speed for a **circular orbit**.' },
      goal: s => s.seen.includes('s:kreis'),
      done: {
        de: 'Rund 7,7 km pro Sekunde! Die Kapsel fällt ständig, aber die Erde krümmt sich unter ihr genauso schnell weg. Nach gut 90 Minuten ist eine Runde fertig.',
        zh: '大约每秒 7.7 km！舱一直在下落，但地面也同样快地向下弯。一圈只要 90 多分钟。',
        en: 'About 7.7 km per second! The capsule falls all the time, but the Earth curves away below it just as quickly. After a good 90 minutes one round is done.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schuss', v: 5, reset: true },
      text: {
        de: 'Probiere noch zwei Fälle: Sie **fällt auf die Erde**, und sie **kommt nie zurück**.',
        zh: '再试两种情况：**落到地球上**，以及**永不返回**。',
        en: 'Try two more cases: it **falls to the Earth**, and it **never comes back**.'
      },
      goal: s => s.seen.includes('s:faellt') && s.seen.includes('s:weg'),
      done: {
        de: 'Unter 7,6 km/s landet sie, ab 10,9 km/s ist sie für immer weg. Dazwischen bleibt sie oben. Einen Motor braucht sie dafür nicht.',
        zh: '低于 7.6 km/s 会落地，从 10.9 km/s 起永远离开。介于两者之间就留在天上，而且不需要发动机。',
        en: 'Below 7.6 km/s it lands, from 10.9 km/s on it is gone for ever. In between it stays up. It needs no engine for that.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'flug', z: 0, reset: true },
      text: {
        de: 'Auch ein Flugzeug kann fallen wie eine geworfene Kugel. Finde den Teil des Flugs, in dem alle **schweben**.',
        zh: '飞机也能像抛出的球一样下落。找出大家都**飘起来**的那一段。',
        en: 'A plane can also fall like a thrown ball. Find the part of the flight in which everybody **floats**.'
      },
      goal: s => s.seen.includes('z:1'),
      done: {
        de: '22 Sekunden lang fallen Flugzeug und Menschen gemeinsam. Der Boden drückt nicht mehr gegen die Füße. **Das** ist Schwerelosigkeit. Sie beginnt schon, während das Flugzeug noch steigt!',
        zh: '在 22 秒里飞机和人一起下落，地板不再顶着脚。**这**就是失重。飞机还在上升时它就开始了！',
        en: 'For 22 seconds plane and people fall together. The floor no longer presses against the feet. **That** is weightlessness. It begins while the plane is still climbing!'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schuss', v: 7.7 },
      text: {
        de: '**Zusammengefasst**\n\n• In 400 km Höhe ist die Schwerkraft noch fast 90 % so stark wie am Boden.\n• Die Raumstation fällt ständig um die Erde herum, weil sie schnell genug zur Seite fliegt.\n• Schwerelos fühlt man sich, wenn alles gemeinsam fällt und nichts von unten drückt.',
        zh: '**小结**\n\n• 400 km 高处的引力仍有地面的近 90 %。\n• 空间站横向飞得足够快，所以一直绕着地球下落。\n• 当一切一起下落、下面没有东西顶着时，人就感到失重。',
        en: '**Summary**\n\n• At a height of 400 km gravity is still almost 90 % as strong as on the ground.\n• The space station keeps falling round the Earth because it flies sideways fast enough.\n• You feel weightless when everything falls together and nothing presses from below.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum schweben Menschen in der Raumstation?', zh: '空间站里的人为什么会飘？', en: 'Why do people float in the space station?' },
          options: [
            { de: 'Weil es dort keine Schwerkraft gibt.', zh: '因为那里没有引力。', en: 'Because there is no gravity there.' },
            { de: 'Weil Station und Menschen gemeinsam um die Erde fallen.', zh: '因为空间站和人一起绕地球下落。', en: 'Because station and people fall round the Earth together.' },
            { de: 'Weil dort keine Luft ist.', zh: '因为那里没有空气。', en: 'Because there is no air there.' }
          ],
          answer: 1,
          explain: { de: 'Im Inneren ist Luft, und Schwerkraft gibt es auch.', zh: '舱内有空气，引力也还在。', en: 'There is air inside, and there is gravity too.' }
        },
        {
          q: { de: 'Die Station würde plötzlich stehen bleiben. Was geschähe?', zh: '如果空间站突然停住，会怎样？', en: 'Suppose the station suddenly stood still. What would happen?' },
          options: [
            { de: 'Sie würde senkrecht zur Erde fallen.', zh: '它会笔直落向地球。', en: 'It would fall straight down to the Earth.' },
            { de: 'Sie bliebe an ihrem Ort.', zh: '它会停在原处。', en: 'It would stay at its place.' },
            { de: 'Sie würde ins All davontreiben.', zh: '它会飘向太空。', en: 'It would drift away into space.' }
          ],
          answer: 0,
          explain: { de: 'Nur die Geschwindigkeit zur Seite hält sie oben.', zh: '只有横向速度让它留在天上。', en: 'Only the sideways speed keeps it up.' }
        },
        {
          q: {
            de: 'Du stehst in einem Aufzug auf einer Waage. Was zeigt sie im Gedankenversuch an, wenn der Aufzug frei fällt?',
            zh: '你站在电梯里的秤上。想象电梯自由下落，秤显示什么？',
            en: 'You stand on scales in a lift. What do they show in a thought experiment when the lift falls freely?'
          },
          options: [
            { de: 'das Doppelte', zh: '两倍', en: 'twice as much' },
            { de: 'dasselbe wie sonst', zh: '和平时一样', en: 'the same as usual' },
            { de: 'null', zh: '零', en: 'zero' }
          ],
          answer: 2,
          explain: {
            de: 'Waage und Mensch fallen gemeinsam. Nichts drückt aufeinander.',
            zh: '秤和人一起下落，互相不压。',
            en: 'Scales and person fall together. Nothing presses on anything.'
          }
        }
      ]
    }
  ]
});
