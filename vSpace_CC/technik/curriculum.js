/* Technik – Lehrplan / 技术课程表 / engineering curriculum.

   Topics where you have to look inside a thing to understand it: bridges, arches, locks, gearboxes, clocks, engines.
   Already elsewhere: gears and gear shifting M-B12, pulleys M-B06, hydraulics M-C10, four-stroke engine W-C11, water wheel M-C15,
   wind turbine E-C10, the four-bar linkage as a figure (maths G-B).
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Two-letter prefixes: TB (Bauwerke) / TM (Maschinen). */
(window.CURRICULA = window.CURRICULA || {}).technik = {
  fields: [
    {
      id: 'bauwerke', prefix: 'TB', dir: 'bauwerke', color: '#a8572c', icon: 'bridge',
      name: { de: 'Bauwerke', zh: '建筑结构', en: 'Structures' },
      desc: { de: 'Brücken belasten, Kräfte in Stäben sichtbar machen und Bögen aus losen Steinen bauen, die sich selbst halten.',
              zh: '给桥加载重物，让杆里的力显现出来，用散石块搭起能自己站住的拱。',
              en: 'Load bridges, make the forces in bars visible and build arches from loose stones that hold themselves up.' },
      lessons: [
        ['B01', 'Die Fachwerkbrücke: Warum Dreiecke?', '桁架桥：为什么用三角形？', 'The truss bridge: why triangles?', { status: 'ready', deep: true, pre: ['M-B01'] }],
        ['B02', 'Der Balken: Warum sind Träger wie ein I geformt?', '梁：钢梁为什么像字母 I？', 'The beam: why are girders shaped like an I?', { status: 'ready', deep: true, pre: ['TB-B01'] }],
        ['B03', 'Der Turmkran: Warum kippt er nicht um?', '塔吊：为什么不会倒？', 'The tower crane: why does it not tip over?', { status: 'ready', deep: true, pre: ['M-B01'] }],
        ['B04', 'Die Tunnelbohrmaschine: ein Wurm, der sein Rohr mitbaut', '盾构机：边走边造管道的虫子', 'The tunnel boring machine: a worm that builds its own tube', { status: 'ready', deep: true }],
        ['B05', 'Die Papierbrücke: Ein Blatt trägt mehr, wenn du es faltest', '纸桥：折一折，一张纸就能承重', 'The paper bridge: a sheet carries more when folded', { status: 'ready', deep: true, pre: ['TB-B02'] }],
        ['C01', 'Der Bogen: Steine, die sich selbst halten', '石拱：自己站住的石块', 'The arch: stones that hold themselves up', { status: 'ready', deep: true }],
        ['C02', 'Die Hängebrücke: alles hängt am Seil', '悬索桥：全靠一根缆', 'The suspension bridge: everything hangs on a cable', { status: 'ready', deep: true, pre: ['TB-C01'] }],
        ['C03', 'Hochhaus im Erdbeben', '地震中的高楼', 'High-rise in an earthquake', { status: 'ready', deep: true }],
        ['C04', 'Stahlbeton: zwei Schwächen, ein starker Baustoff', '钢筋混凝土：两个弱点，一种强材料', 'Reinforced concrete: two weaknesses, one strong material', { status: 'ready', deep: true, pre: ['TB-B02'] }],
        ['C05', 'Die Kuppel: Warum das Pantheon ein Loch haben darf', '穹顶：万神殿为什么可以开个洞', 'The dome: why the Pantheon may have a hole', { status: 'ready', deep: true, pre: ['TB-C01'] }]
      ]
    },
    {
      id: 'maschinen', prefix: 'TM', dir: 'maschinen', color: '#4a5f7a', icon: 'gear',
      name: { de: 'Maschinen', zh: '机器', en: 'Machines' },
      desc: { de: 'In Schlösser, Getriebe, Uhren und Dampfmaschinen hineinschauen und einem 3D-Drucker bei der Arbeit zusehen.',
              zh: '看看锁、差速器、摆钟和蒸汽机的内部，观察 3D 打印机怎样工作。',
              en: 'Look inside locks, gearboxes, clocks and steam engines and watch a 3D printer at work.' },
      lessons: [
        ['B01', 'Das Türschloss: Was der Schlüssel verrät', '门锁：钥匙的秘密', 'The door lock: what the key gives away', { status: 'ready', deep: true }],
        ['B02', '3D-Druck: Schicht auf Schicht', '3D 打印：一层又一层', '3D printing: layer upon layer', { status: 'ready', deep: true }],
        ['B03', 'Das Kugellager: rollen statt reiben', '滚珠轴承：用滚动代替摩擦', 'The ball bearing: rolling instead of rubbing', { status: 'ready', deep: true }],
        ['B04', 'Die Schraube: eine aufgewickelte Rampe', '螺旋：卷起来的斜坡', 'The screw: a ramp wound up', { status: 'ready', deep: true }],
        ['B05', 'Die Nähmaschine: der Trick mit der Schlinge', '缝纫机：线圈的窍门', 'The sewing machine: the trick with the loop', { status: 'ready', deep: true }],
        ['B06', 'Der Aufzug: Gegengewicht und Fangvorrichtung', '电梯：对重与安全钳', 'The lift: counterweight and safety gear', { status: 'ready', deep: true, pre: ['M-B06'] }],
        ['B07', 'Der Baggerarm: drei Gelenke, drei Zylinder', '挖掘机的手臂：三个关节，三个油缸', 'The excavator arm: three joints, three cylinders', { status: 'ready', deep: true }],
        ['B08', 'Segeln: im Zickzack gegen den Wind', '帆船：走之字形逆风前进', 'Sailing: zigzagging against the wind', { status: 'ready', deep: true }],
        ['B09', 'Das Fahrradrad: dünne Speichen, die nur ziehen', '自行车轮：只会拉的细辐条', 'The bicycle wheel: thin spokes that only pull', { status: 'ready', deep: true }],
        ['B10', 'Der Reißverschluss: kleine Zähne und ein Keil', '拉链：小牙齿和楔子', 'The zip: small teeth and a wedge', { status: 'ready', deep: true }],
        ['B11', 'Die Rolltreppe: Stufen, die immer waagerecht bleiben', '自动扶梯：始终水平的台阶', 'The escalator: steps that always stay level', { status: 'ready', deep: true }],
        ['C01', 'Das Differential: zwei Räder, zwei Geschwindigkeiten', '差速器：两只轮子，两种速度', 'The differential: two wheels, two speeds', { status: 'ready', deep: true, pre: ['M-B12'] }],
        ['C02', 'Die Pendeluhr: Zeit in kleinen Portionen', '摆钟：把时间分成小份', 'The pendulum clock: time in small portions', { status: 'ready', deep: true, pre: ['M-B12', 'S-C02'] }],
        ['C03', 'Die Dampfmaschine: vom Hin und Her zur Drehung', '蒸汽机：从往复到旋转', 'The steam engine: from to and fro to turning', { status: 'ready', deep: true }],
        ['C04', 'Das Planetengetriebe: ein Satz Räder, viele Gänge', '行星齿轮：一组齿轮，多个挡位', 'The planetary gear: one set of wheels, many gears', { status: 'ready', deep: true, pre: ['TM-C01'] }],
        ['C05', 'Der Quadrokopter: fliegen mit vier Rotoren', '四旋翼无人机：用四个旋翼飞行', 'The quadcopter: flying with four rotors', { status: 'ready', deep: true }],
        ['C06', 'Das Strahltriebwerk: saugen, pressen, brennen, blasen', '喷气发动机：吸气、压缩、燃烧、喷出', 'The jet engine: suck, squeeze, burn, blow', { status: 'ready', deep: true, pre: ['TM-C03'] }],
        ['C07', 'Raketenstufen: Ballast abwerfen', '多级火箭：扔掉包袱', 'Rocket stages: dropping dead weight', { status: 'ready', deep: true }],
        ['C08', 'Der Hubschrauber: steuern mit der Taumelscheibe', '直升机：用倾斜盘操纵', 'The helicopter: steering with the swash plate', { status: 'ready', deep: true, pre: ['TM-C05'] }],
        ['C09', 'Der Roboterarm: rückwärts gerechnet', '机械臂：倒着算', 'The robot arm: calculated backwards', { status: 'ready', deep: true }],
        ['C10', 'Das Schaltgetriebe: Warum kracht es nicht?', '手动变速箱：换挡为什么不打齿？', 'The manual gearbox: why does it not crunch?', { status: 'ready', deep: true, pre: ['M-B12'] }],
        ['C11', 'Die Scheibenbremse: Wie zwei Finger ein Fahrrad anhalten', '碟刹：两根手指怎样刹住自行车', 'The disc brake: how two fingers stop a bicycle', { status: 'ready', deep: true, pre: ['M-C10'] }]
      ]
    },
    {
      id: 'geraete', prefix: 'TG', dir: 'geraete', color: '#2f7a72', icon: 'chip',
      name: { de: 'Geräte im Alltag', zh: '身边的设备', en: 'Everyday devices' },
      desc: { de: 'Dem Touchscreen, dem Spülkasten, der Satellitennavigation und dem Induktionsfeld auf die Schliche kommen.',
              zh: '弄清触摸屏、马桶水箱、卫星导航和电磁炉的秘密。',
              en: 'Find out the secrets of the touchscreen, the cistern, satellite navigation and the induction hob.' },
      lessons: [
        ['B01', 'Der Touchscreen: Wie merkt das Glas deinen Finger?', '触摸屏：玻璃怎么知道手指在哪里？', 'The touchscreen: how does the glass notice your finger?', { status: 'ready', deep: true }],
        ['B02', 'Der Staubsauger ohne Beutel: Staub aus der Kurve werfen', '无袋吸尘器：把灰尘甩出去', 'The bagless vacuum cleaner: throwing dust out of the bend', { status: 'ready', deep: true }],
        ['B03', 'Der Spülkasten: ein Regler ganz ohne Strom', '抽水马桶水箱：不用电的调节器', 'The toilet cistern: a controller without any electricity', { status: 'ready', deep: true }],
        ['B04', 'Der Kugelschreiber: eine rollende Kugel in Tinte', '圆珠笔：在油墨里滚动的小球', 'The ballpoint pen: a ball rolling in ink', { status: 'ready', deep: true }],
        ['B05', 'Der Strichcode: Was piept an der Kasse?', '条形码：收银台为什么会“嘀”？', 'The bar code: what beeps at the checkout?', { status: 'ready', deep: true }],
        ['B06', 'Der Rauchmelder: Alarm, wenn Licht um die Ecke kommt', '烟雾报警器：光拐弯了就报警', 'The smoke alarm: it sounds when light comes round the corner', { status: 'ready', deep: true }],
        ['C01', 'Der LCD-Bildschirm: Licht an- und ausdrehen', '液晶屏：把光“拧”开和“拧”关', 'The LCD screen: twisting light on and off', { status: 'ready', deep: true }],
        ['C02', 'Satellitennavigation: Wo bin ich?', '卫星导航：我在哪里？', 'Satellite navigation: where am I?', { status: 'ready', deep: true }],
        ['C03', 'Kopfhörer gegen Lärm: Schall löscht Schall', '降噪耳机：用声音消灭声音', 'Noise-cancelling headphones: sound wipes out sound', { status: 'ready', deep: true }],
        ['C04', 'Das Induktionsfeld: Der Topf heizt sich selbst', '电磁炉：锅自己发热', 'The induction hob: the pot heats itself', { status: 'ready', deep: true }],
        ['C05', 'Der Mikrowellenherd: heiße Flecken im Abstand einer halben Welle', '微波炉：相隔半个波长的热点', 'The microwave oven: hot spots half a wave apart', { status: 'ready', deep: true }]
      ]
    }
  ]
};
