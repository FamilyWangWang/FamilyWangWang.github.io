/* K-C04 · Strahlenschutz / 辐射防护 / Radiation protection */
Lab.lesson({
  id: 'K-C04',
  requires: ['sims/nuclear.js', { src: 'sims/nuclear3d.js', module: true }],
  sim: () => Sims.nuclear3d({ mode: 'gm', modes: ['gm'], src: 'co' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gm', modes: ['gm'], src: 'co', srcs: ['co'], abs: 'none', abss: ['none'], r: 4, records: [], locked: ['src', 'abs', 'r', 'measure', 'record'] },
      text: {
        de: 'Ionisierende Strahlung kann Moleküle in unseren Zellen zerstören, auch das Erbgut. Wie stark ein Mensch belastet wird, gibt die effektive Dosis in [[sievert]] (Sv) an. In Deutschland bekommt jeder Mensch aus natürlichen Quellen (Weltraum, Gestein, Radon, Nahrung) im Mittel etwa 2 mSv pro Jahr; dazu kommen im Mittel etwa 1,5 mSv aus medizinischen Untersuchungen.\n\nFür den Umgang mit Strahlenquellen gelten die drei A: **Abstand** halten, **Abschirmung** benutzen, **Aufenthaltsdauer** kurz halten. Wir untersuchen die ersten beiden mit einem Co-60-Präparat (γ-Strahler) und dem Zählrohr. Der [[nulleffekt]] beträgt etwa 20 Impulse pro Minute.',
        zh: '电离辐射会破坏我们细胞中的分子，包括遗传物质。一个人受到的辐射有多强，用以[[sievert]]（Sv）为单位的有效剂量来表示。在德国，每个人每年从天然来源（宇宙、岩石、氡、食物）平均受到约 2 mSv 的辐射；此外，医学检查平均还带来约 1.5 mSv。\n\n与放射源打交道时要遵守三条原则：保持**距离**、使用**屏蔽**、缩短**停留时间**。我们用 Co-60 放射源（γ 放射源）和计数管来研究前两条。本底计数（[[nulleffekt]]）约为每分钟 20 个脉冲。',
        en: 'Ionising radiation can destroy molecules in our cells, including the genetic material. How much exposure a person gets is given by the effective dose in [[sievert]] (Sv). In Germany everyone receives on average about 2 mSv per year from natural sources (space, rocks, radon, food); on top of that come on average about 1.5 mSv from medical examinations.\n\nFor handling radioactive sources there are three rules: keep your **distance**, use **shielding**, keep the **time** short. We investigate the first two with a Co-60 source (γ emitter) and the counter tube. The [[nulleffekt]] is about 20 counts per minute.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['r', 'N', 'net'], locked: ['src', 'abs'] },
      text: {
        de: 'Miss je 60 s lang in **4 cm** und in **8 cm** Abstand.',
        zh: '分别在距离 **4 cm** 和 **8 cm** 处各测量 60 s。',
        en: 'Measure for 60 s each at **4 cm** and at **8 cm**.'
      },
      goal: s => [4, 8].every(d => s.records.some(r => r.mode === 'gm' && r.src === 'co' && r.abs === 'none' && r.r === d)),
      done: {
        de: 'Ohne Nulleffekt: etwa 300 und etwa 75 Impulse – doppelter Abstand, nur noch ein Viertel. Die Strahlung einer kleinen Quelle verteilt sich auf eine Kugelfläche, die mit r² wächst ([[abschirmung]] durch die Luft spielt bei γ-Strahlung auf diesen kurzen Wegen keine Rolle).',
        zh: '扣除本底后：约 300 个和约 75 个脉冲——距离加倍，只剩四分之一。小放射源发出的射线分布在一个球面上，球面面积随 r² 增大（在这么短的距离内，空气对 γ 射线的[[abschirmung]]作用可以忽略）。',
        en: 'Without background: about 300 and about 75 counts – twice the distance, only a quarter. The radiation of a small source spreads over a sphere whose area grows with r² ([[abschirmung]] by the air plays no part for γ radiation over these short distances).'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['src', 'abs', 'r', 'measure', 'record'] },
      text: {
        de: 'Wie groß ist die Zählrate ohne Nulleffekt in **12 cm** Abstand, verglichen mit 4 cm?',
        zh: '在 **12 cm** 处扣除本底后的计数率与 4 cm 处相比是多少？',
        en: 'How large is the count rate without background at **12 cm**, compared with 4 cm?'
      },
      options: [
        { de: 'etwa ein Neuntel', zh: '约九分之一', en: 'about one ninth' },
        { de: 'etwa ein Drittel', zh: '约三分之一', en: 'about one third' },
        { de: 'etwa ein Sechstel', zh: '约六分之一', en: 'about one sixth' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['r', 'N', 'net'], locked: ['src', 'abs'] },
      text: {
        de: 'Prüfe es: Miss in 12 cm Abstand.',
        zh: '检验一下：在 12 cm 处测量。',
        en: 'Check it: measure at 12 cm.'
      },
      goal: s => s.records.some(r => r.mode === 'gm' && r.src === 'co' && r.abs === 'none' && r.r === 12),
      done: {
        de: 'Etwa 33 Impulse ohne Nulleffekt – ein Neuntel (mit etwas zufälliger Streuung). **Abstand ist der einfachste Schutz**: Präparate nie anfassen, sondern mit Zange oder Pinzette halten.',
        zh: '扣除本底后约 33 个脉冲——九分之一（有一些随机涨落）。**保持距离是最简单的防护**：绝不能用手直接拿放射源，而要用钳子或镊子。',
        en: 'About 33 counts without background – one ninth (with some random scatter). **Distance is the simplest protection**: never touch sources with your hands, hold them with tongs or tweezers.'
      }
    },
    {
      type: 'task',
      sim: { r: 4, abss: ['none', 'pb5', 'pb10', 'pb20'], cols: ['r', 'abs', 'N', 'net'], locked: ['src', 'r'] },
      text: {
        de: 'Jetzt die Abschirmung: Miss in 4 cm Abstand mit **5 mm, 10 mm und 20 mm Blei**.',
        zh: '现在研究屏蔽：在 4 cm 处分别放 **5 mm、10 mm 和 20 mm 铅板**测量。',
        en: 'Now shielding: measure at 4 cm with **5 mm, 10 mm and 20 mm of lead**.'
      },
      goal: s => ['pb5', 'pb10', 'pb20'].every(a => s.records.some(r => r.mode === 'gm' && r.src === 'co' && r.r === 4 && r.abs === a)),
      done: {
        de: 'Ohne Nulleffekt etwa 225, 170 und 95 Impulse (von 300). Jede Bleischicht von etwa 1,2 cm halbiert die γ-Strahlung von Co-60 – das ist ihre [[halbwertsdicke]]. Ganz auf null bringt man γ-Strahlung nie, aber man kann sie beliebig stark schwächen.\n\nFür α- und β-Strahlung genügt schon wenig: α wird von der obersten Hautschicht gestoppt, β von einigen Millimetern Aluminium oder etwa einem Zentimeter Kunststoff.',
        zh: '扣除本底后约为 225、170 和 95 个脉冲（原来是 300 个）。每约 1.2 cm 厚的铅层能使 Co-60 的 γ 射线减半——这就是它的[[halbwertsdicke]]。γ 射线永远无法减到零，但可以任意地削弱。\n\n对于 α 和 β 射线，少量材料就够了：α 射线被皮肤最外层挡住，β 射线被几毫米厚的铝或约 1 cm 厚的塑料挡住。',
        en: 'Without background about 225, 170 and 95 counts (from 300). Every layer of lead about 1.2 cm thick halves the γ radiation of Co-60 – this is its [[halbwertsdicke]]. γ radiation can never be brought down to zero, but it can be weakened as much as you like.\n\nFor α and β radiation a little is enough: α is stopped by the outermost layer of skin, β by a few millimetres of aluminium or about a centimetre of plastic.'
      }
    },
    {
      type: 'explain',
      sim: { abss: ['none', 'pb5', 'pb10', 'pb20'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die drei A: **Abstand** (Zählrate ∝ 1/r²), **Abschirmung** (Blei, Beton; bei γ-Strahlung Halbwertsdicke), **Aufenthaltsdauer** (Dosis ∝ Zeit).</li><li>Dazu: möglichst schwache Präparate verwenden (geringe Aktivität).</li><li>α-Strahlung dringt von außen kaum ein: Schon die oberste, abgestorbene Hautschicht hält sie auf. Gefährlich wird ein α-Strahler, wenn er eingeatmet oder verschluckt wird (z. B. das Edelgas Radon in schlecht gelüfteten Kellern).</li><li>Die Dosis misst man in Sievert; natürliche Strahlung in Deutschland: im Mittel etwa 2 mSv pro Jahr.</li></ul>',
        zh: '**小结**\n\n<ul><li>三条原则：保持**距离**（计数率 ∝ 1/r²）、使用**屏蔽**（铅、混凝土；γ 射线有半值层）、缩短**停留时间**（剂量 ∝ 时间）。</li><li>此外：尽量使用弱放射源（活度小）。</li><li>α 射线从体外几乎穿不进人体：皮肤最外层的死细胞就能挡住它。但 α 放射源一旦被吸入或吞下就很危险（例如通风不良的地下室里的惰性气体氡）。</li><li>剂量的单位是希沃特；在德国，天然辐射平均每年约 2 mSv。</li></ul>',
        en: '**Summary**\n\n<ul><li>The three rules: **distance** (count rate ∝ 1/r²), **shielding** (lead, concrete; for γ radiation the half-value thickness), **time** (dose ∝ time).</li><li>Also: use sources as weak as possible (low activity).</li><li>α radiation hardly gets into the body from outside: the outermost layer of dead skin already stops it. An α emitter becomes dangerous if it is breathed in or swallowed (e.g. the noble gas radon in badly ventilated cellars).</li><li>Dose is measured in sieverts; natural radiation in Germany: about 2 mSv per year on average.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Du stehst 1 m von einer kleinen γ-Quelle entfernt und gehst auf 3 m Abstand. Wie ändert sich die Strahlung, die dich trifft (Abschwächung in der Luft vernachlässigt)?', zh: '你站在离一个小 γ 放射源 1 m 处，然后退到 3 m 处。射到你身上的辐射怎样变化（忽略空气的吸收）？', en: 'You stand 1 m from a small γ source and move back to 3 m. How does the radiation hitting you change (absorption in the air neglected)?' },
          options: [{ de: 'Sie sinkt auf ein Neuntel.', zh: '减小到九分之一。', en: 'It falls to one ninth.' }, { de: 'Sie sinkt auf ein Drittel.', zh: '减小到三分之一。', en: 'It falls to one third.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Die Strahlung verteilt sich auf eine Kugelfläche, die mit r² wächst: dreifacher Abstand → 1/3² = 1/9.', zh: '辐射分布在一个球面上，球面面积随 r² 增大：距离变为三倍 → 1/3² = 1/9。', en: 'The radiation spreads over a sphere whose area grows with r²: three times the distance → 1/3² = 1/9.' }
        },
        {
          q: { de: 'Die Halbwertsdicke von Blei für eine γ-Strahlung beträgt 1,2 cm. Welcher Anteil kommt durch 3,6 cm Blei?', zh: '某种 γ 射线在铅中的半值层为 1.2 cm。它通过 3.6 cm 铅后还剩多少？', en: 'The half-value thickness of lead for a γ radiation is 1.2 cm. What fraction gets through 3.6 cm of lead?' },
          options: [{ de: 'ein Achtel', zh: '八分之一', en: 'one eighth' }, { de: 'ein Drittel', zh: '三分之一', en: 'one third' }, { de: 'nichts', zh: '一点也不剩', en: 'nothing' }],
          answer: 0,
          explain: { de: '3,6 cm = 3 · 1,2 cm, also drei Halbwertsdicken: ½ · ½ · ½ = ⅛. Ganz auf null bringt man γ-Strahlung mit Blei nie.', zh: '3.6 cm = 3 × 1.2 cm，即三个半值层：½ × ½ × ½ = ⅛。铅永远不能把 γ 射线完全减到零。', en: '3.6 cm = 3 × 1.2 cm, so three half-value thicknesses: ½ × ½ × ½ = ⅛. Lead never brings γ radiation down to exactly zero.' }
        },
        {
          q: { de: 'Warum ist Radon in der Atemluft gefährlich, obwohl seine α-Strahlung schon von der Haut gestoppt wird?', zh: '为什么空气中的氡是危险的，尽管它的 α 射线已经能被皮肤挡住？', en: 'Why is radon in the air we breathe dangerous, although its α radiation is stopped by the skin?' },
          options: [{ de: 'Es wird eingeatmet und bestrahlt die Lunge von innen, wo keine schützende Hautschicht ist.', zh: '它被吸入体内，从内部照射肺部，而那里没有起保护作用的皮肤层。', en: 'It is breathed in and irradiates the lungs from inside, where there is no protective layer of skin.' }, { de: 'Radon sendet besonders starke γ-Strahlung aus.', zh: '氡发出特别强的 γ 射线。', en: 'Radon emits especially strong γ radiation.' }, { de: 'Radon ist giftig wie Kohlenmonoxid.', zh: '氡像一氧化碳一样有毒。', en: 'Radon is poisonous like carbon monoxide.' }],
          answer: 0,
          explain: { de: 'In der Lunge gibt es keine schützende Hautschicht. Radon und seine Zerfallsprodukte, die sich dort festsetzen, bestrahlen das Gewebe direkt mit α-Strahlung. Chemisch ist das Edelgas Radon nicht giftig.', zh: '肺里没有起保护作用的皮肤层。氡及其沉积在肺里的衰变产物会用 α 射线直接照射组织。氡是稀有气体，在化学上并没有毒性。', en: 'In the lungs there is no protective layer of skin. Radon and its decay products that settle there irradiate the tissue directly with α radiation. Chemically, the noble gas radon is not poisonous.' }
        }
      ]
    }
  ]
});
