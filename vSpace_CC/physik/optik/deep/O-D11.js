/* O-D11 · Wissen: Der Regenbogen / 彩虹 / The rainbow */
Lab.deep({
  id: 'O-D11',
  lead: {
    de: 'Im Regentropfen wird das Sonnenlicht gebrochen, einmal innen reflektiert und noch einmal gebrochen. Der Winkel θ zum Gegenpunkt der Sonne hat dabei einen **Höchstwert**, und genau dort sammelt sich das Licht: bei 42,4° für Rot. Weil Wasser Violett stärker bricht als Rot ([[dispersion]]), liegt die Grenze für Violett etwas weiter innen, und das Licht fächert sich zu den Farben des Regenbogens auf.',
    zh: '阳光在雨滴中先折射，在内壁反射一次，再折射一次。此时与反日点的夹角 θ 有一个**最大值**，光恰好聚集在这里：红光为 42.4°。水对紫光的折射比对红光强（[[dispersion]]），所以紫光的界限稍靠内侧，光就分成了彩虹的各种颜色。',
    en: 'In a raindrop sunlight is refracted, reflected once on the inside and refracted again. The angle θ to the antisolar point then has a **largest value**, and exactly there the light collects: at 42.4° for red. Because water refracts violet more strongly than red ([[dispersion]]), the limit for violet lies a little further in, and the light fans out into the colours of the rainbow.'
  },
  seen: {
    de: `Im Lab fällt ein Sonnenstrahl auf einen kugelförmigen Wassertropfen, und zwar in der Höhe b. Dabei ist b der Bruchteil des Tropfenradius: b = 0 ist die Mitte, b = 1 der Rand. Das Lab misst θ, den Winkel zwischen dem Strahl, der beim Beobachter ankommt, und dem Gegenpunkt der Sonne. Als Brechzahl von Wasser verwendet es 1,331 für Rot und 1,343 für Violett.

Zuerst hast du für rotes Licht b von 0 bis fast 1 verändert. Bei b = 0 trifft der Strahl die Mitte, geht ungebrochen hindurch und kommt auf demselben Weg zurück: θ = 0°. Mit wachsendem b steigt θ, bei b = 0,5 sind es 28,3°. Bei **b ≈ 0,86** erreicht θ mit **42,4°** sein Maximum und fällt danach wieder. Am Maximum ändert sich θ kaum, wenn du b ein wenig veränderst.

Mit „viele parallele Strahlen“ siehst du: Die Strahlen treffen den Tropfen mit gleichem Abstand, kommen aber nicht gleichmäßig verteilt heraus. Sie drängen sich bei 42° zusammen, größere Winkel erreicht keiner.

<table><tr><th>Bogen</th><th>Farbe</th><th>Extremwert von θ</th></tr><tr><td>Hauptbogen (1 Reflexion)</td><td>Rot</td><td>Maximum 42,4°</td></tr><tr><td>Hauptbogen (1 Reflexion)</td><td>Violett</td><td>Maximum 40,6°</td></tr><tr><td>Nebenbogen (2 Reflexionen)</td><td>Rot</td><td>Minimum 50,4°</td></tr><tr><td>Nebenbogen (2 Reflexionen)</td><td>Violett</td><td>Minimum 53,5°</td></tr></table>

Bei zwei Reflexionen hat θ kein Maximum, sondern ein Minimum (Rot bei b ≈ 0,95). Rot liegt dann innen, Violett außen, also umgekehrt wie im Hauptbogen. Zwischen 42° und 50° kommt weder mit einer noch mit zwei Reflexionen Licht an: das dunkle Band (Alexanders dunkles Band).`,
    zh: `在 Lab 中，一束阳光射到一个球形水滴上，入射高度为 b。b 是水滴半径的比例：b = 0 是中心，b = 1 是边缘。Lab 测量 θ，即到达观察者的光线与反日点之间的夹角。水的折射率取红光 1.331、紫光 1.343。

你先让红光的 b 从 0 变到接近 1。b = 0 时光线射到中心，不偏折地穿过，沿原路返回：θ = 0°。b 增大，θ 随之增大，b = 0.5 时为 28.3°。在 **b ≈ 0.86** 时 θ 达到最大值 **42.4°**，之后又减小。在最大值附近，b 稍有变化，θ 几乎不变。

打开“许多平行光线”，你会看到：光线以相等的间距射到水滴上，射出时却不是均匀分布的。它们挤在 42° 附近，没有任何一条的角度更大。

<table><tr><th>虹</th><th>颜色</th><th>θ 的极值</th></tr><tr><td>主虹（反射 1 次）</td><td>红</td><td>最大 42.4°</td></tr><tr><td>主虹（反射 1 次）</td><td>紫</td><td>最大 40.6°</td></tr><tr><td>副虹（反射 2 次）</td><td>红</td><td>最小 50.4°</td></tr><tr><td>副虹（反射 2 次）</td><td>紫</td><td>最小 53.5°</td></tr></table>

两次反射时 θ 没有最大值，而是有最小值（红光在 b ≈ 0.95）。于是红色在内、紫色在外，和主虹正好相反。在 42° 与 50° 之间，无论反射一次还是两次，都没有光到达：这就是暗带（亚历山大暗带）。`,
    en: `In the lab a ray of sunlight hits a spherical water drop at height b. Here b is the fraction of the drop's radius: b = 0 is the centre, b = 1 the edge. The lab measures θ, the angle between the ray arriving at the observer and the antisolar point. For the refractive index of water it uses 1.331 for red and 1.343 for violet.

First you varied b from 0 to almost 1 for red light. At b = 0 the ray hits the centre, passes through unbent and returns along the same path: θ = 0°. As b grows, θ rises; at b = 0.5 it is 28.3°. At **b ≈ 0.86** θ reaches its maximum of **42.4°** and then falls again. At the maximum θ hardly changes if you alter b a little.

With "many parallel rays" you see that the rays hit the drop evenly spaced but do not leave evenly spread. They crowd together at 42°, and none reaches larger angles.

<table><tr><th>Bow</th><th>Colour</th><th>Extreme value of θ</th></tr><tr><td>primary (1 reflection)</td><td>red</td><td>maximum 42.4°</td></tr><tr><td>primary (1 reflection)</td><td>violet</td><td>maximum 40.6°</td></tr><tr><td>secondary (2 reflections)</td><td>red</td><td>minimum 50.4°</td></tr><tr><td>secondary (2 reflections)</td><td>violet</td><td>minimum 53.5°</td></tr></table>

With two reflections θ has a minimum, not a maximum (red at b ≈ 0.95). Red then lies inside and violet outside, the reverse of the primary bow. Between 42° and 50° no light arrives, whether after one or two reflections: the dark band (Alexander's dark band).`
  },
  why: {
    de: `**Warum sammelt sich das Licht?** Fällt ein Strahl bei größerem b ein, wird er stärker abgelenkt, doch ab b ≈ 0,86 lenkt die Kugelform ihn wieder weniger ab. θ steigt also nicht endlos, sondern kehrt um. Am Umkehrpunkt ist die Kurve waagerecht: Ein ganzes Bündel benachbarter Strahlen verlässt den Tropfen fast parallel unter demselben Winkel. Dort leuchtet es hell, und darüber hinaus kommt kein Licht mehr.

**Warum ein Bogen?** Jeder Tropfen, der für dich 42,4° vom Gegenpunkt der Sonne entfernt ist, schickt dir rotes Licht. Diese Tropfen liegen auf einem Kreis um den Gegenpunkt. Die Sonne muss also hinter dir stehen. Der Mittelpunkt liegt unter dem Horizont, wenn die Sonne über dem Horizont steht; du siehst nur den Teil des Kreises über dem Horizont.

**Warum Farben?** Violett hat in Wasser die größere Brechzahl, wird also stärker gebrochen. Dadurch verschiebt sich das Maximum: 40,6° statt 42,4°. Die Farben liegen nebeneinander, Rot am äußeren Rand. Der Bogen ist rund 2° breit, so breit wie vier Vollmonde.

**Zwei Reflexionen:** Im Nebenbogen kehrt sich die Drehrichtung noch einmal um, θ hat dort ein Minimum. Deshalb ist die Farbfolge umgekehrt, und er liegt weiter außen. Er ist schwächer, weil bei jeder Reflexion ein Teil des Lichts den Tropfen verlässt.

**Gültigkeitsgrenzen:** Das Lab behandelt Licht als Strahlen und jede Farbe einzeln. Die wirkliche Sonne ist keine Punktquelle (Durchmesser etwa 0,5°) und sehr kleine Tropfen beugen das Licht; beides macht das Bild weicher und die Farben blasser.`,
    zh: `**光为什么会聚集？** 入射高度 b 较大时，光线偏折得更厉害，但从 b ≈ 0.86 起，球形又使偏折减小。所以 θ 不会一直增大，而是回头。在转折点，曲线是水平的：一整束相邻的光线几乎平行地、以相同的角度离开水滴。那里很亮，再往外就没有光了。

**为什么是弧形？** 对你来说，凡是与反日点相距 42.4° 的水滴，都会把红光送给你。这些水滴位于以反日点为中心的圆上。所以太阳必须在你背后。太阳在地平线之上时，圆心在地平线之下；你只能看到圆在地平线之上的那一部分。

**为什么有颜色？** 紫光在水中折射率更大，折射得更厉害，所以最大值移动了：40.6°，而不是 42.4°。各种颜色并排，红色在最外缘。虹约 2° 宽，相当于四个满月。

**两次反射：** 副虹中转向再反转一次，θ 在那里有最小值。因此颜色顺序相反，而且位置更靠外。它更暗，因为每反射一次，就有一部分光离开水滴。

**适用范围：** Lab 把光当作光线，每种颜色单独处理。真实的太阳不是点光源（直径约 0.5°），很小的水滴还会使光衍射；这两点都会使虹更模糊、颜色更淡。`,
    en: `**Why does the light collect?** A ray with larger b is deflected more, but from b ≈ 0.86 on the sphere shape makes it deflect less again. So θ does not rise forever but turns round. At the turning point the curve is flat: a whole bundle of neighbouring rays leaves the drop almost parallel at the same angle. It is bright there, and beyond it no light arrives.

**Why an arc?** Every drop that is 42.4° from the antisolar point for you sends you red light. These drops lie on a circle around the antisolar point. So the Sun must be behind you. The centre is below the horizon when the Sun is above it; you only see the part of the circle above the horizon.

**Why colours?** Violet has the larger refractive index in water and is refracted more strongly. This shifts the maximum: 40.6° instead of 42.4°. The colours lie side by side, red at the outer edge. The bow is about 2° wide, as wide as four full Moons.

**Two reflections:** In the secondary bow the turning direction reverses once more, and θ has a minimum there. That is why the order of colours is reversed and it lies further out. It is fainter because at each reflection part of the light leaves the drop.

**Limits:** The lab treats light as rays and each colour on its own. The real Sun is not a point source (diameter about 0.5°), and very small drops diffract the light; both make the picture softer and the colours paler.`
  },
  formula: {
    intro: {
      de: 'Der Weg im Tropfen lässt sich mit dem Brechungsgesetz berechnen. Für den Einfallswinkel α am Tropfen und den Brechungswinkel β gilt bei Einheitsradius sin α = b. Der Strahl wird beim Eintritt um α − β abgelenkt, bei der Reflexion um 180° − 2β und beim Austritt wieder um α − β. Insgesamt sind das 180° + 2α − 4β. Der Winkel zum Gegenpunkt der Sonne ist 180° minus diese Ablenkung:',
      zh: '水滴中的光路可以用折射定律计算。设入射角为 α，折射角为 β；取半径为单位长度，则 sin α = b。光线进入时偏折 α − β，反射时偏折 180° − 2β，射出时再偏折 α − β，合计 180° + 2α − 4β。与反日点的夹角等于 180° 减去这个总偏折：',
      en: 'The path in the drop can be calculated with the law of refraction. For the angle of incidence α at the drop and the angle of refraction β, with unit radius sin α = b. The ray is deflected by α − β on entering, by 180° − 2β at the reflection and again by α − β on leaving. That makes 180° + 2α − 4β in total. The angle to the antisolar point is 180° minus this deflection:'
    },
    eq: 'θ = 4β − 2α mit sin α = n · sin β und sin α = b',
    read: {
      de: 'Theta gleich 4 Beta minus 2 Alpha; dabei ist der Sinus von Alpha gleich n mal Sinus Beta und gleich b. Gilt für eine Reflexion im Tropfen.',
      zh: 'θ 等于 4β 减 2α；其中 sin α = n · sin β，且 sin α = b。适用于水滴内反射一次的情形。',
      en: 'theta equals 4 beta minus 2 alpha; here sine alpha equals n times sine beta and equals b. Valid for one reflection in the drop.'
    },
    symbols: [
      ['θ', { de: 'Winkel zwischen ankommendem Strahl und Gegenpunkt der Sonne, in Grad (°)', zh: '到达光线与反日点之间的夹角，单位度（°）', en: 'angle between the arriving ray and the antisolar point, in degrees (°)' }],
      ['α', { de: 'Einfallswinkel am Tropfen, in Grad (°)', zh: '水滴处的入射角，单位度（°）', en: 'angle of incidence at the drop, in degrees (°)' }],
      ['β', { de: 'Brechungswinkel im Tropfen, in Grad (°)', zh: '水滴内的折射角，单位度（°）', en: 'angle of refraction in the drop, in degrees (°)' }],
      ['n', { de: 'Brechzahl von Wasser (ohne Einheit): 1,331 für Rot, 1,343 für Violett', zh: '水的折射率（无单位）：红光 1.331，紫光 1.343', en: 'refractive index of water (no unit): 1.331 for red, 1.343 for violet' }],
      ['b', { de: 'Einfallshöhe als Bruchteil des Tropfenradius (ohne Einheit)', zh: '入射高度，占水滴半径的比例（无单位）', en: 'height of incidence as a fraction of the drop radius (no unit)' }]
    ],
    example: {
      de: `Roter Strahl, n = 1,331, **b = 0,86**:

sin α = 0,86, also α = 59,3°.

sin β = 0,86 / 1,331 = 0,646, also β = 40,3°.

θ = 4 · 40,25° − 2 · 59,32° = 161,0° − 118,6° = **42,4°**.

Für b = 0,5 ist α = 30° und β = 22,06°, damit θ = 88,2° − 60° = 28,2°; das Lab rechnet mit genaueren Werten und zeigt 28,3°.`,
      zh: `红光，n = 1.331，**b = 0.86**：

sin α = 0.86，所以 α = 59.3°。

sin β = 0.86 / 1.331 = 0.646，所以 β = 40.3°。

θ = 4 · 40.25° − 2 · 59.32° = 161.0° − 118.6° = **42.4°**。

b = 0.5 时 α = 30°，β = 22.06°，所以 θ = 88.2° − 60° = 28.2°；Lab 用更精确的数值计算，显示 28.3°。`,
      en: `Red ray, n = 1.331, **b = 0.86**:

sin α = 0.86, so α = 59.3°.

sin β = 0.86 / 1.331 = 0.646, so β = 40.3°.

θ = 4 · 40.25° − 2 · 59.32° = 161.0° − 118.6° = **42.4°**.

For b = 0.5, α = 30° and β = 22.06°, so θ = 88.2° − 60° = 28.2°; the lab calculates with more exact values and shows 28.3°.`
    },
    deeper: {
      de: 'Das Maximum findest du, wenn θ sich bei kleiner Änderung von α nicht mehr ändert. Aus sin α = n sin β folgt dβ/dα = cos α / (n cos β). Setzt du dθ/dα = 4 · dβ/dα − 2 = 0, dann gilt 2 cos α = n cos β. Quadrieren und n² cos²β = n² − sin²α verwenden ergibt cos²α = (n² − 1) / 3. Für n = 1,331 ist cos α = 0,507, also α = 59,5° und b = sin α = 0,862. Das passt zu b ≈ 0,86 im Lab.',
      zh: '最大值出现在 α 稍有变化而 θ 不再变化的地方。由 sin α = n sin β 得 dβ/dα = cos α / (n cos β)。令 dθ/dα = 4 · dβ/dα − 2 = 0，则 2 cos α = n cos β。两边平方并用 n² cos²β = n² − sin²α，得 cos²α = (n² − 1) / 3。n = 1.331 时 cos α = 0.507，所以 α = 59.5°，b = sin α = 0.862，与 Lab 中的 b ≈ 0.86 相符。',
      en: 'The maximum is where θ no longer changes when α changes slightly. From sin α = n sin β it follows that dβ/dα = cos α / (n cos β). Setting dθ/dα = 4 · dβ/dα − 2 = 0 gives 2 cos α = n cos β. Squaring and using n² cos²β = n² − sin²α gives cos²α = (n² − 1) / 3. For n = 1.331, cos α = 0.507, so α = 59.5° and b = sin α = 0.862. That matches b ≈ 0.86 in the lab.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Regenbogen hängt an einem festen Ort, man könnte zu ihm hinlaufen.“', zh: '“彩虹挂在固定的地方，可以跑过去。”', en: '"The rainbow hangs at a fixed place; you could walk up to it."' },
      fix: {
        de: 'Der Regenbogen ist kein Gegenstand. Du siehst das Licht von Tropfen, die in 42,4° vom Gegenpunkt der Sonne stehen. Gehst du weiter, sind es andere Tropfen; jeder Beobachter sieht seinen eigenen Bogen.',
        zh: '彩虹不是一个物体。你看到的是与反日点相距 42.4° 的那些水滴送来的光。你走动后，这些水滴就换成了别的水滴；每个观察者看到的都是自己的虹。',
        en: 'The rainbow is not an object. You see light from the drops that stand 42.4° from the antisolar point. If you move, they are other drops; every observer sees their own bow.'
      }
    },
    {
      claim: { de: '„Rot wird am stärksten gebrochen, darum liegt es außen.“', zh: '“红光折射得最厉害，所以在外侧。”', en: '"Red is refracted most, so it lies on the outside."' },
      fix: {
        de: 'Es ist umgekehrt: Violett hat in Wasser die größere Brechzahl (1,343 gegenüber 1,331) und wird stärker gebrochen. Rot liegt trotzdem außen, weil sein Maximalwinkel mit 42,4° größer ist als der von Violett mit 40,6°.',
        zh: '恰好相反：紫光在水中折射率更大（1.343，红光 1.331），折射更厉害。红光仍在外侧，是因为它的最大角度 42.4° 大于紫光的 40.6°。',
        en: 'It is the other way round: violet has the larger refractive index in water (1.343 against 1.331) and is refracted more. Red still lies outside because its largest angle, 42.4°, is bigger than that of violet, 40.6°.'
      }
    },
    {
      claim: { de: '„Der Tropfen schickt nur unter genau 42° Licht zurück.“', zh: '“水滴只在恰好 42° 的方向把光送回来。”', en: '"The drop sends light back only at exactly 42°."' },
      fix: {
        de: 'Licht kommt unter allen Winkeln von 0° bis 42,4° heraus. Am Höchstwert sammeln sich nur besonders viele Strahlen. Darum ist der Himmel innerhalb des Bogens heller, außerhalb nicht.',
        zh: '光以 0° 到 42.4° 的所有角度射出。只是在最大值处聚集的光线特别多。所以虹内侧的天空更亮，外侧则不然。',
        en: 'Light leaves at all angles from 0° to 42.4°. Only at the largest value do especially many rays collect. That is why the sky inside the bow is brighter and outside it is not.'
      }
    },
    {
      claim: { de: '„Der Nebenbogen hat dieselbe Farbfolge wie der Hauptbogen, nur schwächer.“', zh: '“副虹的颜色顺序与主虹相同，只是更暗。”', en: '"The secondary bow has the same order of colours as the primary, only fainter."' },
      fix: {
        de: 'Bei zwei Reflexionen hat θ ein Minimum, Rot bei 50,4° und Violett bei 53,5°. Rot liegt also innen, Violett außen: Die Farbfolge ist umgekehrt.',
        zh: '两次反射时 θ 有最小值，红光 50.4°，紫光 53.5°。所以红色在内，紫色在外：颜色顺序相反。',
        en: 'With two reflections θ has a minimum, red at 50.4° and violet at 53.5°. So red is inside and violet outside: the order of colours is reversed.'
      }
    }
  ],
  life: {
    de: `**Ein ganzer Kreis:** Aus dem Flugzeug sieht man manchmal einen ganzen Kreis, denn dann fehlt der Horizont, der den unteren Teil abschneidet. Der Schatten des Flugzeugs liegt in der Mitte, am Gegenpunkt der Sonne.

**Selbst gemacht:** Mit einem Gartenschlauch, dessen Wasser fein zerstäubt wird, siehst du einen Regenbogen, wenn die Sonne hinter dir steht. Auch hier gilt: dieselben 42°.

**Hochstehende Sonne:** Steht die Sonne höher als 42,4°, liegt der ganze Hauptbogen für dich unter dem Horizont, und du siehst von einer Ebene aus keinen. Darum sind Regenbögen im Sommer um die Mittagszeit selten.

**Dispersion in der Technik:** Dieselbe Farbaufspaltung zeigt ein Prisma. In einfachen Linsen führt sie zu Farbsäumen, deshalb sind Kameraobjektive aus mehreren Linsen zusammengesetzt.

In der nächsten Lektion geht es um **Die Glasfaser**: Dort bleibt Licht durch Totalreflexion gefangen, statt wie im Tropfen wieder auszutreten.`,
    zh: `**整圆：** 从飞机上有时能看到完整的圆，因为没有地平线把下半部分挡住。飞机的影子位于圆心，也就是反日点。

**自己制造：** 用花园水管喷出细雾，当太阳在你背后时，就能看到彩虹。这里也是同样的 42°。

**太阳很高时：** 太阳高于 42.4° 时，整条主虹都在你的地平线以下，在平原上看不到。所以夏天中午很少有彩虹。

**技术中的色散：** 棱镜同样能把光分成各种颜色。在简单的透镜中，色散会造成彩色边缘，所以相机镜头由多片透镜组合而成。

下一课是**光纤**：在那里，光被全反射困在其中，而不像在水滴中那样又射出来。`,
    en: `**A full circle:** From an aeroplane you sometimes see a whole circle, because there is no horizon cutting off the lower part. The shadow of the aeroplane lies in the centre, at the antisolar point.

**Make your own:** With a garden hose that sprays a fine mist you see a rainbow when the Sun is behind you. The same 42° apply here.

**High Sun:** If the Sun is higher than 42.4°, the whole primary bow lies below the horizon for you, and you see none from a plain. That is why rainbows are rare around midday in summer.

**Dispersion in technology:** A prism shows the same splitting of colours. In simple lenses it causes coloured fringes, which is why camera lenses are built from several lenses.

The next lesson is about **The optical fibre**: there light stays trapped by total reflection instead of leaving again as in the drop.`
  },
  quiz: [
    {
      q: { de: 'Ein roter Strahl trifft einen kugelförmigen Wassertropfen genau in der Mitte (b = 0). Wie groß ist θ, der Winkel zum Gegenpunkt der Sonne?', zh: '一束红光恰好射到球形水滴的中心（b = 0）。与反日点的夹角 θ 是多少？', en: 'A red ray hits a spherical water drop exactly in the centre (b = 0). How large is θ, the angle to the antisolar point?' },
      options: [
        { de: '0°', zh: '0°', en: '0°' },
        { de: '42,4°', zh: '42.4°', en: '42.4°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '180°', zh: '180°', en: '180°' }
      ],
      answer: 0,
      explain: { de: 'Bei b = 0 ist α = 0 und β = 0, der Strahl geht ungebrochen hinein, wird an der Rückseite senkrecht reflektiert und läuft auf demselben Weg zurück: θ = 4 · 0° − 2 · 0° = 0°.', zh: 'b = 0 时 α = 0，β = 0，光线不偏折地进入，在背面垂直反射，沿原路返回：θ = 4 · 0° − 2 · 0° = 0°。', en: 'At b = 0, α = 0 and β = 0; the ray enters unbent, is reflected at the back at right angles and runs back along the same path: θ = 4 · 0° − 2 · 0° = 0°.' }
    },
    {
      q: { de: 'Die Sonne steht 30° über dem flachen Horizont, du stehst auf dem Boden einer Ebene. Wie hoch über dem Horizont liegt der Scheitel des roten Randes des Hauptbogens?', zh: '太阳高出平坦的地平线 30°，你站在平原的地面上。主虹红色外缘的最高点在地平线之上多高？', en: 'The Sun is 30° above the flat horizon; you stand on the ground of a plain. How high above the horizon is the top of the red edge of the primary bow?' },
      options: [
        { de: '12,4°', zh: '12.4°', en: '12.4°' },
        { de: '72,4°', zh: '72.4°', en: '72.4°' },
        { de: '42,4°', zh: '42.4°', en: '42.4°' },
        { de: '30°', zh: '30°', en: '30°' }
      ],
      answer: 0,
      explain: { de: 'Der Gegenpunkt liegt 30° unter dem Horizont. Der Bogen reicht 42,4° über ihn hinaus: 42,4° − 30° = 12,4° über dem Horizont.', zh: '反日点在地平线下 30°。虹在它之上延伸 42.4°：42.4° − 30° = 地平线上 12.4°。', en: 'The antisolar point is 30° below the horizon. The bow reaches 42.4° above it: 42.4° − 30° = 12.4° above the horizon.' }
    },
    {
      q: { de: 'Welche Farbe liegt im Nebenbogen (zwei Reflexionen im Tropfen) außen, wenn du auf Rot und Violett schaust?', zh: '在副虹（水滴内反射两次）中，红色和紫色相比，哪一种在外侧？', en: 'Which colour lies on the outside of the secondary bow (two reflections in the drop), comparing red and violet?' },
      options: [
        { de: 'Violett (53,5°)', zh: '紫色（53.5°）', en: 'violet (53.5°)' },
        { de: 'Rot (50,4°)', zh: '红色（50.4°）', en: 'red (50.4°)' },
        { de: 'Beide gleich weit außen.', zh: '两者一样靠外。', en: 'Both equally far out.' }
      ],
      answer: 0,
      explain: { de: 'Der Winkel zum Gegenpunkt ist bei Violett mit 53,5° größer als bei Rot mit 50,4°. Größerer Winkel heißt weiter außen.', zh: '紫光与反日点的夹角 53.5° 大于红光的 50.4°。夹角越大，位置越靠外。', en: 'The angle to the antisolar point is larger for violet, 53.5°, than for red, 50.4°. A larger angle means further out.' }
    }
  ],
  ledger: [
    { v: 42.4, calc: () => { const R = Math.PI / 180, n = 1.331; let m = 0; for (let b = 0.001; b < 1; b += 0.001) { const a = Math.asin(b), be = Math.asin(b / n); m = Math.max(m, (4 * be - 2 * a) / R); } return Math.round(m * 10) / 10; }, note: 'primary bow, red, max theta in deg' },
    { v: 40.6, calc: () => { const R = Math.PI / 180, n = 1.343; let m = 0; for (let b = 0.001; b < 1; b += 0.001) { const a = Math.asin(b), be = Math.asin(b / n); m = Math.max(m, (4 * be - 2 * a) / R); } return Math.round(m * 10) / 10; }, note: 'primary bow, violet, max theta in deg (sim displays 40.6; true value 40.646)' },
    { v: 50.4, calc: () => { const R = Math.PI / 180, n = 1.331; let m = 1e9; for (let b = 0.001; b < 1; b += 0.001) { const a = Math.asin(b), be = Math.asin(b / n); m = Math.min(m, 180 + (2 * a - 6 * be) / R); } return Math.round(m * 10) / 10; }, note: 'secondary bow, red, min theta' },
    { v: 53.5, calc: () => { const R = Math.PI / 180, n = 1.343; let m = 1e9; for (let b = 0.001; b < 1; b += 0.001) { const a = Math.asin(b), be = Math.asin(b / n); m = Math.min(m, 180 + (2 * a - 6 * be) / R); } return Math.round(m * 10) / 10; }, note: 'secondary bow, violet, min theta' },
    { v: 28.3, calc: () => { const R = Math.PI / 180, a = Math.asin(0.5), be = Math.asin(0.5 / 1.331); return Math.round((4 * be - 2 * a) / R * 10) / 10; }, note: 'theta at b = 0.5, red' },
    { v: 59.3, calc: () => Math.asin(0.86) * 180 / Math.PI, note: 'alpha at b = 0.86' },
    { v: 0.646, calc: () => 0.86 / 1.331, note: 'sin beta' },
    { v: 40.3, calc: () => Math.asin(0.86 / 1.331) * 180 / Math.PI, note: 'beta at b = 0.86' },
    { v: 40.25, calc: () => Math.asin(0.86 / 1.331) * 180 / Math.PI, note: 'beta, two decimals' },
    { v: 59.32, calc: () => Math.asin(0.86) * 180 / Math.PI, note: 'alpha, two decimals' },
    { v: 161.0, calc: () => 4 * 40.25, note: '4 beta' },
    { v: 118.6, calc: () => 2 * 59.32, note: '2 alpha' },
    { v: 22.06, calc: () => Math.asin(0.5 / 1.331) * 180 / Math.PI, note: 'beta at b = 0.5' },
    { v: 88.2, calc: () => 4 * 22.06, note: '4 beta at b = 0.5' },
    { v: 28.2, calc: () => 4 * 22.06 - 60, note: 'theta at b = 0.5 by hand' },
    { v: 0.507, calc: () => Math.sqrt((1.331 ** 2 - 1) / 3), note: 'cos alpha at maximum' },
    { v: 59.5, calc: () => Math.acos(Math.sqrt((1.331 ** 2 - 1) / 3)) * 180 / Math.PI, note: 'alpha at maximum' },
    { v: 0.862, calc: () => Math.sin(Math.acos(Math.sqrt((1.331 ** 2 - 1) / 3))), note: 'b at maximum' },
    { v: 12.4, calc: () => 42.4 - 30, note: 'quiz 2' },
    { v: 72.4, calc: () => 42.4 + 30, note: 'quiz 2 wrong option' }
  ]
});
