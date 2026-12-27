/* U-C01 · Wie die Jahreszeiten entstehen / 四季是怎样形成的 / How the seasons come about */
Lab.lesson({
  id: 'U-C01',
  requires: [{ src: 'sims/astro3d.js', module: true }],
  sim: () => Sims.astro3d({ mode: 'season', date: 1, lat: 50, tilt: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, locked: ['date', 'lat', 'tilt'] },
      text: {
        de: 'In einem Jahr umläuft die Erde die Sonne. Ihre Achse ist dabei um **23,4°** gegen die Senkrechte auf der Bahnebene geneigt und zeigt immer in dieselbe Richtung im Raum (zum Polarstern).\n\nDer rote Punkt ist ein Beobachter auf 50° nördlicher Breite (Mitte Deutschlands) zur Mittagszeit. Die gelbe Linie ist der Sonnenstrahl, der ihn trifft. Am 21. Juni ist die Nordhalbkugel zur Sonne hin geneigt.\n\nSonne, Erde und Bahn sind nicht maßstäblich gezeichnet.',
        zh: '地球一年绕太阳公转一周。在这个过程中，地轴相对于垂直于轨道平面的方向倾斜 **23.4°**，并且在空间中始终指向同一个方向（指向北极星）。\n\n红点是北纬 50°（德国中部）一位正午时分的观察者。黄线是照射到他的太阳光线。6月21日，北半球朝太阳倾斜。\n\n太阳、地球和轨道都不是按比例画的。',
        en: 'In one year the Earth goes round the Sun. Its axis is tilted by **23.4°** from the perpendicular to the orbital plane and always points in the same direction in space (towards the Pole Star).\n\nThe red dot is an observer at latitude 50° north (central Germany) at noon. The yellow line is the sunray that reaches them. On 21 June the northern hemisphere is tilted towards the Sun.\n\nSun, Earth and orbit are not drawn to scale.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, hide: true, locked: ['date', 'lat', 'tilt'] },
      text: {
        de: 'Die Erde ist Anfang Januar der Sonne am nächsten (147 Mio. km) und Anfang Juli am weitesten entfernt (152 Mio. km). Was ist also die Hauptursache der Jahreszeiten?',
        zh: '地球在一月初离太阳最近（1.47 亿千米），七月初离太阳最远（1.52 亿千米）。那么，四季形成的主要原因是什么？',
        en: 'The Earth is closest to the Sun in early January (147 million km) and farthest in early July (152 million km). So what is the main cause of the seasons?'
      },
      options: [
        { de: 'Die Neigung der Erdachse', zh: '地轴的倾斜', en: 'The tilt of the Earth\'s axis' },
        { de: 'Der wechselnde Abstand zur Sonne', zh: '与太阳距离的变化', en: 'The changing distance from the Sun' },
        { de: 'Die Sonne strahlt im Sommer stärker.', zh: '太阳在夏天辐射更强。', en: 'The Sun shines more strongly in summer.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, reset: true, locked: ['lat'] },
      text: {
        de: 'Schalte die Achsneigung aus und vergleiche dann den 21. Juni mit dem 21. Dezember.',
        zh: '关掉地轴倾斜，然后比较 6月21日和 12月21日。',
        en: 'Switch off the axis tilt and then compare 21 June with 21 December.'
      },
      goal: s => s.seen.includes('s:1:50:0') && s.seen.includes('s:3:50:0'),
      done: {
        de: 'Ohne Neigung stünde die Sonne mittags an jedem Tag des Jahres 40° hoch, und jeder Tag wäre 12 Stunden lang: Es gäbe keine Jahreszeiten. Die Abstandsänderung (rund 3 %) spielt kaum eine Rolle; im Nordwinter ist die Erde sogar näher an der Sonne.',
        zh: '如果没有倾斜，一年中每天正午的太阳高度都是 40°，每天都是 12 小时：就不会有四季。距离的变化（约 3 %）几乎不起作用；北半球冬天时地球离太阳反而更近。',
        en: 'Without tilt the noon Sun would be 40° high on every day of the year, and every day would last 12 hours: there would be no seasons. The change in distance (about 3 %) hardly matters; in the northern winter the Earth is even closer to the Sun.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, locked: ['date', 'lat', 'tilt'] },
      text: {
        de: 'Die Neigung wirkt auf zwei Arten:\n\n1. **Mittagshöhe**: Die Sonne steht im Lauf des Jahres über einem Breitengrad δ zwischen +23,4° (21. Juni, nördlicher Wendekreis) und −23,4° (21. Dezember). Nördlich des Wendekreises (φ > 23,4° N) gilt mittags h = 90° − φ + δ. In 50° N: Juni 63,4°, Dezember 16,6°.\n2. **Tageslänge**: Im Sommer ist ein größerer Teil des Breitenkreises beleuchtet: in 50° N gut 16 Stunden.\n\nSteile Strahlen konzentrieren die Energie auf eine kleine Fläche: Pro m² Boden kommt die Leistung ∝ sin h an. sin 63,4° / sin 16,6° ≈ 3. Im Sommer bekommt also jeder Quadratmeter mittags etwa dreimal so viel Sonnenleistung, und das länger.',
        zh: '倾斜通过两种方式起作用：\n\n1. **正午高度**：一年中太阳直射的纬度 δ 在 +23.4°（6月21日，北回归线）和 −23.4°（12月21日）之间变化。在北回归线以北（φ > 23.4°），正午 h = 90° − φ + δ。在北纬 50°：六月 63.4°，十二月 16.6°。\n2. **白昼长度**：夏天纬线圈被照亮的部分更大：北纬 50° 处有 16 小时多。\n\n斜度大的光线把能量集中在较小的面积上：每平方米地面接收的功率 ∝ sin h。sin 63.4° / sin 16.6° ≈ 3。所以夏天正午每平方米得到的太阳功率约为冬天的三倍，而且照射时间更长。',
        en: 'The tilt acts in two ways:\n\n1. **Noon altitude**: over the year the Sun stands above a latitude δ between +23.4° (21 June, Tropic of Cancer) and −23.4° (21 December). North of the Tropic of Cancer (φ > 23.4° N), at noon h = 90° − φ + δ. At 50° N: June 63.4°, December 16.6°.\n2. **Day length**: in summer a larger part of the circle of latitude is lit: at 50° N a good 16 hours.\n\nSteep rays concentrate the energy on a small area: the power per m² of ground is ∝ sin h. sin 63.4° / sin 16.6° ≈ 3. In summer each square metre gets about three times as much solar power at noon, and for longer.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, hide: true, locked: ['date', 'lat', 'tilt'] },
      text: {
        de: 'Wie lang ist der Tag in 50° N am 21. Dezember ungefähr?',
        zh: '12月21日，北纬 50° 处的白昼大约有多长？',
        en: 'About how long is the day at 50° N on 21 December?'
      },
      options: [
        { de: 'Etwa 8 Stunden', zh: '约 8 小时', en: 'About 8 hours' },
        { de: 'Etwa 12 Stunden', zh: '约 12 小时', en: 'About 12 hours' },
        { de: 'Etwa 4 Stunden', zh: '约 4 小时', en: 'About 4 hours' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, reset: true, locked: ['lat', 'tilt'] },
      text: {
        de: 'Überprüfe: Stelle den 21. Dezember ein.',
        zh: '检验一下：调到 12月21日。',
        en: 'Check: set 21 December.'
      },
      goal: s => s.seen.includes('s:3:50:1'),
      done: {
        de: '7 h 51 min, genau 24 h minus die Juni-Tageslänge 16 h 9 min: Der Breitenkreis ist im Dezember gerade so weit im Dunkeln wie im Juni im Hellen. Die Mittagssonne steht nur 16,6° hoch. (Ohne Lichtbrechung in der Luft gerechnet; die echte Tageslänge ist einige Minuten länger.)',
        zh: '7 小时 51 分，正好是 24 小时减去六月的白昼长度 16 小时 9 分：十二月纬线圈处在黑暗中的部分，恰好与六月处在光亮中的部分一样多。正午太阳只有 16.6° 高。（未考虑大气折射；实际白昼要长几分钟。）',
        en: '7 h 51 min, exactly 24 h minus the June day length 16 h 9 min: in December the circle of latitude is as much in the dark as it is in the light in June. The noon Sun is only 16.6° high. (Calculated without refraction in the air; the real day is a few minutes longer.)'
      }
    },
    {
      type: 'task',
      sim: { mode: 'season', date: 1, lat: 50, tilt: true, reset: true, locked: ['tilt'] },
      text: {
        de: 'Finde einen Ort und ein Datum mit **Polarnacht**: Die Sonne geht den ganzen Tag nicht auf.',
        zh: '找出出现**极夜**的地点和日期：太阳整天都不升起。',
        en: 'Find a place and a date with **polar night**: the Sun does not rise all day.'
      },
      goal: s => s.seen.includes('s:3:70:1'),
      done: {
        de: 'In 70° N am 21. Dezember: Die Mittagssonne bliebe 3,4° unter dem Horizont. Im Juni herrscht dort dagegen Polartag (Mitternachtssonne). Beides gibt es nördlich des **Polarkreises** bei 90° − 23,4° = 66,6°.',
        zh: '北纬 70°，12月21日：正午太阳仍在地平线以下 3.4°。而在六月，那里是极昼（午夜太阳）。在 90° − 23.4° = 66.6° 的**北极圈**以北，两者都会出现。',
        en: 'At 70° N on 21 December: the noon Sun stays 3.4° below the horizon. In June, by contrast, there is polar day (midnight sun). Both occur north of the **Arctic Circle** at 90° − 23.4° = 66.6°.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'season', date: 0, lat: 50, tilt: true, hide: true, locked: ['date', 'lat', 'tilt'] },
      text: {
        de: 'Wie ändert sich die Tageslänge am **Äquator** im Lauf des Jahres?',
        zh: '一年中，**赤道**上的白昼长度怎样变化？',
        en: 'How does the day length at the **equator** change over the year?'
      },
      options: [
        { de: 'Gar nicht: immer 12 Stunden', zh: '不变：总是 12 小时', en: 'Not at all: always 12 hours' },
        { de: 'Im Juni länger, im Dezember kürzer', zh: '六月长，十二月短', en: 'Longer in June, shorter in December' },
        { de: 'Im Juni Polartag, im Dezember Polarnacht', zh: '六月极昼，十二月极夜', en: 'Polar day in June, polar night in December' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'season', date: 0, lat: 50, tilt: true, reset: true, locked: ['tilt'] },
      text: {
        de: 'Überprüfe: Stelle 0° ein und vergleiche den 21. Juni mit dem 21. Dezember.',
        zh: '检验一下：调到 0°，比较 6月21日和 12月21日。',
        en: 'Check: set 0° and compare 21 June with 21 December.'
      },
      goal: s => s.seen.includes('s:1:0:1') && s.seen.includes('s:3:0:1'),
      done: {
        de: 'Immer 12 Stunden: Die Grenze zwischen Tag und Nacht halbiert den Äquator stets. Die Mittagssonne steht im Juni 66,6° hoch im **Norden**, im Dezember 66,6° hoch im Süden und zur Tagundnachtgleiche genau im Zenit. Große Temperaturunterschiede über das Jahr gibt es dort nicht.',
        zh: '总是 12 小时：昼夜分界线始终把赤道平分。正午太阳在六月位于**北方** 66.6° 高处，十二月位于南方 66.6° 高处，春分、秋分时正好在天顶。那里一年中没有很大的温差。',
        en: 'Always 12 hours: the day–night boundary always cuts the equator in half. The noon Sun is 66.6° high in the **north** in June, 66.6° high in the south in December and exactly at the zenith at the equinoxes. There are no large temperature differences over the year there.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie hoch steht die Mittagssonne am 21. Juni in 40° N?', zh: '6月21日，北纬 40° 处正午太阳有多高？', en: 'How high is the noon Sun on 21 June at 40° N?' },
          options: [{ de: '73,4°', zh: '73.4°', en: '73.4°' }, { de: '50°', zh: '50°', en: '50°' }, { de: '26,6°', zh: '26.6°', en: '26.6°' }],
          answer: 0,
          explain: { de: 'h = 90° − 40° + 23,4° = 73,4°.', zh: 'h = 90° − 40° + 23.4° = 73.4°。', en: 'h = 90° − 40° + 23.4° = 73.4°.' }
        },
        {
          q: { de: 'Wann ist auf der Südhalbkugel Sommer?', zh: '南半球什么时候是夏天？', en: 'When is it summer in the southern hemisphere?' },
          options: [{ de: 'Um den Dezember', zh: '十二月前后', en: 'Around December' }, { de: 'Um den Juni', zh: '六月前后', en: 'Around June' }, { de: 'Gleichzeitig mit der Nordhalbkugel', zh: '与北半球同时', en: 'At the same time as the northern hemisphere' }],
          answer: 0,
          explain: { de: 'Im Dezember ist die Südhalbkugel zur Sonne geneigt.', zh: '十二月时南半球朝太阳倾斜。', en: 'In December the southern hemisphere is tilted towards the Sun.' }
        },
        {
          q: { de: 'Auf welchem Breitengrad liegt der Polarkreis?', zh: '北极圈位于哪个纬度？', en: 'At what latitude is the Arctic Circle?' },
          options: [{ de: '66,6° N', zh: '北纬 66.6°', en: '66.6° N' }, { de: '23,4° N', zh: '北纬 23.4°', en: '23.4° N' }, { de: '90° N', zh: '北纬 90°', en: '90° N' }],
          answer: 0,
          explain: { de: '90° − 23,4°. Nördlich davon gibt es mindestens einen Tag Polartag und einen Tag Polarnacht im Jahr.', zh: '90° − 23.4°。在它以北，每年至少有一天极昼和一天极夜。', en: '90° − 23.4°. North of it there is at least one day of polar day and one of polar night each year.' }
        },
        {
          q: { de: 'Warum wärmt die Wintersonne weniger, obwohl sie gleich hell ist?', zh: '冬天的太阳同样明亮，为什么不那么暖和？', en: 'Why does the winter Sun warm less, although it is just as bright?' },
          options: [{ de: 'Die flachen Strahlen verteilen sich auf eine größere Fläche, und der Tag ist kürzer.', zh: '斜射的光线分布在更大的面积上，而且白天更短。', en: 'The shallow rays spread over a larger area, and the day is shorter.' }, { de: 'Die Erde ist im Winter weiter von der Sonne entfernt.', zh: '冬天地球离太阳更远。', en: 'The Earth is farther from the Sun in winter.' }, { de: 'Die Sonne ist im Winter kälter.', zh: '太阳在冬天更冷。', en: 'The Sun is colder in winter.' }],
          answer: 0,
          explain: { de: 'Leistung pro m² ∝ sin h, dazu weniger Sonnenstunden. Der Abstand ist im Nordwinter sogar etwas kleiner.', zh: '每平方米功率 ∝ sin h，而且日照时间更短。北半球冬天时距离反而稍小。', en: 'Power per m² ∝ sin h, plus fewer hours of sun. In the northern winter the distance is even a little smaller.' }
        }
      ]
    }
  ]
});
