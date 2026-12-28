/* X-C02 · Gesteinsschichten / 岩层 / Rock layers */
Lab.lesson({
  id: 'X-C02',
  requires: [{ src: 'sims/schicht3d.js', module: true }],
  sim: () => Sims.schicht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', schritt: 0, hide: true, reset: true, locked: ['schritt'] },
      text: {
        de: 'Eine Felswand im Steinbruch ist wie ein Buch. Jede Schicht ist eine Seite aus der Geschichte der Erde. Man muss nur wissen, in welcher Reihenfolge die Seiten geschrieben wurden.\n\nDu beginnst am Anfang der Geschichte. Hier ist ein flaches Meer. Flüsse und Meerestiere liefern Sand, Kalk und Ton, die auf den Grund sinken: [[sediment]]e.',
        zh: '采石场的岩壁就像一本书，每一层都是地球历史的一页。只要知道这些页是按什么顺序写的，就能读懂它。\n\n你从故事的开头出发。这里是一片浅海。河流和海洋生物带来沙、石灰和黏土，它们沉到海底，成为[[sediment]]。',
        en: 'A rock face in a quarry is like a book. Every layer is a page of the history of the Earth. You only have to know the order in which the pages were written.\n\nYou start at the beginning of the story. Here is a shallow sea. Rivers and sea animals supply sand, lime and clay, which sink to the bottom: [[sediment]]s.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', schritt: 0, hide: true, locked: ['schritt'] },
      text: {
        de: 'Nacheinander lagern sich drei Schichten ab. Danach verformt sie nichts. Welche Schicht ist die **älteste**?',
        zh: '先后沉积了三层，之后没有受到任何变形。哪一层**最老**？',
        en: 'Three layers are deposited one after the other. After that nothing deforms them. Which layer is the **oldest**?'
      },
      options: [
        { de: 'die oberste', zh: '最上面的', en: 'the top one' },
        { de: 'die dickste', zh: '最厚的', en: 'the thickest one' },
        { de: 'die unterste', zh: '最下面的', en: 'the bottom one' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bau', schritt: 0, reset: true },
      text: {
        de: 'Erzähle die Geschichte der Felswand Schritt für Schritt, bis zur **Kiesschicht** ganz oben.',
        zh: '一步一步讲出这面岩壁的历史，直到最上面的**砾石层**。',
        en: 'Tell the story of the rock face step by step, up to the **gravel layer** at the very top.'
      },
      goal: s => s.seen.includes('b:6'),
      done: {
        de: 'Unten liegt das Älteste, oben das Jüngste. Diese Regel heißt [[lagerungsgesetz]]. Sie gilt, solange die Schichten nicht umgestürzt wurden. Gekippte Schichten müssen außerdem vor dem Kippen abgelagert worden sein, denn Schlamm setzt sich fast waagerecht ab.',
        zh: '最老的在下面，最年轻的在上面，这叫[[lagerungsgesetz]]。只要岩层没有被翻转，它就成立。倾斜的岩层一定是先沉积、后倾斜的，因为泥沙沉积时几乎是水平的。',
        en: 'The oldest is at the bottom, the youngest at the top. This rule is called the [[lagerungsgesetz]]. It holds as long as the layers have not been turned over. Tilted layers must also have been deposited before they were tilted, because mud settles almost horizontally.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', schritt: 6, locked: ['schritt'] },
      text: {
        de: 'Schau dir die Grenze zwischen den schrägen Schichten und dem Kies an. Hier fehlt etwas. Die Schichten wurden gehoben, gekippt und abgetragen, erst dann kam der Kies. Dazwischen können viele Millionen Jahre liegen, von denen keine Seite übrig ist.\n\nSo eine Lücke heißt **[[diskordanz]]**. Als der Schotte James Hutton 1788 eine solche Stelle erkannte, begriff er: Die Erde muss unvorstellbar alt sein.',
        zh: '看看倾斜岩层和砾石之间的分界。这里少了一段。岩层先被抬升、倾斜、削平，然后砾石才沉积。中间可能隔了好几百万年，却没有留下一页。\n\n这样的缺口叫**[[diskordanz]]**。1788 年，苏格兰人詹姆斯·赫顿认出这样一处地方时明白了：地球一定古老得难以想象。',
        en: 'Look at the boundary between the sloping layers and the gravel. Something is missing here. The layers were lifted, tilted and worn down, and only then did the gravel arrive. Many millions of years may lie in between, of which no page is left.\n\nSuch a gap is called an **[[diskordanz]]**. When the Scotsman James Hutton recognised such a place in 1788, he understood: the Earth must be unimaginably old.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gang', gang: 'alt', hide: true, locked: ['gang'] },
      text: {
        de: 'Hier ist Magma in einen Spalt eingedrungen und zu einem dunklen **Gang** erstarrt. Er durchschneidet die schrägen Schichten, endet aber glatt an der Kiesschicht. Wann drang das Magma ein?',
        zh: '这里有岩浆侵入裂缝，凝固成一条深色的**岩脉**。它切过倾斜的岩层，却在砾石层处整齐地断掉。岩浆是什么时候侵入的？',
        en: 'Here magma has forced its way into a crack and solidified as a dark **dyke**. It cuts through the sloping layers but ends smoothly at the gravel layer. When did the magma arrive?'
      },
      options: [
        { de: 'nachdem der Kies abgelagert war', zh: '在砾石沉积之后', en: 'after the gravel had been deposited' },
        { de: 'nach den schrägen Schichten, aber vor dem Kies', zh: '在倾斜岩层之后、砾石之前', en: 'after the sloping layers but before the gravel' },
        { de: 'noch vor den schrägen Schichten', zh: '比倾斜岩层还早', en: 'even before the sloping layers' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gang', gang: 'alt', reset: true },
      text: {
        de: 'Vergleiche beide Fälle: Das Magma kam **vor** der Kiesschicht und **nach** ihr. Woran erkennst du den Unterschied?',
        zh: '比较两种情况：岩浆在砾石层**之前**侵入和**之后**侵入。怎样看出区别？',
        en: 'Compare both cases: the magma arrived **before** the gravel layer and **after** it. How do you recognise the difference?'
      },
      goal: s => s.seen.includes('g:alt') && s.seen.includes('g:jung'),
      done: {
        de: 'Wer schneidet, ist jünger als das, was geschnitten wird. Der alte Gang wurde zusammen mit den Schichten abgetragen und dann vom Kies bedeckt. Der junge Gang geht mitten durch den Kies. Das gilt auch für Risse und Verwerfungen.',
        zh: '切过别人的，比被切的年轻。老的岩脉和岩层一起被削平，再被砾石盖住；年轻的岩脉直接穿过砾石。裂缝和断层也是这样。',
        en: 'What cuts is younger than what is cut. The old dyke was worn down together with the layers and then covered by gravel. The young dyke goes right through the gravel. The same is true for cracks and faults.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fossil', hub: 0, hide: true, locked: ['hub'] },
      text: {
        de: 'Zwei Felswände liegen 100 km auseinander. Du willst herausfinden, welche Schichten **gleich alt** sind. Worauf achtest du?',
        zh: '两面岩壁相距 100 km。你想知道哪些岩层**年龄相同**，应该看什么？',
        en: 'Two cliffs are 100 km apart. You want to find out which layers are **the same age**. What do you look for?'
      },
      options: [
        { de: 'auf die Fossilien in den Schichten', zh: '岩层里的化石', en: 'the fossils in the layers' },
        { de: 'auf die Farbe des Gesteins', zh: '岩石的颜色', en: 'the colour of the rock' },
        { de: 'auf die Höhe über dem Boden', zh: '离地面的高度', en: 'the height above the ground' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'fossil', hub: 0, reset: true },
      text: {
        de: 'Schiebe die rechte Wand nach oben oder unten, bis gleiche Fossilien **auf gleicher Höhe** liegen. Lass dich von den Farben nicht täuschen!',
        zh: '把右边的岩壁上下移动，直到相同的化石**高度对齐**。别被颜色骗了！',
        en: 'Move the right cliff up or down until the same fossils are **at the same level**. Don’t be fooled by the colours!'
      },
      goal: s => s.seen.includes('passt'),
      done: {
        de: 'Bei 24 m passen Ceratit, Ammonit und Belemnit zusammen. Zusammen zeigen beide Wände fünf Kapitel, jede allein nur vier. Gleiche Farben führen in die Irre, denn zur selben Zeit kann hier Sand und dort Kalk abgelagert werden.',
        zh: '移到 24 m 时，齿菊石、菊石和箭石都对上了。两面岩壁合起来有五章历史，单独一面只有四章。颜色相同会误导人，因为同一时期这里可能沉积沙子，那里却沉积石灰。',
        en: 'At 24 m ceratite, ammonite and belemnite match. Together the two cliffs show five chapters, each one alone only four. Equal colours are misleading, because at the same time sand may be deposited here and lime there.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fossil', hub: 24, locked: ['hub'] },
      text: {
        de: 'Nicht jedes Fossil taugt als Zeitmarke. Ein gutes **[[leitfossil]]** lebte nur kurze Zeit, war weit verbreitet und häufig. [[ammonit]]en sind ideal: Ihre Arten wechselten oft schon nach weniger als einer Million Jahren.\n\nSo erfährst du, was älter und was jünger ist. Das Alter in **Jahren** liefert erst die [[radioaktivitaet]]: Bestimmte Atome im Gestein zerfallen gleichmäßig wie eine Uhr. Am besten geht das mit Vulkanasche oder Gängen.',
        zh: '不是每种化石都适合当时间标记。好的**[[leitfossil]]**要生存时间短、分布广、数量多。[[ammonit]]最理想：它们的种类往往不到一百万年就更换一次。\n\n这样可以知道谁老谁年轻。要得到以**年**计的年龄，就要靠[[radioaktivitaet]]：岩石中的某些原子像钟表一样均匀地衰变。火山灰和岩脉最适合这样测量。',
        en: 'Not every fossil works as a time marker. A good **[[leitfossil]]** lived only for a short time, was widespread and common. [[ammonit]]s are ideal: their species often changed after less than a million years.\n\nThis tells you what is older and what is younger. The age in **years** only comes from [[radioaktivitaet]]: certain atoms in the rock decay as steadily as a clock. This works best with volcanic ash or dykes.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Riss geht durch die Schichten A und B, aber nicht durch die Schicht C darüber. Was ist die richtige Reihenfolge?',
            zh: '一条裂缝穿过岩层 A 和 B，但没有穿过上面的岩层 C。正确的顺序是什么？',
            en: 'A crack goes through layers A and B but not through layer C above. What is the correct order?'
          },
          options: [
            { de: 'A, B, Riss, C', zh: 'A、B、裂缝、C', en: 'A, B, crack, C' },
            { de: 'A, B, C, Riss', zh: 'A、B、C、裂缝', en: 'A, B, C, crack' },
            { de: 'Riss, A, B, C', zh: '裂缝、A、B、C', en: 'crack, A, B, C' }
          ],
          answer: 0,
          explain: {
            de: 'Der Riss schneidet A und B, ist also jünger. C ist nicht zerrissen, also noch jünger.',
            zh: '裂缝切过 A 和 B，所以比它们年轻；C 没有裂，所以更年轻。',
            en: 'The crack cuts A and B, so it is younger. C is not cracked, so it is younger still.'
          }
        },
        {
          q: { de: 'Welches Tier wäre das beste Leitfossil?', zh: '哪种动物最适合作标准化石？', en: 'Which animal would be the best index fossil?' },
          options: [
            { de: 'eine Art, die 200 Millionen Jahre lang gleich blieb', zh: '两亿年都没有变化的物种', en: 'a species that stayed the same for 200 million years' },
            { de: 'eine Art, die es nur auf einer kleinen Insel gab', zh: '只生活在一座小岛上的物种', en: 'a species that existed only on one small island' },
            {
              de: 'eine Art, die in allen Meeren lebte, aber nur 500 000 Jahre lang',
              zh: '生活在所有海洋、但只存在了 50 万年的物种',
              en: 'a species that lived in all the seas, but only for 500,000 years'
            }
          ],
          answer: 2,
          explain: {
            de: 'Weit verbreitet und kurzlebig: Dann zeigt der Fund überall dieselbe kurze Zeit an.',
            zh: '分布广、存在时间短：无论在哪里找到，都表示同一段短暂的时期。',
            en: 'Widespread and short-lived: then a find shows the same short period everywhere.'
          }
        },
        {
          q: {
            de: 'In einem Gebirge liegt eine Schicht mit Trilobiten über einer Schicht mit Ammoniten aus der Jurazeit. Trilobiten sind aber älter. Was ist wahrscheinlich passiert?',
            zh: '在一座山里，含三叶虫的岩层在含菊石（侏罗纪）的岩层上面，但三叶虫更古老。很可能发生了什么？',
            en: 'In a mountain range a layer with trilobites lies above a layer with ammonites from the Jurassic. But trilobites are older. What has probably happened?'
          },
          options: [
            { de: 'Die Trilobiten sind nach oben gekrochen.', zh: '三叶虫爬到上面去了。', en: 'The trilobites crawled upwards.' },
            {
              de: 'Die Schichten wurden bei der Gebirgsbildung überschoben oder umgekippt.',
              zh: '造山时岩层被逆冲推叠或翻转了。',
              en: 'The layers were pushed over each other or overturned when the mountains formed.'
            },
            { de: 'Das Lagerungsgesetz gilt nur im Meer.', zh: '叠置定律只在海里成立。', en: 'The law of superposition holds only in the sea.' }
          ],
          answer: 1,
          explain: {
            de: 'In den Alpen liegen an vielen Stellen ältere Gesteine auf jüngeren.',
            zh: '在阿尔卑斯山，许多地方都是老岩石压在年轻岩石上面。',
            en: 'In many places in the Alps older rocks lie on top of younger ones.'
          }
        }
      ]
    }
  ]
});
