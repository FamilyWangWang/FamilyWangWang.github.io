/* H-D01 · Titrationskurven schwacher Säuren / 弱酸的滴定曲线 / Titration curves of weak acids */
const LOCK_ALL = ['add', 'refill', 'acid', 'ind'];
Lab.lesson({
  id: 'H-D01',
  requires: ['sims/titration.js', { src: 'sims/titration3d.js', module: true }],
  sim: () => Sims.titration3d({ acid: 'HAc', acids: ['HAc'], ind: 'pp', inds: ['pp'] }),
  steps: [
    {
      type: 'explain',
      sim: { cA: 0.1, acid: 'HAc', acids: ['HAc'], ind: 'pp', inds: ['pp'], unknown: false, v: 0, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Im Kolben sind jetzt 20 mL **Essigsäure**, c = 0,1 mol/L – dieselbe Konzentration wie die Salzsäure in „Neutralisation und Titration“. Essigsäure ist eine [[schwache_saeure]]: Nur ein kleiner Teil der Moleküle gibt ein Proton an Wasser ab, die Reaktion steht im Gleichgewicht:\n\n<span class="formula">CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</span>\n\nDarum ist der pH-Wert am Anfang 2,88 und nicht 1,0 wie bei der Salzsäure. Als [[indikator]] dient Phenolphthalein: farblos bis pH 8,2, dann rosa, über 10 pink.',
        zh: '烧瓶里现在是 20 mL **醋酸**，c = 0.1 mol/L——和“中和与滴定”一课中盐酸的浓度相同。醋酸是[[schwache_saeure]]：只有一小部分分子把质子交给水，这个反应处于平衡：\n\n<span class="formula">CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</span>\n\n所以开始时 pH 是 2.88，而不是像盐酸那样是 1.0。[[indikator]]用酚酞：pH 8.2 以下无色，然后变成粉红色，超过 10 变成紫红色。',
        en: 'The flask now holds 20 mL of **acetic acid**, c = 0.1 mol/L – the same concentration as the hydrochloric acid in “Neutralisation and titration”. Acetic acid is a [[schwache_saeure]]: only a small part of the molecules give a proton to water; the reaction is in equilibrium:\n\n<span class="formula">CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</span>\n\nThat is why the pH starts at 2.88 and not at 1.0 as with hydrochloric acid. The [[indikator]] is phenolphthalein: colourless up to pH 8.2, then pink, deep pink above 10.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie viel Natronlauge (0,1 mol/L) braucht man bis zum Äquivalenzpunkt?',
        zh: '到达化学计量点需要多少氢氧化钠溶液（0.1 mol/L）？',
        en: 'How much sodium hydroxide solution (0.1 mol/L) is needed to reach the equivalence point?'
      },
      options: [
        { de: 'weniger als 20 mL – es sind ja nur wenige H₃O⁺-Ionen da', zh: '少于 20 mL——因为 H₃O⁺ 离子很少', en: 'less than 20 mL – there are only a few H₃O⁺ ions' },
        { de: 'genau 20 mL', zh: '正好 20 mL', en: 'exactly 20 mL' },
        { de: 'mehr als 20 mL', zh: '多于 20 mL', en: 'more than 20 mL' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['acid', 'ind'] },
      text: {
        de: 'Titriere bis 30 mL und sieh dir die Kurve genau an. Vergleiche sie mit der Kurve der Salzsäure (Sprung von pH 3,6 auf 10,4 bei 20 mL).',
        zh: '滴定到 30 mL，仔细看曲线。把它和盐酸的曲线比较一下（在 20 mL 处从 pH 3.6 跃升到 10.4）。',
        en: 'Titrate up to 30 mL and look closely at the curve. Compare it with the curve of hydrochloric acid (jump from pH 3.6 to 10.4 at 20 mL).'
      },
      goal: s => s.acid === 'HAc' && s.v >= 300,
      done: {
        de: 'Der Äquivalenzpunkt liegt wieder bei 20 mL: Jedes OH⁻ entzieht dem Gleichgewicht ein H₃O⁺, es bildet sich nach, bis alle Essigsäure umgesetzt ist. Aber die Kurve sieht anders aus:\n\n<ul><li>Am Anfang steigt sie schnell, dann gibt es einen flachen Bereich um pH 4–6.</li><li>Der Sprung ist kleiner und liegt höher: Am Äquivalenzpunkt ist der pH-Wert 8,7, nicht 7. Die Lösung enthält jetzt Acetat-Ionen, und die sind eine schwache Base.</li></ul>',
        zh: '化学计量点仍然在 20 mL：每个 OH⁻ 都从平衡中拿走一个 H₃O⁺，平衡不断补充，直到所有的醋酸都反应完。但曲线的形状不同：\n\n<ul><li>开始时上升很快，然后在 pH 4–6 附近有一段平缓区。</li><li>突跃更小，位置更高：化学计量点的 pH 是 8.7，而不是 7。这时溶液中含有醋酸根离子，它是一种弱碱。</li></ul>',
        en: 'The equivalence point is again at 20 mL: every OH⁻ takes an H₃O⁺ out of the equilibrium, which forms new ones until all the acetic acid has reacted. But the curve looks different:\n\n<ul><li>At first it rises quickly, then there is a flat region around pH 4–6.</li><li>The jump is smaller and lies higher: at the equivalence point the pH is 8.7, not 7. The solution now contains acetate ions, and they are a weak base.</li></ul>'
      }
    },
    {
      type: 'task',
      sim: { v: 0, reset: true, locked: ['acid', 'ind'] },
      text: {
        de: 'Setze neu an und gib genau 10,0 mL zu – die Hälfte der Lauge bis zum Äquivalenzpunkt. Welchen pH-Wert misst du?',
        zh: '重新开始，正好加入 10.0 mL——到化学计量点所需碱量的一半。测得的 pH 是多少？',
        en: 'Start again and add exactly 10.0 mL – half of the base needed for the equivalence point. Which pH do you measure?'
      },
      goal: s => s.seen.includes('half|HAc'),
      done: {
        de: 'pH = 4,76. Am [[halbaequivalenzpunkt]] ist genau die Hälfte der Essigsäure zu Acetat umgesetzt: c(CH₃COOH) = c(CH₃COO⁻). Dann ist der pH-Wert gleich dem [[pks_wert]] der Säure. So kann man den pKs-Wert einer unbekannten schwachen Säure aus der Titrationskurve ablesen.',
        zh: 'pH = 4.76。在[[halbaequivalenzpunkt]]，正好一半的醋酸变成了醋酸根：c(CH₃COOH) = c(CH₃COO⁻)。这时 pH 就等于这种酸的 [[pks_wert]]。这样就可以从滴定曲线上读出未知弱酸的 pKa 值。',
        en: 'pH = 4.76. At the [[halbaequivalenzpunkt]] exactly half of the acetic acid has been turned into acetate: c(CH₃COOH) = c(CH₃COO⁻). Then the pH equals the [[pks_wert]] of the acid. That is how you can read the pKa of an unknown weak acid off the titration curve.'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Ein Indikator ist nur brauchbar, wenn er **im pH-Sprung** umschlägt. Welcher passt zur Essigsäure (Sprung bei etwa pH 7–10)? Bromthymolblau (6,0–7,6), Phenolphthalein (8,2–10) oder Methylorange (3,1–4,4)?',
        zh: '只有在 **pH 突跃范围内**变色的指示剂才合适。哪一种适合醋酸（突跃大约在 pH 7–10）？溴百里酚蓝（6.0–7.6）、酚酞（8.2–10）还是甲基橙（3.1–4.4）？',
        en: 'An indicator is only useful if it changes colour **within the pH jump**. Which one suits acetic acid (jump at about pH 7–10)? Bromothymol blue (6.0–7.6), phenolphthalein (8.2–10) or methyl orange (3.1–4.4)?'
      },
      options: [
        { de: 'Bromthymolblau', zh: '溴百里酚蓝', en: 'bromothymol blue' },
        { de: 'Phenolphthalein', zh: '酚酞', en: 'phenolphthalein' },
        { de: 'Methylorange', zh: '甲基橙', en: 'methyl orange' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { inds: ['btb', 'pp', 'mo'], v: 0, reset: true, locked: ['acid'] },
      text: {
        de: 'Probiere es aus: Titriere einmal mit Methylorange und einmal mit Phenolphthalein. Bei welchem Volumen schlägt jeweils die Farbe um?',
        zh: '试一试：分别用甲基橙和酚酞各滴定一次。各在多少体积时变色？',
        en: 'Try it: titrate once with methyl orange and once with phenolphthalein. At which volume does each change colour?'
      },
      goal: s => s.seen.includes('mid|mo|HAc') && s.seen.includes('mid|pp|HAc'),
      done: {
        de: 'Methylorange beginnt schon nach weniger als 1 mL umzuschlagen und ist ab etwa 6 mL gelb – viel zu früh, man würde eine viel zu kleine Säuremenge berechnen. Phenolphthalein schlägt genau bei 20,0 mL um. Bromthymolblau wird schon ab etwa 19 mL grün – knapp daneben. Faustregel: Der Umschlagsbereich des Indikators muss im Sprung der Titrationskurve liegen.',
        zh: '甲基橙加入不到 1 mL 就开始变色，大约从 6 mL 起已经是黄色——太早了，算出的酸量会小得多。酚酞正好在 20.0 mL 变色。溴百里酚蓝大约从 19 mL 起就变绿了——稍微偏早。经验规则：指示剂的变色范围必须落在滴定曲线的突跃范围内。',
        en: 'Methyl orange starts changing after less than 1 mL and is yellow from about 6 mL – far too early; you would calculate far too little acid. Phenolphthalein changes exactly at 20.0 mL. Bromothymol blue turns green from about 19 mL – slightly off. Rule of thumb: the indicator\'s transition range must lie within the jump of the titration curve.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine schwache Säure hat pKs = 4,76. Welchen pH-Wert hat die Lösung am Halbäquivalenzpunkt?', zh: '一种弱酸的 pKa = 4.76。在半计量点时溶液的 pH 是多少？', en: 'A weak acid has pKa = 4.76. What is the pH at the half-equivalence point?' },
          options: [{ de: '2,38', zh: '2.38', en: '2.38' }, { de: '4,76', zh: '4.76', en: '4.76' }, { de: '7,00', zh: '7.00', en: '7.00' }],
          answer: 1,
          explain: { de: 'Am Halbäquivalenzpunkt ist c(HA) = c(A⁻), also pH = pKs.', zh: '在半计量点 c(HA) = c(A⁻)，所以 pH = pKa。', en: 'At the half-equivalence point c(HA) = c(A⁻), so pH = pKa.' }
        },
        {
          q: { de: 'Warum ist der pH-Wert am Äquivalenzpunkt der Essigsäure-Titration größer als 7?', zh: '为什么醋酸滴定在化学计量点时 pH 大于 7？', en: 'Why is the pH above 7 at the equivalence point of the acetic acid titration?' },
          options: [{ de: 'Weil zu viel Natronlauge zugegeben wurde.', zh: '因为加了太多氢氧化钠溶液。', en: 'Because too much sodium hydroxide solution was added.' }, { de: 'Weil die Acetat-Ionen eine schwache Base sind.', zh: '因为醋酸根离子是一种弱碱。', en: 'Because acetate ions are a weak base.' }, { de: 'Weil Essigsäure eine starke Säure ist.', zh: '因为醋酸是强酸。', en: 'Because acetic acid is a strong acid.' }],
          answer: 1,
          explain: { de: 'Am Äquivalenzpunkt liegt Natriumacetat-Lösung vor. Acetat nimmt in geringem Maß Protonen vom Wasser auf, es entstehen OH⁻-Ionen: pH ≈ 8,7.', zh: '在化学计量点，溶液是醋酸钠溶液。醋酸根会从水中夺取少量质子，生成 OH⁻：pH ≈ 8.7。', en: 'At the equivalence point the solution is sodium acetate solution. Acetate takes a few protons from water, forming OH⁻ ions: pH ≈ 8.7.' }
        },
        {
          q: { de: 'Bei Salzsäure mit Natronlauge reicht der Sprung von etwa pH 3,6 bis 10,4. Welche der drei Indikatoren sind dafür geeignet?', zh: '用氢氧化钠溶液滴定盐酸时，突跃大约从 pH 3.6 到 10.4。三种指示剂中哪些适用？', en: 'For hydrochloric acid with sodium hydroxide solution the jump goes from about pH 3.6 to 10.4. Which of the three indicators are suitable?' },
          options: [{ de: 'nur Bromthymolblau', zh: '只有溴百里酚蓝', en: 'only bromothymol blue' }, { de: 'alle drei', zh: '三种都可以', en: 'all three' }, { de: 'nur Phenolphthalein', zh: '只有酚酞', en: 'only phenolphthalein' }],
          answer: 1,
          explain: { de: 'Der Sprung ist so groß, dass alle drei Umschlagsbereiche (größtenteils) darin liegen; der Fehler bleibt unter etwa 0,3 mL. Bei schwachen Säuren ist der Sprung kleiner – da muss man genau auswählen.', zh: '突跃范围很大，三种指示剂的变色范围（大部分）都在其中；误差不超过约 0.3 mL。弱酸的突跃小——那时就必须仔细选择。', en: 'The jump is so large that all three transition ranges lie (mostly) within it; the error stays below about 0.3 mL. With weak acids the jump is smaller – there you have to choose carefully.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { acids: ['HCl', 'HAc'], inds: ['btb', 'pp', 'mo'], v: 0, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[schwache_saeure]]n wie Essigsäure geben nur teilweise Protonen ab; ihre Lösungen haben bei gleicher Konzentration einen höheren pH-Wert.</li><li>Für den Äquivalenzpunkt braucht man trotzdem dieselbe Stoffmenge Lauge.</li><li>Titrationskurve: flacher Bereich, kleinerer Sprung, Äquivalenzpunkt im Basischen (Essigsäure: pH 8,7).</li><li>Am [[halbaequivalenzpunkt]] gilt pH = [[pks_wert]].</li><li>Der Umschlagsbereich des Indikators muss im Sprung liegen (Essigsäure: Phenolphthalein).</li></ul>Hier kannst du beide Säuren mit allen drei Indikatoren vergleichen.',
        zh: '**小结**\n\n<ul><li>醋酸这样的[[schwache_saeure]]只部分地给出质子；浓度相同时，它的溶液 pH 更高。</li><li>到达化学计量点所需的碱的物质的量仍然相同。</li><li>滴定曲线：有平缓区，突跃更小，化学计量点在碱性区（醋酸：pH 8.7）。</li><li>在[[halbaequivalenzpunkt]]，pH = [[pks_wert]]。</li><li>指示剂的变色范围必须在突跃内（醋酸：酚酞）。</li></ul>这里可以用三种指示剂比较两种酸。',
        en: '**Summary**\n\n<ul><li>[[schwache_saeure]]s like acetic acid only partly give away protons; at the same concentration their solutions have a higher pH.</li><li>Still, the same amount of base is needed for the equivalence point.</li><li>Titration curve: flat region, smaller jump, equivalence point in the basic range (acetic acid: pH 8.7).</li><li>At the [[halbaequivalenzpunkt]], pH = [[pks_wert]].</li><li>The indicator\'s transition range must lie in the jump (acetic acid: phenolphthalein).</li></ul>Here you can compare both acids with all three indicators.'
      }
    }
  ]
});
