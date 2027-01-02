/* MK-B38 · Parallele und Winkelhalbierende: da steckt ein gleichschenkliges Dreieck / 平行线加角平分线：藏着一个等腰三角形 / Parallel and angle bisector: an isosceles triangle is hiding */
Lab.lesson({
  id: 'MK-B38',
  requires: [{ src: 'sims/parallel3d.js', module: true }],
  sim: () => Sims.parallel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gramm', ad: 6, w: 60 },
      text: {
        de: 'Ein Parallelogramm mit AB = 10. Die rote Linie **halbiert** den Winkel bei A und trifft die Seite DC in **E**.\n\nDie grünen Winkel sind alle gleich groß: zwei bei A, weil dort halbiert wird, und einer bei E.',
        zh: '平行四边形，AB = 10。红线**平分** A 处的角，交 DC 于 **E**。\n\n绿色的角都一样大：A 处两个，因为被平分；E 处一个。',
        en: 'A parallelogram with AB = 10. The red line **bisects** the angle at A and meets the side DC in **E**.\n\nThe green angles are all equal: two at A, because it is bisected there, and one at E.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gramm', ad: 4, w: 80, hide: true, locked: ['ad', 'w'] },
      text: { de: 'Jetzt ist AD = 4 und AB = 10. Wie lang ist DE?', zh: '现在 AD = 4，AB = 10。DE 多长？', en: 'Now AD = 4 and AB = 10. How long is DE?' },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }, { de: 'Das hängt vom Winkel bei A ab.', zh: '取决于 A 处的角。', en: 'That depends on the angle at A.' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gramm', ad: 4, w: 80, reset: true, locked: ['ad'] },
      text: { de: 'Ändere den Winkel bei A. Probiere **50°** und **120°**.', zh: '改变 A 处的角。试试 **50°** 和 **120°**。', en: 'Change the angle at A. Try **50°** and **120°**.' },
      goal: s => s.seen.includes('p:4:50') && s.seen.includes('p:4:120'),
      done: {
        de: 'DE bleibt 4. Der Grund in drei Schritten:\n\n1. Die Linie halbiert: Winkel DAE = Winkel EAB.\n2. DC ist parallel zu AB, also Winkel EAB = Winkel DEA (Wechselwinkel).\n3. Im Dreieck AED sind zwei Winkel gleich, also **AD = DE**.',
        zh: 'DE 总是 4。分三步说明：\n\n1. 平分：角 DAE = 角 EAB。\n2. DC 平行于 AB，所以角 EAB = 角 DEA（内错角）。\n3. 三角形 AED 有两个角相等，所以 **AD = DE**。',
        en: 'DE stays 4. The reason in three steps:\n\n1. The line bisects: angle DAE = angle EAB.\n2. DC is parallel to AB, so angle EAB = angle DEA (alternate angles).\n3. In the triangle AED two angles are equal, so **AD = DE**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'gramm', ad: 8, w: 70, reset: true },
      text: { de: 'Für welche Länge AD ist E genau die **Mitte** von DC?', zh: 'AD 为多长时，E 正好是 DC 的**中点**？', en: 'For which length AD is E exactly the **midpoint** of DC?' },
      goal: s => s.seen.some(x => x.startsWith('p:5:')),
      done: {
        de: 'Bei AD = **5**, denn dann ist DE = 5 und EC = 10 − 5.\n\nSo sehen viele Aufgaben aus: Erst das gleichschenklige Dreieck finden, dann nur noch Längen abziehen.',
        zh: 'AD = **5**，因为这时 DE = 5，EC = 10 − 5。\n\n许多题都是这样：先找出等腰三角形，剩下的只是长度相减。',
        en: 'At AD = **5**, because then DE = 5 and EC = 10 − 5.\n\nMany problems look like this: first find the isosceles triangle, then only subtract lengths.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ecken', ab: 8, ac: 7, bc: 9 },
      text: {
        de: 'Derselbe Gedanke zweimal in einem Dreieck. Die roten Linien halbieren die Winkel bei **B** und **C** und treffen sich in I. Durch I läuft eine **Parallele zu BC**.\n\nSie schneidet AB in D und AC in E. Siehst du die zwei gleichschenkligen Dreiecke?',
        zh: '同样的想法在一个三角形里用两次。红线平分 **B** 和 **C** 处的角，交于 I。过 I 作 **BC 的平行线**。\n\n它交 AB 于 D，交 AC 于 E。看出那两个等腰三角形了吗？',
        en: 'The same idea twice in one triangle. The red lines bisect the angles at **B** and **C** and meet in I. Through I runs a **parallel to BC**.\n\nIt cuts AB in D and AC in E. Do you see the two isosceles triangles?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ecken', ab: 8, ac: 7, bc: 9, hide: true, locked: ['ab', 'ac', 'bc'] },
      text: {
        de: 'AB = 8, AC = 7 und BC = 9. Wie groß ist der **Umfang** des kleinen Dreiecks ADE?',
        zh: 'AB = 8，AC = 7，BC = 9。小三角形 ADE 的**周长**是多少？',
        en: 'AB = 8, AC = 7 and BC = 9. What is the **perimeter** of the small triangle ADE?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '16', zh: '16', en: '16' }, { de: '15', zh: '15', en: '15' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ecken', ab: 8, ac: 7, bc: 9, reset: true, locked: ['ab', 'ac'] },
      text: {
        de: 'Ändere jetzt nur **BC**. Vergleiche **BC = 6** und **BC = 11**.',
        zh: '现在只改变 **BC**。比较 **BC = 6** 和 **BC = 11**。',
        en: 'Now change only **BC**. Compare **BC = 6** and **BC = 11**.'
      },
      goal: s => s.seen.includes('i:8:7:6') && s.seen.includes('i:8:7:11'),
      done: {
        de: 'Der Umfang bleibt **15**, gleich wie lang BC ist.\n\nDenn DI = DB und EI = EC. Der Weg A → D → I → E → A ist also so lang wie A → B und C → A zusammen: **AB + AC**.',
        zh: '周长总是 **15**，与 BC 的长度无关。\n\n因为 DI = DB，EI = EC。所以 A → D → I → E → A 这条路与 A → B 加 C → A 一样长：**AB + AC**。',
        en: 'The perimeter stays **15**, however long BC is.\n\nFor DI = DB and EI = EC. So the way A → D → I → E → A is as long as A → B and C → A together: **AB + AC**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gramm', ad: 6, w: 60 },
      text: {
        de: '**Merke als Warnsignal:** Kommen in einer Aufgabe eine **Parallele** und eine **Winkelhalbierende** vor, dann suche sofort das gleichschenklige Dreieck.\n\nEs geht auch umgekehrt: Aus zwei der drei Aussagen „parallel“, „halbiert“, „gleich lang“ folgt die dritte.',
        zh: '**记住这个信号：**题目里同时出现**平行线**和**角平分线**，就马上去找等腰三角形。\n\n反过来也行：“平行”“平分”“等长”三句话里，有两句成立，第三句就成立。',
        en: '**Remember as a signal:** if a **parallel** and an **angle bisector** occur in a problem, look for the isosceles triangle at once.\n\nIt also works the other way round: from two of the three statements “parallel”, “bisects”, “equally long” the third follows.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Parallelogramm mit AB = 14 und AD = 9. Die Winkelhalbierende bei A trifft DC in E. Wie lang ist EC?',
            zh: '平行四边形 AB = 14，AD = 9。A 处的角平分线交 DC 于 E。EC 多长？',
            en: 'Parallelogram with AB = 14 and AD = 9. The angle bisector at A meets DC in E. How long is EC?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '7', zh: '7', en: '7' }, { de: '9', zh: '9', en: '9' }],
          answer: 0,
          explain: { de: 'DE = AD = 9, und 14 − 9 = 5.', zh: 'DE = AD = 9，14 − 9 = 5。', en: 'DE = AD = 9, and 14 − 9 = 5.' }
        },
        {
          q: {
            de: 'Im Parallelogramm ist AB = 10 und AD = 6. Die Winkelhalbierenden bei A und bei B treffen DC in E und F. Wie weit sind E und F voneinander entfernt?',
            zh: '平行四边形 AB = 10，AD = 6。A 和 B 处的角平分线交 DC 于 E、F。E 和 F 相距多远？',
            en: 'In the parallelogram AB = 10 and AD = 6. The bisectors at A and at B meet DC in E and F. How far apart are E and F?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '2', zh: '2', en: '2' }, { de: '0', zh: '0', en: '0' }],
          answer: 1,
          explain: {
            de: 'E liegt 6 von D entfernt, F liegt 6 von C, also 4 von D entfernt.',
            zh: 'E 离 D 为 6；F 离 C 为 6，即离 D 为 4。',
            en: 'E is 6 away from D, F is 6 away from C, so 4 away from D.'
          }
        },
        {
          q: {
            de: 'Welcher Satz verbindet im Beweis den Winkel bei A mit dem Winkel bei E?',
            zh: '证明中，用哪条性质把 A 处的角和 E 处的角联系起来？',
            en: 'Which fact connects the angle at A with the angle at E in the proof?'
          },
          options: [
            { de: 'die Winkelsumme im Dreieck', zh: '三角形内角和', en: 'the angle sum in the triangle' },
            { de: 'der Satz des Thales', zh: '泰勒斯定理', en: 'the theorem of Thales' },
            { de: 'Wechselwinkel an Parallelen sind gleich', zh: '平行线的内错角相等', en: 'alternate angles at parallels are equal' }
          ],
          answer: 2,
          explain: { de: 'AE schneidet die beiden Parallelen AB und DC.', zh: 'AE 与平行线 AB、DC 相交。', en: 'AE crosses the two parallels AB and DC.' }
        },
        {
          q: {
            de: 'In einem Dreieck ist AB = 9, AC = 5. Die Parallele zu BC durch den Schnittpunkt der Winkelhalbierenden schneidet AB in D und AC in E. Wie groß ist der Umfang von ADE?',
            zh: '三角形 AB = 9，AC = 5。过角平分线交点作 BC 的平行线，交 AB 于 D、AC 于 E。ADE 的周长是多少？',
            en: 'In a triangle AB = 9 and AC = 5. The parallel to BC through the intersection of the angle bisectors cuts AB in D and AC in E. What is the perimeter of ADE?'
          },
          options: [{ de: 'Man muss BC kennen.', zh: '必须知道 BC。', en: 'You must know BC.' }, { de: '14', zh: '14', en: '14' }, { de: '7', zh: '7', en: '7' }],
          answer: 1,
          explain: { de: 'Immer AB + AC.', zh: '总是 AB + AC。', en: 'Always AB + AC.' }
        }
      ]
    }
  ]
});
