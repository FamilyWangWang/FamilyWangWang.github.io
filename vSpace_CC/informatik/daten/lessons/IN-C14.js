/* IN-C14 · Schloss für alle, Schlüssel für einen: RSA / 锁人人可用，钥匙只有一把：RSA / A lock for everyone, a key for one: RSA */
Lab.lesson({
  id: 'IN-C14',
  requires: [{ src: 'sims/rsa3d.js', module: true }],
  sim: () => Sims.rsa3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'netz', n: 3, locked: ['n'] },
      text: {
        de: 'Willst du mit jemandem geheim schreiben, braucht ihr beide denselben Schlüssel. Bei drei Menschen sind das drei Schlüssel, für jedes Paar einer (rote Verbindungen).\n\nEine andere Idee: Jeder stellt ein **offenes Vorhängeschloss** hin (grün). Zuschnappen lassen kann es jeder. Aufschließen kann nur der Besitzer mit seinem **geheimen Schlüssel** (gelb).',
        zh: '想和别人秘密通信，你们俩需要同一把钥匙。三个人就要三把，每两人一把（红色连线）。\n\n另一个想法：每个人摆出一把**打开的挂锁**（绿色）。谁都可以把它扣上，但只有主人能用自己的**秘密钥匙**（黄色）打开。',
        en: 'If you want to write to someone in secret, you both need the same key. With three people that makes three keys, one for each pair (red connections).\n\nAnother idea: everyone puts out an **open padlock** (green). Anyone can snap it shut. Only the owner can unlock it with their **secret key** (yellow).'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'netz', n: 10, hide: true, locked: ['n'] },
      text: {
        de: '**Zehn** Menschen wollen alle paarweise geheim schreiben. Wie viele gemeinsame Geheimschlüssel bräuchte die alte Methode?',
        zh: '**十个人**都想两两秘密通信。老办法需要多少把共享的密钥？',
        en: '**Ten** people all want to write to each other in secret, pair by pair. How many shared secret keys would the old method need?'
      },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '45', zh: '45', en: '45' }, { de: '100', zh: '100', en: '100' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'netz', n: 3, reset: true },
      text: { de: 'Erhöhe die Gruppe auf **5** und dann auf **10**.', zh: '把人数增加到 **5**，再到 **10**。', en: 'Increase the group to **5** and then to **10**.' },
      goal: s => s.seen.includes('n:5') && s.seen.includes('n:10'),
      done: {
        de: 'Bei 5 Menschen sind beide Wege gleich: 10 und 10. Bei 10 Menschen stehen 45 Geheimschlüssel gegen 20 im Ganzen, und davon muss jeder nur **einen** geheim halten.\n\nDas Wichtigste ist aber etwas anderes: Man muss sich **nie vorher treffen**. Das Schloss darf jeder sehen. Nur so können Browser und Laden, die sich nicht kennen, geheim reden.',
        zh: '5 个人时两种办法一样：10 和 10。10 个人时，是 45 把密钥对总共 20 把，而每人只需保密**一把**。\n\n更重要的是：双方**不必事先见面**。锁可以让任何人看见。正因如此，互不相识的浏览器和网店才能秘密交谈。',
        en: 'With 5 people both ways are equal: 10 and 10. With 10 people it is 45 secret keys against 20 in all, and of these everyone has to keep only **one** secret.\n\nBut the most important thing is another: you **never have to meet beforehand**. Everyone may see the lock. Only in this way can a browser and a shop that do not know each other talk in secret.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'uhr', m: 4, a: 'auf', hide: true, locked: ['m', 'a'] },
      text: {
        de: 'So ein Schloss aus Zahlen: Alle rechnen mit dem **Rest beim Teilen durch 33**. Öffentlich: „hoch 3“. Aus der Nachricht **4** wird 4 · 4 · 4 = 64, Rest **31**. Geheim ist „hoch 7“. Was ergibt 31 hoch 7, Rest bei 33?',
        zh: '用数字做成的锁：一切都取**除以 33 的余数**。公开的是“3 次方”。消息 **4** 变成 4 × 4 × 4 = 64，余 **31**。秘密的是“7 次方”。31 的 7 次方除以 33，余多少？',
        en: 'Such a lock made of numbers: everyone calculates with the **remainder after dividing by 33**. Public: “to the power 3”. The message **4** becomes 4 · 4 · 4 = 64, remainder **31**. Secret is “to the power 7”. What does 31 to the power 7 give, remainder at 33?'
      },
      options: [{ de: '0', zh: '0', en: '0' }, { de: '31', zh: '31', en: '31' }, { de: '4', zh: '4', en: '4' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'uhr', m: 5, a: 'zu', reset: true },
      text: {
        de: 'Wähle die Nachricht **5**: verschlüssele, entschlüssele, und probiere auch den **falschen** Schlüssel.',
        zh: '选消息 **5**：加密、解密，再试试**错误的**钥匙。',
        en: 'Choose the message **5**: encrypt, decrypt and also try the **wrong** key.'
      },
      goal: s => ['m:5:zu', 'm:5:auf', 'm:5:falsch'].every(x => s.seen.includes(x)),
      done: {
        de: '5 wird zu 26, und 26 hoch 7 führt zurück zur 5. Mit dem falschen Schlüssel kommt 23 heraus.\n\nDie Zahlen passen zusammen, weil 33 = 3 · 11 ist. Aus den beiden Faktoren bildet man (3 − 1) · (11 − 1) = 20. Der geheime Exponent 7 ist so gewählt, dass 3 · 7 = 21 genau **eins mehr** als ein Vielfaches von 20 ist. Wer 33 in Faktoren zerlegt, kann die 7 selbst ausrechnen.',
        zh: '5 变成 26，而 26 的 7 次方又回到 5。用错误的钥匙，得到 23。\n\n这些数能配合起来，是因为 33 = 3 × 11。由两个因数得到 (3 − 1) × (11 − 1) = 20。秘密指数 7 是这样选的：3 × 7 = 21 正好比 20 的倍数**大一**。谁能把 33 分解成因数，谁就能自己算出 7。',
        en: '5 becomes 26, and 26 to the power 7 leads back to 5. With the wrong key 23 comes out.\n\nThe numbers fit together because 33 = 3 · 11. From the two factors you form (3 − 1) · (11 − 1) = 20. The secret exponent 7 is chosen so that 3 · 7 = 21 is exactly **one more** than a multiple of 20. Whoever splits 33 into factors can work out the 7 themselves.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'knack', z: 40, hide: true, locked: ['z'] },
      text: {
        de: '33 zu zerlegen ist leicht. Echte Schlüssel sind riesig. Ein Programm probiert Teiler durch, eine Milliarde je Sekunde. Für eine Zahl mit **20** Stellen braucht es höchstens rund 10 Sekunden. Und bei **40** Stellen?',
        zh: '分解 33 很容易，真正的钥匙却非常大。一个程序逐个试除，每秒十亿次。**20** 位的数最多约需 10 秒。**40** 位呢？',
        en: 'Splitting 33 is easy. Real keys are gigantic. A program tries out divisors, one billion per second. For a number with **20** digits it needs at most about 10 seconds. And for **40** digits?'
      },
      options: [
        { de: 'rund 20 Sekunden', zh: '约 20 秒', en: 'about 20 seconds' },
        { de: 'rund 100 Sekunden', zh: '约 100 秒', en: 'about 100 seconds' },
        { de: 'tausende Jahre', zh: '几千年', en: 'thousands of years' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'knack', z: 10, reset: true },
      text: { de: 'Gehe alle **vier** Größen durch.', zh: '把**四种**大小都看一遍。', en: 'Go through all **four** sizes.' },
      goal: s => ['z:10', 'z:20', 'z:30', 'z:40'].every(x => s.seen.includes(x)),
      done: {
        de: '0,0001 s, 10 s, 12 Tage, 3200 Jahre. Je 10 Stellen mehr wird es **100 000-mal** so lang. Zwei Primzahlen zu **multiplizieren** dauert dagegen auch bei 40 Stellen nur einen Augenblick. Von dieser Einbahnstraße lebt RSA.\n\nEs gibt viel klügere Verfahren als bloßes Probieren. Darum haben echte RSA-Schlüssel meist über **600 Stellen** (2048 Bit).',
        zh: '0.0001 秒、10 秒、12 天、3200 年。每多 10 位，时间就变成 **10 万倍**。而把两个质数**相乘**，即使结果有 40 位，也只是一瞬间。RSA 靠的就是这条单行道。\n\n有比逐个试除聪明得多的办法，所以真正的 RSA 钥匙一般有 **600 多位**（2048 比特）。',
        en: '0.0001 s, 10 s, 12 days, 3200 years. For every 10 digits more it takes **100,000 times** as long. **Multiplying** two primes, in contrast, takes only an instant even with 40 digits. RSA lives on this one-way street.\n\nThere are much cleverer methods than mere trying. That is why real RSA keys mostly have more than **600 digits** (2048 bits).'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'uhr', m: 4, a: 'zu' },
      text: {
        de: 'Veröffentlicht wurde das Verfahren 1977 von Rivest, Shamir und Adleman, daher der Name **RSA**. Umgekehrt benutzt dient es als **Unterschrift**: Was nur dein geheimer Schlüssel erzeugen kann, kann jeder mit dem öffentlichen prüfen.\n\nGroße Quantencomputer könnten eines Tages solche Zahlen zerlegen. Deshalb stellt man schon heute auf neue Verfahren um.\n\n**Zum Ausprobieren:** Verschlüssele die 2 von Hand: 2 hoch 3. Und dann 8 hoch 7, Rest bei 33. Tipp: 8 · 8 = 64, Rest 31, und nimm nach jedem Schritt den Rest.',
        zh: '这个方法由里韦斯特、沙米尔和阿德尔曼在 1977 年公布，名字 **RSA** 就由此而来。反过来用，它可以当**签名**：只有你的秘密钥匙才能产生的东西，任何人都能用公开钥匙检验。\n\n大型量子计算机将来也许能分解这样的数，所以现在已经在换用新的方法。\n\n**动手试试：** 用笔算加密 2：2 的 3 次方。再算 8 的 7 次方除以 33 的余数。提示：8 × 8 = 64，余 31；每一步都取余数。',
        en: 'The method was published in 1977 by Rivest, Shamir and Adleman, hence the name **RSA**. Used the other way round it serves as a **signature**: what only your secret key can create, everyone can check with the public one.\n\nLarge quantum computers could one day split such numbers. That is why people are already changing over to new methods.\n\n**To try out:** encrypt the 2 by hand: 2 to the power 3. And then 8 to the power 7, remainder at 33. Tip: 8 · 8 = 64, remainder 31, and take the remainder after each step.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du willst Ali eine geheime Nachricht schicken. Womit verschlüsselst du?',
            zh: '你想给阿里发一条秘密消息，用什么加密？',
            en: 'You want to send Ali a secret message. What do you encrypt with?'
          },
          options: [
            { de: 'mit deinem geheimen Schlüssel', zh: '用你自己的秘密钥匙', en: 'with your own secret key' },
            { de: 'mit Alis öffentlichem Schlüssel', zh: '用阿里的公开钥匙', en: 'with Ali\'s public key' },
            { de: 'mit Alis geheimem Schlüssel', zh: '用阿里的秘密钥匙', en: 'with Ali\'s secret key' }
          ],
          answer: 1,
          explain: { de: 'Nur Ali kann dieses Schloss öffnen.', zh: '只有阿里能打开这把锁。', en: 'Only Ali can open this lock.' }
        },
        {
          q: {
            de: '6 Menschen, jedes Paar mit eigenem gemeinsamen Schlüssel. Wie viele Schlüssel sind das?',
            zh: '6 个人，每两人有自己的共享密钥。一共几把？',
            en: '6 people, each pair with its own shared key. How many keys is that?'
          },
          options: [{ de: '15', zh: '15', en: '15' }, { de: '30', zh: '30', en: '30' }, { de: '12', zh: '12', en: '12' }],
          answer: 0,
          explain: { de: '6 · 5 : 2 = 15.', zh: '6 × 5 ÷ 2 = 15。', en: '6 · 5 : 2 = 15.' }
        },
        {
          q: {
            de: 'Wieder mit Rest bei 33 und „hoch 3“. Was wird aus der Nachricht 3?',
            zh: '仍取除以 33 的余数、3 次方。消息 3 变成什么？',
            en: 'Again with the remainder at 33 and “to the power 3”. What does the message 3 become?'
          },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '27', zh: '27', en: '27' }, { de: '6', zh: '6', en: '6' }],
          answer: 1,
          explain: { de: '3 · 3 · 3 = 27, kleiner als 33.', zh: '3 × 3 × 3 = 27，小于 33。', en: '3 · 3 · 3 = 27, smaller than 33.' }
        },
        {
          q: { de: 'Warum ist der Schlüssel mit 33 völlig unsicher?', zh: '为什么用 33 的钥匙毫不安全？', en: 'Why is the key with 33 completely unsafe?' },
          options: [
            { de: '33 ist ungerade.', zh: '33 是奇数。', en: '33 is odd.' },
            { de: 'Der öffentliche Teil ist jedem bekannt.', zh: '公开的部分人人都知道。', en: 'The public part is known to everyone.' },
            { de: '33 lässt sich sofort in 3 · 11 zerlegen.', zh: '33 马上能分解成 3 × 11。', en: '33 can at once be split into 3 · 11.' }
          ],
          answer: 2,
          explain: {
            de: 'Der öffentliche Teil ist immer bekannt. Die Sicherheit liegt in der schweren Zerlegung.',
            zh: '公开部分本来就是公开的，安全性在于难以分解。',
            en: 'The public part is always known. The security lies in the difficult splitting.'
          }
        }
      ]
    }
  ]
});
