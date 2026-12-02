/* T-A01 · Stoffeigenschaften: die Dichte / 物质的性质：密度 / Properties of substances: density */
Lab.lesson({
  id: 'T-A01',
  requires: ['sims/density.js', { src: 'sims/density3d.js', module: true }],
  sim: () => Sims.density3d({ obj: 'al', objs: ['al', 'fe'] }),
  steps: [
    {
      type: 'explain',
      sim: { obj: 'al', objs: ['al', 'fe'], place: 'table', reset: true, locked: ['obj', 'move'] },
      text: {
        de: 'Woran erkennt man einen Stoff? An Farbe, Glanz, Geruch, Härte – und an Eigenschaften, die man messen kann. Eine davon ist die [[dichte]].\n\nVor dir liegen zwei Würfel mit genau 2 cm Kantenlänge, einer aus Aluminium, einer aus Eisen. Beide glänzen silbrig grau.',
        zh: '怎样辨认一种物质？看颜色、光泽、气味、硬度——还有可以测量的性质。其中之一就是[[dichte]]。\n\n你面前有两个棱长正好 2 cm 的正方体，一个是铝做的，一个是铁做的。两个都是银灰色、有金属光泽。',
        en: 'How do you recognise a substance? By colour, shine, smell, hardness – and by properties you can measure. One of them is [[dichte]].\n\nIn front of you are two cubes with exactly 2 cm edges, one of aluminium, one of iron. Both are shiny silvery grey.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Welcher der beiden gleich großen Würfel ist schwerer?',
        zh: '两个大小相同的正方体，哪个更重？',
        en: 'Which of the two cubes of the same size is heavier?'
      },
      options: [
        { de: 'der Aluminium-Würfel', zh: '铝块', en: 'the aluminium cube' },
        { de: 'der Eisen-Würfel', zh: '铁块', en: 'the iron cube' },
        { de: 'Beide sind gleich schwer, sie sind ja gleich groß.', zh: '一样重，因为它们一样大。', en: 'Both weigh the same, they are the same size.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Lege beide Würfel nacheinander auf die Waage.',
        zh: '把两个正方体依次放到天平上。',
        en: 'Put both cubes on the balance one after the other.'
      },
      goal: s => s.seen.includes('m|al') && s.seen.includes('m|fe'),
      done: {
        de: 'Aluminium 21,6 g, Eisen 63,0 g – fast dreimal so viel bei gleichem Volumen. Die Masse allein sagt wenig, solange man nicht weiß, wie groß ein Stück ist. Darum vergleicht man die Masse pro Volumen:\n\n<span class="formula">ρ = m : V</span>',
        zh: '铝 21.6 g，铁 63.0 g——体积相同，铁几乎是铝的三倍重。只看质量说明不了什么，除非知道物体有多大。所以要比较单位体积的质量：\n\n<span class="formula">ρ = m ÷ V</span>',
        en: 'Aluminium 21.6 g, iron 63.0 g – almost three times as much at the same volume. Mass alone says little as long as you do not know how big a piece is. So you compare the mass per volume:\n\n<span class="formula">ρ = m ÷ V</span>'
      }
    },
    {
      type: 'task',
      text: {
        de: 'Das Volumen misst man mit dem Messzylinder: Er enthält 50,0 mL Wasser; das Wasser steigt um das Volumen des eingetauchten Körpers (1 mL = 1 cm³). Tauche den Aluminium-Würfel ein.',
        zh: '体积用量筒测量：量筒里有 50.0 mL 水；放进物体后，水面上升的体积就是物体浸入部分的体积（1 mL = 1 cm³）。把铝块放进去。',
        en: 'The volume is measured with the measuring cylinder: it holds 50.0 mL of water; the water rises by the volume of the submerged object (1 mL = 1 cm³). Dip the aluminium cube in.'
      },
      goal: s => s.seen.includes('V|al'),
      done: {
        de: 'Der Wasserstand steigt auf 58,0 mL, also V = 8,0 cm³ – genau 2 cm · 2 cm · 2 cm. Dichte von Aluminium:\n\n<span class="formula">ρ = 21,6 g : 8,0 cm³ = 2,70 g/cm³</span>\n\nJedes Stück Aluminium, ob groß oder klein, hat diese Dichte. Die Dichte ist eine [[stoffeigenschaft]].',
        zh: '水面上升到 58.0 mL，所以 V = 8.0 cm³——正好是 2 cm × 2 cm × 2 cm。铝的密度：\n\n<span class="formula">ρ = 21.6 g ÷ 8.0 cm³ = 2.70 g/cm³</span>\n\n不管大块小块，铝的密度都是这个值。密度是一种[[stoffeigenschaft]]。',
        en: 'The water level rises to 58.0 mL, so V = 8.0 cm³ – exactly 2 cm · 2 cm · 2 cm. Density of aluminium:\n\n<span class="formula">ρ = 21.6 g ÷ 8.0 cm³ = 2.70 g/cm³</span>\n\nEvery piece of aluminium, large or small, has this density. Density is a [[stoffeigenschaft]].'
      }
    },
    {
      type: 'task',
      sim: { obj: 'x', objs: ['al', 'fe', 'cu', 'x'], locked: ['obj'] },
      text: {
        de: 'Jetzt ein unregelmäßiges Metallstück X – seine Kanten kann man nicht ausmessen. Bestimme Masse und Volumen und vergleiche die Dichte mit der Tabelle.',
        zh: '现在是一块形状不规则的金属 X——没法量它的棱长。测出它的质量和体积，再把密度和表中的数值比较。',
        en: 'Now an irregular metal piece X – you cannot measure its edges. Find its mass and volume and compare the density with the table.'
      },
      goal: s => s.seen.includes('rho|x'),
      done: {
        de: 'm = 53,8 g, V = 6,0 cm³, ρ = 53,8 g : 6,0 cm³ ≈ 8,97 g/cm³. Das passt zu Kupfer (8,96 g/cm³) – und auch die rötliche Farbe passt. Mit dem Messzylinder kann man das Volumen beliebig geformter Körper bestimmen.',
        zh: 'm = 53.8 g，V = 6.0 cm³，ρ = 53.8 g ÷ 6.0 cm³ ≈ 8.97 g/cm³。这和铜（8.96 g/cm³）相符——红褐色的颜色也对得上。用量筒可以测出任意形状物体的体积。',
        en: 'm = 53.8 g, V = 6.0 cm³, ρ = 53.8 g ÷ 6.0 cm³ ≈ 8.97 g/cm³. That matches copper (8.96 g/cm³) – and so does the reddish colour. With a measuring cylinder you can find the volume of bodies of any shape.'
      }
    },
    {
      type: 'predict',
      sim: { obj: 'wood', objs: ['al', 'fe', 'cu', 'x', 'wood'], place: 'table', locked: ['obj', 'move'] },
      text: {
        de: 'Ein Holzwürfel (Buche, ρ ≈ 0,72 g/cm³) kommt in den Messzylinder. Was passiert?',
        zh: '一个木块（山毛榉，ρ ≈ 0.72 g/cm³）放进量筒。会发生什么？',
        en: 'A wooden cube (beech, ρ ≈ 0.72 g/cm³) goes into the measuring cylinder. What happens?'
      },
      options: [
        { de: 'Er sinkt auf den Boden.', zh: '沉到底部。', en: 'It sinks to the bottom.' },
        { de: 'Er schwimmt.', zh: '浮在水面上。', en: 'It floats.' },
        { de: 'Er schwebt genau in der Mitte.', zh: '悬浮在正中间。', en: 'It hovers exactly in the middle.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['obj'] },
      text: {
        de: 'Probiere es aus.',
        zh: '试一试。',
        en: 'Try it.'
      },
      goal: s => s.seen.includes('float|wood'),
      done: {
        de: 'Er schwimmt: Seine Dichte ist kleiner als die von Wasser (1,00 g/cm³). Nur etwa 72 % seines Volumens tauchen ein, darum steigt das Wasser nur um 5,8 mL. Für das Volumen muss man hier die Kanten messen (oder den Würfel mit einer Nadel ganz untertauchen).',
        zh: '它浮起来了：它的密度比水（1.00 g/cm³）小。只有约 72% 的体积浸入水中，所以水面只上升了 5.8 mL。这里要测体积，就得量棱长（或者用针把木块完全按进水里）。',
        en: 'It floats: its density is smaller than that of water (1.00 g/cm³). Only about 72 % of its volume is under water, so the water rises by only 5.8 mL. For the volume you have to measure the edges here (or push the cube right under with a needle).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Stein hat die Masse 54 g und verdrängt 20 mL Wasser. Welche Dichte hat er?', zh: '一块石头质量 54 g，排开 20 mL 水。它的密度是多少？', en: 'A stone has a mass of 54 g and displaces 20 mL of water. What is its density?' },
          options: [{ de: '2,7 g/cm³', zh: '2.7 g/cm³', en: '2.7 g/cm³' }, { de: '0,37 g/cm³', zh: '0.37 g/cm³', en: '0.37 g/cm³' }, { de: '1080 g/cm³', zh: '1080 g/cm³', en: '1080 g/cm³' }],
          answer: 0,
          explain: { de: 'ρ = m : V = 54 g : 20 cm³ = 2,7 g/cm³.', zh: 'ρ = m ÷ V = 54 g ÷ 20 cm³ = 2.7 g/cm³。', en: 'ρ = m ÷ V = 54 g ÷ 20 cm³ = 2.7 g/cm³.' }
        },
        {
          q: { de: 'Ein großer und ein kleiner Eisennagel: Wie unterscheiden sich ihre Dichten?', zh: '一根大铁钉和一根小铁钉：它们的密度有什么不同？', en: 'A large and a small iron nail: how do their densities differ?' },
          options: [{ de: 'Der große hat die größere Dichte.', zh: '大的密度更大。', en: 'The large one has the higher density.' }, { de: 'Gar nicht – beide sind aus Eisen.', zh: '没有不同——两个都是铁做的。', en: 'Not at all – both are made of iron.' }, { de: 'Der kleine hat die größere Dichte.', zh: '小的密度更大。', en: 'The small one has the higher density.' }],
          answer: 1,
          explain: { de: 'Die Dichte ist eine Stoffeigenschaft: Doppelte Masse bedeutet doppeltes Volumen, der Quotient bleibt 7,87 g/cm³.', zh: '密度是物质的性质：质量加倍，体积也加倍，比值仍是 7.87 g/cm³。', en: 'Density is a property of the substance: double the mass means double the volume, the quotient stays 7.87 g/cm³.' }
        },
        {
          q: { de: 'Welcher dieser Stoffe schwimmt auf Wasser?', zh: '下面哪种物质能浮在水面上？', en: 'Which of these substances floats on water?' },
          options: [{ de: 'Aluminium (2,70 g/cm³)', zh: '铝（2.70 g/cm³）', en: 'aluminium (2.70 g/cm³)' }, { de: 'Eis (0,92 g/cm³)', zh: '冰（0.92 g/cm³）', en: 'ice (0.92 g/cm³)' }, { de: 'Blei (11,3 g/cm³)', zh: '铅（11.3 g/cm³）', en: 'lead (11.3 g/cm³)' }],
          answer: 1,
          explain: { de: 'Ein massiver Körper schwimmt, wenn seine Dichte kleiner ist als 1,00 g/cm³. (Ein Schiff aus Stahl schwimmt nur wegen der Luft darin – es ist kein massiver Körper.)', zh: '实心物体的密度小于 1.00 g/cm³ 时会浮起来。（钢做的船能浮起来，只是因为里面有空气——它不是实心的。）', en: 'A solid body floats if its density is below 1.00 g/cm³. (A steel ship only floats because of the air inside – it is not a solid body.)' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { objs: ['al', 'fe', 'cu', 'x', 'wood'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Stoffe erkennt man an ihren [[stoffeigenschaft]]en; messbar sind z. B. Dichte, Schmelz- und Siedetemperatur.</li><li>[[dichte]] ρ = m : V, Einheit g/cm³. Sie ist für jeden Stoff gleich, egal wie groß das Stück ist.</li><li>Masse mit der Waage, Volumen mit Lineal (regelmäßige Körper) oder Messzylinder (Verdrängung, 1 mL = 1 cm³).</li><li>Massive Körper mit ρ < 1 g/cm³ schwimmen auf Wasser.</li></ul>',
        zh: '**小结**\n\n<ul><li>可以通过[[stoffeigenschaft]]辨认物质；可测量的性质有密度、熔点和沸点等。</li><li>[[dichte]] ρ = m ÷ V，单位 g/cm³。同一种物质不管大小，密度都相同。</li><li>质量用天平测，体积用尺子（规则物体）或量筒（排水法，1 mL = 1 cm³）测。</li><li>ρ < 1 g/cm³ 的实心物体会浮在水面上。</li></ul>',
        en: '**Summary**\n\n<ul><li>Substances are recognised by their [[stoffeigenschaft]]s; measurable ones include density, melting and boiling point.</li><li>[[dichte]] ρ = m ÷ V, unit g/cm³. It is the same for every piece of a substance, whatever its size.</li><li>Mass with the balance, volume with a ruler (regular bodies) or a measuring cylinder (displacement, 1 mL = 1 cm³).</li><li>Solid bodies with ρ < 1 g/cm³ float on water.</li></ul>'
      }
    }
  ]
});
