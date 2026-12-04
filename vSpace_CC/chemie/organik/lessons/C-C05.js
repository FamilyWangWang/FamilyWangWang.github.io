/* C-C05 · Ester / 酯 / Esters */
Lab.lesson({
  id: 'C-C05',
  requires: [{ src: 'sims/ester3d.js', module: true }],
  sim: () => Sims.ester3d({ acid: 'essig', alc: 'ethanol' }),
  steps: [
    {
      type: 'explain',
      sim: { acid: 'essig', alc: 'ethanol', reacted: false, n: 1, mark: false, hide: true, reset: true, locked: ['acid', 'alc', 'react', 'n', 'mark'] },
      text: {
        de: 'Eine [[carbonsaeure]] und ein [[alkohol]] können miteinander reagieren. Dabei entsteht ein [[ester]] – und Wasser. Die Reaktion heißt [[veresterung]]; sie läuft nur langsam und braucht etwas konzentrierte Schwefelsäure als [[katalysator]].\n\nLinks siehst du Ethansäure (Essigsäure), rechts Ethanol.',
        zh: '[[carbonsaeure]]和[[alkohol]]可以相互反应，生成[[ester]]——还有水。这个反应叫作[[veresterung]]；它进行得很慢，需要少量浓硫酸作[[katalysator]]。\n\n左边是乙酸（醋酸），右边是乙醇。',
        en: 'A [[carbonsaeure]] and an [[alkohol]] can react with each other. This forms an [[ester]] – and water. The reaction is called [[veresterung]]; it is slow and needs a little concentrated sulfuric acid as a [[katalysator]].\n\nOn the left you see ethanoic acid (acetic acid), on the right ethanol.'
      }
    },
    {
      type: 'predict',
      sim: { acid: 'essig', alc: 'ethanol', reacted: false, locked: ['acid', 'alc', 'react', 'n', 'mark'] },
      text: {
        de: 'Beide Moleküle haben eine OH-Gruppe. Aus welchen Atomen bildet sich das Wasser?',
        zh: '两种分子都有 OH 基团。生成的水由哪些原子组成？',
        en: 'Both molecules have an OH group. Which atoms form the water?'
      },
      options: [
        { de: 'aus der OH-Gruppe der Säure und dem H-Atom der OH-Gruppe des Alkohols', zh: '由酸的 OH 基团和醇的 OH 基团上的 H 原子组成', en: 'from the OH group of the acid and the H atom of the alcohol’s OH group' },
        { de: 'aus dem H-Atom der COOH-Gruppe und der OH-Gruppe des Alkohols', zh: '由 COOH 基团上的 H 原子和醇的 OH 基团组成', en: 'from the H atom of the COOH group and the OH group of the alcohol' },
        { de: 'aus zwei H-Atomen der Kette des Alkohols und seinem O-Atom', zh: '由醇碳链上的两个 H 原子和它的 O 原子组成', en: 'from two H atoms of the alcohol’s chain and its O atom' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { acid: 'essig', alc: 'ethanol', reacted: false, locked: ['acid', 'alc', 'n'] },
      text: {
        de: 'Chemiker haben das mit einem Trick geklärt: Sie verwenden Ethanol, dessen O-Atom ein schweres Isotop ist (¹⁸O). Markiere das O-Atom des Alkohols und lass die beiden reagieren.',
        zh: '化学家用一个技巧弄清了这个问题：他们使用 O 原子为重同位素（¹⁸O）的乙醇。标记醇的 O 原子，然后让两者发生反应。',
        en: 'Chemists settled this with a trick: they use ethanol whose O atom is a heavy isotope (¹⁸O). Label the alcohol’s O atom and let the two react.'
      },
      goal: s => s.reacted && s.mark,
      done: {
        de: 'Das ¹⁸O landet im Ester, nicht im Wasser. Also stammt das O-Atom des Wassers aus der Säure: Die Säure gibt ihre OH-Gruppe ab, der Alkohol das H-Atom seiner OH-Gruppe. Säurerest und Alkoholrest verbinden sich über das O-Atom des Alkohols.\n\nCH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O\n\nEs ist Ethansäureethylester entstanden (Essigsäureethylester), ein Lösungsmittel in Klebstoffen und Nagellackentfernern.',
        zh: '¹⁸O 出现在酯中，而不在水中。所以水中的 O 原子来自酸：酸失去它的 OH 基团，醇失去其 OH 基团上的 H 原子。酸的剩余部分和醇的剩余部分通过醇的 O 原子连接起来。\n\nCH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O\n\n生成了乙酸乙酯，它是胶水和洗甲水中的溶剂。',
        en: 'The ¹⁸O ends up in the ester, not in the water. So the O atom of the water comes from the acid: the acid gives up its OH group, the alcohol the H atom of its OH group. The rest of the acid and the rest of the alcohol join through the alcohol’s O atom.\n\nCH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O\n\nEthyl ethanoate (ethyl acetate) has formed, a solvent in glues and nail polish removers.'
      }
    },
    {
      type: 'explain',
      sim: { acid: 'essig', alc: 'ethanol', reacted: true, mark: false, locked: ['acid', 'alc', 'react', 'n', 'mark'] },
      text: {
        de: 'Der Name eines Esters setzt sich aus Säure und Alkoholrest zusammen: Ethansäure + Ethanol → Ethansäure**ethylester**. Die Gruppe –COO– in der Mitte heißt Estergruppe.\n\nViele Ester riechen fruchtig. Sie stecken in Obst und werden als Aromastoffe eingesetzt – zum Beispiel in Bonbons und Getränken.',
        zh: '酯的名称由酸和醇的部分组成：乙酸 + 乙醇 → 乙酸**乙酯**。中间的 –COO– 基团叫作酯基。\n\n许多酯有水果的香味。它们存在于水果中，也被用作香料——例如用在糖果和饮料中。',
        en: 'The name of an ester is made of the acid and the alcohol part: ethanoic acid + ethanol → **ethyl** ethanoate. The group –COO– in the middle is called the ester group.\n\nMany esters smell fruity. They occur in fruit and are used as flavourings – in sweets and drinks, for example.'
      }
    },
    {
      type: 'task',
      sim: { acid: 'essig', alc: 'ethanol', reacted: false, mark: false, locked: ['n', 'mark'] },
      text: {
        de: 'Stelle den Ester her, der nach **Ananas** riecht. Probiere verschiedene Säuren und Alkohole aus.',
        zh: '制出有**菠萝**香味的酯。试试不同的酸和醇。',
        en: 'Make the ester that smells of **pineapple**. Try different acids and alcohols.'
      },
      goal: s => s.reacted && s.acid === 'butter' && s.alc === 'ethanol',
      done: {
        de: 'Butansäureethylester C₃H₇COOC₂H₅ riecht nach Ananas. Interessant: Die Butansäure selbst (Buttersäure) riecht nach ranziger Butter – der Ester riecht ganz anders als seine Ausgangsstoffe.',
        zh: '丁酸乙酯 C₃H₇COOC₂H₅ 有菠萝的香味。有意思的是：丁酸本身闻起来像变质的黄油——酯的气味和原料完全不同。',
        en: 'Ethyl butanoate C₃H₇COOC₂H₅ smells of pineapple. Interesting: butanoic acid itself smells of rancid butter – the ester smells quite different from its starting materials.'
      }
    },
    {
      type: 'predict',
      sim: { acid: 'essig', alc: 'ethanol', reacted: true, n: 1, hide: true, locked: ['acid', 'alc', 'react', 'n', 'mark'] },
      text: {
        de: 'Die Veresterung ist ein [[gleichgewicht_chem]]. Man mischt 1 mol Ethansäure mit 1 mol Ethanol und wartet, bis sich nichts mehr ändert. Wie viel der Säure ist dann zu Ester geworden?',
        zh: '酯化反应是一个[[gleichgewicht_chem]]。把 1 mol 乙酸和 1 mol 乙醇混合，等到不再变化。这时有多少酸变成了酯？',
        en: 'Esterification is a [[gleichgewicht_chem]]. You mix 1 mol of ethanoic acid with 1 mol of ethanol and wait until nothing changes any more. How much of the acid has become ester?'
      },
      options: [
        { de: 'fast alles, etwa 100 %', zh: '几乎全部，约 100%', en: 'almost all, about 100 %' },
        { de: 'etwa zwei Drittel', zh: '约三分之二', en: 'about two thirds' },
        { de: 'etwa ein Drittel', zh: '约三分之一', en: 'about one third' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { acid: 'essig', alc: 'ethanol', reacted: true, n: 1, hide: false, locked: ['acid', 'alc', 'react', 'mark'] },
      text: {
        de: 'Im Gleichgewicht sind nur 67 % der Säure verestert. Erreiche mindestens 90 %, indem du mehr Alkohol einsetzt.',
        zh: '平衡时只有 67% 的酸生成了酯。通过加入更多的醇，使这一比例至少达到 90%。',
        en: 'At equilibrium only 67 % of the acid is esterified. Reach at least 90 % by using more alcohol.'
      },
      goal: s => s.n >= 3,
      done: {
        de: 'Mit 3 mol Ethanol sind 90 % der Säure verestert. Ein Überschuss eines Ausgangsstoffs verschiebt das Gleichgewicht zum Ester ([[le_chatelier]]). Ebenso hilft es, das Wasser zu entfernen – die konzentrierte Schwefelsäure bindet einen Teil davon.',
        zh: '用 3 mol 乙醇时，90% 的酸生成了酯。某种原料过量会使平衡向生成酯的方向移动（[[le_chatelier]]）。除去生成的水也有帮助——浓硫酸能吸收一部分水。',
        en: 'With 3 mol of ethanol 90 % of the acid is esterified. An excess of one starting material shifts the equilibrium towards the ester ([[le_chatelier]]). Removing the water helps as well – the concentrated sulfuric acid binds part of it.'
      }
    },
    {
      type: 'explain',
      sim: { acid: 'butter', alc: 'pentanol', reacted: true, n: 1, locked: [] },
      text: {
        de: 'Die Rückreaktion heißt [[hydrolyse]]: Mit Wasser zerfällt ein Ester wieder in Säure und Alkohol. In Laugen läuft sie vollständig ab, weil die Säure als Salz abgefangen wird.\n\nAuch Fette sind Ester – aus dem Alkohol Glycerin (mit drei OH-Gruppen) und drei langen Fettsäuren. Kocht man Fett mit Natronlauge, entsteht Seife.',
        zh: '逆反应叫作[[hydrolyse]]：酯与水作用，又分解成酸和醇。在碱溶液中水解能进行到底，因为酸会以盐的形式被“截留”。\n\n油脂也是酯——由醇类甘油（含三个 OH 基团）和三个长链脂肪酸构成。把油脂和氢氧化钠溶液一起煮，就得到肥皂。',
        en: 'The reverse reaction is called [[hydrolyse]]: with water an ester splits back into acid and alcohol. In alkaline solutions it goes to completion, because the acid is captured as a salt.\n\nFats are esters too – of the alcohol glycerol (with three OH groups) and three long fatty acids. Boiling fat with sodium hydroxide solution gives soap.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Ester entsteht aus Methansäure und Ethanol?', zh: '甲酸和乙醇生成哪种酯？', en: 'Which ester forms from methanoic acid and ethanol?' },
          options: [{ de: 'Ethansäuremethylester', zh: '乙酸甲酯', en: 'methyl ethanoate' }, { de: 'Methansäureethylester', zh: '甲酸乙酯', en: 'ethyl methanoate' }, { de: 'Ethansäureethylester', zh: '乙酸乙酯', en: 'ethyl ethanoate' }],
          answer: 1,
          explain: { de: 'Der Name beginnt mit der Säure (Methansäure) und endet mit dem Alkoholrest (Ethyl): Methansäureethylester HCOOC₂H₅.', zh: '名称由酸（甲酸）和醇的部分（乙基）组成：甲酸乙酯 HCOOC₂H₅。', en: 'The acid gives the ending (methanoate), the alcohol the first word (ethyl): ethyl methanoate HCOOC₂H₅.' }
        },
        {
          q: { de: 'Was zeigt der Versuch mit ¹⁸O-markiertem Ethanol?', zh: '用 ¹⁸O 标记乙醇的实验说明了什么？', en: 'What does the experiment with ¹⁸O-labelled ethanol show?' },
          options: [{ de: 'Das O-Atom des Wassers stammt aus der Säure.', zh: '水中的 O 原子来自酸。', en: 'The O atom of the water comes from the acid.' }, { de: 'Das O-Atom des Wassers stammt aus dem Alkohol.', zh: '水中的 O 原子来自醇。', en: 'The O atom of the water comes from the alcohol.' }, { de: 'Die Schwefelsäure liefert das O-Atom des Wassers.', zh: '水中的 O 原子来自硫酸。', en: 'The sulfuric acid supplies the O atom of the water.' }],
          answer: 0,
          explain: { de: 'Das ¹⁸O des Alkohols findet sich im Ester wieder. Das Wasser muss sein O-Atom also aus der OH-Gruppe der Säure haben.', zh: '醇中的 ¹⁸O 出现在酯中。所以水中的 O 原子必定来自酸的 OH 基团。', en: 'The alcohol’s ¹⁸O turns up in the ester. So the water must get its O atom from the acid’s OH group.' }
        },
        {
          q: { de: 'Wie erhöht man die Ausbeute an Ester?', zh: '怎样提高酯的产率？', en: 'How do you increase the yield of ester?' },
          options: [{ de: 'Wasser zugeben', zh: '加水', en: 'add water' }, { de: 'einen Ausgangsstoff im Überschuss einsetzen', zh: '让一种原料过量', en: 'use one starting material in excess' }, { de: 'mehr Katalysator zugeben', zh: '加入更多催化剂', en: 'add more catalyst' }],
          answer: 1,
          explain: { de: 'Ein Überschuss verschiebt das Gleichgewicht zum Ester. Wasser verschiebt es zurück; ein Katalysator beschleunigt nur die Einstellung, ändert aber die Lage des Gleichgewichts nicht.', zh: '原料过量会使平衡向生成酯的方向移动。加水会使平衡逆向移动；催化剂只能加快达到平衡的速度，不能改变平衡的位置。', en: 'An excess shifts the equilibrium towards the ester. Water shifts it back; a catalyst only makes the equilibrium settle faster and does not change its position.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { acid: 'essig', alc: 'pentanol', reacted: true, n: 1, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[veresterung]]: Carbonsäure + Alkohol ⇌ [[ester]] + Wasser (Katalysator: konz. Schwefelsäure).</li><li>Die Säure gibt die OH-Gruppe ab, der Alkohol das H-Atom seiner OH-Gruppe (¹⁸O-Versuch).</li><li>Es stellt sich ein Gleichgewicht ein (1 : 1 → 67 % Ester); Überschuss oder Entfernen des Wassers erhöht die Ausbeute.</li><li>Ester riechen oft fruchtig; die Rückreaktion ist die [[hydrolyse]].</li></ul>',
        zh: '**小结**\n\n<ul><li>[[veresterung]]：羧酸 + 醇 ⇌ [[ester]] + 水（催化剂：浓硫酸）。</li><li>酸失去 OH 基团，醇失去其 OH 基团上的 H 原子（¹⁸O 实验）。</li><li>反应达到平衡（1 : 1 → 67% 生成酯）；原料过量或除去水可以提高产率。</li><li>酯常有水果香味；逆反应是[[hydrolyse]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[veresterung]]: carboxylic acid + alcohol ⇌ [[ester]] + water (catalyst: conc. sulfuric acid).</li><li>The acid gives up the OH group, the alcohol the H atom of its OH group (¹⁸O experiment).</li><li>An equilibrium is reached (1 : 1 → 67 % ester); an excess or removing the water raises the yield.</li><li>Esters often smell fruity; the reverse reaction is [[hydrolyse]].</li></ul>'
      }
    }
  ]
});
