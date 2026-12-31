/* W-C18 · Welcher Becher ist außen am heißesten? / 哪只杯子外面最烫？ / Which cup is hottest on the outside? */
Lab.lesson({
  id: 'W-C18',
  requires: [{ src: 'sims/becherwand3d.js', module: true }],
  sim: () => Sims.becherwand3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stoff', m: 3, locked: ['m'] },
      text: {
        de: 'Heißer Tee mit 80 °C steht in einem Becher, das Zimmer hat 20 °C. Wie heiß wird die **Außenseite** der Wand? Das hängt vom Material und von der Dicke ab, aber anders, als viele denken.\n\nIm Modell wird der Tee ständig auf 80 °C gehalten, und wir warten, bis sich nichts mehr ändert. Niemand fasst den Becher an. Die Wand ist im 3D-Bild **achtmal zu dick** gezeichnet. Die Materialwerte sind typische Beispielwerte.',
        zh: '80 °C 的热茶装在杯子里，房间是 20 °C。杯壁的**外侧**会有多烫？这取决于材料和厚度，但和很多人想的不一样。\n\n模型中，茶一直保持 80 °C，我们等到温度不再变化为止，也没有人碰杯子。3D 图中的杯壁画得**厚了八倍**。材料数据是典型的示例数值。',
        en: 'Hot tea at 80 °C is in a cup, the room is at 20 °C. How hot does the **outside** of the wall get? This depends on the material and the thickness, but not in the way many people think.\n\nIn the model the tea is kept at 80 °C all the time, and we wait until nothing changes any more. Nobody touches the cup. The wall is drawn **eight times too thick** in the 3D picture. The material values are typical example values.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoff', m: 2, hide: true, locked: ['m'] },
      text: {
        de: 'Edelstahl leitet Wärme zehnmal so gut wie Porzellan. Ein Stahlbecher hat 1 mm Wand, ein Porzellanbecher 3 mm. Wie unterscheiden sich die Temperaturen ihrer **Außenseiten** nach langer Zeit?',
        zh: '不锈钢的导热能力是瓷的十倍。钢杯壁厚 1 mm，瓷杯壁厚 3 mm。过了很久以后，两者**外侧**的温度差多少？',
        en: 'Steel conducts heat ten times as well as porcelain. A steel cup has a wall of 1 mm, a porcelain cup one of 3 mm. How do the temperatures of their **outsides** differ after a long time?'
      },
      options: [
        { de: 'kaum, nur um etwa 1 °C', zh: '几乎没有差别，只差约 1 °C', en: 'hardly, only by about 1 °C' },
        { de: 'Stahl ist etwa 30 °C heißer', zh: '钢杯约高 30 °C', en: 'steel is about 30 °C hotter' },
        { de: 'Porzellan ist etwa 30 °C heißer', zh: '瓷杯约高 30 °C', en: 'porcelain is about 30 °C hotter' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stoff', m: 2, reset: true },
      text: { de: 'Vergleiche **Edelstahl**, **Porzellan** und **Schaumstoff**.', zh: '比较**不锈钢**、**瓷**和**泡沫塑料**。', en: 'Compare **steel**, **porcelain** and **foam**.' },
      goal: s => ['m:1', 'm:2', 'm:4'].every(x => s.seen.includes(x)),
      done: {
        de: 'Stahl 78,8 °C, Porzellan 77,7 °C, Schaumstoff nur 52 °C. Die Wärme muss drei Hürden nehmen: vom Tee in die Wand, durch die Wand, von der Wand in die Luft. Die **letzte** ist mit Abstand die größte.\n\nBei Stahl und Porzellan ist die Wand selbst fast keine Hürde. Deshalb zählt der Unterschied zwischen ihnen kaum.',
        zh: '钢 78.8 °C，瓷 77.7 °C，泡沫塑料只有 52 °C。热量要过三道关：从茶到壁，穿过壁，从壁到空气。**最后一道**远远最难过。\n\n对钢和瓷来说，杯壁本身几乎不是障碍，所以两者的差别没什么影响。',
        en: 'Steel 78.8 °C, porcelain 77.7 °C, foam only 52 °C. The heat has to clear three hurdles: from the tea into the wall, through the wall, from the wall into the air. The **last** one is by far the greatest.\n\nWith steel and porcelain the wall itself is almost no hurdle. That is why the difference between them hardly counts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'porz', d: 2, hide: true, locked: ['d'] },
      text: {
        de: 'Eine Porzellanwand von 2 mm ist außen 78,1 °C heiß. Nun nimmst du einen Becher mit **fünfmal so dicker** Wand, 10 mm. Wie heiß ist er außen nach langer Zeit?',
        zh: '2 mm 厚的瓷壁，外侧 78.1 °C。现在换一只壁厚**五倍**的杯子，10 mm。很久以后外侧有多热？',
        en: 'A porcelain wall of 2 mm is 78.1 °C on the outside. Now you take a cup with a wall **five times as thick**, 10 mm. How hot is it on the outside after a long time?'
      },
      options: [
        { de: 'etwa 32 °C', zh: '约 32 °C', en: 'about 32 °C' },
        { de: 'etwa 50 °C', zh: '约 50 °C', en: 'about 50 °C' },
        { de: 'etwa 75 °C', zh: '约 75 °C', en: 'about 75 °C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'porz', d: 2, reset: true },
      text: { de: 'Mache die Wand **10 mm** dick.', zh: '把杯壁调到 **10 mm** 厚。', en: 'Make the wall **10 mm** thick.' },
      goal: s => s.seen.includes('d:10'),
      done: {
        de: 'Immer noch 75,2 °C. Fünfmal fast nichts ist eben immer noch wenig.\n\nWarum fühlt sich ein dicker Becher dann oft angenehmer an? Weil er **länger braucht**, um warm zu werden, und weil er den Tee dabei abkühlt. Das Modell zeigt nur den Endzustand mit nachgeheiztem Tee.',
        zh: '仍有 75.2 °C。几乎为零的东西乘以五，还是很少。\n\n那为什么厚杯子常常觉得没那么烫？因为它**需要更长时间**才变热，同时也让茶变凉。模型只显示茶被不断加热时的最终状态。',
        en: 'Still 75.2 °C. Five times almost nothing is still little.\n\nWhy then does a thick cup often feel more pleasant? Because it **takes longer** to get warm, and because it cools the tea in doing so. The model shows only the final state with tea that is kept hot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schaum', e: 1, hide: true, locked: ['e'] },
      text: {
        de: 'Dasselbe mit **Schaumstoff**: Die Wand wird von 1 mm auf 5 mm verdickt. Wie ändert sich die Außentemperatur?',
        zh: '换成**泡沫塑料**再做一次：壁厚从 1 mm 增加到 5 mm。外侧温度怎样变化？',
        en: 'The same with **foam**: the wall is thickened from 1 mm to 5 mm. How does the outside temperature change?'
      },
      options: [
        { de: 'Sie sinkt auch nur um etwa 3 °C.', zh: '也只降低约 3 °C。', en: 'It also falls by only about 3 °C.' },
        { de: 'Sie sinkt um mehr als 20 °C.', zh: '降低 20 °C 以上。', en: 'It falls by more than 20 °C.' },
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schaum', e: 1, reset: true },
      text: { de: 'Vergleiche **1 mm** und **5 mm** Schaumstoff.', zh: '比较 **1 mm** 和 **5 mm** 的泡沫塑料。', en: 'Compare **1 mm** and **5 mm** of foam.' },
      goal: s => s.seen.includes('e:1') && s.seen.includes('e:5'),
      done: {
        de: 'Von 66 °C auf 44,5 °C. Beim Schaumstoff ist die Wand schon eine **große** Hürde, vergleichbar mit der Luft außen. Hier lohnt sich jeder Millimeter.\n\nMerke: Verbessere immer die **größte Hürde** oder eine, die ihr nahekommt. An einer winzigen zu arbeiten bringt fast nichts.',
        zh: '从 66 °C 降到 44.5 °C。对泡沫塑料来说，壁本身就是一道**大**关，和外面的空气差不多。这里每一毫米都有用。\n\n记住：要改进**最大的那道关**，或与它相当的那道。在很小的关上下功夫，几乎没有用。',
        en: 'From 66 °C to 44.5 °C. With foam the wall is already a **large** hurdle, comparable with the air outside. Here every millimetre pays.\n\nRemember: always improve the **greatest hurdle** or one that comes close to it. Working on a tiny one brings almost nothing.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stoff', m: 5 },
      text: {
        de: '**Warum verbrennt man sich eher am Metall?** Beide Becher sind außen fast gleich heiß. Aber beim Anfassen liefert Metall schnell Wärme aus seiner ganzen Wand an den Finger nach. Schaumstoff hat an der berührten Stelle nur wenig Wärme, und es kommt kaum welche nach.\n\n**Doppelwand:** Zwischen zwei Glaswänden steckt Luft. Außen sind es nur 47,8 °C, und du siehst trotzdem hinein.\n\n**Im Wettbewerb:** Beklebe die Becher außen mit gleichem mattem Klebeband, bevor du mit einem Infrarotthermometer misst. Blankes Metall täuscht viel zu niedrige Werte vor. Arbeite mit heißem Wasser nur zusammen mit einem Erwachsenen.',
        zh: '**为什么摸金属更容易烫伤？** 两只杯子外侧几乎一样热。但一摸上去，金属会很快把整个杯壁的热量送到手指上。泡沫塑料在接触处只有很少的热量，后面也几乎补不上来。\n\n**双层壁：** 两层玻璃之间是空气。外侧只有 47.8 °C，而你仍然看得见里面。\n\n**竞赛中：** 用红外测温仪测量之前，先在各个杯子外面贴上同样的哑光胶带。光亮的金属会显示低得多的假数值。使用热水时一定要和大人一起。',
        en: '**Why do you burn yourself more easily on metal?** Both cups are almost equally hot on the outside. But when touched, metal quickly supplies the finger with heat from its whole wall. Foam has only little heat at the spot touched, and hardly any follows.\n\n**Double wall:** there is air between two glass walls. Outside it is only 47.8 °C, and still you can see inside.\n\n**In a competition:** stick the same matt tape on the outside of the cups before you measure with an infrared thermometer. Shiny metal pretends to have much too low values. Work with hot water only together with an adult.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Becher hat eine dünne Porzellanwand. Was senkt die Außentemperatur im Endzustand am stärksten?',
            zh: '一只薄壁瓷杯。在最终状态下，哪种做法使外侧温度降低最多？',
            en: 'A cup has a thin porcelain wall. What lowers the outside temperature most in the final state?'
          },
          options: [
            { de: 'eine Wand aus Stahl statt Porzellan', zh: '把瓷壁换成钢壁', en: 'a wall of steel instead of porcelain' },
            { de: 'eine Hülle aus 5 mm Schaumstoff', zh: '套一层 5 mm 的泡沫塑料', en: 'a sleeve of 5 mm foam' },
            { de: 'eine doppelt so dicke Porzellanwand', zh: '把瓷壁加厚一倍', en: 'a porcelain wall twice as thick' }
          ],
          answer: 1,
          explain: {
            de: 'Nur der Schaumstoff ist eine Hürde, die mit der Luft außen mithalten kann.',
            zh: '只有泡沫塑料这道关能和外面的空气相比。',
            en: 'Only the foam is a hurdle that can compete with the air outside.'
          }
        },
        {
          q: {
            de: 'Du bläst mit einem Ventilator kühle Zimmerluft auf den Porzellanbecher, der Tee bleibt auf 80 °C. Was macht die Außenwand?',
            zh: '你用风扇把室内空气吹向瓷杯，茶保持 80 °C。外壁怎样变化？',
            en: 'You blow cool room air onto the porcelain cup with a fan, the tea stays at 80 °C. What does the outside wall do?'
          },
          options: [
            { de: 'Sie wird kühler.', zh: '变凉。', en: 'It gets cooler.' },
            { de: 'Sie wird heißer.', zh: '变热。', en: 'It gets hotter.' },
            { de: 'Sie bleibt genau gleich.', zh: '完全不变。', en: 'It stays exactly the same.' }
          ],
          answer: 0,
          explain: { de: 'Die letzte Hürde wird kleiner, mehr Wärme fließt ab.', zh: '最后一道关变小了，流走的热量更多。', en: 'The last hurdle gets smaller, more heat flows away.' }
        },
        {
          q: {
            de: 'Zwei Becher sind außen gleich heiß. Der aus Metall fühlt sich heißer an als der aus Kork. Warum?',
            zh: '两只杯子外侧一样热。金属的摸起来比软木的更烫。为什么？',
            en: 'Two cups are equally hot on the outside. The metal one feels hotter than the cork one. Why?'
          },
          options: [
            { de: 'Metall ist immer heißer.', zh: '金属总是更热。', en: 'Metal is always hotter.' },
            { de: 'Kork ist innen kalt.', zh: '软木里面是冷的。', en: 'Cork is cold inside.' },
            { de: 'Metall liefert schneller Wärme an den Finger nach.', zh: '金属更快地把热量补给手指。', en: 'Metal supplies heat to the finger faster.' }
          ],
          answer: 2,
          explain: {
            de: 'Das Gefühl hängt vom Wärmestrom ab, nicht nur von der Temperatur.',
            zh: '感觉取决于热流，而不只是温度。',
            en: 'The feeling depends on the heat flow, not only on the temperature.'
          }
        },
        {
          q: {
            de: 'Eine Wand hat drei gleich große Hürden hintereinander. Innen sind es 80 °C, außen 20 °C. Wie viel Grad fallen an jeder Hürde ab?',
            zh: '有三道同样大的关依次排列。里面 80 °C，外面 20 °C。每一道关上温度降低多少？',
            en: 'There are three equal hurdles one after the other. Inside it is 80 °C, outside 20 °C. By how many degrees does the temperature drop at each hurdle?'
          },
          options: [{ de: '60 °C', zh: '60 °C', en: '60 °C' }, { de: '20 °C', zh: '20 °C', en: '20 °C' }, { de: '30 °C', zh: '30 °C', en: '30 °C' }],
          answer: 1,
          explain: {
            de: 'Durch alle fließt gleich viel Wärme, also teilen sie sich die 60 °C gleichmäßig.',
            zh: '通过每一道的热量相同，所以平均分担这 60 °C。',
            en: 'The same heat flows through all, so they share the 60 °C equally.'
          }
        }
      ]
    }
  ]
});
