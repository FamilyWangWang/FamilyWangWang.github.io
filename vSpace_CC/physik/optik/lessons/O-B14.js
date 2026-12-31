/* O-B14 · Regenbogen aus der Wasserwanne / 用一盒水做出彩虹 / A rainbow from a water box */
Lab.lesson({
  id: 'O-B14',
  requires: [{ src: 'sims/wasserprisma3d.js', module: true }],
  sim: () => Sims.wasserprisma3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'spiegel', b: 20, locked: ['b'] },
      text: {
        de: 'Ein Prisma aus Glas zerlegt weißes Licht in Farben. Es geht auch mit **Wasser und einem Spiegel**. Sonnenlicht fällt in eine Wanne, trifft unter Wasser auf einen geneigten Spiegel, kommt wieder heraus und trifft ein weißes Blatt.\n\nWir nehmen einen schmalen Lichtstrahl, der unter **60° zum Lot** einfällt. Die Sonne steht dann 30° hoch. Der Farbfächer im 3D-Bild ist zur Deutlichkeit **sechsmal zu breit** gezeichnet. Das untere Bild und die Zahlen sind richtig.',
        zh: '玻璃棱镜能把白光分成各种颜色。用**水和一面镜子**也可以。阳光射进水箱，照到水下倾斜的镜子，再从水里出来，落在白纸上。\n\n我们用一束很窄的光，与法线成 **60°** 入射，这时太阳高 30°。为了看得清楚，3D 图中的彩色光扇画得**宽了六倍**。下面的图和数字是正确的。',
        en: 'A glass prism splits white light into colours. It also works with **water and a mirror**. Sunlight falls into a box, hits a tilted mirror under water, comes out again and falls on a white sheet.\n\nWe take a narrow beam of light arriving at **60° to the normal**. The Sun then stands 30° high. For clarity the fan of colours in the 3D picture is drawn **six times too wide**. The lower picture and the numbers are correct.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spiegel', b: 0, hide: true, locked: ['b'] },
      text: {
        de: 'Der Spiegel liegt jetzt **ganz flach** auf dem Boden der Wanne, parallel zur Wasseroberfläche. Was siehst du von dem schmalen Strahl auf einem weit entfernten Blatt?',
        zh: '现在镜子**平放**在水箱底部，与水面平行。这束窄光在很远的白纸上形成什么？',
        en: 'The mirror now lies **completely flat** on the bottom of the box, parallel to the water surface. What do you see of the narrow beam on a sheet far away?'
      },
      options: [
        { de: 'ein breites Farbband', zh: '一条宽彩带', en: 'a wide band of colours' },
        { de: 'einen weißen Fleck', zh: '一个白色光斑', en: 'a white spot' },
        { de: 'nichts, das Licht bleibt im Wasser', zh: '什么也没有，光留在水里', en: 'nothing, the light stays in the water' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'spiegel', b: 20, reset: true },
      text: {
        de: 'Stelle den Spiegel erst **flach** (0°), dann auf **30°**. Beobachte den Fleck auf dem Blatt.',
        zh: '先把镜子放**平**（0°），再调到 **30°**。观察纸上的光斑。',
        en: 'Set the mirror **flat** (0°) first, then to **30°**. Watch the spot on the sheet.'
      },
      goal: s => s.seen.includes('b:0') && s.seen.includes('b:30'),
      done: {
        de: 'Beim Eintritt fächert das Wasser die Farben auf. Liegt der Spiegel flach, macht der Austritt das **genau rückgängig**: Alle Farben laufen parallel weiter, und das Auge sieht Weiß. Ist er geneigt, treffen die Farben unter anderen Winkeln auf die Oberfläche und laufen auseinander.\n\nDas Wasser zwischen Oberfläche und Spiegel ist dann ein **Keil**, also ein Prisma.',
        zh: '光进入水中时，各种颜色就分开了。镜子放平时，出水时**正好还原**：各色光平行射出，眼睛看到的是白色。镜子倾斜时，各色光以不同的角度到达水面，就分散开了。\n\n这时，水面和镜子之间的水就是一个**楔形**，也就是棱镜。',
        en: 'On entering, the water spreads the colours. If the mirror lies flat, the exit **exactly undoes** this: all colours continue in parallel, and the eye sees white. If it is tilted, the colours hit the surface at different angles and spread apart.\n\nThe water between surface and mirror is then a **wedge**, that is a prism.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'blatt', L: 1, hide: true, locked: ['L'] },
      text: {
        de: 'Spiegel auf 30°. In 1 m Abstand ist das Farbband etwa 1,5 cm breit. Wie breit ist es in **4 m** Abstand?',
        zh: '镜子倾斜 30°。在 1 m 远处，彩带宽约 1.5 cm。在 **4 m** 远处有多宽？',
        en: 'Mirror at 30°. At a distance of 1 m the band of colours is about 1.5 cm wide. How wide is it at a distance of **4 m**?'
      },
      options: [
        { de: 'auch 1,5 cm', zh: '还是 1.5 cm', en: 'also 1.5 cm' },
        { de: 'etwa 3 cm', zh: '约 3 cm', en: 'about 3 cm' },
        { de: 'etwa 6 cm', zh: '约 6 cm', en: 'about 6 cm' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'blatt', L: 1, reset: true },
      text: {
        de: 'Entferne das Blatt, bis das Band mehr als **6 cm** breit ist.',
        zh: '把白纸移远，直到彩带宽度超过 **6 cm**。',
        en: 'Move the sheet away until the band is more than **6 cm** wide.'
      },
      goal: s => s.seen.includes('L:4'),
      done: {
        de: '4 m. Die Farben laufen geradlinig auseinander, mit einem festen Winkel von knapp 1°. Vierfacher Abstand gibt also die vierfache Breite.\n\nDafür wird das Bild **dunkler**, denn dasselbe Licht verteilt sich auf mehr Fläche. Am besten klappt es in einem abgedunkelten Zimmer.',
        zh: '4 m。各色光沿直线分开，夹角固定，不到 1°。所以距离四倍，宽度也是四倍。\n\n但图像会变**暗**，因为同样的光分散到更大的面积上。在较暗的房间里效果最好。',
        en: '4 m. The colours spread in straight lines at a fixed angle of just under 1°. So four times the distance gives four times the width.\n\nBut the picture gets **darker**, because the same light spreads over more area. It works best in a darkened room.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wasser', nass: 0, hide: true, locked: ['nass'] },
      text: {
        de: 'Der Spiegel bleibt auf 30°, aber du lässt das **Wasser ab**. Was erscheint auf dem Blatt?',
        zh: '镜子仍是 30°，但你把**水放掉**。白纸上出现什么？',
        en: 'The mirror stays at 30°, but you **drain the water**. What appears on the sheet?'
      },
      options: [
        { de: 'ein weißer Fleck', zh: '一个白色光斑', en: 'a white spot' },
        { de: 'dasselbe Farbband', zh: '同样的彩带', en: 'the same band of colours' },
        { de: 'ein schmaleres Farbband', zh: '一条更窄的彩带', en: 'a narrower band of colours' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'wasser', nass: 1, reset: true },
      text: { de: 'Vergleiche die Wanne mit und ohne Wasser.', zh: '比较有水和没有水的情况。', en: 'Compare the box with and without water.' },
      goal: s => s.seen.includes('n:0') && s.seen.includes('n:1'),
      done: {
        de: 'Ohne Wasser bleibt der Fleck weiß. Der Spiegel wirft alle Farben unter demselben Winkel zurück, er kann sie nicht trennen. Die Farben macht das **Wasser**, weil es Violett etwas stärker bricht als Rot.\n\nDer Spiegel hat nur eine Aufgabe: Er sorgt dafür, dass die Aufspaltung beim Austritt nicht wieder verschwindet.',
        zh: '没有水，光斑就是白色的。镜子以相同的角度反射所有颜色，不能把它们分开。产生颜色的是**水**，因为它对紫光的折射比对红光稍强。\n\n镜子只有一个任务：让分开的颜色在出水时不再合拢。',
        en: 'Without water the spot stays white. The mirror reflects all colours at the same angle, it cannot separate them. The colours are made by the **water**, because it refracts violet a little more strongly than red.\n\nThe mirror has only one task: it makes sure that the splitting does not disappear again on leaving.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'spiegel', b: 30 },
      text: {
        de: '**So baust du es nach:** Stelle eine flache Schale mit Wasser in die Sonne. Lehne einen kleinen Spiegel schräg hinein, sodass er unter Wasser liegt. Suche mit einem weißen Blatt den Fleck. Warte, bis das Wasser ruhig ist, denn jede Welle verwackelt die Farben.\n\n**Vorsicht:** Schau **nie** in die Sonne und auch nie in ihr Spiegelbild. Richte den Lichtfleck nicht auf andere Menschen.\n\n**Im Wettbewerb** zählt die Begründung: Zeichne den Strahl, markiere beide Brechungen und erkläre, warum der Spiegel geneigt sein muss.',
        zh: '**自己动手做：** 把一个装水的浅盘放在阳光下。斜着放进一面小镜子，让它没入水中。用白纸寻找光斑。等水面平静下来，因为每个波纹都会让颜色晃动。\n\n**注意：** **绝对不要**直视太阳，也不要看太阳在镜子里的像。不要把光斑照向别人。\n\n**在竞赛中**，重要的是说明理由：画出光线，标出两次折射，并解释为什么镜子必须倾斜。',
        en: '**How to build it:** put a flat dish of water in the sun. Lean a small mirror into it at a slant so that it lies under water. Look for the spot with a white sheet. Wait until the water is calm, because every ripple blurs the colours.\n\n**Careful:** **never** look into the Sun, nor at its mirror image. Do not point the spot of light at other people.\n\n**In a competition** the reasoning counts: draw the ray, mark both refractions and explain why the mirror must be tilted.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Farbe bricht Wasser am stärksten?', zh: '水对哪种颜色的光折射最强？', en: 'Which colour does water refract most strongly?' },
          options: [{ de: 'Rot', zh: '红色', en: 'red' }, { de: 'Violett', zh: '紫色', en: 'violet' }, { de: 'alle gleich', zh: '都一样', en: 'all the same' }],
          answer: 1,
          explain: { de: 'Die Brechzahl steigt von Rot zu Violett leicht an.', zh: '从红到紫，折射率略微增大。', en: 'The refractive index rises slightly from red to violet.' }
        },
        {
          q: {
            de: 'Warum macht eine ebene Fensterscheibe mit parallelen Flächen aus einem weißen Strahl kein auseinanderlaufendes Farbband?',
            zh: '为什么两面平行的平板玻璃窗，不会把白光变成散开的彩带？',
            en: 'Why does a flat window pane with parallel faces not turn a white beam into a spreading band of colours?'
          },
          options: [
            { de: 'Glas bricht alle Farben gleich.', zh: '玻璃对所有颜色折射相同。', en: 'Glass refracts all colours equally.' },
            { de: 'Das Glas ist zu dünn, um Licht zu brechen.', zh: '玻璃太薄，不能折射光。', en: 'The glass is too thin to refract light.' },
            {
              de: 'Beim Austritt wird die Aufspaltung der Richtungen wieder aufgehoben.',
              zh: '光射出时，方向上的分离又被抵消了。',
              en: 'On leaving, the splitting of directions is cancelled again.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Wie beim flachen Spiegel im Wasser: Alle Farben gehen parallel weiter.',
            zh: '和水中平放的镜子一样：各色光平行射出。',
            en: 'As with the flat mirror in water: all colours continue in parallel.'
          }
        },
        {
          q: {
            de: 'Das Farbband ist in 2 m Abstand 3 cm breit. Der Strahl ist sehr schmal. Wie breit ist es in 3 m Abstand?',
            zh: '光束很窄，在 2 m 远处彩带宽 3 cm。在 3 m 远处有多宽？',
            en: 'The band of colours is 3 cm wide at a distance of 2 m. The beam is very narrow. How wide is it at 3 m?'
          },
          options: [{ de: '4,5 cm', zh: '4.5 cm', en: '4.5 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }, { de: '6 cm', zh: '6 cm', en: '6 cm' }],
          answer: 0,
          explain: {
            de: 'Die Breite wächst im selben Maß wie der Abstand: 3 · 1,5 = 4,5.',
            zh: '宽度与距离成正比：3 × 1.5 = 4.5。',
            en: 'The width grows in proportion to the distance: 3 · 1.5 = 4.5.'
          }
        },
        {
          q: {
            de: 'Du bewegst das Wasser leicht. Was passiert mit dem Farbband auf dem Blatt?',
            zh: '你轻轻晃动水。纸上的彩带会怎样？',
            en: 'You move the water slightly. What happens to the band of colours on the sheet?'
          },
          options: [
            { de: 'Es bleibt ruhig.', zh: '一动不动。', en: 'It stays still.' },
            { de: 'Es wackelt und verschwimmt.', zh: '晃动并变得模糊。', en: 'It wobbles and blurs.' },
            { de: 'Es wird schärfer.', zh: '变得更清晰。', en: 'It gets sharper.' }
          ],
          answer: 1,
          explain: {
            de: 'Die Oberfläche ist eine Seite des Prismas. Kippt sie, ändert sich der Winkel.',
            zh: '水面是棱镜的一个面。它一倾斜，角度就变了。',
            en: 'The surface is one side of the prism. If it tilts, the angle changes.'
          }
        }
      ]
    }
  ]
});
