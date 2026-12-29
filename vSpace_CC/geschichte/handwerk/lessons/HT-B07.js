/* HT-B07 · Zhang Heng: Drachen, die Erdbeben melden / 张衡地动仪：会报告地震的龙 / Zhang Heng: dragons that report earthquakes */
Lab.lesson({
  id: 'HT-B07',
  requires: [{ src: 'sims/beben3d.js', module: true }],
  sim: () => Sims.beben3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ruck', ri: '0', hide: true, locked: ['ri'] },
      text: {
        de: 'China, im Jahr **132**. Der Gelehrte **Zhang Heng** zeigt am Kaiserhof ein großes Gefäß aus Bronze. Außen sitzen acht Drachen, jeder mit einer Kugel im Maul. Darunter warten acht Kröten mit offenem Mund.\n\nBebt irgendwo die Erde, soll genau **ein** Drache seine Kugel fallen lassen und so die Richtung verraten.',
        zh: '中国，公元 **132 年**。学者**张衡**在朝廷上展示了一个巨大的青铜器。外面有八条龙，每条龙嘴里含着一颗铜球；下面蹲着八只张着嘴的蟾蜍。\n\n哪里发生地震，就应该恰好有**一条**龙吐出铜球，指明方向。',
        en: 'China, in the year **132**. The scholar **Zhang Heng** shows a large bronze vessel at the imperial court. Eight dragons sit on the outside, each with a ball in its mouth. Below them eight toads wait with open mouths.\n\nIf the earth quakes somewhere, exactly **one** dragon is to drop its ball and so reveal the direction.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ruck', ri: '2', hide: true, locked: ['ri'] },
      text: {
        de: 'Im Modell hängt innen ein schweres Pendel. Der Boden ruckt plötzlich nach **Osten**, und das Gefäß mit ihm. An welche Seite des Gefäßes schlägt das Pendel?',
        zh: '模型里，中间挂着一个重摆。地面突然移向**东**，容器也跟着动。摆会撞到容器的哪一边？',
        en: 'In the model a heavy pendulum hangs inside. The ground suddenly jerks to the **east**, and the vessel with it. Which side of the vessel does the pendulum hit?'
      },
      options: [
        { de: 'an die Ostseite', zh: '东边', en: 'the east side' },
        { de: 'an die Westseite', zh: '西边', en: 'the west side' },
        { de: 'an keine', zh: '哪边都不撞', en: 'neither' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ruck', ri: '0', reset: true },
      text: { de: 'Lass den Boden nach **Osten** und nach **Süden** rucken.', zh: '让地面分别移向**东**和**南**。', en: 'Let the ground jerk to the **east** and to the **south**.' },
      goal: s => s.seen.includes('r:2') && s.seen.includes('r:4'),
      done: {
        de: 'Das Pendel ist **träge**: Es bleibt fast an seinem Platz, während sich das Gefäß darunter wegbewegt. Von innen sieht es aus, als schlüge es in die Gegenrichtung aus. So fliegst du im Bus nach hinten, wenn er anfährt.',
        zh: '摆有**惯性**：容器在下面移开时，它几乎留在原处。从里面看，就像它朝相反方向摆去。公交车起步时你会往后倒，也是同样的道理。',
        en: 'The pendulum has **inertia**: it stays almost in its place while the vessel moves away beneath it. From inside it looks as if it swung the other way. In the same way you are thrown back in a bus when it starts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schwelle', e: 1, hide: true, locked: ['e'] },
      text: {
        de: 'Im Modell erschüttert eine zuschlagende Tür das Gerät mit Stärke **1**, ein Karren mit **2**, ein fernes Erdbeben mit **4**. Der Auslöser reagiert schon ab **1**. Was ist daran schlecht?',
        zh: '模型里，关门的震动强度是 **1**，马车经过是 **2**，远处的地震是 **4**。触发器从 **1** 就有反应。这有什么不好？',
        en: 'In the model a slamming door shakes the device with strength **1**, a cart with **2**, a distant earthquake with **4**. The trigger reacts from **1** on. What is bad about this?'
      },
      options: [
        { de: 'Es verpasst das Erdbeben.', zh: '会漏掉地震。', en: 'It misses the earthquake.' },
        { de: 'Es meldet ständig falschen Alarm.', zh: '会不断误报。', en: 'It keeps giving false alarms.' },
        { de: 'Nichts, je empfindlicher, desto besser.', zh: '没什么不好，越灵敏越好。', en: 'Nothing, the more sensitive the better.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schwelle', e: 1, reset: true },
      text: {
        de: 'Stelle den Auslöser so ein, dass **nur** das Erdbeben gemeldet wird.',
        zh: '调整触发器，让它**只**报告地震。',
        en: 'Set the trigger so that **only** the earthquake is reported.'
      },
      goal: s => s.seen.includes('e:3') || s.seen.includes('e:4'),
      done: {
        de: 'Bei 3 oder 4 stimmt es. Ist die Schwelle zu niedrig, gibt es Fehlalarm. Ist sie zu hoch, bleibt auch das Beben unbemerkt. Vor dieser Wahl steht jeder Melder, vom Rauchmelder bis zum Test beim Arzt.',
        zh: '3 或 4 正合适。阈值太低，会误报；太高，连地震也发现不了。从烟雾报警器到医院的化验，每种检测都面临这个选择。',
        en: 'With 3 or 4 it is right. If the threshold is too low, there are false alarms. If it is too high, the earthquake goes unnoticed too. Every detector faces this choice, from the smoke alarm to a medical test.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ort', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Angenommen, das Gerät zeigt die Richtung zum Beben richtig an. Eine einzige Station meldet: „Nordosten“. Weiß man nun, **wo** es gebebt hat?',
        zh: '假设仪器指出的方向是对的。只有一个站报告：“东北方”。这样就知道震中**在哪里**了吗？',
        en: 'Suppose the device shows the direction to the earthquake correctly. A single station reports: "north-east". Is it known now **where** the earthquake was?'
      },
      options: [
        { de: 'Nein, nur auf welcher Linie.', zh: '不知道，只知道在哪条线上。', en: 'No, only on which line.' },
        { de: 'Ja, ganz genau.', zh: '知道，非常准确。', en: 'Yes, exactly.' },
        { de: 'Ja, wenn man lange genug wartet.', zh: '等久一点就知道了。', en: 'Yes, if you wait long enough.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ort', n: 1, reset: true },
      text: { de: 'Nimm eine **zweite** Station dazu.', zh: '再加上**第二个**站。', en: 'Add a **second** station.' },
      goal: s => s.seen.includes('o:2'),
      done: {
        de: 'Zwei Richtungen schneiden sich in einem Punkt. Heute messen Hunderte Stationen, wann die Wellen ankommen, und berechnen daraus Ort und Stärke in wenigen Minuten.',
        zh: '两个方向交于一点。今天，几百个台站测量地震波到达的时间，几分钟内就能算出地点和强度。',
        en: 'Two directions meet in one point. Today hundreds of stations measure when the waves arrive and calculate place and strength from this within a few minutes.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ruck', ri: '2' },
      text: {
        de: 'Was ist gesichert? Das Geschichtsbuch der Späteren Han-Zeit beschreibt das Gerät und erzählt, es habe ein Beben gemeldet, das in der Hauptstadt niemand spürte. Tage später sei ein Bote mit der Nachricht gekommen.\n\nDas Gerät selbst ist **verschwunden**, eine Zeichnung gibt es nicht. Viele haben es nachgebaut, mit hängendem oder stehendem Pendel. Ob das Original so zuverlässig war, wird bis heute **diskutiert**.\n\nEin Problem: Der erste Ruck kann zum Beben hin **oder** von ihm weg zeigen. Der richtige und der gegenüberliegende Drache sind also schwer zu unterscheiden.',
        zh: '哪些是确定的？《后汉书》描写了这台仪器，还说它报告过一次京城里没有人感觉到的地震，几天后信使才送来消息。\n\n仪器本身已经**失传**，也没有图样留下。许多人做过复原，有的用悬挂的摆，有的用直立的柱。原件是不是真那么可靠，至今仍在**讨论**。\n\n有一个难题：最初的一震，可能指向震中，**也可能**背离震中。所以，正确的那条龙和对面的那条很难区分。',
        en: 'What is certain? The history book of the Later Han period describes the device and tells that it reported an earthquake that nobody in the capital felt. Days later a messenger is said to have come with the news.\n\nThe device itself is **lost**, and there is no drawing. Many people have rebuilt it, with a hanging or a standing pendulum. Whether the original was that reliable is still **discussed** today.\n\nOne problem: the first jerk can point towards the earthquake **or** away from it. So the right dragon and the one opposite are hard to tell apart.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Bus bremst scharf. Wohin schwingt der hängende Haltegriff im ersten Moment?',
            zh: '公交车急刹车。挂着的拉手最初往哪边摆？',
            en: 'A bus brakes hard. Which way does the hanging handle swing at first?'
          },
          options: [
            { de: 'nach vorn', zh: '向前', en: 'forwards' },
            { de: 'nach hinten', zh: '向后', en: 'backwards' },
            { de: 'Er bleibt senkrecht.', zh: '保持竖直。', en: 'It stays vertical.' }
          ],
          answer: 0,
          explain: { de: 'Der Griff behält seine Bewegung, der Bus wird langsamer.', zh: '拉手保持原来的运动，车却慢了下来。', en: 'The handle keeps its motion, the bus gets slower.' }
        },
        {
          q: {
            de: 'Ein Rauchmelder piept bei jedem Toastbrot. Was ist falsch eingestellt?',
            zh: '一个烟雾报警器每次烤面包都响。哪里没调好？',
            en: 'A smoke alarm beeps at every slice of toast. What is set wrongly?'
          },
          options: [
            { de: 'Seine Schwelle ist zu hoch.', zh: '阈值太高。', en: 'Its threshold is too high.' },
            { de: 'Seine Schwelle ist zu niedrig.', zh: '阈值太低。', en: 'Its threshold is too low.' },
            { de: 'Er hat zu wenige Stationen.', zh: '台站太少。', en: 'It has too few stations.' }
          ],
          answer: 1,
          explain: { de: 'Er reagiert schon auf harmlosen Rauch.', zh: '连无害的烟都会触发。', en: 'It reacts even to harmless smoke.' }
        },
        {
          q: {
            de: 'Warum bauen Forscher das Gerät immer wieder anders nach?',
            zh: '为什么研究者每次复原的样子都不同？',
            en: 'Why do researchers keep rebuilding the device in different ways?'
          },
          options: [
            { de: 'Weil das Original jedes Jahr umgebaut wird.', zh: '因为原件每年都在改装。', en: 'Because the original is rebuilt every year.' },
            { de: 'Weil Bronze heute verboten ist.', zh: '因为现在禁止使用青铜。', en: 'Because bronze is forbidden today.' },
            {
              de: 'Weil nur ein kurzer Text erhalten ist, der das Innere kaum beschreibt.',
              zh: '因为只留下一段很短的文字，几乎没写内部构造。',
              en: 'Because only a short text has survived that hardly describes the inside.'
            }
          ],
          answer: 2,
          explain: { de: 'Der Text lässt mehrere Bauweisen zu.', zh: '这段文字允许好几种结构。', en: 'The text allows several designs.' }
        }
      ]
    }
  ]
});
