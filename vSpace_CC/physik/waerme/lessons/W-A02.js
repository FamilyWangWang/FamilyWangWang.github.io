/* W-A02 · Das Thermometer / 温度计 / The thermometer */
Lab.lesson({
  id: 'W-A02',
  requires: ['sims/thermo.js', { src: 'sims/thermo3d.js', module: true }],
  sim: () => Sims.thermo3d({ mode: 'calib', bath: 'tap' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'calib', bath: 'tap', baths: ['ice', 'boil'], marked: false, records: [], locked: ['mode', 'bath', 'record'] },
      text: {
        de: 'In einem Flüssigkeitsthermometer steckt eine rot gefärbte Flüssigkeit in einem dünnen Glasröhrchen. (Hier ist es eine, die erst weit über 100 °C siedet.) Wird sie wärmer, dehnt sie sich aus und steigt im Röhrchen nach oben.\n\nDieses Thermometer hat noch **keine Skala**. Daneben steht ein Lineal, mit dem du die Länge der roten Säule in Millimetern ablesen kannst. Wir geben ihm eine Skala – wir **eichen** es.',
        zh: '液体温度计里，一根细玻璃管中装着染成红色的液体（这里用的液体要远高于 100 °C 才会沸腾）。液体变热时会膨胀，在管中升高。\n\n这支温度计还**没有刻度**。旁边有一把尺子，可以读出红色液柱的长度（毫米）。我们来给它标上刻度——这叫做**校准**（标定）。',
        en: 'A liquid thermometer contains a red-coloured liquid in a thin glass tube. (Here it is one that boils only far above 100 °C.) When it gets warmer it expands and rises in the tube.\n\nThis thermometer has **no scale** yet. Beside it stands a ruler on which you can read the length of the red column in millimetres. We are going to give it a scale – to **calibrate** it.'
      }
    },
    {
      type: 'task',
      sim: { bath: 'ice', locked: ['mode'] },
      text: {
        de: 'Die Celsius-Skala (nach Anders Celsius) hat zwei **Fixpunkte**: schmelzendes Eis (**0 °C**) und siedendes Wasser bei normalem Luftdruck (**100 °C**). Stecke das Thermometer in **Eiswasser** und in **siedendes Wasser** (Klick auf das Gefäß) und trage jedes Mal die Länge der Säule ein.',
        zh: '摄氏温标（以摄尔修斯命名）有两个**定点**：正在熔化的冰（**0 °C**）和标准大气压下沸腾的水（**100 °C**）。把温度计分别插入**冰水混合物**和**沸水**中（点击容器），每次都记录液柱的长度。',
        en: 'The Celsius scale (named after Anders Celsius) has two **fixed points**: melting ice (**0 °C**) and water boiling at normal air pressure (**100 °C**). Put the thermometer into **ice water** and into **boiling water** (click the vessel) and record the length of the column each time.'
      },
      goal: s => ['ice', 'boil'].every(b => s.records.some(r => r.bath === b)),
      done: {
        de: 'Eiswasser: **20 mm**, siedendes Wasser: **170 mm**. Zwischen 0 °C und 100 °C liegen also 150 mm. Teilt man diese Strecke in 100 gleiche Teile, ist jeder Teil 1,5 mm lang – das ist **1 Grad Celsius**.',
        zh: '冰水：**20 mm**，沸水：**170 mm**。所以 0 °C 到 100 °C 之间相差 150 mm。把这一段分成 100 等份，每份长 1.5 mm——这就是 **1 摄氏度**。',
        en: 'Ice water: **20 mm**, boiling water: **170 mm**. So 150 mm lie between 0 °C and 100 °C. Dividing this distance into 100 equal parts, each part is 1.5 mm long – that is **1 degree Celsius**.'
      }
    },
    {
      type: 'predict',
      sim: { bath: 'tap', baths: ['ice', 'tap', 'boil'], locked: ['mode', 'bath', 'record'] },
      text: {
        de: 'Im Leitungswasser ist die Säule **47 mm** lang. Welche Temperatur hat das Wasser? (Tipp: 47 mm − 20 mm = 27 mm; 1,5 mm entsprechen 1 °C.)',
        zh: '在自来水中，液柱长 **47 mm**。水温是多少？（提示：47 mm − 20 mm = 27 mm；1.5 mm 对应 1 °C。）',
        en: 'In tap water the column is **47 mm** long. What is the water temperature? (Hint: 47 mm − 20 mm = 27 mm; 1.5 mm stands for 1 °C.)'
      },
      options: [
        { de: '18 °C', zh: '18 °C', en: '18 °C' },
        { de: '27 °C', zh: '27 °C', en: '27 °C' },
        { de: '47 °C', zh: '47 °C', en: '47 °C' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { marked: true, baths: ['ice', 'tap', 'body', 'tea', 'boil'], locked: ['mode'] },
      text: {
        de: 'Jetzt hat das Thermometer seine Skala (rot). Miss das **Leitungswasser**, das **körperwarme Wasser** und den **Tee** und trage die Werte ein.',
        zh: '现在温度计有了刻度（红色）。测量**自来水**、**与体温相同的水**和**热茶**，并记录数据。',
        en: 'Now the thermometer has its scale (red). Measure the **tap water**, the **body-warm water** and the **tea** and record the values.'
      },
      goal: s => ['tap', 'body', 'tea'].every(b => s.records.some(r => r.bath === b)),
      done: {
        de: 'Leitungswasser 47 mm = **18 °C**, körperwarmes Wasser 75,5 mm = **37 °C**, Tee 113 mm = **62 °C**. Mit der Skala kann man sofort ablesen, ohne zu rechnen.',
        zh: '自来水 47 mm = **18 °C**，与体温相同的水 75.5 mm = **37 °C**，热茶 113 mm = **62 °C**。有了刻度，就可以直接读数，不用计算了。',
        en: 'Tap water 47 mm = **18 °C**, body-warm water 75.5 mm = **37 °C**, tea 113 mm = **62 °C**. With the scale you read it off directly, without calculating.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Thermometer im Alltag**\n\n<ul><li>Flüssigkeitsthermometer (Alkohol, früher Quecksilber): Zimmer, Außenluft, Labor.</li><li>Fieberthermometer: nur 35 °C bis 42 °C, dafür sehr fein unterteilt.</li><li>Digitalthermometer: ein elektrischer Fühler, die Zahl erscheint auf einer Anzeige.</li><li>Bimetallthermometer: ein Zeiger, der von einem sich biegenden Metallstreifen bewegt wird (z. B. im Backofen).</li></ul>\n\nIn den USA benutzt man die Fahrenheit-Skala: 0 °C = 32 °F, 100 °C = 212 °F.',
        zh: '**生活中的温度计**\n\n<ul><li>液体温度计（酒精，过去用水银）：测室温、气温、实验室用。</li><li>体温计：只测 35 °C 到 42 °C，但刻度很细。</li><li>数字温度计：用电子探头，数字显示在屏幕上。</li><li>双金属温度计：一条会弯曲的金属片带动指针（例如烤箱里）。</li></ul>\n\n美国使用华氏温标：0 °C = 32 °F，100 °C = 212 °F。',
        en: '**Thermometers in everyday life**\n\n<ul><li>Liquid thermometers (alcohol, formerly mercury): rooms, outdoor air, the lab.</li><li>Clinical thermometer: only 35 °C to 42 °C, but very finely divided.</li><li>Digital thermometer: an electrical sensor, the number appears on a display.</li><li>Bimetal thermometer: a pointer moved by a bending metal strip (e.g. in an oven).</li></ul>\n\nIn the USA the Fahrenheit scale is used: 0 °C = 32 °F, 100 °C = 212 °F.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Im Flüssigkeitsthermometer dehnt sich die Flüssigkeit beim Erwärmen aus und steigt.</li><li>Celsius-Skala: Fixpunkte schmelzendes Eis (0 °C) und siedendes Wasser (100 °C), dazwischen 100 gleiche Teile.</li><li>Die [[temperatur]] gibt man in °C an.</li></ul>',
        zh: '**小结**\n\n<ul><li>液体温度计中的液体受热膨胀，液柱升高。</li><li>摄氏温标：定点是正在熔化的冰（0 °C）和沸腾的水（100 °C），中间分成 100 等份。</li><li>[[temperatur]]的单位是 °C。</li></ul>',
        en: '**Summary**\n\n<ul><li>In a liquid thermometer the liquid expands when warmed and rises.</li><li>Celsius scale: fixed points melting ice (0 °C) and boiling water (100 °C), with 100 equal parts in between.</li><li>The [[temperatur]] is given in °C.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche beiden Fixpunkte hat die Celsius-Skala?', zh: '摄氏温标的两个定点是什么？', en: 'Which two fixed points does the Celsius scale have?' },
          options: [{ de: 'Schmelzendes Eis und siedendes Wasser', zh: '正在熔化的冰和沸腾的水', en: 'Melting ice and boiling water' }, { de: 'Körpertemperatur und Zimmertemperatur', zh: '体温和室温', en: 'Body temperature and room temperature' }, { de: 'Kühlschrank und Backofen', zh: '冰箱和烤箱', en: 'Fridge and oven' }],
          answer: 0,
          explain: { de: 'Schmelzendes Eis (0 °C) und siedendes Wasser bei normalem Luftdruck (100 °C) – beide lassen sich überall genau herstellen. Dazwischen teilt man in 100 gleiche Teile.', zh: '正在熔化的冰（0 °C）和标准大气压下沸腾的水（100 °C）——这两个状态在任何地方都能准确再现。两者之间分成 100 等份。', en: 'Melting ice (0 °C) and water boiling at normal air pressure (100 °C) – both can be reproduced exactly anywhere. The range between them is divided into 100 equal parts.' }
        },
        {
          q: { de: 'Warum steigt die Flüssigkeit im Thermometer, wenn es wärmer wird?', zh: '温度升高时，温度计中的液柱为什么会上升？', en: 'Why does the liquid in a thermometer rise when it gets warmer?' },
          options: [{ de: 'Sie dehnt sich beim Erwärmen aus.', zh: '液体受热膨胀。', en: 'It expands when warmed.' }, { de: 'Sie wird leichter und schwimmt nach oben.', zh: '液体变轻浮上去了。', en: 'It gets lighter and floats up.' }, { de: 'Das Glas zieht sich zusammen.', zh: '玻璃收缩了。', en: 'The glass shrinks.' }],
          answer: 0,
          explain: { de: 'Die Flüssigkeit dehnt sich beim Erwärmen aus. Weil das dünne Steigrohr nur wenig Platz hat, wird schon eine kleine Volumenänderung zu einem deutlichen Anstieg. Das Glas dehnt sich dabei kaum.', zh: '液体受热会膨胀。细管里空间很小，所以很小的体积变化就会使液柱明显上升。玻璃本身几乎不膨胀。', en: 'The liquid expands when it is heated. Because the thin tube has very little room, even a small change in volume becomes a clear rise. The glass hardly expands at all.' }
        },
        {
          q: { de: 'Ein Fieberthermometer zeigt 39,2 °C. Hat die Person Fieber?', zh: '体温计显示 39.2 °C。这个人发烧了吗？', en: 'A clinical thermometer shows 39.2 °C. Does the person have a fever?' },
          options: [{ de: 'Ja (normal sind etwa 37 °C)', zh: '发烧了（正常体温约 37 °C）', en: 'Yes (normal is about 37 °C)' }, { de: 'Nein', zh: '没有', en: 'No' }],
          answer: 0,
          explain: { de: 'Die normale Körpertemperatur liegt bei etwa 37 °C. Ab etwa 38 °C spricht man von Fieber – 39,2 °C ist deutlich darüber.', zh: '正常体温约为 37 °C。大约 38 °C 以上就算发烧——39.2 °C 明显高于这个值。', en: 'Normal body temperature is about 37 °C. From about 38 °C we speak of a fever – 39.2 °C is well above that.' }
        }
      ]
    }
  ]
});
