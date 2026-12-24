/* C-D11 · Elektrophile Substitution am Aromaten / 芳香族亲电取代 / Electrophilic aromatic substitution */
Lab.lesson({
  id: 'C-D11',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'sear', schemes: ['sear'] }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'sear', schemes: ['sear'], f: 0, reset: true, noArrows: true, locked: ['nav'] },
      text: {
        de: 'Ethen entfärbt Bromwasser sofort: Brom lagert sich an die Doppelbindung an. Mit [[benzol]] passiert dabei nichts – obwohl man Benzol oft mit drei Doppelbindungen zeichnet.\n\nErst mit einem [[katalysator]], Eisen(III)-bromid FeBr₃, reagieren Benzol und Brom. Es entsteht aber kein Additionsprodukt, sondern Brombenzol und Bromwasserstoff:\n\n<span class="formula">C₆H₆ + Br₂ → C₆H₅Br + HBr</span>\n\nEin H-Atom am Ring wird durch ein Br-Atom ersetzt: eine **[[substitution]]**.',
        zh: '乙烯能立即使溴水褪色：溴加成到双键上。而[[benzol]]却不会这样反应——尽管人们常常把苯画成含有三个双键。\n\n只有加入[[katalysator]]溴化铁(III) FeBr₃，苯才和溴反应。但生成的不是加成产物，而是溴苯和溴化氢：\n\n<span class="formula">C₆H₆ + Br₂ → C₆H₅Br + HBr</span>\n\n环上的一个 H 原子被 Br 原子取代：这是**[[substitution]]**。',
        en: 'Ethene decolourises bromine water at once: bromine adds on to the double bond. With [[benzol]] nothing happens – although benzene is often drawn with three double bonds.\n\nOnly with a [[katalysator]], iron(III) bromide FeBr₃, do benzene and bromine react. But no addition product forms – instead bromobenzene and hydrogen bromide:\n\n<span class="formula">C₆H₆ + Br₂ → C₆H₅Br + HBr</span>\n\nAn H atom on the ring is replaced by a Br atom: a **[[substitution]]**.'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'sear', schemes: ['sear'], f: 0, noArrows: false, locked: [] },
      text: {
        de: 'Schalte die Reaktion bis zum σ-Komplex (Schritt 3) weiter. Achte darauf, wohin das FeBr₃ greift und welches Br-Atom positiv wird.',
        zh: '把反应点到 σ 络合物（第 3 步）。注意 FeBr₃ 抓住了哪里，哪个 Br 原子变成正电。',
        en: 'Step the reaction on to the σ complex (step 3). Watch where the FeBr₃ binds and which Br atom becomes positive.'
      },
      goal: s => s.seen.includes('sear:2'),
      done: {
        de: 'Das Fe-Atom im FeBr₃ hat eine Elektronenlücke. Ein Br-Atom des Br₂ bindet mit einem freien Elektronenpaar daran. Dadurch wird das Br₂ stark **polarisiert**: Das äußere Br-Atom wird positiv (δ+) – ein starkes **[[elektrophil]]**.\n\nZwei π-Elektronen des Rings greifen dieses Br an. So entsteht der **σ-Komplex**: Ein C-Atom hat jetzt vier Einfachbindungen (zwei zum Ring, je eine zu H und Br), die positive Ladung ist über drei C-Atome des Rings verteilt ([[mesomerie]]) – im Modell ist nur eine der Grenzformeln gezeigt. Das [[aromat]]ische System ist unterbrochen – das kostet viel Energie, darum braucht dieser Schritt den Katalysator.',
        zh: 'FeBr₃ 中的 Fe 原子有一个电子空位。Br₂ 中的一个 Br 原子用孤对电子与它结合。于是 Br₂ 被强烈**极化**：外侧的 Br 原子带正电（δ+）——成为很强的**[[elektrophil]]**。\n\n环上的两个 π 电子进攻这个 Br。于是生成**σ 络合物**：一个 C 原子现在连有四个原子（包括 H 和 Br），正电荷分布在环上的三个 C 原子上（[[mesomerie]]）——模型中只画出了其中一种极限式。[[aromat]]体系被打断——这需要很多能量，所以这一步需要催化剂。',
        en: 'The Fe atom in FeBr₃ has an electron gap. One Br atom of Br₂ binds to it with a lone pair. This strongly **polarises** the Br₂: the outer Br atom becomes positive (δ+) – a strong **[[elektrophil]]**.\n\nTwo π electrons of the ring attack this Br. The **σ complex** forms: one C atom now has four partners (H and Br), and the positive charge is spread over three C atoms of the ring ([[mesomerie]]) – the model shows only one of the resonance structures. The [[aromat]]ic system is broken – that costs a lot of energy, which is why this step needs the catalyst.'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'sear', schemes: ['sear'], f: 2, noArrows: true, locked: ['nav'] },
      text: {
        de: 'Der σ-Komplex trägt eine positive Ladung, daneben liegt das Ion FeBr₄⁻. Wie geht es weiter zum Endprodukt Brombenzol?',
        zh: 'σ 络合物带正电，旁边是 FeBr₄⁻ 离子。接下来如何生成最终产物溴苯？',
        en: 'The σ complex carries a positive charge, and the ion FeBr₄⁻ is next to it. How does it go on to the final product bromobenzene?'
      },
      options: [
        { de: 'Ein Br⁻ lagert sich an das positive C-Atom an.', zh: '一个 Br⁻ 加到带正电的 C 原子上。', en: 'A Br⁻ adds on to the positive C atom.' },
        { de: 'Das C-Atom mit dem Br gibt sein H-Atom als H⁺ ab.', zh: '连着 Br 的那个 C 原子把它的 H 原子以 H⁺ 形式脱去。', en: 'The C atom carrying the Br gives up its H atom as H⁺.' },
        { de: 'Ein zweites Br₂-Molekül greift den Ring an.', zh: '第二个 Br₂ 分子进攻苯环。', en: 'A second Br₂ molecule attacks the ring.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { scheme: 'sear', schemes: ['sear'], f: 2, noArrows: false, locked: [] },
      text: {
        de: 'Schalte bis zu den Produkten weiter.',
        zh: '继续点到产物。',
        en: 'Step on to the products.'
      },
      goal: s => s.seen.includes('sear:3'),
      done: {
        de: 'Ein Br⁻ aus dem FeBr₄⁻ nimmt das H⁺ auf: HBr entsteht, und FeBr₃ ist wieder frei – es wird nicht verbraucht. Die beiden Elektronen der C–H-Bindung schließen den Ring wieder zum aromatischen System.\n\nDarum **Substitution statt Addition**: Würde sich Br⁻ anlagern, wäre der Ring dauerhaft nicht mehr aromatisch. Das aromatische System ist aber besonders energiearm und stabil – es bildet sich zurück. Weil das angreifende Teilchen ein Elektrophil ist, heißt der Mechanismus **elektrophile aromatische Substitution (S<sub>E</sub>Ar)**.',
        zh: 'FeBr₄⁻ 中的一个 Br⁻ 接受这个 H⁺：生成 HBr，FeBr₃ 重新被释放——它没有被消耗。C–H 键的两个电子使苯环重新闭合成芳香体系。\n\n所以是**取代而不是加成**：如果 Br⁻ 加上去，苯环就会永久失去芳香性。而芳香体系能量特别低、特别稳定——所以它会重新形成。由于进攻的粒子是亲电试剂，这个机理叫做**芳香族亲电取代（S<sub>E</sub>Ar）**。',
        en: 'A Br⁻ from the FeBr₄⁻ takes up the H⁺: HBr forms, and FeBr₃ is free again – it is not used up. The two electrons of the C–H bond close the ring back into the aromatic system.\n\nThat is why **substitution instead of addition**: if Br⁻ added on, the ring would no longer be aromatic for good. But the aromatic system is especially low in energy and stable – it re-forms. Because the attacking particle is an electrophile, the mechanism is called **electrophilic aromatic substitution (S<sub>E</sub>Ar)**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Aufgabe hat das FeBr₃ bei der Bromierung von Benzol?', zh: '在苯的溴化反应中 FeBr₃ 起什么作用？', en: 'What job does FeBr₃ do in the bromination of benzene?' },
          options: [
            { de: 'Es polarisiert das Br₂ und wird am Ende zurückgebildet.', zh: '它使 Br₂ 极化，最后又重新生成。', en: 'It polarises the Br₂ and is re-formed at the end.' },
            { de: 'Es liefert das Brom-Atom, das in den Ring eingebaut wird.', zh: '它提供进入苯环的溴原子。', en: 'It supplies the bromine atom that ends up in the ring.' },
            { de: 'Es nimmt den Wasserstoff auf und wird dabei verbraucht.', zh: '它吸收氢并因此被消耗。', en: 'It takes up the hydrogen and is used up.' }
          ],
          answer: 0,
          explain: { de: 'FeBr₃ ist ein Katalysator: Es bindet ein Br-Atom des Br₂ und macht das andere positiv. Am Ende gibt FeBr₄⁻ ein Br⁻ an das H⁺ ab und liegt wieder als FeBr₃ vor.', zh: 'FeBr₃ 是催化剂：它结合 Br₂ 中的一个 Br 原子，使另一个 Br 带正电。最后 FeBr₄⁻ 把一个 Br⁻ 交给 H⁺，又变回 FeBr₃。', en: 'FeBr₃ is a catalyst: it binds one Br atom of Br₂ and makes the other one positive. At the end FeBr₄⁻ hands a Br⁻ to the H⁺ and is FeBr₃ again.' }
        },
        {
          q: { de: 'Warum reagiert Benzol mit Brom unter Substitution und nicht unter Addition?', zh: '为什么苯与溴发生取代而不是加成？', en: 'Why does benzene react with bromine by substitution and not by addition?' },
          options: [
            { de: 'Weil bei der Substitution das stabile aromatische System erhalten bleibt.', zh: '因为取代反应能保留稳定的芳香体系。', en: 'Because substitution keeps the stable aromatic system.' },
            { de: 'Weil Benzol gar keine π-Elektronen besitzt.', zh: '因为苯根本没有 π 电子。', en: 'Because benzene has no π electrons at all.' },
            { de: 'Weil Brom-Atome zu groß für eine Addition sind.', zh: '因为溴原子太大，无法加成。', en: 'Because bromine atoms are too big for an addition.' }
          ],
          answer: 0,
          explain: { de: 'Benzol hat sechs delokalisierte π-Elektronen. Nach einer Addition wäre dieses besonders energiearme System zerstört; nach der Abgabe von H⁺ ist es wiederhergestellt.', zh: '苯有六个离域 π 电子。加成后这个能量特别低的体系会被破坏；而脱去 H⁺ 后它又恢复了。', en: 'Benzene has six delocalised π electrons. An addition would destroy this especially low-energy system; after the loss of H⁺ it is restored.' }
        },
        {
          q: { de: 'Was ist bei dieser Reaktion das Elektrophil?', zh: '这个反应中的亲电试剂是什么？', en: 'What is the electrophile in this reaction?' },
          options: [
            { de: 'das positiv polarisierte Br-Atom des Br₂', zh: 'Br₂ 中被极化而带正电的 Br 原子', en: 'the positively polarised Br atom of Br₂' },
            { de: 'das Br⁻-Ion im FeBr₄⁻', zh: 'FeBr₄⁻ 中的 Br⁻ 离子', en: 'the Br⁻ ion in FeBr₄⁻' },
            { de: 'der Benzolring', zh: '苯环', en: 'the benzene ring' }
          ],
          answer: 0,
          explain: { de: 'Ein Elektrophil sucht Elektronen. Das Brᵟ⁺ wird von den π-Elektronen des Rings angegriffen. Der Ring ist der Elektronenspender, Br⁻ ist ein Teilchen mit Elektronenüberschuss.', zh: '亲电试剂寻找电子。Brᵟ⁺ 受到环上 π 电子的进攻。苯环是电子给予体，Br⁻ 是电子过剩的粒子。', en: 'An electrophile looks for electrons. The Brᵟ⁺ is attacked by the π electrons of the ring. The ring is the electron donor, and Br⁻ is a particle with surplus electrons.' }
        }
      ]
    }
  ]
});
