/* M-D13 · Dynamischer Auftrieb am Tragflügel / 机翼的升力 / Lift on a wing */
Lab.lesson({
  id: 'M-D13',
  requires: [{ src: 'sims/flow3d.js', module: true }],
  sim: () => Sims.flow3d({ mode: 'wing', alpha: 4, speed: 200, camber: false }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'wing', alpha: 4, speed: 200, camber: false, locked: ['alpha', 'speed', 'camber'] },
      text: {
        de: 'Ein Flügelstück im Windkanal: Die Luft strömt von links an. Die blauen Linien sind **Stromlinien**, die Punkte darauf wandern mit der Luft. Der Winkel, unter dem der Flügel angeströmt wird, heißt [[anstellwinkel|Anstellwinkel]] α.\n\nDie Farbe auf dem Flügel zeigt den Druck: blau = Unterdruck, rot = Überdruck gegenüber der ruhenden Luft.\n\nModell: ideale, reibungsfreie Strömung (Luftdichte 1,2 kg/m³).',
        zh: '风洞中的一段机翼：空气从左边流来。蓝线是**流线**，上面的点随空气移动。气流吹向机翼的角度叫[[anstellwinkel|迎角]] α。\n\n机翼上的颜色表示压强：蓝 = 比静止空气低（负压），红 = 比静止空气高（正压）。\n\n模型：理想的、无摩擦的流动（空气密度 1.2 kg/m³）。',
        en: 'A piece of wing in a wind tunnel: the air flows in from the left. The blue lines are **streamlines**; the dots on them travel with the air. The angle at which the air meets the wing is called the [[anstellwinkel|angle of attack]] α.\n\nThe colour on the wing shows the pressure: blue = below, red = above the pressure of still air.\n\nModel: ideal, frictionless flow (air density 1.2 kg/m³).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'wing', alpha: 4, speed: 200, camber: false, reset: true, locked: ['speed', 'camber'] },
      text: {
        de: 'Dieser Flügel ist symmetrisch (oben und unten gleich geformt). Stelle den Anstellwinkel α = 0° ein.',
        zh: '这个机翼是对称的（上下形状相同）。把迎角调到 α = 0°。',
        en: 'This wing is symmetric (the same shape above and below). Set the angle of attack to α = 0°.'
      },
      goal: s => s.seen.includes('w:0:200:0'),
      done: {
        de: 'c_A = 0: kein Auftrieb. Oben und unten strömt die Luft gleich schnell, der Druck ist auf beiden Seiten gleich – die Kurven im Diagramm liegen übereinander.',
        zh: 'c_A = 0：没有升力。上下两侧气流一样快，两侧压强相同——图中两条曲线重合。',
        en: 'c_A = 0: no lift. The air flows equally fast above and below, the pressure is the same on both sides – the curves in the diagram lie on top of each other.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'wing', alpha: 0, speed: 200, camber: false, reset: true, locked: ['speed', 'camber'] },
      text: {
        de: 'Stelle den Flügel schräg an: α = 8°. Beobachte die Stromlinien und das Druckdiagramm.',
        zh: '让机翼倾斜：α = 8°。观察流线和压强图。',
        en: 'Tilt the wing: α = 8°. Watch the streamlines and the pressure diagram.'
      },
      goal: s => s.seen.includes('w:8:200:0'),
      done: {
        de: 'Über dem Flügel liegen die Stromlinien enger, die Luft strömt dort schneller. Nach Bernoulli ist der Druck oben deshalb kleiner (blaue Oberseite, starker Unterdruck an der Nase), unten etwas größer. Der Druckunterschied drückt den Flügel nach oben: der **dynamische Auftrieb**, c_A = 0,95.',
        zh: '机翼上方的流线更密，那里空气流得更快。根据伯努利原理，上方压强更小（上表面呈蓝色，前缘处负压很强），下方略大。压强差把机翼往上推：这就是**升力**，c_A = 0.95。',
        en: 'Above the wing the streamlines are closer together, the air flows faster there. By Bernoulli the pressure above is therefore lower (blue upper side, strong suction at the nose) and a little higher below. The pressure difference pushes the wing up: the **dynamic lift**, c_A = 0.95.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'wing', alpha: 0, speed: 200, camber: true, hide: true, locked: ['alpha', 'speed', 'camber'] },
      text: {
        de: 'Jetzt ein **gewölbtes** Profil (oben stärker gekrümmt als unten), wieder bei α = 0°. Gibt es Auftrieb?',
        zh: '现在换成**弯曲**翼型（上表面比下表面弯得多），仍然 α = 0°。有升力吗？',
        en: 'Now a **cambered** profile (curved more on top than below), again at α = 0°. Is there lift?'
      },
      options: [
        { de: 'Ja, nach oben.', zh: '有，向上。', en: 'Yes, upwards.' },
        { de: 'Nein, wie beim symmetrischen Flügel.', zh: '没有，和对称机翼一样。', en: 'No, like the symmetric wing.' },
        { de: 'Ja, nach unten.', zh: '有，向下。', en: 'Yes, downwards.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'wing', alpha: 4, speed: 200, camber: false, reset: true, locked: ['speed'] },
      text: {
        de: 'Prüfe es: Schalte das gewölbte Profil ein und stelle α = 0° ein.',
        zh: '验证：打开弯曲翼型，并把迎角设为 α = 0°。',
        en: 'Check it: switch on the cambered profile and set α = 0°.'
      },
      goal: s => s.seen.includes('w:0:200:1'),
      done: {
        de: 'c_A = 0,50 schon bei α = 0°. Die Wölbung lenkt die Luft nach unten und macht die Strömung oben schneller. Darum haben echte Tragflächen gewölbte Profile: Sie tragen auch im flachen Reiseflug.',
        zh: 'α = 0° 时已有 c_A = 0.50。弯度使气流向下偏转，并使上方气流更快。因此真实的机翼采用弯曲翼型：平飞巡航时也有升力。',
        en: 'c_A = 0.50 already at α = 0°. The camber deflects the air downwards and makes the flow on top faster. That is why real wings have cambered profiles: they carry the plane even in level cruise.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'wing', alpha: 4, speed: 150, camber: false, hide: true, locked: ['alpha', 'speed', 'camber'] },
      text: {
        de: 'Symmetrischer Flügel, α = 4°, 150 km/h. Das Flugzeug fliegt nun doppelt so schnell (300 km/h), α bleibt gleich. Wie ändert sich der Auftrieb?',
        zh: '对称机翼，α = 4°，150 km/h。现在飞机速度加倍（300 km/h），α 不变。升力如何变化？',
        en: 'Symmetric wing, α = 4°, 150 km/h. The plane now flies twice as fast (300 km/h), α stays the same. How does the lift change?'
      },
      options: [
        { de: 'Er wird 4-mal so groß.', zh: '变为 4 倍。', en: 'It becomes 4 times as large.' },
        { de: 'Er wird doppelt so groß.', zh: '变为 2 倍。', en: 'It doubles.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'wing', alpha: 4, speed: 200, camber: false, reset: true, locked: ['alpha', 'camber'] },
      text: {
        de: 'Miss den Auftrieb bei 150 km/h und bei 300 km/h.',
        zh: '分别测量 150 km/h 和 300 km/h 时的升力。',
        en: 'Measure the lift at 150 km/h and at 300 km/h.'
      },
      goal: s => s.seen.includes('w:4:150:0') && s.seen.includes('w:4:300:0'),
      done: {
        de: 'Rund 500 N gegen 1990 N je m² Flügel: das Vierfache. Der Auftrieb wächst mit dem Staudruck ½ρv²:\n\nF_A = c_A · ½ρv² · A\n\nc_A hängt vom Profil und vom Anstellwinkel ab, A ist die Flügelfläche.',
        zh: '每平方米机翼约 500 N 对 1990 N：4 倍。升力随动压 ½ρv² 增大：\n\nF_A = c_A · ½ρv² · A\n\nc_A 取决于翼型和迎角，A 是机翼面积。',
        en: 'About 500 N against 1990 N per m² of wing: four times as much. The lift grows with the dynamic pressure ½ρv²:\n\nF_A = c_A · ½ρv² · A\n\nc_A depends on the profile and the angle of attack, A is the wing area.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'wing', alpha: 8, speed: 200, camber: false, locked: ['alpha', 'speed', 'camber'] },
      questions: [
        {
          q: { de: 'Wo ist der Luftdruck am angestellten Flügel kleiner als in der ruhenden Luft?', zh: '有迎角的机翼周围，哪里的气压比静止空气低？', en: 'Where is the air pressure at the tilted wing lower than in still air?' },
          options: [{ de: 'Auf der Oberseite', zh: '上表面', en: 'On the upper side' }, { de: 'Auf der Unterseite', zh: '下表面', en: 'On the lower side' }, { de: 'An der Hinterkante', zh: '后缘', en: 'At the trailing edge' }],
          answer: 0,
          explain: { de: 'Oben strömt die Luft schneller, also ist dort nach Bernoulli der Druck kleiner. Der größte Teil des Auftriebs ist dieser „Sog" auf der Oberseite.', zh: '上方气流更快，根据伯努利原理那里压强更小。升力的大部分来自上表面的这种“吸力”。', en: 'On top the air flows faster, so by Bernoulli the pressure is lower there. Most of the lift is this "suction" on the upper side.' }
        },
        {
          q: { de: 'Ein Flugzeug landet langsam. Was muss der Pilot tun, damit der Auftrieb trotzdem das Gewicht trägt?', zh: '飞机缓慢降落。飞行员要怎样做才能让升力仍然托住飞机的重量？', en: 'A plane lands slowly. What must the pilot do so that the lift still carries the weight?' },
          options: [{ de: 'c_A erhöhen: größerer Anstellwinkel, Landeklappen ausfahren', zh: '增大 c_A：加大迎角、放下襟翼', en: 'Increase c_A: larger angle of attack, extend the flaps' }, { de: 'Den Anstellwinkel verkleinern', zh: '减小迎角', en: 'Reduce the angle of attack' }, { de: 'Nichts, der Auftrieb hängt nicht von v ab', zh: '什么都不用做，升力与 v 无关', en: 'Nothing, the lift does not depend on v' }],
          answer: 0,
          explain: { de: 'Bei kleinerem v sinkt ½ρv². Damit F_A gleich bleibt, muss c_A steigen – Landeklappen vergrößern Wölbung und Fläche.', zh: 'v 变小时 ½ρv² 减小。为保持 F_A 不变，c_A 必须增大——襟翼增大了翼型弯度和面积。', en: 'At lower v, ½ρv² drops. For F_A to stay the same, c_A must rise – flaps increase the camber and the area.' }
        },
        {
          q: { de: 'In der Simulation steigt c_A bis α = 12° immer weiter. Warum geht das bei einem echten Flügel nicht beliebig weiter?', zh: '模拟中 c_A 一直增大到 α = 12°。为什么真实机翼不能无限增大迎角？', en: 'In the simulation c_A keeps rising up to α = 12°. Why can this not go on for ever with a real wing?' },
          options: [{ de: 'Ab etwa 15° reißt die Strömung auf der Oberseite ab, der Auftrieb bricht ein.', zh: '大约超过 15° 后，上表面的气流分离，升力骤降（失速）。', en: 'Above about 15° the flow separates from the upper side and the lift collapses (stall).' }, { de: 'Die Luft wird oben zu stark zusammengedrückt.', zh: '上方空气被压缩得太厉害。', en: 'The air on top is compressed too much.' }, { de: 'Der Flügel wird zu schwer.', zh: '机翼变得太重。', en: 'The wing becomes too heavy.' }],
          answer: 0,
          explain: { de: 'Die ideale Strömung im Modell kennt keine Reibung. In echter Luft löst sich die Grenzschicht bei zu großem α ab: Strömungsabriss.', zh: '模型中的理想流动没有摩擦。在真实空气中，迎角过大时边界层脱离：失速。', en: 'The ideal flow in the model has no friction. In real air the boundary layer separates at too large an α: stall.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'wing', alpha: 6, speed: 250, camber: true },
      text: {
        de: '**Zusammenfassung**\n\n• Am angestellten oder gewölbten Flügel strömt die Luft oben schneller als unten.\n• Nach Bernoulli ist der Druck oben kleiner: dynamischer Auftrieb.\n• F_A = c_A · ½ρv² · A – vierfacher Auftrieb bei doppelter Geschwindigkeit.\n• c_A wächst mit Anstellwinkel und Wölbung – bis zum Strömungsabriss.',
        zh: '**小结**\n\n• 有迎角或弯度的机翼上方气流比下方快。\n• 根据伯努利原理上方压强较小：产生升力。\n• F_A = c_A · ½ρv² · A——速度加倍，升力变为 4 倍。\n• c_A 随迎角和弯度增大——直到失速。',
        en: '**Summary**\n\n• At a tilted or cambered wing the air flows faster on top than below.\n• By Bernoulli the pressure on top is lower: dynamic lift.\n• F_A = c_A · ½ρv² · A – four times the lift at twice the speed.\n• c_A grows with angle of attack and camber – until the stall.'
      }
    }
  ]
});
