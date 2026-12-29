/* HS-B04 · Der Sonnenkompass: Norden finden wie die Wikinger? / 太阳罗盘：维京人这样找北？ / The sun compass: finding north like the Vikings? */
Lab.lesson({
  id: 'HS-B04',
  requires: [{ src: 'sims/sonnenkompass3d.js', module: true }],
  sim: () => Sims.sonnenkompass3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schatten', dat: 'maerz', h: 10, locked: ['dat', 'h'] },
      text: {
        de: 'Vor rund **1000 Jahren** segelten Menschen aus Norwegen und Island bis nach **Grönland**, tagelang ohne Land in Sicht. Einen Magnetkompass kannten sie noch nicht.\n\n1948 fand man in Grönland, in **Uunartoq**, eine halbe Holzscheibe mit Kerben am Rand und eingeritzten Linien. War sie ein **Sonnenkompass**? Das ist umstritten. Wir prüfen, ob so etwas überhaupt funktioniert.',
        zh: '大约 **1000 年前**，挪威和冰岛的人驾船航行到**格陵兰**，好多天看不见陆地。那时他们还没有磁罗盘。\n\n1948 年，在格陵兰的**乌纳托克**，人们发现了半块木圆盘，边上有缺口，盘面刻着线。它是**太阳罗盘**吗？学者们有争议。我们来检验一下，这种东西到底管不管用。',
        en: 'About **1000 years ago** people from Norway and Iceland sailed as far as **Greenland**, for days without land in sight. They did not know the magnetic compass yet.\n\nIn 1948 half a wooden disc with notches on the rim and scratched lines was found in Greenland, at **Uunartoq**. Was it a **sun compass**? This is disputed. We test whether such a thing works at all.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schatten', dat: 'maerz', h: 12, hide: true, locked: ['dat', 'h'] },
      text: {
        de: 'In der Mitte einer waagerechten Scheibe steckt ein Stift. Es ist **Frühlingsanfang**. Man markiert den ganzen Tag, wo die **Spitze** des Schattens liegt. Welche Linie entsteht?',
        zh: '水平圆盘的中央插着一根针。今天是**春分**。一整天里，不断标出影子**尖端**的位置，会连成什么线？',
        en: 'A pin stands in the middle of a level disc. It is the **start of spring**. All day long you mark where the **tip** of the shadow lies. Which line results?'
      },
      options: [
        { de: 'ein Kreis um den Stift', zh: '绕着针的圆', en: 'a circle around the pin' },
        { de: 'eine gerade Linie', zh: '一条直线', en: 'a straight line' },
        { de: 'eine Spirale', zh: '螺旋线', en: 'a spiral' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schatten', dat: 'maerz', h: 12, reset: true },
      text: {
        de: 'Vergleiche am Frühlingsanfang 9, 12 und 15 Uhr. Sieh dir dann **12 Uhr** zur Sommersonnenwende an.',
        zh: '先在春分比较 9 点、12 点和 15 点，再看夏至的 **12 点**。',
        en: 'At the start of spring compare 9, 12 and 15 o’clock. Then look at **12 o’clock** at the summer solstice.'
      },
      goal: s => ['s:maerz:9', 's:maerz:12', 's:maerz:15', 's:juni:12'].every(x => s.seen.includes(x)),
      done: {
        de: 'Am Frühlingsanfang wandert die Spitze auf einer Geraden **genau von Westen nach Osten**. Im Sommer ist die Linie gekrümmt und liegt näher am Stift, weil die Sonne höher steht. Um 12 Uhr Sonnenzeit zeigt der Schatten immer nach Norden. Auf der Scheibe von Uunartoq gibt es eine fast gerade und eine gekrümmte Ritzlinie. Das brachte Forschende auf die Idee mit dem Kompass.',
        zh: '春分那天，影尖沿一条直线**从正西移到正东**。夏天，这条线是弯的，而且离针更近，因为太阳更高。太阳时 12 点，影子总是指向正北。乌纳托克圆盘上有一条近乎笔直的刻线和一条弯曲的刻线，研究者由此想到了罗盘。',
        en: 'At the start of spring the tip moves along a straight line **exactly from west to east**. In summer the line is curved and lies closer to the pin, because the Sun stands higher. At 12 o’clock solar time the shadow always points north. On the disc of Uunartoq there is one almost straight and one curved scratch. This gave researchers the idea of a compass.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drehen', dr: -60, hide: true, locked: ['dr'] },
      text: {
        de: 'Auf dem Schiff ist es neun Uhr morgens, aber niemand weiß, wo Norden ist. Auf der Scheibe sind die Linie von heute und eine Kerbe für Norden. Was muss man tun?',
        zh: '船上，早上九点，但没有人知道哪边是北。圆盘上刻着今天的影尖线，还有一个表示北的缺口。该怎么做？',
        en: 'On the ship it is nine in the morning, but nobody knows where north is. On the disc there are the line for today and a notch for north. What do you have to do?'
      },
      options: [
        { de: 'die Scheibe drehen, bis der Schatten auf die Kerbe zeigt', zh: '转动圆盘，直到影子指着缺口', en: 'turn the disc until the shadow points to the notch' },
        { de: 'warten, bis der Schatten verschwindet', zh: '等到影子消失', en: 'wait until the shadow disappears' },
        { de: 'die Scheibe drehen, bis die Schattenspitze auf der Linie liegt', zh: '转动圆盘，直到影尖落在线上', en: 'turn the disc until the tip of the shadow lies on the line' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'drehen', dr: -60, reset: true },
      text: {
        de: 'Drehe die Scheibe, bis die Schattenspitze die **Linie** trifft.',
        zh: '转动圆盘，让影尖碰到那条**线**。',
        en: 'Turn the disc until the tip of the shadow meets the **line**.'
      },
      goal: s => s.seen.includes('d:0'),
      done: {
        de: 'Jetzt liegt die Scheibe genau so wie beim Ritzen, und die Kerbe zeigt nach **Norden**. Eine Uhr braucht man nicht. Es gibt allerdings eine zweite Stellung, bei der die Spitze die Linie trifft: die für den Nachmittag. Man muss also wissen, ob es Vormittag oder Nachmittag ist.',
        zh: '现在圆盘的方位和刻线时完全一样，缺口就指着**北**。不需要钟。不过还有另一个位置，影尖也会碰到线，那是下午的位置。所以得知道现在是上午还是下午。',
        en: 'Now the disc lies just as it did when the line was scratched, and the notch points **north**. No clock is needed. There is, however, a second position where the tip meets the line: the one for the afternoon. So you must know whether it is morning or afternoon.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spaeter', tage: 10, hide: true, locked: ['tage'] },
      text: {
        de: 'Die Linie wurde am Frühlingsanfang geritzt. Man benutzt die Scheibe um 9 Uhr, aber erst **zehn Tage später**. Was passiert?',
        zh: '线是在春分那天刻的。同样在 9 点使用圆盘，但已经过了**十天**。会怎样？',
        en: 'The line was scratched at the start of spring. The disc is used at 9 o’clock, but **ten days later**. What happens?'
      },
      options: [
        { de: 'Die Kerbe zeigt deutlich neben Norden.', zh: '缺口明显偏离正北。', en: 'The notch points clearly away from north.' },
        { de: 'Alles stimmt noch genau.', zh: '仍然完全准确。', en: 'Everything is still exactly right.' },
        { de: 'Die Kerbe zeigt nach Süden.', zh: '缺口指向南方。', en: 'The notch points south.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spaeter', tage: 0, reset: true },
      text: {
        de: 'Finde heraus, ab wann die Linie **gar nicht** mehr funktioniert.',
        zh: '找出从什么时候起，这条线**完全**不能用了。',
        en: 'Find out from when on the line does **not work at all** any more.'
      },
      goal: s => s.seen.includes('t:20') && s.seen.includes('t:25'),
      done: {
        de: 'Nach 5 Tagen 6° Fehler, nach 10 Tagen schon 13°. Nach 25 Tagen steht die Sonne um 9 Uhr so hoch, dass der Schatten die Linie nicht mehr erreicht. Eine Linie taugt also nur für wenige Tage. Für eine lange Reise bräuchte man **mehrere Linien**. Nahe der Sommersonnenwende ändert sich die Sonnenhöhe viel langsamer, dort hält eine Linie länger.',
        zh: '5 天后误差 6°，10 天后已经 13°。25 天后，上午 9 点的太阳太高，影子再也够不到那条线。所以一条线只能用几天，长途航行需要**好几条线**。在夏至前后，太阳高度变化慢得多，一条线就能用得久一些。',
        en: 'After 5 days an error of 6°, after 10 days already 13°. After 25 days the Sun stands so high at 9 o’clock that the shadow no longer reaches the line. So a line is good for only a few days. A long voyage would need **several lines**. Near the summer solstice the height of the Sun changes much more slowly, there a line lasts longer.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'drehen', dr: 0 },
      text: {
        de: 'Es geht also, mit Einschränkungen: Man braucht Sonne, eine waagerechte Scheibe und die Linie für die richtige Jahreszeit und Breite.\n\nBewiesen ist damit nur, dass es **möglich** war. Die Scheibe ist sehr klein, nur etwa 7 cm breit, und zur Hälfte verloren. Manche halten sie für Schmuck oder für ein Gerät mit anderem Zweck. Kein alter Text beschreibt so einen Kompass.\n\nSicher ist: Man achtete auf Sonne und Sterne, auf Vögel, Wale, Wellen und Wolken über Inseln. Und nicht jedes Schiff kam an.',
        zh: '所以它管用，但有条件：要有太阳，圆盘要水平，刻线还得符合季节和纬度。\n\n这只证明了它**有可能**。圆盘很小，直径只有 7 cm 左右，而且缺了一半。有人认为它是装饰品，或另有用途。没有任何古代文字描述过这样的罗盘。\n\n可以肯定的是：人们观察太阳和星星，留意海鸟、鲸、海浪，还有岛屿上方的云。也并不是每条船都能到达。',
        en: 'So it works, with limits: you need sunshine, a level disc and the line for the right season and latitude.\n\nThis only proves that it was **possible**. The disc is very small, only about 7 cm across, and half of it is lost. Some take it for an ornament or for a device with another purpose. No old text describes such a compass.\n\nWhat is certain: people watched the Sun and stars, birds, whales, waves and clouds above islands. And not every ship arrived.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wohin zeigt in Grönland der Schatten eines Stifts um 12 Uhr Sonnenzeit?',
            zh: '在格陵兰，太阳时 12 点，针的影子指向哪里？',
            en: 'Where does the shadow of a pin point in Greenland at 12 o’clock solar time?'
          },
          options: [{ de: 'nach Norden', zh: '北', en: 'north' }, { de: 'nach Osten', zh: '东', en: 'east' }, { de: 'nach Süden', zh: '南', en: 'south' }],
          answer: 0,
          explain: { de: 'Die Sonne steht dann genau im Süden.', zh: '这时太阳在正南方。', en: 'The Sun then stands exactly in the south.' }
        },
        {
          q: {
            de: 'Warum ist die Schattenlinie im Sommer näher am Stift als am Frühlingsanfang?',
            zh: '夏天的影尖线为什么比春分时离针更近？',
            en: 'Why is the shadow line closer to the pin in summer than at the start of spring?'
          },
          options: [
            { de: 'Der Stift wird durch die Wärme kürzer.', zh: '针受热变短了。', en: 'The pin gets shorter in the heat.' },
            { de: 'Die Sonne ist der Erde näher.', zh: '太阳离地球更近。', en: 'The Sun is closer to the Earth.' },
            { de: 'Die Sonne steht höher, die Schatten sind kürzer.', zh: '太阳更高，影子更短。', en: 'The Sun stands higher, the shadows are shorter.' }
          ],
          answer: 2,
          explain: { de: 'Je höher die Sonne, desto kürzer der Schatten.', zh: '太阳越高，影子越短。', en: 'The higher the Sun, the shorter the shadow.' }
        },
        {
          q: { de: 'Was braucht man für den Sonnenkompass **nicht**?', zh: '使用太阳罗盘，**不**需要什么？', en: 'What is **not** needed for the sun compass?' },
          options: [
            { de: 'die passende Linie für die Jahreszeit', zh: '符合季节的刻线', en: 'the right line for the season' },
            { de: 'eine genaue Uhr', zh: '准确的钟', en: 'an accurate clock' },
            { de: 'Sonnenschein', zh: '阳光', en: 'sunshine' }
          ],
          answer: 1,
          explain: {
            de: 'Man dreht einfach, bis die Schattenspitze auf der Linie liegt. Nur Vormittag oder Nachmittag muss man wissen.',
            zh: '只要转到影尖落在线上就行，只需知道是上午还是下午。',
            en: 'You simply turn until the tip of the shadow lies on the line. You only have to know whether it is morning or afternoon.'
          }
        },
        {
          q: {
            de: 'Unser Modell zeigt, dass so eine Scheibe Norden anzeigen kann. Was folgt daraus für die Wikinger?',
            zh: '模型说明，这样的圆盘能指出北方。关于维京人，由此能得出什么？',
            en: 'Our model shows that such a disc can indicate north. What follows for the Vikings?'
          },
          options: [
            { de: 'Sie haben sicher so navigiert.', zh: '他们一定是这样导航的。', en: 'They certainly navigated like this.' },
            { de: 'Sie könnten so navigiert haben.', zh: '他们有可能这样导航。', en: 'They may have navigated like this.' },
            { de: 'Sie kannten den Magnetkompass.', zh: '他们已经有磁罗盘。', en: 'They knew the magnetic compass.' }
          ],
          answer: 1,
          explain: { de: 'Möglich ist nicht dasselbe wie bewiesen.', zh: '有可能，不等于已经证明。', en: 'Possible is not the same as proven.' }
        }
      ]
    }
  ]
});
