/* Y-C10 · Blutgerinnung: Wie eine Wunde sich schließt / 血液凝固：伤口怎样封上 / Blood clotting: how a wound closes */
Lab.lesson({
  id: 'Y-C10',
  requires: [{ src: 'sims/gerinnung3d.js', module: true }],
  sim: () => Sims.gerinnung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wunde', zeit: 0, blut: 'g', reset: true, locked: ['zeit', 'blut'] },
      text: {
        de: 'Ein kleines Blutgefäß unter der Haut, aufgeschnitten. Darin fließen rote Blutzellen und dazwischen winzige Bruchstücke von Zellen: die **Blutplättchen**.\n\nBlut steckt in einer Zwickmühle: Im Gefäß muss es flüssig bleiben, an einer Wunde muss es schnell fest werden.',
        zh: '皮肤下面一根切开的小血管。里面流动着红细胞，还夹着一些极小的细胞碎片：**血小板**。\n\n血液处在两难之中：在血管里必须保持液态，在伤口处又必须很快变成固体。',
        en: 'A small blood vessel under the skin, cut open. Red blood cells flow in it and between them tiny fragments of cells: the **platelets**.\n\nBlood is in a dilemma: inside the vessel it must stay liquid, at a wound it must quickly turn solid.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wunde', zeit: 0, blut: 'g', reset: true, locked: ['blut'] },
      text: {
        de: 'Du schneidest dich. Verfolge die Wunde bis zum **10. Tag**. Was kommt zuerst, die Plättchen oder das Netz?',
        zh: '你划伤了自己。跟踪伤口直到**第 10 天**。先来的是血小板还是纤维网？',
        en: 'You cut yourself. Follow the wound until **day 10**. What comes first, the platelets or the net?'
      },
      goal: s => [1, 2, 3, 4].every(x => s.seen.includes('w:' + x + ':g')),
      done: {
        de: 'Erst wird das Gefäß eng, dann verkleben die Plättchen zu einem Pfropf. Der ist noch weich. Danach spannen sich Fäden aus **Fibrin** darüber und halten alles fest. Getrocknet ist das der Schorf. Darunter wächst neue Haut.',
        zh: '先是血管变窄，然后血小板黏成一个塞子，但还很软。接着**纤维蛋白**丝拉成网，把一切固定住。干了以后就是痂，下面长出新皮肤。',
        en: 'First the vessel narrows, then the platelets stick together into a plug. It is still soft. Then threads of **fibrin** stretch across it and hold everything in place. Once dry, this is the scab. New skin grows beneath it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wunde', zeit: 3, blut: 'b', hide: true, locked: ['zeit', 'blut'] },
      text: {
        de: 'Bei der **Bluterkrankheit** fehlt ein Stoff, der zum Knüpfen der Fibrinfäden nötig ist. Die Blutplättchen sind gesund. Was geschieht bei einem Schnitt?',
        zh: '**血友病**患者缺少一种织出纤维蛋白丝所需的物质，而血小板是正常的。划伤后会怎样？',
        en: 'In **haemophilia** a substance is missing that is needed to make the fibrin threads. The platelets are healthy. What happens with a cut?'
      },
      options: [
        { de: 'Das Blut schießt viel schneller heraus als sonst.', zh: '血比平时喷得快得多。', en: 'The blood shoots out much faster than usual.' },
        { de: 'Die Blutung stoppt kurz, dann beginnt sie wieder.', zh: '出血先停一下，然后又开始。', en: 'The bleeding stops briefly, then starts again.' },
        { de: 'Es ist kein Unterschied zu sehen.', zh: '看不出任何区别。', en: 'No difference can be seen.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wunde', zeit: 0, blut: 'b', reset: true },
      text: {
        de: 'Verfolge die Wunde bei der Bluterkrankheit und vergleiche **nach 8 Minuten** mit gesundem Blut.',
        zh: '跟踪血友病患者的伤口，并与健康血液比较 **8 分钟后**的情况。',
        en: 'Follow the wound in haemophilia and compare **after 8 minutes** with healthy blood.'
      },
      goal: s => ['w:2:b', 'w:3:b', 'w:3:g'].every(x => s.seen.includes(x)),
      done: {
        de: 'Der weiche Pfropf allein hält dem Blutdruck nicht stand. Gefährlicher als Schnitte sind Blutungen im Inneren, zum Beispiel im Knie. Die Krankheit wird vererbt und trifft fast nur Jungen, weil der Bauplan auf dem X-Chromosom liegt.',
        zh: '单靠软塞子顶不住血压。比划伤更危险的是体内出血，比如膝关节里。这种病会遗传，患者几乎都是男孩，因为相关基因在 X 染色体上。',
        en: 'The soft plug alone cannot withstand the blood pressure. More dangerous than cuts are bleedings inside, for example in the knee. The disease is inherited and affects almost only boys, because the gene lies on the X chromosome.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'faktor', stufe: 3, hide: true, locked: ['stufe'] },
      text: {
        de: 'Der fehlende Stoff heißt **Faktor VIII**. Eine gesunde Probe gerinnt im Labor nach 30 Sekunden. Wie lange braucht Blut mit nur **halb** so viel Faktor VIII?',
        zh: '缺少的物质叫**第八凝血因子**。健康血样在实验室里 30 秒凝固。如果第八因子只有**一半**，需要多久？',
        en: 'The missing substance is called **factor VIII**. A healthy sample clots in the laboratory after 30 seconds. How long does blood with only **half** as much factor VIII take?'
      },
      options: [
        { de: '60 Sekunden, also doppelt so lange', zh: '60 秒，也就是两倍', en: '60 seconds, twice as long' },
        { de: 'Es gerinnt gar nicht.', zh: '根本不凝固。', en: 'It does not clot at all.' },
        { de: 'kaum länger als 30 Sekunden', zh: '只比 30 秒长一点点', en: 'hardly longer than 30 seconds' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'faktor', stufe: 4, reset: true },
      text: {
        de: 'Senke den Faktor VIII von 100 % auf **1 %**. Wo wird es kritisch?',
        zh: '把第八因子从 100 % 降到 **1 %**。从哪里开始危险？',
        en: 'Lower factor VIII from 100 % to **1 %**. Where does it become critical?'
      },
      goal: s => [0, 1, 2, 3].every(x => s.seen.includes('f:' + x)),
      done: {
        de: 'Die Hälfte reicht fast immer aus, erst bei wenigen Prozent dauert es viel zu lange. Der Körper hat eine große Reserve. Das hilft bei der Behandlung: Spritzt man Faktor VIII, muss man nicht 100 % erreichen, um die meisten Blutungen zu verhindern.',
        zh: '有一半几乎总是够用，只剩百分之几时才慢得多。身体留有很大的余量。这对治疗很有利：注射第八因子时，不必达到 100 % 就能防止大多数出血。',
        en: 'Half is almost always enough, only at a few per cent does it take far too long. The body has a large reserve. This helps with treatment: when factor VIII is injected, you need not reach 100 % to prevent most bleedings.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wunde', zeit: 3, blut: 'g', locked: ['zeit', 'blut'] },
      text: {
        de: 'Manchmal gerinnt Blut am falschen Ort: im Gefäß, ganz ohne Wunde. Ein solcher Klumpen heißt **Thrombose**. Verstopft er eine Ader im Herzen, ist das ein Herzinfarkt, im Gehirn ein Schlaganfall.\n\nBei einer Wunde hilft Drücken: Lege ein sauberes Tuch darauf, drücke fest und halte die Stelle hoch. So haben Plättchen und Fibrin Zeit.',
        zh: '有时血液在错误的地方凝固：在血管里，根本没有伤口。这种血块叫**血栓**。堵住心脏的血管就是心肌梗死，堵住大脑的血管就是中风。\n\n受伤时按压很有用：盖上干净的布，用力按住，并把受伤部位抬高。这样血小板和纤维蛋白就有时间工作。',
        en: 'Sometimes blood clots in the wrong place: inside the vessel, without any wound. Such a clot is called a **thrombosis**. If it blocks an artery of the heart, that is a heart attack, in the brain a stroke.\n\nWith a wound, pressing helps: put a clean cloth on it, press firmly and hold the spot up. That gives platelets and fibrin time.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was hält den weichen Pfropf aus Blutplättchen fest?', zh: '是什么把柔软的血小板塞固定住？', en: 'What holds the soft plug of platelets in place?' },
          options: [
            { de: 'rote Blutzellen', zh: '红细胞', en: 'red blood cells' },
            { de: 'der Blutdruck', zh: '血压', en: 'the blood pressure' },
            { de: 'ein Netz aus Fibrinfäden', zh: '纤维蛋白丝织成的网', en: 'a net of fibrin threads' }
          ],
          answer: 2,
          explain: { de: 'Es wirkt wie ein Fischernetz über dem Pfropf.', zh: '它像一张渔网罩在塞子上。', en: 'It works like a fishing net over the plug.' }
        },
        {
          q: { de: 'Warum soll man Schorf nicht abkratzen?', zh: '为什么不该抠掉伤口上的痂？', en: 'Why should you not scratch off a scab?' },
          options: [
            { de: 'Darunter wächst noch neue Haut, sie wäre wieder offen.', zh: '下面的新皮肤还在长，抠掉伤口又会裂开。', en: 'New skin is still growing beneath, it would be open again.' },
            { de: 'Schorf ist giftig.', zh: '痂有毒。', en: 'Scabs are poisonous.' },
            { de: 'Das Blut wird sonst dünner.', zh: '否则血会变稀。', en: 'Otherwise the blood gets thinner.' }
          ],
          answer: 0,
          explain: { de: 'Schorf ist ein natürliches Pflaster und hält Keime ab.', zh: '痂是天然的创可贴，能挡住病菌。', en: 'A scab is a natural plaster and keeps germs out.' }
        },
        {
          q: {
            de: 'Jemand mit 50 % Faktor VIII schneidet sich in den Finger. Was ist zu erwarten?',
            zh: '第八因子只有 50 % 的人划伤手指，会怎样？',
            en: 'Someone with 50 % factor VIII cuts a finger. What is to be expected?'
          },
          options: [
            { de: 'Die Wunde blutet doppelt so lange.', zh: '出血时间是两倍。', en: 'The wound bleeds twice as long.' },
            { de: 'Die Wunde schließt sich fast wie bei allen anderen.', zh: '伤口几乎和其他人一样封上。', en: 'The wound closes almost as in everyone else.' },
            { de: 'Die Wunde schließt sich nie.', zh: '伤口永远不会封上。', en: 'The wound never closes.' }
          ],
          answer: 1,
          explain: { de: 'Die Hälfte des Faktors reicht für eine fast normale Gerinnung.', zh: '一半的因子就足够几乎正常地凝血。', en: 'Half the factor is enough for almost normal clotting.' }
        }
      ]
    }
  ]
});
