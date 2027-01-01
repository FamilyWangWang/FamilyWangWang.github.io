/* GM-C07 · Wissen: Farben jenseits des Auges, Streifen und Bildpunkte */
Lab.deep({
  id: 'GM-C07',
  lead: {
    de: 'Ein Satellit ist mehr als eine hohe Kamera. Er misst Licht, das wir nicht sehen, überfliegt die ganze Erde in schmalen Streifen und zerlegt sie in Quadrate. Jede dieser drei Eigenschaften entscheidet, was man erkennen kann.',
    zh: '卫星不只是一台位置很高的相机。它测量我们看不见的光，以窄条带飞遍整个地球，再把地面分成小方块。这三个特点各自决定了能看出什么。',
    en: 'A satellite is more than a high camera. It measures light that we cannot see, flies over the whole Earth in narrow strips and divides it into squares. Each of these three properties decides what can be recognised.'
  },
  seen: {
    de: '<table><tr><th>Fläche</th><th>Rot</th><th>nahes Infrarot</th><th>Index</th></tr><tr><td>gesunde Wiese</td><td>5 %</td><td>45 %</td><td>0,80</td></tr><tr><td>kranke Pflanzen</td><td>9 %</td><td>20 %</td><td>0,38</td></tr><tr><td>Kunstrasen</td><td>6 %</td><td>8 %</td><td>0,14</td></tr><tr><td>See</td><td>3 %</td><td>1 %</td><td>−0,50</td></tr></table>\n\nEin Satellit sah nach einem Tag rund 10 % des Äquators, nach fünf Tagen etwa 52 %, nach 143 Umläufen in zehn Tagen alles. Autos wurden erst mit Bildpunkten von 1 m sichtbar.',
    zh: '<table><tr><th>地块</th><th>红光</th><th>近红外</th><th>指数</th></tr><tr><td>健康草地</td><td>5%</td><td>45%</td><td>0.80</td></tr><tr><td>生病的植物</td><td>9%</td><td>20%</td><td>0.38</td></tr><tr><td>人造草坪</td><td>6%</td><td>8%</td><td>0.14</td></tr><tr><td>湖</td><td>3%</td><td>1%</td><td>−0.50</td></tr></table>\n\n一颗卫星一天后看到赤道的约 10%，五天后约 52%，十天飞 143 圈后看到全部。像素为 1 m 时才看得见汽车。',
    en: '<table><tr><th>area</th><th>red</th><th>near infrared</th><th>index</th></tr><tr><td>healthy meadow</td><td>5%</td><td>45%</td><td>0.80</td></tr><tr><td>sick plants</td><td>9%</td><td>20%</td><td>0.38</td></tr><tr><td>artificial turf</td><td>6%</td><td>8%</td><td>0.14</td></tr><tr><td>lake</td><td>3%</td><td>1%</td><td>−0.50</td></tr></table>\n\nOne satellite saw about 10% of the equator after one day, about 52% after five days, everything after 143 orbits in ten days. Cars only became visible with pixels of 1 m.'
  },
  why: {
    de: '**Woher kommt das Licht für die Bilder?** Von der Sonne. Der Satellit leuchtet nicht selbst, er misst nur, was der Boden zurückwirft. Nachts sieht diese Art von Kamera daher nichts, und Wolken versperren die Sicht. Radarsatelliten wie Sentinel-1 senden eigene Wellen aus. Sie arbeiten auch bei Nacht und durch Wolken hindurch.\n\n**Was ist nahes Infrarot?** Licht mit etwas größerer Wellenlänge als Rot, bei Sentinel-2 etwa 840 Nanometer. Unser Auge hat dafür keine Sinneszellen. Mit Körperwärme hat es nichts zu tun: Die Strahlung, die eine Wärmebildkamera zeigt, hat noch viel größere Wellenlängen.\n\n**Warum leuchten gesunde Blätter darin so stark?** Der grüne Farbstoff Chlorophyll braucht Rot und Blau für die Fotosynthese, Infrarot kann er nicht nutzen. Im Inneren des Blattes liegen viele kleine Hohlräume zwischen den Zellen. An jeder Grenze zwischen Zelle und Luft wird Licht gestreut. So kommt fast die Hälfte wieder heraus. Welkt das Blatt, fallen die Hohlräume zusammen, und der Effekt lässt nach. Oft sieht man das im Infrarot früher als mit dem Auge.\n\n**Warum teilt man durch die Summe?** Eine Wiese im Schatten wirft von allem weniger zurück, vielleicht halb so viel Rot und halb so viel Infrarot. Die Differenz halbiert sich, die Summe aber auch. Der Quotient bleibt gleich. So vergleicht man Hänge in der Sonne mit Hängen im Schatten und Bilder vom Morgen mit solchen vom Mittag. Der Index heißt **NDVI** und liegt immer zwischen −1 und 1.\n\n**Warum fliegt er über die Pole?** Ein Satellit über dem Äquator sähe immer nur die Tropen. Führt die Bahn dagegen fast über die Pole, dreht sich die ganze Erde nach und nach darunter hindurch. In rund 100 Minuten dreht sie sich um etwa 25 Grad weiter. Am Äquator sind das fast 2800 km, viel mehr als die Streifenbreite von 290 km. Die Lücken schließen sich erst in den folgenden Tagen.\n\n**Warum überfliegt er jeden Ort zur selben Tageszeit?** Die Bahn ist so geneigt, dass sie sich im Jahr genau einmal mit der Sonne mitdreht. Dadurch fallen die Schatten in allen Bildern ähnlich, hier am Vormittag gegen halb elf. Das macht Vergleiche leichter. Weiter im Norden überlappen sich die Streifen übrigens, deshalb gibt es von Deutschland öfter Bilder als vom Äquator. Sentinel-2 fotografiert außerdem nur Land und Küsten, das offene Meer bleibt meist leer.\n\n**Was passiert in einem Bildpunkt?** Der Sensor sammelt alles Licht von einem Quadrat von 10 m Seite und liefert eine einzige Zahl je Farbe. Ein rotes Auto auf grauer Straße macht das Quadrat nur ein wenig rötlicher. Ein Waldrand ergibt eine Mischung, die weder Wald noch Wiese ist. Vergrößern hilft nicht, denn die Einzelheiten wurden nie gemessen.\n\n**Warum baut man nicht einfach feinere Kameras?** Es gibt sie, mit Bildpunkten von etwa 30 cm. Aber halb so große Seitenlänge bedeutet viermal so viele Punkte und vierfache Datenmenge. Der Streifen wird schmaler, und bis zum nächsten Überflug kann mehr Zeit vergehen. Jeder Satellit ist ein Kompromiss zwischen Schärfe, Breite und Häufigkeit.\n\n**Kann man dem Bild blind vertrauen?** Nein. Ob Bäume krank oder nur durstig sind, sagt der Index nicht. Fachleute gehen an einigen Stellen nachsehen und vergleichen. Das nennt man **Bodenkontrolle**. Erst dann wird aus Farben eine Karte.',
    zh: '**图像的光从哪里来？** 来自太阳。卫星自己不发光，只测量地面反射的光。所以这种相机夜里什么也看不见，云也会挡住视线。像 Sentinel-1 这样的雷达卫星自己发出电波，夜里和隔着云也能工作。\n\n**近红外是什么？** 是波长比红光稍长的光，在 Sentinel-2 上约 840 纳米。我们的眼睛没有感受它的细胞。它和体温无关：热像仪显示的辐射，波长还要长得多。\n\n**健康的叶子为什么在近红外里这么亮？** 绿色的叶绿素用红光和蓝光进行光合作用，用不上红外线。叶子内部的细胞之间有许多小空隙，光在每个细胞与空气的交界处散射，于是将近一半又跑了出来。叶子枯萎时空隙塌陷，这种效果就减弱。在红外线里往往比用眼睛更早看出来。\n\n**为什么要除以和？** 阴影里的草地，各种光都反射得少，也许红光和红外都减半。差减半，和也减半，商却不变。这样就能把向阳坡和背阴坡、早晨和中午的图像拿来比较。这个指数叫 **NDVI**，总在 −1 与 1 之间。\n\n**为什么要飞过两极？** 赤道上空的卫星永远只能看到热带。如果轨道几乎经过两极，整个地球就会慢慢从它下面转过去。约 100 分钟里，地球转过约 25 度，在赤道上就是将近 2800 km，远远超过 290 km 的条带宽度。空隙要在以后几天才补上。\n\n**为什么总在一天中的同一时刻经过？** 轨道的倾斜角选得恰好，使它一年里正好随太阳转一圈。这样所有图像里的影子都差不多，这里是上午十点半左右，便于比较。另外，越往北条带越重叠，所以德国的图像比赤道更多。Sentinel-2 只拍陆地和沿海，开阔的大洋大多是空白。\n\n**一个像素里发生了什么？** 传感器把边长 10 m 的方块里的光全部收集起来，每种颜色只给出一个数。灰色路上的红汽车，只让方块稍稍偏红。森林边缘得到的是混合色，既不是森林也不是草地。放大没有用，因为细节从来没有被测量过。\n\n**为什么不干脆造更精细的相机？** 有这样的相机，像素约 30 cm。但边长减半，就有四倍的像素、四倍的数据。条带变窄，到下一次经过可能要等更久。每颗卫星都是清晰度、宽度和频率之间的折中。\n\n**图像可以完全相信吗？** 不行。树是病了还是只是缺水，指数说不出来。专业人员会到一些地点实地查看、比较，这叫**地面验证**。做完这一步，颜色才能变成地图。',
    en: '**Where does the light for the pictures come from?** From the sun. The satellite does not shine itself, it only measures what the ground throws back. At night this kind of camera therefore sees nothing, and clouds block the view. Radar satellites such as Sentinel-1 send out their own waves. They also work at night and through clouds.\n\n**What is near infrared?** Light with a somewhat longer wavelength than red, on Sentinel-2 about 840 nanometres. Our eye has no sensory cells for it. It has nothing to do with body heat: the radiation that a thermal camera shows has much longer wavelengths still.\n\n**Why do healthy leaves shine so strongly in it?** The green pigment chlorophyll needs red and blue for photosynthesis, it cannot use infrared. Inside the leaf there are many small hollows between the cells. At every boundary between cell and air light is scattered. So almost half of it comes out again. If the leaf wilts, the hollows collapse, and the effect fades. Often this can be seen in infrared earlier than with the eye.\n\n**Why divide by the sum?** A meadow in the shade throws back less of everything, perhaps half as much red and half as much infrared. The difference is halved, but so is the sum. The quotient stays the same. So slopes in the sun can be compared with slopes in the shade, and pictures from the morning with those from noon. The index is called **NDVI** and always lies between −1 and 1.\n\n**Why does it fly over the poles?** A satellite above the equator would only ever see the tropics. If the path leads almost over the poles, however, the whole Earth gradually turns through below it. In about 100 minutes it turns on by about 25 degrees. At the equator that is almost 2800 km, much more than the strip width of 290 km. The gaps only close in the following days.\n\n**Why does it fly over every place at the same time of day?** The path is tilted so that it turns along with the sun exactly once a year. So the shadows fall similarly in all pictures, here in the morning at about half past ten. This makes comparisons easier. Further north, by the way, the strips overlap, so there are pictures of Germany more often than of the equator. Sentinel-2 also photographs only land and coasts, the open sea mostly stays blank.\n\n**What happens in a pixel?** The sensor collects all the light from a square with sides of 10 m and delivers a single number per colour. A red car on a grey road makes the square only a little more reddish. The edge of a forest gives a mixture that is neither forest nor meadow. Enlarging does not help, for the details were never measured.\n\n**Why not simply build finer cameras?** They exist, with pixels of about 30 cm. But half the side length means four times as many pixels and four times the amount of data. The strip gets narrower, and more time may pass until the next flyover. Every satellite is a compromise between sharpness, width and frequency.\n\n**Can the picture be trusted blindly?** No. Whether trees are sick or just thirsty, the index does not say. Experts go and look at some places and compare. This is called **ground truthing**. Only then do colours become a map.'
  },
  formula: {
    intro: { de: 'Vegetationsindex:', zh: '植被指数：', en: 'Vegetation index:' },
    eq: 'NDVI = (I − R) : (I + R)',
    read: { de: 'Unterschied von Infrarot und Rot, geteilt durch ihre Summe.', zh: '红外与红光之差除以它们的和。', en: 'Difference of infrared and red divided by their sum.' },
    symbols: [
      ['I', { de: 'zurückgeworfener Anteil im nahen Infrarot', zh: '近红外的反射比例', en: 'share thrown back in the near infrared' }],
      ['R', { de: 'zurückgeworfener Anteil im Rot', zh: '红光的反射比例', en: 'share thrown back in red' }]
    ],
    example: {
      de: 'Gesunde Wiese: (45 − 5) : (45 + 5) = 40 : 50 = 0,80.',
      zh: '健康草地：(45 − 5) ÷ (45 + 5) = 40 ÷ 50 = 0.80。',
      en: 'Healthy meadow: (45 − 5) : (45 + 5) = 40 : 50 = 0.80.'
    },
    deeper: {
      de: 'Warum der Index nicht von der Helligkeit abhängt: Trifft nur der Bruchteil k des Lichts auf, misst man k · I und k · R. Im Quotienten (kI − kR) : (kI + kR) lässt sich k ausklammern und kürzen. In Wirklichkeit streut die Luft zusätzlich Licht ins Bild, deshalb rechnet man sie vorher heraus.',
      zh: '为什么指数与亮度无关：如果只有比例 k 的光照到地面，测得的是 k × I 和 k × R。在商 (kI − kR) ÷ (kI + kR) 里，k 可以提出来约掉。实际上空气还会把散射光加进图像，所以要先把它扣除。',
      en: 'Why the index does not depend on brightness: if only the fraction k of the light arrives, you measure k · I and k · R. In the quotient (kI − kR) : (kI + kR) k can be factored out and cancelled. In reality the air also scatters light into the picture, so it is calculated out beforehand.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Falschfarbenbilder sind gefälscht.“', zh: '“假彩色图像是伪造的。”', en: '“False-colour pictures are faked.”' },
      fix: {
        de: 'Die Messwerte sind echt. Nur die Zuordnung der Farben ist gewählt, damit wir Unsichtbares sehen.',
        zh: '测量值是真实的，只是人为选定了颜色的对应，让我们看到看不见的东西。',
        en: 'The measured values are real. Only the choice of colours is made so that we can see the invisible.'
      }
    },
    {
      claim: { de: '„Man muss ein Satellitenbild nur stark genug vergrößern.“', zh: '“卫星图只要放得够大就行。”', en: '“You only have to enlarge a satellite picture enough.”' },
      fix: {
        de: 'Dann werden nur die Quadrate größer. Was kleiner ist als ein Bildpunkt, geht in der Mischung unter.',
        zh: '那只是让方块变大。比像素小的东西会淹没在混合色里。',
        en: 'Then only the squares get larger. What is smaller than a pixel is lost in the mixture.'
      }
    },
    {
      claim: { de: '„Satelliten sehen jeden Ort live.“', zh: '“卫星能实时看到每个地方。”', en: '“Satellites see every place live.”' },
      fix: {
        de: 'Sentinel-2 kommt nur alle paar Tage vorbei. Die Karten im Handy sind oft Monate oder Jahre alt.',
        zh: 'Sentinel-2 每隔几天才经过一次。手机地图里的图像常常是几个月甚至几年前的。',
        en: 'Sentinel-2 only comes past every few days. The maps on your phone are often months or years old.'
      }
    }
  ],
  life: {
    de: '**Fernbedienung:** Ihre Lampe sendet nahes Infrarot. Manche Handykameras zeigen es als violettes Leuchten, das Auge sieht nichts.\n\n**Landwirtschaft:** Traktoren lesen Karten aus solchen Bildern und düngen nur dort stärker, wo Pflanzen es brauchen.\n\n**Katastrophenhilfe:** Nach Hochwasser oder Erdbeben werden innerhalb weniger Stunden oder Tage Schadenskarten erstellt.\n\n**Wald:** Die Folgen von Dürre und Borkenkäfer im Harz lassen sich Jahr für Jahr im Bild verfolgen.',
    zh: '**遥控器：** 它的灯发出近红外线。有些手机相机把它显示成紫色的亮点，眼睛却什么也看不到。\n\n**农业：** 拖拉机读取由这种图像制成的地图，只在植物需要的地方多施肥。\n\n**灾害救援：** 洪水或地震之后，几小时到几天内就能做出受灾地图。\n\n**森林：** 哈茨山的干旱和小蠹虫造成的后果，可以在图像上逐年追踪。',
    en: '**Remote control:** its lamp sends out near infrared. Some phone cameras show it as a violet glow, the eye sees nothing.\n\n**Farming:** tractors read maps made from such pictures and fertilise more only where plants need it.\n\n**Disaster relief:** after floods or earthquakes damage maps are made within a few hours or days.\n\n**Forest:** the effects of drought and bark beetles in the Harz mountains can be followed in pictures year by year.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Fläche wirft 24 % Infrarot und 8 % Rot zurück. Ein Jahr später sind es 12 % und 4 %, weil sie im Schatten liegt. Wie ändert sich der Index?',
        zh: '某块地反射 24% 红外和 8% 红光。一年后因为处在阴影中，变成 12% 和 4%。指数怎样变化？',
        en: 'An area throws back 24% infrared and 8% red. A year later it is 12% and 4% because it lies in the shade. How does the index change?'
      },
      options: [
        { de: 'Er halbiert sich.', zh: '减半。', en: 'It is halved.' },
        { de: 'Er verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Er bleibt 0,5.', zh: '仍是 0.5。', en: 'It stays 0.5.' }
      ],
      answer: 2,
      explain: { de: '16 : 32 und 8 : 16 ergeben beide 0,5.', zh: '16 ÷ 32 和 8 ÷ 16 都等于 0.5。', en: '16 : 32 and 8 : 16 both give 0.5.' }
    },
    {
      q: {
        de: 'Die Bildpunkte einer Kamera werden von 10 m auf 5 m Seitenlänge verkleinert. Wie viele braucht man für dieselbe Fläche?',
        zh: '相机像素的边长从 10 m 缩小到 5 m。同样的面积需要多少像素？',
        en: 'The pixels of a camera are reduced from a side length of 10 m to 5 m. How many are needed for the same area?'
      },
      options: [
        { de: 'viermal so viele', zh: '四倍', en: 'four times as many' },
        { de: 'doppelt so viele', zh: '两倍', en: 'twice as many' },
        { de: 'halb so viele', zh: '一半', en: 'half as many' }
      ],
      answer: 0,
      explain: { de: 'Zweimal so viele in jeder der beiden Richtungen.', zh: '两个方向各多一倍。', en: 'Twice as many in each of the two directions.' }
    },
    {
      q: {
        de: 'Ein Helfer braucht mitten in der Nacht bei dichten Wolken ein Bild der Überschwemmung. Welcher Satellit hilft?',
        zh: '救援人员在多云的深夜需要洪水的图像。哪种卫星有用？',
        en: 'A helper needs a picture of the flood in the middle of the night with thick clouds. Which satellite helps?'
      },
      options: [
        { de: 'einer mit sehr scharfer Farbkamera', zh: '带极清晰彩色相机的', en: 'one with a very sharp colour camera' },
        { de: 'ein Radarsatellit', zh: '雷达卫星', en: 'a radar satellite' },
        { de: 'einer mit Infrarotkamera wie Sentinel-2', zh: '像 Sentinel-2 那样带红外相机的', en: 'one with an infrared camera such as Sentinel-2' }
      ],
      answer: 1,
      explain: {
        de: 'Er sendet eigene Wellen, die Wolken durchdringen. Die anderen brauchen Sonnenlicht und freie Sicht.',
        zh: '它自己发出能穿透云层的电波。其他的需要阳光和无遮挡的视线。',
        en: 'It sends its own waves, which pass through clouds. The others need sunlight and a clear view.'
      }
    }
  ],
  ledger: [
    { v: 0.8, calc: () => 40 / 50, note: '' },
    { v: 0.38, calc: () => 11 / 29, note: '' },
    { v: 0.14, calc: () => 2 / 14, note: '' },
    { v: -0.5, calc: () => -2 / 4, note: '' },
    { v: 10, calc: () => 100 * 14 * 290 / 40075, note: '%' },
    { v: 52, calc: () => 100 * 72 * 290 / 40075, note: '%' },
    { v: 25, calc: () => 10 * 24 / 143 * 15, note: '°' },
    { v: 2800, calc: () => Math.round(40075 / 14.3 / 100) * 100, note: 'km' },
    { v: 0.5, calc: () => 16 / 32, note: '' }
  ]
});
