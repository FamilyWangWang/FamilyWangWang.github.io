/* Q-D12 · Der Compton-Effekt / 康普顿效应 / The Compton effect */
Lab.lesson({
  id: 'Q-D12',
  requires: [{ src: 'sims/modern3d.js', module: true }],
  sim: () => Sims.modern3d({ mode: 'compton' }),
  steps: [
    {
      type: 'explain',
      sim: { q: 'mo', th: 0, reset: true, locked: ['q', 'th'] },
      text: {
        de: 'Röntgenstrahlung mit der Wellenlänge λ = 71,1 pm trifft auf einen Block aus Graphit. Ein Teil wird zur Seite gestreut. Der [[detektor]] sitzt auf einem Arm und lässt sich um den Block herumfahren. Er misst, welche Wellenlängen ankommen.\n\nBei θ = 0° steht er direkt im Strahl. Dort misst er nur die ursprüngliche Wellenlänge.',
        zh: '波长 λ = 71.1 pm 的 X 射线射到一块石墨上，一部分被散射到旁边。[[detektor]]装在一根臂上，可以绕着石墨转动，测量到达的射线有哪些波长。\n\nθ = 0° 时它正对射线，只测到原来的波长。',
        en: 'X-rays with the wavelength λ = 71.1 pm hit a block of graphite. Part of them is scattered sideways. The [[detektor]] sits on an arm and can be moved around the block. It measures which wavelengths arrive.\n\nAt θ = 0° it stands directly in the beam. There it measures only the original wavelength.'
      }
    },
    {
      type: 'predict',
      sim: { q: 'mo', th: 90, hide: true, locked: ['q', 'th'] },
      text: {
        de: 'Der Detektor steht jetzt bei 90°. Welche Wellenlängen misst er in der gestreuten Strahlung?',
        zh: '现在探测器在 90°。它在散射射线中测到哪些波长？',
        en: 'The detector is now at 90°. Which wavelengths does it measure in the scattered radiation?'
      },
      options: [
        { de: 'nur 71,1 pm wie vorher', zh: '只有原来的 71.1 pm', en: 'only 71.1 pm as before' },
        { de: '71,1 pm und zusätzlich eine kürzere', zh: '71.1 pm，另外还有一个更短的', en: '71.1 pm and also a shorter one' },
        { de: '71,1 pm und zusätzlich eine längere', zh: '71.1 pm，另外还有一个更长的', en: '71.1 pm and also a longer one' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { q: 'mo', th: 90, locked: ['q', 'th'] },
      text: {
        de: 'Zusätzlich taucht λ′ = 73,53 pm auf. Eine Welle, die Elektronen im Takt schwingen lässt, könnte das nicht erklären: Die Elektronen müssten dieselbe Frequenz wieder abstrahlen.\n\nMit [[photon|Photonen]] geht es leicht. Ein Photon stößt mit einem fast freien Elektron zusammen wie eine Kugel mit einer anderen. Das Elektron (blau) fliegt weg und nimmt Energie mit. Dem Photon fehlt sie, und weniger Energie heißt größere Wellenlänge.',
        zh: '另外出现了 λ′ = 73.53 pm。如果把射线看成使电子跟着振动的波，就无法解释：电子应当以同样的频率再辐射出去。\n\n用[[photon]]来解释就很容易。光子像小球一样撞上一个几乎自由的电子。电子（蓝色）飞出去，带走能量。光子的能量少了，而能量少就意味着波长更长。',
        en: 'In addition λ′ = 73.53 pm appears. A wave that makes electrons swing in step could not explain this: the electrons would have to send out the same frequency again.\n\nWith [[photon|photons]] it is easy. A photon collides with an almost free electron like one ball with another. The electron (blue) flies off and takes energy with it. The photon lacks this energy, and less energy means a longer wavelength.'
      }
    },
    {
      type: 'task',
      sim: { q: 'mo', th: 90, locked: ['q'] },
      text: {
        de: 'Fahre den Detektor herum. Bei welchem Winkel ist die Verschiebung Δλ am größten?',
        zh: '转动探测器。在哪个角度，波长的变化 Δλ 最大？',
        en: 'Move the detector around. At which angle is the shift Δλ largest?'
      },
      goal: s => s.th === 180,
      done: {
        de: 'Bei 180° sind es 4,85 pm, genau doppelt so viel wie bei 90°. Das Photon prallt gerade zurück, und das Elektron bekommt den kräftigsten Stoß nach vorn.',
        zh: '180° 时是 4.85 pm，正好是 90° 时的两倍。光子笔直地弹回，电子向前受到最强的撞击。',
        en: 'At 180° it is 4.85 pm, exactly twice as much as at 90°. The photon bounces straight back, and the electron gets the strongest push forward.'
      }
    },
    {
      type: 'predict',
      sim: { q: 'cs', th: 90, hide: true, locked: ['q', 'th'] },
      text: {
        de: 'Nun kommt Gammastrahlung aus Caesium-137. Ihre Wellenlänge ist mit 1,87 pm viel kürzer. Wie groß ist Δλ bei 90°?',
        zh: '现在换成铯-137 的 γ 射线，波长短得多，只有 1.87 pm。90° 时 Δλ 有多大？',
        en: 'Now gamma radiation from caesium-137 is used. At 1.87 pm its wavelength is much shorter. How large is Δλ at 90°?'
      },
      options: [
        { de: 'viel kleiner als 2,43 pm', zh: '比 2.43 pm 小得多', en: 'much smaller than 2.43 pm' },
        { de: 'wieder 2,43 pm', zh: '仍然是 2.43 pm', en: '2.43 pm again' },
        { de: 'viel größer als 2,43 pm', zh: '比 2.43 pm 大得多', en: 'much larger than 2.43 pm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { q: 'cs', th: 90, locked: ['q'] },
      text: {
        de: 'Δλ hängt nur vom Winkel ab. Für das Gammaphoton ist die Folge aber groß. Finde den einstellbaren Winkel, bei dem es möglichst genau die Hälfte seiner 662 keV behält.',
        zh: 'Δλ 只与角度有关。但对 γ 光子来说影响很大。找出一个可选的角度，使它剩下的能量最接近 662 keV 的一半。',
        en: 'Δλ depends only on the angle. For the gamma photon, however, the consequence is large. Find the angle you can set at which it keeps as nearly as possible half of its 662 keV.'
      },
      goal: s => s.q === 'cs' && s.th === 75,
      done: {
        de: 'Bei 75° bleiben 338 keV. Das Röntgenphoton verliert beim selben Winkel nur 0,43 von 17,44 keV. 1,80 pm mehr machen bei 71,1 pm wenig aus, bei 1,87 pm verdoppeln sie die Wellenlänge fast.',
        zh: '75° 时剩下 338 keV。同样的角度，X 射线光子只失去 17.44 keV 中的 0.43 keV。增加 1.80 pm，对 71.1 pm 影响很小，对 1.87 pm 却几乎使波长加倍。',
        en: 'At 75° 338 keV remain. At the same angle the X-ray photon loses only 0.43 of its 17.44 keV. An extra 1.80 pm matters little for 71.1 pm, but for 1.87 pm it almost doubles the wavelength.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Photon wird an einem ruhenden freien Elektron gestreut (θ > 0°). Was gilt danach?',
            zh: '一个光子被静止的自由电子散射（θ > 0°）。之后怎样？',
            en: 'A photon is scattered by a free electron at rest (θ > 0°). What holds afterwards?'
          },
          options: [
            { de: 'Seine Wellenlänge ist kleiner.', zh: '它的波长变短了。', en: 'Its wavelength is shorter.' },
            { de: 'Seine Wellenlänge ist größer.', zh: '它的波长变长了。', en: 'Its wavelength is longer.' },
            { de: 'Nur seine Richtung hat sich geändert.', zh: '只有方向改变了。', en: 'Only its direction has changed.' }
          ],
          answer: 1,
          explain: {
            de: 'Es hat Energie an das Elektron abgegeben, also ist seine Wellenlänge größer.',
            zh: '它把能量给了电子，所以波长变长。',
            en: 'It has given energy to the electron, so its wavelength is longer.'
          }
        },
        {
          q: {
            de: 'Wovon hängt Δλ bei der Streuung an ruhenden freien Elektronen ab?',
            zh: '在静止的自由电子上散射时，Δλ 与什么有关？',
            en: 'What does Δλ depend on in scattering by free electrons at rest?'
          },
          options: [
            { de: 'vom Streuwinkel', zh: '散射角', en: 'on the scattering angle' },
            { de: 'von der Intensität der Strahlung', zh: '射线的强度', en: 'on the intensity of the radiation' },
            { de: 'von der ursprünglichen Wellenlänge', zh: '原来的波长', en: 'on the original wavelength' }
          ],
          answer: 0,
          explain: {
            de: 'Δλ = λ_C · (1 − cos θ). Weder λ noch die Intensität kommen darin vor.',
            zh: 'Δλ = λ_C · (1 − cos θ)，其中既没有 λ 也没有强度。',
            en: 'Δλ = λ_C · (1 − cos θ). Neither λ nor the intensity appears in it.'
          }
        },
        {
          q: { de: 'Bei 90° ist Δλ = 2,43 pm. Wie groß ist es bei 180°?', zh: '90° 时 Δλ = 2.43 pm。180° 时是多少？', en: 'At 90° Δλ = 2.43 pm. How large is it at 180°?' },
          options: [{ de: '0 pm', zh: '0 pm', en: '0 pm' }, { de: '2,43 pm', zh: '2.43 pm', en: '2.43 pm' }, { de: '4,85 pm', zh: '4.85 pm', en: '4.85 pm' }],
          answer: 2,
          explain: {
            de: 'cos 180° = −1, also 1 − cos θ = 2: doppelt so viel wie bei 90° (die 4,85 sind genauer gerundet).',
            zh: 'cos 180° = −1，所以 1 − cos θ = 2：是 90° 时的两倍（4.85 是由更精确的值四舍五入得到的）。',
            en: 'cos 180° = −1, so 1 − cos θ = 2: twice as much as at 90° (the 4.85 is rounded from the more exact value).'
          }
        }
      ]
    }
  ]
});
