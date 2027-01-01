/* TG-B05 · Der Strichcode: Was piept an der Kasse? / 条形码：收银台为什么会“嘀”？ / The bar code: what beeps at the checkout? */
Lab.lesson({
  id: 'TG-B05',
  requires: [{ src: 'sims/strich3d.js', module: true }],
  sim: () => Sims.strich3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'licht', f: 'schwarz', locked: ['f'] },
      text: {
        de: 'An der Kasse fährt ein roter Lichtstrahl über die Striche. Weißes Papier wirft viel Licht zurück, schwarze Farbe fast keines. Ein Empfänger misst die Helligkeit, und so werden aus Strichen Zahlen.\n\nHier siehst du einen kurzen Code mit acht Ziffern, **EAN-8** genannt. Der Punkt fährt im Modell sehr langsam. Echte Scanner tasten viele Male je Sekunde ab.',
        zh: '在收银台，一束红光扫过条纹。白纸反射很多光，黑色几乎不反射。接收器测量亮度，条纹就变成了数字。\n\n这里是一个八位数的短条码，叫 **EAN-8**。模型里光点走得很慢，真正的扫描器每秒要扫很多次。',
        en: 'At the checkout a red beam of light sweeps over the bars. White paper throws back a lot of light, black ink almost none. A receiver measures the brightness, and so bars become numbers.\n\nHere you see a short code with eight digits, called **EAN-8**. In the model the spot moves very slowly. Real scanners sweep many times a second.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'licht', f: 'rot', hide: true, locked: ['f'] },
      text: {
        de: 'Ein Hersteller druckt seinen Code schick mit **roten** Strichen auf weißes Papier. Der Scanner leuchtet mit **rotem** Licht. Was passiert?',
        zh: '有厂家为了好看，把条码印成白底**红**条。扫描器发出**红**光。会怎样？',
        en: 'A manufacturer prints the code stylishly with **red** bars on white paper. The scanner shines **red** light. What happens?'
      },
      options: [
        { de: 'Der Code wird besonders gut gelesen.', zh: '特别容易读出来。', en: 'The code is read especially well.' },
        { de: 'Der Code wird wie ein schwarzer gelesen.', zh: '和黑色的一样能读。', en: 'The code is read like a black one.' },
        { de: 'Der Scanner kann ihn nicht lesen.', zh: '扫描器读不出来。', en: 'The scanner cannot read it.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'licht', f: 'schwarz', reset: true },
      text: { de: 'Vergleiche die Kurve für **blaue** und für **rote** Striche.', zh: '比较**蓝色**和**红色**条纹的曲线。', en: 'Compare the curve for **blue** and for **red** bars.' },
      goal: s => s.seen.includes('f:blau') && s.seen.includes('f:rot'),
      done: {
        de: 'Blau: 10 % gegen 90 % beim Papier, das reicht gut. Rot: 85 % gegen 90 %, die Kurve ist fast flach.\n\nRote Farbe sieht rot aus, **weil** sie rotes Licht zurückwirft. Unter rotem Licht ist sie so hell wie weißes Papier. Blaue Farbe verschluckt Rot und wirkt für den Scanner schwarz. Darum findest du im Laden kaum rote Strichcodes auf Weiß.',
        zh: '蓝色：10% 对白纸的 90%，差别足够大。红色：85% 对 90%，曲线几乎是平的。\n\n红色看起来是红的，**正因为**它反射红光。在红光下，它和白纸一样亮。蓝色吸收红光，对扫描器来说就像黑色。所以商店里很少见到白底红条的条码。',
        en: 'Blue: 10% against 90% for the paper, that is plenty. Red: 85% against 90%, the curve is almost flat.\n\nRed ink looks red **because** it throws back red light. Under red light it is as bright as white paper. Blue ink swallows red and looks black to the scanner. That is why you hardly find red bar codes on white in a shop.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ziffer', z: 3, h: 'L', hide: true, locked: ['z', 'h'] },
      text: {
        de: 'Jede Ziffer besteht aus 7 Feldern, hell oder dunkel. In der **linken** Hälfte hat jede Ziffer **3 oder 5** dunkle Felder. In der **rechten** Hälfte sind dieselben Muster umgekehrt: dunkel wird hell, hell wird dunkel. Wie viele dunkle Felder hat eine Ziffer dort?',
        zh: '每个数字由 7 格组成，或深或浅。在**左**半边，每个数字有 **3 或 5** 个深色格。在**右**半边，同样的图案反过来：深变浅，浅变深。那里每个数字有几个深色格？',
        en: 'Each digit consists of 7 fields, light or dark. In the **left** half every digit has **3 or 5** dark fields. In the **right** half the same patterns are inverted: dark becomes light, light becomes dark. How many dark fields does a digit have there?'
      },
      options: [{ de: '3 oder 5', zh: '3 或 5', en: '3 or 5' }, { de: '2 oder 4', zh: '2 或 4', en: '2 or 4' }, { de: '1 oder 7', zh: '1 或 7', en: '1 or 7' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ziffer', z: 0, h: 'L', reset: true },
      text: {
        de: 'Sieh dir die **3** und die **4** an, beide **links und rechts**.',
        zh: '看看数字 **3** 和 **4**，**左右两种**都要看。',
        en: 'Look at the **3** and the **4**, both **left and right**.'
      },
      goal: s => ['L:3', 'L:4', 'R:3', 'R:4'].every(x => s.seen.includes(x)),
      done: {
        de: 'Die 3 hat links 5 und rechts 2 dunkle Felder, die 4 links 3 und rechts 4. Links ist die Anzahl immer **ungerade**, rechts immer **gerade**.\n\nDamit löst der Code ein Problem: Der Kassierer hält die Packung mal richtig herum, mal auf dem Kopf. Beginnt der Scanner mit geraden Anzahlen, weiß er: Ich lese rückwärts. Dann dreht er die Zahl einfach um.',
        zh: '数字 3 在左边有 5 个深色格，右边有 2 个；4 在左边 3 个，右边 4 个。左边总是**奇数**，右边总是**偶数**。\n\n这样就解决了一个问题：收银员有时正着拿商品，有时倒着拿。如果扫描器先读到偶数，它就知道：我在倒着读。于是把数字顺序反过来就行了。',
        en: 'The 3 has 5 dark fields on the left and 2 on the right, the 4 has 3 on the left and 4 on the right. On the left the number is always **odd**, on the right always **even**.\n\nSo the code solves a problem: the cashier sometimes holds the pack the right way round, sometimes upside down. If the scanner starts with even numbers, it knows: I am reading backwards. Then it simply reverses the number.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pruef', e: 'eine', hide: true, locked: ['e'] },
      text: {
        de: 'Ist der Code verknittert, tippt jemand die Zahl ein: 4016 352 und dahinter die **Prüfziffer** 9. Die Kasse rechnet: erste Ziffer mal 3, zweite mal 1, dritte mal 3 und so weiter. Alles zusammen muss durch 10 teilbar sein. Nun tippt jemand **eine** Ziffer falsch: 8 statt 3. Merkt die Kasse das?',
        zh: '条码皱了，就有人把数字打进去：4016 352，后面是**校验码** 9。收银机这样计算：第一位乘 3，第二位乘 1，第三位乘 3，依此类推。总和必须能被 10 整除。现在有人打错**一位**：把 3 打成 8。收银机能发现吗？',
        en: 'If the code is crumpled, someone types in the number: 4016 352 and after it the **check digit** 9. The till calculates: first digit times 3, second times 1, third times 3 and so on. The total must be divisible by 10. Now someone types **one** digit wrongly: 8 instead of 3. Does the till notice?'
      },
      options: [
        { de: 'Nein, es ist ja immer noch eine Zahl.', zh: '不能，反正它还是一个数。', en: 'No, it is still a number after all.' },
        { de: 'Ja, die Summe passt nicht mehr.', zh: '能，总和对不上了。', en: 'Yes, the sum no longer fits.' },
        { de: 'Nur, wenn es die letzte Ziffer ist.', zh: '只有错在最后一位时才能。', en: 'Only if it is the last digit.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pruef', e: 'ok', reset: true },
      text: { de: 'Probiere alle **drei Fehler** aus. Einer bleibt unbemerkt.', zh: '把**三种错误**都试一遍。有一种不会被发现。', en: 'Try all **three mistakes**. One goes unnoticed.' },
      goal: s => ['e:eine', 'e:nachbar', 'e:fuenf'].every(x => s.seen.includes(x)),
      done: {
        de: 'Eine falsche Ziffer fällt **immer** auf. Das Vertauschen von 3 und 5 auch: Die Summe steigt von 50 auf 54.\n\nBei 1 und 6 steigt sie aber um genau 10, also auf 60. Das ist wieder durch 10 teilbar. Beim Vertauschen zweier Nachbarn ändert sich die Summe um das **Doppelte ihres Unterschieds**. Nur bei einem Unterschied von 5 rutscht der Fehler durch.',
        zh: '错一位**总能**发现。3 和 5 颠倒也能发现：总和从 50 变成 54。\n\n但 1 和 6 颠倒时，总和正好增加 10，变成 60，又能被 10 整除。相邻两位颠倒时，总和的变化是**两数之差的两倍**。只有相差 5 时，错误才会溜过去。',
        en: 'One wrong digit is **always** noticed. Swapping 3 and 5 is too: the sum rises from 50 to 54.\n\nBut with 1 and 6 it rises by exactly 10, to 60. That is again divisible by 10. When two neighbours are swapped, the sum changes by **twice their difference**. Only with a difference of 5 does the mistake slip through.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'pruef', e: 'ok' },
      text: {
        de: '**Prüfe einen echten Code:** Die meisten Packungen tragen 13 Ziffern. Dort beginnt man vorn mit mal **1**, dann mal 3, dann mal 1 und so weiter. Die Summe mit der letzten Ziffer muss wieder durch 10 teilbar sein.\n\nDer Preis steht übrigens nicht im Strichcode. Die Kasse sucht die Nummer in einer Datenbank und findet dort Namen und Preis.',
        zh: '**检验一个真实的条码：** 大多数包装上是 13 位数。那里从最前面开始乘 **1**，然后乘 3，再乘 1，依此类推。加上最后一位，总和也必须能被 10 整除。\n\n顺便说一句，条码里没有价格。收银机用这个号码到数据库里查出名称和价格。',
        en: '**Check a real code:** most packs carry 13 digits. There you start at the front with times **1**, then times 3, then times 1 and so on. The sum with the last digit must again be divisible by 10.\n\nBy the way, the price is not in the bar code. The till looks up the number in a database and finds the name and price there.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Scanner mit rotem Licht soll einen Code lesen. Welcher Druck geht am schlechtesten?',
            zh: '用红光扫描器读条码，哪种印刷最不好读？',
            en: 'A scanner with red light is to read a code. Which print works worst?'
          },
          options: [
            { de: 'rote Striche auf Weiß', zh: '白底红条', en: 'red bars on white' },
            { de: 'blaue Striche auf Weiß', zh: '白底蓝条', en: 'blue bars on white' },
            { de: 'schwarze Striche auf Rot', zh: '红底黑条', en: 'black bars on red' }
          ],
          answer: 0,
          explain: { de: 'Rot und Weiß sind unter rotem Licht fast gleich hell.', zh: '在红光下，红色和白色几乎一样亮。', en: 'Red and white are almost equally bright under red light.' }
        },
        {
          q: {
            de: 'Ein Muster aus 7 Feldern hat 3 dunkle. Wie viele dunkle hat das umgekehrte Muster?',
            zh: '一个 7 格的图案有 3 个深色格。反过来的图案有几个深色格？',
            en: 'A pattern of 7 fields has 3 dark ones. How many dark ones does the inverted pattern have?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '7', zh: '7', en: '7' }, { de: '4', zh: '4', en: '4' }],
          answer: 2,
          explain: { de: '7 − 3 = 4.', zh: '7 − 3 = 4。', en: '7 − 3 = 4.' }
        },
        {
          q: {
            de: 'Kurzer Code nach derselben Regel (mal 3, mal 1, mal 3 …): Die ersten sieben Ziffern ergeben die Summe 47. Welche Prüfziffer gehört dazu?',
            zh: '按同样规则（乘 3、乘 1、乘 3……）的短条码：前七位的总和是 47。校验码是几？',
            en: 'Short code by the same rule (times 3, times 1, times 3 …): the first seven digits give the sum 47. Which check digit belongs to it?'
          },
          options: [{ de: '7', zh: '7', en: '7' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: '47 + 3 = 50, und 50 ist durch 10 teilbar.', zh: '47 + 3 = 50，能被 10 整除。', en: '47 + 3 = 50, and 50 is divisible by 10.' }
        },
        {
          q: {
            de: 'Zwei Nachbarziffern werden vertauscht. Bei welchem Paar merkt es die Kasse **nicht**?',
            zh: '相邻两位颠倒了。哪一对**不会**被收银机发现？',
            en: 'Two neighbouring digits are swapped. For which pair does the till **not** notice?'
          },
          options: [{ de: '2 und 9', zh: '2 和 9', en: '2 and 9' }, { de: '4 und 8', zh: '4 和 8', en: '4 and 8' }, { de: '2 und 7', zh: '2 和 7', en: '2 and 7' }],
          answer: 2,
          explain: { de: 'Unterschied 5, die Summe ändert sich um 10.', zh: '相差 5，总和变化 10。', en: 'Difference 5, the sum changes by 10.' }
        }
      ]
    }
  ]
});
