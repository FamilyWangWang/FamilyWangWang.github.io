/* C-D05 · Aminosäuren und Proteine / 氨基酸与蛋白质 / Amino acids and proteins */
Lab.lesson({
  id: 'C-D05',
  requires: [{ src: 'sims/pep3d.js', module: true }],
  sim: () => Sims.pep3d({ view: 'aa', aa: 'gly' }),
  steps: [
    {
      type: 'explain',
      sim: { view: 'aa', aa: 'gly', zw: false, linked: false, fold: 'stretch', reset: true, locked: ['view', 'aa', 'zw', 'link', 'fold'] },
      text: {
        de: 'Muskeln, Haare, Enzyme, Antikörper, das Hämoglobin im Blut – sie alle sind [[protein]]e. Proteine sind lange Ketten aus **[[aminosaeure]]n**; in Lebewesen kommen 20 verschiedene vor.\n\nJede dieser Aminosäuren hat denselben Bauplan: An einem C-Atom sitzen eine **Aminogruppe –NH₂**, eine **Carboxylgruppe –COOH**, ein H-Atom und eine **Seitenkette R**. Weil Amino- und Carboxylgruppe am selben (dem α-)C-Atom hängen, heißen sie α-Aminosäuren.',
        zh: '肌肉、头发、酶、抗体、血液中的血红蛋白——它们都是[[protein]]。蛋白质是由**[[aminosaeure]]**组成的长链；生物体中有 20 种不同的氨基酸。\n\n这些氨基酸的结构都一样：一个碳原子上连着一个**氨基 –NH₂**、一个**羧基 –COOH**、一个氢原子和一条**侧链 R**。因为氨基和羧基连在同一个（α-）碳原子上，所以叫做 α-氨基酸。',
        en: 'Muscles, hair, enzymes, antibodies, the haemoglobin in blood – they are all [[protein]]s. Proteins are long chains of **[[aminosaeure]]s**; 20 different ones occur in living things.\n\nEach of these amino acids has the same plan: one C atom carries an **amino group –NH₂**, a **carboxyl group –COOH**, an H atom and a **side chain R**. Because the amino and the carboxyl group sit on the same (alpha) C atom, they are called α-amino acids.'
      }
    },
    {
      type: 'task',
      sim: { view: 'aa', aa: 'gly', zw: false, linked: false, fold: 'stretch', locked: ['view', 'zw', 'link', 'fold'] },
      text: {
        de: 'Vergleiche Glycin, Alanin und Serin. Drehe die Moleküle.',
        zh: '比较甘氨酸、丙氨酸和丝氨酸。转动这些分子。',
        en: 'Compare glycine, alanine and serine. Turn the molecules.'
      },
      goal: s => ['gly', 'ala', 'ser'].every(a => s.seen.includes('aa:' + a)),
      done: {
        de: 'Die drei unterscheiden sich nur in der Seitenkette: H (Glycin), CH₃ (Alanin), CH₂OH (Serin). Die Seitenketten bestimmen später die Eigenschaften des Proteins – unpolar, polar, sauer oder basisch.\n\nAußer bei Glycin trägt das α-C-Atom vier verschiedene Gruppen: Die Aminosäuren sind **chiral**. In Proteinen kommen fast nur die L-Formen vor.',
        zh: '这三种氨基酸只是侧链不同：H（甘氨酸）、CH₃（丙氨酸）、CH₂OH（丝氨酸）。侧链决定了蛋白质日后的性质——非极性、极性、酸性或碱性。\n\n除甘氨酸外，α-碳原子上连着四个不同的基团：这些氨基酸是**手性**的。蛋白质中几乎只有 L 型氨基酸。',
        en: 'The three differ only in their side chain: H (glycine), CH₃ (alanine), CH₂OH (serine). The side chains later decide the properties of the protein – non-polar, polar, acidic or basic.\n\nExcept in glycine the α-C atom carries four different groups: the amino acids are **chiral**. Proteins contain almost only the L forms.'
      }
    },
    {
      type: 'predict',
      sim: { view: 'aa', aa: 'ala', zw: false, linked: false, fold: 'stretch', locked: ['view', 'aa', 'zw', 'link', 'fold'] },
      text: {
        de: 'Eine Aminosäure enthält eine saure Gruppe (–COOH) und eine basische Gruppe (–NH₂, mit freiem Elektronenpaar). Im Kristall und in Wasser reagieren die beiden miteinander. Was passiert?',
        zh: '氨基酸中既有酸性基团（–COOH），又有碱性基团（–NH₂，带有孤电子对）。在晶体和水中，这两个基团会互相反应。会发生什么？',
        en: 'An amino acid contains an acidic group (–COOH) and a basic group (–NH₂, with a lone pair). In the crystal and in water the two react with each other. What happens?'
      },
      options: [
        { de: 'Das Proton der COOH-Gruppe wandert an die NH₂-Gruppe.', zh: 'COOH 基团的质子转移到 NH₂ 基团上。', en: 'The proton of the COOH group moves to the NH₂ group.' },
        { de: 'Die NH₂-Gruppe gibt ein Proton an die COOH-Gruppe ab.', zh: 'NH₂ 基团把一个质子交给 COOH 基团。', en: 'The NH₂ group gives a proton to the COOH group.' },
        { de: 'Die beiden Gruppen verbinden sich unter Abspaltung von Wasser zu einem Ring.', zh: '两个基团脱去水，连接成一个环。', en: 'The two groups join into a ring, giving off water.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { view: 'aa', aa: 'ala', zw: false, linked: false, fold: 'stretch', locked: ['view', 'link', 'fold'] },
      text: {
        de: 'Schalte das Zwitterion ein.',
        zh: '切换到两性离子形式。',
        en: 'Switch on the zwitterion.'
      },
      goal: s => ['gly', 'ala', 'ser'].some(a => s.seen.includes('zw:' + a)),
      done: {
        de: 'H₂N–CHR–COOH → H₃N⁺–CHR–COO⁻\n\nEine Säure-Base-Reaktion innerhalb des Moleküls: Es entsteht ein **Zwitterion** mit einer positiven und einer negativen Ladung. Darum sind Aminosäuren salzartig: Sie sind wasserlöslich und zersetzen sich beim Erhitzen, bevor sie schmelzen (Glycin bei etwa 230 °C).',
        zh: 'H₂N–CHR–COOH → H₃N⁺–CHR–COO⁻\n\n这是分子内部的酸碱反应：生成了带一个正电荷和一个负电荷的**两性离子**。所以氨基酸具有类似盐的性质：它们易溶于水，加热时还没熔化就先分解了（甘氨酸约在 230 °C 分解）。',
        en: 'H₂N–CHR–COOH → H₃N⁺–CHR–COO⁻\n\nAn acid–base reaction inside the molecule: a **zwitterion** forms with one positive and one negative charge. That is why amino acids are salt-like: they dissolve in water and decompose on heating before they melt (glycine at about 230 °C).'
      }
    },
    {
      type: 'predict',
      sim: { view: 'pep', aa: 'ala', zw: false, linked: false, fold: 'stretch', locked: ['view', 'link', 'fold'] },
      text: {
        de: 'Die Carboxylgruppe des Glycins reagiert mit der Aminogruppe des Alanins. Welches kleine Molekül wird dabei abgespalten?',
        zh: '甘氨酸的羧基与丙氨酸的氨基发生反应。反应中脱去的是哪种小分子？',
        en: 'The carboxyl group of glycine reacts with the amino group of alanine. Which small molecule is split off?'
      },
      options: [
        { de: 'Kohlenstoffdioxid CO₂', zh: '二氧化碳 CO₂', en: 'carbon dioxide CO₂' },
        { de: 'Wasser H₂O', zh: '水 H₂O', en: 'water H₂O' },
        { de: 'Ammoniak NH₃', zh: '氨 NH₃', en: 'ammonia NH₃' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { view: 'pep', aa: 'ala', zw: false, linked: false, fold: 'stretch', locked: ['view', 'fold'] },
      text: {
        de: 'Verknüpfe Glycin und Alanin.',
        zh: '把甘氨酸和丙氨酸连接起来。',
        en: 'Link glycine and alanine.'
      },
      goal: s => s.seen.includes('link'),
      done: {
        de: 'Aus der OH-Gruppe des Glycins und einem H-Atom der Aminogruppe des Alanins entsteht Wasser – eine **Kondensation**. Die neue Bindung –CO–NH– heißt [[peptidbindung]].\n\nDas Dipeptid Gly-Ala hat noch eine freie Aminogruppe (links) und eine freie Carboxylgruppe (rechts) – die Kette kann also an beiden Enden weiterwachsen. Ab etwa 100 Aminosäuren spricht man von einem Protein.\n\nDie Peptidgruppe ist eben: Die C–N-Bindung (133 pm) ist kürzer als eine normale Einfachbindung (147 pm) und nicht frei drehbar.',
        zh: '甘氨酸的 OH 基团和丙氨酸氨基上的一个氢原子结合成水——这是**缩合反应**。新形成的 –CO–NH– 键叫做[[peptidbindung]]。\n\n二肽 Gly-Ala 仍有一个游离的氨基（左边）和一个游离的羧基（右边）——所以链可以在两端继续增长。大约从 100 个氨基酸起，就称为蛋白质。\n\n肽基是平面的：C–N 键（133 pm）比普通单键（147 pm）短，不能自由旋转。',
        en: 'The OH group of glycine and one H atom of alanine’s amino group form water – a **condensation**. The new bond –CO–NH– is called a [[peptidbindung]].\n\nThe dipeptide Gly-Ala still has a free amino group (left) and a free carboxyl group (right) – so the chain can grow at both ends. From about 100 amino acids on it is called a protein.\n\nThe peptide group is planar: the C–N bond (133 pm) is shorter than a normal single bond (147 pm) and cannot rotate freely.'
      }
    },
    {
      type: 'task',
      sim: { view: 'chain', aa: 'ala', zw: false, linked: true, fold: 'stretch', locked: ['view'] },
      text: {
        de: 'Hier ist eine Kette aus 10 Aminosäuren, gestreckt. Falte sie zur α-Helix und vergleiche Länge und H-Brücken.',
        zh: '这是一条由 10 个氨基酸组成的伸展链。把它折叠成 α-螺旋，比较长度和氢键。',
        en: 'Here is a stretched chain of 10 amino acids. Fold it into an α-helix and compare length and hydrogen bonds.'
      },
      goal: s => s.seen.includes('fold:helix'),
      done: {
        de: 'In der **α-Helix** windet sich die Kette wie eine Schraube: 3,6 Aminosäuren pro Windung. Jede C=O-Gruppe bildet eine [[wasserstoffbruecke]] zur N–H-Gruppe der viertnächsten Aminosäure. Die Seitenketten (violett) zeigen nach außen.\n\nNeben der Helix gibt es das **β-Faltblatt**, in dem gestreckte Kettenabschnitte nebeneinander liegen und über H-Brücken verbunden sind. Diese Muster heißen **Sekundärstruktur**; wie sich die ganze Kette faltet, ist die Tertiärstruktur. Hitze zerstört die H-Brücken – das Protein **denaturiert** (Eiklar wird beim Kochen fest).',
        zh: '在 **α-螺旋**中，链像螺丝一样盘旋：每圈 3.6 个氨基酸。每个 C=O 基团都与其后第四个氨基酸的 N–H 基团形成[[wasserstoffbruecke]]。侧链（紫色）朝外。\n\n除了螺旋，还有 **β-折叠**：伸展的链段并排排列，通过氢键连接。这些结构模式叫做**二级结构**；整条链怎样折叠是三级结构。加热会破坏氢键——蛋白质**变性**（煮鸡蛋时蛋清会凝固）。',
        en: 'In the **α-helix** the chain winds like a screw: 3.6 amino acids per turn. Each C=O group forms a [[wasserstoffbruecke]] to the N–H group of the amino acid four places on. The side chains (violet) point outwards.\n\nBesides the helix there is the **β-pleated sheet**, in which stretched sections of chain lie side by side, linked by hydrogen bonds. These patterns are the **secondary structure**; how the whole chain folds is the tertiary structure. Heat breaks the hydrogen bonds – the protein **denatures** (egg white sets when cooked).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche funktionellen Gruppen hat jede α-Aminosäure?', zh: '每个 α-氨基酸都有哪些官能团？', en: 'Which functional groups does every α-amino acid have?' },
          options: [{ de: 'eine Aminogruppe und eine Carboxylgruppe', zh: '一个氨基和一个羧基', en: 'an amino group and a carboxyl group' }, { de: 'eine Hydroxygruppe und eine Estergruppe', zh: '一个羟基和一个酯基', en: 'a hydroxy group and an ester group' }, { de: 'zwei Aminogruppen', zh: '两个氨基', en: 'two amino groups' }],
          answer: 0,
          explain: { de: '–NH₂ und –COOH am selben C-Atom; dazu H und die Seitenkette R.', zh: '同一个碳原子上连着 –NH₂ 和 –COOH，另外还有 H 和侧链 R。', en: '–NH₂ and –COOH on the same C atom, plus H and the side chain R.' }
        },
        {
          q: { de: 'Wie heißt die Bindung, die zwei Aminosäuren verknüpft?', zh: '把两个氨基酸连接起来的键叫什么？', en: 'What is the bond that links two amino acids called?' },
          options: [{ de: 'Esterbindung', zh: '酯键', en: 'ester bond' }, { de: 'Wasserstoffbrücke', zh: '氢键', en: 'hydrogen bond' }, { de: 'Peptidbindung', zh: '肽键', en: 'peptide bond' }],
          answer: 2,
          explain: { de: '–CO–NH–: eine Elektronenpaarbindung zwischen dem C der Carboxylgruppe und dem N der Aminogruppe; dabei wird Wasser abgespalten.', zh: '–CO–NH–：羧基的碳原子与氨基的氮原子之间的共价键；同时脱去水。', en: '–CO–NH–: a covalent bond between the C of the carboxyl group and the N of the amino group; water is split off.' }
        },
        {
          q: { de: 'Was hält eine α-Helix in ihrer Form?', zh: '是什么使 α-螺旋保持它的形状？', en: 'What holds an α-helix in shape?' },
          options: [{ de: 'Ionenbindungen zwischen den Seitenketten', zh: '侧链之间的离子键', en: 'ionic bonds between the side chains' }, { de: 'Wasserstoffbrücken zwischen C=O- und N–H-Gruppen der Kette', zh: '链上 C=O 基团与 N–H 基团之间的氢键', en: 'hydrogen bonds between C=O and N–H groups of the chain' }, { de: 'Peptidbindungen zwischen jeder vierten Aminosäure', zh: '每隔四个氨基酸之间的肽键', en: 'peptide bonds between every fourth amino acid' }],
          answer: 1,
          explain: { de: 'C=O der Aminosäure n und N–H der Aminosäure n + 4 bilden eine H-Brücke – alle zeigen etwa entlang der Helixachse.', zh: '第 n 个氨基酸的 C=O 与第 n + 4 个氨基酸的 N–H 形成氢键——这些氢键大致都沿着螺旋轴的方向。', en: 'C=O of amino acid n and N–H of amino acid n + 4 form a hydrogen bond – they all point roughly along the helix axis.' }
        },
        {
          q: { de: 'Warum wird Eiklar beim Kochen fest?', zh: '为什么煮鸡蛋时蛋清会凝固？', en: 'Why does egg white set when cooked?' },
          options: [{ de: 'Die Proteine denaturieren: H-Brücken brechen, die Ketten entfalten und verkleben.', zh: '蛋白质变性：氢键断裂，肽链展开并粘在一起。', en: 'The proteins denature: hydrogen bonds break, the chains unfold and stick together.' }, { de: 'Die Peptidbindungen werden gespalten.', zh: '肽键断裂了。', en: 'The peptide bonds are split.' }, { de: 'Das Wasser verdampft vollständig.', zh: '水全部蒸发了。', en: 'The water evaporates completely.' }],
          answer: 0,
          explain: { de: 'Die Abfolge der Aminosäuren bleibt erhalten; nur die räumliche Faltung geht verloren.', zh: '氨基酸的排列顺序不变；失去的只是空间折叠结构。', en: 'The sequence of amino acids stays; only the spatial folding is lost.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { view: 'chain', aa: 'ala', zw: false, linked: true, fold: 'helix', locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[aminosaeure]]n: H₂N–CHR–COOH; 20 verschiedene Seitenketten R; außer Glycin chiral.</li><li>In Wasser und im Kristall liegen sie als Zwitterion H₃N⁺–CHR–COO⁻ vor.</li><li>Kondensation: –COOH + H₂N– → –CO–NH– ([[peptidbindung]]) + H₂O.</li><li>[[protein]]e sind lange Peptidketten; Sekundärstruktur: α-Helix und β-Faltblatt, gehalten von [[wasserstoffbruecke]]n.</li><li>Hitze, Säuren oder Schwermetallsalze zerstören die Faltung: Denaturierung.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[aminosaeure]]：H₂N–CHR–COOH；有 20 种不同的侧链 R；除甘氨酸外都是手性的。</li><li>在水中和晶体中以两性离子 H₃N⁺–CHR–COO⁻ 的形式存在。</li><li>缩合：–COOH + H₂N– → –CO–NH–（[[peptidbindung]]）+ H₂O。</li><li>[[protein]]是很长的肽链；二级结构有 α-螺旋和 β-折叠，靠[[wasserstoffbruecke]]维持。</li><li>加热、酸或重金属盐会破坏折叠：蛋白质变性。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[aminosaeure]]s: H₂N–CHR–COOH; 20 different side chains R; all except glycine chiral.</li><li>In water and in the crystal they exist as the zwitterion H₃N⁺–CHR–COO⁻.</li><li>Condensation: –COOH + H₂N– → –CO–NH– ([[peptidbindung]]) + H₂O.</li><li>[[protein]]s are long peptide chains; secondary structure: α-helix and β-pleated sheet, held by [[wasserstoffbruecke]]s.</li><li>Heat, acids or heavy-metal salts destroy the folding: denaturation.</li></ul>'
      }
    }
  ]
});
