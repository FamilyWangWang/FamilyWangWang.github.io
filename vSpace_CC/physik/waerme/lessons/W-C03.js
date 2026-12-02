/* W-C03 · Wärmeströmung / 热对流 / Convection */
Lab.lesson({
  id: 'W-C03',
  requires: ['sims/transfer.js', { src: 'sims/transfer3d.js', module: true }],
  sim: () => Sims.transfer3d({ mode: 'conv', heatAt: 'bottom' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'conv', heatAt: 'bottom', reset: true, locked: ['mode', 'run', 'reset', 'heatAt'] },
      text: {
        de: 'In Flüssigkeiten und Gasen gibt es eine weitere Art, Wärme zu transportieren: Das erwärmte Wasser (oder die erwärmte Luft) **strömt selbst** an eine andere Stelle und nimmt die Wärme mit. Das ist die [[waermestroemung]] (Konvektion).\n\nHier ist ein geschlossenes Glasrohr in Rechteckform mit Wasser gefüllt. Oben links liegt ein Körnchen Farbstoff, das die Bewegung des Wassers sichtbar macht. Ein Brenner kann die rechte untere Ecke erwärmen.',
        zh: '在液体和气体中还有另一种传热方式：受热的水（或空气）**自己流动**到别处，把热量带过去。这就是[[waermestroemung]]。\n\n这里一根矩形的封闭玻璃管里装满了水。左上方放了一小粒染料，可以显示水的流动。燃烧器可以加热右下角。',
        en: 'In liquids and gases there is another way of carrying heat: the warmed water (or air) **flows itself** to another place and takes the heat with it. This is [[waermestroemung]].\n\nHere a closed rectangular glass tube is full of water. A grain of dye at the top left makes the water\'s movement visible. A burner can heat the lower right corner.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der Brenner heizt unten rechts. In welche Richtung beginnt das Wasser zu strömen?',
        zh: '燃烧器加热右下角。水开始向哪个方向流动？',
        en: 'The burner heats the lower right corner. Which way does the water start to flow?'
      },
      options: [
        { de: 'Rechts nach oben, oben nach links, links nach unten', zh: '右边向上，上边向左，左边向下', en: 'Up on the right, left along the top, down on the left' },
        { de: 'Rechts nach unten, unten nach links, links nach oben', zh: '右边向下，下边向左，左边向上', en: 'Down on the right, left along the bottom, up on the left' },
        { de: 'Gar nicht – Wasser bewegt sich nicht von selbst.', zh: '不流动——水不会自己动。', en: 'Not at all – water does not move by itself.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'heatAt'] },
      text: {
        de: 'Zünde den Brenner an und beobachte den Farbstoff mindestens **30 Sekunden** lang.',
        zh: '点燃燃烧器，观察染料至少 **30 秒**。',
        en: 'Light the burner and watch the dye for at least **30 seconds**.'
      },
      goal: s => s.mode === 'conv' && s.heatAt === 'bottom' && s.t >= 30,
      done: {
        de: 'Das erwärmte Wasser **steigt rechts nach oben**, fließt oben nach links, sinkt links ab und kommt unten zurück: Es entsteht ein Kreislauf. Warmes Wasser dehnt sich aus, hat eine kleinere Dichte und wird vom kälteren, schwereren Wasser nach oben gedrückt.',
        zh: '受热的水**在右边向上升**，沿上边流到左边，在左边下沉，再从下边流回来：形成了一个循环。热水膨胀，密度变小，被周围较冷、较重的水向上推。',
        en: 'The warmed water **rises on the right**, flows left along the top, sinks on the left and returns along the bottom: a circulation forms. Warm water expands, has a lower density and is pushed up by the colder, heavier water.'
      }
    },
    {
      type: 'predict',
      sim: { heatAt: 'top', locked: ['mode', 'run', 'reset', 'heatAt'] },
      text: {
        de: 'Jetzt wird die **obere** rechte Ecke erwärmt. Was passiert?',
        zh: '现在加热**右上角**。会发生什么？',
        en: 'Now the **upper** right corner is heated. What happens?'
      },
      options: [
        { de: 'Das Wasser bewegt sich kaum – das warme Wasser ist ja schon oben.', zh: '水几乎不动——热水本来就在上面。', en: 'The water hardly moves – the warm water is already at the top.' },
        { de: 'Es strömt genauso schnell wie vorher.', zh: '和刚才流得一样快。', en: 'It flows just as fast as before.' },
        { de: 'Es strömt in die andere Richtung, genauso schnell.', zh: '向相反方向流动，速度一样。', en: 'It flows the other way, just as fast.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'heatAt'] },
      text: {
        de: 'Heize oben und beobachte wieder mindestens 30 Sekunden.',
        zh: '加热上方，再观察至少 30 秒。',
        en: 'Heat at the top and watch again for at least 30 seconds.'
      },
      goal: s => s.mode === 'conv' && s.heatAt === 'top' && s.t >= 30,
      done: {
        de: 'Der Farbstoff bewegt sich kaum. Das warme Wasser bleibt oben, das kalte unten – es kommt keine Strömung in Gang. Deshalb heizt man einen Topf von unten und baut Heizkörper möglichst tief ein.',
        zh: '染料几乎不动。热水留在上面，冷水留在下面——没有形成对流。所以锅要从下面加热，暖气片要尽量装得低一些。',
        en: 'The dye hardly moves. The warm water stays at the top, the cold water at the bottom – no flow starts. That is why a pot is heated from below and radiators are fitted as low as possible.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: '**Wärmeströmung im Alltag**\n\n<ul><li>**Heizung**: Der Heizkörper erwärmt die Luft am Boden, die warme Luft steigt auf, kalte sinkt nach – die Luft im ganzen Zimmer zirkuliert.</li><li>**Kamin**: Heiße Abgase steigen auf und ziehen frische Luft ins Feuer.</li><li>**Segelflieger und Vögel** nutzen aufsteigende warme Luft („Thermik“).</li><li>**Seewind**: Tagsüber erwärmt sich das Land schneller als das Meer; die warme Luft über Land steigt auf, kühle Meeresluft strömt nach.</li><li>**Golfstrom**: Eine riesige Meeresströmung bringt warmes Wasser nach Europa.</li></ul>',
        zh: '**生活中的对流**\n\n<ul><li>**暖气**：暖气片加热地面附近的空气，热空气上升，冷空气下沉补充——整个房间的空气循环流动。</li><li>**烟囱**：热的烟气上升，把新鲜空气吸进火里。</li><li>**滑翔机和鸟**利用上升的热空气（“热气流”）。</li><li>**海风**：白天陆地比海洋升温快；陆地上空的热空气上升，凉爽的海风吹来补充。</li><li>**墨西哥湾暖流**：一股巨大的洋流把温暖的海水带到欧洲。</li></ul>',
        en: '**Convection in everyday life**\n\n<ul><li>**Heating**: the radiator warms the air near the floor; warm air rises, cold air sinks to take its place – the air in the whole room circulates.</li><li>**Chimney**: hot gases rise and draw fresh air into the fire.</li><li>**Gliders and birds** use rising warm air ("thermals").</li><li>**Sea breeze**: by day the land warms faster than the sea; the warm air over land rises and cool sea air flows in.</li><li>**Gulf Stream**: a huge ocean current brings warm water to Europe.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[waermestroemung]]: In Flüssigkeiten und Gasen wird Wärme mit dem strömenden Stoff mitgenommen.</li><li>Warme Flüssigkeiten und Gase haben eine kleinere Dichte und steigen auf, kalte sinken ab.</li><li>Heizt man unten, entsteht ein Kreislauf; heizt man oben, bleibt fast alles ruhig.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[waermestroemung]]：在液体和气体中，热量随着流动的物质一起被带走。</li><li>热的液体和气体密度较小，向上升；冷的向下沉。</li><li>从下面加热会形成循环；从上面加热几乎不流动。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[waermestroemung]]: in liquids and gases heat is carried along by the flowing material.</li><li>Warm liquids and gases have a lower density and rise; cold ones sink.</li><li>Heating from below sets up a circulation; heating from above leaves almost everything still.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum hängen Heizkörper meist unter dem Fenster, nahe am Boden?', zh: '为什么暖气片通常装在窗户下面、靠近地面的地方？', en: 'Why are radiators usually fitted under the window, near the floor?' },
          options: [{ de: 'Die warme Luft steigt auf und setzt einen Luftkreislauf im Zimmer in Gang.', zh: '热空气上升，使房间里的空气循环起来。', en: 'The warm air rises and starts the air circulating in the room.' }, { de: 'Weil dort mehr Platz ist.', zh: '因为那里地方大。', en: 'Because there is more room there.' }, { de: 'Weil warme Luft nach unten sinkt.', zh: '因为热空气会下沉。', en: 'Because warm air sinks.' }],
          answer: 0,
          explain: { de: 'Am Heizkörper erwärmte Luft steigt auf, verteilt sich unter der Decke, kühlt ab und sinkt auf der anderen Seite wieder nach unten. Unten am Boden strömt sie zurück zum Heizkörper. Unter dem Fenster fängt die warme Luft außerdem die kalte Luft ab, die am Glas herabsinkt.', zh: '暖气片旁被加热的空气上升，在天花板下散开，冷却后在房间另一侧下沉，再沿地面流回暖气片。装在窗下还能截住沿玻璃下沉的冷空气。', en: 'Air warmed at the radiator rises, spreads out under the ceiling, cools and sinks again on the other side. Along the floor it flows back to the radiator. Under the window the warm air also catches the cold air sinking down the glass.' }
        },
        {
          q: { de: 'In welchen Stoffen gibt es Wärmeströmung?', zh: '在哪些物质中存在热对流？', en: 'In which materials does convection occur?' },
          options: [{ de: 'In Flüssigkeiten und Gasen', zh: '液体和气体', en: 'In liquids and gases' }, { de: 'Nur in Metallen', zh: '只在金属中', en: 'Only in metals' }, { de: 'Im Vakuum', zh: '真空中', en: 'In a vacuum' }],
          answer: 0,
          explain: { de: 'Bei der Wärmeströmung wandert der warme Stoff selbst mit. Das geht nur in Flüssigkeiten und Gasen, deren Teilchen sich frei verschieben können. In Festkörpern wie Metallen gibt es nur Leitung, im Vakuum nur Strahlung.', zh: '热对流时，热的物质本身在流动。这只能发生在粒子可以自由移动的液体和气体中。金属等固体中只有热传导，真空中只有热辐射。', en: 'In convection the warm material itself moves along. That only works in liquids and gases, whose particles can move freely. In solids such as metals there is only conduction, in a vacuum only radiation.' }
        },
        {
          q: { de: 'Warum steigt warme Luft nach oben?', zh: '为什么热空气会上升？', en: 'Why does warm air rise?' },
          options: [{ de: 'Sie hat eine kleinere Dichte als die kalte Luft um sie herum.', zh: '它的密度比周围的冷空气小。', en: 'It has a lower density than the cold air around it.' }, { de: 'Wärme ist leichter als Kälte.', zh: '热比冷轻。', en: 'Heat is lighter than cold.' }, { de: 'Sie wird von der Sonne angezogen.', zh: '它被太阳吸引。', en: 'It is attracted by the Sun.' }],
          answer: 0,
          explain: { de: 'Warme Luft dehnt sich aus, hat also bei gleicher Masse ein größeres Volumen – ihre Dichte ist kleiner. Die dichtere kalte Luft drängt sich darunter und schiebt sie nach oben, wie Holz im Wasser. „Wärme“ und „Kälte“ haben selbst kein Gewicht.', zh: '暖空气膨胀，同样质量的空气体积更大——密度更小。较密的冷空气挤到下面，把它向上推，就像木头在水中上浮一样。“热”和“冷”本身没有重量。', en: 'Warm air expands, so for the same mass it has a larger volume – its density is smaller. The denser cold air pushes underneath and lifts it up, like wood in water. “Warmth” and “cold” themselves have no weight.' }
        }
      ]
    }
  ]
});
