/* TM-B05 · Die Nähmaschine: der Trick mit der Schlinge / 缝纫机：线圈的窍门 / The sewing machine: the trick with the loop */
Lab.lesson({
  id: 'TM-B05',
  requires: [{ src: 'sims/naeh3d.js', module: true }],
  sim: () => Sims.naeh3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stich', p: 0, spule: 'voll', reset: true, locked: ['p', 'spule'] },
      text: {
        de: 'Nähst du mit der Hand, geht die ganze Nadel durch den Stoff und kommt von unten zurück. Eine Maschine kann das nicht: Ihre Nadel ist oben festgeschraubt und taucht nur kurz ein.\n\nDie Lösung: Das **Öhr sitzt vorn an der Spitze**, und unter dem Stoff wartet ein zweiter Faden auf einer kleinen **Spule**.',
        zh: '手工缝纫时，整根针穿过布，再从下面穿回来。机器做不到：它的针固定在上面，只能往下扎一小段。\n\n办法是：**针眼开在针尖上**，布下面还有第二根线，绕在一个小**梭芯**上。',
        en: 'When you sew by hand, the whole needle goes through the fabric and comes back from below. A machine cannot do this: its needle is fixed at the top and only dips in briefly.\n\nThe solution: the **eye sits at the tip**, and under the fabric a second thread is waiting on a small **bobbin**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stich', p: 0, spule: 'voll', reset: true, locked: ['spule'] },
      text: {
        de: 'Schiebe den Regler **langsam** von 0 bis 100 %. Verfolge die rote Schlinge unter dem Stoff. Drehe auch die Ansicht.',
        zh: '把滑块从 0 **慢慢**拖到 100 %。盯住布下面的红色线圈，也可以转动视角。',
        en: 'Move the slider **slowly** from 0 to 100 %. Follow the red loop under the fabric. Turn the view too.'
      },
      goal: s => s.seen.includes('p:100') && s.seen.some(x => /^p:(40|45|50|55|60)$/.test(x)),
      done: {
        de: 'Der **Greifer** fängt die Schlinge und führt sie einmal ganz um die Spule herum. Vorn an ihr vorbei läuft die eine Hälfte des Fadens, hinten die andere. Danach steckt der blaue Faden in der roten Schlinge, ohne dass die Spule je durch ein Loch musste!',
        zh: '**摆梭**钩住线圈，带着它绕整个梭芯一圈：线的一半从前面经过，另一半从后面经过。之后，蓝线就穿在红线圈里了，而梭芯根本不用钻过任何洞！',
        en: 'The **hook** catches the loop and leads it once right round the bobbin. One half of the thread passes in front of it, the other behind it. After that the blue thread is inside the red loop, without the bobbin ever having to go through a hole!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stich', p: 0, spule: 'leer', hide: true, locked: ['p', 'spule'] },
      text: {
        de: 'Beim Nähen ist die Spule unbemerkt **leer** geworden. Die Maschine läuft weiter. Was entsteht auf dem Stoff?',
        zh: '缝着缝着，梭芯的线不知不觉**用完了**。机器还在走。布上会是什么样？',
        en: 'While sewing, the bobbin has run **empty** unnoticed. The machine runs on. What appears on the fabric?'
      },
      options: [
        { de: 'eine normale Naht, nur aus einem Faden', zh: '正常的缝线，只是用一根线', en: 'a normal seam, only made of one thread' },
        { de: 'eine besonders feste Naht', zh: '特别牢的缝线', en: 'an especially firm seam' },
        { de: 'nur Löcher, der Oberfaden liegt lose darauf', zh: '只有针孔，面线松松地搭在上面', en: 'only holes, the upper thread lies loosely on top' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stich', p: 0, spule: 'leer', reset: true },
      text: {
        de: 'Nähe einen Stich mit **leerer** Spule bis 100 %. Dann zum Vergleich einen mit **voller**.',
        zh: '用**空**梭芯缝一针，拖到 100 %。再用**有线**的缝一针作对比。',
        en: 'Sew one stitch with an **empty** bobbin up to 100 %. Then one with a **full** one for comparison.'
      },
      goal: s => s.seen.includes('q:leer') && s.seen.includes('q:voll'),
      done: {
        de: 'Die Schlinge läuft um die leere Spule, findet nichts zum Festhalten und wird wieder nach oben gezogen. Erst **zwei** Fäden, die sich gegenseitig festhalten, ergeben eine Naht. Sie heißt Steppstich.',
        zh: '线圈绕过空梭芯，什么也没扣住，又被拉回上面。要有**两根**线互相扣住，才成缝线。这叫锁式线迹。',
        en: 'The loop runs round the empty bobbin, finds nothing to hold and is pulled up again. Only **two** threads holding each other make a seam. It is called a lockstitch.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spann', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Beide Fäden werden gebremst, damit sie straff sind. Nun ist der **Oberfaden viel zu fest** gespannt. Wo liegen die Stellen, an denen sich die Fäden kreuzen?',
        zh: '两根线都受到一定阻力，才能绷紧。现在**面线绷得太紧**。两根线交叉的地方会在哪里？',
        en: 'Both threads are braked so that they are taut. Now the **upper thread is much too tight**. Where are the places at which the threads cross?'
      },
      options: [
        { de: 'auf der Oberseite des Stoffs', zh: '布的上面', en: 'on the upper side of the fabric' },
        { de: 'mitten im Stoff', zh: '布的中间', en: 'in the middle of the fabric' },
        { de: 'auf der Unterseite des Stoffs', zh: '布的下面', en: 'on the underside of the fabric' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spann', t: 2, reset: true },
      text: {
        de: 'Der Stoff ist hier aufgeschnitten. Stelle den Oberfaden **viel zu fest**, **viel zu locker** und **richtig** ein.',
        zh: '这里把布剖开了。把面线调到**太紧**、**太松**和**正好**。',
        en: 'The fabric is cut open here. Set the upper thread **much too tight**, **much too loose** and **right**.'
      },
      goal: s => ['t:2', 't:-2', 't:0'].every(x => s.seen.includes(x)),
      done: {
        de: 'Der straffere Faden zieht den anderen zu sich herüber. Ist oben zu viel Spannung, erscheinen oben blaue Pünktchen; ist sie zu klein, unten rote. Der straffe Faden liegt dann fast gerade, und man kann ihn leicht herausziehen. Richtig ist die Naht, wenn die Kreuzung **im Stoff versteckt** ist.',
        zh: '绷得紧的线会把另一根拉过来。面线太紧，上面就露出蓝点；太松，下面就露出红点。绷紧的那根几乎是直的，很容易抽出来。交叉点**藏在布里**，缝线才对。',
        en: 'The tighter thread pulls the other one over to itself. If there is too much tension at the top, little blue dots appear on top; if it is too small, red ones below. The tight thread then lies almost straight, and it can easily be pulled out. The seam is right when the crossing is **hidden in the fabric**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stich', p: 55, spule: 'voll' },
      text: {
        de: 'In einer Haushaltsmaschine geschieht das alles bis zu 800-mal in der Minute. Nadel, Greifer, Fadenhebel und Transporteur hängen an **einer** Welle, damit jeder genau im richtigen Augenblick an der Reihe ist.\n\nSchon um 1850 setzte sich diese Erfindung durch. Vorher dauerte ein Herrenhemd von Hand mehr als einen ganzen Tag, mit der Maschine etwas über eine Stunde.',
        zh: '在家用缝纫机里，这一切每分钟发生多达 800 次。针、摆梭、挑线杆和送布牙都由**同一根**轴带动，各自正好在恰当的时刻动作。\n\n1850 年前后，这项发明就流行开来。以前手工缝一件男衬衫要一整天还多，用机器只要一个多小时。',
        en: 'In a household machine all this happens up to 800 times a minute. Needle, hook, take-up lever and feed dog are driven by **one** shaft, so that each has its turn at exactly the right moment.\n\nThis invention caught on around 1850. Before that a man’s shirt took more than a whole day by hand, with the machine a little over an hour.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf der **Unterseite** der Naht siehst du viele rote Schlaufen des Oberfadens. Was ist wohl falsch eingestellt?',
            zh: '缝线的**下面**露出许多红色面线的线圈。大概是什么没调好？',
            en: 'On the **underside** of the seam you see many red loops of the upper thread. What is probably set wrong?'
          },
          options: [
            { de: 'Der Oberfaden ist zu fest.', zh: '面线太紧。', en: 'The upper thread is too tight.' },
            { de: 'Der Oberfaden ist zu locker.', zh: '面线太松。', en: 'The upper thread is too loose.' },
            { de: 'Die Stiche sind zu lang.', zh: '针脚太长。', en: 'The stitches are too long.' }
          ],
          answer: 1,
          explain: { de: 'Der Unterfaden zieht ihn nach unten.', zh: '底线把它拉到了下面。', en: 'The lower thread pulls it down.' }
        },
        {
          q: { de: 'Warum muss die Spule mit dem Unterfaden klein sein?', zh: '绕底线的梭芯为什么要小？', en: 'Why does the bobbin with the lower thread have to be small?' },
          options: [
            { de: 'Damit sie leicht durch den Stoff passt.', zh: '为了能轻松穿过布料。', en: 'So that it fits easily through the fabric.' },
            { de: 'Weil man unten wenig Faden braucht.', zh: '因为下面用线少。', en: 'Because little thread is needed below.' },
            {
              de: 'Weil die Schlinge bei jedem Stich ganz um sie herum muss.',
              zh: '因为每一针，线圈都要绕过整个梭芯。',
              en: 'Because the loop has to go right round it with every stitch.'
            }
          ],
          answer: 2,
          explain: { de: 'Eine große Spule bräuchte eine riesige Schlinge.', zh: '梭芯大，线圈就得非常大。', en: 'A large bobbin would need a huge loop.' }
        },
        {
          q: { de: 'Wo sitzt das Öhr einer Nähmaschinennadel?', zh: '缝纫机针的针眼在哪里？', en: 'Where is the eye of a sewing machine needle?' },
          options: [
            { de: 'nahe der Spitze', zh: '靠近针尖', en: 'near the tip' },
            { de: 'am oberen Ende', zh: '在上端', en: 'at the upper end' },
            { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' }
          ],
          answer: 0,
          explain: {
            de: 'So bringt sie den Faden unter den Stoff, ohne ganz hindurchzugehen.',
            zh: '这样，针不必整根穿过，就能把线带到布下面。',
            en: 'So it brings the thread under the fabric without going all the way through.'
          }
        }
      ]
    }
  ]
});
