/* K-D12 · Teilchen aufspüren: der Detektor / 寻找粒子的踪迹：探测器 / Tracking particles: the detector */
Lab.lesson({
  id: 'K-D12',
  requires: [{ src: '../quanten/sims/modern3d.js', module: true }],
  sim: () => Sims.modern3d({ mode: 'detektor' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'mu', p: 10, B: 4, reset: true, locked: ['teil', 'p', 'B'] },
      text: {
        de: 'Bei einem Zusammenstoß in der Mitte fliegen Teilchen in alle Richtungen. Sehen kann man sie nicht. Darum legt man mehrere Schichten um die Stelle, jede mit einer anderen Aufgabe.\n\nInnen liegt der Spurdetektor. Er misst Punkte auf dem Weg geladener Teilchen. Dann kommen zwei [[kalorimeter]], die Teilchen aufhalten und ihre Energie messen. Ganz außen liegen die Myonkammern. Hier fliegt gerade ein [[myon]] durch alles hindurch.',
        zh: '粒子在中心碰撞后，向各个方向飞出。它们是看不见的，所以在周围放上好几层探测器，每层都有不同的任务。\n\n最里面是径迹探测器，记录带电粒子路径上的点。然后是两层[[kalorimeter]]，把粒子拦住并测量能量。最外面是 μ 子室。现在正有一个[[myon]]穿过所有各层。',
        en: 'In a collision in the centre particles fly off in all directions. You cannot see them. So several layers are placed around the spot, each with a different job.\n\nInside is the tracker. It measures points on the path of charged particles. Then come two [[kalorimeter]] layers that stop particles and measure their energy. Right on the outside are the muon chambers. Here a [[myon]] is flying through everything.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'g', p: 10, B: 4, hide: true, locked: ['teil', 'p', 'B'] },
      text: {
        de: 'Nun fliegt ein [[photon]] mit hoher Energie nach außen. In welcher Schicht hinterlässt es sein Signal?',
        zh: '现在一个高能[[photon]]向外飞。它在哪一层留下信号？',
        en: 'Now a high-energy [[photon]] flies outwards. In which layer does it leave its signal?'
      },
      options: [
        { de: 'nur im Spurdetektor', zh: '只在径迹探测器', en: 'only in the tracker' },
        { de: 'nur im EM-Kalorimeter', zh: '只在电磁量能器', en: 'only in the EM calorimeter' },
        { de: 'im Spurdetektor und im EM-Kalorimeter', zh: '在径迹探测器和电磁量能器', en: 'in the tracker and in the EM calorimeter' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'g', p: 10, B: 4, locked: ['p', 'B'] },
      text: {
        de: 'Das Photon ist ungeladen, also macht es keine Spur. Vergleiche es mit dem Elektron. Woran unterscheidet man die beiden?',
        zh: '光子不带电，所以没有径迹。把它和电子比较。怎样区分两者？',
        en: 'The photon is uncharged, so it leaves no track. Compare it with the electron. How can you tell them apart?'
      },
      goal: s => s.seen.includes('t:g') && s.seen.includes('t:e'),
      done: {
        de: 'Beide werden im EM-Kalorimeter gestoppt und lösen dort einen Schauer aus. Nur das Elektron hat vorher eine Spur gezeichnet, und sie ist gekrümmt.',
        zh: '两者都停在电磁量能器中，在那里引发簇射。只有电子事先留下了径迹，而且径迹是弯的。',
        en: 'Both are stopped in the EM calorimeter and set off a shower there. Only the electron has drawn a track before that, and the track is curved.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'g', p: 10, B: 4, locked: ['p', 'B'] },
      text: {
        de: 'Probiere alle sechs Teilchen aus. Eines hinterlässt gar kein Signal.',
        zh: '试一试所有六种粒子。其中一种完全不留下信号。',
        en: 'Try all six particles. One of them leaves no signal at all.'
      },
      goal: s => ['e', 'g', 'p', 'n', 'mu', 'nu'].every(x => s.seen.includes('t:' + x)),
      done: {
        de: 'Das [[neutrino]] fliegt durch alles hindurch. Man merkt es nur daran, dass am Ende Impuls fehlt: Alle gemessenen Teilchen zusammen ergeben nicht null quer zum Strahl.',
        zh: '[[neutrino]]穿过了一切。只能从“缺少动量”发现它：所有测到的粒子在垂直于束流方向的动量加起来不等于零。',
        en: 'The [[neutrino]] flies through everything. You notice it only because momentum is missing at the end: all the measured particles together do not add up to zero across the beam.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'p', p: 5, B: 4, hide: true, locked: ['teil', 'p', 'B'] },
      text: {
        de: 'Im Inneren herrscht ein starkes Magnetfeld. Ein Proton hat 5 GeV/c, ein anderes 20 GeV/c. Welche Spur ist stärker gekrümmt?',
        zh: '内部有很强的磁场。一个质子的动量是 5 GeV/c，另一个是 20 GeV/c。哪条径迹弯得更厉害？',
        en: 'There is a strong magnetic field inside. One proton has 5 GeV/c, another 20 GeV/c. Which track is more strongly curved?'
      },
      options: [
        { de: 'die mit 5 GeV/c', zh: '5 GeV/c 的那条', en: 'the one with 5 GeV/c' },
        { de: 'die mit 20 GeV/c', zh: '20 GeV/c 的那条', en: 'the one with 20 GeV/c' },
        { de: 'beide gleich', zh: '两条一样', en: 'both the same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'p', p: 20, B: 0, locked: [] },
      text: {
        de: 'Finde Einstellungen, bei denen die Spur eines Protons den kleinsten Radius hat. Beobachte auch, wohin Elektronen abbiegen.',
        zh: '找出使质子径迹半径最小的设置。再看看电子朝哪边弯。',
        en: 'Find settings at which the track of a proton has the smallest radius. Also watch which way electrons turn.'
      },
      goal: s => s.seen.includes('b:p:5:4') && s.seen.some(x => /^b:e:\d+:[24]$/.test(x)),
      done: {
        de: 'Bei 5 GeV/c und 4 T ist r = 4,2 m. Bei 20 GeV/c sind es 16,7 m, die Spur ist fast gerade. Elektronen biegen zur anderen Seite ab, denn ihre Ladung ist negativ.',
        zh: '5 GeV/c、4 T 时 r = 4.2 m。20 GeV/c 时是 16.7 m，径迹几乎是直的。电子向另一边弯，因为它带负电。',
        en: 'At 5 GeV/c and 4 T r = 4.2 m. At 20 GeV/c it is 16.7 m, and the track is almost straight. Electrons turn to the other side because their charge is negative.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Teilchen hat keine Spur im Spurdetektor, kein Signal im EM-Kalorimeter, aber ein großes im Hadronkalorimeter. Welches Teilchen passt am besten?',
            zh: '一个粒子在径迹探测器中没有径迹，在电磁量能器中没有信号，但在强子量能器中有很大的信号。最可能是哪种粒子？',
            en: 'A particle has no track in the tracker, no signal in the EM calorimeter, but a large one in the hadron calorimeter. Which particle fits best?'
          },
          options: [{ de: 'ein Proton', zh: '质子', en: 'a proton' }, { de: 'ein Elektron', zh: '电子', en: 'an electron' }, { de: 'ein Neutron', zh: '中子', en: 'a neutron' }],
          answer: 2,
          explain: {
            de: 'Keine Spur heißt ungeladen. Das Neutron wird erst im dichten Material des Hadronkalorimeters gestoppt.',
            zh: '没有径迹说明不带电。中子要到强子量能器的致密材料中才停下。',
            en: 'No track means uncharged. The neutron is stopped only in the dense material of the hadron calorimeter.'
          }
        },
        {
          q: { de: 'Wozu dient das Magnetfeld im Spurdetektor?', zh: '径迹探测器中的磁场有什么用？', en: 'What is the magnetic field in the tracker for?' },
          options: [
            { de: 'Es beschleunigt die Teilchen.', zh: '使粒子加速。', en: 'It accelerates the particles.' },
            {
              de: 'Aus der Krümmung der Spur bestimmt man Impuls und Vorzeichen der Ladung.',
              zh: '由径迹的弯曲得出动量和电荷的正负。',
              en: 'From the curvature of the track you find the momentum and the sign of the charge.'
            },
            { de: 'Es hält ungeladene Teilchen auf.', zh: '拦住不带电的粒子。', en: 'It stops uncharged particles.' }
          ],
          answer: 1,
          explain: {
            de: 'r = p / (q·B). Die Richtung der Krümmung verrät das Vorzeichen.',
            zh: 'r = p / (q·B)。弯曲的方向说明电荷的正负。',
            en: 'r = p / (q·B). The direction of the curve reveals the sign.'
          }
        },
        {
          q: { de: 'Warum liegen die Myonkammern ganz außen?', zh: '为什么 μ 子室在最外面？', en: 'Why are the muon chambers right on the outside?' },
          options: [
            {
              de: 'Weil außer Neutrinos fast nur Myonen so weit kommen.',
              zh: '因为除了中微子，几乎只有 μ 子能到达那里。',
              en: 'Because apart from neutrinos almost only muons get that far.'
            },
            { de: 'Weil Myonen besonders langsam sind.', zh: '因为 μ 子特别慢。', en: 'Because muons are especially slow.' },
            { de: 'Weil Myonen nicht geladen sind.', zh: '因为 μ 子不带电。', en: 'Because muons are not charged.' }
          ],
          answer: 0,
          explain: {
            de: 'Alles andere bleibt in den Kalorimetern stecken. Ein Signal außen bedeutet daher: Myon.',
            zh: '别的粒子都停在量能器里。所以外层有信号，就说明是 μ 子。',
            en: 'Everything else gets stuck in the calorimeters. So a signal outside means: muon.'
          }
        }
      ]
    }
  ]
});
