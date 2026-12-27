/* Y-C02 · Reflexe / 反射 / Reflexes */
Lab.lesson({
  id: 'Y-C02',
  requires: [{ src: 'sims/reflex3d.js', module: true }],
  sim: () => Sims.reflex3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { weg: 'reflex', huelle: true, reset: true, locked: ['weg', 'huelle'] },
      text: {
        de: 'Die Ärztin klopft mit einem Gummihammer unter deine Kniescheibe, und dein Unterschenkel schwingt nach vorn. Du hast nichts dazu getan: Das ist ein [[reflex]].\n\nDer Schlag auf die Sehne dehnt den Streckmuskel im Oberschenkel ganz kurz. Fühler im Muskel melden das über die **blaue** [[nervenzelle]] an das [[rueckenmark]]. Dort springt das Signal auf die **rote** Nervenzelle über, und die lässt denselben Muskel zucken. Klopfe selbst. Alles läuft in Zeitlupe.',
        zh: '医生用橡皮锤敲你的膝盖下方，你的小腿就向前踢。你什么也没做：这就是[[reflex]]。\n\n敲击肌腱，使大腿前面的伸肌被拉长一瞬间。肌肉里的感受器通过**蓝色**的[[nervenzelle]]把消息报告给[[rueckenmark]]。信号在那里传给**红色**的神经细胞，它使同一块肌肉收缩。你来敲一下，动画是慢动作。',
        en: 'The doctor taps below your kneecap with a rubber hammer, and your lower leg swings forward. You did nothing to make it happen: this is a [[reflex]].\n\nThe tap on the tendon stretches the extensor muscle in the thigh for a moment. Sensors in the muscle report this along the **blue** [[nervenzelle]] to the [[rueckenmark]]. There the signal jumps to the **red** nerve cell, which makes the same muscle twitch. Tap yourself. Everything runs in slow motion.'
      }
    },
    {
      type: 'predict',
      sim: { weg: 'reflex', huelle: true, hide: true, locked: ['weg', 'huelle', 'los'] },
      text: {
        de: 'Jetzt sollst du das Bein **bewusst** heben, sobald du den Schlag spürst. Dafür muss das Signal ins Gehirn und wieder zurück. Was ist schneller?',
        zh: '现在换一种做法：你一感觉到敲击，就**有意识地**抬腿。为此信号必须先到大脑，再传回来。哪个更快？',
        en: 'Now you are to lift the leg **on purpose** as soon as you feel the tap. For this the signal has to go to the brain and back. Which is faster?'
      },
      options: [
        { de: 'die bewusste Bewegung, weil das Gehirn sehr schnell denkt', zh: '有意识的动作，因为大脑想得很快', en: 'the conscious movement, because the brain thinks very fast' },
        { de: 'beide sind gleich schnell', zh: '一样快', en: 'both are equally fast' },
        { de: 'der Reflex', zh: '反射', en: 'the reflex' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { weg: 'reflex', huelle: true, reset: true, locked: ['huelle'] },
      text: {
        de: 'Klopfe einmal beim Reflex und einmal beim bewussten Weg. Warte jeweils, bis sich das Bein bewegt, und vergleiche die Zeiten.',
        zh: '反射和有意识的路线各敲一次。每次等到腿动起来，再比较时间。',
        en: 'Tap once with the reflex and once with the conscious path. Wait each time until the leg moves, and compare the times.'
      },
      goal: s => s.seen.includes('reflex:1') && s.seen.includes('bewusst:1'),
      done: {
        de: 'Der Reflex braucht rund 31 ms, die bewusste Bewegung rund 212 ms, also fast siebenmal so lange. Der weitere Weg kostet nur wenig. Die meiste Zeit braucht das Gehirn zum Erkennen und Entscheiden.',
        zh: '反射约需 31 ms，有意识的动作约需 212 ms，差不多是 7 倍。路远一些，只多花一点时间。大部分时间是大脑用来识别和决定的。',
        en: 'The reflex takes about 31 ms, the conscious movement about 212 ms, almost seven times as long. The longer path costs only little. The brain needs most of the time to recognise and decide.'
      }
    },
    {
      type: 'predict',
      sim: { weg: 'reflex', huelle: true, hide: true, locked: ['weg', 'huelle', 'los'] },
      text: {
        de: 'Schnelle Nervenfasern haben eine isolierende Hülle (weiß) mit kleinen Lücken. In unserem Modell leiten sie mit 50 m/s. Ohne Hülle sind es nur 1 m/s. Der Weg beim Reflex ist 1 m lang. Wie lange ist das Signal ohne Hülle allein in den Nerven unterwegs?',
        zh: '传导快的神经纤维外面有一层绝缘的髓鞘（白色），上面有小间隙。在我们的模型中，它们的传导速度是 50 m/s，没有髓鞘时只有 1 m/s。反射的路程是 1 m。没有髓鞘时，信号仅在神经中就要走多久？',
        en: 'Fast nerve fibres have an insulating sheath (white) with small gaps. In our model they conduct at 50 m/s. Without the sheath it is only 1 m/s. The path of the reflex is 1 m long. How long does the signal travel in the nerves alone without the sheath?'
      },
      options: [{ de: '1 Sekunde', zh: '1 秒', en: '1 second' }, { de: '0,02 Sekunden', zh: '0.02 秒', en: '0.02 seconds' }, { de: '50 Sekunden', zh: '50 秒', en: '50 seconds' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { weg: 'reflex', huelle: true, reset: true, locked: ['weg'] },
      text: {
        de: 'Schalte die Hülle aus und klopfe. Vergleiche mit dem Reflex mit Hülle.',
        zh: '关掉髓鞘，再敲一下。与有髓鞘的反射比较。',
        en: 'Switch off the sheath and tap. Compare with the reflex with the sheath.'
      },
      goal: s => s.seen.includes('reflex:0') && s.seen.includes('reflex:1'),
      done: {
        de: 'Statt 31 ms dauert es nun über 1000 ms. Mit Hülle springt das Signal von Lücke zu Lücke. Ohne sie würdest du beim Stolpern hinfallen, bevor dein Bein reagiert.',
        zh: '原来是 31 ms，现在超过 1000 ms。有髓鞘时，信号从一个间隙跳到下一个间隙。没有它，你绊倒时，腿还没反应就已经摔在地上了。',
        en: 'Instead of 31 ms it now takes over 1000 ms. With the sheath the signal jumps from gap to gap. Without it you would fall when you trip before your leg reacts.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wo wird beim Kniesehnenreflex das Signal auf die Nervenzelle umgeschaltet, die den Muskel zucken lässt?',
            zh: '在膝跳反射中，信号在哪里转接到使肌肉收缩的神经细胞上？',
            en: 'In the knee-jerk reflex, where is the signal switched to the nerve cell that makes the muscle twitch?'
          },
          options: [
            { de: 'im Gehirn', zh: '在大脑', en: 'in the brain' },
            { de: 'im Rückenmark', zh: '在脊髓', en: 'in the spinal cord' },
            { de: 'im Knie', zh: '在膝盖', en: 'in the knee' }
          ],
          answer: 1,
          explain: {
            de: 'Das Gehirn erfährt davon erst, wenn das Bein schon in Bewegung ist.',
            zh: '等大脑知道时，腿已经在动了。',
            en: 'The brain learns of it only when the leg is already moving.'
          }
        },
        {
          q: {
            de: 'Ein Signal läuft mit 50 m/s durch einen 2 m langen Weg. Wie lange ist es unterwegs?',
            zh: '信号以 50 m/s 的速度走过 2 m 长的路。需要多久？',
            en: 'A signal runs along a path of 2 m at 50 m/s. How long does it take?'
          },
          options: [{ de: '100 ms', zh: '100 ms', en: '100 ms' }, { de: '25 ms', zh: '25 ms', en: '25 ms' }, { de: '40 ms', zh: '40 ms', en: '40 ms' }],
          answer: 2,
          explain: { de: '2 m : 50 m/s = 0,04 s = 40 ms.', zh: '2 m ÷ 50 m/s = 0.04 s = 40 ms。', en: '2 m ÷ 50 m/s = 0.04 s = 40 ms.' }
        },
        {
          q: { de: 'Welche Bewegung ist ein Reflex?', zh: '下面哪个动作是反射？', en: 'Which movement is a reflex?' },
          options: [
            {
              de: 'Du ziehst die Hand von der heißen Herdplatte weg, bevor du den Schmerz spürst.',
              zh: '还没觉得疼，你的手就从烫的炉子上缩了回来。',
              en: 'You pull your hand from the hot stove before you feel the pain.'
            },
            { de: 'Du fängst einen Ball, den dir jemand zuwirft.', zh: '你接住别人扔来的球。', en: 'You catch a ball that someone throws to you.' },
            { de: 'Du hebst die Hand, weil du eine Frage beantworten willst.', zh: '你想回答问题，所以举手。', en: 'You raise your hand because you want to answer a question.' }
          ],
          answer: 0,
          explain: {
            de: 'Sie läuft über das Rückenmark ab, ohne dass du dich entscheidest. Fangen und Melden steuert das Gehirn.',
            zh: '它通过脊髓完成，不需要你作决定。接球和举手由大脑控制。',
            en: 'It runs via the spinal cord without any decision of yours. Catching and raising your hand are controlled by the brain.'
          }
        }
      ]
    }
  ]
});
