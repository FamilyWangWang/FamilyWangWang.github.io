/* O-B04 · Die Brechung des Lichts / 光的折射 / Refraction of light */
Lab.lesson({
  id: 'O-B04',
  requires: ['sims/raybox.js', { src: 'sims/raybox3d.js', module: true }],
  sim: () => Sims.raybox3d({ setup: 'refract', alpha: 30 }),
  steps: [
    {
      type: 'explain',
      sim: { setup: 'refract', material: 'acryl', alpha: 30, side: -1, angles: false, records: [], locked: ['alpha', 'angles', 'record', 'material'] },
      text: {
        de: 'In der Mitte der Scheibe liegt jetzt ein **Halbzylinder aus Plexiglas**. Der Lichtstrahl kommt aus der Luft und trifft auf die gerade Seite.\n\nAn der Grenzfläche ändert der Strahl seine Richtung – er wird **gebrochen**. Das nennt man [[brechung]].\n\nDer [[einfallswinkel]] **α** liegt in der Luft, der [[brechungswinkel]] **β** im Plexiglas. Beide misst man wieder **vom Lot aus**.\n\nWarum ein Halbzylinder? Der Strahl verlässt ihn an der runden Seite genau senkrecht – dort wird er nicht noch einmal gebrochen, und man kann β gut ablesen.',
        zh: '圆盘中间现在放着一块**有机玻璃半圆柱**。光线从空气中射来，照到它的平直面上。\n\n在分界面上，光线改变了方向——它被**折射**了。这叫做[[brechung]]。\n\n[[einfallswinkel]] **α** 在空气中，[[brechungswinkel]] **β** 在有机玻璃中。两个角同样都**从法线量起**。\n\n为什么用半圆柱？因为光线从圆弧面射出时正好垂直于表面，不会再次折射，这样就能准确读出 β。',
        en: 'A **half-cylinder of acrylic glass** now lies at the centre of the disc. The ray comes from the air and hits its flat side.\n\nAt the boundary the ray changes direction – it is **bent**. This is called [[brechung]].\n\nThe [[einfallswinkel]] **α** is in the air, the [[brechungswinkel]] **β** in the acrylic. Both are again measured **from the normal**.\n\nWhy a half-cylinder? The ray leaves through the curved side exactly at right angles – so it is not bent a second time, and β is easy to read.'
      }
    },
    {
      type: 'predict',
      sim: { alpha: 0, hide: true, locked: ['alpha', 'angles', 'record', 'material'] },
      text: {
        de: 'Der Strahl trifft **senkrecht** auf die Grenzfläche (α = 0°). Was passiert?',
        zh: '光线**垂直**射到分界面上（α = 0°）。会怎样？',
        en: 'The ray hits the boundary **perpendicularly** (α = 0°). What happens?'
      },
      options: [
        { de: 'Er geht ohne Knick geradeaus weiter.', zh: '它不拐弯，直接穿过去。', en: 'It goes straight on without bending.' },
        { de: 'Er wird stark abgeknickt.', zh: '它会明显拐弯。', en: 'It is bent sharply.' },
        { de: 'Er wird vollständig zurückgeworfen.', zh: '它会被全部反射回去。', en: 'It is completely reflected.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { alpha: 0, locked: ['alpha', 'record', 'material'] },
      text: {
        de: 'Schalte **„Winkel anzeigen“** ein und schau dir den Strahl an.',
        zh: '打开**“显示角度”**，观察这条光线。',
        en: 'Turn on **“Show angles”** and look at the ray.'
      },
      goal: s => s.angles,
      done: {
        de: 'Bei α = 0° ist auch β = 0°: Ein Strahl, der **senkrecht** auf die Grenzfläche trifft, wird **nicht gebrochen**. Ein kleiner Teil des Lichts wird an der Grenzfläche immer reflektiert. Bei α = 0° läuft er genau auf dem einfallenden Strahl zurück – deshalb siehst du ihn hier nicht.',
        zh: 'α = 0° 时 β 也是 0°：**垂直**射到分界面上的光线**不发生折射**。在分界面上，总有一小部分光被反射回去。α = 0° 时，反射光正好沿着入射光线原路返回，所以这里看不出来。',
        en: 'At α = 0°, β = 0° too: a ray that hits the boundary **perpendicularly** is **not bent**. A small part of the light is always reflected at the boundary. At α = 0° it runs back exactly along the incoming ray, so you cannot see it here.'
      }
    },
    {
      type: 'predict',
      sim: { hide: true, alpha: 50, locked: ['alpha', 'record', 'material'] },
      text: {
        de: 'Jetzt fällt der Strahl unter **α = 50°** ein. Wie verläuft er im Plexiglas?',
        zh: '现在光线以 **α = 50°** 射入。它在有机玻璃里怎样传播？',
        en: 'Now the ray comes in at **α = 50°**. Which way does it go in the acrylic?'
      },
      options: [
        { de: 'Zum Lot hin gebrochen: β ist kleiner als α.', zh: '向法线偏折：β 比 α 小。', en: 'Bent towards the normal: β is smaller than α.' },
        { de: 'Vom Lot weg gebrochen: β ist größer als α.', zh: '偏离法线：β 比 α 大。', en: 'Bent away from the normal: β is larger than α.' },
        { de: 'Gar nicht gebrochen: β = α.', zh: '不发生折射：β = α。', en: 'Not bent at all: β = α.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { alpha: 50, angles: true, locked: ['alpha', 'material'] },
      text: {
        de: 'Lies β ab, vergleiche mit α = 50° und trage den Messwert in die Tabelle ein.',
        zh: '读出 β，和 α = 50° 比较一下，并把测量值记入表格。',
        en: 'Read β, compare it with α = 50° and enter the reading in the table.'
      },
      goal: s => s.records.some(r => r.a === 50),
      done: {
        de: 'β ≈ 31°. Der Strahl wird **zum Lot hin** gebrochen. Plexiglas ist [[optisch_dichter]] als Luft.\n\nMerke: Geht Licht von einem optisch dünneren in einen optisch dichteren Stoff, wird es zum Lot hin gebrochen.',
        zh: 'β ≈ 31°。光线**向法线偏折**。有机玻璃比空气更[[optisch_dichter]]。\n\n记住：光从光疏介质射入光密介质时，折射光线向法线偏折。',
        en: 'β ≈ 31°. The ray is bent **towards the normal**. Acrylic glass is [[optisch_dichter]] than air.\n\nRemember: when light goes from an optically less dense into an optically denser material, it is bent towards the normal.'
      }
    },
    {
      type: 'task',
      sim: { angles: true, locked: ['material'] },
      text: {
        de: 'Miss für **mindestens fünf verschiedene** Einfallswinkel zwischen 0° und 80° den Brechungswinkel und trage alles in die Tabelle ein.',
        zh: '在 0° 到 80° 之间取**至少五个不同的**入射角，测出折射角，全部记进表格。',
        en: 'Measure the angle of refraction for **at least five different** angles of incidence between 0° and 80° and record them all.'
      },
      goal: s => s.setup === 'refract' && s.records.length >= 5,
      done: {
        de: 'Je größer α, desto größer β – aber β bleibt **immer kleiner** als α. Selbst bei sehr flachem Einfall (α nahe 90°) wird β nicht größer als etwa 42°.\n\nα und β sind übrigens **nicht** proportional: Doppelter Einfallswinkel heißt nicht doppelter Brechungswinkel. Das genaue Gesetz (Brechungsgesetz von Snellius) lernst du später kennen.',
        zh: 'α 越大，β 也越大——但 β **始终比 α 小**。即使光线几乎贴着表面射入（α 接近 90°），β 也不会超过约 42°。\n\n另外，α 和 β **不成正比**：入射角加倍，折射角并不加倍。准确的规律（斯涅尔折射定律）以后会学到。',
        en: 'The larger α, the larger β – but β always stays **smaller** than α. Even at a very flat angle (α close to 90°), β does not exceed about 42°.\n\nBy the way, α and β are **not** proportional: doubling the angle of incidence does not double the angle of refraction. You will learn the exact law (Snell\'s law) later.'
      }
    },
    {
      type: 'predict',
      sim: { alpha: 50, locked: ['alpha', 'record', 'material'] },
      text: {
        de: 'Statt Plexiglas nehmen wir jetzt **Wasser**. Wasser ist optisch dünner als Plexiglas. Wie wird der Strahl bei α = 50° gebrochen?',
        zh: '现在把有机玻璃换成**水**。水比有机玻璃更光疏。α = 50° 时光线会怎样折射？',
        en: 'Instead of acrylic we now use **water**. Water is optically less dense than acrylic. How is the ray bent at α = 50°?'
      },
      options: [
        { de: 'Weniger stark – β ist größer als bei Plexiglas.', zh: '偏折得少一些——β 比用有机玻璃时大。', en: 'Less – β is larger than with acrylic.' },
        { de: 'Stärker – β ist kleiner als bei Plexiglas.', zh: '偏折得更多——β 比用有机玻璃时小。', en: 'More – β is smaller than with acrylic.' },
        { de: 'Genauso stark.', zh: '偏折程度一样。', en: 'Just the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { alpha: 50, angles: true, locked: ['alpha', 'record'] },
      text: {
        de: 'Wähle bei „Material“ **Wasser** und lies β ab.',
        zh: '在“材料”中选择**水**，读出 β。',
        en: 'Choose **water** under “Material” and read β.'
      },
      goal: s => s.material === 'wasser' && s.alpha === 50,
      done: {
        de: 'In Wasser ist β ≈ 35°, in Plexiglas war β ≈ 31°. Wasser bricht das Licht **weniger stark**. Je optisch dichter ein Stoff ist, desto stärker wird das Licht zum Lot hin gebrochen.',
        zh: '在水中 β ≈ 35°，在有机玻璃中 β ≈ 31°。水对光的折射**弱一些**。介质越光密，光线向法线偏折得越厉害。',
        en: 'In water β ≈ 35°; in acrylic it was β ≈ 31°. Water bends light **less**. The optically denser a material, the more strongly light is bent towards the normal.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>An der Grenzfläche zweier Stoffe wird Licht **gebrochen** (außer bei α = 0°).</li><li>Luft → Wasser / Glas: **zum Lot hin** (β &lt; α).</li><li>Je optisch dichter der Stoff, desto stärker die Brechung.</li><li>Ein kleiner Teil des Lichts wird an der Grenzfläche immer **reflektiert**.</li><li>Der Lichtweg ist umkehrbar: Wasser / Glas → Luft wird das Licht **vom Lot weg** gebrochen. Was dabei Spannendes passiert, siehst du in der Lektion „Totalreflexion“.</li></ul>\n\n**Im Alltag:** Ein Löffel im Wasserglas sieht geknickt aus, und ein Schwimmbecken wirkt flacher, als es ist – beides kommt von der Brechung.',
        zh: '**小结**\n\n<ul><li>光在两种物质的分界面上会发生**折射**（α = 0° 时除外）。</li><li>空气 → 水 / 玻璃：**向法线偏折**（β &lt; α）。</li><li>介质越光密，折射越明显。</li><li>在分界面上总有一小部分光被**反射**。</li><li>光路可逆：从水 / 玻璃射入空气时，光线**偏离法线**。这时会出现一个有趣的现象，下一课“全反射”里就能看到。</li></ul>\n\n**生活中：**插在水杯里的勺子看起来像折断了，游泳池看起来比实际浅——这都是折射造成的。',
        en: '**Summary**\n\n<ul><li>At the boundary between two materials, light is **refracted** (except at α = 0°).</li><li>Air → water / glass: **towards the normal** (β &lt; α).</li><li>The optically denser the material, the stronger the bending.</li><li>A small part of the light is always **reflected** at the boundary.</li><li>The light path is reversible: from water / glass into air, light is bent **away from the normal**. Something exciting happens then – see the lesson “Total internal reflection”.</li></ul>\n\n**In everyday life:** a spoon in a glass of water looks bent, and a swimming pool looks shallower than it is – both are caused by refraction.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Licht geht schräg von Luft in Wasser. Wie wird es gebrochen?', zh: '光从空气斜射入水中。它怎样折射？', en: 'Light passes at an angle from air into water. How is it bent?' },
          options: [{ de: 'Zum Lot hin', zh: '向法线偏折', en: 'Towards the normal' }, { de: 'Vom Lot weg', zh: '偏离法线', en: 'Away from the normal' }, { de: 'Gar nicht', zh: '不偏折', en: 'Not at all' }],
          answer: 0,
          explain: { de: 'Wasser ist optisch dichter als Luft.', zh: '水比空气光密。', en: 'Water is optically denser than air.' }
        },
        {
          q: { de: 'Wie groß ist der Brechungswinkel, wenn α = 0° ist?', zh: '当 α = 0° 时，折射角是多少？', en: 'What is the angle of refraction when α = 0°?' },
          options: [{ de: '0°', zh: '0°', en: '0°' }, { de: '90°', zh: '90°', en: '90°' }, { de: 'Das hängt vom Stoff ab.', zh: '取决于是什么物质。', en: 'It depends on the material.' }],
          answer: 0,
          explain: { de: 'Senkrecht einfallendes Licht wird nicht gebrochen.', zh: '垂直入射的光不发生折射。', en: 'Light hitting the boundary perpendicularly is not bent.' }
        },
        {
          q: { de: 'Bei gleichem Einfallswinkel ist β in Plexiglas kleiner als in Wasser. Was folgt daraus?', zh: '入射角相同时，有机玻璃中的 β 比水中的小。这说明什么？', en: 'For the same angle of incidence, β is smaller in acrylic than in water. What follows?' },
          options: [{ de: 'Plexiglas ist optisch dichter als Wasser.', zh: '有机玻璃比水更光密。', en: 'Acrylic is optically denser than water.' }, { de: 'Wasser ist optisch dichter als Plexiglas.', zh: '水比有机玻璃更光密。', en: 'Water is optically denser than acrylic.' }, { de: 'Beide sind gleich dicht.', zh: '两者一样光密。', en: 'Both are equally dense.' }],
          answer: 0,
          explain: { de: 'Je stärker das Licht zum Lot hin gebrochen wird, desto kleiner ist β – und desto optisch dichter ist der Stoff. Plexiglas bricht stärker als Wasser, ist also optisch dichter.', zh: '光越向法线偏折，β 就越小——这种物质的光密程度也就越大。有机玻璃比水折射得更厉害，所以它是光密程度更大的介质。', en: 'The more strongly the light is bent towards the normal, the smaller β is – and the optically denser the material. Perspex refracts more strongly than water, so it is optically denser.' }
        }
      ]
    }
  ]
});
