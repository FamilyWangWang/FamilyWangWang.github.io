/* GM-B04 · Wie eine Stadt wächst / 城市怎样长大 / How a city grows */
Lab.lesson({
  id: 'GM-B04',
  requires: [{ src: 'sims/stadtbau3d.js', module: true }],
  sim: () => Sims.stadtbau3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zeit', epoche: 0, reset: true, locked: ['epoche'] },
      text: {
        de: 'Eine deutsche Stadt um 1400. Hinter der Mauer drängen sich Häuser, Werkstätten und Ställe um Kirche und Markt. Draußen liegen die Felder.\n\nWarum so eng? Die Mauer schützt, aber sie ist teuer. Und jeder Weg wird zu Fuß gemacht.',
        zh: '1400 年前后的一座德国城市。城墙里，房屋、作坊和牲口棚挤在教堂和集市周围，外面是农田。\n\n为什么这么挤？城墙能保护人，可是造价很高。而且去哪里都得靠走路。',
        en: 'A German town around 1400. Behind the wall houses, workshops and stables crowd around the church and the market. Outside are the fields.\n\nWhy so cramped? The wall protects, but it is expensive. And every journey is made on foot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', epoche: 1, hide: true, locked: ['epoche'] },
      text: {
        de: 'Von 1400 bis 1750 vergehen 350 Jahre. Wie stark wächst unsere Modellstadt in dieser Zeit?',
        zh: '从 1400 年到 1750 年过了 350 年。我们的模型城市在这段时间增长多少？',
        en: 'From 1400 to 1750, 350 years go by. How much does our model city grow in that time?'
      },
      options: [
        { de: 'Sie wird zehnmal so groß.', zh: '变成十倍。', en: 'It becomes ten times as large.' },
        { de: 'Sie wächst kaum.', zh: '几乎没怎么增长。', en: 'It hardly grows.' },
        { de: 'Sie verschwindet.', zh: '消失了。', en: 'It disappears.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeit', epoche: 0, reset: true },
      text: {
        de: 'Geh durch die Zeit bis **heute**. Zwischen welchen beiden Zeitpunkten wächst die Stadt um das **Fünfzehnfache**?',
        zh: '沿着时间走到**今天**。在哪两个时间点之间，城市增长到**十五倍**？',
        en: 'Go through time until **today**. Between which two points in time does the city grow to **fifteen times** its size?'
      },
      goal: s => [1, 2, 3, 4].every(e => s.seen.includes('z:' + e)),
      done: {
        de: 'Zwischen 1750 und 1900: von 8000 auf 120 000 Menschen. Fabriken brauchten Arbeiter, die Eisenbahn brachte Kohle und Essen, sauberes Wasser und Kanäle hielten Seuchen fern. Die Mauer stand im Weg und wurde abgerissen. In vielen Städten liegt dort heute eine Ringstraße oder ein Park.',
        zh: '在 1750 到 1900 年之间：从 8000 人增加到 120 000 人。工厂需要工人，铁路运来煤和食物，干净的水和下水道挡住了瘟疫。城墙碍事，被拆掉了。如今在许多城市，那里是环形路或公园。',
        en: 'Between 1750 and 1900: from 8000 to 120,000 people. Factories needed workers, the railway brought coal and food, clean water and sewers kept epidemics away. The wall was in the way and was torn down. In many cities there is a ring road or a park there today.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dichte', form: 'h', hide: true, locked: ['form'] },
      text: {
        de: '10 000 Menschen brauchen Wohnungen. Zwischen Hochhäusern muss Abstand bleiben, damit Licht hineinkommt. Was braucht **am wenigsten** Land?',
        zh: '要给 10 000 人建住房。高楼之间必须留出间距，好让阳光照进来。哪种方式占地**最少**？',
        en: '10,000 people need homes. There must be space between tower blocks so that light gets in. What needs the **least** land?'
      },
      options: [
        { de: 'Häuserblocks mit fünf Stockwerken', zh: '五层的围合式街区', en: 'city blocks with five storeys' },
        { de: 'Hochhäuser im Grünen', zh: '绿地中的高楼', en: 'towers in green space' },
        { de: 'Einfamilienhäuser', zh: '独栋住宅', en: 'detached houses' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'dichte', form: 'e', reset: true },
      text: { de: 'Vergleiche alle vier Wohnformen.', zh: '比较全部四种居住方式。', en: 'Compare all four kinds of housing.' },
      goal: s => ['e', 'r', 'h', 'b'].every(f => s.seen.includes('d:' + f)),
      done: {
        de: 'Häuserblocks kommen mit 40 Hektar aus, Hochhäuser im Grünen brauchen 50, Reihenhäuser 100 und Einfamilienhäuser 250. Der alte Häuserblock ist so sparsam, weil Wand an Wand gebaut wird und der Hof in der Mitte Licht gibt. Dafür hat jeder weniger eigenes Grün.',
        zh: '围合式街区只要 40 公顷，绿地高楼要 50，联排住宅 100，独栋住宅 250。老式街区这么省地，是因为房子墙挨着墙，中间的院子又能采光。代价是每个人自己的绿地较少。',
        en: 'City blocks manage with 40 hectares, towers in green space need 50, terraced houses 100 and detached houses 250. The old city block is so economical because it is built wall to wall and the courtyard in the middle gives light. In return everyone has less green space of their own.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zeit', epoche: 2, reset: true },
      text: {
        de: 'Vergleiche **1900** und **1970** noch einmal. Die Einwohnerzahl hat sich gut verdoppelt. Was ist mit der bebauten Fläche geschehen?',
        zh: '再比较一次 **1900** 年和 **1970** 年。人口增加了一倍多。建成区的面积发生了什么？',
        en: 'Compare **1900** and **1970** once more. The population has slightly more than doubled. What has happened to the built-up area?'
      },
      goal: s => s.seen.includes('z:2') && s.seen.includes('z:3'),
      done: {
        de: 'Sie ist viel stärker gewachsen. Mit dem Auto konnte man weit draußen wohnen und trotzdem im Zentrum arbeiten. So fraßen sich Vororte in die Landschaft. Das nennt man **Zersiedelung**. Die Folgen: lange Wege, Staus und mehr Straßen, Leitungen und Rohre für jeden Einzelnen.',
        zh: '面积增长得多得多。有了汽车，人们可以住在很远的郊外，仍在市中心上班。郊区就这样不断侵入田野，这叫**城市蔓延**。后果是：路程长、堵车，每个人平均需要更多的道路、电线和管道。',
        en: 'It has grown much more. With a car you could live far out and still work in the centre. So suburbs ate their way into the countryside. This is called **urban sprawl**. The consequences: long journeys, traffic jams and more roads, cables and pipes for every single person.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zeit', epoche: 4, locked: ['epoche'] },
      text: {
        de: 'Heute wollen viele Städte **nach innen** wachsen: Aus alten Fabriken werden Wohnungen, aus Parkplätzen Häuser. Man plant so, dass Schule, Laden und Arzt in 15 Minuten zu Fuß oder mit dem Rad erreichbar sind.\n\nWeltweit lebt seit etwa 2007 mehr als die Hälfte der Menschen in Städten. Um 1800 waren es weniger als 10 von 100.',
        zh: '如今许多城市想**向内**发展：旧工厂改成住宅，停车场盖成房子。人们规划“15 分钟城市”，步行或骑车 15 分钟就能到学校、商店和诊所。\n\n大约从 2007 年起，全世界一半以上的人住在城市。1800 年前后，每 100 人中还不到 10 人。',
        en: 'Today many cities want to grow **inwards**: old factories become flats, car parks become houses. They plan so that school, shop and doctor can be reached within 15 minutes on foot or by bike.\n\nSince about 2007 more than half of the world’s people have lived in cities. Around 1800 it was fewer than 10 in 100.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Woran erkennst du auf einem heutigen Stadtplan oft, wo früher die Stadtmauer stand?',
            zh: '在今天的城市地图上，常常怎样看出从前城墙的位置？',
            en: 'How can you often tell on a present-day city map where the town wall used to be?'
          },
          options: [
            { de: 'am Flughafen', zh: '看机场', en: 'by the airport' },
            { de: 'an der höchsten Hausnummer', zh: '看最大的门牌号', en: 'by the highest house number' },
            { de: 'an einem Ring aus Straßen oder Parks', zh: '看环形的道路或公园', en: 'by a ring of roads or parks' }
          ],
          answer: 2,
          explain: {
            de: 'Der Streifen wurde frei, als die Mauer fiel. Auch Namen mit „Tor“ verraten ihn.',
            zh: '城墙拆除后空出了这一圈地。带“门”字的地名也会透露线索。',
            en: 'The strip became free when the wall came down. Names containing “gate” give it away too.'
          }
        },
        {
          q: { de: 'Was ließ die Städte im 19. Jahrhundert so schnell wachsen?', zh: '19 世纪的城市为什么增长得那么快？', en: 'What made cities grow so fast in the 19th century?' },
          options: [
            { de: 'das Auto', zh: '汽车', en: 'the car' },
            { de: 'Fabriken und Eisenbahn', zh: '工厂和铁路', en: 'factories and the railway' },
            { de: 'das Internet', zh: '互联网', en: 'the internet' }
          ],
          answer: 1,
          explain: { de: 'Das Auto prägte erst das 20. Jahrhundert.', zh: '汽车到 20 世纪才产生大的影响。', en: 'The car shaped only the 20th century.' }
        },
        {
          q: {
            de: 'In einem Viertel mit Häuserblocks leben 10 000 Menschen auf 40 ha. Wie viele sind das je Hektar?',
            zh: '某街区 40 公顷住着 10 000 人。每公顷有多少人？',
            en: 'In a district of city blocks 10,000 people live on 40 ha. How many is that per hectare?'
          },
          options: [{ de: '250', zh: '250', en: '250' }, { de: '40', zh: '40', en: '40' }, { de: '400 000', zh: '400 000', en: '400,000' }],
          answer: 0,
          explain: { de: '10 000 : 40 = 250. Bei Einfamilienhäusern sind es 40.', zh: '10 000 : 40 = 250。独栋住宅区只有 40 人。', en: '10,000 : 40 = 250. With detached houses it is 40.' }
        }
      ]
    }
  ]
});
