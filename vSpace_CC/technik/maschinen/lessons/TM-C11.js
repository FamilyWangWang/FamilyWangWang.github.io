/* TM-C11 · Die Scheibenbremse: Wie zwei Finger ein Fahrrad anhalten / 碟刹：两根手指怎样刹住自行车 / The disc brake: how two fingers stop a bicycle */
Lab.lesson({
  id: 'TM-C11',
  requires: [{ src: 'sims/scheibe3d.js', module: true }],
  sim: () => Sims.scheibe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kraft', d: 160, F: 40, locked: ['d', 'F'] },
      text: {
        de: 'Zwei Finger bremsen ein ganzes Fahrrad. Dazwischen liegt eine Kette von Verstärkern: Der **Hebel** macht aus 40 N am Griff 200 N am kleinen Kolben. Die **Hydraulik** macht daraus 1000 N an jedem Bremsbelag, denn der Kolben dort hat die fünffache Fläche.\n\nDie Beläge klemmen die Scheibe von beiden Seiten ein. Die Reibungszahl im Modell ist 0,4, also bremst jeder Belag mit 400 N, beide zusammen mit 800 N.',
        zh: '两根手指就能刹住一整辆自行车。中间有一连串的放大：**手柄**把 40 N 变成小活塞上的 200 N；**液压**再把它变成每个刹车片上的 1000 N，因为那里的活塞面积是五倍。\n\n刹车片从两侧夹住刹车盘。模型中的摩擦系数为 0.4，所以每片产生 400 N 的摩擦力，两片共 800 N。',
        en: 'Two fingers brake a whole bicycle. In between lies a chain of amplifiers: the **lever** turns 40 N at the grip into 200 N at the small piston. The **hydraulics** turn this into 1000 N at each brake pad, because the piston there has five times the area.\n\nThe pads clamp the disc from both sides. The coefficient of friction in the model is 0.4, so each pad brakes with 400 N, both together with 800 N.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kraft', d: 200, F: 40, hide: true, locked: ['d', 'F'] },
      text: {
        de: 'Die Beläge greifen immer 10 mm innerhalb des Scheibenrands an. Bei **160 mm** Durchmesser bremst die Straße das Rad mit 160 N. Du baust eine Scheibe mit **200 mm** ein und ziehst gleich stark. Wie groß wird die Bremskraft?',
        zh: '刹车片总是夹在盘边缘以内 10 mm 处。直径 **160 mm** 时，路面对车轮的制动力是 160 N。换上 **200 mm** 的盘，用同样的力捏刹车。制动力变成多大？',
        en: 'The pads always grip 10 mm inside the edge of the disc. With a diameter of **160 mm** the road brakes the wheel with 160 N. You fit a disc of **200 mm** and pull equally hard. How large does the braking force become?'
      },
      options: [
        { de: 'etwa 125 N', zh: '约 125 N', en: 'about 125 N' },
        { de: 'weiterhin 160 N', zh: '仍是 160 N', en: 'still 160 N' },
        { de: 'etwa 206 N', zh: '约 206 N', en: 'about 206 N' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kraft', d: 160, F: 40, reset: true },
      text: {
        de: 'Miss bei 40 N die Scheiben **140 mm** und **200 mm**. Verdopple dann bei 160 mm die Kraft auf **80 N**.',
        zh: '捏力 40 N 时，测 **140 mm** 和 **200 mm** 的盘。再用 160 mm 的盘，把捏力加倍到 **80 N**。',
        en: 'At 40 N measure the discs **140 mm** and **200 mm**. Then at 160 mm double the force to **80 N**.'
      },
      goal: s => ['d:140:40', 'd:200:40', 'd:160:80'].every(x => s.seen.includes(x)),
      done: {
        de: '137 N, 206 N und 320 N. Die Reibung an der Scheibe ist bei 40 N immer 800 N. Aber sie greift an einem längeren oder kürzeren **Hebelarm** an: 60, 70 oder 90 mm.\n\nDas Rad dreht sich nur gleichmäßig langsamer, weil die Straße an 350 mm Radius dagegenhält. Darum gilt: 800 N · 70 mm = 160 N · 350 mm. Die Räder selbst lassen wir hier als leicht gelten.',
        zh: '137 N、206 N 和 320 N。捏力 40 N 时，盘上的摩擦力总是 800 N，但作用的**力臂**不同：60、70 或 90 mm。\n\n路面在 350 mm 的半径处与它对抗，所以有：800 N × 70 mm = 160 N × 350 mm。这里把车轮本身看作很轻。',
        en: '137 N, 206 N and 320 N. The friction at the disc is always 800 N at 40 N. But it acts on a longer or shorter **lever arm**: 60, 70 or 90 mm.\n\nThe road opposes it at a radius of 350 mm. Therefore: 800 N · 70 mm = 160 N · 350 mm. Here we treat the wheels themselves as light.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'luft', b: 6, hide: true, locked: ['b'] },
      text: {
        de: 'In die Leitung ist eine Luftblase von **0,6 cm³** geraten, etwa so groß wie eine dicke Erbse. Der Hebel wird mit 40 N gezogen. Was spürst du?',
        zh: '油管里混进了一个 **0.6 cm³** 的气泡，大约一颗大豌豆那么大。用 40 N 捏刹车，你会感觉到什么？',
        en: 'An air bubble of **0.6 cm³** has got into the hose, about the size of a fat pea. The lever is pulled with 40 N. What do you feel?'
      },
      options: [
        { de: 'Der Hebel lässt sich gar nicht bewegen.', zh: '手柄完全捏不动。', en: 'The lever cannot be moved at all.' },
        { de: 'Der Hebel geht bis zum Lenker, und es bremst kaum.', zh: '手柄一直捏到车把，却几乎刹不住。', en: 'The lever goes right to the handlebar, and it hardly brakes.' },
        {
          de: 'Alles wie immer, denn Luft leitet Druck genauso weiter.',
          zh: '一切如常，因为空气同样传递压强。',
          en: 'Everything as usual, because air passes on pressure just as well.'
        }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'luft', b: 0, reset: true },
      text: { de: 'Vergleiche **0**, **0,2** und **0,6 cm³** Luft.', zh: '比较 **0**、**0.2** 和 **0.6 cm³** 空气。', en: 'Compare **0**, **0.2** and **0.6 cm³** of air.' },
      goal: s => ['b:0', 'b:2', 'b:6'].every(x => s.seen.includes(x)),
      done: {
        de: '19 mm Hebelweg, 31 mm, dann Anschlag bei 50 mm. Flüssigkeit lässt sich fast nicht zusammendrücken, Luft schon: Unter 25 bar Überdruck schrumpft sie auf 1/26.\n\nSolange der Hebel noch Weg hat, merkst du nur ein weiches Gefühl. Bei 0,6 cm³ ist der Weg zu Ende, bevor Druck entsteht: nur 200 N statt 1000 N. Darum wird eine Bremse **entlüftet**.',
        zh: '手柄行程 19 mm、31 mm，然后在 50 mm 处碰到底。液体几乎压不缩，空气却可以：在 25 bar 的表压下，它缩到 1/26。\n\n只要手柄还有行程，你只是觉得手感发软。气泡 0.6 cm³ 时，压强还没建立，行程就用完了：只有 200 N，而不是 1000 N。所以刹车要**排气**。',
        en: '19 mm of lever travel, 31 mm, then the stop at 50 mm. Liquid can hardly be compressed, air can: under 25 bar of overpressure it shrinks to 1/26.\n\nAs long as the lever still has travel you only notice a soft feel. With 0.6 cm³ the travel ends before pressure builds up: only 200 N instead of 1000 N. That is why a brake is **bled**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'warm', v: 72, hide: true, locked: ['v'] },
      text: {
        de: 'Bei einer Vollbremsung aus **36 km/h** wird die Scheibe im Modell um 53 °C heißer. Sie nimmt die ganze Bewegungsenergie auf und kühlt währenddessen nicht ab. Wie viel sind es aus **72 km/h**?',
        zh: '从 **36 km/h** 急刹时，模型中的刹车盘升温 53 °C。它吸收全部动能，期间不散热。从 **72 km/h** 急刹会升温多少？',
        en: 'In an emergency stop from **36 km/h** the disc in the model gets 53 °C hotter. It takes up all the kinetic energy and does not cool down meanwhile. How much is it from **72 km/h**?'
      },
      options: [
        { de: 'etwa 213 °C', zh: '约 213 °C', en: 'about 213 °C' },
        { de: 'etwa 107 °C', zh: '约 107 °C', en: 'about 107 °C' },
        { de: 'etwa 75 °C', zh: '约 75 °C', en: 'about 75 °C' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'warm', v: 18, reset: true },
      text: {
        de: 'Lies die Erwärmung bei **18**, **36** und **72 km/h** ab.',
        zh: '读出 **18**、**36** 和 **72 km/h** 时的升温。',
        en: 'Read off the warming at **18**, **36** and **72 km/h**.'
      },
      goal: s => ['v:18', 'v:36', 'v:72'].every(x => s.seen.includes(x)),
      done: {
        de: '13 °C, 53 °C, 213 °C: Jede Verdopplung des Tempos bringt die **vierfache** Wärme, denn in der Bewegungsenergie steht das Quadrat der Geschwindigkeit.\n\n80 kg bei 20 m/s haben 16 kJ. Eine Scheibe von 150 g braucht nur 75 J je Grad. Die Löcher in der Scheibe sparen Masse und helfen beim Kühlen, doch weniger Stahl wird auch schneller heiß.',
        zh: '13 °C、53 °C、213 °C：速度每加倍，热量就变成**四倍**，因为动能中含有速度的平方。\n\n80 kg 以 20 m/s 运动有 16 kJ 能量。150 g 的盘每升高一度只需 75 J。盘上的孔减轻质量，也帮助散热，但钢少了也热得更快。',
        en: '13 °C, 53 °C, 213 °C: every doubling of the speed brings **four times** the heat, because kinetic energy contains the square of the speed.\n\n80 kg at 20 m/s have 16 kJ. A disc of 150 g needs only 75 J per degree. The holes in the disc save mass and help with cooling, but less steel also heats up faster.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kraft', d: 180, F: 60 },
      text: {
        de: '**Für die Praxis:** Fass nach einer langen Abfahrt nie die Scheibe an, sie kann dich verbrennen. Wird der Hebel plötzlich weich, fahr nicht weiter und lass die Bremse prüfen.\n\nÖl oder Fett an den Belägen senkt die Reibungszahl. Dann hilft auch die beste Hydraulik nicht. Und mehr Bremskraft, als der Reifen auf der Straße übertragen kann, lässt das Rad nur rutschen.',
        zh: '**实际使用：** 长下坡之后，千万不要摸刹车盘，会烫伤。如果手柄突然变软，就不要继续骑，要检查刹车。\n\n刹车片沾上油，摩擦系数就会下降，再好的液压也没用。而且，制动力超过轮胎在路面上能传递的限度时，车轮只会打滑。',
        en: '**In practice:** never touch the disc after a long descent, it can burn you. If the lever suddenly becomes soft, do not ride on and have the brake checked.\n\nOil or grease on the pads lowers the coefficient of friction. Then even the best hydraulics do not help. And more braking force than the tyre can pass on to the road just makes the wheel skid.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Kolben hat 1 cm² Fläche, der andere 6 cm². Am kleinen drückst du mit 100 N. Welche Kraft übt der große aus? (gleiche Höhe, keine Reibung)',
            zh: '一个活塞面积 1 cm²，另一个 6 cm²。在小活塞上施加 100 N。大活塞产生多大的力？（高度相同，无摩擦）',
            en: 'One piston has an area of 1 cm², the other 6 cm². You press on the small one with 100 N. What force does the large one exert? (same height, no friction)'
          },
          options: [{ de: '600 N', zh: '600 N', en: '600 N' }, { de: '100 N', zh: '100 N', en: '100 N' }, { de: '17 N', zh: '17 N', en: '17 N' }],
          answer: 0,
          explain: {
            de: 'Der Druck ist überall gleich, also wächst die Kraft mit der Fläche.',
            zh: '压强处处相同，所以力随面积增大。',
            en: 'The pressure is the same everywhere, so the force grows with the area.'
          }
        },
        {
          q: { de: 'Warum ist Luft in der Bremsleitung gefährlich?', zh: '油管里有空气为什么危险？', en: 'Why is air in the brake hose dangerous?' },
          options: [
            { de: 'Sie brennt.', zh: '它会燃烧。', en: 'It burns.' },
            { de: 'Sie lässt sich zusammendrücken und verbraucht den Hebelweg.', zh: '它能被压缩，把手柄行程用掉了。', en: 'It can be compressed and uses up the lever travel.' },
            { de: 'Sie macht die Flüssigkeit schwerer.', zh: '它使液体变重。', en: 'It makes the liquid heavier.' }
          ],
          answer: 1,
          explain: { de: 'Druck entsteht erst, wenn die Blase klein gedrückt ist.', zh: '气泡被压小之后才建立起压强。', en: 'Pressure only builds up once the bubble has been squeezed small.' }
        },
        {
          q: {
            de: 'Zwei gleiche Räder mit gleicher Reibungskraft an der Scheibe: Bei A greift sie an 60 mm Hebelarm an, bei B an 90 mm. Welches Rad wird an der Straße stärker gebremst? (Räder rutschen nicht)',
            zh: '两个相同的车轮，盘上的摩擦力相同：A 的力臂 60 mm，B 的力臂 90 mm。哪个在路面受到的制动力更大？（车轮不打滑）',
            en: 'Two equal wheels with equal friction force at the disc: in A it acts at a lever arm of 60 mm, in B at 90 mm. Which wheel is braked more strongly at the road? (the wheels do not skid)'
          },
          options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'beide gleich', zh: '一样大', en: 'both the same' }, { de: 'B', zh: 'B', en: 'B' }],
          answer: 2,
          explain: { de: '1,5-facher Hebelarm, 1,5-fache Bremskraft.', zh: '力臂 1.5 倍，制动力 1.5 倍。', en: '1.5 times the lever arm, 1.5 times the braking force.' }
        },
        {
          q: {
            de: 'Ein Auto bremst einmal aus 30 km/h und einmal aus 90 km/h bis zum Stand. Wie viel mehr Wärme entsteht beim zweiten Mal?',
            zh: '一辆汽车一次从 30 km/h 刹停，一次从 90 km/h 刹停。第二次产生的热量是第一次的多少倍？',
            en: 'A car brakes to a stop once from 30 km/h and once from 90 km/h. How much more heat is produced the second time?'
          },
          options: [
            { de: 'dreimal so viel', zh: '3 倍', en: 'three times as much' },
            { de: 'neunmal so viel', zh: '9 倍', en: 'nine times as much' },
            { de: 'sechsmal so viel', zh: '6 倍', en: 'six times as much' }
          ],
          answer: 1,
          explain: { de: 'Dreifaches Tempo, 3 · 3 = 9-fache Energie.', zh: '速度三倍，能量 3 × 3 = 9 倍。', en: 'Three times the speed, 3 · 3 = 9 times the energy.' }
        }
      ]
    }
  ]
});
