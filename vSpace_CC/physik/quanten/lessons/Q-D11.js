/* Q-D11 · Der Laser / 激光 / The laser */
Lab.lesson({
  id: 'Q-D11',
  requires: [{ src: 'sims/qbox3d.js', module: true }],
  sim: () => Sims.qbox3d({ mode: 'laser', W: 0.5, R: 0.99, three: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'laser', W: 0, R: 0.99, three: true, locked: ['W', 'R', 'three'] },
      text: {
        de: 'Ein angeregtes Atom kann ein Photon spontan aussenden – in eine zufällige Richtung, zu einem zufälligen Zeitpunkt. Trifft aber ein Photon passender Energie auf ein angeregtes Atom, kann es das Atom zur Aussendung eines **zweiten, identischen** Photons anregen: gleiche Richtung, gleiche Frequenz, gleiche Phase. Das ist die [[stimulierte_emission|stimulierte Emission]].\n\nEin Laser besteht aus einem Kristall oder Gas zwischen zwei Spiegeln. Eine Lampe „pumpt" die Atome nach oben (Pumprate W). Ein Spiegel lässt einen kleinen Teil des Lichts durch: der Laserstrahl.',
        zh: '受激原子可以自发地发出一个光子——方向随机，时间随机。但如果一个能量合适的光子碰到受激原子，它可以促使原子发出**第二个完全相同**的光子：方向相同、频率相同、相位相同。这就是[[stimulierte_emission|受激辐射]]。\n\n激光器由放在两面镜子之间的晶体或气体构成。灯把原子“抽运”到高能级（抽运速率 W）。一面镜子让一小部分光透过：这就是激光束。',
        en: 'An excited atom can emit a photon spontaneously – in a random direction, at a random moment. But if a photon of the right energy meets an excited atom, it can make the atom emit a **second, identical** photon: same direction, same frequency, same phase. This is [[stimulierte_emission|stimulated emission]].\n\nA laser consists of a crystal or gas between two mirrors. A lamp "pumps" the atoms up (pump rate W). One mirror lets a small part of the light through: the laser beam.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'laser', W: 0.5, R: 0.99, three: false, hide: true, locked: ['W', 'R', 'three'] },
      text: {
        de: 'Damit Licht verstärkt wird, müssen mehr Atome oben als unten sein (sonst schlucken die unteren mehr Photonen, als die oberen abgeben). Zunächst hat das Atom nur **zwei Niveaus**, und die Pumplampe regt mit dem gleichen Übergang an. Kann man mit sehr starkem Pumpen mehr als die Hälfte der Atome anregen?',
        zh: '要使光放大，处于高能级的原子必须比低能级多（否则低能级原子吸收的光子比高能级原子放出的多）。先假设原子只有**两个能级**，抽运灯使用的也是同一个跃迁。用很强的抽运，能否激发超过一半的原子？',
        en: 'For light to be amplified, more atoms must be up than down (otherwise the lower ones absorb more photons than the upper ones emit). First the atom has only **two levels**, and the pump lamp excites via the same transition. Can very strong pumping excite more than half of the atoms?'
      },
      options: [
        { de: 'Nein, höchstens die Hälfte – das Pumplicht regt auch die angeregten Atome zur Emission an.', zh: '不能，最多一半——抽运光也会促使受激原子发生辐射。', en: 'No, at most half – the pump light also stimulates the excited atoms to emit.' },
        { de: 'Ja, bei genügend starkem Pumpen sind fast alle Atome oben.', zh: '能，抽运足够强时几乎所有原子都在高能级。', en: 'Yes, with strong enough pumping almost all atoms are up.' },
        { de: 'Ja, aber nur mit dem 99-%-Spiegel.', zh: '能，但只有用 99 % 的镜子时才行。', en: 'Yes, but only with the 99 % mirror.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'laser', W: 0.5, R: 0.99, three: false, reset: true, locked: ['R', 'three'] },
      text: {
        de: 'Prüfe es: Pumpe das Zwei-Niveau-System mit der größten Pumprate W = 3.',
        zh: '验证：以最大抽运速率 W = 3 抽运二能级系统。',
        en: 'Check it: pump the two-level system with the largest pump rate W = 3.'
      },
      goal: s => s.seen.includes('l:2:0.99:3'),
      done: {
        de: 'N₂ = 43 %, weniger als die Hälfte. Je stärker man pumpt, desto näher kommt man an 50 % heran, erreicht sie aber nie. Kein Laser.',
        zh: 'N₂ = 43 %，不到一半。抽运越强，就越接近 50 %，但永远达不到。没有激光。',
        en: 'N₂ = 43 %, less than half. The harder you pump, the closer you get to 50 %, but you never reach it. No laser.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'laser', W: 0.5, R: 0.99, three: false, reset: true, locked: ['R'] },
      text: {
        de: 'Der Trick: ein **drittes Niveau**. Die Lampe hebt die Atome auf ein hohes Pumpniveau, von dem sie sofort auf das langlebige obere Laserniveau 2 fallen. Schalte das Drei-Niveau-System ein und erhöhe die Pumprate, bis der Laser anspringt.',
        zh: '诀窍：**第三个能级**。灯把原子抬到很高的抽运能级，原子立即从那里落到寿命较长的激光上能级 2。打开三能级系统，增大抽运速率，直到激光器开始工作。',
        en: 'The trick: a **third level**. The lamp lifts the atoms to a high pump level, from which they drop at once to the long-lived upper laser level 2. Switch on the three-level system and raise the pump rate until the laser starts.'
      },
      goal: s => s.seen.includes('las') && s.seen.some(x => /^l:3:0\.99:/.test(x)),
      done: {
        de: 'Ab W ≈ 1 überholt N₂ die 50 % – **Besetzungsinversion** – und der Laser springt an. Jetzt passiert etwas Überraschendes: Pumpt man stärker, bleibt N₂ knapp über 50 % stehen. Jede zusätzliche Anregung wird sofort als Laserlicht abgerufen; die Leistung wächst, die Besetzung nicht.',
        zh: '从 W ≈ 1 起 N₂ 超过 50 %——**粒子数反转**——激光器开始工作。接着发生了出人意料的事：抽运再强，N₂ 也停在略高于 50 % 处。每一个新增的激发都立刻被激光取走；功率增大，粒子数却不变。',
        en: 'From W ≈ 1 on, N₂ overtakes 50 % – **population inversion** – and the laser starts. Then something surprising happens: if you pump harder, N₂ stays just above 50 %. Every extra excitation is immediately taken away as laser light; the power grows, the population does not.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'laser', W: 1.1, R: 0.99, three: true, hide: true, locked: ['W', 'R', 'three'] },
      text: {
        de: 'Man ersetzt den Auskoppelspiegel (99 % Reflexion) durch einen, der 10 % des Lichts durchlässt (90 % Reflexion). Wie ändert sich die Pumprate, bei der der Laser anspringt (Laserschwelle)?',
        zh: '把输出镜（反射率 99 %）换成透过 10 % 光的镜子（反射率 90 %）。激光器开始工作所需的抽运速率（激光阈值）如何变化？',
        en: 'The output mirror (99 % reflection) is replaced by one that lets 10 % of the light through (90 % reflection). How does the pump rate at which the laser starts (laser threshold) change?'
      },
      options: [
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' },
        { de: 'Sie sinkt.', zh: '降低。', en: 'It falls.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'laser', W: 1.1, R: 0.99, three: true, reset: true, locked: ['three'] },
      text: {
        de: 'Prüfe es: Wähle 90 % Reflexion und suche die neue Schwelle.',
        zh: '验证：选择 90 % 反射率，找出新的阈值。',
        en: 'Check it: choose 90 % reflection and find the new threshold.'
      },
      goal: s => s.seen.some(x => /^l:3:0\.9:/.test(x) && parseFloat(x.split(':')[3]) >= 1.3),
      done: {
        de: 'Bei W = 1,1 bleibt der Laser jetzt aus; er springt erst knapp über W = 1,2 an, und die Inversion muss auf 55 % steigen. Es geht mehr Licht pro Umlauf verloren, also muss die Verstärkung größer sein. Pro Umlauf wird zwar ein größerer Teil des Lichts ausgekoppelt, aber in diesem Modell ist die Laserleistung bei gleicher Pumprate trotzdem kleiner als mit 99 % Reflexion.',
        zh: 'W = 1.1 时激光器现在不工作；直到略高于 W = 1.2 才开始工作，反转必须升到 55 %。每次往返损失的光更多，所以增益必须更大。虽然每次往返输出的光所占比例更大，但在这个模型里，抽运速率相同时激光功率仍比反射率 99 % 时小。',
        en: 'At W = 1.1 the laser now stays off; it only starts just above W = 1.2, and the inversion has to rise to 55 %. More light is lost per round trip, so the gain must be larger. A larger share of the light is coupled out per round trip, but in this model the laser power at the same pump rate is still smaller than with 99 % reflection.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'laser', W: 2, R: 0.99, three: true, locked: ['W', 'R', 'three'] },
      questions: [
        {
          q: { de: 'Warum muss das obere Laserniveau langlebig (metastabil) sein?', zh: '为什么激光上能级必须寿命长（亚稳态）？', en: 'Why must the upper laser level be long-lived (metastable)?' },
          options: [{ de: 'Damit sich dort genug Atome ansammeln, bevor sie spontan zerfallen.', zh: '使足够多的原子在自发跃迁之前积聚在那里。', en: 'So that enough atoms collect there before they decay spontaneously.' }, { de: 'Damit das Laserlicht eine längere Wellenlänge hat.', zh: '使激光波长更长。', en: 'So that the laser light has a longer wavelength.' }, { de: 'Damit die Spiegel nicht heiß werden.', zh: '使镜子不会变热。', en: 'So that the mirrors do not get hot.' }],
          answer: 0,
          explain: { de: 'Zerfällt das Niveau schnell spontan, geht die Anregung als ungeordnetes Licht verloren und es entsteht keine Inversion.', zh: '如果该能级很快发生自发跃迁，激发就以无序光的形式损失，不会形成反转。', en: 'If the level decays spontaneously too fast, the excitation is lost as random light and no inversion builds up.' }
        },
        {
          q: { de: 'Was unterscheidet Laserlicht vom Licht einer Glühlampe?', zh: '激光与白炽灯的光有什么不同？', en: 'What distinguishes laser light from the light of a light bulb?' },
          options: [{ de: 'Es ist einfarbig, kohärent (gleichphasig) und stark gebündelt.', zh: '它是单色的、相干的（相位一致）且高度集中。', en: 'It is single-coloured, coherent (in phase) and tightly collimated.' }, { de: 'Es besteht aus schnelleren Photonen.', zh: '它由速度更快的光子组成。', en: 'It consists of faster photons.' }, { de: 'Es ist immer rot.', zh: '它总是红色的。', en: 'It is always red.' }],
          answer: 0,
          explain: { de: 'Alle Photonen stammen aus stimulierter Emission und sind Kopien voneinander. Laser gibt es in allen Farben, auch unsichtbar (UV, IR).', zh: '所有光子都来自受激辐射，是彼此的复制品。激光有各种颜色，也有不可见的（紫外、红外）。', en: 'All photons come from stimulated emission and are copies of each other. Lasers exist in all colours, invisible ones too (UV, IR).' }
        },
        {
          q: { de: 'Wofür steht „LASER"?', zh: '“LASER”是什么的缩写？', en: 'What does "LASER" stand for?' },
          options: [{ de: 'Light Amplification by Stimulated Emission of Radiation', zh: 'Light Amplification by Stimulated Emission of Radiation（受激辐射光放大）', en: 'Light Amplification by Stimulated Emission of Radiation' }, { de: 'Light Absorption by Spontaneous Emission of Rays', zh: 'Light Absorption by Spontaneous Emission of Rays', en: 'Light Absorption by Spontaneous Emission of Rays' }, { de: 'Long Amplified Spectral Energy Radiation', zh: 'Long Amplified Spectral Energy Radiation', en: 'Long Amplified Spectral Energy Radiation' }],
          answer: 0,
          explain: { de: 'Lichtverstärkung durch stimulierte Emission von Strahlung.', zh: '通过受激辐射实现光放大。', en: 'Amplification of light by stimulated emission of radiation.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'laser', W: 2, R: 0.99, three: true },
      text: {
        de: '**Zusammenfassung**\n\n• Stimulierte Emission erzeugt identische Photonen – Licht wird verstärkt, wenn mehr Atome oben als unten sind ([[besetzungsinversion|Besetzungsinversion]]).\n• Mit zwei Niveaus ist das unmöglich; Laser nutzen drei (oder vier) Niveaus mit einem metastabilen oberen Laserniveau.\n• Die Spiegel schicken das Licht immer wieder durch das Medium. Oberhalb der Schwelle bleibt die Inversion konstant, die Leistung wächst mit der Pumprate.',
        zh: '**小结**\n\n• 受激辐射产生相同的光子——当高能级原子比低能级多时（[[besetzungsinversion|粒子数反转]]），光被放大。\n• 二能级系统不可能做到；激光器使用三个（或四个）能级，激光上能级是亚稳态。\n• 镜子让光一次又一次地穿过介质。超过阈值后，反转保持不变，功率随抽运速率增大。',
        en: '**Summary**\n\n• Stimulated emission produces identical photons – light is amplified when more atoms are up than down ([[besetzungsinversion|population inversion]]).\n• With two levels this is impossible; lasers use three (or four) levels with a metastable upper laser level.\n• The mirrors send the light through the medium again and again. Above the threshold the inversion stays constant and the power grows with the pump rate.'
      }
    }
  ]
});
