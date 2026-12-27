/* O-B02 · Das Reflexionsgesetz / 反射定律 / The law of reflection */
Lab.lesson({
  id: 'O-B02',
  requires: ['sims/raybox.js', { src: 'sims/raybox3d.js', module: true }],
  sim: () => Sims.raybox3d({ setup: 'mirror', alpha: 30 }),
  steps: [
    {
      type: 'explain',
      sim: { setup: 'mirror', alpha: 30, side: -1, angles: false, hideOut: true, records: [], locked: ['alpha', 'angles', 'record'] },
      text: {
        de: 'Auf dem Tisch liegt eine [[optische_scheibe]] mit einer Gradeinteilung. In ihrer Mitte steht ein [[spiegel]]. Die [[lichtquelle]] schickt durch einen schmalen Spalt einen roten [[lichtstrahl]] genau auf die Mitte.\n\nDie gestrichelte Linie ist das [[lot]]: Sie steht **senkrecht** auf dem Spiegel, genau dort, wo der Strahl auftrifft.\n\nDer [[einfallswinkel]] **α** liegt zwischen einfallendem Strahl und Lot, der [[reflexionswinkel]] **α\'** zwischen reflektiertem Strahl und Lot. Wichtig: Beide Winkel misst man **vom Lot aus**, nicht vom Spiegel!',
        zh: '桌上放着一块带角度刻度的[[optische_scheibe]]，中间立着一面[[spiegel]]。[[lichtquelle]]通过一条窄缝，把一束红色的[[lichtstrahl]]正对着圆心射过去。\n\n虚线是[[lot]]：它在光线射到的地方，与镜面**垂直**。\n\n[[einfallswinkel]] **α** 是入射光线与法线的夹角，[[reflexionswinkel]] **α\'** 是反射光线与法线的夹角。注意：两个角都要**从法线量起**，而不是从镜面量起！',
        en: 'On the table lies an [[optische_scheibe]] with a degree scale. A [[spiegel]] stands at its centre. The [[lichtquelle]] sends a narrow red [[lichtstrahl]] through a slit exactly at the centre.\n\nThe dashed line is the [[lot]]: it is **perpendicular** to the mirror, right where the ray hits it.\n\nThe [[einfallswinkel]] **α** lies between the incoming ray and the normal, the [[reflexionswinkel]] **α\'** between the reflected ray and the normal. Important: both angles are measured **from the normal**, not from the mirror!'
      }
    },
    {
      type: 'predict',
      sim: { alpha: 40, hideOut: true, locked: ['alpha', 'angles', 'record'] },
      text: {
        de: 'Der Lichtstrahl trifft unter **α = 40°** auf den Spiegel. Wie groß ist der Reflexionswinkel **α\'**?',
        zh: '光线以 **α = 40°** 射到镜面上。反射角 **α\'** 是多少？',
        en: 'The ray hits the mirror at **α = 40°**. How large is the angle of reflection **α\'**?'
      },
      options: [
        { de: '40°', zh: '40°', en: '40°' },
        { de: '50°', zh: '50°', en: '50°' },
        { de: '80°', zh: '80°', en: '80°' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { alpha: 40, hideOut: true, locked: ['alpha', 'record'] },
      text: {
        de: 'Schalte **„Winkel anzeigen“** ein und lies α\' auf der Scheibe ab.',
        zh: '打开**“显示角度”**，在圆盘上读出 α\'。',
        en: 'Turn on **“Show angles”** and read α\' on the disc.'
      },
      goal: s => s.angles,
      done: {
        de: 'α\' = 40° – genauso groß wie α. (Wer 50° vermutet hat, hat vom Spiegel aus gemessen. Wer 80° vermutet hat, hat den Winkel zwischen den beiden Strahlen genommen.)',
        zh: 'α\' = 40°——和 α 一样大。（猜 50° 的同学是从镜面量起的；猜 80° 的同学量的是两条光线之间的夹角。）',
        en: 'α\' = 40° – exactly as large as α. (If you guessed 50°, you measured from the mirror. If you guessed 80°, you took the angle between the two rays.)'
      }
    },
    {
      type: 'task',
      sim: { angles: true, locked: [] },
      text: {
        de: 'Jetzt bist du dran: Stelle **mindestens vier verschiedene** Einfallswinkel ein – ziehe dazu die Lichtquelle am Rand der Scheibe entlang. Trage jeden Messwert mit **„Messwert eintragen“** in die Tabelle ein.',
        zh: '现在轮到你了：设置**至少四个不同的**入射角——在圆盘边缘拖动光源就可以。每次都点**“记录这组数据”**，把数值记进表格。',
        en: 'Your turn: set **at least four different** angles of incidence – drag the light source along the edge of the disc. Put each reading into the table with **“Record reading”**.'
      },
      goal: s => s.setup === 'mirror' && s.records.length >= 4,
      done: {
        de: 'In jeder Spalte gilt: α\' = α. Das ist das [[reflexionsgesetz]]:\n\n<span class="formula">Einfallswinkel = Reflexionswinkel &nbsp; (α\' = α)</span>\n\nAußerdem liegen einfallender Strahl, Lot und reflektierter Strahl immer **in einer Ebene** – hier in der Ebene der Scheibe.',
        zh: '每一列都满足 α\' = α。这就是[[reflexionsgesetz]]：\n\n<span class="formula">入射角 = 反射角 &nbsp;（α\' = α）</span>\n\n另外，入射光线、法线和反射光线总是在**同一个平面**内——这里就是圆盘所在的平面。',
        en: 'In every column α\' = α. This is the [[reflexionsgesetz]]:\n\n<span class="formula">angle of incidence = angle of reflection &nbsp; (α\' = α)</span>\n\nAlso, the incoming ray, the normal and the reflected ray always lie **in one plane** – here, the plane of the disc.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['alpha', 'record'] },
      text: {
        de: 'Was passiert, wenn der Strahl **senkrecht** auf den Spiegel trifft (α = 0°)?',
        zh: '如果光线**垂直**射到镜面上（α = 0°），会怎样？',
        en: 'What happens if the ray hits the mirror **perpendicularly** (α = 0°)?'
      },
      options: [
        { de: 'Er wird genau in sich selbst zurückgeworfen.', zh: '它会沿原路反射回去。', en: 'It is reflected straight back on itself.' },
        { de: 'Er verschwindet im Spiegel.', zh: '它会消失在镜子里。', en: 'It disappears into the mirror.' },
        { de: 'Er läuft am Spiegel entlang weiter.', zh: '它会沿着镜面继续前进。', en: 'It runs on along the mirror.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['record'] },
      text: {
        de: 'Probiere es aus: Stelle **α = 0°** ein.',
        zh: '试一试：把入射角调到 **α = 0°**。',
        en: 'Try it: set **α = 0°**.'
      },
      goal: s => s.alpha === 0,
      done: {
        de: 'Bei α = 0° ist auch α\' = 0°: Das Licht läuft **auf demselben Weg zurück**. Ein Rückstrahler (Katzenauge) am Fahrrad schafft das sogar bei **schrägem** Einfall: In ihm sind viele kleine Spiegelflächen so angeordnet, dass das Licht der Scheinwerfer nach mehreren Reflexionen zurück zum Auto läuft.',
        zh: 'α = 0° 时 α\' 也是 0°：光**沿原路返回**。自行车上的反光片（猫眼）甚至在光**斜着**射来时也能做到这一点：它里面有许多小反射面，经过几次反射后，汽车车灯的光又射回汽车。',
        en: 'At α = 0°, α\' = 0° too: the light goes **back the same way**. A bicycle reflector manages this even when the light comes in **at a slant**: it contains many small mirror surfaces arranged so that, after several reflections, the headlight beam goes back to the car.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[reflexionsgesetz]]: **α\' = α**.</li><li>Beide Winkel werden **vom Lot aus** gemessen.</li><li>Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene.</li><li>Der Lichtweg ist **umkehrbar**: Kommt das Licht aus der Richtung des reflektierten Strahls, läuft es den Weg genau rückwärts.</li></ul>\n\nMit dem Reflexionsgesetz kann man erklären, wo ein Spiegelbild entsteht – darum geht es in der nächsten Lektion.',
        zh: '**小结**\n\n<ul><li>[[reflexionsgesetz]]：**α\' = α**。</li><li>两个角都**从法线量起**。</li><li>入射光线、法线和反射光线在同一平面内。</li><li>光路是**可逆的**：如果光从反射光线的方向射来，它会沿原来的路径反向传播。</li></ul>\n\n用反射定律可以解释平面镜里的像在哪里——这是下一课的内容。',
        en: '**Summary**\n\n<ul><li>[[reflexionsgesetz]]: **α\' = α**.</li><li>Both angles are measured **from the normal**.</li><li>Incoming ray, normal and reflected ray lie in one plane.</li><li>The light path is **reversible**: light coming along the reflected ray travels the same path backwards.</li></ul>\n\nThe law of reflection explains where a mirror image appears – that is the next lesson.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Lichtstrahl trifft unter einem Einfallswinkel von 25° auf einen Spiegel. Wie groß ist der Reflexionswinkel?',
               zh: '一束光以 25° 的入射角射到镜面上。反射角是多少？',
               en: 'A ray hits a mirror at an angle of incidence of 25°. What is the angle of reflection?' },
          options: [{ de: '25°', zh: '25°', en: '25°' }, { de: '50°', zh: '50°', en: '50°' }, { de: '65°', zh: '65°', en: '65°' }],
          answer: 0,
          explain: { de: 'Reflexionsgesetz: α\' = α = 25°.', zh: '反射定律：α\' = α = 25°。', en: 'Law of reflection: α\' = α = 25°.' }
        },
        {
          q: { de: 'Der Strahl bildet mit der **Spiegelfläche** einen Winkel von 70°. Wie groß ist der Einfallswinkel?',
               zh: '光线与**镜面**之间的夹角是 70°。入射角是多少？',
               en: 'The ray makes an angle of 70° with the **mirror surface**. What is the angle of incidence?' },
          options: [{ de: '70°', zh: '70°', en: '70°' }, { de: '20°', zh: '20°', en: '20°' }, { de: '110°', zh: '110°', en: '110°' }],
          answer: 1,
          explain: { de: 'Das Lot steht senkrecht auf dem Spiegel: 90° − 70° = 20°.', zh: '法线与镜面垂直：90° − 70° = 20°。', en: 'The normal is perpendicular to the mirror: 90° − 70° = 20°.' }
        },
        {
          q: { de: 'Von wo aus misst man Einfalls- und Reflexionswinkel?', zh: '入射角和反射角从哪里量起？', en: 'From where are the angles of incidence and reflection measured?' },
          options: [{ de: 'Vom Lot aus', zh: '从法线量起', en: 'From the normal' }, { de: 'Von der Spiegelfläche aus', zh: '从镜面量起', en: 'From the mirror surface' }, { de: 'Vom anderen Strahl aus', zh: '从另一条光线量起', en: 'From the other ray' }],
          answer: 0,
          explain: { de: 'Beide Winkel misst man zum Lot, der Senkrechten auf dem Spiegel im Auftreffpunkt. So ist es festgelegt. Ein Lot gibt es in jedem Auftreffpunkt – auch bei gekrümmten Spiegeln, und auch dort gilt α′ = α.', zh: '两个角都从法线量起，法线是入射点处垂直于镜面的直线。这是统一的约定。每个入射点都有法线——弯曲的镜子也一样，在那里同样有 α′ = α。', en: 'Both angles are measured from the normal, the perpendicular to the mirror at the point where the ray hits. That is the agreed convention. There is a normal at every point of incidence – on curved mirrors too, and α′ = α holds there as well.' }
        }
      ]
    }
  ]
});
