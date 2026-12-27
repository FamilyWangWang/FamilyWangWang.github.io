/* S-D05 · Resonanz / 共振 / Resonance */
Lab.lesson({
  id: 'S-D05',
  requires: ['sims/oscillator.js', { src: 'sims/oscillator3d.js', module: true }],
  sim: () => Sims.oscillator3d({ mode: 'drive', modes: ['drive'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'drive', modes: ['drive'], fi: 0, damp: 'weak', speed: 4, reset: true, records: [], locked: ['mode', 'f', 'damp', 'speed', 'run', 'record'] },
      text: {
        de: 'Ein Federpendel (m = 200 g, D = 20 N/m) schwingt, wenn man es anstößt und loslässt, mit seiner [[eigenfrequenz]]\n\n<span class="formula">f₀ = 1/(2π) · √(D/m) = 1,59 Hz</span>\n\nJetzt bewegt ein Motor mit einem Exzenter den Aufhängepunkt der Feder ständig um 0,5 cm auf und ab – mit einer Frequenz f, die wir einstellen. Der Körper muss dann im Takt des Motors schwingen: eine [[erzwungene_schwingung]]. Wie groß wird ihre Amplitude?\n\n(Der Zeitraffer läuft 4-mal schneller. Nach jeder Änderung dauert es eine Weile, bis die Schwingung gleichmäßig ist.)',
        zh: '一个弹簧振子（m = 200 g，D = 20 N/m）被拉开后松手，会以它的[[eigenfrequenz]]振动：\n\n<span class="formula">f₀ = 1/(2π) · √(D/m) = 1.59 Hz</span>\n\n现在，一个带偏心轮的电动机使弹簧的悬挂点不断上下移动 0.5 cm——频率 f 由我们设定。物体就必须跟着电动机的节拍振动：这是[[erzwungene_schwingung]]。它的振幅有多大？\n\n（快进速度是实际的 4 倍。每次改变之后，都要等一会儿，振动才会稳定。）',
        en: 'A spring pendulum (m = 200 g, D = 20 N/m), pulled and let go, oscillates at its [[eigenfrequenz]]\n\n<span class="formula">f₀ = 1/(2π) · √(D/m) = 1.59 Hz</span>\n\nNow a motor with an eccentric keeps moving the top of the spring up and down by 0.5 cm – at a frequency f that we set. The body then has to oscillate in time with the motor: a [[erzwungene_schwingung]]. How large is its amplitude?\n\n(The time-lapse runs 4 times faster. After every change it takes a while until the oscillation is steady.)'
      }
    },
    {
      type: 'task',
      sim: { records: [], locked: ['mode', 'damp'] },
      text: {
        de: 'Schalte den Motor ein. Miss bei schwacher Dämpfung die Amplitude für **0,5 Hz, 1,6 Hz und 3,0 Hz** (jeweils warten, bis „gleichmäßig“ angezeigt wird, dann eintragen).',
        zh: '开动电动机。在弱阻尼下分别测量 **0.5 Hz、1.6 Hz 和 3.0 Hz** 时的振幅（每次都要等到显示“已稳定”再记录）。',
        en: 'Start the motor. With weak damping, measure the amplitude at **0.5 Hz, 1.6 Hz and 3.0 Hz** (each time wait until “steady” is shown, then record).'
      },
      goal: s => [0.5, 1.6, 3.0].every(f => s.records.some(r => r.f === f && r.damp === 'weak')),
      done: {
        de: '0,5 Hz: 0,6 cm – der Körper geht einfach mit dem Motor mit. 1,6 Hz: **9,7 cm** – fast 20-mal so viel wie der Ausschlag des Aufhängepunkts (0,5 cm)! 3,0 Hz: 0,2 cm – der Körper kommt kaum mit. Stimmt die Erregerfrequenz mit der Eigenfrequenz überein, wird die Amplitude riesig: [[resonanz]].',
        zh: '0.5 Hz：0.6 cm——物体只是跟着电动机一起动。1.6 Hz：**9.7 cm**——几乎是悬挂点振幅（0.5 cm）的 20 倍！3.0 Hz：0.2 cm——物体几乎跟不上。驱动频率等于固有频率时，振幅变得非常大：这就是[[resonanz]]。',
        en: '0.5 Hz: 0.6 cm – the body simply moves along with the motor. 1.6 Hz: **9.7 cm** – almost 20 times the amplitude of the suspension point (0.5 cm)! 3.0 Hz: 0.2 cm – the body hardly follows. When the driving frequency matches the natural frequency, the amplitude becomes huge: [[resonanz]].'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'damp'] },
      text: {
        de: 'Ergänze die Resonanzkurve: Miss noch bei **1,4 Hz, 1,5 Hz, 1,7 Hz und 1,8 Hz**.',
        zh: '补充共振曲线：再测量 **1.4 Hz、1.5 Hz、1.7 Hz 和 1.8 Hz** 时的振幅。',
        en: 'Complete the resonance curve: also measure at **1.4 Hz, 1.5 Hz, 1.7 Hz and 1.8 Hz**.'
      },
      goal: s => [1.4, 1.5, 1.7, 1.8].every(f => s.records.some(r => r.f === f && r.damp === 'weak')),
      done: {
        de: '1,4 Hz: 2,2 cm · 1,5 Hz: 4,1 cm · 1,6 Hz: 9,7 cm · 1,7 Hz: 3,3 cm · 1,8 Hz: 1,8 cm. Die Resonanz ist ein schmaler, hoher Gipfel genau bei f₀. Achte im Diagramm auch auf die Phase: Unterhalb von f₀ schwingt der Körper im Takt mit dem Motor, oberhalb gegenphasig.',
        zh: '1.4 Hz：2.2 cm · 1.5 Hz：4.1 cm · 1.6 Hz：9.7 cm · 1.7 Hz：3.3 cm · 1.8 Hz：1.8 cm。共振是位于 f₀ 处的一个又高又窄的峰。也请注意图像中的相位：低于 f₀ 时，物体与电动机同步振动；高于 f₀ 时，二者反相。',
        en: '1.4 Hz: 2.2 cm · 1.5 Hz: 4.1 cm · 1.6 Hz: 9.7 cm · 1.7 Hz: 3.3 cm · 1.8 Hz: 1.8 cm. The resonance is a narrow, tall peak right at f₀. Look at the phase in the graph too: below f₀ the body moves in step with the motor, above it in opposite phase.'
      }
    },
    {
      type: 'task',
      sim: { damp: 'strong', locked: ['mode', 'damp'] },
      text: {
        de: 'Jetzt taucht ein Flügel am Körper in Wasser: starke [[daempfung]]. Miss die Amplitude bei **1,0 Hz und 1,6 Hz**.',
        zh: '现在物体上的叶片浸在水中：强[[daempfung]]。测量 **1.0 Hz 和 1.6 Hz** 时的振幅。',
        en: 'Now a vane on the body dips into water: strong [[daempfung]]. Measure the amplitude at **1.0 Hz and 1.6 Hz**.'
      },
      goal: s => [1.0, 1.6].every(f => s.records.some(r => r.f === f && r.damp === 'strong')),
      done: {
        de: '1,0 Hz: 0,8 cm (fast wie ohne Wasser), 1,6 Hz: nur noch **2,5 cm** statt 9,7 cm. Dämpfung macht den Resonanzgipfel niedriger und breiter. Bei der Resonanzfrequenz ist die Amplitude ungefähr umgekehrt proportional zur Dämpfung.',
        zh: '1.0 Hz：0.8 cm（和没有水时差不多），1.6 Hz：只有 **2.5 cm**，而不是 9.7 cm。阻尼使共振峰变低、变宽。在共振频率处，振幅大约与阻尼成反比。',
        en: '1.0 Hz: 0.8 cm (almost as without water), 1.6 Hz: only **2.5 cm** instead of 9.7 cm. Damping makes the resonance peak lower and wider. At the resonance frequency the amplitude is roughly inversely proportional to the damping.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Resonanz im Alltag**\n\n<ul><li>Nützlich: Auf der Schaukel schwingt man im richtigen Takt immer höher. Ein Radio wählt einen Sender, indem ein Schwingkreis auf dessen Frequenz abgestimmt wird. Musikinstrumente verstärken ihre Töne mit Resonanzkörpern.</li><li>Gefährlich: 1831 stürzte bei Manchester die Broughton-Hängebrücke ein, als Soldaten im Gleichschritt darüber marschierten. Die Brücke schwang im Takt der Schritte immer stärker mit, bis ein Bolzen brach – eine **Resonanzkatastrophe**. Seitdem sollen Soldaten auf Brücken nicht im Gleichschritt gehen. Maschinen brauchen Schwingungsdämpfer.</li><li>Die Stoßdämpfer im Auto dämpfen die Schwingungen auf den Federn, damit das Auto auf welliger Straße nicht ins Schaukeln gerät.</li></ul>',
        zh: '**生活中的共振**\n\n<ul><li>有用的：荡秋千时按正确的节拍用力，就会越荡越高。收音机通过把振荡电路调到电台的频率来选台。乐器用共鸣箱放大声音。</li><li>危险的：1831 年，英国曼彻斯特附近的布劳顿吊桥在一队士兵齐步走过时倒塌了——桥随着步伐的节奏摆动得越来越厉害，直到一个螺栓断裂——这就是**共振灾难**。从那以后，士兵过桥时不再齐步走。机器需要减振器。</li><li>汽车上的减振器能衰减弹簧上的振动，使汽车在起伏的路面上不会剧烈摇晃。</li></ul>',
        en: '**Resonance in everyday life**\n\n<ul><li>Useful: on a swing you go higher and higher if you push in the right rhythm. A radio picks a station by tuning an oscillating circuit to its frequency. Musical instruments amplify their notes with sound boxes.</li><li>Dangerous: in 1831 the Broughton suspension bridge near Manchester collapsed while soldiers marched across it in step. The bridge swung more and more strongly in time with their steps until a bolt broke – a **resonance catastrophe**. Since then soldiers break step on bridges. Machines need vibration dampers.</li><li>The shock absorbers in a car damp the oscillations on the springs so the car does not rock on a bumpy road.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein schwingungsfähiges System hat eine [[eigenfrequenz]] f₀.</li><li>Bei einer [[erzwungene_schwingung|erzwungenen Schwingung]] schwingt es mit der Erregerfrequenz f.</li><li>[[resonanz]]: Ist f ≈ f₀, wird die Amplitude sehr groß.</li><li>Starke [[daempfung]] macht den Resonanzgipfel niedriger und breiter.</li><li>Unterhalb von f₀ schwingen Erreger und Körper gleichphasig, bei f₀ um eine Viertelperiode versetzt, oberhalb gegenphasig.</li></ul>',
        zh: '**小结**\n\n<ul><li>能够振动的系统有一个[[eigenfrequenz]] f₀。</li><li>在[[erzwungene_schwingung]]中，系统以驱动频率 f 振动。</li><li>[[resonanz]]：当 f ≈ f₀ 时，振幅变得非常大。</li><li>强[[daempfung]]使共振峰变低、变宽。</li><li>低于 f₀ 时，驱动和物体同相；在 f₀ 时相差四分之一周期；高于 f₀ 时反相。</li></ul>',
        en: '**Summary**\n\n<ul><li>A system that can oscillate has a [[eigenfrequenz]] f₀.</li><li>In a [[erzwungene_schwingung]] it oscillates at the driving frequency f.</li><li>[[resonanz]]: when f ≈ f₀, the amplitude becomes very large.</li><li>Strong [[daempfung]] makes the resonance peak lower and wider.</li><li>Below f₀ driver and body move in phase, at f₀ a quarter period apart, above f₀ in opposite phase.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann ist die Amplitude einer erzwungenen Schwingung am größten?', zh: '受迫振动的振幅什么时候最大？', en: 'When is the amplitude of a forced oscillation largest?' },
          options: [{ de: 'Wenn die Erregerfrequenz gleich der Eigenfrequenz ist', zh: '驱动频率等于固有频率时', en: 'When the driving frequency equals the natural frequency' }, { de: 'Bei möglichst hoher Erregerfrequenz', zh: '驱动频率越高越大', en: 'At the highest possible driving frequency' }, { de: 'Bei möglichst niedriger Erregerfrequenz', zh: '驱动频率越低越大', en: 'At the lowest possible driving frequency' }],
          answer: 0,
          explain: { de: 'Stimmt die Erregerfrequenz mit der Eigenfrequenz überein, kommt jeder Anstoß im passenden Moment und verstärkt die Schwingung: Resonanz. Bei viel höherer Erregerfrequenz kommt der Körper kaum mit, bei sehr niedriger folgt er nur der Auslenkung des Erregers.', zh: '激励频率等于固有频率时，每次推动都恰好在合适的时刻，使振动不断加强：这就是共振。激励频率高很多时，物体几乎跟不上；频率很低时，它只是跟着激励器的位移走。', en: 'If the driving frequency equals the natural frequency, every push comes at the right moment and strengthens the oscillation: resonance. At a much higher driving frequency the body can hardly follow; at a very low one it just follows the driver\'s movement.' }
        },
        {
          q: { de: 'Wie wirkt eine stärkere Dämpfung auf die Resonanzkurve?', zh: '阻尼变大时，共振曲线会怎样？', en: 'How does stronger damping affect the resonance curve?' },
          options: [{ de: 'Der Gipfel wird niedriger und breiter.', zh: '峰变低、变宽。', en: 'The peak gets lower and wider.' }, { de: 'Der Gipfel wird höher.', zh: '峰变高。', en: 'The peak gets higher.' }, { de: 'Die Eigenfrequenz verdoppelt sich.', zh: '固有频率加倍。', en: 'The natural frequency doubles.' }],
          answer: 0,
          explain: { de: 'Dämpfung entzieht der Schwingung in jeder Periode Energie. Darum schaukelt sie sich auch bei Resonanz nicht so hoch auf: Der Gipfel wird niedriger und breiter. Die Eigenfrequenz ändert sich dabei kaum.', zh: '阻尼在每个周期都从振动中带走能量。所以即使共振时，振幅也不会增大得那么多：峰变低变宽。固有频率几乎不变。', en: 'Damping takes energy out of the oscillation in every period. So even at resonance it does not build up so high: the peak becomes lower and broader. The natural frequency hardly changes.' }
        },
        {
          q: { de: 'Ein Kind (Schaukel mit T = 2,5 s) wird angeschubst. In welchem Abstand sollte man schubsen?', zh: '一个孩子在荡秋千（周期 T = 2.5 s）。应该每隔多长时间推一次？', en: 'A child on a swing (T = 2.5 s) is being pushed. How often should you push?' },
          options: [{ de: 'Alle 2,5 s', zh: '每 2.5 s', en: 'Every 2.5 s' }, { de: 'Jede Sekunde', zh: '每 1 s', en: 'Every second' }, { de: 'Alle 4 s', zh: '每 4 s', en: 'Every 4 s' }],
          answer: 0,
          explain: { de: 'Man schubst am besten im Takt der Eigenschwingung, also alle 2,5 s, jedes Mal am selben Umkehrpunkt. Dann kommt jeder Stoß im richtigen Moment – Resonanz. In anderem Takt würde man manchmal gegen die Bewegung schieben.', zh: '最好按秋千的固有周期推，也就是每 2.5 s 推一次，每次都在同一个转折点推。这样每次推动都在正确的时刻——发生共振。节奏不对的话，有时会逆着运动方向推。', en: 'It is best to push in time with the natural oscillation, i.e. every 2.5 s, each time at the same turning point. Then every push comes at the right moment – resonance. With another rhythm you would sometimes push against the motion.' }
        }
      ]
    }
  ]
});
