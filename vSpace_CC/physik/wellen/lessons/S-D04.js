/* S-D04 · Der Dopplereffekt / 多普勒效应 / The Doppler effect */
Lab.lesson({
  id: 'S-D04',
  requires: ['sims/ripple.js', { src: 'sims/ripple3d.js', module: true }],
  sim: () => Sims.ripple3d({ mode: 'doppler', modes: ['doppler'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'doppler', modes: ['doppler'], v: 0, reset: true, records: [], locked: ['mode', 'v', 'run', 'record'] },
      text: {
        de: 'Ein Krankenwagen mit Martinshorn fährt an dir vorbei: Solange er auf dich zukommt, klingt der Ton höher, danach plötzlich tiefer – obwohl das Horn immer gleich tönt. Das ist der [[dopplereffekt]] (Christian Doppler, 1842).\n\nIn einer Wellenwanne sieht man, wie er entsteht. Ein Tauchkörper erzeugt Wellen mit f = 2 Hz; sie laufen mit c = 10 cm/s, die Wellenlänge ist λ = c / f = 5 cm. Rechts und links stehen zwei Beobachter, die die ankommenden Wellenberge zählen.',
        zh: '一辆鸣着警笛的救护车从你身边开过：它朝你开来时，声音听起来较高，开过去以后突然变低——尽管警笛发出的声音一直没变。这就是[[dopplereffekt]]（克里斯蒂安·多普勒，1842 年）。\n\n在水波槽里可以看到它是怎样产生的。一个振子产生 f = 2 Hz 的水波，波速 c = 10 cm/s，波长 λ = c / f = 5 cm。左右两边各有一个观察者，数到达的波峰。',
        en: 'An ambulance with its siren on drives past you: while it comes towards you the tone sounds higher, afterwards suddenly lower – although the siren always sounds the same. This is the [[dopplereffekt]] (Christian Doppler, 1842).\n\nA ripple tank shows how it arises. A dipper makes waves with f = 2 Hz; they travel at c = 10 cm/s, so the wavelength is λ = c / f = 5 cm. Two observers stand on the right and left and count the arriving crests.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'v', 'record'] },
      text: {
        de: 'Die Quelle steht still (v = 0). Starte sie und beobachte mindestens 4 Sekunden lang die Wellen und die beiden Beobachter.',
        zh: '波源静止不动（v = 0）。让它开始振动，至少观察 4 秒钟水波和两个观察者。',
        en: 'The source stands still (v = 0). Start it and watch the waves and both observers for at least 4 seconds.'
      },
      goal: s => s.seen.includes('dop|0'),
      done: {
        de: 'Die Wellenberge sind konzentrische Kreise mit gleichem Abstand λ = 5 cm. Beide Beobachter zählen 2 Wellenberge pro Sekunde, also f = 2 Hz – genau die Frequenz der Quelle.',
        zh: '波峰是间距相等（λ = 5 cm）的同心圆。两个观察者每秒都数到 2 个波峰，即 f = 2 Hz——正好等于波源的频率。',
        en: 'The crests are concentric circles the same distance λ = 5 cm apart. Both observers count 2 crests per second, so f = 2 Hz – exactly the frequency of the source.'
      }
    },
    {
      type: 'predict',
      sim: { v: 6, locked: ['mode', 'v', 'run', 'record'] },
      text: {
        de: 'Jetzt fährt die Quelle mit v = 6 cm/s nach rechts. Welcher Beobachter zählt mehr Wellenberge pro Sekunde?',
        zh: '现在波源以 v = 6 cm/s 向右运动。哪个观察者每秒数到的波峰更多？',
        en: 'Now the source moves to the right at v = 6 cm/s. Which observer counts more crests per second?'
      },
      options: [
        { de: 'Der vordere (rechts), auf den die Quelle zufährt', zh: '前方（右边）的观察者，波源朝他运动', en: 'The one in front (right), whom the source is approaching' },
        { de: 'Der hintere (links)', zh: '后方（左边）的观察者', en: 'The one behind (left)' },
        { de: 'Beide gleich viele', zh: '两人数到的一样多', en: 'Both the same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { v: 6, records: [], cols: ['v', 'lf', 'ff', 'lb', 'fb'], locked: ['mode', 'v'] },
      text: {
        de: 'Starte die Quelle (v = 6 cm/s), lass sie durch die Wanne fahren und trage dann die Werte ein.',
        zh: '让波源开始运动（v = 6 cm/s），等它穿过水槽后记录数据。',
        en: 'Start the source (v = 6 cm/s), let it cross the tank and then record the values.'
      },
      goal: s => s.records.some(r => r.v === 6),
      done: {
        de: 'Vorn drängen sich die Wellenberge zusammen: λ′ = 2 cm, der Beobachter zählt f′ = 5 Hz. Hinten liegen sie weit auseinander: λ′ = 8 cm, f′ = 1,25 Hz. Die Quelle „läuft ihren eigenen Wellen hinterher“: Zwischen zwei Wellenbergen (T = 0,5 s) kommt sie 3 cm voran, deshalb ist λ′ vorn um 3 cm kürzer, hinten um 3 cm länger.',
        zh: '前方的波峰挤在一起：λ′ = 2 cm，观察者数到 f′ = 5 Hz。后方的波峰相距很远：λ′ = 8 cm，f′ = 1.25 Hz。波源“追赶”着自己发出的波：在相邻两个波峰之间的时间（T = 0.5 s）里，它前进了 3 cm，所以前方的 λ′ 短了 3 cm，后方的长了 3 cm。',
        en: 'In front the crests crowd together: λ′ = 2 cm, the observer counts f′ = 5 Hz. Behind they are far apart: λ′ = 8 cm, f′ = 1.25 Hz. The source “chases its own waves”: between two crests (T = 0.5 s) it moves on 3 cm, so λ′ is 3 cm shorter in front and 3 cm longer behind.'
      }
    },
    {
      type: 'task',
      sim: { v: 3, cols: ['v', 'lf', 'ff', 'lb', 'fb'], locked: ['mode', 'v'] },
      text: {
        de: 'Wiederhole die Messung mit v = 3 cm/s.',
        zh: '用 v = 3 cm/s 重复测量。',
        en: 'Repeat the measurement with v = 3 cm/s.'
      },
      goal: s => s.records.some(r => r.v === 3),
      done: {
        de: 'Vorn: λ′ = 3,5 cm, f′ = 2,86 Hz; hinten: λ′ = 6,5 cm, f′ = 1,54 Hz. Allgemein gilt für eine **bewegte Quelle** und einen **ruhenden Beobachter**:\n\n<span class="formula">f′ = f · c / (c − v)  (Quelle kommt näher)     f′ = f · c / (c + v)  (Quelle entfernt sich)</span>\n\nProbe für v = 3 cm/s: 2 Hz · 10 / 7 = 2,86 Hz und 2 Hz · 10 / 13 = 1,54 Hz. ✓',
        zh: '前方：λ′ = 3.5 cm，f′ = 2.86 Hz；后方：λ′ = 6.5 cm，f′ = 1.54 Hz。对于**运动的波源**和**静止的观察者**，一般有：\n\n<span class="formula">f′ = f · c / (c − v)（波源靠近）     f′ = f · c / (c + v)（波源远离）</span>\n\n用 v = 3 cm/s 验算：2 Hz × 10 / 7 = 2.86 Hz，2 Hz × 10 / 13 = 1.54 Hz。✓',
        en: 'In front: λ′ = 3.5 cm, f′ = 2.86 Hz; behind: λ′ = 6.5 cm, f′ = 1.54 Hz. In general, for a **moving source** and an **observer at rest**:\n\n<span class="formula">f′ = f · c / (c − v)  (source approaching)     f′ = f · c / (c + v)  (source receding)</span>\n\nCheck for v = 3 cm/s: 2 Hz × 10 / 7 = 2.86 Hz and 2 Hz × 10 / 13 = 1.54 Hz. ✓'
      }
    },
    {
      type: 'task',
      sim: { v: 10, locked: ['mode', 'record'] },
      text: {
        de: 'Was passiert, wenn die Quelle so schnell ist wie die Wellen (v = 10 cm/s) oder schneller (v = 13 cm/s)? Lass sie mit 13 cm/s einmal ganz durch die Wanne fahren.',
        zh: '如果波源和水波一样快（v = 10 cm/s）或者更快（v = 13 cm/s），会发生什么？让波源以 13 cm/s 完整地穿过水槽一次。',
        en: 'What happens if the source is as fast as the waves (v = 10 cm/s) or faster (v = 13 cm/s)? Let it cross the whole tank once at 13 cm/s.'
      },
      goal: s => s.seen.includes('dop|13'),
      done: {
        de: 'Bei v = c drängen sich alle Wellenberge vor der Quelle zu einer einzigen Front zusammen: Beim vorderen Beobachter kommen sie alle gleichzeitig an. Bei v > c bleiben die Wellen hinter der Quelle zurück und bilden einen [[machkegel]] mit sin α = c / v (hier α = 50°). Bei Schall ist das der Überschallknall: Er ist nicht nur in dem Moment zu hören, in dem ein Flugzeug „die Schallmauer durchbricht“, sondern überall dort, wo der Kegel eines überschallschnellen Flugzeugs vorbeistreicht.',
        zh: 'v = c 时，所有波峰都在波源前方挤成一个波面：它们同时到达前方的观察者。v > c 时，水波落在波源后面，形成[[machkegel]]，sin α = c / v（这里 α = 50°）。对于声音来说，这就是音爆：它并不只在飞机“突破音障”的那一刻才听得到，而是超音速飞机的马赫锥扫过哪里，哪里就能听到。',
        en: 'At v = c all crests in front of the source crowd into a single front: they all reach the observer in front at the same time. At v > c the waves fall behind the source and form a [[machkegel]] with sin α = c / v (here α = 50°). For sound this is the sonic boom: it is heard not only at the moment a plane “breaks the sound barrier” but wherever the cone of a supersonic plane sweeps past.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Der Dopplereffekt im Alltag**\n\n<ul><li>Martinshorn mit 700 Hz, Krankenwagen mit 25 m/s (90 km/h), Schall c = 343 m/s: auf dich zu 700 Hz · 343 / 318 ≈ 755 Hz, danach 700 Hz · 343 / 368 ≈ 652 Hz.</li><li>Bewegt sich der **Beobachter** statt der Quelle, gilt eine etwas andere Formel: f′ = f · (c ± v) / c. Für kleine Geschwindigkeiten ergeben beide fast dasselbe.</li><li>Medizin: Bei der Doppler-Sonografie zeigt die Frequenzverschiebung von Ultraschall, wie schnell das Blut fließt.</li><li>Auch Licht zeigt einen Dopplereffekt: Das Licht von Galaxien, die sich von uns entfernen, ist zu größeren Wellenlängen verschoben („Rotverschiebung“). Radarfallen nutzen ihn mit Radiowellen.</li></ul>',
        zh: '**生活中的多普勒效应**\n\n<ul><li>警笛 700 Hz，救护车速度 25 m/s（90 km/h），声速 c = 343 m/s：朝你开来时 700 Hz × 343 / 318 ≈ 755 Hz，开过去后 700 Hz × 343 / 368 ≈ 652 Hz。</li><li>如果运动的是**观察者**而不是波源，公式稍有不同：f′ = f · (c ± v) / c。速度较小时，两个公式的结果几乎相同。</li><li>医学：多普勒超声检查利用超声波的频率变化测量血流速度。</li><li>光也有多普勒效应：远离我们的星系发出的光向长波方向偏移（“红移”）。测速雷达利用的是无线电波的多普勒效应。</li></ul>',
        en: '**The Doppler effect in everyday life**\n\n<ul><li>Siren at 700 Hz, ambulance at 25 m/s (90 km/h), sound c = 343 m/s: towards you 700 Hz × 343 / 318 ≈ 755 Hz, afterwards 700 Hz × 343 / 368 ≈ 652 Hz.</li><li>If the **observer** moves instead of the source, a slightly different formula holds: f′ = f · (c ± v) / c. For small speeds both give almost the same.</li><li>Medicine: in Doppler ultrasound the frequency shift shows how fast the blood is flowing.</li><li>Light shows a Doppler effect too: light from galaxies moving away from us is shifted to longer wavelengths (“redshift”). Speed cameras use it with radio waves (radar).</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[dopplereffekt]]: Bewegen sich Quelle und Beobachter aufeinander zu, ist die wahrgenommene Frequenz höher; entfernen sie sich, ist sie tiefer.</li><li>Bewegte Quelle, ruhender Beobachter: f′ = f · c / (c ∓ v); vor der Quelle ist λ′ kürzer, hinter ihr länger.</li><li>Ist die Quelle schneller als die Wellen, entsteht ein [[machkegel]] mit sin α = c / v (Überschallknall).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[dopplereffekt]]：波源和观察者相互靠近时，接收到的频率变高；相互远离时变低。</li><li>波源运动、观察者静止：f′ = f · c / (c ∓ v)；波源前方的 λ′ 变短，后方变长。</li><li>波源比波快时，形成[[machkegel]]，sin α = c / v（音爆）。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[dopplereffekt]]: when source and observer approach each other, the frequency received is higher; when they move apart, it is lower.</li><li>Moving source, observer at rest: f′ = f · c / (c ∓ v); in front of the source λ′ is shorter, behind it longer.</li><li>If the source is faster than the waves, a [[machkegel]] forms with sin α = c / v (sonic boom).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Zug pfeift mit 500 Hz und fährt mit 34,3 m/s auf dich zu. Du stehst still, es ist windstill (c = 343 m/s). Welche Frequenz hörst du?', zh: '一列火车鸣笛，频率 500 Hz，以 34.3 m/s 的速度朝你驶来。你站着不动，没有风（c = 343 m/s）。你听到的频率是多少？', en: 'A train whistles at 500 Hz and approaches you at 34.3 m/s. You stand still, and there is no wind (c = 343 m/s). Which frequency do you hear?' },
          options: [{ de: 'etwa 556 Hz', zh: '约 556 Hz', en: 'about 556 Hz' }, { de: 'etwa 455 Hz', zh: '约 455 Hz', en: 'about 455 Hz' }, { de: '500 Hz', zh: '500 Hz', en: '500 Hz' }],
          answer: 0,
          explain: { de: 'f′ = 500 Hz · 343 / (343 − 34,3) = 500 Hz / 0,9 ≈ 556 Hz.', zh: 'f′ = 500 Hz × 343 / (343 − 34.3) = 500 Hz / 0.9 ≈ 556 Hz。', en: 'f′ = 500 Hz × 343 / (343 − 34.3) = 500 Hz / 0.9 ≈ 556 Hz.' }
        },
        {
          q: { de: 'Du stehst am Straßenrand. Ein Auto mit gleichmäßig tönender Hupe fährt an dir vorbei. Wie ändert sich der Ton, den du hörst?', zh: '你站在路边。一辆汽车按着喇叭从你身边驶过，喇叭发出的声音始终不变。你听到的声音怎样变化？', en: 'You stand at the roadside. A car with its horn sounding steadily drives past you. How does the tone you hear change?' },
          options: [{ de: 'Erst höher als die Hupe, nach dem Vorbeifahren tiefer', zh: '先比喇叭的音调高，驶过后变低', en: 'First higher than the horn, lower after it has passed' }, { de: 'Erst tiefer, danach höher', zh: '先低，后高', en: 'First lower, then higher' }, { de: 'Er bleibt gleich, nur die Lautstärke ändert sich.', zh: '音调不变，只有响度变化', en: 'It stays the same; only the loudness changes.' }],
          answer: 0,
          explain: { de: 'Solange das Auto auf dich zufährt, werden die Wellen vor ihm zusammengeschoben: kürzere Wellenlänge, höherer Ton. Nach dem Vorbeifahren werden sie auseinandergezogen: tieferer Ton. Das ist der Doppler-Effekt, wie beim Martinshorn.', zh: '汽车朝你驶来时，前方的声波被压缩：波长变短，音调变高。驶过之后，声波被拉长：音调变低。这就是多普勒效应，和救护车的警笛一样。', en: 'While the car comes towards you, the waves in front of it are squeezed together: shorter wavelength, higher note. After it has passed they are stretched out: lower note. That is the Doppler effect, as with a siren.' }
        },
        {
          q: { de: 'Wann hört man den Überschallknall eines Flugzeugs, das mit doppelter Schallgeschwindigkeit fliegt?', zh: '一架以两倍声速飞行的飞机，什么时候能听到它的音爆？', en: 'When do you hear the sonic boom of a plane flying at twice the speed of sound?' },
          options: [{ de: 'Wenn sein Machkegel an einem vorbeistreicht', zh: '当它的马赫锥扫过你所在的地方时', en: 'When its Mach cone sweeps past you' }, { de: 'Nur in dem Moment, in dem es die Schallmauer durchbricht', zh: '只在它突破音障的那一刻', en: 'Only at the moment it breaks the sound barrier' }, { de: 'Gar nicht, weil der Schall es nie erreicht', zh: '根本听不到，因为声音永远追不上它', en: 'Never, because the sound never catches up with it' }],
          answer: 0,
          explain: { de: 'Bei Überschall bleiben die Schallwellen hinter dem Flugzeug zurück und bilden einen Machkegel, den das Flugzeug ständig hinter sich herzieht. Den Knall hört man, wenn der Kegel an einem vorbeistreicht – nicht nur in dem Moment, in dem die Schallgeschwindigkeit überschritten wird.', zh: '超音速飞行时，声波落在飞机后面，形成一个马赫锥，飞机一直拖着它前进。当马赫锥扫过你时，你就会听到音爆——并不只是在飞机突破声速的那一刻。', en: 'At supersonic speed the sound waves fall behind the plane and form a Mach cone, which the plane drags along behind it all the time. You hear the bang when the cone sweeps past you – not only at the moment the speed of sound is exceeded.' }
        }
      ]
    }
  ]
});
