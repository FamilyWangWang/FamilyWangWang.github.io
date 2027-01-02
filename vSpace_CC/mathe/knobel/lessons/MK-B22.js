/* MK-B22 · Drei Häuser: Wasser, Strom und Gas / 三座房子：水、电和气 / Three houses: water, power and gas */
Lab.lesson({
  id: 'MK-B22',
  requires: [{ src: 'sims/leitung3d.js', module: true }],
  sim: () => Sims.leitung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'plan' },
      text: {
        de: 'Drei Häuser brauchen **Wasser**, **Strom** und **Gas**. Jedes Haus soll mit jedem der drei Werke verbunden werden. Das sind 3 · 3 = **9** Leitungen.\n\nDie Leitungen dürfen sich **nicht kreuzen** und durch kein Gebäude laufen.\n\nTippe ein Haus an und dann ein Werk. Für Umwege tippst du dazwischen Felder an.',
        zh: '三座房子都需要**水**、**电**和**气**。每座房子都要和三个工厂相连，共 3 × 3 = **9** 条管线。\n\n管线**不能交叉**，也不能穿过建筑。\n\n先点一座房子，再点一个工厂。要绕路，就在中间点几个格子。',
        en: 'Three houses need **water**, **power** and **gas**. Every house is to be connected to each of the three works. That makes 3 · 3 = **9** pipes.\n\nThe pipes must **not cross** and must not run through a building.\n\nTap a house and then a works. For detours tap plots in between.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'plan', reset: true },
      text: {
        de: 'Lege mindestens **sieben** Leitungen ohne Kreuzung. Eine fertige Leitung verschwindet, wenn du sie antippst.',
        zh: '至少铺好**七条**不交叉的管线。点一下已铺好的管线，它就会消失。',
        en: 'Lay at least **seven** pipes without a crossing. A finished pipe disappears if you tap it.'
      },
      goal: s => s.seen.some(x => x.startsWith('n:') && +x.slice(2) >= 7),
      done: {
        de: 'Sieben gehen gut, mit Geschick sogar **acht**. Die neunte ist das Problem: Immer ist ein Gebäude eingeschlossen.',
        zh: '七条不难，巧妙一点甚至可以铺**八条**。问题出在第九条：总有一座建筑被围住。',
        en: 'Seven work well, with skill even **eight**. The ninth is the problem: some building is always shut in.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plan', hide: true, locked: ['tap', 'zurueck', 'neu'] },
      text: { de: 'Gehen alle **neun** Leitungen ohne Kreuzung?', zh: '**九条**管线能全部不交叉吗？', en: 'Can all **nine** pipes be laid without a crossing?' },
      options: [
        { de: 'Ja, man muss nur weit genug außen herumgehen.', zh: '能，只要绕得够远。', en: 'Yes, you only have to go round far enough outside.' },
        { de: 'Ja, wenn die Häuser anders stehen.', zh: '能，把房子换个位置就行。', en: 'Yes, if the houses stand differently.' },
        { de: 'Nein, das ist auf einer Ebene unmöglich.', zh: '不能，在平面上不可能。', en: 'No, on a flat plane that is impossible.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'ring' },
      text: {
        de: '**So beweist man es.** Sechs der neun Leitungen bilden einen geschlossenen Ring: Haus 1 – Wasser – Haus 2 – Strom – Haus 3 – Gas – Haus 1.\n\nWie auch immer man ihn zeichnet: Ohne Kreuzung teilt er die Ebene in ein **Innen** und ein **Außen**. Es fehlen noch drei Leitungen. Jede verbindet zwei Gebäude, die sich im Ring **gegenüberliegen**.',
        zh: '**证明是这样的。** 九条管线中有六条连成一个闭合的环：房子 1 – 水 – 房子 2 – 电 – 房子 3 – 气 – 房子 1。\n\n不管怎么画，只要不交叉，它就把平面分成**里面**和**外面**。还缺三条管线，每条连接环上**相对**的两座建筑。',
        en: '**This is how to prove it.** Six of the nine pipes form a closed ring: house 1 – water – house 2 – power – house 3 – gas – house 1.\n\nHowever you draw it: without a crossing it divides the plane into an **inside** and an **outside**. Three pipes are still missing. Each joins two buildings that are **opposite** each other in the ring.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ring', reset: true },
      text: {
        de: 'Lege alle drei fehlenden Leitungen innen oder außen, **ohne Brücke**. Schaffst du es mit nur **einer** Kreuzung?',
        zh: '把缺少的三条管线都铺在里面或外面，**不架桥**。你能做到只有**一处**交叉吗？',
        en: 'Lay all three missing pipes inside or outside, **without a bridge**. Can you manage with only **one** crossing?'
      },
      goal: s => s.seen.includes('k:1:0'),
      done: {
        de: 'Zwei Leitungen auf derselben Seite kreuzen sich **immer**: Die erste trennt die beiden Enden der zweiten.\n\nInnen ist also Platz für höchstens eine, außen auch. Die dritte ist **eine zu viel**. Hier hilft wieder das Schubfachprinzip: drei Leitungen, aber nur zwei Seiten.',
        zh: '同一侧的两条管线**总会**交叉：第一条把第二条的两端隔开了。\n\n所以里面最多容得下一条，外面也最多一条。第三条就**多出来了**。这里又用到抽屉原理：三条管线，只有两侧。',
        en: 'Two pipes on the same side **always** cross: the first one separates the two ends of the second.\n\nSo inside there is room for at most one, outside as well. The third is **one too many**. Here the pigeonhole principle helps again: three pipes but only two sides.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ring', a: 'i', b: 'a', c: 'i', reset: true },
      text: {
        de: 'In Wirklichkeit gibt es eine dritte Dimension. Löse das Problem mit **einer Brücke** und ohne Kreuzung.',
        zh: '现实中还有第三维。用**一座桥**解决问题，不留交叉。',
        en: 'In reality there is a third dimension. Solve the problem with **one bridge** and without a crossing.'
      },
      goal: s => s.seen.includes('k:0:1'),
      done: {
        de: 'Eine innen, eine außen, eine darüber. Genauso arbeiten Leiterplatten: Kann man Leiterbahnen nicht kreuzungsfrei legen, nimmt man eine **zweite Schicht**.',
        zh: '一条在里面，一条在外面，一条架在上面。电路板也是这样：如果线路无法不交叉地铺开，就再加**一层**。',
        en: 'One inside, one outside, one above. Printed circuit boards work in the same way: if tracks cannot be laid without crossings, a **second layer** is used.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ring', a: 'i', b: 'a', c: 'b' },
      text: {
        de: '**Merke dir zwei Dinge:**\n\n1. Viele gescheiterte Versuche sind **kein** Beweis. Erst das Argument mit innen und außen gilt für jede denkbare Zeichnung.\n2. Die Form spielt keine Rolle. Es kommt nur darauf an, **was mit was verbunden** ist. So ein Netz heißt *planar*, wenn man es ohne Kreuzung zeichnen kann. Unseres ist es nicht.',
        zh: '**记住两点：**\n\n1. 失败很多次**不是**证明。只有“里面和外面”的论证才适用于任何画法。\n2. 形状无关紧要，只看**谁与谁相连**。能画得没有交叉的网络叫做*平面图*，我们这个不是。',
        en: '**Remember two things:**\n\n1. Many failed attempts are **not** a proof. Only the argument with inside and outside holds for every conceivable drawing.\n2. The shape does not matter. The only thing that counts is **what is joined to what**. Such a network is called *planar* if it can be drawn without a crossing. Ours is not.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '**Zwei** Häuser sollen mit drei Werken verbunden werden. Geht das ohne Kreuzung?',
            zh: '**两座**房子要与三个工厂相连。能不交叉吗？',
            en: '**Two** houses are to be connected to three works. Does that work without a crossing?'
          },
          options: [{ de: 'nein', zh: '不能', en: 'no' }, { de: 'nur mit einer Brücke', zh: '只有架桥才行', en: 'only with a bridge' }, { de: 'ja', zh: '能', en: 'yes' }],
          answer: 2,
          explain: {
            de: 'Stell die Werke in eine Reihe, ein Haus darüber und eines darunter. Alle sechs Leitungen laufen dann frei.',
            zh: '把工厂排成一行，一座房子在上，一座在下，六条管线就互不妨碍。',
            en: 'Put the works in a row, one house above and one below. Then all six pipes run freely.'
          }
        },
        {
          q: {
            de: 'Warum kreuzen sich zwei der fehlenden Leitungen, wenn beide **innen** liegen?',
            zh: '缺少的管线中，为什么有两条都在**里面**时就会交叉？',
            en: 'Why do two of the missing pipes cross if both lie **inside**?'
          },
          options: [
            { de: 'weil der Ring zu klein ist', zh: '因为环太小', en: 'because the ring is too small' },
            { de: 'weil die erste die Enden der zweiten trennt', zh: '因为第一条把第二条的两端隔开了', en: 'because the first one separates the ends of the second' },
            { de: 'weil sie gleich lang sind', zh: '因为它们一样长', en: 'because they are equally long' }
          ],
          answer: 1,
          explain: {
            de: 'Die Enden wechseln sich am Ring ab. Egal wie krumm die Leitungen laufen, sie müssen sich treffen.',
            zh: '它们的端点在环上交替出现。不管怎么弯，它们都会相遇。',
            en: 'Their ends alternate along the ring. No matter how crooked the pipes run, they have to meet.'
          }
        },
        {
          q: {
            de: 'Jemand hat 200 Zeichnungen probiert, alle mit Kreuzung. Was ist damit **bewiesen**?',
            zh: '有人试了 200 种画法，都有交叉。这**证明**了什么？',
            en: 'Somebody has tried 200 drawings, all with a crossing. What is **proved** by this?'
          },
          options: [
            { de: 'dass es unmöglich ist', zh: '这不可能做到', en: 'that it is impossible' },
            { de: 'dass es mit 201 Versuchen klappt', zh: '第 201 次会成功', en: 'that it works with 201 attempts' },
            { de: 'nichts über die übrigen Zeichnungen', zh: '对其他画法什么也没证明', en: 'nothing about the remaining drawings' }
          ],
          answer: 2,
          explain: {
            de: 'Es gibt unendlich viele Zeichnungen. Man braucht einen Grund, der für alle gilt.',
            zh: '画法有无穷多种，需要一个对所有画法都成立的理由。',
            en: 'There are infinitely many drawings. You need a reason that holds for all.'
          }
        },
        {
          q: {
            de: 'Wie viele Kreuzungen braucht man auf der Ebene **mindestens** für alle neun Leitungen?',
            zh: '在平面上铺九条管线，**至少**有几处交叉？',
            en: 'How many crossings are needed **at least** on the plane for all nine pipes?'
          },
          options: [{ de: 'keine', zh: '没有', en: 'none' }, { de: 'eine', zh: '一处', en: 'one' }, { de: 'drei', zh: '三处', en: 'three' }],
          answer: 1,
          explain: {
            de: 'Null geht nicht, das haben wir bewiesen. Eine genügt, das hast du selbst gebaut.',
            zh: '零处不可能，已经证明。一处就够，你自己搭出来了。',
            en: 'Zero is impossible, we have proved that. One is enough, you have built it yourself.'
          }
        }
      ]
    }
  ]
});
