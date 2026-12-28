/* TM-C01 · Das Differential: zwei Räder, zwei Geschwindigkeiten / 差速器：两只轮子，两种速度 / The differential: two wheels, two speeds */
Lab.lesson({
  id: 'TM-C01',
  requires: [{ src: 'sims/diff3d.js', module: true }],
  sim: () => Sims.diff3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kurve', radius: 6, weg: 0, achse: 'starr', reset: true, locked: ['achse', 'radius', 'weg'] },
      text: {
        de: 'Eine Achse mit zwei Rädern fährt durch eine Kurve, von oben gesehen. Die Räder stehen 1,5 m auseinander.\n\nSitzen beide Räder fest auf derselben Stange, müssen sie sich genau gleich oft drehen. Das ist eine **starre Achse**, wie bei einem alten Handwagen.',
        zh: '从上往下看，一根带两只轮子的车轴正驶过弯道。两轮相距 1.5 m。\n\n如果两只轮子固定在同一根杆上，它们就必须转得一样多。这就是**刚性车轴**，老式手推车就是这样。',
        en: 'An axle with two wheels drives round a bend, seen from above. The wheels are 1.5 m apart.\n\nIf both wheels are fixed to the same rod, they have to turn equally often. This is a **rigid axle**, as on an old handcart.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kurve', radius: 6, weg: 0, achse: 'starr', reset: true, locked: ['achse'] },
      text: {
        de: 'Fahre bei **6 m** Radius die ganze Kurve bis 90°. Stelle den Radius dann auf **20 m**. Um wie viel ist der äußere Weg jedes Mal länger?',
        zh: '在半径 **6 m** 时，把整个弯道开到 90°。然后把半径调到 **20 m**。外侧的路每次长多少？',
        en: 'With a radius of **6 m** drive the whole bend to 90°. Then set the radius to **20 m**. How much longer is the outer path each time?'
      },
      goal: s => s.seen.includes('k:starr:6') && s.seen.includes('k:starr:20'),
      done: {
        de: 'Immer **2,36 m**, bei der engen wie bei der weiten Kurve! Es zählt nur der Abstand der Räder und der Winkel. Bei der starren Achse muss ein Reifen diese Strecke rutschen. Das kostet Gummi und macht das Lenken schwer.',
        zh: '总是 **2.36 m**，急弯和缓弯都一样！只和两轮的间距以及转过的角度有关。刚性车轴上，总有一只轮胎得滑过这段距离，既磨轮胎，又难转向。',
        en: 'Always **2.36 m**, on the tight bend as on the wide one! Only the distance between the wheels and the angle count. With the rigid axle one tyre has to slip over this distance. That costs rubber and makes steering hard.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'getriebe', links: 0, hide: true, locked: ['links'] },
      text: {
        de: 'Das **Differential**: Der Motor dreht den goldenen Korb, 10-mal pro Sekunde. Im Korb sitzen grüne Kegelräder, die links und rechts in je ein Rad greifen. Nun hält jemand das **linke Rad fest**. Wie schnell dreht sich das rechte?',
        zh: '**差速器**：发动机让金色的壳每秒转 10 圈。壳里装着绿色的锥齿轮，左右各咬住一个齿轮。现在有人**按住左轮**。右轮转多快？',
        en: 'The **differential**: the engine turns the golden cage 10 times a second. In the cage sit green bevel gears that mesh with one gear on the left and one on the right. Now someone **holds the left wheel fast**. How fast does the right one turn?'
      },
      options: [
        { de: 'gar nicht', zh: '不转', en: 'not at all' },
        { de: 'auch 10-mal pro Sekunde', zh: '也是每秒 10 圈', en: 'also 10 times a second' },
        { de: '20-mal pro Sekunde', zh: '每秒 20 圈', en: '20 times a second' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'getriebe', links: 10, reset: true },
      text: {
        de: 'Beobachte die grünen Räder bei **10**: Geradeausfahrt. Bremse das linke Rad dann auf **8** ab, das ist eine Kurve. Halte es zuletzt ganz an: **0**.',
        zh: '看看转速为 **10** 时的绿色齿轮：这是直行。再把左轮减到 **8**，这是转弯。最后让它完全停下：**0**。',
        en: 'Watch the green gears at **10**: driving straight ahead. Then slow the left wheel down to **8**, that is a bend. Last, stop it completely: **0**.'
      },
      goal: s => s.seen.includes('g:8') && s.seen.includes('g:0'),
      done: {
        de: 'Bei 10 stehen die grünen Räder still und nehmen beide Seiten einfach mit. Bei 8 rollen sie langsam ab: Was links fehlt, kommt rechts dazu, also 12. Links und rechts ergeben zusammen immer 20, das Doppelte vom Korb.',
        zh: '转速 10 时，绿色齿轮自己不转，只是带着两边一起走。转速 8 时，它们慢慢滚动：左边少的，右边补上，所以是 12。左右加起来总是 20，是壳的两倍。',
        en: 'At 10 the green gears stand still and simply take both sides along. At 8 they roll slowly: what is missing on the left is added on the right, so 12. Left and right together always make 20, twice the cage.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eis', gas: 0, sperre: false, hide: true, locked: ['gas', 'sperre'] },
      text: {
        de: 'Winter: Das linke Antriebsrad steht auf Eis, das rechte auf trockenem Asphalt. Dieses Auto hat nur diese eine angetriebene Achse und keine Elektronik. Du gibst Vollgas. Was passiert?',
        zh: '冬天：左驱动轮在冰上，右驱动轮在干燥的柏油路上。这辆车只有这一根驱动轴，也没有电子系统。你把油门踩到底。会怎样？',
        en: 'Winter: the left driving wheel stands on ice, the right one on dry asphalt. This car has only this one driven axle and no electronics. You step on the gas fully. What happens?'
      },
      options: [
        { de: 'Das rechte Rad zieht das Auto weg.', zh: '右轮把车拉走。', en: 'The right wheel pulls the car away.' },
        { de: 'Das linke dreht durch, das Auto bleibt stehen.', zh: '左轮空转，车原地不动。', en: 'The left one spins, the car stays where it is.' },
        { de: 'Beide Räder drehen durch.', zh: '两只轮子都空转。', en: 'Both wheels spin.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'eis', gas: 0, sperre: false, reset: true },
      text: {
        de: 'Gib Vollgas. Schalte dann die **Differentialsperre** ein, die beide Räder fest verbindet, und gib noch einmal Vollgas.',
        zh: '把油门踩到底。然后打开**差速锁**，它把两只轮子固定在一起，再把油门踩到底。',
        en: 'Give full throttle. Then switch on the **differential lock**, which joins both wheels firmly, and give full throttle once more.'
      },
      goal: s => s.seen.includes('e:offen') && s.seen.includes('e:zu'),
      done: {
        de: 'Das Differential verteilt die Drehkraft immer gleich auf beide Seiten. Das Eis lässt nur 100 Nm zu, also bekommt auch die gute Seite nur 100 Nm. Mit der Sperre darf das rechte Rad so viel übertragen, wie der Asphalt hergibt, und das Auto fährt.',
        zh: '差速器总是把转动的力平均分给两边。冰面只承受得住 100 Nm，好的那边也就只得到 100 Nm。锁上以后，右轮能用上柏油路提供的全部抓地力，车就开动了。',
        en: 'The differential always shares the turning force equally between both sides. The ice allows only 100 Nm, so the good side gets only 100 Nm as well. With the lock the right wheel may pass on as much as the asphalt gives, and the car drives.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'getriebe', links: 7 },
      text: {
        de: 'Ohne Rechnen und ohne Elektronik findet das Differential für jede Kurve die richtige Drehzahl, einfach weil jedes Rad so weit rollt, wie die Straße es verlangt.\n\nDie Schwäche auf Eis gleicht man heute so aus: Sensoren merken, dass ein Rad durchdreht, und bremsen genau dieses kurz ab. Dann bekommt das andere wieder mehr Kraft. Traktoren und Geländewagen haben zusätzlich eine Sperre.',
        zh: '不用计算，也不用电子设备，差速器就能为每个弯道找到合适的转速，因为每只轮子都按路面的要求滚动。\n\n冰面上的弱点，如今这样弥补：传感器发现某只轮子空转，就单独把它刹一下，另一只就能得到更多的力。拖拉机和越野车另外还有差速锁。',
        en: 'Without calculating and without electronics the differential finds the right speed for every bend, simply because each wheel rolls as far as the road demands.\n\nToday the weakness on ice is made up for like this: sensors notice that a wheel is spinning and brake just that one briefly. Then the other gets more force again. Tractors and off-road vehicles have a lock in addition.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Korb dreht sich 6-mal pro Sekunde, das linke Rad 4-mal. Wie oft dreht sich das rechte?',
            zh: '壳每秒转 6 圈，左轮每秒转 4 圈。右轮每秒转几圈？',
            en: 'The cage turns 6 times a second, the left wheel 4 times. How often does the right one turn?'
          },
          options: [{ de: '2-mal', zh: '2 圈', en: '2 times' }, { de: '8-mal', zh: '8 圈', en: '8 times' }, { de: '10-mal', zh: '10 圈', en: '10 times' }],
          answer: 1,
          explain: { de: 'Zusammen 2 · 6 = 12, also 12 − 4 = 8.', zh: '合计 2 · 6 = 12，所以 12 − 4 = 8。', en: 'Together 2 · 6 = 12, so 12 − 4 = 8.' }
        },
        {
          q: {
            de: 'Wann drehen sich die Kegelräder im Korb **nicht** um ihre eigene Achse?',
            zh: '什么时候壳里的锥齿轮**不**绕自己的轴转动？',
            en: 'When do the bevel gears in the cage **not** turn about their own axis?'
          },
          options: [
            { de: 'bei Geradeausfahrt', zh: '直行时', en: 'when driving straight ahead' },
            { de: 'in einer engen Kurve', zh: '急转弯时', en: 'in a tight bend' },
            { de: 'wenn ein Rad festgehalten wird', zh: '有一只轮子被按住时', en: 'when one wheel is held fast' }
          ],
          answer: 0,
          explain: { de: 'Dann laufen beide Seiten gleich schnell mit dem Korb.', zh: '这时两边和壳转得一样快。', en: 'Then both sides run at the same speed as the cage.' }
        },
        {
          q: { de: 'Warum sollte die Sperre auf trockener Straße ausgeschaltet sein?', zh: '在干燥的路面上，为什么应该关掉差速锁？', en: 'Why should the lock be switched off on a dry road?' },
          options: [
            { de: 'Weil das Auto sonst zu schnell wird.', zh: '否则车会太快。', en: 'Because the car would otherwise get too fast.' },
            { de: 'Weil sonst nur ein Rad angetrieben wird.', zh: '否则只有一只轮子有动力。', en: 'Because otherwise only one wheel is driven.' },
            { de: 'Weil in Kurven sonst ein Reifen rutschen muss.', zh: '否则转弯时总有一只轮胎要打滑。', en: 'Because otherwise one tyre has to slip in bends.' }
          ],
          answer: 2,
          explain: { de: 'Mit Sperre verhält sich die Achse wie eine starre.', zh: '锁上后，它就和刚性车轴一样。', en: 'With the lock the axle behaves like a rigid one.' }
        }
      ]
    }
  ]
});
