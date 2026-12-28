/* TM-B03 · Das Kugellager: rollen statt reiben / 滚珠轴承：用滚动代替摩擦 / The ball bearing: rolling instead of rubbing */
Lab.lesson({
  id: 'TM-B03',
  requires: [{ src: 'sims/lager3d.js', module: true }],
  sim: () => Sims.lager3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ziehen', art: 'gleiten', zug: false, reset: true, locked: ['art', 'zug'] },
      text: {
        de: 'Eine Kiste mit 100 kg soll durch den Raum. Einfach ziehen? Dann schleift Holz auf Boden, und das kostet viel Kraft.\n\nSchon vor Jahrtausenden legte man schwere Lasten auf **Rundhölzer**. Rollen statt reiben: Diese Idee steckt heute in jedem Fahrrad, jedem Automotor und jeder Waschmaschine.',
        zh: '要把一只 100 kg 的箱子搬到房间另一头。直接拖？木头磨着地面，非常费力。\n\n几千年前，人们就把重物放在**圆木**上。用滚动代替摩擦：今天每辆自行车、每台汽车发动机、每台洗衣机里都用到这个办法。',
        en: 'A crate of 100 kg has to cross the room. Simply pull it? Then wood scrapes over the floor, and that takes a lot of force.\n\nThousands of years ago people already put heavy loads on **round logs**. Rolling instead of rubbing: today this idea is in every bicycle, every car engine and every washing machine.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ziehen', art: 'gleiten', zug: false, reset: true },
      text: {
        de: '**Ziehe** die Kiste dreimal: direkt auf dem Boden, auf Rundhölzern und auf Rädern mit Kugellagern.',
        zh: '把箱子**拉**三次：直接在地上，垫圆木，用装带滚珠轴承的轮子。',
        en: '**Pull** the crate three times: straight on the floor, on round logs and on wheels with ball bearings.'
      },
      goal: s => ['z:gleiten', 'z:rollen', 'z:kugeln'].every(x => s.seen.includes(x)),
      done: {
        de: '400 N, 20 N, 2 N. Auf dem Boden ziehst du so viel, wie 40 kg wiegen. Mit guten Lagern und glattem, hartem Boden genügt die Kraft, mit der du eine Tafel Schokolade und noch eine hältst: 200 g.',
        zh: '400 N、20 N、2 N。在地上拖，要用相当于 40 kg 重物的力。用好轴承，加上平整坚硬的地面，只要托住两块巧克力（200 g）那么大的力就够了。',
        en: '400 N, 20 N, 2 N. On the floor you pull as much as 40 kg weigh. With good bearings and a smooth, hard floor the force with which you hold two bars of chocolate is enough: 200 g.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rollen', weg: 0, hide: true, locked: ['weg'] },
      text: {
        de: 'Ein Brett liegt auf zwei Rundhölzern. Du schiebst das Brett **100 cm** nach vorn, nichts rutscht. Wie weit rollen die Rundhölzer dabei über den Boden?',
        zh: '一块木板放在两根圆木上。你把木板向前推 **100 cm**，没有打滑。圆木在地上滚了多远？',
        en: 'A board lies on two round logs. You push the board **100 cm** forwards, nothing slips. How far do the logs roll over the floor?'
      },
      options: [{ de: 'auch 100 cm', zh: '也是 100 cm', en: 'also 100 cm' }, { de: '50 cm', zh: '50 cm', en: '50 cm' }, { de: '200 cm', zh: '200 cm', en: '200 cm' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rollen', weg: 0, reset: true },
      text: { de: 'Schiebe das Brett bis **100 cm** und beobachte die Rundhölzer.', zh: '把木板推到 **100 cm**，观察圆木。', en: 'Push the board to **100 cm** and watch the logs.' },
      goal: s => s.seen.includes('w:100'),
      done: {
        de: 'Nur 50 cm! Das Holz rollt 50 cm über den Boden, und das Brett rollt noch einmal 50 cm über das Holz. Deshalb musste man beim Transport immer wieder ein Holz von hinten nach vorn tragen. Im Kugellager ist der Weg ein Kreis: Die Kugeln laufen einfach immer weiter.',
        zh: '只有 50 cm！圆木在地上滚了 50 cm，木板又在圆木上滚了 50 cm。所以搬运时总得把后面的圆木搬到前面去。在滚珠轴承里，路是一个圆圈，滚珠可以一直滚下去。',
        en: 'Only 50 cm! The log rolls 50 cm over the floor, and the board rolls another 50 cm over the log. That is why in transport a log had to be carried from the back to the front again and again. In a ball bearing the path is a circle: the balls simply run on and on.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lager', kaefig: 'ohne', hide: true, locked: ['kaefig'] },
      text: {
        de: 'Im Kugellager drehen sich alle Kugeln **gleich herum**. Zwei Nachbarkugeln berühren sich. Wie bewegen sich ihre Oberflächen an der Berührungsstelle?',
        zh: '轴承里所有滚珠都**朝同一方向**转。相邻两颗滚珠碰在一起。接触处两个表面怎样运动？',
        en: 'In a ball bearing all the balls turn **the same way round**. Two neighbouring balls touch. How do their surfaces move at the point of contact?'
      },
      options: [
        { de: 'gegeneinander: Sie reiben', zh: '方向相反：互相摩擦', en: 'against each other: they rub' },
        { de: 'in die gleiche Richtung: Sie rollen ab', zh: '方向相同：彼此滚动', en: 'in the same direction: they roll off each other' },
        { de: 'gar nicht', zh: '不动', en: 'not at all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'lager', kaefig: 'ohne', reset: true },
      text: {
        de: 'Sieh dir die Kugeln **ohne Käfig** an, im Modell und in der Zeichnung. Baue dann den **Käfig** ein.',
        zh: '看看**没有保持架**的滚珠，在模型和图里都看看。然后装上**保持架**。',
        en: 'Look at the balls **without a cage**, in the model and in the drawing. Then fit the **cage**.'
      },
      goal: s => s.seen.includes('k:ohne') && s.seen.includes('k:mit'),
      done: {
        de: 'Dreht sich links die rechte Seite nach unten, geht rechts die linke Seite nach oben: Sie schrubben aneinander. Der **Käfig** hält die Kugeln auf Abstand und verteilt sie gleichmäßig. Der schwarze Punkt zeigt dir, dass jede Kugel wirklich rollt.',
        zh: '左边滚珠的右侧往下走，右边滚珠的左侧就往上走：它们互相刮蹭。**保持架**让滚珠彼此隔开，分布均匀。黑点让你看到每颗滚珠真的在滚动。',
        en: 'If the right side of the left ball goes down, the left side of the right ball goes up: they scrub against each other. The **cage** keeps the balls apart and spreads them evenly. The black dot shows you that every ball is really rolling.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lager', kaefig: 'mit' },
      text: {
        de: 'Ein Kugellager hat vier Teile: **Innenring** auf der Welle, **Außenring** im Gehäuse, **Kugeln** dazwischen und den **Käfig**. Ein wenig Fett schützt vor Rost und vor der letzten Reibung am Käfig.\n\nDie Kugeln sind aus sehr hartem Stahl und auf weniger als einen Tausendstel Millimeter genau rund. Ist nur eine beschädigt, hörst du es: Das Lager brummt.',
        zh: '滚珠轴承有四部分：套在轴上的**内圈**，装在外壳里的**外圈**，中间的**滚珠**和**保持架**。少许润滑脂可以防锈，也减少保持架上最后一点摩擦。\n\n滚珠用很硬的钢制成，圆度误差不到千分之一毫米。只要有一颗损坏，你就听得出来：轴承会嗡嗡响。',
        en: 'A ball bearing has four parts: the **inner ring** on the shaft, the **outer ring** in the housing, the **balls** between them and the **cage**. A little grease protects against rust and against the last bit of friction at the cage.\n\nThe balls are made of very hard steel and are round to within less than a thousandth of a millimetre. If only one is damaged, you hear it: the bearing hums.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Steinblock wird auf Rundhölzern 6 m weit geschoben. Wie weit rollt dabei jedes Holz über den Boden?',
            zh: '一块巨石垫着圆木被推了 6 m。每根圆木在地上滚了多远？',
            en: 'A block of stone is pushed 6 m on round logs. How far does each log roll over the ground?'
          },
          options: [{ de: '6 m', zh: '6 m', en: '6 m' }, { de: '12 m', zh: '12 m', en: '12 m' }, { de: '3 m', zh: '3 m', en: '3 m' }],
          answer: 2,
          explain: { de: 'Immer die Hälfte des Wegs der Last.', zh: '总是重物路程的一半。', en: 'Always half the distance of the load.' }
        },
        {
          q: { de: 'Wozu dient der Käfig?', zh: '保持架有什么用？', en: 'What is the cage for?' },
          options: [
            { de: 'Er hält die Kugeln auf Abstand.', zh: '让滚珠彼此隔开。', en: 'It keeps the balls apart.' },
            { de: 'Er trägt die ganze Last.', zh: '承担全部负载。', en: 'It carries the whole load.' },
            { de: 'Er treibt die Welle an.', zh: '带动轴转动。', en: 'It drives the shaft.' }
          ],
          answer: 0,
          explain: { de: 'Sonst würden sie aneinander reiben.', zh: '否则它们会互相摩擦。', en: 'Otherwise they would rub against each other.' }
        },
        {
          q: { de: 'Warum sind Fahrradbremsen **nicht** mit Kugeln gebaut?', zh: '为什么自行车刹车**不**用滚珠？', en: 'Why are bicycle brakes **not** built with balls?' },
          options: [
            { de: 'Weil Kugeln zu teuer sind.', zh: '因为滚珠太贵。', en: 'Because balls are too expensive.' },
            { de: 'Weil man dort Reibung braucht.', zh: '因为那里需要摩擦。', en: 'Because friction is needed there.' },
            { de: 'Weil Kugeln zu schwer sind.', zh: '因为滚珠太重。', en: 'Because balls are too heavy.' }
          ],
          answer: 1,
          explain: {
            de: 'Reibung ist nicht immer schlecht: Ohne sie könntest du weder bremsen noch gehen.',
            zh: '摩擦并不总是坏事：没有它，你既不能刹车，也不能走路。',
            en: 'Friction is not always bad: without it you could neither brake nor walk.'
          }
        }
      ]
    }
  ]
});
