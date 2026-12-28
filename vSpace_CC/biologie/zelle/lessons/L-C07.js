/* L-C07 · Bakterien und Antibiotika-Resistenz / 细菌与抗生素耐药性 / Bacteria and antibiotic resistance */
Lab.lesson({
  id: 'L-C07',
  requires: [{ src: 'sims/bakt3d.js', module: true }],
  sim: () => Sims.bakt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wachsen', stunde: 0, reset: true, locked: ['stunde'] },
      text: {
        de: 'Eine Schale mit Nährboden, darauf ein einziges **Bakterium**, stark vergrößert. Bakterien sind winzige Lebewesen aus nur einer Zelle, ohne Zellkern.\n\nHat es warm und genug Nahrung, teilt es sich etwa alle **20 Minuten**. Aus eins werden zwei, dann vier, dann acht.',
        zh: '一只装有培养基的培养皿，上面只有一个**细菌**（放大了很多倍）。细菌是极小的单细胞生物，没有细胞核。\n\n如果温暖且食物充足，它大约每 **20 分钟**分裂一次：一个变两个，再变四个，再变八个。',
        en: 'A dish with nutrient jelly, on it a single **bacterium**, greatly enlarged. Bacteria are tiny living things of just one cell, without a nucleus.\n\nIf it is warm and has enough food, it divides about every **20 minutes**. One becomes two, then four, then eight.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wachsen', stunde: 0, hide: true, locked: ['stunde'] },
      text: {
        de: 'Eine Verdopplung alle 20 Minuten. Wie viele Bakterien sind aus dem einen nach **8 Stunden** geworden, wenn nichts sie bremst?',
        zh: '每 20 分钟翻一倍。如果没有任何限制，**8 小时**后一个细菌变成多少个？',
        en: 'One doubling every 20 minutes. How many bacteria has the one become after **8 hours** if nothing slows them down?'
      },
      options: [
        { de: '24', zh: '24 个', en: '24' },
        { de: 'etwa 5000', zh: '大约 5000 个', en: 'about 5000' },
        { de: 'über 16 Millionen', zh: '超过 1600 万个', en: 'more than 16 million' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wachsen', stunde: 0, reset: true },
      text: {
        de: 'Lass die Uhr laufen bis **8 Stunden**. Halte auch bei 4 Stunden an.',
        zh: '让时间走到 **8 小时**，在 4 小时时也停一下。',
        en: 'Let the clock run up to **8 hours**. Stop at 4 hours as well.'
      },
      goal: s => s.seen.includes('w:4') && s.seen.includes('w:8'),
      done: {
        de: '8 Stunden sind 24 Verdopplungen: Das ergibt 16 777 216. Nach 4 Stunden waren es erst 4096. Darum wird man manchmal über Nacht krank, und darum gehört Essen mit Sahne in den Kühlschrank: Bei Kälte teilen sich die meisten Bakterien kaum noch.',
        zh: '8 小时翻倍 24 次，结果是 16 777 216 个。4 小时时才 4096 个。所以人有时一夜之间就病了；所以含奶油的食物要放冰箱：低温下大多数细菌几乎不分裂。',
        en: '8 hours are 24 doublings: that makes 16,777,216. After 4 hours there were only 4096. That is why you sometimes fall ill overnight, and why food with cream belongs in the fridge: in the cold most bacteria hardly divide.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'resistenz', mittel: false, runde: 0, reset: true, locked: ['mittel', 'runde'] },
      text: {
        de: 'Ein **Antibiotikum** tötet Bakterien, ohne unseren Zellen zu schaden. Penicillin zum Beispiel verhindert, dass sie ihre Zellwand bauen.\n\nUnter diesen 400 Bakterien ist eines **rot**. Durch einen zufälligen Kopierfehler im Erbgut kann ihm das Mittel nichts anhaben: Es ist **resistent**.',
        zh: '**抗生素**能杀死细菌，却不伤害我们的细胞。例如青霉素使细菌无法建造细胞壁。\n\n这 400 个细菌中有一个是**红色**的。由于遗传物质中一次偶然的复制错误，药物对它无效：它有**耐药性**。',
        en: 'An **antibiotic** kills bacteria without harming our cells. Penicillin, for example, prevents them from building their cell wall.\n\nAmong these 400 bacteria one is **red**. Because of a random copying error in its genetic material the drug cannot harm it: it is **resistant**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'resistenz', mittel: true, runde: 0, hide: true, locked: ['mittel', 'runde'] },
      text: {
        de: 'Nun kommt immer wieder Antibiotikum dazu. Dazwischen wachsen die überlebenden Bakterien nach. Wie wird die Mehrheit resistent?',
        zh: '现在一次次加入抗生素，其间活下来的细菌继续繁殖。大多数细菌是怎样变得耐药的？',
        en: 'Now antibiotic is added again and again. In between, the surviving bacteria grow back. How does the majority become resistant?'
      },
      options: [
        { de: 'Jedes einzelne gewöhnt sich langsam an das Mittel.', zh: '每个细菌都慢慢习惯了药物。', en: 'Each one slowly gets used to the drug.' },
        { de: 'Das resistente überlebt und vermehrt sich.', zh: '耐药的那个活下来并繁殖。', en: 'The resistant one survives and multiplies.' },
        { de: 'Das Mittel wird mit der Zeit schwächer.', zh: '药物随时间变弱。', en: 'The drug gets weaker with time.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'resistenz', mittel: false, runde: 0, reset: true },
      text: {
        de: 'Lauf drei Runden **ohne** und drei Runden **mit** Antibiotikum durch.',
        zh: '**不用**抗生素进行三轮，再**使用**抗生素进行三轮。',
        en: 'Run three rounds **without** and three rounds **with** antibiotic.'
      },
      goal: s => s.seen.includes('r:0:3') && s.seen.includes('r:1:3') && s.seen.includes('r:1:1'),
      done: {
        de: 'Ohne Mittel bleibt das resistente eines von vielen. Mit Mittel ist plötzlich der Platz frei, und seine Nachkommen erben den Vorteil. Das ist **Evolution**, live in der Schale: Das Antibiotikum macht nicht resistent, es wählt aus.',
        zh: '不用药，耐药的只是众多中的一个。用了药，地方突然空出来，它的后代继承了优势。这就是培养皿里的**进化**直播：抗生素并没有制造耐药性，而是做了选择。',
        en: 'Without the drug the resistant one stays one of many. With the drug there is suddenly room, and its descendants inherit the advantage. This is **evolution**, live in the dish: the antibiotic does not create resistance, it selects.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'resistenz', mittel: true, runde: 3, locked: ['mittel', 'runde'] },
      text: {
        de: 'Gegen manche Bakterien hilft heute kaum noch ein Mittel. Weltweit sterben jedes Jahr über eine Million Menschen daran.\n\nWas du tun kannst: Antibiotika nur nach Verordnung nehmen, genau so lange, wie es die Ärztin sagt. Nie Reste verwenden oder weitergeben. Und gegen Erkältung oder Grippe helfen sie nicht, denn das sind **Viren**.',
        zh: '如今有些细菌几乎没有药能对付。全世界每年有一百多万人因此死亡。\n\n你能做的：只按处方服用抗生素，医生说吃多久就吃多久。不要用剩药，也不要分给别人。感冒和流感用它没有效果，因为那是**病毒**引起的。',
        en: 'Against some bacteria hardly any drug works today. Worldwide more than a million people die of this every year.\n\nWhat you can do: take antibiotics only on prescription, exactly as long as the doctor says. Never use or share leftovers. And they do not help against colds or flu, because those are caused by **viruses**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Bakterium teilt sich alle 20 Minuten. Wie viele sind es nach einer Stunde?',
            zh: '一个细菌每 20 分钟分裂一次。一小时后有多少个？',
            en: 'A bacterium divides every 20 minutes. How many are there after one hour?'
          },
          options: [{ de: '8', zh: '8 个', en: '8' }, { de: '6', zh: '6 个', en: '6' }, { de: '3', zh: '3 个', en: '3' }],
          answer: 0,
          explain: { de: 'Drei Verdopplungen: 2, 4, 8.', zh: '翻倍三次：2、4、8。', en: 'Three doublings: 2, 4, 8.' }
        },
        {
          q: { de: 'Woher kam in unserem Versuch die Resistenz?', zh: '在我们的实验中，耐药性从哪里来？', en: 'Where did the resistance come from in our experiment?' },
          options: [
            { de: 'Das Antibiotikum hat sie in den Bakterien erzeugt.', zh: '抗生素在细菌里制造了它。', en: 'The antibiotic produced it in the bacteria.' },
            { de: 'Die Bakterien haben geübt.', zh: '细菌练习出来的。', en: 'The bacteria practised.' },
            { de: 'Sie war durch einen Zufall schon vorher da.', zh: '由于偶然，它早就存在。', en: 'By chance it was already there before.' }
          ],
          answer: 2,
          explain: { de: 'Das Mittel hat nur ausgewählt, wer übrig bleibt.', zh: '药物只是选择了谁留下来。', en: 'The drug only selected who remained.' }
        },
        {
          q: {
            de: 'Warum verschreibt eine Ärztin bei einer normalen Erkältung kein Antibiotikum?',
            zh: '普通感冒时，医生为什么不开抗生素？',
            en: 'Why does a doctor not prescribe an antibiotic for a normal cold?'
          },
          options: [
            { de: 'Es wäre zu stark.', zh: '药力太强。', en: 'It would be too strong.' },
            { de: 'Erkältungen kommen von Viren, dagegen wirkt es nicht.', zh: '感冒由病毒引起，抗生素对它无效。', en: 'Colds are caused by viruses, against which it does not work.' },
            { de: 'Es wirkt erst nach vier Wochen.', zh: '四周后才起作用。', en: 'It works only after four weeks.' }
          ],
          answer: 1,
          explain: {
            de: 'Viren haben keine Zellwand und keinen eigenen Stoffwechsel, den man stören könnte.',
            zh: '病毒没有细胞壁，也没有可以干扰的自身代谢。',
            en: 'Viruses have no cell wall and no metabolism of their own that could be disturbed.'
          }
        }
      ]
    }
  ]
});
