/* M-C24 · Wissen: Der Elfmeter – Flugzeit gegen Reaktionszeit / 点球 / The penalty kick */
Lab.deep({
  id: 'M-C24',
  lead: {
    de: 'Ob ein Elfmeter ein Tor wird, entscheidet ein Zeitvergleich: Der Ball braucht für 11 m die Flugzeit **t = s / v**, der Torwart braucht Reaktions- und Sprungzeit. Ist der Ball schneller da, kann der Torwart nichts mehr machen.',
    zh: '点球能不能进，取决于一次时间的比较：球飞 11 m 需要飞行时间 **t = s / v**，守门员则需要反应时间加扑救时间。球先到，守门员就无能为力了。',
    en: 'Whether a penalty becomes a goal comes down to a comparison of times: the ball needs the flight time **t = s / v** for 11 m, the keeper needs reaction time plus dive time. If the ball is there first, the keeper cannot do anything.'
  },
  seen: {
    de: `Der Ball liegt 11 m vor dem Tor. Im Experiment gibt es zwei Regler: **Der Ball fliegt** („in die Ecke“ oder „nah am Torwart vorbei“) und **Schussgeschwindigkeit** (50 bis 140 km/h in 10-km/h-Schritten). Das Labor rechnet die Flugzeit mit t = 11 m / v aus, zeigt sie am Ball an und vergleicht sie mit der Zeit, die der Torwart braucht.

Diese Zeit hängt vom Ziel ab: In die Ecke muss der Torwart reagieren (etwa 0,2 s) **und** springen (etwa 0,4 s) – zusammen **0,6 s**. Ein Ball nah am Torwart verlangt nur eine kurze Bewegung, das Labor rechnet mit **0,35 s**. Das sind typische, vereinfachte Werte; echte Torhüter streuen. Steht „der Torwart kommt hin“, ist die Flugzeit mindestens so lang wie die Zeit des Torwarts; sonst steht dort „Tor!“.

Bei 80 km/h war dein Einstieg: 80 km/h sind etwa 22,2 m/s, also t = 11 m : 22,2 m/s = 0,495 s; das Labor zeigt gerundet **0,50 s**. Dann hast du Geschwindigkeiten durchprobiert:

<table><tr><th>Ziel</th><th>v</th><th>Flugzeit</th><th>Torwart braucht</th><th>Ergebnis</th></tr><tr><td>Ecke</td><td>60 km/h</td><td>0,66 s</td><td>0,6 s</td><td>kommt hin</td></tr><tr><td>Ecke</td><td>70 km/h</td><td>0,57 s</td><td>0,6 s</td><td>Tor</td></tr><tr><td>nah</td><td>110 km/h</td><td>0,36 s</td><td>0,35 s</td><td>kommt hin</td></tr><tr><td>nah</td><td>120 km/h</td><td>0,33 s</td><td>0,35 s</td><td>Tor</td></tr></table>

Du siehst: In die Ecke kippt es schon zwischen 60 und 70 km/h, bei einem Ball nah am Torwart erst zwischen 110 und 120 km/h. Bei 100 km/h fliegt der Ball 0,40 s – für den Sprung in die Ecke viel zu kurz, für einen Ball nah am Torwart gerade noch genug.`,
    zh: `球放在球门前 11 m 处。实验里有两个控制项：**球飞向**（“球门角”或“守门员身边”）和**射门速度**（50 到 140 km/h，每档 10 km/h）。实验室用 t = 11 m / v 算出飞行时间，显示在球旁边，并与守门员所需的时间比较。

守门员所需的时间取决于目标：球飞向球门角时，守门员必须反应（约 0.2 s）**并且**起跳（约 0.4 s）——合计 **0.6 s**。球飞到守门员身边，只需一个很短的动作，实验室按 **0.35 s** 计算。这些都是典型的简化数值，真实的守门员会有差异。显示“守门员来得及”表示飞行时间不短于守门员所需的时间；否则显示“进球！”。

一开始是 80 km/h：80 km/h 约等于 22.2 m/s，所以 t = 11 m ÷ 22.2 m/s = 0.495 s；实验室四舍五入显示为 **0.50 s**。然后你逐档试了不同的速度：

<table><tr><th>目标</th><th>v</th><th>飞行时间</th><th>守门员需要</th><th>结果</th></tr><tr><td>球门角</td><td>60 km/h</td><td>0.66 s</td><td>0.6 s</td><td>来得及</td></tr><tr><td>球门角</td><td>70 km/h</td><td>0.57 s</td><td>0.6 s</td><td>进球</td></tr><tr><td>身边</td><td>110 km/h</td><td>0.36 s</td><td>0.35 s</td><td>来得及</td></tr><tr><td>身边</td><td>120 km/h</td><td>0.33 s</td><td>0.35 s</td><td>进球</td></tr></table>

可见：射向球门角时，在 60 和 70 km/h 之间结果就翻转了；球飞向守门员身边时，要到 110 和 120 km/h 之间才翻转。100 km/h 时球飞行 0.40 s——对扑向球门角来说太短，对守门员身边的球来说刚好够。`,
    en: `The ball lies 11 m in front of the goal. The experiment has two controls: **The ball flies** ("into the corner" or "close to the keeper") and **Shot speed** (50 to 140 km/h in 10 km/h steps). The lab calculates the flight time with t = 11 m / v, shows it at the ball and compares it with the time the keeper needs.

That time depends on the target: for the corner the keeper has to react (about 0.2 s) **and** dive (about 0.4 s) – together **0.6 s**. A ball close to the keeper needs only a short movement; the lab uses **0.35 s**. These are typical, simplified values; real keepers vary. "The keeper gets there" means the flight time is at least as long as the keeper's time; otherwise it says "goal!".

You started at 80 km/h: 80 km/h is about 22.2 m/s, so t = 11 m ÷ 22.2 m/s = 0.495 s; the lab shows it rounded as **0.50 s**. Then you tried speeds one after another:

<table><tr><th>Target</th><th>v</th><th>Flight time</th><th>Keeper needs</th><th>Result</th></tr><tr><td>corner</td><td>60 km/h</td><td>0.66 s</td><td>0.6 s</td><td>gets there</td></tr><tr><td>corner</td><td>70 km/h</td><td>0.57 s</td><td>0.6 s</td><td>goal</td></tr><tr><td>close</td><td>110 km/h</td><td>0.36 s</td><td>0.35 s</td><td>gets there</td></tr><tr><td>close</td><td>120 km/h</td><td>0.33 s</td><td>0.35 s</td><td>goal</td></tr></table>

You see: into the corner the result flips between 60 and 70 km/h, for a ball close to the keeper only between 110 and 120 km/h. At 100 km/h the ball flies 0.40 s – far too short for a dive into the corner, just enough for a ball close to the keeper.`
  },
  why: {
    de: `Wenn sich der Ball gleichmäßig schnell bewegt, legt er in jeder Sekunde dieselbe Strecke zurück. Dann gilt v = s / t, und umgestellt: **t = s / v**. Bei fester Strecke (11 m) ist die Flugzeit also umgekehrt proportional zur [[geschwindigkeit|Geschwindigkeit]]: Doppelte Geschwindigkeit heißt halbe Flugzeit, dreifache heißt ein Drittel. Das ist die Antwort auf die Vorhersage: Bei 120 statt 60 km/h halbiert sich die Flugzeit.

Das Labor nimmt an, dass der Ball auf der ganzen Strecke mit der eingestellten Geschwindigkeit fliegt: Luftwiderstand und Drall werden vernachlässigt. Ein echter Ball wird durch die Luft etwas langsamer und fällt durch die Schwerkraft – bei 11 m ist das für unseren Vergleich nebensächlich.

Warum kippt die Entscheidung gerade dort? Der Torwart ist in dem Modell ein Gegenspieler mit einer festen Zeit: 0,6 s oder 0,35 s, egal wie schnell der Ball ist. Der Ball verkürzt seine Zeit mit jeder Stufe mehr, bis sie unter die Zeit des Torwarts fällt. Ab da ist es ein Tor – auch wenn der Torwart in die richtige Ecke springt.

Die Reaktionszeit selbst (typisch etwa 0,2 s, von Person zu Person verschieden) ist die Zeit, die Auge, Gehirn und Muskeln brauchen, bis sich überhaupt etwas bewegt. Sie lässt sich durch Training etwas verkürzen, aber nicht auf null bringen. Deshalb springen Torhüter oft schon, bevor der Ball getroffen ist: Sie raten die Ecke, statt auf den Ball zu warten.`,
    zh: `球匀速运动时，每秒走过的路程相同。于是 v = s / t，变形得 **t = s / v**。路程固定（11 m）时，飞行时间与[[geschwindigkeit|速度]]成反比：速度加倍，时间减半；速度变为三倍，时间变为三分之一。这就是预测题的答案：速度从 60 km/h 变为 120 km/h，飞行时间减半。

实验室假定球在整段路程上都以设定的速度飞行，忽略空气阻力和旋转。真实的球会受空气阻力而稍微变慢，还会因重力下落——11 m 的距离上，这对我们的比较影响很小。

为什么判定恰好在那里翻转？在这个模型里，守门员是一个所需时间固定的对手：0.6 s 或 0.35 s，与球速无关。球速每提高一档，球的飞行时间就缩短一些，直到低于守门员所需的时间。从那一刻起就是进球——即使守门员扑向了正确的一侧。

反应时间本身（典型值约 0.2 s，因人而异）是眼睛、大脑和肌肉在身体真正动起来之前所需的时间。训练可以把它缩短一点，但不可能降到零。所以守门员常常在球被踢中之前就起跳：他们是在猜球门角，而不是等球。`,
    en: `If the ball moves at a steady speed, it covers the same distance every second. Then v = s / t, and rearranged: **t = s / v**. For a fixed distance (11 m) the flight time is therefore inversely proportional to the [[geschwindigkeit|speed]]: double the speed means half the flight time, triple the speed a third. That is the answer to the prediction: at 120 instead of 60 km/h the flight time halves.

The lab assumes that the ball flies at the set speed along the whole distance: air drag and spin are neglected. A real ball is slowed a little by the air and falls because of gravity – over 11 m this hardly matters for our comparison.

Why does the decision flip exactly there? In the model the keeper is an opponent with a fixed time: 0.6 s or 0.35 s, no matter how fast the ball is. With every step the ball's time gets shorter, until it drops below the keeper's time. From then on it is a goal – even if the keeper dives to the right side.

The reaction time itself (typically about 0.2 s, different from person to person) is the time eye, brain and muscles need before anything moves at all. Training can shorten it a little, but never to zero. That is why keepers often dive before the ball is struck: they guess the corner instead of waiting for the ball.`
  },
  formula: {
    intro: {
      de: 'Die Flugzeit folgt aus der Definition der Geschwindigkeit. Wichtig: Die Strecke steht in Metern, die Geschwindigkeit muss dann in m/s stehen – das Labor zeigt sie aber in km/h.',
      zh: '飞行时间可由速度的定义得出。注意：路程以米为单位，速度就必须用 m/s——而实验室显示的是 km/h。',
      en: 'The flight time follows from the definition of speed. Important: the distance is in metres, so the speed must be in m/s – but the lab shows km/h.'
    },
    eq: 't = s / v      v in m/s = v in km/h : 3,6',
    read: {
      de: 'Zeit gleich Strecke durch Geschwindigkeit. Von km/h nach m/s teilt man durch 3,6.',
      zh: '时间等于路程除以速度。把 km/h 换成 m/s，要除以 3.6。',
      en: 'time equals distance divided by speed. To go from km/h to m/s, divide by 3.6.'
    },
    symbols: [
      ['t', { de: 'Flugzeit in Sekunden (s)', zh: '飞行时间，单位秒（s）', en: 'flight time in seconds (s)' }],
      ['s', { de: 'Strecke in Metern (m): hier 11 m vom Elfmeterpunkt zum Tor', zh: '路程，单位米（m）：这里是从点球点到球门的 11 m', en: 'distance in metres (m): here 11 m from the penalty spot to the goal' }],
      ['v', { de: 'Geschwindigkeit des Balls in m/s (1 m/s = 3,6 km/h)', zh: '球的速度，单位 m/s（1 m/s = 3.6 km/h）', en: 'speed of the ball in m/s (1 m/s = 3.6 km/h)' }]
    ],
    example: {
      de: `Ein Schuss mit 90 km/h: Erst umrechnen, 90 : 3,6 = 25 m/s. Dann t = 11 m : 25 m/s = **0,44 s**.

Gilt das für den Torwart? In die Ecke braucht er 0,6 s – 0,44 s sind weniger, es ist ein Tor. Nah am Torwart braucht er nur 0,35 s – 0,44 s sind mehr, er kommt hin.

Kontrolle mit dem Labor bei 100 km/h: 100 : 3,6 ≈ 27,8 m/s, und 11 m : 27,8 m/s ≈ **0,40 s** – genau die Zahl, die am Ball steht.`,
      zh: `以 90 km/h 射门：先换算，90 ÷ 3.6 = 25 m/s。然后 t = 11 m ÷ 25 m/s = **0.44 s**。

对守门员来说结果如何？射向球门角他需要 0.6 s——0.44 s 更短，进球。球飞到他身边只需 0.35 s——0.44 s 更长，他来得及。

用实验室在 100 km/h 时检验：100 ÷ 3.6 ≈ 27.8 m/s，11 m ÷ 27.8 m/s ≈ **0.40 s**——正是球旁边显示的数字。`,
      en: `A shot at 90 km/h: first convert, 90 : 3.6 = 25 m/s. Then t = 11 m : 25 m/s = **0.44 s**.

What does that mean for the keeper? For the corner he needs 0.6 s – 0.44 s is less, so it is a goal. Close to him he needs only 0.35 s – 0.44 s is more, so he gets there.

Check with the lab at 100 km/h: 100 : 3.6 ≈ 27.8 m/s, and 11 m : 27.8 m/s ≈ **0.40 s** – exactly the number shown at the ball.`
    },
    deeper: {
      de: 'Warum 3,6? 1 km = 1000 m und 1 h = 3600 s. Also ist 1 km/h = 1000 m / 3600 s = 1 / 3,6 m/s. Umgekehrt: Wer m/s in km/h umrechnen will, multipliziert mit 3,6 – 25 m/s sind 90 km/h.',
      zh: '为什么是 3.6？1 km = 1000 m，1 h = 3600 s。所以 1 km/h = 1000 m / 3600 s = 1 / 3.6 m/s。反过来，把 m/s 换成 km/h 要乘以 3.6——25 m/s 就是 90 km/h。',
      en: 'Why 3.6? 1 km = 1000 m and 1 h = 3600 s. So 1 km/h = 1000 m / 3600 s = 1 / 3.6 m/s. The other way round, you multiply m/s by 3.6 to get km/h – 25 m/s is 90 km/h.'
    }
  },
  mistakes: [
    {
      claim: { de: '„80 km/h eingesetzt: t = 11 : 80 ≈ 0,14 s.“', zh: '“代入 80 km/h：t = 11 ÷ 80 ≈ 0.14 s。”', en: '"Put in 80 km/h: t = 11 : 80 ≈ 0.14 s."' },
      fix: {
        de: 'Die Einheiten passen nicht: 11 sind Meter, 80 sind km/h. Erst 80 km/h in m/s umrechnen (≈ 22,2 m/s), dann t = 11 m : 22,2 m/s ≈ 0,50 s. Wer km/h direkt einsetzt, liegt um den Faktor 3,6 daneben.',
        zh: '单位不匹配：11 是米，80 是 km/h。要先把 80 km/h 换成 m/s（≈ 22.2 m/s），再算 t = 11 m ÷ 22.2 m/s ≈ 0.50 s。直接代入 km/h，结果就差了 3.6 倍。',
        en: 'The units do not match: 11 is metres, 80 is km/h. First convert 80 km/h to m/s (≈ 22.2 m/s), then t = 11 m : 22.2 m/s ≈ 0.50 s. Putting in km/h directly is off by a factor of 3.6.'
      }
    },
    {
      claim: { de: '„Bei doppelter Geschwindigkeit ist die Flugzeit ein Viertel.“', zh: '“速度加倍，飞行时间变为四分之一。”', en: '"At double the speed the flight time is a quarter."' },
      fix: {
        de: 'Im Nenner steht v nur einmal, nicht v². Doppeltes v gibt halbes t. Bei 60 km/h sind es 0,66 s, bei 120 km/h 0,33 s – genau die Hälfte.',
        zh: '分母里 v 只出现一次，不是 v²。v 加倍，t 减半。60 km/h 时是 0.66 s，120 km/h 时是 0.33 s——正好一半。',
        en: 'In the denominator v appears only once, not v². Double v gives half t. At 60 km/h it is 0.66 s, at 120 km/h 0.33 s – exactly half.'
      }
    },
    {
      claim: { de: '„Der Torwart muss nur schnell genug reagieren, dann hält er jeden Ball.“', zh: '“守门员只要反应够快，就能扑出每个球。”', en: '"The keeper only has to react fast enough, then he saves every ball."' },
      fix: {
        de: 'Reaktion ist nur ein Teil der Zeit. Danach muss der Körper noch zum Ball kommen. Im Labor sind das in die Ecke etwa 0,4 s zusätzlich zu den 0,2 s Reaktion. Bei 70 km/h in die Ecke (0,57 s) reicht selbst eine gute Reaktion nicht.',
        zh: '反应只占时间的一部分。之后身体还得移动到球的位置。实验里扑向球门角在 0.2 s 反应之外还要约 0.4 s。球以 70 km/h 射向球门角（0.57 s）时，再好的反应也不够。',
        en: 'Reaction is only a part of the time. Afterwards the body still has to get to the ball. In the lab that is about 0.4 s for the corner on top of the 0.2 s reaction. At 70 km/h into the corner (0.57 s) even a good reaction is not enough.'
      }
    },
    {
      claim: { de: '„Der Torwart kommt hin, wenn die Flugzeit kleiner ist als seine Zeit.“', zh: '“飞行时间比守门员所需时间短，他就来得及。”', en: '"The keeper gets there if the flight time is smaller than his time."' },
      fix: {
        de: 'Genau umgekehrt: Er kommt hin, wenn der Ball **mindestens so lange** fliegt, wie der Torwart braucht. Ein kürzerer Flug heißt: Der Ball ist schon im Tor, bevor der Torwart da ist.',
        zh: '恰好相反：球的飞行时间**至少和守门员所需时间一样长**，他才来得及。飞行时间更短，就意味着守门员还没到，球已经进门了。',
        en: 'Exactly the other way round: he gets there if the ball flies **at least as long** as the keeper needs. A shorter flight means the ball is already in the goal before the keeper is there.'
      }
    }
  ],
  life: {
    de: `**Fußball:** Profis schießen Elfmeter oft mit über 100 km/h, und die Flugzeit liegt dann bei 0,4 s oder darunter. Darum zählt die Platzierung in die Ecke so viel: Dort braucht der Torwart am längsten. Torhüter entscheiden sich deshalb oft früh für eine Seite.

**Sport allgemein:** Beim Tennis-Aufschlag, beim Handball-Siebenmeter oder beim Eishockey-Schuss ist es dasselbe Problem – kurze Strecke, hohe Geschwindigkeit, wenig Zeit. Und beim Start eines Sprints misst man die Reaktionszeit zwischen Startschuss und erster Bewegung.

**Straßenverkehr:** Auch ein Autofahrer hat eine Reaktionszeit. Wie weit das Auto in dieser Zeit noch fährt, ist der [[reaktionsweg]]. Darin steckt dieselbe Rechnung mit Strecke, Geschwindigkeit und Zeit.

**Wie geht es weiter?** Hier war die Geschwindigkeit des Balls konstant. In der nächsten Lektion, „Beschleunigung“, ändert sie sich mit der Zeit – und du lernst, wie man das beschreibt.`,
    zh: `**足球：** 职业球员罚点球时速度常超过 100 km/h，此时飞行时间约为 0.4 s 或更短。所以把球射向球门角非常重要：守门员在那里需要的时间最长。因此守门员常常很早就选定一侧。

**其他运动：** 网球发球、手球七米球或冰球射门，是同一个难题——距离短、速度快、时间少。短跑起跑时，则测量发令枪响到第一个动作之间的反应时间。

**道路交通：** 司机同样有反应时间。汽车在这段时间里还会继续行驶多远，就是[[reaktionsweg]]。里面是同样的计算：路程、速度、时间。

**接下来：** 这里球的速度是不变的。下一课“加速度”里，速度会随时间变化——你将学到如何描述它。`,
    en: `**Football:** professionals often take penalties at over 100 km/h, and the flight time is then 0.4 s or less. That is why placing the ball in the corner counts so much: there the keeper needs the longest. Keepers therefore often choose a side early.

**Sport in general:** a tennis serve, a handball seven-metre throw or an ice hockey shot is the same problem – short distance, high speed, little time. And at the start of a sprint the reaction time is measured between the starting gun and the first movement.

**Road traffic:** a driver has a reaction time too. How far the car still travels in that time is the [[reaktionsweg]]. It contains the same calculation with distance, speed and time.

**What comes next?** Here the speed of the ball was constant. In the next lesson, "Acceleration", it changes with time – and you learn how to describe that.`
  },
  quiz: [
    {
      q: { de: 'Ein Ball fliegt mit konstant 36 km/h über 11 m. Wie lange dauert der Flug?', zh: '球以恒定的 36 km/h 飞行 11 m。飞行需要多长时间？', en: 'A ball flies at a constant 36 km/h over 11 m. How long does the flight take?' },
      options: [
        { de: '1,1 s', zh: '1.1 s', en: '1.1 s' },
        { de: '0,31 s', zh: '0.31 s', en: '0.31 s' },
        { de: '3,1 s', zh: '3.1 s', en: '3.1 s' },
        { de: '0,91 s', zh: '0.91 s', en: '0.91 s' }
      ],
      answer: 0,
      explain: { de: '36 km/h = 36 : 3,6 = 10 m/s, also t = 11 m : 10 m/s = 1,1 s. Wer 11 : 36 rechnet, bekommt 0,31 s und hat die Einheiten nicht umgerechnet.', zh: '36 km/h = 36 ÷ 3.6 = 10 m/s，所以 t = 11 m ÷ 10 m/s = 1.1 s。算 11 ÷ 36 得到 0.31 s，是因为没有换算单位。', en: '36 km/h = 36 : 3.6 = 10 m/s, so t = 11 m : 10 m/s = 1.1 s. 11 : 36 gives 0.31 s, which comes from not converting the units.' }
    },
    {
      q: { de: 'Der Ball fliegt in die Ecke, der Torwart braucht dort 0,6 s. Die Flugzeit des Balls beträgt 0,57 s. Was passiert im Modell?', zh: '球飞向球门角，守门员在那里需要 0.6 s。球的飞行时间是 0.57 s。在这个模型中会发生什么？', en: 'The ball flies into the corner, the keeper needs 0.6 s there. The flight time of the ball is 0.57 s. What happens in the model?' },
      options: [
        { de: 'Tor: Der Ball ist früher da als der Torwart.', zh: '进球：球比守门员先到。', en: 'Goal: the ball arrives before the keeper.' },
        { de: 'Der Torwart kommt hin, weil 0,57 s fast 0,6 s sind.', zh: '守门员来得及，因为 0.57 s 几乎等于 0.6 s。', en: 'The keeper gets there, because 0.57 s is almost 0.6 s.' },
        { de: 'Der Torwart kommt hin, weil er schon vor dem Schuss springt.', zh: '守门员来得及，因为他在射门前就起跳了。', en: 'The keeper gets there, because he dives before the shot.' }
      ],
      answer: 0,
      explain: { de: 'Das Labor vergleicht strikt: 0,57 s sind weniger als 0,6 s, also ist der Ball zuerst da. Das Modell enthält kein Raten vor dem Schuss.', zh: '实验室严格比较：0.57 s 小于 0.6 s，所以球先到。这个模型里没有射门前猜测的情形。', en: 'The lab compares strictly: 0.57 s is less than 0.6 s, so the ball is there first. The model contains no guessing before the shot.' }
    },
    {
      q: { de: 'Bei gleicher Strecke wird die Schussgeschwindigkeit von 50 km/h auf 100 km/h verdoppelt. Was passiert mit der Flugzeit?', zh: '路程相同，射门速度从 50 km/h 加倍到 100 km/h。飞行时间怎样变化？', en: 'For the same distance the shot speed is doubled from 50 km/h to 100 km/h. What happens to the flight time?' },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie wird ein Viertel.', zh: '变为四分之一。', en: 'It becomes a quarter.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 't = s / v: Bei festem s ist t umgekehrt proportional zu v. Doppeltes v gibt halbes t (0,79 s bei 50 km/h, 0,40 s bei 100 km/h).', zh: 't = s / v：s 固定时，t 与 v 成反比。v 加倍，t 减半（50 km/h 时 0.79 s，100 km/h 时 0.40 s）。', en: 't = s / v: for a fixed s, t is inversely proportional to v. Double v gives half t (0.79 s at 50 km/h, 0.40 s at 100 km/h).' }
    }
  ],
  ledger: [
    { v: 11, calc: () => 11, note: 'distance in m' },
    { v: 22.2, calc: () => 80 / 3.6, note: '80 km/h in m/s' },
    { v: 0.495, calc: () => 11 / (80 / 3.6), note: 'flight time at 80 km/h' },
    { v: 0.5, calc: () => 11 / (80 / 3.6), approx: true, note: 'flight time at 80 km/h as displayed (0.50)' },
    { v: 0.2, calc: () => 0.2, note: 'typical reaction time (given)' },
    { v: 0.4, calc: () => 0.6 - 0.2, note: 'dive time into the corner' },
    { v: 0.6, calc: () => 0.2 + 0.4, note: 'keeper time into the corner' },
    { v: 0.35, calc: () => 0.35, note: 'keeper time close (lab constant)' },
    { v: 0.66, calc: () => 11 / (60 / 3.6), note: 'flight time 60 km/h' },
    { v: 0.57, calc: () => 11 / (70 / 3.6), note: 'flight time 70 km/h' },
    { v: 0.36, calc: () => 11 / (110 / 3.6), note: 'flight time 110 km/h' },
    { v: 0.33, calc: () => 11 / (120 / 3.6), note: 'flight time 120 km/h' },
    { v: 0.4, calc: () => 11 / (100 / 3.6), approx: true, note: 'flight time 100 km/h' },
    { v: 0.14, calc: () => 11 / 80, note: 'wrong calc without conversion' },
    { v: 3.6, calc: () => 3.6, note: 'factor km/h to m/s' },
    { v: 25, calc: () => 90 / 3.6, note: '90 km/h in m/s' },
    { v: 0.44, calc: () => 11 / 25, note: 'flight time at 25 m/s' },
    { v: 27.8, calc: () => 100 / 3.6, approx: true, note: '100 km/h in m/s' },
    { v: 0.79, calc: () => 11 / (50 / 3.6), note: 'flight time 50 km/h' },
    { v: 10, calc: () => 36 / 3.6, note: '36 km/h in m/s' },
    { v: 1.1, calc: () => 11 / 10, note: 'quiz 1 flight time' },
    { v: 0.31, calc: () => 11 / 36, note: 'quiz 1 wrong option' },
    { v: 3.1, calc: () => 11 / 3.6, note: 'quiz 1 wrong option (11 m / 3.6)' },
    { v: 0.91, calc: () => 10 / 11, note: 'quiz 1 wrong option' }
  ]
});
