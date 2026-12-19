/* E-C04 · Wissen: Der Elektromotor / 电动机 / The electric motor */
Lab.deep({
  id: 'E-C04',
  lead: {
    de: 'Eine stromdurchflossene Spule im Magnetfeld wird zum Magneten und dreht sich in eine Ruhelage quer zum Feld – dort bleibt sie stehen. Erst der [[kommutator]], der die Stromrichtung jede halbe Umdrehung umkehrt, macht daraus einen [[elektromotor]], der sich dauernd weiterdreht.',
    zh: '磁场中通电的线圈本身变成一块磁铁，转到与磁场垂直的平衡位置后就停下来。只有[[kommutator]]每转半圈改变一次电流方向，线圈才会持续转动，成为[[elektromotor]]。',
    en: 'A current-carrying coil in a magnetic field becomes a magnet itself and turns into a resting position across the field – there it stops. Only the [[kommutator]], which reverses the current every half turn, turns this into an [[elektromotor]] that keeps on turning.'
  },
  seen: {
    de: `Am Anfang hing die Spule über zwei **Schleifringe** an 6 V Gleichspannung. Ihre Fläche stand parallel zu den Feldlinien. Nach dem Einschalten drehte sie sich eine Vierteldrehung, pendelte kurz hin und her und blieb quer zu den Feldlinien stehen. Der Strom floss weiter – aber er konnte sie nicht mehr drehen.

Dann hast du auf den **Kommutator** umgestellt: zwei Halbringe statt der Schleifringe. Jetzt lief die Spule ununterbrochen. Nach etwa 2 Sekunden zeigte die Anzeige schon mehr als eine halbe Umdrehung pro Sekunde, stieg aber noch weiter: Die Drehfrequenz-Anzeige holt den wahren Wert nur langsam ein.

Bei **2 V, 4 V und 6 V** hast du die Drehfrequenz abgelesen. Man muss warten, bis sich die Zahl nicht mehr ändert (etwa 10 Sekunden; nach 2 Sekunden steht sie noch klar darunter). Dann zeigt die Anzeige:

<table><tr><th>Spannung U</th><th>Drehfrequenz f</th><th>f / U</th></tr><tr><td>2 V</td><td>0,87 Hz</td><td>0,434 Hz/V</td></tr><tr><td>4 V</td><td>1,81 Hz</td><td>0,452 Hz/V</td></tr><tr><td>6 V</td><td>2,77 Hz</td><td>0,462 Hz/V</td></tr></table>

Höhere Spannung – schnellere Drehung: gerundet etwa 0,9 · 1,8 · 2,8 Umdrehungen pro Sekunde. Verdoppelt man die Spannung von 2 V auf 4 V, wird die Drehfrequenz um den Faktor 1,81 / 0,87 ≈ 2,08 größer. Das ist fast, aber nicht ganz proportional; die Spalte f / U ist nicht konstant. Zuletzt hast du die Pole der Quelle getauscht – der Motor lief in die andere Richtung.`,
    zh: `开始时，线圈通过两个**滑环**接在 6 V 直流电源上，线圈平面与磁感线平行。接通后，线圈转了四分之一圈，来回摆动几下，停在与磁感线垂直的位置。电流仍在流动，但已经不能再使线圈转动。

接着你换成了**换向器**：用两个半环代替滑环。这时线圈不停地转动。大约 2 秒后，显示值已超过每秒半转，但还在继续上升：转速显示只是缓慢地趋近真实值。

你在 **2 V、4 V 和 6 V** 下读取了转速。要等到数字不再变化（大约 10 秒；2 秒时数字还明显偏小）。这时显示：

<table><tr><th>电压 U</th><th>转速 f</th><th>f / U</th></tr><tr><td>2 V</td><td>0.87 Hz</td><td>0.434 Hz/V</td></tr><tr><td>4 V</td><td>1.81 Hz</td><td>0.452 Hz/V</td></tr><tr><td>6 V</td><td>2.77 Hz</td><td>0.462 Hz/V</td></tr></table>

电压越高，转得越快：四舍五入后大约每秒 0.9 · 1.8 · 2.8 转。电压从 2 V 加倍到 4 V，转速变为原来的 1.81 / 0.87 ≈ 2.08 倍。这几乎成正比，但并不完全：f / U 一列不是常数。最后你对调了电源的正负极——电动机朝相反方向转动。`,
    en: `At the start the coil hung on 6 V DC through two **slip rings**. Its face was parallel to the field lines. After switching on it turned a quarter turn, swung to and fro briefly and came to rest across the field lines. The current kept flowing – but it could no longer turn the coil.

Then you switched to the **commutator**: two half-rings instead of the slip rings. Now the coil ran without stopping. After about 2 seconds the display already showed more than half a turn per second but was still rising: the rotation display only slowly catches up with the true value.

At **2 V, 4 V and 6 V** you read the rotation frequency. You have to wait until the number stops changing (about 10 seconds; at 2 seconds it is still clearly lower). Then the display shows:

<table><tr><th>Voltage U</th><th>Rotation frequency f</th><th>f / U</th></tr><tr><td>2 V</td><td>0.87 Hz</td><td>0.434 Hz/V</td></tr><tr><td>4 V</td><td>1.81 Hz</td><td>0.452 Hz/V</td></tr><tr><td>6 V</td><td>2.77 Hz</td><td>0.462 Hz/V</td></tr></table>

Higher voltage – faster rotation: rounded, about 0.9 · 1.8 · 2.8 turns per second. Doubling the voltage from 2 V to 4 V multiplies the rotation frequency by 1.81 / 0.87 ≈ 2.08. That is nearly, but not exactly proportional: the f / U column is not constant. Finally you swapped the terminals of the supply – the motor ran the other way.`
  },
  why: {
    de: `Ein Draht, durch den Strom fließt, erfährt im Magnetfeld eine Kraft. Die Spule hat zwei gegenüberliegende Seiten, in denen der Strom in entgegengesetzte Richtungen fließt – deshalb wirken die Kräfte dort entgegengesetzt, die eine Seite wird hinauf, die andere hinab gedrückt, und die Spule dreht sich.

Man kann dasselbe auch so sehen: Die Spule ist ein [[elektromagnet]] mit Nord- und Südpol. Wie eine Kompassnadel dreht sie sich so, dass ihr Nordpol zum Südpol des festen Magneten zeigt. Steht sie so, wirken die Kräfte auf die beiden Spulenseiten nur noch entlang der Verbindungslinie der Seiten: Sie dehnen oder stauchen die Spule, drehen sie aber nicht mehr – die Spule wird nur festgehalten. Mit Schleifringen bleibt der Strom immer gleich gerichtet, also bleibt die Spule hier stehen – nach ein paar Pendelbewegungen.

Der Trick des Kommutators: Genau in dieser Stellung wechseln die Halbringe die Anschlüsse. Der Strom in der Spule läuft jetzt andersherum, ihre Pole tauschen die Plätze. Plötzlich steht Nordpol vor Nordpol – die Spule wird abgestoßen und angezogen, also weitergedreht (ihr Schwung hilft ihr über die Stellung hinweg), bis sie die nächste Ruhelage erreicht. Dort wird wieder umgepolt. Dieses Umpolen jede halbe Umdrehung hält den Motor in Gang. Die Ruhelage liegt jetzt immer eine halbe Umdrehung weiter vorn: Kaum ist die Spule dort angekommen, wandert sie wieder davon, und sie jagt ihr beständig hinterher – wie ein Esel einer Möhre.

Vertauscht man die Pole der Quelle, läuft der Strom in der Spule in die andere Richtung, die Kräfte kehren sich um und der Motor dreht rückwärts.

**Warum wird der Motor nicht immer schneller?** Eine Spule, die sich im Magnetfeld dreht, wird selbst zum Generator: Sie [[induktion|induziert]] eine Gegenspannung, die der Quelle entgegenwirkt. Je schneller der Motor läuft, desto größer ist sie, desto kleiner wird der Strom und damit die antreibende Kraft. Außerdem bremst Reibung. Die Drehfrequenz steigt, bis Antrieb und Bremsung gleich groß sind; dann bleibt sie konstant. Das dauert einige Sekunden.

**Und die Proportionalität?** Höhere Spannung treibt mehr Strom und damit größere Kräfte; der Gleichgewichtswert liegt höher. Bei geringer Belastung (hier nur Reibung, keine Last) ergibt sich etwa „doppelte Spannung, doppelte Drehfrequenz“. Das Labor zeigt das mit einer kleinen Abweichung (f / U steigt von 0,434 auf 0,462 Hz/V). Die Beziehung gilt also nur ungefähr, und mit einer Last am Motor wäre sie anders.`,
    zh: `通电的导线在磁场中受到力的作用。线圈有两条相对的边，其中的电流方向相反，所以两边受力方向也相反：一边被推向上，另一边被推向下，线圈就转动起来。

也可以这样理解：线圈是一个有 N 极和 S 极的[[elektromagnet]]。它像指南针一样转动，使自己的 N 极指向固定磁铁的 S 极。到了这个位置，两条边受到的力只沿着两边的连线方向：它们把线圈拉伸或压缩，却不再使它转动，只是把线圈固定住。用滑环时电流方向始终不变，所以线圈在来回摆动几下后就停在这里。

换向器的诀窍：恰好在这个位置，半环交换了接线。线圈中的电流反过来，磁极互换位置。线圈的 N 极突然正对着磁铁的 N 极——它被排斥又被吸引（线圈自身的惯性也帮它越过这个位置），于是继续转动，直到下一个平衡位置，在那里再次换向。每转半圈换向一次，使电动机持续转动。平衡位置因此总是又跑到前面半圈的地方：线圈刚到那里，平衡位置又移走了，线圈就这样不停地追赶它，像驴子追着眼前的胡萝卜。

对调电源正负极后，线圈中的电流方向反过来，力的方向也反过来，电动机就反转。

**为什么转速不会越来越快？** 在磁场中转动的线圈本身就是一台发电机：它[[induktion|感应]]出一个反向电压，与电源对抗。转得越快，这个电压越大，电流就越小，驱动力也越小。此外摩擦也起制动作用。转速一直上升，直到驱动与制动相等，然后保持不变。这需要几秒钟。

**那么正比关系呢？** 电压越高，电流越大，力也越大，平衡时的转速就越高。负载很小时（这里只有摩擦，没有负载）大致就是“电压加倍，转速加倍”。实验显示了这一点，只有一点小偏差（f / U 从 0.434 增大到 0.462 Hz/V）。所以这个关系只是近似成立，电动机带上负载后就会不同。`,
    en: `A wire carrying current feels a force in a magnetic field. The coil has two opposite sides in which the current flows in opposite directions – so the forces there are opposite too: one side is pushed up, the other down, and the coil turns.

You can see the same thing like this: the coil is an [[elektromagnet]] with a north and a south pole. Like a compass needle it turns so that its north pole faces the south pole of the fixed magnet. In that position the forces on the two sides of the coil act only along the line joining the sides: they stretch or squeeze the coil but no longer turn it – they only hold it in place. With slip rings the current always keeps its direction, so the coil stops here – after a few swings.

The trick of the commutator: in exactly this position the half-rings change the connections. The current in the coil now runs the other way and its poles swap places. Suddenly north faces north – the coil is repelled and attracted, so it is pushed on (its own momentum helps it past that position) until it reaches the next resting position. There the current is reversed again. This reversal every half turn keeps the motor going. The resting position is now always half a turn further on: as soon as the coil gets there, it moves away again, and the coil keeps chasing it – like a donkey after a carrot.

If you swap the terminals of the supply, the current in the coil flows the other way, the forces reverse and the motor turns backwards.

**Why does the motor not keep speeding up?** A coil turning in a magnetic field becomes a generator itself: it [[induktion|induces]] a back voltage that opposes the supply. The faster the motor runs, the larger it is, the smaller the current becomes and with it the driving force. Friction also brakes. The rotation frequency rises until drive and braking are equal; then it stays constant. That takes some seconds.

**And proportionality?** A higher voltage drives a larger current and so larger forces; the balance value lies higher. For a light load (here friction only, no load) you get roughly "double the voltage, double the rotation frequency". The lab shows this with a small deviation (f / U rises from 0.434 to 0.462 Hz/V). So the relation holds only approximately, and with a load on the motor it would be different.`
  },
  mistakes: [
    {
      claim: { de: '„Mit Schleifringen dreht sich die Spule irgendwann weiter, man muss nur lange genug warten.“', zh: '“用滑环时，只要等得够久，线圈总会继续转起来。”', en: '"With slip rings the coil will start turning again if you only wait long enough."' },
      fix: {
        de: 'Nein: In der Stellung quer zum Feld sind die Kräfte im Gleichgewicht, die Spule bleibt stehen. Ohne Umpolen gibt es keinen Antrieb mehr. Das sah man im Experiment: Sie pendelte kurz und blieb dann stehen.',
        zh: '不会：在与磁场垂直的位置，各力达到平衡，线圈停住了。不改变电流方向就不再有驱动。实验中也是这样：线圈摆动一下，然后静止。',
        en: 'No: across the field the forces are balanced and the coil stays put. Without reversing the current there is no more drive. The experiment showed it: it swung briefly and then stopped.'
      }
    },
    {
      claim: { de: '„Die Spule steht still, also fließt kein Strom mehr.“', zh: '“线圈不动了，所以没有电流了。”', en: '"The coil is at rest, so no current flows any more."' },
      fix: {
        de: 'Der Strom fließt weiter; die Spannungsquelle liegt ja noch an. Die Kräfte sind nur so gerichtet, dass sie die Spule festhalten statt zu drehen. Stillstand heißt: Kräfte im Gleichgewicht, nicht: kein Strom.',
        zh: '电流仍在流动，电源依然接着。只是力的方向使线圈被固定住，而不是转动。静止意味着力平衡，而不是没有电流。',
        en: 'The current keeps flowing; the supply is still connected. The forces just act so that they hold the coil instead of turning it. At rest means forces in balance, not no current.'
      }
    },
    {
      claim: { de: '„Doppelte Spannung bedeutet genau doppelte Drehfrequenz.“', zh: '“电压加倍，转速就恰好加倍。”', en: '"Double the voltage means exactly double the rotation frequency."' },
      fix: {
        de: 'Fast, aber nicht genau. Im Experiment: 0,87 Hz bei 2 V, aber 1,81 Hz bei 4 V und nicht 1,74 Hz. Die Spalte f / U ist nicht konstant. Und das gilt nur für diesen Motor ohne Last; mit Last am Motor sieht der Zusammenhang anders aus.',
        zh: '差不多，但不精确。实验中：2 V 时 0.87 Hz，4 V 时是 1.81 Hz，而不是 1.74 Hz。f / U 一列并不是常数。而且这只适用于这台没有负载的电动机；带上负载后关系会不同。',
        en: 'Nearly, but not exactly. In the experiment: 0.87 Hz at 2 V, but 1.81 Hz at 4 V and not 1.74 Hz. The f / U column is not constant. And this holds only for this motor without a load; with a load on the motor the relation looks different.'
      }
    },
    {
      claim: { de: '„Ein laufender Motor nimmt denselben Strom auf wie ein festgehaltener.“', zh: '“转动的电动机和被卡住的电动机电流一样大。”', en: '"A running motor draws the same current as one that is held still."' },
      fix: {
        de: 'Ein laufender Motor induziert eine Gegenspannung, die den Strom verkleinert. Beim Festhalten fehlt sie, der Strom ist am größten. Darum kann ein blockierter Motor überhitzen.',
        zh: '转动的电动机会感应出反向电压，使电流变小。被卡住时没有这个电压，电流最大。所以被卡住的电动机可能过热。',
        en: 'A running motor induces a back voltage that reduces the current. When it is held still this is missing and the current is largest. That is why a blocked motor can overheat.'
      }
    }
  ],
  life: {
    de: `**Gleichstrommotoren mit Kommutator:** Sie stecken in vielen einfachen Geräten, etwa in einfachen Spielzeugautos. Wie in der Lektion kehrt man ihre Drehrichtung durch Umpolen der Spannung um – so kann ein solches Auto vorwärts und rückwärts fahren.

**Echte Motoren:** Sie haben viele Spulen auf einem Eisenkern und oft Elektromagnete statt Dauermagneten. So läuft der Motor gleichmäßiger und stärker als unsere einzelne Spule.

**Ohne Kommutator:** Drehstrommotoren kommen ohne Kommutator aus; sie werden mit Wechselstrom betrieben, der die Richtung von selbst wechselt.

**Motor und Generator:** Wenn sich eine Spule im Magnetfeld dreht, entsteht in ihr eine Spannung – die Gegenspannung des Motors. Wie genau das funktioniert, lernst du in der nächsten Lektion „Elektromagnetische Induktion“.`,
    zh: `**带换向器的直流电动机：** 它们装在许多简单的电器里，例如简单的玩具车。和课上一样，对调电压的正负极就能改变转动方向——这样的玩具车因此能前进和后退。

**真实的电动机：** 它们在铁芯上有许多线圈，常用电磁铁代替永磁体。因此电动机比我们的单个线圈转得更平稳、更有力。

**没有换向器的：** 三相电动机不需要换向器；它们用交流电运转，交流电会自己改变方向。

**电动机与发电机：** 线圈在磁场中转动时，其中会产生电压——这就是电动机的反向电压。它究竟是怎样产生的，你会在下一课“电磁感应”中学到。`,
    en: `**DC motors with a commutator:** They sit in many simple devices, for example simple toy cars. As in the lesson, you reverse their direction of rotation by swapping the polarity of the voltage – that is how such a car can drive forwards and backwards.

**Real motors:** They have many coils on an iron core and often electromagnets instead of permanent magnets. This makes the motor run more smoothly and more powerfully than our single coil.

**Without a commutator:** Three-phase motors need no commutator; they run on alternating current, which changes direction by itself.

**Motor and generator:** When a coil turns in a magnetic field, a voltage appears in it – the back voltage of the motor. Exactly how this works you will learn in the next lesson, "Electromagnetic induction".`
  },
  quiz: [
    {
      q: { de: 'Der Motor aus dem Experiment (Kommutator) dreht sich bei 4 V mit der eingependelten Drehfrequenz von 1,81 Hz. Wie viele Umdrehungen macht er etwa in 10 s?', zh: '实验中的电动机（带换向器）在 4 V 时稳定转速为 1.81 Hz。它在 10 s 内大约转多少圈？', en: 'The motor of the experiment (commutator) turns at 4 V with a settled rotation frequency of 1.81 Hz. About how many turns does it make in 10 s?' },
      options: [
        { de: 'etwa 18', zh: '约 18', en: 'about 18' },
        { de: 'etwa 1,8', zh: '约 1.8', en: 'about 1.8' },
        { de: 'etwa 181', zh: '约 181', en: 'about 181' },
        { de: 'etwa 0,18', zh: '约 0.18', en: 'about 0.18' }
      ],
      answer: 0,
      explain: { de: '1,81 Hz heißt 1,81 Umdrehungen pro Sekunde; in 10 s sind das 1,81 · 10 ≈ 18 Umdrehungen.', zh: '1.81 Hz 表示每秒 1.81 转；10 s 内就是 1.81 · 10 ≈ 18 转。', en: '1.81 Hz means 1.81 turns per second; in 10 s that is 1.81 · 10 ≈ 18 turns.' }
    },
    {
      q: { de: 'In welcher Stellung kehrt der Kommutator die Stromrichtung in der Spule um?', zh: '换向器在什么位置改变线圈中的电流方向？', en: 'In which position does the commutator reverse the current in the coil?' },
      options: [
        { de: 'Wenn die Spulenfläche quer zu den Feldlinien steht', zh: '线圈平面与磁感线垂直时', en: 'When the coil face is across the field lines' },
        { de: 'Wenn die Spulenfläche parallel zu den Feldlinien steht', zh: '线圈平面与磁感线平行时', en: 'When the coil face is parallel to the field lines' },
        { de: 'Nie, die Stromrichtung bleibt immer gleich', zh: '从不，电流方向始终不变', en: 'Never, the current always keeps its direction' }
      ],
      answer: 0,
      explain: { de: 'Quer zum Feld wäre die Spule ohne Umpolen im Gleichgewicht und bliebe stehen. Genau dort tauschen die Halbringe die Anschlüsse, und die Spule wird weitergedreht.', zh: '与磁场垂直时，如果不换向，线圈就处于平衡并停住。半环正好在这里交换接线，线圈就被继续推着转动。', en: 'Across the field the coil would be in balance without reversal and stop. Exactly there the half-rings swap the connections and the coil is pushed on.' }
    },
    {
      q: { de: 'Warum hört die Drehfrequenz des Motors bei fester Spannung auf zu steigen und bleibt konstant?', zh: '为什么电压不变时，电动机的转速会停止上升并保持不变？', en: 'Why does the rotation frequency of the motor stop rising at a fixed voltage and stay constant?' },
      options: [
        { de: 'Die drehende Spule induziert eine Gegenspannung, und Reibung bremst.', zh: '转动的线圈感应出反向电压，而且摩擦起制动作用。', en: 'The turning coil induces a back voltage, and friction brakes it.' },
        { de: 'Der Kommutator verbraucht bei hoher Spannung mehr Strom.', zh: '电压高时换向器消耗更多电流。', en: 'The commutator uses up more current at high voltage.' },
        { de: 'Die Magnete werden bei hoher Spannung schwächer.', zh: '电压高时磁铁变弱。', en: 'The magnets become weaker at high voltage.' }
      ],
      answer: 0,
      explain: { de: 'Je schneller die Spule dreht, desto größer ist die Gegenspannung, desto kleiner der Strom und der Antrieb. Dazu kommt die Reibung. Bei der Drehfrequenz, bei der Antrieb und Bremsung gleich groß sind, bleibt sie konstant. Die Magnete behalten ihre Stärke.', zh: '线圈转得越快，反向电压越大，电流和驱动力越小。再加上摩擦。转速到了驱动与制动相等的值就保持不变。磁铁的强度不变。', en: 'The faster the coil turns, the larger the back voltage and the smaller the current and drive. Friction adds to this. At the rotation frequency where drive and braking are equal it stays constant. The magnets keep their strength.' }
    }
  ],
  ledger: [
    { v: 0.87, calc: () => motorF(2), note: 'settled fRot at 2 V (sim, 10 s)' },
    { v: 1.81, calc: () => motorF(4), note: 'settled fRot at 4 V' },
    { v: 2.77, calc: () => motorF(6), note: 'settled fRot at 6 V' },
    { v: 0.434, calc: () => motorF(2) / 2, note: 'f/U at 2 V' },
    { v: 0.452, calc: () => motorF(4) / 4, note: 'f/U at 4 V' },
    { v: 0.462, calc: () => motorF(6) / 6, note: 'f/U at 6 V' },
    { v: 0.9, calc: () => motorF(2), approx: true, note: 'about 0.9 turns/s' },
    { v: 1.8, calc: () => motorF(4), approx: true, note: 'about 1.8 turns/s' },
    { v: 2.8, calc: () => motorF(6), approx: true, note: 'about 2.8 turns/s' },
    { v: 1.74, calc: () => 2 * 0.87, note: 'exactly proportional would give 1.74 at 4 V' },
    { v: 2.08, calc: () => 1.81 / 0.87, note: 'ratio f(4 V)/f(2 V) from displayed values' },
    { v: 18, calc: () => 1.81 * 10, approx: true, note: 'quiz: turns in 10 s' },
    { v: 181, calc: () => 1.81 * 100, note: 'quiz wrong option' },
    { v: 0.18, calc: () => 1.81 / 10, approx: true, note: 'quiz wrong option' }
  ]
});

function motorF(Um) {
  const KM = 0.032, RM = 2, JM = 5e-4, BM = 3.24e-3, dt = 1 / 2000;
  let th = 0, om = 0, f = 0;
  for (let i = 0; i < 10 / dt; i++) {
    const c = Math.cos(th), g = c >= 0 ? 1 : -1;
    const I = (Um * g - KM * om * c) / RM;
    om += (KM * I * c - BM * om) / JM * dt; th += om * dt;
    f += (om / (2 * Math.PI) - f) * Math.min(1, dt);
  }
  return f;
}
