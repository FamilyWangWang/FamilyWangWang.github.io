/* TM-B04 · Die Schraube: eine aufgewickelte Rampe / 螺旋：卷起来的斜坡 / The screw: a ramp wound up */
Lab.lesson({
  id: 'TM-B04',
  requires: [{ src: 'sims/schraube3d.js', module: true }],
  sim: () => Sims.schraube3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wickel', w: 0, reset: true, locked: ['w'] },
      text: {
        de: 'Schwere Dinge hebt man leichter über eine **Rampe**: Der Weg wird länger, dafür braucht man weniger Kraft.\n\nEine flache Rampe ist aber sehr lang. Wohin mit ihr? Hier ist eine aus Papier, mit einem roten Rand. Daneben steht ein Zylinder.',
        zh: '把重物抬高，用**斜坡**更省力：路变长了，力就小了。\n\n可是缓坡很长，往哪儿放呢？这里有一个纸做的斜坡，边上是红线，旁边立着一根圆柱。',
        en: 'Heavy things are lifted more easily over a **ramp**: the way becomes longer, but you need less force.\n\nA gentle ramp is very long, however. Where to put it? Here is one made of paper, with a red edge. Next to it stands a cylinder.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wickel', w: 0, reset: true },
      text: {
        de: 'Wickle das Papier **ganz** um den Zylinder. Was wird aus dem roten Rand?',
        zh: '把纸**全部**卷在圆柱上。红边变成了什么？',
        en: 'Wrap the paper **completely** around the cylinder. What becomes of the red edge?'
      },
      goal: s => s.seen.includes('w'),
      done: {
        de: 'Eine **Schraubenlinie**! Eine Schraube ist also nichts anderes als eine lange, flache Rampe, platzsparend aufgewickelt. Pro Umdrehung steigt sie um ein festes Stück: die **Ganghöhe**.',
        zh: '一条**螺旋线**！原来螺旋就是一段又长又缓的斜坡，卷起来省地方。每转一圈，上升一段固定的高度，叫做**螺距**。',
        en: 'A **helix**! So a screw is nothing but a long, gentle ramp wound up to save space. With every turn it rises by a fixed amount: the **pitch**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', p: 4, u: 0, los: false, hide: true, locked: ['p', 'u', 'los'] },
      text: {
        de: 'Ein **Wagenheber**: Oben drücken 5000 N, so viel wie 500 kg wiegen. Du drehst am 20 cm langen Hebel. Pro Umdrehung steigt die Last nur um 4 mm, deine Hand läuft dabei 126 cm. Wie viel Kraft bräuchte die Hand **ohne Reibung**?',
        zh: '一个**千斤顶**：上面压着 5000 N，相当于 500 kg 重物的重量。你转动 20 cm 长的手柄。每转一圈，重物只升高 4 mm，你的手却走了 126 cm。**没有摩擦**的话，手要用多大的力？',
        en: 'A **car jack**: 5000 N press from above, as much as 500 kg weigh. You turn a lever 20 cm long. With every turn the load rises by only 4 mm, while your hand travels 126 cm. How much force would the hand need **without friction**?'
      },
      options: [
        { de: 'etwa 16 N', zh: '大约 16 N', en: 'about 16 N' },
        { de: 'etwa 250 N', zh: '大约 250 N', en: 'about 250 N' },
        { de: 'etwa 1000 N', zh: '大约 1000 N', en: 'about 1000 N' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'heben', p: 4, u: 0, los: false, reset: true, locked: ['los'] },
      text: {
        de: 'Hebe die Last um **40 mm**, erst mit **4 mm** Ganghöhe, dann mit **8 mm**. Vergleiche Umdrehungen und Kraft.',
        zh: '把重物升高 **40 mm**，先用 **4 mm** 螺距，再用 **8 mm**。比较圈数和力。',
        en: 'Lift the load by **40 mm**, first with a pitch of **4 mm**, then with **8 mm**. Compare turns and force.'
      },
      goal: s => s.seen.includes('h:4') && s.seen.includes('h:8'),
      done: {
        de: '10 Umdrehungen gegen 5: Halber Weg der Hand, doppelte Kraft (ohne Reibung 16 N und 32 N). In Wirklichkeit reibt das Gewinde stark, und du brauchst 54 N und 71 N. Selbst das ist erstaunlich wenig für eine halbe Tonne.',
        zh: '10 圈对 5 圈：手走的路减半，力就加倍（没有摩擦时是 16 N 和 32 N）。实际上螺纹摩擦很大，要用 54 N 和 71 N。对半吨重物来说，这仍然小得惊人。',
        en: '10 turns against 5: half the path of the hand, twice the force (without friction 16 N and 32 N). In reality the thread rubs strongly, and you need 54 N and 71 N. Even that is astonishingly little for half a tonne.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', p: 4, u: 6, los: false, hide: true, locked: ['p', 'u', 'los'] },
      text: {
        de: 'Die Last ist angehoben, Ganghöhe 4 mm, das Gewinde ist nicht geölt. Du **lässt den Hebel los**. Was passiert?',
        zh: '重物已经升起，螺距 4 mm，螺纹没有上油。你**松开手柄**。会怎样？',
        en: 'The load is raised, pitch 4 mm, the thread is not oiled. You **let go of the lever**. What happens?'
      },
      options: [
        { de: 'Die Schraube dreht sich schnell zurück.', zh: '螺杆很快倒转回去。', en: 'The screw quickly turns back.' },
        { de: 'Die Last sinkt ganz langsam.', zh: '重物很慢地下沉。', en: 'The load sinks very slowly.' },
        { de: 'Die Last bleibt oben.', zh: '重物停在上面。', en: 'The load stays up.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'heben', p: 4, u: 6, los: false, reset: true },
      text: {
        de: '**Lass los.** Suche dann eine Ganghöhe, bei der die Last wirklich **heruntersinkt**. (Nach jeder Änderung erst wieder hochdrehen.)',
        zh: '**松手。** 然后找一个螺距，让重物真的**沉下来**。（每次改变后先重新转上去。）',
        en: '**Let go.** Then look for a pitch at which the load really **sinks**. (After every change first turn it up again.)'
      },
      goal: s => s.seen.some(x => x.startsWith('f:')) && s.seen.some(x => x.startsWith('r:')),
      done: {
        de: 'Bis 8 mm hält die Reibung die Last, ab 10 mm rutscht sie. Die Rampe ist dann zu steil: Über 8,5° rutscht hier Stahl auf Stahl. Flache Gewinde halten sich also von selbst. Das heißt **Selbsthemmung**, und ohne sie würde sich jede Schraube wieder lösen.',
        zh: '螺距 8 mm 以内，摩擦力能撑住；10 mm 起就会滑下来。这时坡太陡了：这里钢对钢，超过 8.5° 就打滑。缓的螺纹能自己停住，这叫**自锁**。没有它，每颗螺丝都会自己松开。',
        en: 'Up to 8 mm friction holds the load, from 10 mm on it slips. The ramp is then too steep: above 8.5° steel slides on steel here. So gentle threads hold themselves. This is called **self-locking**, and without it every screw would come loose again.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'heben', p: 4, u: 6, los: true },
      text: {
        de: 'Schrauben können also zwei Dinge: **Kraft verstärken** und **festhalten**.\n\nBeim Festziehen einer Schraube presst das Gewinde die Teile mit Tausenden Newton zusammen. Beim Korkenzieher zieht es sich ins Material. Und in 3D-Druckern und Mikrometern nutzt man etwas anderes: Eine kleine Drehung ergibt eine winzige, sehr genaue Verschiebung.',
        zh: '所以螺旋有两个本领：**把力放大**和**固定住**。\n\n拧紧螺丝时，螺纹以几千牛顿的力把零件压在一起。开瓶器的螺旋会自己钻进软木塞。在 3D 打印机和千分尺里，用的是另一个特点：转动一点点，就得到微小而精确的位移。',
        en: 'So screws can do two things: **amplify force** and **hold fast**.\n\nWhen a screw is tightened, the thread presses the parts together with thousands of newtons. In a corkscrew it pulls itself into the material. And in 3D printers and micrometers something else is used: a small turn gives a tiny, very exact shift.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Schraube hat 1,5 mm Ganghöhe. Wie tief geht sie bei 8 Umdrehungen hinein?',
            zh: '一颗螺丝螺距 1.5 mm。转 8 圈，进去多深？',
            en: 'A screw has a pitch of 1.5 mm. How deep does it go in with 8 turns?'
          },
          options: [{ de: '9,5 mm', zh: '9.5 mm', en: '9.5 mm' }, { de: '12 mm', zh: '12 mm', en: '12 mm' }, { de: '15 mm', zh: '15 mm', en: '15 mm' }],
          answer: 1,
          explain: { de: '8 · 1,5 mm = 12 mm', zh: '8 · 1.5 mm = 12 mm', en: '8 · 1.5 mm = 12 mm' }
        },
        {
          q: {
            de: 'Ohne Reibung gerechnet: Womit hebst du dieselbe Last mit der kleinsten Kraft?',
            zh: '不计摩擦：要用最小的力举起同样的重物，该选……',
            en: 'Calculated without friction: with what do you lift the same load with the least force?'
          },
          options: [
            { de: 'mit kleiner Ganghöhe und langem Hebel', zh: '小螺距、长手柄', en: 'with a small pitch and a long lever' },
            { de: 'mit großer Ganghöhe und langem Hebel', zh: '大螺距、长手柄', en: 'with a large pitch and a long lever' },
            { de: 'mit kleiner Ganghöhe und kurzem Hebel', zh: '小螺距、短手柄', en: 'with a small pitch and a short lever' }
          ],
          answer: 0,
          explain: {
            de: 'Dann legt die Hand für jeden Millimeter den längsten Weg zurück.',
            zh: '这样每升高一毫米，手走的路最长。',
            en: 'Then the hand travels the longest path for every millimetre.'
          }
        },
        {
          q: { de: 'Warum löst sich eine festgezogene Schraube nicht von allein?', zh: '拧紧的螺丝为什么不会自己松开？', en: 'Why does a tightened screw not come loose by itself?' },
          options: [
            { de: 'Weil sie magnetisch ist.', zh: '因为有磁性。', en: 'Because it is magnetic.' },
            { de: 'Weil sie so schwer ist.', zh: '因为它很重。', en: 'Because it is so heavy.' },
            { de: 'Weil das Gewinde flach ist und die Reibung hält.', zh: '因为螺纹很缓，摩擦力撑得住。', en: 'Because the thread is gentle and friction holds.' }
          ],
          answer: 2,
          explain: {
            de: 'Nur bei starkem Rütteln braucht man zusätzlich eine Sicherung.',
            zh: '只有在剧烈振动时，才需要额外的防松措施。',
            en: 'Only under strong shaking is an additional lock needed.'
          }
        }
      ]
    }
  ]
});
