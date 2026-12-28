/* D-C07 · Eisschmelze und Meeresspiegel / 冰融化与海平面 / Melting ice and sea level */
Lab.lesson({
  id: 'D-C07',
  requires: [{ src: 'sims/eis3d.js', module: true }],
  sim: () => Sims.eis3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'glas', schmelze: 0, hide: true, reset: true, locked: ['schmelze'] },
      text: {
        de: 'Zwei gleiche Becken, zwei gleich große Eiswürfel. Links **schwimmt** das Eis im Wasser, so wie das [[meereis]] am Nordpol. Rechts liegt es auf einem **Felsen**, so wie die [[eisschild|Eisschilde]] auf Grönland und der Antarktis.\n\nIn beiden Becken steht das Wasser 20 cm hoch. Die rote Linie merkt sich diesen Stand.',
        zh: '两个一样的水箱，两块一样大的冰。左边的冰**漂**在水里，就像北极的[[meereis]]。右边的冰放在**岩石**上，就像格陵兰和南极的[[eisschild]]。\n\n两个水箱的水都高 20 cm，红线标出这个水位。',
        en: 'Two identical tanks, two ice cubes of the same size. On the left the ice **floats** in the water, like the [[meereis]] at the North Pole. On the right it lies on a **rock**, like the [[eisschild]]s on Greenland and Antarctica.\n\nIn both tanks the water is 20 cm deep. The red line marks this level.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glas', schmelze: 0, hide: true, locked: ['schmelze'] },
      text: {
        de: 'Beide Eisblöcke schmelzen vollständig. In welchem Becken steigt das Wasser?',
        zh: '两块冰都完全融化。哪个水箱的水位会上升？',
        en: 'Both blocks of ice melt completely. In which tank does the water rise?'
      },
      options: [
        { de: 'nur links', zh: '只有左边', en: 'only on the left' },
        { de: 'nur rechts', zh: '只有右边', en: 'only on the right' },
        { de: 'in beiden', zh: '两边都上升', en: 'in both' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'glas', schmelze: 0, reset: true },
      text: { de: 'Lass das Eis **ganz** schmelzen und beobachte die rote Linie.', zh: '让冰**全部**融化，观察红线。', en: 'Let the ice melt **completely** and watch the red line.' },
      goal: s => s.seen.includes('s:100'),
      done: {
        de: 'Rechts steigt das Wasser von 20 auf 25 cm, links bleibt es genau auf der Linie. Schwimmendes Eis verdrängt so viel Wasser, wie es selbst wiegt. Beim Schmelzen füllt es genau dieses Loch wieder auf. Das Eis vom Felsen kommt dagegen neu dazu.',
        zh: '右边从 20 cm 升到 25 cm，左边正好停在红线上。漂浮的冰排开的水，重量正好等于它自己。融化后，它刚好填满这个“坑”。而岩石上的冰是新加进来的水。',
        en: 'On the right the water rises from 20 to 25 cm, on the left it stays exactly on the line. Floating ice pushes aside as much water as it weighs itself. When it melts it fills exactly this hole again. The ice from the rock, however, is added to the water.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kueste', quelle: 'heute', locked: ['quelle'] },
      text: {
        de: 'Jetzt wird es groß. Das ist eine flache Küste mit einer Stadt, der Kirchturm ist 65 m hoch. Auf der Erde liegt sehr viel Eis an Land:\n\n**Gebirgsgletscher** überall auf der Welt, der **Eisschild von Grönland**, bis zu 3 km dick, und der **Eisschild der Antarktis**, der größte von allen.',
        zh: '现在来看大的。这是一片平坦的海岸，上面有一座城市，教堂塔楼高 65 m。地球的陆地上有非常多的冰：\n\n世界各地的**高山冰川**，厚达 3 km 的**格陵兰冰盖**，还有最大的**南极冰盖**。',
        en: 'Now it gets big. This is a flat coast with a town, and the church tower is 65 m high. There is a great deal of ice on land on Earth:\n\n**mountain glaciers** all over the world, the **Greenland ice sheet**, up to 3 km thick, and the **Antarctic ice sheet**, the largest of all.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kueste', quelle: 'heute', hide: true, locked: ['quelle'] },
      text: {
        de: 'Angenommen, das ganze Eis der Antarktis würde schmelzen. Wie hoch stiege das Meer?',
        zh: '假如南极的冰全部融化，海面会上升多少？',
        en: 'Suppose all the ice of Antarctica melted. How much would the sea rise?'
      },
      options: [{ de: 'etwa 60 cm', zh: '约 60 cm', en: 'about 60 cm' }, { de: 'etwa 6 m', zh: '约 6 m', en: 'about 6 m' }, { de: 'fast 60 m', zh: '将近 60 m', en: 'almost 60 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kueste', quelle: 'heute', reset: true },
      text: {
        de: 'Lass **alle vier** Eismassen nacheinander schmelzen und vergleiche.',
        zh: '让**四种**冰依次融化，比较结果。',
        en: 'Let **all four** masses of ice melt one after the other and compare.'
      },
      goal: s => ['meereis', 'gletscher', 'groenland', 'antarktis'].every(q => s.seen.includes('q:' + q)),
      done: {
        de: 'Meereis: 0 m. Alle Gebirgsgletscher: 0,3 m. Grönland: 7 m. Antarktis: 58 m. Das ist kein Bild für morgen: Bis Eisschilde ganz verschwinden, vergehen viele Jahrhunderte bis Jahrtausende. Aber sie haben schon begonnen, Eis zu verlieren.',
        zh: '海冰：0 m。所有高山冰川：0.3 m。格陵兰：7 m。南极：58 m。这不是明天就会发生的事：冰盖完全消失需要许多个世纪甚至几千年。但它们已经开始失去冰了。',
        en: 'Sea ice: 0 m. All mountain glaciers: 0.3 m. Greenland: 7 m. Antarctica: 58 m. This is not a picture of tomorrow: it takes many centuries to millennia for ice sheets to disappear completely. But they have already begun to lose ice.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kueste', quelle: 'gletscher', locked: ['quelle'] },
      text: {
        de: 'Seit 1900 ist das Meer im Mittel um etwa 20 cm gestiegen, heute sind es rund 4 mm im Jahr. Dafür gibt es zwei Gründe: Landeis schmilzt, und **wärmeres Wasser braucht mehr Platz**. Bis 2100 rechnet die Forschung mit mehreren Dezimetern bis etwa einem Meter. Wie viel es wird, hängt davon ab, wie viel [[co2]] wir noch ausstoßen.\n\nSchmelzendes Meereis hebt das Meer nicht. Folgenlos ist es trotzdem: Dunkles Wasser nimmt viel mehr Sonnenwärme auf als weißes Eis.',
        zh: '自 1900 年以来，海面平均上升了约 20 cm，现在每年约 4 mm。原因有两个：陆地上的冰在融化，而且**变暖的水占更多空间**。研究预计到 2100 年会上升几十厘米到约一米，具体多少取决于我们还要排放多少[[co2]]。\n\n海冰融化不会让海面升高，但也不是没有影响：深色的海水比白色的冰吸收多得多的太阳热量。',
        en: 'Since 1900 the sea has risen by about 20 cm on average, and today it is about 4 mm a year. There are two reasons: land ice is melting, and **warmer water needs more space**. By 2100 researchers expect several decimetres up to about one metre. How much it will be depends on how much more [[co2]] we emit.\n\nMelting sea ice does not raise the sea. It still has consequences: dark water absorbs much more heat from the Sun than white ice.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Glas ist randvoll mit Wasser, darin schwimmt ein Eiswürfel. Was passiert beim Schmelzen?',
            zh: '杯子装满水，里面漂着一块冰。冰融化时会怎样？',
            en: 'A glass is full to the brim with water, and an ice cube floats in it. What happens when it melts?'
          },
          options: [
            { de: 'Es läuft nichts über.', zh: '不会溢出。', en: 'Nothing overflows.' },
            { de: 'Das Glas läuft über.', zh: '水会溢出来。', en: 'The glass overflows.' },
            { de: 'Der Wasserstand sinkt stark.', zh: '水位大大下降。', en: 'The water level drops a lot.' }
          ],
          answer: 0,
          explain: {
            de: 'Das geschmolzene Eis füllt genau den Platz, den es im Wasser eingenommen hat.',
            zh: '融化的水正好填满冰在水中占的位置。',
            en: 'The melted ice fills exactly the space it took up in the water.'
          }
        },
        {
          q: { de: 'Was hebt den Meeresspiegel, obwohl kein Eis beteiligt ist?', zh: '没有冰参与，什么也能让海面上升？', en: 'What raises the sea level although no ice is involved?' },
          options: [
            { de: 'mehr Schiffe', zh: '更多的船', en: 'more ships' },
            { de: 'stärkere Wellen', zh: '更大的浪', en: 'stronger waves' },
            { de: 'die Erwärmung des Wassers', zh: '海水变暖', en: 'the warming of the water' }
          ],
          answer: 2,
          explain: {
            de: 'Wasser dehnt sich beim Erwärmen etwas aus. Bei einem kilometertiefen Ozean macht das viel aus.',
            zh: '水受热会略微膨胀。对几公里深的海洋来说，影响就很大。',
            en: 'Water expands a little when it warms. In an ocean kilometres deep this adds up.'
          }
        },
        {
          q: {
            de: 'Das Meer steigt um 4 mm im Jahr. Wie viel sind das in 50 Jahren, wenn das Tempo gleich bleibt?',
            zh: '海面每年上升 4 mm。如果速度不变，50 年上升多少？',
            en: 'The sea rises by 4 mm a year. How much is that in 50 years if the rate stays the same?'
          },
          options: [{ de: '2 cm', zh: '2 cm', en: '2 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '2 m', zh: '2 m', en: '2 m' }],
          answer: 1,
          explain: { de: '50 · 4 mm = 200 mm = 20 cm.', zh: '50 · 4 mm = 200 mm = 20 cm。', en: '50 · 4 mm = 200 mm = 20 cm.' }
        }
      ]
    }
  ]
});
