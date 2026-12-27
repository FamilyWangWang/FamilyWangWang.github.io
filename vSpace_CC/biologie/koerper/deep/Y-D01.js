/* Y-D01 · Wissen: Aktionspotenzial */
Lab.deep({
  id: 'Y-D01',
  lead: {
    de: 'Nerven leiten Signale als kurze Spannungssprünge. Ein solches [[aktionspotenzial]] entsteht, sobald die [[schwelle]] überschritten ist, und sieht dann immer gleich aus. Erst strömt Natrium ein, dann Kalium aus.',
    zh: '神经用短暂的电压跳变传递信号。只要超过[[schwelle]]，就会产生这样的[[aktionspotenzial]]，而且每次形状都一样。先是钠流入，然后钾流出。',
    en: 'Nerves conduct signals as short jumps in voltage. Such an [[aktionspotenzial]] arises as soon as the [[schwelle]] is crossed, and then it always looks the same. First sodium flows in, then potassium flows out.'
  },
  seen: {
    de: '**Reiz und Antwort** (100 % Natrium):\n\n<table><tr><th>Reiz</th><th>höchste Spannung</th></tr><tr><td>6 mV</td><td>−64 mV, kein Aktionspotenzial</td></tr><tr><td>7 mV</td><td>+32 mV</td></tr><tr><td>15 mV</td><td>+35 mV</td></tr><tr><td>30 mV</td><td>+36 mV</td></tr></table>\n\n**Natrium außen** (Reiz 15 mV): Bei 50 % erreicht die Spitze +19 mV, bei 20 % nur −4 mV.\n\nDanach fällt die Spannung auf etwa −81 mV. Im Modell dauert alles einige Millisekunden, weil der Tintenfisch in kaltem Wasser lebt. In deinen Nerven bei 37 °C ist ein Aktionspotenzial nach rund 1 ms vorbei.',
    zh: '**刺激与反应**（钠为 100 %）：\n\n<table><tr><th>刺激</th><th>最高电压</th></tr><tr><td>6 mV</td><td>−64 mV，没有动作电位</td></tr><tr><td>7 mV</td><td>+32 mV</td></tr><tr><td>15 mV</td><td>+35 mV</td></tr><tr><td>30 mV</td><td>+36 mV</td></tr></table>\n\n**膜外的钠**（刺激 15 mV）：50 % 时峰值为 +19 mV，20 % 时只有 −4 mV。\n\n之后电压降到约 −81 mV。模型中整个过程要几毫秒，因为枪乌贼生活在冷水里。在你 37 °C 的神经中，一个动作电位约 1 ms 就结束。',
    en: '**Stimulus and response** (100 % sodium):\n\n<table><tr><th>stimulus</th><th>highest voltage</th></tr><tr><td>6 mV</td><td>−64 mV, no action potential</td></tr><tr><td>7 mV</td><td>+32 mV</td></tr><tr><td>15 mV</td><td>+35 mV</td></tr><tr><td>30 mV</td><td>+36 mV</td></tr></table>\n\n**Sodium outside** (stimulus 15 mV): at 50 % the peak reaches +19 mV, at 20 % only −4 mV.\n\nAfter that the voltage falls to about −81 mV. In the model everything takes a few milliseconds because the squid lives in cold water. In your nerves at 37 °C an action potential is over after about 1 ms.'
  },
  why: {
    de: '**Woher kommt die Ruhespannung?** Eine Pumpe schafft ständig Natrium hinaus und Kalium hinein und verbraucht dafür ATP. In Ruhe ist die Membran vor allem für Kalium durchlässig. Einige K⁺-Ionen wandern deshalb nach außen, wo wenig davon ist. Zurück bleibt innen ein Überschuss an negativer Ladung. Sie zieht K⁺ zurück, bis sich beides die Waage hält.\n\n**Warum gibt es eine Schwelle?** Ein Reiz öffnet einige Natriumkanäle. Einströmendes Na⁺ macht das Innere positiver, und das öffnet weitere Kanäle. Das ist eine Rückkopplung, die sich selbst verstärkt. Gleichzeitig strömt aber immer etwas K⁺ aus und bremst. Unterhalb der Schwelle gewinnt die Bremse. Darüber gewinnt die Lawine, und sie ist nicht mehr aufzuhalten.\n\n**Warum ist die Spitze immer gleich hoch?** Der Reiz ist nur der Auslöser, wie der Finger am ersten Dominostein. Die Energie steckt im Gefälle des Natriums. Die Spannung läuft auf den Wert zu, bei dem kein Na⁺ mehr einströmen würde, hier +45 mV. Ganz erreicht sie ihn nicht, weil sich die Kanäle vorher schließen.\n\n**Warum läuft das Signal nur in eine Richtung?** Nach dem Öffnen verriegeln sich die Natriumkanäle für kurze Zeit. In dieser Refraktärzeit ist der Abschnitt nicht erregbar. Der Strom öffnet daher nur Kanäle im nächsten, noch frischen Abschnitt. Das begrenzt auch die Häufigkeit auf einige Hundert Impulse pro Sekunde.\n\n**Geht der Faser nicht das Natrium aus?** Nein. Um die Spannung um 100 mV zu ändern, reicht ein winziger Teil der Ionen. In dicken Fasern ist es weniger als ein Zehntausendstel. Auch ohne laufende Pumpe wären noch sehr viele Impulse möglich.\n\n**Wie wird die Leitung schnell?** Viele Nervenfasern von Wirbeltieren sind mit Myelin umwickelt, einer fettreichen Isolierung. Nur an kleinen Lücken entstehen neue Aktionspotenziale. Das Signal springt von Lücke zu Lücke und schafft bis über 100 m/s. Der Tintenfisch hat kein Myelin. Er löst das Problem mit einer bis zu 1 mm dicken Faser.\n\n**Warum gerade der Tintenfisch?** Weil in eine so dicke Faser ein Messdraht hineinpasst. So konnten Alan Hodgkin und Andrew Huxley 1952 die Ströme einzeln messen und in Gleichungen fassen. Von den Kanälen selbst wusste man damals noch nichts Genaues.\n\n**Warum fällt die Spannung kurz unter den Ruhewert?** Die Kaliumkanäle reagieren langsam und schließen auch langsam. Eine Weile ist die Membran deshalb durchlässiger für Kalium als in Ruhe. Die Spannung nähert sich dem Kaliumwert von −82 mV. In dieser Zeit braucht es einen stärkeren Reiz als sonst.\n\n**Wie sieht so ein Kanal aus?** Es ist ein Eiweiß mit einem engen Loch in der Mitte. Geladene Teile davon spüren die Spannung und bewegen sich, wenn sie sich ändert. Dadurch geht eine Art Tür auf. Der Natriumkanal hat zusätzlich einen Stöpsel, der etwa eine Millisekunde später das Loch verschließt. Durch einen offenen Kanal strömen mehrere Tausend Ionen pro Millisekunde.',
    zh: '**静息电压是怎么来的？** 有一种泵不断把钠运出去，把钾运进来，为此消耗 ATP。静息时，膜主要让钾通过。于是一些 K⁺ 离子跑到钾较少的外面，里面就剩下多余的负电荷。负电荷又把 K⁺ 拉回来，直到两者平衡。\n\n**为什么有阈值？** 刺激打开一些钠通道。流入的 Na⁺ 使内侧更正，又打开更多通道。这是自我增强的反馈。但同时总有一些 K⁺ 流出，起刹车作用。低于阈值时，刹车占上风。高于阈值时，雪崩占上风，再也挡不住。\n\n**为什么峰值总是一样高？** 刺激只是触发，就像推倒第一张多米诺骨牌的手指。能量储存在钠的浓度差里。电压趋向不再有 Na⁺ 流入的数值，这里是 +45 mV。它达不到这个值，因为通道提前关闭了。\n\n**信号为什么只朝一个方向传？** 钠通道打开之后会锁住一小段时间。在这段不应期里，该处不能再兴奋。所以电流只能打开前方还没用过的部位的通道。这也把频率限制在每秒几百次。\n\n**纤维里的钠不会用完吗？** 不会。要使电压改变 100 mV，只需极少的离子。在粗的纤维里不到万分之一。即使泵停下，也还能产生很多次冲动。\n\n**怎样传得更快？** 脊椎动物的许多神经纤维包着髓鞘，一种富含脂肪的绝缘层。只有在小小的间隙处才产生新的动作电位。信号从一个间隙跳到下一个间隙，速度可超过 100 m/s。枪乌贼没有髓鞘，它靠粗达 1 mm 的纤维来解决。\n\n**为什么偏偏用枪乌贼？** 因为这么粗的纤维里能插进测量用的导线。1952 年，艾伦·霍奇金和安德鲁·赫胥黎就这样分别测出各种电流，并写成方程。当时人们对通道本身还没有确切的了解。\n\n**电压为什么会短暂低于静息值？** 钾通道反应慢，关得也慢。所以有一段时间，膜对钾的通透性比静息时大，电压接近钾的平衡值 −82 mV。这段时间需要比平时更强的刺激。\n\n**这样的通道是什么样的？** 它是一种蛋白质，中间有一个窄孔。带电的部分能感受电压，电压变化时就会移动，像门一样打开。钠通道还有一个塞子，约一毫秒后把孔堵住。一个打开的通道每毫秒能通过几千个离子。',
    en: '**Where does the resting voltage come from?** A pump constantly carries sodium out and potassium in, using ATP. At rest the membrane lets mainly potassium through. So some K⁺ ions move outside, where there is little of it. A surplus of negative charge remains inside. It pulls K⁺ back until the two are in balance.\n\n**Why is there a threshold?** A stimulus opens some sodium channels. Inflowing Na⁺ makes the inside more positive, and this opens more channels. That is a feedback that strengthens itself. At the same time some K⁺ always flows out and acts as a brake. Below the threshold the brake wins. Above it the avalanche wins, and it can no longer be stopped.\n\n**Why is the peak always equally high?** The stimulus is only the trigger, like the finger on the first domino. The energy lies in the sodium gradient. The voltage heads for the value at which no more Na⁺ would flow in, here +45 mV. It does not quite reach it, because the channels close before that.\n\n**Why does the signal run in only one direction?** After opening, the sodium channels lock for a short time. In this refractory period the section cannot be excited. So the current opens only channels in the next, still fresh section. This also limits the frequency to a few hundred impulses per second.\n\n**Does the fibre not run out of sodium?** No. To change the voltage by 100 mV, a tiny part of the ions is enough. In thick fibres it is less than a ten-thousandth. Even without the pump running a great many impulses would still be possible.\n\n**How does conduction become fast?** Many nerve fibres of vertebrates are wrapped in myelin, an insulation rich in fat. New action potentials arise only at small gaps. The signal jumps from gap to gap and reaches more than 100 m/s. The squid has no myelin. It solves the problem with a fibre up to 1 mm thick.\n\n**Why the squid of all animals?** Because a measuring wire fits into such a thick fibre. In this way Alan Hodgkin and Andrew Huxley were able to measure the currents separately in 1952 and put them into equations. At that time nothing exact was known about the channels themselves.\n\n**Why does the voltage fall briefly below the resting value?** The potassium channels react slowly and also close slowly. So for a while the membrane lets more potassium through than at rest. The voltage approaches the potassium value of −82 mV. During this time a stronger stimulus than usual is needed.\n\n**What does such a channel look like?** It is a protein with a narrow hole in the middle. Charged parts of it sense the voltage and move when it changes. This opens a kind of door. The sodium channel also has a plug that closes the hole about one millisecond later. Several thousand ions per millisecond flow through an open channel.'
  },
  formula: {
    intro: { de: 'Bei welcher Spannung strömt ein Ion im Mittel nicht mehr?', zh: '电压是多少时，某种离子平均不再流动？', en: 'At which voltage does an ion no longer flow on average?' },
    eq: { de: 'E = 58 mV · lg(cₐ / cᵢ)', zh: 'E = 58 mV · lg(cₒ / cᵢ)', en: 'E = 58 mV · log₁₀(cₒ / cᵢ)' },
    read: { de: 'Nernst-Gleichung für einfach positive Ionen bei 20 °C.', zh: '能斯特方程，适用于 20 °C 时带一个正电荷的离子。', en: 'Nernst equation for singly positive ions at 20 °C.' },
    symbols: [
      [{ de: 'cₐ', zh: 'cₒ', en: 'cₒ' }, { de: 'Konzentration außen', zh: '膜外浓度', en: 'concentration outside' }],
      ['cᵢ', { de: 'Konzentration innen', zh: '膜内浓度', en: 'concentration inside' }],
      ['E', { de: 'Gleichgewichtsspannung', zh: '平衡电压', en: 'equilibrium voltage' }]
    ],
    example: {
      de: 'Tintenfisch, Kalium: außen 20, innen 400 mmol/l.\n\n1. 20 : 400 = 0,05 und lg 0,05 ≈ −1,30\n\n2. E = 58 mV · (−1,30) ≈ −75 mV\n\nFür Natrium (außen 440, innen 50): E ≈ 58 mV · 0,94 ≈ +55 mV. Das Modell rechnet mit den etwas anderen Werten, die Hodgkin und Huxley gemessen haben.',
      zh: '枪乌贼的钾：膜外 20，膜内 400 mmol/l。\n\n1. 20 ÷ 400 = 0.05，lg 0.05 ≈ −1.30\n\n2. E = 58 mV · (−1.30) ≈ −75 mV\n\n钠（膜外 440，膜内 50）：E ≈ 58 mV · 0.94 ≈ +55 mV。模型用的是霍奇金和赫胥黎测得的数值，略有不同。',
      en: 'Squid, potassium: outside 20, inside 400 mmol/l.\n\n1. 20 ÷ 400 = 0.05 and log₁₀ 0.05 ≈ −1.30\n\n2. E = 58 mV · (−1.30) ≈ −75 mV\n\nFor sodium (outside 440, inside 50): E ≈ 58 mV · 0.94 ≈ +55 mV. The model uses the slightly different values measured by Hodgkin and Huxley.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Nerv fließt Strom wie in einem Kabel.“', zh: '“神经里的电流像在电线里一样流动。”', en: '"Current flows in a nerve as in a cable."' },
      fix: {
        de: 'Im Kabel wandern Elektronen der Länge nach. Im Nerv treten Ionen quer durch die Membran, und das Signal wird immer wieder neu erzeugt.',
        zh: '电线里是电子沿着导线移动。神经里是离子横穿膜，信号不断重新产生。',
        en: 'In a cable electrons move lengthwise. In a nerve ions pass across the membrane, and the signal is generated anew again and again.'
      }
    },
    {
      claim: { de: '„Die Natrium-Kalium-Pumpe erzeugt das Aktionspotenzial.“', zh: '“动作电位是由钠钾泵产生的。”', en: '"The sodium-potassium pump produces the action potential."' },
      fix: {
        de: 'Sie lädt nur die Batterie auf. Das Aktionspotenzial selbst entsteht durch Ionen, die durch offene Kanäle strömen.',
        zh: '它只负责“充电”。动作电位本身是离子通过打开的通道流动产生的。',
        en: 'It only charges the battery. The action potential itself arises from ions flowing through open channels.'
      }
    },
    {
      claim: { de: '„Starker Schmerz bedeutet hohe Aktionspotenziale.“', zh: '“剧痛就是动作电位更高。”', en: '"Strong pain means high action potentials."' },
      fix: {
        de: 'Die Höhe bleibt gleich. Es feuern mehr Fasern, und sie feuern häufiger.',
        zh: '高度不变。是更多的纤维放电，而且更频繁。',
        en: 'The height stays the same. More fibres fire, and they fire more often.'
      }
    }
  ],
  life: {
    de: '**Beim Zahnarzt.** Die Spritze enthält Lidocain oder ein ähnliches Mittel. Es blockiert Natriumkanäle an Ort und Stelle. Der Schmerzreiz ist da, aber kein Signal erreicht das Gehirn.\n\n**Kälte betäubt.** In kalten Fingern arbeiten die Kanäle langsamer, und die Leitung wird schwächer. Deshalb kühlt man einen Stoß mit Eis.\n\n**Multiple Sklerose.** Dabei greift das Immunsystem das Myelin an. Signale werden langsam oder bleiben stecken. Betroffene spüren zum Beispiel Kribbeln, Schwäche oder Sehstörungen.\n\n**EKG und EEG.** Wenn sehr viele Zellen gemeinsam ihre Spannung ändern, lässt sich das noch auf der Haut messen, allerdings nur mit etwa einem Millivolt am Herzen und wenigen Hundertsteln davon am Kopf.',
    zh: '**看牙医。** 注射的麻药含利多卡因或类似药物，它在局部阻断钠通道。疼痛刺激还在，但没有信号到达大脑。\n\n**低温能麻木。** 手指冰冷时，通道工作变慢，传导变弱。所以撞伤后要用冰敷。\n\n**多发性硬化。** 患病时免疫系统攻击髓鞘，信号变慢或传不过去。患者可能感到刺麻、无力或视力障碍。\n\n**心电图和脑电图。** 当大量细胞同时改变电压时，在皮肤上也能测到，不过心脏处只有约一毫伏，头部更是只有它的百分之几。',
    en: '**At the dentist.** The injection contains lidocaine or a similar substance. It blocks sodium channels on the spot. The pain stimulus is there, but no signal reaches the brain.\n\n**Cold numbs.** In cold fingers the channels work more slowly, and conduction gets weaker. That is why a knock is cooled with ice.\n\n**Multiple sclerosis.** Here the immune system attacks the myelin. Signals become slow or get stuck. Those affected feel tingling, weakness or problems with their sight, for example.\n\n**ECG and EEG.** When very many cells change their voltage together, this can still be measured on the skin, though only about one millivolt at the heart and a few hundredths of that on the head.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Faser wird mit 12 mV und danach mit 24 mV gereizt, beides über der Schwelle. Wie unterscheiden sich die Aktionspotenziale?',
        zh: '先用 12 mV，再用 24 mV 刺激一条纤维，两者都超过阈值。动作电位有什么不同？',
        en: 'A fibre is stimulated with 12 mV and then with 24 mV, both above the threshold. How do the action potentials differ?'
      },
      options: [
        { de: 'Das zweite ist doppelt so hoch.', zh: '第二个高一倍。', en: 'The second is twice as high.' },
        { de: 'Beim zweiten Reiz entsteht keines.', zh: '第二次刺激不会产生。', en: 'With the second stimulus none arises.' },
        {
          de: 'Sie sind fast gleich hoch, das zweite beginnt nur etwas früher.',
          zh: '高度几乎相同，第二个只是稍早出现。',
          en: 'They are almost equally high, the second only begins a little earlier.'
        }
      ],
      answer: 2,
      explain: { de: 'Der stärkere Reiz bringt die Lawine schneller in Gang.', zh: '较强的刺激使雪崩更快启动。', en: 'The stronger stimulus starts the avalanche faster.' }
    },
    {
      q: {
        de: 'Durch einen Fehler schließen sich die Natriumkanäle nicht mehr von selbst. Was ist zu erwarten?',
        zh: '由于缺陷，钠通道不再自动关闭。会怎样？',
        en: 'Because of a fault the sodium channels no longer close by themselves. What is to be expected?'
      },
      options: [
        { de: 'Die Spannung bleibt länger positiv.', zh: '电压保持为正的时间更长。', en: 'The voltage stays positive for longer.' },
        { de: 'Die Spannung steigt gar nicht erst an.', zh: '电压根本不会上升。', en: 'The voltage does not rise at all.' },
        { de: 'Das Ruhepotenzial wird negativer.', zh: '静息电位变得更负。', en: 'The resting potential becomes more negative.' }
      ],
      answer: 0,
      explain: {
        de: 'Natrium strömt weiter ein und wirkt dem ausströmenden Kalium entgegen.',
        zh: '钠继续流入，抵消了钾流出的作用。',
        en: 'Sodium keeps flowing in and works against the outflowing potassium.'
      }
    },
    {
      q: {
        de: 'Eine Faser leitet mit 50 m/s. Wie lange braucht ein Signal vom Fuß zum Rückenmark, wenn der Weg 1 m lang ist?',
        zh: '一条纤维的传导速度为 50 m/s。信号从脚到脊髓走 1 m 需要多久？',
        en: 'A fibre conducts at 50 m/s. How long does a signal take from the foot to the spinal cord if the way is 1 m long?'
      },
      options: [{ de: '2 ms', zh: '2 ms', en: '2 ms' }, { de: '20 ms', zh: '20 ms', en: '20 ms' }, { de: '50 ms', zh: '50 ms', en: '50 ms' }],
      answer: 1,
      explain: { de: '1 m : 50 m/s = 0,02 s.', zh: '1 m ÷ 50 m/s = 0.02 s。', en: '1 m ÷ 50 m/s = 0.02 s.' }
    }
  ],
  ledger: [
    { v: 0.05, calc: () => 20 / 400, note: '' },
    { v: -1.3, calc: () => Math.log10(0.05), note: '' },
    { v: -75, calc: () => 58 * Math.log10(0.05), note: 'mV' },
    { v: 0.94, calc: () => Math.log10(440 / 50), note: '' },
    { v: 55, calc: () => 58 * Math.log10(440 / 50), note: 'mV' },
    { v: 0.02, calc: () => 1 / 50, note: 's' },
    { v: 45, calc: () => 45, note: 'mV' }
  ]
});
