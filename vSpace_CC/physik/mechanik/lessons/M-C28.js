/* M-C28 · Messpunkte und Ausgleichsgerade / 测量点与拟合直线 / Data points and the best-fit line */
Lab.lesson({
  id: 'M-C28',
  requires: [{ src: 'sims/messen3d.js', module: true }],
  sim: () => Sims.messen3d({ mode: 'gerade' }),
  steps: [
    {
      type: 'explain',
      sim: { a: 0.2, b: 0, aus: false, abst: false, reset: true, locked: ['a', 'b', 'aus', 'abst'] },
      text: {
        de: 'Eine Schülergruppe hat eine Feder gedehnt und mit einem Kraftmesser die Kraft gemessen, bei 1 cm, 2 cm und so weiter bis 8 cm. Jede blaue Kugel ist ein Messwert.\n\nNach dem hookeschen Gesetz sollten die Punkte auf einer Geraden liegen. Das tun sie aber nur ungefähr. Der goldene Stab ist eine Gerade, die du verstellen kannst: F = a · x + b.',
        zh: '一组学生拉伸弹簧，用测力计测量力：1 cm、2 cm，一直到 8 cm。每个蓝球是一个测量值。\n\n按照胡克定律，这些点应该在一条直线上，但只是大致如此。金色的杆是一条可以调整的直线：F = a · x + b。',
        en: 'A group of pupils has stretched a spring and measured the force with a force meter, at 1 cm, 2 cm and so on up to 8 cm. Each blue ball is one measured value.\n\nBy Hooke\'s law the points should lie on a straight line. But they do so only roughly. The golden rod is a straight line that you can adjust: F = a · x + b.'
      }
    },
    {
      type: 'predict',
      sim: { a: 0.2, b: 0, aus: false, abst: false, hide: true, locked: ['a', 'b', 'aus', 'abst'] },
      text: {
        de: 'Wie zeichnet man am besten eine Linie, um das Gesetz hinter den Punkten zu zeigen?',
        zh: '要表示这些点背后的规律，怎样画线最好？',
        en: 'What is the best way to draw a line that shows the law behind the points?'
      },
      options: [
        {
          de: 'eine gerade Linie, von der die Punkte nach beiden Seiten möglichst wenig abweichen',
          zh: '一条直线，使各点在两侧的偏离都尽量小',
          en: 'a straight line from which the points deviate as little as possible on both sides'
        },
        { de: 'eine Zickzacklinie genau durch alle Punkte', zh: '一条正好经过所有点的折线', en: 'a zigzag line exactly through all points' },
        { de: 'eine Gerade durch den ersten und den letzten Punkt', zh: '经过第一个点和最后一个点的直线', en: 'a straight line through the first and the last point' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { a: 0.42, b: 0.6, aus: false, abst: true, locked: ['a', 'b', 'aus', 'abst'] },
      text: {
        de: 'Eine Zickzacklinie würde jede kleine Messabweichung für echt halten. Und wer nur zwei Punkte benutzt, verschenkt alle anderen.\n\nDie roten Stäbe zeigen, wie weit jeder Punkt senkrecht von der Geraden entfernt ist. Eine gute **Ausgleichsgerade** macht diese Abstände insgesamt klein. Diese hier liegt zu hoch, denn alle Punkte sind darunter.',
        zh: '折线会把每个小误差都当成真的。只用两个点，又浪费了其他所有的点。\n\n红色的杆表示每个点沿竖直方向离直线有多远。好的**拟合直线**会使这些距离总体上很小。这一条太高了，因为所有的点都在它下面。',
        en: 'A zigzag line would take every small error for real. And if you use only two points, you waste all the others.\n\nThe red rods show how far each point is from the line, measured vertically. A good **best-fit line** makes these distances small overall. This one is too high, because all the points are below it.'
      }
    },
    {
      type: 'predict',
      sim: { a: 0.2, b: 0, aus: false, abst: false, hide: true, locked: ['a', 'b', 'aus', 'abst'] },
      text: {
        de: 'Der Punkt bei 6 cm liegt mit 1,82 N weit unter den anderen. Im Heft steht daneben: „falsch abgelesen, Skala verwechselt“. Was macht man mit ihm?',
        zh: '6 cm 处的点是 1.82 N，远低于其他点。本子上旁边写着：“读错了，看错了刻度”。怎样处理它？',
        en: 'The point at 6 cm lies far below the others at 1.82 N. In the notebook it says next to it: "misread, wrong scale". What do you do with it?'
      },
      options: [
        { de: 'auf 2,8 N ändern, damit es passt', zh: '改成 2.8 N，使它合适', en: 'change it to 2.8 N so that it fits' },
        { de: 'stillschweigend löschen', zh: '悄悄删掉', en: 'delete it without saying so' },
        { de: 'für die Gerade weglassen und das dazuschreiben', zh: '拟合直线时不用它，并写明', en: 'leave it out for the line and write this down' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { a: 0.2, b: 0, aus: false, abst: true, locked: [] },
      text: {
        de: 'Lass den Ausreißer weg. Verstelle dann a und b, bis der mittlere Abstand höchstens 0,05 N beträgt.',
        zh: '舍去异常点。然后调整 a 和 b，使平均距离不超过 0.05 N。',
        en: 'Leave out the outlier. Then adjust a and b until the mean distance is at most 0.05 N.'
      },
      goal: s => s.aus && Math.abs(s.a - 0.42) < 0.021 && Math.round([[1, 0.76], [2, 1.09], [3, 1.59], [4, 1.96], [5, 2.45], [7, 3.2], [8, 3.68]].reduce((q, [x, y]) => q + Math.abs(y - s.a * x - s.b), 0) / 7 * 100) <= 5,
      done: {
        de: 'Am besten passt a = 0,42 N/cm mit b = 0,30 N. Die Punkte liegen jetzt mal knapp darüber, mal knapp darunter.',
        zh: '最合适的是 a = 0.42 N/cm，b = 0.30 N。现在各点有的略高，有的略低。',
        en: 'The best fit is a = 0.42 N/cm with b = 0.30 N. The points now lie sometimes just above, sometimes just below the line.'
      }
    },
    {
      type: 'explain',
      sim: { a: 0.42, b: 0.3, aus: true, abst: true, locked: ['a', 'b', 'aus'] },
      text: {
        de: 'Nun kann man die Gerade lesen:\n\n**Die Steigung** 0,42 N/cm ist die [[federkonstante]]. In sie sind alle sieben Punkte eingegangen.\n\n**Der Achsenabschnitt** 0,30 N ist seltsam. Eine ungedehnte Feder zieht nicht. Der Kraftmesser zeigte also schon ohne Zug etwa 0,3 N an: Er war nicht auf null gestellt.',
        zh: '现在可以读出直线的含义：\n\n**斜率** 0.42 N/cm 就是[[federkonstante]]，七个点都参与了它的确定。\n\n**截距** 0.30 N 有点奇怪。没有拉伸的弹簧不会有拉力。所以测力计在不受拉力时就已经显示约 0.3 N：它没有调零。',
        en: 'Now you can read the line:\n\n**The slope** 0.42 N/cm is the [[federkonstante]]. All seven points have gone into it.\n\n**The intercept** 0.30 N is odd. A spring that is not stretched does not pull. So the force meter already showed about 0.3 N without any pull: it had not been set to zero.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist eine gute Ausgleichsgerade?', zh: '什么是好的拟合直线？', en: 'What is a good best-fit line?' },
          options: [
            { de: 'Sie geht durch möglichst viele Punkte genau hindurch.', zh: '它正好经过尽量多的点。', en: 'It passes exactly through as many points as possible.' },
            {
              de: 'Die Abstände der Punkte zu ihr sind insgesamt möglichst klein.',
              zh: '各点到它的距离总体上尽量小。',
              en: 'The distances of the points from it are as small as possible overall.'
            },
            { de: 'Sie geht immer durch den Ursprung.', zh: '它总是经过原点。', en: 'It always passes through the origin.' }
          ],
          answer: 1,
          explain: { de: 'Sie muss keinen einzigen Punkt genau treffen.', zh: '它不必正好经过任何一个点。', en: 'It does not have to hit a single point exactly.' }
        },
        {
          q: {
            de: 'Eine Ausgleichsgerade lautet F = 0,50 N/cm · x. Welche Kraft erwartet man bei x = 7 cm?',
            zh: '拟合直线是 F = 0.50 N/cm · x。x = 7 cm 时，预计力是多少？',
            en: 'A best-fit line is F = 0.50 N/cm · x. What force do you expect at x = 7 cm?'
          },
          options: [{ de: '3,5 N', zh: '3.5 N', en: '3.5 N' }, { de: '7,5 N', zh: '7.5 N', en: '7.5 N' }, { de: '14 N', zh: '14 N', en: '14 N' }],
          answer: 0,
          explain: { de: '0,50 · 7 = 3,5.', zh: '0.50 · 7 = 3.5。', en: '0.50 · 7 = 3.5.' }
        },
        {
          q: {
            de: 'Ein Punkt liegt weit neben den anderen. Eine Ursache ist nicht bekannt. Was ist zuerst richtig?',
            zh: '有一个点远离其他点，原因不明。首先应该怎么做？',
            en: 'One point lies far from the others. No cause is known. What is the right thing to do first?'
          },
          options: [
            { de: 'den Punkt löschen', zh: '删掉这个点', en: 'delete the point' },
            { de: 'ihn an die Gerade heranrücken', zh: '把它挪到直线附近', en: 'move it closer to the line' },
            { de: 'diese Messung wiederholen', zh: '重新测这一次', en: 'repeat this measurement' }
          ],
          answer: 2,
          explain: {
            de: 'Vielleicht war es ein Fehler, vielleicht passiert dort wirklich etwas Neues. Das zeigt nur eine neue Messung.',
            zh: '也许是出错，也许那里真有新情况。只有重新测量才知道。',
            en: 'Perhaps it was a mistake, perhaps something new really happens there. Only a new measurement shows this.'
          }
        }
      ]
    }
  ]
});
