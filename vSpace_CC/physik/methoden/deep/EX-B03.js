/* EX-B03 · Wissen: Genau oder nur gleichmäßig? */
Lab.deep({
  id: 'EX-B03',
  lead: {
    de: 'Zehn gleiche Ergebnisse können zehnmal falsch sein. Wer das weiß, prüft zuerst sein Messgerät.',
    zh: '十次一样的结果，也可能十次都错。明白这一点的人，会先检验自己的仪器。',
    en: 'Ten equal results can be wrong ten times. Whoever knows this tests the instrument first.'
  },
  seen: {
    de: 'Auf der Scheibe:\n\n<table><tr><th>Rohr</th><th>Mitte der Treffer nach 5 Kugeln</th><th>nach 40 Kugeln</th></tr><tr><td>streut stark, zielt richtig</td><td>1,9 cm daneben</td><td>0,3 cm daneben</td></tr><tr><td>streut wenig, ist verstellt</td><td>7,0 cm daneben</td><td>7,3 cm daneben</td></tr></table>\n\nWaage A zeigte immer 12 g zu viel, Waage B immer 5 % zu viel. Beide Fehler fanden wir mit bekannten Gewichtsstücken.',
    zh: '靶子上：\n\n<table><tr><th>管子</th><th>5 个球后的中心</th><th>40 个球后</th></tr><tr><td>很分散，瞄得正</td><td>偏 1.9 cm</td><td>偏 0.3 cm</td></tr><tr><td>很集中，但装偏了</td><td>偏 7.0 cm</td><td>偏 7.3 cm</td></tr></table>\n\n秤 A 总是多 12 g，秤 B 总是多 5 %。这两种误差都是用已知的砝码找到的。',
    en: 'On the target:\n\n<table><tr><th>tube</th><th>centre of the hits after 5 balls</th><th>after 40 balls</th></tr><tr><td>scatters a lot, aims correctly</td><td>1.9 cm off</td><td>0.3 cm off</td></tr><tr><td>scatters little, is out of line</td><td>7.0 cm off</td><td>7.3 cm off</td></tr></table>\n\nScale A always showed 12 g too much, scale B always 5 % too much. We found both errors with known weights.'
  },
  why: {
    de: '**Warum hilft Wiederholen nur beim Streuen?** Zufällige Abweichungen gehen mal nach links, mal nach rechts. Zählt man viele zusammen, heben sie sich fast auf. Eine systematische Abweichung geht immer in **dieselbe** Richtung. Da hebt sich nichts auf.\n\n**Welche Wörter braucht man?** Liegen die Werte dicht beieinander, sind sie **präzise**. Liegt ihr Mittelwert nahe am wahren Wert, sind sie **richtig**. Ein gutes Messgerät schafft beides.\n\n**Woher kommen systematische Abweichungen?**\n\n- Das Gerät steht nicht auf null.\n- Die Skala stimmt nicht, zum Beispiel bei einem ausgeleierten Maßband.\n- Man liest immer schräg ab. Dieser Fehler heißt **Parallaxe**.\n- Etwas stört unbemerkt, etwa Wind auf der Waage oder warme Hände am Thermometer.\n\n**Wie findet man sie?** Man misst etwas Bekanntes und vergleicht. Das heißt **Kalibrieren**. Für ein Thermometer nimmt man schmelzendes Eis: Es hat 0 °C. Oder man misst dieselbe Größe auf einem ganz anderen Weg. Stimmen beide Wege überein, ist ein gemeinsamer Fehler unwahrscheinlich.\n\n**Warum braucht man zwei bekannte Werte?** Ein Nullpunktfehler ist überall gleich groß. Ein Skalenfehler wächst mit. Mit nur einem Messpunkt kann man die beiden nicht unterscheiden.\n\n**Passiert das auch Profis?** Ja! Das Weltraumteleskop Hubble lieferte ab 1990 zuerst unscharfe Bilder. Sein Spiegel war sehr sorgfältig geschliffen, aber nach einem falsch eingestellten Prüfgerät. Erst eine Reparatur im All im Jahr 1993 machte die Bilder scharf.\n\n**Und wenn man den wahren Wert gar nicht kennt?** So ist es in der Forschung fast immer. Dann vergleichen mehrere Labore dieselbe Probe mit verschiedenen Geräten. Weicht eines deutlich ab, sucht man dort nach der Ursache.',
    zh: '**为什么重复只对分散有用？** 随机误差有时偏左，有时偏右。很多次加在一起，几乎互相抵消。系统误差总是往**同一个**方向偏，什么也抵消不了。\n\n**需要哪些词？** 数值彼此很接近，叫**精密**。平均值接近真实值，叫**准确**。好的仪器两样都做得到。\n\n**系统误差从哪来？**\n\n- 仪器没有调零。\n- 刻度不准，比如被拉松的软尺。\n- 总是斜着读数。这种误差叫**视差**。\n- 有什么在悄悄干扰，比如风吹着秤，或者热手握着温度计。\n\n**怎样发现它？** 测一个已知的东西，再作比较。这叫**校准**。温度计可以用正在融化的冰来校准：它是 0 °C。也可以用完全不同的方法测同一个量。如果两种方法结果一致，就不太可能犯了同样的错误。\n\n**为什么要两个已知值？** 零点误差处处一样大，刻度误差会跟着变大。只有一个测量点，分不清这两种误差。\n\n**专业人员也会这样吗？** 会！哈勃空间望远镜从 1990 年起传回的图像，一开始是模糊的。它的镜子磨得非常仔细，可是所依据的检验设备装错了。直到 1993 年在太空中维修，图像才变清晰。\n\n**如果根本不知道真实值呢？** 在科研中几乎总是这样。这时几个实验室会用不同的仪器测同一个样品。如果哪一家明显不同，就在那里找原因。',
    en: '**Why does repeating help only with scatter?** Random deviations go now to the left, now to the right. If many are added up, they almost cancel out. A systematic deviation always goes in the **same** direction. There nothing cancels.\n\n**Which words are needed?** If the values lie close together, they are **precise**. If their mean lies near the true value, they are **accurate**. A good instrument manages both.\n\n**Where do systematic deviations come from?**\n\n- The instrument is not set to zero.\n- The scale is wrong, for example on a stretched measuring tape.\n- One always reads at an angle. This error is called **parallax**.\n- Something interferes unnoticed, such as wind on the scale or warm hands on the thermometer.\n\n**How are they found?** One measures something known and compares. This is called **calibrating**. For a thermometer one takes melting ice: it is at 0 °C. Or one measures the same quantity in a completely different way. If both ways agree, a shared error is unlikely.\n\n**Why are two known values needed?** A zero error is equally large everywhere. A scale error grows along. With only one measuring point the two cannot be told apart.\n\n**Does this happen to professionals too?** Yes! From 1990 the Hubble Space Telescope at first sent blurred pictures. Its mirror had been ground very carefully, but according to a testing device that was set up wrongly. Only a repair in space in the year 1993 made the pictures sharp.\n\n**And if the true value is not known at all?** In research it is almost always like this. Then several laboratories compare the same sample with different instruments. If one deviates clearly, the cause is looked for there.'
  },
  formula: {
    intro: { de: 'Eine Anzeige korrigieren:', zh: '修正读数：', en: 'Correcting a reading:' },
    eq: { de: 'Masse = Anzeige − Nullpunktfehler', zh: '质量 = 读数 − 零点误差', en: 'mass = reading − zero error' },
    read: {
      de: 'Zeigt das leere Gerät schon etwas an, zieht man genau das ab.',
      zh: '仪器空着时已经有读数，就把它减掉。',
      en: 'If the empty instrument already shows something, exactly that is subtracted.'
    },
    symbols: [[{ de: 'Nullpunktfehler', zh: '零点误差', en: 'zero error' }, { de: 'Anzeige ohne etwas darauf', zh: '什么都不放时的读数', en: 'reading with nothing on it' }]],
    example: {
      de: 'Waage A zeigt leer 12 g, mit einem Apfel 162 g.\n\n1. Abziehen: 162 g − 12 g = 150 g\n\nWaage B zeigt leer 0 g, bei 200 g aber 210 g.\n\n1. Faktor: 210 : 200 = 1,05\n\n2. Bei der Anzeige 84 g liegen also 84 g : 1,05 = 80 g darauf.',
      zh: '秤 A 空着时显示 12 g，放上苹果显示 162 g。\n\n1. 相减：162 g − 12 g = 150 g\n\n秤 B 空着时显示 0 g，放 200 g 时却显示 210 g。\n\n1. 倍数：210 ÷ 200 = 1.05\n\n2. 所以读数为 84 g 时，实际是 84 g ÷ 1.05 = 80 g。',
      en: 'Scale A shows 12 g when empty and 162 g with an apple.\n\n1. Subtract: 162 g − 12 g = 150 g\n\nScale B shows 0 g when empty, but 210 g for 200 g.\n\n1. Factor: 210 : 200 = 1.05\n\n2. So with the reading 84 g there are 84 g : 1.05 = 80 g on it.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Alle Werte sind gleich, also stimmen sie.“', zh: '“所有数值都一样，所以是对的。”', en: '"All values are equal, so they are right."' },
      fix: {
        de: 'Gleich heißt nur präzise. Auch eine falsche Waage zeigt immer dasselbe.',
        zh: '一样只说明精密。不准的秤也总是显示同样的数。',
        en: 'Equal only means precise. A wrong scale also always shows the same.'
      }
    },
    {
      claim: {
        de: '„Das Display zeigt zwei Stellen nach dem Komma, also ist es so genau.“',
        zh: '“屏幕显示两位小数，所以就这么准。”',
        en: '"The display shows two decimal places, so it is that accurate."'
      },
      fix: {
        de: 'Viele Ziffern sagen nichts über die Richtigkeit. Schau in die Anleitung, dort steht die Genauigkeit.',
        zh: '数字多并不说明准确。看看说明书，上面写着精度。',
        en: 'Many digits say nothing about the accuracy. Look in the manual, it states the accuracy.'
      }
    },
    {
      claim: { de: '„Messfehler heißt, jemand war schlampig.“', zh: '“有测量误差，说明有人马虎。”', en: '"Measurement error means someone was careless."' },
      fix: {
        de: 'Jede Messung weicht ein wenig ab. Schlampig ist nur, wer es nicht prüft und nicht dazuschreibt.',
        zh: '每次测量都会有一点偏差。不检验、不注明，才是马虎。',
        en: 'Every measurement deviates a little. Careless is only whoever does not test it and does not note it.'
      }
    }
  ],
  life: {
    de: '**Küchenwaage.** Die Taste „Tara“ stellt die Anzeige mit der leeren Schüssel auf null. So ist der Nullpunktfehler weg.\n\n**Fahrradtacho.** Ist der Reifenumfang falsch eingestellt, stimmt keine Geschwindigkeit. Fahre eine bekannte Strecke und vergleiche.\n\n**Uhr.** Sie geht jeden Tag 3 s vor. Nach einem Monat sind das 90 s. Stellt man sie täglich nach der Funkuhr, bleibt der Fehler klein.\n\n**Fieberthermometer.** Miss dich gesund einmal mit zwei Geräten. Dann weißt du, ob eines immer zu viel anzeigt.',
    zh: '**厨房秤。** “去皮”键能在放着空碗时把读数归零，零点误差就没了。\n\n**自行车码表。** 轮胎周长设错了，所有速度都不对。骑一段已知的路程，比较一下。\n\n**钟表。** 每天快 3 s，一个月就快 90 s。每天按电波钟校准，误差就一直很小。\n\n**体温计。** 健康时用两支体温计各量一次，就知道其中一支是不是总偏高。',
    en: '**Kitchen scale.** The "tare" button sets the reading to zero with the empty bowl on it. This removes the zero error.\n\n**Bicycle speedometer.** If the wheel size is set wrongly, no speed is right. Ride a known distance and compare.\n\n**Clock.** It gains 3 s every day. After a month this is 90 s. If it is set daily by a radio clock, the error stays small.\n\n**Clinical thermometer.** Measure yourself once with two devices when you are healthy. Then you know whether one always shows too much.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Thermometer zeigt in schmelzendem Eis 1,5 °C. Im Zimmer zeigt es 22,5 °C. Es hat nur einen Nullpunktfehler. Wie warm ist es wirklich?',
        zh: '一支温度计放在融化的冰里显示 1.5 °C，在房间里显示 22.5 °C。它只有零点误差。实际室温是多少？',
        en: 'A thermometer shows 1.5 °C in melting ice. In the room it shows 22.5 °C. It has only a zero error. How warm is it really?'
      },
      options: [{ de: '24,0 °C', zh: '24.0 °C', en: '24.0 °C' }, { de: '21,0 °C', zh: '21.0 °C', en: '21.0 °C' }, { de: '22,5 °C', zh: '22.5 °C', en: '22.5 °C' }],
      answer: 1,
      explain: { de: '22,5 − 1,5 = 21,0', zh: '22.5 − 1.5 = 21.0', en: '22.5 − 1.5 = 21.0' }
    },
    {
      q: { de: 'Was hilft gegen eine systematische Abweichung?', zh: '什么能对付系统误差？', en: 'What helps against a systematic deviation?' },
      options: [
        { de: 'viel öfter messen', zh: '多测很多次', en: 'measuring much more often' },
        { de: 'den Mittelwert auf mehr Stellen ausrechnen', zh: '把平均值多算几位', en: 'working out the mean to more digits' },
        { de: 'an bekannten Werten prüfen und korrigieren', zh: '用已知的值检验并修正', en: 'testing with known values and correcting' }
      ],
      answer: 2,
      explain: { de: 'Wiederholen ändert die Verschiebung nicht.', zh: '重复不会改变偏移。', en: 'Repeating does not change the shift.' }
    },
    {
      q: {
        de: 'Fünf Messwerte: 9,2 · 10,9 · 10,1 · 9,4 · 10,4. Der wahre Wert ist 10,0. Was trifft zu?',
        zh: '五个测量值：9.2、10.9、10.1、9.4、10.4。真实值是 10.0。哪种说法对？',
        en: 'Five values: 9.2 · 10.9 · 10.1 · 9.4 · 10.4. The true value is 10.0. What is right?'
      },
      options: [
        { de: 'Sie streuen, aber ihr Mittelwert stimmt.', zh: '它们很分散，但平均值是对的。', en: 'They scatter, but their mean is right.' },
        { de: 'Sie sind präzise, aber verschoben.', zh: '它们很精密，但整体偏移。', en: 'They are precise, but shifted.' },
        { de: 'Sie sind alle unbrauchbar.', zh: '它们全都没用。', en: 'They are all useless.' }
      ],
      answer: 0,
      explain: { de: 'Der Mittelwert ist genau 10,0.', zh: '平均值正好是 10.0。', en: 'The mean is exactly 10.0.' }
    }
  ],
  ledger: [
    { v: 150, calc: () => 162 - 12, note: '' },
    { v: 80, calc: () => 84 / 1.05, note: '' },
    { v: 90, calc: () => 3 * 30, note: '' },
    { v: 21, calc: () => 22.5 - 1.5, note: '' },
    { v: 10, calc: () => (9.2 + 10.9 + 10.1 + 9.4 + 10.4) / 5, note: '' },
    { v: 1.05, calc: () => 210 / 200, note: '' }
  ]
});
