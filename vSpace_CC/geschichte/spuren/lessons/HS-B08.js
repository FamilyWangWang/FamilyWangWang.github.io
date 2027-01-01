/* HS-B08 · Die Karte der Cholera: London 1854 / 霍乱地图：伦敦 1854 年 / The cholera map: London 1854 */
Lab.lesson({
  id: 'HS-B08',
  requires: [{ src: 'sims/cholera3d.js', module: true }],
  sim: () => Sims.cholera3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'karte', k: 'B', hide: true, locked: ['k'] },
      text: {
        de: 'London, Ende August **1854**. Im Stadtteil Soho bricht die **Cholera** aus, eine schwere Durchfallkrankheit. In wenigen Tagen sterben Hunderte Menschen.\n\nFast alle Fachleute glauben, schlechte Luft mache krank. Der Arzt **John Snow** vermutet etwas anderes. Auf dieser vereinfachten Karte steht jeder schwarze Balken für **10 Tote**. A bis E sind Wasserpumpen.',
        zh: '伦敦，**1854 年** 8 月底。苏豪区爆发**霍乱**，一种严重的腹泻病，几天内死了几百人。\n\n几乎所有专家都认为是坏空气让人生病。医生**约翰·斯诺**却有别的猜想。在这张简化的地图上，每根黑色小条代表 **10 名死者**，A 到 E 是水泵。',
        en: 'London, the end of August **1854**. In the district of Soho **cholera** breaks out, a severe disease with diarrhoea. Within a few days hundreds of people die.\n\nAlmost all experts believe that bad air makes people ill. The doctor **John Snow** suspects something else. On this simplified map every black bar stands for **10 deaths**. A to E are water pumps.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'karte', k: 'B', hide: true, locked: ['k'] },
      text: {
        de: 'Sieh dir die Verteilung der Balken an. Welche Vermutung legt die Karte nahe?',
        zh: '看看小条的分布。地图提示了什么猜想？',
        en: 'Look at how the bars are spread. Which suspicion does the map suggest?'
      },
      options: [
        { de: 'Die Krankheit ist überall gleich häufig.', zh: '各处的病人一样多。', en: 'The disease is equally frequent everywhere.' },
        { de: 'Alle fünf Pumpen sind gleich gefährlich.', zh: '五口水泵同样危险。', en: 'All five pumps are equally dangerous.' },
        { de: 'Es hat etwas mit Pumpe A zu tun.', zh: '与水泵 A 有关。', en: 'It has something to do with pump A.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'karte', k: 'B', reset: true },
      text: {
        de: 'Zähle für **alle fünf** Pumpen, wie viele Balken ihnen am nächsten liegen.',
        zh: '数一数离**全部五口**水泵最近的小条各有多少。',
        en: 'Count for **all five** pumps how many bars are nearest to them.'
      },
      goal: s => 'ABCDE'.split('').every(x => s.seen.includes('k:' + x)),
      done: {
        de: '36 von 58 Balken liegen der Pumpe in der **Broad Street** am nächsten. In echten Zahlen: 359 von 578 Toten, also rund 62 %.\n\nDas ist ein starker Hinweis, aber noch kein Beweis. Vielleicht wohnen dort nur mehr Menschen? Oder die Luft ist dort schlechter? (Die Verteilung auf die übrigen Pumpen ist hier erfunden.)',
        zh: '58 根中有 36 根离**宽街**的水泵最近。真实数字是：578 名死者中的 359 名，约 62%。\n\n这是有力的线索，但还不是证明。也许那里只是住的人更多？或者空气更差？（其余水泵的分配在这里是虚构的。）',
        en: '36 of 58 bars are nearest to the pump in **Broad Street**. In real numbers: 359 of 578 deaths, about 62%.\n\nThis is a strong hint but not yet proof. Perhaps simply more people live there? Or the air is worse there? (The distribution among the other pumps is made up here.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ausnahme', o: 'brauerei', hide: true, locked: ['o'] },
      text: {
        de: 'Direkt neben der Pumpe steht eine **Brauerei**. Wäre die schlechte Luft schuld, was müsste man dort erwarten?',
        zh: '水泵旁边就是一家**啤酒厂**。如果是坏空气造成的，那里应该怎样？',
        en: 'Right next to the pump stands a **brewery**. If bad air were to blame, what would one have to expect there?'
      },
      options: [
        { de: 'viele Kranke, wie in den Häusern ringsum', zh: '和周围的房子一样，有许多病人', en: 'many ill people, as in the houses around' },
        { de: 'gar keine Kranken', zh: '根本没有病人', en: 'no ill people at all' },
        { de: 'nur kranke Pferde', zh: '只有马生病', en: 'only ill horses' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ausnahme', o: 'brauerei', reset: true },
      text: { de: 'Untersuche **alle drei** Sonderfälle.', zh: '调查**全部三个**特殊情况。', en: 'Investigate **all three** special cases.' },
      goal: s => ['brauerei', 'armenhaus', 'witwe'].every(x => s.seen.includes('o:' + x)),
      done: {
        de: 'Gerade die **Ausnahmen** überzeugen. Nah an der Pumpe, aber anderes Wasser: fast niemand krank. Weit weg, aber dieses Wasser: krank. Zur Luft passt das nicht, zum Wasser schon.\n\nSnow ging von Tür zu Tür und fragte, woher das Trinkwasser kam. Die Karte allein hätte nicht gereicht.',
        zh: '最有说服力的正是**例外**。离水泵近但喝别的水：几乎没人生病。离得远却喝这里的水：生病了。这与空气说不符，与水的说法相符。\n\n斯诺挨家挨户询问饮用水从哪里来。光有地图是不够的。',
        en: 'It is the **exceptions** that convince. Near the pump but other water: almost nobody ill. Far away but this water: ill. That does not fit the air, but it does fit the water.\n\nSnow went from door to door and asked where the drinking water came from. The map alone would not have been enough.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'verlauf', t: 3, hide: true, locked: ['t'] },
      text: {
        de: 'Am **8. September** ließ die Gemeinde den Schwengel der Pumpe abnehmen. Am 1. September hatte es 143 neue Kranke gegeben. Wie viele waren es am **7. September**, also noch davor?',
        zh: '**9 月 8 日**，教区让人拆掉了水泵的手柄。9 月 1 日有 143 名新病人。**9 月 7 日**，也就是拆掉之前，有多少？',
        en: 'On **8 September** the parish had the handle of the pump taken off. On 1 September there had been 143 new cases. How many were there on **7 September**, that is still before?'
      },
      options: [{ de: 'rund 300', zh: '约 300', en: 'about 300' }, { de: 'rund 30', zh: '约 30', en: 'about 30' }, { de: 'wieder 143', zh: '还是 143', en: '143 again' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'verlauf', t: 0, reset: true },
      text: { de: 'Verfolge die neuen Kranken bis **nach dem 8. September**.', zh: '跟踪新病人数，直到 **9 月 8 日以后**。', en: 'Follow the new cases until **after 8 September**.' },
      goal: s => s.seen.includes('t:3') && s.seen.some(x => +x.slice(2) > 10),
      done: {
        de: 'Der Höhepunkt war am 1. September. Am 7. waren es nur noch **28**, und da war die Pumpe noch in Betrieb. Viele waren geflohen oder schon krank gewesen. Das schrieb Snow selbst.\n\nDass der abgenommene Schwengel die Seuche **beendet** habe, ist also eine Legende. Er hat vermutlich eine neue Welle verhindert.',
        zh: '高峰在 9 月 1 日。到 7 日只有 **28** 人，而那时水泵还在使用。许多人已经逃走，或者早就病过了。斯诺自己也这样写过。\n\n所以“拆掉手柄**终结**了瘟疫”是个传说。它很可能防止了新的一波。',
        en: 'The peak was on 1 September. On the 7th there were only **28**, and the pump was still in use then. Many had fled or had already been ill. Snow wrote this himself.\n\nSo it is a legend that taking off the handle **ended** the epidemic. It probably prevented a new wave.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'karte', k: 'A' },
      text: {
        de: 'Später fand man die wahrscheinliche Quelle: In einem Haus neben der Pumpe war ein **Baby** erkrankt. Das Waschwasser der Windeln kam in eine undichte Grube, nur etwa einen Meter vom Brunnen entfernt.\n\nDie Bakterien selbst wurden erst später allgemein als Ursache anerkannt. Aber Snows Methode gilt bis heute: **Wo? Wann? Wer nicht, und warum nicht?**\n\n**Zum Ausprobieren:** Zeichne eine Karte deiner Klasse: Wer war im letzten Monat erkältet? Liegt ein Muster darin, oder ist es Zufall?',
        zh: '后来找到了可能的源头：水泵旁的一户人家有个**婴儿**病了。洗尿布的水倒进一个渗漏的污水坑，离井只有大约一米。\n\n细菌直到后来才被普遍承认为病因。但斯诺的方法至今有效：**在哪里？什么时候？谁没得病，为什么？**\n\n**动手试试：** 画一张班级座位图：上个月谁感冒了？有规律，还是偶然？',
        en: 'Later the probable source was found: in a house next to the pump a **baby** had fallen ill. The water in which the nappies were washed went into a leaky pit only about a metre from the well.\n\nThe bacteria themselves were generally accepted as the cause only later. But Snow’s method is valid to this day: **Where? When? Who did not, and why not?**\n\n**Try it out:** draw a map of your class: who had a cold in the last month? Is there a pattern in it, or is it chance?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Von 80 Kranken wohnen 60 nahe bei einem Brunnen. Was sollte man als Nächstes wissen, um den Verdacht zu prüfen?',
            zh: '80 名病人中有 60 名住在某口井附近。要检验怀疑，下一步该弄清什么？',
            en: '60 out of 80 ill people live near a well. What should one know next to test the suspicion?'
          },
          options: [
            { de: 'wie tief der Brunnen ist', zh: '井有多深', en: 'how deep the well is' },
            { de: 'wie alt der Brunnen ist', zh: '井有多老', en: 'how old the well is' },
            {
              de: 'wer dort wohnt, aber anderes Wasser trinkt, und ob er gesund blieb',
              zh: '住在那里却喝别的水的人是否健康',
              en: 'who lives there but drinks other water, and whether they stayed healthy'
            }
          ],
          answer: 2,
          explain: { de: 'So trennt man Wohnort und Wasser.', zh: '这样就把住处和水源区分开来。', en: 'This separates home and water.' }
        },
        {
          q: { de: 'Warum war die Witwe in Hampstead so wichtig für Snow?', zh: '汉普斯特德的寡妇为什么对斯诺这么重要？', en: 'Why was the widow in Hampstead so important for Snow?' },
          options: [
            { de: 'Sie atmete andere Luft, trank aber dasselbe Wasser.', zh: '她呼吸的是别处的空气，喝的却是同样的水。', en: 'She breathed other air but drank the same water.' },
            { de: 'Sie war reich.', zh: '她很有钱。', en: 'She was rich.' },
            { de: 'Sie hatte die Pumpe gebaut.', zh: '水泵是她造的。', en: 'She had built the pump.' }
          ],
          answer: 0,
          explain: { de: 'Für die Luft-Idee war ihr Tod nicht zu erklären.', zh: '坏空气说无法解释她的死。', en: 'The air idea could not explain her death.' }
        },
        {
          q: {
            de: 'Ein Dorf schaltet am Montag einen Sender ab. Die Kopfschmerzen hatten schon seit Freitag abgenommen. Was folgt?',
            zh: '某村星期一关掉了一座发射塔，而头痛的人从星期五起就在减少。由此得出什么？',
            en: 'A village switches off a transmitter on Monday. The headaches had already been decreasing since Friday. What follows?'
          },
          options: [
            { de: 'Der Sender war sicher schuld.', zh: '一定是发射塔造成的。', en: 'The transmitter was certainly to blame.' },
            { de: 'Der Rückgang ab Freitag kann nicht am Abschalten liegen.', zh: '星期五开始的减少不可能是因为关掉它。', en: 'The decrease from Friday cannot be due to switching off.' },
            { de: 'Kopfschmerzen sind ansteckend.', zh: '头痛会传染。', en: 'Headaches are contagious.' }
          ],
          answer: 1,
          explain: { de: 'Die Wirkung kann nicht vor der Ursache kommen.', zh: '结果不可能早于原因。', en: 'The effect cannot come before the cause.' }
        },
        {
          q: { de: '359 von 578 Toten: Welcher Anteil ist das ungefähr?', zh: '578 名死者中的 359 名，大约占多少？', en: '359 of 578 deaths: about what share is this?' },
          options: [{ de: '36 %', zh: '36%', en: '36%' }, { de: '62 %', zh: '62%', en: '62%' }, { de: '90 %', zh: '90%', en: '90%' }],
          answer: 1,
          explain: { de: '359 : 578 ≈ 0,62.', zh: '359 ÷ 578 ≈ 0.62。', en: '359 : 578 ≈ 0.62.' }
        }
      ]
    }
  ]
});
