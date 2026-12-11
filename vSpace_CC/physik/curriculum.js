/* Physik – Lehrplan / 物理课程表 / physics curriculum.

   Each lesson row: [code, German title, Chinese title, English title, options?]
     code     level letter + number, e.g. 'B03'  →  lesson id 'E-B03' (prefix + '-' + code)
     options  { status: 'ready' | 'planned', pre: ['E-A01', ...] }
   A ready lesson lives in physik/<field dir>/lessons/<id>.js.
   Levels (A–D) are shared by all subjects and defined in subjects.js.
   Lesson-id prefixes and field ids must be unique across ALL subjects (core.js warns otherwise).
   To add a lesson: write the file, then set its status to 'ready' here. */
(window.CURRICULA = window.CURRICULA || {}).physik = {
  fields: [
    {
      id: 'elektrik', prefix: 'E', dir: 'elektrik', color: '#b07c14', icon: 'bolt',
      name: { de: 'Elektrizität & Magnetismus', zh: '电与磁', en: 'Electricity & Magnetism' },
      desc: { de: 'Stromkreise bauen, messen und verstehen – bis zu Feldern und Induktion.',
              zh: '搭电路、测电流电压，一直学到电场、磁场和电磁感应。',
              en: 'Build and measure circuits – all the way to fields and induction.' },
      lessons: [
        ['A01', 'Der einfache Stromkreis', '简单电路', 'The simple circuit', { status: 'ready' }],
        ['A02', 'Leiter und Isolatoren', '导体与绝缘体', 'Conductors and insulators', { status: 'ready', pre: ['E-A01'] }],
        ['A03', 'Magnete und ihre Pole', '磁铁与磁极', 'Magnets and their poles', { status: 'ready' }],
        ['A04', 'Magnetfeld und Kompass', '磁场与指南针', 'Magnetic field and compass', { status: 'ready', pre: ['E-A03'] }],
        ['B01', 'Schaltzeichen und Schaltpläne', '电路符号与电路图', 'Circuit symbols and diagrams', { status: 'ready', pre: ['E-A01'] }],
        ['B02', 'UND- und ODER-Schaltung', '与电路和或电路', 'AND and OR circuits', { status: 'ready', pre: ['E-B01'] }],
        ['B03', 'Reihen- und Parallelschaltung', '串联与并联', 'Series and parallel circuits', { status: 'ready', pre: ['E-A01'] }],
        ['B04', 'Die Stromstärke messen', '测量电流', 'Measuring current', { status: 'ready', pre: ['E-B03'] }],
        ['B05', 'Die Spannung messen', '测量电压', 'Measuring voltage', { status: 'ready', pre: ['E-B04'] }],
        ['B06', 'Widerstand und ohmsches Gesetz', '电阻与欧姆定律', "Resistance and Ohm's law", { status: 'ready', pre: ['E-B05'] }],
        ['B07', 'Kurzschluss, Sicherung, Sicherheit', '短路、保险丝与用电安全', 'Short circuit, fuses and safety', { status: 'ready', pre: ['E-B03'] }],
        ['C01', 'Elektrische Leistung und Energie', '电功率与电能', 'Electric power and energy', { status: 'ready', pre: ['E-B06'] }],
        ['C02', 'Widerstände kombinieren', '电阻的串联与并联', 'Combining resistors', { status: 'ready', pre: ['E-B06'] }],
        ['C03', 'Der Elektromagnet', '电磁铁', 'The electromagnet', { status: 'ready', pre: ['E-A04'] }],
        ['C04', 'Der Elektromotor', '电动机', 'The electric motor', { status: 'ready', pre: ['E-C03'] }],
        ['C05', 'Elektromagnetische Induktion', '电磁感应', 'Electromagnetic induction', { status: 'ready', pre: ['E-C03'] }],
        ['C06', 'Generator und Wechselstrom', '发电机与交流电', 'Generator and alternating current', { status: 'ready', pre: ['E-C05'] }],
        ['C07', 'Der Transformator', '变压器', 'The transformer', { status: 'ready', pre: ['E-C06'] }],
        ['D01', 'Ladung und elektrisches Feld', '电荷与电场', 'Charge and electric field', { status: 'ready' }],
        ['D02', 'Der Kondensator', '电容器', 'The capacitor', { status: 'ready', pre: ['E-D01'] }],
        ['D03', 'Elektronen im elektrischen Feld', '电场中的电子', 'Electrons in an electric field', { status: 'ready', pre: ['E-D01'] }],
        ['D04', 'Die Lorentzkraft', '洛伦兹力', 'The Lorentz force', { status: 'ready', pre: ['E-C03'] }],
        ['D05', 'Geladene Teilchen im Magnetfeld', '磁场中的带电粒子', 'Charged particles in a magnetic field', { status: 'ready', pre: ['E-D04'] }],
        ['D06', 'Induktionsgesetz und lenzsche Regel', '法拉第电磁感应定律与楞次定律', "Faraday's law and Lenz's rule", { status: 'ready', pre: ['E-C05'] }],
        ['D07', 'Der elektromagnetische Schwingkreis', 'LC 振荡电路', 'The LC oscillator', { status: 'ready', pre: ['E-D02', 'E-D06'] }],
        ['D08', 'Halbleiter und Diode', '半导体与二极管', 'Semiconductors and the diode', { status: 'ready', pre: ['E-D01'] }],
        ['D09', 'Der Transistor als Schalter', '晶体管作开关', 'The transistor as a switch', { status: 'ready', pre: ['E-D08'] }],
        ['D10', 'Spule und Kondensator im Wechselstromkreis', '交流电路中的线圈与电容器', 'Coil and capacitor in AC circuits', { status: 'ready', pre: ['E-C06', 'E-D02'] }],
        ['D11', 'Der Hertzsche Dipol', '赫兹偶极子', 'The Hertzian dipole', { status: 'ready', pre: ['E-D07', 'S-D02'] }],
        ['D12', 'Magnetfeld einer Spule und Erdmagnetfeld', '通电线圈的磁场与地磁场', "The field of a coil and Earth's magnetic field", { status: 'ready', pre: ['E-C03'] }],
        ['D13', 'Potential und Äquipotentiallinien', '电势与等势线', 'Potential and equipotential lines', { status: 'ready', pre: ['E-D01'] }]
      ]
    },
    {
      id: 'optik', prefix: 'O', dir: 'optik', color: '#6b4fb3', icon: 'lens',
      name: { de: 'Optik', zh: '光学', en: 'Optics' },
      desc: { de: 'Licht, Schatten, Spiegel und Linsen – bis zu Interferenz und Photoeffekt.',
              zh: '光与影、镜子和透镜，一直学到干涉和光电效应。',
              en: 'Light, shadows, mirrors and lenses – up to interference and the photoelectric effect.' },
      lessons: [
        ['A01', 'Lichtquellen und Lichtausbreitung', '光源与光的传播', 'Light sources and how light travels', { status: 'ready' }],
        ['A02', 'Licht und Schatten', '光与影', 'Light and shadow', { status: 'ready', pre: ['O-A01'] }],
        ['A03', 'Wie wir sehen', '我们怎样看见物体', 'How we see', { status: 'ready', pre: ['O-A01'] }],
        ['B01', 'Kernschatten, Halbschatten, Finsternisse', '本影、半影与日食月食', 'Umbra, penumbra and eclipses', { status: 'ready', pre: ['O-A02'] }],
        ['B02', 'Das Reflexionsgesetz', '反射定律', 'The law of reflection', { status: 'ready', pre: ['O-A01'] }],
        ['B03', 'Bilder am ebenen Spiegel', '平面镜成像', 'Images in a plane mirror', { status: 'ready', pre: ['O-B02'] }],
        ['B04', 'Die Brechung des Lichts', '光的折射', 'Refraction of light', { status: 'ready', pre: ['O-B02'] }],
        ['B05', 'Totalreflexion', '全反射', 'Total internal reflection', { status: 'ready', pre: ['O-B04'] }],
        ['B06', 'Sammellinsen und Bilder', '凸透镜成像', 'Converging lenses and images', { status: 'ready', pre: ['O-B04'] }],
        ['B07', 'Auge und Brille', '眼睛与眼镜', 'The eye and glasses', { status: 'ready', pre: ['O-B06'] }],
        ['B08', 'Farben und Spektrum', '颜色与光谱', 'Colours and the spectrum', { status: 'ready', pre: ['O-B04'] }],
        ['C01', 'Die Linsengleichung', '透镜成像公式', 'The lens equation', { status: 'ready', pre: ['O-B06'] }],
        ['C02', 'Zerstreuungslinsen', '凹透镜', 'Diverging lenses', { status: 'ready', pre: ['O-B06'] }],
        ['C03', 'Lupe und Mikroskop', '放大镜与显微镜', 'Magnifier and microscope', { status: 'ready', pre: ['O-C01'] }],
        ['C04', 'Das Fernrohr', '望远镜', 'The telescope', { status: 'ready', pre: ['O-C01'] }],
        ['D01', 'Licht als Welle: Huygens', '光的波动性：惠更斯原理', 'Light as a wave: Huygens', { status: 'ready', pre: ['S-D02'] }],
        ['D02', 'Beugung', '光的衍射', 'Diffraction', { status: 'ready', pre: ['O-D01'] }],
        ['D03', 'Interferenz am Doppelspalt', '双缝干涉', 'Double-slit interference', { status: 'ready', pre: ['O-D02'] }],
        ['D04', 'Das optische Gitter', '光栅', 'The diffraction grating', { status: 'ready', pre: ['O-D03'] }],
        ['D05', 'Polarisation', '偏振', 'Polarisation', { status: 'ready', pre: ['O-D01'] }],
        ['D06', 'Der Photoeffekt', '光电效应', 'The photoelectric effect', { status: 'ready', pre: ['O-D03'] }]
      ]
    },
    {
      id: 'mechanik', prefix: 'M', dir: 'mechanik', color: '#2f6fae', icon: 'lever',
      name: { de: 'Mechanik', zh: '力学', en: 'Mechanics' },
      desc: { de: 'Kräfte, Hebel, Dichte und Bewegung – bis zu Impuls und Planetenbahnen.',
              zh: '力、杠杆、密度和运动，一直学到动量和行星轨道。',
              en: 'Forces, levers, density and motion – up to momentum and planetary orbits.' },
      lessons: [
        ['A01', 'Kräfte erkennen', '认识力', 'Recognising forces', { status: 'ready' }],
        ['A02', 'Masse und Waage', '质量与天平', 'Mass and balance', { status: 'ready' }],
        ['A03', 'Volumen messen', '测量体积', 'Measuring volume', { status: 'ready' }],
        ['B01', 'Kraft und Federkraftmesser', '力与弹簧测力计', 'Force and spring balance', { status: 'ready', pre: ['M-A01'] }],
        ['B02', 'Das hookesche Gesetz', '胡克定律', "Hooke's law", { status: 'ready', pre: ['M-B01'] }],
        ['B03', 'Gewichtskraft und Masse', '重力与质量', 'Weight and mass', { status: 'ready', pre: ['M-B01', 'M-A02'] }],
        ['B04', 'Die Dichte', '密度', 'Density', { status: 'ready', pre: ['M-A02', 'M-A03'] }],
        ['B05', 'Der Hebel', '杠杆', 'The lever', { status: 'ready', pre: ['M-B03'] }],
        ['B06', 'Rollen und Flaschenzug', '滑轮与滑轮组', 'Pulleys', { status: 'ready', pre: ['M-B03'] }],
        ['B07', 'Die schiefe Ebene', '斜面', 'The inclined plane', { status: 'ready', pre: ['M-B03'] }],
        ['B08', 'Reibung', '摩擦力', 'Friction', { status: 'ready', pre: ['M-B01'] }],
        ['B09', 'Druck', '压强', 'Pressure', { status: 'ready', pre: ['M-B03'] }],
        ['C01', 'Geschwindigkeit', '速度', 'Speed and velocity', { status: 'ready' }],
        ['C02', 'Beschleunigung', '加速度', 'Acceleration', { status: 'ready', pre: ['M-C01'] }],
        ['C03', 'Der freie Fall', '自由落体', 'Free fall', { status: 'ready', pre: ['M-C02'] }],
        ['C04', 'Die newtonschen Gesetze', '牛顿运动定律', "Newton's laws", { status: 'ready', pre: ['M-C02'] }],
        ['C05', 'Arbeit, Energie, Leistung', '功、能量与功率', 'Work, energy and power', { status: 'ready', pre: ['M-B07'] }],
        ['C06', 'Energieerhaltung', '能量守恒', 'Conservation of energy', { status: 'ready', pre: ['M-C05'] }],
        ['C07', 'Auftrieb und Schwimmen', '浮力与沉浮', 'Buoyancy and floating', { status: 'ready', pre: ['M-B04', 'M-B09'] }],
        ['C08', 'Schweredruck in Flüssigkeiten', '液体压强', 'Pressure in liquids', { status: 'ready', pre: ['M-B09'] }],
        ['D01', 'Waagerechter und schräger Wurf', '平抛与斜抛运动', 'Projectile motion', { status: 'ready', pre: ['M-C03'] }],
        ['D02', 'Die Kreisbewegung', '圆周运动', 'Circular motion', { status: 'ready', pre: ['M-C04'] }],
        ['D03', 'Impuls und Stöße', '动量与碰撞', 'Momentum and collisions', { status: 'ready', pre: ['M-C04'] }],
        ['D04', 'Gravitation', '万有引力', 'Gravitation', { status: 'ready', pre: ['M-D02'] }],
        ['D05', 'Planetenbahnen und keplersche Gesetze', '行星轨道与开普勒定律', "Planetary orbits and Kepler's laws", { status: 'ready', pre: ['M-D04'] }],
        ['D06', 'Drehmoment und Gleichgewicht', '力矩与转动平衡', 'Torque and rotational equilibrium', { status: 'ready', pre: ['M-B05'] }],
        ['D07', 'Das Trägheitsmoment', '转动惯量', 'Moment of inertia', { status: 'ready', pre: ['M-D06', 'M-D02'] }],
        ['D08', 'Drehimpuls und Drehimpulserhaltung', '角动量与角动量守恒', 'Angular momentum and its conservation', { status: 'ready', pre: ['M-D07', 'M-D03'] }],
        ['D09', 'Kreisel und Präzession', '陀螺与进动', 'Gyroscope and precession', { status: 'ready', pre: ['M-D08'] }],
        ['D10', 'Lichtuhr und Zeitdilatation', '光钟与时间膨胀', 'Light clock and time dilation', { status: 'ready', pre: ['M-C01'] }],
        ['D11', 'Längenkontraktion und Myonen', '长度收缩与 μ 子', 'Length contraction and muons', { status: 'ready', pre: ['M-D10', 'K-C03'] }],
        ['D12', 'Strömungen: Kontinuität und Bernoulli', '流体：连续性方程与伯努利原理', 'Flow: continuity and Bernoulli', { status: 'ready', pre: ['M-C08'] }],
        ['D13', 'Dynamischer Auftrieb am Tragflügel', '机翼的升力', 'Lift on a wing', { status: 'ready', pre: ['M-D12'] }]
      ]
    },
    {
      id: 'waerme', prefix: 'W', dir: 'waerme', color: '#c4502f', icon: 'thermo',
      name: { de: 'Wärmelehre', zh: '热学', en: 'Heat' },
      desc: { de: 'Temperatur, Teilchen und Aggregatzustände – bis zu Gasgesetzen und Wärmekraftmaschinen.',
              zh: '温度、粒子和物态变化，一直学到气体定律和热机。',
              en: 'Temperature, particles and states of matter – up to the gas laws and heat engines.' },
      lessons: [
        ['A01', 'Warm und kalt', '冷与热', 'Hot and cold', { status: 'ready' }],
        ['A02', 'Das Thermometer', '温度计', 'The thermometer', { status: 'ready', pre: ['W-A01'] }],
        ['B01', 'Das Teilchenmodell', '粒子模型', 'The particle model', { status: 'ready', pre: ['W-A01'] }],
        ['B02', 'Wärmeausdehnung', '热胀冷缩', 'Thermal expansion', { status: 'ready', pre: ['W-B01'] }],
        ['B03', 'Aggregatzustände', '物态变化', 'States of matter', { status: 'ready', pre: ['W-B01'] }],
        ['B04', 'Die Anomalie des Wassers', '水的反常膨胀', 'The anomaly of water', { status: 'ready', pre: ['W-B02'] }],
        ['C01', 'Wärme und spezifische Wärmekapazität', '热量与比热容', 'Heat and specific heat capacity', { status: 'ready', pre: ['W-B01'] }],
        ['C02', 'Wärmeleitung', '热传导', 'Conduction', { status: 'ready', pre: ['W-B01'] }],
        ['C03', 'Wärmeströmung', '热对流', 'Convection', { status: 'ready', pre: ['W-B02'] }],
        ['C04', 'Wärmestrahlung', '热辐射', 'Thermal radiation', { status: 'ready' }],
        ['C05', 'Innere Energie', '内能', 'Internal energy', { status: 'ready', pre: ['W-C01'] }],
        ['D01', 'Die Gasgesetze', '气体定律', 'The gas laws', { status: 'ready', pre: ['W-C05'] }],
        ['D02', 'Kinetische Gastheorie', '分子动理论', 'Kinetic theory of gases', { status: 'ready', pre: ['W-D01'] }],
        ['D03', 'Hauptsätze der Thermodynamik', '热力学定律', 'Laws of thermodynamics', { status: 'ready', pre: ['W-D02'] }],
        ['D04', 'Wärmekraftmaschinen', '热机', 'Heat engines', { status: 'ready', pre: ['W-D03'] }]
      ]
    },
    {
      id: 'wellen', prefix: 'S', dir: 'wellen', color: '#1f8a7a', icon: 'wave',
      name: { de: 'Schwingungen & Wellen', zh: '振动与波', en: 'Oscillations & Waves' },
      desc: { de: 'Schall, Tonhöhe und Lautstärke zum Hören – bis zu Wellen, Resonanz und Doppler.',
              zh: '能听到的声音、音调和响度，一直学到波、共振和多普勒效应。',
              en: 'Sound, pitch and loudness you can hear – up to waves, resonance and Doppler.' },
      lessons: [
        ['A01', 'Wie entsteht Schall?', '声音是怎样产生的', 'How is sound made?', { status: 'ready' }],
        ['A02', 'Das Ohr und das Hören', '耳朵与听觉', 'The ear and hearing', { status: 'ready', pre: ['S-A01'] }],
        ['B01', 'Tonhöhe und Frequenz', '音调与频率', 'Pitch and frequency', { status: 'ready', pre: ['S-A01'] }],
        ['B02', 'Lautstärke und Amplitude', '响度与振幅', 'Loudness and amplitude', { status: 'ready', pre: ['S-A01'] }],
        ['B03', 'Schallausbreitung und Schallgeschwindigkeit', '声的传播与声速', 'How sound travels and its speed', { status: 'ready', pre: ['S-A01'] }],
        ['B04', 'Das Echo', '回声', 'Echo', { status: 'ready', pre: ['S-B03'] }],
        ['C01', 'Schwingungen beschreiben', '描述振动', 'Describing oscillations', { status: 'ready', pre: ['S-B01'] }],
        ['C02', 'Das Fadenpendel', '单摆', 'The pendulum', { status: 'ready', pre: ['S-C01'] }],
        ['C03', 'Lärm und Lärmschutz', '噪声与防护', 'Noise and protection', { status: 'ready', pre: ['S-B02'] }],
        ['C04', 'Ultraschall', '超声波', 'Ultrasound', { status: 'ready', pre: ['S-B01'] }],
        ['D01', 'Harmonische Schwingungen', '简谐振动', 'Harmonic oscillations', { status: 'ready', pre: ['S-C02'] }],
        ['D02', 'Mechanische Wellen', '机械波', 'Mechanical waves', { status: 'ready', pre: ['S-D01'] }],
        ['D03', 'Überlagerung und stehende Wellen', '波的叠加与驻波', 'Superposition and standing waves', { status: 'ready', pre: ['S-D02'] }],
        ['D04', 'Der Dopplereffekt', '多普勒效应', 'The Doppler effect', { status: 'ready', pre: ['S-D02'] }],
        ['D05', 'Resonanz', '共振', 'Resonance', { status: 'ready', pre: ['S-D01'] }]
      ]
    },
    {
      id: 'atom', prefix: 'K', dir: 'atom', color: '#3e7d3a', icon: 'atom',
      name: { de: 'Atom- & Kernphysik', zh: '原子与核物理', en: 'Atomic & Nuclear Physics' },
      desc: { de: 'Atommodelle, Radioaktivität und Kernenergie.',
              zh: '原子模型、放射性与核能。',
              en: 'Atomic models, radioactivity and nuclear energy.' },
      lessons: [
        ['C01', 'Atommodelle', '原子模型', 'Atomic models', { status: 'ready' }],
        ['C02', 'Radioaktive Strahlung', '放射性射线', 'Radioactive radiation', { status: 'ready', pre: ['K-C01'] }],
        ['C03', 'Die Halbwertszeit', '半衰期', 'Half-life', { status: 'ready', pre: ['K-C02'] }],
        ['C04', 'Strahlenschutz', '辐射防护', 'Radiation protection', { status: 'ready', pre: ['K-C02'] }],
        ['D01', 'Kernspaltung und Kernfusion', '核裂变与核聚变', 'Fission and fusion', { status: 'ready', pre: ['K-C02'] }],
        ['D02', 'Massendefekt und Bindungsenergie', '质量亏损与结合能', 'Mass defect and binding energy', { status: 'ready', pre: ['K-D01'] }],
        ['D03', 'Die Nuklidkarte: das Tal der Stabilität', '核素图：稳定谷', 'The chart of nuclides: the valley of stability', { status: 'ready', pre: ['K-C02'] }],
        ['D04', 'Isobare und β-Zerfall', '同量异位素与 β 衰变', 'Isobars and beta decay', { status: 'ready', pre: ['K-D03'] }],
        ['D05', 'Zerfallsreihen', '衰变系', 'Decay series', { status: 'ready', pre: ['K-C03', 'K-D03'] }],
        ['D06', 'Das Tröpfchenmodell des Atomkerns', '原子核的液滴模型', 'The liquid-drop model of the nucleus', { status: 'ready', pre: ['K-D02'] }]
      ]
    },
    {
      id: 'quanten', prefix: 'Q', dir: 'quanten', color: '#8a3f8f', icon: 'quantum',
      name: { de: 'Quantenphysik', zh: '量子物理', en: 'Quantum Physics' },
      desc: { de: 'Photonen, Materiewellen und Energieniveaus.',
              zh: '光子、物质波与能级。',
              en: 'Photons, matter waves and energy levels.' },
      lessons: [
        ['D01', 'Photonen', '光子', 'Photons', { status: 'ready', pre: ['O-D06'] }],
        ['D02', 'Elektronenbeugung', '电子衍射', 'Electron diffraction', { status: 'ready', pre: ['O-D03'] }],
        ['D03', 'Wellenfunktion und Wahrscheinlichkeit', '波函数与概率', 'Wave function and probability', { status: 'ready', pre: ['Q-D02'] }],
        ['D04', 'Die Unschärferelation', '不确定性原理', 'The uncertainty principle', { status: 'ready', pre: ['Q-D03'] }],
        ['D05', 'Atomspektren und Energieniveaus', '原子光谱与能级', 'Atomic spectra and energy levels', { status: 'ready', pre: ['Q-D01'] }],
        ['D06', 'Der Franck-Hertz-Versuch', '弗兰克-赫兹实验', 'The Franck–Hertz experiment', { status: 'ready', pre: ['Q-D05', 'E-D03'] }],
        ['D07', 'Der Tunneleffekt', '隧穿效应', 'Quantum tunnelling', { status: 'ready', pre: ['Q-D03'] }],
        ['D08', 'Das Elektron im Kasten', '势阱中的电子', 'The electron in a box', { status: 'ready', pre: ['Q-D03'] }],
        ['D09', 'Der zweidimensionale Kasten', '二维势阱', 'The two-dimensional box', { status: 'ready', pre: ['Q-D08'] }],
        ['D10', 'Das Wasserstoffatom', '氢原子', 'The hydrogen atom', { status: 'ready', pre: ['Q-D08', 'Q-D05'] }],
        ['D11', 'Der Laser', '激光', 'The laser', { status: 'ready', pre: ['Q-D05'] }]
      ]
    },
    {
      id: 'astro', prefix: 'U', dir: 'astro', color: '#2b4f8a', icon: 'planet',
      name: { de: 'Astronomie', zh: '天文学', en: 'Astronomy' },
      desc: { de: 'Tag und Nacht, Mondphasen, Jahreszeiten und der Sternhimmel – Erde und Himmel im Raum verstehen.',
              zh: '昼夜、月相、四季和星空——在空间中理解地球与天空。',
              en: 'Day and night, phases of the Moon, seasons and the starry sky – understanding Earth and sky in space.' },
      lessons: [
        ['B01', 'Tag, Nacht und Zeitzonen', '昼夜与时区', 'Day, night and time zones', { status: 'ready' }],
        ['B02', 'Die Mondphasen', '月相', 'The phases of the Moon', { status: 'ready', pre: ['U-B01'] }],
        ['C01', 'Wie die Jahreszeiten entstehen', '四季是怎样形成的', 'How the seasons come about', { status: 'ready', pre: ['U-B01'] }],
        ['C02', 'Der Sternhimmel dreht sich: die Himmelskugel', '转动的星空：天球', 'The turning sky: the celestial sphere', { status: 'ready', pre: ['U-B01'] }],
        ['D01', 'Die Schleifenbewegung der Planeten', '行星的逆行', 'The retrograde motion of the planets', { status: 'ready', pre: ['U-C02', 'M-D05'] }],
        ['D02', 'Die Sternparallaxe', '恒星视差', 'Stellar parallax', { status: 'ready', pre: ['U-C01'] }],
        ['D03', 'Warum nicht jeden Monat eine Finsternis?', '为什么不是每个月都有交食？', 'Why not an eclipse every month?', { status: 'ready', pre: ['U-B02'] }],
        ['D04', 'Das Hertzsprung-Russell-Diagramm', '赫罗图', 'The Hertzsprung–Russell diagram', { status: 'ready', pre: ['U-D02'] }]
      ]
    }
  ]
};
