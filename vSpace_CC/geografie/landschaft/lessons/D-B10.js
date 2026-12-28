/* D-B10 · Gletscher wachsen und schrumpfen / 冰川的进退 / Glaciers advance and retreat */
Lab.lesson({
  id: 'D-B10',
  requires: [{ src: 'sims/gletscher3d.js', module: true }],
  sim: () => Sims.gletscher3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stein', zeit: 0, hide: true, reset: true, locked: ['zeit'] },
      text: {
        de: 'Ganz oben im Gebirge fällt mehr Schnee, als im Sommer schmilzt. Jahr für Jahr kommt eine Lage dazu. Unter ihrem Gewicht wird der alte Schnee zu Eis. Das Eis beginnt langsam bergab zu fließen: Ein **[[gletscher|Gletscher]]** entsteht.\n\nWeiter unten ist es wärmer, dort schmilzt mehr, als dazukommt. Dazwischen liegt die **[[gleichgewichtslinie|Gleichgewichtslinie]]**.',
        zh: '在高山顶部，冬天下的雪比夏天融化的多。年复一年，一层层加上去，老雪在重压下变成冰。冰开始慢慢向下流动，就形成了**[[gletscher]]**。\n\n往下气温较高，融化的比增加的多。两者之间的分界叫**[[gleichgewichtslinie]]**。',
        en: 'At the very top of the mountains more snow falls than melts in summer. Year after year a layer is added. Under its weight the old snow turns into ice. The ice slowly begins to flow downhill: a **[[gletscher]]** forms.\n\nFurther down it is warmer, and more melts than is added. In between lies the **[[gleichgewichtslinie]]**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stein', zeit: 0, hide: true, locked: ['zeit'] },
      text: {
        de: 'Ein Stein fällt ganz oben auf den Schnee. Was wird in den nächsten 160 Jahren aus ihm?',
        zh: '一块石头落在最上面的雪地上。接下来的 160 年它会怎样？',
        en: 'A stone falls onto the snow at the very top. What becomes of it in the next 160 years?'
      },
      options: [
        { de: 'Er wird eingeschneit und kommt weit unten wieder heraus.', zh: '被雪埋住，在很远的下方重新露出来。', en: 'It is snowed in and comes out again far below.' },
        { de: 'Er bleibt oben liegen.', zh: '一直留在上面。', en: 'It stays at the top.' },
        { de: 'Er rollt auf dem Eis bis ins Tal.', zh: '在冰面上一路滚到山谷。', en: 'It rolls on the ice down to the valley.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stein', zeit: 0, reset: true },
      text: {
        de: 'Verfolge den Stein, bis er an der **Zunge** herausschmilzt. Wo ist er am tiefsten im Eis?',
        zh: '跟踪这块石头，直到它在**冰舌**处融化出来。它在哪里埋得最深？',
        en: 'Follow the stone until it melts out at the **tongue**. Where is it deepest in the ice?'
      },
      goal: s => s.seen.includes('unten') && s.seen.includes('z:80'),
      done: {
        de: 'Oberhalb der Gleichgewichtslinie deckt ihn jedes Jahr neuer Schnee zu, er sinkt tiefer. Unterhalb taut die Oberfläche ab, er kommt ihr wieder näher. In 160 Jahren legt er 7 km zurück, das sind rund 44 m im Jahr. An der Zunge bleibt er liegen und wird Teil der [[moraene]].',
        zh: '在平衡线以上，每年的新雪把它盖住，它越埋越深。在平衡线以下，冰面不断融化，它又离表面越来越近。160 年里它走了 7 km，每年约 44 m。到冰舌处它停下来，成为[[moraene]]的一部分。',
        en: 'Above the equilibrium line new snow covers it every year, and it sinks deeper. Below it the surface melts away, and the stone gets closer to it again. In 160 years it covers 7 km, about 44 m a year. At the tongue it stays behind and becomes part of the [[moraene]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'klima', plus: 0, hide: true, locked: ['plus'] },
      text: {
        de: 'Es wird wärmer, und der Gletscher „zieht sich zurück“. In welche Richtung fließt das Eis dabei?',
        zh: '气候变暖，冰川“后退”。这时冰往哪个方向流？',
        en: 'It gets warmer, and the glacier “retreats”. In which direction does the ice flow while this happens?'
      },
      options: [
        { de: 'bergauf, zurück zum Gipfel', zh: '向上，退回山顶', en: 'uphill, back to the summit' },
        { de: 'gar nicht mehr', zh: '完全不流了', en: 'not at all any more' },
        { de: 'weiter bergab, es schmilzt unten nur schneller', zh: '继续向下，只是下面融化得更快', en: 'still downhill, it just melts faster at the bottom' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'klima', plus: 0, reset: true },
      text: {
        de: 'Bei welcher Erwärmung ist der Gletscher nur noch **halb so lang**? Finde den Wert zwischen +2 und +3 °C und probiere auch −1 °C.',
        zh: '气温升高多少时，冰川长度只剩**一半左右**？在 +2 到 +3 °C 之间找出这个值，再试试 −1 °C。',
        en: 'At what warming is the glacier only about **half as long**? Find the value between +2 and +3 °C and also try −1 °C.'
      },
      goal: s => s.seen.includes('k:2.5') && s.seen.includes('k:-1'),
      done: {
        de: 'Bei +2,5 °C sind von 8 km nur noch gut 4 km übrig. Die Gleichgewichtslinie steigt, also liegt weniger Fläche im Schneegebiet und mehr in der Schmelzzone. Der Gletscher wird kürzer, bis beides wieder zusammenpasst. Zurück bleibt die alte Endmoräne. Bei −1 °C rückt die Zunge vor.',
        zh: '升高 2.5 °C 时，8 km 只剩 4 km 多一点。平衡线上移，积雪区变小，融化区变大。冰川不断缩短，直到两者重新平衡。原来的终碛留在那里。降低 1 °C 时，冰舌就向前推进。',
        en: 'At +2.5 °C only a little over 4 km of the 8 km are left. The equilibrium line rises, so less area lies in the snow zone and more in the melting zone. The glacier gets shorter until both match again. The old end moraine stays behind. At −1 °C the tongue advances.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'klima', plus: 2, locked: ['plus'] },
      text: {
        de: 'Ein Gletscher ist also wie ein Konto: Schnee ist die Einzahlung, Schmelze die Auszahlung. Ist über Jahre mehr weg als dazugekommen, wird er kleiner.\n\nEr reagiert langsam, oft erst nach Jahrzehnten. Selbst wenn es ab heute nicht mehr wärmer würde, schrumpften viele Alpengletscher noch weiter. Seit 1850 haben sie mehr als die Hälfte ihrer Fläche verloren. Im heißen Sommer fehlt ihr Schmelzwasser dann in den Flüssen.',
        zh: '所以冰川就像一个账户：降雪是存款，融化是取款。如果多年都是取的比存的多，它就会变小。\n\n它反应很慢，常常要几十年。就算从今天起不再变暖，许多阿尔卑斯冰川还会继续缩小。自 1850 年以来，它们失去了一半以上的面积。到了炎热的夏天，河流里就会缺少它们的融水。',
        en: 'So a glacier is like an account: snow is the deposit, melting the withdrawal. If more leaves than arrives over the years, it gets smaller.\n\nIt reacts slowly, often only after decades. Even if it stopped getting warmer today, many Alpine glaciers would go on shrinking. Since 1850 they have lost more than half of their area. In hot summers their meltwater will then be missing from the rivers.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was passiert mit einem Gletscher, wenn die Gleichgewichtslinie über den höchsten Punkt des Berges steigt?',
            zh: '如果平衡线升到山的最高点以上，冰川会怎样？',
            en: 'What happens to a glacier when the equilibrium line rises above the highest point of the mountain?'
          },
          options: [
            { de: 'Er wächst schneller.', zh: '长得更快。', en: 'It grows faster.' },
            { de: 'Er verschwindet mit der Zeit ganz.', zh: '慢慢地完全消失。', en: 'It disappears completely in time.' },
            { de: 'Er bleibt gleich groß.', zh: '大小不变。', en: 'It stays the same size.' }
          ],
          answer: 1,
          explain: {
            de: 'Dann schmilzt überall mehr, als dazukommt. Er bekommt keinen Nachschub mehr.',
            zh: '那时到处融化的都比增加的多，再也没有补给。',
            en: 'Then more melts everywhere than is added. There is no supply any more.'
          }
        },
        {
          q: {
            de: 'Ein Gletscher ist jedes Jahr gleich lang. Was bedeutet das?',
            zh: '一条冰川每年长度都一样。这说明什么？',
            en: 'A glacier is the same length every year. What does that mean?'
          },
          options: [
            { de: 'Das Eis steht still.', zh: '冰静止不动。', en: 'The ice is standing still.' },
            { de: 'Es schmilzt nichts.', zh: '什么都没有融化。', en: 'Nothing is melting.' },
            { de: 'An der Zunge schmilzt so viel, wie von oben nachfließt.', zh: '冰舌处融化的冰，和从上面流下来补充的一样多。', en: 'As much melts at the tongue as flows down from above.' }
          ],
          answer: 2,
          explain: { de: 'Das Eis fließt weiter. Nur Gewinn und Verlust sind gleich.', zh: '冰仍在流动，只是收入和支出相等。', en: 'The ice keeps flowing. Only gain and loss are equal.' }
        },
        {
          q: {
            de: 'Weit unterhalb der heutigen Gletscherzunge liegt ein Wall aus Steinen quer im Tal. Was verrät er?',
            zh: '在今天的冰舌下方很远处，山谷里横着一道石堤。它说明了什么？',
            en: 'Far below today’s glacier tongue a wall of stones lies across the valley. What does it tell you?'
          },
          options: [
            { de: 'Der Gletscher reichte früher bis hierher.', zh: '冰川以前到过这里。', en: 'The glacier once reached this far.' },
            { de: 'Hier war einmal ein Vulkan.', zh: '这里曾有火山。', en: 'There was once a volcano here.' },
            { de: 'Der Fluss ist hier bergauf geflossen.', zh: '河水在这里向上流过。', en: 'The river flowed uphill here.' }
          ],
          answer: 0,
          explain: { de: 'Endmoränen markieren alte Grenzen des Eises.', zh: '终碛标出了冰过去的边界。', en: 'End moraines mark old limits of the ice.' }
        }
      ]
    }
  ]
});
