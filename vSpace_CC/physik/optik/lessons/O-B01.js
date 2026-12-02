/* O-B01 · Kernschatten, Halbschatten, Finsternisse / 本影、半影与日食月食 / Umbra, penumbra and eclipses */
(function () {
  // Simple sketches (not to scale): Sun – Earth – Moon
  const sketch = (moonX, label) => `<div class="ecl-fig"><svg viewBox="0 0 420 150" role="img" aria-label="${label}">
    <circle cx="40" cy="75" r="34" fill="#f6c445"/>
    <polygon points="40,41 ${moonX < 250 ? '410,58 410,92' : '410,40 410,110'} 40,109" fill="rgba(246,196,69,.32)"/>
    ${moonX < 250
      ? `<polygon points="${moonX},67 360,52 360,98 ${moonX},83" fill="rgba(0,0,0,.5)"/><polygon points="${moonX},67 312,75 ${moonX},83" fill="#000"/>
         <circle cx="${moonX}" cy="75" r="8" fill="#b9bec6"/><circle cx="330" cy="75" r="26" fill="#3d7fd1"/><text x="${moonX}" y="58" text-anchor="middle" class="ecl-t">☾</text><text x="330" y="125" text-anchor="middle" class="ecl-t">⊕</text>`
      : `<polygon points="250,49 410,30 410,120 250,101" fill="rgba(0,0,0,.5)"/><polygon points="250,49 410,62 410,88 250,101" fill="#000"/>
         <circle cx="250" cy="75" r="26" fill="#3d7fd1"/><circle cx="${moonX}" cy="75" r="8" fill="#9b3b2a"/><text x="250" y="125" text-anchor="middle" class="ecl-t">⊕</text><text x="${moonX}" y="58" text-anchor="middle" class="ecl-t">☾</text>`}
  </svg></div>`;
  const SOLAR = sketch(205, 'Sonnenfinsternis');
  const LUNAR = sketch(370, 'Mondfinsternis');

  Lab.lesson({
    id: 'O-B01',
    requires: ['sims/shadow.js', { src: 'sims/shadow3d.js', module: true }],
    sim: () => Sims.shadow3d({ mode: 'shadow', lamps: 1, d: 60, sep: 10 }),
    steps: [
      {
        type: 'explain',
        sim: { lamps: 1, sep: 10, d: 60, on: true, records: [], locked: ['lamps', 'sep', 'd', 'on', 'record'] },
        text: {
          de: 'Mit **einer** kleinen Lampe wirft der Ball einen Schatten mit scharfem Rand. Was passiert, wenn eine **zweite Lampe** dazukommt?',
          zh: '只有**一盏**小灯时，球的影子边缘很清晰。如果再加**第二盏灯**，会怎样？',
          en: 'With **one** small lamp the ball casts a shadow with a sharp edge. What happens when a **second lamp** is added?'
        }
      },
      {
        type: 'predict',
        sim: { locked: ['lamps', 'sep', 'd', 'on', 'record'] },
        text: {
          de: 'Zwei Lampen stehen 10 cm nebeneinander. Was siehst du auf dem Schirm?',
          zh: '两盏灯并排放着，相距 10 cm。光屏上会看到什么？',
          en: 'Two lamps stand 10 cm apart, side by side. What do you see on the screen?'
        },
        options: [
          { de: 'Zwei Schatten, die sich überlappen: in der Mitte ganz dunkel, außen nur grau', zh: '两个互相重叠的影子：中间全黑，外面只是灰色', en: 'Two overlapping shadows: completely dark in the middle, only grey at the sides' },
          { de: 'Einen einzigen, doppelt so dunklen Schatten', zh: '一个影子，黑两倍', en: 'One single shadow, twice as dark' },
          { de: 'Gar keinen Schatten mehr', zh: '完全没有影子了', en: 'No shadow at all any more' }
        ],
        answer: 0
      },
      {
        type: 'explain',
        sim: { lamps: 2, locked: ['lamps', 'sep', 'd', 'on', 'record'] },
        text: {
          de: 'Jede Lampe erzeugt ihren eigenen Schatten. Wo sich beide überlappen, kommt **von keiner Lampe** Licht an: Das ist der [[kernschatten]] (ganz dunkel).\n\nWo nur **eine** Lampe abgedeckt ist, kommt noch Licht von der anderen: Das ist der [[halbschatten]] (grau).\n\nIn der Ansicht von oben siehst du die beiden Schattenräume und ihre Randstrahlen.',
          zh: '每盏灯都会产生自己的影子。两个影子重叠的地方，**哪盏灯的光都照不到**：这是[[kernschatten]]（全黑）。\n\n只挡住**一盏**灯的地方，还有另一盏灯的光：这是[[halbschatten]]（灰色）。\n\n俯视图里能看到两个阴影区和它们的边缘光线。',
          en: 'Each lamp makes its own shadow. Where the two overlap, light arrives from **neither lamp**: that is the [[kernschatten]] (completely dark).\n\nWhere only **one** lamp is blocked, light still comes from the other: that is the [[halbschatten]] (grey).\n\nThe view from above shows both shadow regions and their edge rays.'
        }
      },
      {
        type: 'task',
        sim: { locked: ['lamps', 'd', 'on', 'record'] },
        text: {
          de: 'Schiebe die beiden Lampen weiter auseinander, bis der **Kernschatten verschwindet**.',
          zh: '把两盏灯拉得更开，直到**本影消失**。',
          en: 'Move the two lamps further apart until the **umbra disappears**.'
        },
        goal: s => s.lamps === 2 && s.res.umbra <= 0.05,
        done: {
          de: 'Ab etwa 16 cm Lampenabstand gibt es keinen Kernschatten mehr – nur noch zwei Halbschatten nebeneinander. Hinter dem Ball gibt es dann keine Stelle, die vor **beiden** Lampen versteckt ist.',
          zh: '两灯相距大约 16 cm 以上时，就没有本影了——只剩下两块并排的半影。这时球后面没有任何地方能同时躲开**两盏**灯。',
          en: 'From about 16 cm between the lamps there is no umbra any more – only two penumbras side by side. Behind the ball there is then no spot hidden from **both** lamps.'
        }
      },
      {
        type: 'task',
        sim: { sep: 24, locked: ['lamps', 'sep', 'on', 'record'] },
        text: {
          de: 'Die Lampen stehen jetzt 24 cm auseinander. Hol den **Kernschatten zurück** – nur indem du den Ball verschiebst.',
          zh: '现在两灯相距 24 cm。只移动球，把**本影找回来**。',
          en: 'The lamps are now 24 cm apart. Bring **the umbra back** – only by moving the ball.'
        },
        goal: s => s.sep === 24 && s.res.umbra > 0.5,
        done: {
          de: 'Der Ball muss **nah an den Schirm** (weiter als 80 cm von den Lampen). Dann ist der Schirm im Kernschattenraum hinter dem Ball. Halte deine Hand unter einer Deckenlampe mit mehreren Birnen: Nah am Tisch hat ihr Schatten einen dunklen Kern, weiter oben wird er immer verschwommener.',
          zh: '球要靠近**光屏**（离灯 80 cm 以上）。这时光屏处在球后面的本影区里。把手放在有好几个灯泡的吊灯下：手贴近桌面时影子有黑色的核心，手抬得越高，影子就越模糊。',
          en: 'The ball has to go **close to the screen** (more than 80 cm from the lamps). Then the screen lies in the umbra region behind the ball. Hold your hand under a ceiling lamp with several bulbs: close to the table its shadow has a dark core, higher up it gets more and more blurred.'
        }
      },
      {
        type: 'explain',
        sim: { locked: [] },
        text: {
          de: '**Große Lichtquellen**\n\nEine große Lichtquelle (eine Leuchtstoffröhre, ein Fenster, die Sonne) ist wie **sehr viele Lampen nebeneinander**. Ihre Schatten haben darum einen weichen, verschwommenen Rand: Der Halbschatten wird nach außen immer heller.\n\nAuch Sonne, Erde und Mond werfen Kern- und Halbschatten – das sind die **Finsternisse**.',
          zh: '**大的光源**\n\n大光源（日光灯管、窗户、太阳）就像**许多盏灯并排放在一起**。所以它们投下的影子边缘柔和、模糊：半影越往外越亮。\n\n太阳、地球和月球也会形成本影和半影——这就是**日食和月食**。',
          en: '**Large light sources**\n\nA large light source (a fluorescent tube, a window, the Sun) is like **very many lamps side by side**. That is why its shadows have a soft, blurred edge: the penumbra gets brighter and brighter towards the outside.\n\nThe Sun, the Earth and the Moon also cast umbras and penumbras – these are the **eclipses**.'
        }
      },
      {
        type: 'explain',
        text: {
          de: '**[[sonnenfinsternis]]**: Der Mond steht genau zwischen Sonne und Erde. Wo sein **Kernschatten** die Erde trifft, ist die Sonne ganz verdeckt (totale Finsternis). Dieser Fleck ist höchstens etwa 270 km breit, meist deutlich schmaler. Im Halbschatten sieht man eine teilweise verdeckte Sonne.\n\n' + SOLAR + '\n\n' +
            '**[[mondfinsternis]]**: Die Erde steht zwischen Sonne und Mond. Der Mond wandert durch den **Kernschatten der Erde**. Er wird dunkel und leuchtet rötlich, weil die Erdatmosphäre etwas rotes Licht in den Schatten lenkt. Das kann man von der ganzen Nachtseite der Erde aus sehen.\n\n' + LUNAR + '\n\n' +
            '<div class="ecl-note">Skizzen nicht maßstabsgetreu.</div>',
          zh: '**[[sonnenfinsternis]]**：月球正好位于太阳和地球之间。月球的**本影**落到地球上的地方，太阳被完全挡住（日全食）。这块区域最宽也只有大约 270 km，通常要窄得多。在半影里看到的是被挡住一部分的太阳（日偏食）。\n\n' + SOLAR + '\n\n' +
            '**[[mondfinsternis]]**：地球位于太阳和月球之间，月球进入**地球的本影**。月亮变暗，并呈现红色，因为地球大气把少量红光折射进了影子里。地球上所有处在夜晚的地方都能看到月食。\n\n' + LUNAR + '\n\n' +
            '<div class="ecl-note">示意图未按比例绘制。</div>',
          en: '**[[sonnenfinsternis]]**: the Moon is exactly between the Sun and the Earth. Where its **umbra** hits the Earth, the Sun is completely covered (total eclipse). This spot is at most about 270 km wide, usually much narrower. In the penumbra you see a partly covered Sun.\n\n' + SOLAR + '\n\n' +
            '**[[mondfinsternis]]**: the Earth is between the Sun and the Moon. The Moon passes through the **Earth\'s umbra**. It goes dark and glows reddish, because the Earth\'s atmosphere bends some red light into the shadow. It can be seen from the whole night side of the Earth.\n\n' + LUNAR + '\n\n' +
            '<div class="ecl-note">Sketches not to scale.</div>'
        }
      },
      {
        type: 'quiz',
        questions: [
          {
            q: { de: 'Was ist der Kernschatten?', zh: '什么是本影？', en: 'What is the umbra?' },
            options: [{ de: 'Der Bereich, in den von keiner Lichtquelle Licht fällt', zh: '任何光源的光都照不到的区域', en: 'The region that receives light from no light source' }, { de: 'Der Bereich, in den von einer Lichtquelle Licht fällt', zh: '只有一个光源能照到的区域', en: 'The region that receives light from one light source' }, { de: 'Der Schatten in der Mitte eines Gegenstands', zh: '物体中间部分的影子', en: 'The shadow in the middle of an object' }],
            answer: 0,
            explain: { de: 'In den Kernschatten fällt von keiner der Lichtquellen Licht – er ist ganz dunkel. In den Halbschatten fällt Licht von einem Teil der Quellen.', zh: '本影区里，任何一个光源的光都照不到——它是全黑的。半影区里能照到一部分光源的光。', en: 'No light from any of the light sources reaches the umbra – it is completely dark. The penumbra receives light from some of the sources.' }
          },
          {
            q: { de: 'Bei einer Mondfinsternis steht …', zh: '发生月食时……', en: 'During a lunar eclipse …' },
            options: [{ de: '… die Erde zwischen Sonne und Mond.', zh: '……地球在太阳和月球之间。', en: '… the Earth is between the Sun and the Moon.' }, { de: '… der Mond zwischen Sonne und Erde.', zh: '……月球在太阳和地球之间。', en: '… the Moon is between the Sun and the Earth.' }, { de: '… die Sonne zwischen Erde und Mond.', zh: '……太阳在地球和月球之间。', en: '… the Sun is between the Earth and the Moon.' }],
            answer: 0,
            explain: { de: 'Bei einer Mondfinsternis wandert der Mond durch den Schatten der Erde. Dazu muss die Erde zwischen Sonne und Mond stehen. Steht der Mond zwischen Sonne und Erde, gibt es eine Sonnenfinsternis.', zh: '月食时，月亮穿过地球的影子。为此地球必须位于太阳和月亮之间。如果月亮位于太阳和地球之间，就是日食。', en: 'In a lunar eclipse the Moon moves through the Earth\'s shadow. For that the Earth must be between the Sun and the Moon. If the Moon is between the Sun and the Earth, there is a solar eclipse.' }
          },
          {
            q: { de: 'Warum sieht man eine totale Sonnenfinsternis nur in einem schmalen Streifen auf der Erde?', zh: '为什么日全食只在地球上很窄的一条带里才能看到？', en: 'Why is a total solar eclipse only visible in a narrow strip on the Earth?' },
            options: [{ de: 'Weil nur der kleine Kernschatten des Mondes die Erde trifft', zh: '因为只有月球小小的本影落到了地球上', en: 'Because only the Moon\'s small umbra reaches the Earth' }, { de: 'Weil die Sonne nur dort scheint', zh: '因为太阳只照那里', en: 'Because the Sun only shines there' }, { de: 'Weil dort die Wolken fehlen', zh: '因为那里没有云', en: 'Because there are no clouds there' }],
            answer: 0,
            explain: { de: 'Total ist die Finsternis nur im Kernschatten des Mondes. Der Mond ist viel kleiner als die Sonne, darum ist sein Kernschatten auf der Erde nur ein kleiner Fleck (höchstens rund 270 km breit). Er wandert über die Erde und bildet einen schmalen Streifen. Ringsum im Halbschatten ist die Finsternis nur partiell.', zh: '只有在月亮的本影里才是日全食。月亮比太阳小得多，所以它在地球上的本影只是一个小斑（宽度最多约 270 km）。这个斑在地球上移动，形成一条狭窄的带。周围的半影区里只能看到日偏食。', en: 'The eclipse is total only in the Moon\'s umbra. The Moon is much smaller than the Sun, so its umbra on the Earth is only a small spot (at most about 270 km wide). It moves across the Earth and forms a narrow strip. In the penumbra around it the eclipse is only partial.' }
          },
          {
            q: { de: 'Zwei Lampen beleuchten einen Ball. Wie bekommst du einen größeren Kernschatten auf dem Schirm?', zh: '两盏灯照着一个球。怎样让光屏上的本影变大？', en: 'Two lamps light up a ball. How do you get a larger umbra on the screen?' },
            options: [{ de: 'Lampen näher zusammenrücken', zh: '把两盏灯靠拢', en: 'Move the lamps closer together' }, { de: 'Lampen weiter auseinanderstellen', zh: '把两盏灯分得更开', en: 'Move the lamps further apart' }, { de: 'Eine dritte Lampe danebenstellen', zh: '旁边再放第三盏灯', en: 'Add a third lamp next to them' }],
            answer: 0,
            explain: { de: 'Der Kernschatten ist dort, wo die Schatten beider Lampen sich überlappen. Rücken die Lampen zusammen, decken sich die beiden Schatten besser – der Kernschatten wird größer. Eine dritte Lampe daneben würde ihn eher verkleinern.', zh: '本影是两盏灯的影子重叠的地方。两盏灯靠得越近，两个影子重合得越多——本影就越大。在旁边再放一盏灯反而会使本影变小。', en: 'The umbra is where the shadows of both lamps overlap. If the lamps move closer together, the two shadows overlap more – the umbra grows. A third lamp beside them would rather make it smaller.' }
          }
        ]
      }
    ]
  });
})();
