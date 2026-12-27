/* O-D06 · Der Photoeffekt / 光电效应 / The photoelectric effect */
Lab.lesson({
  id: 'O-D06',
  requires: ['sims/photo.js', { src: 'sims/photo3d.js', module: true }],
  sim: () => Sims.photo3d({ mode: 'zinc', modes: ['zinc'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'zinc', modes: ['zinc'], charge: 'neg', lamp: 'off', lamps: ['off', 'hg'], reset: true, locked: ['charge', 'lamp', 'charge!'] },
      text: {
        de: 'Wilhelm Hallwachs machte 1888 einen einfachen Versuch: Eine frisch geschmirgelte Zinkplatte sitzt auf einem Elektroskop und ist **negativ** geladen – sie trägt also überschüssige Elektronen. Der Zeiger schlägt aus.\n\nDann wird die Platte mit einer Quecksilberdampflampe beleuchtet. Diese Lampe sendet neben sichtbarem Licht auch viel ultraviolettes Licht (UV) aus.',
        zh: '1888 年，威廉·哈尔瓦克斯做了一个简单的实验：一块刚用砂纸打磨过的锌板装在验电器上，带有**负电**——也就是说它上面有多余的电子。验电器的指针张开。\n\n然后用汞灯照射锌板。这种灯除了可见光以外，还发出大量紫外线（UV）。',
        en: 'In 1888 Wilhelm Hallwachs did a simple experiment: a freshly sanded zinc plate sits on an electroscope and is charged **negatively** – so it carries surplus electrons. The pointer is deflected.\n\nThen the plate is lit by a mercury-vapour lamp. Besides visible light, this lamp also sends out a lot of ultraviolet light (UV).'
      }
    },
    {
      type: 'task',
      sim: { locked: ['charge', 'charge!'] },
      text: {
        de: 'Schalte die Quecksilberdampflampe ein und beobachte das Elektroskop mindestens 5 Sekunden lang.',
        zh: '打开汞灯，观察验电器至少 5 秒钟。',
        en: 'Switch on the mercury lamp and watch the electroscope for at least 5 seconds.'
      },
      goal: s => s.seen.includes('zn|neg|hg'),
      done: {
        de: 'Der Ausschlag geht zurück – die Platte verliert ihre negative Ladung. Das Licht löst Elektronen aus dem Metall heraus. Das ist der [[photoeffekt]].',
        zh: '指针张角变小了——锌板失去了负电荷。光把电子从金属中打了出来。这就是[[photoeffekt]]。',
        en: 'The deflection goes down – the plate loses its negative charge. The light knocks electrons out of the metal. This is the [[photoeffekt]].'
      }
    },
    {
      type: 'predict',
      sim: { lamps: ['off', 'hg', 'glass'], lamp: 'glass', D: 1, locked: ['charge', 'lamp', 'charge!'] },
      text: {
        de: 'Jetzt steht eine Glasplatte zwischen Lampe und Zink. Glas lässt das sichtbare Licht durch, verschluckt aber das UV. Was passiert mit der (wieder voll) negativ geladenen Platte?',
        zh: '现在在灯和锌板之间放一块玻璃板。玻璃让可见光通过，但吸收紫外线。（重新充满负电的）锌板会怎样？',
        en: 'Now a glass plate stands between the lamp and the zinc. Glass lets visible light through but swallows the UV. What happens to the (again fully) negatively charged plate?'
      },
      options: [
        { de: 'Sie bleibt geladen.', zh: '仍然带电。', en: 'It stays charged.' },
        { de: 'Sie entlädt sich genauso schnell wie vorher.', zh: '和刚才一样快地放电。', en: 'It discharges just as fast as before.' },
        { de: 'Sie entlädt sich etwas langsamer, weil das Licht etwas schwächer ist.', zh: '放电稍慢一些，因为光稍弱一些。', en: 'It discharges a little more slowly, because the light is a little weaker.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { lamps: ['off', 'hg', 'glass', 'led'], locked: [] },
      text: {
        de: 'Untersuche (jeweils mindestens 5 s beobachten, vorher neu aufladen): negative Platte **hinter der Glasplatte**, negative Platte mit der **sehr hellen LED-Lampe** (kein UV) und **positive** Platte mit der Hg-Lampe ohne Glas.',
        zh: '研究以下情况（每次至少观察 5 s，之前先重新充电）：负电锌板在**玻璃板后面**；负电锌板用**很亮的 LED 灯**（无紫外线）照射；**正电**锌板用汞灯（无玻璃）照射。',
        en: 'Investigate (watch each for at least 5 s, charge again first): negative plate **behind the glass plate**, negative plate with the **very bright LED lamp** (no UV), and a **positive** plate with the Hg lamp without glass.'
      },
      goal: s => ['zn|neg|glass', 'zn|neg|led', 'zn|pos|hg'].every(k => s.seen.includes(k)),
      done: {
        de: 'In keinem der drei Fälle ändert sich der Ausschlag.\n\n<ul><li>Ohne UV werden keine Elektronen herausgelöst – auch nicht mit sehr hellem sichtbarem Licht. Es kommt nicht auf die Helligkeit an, sondern auf die **Art** (die Frequenz) des Lichts.</li><li>Bei positiver Ladung werden zwar Elektronen herausgelöst, aber sofort von der positiven Platte zurückgezogen.</li></ul>',
        zh: '三种情况下指针张角都没有变化。\n\n<ul><li>没有紫外线就打不出电子——即使用很亮的可见光也不行。关键不在于光的亮度，而在于光的**种类**（频率）。</li><li>锌板带正电时，虽然也有电子被打出来，但它们立刻又被带正电的锌板拉回去了。</li></ul>',
        en: 'In none of the three cases does the deflection change.\n\n<ul><li>Without UV no electrons are knocked out – not even with very bright visible light. What matters is not the brightness but the **kind** (the frequency) of the light.</li><li>With a positive charge, electrons are knocked out, but the positive plate pulls them straight back.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'cell', modes: ['cell'], lam: 436, k: 1, U: 0, lams: [436], records: [], locked: ['lam', 'k', 'U', 'record'] },
      text: {
        de: 'Genauer misst man mit einer [[fotozelle]]: In einem luftleeren Glaskolben fällt Licht auf eine Kathode, deren Material schon bei sichtbarem Licht Elektronen abgibt. Die Elektronen fliegen zum Anodenring, ein Messgerät zeigt den Fotostrom (wenige Nanoampere).\n\nMit einer **Gegenspannung** U zwischen Anode und Kathode bremst man die Elektronen. Erhöht man U, erreichen immer weniger Elektronen die Anode. Bei der Spannung U₀ kommt auch das schnellste Elektron nicht mehr an – dann ist seine Bewegungsenergie ganz aufgebraucht: E_kin,max = e · U₀ ([[gegenfeldmethode]]).',
        zh: '更精确的测量要用[[fotozelle]]：在抽成真空的玻璃泡中，光照射到阴极上，阴极材料在可见光照射下就能放出电子。电子飞向阳极环，电流计显示光电流（几纳安）。\n\n在阳极和阴极之间加**反向电压** U 来使电子减速。U 增大时，到达阳极的电子越来越少。当电压为 U₀ 时，连速度最大的电子也到达不了阳极——这时它的动能正好全部耗尽：E_kin,max = e · U₀（[[gegenfeldmethode]]）。',
        en: 'A more exact measurement uses a [[fotozelle]]: in an evacuated glass bulb, light falls on a cathode whose material gives off electrons even with visible light. The electrons fly to the anode ring, and a meter shows the photocurrent (a few nanoamperes).\n\nA **counter voltage** U between anode and cathode brakes the electrons. As U increases, fewer and fewer electrons reach the anode. At the voltage U₀ even the fastest electron no longer arrives – its kinetic energy is then used up completely: E_kin,max = e · U₀ ([[gegenfeldmethode]]).'
      }
    },
    {
      type: 'task',
      sim: { cols: ['lam', 'k', 'U', 'I'], locked: ['lam', 'k'] },
      text: {
        de: 'Blaues Licht (436 nm, 100 %). Erhöhe die Gegenspannung, bis der Strom **gerade eben null** wird, und trage diesen Wert ein.',
        zh: '蓝光（436 nm，100 %）。增大反向电压，直到电流**刚好变为零**，并记录这个值。',
        en: 'Blue light (436 nm, 100 %). Increase the counter voltage until the current **just becomes zero**, and record this value.'
      },
      goal: s => s.records.some(r => r.mode === 'cell' && r.lam === 436 && r.I === 0 && r.U - r.U0 <= 0.03 && r.U >= r.U0),
      done: {
        de: 'U₀ ≈ 0,85 V. Die schnellsten Elektronen haben also die Bewegungsenergie 0,85 eV.',
        zh: 'U₀ ≈ 0.85 V。所以速度最大的电子的动能是 0.85 eV。',
        en: 'U₀ ≈ 0.85 V. So the fastest electrons have a kinetic energy of 0.85 eV.'
      }
    },
    {
      type: 'predict',
      sim: { k: 0.5, U: 0, locked: ['lam', 'k', 'U', 'record'] },
      text: {
        de: 'Dieselbe Farbe (436 nm), aber nur noch **halb so helles** Licht. Wie groß ist jetzt die Spannung U₀, bei der der Strom null wird?',
        zh: '同样的颜色（436 nm），但光的亮度**只有一半**。现在使电流变为零的电压 U₀ 是多少？',
        en: 'The same colour (436 nm), but the light is only **half as bright**. How large is the voltage U₀ at which the current becomes zero now?'
      },
      options: [
        { de: 'gleich groß, etwa 0,85 V', zh: '一样，约 0.85 V', en: 'the same, about 0.85 V' },
        { de: 'halb so groß, etwa 0,42 V', zh: '一半，约 0.42 V', en: 'half, about 0.42 V' },
        { de: 'Es fließt gar kein Strom mehr.', zh: '根本没有电流了。', en: 'No current flows at all any more.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['lam', 'k', 'U', 'I'], locked: ['lam', 'k'] },
      text: {
        de: 'Prüfe es mit 50 %: Suche wieder die Spannung, bei der der Strom gerade null wird, und trage sie ein.',
        zh: '用 50 % 的光强检验：再次找出电流刚好为零的电压，并记录。',
        en: 'Check it at 50 %: find the voltage at which the current just becomes zero again, and record it.'
      },
      goal: s => s.records.some(r => r.mode === 'cell' && r.lam === 436 && r.k === 0.5 && r.I === 0 && r.U - r.U0 <= 0.03 && r.U >= r.U0),
      done: {
        de: 'Wieder 0,85 V. Bei schwächerem Licht ist der Strom kleiner (es werden weniger Elektronen herausgelöst), aber die **Energie** der einzelnen Elektronen ist dieselbe. Nach der Wellenvorstellung müsste stärkeres Licht die Elektronen kräftiger „durchschütteln“ – das stimmt hier nicht.',
        zh: '仍然是 0.85 V。光弱时电流较小（打出的电子较少），但每个电子的**能量**是一样的。按照波动观点，光越强，电子应该被“晃动”得越厉害——但在这里并不是这样。',
        en: '0.85 V again. With weaker light the current is smaller (fewer electrons are knocked out), but the **energy** of each electron is the same. According to the wave picture, stronger light ought to “shake” the electrons harder – that is not what happens here.'
      }
    },
    {
      type: 'task',
      sim: { lams: [650, 578, 546, 436, 405, 365], k: 1, cols: ['lam', 'f', 'U', 'I'], locked: ['k'] },
      text: {
        de: 'Bestimme U₀ für mindestens **drei weitere Farben** (Strom gerade null, eintragen). Probiere auch die rote LED (650 nm) aus. Rechts entsteht das U₀-f-Diagramm.',
        zh: '再测定至少**三种颜色**的 U₀（电流刚好为零时记录）。也试一试红色 LED（650 nm）。右边会画出 U₀-f 图。',
        en: 'Determine U₀ for at least **three more colours** (current just zero, record). Also try the red LED (650 nm). The U₀-f diagram builds up on the right.'
      },
      goal: s => new Set(s.records.filter(r => r.mode === 'cell' && r.U0 > 0 && r.I === 0 && r.U - r.U0 <= 0.03 && r.U >= r.U0).map(r => r.lam)).size >= 4,
      done: {
        de: 'Die Punkte liegen auf einer Geraden: U₀ wächst linear mit der Frequenz f. Mit Rot (650 nm) fließt **überhaupt kein** Strom, auch ohne Gegenspannung – unterhalb der [[grenzfrequenz]] gibt es keinen Photoeffekt, egal wie hell das Licht ist.\n\nEinstein erklärte das 1905: Licht besteht aus Energiepaketen der Größe h · f. Ein Paket gibt seine ganze Energie an ein Elektron ab; davon braucht das Elektron die [[austrittsarbeit]] W_A, um das Metall zu verlassen:\n\n<span class="formula">e · U₀ = h · f − W_A</span>\n\nDie Steigung der Geraden ist h/e. Daraus folgt das [[plancksches_wirkungsquantum|plancksche Wirkungsquantum]] h = 6,6 · 10⁻³⁴ J·s.',
        zh: '这些点在一条直线上：U₀ 随频率 f 线性增大。用红光（650 nm）时**根本没有**电流，即使不加反向电压也没有——低于[[grenzfrequenz]]时，不管光多亮，都不会发生光电效应。\n\n爱因斯坦在 1905 年解释了这一点：光由一份一份的能量组成，每一份的大小为 h · f。一份能量全部交给一个电子；电子要用其中的[[austrittsarbeit]] W_A 才能离开金属：\n\n<span class="formula">e · U₀ = h · f − W_A</span>\n\n直线的斜率是 h/e。由此得到[[plancksches_wirkungsquantum]] h = 6.6 × 10⁻³⁴ J·s。',
        en: 'The points lie on a straight line: U₀ grows linearly with the frequency f. With red (650 nm) **no current at all** flows, even without a counter voltage – below the [[grenzfrequenz]] there is no photoelectric effect, however bright the light.\n\nEinstein explained this in 1905: light consists of energy packets of size h · f. One packet gives all its energy to one electron; the electron needs the [[austrittsarbeit]] W_A of it to leave the metal:\n\n<span class="formula">e · U₀ = h · f − W_A</span>\n\nThe slope of the line is h/e. This gives the [[plancksches_wirkungsquantum]] h = 6.6 × 10⁻³⁴ J·s.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[photoeffekt]]: Licht löst Elektronen aus Metallen.</li><li>Die Bewegungsenergie der Elektronen hängt nur von der Frequenz des Lichts ab, nicht von der Helligkeit. Die Helligkeit bestimmt nur, **wie viele** Elektronen herauskommen.</li><li>Unterhalb der [[grenzfrequenz]] f_G = W_A / h gibt es keinen Photoeffekt.</li><li>Einstein: e · U₀ = h · f − W_A, h = 6,63 · 10⁻³⁴ J·s.</li><li>Das Wellenmodell kann das nicht erklären – Licht hat auch Teilchencharakter.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[photoeffekt]]：光把电子从金属中打出来。</li><li>电子的动能只取决于光的频率，而与光的亮度无关。亮度只决定打出来的电子有**多少**。</li><li>低于[[grenzfrequenz]] f_G = W_A / h 时，没有光电效应。</li><li>爱因斯坦：e · U₀ = h · f − W_A，h = 6.63 × 10⁻³⁴ J·s。</li><li>波动模型无法解释这些——光也具有粒子性。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[photoeffekt]]: light knocks electrons out of metals.</li><li>The kinetic energy of the electrons depends only on the frequency of the light, not on its brightness. The brightness only decides **how many** electrons come out.</li><li>Below the [[grenzfrequenz]] f_G = W_A / h there is no photoelectric effect.</li><li>Einstein: e · U₀ = h · f − W_A, h = 6.63 × 10⁻³⁴ J·s.</li><li>The wave model cannot explain this – light also has particle character.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Die Kathode einer Fotozelle wird mit Licht über ihrer Grenzfrequenz beleuchtet. Man macht das Licht doppelt so hell (gleiche Farbe). Was ändert sich?', zh: '用高于截止频率的光照射光电管的阴极。把光的亮度加倍（颜色不变）。什么会改变？', en: 'The cathode of a photocell is lit with light above its threshold frequency. The light is made twice as bright (same colour). What changes?' },
          options: [{ de: 'Es werden mehr Elektronen herausgelöst, ihre größte Bewegungsenergie bleibt gleich.', zh: '打出的电子变多了，但它们的最大动能不变。', en: 'More electrons are knocked out; their greatest kinetic energy stays the same.' }, { de: 'Die Elektronen werden schneller, ihre Anzahl bleibt gleich.', zh: '电子变快了，但数目不变。', en: 'The electrons get faster; their number stays the same.' }, { de: 'Nichts ändert sich.', zh: '什么都不变。', en: 'Nothing changes.' }],
          answer: 0,
          explain: { de: 'Doppelt so helles Licht gleicher Farbe heißt: doppelt so viele Photonen, jedes mit derselben Energie h · f. Es werden also mehr Elektronen herausgelöst, aber jedes bekommt höchstens h · f − W_A – genau wie vorher.', zh: '同样颜色、亮度加倍的光意味着：光子数加倍，每个光子的能量 h · f 不变。所以逸出的电子更多，但每个电子获得的能量最多仍是 h · f − W_A——和原来一样。', en: 'Light of the same colour but twice as bright means twice as many photons, each with the same energy h · f. So more electrons are released, but each gets at most h · f − W_A – exactly as before.' }
        },
        {
          q: { de: 'Eine Metallplatte hat die Austrittsarbeit 2,0 eV. Licht mit Photonenenergie 3,0 eV fällt darauf. Welche größte Bewegungsenergie haben die herausgelösten Elektronen?', zh: '某金属板的逸出功为 2.0 eV。光子能量为 3.0 eV 的光照射到它上面。打出的电子的最大动能是多少？', en: 'A metal plate has a work function of 2.0 eV. Light with a photon energy of 3.0 eV falls on it. What greatest kinetic energy do the electrons knocked out have?' },
          options: [{ de: '1,0 eV', zh: '1.0 eV', en: '1.0 eV' }, { de: '5,0 eV', zh: '5.0 eV', en: '5.0 eV' }, { de: '3,0 eV', zh: '3.0 eV', en: '3.0 eV' }],
          answer: 0,
          explain: { de: 'Einstein: E_kin,max = h · f − W_A = 3,0 eV − 2,0 eV = 1,0 eV. Vom Photon bleibt nach dem Herauslösen nur der Rest als Bewegungsenergie.', zh: '爱因斯坦光电方程：E_kin,max = h · f − W_A = 3.0 eV − 2.0 eV = 1.0 eV。光子的能量用于使电子逸出后，只有剩下的部分成为动能。', en: 'Einstein: E_kin,max = h · f − W_A = 3.0 eV − 2.0 eV = 1.0 eV. After the electron has been released, only the rest of the photon energy is left as kinetic energy.' }
        },
        {
          q: { de: 'Warum löst auch sehr helles rotes Licht aus Zink keine Elektronen heraus?', zh: '为什么即使是很亮的红光也不能从锌中打出电子？', en: 'Why does even very bright red light knock no electrons out of zinc?' },
          options: [{ de: 'Jedes einzelne Photon hat zu wenig Energie für die Austrittsarbeit.', zh: '每一个光子的能量都不够逸出功。', en: 'Each single photon has too little energy for the work function.' }, { de: 'Rotes Licht ist zu schwach – mit noch mehr Helligkeit klappt es.', zh: '红光太弱——再亮一些就可以了。', en: 'Red light is too weak – with even more brightness it works.' }, { de: 'Rotes Licht wird von Zink vollständig reflektiert.', zh: '红光被锌全部反射了。', en: 'Red light is completely reflected by zinc.' }],
          answer: 0,
          explain: { de: 'Ein Photon gibt seine Energie an ein einzelnes Elektron ab. Ein rotes Photon hat knapp 2 eV, Zink braucht aber etwa 4,3 eV pro Elektron. Mehr Helligkeit bedeutet nur mehr solcher zu schwachen Photonen – es bleibt dabei.', zh: '一个光子把能量交给单个电子。一个红光光子的能量不到 2 eV，而锌每释放一个电子大约需要 4.3 eV。再亮也只是多了这种能量不够的光子——结果还是一样。', en: 'A photon gives its energy to a single electron. A red photon has just under 2 eV, but zinc needs about 4.3 eV per electron. More brightness only means more of these too-weak photons – nothing changes.' }
        }
      ]
    }
  ]
});
