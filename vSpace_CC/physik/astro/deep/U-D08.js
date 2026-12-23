/* U-D08 · Wissen: Gravitationslinsen und Einsteinringe / 引力透镜与爱因斯坦环 / Gravitational lenses and Einstein rings */
/* same point-lens model as lensImg in sims/sky3d.js */
function img(beta, M) { const s = Math.sqrt(beta * beta + 4 * M), u = beta / Math.sqrt(M); return { p: (beta + s) / 2, m: (beta - s) / 2, mu: (u * u + 2) / (u * Math.sqrt(u * u + 4)) }; }
const GMS = 6.674e-11 * 1.989e30, CL = 2.998e8, RS = 6.96e8, KPC = 3.086e19, AS = 180 / Math.PI * 3600;
Lab.deep({
  id: 'U-D08',
  lead: {
    de: 'Masse lenkt Licht ab. Deshalb kann eine große Masse vor einer fernen Lichtquelle wie eine Linse wirken: Sie erzeugt verschobene, verdoppelte und hellere Bilder, bei exakter Ausrichtung sogar einen **Einsteinring**. Aus den Bildern lässt sich die Masse der Linse bestimmen.',
    zh: '质量使光偏折。因此，位于遥远光源前方的大质量天体可以像透镜一样起作用：它产生位置偏移、成双而且更亮的像，正好排成一线时甚至形成**爱因斯坦环**。从这些像可以求出透镜的质量。',
    en: 'Mass deflects light. So a large mass in front of a distant light source can act like a lens: it produces shifted, doubled and brighter images, and with exact alignment even an **Einstein ring**. From the images you can find the mass of the lens.'
  },
  seen: {
    de: `Links stand der Beobachter, in der Mitte die Linse (schwarze Kugel), rechts die Quelle. Gelbe Linien zeigten die wirklichen Lichtwege, die an der Linse abknicken. Die gestrichelten Linien verlängerten sie geradeaus nach hinten: Dort glaubt das Auge die Bilder zu sehen. In der „Himmelsansicht“ siehst du, was der Beobachter am Himmel hätte.

Als du den **Versatz β** auf 0 geschoben hast, erschien ein Einsteinring. Die Anzeige nannte für die Masse 1 den Radius θ_E = 1,00, für die Masse 4 dann θ_E = 2,00. β und θ_E sind Winkel am Himmel. Ihre Einheit θ₁ ist der Ringradius für die Masse 1.

Mit Versatz gab es zwei Bilder. Bei Masse 1 zeigte das Labor zum Beispiel:

<table><tr><th>β</th><th>Bild außen</th><th>Bild innen</th><th>Helligkeit</th></tr><tr><td>1,20</td><td>+1,77</td><td>−0,57</td><td>×1,23</td></tr><tr><td>0,80</td><td>+1,48</td><td>−0,68</td><td>×1,53</td></tr><tr><td>0,60</td><td>+1,34</td><td>−0,74</td><td>×1,88</td></tr><tr><td>0,55</td><td>+1,31</td><td>−0,76</td><td>×2,02</td></tr></table>

Das Minuszeichen heißt: Das Bild liegt auf der anderen Seite der Linse. Der größte Versatz des Reglers, bei dem die Quelle mindestens doppelt so hell erscheint, ist also β = 0,55.`,
    zh: `左边是观察者，中间是透镜（黑球），右边是光源。黄线表示光的实际路径，它们在透镜处发生转折。虚线把这些光线笔直地向后延长：眼睛以为像就在那里。“天空中的样子”图显示观察者在天上会看到什么。

当你把**偏移 β** 移到 0 时，出现了爱因斯坦环。质量为 1 时，读数给出的半径是 θ_E = 1.00；质量为 4 时是 θ_E = 2.00。β 和 θ_E 都是天空中的角度，它们的单位 θ₁ 就是质量为 1 时的环半径。

有偏移时出现两个像。例如质量为 1 时，实验室显示：

<table><tr><th>β</th><th>外侧的像</th><th>内侧的像</th><th>亮度</th></tr><tr><td>1.20</td><td>+1.77</td><td>−0.57</td><td>×1.23</td></tr><tr><td>0.80</td><td>+1.48</td><td>−0.68</td><td>×1.53</td></tr><tr><td>0.60</td><td>+1.34</td><td>−0.74</td><td>×1.88</td></tr><tr><td>0.55</td><td>+1.31</td><td>−0.76</td><td>×2.02</td></tr></table>

负号表示像位于透镜的另一侧。所以，在滑块的各档中，使光源至少亮一倍的最大偏移是 β = 0.55。`,
    en: `The observer was on the left, the lens (black ball) in the middle, the source on the right. Yellow lines showed the actual light paths, which bend at the lens. The dashed lines extended them straight backwards: that is where the eye believes it sees the images. The "View of the sky" shows what the observer would have in the sky.

When you moved the **offset β** to 0, an Einstein ring appeared. For mass 1 the readout gave the radius θ_E = 1.00, for mass 4 then θ_E = 2.00. β and θ_E are angles in the sky. Their unit θ₁ is the ring radius for mass 1.

With an offset there were two images. For mass 1 the lab showed, for example:

<table><tr><th>β</th><th>Outer image</th><th>Inner image</th><th>Brightness</th></tr><tr><td>1.20</td><td>+1.77</td><td>−0.57</td><td>×1.23</td></tr><tr><td>0.80</td><td>+1.48</td><td>−0.68</td><td>×1.53</td></tr><tr><td>0.60</td><td>+1.34</td><td>−0.74</td><td>×1.88</td></tr><tr><td>0.55</td><td>+1.31</td><td>−0.76</td><td>×2.02</td></tr></table>

The minus sign means that the image lies on the other side of the lens. So the largest slider offset at which the source appears at least twice as bright is β = 0.55.`
  },
  why: {
    de: `Nach der allgemeinen Relativitätstheorie krümmt Masse Raum und Zeit, und Licht folgt dieser Krümmung. Läuft ein Lichtstrahl im Abstand b an einer Masse M vorbei, so wird er um den kleinen Winkel α = 4GM/(c²·b) abgelenkt. Mehr Masse bedeutet stärkere Ablenkung, größerer Abstand schwächere. Am Sonnenrand sind es 1,75″ (Bogensekunden).

**Der Ring:** Liegen Quelle, Linse und Beobachter genau auf einer Geraden, gibt es keine bevorzugte Seite. Licht, das im passenden Abstand an der Linse vorbeiläuft, trifft den Beobachter, egal ob oben, unten, links oder rechts. Aus allen Richtungen zusammen entsteht ein Kreis. Die Linse ist viel kleiner als der Abstand des Lichtwegs von ihr und verdeckt den Ring nicht.

**Zwei Bilder:** Steht die Quelle etwas seitlich, bleiben nur zwei Wege: einer auf der Seite der Quelle, weiter außen, und einer auf der Gegenseite, näher an der Linse.

**Heller:** Die Linse erzeugt kein Licht. Sie lenkt aber Licht zum Beobachter, das sonst an ihm vorbeigegangen wäre. Die Bilder bedecken zusammen eine größere Fläche am Himmel als die Quelle allein, bei gleicher Flächenhelligkeit.

Ein Alltagsmodell ist der Fuß eines Weinglases: Blickst du hindurch auf eine kleine Lampe, siehst du Bögen oder fast einen Ring.

**Modell und Wirklichkeit:** Das Labor rechnet mit einer punktförmigen Linse und ist nicht maßstäblich. Echte Galaxien und Haufen sind ausgedehnt und unregelmäßig, deshalb sieht man oft nur Bögen oder auch vier Bilder. Bei β = 0 würde die Rechnung für eine punktförmige Quelle unendliche Helligkeit liefern. Echte Quellen haben eine Größe, die Helligkeit bleibt endlich.`,
    zh: `按照广义相对论，质量使时间和空间弯曲，光沿着这种弯曲传播。一束光在距离 b 处经过质量 M 时，会偏折一个很小的角度 α = 4GM/(c²·b)。质量越大，偏折越强；距离越大，偏折越弱。在太阳边缘处是 1.75″（角秒）。

**光环：** 当光源、透镜和观察者正好在一条直线上时，没有哪一侧是特殊的。只要光在合适的距离处经过透镜，无论从上、下、左、右，都能到达观察者。所有方向合起来就是一个圆。透镜比光路到它的距离小得多，挡不住光环。

**两个像：** 光源稍微偏向一侧时，只剩下两条路径：一条在光源那一侧，离透镜较远；另一条在相反的一侧，离透镜较近。

**变亮：** 透镜并不产生光。但它把本来会从观察者旁边错过的光偏折过来。几个像在天空中合起来占的面积比光源本身大，而表面亮度不变。

生活中的模型是高脚酒杯的杯底：透过它看一盏小灯，你会看到弧形，甚至近似一个环。

**模型与现实：** 实验室按点状透镜计算，并且没有按比例画。真实的星系和星系团有一定大小、形状不规则，所以常常只看到弧，或者看到四个像。当 β = 0 时，对点状光源的计算会给出无限大的亮度。真实光源有一定大小，亮度是有限的。`,
    en: `According to general relativity, mass curves space and time, and light follows this curvature. A light ray passing a mass M at a distance b is deflected by the small angle α = 4GM/(c²·b). More mass means stronger deflection, a larger distance weaker deflection. At the edge of the Sun it is 1.75″ (arcseconds).

**The ring:** if source, lens and observer lie exactly on a straight line, no side is special. Light passing the lens at the right distance reaches the observer, whether above, below, left or right. All directions together make a circle. The lens is much smaller than the distance of the light path from it and does not hide the ring.

**Two images:** if the source is a little to one side, only two paths remain: one on the side of the source, further out, and one on the opposite side, closer to the lens.

**Brighter:** the lens produces no light. But it bends towards the observer light that would otherwise have missed them. Together the images cover a larger area of sky than the source alone, at the same surface brightness.

An everyday model is the foot of a wine glass: look through it at a small lamp and you see arcs or almost a ring.

**Model and reality:** the lab uses a point-like lens and is not to scale. Real galaxies and clusters are extended and irregular, so you often see only arcs, or even four images. At β = 0 the calculation for a point-like source would give infinite brightness. Real sources have a size, and the brightness stays finite.`
  },
  formula: {
    intro: {
      de: 'Ein Bild erscheint unter dem Winkel θ zur Linse, die Quelle stünde ohne Linse unter dem Winkel β. Der Unterschied kommt von der Ablenkung. Weil diese umgekehrt proportional zum Vorbeiflugabstand ist, ist die Verschiebung proportional zu 1/θ. Das gibt die **Linsengleichung**. Nach Multiplikation mit θ ist sie eine quadratische Gleichung, θ² − β·θ − θ_E² = 0, mit zwei Lösungen: den zwei Bildern.',
      zh: '像出现在与透镜成角度 θ 的方向上；如果没有透镜，光源应在角度 β 的方向上。两者之差来自偏折。由于偏折与经过的距离成反比，像的位移与 1/θ 成正比。这就得到**透镜方程**。两边乘以 θ 后是一个二次方程 θ² − β·θ − θ_E² = 0，它有两个解：就是两个像。',
      en: 'An image appears at the angle θ from the lens; without the lens the source would be at the angle β. The difference comes from the deflection. Because this is inversely proportional to the passing distance, the shift is proportional to 1/θ. This gives the **lens equation**. Multiplied by θ it is a quadratic equation, θ² − β·θ − θ_E² = 0, with two solutions: the two images.'
    },
    eq: 'β = θ − θ_E²/θ    θ± = (β ± √(β² + 4·θ_E²)) / 2    θ_E ∝ √M',
    read: {
      de: 'Beta gleich Theta minus Theta-E-Quadrat durch Theta. Der Einsteinradius ist proportional zur Wurzel aus der Masse.',
      zh: 'β 等于 θ 减去 θ_E 的平方除以 θ。爱因斯坦半径与质量的平方根成正比。',
      en: 'Beta equals theta minus theta-E squared over theta. The Einstein radius is proportional to the square root of the mass.'
    },
    symbols: [
      ['β', { de: 'Versatz: Winkel zwischen Linse und wahrer Richtung der Quelle, im Labor in θ₁', zh: '偏移：透镜与光源真实方向之间的夹角，实验室中单位为 θ₁', en: 'offset: angle between the lens and the true direction of the source, in the lab in θ₁' }],
      ['θ', { de: 'Winkel zwischen Linse und Bild, in θ₁', zh: '透镜与像之间的夹角，单位 θ₁', en: 'angle between lens and image, in θ₁' }],
      ['θ_E', { de: 'Einsteinradius: Winkelradius des Rings, in θ₁', zh: '爱因斯坦半径：环的角半径，单位 θ₁', en: 'Einstein radius: angular radius of the ring, in θ₁' }],
      ['M', { de: 'Masse der Linse, im Labor relativ (ohne Einheit)', zh: '透镜的质量，实验室中为相对值（无单位）', en: 'mass of the lens, relative in the lab (no unit)' }]
    ],
    example: {
      de: `**Start des Versuchs:** M = 1, also θ_E = 1, und β = 0,8. Dann ist √(0,64 + 4) ≈ 2,154.

θ₊ = (0,8 + 2,154)/2 ≈ 1,48 und θ₋ = (0,8 − 2,154)/2 ≈ −0,68. Genau das zeigte die Anzeige.

**Masse 4:** θ_E = √4 = 2. Vierfache Masse, doppelter Ringradius.`,
      zh: `**实验开始时：** M = 1，所以 θ_E = 1，β = 0.8。于是 √(0.64 + 4) ≈ 2.154。

θ₊ = (0.8 + 2.154)/2 ≈ 1.48，θ₋ = (0.8 − 2.154)/2 ≈ −0.68。读数显示的正是这两个值。

**质量为 4：** θ_E = √4 = 2。质量变为四倍，环半径变为两倍。`,
      en: `**Start of the experiment:** M = 1, so θ_E = 1, and β = 0.8. Then √(0.64 + 4) ≈ 2.154.

θ₊ = (0.8 + 2.154)/2 ≈ 1.48 and θ₋ = (0.8 − 2.154)/2 ≈ −0.68. That is exactly what the readout showed.

**Mass 4:** θ_E = √4 = 2. Four times the mass, twice the ring radius.`
    },
    deeper: {
      de: `**Ringradius mit Entfernungen:** D_L ist die Entfernung zur Linse, D_S zur Quelle, D_LS von der Linse zur Quelle. Dann ist θ_E = √(4GM/c² · D_LS/(D_L·D_S)), mit θ im Bogenmaß. Für einen Stern wie die Sonne als Linse, D_L = 4 kpc und D_S = 8 kpc (1 kpc ≈ 3260 Lichtjahre; hier D_LS = 4 kpc) ergibt sich θ_E ≈ 0,001″. Kein Teleskop mit nur einem Spiegel kann die beiden Bilder trennen, meist misst man nur die Helligkeit.

**Helligkeit:** Mit u = β/θ_E ist die Gesamtverstärkung μ = (u² + 2)/(u·√(u² + 4)). Für u = 0,8 ergibt das 1,53. Verdoppelung (μ = 2) erhält man bei u ≈ 0,556, deshalb reicht am Regler 0,55, aber nicht mehr 0,60.`,
      zh: `**含距离的环半径：** D_L 是到透镜的距离，D_S 是到光源的距离，D_LS 是透镜到光源的距离。则 θ_E = √(4GM/c² · D_LS/(D_L·D_S))，θ 用弧度。若透镜是像太阳那样的恒星，D_L = 4 kpc，D_S = 8 kpc（1 kpc ≈ 3260 光年；这里 D_LS = 4 kpc），得 θ_E ≈ 0.001″。单镜面望远镜分辨不开这两个像，通常只能测亮度。

**亮度：** 记 u = β/θ_E，总放大率 μ = (u² + 2)/(u·√(u² + 4))。u = 0.8 时得 1.53。亮度加倍（μ = 2）对应 u ≈ 0.556，所以滑块上 0.55 还够，0.60 就不够了。`,
      en: `**Ring radius with distances:** D_L is the distance to the lens, D_S to the source, D_LS from lens to source. Then θ_E = √(4GM/c² · D_LS/(D_L·D_S)), with θ in radians. For a star like the Sun as lens, D_L = 4 kpc and D_S = 8 kpc (1 kpc ≈ 3260 light years; here D_LS = 4 kpc) you get θ_E ≈ 0.001″. No single-mirror telescope can separate the two images, so usually only the brightness is measured.

**Brightness:** with u = β/θ_E the total magnification is μ = (u² + 2)/(u·√(u² + 4)). For u = 0.8 this gives 1.53. Doubling (μ = 2) occurs at u ≈ 0.556, so on the slider 0.55 is enough but 0.60 is not.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Steht die Quelle genau hinter der Linse, sieht man nichts.“', zh: '“光源正好在透镜后面时，什么也看不到。”', en: '"If the source is exactly behind the lens, you see nothing."' },
      fix: {
        de: 'Das gerade Licht trifft zwar auf die Linse, aber Licht, das ringsum vorbeiläuft, wird zum Beobachter hin abgelenkt. Ist die Linse klein genug gegenüber dem Ring, sieht man den Ring.',
        zh: '沿直线的光确实打在透镜上，但从四周经过的光会偏向观察者。只要透镜比光环小得多，就能看到光环。',
        en: 'The straight light does hit the lens, but light passing all round it is bent towards the observer. If the lens is small enough compared with the ring, you see the ring.'
      }
    },
    {
      claim: { de: '„Eine Gravitationslinse bündelt Licht wie eine Sammellinse in einem Brennpunkt.“', zh: '“引力透镜像凸透镜一样，把光会聚到一个焦点上。”', en: '"A gravitational lens focuses light to one focal point like a converging lens."' },
      fix: {
        de: 'Bei einer [[sammellinse|Sammellinse]] werden Strahlen weiter außen stärker abgelenkt, deshalb treffen sie sich (näherungsweise) in einem [[brennpunkt|Brennpunkt]]. Bei der Gravitationslinse ist es umgekehrt: weiter außen schwächer. Es gibt keinen einzelnen Brennpunkt.',
        zh: '[[sammellinse]]对离轴较远的光线偏折更强，所以光线（近似地）会聚到一个[[brennpunkt]]。引力透镜正相反：离得越远，偏折越弱，没有单一的焦点。',
        en: 'A [[sammellinse|converging lens]] deflects rays further out more strongly, so they meet (approximately) at one [[brennpunkt|focal point]]. With a gravitational lens it is the other way round: weaker further out. There is no single focal point.'
      }
    },
    {
      claim: { de: '„Vierfache Masse gibt einen viermal so großen Ring.“', zh: '“质量变为四倍，环也变为四倍大。”', en: '"Four times the mass gives a ring four times as large."' },
      fix: {
        de: 'Die Ablenkung bei festem Abstand vervierfacht sich zwar. Beim größeren Ring läuft das Licht aber weiter außen vorbei und wird dort schwächer abgelenkt. Zusammen wächst der Radius nur mit √M, also auf das Doppelte.',
        zh: '在相同距离处，偏折确实变为四倍。但环变大后，光从更远处经过，那里偏折较弱。综合起来，半径只按 √M 增长，即变为两倍。',
        en: 'The deflection at a fixed distance does become four times as large. But for a larger ring the light passes further out, where it is deflected less. Altogether the radius grows only as √M, so it doubles.'
      }
    },
    {
      claim: { de: '„Die zwei Bilder sind zwei verschiedene Objekte.“', zh: '“两个像是两个不同的天体。”', en: '"The two images are two different objects."' },
      fix: {
        de: 'Beide zeigen dieselbe Quelle, nur auf zwei Lichtwegen. Astronomen erkennen das zum Beispiel daran, dass beide Bilder dasselbe Spektrum haben.',
        zh: '两个像是同一个光源，只是光走了两条路径。天文学家可以从两个像具有相同的光谱等特征看出这一点。',
        en: 'Both show the same source, only along two light paths. Astronomers recognise this, for example, because both images have the same spectrum.'
      }
    }
  ],
  life: {
    de: `**Massen wiegen:** Aus Ringen, Bögen und Mehrfachbildern berechnen Astronomen die Masse von Galaxien und Galaxienhaufen. Auf das Licht wirkt jede Art von Masse, auch die [[dunkle_materie|Dunkle Materie]].

**Natürliches Teleskop:** Haufen vergrößern sehr ferne Galaxien, die sonst zu schwach wären.

**Planeten finden:** Zieht ein Stern von uns aus gesehen fast genau vor einem anderen vorbei, wird dieser für einige Zeit heller. Ein Planet des vorderen Sterns kann eine kurze zusätzliche Spitze erzeugen (Mikrolinseneffekt).

Zurück zu näheren Dingen: Die Sonne steht zur gleichen Uhrzeit übers Jahr nicht an derselben Stelle. Darum geht es in der nächsten Lektion „Das Analemma: die Acht der Sonne“.`,
    zh: `**称量质量：** 天文学家根据光环、光弧和多重像计算星系和星系团的质量。任何种类的质量都会使光偏折，[[dunkle_materie]]也不例外。

**天然望远镜：** 星系团把非常遥远的星系放大，否则它们暗得看不见。

**寻找行星：** 在我们看来，当一颗恒星几乎正好从另一颗前面经过时，后者会在一段时间内变亮。前面那颗恒星的行星可能造成一个短暂的额外尖峰（微引力透镜效应）。

回到较近的事物：一年之中，同一钟点的太阳并不在天上同一个位置。这就是下一课“日行迹：太阳的“8”字”的内容。`,
    en: `**Weighing masses:** from rings, arcs and multiple images astronomers calculate the masses of galaxies and galaxy clusters. Every kind of mass acts on light, including [[dunkle_materie|dark matter]].

**Natural telescope:** clusters magnify very distant galaxies that would otherwise be too faint.

**Finding planets:** when, seen from us, one star passes almost exactly in front of another, the farther one gets brighter for a while. A planet of the nearer star can produce a short extra spike (microlensing).

Back to nearer things: at the same clock time the Sun is not in the same place all year round. That is the topic of the next lesson, "The analemma: the Sun’s figure eight".`
  },
  quiz: [
    {
      q: { de: 'Zwei punktförmige Linsen stehen in gleicher Entfernung, die Quellen ebenfalls, jeweils genau dahinter. Die eine Linse hat die 9-fache Masse der anderen. Wie groß ist ihr Einsteinring?', zh: '两个点状透镜距离相同，两个光源的距离也相同，并且都正好位于透镜后方。其中一个透镜的质量是另一个的 9 倍。它的爱因斯坦环有多大？', en: 'Two point-like lenses are at the same distance, and so are the sources, each exactly behind its lens. One lens has 9 times the mass of the other. How large is its Einstein ring?' },
      options: [
        { de: '3-mal so großer Radius', zh: '半径为 3 倍', en: '3 times the radius' },
        { de: '9-mal so großer Radius', zh: '半径为 9 倍', en: '9 times the radius' },
        { de: '81-mal so großer Radius', zh: '半径为 81 倍', en: '81 times the radius' },
        { de: 'gleich großer Radius', zh: '半径相同', en: 'the same radius' }
      ],
      answer: 0,
      explain: { de: 'θ_E ∝ √M, und √9 = 3.', zh: 'θ_E ∝ √M，而 √9 = 3。', en: 'θ_E ∝ √M, and √9 = 3.' }
    },
    {
      q: { de: 'Punktförmige Linse mit θ_E = 1: Ein Bild liegt bei θ = +2. Wo liegt das andere? (Es gilt θ² − β·θ − θ_E² = 0.)', zh: '点状透镜，θ_E = 1：一个像位于 θ = +2。另一个像在哪里？（满足 θ² − β·θ − θ_E² = 0。）', en: 'Point-like lens with θ_E = 1: one image is at θ = +2. Where is the other? (θ² − β·θ − θ_E² = 0 holds.)' },
      options: [
        { de: 'bei −0,5', zh: '在 −0.5', en: 'at −0.5' },
        { de: 'bei −2', zh: '在 −2', en: 'at −2' },
        { de: 'bei +0,5', zh: '在 +0.5', en: 'at +0.5' }
      ],
      answer: 0,
      explain: { de: 'Einsetzen von θ = 2: 4 − 2β − 1 = 0, also β = 1,5. Die zweite Lösung ist 1,5 − 2 = −0,5: innerhalb des Rings, auf der Gegenseite.', zh: '代入 θ = 2：4 − 2β − 1 = 0，得 β = 1.5。第二个解是 1.5 − 2 = −0.5：在环内，位于相反一侧。', en: 'Inserting θ = 2: 4 − 2β − 1 = 0, so β = 1.5. The second solution is 1.5 − 2 = −0.5: inside the ring, on the opposite side.' }
    },
    {
      q: { de: 'Eine punktförmige Quelle steht zuerst genau hinter einer punktförmigen Linse und rückt dann ein wenig zur Seite. Was geschieht mit dem Ring?', zh: '一个点状光源起初正好在点状透镜后方，然后稍微移向一侧。光环会怎样？', en: 'A point-like source is first exactly behind a point-like lens and then moves a little to the side. What happens to the ring?' },
      options: [
        { de: 'An seine Stelle treten zwei Bilder auf entgegengesetzten Seiten der Linse.', zh: '取而代之的是位于透镜两侧的两个像。', en: 'It is replaced by two images on opposite sides of the lens.' },
        { de: 'Er bleibt ein vollständiger Ring und verschiebt sich als Ganzes.', zh: '它仍是完整的环，只是整体移动。', en: 'It stays a complete ring and shifts as a whole.' },
        { de: 'Es bleibt nur ein Bild an der wahren Stelle der Quelle.', zh: '只剩下一个位于光源真实位置的像。', en: 'Only one image remains, at the true position of the source.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Symmetrie gibt es nur noch die zwei Lösungen der Linsengleichung: eine außerhalb, eine innerhalb des Einsteinradius.', zh: '对称性消失后，只剩下透镜方程的两个解：一个在爱因斯坦半径外，一个在内。', en: 'Without the symmetry only the two solutions of the lens equation remain: one outside and one inside the Einstein radius.' }
    }
  ],
  ledger: [
    { v: 1.75, calc: () => 4 * GMS / (CL * CL * RS) * AS, approx: true, note: 'deflection at solar limb, arcsec' },
    { v: 1.00, calc: () => Math.sqrt(1), note: 'theta_E mass 1' },
    { v: 2.00, calc: () => Math.sqrt(4), note: 'theta_E mass 4' },
    { v: 1.77, calc: () => img(1.2, 1).p, note: 'outer image beta 1.2' },
    { v: 0.57, calc: () => -img(1.2, 1).m, note: 'inner image beta 1.2' },
    { v: 1.23, calc: () => img(1.2, 1).mu, note: 'magnification beta 1.2' },
    { v: 1.48, calc: () => img(0.8, 1).p, note: 'outer image beta 0.8' },
    { v: 0.68, calc: () => -img(0.8, 1).m, note: 'inner image beta 0.8' },
    { v: 1.53, calc: () => img(0.8, 1).mu, note: 'magnification beta 0.8' },
    { v: 1.34, calc: () => img(0.6, 1).p, note: 'outer image beta 0.6' },
    { v: 0.74, calc: () => -img(0.6, 1).m, note: 'inner image beta 0.6' },
    { v: 1.88, calc: () => img(0.6, 1).mu, note: 'magnification beta 0.6' },
    { v: 1.31, calc: () => img(0.55, 1).p, note: 'outer image beta 0.55' },
    { v: 0.76, calc: () => -img(0.55, 1).m, note: 'inner image beta 0.55' },
    { v: 2.02, calc: () => img(0.55, 1).mu, note: 'magnification beta 0.55' },
    { v: 2.154, calc: () => Math.sqrt(0.64 + 4), note: 'root in example' },
    { v: 0.001, calc: () => Math.sqrt(4 * GMS / (CL * CL) * 4 / (4 * 8 * KPC)) * AS, approx: true, note: 'stellar microlensing theta_E, arcsec' },
    { v: 3260, calc: () => KPC / 9.461e15, approx: true, note: 'light years per kpc' },
    { v: 0.556, calc: () => Math.sqrt((-12 + Math.sqrt(192)) / 6), note: 'u for mu = 2' },
    { v: 1.5, calc: () => (4 - 1) / 2, note: 'quiz 2 beta' }
  ]
});
